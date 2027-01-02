import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Link2, Play, Share2 } from 'lucide-react';
import {
  EPISODES,
  SITE,
  formatEpisodeDate,
  formatEpisodeNumber,
  getTimestampUrl,
  getYoutubeThumbnail,
} from '../data/site';
import type { Episode } from '../types/episode';
import { AppLink } from '../components/AppLink';
import { InstagramLogo, PlatformIconForUrl, YouTubeLogo } from '../components/BrandIcons';
import { CopyBlock } from '../components/CopyBlock';
import { EpisodeCard } from '../components/EpisodeCard';

interface EpisodeDetailPageProps {
  episode: Episode;
  fromKeyword?: string | null;
  onNavigate: (path: string) => void;
}

const RESOURCE_TYPE_LABELS: Record<string, string> = {
  repo: 'GitHub',
  docs: 'Docs',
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
  const [copiedKey, setCopiedKey] = useState<'keyword' | 'share' | null>(null);

  const moreEpisodes = EPISODES.filter((ep) => ep.slug !== episode.slug);
  const thumbnail = getYoutubeThumbnail(episode.youtubeId, 'maxresdefault');
  const fallbackThumb = getYoutubeThumbnail(episode.youtubeId, 'hqdefault');

  const shortLinkUrl = episode.keyword
    ? `${SITE.origin}/${episode.keyword.toLowerCase()}`
    : `${SITE.origin}/episodes/${episode.slug}`;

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

  const copyText = async (text: string, which: 'keyword' | 'share') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(which);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleShare = async () => {
    const shareUrl = `${SITE.origin}/episodes/${episode.slug}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: episode.title, url: shareUrl });
        return;
      } catch {
        // User cancelled or share failed; fall back to copy
      }
    }
    await copyText(shareUrl, 'share');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Main Watch Column */}
        <article className="min-w-0 lg:col-span-8">
          {/* Keyword arrival bar */}
          {fromKeyword && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border-l-4 border-accent bg-accent-soft px-4 py-2.5 text-sm text-ink">
              <p>
                Opened via keyword{' '}
                <span className="font-mono font-semibold text-accent">
                  /{fromKeyword.toLowerCase()}
                </span>{' '}
                &mdash; Episode{' '}
                <span className="key-num font-bold">{formatEpisodeNumber(episode.number)}</span>{' '}
                resources are below.
              </p>
              <a
                href="#resources"
                className="font-semibold text-accent hover:text-accent-hover"
              >
                Jump &darr;
              </a>
            </div>
          )}

          {/* Video Player */}
          <div className="overflow-hidden rounded-xl border border-line bg-black shadow-token">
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
                  <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/15" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#09090B] shadow-2xl transition-transform duration-200 group-hover:scale-110">
                      <Play className="h-6 w-6 translate-x-0.5 fill-current" />
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-white">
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
                <p className="mt-1.5 max-w-md text-sm text-ink-muted">
                  This episode video is not linked yet.
                </p>
              </div>
            )}
          </div>

          {/* Watch Title */}
          <h1 className="mt-4 text-xl font-extrabold leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
            {episode.title}
          </h1>

          {/* Channel Row (Avatar + Name + Handle + Subscribe & Instagram) */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <AppLink
                href="/about"
                onNavigate={onNavigate}
                ariaLabel="About Raj Varshith"
                className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-surface"
              >
                <img
                  src="/rv-logo.png"
                  alt="Raj Varshith"
                  width={28}
                  height={28}
                  className="block h-7 w-7 object-contain dark:hidden"
                />
                <img
                  src="/rv-logo-dark.png"
                  alt="Raj Varshith"
                  width={28}
                  height={28}
                  className="hidden h-7 w-7 object-contain dark:block"
                />
              </AppLink>
              <div className="min-w-0">
                <AppLink
                  href="/about"
                  onNavigate={onNavigate}
                  className="block text-sm font-bold text-ink hover:text-accent"
                >
                  {SITE.channelName}
                </AppLink>
                <p className="text-xs text-ink-muted">
                  {SITE.youtubeHandle} &middot; EP{' '}
                  <span className="key-num font-semibold">{formatEpisodeNumber(episode.number)}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                ariaLabel="Subscribe to Raj Varshith on YouTube"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-canvas transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                <YouTubeLogo className="h-[14px] w-[20px]" />
                <span>Subscribe</span>
              </AppLink>
              <AppLink
                href={SITE.instagramUrl}
                ariaLabel="Follow @rajvarshith.ai on Instagram"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle active:scale-[0.98]"
              >
                <InstagramLogo className="h-4 w-4" />
                <span>{SITE.instagramHandle}</span>
              </AppLink>
            </div>
          </div>

          {/* Action Row (Watch on YouTube, Copy Keyword Link, Share) */}
          <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-line pb-4">
            {episode.youtubeUrl && (
              <AppLink
                href={episode.youtubeUrl}
                ariaLabel={`Watch Episode ${episode.number} on YouTube`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-xs font-semibold text-ink shadow-token-sm transition-colors hover:border-line-strong hover:bg-subtle"
              >
                <YouTubeLogo className="h-3 w-[17px]" />
                <span>Watch on YouTube</span>
              </AppLink>
            )}

            <button
              type="button"
              onClick={() => copyText(shortLinkUrl, 'keyword')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-xs font-semibold text-ink shadow-token-sm transition-colors hover:border-line-strong hover:bg-subtle"
            >
              {copiedKey === 'keyword' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Copied link</span>
                </>
              ) : (
                <>
                  {episode.keyword ? (
                    <Link2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {episode.keyword
                      ? `Copy /${episode.keyword.toLowerCase()} link`
                      : 'Copy episode link'}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-xs font-semibold text-ink shadow-token-sm transition-colors hover:border-line-strong hover:bg-subtle"
            >
              {copiedKey === 'share' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Link copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Share</span>
                </>
              )}
            </button>

            <a
              href="#resources"
              className="inline-flex min-h-[40px] items-center px-2 text-xs font-semibold text-accent hover:text-accent-hover"
            >
              Jump to resources &darr;
            </a>
          </div>

          {/* Description / Quick Notes Box (YouTube-style summary panel) */}
          <div className="mt-4 rounded-xl border border-line bg-subtle p-4 text-sm leading-relaxed text-ink-secondary sm:p-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-ink">
              <time dateTime={episode.date}>{formatEpisodeDate(episode.date)}</time>
              <span aria-hidden="true">&middot;</span>
              <span>{episode.category}</span>
              {episode.keyStat && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span>
                    <span className="key-num mr-1 font-bold">{episode.keyStat.value}</span>
                    {episode.keyStat.label}
                  </span>
                </>
              )}
              {episode.keyword && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span className="font-mono text-accent">/{episode.keyword.toLowerCase()}</span>
                </>
              )}
            </div>
            <p className="prose-measure mt-2">{episode.summary}</p>
          </div>

          {/* Full Editorial Article Sections */}
          <div className="mt-10 space-y-12">
            {/* What was tested */}
            <section id="summary" aria-labelledby="summary-heading">
              <h2 id="summary-heading" className="text-xl font-bold tracking-[-0.02em] text-ink">
                What was tested
              </h2>
              <div className="prose-measure mt-3 space-y-4 text-[15px] leading-[1.75] text-ink-secondary">
                {episode.plainEnglishSummary.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            {/* Key Findings */}
            <section
              id="findings"
              className="border-t border-line pt-10"
              aria-labelledby="findings-heading"
            >
              <h2 id="findings-heading" className="text-xl font-bold tracking-[-0.02em] text-ink">
                Findings &amp; key takeaways
              </h2>
              <ul className="mt-4 space-y-3">
                {episode.takeaways.map((point, idx) => (
                  <li
                    key={idx}
                    className="prose-measure flex items-start gap-2.5 text-[15px] leading-relaxed text-ink-secondary"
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

            {/* Resources (Anchor for /banana, /studio, /scroll) */}
            <section
              id="resources"
              className="scroll-mt-24 border-t border-line pt-10"
              aria-labelledby="resources-heading"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="resources-heading"
                  className="text-xl font-bold tracking-[-0.02em] text-ink"
                >
                  Resources &amp; links
                </h2>
                {episode.keyword && (
                  <span className="font-mono text-xs font-semibold text-accent">
                    /{episode.keyword.toLowerCase()}
                  </span>
                )}
              </div>

              {episode.resourcesTopDisclosure && (
                <div
                  role="note"
                  className="mt-4 rounded-xl border border-line bg-accent-soft p-4 text-xs leading-relaxed text-ink sm:text-sm"
                >
                  <strong className="font-semibold text-ink">Affiliate &amp; promotion disclosure:</strong>{' '}
                  {episode.resourcesTopDisclosure}
                </div>
              )}

              {episode.resources.length > 0 && (
                <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface shadow-token-sm">
                  <ul className="divide-y divide-line">
                    {episode.resources.map((res) => {
                      const brandIcon = PlatformIconForUrl({ url: res.url, className: 'h-4 w-4' });
                      return (
                        <li key={res.url + res.label}>
                          <AppLink
                            href={res.url}
                            rel={res.rel}
                            className="group flex min-h-[54px] items-start justify-between gap-4 px-4 py-3 text-sm transition-colors hover:bg-subtle sm:px-5"
                          >
                            <div className="flex min-w-0 items-start gap-3">
                              {brandIcon ? <span className="mt-0.5 shrink-0">{brandIcon}</span> : null}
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
                              <ArrowUpRight className="h-4 w-4 group-hover:text-accent" aria-hidden="true" />
                            </div>
                          </AppLink>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {episode.feeTable && (
                <div className="mt-8 space-y-3">
                  <h3 className="text-lg font-bold tracking-[-0.015em] text-ink">
                    {episode.feeTable.title}
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-line bg-surface shadow-token-sm">
                    <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                      <thead className="border-b border-line bg-subtle text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        <tr>
                          {episode.feeTable.headers.map((h) => (
                            <th key={h} className="px-4 py-2.5 sm:px-5">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {episode.feeTable.rows.map((row) => (
                          <tr key={row[0]} className="hover:bg-subtle/60">
                            {row.map((cell, idx) => (
                              <td
                                key={idx}
                                className={`px-4 py-3 align-top sm:px-5 ${
                                  idx === 0
                                    ? 'whitespace-nowrap font-semibold text-ink'
                                    : idx === 1
                                      ? 'font-medium text-ink'
                                      : 'text-ink-muted'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs leading-relaxed text-ink-muted">{episode.feeTable.note}</p>
                </div>
              )}

              {episode.checklist && (
                <div className="mt-8 space-y-3">
                  <h3 className="text-lg font-bold tracking-[-0.015em] text-ink">
                    {episode.checklist.title}
                  </h3>
                  {episode.checklist.subtitle && (
                    <p className="prose-measure text-sm leading-relaxed text-ink-muted">
                      {episode.checklist.subtitle}
                    </p>
                  )}
                  <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface shadow-token-sm">
                    {episode.checklist.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 px-4 py-3.5 text-sm leading-relaxed text-ink-secondary sm:px-5"
                      >
                        <span className="key-num mt-0.5 shrink-0 font-mono text-xs font-bold">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {episode.resourcesDisclosure && (
                <div className="mt-8 rounded-xl border border-line bg-subtle p-4 text-xs leading-relaxed text-ink-muted">
                  <strong className="font-semibold text-ink">Important disclosure:</strong>{' '}
                  {episode.resourcesDisclosure}
                </div>
              )}
            </section>

            {/* Prompts & Cheat Sheet */}
            {episode.prompts.length > 0 && (
              <section
                id="prompts"
                className="border-t border-line pt-10"
                aria-labelledby="prompts-heading"
              >
                <h2 id="prompts-heading" className="text-xl font-bold tracking-[-0.02em] text-ink">
                  Prompts &amp; cheat sheet{' '}
                  <span className="text-sm font-medium text-ink-muted">
                    (<span className="key-num">{episode.prompts.length}</span>)
                  </span>
                </h2>
                <div className="mt-4 space-y-4">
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

            {/* Timestamps Table */}
            {episode.timestamps.length > 0 && (
              <section
                id="timestamps"
                className="border-t border-line pt-10"
                aria-labelledby="timestamps-heading"
              >
                <h2
                  id="timestamps-heading"
                  className="text-xl font-bold tracking-[-0.02em] text-ink"
                >
                  Timestamps
                </h2>
                <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface shadow-token-sm">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead className="border-b border-line bg-subtle text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      <tr>
                        <th className="w-20 px-4 py-2.5 sm:px-5">Time</th>
                        <th className="px-4 py-2.5 sm:px-5">Chapter</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {episode.timestamps.map((chapter) => (
                        <tr key={`${chapter.time}-${chapter.label}`} className="hover:bg-subtle/60">
                          <td className="whitespace-nowrap px-4 py-3 align-top font-mono text-xs font-bold sm:px-5">
                            <AppLink
                              href={getTimestampUrl(episode.youtubeUrl, chapter.time)}
                              className="key-num hover:underline"
                            >
                              {chapter.time}
                            </AppLink>
                          </td>
                          <td className="px-4 py-3 text-ink-secondary sm:px-5">
                            <AppLink
                              href={getTimestampUrl(episode.youtubeUrl, chapter.time)}
                              className="hover:text-accent"
                            >
                              {chapter.label}
                            </AppLink>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Primary Sources & Disclosure */}
            {episode.sources.length > 0 && (
              <section
                id="sources"
                className="border-t border-line pt-10"
                aria-labelledby="sources-heading"
              >
                <h2 id="sources-heading" className="text-xl font-bold tracking-[-0.02em] text-ink">
                  Sources
                </h2>
                <ul className="mt-4 space-y-2">
                  {episode.sources.map((src) => {
                    const brandIcon = PlatformIconForUrl({ url: src.url, className: 'h-4 w-4' });
                    return (
                      <li key={src.url + src.label}>
                        <AppLink
                          href={src.url}
                          rel={src.rel}
                          className="inline-flex min-h-[34px] items-start gap-2 text-sm text-accent hover:text-accent-hover"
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

                <div className="mt-6 rounded-xl border border-line bg-subtle p-4 text-xs leading-relaxed text-ink-muted">
                  <strong className="font-semibold text-ink">Editorial disclosure:</strong>{' '}
                  {episode.disclosure}
                </div>
              </section>
            )}
          </div>
        </article>

        {/* Right Rail: More Episodes (stacks cleanly below on mobile) */}
        <aside
          aria-labelledby="more-episodes-heading"
          className="border-t border-line pt-8 lg:col-span-4 lg:border-t-0 lg:pt-0"
        >
          <div className="lg:sticky lg:top-24">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2
                id="more-episodes-heading"
                className="text-base font-bold tracking-[-0.015em] text-ink"
              >
                More episodes
              </h2>
              <AppLink
                href="/episodes"
                onNavigate={onNavigate}
                className="text-xs font-semibold text-accent hover:text-accent-hover"
              >
                View all
              </AppLink>
            </div>
            <div className="space-y-4">
              {moreEpisodes.map((ep) => (
                <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} variant="rail" />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
