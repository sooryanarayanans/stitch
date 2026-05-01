import React from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';

export const AddTransaction: React.FC = () => {
  return (
    <Layout showBottomNav={false}>
      <TopAppBar title="Add Transaction" showBack={true} showSettings={false} showProfile={false} />

      <main className="flex-1 flex flex-col pb-24 max-w-md mx-auto w-full">
        {/* Type Tabs */}
        <div className="px-margin-page py-stack-md overflow-x-auto no-scrollbar">
          <div className="flex gap-2 min-w-max">
            <button className="bg-expense-red text-white px-5 py-2.5 rounded-full flex flex-col items-center justify-center transition-all shadow-sm">
              <span className="font-label-bold text-label-bold">EXP</span>
            </button>
            <button className="bg-surface-container-low border border-outline-variant text-text-secondary px-4 py-2 rounded-full flex flex-col items-center justify-center transition-all opacity-80 hover:opacity-100">
              <span className="font-label-sm text-label-sm">INC</span>
            </button>
            <button className="bg-surface-container-low border border-outline-variant text-text-secondary px-4 py-2 rounded-full flex flex-col items-center justify-center transition-all opacity-80 hover:opacity-100">
              <span className="font-label-sm text-label-sm">TRA</span>
            </button>
            <button className="bg-surface-container-low border border-outline-variant text-text-secondary px-4 py-2 rounded-full flex flex-col items-center justify-center transition-all opacity-80 hover:opacity-100">
              <span className="font-label-sm text-label-sm">LEN</span>
            </button>
            <button className="bg-surface-container-low border border-outline-variant text-text-secondary px-4 py-2 rounded-full flex flex-col items-center justify-center transition-all opacity-80 hover:opacity-100">
              <span className="font-label-sm text-label-sm">BOR</span>
            </button>
          </div>
        </div>

        {/* Amount Display */}
        <div className="px-margin-page py-stack-lg flex flex-col items-center justify-center text-expense-red">
          <div className="flex items-baseline justify-center">
            <span className="font-headline-md text-headline-md mr-1">-</span>
            <span className="font-display-amount text-display-amount tracking-tighter">$0.00</span>
          </div>
        </div>

        {/* Form Card (Bento Style) */}
        <div className="px-margin-page flex-1">
          <div className="bg-surface-card rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] border border-surface-variant overflow-hidden mb-stack-md">

            <button className="w-full flex items-center justify-between p-4 border-b border-surface-variant hover:bg-surface-container-lowest transition-colors active:bg-surface-container">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined fill text-[18px]" data-icon="account_balance_wallet" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
                </div>
                <span className="font-body-md text-body-md text-text-primary">Select Account</span>
              </div>
              <span className="material-symbols-outlined text-outline text-[20px]" data-icon="chevron_right">chevron_right</span>
            </button>

            <button className="w-full flex items-center justify-between p-4 border-b border-surface-variant hover:bg-surface-container-lowest transition-colors active:bg-surface-container">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-text-secondary">
                  <span className="material-symbols-outlined text-[18px]" data-icon="grid_view">grid_view</span>
                </div>
                <span className="font-body-md text-body-md text-text-primary">Select Category</span>
              </div>
              <span className="material-symbols-outlined text-outline text-[20px]" data-icon="chevron_right">chevron_right</span>
            </button>

            <div className="w-full flex items-center justify-between p-4 border-b border-surface-variant">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-text-secondary">
                  <span className="material-symbols-outlined text-[18px]" data-icon="calendar_today">calendar_today</span>
                </div>
                <span className="font-label-bold text-label-bold text-text-primary">Today</span>
              </div>
              <input className="bg-transparent border-none text-right font-body-md text-body-md text-text-secondary focus:ring-0 p-0 m-0" type="date" defaultValue="2023-10-27" />
            </div>

            <div className="w-full flex items-start p-4">
              <div className="flex items-start gap-3 w-full">
                <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-text-secondary shrink-0">
                  <span className="material-symbols-outlined text-[18px]" data-icon="edit_note">edit_note</span>
                </div>
                <textarea className="w-full bg-transparent border-none font-body-md text-body-md text-text-primary placeholder:text-text-secondary focus:ring-0 p-0 m-0 pt-1 resize-none" placeholder="Add a note..." rows={2}></textarea>
              </div>
            </div>

          </div>
        </div>

        {/* NumPad */}
        <div className="px-margin-page pb-stack-lg mt-auto">
          <div className="grid grid-cols-3 gap-y-4 gap-x-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0].map((num) => (
              <button key={num} className="h-14 rounded-lg bg-surface-container-low hover:bg-surface-container active:scale-95 transition-all flex items-center justify-center font-headline-lg text-headline-lg text-text-primary">
                {num}
              </button>
            ))}
            <button className="h-14 rounded-lg bg-surface-container-low hover:bg-surface-container active:scale-95 transition-all flex items-center justify-center text-text-secondary">
              <span className="material-symbols-outlined" data-icon="backspace">backspace</span>
            </button>
          </div>
        </div>
      </main>

      {/* Sticky Save Button */}
      <div className="fixed bottom-0 left-0 w-full px-margin-page pb-safe-bottom pt-4 bg-gradient-to-t from-surface-background via-surface-background to-transparent z-40 max-w-md mx-auto left-1/2 -translate-x-1/2">
        <button className="w-full bg-expense-red hover:bg-red-700 text-white font-label-bold text-label-bold py-4 rounded-xl shadow-[0_8px_16px_rgba(220,38,38,0.2)] active:scale-[0.98] transition-all mb-4">
          Save Transaction
        </button>
      </div>
    </Layout>
  );
};