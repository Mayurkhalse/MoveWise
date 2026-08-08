import React, { useState } from 'react';
import Button from '../../../shared/components/Button';
import { Trash2 } from 'lucide-react';

export default function TrustedContactPicker({ contacts, onAddContact, onDeleteContact }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone) return;
    onAddContact({ name, phone });
    setName('');
    setPhone('');
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-2">
        <input 
          type="text" 
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-paper border border-line-200 rounded-md py-1.5 px-3 text-xs"
          required
        />
        <input 
          type="text" 
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="bg-paper border border-line-200 rounded-md py-1.5 px-3 text-xs"
          required
        />
        <Button 
          type="submit" 
          className="col-span-2 text-xs py-2 bg-ink-900 text-surface"
        >
          Add Trusted Contact
        </Button>
      </form>

      <div className="space-y-2">
        <h3 className="font-bold text-xs text-ink-900 uppercase">Trusted Contacts</h3>
        {contacts.map((c) => (
          <div key={c.id} className="flex justify-between items-center bg-paper p-2.5 rounded-md text-xs">
            <div>
              <span className="font-bold text-ink-900 block">{c.name}</span>
              <span className="text-ink-600">{c.phone}</span>
            </div>
            <button 
              onClick={() => onDeleteContact(c.id)}
              className="text-safety-600 hover:text-red-700"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {contacts.length === 0 && (
          <p className="text-[11px] text-ink-600 text-center py-2">No trusted contacts added.</p>
        )}
      </div>
    </div>
  );
}
