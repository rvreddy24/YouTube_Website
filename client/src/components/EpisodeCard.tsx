import { ArrowRight } from 'lucide-react';
import {
  formatEpisodeDate,
  formatEpisodeNumber,
  getYoutubeThumbnail,
} from '../data/site';
import type { Episode } from '../types/episode';
import { AppLink } from './AppLink';

interface EpisodeCardProps {
  episode: Episode;
  onNavigate: (path: string) => void;
  featured?: boolean;
}

export function EpisodeCard({ episode, onNavigate, featured = false }: EpisodeCardProps) {
  const thumbnail = getYoutubeThumbnail(episode.youtubeId, 'maxresdefault');
  const fallbackThumb = getYoutubeThumbnail(episode.youtubeId, 'hqdefault');

  if (featured) {
    return (
      <article className="group grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <AppLink
            href={`/episodes/${episode.slug}`}
            onNavigate={onNavigate}
            className="block aspect-video w-full overflow-hidden rounded-lg border border-slate-800 bg-[#0b1220] transition-colors group-hover:border-slate-600"
            ariaLabel={`Open Episode ${episode.number}: ${episode.title}`}
          >
            {thumbnail ? (
              <img
                src={thumbnail}
                alt={`Thumbnail for Episode ${episode.number}: ${episode.title}`}
                loading="eager"
                onError={(e) => {
                  if (fallbackThumb && e.currentTarget.src !== fallbackThumb) {
                    e.currentTarget.src = fallbackThumb;
                  }
                }}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-6 text-slate-400">
                <span className="key-num text-3xl font-bold">
                  EP {formatEpisodeNumber(episode.number)}
                </span>
              </div>
            )}
          </AppLink>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
            <span className="font-semibold text-slate-200">
              EP <span className="key-num">{formatEpisodeNumber(episode.number)}</span>
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>{episode.category}</span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={episode.date}>{formatEpisodeDate(episode.date)}</time>
          </div>

          <h2 className="mt-3 text-2xl font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-3xl">
            <AppLink
              href={`/episodes/${episode.slug}`}
              onNavigate={onNavigate}
              className="transition-colors hover:text-cyan-300"
            >
              {episode.title}
            </AppLink>
          </h2>

          <p className="prose-measure mt-3 text-[15px] leading-relaxed text-slate-300">
            {episode.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <AppLink
              href={`/episodes/${episode.slug}`}
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-100 px-5 text-sm font-semibold text-[#060a14] transition-colors hover:bg-white"
            >
              Watch &amp; read notes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>

            {episode.keyword && (
              <AppLink
                href={`/${episode.keyword.toLowerCase()}`}
                onNavigate={onNavigate}
                className="inline-flex min-h-[44px] items-center font-mono text-sm text-cyan-400 transition-colors hover:text-cyan-300"
              >
                /{episode.keyword.toLowerCase()}
              </AppLink>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-lg border border-slate-800 bg-[#0b1220] transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-600">
      <AppLink
        href={`/episodes/${episode.slug}`}
        onNavigate={onNavigate}
        className="block aspect-video w-full overflow-hidden rounded-t-lg bg-[#060a14]"
        ariaLabel={`Open Episode ${episode.number}: ${episode.title}`}
      >
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={`Thumbnail for Episode ${episode.number}: ${episode.title}`}
            loading="lazy"
            onError={(e) => {
              if (fallbackThumb && e.currentTarget.src !== fallbackThumb) {
                e.currentTarget.src = fallbackThumb;
              }
            }}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
            <span className="key-num text-3xl font-bold">
              EP {formatEpisodeNumber(episode.number)}
            </span>
            {/* TODO: Thumbnail renders once youtubeId is set in episodes.json */}
            <p className="mt-1 text-xs text-slate-400">Video coming soon</p>
          </div>
        )}
      </AppLink>

      <div className="flex min-w-0 flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
          <span className="font-medium text-slate-300">
            EP <span className="key-num">{formatEpisodeNumber(episode.number)}</span>
          </span>
          <span aria-hidden="true">&middot;</span>
          <span>{episode.category}</span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={episode.date}>{formatEpisodeDate(episode.date)}</time>
        </div>

        <h3 className="mt-2.5 line-clamp-2 text-[17px] font-bold leading-snug tracking-[-0.015em] text-white">
          <AppLink
            href={`/episodes/${episode.slug}`}
            onNavigate={onNavigate}
            className="transition-colors hover:text-cyan-300"
          >
            {episode.title}
          </AppLink>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
          {episode.summary}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm">
          <AppLink
            href={`/episodes/${episode.slug}`}
            onNavigate={onNavigate}
            className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-slate-200 transition-colors hover:text-cyan-400"
          >
            Read episode
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </AppLink>

          {episode.keyword && (
            <AppLink
              href={`/${episode.keyword.toLowerCase()}`}
              onNavigate={onNavigate}
              className="inline-flex min-h-[40px] items-center font-mono text-xs text-cyan-400 transition-colors hover:text-cyan-300"
            >
              /{episode.keyword.toLowerCase()}
            </AppLink>
          )}
        </div>
      </div>
    </article>
  );
}
