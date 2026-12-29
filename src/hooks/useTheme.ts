import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';

export type Theme = 'dark' | 'light';
export const THEME_STORAGE_KEY = 'aegis-theme';

function readDomTheme(): Theme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme;
    if (attr === 'light' || attr === 'dark') return attr;
  }
  return 'dark';
}

function syncThemeColorMeta(next: Theme): void {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', next === 'light' ? '#FAFAFA' : '#09090B');
  }
}

const subscribeNoop = () => () => {};

export function useTheme() {
  const hydratedDomTheme = useSyncExternalStore<Theme>(
    subscribeNoop,
    readDomTheme,
    () => 'dark'
  );
  const [overrideTheme, setOverrideTheme] = useState<Theme | null>(null);
  const theme = overrideTheme ?? hydratedDomTheme;

  const applyTheme = useCallback((next: Theme) => {
    const root = document.documentElement;
    root.dataset.themeSwitching = 'true';
    root.dataset.theme = next;
    syncThemeColorMeta(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable — theme still applies for this session */
    }
    window.setTimeout(() => {
      delete root.dataset.themeSwitching;
    }, 260);
    setOverrideTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, applyTheme]);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (stored === 'light' || stored === 'dark') return;

    const mql = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e: MediaQueryListEvent) => {
      const next: Theme = e.matches ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      syncThemeColorMeta(next);
      setOverrideTheme(next);
    };
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return { theme, toggleTheme };
}