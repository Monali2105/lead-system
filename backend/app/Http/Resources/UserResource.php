<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'wp_mobile' => $this->wp_mobile,
            'gender' => $this->gender,
            'status' => $this->status,
            'avatar' => $this->avatar,
            'role_id' => $this->role_id,
            'role' => $this->whenLoaded('role', fn() => [
                'id' => $this->role->id,
                'name' => $this->role->name,
                'slug' => $this->role->slug,
                'permissions' => $this->role->permissions?->pluck('slug') ?? [],
            ]),
            'created_at' => $this->created_at,
        ];
    }
}
