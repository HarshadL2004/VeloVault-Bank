import { useState, useRef, useEffect } from 'react';
import {
  FiBell,
  FiCheck,
  FiEye,
  FiEyeOff,
  FiMenu,
  FiSearch,
  FiSend,
} from 'react-icons/fi';

function NavBar({
  userDisplayName,
  userInitials,
  isDemoMode,
  balanceHidden,
  onToggleBalanceHidden,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  onOpenTransfer,
  onOpenMobileMenu,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060A13]/85 px-4 py-3.5 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3">
        {/* Left: Mobile Menu + Greeting */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 hover:bg-white/10 lg:hidden"
            aria-label="Open menu"
          >
            <FiMenu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 font-display text-sm font-bold text-slate-950 ring-2 ring-emerald-500/30">
              {userInitials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-display text-sm font-bold text-white sm:text-base">
                  {userDisplayName}
                </p>
                {isDemoMode && (
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
                    Demo Preview
                  </span>
                )}
              </div>
              <p className="hidden text-xs text-slate-400 sm:block">
                Personal &amp; Wealth Portfolio
              </p>
            </div>
          </div>
        </div>

        {/* Center: Search */}
        <div className="hidden max-w-sm flex-1 md:block">
          <div className="relative">
            <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search transactions, receipts, contacts..."
              className="w-full rounded-xl border border-white/10 bg-[#0B1120] py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleBalanceHidden}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            title={balanceHidden ? 'Show balances' : 'Hide balances'}
          >
            {balanceHidden ? <FiEye className="h-4 w-4" /> : <FiEyeOff className="h-4 w-4" />}
            <span className="hidden sm:inline">{balanceHidden ? 'Show' : 'Hide'}</span>
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-200 transition hover:bg-white/10"
              aria-label="Notifications"
            >
              <FiBell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-slate-950">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-white/10 bg-[#0D1424] p-4 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="font-display text-sm font-bold text-white">Notifications</span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                    >
                      <FiCheck className="h-3.5 w-3.5" /> Mark all read
                    </button>
                  )}
                </div>
                <div className="mt-2 max-h-64 space-y-2 overflow-y-auto">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-xl p-2.5 text-xs ${
                        item.unread ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-100">
                        <span>{item.title}</span>
                        <span className="text-[10px] font-normal text-slate-400">{item.time}</span>
                      </div>
                      <p className="mt-1 text-slate-400">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenTransfer}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 sm:text-sm"
          >
            <FiSend className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Send Money</span>
            <span className="sm:hidden">Send</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default NavBar;