<div align="center">
  <h1>AEGIS Terminal — Website &amp; Documentation</h1>
  <p>
    Official marketing site and documentation hub for <strong>AEGIS Terminal</strong> — a native Rust &amp; Tauri v2 developer workspace.
  </p>
  <p>
    <a href="https://aegis-website-bay.vercel.app"><strong>Live Site</strong></a> ·
    <a href="https://aegis-website-bay.vercel.app/docs"><strong>Documentation</strong></a> ·
    <a href="https://github.com/Bishnu-Prasad-Rath/AEGIS-releases/releases/latest"><strong>Latest Release</strong></a>
  </p>
</div>

<br />

![AEGIS Terminal Workspace Preview](./public/screenshots/hero.webp)

## Overview

This repository contains the static-prerendered frontend, interactive download resolver, and 13 MDX guides for AEGIS Terminal.

- **Stack:** React 19, TypeScript, Vite 8, Tailwind CSS, Framer Motion (`LazyMotion`)
- **Documentation:** 13 MDX guides (`@mdx-js/rollup`, `remark-gfm`, `rehype-pretty-code` + Shiki)
- **Prerendering &amp; SEO/AEO:** Static SSR build (`scripts/prerender.mjs`) generating 16 static routes, image `sitemap.xml`, `robots.txt`, `llms.txt`, and `llms-full.txt`
- **1-Click Release Resolver:** Live cross-platform installer links (Windows `.exe`/`.msi`, macOS `.dmg`, Linux `.AppImage`/`.deb`/`.rpm`) synced from [`AEGIS-releases`](https://github.com/Bishnu-Prasad-Rath/AEGIS-releases)

## License

The website source code and documentation in this repository are licensed under the [MIT License](./LICENSE).

**Exceptions:** The **AEGIS Terminal** desktop application, compiled binaries, brand name, logos, and product screenshots remain proprietary — All Rights Reserved.

## Local Development

```bash
pnpm install
pnpm dev
