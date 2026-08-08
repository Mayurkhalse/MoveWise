import React from 'react';

export default function MatchDetail({ match }) {
  if (!match) return null;

  return (
    <div className="bg-paper p-3 rounded border border-line-200 text-xs space-y-1">
      <p className="font-bold text-ink-900">Match Details</p>
      <p>Truck: {match.truckNumber}</p>
      <p>Route Overlap: {match.overlap_percentage}%</p>
      <p>Capacity Status: {match.capacity_fit ? 'Pass' : 'Overload'}</p>
      <p>Suggested Base Price: ₹{match.price}</p>
    </div>
  );
}
