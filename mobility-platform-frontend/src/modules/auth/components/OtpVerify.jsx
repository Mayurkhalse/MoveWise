import React, { useState } from 'react';
import Button from '../../../shared/components/Button';

export default function OtpVerify({ phone, onVerifyOtp, onCancel }) {
  const [otp, setOtp] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!otp) return;
    onVerifyOtp(phone, otp);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-center">
        <p className="text-xs text-ink-600">Simulated OTP sent to {phone}</p>
      </div>

      <div>
        <label className="text-xs font-bold text-ink-600 block mb-1">Enter OTP</label>
        <input 
          type="text" 
          placeholder="XXXXXX"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded-md py-2 px-3 text-sm font-mono tracking-widest text-center font-bold"
          required
        />
      </div>

      <div className="flex gap-2">
        <Button type="submit" variant="primary" className="flex-1">
          Verify & Sign In
        </Button>
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
