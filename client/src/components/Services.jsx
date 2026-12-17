import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiArrowUpRight,
  FiBriefcase,
  FiGlobe,
  FiLayers,
  FiRefreshCw,
  FiTrendingUp,
  FiUser,
  FiUsers,
} from 'react-icons/fi';
import AnimatedYPage from './AnimatedYPage';
import Footer from './Footer';

const SERVICES_LIST = [
  {
    id: 'personal',
    category: 'Personal',
    title: 'Personal Banking',
    subtitle: 'What are your financial aspirations?',
    description:
      'We walk with you to empower your financial future. Our personal checking and savings accounts are tailored for your day-to-day financial freedom.',
    highlights: ['Zero-fee digital transfers', 'Instant virtual debit cards', 'Automated savings goals'],
    icon: FiUser,
  },
  {
    id: 'business',
    category: 'Business',
    title: 'Business Banking',
    subtitle: 'Solutions built to help your business grow',
    description:
      'A dedicated financial partner for every stage of your business journey—from startup working capital to streamlined supplier payouts.',
    highlights: ['Multi-user approvals', 'Automated payroll disbursements', 'Business credit lines'],
    icon: FiBriefcase,
  },
  {
    id: 'corporate',
    category: 'Business',
    title: 'Corporate & Institutional Banking',
    subtitle: 'Services tailored for enterprise scale',
    description:
      'Custom liquidity management, bulk settlement APIs, and structured financing tailored to institutional financial requirements.',
    highlights: ['Dedicated treasury desk', 'Custom credit facilities', 'Real-time cash reporting'],
    icon: FiLayers,
  },
  {
    id: 'groups',
    category: 'Personal',
    title: 'Groups & Chamas',
    subtitle: 'Modern banking for investment groups',
    description:
      'Keep member contributions transparent and automated. Group banking facilities ensure your chama or investment club thrives.',
    highlights: ['Transparent member ledgers', 'Multi-signatory withdrawals', 'Group investment access'],
    icon: FiUsers,
  },
  {
    id: 'cooperatives',
    category: 'Business',
    title: 'Co-operatives',
    subtitle: 'Capacity building & advisory services',
    description:
      'VeloVault empowers co-operatives through structured advisory, training services, and specialized digital settlement accounts.',
    highlights: ['SACCO liquidity support', 'Governance advisory', 'Member collection channels'],
    icon: FiTrendingUp,
  },
  {
    id: 'transfer',
    category: 'Transfers & FX',
    title: 'Money Transfer',
    subtitle: 'Fast domestic & international transfers',
    description:
      'A complete suite of mobile money, EFT, RTGS, and cross-border remittance channels to move money effortlessly.',
    highlights: ['Instant P2P & M-Pesa', 'SWIFT international wires', 'Live transfer tracking'],
    icon: FiRefreshCw,
  },
  {
    id: 'treasury',
    category: 'Transfers & FX',
    title: 'Treasury & FX Products',
    subtitle: 'Flexible foreign exchange conversions',
    description:
      'Convert major currencies with competitive spreads—settle immediately or schedule up to 2 working days ahead for convenience.',
    highlights: ['Same-day & T+2 settlement', 'Competitive spot FX rates', 'Hedging guidance'],
    icon: FiGlobe,
  },
];

const CATEGORIES = ['All', 'Personal', 'Business', 'Transfers & FX'];

function Services() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((item) => item.category === activeCategory);

  return (
    <AnimatedYPage>
      <div>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              Financial Solutions
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Banking services built around your goals.
            </h1>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              From everyday personal accounts to corporate treasury and group chamas, discover tools
              designed for speed, clarity, and growth.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? 'bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Services Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map(({ id, category, title, subtitle, description, highlights, icon: Icon }) => (
              <div
                key={id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1120] p-6 transition duration-300 hover:border-emerald-500/35"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                      {category}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-xl font-bold text-white">{title}</h2>
                  <p className="mt-1 text-xs font-medium text-emerald-400">{subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{description}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-slate-300">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <NavLink
                  to="/register"
                  className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-emerald-500/40 hover:bg-emerald-500 hover:text-slate-950"
                >
                  Get Started <FiArrowUpRight className="h-4 w-4" />
                </NavLink>
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </AnimatedYPage>
  );
}

export default Services;