import React from 'react';

interface TopAppBarProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  showSettings?: boolean;
  showProfile?: boolean;
  className?: string;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  title = 'Lucid Finance',
  showBack = false,
  onBack,
  showSettings = true,
  showProfile = true,
  className = '',
}) => {
  return (
    <header className={`sticky top-0 z-50 flex items-center justify-between px-4 py-3 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 ${className}`}>
      <div className="flex items-center gap-3">
        {showBack ? (
          <>
            <button aria-label="Go back" onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors active:scale-95 duration-200">
              <span className="material-symbols-outlined text-text-primary">arrow_back</span>
            </button>
            <h1 className="font-headline-md text-headline-md text-text-primary text-center absolute left-1/2 -translate-x-1/2">
              {title}
            </h1>
          </>
        ) : (
          <>
            {showProfile && (
              <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden">
                <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfngBzQS1j-R_MXV9AHd-3ifZYVIj8wYpQfnzNz1VIZFuu2HcA4mVraVPF-Gll6sPS6lRIaUsFYHmieyHSxaHqY88Rx9_kXSTonuUf1iPC7uaatgu18lTjRg8Ia-HjdMD5el3PEMM9439wN7MSUkL0cYfQEOlK5FBUey4dFTqqKi-G3seQ4q5BHbqgmf-I1Vcgwo4ultxnJJ5K1rOdzSZv80O-xxv-DnMWX2eOJB_cm_dubR2d3wsr4X81C3fCJoo2OfzhUB9Xb6M" />
              </div>
            )}
            <h1 className="text-xl font-black text-blue-700 dark:text-blue-400 tracking-tighter">{title}</h1>
          </>
        )}
      </div>

      {showSettings ? (
        <button className="w-10 h-10 flex items-center justify-center text-blue-600 dark:text-blue-500 hover:opacity-80 transition-opacity active:scale-95 transition-transform duration-200">
          <span className="material-symbols-outlined" data-icon="settings">settings</span>
        </button>
      ) : showBack ? (
        <div className="w-10 h-10"></div>
      ) : null}
    </header>
  );
};