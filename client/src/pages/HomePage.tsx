import { ArrowRight, FolderOpen, Play, Sparkles } from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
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
    <div className="space-y-16 sm:space-y-20">
      {/* Hero Section */}
      <section className="hero-radial border-b border-slate-800/70">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-slate-900/80 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>
                YouTube {SITE.youtubeHandle} &middot; Instagram {SITE.instagramHandle}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Daily AI,{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
                tested and explained simply.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Practical AI tests for busy working minds — no hype, no jargon. Watch each episode on
              YouTube, check what actually works, and grab every tested prompt, GitHub repo, and
              source right here.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 px-6 text-sm font-bold text-white shadow-xl shadow-indigo-950/60 transition hover:brightness-110 active:scale-[0.98]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Subscribe on YouTube
              </AppLink>

              <AppLink
                href={SITE.instagramUrl}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-600/90 bg-slate-900/90 px-5 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:text-white"
              >
                <InstagramIcon className="h-4 w-4 text-cyan-300" />
                {SITE.instagramHandle}
              </AppLink>

              <AppLink
                href="/resources"
                onNavigate={onNavigate}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-700/80 bg-[#0c1324] px-5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                <FolderOpen className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                Episode Resources
              </AppLink>
            </div>

            {/* Key numbers bar (yellow used strictly for key numbers) */}
            <dl className="mt-9 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-800/80 pt-6">
              <div className="flex flex-col justify-between">
                <dt className="text-xs font-medium leading-snug text-slate-400">
                  Published Episodes
                </dt>
                <dd className="key-num mt-1.5 text-2xl font-extrabold sm:text-3xl">
                  {EPISODES.length}
                </dd>
              </div>
              <div className="flex flex-col justify-between">
                <dt className="text-xs font-medium leading-snug text-slate-400">
                  Keyword Shortcuts
                </dt>
                <dd className="key-num mt-1.5 text-2xl font-extrabold sm:text-3xl">
                  {KEYWORD_ROUTES.length}
                </dd>
              </div>
              <div className="flex flex-col justify-between">
                <dt className="text-xs font-medium leading-snug text-slate-400">
                  Latest Episode
                </dt>
                <dd className="key-num mt-1.5 text-2xl font-extrabold sm:text-3xl">
                  {formatEpisodeNumber(LATEST_EPISODE.number)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:space-y-20 sm:px-6">
        {/* Latest Episode */}
        <section aria-labelledby="latest-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                Latest Episode
              </p>
              <h2
                id="latest-heading"
                className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Watch Episode{' '}
                <span className="key-num">{formatEpisodeNumber(LATEST_EPISODE.number)}</span>
              </h2>
            </div>
            <AppLink
              href={`/episodes/${LATEST_EPISODE.slug}`}
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-white"
            >
              Read full breakdown
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>

          <EpisodeCard episode={LATEST_EPISODE} onNavigate={onNavigate} featured />
        </section>

        {/* Instagram Comment Keyword Shortcuts */}
        <section aria-labelledby="keywords-heading">
          <div className="surface-card rounded-2xl p-5 sm:p-7">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-300">
                  From Instagram {SITE.instagramHandle}?
                </p>
                <h2 id="keywords-heading" className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  Jump straight to episode prompts &amp; repos
                </h2>
                <p className="mt-1.5 text-sm text-slate-300">
                  Short links used in our Instagram comment-keyword DMs — tap any keyword below to
                  open that episode&rsquo;s resources immediately.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {KEYWORD_ROUTES.map((item) => (
                  <AppLink
                    key={item.keyword}
                    href={item.path}
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-950/40 px-4 font-mono text-sm font-bold text-cyan-100 transition hover:border-cyan-300 hover:bg-cyan-900/50"
                  >
                    <span>/{item.keyword.toLowerCase()}</span>
                    <span className="key-num text-xs">
                      EP {formatEpisodeNumber(item.episode.number)}
                    </span>
                  </AppLink>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Best Episodes */}
        <section aria-labelledby="best-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-300">
                Best Episodes
              </p>
              <h2
                id="best-heading"
                className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Start with these tested breakdowns
              </h2>
            </div>
            <AppLink
              href="/episodes"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-white"
            >
              Browse all <span className="key-num">{EPISODES.length}</span> episodes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayBest.map((ep) => (
              <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
            ))}
          </div>
        </section>

        {/* Email Signup (UI-only TODO) */}
        <EmailSignupSection />
      </div>
    </div>
  );
}
