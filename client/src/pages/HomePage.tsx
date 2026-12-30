import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  BEST_EPISODES,
  EPISODES,
  KEYWORD_ROUTES,
  LATEST_EPISODE,
  SITE,
  formatEpisodeNumber,
} from '../data/site';
import { AppLink } from '../components/AppLink';
import { EpisodeCard } from '../components/EpisodeCard';
import { EmailSignupSection } from '../components/EmailSignupSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const otherEpisodes = BEST_EPISODES.filter((ep) => ep.slug !== LATEST_EPISODE.slug);
  const displayBest = otherEpisodes.length >= 2 ? otherEpisodes : EPISODES.slice(1, 4);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-8 pt-12 sm:px-8 sm:pt-16">
      {/* Editorial Hero */}
      <section className="max-w-3xl pb-12 sm:pb-14">
        <p className="text-xs font-medium text-slate-400">
          YouTube {SITE.youtubeHandle} &middot; Instagram {SITE.instagramHandle}
        </p>

        <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
          Daily AI,{' '}
          <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
            tested and explained simply.
          </span>
        </h1>

        <p className="prose-measure mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
          Practical hands-on tests of new AI tools, agents, and open-source repos — with honest
          limits, copyable prompts, and primary sources.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="btn-subscribe inline-flex min-h-[46px] items-center gap-2 rounded-lg px-5 text-sm font-semibold"
          >
            Subscribe on YouTube
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>

          <AppLink
            href={SITE.instagramUrl}
            className="inline-flex min-h-[46px] items-center rounded-lg border border-slate-800 px-5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
          >
            {SITE.instagramHandle}
          </AppLink>
        </div>

        {/* Quiet stats row with dividers (yellow strictly for key numbers) */}
        <dl className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-slate-800 pt-5 text-sm text-slate-400">
          <div className="flex items-baseline gap-2">
            <dd className="key-num text-lg font-bold">{EPISODES.length}</dd>
            <dt>published episodes</dt>
          </div>
          <span className="hidden text-slate-700 sm:inline" aria-hidden="true">
            |
          </span>
          <div className="flex items-baseline gap-2">
            <dd className="key-num text-lg font-bold">{KEYWORD_ROUTES.length}</dd>
            <dt>keyword links</dt>
          </div>
          <span className="hidden text-slate-700 sm:inline" aria-hidden="true">
            |
          </span>
          <div className="flex items-baseline gap-2">
            <dd className="key-num text-lg font-bold">
              EP {formatEpisodeNumber(LATEST_EPISODE.number)}
            </dd>
            <dt>latest release</dt>
          </div>
        </dl>
      </section>

      {/* Latest Episode Feature */}
      <section aria-labelledby="latest-heading" className="border-t border-slate-800 py-14 sm:py-16">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
          <p id="latest-heading" className="text-xs font-semibold text-cyan-400">
            Latest episode
          </p>
          <AppLink
            href="/episodes"
            onNavigate={onNavigate}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
          >
            All <span className="key-num">{EPISODES.length}</span> episodes
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </AppLink>
        </div>

        <EpisodeCard episode={LATEST_EPISODE} onNavigate={onNavigate} featured />
      </section>

      {/* Best Episodes Grid */}
      <section aria-labelledby="best-heading" className="border-t border-slate-800 py-14 sm:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-cyan-400">Selected tests</p>
            <h2
              id="best-heading"
              className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl"
            >
              Best episodes to start with
            </h2>
          </div>
          <AppLink
            href="/episodes"
            onNavigate={onNavigate}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
          >
            Browse archive
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </AppLink>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayBest.map((ep) => (
            <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* Keyword Shortcuts — open editorial row, no giant card box */}
      <section aria-labelledby="keywords-heading" className="border-t border-slate-800 py-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="prose-measure">
            <p className="text-xs font-semibold text-cyan-400">From Instagram</p>
            <h2
              id="keywords-heading"
              className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-white"
            >
              Keyword resource shortcuts
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Comment-keyword DMs from {SITE.instagramHandle} link directly to these paths for that
              episode&rsquo;s prompts, repos, and notes.
            </p>
          </div>

          <ul className="divide-y divide-slate-800 border-t border-slate-800 md:min-w-[300px] md:border-t-0">
            {KEYWORD_ROUTES.map((item) => (
              <li key={item.keyword}>
                <AppLink
                  href={item.path}
                  onNavigate={onNavigate}
                  className="flex min-h-[48px] items-center justify-between gap-4 py-2 text-sm transition-colors hover:text-cyan-400"
                >
                  <span className="font-mono font-semibold text-cyan-400">
                    /{item.keyword.toLowerCase()}
                  </span>
                  <span className="text-xs text-slate-400">
                    EP <span className="key-num">{formatEpisodeNumber(item.episode.number)}</span>{' '}
                    &rarr;
                  </span>
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Newsletter Coming Soon — open section, no card box */}
      <div className="pb-4">
        <EmailSignupSection />
      </div>
    </div>
  );
}
