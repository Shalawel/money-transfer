
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Setup2FA: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div class="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4 sm:p-6 font-display">
      <div class="w-full max-w-[520px]">
        <div class="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div class="p-8 sm:p-12 flex flex-col items-center text-center">
            <div class="mb-8 size-24 rounded-full bg-blue-50 flex items-center justify-center text-primary">
              <span class="material-symbols-outlined text-5xl">shield_lock</span>
            </div>
            
            <h1 class="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">Add an extra layer of security</h1>
            <p class="text-slate-500 mb-8 leading-relaxed max-w-sm">
              Two-factor authentication helps keep your account safe during sensitive actions like large transfers.
            </p>

            <div class="w-full bg-blue-50/50 border border-blue-100 rounded-2xl p-5 mb-8 flex items-start gap-4 text-left">
              <div class="p-2 bg-blue-500/10 rounded-lg">
                <span class="material-symbols-outlined text-primary">info</span>
              </div>
              <div>
                <p class="font-bold text-slate-900 text-sm mb-1">Important Requirement</p>
                <p class="text-slate-500 text-xs font-medium leading-relaxed">
                  2FA will be required for transfers and profile changes to ensure your funds remain secure.
                </p>
              </div>
            </div>

            <div class="w-full flex flex-col gap-4">
              <button
                onClick={() => navigate('/select-country')}
                class="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-3 group"
              >
                Enable 2FA now
                <span class="bg-white/20 px-2 py-0.5 rounded-full text-[10px] uppercase font-black">Recommended</span>
              </button>
              <button
                onClick={() => navigate('/select-country')}
                class="w-full h-12 text-slate-500 font-bold hover:text-slate-900 transition-colors"
              >
                Skip for now (Limited access)
              </button>
            </div>
          </div>
        </div>
        <p class="mt-8 text-center text-xs text-slate-400 font-medium">
          Your security is our top priority. <a href="#" class="text-primary underline">Learn more about our standards</a>
        </p>
      </div>
    </div>
  );
};

export default Setup2FA;
