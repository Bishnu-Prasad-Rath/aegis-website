import { useEffect, useState } from 'react';
import {
  buildReleaseInfo,
  detectOS,
  FALLBACK_RELEASE,
  REPO_URLS,
  type DetectedOS,
  type PlatformDownload,
  type ReleaseInfo,
  type ReleaseManifestPayload,
} from '@/data/release';

const CACHE_KEY = 'aegis_release_manifest_v1';
const CACHE_TTL_MS = 5 * 60 * 1000;

interface CachedManifestEntry {
  timestamp: number;
  release: ReleaseInfo;
}

let inFlightManifest: Promise<ReleaseInfo> | null = null;

function readCachedManifest(): { release: ReleaseInfo; fresh: boolean } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedManifestEntry;
    if (!parsed?.release?.version || typeof parsed.timestamp !== 'number') {
      return null;
    }
    const fresh = Date.now() - parsed.timestamp < CACHE_TTL_MS;
    return { release: parsed.release, fresh };
  } catch {
    return null;
  }
}

function writeCachedManifest(release: ReleaseInfo): void {
  if (typeof window === 'undefined') return;
  try {
    const entry: CachedManifestEntry = { timestamp: Date.now(), release };
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    /* sessionStorage unavailable */
  }
}

async function fetchReleaseManifest(): Promise<ReleaseInfo> {
  if (inFlightManifest) return inFlightManifest;

  inFlightManifest = (async () => {
    try {
      const response = await fetch(REPO_URLS.releaseManifest);
      if (!response.ok) return FALLBACK_RELEASE;
      const payload = (await response.json()) as ReleaseManifestPayload;
      const info = buildReleaseInfo(payload, true);
      writeCachedManifest(info);
      return info;
    } catch {
      return FALLBACK_RELEASE;
    } finally {
      inFlightManifest = null;
    }
  })();

  return inFlightManifest;
}

export function useLatestRelease() {
  // Always initialize identically for SSR and initial client hydration.
  const [os, setOs] = useState<DetectedOS | null>(null);
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);

  useEffect(() => {
    let cancelled = false;
    const detected = detectOS();
    const cached = readCachedManifest();

    Promise.resolve().then(() => {
      if (cancelled) return;
      if (detected) setOs(detected);
      if (cached?.release) setRelease(cached.release);
    });

    if (!cached?.fresh) {
      fetchReleaseManifest().then((next) => {
        if (!cancelled && next.isLive) {
          setRelease(next);
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const currentDownload: PlatformDownload | null = os
    ? release.downloads[os]
    : null;

  return {
    release,
    os,
    currentDownload,
  };
}
