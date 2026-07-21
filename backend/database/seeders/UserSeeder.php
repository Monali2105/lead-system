<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Role;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            ['name' => 'Super Admin', 'email' => 'superadmin@leadflow.com', 'role' => 'super-admin'],
            ['name' => 'Admin User', 'email' => 'admin@leadflow.com', 'role' => 'admin'],
            ['name' => 'Sales Manager', 'email' => 'manager@leadflow.com', 'role' => 'sales-manager'],
            ['name' => 'Sales Executive', 'email' => 'sales@leadflow.com', 'role' => 'sales-executive'],
            ['name' => 'Marketing User', 'email' => 'marketing@leadflow.com', 'role' => 'marketing'],
            ['name' => 'Viewer User', 'email' => 'viewer@leadflow.com', 'role' => 'viewer'],
        ];

        foreach ($users as $userData) {
            $role = Role::where('slug', $userData['role'])->first();
            User::firstOrCreate(
                ['email' => $userData['email']],
                [
                    'name' => $userData['name'],
                    'password' => Hash::make('password'),
                    'role_id' => $role?->id,
                    'status' => 'active',
                ]
            );
        }
    }
}
