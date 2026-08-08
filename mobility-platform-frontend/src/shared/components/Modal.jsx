import React from 'react';

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 backdrop-blur-sm p-4">
      <div className="bg-surface border border-line-200 shadow-card rounded-lg max-w-md w-full p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center border-b border-line-200 pb-2">
          <h3 className="font-display font-bold text-lg text-ink-900">{title}</h3>
          <button 
            onClick={onClose} 
            className="text-ink-300 hover:text-ink-900 text-xl font-bold font-mono leading-none"
          >
            ×
          </button>
        </div>
        <div>
          {children}
        </div>
      </div>
    </div>
  );
}
