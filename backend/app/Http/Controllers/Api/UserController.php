<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $query = User::with('role');
        if ($request->search) {
            $s = $request->search;
            $query->where(fn($q) => $q->where('name', 'like', "%$s%")->orWhere('email', 'like', "%$s%"));
        }
        if ($request->role_id) $query->where('role_id', $request->role_id);
        if ($request->status) $query->where('status', $request->status);

        return UserResource::collection($query->paginate(15));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'role_id' => 'required|exists:roles,id',
            'phone' => 'nullable|string|unique:users,phone',
            'wp_mobile' => 'nullable|string|unique:users,wp_mobile',
            'gender' => 'nullable|string',
            'status' => 'in:active,inactive',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role_id' => $request->role_id,
            'phone' => $request->phone,
            'wp_mobile' => $request->wp_mobile,
            'gender' => $request->gender,
            'status' => $request->status ?? 'active',
        ]);

        return response()->json(['user' => new UserResource($user->load('role')), 'message' => 'User created.'], 201);
    }

    public function show(User $user)
    {
        return response()->json(['user' => new UserResource($user->load('role'))]);
    }

    public function update(Request $request, User $user)
    {
        $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $user->id,
            'role_id' => 'sometimes|exists:roles,id',
            'phone' => 'nullable|string|unique:users,phone',
            'status' => 'in:active,inactive',
            'password' => 'nullable|string|min:8',
            'wp_mobile' => 'nullable|string|unique:users,wp_mobile',
            'gender' => 'nullable|string',
        ]);

        $data = $request->only('name', 'email', 'role_id', 'phone', 'status', 'wp_mobile','gender');
        if ($request->filled('password')) {
            $data['password'] = Hash::make($request->password);
        }

        $user->update($data);
        return response()->json(['user' => new UserResource($user->load('role')), 'message' => 'User updated.']);
    }

    public function destroy(User $user)
    {
        if ($user->id === auth()->id()) {
            return response()->json(['message' => 'Cannot delete your own account.'], 403);
        }
        $user->delete();
        return response()->json(['message' => 'User deleted.']);
    }


    public function resetPassword(Request $request, $id)
    {
        $request->validate([
            'password' => 'required|string|min:8',
        ]);

        $user = User::findOrFail($id);

        $user->password = Hash::make($request->password);
        $user->save();

        return response()->json([
            'status' => true,
            'message' => 'Password reset successfully.',
            'user' => $user,
        ], 200);
    }
}
