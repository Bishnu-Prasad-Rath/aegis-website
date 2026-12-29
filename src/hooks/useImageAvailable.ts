import { useEffect, useState } from 'react';
import { toWebpSrc } from '@/lib/media';

export function useImageAvailable(src: string): boolean {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const webp = toWebpSrc(src);

    const probeFallback = () => {
      const fallbackProbe = new Image();
      fallbackProbe.onload = () => {
        if (active) setLoadedSrc(src);
      };
      fallbackProbe.onerror = () => {
        if (active) {
          setLoadedSrc((prev) => (prev === src ? null : prev));
        }
      };
      fallbackProbe.src = src;
    };

    if (!webp) {
      probeFallback();
      return () => {
        active = false;
      };
    }

    const webpProbe = new Image();
    webpProbe.onload = () => {
      if (active) setLoadedSrc(src);
    };
    webpProbe.onerror = () => {
      if (active) probeFallback();
    };
    webpProbe.src = webp;

    return () => {
      active = false;
    };
  }, [src]);

  return loadedSrc === src;
}
