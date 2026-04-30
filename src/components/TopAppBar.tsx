import React from 'react';


interface TopAppBarProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  showNotifications?: boolean;
  showProfile?: boolean;
  className?: string;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  title = 'Wealth',
  showBack = false,
  onBack,
  showNotifications = true,
  showProfile = true,
  className = '',
}) => {
  return (
    <header className={`sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-white/40 px-6 py-4 flex justify-between items-center ${className}`}>
      <div className="flex items-center gap-3">
        {showBack && (
          <button onClick={onBack} className="p-2 -ml-2 text-primary hover:bg-surface-container rounded-full transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        )}
        {!showBack && showProfile && (
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20 bg-surface-container-highest">
            <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALzPTdWFnl5ZBnAIii2amfnd14rYR_b4-hGKScEguZ2OiCheZsPs9E-wYJtboM1oonfu00cBfZmLKdXntN6INnT4A4gXVtR8cmDS3UHXUFCTtlCP-QNf_GhbkVXWXE4fvxrCPCFAdgSWRI3RikdI4MSMcB4LdZN9wIPoVKmN2EN1ioiZ1R56LzVTfWyJpoeWt2Myr1kqA0r-3FT3jVrY1JNj7RTq83PE0ZVq7mCT-sc-oH7fyDWDhA1phrwXNUONPdcJzYXlGthxUL" />
          </div>
        )}
        <span className="font-manrope font-bold text-lg tracking-tight text-primary">{title}</span>
      </div>
      <div className="flex items-center gap-4">
        {showNotifications && (
          <button className="p-2 text-primary hover:opacity-80 transition-opacity active:scale-95 duration-200">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        )}
        {showBack && showProfile && (
          <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/20 bg-surface-container-highest">
            <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALzPTdWFnl5ZBnAIii2amfnd14rYR_b4-hGKScEguZ2OiCheZsPs9E-wYJtboM1oonfu00cBfZmLKdXntN6INnT4A4gXVtR8cmDS3UHXUFCTtlCP-QNf_GhbkVXWXE4fvxrCPCFAdgSWRI3RikdI4MSMcB4LdZN9wIPoVKmN2EN1ioiZ1R56LzVTfWyJpoeWt2Myr1kqA0r-3FT3jVrY1JNj7RTq83PE0ZVq7mCT-sc-oH7fyDWDhA1phrwXNUONPdcJzYXlGthxUL" />
          </div>
        )}
      </div>
    </header>
  );
};
