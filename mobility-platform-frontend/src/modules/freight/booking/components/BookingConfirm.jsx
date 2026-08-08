import React from 'react';
import { CheckCircle2, Truck, Package, ArrowRight } from 'lucide-react';

export default function BookingConfirm({ booking }) {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 rounded-2xl border border-slate-700/70 shadow-lg space-y-3">
      <div className="flex justify-between items-center border-b border-slate-700/80 pb-2.5">
        <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 rounded-full flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-emerald-400 inline" /> CONFIRMED FREIGHT BOOKING
        </span>
        <span className="text-base font-mono font-bold text-emerald-300">₹{booking.agreed_price}</span>
      </div>

      <div className="space-y-1.5">
        <p className="text-sm font-bold text-white flex items-center gap-2">
          <Package className="w-4 h-4 text-teal-400" />
          {booking.match.load.cargo} ({booking.match.load.weight} kg)
        </p>
        <p className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
          <span>{booking.match.load.origin}</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
          <span>{booking.match.load.destination}</span>
        </p>
      </div>

      <div className="bg-slate-800/90 p-2.5 rounded-xl border border-slate-700/50 flex justify-between items-center text-xs">
        <span className="text-slate-400 flex items-center gap-1.5">
          <Truck className="w-4 h-4 text-teal-400" /> Dispatch Truck:
        </span>
        <span className="font-mono font-bold text-teal-200">{booking.match.truckNumber}</span>
      </div>
    </div>
  );
}
