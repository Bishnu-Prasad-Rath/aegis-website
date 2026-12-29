export interface ImageDimensions {
  width: number;
  height: number;
}

const IMAGE_DIMENSIONS: Record<string, ImageDimensions> = {
  '/screenshots/hero.webp': { width: 2560, height: 1440 },
  '/screenshots/git-diff.webp': { width: 2560, height: 1440 },
  '/screenshots/git-graph.webp': { width: 2560, height: 1440 },
  '/screenshots/observatory.webp': { width: 2560, height: 1440 },
  '/screenshots/load-testing.webp': { width: 3200, height: 1800 },
  '/screenshots/studio-3d.webp': { width: 2560, height: 1440 },
  '/docs/command-palette.webp': { width: 1280, height: 720 },
  '/docs/lsp-settings.webp': { width: 1280, height: 720 },
  '/docs/settings-general.webp': { width: 1280, height: 720 },
  '/docs/settings-themes.webp': { width: 2560, height: 1440 },
  '/docs/yaml-csv-workspace.webp': { width: 2560, height: 1440 },
};

export function normalizeMediaSrc(src: string): string {
  const webpCandidate = src.endsWith('.png') ? src.replace(/\.png$/, '.webp') : src;
  return webpCandidate in IMAGE_DIMENSIONS ? webpCandidate : src;
}

export function toWebpSrc(src: string): string | null {
  if (src.endsWith('.webp')) return null;
  return src.endsWith('.png') ? src.replace(/\.png$/, '.webp') : null;
}

export function getImageDimensions(
  src: string,
  width?: number,
  height?: number
): ImageDimensions {
  const normalized = normalizeMediaSrc(src);
  const fallback = IMAGE_DIMENSIONS[normalized] ?? { width: 2560, height: 1440 };
  return {
    width: width ?? fallback.width,
    height: height ?? fallback.height,
  };
}