#!/usr/bin/env node
/**
 * Prerenders every route of rajvarshith.com into static HTML inside client/dist,
 * injects unique SEO tags + Open Graph + Twitter cards + JSON-LD,
 * and generates client/dist/sitemap.xml + client/dist/robots.txt.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const CLIENT_DIR = path.join(ROOT, 'client');
const DIST_DIR = path.join(CLIENT_DIR, 'dist');
const SSR_DIR = path.join(CLIENT_DIR, 'dist-ssr');
const CANONICAL_ORIGIN = 'https://rajvarshith.com';

function escapeAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function injectHead(template, meta, renderedHtml) {
  const canonicalUrl = `${CANONICAL_ORIGIN}${meta.canonicalPath}`;
  let out = template;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeText(meta.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeAttr(meta.robots)}" />`
  );

  if (meta.status === 200) {
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
    );
    out = out.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`
    );
  } else {
    out = out.replace(/<link\s+rel="canonical"[^>]*\/?>\s*/i, '');
    out = out.replace(/<meta\s+property="og:url"[^>]*\/?>\s*/i, '');
  }

  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeAttr(meta.ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />`
  );

  const jsonLdTag = meta.jsonLd
    ? `<script type="application/ld+json">${safeJsonLd(meta.jsonLd)}</script>`
    : '';
  out = out.replace('<!--ssr-head-->', jsonLdTag);
  out = out.replace('<!--ssr-outlet-->', renderedHtml);
  return out;
}

function writeRouteHtml(routePath, html) {
  if (routePath === '/') {
    fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html, 'utf8');
    return;
  }
  const cleanRel = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const targetDir = path.join(DIST_DIR, cleanRel);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

function buildSitemapXml(routes) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map(
      (r) =>
        `  <url><loc>${CANONICAL_ORIGIN}${r.path}</loc><lastmod>${r.lastmod}</lastmod><priority>${r.priority}</priority></url>`
    ),
    '</urlset>',
    '',
  ];
  return lines.join('\n');
}

async function main() {
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    throw new Error('client/dist/index.html not found. Run vite build first.');
  }

  console.log('[prerender] Building SSR bundle...');
  const viteBin = path.join(CLIENT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');
  execFileSync(
    process.execPath,
    [viteBin, 'build', '--ssr', 'src/entry-server.tsx', '--outDir', 'dist-ssr'],
    { cwd: CLIENT_DIR, stdio: 'inherit' }
  );

  const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const ssrMod = await import(pathToFileURL(ssrEntryPath).href);

  const routes = ssrMod.getPrerenderRoutes();
  console.log(`[prerender] Rendering ${routes.length} routes + 404.html...`);

  for (const route of routes) {
    const { html, meta } = ssrMod.render(route);
    const fullHtml = injectHead(template, meta, html);
    writeRouteHtml(route, fullHtml);
    console.log(`  ✓ ${route}`);
  }

  // Prerender custom 404 page
  const notFound = ssrMod.render('/__not_found__');
  const notFoundHtml = injectHead(template, notFound.meta, notFound.html);
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');
  console.log('  ✓ /404.html');

  // Generate sitemap.xml and robots.txt (both dist and public)
  const sitemapXml = buildSitemapXml(ssrMod.getSitemapRoutes());
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(CLIENT_DIR, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${CANONICAL_ORIGIN}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(CLIENT_DIR, 'public', 'robots.txt'), robotsTxt, 'utf8');

  // Remove temporary SSR bundle
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`[prerender] Done. Generated ${routes.length + 1} HTML pages, sitemap.xml, and robots.txt.`);
}

main().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
