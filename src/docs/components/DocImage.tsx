import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { getImageDimensions, normalizeMediaSrc, toWebpSrc } from '@/lib/media';
import { cn } from '@/lib/utils';

export interface DocImageProps {
  src: string;
  alt?: string;
  caption?: string;
  className?: string;
  width?: number;
  height?: number;
}

export function DocImage({ src, alt, caption, className, width, height }: DocImageProps) {
  return (
    <DocImageInner
      key={src}
      src={src}
      alt={alt}
      caption={caption}
      className={className}
      width={width}
      height={height}
    />
  );
}

function DocImageInner({
  src,
  alt,
  caption,
  className,
  width,
  height,
}: DocImageProps) {
  const [hasError, setHasError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const resolvedSrc = normalizeMediaSrc(src);
  const resolvedAlt = alt || caption || 'AEGIS Terminal documentation screenshot';
  const dims = getImageDimensions(resolvedSrc, width, height);
  const webpSrc = toWebpSrc(resolvedSrc);

  useEffect(() => {
    if (!lightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen]);

  if (hasError) {
    return null;
  }

  return (
    <>
      <figure className={cn('my-8', className)}>
        <div
          className="group relative rounded-lg border border-[var(--stage-bezel-border)] bg-[var(--stage-bezel-bg)] p-1.5 transition-colors duration-150 hover:border-[var(--hairline-strong)]"
          style={{ boxShadow: 'var(--stage-shadow), var(--stage-specular)' }}
        >
          <div className="relative overflow-hidden rounded-md border border-[var(--stage-inner-border)] bg-[#09090B]">
            <picture>
              {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
              <img
                src={resolvedSrc}
                alt={resolvedAlt}
                width={dims.width}
                height={dims.height}
                loading="lazy"
                decoding="async"
                onError={() => setHasError(true)}
                onClick={() => setLightboxOpen(true)}
                className="block h-auto w-full cursor-zoom-in object-cover"
              />
            </picture>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Zoom ${resolvedAlt}`}
              className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#09090B]/85 px-2.5 py-1 font-mono text-[11px] text-[#FAFAFA] backdrop-blur-md opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 hover:border-white/30 outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              <Maximize2 className="h-3 w-3 text-[#A1A1AA]" aria-hidden="true" />
              <span>Zoom</span>
            </button>
          </div>
        </div>

        {caption && (
          <figcaption className="mt-2.5 text-center font-mono text-xs text-muted">
            {caption}
          </figcaption>
        )}
      </figure>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={resolvedAlt}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoomed screenshot"
            className="fixed top-5 right-5 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#111114] px-3 py-1.5 font-mono text-xs text-[#FAFAFA] transition-colors hover:border-white/30 outline-none focus-visible:ring-1 focus-visible:ring-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Esc</span>
          </button>

          <div
            className="flex max-h-[86vh] max-w-[94vw] flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <picture>
              {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
              <img
                src={resolvedSrc}
                alt={resolvedAlt}
                width={dims.width}
                height={dims.height}
                className="max-h-[82vh] max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
              />
            </picture>
            {caption && (
              <p className="max-w-2xl text-center font-mono text-xs text-[#A1A1AA]">
                {caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
