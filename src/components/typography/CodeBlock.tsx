import { type HTMLAttributes, type ReactNode, useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

type CodeBlockProps = HTMLAttributes<HTMLPreElement> & {
  children?: ReactNode;
  'data-language'?: string;
};

export function CodeBlock({ children, className, ...props }: CodeBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [detectedLang, setDetectedLang] = useState<string>('text');

  const propLang = props['data-language'];

  useEffect(() => {
    if (propLang) return;
    const code = ref.current?.querySelector('code[data-language], pre[data-language], code[class*="language-"]');
    if (!code) return;
    const attrLang = code.getAttribute('data-language');
    if (attrLang) {
      setDetectedLang(attrLang);
      return;
    }
    const match = code.className.match(/language-([\w-]+)/);
    if (match?.[1]) setDetectedLang(match[1]);
  }, [propLang]);

  const lang = propLang || detectedLang;

  const copy = async () => {
    const text = ref.current?.querySelector('pre')?.textContent ?? '';
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable in this context */
    }
  };

  return (
    <div ref={ref} className="my-6 overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border bg-elevated/70 px-4 py-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{lang}</span>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy code to clipboard"
          className="flex items-center gap-1.5 rounded font-mono text-[10px] text-muted hover:text-primary transition-colors duration-200 outline-none focus-visible:ring-1 focus-visible:ring-primary"
        >
          {copied ? <Check className="h-3 w-3 text-primary" /> : <Copy className="h-3 w-3" />}
          {copied ? 'copied' : 'copy'}
        </button>
      </div>
      <div className="overflow-x-auto p-4 text-primary">
        <pre
          {...props}
          className={cn('m-0 bg-transparent p-0 font-mono text-[13px] leading-6', className)}
        >
          {children}
        </pre>
      </div>
    </div>
  );
}
