import React from 'react';

export default function LegSelector({ legs, onFindCarpool }) {
  if (legs.length === 0) return null;

  return (
    <div className="mt-6 pt-6 border-t border-line-200 space-y-4">
      <h3 className="text-sm font-bold text-ink-900">Recommended Route Plan</h3>
      
      <div className="relative pl-8 space-y-6">
        {/* Signature vertical Route Line */}
        <div className="absolute left-3 top-2 bottom-2 w-0.5 border-l-2 border-dashed border-signal-600"></div>

        {legs.map((leg) => (
          <div key={leg.id} className="relative">
            {/* Station node dot */}
            <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-surface border-2 border-signal-600"></div>
            
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono font-bold text-signal-600 bg-signal-100 px-2 py-0.5 rounded uppercase">{leg.mode}</span>
                <p className="text-sm font-bold text-ink-900 mt-1">{leg.desc}</p>
                <p className="text-xs text-ink-600">{leg.startLoc} → {leg.endLoc}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-ink-900 block">{leg.duration}</span>
                <span className="text-xs text-ink-600 font-mono">₹{leg.cost}</span>
              </div>
            </div>

            {leg.carpoolPossible && (
              <div className="mt-3 bg-signal-100 border border-signal-600/20 p-3 rounded-md flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-signal-600">Action Required</span>
                  <p className="text-xs text-ink-900">Get match proposals for the carpool segment</p>
                </div>
                <button 
                  onClick={onFindCarpool}
                  className="bg-signal-600 text-surface text-xs font-bold px-3 py-1.5 rounded-md"
                >
                  Find Matches
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
