import React from 'react';

export default function VerifiedBadge({ status }) {
  if (status === 'unverified') {
    return (
      <span className="text-[10px] border border-line-200 text-ink-300 px-2 py-0.5 rounded font-bold uppercase">
        Unverified
      </span>
    );
  }
  
  if (status === 'phone_verified') {
    return (
      <span className="text-[10px] bg-signal-100 text-signal-600 px-2 py-0.5 rounded font-bold uppercase">
        Phone Verified
      </span>
    );
  }

  return (
    <span className="text-[10px] bg-confirm-600/10 text-confirm-600 px-2 py-0.5 rounded font-bold uppercase">
      ID Verified
    </span>
  );
}
