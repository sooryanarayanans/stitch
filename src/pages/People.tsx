import React, { useState } from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';
import { AddPersonDialog } from '../components/AddPersonDialog';

export const People: React.FC = () => {
  const [isAddPersonOpen, setIsAddPersonOpen] = useState(false);

  return (
    <Layout showFab={false}>
      <TopAppBar title="Lucid Finance" showBack={false} showSettings={true} />

      <main className="flex-1 px-margin-page py-stack-md flex flex-col gap-stack-lg max-w-2xl mx-auto w-full pb-[100px]">
        {/* Header */}
        <section>
          <h2 className="font-headline-lg text-headline-lg text-text-primary mb-stack-sm">People — Lending & Borrowing</h2>
          <p className="font-body-md text-body-md text-text-secondary">Track who owes you and who you owe.</p>
        </section>

        {/* Summary Cards (Bento style) */}
        <section className="grid grid-cols-2 gap-gutter-grid">
          <div className="bg-surface-card p-stack-md rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col gap-stack-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-income-green/5 rounded-full blur-2xl -mr-8 -mt-8"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-income-green/10 flex items-center justify-center text-income-green">
                <span className="material-symbols-outlined text-[18px]" data-icon="arrow_downward">arrow_downward</span>
              </div>
              <span className="font-label-bold text-label-bold text-text-secondary">Owed to You</span>
            </div>
            <span className="font-display-amount text-display-amount text-income-green mt-2">₹12,450</span>
          </div>

          <div className="bg-surface-card p-stack-md rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col gap-stack-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-expense-red/5 rounded-full blur-2xl -mr-8 -mt-8"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-expense-red/10 flex items-center justify-center text-expense-red">
                <span className="material-symbols-outlined text-[18px]" data-icon="arrow_upward">arrow_upward</span>
              </div>
              <span className="font-label-bold text-label-bold text-text-secondary">You Owe</span>
            </div>
            <span className="font-display-amount text-display-amount text-expense-red mt-2">₹3,200</span>
          </div>
        </section>

        {/* Search Bar */}
        <section>
          <div className="relative flex items-center w-full h-12 rounded-lg bg-surface-container-low border border-surface-dim focus-within:border-primary-container focus-within:ring-1 focus-within:ring-primary-container transition-all">
            <span className="material-symbols-outlined text-text-secondary ml-4" data-icon="search">search</span>
            <input className="w-full bg-transparent border-none focus:ring-0 font-body-md text-body-md text-text-primary px-3 placeholder:text-text-secondary h-full" placeholder="Search people..." type="text"/>
          </div>
        </section>

        {/* People List */}
        <section className="flex flex-col gap-stack-sm">
          {/* Person Card 1: Owes You */}
          <div className="flex items-center justify-between p-stack-md bg-surface-card rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-surface-container-low active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3">
              <img alt="Sarah" className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbx149Hu4fTmVhzE-2a0N7AWrFvjYrZrjvgcNWcql2aQ04QJDrS1Peys7YnzOhCjUEEwWKIbQIRCN1Csn74KqBLUu4ErRoiHurvLcEYkBdrCCLQNPPodW3NSKx17lPa8sBPxrBcY-VQaY5dMAjsnI2UpdSZWjbhsEoVItZGOI5R_62AjoRzuu2FrX1X47fzZgt8pACzvfrEKAUKakiku4CkECsfEkJJjuNZzv_gNpsjc7_u72VilPVg0LUsAfA_TU1fQ-m6AtVFdo" />
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md text-text-primary">Sarah Jenkins</span>
                <span className="font-label-sm text-label-sm text-text-secondary bg-surface-container w-fit px-2 py-0.5 rounded-md mt-1">Colleague</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="bg-income-green/10 text-income-green px-3 py-1 rounded-full flex items-center gap-1">
                <span className="font-label-bold text-label-bold">Owes you ₹4,500</span>
              </div>
            </div>
          </div>

          {/* Person Card 2: You Owe */}
          <div className="flex items-center justify-between p-stack-md bg-surface-card rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-surface-container-low active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3">
              <img alt="Mike" className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDx_FKOfm1kYhS-V_kxy-nvHt5KWNs3TOum8XRIiLj_q98C2PE_AeAPggQ0zAeS90yEpKEKLu3j5NBY0eCT-lFoE8UwofTE6_CUr6jabY7FWh84V459xReCSIa4ymk4hfdnx55lpGlkKtuQe_wqYASL5PEfPYpBZQUuGQz38Gj8lndln2dws5mTcFamOG3BU2ewFq1euipfpRYNGsIQ-DYwC3YCOBSsT36z8FbcJy2cka8crw8ofymy1gSAnUq5VZTCeV8kz6iPXxo" />
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md text-text-primary">Mike Ross</span>
                <span className="font-label-sm text-label-sm text-text-secondary bg-surface-container w-fit px-2 py-0.5 rounded-md mt-1">Friend</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="bg-expense-red/10 text-expense-red px-3 py-1 rounded-full flex items-center gap-1">
                <span className="font-label-bold text-label-bold">You owe ₹3,200</span>
              </div>
            </div>
          </div>

          {/* Person Card 3: Settled */}
          <div className="flex items-center justify-between p-stack-md bg-surface-card rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-surface-container-low active:scale-[0.98] transition-transform opacity-70">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-text-secondary font-headline-md text-headline-md">
                JD
              </div>
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md text-text-primary">John Doe</span>
                <span className="font-label-sm text-label-sm text-text-secondary bg-surface-container w-fit px-2 py-0.5 rounded-md mt-1">Family</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="bg-surface-container-high text-text-secondary px-3 py-1 rounded-full flex items-center gap-1">
                <span className="font-label-bold text-label-bold">Settled up</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Button (FAB) */}
      <button
        onClick={() => setIsAddPersonOpen(true)}
        className="fixed bottom-[100px] right-6 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-[0_8px_24px_rgba(0,63,177,0.3)] flex items-center justify-center hover:bg-on-primary-fixed-variant transition-colors z-40 active:scale-95 duration-200"
      >
        <span className="material-symbols-outlined" data-icon="add" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
      </button>

      {/* Dialog overlay for Add Person */}
      {isAddPersonOpen && (
        <AddPersonDialog onClose={() => setIsAddPersonOpen(false)} />
      )}
    </Layout>
  );
};