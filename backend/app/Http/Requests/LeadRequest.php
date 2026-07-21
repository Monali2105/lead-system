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
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'industry' => 'nullable|string|max:100',
            'lead_source' => 'nullable|string|max:100',
            'campaign' => 'nullable|string|max:100',
            'interested_product' => 'nullable|string|max:255',
            'budget' => 'nullable|numeric|min:0',
            'priority' => 'in:low,medium,high',
            'status' => 'in:new,contacted,qualified,proposal,negotiation,won,lost',
            'assigned_user_id' => 'nullable|exists:users,id',
            'follow_up_date' => 'nullable|date',
            'tags' => 'nullable|array',
            'tags.*' => 'string',
            'business_card' => 'nullable|file|image|max:5120',
        ];
    }
}
