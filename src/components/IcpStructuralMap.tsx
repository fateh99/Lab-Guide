import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Activity,
  CheckCircle2,
  X,
  Droplets,
  Gauge,
  Thermometer,
  Zap,
  FileText,
  Sparkles,
  Layers,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  Flame,
  ShieldCheck,
  Wind,
  Cpu,
  Eye,
  Sliders,
  Maximize2,
  Move,
} from 'lucide-react';
import { Instrument, Component, CategoryTheme } from '../types/models';
import { SvgFlowParticles } from './MotionPrimitives';

interface Props {
  instrument: Instrument;
  theme: CategoryTheme;
  isArabic: boolean;
  isDarkMode?: boolean;
  onSelectComponent: (comp: Component) => void;
  onBackTo3D: () => void;
}

export type IcpDisplayMode = 'dual' | 'oes_only' | 'ms_only';

export const IcpStructuralMap: React.FC<Props> = ({
  instrument,
  theme,
  isArabic,
  isDarkMode = false,
  onSelectComponent,
  onBackTo3D,
}) => {
  const [selectedCompId, setSelectedCompId] = useState<string | null>(null);
  const [hoveredCompId, setHoveredCompId] = useState<string | null>(null);
  const [displayMode, setDisplayMode] = useState<IcpDisplayMode>('dual');

  // Pan & Zoom state
  const [scale, setScale] = useState<number>(0.85);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [activePreset, setActivePreset] = useState<'all' | 'intro' | 'plasma' | 'oes' | 'ms'>('all');
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [isTouchInteracting, setIsTouchInteracting] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef<boolean>(false);
  const startPanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragDistanceRef = useRef<number>(0);

  const isTouchPanningRef = useRef<boolean>(false);
  const initialPinchDistRef = useRef<number | null>(null);
  const initialPinchMidpointRef = useRef<{ x: number; y: number } | null>(null);
  const initialZoomRef = useRef<number>(1);
  const initialPanOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const panRef = useRef<{ x: number; y: number }>(pan);
  panRef.current = pan;
  const scaleRef = useRef<number>(scale);
  scaleRef.current = scale;

  // Map components by ID
  const compMap = useMemo(() => {
    const map = new Map<string, Component>();
    instrument.components.forEach((c) => map.set(c.id, c));
    return map;
  }, [instrument.components]);

  const activeComponent = selectedCompId ? compMap.get(selectedCompId) || null : null;

  // Calculate optimal fit for any device screen
  const calculateOptimalFit = useCallback(() => {
    if (!containerRef.current) {
      if (typeof window !== 'undefined') {
        const w = window.innerWidth;
        const h = window.innerHeight - 80;
        const fit = Math.min((w - 24) / 1400, (h - 40) / 820);
        return { scale: Math.min(Math.max(Number(fit.toFixed(2)), 0.25), 1.05), pan: { x: 0, y: 0 } };
      }
      return { scale: 0.8, pan: { x: 0, y: 0 } };
    }
    const cw = containerRef.current.clientWidth;
    const ch = containerRef.current.clientHeight;
    const isMobile = cw < 640;
    const targetW = 1400;
    const targetH = 820;
    const scaleX = (cw - (isMobile ? 16 : 40)) / targetW;
    const scaleY = (ch - (isMobile ? 70 : 90)) / targetH;
    const fit = Math.min(scaleX, scaleY);
    const clamped = Math.min(Math.max(Number(fit.toFixed(2)), 0.25), 1.1);
    return { scale: clamped, pan: { x: 0, y: 0 } };
  }, []);

  // Presets
  const applyPreset = useCallback((preset: 'all' | 'intro' | 'plasma' | 'oes' | 'ms') => {
    setActivePreset(preset);
    if (preset === 'all') {
      const fit = calculateOptimalFit();
      setScale(fit.scale);
      setPan(fit.pan);
    } else if (preset === 'intro') {
      // Focus on Zone 1: peristaltic pump, nebulizer, spray chamber & gas MFCs
      setScale(1.35);
      setPan({ x: isArabic ? -280 : 280, y: 50 });
    } else if (preset === 'plasma') {
      // Focus on Zone 2: torch, RF coil, RF generator and plasma flame
      setScale(1.45);
      setPan({ x: isArabic ? -40 : 40, y: 10 });
    } else if (preset === 'oes') {
      // Focus on Zone 3A: Dual-view transfer, Echelle polychromator & CID/CCD detector
      setScale(1.4);
      setPan({ x: isArabic ? 280 : -280, y: 110 });
    } else if (preset === 'ms') {
      // Focus on Zone 3B: MS add-on: Interface cones, collision cell & quadrupole detector
      setScale(1.4);
      setPan({ x: isArabic ? 280 : -280, y: -110 });
    }
  }, [calculateOptimalFit, isArabic]);

  // Initial Auto-fit on mount & resize
  useEffect(() => {
    const timer = setTimeout(() => {
      const fit = calculateOptimalFit();
      setScale(fit.scale);
      setPan(fit.pan);
    }, 60);

    const handleResize = () => {
      if (activePreset === 'all') {
        const fit = calculateOptimalFit();
        setScale(fit.scale);
        setPan(fit.pan);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [calculateOptimalFit, activePreset, displayMode]);

  // Native non-passive Touch listeners for 1-finger pan and 2-finger pinch
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        setIsTouchInteracting(true);
        isTouchPanningRef.current = false;
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        initialPinchDistRef.current = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
        initialPinchMidpointRef.current = {
          x: (t1.clientX + t2.clientX) / 2,
          y: (t1.clientY + t2.clientY) / 2,
        };
        initialZoomRef.current = scaleRef.current;
        initialPanOffsetRef.current = { ...panRef.current };
      } else if (e.touches.length === 1) {
        const touch = e.touches[0];
        startPanRef.current = {
          x: touch.clientX - panRef.current.x,
          y: touch.clientY - panRef.current.y,
        };
        dragDistanceRef.current = 0;
        isTouchPanningRef.current = true;
        setIsPanning(true);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && initialPinchDistRef.current && initialPinchMidpointRef.current) {
        e.preventDefault();
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        const currentDist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
        const zoomRatio = currentDist / initialPinchDistRef.current;
        const newScale = Math.min(Math.max(Number((initialZoomRef.current * zoomRatio).toFixed(2)), 0.25), 3.2);
        setScale(newScale);

        const currentMid = {
          x: (t1.clientX + t2.clientX) / 2,
          y: (t1.clientY + t2.clientY) / 2,
        };
        const panDeltaX = currentMid.x - initialPinchMidpointRef.current.x;
        const panDeltaY = currentMid.y - initialPinchMidpointRef.current.y;
        setPan({
          x: Math.round(initialPanOffsetRef.current.x + panDeltaX),
          y: Math.round(initialPanOffsetRef.current.y + panDeltaY),
        });
      } else if (e.touches.length === 1 && isTouchPanningRef.current) {
        e.preventDefault();
        const touch = e.touches[0];
        const nx = Math.round(touch.clientX - startPanRef.current.x);
        const ny = Math.round(touch.clientY - startPanRef.current.y);
        dragDistanceRef.current += Math.hypot(nx - panRef.current.x, ny - panRef.current.y);
        setPan({ x: nx, y: ny });
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) {
        initialPinchDistRef.current = null;
        initialPinchMidpointRef.current = null;
        setIsTouchInteracting(false);
      }
      if (e.touches.length === 0) {
        isTouchPanningRef.current = false;
        setIsPanning(false);
      } else if (e.touches.length === 1) {
        const touch = e.touches[0];
        startPanRef.current = {
          x: touch.clientX - panRef.current.x,
          y: touch.clientY - panRef.current.y,
        };
        isTouchPanningRef.current = true;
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
  }, []);

  const handleZoom = (delta: number) => {
    setScale((prev) => {
      const next = Math.min(Math.max(prev + delta, 0.25), 3.2);
      return Number(next.toFixed(2));
    });
  };

  const handleResetZoom = () => {
    applyPreset('all');
  };

  const handleStepPan = (dx: number, dy: number) => {
    setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
  };

  // Wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = -e.deltaY * 0.0015;
    setScale((prev) => Math.min(Math.max(Number((prev + zoomFactor).toFixed(2)), 0.25), 3.2));
  };

  // Mouse & Pointer pan
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    isDraggingRef.current = true;
    startPanRef.current = { x: e.clientX - panRef.current.x, y: e.clientY - panRef.current.y };
    dragDistanceRef.current = 0;
    setIsPanning(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const nx = Math.round(e.clientX - startPanRef.current.x);
    const ny = Math.round(e.clientY - startPanRef.current.y);
    dragDistanceRef.current += Math.hypot(nx - panRef.current.x, ny - panRef.current.y);
    setPan({ x: nx, y: ny });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    isDraggingRef.current = false;
    setIsPanning(false);
  };

  // Safe module click distinguishing taps from drags
  const handleModuleClick = (compId: string) => {
    if (dragDistanceRef.current > 8) return;
    setSelectedCompId(compId);
  };

  const isOesVisible = displayMode === 'dual' || displayMode === 'oes_only';
  const isMsVisible = displayMode === 'dual' || displayMode === 'ms_only';

  return (
    <div
      className={`relative w-full h-full flex flex-col overflow-hidden select-none touch-none font-sans ${
        isPanning ? 'cursor-grabbing' : 'cursor-grab'
      } ${isDarkMode ? 'bg-[#080d19] text-slate-100' : 'bg-[#F8FAFC] text-slate-800'}`}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      {/* 1. TOP CONTROL BAR */}
      <div
        className={`absolute top-2 sm:top-3 left-2 right-2 sm:left-3 sm:right-3 z-30 flex items-center justify-between gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl backdrop-blur-md border shadow-xs transition-colors pointer-events-none ${
          isDarkMode
            ? 'bg-[#0e1726]/90 border-slate-700/80 text-slate-200'
            : 'bg-white/90 border-slate-200 text-slate-700'
        }`}
      >
        {/* Left: Back to 3D View Button & Mode Switcher */}
        <div className="flex items-center gap-1.5 pointer-events-auto shrink-0">
          <button
            onClick={onBackTo3D}
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-xs hover:from-cyan-500 hover:to-blue-500 transition-all cursor-pointer shrink-0"
            title={isArabic ? 'العودة للمجسم 3D' : 'Back to 3D Model'}
          >
            {isArabic ? <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
            <span className="hidden sm:inline">{isArabic ? 'العودة للمجسم 3D' : 'Back to 3D Model'}</span>
            <span className="sm:hidden">{isArabic ? 'المجسم 3D' : '3D'}</span>
          </button>

          <div className="hidden sm:block h-4 w-px bg-slate-300 dark:bg-slate-700" />

          {/* Mode Switcher: OES / MS / Dual */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] sm:text-xs">
            <button
              onClick={() => setDisplayMode('dual')}
              className={`px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                displayMode === 'dual'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title={isArabic ? 'عرض النظام المزدوج المتكامل (ICP-OES + ICP-MS)' : 'Show Full Integrated System'}
            >
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden md:inline">{isArabic ? 'النظام المتكامل (OES + MS)' : 'Dual (OES + MS)'}</span>
              <span className="md:hidden">Dual</span>
            </button>
            <button
              onClick={() => setDisplayMode('oes_only')}
              className={`px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                displayMode === 'oes_only'
                  ? 'bg-cyan-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title={isArabic ? 'مسار الانبعاث البصري فقط' : 'Optical Emission Mode Only'}
            >
              <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden md:inline">{isArabic ? 'مسار ICP-OES البصري' : 'ICP-OES Optical'}</span>
              <span className="md:hidden">OES</span>
            </button>
            <button
              onClick={() => setDisplayMode('ms_only')}
              className={`px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                displayMode === 'ms_only'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title={isArabic ? 'مسار مطيافية الكتلة فقط (إضافة MS)' : 'Mass Spectrometry Add-on Only'}
            >
              <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden md:inline">{isArabic ? 'مسار ICP-MS (إضافة الكتلة)' : 'ICP-MS (MS Add-on)'}</span>
              <span className="md:hidden">MS</span>
            </button>
          </div>
        </div>

        {/* Center: Preset zoom views */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs pointer-events-auto">
          <button
            onClick={() => applyPreset('all')}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              activePreset === 'all'
                ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 font-semibold shadow-xs'
                : 'hover:bg-slate-200 dark:hover:bg-slate-700/60'
            }`}
          >
            {isArabic ? 'المخطط الكامل (احتواء)' : 'Full Layout'}
          </button>
          <button
            onClick={() => applyPreset('intro')}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              activePreset === 'intro'
                ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 font-semibold shadow-xs'
                : 'hover:bg-slate-200 dark:hover:bg-slate-700/60'
            }`}
          >
            {isArabic ? 'إدخال العينة' : 'Sample Intro'}
          </button>
          <button
            onClick={() => applyPreset('plasma')}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              activePreset === 'plasma'
                ? 'bg-white dark:bg-slate-700 text-amber-500 font-semibold shadow-xs'
                : 'hover:bg-slate-200 dark:hover:bg-slate-700/60'
            }`}
          >
            {isArabic ? 'الشعلة وبلازما RF' : 'Torch & Plasma'}
          </button>
          <button
            onClick={() => applyPreset('oes')}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              activePreset === 'oes'
                ? 'bg-white dark:bg-slate-700 text-cyan-500 font-semibold shadow-xs'
                : 'hover:bg-slate-200 dark:hover:bg-slate-700/60'
            }`}
          >
            {isArabic ? 'مقياس OES البصري' : 'OES Polychromator'}
          </button>
          <button
            onClick={() => applyPreset('ms')}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              activePreset === 'ms'
                ? 'bg-white dark:bg-slate-700 text-purple-400 font-semibold shadow-xs'
                : 'hover:bg-slate-200 dark:hover:bg-slate-700/60'
            }`}
          >
            {isArabic ? 'وحدة MS والكتلة' : 'MS Add-on & CRC'}
          </button>
        </div>

        {/* Right: Step-Pan & Zoom controls */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          {/* Directional Step-Pan Controls */}
          <div className="flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => handleStepPan(isArabic ? -90 : 90, 0)}
              className="p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              title={isArabic ? 'تحريك لليمين' : 'Pan Left'}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex flex-col gap-0.5">
              <button
                onClick={() => handleStepPan(0, 90)}
                className="p-1 rounded-sm hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
                title={isArabic ? 'تحريك للأعلى' : 'Pan Up'}
              >
                <ChevronUp className="w-3 h-3" />
              </button>
              <button
                onClick={() => handleStepPan(0, -90)}
                className="p-1 rounded-sm hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
                title={isArabic ? 'تحريك للأسفل' : 'Pan Down'}
              >
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
            <button
              onClick={() => handleStepPan(isArabic ? 90 : -90, 0)}
              className="p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              title={isArabic ? 'تحريك لليسار' : 'Pan Right'}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Zoom controls */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => handleZoom(-0.15)}
              className="p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title={isArabic ? 'تصغير' : 'Zoom Out'}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono font-bold px-1 min-w-[42px] text-center text-slate-800 dark:text-slate-200">
              {Math.round(scale * 100)}%
            </span>
            <button
              onClick={() => handleZoom(0.15)}
              className="p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title={isArabic ? 'تكبير' : 'Zoom In'}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title={isArabic ? 'احتواء كامل المخطط' : 'Fit Entire Diagram'}
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME INSTRUMENT TELEMETRY TICKER */}
      <div
        className={`absolute bottom-3 left-3 z-30 hidden md:flex items-center gap-4 px-3.5 py-2 rounded-xl backdrop-blur-md border text-xs shadow-md transition-colors ${
          isDarkMode
            ? 'bg-[#0e1726]/90 border-slate-700/80 text-slate-300'
            : 'bg-white/90 border-slate-200 text-slate-700'
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
          </span>
          <span className="font-semibold text-amber-500">
            {isArabic ? 'البلازما نشطة' : 'PLASMA DISCHARGE'}
          </span>
        </div>
        <div className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
        <div className="flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-slate-400">{isArabic ? 'طاقة RF:' : 'RF Power:'}</span>
          <span className="font-mono font-semibold text-amber-400">1350 W</span>
        </div>
        <div className="flex items-center gap-1">
          <Wind className="w-3.5 h-3.5 text-cyan-500" />
          <span className="text-slate-400">{isArabic ? 'آرغون التبريد:' : 'Coolant Ar:'}</span>
          <span className="font-mono font-semibold text-cyan-400">15.0 L/min</span>
        </div>
        <div className="flex items-center gap-1">
          <Droplets className="w-3.5 h-3.5 text-blue-500" />
          <span className="text-slate-400">{isArabic ? 'مرذاذ العينة:' : 'Nebulizer:'}</span>
          <span className="font-mono font-semibold text-blue-400">0.75 L/min (2.2 bar)</span>
        </div>
        {isMsVisible && (
          <div className="flex items-center gap-1">
            <Gauge className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-slate-400">{isArabic ? 'فراغ MS:' : 'MS Turbo:'}</span>
            <span className="font-mono font-semibold text-purple-400">1.4 × 10⁻⁶ mbar</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <Thermometer className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-slate-400">{isArabic ? 'حجرة بلتييه:' : 'Spray Chamber:'}</span>
          <span className="font-mono font-semibold text-emerald-400">2.0 °C</span>
        </div>
      </div>

      {/* 3. INTERACTIVE SVG SCHEMATIC CANVAS */}
      <div
        ref={containerRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="flex-1 w-full h-full cursor-grab active:cursor-grabbing overflow-hidden flex items-center justify-center relative touch-none select-none"
      >
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
            transformOrigin: 'center center',
            transition: isPanning || isTouchInteracting ? 'none' : 'transform 0.15s ease-out',
          }}
          className="w-[1360px] h-[780px] shrink-0 relative"
          dir="ltr"
        >
          <svg
            width="1360"
            height="780"
            viewBox="0 0 1360 780"
            style={{ direction: 'ltr' }}
            className="w-full h-full overflow-visible select-none drop-shadow-xl pointer-events-auto"
          >
            {/* DEFINITIONS FOR GRADIENTS, PATTERNS & GLOWS */}
            <defs>
              {/* Plasma Glow Filter */}

              {/* Laser / Optical Beam Glow */}

              {/* Ion Beam Glow (MS) */}

              {/* Plasma Fireball Radial Gradient */}
              <radialGradient id="plasmaCore" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="20%" stopColor="#FFF4D0" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#FFA62B" stopOpacity="0.9" />
                <stop offset="75%" stopColor="#FF4500" stopOpacity="0.8" />
                <stop offset="95%" stopColor="#38BDF8" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
              </radialGradient>

              {/* RF Coil Copper Gradient */}
              <linearGradient id="rfCoilCopper" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="50%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>

              {/* Glass / Quartz Tube Linear Gradient */}
              <linearGradient id="quartzGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                <stop offset="25%" stopColor="rgba(56,189,248,0.15)" />
                <stop offset="75%" stopColor="rgba(255,255,255,0.05)" />
                <stop offset="100%" stopColor="rgba(56,189,248,0.25)" />
              </linearGradient>

              {/* Echelle Spectrum Rainbow Gradient */}
              <linearGradient id="spectrumRainbow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="20%" stopColor="#2563EB" />
                <stop offset="40%" stopColor="#06B6D4" />
                <stop offset="60%" stopColor="#10B981" />
                <stop offset="80%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>

              {/* Nickel / Platinum Cone Metal Gradient */}
              <linearGradient id="coneMetalGrad" x1="0%" y1="0%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#E2E8F0" />
                <stop offset="30%" stopColor="#94A3B8" />
                <stop offset="70%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>

              {/* Animated Dashes Pattern */}
              <style>
                {`
                  @keyframes flowForward {
                    to {
                      stroke-dashoffset: -40;
                    }
                  }
                  @keyframes plasmaPulse {
                    0%, 100% {
                      transform: scale(1);
                      opacity: 0.95;
                    }
                    50% {
                      transform: scale(1.08);
                      opacity: 1;
                    }
                  }
                  @keyframes ionPulse {
                    to {
                      stroke-dashoffset: -60;
                    }
                  }
                  .animated-sample-flow {
                    stroke-dasharray: 6 6;
                    animation: flowForward 1.2s linear infinite;
                  }
                  .animated-argon-flow {
                    stroke-dasharray: 8 6;
                    animation: flowForward 0.8s linear infinite;
                  }
                  .animated-light-beam {
                    stroke-dasharray: 10 5;
                    animation: flowForward 0.6s linear infinite;
                  }
                  .animated-ion-beam {
                    stroke-dasharray: 4 6;
                    animation: ionPulse 0.5s linear infinite;
                  }
                  .plasma-pulse-element {
                    transform-origin: 560px 380px;
                    animation: plasmaPulse 2.5s ease-in-out infinite;
                  }
                `}
              </style>
            </defs>

            {/* BASE GRID / CIRCUIT BACKGROUND */}
            <rect
              x="20"
              y="20"
              width="1320"
              height="740"
              rx="24"
              fill={isDarkMode ? '#0c1424' : '#F8FAFC'}
              stroke={isDarkMode ? '#1e293b' : '#E2E8F0'}
              strokeWidth="2"
            />

            {/* SUB-PANEL BOUNDARIES (SAMPLE INTRO / PLASMA CORE / OES CHAMBER / MS CHAMBER) */}
            {/* Zone 1: Sample Introduction & Argon Gas */}
            <rect
              x="40"
              y="40"
              width="360"
              height="700"
              rx="18"
              fill={isDarkMode ? 'rgba(15, 23, 42, 0.6)' : 'rgba(241, 245, 249, 0.7)'}
              stroke={isDarkMode ? '#334155' : '#CBD5E1'}
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <text
              x="55"
              y="68"
              fill={isDarkMode ? '#94A3B8' : '#64748B'}
              fontSize="12"
              fontWeight="bold"
              letterSpacing="0.5"
            >
              {isArabic ? 'المنطقة 1: إدخال العينة وتغذية الغازات' : 'ZONE 1: SAMPLE INTRODUCTION & GAS'}
            </text>

            {/* Zone 2: Plasma Excitation Core */}
            <rect
              x="420"
              y="40"
              width="280"
              height="700"
              rx="18"
              fill={isDarkMode ? 'rgba(30, 27, 75, 0.3)' : 'rgba(254, 243, 199, 0.3)'}
              stroke={isDarkMode ? '#4338CA' : '#FDE68A'}
              strokeWidth="1.5"
            />
            <text
              x="435"
              y="68"
              fill={isDarkMode ? '#F59E0B' : '#D97706'}
              fontSize="12"
              fontWeight="bold"
              letterSpacing="0.5"
            >
              {isArabic ? 'المنطقة 2: شعلة البلازما 10,000 K' : 'ZONE 2: RF & 10,000 K PLASMA'}
            </text>

            {/* Zone 3: Optical Polychromator (ICP-OES) */}
            {isOesVisible && (
              <g opacity={isOesVisible ? 1 : 0.2} className="transition-opacity duration-300">
                <rect
                  x="720"
                  y="40"
                  width="600"
                  height="340"
                  rx="18"
                  fill={isDarkMode ? 'rgba(8, 47, 73, 0.4)' : 'rgba(224, 242, 254, 0.4)'}
                  stroke={isDarkMode ? '#0284C7' : '#7DD3FC'}
                  strokeWidth="1.5"
                />
                <text
                  x="735"
                  y="68"
                  fill={isDarkMode ? '#38BDF8' : '#0284C7'}
                  fontSize="12"
                  fontWeight="bold"
                  letterSpacing="0.5"
                >
                  {isArabic ? 'المنطقة 3A: مطياف الانبعاث البصري إيشيل (ICP-OES)' : 'ZONE 3A: ECHELLE OPTICAL POLYCHROMATOR (ICP-OES)'}
                </text>
              </g>
            )}

            {/* Zone 4: Mass Spectrometer Hyphenation (ICP-MS) */}
            {isMsVisible && (
              <g opacity={isMsVisible ? 1 : 0.2} className="transition-opacity duration-300">
                <rect
                  x="720"
                  y="400"
                  width="600"
                  height="340"
                  rx="18"
                  fill={isDarkMode ? 'rgba(59, 7, 100, 0.4)' : 'rgba(243, 232, 255, 0.4)'}
                  stroke={isDarkMode ? '#9333EA' : '#D8B4FE'}
                  strokeWidth="1.5"
                />
                <text
                  x="735"
                  y="428"
                  fill={isDarkMode ? '#C084FC' : '#9333EA'}
                  fontSize="12"
                  fontWeight="bold"
                  letterSpacing="0.5"
                >
                  {isArabic ? 'المنطقة 3B: مطياف الكتلة وخلية الاصطدام (ICP-MS)' : 'ZONE 3B: VACUUM INTERFACE, CRC & QUADRUPOLE (ICP-MS)'}
                </text>
              </g>
            )}

            {/* ========================================================== */}
            {/* FLUIDIC & PNEUMATIC PIPELINES & ANIMATED FLOW DASHES       */}
            {/* ========================================================== */}

            {/* 1. Argon Gas lines from supply to torch */}
            {/* Coolant Argon (15 L/min) */}
            <path
              d="M 120 180 L 320 180 L 320 340 L 460 340"
              fill="none"
              stroke="#0284C7"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 120 180 L 320 180 L 320 340 L 460 340"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2"
              className="animated-argon-flow"
            />

            {/* Auxiliary Argon (0.5 L/min) */}
            <path
              d="M 120 220 L 300 220 L 300 370 L 460 370"
              fill="none"
              stroke="#0D9488"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M 120 220 L 300 220 L 300 370 L 460 370"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="1.5"
              className="animated-argon-flow"
            />

            {/* Nebulizer Argon into Concentric Nebulizer */}
            <path
              d="M 120 260 L 190 260 L 190 480 L 210 480"
              fill="none"
              stroke="#2563EB"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 120 260 L 190 260 L 190 480 L 210 480"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2"
              className="animated-argon-flow"
            />

            {/* 2. Liquid sample line from peristaltic pump into nebulizer */}
            <path
              d="M 110 520 L 110 480 L 210 480"
              fill="none"
              stroke="#10B981"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 110 520 L 110 480 L 210 480"
              fill="none"
              stroke="#A7F3D0"
              strokeWidth="2"
              className="animated-sample-flow"
            />

            {/* 3. Aerosol stream from cyclonic spray chamber to central torch injector */}
            <path
              d="M 330 460 L 370 460 L 370 395 L 460 395"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 330 460 L 370 460 L 370 395 L 460 395"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              className="animated-sample-flow"
            />

            {/* 4. Drain from spray chamber to waste trap */}
            <path
              d="M 270 520 L 270 650 L 330 650"
              fill="none"
              stroke="#64748B"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Luminous Argon & Sample Aerosol Flow Particles */}
            <SvgFlowParticles
              paths={[
                { d: 'M 120 180 L 320 180 L 320 340 L 460 340', color: '#38bdf8', duration: '2.6', radius: 3.0, particles: 3 },
                { d: 'M 120 220 L 300 220 L 300 370 L 460 370', color: '#2dd4bf', duration: '2.6', radius: 2.5, particles: 2 },
                { d: 'M 120 260 L 190 260 L 190 480 L 210 480', color: '#60a5fa', duration: '2.4', radius: 2.8, particles: 2 },
                { d: 'M 110 520 L 110 480 L 210 480', color: '#34d399', duration: '1.8', radius: 3.0, particles: 2 },
                { d: 'M 330 460 L 370 460 L 370 395 L 460 395', color: '#7dd3fc', duration: '1.9', radius: 3.2, particles: 3 },
              ]}
            />

            {/* ========================================================== */}
            {/* OPTICAL & MASS DETECTION PATHWAYS                         */}
            {/* ========================================================== */}

            {/* Branch A: Optical Beam (OES Mode) */}
            {isOesVisible && (
              <g opacity={isOesVisible ? 1 : 0.15}>
                {/* Axial Optical View Path */}
                <path
                  d="M 620 380 L 760 380 L 760 210 L 820 210"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 620 380 L 760 380 L 760 210 L 820 210"
                  fill="none"
                  stroke="#FEF08A"
                  strokeWidth="2"
                  className="animated-light-beam"
                />

                {/* Radial Optical View Path */}
                <path
                  d="M 560 330 L 560 260 L 760 260 L 760 210"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Light through Polychromator slit to Echelle Grating */}
                <path
                  d="M 820 210 L 910 210 L 980 150"
                  fill="none"
                  stroke="url(#spectrumRainbow)"
                  strokeWidth="5"
                />
                {/* Dispersed multi-order beams onto CID/CCD */}
                <polygon
                  points="980,150 1150,110 1150,220"
                  fill="url(#spectrumRainbow)"
                  opacity="0.35"
                />
                <path
                  d="M 980 150 L 1150 165"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                  className="animated-light-beam"
                />
                <SvgFlowParticles
                  paths={[
                    { d: 'M 620 380 L 760 380 L 760 210 L 820 210', color: '#fbbf24', duration: '1.9', radius: 3.1, particles: 3 },
                    { d: 'M 820 210 L 910 210 L 980 150 L 1150 165', color: '#f59e0b', duration: '1.8', radius: 2.9, particles: 2 },
                  ]}
                />
              </g>
            )}

            {/* Branch B: Ion Beam into MS Add-on Module */}
            {isMsVisible && (
              <g opacity={isMsVisible ? 1 : 0.15}>
                {/* Ion extraction through cones */}
                <path
                  d="M 610 400 L 740 400 L 740 550 L 780 550"
                  fill="none"
                  stroke="#A855F7"
                  strokeWidth="4"
                />
                <path
                  d="M 780 550 L 900 550 L 1020 550 L 1170 550"
                  fill="none"
                  stroke="#C084FC"
                  strokeWidth="3"
                  className="animated-ion-beam"
                />
                <SvgFlowParticles
                  paths={[
                    { d: 'M 610 400 L 740 400 L 740 550 L 780 550', color: '#c084fc', duration: '1.7', radius: 3.3, particles: 3 },
                    { d: 'M 780 550 L 900 550 L 1020 550 L 1170 550', color: '#e879f9', duration: '1.9', radius: 3.1, particles: 3 },
                  ]}
                />
              </g>
            )}

            {/* ========================================================== */}
            {/* HARDWARE MODULE CARDS & INTERACTIVE NODES                  */}
            {/* ========================================================== */}

            {/* MODULE 1: ARGON GAS CONTROLLERS (MFCs) */}
            <g
              className="interactive-node cursor-pointer transition-all duration-200"
              onClick={() => handleModuleClick('icp_gas_controller')}
              onMouseEnter={() => setHoveredCompId('icp_gas_controller')}
              onMouseLeave={() => setHoveredCompId(null)}
            >
              <rect
                x="60"
                y="110"
                width="200"
                height="190"
                rx="14"
                fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                stroke={
                  selectedCompId === 'icp_gas_controller' || hoveredCompId === 'icp_gas_controller'
                    ? '#0284C7'
                    : isDarkMode
                    ? '#334155'
                    : '#CBD5E1'
                }
                strokeWidth={selectedCompId === 'icp_gas_controller' ? 3 : 1.5}
                className="drop-shadow-md"
              />
              <rect x="75" y="125" width="28" height="28" rx="8" fill="#0284C7" />
              <Wind className="w-4 h-4 text-white" x="81" y="131" />
              <text
                x="115"
                y="138"
                fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                fontSize="13"
                fontWeight="bold"
              >
                {isArabic ? 'متحكمات تدفق الآرغون' : 'Argon Gas MFCs'}
              </text>
              <text
                x="115"
                y="152"
                fill={isDarkMode ? '#94A3B8' : '#64748B'}
                fontSize="10"
              >
                {isArabic ? '3 قنوات رقمية عالية النقاوة' : '3-Channel Digital Mass Flow'}
              </text>

              {/* MFC Channels readouts */}
              <g transform="translate(75, 170)">
                <rect x="0" y="0" width="170" height="24" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                <text x="8" y="16" fill="#0284C7" fontSize="10" fontWeight="bold">Coolant Ar:</text>
                <text x="160" y="16" textAnchor="end" fill={isDarkMode ? '#E2E8F0' : '#1E293B'} fontSize="10" fontFamily="monospace">15.0 L/min</text>

                <rect x="0" y="32" width="170" height="24" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                <text x="8" y="48" fill="#0D9488" fontSize="10" fontWeight="bold">Auxiliary Ar:</text>
                <text x="160" y="48" textAnchor="end" fill={isDarkMode ? '#E2E8F0' : '#1E293B'} fontSize="10" fontFamily="monospace">0.50 L/min</text>

                <rect x="0" y="64" width="170" height="24" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                <text x="8" y="80" fill="#2563EB" fontSize="10" fontWeight="bold">Nebulizer Ar:</text>
                <text x="160" y="80" textAnchor="end" fill={isDarkMode ? '#E2E8F0' : '#1E293B'} fontSize="10" fontFamily="monospace">0.75 L/min</text>
              </g>

              {/* Status pill */}
              <circle cx="236" cy="130" r="4" fill="#10B981" />
            </g>

            {/* MODULE 2: SAMPLE INTRODUCTION (PERISTALTIC PUMP & PELTIER SPRAY CHAMBER) */}
            <g
              className="interactive-node cursor-pointer transition-all duration-200"
              onClick={() => handleModuleClick('icp_sample_intro')}
              onMouseEnter={() => setHoveredCompId('icp_sample_intro')}
              onMouseLeave={() => setHoveredCompId(null)}
            >
              <rect
                x="60"
                y="350"
                width="310"
                height="220"
                rx="14"
                fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                stroke={
                  selectedCompId === 'icp_sample_intro' || hoveredCompId === 'icp_sample_intro'
                    ? '#10B981'
                    : isDarkMode
                    ? '#334155'
                    : '#CBD5E1'
                }
                strokeWidth={selectedCompId === 'icp_sample_intro' ? 3 : 1.5}
                className="drop-shadow-md"
              />
              <rect x="75" y="365" width="28" height="28" rx="8" fill="#10B981" />
              <Droplets className="w-4 h-4 text-white" x="81" y="371" />
              <text
                x="115"
                y="378"
                fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                fontSize="13"
                fontWeight="bold"
              >
                {isArabic ? 'نظام إدخال العينة والرذاذ' : 'Sample Intro & Spray Chamber'}
              </text>
              <text
                x="115"
                y="392"
                fill={isDarkMode ? '#94A3B8' : '#64748B'}
                fontSize="10"
              >
                {isArabic ? 'مضخة تمعجية وحجرة رذاذ بلتييه (2°C)' : 'Peristaltic Pump & Peltier Cyclonic (2°C)'}
              </text>

              {/* Peristaltic Pump Visual Cassette */}
              <g transform="translate(80, 420)">
                <rect x="0" y="0" width="80" height="90" rx="8" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} stroke="#64748B" strokeWidth="1" />
                {/* Rotating pump head circle */}
                <circle cx="40" cy="45" r="30" fill={isDarkMode ? '#334155' : '#E2E8F0'} stroke="#0284C7" strokeWidth="2" />
                {/* 6 rollers */}
                <circle cx="40" cy="22" r="5" fill="#0284C7" />
                <circle cx="60" cy="33" r="5" fill="#0284C7" />
                <circle cx="60" cy="57" r="5" fill="#0284C7" />
                <circle cx="40" cy="68" r="5" fill="#0284C7" />
                <circle cx="20" cy="57" r="5" fill="#0284C7" />
                <circle cx="20" cy="33" r="5" fill="#0284C7" />
                <text x="40" y="49" textAnchor="middle" fill={isDarkMode ? '#94A3B8' : '#475569'} fontSize="8" fontWeight="bold">PUMP</text>
                <text x="40" y="102" textAnchor="middle" fill="#10B981" fontSize="9" fontWeight="bold">1.0 mL/min</text>
              </g>

              {/* Cyclonic Spray Chamber Visual */}
              <g transform="translate(190, 420)">
                <rect x="0" y="0" width="160" height="120" rx="10" fill={isDarkMode ? '#1e293b' : '#F8FAFC'} stroke="#38BDF8" strokeWidth="1.5" />
                {/* Glass Chamber Outline */}
                <path
                  d="M 20 25 C 20 15, 80 15, 80 25 L 80 85 C 80 100, 50 105, 50 115 L 50 120"
                  fill="url(#quartzGrad)"
                  stroke="#38BDF8"
                  strokeWidth="2"
                />
                {/* Concentric Nebulizer Nozzle */}
                <rect x="5" y="45" width="25" height="10" rx="3" fill="#0284C7" />
                {/* Swirling mist aerosol */}
                <circle cx="50" cy="50" r="14" fill="#38BDF8" opacity="0.3" />
                <circle cx="50" cy="50" r="8" fill="#FFFFFF" opacity="0.6" />
                {/* Peltier temperature badge */}
                <rect x="95" y="15" width="55" height="22" rx="5" fill="#065F46" />
                <text x="122" y="30" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontWeight="bold">2.0 °C</text>
                <text x="122" y="52" textAnchor="middle" fill={isDarkMode ? '#94A3B8' : '#64748B'} fontSize="9">Peltier Chilled</text>
                <text x="122" y="70" textAnchor="middle" fill="#10B981" fontSize="9" fontWeight="bold">&lt; 10 µm Mist</text>
                <text x="122" y="90" textAnchor="middle" fill="#EF4444" fontSize="8">Drain &gt; 98%</text>
              </g>

              <circle cx="346" cy="370" r="4" fill="#10B981" />
            </g>

            {/* MODULE 3: RECIRCULATING CHILLER & EXHAUST */}
            <g
              className="interactive-node cursor-pointer transition-all duration-200"
              onClick={() => handleModuleClick('icp_chiller_exhaust')}
              onMouseEnter={() => setHoveredCompId('icp_chiller_exhaust')}
              onMouseLeave={() => setHoveredCompId(null)}
            >
              <rect
                x="60"
                y="590"
                width="310"
                height="120"
                rx="14"
                fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                stroke={
                  selectedCompId === 'icp_chiller_exhaust' || hoveredCompId === 'icp_chiller_exhaust'
                    ? '#06B6D4'
                    : isDarkMode
                    ? '#334155'
                    : '#CBD5E1'
                }
                strokeWidth={selectedCompId === 'icp_chiller_exhaust' ? 3 : 1.5}
                className="drop-shadow-md"
              />
              <rect x="75" y="605" width="28" height="28" rx="8" fill="#06B6D4" />
              <Thermometer className="w-4 h-4 text-white" x="81" y="611" />
              <text
                x="115"
                y="618"
                fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                fontSize="13"
                fontWeight="bold"
              >
                {isArabic ? 'وحدة التبريد وشفط العوادم' : 'Recirculating Chiller & Exhaust'}
              </text>
              <text
                x="115"
                y="632"
                fill={isDarkMode ? '#94A3B8' : '#64748B'}
                fontSize="10"
              >
                {isArabic ? 'تبريد مائي لملف RF والمخاريط + سحب الغازات' : 'Coil & Cone Chiller (18°C) + Vent Interlock'}
              </text>

              <g transform="translate(75, 650)">
                <rect x="0" y="0" width="135" height="38" rx="8" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                <text x="10" y="16" fill="#06B6D4" fontSize="9" fontWeight="bold">Chiller Loop:</text>
                <text x="10" y="30" fill={isDarkMode ? '#E2E8F0' : '#1E293B'} fontSize="11" fontWeight="bold">18.0 °C (1.5 L/min)</text>

                <rect x="145" y="0" width="135" height="38" rx="8" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                <text x="155" y="16" fill="#10B981" fontSize="9" fontWeight="bold">Exhaust Hood:</text>
                <text x="155" y="30" fill={isDarkMode ? '#E2E8F0' : '#1E293B'} fontSize="11" fontWeight="bold">6.8 m³/min (OK)</text>
              </g>
            </g>

            {/* MODULE 4: QUARTZ TORCH & ARGON PLASMA (CENTRAL HEART) */}
            <g
              className="interactive-node cursor-pointer transition-all duration-200"
              onClick={() => handleModuleClick('icp_torch_plasma')}
              onMouseEnter={() => setHoveredCompId('icp_torch_plasma')}
              onMouseLeave={() => setHoveredCompId(null)}
            >
              <rect
                x="440"
                y="110"
                width="240"
                height="390"
                rx="16"
                fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                stroke={
                  selectedCompId === 'icp_torch_plasma' || hoveredCompId === 'icp_torch_plasma'
                    ? '#F59E0B'
                    : isDarkMode
                    ? '#334155'
                    : '#CBD5E1'
                }
                strokeWidth={selectedCompId === 'icp_torch_plasma' ? 3.5 : 2}
                className="drop-shadow-lg"
              />
              <rect x="455" y="125" width="28" height="28" rx="8" fill="#F59E0B" />
              <Flame className="w-4 h-4 text-white" x="461" y="131" />
              <text
                x="495"
                y="138"
                fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                fontSize="13"
                fontWeight="bold"
              >
                {isArabic ? 'شعلة الكوارتز والبلازما' : 'Quartz Torch & Plasma'}
              </text>
              <text
                x="495"
                y="152"
                fill={isDarkMode ? '#94A3B8' : '#64748B'}
                fontSize="10"
              >
                {isArabic ? 'بلازما غاز الآرغون 10,000 كلفن' : 'Demountable Torch · 10,000 K'}
              </text>

              {/* Torch Anatomy Illustration */}
              <g transform="translate(460, 180)">
                {/* 3 Concentric Quartz Tubes */}
                {/* Outer tube */}
                <rect x="0" y="100" width="100" height="140" rx="10" fill="url(#quartzGrad)" stroke="#38BDF8" strokeWidth="2" opacity="0.7" />
                {/* Middle tube */}
                <rect x="15" y="120" width="70" height="120" rx="6" fill="none" stroke="#0D9488" strokeWidth="1.5" opacity="0.6" />
                {/* Central Injector tube (2.0 mm) */}
                <rect x="35" y="140" width="30" height="100" rx="3" fill="#F8FAFC" stroke="#0284C7" strokeWidth="1.5" />
                <text x="50" y="225" textAnchor="middle" fill="#0284C7" fontSize="7" fontWeight="bold">INJECTOR</text>

                {/* Copper RF Induction Coil wraps around the quartz torch */}
                <g fill="none" stroke="url(#rfCoilCopper)" strokeWidth="8" strokeLinecap="round">
                  <path d="M -8 115 Q 50 100 108 115" />
                  <path d="M -8 135 Q 50 120 108 135" />
                  <path d="M -8 155 Q 50 140 108 155" />
                  <path d="M -8 175 Q 50 160 108 175" />
                </g>

                {/* THE 10,000 K ARGON PLASMA FIREBALL */}
                <g className="plasma-pulse-element">
                  {/* Outer glow */}
                  <ellipse cx="50" cy="70" rx="42" ry="70" fill="url(#plasmaCore)" />
                  {/* Toroidal doughnut core */}
                  <ellipse cx="50" cy="70" rx="22" ry="40" fill="#FFFFFF" opacity="0.85" />
                  {/* Central cool channel where aerosol is introduced */}
                  <line x1="50" y1="140" x2="50" y2="10" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="3 3" />
                </g>

                {/* Temperature Zone Markers */}
                <g transform="translate(115, 20)">
                  <rect x="0" y="0" width="90" height="22" rx="4" fill="#7F1D1D" />
                  <text x="45" y="14" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontWeight="bold">NAZ: ~8,000 K</text>

                  <rect x="0" y="30" width="90" height="22" rx="4" fill="#9A3412" />
                  <text x="45" y="44" textAnchor="middle" fill="#FDBA74" fontSize="9" fontWeight="bold">IRZ: ~6,000 K</text>

                  <rect x="0" y="60" width="90" height="22" rx="4" fill="#1E293B" />
                  <text x="45" y="74" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="bold">PHZ: ~2,000 K</text>
                </g>
              </g>

              {/* Status pill */}
              <circle cx="660" cy="130" r="4" fill="#F59E0B"  />
              <circle cx="660" cy="130" r="4" fill="#F59E0B" />
            </g>

            {/* MODULE 5: SOLID-STATE RF GENERATOR */}
            <g
              className="interactive-node cursor-pointer transition-all duration-200"
              onClick={() => handleModuleClick('icp_rf_generator')}
              onMouseEnter={() => setHoveredCompId('icp_rf_generator')}
              onMouseLeave={() => setHoveredCompId(null)}
            >
              <rect
                x="440"
                y="520"
                width="240"
                height="190"
                rx="16"
                fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                stroke={
                  selectedCompId === 'icp_rf_generator' || hoveredCompId === 'icp_rf_generator'
                    ? '#D97706'
                    : isDarkMode
                    ? '#334155'
                    : '#CBD5E1'
                }
                strokeWidth={selectedCompId === 'icp_rf_generator' ? 3 : 1.5}
                className="drop-shadow-md"
              />
              <rect x="455" y="535" width="28" height="28" rx="8" fill="#D97706" />
              <Zap className="w-4 h-4 text-white" x="461" y="541" />
              <text
                x="495"
                y="548"
                fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                fontSize="13"
                fontWeight="bold"
              >
                {isArabic ? 'مولد الترددات الراديوية RF' : 'Solid-State RF Generator'}
              </text>
              <text
                x="495"
                y="562"
                fill={isDarkMode ? '#94A3B8' : '#64748B'}
                fontSize="10"
              >
                {isArabic ? '27.12 ميغاهرتز ومواءمة المعاوقة' : '27.12 MHz · Dynamic Matching'}
              </text>

              <g transform="translate(455, 580)">
                <rect x="0" y="0" width="210" height="28" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                <text x="10" y="18" fill="#D97706" fontSize="10" fontWeight="bold">Forward RF Power:</text>
                <text x="200" y="18" textAnchor="end" fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">1350 W</text>

                <rect x="0" y="34" width="210" height="28" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                <text x="10" y="52" fill="#10B981" fontSize="10" fontWeight="bold">Reflected Power:</text>
                <text x="200" y="52" textAnchor="end" fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">&lt; 2 W (Matched)</text>

                <rect x="0" y="68" width="210" height="28" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                <text x="10" y="86" fill="#38BDF8" fontSize="10" fontWeight="bold">Operating Frequency:</text>
                <text x="200" y="86" textAnchor="end" fill={isDarkMode ? '#E2E8F0' : '#1E293B'} fontSize="11" fontWeight="bold" fontFamily="monospace">27.120 MHz</text>
              </g>

              <circle cx="660" cy="540" r="4" fill="#10B981" />
            </g>

            {/* MODULE 6: DUAL-VIEW OPTICAL INTERFACE (ICP-OES) */}
            {isOesVisible && (
              <g
                className="interactive-node cursor-pointer transition-all duration-200"
                onClick={() => handleModuleClick('icp_dual_view_optics')}
                onMouseEnter={() => setHoveredCompId('icp_dual_view_optics')}
                onMouseLeave={() => setHoveredCompId(null)}
              >
                <rect
                  x="740"
                  y="90"
                  width="180"
                  height="140"
                  rx="14"
                  fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                  stroke={
                    selectedCompId === 'icp_dual_view_optics' || hoveredCompId === 'icp_dual_view_optics'
                      ? '#0284C7'
                      : isDarkMode
                      ? '#334155'
                      : '#CBD5E1'
                  }
                  strokeWidth={selectedCompId === 'icp_dual_view_optics' ? 3 : 1.5}
                  className="drop-shadow-md"
                />
                <rect x="755" y="105" width="28" height="28" rx="8" fill="#0284C7" />
                <Eye className="w-4 h-4 text-white" x="761" y="111" />
                <text
                  x="792"
                  y="118"
                  fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                  fontSize="12"
                  fontWeight="bold"
                >
                  {isArabic ? 'الرؤية البصرية المزدوجة' : 'Dual-View Optics'}
                </text>
                <text
                  x="792"
                  y="132"
                  fill={isDarkMode ? '#94A3B8' : '#64748B'}
                  fontSize="9"
                >
                  {isArabic ? 'محورية ونصف قطرية وسكين الغاز' : 'Axial & Radial + Shear Gas'}
                </text>

                {/* Badges for Axial and Radial */}
                <g transform="translate(755, 150)">
                  <rect x="0" y="0" width="150" height="28" rx="6" fill="#0C4A6E" />
                  <text x="8" y="17" fill="#38BDF8" fontSize="9" fontWeight="bold">Axial View:</text>
                  <text x="142" y="17" textAnchor="end" fill="#BAE6FD" fontSize="9" fontWeight="bold">Trace (Sub-ppb)</text>

                  <rect x="0" y="34" width="150" height="28" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                  <text x="8" y="51" fill="#64748B" fontSize="9" fontWeight="bold">Radial View:</text>
                  <text x="142" y="51" textAnchor="end" fill={isDarkMode ? '#E2E8F0' : '#1E293B'} fontSize="9" fontWeight="bold">Major (up to %)</text>
                </g>
              </g>
            )}

            {/* MODULE 7: ECHELLE POLYCHROMATOR (ICP-OES) */}
            {isOesVisible && (
              <g
                className="interactive-node cursor-pointer transition-all duration-200"
                onClick={() => handleModuleClick('icp_echelle_polychromator')}
                onMouseEnter={() => setHoveredCompId('icp_echelle_polychromator')}
                onMouseLeave={() => setHoveredCompId(null)}
              >
                <rect
                  x="940"
                  y="90"
                  width="180"
                  height="140"
                  rx="14"
                  fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                  stroke={
                    selectedCompId === 'icp_echelle_polychromator' || hoveredCompId === 'icp_echelle_polychromator'
                      ? '#6366F1'
                      : isDarkMode
                      ? '#334155'
                      : '#CBD5E1'
                  }
                  strokeWidth={selectedCompId === 'icp_echelle_polychromator' ? 3 : 1.5}
                  className="drop-shadow-md"
                />
                <rect x="955" y="105" width="28" height="28" rx="8" fill="#6366F1" />
                <Layers className="w-4 h-4 text-white" x="961" y="111" />
                <text
                  x="992"
                  y="118"
                  fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                  fontSize="12"
                  fontWeight="bold"
                >
                  {isArabic ? 'مقياس إيشيل الطيفي' : 'Echelle Polychromator'}
                </text>
                <text
                  x="992"
                  y="132"
                  fill={isDarkMode ? '#94A3B8' : '#64748B'}
                  fontSize="9"
                >
                  {isArabic ? 'محزوز وموشور تشتيت متقاطع' : 'Echelle Grating & Prism'}
                </text>

                <g transform="translate(955, 150)">
                  <rect x="0" y="0" width="150" height="28" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                  <text x="8" y="17" fill="#6366F1" fontSize="9" fontWeight="bold">Spectral Range:</text>
                  <text x="142" y="17" textAnchor="end" fill={isDarkMode ? '#E2E8F0' : '#1E293B'} fontSize="9" fontWeight="bold" fontFamily="monospace">165–850 nm</text>

                  <rect x="0" y="34" width="150" height="28" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                  <text x="8" y="51" fill="#10B981" fontSize="9" fontWeight="bold">Optical Resolution:</text>
                  <text x="142" y="51" textAnchor="end" fill="#10B981" fontSize="9" fontWeight="bold" fontFamily="monospace">&lt; 0.006 nm</text>
                </g>
              </g>
            )}

            {/* MODULE 8: SOLID-STATE DETECTOR ARRAY (CID/CCD) */}
            {isOesVisible && (
              <g
                className="interactive-node cursor-pointer transition-all duration-200"
                onClick={() => handleModuleClick('icp_solid_detector')}
                onMouseEnter={() => setHoveredCompId('icp_solid_detector')}
                onMouseLeave={() => setHoveredCompId(null)}
              >
                <rect
                  x="1140"
                  y="90"
                  width="160"
                  height="260"
                  rx="14"
                  fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                  stroke={
                    selectedCompId === 'icp_solid_detector' || hoveredCompId === 'icp_solid_detector'
                      ? '#38BDF8'
                      : isDarkMode
                      ? '#334155'
                      : '#CBD5E1'
                  }
                  strokeWidth={selectedCompId === 'icp_solid_detector' ? 3 : 1.5}
                  className="drop-shadow-md"
                />
                <rect x="1155" y="105" width="28" height="28" rx="8" fill="#0284C7" />
                <Cpu className="w-4 h-4 text-white" x="1161" y="111" />
                <text
                  x="1190"
                  y="118"
                  fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                  fontSize="12"
                  fontWeight="bold"
                >
                  {isArabic ? 'كاشف CID / CCD' : 'CID/CCD Array'}
                </text>
                <text
                  x="1190"
                  y="132"
                  fill={isDarkMode ? '#94A3B8' : '#64748B'}
                  fontSize="9"
                >
                  {isArabic ? 'تسجيل متزامن (-40°C)' : 'Simultaneous (-40°C)'}
                </text>

                {/* 2D Echellogram Visual representation */}
                <g transform="translate(1155, 150)">
                  <rect x="0" y="0" width="130" height="90" rx="8" fill="#030712" stroke="#0284C7" strokeWidth="1" />
                  {/* Simulated bright spectral spots on the 2D detector array */}
                  <circle cx="20" cy="25" r="3" fill="#EF4444" />
                  <text x="28" y="27" fill="#FCA5A5" fontSize="7">Fe 238</text>

                  <circle cx="45" cy="50" r="3" fill="#F59E0B" />
                  <text x="53" y="52" fill="#FDE68A" fontSize="7">Na 589</text>

                  <circle cx="75" cy="20" r="3" fill="#10B981" />
                  <text x="83" y="22" fill="#A7F3D0" fontSize="7">Cu 324</text>

                  <circle cx="25" cy="70" r="3" fill="#38BDF8" />
                  <text x="33" y="72" fill="#BAE6FD" fontSize="7">Pb 220</text>

                  <circle cx="80" cy="65" r="4" fill="#C084FC" />
                  <text x="88" y="67" fill="#E9D5FF" fontSize="7">As 189</text>

                  <text x="65" y="85" textAnchor="middle" fill="#38BDF8" fontSize="8" fontWeight="bold">2D ECHELLOGRAM</text>
                </g>

                {/* Cooling Badge */}
                <g transform="translate(1155, 255)">
                  <rect x="0" y="0" width="130" height="24" rx="6" fill="#1E3A8A" />
                  <text x="65" y="16" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="bold">Peltier: -40.0 °C</text>
                </g>
              </g>
            )}

            {/* MODULE 9: MS INTERFACE CONES (SAMPLER & SKIMMER) */}
            {isMsVisible && (
              <g
                className="interactive-node cursor-pointer transition-all duration-200"
                onClick={() => handleModuleClick('icp_ms_interface_cones')}
                onMouseEnter={() => setHoveredCompId('icp_ms_interface_cones')}
                onMouseLeave={() => setHoveredCompId(null)}
              >
                <rect
                  x="740"
                  y="450"
                  width="180"
                  height="260"
                  rx="14"
                  fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                  stroke={
                    selectedCompId === 'icp_ms_interface_cones' || hoveredCompId === 'icp_ms_interface_cones'
                      ? '#A855F7'
                      : isDarkMode
                      ? '#334155'
                      : '#CBD5E1'
                  }
                  strokeWidth={selectedCompId === 'icp_ms_interface_cones' ? 3 : 1.5}
                  className="drop-shadow-md"
                />
                <rect x="755" y="465" width="28" height="28" rx="8" fill="#A855F7" />
                <Zap className="w-4 h-4 text-white" x="761" y="471" />
                <text
                  x="792"
                  y="478"
                  fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                  fontSize="12"
                  fontWeight="bold"
                >
                  {isArabic ? 'مخاريط واجهة التخلية' : 'Vacuum Interface Cones'}
                </text>
                <text
                  x="792"
                  y="492"
                  fill={isDarkMode ? '#94A3B8' : '#64748B'}
                  fontSize="9"
                >
                  {isArabic ? 'مخروط السحب ومخروط القشط (Ni/Pt)' : 'Sampler & Skimmer Cones'}
                </text>

                {/* Cone Graphic Cutaway */}
                <g transform="translate(760, 510)">
                  {/* Vacuum Expansion Chamber */}
                  <rect x="0" y="0" width="140" height="90" rx="8" fill={isDarkMode ? '#1e1b4b' : '#FAF5FF'} stroke="#9333EA" strokeWidth="1" />

                  {/* Sampler Cone (1.0 mm orifice) */}
                  <polygon points="15,20 35,45 15,70" fill="url(#coneMetalGrad)" stroke="#94A3B8" strokeWidth="1" />
                  <text x="25" y="82" textAnchor="middle" fill="#A855F7" fontSize="8" fontWeight="bold">Sampler</text>
                  <text x="25" y="92" textAnchor="middle" fill={isDarkMode ? '#94A3B8' : '#64748B'} fontSize="7">1.0 mm</text>

                  {/* Supersonic shockwave / Zone of silence */}
                  <path d="M 45 35 Q 55 45 45 55" fill="none" stroke="#C084FC" strokeWidth="2" strokeDasharray="2 2" />

                  {/* Skimmer Cone (0.4 mm orifice) */}
                  <polygon points="65,26 82,45 65,64" fill="url(#coneMetalGrad)" stroke="#94A3B8" strokeWidth="1" />
                  <text x="75" y="82" textAnchor="middle" fill="#C084FC" fontSize="8" fontWeight="bold">Skimmer</text>
                  <text x="75" y="92" textAnchor="middle" fill={isDarkMode ? '#94A3B8' : '#64748B'} fontSize="7">0.4 mm</text>

                  {/* Ion extraction lenses */}
                  <rect x="95" y="30" width="6" height="30" rx="2" fill="#A855F7" />
                  <rect x="105" y="25" width="6" height="40" rx="2" fill="#9333EA" />
                  <rect x="115" y="32" width="6" height="26" rx="2" fill="#7E22CE" />
                </g>

                {/* Vacuum pressure indicator */}
                <g transform="translate(755, 625)">
                  <rect x="0" y="0" width="150" height="36" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                  <text x="10" y="15" fill="#A855F7" fontSize="9" fontWeight="bold">Interface Stage 1:</text>
                  <text x="10" y="29" fill={isDarkMode ? '#E2E8F0' : '#1E293B'} fontSize="11" fontWeight="bold" fontFamily="monospace">1.82 mbar (Roughing)</text>
                </g>
              </g>
            )}

            {/* MODULE 10: COLLISION / REACTION CELL (CRC / KED) */}
            {isMsVisible && (
              <g
                className="interactive-node cursor-pointer transition-all duration-200"
                onClick={() => handleModuleClick('icp_ms_collision_cell')}
                onMouseEnter={() => setHoveredCompId('icp_ms_collision_cell')}
                onMouseLeave={() => setHoveredCompId(null)}
              >
                <rect
                  x="940"
                  y="450"
                  width="180"
                  height="260"
                  rx="14"
                  fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                  stroke={
                    selectedCompId === 'icp_ms_collision_cell' || hoveredCompId === 'icp_ms_collision_cell'
                      ? '#C084FC'
                      : isDarkMode
                      ? '#334155'
                      : '#CBD5E1'
                  }
                  strokeWidth={selectedCompId === 'icp_ms_collision_cell' ? 3 : 1.5}
                  className="drop-shadow-md"
                />
                <rect x="955" y="465" width="28" height="28" rx="8" fill="#9333EA" />
                <Activity className="w-4 h-4 text-white" x="961" y="471" />
                <text
                  x="992"
                  y="478"
                  fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                  fontSize="12"
                  fontWeight="bold"
                >
                  {isArabic ? 'خلية التصادم والتفاعل CRC' : 'Collision Cell (CRC)'}
                </text>
                <text
                  x="992"
                  y="492"
                  fill={isDarkMode ? '#94A3B8' : '#64748B'}
                  fontSize="9"
                >
                  {isArabic ? 'إزالة التداخلات بغاز He ونمط KED' : 'Octapole · Helium KED'}
                </text>

                {/* Octapole rods & Helium Collision Graphic */}
                <g transform="translate(955, 510)">
                  <rect x="0" y="0" width="150" height="90" rx="8" fill={isDarkMode ? '#2e1065' : '#FAF5FF'} stroke="#A855F7" strokeWidth="1" />
                  {/* Octapole rods representation */}
                  <line x1="20" y1="25" x2="130" y2="25" stroke="#C084FC" strokeWidth="4" strokeLinecap="round" />
                  <line x1="20" y1="65" x2="130" y2="65" stroke="#C084FC" strokeWidth="4" strokeLinecap="round" />
                  {/* Helium collision gas atoms */}
                  <circle cx="45" cy="45" r="4" fill="#38BDF8" opacity="0.8" />
                  <circle cx="75" cy="38" r="4" fill="#38BDF8" opacity="0.8" />
                  <circle cx="105" cy="50" r="4" fill="#38BDF8" opacity="0.8" />

                  {/* KED Energy Barrier illustration */}
                  <line x1="135" y1="20" x2="135" y2="70" stroke="#EF4444" strokeWidth="2.5" />
                  <text x="75" y="80" textAnchor="middle" fill="#38BDF8" fontSize="8" fontWeight="bold">He Collisions (KED)</text>
                </g>

                {/* Polyatomic Interferences resolved */}
                <g transform="translate(955, 615)">
                  <rect x="0" y="0" width="150" height="42" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                  <text x="8" y="15" fill="#EF4444" fontSize="8" fontWeight="bold">ArO⁺ eliminated on ⁵⁶Fe⁺</text>
                  <text x="8" y="27" fill="#EF4444" fontSize="8" fontWeight="bold">ArCl⁺ eliminated on ⁷⁵As⁺</text>
                  <text x="8" y="38" fill="#10B981" fontSize="8" fontWeight="bold">He Flow: 4.5 mL/min</text>
                </g>
              </g>
            )}

            {/* MODULE 11: QUADRUPOLE MASS FILTER & ELECTRON MULTIPLIER DETECTOR */}
            {isMsVisible && (
              <g
                className="interactive-node cursor-pointer transition-all duration-200"
                onClick={() => handleModuleClick('icp_ms_quadrupole_detector')}
                onMouseEnter={() => setHoveredCompId('icp_ms_quadrupole_detector')}
                onMouseLeave={() => setHoveredCompId(null)}
              >
                <rect
                  x="1140"
                  y="450"
                  width="160"
                  height="260"
                  rx="14"
                  fill={isDarkMode ? '#0f172a' : '#FFFFFF'}
                  stroke={
                    selectedCompId === 'icp_ms_quadrupole_detector' || hoveredCompId === 'icp_ms_quadrupole_detector'
                      ? '#E879F9'
                      : isDarkMode
                      ? '#334155'
                      : '#CBD5E1'
                  }
                  strokeWidth={selectedCompId === 'icp_ms_quadrupole_detector' ? 3 : 1.5}
                  className="drop-shadow-md"
                />
                <rect x="1155" y="465" width="28" height="28" rx="8" fill="#C026D3" />
                <Sparkles className="w-4 h-4 text-white" x="1161" y="471" />
                <text
                  x="1190"
                  y="478"
                  fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                  fontSize="12"
                  fontWeight="bold"
                >
                  {isArabic ? 'مرشح الكتلة رباعي الأقطاب' : 'Quadrupole Filter'}
                </text>
                <text
                  x="1190"
                  y="492"
                  fill={isDarkMode ? '#94A3B8' : '#64748B'}
                  fontSize="9"
                >
                  {isArabic ? 'فصل m/z ومضاعف الإلكترونات' : 'm/z 2–260 · Electron Multiplier'}
                </text>

                {/* Hyperbolic 4-rod quadrupole visual */}
                <g transform="translate(1155, 510)">
                  <rect x="0" y="0" width="130" height="90" rx="8" fill="#030712" stroke="#C026D3" strokeWidth="1" />
                  {/* 4 hyperbolic rods */}
                  <circle cx="35" cy="30" r="10" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="2" />
                  <circle cx="75" cy="30" r="10" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="2" />
                  <circle cx="35" cy="65" r="10" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="2" />
                  <circle cx="75" cy="65" r="10" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="2" />
                  {/* Stable oscillating ion path */}
                  <path d="M 55 15 Q 60 45 55 80" fill="none" stroke="#E879F9" strokeWidth="2" />

                  {/* Dynode detector badge */}
                  <rect x="95" y="25" width="25" height="45" rx="4" fill="#581C87" />
                  <text x="107" y="52" textAnchor="middle" fill="#F0ABFC" fontSize="7" fontWeight="bold">EM</text>
                </g>

                {/* Sub-ppt and Isotopic capability */}
                <g transform="translate(1155, 615)">
                  <rect x="0" y="0" width="130" height="42" rx="6" fill={isDarkMode ? '#1e293b' : '#F1F5F9'} />
                  <text x="8" y="15" fill="#E879F9" fontSize="9" fontWeight="bold">Limit: &lt; 0.1 ppt</text>
                  <text x="8" y="28" fill="#10B981" fontSize="9" fontWeight="bold">Dual Pulse/Analog</text>
                  <text x="8" y="39" fill={isDarkMode ? '#94A3B8' : '#64748B'} fontSize="7">10 Orders Dynamic Range</text>
                </g>
              </g>
            )}

            {/* MODULE 12: DATA STATION & CHEMOMETRICS (BOTTOM BAR / WORKSTATION) */}
            <g
              className="interactive-node cursor-pointer transition-all duration-200"
              onClick={() => handleModuleClick('icp_workstation_software')}
              onMouseEnter={() => setHoveredCompId('icp_workstation_software')}
              onMouseLeave={() => setHoveredCompId(null)}
            >
              <rect
                x="440"
                y="716"
                width="860"
                height="26"
                rx="8"
                fill={
                  selectedCompId === 'icp_workstation_software' || hoveredCompId === 'icp_workstation_software'
                    ? '#0284C7'
                    : isDarkMode
                    ? '#1e293b'
                    : '#E2E8F0'
                }
                stroke={
                  selectedCompId === 'icp_workstation_software' || hoveredCompId === 'icp_workstation_software'
                    ? '#38BDF8'
                    : isDarkMode
                    ? '#334155'
                    : '#CBD5E1'
                }
                strokeWidth="1.5"
              />
              <circle cx="456" cy="729" r="4" fill="#10B981" />
              <text
                x="470"
                y="733"
                fill={isDarkMode ? '#F8FAFC' : '#0F172A'}
                fontSize="10"
                fontWeight="bold"
              >
                {isArabic
                  ? 'محطة معالجة البيانات والتحليل الطيفي (ICP-OES Chemometrics & 21 CFR Part 11 Software)'
                  : 'ICP-OES Data Station, Chemometrics & 21 CFR Part 11 Compliance Suite'}
              </text>
              <text
                x="1285"
                y="733"
                textAnchor="end"
                fill="#10B981"
                fontSize="9.5"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {isArabic ? 'متصل ومعاير بنجاح (Online)' : 'Active Link · Calibrated'}
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* 3.5 TOUCH & PAN HINT PILL */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none sm:hidden">
        <span className="px-3 py-1 rounded-full bg-slate-900/85 dark:bg-black/85 backdrop-blur-md text-[11px] font-bold text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5 shadow-lg">
          <Move className="w-3 h-3 text-cyan-400" />
          <span>{isArabic ? 'اسحب بإصبعك للتجول في المخطط' : 'Drag with finger to pan'}</span>
        </span>
      </div>

      {/* 4. COMPONENT DETAILS INSPECTOR DRAWER */}
      {activeComponent && (
        <div
          className={`absolute bottom-4 left-4 right-4 sm:bottom-auto sm:top-16 ${
            isArabic ? 'sm:left-4 sm:right-auto' : 'sm:right-4 sm:left-auto'
          } z-40 sm:w-96 max-h-[55dvh] sm:max-h-[calc(100dvh-140px)] flex flex-col rounded-2xl backdrop-blur-xl border shadow-2xl overflow-hidden transition-all duration-300 animate-in fade-in ${
            isDarkMode
              ? 'bg-[#0f172a]/95 border-slate-700 text-slate-100'
              : 'bg-white/95 border-slate-200 text-slate-800'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-cyan-600 text-white shadow-xs">
                {activeComponent.id.includes('ms') ? (
                  <Zap className="w-5 h-5" />
                ) : activeComponent.id.includes('plasma') || activeComponent.id.includes('torch') ? (
                  <Flame className="w-5 h-5" />
                ) : (
                  <Droplets className="w-5 h-5" />
                )}
              </span>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-cyan-600 dark:text-cyan-400">
                  {isArabic ? activeComponent.subtitleAr : activeComponent.subtitleEn}
                </span>
                <h3 className="text-sm font-bold leading-snug break-words">
                  {isArabic ? activeComponent.nameAr : activeComponent.nameEn}
                </h3>
              </div>
            </div>
            <button
              onClick={() => setSelectedCompId(null)}
              className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Drawer Scrollable Content */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
            {/* Brief Overview */}
            <div className="p-3 rounded-xl bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-100 dark:border-cyan-900/40 text-cyan-900 dark:text-cyan-200">
              <p className="leading-relaxed">
                {isArabic ? activeComponent.descriptionAr : activeComponent.descriptionEn}
              </p>
            </div>

            {/* Technical Highlights / Sections */}
            {activeComponent.informationSections.map((sec) => (
              <div
                key={sec.id}
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 space-y-1.5"
              >
                <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                  <span>{isArabic ? sec.labelAr : sec.labelEn}</span>
                </div>
                <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-[11px]">
                  {isArabic ? sec.titleAr : sec.titleEn}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-[11px]">
                  {isArabic ? sec.explanationAr : sec.explanationEn}
                </p>
              </div>
            ))}
          </div>

          {/* Drawer Footer CTA: Enter Level 3 Component View */}
          <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80">
            <button
              onClick={() => onSelectComponent(activeComponent)}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <span>{isArabic ? 'فتح الشرح التفصيلي والميكانيكي (المستوى 3)' : 'Open Deep Component View (Level 3)'}</span>
              {isArabic ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
