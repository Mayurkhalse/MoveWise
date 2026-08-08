import React from 'react';

export default function MultiLegSummary({ legs }) {
  if (legs.length === 0) return null;

  const totalCost = legs.reduce((acc, curr) => acc + curr.cost, 0);
  const totalDuration = "38 min"; // Mock summary duration

  return (
    <div className="bg-paper border border-line-200 rounded p-4 flex justify-between items-center text-xs font-mono">
      <div>
        <span className="text-ink-600 block">Total Est Cost</span>
        <span className="font-bold text-sm text-ink-900">₹{totalCost}</span>
      </div>
      <div>
        <span className="text-ink-600 block">Est Duration</span>
        <span className="font-bold text-sm text-ink-900">{totalDuration}</span>
      </div>
    </div>
  );
}
