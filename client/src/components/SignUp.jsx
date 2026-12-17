import { useState, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { BiHide, BiShowAlt } from 'react-icons/bi';
import {
  FiAlertCircle,
  FiArrowRight,
  FiCheck,
  FiLock,
  FiMail,
  FiMapPin,
  FiUser,
} from 'react-icons/fi';
import { useAppContext } from '../services/utils';
import AnimatedYPage from './AnimatedYPage';
import BrandLogo from './BrandLogo';

function SignUp() {
  const { branches, registerUser, loading, scrollToTop } = useAppContext();

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    primary_branch: '',
    password: '',
    confirm_password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const passwordScore = useMemo(() => {
    const p = formData.password;
    let score = 0;
    if (p.length >= 8) score += 1;
    if (/[A-Z]/.test(p)) score += 1;
    if (/[0-9]/.test(p)) score += 1;
    if (/[^A-Za-z0-9]/.test(p)) score += 1;
    return score;
  }, [formData.password]);

  const strengthMeta = [
    { label: 'Too short', color: 'bg-slate-600' },
    { label: 'Weak', color: 'bg-rose-500' },
    { label: 'Fair', color: 'bg-amber-500' },
    { label: 'Good', color: 'bg-teal-400' },
    { label: 'Strong', color: 'bg-emerald-500' },
  ][passwordScore];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.first_name.trim() || !formData.last_name.trim()) {
      setErrorMsg('Please enter your first and last name.');
      return;
    }

    if (!formData.email.trim()) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (formData.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (formData.password !== formData.confirm_password) {
      setErrorMsg('Passwords do not match. Please verify both fields.');
      return;
    }

    const payload = {
      first_name: formData.first_name.trim(),
      last_name: formData.last_name.trim(),
      email: formData.email.trim(),
      password: formData.password,
    };

    if (formData.primary_branch && !String(formData.primary_branch).startsWith('demo-')) {
      payload.primary_branch = formData.primary_branch;
    }

    const result = await registerUser(payload);
    if (!result.ok && result.error) {
      setErrorMsg(result.error);
    }
  };

  return (
    <AnimatedYPage>
      <div className="relative flex min-h-[calc(100vh-70px)] items-center justify-center px-4 py-12 sm:px-6">
        <div className="pointer-events-none absolute top-10 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />

        <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#0B1120]/95 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
          <div className="flex flex-col items-center text-center">
            <BrandLogo />
            <h1 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
              Open your VeloVault account
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Fast, paperless onboarding—get started in less than two minutes.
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="first_name" className="block text-xs font-medium text-slate-300">
                  First Name
                </label>
                <div className="relative mt-1.5">
                  <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="first_name"
                    name="first_name"
                    type="text"
                    required
                    value={formData.first_name}
                    onChange={handleChange}
                    placeholder="Alex"
                    className="w-full rounded-xl border border-white/10 bg-[#060A13] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="last_name" className="block text-xs font-medium text-slate-300">
                  Last Name
                </label>
                <div className="relative mt-1.5">
                  <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="last_name"
                    name="last_name"
                    type="text"
                    required
                    value={formData.last_name}
                    onChange={handleChange}
                    placeholder="Morgan"
                    className="w-full rounded-xl border border-white/10 bg-[#060A13] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-xs font-medium text-slate-300">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <FiMail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex.morgan@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#060A13] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="primary_branch" className="block text-xs font-medium text-slate-300">
                Primary Branch
              </label>
              <div className="relative mt-1.5">
                <FiMapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  id="primary_branch"
                  name="primary_branch"
                  value={formData.primary_branch}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-xl border border-white/10 bg-[#060A13] py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                >
                  <option value="">Select your preferred branch (optional)</option>
                  {Array.isArray(branches) &&
                    branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-xs font-medium text-slate-300">
                Password
              </label>
              <div className="relative mt-1.5">
                <FiLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="signup-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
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

              {formData.password && (
                <div className="mt-2">
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`h-1 flex-1 rounded-full transition ${
                          passwordScore >= step ? strengthMeta.color : 'bg-white/10'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Strength: <span className="text-slate-200">{strengthMeta.label}</span>
                  </p>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="confirm_password" className="block text-xs font-medium text-slate-300">
                Confirm Password
              </label>
              <div className="relative mt-1.5">
                <FiLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="confirm_password"
                  name="confirm_password"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={formData.confirm_password}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  className="w-full rounded-xl border border-white/10 bg-[#060A13] py-3 pl-10 pr-11 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-emerald-400"
                  aria-label={showConfirm ? 'Hide confirmation password' : 'Show confirmation password'}
                >
                  {showConfirm ? <BiShowAlt size={20} /> : <BiHide size={20} />}
                </button>
              </div>
              {formData.confirm_password && formData.password === formData.confirm_password && (
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-emerald-400">
                  <FiCheck className="h-3.5 w-3.5" /> Passwords match
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <FiArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Already have an account?{' '}
            <NavLink
              to="/signin"
              onClick={scrollToTop}
              className="font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Sign In
            </NavLink>
          </p>
        </div>
      </div>
    </AnimatedYPage>
  );
}

export default SignUp;