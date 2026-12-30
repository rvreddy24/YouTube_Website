import { ArrowRight, ExternalLink, FolderOpen, Play } from 'lucide-react';
import {
  CATEGORY_THEMES,
  EPISODES,
  formatEpisodeDate,
  formatEpisodeNumber,
} from '../data/site';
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
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
          Resource Library
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Repos, Prompts &amp; Cheat Sheets
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Every verified link, GitHub repository, copyable prompt, and cheat sheet from the channel,
          grouped by episode. Always re-check live license files and pricing before commercial use.
        </p>

        <dl className="mt-6 flex flex-wrap gap-8 border-t border-slate-800/80 pt-5">
          <div>
            <dt className="text-xs text-slate-400">Episodes</dt>
            <dd className="key-num mt-0.5 text-2xl font-extrabold">{EPISODES.length}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Verified Links</dt>
            <dd className="key-num mt-0.5 text-2xl font-extrabold">{totalLinks}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Prompts &amp; Cheat Sheets</dt>
            <dd className="key-num mt-0.5 text-2xl font-extrabold">{totalPrompts}</dd>
          </div>
        </dl>
      </header>

      {/* Quick jump pills */}
      <nav aria-label="Jump to episode resources" className="flex flex-wrap gap-2">
        {EPISODES.map((ep) => (
          <a
            key={ep.slug}
            href={`#ep-${ep.number}`}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/70 hover:text-white"
          >
            <span className="key-num">EP {formatEpisodeNumber(ep.number)}</span>
            {ep.keyword && (
              <span className="rounded bg-cyan-950 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                {ep.keyword}
              </span>
            )}
          </a>
        ))}
      </nav>

      <div className="space-y-8">
        {EPISODES.map((ep) => {
          const theme = CATEGORY_THEMES[ep.category];
          return (
            <section
              key={ep.slug}
              id={`ep-${ep.number}`}
              className="surface-card scroll-mt-24 overflow-hidden rounded-2xl"
            >
              <div className={`h-1 w-full bg-gradient-to-r ${theme.bar}`} />
              <div className="space-y-6 p-5 sm:p-7">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="key-num rounded-md bg-slate-900 px-2 py-1 font-bold ring-1 ring-slate-700">
                        EP {formatEpisodeNumber(ep.number)}
                      </span>
                      <span
                        className={`rounded-full border ${theme.border} bg-slate-900 px-2.5 py-0.5 font-medium ${theme.text}`}
                      >
                        {ep.category}
                      </span>
                      <time dateTime={ep.date} className="text-slate-400">
                        {formatEpisodeDate(ep.date)}
                      </time>
                      {ep.keyword && (
                        <AppLink
                          href={`/${ep.keyword.toLowerCase()}`}
                          onNavigate={onNavigate}
                          className="rounded-md border border-cyan-400/35 bg-cyan-950/60 px-2 py-0.5 font-mono font-bold text-cyan-200 hover:border-cyan-300"
                        >
                          /{ep.keyword.toLowerCase()}
                        </AppLink>
                      )}
                    </div>
                    <h2 className="mt-2.5 text-xl font-bold text-white sm:text-2xl">
                      <AppLink
                        href={`/episodes/${ep.slug}`}
                        onNavigate={onNavigate}
                        className="hover:text-cyan-200"
                      >
                        {ep.title}
                      </AppLink>
                    </h2>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    {ep.youtubeUrl && (
                      <AppLink
                        href={ep.youtubeUrl}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-white px-3.5 text-xs font-bold text-[#060a14] hover:bg-slate-200"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        Watch
                      </AppLink>
                    )}
                    <AppLink
                      href={`/episodes/${ep.slug}`}
                      onNavigate={onNavigate}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-xs font-semibold text-slate-100 hover:border-cyan-400/60"
                    >
                      Full Notes
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </AppLink>
                  </div>
                </div>

                {/* Links */}
                <div>
                  <h3 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-slate-200">
                    <FolderOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    Links &amp; Repositories
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {ep.resources.map((res) => (
                      <AppLink
                        key={res.url + res.label}
                        href={res.url}
                        className="group flex min-w-0 items-start justify-between gap-2 rounded-xl border border-slate-800 bg-[#050914] p-3.5 text-sm transition hover:border-cyan-400/60"
                      >
                        <div className="min-w-0">
                          <p className="break-words font-semibold text-slate-100 group-hover:text-cyan-200">
                            {res.label}
                          </p>
                          {res.note && (
                            <p className="mt-1 text-xs text-slate-400">{res.note}</p>
                          )}
                        </div>
                        <ExternalLink
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-cyan-300"
                          aria-hidden="true"
                        />
                      </AppLink>
                    ))}
                  </div>
                </div>

                {/* Prompts */}
                {ep.prompts.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-200">
                      Prompts &amp; Cheat Sheets
                    </h3>
                    <div className="space-y-3">
                      {ep.prompts.map((prompt) => (
                        <CopyBlock
                          key={prompt.title}
                          title={prompt.title}
                          content={prompt.content}
                          note={prompt.note}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <SubscribeBanner onNavigate={onNavigate} />
    </div>
  );
}
