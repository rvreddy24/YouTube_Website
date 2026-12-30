import { useState } from 'react';
import { Menu, Play, X } from 'lucide-react';
import { SITE } from '../data/site';
import { AppLink } from './AppLink';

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
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060a14]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <AppLink
          href="/"
          onNavigate={(p) => {
            setOpen(false);
            onNavigate(p);
          }}
          className="flex min-h-[44px] min-w-0 shrink-0 items-center gap-2.5 text-slate-50 transition-opacity hover:opacity-90"
          ariaLabel="Raj Varshith home"
        >
          <img
            src="/rv-logo-dark.png"
            alt="RV mark"
            width={34}
            height={34}
            className="h-8 w-8 shrink-0 object-contain"
          />
          <span className="truncate text-base font-extrabold tracking-tight sm:text-lg">
            Raj Varshith
          </span>
        </AppLink>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              onNavigate={onNavigate}
              className={`inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? 'bg-slate-800/80 text-white'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="hidden min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 px-4 text-sm font-bold text-white shadow-lg shadow-indigo-950/50 transition-transform hover:brightness-110 active:scale-[0.98] sm:inline-flex"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>Subscribe</span>
          </AppLink>

          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 text-slate-100 hover:bg-slate-800 md:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-800/90 bg-[#080d1b] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                onNavigate={(p) => {
                  setOpen(false);
                  onNavigate(p);
                }}
                className={`flex min-h-[44px] items-center rounded-xl px-4 text-base font-medium transition-colors ${
                  isActive(item.href)
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-200 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {item.label}
              </AppLink>
            ))}
            <div className="mt-2 grid grid-cols-1 gap-2 border-t border-slate-800/80 pt-3">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                onClick={() => setOpen(false)}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 px-4 text-sm font-bold text-white"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Subscribe on YouTube
              </AppLink>
              <AppLink
                href={SITE.instagramUrl}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-4 text-sm font-semibold text-slate-100"
              >
                Instagram {SITE.instagramHandle}
              </AppLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
