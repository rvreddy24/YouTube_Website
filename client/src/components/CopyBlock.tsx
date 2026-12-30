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
      // Clipboard API may be unavailable in restricted contexts; fail quietly without error
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-[#050914]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-900/70 px-4 py-2.5">
        <span className="text-sm font-semibold text-slate-100">{title}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/90 px-3 text-xs font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-200"
          aria-label={`Copy ${title}`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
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
      <pre className="overflow-x-auto whitespace-pre-wrap break-words px-4 py-4 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
        {content}
      </pre>
      {note && (
        <p className="border-t border-slate-800/80 bg-slate-900/40 px-4 py-2.5 text-xs text-slate-400">
          {note}
        </p>
      )}
    </div>
  );
}
