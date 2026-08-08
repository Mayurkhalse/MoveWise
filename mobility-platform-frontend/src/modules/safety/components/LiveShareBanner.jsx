import React, { useState } from 'react';
import Button from '../../../shared/components/Button';

export default function LiveShareBanner({ shareToken, onGenerateToken }) {
  return (
    <div className="pt-4 border-t border-line-200 space-y-2">
      <Button 
        onClick={onGenerateToken}
        className="w-full text-xs"
      >
        Generate Live Share URL
      </Button>
      {shareToken && (
        <input 
          type="text" 
          readOnly 
          value={shareToken}
          className="w-full bg-paper border border-line-200 text-xs font-mono p-2 rounded text-signal-600 select-all"
        />
      )}
    </div>
  );
}
