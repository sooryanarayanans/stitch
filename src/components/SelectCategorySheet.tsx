import React, { useState } from 'react';

interface SelectCategorySheetProps {
  onClose: () => void;
  onSelect?: (category: string) => void;
}

export const SelectCategorySheet: React.FC<SelectCategorySheetProps> = ({ onClose, onSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>('Food & Dining');

  const categories = [
    { name: 'Charity', icon: '🤝' },
    { name: 'Clothing', icon: '👕' },
    { name: 'EMI', icon: '🏦' },
    { name: 'Education', icon: '🎓' },
    { name: 'Electronics', icon: '💻' },
    { name: 'Entertainment', icon: '🍿' },
    { name: 'Fees', icon: '📝' },
    { name: 'Food & Dining', icon: '🍔' },
    { name: 'Fuel', icon: '⛽' },
    { name: 'Gifts', icon: '🎁' },
    { name: 'Groceries', icon: '🛒' },
    { name: 'Health', icon: '⚕️' },
    { name: 'Housing', icon: '🏠' },
    { name: 'Insurance', icon: '🛡️' },
    { name: 'Investment', icon: '📈' },
    { name: 'Others', icon: '📦' },
    { name: 'Salary', icon: '💰' },
    { name: 'Shopping', icon: '🛍️' },
    { name: 'Transport', icon: '🚌' },
    { name: 'Travel', icon: '✈️' },
  ];

  const handleSelect = (category: string) => {
    setSelectedCategory(category);
    if (onSelect) {
      onSelect(category);
    }
    setTimeout(() => {
      onClose();
    }, 200);
  };

  return (
    <>
      {/* Modal Overlay */}
      <div
        className="absolute inset-0 bg-on-surface/40 backdrop-blur-[2px] z-50 transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Bottom Sheet Container */}
      <div className="absolute bottom-0 left-0 w-full bg-surface-card rounded-t-[32px] z-[60] flex flex-col shadow-[0_-12px_40px_rgba(0,0,0,0.1)] transform transition-transform duration-300 translate-y-0 h-[751px] max-h-[800px] md:max-w-md md:left-1/2 md:-translate-x-1/2">
        {/* Handle */}
        <div className="w-full flex justify-center pt-4 pb-2 shrink-0">
          <div className="w-12 h-1.5 bg-surface-variant rounded-full"></div>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-margin-page pb-4 pt-2 border-b border-surface-container shrink-0">
          <h2 className="font-headline-md text-headline-md text-on-surface">Select Category</h2>
          <button
            className="w-8 h-8 flex items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-variant transition-colors"
            onClick={onClose}
          >
            <span className="material-symbols-outlined text-[20px]" data-icon="close">close</span>
          </button>
        </div>

        {/* Scrollable Content - Category Grid */}
        <div className="flex-1 overflow-y-auto sheet-scroll p-margin-page pb-12">
          <div className="grid grid-cols-4 gap-x-4 gap-y-6">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => handleSelect(cat.name)}
                  className="flex flex-col items-center gap-2 group active:scale-95 transition-transform relative"
                >
                  <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center text-[28px] transition-colors ${isSelected ? 'bg-primary shadow-[0_4px_12px_rgba(0,63,177,0.3)]' : 'bg-surface-container group-hover:bg-surface-container-high'}`}>
                    {cat.icon}
                  </div>
                  <span className={`font-label-sm text-label-sm text-center w-full truncate px-1 ${isSelected ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>
                    {cat.name}
                  </span>
                  {isSelected && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary border-2 border-surface-card rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-[10px] text-white font-bold" data-icon="check" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};