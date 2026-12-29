import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CapabilityCell {
  title: string;
  body: ReactNode;
  linkLabel: string;
  to: string;
}

const CAPABILITY_CELLS: CapabilityCell[] = [
  {
    title: 'Isolated Spaces & Glassmorphic Command Palette',
    body: (
      <>
        Keep every project&apos;s file tree, editor tabs, terminal cwd, and LSP
        context strictly isolated. Jump across commands (
        <code className="font-mono text-xs text-primary">Ctrl+Shift+P</code>),
        files (<code className="font-mono text-xs text-primary">Ctrl+P</code>),
        and workspace text (
        <code className="font-mono text-xs text-primary">Ctrl+Shift+F</code>)
        from one frosted-glass palette.
      </>
    ),
    linkLabel: 'Read the Spaces and isolation guide',
    to: '/docs/spaces',
  },
  {
    title: '16 Managed Language Servers & Diagnostic Minimap',
    body: (
      <>
        Built-in supervision for{' '}
        <code className="font-mono text-xs text-primary">TypeScript</code>,{' '}
        <code className="font-mono text-xs text-primary">Rust</code>,{' '}
        <code className="font-mono text-xs text-primary">C/C++</code>,{' '}
        <code className="font-mono text-xs text-primary">Python</code>,{' '}
        <code className="font-mono text-xs text-primary">Go</code>,{' '}
        <code className="font-mono text-xs text-primary">Java</code>,{' '}
        <code className="font-mono text-xs text-primary">C#</code>,{' '}
        <code className="font-mono text-xs text-primary">HTML</code>,{' '}
        <code className="font-mono text-xs text-primary">CSS</code>,{' '}
        <code className="font-mono text-xs text-primary">JSON</code>,{' '}
        <code className="font-mono text-xs text-primary">TOML</code>,{' '}
        <code className="font-mono text-xs text-primary">YAML</code>,{' '}
        <code className="font-mono text-xs text-primary">Tailwind</code>,{' '}
        <code className="font-mono text-xs text-primary">Bash</code>,{' '}
        <code className="font-mono text-xs text-primary">Markdown</code>, and{' '}
        <code className="font-mono text-xs text-primary">Dockerfile</code>—with
        path tracing, 1-click sandbox install, and a click-to-jump error rail on
        the minimap.
      </>
    ),
    linkLabel: 'Read the Editor and 16-LSP guide',
    to: '/docs/editor-and-lsp',
  },
  {
    title: 'WebGL2 Terminal, One-Click Runner & GPU Control',
    body: (
      <>
        Native ConPTY / PTY sessions across PowerShell, CMD, Git Bash, WSL, Zsh,
        Bash, and Fish with custom{' '}
        <code className="font-mono text-xs text-primary">KEY=VALUE</code>{' '}
        environment injection, one-click file &amp;{' '}
        <code className="font-mono text-xs text-primary">.html</code> live
        localhost running, and Windows ANGLE D3D11 adapter selection (
        <code className="font-mono text-xs text-primary">Auto</code>,{' '}
        <code className="font-mono text-xs text-primary">dGPU</code>,{' '}
        <code className="font-mono text-xs text-primary">iGPU</code>).
      </>
    ),
    linkLabel: 'Read the WebGL2 terminal and GPU guide',
    to: '/docs/terminal',
  },
  {
    title: 'Unified Theme JSON, Vim Mode & Local Diagnostics',
    body: (
      <>
        Curated dark and light palettes, independent editor syntax themes, live
        unified{' '}
        <code className="font-mono text-xs text-primary">
          app + editor + terminal
        </code>{' '}
        Theme JSON edited directly inside CodeMirror 6, wallpaper glassmorphism,
        Vim mode, custom keybinding recorder, and 1-click diagnostic export.
      </>
    ),
    linkLabel: 'Read the Themes and customization guide',
    to: '/docs/customization',
  },
];

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-border/65 bg-aegis-band"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 xl:border-x xl:border-border/55">
        <h2
          id="capabilities-heading"
          className="mb-12 text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
        >
          Built for precision at every layer
        </h2>

        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-border bg-surface/50 md:grid-cols-2">
          {CAPABILITY_CELLS.map((cell, idx) => (
            <div
              key={cell.title}
              className={cn(
                'flex flex-col justify-between gap-6 p-6 transition-colors duration-150 hover:bg-elevated/45 sm:p-8',
                idx % 2 === 0 && 'md:border-r md:border-border',
                idx < 2 && 'border-b border-border',
                idx === 2 && 'border-b border-border md:border-b-0'
              )}
            >
              <div>
                <h3 className="text-base font-semibold tracking-tight text-primary">
                  {cell.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                  {cell.body}
                </p>
              </div>

              <Link
                to={cell.to}
                className="group inline-flex w-fit items-center gap-1.5 rounded font-mono text-xs text-secondary transition-colors duration-150 hover:text-primary outline-none focus-visible:ring-1 focus-visible:ring-accent"
              >
                <span>{cell.linkLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}