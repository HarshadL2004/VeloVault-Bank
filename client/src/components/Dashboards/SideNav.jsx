import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiCreditCard,
  FiGrid,
  FiHome,
  FiLayers,
  FiLogOut,
  FiRepeat,
  FiSettings,
  FiX,
} from 'react-icons/fi';
import { useAppContext } from '../../services/utils';
import BrandLogo from '../BrandLogo';

const NAV_ITEMS = [
  { to: '/customer_dashboard/dashview', label: 'Overview', icon: FiGrid },
  { to: '/customer_dashboard/transactions', label: 'Transactions', icon: FiRepeat },
  { to: '/customer_dashboard/cards', label: 'My Cards', icon: FiCreditCard },
  { to: '/customer_dashboard/loans', label: 'Loans', icon: FiLayers },
  { to: '/customer_dashboard/settings', label: 'Settings', icon: FiSettings },
];

function SideNav({ mobileOpen, onClose }) {
  const { auth, handleLogout, navigate } = useAppContext();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
      isActive
        ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30'
        : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
    }`;

  const renderLinks = (onItemClick) => (
    <nav className="flex flex-1 flex-col gap-1.5" aria-label="Dashboard navigation">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} onClick={onItemClick} className={linkClass}>
          <Icon className="h-4 w-4 shrink-0" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[#080D1A] p-5 lg:flex">
        <div className="mb-8 px-1">
          <BrandLogo />
        </div>

        {renderLinks(undefined)}

        <div className="mt-auto space-y-2 border-t border-white/10 pt-4">
          <NavLink
            to="/"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-slate-100"
          >
            <FiHome className="h-4 w-4" />
            <span>Back to Home</span>
          </NavLink>

          {auth ? (
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-300 transition hover:bg-rose-500/10"
            >
              <FiLogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/signin')}
              className="flex w-full items-center justify-center rounded-xl bg-emerald-500 px-3.5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Sign In to Save
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-white/10 bg-[#080D1A] p-5">
            <div className="mb-6 flex items-center justify-between">
              <BrandLogo />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
                aria-label="Close navigation"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>
            {renderLinks(onClose)}
            <div className="mt-auto space-y-2 border-t border-white/10 pt-4">
              <NavLink
                to="/"
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white"
              >
                <FiHome className="h-4 w-4" />
                <span>Back to Home</span>
              </NavLink>
              {auth && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    handleLogout();
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-300 hover:bg-rose-500/10"
                >
                  <FiLogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Bottom Nav Bar */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-white/10 bg-[#080D1A]/95 px-2 py-2 backdrop-blur-xl lg:hidden"
        aria-label="Mobile quick navigation"
      >
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                isActive ? 'text-emerald-400' : 'text-slate-400'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default SideNav;