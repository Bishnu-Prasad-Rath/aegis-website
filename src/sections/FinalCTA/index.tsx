import { Link } from 'react-router-dom';
import {
  DownloadSplitButton,
  PlatformIcon,
} from '@/components/buttons/DownloadSplitButton';
import { AegisMark } from '@/components/visual/AegisMark';
import {
  ASSET_META,
  DOWNLOAD_COLUMNS,
  formatAssetMeta,
  sortAssets,
} from '@/data/downloadDisplay';
import { useLatestRelease } from '@/hooks/useLatestRelease';

export function FinalCTASection() {
  const { release } = useLatestRelease();

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="border-t border-border/65 bg-base"
    >
      <span id="get-aegis" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-6 xl:border-x xl:border-border/55">
        {/* Centered logo, headline, and split CTA */}
        <div className="pt-16 pb-12 text-center sm:pt-20 sm:pb-14">
          <div className="relative mx-auto flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 opacity-75"
              style={{ backgroundImage: 'var(--stage-halo)' }}
            />
            <AegisMark className="relative h-24 w-24 sm:h-28 sm:w-28" />
          </div>

          <h2
            id="download-heading"
            className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-primary sm:text-5xl"
          >
            Switch to AEGIS
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-secondary sm:text-[17px]">
            Built for speed, performance, and simplicity. One native Rust binary
            for macOS, Windows, and Linux.
          </p>

          <div className="mt-7 flex justify-center">
            <DownloadSplitButton variant="default" align="center" />
          </div>
        </div>



        {/* 3-column OS matrix with Terax-style subtle column separation hairlines */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-border/50 border-y border-border/50 md:grid-cols-3 md:divide-x md:divide-y-0">
          {DOWNLOAD_COLUMNS.map((platform) => {
            const dl = release.downloads[platform];
            const orderedAssets = sortAssets(dl.assets);

            return (
              <div
                key={platform}
                className="flex flex-col py-8 md:px-8 md:py-10 md:first:pl-4 md:last:pr-4"
              >
                <PlatformIcon os={platform} className="h-6 w-6 text-primary" />
                <h3 className="mt-3.5 text-base font-semibold tracking-tight text-primary">
                  {dl.label}
                </h3>

                <ul className="mt-4 space-y-1">
                  {orderedAssets.map((asset) => {
                    const label = ASSET_META[asset.id]?.label ?? asset.detail;
                    return (
                      <li key={asset.id}>
                        <a
                          href={asset.url}
                          aria-label={
                            'Download AEGIS Terminal for ' +
                            dl.label +
                            ' — ' +
                            label
                          }
                          target={asset.isDirectAsset ? undefined : '_blank'}
                          rel={
                            asset.isDirectAsset
                              ? undefined
                              : 'noopener noreferrer'
                          }
                          className="group -mx-2 flex items-baseline justify-between gap-4 rounded-md px-2 py-1.5 transition-colors duration-150 hover:bg-primary/[0.04] outline-none focus-visible:ring-1 focus-visible:ring-accent"
                        >
                          <span className="text-sm text-primary/85 transition-colors group-hover:text-primary">
                            {label}
                          </span>
                          <span className="shrink-0 font-mono text-xs tabular-nums text-muted transition-colors group-hover:text-secondary">
                            {formatAssetMeta(asset)}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Quiet bottom utility bar */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-7 text-xs text-muted">
          <Link
            to="/docs/installation"
            className="rounded transition-colors hover:text-primary outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            Installation guide
          </Link>
          <Link
            to="/docs/installation#first-launch"
            className="rounded transition-colors hover:text-primary outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            SmartScreen &amp; Gatekeeper
          </Link>
          <span>
            Version {release.version}.{' '}
            <a
              href={release.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary outline-none focus-visible:ring-1 focus-visible:ring-accent rounded"
            >
              Older releases on GitHub.
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}
