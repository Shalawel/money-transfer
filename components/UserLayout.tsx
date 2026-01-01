
import React from 'react';
// Added Navigate to the react-router-dom imports
import { Outlet, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { User } from '../types';

interface UserLayoutProps {
  user: User | null;
  onLogout: () => void;
}

const UserLayout: React.FC<UserLayoutProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) return <Navigate to="/" />;

  const navItems = [
    { label: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
    { label: 'Send Money', icon: 'send', path: '/transfer' },
    { label: 'History', icon: 'history', path: '/history' },
    { label: 'Support', icon: 'support_agent', path: '/support' },
  ];

  return (
    <div class="flex h-screen w-full bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside class="hidden md:flex w-64 flex-col bg-white border-r border-slate-200">
        <div class="p-6">
          <Link to="/dashboard" class="flex items-center gap-3">
            <div class="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span class="material-symbols-outlined text-xl">payments</span>
            </div>
            <span class="text-xl font-extrabold tracking-tight">FinTransfer</span>
          </Link>
        </div>

        <nav class="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              class={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                location.pathname === item.path
                  ? 'bg-blue-50 text-primary font-bold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span class={`material-symbols-outlined ${location.pathname === item.path ? 'material-symbols-filled' : ''}`}>
                {item.icon}
              </span>
              <span class="text-sm">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div class="p-4 border-t border-slate-100">
          <div class="flex items-center gap-3 p-2 mb-4">
            <img src={`https://picsum.photos/seed/${user.id}/40/40`} class="size-10 rounded-full border border-slate-100" />
            <div class="flex flex-col min-w-0">
              <span class="text-sm font-bold truncate">{user.name}</span>
              <span class="text-xs text-slate-500 truncate">{user.email}</span>
            </div>
          </div>
          <button
            onClick={() => onLogout()}
            class="flex items-center gap-3 w-full px-4 py-2 text-slate-500 hover:text-red-500 transition-colors text-sm font-medium"
          >
            <span class="material-symbols-outlined">logout</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header class="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200 shrink-0 md:hidden">
          <div class="flex items-center gap-3">
            <span class="material-symbols-outlined text-primary">payments</span>
            <span class="font-bold">FinTransfer</span>
          </div>
          <button class="p-2 text-slate-500">
            <span class="material-symbols-outlined">menu</span>
          </button>
        </header>

        <main class="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
