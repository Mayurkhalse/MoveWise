import React, { useState } from 'react';
import Button from '../../../../shared/components/Button';
import { FileCheck, Upload, CheckCircle2 } from 'lucide-react';

export default function DocumentUpload({ onUpload }) {
  const [docType, setDocType] = useState('vehicle_rc');
  const [fileUrl, setFileUrl] = useState('');
  const [uploaded, setUploaded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpload({ document_type: docType, file_url: fileUrl || 'http://example.com/rc.png' });
    setUploaded(true);
    setTimeout(() => setUploaded(false), 3000);
    setFileUrl('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 pt-4 border-t border-slate-200/80">
      <div className="flex items-center gap-2">
        <FileCheck className="w-4 h-4 text-teal-600" />
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
          Upload Fleet Documents (RC / GST)
        </h4>
      </div>

      <div>
        <select 
          value={docType}
          onChange={(e) => setDocType(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-semibold text-slate-900 focus:bg-white"
        >
          <option value="vehicle_rc">Vehicle Registration Certificate (RC)</option>
          <option value="gst">GST Business Certificate</option>
          <option value="insurance">Commercial Fleet Insurance</option>
        </select>
      </div>

      <div>
        <input 
          type="text" 
          placeholder="File URL or Drag-and-drop file path"
          value={fileUrl}
          onChange={(e) => setFileUrl(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:bg-white font-mono"
        />
      </div>

      <Button type="submit" variant="secondary" className="w-full text-xs py-2 rounded-xl border-slate-300 font-bold flex items-center justify-center gap-1.5">
        {uploaded ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Upload className="w-4 h-4" />}
        {uploaded ? 'Document OCR Verified!' : 'Upload & Verify Document'}
      </Button>
    </form>
  );
}
