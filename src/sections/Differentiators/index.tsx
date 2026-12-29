import type { ReactNode } from 'react';

interface ComparisonRow {
  subsystem: string;
  electron: string;
  aegis: ReactNode;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    subsystem: 'Core Runtime',
    electron: 'Bundled Chromium + Node.js runtime per window, high idle RAM',
    aegis: 'Compiled Rust + Tokio async engine with native OS WebView2 / WebKit',
  },
  {
    subsystem: 'Project Switching',
    electron: 'Shared global tabs and shell state bleeding across repos',
    aegis: (
      <>
        Isolated <strong className="font-medium text-primary">Spaces</strong>{' '}
        with scoped file trees, tab bars, working directories, and LSP sessions
      </>
    ),
  },
  {
    subsystem: 'Terminal Rendering',
    electron: 'DOM/canvas bottlenecks on heavy logs; resize flicker',
    aegis: (
      <>
        <strong className="font-medium text-primary">xterm.js WebGL2</strong>{' '}
        glyph renderer + native ConPTY/PTY +{' '}
        <strong className="font-medium text-primary">
          dGPU / iGPU adapter selection
        </strong>
      </>
    ),
  },
  {
    subsystem: 'Language Intelligence',
    electron: 'Manual PATH debugging and fragile plugin extensions',
    aegis: (
      <>
        Built-in{' '}
        <strong className="font-medium text-primary">LSP Supervisor</strong> for
        16 servers with diagnostic minimap, path tracing &amp; Set Path overrides
      </>
    ),
  },
  {
    subsystem: 'Source Control',
    electron: 'Separate Git desktop client or flat CLI logs',
    aegis: (
      <>
        Native <code className="font-mono text-xs text-primary">git2</code>{' '}
        metro-rail Commit Graph,{' '}
        <code className="font-mono text-xs text-primary">Shift+Click</code>{' '}
        range staging &amp; in-tab syntax diffs
      </>
    ),
  },
  {
    subsystem: 'Performance & Run',
    electron: 'External profilers, live servers & CLI load scripts',
    aegis: (
      <>
        Integrated{' '}
        <strong className="font-medium text-primary">Observatory</strong> with
        hardware telemetry, Web Vitals, 4-phase HTTP load runner &amp; one-click
        file/HTML execution
      </>
    ),
  },
  {
    subsystem: '3D Asset Studio',
    electron: 'External viewers, manual glTF pipelines & guesswork for AI edits',
    aegis: (
      <>
        Lazy-loaded{' '}
        <strong className="font-medium text-primary">3D Model Studio</strong>{' '}
        with WebGPU/Three.js, live{' '}
        <code className="font-mono text-xs text-primary">SkinnedMesh</code>{' '}
        motion bounds, 4-view AI blueprints &amp; Meshopt/WebP export
      </>
    ),
  },
];

export function DifferentiatorsSection() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="border-t border-border/65 bg-aegis-band"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 xl:border-x xl:border-border/55">
        <h2
          id="architecture-heading"
          className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
        >
          Why a lightweight native architecture matters
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-secondary">
          Traditional Electron IDEs spin up multiple browser processes and still
          leave you juggling separate terminals, Git GUIs, and load-testing
          scripts. AEGIS compiles the entire daily workflow into one native
          workspace.
        </p>

        <div className="mt-12 overflow-hidden rounded-xl border border-border bg-surface/75">
          <table className="w-full border-collapse text-left">
            <thead className="hidden border-b border-border bg-elevated/45 md:table-header-group">
              <tr>
                <th
                  scope="col"
                  className="w-1/4 px-5 py-3.5 font-mono text-xs font-normal text-muted"
                >
                  Subsystem
                </th>
                <th
                  scope="col"
                  className="w-1/3 px-5 py-3.5 font-mono text-xs font-normal text-muted"
                >
                  Typical Electron IDE
                </th>
                <th
                  scope="col"
                  className="w-5/12 px-5 py-3.5 font-mono text-xs font-normal text-primary"
                >
                  AEGIS Native Workspace
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.subsystem}
                  className="flex flex-col gap-3 px-5 py-5 transition-colors hover:bg-elevated/45 md:table-row md:p-0"
                >
                  <th
                    scope="row"
                    className="block align-top font-mono text-xs font-medium text-primary sm:text-sm md:table-cell md:w-1/4 md:px-5 md:py-5"
                  >
                    {row.subsystem}
                  </th>
                  <td className="block align-top md:table-cell md:w-1/3 md:px-5 md:py-5">
                    <span className="mb-1 block font-mono text-[11px] text-muted md:hidden">
                      Typical Electron IDE
                    </span>
                    <p className="text-sm leading-relaxed text-muted">
                      {row.electron}
                    </p>
                  </td>
                  <td className="block align-top md:table-cell md:w-5/12 md:px-5 md:py-5">
                    <span className="mb-1 block font-mono text-[11px] text-secondary md:hidden">
                      AEGIS Native Workspace
                    </span>
                    <p className="text-sm leading-relaxed text-primary/90">
                      {row.aegis}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}