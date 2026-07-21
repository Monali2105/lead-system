<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Services\GoogleSheetService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class GoogleSheetController extends Controller
{
    /**
     * Get Google Sheets integration settings.
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function getSettings(Request $request)
    {
        $user = $request->user();
        if (!$user->role || !in_array($user->role->slug, ['admin', 'super-admin'])) {
            return response()->json(['message' => 'Forbidden. Admin privileges required.'], 403);
        }

        return response()->json([
            'spreadsheet_id' => Setting::get('google_spreadsheet_id', ''),
            'worksheet_name' => Setting::get('google_worksheet_name', 'Sheet1'),
            'google_service_account_json' => Setting::get('google_service_account_json', ''),
            'sync_enabled' => Setting::get('google_sync_enabled', '0') === '1',
            'last_sync_time' => Setting::get('google_last_sync_time', ''),
            'total_imported' => (int) Setting::get('google_total_imported', 0),
            'failed_imports' => (int) Setting::get('google_failed_imports', 0),
            'sync_status' => Setting::get('google_sync_status', 'never'),
            'sync_history' => json_decode(Setting::get('google_sync_history', '[]'), true),
        ]);
    }

    /**
     * Update Google Sheets integration settings.
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function updateSettings(Request $request)
    {
        $user = $request->user();
        if (!$user->role || !in_array($user->role->slug, ['admin', 'super-admin'])) {
            return response()->json(['message' => 'Forbidden. Admin privileges required.'], 403);
        }

        $request->validate([
            'spreadsheet_id' => 'required|string|max:255',
            'worksheet_name' => 'required|string|max:255',
            'sync_enabled' => 'required|boolean',
            'google_service_account_json' => 'nullable|string',
        ]);

        Setting::set('google_spreadsheet_id', trim($request->spreadsheet_id));
        Setting::set('google_worksheet_name', trim($request->worksheet_name));
        Setting::set('google_sync_enabled', $request->sync_enabled ? '1' : '0');
        
        $json = $request->google_service_account_json;
        // Clean up formatting
        if (!empty($json)) {
            $json = trim($json);
        }
        Setting::set('google_service_account_json', $json);

        Log::info("Google Sheets settings updated by User ID {$user->id} ({$user->email})");

        return response()->json([
            'message' => 'Google Sheets integration settings updated successfully.'
        ]);
    }

    /**
     * Manually trigger Google Sheet synchronization.
     *
     * @param Request $request
     * @param GoogleSheetService $service
     * @return \Illuminate\Http\JsonResponse
     */
    public function sync(Request $request, GoogleSheetService $service)
    {
        $user = $request->user();
        if (!$user->role || !in_array($user->role->slug, ['admin', 'super-admin'])) {
            return response()->json(['message' => 'Forbidden. Admin privileges required.'], 403);
        }

        try {
            $result = $service->sync();
            return response()->json([
                'success' => true,
                'imported' => $result['imported'],
                'duplicates' => $result['duplicates'],
                'failed' => $result['failed'],
                'message' => "Synchronization completed. Imported {$result['imported']} leads, skipped {$result['duplicates']} duplicates, failed {$result['failed']} rows."
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }
}
