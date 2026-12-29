# AEGIS Frontend

Official marketing and documentation website for **AEGIS Terminal** — an independent, native developer environment built with Rust and Tauri v2.

## Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS with semantic RGB theme tokens (`src/design-system/tokens.css`, Dark & Light modes)
- **Motion & Scrolling:** Framer Motion (`LazyMotion`) and native CSS smooth scrolling (`prefers-reduced-motion` aware)
- **Documentation:** 13 MDX guides (`@mdx-js/rollup`, `remark-gfm`, `rehype-pretty-code` + Shiki)
- **SSG & SEO/AEO/GEO:** Static SSR prerendering (`src/entry-server.tsx`, `scripts/prerender.mjs`) generating `sitemap.xml`, `robots.txt`, `llms.txt`, and `llms-full.txt`

## Development

```bash
pnpm install
pnpm dev
```

## Verification

```bash
pnpm lint
pnpm build
pnpm preview
```

## Structure

- `src/pages/` — Route entry points (`Home`, `Docs`, `NotFound`)
- `src/sections/` — 8-section homepage (`Hero`, `Differentiators`, `GitShowcase`, `ObservatoryShowcase`, `Studio3DShowcase`, `Capabilities`, `TechnicalFAQ`, `FinalCTA`)
- `src/docs/` — Documentation layout, sidebar, search modal, table of contents, and MDX component renderers
- `src/content/docs/` — 13 MDX documentation guides indexed by `src/docs/config/navigation.ts`
- `src/hooks/useLatestRelease.ts` & `src/data/release.ts` — Live GitHub release resolver for [`Bishnu-Prasad-Rath/AEGIS-releases`](https://github.com/Bishnu-Prasad-Rath/AEGIS-releases)
