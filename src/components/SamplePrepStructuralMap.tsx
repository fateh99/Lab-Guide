import React, { useRef, useState, useEffect, useMemo, useCallback } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  X,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Instrument, Component, CategoryTheme } from '../types/models';
import { SvgFlowParticles } from './MotionPrimitives';

interface Props {
  instrument: Instrument;
  theme: CategoryTheme;
  isArabic: boolean;
  isDarkMode: boolean;
  onSelectComponent: (component: Component) => void;
  onBackTo3D: () => void;
}

type DomainTopology = 'thermal' | 'electrochem' | 'fluidic';

interface NodePlacement {
  x: number;
  y: number;
  w: number;
  h: number;
  centerX: number;
  centerY: number;
}

function detectDomainTopology(instrumentId: string): DomainTopology {
  const id = instrumentId.toLowerCase();
  if (
    id.includes('bath') ||
    id.includes('stability') ||
    id.includes('climatic') ||
    id.includes('thermal') ||
    id.includes('incubator') ||
    id.includes('oven') ||
    id.includes('autoclave') ||
    id.includes('furnace') ||
    id.includes('muffle') ||
    id.includes('kjeldahl') ||
    id.includes('microwave') ||
    id.includes('digest') ||
    id.includes('refrigerator') ||
    id.includes('freezer') ||
    id.includes('cryo') ||
    id.includes('temp') ||
    id.includes('thermometer') ||
    id.includes('hygrometer')
  ) {
    return 'thermal';
  }
  if (
    id.includes('ph') ||
    id.includes('conduct') ||
    id.includes('titrat') ||
    id.includes('karl') ||
    id.includes('orp') ||
    id.includes('ise') ||
    id.includes('toc') ||
    id.includes('oxygen') ||
    id.includes('turbid') ||
    id.includes('ioniz')
  ) {
    return 'electrochem';
  }
  return 'fluidic';
}

function wrapSvgLines(text: string, maxCharsPerLine: number, maxLines: number, allowEllipsis = false): string[] {
  if (!text) return [];
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    if (!current) {
      current = word;
    } else if ((current + ' ' + word).length <= maxCharsPerLine) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        const rest = [word, ...words.slice(i + 1)].join(' ');
        if (allowEllipsis && rest.length > maxCharsPerLine + 2) {
          lines.push(`${rest.slice(0, maxCharsPerLine - 1)}…`);
        } else if (!allowEllipsis && rest.length > maxCharsPerLine + 4) {
          // Keep full text by slightly extending into an extra line when ellipsis is disabled
          continue;
        } else {
          lines.push(rest);
        }
        current = '';
        break;
      }
    }
  }
  if (current) {
    lines.push(current);
  }
  return allowEllipsis ? lines.slice(0, maxLines) : lines;
}

