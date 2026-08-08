import React from 'react';
import { Footprints, Train, Car, Bus, ArrowRight } from 'lucide-react';

export default function LegSelector({ legs, onFindCarpool }) {
  if (!legs || legs.length === 0) return null;

  const getModeIcon = (mode) => {
    switch(mode.toLowerCase()) {
      case 'walk': return <Footprints className="w-4 h-4 text-amber-600" />;
      case 'metro': return <Train className="w-4 h-4 text-blue-600" />;
      case 'bus': return <Bus className="w-4 h-4 text-emerald-600" />;
      case 'carpool': return <Car className="w-4 h-4 text-indigo-600" />;
      default: return <ArrowRight className="w-4 h-4 text-slate-600" />;
    }
  };

  const getModeBadgeClass = (mode) => {
    switch(mode.toLowerCase()) {
      case 'walk': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'metro': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'bus': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'carpool': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="mt-6 pt-5 border-t border-slate-100 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
          Recommended Multi-Modal Plan
        </h3>
        <span className="text-xs font-mono text-slate-500">{legs.length} Journey Segments</span>
      </div>
      
      <div className="relative pl-7 space-y-5">
        {/* Signature vertical Route Line */}
        <div className="absolute left-3 top-3 bottom-3 w-0.5 border-l-2 border-dashed border-blue-500/50"></div>

        {legs.map((leg) => (
          <div key={leg.id} className="relative group">
            {/* Station node dot */}
            <div className="absolute -left-[27px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-blue-600 shadow-sm flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
            </div>
            
            <div className="bg-slate-50/70 group-hover:bg-blue-50/40 p-3.5 rounded-xl border border-slate-200/70 transition-all duration-150">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${getModeBadgeClass(leg.mode)} uppercase`}>
                      {getModeIcon(leg.mode)}
                      {leg.mode}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 mt-1.5">{leg.desc}</p>
                  <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1 font-medium">
                    <span>{leg.startLoc}</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                    <span>{leg.endLoc}</span>
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-slate-900 block">{leg.duration}</span>
                  <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md inline-block mt-1">
                    ₹{leg.cost}
                  </span>
                </div>
              </div>

              {leg.carpoolPossible && (
                <div className="mt-3 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 p-3 rounded-xl flex justify-between items-center shadow-xs">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 block">Shared-Leg Matching</span>
                    <p className="text-xs text-slate-700 font-medium">Find matching commuters on this segment</p>
                  </div>
                  <button 
                    onClick={onFindCarpool}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow-sm hover:shadow transition-all flex items-center gap-1.5"
                  >
                    <Car className="w-3.5 h-3.5" />
                    Find Carpool Matches
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
