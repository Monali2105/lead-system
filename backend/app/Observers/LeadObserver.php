<?php

namespace App\Observers;

use App\Models\Lead;
use App\Jobs\SyncLeadToGoogleSheet;

class LeadObserver
{
    /**
     * Handle the Lead "created" event.
     */
    public function created(Lead $lead)
    {
        // Don't trigger append if the lead was synchronized from Google Sheet itself!
        // To avoid infinite loops or duplicates.
        if (request()->routeIs('*.google-sheet.sync') || app()->runningInConsole()) {
            return;
        }

        dispatch(new SyncLeadToGoogleSheet($lead->id, 'create'));
    }

    /**
     * Handle the Lead "updating" event.
     */
    public function updating(Lead $lead)
    {
        // Capture old values in case they are updated
        $lead->old_email_for_sync = $lead->getOriginal('email');
        $lead->old_phone_for_sync = $lead->getOriginal('phone');
    }

    /**
     * Handle the Lead "updated" event.
     */
    public function updated(Lead $lead)
    {
        if (request()->routeIs('*.google-sheet.sync') || app()->runningInConsole()) {
            return;
        }

        $oldEmail = $lead->old_email_for_sync ?? $lead->getOriginal('email');
        $oldPhone = $lead->old_phone_for_sync ?? $lead->getOriginal('phone');
        dispatch(new SyncLeadToGoogleSheet($lead->id, 'update', $oldEmail, $oldPhone));
    }

    /**
     * Handle the Lead "deleted" event.
     */
    public function deleted(Lead $lead)
    {
        if (request()->routeIs('*.google-sheet.sync') || app()->runningInConsole()) {
            return;
        }

        dispatch(new SyncLeadToGoogleSheet(
            null, 
            'delete', 
            $lead->email, 
            $lead->phone
        ));
    }
}
