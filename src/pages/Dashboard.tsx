import React from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';

export const Dashboard: React.FC = () => {
  return (
    <Layout>
      <TopAppBar />
      <main className="px-container-margin pt-stack-md space-y-stack-lg">
        {/* Hero Section */}
        <section className="premium-gradient rounded-[32px] p-8 text-on-primary shadow-[0_20px_40px_rgba(0,88,188,0.15)] relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <p className="font-label-bold text-label-bold opacity-80 uppercase tracking-widest mb-2">Total Balance</p>
            <h1 className="font-balance-display text-balance-display text-white mb-8">$124,592.00</h1>
            <div className="grid grid-cols-2 gap-gutter pt-6 border-t border-white/20">
              <div className="space-y-1">
                <div className="flex items-center gap-2 opacity-80">
                  <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                  <span className="font-label-bold text-[10px] uppercase">Income</span>
                </div>
                <p className="font-headline-title text-[20px] text-white">+$8,420</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 opacity-80">
                  <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
                  <span className="font-label-bold text-[10px] uppercase">Expense</span>
                </div>
                <p className="font-headline-title text-[20px] text-white">-$3,150</p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-4 gap-4">
          <div className="flex flex-col items-center gap-2">
            <button className="w-14 h-14 glass-surface rounded-2xl flex items-center justify-center text-secondary shadow-sm active:scale-90 transition-transform">
              <span className="material-symbols-outlined">add_card</span>
            </button>
            <span className="text-[11px] font-semibold text-on-surface-variant text-center">Add Expense</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button className="w-14 h-14 glass-surface rounded-2xl flex items-center justify-center text-secondary shadow-sm active:scale-90 transition-transform">
              <span className="material-symbols-outlined">account_balance</span>
            </button>
            <span className="text-[11px] font-semibold text-on-surface-variant text-center">Add Income</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button className="w-14 h-14 glass-surface rounded-2xl flex items-center justify-center text-secondary shadow-sm active:scale-90 transition-transform">
              <span className="material-symbols-outlined">swap_horiz</span>
            </button>
            <span className="text-[11px] font-semibold text-on-surface-variant text-center">Transfer</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button className="w-14 h-14 glass-surface rounded-2xl flex items-center justify-center text-secondary shadow-sm active:scale-90 transition-transform">
              <span className="material-symbols-outlined">handshake</span>
            </button>
            <span className="text-[11px] font-semibold text-on-surface-variant text-center">Lend/Borrow</span>
          </div>
        </section>

        {/* Recent Transactions */}
        <section className="space-y-4">
          <div className="flex justify-between items-end">
            <h2 className="font-headline-title text-[20px] text-on-surface">Recent Activity</h2>
            <button className="text-secondary font-label-bold text-sm">See All</button>
          </div>
          <div className="space-y-3">
            <div className="glass-surface p-4 rounded-3xl flex items-center justify-between shadow-sm border-white/40">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">shopping_bag</span>
                </div>
                <div>
                  <p className="font-body-large text-on-surface">Apple Store</p>
                  <p className="text-label-bold text-on-surface-variant opacity-60">24 Oct 2023</p>
                </div>
              </div>
              <p className="font-headline-title text-[18px] text-error">-$1,299.00</p>
            </div>

            <div className="glass-surface p-4 rounded-3xl flex items-center justify-between shadow-sm border-white/40">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-tertiary-fixed-dim/20 rounded-2xl flex items-center justify-center text-tertiary">
                  <span className="material-symbols-outlined">restaurant</span>
                </div>
                <div>
                  <p className="font-body-large text-on-surface">Le Bernardin</p>
                  <p className="text-label-bold text-on-surface-variant opacity-60">23 Oct 2023</p>
                </div>
              </div>
              <p className="font-headline-title text-[18px] text-error">-$450.00</p>
            </div>

            <div className="glass-surface p-4 rounded-3xl flex items-center justify-between shadow-sm border-white/40">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <div>
                  <p className="font-body-large text-on-surface">Salary Deposit</p>
                  <p className="text-label-bold text-on-surface-variant opacity-60">22 Oct 2023</p>
                </div>
              </div>
              <p className="font-headline-title text-[18px] text-primary">+$6,800.00</p>
            </div>

            <div className="glass-surface p-4 rounded-3xl flex items-center justify-between shadow-sm border-white/40">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">flight</span>
                </div>
                <div>
                  <p className="font-body-large text-on-surface">Emirates Airlines</p>
                  <p className="text-label-bold text-on-surface-variant opacity-60">20 Oct 2023</p>
                </div>
              </div>
              <p className="font-headline-title text-[18px] text-error">-$2,100.00</p>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};
