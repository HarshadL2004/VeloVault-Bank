import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import ReCAPTCHA from 'react-google-recaptcha';
import { BiHide, BiShowAlt } from 'react-icons/bi';
import { FiAlertCircle, FiArrowRight, FiLock, FiMail, FiShield } from 'react-icons/fi';
import { useAppContext } from '../services/utils';
import AnimatedYPage from './AnimatedYPage';
import BrandLogo from './BrandLogo';

function SignIn() {
  const { signIn, loading } = useAppContext();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const recaptchaKey = process.env.REACT_APP_RECAPTCHA_SITE_KEY;
  const [recaptchaVerified, setRecaptchaVerified] = useState(!recaptchaKey);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.email.trim() || !formData.password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    if (recaptchaKey && !recaptchaVerified) {
      setErrorMsg('Please complete the verification challenge.');
      return;
    }

    const result = await signIn({
      email: formData.email.trim(),
      password: formData.password,
    });

    if (!result.ok && result.error) {
      setErrorMsg(result.error);
    }
  };

  return (
    <AnimatedYPage>
      <div className="relative flex min-h-[calc(100vh-70px)] items-center justify-center px-4 py-12 sm:px-6">
        <div className="pointer-events-none absolute top-10 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[110px]" />

        <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#0B1120]/95 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
          <div className="flex flex-col items-center text-center">
            <BrandLogo />
            <h1 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
              Welcome back
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Sign in to access your accounts, cards, and instant transfers.
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-200"
            >
              <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="signin-email" className="block text-xs font-medium text-slate-300">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <FiMail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="signin-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#060A13] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="signin-password" className="block text-xs font-medium text-slate-300">
                  Password
                </label>
              </div>
              <div className="relative mt-1.5">
                <FiLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="signin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-white/10 bg-[#060A13] py-3 pl-10 pr-11 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-emerald-400"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <BiShowAlt size={20} /> : <BiHide size={20} />}
                </button>
              </div>
            </div>

            {recaptchaKey && (
              <div className="flex justify-center pt-1">
                <ReCAPTCHA
                  sitekey={recaptchaKey}
                  theme="dark"
                  onChange={(val) => setRecaptchaVerified(Boolean(val))}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !recaptchaVerified}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <FiArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-5 border-t border-white/10 pt-5 text-center">
            <NavLink
              to="/customer_dashboard/dashview"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-emerald-500/30 hover:bg-white/10"
            >
              <FiShield className="h-3.5 w-3.5 text-emerald-400" />
              Preview Interactive Demo Dashboard
            </NavLink>

            <p className="mt-4 text-sm text-slate-400">
              Don&apos;t have an account?{' '}
              <NavLink to="/register" className="font-semibold text-emerald-400 hover:text-emerald-300">
                Create one free
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </AnimatedYPage>
  );
}

export default SignIn;