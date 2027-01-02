import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EPISODES, formatEpisodeDate, formatEpisodeNumber } from '../data/site';
import { AppLink } from '../components/AppLink';
import { PlatformIconForUrl, YouTubeLogo } from '../components/BrandIcons';
import { CopyBlock } from '../components/CopyBlock';
import { SubscribeBanner } from '../components/SubscribeBanner';

interface ResourcesPageProps {
  onNavigate: (path: string) => void;
}

export function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  const totalLinks = EPISODES.reduce((sum, ep) => sum + ep.resources.length, 0);
  const totalPrompts = EPISODES.reduce((sum, ep) => sum + ep.prompts.length, 0);

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
      <header className="prose-measure">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Resource Index</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          Repos, prompts &amp; cheat sheets
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          Every verified link, GitHub repository, copyable prompt, and cheat sheet from the channel,
          grouped by episode. Always re-check live license files and pricing before commercial use.
        </p>

        <dl className="mt-6 flex flex-wrap items-baseline gap-x-7 gap-y-2 border-t border-line pt-4 text-sm text-ink-muted">
          <div className="flex items-baseline gap-1.5">
            <dd className="key-num font-bold">{EPISODES.length}</dd>
            <dt>episodes</dt>
          </div>
          <div className="flex items-baseline gap-1.5">
            <dd className="key-num font-bold">{totalLinks}</dd>
            <dt>verified links</dt>
          </div>
          <div className="flex items-baseline gap-1.5">
            <dd className="key-num font-bold">{totalPrompts}</dd>
            <dt>prompts &amp; sheets</dt>
          </div>
        </dl>
      </header>

      <nav
        aria-label="Jump to episode resources"
        className="flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-3 text-sm"
      >
        {EPISODES.map((ep) => (
          <a
            key={ep.slug}
            href={`#ep-${ep.number}`}
            className="link-underline inline-flex min-h-[36px] items-center gap-1.5 font-medium text-ink-secondary hover:text-accent"
          >
            <span>
              EP <span className="key-num font-bold">{formatEpisodeNumber(ep.number)}</span>
            </span>
            {ep.keyword && (
              <span className="font-mono text-xs text-ink-muted">/{ep.keyword.toLowerCase()}</span>
            )}
          </a>
        ))}
      </nav>

      <div className="divide-y divide-line">
        {EPISODES.map((ep) => (
          <section key={ep.slug} id={`ep-${ep.number}`} className="scroll-mt-24 py-12 first:pt-2">
            <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-ink-muted">
                  <span className="font-bold text-ink">
                    EP <span className="key-num">{formatEpisodeNumber(ep.number)}</span>
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{ep.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <time dateTime={ep.date}>{formatEpisodeDate(ep.date)}</time>
                  {ep.keyword && (
                    <>
                      <span aria-hidden="true">&middot;</span>
                      <AppLink
                        href={`/${ep.keyword.toLowerCase()}`}
                        onNavigate={onNavigate}
                        className="font-mono font-semibold text-accent hover:text-accent-hover"
                      >
                        /{ep.keyword.toLowerCase()}
                      </AppLink>
                    </>
                  )}
                </div>
                <h2 className="mt-2 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                  <AppLink
                    href={`/episodes/${ep.slug}`}
                    onNavigate={onNavigate}
                    className="transition-colors hover:text-accent"
                  >
                    {ep.title}
                  </AppLink>
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-4 text-sm">
                {ep.youtubeUrl && (
                  <AppLink
                    href={ep.youtubeUrl}
                    ariaLabel={`Watch Episode ${ep.number} on YouTube`}
                    className="link-underline inline-flex min-h-[40px] items-center gap-1.5 font-medium text-ink-secondary hover:text-ink"
                  >
                    <YouTubeLogo className="h-3 w-[17px]" />
                    <span>Watch</span>
                  </AppLink>
                )}
                <AppLink
                  href={`/episodes/${ep.slug}`}
                  onNavigate={onNavigate}
                  className="link-underline inline-flex min-h-[40px] items-center gap-1 font-semibold text-accent hover:text-accent-hover"
                >
                  <span>Full notes</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>
              </div>
            </div>

            {ep.resourcesTopDisclosure && (
              <div
                role="note"
                className="mt-4 rounded-xl border border-line bg-accent-soft p-4 text-xs leading-relaxed text-ink sm:text-sm"
              >
                <strong className="font-semibold text-ink">Affiliate &amp; promotion disclosure:</strong>{' '}
                {ep.resourcesTopDisclosure}
              </div>
            )}

            {ep.resources.length > 0 && (
              <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface shadow-token-sm">
                <ul className="divide-y divide-line">
                  {ep.resources.map((res) => {
                    const brandIcon = PlatformIconForUrl({ url: res.url, className: 'h-4 w-4' });
                    return (
                      <li key={res.url + res.label}>
                        <AppLink
                          href={res.url}
                          rel={res.rel}
                          className="group flex min-h-[50px] items-start justify-between gap-4 px-5 py-3 text-sm transition-colors hover:bg-subtle"
                        >
                          <div className="flex min-w-0 items-start gap-3">
                            {brandIcon ? <span className="mt-0.5 shrink-0">{brandIcon}</span> : null}
                            <div className="min-w-0">
                              <span className="font-semibold text-ink group-hover:text-accent">
                                {res.label}
                              </span>
                              {res.note && (
                                <span className="mt-0.5 block text-xs text-ink-muted">{res.note}</span>
                              )}
                            </div>
                          </div>
                          <ArrowUpRight
                            className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted group-hover:text-accent"
                            aria-hidden="true"
                          />
                        </AppLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {ep.checklist && (
              <div className="mt-5 space-y-2.5">
                <h3 className="text-sm font-bold text-ink">{ep.checklist.title}</h3>
                {ep.checklist.subtitle && (
                  <p className="text-xs leading-relaxed text-ink-muted">{ep.checklist.subtitle}</p>
                )}
                <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface shadow-token-sm">
                  {ep.checklist.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 px-5 py-3 text-sm text-ink-secondary"
                    >
                      <span className="key-num mt-0.5 shrink-0 font-mono text-xs font-bold">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {ep.prompts.length > 0 && (
              <div className="mt-6 space-y-4">
                {ep.prompts.map((prompt) => (
                  <CopyBlock
                    key={prompt.title}
                    title={prompt.title}
                    content={prompt.content}
                    note={prompt.note}
                  />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      <SubscribeBanner onNavigate={onNavigate} />
    </div>
  );
}
