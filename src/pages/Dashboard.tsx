import React from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  return (
    <Layout showFab={true}>
      <TopAppBar />
      <main className="p-margin-page space-y-stack-lg max-w-2xl mx-auto pb-[100px]">
        {/* Balance Card */}
        <section className="rounded-[24px] bg-gradient-to-br from-primary to-primary-container p-6 text-on-primary shadow-[0_8px_24px_rgba(26,86,219,0.25)] relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
          <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white opacity-10 rounded-full blur-xl"></div>
          <div className="relative z-10">
            <p className="font-label-sm text-label-sm text-primary-fixed mb-1">Total Balance</p>
            <h2 className="font-display-amount text-display-amount mb-6">$24,562.00</h2>
            <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
                </div>
                <div>
                  <p className="font-label-sm text-label-sm text-primary-fixed">Income</p>
                  <p className="font-label-bold text-label-bold">+$4,200</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                </div>
                <div>
                  <p className="font-label-sm text-label-sm text-primary-fixed">Expense</p>
                  <p className="font-label-bold text-label-bold">-$1,840</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-4 gap-2">
          <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-surface-card shadow-[0_4px_12px_rgba(0,0,0,0.03)] active:scale-95 transition-transform">
            <div className="w-12 h-12 rounded-full bg-expense-red/10 text-expense-red flex items-center justify-center">
              <span className="material-symbols-outlined">receipt_long</span>
            </div>
            <span className="font-label-sm text-label-sm text-text-secondary text-center leading-tight">Add<br />Expense</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-surface-card shadow-[0_4px_12px_rgba(0,0,0,0.03)] active:scale-95 transition-transform">
            <div className="w-12 h-12 rounded-full bg-income-green/10 text-income-green flex items-center justify-center">
              <span className="material-symbols-outlined">payments</span>
            </div>
            <span className="font-label-sm text-label-sm text-text-secondary text-center leading-tight">Add<br />Income</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-surface-card shadow-[0_4px_12px_rgba(0,0,0,0.03)] active:scale-95 transition-transform">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined">swap_horiz</span>
            </div>
            <span className="font-label-sm text-label-sm text-text-secondary text-center leading-tight">Transfer</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-surface-card shadow-[0_4px_12px_rgba(0,0,0,0.03)] active:scale-95 transition-transform">
            <div className="w-12 h-12 rounded-full bg-lend-purple/10 text-lend-purple flex items-center justify-center">
              <span className="material-symbols-outlined">handshake</span>
            </div>
            <span className="font-label-sm text-label-sm text-text-secondary text-center leading-tight">Lend /<br />Borrow</span>
          </button>
        </section>

        {/* Accounts */}
        <section>
          <div className="flex items-center justify-between mb-stack-sm">
            <h3 className="font-headline-md text-headline-md">My Accounts</h3>
            <Link to="/accounts" className="font-label-bold text-label-bold text-primary">See All</Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar">
            <div className="min-w-[160px] snap-start rounded-[20px] bg-gradient-to-br from-emerald-500 to-income-green p-4 text-white shadow-[0_4px_12px_rgba(5,150,105,0.2)]">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[16px]">account_balance_wallet</span>
              </div>
              <p className="font-label-sm text-label-sm opacity-90 mb-1">Cash</p>
              <p className="font-headline-md text-headline-md">$1,250.00</p>
            </div>
            <div className="min-w-[160px] snap-start rounded-[20px] bg-gradient-to-br from-blue-500 to-primary p-4 text-white shadow-[0_4px_12px_rgba(0,63,177,0.2)]">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[16px]">account_balance</span>
              </div>
              <p className="font-label-sm text-label-sm opacity-90 mb-1">Bank</p>
              <p className="font-headline-md text-headline-md">$23,312.00</p>
            </div>
            <div className="min-w-[48px] snap-start rounded-[20px] border-2 border-dashed border-outline-variant flex items-center justify-center text-text-secondary cursor-pointer hover:bg-surface-container-low transition-colors">
              <span className="material-symbols-outlined">add</span>
            </div>
          </div>
        </section>

        {/* Recent Transactions */}
        <section>
          <div className="flex items-center justify-between mb-stack-sm">
            <h3 className="font-headline-md text-headline-md">Recent Transactions</h3>
            <Link to="/transactions" className="font-label-bold text-label-bold text-primary">See All</Link>
          </div>
          <div className="bg-surface-card rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] divide-y divide-surface-container overflow-hidden">
            <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface-container-low active:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-expense-red/10 text-expense-red flex items-center justify-center">
                  <span className="material-symbols-outlined" data-icon="restaurant">restaurant</span>
                </div>
                <div>
                  <p className="font-label-bold text-label-bold">Lunch at Cafe</p>
                  <p className="font-label-sm text-label-sm text-text-secondary">Today, 1:30 PM</p>
                </div>
              </div>
              <p className="font-label-bold text-label-bold text-expense-red">-$24.50</p>
            </div>

            <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface-container-low active:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-income-green/10 text-income-green flex items-center justify-center">
                  <span className="material-symbols-outlined" data-icon="work">work</span>
                </div>
                <div>
                  <p className="font-label-bold text-label-bold">Salary Deposit</p>
                  <p className="font-label-sm text-label-sm text-text-secondary">Yesterday, 9:00 AM</p>
                </div>
              </div>
              <p className="font-label-bold text-label-bold text-income-green">+$4,200.00</p>
            </div>

            <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface-container-low active:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
                  <span className="material-symbols-outlined" data-icon="directions_car">directions_car</span>
                </div>
                <div>
                  <p className="font-label-bold text-label-bold">Uber Ride</p>
                  <p className="font-label-sm text-label-sm text-text-secondary">Oct 24, 6:15 PM</p>
                </div>
              </div>
              <p className="font-label-bold text-label-bold text-expense-red">-$15.20</p>
            </div>

            <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface-container-low active:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-500 flex items-center justify-center">
                  <span className="material-symbols-outlined" data-icon="movie">movie</span>
                </div>
                <div>
                  <p className="font-label-bold text-label-bold">Netflix Subscription</p>
                  <p className="font-label-sm text-label-sm text-text-secondary">Oct 22, 8:00 AM</p>
                </div>
              </div>
              <p className="font-label-bold text-label-bold text-expense-red">-$12.99</p>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};