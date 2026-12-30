import { SITE } from '../data/site';
import { AppLink } from './AppLink';
import { InstagramLogo, YouTubeLogo } from './BrandIcons';

interface SubscribeBannerProps {
  heading?: string;
  subcopy?: string;
  resourcesHref?: string;
  onNavigate?: (path: string) => void;
}

export function SubscribeBanner({
  heading = 'Follow the daily AI test log.',
  subcopy = 'Watch every test on YouTube and grab quick teasers and resource shortcuts on Instagram.',
  resourcesHref = '/resources',
  onNavigate,
}: SubscribeBannerProps) {
  return (
    <section className="border-t border-line pt-12">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="prose-measure">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">{heading}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{subcopy}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            ariaLabel="Subscribe on YouTube"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-canvas shadow-token-sm transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            <YouTubeLogo className="h-[14px] w-[20px]" />
            <span>Subscribe</span>
          </AppLink>
          <AppLink
            href={SITE.instagramUrl}
            ariaLabel="Follow @rajvarshith.ai on Instagram"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink shadow-token-sm transition-colors hover:border-line-strong"
          >
            <InstagramLogo className="h-4 w-4" />
            <span>{SITE.instagramHandle}</span>
          </AppLink>
          <AppLink
            href={resourcesHref}
            onNavigate={onNavigate}
            className="link-underline inline-flex min-h-[44px] items-center px-1 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            Resources &rarr;
          </AppLink>
        </div>
      </div>
    </section>
  );
}
