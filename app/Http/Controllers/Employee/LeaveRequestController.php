<?php

namespace App\Http\Controllers\Employee;

use App\Http\Controllers\Controller;
use App\Models\LeaveRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LeaveRequestController extends Controller
{
    // Store a new leave request
    public function store(Request $request)
    {
        // Validate the request
        $validator = Validator::make($request->all(), [
            'leave_type' => 'required|in:annual,sick,personal,emergency',
            'start_date' => 'required|date|after_or_equal:today',
            'end_date' => 'required|date|after:start_date',
            'days' => 'required|integer|min:1',
            'reason' => 'required|string|min:10|max:500',
        ]);

        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput();
        }

        // Create the leave request
        LeaveRequest::create([
            'user_id' => auth()->id(),
            'leave_type' => $request->leave_type,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'days' => $request->days,
            'reason' => $request->reason,
            'status' => 'pending',
        ]);

        return redirect()->route('employee.leave-requests')
            ->with('success', 'Leave request submitted successfully! Waiting for admin approval.');
    }
}