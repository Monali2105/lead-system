<?php

namespace App\Jobs;

use App\Models\Lead;
use App\Services\GoogleSheetService;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class SyncLeadToGoogleSheet implements ShouldQueue
{
    use Queueable, SerializesModels;

    protected $leadId;
    protected $action; // 'create', 'update', 'delete'
    protected $oldEmail;
    protected $oldPhone;

    /**
     * Create a new job instance.
     */
    public function __construct($leadId, $action, $oldEmail = null, $oldPhone = null)
    {
        $this->leadId = $leadId;
        $this->action = $action;
        $this->oldEmail = $oldEmail;
        $this->oldPhone = $oldPhone;
    }

    /**
     * Execute the job.
     */
    public function handle(GoogleSheetService $sheetService)
    {
        if (!\App\Models\Setting::get('google_sync_enabled')) {
            return;
        }

        try {
            if ($this->action === 'create') {
                $lead = Lead::find($this->leadId);
                if ($lead) {
                    $sheetService->appendLead($lead);
                }
            } elseif ($this->action === 'update') {
                $lead = Lead::find($this->leadId);
                if ($lead) {
                    $sheetService->updateLeadInSheet($lead, $this->oldEmail, $this->oldPhone);
                }
            } elseif ($this->action === 'delete') {
                $sheetService->deleteLeadInSheet($this->oldEmail, $this->oldPhone);
            }
        } catch (\Exception $e) {
            Log::error("Failed to sync lead action '{$this->action}' to Google Sheet: " . $e->getMessage());
        }
    }
}
