
import React from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePrimary: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div class="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div class="space-y-3 text-center md:text-left">
        <button onClick={() => navigate('/admin/super')} class="text-slate-400 font-bold hover:text-primary transition-all flex items-center gap-1 mb-4">
          <span class="material-symbols-outlined">arrow_back</span> Dashboard
        </button>
        <h1 class="text-4xl font-black text-slate-900 tracking-tight">Onboard Primary Partner</h1>
        <p class="text-slate-500 text-lg">Initialize a new business entity to join the global liquidity network.</p>
      </div>

      <div class="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <div class="p-10 space-y-12">
          {/* Section 1 */}
          <div class="space-y-8">
            <div class="flex items-center gap-4">
               <div class="size-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center">
                  <span class="material-symbols-outlined">domain</span>
               </div>
               <h3 class="text-2xl font-black text-slate-900">Business Profile</h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div class="space-y-2">
                  <label class="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Business Name</label>
                  <input type="text" placeholder="e.g. Global Remit Solutions Ltd." class="w-full h-14 bg-slate-50 border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100" />
               </div>
               <div class="space-y-2">
                  <label class="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Registration No.</label>
                  <input type="text" placeholder="e.g. RC-12345678" class="w-full h-14 bg-slate-50 border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100" />
               </div>
               <div class="space-y-2 md:col-span-2">
                  <label class="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Registered Address</label>
                  <input type="text" placeholder="Street Address, City, Country" class="w-full h-14 bg-slate-50 border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100" />
               </div>
            </div>
          </div>

          {/* Section 2 */}
          <div class="space-y-8 pt-4">
            <div class="flex items-center gap-4">
               <div class="size-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <span class="material-symbols-outlined">admin_panel_settings</span>
               </div>
               <h3 class="text-2xl font-black text-slate-900">Administrative Contact</h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div class="space-y-2">
                  <label class="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input type="text" placeholder="e.g. Jane Doe" class="w-full h-14 bg-slate-50 border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100" />
               </div>
               <div class="space-y-2">
                  <label class="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
                  <input type="email" placeholder="jane@company.com" class="w-full h-14 bg-slate-50 border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100" />
               </div>
            </div>
          </div>

          <div class="pt-8 flex flex-col md:flex-row gap-4">
             <button onClick={() => navigate('/admin/super')} class="flex-1 h-16 bg-slate-100 text-slate-900 font-black rounded-2xl hover:bg-slate-200 transition-all">Cancel</button>
             <button 
               onClick={() => navigate('/admin/super')}
               class="flex-[2] h-16 bg-primary text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-600 transition-all flex items-center justify-center gap-3"
             >
               Onboard Primary Partner
               <span class="material-symbols-outlined">rocket_launch</span>
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePrimary;
