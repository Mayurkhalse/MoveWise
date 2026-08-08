import React, { useState } from 'react';
import Button from '../../../../shared/components/Button';
import { ShieldCheck, Lock, Car, CheckCircle2 } from 'lucide-react';

export default function RideCodeConfirm({ match, onConfirm, onCancel }) {
  const [inputOtp, setInputOtp] = useState(match?.ride_code || '');

  if (!match) return null;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 p-6 rounded-2xl space-y-5 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 text-white p-3 rounded-xl shadow-md">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-display font-extrabold text-lg text-slate-900">
            Confirm Ride Match with {match.co_commuter_name}
          </h3>
          <p className="text-xs text-slate-600 font-medium">
            Verify the 4-digit ride authorization code with your driver upon boarding
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200/80 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Car className="w-5 h-5 text-indigo-600" />
          <div>
            <span className="text-xs text-slate-500 font-medium block">Vehicle & Route</span>
            <span className="text-sm font-bold text-slate-800">KA-05-MM-1920 • Shared Segment Match</span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl">
          <Lock className="w-4 h-4 text-amber-600" />
          <div>
            <span className="text-[10px] text-slate-500 font-semibold uppercase block">Ride Code OTP</span>
            <input 
              type="text"
              value={inputOtp}
              onChange={(e) => setInputOtp(e.target.value)}
              className="font-mono text-base font-bold text-blue-700 bg-transparent w-20 tracking-wider text-center focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <Button onClick={onCancel} variant="secondary" className="px-5 text-xs font-bold rounded-xl">
          Cancel
        </Button>
        <Button onClick={() => onConfirm(inputOtp)} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-md flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> Verify Ride & Pay ₹{match.estimated_cost}
        </Button>
      </div>
    </div>
  );
}
