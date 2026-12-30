import { ExternalLink, Mail, Play } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { KEYWORD_ROUTES, SITE } from '../data/site';
import { AppLink } from './AppLink';

const COPYRIGHT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-[#050811]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <AppLink
              href="/"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center gap-2.5 text-white"
            >
              <img
                src="/rv-logo-dark.png"
                alt="RV mark"
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span className="text-lg font-extrabold tracking-tight">{SITE.channelName}</span>
            </AppLink>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE.tagline} Hands-on tests, honest limits, and every prompt, repo, and primary
              source organized in one place.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 px-4 text-sm font-bold text-white transition hover:brightness-110"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Subscribe on YouTube
              </AppLink>
              <AppLink
                href={SITE.instagramUrl}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 text-sm font-semibold text-slate-100 transition hover:border-slate-500"
              >
                <InstagramIcon className="h-4 w-4" />
                {SITE.instagramHandle}
              </AppLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Channel
              </h3>
              <ul className="mt-3 space-y-1">
                <li>
                  <AppLink
                    href="/episodes"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 hover:text-white"
                  >
                    All Episodes
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/resources"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 hover:text-white"
                  >
                    Resources &amp; Prompts
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href={SITE.youtubeUrl}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm text-slate-300 hover:text-white"
                  >
                    YouTube ({SITE.youtubeHandle})
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Quick Keywords
              </h3>
              <ul className="mt-3 space-y-1">
                {KEYWORD_ROUTES.map((item) => (
                  <li key={item.keyword}>
                    <AppLink
                      href={item.path}
                      onNavigate={onNavigate}
                      className="inline-flex min-h-[40px] items-center font-mono text-sm text-cyan-300 hover:text-white"
                    >
                      {item.path}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Info &amp; Legal
              </h3>
              <ul className="mt-3 space-y-1">
                <li>
                  <AppLink
                    href="/about"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 hover:text-white"
                  >
                    About
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/contact"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 hover:text-white"
                  >
                    Contact
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/privacy"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 hover:text-white"
                  >
                    Privacy
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/terms"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 hover:text-white"
                  >
                    Terms
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/disclaimer"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 hover:text-white"
                  >
                    Disclaimer
                  </AppLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {COPYRIGHT_YEAR} {SITE.siteName} &mdash; Official website for{' '}
            {SITE.channelName} ({SITE.youtubeHandle}).
          </p>
          <a
            href={`mailto:${SITE.contactEmail}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-slate-300 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {SITE.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
