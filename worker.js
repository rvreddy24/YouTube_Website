/**
 * Cloudflare Worker for rajvarshith.com (Static Channel Site)
 * 1. Enforces single-pass canonical 301 redirects (https, apex, /index.html, lowercase, trailing slash).
 * 2. Serves 301 redirects from all legacy tool/guide/calculator URLs to /episodes or /.
 * 3. Returns HTTP 410 Gone for permanently retired legacy paths.
 * 4. Serves prerendered static HTML from env.ASSETS (no SPA-empty-shell fallback) and true 404.html for unknown routes.
 */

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

const RETIRED_GONE_PATHS = new Set(['/pdf/unlock', '/pdf-tools/unlock']);

function computeRedirect(requestUrl) {
  const url = new URL(requestUrl);
  const originalHref = url.toString();

  const isProdHost =
    url.hostname === 'www.rajvarshith.com' || url.hostname === 'rajvarshith.com';
  if (isProdHost) {
    url.hostname = 'rajvarshith.com';
    url.protocol = 'https:';
  }

  const lowerRawPath = url.pathname.toLowerCase();
  const isIndexHtml = lowerRawPath === '/index.html';
  const isStaticAsset =
    !isIndexHtml &&
    (lowerRawPath.startsWith('/assets/') || /\.[a-z0-9]+$/i.test(url.pathname));

  if (isIndexHtml) {
    url.pathname = '/';
    url.search = '';
  } else if (!isStaticAsset) {
    let targetPath = url.pathname;
    if (targetPath.length > 1 && targetPath.endsWith('/')) {
      targetPath = targetPath.replace(/\/+$/, '') || '/';
    }
    targetPath = targetPath.toLowerCase();

    if (EXACT_REDIRECTS[targetPath]) {
      targetPath = EXACT_REDIRECTS[targetPath];
      url.search = '';
    } else {
      for (const [prefix, dest] of PREFIX_REDIRECTS) {
        if (targetPath.startsWith(prefix)) {
          targetPath = dest;
          url.search = '';
          break;
        }
      }
    }

    url.pathname = targetPath;
  }

  const nextHref = url.toString();
  return nextHref !== originalHref ? nextHref : null;
}

function withSecurityHeaders(response, extra = {}) {
  const headers = new Headers(response.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  for (const [k, v] of Object.entries(extra)) {
    headers.set(k, v);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const method = request.method;

    // 1. Permanently removed legacy paths return HTTP 410 Gone
    if (method === 'GET' || method === 'HEAD') {
      const normalized = url.pathname.replace(/\/+$/, '').toLowerCase() || '/';
      if (RETIRED_GONE_PATHS.has(normalized)) {
        return new Response(
          method === 'HEAD' ? null : '410 Gone — This legacy page has been permanently removed.',
          {
            status: 410,
            statusText: 'Gone',
            headers: {
              'content-type': 'text/plain; charset=utf-8',
              'X-Robots-Tag': 'noindex, follow',
              'X-Content-Type-Options': 'nosniff',
              'Cache-Control': 'public, max-age=3600',
            },
          }
        );
      }
    }

    // 2. Canonical + legacy 301 redirects
    if (method === 'GET' || method === 'HEAD') {
      const target = computeRedirect(request.url);
      if (target) {
        return Response.redirect(target, 301);
      }
    }

    // 3. Try direct static asset / prerendered route file
    let response = await env.ASSETS.fetch(request);

    if (response.status === 404 && !/\.[a-z0-9]+$/i.test(url.pathname)) {
      const cleanPath = url.pathname === '/' ? '' : url.pathname.replace(/\/+$/, '');
      const indexUrl = new URL(`${cleanPath}/index.html`, request.url);
      response = await env.ASSETS.fetch(new Request(indexUrl.toString(), { method }));
    }

    if (response.status !== 404) {
      return withSecurityHeaders(response);
    }

    // 4. Serve prerendered custom 404.html with true HTTP 404 status
    const notFoundUrl = new URL('/404.html', request.url);
    const notFoundRes = await env.ASSETS.fetch(new Request(notFoundUrl.toString(), { method }));
    if (notFoundRes.ok) {
      return new Response(method === 'HEAD' ? null : notFoundRes.body, {
        status: 404,
        statusText: 'Not Found',
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, follow',
          'X-Content-Type-Options': 'nosniff',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
        },
      });
    }

    return new Response('404 Not Found', { status: 404 });
  },
};
