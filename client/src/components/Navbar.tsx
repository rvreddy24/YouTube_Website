import { useState } from 'react';
import { Menu, X } from 'lucide-react';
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
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#060a14]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <AppLink
          href="/"
          onNavigate={(p) => {
            setOpen(false);
            onNavigate(p);
          }}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-slate-100 transition-opacity hover:opacity-85"
          ariaLabel="Raj Varshith home"
        >
          <img
            src="/rv-logo-dark.png"
            alt="Raj Varshith logo"
            width={28}
            height={28}
            className="h-7 w-7 shrink-0 object-contain"
          />
          <span className="text-[15px] font-bold tracking-[-0.015em]">{SITE.channelName}</span>
        </AppLink>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              onNavigate={onNavigate}
              className={`inline-flex min-h-[44px] items-center text-sm transition-colors ${
                isActive(item.href)
                  ? 'font-semibold text-white'
                  : 'font-medium text-slate-400 hover:text-slate-100'
              }`}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="hidden min-h-[40px] items-center rounded-lg bg-slate-100 px-4 text-sm font-semibold text-[#060a14] transition-colors hover:bg-white sm:inline-flex"
          >
            Subscribe
          </AppLink>

          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-800 bg-[#0b1220] text-slate-100 transition-colors hover:border-slate-600 md:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-[#060a14] px-5 py-4 md:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                onNavigate={(p) => {
                  setOpen(false);
                  onNavigate(p);
                }}
                className={`flex min-h-[48px] items-center border-b border-slate-800/80 text-base ${
                  isActive(item.href) ? 'font-semibold text-white' : 'font-medium text-slate-300'
                }`}
              >
                {item.label}
              </AppLink>
            ))}
            <div className="mt-4 flex flex-col gap-2.5">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                onClick={() => setOpen(false)}
                className="btn-subscribe flex min-h-[46px] items-center justify-center rounded-lg px-4 text-sm font-semibold"
              >
                Subscribe on YouTube
              </AppLink>
              <AppLink
                href={SITE.instagramUrl}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-lg border border-slate-800 text-sm font-medium text-slate-200 hover:border-slate-600"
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
