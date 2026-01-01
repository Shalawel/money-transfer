
import React from 'react';
import { useNavigate } from 'react-router-dom';

const SuperAdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div class="space-y-10 animate-in fade-in duration-500">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 class="text-4xl font-black text-slate-900 tracking-tight">Ecosystem Control</h1>
          <p class="text-slate-500 text-lg mt-1">Global monitoring of all Primary and Secondary network partners.</p>
        </div>
        <div class="flex gap-4">
           <button 
             onClick={() => navigate('/admin/create-primary')}
             class="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black shadow-lg hover:bg-slate-800 transition-all flex items-center gap-3"
           >
             <span class="material-symbols-outlined">add_business</span> Onboard Primary
           </button>
           <button class="px-8 py-3 bg-primary text-white rounded-2xl font-black shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all">Settlement Overview</button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {[
          { label: 'Network Partners', value: '42', detail: '3 new this week', icon: 'groups_3', color: 'blue' },
          { label: 'Ecosystem Liquidity', value: '$8.4M', detail: 'Across 12 corridors', icon: 'account_balance', color: 'emerald' },
          { label: 'Global Volume (24h)', value: '$14.2M', detail: '99.9% Success rate', icon: 'show_chart', color: 'indigo' },
          { label: 'Alerts', value: '2', detail: 'Active incidents', icon: 'notifications_active', color: 'rose' },
        ].map(stat => (
          <div key={stat.label} class="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-4">
            <div class={`size-14 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 flex items-center justify-center`}>
               <span class="material-symbols-outlined text-3xl">{stat.icon}</span>
            </div>
            <div>
               <h3 class="text-4xl font-black text-slate-900">{stat.value}</h3>
               <p class="text-sm font-bold text-slate-400 mt-1">{stat.label}</p>
            </div>
            <p class="text-xs font-medium text-slate-400">{stat.detail}</p>
          </div>
        ))}
      </div>

      <div class="bg-white rounded-[40px] border border-slate-100 shadow-sm p-10 space-y-10">
         <div class="flex justify-between items-center">
            <h3 class="text-3xl font-black text-slate-900">Partner Ecosystem Map</h3>
            <div class="flex items-center gap-4">
               <div class="flex items-center gap-2">
                  <span class="size-3 rounded-full bg-primary"></span>
                  <span class="text-xs font-bold text-slate-400">Primary Hub</span>
               </div>
               <div class="flex items-center gap-2">
                  <span class="size-3 rounded-full bg-slate-300"></span>
                  <span class="text-xs font-bold text-slate-400">Secondary Node</span>
               </div>
            </div>
         </div>
         
         <div class="w-full h-96 bg-slate-50 rounded-[32px] border border-slate-100 flex items-center justify-center relative overflow-hidden group">
            <div class="absolute inset-0 opacity-20 grayscale scale-150">
               <img src="https://picsum.photos/seed/world/1200/600" class="w-full h-full object-cover" />
            </div>
            <div class="relative flex flex-col items-center gap-4 group-hover:scale-105 transition-transform duration-700">
               <span class="material-symbols-outlined text-primary text-6xl opacity-40">public</span>
               <p class="text-slate-400 font-bold text-sm">Interactive Global Connectivity Map</p>
               <button class="px-6 py-2 bg-white rounded-xl shadow-sm font-bold text-slate-600 hover:text-primary">Launch Full View</button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
