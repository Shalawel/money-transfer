
import React from 'react';
import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import { User, UserRole } from '../types';

interface AdminLayoutProps {
  user: User | null;
  onLogout: () => void;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ user, onLogout }) => {
  const location = useLocation();

  if (!user || (user.role !== UserRole.ADMIN && user.role !== UserRole.SUPER_ADMIN)) {
    return <Navigate to="/admin/login" />;
  }

  const isSuper = user.role === UserRole.SUPER_ADMIN;

  const navItems = [
    { label: 'Dashboard', icon: 'dashboard', path: '/admin' },
    { label: 'KYC Queue', icon: 'verified_user', path: '/admin/kyc-queue' },
    { label: 'Transactions', icon: 'receipt_long', path: '/admin/audit' },
  ];

  const superNavItems = [
    { label: 'Global Monitor', icon: 'globe', path: '/admin/super' },
    { label: 'Rule Engine', icon: 'gavel', path: '/admin/rules' },
    { label: 'Fees & FX', icon: 'currency_exchange', path: '/admin/fees' },
  ];

  return (
    <div class="flex h-screen w-full bg-[#f8fafc] overflow-hidden">
      {/* Sidebar */}
      <aside class="hidden md:flex w-64 flex-col bg-[#1e293b] text-slate-300">
        <div class="p-6 border-b border-slate-700">
          <div class="flex items-center gap-3">
            <div class="size-8 bg-blue-500 rounded-lg flex items-center justify-center text-white">
              <span class="material-symbols-outlined">admin_panel_settings</span>
            </div>
            <span class="text-lg font-bold text-white tracking-tight">Admin Portal</span>
          </div>
        </div>

        <nav class="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          <p class="px-3 text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Management</p>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              class={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                location.pathname === item.path ? 'bg-slate-700 text-white font-bold' : 'hover:bg-slate-800'
              }`}
            >
              <span class="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span class="text-sm">{item.label}</span>
            </Link>
          ))}

          {isSuper && (
            <>
              <div class="pt-6 pb-2 px-3 text-xs font-bold text-slate-500 uppercase tracking-widest">Super Admin</div>
              {superNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  class={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                    location.pathname === item.path ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800'
                  }`}
                >
                  <span class="material-symbols-outlined text-[20px]">{item.icon}</span>
                  <span class="text-sm">{item.label}</span>
                </Link>
              ))}
            </>
          )}
        </nav>

        <div class="p-4 border-t border-slate-700">
          <div class="flex items-center gap-3 px-3 py-2 mb-4 bg-slate-800 rounded-xl border border-slate-700">
            <img src={`https://picsum.photos/seed/admin/40/40`} class="size-8 rounded-full" />
            <div class="flex flex-col min-w-0">
              <span class="text-xs font-bold text-white truncate">{user.name}</span>
              <span class="text-[10px] text-slate-400 truncate">{isSuper ? 'Super Admin' : 'Admin'}</span>
            </div>
          </div>
          <button
            onClick={() => onLogout()}
            class="flex items-center gap-3 w-full px-3 py-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
          >
            <span class="material-symbols-outlined">logout</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div class="flex-1 flex flex-col overflow-hidden">
        <header class="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div class="flex items-center gap-4 text-slate-400">
             <span class="material-symbols-outlined">search</span>
             <input type="text" placeholder="Quick find transactions or users..." class="border-none focus:ring-0 text-sm w-64 text-slate-900" />
          </div>
          <div class="flex items-center gap-4">
             <button class="relative p-2 text-slate-500 hover:bg-slate-50 rounded-lg">
                <span class="material-symbols-outlined">notifications</span>
                <span class="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white"></span>
             </button>
             <button class="p-2 text-slate-500 hover:bg-slate-50 rounded-lg">
                <span class="material-symbols-outlined">settings</span>
             </button>
          </div>
        </header>

        <main class="flex-1 overflow-y-auto bg-[#f8fafc] p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
