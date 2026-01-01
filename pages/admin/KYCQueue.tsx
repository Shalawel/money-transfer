
import React from 'react';
import { useNavigate } from 'react-router-dom';

const KYCQueue: React.FC = () => {
  const navigate = useNavigate();

  const requests = [
    { id: '1', name: 'Jane Cooper', level: 'Level 2', date: 'Oct 24, 2023', time: '14:30 PM', status: 'Pending Review' },
    { id: '2', name: 'Cody Fisher', level: 'Level 1', date: 'Oct 24, 2023', time: '12:15 PM', status: 'Escalated', type: 'error' },
    { id: '3', name: 'Esther Howard', level: 'Level 2', date: 'Oct 24, 2023', time: '11:05 AM', status: 'Approved', type: 'success' },
    { id: '4', name: 'Cameron Williamson', level: 'Level 1', date: 'Oct 23, 2023', time: '09:45 AM', status: 'Pending Review' },
  ];

  return (
    <div class="space-y-8 animate-in fade-in duration-500">
       <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 class="text-4xl font-black text-slate-900 tracking-tight">KYC Verification Queue</h1>
          <p class="text-slate-500 text-lg mt-1">Review and manage user identity verification requests.</p>
        </div>
        <div class="flex gap-3">
          <button class="px-6 py-2.5 bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 shadow-sm flex items-center gap-2">
            <span class="material-symbols-outlined text-[20px]">filter_alt</span> Filters
          </button>
          <button class="px-6 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-blue-500/20">Export CSV</button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Pending Reviews', count: '142', trend: '+5%', icon: 'pending_actions', color: 'blue' },
          { label: 'Escalated Cases', count: '12', trend: 'Urgent', icon: 'warning', color: 'rose' },
          { label: 'Approved Today', count: '45', trend: '+12%', icon: 'check_circle', color: 'emerald' },
        ].map(stat => (
          <div key={stat.label} class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-2 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 size-24 bg-slate-50 rounded-full group-hover:scale-110 transition-transform opacity-50"></div>
            <div class="flex justify-between items-start relative z-10">
               <div class={`size-10 rounded-xl bg-${stat.color}-50 text-${stat.color}-600 flex items-center justify-center`}>
                  <span class="material-symbols-outlined text-[20px]">{stat.icon}</span>
               </div>
               <span class={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest ${
                 stat.color === 'rose' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
               }`}>{stat.trend}</span>
            </div>
            <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">{stat.label}</p>
            <h3 class="text-2xl font-black text-slate-900">{stat.count}</h3>
          </div>
        ))}
      </div>

      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="p-6 border-b border-slate-50">
          <div class="flex gap-8 overflow-x-auto no-scrollbar">
            {['All (199)', 'Pending (142)', 'Escalated (12)', 'Approved', 'Rejected'].map((tab, i) => (
              <button 
                key={tab}
                class={`pb-4 text-sm font-bold tracking-tight whitespace-nowrap border-b-2 transition-all ${
                  i === 1 ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead class="bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
              <tr>
                <th class="px-8 py-5">User Name</th>
                <th class="px-8 py-5">Level</th>
                <th class="px-8 py-5">Submitted Date</th>
                <th class="px-8 py-5">Status</th>
                <th class="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              {requests.map(req => (
                <tr key={req.id} class="hover:bg-slate-50/50 transition-colors group">
                  <td class="px-8 py-6">
                    <div class="flex items-center gap-3">
                       <img src={`https://picsum.photos/seed/${req.id}/40/40`} class="size-10 rounded-full" />
                       <div class="flex flex-col">
                          <span class="text-sm font-bold text-slate-900">{req.name}</span>
                          <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ID: #USR-{req.id}93</span>
                       </div>
                    </div>
                  </td>
                  <td class="px-8 py-6">
                    <span class="px-3 py-1 bg-purple-50 text-purple-700 text-[10px] font-bold uppercase rounded-lg border border-purple-100">
                      {req.level}
                    </span>
                  </td>
                  <td class="px-8 py-6 text-sm font-medium text-slate-500">
                    {req.date} at {req.time}
                  </td>
                  <td class="px-8 py-6">
                    <span class={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      req.type === 'success' ? 'bg-emerald-50 text-emerald-600' :
                      req.type === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                  <td class="px-8 py-6 text-right">
                    <button 
                      onClick={() => navigate(`/admin/kyc-detail/${req.id}`)}
                      class="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-primary transition-all shadow-sm"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default KYCQueue;
