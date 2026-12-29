import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Hash, Search, X } from 'lucide-react';
import { docsNavigation } from '@/docs/config/navigation';
import { cn } from '@/lib/utils';

interface SearchEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  to: string;
  isAnchor?: boolean;
  searchText: string;
}

const SEARCH_ENTRIES: SearchEntry[] = docsNavigation.flatMap((section) =>
  section.items.flatMap((item) => {
    const pageEntry: SearchEntry = {
      id: item.slug,
      title: item.title,
      category: section.title,
      description: item.description,
      to: `/docs/${item.slug}`,
      searchText: `${item.title} ${section.title} ${item.description} ${item.keywords.join(' ')}`.toLowerCase(),
    };
    const anchorEntries: SearchEntry[] = (item.anchors ?? []).map((anchor) => ({
      id: `${item.slug}#${anchor.id}`,
      title: anchor.title,
      category: `${section.title} / ${item.title}`,
      description: `Jump to section in ${item.title}`,
      to: `/docs/${item.slug}#${anchor.id}`,
      isAnchor: true,
      searchText: `${anchor.title} ${item.title} ${section.title} ${item.keywords.join(' ')}`.toLowerCase(),
    }));
    return [pageEntry, ...anchorEntries];
  })
);

export function DocsSearch({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_ENTRIES.filter((entry) => !entry.isAnchor);
    return SEARCH_ENTRIES.filter((entry) => entry.searchText.includes(q));
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
        return;
      }

      if (e.key === '/' && !open) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || target?.isContentEditable) return;
        e.preventDefault();
        onOpenChange(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => {
      document.body.style.overflow = prevOverflow;
      window.cancelAnimationFrame(raf);
    };
  }, [open]);

  if (!open) return null;

  const safeIndex = results.length > 0 ? Math.min(activeIndex, results.length - 1) : 0;

  const close = () => {
    setQuery('');
    setActiveIndex(0);
    onOpenChange(false);
  };

  const selectEntry = (entry: SearchEntry) => {
    close();
    navigate(entry.to);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (results.length > 0 ? (i + 1) % results.length : 0));
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (results.length > 0 ? (i - 1 + results.length) % results.length : 0));
      return;
    }
    if (e.key === 'Enter' && results[safeIndex]) {
      e.preventDefault();
      selectEntry(results[safeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation"
    >
      <div
        className="fixed inset-0 bg-black/35 backdrop-blur-[3px]"
        onClick={close}
        aria-hidden="true"
      />

      <div
        className="relative z-10 w-full max-w-[540px] overflow-hidden rounded-[14px] backdrop-blur-2xl"
        style={{
          backgroundColor: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
          boxShadow: 'var(--glass-shadow)',
        }}
      >
        {/* Flush Glass Command Bar */}
        <div
          className="flex h-12 items-center gap-3 px-4"
          style={{ borderBottom: '1px solid var(--hairline)' }}
        >
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search guides, 16 LSPs, WebGL2 terminal, shortcuts..."
            aria-label="Search documentation"
            className="w-full bg-transparent text-sm text-primary placeholder:text-muted outline-none"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="rounded-md p-1 text-muted transition-colors hover:bg-primary/[0.06] hover:text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Results (Clean ending — no footer legend) */}
        <div className="max-h-[388px] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-12 text-center font-mono text-xs text-muted">
              No documentation matches &ldquo;{query}&rdquo;
            </div>
          ) : (
            <ul className="space-y-0.5">
              {results.map((entry, idx) => {
                const active = idx === safeIndex;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => selectEntry(entry)}
                      className={cn(
                        'w-full flex items-center justify-between gap-3 rounded-[8px] px-3 py-2 text-left transition-colors duration-75',
                        active
                          ? 'bg-primary/[0.09] text-primary'
                          : 'text-secondary hover:bg-primary/[0.045]'
                      )}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="mt-0.5 shrink-0 text-muted">
                          {entry.isAnchor ? (
                            <Hash className="h-3.5 w-3.5 text-primary/80" aria-hidden="true" />
                          ) : (
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="truncate text-[13px] font-medium text-primary">
                              {entry.title}
                            </span>
                            <span className="truncate font-mono text-[10.5px] text-muted">
                              {entry.category}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-muted">
                            {entry.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}