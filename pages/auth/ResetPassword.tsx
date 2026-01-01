
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ResetPassword: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
      <div className="w-full max-w-md">
        {!submitted ? (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-10 space-y-8">
            <div className="text-center space-y-4">
              <div className="size-16 bg-blue-50 rounded-full flex items-center justify-center text-primary mx-auto">
                <span className="material-symbols-outlined text-3xl">key</span>
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Reset Password</h1>
              <p className="text-slate-500 font-medium leading-relaxed">
                Enter your email address and we'll send you instructions to reset your password.
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <input type="email" className="w-full h-14 bg-slate-50 border border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100 outline-none" placeholder="alex@example.com" />
              </div>
              <button 
                onClick={() => setSubmitted(true)}
                className="w-full h-16 bg-primary text-white font-black text-lg rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-600 transition-all"
              >
                Send Instructions
              </button>
            </div>

            <div className="text-center">
              <Link to="/login" className="text-sm font-bold text-slate-400 hover:text-primary transition-colors">Back to Login</Link>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-10 text-center space-y-8 animate-in zoom-in-95">
             <div className="size-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto">
                <span className="material-symbols-outlined text-4xl">mark_email_read</span>
             </div>
             <div className="space-y-4">
               <h1 className="text-3xl font-black text-slate-900 tracking-tight">Check your inbox</h1>
               <p className="text-slate-500 font-medium leading-relaxed">
                 We've sent password reset instructions to your email address. Please check your spam folder if you don't see it.
               </p>
             </div>
             <Link 
               to="/login" 
               className="block w-full h-16 bg-slate-900 text-white font-black text-lg rounded-2xl flex items-center justify-center"
             >
               Return to Login
             </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
