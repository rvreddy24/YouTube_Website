import { Mail } from 'lucide-react';
import { SITE } from '../data/site';
import { AppLink } from '../components/AppLink';
import { InstagramLogo, LinkedInLogo, YouTubeLogo } from '../components/BrandIcons';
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
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">About</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            About {SITE.channelName}
          </h1>
          <p className="prose-measure mt-4 text-lg leading-relaxed text-ink-secondary">
            {SITE.tagline} An independent publication built for working professionals who want
            honest AI tests, clear limits, and zero wasted time.
          </p>
        </header>

        <section className="space-y-5 border-t border-line pt-10 text-[16px] leading-[1.75] text-ink-secondary">
          <p className="prose-measure">
            <strong className="font-semibold text-ink">{SITE.siteName}</strong> is published by{' '}
            <strong className="font-semibold text-ink">{SITE.creatorFullName}</strong> as the
            official home for the <strong className="font-semibold text-ink">{SITE.channelName}</strong>{' '}
            YouTube channel ({SITE.youtubeHandle}) and Instagram account ({SITE.instagramHandle}).
          </p>
          <p className="prose-measure">
            Every episode takes one new AI model, open-source repository, or agent workflow and
            tests it against practical real-world tasks &mdash; showing what works on the free
            tier, what sits behind a paywall, what commercial license traps exist in bundled model
            weights, and which primary sources back each claim.
          </p>
          <p className="prose-measure">
            I also write on LinkedIn as{' '}
            <AppLink
              href={SITE.linkedinUrl}
              className="font-semibold text-accent underline hover:text-accent-hover"
            >
              {SITE.linkedinLabel}
            </AppLink>{' '}
            &mdash; weekly AI Tool of the Week breakdowns.
          </p>

          <dl className="grid grid-cols-1 gap-6 border-y border-line py-8 sm:grid-cols-3">
            <div>
              <dt className="text-sm font-bold text-ink">Hands-on testing</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                Practical tests with transparent disclosure whenever a feature was not yet live for
                direct access.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold text-ink">Primary sources</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                Direct links to official documentation, system cards, GitHub licenses, and research
                papers.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold text-ink">Clear disclosures</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                Faceless visual explainers with synthetic narration (Kokoro TTS) disclosed on every
                episode.
              </dd>
            </div>
          </dl>

          <div className="space-y-3 pt-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
              Connect
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <AppLink
                href={SITE.youtubeSubscribeUrl}
                ariaLabel="Subscribe to Raj Varshith on YouTube"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-ink px-5 text-sm font-semibold text-canvas shadow-token-sm transition-opacity hover:opacity-90"
              >
                <YouTubeLogo className="h-4 w-[22px]" />
                <span>YouTube</span>
              </AppLink>
              <AppLink
                href={SITE.instagramUrl}
                ariaLabel="Follow @rajvarshith.ai on Instagram"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-semibold text-ink shadow-token-sm transition-colors hover:border-line-strong"
              >
                <InstagramLogo className="h-4 w-4" />
                <span>Instagram</span>
              </AppLink>
              <AppLink
                href={SITE.linkedinUrl}
                ariaLabel="Connect with Aarav M. Reddy on LinkedIn"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-semibold text-ink shadow-token-sm transition-colors hover:border-line-strong"
              >
                <LinkedInLogo className="h-4 w-4" />
                <span>LinkedIn</span>
              </AppLink>
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="link-underline inline-flex min-h-[46px] items-center gap-1.5 px-2 text-sm font-medium text-accent hover:text-accent-hover"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{SITE.contactEmail}</span>
              </a>
            </div>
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
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Contact</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Sponsors, clients &amp; enquiries
          </h1>
          <p className="prose-measure mt-4 text-base leading-relaxed text-ink-secondary">
            Reach out directly by email for brand sponsorships, technical collaborations, client
            work, corrections, or episode suggestions.
          </p>
        </header>

        <section className="space-y-8 border-t border-line pt-10">
          <div className="rounded-xl border border-line bg-surface p-6 shadow-token-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Primary Email
            </p>
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="mt-2 inline-flex min-h-[44px] items-center gap-2.5 break-all text-xl font-bold text-accent transition-colors hover:text-accent-hover sm:text-2xl"
            >
              <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
              {SITE.contactEmail}
            </a>
            <p className="mt-2 text-sm text-ink-muted">
              Include your company name, timeline, and brief goal for a faster reply.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <h2 className="text-base font-bold text-ink">Sponsorships &amp; partnerships</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Interested in sponsoring an episode or having an AI tool tested honestly on screen?
                Email with your product link and launch window. All sponsorships are disclosed
                plainly &mdash; positive verdicts are never for sale.
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold text-ink">Corrections &amp; broken links</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Spot an outdated price, license change, or broken link on an episode page? Send the
                episode URL and official source link and it will be updated promptly.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <AppLink
              href={SITE.youtubeUrl}
              ariaLabel="YouTube channel @rv_reddy"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink shadow-token-sm hover:border-line-strong"
            >
              <YouTubeLogo className="h-3.5 w-5" />
              <span>YouTube ({SITE.youtubeHandle})</span>
            </AppLink>
            <AppLink
              href={SITE.instagramUrl}
              ariaLabel="Instagram @rajvarshith.ai"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink shadow-token-sm hover:border-line-strong"
            >
              <InstagramLogo className="h-4 w-4" />
              <span>Instagram ({SITE.instagramHandle})</span>
            </AppLink>
            <AppLink
              href={SITE.linkedinUrl}
              ariaLabel="LinkedIn Aarav M. Reddy"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink shadow-token-sm hover:border-line-strong"
            >
              <LinkedInLogo className="h-4 w-4" />
              <span>LinkedIn ({SITE.linkedinLabel})</span>
            </AppLink>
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
          <p className="text-xs font-medium text-ink-muted">Legal &middot; Updated {UPDATED_DATE}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Privacy policy
          </h1>
          <p className="prose-measure mt-3 text-sm leading-relaxed text-ink-muted">
            This policy explains how {SITE.siteName} handles information, third-party embeds,
            cookies, and advertising disclosures.
          </p>
        </header>

        <div className="space-y-8 border-t border-line pt-10 text-[15px] leading-[1.75] text-ink-secondary">
          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">1. Information we collect</h2>
            <p className="mt-2">
              {SITE.siteName} is an informational publication for the {SITE.channelName} YouTube
              channel and Instagram account. We do not offer user accounts, file uploads, comment
              systems, or contact-form databases on this site.
            </p>
          </section>

          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">2. Email newsletter</h2>
            <p className="mt-2">
              We do not currently offer an email signup form and do not collect or store email
              addresses on this site. This policy will be updated before any newsletter provider is
              connected.
            </p>
          </section>

          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">
              3. Google AdSense &amp; third-party advertising cookies
            </h2>
            <p className="mt-2">
              Third-party vendors, including Google, may use cookies to serve ads based on a
              visitor&rsquo;s prior visits to {SITE.siteName} or other websites. Google&rsquo;s use
              of advertising cookies enables it and its partners to serve ads to visitors based on
              their visit to this site and/or other sites on the Internet.
            </p>
            <p className="mt-3">
              Visitors may opt out of personalized advertising at any time by visiting{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline hover:text-accent-hover"
              >
                Google Ads Settings
              </a>
              . You can also opt out of third-party vendors&rsquo; use of cookies for personalized
              advertising by visiting{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline hover:text-accent-hover"
              >
                YourAdChoices (aboutads.info)
              </a>
              .
            </p>
          </section>

          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">4. Analytics &amp; local preferences</h2>
            <p className="mt-2">
              This site stores only one optional preference in your browser&rsquo;s{' '}
              <code className="font-mono text-[13px] text-ink">localStorage</code>: your light or
              dark theme choice (<code className="font-mono text-[13px] text-ink">rv_theme</code>).
              No third-party behavioral analytics script is currently active on this site; this
              policy will be updated if analytics are added in the future.
            </p>
          </section>

          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">5. Embedded videos &amp; external links</h2>
            <p className="mt-2">
              Episode pages use click-to-load{' '}
              <code className="font-mono text-[13px] text-ink">youtube-nocookie.com</code> embeds.
              Nothing loads from YouTube&rsquo;s video player until you press Play. Thumbnail images
              load from YouTube&rsquo;s image CDN (
              <code className="font-mono text-[13px] text-ink">i.ytimg.com</code>). External links
              (YouTube, Instagram, GitHub, and official vendor documentation) operate under their
              own privacy policies.
            </p>
          </section>

          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">6. Hosting &amp; server logs</h2>
            <p className="mt-2">
              {SITE.siteName} is served over HTTPS through Cloudflare. Standard request metadata
              (such as IP address, browser type, and requested path) may be processed temporarily
              for security, DDoS protection, caching, and uptime monitoring.
            </p>
          </section>

          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">7. Contact</h2>
            <p className="mt-2">
              For privacy questions or requests, email{' '}
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="font-medium text-accent underline hover:text-accent-hover"
              >
                {SITE.contactEmail}
              </a>
              .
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
          <p className="text-xs font-medium text-ink-muted">Legal &middot; Updated {UPDATED_DATE}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Terms of use
          </h1>
        </header>

        <div className="space-y-8 border-t border-line pt-10 text-[15px] leading-[1.75] text-ink-secondary">
          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">1. Informational content</h2>
            <p className="mt-2">
              Episode notes, summaries, prompts, and cheat sheets on {SITE.siteName} are provided
              for educational and informational use. You are welcome to copy prompts listed on
              episode pages for your own work.
            </p>
          </section>

          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">2. Third-party links &amp; licenses</h2>
            <p className="mt-2">
              We link to external repositories, official documentation, and vendor pricing pages.
              Software licenses, model weights, API rates, and free-tier quotas change frequently
              &mdash; verify live LICENSE files, terms, and pricing on the official source before
              installing software or publishing commercial work.
            </p>
          </section>

          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">3. Intellectual property</h2>
            <p className="mt-2">
              Original site copy, layouts, branding, and episode notes belong to {SITE.channelName}{' '}
              ({SITE.siteName}). Third-party product names, logos, repositories, and trademarks
              belong to their respective owners and are referenced for commentary and review.
            </p>
          </section>

          <section className="prose-measure">
            <h2 className="text-lg font-bold text-ink">4. No warranty</h2>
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
        <p className="text-xs font-medium text-ink-muted">
          Disclosures &middot; Updated {UPDATED_DATE}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          Disclaimer
        </h1>
      </header>

      <div className="space-y-8 border-t border-line pt-10 text-[15px] leading-[1.75] text-ink-secondary">
        <section className="prose-measure">
          <h2 className="text-lg font-bold text-ink">Editorial independence</h2>
          <p className="mt-2">
            Unless explicitly labeled otherwise on an episode page, episodes featured on{' '}
            {SITE.siteName} are independent reviews &mdash; not sponsored by, endorsed by, or
            affiliated with Google, OpenAI, Meta, Anthropic, MotionSites, or any third party
            mentioned.
          </p>
        </section>

        <section className="prose-measure">
          <h2 className="text-lg font-bold text-ink">Synthetic voice &amp; AI assistance</h2>
          <p className="mt-2">
            Narration across channel videos uses open-source synthetic voice generation (Kokoro TTS)
            paired with original research, testing, and editorial scripts. Individual episode pages
            note the specific disclosure details for that episode.
          </p>
        </section>

        <section className="prose-measure">
          <h2 className="text-lg font-bold text-ink">Not professional advice</h2>
          <p className="mt-2">
            Episode commentary &mdash; including career predictions, open-source license notes,
            pricing comparisons, and privacy tips &mdash; is educational opinion only. It is not
            legal, financial, career, or security advice. Verify commercial licenses with qualified
            counsel and check live pricing on official vendor websites before paying.
          </p>
        </section>

        <section className="prose-measure">
          <h2 className="text-lg font-bold text-ink">Snapshot data</h2>
          <p className="mt-2">
            GitHub star counts, free-tier usage limits, holiday trials, and regional pricing reflect
            the date noted on each episode page and may change after publication.
          </p>
        </section>
      </div>
    </div>
  );
}
