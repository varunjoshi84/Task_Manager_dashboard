import { useState } from 'react';
import Header from '../components/Header';
import ProfileCard from '../components/ProfileCard';
import TaskList from '../components/TaskList';

export default function Dashboard() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const hasActiveSearch = !!search.trim();
  const hasActiveFilter = !!statusFilter;

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface-50 to-slate-100/50 dark:from-slate-900 dark:to-slate-800/50">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <ProfileCard />

        {/* Search & filter – separate section so it's clear on mobile */}
        <section className="card p-4 sm:p-5" aria-label="Search and filter tasks">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-1">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            Search & filter
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 sm:mb-4">
            Search by title and filter by status. Results update as you type.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <label className="sr-only" htmlFor="task-search">Search tasks by title</label>
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" aria-hidden>
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                id="task-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks by title..."
                className="input-field pl-11 pr-10 w-full"
                autoComplete="off"
                aria-label="Search tasks by title"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                  aria-label="Clear search"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            <label className="sr-only" htmlFor="task-status-filter">Filter by status</label>
            <select
              id="task-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field sm:w-[180px] shrink-0"
              aria-label="Filter by status"
            >
              <option value="">All statuses</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          {(hasActiveSearch || hasActiveFilter) && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400" role="status" aria-live="polite">
              <span className="font-medium text-primary-600 dark:text-primary-400">Active:</span>
              {hasActiveSearch && (
                <span className="inline-flex items-center rounded-full bg-primary-50 dark:bg-primary-900/40 px-2.5 py-0.5 text-primary-700 dark:text-primary-300">
                  Search: &quot;{search.trim()}&quot;
                </span>
              )}
              {hasActiveFilter && (
                <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-700 px-2.5 py-0.5 text-slate-700 dark:text-slate-300">
                  Status: {statusFilter}
                </span>
              )}
            </div>
          )}
        </section>

        {/* Tasks section: Add task + list – clearly separated */}
        <section aria-label="Your tasks">
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Your tasks</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Add a new task or manage existing ones below</p>
          </div>
          <TaskList search={search} statusFilter={statusFilter} />
        </section>
      </main>
    </div>
  );
}
