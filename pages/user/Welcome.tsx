
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-display selection:bg-primary selection:text-white">
      {/* Header */}
      <header className="w-full border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="text-[#137fec] flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl font-bold">currency_exchange</span>
              </div>
              <h2 className="text-slate-900 text-lg font-bold tracking-tight">FinTransfer</h2>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-slate-900 font-bold text-sm hover:text-[#137fec] transition-colors">
                Log In
              </Link>
              <Link to="/signup" className="px-5 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow flex items-center justify-center relative py-12 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl w-full grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-8 text-center lg:text-left">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-[#137fec] w-fit mx-auto lg:mx-0">
                <span className="material-symbols-outlined text-sm">verified_user</span>
                <span className="text-xs font-bold uppercase tracking-wider">Trusted by 2M+ users</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
                Send money across borders. <span className="text-[#137fec]">Securely.</span> Transparently.
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Fast international transfers with real-time exchange rates and full compliance. Select an entry point below to explore the ecosystem.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <button 
                onClick={() => navigate('/signup')}
                className="flex flex-col items-center gap-3 p-6 bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-3xl hover:border-primary hover:shadow-xl transition-all group"
              >
                <div className="size-12 rounded-2xl bg-blue-50 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <div className="text-center">
                  <p className="font-bold text-slate-900">End User</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">B2C Portal</p>
                </div>
              </button>
              
              <button 
                onClick={() => navigate('/admin/login')}
                className="flex flex-col items-center gap-3 p-6 bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-3xl hover:border-slate-800 hover:shadow-xl transition-all group"
              >
                <div className="size-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <span className="material-symbols-outlined">admin_panel_settings</span>
                </div>
                <div className="text-center">
                  <p className="font-bold text-slate-900">Admin</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Compliance</p>
                </div>
              </button>

              <button 
                onClick={() => navigate('/admin/login')}
                className="flex flex-col items-center gap-3 p-6 bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-3xl hover:border-blue-600 hover:shadow-xl transition-all group"
              >
                <div className="size-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center">
                  <span className="material-symbols-outlined">hub</span>
                </div>
                <div className="text-center">
                  <p className="font-bold text-slate-900">Super Admin</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Ecosystem</p>
                </div>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 w-full">
            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
              <div className="h-48 w-full relative bg-slate-100 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=800" 
                  className="w-full h-full object-cover" 
                  alt="FinTransfer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                   <p className="text-white font-bold text-xl uppercase tracking-widest">Secure Entry</p>
                   <p className="text-white/80 text-sm">Join the global movement</p>
                </div>
              </div>
              <div className="p-10 flex flex-col gap-4">
                <button 
                  onClick={() => navigate('/signup')}
                  className="w-full h-16 bg-[#137fec] hover:bg-[#116ed1] text-white rounded-2xl font-black shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-3"
                >
                  <span className="material-symbols-outlined">rocket_launch</span>
                  Get Started Now
                </button>
                <p className="text-center text-[10px] text-slate-400 mt-4 leading-relaxed uppercase font-bold tracking-[0.2em]">
                  Fully Compliant & Regulated Worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full py-8 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm font-medium">
          <p>© 2024 FinTransfer Pro. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors">API Status</a>
            <a href="#" className="hover:text-primary transition-colors">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Welcome;
