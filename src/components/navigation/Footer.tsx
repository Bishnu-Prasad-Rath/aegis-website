import { type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AegisMark } from '@/components/visual/AegisMark';
import { REPO_URLS } from '@/data/release';
import { useScrollTo } from '@/hooks/useScrollTo';

interface FooterLink {
  label: string;
  to?: string;
  href?: string;
  hash?: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Product',
    links: [
      { label: 'Architecture', to: '/#architecture', hash: '#architecture' },
      { label: 'Git & Diff', to: '/#git', hash: '#git' },
      { label: 'Observatory', to: '/#observatory', hash: '#observatory' },
      { label: '3D Studio', to: '/#studio-3d', hash: '#studio-3d' },
      { label: 'Capabilities', to: '/#capabilities', hash: '#capabilities' },
      { label: 'Download', to: '/#download', hash: '#download' },
    ],
  },
  {
    title: 'Documentation',
    links: [
      { label: 'Introduction', to: '/docs/introduction' },
      { label: 'Installation', to: '/docs/installation' },
      { label: 'Spaces & Terminals', to: '/docs/spaces' },
      { label: '3D Model Studio', to: '/docs/studio-3d' },
      { label: 'Keyboard Shortcuts', to: '/docs/keyboard-shortcuts' },
      { label: 'Troubleshooting', to: '/docs/troubleshooting' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: '© 2026 Bishnu Prasad Rath', href: REPO_URLS.author },
      { label: 'Release Notes', href: REPO_URLS.releases },
      { label: 'Releases Repo', href: REPO_URLS.repo },
      { label: 'Report an Issue', href: REPO_URLS.issues },
      { label: 'Security', to: '/docs/troubleshooting#security-and-diagnostics' },
    ],
  },
];

export function Footer() {
  const location = useLocation();
  const scrollTo = useScrollTo();

  const handleHashClick = (e: MouseEvent, hash?: string) => {
    if (!hash || location.pathname !== '/') return;
    e.preventDefault();
    scrollTo(hash, hash === '#top' ? 0 : -56);
  };

  return (
    <footer className="border-t border-border/65 bg-base">
      <div className="mx-auto max-w-6xl px-6">
        <div className="py-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="flex flex-col gap-4 md:col-span-4">
              <Link
                to="/"
                onClick={(e) => handleHashClick(e, '#top')}
                className="flex w-fit items-center gap-2.5 rounded text-primary outline-none focus-visible:ring-1 focus-visible:ring-accent"
              >
                <AegisMark className="h-5 w-5" />
                <span className="text-sm font-semibold tracking-[0.16em]">AEGIS</span>
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                Native Rust + Tauri v2 developer workspace engineered for low
                overhead.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <h4 className="mb-4 font-mono text-xs text-primary">
                    {col.title}
                  </h4>
                  <ul className="flex flex-col gap-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        {link.to ? (
                          <Link
                            to={link.to}
                            onClick={(e) => handleHashClick(e, link.hash)}
                            className="rounded text-sm text-secondary transition-colors duration-150 hover:text-primary outline-none focus-visible:ring-1 focus-visible:ring-accent"
                          >
                            {link.label}
                          </Link>
                        ) : (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded text-sm text-secondary transition-colors duration-150 hover:text-primary outline-none focus-visible:ring-1 focus-visible:ring-accent"
                          >
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
            <span className="font-mono text-xs text-muted">
              © 2026 Bishnu Prasad Rath · AEGIS Terminal
            </span>
            <div className="flex gap-6 font-mono text-xs text-muted">
              <Link
                to="/docs/introduction"
                className="transition-colors hover:text-primary"
              >
                Documentation
              </Link>
              <a
                href={REPO_URLS.releases}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-primary"
              >
                Releases
              </a>
              <Link
                to="/docs/troubleshooting#security-and-diagnostics"
                className="transition-colors hover:text-primary"
              >
                Security
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
