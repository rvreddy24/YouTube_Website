import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Play } from 'lucide-react';
import {
  SITE,
  formatEpisodeDate,
  formatEpisodeNumber,
  getRelatedEpisodes,
  getTimestampUrl,
  getYoutubeThumbnail,
} from '../data/site';
import type { Episode } from '../types/episode';
import { AppLink } from '../components/AppLink';
import { InstagramLogo, PlatformIconForUrl, YouTubeLogo } from '../components/BrandIcons';
import { CopyBlock } from '../components/CopyBlock';
import { EpisodeCard } from '../components/EpisodeCard';
import { SubscribeBanner } from '../components/SubscribeBanner';

interface EpisodeDetailPageProps {
  episode: Episode;
  fromKeyword?: string | null;
  onNavigate: (path: string) => void;
}

const RESOURCE_TYPE_LABELS: Record<string, string> = {
  repo: 'GitHub Repo',
  docs: 'Official Docs',
  tool: 'Tool',
  template: 'Templates',
  'cheat-sheet': 'Cheat Sheet',
  install: 'Install',
  pricing: 'Pricing',
};

export function EpisodeDetailPage({
  episode,
  fromKeyword = null,
  onNavigate,
}: EpisodeDetailPageProps) {
  const [playerActive, setPlayerActive] = useState(false);
  const related = getRelatedEpisodes(episode, 3);
  const thumbnail = getYoutubeThumbnail(episode.youtubeId, 'maxresdefault');
  const fallbackThumb = getYoutubeThumbnail(episode.youtubeId, 'hqdefault');

  useEffect(() => {
    if (fromKeyword) {
      const target = document.getElementById('resources');
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }, [fromKeyword, episode.slug]);

  const sections = [
    { id: 'summary', label: 'Summary' },
    { id: 'findings', label: 'Key findings' },
    { id: 'resources', label: 'Resources' },
    ...(episode.prompts.length > 0 ? [{ id: 'prompts', label: 'Prompts' }] : []),
    ...(episode.timestamps.length > 0 ? [{ id: 'timestamps', label: 'Timestamps' }] : []),
    ...(episode.sources.length > 0 ? [{ id: 'sources', label: 'Sources' }] : []),
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <AppLink
        href="/episodes"
        onNavigate={onNavigate}
        className="link-underline inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All episodes</span>
      </AppLink>

      {fromKeyword && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border-l-4 border-accent bg-accent-soft px-4 py-3 text-sm text-ink">
          <p>
            Direct jump to Episode{' '}
            <span className="key-num font-bold">{formatEpisodeNumber(episode.number)}</span>{' '}
            resources for <span className="font-mono font-semibold text-accent">/{fromKeyword.toLowerCase()}</span>.
          </p>
          <a
            href="#resources"
            className="inline-flex min-h-[36px] items-center font-semibold text-accent hover:text-accent-hover"
          >
            Resources &darr;
          </a>
        </div>
      )}

      {/* Article header */}
      <header className="mt-6 max-w-4xl">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-ink-muted">
          <span className="font-bold text-ink">
            EP <span className="key-num">{formatEpisodeNumber(episode.number)}</span>
          </span>
          <span aria-hidden="true">&middot;</span>
          <span>{episode.category}</span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={episode.date}>{formatEpisodeDate(episode.date)}</time>
          {episode.keyword && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="font-mono font-semibold text-accent">
                /{episode.keyword.toLowerCase()}
              </span>
            </>
          )}
          {episode.keyStat && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span>
                <span className="key-num mr-1 font-bold">{episode.keyStat.value}</span>
                {episode.keyStat.label}
              </span>
            </>
          )}
        </div>

        <h1 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.85rem]">
          {episode.title}
        </h1>

        <p className="prose-measure mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
          {episode.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {episode.youtubeUrl && (
            <AppLink
              href={episode.youtubeUrl}
              ariaLabel={`Watch Episode ${episode.number} on YouTube`}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-ink px-5 text-sm font-semibold text-canvas shadow-token-sm transition-opacity hover:opacity-90 active:scale-[0.98]"
            >
              <YouTubeLogo className="h-4 w-[22px]" />
              <span>Watch on YouTube</span>
            </AppLink>
          )}
          <a
            href="#resources"
            className="inline-flex min-h-[46px] items-center rounded-lg border border-line bg-surface px-4 text-sm font-semibold text-ink shadow-token-sm transition-colors hover:border-line-strong"
          >
            Jump to resources
          </a>
          <AppLink
            href={SITE.instagramUrl}
            ariaLabel="Follow @rajvarshith.ai on Instagram"
            className="link-underline inline-flex min-h-[46px] items-center gap-2 px-2 text-sm font-medium text-ink-secondary hover:text-ink"
          >
            <InstagramLogo className="h-4 w-4" />
            <span>{SITE.instagramHandle}</span>
          </AppLink>
        </div>
      </header>

      {/* Hero Video Player */}
      <section aria-label="Episode video player" className="mt-10">
        <div className="overflow-hidden rounded-2xl border border-line bg-black shadow-token">
          {episode.youtubeId ? (
            playerActive ? (
              <div className="aspect-video w-full">
                <iframe
                  title={episode.title}
                  src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}?autoplay=1&rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setPlayerActive(true)}
                className="group relative block aspect-video w-full overflow-hidden bg-black text-left"
                aria-label={`Play Episode ${episode.number}: ${episode.title}`}
              >
                {thumbnail && (
                  <img
                    src={thumbnail}
                    alt={`Preview thumbnail for Episode ${episode.number}: ${episode.title}`}
                    onError={(e) => {
                      if (fallbackThumb && e.currentTarget.src !== fallbackThumb) {
                        e.currentTarget.src = fallbackThumb;
                      }
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                )}
                <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/20" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#09090B] shadow-2xl transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20">
                    <Play className="h-7 w-7 translate-x-0.5 fill-current sm:h-8 sm:w-8" />
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                    <YouTubeLogo className="h-3 w-[17px]" />
                    Click to play (privacy-enhanced embed)
                  </span>
                </div>
              </button>
            )
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center bg-subtle p-6 text-center">
              {/* TODO: Add youtubeId and youtubeUrl in client/src/data/episodes.json once published. */}
              <p className="text-sm font-semibold text-ink">Video coming soon</p>
              <p className="mt-2 max-w-md text-sm text-ink-muted">
                This episode video is not linked yet. Check back soon or subscribe on YouTube.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Editorial Body + Sticky Section Nav */}
      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav
            aria-label="Article sections"
            className="sticky top-24 space-y-1 border-l border-line pl-4"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              On this page
            </p>
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="block py-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                {s.label}
              </a>
            ))}
            <div className="mt-6 border-t border-line pt-4">
              <p className="text-xs text-ink-muted">Author</p>
              <p className="mt-1 text-sm font-semibold text-ink">{SITE.channelName}</p>
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                className="link-underline mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover"
              >
                <YouTubeLogo className="h-3 w-[17px]" />
                <span>{SITE.youtubeHandle}</span>
              </AppLink>
            </div>
          </nav>
        </aside>

        <div className="min-w-0 space-y-14 lg:col-span-9">
          {/* Summary */}
          <section id="summary" className="scroll-mt-24" aria-labelledby="summary-heading">
            <h2
              id="summary-heading"
              className="text-2xl font-bold tracking-[-0.025em] text-ink"
            >
              Summary &amp; what was tested
            </h2>
            <div className="prose-measure mt-4 space-y-4 text-[16px] leading-[1.75] text-ink-secondary">
              {episode.plainEnglishSummary.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Findings / Takeaways */}
          <section
            id="findings"
            className="scroll-mt-24 border-t border-line pt-12"
            aria-labelledby="findings-heading"
          >
            <h2
              id="findings-heading"
              className="text-2xl font-bold tracking-[-0.025em] text-ink"
            >
              Key findings &amp; takeaways
            </h2>
            <ul className="mt-5 space-y-3">
              {episode.takeaways.map((point, idx) => (
                <li
                  key={idx}
                  className="prose-measure flex items-start gap-3 text-[15px] leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Resources */}
          <section
            id="resources"
            className="scroll-mt-24 border-t border-line pt-12"
            aria-labelledby="resources-heading"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="resources-heading"
                className="text-2xl font-bold tracking-[-0.025em] text-ink"
              >
                Verified resources &amp; links
              </h2>
              {episode.keyword && (
                <span className="font-mono text-xs font-semibold text-accent">
                  /{episode.keyword.toLowerCase()}
                </span>
              )}
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface shadow-token-sm">
              <ul className="divide-y divide-line">
                {episode.resources.map((res) => {
                  const brandIcon = PlatformIconForUrl({ url: res.url, className: 'h-4 w-4' });
                  return (
                    <li key={res.url + res.label}>
                      <AppLink
                        href={res.url}
                        className="group flex min-h-[56px] items-start justify-between gap-4 px-5 py-3.5 text-sm transition-colors hover:bg-subtle"
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          {brandIcon ? (
                            <span className="mt-0.5 shrink-0">{brandIcon}</span>
                          ) : null}
                          <div className="min-w-0">
                            <p className="font-semibold text-ink group-hover:text-accent">
                              {res.label}
                            </p>
                            {res.note && (
                              <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                                {res.note}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 pt-0.5 text-xs font-medium text-ink-muted">
                          <span className="hidden sm:inline">
                            {RESOURCE_TYPE_LABELS[res.type] || res.type}
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-ink-muted transition-colors group-hover:text-accent"
                            aria-hidden="true"
                          />
                        </div>
                      </AppLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* Prompts & Cheat Sheet */}
          {episode.prompts.length > 0 && (
            <section
              id="prompts"
              className="scroll-mt-24 border-t border-line pt-12"
              aria-labelledby="prompts-heading"
            >
              <h2
                id="prompts-heading"
                className="text-2xl font-bold tracking-[-0.025em] text-ink"
              >
                Prompts &amp; cheat sheet{' '}
                <span className="text-base font-medium text-ink-muted">
                  (<span className="key-num">{episode.prompts.length}</span>)
                </span>
              </h2>
              <div className="mt-5 space-y-5">
                {episode.prompts.map((prompt) => (
                  <CopyBlock
                    key={prompt.title}
                    title={prompt.title}
                    content={prompt.content}
                    note={prompt.note}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Timestamps */}
          {episode.timestamps.length > 0 && (
            <section
              id="timestamps"
              className="scroll-mt-24 border-t border-line pt-12"
              aria-labelledby="timestamps-heading"
            >
              <h2
                id="timestamps-heading"
                className="text-2xl font-bold tracking-[-0.025em] text-ink"
              >
                Chapters &amp; timestamps
              </h2>
              <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface shadow-token-sm">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-line bg-subtle text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    <tr>
                      <th className="w-24 px-5 py-2.5">Time</th>
                      <th className="px-5 py-2.5">Chapter</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {episode.timestamps.map((chapter) => (
                      <tr key={`${chapter.time}-${chapter.label}`} className="transition-colors hover:bg-subtle/60">
                        <td className="whitespace-nowrap px-5 py-3 align-top font-mono text-xs font-bold">
                          <AppLink
                            href={getTimestampUrl(episode.youtubeUrl, chapter.time)}
                            className="key-num hover:underline"
                          >
                            {chapter.time}
                          </AppLink>
                        </td>
                        <td className="px-5 py-3 text-ink-secondary">
                          <AppLink
                            href={getTimestampUrl(episode.youtubeUrl, chapter.time)}
                            className="inline-flex items-center gap-2 hover:text-accent"
                          >
                            <span>{chapter.label}</span>
                          </AppLink>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Sources & Disclosure */}
          {episode.sources.length > 0 && (
            <section
              id="sources"
              className="scroll-mt-24 border-t border-line pt-12"
              aria-labelledby="sources-heading"
            >
              <h2
                id="sources-heading"
                className="text-2xl font-bold tracking-[-0.025em] text-ink"
              >
                Primary sources
              </h2>
              <ul className="mt-4 space-y-2.5">
                {episode.sources.map((src) => {
                  const brandIcon = PlatformIconForUrl({ url: src.url, className: 'h-4 w-4' });
                  return (
                    <li key={src.url + src.label}>
                      <AppLink
                        href={src.url}
                        className="inline-flex min-h-[36px] items-start gap-2 text-sm text-accent transition-colors hover:text-accent-hover"
                      >
                        {brandIcon ? <span className="mt-0.5 shrink-0">{brandIcon}</span> : null}
                        <span className="link-underline break-words">
                          {src.label}
                          {src.publisher ? (
                            <span className="text-ink-muted"> &mdash; {src.publisher}</span>
                          ) : null}
                        </span>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </AppLink>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 rounded-xl border border-line bg-subtle p-5 text-xs leading-relaxed text-ink-muted">
                <strong className="font-semibold text-ink">Editorial disclosure:</strong>{' '}
                {episode.disclosure}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Related episodes */}
      <section aria-labelledby="related-heading" className="mt-20 border-t border-line pt-12">
        <h2
          id="related-heading"
          className="mb-7 text-2xl font-bold tracking-[-0.025em] text-ink"
        >
          More episodes
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {related.map((ep) => (
            <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      <div className="mt-16">
        <SubscribeBanner
          heading={`Want more tests like EP ${formatEpisodeNumber(episode.number)}?`}
          resourcesHref="/resources"
          onNavigate={onNavigate}
        />
      </div>
    </article>
  );
}
