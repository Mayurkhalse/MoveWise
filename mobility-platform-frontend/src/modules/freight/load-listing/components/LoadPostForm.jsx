import React, { useState } from 'react';
import Button from '../../../../shared/components/Button';

export default function LoadPostForm({ onPostLoad }) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [cargo, setCargo] = useState('');
  const [weight, setWeight] = useState('');
  const [pickup, setPickup] = useState('9 AM - 12 PM');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!origin || !destination || !cargo || !weight) return;
    onPostLoad({
      origin,
      destination,
      cargo_type: cargo,
      weight_kg: parseFloat(weight),
      pickup_window: { start: pickup, end: pickup }
    });
    setOrigin('');
    setDestination('');
    setCargo('');
    setWeight('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-bold text-ink-600 block mb-1">Origin</label>
          <input 
            type="text" 
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="w-full bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
            required
          />
        </div>
        <div>
          <label className="text-xs font-bold text-ink-600 block mb-1">Destination</label>
          <input 
            type="text" 
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
            required
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-ink-600 block mb-1">Cargo description</label>
        <input 
          type="text" 
          placeholder="e.g. Steel Coils"
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-bold text-ink-600 block mb-1">Weight (kg)</label>
          <input 
            type="number" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
            required
          />
        </div>
        <div>
          <label className="text-xs font-bold text-ink-600 block mb-1">Pickup Time</label>
          <input 
            type="text" 
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="w-full bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
          />
        </div>
      </div>

      <Button type="submit" className="w-full text-xs">
        Post Load & Search Matches
      </Button>
    </form>
  );
}
