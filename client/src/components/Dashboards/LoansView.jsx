import React, { useState, useMemo } from 'react';
import { FiCheckCircle, FiClock, FiLayers, FiPlus } from 'react-icons/fi';
import { formatCurrency } from '../../services/bankingData';

function LoansView({ loans, accounts, balanceHidden, onApplyLoan }) {
  const [amount, setAmount] = useState(5000);
  const [duration, setDuration] = useState(12);
  const [loanType, setLoanType] = useState('Personal Growth Loan');
  const [collateral, setCollateral] = useState('Savings Deposit Guarantee');

  const interestRate = loanType === 'Business Expansion' ? 9.5 : 8.5;

  const estimatedMonthly = useMemo(() => {
    const principal = Number(amount || 0);
    const months = Number(duration || 1);
    const total = principal * (1 + (interestRate / 100) * (months / 12));
    return total / months;
  }, [amount, duration, interestRate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onApplyLoan({
      loan_type: loanType,
      amount: Number(amount),
      duration: Number(duration),
      interest_rate: interestRate,
      collateral,
      bank_account: accounts[0]?.id,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">Loans &amp; Credit</h1>
        <p className="mt-1 text-sm text-slate-400">
          Estimate monthly installments and apply for instant credit facilities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Calculator & Application */}
        <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <FiPlus className="h-5 w-5 text-emerald-400" /> Apply for a Loan
          </h2>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300">Loan Product</label>
              <select
                value={loanType}
                onChange={(e) => setLoanType(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
              >
                <option value="Personal Growth Loan">Personal Growth Loan (8.5% APR)</option>
                <option value="Business Expansion">Business Expansion (9.5% APR)</option>
                <option value="Asset Financing">Asset Financing (8.5% APR)</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Amount</span>
                <span className="font-mono font-semibold text-emerald-400">
                  {formatCurrency(amount, false)}
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="50000"
                step="500"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Repayment Period</span>
                <span className="font-mono font-semibold text-white">{duration} months</span>
              </div>
              <input
                type="range"
                min="3"
                max="48"
                step="3"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">Collateral / Security</label>
              <input
                type="text"
                required
                value={collateral}
                onChange={(e) => setCollateral(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4">
              <p className="text-xs text-slate-300">Estimated Monthly Installment</p>
              <p className="mt-1 font-mono text-2xl font-bold text-emerald-400">
                {formatCurrency(estimatedMonthly, false)}
                <span className="text-xs font-normal text-slate-400"> / month</span>
              </p>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Submit Loan Application
            </button>
          </form>
        </div>

        {/* Active Loans */}
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <FiLayers className="h-5 w-5 text-emerald-400" /> Active Facilities
            </h2>

            <div className="mt-4 space-y-4">
              {loans.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-400">
                  You currently have no active loans.
                </p>
              ) : (
                loans.map((loan) => {
                  const pct = Math.min(
                    100,
                    Math.round(((loan.paid_amount || 0) / (loan.amount || 1)) * 100)
                  );
                  return (
                    <div
                      key={loan.id}
                      className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-base font-bold text-white">
                            {loan.loan_type}
                          </h3>
                          <p className="text-xs text-slate-400">
                            {loan.duration} months · {loan.interest_rate}% APR · Due {loan.due_date}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            loan.status
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : 'bg-amber-500/15 text-amber-300'
                          }`}
                        >
                          {loan.status ? (
                            <>
                              <FiCheckCircle className="h-3 w-3" /> Approved
                            </>
                          ) : (
                            <>
                              <FiClock className="h-3 w-3" /> Under Review
                            </>
                          )}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between text-xs">
                        <span className="text-slate-400">Repayment Progress</span>
                        <span className="font-mono text-slate-200">
                          {formatCurrency(loan.paid_amount || 0, balanceHidden)} /{' '}
                          {formatCurrency(loan.amount, balanceHidden)}
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoansView;
