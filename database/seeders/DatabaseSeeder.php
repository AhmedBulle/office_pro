<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\LeaveRequest;
use App\Models\Activity;
use App\Models\Schedule;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create Admin User
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'phone' => '+1 234 567 8900',
            'department' => 'Administration',
            'position' => 'System Administrator',
            'join_date' => now()->subYears(2),
            'status' => 'active',
        ]);

        // Create Employees
        $employees = [
            [
                'name' => 'John Doe',
                'email' => 'john@example.com',
                'password' => Hash::make('password'),
                'role' => 'employee',
                'phone' => '+1 234 567 8901',
                'department' => 'Engineering',
                'position' => 'Senior Developer',
                'join_date' => now()->subYear(),
                'status' => 'active',
            ],
            [
                'name' => 'Jane Smith',
                'email' => 'jane@example.com',
                'password' => Hash::make('password'),
                'role' => 'employee',
                'phone' => '+1 234 567 8902',
                'department' => 'Product',
                'position' => 'Product Manager',
                'join_date' => now()->subMonths(8),
                'status' => 'active',
            ],
            [
                'name' => 'Mike Johnson',
                'email' => 'mike@example.com',
                'password' => Hash::make('password'),
                'role' => 'employee',
                'phone' => '+1 234 567 8903',
                'department' => 'Design',
                'position' => 'UI/UX Designer',
                'join_date' => now()->subMonths(6),
                'status' => 'on-leave',
            ],
        ];

        foreach ($employees as $employeeData) {
            $employee = User::create($employeeData);

            // Create Leave Requests for each employee
            LeaveRequest::create([
                'user_id' => $employee->id,
                'leave_type' => 'annual',
                'start_date' => now()->addDays(10),
                'end_date' => now()->addDays(15),
                'days' => 5,
                'reason' => 'Family vacation',
                'status' => 'pending',
            ]);

            // Create Activities
            Activity::create([
                'user_id' => $employee->id,
                'title' => 'Team Meeting',
                'description' => 'Weekly sync-up with the team',
                'date' => now(),
                'start_time' => '09:00',
                'end_time' => '10:00',
                'duration' => '1h',
                'category' => 'meeting',
                'status' => 'completed',
            ]);

            // Create Schedule
            Schedule::create([
                'user_id' => $employee->id,
                'title' => 'Project Planning',
                'description' => 'Q1 planning session',
                'type' => 'meeting',
                'date' => now()->addDays(2),
                'start_time' => '14:00',
                'end_time' => '16:00',
                'location' => 'Conference Room A',
                'attendees' => ['John Doe', 'Jane Smith'],
                'color' => 'bg-blue-500',
            ]);
        }

        $this->command->info('Database seeded successfully!');
        $this->command->info('Admin: admin@example.com / password');
        $this->command->info('Employee: john@example.com / password');
    }
}