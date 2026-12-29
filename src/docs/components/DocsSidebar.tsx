import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronRight, X } from 'lucide-react';
import { docsNavigation } from '@/docs/config/navigation';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

export function DocsSidebar() {
  const location = useLocation();
  const currentSlug = extractSlug(location.pathname);

  return (
    <aside
      aria-label="Documentation sidebar"
      className="fixed top-14 left-0 w-64 h-[calc(100vh-3.5rem)] border-r border-border bg-surface overflow-y-auto px-6 py-8 hidden lg:block"
    >
      <SidebarNavContent currentSlug={currentSlug} />
    </aside>
  );
}

export function MobileDocsDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const currentSlug = extractSlug(location.pathname);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Documentation menu">
          <m.div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <m.aside
            className="fixed top-0 left-0 bottom-0 w-72 max-w-[85vw] border-r border-border bg-surface overflow-y-auto px-6 py-6 shadow-xl"
            initial={reducedMotion ? false : { x: '-100%' }}
            animate={{ x: 0 }}
            exit={reducedMotion ? undefined : { x: '-100%' }}
            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
          >
            <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                Documentation
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close documentation menu"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted hover:text-primary transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <SidebarNavContent currentSlug={currentSlug} onItemClick={onClose} />
          </m.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function extractSlug(pathname: string): string {
  const cleaned = pathname.replace(/^\/docs\/?/, '').replace(/\/$/, '');
  return cleaned || 'introduction';
}

function SidebarNavContent({
  currentSlug,
  onItemClick,
}: {
  currentSlug: string;
  onItemClick?: () => void;
}) {
  return (
    <nav aria-label="Documentation navigation">
      {docsNavigation.map((section) => (
        <SidebarSection
          key={section.title}
          section={section}
          currentSlug={currentSlug}
          onItemClick={onItemClick}
        />
      ))}
    </nav>
  );
}

function SidebarSection({
  section,
  currentSlug,
  onItemClick,
}: {
  section: (typeof docsNavigation)[0];
  currentSlug: string;
  onItemClick?: () => void;
}) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="mb-6">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between mb-3 text-xs font-medium uppercase tracking-widest text-muted hover:text-primary transition-colors duration-200"
      >
        {section.title}
        <ChevronRight
          className={cn('h-3 w-3 transition-transform duration-200', expanded ? 'rotate-90' : 'rotate-0')}
        />
      </button>
      {expanded && (
        <ul className="flex flex-col gap-1">
          {section.items.map((item) => (
            <li key={item.slug}>
              <Link
                to={`/docs/${item.slug}`}
                onClick={onItemClick}
                className={cn(
                  'block rounded-[7px] px-3 py-2 text-[13.5px] leading-snug transition-colors duration-150',
                  currentSlug === item.slug
                    ? 'bg-primary/[0.09] text-primary font-medium'
                    : 'text-secondary hover:bg-primary/[0.045] hover:text-primary'
                )}
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
