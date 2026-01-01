
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
];

const CountrySelection: React.FC = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('');

  return (
    <div class="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4 sm:p-6 font-display">
      <div class="w-full max-w-[600px]">
        <div class="mb-10 text-center">
          <h1 class="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Select your country of residence</h1>
          <p class="text-slate-500 text-lg max-w-md mx-auto">Your country helps us apply the correct verification and transfer rules.</p>
        </div>

        <div class="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 sm:p-10">
          <div class="space-y-6">
            <div class="space-y-2">
              <label class="text-sm font-bold text-slate-900 block ml-1">Country of residence</label>
              <div class="relative">
                <select
                  value={selected}
                  onChange={(e) => setSelected(e.target.value)}
                  class="w-full h-14 bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 font-medium text-slate-900 focus:ring-4 focus:ring-blue-100 focus:border-primary transition-all outline-none appearance-none"
                >
                  <option value="" disabled>Select a country...</option>
                  {countries.map(c => (
                    <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
                  ))}
                </select>
                <div class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <span class="material-symbols-outlined">public</span>
                </div>
                <div class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <span class="material-symbols-outlined">expand_more</span>
                </div>
              </div>
            </div>

            <div class="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex items-start gap-4">
              <span class="material-symbols-outlined text-amber-500">warning</span>
              <p class="text-xs text-amber-800 font-medium leading-relaxed">
                <strong class="block mb-1 text-sm">Important Note</strong>
                This selection cannot be changed later. Please ensure it matches your government-issued identity documents.
              </p>
            </div>

            <button
              onClick={() => navigate('/dashboard')}
              disabled={!selected}
              class="w-full h-14 bg-primary hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 group"
            >
              Continue
              <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
        </div>

        <div class="mt-12 flex justify-center gap-8">
           <a href="#" class="text-sm font-medium text-slate-400 hover:text-primary">Privacy Policy</a>
           <a href="#" class="text-sm font-medium text-slate-400 hover:text-primary">Terms of Service</a>
        </div>
      </div>
    </div>
  );
};

export default CountrySelection;
