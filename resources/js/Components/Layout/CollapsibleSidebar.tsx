import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { LucideIcon, ChevronsRight, ChevronDown, User, Settings, UserPlus, LogOut } from 'lucide-react';

interface SidebarProps {
  menuItems: {
    icon: LucideIcon;
    title: string;
    href: string;
    notifs?: number;
  }[];
  accountItems?: {
    icon: LucideIcon;
    title: string;
    href: string;
  }[];
  title: string;
  subtitle: string;
}

export default function CollapsibleSidebar({ menuItems, accountItems, title, subtitle }: SidebarProps) {
  const [open, setOpen] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);
  const { url, props } = usePage<{ auth: { user: { name: string; email: string; role: string } } }>();
  const { auth } = props;

  const isAdmin = auth?.user?.role === 'admin';

  return (
    <nav
      className={`sticky top-0 h-screen shrink-0 border-r transition-all duration-300 ease-in-out ${
        open ? 'w-64' : 'w-16'
      } border-gray-200 dark:border-steel bg-white dark:bg-navy p-2 shadow-sm`}
    >
      <TitleSection 
        open={open} 
        title={title} 
        subtitle={subtitle}
        showDropdown={showDropdown}
        setShowDropdown={setShowDropdown}
        isAdmin={isAdmin}
      />

      <div className="space-y-1 mb-8">
        {menuItems.map((item) => (
          <Option
            key={item.title}
            Icon={item.icon}
            title={item.title}
            href={item.href}
            isSelected={url === item.href}
            open={open}
            notifs={item.notifs}
          />
        ))}
      </div>

      {accountItems && open && (
        <div className="border-t border-gray-200 dark:border-steel pt-4 space-y-1">
          <div className="px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Account
          </div>
          {accountItems.map((item) => (
            <Option
              key={item.title}
              Icon={item.icon}
              title={item.title}
              href={item.href}
              isSelected={url === item.href}
              open={open}
            />
          ))}
        </div>
      )}

      <ToggleClose open={open} setOpen={setOpen} />
    </nav>
  );
}

interface OptionProps {
  Icon: LucideIcon;
  title: string;
  href: string;
  isSelected: boolean;
  open: boolean;
  notifs?: number;
}

const Option = ({ Icon, title, href, isSelected, open, notifs }: OptionProps) => {
  return (
    <Link
      href={href}
      className={`relative flex h-11 w-full items-center rounded-md transition-all duration-200 ${
        isSelected
          ? 'bg-blue-50 dark:bg-primary text-blue-700 dark:text-white shadow-sm border-l-2 border-blue-500'
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-steel hover:text-gray-900 dark:hover:text-gray-200'
      }`}
    >
      <div className="grid h-full w-12 place-content-center">
        <Icon className="h-4 w-4" />
      </div>

      {open && (
        <span
          className={`text-sm font-medium transition-opacity duration-200 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {title}
        </span>
      )}

      {notifs && open && (
        <span className="absolute right-3 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white font-medium">
          {notifs}
        </span>
      )}
    </Link>
  );
};

interface TitleSectionProps {
  open: boolean;
  title: string;
  subtitle: string;
  showDropdown: boolean;
  setShowDropdown: (show: boolean) => void;
  isAdmin: boolean;
}

const TitleSection = ({ open, title, subtitle, showDropdown, setShowDropdown, isAdmin }: TitleSectionProps) => {
  const { auth } = usePage<{ auth: { user: { name: string; email: string } } }>().props;

  return (
    <div className="mb-6 border-b border-gray-200 dark:border-steel pb-4 relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="w-full flex cursor-pointer items-center justify-between rounded-md p-2 transition-colors hover:bg-gray-100 dark:hover:bg-steel"
      >
        <div className="flex items-center gap-3">
          <Logo />
          {open && (
            <div className={`transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`}>
              <div className="flex items-center gap-2">
                <div>
                  <span className="block text-sm font-semibold text-gray-900 dark:text-white">
                    {title}
                  </span>
                  <span className="block text-xs text-gray-500 dark:text-gray-400">
                    {subtitle}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
        {open && <ChevronDown className={`h-4 w-4 text-gray-400 dark:text-gray-400 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />}
      </button>

      {/* Dropdown Menu */}
      {showDropdown && open && (
        <div className="absolute left-2 right-2 top-full mt-2 bg-white dark:bg-navy rounded-lg shadow-lg border border-gray-200 dark:border-steel overflow-hidden z-50">
          {/* User Info */}
          {auth?.user && (
            <div className="p-4 border-b border-gray-200 dark:border-steel">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-medium">
                  {auth.user.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                    {auth.user.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {auth.user.email}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Menu Items */}
          <div className="py-2">
            <Link
              href={isAdmin ? '/admin/settings' : '/employee/settings'}
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-steel transition-colors"
            >
              <User className="h-4 w-4" />
              <span>My Profile</span>
            </Link>
            <Link
              href={isAdmin ? '/admin/settings' : '/employee/settings'}
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-steel transition-colors"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </Link>
            {isAdmin && (
              <button className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-steel transition-colors w-full">
                <UserPlus className="h-4 w-4" />
                <span>Add Account</span>
              </button>
            )}
          </div>

          {/* Logout */}
          <div className="border-t border-gray-200 dark:border-steel py-2">
            <Link
              href="/logout"
              method="post"
              as="button"
              className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors w-full"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

const Logo = () => {
  return (
    <div className="grid size-10 shrink-0 place-content-center rounded-lg bg-gradient-to-br from-primary to-steel shadow-sm">
      <svg
        width="20"
        height="auto"
        viewBox="0 0 50 39"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="fill-white"
      >
        <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" />
        <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0271H32.7024L23.2064 27.102H17.4224Z" />
      </svg>
    </div>
  );
};

interface ToggleCloseProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const ToggleClose = ({ open, setOpen }: ToggleCloseProps) => {
  return (
    <button
      onClick={() => setOpen(!open)}
      className="absolute bottom-0 left-0 right-0 border-t border-gray-200 dark:border-steel transition-colors hover:bg-gray-100 dark:hover:bg-steel"
    >
      <div className="flex items-center p-3">
        <div className="grid size-10 place-content-center">
          <ChevronsRight
            className={`h-4 w-4 transition-transform duration-300 text-gray-500 dark:text-gray-400 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </div>
        {open && (
          <span
            className={`text-sm font-medium text-gray-600 dark:text-gray-300 transition-opacity duration-200 ${
              open ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Hide
          </span>
        )}
      </div>
    </button>
  );
};