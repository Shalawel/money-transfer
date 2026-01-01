
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User } from '../../types';

const Dashboard: React.FC<{ user: User }> = ({ user }) => {
  const navigate = useNavigate();

  const transactions = [
    { id: '1', recipient: 'Maria Garcia', amount: -200.00, status: 'Completed', date: 'Oct 24, 2023', avatar: 'MG' },
    { id: '2', recipient: 'Uber Rides', amount: -15.40, status: 'Completed', date: 'Oct 24, 2023', icon: 'directions_car' },
    { id: '3', recipient: 'John Lee', amount: -1450.00, status: 'Pending', date: 'Oct 23, 2023', avatar: 'JL' },
  ];

  return (
    <div class="space-y-8 animate-in fade-in duration-500">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">Welcome back, Alex 👋</h2>
          <p class="text-slate-500 font-medium">Here's your financial overview for today.</p>
        </div>
        <div class="flex items-center gap-3 px-4 py-3 bg-gradient-to-b from-white to-slate-50 rounded-2xl shadow-sm border border-slate-100">
          <div class="flex flex-col">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">KYC Status</span>
            <span class="text-sm font-bold text-slate-900">Full Access</span>
          </div>
          <div class="size-9 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 border border-emerald-50">
            <span class="material-symbols-outlined text-xl">verified_user</span>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 space-y-6">
          {/* Balance Card */}
          <div class="relative overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/40 border border-slate-100 p-8 group">
            <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent opacity-50"></div>
            <div class="relative z-10 flex flex-col md:flex-row justify-between gap-8">
              <div class="space-y-4">
                <div class="flex items-center gap-2 text-slate-500 font-medium text-sm">
                  <span class="material-symbols-outlined text-lg">account_balance_wallet</span>
                  Available Balance
                </div>
                <div class="flex items-baseline gap-2">
                  <span class="text-5xl font-black text-slate-900 tracking-tight">${user.balance.toLocaleString()}</span>
                  <span class="text-xl font-bold text-slate-400">USD</span>
                </div>
                <div class="flex items-center gap-1.5 text-emerald-600 font-bold text-sm">
                  <span class="material-symbols-outlined text-lg">trending_up</span>
                  +$1,250.00 this month
                </div>
              </div>
              <div class="flex flex-col gap-3 min-w-[200px]">
                <button
                  onClick={() => navigate('/transfer')}
                  class="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-3"
                >
                  <span class="material-symbols-outlined">send</span>
                  Send Money
                </button>
                <button class="w-full h-12 bg-gradient-to-b from-white to-slate-100/50 hover:bg-slate-200 text-slate-900 font-bold rounded-xl border border-slate-200 transition-all shadow-sm">
                  Add Funds
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Add Recipient', icon: 'person_add', color: 'blue' },
              { label: 'View History', icon: 'receipt_long', color: 'purple', path: '/history' },
              { label: 'Currency', icon: 'currency_exchange', color: 'orange' },
              { label: 'Settings', icon: 'settings', color: 'slate', path: '/profile' },
            ].map((action) => (
              <Link
                key={action.label}
                to={action.path || '#'}
                class="bg-gradient-to-b from-white to-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center gap-3 hover:border-primary/50 transition-all group"
              >
                <div class={`size-12 rounded-full flex items-center justify-center bg-${action.color}-50 text-${action.color}-600 group-hover:bg-primary group-hover:text-white transition-all`}>
                  <span class="material-symbols-outlined">{action.icon}</span>
                </div>
                <span class="text-sm font-bold text-slate-900">{action.label}</span>
              </Link>
            ))}
          </div>

          {/* Recent Transactions */}
          <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div class="p-6 border-b border-slate-50 flex items-center justify-between">
              <h3 class="font-bold text-lg text-slate-900">Recent Transfers</h3>
              <Link to="/history" class="text-sm font-bold text-primary hover:underline">View All</Link>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left">
                <thead class="bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <tr>
                    <th class="px-6 py-4">Recipient</th>
                    <th class="px-6 py-4">Status</th>
                    <th class="px-6 py-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50">
                  {transactions.map((tx) => (
                    <tr key={tx.id} class="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                      <td class="px-6 py-5">
                        <div class="flex items-center gap-4">
                          <div class="size-10 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                             {tx.avatar || <span class="material-symbols-outlined">{tx.icon}</span>}
                          </div>
                          <div class="flex flex-col">
                            <span class="text-sm font-bold text-slate-900">{tx.recipient}</span>
                            <span class="text-xs text-slate-400">{tx.date}</span>
                          </div>
                        </div>
                      </td>
                      <td class="px-6 py-5">
                        <span class={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          tx.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                        }`}>
                          <span class={`size-1.5 rounded-full ${tx.status === 'Completed' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}></span>
                          {tx.status}
                        </span>
                      </td>
                      <td class="px-6 py-5 text-right font-black text-slate-900">
                        {tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar FX Rates */}
        <div class="space-y-6">
          <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6">
             <div class="flex items-center justify-between">
                <h3 class="font-bold text-slate-900">Market Rates</h3>
                <button class="text-primary hover:bg-blue-50 p-2 rounded-lg transition-all">
                  <span class="material-symbols-outlined text-[20px]">refresh</span>
                </button>
             </div>
             <div class="space-y-4">
                {[
                  { pair: 'USD / EUR', rate: '0.9241', trend: '+0.25%', color: 'emerald' },
                  { pair: 'USD / GBP', rate: '0.7902', trend: '-0.12%', color: 'rose' },
                  { pair: 'EUR / JPY', rate: '163.45', trend: '+0.05%', color: 'emerald' },
                ].map(item => (
                  <div key={item.pair} class="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-b from-white to-slate-50/50 hover:bg-white border border-slate-100 transition-all cursor-pointer shadow-sm shadow-slate-100/10">
                    <div class="flex flex-col">
                      <span class="text-xs font-bold text-slate-900">{item.pair}</span>
                      <span class="text-[10px] text-slate-400 uppercase tracking-tighter">Mid Market Rate</span>
                    </div>
                    <div class="text-right">
                      <p class="font-black text-slate-900">{item.rate}</p>
                      <p class={`text-[10px] font-bold text-${item.color}-600`}>{item.trend}</p>
                    </div>
                  </div>
                ))}
             </div>
             <button class="w-full py-4 text-sm font-bold text-primary bg-gradient-to-b from-white to-blue-50 hover:bg-blue-100 rounded-2xl transition-all border border-blue-100/50 shadow-sm">
                Set Rate Alert
             </button>
          </div>

          <div class="bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-500/20">
            <div class="absolute -bottom-10 -right-10 text-white/10">
              <span class="material-symbols-outlined text-[140px]">savings</span>
            </div>
            <div class="relative z-10 space-y-4">
              <h3 class="font-black text-xl leading-tight">Refer a friend, get $25.</h3>
              <p class="text-white/80 text-sm leading-relaxed">Refer your friends to MoneyTransfer and receive $25 for every successful transfer they make.</p>
              <button class="px-6 py-3 bg-gradient-to-b from-white to-slate-100 text-primary rounded-xl font-bold text-sm shadow-lg shadow-black/10">
                Get Invite Link
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
