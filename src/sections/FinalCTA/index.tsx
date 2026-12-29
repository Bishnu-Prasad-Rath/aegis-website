import { Link } from 'react-router-dom';
import { DownloadButton } from '@/components/buttons/DownloadButton';
import { PLATFORM_ORDER } from '@/data/release';
import { useLatestRelease } from '@/hooks/useLatestRelease';

export function FinalCTASection() {
  const { release } = useLatestRelease();

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="border-t border-border/65 bg-aegis-band"
    >
      <span id="get-aegis" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-6 py-24 xl:border-x xl:border-border/55">
        <div
          className="relative overflow-hidden rounded-2xl border border-border bg-surface/85 p-8 sm:p-12"
          style={{ boxShadow: 'var(--stage-specular)' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-aegis-grid"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 75% 70% at 85% 0%, black 10%, transparent 75%)',
              maskImage:
                'radial-gradient(ellipse 75% 70% at 85% 0%, black 10%, transparent 75%)',
            }}
          />
          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <h2
              id="download-heading"
              className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl"
            >
              Download AEGIS Terminal
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-secondary">
              Self-contained native binaries for Windows, macOS, and Linux.
              Local-first with zero telemetry and signed in-app auto-updates.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <DownloadButton />
              <Link
                to="/docs/installation"
                aria-label="Read the AEGIS Terminal installation guide"
                className="inline-flex items-center justify-center rounded-md border border-primary/15 px-5 py-2.5 text-sm font-medium text-primary transition-colors duration-150 hover:bg-primary/[0.06] outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
              >
                Installation guide
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-xs text-muted lg:justify-end">
              {PLATFORM_ORDER.map((platform, platformIdx) => {
                const dl = release.downloads[platform];
                return (
                  <span key={platform} className="inline-flex flex-wrap items-center gap-1">
                    {platformIdx > 0 && (
                      <span className="mx-1.5 text-border" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span className="text-secondary">{dl.label}</span>
                    <span>(</span>
                    {dl.assets.map((asset, assetIdx) => (
                      <span key={asset.id} className="inline-flex items-center gap-1">
                        {assetIdx > 0 && <span aria-hidden="true">/</span>}
                        <a
                          href={asset.url}
                          aria-label={`Download AEGIS Terminal for ${dl.label} (${asset.format})`}
                          target={asset.isDirectAsset ? undefined : '_blank'}
                          rel={
                            asset.isDirectAsset ? undefined : 'noopener noreferrer'
                          }
                          className="rounded transition-colors hover:text-primary hover:underline underline-offset-4 outline-none focus-visible:ring-1 focus-visible:ring-accent"
                        >
                          {asset.format}
                        </a>
                      </span>
                    ))}
                    <span>)</span>
                  </span>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted lg:justify-end">
              <span>{release.tag} · Zero telemetry</span>
              <span aria-hidden="true">·</span>
              <Link
                to="/docs/installation#first-launch"
                className="rounded transition-colors hover:text-primary hover:underline underline-offset-4 outline-none focus-visible:ring-1 focus-visible:ring-accent"
              >
                First-launch guide (SmartScreen / Gatekeeper)
              </Link>
              <span aria-hidden="true">·</span>
              <a
                href={release.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded transition-colors hover:text-primary hover:underline underline-offset-4 outline-none focus-visible:ring-1 focus-visible:ring-accent"
              >
                Release notes
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={release.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded transition-colors hover:text-primary hover:underline underline-offset-4 outline-none focus-visible:ring-1 focus-visible:ring-accent"
              >
                Report an issue
              </a>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
