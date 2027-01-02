import rawEpisodes from './episodes.json';
import type { Episode, EpisodeCategory, SiteConfig } from '../types/episode';

export const SITE: SiteConfig = {
  siteName: 'rajvarshith.com',
  channelName: 'Raj Varshith',
  origin: 'https://rajvarshith.com',
  tagline: 'Daily AI, tested and explained simply.',
  youtubeHandle: '@rv_reddy',
  youtubeUrl: 'https://www.youtube.com/@rv_reddy',
  youtubeSubscribeUrl: 'https://www.youtube.com/@rv_reddy?sub_confirmation=1',
  youtubeChannelId: 'UCeDtNrQPF7UbkFDUG4NZ4PA',
  instagramHandle: '@rajvarshith.ai',
  instagramUrl: 'https://www.instagram.com/rajvarshith.ai',
  linkedinLabel: 'Aarav M. Reddy',
  linkedinUrl: 'https://www.linkedin.com/in/aarav-m-reddy',
  contactEmail: 'rajvarshithreddy@gmail.com',
  creatorFullName: 'Raj Varshith Reddy Malgireddy',
};

export const EPISODES: Episode[] = [...(rawEpisodes as Episode[])].sort(
  (a, b) => b.number - a.number
);

export const LATEST_EPISODE: Episode = EPISODES[0];

export const BEST_EPISODES: Episode[] = EPISODES.filter((ep) => ep.featured);

export const ALL_CATEGORIES: EpisodeCategory[] = [
  'AI News',
  'AI Tools Tested',
  'Image & Design',
  'Open Source & Video',
  'Web & Code',
  'AI Work & Career',
  'AI Agents',
];

export interface CategoryTheme {
  label: string;
  gradient: string;
  border: string;
  text: string;
  glow: string;
  bar: string;
}

export const CATEGORY_THEMES: Record<EpisodeCategory, CategoryTheme> = {
  'Image & Design': {
    label: 'Image & Design',
    gradient: 'from-cyan-400 via-indigo-400 to-fuchsia-400',
    border: 'border-fuchsia-400/30',
    text: 'text-fuchsia-300',
    glow: 'from-fuchsia-500/20 via-indigo-500/10 to-transparent',
    bar: 'from-fuchsia-400 via-indigo-400 to-cyan-400',
  },
  'Open Source & Video': {
    label: 'Open Source & Video',
    gradient: 'from-emerald-400 via-cyan-400 to-sky-400',
    border: 'border-emerald-400/30',
    text: 'text-emerald-300',
    glow: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
    bar: 'from-emerald-400 via-cyan-400 to-indigo-400',
  },
  'Web & Code': {
    label: 'Web & Code',
    gradient: 'from-sky-400 via-blue-400 to-indigo-400',
    border: 'border-sky-400/30',
    text: 'text-sky-300',
    glow: 'from-sky-500/20 via-indigo-500/10 to-transparent',
    bar: 'from-sky-400 via-indigo-400 to-violet-400',
  },
  'AI Work & Career': {
    label: 'AI Work & Career',
    gradient: 'from-violet-400 via-indigo-400 to-cyan-400',
    border: 'border-violet-400/30',
    text: 'text-violet-300',
    glow: 'from-violet-500/20 via-indigo-500/10 to-transparent',
    bar: 'from-violet-400 via-indigo-400 to-cyan-400',
  },
  'AI Agents': {
    label: 'AI Agents',
    gradient: 'from-cyan-400 via-teal-400 to-emerald-400',
    border: 'border-cyan-400/30',
    text: 'text-cyan-300',
    glow: 'from-cyan-500/20 via-teal-500/10 to-transparent',
    bar: 'from-cyan-400 via-teal-400 to-indigo-400',
  },
  'AI Tools Tested': {
    label: 'AI Tools Tested',
    gradient: 'from-sky-400 via-cyan-400 to-teal-400',
    border: 'border-sky-400/30',
    text: 'text-sky-300',
    glow: 'from-sky-500/20 via-cyan-500/10 to-transparent',
    bar: 'from-sky-400 via-cyan-400 to-teal-400',
  },
  'AI News': {
    label: 'AI News',
    gradient: 'from-cyan-400 via-sky-400 to-indigo-400',
    border: 'border-cyan-400/30',
    text: 'text-cyan-300',
    glow: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    bar: 'from-cyan-400 via-sky-400 to-indigo-400',
  },
};

export interface KeywordRoute {
  keyword: string;
  path: string;
  episode: Episode;
}

export const KEYWORD_ROUTES: KeywordRoute[] = EPISODES.filter(
  (ep): ep is Episode & { keyword: string } => Boolean(ep.keyword && ep.keyword.trim())
).map((ep) => ({
  keyword: ep.keyword.toUpperCase(),
  path: `/${ep.keyword.toLowerCase()}`,
  episode: ep,
}));

export function getEpisodeBySlug(slug: string): Episode | undefined {
  return EPISODES.find((ep) => ep.slug === slug);
}

export function getEpisodeByKeywordPath(pathname: string): KeywordRoute | undefined {
  const clean = pathname.replace(/\/+$/, '').toLowerCase();
  return KEYWORD_ROUTES.find((item) => item.path === clean);
}

export function getRelatedEpisodes(current: Episode, limit = 3): Episode[] {
  const others = EPISODES.filter((ep) => ep.slug !== current.slug);
  const sameCategory = others.filter((ep) => ep.category === current.category);
  const rest = others.filter((ep) => ep.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export function getYoutubeThumbnail(
  youtubeId: string | null,
  quality: 'hqdefault' | 'maxresdefault' = 'maxresdefault'
): string | null {
  if (!youtubeId) return null;
  return `https://i.ytimg.com/vi/${youtubeId}/${quality}.jpg`;
}

export function parseTimestampToSeconds(time: string): number {
  const parts = time.split(':').map((n) => Number(n));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

export function getTimestampUrl(youtubeUrl: string | null, time: string): string {
  if (!youtubeUrl) return SITE.youtubeUrl;
  const seconds = parseTimestampToSeconds(time);
  const sep = youtubeUrl.includes('?') ? '&' : '?';
  return seconds > 0 ? `${youtubeUrl}${sep}t=${seconds}` : youtubeUrl;
}

export function formatEpisodeDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatEpisodeNumber(num: number): string {
  return String(num).padStart(2, '0');
}
