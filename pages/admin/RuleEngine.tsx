
import React from 'react';

const RuleEngine: React.FC = () => {
  return (
    <div class="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div class="space-y-2">
          <h1 class="text-4xl font-black text-slate-900 tracking-tight">Country Rule Engine</h1>
          <p class="text-slate-500 text-lg">Configure global compliance rules and corridor-specific limits.</p>
        </div>
        <div class="flex gap-3">
          <button class="px-6 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-700">Discard</button>
          <button class="px-8 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-blue-500/20">Save Configuration</button>
        </div>
      </div>

      <div class="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-3xl flex items-start gap-6">
         <span class="material-symbols-outlined text-amber-600 text-3xl">warning</span>
         <div class="space-y-1">
            <h4 class="font-black text-amber-900">System Warning</h4>
            <p class="text-amber-800/80 font-medium">Changes apply system-wide instantly. Please ensure all modifications align with updated local regulations.</p>
         </div>
         <button class="ml-auto text-amber-900 font-bold underline text-sm">View Audit Log</button>
      </div>

      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-10">
         <div class="flex flex-col md:flex-row gap-6 md:items-center justify-between pb-8 border-b border-slate-50">
            <div class="space-y-1">
               <span class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Target Country</span>
               <div class="flex items-center gap-3">
                  <span class="text-3xl">🇬🇧</span>
                  <h3 class="text-2xl font-black text-slate-900">United Kingdom (GBP)</h3>
                  <span class="material-symbols-outlined text-slate-400">expand_more</span>
               </div>
            </div>
            <div class="flex bg-slate-50 p-1 rounded-2xl">
               {['KYC Requirements', 'Transfer Limits', 'Risk Scoring'].map((tab, i) => (
                 <button key={tab} class={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${i === 0 ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{tab}</button>
               ))}
            </div>
         </div>

         <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div class="space-y-8">
               <div class="space-y-4">
                  <h4 class="text-lg font-black text-slate-900">Mandatory Documents</h4>
                  <div class="space-y-3">
                    {[
                      { label: 'Government Photo ID', desc: 'Passport, Driving License', active: true },
                      { label: 'Proof of Address', desc: 'Utility Bill (< 3 months)', active: true },
                      { label: 'Source of Funds', desc: 'Payslip, Bank Statement', active: false },
                    ].map(item => (
                      <div key={item.label} class={`p-6 rounded-3xl border transition-all flex items-center justify-between cursor-pointer ${item.active ? 'bg-blue-50 border-blue-100' : 'bg-slate-50 border-slate-100'}`}>
                         <div class="space-y-1">
                            <p class={`font-black text-sm ${item.active ? 'text-primary' : 'text-slate-900'}`}>{item.label}</p>
                            <p class="text-xs text-slate-500 font-medium">{item.desc}</p>
                         </div>
                         <div class={`size-6 rounded-md flex items-center justify-center transition-all ${item.active ? 'bg-primary text-white' : 'border-2 border-slate-200'}`}>
                            {item.active && <span class="material-symbols-outlined text-sm font-bold">check</span>}
                         </div>
                      </div>
                    ))}
                  </div>
               </div>
            </div>

            <div class="space-y-8">
               <div class="space-y-4">
                  <div class="flex items-center justify-between">
                     <h4 class="text-lg font-black text-slate-900">Conditional Requirements</h4>
                     <button class="text-primary font-bold text-xs uppercase tracking-widest">+ Add Rule</button>
                  </div>
                  <div class="bg-slate-50 rounded-3xl p-8 border border-slate-100 space-y-6">
                     <div class="flex items-center flex-wrap gap-3 text-sm font-bold">
                        <span class="text-slate-400">IF Amount</span>
                        <div class="bg-white border border-slate-200 rounded-xl px-4 py-2 text-slate-900 shadow-sm">Greater Than</div>
                        <div class="relative">
                           <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">£</span>
                           <input type="number" value="5000" class="w-32 bg-white border border-slate-200 rounded-xl pl-8 pr-4 py-2 text-slate-900 focus:ring-2 focus:ring-primary shadow-sm" />
                        </div>
                     </div>
                     <div class="flex items-center gap-3">
                        <span class="material-symbols-outlined text-slate-300">subdirectory_arrow_right</span>
                        <span class="text-slate-400 text-sm font-bold">THEN Require</span>
                        <span class="px-4 py-2 bg-purple-50 text-purple-600 rounded-xl border border-purple-100 text-xs font-black uppercase tracking-widest">Enhanced Due Diligence</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default RuleEngine;
