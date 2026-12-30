import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALL_CATEGORIES, EPISODES } from '../data/site';
import type { EpisodeCategory } from '../types/episode';
import { EpisodeCard } from '../components/EpisodeCard';
import { SubscribeBanner } from '../components/SubscribeBanner';

interface EpisodesPageProps {
  onNavigate: (path: string) => void;
}

export function EpisodesPage({ onNavigate }: EpisodesPageProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | EpisodeCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EPISODES.filter((ep) => {
      const catMatch = selectedCategory === 'All' || ep.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        ep.title,
        ep.summary,
        ep.category,
        ep.keyword || '',
        `episode ${ep.number}`,
        `ep ${ep.number}`,
        ...ep.resources.map((r) => r.label),
        ...ep.prompts.map((p) => `${p.title} ${p.content}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedCategory]);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
          Episode Archive
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          All <span className="key-num">{EPISODES.length}</span> Episodes
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Search by topic, repo, tool name, or Instagram keyword. Every episode page includes the
          video, plain-English summary, timestamps, copyable prompts, and primary sources.
        </p>
      </header>

      {/* Search & Filter controls */}
      <div className="surface-card space-y-4 rounded-2xl p-4 sm:p-5">
        <div className="relative">
          <label htmlFor="episode-search" className="sr-only">
            Search episodes
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="episode-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search episodes, keywords, or repos..."
            className="min-h-[48px] w-full rounded-xl border border-slate-700 bg-[#050914] pl-10 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter episodes by category"
        >
          {(['All', ...ALL_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[42px] rounded-xl px-3.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 text-white shadow'
                    : 'border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-slate-400">
          Showing <span className="key-num font-bold">{filtered.length}</span> of{' '}
          <span className="key-num font-bold">{EPISODES.length}</span> episodes
        </p>
      </div>

      {/* Results grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ep) => (
            <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
          ))}
        </div>
      ) : (
        <div className="surface-card rounded-2xl p-10 text-center">
          <p className="text-lg font-bold text-white">No episodes matched that filter.</p>
          <p className="mt-2 text-sm text-slate-400">
            Try clearing your search or choosing &ldquo;All&rdquo; categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-white px-5 text-sm font-bold text-[#060a14] hover:bg-slate-200"
          >
            Reset Filters
          </button>
        </div>
      )}

      <SubscribeBanner onNavigate={onNavigate} />
    </div>
  );
}
