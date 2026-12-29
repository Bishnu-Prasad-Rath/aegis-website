import type { ReactNode } from 'react';
import { domAnimation, LazyMotion } from 'framer-motion';
import { ThemeProvider } from '@/app/providers/ThemeProvider';
import { ErrorBoundary } from '@/components/error/ErrorBoundary';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <ThemeProvider>
        <ErrorBoundary context="AEGIS">{children}</ErrorBoundary>
      </ThemeProvider>
    </LazyMotion>
  );
}
