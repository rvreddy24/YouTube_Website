import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { EPISODES, SITE } from '../data/site';
import { AppLink } from '../components/AppLink';
import { EpisodeCard } from '../components/EpisodeCard';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const latest = EPISODES.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-5 py-14 sm:px-8 sm:py-20">
      <div className="prose-measure">
        <p className="key-num text-4xl font-extrabold">404</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          If you came from an old link, {SITE.siteName} is now the official website for the{' '}
          {SITE.channelName} YouTube channel.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <AppLink
            href="/"
            onNavigate={onNavigate}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-slate-100 px-5 font-semibold text-[#060a14] hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Go home
          </AppLink>
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="inline-flex min-h-[44px] items-center gap-1 font-medium text-cyan-400 hover:text-cyan-300"
          >
            Subscribe on YouTube
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </AppLink>
        </div>
      </div>

      <section aria-labelledby="latest-404-heading" className="border-t border-slate-800 pt-10">
        <h2
          id="latest-404-heading"
          className="mb-7 text-xl font-bold tracking-[-0.015em] text-white"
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
