import React from 'react';
import { Package, ArrowRight, Truck } from 'lucide-react';

export default function LoadCard({ load, children }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-md space-y-4 hover:border-teal-500 transition-all">
      <div className="flex justify-between items-start border-b border-slate-100 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold text-teal-700 bg-teal-50 border border-teal-200/80 px-2.5 py-0.5 rounded-full uppercase">
            ACTIVE FREIGHT REQUIREMENT
          </span>
          <h3 className="font-display font-extrabold text-base text-slate-900 mt-1.5 flex items-center gap-2">
            <Package className="w-4 h-4 text-teal-600 inline" />
            {load.cargo} <span className="font-mono text-sm text-slate-500 font-bold">({load.weight} kg)</span>
          </h3>
          <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5 font-medium">
            <span>{load.origin}</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            <span>{load.destination}</span>
          </p>
        </div>
      </div>
      {children}
    </div>
  );
}
