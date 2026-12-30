import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Play } from 'lucide-react';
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
import { CopyBlock } from '../components/CopyBlock';
import { EpisodeCard } from '../components/EpisodeCard';
import { SubscribeBanner } from '../components/SubscribeBanner';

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
    <article className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      {/* Back link */}
      <AppLink
        href="/episodes"
        onNavigate={onNavigate}
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All episodes
      </AppLink>

      {/* Keyword arrival note — quiet left border, no heavy banner box */}
      {fromKeyword && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-l-2 border-cyan-400 pl-4 text-sm text-slate-300">
          <p>
            Jumped directly to Episode{' '}
            <span className="key-num font-semibold">{formatEpisodeNumber(episode.number)}</span>{' '}
            resources for <span className="font-mono text-cyan-400">/{fromKeyword.toLowerCase()}</span>.
          </p>
          <a
            href="#resources"
            className="inline-flex min-h-[40px] items-center font-medium text-cyan-400 hover:text-cyan-300"
          >
            Resources &darr;
          </a>
        </div>
      )}

      {/* Article Header */}
      <header className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
          <span className="font-semibold text-slate-200">
            EP <span className="key-num">{formatEpisodeNumber(episode.number)}</span>
          </span>
          <span aria-hidden="true">&middot;</span>
          <span>{episode.category}</span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={episode.date}>{formatEpisodeDate(episode.date)}</time>
          {episode.keyword && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="font-mono text-cyan-400">/{episode.keyword.toLowerCase()}</span>
            </>
          )}
          {episode.keyStat && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span>
                <span className="key-num mr-1 font-semibold">{episode.keyStat.value}</span>
                {episode.keyStat.label}
              </span>
            </>
          )}
        </div>

        <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]">
          {episode.title}
        </h1>

        <p className="prose-measure text-base leading-relaxed text-slate-300 sm:text-lg">
          {episode.summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm">
          {episode.youtubeUrl && (
            <AppLink
              href={episode.youtubeUrl}
              className="btn-subscribe inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 font-semibold"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Watch on YouTube
            </AppLink>
          )}
          <a
            href="#resources"
            className="inline-flex min-h-[44px] items-center font-medium text-cyan-400 transition-colors hover:text-cyan-300"
          >
            Jump to resources
          </a>
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="inline-flex min-h-[44px] items-center gap-1 text-slate-300 transition-colors hover:text-white"
          >
            Subscribe ({SITE.youtubeHandle})
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          </AppLink>
        </div>
      </header>

      {/* Video Embed */}
      <section aria-label="Episode video player" className="mt-10">
        <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#0b1220]">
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
                className="group relative block aspect-video w-full overflow-hidden bg-[#060a14] text-left"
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
                    className="h-full w-full object-cover opacity-95 transition-opacity group-hover:opacity-100"
                  />
                )}
                <div className="absolute inset-0 bg-[#060a14]/35 transition-colors group-hover:bg-[#060a14]/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#060a14]/90 text-white ring-1 ring-white/25 transition-transform group-hover:scale-105">
                    <Play className="h-6 w-6 translate-x-0.5 fill-current" />
                  </span>
                </div>
              </button>
            )
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center p-6 text-center">
              {/* TODO: Add youtubeId and youtubeUrl in client/src/data/episodes.json once published. */}
              <p className="text-sm font-semibold text-slate-200">Video coming soon</p>
              <p className="mt-2 max-w-md text-sm text-slate-400">
                This episode video is not linked yet. Check back soon or subscribe on YouTube so
                you don&rsquo;t miss it.
              </p>
            </div>
          )}
        </div>
        {episode.youtubeId && (
          <p className="mt-2.5 text-xs text-slate-500">
            Click to load privacy-enhanced YouTube player (<code className="text-slate-400">youtube-nocookie.com</code>).
          </p>
        )}
      </section>

      {/* Summary & Takeaways */}
      <section className="mt-14 border-t border-slate-800 pt-10" aria-labelledby="summary-heading">
        <h2
          id="summary-heading"
          className="text-2xl font-bold tracking-[-0.02em] text-white"
        >
          Summary
        </h2>
        <div className="prose-measure mt-4 space-y-4 text-[15px] leading-[1.7] text-slate-300">
          {episode.plainEnglishSummary.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <h3 className="mt-10 text-lg font-bold tracking-[-0.015em] text-white">Key takeaways</h3>
        <ul className="prose-measure mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-slate-300 marker:text-cyan-400">
          {episode.takeaways.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      </section>

      {/* Resources & Prompts */}
      <section
        id="resources"
        className="mt-14 scroll-mt-24 border-t border-slate-800 pt-10"
        aria-labelledby="resources-heading"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="resources-heading"
            className="text-2xl font-bold tracking-[-0.02em] text-white"
          >
            Resources &amp; prompts
          </h2>
          {episode.keyword && (
            <span className="font-mono text-xs text-cyan-400">/{episode.keyword.toLowerCase()}</span>
          )}
        </div>

        <ul className="mt-5 divide-y divide-slate-800 border-y border-slate-800">
          {episode.resources.map((res) => (
            <li key={res.url + res.label}>
              <AppLink
                href={res.url}
                className="group flex min-h-[52px] items-start justify-between gap-4 py-3.5 text-sm transition-colors hover:text-cyan-300"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-slate-100 group-hover:text-cyan-300">
                    {res.label}
                  </p>
                  {res.note && (
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{res.note}</p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2 pt-0.5 text-xs text-slate-500">
                  <span className="hidden sm:inline">
                    {RESOURCE_TYPE_LABELS[res.type] || res.type}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-colors group-hover:text-cyan-400"
                    aria-hidden="true"
                  />
                </div>
              </AppLink>
            </li>
          ))}
        </ul>

        {episode.prompts.length > 0 && (
          <div className="mt-10 space-y-5">
            <h3 className="text-lg font-bold tracking-[-0.015em] text-white">
              Prompts &amp; cheat sheet{' '}
              <span className="text-sm font-normal text-slate-500">
                (<span className="key-num">{episode.prompts.length}</span>)
              </span>
            </h3>
            {episode.prompts.map((prompt) => (
              <CopyBlock
                key={prompt.title}
                title={prompt.title}
                content={prompt.content}
                note={prompt.note}
              />
            ))}
          </div>
        )}
      </section>

      {/* Timestamps */}
      {episode.timestamps.length > 0 && (
        <section
          className="mt-14 border-t border-slate-800 pt-10"
          aria-labelledby="timestamps-heading"
        >
          <h2
            id="timestamps-heading"
            className="text-2xl font-bold tracking-[-0.02em] text-white"
          >
            Timestamps
          </h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <tbody className="divide-y divide-slate-800 border-y border-slate-800">
                {episode.timestamps.map((chapter) => (
                  <tr key={`${chapter.time}-${chapter.label}`}>
                    <td className="w-20 whitespace-nowrap py-3 pr-4 align-top font-mono text-xs font-semibold">
                      <AppLink
                        href={getTimestampUrl(episode.youtubeUrl, chapter.time)}
                        className="key-num inline-flex min-h-[32px] items-center hover:underline"
                      >
                        {chapter.time}
                      </AppLink>
                    </td>
                    <td className="py-3 text-slate-300">
                      <AppLink
                        href={getTimestampUrl(episode.youtubeUrl, chapter.time)}
                        className="inline-flex min-h-[32px] items-center transition-colors hover:text-cyan-400"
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

      {/* Sources & Disclosure */}
      {episode.sources.length > 0 && (
        <section
          className="mt-14 border-t border-slate-800 pt-10"
          aria-labelledby="sources-heading"
        >
          <h2
            id="sources-heading"
            className="text-2xl font-bold tracking-[-0.02em] text-white"
          >
            Sources
          </h2>
          <ul className="mt-4 space-y-2">
            {episode.sources.map((src) => (
              <li key={src.url + src.label}>
                <AppLink
                  href={src.url}
                  className="inline-flex min-h-[38px] items-start gap-1.5 text-sm text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  <span className="break-words">
                    {src.label}
                    {src.publisher ? (
                      <span className="text-slate-400"> &mdash; {src.publisher}</span>
                    ) : null}
                  </span>
                  <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </AppLink>
              </li>
            ))}
          </ul>

          <p className="prose-measure mt-8 border-t border-slate-800 pt-5 text-xs leading-relaxed text-slate-400">
            <strong className="font-semibold text-slate-300">Disclosure:</strong>{' '}
            {episode.disclosure}
          </p>
        </section>
      )}

      {/* Related Episodes */}
      <section
        aria-labelledby="related-heading"
        className="mt-14 border-t border-slate-800 pt-10"
      >
        <h2
          id="related-heading"
          className="mb-7 text-2xl font-bold tracking-[-0.02em] text-white"
        >
          More episodes
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {related.map((ep) => (
            <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      <div className="mt-14">
        <SubscribeBanner
          heading={`Want more tests like EP ${formatEpisodeNumber(episode.number)}?`}
          resourcesHref="/resources"
          onNavigate={onNavigate}
        />
      </div>
    </article>
  );
}
