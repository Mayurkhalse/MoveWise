import React from 'react';

export default function MapView({ children, className = '' }) {
  return (
    <div className={`relative bg-paper border border-line-200 rounded overflow-hidden flex items-center justify-center ${className}`}>
      {children}
    </div>
  );
}
