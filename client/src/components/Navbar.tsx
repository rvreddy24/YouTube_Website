import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE } from '../data/site';
import { AppLink } from './AppLink';
import { InstagramLogo, YouTubeLogo } from './BrandIcons';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { href: '/episodes', label: 'Episodes' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    currentPath === href || (href === '/episodes' && currentPath.startsWith('/episodes/'));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <AppLink
          href="/"
          onNavigate={(p) => {
            setOpen(false);
            onNavigate(p);
          }}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-ink transition-opacity hover:opacity-80"
          ariaLabel="Raj Varshith home"
        >
          <img
            src="/rv-logo.png"
            alt="Raj Varshith logo"
            width={28}
            height={28}
            className="block h-7 w-7 shrink-0 object-contain dark:hidden"
          />
          <img
            src="/rv-logo-dark.png"
            alt="Raj Varshith logo"
            width={28}
            height={28}
            className="hidden h-7 w-7 shrink-0 object-contain dark:block"
          />
          <span className="text-[15px] font-bold tracking-[-0.02em]">{SITE.channelName}</span>
        </AppLink>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              onNavigate={onNavigate}
              className={`inline-flex min-h-[40px] items-center rounded-md px-3.5 text-sm transition-colors ${
                isActive(item.href)
                  ? 'bg-subtle font-semibold text-ink'
                  : 'font-medium text-ink-muted hover:bg-subtle/70 hover:text-ink'
              }`}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          <AppLink
            href={SITE.youtubeSubscribeUrl}
            ariaLabel="Subscribe to Raj Varshith on YouTube"
            className="hidden min-h-[44px] items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-sm font-semibold text-ink shadow-token-sm transition-all hover:border-line-strong hover:bg-subtle active:scale-[0.98] sm:inline-flex"
          >
            <YouTubeLogo className="h-[14px] w-[20px]" />
            <span>Subscribe</span>
          </AppLink>

          <button
            type="button"
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-line bg-surface text-ink shadow-token-sm transition-colors hover:border-line-strong md:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-canvas px-4 py-4 md:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                onNavigate={(p) => {
                  setOpen(false);
                  onNavigate(p);
                }}
                className={`flex min-h-[48px] items-center border-b border-line text-base ${
                  isActive(item.href) ? 'font-semibold text-ink' : 'font-medium text-ink-secondary'
                }`}
              >
                {item.label}
              </AppLink>
            ))}
            <div className="mt-4 flex flex-col gap-2.5">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-line bg-surface px-4 text-sm font-semibold text-ink shadow-token-sm"
              >
                <YouTubeLogo className="h-4 w-[22px]" />
                Subscribe on YouTube
              </AppLink>
              <AppLink
                href={SITE.instagramUrl}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink-secondary shadow-token-sm"
              >
                <InstagramLogo className="h-[18px] w-[18px]" />
                Instagram {SITE.instagramHandle}
              </AppLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
