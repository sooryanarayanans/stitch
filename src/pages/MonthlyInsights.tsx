import React from 'react';
import { Layout } from '../components/Layout';

export const MonthlyInsights: React.FC = () => {
  return (
    <Layout>
      <header className="fixed top-0 inset-x-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-stack-md">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary/20">
              <img alt="User Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhUKjwFEiqAzJ9TrP06d5qcgTxsnh48BBYlK1AvFir6nwGBxaZqhhKt2YsWfvepR7SW9K9GCIAZqRyvT7cNGuAGiboIryLHtKukUFRnF_n4LterEnU-vmRMYWg1yS76Idj51ujn_E4nttsjmy_peBHqHRed2skgpnTg9J_Rq8TqYgEZP6gsFzu-hx6uWjRb6HLYjElmjRX-2kt5Kds2EcvFV46DvR-G9cUOuaQ3fHwOa4239xD4AbnKnlcR_ZdzJg0RCX0l6tsUlP0"/>
            </div>
            <h1 className="font-manrope font-extrabold text-xl tracking-tight text-blue-700">TrackerSpend</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </div>
      </header>

      <main className="pt-24 px-container-margin max-w-7xl mx-auto">
        <section className="mb-stack-lg">
          <p className="text-slate-500 font-label-bold uppercase tracking-widest mb-1">Monthly Analytics</p>
          <div className="flex justify-between items-end">
            <h2 className="font-headline-title text-headline-title text-on-surface">September 2023</h2>
            <div className="flex gap-2">
              <button className="glass-card px-4 py-2 rounded-xl flex items-center gap-2 text-secondary font-label-bold">
                <span className="material-symbols-outlined text-sm">calendar_today</span>
                This Month
              </button>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-8 glass-card p-6 rounded-[24px] shadow-[0_8px_32px_0_rgba(0,88,188,0.04)]">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="font-headline-title text-xl text-on-surface mb-1">Spend Trend</h3>
                <p className="text-on-surface-variant text-body-medium">Daily transaction velocity</p>
              </div>
              <div className="text-right">
                <p className="font-balance-display text-2xl text-secondary">$4,280.50</p>
                <p className="text-body-medium text-error flex items-center justify-end gap-1">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  +12.4%
                </p>
              </div>
            </div>
            <div className="relative h-64 w-full">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 1000 200">
                <defs>
                  <linearGradient id="chartGradient2" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#0058bc" stopOpacity="0.2"></stop>
                    <stop offset="100%" stopColor="#0058bc" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                <line stroke="#e1e2eb" strokeDasharray="4" strokeWidth="1" x1="0" x2="1000" y1="50" y2="50"></line>
                <line stroke="#e1e2eb" strokeDasharray="4" strokeWidth="1" x1="0" x2="1000" y1="100" y2="100"></line>
                <line stroke="#e1e2eb" strokeDasharray="4" strokeWidth="1" x1="0" x2="1000" y1="150" y2="150"></line>
                <path d="M0,180 Q100,160 200,140 T400,120 T600,60 T800,100 T1000,40 L1000,200 L0,200 Z" fill="url(#chartGradient2)"></path>
                <path d="M0,180 Q100,160 200,140 T400,120 T600,60 T800,100 T1000,40" fill="none" stroke="#0058bc" strokeLinecap="round" strokeWidth="4"></path>
                <circle cx="600" cy="60" fill="#0058bc" r="6"></circle>
                <circle cx="600" cy="60" fill="white" fillOpacity="0.5" r="12" stroke="#0058bc" strokeWidth="2"></circle>
              </svg>
              <div className="flex justify-between mt-4 text-on-surface-variant font-label-bold">
                <span>WK 1</span>
                <span>WK 2</span>
                <span>WK 3</span>
                <span>WK 4</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter">
            <div className="glass-card p-6 rounded-[24px] border-l-4 border-l-secondary">
              <div className="flex items-start gap-4">
                <div className="bg-secondary/10 p-2 rounded-xl text-secondary">
                  <span className="material-symbols-outlined">lightbulb</span>
                </div>
                <div>
                  <p className="font-label-bold text-secondary uppercase tracking-wider mb-1">Smart Insight</p>
                  <p className="text-body-large font-bold text-on-surface leading-tight">You spent 30% more than last month</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-6 rounded-[24px] border-l-4 border-l-tertiary">
              <div className="flex items-start gap-4">
                <div className="bg-tertiary/10 p-2 rounded-xl text-tertiary">
                  <span className="material-symbols-outlined">shopping_bag</span>
                </div>
                <div>
                  <p className="font-label-bold text-tertiary uppercase tracking-wider mb-1">Category Peak</p>
                  <p className="text-body-large font-bold text-on-surface leading-tight">Top category: Shopping ($1,240)</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-6 rounded-[24px] border-l-4 border-l-primary">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-xl text-primary">
                  <span className="material-symbols-outlined">savings</span>
                </div>
                <div>
                  <p className="font-label-bold text-primary uppercase tracking-wider mb-1">Savings Opportunity</p>
                  <p className="text-body-large font-bold text-on-surface leading-tight">Switching subscriptions could save $45/mo</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-12 glass-card p-8 rounded-[32px] overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <h3 className="font-headline-title text-xl mb-8 relative">Planned vs Actual Spending</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-lg">
              <div className="space-y-stack-md">
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant">home</span>
                    <span className="font-body-large font-bold">Housing</span>
                  </div>
                  <span className="text-on-surface-variant font-label-bold">$2,100 / $2,100</span>
                </div>
                <div className="h-3 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-full"></div>
                </div>
                <p className="text-xs text-on-surface-variant font-medium">On track • 100% of budget</p>
              </div>
              <div className="space-y-stack-md">
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant">movie</span>
                    <span className="font-body-large font-bold">Entertainment</span>
                  </div>
                  <span className="text-error font-label-bold">$450 / $300</span>
                </div>
                <div className="h-3 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-error w-[150%]"></div>
                </div>
                <p className="text-xs text-error font-medium">Over budget • 150% of budget</p>
              </div>
              <div className="space-y-stack-md">
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant">restaurant</span>
                    <span className="font-body-large font-bold">Groceries</span>
                  </div>
                  <span className="text-on-surface-variant font-label-bold">$380 / $500</span>
                </div>
                <div className="h-3 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-[76%]"></div>
                </div>
                <p className="text-xs text-on-surface-variant font-medium">Under budget • 76% of budget</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-gutter">
            <div className="glass-card p-6 rounded-[24px] flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3">
                <span className="material-symbols-outlined">commute</span>
              </div>
              <span className="font-label-bold text-slate-500 uppercase tracking-widest text-[10px]">Transport</span>
              <span className="text-body-large font-bold">$312.00</span>
            </div>
            <div className="glass-card p-6 rounded-[24px] flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 mb-3">
                <span className="material-symbols-outlined">fitness_center</span>
              </div>
              <span className="font-label-bold text-slate-500 uppercase tracking-widest text-[10px]">Health</span>
              <span className="text-body-large font-bold">$120.45</span>
            </div>
            <div className="glass-card p-6 rounded-[24px] flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 mb-3">
                <span className="material-symbols-outlined">school</span>
              </div>
              <span className="font-label-bold text-slate-500 uppercase tracking-widest text-[10px]">Education</span>
              <span className="text-body-large font-bold">$89.00</span>
            </div>
            <div className="glass-card p-6 rounded-[24px] flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 mb-3">
                <span className="material-symbols-outlined">more_horiz</span>
              </div>
              <span className="font-label-bold text-slate-500 uppercase tracking-widest text-[10px]">Other</span>
              <span className="text-body-large font-bold">$245.90</span>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};
