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
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-12 sm:px-8 sm:py-16">
      <header className="prose-measure">
        <p className="text-xs font-semibold text-cyan-400">Archive</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
          All <span className="key-num">{EPISODES.length}</span> episodes
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Search by topic, repo, tool name, or keyword. Every page includes the video, summary,
          timestamps, prompts, and primary sources.
        </p>
      </header>

      {/* Open filter toolbar — no boxed container */}
      <div className="space-y-4 border-y border-slate-800 py-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <label htmlFor="episode-search" className="sr-only">
              Search episodes
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              id="episode-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search episodes or keywords..."
              className="min-h-[44px] w-full rounded-lg border border-slate-800 bg-[#0b1220] pl-10 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="text-xs text-slate-400">
            Showing <span className="key-num font-semibold">{filtered.length}</span> of{' '}
            <span className="key-num font-semibold">{EPISODES.length}</span>
          </p>
        </div>

        <div
          className="flex flex-wrap gap-x-5 gap-y-1"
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
                className={`min-h-[40px] border-b-2 text-sm transition-colors ${
                  active
                    ? 'border-cyan-400 font-semibold text-white'
                    : 'border-transparent font-medium text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ep) => (
            <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
          ))}
        </div>
      ) : (
        <div className="py-14 text-center">
          <p className="text-lg font-semibold text-white">No episodes matched that filter.</p>
          <p className="mt-2 text-sm text-slate-400">
            Try clearing your search or selecting &ldquo;All&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-5 inline-flex min-h-[44px] items-center rounded-lg border border-slate-800 px-5 text-sm font-medium text-slate-200 hover:border-slate-600 hover:text-white"
          >
            Reset filters
          </button>
        </div>
      )}

      <SubscribeBanner onNavigate={onNavigate} />
    </div>
  );
}
