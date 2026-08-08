import React from 'react';

export default function LoadCard({ load, children }) {
  return (
    <div className="bg-paper p-4 rounded-lg border border-line-200 space-y-3">
      <div className="flex justify-between items-start">
        <div>
          <span className="text-[10px] font-mono font-bold text-signal-600 bg-signal-100 px-2 py-0.5 rounded uppercase">LOAD POSTED</span>
          <h3 className="font-bold text-sm text-ink-900 mt-1">{load.cargo} ({load.weight} kg)</h3>
          <p className="text-xs text-ink-600">{load.origin} → {load.destination}</p>
        </div>
      </div>
      {children}
    </div>
  );
}
