import { useEffect, useState } from 'react';
import { RESPONSIVE_MOBILE_MAX_WIDTH } from '../utils/viewportConstants';

export interface ResponsiveViewportState {
  width: number;
  height: number;
  isMobile: boolean; // width <= 768px
  isDesktop: boolean; // width > 768px
  isPortrait: boolean;
  aspect: number;
  targetPixelRatio: number; // 1.0 on Mobile (<=768px), up to 2.0 on Desktop (>768px)
}

function readViewportState(): ResponsiveViewportState {
  if (typeof window === 'undefined') {
    return {
      width: 1280,
      height: 800,
      isMobile: false,
      isDesktop: true,
      isPortrait: false,
      aspect: 1.6,
      targetPixelRatio: 1,
    };
  }
  const width = window.innerWidth;
  let height = window.innerHeight || 1;
  try {
    if (window.visualViewport && window.visualViewport.height > 0) {
      height = Math.round(window.visualViewport.height);
    }
  } catch {
    // Fallback to window.innerHeight
  }
  const isMobile = width <= RESPONSIVE_MOBILE_MAX_WIDTH;
  const dpr = window.devicePixelRatio || 1;
  return {
    width,
    height,
    isMobile,
    isDesktop: !isMobile,
    isPortrait: height > width,
    aspect: width / height,
    targetPixelRatio: isMobile ? 1.0 : Math.min(dpr, 2.0),
  };
}

/**
 * Single-codebase unified viewport hook synced to `window.resize`, `orientationchange`,
 * and iOS Safari `visualViewport` bar transitions.
 * Guarantees exact 768px threshold (`<= 768px` Mobile, `> 768px` Desktop).
 */
export function useResponsiveViewport(): ResponsiveViewportState {
  const [state, setState] = useState<ResponsiveViewportState>(() => readViewportState());

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId: number | null = null;
    let timerId: number | null = null;

    const update = () => {
      rafId = null;
      timerId = null;
      const next = readViewportState();
      setState((prev) => {
        if (
          prev.width === next.width &&
          prev.height === next.height &&
          prev.isMobile === next.isMobile &&
          prev.targetPixelRatio === next.targetPixelRatio
        ) {
          return prev;
        }
        return next;
      });
    };

    const scheduleUpdate = () => {
      if (typeof window.requestAnimationFrame === 'function') {
        if (rafId !== null) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(update);
      } else {
        if (timerId !== null) window.clearTimeout(timerId);
        timerId = window.setTimeout(update, 60);
      }
    };

    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('orientationchange', scheduleUpdate);
    const vv = window.visualViewport;
    try {
      vv?.addEventListener?.('resize', scheduleUpdate);
    } catch {
      // Ignore unsupported visualViewport listeners
    }
    update();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (timerId !== null) window.clearTimeout(timerId);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('orientationchange', scheduleUpdate);
      try {
        vv?.removeEventListener?.('resize', scheduleUpdate);
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  return state;
}
