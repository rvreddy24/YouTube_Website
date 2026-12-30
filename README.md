# rajvarshith.com — Raj Varshith (@rv_reddy) Official Channel Site

Official website for the **Raj Varshith** YouTube channel ([@rv_reddy](https://www.youtube.com/@rv_reddy)) and Instagram ([@rajvarshith.ai](https://www.instagram.com/rajvarshith.ai)): *Daily AI, tested and explained simply.*

Built with React 19, TypeScript, Tailwind CSS, Vite, and static prerendering for fast page loads and complete SEO HTML on every route. Deployed on Cloudflare Workers Static Assets (`wrangler.json` + `worker.js`).

---

## Project Structure

```text
├── client/
│   ├── index.html
│   ├── public/                # Logos, favicons, manifest, ads.txt, generated sitemap/robots
│   └── src/
│       ├── data/
│       │   ├── episodes.json  # SINGLE SOURCE OF TRUTH for all episodes & keyword routes
│       │   └── site.ts        # Channel config, helpers, category themes
│       ├── seo/meta.ts        # Route titles, descriptions, OG/Twitter, JSON-LD
│       ├── components/        # Navbar, Footer, EpisodeCard, CopyBlock, EmailSignup, Banners
│       ├── pages/             # Home, Episodes, EpisodeDetail, Resources, Legal, 404
│       ├── App.tsx
│       ├── main.tsx
│       └── entry-server.tsx   # SSR entry used by scripts/prerender.mjs
├── scripts/
│   ├── prerender.mjs          # Generates static HTML per route + 404.html + sitemap.xml + robots.txt
│   └── preview.mjs            # Local preview server matching Worker redirects & 404s
├── worker.js                  # Cloudflare Worker: canonical 301s, legacy redirects, 410s, security headers
└── wrangler.json              # Cloudflare Workers config (serves ./client/dist)
```

---

## How to Add a Daily Episode (Under 2 Minutes)

1. Open `client/src/data/episodes.json`.
2. Add a new episode object at the top of the array:
   - `number`: Episode integer (e.g., `7`)
   - `slug`: URL slug (e.g., `"my-new-episode"`) -> creates `/episodes/my-new-episode`
   - `title`: Episode title (matches YouTube)
   - `date`: `"YYYY-MM-DD"`
   - `youtubeId`: 11-character YouTube video ID (or `null` if unpublished)
   - `youtubeUrl`: Full URL (e.g., `"https://youtu.be/..."` or `null`)
   - `keyword`: Optional uppercase keyword (e.g., `"AGENT"`) -> automatically creates `/agent` landing on `#resources`! Set to `null` if none.
   - `instagramTeaserUrl`: Exact IG post URL if published, or `null`
   - `category`: One of `"Image & Design"`, `"Open Source & Video"`, `"Web & Code"`, `"AI Work & Career"`, `"AI Agents"`
   - `featured`: `true` to highlight in "Best Episodes" on the homepage
   - `keyStat`: Optional `{ "value": "5", "label": "Hands-on tests" }` (rendered in yellow)
   - `summary`, `plainEnglishSummary`, `takeaways`, `timestamps`, `resources`, `prompts`, `sources`, `disclosure`
3. Rebuild:
   ```powershell
   npm run build
   ```
   This automatically prerenders `/episodes/<slug>`, `/<keyword>` (if set), updates `/`, `/episodes`, `/resources`, `404.html`, `sitemap.xml`, and `robots.txt`.

---

## Local Development, Build & Preview

### Install dependencies
```powershell
npm install
npm --prefix client install
```

### Run dev server
```powershell
npm run dev
```

### Lint
```powershell
npm run lint
```

### Production build + static prerender
```powershell
npm run build
```

### Preview locally (with redirects & true 404s)
```powershell
npm run preview
```
Open `http://127.0.0.1:4173`.

---

## Deploy Steps (Manual — Do NOT Run Without Approval)

> This repo uses Cloudflare Workers Static Assets (`wrangler.json` + `worker.js`).

1. Verify local build & lint pass:
   ```powershell
   npm run lint
   npm run build
   ```
2. Preview locally with `npm run preview` and check `/`, `/episodes`, the new episode route, and any keyword short route.
3. Optional dry-run check with Wrangler:
   ```powershell
   npx wrangler deploy --dry-run
   ```
4. Deploy to Cloudflare Workers when ready:
   ```powershell
   npx wrangler deploy
   ```
5. Verify live after deploy:
   - `https://rajvarshith.com/` returns `200` with prerendered HTML.
   - `https://rajvarshith.com/banana`, `/studio`, `/scroll` return `200`.
   - Legacy URLs (e.g., `/pdf/merge`, `/guides/target-kb-exam-photos`, `/privacy-policy`) return `301` to their targets.
   - Unknown URLs return HTTP `404` with the custom 404 page.
   - Submit updated `https://rajvarshith.com/sitemap.xml` in Google Search Console.
