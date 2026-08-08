import React from 'react';

export default function Loader({ className = '' }) {
  return (
    <div className={`shimmer h-4 rounded ${className}`}></div>
  );
}
