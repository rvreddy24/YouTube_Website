#!/usr/bin/env node
/**
 * Local static preview server matching Cloudflare Worker prerender + redirect + 404 behavior.
 * Usage: node scripts/preview.mjs [port]
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '..', 'client', 'dist');
const PORT = Number(process.argv[2] || process.env.PORT || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const EXACT_REDIRECTS = {
  '/home': '/',
  '/about-us': '/about',
  '/contact-us': '/contact',
  '/privacy-policy': '/privacy',
  '/terms-of-service': '/terms',
  '/disclaimers': '/disclaimer',
  '/security': '/privacy',
  '/guides': '/episodes',
  '/guide': '/episodes',
  '/pdf': '/',
  '/pdf-tools': '/',
  '/image': '/',
  '/image-studio': '/',
  '/audio': '/',
  '/audio-studio': '/',
  '/audio-editor': '/',
  '/video': '/',
  '/video-studio': '/',
  '/video-editor': '/',
  '/media': '/',
  '/media-studio': '/',
  '/calc': '/',
  '/calculator': '/',
  '/calculators': '/',
};

const PREFIX_REDIRECTS = [
  ['/guides/', '/episodes'],
  ['/guide/', '/episodes'],
  ['/pdf/', '/'],
  ['/pdf-tools/', '/'],
  ['/image/', '/'],
  ['/image-studio/', '/'],
  ['/audio/', '/'],
  ['/audio-studio/', '/'],
  ['/audio-editor/', '/'],
  ['/video/', '/'],
  ['/video-studio/', '/'],
  ['/video-editor/', '/'],
  ['/media/', '/'],
  ['/media-studio/', '/'],
  ['/calc/', '/'],
  ['/calculator/', '/'],
  ['/calculators/', '/'],
];

const GONE = new Set(['/pdf/unlock', '/pdf-tools/unlock']);

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const rawPath = url.pathname;
  const clean = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '').toLowerCase();

  if (GONE.has(clean)) {
    res.writeHead(410, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('410 Gone');
    return;
  }

  if (EXACT_REDIRECTS[clean]) {
    res.writeHead(301, { location: EXACT_REDIRECTS[clean] });
    res.end();
    return;
  }

  for (const [prefix, dest] of PREFIX_REDIRECTS) {
    if (clean.startsWith(prefix)) {
      res.writeHead(301, { location: dest });
      res.end();
      return;
    }
  }

  // Serve exact static file if it exists
  const safePath = path.normalize(rawPath).replace(/^(\.\.[/\\])+/, '');
  const candidateFile = path.join(DIST_DIR, safePath);
  if (candidateFile.startsWith(DIST_DIR) && fs.existsSync(candidateFile) && fs.statSync(candidateFile).isFile()) {
    const ext = path.extname(candidateFile).toLowerCase();
    res.writeHead(200, { 'content-type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(candidateFile).pipe(res);
    return;
  }

  // Serve prerendered route index.html
  const routeIndex = path.join(DIST_DIR, clean === '/' ? '' : clean.slice(1), 'index.html');
  if (routeIndex.startsWith(DIST_DIR) && fs.existsSync(routeIndex) && fs.statSync(routeIndex).isFile()) {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    fs.createReadStream(routeIndex).pipe(res);
    return;
  }

  // Serve custom 404.html with true 404 status
  const notFoundFile = path.join(DIST_DIR, '404.html');
  res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
  if (fs.existsSync(notFoundFile)) {
    fs.createReadStream(notFoundFile).pipe(res);
  } else {
    res.end('404 Not Found');
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Preview server running at http://127.0.0.1:${PORT}`);
});
