import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useActiveAnchor } from '@/docs/hooks/useActiveAnchor';
import { cn } from '@/lib/utils';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents({ contentKey }: { contentKey: string }) {
  const location = useLocation();
  const [headings, setHeadings] = useState<TocItem[]>([]);

  useEffect(() => {
    const collectHeadings = () => {
      const nodes = Array.from(document.querySelectorAll('article h2, article h3'));
      const next: TocItem[] = nodes
        .filter((el) => Boolean(el.id))
        .map((h) => ({
          id: h.id,
          text: h.textContent?.replace(/#$/, '').trim() || '',
          level: h.tagName === 'H2' ? 2 : 3,
        }));
      setHeadings((prev) => {
        if (
          prev.length === next.length &&
          prev.every(
            (item, idx) =>
              item.id === next[idx].id &&
              item.text === next[idx].text &&
              item.level === next[idx].level
          )
        ) {
          return prev;
        }
        return next;
      });
    };

    const rafId = window.requestAnimationFrame(collectHeadings);

    const article = document.querySelector('article');
    const observer = article
      ? new MutationObserver(() => {
          collectHeadings();
        })
      : null;

    if (article && observer) {
      observer.observe(article, { childList: true, subtree: true });
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [location.pathname, contentKey]);

  const activeId = useActiveAnchor(headings.map((h) => h.id));

  if (headings.length === 0) return null;

  return (
    <aside
      aria-label="On this page"
      className="hidden xl:block fixed top-14 right-0 w-64 h-[calc(100vh-3.5rem)] overflow-y-auto py-12 px-6"
    >
      <h4 className="text-xs font-mono uppercase tracking-widest text-muted mb-4">On this page</h4>
      <nav aria-label="On this page" className="flex flex-col gap-2 border-l border-border">
        {headings.map((h) => (
          <a
            key={h.id}
            href={`#${h.id}`}
            className={cn(
              'text-xs transition-colors duration-200 py-1 border-l-2 -ml-[1px]',
              h.level === 3 && 'pl-6',
              h.level === 2 && 'pl-3',
              activeId === h.id
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-secondary hover:border-border'
            )}
          >
            {h.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}
