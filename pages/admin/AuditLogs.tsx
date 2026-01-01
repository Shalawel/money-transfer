
import React from 'react';

const AuditLogs: React.FC = () => {
  const logs = [
    { id: '1', actor: 'Admin_Sarah', ip: '192.168.1.45', category: 'Rule Change', details: 'Updated Transfer Limit (GBP) from 5,000 to 10,000', status: 'Success', timestamp: 'Oct 24, 14:32:01' },
    { id: '2', actor: 'Admin_Mike', ip: '10.0.5.22', category: 'Admin Decision', details: 'Large Transaction Approval (#TX-8842)', status: 'Success', timestamp: 'Oct 24, 12:15:45' },
    { id: '3', actor: 'User_2910', ip: '82.14.55.102', category: 'User Action', details: 'Failed Login Attempt (3 attempts)', status: 'Failed', timestamp: 'Oct 24, 09:05:12' },
    { id: '4', actor: 'Admin_System', ip: 'INTERNAL', category: 'Rule Change', details: 'Fee Structure Update (EUR)', status: 'Warning', timestamp: 'Oct 23, 16:40:00' },
  ];

  return (
    <div class="space-y-8 animate-in fade-in duration-500">
       <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 class="text-4xl font-black text-slate-900 tracking-tight">System Audit Trail</h1>
          <p class="text-slate-500 text-lg mt-1">Monitor all system activities for compliance and transparency.</p>
        </div>
        <button class="px-6 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-blue-500/20">Export Logs</button>
      </div>

      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="p-6 border-b border-slate-50 bg-slate-50/20 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div class="flex gap-6 overflow-x-auto no-scrollbar w-full md:w-auto">
             {['All Logs', 'User Actions', 'Admin Decisions', 'Rule Changes'].map((tab, i) => (
               <button 
                 key={tab}
                 class={`pb-2 text-sm font-bold tracking-tight whitespace-nowrap border-b-2 transition-all ${
                   i === 0 ? 'border-primary text-primary' : 'border-transparent text-slate-400'
                 }`}
               >
                 {tab}
               </button>
             ))}
          </div>
          <div class="relative w-full md:w-80">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-xl">search</span>
            <input class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" placeholder="Search by ID or details..." />
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead class="bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
              <tr>
                <th class="px-8 py-5">Timestamp</th>
                <th class="px-8 py-5">Actor / IP</th>
                <th class="px-8 py-5">Category</th>
                <th class="px-8 py-5">Details</th>
                <th class="px-8 py-5">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              {logs.map(log => (
                <tr key={log.id} class="hover:bg-slate-50 transition-colors">
                  <td class="px-8 py-6 text-sm font-medium text-slate-400 whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td class="px-8 py-6">
                    <div class="flex flex-col">
                       <span class="text-sm font-bold text-slate-900">{log.actor}</span>
                       <span class="text-[10px] text-slate-400 font-mono tracking-tighter">{log.ip}</span>
                    </div>
                  </td>
                  <td class="px-8 py-6">
                    <span class="px-3 py-1 bg-blue-50 text-primary text-[10px] font-bold uppercase rounded-lg border border-blue-100">
                      {log.category}
                    </span>
                  </td>
                  <td class="px-8 py-6 text-sm font-medium text-slate-600 max-w-xs truncate" title={log.details}>
                    {log.details}
                  </td>
                  <td class="px-8 py-6">
                    <span class={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      log.status === 'Success' ? 'bg-emerald-50 text-emerald-600' :
                      log.status === 'Warning' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {log.status}
                    </span>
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

export default AuditLogs;
