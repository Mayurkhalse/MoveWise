import React, { useState } from 'react';
import { Ticket, Clock, Leaf, CheckCircle2 } from 'lucide-react';
import Modal from '../../../../shared/components/Modal';

export default function MultiLegSummary({ legs }) {
  const [passModalOpen, setPassModalOpen] = useState(false);
  const [passPurchased, setPassPurchased] = useState(false);

  if (!legs || legs.length === 0) return null;

  const totalCost = legs.reduce((acc, curr) => acc + curr.cost, 0);
  const totalDuration = "38 mins";
  const co2Saved = "1.8 kg";

  return (
    <>
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white rounded-2xl p-5 shadow-lg border border-slate-700/60 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-700/80 pb-3">
          <div className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-display font-bold tracking-wide">Unified Multi-Modal Commute Pass</span>
          </div>
          <span className="text-[11px] font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30 px-2.5 py-0.5 rounded-full">
            ONE PASS • ALL LEGS
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/50">
            <span className="text-[11px] text-slate-400 block font-medium">Total Cost</span>
            <span className="text-lg font-mono font-bold text-emerald-400">₹{totalCost}</span>
          </div>
          <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/50">
            <span className="text-[11px] text-slate-400 block font-medium">Est Duration</span>
            <span className="text-lg font-mono font-bold text-white flex items-center justify-center gap-1">
              <Clock className="w-4 h-4 text-blue-400 inline" />
              {totalDuration}
            </span>
          </div>
          <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/50">
            <span className="text-[11px] text-slate-400 block font-medium">CO₂ Saved</span>
            <span className="text-lg font-mono font-bold text-teal-300 flex items-center justify-center gap-1">
              <Leaf className="w-4 h-4 text-teal-400 inline" />
              {co2Saved}
            </span>
          </div>
        </div>

        <button
          onClick={() => setPassModalOpen(true)}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
        >
          <Ticket className="w-4 h-4" />
          {passPurchased ? 'View Active Dynamic Pass QR' : 'Purchase Unified Pass (₹' + totalCost + ')'}
        </button>
      </div>

      {passModalOpen && (
        <Modal isOpen={passModalOpen} onClose={() => setPassModalOpen(false)} title="Unified Commute QR Pass">
          <div className="p-6 text-center space-y-4">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-6 rounded-2xl shadow-xl max-w-xs mx-auto space-y-4 border border-blue-400/30">
              <div className="flex justify-between items-center text-xs opacity-90 border-b border-white/20 pb-2 font-mono">
                <span>MOVEWISE PASS</span>
                <span>VALID TODAY</span>
              </div>
              <div className="bg-white p-4 rounded-xl inline-block shadow-inner">
                {/* Simulated QR Code SVG */}
                <svg className="w-36 h-36 mx-auto text-slate-900" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M0,0 h30 v30 h-30 z M10,10 h10 v10 h-10 z M70,0 h30 v30 h-30 z M80,10 h10 v10 h-10 z M0,70 h30 v30 h-30 z M10,80 h10 v10 h-10 z M40,10 h10 v10 h-10 z M50,40 h20 v20 h-20 z M80,60 h20 v30 h-20 z M40,80 h20 v20 h-20 z M10,40 h20 v20 h-20 z"/>
                </svg>
              </div>
              <div>
                <p className="font-mono text-sm font-bold tracking-widest text-blue-100">PASS-MW-2026-8849</p>
                <p className="text-[11px] text-blue-200 mt-1">Scan at Metro Gates & Bus Conductors</p>
              </div>
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <button 
                onClick={() => { setPassPurchased(true); setPassModalOpen(false); }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> Confirm & Pay from Wallet
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
