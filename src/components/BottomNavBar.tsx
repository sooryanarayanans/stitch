import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const BottomNavBar: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  const isActive = (route: string) => path === route;

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50 glass-surface rounded-[28px] py-3 px-6 shadow-[0_8px_32px_rgba(0,88,188,0.12)] flex justify-between items-center">
      <Link to="/" className={`p-2 transition-all ${isActive('/') ? 'text-blue-700 bg-blue-50/50 rounded-xl' : 'text-slate-400 hover:bg-white/50 rounded-xl'}`}>
        <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/') ? "'FILL' 1" : "'FILL' 0" }}>home</span>
      </Link>
      <Link to="/transactions" className={`p-2 transition-all ${isActive('/transactions') ? 'text-blue-700 bg-blue-50/50 rounded-xl' : 'text-slate-400 hover:bg-white/50 rounded-xl'}`}>
        <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/transactions') ? "'FILL' 1" : "'FILL' 0" }}>account_balance_wallet</span>
      </Link>

      {/* Center Add FAB */}
      <Link to="/add" className="w-14 h-14 premium-gradient rounded-full flex items-center justify-center text-white shadow-lg -mt-12 border-4 border-surface active:scale-90 transition-transform duration-300">
        <span className="material-symbols-outlined text-3xl">add</span>
      </Link>

      <Link to="/friends" className={`p-2 transition-all ${isActive('/friends') ? 'text-blue-700 bg-blue-50/50 rounded-xl' : 'text-slate-400 hover:bg-white/50 rounded-xl'}`}>
        <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/friends') ? "'FILL' 1" : "'FILL' 0" }}>group</span>
      </Link>
      <Link to="/reports" className={`p-2 transition-all ${isActive('/reports') || isActive('/insights') ? 'text-blue-700 bg-blue-50/50 rounded-xl' : 'text-slate-400 hover:bg-white/50 rounded-xl'}`}>
        <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/reports') || isActive('/insights') ? "'FILL' 1" : "'FILL' 0" }}>insert_chart</span>
      </Link>
    </nav>
  );
};
