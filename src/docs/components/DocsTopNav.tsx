import { Link } from 'react-router-dom';
import { Download, Menu, Search } from 'lucide-react';
import { AegisMark } from '@/components/visual/AegisMark';
import { ThemeToggle } from '@/components/navigation/ThemeToggle';

interface DocsTopNavProps {
  onOpenMenu: () => void;
  onOpenSearch: () => void;
}

export function DocsTopNav({ onOpenMenu, onOpenSearch }: DocsTopNavProps) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md btn-mono-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:outline-none focus:ring-2 focus:ring-accent"
      >
        Skip to main content
      </a>
      <header className="fixed top-0 left-0 right-0 z-40 h-14 border-b border-border bg-base/90 backdrop-blur-md">
      <nav aria-label="Documentation" className="h-full max-w-[1800px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open documentation navigation"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted hover:text-primary transition-colors lg:hidden outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>

          <Link to="/" className="flex items-center gap-2.5 text-primary rounded outline-none focus-visible:ring-1 focus-visible:ring-accent">
            <AegisMark className="h-5 w-5" />
            <span className="text-sm font-medium tracking-[0.16em]">AEGIS</span>
          </Link>
          <span className="hidden sm:inline text-xs text-muted border-l border-border pl-5">Documentation</span>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search documentation"
            className="flex items-center gap-2.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-muted hover:border-muted hover:text-primary transition-colors outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Search docs…</span>
            <kbd className="hidden sm:inline-flex items-center rounded border border-border bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-secondary">
              Ctrl K
            </kbd>
          </button>

          <Link
            to="/"
            className="hidden sm:inline text-sm text-muted hover:text-primary transition-colors duration-150 rounded outline-none focus-visible:ring-1 focus-visible:ring-accent px-1"
          >
            Main Site
          </Link>

          <Link
            to="/#download"
            className="flex items-center gap-2 rounded-md btn-mono-primary px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Download</span>
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
    </>
  );
}
