import { Play } from 'lucide-react';
import {
  SITE,
  formatEpisodeDate,
  formatEpisodeNumber,
  getYoutubeThumbnail,
} from '../data/site';
import type { Episode } from '../types/episode';
import { AppLink } from './AppLink';

interface EpisodeCardProps {
  episode: Episode;
  onNavigate: (path: string) => void;
  variant?: 'grid' | 'rail';
}

export function EpisodeCard({ episode, onNavigate, variant = 'grid' }: EpisodeCardProps) {
  const thumbnail = getYoutubeThumbnail(episode.youtubeId, 'maxresdefault');
  const fallbackThumb = getYoutubeThumbnail(episode.youtubeId, 'hqdefault');
  const badgeLabel = episode.displayDuration || `EP ${formatEpisodeNumber(episode.number)}`;

  if (variant === 'rail') {
    return (
      <article className="group flex items-start gap-3">
        <AppLink
          href={`/episodes/${episode.slug}`}
          onNavigate={onNavigate}
          className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-lg border border-line bg-black sm:w-40"
          ariaLabel={`Watch Episode ${episode.number}: ${episode.title}`}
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
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-subtle">
              <span className="key-num text-xs font-bold">{badgeLabel}</span>
            </div>
          )}
          <span className="absolute bottom-1.5 right-1.5 rounded bg-black/85 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
            {badgeLabel}
          </span>
        </AppLink>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">
            <AppLink
              href={`/episodes/${episode.slug}`}
              onNavigate={onNavigate}
              className="transition-colors hover:text-accent"
            >
              {episode.title}
            </AppLink>
          </h3>
          <p className="mt-1 text-xs text-ink-muted">{episode.category}</p>
          <p className="mt-0.5 text-xs text-ink-muted">
            <time dateTime={episode.date}>{formatEpisodeDate(episode.date)}</time>
            {episode.keyword ? (
              <>
                <span className="mx-1">&middot;</span>
                <span className="font-mono font-medium text-accent">
                  /{episode.keyword.toLowerCase()}
                </span>
              </>
            ) : null}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex min-w-0 flex-col">
      {/* Large 16:9 Thumbnail with hover scale & play affordance */}
      <AppLink
        href={`/episodes/${episode.slug}`}
        onNavigate={onNavigate}
        className="relative block aspect-video w-full overflow-hidden rounded-xl border border-line bg-black shadow-token-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-line-strong group-hover:shadow-token"
        ariaLabel={`Watch Episode ${episode.number}: ${episode.title}`}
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
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-subtle p-5 text-center">
            <span className="key-num text-3xl font-extrabold">{badgeLabel}</span>
            {/* TODO: Thumbnail renders once youtubeId is set in episodes.json */}
            <p className="mt-1 text-xs text-ink-muted">Video coming soon</p>
          </div>
        )}

        {/* Subtle play hover affordance */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/25">
          <span className="inline-flex h-12 w-12 scale-90 items-center justify-center rounded-full bg-white/95 text-[#09090B] opacity-0 shadow-lg transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
            <Play className="h-5 w-5 translate-x-0.5 fill-current" aria-hidden="true" />
          </span>
        </div>

        {/* Episode number badge (uses duration only if real duration exists) */}
        <span className="absolute bottom-2 right-2 rounded-md bg-black/85 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wide text-white">
          {badgeLabel}
        </span>
      </AppLink>

      {/* YouTube-style metadata row: avatar left + title/meta/keyword right */}
      <div className="mt-3 flex items-start gap-3">
        <AppLink
          href="/about"
          onNavigate={onNavigate}
          ariaLabel="About Raj Varshith"
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-surface"
        >
          <img
            src="/rv-logo.png"
            alt="RV"
            width={24}
            height={24}
            className="block h-6 w-6 object-contain dark:hidden"
          />
          <img
            src="/rv-logo-dark.png"
            alt="RV"
            width={24}
            height={24}
            className="hidden h-6 w-6 object-contain dark:block"
          />
        </AppLink>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[15px] font-bold leading-[1.35] tracking-[-0.01em] text-ink">
            <AppLink
              href={`/episodes/${episode.slug}`}
              onNavigate={onNavigate}
              className="transition-colors hover:text-accent"
            >
              {episode.title}
            </AppLink>
          </h3>

          <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-ink-muted">
            <span className="font-medium text-ink-secondary">{SITE.channelName}</span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={episode.date}>{formatEpisodeDate(episode.date)}</time>
            <span aria-hidden="true">&middot;</span>
            <span>{episode.category}</span>
          </div>

          {episode.keyword && (
            <div className="mt-1">
              <AppLink
                href={`/${episode.keyword.toLowerCase()}`}
                onNavigate={onNavigate}
                className="link-underline inline-flex items-center font-mono text-xs font-semibold text-accent hover:text-accent-hover"
              >
                /{episode.keyword.toLowerCase()}
              </AppLink>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
