import React, { useState } from 'react';
import Modal from '../../../../shared/components/Modal';
import Button from '../../../../shared/components/Button';
import { CreditCard, CheckCircle2, Zap } from 'lucide-react';

export default function TopUpModal({ isOpen, onClose, onTopUp }) {
  const [amount, setAmount] = useState('500');

  const presets = [200, 500, 1000, 2000];

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) return;
    onTopUp(val);
    setAmount('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Top Up Commute Wallet">
      <form onSubmit={handleSubmit} className="p-2 space-y-5">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-xl flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <CreditCard className="w-6 h-6 text-blue-200" />
            <div>
              <p className="text-xs text-blue-100 font-medium">Instant Simulated UPI / Auto-Pay</p>
              <p className="font-mono text-sm font-bold">commuter@upi</p>
            </div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded text-white">
            Instant Credit
          </span>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 block mb-2">Select Preset Top-up Amount</label>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setAmount(p.toString())}
                className={`py-2 text-xs font-mono font-bold rounded-xl border transition-all ${
                  amount === p.toString()
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                +₹{p}
              </button>
            ))}
          </div>

          <label className="text-xs font-bold text-slate-700 block mb-1">Custom Amount (INR)</label>
          <div className="relative">
            <span className="absolute left-3.5 top-2.5 text-sm font-mono font-bold text-slate-400">₹</span>
            <input 
              type="number" 
              placeholder="e.g. 500"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-8 pr-4 text-sm font-mono font-bold text-slate-900 focus:bg-white"
              required
            />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" className="flex-1 rounded-xl text-xs font-bold" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-1.5">
            <Zap className="w-4 h-4" /> Deposit ₹{amount || '0'} Now
          </Button>
        </div>
      </form>
    </Modal>
  );
}
