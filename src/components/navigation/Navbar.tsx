import { type MouseEvent, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AegisMark } from '@/components/visual/AegisMark';
import { ThemeToggle } from '@/components/navigation/ThemeToggle';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { PRIMARY_NAV_LINKS } from '@/data/navigation';
import { useScrollTo } from '@/hooks/useScrollTo';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('');
  const scrollTo = useScrollTo();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== '/') {
      return;
    }

    const sectionIds = PRIMARY_NAV_LINKS.map((l) => l.hash.replace(/^#/, ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    const onScrollTop = () => {
      if (window.scrollY < 260) {
        setActiveHash('');
      }
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, [location.pathname]);

  const handleSectionNav = (e: MouseEvent, hash: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname === '/') {
      scrollTo(hash, hash === '#top' ? 0 : -56);
    } else {
      navigate(hash === '#top' ? '/' : `/${hash}`);
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md btn-mono-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:outline-none focus:ring-2 focus:ring-accent"
      >
        Skip to main content
      </a>
      <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-border/65 bg-base/75 backdrop-blur-xl">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-full max-w-6xl items-center justify-between px-6"
        >
          <div className="flex items-center lg:flex-1">
            <Link
              to="/"
              onClick={(e) => handleSectionNav(e, '#top')}
              aria-label="AEGIS Terminal — back to top"
              className="flex items-center gap-2.5 rounded text-primary outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              <AegisMark className="h-5 w-5" />
              <span className="text-sm font-semibold tracking-[0.16em]">AEGIS</span>
            </Link>
          </div>

          <div className="hidden items-center justify-center gap-1.5 lg:flex">
            {PRIMARY_NAV_LINKS.map((link) => {
              const isActive = location.pathname === '/' && activeHash === link.hash;
              return (
                <Link
                  key={link.hash}
                  to={`/${link.hash}`}
                  onClick={(e) => handleSectionNav(e, link.hash)}
                  className={cn(
                    'rounded-md px-3 py-1.5 text-sm transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-accent',
                    isActive
                      ? 'bg-primary/[0.08] font-medium text-primary'
                      : 'text-secondary hover:bg-primary/[0.045] hover:text-primary'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/docs"
              className={cn(
                'rounded-md px-3 py-1.5 text-sm transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-accent',
                location.pathname.startsWith('/docs')
                  ? 'bg-primary/[0.08] font-medium text-primary'
                  : 'text-secondary hover:bg-primary/[0.045] hover:text-primary'
              )}
            >
              Docs
            </Link>
          </div>

          <div className="flex items-center justify-end gap-2.5 lg:flex-1">
            <ThemeToggle />
            <Link
              to="/#download"
              onClick={(e) => handleSectionNav(e, '#download')}
              className="hidden sm:inline-flex items-center rounded-md btn-mono-primary px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
            >
              Download
            </Link>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-secondary transition-colors duration-150 hover:text-primary lg:hidden outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSectionNavigate={handleSectionNav}
      />
    </>
  );
}