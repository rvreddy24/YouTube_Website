import { ArrowUpRight, Mail } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { KEYWORD_ROUTES, SITE } from '../data/site';
import { AppLink } from './AppLink';

const COPYRIGHT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-[#060a14]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <AppLink
              href="/"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center gap-2.5 text-slate-100"
            >
              <img
                src="/rv-logo-dark.png"
                alt="Raj Varshith logo"
                width={26}
                height={26}
                className="h-6 w-6 object-contain"
              />
              <span className="text-[15px] font-bold tracking-[-0.015em]">{SITE.channelName}</span>
            </AppLink>
            <p className="prose-measure mt-3 text-sm leading-relaxed text-slate-400">
              {SITE.tagline} Tested notes, copyable prompts, repositories, and primary sources from
              every episode.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                className="inline-flex min-h-[44px] items-center gap-1 font-medium text-cyan-400 transition-colors hover:text-cyan-300"
              >
                Subscribe on YouTube
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
              <AppLink
                href={SITE.instagramUrl}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                {SITE.instagramHandle}
              </AppLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold text-slate-500">Channel</h3>
              <ul className="mt-3 space-y-1">
                <li>
                  <AppLink
                    href="/episodes"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    Episodes
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/resources"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    Resources
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href={SITE.youtubeUrl}
                    className="inline-flex min-h-[40px] items-center gap-1 text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    YouTube ({SITE.youtubeHandle})
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500">Keywords</h3>
              <ul className="mt-3 space-y-1">
                {KEYWORD_ROUTES.map((item) => (
                  <li key={item.keyword}>
                    <AppLink
                      href={item.path}
                      onNavigate={onNavigate}
                      className="inline-flex min-h-[40px] items-center font-mono text-sm text-slate-300 transition-colors hover:text-cyan-400"
                    >
                      {item.path}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold text-slate-500">Site</h3>
              <ul className="mt-3 space-y-1">
                <li>
                  <AppLink
                    href="/about"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    About
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/contact"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    Contact
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/privacy"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    Privacy
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/terms"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    Terms
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/disclaimer"
                    onNavigate={onNavigate}
                    className="inline-flex min-h-[40px] items-center text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    Disclaimer
                  </AppLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {COPYRIGHT_YEAR} {SITE.siteName} &middot; {SITE.channelName} (
            {SITE.youtubeHandle})
          </p>
          <a
            href={`mailto:${SITE.contactEmail}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-slate-400 transition-colors hover:text-slate-100"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {SITE.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
