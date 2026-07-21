<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LeadRequest;
use App\Http\Resources\LeadResource;
use App\Models\Lead;
use App\Models\LeadNote;
use App\Models\LeadDocument;
use App\Models\LeadActivityLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class LeadController extends Controller
{
    public function index(Request $request)
    {
        $query = Lead::with(['assignedUser:id,name', 'createdBy:id,name']);

        // Role-based scoping
        $user = $request->user();
        if (!$user->isAdmin() && $user->role?->slug !== 'sales-manager') {
            $query->where('assigned_user_id', $user->id);
        }

        // Search
        if ($request->search) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('name', 'like', "%$s%")
                  ->orWhere('company', 'like', "%$s%")
                  ->orWhere('email', 'like', "%$s%")
                  ->orWhere('phone', 'like', "%$s%");
            });
        }

        // Filters
        if ($request->status) $query->where('status', $request->status);
        if ($request->priority) $query->where('priority', $request->priority);
        if ($request->lead_source) $query->where('lead_source', $request->lead_source);
        if ($request->assigned_user_id) $query->where('assigned_user_id', $request->assigned_user_id);
        if ($request->date_from) $query->whereDate('created_at', '>=', $request->date_from);
        if ($request->date_to) $query->whereDate('created_at', '<=', $request->date_to);

        // Sorting
        $sortField = $request->get('sort_by', 'created_at');
        $sortDir = $request->get('sort_dir', 'desc');
        $allowed = ['name', 'company', 'status', 'priority', 'created_at', 'follow_up_date', 'budget'];
        if (in_array($sortField, $allowed)) {
            $query->orderBy($sortField, $sortDir === 'asc' ? 'asc' : 'desc');
        }

        $leads = $query->paginate($request->get('per_page', 15));

        return LeadResource::collection($leads);
    }

    public function store(LeadRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = $request->user()->id;

        if ($request->hasFile('business_card')) {
            $data['business_card_path'] = $request->file('business_card')->store('business-cards', 'public');
        }

        $lead = Lead::create($data);

        LeadActivityLog::create([
            'lead_id' => $lead->id,
            'user_id' => $request->user()->id,
            'action' => 'created',
            'description' => 'Lead created by ' . $request->user()->name,
        ]);

        // Notify assigned user
        if ($lead->assigned_user_id && $lead->assigned_user_id !== $request->user()->id) {
            $lead->assignedUser->notify(new \App\Notifications\LeadAssigned($lead));
        }

        return response()->json([
            'lead' => new LeadResource($lead->load('assignedUser', 'createdBy')),
            'message' => 'Lead created successfully.',
        ], 201);
    }

    public function show(Request $request, Lead $lead)
    {
        $lead->load([
            'assignedUser:id,name,email',
            'createdBy:id,name',
            'followups.user:id,name',
            'notes.user:id,name',
            'documents.user:id,name',
            'activityLogs.user:id,name',
        ]);

        return response()->json(['lead' => new LeadResource($lead)]);
    }

    public function update(LeadRequest $request, Lead $lead)
    {
        $old = $lead->only(['status', 'priority', 'assigned_user_id']);
        $data = $request->validated();

        if ($request->hasFile('business_card')) {
            if ($lead->business_card_path) Storage::disk('public')->delete($lead->business_card_path);
            $data['business_card_path'] = $request->file('business_card')->store('business-cards', 'public');
        }

        $lead->update($data);

        // Log status change
        if (isset($data['status']) && $old['status'] !== $data['status']) {
            LeadActivityLog::create([
                'lead_id' => $lead->id,
                'user_id' => $request->user()->id,
                'action' => 'status_changed',
                'description' => "Status changed from {$old['status']} to {$data['status']}",
                'changes' => ['from' => $old['status'], 'to' => $data['status']],
            ]);

            // Notify on status change
            if ($lead->assignedUser) {
                $lead->assignedUser->notify(new \App\Notifications\LeadStatusChanged($lead, $old['status']));
            }
        }

        // Log reassignment
        if (isset($data['assigned_user_id']) && $old['assigned_user_id'] !== $data['assigned_user_id']) {
            LeadActivityLog::create([
                'lead_id' => $lead->id,
                'user_id' => $request->user()->id,
                'action' => 'reassigned',
                'description' => 'Lead reassigned to a new user.',
            ]);
            $lead->fresh()->assignedUser?->notify(new \App\Notifications\LeadAssigned($lead));
        }

        return response()->json([
            'lead' => new LeadResource($lead->load('assignedUser', 'createdBy')),
            'message' => 'Lead updated successfully.',
        ]);
    }

    public function destroy(Lead $lead)
    {
        $lead->delete();
        return response()->json(['message' => 'Lead deleted successfully.']);
    }

    public function bulkDelete(Request $request)
    {
        $request->validate(['ids' => 'required|array', 'ids.*' => 'integer']);
        Lead::whereIn('id', $request->ids)->delete();
        return response()->json(['message' => count($request->ids) . ' leads deleted.']);
    }

    public function bulkStatus(Request $request)
    {
        $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'integer',
            'status' => 'required|in:new,contacted,qualified,proposal,negotiation,won,lost',
        ]);
        Lead::whereIn('id', $request->ids)->update(['status' => $request->status]);
        return response()->json(['message' => 'Status updated for ' . count($request->ids) . ' leads.']);
    }

    public function export(Request $request, string $format)
    {
        $leads = Lead::with('assignedUser:id,name')->get();

        if ($format === 'csv') {
            return $this->exportCsv($leads);
        }

        return response()->json(['message' => 'Format not supported.'], 400);
    }

    private function exportCsv($leads)
    {
        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="leads_' . now()->format('Y-m-d') . '.csv"',
        ];

        $callback = function () use ($leads) {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, ['ID', 'Name', 'Company', 'Email', 'Phone', 'Status', 'Priority', 'Source', 'Assigned To', 'Budget', 'Created At']);
            foreach ($leads as $lead) {
                fputcsv($handle, [
                    $lead->id, $lead->name, $lead->company, $lead->email, $lead->phone,
                    $lead->status, $lead->priority, $lead->lead_source,
                    $lead->assignedUser?->name, $lead->budget, $lead->created_at->format('Y-m-d'),
                ]);
            }
            fclose($handle);
        };

        return response()->stream($callback, 200, $headers);
    }

    public function addNote(Request $request, Lead $lead)
    {
        $request->validate(['note' => 'required|string']);

        $note = LeadNote::create([
            'lead_id' => $lead->id,
            'user_id' => $request->user()->id,
            'note' => $request->note,
        ]);

        LeadActivityLog::create([
            'lead_id' => $lead->id,
            'user_id' => $request->user()->id,
            'action' => 'note_added',
            'description' => 'Note added: ' . substr($request->note, 0, 100),
        ]);

        return response()->json(['note' => $note->load('user:id,name'), 'message' => 'Note added.'], 201);
    }

    public function uploadDocument(Request $request, Lead $lead)
    {
        $request->validate(['document' => 'required|file|max:10240']);

        $file = $request->file('document');
        $path = $file->store('lead-documents/' . $lead->id, 'public');

        $doc = LeadDocument::create([
            'lead_id' => $lead->id,
            'user_id' => $request->user()->id,
            'file_name' => $file->getClientOriginalName(),
            'file_path' => $path,
            'file_size' => $file->getSize(),
            'file_type' => $file->getMimeType(),
        ]);

        LeadActivityLog::create([
            'lead_id' => $lead->id,
            'user_id' => $request->user()->id,
            'action' => 'document_uploaded',
            'description' => 'Document uploaded: ' . $file->getClientOriginalName(),
        ]);

        return response()->json(['document' => $doc->load('user:id,name'), 'message' => 'Document uploaded.'], 201);
    }

    public function importCsv(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:csv,txt|max:5120',
        ]);

        $file = $request->file('file');
        $path = $file->getRealPath();

        $handle = fopen($path, 'r');
        if (!$handle) {
            return response()->json(['message' => 'Failed to read CSV file.'], 400);
        }

        $headerRow = fgetcsv($handle, 1000, ',');
        if (!$headerRow) {
            fclose($handle);
            return response()->json(['message' => 'CSV file contains no headers.'], 400);
        }

        // Normalize headers
        $headers = array_map(function($h) {
            return strtolower(trim(str_replace(' ', '_', $h)));
        }, $headerRow);

        $nameIndex = array_search('name', $headers);
        if ($nameIndex === false) {
            fclose($handle);
            return response()->json(['message' => 'Missing required column "Name".'], 400);
        }

        $imported = 0;
        $duplicates = 0;
        $failed = 0;

        $users = \App\Models\User::all();
        $currentUserId = auth()->id();

        while (($row = fgetcsv($handle, 1000, ',')) !== false) {
            if (empty(array_filter($row))) {
                continue;
            }

            $data = [];
            foreach ($headers as $index => $colName) {
                $data[$colName] = $row[$index] ?? null;
            }

            $name = trim($data['name'] ?? '');
            $email = trim($data['email'] ?? '');
            $phone = trim($data['phone'] ?? '');

            if (empty($name)) {
                $failed++;
                continue;
            }

            $isDuplicate = false;
            if (!empty($email)) {
                $isDuplicate = Lead::where('email', $email)->exists();
            }
            if (!$isDuplicate && !empty($phone)) {
                $isDuplicate = Lead::where('phone', $phone)->exists();
            }

            if ($isDuplicate) {
                $duplicates++;
                continue;
            }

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

            $budget = null;
            if (isset($data['budget']) && $data['budget'] !== '') {
                $budget = (float) filter_var($data['budget'], FILTER_SANITIZE_NUMBER_FLOAT, FILTER_FLAG_ALLOW_FRACTION);
            }

            $followUpDate = null;
            if (!empty($data['follow-up_date']) || !empty($data['follow_up_date'])) {
                $rawDate = $data['follow-up_date'] ?? $data['follow_up_date'];
                try {
                    $followUpDate = \Carbon\Carbon::parse(trim($rawDate));
                } catch (\Exception $e) {
                    // Ignore format error
                }
            }

            $tags = [];
            if (!empty($data['tags'])) {
                $tags = array_map('trim', explode(',', $data['tags']));
            }

            $priority = strtolower(trim($data['priority'] ?? 'medium'));
            if (!in_array($priority, ['low', 'medium', 'high'])) {
                $priority = 'medium';
            }

            $status = strtolower(trim($data['status'] ?? 'new'));
            if (!in_array($status, ['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'won', 'lost'])) {
                $status = 'new';
            }

            \Illuminate\Support\Facades\DB::beginTransaction();
            try {
                $lead = Lead::create([
                    'name' => $name,
                    'company' => $data['company'] ?? null,
                    'email' => $email ?: null,
                    'phone' => $phone ?: null,
                    'address' => $data['address'] ?? null,
                    'industry' => $data['industry'] ?? null,
                    'lead_source' => $data['lead_source'] ?? 'CSV Import',
                    'campaign' => $data['campaign'] ?? null,
                    'interested_product' => $data['interested_product'] ?? null,
                    'budget' => $budget,
                    'priority' => $priority,
                    'status' => $status,
                    'assigned_user_id' => $assignedUserId,
                    'created_by' => $currentUserId,
                    'follow_up_date' => $followUpDate,
                    'tags' => $tags,
                ]);

                LeadActivityLog::create([
                    'lead_id' => $lead->id,
                    'user_id' => $currentUserId,
                    'action' => 'created',
                    'description' => 'Lead imported from CSV file.',
                ]);

                $noteContent = trim($data['notes'] ?? $data['note'] ?? '');
                if (!empty($noteContent)) {
                    LeadNote::create([
                        'lead_id' => $lead->id,
                        'user_id' => $currentUserId,
                        'note' => $noteContent,
                    ]);
                }

                \Illuminate\Support\Facades\DB::commit();
                $imported++;
            } catch (\Exception $e) {
                \Illuminate\Support\Facades\DB::rollBack();
                $failed++;
            }
        }

        fclose($handle);

        return response()->json([
            'success' => true,
            'imported' => $imported,
            'duplicates' => $duplicates,
            'failed' => $failed,
            'message' => "CSV Import complete. Imported {$imported} leads, skipped {$duplicates} duplicates, failed {$failed} rows."
        ]);
    }
}
