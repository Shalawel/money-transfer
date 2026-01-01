
import React from 'react';
import { User, KYCStatus } from '../types';

interface KYCProfileCardProps {
  user: User;
  layout?: 'sidebar' | 'main';
  showDetails?: boolean;
}

const KYCProfileCard: React.FC<KYCProfileCardProps> = ({ user, layout = 'main', showDetails = false }) => {
  const statusConfig = {
    [KYCStatus.NONE]: { label: 'Unverified', color: 'bg-slate-100 text-slate-500', icon: 'block' },
    [KYCStatus.BASIC]: { label: 'Basic KYC', color: 'bg-blue-50 text-primary', icon: 'verified_user' },
    [KYCStatus.UNDER_REVIEW]: { label: 'Under Review', color: 'bg-amber-50 text-amber-600', icon: 'history' },
    [KYCStatus.FULL]: { label: 'Full Access', color: 'bg-emerald-50 text-emerald-600', icon: 'verified' },
  };

  const currentStatus = statusConfig[user.kycStatus] || statusConfig[KYCStatus.NONE];

  if (layout === 'sidebar') {
    return (
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <img 
              src={`https://picsum.photos/seed/${user.id}/120/120`} 
              className="size-20 rounded-full border-4 border-slate-50" 
              alt={user.name}
            />
            <div className={`absolute -bottom-1 -right-1 size-7 rounded-full border-2 border-white flex items-center justify-center ${currentStatus.color.split(' ')[0]} ${currentStatus.color.split(' ')[1]}`}>
              <span className="material-symbols-outlined text-sm">{currentStatus.icon}</span>
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900">{user.name}</h3>
          <p className="text-xs text-slate-400 font-medium">{user.email}</p>
        </div>

        <div className="pt-4 border-t border-slate-50 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">KYC Tier</span>
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${currentStatus.color}`}>
              {currentStatus.label}
            </span>
          </div>
          {user.kycStatus !== KYCStatus.FULL && (
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-slate-400">Completion</span>
                <span className="text-primary">65%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full w-[65%]"></div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img 
            src={`https://picsum.photos/seed/${user.id}/120/120`} 
            className="size-20 rounded-full border-4 border-slate-50" 
            alt={user.name}
          />
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-slate-900">{user.name}</h3>
            <div className="flex items-center gap-3">
              <p className="text-sm text-slate-500 font-medium">{user.email}</p>
              <span className="size-1 bg-slate-200 rounded-full"></span>
              <p className="text-sm text-slate-500 font-medium">UID: {user.id.toUpperCase()}</p>
            </div>
          </div>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl border ${currentStatus.color.replace('bg-', 'border-').replace('text-', 'border-opacity-20 ')} ${currentStatus.color}`}>
          <span className="material-symbols-outlined text-xl">{currentStatus.icon}</span>
          <span className="text-xs font-black uppercase tracking-widest">{currentStatus.label}</span>
        </div>
      </div>

      {showDetails && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-50">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nationality</label>
            <p className="text-base font-bold text-slate-900">{user.country === 'GB' ? 'United Kingdom' : 'United States'}</p>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Registered Date</label>
            <p className="text-base font-bold text-slate-900">Oct 12, 2023</p>
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Residential Address</label>
            <p className="text-sm font-medium text-slate-600 leading-relaxed">
              123 Financial District Blvd, London, EC1A 1BB, United Kingdom
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default KYCProfileCard;
