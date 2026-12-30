import { EPISODES, KEYWORD_ROUTES, SITE } from '../data/site';
import { AppLink } from './AppLink';
import { InstagramLogo, YouTubeLogo } from './BrandIcons';

interface ChannelHeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const CHANNEL_TABS = [
  { href: '/', label: 'Videos' },
  { href: '/episodes', label: 'All Episodes' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
];

export function ChannelHeader({ currentPath, onNavigate }: ChannelHeaderProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
      {/* Sleek Channel Banner Strip using existing brand banner asset */}
      <div className="hero-backdrop relative h-28 w-full overflow-hidden rounded-2xl border border-line shadow-token-sm sm:h-40 md:h-44">
        <div className="hero-grid" aria-hidden="true" />
        <div className="relative flex h-full w-full items-center justify-center px-6">
          <img
            src="/rv-banner.png"
            alt="rajvarshith.com banner"
            className="block max-h-12 w-auto max-w-[85%] object-contain dark:hidden sm:max-h-16 md:max-h-20"
          />
          <img
            src="/rv-banner-dark.png"
            alt="rajvarshith.com banner"
            className="hidden max-h-12 w-auto max-w-[85%] object-contain dark:block sm:max-h-16 md:max-h-20"
          />
        </div>
      </div>

      {/* Channel Identity Row (YouTube-inspired structure, our brand mark & tokens) */}
      <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4 sm:gap-5">
          {/* Circular Channel Avatar using RV mark (no faces) */}
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-surface shadow-token sm:h-20 sm:w-20">
            <img
              src="/rv-logo.png"
              alt="Raj Varshith channel avatar"
              width={64}
              height={64}
              className="block h-11 w-11 object-contain dark:hidden sm:h-14 sm:w-14"
            />
            <img
              src="/rv-logo-dark.png"
              alt="Raj Varshith channel avatar"
              width={64}
              height={64}
              className="hidden h-11 w-11 object-contain dark:block sm:h-14 sm:w-14"
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-3xl">
              {SITE.channelName}
            </h1>
            <p className="mt-0.5 text-sm text-ink-secondary">
              <span className="font-medium text-ink">{SITE.youtubeHandle}</span>
              <span className="mx-1.5 text-ink-muted">&middot;</span>
              <span>{SITE.tagline}</span>
            </p>
            <p className="mt-1 text-xs font-medium text-ink-muted">
              <span className="key-num font-bold">{EPISODES.length}</span> episodes
              <span className="mx-1.5">&middot;</span>
              <span className="key-num font-bold">{KEYWORD_ROUTES.length}</span> keyword shortcuts
              <span className="mx-1.5">&middot;</span>
              <span>Independent AI tests &amp; notes</span>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            ariaLabel="Subscribe to Raj Varshith on YouTube"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-canvas shadow-token-sm transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            <YouTubeLogo className="h-[14px] w-[20px]" />
            <span>Subscribe</span>
          </AppLink>
          <AppLink
            href={SITE.instagramUrl}
            ariaLabel="Follow @rajvarshith.ai on Instagram"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink shadow-token-sm transition-colors hover:border-line-strong hover:bg-subtle active:scale-[0.98]"
          >
            <InstagramLogo className="h-4 w-4" />
            <span>{SITE.instagramHandle}</span>
          </AppLink>
        </div>
      </div>

      {/* Channel Tabs Row */}
      <nav
        aria-label="Channel tabs"
        className="no-scrollbar mt-6 flex items-center gap-6 overflow-x-auto border-b border-line"
      >
        {CHANNEL_TABS.map((tab) => {
          const active = currentPath === tab.href;
          return (
            <AppLink
              key={tab.href}
              href={tab.href}
              onNavigate={onNavigate}
              className={`inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border-b-2 text-sm transition-colors ${
                active
                  ? 'border-ink font-semibold text-ink'
                  : 'border-transparent font-medium text-ink-muted hover:border-line-strong hover:text-ink'
              }`}
            >
              {tab.label}
            </AppLink>
          );
        })}
      </nav>
    </section>
  );
}
