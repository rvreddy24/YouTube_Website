import { Mail } from 'lucide-react';
import { KEYWORD_ROUTES, SITE } from '../data/site';
import { AppLink } from './AppLink';
import { InstagramLogo, LinkedInLogo, YouTubeLogo } from './BrandIcons';

const COPYRIGHT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-line bg-subtle/60 transition-colors">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <AppLink
              href="/"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center gap-2.5 text-ink"
            >
              <img
                src="/rv-logo.png"
                alt="Raj Varshith logo"
                width={26}
                height={26}
                className="block h-[26px] w-[26px] object-contain dark:hidden"
              />
              <img
                src="/rv-logo-dark.png"
                alt="Raj Varshith logo"
                width={26}
                height={26}
                className="hidden h-[26px] w-[26px] object-contain dark:block"
              />
              <span className="text-[15px] font-bold tracking-[-0.02em]">{SITE.channelName}</span>
            </AppLink>
            <p className="prose-measure mt-3 text-sm leading-relaxed text-ink-muted">
              {SITE.tagline} Hands-on AI tests, copyable prompts, GitHub repos, license checks, and
              primary sources from every episode.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                ariaLabel="Subscribe to Raj Varshith on YouTube"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-sm font-medium text-ink shadow-token-sm transition-colors hover:border-line-strong"
              >
                <YouTubeLogo className="h-[14px] w-[20px]" />
                <span>YouTube</span>
              </AppLink>
              <AppLink
                href={SITE.instagramUrl}
                ariaLabel="Follow @rajvarshith.ai on Instagram"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-sm font-medium text-ink shadow-token-sm transition-colors hover:border-line-strong"
              >
                <InstagramLogo className="h-4 w-4" />
                <span>{SITE.instagramHandle}</span>
              </AppLink>
              <AppLink
                href={SITE.linkedinUrl}
                ariaLabel="Connect with Aarav M. Reddy on LinkedIn"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-sm font-medium text-ink shadow-token-sm transition-colors hover:border-line-strong"
              >
                <LinkedInLogo className="h-4 w-4" />
                <span>LinkedIn</span>
              </AppLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Publication
              </h3>
              <ul className="mt-4 space-y-1">
                <li>
                  <AppLink
                    href="/episodes"
                    onNavigate={onNavigate}
                    className="link-underline inline-flex min-h-[38px] items-center text-sm text-ink-secondary hover:text-ink"
                  >
                    Episodes
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/resources"
                    onNavigate={onNavigate}
                    className="link-underline inline-flex min-h-[38px] items-center text-sm text-ink-secondary hover:text-ink"
                  >
                    Resources &amp; Prompts
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href={SITE.youtubeUrl}
                    className="link-underline inline-flex min-h-[38px] items-center gap-1.5 text-sm text-ink-secondary hover:text-ink"
                  >
                    <YouTubeLogo className="h-3 w-[17px]" />
                    <span>{SITE.youtubeHandle}</span>
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Keywords
              </h3>
              <ul className="mt-4 space-y-1">
                {KEYWORD_ROUTES.map((item) => (
                  <li key={item.keyword}>
                    <AppLink
                      href={item.path}
                      onNavigate={onNavigate}
                      className="link-underline inline-flex min-h-[38px] items-center font-mono text-sm text-ink-secondary hover:text-accent"
                    >
                      {item.path}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Company &amp; Legal
              </h3>
              <ul className="mt-4 space-y-1">
                <li>
                  <AppLink
                    href="/about"
                    onNavigate={onNavigate}
                    className="link-underline inline-flex min-h-[38px] items-center text-sm text-ink-secondary hover:text-ink"
                  >
                    About
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/contact"
                    onNavigate={onNavigate}
                    className="link-underline inline-flex min-h-[38px] items-center text-sm text-ink-secondary hover:text-ink"
                  >
                    Contact
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/privacy"
                    onNavigate={onNavigate}
                    className="link-underline inline-flex min-h-[38px] items-center text-sm text-ink-secondary hover:text-ink"
                  >
                    Privacy Policy
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/terms"
                    onNavigate={onNavigate}
                    className="link-underline inline-flex min-h-[38px] items-center text-sm text-ink-secondary hover:text-ink"
                  >
                    Terms of Use
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/disclaimer"
                    onNavigate={onNavigate}
                    className="link-underline inline-flex min-h-[38px] items-center text-sm text-ink-secondary hover:text-ink"
                  >
                    Disclaimer
                  </AppLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {COPYRIGHT_YEAR} {SITE.siteName} &mdash; Independent publication by{' '}
            {SITE.creatorFullName}.
          </p>
          <a
            href={`mailto:${SITE.contactEmail}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {SITE.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
