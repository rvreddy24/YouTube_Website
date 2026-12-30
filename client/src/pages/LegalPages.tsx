import { Mail, Play } from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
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
      <div className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
        <header className="space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
            About the Channel
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            About {SITE.channelName}
          </h1>
          <p className="text-lg leading-relaxed text-slate-300">
            {SITE.tagline} Built for working professionals who want honest tests, clear limits, and
            zero wasted time.
          </p>
        </header>

        <section className="surface-card space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-slate-300 sm:p-8 sm:text-base">
          <p>
            <strong className="text-white">{SITE.siteName}</strong> is the official companion site
            for the <strong className="text-white">{SITE.channelName}</strong> YouTube channel (
            {SITE.youtubeHandle}) and Instagram account ({SITE.instagramHandle}).
          </p>
          <p>
            Every episode takes one new AI model, open-source repository, or agent workflow and
            tests it against practical real-world tasks — showing what actually works on a free
            tier, what is paywalled, what license traps exist before monetizing, and what primary
            sources back each claim.
          </p>

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-[#050914] p-4">
              <p className="font-semibold text-white">Hands-On First</p>
              <p className="mt-1 text-xs text-slate-400">
                Real tests and clear disclosure whenever a feature was not yet live for direct
                access.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#050914] p-4">
              <p className="font-semibold text-white">Primary Sources</p>
              <p className="mt-1 text-xs text-slate-400">
                Every episode links directly to official docs, system cards, GitHub licenses, and
                research papers.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#050914] p-4">
              <p className="font-semibold text-white">No Face, No Filler</p>
              <p className="mt-1 text-xs text-slate-400">
                Clean, visual explainers with synthetic narration (Kokoro TTS) disclosed on every
                episode.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-3">
            <AppLink
              href={SITE.youtubeSubscribeUrl}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 px-5 text-sm font-bold text-white"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Subscribe on YouTube
            </AppLink>
            <AppLink
              href={SITE.instagramUrl}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-600 bg-slate-900 px-4 text-sm font-semibold text-white"
            >
              <InstagramIcon className="h-4 w-4" />
              Follow {SITE.instagramHandle}
            </AppLink>
          </div>
        </section>

        <SubscribeBanner onNavigate={onNavigate} />
      </div>
    );
  }

  if (page === 'contact') {
    return (
      <div className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
        <header className="space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
            Contact
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Sponsors, Clients &amp; Enquiries
          </h1>
          <p className="text-base leading-relaxed text-slate-300">
            Reach out directly by email for brand sponsorships, technical collaborations, client
            projects, corrections, or episode suggestions.
          </p>
        </header>

        <section className="surface-card space-y-6 rounded-2xl p-6 sm:p-8">
          <div className="rounded-xl border border-cyan-500/30 bg-[#050914] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Primary Email
            </p>
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="mt-2 inline-flex min-h-[44px] items-center gap-2 break-all text-lg font-extrabold text-white hover:text-cyan-200 sm:text-2xl"
            >
              <Mail className="h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
              {SITE.contactEmail}
            </a>
            <p className="mt-2 text-xs text-slate-400">
              Include your company name, timeline, and brief goal so we can reply faster.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-[#050914] p-5">
              <h2 className="text-base font-bold text-white">Sponsorships &amp; Partnerships</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Interested in sponsoring an episode or having an AI tool tested honestly on screen?
                Email with your product link and launch window. All sponsorships are disclosed
                plainly — we never sell guaranteed positive verdicts.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#050914] p-5">
              <h2 className="text-base font-bold text-white">Client Work &amp; Corrections</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Spot an outdated price, license change, or broken link on an episode page? Send the
                episode URL and official source link and we will update it promptly.
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            <strong className="text-slate-300">TODO (Owner):</strong> Add a media kit link or
            booking link here if you publish one later.
          </p>
        </section>

        <SubscribeBanner onNavigate={onNavigate} />
      </div>
    );
  }

  if (page === 'privacy') {
    return (
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
        <header className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
            Legal &middot; Updated {UPDATED_DATE}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Privacy Policy
          </h1>
        </header>

        <div className="surface-card space-y-6 rounded-2xl p-6 text-sm leading-relaxed text-slate-300 sm:p-8 sm:text-base">
          <section>
            <h2 className="text-xl font-bold text-white">1. What We Collect</h2>
            <p className="mt-2">
              {SITE.siteName} is an informational website for the {SITE.channelName} YouTube channel
              and Instagram account. We do not offer user accounts, file uploads, or contact-form
              databases on this site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">2. Email Signup Status</h2>
            <p className="mt-2">
              The email signup section on the homepage is currently a <strong>UI preview only</strong>
              . Submitting an address in that field does <strong>not</strong> send, collect, or store
              your email anywhere. This policy will be updated before any email provider is
              connected.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">3. Embedded Videos &amp; External Links</h2>
            <p className="mt-2">
              Episode pages use click-to-load <code className="text-slate-200">youtube-nocookie.com</code>{' '}
              embeds. Nothing loads from YouTube&rsquo;s video player until you click Play. Thumbnail
              images are loaded from YouTube&rsquo;s image CDN (<code className="text-slate-200">i.ytimg.com</code>).
              External links (YouTube, Instagram, GitHub, official vendor docs) follow their own
              privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">4. Hosting &amp; Basic Logs</h2>
            <p className="mt-2">
              This site is served over HTTPS through Cloudflare. Like any web host, standard request
              metadata (such as IP address, browser type, and requested path) may be processed
              temporarily for security, caching, and uptime protection.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">5. Questions</h2>
            <p className="mt-2">
              Email{' '}
              <a href={`mailto:${SITE.contactEmail}`} className="text-cyan-300 underline hover:text-white">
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
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
        <header className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
            Legal &middot; Updated {UPDATED_DATE}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Terms of Use
          </h1>
        </header>

        <div className="surface-card space-y-6 rounded-2xl p-6 text-sm leading-relaxed text-slate-300 sm:p-8 sm:text-base">
          <section>
            <h2 className="text-xl font-bold text-white">1. Informational Content</h2>
            <p className="mt-2">
              Episode notes, summaries, prompts, and cheat sheets on {SITE.siteName} are provided
              for educational and informational use. You are welcome to copy prompts listed on
              episode pages for your own work.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">2. Third-Party Links &amp; Licenses</h2>
            <p className="mt-2">
              We link to external repositories, official documentation, and vendor pricing pages.
              Software licenses, model weights, API rates, and free-tier quotas change frequently —
              always verify the live LICENSE file, terms, and pricing on the official source before
              installing software or publishing commercial work.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">3. Intellectual Property</h2>
            <p className="mt-2">
              Original site copy, layouts, branding, and episode notes belong to {SITE.channelName}{' '}
              ({SITE.siteName}). All third-party product names, logos, repositories, and trademarks
              belong to their respective owners and are referenced for commentary and review.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">4. No Warranty</h2>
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
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
          Disclosures &middot; Updated {UPDATED_DATE}
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Disclaimer
        </h1>
      </header>

      <div className="surface-card space-y-6 rounded-2xl p-6 text-sm leading-relaxed text-slate-300 sm:p-8 sm:text-base">
        <section>
          <h2 className="text-xl font-bold text-white">Editorial Independence</h2>
          <p className="mt-2">
            Unless explicitly labeled otherwise on an episode page, episodes featured on{' '}
            {SITE.siteName} are independent reviews — not sponsored by, endorsed by, or affiliated
            with Google, OpenAI, Meta, Anthropic, MotionSites, or any third party mentioned.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white">Synthetic Voice &amp; AI Assistance</h2>
          <p className="mt-2">
            Narration across channel videos uses open-source synthetic voice generation (Kokoro TTS)
            paired with original research, testing, and editorial scripts. Individual episode pages
            note the specific disclosure details for that episode.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white">Not Professional Advice</h2>
          <p className="mt-2">
            Episode commentary — including career predictions, open-source license notes, pricing
            comparisons, and privacy tips — is educational opinion only. It is not legal, financial,
            career, or security advice. Verify commercial licenses with qualified counsel and
            check live pricing on official vendor websites before paying.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white">Snapshot Data</h2>
          <p className="mt-2">
            GitHub star counts, free-tier usage limits, holiday trials, and regional pricing reflect
            the date noted on each episode page and may change after publication.
          </p>
        </section>
      </div>
    </div>
  );
}
