import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  ASSET_META,
  DOWNLOAD_COLUMNS,
  formatAssetMeta,
  sortAssets,
} from '@/data/downloadDisplay';
import { type PlatformOS } from '@/data/release';
import { useLatestRelease } from '@/hooks/useLatestRelease';
import { cn } from '@/lib/utils';

export function PlatformIcon({
  os,
  className,
}: {
  os: PlatformOS;
  className?: string;
}) {
  if (os === 'windows') {
    return (
      <svg
        className={className}
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect x="1" y="1" width="6.25" height="6.25" rx="0.4" />
        <rect x="8.75" y="1" width="6.25" height="6.25" rx="0.4" />
        <rect x="1" y="8.75" width="6.25" height="6.25" rx="0.4" />
        <rect x="8.75" y="8.75" width="6.25" height="6.25" rx="0.4" />
      </svg>
    );
  }

  if (os === 'macos') {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9.1 8.8C8.6 7.8 8.6 6.7 8.6 5.9 8.6 3.9 10 2.5 12 2.5s3.4 1.4 3.4 3.4c0 .8 0 1.9-.5 2.9 1.6 1.5 2.9 3.6 3.1 5.6.2 1.6-.4 3.1-1.3 4" />
      <path d="M9.1 8.8C7.5 10.3 6.2 12.4 6 14.4c-.2 1.6.4 3.1 1.3 4" />
      <path d="M8.8 11.8c-.6 1.4-.7 3.2-.2 4.7.5 1.5 1.7 2.4 3.4 2.4s2.9-.9 3.4-2.4c.5-1.5.4-3.3-.2-4.7" />
      <path d="M7.6 19.3c-1.3.1-2.4.7-2.4 1.4 0 .6.9 1 2.4 1h2.2c.8 0 1.3-.3 1.4-.9" />
      <path d="M16.4 19.3c1.3.1 2.4.7 2.4 1.4 0 .6-.9 1-2.4 1h-2.2c-.8 0-1.3-.3-1.4-.9" />
      <circle cx="10.7" cy="5.7" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="13.3" cy="5.7" r="0.7" fill="currentColor" stroke="none" />
      <path d="M10.8 7.5 12 8.5l1.2-1" />
    </svg>
  );
}

interface DownloadSplitButtonProps {
  variant?: 'default' | 'compact';
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export function DownloadSplitButton({
  variant = 'default',
  align = 'center',
  className,
}: DownloadSplitButtonProps) {
  const { release, os, currentDownload } = useLatestRelease();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const isCompact = variant === 'compact';
  const primaryLabel = isCompact
    ? 'Download'
    : currentDownload
      ? 'Download for ' + currentDownload.label
      : 'Download AEGIS';
  const primaryAriaLabel = currentDownload
    ? 'Download AEGIS Terminal for ' + currentDownload.label + ' (' + release.tag + ')'
    : 'Download AEGIS Terminal (' + release.tag + ')';
  const primaryHref = currentDownload?.primaryUrl ?? release.releaseUrl;
  const primaryIsDirect = currentDownload?.isDirectAsset ?? false;

  return (
    <div
      ref={containerRef}
      className={cn('relative inline-flex items-center', className)}
    >
      <div
        className={cn(
          'inline-flex items-stretch overflow-hidden bg-[var(--cta-bg)] text-[var(--cta-text)]',
          isCompact ? 'rounded-md' : 'rounded-lg shadow-sm'
        )}
      >
        <a
          href={primaryHref}
          target={primaryIsDirect ? undefined : '_blank'}
          rel={primaryIsDirect ? undefined : 'noopener noreferrer'}
          aria-label={primaryAriaLabel}
          className={cn(
            'inline-flex items-center font-medium transition-colors duration-150 hover:bg-[var(--cta-bg-hover)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent',
            isCompact
              ? 'gap-2 px-3 py-1.5 text-sm'
              : 'gap-2.5 px-5 py-2.5 text-sm'
          )}
        >
          {os && (
            <PlatformIcon
              os={os}
              className={cn('shrink-0', isCompact ? 'h-3.5 w-3.5' : 'h-4 w-4')}
            />
          )}
          <span>{primaryLabel}</span>
        </a>

        <button
          type="button"
          aria-label="Choose another platform or format"
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((v) => !v)}
          style={{
            borderLeftColor: 'color-mix(in srgb, var(--cta-text) 16%, transparent)',
          }}
          className={cn(
            'inline-flex items-center justify-center border-l transition-colors duration-150 hover:bg-[var(--cta-bg-hover)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent',
            isCompact ? 'px-2' : 'px-3'
          )}
        >
          <ChevronDown
            className={cn(
              'transition-transform duration-150',
              isCompact ? 'h-3.5 w-3.5' : 'h-4 w-4',
              open && 'rotate-180'
            )}
            aria-hidden="true"
          />
        </button>
      </div>

      {open && (
        <div
          role="menu"
          aria-label="All AEGIS Terminal downloads"
          className={cn(
            'absolute top-full z-50 mt-2.5 w-72 rounded-xl border border-border bg-surface p-2 text-left shadow-2xl',
            align === 'right' ? 'right-0' : align === 'left' ? 'left-0' : 'left-1/2 -translate-x-1/2'
          )}
        >
          {DOWNLOAD_COLUMNS.map((platform, idx) => {
            const dl = release.downloads[platform];
            const assets = sortAssets(dl.assets);
            return (
              <div
                key={platform}
                className={cn(idx > 0 && 'mt-2 border-t border-border/60 pt-2')}
              >
                <div className="flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium text-primary">
                  <PlatformIcon
                    os={platform}
                    className="h-3.5 w-3.5 text-secondary"
                  />
                  <span>{dl.label}</span>
                </div>
                <div className="space-y-0.5">
                  {assets.map((asset) => {
                    const label = ASSET_META[asset.id]?.label ?? asset.detail;
                    return (
                      <a
                        key={asset.id}
                        role="menuitem"
                        href={asset.url}
                        target={asset.isDirectAsset ? undefined : '_blank'}
                        rel={
                          asset.isDirectAsset
                            ? undefined
                            : 'noopener noreferrer'
                        }
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-md px-2.5 py-1.5 text-xs transition-colors duration-150 hover:bg-primary/[0.06] outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      >
                        <span className="text-secondary transition-colors hover:text-primary">
                          {label}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted">
                          {formatAssetMeta(asset)}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
