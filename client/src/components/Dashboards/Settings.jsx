import React, { useState } from 'react';
import { enqueueSnackbar } from 'notistack';
import { FiBell, FiCheck, FiLock, FiUser } from 'react-icons/fi';
import { useAppContext } from '../../services/utils';

function Settings({ userDisplayName }) {
  const { branches } = useAppContext();
  const [activeTab, setActiveTab] = useState('profile');

  const [profile, setProfile] = useState({
    fullName: userDisplayName || 'Alex Morgan',
    email: 'alex.morgan@velovault.ke',
    phone: '+254 712 345 678',
    branch: branches[0]?.id || '',
  });

  const [prefs, setPrefs] = useState({
    emailProduct: true,
    emailSecurity: true,
    smsTransactions: true,
    smsMarketing: false,
  });

  const [passwords, setPasswords] = useState({
    current: '',
    next: '',
    confirm: '',
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    enqueueSnackbar('Profile details updated.', { variant: 'success' });
  };

  const handleSavePrefs = (e) => {
    e.preventDefault();
    enqueueSnackbar('Notification preferences saved.', { variant: 'success' });
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (passwords.next.length < 6) {
      enqueueSnackbar('New password must be at least 6 characters.', { variant: 'error' });
      return;
    }
    if (passwords.next !== passwords.confirm) {
      enqueueSnackbar('New passwords do not match.', { variant: 'error' });
      return;
    }
    setPasswords({ current: '', next: '', confirm: '' });
    enqueueSnackbar('Password updated successfully.', { variant: 'success' });
  };

  const ToggleRow = ({ label, description, checked, onChange }) => (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-white/20">
      <div>
        <p className="text-sm font-medium text-white">{label}</p>
        <p className="text-xs text-slate-400">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
          checked ? 'bg-emerald-500' : 'bg-slate-700'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </label>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">Account Settings</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage your profile, notification alerts, and security credentials.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
        {[
          { id: 'profile', label: 'Profile', icon: FiUser },
          { id: 'notifications', label: 'Notifications', icon: FiBell },
          { id: 'security', label: 'Security & Password', icon: FiLock },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
              activeTab === id
                ? 'bg-emerald-500 text-slate-950 font-semibold'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <form
          onSubmit={handleSaveProfile}
          className="max-w-2xl rounded-2xl border border-white/10 bg-[#0B1120] p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-white">Personal Information</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">Full Name</label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300">Phone Number</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">Email Address</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">Primary Branch</label>
            <select
              value={profile.branch}
              onChange={(e) => setProfile((p) => ({ ...p, branch: e.target.value }))}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
            >
              {branches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-2 text-right">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              <FiCheck className="h-4 w-4" /> Save Changes
            </button>
          </div>
        </form>
      )}

      {activeTab === 'notifications' && (
        <form
          onSubmit={handleSavePrefs}
          className="max-w-2xl rounded-2xl border border-white/10 bg-[#0B1120] p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-white">Notification Preferences</h2>
          <div className="space-y-3">
            <ToggleRow
              label="Security & Sign-in Alerts (Email)"
              description="Get notified immediately on new device logins or password changes."
              checked={prefs.emailSecurity}
              onChange={() => setPrefs((p) => ({ ...p, emailSecurity: !p.emailSecurity }))}
            />
            <ToggleRow
              label="Product & Statement Updates (Email)"
              description="Receive monthly PDF statements and feature announcements."
              checked={prefs.emailProduct}
              onChange={() => setPrefs((p) => ({ ...p, emailProduct: !p.emailProduct }))}
            />
            <ToggleRow
              label="Instant Transaction SMS"
              description="Real-time SMS receipts for deposits, transfers, and card spend."
              checked={prefs.smsTransactions}
              onChange={() => setPrefs((p) => ({ ...p, smsTransactions: !p.smsTransactions }))}
            />
            <ToggleRow
              label="Promotions & Partner Offers (SMS)"
              description="Occasional cashback and travel lounge privileges."
              checked={prefs.smsMarketing}
              onChange={() => setPrefs((p) => ({ ...p, smsMarketing: !p.smsMarketing }))}
            />
          </div>

          <div className="pt-2 text-right">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              <FiCheck className="h-4 w-4" /> Save Preferences
            </button>
          </div>
        </form>
      )}

      {activeTab === 'security' && (
        <form
          onSubmit={handleUpdatePassword}
          className="max-w-2xl rounded-2xl border border-white/10 bg-[#0B1120] p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-white">Update Password</h2>
          <div>
            <label className="block text-xs font-medium text-slate-300">Current Password</label>
            <input
              type="password"
              required
              value={passwords.current}
              onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))}
              placeholder="Enter current password"
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">New Password</label>
              <input
                type="password"
                required
                value={passwords.next}
                onChange={(e) => setPasswords((p) => ({ ...p, next: e.target.value }))}
                placeholder="Min 6 characters"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300">Confirm New Password</label>
              <input
                type="password"
                required
                value={passwords.confirm}
                onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))}
                placeholder="Repeat new password"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060A13] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="pt-2 text-right">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              <FiLock className="h-4 w-4" /> Update Password
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default Settings;