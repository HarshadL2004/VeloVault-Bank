import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiCreditCard,
  FiGlobe,
  FiLock,
  FiSend,
  FiShield,
  FiTrendingUp,
  FiUsers,
  FiX,
  FiZap,
} from 'react-icons/fi';
import AnimatedYPage from './AnimatedYPage';
import Footer from './Footer';

const CARD_PRODUCTS = [
  {
    id: 'debit',
    title: 'Visa Debit Card',
    badge: 'Everyday Banking',
    image: '/visa0.png',
    summary: 'Faster, safer, and more convenient than cash for daily spending and global ATMs.',
    perks: ['Zero monthly maintenance fee', 'Instant card freeze in-app', 'Contactless & Apple/Google Pay ready'],
  },
  {
    id: 'credit',
    title: 'Visa Credit Card',
    badge: 'Flexible Credit',
    image: '/visa1.png',
    summary: 'Smart revolving credit designed with transparent rates and up to 45 days interest-free.',
    perks: ['Up to 2% cashback on groceries & fuel', 'Real-time spend notifications', 'Flexible monthly repayment'],
  },
  {
    id: 'prepaid',
    title: 'VeloVault Prepaid Card',
    badge: 'Budget Control',
    image: '/visa2.png',
    summary: 'Load only what you need—ideal for travel, subscriptions, and online shopping without a checking account.',
    perks: ['No VeloVault account required', 'Instant top-up via mobile money', 'Protected against overspending'],
  },
  {
    id: 'platinum',
    title: 'Platinum Executive Card',
    badge: 'VIP Tier',
    image: '/visa3.png',
    summary: 'Enjoy complimentary global airport VIP lounge access, concierge support, and higher daily limits.',
    perks: ['1,200+ global airport lounges', 'Zero FX markup abroad', 'Dedicated relationship manager'],
  },
];

const STATS = [
  { label: 'Branches & ATMs', value: '100+', icon: FiGlobe },
  { label: 'Active Customers', value: '10K+', icon: FiUsers },
  { label: 'Platform Uptime', value: '99.98%', icon: FiZap },
  { label: 'Encrypted Protection', value: '256-bit', icon: FiShield },
];

const FEATURES = [
  {
    title: 'Instant Transfers',
    description: 'Send funds locally or across borders in seconds with live exchange rates and transparent fees.',
    icon: FiSend,
  },
  {
    title: 'Smart Cash Flow',
    description: 'Track income, spending categories, and savings goals automatically inside your dashboard.',
    icon: FiTrendingUp,
  },
  {
    title: 'Card Controls',
    description: 'Freeze cards, reveal virtual CVVs, set spending limits, and switch primary cards in one tap.',
    icon: FiCreditCard,
  },
  {
    title: 'Bank-Grade Security',
    description: 'Multi-layered JWT authentication, real-time sign-in alerts, and CBK-regulated custody.',
    icon: FiLock,
  },
];

