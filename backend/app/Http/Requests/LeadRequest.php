<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LeadRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'company' => 'nullable|string|max:255',
            // 'email' => 'nullable|email|max:255',
            // 'phone' => 'nullable|string|max:20',
            // Unique Email
            'email' => 'nullable|email|max:255|unique:leads,email',

            // Unique Phone
            'phone' => 'nullable|string|max:20|unique:leads,phone',

            // Unique WhatsApp Number
            'wp_mobile' => 'nullable|string|max:20|unique:leads,wp_mobile',
            
            'address' => 'nullable|string',
            'industry' => 'nullable|string|max:100',
            'lead_source' => 'nullable|string|max:100',
            'other_source' => 'nullable|string|max:100',
            'campaign' => 'nullable|string|max:100',
            'interested_product' => 'nullable|string|max:255',
            'budget' => 'required|string|max:100',
            'priority' => 'in:low,medium,high',
            'status' => 'in:new,contacted,qualified,proposal,negotiation,won,lost',
            'assigned_user_id' => 'nullable|exists:users,id',
            'follow_up_date' => 'nullable|date',
            'tags' => 'nullable|array',
            'tags.*' => 'string',
            'business_card' => 'nullable|file|image|max:5120',
            // 'wp_mobile' => 'nullable|string|max:20',
            'country' => 'nullable|integer|exists:countries,id',
            'state' => 'nullable|integer|exists:states,id',
            'city' => 'nullable|integer|exists:cities,id',

            'property_type' => 'nullable|integer|exists:property_type,id',
            'property_category' => 'nullable|integer|exists:property_categories,id',
            'property_areas' => 'nullable|array',
            'property_areas.*' => 'string',
            'preferred_location' => 'nullable|string|max:100',
            'time_period' => 'nullable|string|max:100',
            'remark' => 'nullable|string|max:1000',
            'site-visit' => 'nullable|string|max:20',

        ];
    }

    
    protected function prepareForValidation()
    {
        $remark = $this->input('remark');

        if (is_array($remark)) {
            $lastRemark = collect($remark)->last();

            $this->merge([
                'remark' => is_array($lastRemark)
                    ? ($lastRemark['remark'] ?? '')
                    : '',
            ]);
        }
    }
}


