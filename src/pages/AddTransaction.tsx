import React from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';

export const AddTransaction: React.FC = () => {
  return (
    <Layout showBottomNav={false}>
      <TopAppBar title="Add Transaction" showBack={true} showNotifications={false} showProfile={true} />

      <main className="flex-1 flex flex-col px-6 pt-stack-md pb-stack-lg gap-stack-lg max-w-2xl mx-auto w-full">
        <section className="flex flex-col items-center justify-center py-stack-lg">
          <span className="font-label-bold text-label-bold text-outline uppercase tracking-widest mb-1">Enter Amount</span>
          <div className="flex items-baseline text-secondary">
            <span className="font-balance-display text-[32px] leading-none opacity-60 mr-1">$</span>
            <span className="font-balance-display text-balance-display">0.00</span>
          </div>
        </section>

        <section className="space-y-stack-md">
          <h2 className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-widest">Select Category</h2>
          <div className="grid grid-cols-3 gap-gutter">
            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-[20px] bg-white border border-white/40 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">shopping_bag</span>
              </div>
              <span className="font-label-bold text-label-bold text-on-surface">Shopping</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-[20px] bg-white border border-white/40 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-orange-50 text-orange-600 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">restaurant</span>
              </div>
              <span className="font-label-bold text-label-bold text-on-surface">Food</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-[20px] bg-white border border-white/40 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-teal-50 text-teal-600 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">directions_car</span>
              </div>
              <span className="font-label-bold text-label-bold text-on-surface">Transport</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-[20px] bg-white border border-white/40 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-purple-50 text-purple-600 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">home_work</span>
              </div>
              <span className="font-label-bold text-label-bold text-on-surface">Rent</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-[20px] bg-white border border-white/40 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-red-50 text-red-600 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">medical_services</span>
              </div>
              <span className="font-label-bold text-label-bold text-on-surface">Health</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-[20px] bg-white border border-white/40 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-50 text-slate-600 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">grid_view</span>
              </div>
              <span className="font-label-bold text-label-bold text-on-surface">Others</span>
            </button>
          </div>
        </section>

        <section className="space-y-stack-md">
          <h2 className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-widest">Payment Method</h2>
          <div className="flex gap-stack-md overflow-x-auto hide-scrollbar pb-1">
            <button className="flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-white shadow-lg shadow-blue-500/20 font-body-large text-body-large">
              <span className="material-symbols-outlined text-[20px]">payments</span>
              Cash
            </button>
            <button className="flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-full glass-surface text-on-surface border border-white/40 font-body-large text-body-large hover:bg-white/90 transition-all">
              <span className="material-symbols-outlined text-[20px]">credit_card</span>
              Debit Card
            </button>
            <button className="flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-full glass-surface text-on-surface border border-white/40 font-body-large text-body-large hover:bg-white/90 transition-all">
              <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
              Credit Card
            </button>
          </div>
        </section>

        <section className="space-y-stack-md">
          <h2 className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-widest">Details</h2>
          <div className="relative">
            <input className="w-full bg-white border-outline-variant rounded-[14px] px-4 py-4 text-body-large font-body-large focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all placeholder:text-slate-400" placeholder="What was this for?" type="text"/>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
              <span className="material-symbols-outlined">edit_note</span>
            </div>
          </div>
        </section>

        <section className="mt-auto pt-stack-lg">
          <div className="grid grid-cols-3 gap-stack-sm mb-stack-lg">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0].map((num) => (
              <button key={num} className="p-4 text-center font-headline-title text-headline-title hover:bg-slate-100 rounded-2xl active:scale-95 duration-150">{num}</button>
            ))}
            <button className="p-4 text-center flex items-center justify-center hover:bg-slate-100 rounded-2xl active:scale-95 duration-150">
              <span className="material-symbols-outlined text-headline-title">backspace</span>
            </button>
          </div>
          <button className="w-full primary-gradient text-white py-5 rounded-[14px] font-headline-title text-[20px] shadow-xl shadow-blue-500/30 flex items-center justify-center gap-3 active:scale-[0.98] transition-transform">
            <span className="material-symbols-outlined">check_circle</span>
            Save Transaction
          </button>
        </section>
      </main>
    </Layout>
  );
};