function renderComponentMicroGlyph(
  comp: Component,
  topology: DomainTopology,
  accent: string,
  isDarkMode: boolean
) {
  const key = `${comp.id} ${comp.nameEn} ${comp.nameAr}`.toLowerCase();
  const track = isDarkMode ? '#1e293b' : '#e2e8f0';

  if (
    key.includes('pid') ||
    key.includes('control') ||
    key.includes('display') ||
    key.includes('workstation') ||
    key.includes('meter') ||
    key.includes('تحكم') ||
    key.includes('شاشة')
  ) {
    return (
      <g>
        <rect x="0" y="4" width="60" height="36" rx="6" fill="#020617" stroke={accent} strokeWidth="1.4" />
        <path
          d="M 6 26 Q 16 12 25 22 T 44 15 L 54 15"
          fill="none"
          stroke="#10b981"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="51" cy="10" r="2.2" fill="#38bdf8"  />
      </g>
    );
  }

  if (
    key.includes('sensor') ||
    key.includes('probe') ||
    key.includes('electrode') ||
    key.includes('pt100') ||
    key.includes('therm') ||
    key.includes('حساس') ||
    key.includes('مسبار') ||
    key.includes('قطب')
  ) {
    return (
      <g>
        <rect x="23" y="2" width="14" height="24" rx="4" fill={track} stroke={accent} strokeWidth="1.5" />
        <line x1="30" y1="26" x2="30" y2="37" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="30" cy="39" r="4.5" fill={accent} fillOpacity="0.35" stroke={accent} strokeWidth="1.5" />
        <path d="M 14 20 Q 8 14 14 8" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 46 20 Q 52 14 46 8" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    );
  }

  if (
    key.includes('pump') ||
    key.includes('impeller') ||
    key.includes('circulat') ||
    key.includes('rotor') ||
    key.includes('motor') ||
    key.includes('stir') ||
    key.includes('مضخة') ||
    key.includes('مروحة') ||
    key.includes('تدوير')
  ) {
    return (
      <g transform="translate(30, 22)">
        <circle cx="0" cy="0" r="18" fill={track} stroke={accent} strokeWidth="1.8" />
        <g className="animate-[spin_6s_linear_infinite]">
          <path d="M 0 -12 L 3.8 0 L 0 12 L -3.8 0 Z" fill={accent} opacity="0.85" />
          <path d="M -12 0 L 0 -3.8 L 12 0 L 0 3.8 Z" fill="#38bdf8" opacity="0.85" />
        </g>
        <circle cx="0" cy="0" r="3.8" fill="#ffffff" stroke={accent} strokeWidth="1.4" />
      </g>
    );
  }

  if (
    key.includes('tank') ||
    key.includes('basin') ||
    key.includes('bath') ||
    key.includes('vessel') ||
    key.includes('chamber') ||
    key.includes('flask') ||
    key.includes('furnace') ||
    key.includes('muffle') ||
    key.includes('reactor') ||
    key.includes('combust') ||
    key.includes('crucible') ||
    key.includes('digest') ||
    key.includes('scrub') ||
    key.includes('condens') ||
    key.includes('حوض') ||
    key.includes('خزان') ||
    key.includes('غرفة') ||
    key.includes('وعاء') ||
    key.includes('فرن') ||
    key.includes('بوتقة') ||
    key.includes('احتراق') ||
    key.includes('هضم') ||
    key.includes('مكثف')
  ) {
    return (
      <g>
        <rect x="0" y="4" width="60" height="36" rx="6" fill={track} stroke={accent} strokeWidth="1.5" />
        <rect x="4" y="16" width="52" height="20" rx="4" fill={accent} fillOpacity="0.24" />
        <path d="M 6 16 Q 18 12 30 16 T 54 16" fill="none" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        {topology === 'thermal' && (
          <path d="M 14 31 Q 20 24 26 31 T 38 31 T 50 31" fill="none" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round" />
        )}
      </g>
    );
  }

  if (
    key.includes('drain') ||
    key.includes('valve') ||
    key.includes('safety') ||
    key.includes('interlock') ||
    key.includes('filter') ||
    key.includes('hepa') ||
    key.includes('صمام') ||
    key.includes('أمان') ||
    key.includes('مرشح')
  ) {
    return (
      <g>
        <path
          d="M 30 2 L 48 9 L 48 23 C 48 32 39 39 30 42 C 21 39 12 32 12 23 L 12 9 Z"
          fill={accent}
          fillOpacity="0.16"
          stroke={accent}
          strokeWidth="1.6"
        />
        <path d="M 22 22 L 28 28 L 39 16" fill="none" stroke="#10b981" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }

  return (
    <g>
      <rect x="4" y="4" width="52" height="34" rx="7" fill={track} stroke={accent} strokeWidth="1.5" />
      <circle cx="30" cy="21" r="9" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.5" />
      <circle cx="30" cy="21" r="3" fill={accent} />
    </g>
  );
}

export const SamplePrepStructuralMap: React.FC<Props> = ({
  instrument,
  theme,
  isArabic,
  isDarkMode,
  onSelectComponent,
  onBackTo3D,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [hoveredComponentId, setHoveredComponentId] = useState<string | null>(null);
  const [inspectedComponentId, setInspectedComponentId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<'fit' | 'primary' | 'control'>('fit');

  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [isTouchInteracting, setIsTouchInteracting] = useState<boolean>(false);

  const startPanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragDistanceRef = useRef<number>(0);
  const isTouchPanningRef = useRef<boolean>(false);
  const initialPinchDistRef = useRef<number | null>(null);
  const initialZoomRef = useRef<number>(1);
  const userInteractedRef = useRef<boolean>(false);

  const topology = useMemo(() => detectDomainTopology(instrument.id), [instrument.id]);
  const components = useMemo(() => instrument.components.slice(0, 12), [instrument.components]);

  const palette = useMemo(() => {
    if (topology === 'thermal') {
      return {
        primary: '#0ea5e9',
        secondary: '#f97316',
        signal: '#10b981',
        badgeEn: 'THERMAL PID CLOSED-LOOP CIRCUIT',
        badgeAr: 'دائرة التدوير الحراري المغلقة PID',
        flowLabelEn: 'Thermal Fluid & Pt1000 Feedback',
        flowLabelAr: 'حلقة المعايرة الحرارية PID',
      };
    }
    if (topology === 'electrochem') {
      return {
        primary: '#06b6d4',
        secondary: '#8b5cf6',
        signal: '#10b981',
        badgeEn: 'ELECTROCHEMICAL TRANSDUCTION CIRCUIT',
        badgeAr: 'الدائرة الكهروكيميائية ومعالجة الإشارة',
        flowLabelEn: 'Ionic Potential & ATC Signal',
        flowLabelAr: 'مسار الجهد الأيوني والضبط الحراري',
      };
    }
    return {
      primary: theme.primary || '#0d9488',
      secondary: '#38bdf8',
      signal: '#8b5cf6',
      badgeEn: 'ENGINEERED SYSTEM ARCHITECTURE',
      badgeAr: 'المخطط البنيوي الهندسي وتدفق العمليات',
      flowLabelEn: 'Process Flow & Safety Interlock',
      flowLabelAr: 'مسار العملية وحساسات الأمان',
    };
  }, [topology, theme.primary]);

  const layout = useMemo(() => {
    const count = Math.max(1, components.length);
    const cols = count <= 2 ? count : count <= 4 ? 2 : 3;
    const rows = Math.ceil(count / cols);
    const cardW = cols === 2 ? 450 : 326;
    const cardH = rows === 1 ? 250 : rows === 2 ? 216 : rows === 3 ? 204 : 198;
    const gapX = cols === 2 ? 90 : 30;
    const gapY = rows === 1 ? 0 : rows === 2 ? 40 : rows === 3 ? 28 : 24;

    const totalGridW = cols * cardW + (cols - 1) * gapX;
    const startX = (1100 - totalGridW) / 2;
    const startY = rows === 1 ? 186 : 148;
    const canvasH = Math.max(720, startY + rows * cardH + Math.max(0, rows - 1) * gapY + 64);

    const placements: NodePlacement[] = components.map((_, idx) => {
      const row = Math.floor(idx / cols);
      const colInRow = idx % cols;
      const col = row % 2 === 0 ? colInRow : cols - 1 - colInRow;
      const x = startX + col * (cardW + gapX);
      const y = startY + row * (cardH + gapY);
      return {
        x,
        y,
        w: cardW,
        h: cardH,
        centerX: x + cardW / 2,
        centerY: y + cardH / 2,
      };
    });

    return { placements, canvasH };
  }, [components]);

  const { placements, canvasH } = layout;

  const computeFitZoom = useCallback(() => {
    const el = containerRef.current;
    const w = el?.clientWidth || window.innerWidth;
    const h = el?.clientHeight || 520;
    const fitW = (w - 20) / 1100;
    const fitH = (h - 56) / canvasH;
    return Number(Math.min(1, Math.max(0.28, Math.min(fitW, fitH))).toFixed(2));
  }, [canvasH]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!userInteractedRef.current) {
      setZoomLevel(computeFitZoom());
    }
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      if (!userInteractedRef.current) {
        setZoomLevel(computeFitZoom());
        setPanOffset({ x: 0, y: 0 });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [computeFitZoom]);

  const inspectedComponent = useMemo(() => {
    if (!inspectedComponentId) return null;
    return instrument.components.find((c) => c.id === inspectedComponentId) || null;
  }, [inspectedComponentId, instrument.components]);

  const conduitPaths = useMemo(() => {
    if (placements.length < 2) return [];
    const list: Array<{ d: string; color: string; isFeedback?: boolean }> = [];

    for (let i = 0; i < placements.length - 1; i++) {
      const a = placements[i];
      const b = placements[i + 1];
      let d = '';
      if (Math.abs(a.centerY - b.centerY) < 10) {
        d =
          b.centerX > a.centerX
            ? `M ${a.x + a.w} ${a.centerY} L ${b.x} ${b.centerY}`
            : `M ${a.x} ${a.centerY} L ${b.x + b.w} ${b.centerY}`;
      } else {
        const midY = (a.y + a.h + b.y) / 2;
        d = `M ${a.centerX} ${a.y + a.h} L ${a.centerX} ${midY} L ${b.centerX} ${midY} L ${b.centerX} ${b.y}`;
      }
      list.push({
        d,
        color: i % 2 === 0 ? palette.primary : palette.secondary,
      });
    }

    const first = placements[0];
    const last = placements[placements.length - 1];
    const bottomRailY = Math.min(canvasH - 36, last.y + last.h + 26);
    const leftRailX = Math.max(28, first.x - 22);
    list.push({
      d: `M ${last.centerX} ${last.y + last.h} L ${last.centerX} ${bottomRailY} L ${leftRailX} ${bottomRailY} L ${leftRailX} ${first.centerY} L ${first.x} ${first.centerY}`,
      color: palette.signal,
      isFeedback: true,
    });

    return list;
  }, [placements, palette, canvasH]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        userInteractedRef.current = true;
        setIsTouchInteracting(true);
        isTouchPanningRef.current = false;
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        initialPinchDistRef.current = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
        initialZoomRef.current = zoomLevel;
      } else if (e.touches.length === 1) {
        const touch = e.touches[0];
        startPanRef.current = {
          x: touch.clientX - panOffset.x,
          y: touch.clientY - panOffset.y,
        };
        dragDistanceRef.current = 0;
        isTouchPanningRef.current = true;
        setIsPanning(true);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && initialPinchDistRef.current) {
        e.preventDefault();
        userInteractedRef.current = true;
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        const currentDist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
        const factor = currentDist / initialPinchDistRef.current;
        setZoomLevel(Math.min(Math.max(initialZoomRef.current * factor, 0.28), 3.0));
      } else if (e.touches.length === 1 && isTouchPanningRef.current) {
        const touch = e.touches[0];
        const nx = touch.clientX - startPanRef.current.x;
        const ny = touch.clientY - startPanRef.current.y;
        dragDistanceRef.current += Math.hypot(nx - panOffset.x, ny - panOffset.y);
        if (dragDistanceRef.current > 8) {
          e.preventDefault();
          userInteractedRef.current = true;
          setPanOffset({ x: nx, y: ny });
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) initialPinchDistRef.current = null;
      if (e.touches.length === 0) {
        isTouchPanningRef.current = false;
        setIsTouchInteracting(false);
        setIsPanning(false);
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: false });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('touchcancel', onTouchEnd);

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [panOffset, zoomLevel]);

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      userInteractedRef.current = true;
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      setZoomLevel((z) => Math.min(Math.max(z + delta, 0.28), 3.0));
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    startPanRef.current = { x: e.clientX - panOffset.x, y: e.clientY - panOffset.y };
    dragDistanceRef.current = 0;
    setIsPanning(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning) return;
    const nx = e.clientX - startPanRef.current.x;
    const ny = e.clientY - startPanRef.current.y;
    const step = Math.hypot(nx - panOffset.x, ny - panOffset.y);
    dragDistanceRef.current += step;
    if (dragDistanceRef.current > 4) userInteractedRef.current = true;
    setPanOffset({ x: nx, y: ny });
  };

  const handleMouseUp = () => setIsPanning(false);

  const handleApplyPreset = (preset: 'fit' | 'primary' | 'control') => {
    setActivePreset(preset);
    if (preset === 'fit') {
      userInteractedRef.current = false;
      setZoomLevel(computeFitZoom());
      setPanOffset({ x: 0, y: 0 });
    } else if (preset === 'primary') {
      userInteractedRef.current = true;
      setZoomLevel(1.2);
      setPanOffset({ x: 130, y: 40 });
    } else {
      userInteractedRef.current = true;
      setZoomLevel(1.2);
      setPanOffset({ x: -130, y: -30 });
    }
  };

  const handleReset = () => {
    userInteractedRef.current = false;
    setActivePreset('fit');
    setZoomLevel(computeFitZoom());
    setPanOffset({ x: 0, y: 0 });
    setInspectedComponentId(null);
  };

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`relative w-full h-full flex flex-col overflow-hidden select-none touch-none ${
        isPanning ? 'cursor-grabbing' : 'cursor-grab'
      } ${isDarkMode ? 'bg-[#060D17] text-slate-100' : 'bg-[#F4F8FA] text-slate-900'}`}
    >
      {/* 1. TOP FLOATING CONTROL BAR */}
      <div
        className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between gap-2 pointer-events-none"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="flex items-center gap-2 pointer-events-auto min-w-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBackTo3D();
            }}
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md border border-slate-300 dark:border-slate-700 shadow-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition font-bold text-[11px] sm:text-xs shrink-0 cursor-pointer"
          >
            {isArabic ? <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
            <span className="hidden sm:inline">{isArabic ? 'العودة للمجسم 3D' : 'Back to 3D'}</span>
            <span className="sm:hidden">{isArabic ? 'المجسم 3D' : '3D'}</span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md border border-slate-300 dark:border-slate-700 shadow-xs text-xs font-bold min-w-0 max-w-[320px] md:max-w-md">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: palette.primary }}
            />
            <span className="truncate">{isArabic ? instrument.nameAr : instrument.nameEn}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 pointer-events-auto shrink-0">
          <div className="hidden md:flex items-center gap-1 bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md p-1 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs text-[11px]">
            <button
              onClick={() => handleApplyPreset('fit')}
              className={`px-2 py-1 rounded-lg font-bold transition cursor-pointer ${
                activePreset === 'fit'
                  ? 'bg-sky-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'الكل' : 'Overview'}
            </button>
            <button
              onClick={() => handleApplyPreset('primary')}
              className={`px-2 py-1 rounded-lg font-bold transition cursor-pointer ${
                activePreset === 'primary'
                  ? 'bg-sky-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'وحدات التشغيل' : 'Core Units'}
            </button>
            <button
              onClick={() => handleApplyPreset('control')}
              className={`px-2 py-1 rounded-lg font-bold transition cursor-pointer ${
                activePreset === 'control'
                  ? 'bg-sky-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'الاستشعار والتحكم' : 'Sensors & PID'}
            </button>
          </div>

          <div className="flex items-center gap-1 bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md p-1 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs">
            <button
              onClick={() => {
                userInteractedRef.current = true;
                setZoomLevel((z) => Math.min(z + 0.2, 3.0));
              }}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              title={isArabic ? 'تكبير' : 'Zoom In'}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono font-bold px-1 text-slate-600 dark:text-slate-300 tabular-nums">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => {
                userInteractedRef.current = true;
                setZoomLevel((z) => Math.max(z - 0.2, 0.28));
              }}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              title={isArabic ? 'تصغير' : 'Zoom Out'}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              title={isArabic ? 'إعادة ضبط' : 'Reset View'}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN INTERACTIVE 1100x720 ENGINEERING SVG BLUEPRINT */}
      <div className="flex-1 w-full h-full relative flex items-center justify-center overflow-hidden pt-10">
        <div
          style={{
            width: '1100px',
            height: `${canvasH}px`,
            transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`,
            transformOrigin: 'center center',
            transition: isPanning || isTouchInteracting ? 'none' : 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="shrink-0 relative"
          dir="ltr"
        >
          <svg
            viewBox={`0 0 1100 ${canvasH}`}
            style={{ direction: 'ltr' }}
            className="w-full h-full drop-shadow-md select-none pointer-events-auto"
          >
            <defs>
              <linearGradient id="prepHeaderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={palette.primary} stopOpacity="0.18" />
                <stop offset="50%" stopColor={palette.secondary} stopOpacity="0.14" />
                <stop offset="100%" stopColor={palette.signal} stopOpacity="0.18" />
              </linearGradient>

            </defs>

            {/* OUTER ARCHITECTURAL BLUEPRINT FRAME */}
            <rect
              x="16"
              y="46"
              width="1068"
              height={canvasH - 64}
              rx="22"
              fill={isDarkMode ? '#091220' : '#ffffff'}
              fillOpacity={isDarkMode ? '0.9' : '0.86'}
              stroke={isDarkMode ? '#1e293b' : '#cbd5e1'}
              strokeWidth="1.5"
            />

            {/* TOP BLUEPRINT BANNER (RTL-AWARE, ZERO CLIPPING) */}
            <rect
              x="30"
              y="60"
              width="1040"
              height="62"
              rx="14"
              fill="url(#prepHeaderGrad)"
              stroke={palette.primary}
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />

            {isArabic ? (
              <>
                <circle cx="1042" cy="91" r="8" fill={palette.primary} fillOpacity="0.22" stroke={palette.primary} strokeWidth="1.8" />
                <circle cx="1042" cy="91" r="3.2" fill={palette.primary}  />
                <text x="1022" y="83" textAnchor="end" fill={palette.primary} fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                  {palette.badgeAr}
                </text>
                <text x="1022" y="106" textAnchor="end" fill={isDarkMode ? '#f1f5f9' : '#0f172a'} fontSize="15" fontWeight="bold">
                  {wrapSvgLines(instrument.nameAr, 56, 1)[0]}
                </text>

                <rect
                  x="44"
                  y="71"
                  width="270"
                  height="40"
                  rx="10"
                  fill={isDarkMode ? '#0f172a' : '#f8fafc'}
                  stroke={isDarkMode ? '#334155' : '#cbd5e1'}
                  strokeWidth="1.2"
                />
                <text x="179" y="88" textAnchor="middle" fill={palette.signal} fontSize="9.5" fontWeight="bold">
                  {palette.flowLabelAr}
                </text>
                <text x="179" y="102" textAnchor="middle" fill={isDarkMode ? '#94a3b8' : '#64748b'} fontSize="8.5" fontFamily="monospace">
                  {components.length} وحدات هندسية • USP / GLP
                </text>
              </>
            ) : (
              <>
                <circle cx="58" cy="91" r="8" fill={palette.primary} fillOpacity="0.22" stroke={palette.primary} strokeWidth="1.8" />
                <circle cx="58" cy="91" r="3.2" fill={palette.primary}  />
                <text x="78" y="83" textAnchor="start" fill={palette.primary} fontSize="10" fontWeight="bold" fontFamily="monospace">
                  {palette.badgeEn}
                </text>
                <text x="78" y="106" textAnchor="start" fill={isDarkMode ? '#f1f5f9' : '#0f172a'} fontSize="15" fontWeight="bold">
                  {wrapSvgLines(instrument.nameEn, 56, 1)[0]}
                </text>

                <rect
                  x="786"
                  y="71"
                  width="270"
                  height="40"
                  rx="10"
                  fill={isDarkMode ? '#0f172a' : '#f8fafc'}
                  stroke={isDarkMode ? '#334155' : '#cbd5e1'}
                  strokeWidth="1.2"
                />
                <text x="921" y="88" textAnchor="middle" fill={palette.signal} fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                  {palette.flowLabelEn}
                </text>
                <text x="921" y="102" textAnchor="middle" fill={isDarkMode ? '#94a3b8' : '#64748b'} fontSize="8.5" fontFamily="monospace">
                  {components.length} INTEGRATED MODULES • USP / GLP
                </text>
              </>
            )}

            {/* CONNECTING HYDRAULIC / THERMAL / SIGNAL CONDUITS */}
            {conduitPaths.map((pipe, idx) => (
              <g key={`pipe-${idx}`}>
                <path
                  d={pipe.d}
                  fill="none"
                  stroke={isDarkMode ? '#1e293b' : '#e2e8f0'}
                  strokeWidth={pipe.isFeedback ? '4' : '6'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={pipe.d}
                  fill="none"
                  stroke={pipe.color}
                  strokeWidth={pipe.isFeedback ? '2.2' : '3'}
                  strokeDasharray={pipe.isFeedback ? '5 4' : '8 5'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="svg-flow-animate"
                />
              </g>
            ))}

            <SvgFlowParticles
              paths={conduitPaths.map((p) => ({
                d: p.d,
                color: p.color,
                duration: p.isFeedback ? '3.8' : '2.1',
                radius: p.isFeedback ? 2.6 : 3.2,
                particles: p.isFeedback ? 3 : 2,
              }))}
            />

            {/* INTERACTIVE HARDWARE MODULE BLOCKS WITH MULTI-LINE WRAPPED TEXT */}
            {components.map((comp, idx) => {
              const p = placements[idx];
              if (!p) return null;
              const isSelected = inspectedComponentId === comp.id;
              const isHovered = hoveredComponentId === comp.id;
              const accent = idx % 3 === 0 ? palette.primary : idx % 3 === 1 ? palette.secondary : palette.signal;
              const activeStroke = isSelected || isHovered;

              const titleRaw = isArabic ? comp.nameAr : comp.nameEn;
              const subRaw = isArabic ? comp.subtitleAr || comp.descriptionAr : comp.subtitleEn || comp.descriptionEn;
              const maxTitleChars = p.w > 360 ? 52 : 38;
              const maxSubChars = p.w > 360 ? 50 : 30;
              const titleLines = wrapSvgLines(titleRaw, maxTitleChars, 4, false);
              const titleLineHeight = 16;
              const titleStartY = 46;
              const subStartY = titleStartY + titleLines.length * titleLineHeight + 8;
              const remainingSubH = Math.max(20, p.h - 32 - subStartY);
              const maxSubLines = Math.max(1, Math.min(4, Math.floor(remainingSubH / 14) + 1));
              const subLines = wrapSvgLines(subRaw, maxSubChars, maxSubLines, true);
              const glyphY = Math.min(p.h - 70, Math.max(subStartY - 4, 72));
              const badgeNum = String(idx + 1).padStart(2, '0');
              const unitRoleLabel =
                comp.roleType === 'core'
                  ? isArabic
                    ? 'وحدة أساسية'
                    : 'CORE UNIT'
                  : isArabic
                  ? 'وحدة مساعدة'
                  : 'OPTIONAL UNIT';

              return (
                <g
                  key={comp.id}
                  transform={`translate(${p.x}, ${p.y})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (dragDistanceRef.current < 8) {
                      setInspectedComponentId(comp.id);
                    }
                  }}
                  onMouseEnter={() => setHoveredComponentId(comp.id)}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x="0"
                    y="0"
                    width={p.w}
                    height={p.h}
                    rx="16"
                    fill={isDarkMode ? (isSelected ? '#0f2236' : '#0b1424') : isSelected ? '#f0fdfa' : '#ffffff'}
                    stroke={activeStroke ? accent : isDarkMode ? '#334155' : '#cbd5e1'}
                    strokeWidth={activeStroke ? '2.6' : '1.6'}
                  />

                  <rect x="0" y="0" width={p.w} height="28" rx="16" fill={accent} fillOpacity={isDarkMode ? '0.16' : '0.11'} />
                  <line x1="12" y1="28" x2={p.w - 12} y2="28" stroke={accent} strokeOpacity="0.28" strokeWidth="1" />

                  {isArabic ? (
                    <>
                      <circle cx={p.w - 22} cy="14" r="9.5" fill={accent} stroke="#ffffff" strokeWidth="1.2" />
                      <text x={p.w - 22} y="17.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="monospace">
                        {badgeNum}
                      </text>
                      <text x={p.w - 40} y="18" textAnchor="end" fill={accent} fontSize="9.5" fontWeight="bold">
                        {unitRoleLabel}
                      </text>
                      <circle cx="18" cy="14" r="3.4" fill={isSelected ? '#10b981' : accent} />

                      {/* Full-width multi-line RTL Arabic Title (zero truncation) */}
                      <text
                        x={p.w - 14}
                        y={titleStartY}
                        textAnchor="end"
                        fill={isDarkMode ? '#f8fafc' : '#0f172a'}
                        fontSize="12"
                        fontWeight="bold"
                      >
                        {titleLines.map((ln, lIdx) => (
                          <tspan key={lIdx} x={p.w - 14} dy={lIdx === 0 ? 0 : titleLineHeight}>
                            {ln}
                          </tspan>
                        ))}
                      </text>

                      {/* Micro-glyph cleanly positioned beside subtitle on bottom-left */}
                      <g transform={`translate(14, ${glyphY}) scale(0.84)`}>
                        {renderComponentMicroGlyph(comp, topology, accent, isDarkMode)}
                      </g>

                      {/* Subtitle wrapped beside glyph */}
                      <text
                        x={p.w - 14}
                        y={subStartY}
                        textAnchor="end"
                        fill={isDarkMode ? '#94a3b8' : '#475569'}
                        fontSize="10"
                      >
                        {subLines.map((ln, lIdx) => (
                          <tspan key={lIdx} x={p.w - 14} dy={lIdx === 0 ? 0 : 14}>
                            {ln}
                          </tspan>
                        ))}
                      </text>

                      {/* Bottom Footer Strip */}
                      <rect x="12" y={p.h - 28} width={p.w - 24} height="19" rx="6" fill={isDarkMode ? '#131d31' : '#f1f5f9'} />
                      <text x="22" y={p.h - 15} textAnchor="start" fill={isDarkMode ? '#cbd5e1' : '#334155'} fontSize="8.8" fontWeight="bold">
                        ↖ انقر للفحص
                      </text>
                      <text x={p.w - 22} y={p.h - 15} textAnchor="end" fill={accent} fontSize="8.5" fontWeight="bold" fontFamily="monospace">
                        MOD-{badgeNum}
                      </text>
                    </>
                  ) : (
                    <>
                      <circle cx="22" cy="14" r="9.5" fill={accent} stroke="#ffffff" strokeWidth="1.2" />
                      <text x="22" y="17.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="monospace">
                        {badgeNum}
                      </text>
                      <text x="40" y="18" textAnchor="start" fill={accent} fontSize="9" fontWeight="bold" fontFamily="monospace">
                        {unitRoleLabel}
                      </text>
                      <circle cx={p.w - 18} cy="14" r="3.4" fill={isSelected ? '#10b981' : accent} />

                      {/* Full-width multi-line English Title */}
                      <text
                        x="14"
                        y={titleStartY}
                        textAnchor="start"
                        fill={isDarkMode ? '#f8fafc' : '#0f172a'}
                        fontSize="12"
                        fontWeight="bold"
                      >
                        {titleLines.map((ln, lIdx) => (
                          <tspan key={lIdx} x="14" dy={lIdx === 0 ? 0 : titleLineHeight}>
                            {ln}
                          </tspan>
                        ))}
                      </text>

                      {/* Micro-glyph cleanly positioned beside subtitle on bottom-right */}
                      <g transform={`translate(${p.w - 68}, ${glyphY}) scale(0.84)`}>
                        {renderComponentMicroGlyph(comp, topology, accent, isDarkMode)}
                      </g>

                      <text
                        x="14"
                        y={subStartY}
                        textAnchor="start"
                        fill={isDarkMode ? '#94a3b8' : '#475569'}
                        fontSize="10"
                      >
                        {subLines.map((ln, lIdx) => (
                          <tspan key={lIdx} x="14" dy={lIdx === 0 ? 0 : 14}>
                            {ln}
                          </tspan>
                        ))}
                      </text>

                      <rect x="12" y={p.h - 28} width={p.w - 24} height="19" rx="6" fill={isDarkMode ? '#131d31' : '#f1f5f9'} />
                      <text x="22" y={p.h - 15} textAnchor="start" fill={accent} fontSize="8.5" fontWeight="bold" fontFamily="monospace">
                        MOD-{badgeNum}
                      </text>
                      <text x={p.w - 22} y={p.h - 15} textAnchor="end" fill={isDarkMode ? '#cbd5e1' : '#334155'} fontSize="8.8" fontWeight="bold">
                        Inspect ↗
                      </text>
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* 3. COMPONENT QUICK INSPECTOR DRAWER */}
      {inspectedComponent && (
        <div
          dir={isArabic ? 'rtl' : 'ltr'}
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:w-96 max-h-[78%] z-40 bg-white/95 dark:bg-[#0D1929]/95 backdrop-blur-md rounded-2xl border-2 shadow-2xl p-4 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-200"
          style={{ borderColor: palette.primary }}
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: palette.primary }} />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                {inspectedComponent.roleType === 'core'
                  ? isArabic
                    ? 'وحدة أساسية معتمدة'
                    : 'Core Module'
                  : isArabic
                  ? 'وحدة مساعدة / تحكم'
                  : 'Auxiliary Module'}
              </span>
            </div>
            <button
              onClick={() => setInspectedComponentId(null)}
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-3 space-y-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                {isArabic ? inspectedComponent.nameAr : inspectedComponent.nameEn}
              </h3>
              {(inspectedComponent.subtitleAr || inspectedComponent.subtitleEn) && (
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                  {isArabic ? inspectedComponent.subtitleAr : inspectedComponent.subtitleEn}
                </p>
              )}
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {isArabic ? inspectedComponent.descriptionAr : inspectedComponent.descriptionEn}
            </p>

            {inspectedComponent.specifications && inspectedComponent.specifications.length > 0 && (
              <div className="space-y-1.5 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                {inspectedComponent.specifications.slice(0, 3).map((spec, sIdx) => (
                  <div key={sIdx} className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400">
                      {isArabic ? spec.keyAr : spec.keyEn}
                    </span>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                      {isArabic ? spec.valueAr : spec.valueEn}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {inspectedComponent.informationSections && inspectedComponent.informationSections.length > 0 && (
              <div className="p-2.5 rounded-xl bg-teal-500/8 border border-teal-500/20 text-[11px] space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-teal-700 dark:text-teal-300">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isArabic
                      ? inspectedComponent.informationSections[0].titleAr
                      : inspectedComponent.informationSections[0].titleEn}
                  </span>
                </div>
                {(inspectedComponent.informationSections[0].bulletPointsAr ||
                  inspectedComponent.informationSections[0].contentAr) && (
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isArabic
                      ? inspectedComponent.informationSections[0].bulletPointsAr?.[0] ||
                        inspectedComponent.informationSections[0].contentAr
                      : inspectedComponent.informationSections[0].bulletPointsEn?.[0] ||
                        inspectedComponent.informationSections[0].contentEn}
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block font-mono">{isArabic ? 'التوافق' : 'Compliance'}</span>
                <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-teal-500" />
                  {isArabic ? 'معتمد USP/GLP' : 'USP / GLP'}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block font-mono">{isArabic ? 'الحالة' : 'Status'}</span>
                <span className="font-bold text-emerald-500 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {isArabic ? 'جاهز للفحص' : 'ONLINE / OK'}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <button
              onClick={() => onSelectComponent(inspectedComponent)}
              className="flex-1 py-2.5 px-3 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-xs cursor-pointer"
              style={{ backgroundColor: palette.primary }}
            >
              <span>{isArabic ? 'فحص التشريح الكامل والمواد ↓' : 'Inspect Full Anatomy & Materials ↓'}</span>
              {isArabic ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}

      {/* 4. BOTTOM FLOATING INTERACTION HINT */}
      <div
        className="absolute bottom-3 left-3 z-20 hidden md:flex items-center gap-2 px-3 py-1 rounded-xl bg-white/80 dark:bg-[#0D1929]/80 backdrop-blur-md border border-slate-300 dark:border-slate-700 shadow-2xs text-[10px] text-slate-500 font-mono pointer-events-none"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <span>
          {isArabic
            ? 'سحب للتنقل · عجلة أو لمس للتكبير · انقر فوق أي وحدة لتشريحها'
            : 'Drag to pan · Scroll/Pinch to zoom · Click any module to inspect'}
        </span>
      </div>
    </div>
  );
};
