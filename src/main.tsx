import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

if (typeof window !== 'undefined') {
  window.addEventListener(
    'error',
    (event) => {
      if (
        event.message === 'ResizeObserver loop completed with undelivered notifications.' ||
        event.message === 'ResizeObserver loop limit exceeded'
      ) {
        event.stopImmediatePropagation();
        event.preventDefault();
      }
    },
    true
  );

  // Guard Service Worker registration safely for iOS Safari (Private Mode / cross-origin iframes)
  if (import.meta.env.PROD) {
    window.addEventListener('load', () => {
      try {
        if (
          typeof navigator !== 'undefined' &&
          'serviceWorker' in navigator &&
          navigator.serviceWorker &&
          typeof navigator.serviceWorker.register === 'function'
        ) {
          navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
            // Gracefully ignore SecurityError in Safari Private Mode or sandboxed iframes
          });
        }
      } catch {
        // Ignore restricted serviceWorker getter on Safari
      }
    });
  } else {
    // In dev mode, clean up any previously registered dev Service Worker or stale script caches
    try {
      if (
        typeof navigator !== 'undefined' &&
        'serviceWorker' in navigator &&
        navigator.serviceWorker &&
        typeof navigator.serviceWorker.getRegistrations === 'function'
      ) {
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => {
            for (const reg of regs) {
              reg.unregister().catch(() => {});
            }
          })
          .catch(() => {});
      }
      if ('caches' in window && typeof window.caches?.keys === 'function') {
        window.caches
          .keys()
          .then((keys) => {
            for (const key of keys) {
              window.caches.delete(key).catch(() => {});
            }
          })
          .catch(() => {});
      }
    } catch {
      // Ignore restricted dev storage/cache APIs
    }
  }
}

const rootElement = typeof document !== 'undefined' ? document.getElementById('root') : null;
if (rootElement) {
  createRoot(rootElement).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}
