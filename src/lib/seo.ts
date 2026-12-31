import {
  AUTHOR_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_OG_ALT,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  RELEASES_REPO,
  SHOWCASE_IMAGES,
  SITE_NAME,
  SITE_URL,
} from '@/config/site';
import { TECHNICAL_FAQ_ITEMS } from '@/data/faq';
import { FALLBACK_VERSION } from '@/data/release';

export interface RouteSeoData {
  title: string;
  description: string;
  keywords?: string;
  canonical: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt?: string;
  ogImageWidth: number;
  ogImageHeight: number;
  robots?: string;
  omitCanonical?: boolean;
  jsonLd: Record<string, unknown>[];
}

const BUILD_DATE = new Date().toISOString().split('T')[0];

// Add verified profile URLs here as you create them (YouTube, X, Bluesky, Discord, AlternativeTo)
const ENTITY_SAME_AS: string[] = [RELEASES_REPO];

const AUTHOR_SCHEMA: Record<string, unknown> = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#author`,
  name: AUTHOR_NAME,
  url: 'https://github.com/Bishnu-Prasad-Rath',
  sameAs: ['https://github.com/Bishnu-Prasad-Rath'],
};

const PUBLISHER_SCHEMA: Record<string, unknown> = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/app-icon.png`,
  },
  sameAs: ENTITY_SAME_AS,
};

export function buildHomeSeo(version = FALLBACK_VERSION): RouteSeoData {
  const canonical = `${SITE_URL}/`;
  const ogImage = `${SITE_URL}${DEFAULT_OG_IMAGE}`;

  const websiteSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: ['AEGIS', 'AEGIS IDE', 'AEGIS Developer Environment'],
    url: canonical,
    description: DEFAULT_DESCRIPTION,
    inLanguage: 'en',
    publisher: PUBLISHER_SCHEMA,
  };

  const softwareSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#software`,
    name: SITE_NAME,
    alternateName: ['AEGIS', 'AEGIS IDE', 'AEGIS Lightweight Developer Environment'],
    applicationCategory: 'DeveloperApplication',
    applicationSubCategory: 'Integrated Development Environment, Code Editor, Terminal Emulator',
    operatingSystem: 'Windows 10, Windows 11, macOS, Linux',
    softwareRequirements: 'WebView2 (Windows) or WebKit (macOS, Linux)',
    softwareVersion: version,
    dateModified: BUILD_DATE,
    description: DEFAULT_DESCRIPTION,
    keywords: DEFAULT_KEYWORDS,
    url: canonical,
    image: ogImage,
    downloadUrl: `${RELEASES_REPO}/releases/latest`,
    installUrl: `${SITE_URL}/docs/installation`,
    releaseNotes: `${RELEASES_REPO}/releases`,
    softwareHelp: {
      '@type': 'CreativeWork',
      url: `${SITE_URL}/docs/introduction`,
    },
    sameAs: ENTITY_SAME_AS,
    isAccessibleForFree: true,
    screenshot: SHOWCASE_IMAGES.map((img) => ({
      '@type': 'ImageObject',
      url: `${SITE_URL}${img.src}`,
      name: img.title,
      caption: img.caption,
      width: img.width,
      height: img.height,
    })),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    author: AUTHOR_SCHEMA,
    publisher: PUBLISHER_SCHEMA,
    featureList: [
      'Lightweight Rust and Tauri v2 desktop architecture with zero Electron or bundled Chromium overhead',
      'Isolated per-project Spaces keeping file trees, open tabs, terminal working directories, and LSP sessions cleanly separated',
      '16 managed LSP servers (TypeScript, Rust, C/C++, Python, Go, Java, C#, HTML, CSS, JSON, TOML, YAML, Tailwind CSS, Bash, Markdown, Dockerfile) with auto-discovery, sandbox install, and Set Path overrides',
      'CodeMirror 6 editor with Vim mode, diagnostic minimap overview rail, unified Theme JSON editing, and one-click code & HTML live-server runner',
      'xterm.js WebGL2 PTY terminal supporting PowerShell, CMD, Git Bash, WSL, Zsh, Bash, and Fish with Windows ANGLE dGPU/iGPU adapter selection',
      'Native libgit2 metro-rail Commit Graph, Shift+Click range staging, and syntax-highlighted unified and split inline diffs',
      'AEGIS Observatory with real-time CPU/RAM/GPU hardware telemetry, localhost Web Vitals inspection, and 4-phase YAML/CSV HTTP load testing',
      'Lazy-loaded WebGPU Three.js and Spline 3D Model Studio with live SkinnedMesh motion envelopes, 4-view AI engineering blueprints, and Meshopt/WebP web export',
    ],
  };

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: TECHNICAL_FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    keywords: DEFAULT_KEYWORDS,
    canonical,
    ogType: 'website',
    ogImage,
    ogImageAlt: DEFAULT_OG_ALT,
    ogImageWidth: OG_IMAGE_WIDTH,
    ogImageHeight: OG_IMAGE_HEIGHT,
    jsonLd: [websiteSchema, softwareSchema, faqSchema],
  };
}

export function buildDocsSeo(params: {
  slug: string;
  title: string;
  description: string;
  categoryTitle: string;
  isDocsRoot?: boolean;
}): RouteSeoData {
  // Always canonicalize /docs to /docs/introduction to prevent duplicate indexing
  const canonicalPath = `/docs/${params.slug}`;
  const canonical = `${SITE_URL}${canonicalPath}`;
  const ogImage = `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  const fullTitle = `${params.title} \u2014 ${SITE_NAME} Docs`;

  const techArticleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: params.title,
    description: params.description,
    articleSection: params.categoryTitle,
    inLanguage: 'en',
    url: canonical,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
    dateModified: BUILD_DATE,
    image: ogImage,
    author: AUTHOR_SCHEMA,
    publisher: PUBLISHER_SCHEMA,
    about: {
      '@id': `${SITE_URL}/#software`,
    },
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
    },
  };

  const breadcrumbItems: Record<string, unknown>[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Documentation',
      item: `${SITE_URL}/docs/introduction`,
    },
  ];

  if (params.slug !== 'introduction') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: params.title,
      item: canonical,
    });
  }

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  return {
    title: fullTitle,
    description: params.description,
    keywords: `${params.title}, ${params.categoryTitle}, AEGIS Terminal, lightweight developer environment`,
    canonical,
    ogType: 'article',
    ogImage,
    ogImageAlt: `${params.title} \u2014 ${SITE_NAME} documentation`,
    ogImageWidth: OG_IMAGE_WIDTH,
    ogImageHeight: OG_IMAGE_HEIGHT,
    jsonLd: [techArticleSchema, breadcrumbSchema],
  };
}