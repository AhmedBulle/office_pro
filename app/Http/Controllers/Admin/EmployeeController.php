<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\Rule;

class EmployeeController extends Controller
{
    public function store(Request $request)
    {
        Log::info('Store method called', [
            'has_avatar' => $request->hasFile('avatar'),
            'avatar_name' => $request->file('avatar')?->getClientOriginalName()
        ]);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
            'phone' => 'nullable|string|max:20',
            'department' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'join_date' => 'required|date',
            'status' => 'required|in:active,inactive,on-leave',
            'avatar' => 'nullable|image|mimes:jpeg,jpg,png,gif|max:2048',
        ]);

        // Handle avatar upload
        if ($request->hasFile('avatar')) {
            $avatarPath = $request->file('avatar')->store('avatars', 'public');
            $validated['avatar'] = '/storage/' . $avatarPath;
            
            Log::info('Avatar uploaded', [
                'path' => $validated['avatar']
            ]);
        }

        $validated['password'] = Hash::make($validated['password']);
        $validated['role'] = 'employee';

        $employee = User::create($validated);

        Log::info('Employee created', [
            'id' => $employee->id,
            'avatar' => $employee->avatar
        ]);

        return redirect()->back()->with('success', 'Employee added successfully!');
    }

    public function update(Request $request, $id)
    {
        $employee = User::findOrFail($id);

        Log::info('Update method called', [
            'employee_id' => $id,
            'has_avatar' => $request->hasFile('avatar'),
            'remove_avatar' => $request->boolean('remove_avatar'),
            'current_avatar' => $employee->avatar
        ]);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'email', Rule::unique('users')->ignore($employee->id)],
            'phone' => 'nullable|string|max:20',
            'department' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'join_date' => 'required|date',
            'status' => 'required|in:active,inactive,on-leave',
            'avatar' => 'nullable|image|mimes:jpeg,jpg,png,gif|max:2048',
            'remove_avatar' => 'nullable|boolean',
        ]);

        // Handle avatar removal
        if ($request->boolean('remove_avatar')) {
            if ($employee->avatar) {
                $oldPath = str_replace('/storage/', '', $employee->avatar);
                Storage::disk('public')->delete($oldPath);
                Log::info('Avatar removed', ['old_path' => $oldPath]);
            }
            $validated['avatar'] = null;
        }
        // Handle new avatar upload
        elseif ($request->hasFile('avatar')) {
            // Delete old avatar if exists
            if ($employee->avatar) {
                $oldPath = str_replace('/storage/', '', $employee->avatar);
                Storage::disk('public')->delete($oldPath);
                Log::info('Old avatar deleted', ['old_path' => $oldPath]);
            }
            
            // Upload new avatar
            $avatarPath = $request->file('avatar')->store('avatars', 'public');
            $validated['avatar'] = '/storage/' . $avatarPath;
            
            Log::info('New avatar uploaded', [
                'path' => $validated['avatar']
            ]);
        }

        // Remove fields that shouldn't be updated
        unset($validated['remove_avatar']);

        $employee->update($validated);

        Log::info('Employee updated', [
            'id' => $employee->id,
            'avatar' => $employee->avatar
        ]);

        return redirect()->back()->with('success', 'Employee updated successfully!');
    }

    public function destroy($id)
    {
        $employee = User::findOrFail($id);

        // Delete avatar if exists
        if ($employee->avatar) {
            $avatarPath = str_replace('/storage/', '', $employee->avatar);
            Storage::disk('public')->delete($avatarPath);
            
            Log::info('Avatar deleted during employee deletion', [
                'employee_id' => $id,
                'avatar_path' => $avatarPath
            ]);
        }

        $employee->delete();

        return redirect()->back()->with('success', 'Employee deleted successfully!');
    }
}