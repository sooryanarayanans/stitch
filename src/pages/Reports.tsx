import React from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';

export const Reports: React.FC = () => {
  return (
    <Layout>
      <TopAppBar title="Lucid Finance" showBack={false} showSettings={true} />

      <main className="max-w-3xl mx-auto px-margin-page pt-stack-md flex flex-col gap-stack-lg">
        {/* Page Title & Time Toggle */}
        <section className="flex flex-col gap-stack-md">
          <h1 className="font-headline-lg text-headline-lg">Reports & Analytics</h1>
          <div className="flex p-1 bg-surface-container rounded-lg self-start">
            <button className="px-4 py-1.5 rounded-md bg-surface-card shadow-sm font-label-bold text-label-bold text-on-surface">This Month</button>
            <button className="px-4 py-1.5 rounded-md font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors">Last Month</button>
            <button className="px-4 py-1.5 rounded-md font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors">Custom Range</button>
          </div>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-2 md:grid-cols-3 gap-gutter-grid">
          <div className="bg-surface-card rounded-xl p-4 shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-outline-variant/30 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-income-green">
              <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
              <span className="font-label-sm text-label-sm">Income</span>
            </div>
            <div className="font-headline-md text-headline-md">$4,250.00</div>
          </div>

          <div className="bg-surface-card rounded-xl p-4 shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-outline-variant/30 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-expense-red">
              <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
              <span className="font-label-sm text-label-sm">Expense</span>
            </div>
            <div className="font-headline-md text-headline-md">$2,840.50</div>
          </div>

          <div className="bg-primary/5 rounded-xl p-4 border border-primary/10 flex flex-col gap-2 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-[18px]">account_balance_wallet</span>
              <span className="font-label-sm text-label-sm">Net Savings</span>
            </div>
            <div className="font-headline-md text-headline-md text-primary">$1,409.50</div>
          </div>
        </section>

        {/* Charts Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-grid">
          {/* Donut Chart Card */}
          <div className="bg-surface-card rounded-xl p-5 shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-outline-variant/30 flex flex-col gap-4">
            <h2 className="font-label-bold text-label-bold">Expense by Category</h2>
            <div className="relative aspect-square max-w-[200px] mx-auto w-full mt-2">
              <div className="absolute inset-0 rounded-full border-[24px] border-surface-container"></div>
              <div className="absolute inset-0 rounded-full border-[24px] border-transparent border-t-expense-red border-r-expense-red rotate-45"></div>
              <div className="absolute inset-0 rounded-full border-[24px] border-transparent border-b-credit-orange border-l-transparent rotate-[-15deg]"></div>
              <div className="absolute inset-0 rounded-full border-[24px] border-transparent border-l-secondary-container border-b-transparent rotate-[30deg]"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-label-sm text-label-sm text-text-secondary">Total</span>
                <span className="font-headline-md text-headline-md">$2.8k</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-expense-red"></div><span>Housing</span></div>
                <span className="font-medium">45%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-credit-orange"></div><span>Food</span></div>
                <span className="font-medium">30%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-secondary-container"></div><span>Transport</span></div>
                <span className="font-medium">25%</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-grid">
            {/* Bar Chart Card */}
            <div className="bg-surface-card rounded-xl p-5 shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-outline-variant/30 flex-1 flex flex-col">
              <h2 className="font-label-bold text-label-bold mb-4">Income vs Expense</h2>
              <div className="flex-1 flex items-end gap-4 h-32 mt-auto pb-2 border-b border-surface-variant">
                <div className="flex-1 flex items-end justify-center gap-1">
                  <div className="w-1/3 bg-income-green/80 rounded-t-sm h-[80%]"></div>
                  <div className="w-1/3 bg-expense-red/80 rounded-t-sm h-[40%]"></div>
                </div>
                <div className="flex-1 flex items-end justify-center gap-1">
                  <div className="w-1/3 bg-income-green/80 rounded-t-sm h-[60%]"></div>
                  <div className="w-1/3 bg-expense-red/80 rounded-t-sm h-[70%]"></div>
                </div>
                <div className="flex-1 flex items-end justify-center gap-1">
                  <div className="w-1/3 bg-income-green rounded-t-sm h-[90%]"></div>
                  <div className="w-1/3 bg-expense-red rounded-t-sm h-[50%]"></div>
                </div>
              </div>
              <div className="flex justify-between mt-2 font-label-sm text-label-sm text-text-secondary px-2">
                <span>Wk 1</span>
                <span>Wk 2</span>
                <span>Wk 3</span>
              </div>
            </div>

            {/* Line Chart Card */}
            <div className="bg-surface-card rounded-xl p-5 shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-outline-variant/30 flex-1 flex flex-col">
              <h2 className="font-label-bold text-label-bold mb-4">Daily Spend Trend</h2>
              <div className="flex-1 relative h-24 overflow-hidden mt-auto">
                <svg className="absolute bottom-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 30">
                  <defs>
                    <linearGradient id="primaryGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#003fb1"></stop>
                      <stop offset="100%" stopColor="#faf8ff" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <path d="M0,30 L0,20 Q10,15 20,25 T40,10 T60,20 T80,5 L100,15 L100,30 Z" fill="url(#primaryGradient)" opacity="0.2"></path>
                  <path d="M0,20 Q10,15 20,25 T40,10 T60,20 T80,5 L100,15" fill="none" stroke="#003fb1" strokeLinecap="round" strokeWidth="1.5"></path>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Ranked Categories */}
        <section className="bg-surface-card rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-outline-variant/30 overflow-hidden mb-8">
          <div className="p-4 border-b border-surface-variant flex justify-between items-center bg-surface-background">
            <h2 className="font-label-bold text-label-bold">Top Spending Categories</h2>
            <button className="font-label-sm text-label-sm text-primary hover:underline">View All</button>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center p-4 border-b border-surface-variant/50 hover:bg-surface-background/50 transition-colors">
              <div className="w-8 text-center font-label-bold text-text-secondary mr-2">1</div>
              <div className="w-10 h-10 rounded-full bg-expense-red/10 text-expense-red flex items-center justify-center mr-3">
                <span className="material-symbols-outlined">home</span>
              </div>
              <div className="flex-1">
                <div className="font-label-bold text-label-bold">Housing</div>
                <div className="w-full bg-surface-variant h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-expense-red h-full w-[45%]"></div>
                </div>
              </div>
              <div className="text-right ml-4">
                <div className="font-label-bold text-label-bold">$1,250.00</div>
                <div className="font-label-sm text-label-sm text-text-secondary">45%</div>
              </div>
            </div>

            <div className="flex items-center p-4 border-b border-surface-variant/50 hover:bg-surface-background/50 transition-colors">
              <div className="w-8 text-center font-label-bold text-text-secondary mr-2">2</div>
              <div className="w-10 h-10 rounded-full bg-credit-orange/10 text-credit-orange flex items-center justify-center mr-3">
                <span className="material-symbols-outlined">restaurant</span>
              </div>
              <div className="flex-1">
                <div className="font-label-bold text-label-bold">Food & Dining</div>
                <div className="w-full bg-surface-variant h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-credit-orange h-full w-[30%]"></div>
                </div>
              </div>
              <div className="text-right ml-4">
                <div className="font-label-bold text-label-bold">$850.25</div>
                <div className="font-label-sm text-label-sm text-text-secondary">30%</div>
              </div>
            </div>

            <div className="flex items-center p-4 hover:bg-surface-background/50 transition-colors">
              <div className="w-8 text-center font-label-bold text-text-secondary mr-2">3</div>
              <div className="w-10 h-10 rounded-full bg-secondary-container/10 text-secondary-container flex items-center justify-center mr-3">
                <span className="material-symbols-outlined">directions_car</span>
              </div>
              <div className="flex-1">
                <div className="font-label-bold text-label-bold">Transportation</div>
                <div className="w-full bg-surface-variant h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-secondary-container h-full w-[25%]"></div>
                </div>
              </div>
              <div className="text-right ml-4">
                <div className="font-label-bold text-label-bold">$420.00</div>
                <div className="font-label-sm text-label-sm text-text-secondary">25%</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};