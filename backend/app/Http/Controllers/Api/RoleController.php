<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\Permission;
use Illuminate\Http\Request;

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
}
