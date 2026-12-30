import { Link } from 'react-router-dom';
import { DownloadSplitButton } from '@/components/buttons/DownloadSplitButton';
import { ProductStage } from '@/components/visual/ProductStage';
import { useLatestRelease } from '@/hooks/useLatestRelease';

const HERO_SPECS = [
  { label: 'Runtime', value: 'Rust + Tauri v2' },
  { label: 'Intelligence', value: '16 Managed LSPs' },
  { label: 'Terminal', value: 'WebGL2 + Native PTY' },
  { label: 'Source Control', value: 'Native libgit2' },
  { label: 'Privacy', value: 'Zero Telemetry' },
] as const;

export function HeroSection() {
  const { release } = useLatestRelease();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-base"
    >
      {/* Architectural grid, anodized grain texture, and neutral top vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[580px] bg-aegis-grid"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-aegis-noise"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{ backgroundImage: 'var(--hero-vignette)' }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-28 pb-24 xl:border-x xl:border-border/55">
        <h1
          id="hero-heading"
          className="max-w-3xl text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-primary sm:text-5xl lg:text-[3.75rem]"
        >
          A lightweight native developer environment.
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          AEGIS Terminal replaces bloated Electron editors with a single Rust
          and Tauri v2 desktop binary—uniting a fast CodeMirror 6 editor, 16
          managed LSPs, a WebGL2 terminal, native Git diffs, a WebGPU 3D Model
          Studio, and built-in HTTP load testing.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <DownloadSplitButton align="left" />
          <Link
            to="/docs/introduction"
            aria-label="Read the AEGIS Terminal documentation"
            className="inline-flex items-center justify-center rounded-md border border-primary/15 px-5 py-2.5 text-sm font-medium text-primary transition-colors duration-150 hover:bg-primary/[0.06] outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
          >
            Read documentation
          </Link>
        </div>

        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted">
          <span>{release.tag} for Windows, macOS &amp; Linux — Free, local-first</span>
          <span aria-hidden="true">·</span>
          <a
            href="#download"
            className="text-secondary underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary outline-none focus-visible:ring-1 focus-visible:ring-accent rounded"
          >
            All platforms &amp; formats
          </a>
          <span aria-hidden="true">·</span>
          <Link
            to="/docs/installation#first-launch"
            className="text-secondary underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary outline-none focus-visible:ring-1 focus-visible:ring-accent rounded"
          >
            First-launch guide
          </Link>
        </p>

        {/* Monochrome hairline spec strip */}
        <dl className="-mx-6 mt-10 grid grid-cols-2 gap-y-4 border-y border-border bg-surface/60 px-6 py-4 sm:grid-cols-3 lg:grid-cols-5">
          {HERO_SPECS.map((spec) => (
            <div key={spec.label} className="pr-4">
              <dt className="font-mono text-[11px] text-muted">{spec.label}</dt>
              <dd className="mt-1 text-sm font-medium text-primary">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12">
          <ProductStage
            priority
            src="/screenshots/hero.webp"
            alt="AEGIS Terminal lightweight native Rust developer environment showing scoped file sidebar, CodeMirror 6 editor with LSP diagnostics, and WebGL2 terminal"
            caption="AEGIS Terminal workspace — CodeMirror 6 editor, scoped file tree, and hardware-accelerated WebGL2 terminal"
          />
        </div>
      </div>
    </section>
  );
}