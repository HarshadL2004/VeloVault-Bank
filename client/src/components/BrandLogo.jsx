import React from 'react';
import { NavLink } from 'react-router-dom';

function BrandLogo({ to = '/', compact = false }) {
  return (
    <NavLink to={to} className="inline-flex items-center gap-2.5 group no-underline focus:outline-none">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/25 ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
        <svg
          className="h-5 w-5 text-slate-950"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" />
          <path d="M12 12l9-5" />
          <path d="M12 12v10" />
          <path d="M12 12L3 7" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-xl font-extrabold tracking-tight text-white">
          Velo<span className="text-emerald-400">Vault</span>
        </span>
      )}
    </NavLink>
  );
}

export default BrandLogo;
