import { Head } from '@inertiajs/react';
import EmployeeLayout from '../../Components/Layout/EmployeeLayout';
import { useState } from 'react';
import {
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Users,
  Video,
  FileText,
} from 'lucide-react';

interface ScheduleEvent {
  id: number;
  title: string;
  type: 'meeting' | 'task' | 'event' | 'leave';
  startTime: string;
  endTime: string;
  location?: string;
  description?: string;
  attendees?: string[];
  color: string;
}

interface DaySchedule {
  date: string;
  dayName: string;
  dayNumber: number;
  isToday: boolean;
  events: ScheduleEvent[];
}

export default function Schedule() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'week' | 'month'>('week');

  // Mock schedule data
  const mockSchedule: DaySchedule[] = [
    {
      date: '2024-01-15',
      dayName: 'Monday',
      dayNumber: 15,
      isToday: true,
      events: [
        {
          id: 1,
          title: 'Team Standup',
          type: 'meeting',
          startTime: '09:00',
          endTime: '09:30',
          location: 'Conference Room A',
          attendees: ['John Doe', 'Jane Smith', 'Mike Johnson'],
          color: 'bg-blue-500',
        },
        {
          id: 2,
          title: 'Project Planning',
          type: 'meeting',
          startTime: '10:00',
          endTime: '11:30',
          location: 'Virtual',
          description: 'Q1 project roadmap discussion',
          color: 'bg-purple-500',
        },
        {
          id: 3,
          title: 'Code Review',
          type: 'task',
          startTime: '14:00',
          endTime: '15:00',
          description: 'Review authentication module PRs',
          color: 'bg-green-500',
        },
      ],
    },
    {
      date: '2024-01-16',
      dayName: 'Tuesday',
      dayNumber: 16,
      isToday: false,
      events: [
        {
          id: 4,
          title: 'Client Meeting',
          type: 'meeting',
          startTime: '11:00',
          endTime: '12:00',
          location: 'Virtual',
          attendees: ['Client Team'],
          color: 'bg-orange-500',
        },
        {
          id: 5,
          title: 'Development Work',
          type: 'task',
          startTime: '13:00',
          endTime: '17:00',
          description: 'Feature implementation',
          color: 'bg-green-500',
        },
      ],
    },
    {
      date: '2024-01-17',
      dayName: 'Wednesday',
      dayNumber: 17,
      isToday: false,
      events: [
        {
          id: 6,
          title: 'Workshop',
          type: 'event',
          startTime: '10:00',
          endTime: '12:00',
          location: 'Training Room',
          description: 'React Best Practices Workshop',
          color: 'bg-indigo-500',
        },
      ],
    },
    {
      date: '2024-01-18',
      dayName: 'Thursday',
      dayNumber: 18,
      isToday: false,
      events: [
        {
          id: 7,
          title: 'Sprint Review',
          type: 'meeting',
          startTime: '15:00',
          endTime: '16:30',
          location: 'Conference Room B',
          attendees: ['Development Team', 'Product Team'],
          color: 'bg-blue-500',
        },
      ],
    },
    {
      date: '2024-01-19',
      dayName: 'Friday',
      dayNumber: 19,
      isToday: false,
      events: [
        {
          id: 8,
          title: 'Team Lunch',
          type: 'event',
          startTime: '12:00',
          endTime: '13:30',
          location: 'Downtown Restaurant',
          color: 'bg-pink-500',
        },
        {
          id: 9,
          title: 'Weekly Report',
          type: 'task',
          startTime: '16:00',
          endTime: '17:00',
          description: 'Prepare and submit weekly progress report',
          color: 'bg-green-500',
        },
      ],
    },
  ];

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'meeting':
        return <Users className="w-4 h-4" />;
      case 'task':
        return <FileText className="w-4 h-4" />;
      case 'event':
        return <Calendar className="w-4 h-4" />;
      case 'leave':
        return <Clock className="w-4 h-4" />;
      default:
        return <Calendar className="w-4 h-4" />;
    }
  };

  const totalEvents = mockSchedule.reduce((acc, day) => acc + day.events.length, 0);
  const upcomingMeetings = mockSchedule.reduce(
    (acc, day) => acc + day.events.filter((e) => e.type === 'meeting').length,
    0
  );

  return (
    <EmployeeLayout>
      <Head title="My Schedule" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Schedule</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              View and manage your calendar
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setView('week')}
              className={`px-4 py-2 rounded-lg transition ${
                view === 'week'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 dark:bg-steel text-gray-700 dark:text-gray-300'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setView('month')}
              className={`px-4 py-2 rounded-lg transition ${
                view === 'month'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 dark:bg-steel text-gray-700 dark:text-gray-300'
              }`}
            >
              Month
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Events</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{totalEvents}</p>
              </div>
              <Calendar className="w-10 h-10 text-primary opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Meetings</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{upcomingMeetings}</p>
              </div>
              <Users className="w-10 h-10 text-blue-400 opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Today's Events</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {mockSchedule.find((d) => d.isToday)?.events.length || 0}
                </p>
              </div>
              <Clock className="w-10 h-10 text-green-400 opacity-20" />
            </div>
          </div>

          <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Hours Scheduled</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">28.5h</p>
              </div>
              <FileText className="w-10 h-10 text-purple-400 opacity-20" />
            </div>
          </div>
        </div>

        {/* Calendar Navigation */}
        <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
          <div className="flex items-center justify-between">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-steel rounded-lg transition">
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>

            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h2>

            <button className="p-2 hover:bg-gray-100 dark:hover:bg-steel rounded-lg transition">
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>

        {/* Week View */}
        {view === 'week' && (
          <div className="bg-white dark:bg-navy rounded-lg border border-gray-200 dark:border-steel overflow-hidden">
            <div className="grid grid-cols-7 border-b border-gray-200 dark:border-steel">
              {mockSchedule.map((day) => (
                <div
                  key={day.date}
                  className={`p-4 text-center border-r border-gray-200 dark:border-steel last:border-r-0 ${
                    day.isToday ? 'bg-primary/10' : ''
                  }`}
                >
                  <div className="text-sm text-gray-600 dark:text-gray-400">{day.dayName}</div>
                  <div
                    className={`text-2xl font-bold mt-1 ${
                      day.isToday
                        ? 'text-primary'
                        : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {day.dayNumber}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7">
              {mockSchedule.map((day) => (
                <div
                  key={day.date}
                  className="border-r border-gray-200 dark:border-steel last:border-r-0 min-h-[400px] p-2"
                >
                  <div className="space-y-2">
                    {day.events.map((event) => (
                      <div
                        key={event.id}
                        className={`${event.color} bg-opacity-20 border-l-4 ${event.color.replace('bg-', 'border-')} p-2 rounded text-xs cursor-pointer hover:bg-opacity-30 transition`}
                      >
                        <div className="flex items-center gap-1 mb-1">
                          {getEventIcon(event.type)}
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {event.startTime}
                          </span>
                        </div>
                        <div className="font-medium text-gray-900 dark:text-white line-clamp-2">
                          {event.title}
                        </div>
                        {event.location && (
                          <div className="flex items-center gap-1 mt-1 text-gray-600 dark:text-gray-400">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate">{event.location}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Events List */}
        <div className="bg-white dark:bg-navy p-6 rounded-lg border border-gray-200 dark:border-steel">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Upcoming Events
          </h3>

          <div className="space-y-4">
            {mockSchedule.flatMap((day) =>
              day.events.map((event) => (
                <div
                  key={event.id}
                  className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-midnight rounded-lg border border-gray-200 dark:border-steel hover:border-primary/50 transition-colors"
                >
                  <div className={`p-3 ${event.color} bg-opacity-20 rounded-lg`}>
                    {getEventIcon(event.type)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {event.title}
                        </h4>
                        {event.description && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {event.description}
                          </p>
                        )}
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${event.color} bg-opacity-20`}>
                        {event.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {mockSchedule.find((d) =>
                          d.events.some((e) => e.id === event.id)
                        )?.dayName}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {event.startTime} - {event.endTime}
                      </div>
                      {event.location && (
                        <div className="flex items-center gap-2">
                          {event.location.toLowerCase().includes('virtual') ? (
                            <Video className="w-4 h-4" />
                          ) : (
                            <MapPin className="w-4 h-4" />
                          )}
                          {event.location}
                        </div>
                      )}
                    </div>

                    {event.attendees && event.attendees.length > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          {event.attendees.length} attendee{event.attendees.length > 1 ? 's' : ''}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </EmployeeLayout>
  );
}