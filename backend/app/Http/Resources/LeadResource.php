<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class LeadResource extends JsonResource
{
    

   public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'lead_score' => $this->lead_score,
            'company' => $this->company,
            'email' => $this->email,
            'phone' => $this->phone,
            'wp_mobile' => $this->wp_mobile,
            'address' => $this->address,
            'industry' => $this->industry,
            'lead_source' => $this->lead_source,
            'other_source' => $this->other_source,
            'campaign' => $this->campaign,
            'interested_product' => $this->interested_product,
            'budget' => $this->budget,
            'priority' => $this->priority,
            'status' => $this->status,
            'site_visit' => $this->site_visit,
            

            'country_id' => $this->country,
            'country_name' => $this->whenLoaded('country', fn() => $this->country?->name),

            'state_id' => $this->state,
            'state_name' => $this->whenLoaded('state', fn() => $this->state?->name),

            'city_id' => $this->city,
            'city_name' => $this->whenLoaded('city', fn() => $this->city?->city),

            // Property Details
            'property_type' => $this->property_type,
            'property_category' => $this->property_category,
            'property_areas' => $this->property_areas,
            'area' => $this->area,

            'preferred_location' => $this->preferred_location,
            'time_period' => $this->time_period,
            'remark' => $this->remark,

            'assigned_user_id' => $this->assigned_user_id,
            'assigned_user' => $this->whenLoaded('assignedUser', fn() => [
                'id' => $this->assignedUser->id,
                'name' => $this->assignedUser->name,
            ]),

            'created_by' => $this->whenLoaded('createdBy', fn() => [
                'id' => $this->createdBy->id,
                'name' => $this->createdBy->name,
            ]),

            'follow_up_date' => optional($this->follow_up_date)->format('Y-m-d\TH:i'),
            'tags' => $this->tags ?? [],

            'business_card_url' => $this->business_card_path
                ? Storage::disk('public')->url($this->business_card_path)
                : null,

            'followups' => $this->whenLoaded('followups'),

            'notes' => $this->whenLoaded('notes'),

            'documents' => $this->whenLoaded('documents', function () {
                return $this->documents->map(fn($d) => [
                    'id' => $d->id,
                    'file_name' => $d->file_name,
                    'file_url' => Storage::disk('public')->url($d->file_path),
                    'file_size' => $d->file_size,
                    'file_type' => $d->file_type,
                    'user' => $d->user?->only('id', 'name'),
                    'created_at' => $d->created_at,
                ]);
            }),

            'activity_logs' => $this->whenLoaded('activityLogs'),

            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
