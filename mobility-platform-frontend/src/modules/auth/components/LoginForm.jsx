import React, { useState } from 'react';
import Button from '../../../shared/components/Button';

export default function LoginForm({ onLogin, onSendOtp }) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone) return;
    onLogin({ phone_number: phone, password });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-bold text-ink-600 block mb-1">Phone Number</label>
        <input 
          type="text" 
          placeholder="+91 XXXXX XXXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded-md py-2 px-3 text-sm font-medium"
          required
        />
      </div>

      <div>
        <label className="text-xs font-bold text-ink-600 block mb-1">Password</label>
        <input 
          type="password" 
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded-md py-2 px-3 text-sm font-medium"
        />
      </div>

      <div className="flex gap-2">
        <Button type="submit" variant="primary" className="flex-1">
          Login
        </Button>
        <Button 
          type="button" 
          variant="secondary" 
          className="flex-1"
          onClick={() => onSendOtp(phone)}
        >
          Send OTP
        </Button>
      </div>
    </form>
  );
}
