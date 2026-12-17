import { useEffect, RefObject } from 'react';

/**
 * Checks whether the user prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  try {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/**
 * Lenis-inspired lightweight smooth wheel inertia hook for scrollable containers.
 * - Uses native touch scrolling on mobile/touchscreens for 0ms input lag and full native momentum.
 * - Applies smooth damped RAF wheel interpolation on desktop pointer/wheel devices.
 * - Automatically yields to WebGL <canvas>, [data-lenis-prevent], and nested scrollable panes.
 */
export function useLenisSmoothScroll(
  containerRef: RefObject<HTMLElement | null>,
  options: {
    damping?: number;
    wheelMultiplier?: number;
    enabled?: boolean;
  } = {}
) {
  const { damping = 0.13, wheelMultiplier = 0.95, enabled = true } = options;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !enabled) return;
    if (prefersReducedMotion()) return;

    // Leave mobile/coarse pointers strictly on native inertial scrolling
    let isCoarsePointer = false;
    try {
      isCoarsePointer =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        (window.matchMedia('(pointer: coarse)').matches ||
          (window.matchMedia('(any-pointer: coarse)').matches &&
            !window.matchMedia('(hover: hover)').matches));
    } catch {
      isCoarsePointer = false;
    }
    if (isCoarsePointer) return;

    let rafId: number | null = null;
    let targetY = el.scrollTop;
    let currentY = el.scrollTop;
    let isAnimating = false;

    const stopAnimation = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      isAnimating = false;
    };

    const tick = () => {
      if (typeof document !== 'undefined' && document.hidden) {
        stopAnimation();
        return;
      }
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.45) {
        el.scrollTop = targetY;
        currentY = targetY;
        stopAnimation();
        return;
      }

      currentY += diff * damping;
      el.scrollTop = currentY;
      rafId = requestAnimationFrame(tick);
    };

    const canScrollNested = (node: HTMLElement | null): boolean => {
      let cur = node;
      while (cur && cur !== el) {
        if (cur.tagName === 'CANVAS' || cur.hasAttribute('data-lenis-prevent')) {
          return true;
        }
        const cls = cur.classList;
        if (
          (cur.hasAttribute('data-scrollable') ||
            cls.contains('overflow-y-auto') ||
            cls.contains('overflow-auto') ||
            cls.contains('overflow-y-scroll') ||
            cls.contains('overflow-scroll')) &&
          cur.scrollHeight > cur.clientHeight + 2
        ) {
          return true;
        }
        cur = cur.parentElement;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      // Ignore horizontal-dominant wheel gestures
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const targetEl = e.target as HTMLElement | null;
      if (canScrollNested(targetEl)) return;

      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 1) return;

      e.preventDefault();

      // Normalize delta across pixel / line / page modes
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 18;
      else if (e.deltaMode === 2) delta *= el.clientHeight;

      if (!isAnimating) {
        currentY = el.scrollTop;
        targetY = el.scrollTop;
      }

      targetY = Math.max(0, Math.min(maxScroll, targetY + delta * wheelMultiplier));

      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onNativeScroll = () => {
      // Sync targets if user drags the native scrollbar or hits Home/End/PageDown
      if (!isAnimating) {
        currentY = el.scrollTop;
        targetY = el.scrollTop;
      }
    };

    const onPointerDown = () => {
      stopAnimation();
      currentY = el.scrollTop;
      targetY = el.scrollTop;
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopAnimation();
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('scroll', onNativeScroll, { passive: true });
    el.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stopAnimation();
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('scroll', onNativeScroll);
      el.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [containerRef, damping, wheelMultiplier, enabled]);
}

/**
 * Horizontal smooth wheel & momentum scroll helper for horizontal tab/filter strips.
 * Preserves 100% native touch swipe responsiveness on mobile devices while converting
 * desktop mouse wheel into smooth damped horizontal glide.
 */
export function useHorizontalSmoothScroll(stripRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = stripRef.current;
    if (!el || prefersReducedMotion()) return;

    const isCoarsePointer =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      (window.matchMedia('(pointer: coarse)').matches ||
        (window.matchMedia('(any-pointer: coarse)').matches &&
          !window.matchMedia('(hover: hover)').matches));
    if (isCoarsePointer) return;

    let rafId: number | null = null;
    let targetX = el.scrollLeft;
    let currentX = el.scrollLeft;
    let isAnimating = false;

    const stop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      isAnimating = false;
    };

    const tick = () => {
      if (typeof document !== 'undefined' && document.hidden) {
        stop();
        return;
      }
      const diff = targetX - currentX;
      if (Math.abs(diff) < 0.4) {
        el.scrollLeft = targetX;
        currentX = targetX;
        stop();
        return;
      }
      currentX += diff * 0.16;
      el.scrollLeft = currentX;
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      const maxHorizontal = el.scrollWidth - el.clientWidth;
      if (maxHorizontal <= 2) return;

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 0.5) return;

      e.preventDefault();
      if (!isAnimating) {
        currentX = el.scrollLeft;
        targetX = el.scrollLeft;
      }

      // RTL scrollLeft compatibility across Chromium/Firefox/Safari without per-event getComputedStyle
      const isRtl =
        el.dir === 'rtl' ||
        (el.closest('[dir]')?.getAttribute('dir') ?? document.documentElement.dir) === 'rtl';
      const minX = isRtl ? -maxHorizontal : 0;
      const maxX = isRtl ? maxHorizontal : maxHorizontal;
      const signedDelta = isRtl ? -delta : delta;

      targetX = Math.max(minX, Math.min(maxX, targetX + signedDelta * 0.9));
      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      stop();
      el.removeEventListener('wheel', onWheel);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [stripRef]);
}
