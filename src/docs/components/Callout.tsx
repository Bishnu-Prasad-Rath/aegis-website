import { ReactNode } from 'react';
import { Info, Lightbulb, AlertTriangle, AlertOctagon, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

type CalloutType = 'note' | 'tip' | 'warning' | 'danger' | 'important';

const config: Record<
  CalloutType,
  { icon: ReactNode; border: string; text: string; label: string }
> = {
  note: {
    icon: <Info className="h-4 w-4" />,
    border: 'border-l-border',
    text: 'text-secondary',
    label: 'Note',
  },
  tip: {
    icon: <Lightbulb className="h-4 w-4" />,
    border: 'border-l-primary',
    text: 'text-primary',
    label: 'Tip',
  },
  warning: {
    icon: <AlertTriangle className="h-4 w-4" />,
    border: 'border-l-accent-amber',
    text: 'text-accent-amber',
    label: 'Warning',
  },
  danger: {
    icon: <AlertOctagon className="h-4 w-4" />,
    border: 'border-l-[rgb(var(--danger))]',
    text: 'text-[rgb(var(--danger))]',
    label: 'Danger',
  },
  important: {
    icon: <Shield className="h-4 w-4" />,
    border: 'border-l-primary',
    text: 'text-primary',
    label: 'Important',
  },
};

export function Callout({
  type = 'note',
  children,
}: {
  type?: CalloutType;
  children: ReactNode;
}) {
  const c = config[type];
  return (
    <div
      className={cn(
        'my-6 flex gap-3 rounded-md border border-border border-l-2 bg-surface p-4',
        c.border
      )}
    >
      <div className={cn('mt-0.5 shrink-0', c.text)}>{c.icon}</div>
      <div className="flex-1 text-sm leading-relaxed text-secondary [&_p]:mb-0 [&_strong]:text-primary">
        <div
          className={cn(
            'mb-1 font-mono text-xs uppercase tracking-widest',
            c.text
          )}
        >
          {c.label}
        </div>
        {children}
      </div>
    </div>
  );
}
