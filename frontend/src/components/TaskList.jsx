import { useState, useEffect } from 'react';
import { tasksApi } from '../services/api';
import TaskForm from './TaskForm';

export default function TaskList({ search, statusFilter }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [addFormOpen, setAddFormOpen] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      const { tasks: data } = await tasksApi.list(params);
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [search, statusFilter]);

  const handleCreate = async (body) => {
    await tasksApi.create(body);
    setAddFormOpen(false);
    fetchTasks();
  };

  const handleUpdate = async (id, body) => {
    await tasksApi.update(id, body);
    setEditingId(null);
    fetchTasks();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await tasksApi.delete(id);
    fetchTasks();
  };

  const isEmpty = tasks.length === 0;
  const hasFilters = !!search || !!statusFilter;

  return (
    <div className="space-y-6">
      {/* Add new task – separate block, collapsible on mobile so the action is obvious */}
      <div className="card overflow-hidden" aria-label="Add new task">
        <button
          type="button"
          onClick={() => setAddFormOpen((o) => !o)}
          className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left hover:bg-slate-50/80 dark:hover:bg-slate-700/50 transition-colors"
          aria-expanded={addFormOpen}
          aria-controls="add-task-form"
          id="add-task-toggle"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </span>
            <div>
              <span className="font-semibold text-slate-800 dark:text-slate-100">Add new task</span>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {addFormOpen ? 'Hide form' : 'Tap to open the form and create a task'}
              </p>
            </div>
          </span>
          <span
            className={`shrink-0 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 transition-transform ${addFormOpen ? 'rotate-180' : ''}`}
            aria-hidden
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>
        <div
          id="add-task-form"
          role="region"
          aria-labelledby="add-task-toggle"
          className={`border-t border-slate-100 dark:border-slate-700 transition-all duration-200 ${addFormOpen ? 'block' : 'hidden'}`}
        >
          <div className="p-4 sm:p-5 bg-slate-50/50 dark:bg-slate-800/50">
            <TaskForm onSubmit={handleCreate} onCancel={() => setAddFormOpen(false)} />
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-100 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
          {error}
        </div>
      )}

      {/* Task list */}
      <div>
        <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-3 flex items-center gap-2">
          <span>Task list</span>
          {!loading && (
            <span className="font-normal text-slate-400 dark:text-slate-500">
              ({tasks.length} {tasks.length === 1 ? 'task' : 'tasks'})
            </span>
          )}
        </h3>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-3">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-200 border-t-primary-600 dark:border-primary-700 dark:border-t-primary-400" />
              <p className="text-sm text-slate-500 dark:text-slate-400">Loading tasks...</p>
            </div>
          </div>
        ) : isEmpty ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-800/30 py-12 px-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500 text-2xl mb-4">
              ✓
            </div>
            <h4 className="text-base font-medium text-slate-700 dark:text-slate-300">
              {hasFilters ? 'No tasks match your search or filter' : 'No tasks yet'}
            </h4>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {hasFilters ? 'Try changing your search or filter above.' : 'Open "Add new task" above to create one.'}
            </p>
          </div>
        ) : (
          <ul className="space-y-3" role="list">
            {tasks.map((task) => (
              <li
                key={task._id}
                className="card p-4 sm:p-5 transition-shadow duration-200 hover:shadow-card-hover"
              >
                {editingId === task._id ? (
                  <TaskForm
                    initialValues={{
                      id: task._id,
                      title: task.title,
                      description: task.description,
                      status: task.status,
                    }}
                    onSubmit={async (body) => handleUpdate(task._id, body)}
                    onCancel={() => setEditingId(null)}
                  />
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-800 dark:text-slate-100 truncate">{task.title}</p>
                      {task.description && (
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{task.description}</p>
                      )}
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span
                          className={
                            task.status === 'completed' ? 'badge-completed' : 'badge-pending'
                          }
                        >
                          {task.status}
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">
                          {new Date(task.createdAt).toLocaleDateString(undefined, {
                            dateStyle: 'medium',
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0 sm:ml-4">
                      <button
                        type="button"
                        onClick={() => setEditingId(task._id)}
                        className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(task._id)}
                        className="text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
