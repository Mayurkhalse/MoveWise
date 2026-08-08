import React from 'react';
import Button from '../../../../shared/components/Button';

export default function BookingConfirm({ booking }) {
  return (
    <div className="bg-paper p-4 rounded-md border border-line-200 space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-xs font-mono font-bold text-signal-600 bg-signal-100 px-2 py-0.5 rounded">CONFIRMED</span>
        <span className="text-sm font-mono font-bold text-ink-900">₹{booking.agreed_price}</span>
      </div>
      <p className="text-xs font-bold text-ink-900">
        {booking.match.load.cargo} ({booking.match.load.weight} kg)
      </p>
      <p className="text-[10px] text-ink-600">
        Route: {booking.match.load.origin} → {booking.match.load.destination}
      </p>
      <p className="text-[10px] text-ink-600">
        Assigned Truck: {booking.match.truckNumber}
      </p>
    </div>
  );
}
