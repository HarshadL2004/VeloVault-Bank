import React, { useEffect, useState, useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { enqueueSnackbar } from 'notistack';
import { FiX } from 'react-icons/fi';
import api from '../../services/api';
import { useAppContext } from '../../services/utils';
import {
  DEMO_ACCOUNTS,
  DEMO_BENEFICIARIES,
  DEMO_CARDS,
  DEMO_CASHFLOW,
  DEMO_LOANS,
  DEMO_NOTIFICATIONS,
  DEMO_TRANSACTIONS,
  formatCurrency,
} from '../../services/bankingData';
import AnimatedYPage from '../AnimatedYPage';
import SideNav from './SideNav';
import NavBar from './NavBar';
import DashView from './DashView';
import TransactionsView from './TransactionsView';
import CardsView from './CardsView';
import LoansView from './LoansView';
import Settings from './Settings';

function CustomerDash() {
  const { auth, user } = useAppContext();

  const [accounts, setAccounts] = useState(DEMO_ACCOUNTS);
  const [transactions, setTransactions] = useState(DEMO_TRANSACTIONS);
  const [cards, setCards] = useState(DEMO_CARDS);
  const [loans, setLoans] = useState(DEMO_LOANS);
  const [beneficiaries, setBeneficiaries] = useState(DEMO_BENEFICIARIES);
  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);
  const [isDemoMode, setIsDemoMode] = useState(!auth);

  const [balanceHidden, setBalanceHidden] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quick action modal state
  const [actionModal, setActionModal] = useState({ open: false, mode: 'transfer', recipient: '' });
  const [txAmount, setTxAmount] = useState('');
  const [txNote, setTxNote] = useState('');
  const [txRecipient, setTxRecipient] = useState('');
  const [selectedAccountId, setSelectedAccountId] = useState(DEMO_ACCOUNTS[0].id);

  useEffect(() => {
    if (!auth) {
      setIsDemoMode(true);
      return;
    }

    let cancelled = false;
    const loadDashboardData = async () => {
      try {
        const [accRes, txRes, cardRes, loanRes, benRes] = await Promise.allSettled([
          api.get('bank_accounts/'),
          api.get('transactions/'),
          api.get('cards/'),
          api.get('loans/'),
          api.get('beneficiary/'),
        ]);

        if (cancelled) return;

        let loadedAnyReal = false;
        if (accRes.status === 'fulfilled' && Array.isArray(accRes.value.data) && accRes.value.data.length > 0) {
          setAccounts(accRes.value.data);
          setSelectedAccountId(accRes.value.data[0].id);
          loadedAnyReal = true;
        }
        if (txRes.status === 'fulfilled' && Array.isArray(txRes.value.data) && txRes.value.data.length > 0) {
          setTransactions(txRes.value.data);
          loadedAnyReal = true;
        }
        if (cardRes.status === 'fulfilled' && Array.isArray(cardRes.value.data) && cardRes.value.data.length > 0) {
          setCards(cardRes.value.data);
          loadedAnyReal = true;
        }
        if (loanRes.status === 'fulfilled' && Array.isArray(loanRes.value.data) && loanRes.value.data.length > 0) {
          setLoans(loanRes.value.data);
          loadedAnyReal = true;
        }
        if (benRes.status === 'fulfilled' && Array.isArray(benRes.value.data) && benRes.value.data.length > 0) {
          setBeneficiaries(benRes.value.data);
          loadedAnyReal = true;
        }

        setIsDemoMode(!loadedAnyReal);
      } catch {
        if (!cancelled) setIsDemoMode(true);
      }
    };

    loadDashboardData();
    return () => {
      cancelled = true;
    };
  }, [auth]);

  const userDisplayName = useMemo(() => {
    if (user?.email) return user.email.split('@')[0];
    if (user?.first_name) return `${user.first_name} ${user.last_name || ''}`.trim();
    return 'Alex Morgan';
  }, [user]);

  const userInitials = useMemo(() => {
    return userDisplayName
      .split(/[\s._-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  }, [userDisplayName]);

  const openActionModal = (mode, presetRecipient = '') => {
    setActionModal({ open: true, mode, recipient: presetRecipient });
    setTxRecipient(presetRecipient || beneficiaries[0]?.name || '');
    setTxAmount('');
    setTxNote('');
  };

  const handleTransactionSubmit = (e) => {
    e.preventDefault();
    const numericAmount = Number(txAmount);
    if (!numericAmount || numericAmount <= 0) {
      enqueueSnackbar('Please enter a valid positive amount.', { variant: 'error' });
      return;
    }

    const isDeposit = actionModal.mode === 'deposit';
    const targetAcc = accounts.find((a) => a.id === selectedAccountId) || accounts[0];
    if (!isDeposit && targetAcc && Number(targetAcc.balance) < numericAmount) {
      enqueueSnackbar('Insufficient balance in the selected account.', { variant: 'error' });
      return;
    }

    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id !== (targetAcc?.id || acc.id)) return acc;
        const nextBal = isDeposit
          ? Number(acc.balance) + numericAmount
          : Number(acc.balance) - numericAmount;
        return { ...acc, balance: nextBal };
      })
    );

    const newTx = {
      id: `tx-${Date.now()}`,
      title: isDeposit
        ? 'Account Deposit'
        : actionModal.mode === 'withdraw'
        ? 'Cash Withdrawal'
        : `Transfer to ${txRecipient || 'Recipient'}`,
      category: isDeposit ? 'Deposit' : actionModal.mode === 'withdraw' ? 'Withdrawal' : 'Transfer',
      amount: numericAmount,
      transaction_type: isDeposit ? 'credit' : 'debit',
      status: 'Completed',
      receipt_number: `VV-${Math.floor(100000 + Math.random() * 900000)}`,
      created_at: new Date().toISOString(),
      counterparty: txNote || txRecipient || 'VeloVault',
    };

    setTransactions((prev) => [newTx, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `${newTx.title}`,
        description: `${isDeposit ? '+' : '-'}${formatCurrency(numericAmount)} processed.`,
        time: 'Just now',
        unread: true,
      },
      ...prev,
    ]);

    enqueueSnackbar(`${newTx.title} (${formatCurrency(numericAmount)}) completed!`, {
      variant: 'success',
    });
    setActionModal({ open: false, mode: 'transfer', recipient: '' });
  };

  const handleToggleCardFreeze = (cardId) => {
    setCards((prev) =>
      prev.map((c) => {
        if (c.id !== cardId) return c;
        const next = !c.frozen;
        enqueueSnackbar(next ? `${c.type} frozen.` : `${c.type} unfrozen.`, { variant: 'info' });
        return { ...c, frozen: next };
      })
    );
  };

  const handleToggleCardFavorite = (cardId) => {
    setCards((prev) =>
      prev.map((c) => ({
        ...c,
        favorite: c.id === cardId,
      }))
    );
    enqueueSnackbar('Primary card updated.', { variant: 'success' });
  };

  const handleIssueCard = ({ type, monthlyLimit }) => {
    const newCard = {
      id: `card-${Date.now()}`,
      type,
      card_number: `4532${Math.floor(100000000000 + Math.random() * 899999999999)}`,
      CVV: String(Math.floor(100 + Math.random() * 900)),
      date_issued: '12/26',
      expiration_date: '12/30',
      holder: userDisplayName.toUpperCase(),
      theme: type.includes('Credit') ? 'slate' : type.includes('Prepaid') ? 'cyan' : 'emerald',
      frozen: false,
      favorite: false,
      monthlyLimit,
      spent: 0,
    };
    setCards((prev) => [newCard, ...prev]);
    enqueueSnackbar(`${type} issued successfully!`, { variant: 'success' });
  };

  const handleApplyLoan = async (loanData) => {
    const due = new Date();
    due.setMonth(due.getMonth() + Number(loanData.duration || 12));

    const newLoan = {
      id: `loan-${Date.now()}`,
      ...loanData,
      status: false,
      start_date: new Date().toISOString().slice(0, 10),
      due_date: due.toISOString().slice(0, 10),
      paid_amount: 0,
    };

    setLoans((prev) => [newLoan, ...prev]);
    enqueueSnackbar('Loan application submitted for review.', { variant: 'success' });
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <AnimatedYPage>
      <div className="flex min-h-screen bg-[#060A13] text-slate-100">
        <SideNav mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

        <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-8">
          <NavBar
            userDisplayName={userDisplayName}
            userInitials={userInitials || 'VV'}
            isDemoMode={isDemoMode}
            balanceHidden={balanceHidden}
            onToggleBalanceHidden={() => setBalanceHidden((prev) => !prev)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
            onOpenTransfer={() => openActionModal('transfer')}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
          />

          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <Routes>
              <Route
                path="dashview"
                element={
                  <DashView
                    accounts={accounts}
                    transactions={transactions}
                    cards={cards}
                    beneficiaries={beneficiaries}
                    cashflow={DEMO_CASHFLOW}
                    balanceHidden={balanceHidden}
                    searchQuery={searchQuery}
                    onOpenActionModal={openActionModal}
                    onToggleCardFreeze={handleToggleCardFreeze}
                    onToggleCardFavorite={handleToggleCardFavorite}
                  />
                }
              />
              <Route
                path="transactions"
                element={
                  <TransactionsView
                    transactions={transactions}
                    balanceHidden={balanceHidden}
                    searchQuery={searchQuery}
                    onOpenActionModal={openActionModal}
                  />
                }
              />
              <Route
                path="cards"
                element={
                  <CardsView
                    cards={cards}
                    balanceHidden={balanceHidden}
                    onToggleFreeze={handleToggleCardFreeze}
                    onToggleFavorite={handleToggleCardFavorite}
                    onIssueCard={handleIssueCard}
                  />
                }
              />
              <Route
                path="loans"
                element={
                  <LoansView
                    loans={loans}
                    accounts={accounts}
                    balanceHidden={balanceHidden}
                    onApplyLoan={handleApplyLoan}
                  />
                }
              />
              <Route
                path="settings"
                element={<Settings userDisplayName={userDisplayName} />}
              />
              <Route path="*" element={<Navigate to="dashview" replace />} />
            </Routes>
          </main>
        </div>
      </div>

      {/* Transaction Action Modal */}
      {actionModal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setActionModal({ open: false, mode: 'transfer', recipient: '' })}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0D1424] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold capitalize text-white">
                {actionModal.mode} Funds
              </h2>
              <button
                type="button"
                onClick={() => setActionModal({ open: false, mode: 'transfer', recipient: '' })}
                className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleTransactionSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300">Account</label>
                <select
                  value={selectedAccountId}
                  onChange={(e) => setSelectedAccountId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                >
                  {accounts.map((acc) => (
                    <option key={acc.id} value={acc.id}>
                      {acc.account_type} ({formatCurrency(acc.balance)})
                    </option>
                  ))}
                </select>
              </div>

              {actionModal.mode === 'transfer' && (
                <div>
                  <label className="block text-xs font-medium text-slate-300">Recipient</label>
                  <input
                    type="text"
                    required
                    value={txRecipient}
                    onChange={(e) => setTxRecipient(e.target.value)}
                    placeholder="Recipient name or account number"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-300">Amount ($)</label>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  required
                  value={txAmount}
                  onChange={(e) => setTxAmount(e.target.value)}
                  placeholder="0.00"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 font-mono text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">Reference Note (Optional)</label>
                <input
                  type="text"
                  value={txNote}
                  onChange={(e) => setTxNote(e.target.value)}
                  placeholder="e.g. Monthly rent or invoice #104"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActionModal({ open: false, mode: 'transfer', recipient: '' })}
                  className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold capitalize text-slate-950 hover:bg-emerald-400"
                >
                  Confirm {actionModal.mode}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AnimatedYPage>
  );
}

export default CustomerDash;