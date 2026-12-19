import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

interface CodeBlockProps {
  code: string;
  title?: string;
  className?: string;
}

export function CodeBlock({ code, title, className = '' }: CodeBlockProps) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`overflow-hidden rounded-xl border border-mc-border bg-mc-surface ${className}`}
    >
      <div className="flex items-center justify-between gap-4 border-b border-mc-border bg-mc-surface-muted/70 px-4 py-2.5">
        <span className="font-mono text-xs text-mc-muted truncate">{title ?? 'Terminal'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-mc-muted transition-colors hover:bg-mc-surface hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-mc-primary" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span aria-live="polite">{copied ? t.controls.copied : t.controls.copy}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-mc-text sm:text-[13px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