function Main() {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <AnimatedYPage>
      <div className="relative overflow-hidden">
        {/* Ambient radial glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[130px]" />

        {/* Hero Section */}
        <section className="bg-grid-pattern relative border-b border-white/5">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Next-Generation Digital Banking
              </div>

              <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Banking{' '}
                <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                  simply
                </span>{' '}
                made for your next move.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Manage personal and business accounts, issue virtual cards, track real-time cash flow,
                and transfer funds seamlessly. We are your partner—go above, go beyond.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <NavLink
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-emerald-400"
                >
                  Open Free Account
                  <FiArrowUpRight className="h-4 w-4" />
                </NavLink>
                <NavLink
                  to="/customer_dashboard/dashview"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
                >
                  Explore Live Dashboard
                  <FiArrowRight className="h-4 w-4" />
                </NavLink>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <FiCheckCircle className="h-4 w-4 text-emerald-400" /> No hidden monthly fees
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiCheckCircle className="h-4 w-4 text-emerald-400" /> Instant account setup
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiCheckCircle className="h-4 w-4 text-emerald-400" /> Regulated by CBK
                </span>
              </div>
            </div>

            {/* Interactive Fintech Preview Widget */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-3xl border border-white/10 bg-[#0D1424]/90 p-6 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Total Portfolio Balance
                    </p>
                    <p className="mt-1 font-mono text-3xl font-bold text-white">$60,750.75</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                    +12.4% this mo
                  </span>
                </div>

                {/* Stylized Virtual Card */}
                <div className="mt-6 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-slate-900 p-5 text-white shadow-xl ring-1 ring-white/20">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold tracking-wide">VeloVault Platinum</span>
                    <span className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-semibold">
                      VISA
                    </span>
                  </div>
                  <p className="mt-7 font-mono text-lg tracking-widest text-white/95">
                    4532 •••• •••• 9042
                  </p>
                  <div className="mt-5 flex items-center justify-between text-xs text-white/80">
                    <div>
                      <p className="text-[10px] uppercase text-white/60">Card Holder</p>
                      <p className="font-medium text-white">ALEX MORGAN</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-white/60">Expires</p>
                      <p className="font-mono font-medium text-white">04/28</p>
                    </div>
                  </div>
                </div>

                {/* Mini Activity Rows */}
                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                        <FiTrendingUp className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-medium text-slate-100">Salary Deposit</p>
                        <p className="text-xs text-slate-400">Completed · Today</p>
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-emerald-400">+$4,850.00</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                        <FiSend className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-medium text-slate-100">Instant Transfer</p>
                        <p className="text-xs text-slate-400">Sarah Jenkins · Yesterday</p>
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-slate-200">-$420.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {STATS.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-[#0B1120] p-5 transition hover:border-emerald-500/30"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {value}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-slate-400 sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Platform Features */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Built For Speed & Clarity
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Everything you need in one place
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Designed to make everyday banking effortless, transparent, and secure.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="group rounded-2xl border border-white/10 bg-[#0B1120] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/35"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition group-hover:bg-emerald-500 group-hover:text-slate-950">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cards Showcase */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Cards Tailored To You
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Choose your VeloVault card
              </h2>
            </div>
            <NavLink
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              View all banking services <FiArrowRight className="h-4 w-4" />
            </NavLink>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CARD_PRODUCTS.map((card) => (
              <div
                key={card.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1120] p-5 transition duration-300 hover:border-emerald-500/40"
              >
                <div>
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 to-slate-800/80 p-3">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-contain transition duration-300 hover:scale-105"
                    />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                    {card.badge}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCard(card)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-emerald-500/40 hover:bg-emerald-500 hover:text-slate-950"
                >
                  Learn More
                  <FiArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-r from-emerald-950/70 via-[#0B1526] to-teal-950/60 p-8 sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Ready to experience smarter banking?
                </h2>
                <p className="mt-2 text-sm text-slate-300 sm:text-base">
                  Create your VeloVault profile in under two minutes or preview the interactive customer
                  dashboard right now.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <NavLink
                  to="/register"
                  className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  Get Started Free
                </NavLink>
                <NavLink
                  to="/signin"
                  className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Sign In
                </NavLink>
              </div>
            </div>
          </div>
        </section>

        {/* Card Detail Modal */}
        {selectedCard && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedCard(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0D1424] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                    {selectedCard.badge}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {selectedCard.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="rounded-lg border border-white/10 p-1.5 text-slate-400 transition hover:text-white"
                  aria-label="Close card details"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex h-44 items-center justify-center rounded-xl bg-slate-900/90 p-4">
                <img
                  src={selectedCard.image}
                  alt={selectedCard.title}
                  className="h-full w-full object-contain"
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{selectedCard.summary}</p>

              <ul className="mt-4 space-y-2">
                {selectedCard.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2 text-sm text-slate-200">
                    <FiCheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                    {perk}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/5"
                >
                  Close
                </button>
                <NavLink
                  to="/register"
                  className="rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  Apply Now
                </NavLink>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </AnimatedYPage>
  );
}

export default Main;