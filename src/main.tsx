import { StrictMode, type ComponentType } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';

if (import.meta.env.DEV && window.parent !== window) {
  const sync = () =>
    window.parent.postMessage({ type: 'aegis-preview-url', url: window.location.href }, '*');
  const origPush = history.pushState.bind(history);
  const origReplace = history.replaceState.bind(history);
  history.pushState = (...args: Parameters<History['pushState']>) => {
    origPush(...args);
    sync();
  };
  history.replaceState = (...args: Parameters<History['replaceState']>) => {
    origReplace(...args);
    sync();
  };
  window.addEventListener('popstate', sync);
  window.addEventListener('hashchange', sync);
  sync();
}

async function bootstrap() {
  const rootEl = document.getElementById('root')!;
  const pathname = window.location.pathname;
  let DocsComponent: ComponentType | undefined;
  let NotFoundComponent: ComponentType | undefined;

  if (pathname === '/docs' || pathname.startsWith('/docs/')) {
    const slug =
      pathname.replace(/^\/docs\/?/, '').replace(/\/$/, '') || 'introduction';
    const [{ Docs }, { preloadDoc }] = await Promise.all([
      import('@/pages/Docs'),
      import('@/docs/docCache'),
    ]);
    await preloadDoc(slug);
    DocsComponent = Docs;
  } else if (pathname !== '/' && pathname !== '') {
    const { NotFound } = await import('@/pages/NotFound');
    NotFoundComponent = NotFound;
  }

  const app = (
    <StrictMode>
      <BrowserRouter>
        <App DocsComponent={DocsComponent} NotFoundComponent={NotFoundComponent} />
      </BrowserRouter>
    </StrictMode>
  );

  if (rootEl.hasChildNodes()) {
    hydrateRoot(rootEl, app);
  } else {
    createRoot(rootEl).render(app);
  }
}

void bootstrap();
