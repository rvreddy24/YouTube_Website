import { ArrowRight, Play } from 'lucide-react';
import {
  formatEpisodeDate,
  formatEpisodeNumber,
  getYoutubeThumbnail,
} from '../data/site';
import type { Episode } from '../types/episode';
import { AppLink } from './AppLink';
import { YouTubeLogo } from './BrandIcons';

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
      <article className="pub-card group overflow-hidden rounded-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AppLink
              href={`/episodes/${episode.slug}`}
              onNavigate={onNavigate}
              className="relative block aspect-video w-full overflow-hidden bg-black"
              ariaLabel={`Watch Episode ${episode.number}: ${episode.title}`}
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
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-subtle p-6">
                  <span className="key-num text-4xl font-extrabold">
                    EP {formatEpisodeNumber(episode.number)}
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#09090B] shadow-xl transition-transform duration-200 group-hover:scale-110">
                  <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden="true" />
                </span>
              </div>
            </AppLink>
          </div>

          <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-9">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-ink-muted">
                <span className="font-semibold text-ink">
                  EP <span className="key-num">{formatEpisodeNumber(episode.number)}</span>
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>{episode.category}</span>
                <span aria-hidden="true">&middot;</span>
                <time dateTime={episode.date}>{formatEpisodeDate(episode.date)}</time>
              </div>

              <h2 className="mt-3 text-2xl font-bold leading-[1.18] tracking-[-0.025em] text-ink sm:text-[1.7rem]">
                <AppLink
                  href={`/episodes/${episode.slug}`}
                  onNavigate={onNavigate}
                  className="transition-colors hover:text-accent"
                >
                  {episode.title}
                </AppLink>
              </h2>

              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                {episode.summary}
              </p>

              {episode.keyStat && (
                <p className="mt-4 text-xs font-medium text-ink-muted">
                  <span className="key-num mr-1.5 text-sm font-bold">{episode.keyStat.value}</span>
                  <span>{episode.keyStat.label}</span>
                </p>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5">
              <AppLink
                href={`/episodes/${episode.slug}`}
                onNavigate={onNavigate}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-canvas transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                <span>Read &amp; watch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </AppLink>

              {episode.youtubeUrl && (
                <AppLink
                  href={episode.youtubeUrl}
                  ariaLabel={`Watch Episode ${episode.number} on YouTube`}
                  className="link-underline inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink"
                >
                  <YouTubeLogo className="h-3.5 w-5" />
                  <span>YouTube</span>
                </AppLink>
              )}

              {episode.keyword && (
                <AppLink
                  href={`/${episode.keyword.toLowerCase()}`}
                  onNavigate={onNavigate}
                  className="link-underline inline-flex min-h-[44px] items-center font-mono text-xs font-semibold text-accent hover:text-accent-hover"
                >
                  /{episode.keyword.toLowerCase()}
                </AppLink>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="pub-card group flex h-full min-w-0 flex-col overflow-hidden rounded-xl">
      <AppLink
        href={`/episodes/${episode.slug}`}
        onNavigate={onNavigate}
        className="relative block aspect-video w-full overflow-hidden bg-black"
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
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-subtle p-5 text-center">
            <span className="key-num text-3xl font-extrabold">
              EP {formatEpisodeNumber(episode.number)}
            </span>
            {/* TODO: Thumbnail renders once youtubeId is set in episodes.json */}
            <p className="mt-1 text-xs text-ink-muted">Video coming soon</p>
          </div>
        )}
      </AppLink>

      <div className="flex min-w-0 flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-ink-muted">
          <span className="font-semibold text-ink">
            EP <span className="key-num">{formatEpisodeNumber(episode.number)}</span>
          </span>
          <span aria-hidden="true">&middot;</span>
          <span>{episode.category}</span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={episode.date}>{formatEpisodeDate(episode.date)}</time>
        </div>

        <h3 className="mt-2.5 line-clamp-2 text-[17px] font-bold leading-[1.3] tracking-[-0.015em] text-ink">
          <AppLink
            href={`/episodes/${episode.slug}`}
            onNavigate={onNavigate}
            className="transition-colors hover:text-accent"
          >
            {episode.title}
          </AppLink>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
          {episode.summary}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
          <AppLink
            href={`/episodes/${episode.slug}`}
            onNavigate={onNavigate}
            className="link-underline inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-ink hover:text-accent"
          >
            <span>Read episode</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </AppLink>

          {episode.keyword ? (
            <AppLink
              href={`/${episode.keyword.toLowerCase()}`}
              onNavigate={onNavigate}
              className="link-underline inline-flex min-h-[36px] items-center font-mono text-xs font-semibold text-accent hover:text-accent-hover"
            >
              /{episode.keyword.toLowerCase()}
            </AppLink>
          ) : episode.keyStat ? (
            <span className="text-xs text-ink-muted">
              <span className="key-num font-bold">{episode.keyStat.value}</span>{' '}
              {episode.keyStat.label.split(' ')[0]}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
