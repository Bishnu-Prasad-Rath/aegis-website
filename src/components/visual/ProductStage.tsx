import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { getImageDimensions, normalizeMediaSrc, toWebpSrc } from '@/lib/media';
import { cn } from '@/lib/utils';

interface ProductStageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export function ProductStage({
  src,
  alt,
  caption,
  className,
  width,
  height,
  priority = false,
}: ProductStageProps) {
  const resolvedSrc = normalizeMediaSrc(src);
  return (
    <ProductStageInner
      key={resolvedSrc}
      src={resolvedSrc}
      alt={alt}
      caption={caption}
      className={className}
      width={width}
      height={height}
      priority={priority}
    />
  );
}

function ProductStageInner({
  src,
  alt,
  caption,
  className,
  width,
  height,
  priority = false,
}: ProductStageProps) {
  const [hasError, setHasError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const dims = getImageDimensions(src, width, height);
  const webpSrc = toWebpSrc(src);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen]);

  if (hasError) {
    return null;
  }

  return (
    <>
      <figure className={cn('relative m-0', className)}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -inset-y-8"
          style={{ backgroundImage: 'var(--stage-halo)' }}
        />
        <div className="aegis-stage-bezel group relative rounded-2xl p-2 sm:p-2.5">
          <div className="relative overflow-hidden rounded-xl border border-[var(--stage-inner-border)] bg-[#09090B]">
            <picture>
              {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
              <img
                src={src}
                alt={alt}
                width={dims.width}
                height={dims.height}
                loading={priority ? 'eager' : 'lazy'}
                decoding={priority ? 'sync' : 'async'}
                fetchPriority={priority ? 'high' : 'auto'}
                onError={() => setHasError(true)}
                onClick={() => setLightboxOpen(true)}
                className="block h-auto w-full cursor-zoom-in object-cover"
              />
            </picture>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Zoom ${alt}`}
              className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#09090B]/80 px-2.5 py-1.5 font-mono text-[11px] text-[#FAFAFA] backdrop-blur-md opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 hover:border-white/30 outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
              <span>Zoom</span>
            </button>
          </div>
        </div>

        {caption && (
          <figcaption className="mt-3 flex items-center justify-between gap-4 px-1 font-mono text-[11.5px] text-muted">
            <span>{caption}</span>
            <span className="hidden shrink-0 sm:inline">Click to zoom</span>
          </figcaption>
        )}
      </figure>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoomed view"
            className="fixed top-5 right-5 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#111114]/90 px-3 py-1.5 font-mono text-xs text-[#FAFAFA] backdrop-blur-md transition-colors hover:border-white/30 outline-none focus-visible:ring-1 focus-visible:ring-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Esc</span>
          </button>

          <div
            className="flex max-h-[88vh] max-w-[94vw] flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <picture>
              {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
              <img
                src={src}
                alt={alt}
                width={dims.width}
                height={dims.height}
                className="max-h-[82vh] max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
              />
            </picture>
            {(caption || alt) && (
              <p className="max-w-2xl text-center font-mono text-xs text-[#A1A1AA]">
                {caption ?? alt}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}