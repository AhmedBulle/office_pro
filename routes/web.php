<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\LeaveRequestController as AdminLeaveRequestController;
use App\Http\Controllers\Admin\EmployeeController;
use App\Http\Controllers\Employee\DashboardController as EmployeeDashboardController;
use App\Http\Controllers\Employee\LeaveRequestController;
use App\Models\User;
use App\Models\LeaveRequest;
use App\Models\Activity;
use App\Models\Schedule;


// ADD THIS ROUTE FIRST (before any other routes)
Route::get('/storage/{path}', function ($path) {
    $file = storage_path('app/public/' . $path);
    
    if (!file_exists($file)) {
        abort(404);
    }
    
    return response()->file($file);
})->where('path', '.*')->name('storage.serve');

/*
|--------------------------------------------------------------------------
| Landing Page
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    if (Auth::check()) {
        if (Auth::user()->role === 'admin') {
            return redirect('/admin/dashboard');
        }
        return redirect('/employee/dashboard');
    }
    
    return Inertia::render('Landing');
})->name('home');

/*
|--------------------------------------------------------------------------
| Authentication
|--------------------------------------------------------------------------
*/

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'create'])->name('login');
    Route::post('/login', [LoginController::class, 'store']);
});

Route::post('/logout', [LoginController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
        
        Route::post('/employees', [EmployeeController::class, 'store'])->name('employees.store');
        Route::put('/employees/{id}', [EmployeeController::class, 'update'])->name('employees.update');
        Route::delete('/employees/{id}', [EmployeeController::class, 'destroy'])->name('employees.destroy');
        
        Route::get('/employees', function () {
            $employees = User::where('role', 'employee')
                ->select('id', 'name', 'email', 'phone', 'department', 'position', 'join_date', 'status')
                ->get()
                ->map(function ($employee) {
                    return [
                        'id' => $employee->id,
                        'name' => $employee->name,
                        'email' => $employee->email,
                        'phone' => $employee->phone ?? 'N/A',
                        'role' => $employee->position ?? 'Employee',
                        'department' => $employee->department ?? 'General',
                        'joinDate' => $employee->join_date ? \Carbon\Carbon::parse($employee->join_date)->format('Y-m-d') : now()->format('Y-m-d'),
                        'status' => $employee->status,
                    ];
                });

            return Inertia::render('Admin/Employees', [
                'employees' => $employees,
            ]);
        })->name('employees');
        
        Route::get('/leave-requests', function () {
            $requests = LeaveRequest::with(['user', 'reviewer'])
                ->latest()
                ->get()
                ->map(function ($request) {
                    return [
                        'id' => $request->id,
                        'employeeName' => $request->user->name,
                        'employeeEmail' => $request->user->email,
                        'leaveType' => ucfirst($request->leave_type) . ' Leave',
                        'startDate' => \Carbon\Carbon::parse($request->start_date)->format('Y-m-d'),
                        'endDate' => \Carbon\Carbon::parse($request->end_date)->format('Y-m-d'),
                        'days' => $request->days,
                        'reason' => $request->reason,
                        'status' => $request->status,
                        'submittedDate' => \Carbon\Carbon::parse($request->created_at)->format('Y-m-d'),
                        'reviewedBy' => $request->reviewer?->name,
                        'reviewedDate' => $request->reviewed_at ? \Carbon\Carbon::parse($request->reviewed_at)->format('Y-m-d') : null,
                    ];
                });

            return Inertia::render('Admin/LeaveRequests', [
                'requests' => $requests,
            ]);
        })->name('leave-requests');
        
        Route::post('/leave-requests/{id}/approve', [AdminLeaveRequestController::class, 'approve'])
            ->name('leave-requests.approve');
        Route::post('/leave-requests/{id}/reject', [AdminLeaveRequestController::class, 'reject'])
            ->name('leave-requests.reject');
        
        Route::get('/reports', function () {
            return Inertia::render('Admin/Reports');
        })->name('reports');
    });

/*
|--------------------------------------------------------------------------
| Employee Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'employee'])
    ->group(function () {
        Route::get('/employee/dashboard', [EmployeeDashboardController::class, 'index'])->name('employee.dashboard');
        
        Route::get('/employee/leave-requests', function () {
            $requests = LeaveRequest::where('user_id', Auth::id())
                ->with('reviewer')
                ->latest()
                ->get()
                ->map(function ($request) {
                    return [
                        'id' => $request->id,
                        'leaveType' => ucfirst($request->leave_type) . ' Leave',
                        'startDate' => \Carbon\Carbon::parse($request->start_date)->format('Y-m-d'),
                        'endDate' => \Carbon\Carbon::parse($request->end_date)->format('Y-m-d'),
                        'days' => $request->days,
                        'reason' => $request->reason,
                        'status' => $request->status,
                        'submittedDate' => \Carbon\Carbon::parse($request->created_at)->format('Y-m-d'),
                        'reviewedBy' => $request->reviewer?->name,
                        'reviewedDate' => $request->reviewed_at ? \Carbon\Carbon::parse($request->reviewed_at)->format('Y-m-d') : null,
                    ];
                });

            $leaveBalance = [
                'annual' => 12,
                'sick' => 8,
                'personal' => 5,
            ];

            return Inertia::render('Employee/LeaveRequests', [
                'requests' => $requests,
                'leaveBalance' => $leaveBalance,
            ]);
        })->name('employee.leave-requests');
        
        Route::post('/employee/leave-requests', [LeaveRequestController::class, 'store'])
            ->name('employee.leave-requests.store');
        
        Route::get('/employee/schedule', function () {
            return Inertia::render('Employee/Schedule');
        })->name('employee.schedule');
    });