export interface TechnicalFaqItem {
  question: string;
  answer: string;
}

export const TECHNICAL_FAQ_ITEMS: TechnicalFaqItem[] = [
  {
    question: 'What is AEGIS Terminal?',
    answer:
      'AEGIS Terminal is a lightweight native developer environment written in Rust and Tauri v2 that unifies a CodeMirror 6 code editor, 16 managed language servers, a WebGL2 PTY terminal, libgit2 source control, and an Observatory telemetry and HTTP load-testing suite in one fast desktop binary.',
  },
  {
    question: 'Why choose a lightweight native developer environment over VS Code or Electron IDEs?',
    answer:
      'Unlike Electron-based IDEs that bundle Chromium and Node.js processes per window, AEGIS runs file I/O, terminal PTYs, Git operations, and telemetry in native asynchronous Rust tasks over your OS WebView (WebView2 on Windows, WebKit on macOS and Linux). The result is faster cold starts, lower idle RAM, isolated per-project Spaces, and explicit GPU adapter selection.',
  },
  {
    question: 'Which 16 programming languages, LSP servers, and shells does AEGIS support?',
    answer:
      'AEGIS includes built-in LSP discovery, sandbox installation, and Set Path overrides for 16 toolchains: TypeScript/JavaScript, Rust, C/C++, Python, Go, Java (jdtls), C#, HTML, CSS, JSON, TOML, YAML, Tailwind CSS, Bash, Markdown, and Dockerfile. The WebGL2 terminal natively runs PowerShell, CMD, Git Bash, WSL login shells, Zsh, Bash, and Fish across Windows, macOS, and Linux.',
  },
  {
    question: 'How do diagnostics, the code minimap, and one-click running work?',
    answer:
      'Language server diagnostics render as clean 1px underlines with coalesced updates that prevent typing flicker, paired with a live diagnostic overview rail on the code minimap for instant click-to-jump navigation. A built-in one-click Run control executes source files, workspace dev scripts, and live localhost previews for standalone HTML files directly inside your integrated terminal.',
  },
  {
    question: 'Does AEGIS include a built-in Git client, commit graph, and diff viewer?',
    answer:
      'Yes. Powered directly by libgit2 (git2) in Rust, AEGIS provides a Source Control sidebar with Shift+Click range staging, branch switching, an interactive metro-rail Commit Graph with Commit Inspector popovers, and syntax-highlighted unified and side-by-side split diff tabs.',
  },
  {
    question: 'How does YAML and CSV HTTP load testing work in Observatory?',
    answer:
      'Place an aegis.yml manifest and a virtual-user CSV file such as users.csv in your active workspace root. AEGIS Observatory automatically parses both files, injects {{column}} placeholders into request payloads across Warmup, Normal Load, Peak Stress, and Cooldown phases, and grades p50/p95/p99 latency and error rates against your SLA thresholds.',
  },
  {
    question: 'What does the built-in 3D Model Studio support?',
    answer:
      'AEGIS includes a lazy-loaded Three.js WebGPU and Spline 3D Model Studio for .glb, .gltf, .obj, .stl, .fbx, and live editable .aegis3d.json / Pipe DSL scenes. It computes live deformed SkinnedMesh bounds and per-clip motion envelopes, counts shapes and components, optimizes .glb assets with Meshopt and WebP, and exports 4-view orthographic blueprint PNGs plus .manifest.json context for AI agents.',
  },
  {
    question: 'Can I customize themes, Vim mode, fonts, and keyboard shortcuts?',
    answer:
      'Yes. AEGIS ships with curated dark and light palettes, independent editor syntax themes, a unified Theme JSON format controlling App, Editor, and Terminal colors directly inside the main editor, optional local wallpaper glassmorphism, CodeMirror 6 Vim mode, and an interactive keybinding recorder.',
  },
  {
    question: 'Is AEGIS Terminal free, local-first, and private?',
    answer:
      'Yes. AEGIS Terminal is free to download and runs strictly local-first with zero background telemetry, no usage tracking, and no account login required, while supporting cryptographically signed in-app auto-updates via GitHub Releases.',
  },
];