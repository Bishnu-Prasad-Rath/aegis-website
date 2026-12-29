import { cn } from '@/lib/utils';

export function AegisMark({ className }: { className?: string }) {
  return (
    <img
      src="/app-icon.png"
      alt=""
      aria-hidden="true"
      width={24}
      height={24}
      draggable={false}
      className={cn('h-6 w-6 shrink-0 select-none object-contain', className)}
    />
  );
}
