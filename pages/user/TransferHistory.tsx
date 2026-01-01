
import React from 'react';
import { Link } from 'react-router-dom';

const TransferHistory: React.FC = () => {
  const history = [
    { id: '1', name: 'Alice Smith', amount: '-$1,200.00', status: 'Completed', date: 'Oct 24, 2023', time: '10:42 AM' },
    { id: '2', name: 'Bob Jones', amount: '-$450.00', status: 'Pending', date: 'Oct 20, 2023', time: '09:15 AM' },
    { id: '3', name: 'Charlie Day', amount: '-$50.00', status: 'Failed', date: 'Sep 15, 2023', time: '04:20 PM' },
    { id: '4', name: 'Diana Prince', amount: '-$2,000.00', status: 'Completed', date: 'Sep 10, 2023', time: '11:00 AM' },
  ];

  return (
    <div class="space-y-8 max-w-5xl mx-auto">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 class="text-4xl font-black text-slate-900 tracking-tight">Transfer history</h1>
          <p class="text-slate-500 text-lg mt-1">View and manage your past transactions</p>
        </div>
        <button class="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
          <span class="material-symbols-outlined text-[20px]">download</span>
          Export Reports
        </button>
      </div>

      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead class="bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
              <tr>
                <th class="px-8 py-5">Recipient</th>
                <th class="px-8 py-5">Date</th>
                <th class="px-8 py-5">Status</th>
                <th class="px-8 py-5 text-right">Amount</th>
                <th class="px-8 py-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              {history.map((item) => (
                <tr key={item.id} class="hover:bg-slate-50/50 transition-colors group">
                  <td class="px-8 py-6">
                    <div class="flex items-center gap-4">
                       <img src={`https://picsum.photos/seed/${item.name}/40/40`} class="size-10 rounded-full" />
                       <span class="font-bold text-slate-900">{item.name}</span>
                    </div>
                  </td>
                  <td class="px-8 py-6">
                    <div class="flex flex-col">
                      <span class="text-sm font-medium text-slate-900">{item.date}</span>
                      <span class="text-[10px] text-slate-400">{item.time}</span>
                    </div>
                  </td>
                  <td class="px-8 py-6">
                    <span class={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      item.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 
                      item.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      <span class={`size-1.5 rounded-full ${
                        item.status === 'Completed' ? 'bg-emerald-500' : 
                        item.status === 'Pending' ? 'bg-amber-500 animate-pulse' : 'bg-rose-500'
                      }`}></span>
                      {item.status}
                    </span>
                  </td>
                  <td class="px-8 py-6 text-right font-black text-slate-900">
                    {item.amount}
                  </td>
                  <td class="px-8 py-6 text-right">
                    <button class="size-9 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 hover:text-primary hover:bg-blue-50 transition-all opacity-0 group-hover:opacity-100">
                      <span class="material-symbols-outlined text-[20px]">replay</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div class="p-6 bg-slate-50/50 border-t border-slate-50 flex items-center justify-center">
           <div class="flex gap-2 text-sm text-slate-400">
              <button class="px-3 py-1 rounded-lg hover:bg-slate-100">Prev</button>
              <button class="px-3 py-1 rounded-lg bg-primary text-white font-bold shadow-sm">1</button>
              <button class="px-3 py-1 rounded-lg hover:bg-slate-100">2</button>
              <button class="px-3 py-1 rounded-lg hover:bg-slate-100">Next</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TransferHistory;
