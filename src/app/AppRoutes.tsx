import { lazy, Suspense, type ComponentType } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Home } from '@/pages/Home';

const LazyDocs = lazy(() =>
  import('@/pages/Docs').then((m) => ({ default: m.Docs }))
);
const LazyNotFound = lazy(() =>
  import('@/pages/NotFound').then((m) => ({ default: m.NotFound }))
);

export interface AppRoutesProps {
  DocsComponent?: ComponentType;
  NotFoundComponent?: ComponentType;
}

export function AppRoutes({
  DocsComponent,
  NotFoundComponent,
}: AppRoutesProps) {
  const docsElement = DocsComponent ? (
    <DocsComponent />
  ) : (
    <Suspense fallback={<RouteFallback />}>
      <LazyDocs />
    </Suspense>
  );

  const notFoundElement = NotFoundComponent ? (
    <NotFoundComponent />
  ) : (
    <Suspense fallback={<RouteFallback />}>
      <LazyNotFound />
    </Suspense>
  );

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/docs" element={docsElement} />
      <Route path="/docs/:slug" element={docsElement} />
      <Route path="*" element={notFoundElement} />
    </Routes>
  );
}

function RouteFallback() {
  return <div className="min-h-screen bg-base" aria-hidden="true" />;
}
