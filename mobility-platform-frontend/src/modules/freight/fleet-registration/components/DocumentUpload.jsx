import React, { useState } from 'react';
import Button from '../../../../shared/components/Button';

export default function DocumentUpload({ onUpload }) {
  const [docType, setDocType] = useState('vehicle_rc');
  const [fileUrl, setFileUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpload({ document_type: docType, file_url: fileUrl || 'http://example.com/rc.png' });
    setFileUrl('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 pt-4 border-t border-line-200">
      <h4 className="text-xs font-bold text-ink-900 uppercase">Upload Vehicle Docs (RC/GST)</h4>
      <div>
        <select 
          value={docType}
          onChange={(e) => setDocType(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded py-1 px-2 text-xs"
        >
          <option value="vehicle_rc">Vehicle Registration Certificate (RC)</option>
          <option value="gst">GST Tax Document</option>
        </select>
      </div>
      <div>
        <input 
          type="text" 
          placeholder="File URL or Link"
          value={fileUrl}
          onChange={(e) => setFileUrl(e.target.value)}
          className="w-full bg-paper border border-line-200 rounded py-1 px-2 text-xs"
        />
      </div>
      <Button type="submit" variant="secondary" className="w-full text-xs py-1">
        Upload Document
      </Button>
    </form>
  );
}
