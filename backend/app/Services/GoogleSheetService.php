<?php

namespace App\Services;

use Google\Client;
use Google\Service\Sheets;
use App\Models\Lead;
use App\Models\Setting;
use App\Models\User;
use App\Models\LeadNote;
use App\Models\LeadActivityLog;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class GoogleSheetService
{
    protected $client;

    public function __construct()
    {
        $this->client = new Client();
        $this->client->setScopes([Sheets::SPREADSHEETS]);
        
        $credentials = Setting::get('google_service_account_json');
        if (empty($credentials)) {
            $credentials = env('GOOGLE_SERVICE_ACCOUNT_JSON');
        }
        
        if ($credentials) {
            if (is_string($credentials) && str_starts_with(trim($credentials), '{')) {
                $credentials = json_decode($credentials, true);
            }
            try {
                $this->client->setAuthConfig($credentials);
            } catch (\Exception $e) {
                Log::error('Google Sheet Auth Config Error: ' . $e->getMessage());
            }
        }
    }

    /**
     * Synchronize leads from Google Sheet.
     *
     * @return array
     * @throws \Exception
     */
    public function sync()
    {
        $spreadsheetId = Setting::get('google_spreadsheet_id');
        $worksheetName = Setting::get('google_worksheet_name', 'Sheet1');
        
        if (empty($spreadsheetId)) {
            Log::error('Google Sheet Sync Error: Spreadsheet ID is not configured.');
            Setting::set('google_sync_status', 'failed');
            $this->logSyncResult('failed', 0, 0, 0, 'Spreadsheet ID is not configured.');
            throw new \Exception('Spreadsheet ID is not configured.');
        }

        try {
            $service = new Sheets($this->client);
            $response = $service->spreadsheets_values->get($spreadsheetId, $worksheetName);
            $rows = $response->getValues();
        } catch (\Google\Service\Exception $ge) {
            $errorJson = json_decode($ge->getMessage(), true);
            $message = $errorJson['error']['message'] ?? $ge->getMessage();
            Log::error('Google Sheets API Error: ' . $message);
            Setting::set('google_sync_status', 'failed');
            Setting::set('google_failed_imports', (int)Setting::get('google_failed_imports', 0) + 1);
            $this->logSyncResult('failed', 0, 0, 0, 'Google Sheets API Error: ' . $message);
            throw new \Exception('Google Sheets API Error: ' . $message);
        } catch (\Exception $e) {
            Log::error('Google Sheet Network/Connection Failure: ' . $e->getMessage());
            Setting::set('google_sync_status', 'failed');
            Setting::set('google_failed_imports', (int)Setting::get('google_failed_imports', 0) + 1);
            $this->logSyncResult('failed', 0, 0, 0, 'Network or Authentication Failure: ' . $e->getMessage());
            throw new \Exception('Network or Authentication Failure: ' . $e->getMessage());
        }

        if (empty($rows)) {
            Setting::set('google_last_sync_time', now()->toDateTimeString());
            Setting::set('google_sync_status', 'success');
            $this->logSyncResult('success', 0, 0, 0);
            return ['imported' => 0, 'duplicates' => 0, 'failed' => 0];
        }

        // The first row contains the headers
        $headerRow = array_shift($rows);
        if (empty($headerRow)) {
            Log::error('Google Sheet Sync Error: The sheet is empty or contains no headers.');
            Setting::set('google_sync_status', 'failed');
            $this->logSyncResult('failed', 0, 0, 0, 'Invalid columns: sheet contains no headers.');
            throw new \Exception('Invalid columns: sheet contains no headers.');
        }

        // Normalize header columns to snake_case for auto mapping
        $headers = array_map(function($h) {
            return strtolower(trim(str_replace(' ', '_', $h)));
        }, $headerRow);

        // Required fields: Name is mandatory
        $nameIndex = array_search('name', $headers);
        if ($nameIndex === false) {
            Log::error('Google Sheet Sync Error: "Name" column is missing.');
            Setting::set('google_sync_status', 'failed');
            $this->logSyncResult('failed', 0, 0, 0, 'Invalid columns: required column "Name" is missing.');
            throw new \Exception('Invalid columns: required column "Name" is missing.');
        }

        $imported = 0;
        $duplicates = 0;
        $failed = 0;

        $users = User::all();

        foreach ($rows as $rowIndex => $row) {
            // Skip completely empty rows
            if (empty(array_filter($row))) {
                continue;
            }

            // Map columns to their values
            $data = [];
            foreach ($headers as $index => $colName) {
                $data[$colName] = $row[$index] ?? null;
            }

            // Extract core identifiers
            $name = trim($data['name'] ?? '');
            $email = trim($data['email'] ?? '');
            $phone = trim($data['phone'] ?? '');

            // Validation: Name is required
            if (empty($name)) {
                $failed++;
                Log::warning("Skipped row " . ($rowIndex + 2) . ": Missing required field 'Name'.");
                continue;
            }

            // Check Duplicate by Email OR Phone
            $isDuplicate = false;
            if (!empty($email)) {
                $isDuplicate = Lead::where('email', $email)->exists();
            }
            if (!$isDuplicate && !empty($phone)) {
                $isDuplicate = Lead::where('phone', $phone)->exists();
            }

            if ($isDuplicate) {
                $duplicates++;
                Log::info("Skipped duplicate lead row " . ($rowIndex + 2) . ": Email: {$email}, Phone: {$phone}");
                continue;
            }

            // Map Assigned User (By Name or Email match)
            $assignedUserId = null;
            $assignedVal = trim($data['assigned_user'] ?? '');
            if (!empty($assignedVal)) {
                $matchedUser = $users->first(function($u) use ($assignedVal) {
                    return strcasecmp($u->name, $assignedVal) === 0 || strcasecmp($u->email, $assignedVal) === 0;
                });
                if ($matchedUser) {
                    $assignedUserId = $matchedUser->id;
                }
            }

            // Format Budget
            $budget = null;
            if (isset($data['budget']) && $data['budget'] !== '') {
                $budget = (float) filter_var($data['budget'], FILTER_SANITIZE_NUMBER_FLOAT, FILTER_FLAG_ALLOW_FRACTION);
            }

            // Format Follow-up Date
            $followUpDate = null;
            if (!empty($data['follow-up_date']) || !empty($data['follow_up_date'])) {
                $rawDate = $data['follow-up_date'] ?? $data['follow_up_date'];
                try {
                    $followUpDate = Carbon::parse(trim($rawDate));
                } catch (\Exception $e) {
                    Log::warning("Invalid follow-up date format at row " . ($rowIndex + 2) . ": " . $rawDate);
                }
            }

            // Format Tags (comma-separated value in sheet)
            $tags = [];
            if (!empty($data['tags'])) {
                $tags = array_map('trim', explode(',', $data['tags']));
            }

            // Format Priority & Status
            $priority = strtolower(trim($data['priority'] ?? 'medium'));
            if (!in_array($priority, ['low', 'medium', 'high'])) {
                $priority = 'medium';
            }

            $status = strtolower(trim($data['status'] ?? 'new'));
            if (!in_array($status, ['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'won', 'lost'])) {
                $status = 'new';
            }

            DB::beginTransaction();
            try {
                $lead = Lead::create([
                    'name' => $name,
                    'company' => $data['company'] ?? null,
                    'email' => $email ?: null,
                    'phone' => $phone ?: null,
                    'address' => $data['address'] ?? null,
                    'industry' => $data['industry'] ?? null,
                    'lead_source' => $data['lead_source'] ?? 'Google Sheet',
                    'campaign' => $data['campaign'] ?? null,
                    'interested_product' => $data['interested_product'] ?? null,
                    'budget' => $budget,
                    'priority' => $priority,
                    'status' => $status,
                    'assigned_user_id' => $assignedUserId,
                    'created_by' => null, // Set null for automated system sync
                    'follow_up_date' => $followUpDate,
                    'tags' => $tags,
                ]);

                // Create activity log audit trail
                LeadActivityLog::create([
                    'lead_id' => $lead->id,
                    'user_id' => null,
                    'action' => 'created',
                    'description' => 'Lead synchronized from Google Sheet.',
                ]);

                // Import notes if present
                $noteContent = trim($data['notes'] ?? $data['note'] ?? '');
                if (!empty($noteContent)) {
                    LeadNote::create([
                        'lead_id' => $lead->id,
                        'user_id' => $assignedUserId ?: 1, // Fallback to primary admin
                        'note' => $noteContent,
                    ]);
                }

                DB::commit();
                $imported++;
                Log::info("Successfully imported Google Sheet Lead: {$name} ({$email})");
            } catch (\Exception $e) {
                DB::rollBack();
                $failed++;
                Log::error("Failed to import lead at row " . ($rowIndex + 2) . ": " . $e->getMessage());
            }
        }

        // Update persistence settings
        Setting::set('google_last_sync_time', now()->toDateTimeString());
        Setting::set('google_total_imported', (int)Setting::get('google_total_imported', 0) + $imported);
        Setting::set('google_sync_status', 'success');
        $this->logSyncResult('success', $imported, $duplicates, $failed);

        return [
            'imported' => $imported,
            'duplicates' => $duplicates,
            'failed' => $failed,
        ];
    }

    protected function logSyncResult($status, $imported, $duplicates, $failed, $errorMessage = null)
    {
        $history = json_decode(Setting::get('google_sync_history', '[]'), true);
        if (!is_array($history)) {
            $history = [];
        }
        
        array_unshift($history, [
            'timestamp' => now()->toDateTimeString(),
            'status' => $status,
            'imported' => (int) $imported,
            'duplicates' => (int) $duplicates,
            'failed' => (int) $failed,
            'error_message' => $errorMessage,
        ]);
        
        $history = array_slice($history, 0, 50);
        Setting::set('google_sync_history', json_encode($history));
    }

    /**
     * Append a lead as a new row in Google Sheet.
     *
     * @param  \App\Models\Lead  $lead
     * @return void
     */
    public function appendLead(Lead $lead)
    {
        $spreadsheetId = Setting::get('google_spreadsheet_id');
        $worksheetName = Setting::get('google_worksheet_name', 'Sheet1');

        if (empty($spreadsheetId)) {
            return;
        }

        try {
            $service = new Sheets($this->client);
            
            // Map the Lead columns to headers format:
            // Name, Company, Email, Phone, Budget, Status, Priority, Assigned user, Follow-Up Date, Tags, Notes
            $assignedUser = $lead->assignedUser ? ($lead->assignedUser->name ?? $lead->assignedUser->email) : '';
            $tagsString = is_array($lead->tags) ? implode(', ', $lead->tags) : ($lead->tags ?? '');
            
            // Fetch first note as Notes
            $firstNote = $lead->notes()->first();
            $noteText = $firstNote ? ($firstNote->note ?? '') : '';

            $values = [
                [
                    $lead->name,
                    $lead->company ?? '',
                    $lead->email ?? '',
                    $lead->phone ?? '',
                    $lead->budget ?? '',
                    $lead->status ?? 'new',
                    $lead->priority ?? 'medium',
                    $assignedUser,
                    $lead->follow_up_date ? Carbon::parse($lead->follow_up_date)->toDateTimeString() : '',
                    $tagsString,
                    $noteText
                ]
            ];

            $body = new \Google\Service\Sheets\ValueRange([
                'values' => $values
            ]);

            $params = [
                'valueInputOption' => 'USER_ENTERED'
            ];

            $service->spreadsheets_values->append($spreadsheetId, $worksheetName, $body, $params);
            Log::info("Successfully appended Lead '{$lead->name}' to Google Sheet.");
        } catch (\Exception $e) {
            Log::error("Failed to append lead '{$lead->name}' to Google Sheet: " . $e->getMessage());
        }
    }

    /**
     * Update an existing lead row in Google Sheet.
     *
     * @param  \App\Models\Lead  $lead
     * @param  string|null  $oldEmail
     * @param  string|null  $oldPhone
     * @return void
     */
    public function updateLeadInSheet(Lead $lead, $oldEmail = null, $oldPhone = null)
    {
        $spreadsheetId = Setting::get('google_spreadsheet_id');
        $worksheetName = Setting::get('google_worksheet_name', 'Sheet1');

        if (empty($spreadsheetId)) {
            return;
        }

        try {
            $service = new Sheets($this->client);
            
            // 1. Fetch headers first to map column positions
            $headerResponse = $service->spreadsheets_values->get($spreadsheetId, "{$worksheetName}!1:1");
            $headerValues = $headerResponse->getValues();
            $headerRow = $headerValues[0] ?? [];
            
            if (empty($headerRow)) {
                $this->appendLead($lead);
                return;
            }

            $headers = array_map(function($h) {
                return strtolower(trim(str_replace(' ', '_', $h)));
            }, $headerRow);

            $emailIndex = array_search('email', $headers);
            $phoneIndex = array_search('phone', $headers);

            if ($emailIndex === false && $phoneIndex === false) {
                $this->appendLead($lead);
                return;
            }

            // 2. Fetch only email and phone columns using batchGet to save memory & bandwidth
            $ranges = [];
            if ($emailIndex !== false) {
                $emailLetter = $this->getColumnLetter($emailIndex);
                $ranges[] = "{$worksheetName}!{$emailLetter}:{$emailLetter}";
            }
            if ($phoneIndex !== false) {
                $phoneLetter = $this->getColumnLetter($phoneIndex);
                $ranges[] = "{$worksheetName}!{$phoneLetter}:{$phoneLetter}";
            }

            $batchResponse = $service->spreadsheets_values->batchGet($spreadsheetId, ['ranges' => $ranges]);
            $valueRanges = $batchResponse->getValueRanges();

            $emailValues = [];
            $phoneValues = [];

            if ($emailIndex !== false && isset($valueRanges[0])) {
                $emailValues = $valueRanges[0]->getValues() ?? [];
            }
            if ($phoneIndex !== false) {
                $phoneRangeIndex = ($emailIndex !== false) ? 1 : 0;
                if (isset($valueRanges[$phoneRangeIndex])) {
                    $phoneValues = $valueRanges[$phoneRangeIndex]->getValues() ?? [];
                }
            }

            // 3. Find matching row index
            $targetRowIndex = -1;
            $searchEmail = $oldEmail ?: $lead->email;
            $searchPhone = $oldPhone ?: $lead->phone;

            $maxRows = max(count($emailValues), count($phoneValues));

            // Skip index 0 because it's the header row
            for ($index = 1; $index < $maxRows; $index++) {
                $rowEmail = isset($emailValues[$index][0]) ? trim($emailValues[$index][0]) : '';
                $rowPhone = isset($phoneValues[$index][0]) ? trim($phoneValues[$index][0]) : '';

                if (!empty($searchEmail) && strcasecmp($rowEmail, $searchEmail) === 0) {
                    $targetRowIndex = $index;
                    break;
                }
                if (!empty($searchPhone) && strcasecmp($rowPhone, $searchPhone) === 0) {
                    $targetRowIndex = $index;
                    break;
                }
            }

            if ($targetRowIndex === -1) {
                $this->appendLead($lead);
                return;
            }

            // Spreadsheet row is 1-indexed, so it is targetRowIndex + 1
            $rowNumber = $targetRowIndex + 1;
            
            $assignedUser = $lead->assignedUser ? ($lead->assignedUser->name ?? $lead->assignedUser->email) : '';
            $tagsString = is_array($lead->tags) ? implode(', ', $lead->tags) : ($lead->tags ?? '');
            
            $firstNote = $lead->notes()->first();
            $noteText = $firstNote ? ($firstNote->note ?? '') : '';

            $values = [
                [
                    $lead->name,
                    $lead->company ?? '',
                    $lead->email ?? '',
                    $lead->phone ?? '',
                    $lead->budget ?? '',
                    $lead->status ?? 'new',
                    $lead->priority ?? 'medium',
                    $assignedUser,
                    $lead->follow_up_date ? Carbon::parse($lead->follow_up_date)->toDateTimeString() : '',
                    $tagsString,
                    $noteText
                ]
            ];

            $body = new \Google\Service\Sheets\ValueRange([
                'values' => $values
            ]);

            $params = [
                'valueInputOption' => 'USER_ENTERED'
            ];

            $range = "{$worksheetName}!A{$rowNumber}";
            $service->spreadsheets_values->update($spreadsheetId, $range, $body, $params);
            Log::info("Successfully updated Lead row {$rowNumber} ('{$lead->name}') in Google Sheet.");

        } catch (\Exception $e) {
            Log::error("Failed to update lead '{$lead->name}' in Google Sheet: " . $e->getMessage());
        }
    }

    /**
     * Clear a lead row from the Google Sheet (deletion).
     *
     * @param  string|null  $email
     * @param  string|null  $phone
     * @return void
     */
    public function deleteLeadInSheet($email = null, $phone = null)
    {
        $spreadsheetId = Setting::get('google_spreadsheet_id');
        $worksheetName = Setting::get('google_worksheet_name', 'Sheet1');

        if (empty($spreadsheetId) || (empty($email) && empty($phone))) {
            return;
        }

        try {
            $service = new Sheets($this->client);
            
            // 1. Fetch headers first
            $headerResponse = $service->spreadsheets_values->get($spreadsheetId, "{$worksheetName}!1:1");
            $headerValues = $headerResponse->getValues();
            $headerRow = $headerValues[0] ?? [];
            
            if (empty($headerRow)) {
                return;
            }

            $headers = array_map(function($h) {
                return strtolower(trim(str_replace(' ', '_', $h)));
            }, $headerRow);

            $emailIndex = array_search('email', $headers);
            $phoneIndex = array_search('phone', $headers);

            if ($emailIndex === false && $phoneIndex === false) {
                return;
            }

            // 2. Fetch only email and phone columns using batchGet
            $ranges = [];
            if ($emailIndex !== false) {
                $emailLetter = $this->getColumnLetter($emailIndex);
                $ranges[] = "{$worksheetName}!{$emailLetter}:{$emailLetter}";
            }
            if ($phoneIndex !== false) {
                $phoneLetter = $this->getColumnLetter($phoneIndex);
                $ranges[] = "{$worksheetName}!{$phoneLetter}:{$phoneLetter}";
            }

            $batchResponse = $service->spreadsheets_values->batchGet($spreadsheetId, ['ranges' => $ranges]);
            $valueRanges = $batchResponse->getValueRanges();

            $emailValues = [];
            $phoneValues = [];

            if ($emailIndex !== false && isset($valueRanges[0])) {
                $emailValues = $valueRanges[0]->getValues() ?? [];
            }
            if ($phoneIndex !== false) {
                $phoneRangeIndex = ($emailIndex !== false) ? 1 : 0;
                if (isset($valueRanges[$phoneRangeIndex])) {
                    $phoneValues = $valueRanges[$phoneRangeIndex]->getValues() ?? [];
                }
            }

            // 3. Find matching row index
            $targetRowIndex = -1;
            $maxRows = max(count($emailValues), count($phoneValues));

            for ($index = 1; $index < $maxRows; $index++) {
                $rowEmail = isset($emailValues[$index][0]) ? trim($emailValues[$index][0]) : '';
                $rowPhone = isset($phoneValues[$index][0]) ? trim($phoneValues[$index][0]) : '';

                if (!empty($email) && strcasecmp($rowEmail, $email) === 0) {
                    $targetRowIndex = $index;
                    break;
                }
                if (!empty($phone) && strcasecmp($rowPhone, $phone) === 0) {
                    $targetRowIndex = $index;
                    break;
                }
            }

            if ($targetRowIndex === -1) {
                return;
            }

            $rowNumber = $targetRowIndex + 1;

            $values = [
                array_fill(0, count($headers), '')
            ];

            $body = new \Google\Service\Sheets\ValueRange([
                'values' => $values
            ]);

            $params = [
                'valueInputOption' => 'USER_ENTERED'
            ];

            $range = "{$worksheetName}!A{$rowNumber}";
            $service->spreadsheets_values->update($spreadsheetId, $range, $body, $params);
            Log::info("Successfully cleared Lead row {$rowNumber} from Google Sheet.");

        } catch (\Exception $e) {
            Log::error("Failed to delete lead row from Google Sheet: " . $e->getMessage());
        }
    }

    /**
     * Convert 0-based column index to Excel-style column letter range (e.g. 0 -> A, 2 -> C).
     *
     * @param  int  $index
     * @return string
     */
    protected function getColumnLetter($index)
    {
        $letter = '';
        while ($index >= 0) {
            $letter = chr(($index % 26) + 65) . $letter;
            $index = intval($index / 26) - 1;
        }
        return $letter;
    }
}
