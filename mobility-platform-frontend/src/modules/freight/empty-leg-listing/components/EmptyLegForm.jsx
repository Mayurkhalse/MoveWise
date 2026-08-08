import React, { useState } from 'react';
import Button from '../../../../shared/components/Button';

export default function EmptyLegForm({ trucks, onPostEmptyLeg }) {
  const [truckId, setTruckId] = useState(trucks[0]?.id || '1');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [capacity, setCapacity] = useState('');
  const [windowTime, setWindowTime] = useState('5 PM - 8 PM');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!origin || !destination || !capacity) return;
    onPostEmptyLeg({
      truckId,
      origin,
      destination,
      capacity: parseFloat(capacity),
      window: windowTime
    });
    setOrigin('');
    setDestination('');
    setCapacity('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="text-xs font-bold text-ink-600 block mb-1">Select Truck</label>
        <select 
          value={truckId}
          onChange={(e) => setTruckId(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
        >
          {trucks.map(t => (
            <option key={t.id} value={t.id}>{t.number} ({t.type})</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input 
          type="text" 
          placeholder="Origin (e.g. Pune)"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          className="bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
          required
        />
        <input 
          type="text" 
          placeholder="Destination (e.g. Mumbai)"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input 
          type="number" 
          placeholder="Capacity (kg)"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          className="bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
          required
        />
        <input 
          type="text" 
          placeholder="Window (e.g. 5 PM)"
          value={windowTime}
          onChange={(e) => setWindowTime(e.target.value)}
          className="bg-paper border border-line-200 rounded py-1.5 px-3 text-xs"
        />
      </div>

      <Button type="submit" className="w-full text-xs">
        Publish Empty-Leg Availability
      </Button>
    </form>
  );
}
