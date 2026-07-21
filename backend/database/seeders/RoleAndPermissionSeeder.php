<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\Permission;

class RoleAndPermissionSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            // Leads
            ['name' => 'View Leads', 'slug' => 'leads.view', 'group' => 'Leads'],
            ['name' => 'Create Leads', 'slug' => 'leads.create', 'group' => 'Leads'],
            ['name' => 'Edit Leads', 'slug' => 'leads.edit', 'group' => 'Leads'],
            ['name' => 'Delete Leads', 'slug' => 'leads.delete', 'group' => 'Leads'],
            ['name' => 'Export Leads', 'slug' => 'leads.export', 'group' => 'Leads'],
            // Follow Ups
            ['name' => 'View Follow Ups', 'slug' => 'followups.view', 'group' => 'Follow Ups'],
            ['name' => 'Create Follow Ups', 'slug' => 'followups.create', 'group' => 'Follow Ups'],
            ['name' => 'Edit Follow Ups', 'slug' => 'followups.edit', 'group' => 'Follow Ups'],
            ['name' => 'Delete Follow Ups', 'slug' => 'followups.delete', 'group' => 'Follow Ups'],
            // Users
            ['name' => 'View Users', 'slug' => 'users.view', 'group' => 'Users'],
            ['name' => 'Create Users', 'slug' => 'users.create', 'group' => 'Users'],
            ['name' => 'Edit Users', 'slug' => 'users.edit', 'group' => 'Users'],
            ['name' => 'Delete Users', 'slug' => 'users.delete', 'group' => 'Users'],
            // Roles
            ['name' => 'View Roles', 'slug' => 'roles.view', 'group' => 'Roles'],
            ['name' => 'Edit Role Permissions', 'slug' => 'roles.edit', 'group' => 'Roles'],
            // Reports
            ['name' => 'View Reports', 'slug' => 'reports.view', 'group' => 'Reports'],
        ];

        foreach ($permissions as $perm) {
            Permission::firstOrCreate(['slug' => $perm['slug']], $perm);
        }

        $allPermissions = Permission::pluck('id')->toArray();
        $leadPermissions = Permission::whereIn('slug', ['leads.view','leads.create','leads.edit','leads.export','followups.view','followups.create','followups.edit'])->pluck('id')->toArray();
        $viewOnly = Permission::whereIn('slug', ['leads.view','followups.view'])->pluck('id')->toArray();
        $salesManager = Permission::whereIn('slug', ['leads.view','leads.create','leads.edit','leads.export','followups.view','followups.create','followups.edit','followups.delete','reports.view','users.view'])->pluck('id')->toArray();
        $marketing = Permission::whereIn('slug', ['leads.view','leads.create','leads.edit','leads.export','followups.view','followups.create','reports.view'])->pluck('id')->toArray();

        $roles = [
            ['name' => 'Super Admin', 'slug' => 'super-admin', 'description' => 'Full system access', 'permissions' => $allPermissions],
            ['name' => 'Admin', 'slug' => 'admin', 'description' => 'Administrative access', 'permissions' => $allPermissions],
            ['name' => 'Sales Manager', 'slug' => 'sales-manager', 'description' => 'Manages sales team and leads', 'permissions' => $salesManager],
            ['name' => 'Sales Executive', 'slug' => 'sales-executive', 'description' => 'Handles leads and followups', 'permissions' => $leadPermissions],
            ['name' => 'Marketing', 'slug' => 'marketing', 'description' => 'Marketing and lead generation', 'permissions' => $marketing],
            ['name' => 'Viewer', 'slug' => 'viewer', 'description' => 'Read-only access', 'permissions' => $viewOnly],
        ];

        foreach ($roles as $roleData) {
            $perms = $roleData['permissions'];
            unset($roleData['permissions']);
            $role = Role::firstOrCreate(['slug' => $roleData['slug']], $roleData);
            $role->permissions()->sync($perms);
        }
    }
}
