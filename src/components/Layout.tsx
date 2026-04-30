import React from 'react';
import { BottomNavBar } from './BottomNavBar';

interface LayoutProps {
  children: React.ReactNode;
  showBottomNav?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, showBottomNav = true }) => {
  return (
    <div className={`flex flex-col min-h-screen ${showBottomNav ? 'pb-32' : 'pb-8'}`}>
      {children}
      {showBottomNav && <BottomNavBar />}
    </div>
  );
};
