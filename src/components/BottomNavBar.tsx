import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const BottomNavBar: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  const isActive = (route: string) => path === route;

  const navItems = [
    { name: 'Home', icon: 'home', route: '/' },
    { name: 'Transactions', icon: 'account_balance_wallet', route: '/transactions' },
    { name: 'People', icon: 'group', route: '/people' },
    { name: 'Reports', icon: 'bar_chart', route: '/reports' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-safe pt-2 bg-white dark:bg-gray-950 full-width border-t rounded-t-2xl border-gray-100 dark:border-gray-800 shadow-[0_-4px_16px_rgba(0,0,0,0.04)] md:hidden">
      {navItems.map((item) => (
        <Link
          key={item.name}
          to={item.route}
          className={`flex flex-col items-center justify-center px-4 py-1 active:scale-90 transition-all duration-150 ${isActive(item.route) ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-xl' : 'text-gray-400 dark:text-gray-500 hover:text-blue-500 dark:hover:text-blue-300'}`}
        >
          <span className="material-symbols-outlined mb-1 text-[24px]" style={{ fontVariationSettings: isActive(item.route) ? "'FILL' 1" : "'FILL' 0" }}>{item.icon}</span>
          <span className="font-['Inter'] text-[10px] font-medium">{item.name}</span>
        </Link>
      ))}
    </nav>
  );
};