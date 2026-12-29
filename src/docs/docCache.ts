import type { ComponentType } from 'react';
import type { mdxComponents } from '@/docs/components/MDXComponents';

export interface DocMeta {
  title: string;
  description: string;
  category: string;
}

export interface DocsModule {
  default: ComponentType<{ components?: typeof mdxComponents }>;
  meta?: DocMeta;
}

const docLoaders = import.meta.glob<DocsModule>('../content/docs/**/*.mdx');
const resolvedDocs = new Map<string, DocsModule>();

function extractSlugFromGlobPath(path: string): string {
  const filename = path.split('/').pop() ?? '';
  return filename.replace(/\.mdx$/, '');
}

export function seedLoadedDocs(modulesByPath: Record<string, DocsModule>): void {
  for (const [path, mod] of Object.entries(modulesByPath)) {
    const slug = extractSlugFromGlobPath(path);
    if (slug) {
      resolvedDocs.set(slug, mod);
    }
  }
}

export function hasDocSlug(slug: string): boolean {
  if (resolvedDocs.has(slug)) return true;
  return Object.keys(docLoaders).some((p) => p.endsWith(`/${slug}.mdx`));
}

export function getCachedDoc(slug: string): DocsModule | null {
  return resolvedDocs.get(slug) ?? null;
}

export async function preloadDoc(slug: string): Promise<DocsModule | null> {
  const existing = resolvedDocs.get(slug);
  if (existing) return existing;

  const path = Object.keys(docLoaders).find((p) => p.endsWith(`/${slug}.mdx`));
  if (!path) return null;

  try {
    const mod = await docLoaders[path]();
    resolvedDocs.set(slug, mod);
    return mod;
  } catch {
    return null;
  }
}
