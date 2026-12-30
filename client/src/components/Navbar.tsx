import { useState, type FormEvent } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { SITE } from '../data/site';
import { AppLink } from './AppLink';
import { InstagramLogo, YouTubeLogo } from './BrandIcons';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
}

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/episodes', label: 'Episodes' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar({
  currentPath,
  onNavigate,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const isActive = (href: string) =>
    currentPath === href || (href === '/episodes' && currentPath.startsWith('/episodes/'));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchQuery);
    setMobileSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand logo + name */}
        <AppLink
          href="/"
          onNavigate={(p) => {
            setMenuOpen(false);
            onSearchChange('');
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
          <span className="whitespace-nowrap text-[15px] font-extrabold tracking-[-0.02em]">
            {SITE.channelName}
          </span>
        </AppLink>

        {/* Center: YouTube-style rounded search bar (desktop & tablet) */}
        <form
          onSubmit={handleSubmit}
          role="search"
          aria-label="Search episodes and resources"
          className="hidden flex-1 justify-center md:flex"
        >
          <div className="relative flex w-full max-w-lg items-center">
            <label htmlFor="global-search" className="sr-only">
              Search episodes or resources
            </label>
            <input
              id="global-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search episodes, keywords, or repos..."
              className="h-10 w-full rounded-full border border-line bg-surface pl-4 pr-20 text-sm text-ink shadow-token-sm placeholder:text-ink-muted focus:border-accent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-11 inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted hover:bg-subtle hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-1 inline-flex h-8 w-9 items-center justify-center rounded-full bg-subtle text-ink-secondary transition-colors hover:bg-accent-soft hover:text-accent"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>

        {/* Right: Search toggle (mobile) + Theme toggle + Subscribe + Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((v) => !v);
              setMenuOpen(false);
            }}
            aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
            aria-expanded={mobileSearchOpen}
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary shadow-token-sm hover:border-line-strong hover:text-ink md:hidden"
          >
            {mobileSearchOpen ? <X className="h-[18px] w-[18px]" /> : <Search className="h-[18px] w-[18px]" />}
          </button>

          <ThemeToggle />

          <AppLink
            href={SITE.youtubeSubscribeUrl}
            ariaLabel="Subscribe to Raj Varshith on YouTube"
            className="hidden min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink shadow-token-sm transition-all hover:border-line-strong hover:bg-subtle active:scale-[0.98] sm:inline-flex"
          >
            <YouTubeLogo className="h-[14px] w-[20px]" />
            <span>Subscribe</span>
          </AppLink>

          <button
            type="button"
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-line bg-surface text-ink shadow-token-sm transition-colors hover:border-line-strong"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((v) => !v);
              setMobileSearchOpen(false);
            }}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable mobile search bar */}
      {mobileSearchOpen && (
        <div className="border-t border-line bg-canvas px-4 py-3 md:hidden">
          <form onSubmit={handleSubmit} role="search" className="relative flex items-center">
            <label htmlFor="mobile-global-search" className="sr-only">
              Search episodes or resources
            </label>
            <input
              id="mobile-global-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search episodes or keywords..."
              autoFocus
              className="h-11 w-full rounded-full border border-line bg-surface pl-4 pr-12 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-subtle text-ink-secondary"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Clean slide-down navigation drawer (mobile + desktop menu shortcut) */}
      {menuOpen && (
        <div className="border-t border-line bg-canvas px-4 py-4 shadow-token sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <nav className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:gap-2" aria-label="Site navigation">
              {NAV_ITEMS.map((item) => (
                <AppLink
                  key={item.href}
                  href={item.href}
                  onNavigate={(p) => {
                    setMenuOpen(false);
                    onNavigate(p);
                  }}
                  className={`flex min-h-[46px] items-center border-b border-line px-2 text-base sm:rounded-lg sm:border-b-0 sm:px-4 sm:text-sm ${
                    isActive(item.href)
                      ? 'font-semibold text-ink sm:bg-subtle'
                      : 'font-medium text-ink-secondary hover:text-ink sm:hover:bg-subtle/70'
                  }`}
                >
                  {item.label}
                </AppLink>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 sm:hidden">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-canvas"
              >
                <YouTubeLogo className="h-4 w-[22px]" />
                Subscribe on YouTube
              </AppLink>
              <AppLink
                href={SITE.instagramUrl}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink"
              >
                <InstagramLogo className="h-[18px] w-[18px]" />
                Instagram {SITE.instagramHandle}
              </AppLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
