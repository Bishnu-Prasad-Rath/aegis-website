export type PlatformOS = 'windows' | 'macos' | 'linux';
export type DetectedOS = PlatformOS;

export interface ReleaseAssetEntry {
  url?: string | null;
  name?: string | null;
  size?: number | null;
  sha256?: string | null;
}

export interface ReleaseManifestPayload {
  version?: string | null;
  tag?: string | null;
  publishedAt?: string | null;
  releaseUrl?: string | null;
  platforms?: {
    windows?: {
      exe?: ReleaseAssetEntry | null;
      msi?: ReleaseAssetEntry | null;
    } | null;
    macos?: {
      arm64?: ReleaseAssetEntry | null;
      universal?: ReleaseAssetEntry | null;
      x64?: ReleaseAssetEntry | null;
    } | null;
    linux?: {
      appimage?: ReleaseAssetEntry | null;
      deb?: ReleaseAssetEntry | null;
      rpm?: ReleaseAssetEntry | null;
    } | null;
  } | null;
}

export interface ReleaseAssetInfo {
  id: string;
  format: string;
  detail: string;
  url: string;
  sizeBytes?: number;
  isDirectAsset: boolean;
}

export interface PlatformDownload {
  os: PlatformOS;
  label: string;
  primaryUrl: string;
  isDirectAsset: boolean;
  assets: ReleaseAssetInfo[];
}

export interface ReleaseInfo {
  version: string;
  tag: string;
  releaseUrl: string;
  releasesUrl: string;
  issuesUrl: string;
  repoUrl: string;
  publishedAt: string | null;
  isLive: boolean;
  downloads: Record<PlatformOS, PlatformDownload>;
}

export const GITHUB_OWNER = 'Bishnu-Prasad-Rath';
export const GITHUB_REPO = 'AEGIS-releases';

export const REPO_URLS = {
  repo: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`,
  releaseManifest: `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/main/release-manifest.json`,
  latestRelease: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`,
  releases: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases`,
  issues: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/issues/new/choose`,
  author: `https://github.com/${GITHUB_OWNER}`,
} as const;

export const FALLBACK_VERSION = '0.1.4';
export const PLATFORM_ORDER: PlatformOS[] = ['windows', 'macos', 'linux'];

export const PLATFORM_LABELS: Record<PlatformOS, string> = {
  windows: 'Windows',
  macos: 'macOS',
  linux: 'Linux',
};

export function detectOS(): DetectedOS | null {
  if (typeof navigator === 'undefined') return null;

  const nav = navigator as Navigator & {
    userAgentData?: { platform?: string };
  };

  const hint = [
    nav.userAgentData?.platform ?? '',
    navigator.userAgent ?? '',
    navigator.platform ?? '',
  ]
    .join(' ')
    .toLowerCase();

  if (/(iphone|ipad|ipod|android)/.test(hint)) return null;
  if (/(mac|darwin)/.test(hint)) return 'macos';
  if (/(linux|x11|ubuntu|fedora|debian|arch)/.test(hint)) return 'linux';
  if (/win/.test(hint)) return 'windows';

  return null;
}

