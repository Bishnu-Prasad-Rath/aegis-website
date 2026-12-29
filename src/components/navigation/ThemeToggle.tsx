import { AnimatePresence, m } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useThemeContext } from '@/hooks/useThemeContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useThemeContext();
  const reducedMotion = useReducedMotion();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggleTheme}
      className={cn(
        'relative flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted',
        'hover:text-primary hover:border-muted transition-colors duration-150',
        'outline-none focus-visible:ring-1 focus-visible:ring-accent',
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={theme}
          className="absolute"
          initial={reducedMotion ? false : { opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
        >
          {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </m.span>
      </AnimatePresence>
    </button>
  );
}
