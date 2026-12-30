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
    <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#0b1220]">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-4 py-2.5">
        <span className="min-w-0 text-sm font-medium text-slate-200">{title}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060a14] px-3 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
          aria-label={`Copy ${title}`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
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
      <pre className="overflow-x-auto whitespace-pre-wrap break-words px-4 py-4 font-mono text-[13px] leading-relaxed text-slate-200">
        {content}
      </pre>
      {note && (
        <p className="border-t border-slate-800 px-4 py-2.5 text-xs leading-relaxed text-slate-400">
          {note}
        </p>
      )}
    </div>
  );
}