export function formatAssetSize(bytes?: number): string | null {
  if (!bytes || bytes <= 0) return null;
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function resolveUrl(entry: ReleaseAssetEntry | null | undefined, fallback: string): {
  url: string;
  isDirectAsset: boolean;
  sizeBytes?: number;
} {
  const url = entry?.url?.trim();
  const sizeBytes = typeof entry?.size === 'number' && entry.size > 0 ? entry.size : undefined;
  if (url) {
    return { url, isDirectAsset: true, sizeBytes };
  }
  return { url: fallback, isDirectAsset: false, sizeBytes };
}

export function buildReleaseInfo(
  manifest?: ReleaseManifestPayload | null,
  isLive = false
): ReleaseInfo {
  const rawVersion = (manifest?.version ?? manifest?.tag ?? FALLBACK_VERSION).trim();
  const version = rawVersion.replace(/^v/i, '') || FALLBACK_VERSION;
  const tag = `v${version}`;
  const releaseUrl = manifest?.releaseUrl?.trim() || REPO_URLS.latestRelease;

  const win = manifest?.platforms?.windows;
  const mac = manifest?.platforms?.macos;
  const linux = manifest?.platforms?.linux;

  const winExe = resolveUrl(win?.exe, releaseUrl);
  const winMsi = resolveUrl(win?.msi, releaseUrl);
  const winPrimary = win?.exe?.url?.trim()
    ? winExe
    : win?.msi?.url?.trim()
      ? winMsi
      : { url: releaseUrl, isDirectAsset: false };

  const macArm64 = resolveUrl(mac?.arm64 ?? mac?.universal, releaseUrl);
  const macIntel = resolveUrl(mac?.x64 ?? mac?.universal, releaseUrl);
  const macPrimaryUrl =
    mac?.arm64?.url?.trim() ??
    mac?.universal?.url?.trim() ??
    mac?.x64?.url?.trim() ??
    releaseUrl;
  const macPrimaryIsDirect = Boolean(
    mac?.arm64?.url?.trim() || mac?.universal?.url?.trim() || mac?.x64?.url?.trim()
  );

  const linuxAppImage = resolveUrl(linux?.appimage, releaseUrl);
  const linuxDeb = resolveUrl(linux?.deb, releaseUrl);
  const linuxRpm = resolveUrl(linux?.rpm, releaseUrl);
  const linuxPrimary = linux?.appimage?.url?.trim()
    ? linuxAppImage
    : linux?.deb?.url?.trim()
      ? linuxDeb
      : linux?.rpm?.url?.trim()
        ? linuxRpm
        : { url: releaseUrl, isDirectAsset: false };

  return {
    version,
    tag,
    releaseUrl,
    releasesUrl: REPO_URLS.releases,
    issuesUrl: REPO_URLS.issues,
    repoUrl: REPO_URLS.repo,
    publishedAt: manifest?.publishedAt ?? null,
    isLive,
    downloads: {
      windows: {
        os: 'windows',
        label: PLATFORM_LABELS.windows,
        primaryUrl: winPrimary.url,
        isDirectAsset: winPrimary.isDirectAsset,
        assets: [
          {
            id: 'win-exe',
            format: '.exe',
            detail: 'Windows NSIS Installer',
            url: winExe.url,
            sizeBytes: winExe.sizeBytes,
            isDirectAsset: winExe.isDirectAsset,
          },
          {
            id: 'win-msi',
            format: '.msi',
            detail: 'Windows Installer Package',
            url: winMsi.url,
            sizeBytes: winMsi.sizeBytes,
            isDirectAsset: winMsi.isDirectAsset,
          },
        ],
      },
      macos: {
        os: 'macos',
        label: PLATFORM_LABELS.macos,
        primaryUrl: macPrimaryUrl,
        isDirectAsset: macPrimaryIsDirect,
        assets: [
          {
            id: 'mac-arm64',
            format: 'Apple Silicon .dmg',
            detail: 'macOS Apple Silicon Disk Image',
            url: macArm64.url,
            sizeBytes: macArm64.sizeBytes,
            isDirectAsset: macArm64.isDirectAsset,
          },
          {
            id: 'mac-intel',
            format: 'Intel .dmg',
            detail: 'macOS Intel Disk Image',
            url: macIntel.url,
            sizeBytes: macIntel.sizeBytes,
            isDirectAsset: macIntel.isDirectAsset,
          },
        ],
      },
      linux: {
        os: 'linux',
        label: PLATFORM_LABELS.linux,
        primaryUrl: linuxPrimary.url,
        isDirectAsset: linuxPrimary.isDirectAsset,
        assets: [
          {
            id: 'linux-appimage',
            format: '.AppImage',
            detail: 'Portable Linux AppImage',
            url: linuxAppImage.url,
            sizeBytes: linuxAppImage.sizeBytes,
            isDirectAsset: linuxAppImage.isDirectAsset,
          },
          {
            id: 'linux-deb',
            format: '.deb',
            detail: 'Debian / Ubuntu Package',
            url: linuxDeb.url,
            sizeBytes: linuxDeb.sizeBytes,
            isDirectAsset: linuxDeb.isDirectAsset,
          },
          {
            id: 'linux-rpm',
            format: '.rpm',
            detail: 'Fedora / RHEL / openSUSE Package',
            url: linuxRpm.url,
            sizeBytes: linuxRpm.sizeBytes,
            isDirectAsset: linuxRpm.isDirectAsset,
          },
        ],
      },
    },
  };
}

export const FALLBACK_RELEASE: ReleaseInfo = buildReleaseInfo(null, false);
