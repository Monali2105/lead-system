<?php

namespace App\Notifications;

use App\Models\Lead;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class LeadAssigned extends Notification
{
    use Queueable;

    public function __construct(public Lead $lead) {}

    public function via(object $notifiable): array
    {
        return ['database', 'mail'];
    }

    public function toMail(object $notifiable): \Illuminate\Notifications\Messages\MailMessage
    {
        return (new \Illuminate\Notifications\Messages\MailMessage)
            ->subject('LeadFlow CRM: Lead Assigned - ' . $this->lead->name)
            ->line('You have been assigned a new lead: ' . $this->lead->name)
            ->line('Company: ' . ($this->lead->company ?? 'N/A'))
            ->line('Budget: $' . number_format($this->lead->budget ?? 0, 2))
            ->action('View Lead Details', url('/leads/' . $this->lead->id))
            ->line('Thank you for using LeadFlow CRM!');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'lead_assigned',
            'title' => 'Lead Assigned',
            'message' => "You have been assigned the lead: {$this->lead->name}",
            'lead_id' => $this->lead->id,
            'lead_name' => $this->lead->name,
        ];
    }
}
