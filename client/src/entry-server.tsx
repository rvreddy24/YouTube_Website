import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { EPISODES, KEYWORD_ROUTES } from './data/site';
import { resolveRouteMeta } from './seo/meta';

export function render(urlPath: string) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={urlPath} />
    </StrictMode>
  );
  const meta = resolveRouteMeta(urlPath);
  return { html, meta };
}

export function getPrerenderRoutes(): string[] {
  const routes = new Set<string>([
    '/',
    '/episodes',
    '/resources',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/disclaimer',
  ]);
  for (const ep of EPISODES) {
    routes.add(`/episodes/${ep.slug}`);
  }
  for (const kw of KEYWORD_ROUTES) {
    routes.add(kw.path);
  }
  return Array.from(routes);
}

export function getSitemapRoutes(): Array<{ path: string; lastmod: string; priority: string }> {
  const latestDate = EPISODES[0]?.date || '2026-12-30';
  return [
    { path: '/', lastmod: latestDate, priority: '1.0' },
    { path: '/episodes', lastmod: latestDate, priority: '0.9' },
    { path: '/resources', lastmod: latestDate, priority: '0.9' },
    ...EPISODES.map((ep) => ({
      path: `/episodes/${ep.slug}`,
      lastmod: ep.date,
      priority: '0.85',
    })),
    { path: '/about', lastmod: latestDate, priority: '0.6' },
    { path: '/contact', lastmod: latestDate, priority: '0.6' },
    { path: '/privacy', lastmod: latestDate, priority: '0.4' },
    { path: '/terms', lastmod: latestDate, priority: '0.4' },
    { path: '/disclaimer', lastmod: latestDate, priority: '0.4' },
  ];
}
