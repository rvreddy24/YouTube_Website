import {
  EPISODES,
  SITE,
  getEpisodeByKeywordPath,
  getEpisodeBySlug,
  getYoutubeThumbnail,
} from '../data/site';
import type { Episode } from '../types/episode';

export interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  ogImage: string;
  robots: string;
  status: 200 | 404;
  jsonLd: Record<string, unknown> | null;
}

const DEFAULT_OG_IMAGE = `${SITE.origin}/rv-banner-dark.png`;

function buildWebsiteJsonLd() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.origin}/#website`,
    url: `${SITE.origin}/`,
    name: SITE.channelName,
    alternateName: SITE.siteName,
    description: SITE.tagline,
    inLanguage: 'en-US',
    publisher: { '@id': `${SITE.origin}/#brand` },
  };
}

function buildBrandJsonLd() {
  return {
    '@type': 'Organization',
    '@id': `${SITE.origin}/#brand`,
    name: SITE.channelName,
    url: `${SITE.origin}/`,
    logo: `${SITE.origin}/favicon-512x512.png`,
    email: SITE.contactEmail,
    sameAs: [SITE.youtubeUrl, SITE.instagramUrl],
  };
}

function buildBreadcrumb(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE.origin}${item.path}`,
    })),
  };
}

function buildEpisodeJsonLd(ep: Episode) {
  const canonicalUrl = `${SITE.origin}/episodes/${ep.slug}`;
  const thumb = getYoutubeThumbnail(ep.youtubeId, 'maxresdefault') || DEFAULT_OG_IMAGE;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: ep.title,
      description: ep.summary,
      url: canonicalUrl,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      datePublished: `${ep.date}T13:30:00Z`,
      dateModified: `${ep.date}T13:30:00Z`,
      inLanguage: 'en-US',
      articleSection: ep.category,
      image: [thumb],
      author: {
        '@type': 'Organization',
        name: SITE.channelName,
        url: `${SITE.origin}/about`,
      },
      publisher: { '@id': `${SITE.origin}/#brand` },
    },
    buildBreadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Episodes', path: '/episodes' },
      { name: `Episode ${ep.number}`, path: `/episodes/${ep.slug}` },
    ]),
  ];

  if (ep.youtubeId && ep.youtubeUrl) {
    const videoObj: Record<string, unknown> = {
      '@type': 'VideoObject',
      '@id': `${canonicalUrl}#video`,
      name: ep.title,
      description: ep.summary,
      thumbnailUrl: [thumb],
      uploadDate: `${ep.date}T13:30:00Z`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${ep.youtubeId}`,
      contentUrl: ep.youtubeUrl,
      publisher: { '@id': `${SITE.origin}/#brand` },
    };
    if (ep.duration) {
      videoObj.duration = ep.duration;
    }
    graph.push(videoObj);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function normalizePathname(raw: string): string {
  const pathOnly = raw.split('?')[0].split('#')[0] || '/';
  if (pathOnly === '/') return '/';
  return pathOnly.replace(/\/+$/, '').toLowerCase() || '/';
}

export function resolveRouteMeta(rawPath: string): RouteMeta {
  const pathname = normalizePathname(rawPath);

  if (pathname === '/') {
    return {
      title: 'Raj Varshith — Daily AI, tested and explained simply.',
      description:
        'Official hub for the Raj Varshith (@rv_reddy) YouTube channel and @rajvarshith.ai Instagram. Watch daily hands-on AI tests and grab free prompts, repos, and cheat sheets.',
      canonicalPath: '/',
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      robots: 'index, follow',
      status: 200,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [buildWebsiteJsonLd(), buildBrandJsonLd()],
      },
    };
  }

  if (pathname === '/episodes') {
    return {
      title: 'All Episodes | Raj Varshith — Daily AI',
      description:
        'Search and filter every Raj Varshith episode. Hands-on AI tool tests, GitHub repo audits, prompts, timestamps, and primary sources.',
      canonicalPath: '/episodes',
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      robots: 'index, follow',
      status: 200,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'All Episodes — Raj Varshith',
            url: `${SITE.origin}/episodes`,
            isPartOf: { '@id': `${SITE.origin}/#website` },
          },
          {
            '@type': 'ItemList',
            itemListElement: EPISODES.map((ep, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${SITE.origin}/episodes/${ep.slug}`,
              name: ep.title,
            })),
          },
          buildBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Episodes', path: '/episodes' },
          ]),
        ],
      },
    };
  }

  if (pathname === '/resources') {
    return {
      title: 'Resources, Repos & Prompts | Raj Varshith',
      description:
        'Every GitHub repo, copyable prompt, license cheat sheet, and primary source from Raj Varshith episodes — grouped by episode.',
      canonicalPath: '/resources',
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      robots: 'index, follow',
      status: 200,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'Episode Resources, Repos & Prompts',
            url: `${SITE.origin}/resources`,
            isPartOf: { '@id': `${SITE.origin}/#website` },
          },
          buildBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Resources', path: '/resources' },
          ]),
        ],
      },
    };
  }

  if (pathname.startsWith('/episodes/')) {
    const slug = pathname.slice('/episodes/'.length);
    const ep = getEpisodeBySlug(slug);
    if (ep) {
      const thumb = getYoutubeThumbnail(ep.youtubeId, 'maxresdefault') || DEFAULT_OG_IMAGE;
      return {
        title: `${ep.title} | Raj Varshith`,
        description: ep.summary.slice(0, 158),
        canonicalPath: `/episodes/${ep.slug}`,
        ogType: 'article',
        ogImage: thumb,
        robots: 'index, follow',
        status: 200,
        jsonLd: buildEpisodeJsonLd(ep),
      };
    }
  }

  const keywordMatch = getEpisodeByKeywordPath(pathname);
  if (keywordMatch) {
    const ep = keywordMatch.episode;
    const thumb = getYoutubeThumbnail(ep.youtubeId, 'maxresdefault') || DEFAULT_OG_IMAGE;
    return {
      title: `${keywordMatch.keyword} Resources — EP ${ep.number}: ${ep.title} | Raj Varshith`,
      description: `Direct resources, links, and prompts from Episode ${ep.number}: ${ep.summary}`.slice(0, 158),
      canonicalPath: `/episodes/${ep.slug}`,
      ogType: 'article',
      ogImage: thumb,
      robots: 'noindex, follow',
      status: 200,
      jsonLd: buildEpisodeJsonLd(ep),
    };
  }

  const staticPages: Record<string, { title: string; description: string; label: string }> = {
    '/about': {
      title: 'About | Raj Varshith — Daily AI',
      description:
        'How Raj Varshith tests AI tools, verifies licenses and pricing, and explains what actually works in plain English.',
      label: 'About',
    },
    '/contact': {
      title: 'Contact & Sponsorships | Raj Varshith',
      description:
        'Reach rajvarshithreddy@gmail.com for sponsorships, brand partnerships, client inquiries, corrections, or episode suggestions.',
      label: 'Contact',
    },
    '/privacy': {
      title: 'Privacy Policy | Raj Varshith',
      description:
        'Privacy policy for rajvarshith.com, including third-party embeds, analytics, and email signup status.',
      label: 'Privacy Policy',
    },
    '/terms': {
      title: 'Terms of Use | Raj Varshith',
      description:
        'Terms of use for rajvarshith.com episode notes, prompts, links, and external resources.',
      label: 'Terms of Use',
    },
    '/disclaimer': {
      title: 'Disclaimer | Raj Varshith',
      description:
        'Editorial, sponsorship, license, pricing, and synthetic-voice disclosures for the Raj Varshith channel website.',
      label: 'Disclaimer',
    },
  };

  if (staticPages[pathname]) {
    const info = staticPages[pathname];
    return {
      title: info.title,
      description: info.description,
      canonicalPath: pathname,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      robots: 'index, follow',
      status: 200,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: info.label,
            description: info.description,
            url: `${SITE.origin}${pathname}`,
            isPartOf: { '@id': `${SITE.origin}/#website` },
          },
          buildBreadcrumb([
            { name: 'Home', path: '/' },
            { name: info.label, path: pathname },
          ]),
        ],
      },
    };
  }

  return {
    title: 'Page Not Found (404) | Raj Varshith',
    description:
      'That page could not be found. Browse the latest Raj Varshith Daily AI episodes and free resources.',
    canonicalPath: pathname,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'noindex, follow',
    status: 404,
    jsonLd: null,
  };
}
