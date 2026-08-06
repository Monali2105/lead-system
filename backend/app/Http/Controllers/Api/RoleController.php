<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\Permission;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class RoleController extends Controller
{
    public function index()
    {
        $roles = Role::with('permissions')->get();
        return response()->json(['roles' => $roles]);
    }

    public function permissions()
    {
        $permissions = Permission::all()->groupBy('group');
        return response()->json(['permissions' => $permissions]);
    }

    public function updatePermissions(Request $request, Role $role)
    {
        $request->validate(['permissions' => 'required|array', 'permissions.*' => 'exists:permissions,id']);
        $role->permissions()->sync($request->permissions);
        return response()->json(['role' => $role->load('permissions'), 'message' => 'Permissions updated.']);
    }

    
    public function show()
    {
        $roles = Role::select(
                'id',
                'name',
                'slug',
                'description',
                'created_at',
                'updated_at'
            )
            ->orderBy('id', 'asc')
            ->get();

        return response()->json([
            'status' => true,
            'message' => 'Roles fetched successfully.',
            'data' => $roles
        ], 200);
    }



    public function store(Request $request)
    {
        try {
            $validated = $request->validate(
                [
                    'name' => 'required|string|max:255|unique:roles,name',
                    'description' => 'nullable|string|max:500',
                ],
                [
                    'name.required' => 'Role name is required.',
                    'name.unique' => 'Role name already exists.',
                ]
            );

            $role = Role::create([
                'name' => $validated['name'],
                'slug' => Str::slug($validated['name']),
                'description' => $validated['description'] ?? null,
                'status' => 'Y', // Default Active
            ]);

            return response()->json([
                'status' => true,
                'message' => 'Role created successfully.',
                'role' => $role,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }


    public function update(Request $request, Role $role)
    {
        $validated = $request->validate(
            [
                'name' => 'required|string|max:255|unique:roles,name,' . $role->id,
                'description' => 'nullable|string|max:500',
            ],
            [
                'name.required' => 'Role name is required.',
                'name.unique' => 'Role name already exists.',
            ]
        );

        $role->update([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Role updated successfully.',
            'role' => $role->fresh(),
        ], 200);
    }



    public function destroy(Role $role)
    {
        $role->permissions()->detach();

        $role->delete();

        return response()->json([
            'status' => true,
            'message' => 'Role deleted successfully.'
        ], 200);
    }


    public function updateStatus(Request $request, Role $role)
    {
        $validated = $request->validate(
            [
                'status' => 'required|in:Y,N',
            ],
            [
                'status.required' => 'Status is required.',
                'status.in' => 'Status must be either Y or N.',
            ]
        );

        $role->update([
            'status' => $validated['status'],
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Role status updated successfully.',
            'role' => $role,
        ]);
    }
}
