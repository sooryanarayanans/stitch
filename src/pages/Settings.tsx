import React from 'react';
import { Layout } from '../components/Layout';

export const Settings: React.FC = () => {
  return (
    <Layout>
      <header className="bg-white/70 backdrop-blur-md sticky top-0 z-40 border-b border-white/40 shadow-sm flex justify-between items-center w-full px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-primary-container/20">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk1rQ2DFdTWnrc7giP8Z0YHv73Yb_dXm3S28GALP-f1Gr7Kc7b_fKQcDE1FF8uDI2_N2zxC1xQrSRD9cvx6KY2tBHyGJTbWbw5uLpACfXJL56wavamSSRyACzuTzRn66WP8QoDgrrWmjg3RINU2BEKjPyaqo9O5GKlCFi2e0TsVxe8CJ9SM6wS583l1mY9Y9LJHqKFqq03dN8C3JkMtuMzV3dJSoQz8S5QJQ6ReqZcaPb5BfWXhXeKjcqbPATcN8E_tc1KlGIt5sr5"/>
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-blue-800">TrackerSpend</span>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-blue-50/50 transition-colors">
          <span className="material-symbols-outlined text-blue-700">notifications</span>
        </button>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8 space-y-8">
        <section className="flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <div className="w-28 h-28 rounded-[32px] overflow-hidden shadow-2xl shadow-blue-500/10 border-4 border-white">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARlzqkgar7EWfuQNjbFtm0gt-ExqNN567E1qbmpyreh5RYdPURZnVJ42gUfyqIYLTfiTrdYCHzBT797j1DmYe7GAlYbIxYjhBsnUtKiXY9xWF5bH-eRTtD4s5HaVE8OwkMsz9m_r6PQlqeBAq1JHtj1NSnTPRFm9MewVKmVh5kz9a42sOOqtPdAzGPqvr3U1LFH73CJ2fWC8v9IQWXHija1-RmXMXgcRIlDtDLgxS8YEUYL8ug10tx3WtZq36BP0UIXL4P16clmL95"/>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-secondary-container text-white px-3 py-1 rounded-full shadow-lg border-2 border-white">
              <span className="font-label-bold text-[10px] uppercase tracking-wider">Premium</span>
            </div>
          </div>
          <div className="space-y-1">
            <h1 className="font-headline-title text-headline-title text-on-background">Alex Johnson</h1>
            <p className="font-body-medium text-on-surface-variant">alex.johnson@example.com</p>
          </div>
        </section>

        <div className="space-y-4">
          <h2 className="font-label-bold text-slate-500 uppercase tracking-widest pl-2">Appearance</h2>
          <div className="glass-card rounded-[24px] p-6 space-y-6 shadow-sm">
            <div className="space-y-3">
              <label className="font-body-large text-on-background">Interface Theme</label>
              <div className="flex p-1 bg-surface-container rounded-2xl">
                <button className="flex-1 py-2 text-center rounded-xl bg-white shadow-sm font-label-bold text-secondary">Light</button>
                <button className="flex-1 py-2 text-center rounded-xl font-label-bold text-on-surface-variant hover:text-on-background transition-colors">Dark</button>
                <button className="flex-1 py-2 text-center rounded-xl font-label-bold text-on-surface-variant hover:text-on-background transition-colors">System</button>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <label className="font-body-large text-on-background">Font Size</label>
                <span className="font-label-bold text-secondary">Medium</span>
              </div>
              <input className="w-full h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer accent-secondary" max="3" min="1" step="1" type="range" defaultValue="2"/>
              <div className="flex justify-between px-1">
                <span className="text-[10px] font-bold text-slate-400">A</span>
                <span className="text-[16px] font-bold text-slate-400">A</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-label-bold text-slate-500 uppercase tracking-widest pl-2">Finance</h2>
          <div className="glass-card rounded-[24px] overflow-hidden shadow-sm">
            <button className="w-full flex items-center justify-between p-5 hover:bg-blue-50/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <div className="text-left">
                  <p className="font-body-large text-on-background">Default Currency</p>
                  <p className="font-body-medium text-on-surface-variant">USD ($)</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </button>
            <div className="h-px bg-white/40 mx-5"></div>
            <button className="w-full flex items-center justify-between p-5 hover:bg-blue-50/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">account_balance</span>
                </div>
                <div className="text-left">
                  <p className="font-body-large text-on-background">Linked Accounts</p>
                  <p className="font-body-medium text-on-surface-variant">3 Accounts Connected</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-label-bold text-slate-500 uppercase tracking-widest pl-2">Security</h2>
          <div className="glass-card rounded-[24px] overflow-hidden shadow-sm">
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">fingerprint</span>
                </div>
                <div className="text-left">
                  <p className="font-body-large text-on-background">Biometric Login</p>
                  <p className="font-body-medium text-on-surface-variant">FaceID or Fingerprint</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input defaultChecked className="sr-only peer" type="checkbox" value=""/>
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
              </label>
            </div>
            <div className="h-px bg-white/40 mx-5"></div>
            <button className="w-full flex items-center justify-between p-5 hover:bg-blue-50/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">lock</span>
                </div>
                <div className="text-left">
                  <p className="font-body-large text-on-background">Change Security PIN</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-label-bold text-slate-500 uppercase tracking-widest pl-2">Data &amp; Privacy</h2>
          <div className="glass-card rounded-[24px] overflow-hidden shadow-sm">
            <button className="w-full flex items-center justify-between p-5 hover:bg-blue-50/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">download</span>
                </div>
                <p className="font-body-large text-on-background">Export Transaction History</p>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </button>
            <div className="h-px bg-white/40 mx-5"></div>
            <button className="w-full flex items-center justify-between p-5 hover:bg-red-50/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
                  <span className="material-symbols-outlined">delete_forever</span>
                </div>
                <p className="font-body-large text-red-600">Clear All Local Data</p>
              </div>
              <span className="material-symbols-outlined text-red-300">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="pt-4 text-center space-y-2">
          <p className="font-label-bold text-slate-400 uppercase tracking-widest">Version 2.4.0 (Gold)</p>
          <p className="text-[10px] text-slate-400">© 2024 TrackerSpend FinTech Solutions</p>
        </div>
      </main>
    </Layout>
  );
};
