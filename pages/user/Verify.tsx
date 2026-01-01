
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Verify: React.FC = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);

    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    if (code.every(c => c !== '')) {
      navigate('/setup-2fa');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4 sm:p-6 font-display">
      <div className="w-full max-w-[480px]">
        <div className="bg-white rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 sm:p-12 flex flex-col items-center">
            <div className="mb-8 size-20 rounded-2xl bg-blue-50 flex items-center justify-center text-primary shadow-inner">
              <span className="material-symbols-outlined text-4xl font-bold">mail</span>
            </div>
            
            <h2 className="text-3xl font-black text-slate-900 mb-3 text-center tracking-tight">Verify your account</h2>
            <p className="text-slate-500 text-center mb-10 leading-relaxed font-medium">
              We’ve sent a 6-digit code to your registered mobile or email. Please enter it below.
            </p>

            <div className="w-full space-y-8">
              <div className="flex justify-between gap-2 sm:gap-3">
                {code.map((digit, i) => (
                  <input
                    key={i}
                    ref={el => inputs.current[i] = el}
                    type="text"
                    inputMode="numeric"
                    value={digit}
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    className="size-12 sm:size-14 text-center text-2xl font-black rounded-2xl border-2 border-slate-100 bg-slate-50 focus:border-primary focus:bg-white focus:ring-4 focus:ring-blue-100 transition-all outline-none"
                    placeholder="•"
                  />
                ))}
              </div>

              <button
                onClick={handleSubmit}
                disabled={code.some(c => c === '')}
                className="w-full h-16 bg-primary hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black text-lg rounded-2xl shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2 group"
              >
                Continue
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>

              <div className="text-center">
                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">
                  {timer > 0 ? (
                    <span className="text-slate-400">Resend code in {timer}s</span>
                  ) : (
                    <button onClick={() => setTimer(30)} className="text-primary hover:underline">Resend Verification Code</button>
                  )}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 p-6 flex items-center justify-center gap-3 border-t border-slate-100">
            <span className="material-symbols-outlined text-primary text-xl font-bold">verified_user</span>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Bank-Level Security Protocol</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Verify;
