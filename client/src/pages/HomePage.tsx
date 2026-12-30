import { ArrowRight } from 'lucide-react';
import {
  BEST_EPISODES,
  EPISODES,
  KEYWORD_ROUTES,
  LATEST_EPISODE,
  SITE,
  formatEpisodeNumber,
} from '../data/site';
import { AppLink } from '../components/AppLink';
import { InstagramLogo, YouTubeLogo } from '../components/BrandIcons';
import { EpisodeCard } from '../components/EpisodeCard';
import { EmailSignupSection } from '../components/EmailSignupSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const otherEpisodes = BEST_EPISODES.filter((ep) => ep.slug !== LATEST_EPISODE.slug);
  const displayBest = otherEpisodes.length >= 2 ? otherEpisodes : EPISODES.slice(1, 4);

  return (
    <div className="transition-colors">
      {/* Publication Hero with subtle architectural grid + latest episode showcase */}
      <section className="hero-backdrop border-b border-line">
        <div className="hero-grid" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
          <div className="rise-in max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-ink-muted">
              <AppLink
                href={SITE.youtubeUrl}
                ariaLabel="YouTube channel @rv_reddy"
                className="link-underline inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink"
              >
                <YouTubeLogo className="h-3 w-[17px]" />
                <span>{SITE.youtubeHandle}</span>
              </AppLink>
              <span aria-hidden="true">&middot;</span>
              <AppLink
                href={SITE.instagramUrl}
                ariaLabel="Instagram @rajvarshith.ai"
                className="link-underline inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink"
              >
                <InstagramLogo className="h-3.5 w-3.5" />
                <span>{SITE.instagramHandle}</span>
              </AppLink>
            </div>

            <h1 className="mt-5 text-[2.4rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.75rem]">
              Daily AI,{' '}
              <span className="bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent dark:from-cyan-300 dark:to-sky-400">
                tested and explained simply.
              </span>
            </h1>

            <p className="prose-measure mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
              Independent hands-on tests of new AI models, agents, and open-source repos &mdash;
              published daily on YouTube with full written notes, copyable prompts, and primary
              sources.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                ariaLabel="Subscribe to Raj Varshith on YouTube"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-ink px-5 text-sm font-semibold text-canvas shadow-token-sm transition-all hover:opacity-90 active:scale-[0.98]"
              >
                <YouTubeLogo className="h-4 w-[22px]" />
                <span>Subscribe on YouTube</span>
              </AppLink>

              <AppLink
                href={SITE.instagramUrl}
                ariaLabel="Follow @rajvarshith.ai on Instagram"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg border border-line bg-surface px-5 text-sm font-semibold text-ink shadow-token-sm transition-colors hover:border-line-strong hover:bg-subtle active:scale-[0.98]"
              >
                <InstagramLogo className="h-[18px] w-[18px]" />
                <span>Follow {SITE.instagramHandle}</span>
              </AppLink>
            </div>

            <dl className="mt-9 flex flex-wrap items-baseline gap-x-7 gap-y-2 text-sm text-ink-muted">
              <div className="flex items-baseline gap-2">
                <dd className="key-num text-lg font-extrabold">{EPISODES.length}</dd>
                <dt>published episodes</dt>
              </div>
              <span className="hidden text-line-strong sm:inline" aria-hidden="true">
                /
              </span>
              <div className="flex items-baseline gap-2">
                <dd className="key-num text-lg font-extrabold">{KEYWORD_ROUTES.length}</dd>
                <dt>keyword shortcuts</dt>
              </div>
              <span className="hidden text-line-strong sm:inline" aria-hidden="true">
                /
              </span>
              <div className="flex items-baseline gap-2">
                <dd className="key-num text-lg font-extrabold">
                  EP {formatEpisodeNumber(LATEST_EPISODE.number)}
                </dd>
                <dt>latest release</dt>
              </div>
            </dl>
          </div>

          {/* Video-first Latest Episode Feature inside the hero moment */}
          <div className="mt-12 sm:mt-14">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Latest Episode
              </p>
              <AppLink
                href="/episodes"
                onNavigate={onNavigate}
                className="link-underline inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink"
              >
                <span>All {EPISODES.length} episodes</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
            </div>
            <EpisodeCard episode={LATEST_EPISODE} onNavigate={onNavigate} featured />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-20 px-5 pt-16 sm:px-8 sm:pt-20">
        {/* Best Episodes */}
        <section aria-labelledby="best-heading">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Featured Tests
              </p>
              <h2
                id="best-heading"
                className="mt-1.5 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl"
              >
                Best episodes to start with
              </h2>
            </div>
            <AppLink
              href="/episodes"
              onNavigate={onNavigate}
              className="link-underline inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-ink-secondary hover:text-ink"
            >
              <span>Browse archive</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayBest.map((ep) => (
              <EpisodeCard key={ep.slug} episode={ep} onNavigate={onNavigate} />
            ))}
          </div>
        </section>

        {/* Instagram Comment Keyword Shortcuts */}
        <section aria-labelledby="keywords-heading" className="border-t border-line pt-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                <InstagramLogo className="h-3.5 w-3.5" />
                <span>Instagram Shortcuts</span>
              </div>
              <h2
                id="keywords-heading"
                className="mt-2 text-2xl font-bold tracking-[-0.025em] text-ink"
              >
                Jump straight to episode resources
              </h2>
              <p className="prose-measure mt-2 text-sm leading-relaxed text-ink-muted">
                Short paths shared in {SITE.instagramHandle} comment-keyword DMs. Each opens that
                episode&rsquo;s verified links, repos, and copyable prompts directly.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-token-sm md:col-span-7">
              <ul className="divide-y divide-line">
                {KEYWORD_ROUTES.map((item) => (
                  <li key={item.keyword}>
                    <AppLink
                      href={item.path}
                      onNavigate={onNavigate}
                      className="flex min-h-[56px] items-center justify-between gap-4 px-5 py-3 transition-colors hover:bg-subtle"
                    >
                      <div className="min-w-0">
                        <span className="font-mono text-sm font-semibold text-accent">
                          {item.path}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-ink-muted">
                          {item.episode.title}
                        </span>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-ink-muted">
                        EP <span className="key-num font-bold">{formatEpisodeNumber(item.episode.number)}</span>{' '}
                        &rarr;
                      </span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Weekly Digest (small block, no fake form) */}
        <EmailSignupSection />
      </div>
    </div>
  );
}
