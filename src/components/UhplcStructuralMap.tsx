import React, { useState, useRef, useEffect, useMemo } from 'react';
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
  Sparkles,
  Zap,
  Flame,
  FileText,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Move,
} from 'lucide-react';
import { Instrument, Component, CategoryTheme } from '../types/models';
import { SvgFlowParticles } from './MotionPrimitives';

interface Props {
  instrument: Instrument;
  theme: CategoryTheme;
  isArabic: boolean;
  isDarkMode?: boolean;
  onSelectComponent: (component: Component) => void;
  onBackTo3D: () => void;
}

export const UhplcStructuralMap: React.FC<Props> = ({
  instrument,
  theme,
  isArabic,
  isDarkMode = false,
  onSelectComponent,
  onBackTo3D,
}) => {
  const [hoveredComponentId, setHoveredComponentId] = useState<string | null>(null);
  const [inspectedComponentId, setInspectedComponentId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<'fit' | 'pump' | 'column' | 'detector'>('fit');

  // Zoom & Pan state
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [isTouchInteracting, setIsTouchInteracting] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const startPanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragDistanceRef = useRef<number>(0);
  const initialPinchDistRef = useRef<number | null>(null);
  const initialPinchMidpointRef = useRef<{ x: number; y: number } | null>(null);
  const initialZoomRef = useRef<number>(1);
  const initialPanOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isTouchPanningRef = useRef<boolean>(false);

  const panOffsetRef = useRef<{ x: number; y: number }>(panOffset);
  panOffsetRef.current = panOffset;
  const zoomLevelRef = useRef<number>(zoomLevel);
  zoomLevelRef.current = zoomLevel;
  const userInteractedRef = useRef<boolean>(false);

  const computeFitZoom = React.useCallback(() => {
    const el = containerRef.current;
    const w = el?.clientWidth || window.innerWidth;
    const h = el?.clientHeight || 520;
    const fitW = (w - 20) / 1100;
    const fitH = (h - 56) / 720;
    return Number(Math.min(1, Math.max(0.25, Math.min(fitW, fitH))).toFixed(2));
  }, []);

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
  }, [inspectedComponentId, instrument]);

  const handleApplyPreset = (preset: 'fit' | 'pump' | 'column' | 'detector') => {
    setActivePreset(preset);
    if (preset === 'fit') {
      userInteractedRef.current = false;
      setZoomLevel(computeFitZoom());
      setPanOffset({ x: 0, y: 0 });
    } else if (preset === 'pump') {
      userInteractedRef.current = true;
      setZoomLevel(1.55);
      setPanOffset({ x: 230, y: 90 });
    } else if (preset === 'column') {
      userInteractedRef.current = true;
      setZoomLevel(1.6);
      setPanOffset({ x: -20, y: -40 });
    } else if (preset === 'detector') {
      userInteractedRef.current = true;
      setZoomLevel(1.55);
      setPanOffset({ x: -250, y: 60 });
    }
  };

  const handleZoomIn = () => {
    userInteractedRef.current = true;
    setZoomLevel((prev) => Math.min(prev + 0.25, 3.2));
  };
  const handleZoomOut = () => {
    userInteractedRef.current = true;
    setZoomLevel((prev) => Math.max(prev - 0.25, 0.25));
  };
  const handleResetZoom = () => {
    userInteractedRef.current = false;
    setZoomLevel(computeFitZoom());
    setPanOffset({ x: 0, y: 0 });
    setActivePreset('fit');
  };

  const handleStepPan = (dx: number, dy: number) => {
    setPanOffset((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
  };

  // NATIVE TOUCH LISTENERS FOR RESPONSIVE 1-FINGER PANNING & 2-FINGER PINCH-TO-ZOOM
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
        initialZoomRef.current = zoomLevelRef.current;
        initialPanOffsetRef.current = { ...panOffsetRef.current };
      } else if (e.touches.length === 1) {
        const touch = e.touches[0];
        startPanRef.current = {
          x: touch.clientX - panOffsetRef.current.x,
          y: touch.clientY - panOffsetRef.current.y,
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
        const scale = currentDist / initialPinchDistRef.current;
        userInteractedRef.current = true;
        const newZoom = Math.min(Math.max(initialZoomRef.current * scale, 0.25), 3.5);
        setZoomLevel(newZoom);

        // Pan with midpoint movement
        const currentMid = {
          x: (t1.clientX + t2.clientX) / 2,
          y: (t1.clientY + t2.clientY) / 2,
        };
        const panDeltaX = currentMid.x - initialPinchMidpointRef.current.x;
        const panDeltaY = currentMid.y - initialPinchMidpointRef.current.y;
        setPanOffset({
          x: initialPanOffsetRef.current.x + panDeltaX,
          y: initialPanOffsetRef.current.y + panDeltaY,
        });
      } else if (e.touches.length === 1 && isTouchPanningRef.current) {
        e.preventDefault();
        const touch = e.touches[0];
        const nx = touch.clientX - startPanRef.current.x;
        const ny = touch.clientY - startPanRef.current.y;
        dragDistanceRef.current += Math.hypot(nx - panOffsetRef.current.x, ny - panOffsetRef.current.y);
        setPanOffset({ x: nx, y: ny });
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
          x: touch.clientX - panOffsetRef.current.x,
          y: touch.clientY - panOffsetRef.current.y,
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

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    userInteractedRef.current = true;
    const zoomFactor = -e.deltaY * 0.0015;
    setZoomLevel((prev) => Math.min(Math.max(prev + zoomFactor, 0.25), 3.2));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    setIsPanning(true);
    startPanRef.current = { x: e.clientX - panOffsetRef.current.x, y: e.clientY - panOffsetRef.current.y };
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isPanning) return;
    const nx = e.clientX - startPanRef.current.x;
    const ny = e.clientY - startPanRef.current.y;
    dragDistanceRef.current += Math.hypot(nx - panOffsetRef.current.x, ny - panOffsetRef.current.y);
    setPanOffset({ x: nx, y: ny });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    setIsPanning(false);
  };

  const handleComponentClick = (comp: Component) => {
    if (dragDistanceRef.current > 8) return;
    setInspectedComponentId(comp.id);
  };

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full h-full flex flex-col overflow-hidden select-none touch-none ${
        isPanning ? 'cursor-grabbing' : 'cursor-grab'
      } ${isDarkMode ? 'bg-[#060D17] text-slate-100' : 'bg-[#F4F8FA] text-slate-900'}`}
    >
      {/* 1. TOP FLOATING CONTROL BAR */}
      <div
        className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between gap-2 pointer-events-none"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={onBackTo3D}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md border border-slate-300 dark:border-slate-700 shadow-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition font-bold text-xs"
          >
            {isArabic ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
            <span>{isArabic ? 'المعرض 3D' : '3D Model'}</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md border border-slate-300 dark:border-slate-700 shadow-xs text-xs font-bold text-slate-800 dark:text-slate-100">
            <span className="w-2 h-2 rounded-full bg-cyan-500" />
            <span>
              {isArabic
                ? 'مخطط المنظومة الهيدروليكية وفائقة الضغط لجهاز UHPLC (1500 بار)'
                : 'UHPLC 1500-Bar Hydraulic & Sub-2µm Flow Schematic'}
            </span>
          </div>
        </div>

        {/* Right: Presets & Zoom */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <div className="hidden md:flex items-center gap-1 bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md p-1 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs text-[11px]">
            <button
              onClick={() => handleApplyPreset('fit')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'fit' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {isArabic ? 'الكل' : 'Overview'}
            </button>
            <button
              onClick={() => handleApplyPreset('pump')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'pump' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {isArabic ? 'المضخة 1500 بار' : '1500-Bar Pump'}
            </button>
            <button
              onClick={() => handleApplyPreset('column')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'column' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {isArabic ? 'العمود 1.7µm والتسخين' : '1.7µm Column & Oven'}
            </button>
            <button
              onClick={() => handleApplyPreset('detector')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'detector' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {isArabic ? 'كاشف 240Hz' : '240Hz DAD'}
            </button>
          </div>

          {/* Directional Pan Buttons (Left, Right, Up, Down) */}
          <div className="flex items-center gap-0.5 bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md p-1 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs">
            <button
              onClick={() => handleStepPan(isArabic ? -90 : 90, 0)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              title={isArabic ? 'تحريك لليمين' : 'Pan Left'}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex flex-col gap-0.5">
              <button
                onClick={() => handleStepPan(0, 90)}
                className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
                title={isArabic ? 'تحريك للأعلى' : 'Pan Up'}
              >
                <ChevronUp className="w-3 h-3" />
              </button>
              <button
                onClick={() => handleStepPan(0, -90)}
                className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
                title={isArabic ? 'تحريك للأسفل' : 'Pan Down'}
              >
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
            <button
              onClick={() => handleStepPan(isArabic ? 90 : -90, 0)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              title={isArabic ? 'تحريك لليسار' : 'Pan Right'}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Zoom controls */}
          <div className="flex items-center gap-1 bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md p-1 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs">
            <button onClick={handleZoomIn} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer" title={isArabic ? 'تكبير' : 'Zoom In'}>
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono font-bold px-1 text-slate-800 dark:text-slate-100">{Math.round(zoomLevel * 100)}%</span>
            <button onClick={handleZoomOut} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer" title={isArabic ? 'تصغير' : 'Zoom Out'}>
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button onClick={handleResetZoom} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer" title={isArabic ? 'إعادة ضبط' : 'Reset View'}>
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>


      {/* 2. MAIN SCHEMATIC DIAGRAM CANVAS */}
      <div className="flex-1 w-full h-full relative flex items-center justify-center overflow-hidden">
        <div
          style={{
            transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`,
            transformOrigin: 'center center',
            transition: isPanning || isTouchInteracting ? 'none' : 'transform 0.15s ease-out',
          }}
          className="w-[1100px] h-[720px] shrink-0 relative"
          dir="ltr"
        >
          {/* HIGH-PRECISION UHPLC 1500-BAR SCHEMATIC SVG */}
          <svg
            viewBox="0 0 1100 720"
            style={{ direction: 'ltr' }}
            className="w-full h-full drop-shadow-md select-none pointer-events-auto"
          >
            <defs>
              <linearGradient id="uhplcFluidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>

              <linearGradient id="uhplcOvenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isDarkMode ? '#1e1b4b' : '#f5f3ff'} />
                <stop offset="100%" stopColor={isDarkMode ? '#0f172a' : '#ede9fe'} />
              </linearGradient>

            </defs>

            {/* ======================================================== */}
            {/* FLUIDIC PIPELINES & HIGH-PRESSURE CAPILLARY LINES */}
            {/* ======================================================== */}
            {/* 1. Solvent Reservoirs to Degasser */}
            <path d="M 135 240 L 135 260" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="4 2" />

            {/* 2. Degasser Outlet to Binary Pump Dual Inlets */}
            <path d="M 220 315 L 245 315 L 245 280 L 260 280" fill="none" stroke="#0ea5e9" strokeWidth="3.5" />
            <path d="M 220 315 L 245 315 L 245 350 L 260 350" fill="none" stroke="#0ea5e9" strokeWidth="3.5" />

            {/* 3. Binary Pump High-Pressure Output to Dynamic Micro-Mixer */}
            <path d="M 450 295 L 475 295" fill="none" stroke="#0284c7" strokeWidth="4" strokeDasharray="6 3"  />

            {/* 4. Micro-Mixer to FTN High-Pressure Autosampler */}
            <path d="M 570 295 L 590 295" fill="none" stroke="#06b6d4" strokeWidth="3.5" />

            {/* 5. Autosampler to Viper Zero-Dead-Volume Fittings */}
            <path d="M 760 380 L 772 380 L 772 290" fill="none" stroke="#6366f1" strokeWidth="3.5" />

            {/* 6. Viper Fitting to Column Oven Active Pre-Heater */}
            <path d="M 772 210 L 772 205 L 815 205" fill="none" stroke="#8b5cf6" strokeWidth="3" />

            {/* 7. Column Oven Inlet to 1.7 µm Column */}
            <path d="M 905 219 L 905 240" fill="none" stroke="#f59e0b" strokeWidth="3" />

            {/* 8. Column Outlet to Light-Pipe DAD Flow Cell */}
            <path d="M 905 282 L 905 385" fill="none" stroke="#06b6d4" strokeWidth="3.5" />

            {/* 9. Light-Pipe DAD to Waste and CDS Digital Link */}
            <path d="M 905 555 L 905 580" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 3" />

            {/* Luminous Ultra-High-Pressure Fluidic & Light-Pipe Pulses */}
            <SvgFlowParticles
              paths={[
                { d: 'M 135 240 L 135 260', color: '#38bdf8', duration: '1.2', radius: 2.5, particles: 1 },
                { d: 'M 220 315 L 245 315 L 245 280 L 260 280', color: '#0ea5e9', duration: '1.6', radius: 2.8, particles: 2 },
                { d: 'M 450 295 L 475 295', color: '#0284c7', duration: '1.1', radius: 3.1, particles: 2 },
                { d: 'M 570 295 L 590 295', color: '#06b6d4', duration: '1.1', radius: 3.1, particles: 2 },
                { d: 'M 760 380 L 772 380 L 772 290', color: '#6366f1', duration: '1.6', radius: 3.0, particles: 2 },
                { d: 'M 772 210 L 772 205 L 815 205', color: '#8b5cf6', duration: '1.4', radius: 2.8, particles: 2 },
                { d: 'M 905 282 L 905 385', color: '#06b6d4', duration: '1.7', radius: 3.2, particles: 2 },
                { d: 'M 905 555 L 905 580', color: '#94a3b8', duration: '1.5', radius: 2.4, particles: 1 },
              ]}
            />

            {/* ======================================================== */}
            {/* MODULE 1: SOLVENT RESERVOIRS & MICRO-ELUENTS */}
            {/* ======================================================== */}
            <g
              className="cursor-pointer group"
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'uhplc_mobile_phase');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('uhplc_mobile_phase')}
              onMouseLeave={() => setHoveredComponentId(null)}
            >
              <rect
                x="50"
                y="70"
                width="170"
                height="170"
                rx="16"
                fill={isDarkMode ? '#0f172a' : '#f8fafc'}
                stroke={hoveredComponentId === 'uhplc_mobile_phase' ? '#38bdf8' : '#0284c7'}
                strokeWidth="2.5"
              />
              {/* Pinned Hotspot Badge */}
              <circle cx="70" cy="90" r="12" fill="#0284c7"  opacity="0.3" />
              <circle cx="70" cy="90" r="9" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
              <text x="70" y="93" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">01</text>

              <text x="140" y="95" textAnchor="middle" fill={isDarkMode ? '#ffffff' : '#0f172a'} fontWeight="extrabold" fontSize="12">
                {isArabic ? 'خزانات المذيبات' : 'UHPLC Reservoirs'}
              </text>
              <text x="135" y="112" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="bold">
                LC-MS / UHPLC Grade
              </text>

              {/* Solvent Bottles A and B representation */}
              <rect x="75" y="125" width="45" height="75" rx="8" fill="#38bdf8" opacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
              <rect x="135" y="125" width="45" height="75" rx="8" fill="#0284c7" opacity="0.25" stroke="#0284c7" strokeWidth="1.5" />
              <rect x="85" y="118" width="25" height="8" rx="2" fill="#475569" />
              <rect x="145" y="118" width="25" height="8" rx="2" fill="#475569" />
              <text x="97" y="165" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="bold">H₂O</text>
              <text x="157" y="165" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="bold">ACN</text>
              <text x="135" y="222" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">
                0.2 µm Titanium Frits
              </text>
            </g>

            {/* ======================================================== */}
            {/* MODULE 2: TEFLON AF VACUUM MICRO-DEGASSER */}
            {/* ======================================================== */}
            <g
              className="cursor-pointer group"
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'uhplc_degasser');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('uhplc_degasser')}
              onMouseLeave={() => setHoveredComponentId(null)}
            >
              <rect
                x="50"
                y="260"
                width="170"
                height="110"
                rx="14"
                fill={isDarkMode ? '#0f172a' : '#f8fafc'}
                stroke={hoveredComponentId === 'uhplc_degasser' ? '#06b6d4' : '#0891b2'}
                strokeWidth="2.5"
              />
              {/* Pinned Hotspot Badge */}
              <circle cx="70" cy="280" r="12" fill="#06b6d4"  opacity="0.3" />
              <circle cx="70" cy="280" r="9" fill="#06b6d4" stroke="#ffffff" strokeWidth="2" />
              <text x="70" y="283" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">02</text>

              <text x="140" y="284" textAnchor="middle" fill={isDarkMode ? '#ffffff' : '#0f172a'} fontWeight="extrabold" fontSize="11">
                {isArabic ? 'وحدة إزالة الغازات' : 'Teflon AF Degasser'}
              </text>
              <text x="135" y="300" textAnchor="middle" fill="#06b6d4" fontSize="9.5" fontWeight="bold">
                Low Dwell &lt; 450 µL
              </text>

              {/* Fluoropolymer membrane channels */}
              <rect x="75" y="315" width="120" height="35" rx="6" fill="#164e63" opacity="0.4" stroke="#06b6d4" strokeWidth="1" />
              <path d="M 85 332 Q 105 322 125 332 T 165 332" fill="none" stroke="#22d3ee" strokeWidth="2" />
              <text x="135" y="342" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">
                99.8% O₂ / N₂ Removal
              </text>
            </g>

            {/* ======================================================== */}
            {/* MODULE 3: 1500-BAR DUAL BINARY HIGH-PRESSURE PUMP */}
            {/* ======================================================== */}
            <g
              className="cursor-pointer group"
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'uhplc_pump');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('uhplc_pump')}
              onMouseLeave={() => setHoveredComponentId(null)}
            >
              <rect
                x="260"
                y="190"
                width="190"
                height="210"
                rx="16"
                fill={isDarkMode ? '#0f172a' : '#f8fafc'}
                stroke={hoveredComponentId === 'uhplc_pump' ? '#38bdf8' : '#0284c7'}
                strokeWidth="2.5"
              />
              {/* Pinned Hotspot Badge */}
              <circle cx="280" cy="210" r="12" fill="#0284c7"  opacity="0.3" />
              <circle cx="280" cy="210" r="9" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
              <text x="280" y="213" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">03</text>

              <text x="355" y="215" textAnchor="middle" fill={isDarkMode ? '#ffffff' : '#0f172a'} fontWeight="extrabold" fontSize="12">
                {isArabic ? 'مضخة الضغط الفائق' : 'Binary UHPLC Pump'}
              </text>
              {/* Pressure Pill Badge */}
              <rect x="290" y="228" width="130" height="22" rx="11" fill="#ef4444" opacity="0.2" stroke="#ef4444" strokeWidth="1.5" />
              <text x="355" y="243" textAnchor="middle" fill="#ef4444" fontSize="10.5" fontWeight="black" fontFamily="monospace">
                1500 BAR / 22,000 PSI
              </text>

              {/* Dual Binary Pump Heads A & B */}
              <rect x="280" y="265" width="65" height="90" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
              <rect x="365" y="265" width="65" height="90" rx="8" fill="#1e293b" stroke="#0ea5e9" strokeWidth="1.5" />
              <text x="312" y="285" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">Head A</text>
              <text x="397" y="285" textAnchor="middle" fill="#0ea5e9" fontSize="10" fontWeight="bold">Head B</text>

              {/* Ceramic Plungers */}
              <rect x="295" y="295" width="35" height="45" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
              <rect x="380" y="295" width="35" height="45" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
              <text x="312" y="322" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="bold">Ceramic</text>
              <text x="397" y="322" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="bold">Ceramic</text>

              <text x="355" y="385" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">
                Active Compressibility
              </text>
            </g>

            {/* ======================================================== */}
            {/* MODULE 4: DYNAMIC HIGH-PRESSURE MICRO-MIXER */}
            {/* ======================================================== */}
            <g
              className="cursor-pointer group"
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'uhplc_micro_mixer');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('uhplc_micro_mixer')}
              onMouseLeave={() => setHoveredComponentId(null)}
            >
              <rect
                x="475"
                y="240"
                width="95"
                height="110"
                rx="14"
                fill={isDarkMode ? '#0f172a' : '#f8fafc'}
                stroke={hoveredComponentId === 'uhplc_micro_mixer' ? '#22d3ee' : '#0891b2'}
                strokeWidth="2.5"
              />
              {/* Pinned Hotspot Badge */}
              <circle cx="490" cy="255" r="10" fill="#0891b2"  opacity="0.3" />
              <circle cx="490" cy="255" r="7.5" fill="#0891b2" stroke="#ffffff" strokeWidth="1.5" />
              <text x="490" y="258" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">04</text>

              <text x="525" y="278" textAnchor="middle" fill={isDarkMode ? '#ffffff' : '#0f172a'} fontWeight="bold" fontSize="10">
                {isArabic ? 'الخلاط الميكروي' : 'Micro-Mixer'}
              </text>
              <circle cx="522" cy="305" r="18" fill="#164e63" stroke="#22d3ee" strokeWidth="1.5" opacity="0.8" />
              <text x="522" y="309" textAnchor="middle" fill="#22d3ee" fontSize="8" fontWeight="black" fontFamily="monospace">
                35 µL
              </text>
              <text x="522" y="338" textAnchor="middle" fill="#64748b" fontSize="8">
                Diffusion Cavity
              </text>
            </g>

            {/* ======================================================== */}
            {/* MODULE 5: FTN HIGH-PRESSURE AUTOSAMPLER */}
            {/* ======================================================== */}
            <g
              className="cursor-pointer group"
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'uhplc_autosampler');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('uhplc_autosampler')}
              onMouseLeave={() => setHoveredComponentId(null)}
            >
              <rect
                x="590"
                y="290"
                width="170"
                height="180"
                rx="16"
                fill={isDarkMode ? '#0f172a' : '#f8fafc'}
                stroke={hoveredComponentId === 'uhplc_autosampler' ? '#38bdf8' : '#0ea5e9'}
                strokeWidth="2.5"
              />
              {/* Pinned Hotspot Badge */}
              <circle cx="610" cy="310" r="12" fill="#0ea5e9"  opacity="0.3" />
              <circle cx="610" cy="310" r="9" fill="#0ea5e9" stroke="#ffffff" strokeWidth="2" />
              <text x="610" y="313" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">05</text>

              <text x="685" y="315" textAnchor="middle" fill={isDarkMode ? '#ffffff' : '#0f172a'} fontWeight="extrabold" fontSize="12">
                {isArabic ? 'حاقن العينات FTN' : 'FTN Autosampler'}
              </text>
              <text x="675" y="332" textAnchor="middle" fill="#0ea5e9" fontSize="10" fontWeight="bold">
                Flow-Through Needle
              </text>

              {/* Sample loop representation */}
              <circle cx="675" cy="380" r="28" fill="#0369a1" opacity="0.2" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="3 2" />
              <circle cx="675" cy="380" r="8" fill="#0ea5e9" />
              <text x="675" y="425" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="black" fontFamily="monospace">
                Cycle: 15s | Carryover &lt; 0.002%
              </text>
              <text x="675" y="450" textAnchor="middle" fill="#64748b" fontSize="9">
                Continuous High-Pressure Seal
              </text>
            </g>

            {/* ======================================================== */}
            {/* MODULE 6: VIPER ZERO-DEAD-VOLUME FITTINGS & CAPILLARIES */}
            {/* ======================================================== */}
            <g
              className="cursor-pointer group"
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'uhplc_capillaries');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('uhplc_capillaries')}
              onMouseLeave={() => setHoveredComponentId(null)}
            >
              <rect
                x="745"
                y="210"
                width="55"
                height="80"
                rx="10"
                fill={isDarkMode ? '#1e1b4b' : '#ede9fe'}
                stroke={hoveredComponentId === 'uhplc_capillaries' ? '#a855f7' : '#7c3aed'}
                strokeWidth="2"
              />
              {/* Pinned Hotspot Badge */}
              <circle cx="770" cy="225" r="10" fill="#7c3aed"  opacity="0.3" />
              <circle cx="770" cy="225" r="7.5" fill="#7c3aed" stroke="#ffffff" strokeWidth="1.5" />
              <text x="770" y="228" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">06</text>

              <text x="772" y="248" textAnchor="middle" fill="#f59e0b" fontWeight="black" fontSize="8" fontFamily="monospace">
                VIPER
              </text>
              <text x="772" y="260" textAnchor="middle" fill={isDarkMode ? '#ffffff' : '#0f172a'} fontSize="7" fontWeight="bold">
                75 µm ID
              </text>
              <text x="772" y="275" textAnchor="middle" fill="#a855f7" fontSize="7" fontFamily="monospace">
                ZDV
              </text>
            </g>

            {/* ======================================================== */}
            {/* MODULE 7: COLUMN OVEN & SUB-2-MICRON COLUMN */}
            {/* ======================================================== */}
            <g
              className="cursor-pointer group"
              onClick={() => {
                const comp =
                  instrument.components.find((c) => c.id === 'uhplc_column_oven') ||
                  instrument.components.find((c) => c.id === 'uhplc_column');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('uhplc_column_oven')}
              onMouseLeave={() => setHoveredComponentId(null)}
            >
              <rect
                x="815"
                y="140"
                width="180"
                height="225"
                rx="16"
                fill="url(#uhplcOvenGrad)"
                stroke={hoveredComponentId === 'uhplc_column_oven' ? '#ec4899' : '#8b5cf6'}
                strokeWidth="2.5"
              />
              {/* Pinned Hotspot Badge */}
              <circle cx="835" cy="160" r="12" fill="#8b5cf6"  opacity="0.3" />
              <circle cx="835" cy="160" r="9" fill="#8b5cf6" stroke="#ffffff" strokeWidth="2" />
              <text x="835" y="163" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">07</text>

              <text x="905" y="165" textAnchor="middle" fill={isDarkMode ? '#ffffff' : '#0f172a'} fontWeight="extrabold" fontSize="12">
                {isArabic ? 'حجرة العمود والحرارة' : 'Active Oven & Column'}
              </text>
              <text x="905" y="182" textAnchor="middle" fill="#ec4899" fontSize="10" fontWeight="bold">
                Active Pre-Heater Coil
              </text>

              {/* Pre-Heating Coil warm orange glow */}
              <rect x="835" y="195" width="140" height="24" rx="6" fill="#f97316" opacity="0.25" stroke="#f97316" strokeWidth="1.5" />
              <text x="905" y="211" textAnchor="middle" fill="#ea580c" fontSize="9" fontWeight="black" fontFamily="monospace">
                T = 40°C Still-Air Pre-Heating
              </text>

              {/* SUB-2-MICRON COLUMN CARTRIDGE */}
              <g
                onClick={(e) => {
                  e.stopPropagation();
                  const comp = instrument.components.find((c) => c.id === 'uhplc_column');
                  if (comp) handleComponentClick(comp);
                }}
              >
                <rect x="835" y="240" width="140" height="42" rx="10" fill="#991b1b" stroke="#f59e0b" strokeWidth="2" />
                <rect x="830" y="248" width="10" height="26" rx="3" fill="#f59e0b" />
                <rect x="970" y="248" width="10" height="26" rx="3" fill="#f59e0b" />
                <text x="905" y="258" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="black" fontFamily="monospace">
                  1.7 µm C18 (Sub-2µm)
                </text>
                <text x="905" y="273" textAnchor="middle" fill="#fef08a" fontSize="9" fontFamily="monospace">
                  50 × 2.1 mm | 250,000 N/m
                </text>
              </g>

              <text x="905" y="315" textAnchor="middle" fill="#a855f7" fontSize="9.5" fontWeight="bold">
                Viscous Heat Dissipation Control
              </text>
              <text x="905" y="340" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="monospace">
                Peak Width: 0.8 - 1.5 seconds
              </text>
            </g>

            {/* ======================================================== */}
            {/* MODULE 8: LIGHT-PIPE 240 HZ DAD DETECTOR */}
            {/* ======================================================== */}
            <g
              className="cursor-pointer group"
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'uhplc_detector');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('uhplc_detector')}
              onMouseLeave={() => setHoveredComponentId(null)}
            >
              <rect
                x="815"
                y="385"
                width="180"
                height="170"
                rx="16"
                fill={isDarkMode ? '#0f172a' : '#f8fafc'}
                stroke={hoveredComponentId === 'uhplc_detector' ? '#22d3ee' : '#06b6d4'}
                strokeWidth="2.5"
              />
              {/* Pinned Hotspot Badge */}
              <circle cx="835" cy="405" r="12" fill="#06b6d4"  opacity="0.3" />
              <circle cx="835" cy="405" r="9" fill="#06b6d4" stroke="#ffffff" strokeWidth="2" />
              <text x="835" y="408" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">08</text>

              <text x="905" y="410" textAnchor="middle" fill={isDarkMode ? '#ffffff' : '#0f172a'} fontWeight="extrabold" fontSize="12">
                {isArabic ? 'كاشف DAD فائق السرعة' : 'Light-Pipe DAD'}
              </text>
              <text x="905" y="428" textAnchor="middle" fill="#06b6d4" fontSize="10.5" fontWeight="black" fontFamily="monospace">
                240 Hz High-Speed Sampling
              </text>

              {/* TIR Optical Light-Pipe Flow Cell */}
              <rect x="835" y="445" width="140" height="45" rx="8" fill="#164e63" stroke="#22d3ee" strokeWidth="1.5" />
              <line x1="845" y1="467" x2="965" y2="467" stroke="#67e8f9" strokeWidth="3" />
              <text x="905" y="482" textAnchor="middle" fill="#a5f3fc" fontSize="9" fontWeight="bold" fontFamily="monospace">
                60 mm Pathlength / 1.0 µL TIR Cell
              </text>

              <text x="905" y="520" textAnchor="middle" fill={isDarkMode ? '#cbd5e1' : '#334155'} fontSize="9" fontWeight="bold">
                λ = 190 - 640 nm · 1024 Diodes
              </text>
              <text x="905" y="540" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="monospace">
                Zero Extra-Column Band Distortion
              </text>
            </g>

            {/* ======================================================== */}
            {/* MODULE 9: SMART CDS WORKSTATION & METHOD TRANSFER */}
            {/* ======================================================== */}
            <g
              className="cursor-pointer group"
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'uhplc_workstation');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('uhplc_workstation')}
              onMouseLeave={() => setHoveredComponentId(null)}
            >
              <rect
                x="800"
                y="580"
                width="200"
                height="115"
                rx="14"
                fill={isDarkMode ? '#0f172a' : '#f8fafc'}
                stroke={hoveredComponentId === 'uhplc_workstation' ? '#8b5cf6' : '#64748b'}
                strokeWidth="2.5"
              />
              {/* Pinned Hotspot Badge */}
              <circle cx="820" cy="598" r="10" fill="#8b5cf6"  opacity="0.3" />
              <circle cx="820" cy="598" r="7.5" fill="#8b5cf6" stroke="#ffffff" strokeWidth="1.5" />
              <text x="820" y="601" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">09</text>

              <text x="905" y="602" textAnchor="middle" fill={isDarkMode ? '#ffffff' : '#0f172a'} fontWeight="bold" fontSize="11">
                {isArabic ? 'محطة البيانات وتحويل الطرق' : 'Smart CDS & Method Transfer'}
              </text>

              {/* Resolved sub-second peaks display */}
              <rect x="820" y="615" width="160" height="45" rx="6" fill="#020617" />
              <path
                d="M 830 650 L 850 650 L 855 647 L 860 622 L 865 650 L 880 650 L 888 618 L 896 650 L 920 650 L 928 625 L 935 650 L 970 650"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
              />
              <text x="860" y="618" textAnchor="middle" fill="#38bdf8" fontSize="7">1.2m</text>
              <text x="888" y="614" textAnchor="middle" fill="#38bdf8" fontSize="7">1.8m</text>
              <text x="928" y="620" textAnchor="middle" fill="#38bdf8" fontSize="7">2.4m</text>

              <text x="900" y="682" textAnchor="middle" fill="#8b5cf6" fontSize="9" fontWeight="bold" fontFamily="monospace">
                USP &lt;621&gt; Compliance | 21 CFR Part 11
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* 2.5 TOUCH & PAN HINT PILL */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none sm:hidden">
        <span className="px-3 py-1 rounded-full bg-slate-900/80 dark:bg-black/80 backdrop-blur-md text-[11px] font-bold text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5 shadow-lg">
          <Move className="w-3 h-3 text-cyan-400" />
          <span>{isArabic ? 'اسحب بإصبعك للتجول في المخطط' : 'Drag with finger to pan'}</span>
        </span>
      </div>

      {/* 3. INSPECTION SIDE PANEL MODAL POPUP */}
      {inspectedComponent && (
        <div
          className="absolute bottom-5 left-5 right-5 sm:left-auto sm:right-5 sm:w-96 z-40 bg-white/95 dark:bg-[#070D17]/95 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-4 shadow-2xl animate-in slide-in-from-bottom duration-200"
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2 mb-3">
            <span className="text-[10px] font-mono uppercase font-bold text-cyan-600 dark:text-cyan-400">
              {isArabic ? 'فحص المكون الميكانيكي' : 'COMPONENT INSPECTION'}
            </span>
            <button onClick={() => setInspectedComponentId(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            {isArabic ? inspectedComponent.nameAr : inspectedComponent.nameEn}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed break-words">
            {isArabic ? inspectedComponent.descriptionAr : inspectedComponent.descriptionEn}
          </p>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
            <button
              onClick={() => onSelectComponent(inspectedComponent)}
              className="w-full py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20"
            >
              <span>{isArabic ? 'عرض التفاصيل الكاملة والدوائر التفاعلية ↗' : 'Inspect Details & Hotspots ↗'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
