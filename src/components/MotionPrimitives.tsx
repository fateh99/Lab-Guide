import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../hooks/useMotionPrimitives';

/* =========================================================================
   1. SPOTLIGHT / GLOW BORDER CARD (React-Bits Inspired)
   Hardware-accelerated pointer spotlight + glowing border edge.
   Responds cleanly to mouse hover AND tap without degrading mobile scroll.
   ========================================================================= */
export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  spotlightColor?: string;
  spotlightBorderColor?: string;
  staggerIndex?: number;
  disableStagger?: boolean;
  as?: 'div' | 'section' | 'article';
}

export const SpotlightCard: React.FC<SpotlightCardProps> = React.memo(({
  children,
  className = '',
  spotlightColor,
  spotlightBorderColor,
  staggerIndex,
  disableStagger = false,
  as: Tag = 'div',
  style,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch' && cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
    onPointerEnter?.(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch' && cardRef.current) {
      const rect = rectRef.current || cardRef.current.getBoundingClientRect();
      rectRef.current = rect;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cardRef.current.style.setProperty('--mx', `${x.toFixed(1)}px`);
      cardRef.current.style.setProperty('--my', `${y.toFixed(1)}px`);
      cardRef.current.style.setProperty('--spotlight-opacity', '1');
    }
    onPointerMove?.(e);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    rectRef.current = null;
    if (cardRef.current) {
      cardRef.current.style.setProperty('--spotlight-opacity', '0');
    }
    onPointerLeave?.(e);
  };

  const mergedStyle: React.CSSProperties = {
    ...style,
    ...(spotlightColor ? ({ '--spotlight-color': spotlightColor } as React.CSSProperties) : {}),
    ...(spotlightBorderColor ? ({ '--spotlight-border': spotlightBorderColor } as React.CSSProperties) : {}),
    ...(staggerIndex !== undefined ? ({ '--stagger-index': staggerIndex } as React.CSSProperties) : {}),
  };

  const staggerClass =
    !disableStagger && staggerIndex !== undefined ? 'clinical-stagger-item' : '';

  return (
    <Tag
      ref={cardRef as React.RefObject<any>}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerLeave={handlePointerLeave}
      style={mergedStyle}
      className={`clinical-spotlight-card ${staggerClass} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
});

/* =========================================================================
   2. ANIMATED NUMBER TICKER / COUNTUP (React-Bits Inspired)
   Crisp tabular-nums count-up triggered on mount / viewport intersection.
   ========================================================================= */
export interface NumberTickerProps {
  value: number;
  decimals?: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const NumberTicker: React.FC<NumberTickerProps> = React.memo(({
  value,
  decimals = 0,
  durationMs = 560,
  prefix = '',
  suffix = '',
  className = '',
}) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<number>(prefersReducedMotion() ? value : 0);
  const hasAnimatedRef = useRef(false);
  const prevValueRef = useRef<number>(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisplayValue(value);
      return;
    }

    const startAnimation = (from: number, to: number) => {
      const startTime = performance.now();
      let rafId = 0;

      const step = (now: number) => {
        if (document.hidden) {
          setDisplayValue(to);
          prevValueRef.current = to;
          return;
        }
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3.4);
        const current = from + (to - from) * eased;
        setDisplayValue(current);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayValue(to);
          prevValueRef.current = to;
        }
      };

      rafId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(rafId);
    };

    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const cleanup = startAnimation(prevValueRef.current, value);
      hasAnimatedRef.current = true;
      return cleanup;
    }

    let cleanupAnim: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const startFrom = hasAnimatedRef.current ? prevValueRef.current : 0;
            cleanupAnim?.();
            cleanupAnim = startAnimation(startFrom, value);
            hasAnimatedRef.current = true;
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cleanupAnim?.();
    };
  }, [value, durationMs]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString('en-US');

  return (
    <span ref={spanRef} className={`font-mono tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
});

/* =========================================================================
   3. ANIMATED STRING NUMBER EXTRACTOR (for strings like "20 – 25 °C" or "LOD: 0.01 µg/mL")
   Counts the first numeric figure cleanly while preserving units and text.
   ========================================================================= */
const LTR_NUMERIC_CHUNK_REGEX =
  /((?:[±≤≥<>~+\-]?\s*\d+(?:[.,]\d+)?(?:\s*(?:[–\-]|±)\s*[+\-]?\d+(?:[.,]\d+)?)?\s*(?:°C|MΩ·cm|µS\/cm|mS\/cm|mL\/min|µL\/min|L\/min|µg\/mL|ng\/mL|mg\/L|EU\/mL|kPa|MPa|mbar|Pa|bar|psi|rpm|kHz|Hz|kDa|Da|ppb|ppm|nm|µm|mm|cm|mL|µL|%|RH|(?:\b[mLVW]\b))(?:\s*(?:RH|RSD|Abs))?)|(?:[A-Za-z][A-Za-z0-9/<>\s&.,+\-]{0,18}\d+(?:[.,]\d+)?\s*(?:%|°C|bar|mL\/min|µg\/mL|µL|Pa)))/g;

export const AnimatedNumericString: React.FC<{
  text: string;
  className?: string;
}> = React.memo(({ text, className = '' }) => {
  const hasArabic = /[\u0600-\u06FF]/.test(text);

  // Pure LTR strings (e.g. "190 to 1100 nm", "400 - 600 bar") isolate completely as a single <bdi dir="ltr">
  if (!hasArabic) {
    const match = text.match(/(-?\d+(?:\.\d+)?)/);
    if (!match || match.index === undefined) {
      return (
        <bdi dir="ltr" className={`tabular-nums [unicode-bidi:isolate] ${className}`}>
          {text}
        </bdi>
      );
    }
    const rawNum = match[1];
    const numericVal = parseFloat(rawNum);
    const decimals = rawNum.includes('.') ? rawNum.split('.')[1].length : 0;
    const before = text.slice(0, match.index);
    const after = text.slice(match.index + rawNum.length);
    return (
      <bdi dir="ltr" className={`tabular-nums [unicode-bidi:isolate] ${className}`}>
        {before}
        <NumberTicker value={numericVal} decimals={decimals} durationMs={520} />
        {after}
      </bdi>
    );
  }

  // Mixed Arabic + LTR numeric/unit strings: isolate every numeric/unit chunk with <bdi dir="ltr">
  const parts: React.ReactNode[] = [];
  const regex = new RegExp(LTR_NUMERIC_CHUNK_REGEX.source, 'g');
  let lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIndex) {
      parts.push(text.slice(lastIndex, m.index));
    }
    parts.push(
      <bdi key={m.index} dir="ltr" className="tabular-nums [unicode-bidi:isolate] whitespace-nowrap">
        {m[0]}
      </bdi>
    );
    lastIndex = m.index + m[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return (
    <span dir="rtl" className={`tabular-nums ${className}`}>
      {parts}
    </span>
  );
});

/* =========================================================================
   4. SVG FLOW LUMINOUS PARTICLES (Desktop-only & visibility-aware)
   Automatically skipped on mobile/touch viewports and paused when page is hidden.
   ========================================================================= */
export interface SvgFlowParticleStreamProps {
  paths: Array<{
    d: string;
    color?: string;
    duration?: string;
    delay?: string;
    radius?: number;
    particles?: number;
  }>;
  active?: boolean;
}

export const SvgFlowParticles: React.FC<SvgFlowParticleStreamProps> = React.memo(({
  paths,
  active = true,
}) => {
  const [isVisible, setIsVisible] = useState<boolean>(() =>
    typeof document !== 'undefined' ? !document.hidden : true
  );

  useEffect(() => {
    if (!active) return;
    const onVis = () => setIsVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [active]);

  const isMobileOrCoarse =
    typeof window !== 'undefined' &&
    (window.innerWidth <= 768 ||
      (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches));

  if (!active || !isVisible || isMobileOrCoarse || prefersReducedMotion()) return null;

  return (
    <g className="pointer-events-none">
      {paths.map((item, pathIdx) => {
        const count = Math.min(item.particles ?? 1, 2);
        const durSec = parseFloat(item.duration || '2.8');
        const radius = item.radius ?? 3.0;
        const color = item.color || '#38bdf8';

        return Array.from({ length: count }).map((_, pIdx) => {
          const offsetSec = ((durSec / count) * pIdx).toFixed(2);
          return (
            <circle
              key={`flow-${pathIdx}-${pIdx}`}
              r={radius}
              fill="#ffffff"
              stroke={color}
              strokeWidth="1.6"
              opacity="0.92"
            >
              <animateMotion
                dur={`${durSec}s`}
                begin={`${offsetSec}s`}
                repeatCount="indefinite"
                path={item.d}
              />
            </circle>
          );
        });
      })}
    </g>
  );
});
