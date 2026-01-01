
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import KYCProfileCard from '../../components/KYCProfileCard';
import { UserRole, KYCStatus } from '../../types';

const TransactionReview: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock user for the sender
  const mockSender = {
    id: 'user-123',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    role: UserRole.USER,
    kycStatus: KYCStatus.FULL,
    balance: 4250.00,
    country: 'GB'
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="space-y-4">
          <button onClick={() => navigate('/admin')} className="flex items-center gap-2 text-slate-500 font-bold hover:text-primary transition-all">
             <span className="material-symbols-outlined">arrow_back</span> Back to Dashboard
          </button>
          <div className="flex items-center gap-4">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Review Transaction #TX-{id || '8842'}</h1>
            <span className="px-4 py-1.5 bg-amber-50 text-amber-600 border border-amber-100 rounded-full text-xs font-black uppercase tracking-widest">Under Review</span>
          </div>
          <div className="flex items-center gap-6 text-slate-400 text-sm font-medium">
             <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px]">calendar_today</span> Oct 24, 2023</span>
             <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px]">public</span> USD → EUR Corridor</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
           <button className="px-6 py-2.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl font-bold hover:bg-rose-100 transition-all">Reject</button>
           <button className="px-6 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all">Hold</button>
           <button className="px-8 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all">Approve Transfer</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Use the new shared component for Sender Info */}
          <KYCProfileCard user={mockSender} showDetails={true} />

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-8">
            <h3 className="text-xl font-black text-slate-900 border-b border-slate-50 pb-4">Recipient Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex items-center gap-4">
                <img src="https://picsum.photos/seed/recipient/80/80" className="size-16 rounded-full" alt="Recipient" />
                <div>
                  <p className="text-lg font-bold text-slate-900">Maria Garcia</p>
                  <p className="text-sm text-slate-500">maria.g@bank.it</p>
                  <p className="text-xs font-bold text-primary mt-1">Italy (EUR)</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase">Amount Sent</span>
                  <span className="text-xl font-black text-slate-900">$1,000.00 USD</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase">Fee</span>
                  <span className="text-sm font-bold text-slate-600">$4.50 USD</span>
                </div>
                <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-xs font-bold text-primary uppercase">Recipient Gets</span>
                  <span className="text-2xl font-black text-primary">€920.00 EUR</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 rounded-3xl p-8 space-y-8 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">analytics</span>
              </div>
              <h4 className="font-bold text-white uppercase tracking-widest text-xs">Risk Indicators</h4>
            </div>
            
            <div className="space-y-6">
              {[
                { label: 'Velocity Check', status: 'Passed', color: 'emerald', icon: 'speed' },
                { label: 'Geofencing', status: 'Passed', color: 'emerald', icon: 'location_on' },
                { label: 'Sanctions Check', status: 'Cleared', color: 'emerald', icon: 'gavel' },
                { label: 'Transaction Intent', status: 'Family Support', color: 'blue', icon: 'info' },
              ].map(risk => (
                <div key={risk.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[20px] text-slate-500">{risk.icon}</span>
                    <span className="text-slate-400 text-sm font-medium">{risk.label}</span>
                  </div>
                  <span className={`text-[10px] font-black text-${risk.color}-500 uppercase tracking-widest`}>{risk.status}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-800">
               <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Internal Note</p>
                  <p className="text-xs text-slate-300 italic leading-relaxed">System-flagged for review due to amount threshold. First transfer to this recipient.</p>
               </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
            <h4 className="font-bold text-slate-900">Transfer Timeline</h4>
            <div className="space-y-6 relative">
              <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-100"></div>
              {[
                { label: 'Initiated', date: 'Oct 24, 10:15 AM', active: true },
                { label: 'Funds Received', date: 'Oct 24, 10:17 AM', active: true },
                { label: 'Review Started', date: 'Oct 24, 10:20 AM', active: true },
                { label: 'Compliance Approval', date: 'Pending', active: false },
              ].map((item, i) => (
                <div key={item.label} className="flex items-start gap-6 relative z-10">
                  <div className={`size-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm ${
                    item.active ? 'bg-primary text-white' : 'bg-slate-100 text-slate-300'
                  }`}>
                    <span className="material-symbols-outlined text-[14px]">{item.active ? 'check' : 'schedule'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-sm font-bold ${item.active ? 'text-slate-900' : 'text-slate-400'}`}>{item.label}</span>
                    <span className="text-[10px] text-slate-400">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionReview;
