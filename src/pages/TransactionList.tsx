import React from 'react';
import { TopAppBar } from '../components/TopAppBar';
import { Layout } from '../components/Layout';

export const TransactionList: React.FC = () => {
  return (
    <Layout>
      <TopAppBar title="Wealth" showBack={false} />

      <main className="px-container-margin py-stack-md max-w-4xl mx-auto">
        <section className="mb-stack-lg">
          <div className="glass-surface premium-shadow rounded-[20px] p-4 flex items-center gap-3">
            <span className="material-symbols-outlined text-outline">search</span>
            <input className="bg-transparent border-none focus:ring-0 w-full font-body-medium text-on-surface placeholder:text-outline-variant outline-none" placeholder="Search transactions..." type="text"/>
            <button className="material-symbols-outlined text-secondary hover:opacity-80 transition-opacity">tune</button>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-stack-md mb-stack-lg">
          <div className="md:col-span-2 glass-surface premium-shadow rounded-[24px] p-6 flex flex-col justify-between h-48 relative overflow-hidden">
            <div className="z-10">
              <p className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Total Spending</p>
              <h2 className="font-balance-display text-balance-display text-primary">$4,285.50</h2>
            </div>
            <div className="z-10 flex gap-2">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold">↑ 12% vs last month</span>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
          </div>

          <div className="glass-surface premium-shadow rounded-[24px] p-6 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-tertiary icon-fill">insights</span>
            </div>
            <p className="font-body-medium text-on-surface-variant">Savings Goal</p>
            <p className="font-headline-title text-headline-title text-tertiary">85%</p>
          </div>
        </section>

        <section className="space-y-stack-lg">
          <div>
            <h3 className="font-label-bold text-label-bold text-outline uppercase tracking-[0.1em] mb-4 ml-2">Today, Oct 24</h3>
            <div className="space-y-3">
              <div className="glass-surface premium-shadow rounded-[20px] p-4 flex items-center justify-between hover:scale-[1.01] transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-fixed-dim flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary icon-fill">shopping_bag</span>
                  </div>
                  <div>
                    <p className="font-body-large text-body-large text-on-surface font-bold">Apple Store</p>
                    <p className="font-body-medium text-on-surface-variant text-xs">Electronics • 2:15 PM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-headline-title text-lg text-error">-$1,299.00</p>
                  <span className="text-[10px] text-outline-variant font-bold uppercase">Expense</span>
                </div>
              </div>

              <div className="glass-surface premium-shadow rounded-[20px] p-4 flex items-center justify-between hover:scale-[1.01] transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-on-tertiary-container/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-tertiary icon-fill">restaurant</span>
                  </div>
                  <div>
                    <p className="font-body-large text-body-large text-on-surface font-bold">Blue Bottle Coffee</p>
                    <p className="font-body-medium text-on-surface-variant text-xs">Dining • 9:41 AM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-headline-title text-lg text-error">-$6.50</p>
                  <span className="text-[10px] text-outline-variant font-bold uppercase">Expense</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-label-bold text-label-bold text-outline uppercase tracking-[0.1em] mb-4 ml-2">Yesterday, Oct 23</h3>
            <div className="space-y-3">
              <div className="glass-surface premium-shadow rounded-[20px] p-4 flex items-center justify-between hover:scale-[1.01] transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
                    <span className="material-symbols-outlined text-green-700 icon-fill">account_balance</span>
                  </div>
                  <div>
                    <p className="font-body-large text-body-large text-on-surface font-bold">Salary Deposit</p>
                    <p className="font-body-medium text-on-surface-variant text-xs">Income • 08:00 AM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-headline-title text-lg text-green-600">+$5,400.00</p>
                  <span className="text-[10px] text-outline-variant font-bold uppercase">Income</span>
                </div>
              </div>

              <div className="glass-surface premium-shadow rounded-[20px] p-4 flex items-center justify-between hover:scale-[1.01] transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-fixed-dim flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary icon-fill">directions_car</span>
                  </div>
                  <div>
                    <p className="font-body-large text-body-large text-on-surface font-bold">Uber Trip</p>
                    <p className="font-body-medium text-on-surface-variant text-xs">Transport • 11:20 PM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-headline-title text-lg text-error">-$24.80</p>
                  <span className="text-[10px] text-outline-variant font-bold uppercase">Expense</span>
                </div>
              </div>

              <div className="glass-surface premium-shadow rounded-[20px] p-4 flex items-center justify-between hover:scale-[1.01] transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined text-tertiary icon-fill">fitness_center</span>
                  </div>
                  <div>
                    <p className="font-body-large text-body-large text-on-surface font-bold">Equinox Gym</p>
                    <p className="font-body-medium text-on-surface-variant text-xs">Health • 6:00 PM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-headline-title text-lg text-error">-$215.00</p>
                  <span className="text-[10px] text-outline-variant font-bold uppercase">Expense</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <button className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-secondary to-secondary-container text-white rounded-2xl shadow-xl flex items-center justify-center active:scale-95 duration-200 z-50 md:hidden">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </Layout>
  );
};
