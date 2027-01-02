export type EpisodeCategory =
  | 'Image & Design'
  | 'Open Source & Video'
  | 'Web & Code'
  | 'AI Work & Career'
  | 'AI Agents'
  | 'AI Tools Tested'
  | 'AI News';

export interface EpisodeTimestamp {
  time: string;
  label: string;
}

export interface EpisodeResource {
  label: string;
  url: string;
  type: 'repo' | 'docs' | 'tool' | 'template' | 'cheat-sheet' | 'install' | 'pricing';
  note?: string;
  rel?: string;
}

export interface EpisodePrompt {
  title: string;
  content: string;
  note?: string;
}

export interface EpisodeSource {
  label: string;
  url: string;
  publisher?: string;
  rel?: string;
}

export interface EpisodeStat {
  value: string;
  label: string;
}

export interface EpisodeFeeTable {
  title: string;
  note: string;
  headers: string[];
  rows: string[][];
}

export interface EpisodeChecklist {
  title: string;
  subtitle?: string;
  items: string[];
}

export interface Episode {
  number: number;
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  youtubeId: string | null;
  youtubeUrl: string | null;
  keyword: string | null; // e.g. "BANANA" -> serves /banana
  instagramTeaserUrl: string | null; // TODO if not yet added
  category: EpisodeCategory;
  featured: boolean;
  summary: string;
  plainEnglishSummary: string[];
  keyStat?: EpisodeStat;
  takeaways: string[];
  timestamps: EpisodeTimestamp[];
  resources: EpisodeResource[];
  prompts: EpisodePrompt[];
  sources: EpisodeSource[];
  feeTable?: EpisodeFeeTable;
  checklist?: EpisodeChecklist;
  resourcesTopDisclosure?: string;
  resourcesDisclosure?: string;
  disclosure: string;
  duration?: string | null;
  displayDuration?: string | null;
  todos?: string[];
}

export interface SiteConfig {
  siteName: string;
  channelName: string;
  origin: string;
  tagline: string;
  youtubeHandle: string;
  youtubeUrl: string;
  youtubeSubscribeUrl: string;
  youtubeChannelId: string;
  instagramHandle: string;
  instagramUrl: string;
  linkedinLabel: string;
  linkedinUrl: string;
  contactEmail: string;
  creatorFullName: string;
}
