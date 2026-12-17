import React, { useMemo, useState } from 'react';
import {
  FiArrowDownLeft,
  FiArrowUpRight,
  FiDownload,
  FiPlus,
  FiSearch,
} from 'react-icons/fi';
import { formatCurrency } from '../../services/bankingData';

function TransactionsView({ transactions, balanceHidden, searchQuery, onOpenActionModal }) {
  const [typeFilter, setTypeFilter] = useState('all');
  const [localSearch, setLocalSearch] = useState('');

  const combinedQuery = (localSearch || searchQuery).trim().toLowerCase();

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      if (typeFilter !== 'all' && tx.transaction_type !== typeFilter) return false;
      if (!combinedQuery) return true;
      return (
        (tx.title || '').toLowerCase().includes(combinedQuery) ||
        (tx.counterparty || '').toLowerCase().includes(combinedQuery) ||
        (tx.receipt_number || '').toLowerCase().includes(combinedQuery) ||
        (tx.category || '').toLowerCase().includes(combinedQuery)
      );
    });
  }, [transactions, typeFilter, combinedQuery]);

  const handleExportCsv = () => {
    const headers = ['Date', 'Title', 'Counterparty', 'Type', 'Amount', 'Status', 'Receipt'];
    const rows = filtered.map((tx) => [
      new Date(tx.created_at).toISOString(),
      `"${(tx.title || '').replace(/"/g, '""')}"`,
      `"${(tx.counterparty || '').replace(/"/g, '""')}"`,
      tx.transaction_type,
      tx.amount,
      tx.status,
      tx.receipt_number || '',
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'velovault-transactions.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">Transactions</h1>
          <p className="mt-1 text-sm text-slate-400">
            Track all deposits, transfers, and card payments with instant CSV export.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
          >
            <FiDownload className="h-4 w-4" /> Export CSV
          </button>
          <button
            type="button"
            onClick={() => onOpenActionModal('transfer')}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            <FiPlus className="h-4 w-4" /> New Transaction
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B1120] p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-md">
          <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Filter by name, receipt, or category..."
            className="w-full rounded-xl border border-white/10 bg-[#060A13] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-500/60"
          />
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#060A13] p-1 text-xs">
          {[
            { id: 'all', label: 'All' },
            { id: 'credit', label: 'Deposits' },
            { id: 'debit', label: 'Withdrawals' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTypeFilter(tab.id)}
              className={`rounded-lg px-3 py-1.5 font-medium transition ${
                typeFilter === tab.id
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-white/[0.02] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Description</th>
                <th className="px-5 py-3.5">Receipt</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-slate-400">
                    No transactions match your current filter.
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => {
                  const isCredit = tx.transaction_type === 'credit';
                  return (
                    <tr key={tx.id} className="transition hover:bg-white/[0.02]">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                              isCredit
                                ? 'bg-emerald-500/15 text-emerald-400'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {isCredit ? (
                              <FiArrowDownLeft className="h-4 w-4" />
                            ) : (
                              <FiArrowUpRight className="h-4 w-4" />
                            )}
                          </span>
                          <div>
                            <p className="font-medium text-white">
                              {tx.title || tx.counterparty || 'Transaction'}
                            </p>
                            <p className="text-xs text-slate-400">{tx.category || 'Banking'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-slate-300">
                        {tx.receipt_number || '—'}
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-400">
                        {new Date(tx.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            tx.status === 'Completed'
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : 'bg-amber-500/10 text-amber-300'
                          }`}
                        >
                          {tx.status || 'Completed'}
                        </span>
                      </td>
                      <td
                        className={`px-5 py-4 text-right font-mono font-semibold ${
                          isCredit ? 'text-emerald-400' : 'text-slate-100'
                        }`}
                      >
                        {isCredit ? '+' : '-'}
                        {formatCurrency(tx.amount, balanceHidden)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TransactionsView;
