import React, { useState } from 'react';
import Modal from '../../../../shared/components/Modal';
import Button from '../../../../shared/components/Button';

export default function TopUpModal({ isOpen, onClose, onTopUp }) {
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) return;
    onTopUp(val);
    setAmount('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Top Up Wallet">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-bold text-ink-600 block mb-1">Enter Amount (INR)</label>
          <input 
            type="number" 
            placeholder="e.g. 500"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-paper border border-line-200 rounded-md py-2 px-3 text-sm font-medium"
            required
          />
        </div>
        <div className="flex gap-2">
          <Button type="submit" className="flex-1">Verify & Topup</Button>
          <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button>
        </div>
      </form>
    </Modal>
  );
}
