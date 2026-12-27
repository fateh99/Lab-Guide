const CHUNK_RELOAD_KEY = 'labguide_chunk_reload_at';
const CHUNK_RELOAD_COOLDOWN_MS = 30_000;

const CHUNK_ERROR_PATTERNS = [
  'ChunkLoadError',
  'Loading chunk',
  'Failed to fetch dynamically imported module',
  'error loading dynamically imported module',
  'Importing a module script failed',
  'Unable to preload CSS',
];

export function isChunkLoadError(error: unknown): boolean {
  if (!error) return false;
  const message =
    typeof error === 'string'
      ? error
      : error instanceof Error
      ? `${error.name} ${error.message}`
      : typeof error === 'object' && 'message' in error
      ? String((error as { message?: unknown }).message ?? '')
      : '';
  return CHUNK_ERROR_PATTERNS.some((pattern) =>
    message.toLowerCase().includes(pattern.toLowerCase())
  );
}

function canAttemptChunkReload(): boolean {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return false;
    const lastRaw = window.sessionStorage.getItem(CHUNK_RELOAD_KEY);
    if (!lastRaw) return true;
    const lastTs = Number(lastRaw);
    if (!Number.isFinite(lastTs)) return true;
    return Date.now() - lastTs > CHUNK_RELOAD_COOLDOWN_MS;
  } catch {
    return false;
  }
}

function markChunkReloadAttempt(): void {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
    }
  } catch {
    // Ignore storage restriction in Safari Private Mode / sandboxed iframes
  }
}

/**
 * Unregisters service workers and clears Cache Storage (non-blocking) before reloading,
 * guaranteeing recovery from stale chunk manifests after a new deployment.
 */
export async function clearCachesAndReload(): Promise<void> {
  try {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && navigator.serviceWorker) {
      const regs = await Promise.race([
        navigator.serviceWorker.getRegistrations(),
        new Promise<readonly ServiceWorkerRegistration[]>((resolve) =>
          window.setTimeout(() => resolve([]), 1500)
        ),
      ]);
      await Promise.allSettled(regs.map((r) => r.unregister()));
    }
  } catch {
    // Ignore restricted serviceWorker APIs
  }

  try {
    if (typeof window !== 'undefined' && 'caches' in window && window.caches) {
      const keys = await Promise.race([
        window.caches.keys(),
        new Promise<string[]>((resolve) => window.setTimeout(() => resolve([]), 1500)),
      ]);
      await Promise.allSettled(keys.map((k) => window.caches.delete(k)));
    }
  } catch {
    // Ignore restricted Cache Storage APIs
  }

  try {
    if (typeof window !== 'undefined' && window.location) {
      window.location.reload();
    }
  } catch {
    // Ignore reload error
  }
}

/**
 * Performs a single safe reload when a lazy chunk fails to load (e.g. after a fresh deploy).
 * Returns true if a reload was initiated.
 */
export function trySafeChunkReload(): boolean {
  if (!canAttemptChunkReload()) return false;
  markChunkReloadAttempt();
  void clearCachesAndReload();
  return true;
}
