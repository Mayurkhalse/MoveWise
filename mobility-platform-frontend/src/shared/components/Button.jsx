import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyle = 'px-4 py-2 rounded-md font-semibold text-sm transition-all duration-100 flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2';
  
  const variants = {
    primary: 'bg-signal-600 text-surface hover:bg-blue-700 focus-visible:outline-signal-600',
    secondary: 'bg-surface text-ink-600 border border-line-200 hover:text-ink-900 focus-visible:outline-ink-900',
    destructive: 'bg-safety-600 text-surface hover:bg-red-700 focus-visible:outline-safety-600',
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
}
