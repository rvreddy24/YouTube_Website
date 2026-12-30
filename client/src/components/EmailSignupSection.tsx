import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';
import { AppLink } from './AppLink';

// TODO: Connect a real email provider (e.g., Buttondown, ConvertKit, or Beehiiv) before enabling newsletter signups.
// Do not render a form or collect/store email addresses until a real provider is wired up.

export function EmailSignupSection() {
  return (
    <section
      id="weekly-digest"
      aria-labelledby="weekly-digest-heading"
      className="border-t border-slate-800 pt-14"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="prose-measure">
          <p className="text-xs font-semibold text-cyan-400">Newsletter</p>
          <h2
            id="weekly-digest-heading"
            className="mt-2 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl"
          >
            Weekly digest coming soon
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
            One short weekly summary of the daily YouTube episodes &mdash; no hype, no filler.
            Until it launches, subscribe on YouTube so you don&rsquo;t miss an episode.
          </p>
        </div>

        <div className="shrink-0">
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-slate-100 px-5 text-sm font-semibold text-[#060a14] transition-colors hover:bg-white"
          >
            Subscribe on YouTube
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </section>
  );
}
