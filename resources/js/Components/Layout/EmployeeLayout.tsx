import { Link, usePage } from '@inertiajs/react';
import { ReactNode, useState } from 'react';
import { LayoutDashboard, Activity, FileText, Calendar, Settings, HelpCircle, Bell, User, LogOut, Moon, Sun, ChevronDown, UserPlus } from 'lucide-react';
import CollapsibleSidebar from './CollapsibleSidebar';
import { useTheme } from '../../Contexts/ThemeContext';

interface Props {
  children: ReactNode;
}

export default function EmployeeLayout({ children }: Props) {
  const { theme, toggleTheme } = useTheme();
  const { auth } = usePage<{ auth: { user: { name: string; email: string } } }>().props;
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, title: 'Dashboard', href: '/employee/dashboard' },
    { icon: Activity, title: 'Activities', href: '/employee/activities' },
    { icon: FileText, title: 'Leave Requests', href: '/employee/leave-requests', notifs: 2 },
    { icon: Calendar, title: 'My Schedule', href: '/employee/schedule' },
  ];

  const accountItems = [
    { icon: Settings, title: 'Settings', href: '/employee/settings' },
    { icon: HelpCircle, title: 'Help & Support', href: '/employee/help' },
  ];

  const notifications = [
    { id: 1, text: 'Leave request approved', time: '2 hours ago', unread: true },
    { id: 2, text: 'New task assigned', time: '5 hours ago', unread: true },
    { id: 3, text: 'Meeting reminder at 2 PM', time: '1 day ago', unread: false },
  ];

  return (
    <div className="flex min-h-screen w-full bg-gray-50 dark:bg-midnight text-gray-900 dark:text-white">
      <CollapsibleSidebar
        menuItems={menuItems}
        accountItems={accountItems}
        title="Employee Portal"
        subtitle="Team Member"
      />

      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="bg-white dark:bg-navy px-6 py-4 flex justify-between items-center border-b border-gray-200 dark:border-steel shadow-sm sticky top-0 z-40">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Employee Panel</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your workspace</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg bg-gray-100 dark:bg-steel border border-gray-200 dark:border-steel text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                  2
                </span>
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-navy rounded-lg shadow-lg border border-gray-200 dark:border-steel overflow-hidden">
                  <div className="p-4 border-b border-gray-200 dark:border-steel">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-4 border-b border-gray-200 dark:border-steel hover:bg-gray-50 dark:hover:bg-steel cursor-pointer ${
                          notif.unread ? 'bg-blue-50 dark:bg-steel/50' : ''
                        }`}
                      >
                        <p className="text-sm text-gray-900 dark:text-white">{notif.text}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center border-t border-gray-200 dark:border-steel">
                    <button className="text-sm text-primary hover:text-steel">View all notifications</button>
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-steel border border-gray-200 dark:border-steel text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-2 rounded-lg bg-gray-100 dark:bg-steel border border-gray-200 dark:border-steel hover:bg-gray-200 dark:hover:bg-primary transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-medium">
                  {auth?.user?.name?.charAt(0) || 'E'}
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{auth?.user?.name || 'Employee'}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Team Member</p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-600 dark:text-gray-400" />
              </button>

              {/* User Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-navy rounded-lg shadow-lg border border-gray-200 dark:border-steel overflow-hidden">
                  <div className="p-4 border-b border-gray-200 dark:border-steel">
                    <p className="font-semibold text-gray-900 dark:text-white">{auth?.user?.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{auth?.user?.email}</p>
                  </div>
                  <div className="py-2">
                    <Link
                      href="/employee/settings"
                      className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-steel transition-colors"
                    >
                      <User className="h-4 w-4" />
                      <span>My Profile</span>
                    </Link>
                    <Link
                      href="/employee/settings"
                      className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-steel transition-colors"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                  </div>
                  <div className="border-t border-gray-200 dark:border-steel py-2">
                    <Link
                      href="/logout"
                      method="post"
                      as="button"
                      className="flex items-center gap-3 px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors w-full"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8 flex-1 overflow-y-auto bg-gray-50 dark:bg-midnight">{children}</main>
      </div>
    </div>
  );
}