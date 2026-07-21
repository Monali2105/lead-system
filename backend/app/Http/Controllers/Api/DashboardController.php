<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Models\Followup;
use App\Models\User;
use App\Models\LeadActivityLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $isAdmin = $user->isAdmin();

        $leadQuery = Lead::query();
        if (!$isAdmin && $user->role?->slug !== 'sales-manager') {
            $leadQuery->where('assigned_user_id', $user->id);
        }

        $totalLeads = (clone $leadQuery)->count();
        $todayLeads = (clone $leadQuery)->whereDate('created_at', today())->count();
        $qualifiedLeads = (clone $leadQuery)->where('status', 'qualified')->count();
        $wonLeads = (clone $leadQuery)->where('status', 'won')->count();
        $lostLeads = (clone $leadQuery)->where('status', 'lost')->count();

        $followupQuery = Followup::query();
        if (!$isAdmin && $user->role?->slug !== 'sales-manager') {
            $followupQuery->where('user_id', $user->id);
        }
        $upcomingFollowups = (clone $followupQuery)->where('status', 'pending')->where('scheduled_at', '>=', now())->count();

        // Monthly leads (last 6 months)
        $monthlyLeads = Lead::select(
            DB::raw('MONTH(created_at) as month'),
            DB::raw('YEAR(created_at) as year'),
            DB::raw('COUNT(*) as count')
        )->where('created_at', '>=', now()->subMonths(6))
        ->groupBy('year', 'month')
        ->orderBy('year')->orderBy('month')
        ->get();

        // Lead sources
        $leadSources = Lead::select('lead_source', DB::raw('COUNT(*) as count'))
            ->whereNotNull('lead_source')
            ->groupBy('lead_source')
            ->get();

        // Status distribution
        $statusDistribution = Lead::select('status', DB::raw('COUNT(*) as count'))
            ->groupBy('status')->get();

        // Sales performance (won leads per user)
        $salesPerformance = Lead::select('assigned_user_id', DB::raw('COUNT(*) as won_count'))
            ->where('status', 'won')
            ->with('assignedUser:id,name')
            ->groupBy('assigned_user_id')
            ->orderByDesc('won_count')
            ->limit(10)
            ->get();

        // Recent leads
        $recentLeads = Lead::with('assignedUser:id,name')->latest()->limit(5)->get(['id', 'name', 'company', 'status', 'priority', 'assigned_user_id', 'created_at']);

        // Upcoming followups
        $upcomingList = Followup::with(['lead:id,name,company', 'user:id,name'])
            ->where('status', 'pending')
            ->where('scheduled_at', '>=', now())
            ->orderBy('scheduled_at')
            ->limit(5)->get();

        // Recent activities
        $recentActivities = LeadActivityLog::with(['lead:id,name', 'user:id,name'])
            ->latest()->limit(10)->get();

        return response()->json([
            'summary' => compact('totalLeads', 'todayLeads', 'qualifiedLeads', 'wonLeads', 'lostLeads', 'upcomingFollowups'),
            'charts' => [
                'monthlyLeads' => $monthlyLeads,
                'leadSources' => $leadSources,
                'statusDistribution' => $statusDistribution,
                'salesPerformance' => $salesPerformance,
            ],
            'recentLeads' => $recentLeads,
            'upcomingFollowups' => $upcomingList,
            'recentActivities' => $recentActivities,
        ]);
    }
}
