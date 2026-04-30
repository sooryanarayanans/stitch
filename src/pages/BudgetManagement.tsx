import React from 'react';
import { Layout } from '../components/Layout';

export const BudgetManagement: React.FC = () => {
  return (
    <Layout>
      <header className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white/40 dark:border-slate-800/40 shadow-sm docked full-width top-0 sticky z-40">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary/20">
              <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpx536YIcDRSrh6inouvJiDw1-Wh97oqBnMfvNGKl-6NM-kiScmqX45DTv2JC8FxW2oT8doZfeGHjuV6k9WGP6DwpPBV5uFQHTHJrL0ATe56gaPjgl9zpOczQTCDrZp4cU9gIIi0NqlxGoizM8pqasiq7r1YqbzO63Tv8IBBvbJaf6diue8TYzPPhKNwMRPpGlHuoWxCAVsR2HC83m6Iuvqhja7p0dhV56abLQPsPpgDhKtAI1HfDasoMNTLXYywpESW63auSJRmmx"/>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-blue-700 dark:text-blue-400 font-manrope">TrackerSpend</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-slate-500 dark:text-slate-400 hover:opacity-80 transition-opacity active:scale-95 transition-transform">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 pb-32 space-y-stack-lg">
        <section className="flex items-center justify-between">
          <div className="flex items-center gap-stack-md glass-panel px-4 py-2 rounded-full shadow-sm">
            <button className="w-8 h-8 flex items-center justify-center text-primary hover:bg-primary/5 rounded-full transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <span className="font-label-bold text-body-large px-4 text-primary">October 2023</span>
            <button className="w-8 h-8 flex items-center justify-center text-primary hover:bg-primary/5 rounded-full transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
          <button className="hidden md:flex items-center gap-2 bg-gradient-to-r from-secondary to-secondary-container text-white px-6 py-3 rounded-xl font-label-bold shadow-lg hover:shadow-secondary/20 transition-all active:scale-95">
            <span className="material-symbols-outlined">add</span>
            Set New Budget
          </button>
        </section>

        <section className="glass-panel p-container-margin rounded-[24px] shadow-[0_8px_32px_0_rgba(0,88,188,0.06)] overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[120px]">account_balance_wallet</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg relative z-10">
            <div className="space-y-stack-sm">
              <p className="font-label-bold text-slate-500 uppercase tracking-widest text-[10px]">Total Budget</p>
              <h2 className="font-balance-display text-balance-display text-primary">$4,500.00</h2>
              <div className="flex items-center gap-2 text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px]">trending_up</span>
                <span className="text-body-medium">8% more than last month</span>
              </div>
            </div>
            <div className="space-y-stack-sm md:text-right">
              <p className="font-label-bold text-slate-500 uppercase tracking-widest text-[10px]">Total Spent</p>
              <h2 className="font-headline-title text-headline-title text-on-surface">$3,105.00</h2>
              <p className="text-body-medium text-on-surface-variant font-medium">Remaining: <span className="text-secondary">$1,395.00</span></p>
            </div>
          </div>
          <div className="mt-stack-lg space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter text-slate-400">
              <span>Usage Efficiency</span>
              <span>69% Spent</span>
            </div>
            <div className="h-4 w-full bg-surface-container rounded-full overflow-hidden flex">
              <div className="h-full bg-emerald-500 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.4)] transition-all duration-700" style={{ width: '69%' }}></div>
            </div>
            <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">check_circle</span>
              You're well within your limit for this period.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          <div className="glass-panel p-stack-md rounded-[20px] transition-transform hover:-translate-y-1">
            <div className="flex items-start justify-between mb-stack-md">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">
                <span className="material-symbols-outlined">shopping_cart</span>
              </div>
              <div className="text-right">
                <p className="font-label-bold text-slate-500 text-[10px] uppercase">Shopping</p>
                <p className="font-headline-title text-lg text-on-surface">$850 / $1,200</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: '70.8%' }}></div>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-400">70.8% used</span>
                <span className="font-bold text-secondary">$350 remaining</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-stack-md rounded-[20px] transition-transform hover:-translate-y-1">
            <div className="flex items-start justify-between mb-stack-md">
              <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl text-orange-600">
                <span className="material-symbols-outlined">restaurant</span>
              </div>
              <div className="text-right">
                <p className="font-label-bold text-slate-500 text-[10px] uppercase">Food &amp; Dining</p>
                <p className="font-headline-title text-lg text-on-surface">$760 / $800</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: '95%' }}></div>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-amber-600 font-bold">95% used</span>
                <span className="font-bold text-amber-600">$40 remaining</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-stack-md rounded-[20px] transition-transform hover:-translate-y-1">
            <div className="flex items-start justify-between mb-stack-md">
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600">
                <span className="material-symbols-outlined">directions_car</span>
              </div>
              <div className="text-right">
                <p className="font-label-bold text-slate-500 text-[10px] uppercase">Transport</p>
                <p className="font-headline-title text-lg text-on-surface">$450 / $500</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: '90%' }}></div>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-amber-600 font-bold">90% used</span>
                <span className="font-bold text-amber-600">$50 remaining</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-stack-md rounded-[20px] transition-transform hover:-translate-y-1">
            <div className="flex items-start justify-between mb-stack-md">
              <div className="p-3 bg-rose-50 dark:bg-rose-900/20 rounded-xl text-rose-600">
                <span className="material-symbols-outlined">movie</span>
              </div>
              <div className="text-right">
                <p className="font-label-bold text-slate-500 text-[10px] uppercase">Entertainment</p>
                <p className="font-headline-title text-lg text-on-surface">$320 / $300</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-rose-600" style={{ width: '100%' }}></div>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-rose-600 font-bold">Over Budget</span>
                <span className="font-bold text-rose-600">-$20 deficit</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-stack-md rounded-[20px] transition-transform hover:-translate-y-1">
            <div className="flex items-start justify-between mb-stack-md">
              <div className="p-3 bg-cyan-50 dark:bg-cyan-900/20 rounded-xl text-cyan-600">
                <span className="material-symbols-outlined">home</span>
              </div>
              <div className="text-right">
                <p className="font-label-bold text-slate-500 text-[10px] uppercase">Housing</p>
                <p className="font-headline-title text-lg text-on-surface">$1,200 / $1,200</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-secondary" style={{ width: '100%' }}></div>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-400">100% used</span>
                <span className="font-bold text-slate-500">$0 remaining</span>
              </div>
            </div>
          </div>

          <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 p-stack-md rounded-[20px] flex flex-col items-center justify-center gap-stack-sm group hover:border-secondary transition-colors cursor-pointer">
            <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-slate-400 group-hover:text-secondary group-hover:bg-secondary/10 transition-all">
              <span className="material-symbols-outlined">add_circle</span>
            </div>
            <p className="font-label-bold text-slate-500 group-hover:text-secondary transition-colors">Add Category</p>
          </div>
        </section>
      </main>

      <button className="fixed bottom-24 right-6 md:hidden w-14 h-14 bg-gradient-to-br from-secondary to-secondary-container text-white rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-transform z-50">
        <span className="material-symbols-outlined text-[32px]">add</span>
      </button>
    </Layout>
  );
};
