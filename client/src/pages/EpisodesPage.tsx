import { useMemo, useState } from 'react';
import { ALL_CATEGORIES, EPISODES } from '../data/site';
import type { EpisodeCategory } from '../types/episode';
import { EpisodeCard } from '../components/EpisodeCard';
import { SubscribeBanner } from '../components/SubscribeBanner';

interface EpisodesPageProps {
  onNavigate: (path: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function EpisodesPage({ onNavigate, searchQuery, onSearchChange }: EpisodesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | EpisodeCategory>('All');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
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
  }, [searchQuery, selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Archive</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.03em] text-ink">
            All <span className="key-num">{EPISODES.length}</span> episodes
          </h1>
          <p className="prose-measure mt-1.5 text-sm leading-relaxed text-ink-muted">
            Full catalog of tested AI episodes with prompts, repos, timestamps, and primary sources.
          </p>
        </div>
        <p className="text-xs font-medium text-ink-muted">
          Showing <span className="key-num font-bold">{filtered.length}</span> of{' '}
          <span className="key-num font-bold">{EPISODES.length}</span>
          {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ''}
        </p>
      </header>

      {/* Horizontal Category Filter Chips */}
      <div
        className="no-scrollbar flex items-center gap-2 overflow-x-auto border-y border-line py-3.5"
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
              className={`inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-lg px-3.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-ink text-canvas'
                  : 'border border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ep) => (
            <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-line bg-surface px-6 py-16 text-center">
          <p className="text-lg font-bold text-ink">No episodes matched that filter.</p>
          <p className="mt-2 text-sm text-ink-muted">
            Try clearing your search in the top bar or selecting &ldquo;All&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              setSelectedCategory('All');
            }}
            className="mt-5 inline-flex min-h-[44px] items-center rounded-lg border border-line bg-canvas px-5 text-sm font-semibold text-ink hover:border-line-strong"
          >
            Reset filters
          </button>
        </div>
      )}

      <SubscribeBanner onNavigate={onNavigate} />
    </div>
  );
}
