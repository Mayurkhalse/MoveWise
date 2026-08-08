import React from 'react';
import Modal from '../../../../shared/components/Modal';
import Button from '../../../../shared/components/Button';

export default function MatchRequestModal({ isOpen, onClose, match, onConfirm }) {
  if (!match) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Carpool Match">
      <div className="space-y-4">
        <p className="text-xs text-ink-600">
          Would you like to request to carpool with <strong>{match.co_commuter_name}</strong>?
        </p>
        <div className="bg-paper p-3 rounded text-xs font-mono">
          <p>Overlap: {match.overlap_percentage}%</p>
          <p>Cost: ₹{match.estimated_cost}</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={onConfirm} className="flex-1">Send Request</Button>
          <Button onClick={onClose} variant="secondary" className="flex-1">Cancel</Button>
        </div>
      </div>
    </Modal>
  );
}
