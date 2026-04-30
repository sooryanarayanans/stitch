import React from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';

export const Reports: React.FC = () => {
  return (
    <Layout>
      <TopAppBar title="Wealth" showBack={false} />
      <main className="px-container-margin py-stack-md flex flex-col gap-stack-lg">
        <section className="flex flex-col gap-stack-md">
          <div className="flex justify-between items-end">
            <h2 className="font-headline-title text-headline-title text-on-surface">Reports</h2>
            <span className="text-label-bold font-label-bold text-outline uppercase tracking-wider">Analysis</span>
          </div>
          <div className="flex bg-surface-container rounded-full p-1 w-full max-w-sm self-center">
            <button className="flex-1 py-2 px-4 rounded-full font-label-bold text-label-bold bg-white text-secondary shadow-sm transition-all">This Month</button>
            <button className="flex-1 py-2 px-4 rounded-full font-label-bold text-label-bold text-outline hover:text-on-surface transition-all">Last Month</button>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-gutter">
          <div className="glass-surface p-stack-md rounded-[24px] shadow-[0_8px_32px_rgba(0,88,188,0.04)]">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-green-600 bg-green-50 p-2 rounded-xl icon-fill">arrow_downward</span>
                <span className="text-label-bold font-label-bold text-green-600">+12%</span>
              </div>
              <p className="font-body-medium text-body-medium text-outline">Income</p>
              <p className="font-label-bold text-xl text-on-surface">$12,450.00</p>
            </div>
          </div>
          <div className="glass-surface p-stack-md rounded-[24px] shadow-[0_8px_32px_rgba(0,88,188,0.04)]">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-red-600 bg-red-50 p-2 rounded-xl icon-fill">arrow_upward</span>
                <span className="text-label-bold font-label-bold text-red-600">-4%</span>
              </div>
              <p className="font-body-medium text-body-medium text-outline">Expense</p>
              <p className="font-label-bold text-xl text-on-surface">$8,120.50</p>
            </div>
          </div>
        </section>

        <section className="glass-surface p-stack-lg rounded-[32px] flex flex-col gap-stack-lg">
          <div className="text-center">
            <h3 className="font-label-bold text-label-bold text-outline uppercase tracking-widest mb-6">Expense Distribution</h3>
            <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle className="text-surface-container" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="12"></circle>
                <circle cx="50" cy="50" fill="transparent" r="40" stroke="#0058BC" strokeDasharray="100 251" strokeLinecap="round" strokeWidth="12"></circle>
                <circle cx="50" cy="50" fill="transparent" r="40" stroke="#0070EB" strokeDasharray="60 251" strokeDashoffset="-100" strokeLinecap="round" strokeWidth="12"></circle>
                <circle cx="50" cy="50" fill="transparent" r="40" stroke="#ADC6FF" strokeDasharray="40 251" strokeDashoffset="-160" strokeLinecap="round" strokeWidth="12"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-balance-display text-2xl text-on-surface">$8,120</span>
                <span className="font-label-bold text-[10px] text-outline uppercase">Total</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-stack-md">
            <div className="flex items-center justify-between p-2">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary icon-fill">shopping_cart</span>
                </div>
                <div>
                  <p className="font-body-large text-body-large text-on-surface">Shopping</p>
                  <p className="font-label-bold text-[10px] text-outline">42% of total</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-label-bold text-body-large text-on-surface">$3,410.00</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-2">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100/50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary-container icon-fill">restaurant</span>
                </div>
                <div>
                  <p className="font-body-large text-body-large text-on-surface">Dining</p>
                  <p className="font-label-bold text-[10px] text-outline">28% of total</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-label-bold text-body-large text-on-surface">$2,273.60</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-2">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-200/50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-primary-fixed-variant icon-fill">commute</span>
                </div>
                <div>
                  <p className="font-body-large text-body-large text-on-surface">Transport</p>
                  <p className="font-label-bold text-[10px] text-outline">15% of total</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-label-bold text-body-large text-on-surface">$1,218.00</p>
              </div>
            </div>
          </div>
        </section>

        <section className="glass-surface p-stack-lg rounded-[32px] flex flex-col gap-stack-md overflow-hidden">
          <div className="flex justify-between items-center">
            <h3 className="font-label-bold text-label-bold text-outline uppercase tracking-widest">Spend Trend</h3>
            <span className="text-secondary font-label-bold text-label-bold">Weekly</span>
          </div>
          <div className="h-40 w-full mt-4 relative">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100">
              <defs>
                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#0058BC" stopOpacity="0.3"></stop>
                  <stop offset="100%" stopColor="#0058BC" stopOpacity="0"></stop>
                </linearGradient>
              </defs>
              <path d="M0,80 Q50,70 100,40 T200,60 T300,20 T400,50 L400,100 L0,100 Z" fill="url(#chartGradient)"></path>
              <path d="M0,80 Q50,70 100,40 T200,60 T300,20 T400,50" fill="none" stroke="#0058BC" strokeLinecap="round" strokeWidth="3"></path>
              <circle cx="100" cy="40" fill="white" r="4" stroke="#0058BC" strokeWidth="2"></circle>
              <circle cx="300" cy="20" fill="white" r="4" stroke="#0058BC" strokeWidth="2"></circle>
            </svg>
            <div className="flex justify-between mt-4 text-[10px] font-label-bold text-outline uppercase px-1">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};
