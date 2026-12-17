import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaInstagram, FaYoutube, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { CiFacebook } from 'react-icons/ci';
import { FiShield } from 'react-icons/fi';
import BrandLogo from './BrandLogo';

function Footer() {
  const socialIcons = [
    { icon: CiFacebook, label: 'Facebook' },
    { icon: FaInstagram, label: 'Instagram' },
    { icon: FaXTwitter, label: 'X' },
    { icon: FaYoutube, label: 'YouTube' },
    { icon: FaLinkedinIn, label: 'LinkedIn' },
    { icon: FaWhatsapp, label: 'WhatsApp' },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#04070E] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <BrandLogo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Modern digital banking built for individuals, groups, and businesses. Manage accounts,
              cards, loans, and instant transfers seamlessly from anywhere.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <FiShield className="h-3.5 w-3.5" />
              Regulated by the Central Bank of Kenya
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <NavLink to="/" className="transition hover:text-emerald-400">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" className="transition hover:text-emerald-400">
                  Banking Services
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="transition hover:text-emerald-400">
                  About VeloVault
                </NavLink>
              </li>
              <li>
                <NavLink to="/customer_dashboard/dashview" className="transition hover:text-emerald-400">
                  Customer Portal
                </NavLink>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Account & Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <NavLink to="/register" className="transition hover:text-emerald-400">
                  Open an Account
                </NavLink>
              </li>
              <li>
                <NavLink to="/signin" className="transition hover:text-emerald-400">
                  Sign In
                </NavLink>
              </li>
              <li>
                <span className="text-slate-500">24/7 Support: support@velovault.ke</span>
              </li>
              <li className="flex items-center gap-3 pt-2">
                {socialIcons.map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href={`#${label.toLowerCase()}`}
                    onClick={(e) => e.preventDefault()}
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} VeloVault. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="cursor-pointer transition hover:text-slate-300">Terms & Conditions</span>
            <span className="cursor-pointer transition hover:text-slate-300">Privacy Statement</span>
            <span className="cursor-pointer transition hover:text-slate-300">Cookie Policy</span>
            <span className="cursor-pointer transition hover:text-slate-300">Customer Promise</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;