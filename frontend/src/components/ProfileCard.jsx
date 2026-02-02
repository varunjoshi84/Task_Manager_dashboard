import { useState } from 'react';
import { useAuth } from '../hooks/useAuth.jsx';
import { validateName, validateEmail } from '../utils/validation';

export default function ProfileCard() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    if (nameErr) {
      setError(nameErr);
      return;
    }
    if (emailErr) {
      setError(emailErr);
      return;
    }

    setLoading(true);
    try {
      await updateProfile({ name: name.trim(), email: email.trim() });
      setSuccess('Profile updated successfully.');
      setEditing(false);
    } catch (err) {
      setError(err.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setError('');
    setEditing(false);
  };

  const handleStartEdit = () => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setError('');
    setSuccess('');
    setEditing(true);
  };

  if (!user) return null;

  const initials = user.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || '?';

  return (
    <div className="card p-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400 font-semibold text-lg">
          {initials}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Your profile</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage your account details</p>
        </div>
      </div>

      {!editing ? (
        <>
          <dl className="space-y-3">
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Name</dt>
              <dd className="mt-0.5 text-slate-800 dark:text-slate-100 font-medium">{user.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Email</dt>
              <dd className="mt-0.5 text-slate-800 dark:text-slate-100 font-medium">{user.email}</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={handleStartEdit}
            className="mt-4 text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
          >
            Update profile
          </button>
        </>
      ) : (
        <form onSubmit={handleSave} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-100 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-100 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-sm">
              {success}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              disabled={loading}
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
