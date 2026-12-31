/* oxlint-disable react/only-export-components */
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.tsx';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_ALT,
  DEFAULT_OG_IMAGE,
  DOC_MEDIA_BY_SLUG,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  RELEASES_REPO,
  SHOWCASE_IMAGES,
  SITE_NAME,
  SITE_URL,
} from '@/config/site';
import { docsNavigation } from '@/docs/config/navigation';
import { getCachedDoc, seedLoadedDocs, type DocsModule } from '@/docs/docCache';
import { FALLBACK_VERSION } from '@/data/release';
import { buildDocsSeo, buildHomeSeo, type RouteSeoData } from '@/lib/seo';
import { Docs } from '@/pages/Docs';
import { NotFound } from '@/pages/NotFound';

const eagerDocs = import.meta.glob<DocsModule>('./content/docs/**/*.mdx', {
  eager: true,
});
seedLoadedDocs(eagerDocs);

const FLAT_NAV = docsNavigation.flatMap((section) => section.items);

export interface ServerRenderResult {
  appHtml: string;
  seo: RouteSeoData;
  robots: string;
  preloadHero: boolean;
}

export function render(url: string): ServerRenderResult {
  const cleanUrl = url === '' ? '/' : url;
  const appHtml = renderToString(
    createElement(
      StaticRouter,
      { location: cleanUrl },
      createElement(App, { DocsComponent: Docs, NotFoundComponent: NotFound })
    )
  );

  if (cleanUrl === '/') {
    return {
      appHtml,
      seo: buildHomeSeo(FALLBACK_VERSION),
      robots: 'index, follow',
      preloadHero: true,
    };
  }

  if (cleanUrl === '/docs' || cleanUrl.startsWith('/docs/')) {
    const isDocsRoot = cleanUrl === '/docs' || cleanUrl === '/docs/';
    const slug = isDocsRoot
      ? 'introduction'
      : cleanUrl.replace(/^\/docs\/?/, '').replace(/\/$/, '');
    const mod = getCachedDoc(slug);
    const navItem = FLAT_NAV.find((item) => item.slug === slug);

    if (mod) {
      const category =
        docsNavigation.find((s) => s.items.some((i) => i.slug === slug))
          ?.title ?? 'Documentation';
      const title = mod.meta?.title ?? navItem?.title ?? 'Documentation';
      const description =
        mod.meta?.description ?? navItem?.description ?? DEFAULT_DESCRIPTION;

      return {
        appHtml,
        seo: buildDocsSeo({
          slug,
          title,
          description,
          categoryTitle: category,
          isDocsRoot,
        }),
        robots: 'index, follow',
        preloadHero: slug === 'introduction',
      };
    }
  }

  return {
    appHtml,
    seo: {
      title: `404 — Page Not Found | ${SITE_NAME}`,
      description: 'The requested AEGIS Terminal page could not be found.',
      canonical: `${SITE_URL}/`,
      ogType: 'website',
      ogImage: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      ogImageAlt: DEFAULT_OG_ALT,
      ogImageWidth: OG_IMAGE_WIDTH,
      ogImageHeight: OG_IMAGE_HEIGHT,
      robots: 'noindex, follow',
      omitCanonical: true,
      jsonLd: [],
    },
    robots: 'noindex, follow',
    preloadHero: false,
  };
}

export {
  DEFAULT_DESCRIPTION,
  DOC_MEDIA_BY_SLUG,
  RELEASES_REPO,
  SHOWCASE_IMAGES,
  SITE_NAME,
  SITE_URL,
  docsNavigation,
};