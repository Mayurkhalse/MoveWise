import React, { useState } from 'react';
import Button from '../../../../shared/components/Button';
import { Truck, Plus, CheckCircle2 } from 'lucide-react';

export default function TruckForm({ onAddTruck }) {
  const [number, setNumber] = useState('');
  const [type, setType] = useState('mini_truck');
  const [capacity, setCapacity] = useState('1500');
  const [volume, setVolume] = useState('6');

  const handleTypeChange = (e) => {
    const val = e.target.value;
    setType(val);
    if (val === 'mini_truck') { setCapacity('1500'); setVolume('6'); }
    else if (val === 'lcv') { setCapacity('4000'); setVolume('12'); }
    else if (val === 'heavy_truck') { setCapacity('9000'); setVolume('28'); }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!number || !capacity) return;
    onAddTruck({ number, type, capacity: parseFloat(capacity), volume: parseFloat(volume) });
    setNumber('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div className="flex items-center gap-2">
        <Truck className="w-4 h-4 text-teal-600" />
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
          Register Fleet Vehicle
        </h3>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700 block mb-1">Vehicle Plate Number</label>
        <input 
          type="text" 
          placeholder="e.g. KA-03-MF-4521"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-mono font-bold text-slate-900 focus:bg-white"
          required
        />
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700 block mb-1">Vehicle Class</label>
        <select 
          value={type}
          onChange={handleTypeChange}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-semibold text-slate-900 focus:bg-white"
        >
          <option value="mini_truck">Mini Truck (1.5 Ton cap)</option>
          <option value="lcv">Light Commercial Vehicle (4 Ton cap)</option>
          <option value="heavy_truck">Heavy Container Truck (9 Ton cap)</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">Weight Cap (kg)</label>
          <input 
            type="number" 
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-mono font-bold text-slate-900 focus:bg-white"
            required
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">Volume Cap (m³)</label>
          <input 
            type="number" 
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-mono font-bold text-slate-900 focus:bg-white"
          />
        </div>
      </div>

      <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-md flex items-center justify-center gap-1.5">
        <Plus className="w-4 h-4" /> Add Vehicle to Fleet
      </Button>
    </form>
  );
}
