import React from 'react';
import { Truck, ArrowRight } from 'lucide-react';

export default function RouteAvailability({ emptyLegs }) {
  return (
    <div className="pt-4 border-t border-slate-200/80 space-y-3">
      <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
        <Truck className="w-4 h-4 text-teal-600" /> Published Return Empty-Legs
      </h4>
      <div className="space-y-2">
        {emptyLegs.map((el, i) => (
          <div key={i} className="flex justify-between items-center text-xs bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
            <div>
              <span className="font-mono font-bold text-slate-900 block">{el.truckNumber}</span>
              <span className="text-[11px] text-slate-600 flex items-center gap-1 font-medium mt-0.5">
                <span>{el.origin}</span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span>{el.destination}</span>
              </span>
            </div>
            <span className="font-mono font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-md">
              {el.capacity} kg free
            </span>
          </div>
        ))}
        {emptyLegs.length === 0 && (
          <p className="text-xs text-slate-400 text-center py-3 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            No active empty legs currently listed.
          </p>
        )}
      </div>
    </div>
  );
}
