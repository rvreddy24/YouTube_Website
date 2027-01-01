import type { ReactNode } from 'react';

interface AppLinkProps {
  href: string;
  className?: string;
  onNavigate?: (path: string) => void;
  children: ReactNode;
  ariaLabel?: string;
  onClick?: () => void;
  rel?: string;
}

export function AppLink({
  href,
  className,
  onNavigate,
  children,
  ariaLabel,
  onClick,
  rel,
}: AppLinkProps) {
  const isExternal = /^https?:\/\/|^mailto:/i.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? rel || 'noopener noreferrer' : undefined}
        className={className}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={(e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        ) {
          return;
        }
        if (onNavigate) {
          e.preventDefault();
          onNavigate(href);
        }
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}
