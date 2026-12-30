import { SITE } from '../data/site';
import { AppLink } from './AppLink';
import { YouTubeLogo } from './BrandIcons';

// TODO: Connect a real email provider (e.g., Buttondown, ConvertKit, or Beehiiv) before enabling newsletter signups.
// Do not render a form or collect/store email addresses until a real provider is wired up.

export function EmailSignupSection() {
  return (
    <section
      id="weekly-digest"
      aria-labelledby="weekly-digest-heading"
      className="border-t border-line pt-14"
    >
      <div className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 shadow-token sm:p-8 md:flex-row md:items-center md:justify-between">
        <div className="prose-measure">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Weekly Digest
          </p>
          <h2
            id="weekly-digest-heading"
            className="mt-2 text-2xl font-bold tracking-[-0.025em] text-ink"
          >
            Weekly digest coming soon
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            One short weekly summary of the daily YouTube episodes &mdash; no hype, no filler.
            Until it launches, subscribe on YouTube so you don&rsquo;t miss an episode.
          </p>
        </div>

        <div className="shrink-0">
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            ariaLabel="Subscribe to Raj Varshith on YouTube"
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-ink px-5 text-sm font-semibold text-canvas shadow-token-sm transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            <YouTubeLogo className="h-4 w-[22px]" />
            <span>Subscribe on YouTube</span>
          </AppLink>
        </div>
      </div>
    </section>
  );
}
