import React from 'react';
import Button from '../../../../shared/components/Button';
import { Truck, Percent, CheckCircle2 } from 'lucide-react';

export default function MatchList({ matches, onBook }) {
  return (
    <div className="space-y-2.5 pt-2">
      <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
        Matched Return Empty-Legs ({matches.length})
      </h4>
      {matches.map((m) => (
        <div key={m.id} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-teal-600 text-white p-2.5 rounded-xl shadow-xs">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono font-bold text-sm text-slate-900 block">{m.truckNumber}</span>
              <span className="text-xs text-teal-700 font-semibold flex items-center gap-1">
                <Percent className="w-3 h-3 text-teal-600 inline" /> {m.overlap_percentage}% Empty-Leg Return Overlap
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-2 md:pt-0 border-slate-200">
            <div className="text-right">
              <span className="text-xs text-slate-500 block font-medium">Agreed Rate</span>
              <span className="text-sm font-mono font-bold text-slate-900">₹{m.price.toFixed(2)}</span>
            </div>
            <Button 
              onClick={() => onBook(m)}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-xs flex items-center gap-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Book Vehicle
            </Button>
          </div>
        </div>
      ))}
      {matches.length === 0 && (
        <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-dashed border-slate-200 text-center font-medium">
          No empty-leg return matches currently available for this route.
        </p>
      )}
    </div>
  );
}
