import React from 'react';

export default function WalletLedger({ transactions }) {
  return (
    <div className="space-y-2">
      {transactions.map((txn) => (
        <div key={txn.id} className="flex justify-between items-center border-b border-line-200 pb-2">
          <div>
            <span className="text-sm font-bold text-ink-900 block">{txn.desc}</span>
            <span className="text-xs text-ink-600">{txn.date}</span>
          </div>
          <span className={`font-mono font-bold ${txn.type === 'credit' ? 'text-confirm-600' : 'text-safety-600'}`}>
            {txn.type === 'credit' ? '+' : '-'}₹{txn.amount.toFixed(2)}
          </span>
        </div>
      ))}

      {transactions.length === 0 && (
        <p className="text-xs text-ink-600 text-center py-4">No recent transactions</p>
      )}
    </div>
  );
}
