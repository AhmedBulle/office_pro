import { Head, Link } from '@inertiajs/react';
import AdminLayout from '../../Components/Layout/AdminLayout';
import {
  Users,
  FileText,
  Calendar,
  TrendingUp,
  Activity,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  UserCheck,
  UserX,
} from 'lucide-react';

interface AdminDashboardProps {
  user: {
    name: string;
    email: string;
  };
  stats: {
    totalEmployees: number;
    pendingLeaves: number;
    todayActivity: number;
  };
}

export default function Dashboard({ user, stats }: AdminDashboardProps) {
  return (
    <AdminLayout>
      <Head title="Admin Dashboard" />

      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Monitor your organization's performance and activities</p>
        </div>

        {/* Stats Grid - FIXED: All cards now have proper light/dark mode */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Employees */}
          <div className="p-6 rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <TrendingUp className="h-4 w-4 text-green-400" />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">Total Employees</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalEmployees}</p>
            <p className="text-sm text-green-400 mt-1">+5 new this month</p>
          </div>

          {/* Pending Leave Requests - FIXED */}
          <div className="p-6 rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-yellow-500/20 rounded-lg">
                <FileText className="h-5 w-5 text-yellow-400" />
              </div>
              <AlertCircle className="h-4 w-4 text-yellow-400" />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">Pending Requests</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.pendingLeaves}</p>
            <p className="text-sm text-yellow-400 mt-1">Needs your attention</p>
          </div>

          {/* Today's Attendance - FIXED */}
          <div className="p-6 rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <UserCheck className="h-5 w-5 text-green-400" />
              </div>
              <TrendingUp className="h-4 w-4 text-green-400" />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">Present Today</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">47/{stats.totalEmployees}</p>
            <p className="text-sm text-green-400 mt-1">94% attendance rate</p>
          </div>

          {/* Today's Activities - FIXED */}
          <div className="p-6 rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Activity className="h-5 w-5 text-blue-400" />
              </div>
              <TrendingUp className="h-4 w-4 text-green-400" />
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">Activities Logged</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.todayActivity}</p>
            <p className="text-sm text-blue-400 mt-1">Active engagement</p>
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
                  href="/admin/reports"
                  className="text-sm text-primary hover:text-steel font-medium"
                >
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {[
                  {
                    icon: CheckCircle,
                    title: 'Leave Approved',
                    desc: 'John Doe - Medical Leave (3 days)',
                    time: '5 min ago',
                    color: 'green',
                  },
                  {
                    icon: FileText,
                    title: 'New Leave Request',
                    desc: 'Jane Smith - Annual Leave (5 days)',
                    time: '15 min ago',
                    color: 'yellow',
                  },
                  {
                    icon: UserCheck,
                    title: 'Employee Check-in',
                    desc: 'Mike Johnson clocked in',
                    time: '30 min ago',
                    color: 'blue',
                  },
                  {
                    icon: XCircle,
                    title: 'Leave Rejected',
                    desc: 'Sarah Williams - Insufficient balance',
                    time: '1 hour ago',
                    color: 'red',
                  },
                  {
                    icon: Users,
                    title: 'New Employee',
                    desc: 'Alex Brown joined the team',
                    time: '2 hours ago',
                    color: 'purple',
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
                          : activity.color === 'red'
                          ? 'bg-red-500/20'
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
                            : activity.color === 'red'
                            ? 'text-red-400'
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

          {/* Quick Stats & Pending Actions - FIXED */}
          <div className="space-y-6">
            {/* Leave Statistics - FIXED */}
            <div className="rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Leave Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Approved Today</span>
                  <span className="text-sm font-medium text-green-400">8</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-steel rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Pending Review</span>
                  <span className="text-sm font-medium text-yellow-400">{stats.pendingLeaves}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-steel rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '50%' }}></div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Rejected</span>
                  <span className="text-sm font-medium text-red-400">2</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-steel rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                </div>
              </div>
            </div>

            {/* Attendance Overview - FIXED */}
            <div className="rounded-xl border border-gray-200 dark:border-steel bg-white dark:bg-navy p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Attendance Today</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Present</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">47</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <UserX className="h-4 w-4 text-red-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Absent</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">3</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">On Leave</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">5</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Late</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">2</span>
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
              href="/admin/leave-requests"
              className="flex items-center p-4 bg-primary hover:bg-steel rounded-lg transition"
            >
              <FileText className="w-6 h-6 text-blue-100 mr-3" />
              <div>
                <span className="text-white font-medium block">Review Requests</span>
                <span className="text-xs text-blue-200">{stats.pendingLeaves} pending</span>
              </div>
            </Link>

            <Link
              href="/admin/employees"
              className="flex items-center p-4 bg-gray-100 dark:bg-steel hover:bg-gray-200 dark:hover:bg-primary rounded-lg transition"
            >
              <Users className="w-6 h-6 text-primary dark:text-blue-100 mr-3" />
              <div>
                <span className="text-gray-900 dark:text-white font-medium block">Manage Employees</span>
                <span className="text-xs text-gray-600 dark:text-blue-200">{stats.totalEmployees} total</span>
              </div>
            </Link>

            <Link
              href="/admin/reports"
              className="flex items-center p-4 bg-gray-50 dark:bg-midnight hover:bg-gray-100 dark:hover:bg-steel rounded-lg transition border border-gray-200 dark:border-steel"
            >
              <Activity className="w-6 h-6 text-primary dark:text-blue-100 mr-3" />
              <div>
                <span className="text-gray-900 dark:text-white font-medium block">View Reports</span>
                <span className="text-xs text-gray-600 dark:text-blue-200">Analytics & insights</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}