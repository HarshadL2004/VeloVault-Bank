import React, { useState } from 'react';
import { FiEye, FiEyeOff, FiLock, FiPlus, FiStar, FiUnlock, FiX } from 'react-icons/fi';
import { formatCurrency, maskCardNumber } from '../../services/bankingData';

function CardsView({ cards, balanceHidden, onToggleFreeze, onToggleFavorite, onIssueCard }) {
  const [revealId, setRevealId] = useState(null);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [newCardType, setNewCardType] = useState('Virtual Debit');
  const [newCardLimit, setNewCardLimit] = useState('5000');

  const cardGradient = (theme) => {
    if (theme === 'emerald') return 'from-emerald-500 via-teal-600 to-slate-900';
    if (theme === 'cyan') return 'from-sky-500 via-cyan-600 to-slate-900';
    return 'from-slate-700 via-slate-800 to-slate-950';
  };

  const handleIssueSubmit = (e) => {
    e.preventDefault();
    onIssueCard({ type: newCardType, monthlyLimit: Number(newCardLimit) || 5000 });
    setShowIssueModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">My Cards</h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage physical and virtual cards, reveal CVVs, freeze instantly, or issue a new card.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowIssueModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400 sm:text-sm"
        >
          <FiPlus className="h-4 w-4" /> Issue Virtual Card
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const isRevealed = revealId === card.id;
          const pct = Math.min(100, Math.round(((card.spent || 0) / (card.monthlyLimit || 1)) * 100));

          return (
            <div
              key={card.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1120] p-5"
            >
              <div>
                <div
                  className={`relative rounded-2xl bg-gradient-to-br ${cardGradient(
                    card.theme
                  )} p-5 text-white shadow-xl ring-1 ring-white/15 transition ${
                    card.frozen ? 'opacity-60 grayscale' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold">{card.type}</span>
                    <span className="rounded bg-white/15 px-2 py-0.5 text-[10px] font-bold">
                      VISA
                    </span>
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
                        <p className="text-[10px] uppercase text-white/60">Expires</p>
                        <p className="font-mono text-white">{card.expiration_date}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-white/60">CVV</p>
                        <p className="font-mono text-white">{isRevealed ? card.CVV : '•••'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Monthly limit bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Monthly Spend Limit</span>
                    <span className="font-mono text-slate-200">
                      {formatCurrency(card.spent || 0, balanceHidden)} /{' '}
                      {formatCurrency(card.monthlyLimit || 5000, balanceHidden)}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs">
                <button
                  type="button"
                  onClick={() => setRevealId(isRevealed ? null : card.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-slate-200 hover:bg-white/10"
                >
                  {isRevealed ? <FiEyeOff className="h-3.5 w-3.5" /> : <FiEye className="h-3.5 w-3.5" />}
                  {isRevealed ? 'Hide' : 'Reveal'}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFreeze(card.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 transition ${
                    card.frozen
                      ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                      : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {card.frozen ? <FiUnlock className="h-3.5 w-3.5" /> : <FiLock className="h-3.5 w-3.5" />}
                  {card.frozen ? 'Unfreeze' : 'Freeze'}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(card.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 transition ${
                    card.favorite
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <FiStar className="h-3.5 w-3.5" />
                  {card.favorite ? 'Primary' : 'Make Primary'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Issue Card Modal */}
      {showIssueModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setShowIssueModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0D1424] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white">Issue New Virtual Card</h2>
              <button
                type="button"
                onClick={() => setShowIssueModal(false)}
                className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleIssueSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300">Card Tier</label>
                <select
                  value={newCardType}
                  onChange={(e) => setNewCardType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                >
                  <option value="Virtual Debit">Virtual Debit</option>
                  <option value="Virtual Credit">Virtual Credit</option>
                  <option value="Travel Prepaid">Travel Prepaid</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Monthly Spend Limit ($)
                </label>
                <input
                  type="number"
                  min="100"
                  max="50000"
                  required
                  value={newCardLimit}
                  onChange={(e) => setNewCardLimit(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 font-mono text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowIssueModal(false)}
                  className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  Issue Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CardsView;
