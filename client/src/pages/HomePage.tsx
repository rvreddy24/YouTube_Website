import { useMemo, useState } from 'react';
import {
  ALL_CATEGORIES,
  EPISODES,
  KEYWORD_ROUTES,
  SITE,
  formatEpisodeNumber,
} from '../data/site';
import type { EpisodeCategory } from '../types/episode';
import { AppLink } from '../components/AppLink';
import { InstagramLogo } from '../components/BrandIcons';
import { ChannelHeader } from '../components/ChannelHeader';
import { EpisodeCard } from '../components/EpisodeCard';
import { EmailSignupSection } from '../components/EmailSignupSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function HomePage({ onNavigate, searchQuery, onSearchChange }: HomePageProps) {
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
        `ep ${ep.number}`,
        `episode ${ep.number}`,
        ...ep.resources.map((r) => r.label),
        ...ep.prompts.map((p) => `${p.title} ${p.content}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="transition-colors">
      {/* YouTube-inspired Channel Header */}
      <ChannelHeader currentPath="/" onNavigate={onNavigate} />

      <div className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        {/* Horizontal Category Filter Chips Row */}
        <div
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-2"
          role="group"
          aria-label="Filter videos by category"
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

        {/* Active filter notice */}
        {(searchQuery.trim() || selectedCategory !== 'All') && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <p>
              Showing <span className="key-num font-bold">{filtered.length}</span> of{' '}
              <span className="key-num font-bold">{EPISODES.length}</span> episodes
              {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ''}
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                setSelectedCategory('All');
              }}
              className="font-semibold text-accent hover:text-accent-hover"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Video Grid */}
        <section aria-label="Episodes video grid" className="mt-5">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((ep) => (
                <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-line bg-surface px-6 py-14 text-center">
              <p className="text-base font-bold text-ink">No episodes matched that search.</p>
              <p className="mt-1.5 text-sm text-ink-muted">
                Try another keyword or clear your filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setSelectedCategory('All');
                }}
                className="mt-5 inline-flex min-h-[42px] items-center rounded-lg border border-line bg-canvas px-4 text-sm font-semibold text-ink hover:border-line-strong"
              >
                Show all episodes
              </button>
            </div>
          )}
        </section>

        {/* Keyword Resource Shortcuts (clean companion strip) */}
        <section aria-labelledby="keywords-heading" className="mt-16 border-t border-line pt-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                <InstagramLogo className="h-3.5 w-3.5" />
                <span>Instagram Shortcuts</span>
              </div>
              <h2
                id="keywords-heading"
                className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-ink"
              >
                Quick keyword links
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                Comment-keyword DMs from {SITE.instagramHandle} land directly on each episode&rsquo;s
                resources, repos, and copyable prompts.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-8">
              {KEYWORD_ROUTES.map((item) => (
                <AppLink
                  key={item.keyword}
                  href={item.path}
                  onNavigate={onNavigate}
                  className="pub-card flex flex-col justify-between rounded-xl p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-accent">{item.path}</span>
                    <span className="text-xs font-medium text-ink-muted">
                      EP <span className="key-num font-bold">{formatEpisodeNumber(item.episode.number)}</span>
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                    {item.episode.title}
                  </p>
                </AppLink>
              ))}
            </div>
          </div>
        </section>

        {/* Weekly Digest Coming Soon (small block, no fake form) */}
        <div className="mt-14">
          <EmailSignupSection />
        </div>
      </div>
    </div>
  );
}
