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
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Archive</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          All <span className="key-num">{EPISODES.length}</span> episodes
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          Search every tested episode by topic, GitHub repo, tool name, or keyword. Every page
          includes the video, full written summary, findings, timestamps, prompts, and sources.
        </p>
      </header>

      <div className="space-y-4 border-y border-line py-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <label htmlFor="episode-search" className="sr-only">
              Search episodes
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="episode-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search episodes or keywords..."
              className="min-h-[44px] w-full rounded-lg border border-line bg-surface pl-10 pr-10 text-sm text-ink shadow-token-sm placeholder:text-ink-muted focus:border-accent"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-ink-muted hover:bg-subtle hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="text-xs font-medium text-ink-muted">
            Showing <span className="key-num font-bold">{filtered.length}</span> of{' '}
            <span className="key-num font-bold">{EPISODES.length}</span>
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
                    ? 'border-accent font-semibold text-ink'
                    : 'border-transparent font-medium text-ink-muted hover:text-ink'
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
        <div className="py-16 text-center">
          <p className="text-lg font-bold text-ink">No episodes matched that filter.</p>
          <p className="mt-2 text-sm text-ink-muted">
            Try clearing your search or selecting &ldquo;All&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-5 inline-flex min-h-[44px] items-center rounded-lg border border-line bg-surface px-5 text-sm font-semibold text-ink shadow-token-sm hover:border-line-strong"
          >
            Reset filters
          </button>
        </div>
      )}

      <SubscribeBanner onNavigate={onNavigate} />
    </div>
  );
}
