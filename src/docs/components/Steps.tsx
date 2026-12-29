import { type ReactNode } from 'react';

export function Steps({ children }: { children: ReactNode }) {
  return (
    <div className="mdx-steps my-7 ml-3.5 space-y-7 border-l border-border pl-7">
      {children}
    </div>
  );
}

export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mdx-step relative">
      <span
        aria-hidden="true"
        className="mdx-step-badge absolute -left-[41px] top-0 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface font-mono text-xs font-medium text-primary"
      />
      <div className="mb-2 text-base font-medium tracking-tight text-primary">
        {title}
      </div>
      <div className="text-sm leading-relaxed text-secondary [&>p]:mb-3 [&>p:last-child]:mb-0 [&>ul]:mb-3 [&>ul:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}
