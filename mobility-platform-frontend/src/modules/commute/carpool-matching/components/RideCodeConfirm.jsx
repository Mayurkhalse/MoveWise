import React from 'react';
import Button from '../../../../shared/components/Button';
import { ShieldCheck } from 'lucide-react';

export default function RideCodeConfirm({ match, onConfirm, onCancel }) {
  if (!match) return null;

  return (
    <div className="bg-signal-100 border border-signal-600/30 p-6 rounded-lg space-y-4">
      <div className="flex items-center gap-3">
        <div className="bg-signal-600 text-surface p-2 rounded-md">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-ink-900">Confirm Ride with {match.co_commuter_name}</h3>
          <p className="text-xs text-ink-600">Provide OTP code to driver at pickup to begin trip</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-ink-600 block">Ride Code OTP:</span>
        <span className="text-lg font-mono font-bold bg-surface border border-line-200 px-3 py-1 rounded tracking-widest text-ink-900">
          {match.ride_code}
        </span>
      </div>

      <div className="flex gap-2">
        <Button onClick={onConfirm} className="text-xs">
          Verify & Pay ₹{match.estimated_cost}
        </Button>
        <Button onClick={onCancel} variant="secondary" className="text-xs">
          Cancel
        </Button>
      </div>
    </div>
  );
}
