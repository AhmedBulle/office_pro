// PREMIUM DESIGN - Glassmorphism Vertical Profile Section
// Modern glass effect with backdrop blur

import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { 
  LogOut, 
  Moon, 
  Sun, 
  Settings, 
  User, 
  Sparkles,
  Zap
} from 'lucide-react';

interface GlassProfileSectionProps {
  user: {
    name: string;
    email: string;
    role: string;
  };
}

export default function GlassProfileSection({ user }: GlassProfileSectionProps) {
  const [isDarkMode, setIsDarkMode] = useState(
    document.documentElement.classList.contains('dark')
  );

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    setIsDarkMode(!isDarkMode);
  };

  const handleLogout = () => {
    router.post('/logout');
  };

  return (
    <div className="space-y-3 border-t border-gray-200/50 dark:border-steel/50 pt-4 mt-4">
      {/* User Profile - Glass Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 dark:from-primary/30 dark:via-purple-500/30 dark:to-pink-500/30 backdrop-blur-xl border border-white/20 dark:border-white/10 p-4 shadow-xl">
        {/* Animated Background Blobs */}
        <div className="absolute -top-10 -right-10 w-20 h-20 bg-primary/30 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-purple-500/30 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="relative z-10">
          {/* Avatar with Gradient Border */}
          <div className="flex items-start gap-3 mb-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-500 to-pink-500 rounded-2xl blur-sm opacity-75 animate-pulse"></div>
              <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl shadow-2xl">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-3 border-white dark:border-navy flex items-center justify-center">
                <Zap className="w-3 h-3 text-white" />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                  {user.name}
                </p>
                <Sparkles className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300 truncate mb-2">
                {user.email}
              </p>
              
              {/* Role Badge with Animation */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/60 dark:bg-black/30 backdrop-blur-sm border border-white/30 dark:border-white/10 shadow-sm">
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-ping absolute"></div>
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                <span className="text-xs font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent capitalize">
                  {user.role}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Buttons with Glass Effect */}
      <div className="space-y-2">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="w-full group relative overflow-hidden rounded-xl bg-white/60 dark:bg-black/40 backdrop-blur-lg border border-white/30 dark:border-white/10 p-3 hover:bg-white/80 dark:hover:bg-black/60 transition-all duration-300 shadow-lg"
        >
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gradient-to-br from-yellow-400 to-orange-400' 
                  : 'bg-gradient-to-br from-indigo-500 to-purple-500'
              }`}>
                {isDarkMode ? (
                  <Sun className="w-4 h-4 text-white" />
                ) : (
                  <Moon className="w-4 h-4 text-white" />
                )}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {isDarkMode ? 'Light' : 'Dark'} Mode
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Switch appearance
                </p>
              </div>
            </div>

            {/* Enhanced Toggle Switch */}
            <div className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
              isDarkMode 
                ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/50' 
                : 'bg-gradient-to-r from-gray-300 to-gray-400'
            }`}>
              <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
                isDarkMode ? 'translate-x-7' : 'translate-x-0'
              }`}>
                {isDarkMode ? (
                  <Moon className="w-3 h-3 text-indigo-500" />
                ) : (
                  <Sun className="w-3 h-3 text-gray-600" />
                )}
              </div>
            </div>
          </div>
        </button>

        {/* Settings Button */}
        <Link
          href="/settings"
          className="w-full group block rounded-xl bg-white/60 dark:bg-black/40 backdrop-blur-lg border border-white/30 dark:border-white/10 p-3 hover:bg-white/80 dark:hover:bg-black/60 transition-all duration-300 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-gray-400 to-gray-500">
                <Settings className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Settings</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Manage preferences</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-lg bg-white/50 dark:bg-white/10 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <span className="text-gray-400">→</span>
            </div>
          </div>
        </Link>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full group relative overflow-hidden rounded-xl bg-gradient-to-br from-red-500/20 to-pink-500/20 dark:from-red-500/30 dark:to-pink-500/30 backdrop-blur-lg border border-red-500/30 dark:border-red-500/20 p-3 hover:from-red-500/30 hover:to-pink-500/30 dark:hover:from-red-500/40 dark:hover:to-pink-500/40 transition-all duration-300 shadow-lg"
        >
          {/* Hover Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/10 to-red-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-red-500 to-pink-500 shadow-lg">
                <LogOut className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-red-600 dark:text-red-400">Sign Out</p>
                <p className="text-xs text-red-500 dark:text-red-400/70">Exit account</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <LogOut className="w-4 h-4 text-red-500" />
            </div>
          </div>
        </button>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-ping {
          animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
}