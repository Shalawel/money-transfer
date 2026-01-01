
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Logout: React.FC<{ onConfirm: () => void }> = ({ onConfirm }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onConfirm();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-10 text-center space-y-10">
          <div className="size-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto animate-pulse">
            <span className="material-symbols-outlined text-4xl">logout</span>
          </div>
          
          <div className="space-y-3">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Are you sure?</h1>
            <p className="text-slate-500 font-medium">You will need to sign in again to access your dashboard and transfers.</p>
          </div>

          <div className="space-y-3">
             <button 
               onClick={handleLogout}
               className="w-full h-16 bg-rose-600 text-white font-black text-lg rounded-2xl shadow-lg shadow-rose-500/20 hover:bg-rose-700 transition-all"
             >
               Yes, Sign Me Out
             </button>
             <button 
               onClick={() => navigate(-1)}
               className="w-full h-14 bg-slate-50 text-slate-500 font-bold rounded-2xl hover:bg-slate-100 transition-all"
             >
               Stay Logged In
             </button>
          </div>
        </div>
        <p className="mt-8 text-center text-[10px] text-slate-400 uppercase font-black tracking-[0.2em]">FinTransfer Secure Session Management</p>
      </div>
    </div>
  );
};

export default Logout;
