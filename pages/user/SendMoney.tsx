
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, KYCStatus } from '../../types';

const SendMoney: React.FC<{ user: User }> = ({ user }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('1200.00');
  const [recipient, setRecipient] = useState('');

  const handleContinue = () => {
    if (step === 1) {
      if (parseFloat(amount) > 1000 && user.kycStatus !== KYCStatus.FULL) {
        setStep(2); 
      } else {
        setStep(3);
      }
    } else if (step === 2) {
      navigate('/profile'); 
    } else {
      navigate('/transfer/submitted');
    }
  };

  const recipientOptions = [
    { id: '1', name: 'Sarah Jenkins', country: 'USA', flag: '🇺🇸' },
    { id: '2', name: 'Marco Polo', country: 'Italy', flag: '🇮🇹' },
    { id: '3', name: 'Wei Zhang', country: 'China', flag: '🇨🇳' },
  ];

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {step === 1 && (
        <div className="space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-black tracking-tight text-slate-900">Send money internationally</h1>
            <p className="text-slate-500 text-lg font-medium">Enter transfer details to start your secure payment.</p>
          </div>

          <div className="bg-white rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 sm:p-10 space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Recipient</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {recipientOptions.map(r => (
                    <button
                      key={r.id}
                      onClick={() => setRecipient(r.id)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                        recipient === r.id ? 'border-primary bg-blue-50' : 'border-slate-50 bg-gradient-to-b from-white to-slate-50 hover:border-slate-200'
                      }`}
                    >
                      <span className="text-2xl">{r.flag}</span>
                      <span className={`text-xs font-bold truncate w-full text-center ${recipient === r.id ? 'text-primary' : 'text-slate-900'}`}>{r.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">You Send</label>
                    <div className="relative flex items-center bg-slate-50 rounded-3xl border-2 border-transparent focus-within:border-primary focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 transition-all">
                       <input 
                         type="number" 
                         value={amount}
                         onChange={(e) => setAmount(e.target.value)}
                         className="flex-1 bg-transparent border-none h-18 px-8 text-3xl font-black text-slate-900 focus:ring-0"
                       />
                       <div className="flex items-center gap-3 px-8 border-l border-slate-200 h-10">
                          <span className="font-black text-slate-900">USD</span>
                          <span className="material-symbols-outlined text-slate-400">expand_more</span>
                       </div>
                    </div>
                 </div>
                 
                 <div className="flex justify-center -my-4 relative z-10">
                    <div className="bg-white border-2 border-slate-100 rounded-full px-5 py-2 flex items-center gap-2 shadow-lg">
                       <span className="material-symbols-outlined text-primary font-bold">swap_vert</span>
                       <span className="text-xs font-black text-slate-900 tracking-tight">1.00 USD = 0.92 EUR</span>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Recipient Gets</label>
                    <div className="relative flex items-center bg-slate-100 rounded-3xl border-2 border-transparent">
                       <input 
                         readOnly 
                         value={(parseFloat(amount || '0') * 0.92).toFixed(2)}
                         className="flex-1 bg-transparent border-none h-18 px-8 text-3xl font-black text-slate-400 focus:ring-0"
                       />
                       <div className="flex items-center gap-3 px-8 border-l border-slate-200 h-10">
                          <span className="font-black text-slate-900">EUR</span>
                          <span className="material-symbols-outlined text-slate-400">expand_more</span>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="bg-blue-50/50 p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between text-sm">
                   <span className="text-slate-500 font-medium">Exchange Rate</span>
                   <span className="font-bold text-slate-900">Mid-market (Real-time)</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                   <span className="text-slate-500 font-medium">Service Fee</span>
                   <span className="font-bold text-slate-900">$4.50 USD</span>
                </div>
              </div>

              <button
                onClick={handleContinue}
                disabled={!recipient || !amount}
                className="w-full h-18 bg-primary hover:bg-blue-600 disabled:opacity-50 text-white font-black text-xl rounded-2xl shadow-xl shadow-blue-500/30 transition-all flex items-center justify-center gap-3"
              >
                Continue to Review
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8 text-center py-12 animate-in zoom-in-95 duration-500">
          <div className="relative inline-block">
             <div className="size-32 rounded-[40px] bg-blue-50 flex items-center justify-center text-primary shadow-inner">
                <span className="material-symbols-outlined text-6xl">verified_user</span>
             </div>
             <div className="absolute -top-2 -right-2 size-10 rounded-full bg-amber-500 border-4 border-white flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-xl font-bold">priority_high</span>
             </div>
          </div>
          <div className="space-y-4 max-w-sm mx-auto">
             <h2 className="text-4xl font-black text-slate-900 tracking-tight">Identity Check</h2>
             <p className="text-slate-500 text-lg leading-relaxed font-medium">
               Transfers above <strong>$1,000</strong> require full verification. It only takes 2 minutes and unlocks higher limits.
             </p>
          </div>
          <div className="flex flex-col gap-4 max-w-sm mx-auto pt-6">
            <button
              onClick={handleContinue}
              className="w-full h-16 bg-primary text-white font-black text-lg rounded-2xl shadow-xl shadow-blue-500/20"
            >
              Verify My Identity
            </button>
            <button
              onClick={() => setStep(1)}
              className="h-14 text-slate-500 font-bold hover:text-slate-900 transition-colors"
            >
              Decrease transfer amount
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
          <div className="space-y-2">
            <button onClick={() => setStep(1)} className="flex items-center gap-1 text-slate-500 font-bold hover:text-primary transition-colors mb-4 group">
              <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span> Back
            </button>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Review transfer</h1>
            <p className="text-slate-500 text-lg font-medium">Final check before your money leaves.</p>
          </div>

          <div className="bg-white rounded-[40px] border border-slate-100 shadow-2xl overflow-hidden">
            <div className="p-8 sm:p-10 space-y-8">
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-center py-4 border-b border-slate-50">
                  <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Recipient</span>
                  <div className="flex items-center gap-3">
                    <img src={`https://picsum.photos/seed/${recipient}/40/40`} className="size-8 rounded-full" />
                    <span className="text-lg font-black text-slate-900">{recipientOptions.find(r => r.id === recipient)?.name}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Sending</span>
                    <p className="text-xl font-black text-slate-900">${amount} USD</p>
                  </div>
                  <div className="space-y-1 text-right">
                    <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Fee</span>
                    <p className="text-xl font-black text-slate-900">$4.50 USD</p>
                  </div>
                </div>

                <div className="p-8 bg-blue-600 rounded-3xl text-white space-y-4 shadow-xl shadow-blue-500/20">
                   <div className="flex justify-between items-center opacity-80">
                      <span className="text-xs font-bold uppercase tracking-widest">Total Payable</span>
                      <span className="text-xs font-bold uppercase tracking-widest">Mid-market Rate</span>
                   </div>
                   <div className="flex justify-between items-end">
                      <h3 className="text-3xl font-black">${(parseFloat(amount) + 4.50).toFixed(2)}</h3>
                      <p className="text-sm font-bold">1 USD = 0.92 EUR</p>
                   </div>
                   <div className="pt-4 border-t border-white/20 flex justify-between items-center">
                      <span className="text-xs font-bold uppercase tracking-widest">Recipient Receives</span>
                      <span className="text-3xl font-black">€{(parseFloat(amount) * 0.92).toFixed(2)}</span>
                   </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-b from-white to-slate-50 flex items-center justify-center gap-3 border-t border-slate-100">
               <span className="material-symbols-outlined text-primary font-bold">verified</span>
               <p className="text-primary font-black text-xs uppercase tracking-widest">Guaranteed Exchange Rate for 24 hours</p>
            </div>
          </div>

          <button
            onClick={handleContinue}
            className="w-full h-20 bg-primary hover:bg-blue-600 text-white font-black text-2xl rounded-3xl shadow-2xl shadow-blue-500/30 transition-all flex items-center justify-center gap-4"
          >
            Confirm & Send Money
            <span className="material-symbols-outlined text-3xl">send</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default SendMoney;
