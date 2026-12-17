import React, { useMemo, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  FiArrowDownLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCreditCard,
  FiDownload,
  FiEye,
  FiEyeOff,
  FiLock,
  FiPlus,
  FiSend,
  FiStar,
  FiTrendingUp,
  FiUnlock,
} from 'react-icons/fi';
import { formatCurrency, maskCardNumber } from '../../services/bankingData';

function DashView({
  accounts,
  transactions,
  cards,
  beneficiaries,
  cashflow,
  balanceHidden,
  searchQuery,
  onOpenActionModal,
  onToggleCardFreeze,
  onToggleCardFavorite,
}) {
  const [revealCardId, setRevealCardId] = useState(null);
  const [chartMetric, setChartMetric] = useState('both');

  const totalBalance = useMemo(
    () => accounts.reduce((sum, acc) => sum + Number(acc.balance || 0), 0),
    [accounts]
  );

  const totalLoanLimit = useMemo(
    () => accounts.reduce((sum, acc) => sum + Number(acc.loan_limit || 0), 0),
    [accounts]
  );

  const monthlyStats = useMemo(() => {
    let income = 0;
    let spending = 0;
    transactions.forEach((tx) => {
      if (tx.transaction_type === 'credit') income += Number(tx.amount || 0);
      else spending += Number(tx.amount || 0);
    });
    return { income, spending };
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? transactions.filter(
          (tx) =>
            (tx.title || '').toLowerCase().includes(q) ||
            (tx.counterparty || '').toLowerCase().includes(q) ||
            (tx.receipt_number || '').toLowerCase().includes(q)
        )
      : transactions;
    return list.slice(0, 5);
  }, [transactions, searchQuery]);

  const cardThemeClass = (theme) => {
    if (theme === 'emerald') return 'from-emerald-500 via-teal-600 to-slate-900';
    if (theme === 'cyan') return 'from-sky-500 via-cyan-600 to-slate-900';
    return 'from-slate-700 via-slate-800 to-slate-950';
  };

  return (
    <div className="space-y-6">
      {/* KPI Summary Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/60 via-[#0B1120] to-[#0B1120] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Total Balance
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
              {accounts.length} {accounts.length === 1 ? 'Account' : 'Accounts'}
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl font-bold text-white sm:text-3xl">
            {formatCurrency(totalBalance, balanceHidden)}
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Loan limit: <span className="font-mono text-slate-200">{formatCurrency(totalLoanLimit, balanceHidden)}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Total Deposits
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <FiArrowDownLeft className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl font-bold text-emerald-400">
            +{formatCurrency(monthlyStats.income, balanceHidden)}
          </p>
          <p className="mt-2 text-xs text-slate-400">Credited across accounts</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Total Spending
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
              <FiArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl font-bold text-white">
            -{formatCurrency(monthlyStats.spending, balanceHidden)}
          </p>
          <p className="mt-2 text-xs text-slate-400">Transfers &amp; card purchases</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Active Cards
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
              <FiCreditCard className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl font-bold text-white">
            {cards.filter((c) => !c.frozen).length}{' '}
            <span className="text-sm font-normal text-slate-400">/ {cards.length}</span>
          </p>
          <p className="mt-2 text-xs text-slate-400">
            <NavLink to="/customer_dashboard/cards" className="text-emerald-400 hover:underline">
              Manage cards &amp; limits →
            </NavLink>
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left Column: Chart & Recent Transactions */}
        <div className="space-y-6 xl:col-span-8">
          {/* Cash Flow Chart */}
          <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                  <FiTrendingUp className="h-5 w-5 text-emerald-400" />
                  Cash Flow Overview
                </h2>
                <p className="text-xs text-slate-400">6-month income vs spending activity</p>
              </div>

              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#060A13] p-1 text-xs">
                {[
                  { id: 'both', label: 'All' },
                  { id: 'income', label: 'Income' },
                  { id: 'spending', label: 'Spending' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChartMetric(opt.id)}
                    className={`rounded-lg px-3 py-1.5 font-medium transition ${
                      chartMetric === opt.id
                        ? 'bg-emerald-500 text-slate-950 font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cashflow} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                  <defs>
                    <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0D1424',
                      borderColor: 'rgba(255,255,255,0.12)',
                      borderRadius: '12px',
                      color: '#F1F5F9',
                      fontSize: '12px',
                    }}
                  />
                  {(chartMetric === 'both' || chartMetric === 'income') && (
                    <Area
                      type="monotone"
                      dataKey="income"
                      name="Income ($)"
                      stroke="#10B981"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#incomeGrad)"
                    />
                  )}
                  {(chartMetric === 'both' || chartMetric === 'spending') && (
                    <Area
                      type="monotone"
                      dataKey="spending"
                      name="Spending ($)"
                      stroke="#38BDF8"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#spendGrad)"
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Recent Transactions</h2>
                <p className="text-xs text-slate-400">Latest account movements and receipts</p>
              </div>
              <NavLink
                to="/customer_dashboard/transactions"
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
              >
                View All <FiArrowRight className="h-3.5 w-3.5" />
              </NavLink>
            </div>

            <div className="mt-4 divide-y divide-white/5">
              {filteredTransactions.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-400">
                  No matching transactions found.
                </p>
              ) : (
                filteredTransactions.map((tx) => {
                  const isCredit = tx.transaction_type === 'credit';
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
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
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-100">
                            {tx.title || tx.counterparty || 'Bank Transaction'}
                          </p>
                          <p className="truncate text-xs text-slate-400">
                            {new Date(tx.created_at).toLocaleDateString()} ·{' '}
                            <span className="font-mono">{tx.receipt_number || 'GO-TX'}</span>
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p
                          className={`font-mono text-sm font-semibold ${
                            isCredit ? 'text-emerald-400' : 'text-slate-100'
                          }`}
                        >
                          {isCredit ? '+' : '-'}
                          {formatCurrency(tx.amount, balanceHidden)}
                        </p>
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            tx.status === 'Completed'
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : 'bg-amber-500/10 text-amber-300'
                          }`}
                        >
                          {tx.status || 'Completed'}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Quick Send Beneficiaries */}
          <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Quick Send Contacts</h2>
                <p className="text-xs text-slate-400">Tap a saved beneficiary to initiate an instant transfer</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {beneficiaries.map((ben) => (
                <button
                  key={ben.id}
                  type="button"
                  onClick={() => onOpenActionModal('transfer', ben.name)}
                  className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-center transition hover:border-emerald-500/40 hover:bg-emerald-500/5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/25 to-teal-500/25 font-display text-sm font-bold text-emerald-300 ring-1 ring-emerald-500/30 transition group-hover:scale-105">
                    {ben.name
                      .split(' ')
                      .map((p) => p[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <p className="mt-2.5 w-full truncate text-xs font-semibold text-white">
                    {ben.name}
                  </p>
                  <p className="text-[11px] text-slate-400">{ben.relation}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Quick Actions & My Cards */}
        <div className="space-y-6 xl:col-span-4">
          {/* Quick Actions Panel */}
          <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-5">
            <h2 className="font-display text-lg font-bold text-white">Quick Actions</h2>
            <p className="mt-0.5 text-xs text-slate-400">Move funds safely in seconds</p>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => onOpenActionModal('transfer')}
                className="flex flex-col items-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-3 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <FiSend className="h-4 w-4" />
                Transfer
              </button>
              <button
                type="button"
                onClick={() => onOpenActionModal('deposit')}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-xs font-semibold text-white transition hover:border-emerald-500/40 hover:bg-white/10"
              >
                <FiPlus className="h-4 w-4 text-emerald-400" />
                Deposit
              </button>
              <button
                type="button"
                onClick={() => onOpenActionModal('withdraw')}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-xs font-semibold text-white transition hover:border-emerald-500/40 hover:bg-white/10"
              >
                <FiDownload className="h-4 w-4 text-sky-400" />
                Withdraw
              </button>
            </div>
          </div>

          {/* My Cards Panel */}
          <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-white">My Cards</h2>
                <p className="text-xs text-slate-400">{cards.length} issued cards</p>
              </div>
              <NavLink
                to="/customer_dashboard/cards"
                className="text-xs font-semibold text-emerald-400 hover:text-emerald-300"
              >
                Show All
              </NavLink>
            </div>

            <div className="mt-4 space-y-4">
              {cards.slice(0, 2).map((card) => {
                const isRevealed = revealCardId === card.id;
                return (
                  <div key={card.id} className="space-y-2">
                    <div
                      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${cardThemeClass(
                        card.theme
                      )} p-5 text-white shadow-lg ring-1 ring-white/15 transition ${
                        card.frozen ? 'opacity-60 grayscale' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-bold">{card.type}</span>
                        <div className="flex items-center gap-2">
                          {card.frozen && (
                            <span className="rounded bg-rose-500/30 px-2 py-0.5 text-[10px] font-semibold text-rose-100">
                              FROZEN
                            </span>
                          )}
                          <span className="rounded bg-white/15 px-2 py-0.5 text-[10px] font-bold">
                            VISA
                          </span>
                        </div>
                      </div>

                      <p className="mt-6 font-mono text-base tracking-wider">
                        {maskCardNumber(card.card_number, isRevealed)}
                      </p>

                      <div className="mt-5 flex items-center justify-between text-xs text-white/80">
                        <div>
                          <p className="text-[10px] uppercase text-white/60">Cardholder</p>
                          <p className="font-medium text-white">{card.holder || 'VeloVault Member'}</p>
                        </div>
                        <div className="flex gap-4">
                          <div>
                            <p className="text-[10px] uppercase text-white/60">Exp</p>
                            <p className="font-mono text-white">{card.expiration_date}</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase text-white/60">CVV</p>
                            <p className="font-mono text-white">{isRevealed ? card.CVV : '•••'}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between px-1 text-xs">
                      <button
                        type="button"
                        onClick={() => setRevealCardId(isRevealed ? null : card.id)}
                        className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                      >
                        {isRevealed ? <FiEyeOff className="h-3.5 w-3.5" /> : <FiEye className="h-3.5 w-3.5" />}
                        {isRevealed ? 'Hide details' : 'Show number'}
                      </button>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onToggleCardFreeze(card.id)}
                          className="inline-flex items-center gap-1 text-slate-400 hover:text-amber-300"
                        >
                          {card.frozen ? <FiUnlock className="h-3.5 w-3.5" /> : <FiLock className="h-3.5 w-3.5" />}
                          {card.frozen ? 'Unfreeze' : 'Freeze'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleCardFavorite(card.id)}
                          className={`inline-flex items-center gap-1 ${
                            card.favorite ? 'text-emerald-400' : 'text-slate-400 hover:text-emerald-300'
                          }`}
                        >
                          <FiStar className="h-3.5 w-3.5" />
                          {card.favorite ? 'Primary' : 'Set Primary'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashView;