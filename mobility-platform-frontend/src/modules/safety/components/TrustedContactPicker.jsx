import React, { useState } from 'react';
import Button from '../../../shared/components/Button';
import { Trash2, UserPlus, PhoneCall, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function TrustedContactPicker({ contacts, onAddContact, onDeleteContact }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pingedId, setPingedId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone) return;
    onAddContact({ name, phone });
    setName('');
    setPhone('');
  };

  const handleTestPing = (id) => {
    setPingedId(id);
    setTimeout(() => setPingedId(null), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4 text-red-600" /> Trusted Safety Contacts
        </h3>
        <span className="text-xs font-mono text-slate-500">{contacts.length} Configured</span>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          <input 
            type="text" 
            placeholder="Contact Name (e.g. Spouse)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-white border border-slate-200 rounded-lg py-2 px-3 text-xs font-medium text-slate-900 focus:bg-white"
            required
          />
          <input 
            type="text" 
            placeholder="Phone Number (+91...)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="bg-white border border-slate-200 rounded-lg py-2 px-3 text-xs font-medium text-slate-900 focus:bg-white"
            required
          />
        </div>
        <button 
          type="submit" 
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-sm"
        >
          <UserPlus className="w-3.5 h-3.5" /> Add Emergency Contact
        </button>
      </form>

      <div className="space-y-2">
        {contacts.map((c) => (
          <div key={c.id} className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-200/80 shadow-xs">
            <div>
              <span className="font-bold text-xs text-slate-900 block">{c.name}</span>
              <span className="text-[11px] font-mono text-slate-500">{c.phone}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleTestPing(c.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 ${
                  pingedId === c.id 
                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-300' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {pingedId === c.id ? <CheckCircle2 className="w-3 h-3" /> : <PhoneCall className="w-3 h-3" />}
                {pingedId === c.id ? 'SMS Alert Sent!' : 'Test SMS'}
              </button>

              <button 
                onClick={() => onDeleteContact(c.id)}
                className="text-slate-400 hover:text-red-600 p-1 transition-colors"
                title="Remove Contact"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {contacts.length === 0 && (
          <p className="text-xs text-slate-400 text-center py-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            No trusted safety contacts configured yet.
          </p>
        )}
      </div>
    </div>
  );
}
