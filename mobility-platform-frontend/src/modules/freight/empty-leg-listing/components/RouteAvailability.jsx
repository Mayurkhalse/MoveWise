import React from 'react';

export default function RouteAvailability({ emptyLegs }) {
  return (
    <div className="pt-4 border-t border-line-200 space-y-2">
      <h4 className="text-xs font-bold text-ink-900">Current Empty Legs Listing</h4>
      {emptyLegs.map((el, i) => (
        <div key={i} className="flex justify-between items-center text-xs bg-paper p-2.5 rounded border border-line-200">
          <div>
            <span className="font-bold text-ink-900 block">{el.truckNumber}</span>
            <span className="text-ink-600">{el.origin} → {el.destination}</span>
          </div>
          <span className="font-mono text-ink-600">{el.capacity} kg</span>
        </div>
      ))}
      {emptyLegs.length === 0 && (
        <p className="text-[11px] text-ink-600 text-center py-2">No empty legs listed.</p>
      )}
    </div>
  );
}
