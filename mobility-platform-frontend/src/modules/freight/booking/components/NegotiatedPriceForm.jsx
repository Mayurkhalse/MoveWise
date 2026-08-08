import React, { useState } from 'react';
import Button from '../../../../shared/components/Button';

export default function NegotiatedPriceForm({ basePrice, onSubmit }) {
  const [price, setPrice] = useState(basePrice);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(parseFloat(price));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div>
        <label className="text-xs font-bold text-ink-600 block mb-1">Negotiated Price (INR)</label>
        <input 
          type="number" 
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded py-1 px-2 text-xs"
          required
        />
      </div>
      <Button type="submit" className="w-full text-xs">Confirm Agreement</Button>
    </form>
  );
}
