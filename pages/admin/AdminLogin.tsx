
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../../types';

interface AdminLoginProps {
  onLogin: (role: UserRole) => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isSuper, setIsSuper] = useState(false);

  return (
    <div class="min-h-screen bg-[#0d141c] flex flex-col font-display selection:bg-primary/30 selection:text-white">
      <header class="h-20 flex items-center justify-between px-8 border-b border-slate-800">
        <div class="flex items-center gap-6">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-400 font-bold hover:text-white transition-all px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            Back
          </button>
          <div class="flex items-center gap-3">
            <div class="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <span class="material-symbols-outlined text-2xl">admin_panel_settings</span>
            </div>
            <h1 class="text-xl font-bold text-white tracking-tight">MoneyTransfer Admin</h1>
          </div>
        </div>
        <div class="flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-widest">
           <span class="material-symbols-outlined text-green-500 text-lg">lock</span>
           Secure Connection
        </div>
      </header>

      <main class="flex-grow flex items-center justify-center p-6">
        <div class="w-full max-w-[480px]">
          <div class="bg-[#1a2633] rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">
            <div class="p-10 space-y-10">
              <div class="space-y-3">
                <h1 class="text-4xl font-black text-white leading-tight">Admin Access</h1>
                <p class="text-slate-400 font-medium">Secure gateway for Primary & Secondary administrators.</p>
              </div>

              <div class="space-y-6">
                <div class="space-y-2">
                  <label class="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Work Email</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@company.com" 
                    class="w-full h-14 bg-[#0d141c] border-slate-700 rounded-2xl px-6 text-white text-lg focus:ring-4 focus:ring-blue-500/20 focus:border-primary outline-none transition-all"
                  />
                </div>
                <div class="space-y-2">
                  <div class="flex justify-between items-center px-1">
                    <label class="text-xs font-bold text-slate-500 uppercase tracking-widest">Password</label>
                    <button class="text-primary text-xs font-bold hover:underline">Forgot?</button>
                  </div>
                  <input type="password" placeholder="••••••••••••" class="w-full h-14 bg-[#0d141c] border-slate-700 rounded-2xl px-6 text-white text-lg focus:ring-4 focus:ring-blue-500/20 focus:border-primary outline-none transition-all" />
                </div>
                <div class="space-y-2">
                  <label class="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Authenticator Code</label>
                  <div class="relative">
                    <span class="absolute left-6 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500">vpn_key</span>
                    <input type="text" placeholder="000 000" class="w-full h-14 bg-[#0d141c] border-slate-700 rounded-2xl pl-16 pr-6 text-white text-lg tracking-[0.5em] font-mono focus:ring-4 focus:ring-blue-500/20 focus:border-primary outline-none transition-all" />
                  </div>
                </div>

                <div class="flex items-center gap-3 py-2">
                   <input 
                     type="checkbox" 
                     id="isSuper" 
                     checked={isSuper} 
                     onChange={(e) => setIsSuper(e.target.checked)} 
                     class="rounded border-slate-700 bg-slate-900 text-primary"
                   />
                   <label htmlFor="isSuper" class="text-sm font-bold text-slate-400">Access Super Admin Console</label>
                </div>

                <div class="pt-4 space-y-4">
                  <button 
                    onClick={() => onLogin(isSuper ? UserRole.SUPER_ADMIN : UserRole.ADMIN)}
                    class="w-full h-16 bg-primary hover:bg-blue-600 text-white font-black text-xl rounded-2xl shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-3"
                  >
                    Authenticate & Enter
                    <span class="material-symbols-outlined">login</span>
                  </button>
                  <button class="w-full h-10 text-slate-500 font-bold hover:text-white transition-colors text-sm">
                    Trouble logging in? Contact Support
                  </button>
                </div>
              </div>
            </div>
            <div class="bg-[#111a22] p-5 text-center border-t border-slate-800">
               <p class="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">Unauthorized access is prohibited and strictly monitored.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLogin;
