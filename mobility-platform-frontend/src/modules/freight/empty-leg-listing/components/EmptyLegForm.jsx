import React, { useState } from 'react';
import Button from '../../../../shared/components/Button';
import { Truck, MapPin, Calendar, Plus } from 'lucide-react';

export default function EmptyLegForm({ trucks, onPostEmptyLeg }) {
  const [truckId, setTruckId] = useState(trucks[0]?.id || '1');
  const [origin, setOrigin] = useState('Peenya Industrial Area, Bengaluru');
  const [destination, setDestination] = useState('Koramangala, Bengaluru');
  const [capacity, setCapacity] = useState('1500');
  const [windowTime, setWindowTime] = useState('Today, 5 PM - 8 PM');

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
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="text-xs font-bold text-slate-700 block mb-1">Assigned Vehicle</label>
        <select 
          value={truckId}
          onChange={(e) => setTruckId(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-mono font-bold text-slate-900 focus:bg-white"
        >
          {trucks.map(t => (
            <option key={t.id} value={t.id}>{t.number} ({t.type} - Cap: {t.capacity}kg)</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input 
          type="text" 
          placeholder="Origin Corridor..."
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:bg-white font-medium"
          required
        />
        <input 
          type="text" 
          placeholder="Return Destination..."
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:bg-white font-medium"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input 
          type="number" 
          placeholder="Available Cap (kg)"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:bg-white font-mono font-bold"
          required
        />
        <input 
          type="text" 
          placeholder="Return Window"
          value={windowTime}
          onChange={(e) => setWindowTime(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:bg-white font-medium"
        />
      </div>

      <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-md flex items-center justify-center gap-1.5">
        <Plus className="w-4 h-4" /> Publish Empty-Leg Availability
      </Button>
    </form>
  );
}
