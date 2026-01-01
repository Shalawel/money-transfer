
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const UserSignup: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/verify'); // Move to EU-02 Verification
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      {/* Back to Home Button */}
      <div className="absolute top-8 left-8">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-500 font-bold hover:text-primary transition-all px-4 py-2 rounded-xl bg-gradient-to-b from-white to-slate-50 border border-slate-100 hover:shadow-sm"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Back to Home
        </button>
      </div>

      <Link to="/" className="mb-8 flex items-center gap-2">
        <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <span className="material-symbols-outlined">payments</span>
        </div>
        <span className="text-xl font-black text-slate-900 tracking-tighter">FinTransfer</span>
      </Link>

      <div className="w-full max-w-lg">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-10 space-y-10">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Create account</h1>
              <p className="text-slate-500 font-medium">Join our global finance ecosystem</p>
            </div>
            <div className="size-14 rounded-full bg-blue-50 flex items-center justify-center text-primary border-4 border-white shadow-sm font-bold">1/4</div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">First Name</label>
                  <input type="text" required className="w-full h-14 bg-slate-50 border border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100 outline-none" placeholder="Alex" />
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Last Name</label>
                  <input type="text" required className="w-full h-14 bg-slate-50 border border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100 outline-none" placeholder="Johnson" />
               </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <input type="email" required className="w-full h-14 bg-slate-50 border border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100 outline-none" placeholder="alex@example.com" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Create Password</label>
              <input type="password" required className="w-full h-14 bg-slate-50 border border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100 outline-none" placeholder="••••••••••••" />
              <p className="text-[10px] text-slate-400 font-medium px-1">Must be at least 8 characters with a number and symbol.</p>
            </div>

            <button 
              type="submit"
              className="w-full h-16 bg-primary text-white font-black text-lg rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-600 transition-all flex items-center justify-center gap-3"
            >
              Next Step
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>

          <p className="text-center text-sm font-bold text-slate-400">
            Already have an account? <Link to="/login" className="text-primary hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserSignup;
