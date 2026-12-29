import { Download } from 'lucide-react';
import { useLatestRelease } from '@/hooks/useLatestRelease';
import { cn } from '@/lib/utils';

interface DownloadButtonProps {
  className?: string;
}

export function DownloadButton({ className }: DownloadButtonProps) {
  const { release, currentDownload } = useLatestRelease();
  const label = currentDownload
    ? `Download for ${currentDownload.label}`
    : 'Download AEGIS';
  const href = currentDownload?.primaryUrl ?? release.releaseUrl;
  const isDirectAsset = currentDownload?.isDirectAsset ?? false;

  return (
    <a
      href={href}
      target={isDirectAsset ? undefined : '_blank'}
      rel={isDirectAsset ? undefined : 'noopener noreferrer'}
      aria-label={`${label} (${release.tag})`}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium',
        'btn-mono-primary transition-colors duration-150',
        'outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base',
        className
      )}
    >
      <span>{label}</span>
      <Download
        className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
