import { useEffect } from 'react';
import { DEFAULT_OG_ALT, SITE_NAME } from '@/config/site';
import type { RouteSeoData } from '@/lib/seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href?: string, omit = false): void {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (omit || !href) {
    existing?.remove();
    return;
  }
  const link = existing ?? document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  if (!existing) {
    document.head.appendChild(link);
  }
}

function upsertJsonLd(schemas: Record<string, unknown>[]): void {
  let script = document.getElementById('aegis-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'aegis-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemas);
}

export function SeoHead(seo: RouteSeoData) {
  const jsonLdString = JSON.stringify(seo.jsonLd);
  const imageAlt = seo.ogImageAlt ?? DEFAULT_OG_ALT;

  useEffect(() => {
    document.title = seo.title;
    upsertCanonical(seo.canonical, Boolean(seo.omitCanonical));
    upsertMeta('name', 'robots', seo.robots ?? 'index, follow');

    upsertMeta('name', 'description', seo.description);
    if (seo.keywords) {
      upsertMeta('name', 'keywords', seo.keywords);
    }
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonical);
    upsertMeta('property', 'og:image', seo.ogImage);
    upsertMeta('property', 'og:image:alt', imageAlt);
    upsertMeta('property', 'og:image:width', String(seo.ogImageWidth));
    upsertMeta('property', 'og:image:height', String(seo.ogImageHeight));

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', seo.ogImage);
    upsertMeta('name', 'twitter:image:alt', imageAlt);

    upsertJsonLd(JSON.parse(jsonLdString) as Record<string, unknown>[]);
  }, [
    seo.title,
    seo.description,
    seo.keywords,
    seo.canonical,
    seo.omitCanonical,
    seo.robots,
    seo.ogType,
    seo.ogImage,
    imageAlt,
    seo.ogImageWidth,
    seo.ogImageHeight,
    jsonLdString,
  ]);

  return null;
}