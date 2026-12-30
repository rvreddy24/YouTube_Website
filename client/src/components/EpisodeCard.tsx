import { ArrowRight, FolderOpen, Play } from 'lucide-react';
import {
  CATEGORY_THEMES,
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
  const theme = CATEGORY_THEMES[episode.category];
  const thumbnail = getYoutubeThumbnail(episode.youtubeId, 'maxresdefault');
  const fallbackThumb = getYoutubeThumbnail(episode.youtubeId, 'hqdefault');

  return (
    <article
      className={`surface-card group flex min-w-0 flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:border-slate-600/80 ${
        featured ? 'md:grid md:grid-cols-12' : ''
      }`}
    >
      {/* Top gradient hairline */}
      {!featured && <div className={`h-1 w-full bg-gradient-to-r ${theme.bar}`} />}

      <div className={featured ? 'md:col-span-6 lg:col-span-6' : ''}>
        <AppLink
          href={`/episodes/${episode.slug}`}
          onNavigate={onNavigate}
          className="relative block aspect-video w-full overflow-hidden bg-slate-950"
          ariaLabel={`Read and watch Episode ${episode.number}: ${episode.title}`}
        >
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={`Thumbnail for Episode ${episode.number}: ${episode.title}`}
              loading={featured ? 'eager' : 'lazy'}
              onError={(e) => {
                if (fallbackThumb && e.currentTarget.src !== fallbackThumb) {
                  e.currentTarget.src = fallbackThumb;
                }
              }}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${theme.glow} p-5`}
            >
              <span className="font-mono text-xs uppercase tracking-widest text-slate-300">
                {episode.category}
              </span>
              <div>
                <p className="key-num text-4xl font-extrabold">
                  EP {formatEpisodeNumber(episode.number)}
                </p>
                {/* TODO: Thumbnail renders once youtubeId is set in episodes.json */}
                <p className="mt-1 text-xs text-slate-400">Video coming soon</p>
              </div>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060a14]/75 via-transparent to-transparent" />
          <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#060a14]/90 px-2.5 py-1 text-xs font-bold backdrop-blur-sm">
            <span className="key-num">EP {formatEpisodeNumber(episode.number)}</span>
          </div>
          <div className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#060a14]/85 text-white shadow-lg transition-transform group-hover:scale-105">
            <Play className="h-4 w-4 translate-x-0.5 fill-current" aria-hidden="true" />
          </div>
        </AppLink>
      </div>

      <div
        className={`flex min-w-0 flex-1 flex-col justify-between p-5 ${
          featured ? 'md:col-span-6 md:p-7 lg:col-span-6' : ''
        }`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center rounded-full border ${theme.border} bg-slate-900/90 px-2.5 py-1 font-medium ${theme.text}`}
            >
              {episode.category}
            </span>
            <time dateTime={episode.date} className="text-slate-400">
              {formatEpisodeDate(episode.date)}
            </time>
            {episode.keyword && (
              <AppLink
                href={`/${episode.keyword.toLowerCase()}`}
                onNavigate={onNavigate}
                className="inline-flex items-center rounded-md border border-cyan-400/30 bg-cyan-950/50 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wide text-cyan-200 hover:border-cyan-300"
              >
                {episode.keyword}
              </AppLink>
            )}
          </div>

          <h3
            className={`mt-3 font-bold leading-snug tracking-tight text-white ${
              featured ? 'text-xl sm:text-2xl' : 'text-lg'
            }`}
          >
            <AppLink
              href={`/episodes/${episode.slug}`}
              onNavigate={onNavigate}
              className="hover:text-cyan-200"
            >
              {episode.title}
            </AppLink>
          </h3>

          <p className={`mt-2.5 text-sm leading-relaxed text-slate-300 ${featured ? 'line-clamp-3' : 'line-clamp-2'}`}>
            {episode.summary}
          </p>

          {episode.keyStat && (
            <p className="mt-3 text-xs text-slate-400">
              <span className="key-num mr-1.5 text-sm font-bold">{episode.keyStat.value}</span>
              <span>{episode.keyStat.label}</span>
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
          <AppLink
            href={`/episodes/${episode.slug}`}
            onNavigate={onNavigate}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-white px-4 text-sm font-bold text-[#060a14] transition hover:bg-slate-200"
          >
            <span>Open Episode</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
          <AppLink
            href={
              episode.keyword
                ? `/${episode.keyword.toLowerCase()}`
                : `/episodes/${episode.slug}#resources`
            }
            onNavigate={onNavigate}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
          >
            <FolderOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>Resources</span>
          </AppLink>
        </div>
      </div>
    </article>
  );
}
