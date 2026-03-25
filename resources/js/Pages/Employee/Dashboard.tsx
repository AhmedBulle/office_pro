import { Head, Link } from '@inertiajs/react';
import EmployeeLayout from '../../Components/Layout/EmployeeLayout';
import {
  Calendar,
  Clock,
  FileText,
  TrendingUp,
  Activity,
  CheckCircle,
  XCircle,
  AlertCircle,
  Timer,
  Award,
  Target,
} from 'lucide-react';

interface EmployeeDashboardProps {
  user: {
    name: string;
    email: string;
  };
}

export default function Dashboard({ user }: EmployeeDashboardProps) {
  return (
    <EmployeeLayout>
      <Head title="Employee Dashboard" />

      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome back, {user.name}!</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Here's your overview for today</p>
        </div>

        {/* Stats Grid - FIXED: All cards now support light/dark mode */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Hours Today - FIXED */}
          <div className="p-6 rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <TrendingUp className="h-4 w-4 text-green-400" />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">Hours Today</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">7.5 hrs</p>
            <p className="text-sm text-green-400 mt-1">On track</p>
          </div>

          {/* Leave Balance - FIXED */}
          <div className="p-6 rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Calendar className="h-5 w-5 text-blue-400" />
              </div>
              <AlertCircle className="h-4 w-4 text-blue-400" />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">Leave Balance</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">12 days</p>
            <p className="text-sm text-blue-400 mt-1">Annual leave remaining</p>
          </div>

          {/* Pending Requests - FIXED */}
          <div className="p-6 rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-yellow-500/20 rounded-lg">
                <FileText className="h-5 w-5 text-yellow-400" />
              </div>
              <Timer className="h-4 w-4 text-yellow-400" />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">Pending Requests</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">2</p>
            <p className="text-sm text-yellow-400 mt-1">Awaiting approval</p>
          </div>

          {/* Tasks Completed - FIXED */}
          <div className="p-6 rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-400" />
              </div>
              <Award className="h-4 w-4 text-green-400" />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">Tasks This Week</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">24/30</p>
            <p className="text-sm text-green-400 mt-1">80% completion rate</p>
          </div>
        </div>

        {/* Content Grid - FIXED */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activities - FIXED */}
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activities</h3>
                <Link
                  href="/employee/activities"
                  className="text-sm text-primary hover:text-steel font-medium"
                >
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {[
                  {
                    icon: CheckCircle,
                    title: 'Task Completed',
                    desc: 'Finished quarterly report analysis',
                    time: '10 min ago',
                    color: 'green',
                  },
                  {
                    icon: FileText,
                    title: 'Leave Request Submitted',
                    desc: 'Annual leave for 5 days - Under review',
                    time: '2 hours ago',
                    color: 'yellow',
                  },
                  {
                    icon: Clock,
                    title: 'Clocked In',
                    desc: 'Started work day at 9:00 AM',
                    time: '7 hours ago',
                    color: 'blue',
                  },
                  {
                    icon: Activity,
                    title: 'Meeting Attended',
                    desc: 'Team sync-up meeting (30 mins)',
                    time: '1 day ago',
                    color: 'purple',
                  },
                  {
                    icon: Target,
                    title: 'Goal Achieved',
                    desc: 'Completed project milestone #3',
                    time: '2 days ago',
                    color: 'green',
                  },
                ].map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-steel transition-colors cursor-pointer"
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        activity.color === 'green'
                          ? 'bg-green-500/20'
                          : activity.color === 'yellow'
                          ? 'bg-yellow-500/20'
                          : activity.color === 'blue'
                          ? 'bg-blue-500/20'
                          : 'bg-purple-500/20'
                      }`}
                    >
                      <activity.icon
                        className={`h-4 w-4 ${
                          activity.color === 'green'
                            ? 'text-green-400'
                            : activity.color === 'yellow'
                            ? 'text-yellow-400'
                            : activity.color === 'blue'
                            ? 'text-blue-400'
                            : 'text-purple-400'
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{activity.title}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{activity.desc}</p>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">{activity.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats & Info - FIXED */}
          <div className="space-y-6">
            {/* This Week - FIXED */}
            <div className="rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">This Week</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Hours Logged</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">37.5 / 40</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-steel rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '93%' }}></div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Tasks Complete</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">24 / 30</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-steel rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Meetings</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">8</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-steel rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </div>

            {/* Upcoming Schedule - FIXED */}
            <div className="rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Upcoming Schedule</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 py-2">
                  <div className="p-1 bg-primary/20 rounded">
                    <Calendar className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Team Meeting</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Today, 2:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-2">
                  <div className="p-1 bg-yellow-500/20 rounded">
                    <Clock className="h-4 w-4 text-yellow-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Project Review</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Tomorrow, 10:00 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-2">
                  <div className="p-1 bg-green-500/20 rounded">
                    <FileText className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Report Deadline</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Friday, 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions - FIXED */}
        <div className="bg-white dark:bg-navy p-6 rounded-xl border border-gray-200 dark:border-steel">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/employee/leave-requests"
              className="flex items-center p-4 bg-primary hover:bg-steel rounded-lg transition"
            >
              <FileText className="w-6 h-6 text-blue-100 mr-3" />
              <div>
                <span className="text-white font-medium block">Request Leave</span>
                <span className="text-xs text-blue-200">Submit new request</span>
              </div>
            </Link>

            <Link
              href="/employee/activities"
              className="flex items-center p-4 bg-gray-100 dark:bg-steel hover:bg-gray-200 dark:hover:bg-primary rounded-lg transition"
            >
              <Activity className="w-6 h-6 text-primary dark:text-blue-100 mr-3" />
              <div>
                <span className="text-gray-900 dark:text-white font-medium block">Log Activity</span>
                <span className="text-xs text-gray-600 dark:text-blue-200">Track your work</span>
              </div>
            </Link>

            <Link
              href="/employee/schedule"
              className="flex items-center p-4 bg-gray-50 dark:bg-midnight hover:bg-gray-100 dark:hover:bg-steel rounded-lg transition border border-gray-200 dark:border-steel"
            >
              <Calendar className="w-6 h-6 text-primary dark:text-blue-100 mr-3" />
              <div>
                <span className="text-gray-900 dark:text-white font-medium block">View Schedule</span>
                <span className="text-xs text-gray-600 dark:text-blue-200">Check your calendar</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </EmployeeLayout>
  );
}