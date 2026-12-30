import { useId } from 'react';

interface BrandIconProps {
  className?: string;
  label?: string;
}

/**
 * Official YouTube play-button icon (#FF0000 rounded plate + white triangle).
 * Bundled locally as inline SVG — preserves official brand colors in both light & dark themes.
 */
export function YouTubeLogo({ className = 'h-[18px] w-[18px]', label }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 28 20"
      className={`shrink-0 ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path
        fill="#FF0000"
        d="M27.41 3.12A3.51 3.51 0 0 0 24.94.64C22.76.06 14 .06 14 .06S5.24.06 3.06.64A3.51 3.51 0 0 0 .59 3.12C0 5.31 0 9.88 0 9.88s0 4.57.59 6.76a3.51 3.51 0 0 0 2.47 2.48c2.18.58 10.94.58 10.94.58s8.76 0 10.94-.58a3.51 3.51 0 0 0 2.47-2.48c.59-2.19.59-6.76.59-6.76s0-4.57-.59-6.76Z"
      />
      <path fill="#FFFFFF" d="M11.14 14.08V5.68l7.32 4.2-7.32 4.2Z" />
    </svg>
  );
}

/**
 * Official Instagram gradient glyph.
 * Uses a unique gradient ID per instance so multiple icons on the same page never clash.
 */
export function InstagramLogo({ className = 'h-4 w-4', label }: BrandIconProps) {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${gradId})`} />
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.9"
      />
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
      <circle cx="16.4" cy="7.6" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Official GitHub Invertocat mark (uses #181717 on light / #FFFFFF on dark per brand guidelines).
 */
export function GitHubLogo({ className = 'h-4 w-4', label }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 fill-[#181717] dark:fill-white ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/**
 * Official LinkedIn "in" mark (#0A66C2 rounded square + white glyphs).
 * Bundled locally as inline SVG — preserves official brand color in both light & dark themes.
 */
export function LinkedInLogo({ className = 'h-4 w-4', label }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path
        fill="#0A66C2"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z"
      />
      <path
        fill="#FFFFFF"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.782 13.019H3.555V9h3.564v11.452Z"
      />
    </svg>
  );
}

/**
 * Picks the official brand logo when linking to YouTube, Instagram, GitHub, or LinkedIn.
 */
export function PlatformIconForUrl({
  url,
  className = 'h-4 w-4',
}: {
  url: string;
  className?: string;
}) {
  const lower = url.toLowerCase();
  if (lower.includes('github.com') || lower.includes('github.io')) {
    return <GitHubLogo className={className} />;
  }
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
    return <YouTubeLogo className="h-3.5 w-5" />;
  }
  if (lower.includes('instagram.com')) {
    return <InstagramLogo className={className} />;
  }
  if (lower.includes('linkedin.com')) {
    return <LinkedInLogo className={className} />;
  }
  return null;
}
