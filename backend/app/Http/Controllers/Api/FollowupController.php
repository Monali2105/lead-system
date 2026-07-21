<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Followup;
use App\Models\Lead;
use App\Models\LeadActivityLog;
use Illuminate\Http\Request;

class FollowupController extends Controller
{
    public function index(Request $request)
    {
        $query = Followup::with(['lead:id,name,company', 'user:id,name']);
        $user = $request->user();

        if (!$user->isAdmin() && $user->role?->slug !== 'sales-manager') {
            $query->where('user_id', $user->id);
        }

        if ($request->status) $query->where('status', $request->status);
        if ($request->type) $query->where('type', $request->type);
        if ($request->lead_id) $query->where('lead_id', $request->lead_id);
        if ($request->upcoming) {
            $query->where('status', 'pending')->where('scheduled_at', '>=', now());
        }

        $followups = $query->orderBy('scheduled_at')->paginate($request->get('per_page', 15));

        return response()->json($followups);
    }

    public function store(Request $request)
    {
        $request->validate([
            'lead_id' => 'required|exists:leads,id',
            'type' => 'required|in:call,meeting,visit,email,whatsapp',
            'scheduled_at' => 'required|date',
            'notes' => 'nullable|string',
        ]);

        $followup = Followup::create([
            'lead_id' => $request->lead_id,
            'user_id' => $request->user()->id,
            'type' => $request->type,
            'scheduled_at' => $request->scheduled_at,
            'status' => 'pending',
            'notes' => $request->notes,
        ]);

        LeadActivityLog::create([
            'lead_id' => $request->lead_id,
            'user_id' => $request->user()->id,
            'action' => 'followup_scheduled',
            'description' => ucfirst($request->type) . ' scheduled for ' . $followup->scheduled_at->format('M d, Y H:i'),
        ]);

        // Send reminder notification
        $request->user()->notify(new \App\Notifications\FollowupReminder($followup));

        return response()->json(['followup' => $followup->load('lead:id,name', 'user:id,name'), 'message' => 'Follow-up scheduled.'], 201);
    }

    public function update(Request $request, Followup $followup)
    {
        $request->validate([
            'status' => 'sometimes|in:pending,completed,cancelled',
            'outcome' => 'nullable|string',
            'scheduled_at' => 'sometimes|date',
            'notes' => 'nullable|string',
        ]);

        $followup->update($request->only('status', 'outcome', 'scheduled_at', 'notes'));

        if ($request->status === 'completed') {
            LeadActivityLog::create([
                'lead_id' => $followup->lead_id,
                'user_id' => $request->user()->id,
                'action' => 'followup_completed',
                'description' => ucfirst($followup->type) . ' completed. Outcome: ' . ($request->outcome ?? 'N/A'),
            ]);
        }

        return response()->json(['followup' => $followup->load('lead:id,name', 'user:id,name'), 'message' => 'Follow-up updated.']);
    }

    public function destroy(Followup $followup)
    {
        $followup->delete();
        return response()->json(['message' => 'Follow-up deleted.']);
    }
}
