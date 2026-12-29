import { type MouseEvent, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { PRIMARY_NAV_LINKS } from '@/data/navigation';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onSectionNavigate: (e: MouseEvent, hash: string) => void;
}

export function MobileMenu({ open, onClose, onSectionNavigate }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    panelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          ref={panelRef}
          className="fixed inset-0 z-40 bg-base px-6 pt-20 pb-10 lg:hidden overflow-y-auto"
          initial={reducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {PRIMARY_NAV_LINKS.map((link) => (
              <Link
                key={link.hash}
                to={`/${link.hash}`}
                onClick={(e) => onSectionNavigate(e, link.hash)}
                className="py-4 text-xl text-secondary hover:text-primary border-b border-border/60 transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-accent rounded"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/docs"
              onClick={onClose}
              className="py-4 text-xl text-secondary hover:text-primary border-b border-border/60 transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-accent rounded"
            >
              Docs
            </Link>
            <Link
              to="/#download"
              onClick={(e) => onSectionNavigate(e, '#download')}
              className="py-4 text-xl text-primary hover:text-accent border-b border-border/60 transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-accent rounded"
            >
              Download
            </Link>
          </nav>
        </m.div>
      )}
    </AnimatePresence>
  );
}
