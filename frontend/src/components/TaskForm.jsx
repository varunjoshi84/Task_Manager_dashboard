import { useState } from 'react';
import { validateTaskTitle } from '../utils/validation';

export default function TaskForm({ onSubmit, initialValues = {}, onCancel }) {
  const [title, setTitle] = useState(initialValues.title || '');
  const [description, setDescription] = useState(initialValues.description || '');
  const [status, setStatus] = useState(initialValues.status || 'pending');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const titleErr = validateTaskTitle(title);
    if (titleErr) {
      setError(titleErr);
      return;
    }

    setLoading(true);
    try {
      await onSubmit({ title: title.trim(), description: description.trim(), status });
      if (!initialValues.id) {
        setTitle('');
        setDescription('');
        setStatus('pending');
      }
    } catch (err) {
      setError(err.message || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  const isEdit = !!initialValues.id;

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-4 p-5 rounded-2xl border ${isEdit ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700' : 'bg-slate-50/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'}`}
    >
      {error && (
        <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-100 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
          {error}
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Title *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input-field"
          placeholder="What needs to be done?"
          disabled={loading}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input-field resize-none"
          placeholder="Optional details..."
          rows={2}
          disabled={loading}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="input-field"
          disabled={loading}
        >
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Saving...' : isEdit ? 'Update task' : 'Add task'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={loading} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
