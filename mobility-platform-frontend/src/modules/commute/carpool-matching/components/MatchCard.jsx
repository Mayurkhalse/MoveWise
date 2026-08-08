import React from 'react';
import VerifiedBadge from '../../../../shared/components/VerifiedBadge';
import Button from '../../../../shared/components/Button';

export default function MatchCard({ match, onAccept }) {
  return (
    <div className="bg-surface p-5 rounded-lg border border-line-200 shadow-card space-y-4 hover:border-signal-600 transition-all duration-200">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-base text-ink-900">{match.co_commuter_name}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <VerifiedBadge status={match.co_commuter_verification} />
          </div>
        </div>
        <span className="text-2xl font-display font-extrabold text-signal-600">{match.overlap_percentage}% overlap</span>
      </div>

      <div className="bg-paper p-3 rounded-md space-y-2">
        <div className="flex justify-between items-center text-xs font-mono text-ink-600">
          <span>Leaves in {match.time_window_diff_minutes} mins</span>
          <span>Estimated fare: ₹{match.estimated_cost}</span>
        </div>
        <div className="h-2 bg-line-200 rounded-full overflow-hidden relative">
          <div className="absolute left-[15%] right-[10%] h-full bg-signal-600 rounded-full"></div>
        </div>
      </div>

      <Button onClick={() => onAccept(match)} className="w-full text-xs">
        Accept & Confirm Match
      </Button>
    </div>
  );
}
