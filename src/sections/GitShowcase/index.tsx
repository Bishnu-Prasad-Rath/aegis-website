import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ProductStage } from '@/components/visual/ProductStage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

const GIT_VIEWS = [
  {
    id: 'diff',
    label: 'Inline Diff',
    src: '/screenshots/git-diff.webp',
    alt: 'AEGIS Terminal native libgit2 inline syntax-highlighted diff tab showing unified file additions and deletions',
    caption: 'Syntax-highlighted unified and split diffs inside editor tabs',
  },
  {
    id: 'graph',
    label: 'Commit Graph',
    src: '/screenshots/git-graph.webp',
    alt: 'AEGIS Terminal metro-rail Commit Graph displaying branch lanes, SHA filtering, and open Commit Inspector card',
    caption: 'Metro-rail Commit Graph with branch lanes and inline commit inspection',
  },
] as const;

const BREAKDOWN = [
  {
    title: 'Metro-Rail Commit Graph',
    description:
      'Straight vertical branch lanes, clean merge elbows, instant SHA/author filtering, and scroll-dismissing Commit Inspector popovers.',
  },
  {
    title: 'Fast Staging & Branch Ops',
    description:
      'Range-stage contiguous files with Shift+Click, inspect local-timezone history, and switch branches directly from the Git sidebar.',
  },
  {
    title: 'Unified & Split Diff Tabs',
    description:
      'Syntax-highlighted inline diffs with collapsible unchanged spans and exact hunk navigation inside your standard tab bar.',
  },
];

export function GitShowcaseSection() {
  const reducedMotion = useReducedMotion();
  const [viewId, setViewId] = useState<(typeof GIT_VIEWS)[number]['id']>('diff');
  const activeView = GIT_VIEWS.find((v) => v.id === viewId) ?? GIT_VIEWS[0];

  return (
    <section
      id="git"
      aria-labelledby="git-heading"
      className="overflow-x-clip border-t border-border/65 bg-base"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 xl:border-x xl:border-border/55">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="git-heading"
              className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
            >
              Native Git commit graph and inline diffs
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary">
              Powered directly by libgit2 in Rust—inspect branch topology,
              range-stage files, and review syntax-highlighted diffs without
              leaving your workspace.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Source control screenshot view"
            className="inline-flex w-fit shrink-0 items-center gap-1 rounded-lg border border-border bg-surface/80 p-1"
          >
            {GIT_VIEWS.map((view) => {
              const active = view.id === activeView.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewId(view.id)}
                  className={cn(
                    'rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-accent sm:text-sm',
                    active
                      ? 'bg-primary/[0.1] text-primary'
                      : 'bg-transparent text-muted hover:bg-primary/[0.045] hover:text-primary'
                  )}
                >
                  {view.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={activeView.id}
            initial={false}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <ProductStage
              src={activeView.src}
              alt={activeView.alt}
              caption={activeView.caption}
            />
          </m.div>
        </AnimatePresence>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-border/60 pt-8 md:grid-cols-3">
          {BREAKDOWN.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold tracking-tight text-primary">
                {col.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {col.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}