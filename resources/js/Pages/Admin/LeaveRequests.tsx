import { Head, Link, usePage } from '@inertiajs/react';
import AdminLayout from '../../Components/Layout/AdminLayout';
import { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  User,
} from 'lucide-react';

interface LeaveRequest {
  id: number;
  employeeName: string;
  employeeEmail: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedDate: string;
}

interface LeaveRequestsPageProps {
  requests: LeaveRequest[];
}

export default function LeaveRequests({ requests = [] }: LeaveRequestsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const { flash } = usePage<{ flash: { success?: string; error?: string } }>().props;

  // Mock data
  const mockRequests: LeaveRequest[] = [
    {
      id: 1,
      employeeName: 'John Doe',
      employeeEmail: 'john.doe@company.com',
      leaveType: 'Annual Leave',
      startDate: '2024-01-15',
      endDate: '2024-01-20',
      days: 5,
      reason: 'Family vacation',
      status: 'pending',
      submittedDate: '2024-01-05',
    },
    {
      id: 2,
      employeeName: 'Jane Smith',
      employeeEmail: 'jane.smith@company.com',
      leaveType: 'Sick Leave',
      startDate: '2024-01-10',
      endDate: '2024-01-12',
      days: 2,
      reason: 'Medical appointment',
      status: 'approved',
      submittedDate: '2024-01-08',
    },
    {
      id: 3,
      employeeName: 'Mike Johnson',
      employeeEmail: 'mike.j@company.com',
      leaveType: 'Personal Leave',
      startDate: '2024-01-25',
      endDate: '2024-01-26',
      days: 2,
      reason: 'Personal matters',
      status: 'pending',
      submittedDate: '2024-01-10',
    },
    {
      id: 4,
      employeeName: 'Sarah Williams',
      employeeEmail: 'sarah.w@company.com',
      leaveType: 'Annual Leave',
      startDate: '2024-02-01',
      endDate: '2024-02-07',
      days: 7,
      reason: 'Holiday trip',
      status: 'rejected',
      submittedDate: '2024-01-12',
    },
    {
      id: 5,
      employeeName: 'Alex Brown',
      employeeEmail: 'alex.b@company.com',
      leaveType: 'Emergency Leave',
      startDate: '2024-01-18',
      endDate: '2024-01-19',
      days: 2,
      reason: 'Family emergency',
      status: 'approved',
      submittedDate: '2024-01-17',
    },
  ];

  const displayRequests = requests.length > 0 ? requests : mockRequests;

  const filteredRequests = displayRequests.filter((req) => {
    const matchesSearch =
      req.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.leaveType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || req.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'rejected':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const stats = {
    total: displayRequests.length,
    pending: displayRequests.filter((r) => r.status === 'pending').length,
    approved: displayRequests.filter((r) => r.status === 'approved').length,
    rejected: displayRequests.filter((r) => r.status === 'rejected').length,
  };

  const handleApprove = (id: number) => {
    return confirm('Are you sure you want to approve this leave request?');
  };

  const handleReject = (id: number) => {
    return confirm('Are you sure you want to reject this leave request?');
  };

  return (
    <AdminLayout>
      <Head title="Leave Requests" />

      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Leave Requests</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Review and manage employee leave requests
          </p>
        </div>

        {/* Success/Error Messages */}
        {flash?.success && (
          <div className="bg-green-500/20 border border-green-500/50 text-green-400 px-4 py-3 rounded-lg">
            {flash.success}
          </div>
        )}

        {flash?.error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg">
            {flash.error}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Requests</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.total}</p>
              </div>
              <FileText className="w-10 h-10 text-primary opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.pending}</p>
              </div>
              <Clock className="w-10 h-10 text-yellow-400 opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Approved</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.approved}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-400 opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Rejected</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.rejected}</p>
              </div>
              <XCircle className="w-10 h-10 text-red-400 opacity-20" />
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Requests List */}
        <div className="space-y-4">
          {filteredRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel hover:border-primary/50 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium flex-shrink-0">
                      {request.employeeName.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {request.employeeName}
                        </h3>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                            request.status
                          )}`}
                        >
                          {request.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                        {request.employeeEmail}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Leave Type</p>
                          <p className="text-gray-900 dark:text-white font-medium">
                            {request.leaveType}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Duration</p>
                          <p className="text-gray-900 dark:text-white font-medium">
                            {request.days} {request.days === 1 ? 'day' : 'days'}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Start Date</p>
                          <p className="text-gray-900 dark:text-white font-medium">
                            {new Date(request.startDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">End Date</p>
                          <p className="text-gray-900 dark:text-white font-medium">
                            {new Date(request.endDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Reason:</p>
                        <p className="text-sm text-gray-900 dark:text-white mt-1">
                          {request.reason}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {request.status === 'pending' && (
                  <div className="flex gap-2 flex-shrink-0">
                    <Link
                      href={`/admin/leave-requests/${request.id}/approve`}
                      method="post"
                      as="button"
                      onClick={(e: any) => {
                        if (!handleApprove(request.id)) {
                          e.preventDefault();
                        }
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </Link>
                    <Link
                      href={`/admin/leave-requests/${request.id}/reject`}
                      method="post"
                      as="button"
                      onClick={(e: any) => {
                        if (!handleReject(request.id)) {
                          e.preventDefault();
                        }
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </Link>
                  </div>
                )}

                {request.status === 'approved' && (
                  <div className="flex items-center gap-2 text-green-400">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">Approved</span>
                  </div>
                )}

                {request.status === 'rejected' && (
                  <div className="flex items-center gap-2 text-red-400">
                    <XCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">Rejected</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredRequests.length === 0 && (
          <div className="bg-white dark:bg-navy p-12 rounded-lg border border-gray-200 dark:border-steel text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">No leave requests found</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}