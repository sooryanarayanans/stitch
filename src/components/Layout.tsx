import React from 'react';
import { BottomNavBar } from './BottomNavBar';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  showBottomNav?: boolean;
  showFab?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  showBottomNav = true,
  showFab = false
}) => {
  return (
    <div className="bg-surface-background text-text-primary font-body-md text-body-md antialiased min-h-screen relative">
      {children}

      {showFab && (
        <Link
          to="/add"
          className="fixed bottom-[88px] right-4 w-14 h-14 bg-primary text-on-primary rounded-full shadow-[0_8px_16px_rgba(0,63,177,0.3)] flex items-center justify-center z-40 active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined text-[28px]" data-icon="add">add</span>
        </Link>
      )}

      {showBottomNav && <BottomNavBar />}
    </div>
  );
};