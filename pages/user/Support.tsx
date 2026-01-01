
import React from 'react';
import { User } from '../../types';

const Support: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div class="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div class="space-y-4">
        <div class="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
           <span class="material-symbols-outlined text-[18px]">help</span>
           Help Center
        </div>
        <h1 class="text-5xl font-black text-slate-900 tracking-tight">Need help?</h1>
        <p class="text-slate-500 text-xl max-w-2xl">We are here to support you with your money transfers. Choose an option below to get started.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="group relative bg-white rounded-3xl border border-slate-100 shadow-sm p-8 flex flex-col gap-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all cursor-pointer overflow-hidden">
           <div class="absolute -top-10 -right-10 size-40 bg-blue-500/5 rounded-full group-hover:bg-blue-500/10 transition-colors"></div>
           <div class="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
              <span class="material-symbols-outlined text-4xl">add_circle</span>
           </div>
           <div class="relative z-10 space-y-3">
              <h3 class="text-2xl font-black text-slate-900">Raise a ticket</h3>
              <p class="text-slate-500 leading-relaxed font-medium">Submit a new request regarding a transaction, technical issue, or account question.</p>
              <button class="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
                Start a new inquiry
                <span class="material-symbols-outlined text-xl">arrow_forward</span>
              </button>
           </div>
        </div>

        <div class="group relative bg-white rounded-3xl border border-slate-100 shadow-sm p-8 flex flex-col gap-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all cursor-pointer overflow-hidden">
           <div class="absolute -top-10 -right-10 size-40 bg-purple-500/5 rounded-full group-hover:bg-purple-500/10 transition-colors"></div>
           <div class="size-16 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-600 mb-2 group-hover:scale-110 transition-transform duration-300">
              <span class="material-symbols-outlined text-4xl">history</span>
           </div>
           <div class="relative z-10 space-y-3">
              <h3 class="text-2xl font-black text-slate-900">View existing tickets</h3>
              <p class="text-slate-500 leading-relaxed font-medium">Track the progress of your open inquiries or review past conversations.</p>
              <button class="flex items-center gap-2 text-purple-600 font-bold hover:gap-4 transition-all">
                Check status
                <span class="material-symbols-outlined text-xl">arrow_forward</span>
              </button>
           </div>
        </div>
      </div>

      <div class="bg-white rounded-3xl p-10 border border-slate-100 shadow-sm flex flex-col md:flex-row gap-10">
        <div class="flex-1 flex items-start gap-6 border-b md:border-b-0 md:border-r border-slate-100 pb-10 md:pb-0 md:pr-10">
          <div class="size-14 rounded-full bg-blue-50 flex items-center justify-center text-primary shrink-0">
             <span class="material-symbols-outlined text-3xl">schedule</span>
          </div>
          <div class="space-y-1">
             <h4 class="text-xl font-bold text-slate-900">Response Time</h4>
             <p class="text-slate-500 font-medium">Our support team usually responds to new tickets within <span class="font-black text-slate-900">24 hours</span>.</p>
          </div>
        </div>
        <div class="flex-1 flex items-start gap-6">
          <div class="size-14 rounded-full bg-red-50 flex items-center justify-center text-red-500 shrink-0">
             <span class="material-symbols-outlined text-3xl">warning</span>
          </div>
          <div class="space-y-1">
             <h4 class="text-xl font-bold text-slate-900">Report Fraud</h4>
             <p class="text-slate-500 font-medium">Notice something suspicious? Don't wait.</p>
             <button class="text-red-500 font-black text-sm hover:underline mt-2">Contact Fraud Department</button>
          </div>
        </div>
      </div>

      <div class="space-y-6">
         <h3 class="text-2xl font-black text-slate-900">Common Questions</h3>
         <div class="flex flex-wrap gap-3">
            {['Where is my money?', 'How to cancel a transfer', 'Exchange rates', 'Identity verification', 'Security tips'].map(tag => (
              <button key={tag} class="px-6 py-3 rounded-full border border-slate-200 bg-gradient-to-b from-white to-slate-50 text-slate-500 font-bold text-sm hover:border-primary hover:text-primary transition-all shadow-sm">
                {tag}
              </button>
            ))}
         </div>
      </div>
    </div>
  );
};

export default Support;
