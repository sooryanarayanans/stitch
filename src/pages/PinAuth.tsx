import React from 'react';

export const PinAuth: React.FC = () => {
  return (
    <div className="bg-surface text-on-surface font-body-medium min-h-screen flex flex-col items-center justify-between p-container-margin overflow-hidden relative">
      <header className="w-full max-w-md flex justify-between items-center py-stack-md z-10">
        <div className="flex items-center gap-2">
          <span className="text-xl font-extrabold tracking-tight text-secondary">TrackerSpend</span>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant">
          <span className="material-symbols-outlined text-xl">shield</span>
          <span className="font-label-bold text-label-bold">SECURE MODE</span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md flex flex-col items-center justify-center space-y-stack-lg z-10">
        <div className="text-center space-y-stack-sm mb-stack-lg">
          <div className="inline-flex items-center justify-center w-20 h-20 glass-panel rounded-full shadow-lg mb-stack-md">
            <span className="material-symbols-outlined text-secondary text-4xl icon-fill">lock</span>
          </div>
          <h1 className="font-headline-title text-headline-title text-on-surface">Welcome back</h1>
          <p className="font-body-medium text-body-medium text-on-surface-variant">Please enter your secure PIN</p>
        </div>

        <div className="flex space-x-6 mb-stack-lg">
          <div className="w-4 h-4 rounded-full bg-secondary shadow-[0_0_12px_rgba(0,88,188,0.4)]"></div>
          <div className="w-4 h-4 rounded-full bg-secondary shadow-[0_0_12px_rgba(0,88,188,0.4)]"></div>
          <div className="w-4 h-4 rounded-full border-2 border-outline-variant bg-surface-container-low"></div>
          <div className="w-4 h-4 rounded-full border-2 border-outline-variant bg-surface-container-low"></div>
        </div>

        <div className="grid grid-cols-3 gap-6 w-full max-w-[320px]">
          <button className="w-20 h-20 glass-panel rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:bg-white/90 active:scale-95">
            <span className="text-2xl font-bold font-balance-display text-on-surface">1</span>
          </button>
          <button className="w-20 h-20 glass-panel rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:bg-white/90 active:scale-95">
            <span className="text-2xl font-bold font-balance-display text-on-surface">2</span>
            <span className="text-[10px] text-on-surface-variant font-label-bold uppercase">abc</span>
          </button>
          <button className="w-20 h-20 glass-panel rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:bg-white/90 active:scale-95">
            <span className="text-2xl font-bold font-balance-display text-on-surface">3</span>
            <span className="text-[10px] text-on-surface-variant font-label-bold uppercase">def</span>
          </button>
          <button className="w-20 h-20 glass-panel rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:bg-white/90 active:scale-95">
            <span className="text-2xl font-bold font-balance-display text-on-surface">4</span>
            <span className="text-[10px] text-on-surface-variant font-label-bold uppercase">ghi</span>
          </button>
          <button className="w-20 h-20 glass-panel rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:bg-white/90 active:scale-95">
            <span className="text-2xl font-bold font-balance-display text-on-surface">5</span>
            <span className="text-[10px] text-on-surface-variant font-label-bold uppercase">jkl</span>
          </button>
          <button className="w-20 h-20 glass-panel rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:bg-white/90 active:scale-95">
            <span className="text-2xl font-bold font-balance-display text-on-surface">6</span>
            <span className="text-[10px] text-on-surface-variant font-label-bold uppercase">mno</span>
          </button>
          <button className="w-20 h-20 glass-panel rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:bg-white/90 active:scale-95">
            <span className="text-2xl font-bold font-balance-display text-on-surface">7</span>
            <span className="text-[10px] text-on-surface-variant font-label-bold uppercase">pqrs</span>
          </button>
          <button className="w-20 h-20 glass-panel rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:bg-white/90 active:scale-95">
            <span className="text-2xl font-bold font-balance-display text-on-surface">8</span>
            <span className="text-[10px] text-on-surface-variant font-label-bold uppercase">tuv</span>
          </button>
          <button className="w-20 h-20 glass-panel rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:bg-white/90 active:scale-95">
            <span className="text-2xl font-bold font-balance-display text-on-surface">9</span>
            <span className="text-[10px] text-on-surface-variant font-label-bold uppercase">wxyz</span>
          </button>
          <button className="w-20 h-20 flex items-center justify-center text-on-surface-variant hover:text-secondary transition-colors">
            <span className="font-label-bold text-label-bold uppercase">Emergency</span>
          </button>
          <button className="w-20 h-20 glass-panel rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:bg-white/90 active:scale-95">
            <span className="text-2xl font-bold font-balance-display text-on-surface">0</span>
          </button>
          <button className="w-20 h-20 flex items-center justify-center text-on-surface-variant hover:text-error transition-colors active:scale-95">
            <span className="material-symbols-outlined text-2xl">backspace</span>
          </button>
        </div>
      </main>

      <footer className="w-full max-w-md pb-stack-lg flex flex-col items-center space-y-6 z-10">
        <button className="flex flex-col items-center gap-2 group">
          <div className="w-16 h-16 rounded-full flex items-center justify-center bg-secondary text-on-primary shadow-lg group-active:scale-95 transition-transform duration-200">
            <span className="material-symbols-outlined text-3xl">fingerprint</span>
          </div>
          <span className="font-label-bold text-label-bold text-secondary tracking-widest uppercase">Use Biometrics</span>
        </button>
      </footer>

      <div className="fixed top-[-10%] right-[-10%] w-[300px] h-[300px] rounded-full bg-primary/5 blur-[80px] -z-10"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[100px] -z-10"></div>
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden -z-20">
        <img className="w-full h-full object-cover grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQ188KwdSzFJdqKci8jYTq0G9uf7YY_H862jBRpjxQP9sehd3Nah8BaSq035Dbgwlhe3Me3OQ8odezYy9k9s4GI1C_YPB1gxk-peCaDLe2oyFDRoOij7ANUviVrclgaQTHlhayFQfCEWy5uOHwfYQJtRKcR8RCcLfyEPXCNtSre42vmKCe2uV8m6uGmRmiooFGnjYSp4XgCpiKD4BpiwJ8J0tXKrR73pY04245J5rVACsS_X-NtHVsR7GnyGWBHCK_E_4lUznq9ri1"/>
      </div>
    </div>
  );
};
