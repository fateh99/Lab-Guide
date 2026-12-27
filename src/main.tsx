import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { trySafeChunkReload } from './utils/chunkRecovery.ts';
import './index.css';

if (typeof window !== 'undefined') {
  // Recover once from stale hashed lazy chunks after a new deployment
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    trySafeChunkReload();
  });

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
          const hadController = Boolean(navigator.serviceWorker.controller);
          let hasShownUpdateBanner = false;

          const showPwaUpdateBanner = () => {
            if (hasShownUpdateBanner || typeof document === 'undefined' || !document.body) return;
            hasShownUpdateBanner = true;

            const isEn = document.documentElement.lang === 'en';
            const isDark = document.documentElement.classList.contains('dark');
            const banner = document.createElement('div');
            banner.id = 'pwa-update-banner';
            banner.setAttribute('role', 'status');
            banner.setAttribute('aria-live', 'polite');
            banner.dir = isEn ? 'ltr' : 'rtl';
            banner.style.cssText = [
              'position:fixed',
              'left:50%',
              'bottom:max(16px, env(safe-area-inset-bottom))',
              'transform:translateX(-50%)',
              'z-index:9999',
              'display:flex',
              'align-items:center',
              'gap:8px',
              'max-width:calc(100vw - 24px)',
              'padding:8px 10px 8px 14px',
              'border-radius:14px',
              `background:${isDark ? '#0f172a' : '#ffffff'}`,
              `color:${isDark ? '#f8fafc' : '#0f172a'}`,
              `border:1px solid ${isDark ? 'rgba(45,212,191,0.45)' : 'rgba(13,148,136,0.35)'}`,
              'box-shadow:0 10px 28px rgba(15,23,42,0.22)',
              'font-family:"IBM Plex Sans Arabic",Arial,sans-serif',
              'font-size:12px',
              'font-weight:700',
            ].join(';');

            const actionBtn = document.createElement('button');
            actionBtn.type = 'button';
            actionBtn.textContent = isEn
              ? 'New version available — Tap to update'
              : 'توفّرت نسخة جديدة — اضغط للتحديث';
            actionBtn.style.cssText = [
              'background:transparent',
              'border:0',
              'padding:2px 4px',
              'margin:0',
              'color:inherit',
              'font:inherit',
              'cursor:pointer',
              'white-space:nowrap',
            ].join(';');
            actionBtn.addEventListener('click', () => {
              window.location.reload();
            });

            const closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.setAttribute('aria-label', isEn ? 'Dismiss' : 'إغلاق');
            closeBtn.textContent = '×';
            closeBtn.style.cssText = [
              'background:transparent',
              'border:0',
              'padding:0 4px',
              'margin:0',
              `color:${isDark ? '#94a3b8' : '#64748b'}`,
              'font-size:16px',
              'line-height:1',
              'cursor:pointer',
            ].join(';');
            closeBtn.addEventListener('click', () => {
              banner.remove();
            });

            banner.appendChild(actionBtn);
            banner.appendChild(closeBtn);
            document.body.appendChild(banner);
          };

          if (hadController && typeof navigator.serviceWorker.addEventListener === 'function') {
            navigator.serviceWorker.addEventListener('controllerchange', showPwaUpdateBanner);
          }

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
