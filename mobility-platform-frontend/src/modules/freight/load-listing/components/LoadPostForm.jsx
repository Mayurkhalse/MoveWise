import React, { useState } from 'react';
import Button from '../../../../shared/components/Button';
import { PackagePlus, MapPin, Scale, Clock, Search } from 'lucide-react';

export default function LoadPostForm({ onPostLoad }) {
  const [origin, setOrigin] = useState('Electronic City, Bengaluru');
  const [destination, setDestination] = useState('Peenya Industrial Area, Bengaluru');
  const [cargo, setCargo] = useState('Auto Components & Precision Spares');
  const [weight, setWeight] = useState('2200');
  const [pickup, setPickup] = useState('Today, 9 AM - 12 PM');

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
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div className="flex items-center gap-2">
        <PackagePlus className="w-4 h-4 text-teal-600" />
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
          Post Cargo Freight Requirements
        </h3>
      </div>

      <div className="space-y-2.5">
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">Origin Pickup Address</label>
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 text-teal-600 absolute left-3 top-3" />
            <input 
              type="text" 
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-xs font-semibold text-slate-900 focus:bg-white"
              placeholder="Origin address..."
              required
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">Destination Unloading Hub</label>
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
            <input 
              type="text" 
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-xs font-semibold text-slate-900 focus:bg-white"
              placeholder="Destination address..."
              required
            />
          </div>
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700 block mb-1">Cargo Specifications</label>
        <input 
          type="text" 
          placeholder="e.g. Industrial Machinery, Steel Coils..."
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-semibold text-slate-900 focus:bg-white"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">Payload Weight (kg)</label>
          <input 
            type="number" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-mono font-bold text-slate-900 focus:bg-white"
            required
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">Pickup Window</label>
          <input 
            type="text" 
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:bg-white font-medium"
          />
        </div>
      </div>

      <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-md flex items-center justify-center gap-1.5">
        <Search className="w-4 h-4" /> Post Load & AI Match Empty Legs
      </Button>
    </form>
  );
}
