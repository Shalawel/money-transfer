
import React from 'react';
import { User, KYCStatus } from '../../types';
import KYCProfileCard from '../../components/KYCProfileCard';

const ProfileSettings: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Profile & Settings</h1>
        <p className="text-slate-500 text-lg">Manage your identity, security, and preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Navigation / User Card - Using shared component in sidebar layout */}
        <div className="lg:col-span-1 space-y-6">
          <KYCProfileCard user={user} layout="sidebar" />
          
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 space-y-1">
            {[
              { label: 'Personal Details', icon: 'person' },
              { label: 'KYC Status', icon: 'badge' },
              { label: 'Security', icon: 'shield' },
              { label: 'Devices', icon: 'devices' },
              { label: 'Notifications', icon: 'notifications' }
            ].map((item, i) => (
              <button 
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                  i === 0 ? 'bg-blue-50 text-primary' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-2 space-y-6">
           {/* Section 1: Detailed Profile Info - Using shared component in main layout */}
           <KYCProfileCard user={user} layout="main" showDetails={true} />

           {/* Section 2: Account Actions */}
           <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-900">Communication</h3>
                <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-xl shadow-md">Update</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
                   <input type="email" value={user.email} className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 text-sm font-medium" readOnly />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                   <input type="text" value="+44 7911 123456" className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 text-sm font-medium" />
                </div>
              </div>
           </div>

           {/* Section 3: Verification Requirements */}
           {user.kycStatus !== KYCStatus.FULL && (
             <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-xl font-black text-slate-900">Required Documents</h3>
                  <div className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-amber-100">
                    Action Required
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl border border-dashed border-slate-200 flex items-center justify-between bg-slate-50/50">
                     <div className="flex items-center gap-3">
                        <div className="size-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
                          <span className="material-symbols-outlined text-xl">upload_file</span>
                        </div>
                        <div className="flex flex-col">
                           <span className="text-sm font-bold text-slate-900">Proof of Address</span>
                           <span className="text-[10px] text-slate-400 font-medium italic">Upload a utility bill or bank statement</span>
                        </div>
                     </div>
                     <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-sm">Upload</button>
                  </div>
                </div>
             </div>
           )}

           {/* Section 4: Security Features */}
           <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
              <h3 className="text-xl font-black text-slate-900">Security</h3>
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-between">
                 <div className="space-y-1">
                    <p className="text-emerald-900 font-bold text-base">Two-Factor Authentication</p>
                    <p className="text-emerald-700/80 text-xs font-medium">Protect your account with an extra verification step.</p>
                 </div>
                 <button className="px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 text-sm">Manage 2FA</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
