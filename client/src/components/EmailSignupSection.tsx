import { useState, type FormEvent } from 'react';
import { Bell, Mail } from 'lucide-react';
import { SITE } from '../data/site';

export function EmailSignupSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // UI-only placeholder: intentionally does NOT transmit, collect, or store any email.
    setSubmitted(true);
  };

  return (
    <section
      id="email-signup"
      aria-labelledby="email-signup-heading"
      className="surface-card relative overflow-hidden rounded-2xl p-6 sm:p-8"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-950/50 px-3 py-1 text-xs font-semibold text-cyan-200">
            <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            Weekly Digest (Coming Soon)
          </div>
          <h2
            id="email-signup-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
          >
            Get every tested prompt &amp; repo in one email.
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
            One short weekly summary of the daily YouTube episodes — no hype, no filler.
          </p>
        </div>

        <div className="lg:col-span-5">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="digest-email" className="sr-only">
              Email address
            </label>
            <div className="relative flex-1">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="digest-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="you@company.com"
                autoComplete="email"
                className="min-h-[48px] w-full rounded-xl border border-slate-700 bg-[#050914] pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400"
              />
            </div>
            <button
              type="submit"
              className="min-h-[48px] shrink-0 rounded-xl bg-slate-800 px-5 text-sm font-bold text-white ring-1 ring-slate-600 transition hover:bg-slate-700"
            >
              Notify Me
            </button>
          </form>

          {submitted && (
            <p className="mt-2.5 rounded-lg border border-cyan-500/30 bg-cyan-950/40 px-3 py-2 text-xs text-cyan-100">
              Preview only: your email was <strong>not</strong> sent or stored. Newsletter signup
              is not active yet.
            </p>
          )}

          <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
            <strong className="font-semibold text-slate-300">TODO (Owner):</strong> Connect a real
            email provider (e.g., Buttondown, ConvertKit, or Beehiiv) before enabling signups. No
            emails are collected or stored on this site. In the meantime, subscribe on{' '}
            <a
              href={SITE.youtubeSubscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 underline hover:text-white"
            >
              YouTube
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
