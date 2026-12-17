import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';
import { FiArrowUpRight, FiLogOut, FiGrid } from 'react-icons/fi';
import { useAppContext } from '../services/utils';
import BrandLogo from './BrandLogo';

function Header() {
  const { auth, handleLogout, scrollToTop } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-emerald-400 bg-emerald-500/10'
        : 'text-slate-300 hover:text-white hover:bg-white/5'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060A13]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          <NavLink to="/" end onClick={scrollToTop} className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/services" onClick={scrollToTop} className={navLinkClass}>
            Services
          </NavLink>
          <NavLink to="/about" onClick={scrollToTop} className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/customer_dashboard/dashview" onClick={scrollToTop} className={navLinkClass}>
            Dashboard
          </NavLink>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {auth ? (
            <>
              <NavLink
                to="/customer_dashboard/dashview"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                <FiGrid className="h-4 w-4" />
                My Account
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/10"
              >
                <FiLogOut className="h-4 w-4" />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/signin"
                className="rounded-xl px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-white"
              >
                Sign In
              </NavLink>
              <NavLink
                to="/register"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                Open Account
                <FiArrowUpRight className="h-4 w-4" />
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:bg-white/10 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <HiX className="h-6 w-6" /> : <HiOutlineMenuAlt3 className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B1120] px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-1">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/services" onClick={() => setMobileOpen(false)} className={navLinkClass}>
              Services
            </NavLink>
            <NavLink to="/about" onClick={() => setMobileOpen(false)} className={navLinkClass}>
              About
            </NavLink>
            <NavLink
              to="/customer_dashboard/dashview"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              Dashboard
            </NavLink>
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
            {auth ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleLogout();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200"
              >
                <FiLogOut className="h-4 w-4" />
                Sign Out
              </button>
            ) : (
              <>
                <NavLink
                  to="/signin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200"
                >
                  Sign In
                </NavLink>
                <NavLink
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
                >
                  Open Account
                  <FiArrowUpRight className="h-4 w-4" />
                </NavLink>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;