import React from 'react';
import VerifiedBadge from '../../../../shared/components/VerifiedBadge';
import Button from '../../../../shared/components/Button';
import { Car, Clock, ShieldCheck, ArrowRight, Percent } from 'lucide-react';

export default function MatchCard({ match, onAccept }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-md space-y-4 hover:border-blue-500 hover:shadow-lg transition-all duration-200 group relative overflow-hidden">
      {/* Decorative top accent line */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600"></div>

      <div className="flex justify-between items-start pt-1">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-display font-extrabold text-lg text-slate-900">{match.co_commuter_name}</h3>
            <VerifiedBadge status={match.co_commuter_verification} />
          </div>
          <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1 font-medium">
            <Car className="w-3.5 h-3.5 text-indigo-600" /> Vehicle: White Honda City (KA-05-MM-1920)
          </p>
        </div>

        <div className="text-right bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-xl">
          <span className="text-xs font-semibold text-blue-700 block uppercase tracking-wider">Route Overlap</span>
          <span className="text-xl font-display font-black text-blue-600 flex items-center justify-end gap-0.5">
            {match.overlap_percentage}%
          </span>
        </div>
      </div>

      {/* Visual overlap bar */}
      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-2">
        <div className="flex justify-between items-center text-xs font-mono text-slate-600">
          <span className="flex items-center gap-1 text-slate-700 font-semibold">
            <Clock className="w-3.5 h-3.5 text-amber-600" /> Leaves in {match.time_window_diff_minutes} mins
          </span>
          <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            Fare: ₹{match.estimated_cost}
          </span>
        </div>
        
        <div className="space-y-1">
          <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden relative shadow-inner">
            <div 
              className="absolute left-[10%] h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all" 
              style={{ width: `${match.overlap_percentage}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>Pickup Hub</span>
            <span className="text-blue-600 font-bold">{match.overlap_percentage}% Shared Segment</span>
            <span>Drop Hub</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="text-xs text-slate-500 flex items-center gap-1 font-mono">
          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Identity Verified & Safety Tracked
        </div>
        <Button 
          onClick={() => onAccept(match)} 
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all"
        >
          Accept Match <ArrowRight className="w-3.5 h-3.5 ml-1 inline" />
        </Button>
      </div>
    </div>
  );
}
