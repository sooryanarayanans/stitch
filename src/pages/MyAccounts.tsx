import React, { useState } from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';

export const MyAccounts: React.FC = () => {
  const [isAddAccountSheetOpen, setIsAddAccountSheetOpen] = useState(false);

  return (
    <Layout showFab={false} showBottomNav={false}>
      <TopAppBar title="My Accounts" showBack={true} showSettings={false} showProfile={false} />

      <main className="max-w-screen-md mx-auto w-full flex flex-col pt-8 pb-24">
        {/* Net Worth Section */}
        <section className="flex flex-col items-center justify-center px-margin-page mb-8">
          <h2 className="font-label-sm text-label-sm text-text-secondary uppercase tracking-widest mb-1">Net Worth</h2>
          <div className="font-display-amount text-display-amount text-text-primary">
            $124,500.00
          </div>
        </section>

        {/* Account Cards List */}
        <section className="flex flex-col px-margin-page gap-stack-md">
          {/* Cash Card */}
          <article className="w-full rounded-[20px] p-5 flex flex-col gap-8 bg-gradient-to-br from-income-green to-income-green/85 text-on-primary shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            <div className="flex justify-between items-start z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>wallet</span>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-headline-md text-headline-md text-white">Emergency Fund</h3>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-white/20 rounded text-[10px] font-bold uppercase tracking-wider w-max">CASH</span>
                </div>
              </div>
              <button aria-label="Delete account" className="text-white/70 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
            <div className="flex flex-col z-10">
              <span className="font-label-sm text-label-sm text-white/80">Balance</span>
              <span className="font-headline-lg text-headline-lg text-white">$15,000.00</span>
            </div>
          </article>

          {/* Bank Card */}
          <article className="w-full rounded-[20px] p-5 flex flex-col gap-8 bg-gradient-to-br from-primary to-primary/85 text-on-primary shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            <div className="flex justify-between items-start z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-headline-md text-headline-md text-white">Main Checking</h3>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-white/20 rounded text-[10px] font-bold uppercase tracking-wider w-max">BANK</span>
                </div>
              </div>
              <button aria-label="Delete account" className="text-white/70 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
            <div className="flex flex-col z-10">
              <span className="font-label-sm text-label-sm text-white/80">Balance</span>
              <span className="font-headline-lg text-headline-lg text-white">$5,200.00</span>
            </div>
          </article>

          {/* Credit Card */}
          <article className="w-full rounded-[20px] p-5 flex flex-col gap-8 bg-gradient-to-br from-credit-orange to-credit-orange/85 text-on-primary shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            <div className="flex justify-between items-start z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>credit_card</span>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-headline-md text-headline-md text-white">Amex Platinum</h3>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-white/20 rounded text-[10px] font-bold uppercase tracking-wider w-max">CREDIT</span>
                </div>
              </div>
              <button aria-label="Delete account" className="text-white/70 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
            <div className="flex flex-col z-10">
              <span className="font-label-sm text-label-sm text-white/80">Balance</span>
              <span className="font-headline-lg text-headline-lg text-white">-$1,250.00</span>
            </div>
          </article>
        </section>
      </main>

      {/* Contextual FAB */}
      <button
        aria-label="Add account"
        onClick={() => setIsAddAccountSheetOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-[0_8px_16px_rgba(0,63,177,0.3)] flex items-center justify-center hover:bg-primary-container active:scale-90 transition-all duration-200 z-30"
      >
        <span className="material-symbols-outlined text-[28px]">add</span>
      </button>

      {/* Bottom Sheet Mockup: Add Account */}
      {isAddAccountSheetOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end pointer-events-auto">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsAddAccountSheetOpen(false)}
          ></div>

          {/* Sheet Container */}
          <div className="relative w-full max-w-lg mx-auto bg-surface-container-lowest rounded-t-[24px] shadow-[0_-8px_32px_rgba(0,0,0,0.12)] flex flex-col pb-8 pt-4 px-6 gap-6">
            <div className="w-12 h-1.5 bg-surface-variant rounded-full mx-auto self-center mb-2"></div>

            <div className="flex justify-between items-center w-full">
              <h2 className="font-headline-lg text-headline-lg text-text-primary">Add Account</h2>
              <button
                className="p-2 -mr-2 rounded-full hover:bg-surface-container text-text-secondary transition-colors"
                onClick={() => setIsAddAccountSheetOpen(false)}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex bg-surface-container rounded-xl p-1 w-full">
              <button className="flex-1 py-2.5 rounded-lg bg-surface-card shadow-sm font-label-bold text-label-bold text-primary text-center transition-all">
                BANK
              </button>
              <button className="flex-1 py-2.5 rounded-lg font-label-bold text-label-bold text-text-secondary text-center hover:bg-surface-variant/50 transition-all">
                CREDIT
              </button>
              <button className="flex-1 py-2.5 rounded-lg font-label-bold text-label-bold text-text-secondary text-center hover:bg-surface-variant/50 transition-all">
                CASH
              </button>
            </div>

            <form className="flex flex-col gap-5 w-full">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-sm text-label-sm text-text-secondary ml-1" htmlFor="account-name">Account Name</label>
                <div className="relative">
                  <input className="w-full bg-surface-background border border-outline-variant rounded-xl px-4 py-3.5 font-body-lg text-body-lg text-text-primary placeholder:text-text-secondary/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" id="account-name" placeholder="e.g. Chase Sapphire" type="text"/>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-sm text-label-sm text-text-secondary ml-1" htmlFor="opening-balance">Opening Balance</label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 font-body-lg text-body-lg text-text-secondary">$</span>
                  <input className="w-full bg-surface-background border border-outline-variant rounded-xl pl-8 pr-4 py-3.5 font-body-lg text-body-lg text-text-primary placeholder:text-text-secondary/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" id="opening-balance" placeholder="0.00" type="text"/>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-sm text-label-sm text-text-secondary ml-1" htmlFor="credit-limit">Credit Limit <span className="opacity-60">(Optional)</span></label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 font-body-lg text-body-lg text-text-secondary">$</span>
                  <input className="w-full bg-surface-background border border-outline-variant rounded-xl pl-8 pr-4 py-3.5 font-body-lg text-body-lg text-text-primary placeholder:text-text-secondary/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" id="credit-limit" placeholder="0.00" type="text"/>
                </div>
              </div>

              <button
                className="w-full mt-2 py-4 bg-primary text-on-primary rounded-xl font-label-bold text-label-bold text-center hover:bg-primary-container active:scale-[0.98] transition-all shadow-sm"
                type="button"
                onClick={() => setIsAddAccountSheetOpen(false)}
              >
                Save Account
              </button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};