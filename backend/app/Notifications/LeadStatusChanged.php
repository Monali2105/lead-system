<?php

namespace App\Notifications;

use App\Models\Lead;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class LeadStatusChanged extends Notification
{
    use Queueable;

    public function __construct(public Lead $lead, public string $oldStatus) {}

    public function via(object $notifiable): array
    {
        return ['database', 'mail'];
    }

    public function toMail(object $notifiable): \Illuminate\Notifications\Messages\MailMessage
    {
        return (new \Illuminate\Notifications\Messages\MailMessage)
            ->subject('LeadFlow CRM: Lead Status Changed - ' . $this->lead->name)
            ->line("The status of the lead '{$this->lead->name}' has been updated.")
            ->line("Previous Status: " . ucfirst($this->oldStatus))
            ->line("New Status: " . ucfirst($this->lead->status))
            ->action('View Lead Details', url('/leads/' . $this->lead->id))
            ->line('Thank you for using LeadFlow CRM!');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'status_changed',
            'title' => 'Lead Status Changed',
            'message' => "Lead '{$this->lead->name}' status changed from {$this->oldStatus} to {$this->lead->status}",
            'lead_id' => $this->lead->id,
            'lead_name' => $this->lead->name,
            'old_status' => $this->oldStatus,
            'new_status' => $this->lead->status,
        ];
    }
}
