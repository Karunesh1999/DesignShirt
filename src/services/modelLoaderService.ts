import { useGLTF } from '@react-three/drei';
import { MOCKUP_MODELS } from '../data/mockupModels';

/**
 * Local Draco decoder path copied into public/draco/ so Draco-compressed
 * GLB apparel assets decode reliably offline and without external CDN failures.
 */
export const LOCAL_DRACO_PATH = '/draco/';

const preloadedUrls = new Set<string>();

/** Preloads a single GLB model by URL (idempotent). */
export function preloadModelUrl(url: string, draco = false): void {
  if (preloadedUrls.has(url)) return;
  preloadedUrls.add(url);
  try {
    useGLTF.preload(url, draco ? LOCAL_DRACO_PATH : undefined);
  } catch {
    preloadedUrls.delete(url);
  }
}

/** Preloads the default Classic T-shirt immediately so /studio opens fast. */
export function preloadDefaultModels(): void {
  const classic = MOCKUP_MODELS['classic-tshirt'];
  if (classic) {
    preloadModelUrl(classic.url, classic.draco);
  }
}

/** Clears cached GLB entries for memory recovery if needed. */
export function clearModelCache(url: string): void {
  preloadedUrls.delete(url);
  useGLTF.clear(url);
}
