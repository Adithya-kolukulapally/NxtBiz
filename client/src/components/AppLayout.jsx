import { useEffect, useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import {
  Bell,
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  FileBarChart,
  FileText,
  Inbox,
  LayoutDashboard,
  LogOut,
  Moon,
  Settings,
  Sun,
  Ticket,
  Users,
  Workflow
} from 'lucide-react';
import { connectSocket } from '../lib/socket.js';
import { useAuthStore } from '../store/authStore.js';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/customers', label: 'Customers', icon: BriefcaseBusiness },
  { to: '/emails', label: 'Emails', icon: Inbox },
  { to: '/meetings', label: 'Meetings', icon: CalendarDays },
  { to: '/invoices', label: 'Invoices', icon: FileText },
  { to: '/tickets', label: 'Tickets', icon: Ticket },
  { to: '/reports', label: 'Reports', icon: FileBarChart },
  { to: '/crm', label: 'CRM', icon: BriefcaseBusiness },
  { to: '/workflows', label: 'Workflows', icon: Workflow },
  { to: '/ai-control', label: 'AI Control', icon: Bot },
  { to: '/settings', label: 'Settings', icon: Settings }
];

export function AppLayout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const socket = connectSocket(queryClient);
    return () => socket.disconnect();
  }, [queryClient]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 border-r border-slate-200 bg-white px-3 py-4 dark:border-slate-800 dark:bg-slate-900 lg:block">
        <div className="mb-6 flex items-center gap-3 px-2">
          <div className="grid h-10 w-10 place-items-center rounded bg-emerald-600 font-bold text-white">NB</div>
          <div>
            <div className="font-semibold">NxtBiz</div>
            <div className="text-xs text-slate-500">Operations Console</div>
          </div>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded px-3 py-2 text-sm ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="text-sm font-medium">{user?.name || 'NxtBiz Operator'}</div>
            <div className="text-xs text-slate-500">{user?.role || 'Viewer'}</div>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded p-2 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Unread alerts">
              <Bell size={18} />
            </button>
            <button
              className="rounded p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => setDark((value) => !value)}
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="rounded p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={handleLogout}
              aria-label="Log out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
