import { Head } from '@inertiajs/react';
import AdminLayout from '../../Components/Layout/AdminLayout';
import { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Calendar,
  Clock,
  Download,
  Filter,
  Activity,
} from 'lucide-react';

export default function Reports() {
  const [dateRange, setDateRange] = useState('thisMonth');
  const [reportType, setReportType] = useState('attendance');

  // Mock data for charts
  const attendanceData = [
    { month: 'Jan', rate: 94 },
    { month: 'Feb', rate: 96 },
    { month: 'Mar', rate: 95 },
    { month: 'Apr', rate: 97 },
    { month: 'May', rate: 96 },
    { month: 'Jun', rate: 98 },
  ];

  const departmentData = [
    { department: 'Engineering', employees: 45, attendance: 96 },
    { department: 'Marketing', employees: 20, attendance: 94 },
    { department: 'Sales', employees: 30, attendance: 95 },
    { department: 'HR', employees: 10, attendance: 98 },
    { department: 'Design', employees: 15, attendance: 97 },
  ];

  const leaveData = [
    { type: 'Annual Leave', count: 45, percentage: 40 },
    { type: 'Sick Leave', count: 30, percentage: 27 },
    { type: 'Personal Leave', count: 20, percentage: 18 },
    { type: 'Emergency Leave', count: 17, percentage: 15 },
  ];

  return (
    <AdminLayout>
      <Head title="Reports & Analytics" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reports & Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Comprehensive insights into your workforce
            </p>
          </div>
          <button className="flex items-center gap-2 bg-primary hover:bg-steel text-white px-6 py-3 rounded-lg transition">
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
          <div className="flex flex-col md:flex-row gap-4">
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="attendance">Attendance Report</option>
              <option value="leave">Leave Report</option>
              <option value="department">Department Report</option>
              <option value="performance">Performance Report</option>
            </select>

            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="thisWeek">This Week</option>
              <option value="thisMonth">This Month</option>
              <option value="lastMonth">Last Month</option>
              <option value="thisQuarter">This Quarter</option>
              <option value="thisYear">This Year</option>
            </select>

            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-steel rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-steel transition">
              <Filter className="w-5 h-5" />
              More Filters
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary/20 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div className="flex items-center text-green-400 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                +5.2%
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg. Attendance</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">96.5%</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">vs last month</p>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <Calendar className="w-6 h-6 text-green-400" />
              </div>
              <div className="flex items-center text-red-400 text-sm">
                <TrendingDown className="w-4 h-4 mr-1" />
                -2.1%
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Leave Requests</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">112</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">This month</p>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-500/20 rounded-lg">
                <Clock className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex items-center text-green-400 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                +8.3%
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg. Hours/Week</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">42.5</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Per employee</p>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <Activity className="w-6 h-6 text-purple-400" />
              </div>
              <div className="flex items-center text-green-400 text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                +12.5%
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Productivity</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">92%</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Overall score</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Attendance Trend */}
          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Attendance Trend
              </h3>
              <BarChart3 className="w-5 h-5 text-gray-400" />
            </div>
            <div className="h-64 flex items-end justify-between gap-4">
              {attendanceData.map((data, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-primary/20 rounded-t relative group">
                    <div
                      style={{ height: `${data.rate * 2.5}px` }}
                      className="w-full bg-gradient-to-t from-primary to-blue-300 rounded-t group-hover:from-primary/80 group-hover:to-blue-200 transition-all cursor-pointer"
                    >
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-medium text-gray-900 dark:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        {data.rate}%
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    {data.month}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Leave Types Distribution */}
          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Leave Distribution
              </h3>
              <Calendar className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {leaveData.map((leave, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {leave.type}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {leave.count} ({leave.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-steel/30 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${leave.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Department Performance */}
        <div className="bg-white dark:bg-navy rounded-lg border border-gray-200 dark:border-steel overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-steel">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Department Performance
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-steel/30">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Employees
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Attendance Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Performance
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-steel">
                {departmentData.map((dept, i) => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-steel/20 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {dept.department}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white">{dept.employees}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-gray-200 dark:bg-steel/30 rounded-full h-2 max-w-[100px]">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${dept.attendance}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {dept.attendance}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          dept.attendance >= 97
                            ? 'bg-green-500/20 text-green-400'
                            : dept.attendance >= 95
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}
                      >
                        {dept.attendance >= 97
                          ? 'Excellent'
                          : dept.attendance >= 95
                          ? 'Good'
                          : 'Average'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}