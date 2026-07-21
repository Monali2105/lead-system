<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Models\Followup;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function index(Request $request)
    {
        $period = $request->get('period', 'monthly');
        $dateFrom = $request->get('date_from', now()->startOfMonth()->toDateString());
        $dateTo = $request->get('date_to', now()->toDateString());

        // Leads over time
        $leadsOverTime = Lead::select(
            DB::raw('DATE(created_at) as date'),
            DB::raw('COUNT(*) as count')
        )->whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])
        ->groupBy('date')->orderBy('date')->get();

        // Lead source breakdown
        $leadsBySource = Lead::select('lead_source', DB::raw('COUNT(*) as total'))
            ->whereNotNull('lead_source')
            ->whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])
            ->groupBy('lead_source')->get();

        // Conversion report (won vs total)
        $totalLeads = Lead::whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])->count();
        $wonLeads = Lead::where('status', 'won')->whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])->count();
        $lostLeads = Lead::where('status', 'lost')->whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])->count();
        $conversionRate = $totalLeads > 0 ? round(($wonLeads / $totalLeads) * 100, 2) : 0;

        // Executive performance
        $executivePerformance = User::select('users.id', 'users.name')
            ->selectRaw('COUNT(leads.id) as total_leads')
            ->selectRaw('SUM(CASE WHEN leads.status = "won" THEN 1 ELSE 0 END) as won_leads')
            ->selectRaw('SUM(CASE WHEN leads.status = "lost" THEN 1 ELSE 0 END) as lost_leads')
            ->leftJoin('leads', 'users.id', '=', 'leads.assigned_user_id')
            ->whereHas('role', fn($q) => $q->whereIn('slug', ['sales-executive', 'sales-manager']))
            ->groupBy('users.id', 'users.name')
            ->get();

        // Status distribution
        $statusDistribution = Lead::select('status', DB::raw('COUNT(*) as count'))
            ->whereBetween('created_at', [$dateFrom, $dateTo . ' 23:59:59'])
            ->groupBy('status')->get();

        return response()->json([
            'leadsOverTime' => $leadsOverTime,
            'leadsBySource' => $leadsBySource,
            'conversion' => compact('totalLeads', 'wonLeads', 'lostLeads', 'conversionRate'),
            'executivePerformance' => $executivePerformance,
            'statusDistribution' => $statusDistribution,
            'period' => compact('dateFrom', 'dateTo'),
        ]);
    }
}
