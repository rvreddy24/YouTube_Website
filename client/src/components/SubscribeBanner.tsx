import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';
import { AppLink } from './AppLink';

interface SubscribeBannerProps {
  heading?: string;
  subcopy?: string;
  resourcesHref?: string;
  onNavigate?: (path: string) => void;
}

export function SubscribeBanner({
  heading = 'Watch the next AI test on YouTube.',
  subcopy = 'New plain-English episode daily — plus quick teasers on Instagram.',
  resourcesHref = '/resources',
  onNavigate,
}: SubscribeBannerProps) {
  return (
    <section className="border-t border-slate-800 pt-12">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="prose-measure">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">{heading}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{subcopy}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-slate-100 px-4 font-semibold text-[#060a14] transition-colors hover:bg-white"
          >
            Subscribe on YouTube
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
          <AppLink
            href={resourcesHref}
            onNavigate={onNavigate}
            className="inline-flex min-h-[44px] items-center font-medium text-cyan-400 transition-colors hover:text-cyan-300"
          >
            Browse resources
          </AppLink>
          <AppLink
            href={SITE.instagramUrl}
            className="inline-flex min-h-[44px] items-center text-slate-300 transition-colors hover:text-white"
          >
            {SITE.instagramHandle}
          </AppLink>
        </div>
      </div>
    </section>
  );
}
