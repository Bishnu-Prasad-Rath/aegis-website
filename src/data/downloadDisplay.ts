import {
  formatAssetSize,
  type PlatformOS,
  type ReleaseAssetInfo,
} from '@/data/release';

export const DOWNLOAD_COLUMNS: PlatformOS[] = ['macos', 'windows', 'linux'];

export interface AssetDisplayMeta {
  label: string;
  ext: string;
  order: number;
}

export const ASSET_META: Record<string, AssetDisplayMeta> = {
  'mac-arm64': { label: 'Apple Silicon', ext: 'dmg', order: 1 },
  'mac-intel': { label: 'Intel', ext: 'dmg', order: 2 },
  'win-exe': { label: 'Installer', ext: 'exe', order: 1 },
  'win-msi': { label: 'Package', ext: 'msi', order: 2 },
  'linux-appimage': { label: 'Any distribution', ext: 'AppImage', order: 1 },
  'linux-deb': { label: 'Debian, Ubuntu', ext: 'deb', order: 2 },
  'linux-rpm': { label: 'Fedora, openSUSE', ext: 'rpm', order: 3 },
};

export function sortAssets(assets: ReleaseAssetInfo[]): ReleaseAssetInfo[] {
  return [...assets].sort(
    (a, b) => (ASSET_META[a.id]?.order ?? 99) - (ASSET_META[b.id]?.order ?? 99)
  );
}

export function formatAssetMeta(asset: ReleaseAssetInfo): string {
  const ext = ASSET_META[asset.id]?.ext ?? asset.format.replace(/^\./, '');
  if (!asset.isDirectAsset) return 'GitHub Releases';
  const size = formatAssetSize(asset.sizeBytes);
  return size ? ext + ', ' + size : ext;
}
