import React from 'react';

interface AddPersonDialogProps {
  onClose: () => void;
}

export const AddPersonDialog: React.FC<AddPersonDialogProps> = ({ onClose }) => {
  return (
    <>
      {/* Scrim / Overlay Background */}
      <div
        className="fixed inset-0 bg-black/40 z-40 backdrop-blur-[2px] transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Bottom Sheet Container */}
      <div className="fixed bottom-0 left-0 w-full md:max-w-md md:left-1/2 md:-translate-x-1/2 bg-surface-card rounded-t-[1.5rem] md:rounded-[1.5rem] md:mb-4 z-50 flex flex-col pt-3 pb-6 px-margin-page shadow-[0_-8px_32px_rgba(0,0,0,0.12)] max-h-[795px] overflow-y-auto">
        {/* Handle Bar (Subtle top indicator) */}
        <div className="w-12 h-1.5 bg-surface-variant rounded-full mx-auto mb-stack-lg"></div>

        {/* Header */}
        <div className="flex items-center justify-center mb-stack-lg relative">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Add Person</h2>
        </div>

        {/* Content Canvas */}
        <div className="flex-1 flex flex-col">
          {/* Avatar Placeholder Section */}
          <div className="flex justify-center mb-stack-lg">
            <button className="relative w-24 h-24 rounded-full bg-surface-container flex items-center justify-center border-2 border-dashed border-outline-variant hover:bg-surface-container-high hover:border-primary transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface-card" type="button">
              <span className="material-symbols-outlined text-[32px] text-on-surface-variant group-hover:text-primary transition-colors">photo_camera</span>
            </button>
          </div>

          {/* Form Fields */}
          <form className="flex flex-col gap-stack-lg" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            {/* Full Name Input (Required) */}
            <div className="flex flex-col gap-2">
              <label className="font-label-bold text-label-bold text-on-surface-variant" htmlFor="fullName">
                Full Name <span className="text-error">*</span>
              </label>
              <div className="relative">
                <input className="w-full h-14 px-4 rounded-xl border border-outline bg-transparent font-body-lg text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-outline-variant transition-colors" id="fullName" placeholder="Enter full name" required type="text" />
              </div>
            </div>

            {/* Phone Number Input (Optional) */}
            <div className="flex flex-col gap-2">
              <label className="font-label-bold text-label-bold text-on-surface-variant flex justify-between" htmlFor="phoneNumber">
                Phone Number
                <span className="font-body-md text-body-md text-outline-variant font-normal">Optional</span>
              </label>
              <div className="relative">
                <input className="w-full h-14 px-4 rounded-xl border border-outline bg-transparent font-body-lg text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-outline-variant transition-colors" id="phoneNumber" placeholder="+1 (000) 000-0000" type="tel" />
              </div>
            </div>

            {/* Relationship Dropdown */}
            <div className="flex flex-col gap-2">
              <label className="font-label-bold text-label-bold text-on-surface-variant" htmlFor="relationship">
                Relationship
              </label>
              <div className="relative">
                <select className="w-full h-14 px-4 pr-12 appearance-none rounded-xl border border-outline bg-transparent font-body-lg text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors cursor-pointer" id="relationship">
                  <option value="friend">Friend</option>
                  <option value="family">Family</option>
                  <option value="colleague">Colleague</option>
                  <option value="other">Other</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined">expand_more</span>
                </div>
              </div>
            </div>

            {/* Spacer to push actions to bottom if content is short */}
            <div className="mt-4"></div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-stack-sm mt-auto pt-4">
              <button className="w-full h-14 bg-primary text-on-primary font-label-bold text-label-bold rounded-xl shadow-sm hover:bg-surface-tint active:scale-[0.98] transition-all duration-200 flex items-center justify-center" type="submit">
                Add Person
              </button>
              <button
                className="w-full h-12 text-primary font-label-bold text-label-bold rounded-xl hover:bg-primary-fixed hover:text-on-primary-fixed-variant active:scale-[0.98] transition-all duration-200 flex items-center justify-center"
                type="button"
                onClick={onClose}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};