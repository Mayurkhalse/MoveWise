import React from 'react';
import { ArrowDownLeft, ArrowUpRight, Wallet, Receipt } from 'lucide-react';

export default function WalletLedger({ transactions }) {
  return (
    <div className="space-y-3">
      {transactions.map((txn) => (
        <div 
          key={txn.id} 
          className="flex justify-between items-center p-3.5 bg-slate-50/70 hover:bg-slate-100/70 rounded-xl border border-slate-200/70 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${
              txn.type === 'credit' 
                ? 'bg-emerald-100 text-emerald-700' 
                : 'bg-red-100 text-red-700'
            }`}>
              {txn.type === 'credit' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
            </div>
            <div>
              <span className="text-sm font-bold text-slate-900 block">{txn.desc}</span>
              <span className="text-xs text-slate-500 font-medium">{txn.date}</span>
            </div>
          </div>
          
          <div className="text-right">
            <span className={`font-mono font-bold text-sm block ${
              txn.type === 'credit' ? 'text-emerald-700' : 'text-slate-900'
            }`}>
              {txn.type === 'credit' ? '+' : '-'}₹{txn.amount.toFixed(2)}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Completed</span>
          </div>
        </div>
      ))}

      {transactions.length === 0 && (
        <div className="text-center py-8 text-slate-400 space-y-2">
          <Receipt className="w-8 h-8 mx-auto text-slate-300" />
          <p className="text-xs font-medium">No recent wallet transactions found</p>
        </div>
      )}
    </div>
  );
}
