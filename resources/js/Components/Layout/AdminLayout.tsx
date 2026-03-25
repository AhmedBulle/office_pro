import { Link, usePage } from '@inertiajs/react';
import { ReactNode, useState } from 'react';
import { LayoutDashboard, Users, FileText, BarChart3, Settings, HelpCircle, Bell, User, LogOut, Moon, Sun, ChevronDown, UserPlus } from 'lucide-react';
import CollapsibleSidebar from './CollapsibleSidebar';
import { useTheme } from '../../Contexts/ThemeContext';

interface Props {
  children: ReactNode;
}

export default function AdminLayout({ children }: Props) {
  const { theme, toggleTheme } = useTheme();
  const { auth } = usePage<{ auth: { user: { name: string; email: string } } }>().props;
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, title: 'Dashboard', href: '/admin/dashboard' },
    { icon: Users, title: 'Employees', href: '/admin/employees', notifs: 3 },
    { icon: FileText, title: 'Leave Requests', href: '/admin/leave-requests', notifs: 5 },
    { icon: BarChart3, title: 'Reports', href: '/admin/reports' },
  ];

  const accountItems = [
    { icon: Settings, title: 'Settings', href: '/admin/settings' },
    { icon: HelpCircle, title: 'Help & Support', href: '/admin/help' },
  ];

  const notifications = [
    { id: 1, text: 'New leave request from Jane Smith', time: '5 min ago', unread: true },
    { id: 2, text: 'John Doe clocked in', time: '10 min ago', unread: true },
    { id: 3, text: 'Weekly report generated', time: '1 hour ago', unread: false },
  ];

  return (
    <div className="flex min-h-screen w-full bg-gray-50 dark:bg-midnight text-gray-900 dark:text-white">
      <CollapsibleSidebar
        menuItems={menuItems}
        accountItems={accountItems}
        title="Office Admin"
        subtitle="Pro Plan"
      />

      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="bg-white dark:bg-navy px-6 py-4 flex justify-between items-center border-b border-gray-200 dark:border-steel shadow-sm sticky top-0 z-40">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Admin Panel</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Manage your organization</p>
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
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-navy rounded-lg shadow-lg border border-gray-200 dark:border-steel overflow-hidden z-50">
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
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8 flex-1 overflow-y-auto bg-gray-50 dark:bg-midnight">{children}</main>
      </div>
    </div>
  );
}