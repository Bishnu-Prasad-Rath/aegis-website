declare module '*.mdx' {
  import type { ComponentType } from 'react';
  let MDXComponent: ComponentType<any>;
  export default MDXComponent;
  export const meta: {
    title: string;
    description: string;
    category: string;
  };
}

// Vite's import.meta.glob is not part of the standard lib; declare it so the
// dynamic-docs loader in pages/Docs.tsx type-checks cleanly.
declare const glob: <T>(pattern: string) => Record<string, () => Promise<T>>;