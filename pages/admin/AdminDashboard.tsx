
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', volume: 4000 },
  { name: 'Tue', volume: 3000 },
  { name: 'Wed', volume: 2000 },
  { name: 'Thu', volume: 2780 },
  { name: 'Fri', volume: 1890 },
  { name: 'Sat', volume: 2390 },
  { name: 'Sun', volume: 3490 },
];

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div class="space-y-8 animate-in fade-in duration-500">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 class="text-4xl font-black text-slate-900 tracking-tight">Dashboard Overview</h1>
          <p class="text-slate-500 text-lg mt-1">Real-time system performance and compliance monitoring.</p>
        </div>
        <div class="flex gap-2">
           <button class="px-6 py-2.5 bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 shadow-sm">Last 7 Days</button>
           <button class="px-6 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-blue-500/20">New Report</button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Pending KYC', value: '14', trend: '+12%', color: 'blue', icon: 'person_search' },
          { label: 'Active Transfers', value: '1,284', trend: '+5%', color: 'emerald', icon: 'payments' },
          { label: 'Risk Alerts', value: '3', trend: 'Critical', color: 'rose', icon: 'warning' },
          { label: 'Daily Volume', value: '$1.2M', trend: '+8.2%', color: 'indigo', icon: 'trending_up' },
        ].map(stat => (
          <div key={stat.label} class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <div class="flex justify-between items-start">
               <div class={`size-12 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 flex items-center justify-center`}>
                  <span class="material-symbols-outlined">{stat.icon}</span>
               </div>
               <span class={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest ${
                 stat.color === 'rose' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
               }`}>{stat.trend}</span>
            </div>
            <div>
               <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
               <h3 class="text-3xl font-black text-slate-900 mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-8 bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-8">
           <div class="flex items-center justify-between">
              <h3 class="text-xl font-black text-slate-900">Transaction Volume Trend</h3>
              <div class="flex gap-2">
                 <button class="p-2 hover:bg-slate-50 rounded-lg text-slate-400"><span class="material-symbols-outlined">more_horiz</span></button>
              </div>
           </div>
           <div class="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                  />
                  <Bar dataKey="volume" fill="#137fec" radius={[8, 8, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div class="lg:col-span-4 space-y-6">
           <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
              <h3 class="text-xl font-black text-slate-900">Quick Actions</h3>
              <div class="grid grid-cols-2 gap-4">
                 {[
                   { label: 'KYC Queue', icon: 'list_alt', path: '/admin/kyc-queue' },
                   { label: 'Compliance', icon: 'gavel', path: '/admin/rules' },
                   { label: 'FX Rules', icon: 'currency_exchange', path: '/admin/fees' },
                   { label: 'Audit Trail', icon: 'history', path: '/admin/audit' },
                 ].map(action => (
                   <button 
                     key={action.label}
                     onClick={() => navigate(action.path)}
                     class="flex flex-col items-center justify-center p-4 rounded-2xl bg-gradient-to-b from-white to-slate-50 hover:bg-primary border border-slate-100 hover:text-white transition-all gap-2 group shadow-sm"
                   >
                     <span class="material-symbols-outlined text-slate-400 group-hover:text-white">{action.icon}</span>
                     <span class="text-[10px] font-bold uppercase tracking-widest">{action.label}</span>
                   </button>
                 ))}
              </div>
           </div>

           <div class="bg-[#0d141c] rounded-3xl p-8 text-white space-y-6 shadow-xl">
              <div class="flex items-center gap-3">
                 <div class="size-2 bg-emerald-500 rounded-full animate-pulse"></div>
                 <h4 class="font-bold text-sm uppercase tracking-widest">System Health</h4>
              </div>
              <div class="space-y-4">
                 <div class="space-y-2">
                    <div class="flex justify-between text-xs font-bold text-slate-500">
                       <span>API Latency</span>
                       <span class="text-white">45ms</span>
                    </div>
                    <div class="h-1.5 w-full bg-slate-800 rounded-full"><div class="h-full bg-primary w-[90%] rounded-full"></div></div>
                 </div>
                 <div class="space-y-2">
                    <div class="flex justify-between text-xs font-bold text-slate-500">
                       <span>Server Load</span>
                       <span class="text-white">28%</span>
                    </div>
                    <div class="h-1.5 w-full bg-slate-800 rounded-full"><div class="h-full bg-primary w-[28%] rounded-full"></div></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
