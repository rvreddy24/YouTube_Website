import { ArrowLeft } from 'lucide-react';
import { EPISODES, SITE } from '../data/site';
import { AppLink } from '../components/AppLink';
import { YouTubeLogo } from '../components/BrandIcons';
import { EpisodeCard } from '../components/EpisodeCard';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const latest = EPISODES.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-5 py-14 sm:px-8 sm:py-20">
      <div className="prose-measure">
        <p className="key-num text-5xl font-extrabold">404</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          If you came from an old link, {SITE.siteName} is now the official publication for the{' '}
          {SITE.channelName} YouTube channel.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <AppLink
            href="/"
            onNavigate={onNavigate}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-ink px-5 text-sm font-semibold text-canvas shadow-token-sm hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Go home
          </AppLink>
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-semibold text-ink shadow-token-sm hover:border-line-strong"
          >
            <YouTubeLogo className="h-[14px] w-[20px]" />
            <span>Subscribe on YouTube</span>
          </AppLink>
        </div>
      </div>

      <section aria-labelledby="latest-404-heading" className="border-t border-line pt-10">
        <h2
          id="latest-404-heading"
          className="mb-7 text-xl font-bold tracking-[-0.02em] text-ink"
        >
          Latest episodes
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {latest.map((ep) => (
            <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
          ))}
        </div>
      </section>
    </div>
  );
}
