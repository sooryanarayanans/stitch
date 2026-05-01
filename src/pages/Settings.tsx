import React from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';

export const Settings: React.FC = () => {
  return (
    <Layout showFab={false} showBottomNav={false}>
      <TopAppBar title="Settings" showBack={true} />
      <main className="max-w-3xl mx-auto px-margin-page py-stack-lg space-y-stack-lg pb-safe">
        {/* Profile Section */}
        <section className="bg-surface-card rounded-xl p-4 shadow-[0_4px_16px_rgba(0,0,0,0.04)] border border-surface-container-high flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary-container/20">
              <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4G5K-eGRgp5D3g5zQFESzM67tktN7uWYNiBDJpjGve9blWAC4MmRB899K46qJdXfbBlO0rrdrZzjyUcZWbg-o1Q64dFJ-TcDIwfW9FzqjmhUW8k7kt2QRyBGNNhc8vwhdZoXABOWGCNWu9Uk7wOnQLkZ_BVvwbL8R1gPsRT3dkPI7ErSLCnfP4eKCLbfkzgJif86DUUYRT8OZ83dAWZ6b7wprEK1m-vBwImjDg-rZbvmVldqRMxdYmJDWVvETQFgkO0Dys-SVmaY" />
            </div>
            <div>
              <h2 className="font-headline-md text-text-primary">Alex Mercer</h2>
              <p className="font-body-md text-text-secondary mt-0.5">Personal Finance Manager</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-primary-container text-on-primary-container rounded-lg font-label-bold hover:bg-primary hover:text-on-primary transition-colors">
            Edit
          </button>
        </section>

        {/* Appearance Section */}
        <section className="space-y-stack-sm">
          <h3 className="font-label-bold text-text-secondary uppercase tracking-wider px-2">Appearance</h3>
          <div className="bg-surface-card rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] border border-surface-container-high p-1 flex">
            <button className="flex-1 py-2.5 rounded-lg bg-surface-container text-on-surface font-label-bold flex items-center justify-center gap-2 shadow-sm">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>light_mode</span>
              Light
            </button>
            <button className="flex-1 py-2.5 rounded-lg text-text-secondary font-label-bold flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors">
              <span className="material-symbols-outlined text-[20px]">dark_mode</span>
              Dark
            </button>
            <button className="flex-1 py-2.5 rounded-lg text-text-secondary font-label-bold flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors">
              <span className="material-symbols-outlined text-[20px]">settings_system_daydream</span>
              System
            </button>
          </div>
        </section>

        {/* Finance Section */}
        <section className="space-y-stack-sm">
          <h3 className="font-label-bold text-text-secondary uppercase tracking-wider px-2">Finance</h3>
          <div className="bg-surface-card rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] border border-surface-container-high overflow-hidden">
            <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors border-b border-surface-container-high last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">account_balance</span>
                </div>
                <span className="font-body-lg text-text-primary">Accounts</span>
              </div>
              <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
            </button>

            <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors border-b border-surface-container-high last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary">
                  <span className="material-symbols-outlined">currency_rupee</span>
                </div>
                <span className="font-body-lg text-text-primary">Currency</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-label-bold text-text-secondary">₹ INR</span>
                <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
              </div>
            </button>

            <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors border-b border-surface-container-high last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">event_repeat</span>
                </div>
                <span className="font-body-lg text-text-primary">Recurring Transactions</span>
              </div>
              <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Security Section */}
        <section className="space-y-stack-sm">
          <h3 className="font-label-bold text-text-secondary uppercase tracking-wider px-2">Security</h3>
          <div className="bg-surface-card rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] border border-surface-container-high overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-surface-container-high last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined">dialpad</span>
                </div>
                <span className="font-body-lg text-text-primary">PIN Lock</span>
              </div>
              <div className="w-12 h-6 rounded-full bg-primary-container relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white shadow-sm"></div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border-b border-surface-container-high last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined">fingerprint</span>
                </div>
                <span className="font-body-lg text-text-primary">Biometric Lock</span>
              </div>
              <div className="w-12 h-6 rounded-full bg-surface-container-highest relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-sm"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Data Section */}
        <section className="space-y-stack-sm">
          <h3 className="font-label-bold text-text-secondary uppercase tracking-wider px-2">Data</h3>
          <div className="bg-surface-card rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] border border-surface-container-high overflow-hidden">
            <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors border-b border-surface-container-high last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined">download</span>
                </div>
                <span className="font-body-lg text-text-primary">Export Data</span>
              </div>
              <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
            </button>

            <button className="w-full flex items-center justify-between p-4 hover:bg-error-container/20 transition-colors border-b border-surface-container-high last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-error-container flex items-center justify-center text-error">
                  <span className="material-symbols-outlined">delete_forever</span>
                </div>
                <span className="font-body-lg text-error">Clear All Data</span>
              </div>
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 pb-4 flex flex-col items-center justify-center gap-2">
          <button className="text-primary font-label-bold hover:underline">Rate the App</button>
          <p className="font-label-sm text-text-secondary">Version 1.0.0</p>
        </footer>
      </main>
    </Layout>
  );
};