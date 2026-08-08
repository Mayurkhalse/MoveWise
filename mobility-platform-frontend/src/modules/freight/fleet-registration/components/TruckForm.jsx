import React, { useState } from 'react';
import Button from '../../../../shared/components/Button';

export default function TruckForm({ onAddTruck }) {
  const [number, setNumber] = useState('');
  const [type, setType] = useState('mini_truck');
  const [capacity, setCapacity] = useState('');
  const [volume, setVolume] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!number || !capacity) return;
    onAddTruck({ number, type, capacity: parseFloat(capacity), volume: parseFloat(volume) });
    setNumber('');
    setCapacity('');
    setVolume('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="text-xs font-bold text-ink-600 block mb-1">Vehicle Plate Number</label>
        <input 
          type="text" 
          placeholder="e.g. KA-01-MF-1234"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
          required
        />
      </div>

      <div>
        <label className="text-xs font-bold text-ink-600 block mb-1">Vehicle Type</label>
        <select 
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
        >
          <option value="mini_truck">Mini Truck</option>
          <option value="lcv">Light Commercial Vehicle (LCV)</option>
          <option value="heavy_truck">Heavy Cargo Truck</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-bold text-ink-600 block mb-1">Weight Cap (kg)</label>
          <input 
            type="number" 
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="w-full bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
            required
          />
        </div>
        <div>
          <label className="text-xs font-bold text-ink-600 block mb-1">Volume Cap (m³)</label>
          <input 
            type="number" 
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="w-full bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
          />
        </div>
      </div>

      <Button type="submit" className="w-full text-xs">
        Add Truck
      </Button>
    </form>
  );
}
