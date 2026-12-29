import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { REPO_URLS } from '@/data/release';
import { DocsLayout } from '@/docs/components/DocsLayout';
import { mdxComponents } from '@/docs/components/MDXComponents';
import { docsNavigation } from '@/docs/config/navigation';
import {
  getCachedDoc,
  hasDocSlug,
  preloadDoc,
  type DocsModule,
} from '@/docs/docCache';
import { buildDocsSeo } from '@/lib/seo';
import { NotFound } from './NotFound';

interface LoadedDocState {
  slug: string;
  mod: DocsModule | null;
  error: boolean;
}

const FLAT = docsNavigation.flatMap((section) => section.items);

export function Docs() {
  const { slug = 'introduction' } = useParams<{ slug: string }>();
  const location = useLocation();
  const [loaded, setLoaded] = useState<LoadedDocState | null>(null);

  const cachedMod = getCachedDoc(slug);
  const resolvedStateMatches = loaded?.slug === slug;

  useEffect(() => {
    if (getCachedDoc(slug)) return;
    let cancelled = false;

    if (!hasDocSlug(slug)) {
      Promise.resolve().then(() => {
        if (!cancelled) {
          setLoaded({ slug, mod: null, error: true });
        }
      });
      return () => {
        cancelled = true;
      };
    }

    preloadDoc(slug).then((mod) => {
      if (cancelled) return;
      setLoaded({
        slug,
        mod,
        error: !mod,
      });
    });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const activeMod = cachedMod ?? (resolvedStateMatches ? loaded.mod : null);
  const error =
    !activeMod &&
    ((resolvedStateMatches && loaded.error) || !hasDocSlug(slug));
  const loading = !activeMod && !error;

  const navItem = FLAT.find((item) => item.slug === slug);
  const category =
    docsNavigation.find((s) => s.items.some((i) => i.slug === slug))?.title ??
    'Documentation';
  const meta = activeMod?.meta ?? null;
  const seoTitle = meta?.title ?? navItem?.title ?? 'Documentation';
  const seoDescription =
    meta?.description ??
    navItem?.description ??
    'AEGIS Terminal official documentation and technical manual.';
  const isDocsRoot =
    location.pathname === '/docs' || location.pathname === '/docs/';

  useEffect(() => {
    if (loading || error) return;

    if (location.hash) {
      const targetId = location.hash.replace(/^#/, '');
      const raf = window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      });
      return () => window.cancelAnimationFrame(raf);
    }

    window.scrollTo(0, 0);
  }, [loading, error, slug, location.hash]);

  if (loading) {
    return (
      <>
        <SeoHead
          {...buildDocsSeo({
            slug,
            title: seoTitle,
            description: seoDescription,
            categoryTitle: category,
            isDocsRoot,
          })}
        />
        <DocsLayout contentKey={`loading-${slug}`}>
          <div className="animate-pulse space-y-4" aria-hidden="true">
            <div className="h-10 w-1/2 rounded bg-elevated" />
            <div className="h-4 w-full rounded bg-elevated" />
            <div className="h-4 w-3/4 rounded bg-elevated" />
          </div>
        </DocsLayout>
      </>
    );
  }

  if (error || !activeMod) return <NotFound />;

  const MDXContent = activeMod.default;
  const index = FLAT.findIndex((item) => item.slug === slug);
  const prev = index > 0 ? FLAT[index - 1] : null;
  const next = index >= 0 && index < FLAT.length - 1 ? FLAT[index + 1] : null;

  return (
    <>
      <SeoHead
        {...buildDocsSeo({
          slug,
          title: seoTitle,
          description: seoDescription,
          categoryTitle: category,
          isDocsRoot,
        })}
      />
      <DocsLayout contentKey={slug}>
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 font-mono text-[11px] text-muted"
        >
          <Link to="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/docs" className="transition-colors hover:text-primary">
            Docs
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-secondary">{category}</span>
        </nav>

        {/* Meta-driven page header */}
        {meta && (
          <header className="mb-10 border-b border-border pb-8">
            <h1 className="text-4xl font-medium tracking-tight text-primary">
              {meta.title}
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-secondary">
              {meta.description}
            </p>
          </header>
        )}

        <MDXContent components={mdxComponents} />

        {/* Per-page Feedback Strip */}
        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>Found an issue or outdated step?</span>
          <a
            href={REPO_URLS.issues}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 font-mono text-secondary underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary outline-none focus-visible:ring-1 focus-visible:ring-accent rounded"
          >
            Report it on GitHub →
          </a>
        </div>

        {/* Prev / Next */}
        <nav
          aria-label="Documentation pagination"
          className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              to={`/docs/${prev.slug}`}
              className="group flex flex-col gap-1 rounded-lg border border-border p-4 transition-colors hover:border-muted"
            >
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" /> Previous guide
              </span>
              <span className="text-sm text-secondary transition-colors group-hover:text-primary">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to={`/docs/${next.slug}`}
              className="group flex flex-col items-end gap-1 rounded-lg border border-border p-4 text-right transition-colors hover:border-muted"
            >
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted">
                Next guide <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="text-sm text-secondary transition-colors group-hover:text-primary">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      </DocsLayout>
    </>
  );
}
