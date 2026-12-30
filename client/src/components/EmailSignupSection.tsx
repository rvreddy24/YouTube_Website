import { Bell, Play } from 'lucide-react';
import { SITE } from '../data/site';
import { AppLink } from './AppLink';

// TODO: Connect a real email provider (e.g., Buttondown, ConvertKit, or Beehiiv) before enabling newsletter signups.
// Do not render a form or collect/store email addresses until a real provider is wired up.

export function EmailSignupSection() {
  return (
    <section
      id="weekly-digest"
      aria-labelledby="weekly-digest-heading"
      className="surface-card relative overflow-hidden rounded-2xl p-6 sm:p-8"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-950/50 px-3 py-1 text-xs font-semibold text-cyan-200">
            <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            Newsletter
          </div>
          <h2
            id="weekly-digest-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
          >
            Weekly digest coming soon
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
            One short weekly summary of the daily YouTube episodes &mdash; no hype, no filler.
            Until it launches, subscribe on YouTube so you don&rsquo;t miss an episode.
          </p>
        </div>

        <div className="shrink-0">
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 px-6 text-sm font-bold text-white shadow-lg shadow-indigo-950/50 transition hover:brightness-110 active:scale-[0.98]"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            Subscribe on YouTube
          </AppLink>
        </div>
      </div>
    </section>
  );
}
