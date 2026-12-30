import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderOpen,
  Link2,
  Play,
  Sparkles,
} from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
import {
  CATEGORY_THEMES,
  SITE,
  formatEpisodeDate,
  formatEpisodeNumber,
  getRelatedEpisodes,
  getTimestampUrl,
  getYoutubeThumbnail,
} from '../data/site';
import type { Episode } from '../types/episode';
import { AppLink } from '../components/AppLink';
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
  tool: 'Live Tool',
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
  const theme = CATEGORY_THEMES[episode.category];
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

  return (
    <article className="mx-auto max-w-5xl space-y-12 px-4 py-8 sm:px-6 sm:py-12">
      {/* Breadcrumb / back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AppLink
          href="/episodes"
          onNavigate={onNavigate}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Episodes
        </AppLink>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`inline-flex items-center rounded-full border ${theme.border} bg-slate-900 px-3 py-1 font-medium ${theme.text}`}
          >
            {episode.category}
          </span>
          <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-bold">
            <span className="key-num">EP {formatEpisodeNumber(episode.number)}</span>
          </span>
        </div>
      </div>

      {/* Keyword DM arrival banner */}
      {fromKeyword && (
        <div className="rounded-2xl border border-cyan-400/40 bg-gradient-to-r from-cyan-950/70 via-indigo-950/60 to-slate-900 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-white">
                  Direct link for keyword{' '}
                  <span className="rounded bg-cyan-400/20 px-1.5 py-0.5 font-mono text-cyan-200">
                    {fromKeyword}
                  </span>
                </p>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Everything promised for Episode{' '}
                  <span className="key-num font-bold">{formatEpisodeNumber(episode.number)}</span>{' '}
                  is ready below — copyable prompts, repos, and official links.
                </p>
              </div>
            </div>
            <a
              href="#resources"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-cyan-500 px-4 text-xs font-bold text-[#060a14] hover:bg-cyan-400"
            >
              <FolderOpen className="h-4 w-4" aria-hidden="true" />
              Jump to Resources
            </a>
          </div>
        </div>
      )}

      {/* Title & Hero */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <time dateTime={episode.date}>{formatEpisodeDate(episode.date)}</time>
          {episode.keyword && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="font-mono text-xs text-cyan-300">
                IG Keyword: <strong>{episode.keyword}</strong>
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

        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          {episode.title}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {episode.summary}
        </p>

        <div className="flex flex-wrap gap-2.5 pt-2">
          {episode.youtubeUrl && (
            <AppLink
              href={episode.youtubeUrl}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-950/50 transition hover:brightness-110"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Watch on YouTube
            </AppLink>
          )}
          <a
            href="#resources"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-600 bg-slate-900 px-4 text-sm font-semibold text-white transition hover:border-cyan-400/70"
          >
            <FolderOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            Jump to Resources
          </a>
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-700 bg-[#0c1324] px-4 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            Subscribe ({SITE.youtubeHandle})
          </AppLink>
        </div>
      </header>

      {/* Video Player (click-to-load privacy-enhanced facade) */}
      <section aria-label="Episode video player">
        <div className={`overflow-hidden rounded-2xl border border-slate-700/80 bg-[#050811] shadow-2xl`}>
          <div className={`h-1 w-full bg-gradient-to-r ${theme.bar}`} />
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
                className="group relative block aspect-video w-full overflow-hidden bg-slate-950 text-left"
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
                    className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a14]/85 via-[#060a14]/25 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-[#060a14]/85 text-white shadow-2xl backdrop-blur-sm transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
                    <Play className="h-7 w-7 translate-x-0.5 fill-current sm:h-8 sm:w-8" />
                  </span>
                  <span className="mt-4 rounded-full border border-slate-700/80 bg-[#060a14]/85 px-4 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-sm">
                    Click to play YouTube video (privacy-enhanced embed)
                  </span>
                </div>
              </button>
            )
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center p-6 text-center">
              <p className="font-mono text-sm font-bold text-cyan-300">
                TODO: YouTube video ID pending
              </p>
              <p className="mt-2 max-w-md text-sm text-slate-400">
                Once this episode is published, add its <code className="text-slate-200">youtubeId</code> and{' '}
                <code className="text-slate-200">youtubeUrl</code> to{' '}
                <code className="text-slate-200">client/src/data/episodes.json</code>.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Plain-English Summary + Takeaways */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-7" aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="text-2xl font-bold tracking-tight text-white">
            Plain-English Summary
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-slate-300">
            {episode.plainEnglishSummary.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        <aside
          className="surface-card rounded-2xl p-5 sm:p-6 lg:col-span-5"
          aria-labelledby="takeaways-heading"
        >
          <h2 id="takeaways-heading" className="text-lg font-bold text-white">
            Key Takeaways
          </h2>
          <ul className="mt-4 space-y-3">
            {episode.takeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* Timestamps */}
      {episode.timestamps.length > 0 && (
        <section className="surface-card rounded-2xl p-5 sm:p-7" aria-labelledby="timestamps-heading">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-cyan-300" aria-hidden="true" />
            <h2 id="timestamps-heading" className="text-xl font-bold text-white sm:text-2xl">
              Timestamps
            </h2>
          </div>
          <ol className="mt-4 divide-y divide-slate-800/80">
            {episode.timestamps.map((chapter) => (
              <li key={`${chapter.time}-${chapter.label}`}>
                <AppLink
                  href={getTimestampUrl(episode.youtubeUrl, chapter.time)}
                  className="flex min-h-[46px] items-center justify-between gap-4 py-2.5 text-sm transition hover:text-white"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="key-num shrink-0 rounded-md bg-slate-900 px-2 py-1 text-xs font-bold ring-1 ring-slate-700">
                      {chapter.time}
                    </span>
                    <span className="min-w-0 text-slate-200">{chapter.label}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                </AppLink>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Resources & Repo Links (Anchor target for /banana, /studio, /scroll) */}
      <section
        id="resources"
        className="scroll-mt-24 space-y-6 rounded-2xl border border-cyan-500/25 bg-[#091122] p-5 sm:p-7"
        aria-labelledby="resources-heading"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
              Episode {formatEpisodeNumber(episode.number)} Resources
              {episode.keyword ? ` · /${episode.keyword.toLowerCase()}` : ''}
            </p>
            <h2 id="resources-heading" className="mt-1 text-2xl font-extrabold text-white">
              Links, Repos &amp; Cheat Sheet
            </h2>
          </div>
          {episode.instagramTeaserUrl ? (
            <AppLink
              href={episode.instagramTeaserUrl}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-xs font-semibold text-slate-100 hover:border-cyan-400"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              Instagram Teaser
            </AppLink>
          ) : (
            <AppLink
              href={SITE.instagramUrl}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-xs font-semibold text-slate-200 hover:border-cyan-400"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              {SITE.instagramHandle}
            </AppLink>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {episode.resources.map((res) => (
            <AppLink
              key={res.url + res.label}
              href={res.url}
              className="group flex min-w-0 flex-col justify-between rounded-xl border border-slate-700/80 bg-[#050914] p-4 transition hover:border-cyan-400/60"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-cyan-200">
                    {RESOURCE_TYPE_LABELS[res.type] || res.type}
                  </span>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 break-words text-sm font-bold text-white group-hover:text-cyan-200">
                  {res.label}
                </p>
                {res.note && <p className="mt-1 text-xs leading-relaxed text-slate-400">{res.note}</p>}
              </div>
            </AppLink>
          ))}
        </div>

        {/* Prompts & Cheat Sheet */}
        {episode.prompts.length > 0 && (
          <div className="space-y-4 pt-3">
            <h3 className="text-lg font-bold text-white">
              Prompts &amp; Copy-Paste Cheat Sheet (
              <span className="key-num">{episode.prompts.length}</span>)
            </h3>
            <div className="space-y-4">
              {episode.prompts.map((prompt) => (
                <CopyBlock
                  key={prompt.title}
                  title={prompt.title}
                  content={prompt.content}
                  note={prompt.note}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Primary Sources */}
      {episode.sources.length > 0 && (
        <section className="surface-card rounded-2xl p-5 sm:p-7" aria-labelledby="sources-heading">
          <div className="flex items-center gap-2">
            <Link2 className="h-5 w-5 text-indigo-300" aria-hidden="true" />
            <h2 id="sources-heading" className="text-xl font-bold text-white">
              Primary Sources
            </h2>
          </div>
          <ul className="mt-4 space-y-2.5">
            {episode.sources.map((src) => (
              <li key={src.url + src.label}>
                <AppLink
                  href={src.url}
                  className="inline-flex min-h-[40px] items-start gap-2 text-sm text-cyan-300 hover:text-white"
                >
                  <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="break-words">
                    {src.label}
                    {src.publisher ? (
                      <span className="text-slate-400"> &mdash; {src.publisher}</span>
                    ) : null}
                  </span>
                </AppLink>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-slate-800 pt-4 text-xs leading-relaxed text-slate-400">
            <strong className="text-slate-300">Disclosure:</strong> {episode.disclosure}
          </p>
        </section>
      )}

      {/* Related Episodes */}
      <section aria-labelledby="related-heading">
        <h2 id="related-heading" className="mb-5 text-2xl font-extrabold text-white">
          Related Episodes
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((ep) => (
            <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      <SubscribeBanner
        heading={`Want more tests like Episode ${formatEpisodeNumber(episode.number)}?`}
        resourcesHref="/resources"
        onNavigate={onNavigate}
      />
    </article>
  );
}
