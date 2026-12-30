import { FolderOpen, Play } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { SITE } from '../data/site';
import { AppLink } from './AppLink';

interface SubscribeBannerProps {
  heading?: string;
  subcopy?: string;
  resourcesHref?: string;
  onNavigate?: (path: string) => void;
}

export function SubscribeBanner({
  heading = 'Watch the next AI test before everyone else.',
  subcopy = 'New plain-English AI episode every day on YouTube — plus quick teasers and comment-keyword resource DMs on Instagram.',
  resourcesHref = '/resources',
  onNavigate,
}: SubscribeBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-indigo-400/25 bg-gradient-to-br from-indigo-950/70 via-[#0c1324] to-cyan-950/50 p-6 sm:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            {heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{subcopy}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <AppLink
            href={SITE.youtubeSubscribeUrl}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-950/50 transition hover:brightness-110"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            Subscribe on YouTube
          </AppLink>
          <AppLink
            href={resourcesHref}
            onNavigate={onNavigate}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-600 bg-slate-900/90 px-4 text-sm font-semibold text-white transition hover:border-cyan-400/70"
          >
            <FolderOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            Get Resources
          </AppLink>
          <AppLink
            href={SITE.instagramUrl}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            <InstagramIcon className="h-4 w-4" />
            {SITE.instagramHandle}
          </AppLink>
        </div>
      </div>
    </section>
  );
}
