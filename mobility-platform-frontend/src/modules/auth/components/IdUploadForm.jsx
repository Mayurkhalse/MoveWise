import React, { useState } from 'react';
import Button from '../../../shared/components/Button';

export default function IdUploadForm({ onUpload, onCancel }) {
  const [docType, setDocType] = useState('aadhaar');
  const [docNumber, setDocNumber] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!docNumber) return;
    onUpload({ document_type: docType, document_number: docNumber, file_url: 'http://example.com/doc.pdf' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-bold text-ink-600 block mb-1">Document Type</label>
        <select 
          value={docType}
          onChange={(e) => setDocType(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded-md py-2 px-3 text-sm font-medium"
        >
          <option value="aadhaar">Aadhaar Card</option>
          <option value="driving_license">Driving License</option>
          <option value="pan">PAN Card</option>
          <option value="gst">GST Registration</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-bold text-ink-600 block mb-1">Document Number</label>
        <input 
          type="text" 
          value={docNumber}
          onChange={(e) => setDocNumber(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded-md py-2 px-3 text-sm font-medium"
          required
        />
      </div>

      <div className="flex gap-2">
        <Button type="submit" variant="primary" className="flex-1">
          Upload & Auto Verify
        </Button>
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
