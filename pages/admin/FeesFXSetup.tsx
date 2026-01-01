
import React from 'react';

const FeesFXSetup: React.FC = () => {
  return (
    <div class="space-y-10 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div class="space-y-2">
          <h1 class="text-4xl font-black text-slate-900 tracking-tight">Fees & FX Setup</h1>
          <p class="text-slate-500 text-lg">Configure global base fees and international transfer margins.</p>
        </div>
        <button class="px-8 py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-blue-500/20 hover:scale-[1.02] transition-all">Save Global Configuration</button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-8">
          <div class="flex items-center gap-4">
             <div class="size-14 rounded-2xl bg-blue-50 text-primary flex items-center justify-center">
                <span class="material-symbols-outlined text-3xl">payments</span>
             </div>
             <div>
                <h3 class="text-xl font-bold text-slate-900">Convenience Charge</h3>
                <p class="text-sm text-slate-400">Default flat fee for non-overridden corridors.</p>
             </div>
          </div>
          <div class="space-y-6">
             <div class="space-y-2">
                <label class="text-xs font-bold text-slate-400 uppercase tracking-widest">Default Fee Amount</label>
                <div class="relative">
                   <span class="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                   <input type="number" value="4.99" class="w-full h-14 bg-slate-50 border-slate-200 rounded-2xl pl-12 pr-6 text-xl font-black text-slate-900" />
                </div>
             </div>
             <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <span class="font-bold text-slate-600">Enable Fixed Fee</span>
                <div class="size-12 rounded-full bg-primary flex items-center justify-center text-white"><span class="material-symbols-outlined">check</span></div>
             </div>
          </div>
        </div>

        <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-8">
          <div class="flex items-center gap-4">
             <div class="size-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <span class="material-symbols-outlined text-3xl">trending_up</span>
             </div>
             <div>
                <h3 class="text-xl font-bold text-slate-900">FX Margin</h3>
                <p class="text-sm text-slate-400">Base markup percentage over mid-market rates.</p>
             </div>
          </div>
          <div class="space-y-6">
             <div class="space-y-2">
                <label class="text-xs font-bold text-slate-400 uppercase tracking-widest">Margin Percentage</label>
                <div class="relative">
                   <input type="number" value="1.50" class="w-full h-14 bg-slate-50 border-slate-200 rounded-2xl px-6 text-xl font-black text-slate-900" />
                   <span class="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
                </div>
             </div>
             <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <span class="font-bold text-slate-600">Auto-update Rates</span>
                <div class="size-12 rounded-full bg-primary flex items-center justify-center text-white"><span class="material-symbols-outlined">check</span></div>
             </div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="p-8 border-b border-slate-50 flex justify-between items-center">
           <h3 class="text-2xl font-black text-slate-900">Corridor Overrides</h3>
           <button class="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm">+ Add Override</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead class="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
               <tr>
                  <th class="px-8 py-5">Corridor</th>
                  <th class="px-8 py-5">Override Fee</th>
                  <th class="px-8 py-5">Override Margin</th>
                  <th class="px-8 py-5">Status</th>
                  <th class="px-8 py-5 text-right">Actions</th>
               </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
               {[
                 { from: 'USD', to: 'MXN', label: 'USA to Mexico', fee: '$2.50 Flat', margin: '0.90%', status: 'Active' },
                 { from: 'USD', to: 'INR', label: 'USA to India', fee: 'Global ($4.99)', margin: '1.20%', status: 'Active' },
                 { from: 'CAD', to: 'PHP', label: 'Canada to Philippines', fee: 'Free', margin: '2.10%', status: 'Paused' },
               ].map(row => (
                 <tr key={row.from + row.to} class="hover:bg-slate-50/50 transition-colors group">
                    <td class="px-8 py-6">
                       <div class="flex items-center gap-3">
                          <span class="font-black text-slate-900">{row.from} → {row.to}</span>
                          <span class="text-xs text-slate-400 font-medium">{row.label}</span>
                       </div>
                    </td>
                    <td class="px-8 py-6">
                       <span class="px-3 py-1 bg-blue-50 text-primary text-[10px] font-black uppercase rounded-lg border border-blue-100">{row.fee}</span>
                    </td>
                    <td class="px-8 py-6 text-sm font-black text-slate-900">{row.margin}</td>
                    <td class="px-8 py-6">
                       <span class={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                         row.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                       }`}>
                          {row.status}
                       </span>
                    </td>
                    <td class="px-8 py-6 text-right">
                       <button class="text-slate-300 hover:text-primary transition-all"><span class="material-symbols-outlined">edit</span></button>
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

export default FeesFXSetup;
