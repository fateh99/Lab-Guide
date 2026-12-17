// Safari / iOS WebKit Safe Storage, Idle Scheduling, Clipboard & Feature-Guard Utilities.
// Prevents SecurityError crashes in Safari Private Browsing / cross-origin iframes by
// automatically falling back to an in-memory RAM Map whenever Web Storage is blocked.

const localMemoryFallback = new Map<string, string>();
const sessionMemoryFallback = new Map<string, string>();

function getNativeStorage(kind: 'localStorage' | 'sessionStorage'): Storage | null {
  try {
    if (typeof window === 'undefined') return null;
    const storage = window[kind];
    if (!storage) return null;
    return storage;
  } catch {
    // Accessing window.localStorage / window.sessionStorage itself throws SecurityError in restricted Safari iframes
    return null;
  }
}

function createSafeStorage(kind: 'localStorage' | 'sessionStorage', memoryMap: Map<string, string>) {
  return {
    getItem(key: string): string | null {
      try {
        const storage = getNativeStorage(kind);
        if (storage) {
          const val = storage.getItem(key);
          if (val !== null) return val;
        }
      } catch {
        // Fallback to RAM cache below
      }
      return memoryMap.has(key) ? memoryMap.get(key)! : null;
    },

    setItem(key: string, value: string): void {
      memoryMap.set(key, value);
      try {
        const storage = getNativeStorage(kind);
        if (storage) {
          storage.setItem(key, value);
        }
      } catch {
        // QuotaExceededError or SecurityError (Safari Private Mode / cross-origin iframe) — safely retained in RAM
      }
    },

    removeItem(key: string): void {
      memoryMap.delete(key);
      try {
        const storage = getNativeStorage(kind);
        if (storage) {
          storage.removeItem(key);
        }
      } catch {
        // Ignore blocked storage removal
      }
    },
  };
}

export const safeLocalStorage = createSafeStorage('localStorage', localMemoryFallback);
export const safeSessionStorage = createSafeStorage('sessionStorage', sessionMemoryFallback);

/**
 * Safari-compatible idle task scheduler.
 * iOS Safari does not implement window.requestIdleCallback; this safely checks for it
 * and falls back to setTimeout(..., delayMs) without throwing.
 */
export function safeScheduleIdle(cb: () => void, delayMs = 100): () => void {
  if (typeof window === 'undefined') return () => {};

  const safeDelay = Math.max(50, delayMs);
  try {
    const win = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if ('requestIdleCallback' in window && typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(
        () => {
          try {
            cb();
          } catch {
            // Isolate deferred callback failures
          }
        },
        { timeout: Math.max(safeDelay, 600) }
      );
      return () => {
        try {
          if ('cancelIdleCallback' in window && typeof win.cancelIdleCallback === 'function') {
            win.cancelIdleCallback(idleId);
          }
        } catch {
          // Ignore cancel error
        }
      };
    }
  } catch {
    // Fall back cleanly to setTimeout
  }

  const timerId = window.setTimeout(() => {
    try {
      cb();
    } catch {
      // Isolate deferred callback failures
    }
  }, safeDelay);
  return () => window.clearTimeout(timerId);
}

/**
 * iOS Safari & iframe-safe clipboard copy helper.
 * Uses navigator.clipboard when available, with a graceful execCommand fallback.
 */
export async function safeCopyToClipboard(text: string): Promise<boolean> {
  if (typeof window === 'undefined' || !text) return false;

  try {
    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy fallback for iOS Safari / iframe restrictions
  }

  try {
    if (typeof document === 'undefined' || !document.body) return false;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Safe check for Web Notification API (missing on iOS Safari outside installed home-screen PWAs).
 */
export function isNotificationApiAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && 'Notification' in window && typeof window.Notification === 'function';
  } catch {
    return false;
  }
}

/**
 * Detects iOS / iPadOS WebKit browsers (Safari, Chrome on iOS, WKWebView).
 */
export function isIOSWebKit(): boolean {
  try {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    const isClassicIOS = /iPad|iPhone|iPod/.test(ua);
    const isIPadOS =
      navigator.platform === 'MacIntel' &&
      typeof navigator.maxTouchPoints === 'number' &&
      navigator.maxTouchPoints > 1;
    return isClassicIOS || isIPadOS;
  } catch {
    return false;
  }
}
