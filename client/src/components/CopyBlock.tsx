import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyBlockProps {
  title: string;
  content: string;
  note?: string;
}

export function CopyBlock({ title, content, note }: CopyBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-token-sm">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-subtle px-4 py-2.5">
        <span className="min-w-0 text-sm font-semibold text-ink">{title}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-ink shadow-token-sm transition-colors hover:border-line-strong active:scale-[0.97]"
          aria-label={`Copy ${title}`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words bg-inset px-4 py-4 font-mono text-[13px] leading-relaxed text-ink">
        {content}
      </pre>
      {note && (
        <p className="border-t border-line bg-surface px-4 py-2.5 text-xs leading-relaxed text-ink-muted">
          {note}
        </p>
      )}
    </div>
  );
}
