
import React from 'react';
import { useNavigate } from 'react-router-dom';

const TransferSubmitted: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div class="flex flex-col items-center justify-center text-center py-12 max-w-2xl mx-auto animate-in zoom-in-95 duration-500">
      <div class="size-24 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-8 animate-bounce-short">
        <span class="material-symbols-outlined text-5xl">shield_lock</span>
      </div>

      <div class="space-y-4 mb-10">
        <h1 class="text-4xl font-black text-slate-900 tracking-tight">Transfer submitted</h1>
        <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-50 text-amber-600 border border-amber-100 rounded-full text-sm font-bold">
           <span class="material-symbols-outlined text-[18px]">pending</span>
           Pending verification
        </div>
        <p class="text-slate-500 text-lg leading-relaxed max-w-md mx-auto">
          Your transfer is being reviewed to ensure compliance and security. This standard check usually takes less than 24 hours.
        </p>
      </div>

      <div class="w-full bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6 mb-10">
         <div class="flex justify-between items-center pb-4 border-b border-slate-50">
            <div class="text-left">
               <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Amount</p>
               <p class="text-xl font-black text-slate-900">$1,000.00 USD</p>
            </div>
            <div class="size-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
               <span class="material-symbols-outlined">currency_exchange</span>
            </div>
         </div>
         <div class="space-y-4">
            <div class="flex justify-between text-sm">
               <span class="text-slate-400">Recipient</span>
               <span class="font-bold text-slate-900">Sarah Jenkins</span>
            </div>
            <div class="flex justify-between text-sm">
               <span class="text-slate-400">Reference ID</span>
               <span class="font-mono text-slate-900 font-bold">#TRX-839201</span>
            </div>
            <div class="flex justify-between text-sm">
               <span class="text-slate-400">Estimated Arrival</span>
               <span class="font-bold text-slate-900">Tomorrow, by 6:00 PM</span>
            </div>
         </div>
      </div>

      <div class="w-full max-w-sm space-y-3">
        <button
          onClick={() => navigate('/history')}
          class="w-full h-14 bg-primary text-white font-bold rounded-2xl shadow-lg"
        >
          View transfer status
        </button>
        <button
          onClick={() => navigate('/dashboard')}
          class="w-full h-12 text-slate-500 font-bold hover:text-slate-900"
        >
          Return to Dashboard
        </button>
      </div>

      <div class="mt-12 flex items-center gap-2 text-sm text-slate-400">
         <span class="material-symbols-outlined text-lg">headset_mic</span>
         Questions? <a href="#" class="text-primary hover:underline">Visit Help Center</a>
      </div>
    </div>
  );
};

export default TransferSubmitted;
