import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';
import { AppLink } from '../components/AppLink';
import { SubscribeBanner } from '../components/SubscribeBanner';

interface LegalPageProps {
  page: 'about' | 'contact' | 'privacy' | 'terms' | 'disclaimer';
  onNavigate: (path: string) => void;
}

const UPDATED_DATE = 'December 30, 2026';

export function LegalPage({ page, onNavigate }: LegalPageProps) {
  if (page === 'about') {
    return (
      <div className="mx-auto max-w-3xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
        <header>
          <p className="text-xs font-semibold text-cyan-400">About</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
            About {SITE.channelName}
          </h1>
          <p className="prose-measure mt-4 text-lg leading-relaxed text-slate-300">
            {SITE.tagline} Built for working professionals who want honest tests, clear limits, and
            zero wasted time.
          </p>
        </header>

        <section className="space-y-5 border-t border-slate-800 pt-10 text-[15px] leading-[1.75] text-slate-300">
          <p className="prose-measure">
            <strong className="font-semibold text-white">{SITE.siteName}</strong> is the official
            companion site for the <strong className="font-semibold text-white">{SITE.channelName}</strong>{' '}
            YouTube channel ({SITE.youtubeHandle}) and Instagram account ({SITE.instagramHandle}).
          </p>
          <p className="prose-measure">
            Every episode takes one new AI model, open-source repository, or agent workflow and
            tests it against practical real-world tasks &mdash; showing what actually works on a
            free tier, what is paywalled, what license traps exist before monetizing, and what
            primary sources back each claim.
          </p>

          <dl className="grid grid-cols-1 gap-6 border-y border-slate-800 py-7 sm:grid-cols-3">
            <div>
              <dt className="text-sm font-semibold text-white">Hands-on first</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-400">
                Real tests and plain disclosure whenever a feature was not yet live for direct
                access.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-white">Primary sources</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-400">
                Direct links to official docs, system cards, GitHub licenses, and research papers.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-white">No filler</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-400">
                Faceless visual explainers with synthetic narration (Kokoro TTS) disclosed on every
                episode.
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm">
            <AppLink
              href={SITE.youtubeSubscribeUrl}
              className="btn-subscribe inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-5 font-semibold"
            >
              Subscribe on YouTube
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
            <AppLink
              href={SITE.instagramUrl}
              className="inline-flex min-h-[44px] items-center gap-1 text-slate-300 transition-colors hover:text-white"
            >
              {SITE.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            </AppLink>
          </div>
        </section>

        <SubscribeBanner onNavigate={onNavigate} />
      </div>
    );
  }

  if (page === 'contact') {
    return (
      <div className="mx-auto max-w-3xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
        <header>
          <p className="text-xs font-semibold text-cyan-400">Contact</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
            Sponsors, clients &amp; enquiries
          </h1>
          <p className="prose-measure mt-4 text-base leading-relaxed text-slate-300">
            Reach out directly by email for brand sponsorships, collaborations, client work,
            corrections, or episode ideas.
          </p>
        </header>

        <section className="space-y-8 border-t border-slate-800 pt-10">
          <div>
            <p className="text-xs font-semibold text-slate-500">Email</p>
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="mt-2 inline-flex min-h-[44px] items-center break-all text-xl font-bold text-cyan-400 transition-colors hover:text-cyan-300 sm:text-2xl"
            >
              {SITE.contactEmail}
            </a>
            <p className="mt-1.5 text-sm text-slate-400">
              Include your company name, timeline, and brief goal for a faster reply.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-slate-800 pt-8 sm:grid-cols-2">
            <div>
              <h2 className="text-base font-bold text-white">Sponsorships &amp; partnerships</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Interested in sponsoring an episode or having an AI tool tested honestly on screen?
                Email with your product link and launch window. All sponsorships are disclosed
                plainly &mdash; positive verdicts are never for sale.
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Corrections &amp; broken links</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Spot an outdated price, license change, or broken link on an episode page? Send the
                episode URL and official source link and it will be updated promptly.
              </p>
            </div>
          </div>

          {/* TODO: Add a media kit or booking link here if published later. */}
        </section>

        <SubscribeBanner onNavigate={onNavigate} />
      </div>
    );
  }

  if (page === 'privacy') {
    return (
      <div className="mx-auto max-w-3xl space-y-10 px-5 py-12 sm:px-8 sm:py-16">
        <header>
          <p className="text-xs text-slate-400">Legal &middot; Updated {UPDATED_DATE}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
            Privacy policy
          </h1>
        </header>

        <div className="space-y-8 border-t border-slate-800 pt-10 text-[15px] leading-[1.75] text-slate-300">
          <section className="prose-measure">
            <h2 className="text-lg font-bold text-white">1. What we collect</h2>
            <p className="mt-2">
              {SITE.siteName} is an informational website for the {SITE.channelName} YouTube channel
              and Instagram account. We do not offer user accounts, file uploads, or contact-form
              databases on this site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">2. Email newsletter</h2>
            <p className="mt-2">
              We do not currently offer an email signup form and do not collect or store email
              addresses on this site. This policy will be updated before any newsletter provider is
              connected.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">3. Embedded videos &amp; external links</h2>
            <p className="mt-2">
              Episode pages use click-to-load{' '}
              <code className="font-mono text-[13px] text-slate-200">youtube-nocookie.com</code>{' '}
              embeds. Nothing loads from YouTube&rsquo;s video player until you click Play. Thumbnail
              images are loaded from YouTube&rsquo;s image CDN (
              <code className="font-mono text-[13px] text-slate-200">i.ytimg.com</code>). External
              links follow their own privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">4. Hosting &amp; basic logs</h2>
            <p className="mt-2">
              This site is served over HTTPS through Cloudflare. Standard request metadata (such as
              IP address, browser type, and requested path) may be processed temporarily for
              security, caching, and uptime protection.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">5. Questions</h2>
            <p className="mt-2">
              Email{' '}
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="text-cyan-400 underline hover:text-cyan-300"
              >
                {SITE.contactEmail}
              </a>{' '}
              with any privacy questions.
            </p>
          </section>
        </div>
      </div>
    );
  }

  if (page === 'terms') {
    return (
      <div className="mx-auto max-w-3xl space-y-10 px-5 py-12 sm:px-8 sm:py-16">
        <header>
          <p className="text-xs text-slate-400">Legal &middot; Updated {UPDATED_DATE}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
            Terms of use
          </h1>
        </header>

        <div className="space-y-8 border-t border-slate-800 pt-10 text-[15px] leading-[1.75] text-slate-300">
          <section className="prose-measure">
            <h2 className="text-lg font-bold text-white">1. Informational content</h2>
            <p className="mt-2">
              Episode notes, summaries, prompts, and cheat sheets on {SITE.siteName} are provided
              for educational and informational use. You are welcome to copy prompts listed on
              episode pages for your own work.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">2. Third-party links &amp; licenses</h2>
            <p className="mt-2">
              We link to external repositories, official documentation, and vendor pricing pages.
              Software licenses, model weights, API rates, and free-tier quotas change frequently
              &mdash; verify live LICENSE files, terms, and pricing on the official source before
              installing software or publishing commercial work.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">3. Intellectual property</h2>
            <p className="mt-2">
              Original site copy, layouts, branding, and episode notes belong to {SITE.channelName}{' '}
              ({SITE.siteName}). Third-party product names, logos, repositories, and trademarks
              belong to their respective owners and are referenced for commentary and review.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">4. No warranty</h2>
            <p className="mt-2">
              Content is provided &ldquo;as is&rdquo; without warranties of completeness, accuracy,
              or fitness for a particular purpose. Use good judgment before granting any AI tool
              access to sensitive accounts, data, or production systems.
            </p>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-10 px-5 py-12 sm:px-8 sm:py-16">
      <header>
        <p className="text-xs text-slate-400">Disclosures &middot; Updated {UPDATED_DATE}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
          Disclaimer
        </h1>
      </header>

      <div className="space-y-8 border-t border-slate-800 pt-10 text-[15px] leading-[1.75] text-slate-300">
        <section className="prose-measure">
          <h2 className="text-lg font-bold text-white">Editorial independence</h2>
          <p className="mt-2">
            Unless explicitly labeled otherwise on an episode page, episodes featured on{' '}
            {SITE.siteName} are independent reviews &mdash; not sponsored by, endorsed by, or
            affiliated with Google, OpenAI, Meta, Anthropic, MotionSites, or any third party
            mentioned.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white">Synthetic voice &amp; AI assistance</h2>
          <p className="mt-2">
            Narration across channel videos uses open-source synthetic voice generation (Kokoro TTS)
            paired with original research, testing, and editorial scripts. Individual episode pages
            note the specific disclosure details for that episode.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white">Not professional advice</h2>
          <p className="mt-2">
            Episode commentary &mdash; including career predictions, open-source license notes,
            pricing comparisons, and privacy tips &mdash; is educational opinion only. It is not
            legal, financial, career, or security advice. Verify commercial licenses with qualified
            counsel and check live pricing on official vendor websites before paying.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white">Snapshot data</h2>
          <p className="mt-2">
            GitHub star counts, free-tier usage limits, holiday trials, and regional pricing reflect
            the date noted on each episode page and may change after publication.
          </p>
        </section>
      </div>
    </div>
  );
}
