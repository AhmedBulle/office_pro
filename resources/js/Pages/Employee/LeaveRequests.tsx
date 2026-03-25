import { Head, useForm, usePage } from '@inertiajs/react';
import EmployeeLayout from '../../Components/Layout/EmployeeLayout';
import { useState } from 'react';
import {
  FileText,
  Plus,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';

interface LeaveRequest {
  id: number;
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedDate: string;
  reviewedBy?: string;
  reviewedDate?: string;
}

interface LeaveRequestsPageProps {
  requests: LeaveRequest[];
  leaveBalance: {
    annual: number;
    sick: number;
    personal: number;
  };
}

export default function LeaveRequests({ requests = [], leaveBalance }: LeaveRequestsPageProps) {
  const [isRequestingLeave, setIsRequestingLeave] = useState(false);
  const { flash } = usePage<{ flash: { success?: string; error?: string } }>().props;

  // Form handling with Inertia
  const { data, setData, post, processing, errors, reset } = useForm({
    leave_type: 'annual',
    start_date: '',
    end_date: '',
    days: 1,
    reason: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Submitting form with data:', data);
    
    post('/employee/leave-requests', {
      onSuccess: () => {
        console.log('Success!');
        reset();
        setIsRequestingLeave(false);
      },
      onError: (errors) => {
        console.log('Submission errors:', errors);
      },
    });
  };

  // Calculate days between dates
  const calculateDays = () => {
    if (data.start_date && data.end_date) {
      const start = new Date(data.start_date);
      const end = new Date(data.end_date);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      setData('days', diffDays);
    }
  };

  // Mock data
  const mockRequests: LeaveRequest[] = [
    {
      id: 1,
      leaveType: 'Annual Leave',
      startDate: '2024-02-15',
      endDate: '2024-02-20',
      days: 5,
      reason: 'Family vacation',
      status: 'pending',
      submittedDate: '2024-01-10',
    },
    {
      id: 2,
      leaveType: 'Sick Leave',
      startDate: '2024-01-05',
      endDate: '2024-01-07',
      days: 2,
      reason: 'Medical appointment',
      status: 'approved',
      submittedDate: '2024-01-03',
      reviewedBy: 'Sarah Williams',
      reviewedDate: '2024-01-04',
    },
    {
      id: 3,
      leaveType: 'Personal Leave',
      startDate: '2024-03-10',
      endDate: '2024-03-12',
      days: 3,
      reason: 'Personal matters',
      status: 'rejected',
      submittedDate: '2024-01-08',
      reviewedBy: 'Sarah Williams',
      reviewedDate: '2024-01-09',
    },
  ];

  const mockLeaveBalance = {
    annual: 12,
    sick: 8,
    personal: 5,
  };

  const displayRequests = requests.length > 0 ? requests : mockRequests;
  const balance = leaveBalance || mockLeaveBalance;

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-400" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  const stats = {
    total: displayRequests.length,
    pending: displayRequests.filter((r) => r.status === 'pending').length,
    approved: displayRequests.filter((r) => r.status === 'approved').length,
    rejected: displayRequests.filter((r) => r.status === 'rejected').length,
  };

  return (
    <EmployeeLayout>
      <Head title="Leave Requests" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Leave Requests</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage your leave applications and balance
            </p>
          </div>
          <button
            onClick={() => setIsRequestingLeave(true)}
            className="flex items-center gap-2 bg-primary hover:bg-steel text-white px-6 py-3 rounded-lg transition"
          >
            <Plus className="w-5 h-5" />
            Request Leave
          </button>
        </div>

        {/* Success Message */}
        {flash?.success && (
          <div className="bg-green-500/20 border border-green-500/50 text-green-400 px-4 py-3 rounded-lg">
            {flash.success}
          </div>
        )}

        {/* Error Message */}
        {flash?.error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg">
            {flash.error}
          </div>
        )}

        {/* Leave Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-500/20 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Annual Leave</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {balance.annual} days
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Available balance</p>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <Clock className="w-6 h-6 text-green-400" />
              </div>
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Sick Leave</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {balance.sick} days
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Available balance</p>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <FileText className="w-6 h-6 text-purple-400" />
              </div>
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Personal Leave</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {balance.personal} days
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Available balance</p>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-navy p-4 rounded-lg border border-gray-200 dark:border-steel">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Requests</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.total}</p>
          </div>
          <div className="bg-white dark:bg-navy p-4 rounded-lg border border-gray-200 dark:border-steel">
            <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
            <p className="text-2xl font-bold text-yellow-400 mt-1">{stats.pending}</p>
          </div>
          <div className="bg-white dark:bg-navy p-4 rounded-lg border border-gray-200 dark:border-steel">
            <p className="text-sm text-gray-600 dark:text-gray-400">Approved</p>
            <p className="text-2xl font-bold text-green-400 mt-1">{stats.approved}</p>
          </div>
          <div className="bg-white dark:bg-navy p-4 rounded-lg border border-gray-200 dark:border-steel">
            <p className="text-sm text-gray-600 dark:text-gray-400">Rejected</p>
            <p className="text-2xl font-bold text-red-400 mt-1">{stats.rejected}</p>
          </div>
        </div>

        {/* Request Leave Form */}
        {isRequestingLeave && (
          <form onSubmit={handleSubmit} className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Request New Leave
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Leave Type *
                </label>
                <select 
                  value={data.leave_type}
                  onChange={(e) => setData('leave_type', e.target.value as any)}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="annual">Annual Leave</option>
                  <option value="sick">Sick Leave</option>
                  <option value="personal">Personal Leave</option>
                  <option value="emergency">Emergency Leave</option>
                </select>
                {errors.leave_type && (
                  <p className="text-red-400 text-xs mt-1">{errors.leave_type}</p>
                )}
              </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Number of Days
              </label>
              <input
                type="number"
                min="1"
                value={data.days}
                onChange={(e) => setData('days', parseInt(e.target.value) || 1)}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter number of days"
              />
              {errors.days && (
                <p className="text-red-400 text-xs mt-1">{errors.days}</p>
              )}
            </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Start Date *
                </label>
                <input
                  type="date"
                  value={data.start_date}
                  onChange={(e) => {
                    setData('start_date', e.target.value);
                    setTimeout(calculateDays, 100);
                  }}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.start_date && (
                  <p className="text-red-400 text-xs mt-1">{errors.start_date}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  End Date *
                </label>
                <input
                  type="date"
                  value={data.end_date}
                  onChange={(e) => {
                    setData('end_date', e.target.value);
                    setTimeout(calculateDays, 100);
                  }}
                  min={data.start_date || new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.end_date && (
                  <p className="text-red-400 text-xs mt-1">{errors.end_date}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Reason *
                </label>
                <textarea
                  rows={3}
                  value={data.reason}
                  onChange={(e) => setData('reason', e.target.value)}
                  placeholder="Please provide a reason for your leave request (minimum 10 characters)..."
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.reason && (
                  <p className="text-red-400 text-xs mt-1">{errors.reason}</p>
                )}
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button 
                type="submit"
                disabled={processing}
                className="flex-1 bg-primary hover:bg-steel text-white px-6 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {processing ? 'Submitting...' : 'Submit Request'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRequestingLeave(false);
                  reset();
                }}
                disabled={processing}
                className="px-6 py-2 border border-gray-200 dark:border-steel text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-steel transition disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Leave Requests List */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">My Leave History</h3>

          {displayRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 bg-primary/10 rounded-lg">{getStatusIcon(request.status)}</div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {request.leaveType}
                      </h3>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                          request.status
                        )}`}
                      >
                        {request.status}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{request.reason}</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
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

                    {request.reviewedBy && (
                      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-steel">
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Reviewed by {request.reviewedBy} on{' '}
                          {new Date(request.reviewedDate!).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-xs text-gray-500 dark:text-gray-400 text-right">
                  <p>Submitted</p>
                  <p className="font-medium">{new Date(request.submittedDate).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {displayRequests.length === 0 && (
          <div className="bg-white dark:bg-navy p-12 rounded-lg border border-gray-200 dark:border-steel text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">No leave requests yet</p>
            <button
              onClick={() => setIsRequestingLeave(true)}
              className="mt-4 text-primary hover:text-steel font-medium"
            >
              Submit your first request
            </button>
          </div>
        )}
      </div>
    </EmployeeLayout>
  );
}