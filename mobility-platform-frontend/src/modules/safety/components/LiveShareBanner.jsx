import React, { useState } from 'react';
import Button from '../../../shared/components/Button';
import { Share2, Copy, Check, ShieldCheck } from 'lucide-react';

export default function LiveShareBanner({ shareToken, onGenerateToken }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!shareToken) return;
    navigator.clipboard.writeText(shareToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pt-4 border-t border-slate-200/80 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
          <Share2 className="w-4 h-4 text-blue-600" /> Live Location Sharing
        </span>
        <span className="text-[10px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
          WSS REALTIME
        </span>
      </div>

      <Button 
        onClick={onGenerateToken}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-sm flex items-center justify-center gap-2"
      >
        <Share2 className="w-4 h-4" /> Generate Secure Live Tracking URL
      </Button>

      {shareToken && (
        <div className="space-y-1.5">
          <div className="flex gap-2">
            <input 
              type="text" 
              readOnly 
              value={shareToken}
              className="flex-1 bg-slate-50 border border-slate-200 text-xs font-mono p-2.5 rounded-xl text-blue-700 select-all font-semibold"
            />
            <button
              onClick={handleCopy}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                copied 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-slate-800 text-white hover:bg-slate-900'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Share this link with emergency contacts to track live GPS coords
          </p>
        </div>
      )}
    </div>
  );
}
