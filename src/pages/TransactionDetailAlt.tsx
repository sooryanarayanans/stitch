import React from 'react';
import { Layout } from '../components/Layout';

export const TransactionDetailAlt: React.FC = () => {
  return (
    <Layout>
      <header className="bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm fixed top-0 w-full z-50">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button className="hover:opacity-80 transition-opacity active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-blue-700">arrow_back</span>
            </button>
            <h1 className="font-manrope font-bold text-lg text-blue-700">Transaction Details</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-blue-700 hover:opacity-80 transition-opacity">share</span>
            <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAErG8E3YhVUL9rFpLnS9IGM6Bi3h8rRshGNCFoW7J1uXjNt-EHwDK0MfTDslKM4R6ypmctsrcKFfba1yBOyXv4bjGf2EXdPIweaGtvWxCAftLFd9q_K4NSn_IGbPsE5WoOucBVaLoBseDv1WHkbbi4ELpepBV1g8QestnPQ4KkycpFN8o4FDGV4w3sD-qXteqDDglCOukG-Qa9ccpXPz13pfzFFc7BjP6myB92mQKCJfO3RCnhD3rg3B90Wyb262X7dTTOYKPvjJst"/>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-xl mx-auto space-y-stack-lg">
        <section className="flex flex-col items-center text-center space-y-stack-md py-stack-lg">
          <div className="w-20 h-20 rounded-3xl glass-surface transaction-shadow flex items-center justify-center mb-unit text-secondary">
            <span className="material-symbols-outlined !text-4xl icon-fill">laptop_mac</span>
          </div>
          <div>
            <p className="font-label-bold text-label-bold text-secondary uppercase tracking-[0.1em] mb-1">Apple Store</p>
            <h2 className="font-balance-display text-balance-display text-on-surface">-$1,299.00</h2>
          </div>
          <div className="px-4 py-1.5 rounded-full bg-emerald-100/50 text-emerald-700 text-label-bold flex items-center gap-1.5 border border-emerald-200/50">
            <span className="material-symbols-outlined text-[14px]">check_circle</span>
            Completed
          </div>
        </section>

        <section className="space-y-stack-md">
          <div className="glass-surface transaction-shadow rounded-[24px] p-stack-md overflow-hidden">
            <div className="grid grid-cols-1 gap-y-stack-md">
              <div className="flex items-center justify-between group p-2 rounded-xl hover:bg-white/50 transition-colors">
                <div className="flex items-center gap-stack-md">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined">calendar_today</span>
                  </div>
                  <div>
                    <p className="text-on-surface-variant text-label-bold uppercase tracking-wider">Date &amp; Time</p>
                    <p className="font-body-large text-body-large text-on-surface">Oct 24, 2023 · 14:32</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between group p-2 rounded-xl hover:bg-white/50 transition-colors">
                <div className="flex items-center gap-stack-md">
                  <div className="w-10 h-10 rounded-lg bg-tertiary-fixed/30 flex items-center justify-center text-tertiary">
                    <span className="material-symbols-outlined">shopping_bag</span>
                  </div>
                  <div>
                    <p className="text-on-surface-variant text-label-bold uppercase tracking-wider">Category</p>
                    <p className="font-body-large text-body-large text-on-surface">Electronics &amp; Tech</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
              </div>

              <div className="flex items-center justify-between group p-2 rounded-xl hover:bg-white/50 transition-colors">
                <div className="flex items-center gap-stack-md">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-on-surface">
                    <span className="material-symbols-outlined">credit_card</span>
                  </div>
                  <div>
                    <p className="text-on-surface-variant text-label-bold uppercase tracking-wider">Payment Method</p>
                    <p className="font-body-large text-body-large text-on-surface">Visa •••• 4242</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between group p-2 rounded-xl hover:bg-white/50 transition-colors">
                <div className="flex items-center gap-stack-md">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-on-surface">
                    <span className="material-symbols-outlined">fingerprint</span>
                  </div>
                  <div>
                    <p className="text-on-surface-variant text-label-bold uppercase tracking-wider">Transaction ID</p>
                    <p className="font-body-large text-body-large text-on-surface">TS-8842-1092-XB</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline-variant">content_copy</span>
              </div>
            </div>
          </div>
        </section>

        <section className="glass-surface transaction-shadow rounded-[24px] p-stack-md overflow-hidden h-48 relative">
          <div className="absolute inset-0 z-0">
            <img className="w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiAHf3ZqQKQuS9HT7142cyWKe9LIAU1ArdOt_5k8_vCOD38PbzNXKjzcmxOUKzICvBKSPLIhWhV9HAcnkeZCus7_CtSFMWcmNj75pOi9rKbdv4kUdJizJ-Vn96HUDyzWO19SQVbB7skc5efCMibMCh4q30Fev1Qnu9IB21r-LvJvqCQJtW4eC_OKHyCRfqg2npEm9pVXd2VZcCEZbOrHDX8iEF7F-fbCj0sKBzVToEc0Zc71pCQQv5ehl0Iw5dAzqThdEl4XI8DqHQ"/>
            <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent"></div>
          </div>
          <div className="relative z-10 flex flex-col justify-end h-full">
            <div className="flex items-center gap-2 text-on-surface">
              <span className="material-symbols-outlined text-secondary">location_on</span>
              <span className="text-body-large font-headline-title">Apple Store, Fifth Ave, NYC</span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-stack-md pt-stack-md">
          <button className="w-full bg-gradient-to-r from-secondary to-secondary-container text-on-secondary font-headline-title text-body-large py-4 rounded-2xl shadow-lg shadow-secondary/20 hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">download</span>
            Download Receipt
          </button>
          <button className="w-full glass-surface border border-error/20 text-error font-headline-title text-body-large py-4 rounded-2xl hover:bg-error/5 active:scale-95 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">report</span>
            Report an Issue
          </button>
        </section>
      </main>
    </Layout>
  );
};
