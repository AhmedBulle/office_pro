<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\LeaveRequest;
use App\Models\Activity;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'user' => [
                'name' => auth()->user()->name,
                'email' => auth()->user()->email,
            ],
            'stats' => [
                'totalEmployees' => User::where('role', 'employee')->count(),
                'pendingLeaves' => LeaveRequest::where('status', 'pending')->count(),
                'todayActivity' => Activity::whereDate('date', today())->count(),
            ]
        ]);
    }
}