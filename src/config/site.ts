interface ProcessEnvCarrier {
  process?: { env?: Record<string, string | undefined> };
}

const rawEnvUrl =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  (globalThis as ProcessEnvCarrier).process?.env?.VITE_SITE_URL ||
  'https://aegis-terminal.vercel.app';

export const SITE_URL = rawEnvUrl.replace(/\/$/, '');
export const SITE_NAME = 'AEGIS Terminal';
export const AUTHOR_NAME = 'Bishnu Prasad Rath';
export const RELEASES_REPO = 'https://github.com/Bishnu-Prasad-Rath/AEGIS-releases';
export const DEFAULT_TITLE = 'AEGIS Terminal — Lightweight Native Developer Environment';
export const DEFAULT_DESCRIPTION =
  'AEGIS Terminal is a lightweight Rust & Tauri v2 developer environment—uniting a code editor, 16 LSPs, WebGL2 terminal, Git diffs, 3D Studio, and load testing.';
export const DEFAULT_KEYWORDS =
  'lightweight developer environment, native developer workspace, Rust IDE, lightweight code editor, WebGL2 terminal, Tauri v2 IDE, VS Code alternative, low RAM IDE, managed LSP, libgit2 commit graph, HTTP load testing, 3D model studio, WebGPU Three.js inspector, GLB viewer';
export const DEFAULT_OG_IMAGE = '/og-image.png';
export const DEFAULT_OG_ALT =
  'AEGIS Terminal — lightweight native Rust developer environment with CodeMirror 6 editor, WebGL2 terminal, and Git diff views';
export const OG_IMAGE_WIDTH = 1280;
export const OG_IMAGE_HEIGHT = 630;
export const DEFAULT_SCREENSHOT_IMAGE = '/screenshots/hero.webp';

export interface SiteMediaAsset {
  src: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

export const SHOWCASE_IMAGES: SiteMediaAsset[] = [
  {
    src: '/screenshots/hero.webp',
    title: 'AEGIS Terminal Lightweight Native Developer Workspace',
    caption:
      'AEGIS Terminal workspace showing isolated Spaces sidebar, CodeMirror 6 editor with 16 managed LSPs, and WebGL2 PTY terminal.',
    width: 2560,
    height: 1440,
  },
  {
    src: '/screenshots/git-diff.webp',
    title: 'AEGIS Terminal Native libgit2 Inline Diff Viewer',
    caption:
      'Syntax-highlighted unified and split Git diff tabs powered natively by libgit2 inside AEGIS Terminal.',
    width: 2560,
    height: 1440,
  },
  {
    src: '/screenshots/git-graph.webp',
    title: 'AEGIS Terminal Metro-Rail Git Commit Graph',
    caption:
      'Interactive lane-based Git commit graph with SHA filtering and Commit Inspector popovers.',
    width: 2560,
    height: 1440,
  },
  {
    src: '/screenshots/observatory.webp',
    title: 'AEGIS Observatory Real-Time Hardware Telemetry',
    caption:
      'Native Rust CPU, RAM, disk, network, GPU, and localhost Web Vitals monitoring inside AEGIS Observatory.',
    width: 2560,
    height: 1440,
  },
  {
    src: '/screenshots/load-testing.webp',
    title: 'AEGIS Observatory 4-Phase YAML & CSV HTTP Load Testing',
    caption:
      'Multi-phase HTTP load testing runner with aegis.yml phases, users.csv payloads, p95/p99 latency curves, and SLA grading.',
    width: 3200,
    height: 1800,
  },
  {
    src: '/screenshots/studio-3d.webp',
    title: 'AEGIS Terminal 3D Model Studio WebGPU Inspector',
    caption:
      'Lazy-loaded WebGPU Three.js and Spline 3D Model Studio with live calibrated dimensions, skeletal clip motion envelopes, 4-view AI blueprints, and Web Export optimization.',
    width: 2560,
    height: 1440,
  },
];

export const DOC_MEDIA_BY_SLUG: Record<string, SiteMediaAsset> = {
  introduction: SHOWCASE_IMAGES[0],
  'first-launch': {
    src: '/docs/command-palette.webp',
    title: 'AEGIS Terminal 3-Mode Command Palette',
    caption: 'Glassmorphic Command Palette supporting Cmd, Files, and Text workspace search.',
    width: 1280,
    height: 720,
  },
  'editor-and-lsp': {
    src: '/docs/lsp-settings.webp',
    title: 'AEGIS Terminal 16 Managed Language Servers Settings',
    caption: 'LSP Path Tracer showing server executables, runtimes, sandbox installs, and Set Path overrides.',
    width: 1280,
    height: 720,
  },
  terminal: {
    src: '/docs/settings-general.webp',
    title: 'AEGIS Terminal WebGL2 & GPU Adapter Settings',
    caption: 'Hardware-accelerated WebGL2 terminal settings with Windows ANGLE dGPU/iGPU adapter selection.',
    width: 1280,
    height: 720,
  },
  'git-and-diff': SHOWCASE_IMAGES[2],
  'studio-3d': SHOWCASE_IMAGES[5],
  observatory: SHOWCASE_IMAGES[3],
  'load-testing': {
    src: '/docs/yaml-csv-workspace.webp',
    title: 'AEGIS Workspace Root aegis.yml and users.csv Configuration',
    caption: 'Workspace-root aegis.yml and users.csv dataset open with YAML LSP validation.',
    width: 2560,
    height: 1440,
  },
  customization: {
    src: '/docs/settings-themes.webp',
    title: 'AEGIS Terminal Themes, Unified JSON & Glassmorphism',
    caption: 'Built-in monochrome and developer palettes, unified Theme JSON editing, and wallpaper blur.',
    width: 2560,
    height: 1440,
  },
};