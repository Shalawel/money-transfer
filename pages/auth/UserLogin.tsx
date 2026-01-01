
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const UserLogin: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-in fade-in zoom-in-95 duration-500 relative">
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

      <Link to="/" className="mb-8 flex items-center gap-2 group">
        <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
          <span className="material-symbols-outlined">payments</span>
        </div>
        <span className="text-xl font-black text-slate-900 tracking-tighter">FinTransfer</span>
      </Link>

      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-10 space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Welcome back</h1>
            <p className="text-slate-500 font-medium">Sign in to manage your transfers</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-14 bg-slate-50 border border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100 focus:border-primary transition-all outline-none"
                placeholder="alex@example.com"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
                <Link to="/reset-password" name="reset-password" className="text-primary text-xs font-bold hover:underline">Forgot?</Link>
              </div>
              <input 
                type="password" 
                required
                className="w-full h-14 bg-slate-50 border border-slate-200 rounded-2xl px-6 text-slate-900 font-bold focus:ring-4 focus:ring-blue-100 focus:border-primary transition-all outline-none"
                placeholder="••••••••••••"
              />
            </div>

            <button 
              type="submit"
              className="w-full h-16 bg-primary text-white font-black text-lg rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-600 transition-all flex items-center justify-center gap-3"
            >
              Sign In
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>

          <div className="relative py-2 flex items-center">
            <div className="flex-grow border-t border-slate-100"></div>
            <span className="mx-4 text-slate-300 text-[10px] font-bold uppercase tracking-widest">New to FinTransfer?</span>
            <div className="flex-grow border-t border-slate-100"></div>
          </div>

          <Link 
            to="/signup" 
            className="w-full h-12 flex items-center justify-center bg-gradient-to-b from-white to-slate-50 text-slate-500 hover:text-slate-900 font-bold rounded-2xl border border-slate-100 transition-all shadow-sm"
          >
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
