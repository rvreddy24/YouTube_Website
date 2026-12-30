import { ArrowLeft, Play } from 'lucide-react';
import { EPISODES, SITE } from '../data/site';
import { AppLink } from '../components/AppLink';
import { EpisodeCard } from '../components/EpisodeCard';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const latest = EPISODES.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <div className="surface-card mx-auto max-w-2xl rounded-2xl p-8 text-center sm:p-10">
        <p className="key-num text-5xl font-extrabold sm:text-6xl">404</p>
        <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          That page isn&rsquo;t here.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          If you came from an old link, the site has been rebuilt as the official home for the{' '}
          {SITE.channelName} YouTube channel. Jump back home or explore the latest episodes below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <AppLink
            href="/"
            onNavigate={onNavigate}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-[#060a14] hover:bg-slate-200"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Go Home
          </AppLink>
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 px-5 text-sm font-bold text-white"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            Subscribe on YouTube
          </AppLink>
        </div>
      </div>

      <section aria-labelledby="latest-404-heading">
        <h2 id="latest-404-heading" className="mb-5 text-2xl font-extrabold text-white">
          Latest Episodes
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((ep) => (
            <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
          ))}
        </div>
      </section>
    </div>
  );
}
