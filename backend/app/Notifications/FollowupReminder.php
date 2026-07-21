<?php

namespace App\Notifications;

use App\Models\Followup;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class FollowupReminder extends Notification
{
    use Queueable;

    public function __construct(public Followup $followup) {}

    public function via(object $notifiable): array
    {
        return ['database'];
    }

    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'followup_reminder',
            'title' => 'Follow-up Scheduled',
            'message' => ucfirst($this->followup->type) . " scheduled for {$this->followup->lead->name} on {$this->followup->scheduled_at->format('M d, Y H:i')}",
            'followup_id' => $this->followup->id,
            'lead_id' => $this->followup->lead_id,
        ];
    }
}
