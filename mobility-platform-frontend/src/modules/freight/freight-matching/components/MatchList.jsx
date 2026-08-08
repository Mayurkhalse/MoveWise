import React from 'react';
import Button from '../../../../shared/components/Button';

export default function MatchList({ matches, onBook }) {
  return (
    <div className="space-y-2">
      {matches.map((m) => (
        <div key={m.id} className="bg-surface p-3 rounded border border-line-200 flex justify-between items-center">
          <div>
            <span className="font-bold text-xs text-ink-900">{m.truckNumber}</span>
            <span className="text-[10px] text-ink-600 block">{m.overlap_percentage}% route overlap</span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-ink-900 font-mono">₹{m.price}</span>
            <Button 
              onClick={() => onBook(m)}
              className="text-[10px] font-bold px-2.5 py-1.5"
            >
              Book Now
            </Button>
          </div>
        </div>
      ))}
      {matches.length === 0 && (
        <p className="text-xs text-ink-600">No empty leg matches found for this load.</p>
      )}
    </div>
  );
}
