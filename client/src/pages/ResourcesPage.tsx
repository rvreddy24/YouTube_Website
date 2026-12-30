import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EPISODES, formatEpisodeDate, formatEpisodeNumber } from '../data/site';
import { AppLink } from '../components/AppLink';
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
        <p className="text-xs font-semibold text-cyan-400">Resource index</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
          Repos, prompts &amp; cheat sheets
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Every verified link, GitHub repository, copyable prompt, and cheat sheet from the channel,
          grouped by episode. Re-check live license files and pricing before commercial use.
        </p>

        <dl className="mt-6 flex flex-wrap items-baseline gap-x-7 gap-y-2 border-t border-slate-800 pt-4 text-sm text-slate-400">
          <div className="flex items-baseline gap-1.5">
            <dd className="key-num font-bold">{EPISODES.length}</dd>
            <dt>episodes</dt>
          </div>
          <div className="flex items-baseline gap-1.5">
            <dd className="key-num font-bold">{totalLinks}</dd>
            <dt>links</dt>
          </div>
          <div className="flex items-baseline gap-1.5">
            <dd className="key-num font-bold">{totalPrompts}</dd>
            <dt>prompts &amp; sheets</dt>
          </div>
        </dl>
      </header>

      {/* Simple jump index */}
      <nav
        aria-label="Jump to episode resources"
        className="flex flex-wrap gap-x-5 gap-y-2 border-y border-slate-800 py-3 text-sm"
      >
        {EPISODES.map((ep) => (
          <a
            key={ep.slug}
            href={`#ep-${ep.number}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-slate-300 transition-colors hover:text-cyan-400"
          >
            <span>
              EP <span className="key-num">{formatEpisodeNumber(ep.number)}</span>
            </span>
            {ep.keyword && (
              <span className="font-mono text-xs text-slate-500">/{ep.keyword.toLowerCase()}</span>
            )}
          </a>
        ))}
      </nav>

      {/* Grouped lists */}
      <div className="divide-y divide-slate-800">
        {EPISODES.map((ep) => (
          <section key={ep.slug} id={`ep-${ep.number}`} className="scroll-mt-24 py-12 first:pt-2">
            <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                  <span className="font-semibold text-slate-200">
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
                        className="font-mono text-cyan-400 hover:text-cyan-300"
                      >
                        /{ep.keyword.toLowerCase()}
                      </AppLink>
                    </>
                  )}
                </div>
                <h2 className="mt-2 text-xl font-bold tracking-[-0.015em] text-white sm:text-2xl">
                  <AppLink
                    href={`/episodes/${ep.slug}`}
                    onNavigate={onNavigate}
                    className="transition-colors hover:text-cyan-300"
                  >
                    {ep.title}
                  </AppLink>
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-4 text-sm">
                {ep.youtubeUrl && (
                  <AppLink
                    href={ep.youtubeUrl}
                    className="inline-flex min-h-[40px] items-center gap-1 text-slate-300 transition-colors hover:text-white"
                  >
                    Watch
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  </AppLink>
                )}
                <AppLink
                  href={`/episodes/${ep.slug}`}
                  onNavigate={onNavigate}
                  className="inline-flex min-h-[40px] items-center gap-1 font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  Notes
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>
              </div>
            </div>

            <ul className="mt-5 divide-y divide-slate-800/80 border-t border-slate-800/80">
              {ep.resources.map((res) => (
                <li key={res.url + res.label}>
                  <AppLink
                    href={res.url}
                    className="group flex min-h-[46px] items-start justify-between gap-4 py-3 text-sm transition-colors hover:text-cyan-300"
                  >
                    <div className="min-w-0">
                      <span className="font-medium text-slate-100 group-hover:text-cyan-300">
                        {res.label}
                      </span>
                      {res.note && (
                        <span className="mt-0.5 block text-xs text-slate-400">{res.note}</span>
                      )}
                    </div>
                    <ArrowUpRight
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-cyan-400"
                      aria-hidden="true"
                    />
                  </AppLink>
                </li>
              ))}
            </ul>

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
