import React from 'react';
import { Layout } from '../components/Layout';

export const TransactionDetail: React.FC = () => {
  return (
    <Layout showBottomNav={false}>
      <div className="flex items-center justify-center min-h-screen p-4 md:p-8">
        <div className="w-full max-w-md bg-surface/70 backdrop-blur-[20px] border border-white/40 shadow-[0_8px_32px_0_rgba(0,65,143,0.08)] rounded-[24px] overflow-hidden relative">
          <div className="flex justify-end p-6">
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface-variant">
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          <div className="flex flex-col items-center px-6 pb-stack-lg">
            <div className="w-20 h-20 rounded-full bg-white shadow-sm border border-surface-variant flex items-center justify-center mb-stack-md overflow-hidden">
              <img alt="Apple logo" className="w-12 h-12 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOakaM8sbLljg5Rmfhh1JxaoeRA3gg7vuT7fD1DEssIK7V2KH5HrTBXOrwhJ_HKfKSxKhqtO6fCP6MdFLqEnfrez-20mM7oVjKEirUFkkz9RLHYBCAf_cRekCVzZiM_vaNESE_DhfSBRinTR5_9mjSbjcYwP9cd32iVp0fwyp0ztqgCDWSEZPdNt-JWB1XnVVD1nwCX-O257e6bmoKpk_5_z93sfkSSLzU5aoEeEeHnQi0QRDjftByUccDzyhg8yYrXrNSBfdX-61Q"/>
            </div>
            <h2 className="font-headline-title text-headline-title text-on-surface mb-stack-sm">Apple Store</h2>
            <p className="font-balance-display text-balance-display text-on-surface">-$1,299.00</p>
          </div>

          <div className="px-6 pb-stack-lg">
            <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-[20px] p-stack-md shadow-[0_4px_16px_0_rgba(0,65,143,0.04)]">
              <div className="flex justify-between items-center py-stack-sm border-b border-surface-variant/50">
                <span className="font-body-medium text-body-medium text-on-surface-variant">Status</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="font-body-large text-body-large text-on-surface">Completed</span>
                </div>
              </div>
              <div className="flex justify-between items-center py-stack-sm border-b border-surface-variant/50 mt-unit">
                <span className="font-body-medium text-body-medium text-on-surface-variant">Date</span>
                <span className="font-body-large text-body-large text-on-surface">October 24, 2023</span>
              </div>
              <div className="flex justify-between items-center py-stack-sm border-b border-surface-variant/50 mt-unit">
                <span className="font-body-medium text-body-medium text-on-surface-variant">Time</span>
                <span className="font-body-large text-body-large text-on-surface">02:15 PM</span>
              </div>
              <div className="flex justify-between items-center py-stack-sm border-b border-surface-variant/50 mt-unit">
                <span className="font-body-medium text-body-medium text-on-surface-variant">Category</span>
                <div className="flex items-center gap-2 bg-primary-container/10 px-3 py-1 rounded-full text-primary-container">
                  <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
                  <span className="font-label-bold text-label-bold">Electronics</span>
                </div>
              </div>
              <div className="flex justify-between items-center py-stack-sm border-b border-surface-variant/50 mt-unit">
                <span className="font-body-medium text-body-medium text-on-surface-variant">Payment Method</span>
                <span className="font-body-large text-body-large text-on-surface">Visa •••• 4242</span>
              </div>
              <div className="flex justify-between items-center pt-stack-sm mt-unit">
                <span className="font-body-medium text-body-medium text-on-surface-variant">Transaction ID</span>
                <span className="font-body-large text-body-large text-on-surface">#TXN-982341</span>
              </div>
            </div>
          </div>

          <div className="px-6 pb-8 flex flex-col gap-stack-md">
            <button className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-primary-container to-secondary-container text-on-primary font-body-large text-body-large shadow-sm hover:shadow-md transition-shadow flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">download</span>
              Download Receipt
            </button>
            <button className="w-full py-4 px-6 rounded-xl bg-surface-container/50 border border-primary/20 text-primary font-body-large text-body-large hover:bg-primary-container/5 transition-colors flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">flag</span>
              Report an Issue
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};
