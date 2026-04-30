import React from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';

export const FriendDetail: React.FC = () => {
  return (
    <Layout>
      <TopAppBar title="Wealth" showBack={true} />

      <main className="px-container-margin space-y-stack-lg pt-stack-md">
        <section className="relative rounded-[32px] p-8 overflow-hidden shadow-xl" style={{ background: 'linear-gradient(135deg, #0058BC 0%, #00418F 100%)' }}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full border-4 border-white/30 p-1 mb-4 shadow-2xl">
              <img alt="Friend Avatar" className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMIauJeE1DsUB-6HQuG7FNtrrllQUt9qciGOUtXFhe01pUXQ5dGDTDCeRRraDBCqH7EYYY8e_28gw_IAPMek66sLdfOB0Lpl6arzh1zJvTcRnC1ibvn3nbJJVpyPDX5Dvv4PvRycvY-qvNVUUUw_5C4vDnSozfXLA4yZf8TFO0zfAgR6l5sRbtd0-cOjR1_1K83jqCwaAGUUhS3Hu9BVtI5W3EWIb6SDBvh_ltTRzJ0WAbRynDJqBBOkPqEca6nCUQ2EDUAVj0NKNU" />
            </div>
            <h2 className="font-headline-title text-white text-2xl mb-1">Sarah Jenkins</h2>
            <p className="text-white/70 font-label-bold uppercase tracking-wider mb-6">Owes You</p>
            <div className="font-balance-display text-white drop-shadow-md">
              <span className="text-3xl align-top mt-2 inline-block">$</span>
              <span className="text-6xl text-[#4ADE80]">1,450</span>
              <span className="text-3xl align-top mt-2 inline-block">.00</span>
            </div>
          </div>
        </section>

        <nav className="flex border-b border-surface-container-highest relative">
          <button className="flex-1 py-4 font-label-bold text-primary relative">
            Summary
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full"></div>
          </button>
          <button className="flex-1 py-4 font-label-bold text-slate-400">
            History
          </button>
        </nav>

        <section className="grid grid-cols-2 gap-4">
          <div className="glass-card col-span-2 p-6 rounded-[24px] flex items-center justify-between shadow-sm">
            <div>
              <p className="text-on-surface-variant font-label-bold mb-1">Net Balance</p>
              <p className="font-headline-title text-primary">+$1,450.00</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined icon-fill">account_balance_wallet</span>
            </div>
          </div>
          <div className="glass-card p-5 rounded-[24px] shadow-sm">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-green-600 mb-4">
              <span className="material-symbols-outlined text-lg">arrow_downward</span>
            </div>
            <p className="text-on-surface-variant font-label-bold text-[10px] uppercase mb-1">Total Lent</p>
            <p className="font-bold text-lg text-on-surface">$2,100.00</p>
          </div>
          <div className="glass-card p-5 rounded-[24px] shadow-sm">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center text-red-600 mb-4">
              <span className="material-symbols-outlined text-lg">arrow_upward</span>
            </div>
            <p className="text-on-surface-variant font-label-bold text-[10px] uppercase mb-1">Borrowed</p>
            <p className="font-bold text-lg text-on-surface">$650.00</p>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-headline-title text-xl">Recent Activity</h3>
            <button className="text-primary font-label-bold text-sm">View All</button>
          </div>
          <div className="space-y-3">
            <div className="glass-card p-4 rounded-[20px] flex items-center gap-4 group hover:bg-white/90 transition-all">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">restaurant</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-on-surface">Dinner at Nobu</h4>
                <p className="text-on-surface-variant text-xs">Oct 24, 2023 • Split equally</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">+$124.50</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Lent</p>
              </div>
            </div>

            <div className="glass-card p-4 rounded-[20px] flex items-center gap-4 group hover:bg-white/90 transition-all">
              <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">flight</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-on-surface">Flight Tickets</h4>
                <p className="text-on-surface-variant text-xs">Oct 18, 2023 • You paid</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">+$850.00</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Lent</p>
              </div>
            </div>

            <div className="glass-card p-4 rounded-[20px] flex items-center gap-4 group hover:bg-white/90 transition-all">
              <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">shopping_bag</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-on-surface">Grocery Shopping</h4>
                <p className="text-on-surface-variant text-xs">Oct 12, 2023 • Sarah paid</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-red-500">-$42.00</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Debt</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-32 left-0 right-0 px-container-margin z-40 max-w-md mx-auto">
        <button className="w-full py-5 bg-[#4ADE80] text-white font-bold rounded-[20px] shadow-lg shadow-green-500/20 active:scale-95 transition-transform flex items-center justify-center gap-2">
          <span className="material-symbols-outlined icon-fill">check_circle</span>
          Settle Up Full Amount
        </button>
      </div>
    </Layout>
  );
};
