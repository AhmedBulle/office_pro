import { Head } from '@inertiajs/react';
import EmployeeLayout from '../../Components/Layout/EmployeeLayout';
import { useState } from 'react';
import {
  Activity,
  Plus,
  Calendar,
  Clock,
  CheckCircle,
  Edit,
  Trash2,
  Filter,
  Search,
} from 'lucide-react';

interface ActivityLog {
  id: number;
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: string;
  category: string;
  status: 'completed' | 'in-progress' | 'pending';
}

interface ActivitiesPageProps {
  activities: ActivityLog[];
}

export default function Activities({ activities = [] }: ActivitiesPageProps) {
  const [isAddingActivity, setIsAddingActivity] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  // Mock data
  const mockActivities: ActivityLog[] = [
    {
      id: 1,
      title: 'Team Meeting',
      description: 'Weekly sync-up with the development team',
      date: '2024-01-15',
      startTime: '09:00',
      endTime: '10:00',
      duration: '1h',
      category: 'Meeting',
      status: 'completed',
    },
    {
      id: 2,
      title: 'Code Review',
      description: 'Reviewed pull requests for the authentication module',
      date: '2024-01-15',
      startTime: '10:30',
      endTime: '11:30',
      duration: '1h',
      category: 'Development',
      status: 'completed',
    },
    {
      id: 3,
      title: 'Project Planning',
      description: 'Planning sprint tasks and user stories',
      date: '2024-01-15',
      startTime: '14:00',
      endTime: '15:30',
      duration: '1.5h',
      category: 'Planning',
      status: 'in-progress',
    },
    {
      id: 4,
      title: 'Client Call',
      description: 'Discuss project requirements with client',
      date: '2024-01-16',
      startTime: '11:00',
      endTime: '12:00',
      duration: '1h',
      category: 'Meeting',
      status: 'pending',
    },
  ];

  const displayActivities = activities.length > 0 ? activities : mockActivities;

  const filteredActivities = displayActivities.filter((activity) => {
    const matchesSearch =
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterCategory === 'all' || activity.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in-progress':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Meeting: 'bg-purple-500/20 text-purple-400',
      Development: 'bg-blue-500/20 text-blue-400',
      Planning: 'bg-green-500/20 text-green-400',
      Documentation: 'bg-yellow-500/20 text-yellow-400',
      Testing: 'bg-red-500/20 text-red-400',
    };
    return colors[category] || 'bg-gray-500/20 text-gray-400';
  };

  const totalHours = displayActivities
    .filter((a) => a.status === 'completed')
    .reduce((acc, curr) => acc + parseFloat(curr.duration), 0);

  return (
    <EmployeeLayout>
      <Head title="My Activities" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Activities</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Track your daily work activities</p>
          </div>
          <button
            onClick={() => setIsAddingActivity(true)}
            className="flex items-center gap-2 bg-primary hover:bg-steel text-white px-6 py-3 rounded-lg transition"
          >
            <Plus className="w-5 h-5" />
            Log Activity
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Today's Activities</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {displayActivities.filter((a) => a.date === '2024-01-15').length}
                </p>
              </div>
              <Activity className="w-10 h-10 text-primary opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Hours Logged</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {totalHours.toFixed(1)}h
                </p>
              </div>
              <Clock className="w-10 h-10 text-blue-400 opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {displayActivities.filter((a) => a.status === 'completed').length}
                </p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-400 opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {displayActivities.filter((a) => a.status === 'in-progress').length}
                </p>
              </div>
              <Activity className="w-10 h-10 text-yellow-400 opacity-20" />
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
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Categories</option>
              <option value="Meeting">Meeting</option>
              <option value="Development">Development</option>
              <option value="Planning">Planning</option>
              <option value="Documentation">Documentation</option>
              <option value="Testing">Testing</option>
            </select>
          </div>
        </div>

        {/* Add Activity Form */}
        {isAddingActivity && (
          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Log New Activity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Activity Title
                </label>
                <input
                  type="text"
                  placeholder="e.g., Team Meeting"
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe what you worked on..."
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Meeting</option>
                  <option>Development</option>
                  <option>Planning</option>
                  <option>Documentation</option>
                  <option>Testing</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Start Time
                </label>
                <input
                  type="time"
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  End Time
                </label>
                <input
                  type="time"
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-midnight border border-gray-200 dark:border-steel rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button className="flex-1 bg-primary hover:bg-steel text-white px-6 py-2 rounded-lg transition">
                Save Activity
              </button>
              <button
                onClick={() => setIsAddingActivity(false)}
                className="px-6 py-2 border border-gray-200 dark:border-steel text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-steel transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Activities List */}
        <div className="space-y-4">
          {filteredActivities.map((activity) => (
            <div
              key={activity.id}
              className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {activity.title}
                    </h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(activity.category)}`}>
                      {activity.category}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                        activity.status
                      )}`}
                    >
                      {activity.status.replace('-', ' ')}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {activity.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(activity.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {activity.startTime} - {activity.endTime}
                    </div>
                    <div className="font-medium text-primary">{activity.duration}</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <div className="bg-white dark:bg-navy p-12 rounded-lg border border-gray-200 dark:border-steel text-center">
            <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">No activities found</p>
          </div>
        )}
      </div>
    </EmployeeLayout>
  );
}