import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductStage } from '@/components/visual/ProductStage';

const BREAKDOWN = [
  {
    title: 'WebGPU, Three.js & Spline Viewport',
    description:
      'Inspect .glb, .gltf, .obj, .stl, .fbx, Spline URLs, and live editable .aegis3d.json or Pipe DSL scenes in a lazy-loaded native viewport.',
  },
  {
    title: 'Live Dimensions & Motion Envelopes',
    description:
      'Calibrated floor grid, real-time L × H × B screen-space rails, automatic shape/part counting, and deformed SkinnedMesh clip motion envelopes.',
  },
  {
    title: '4-View AI Blueprints & Web Export',
    description:
      'Export 4-view orthographic blueprint PNGs with numbered BOM callouts, enriched .manifest.json context for AI agents, and Meshopt + WebP web builds.',
  },
];

export function Studio3DShowcaseSection() {
  return (
    <section
      id="studio-3d"
      aria-labelledby="studio-3d-heading"
      className="overflow-x-clip border-t border-border/65 bg-base"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 xl:border-x xl:border-border/55">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="studio-3d-heading"
              className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
            >
              Built-in 3D Model Studio for web and AI workflows
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary">
              Inspect PBR assets, scrub skeletal animations with live deformed
              bounds, optimize models for the web, and export 4-view engineering
              blueprints right beside your source code.
            </p>
          </div>

          <Link
            to="/docs/studio-3d"
            className="group inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md border border-border bg-surface/80 px-3.5 py-2 font-mono text-xs text-secondary transition-colors duration-150 hover:border-muted hover:text-primary outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <span>Read 3D Studio guide</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ProductStage
          src="/screenshots/studio-3d.webp"
          alt="AEGIS Terminal 3D Model Studio showing a Three.js WebGPU viewport, scene graph hierarchy, live calibrated dimension rails, and geometry telemetry inspector"
          caption="3D Model Studio — live calibrated measurements, scene hierarchy, skeletal clip scrubber, and Web Export inspector"
        />

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-border/60 pt-8 md:grid-cols-3">
          {BREAKDOWN.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold tracking-tight text-primary">
                {col.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {col.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}