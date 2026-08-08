import React, { useState, useRef } from 'react';
import { ShieldAlert } from 'lucide-react';
import Button from '../../../shared/components/Button';

export default function SosButton({ onTriggerSOS, sosActive }) {
  const [holdTime, setHoldTime] = useState(0);
  const [pulsing, setPulsing] = useState(false);
  const holdInterval = useRef(null);

  const startHold = () => {
    setPulsing(true);
    holdInterval.current = setInterval(() => {
      setHoldTime((prev) => {
        if (prev >= 100) {
          clearInterval(holdInterval.current);
          onTriggerSOS();
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const endHold = () => {
    setPulsing(false);
    clearInterval(holdInterval.current);
    if (holdTime < 100) {
      setHoldTime(0);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative flex items-center justify-center">
        <button 
          onMouseDown={startHold}
          onMouseUp={endHold}
          onMouseLeave={endHold}
          onTouchStart={startHold}
          onTouchEnd={endHold}
          className={`w-36 h-36 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-300 ${
            sosActive 
              ? 'bg-safety-600 border-surface text-surface scale-95' 
              : 'bg-surface border-safety-600 text-safety-600 hover:scale-105'
          }`}
        >
          <ShieldAlert className="w-12 h-12 mb-1" />
          <span className="font-bold text-sm">HOLD TO SOS</span>
        </button>
        {pulsing && (
          <div className="absolute -inset-4 rounded-full border-2 border-safety-600 animate-ping opacity-60"></div>
        )}
      </div>

      {holdTime > 0 && holdTime < 100 && (
        <div className="w-full bg-line-200 h-2 rounded-full overflow-hidden">
          <div className="bg-safety-600 h-full transition-all" style={{ width: `${holdTime}%` }}></div>
        </div>
      )}

      {sosActive && (
        <div className="bg-safety-600/10 border border-safety-600 p-4 rounded-lg w-full text-safety-600 font-semibold text-sm text-center">
          ⚠️ SOS ALERT SENT TO TRUSTED CONTACTS!
        </div>
      )}
    </div>
  );
}
