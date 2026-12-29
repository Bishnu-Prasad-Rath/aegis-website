import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ProductStage } from '@/components/visual/ProductStage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

const OBSERVATORY_VIEWS = [
  {
    id: 'telemetry',
    label: 'System & Web Vitals',
    src: '/screenshots/observatory.webp',
    alt: 'AEGIS Terminal Observatory hardware monitor displaying CPU utilization, memory allocation, disk activity, network throughput, and GPU telemetry',
    caption: 'Real-time CPU, RAM, GPU, and Web Vitals telemetry inside Observatory',
  },
  {
    id: 'load',
    label: 'Load Testing',
    src: '/screenshots/load-testing.webp',
    alt: 'AEGIS Terminal Observatory 4-phase HTTP load testing runner showing YAML phase configuration, RPS curves, p95 latency metrics, and SLA grading',
    caption: '4-phase HTTP load testing runner with aegis.yml and users.csv SLA grading',
  },
] as const;

const BREAKDOWN = [
  {
    title: 'Native Hardware Telemetry',
    description:
      'Real-time CPU, RAM, disk, network, and GPU metrics sampled directly in Rust with minimal runtime overhead.',
  },
  {
    title: 'Web Vitals & Port Detection',
    description:
      'Automatically detects active localhost dev servers in your terminal to audit LCP, INP, and CLS alongside backend work.',
  },
  {
    title: '4-Phase HTTP Load Runner',
    description:
      'Run version-controlled aegis.yml + users.csv scenarios across Warmup, Normal Load, Peak Stress, and Cooldown with live p50/p95/p99 curves.',
  },
];

export function ObservatoryShowcaseSection() {
  const reducedMotion = useReducedMotion();
  const [viewId, setViewId] =
    useState<(typeof OBSERVATORY_VIEWS)[number]['id']>('telemetry');
  const activeView =
    OBSERVATORY_VIEWS.find((v) => v.id === viewId) ?? OBSERVATORY_VIEWS[0];

  return (
    <section
      id="observatory"
      aria-labelledby="observatory-heading"
      className="overflow-x-clip border-t border-border/65 bg-aegis-band"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 xl:border-x xl:border-border/55">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="observatory-heading"
              className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
            >
              System telemetry and HTTP load testing beside your code
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary">
              Monitor hardware load, inspect frontend Web Vitals, and benchmark
              local APIs in one native workflow—replacing external profilers and
              CLI load scripts.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Observatory screenshot view"
            className="inline-flex w-fit shrink-0 items-center gap-1 rounded-lg border border-border bg-surface/80 p-1"
          >
            {OBSERVATORY_VIEWS.map((view) => {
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