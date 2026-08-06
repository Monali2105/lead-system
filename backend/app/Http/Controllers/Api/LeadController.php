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

use App\Models\User;
use App\Models\Country;
use App\Models\State;
use App\Models\City;
use App\Models\PropertyType;
use App\Models\PropertyCategory;

use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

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
        if ($request->filled('role_id')) {
            $query->whereHas('assignedUser', function ($q) use ($request) {
                $q->where('role_id', $request->role_id);
            });
        }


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

            $data['created_by'] = auth()->id();

            $data['property_areas'] = $request->property_areas;

            $data['remark'] = $request->filled('remark')
                ? [[
                    'remark' => $request->remark,
                    'user_id' => auth()->id(),
                ]]
                : [];

            if ($request->hasFile('business_card')) {
                $data['business_card_path'] = $request->file('business_card')
                    ->store('business-cards', 'public');
            }

            $lead = Lead::create($data);

            return response()->json([
                'lead' => $lead,
                'message' => 'Lead created successfully.',
            ]);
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
        $old = $lead->only([
            'status',
            'priority',
            'assigned_user_id',
        ]);

        $data = $request->validated();

        $data['wp_mobile'] = $request->wp_mobile;
        $data['country'] = $request->country;
        $data['state'] = $request->state;
        $data['city'] = $request->city;
        $data['property_type'] = $request->property_type;
        $data['property_category'] = $request->property_category;
        $data['property_areas'] = $request->property_areas;
        $data['area'] = $request->area;
        $data['preferred_location'] = $request->preferred_location;
        $data['time_period'] = $request->time_period;

        if ($request->filled('remark')) {

            $remarks = is_array($lead->remark) ? $lead->remark : [];

            $remarks[] = [
                'remark' => $request->remark,
                'user_id' => auth()->id(),
            ];

            $data['remark'] = $remarks;
        } else {
            unset($data['remark']);
        }

        if ($request->hasFile('business_card')) {

            if ($lead->business_card_path) {
                Storage::disk('public')->delete($lead->business_card_path);
            }

            $data['business_card_path'] = $request->file('business_card')
                ->store('business-cards', 'public');
        }

        $lead->update($data);

        if (
            isset($data['status']) &&
            $old['status'] != $data['status']
        ) {

            LeadActivityLog::create([
                'lead_id' => $lead->id,
                'user_id' => auth()->id(),
                'action' => 'status_changed',
                'description' => "Status changed from {$old['status']} to {$data['status']}",
                'changes' => [
                    'from' => $old['status'],
                    'to' => $data['status'],
                ],
            ]);

            if ($lead->assignedUser) {
                $lead->assignedUser->notify(
                    new \App\Notifications\LeadStatusChanged(
                        $lead,
                        $old['status']
                    )
                );
            }
        }

        if (
            isset($data['assigned_user_id']) &&
            $old['assigned_user_id'] != $data['assigned_user_id']
        ) {

            LeadActivityLog::create([
                'lead_id' => $lead->id,
                'user_id' => auth()->id(),
                'action' => 'reassigned',
                'description' => 'Lead reassigned to a new user.',
            ]);

            $lead->fresh()->assignedUser?->notify(
                new \App\Notifications\LeadAssigned($lead)
            );
        }

        return response()->json([
            'lead' => new LeadResource(
                $lead->fresh()->load('assignedUser', 'createdBy')
            ),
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
        $leads = Lead::with([
            'assignedUser:id,name',
            'countryRelation:id,name',
            'stateRelation:id,name',
            'cityRelation:id,city',           
            'propertyTypeRelation:id,name',
            'propertyCategoryRelation:id,name',
        ])->get();

        if ($format === 'csv') {
            return $this->exportCsv($leads);
        }

        return response()->json([
            'message' => 'Format not supported.'
        ], 400);
    }
  

    private function exportCsv($leads)
    {
        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="leads_' . now()->format('Y-m-d') . '.csv"',
        ];

        $callback = function () use ($leads) {

            $handle = fopen('php://output', 'w');

            // CSV Header
            fputcsv($handle, [
                'ID',
                'Name',
                'Company',
                'Email',
                'Phone',
                'WhatsApp No.',
                'Address',
                'Industry',
                'Lead Source',
                'Other Source',
                'Campaign',
                'Interested Product',
                'Budget',
                'Priority',
                'Status',
                'Assigned To',
                'Country',
                'State',
                'City',
                'Property Type',
                'Property Category',
                'Property Areas',
                'Preferred Location',
                'Expected Purchase Date',
                'Follow Up Date',
                'Remark',
                'Tags',
                'Lead Score',
                'Created At',
            ]);

            foreach ($leads as $lead) {

                // Property Areas
                $propertyAreas = is_array($lead->property_areas)
                    ? implode(', ', $lead->property_areas)
                    : ($lead->property_areas ?? '');

                // Remark
                $remark = '';
                if (is_array($lead->remark)) {
                    $remark = collect($lead->remark)
                        ->map(function ($item) {
                            if (is_array($item)) {
                                return $item['remark'] ?? '';
                            }

                            return $item;
                        })
                        ->filter()
                        ->implode(' | ');
                } else {
                    $remark = $lead->remark ?? '';
                }

                // Tags
                $tags = is_array($lead->tags)
                    ? implode(', ', $lead->tags)
                    : ($lead->tags ?? '');

                fputcsv($handle, [
                    $lead->id,
                    $lead->name,
                    $lead->company,
                    $lead->email,
                    $lead->phone,
                    $lead->wp_mobile,
                    $lead->address,
                    $lead->industry,
                    $lead->lead_source,
                    $lead->other_source,
                    $lead->campaign,
                    $lead->interested_product,
                    $lead->budget,
                    ucfirst($lead->priority ?? ''),
                    ucfirst($lead->status ?? ''),
                    $lead->assignedUser?->name ?? '',

                    // Export names instead of IDs
                    $lead->countryRelation?->name ?? '',
                    $lead->stateRelation?->name ?? '',
                    $lead->cityRelation?->city ?? '',
                    $lead->propertyTypeRelation?->name ?? '',
                    $lead->propertyCategoryRelation?->name ?? '',

                    $propertyAreas,
                    $lead->preferred_location,
                    $lead->time_period,
                    optional($lead->follow_up_date)->format('Y-m-d H:i'),
                    $remark,
                    $tags,
                    $lead->lead_score,
                    optional($lead->created_at)->format('Y-m-d H:i:s'),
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


    private function findIdByName($model, $value)
    {
        if (empty($value)) {
            return null;
        }

        $search = strtolower(trim($value));
        $search = preg_replace('/\s+/', ' ', $search);
        $search = preg_replace('/[^a-z0-9 ]/', '', $search);

        return $model::all()->first(function ($item) use ($search, $model) {

            // Cities table uses 'city' column, others use 'name'
            $column = $model === City::class ? 'city' : 'name';

            $name = strtolower(trim($item->{$column}));

            $name = preg_replace('/\s+/', ' ', $name);
            $name = preg_replace('/[^a-z0-9 ]/', '', $name);

            return $name === $search;

        })?->id;
    }

    public function importCsv(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:csv,txt|max:5120',
        ]);

        $handle = fopen($request->file('file')->getRealPath(), 'r');

        if (!$handle) {
            return response()->json([
                'message' => 'Unable to read CSV file.'
            ], 400);
        }

        $header = fgetcsv($handle);

        if (!$header) {
            fclose($handle);

            return response()->json([
                'message' => 'CSV file is empty.'
            ], 400);
        }

        // Normalize Header
        $headers = array_map(function ($value) {

            $value = strtolower(trim($value));
            $value = str_replace([' ', '-', '.'], '_', $value);

            return preg_replace('/_+/', '_', $value);

        }, $header);

        

        $users = User::all();

        $imported = 0;
        $duplicates = 0;
        $failed = 0;

        while (($row = fgetcsv($handle)) !== false) {

            if (!array_filter($row)) {
                continue;
            }

            $data = [];

            foreach ($headers as $index => $column) {
                $data[$column] = $row[$index] ?? null;
            }



            $name = trim($data['name'] ?? '');
            $email = trim($data['email'] ?? '');
            $phone = trim($data['phone'] ?? '');

            if ($name == '') {
                $failed++;
                continue;
            }

            // Duplicate Check
            $duplicate = Lead::query()
                ->when($email, fn($q) => $q->orWhere('email', $email))
                ->when($phone, fn($q) => $q->orWhere('phone', $phone))
                ->exists();

            if ($duplicate) {
                $duplicates++;
                continue;
            }

            // Assigned User
            $assignedUser = null;

            if (!empty($data['assigned_to'])) {

                $user = $users->first(function ($u) use ($data) {

                    return strtolower($u->name) == strtolower($data['assigned_to'])
                        || strtolower($u->email) == strtolower($data['assigned_to']);

                });

                $assignedUser = $user?->id;
            }

            // Follow Up Date
            $followUp = null;

            if (!empty($data['follow_up_date'])) {

                try {
                    
                    $followUp = new Carbon($data['follow_up_date']);
                } catch (\Exception $e) {
                }
            }

            // Tags
            $tags = [];

            if (!empty($data['tags'])) {
                $tags = array_map('trim', explode(',', $data['tags']));
            }

            // Property Areas
            $propertyAreas = [];

            if (!empty($data['property_areas'])) {
                $propertyAreas = array_map('trim', explode(',', $data['property_areas']));
            }

            // Remark
            $remark = [];

            if (!empty($data['remark'])) {

                $remark[] = [
                    'remark' => trim($data['remark']),
                    'created_at' => now()->toDateTimeString()
                ];
            }

            // Priority
            $priority = strtolower($data['priority'] ?? 'medium');

            if (!in_array($priority, ['low', 'medium', 'high'])) {
                $priority = 'medium';
            }

            // Status
            $status = strtolower($data['status'] ?? 'new');

            if (!in_array($status, [
                'new',
                'contacted',
                'qualified',
                'proposal',
                'negotiation',
                'won',
                'lost'
            ])) {
                $status = 'new';
            }

            DB::beginTransaction();

            try {

                $lead = Lead::create([

                    'name' => $name,
                    'company' => $data['company'] ?? null,
                    'email' => $email ?: null,
                    'phone' => $phone ?: null,
                    'wp_mobile' => $data['whatsapp_no'] ?? null,

                    'address' => $data['address'] ?? null,
                    'industry' => $data['industry'] ?? null,

                    'lead_source' => $data['lead_source'] ?? null,
                    'other_source' => $data['other_source'] ?? null,

                    'campaign' => $data['campaign'] ?? null,
                    'interested_product' => $data['interested_product'] ?? null,

                    'budget' => $data['budget'] ?? null,

                    'priority' => $priority,
                    'status' => $status,

                    'assigned_user_id' => $assignedUser,
                    'created_by' => auth()->id(),

                   'country' => $this->findIdByName(Country::class, $data['country'] ?? null),

                    'state' => $this->findIdByName(State::class, $data['state'] ?? null),

                    'city' => $this->findIdByName(City::class, $data['city'] ?? null),

                    'property_type' => $this->findIdByName(PropertyType::class, $data['property_type'] ?? null),

                    'property_category' => $this->findIdByName(PropertyCategory::class, $data['property_category'] ?? null),

                    'property_areas' => $propertyAreas,

                    'preferred_location' => $data['preferred_location'] ?? null,

                    'time_period' => $data['expected_purchase_date']
                        ?? $data['time_period']
                        ?? null,

                    'follow_up_date' => $followUp,

                    'tags' => $tags,

                    'remark' => $remark,
                ]);

                LeadActivityLog::create([
                    'lead_id' => $lead->id,
                    'user_id' => auth()->id(),
                    'action' => 'created',
                    'description' => 'Lead imported from CSV.',
                ]);

                DB::commit();

                $imported++;

            } catch (\Exception $e) {

                DB::rollBack();

                $failed++;

                \Log::error($e->getMessage());
            }
        }

        fclose($handle);

        return response()->json([
            'success' => true,
            'imported' => $imported,
            'duplicates' => $duplicates,
            'failed' => $failed,
            'message' => "Imported {$imported} leads, skipped {$duplicates} duplicates, failed {$failed} rows."
        ]);
    }

    public function bulkSiteVisit(Request $request)
    {
        $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'integer|exists:leads,id',
            'site_visit' => 'required|string',
        ]);

        Lead::whereIn('id', $request->ids)
            ->update([
                'site_visit' => $request->site_visit,
            ]);

        return response()->json([
            'status' => true,
            'message' => 'Site visit updated for ' . count($request->ids) . ' leads.',
        ]);
    }


}
