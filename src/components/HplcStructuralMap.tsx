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
  Radio,
  FileText,
  Sparkles,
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

export const HplcStructuralMap: React.FC<Props> = ({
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

  // Interaction references
  const containerRef = useRef<HTMLDivElement>(null);
  const startPanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const initialPinchDistRef = useRef<number | null>(null);
  const initialPinchMidpointRef = useRef<{ x: number; y: number } | null>(null);
  const initialZoomRef = useRef<number>(1);
  const initialPanOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragDistanceRef = useRef<number>(0);
  const isTouchPanningRef = useRef<boolean>(false);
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

  // Inspected component
  const inspectedComponent = useMemo(() => {
    if (!inspectedComponentId) return null;
    return instrument.components.find((c) => c.id === inspectedComponentId) || null;
  }, [inspectedComponentId, instrument]);

  // Zoom presets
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

  // NATIVE TOUCH LISTENERS FOR RESPONSIVE PINCH-TO-ZOOM & TWO-FINGER PAN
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
        const dx = t1.clientX - t2.clientX;
        const dy = t1.clientY - t2.clientY;
        initialPinchDistRef.current = Math.hypot(dx, dy);
        initialPinchMidpointRef.current = {
          x: (t1.clientX + t2.clientX) / 2,
          y: (t1.clientY + t2.clientY) / 2,
        };
        initialZoomRef.current = zoomLevel;
        initialPanOffsetRef.current = { ...panOffset };
      } else if (e.touches.length === 1) {
        const touch = e.touches[0];
        startPanRef.current = { x: touch.clientX - panOffset.x, y: touch.clientY - panOffset.y };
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
        const dx = t1.clientX - t2.clientX;
        const dy = t1.clientY - t2.clientY;
        const currentDist = Math.hypot(dx, dy);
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
        dragDistanceRef.current += Math.hypot(nx - panOffset.x, ny - panOffset.y);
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
        startPanRef.current = { x: touch.clientX - panOffset.x, y: touch.clientY - panOffset.y };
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
  }, [zoomLevel, panOffset, isPanning]);

  // Mouse wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    userInteractedRef.current = true;
    const zoomFactor = e.deltaY < 0 ? 1.15 : 0.88;
    setZoomLevel((prev) => Math.min(Math.max(prev * zoomFactor, 0.25), 3.2));
  };

  // Mouse drag pan
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsPanning(true);
    startPanRef.current = { x: e.clientX - panOffset.x, y: e.clientY - panOffset.y };
    dragDistanceRef.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning) return;
    const nx = e.clientX - startPanRef.current.x;
    const ny = e.clientY - startPanRef.current.y;
    dragDistanceRef.current += Math.hypot(nx - panOffset.x, ny - panOffset.y);
    setPanOffset({ x: nx, y: ny });
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  // Component Click handler
  const handleComponentClick = (comp: Component) => {
    if (dragDistanceRef.current > 6) return;
    setInspectedComponentId(comp.id);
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
      {/* 1. TOP FLOATING CONTROL BAR (IDENTICAL TO GC STYLE) */}
      <div
        className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between gap-2 pointer-events-none"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        {/* Left: Back to 3D & Title */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={onBackTo3D}
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md border border-slate-300 dark:border-slate-700 shadow-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition font-bold text-[11px] sm:text-xs"
          >
            {isArabic ? <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
            <span className="hidden sm:inline">{isArabic ? 'العودة للمجسم 3D' : 'Back to 3D'}</span>
            <span className="sm:hidden">{isArabic ? 'المجسم 3D' : '3D'}</span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md border border-slate-300 dark:border-slate-700 shadow-xs text-xs font-bold">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: theme.primary }}
            />
            <span>
              {isArabic
                ? 'خريطة المنظومة الهيدروليكية ومسار التدفق لجهاز HPLC'
                : 'HPLC Hydraulic & Flow Schematic Map'}
            </span>
          </div>
        </div>

        {/* Right: Presets & Zoom HUD */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          {/* Preset Buttons */}
          <div className="hidden md:flex items-center gap-1 bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md p-1 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs text-[11px]">
            <button
              onClick={() => handleApplyPreset('fit')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'fit'
                  ? 'bg-sky-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'الكل' : 'Overview'}
            </button>
            <button
              onClick={() => handleApplyPreset('pump')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'pump'
                  ? 'bg-sky-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'المذيب والمضخة' : 'Solvent & Pump'}
            </button>
            <button
              onClick={() => handleApplyPreset('column')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'column'
                  ? 'bg-sky-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'الحاقن والعمود' : 'Inlet & Column'}
            </button>
            <button
              onClick={() => handleApplyPreset('detector')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'detector'
                  ? 'bg-sky-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'الكاشف والبيانات' : 'Detector & CDS'}
            </button>
          </div>

          {/* Zoom controls */}
          <div className="flex items-center gap-1 bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md p-1 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs">
            <button
              onClick={handleZoomIn}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
              title={isArabic ? 'تكبير' : 'Zoom In'}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono font-bold px-1 text-slate-600 dark:text-slate-300">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={handleZoomOut}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
              title={isArabic ? 'تصغير' : 'Zoom Out'}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
              title={isArabic ? 'إعادة ضبط' : 'Reset View'}
            >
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
          className="w-[1100px] h-[720px] shrink-0 relative transition-none"
          dir="ltr"
        >
          {/* HIGH-PRECISION HPLC HYDRAULIC & CHROMATOGRAPHIC SCHEMATIC SVG */}
          <svg
            viewBox="0 0 1100 720"
            style={{ direction: 'ltr' }}
            className="w-full h-full drop-shadow-md select-none pointer-events-auto"
          >
            <defs>
              {/* Gradients */}
              <linearGradient id="hplcSolventGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>

              <linearGradient id="hplcHighPressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0d9488" />
                <stop offset="50%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>

              <linearGradient id="hplcOvenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isDarkMode ? '#1e293b' : '#f8fafc'} />
                <stop offset="100%" stopColor={isDarkMode ? '#0f172a' : '#e2e8f0'} />
              </linearGradient>

              <linearGradient id="hplcColumnGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="30%" stopColor="#f8fafc" />
                <stop offset="70%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>

              <linearGradient id="hplcUVGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#818cf8" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#c084fc" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#e879f9" stopOpacity="0.8" />
              </linearGradient>

            </defs>

            {/* ======================================================== */}
            {/* FLUIDIC TUBING & HYDRAULIC PIPELINES */}
            {/* ======================================================== */}

            {/* 1. Mobile phase bottles -> Degasser inlet */}
            <path
              d="M 60 190 L 60 215 L 200 215 L 200 240"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />
            <path
              d="M 100 190 L 100 220 L 210 220 L 210 240"
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />
            <path
              d="M 140 190 L 140 225 L 220 225 L 220 240"
              fill="none"
              stroke="#0284c7"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />
            <path
              d="M 180 190 L 180 230 L 230 230 L 230 240"
              fill="none"
              stroke="#0369a1"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />

            {/* 2. Degasser Outlet -> Proportioning Valve / Pump Head */}
            <path
              d="M 220 310 L 220 360 L 260 360"
              fill="none"
              stroke="#0284c7"
              strokeWidth="3.5"
            />

            {/* 3. Pump Dual-Piston High Pressure Output -> Pulse Dampener / Mixer */}
            <path
              d="M 370 380 L 415 380"
              fill="none"
              stroke="#0d9488"
              strokeWidth="4"
              strokeDasharray="6 3"
              
            />

            {/* 4. Mixer -> 6-Port Injection Rotary Valve */}
            <path
              d="M 485 380 L 530 380 L 530 330"
              fill="none"
              stroke="url(#hplcHighPressGrad)"
              strokeWidth="3.5"
            />

            {/* 5. Injector Port 6 -> Column Oven Inlet */}
            <path
              d="M 570 310 L 640 310 L 640 340"
              fill="none"
              stroke="#2563eb"
              strokeWidth="3.5"
            />

            {/* 6. Column Outlet -> UV-Vis / PDA Flow Cell */}
            <path
              d="M 640 540 L 640 570 L 780 570 L 780 340 L 800 340"
              fill="none"
              stroke="#6366f1"
              strokeWidth="3.5"
            />

            {/* 7. Flow Cell Outlet -> Waste Reservoir Bottle */}
            <path
              d="M 870 340 L 920 340 L 920 480"
              fill="none"
              stroke="#64748b"
              strokeWidth="3"
            />

            {/* 8. Detector Photodiode Array Electric Signal -> CDS Workstation */}
            <path
              d="M 835 240 L 835 180 L 880 180"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="2.5"
              strokeDasharray="5 3"
            />

            {/* Luminous Fluidic & Signal Pulses Along HPLC Circuit */}
            <SvgFlowParticles
              paths={[
                { d: 'M 60 190 L 60 215 L 200 215 L 200 240', color: '#38bdf8', duration: '2.8', radius: 2.5, particles: 1 },
                { d: 'M 140 190 L 140 225 L 220 225 L 220 240', color: '#0ea5e9', duration: '2.6', radius: 2.5, particles: 1 },
                { d: 'M 220 310 L 220 360 L 260 360', color: '#0284c7', duration: '1.8', radius: 3.1, particles: 2 },
                { d: 'M 370 380 L 415 380', color: '#14b8a6', duration: '1.3', radius: 3.2, particles: 2 },
                { d: 'M 485 380 L 530 380 L 530 330', color: '#0d9488', duration: '1.8', radius: 3.1, particles: 2 },
                { d: 'M 570 310 L 640 310 L 640 340', color: '#3b82f6', duration: '1.9', radius: 3.2, particles: 2 },
                { d: 'M 640 540 L 640 570 L 780 570 L 780 340 L 800 340', color: '#6366f1', duration: '3.2', radius: 3.2, particles: 3 },
                { d: 'M 870 340 L 920 340 L 920 480', color: '#94a3b8', duration: '2.4', radius: 2.6, particles: 2 },
                { d: 'M 835 240 L 835 180 L 880 180', color: '#a855f7', duration: '1.6', radius: 2.5, particles: 2 },
              ]}
            />

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 1: MOBILE PHASE RESERVOIRS */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'mobile_phase');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('mobile_phase')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              {/* Tray Backing */}
              <rect
                x="30"
                y="65"
                width="180"
                height="135"
                rx="12"
                fill={isDarkMode ? '#0f172a' : '#ffffff'}
                stroke={hoveredComponentId === 'mobile_phase' ? '#38bdf8' : '#94a3b8'}
                strokeWidth="2"
              />
              <text x="120" y="85" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="bold" direction={isArabic ? 'rtl' : 'ltr'} unicodeBidi="isolate">
                {isArabic ? (
                  <>
                    رف المذيبات (<tspan direction="ltr" unicodeBidi="isolate">Solvent Tray</tspan>)
                  </>
                ) : (
                  'Solvent Tray'
                )}
              </text>

              {/* Bottle A (H2O + 0.1% FA) */}
              <rect x="42" y="98" width="30" height="65" rx="5" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />
              <rect x="47" y="92" width="20" height="7" rx="2" fill="#0284c7" />
              <text x="57" y="135" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="bold">A</text>
              <text x="57" y="178" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="bold">H₂O</text>

              {/* Bottle B (ACN) */}
              <rect x="80" y="98" width="30" height="65" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
              <rect x="85" y="92" width="20" height="7" rx="2" fill="#d97706" />
              <text x="95" y="135" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="bold">B</text>
              <text x="95" y="178" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="bold">ACN</text>

              {/* Bottle C (MeOH) */}
              <rect x="118" y="98" width="30" height="65" rx="5" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1.5" />
              <rect x="123" y="92" width="20" height="7" rx="2" fill="#6366f1" />
              <text x="133" y="135" textAnchor="middle" fill="#4338ca" fontSize="10" fontWeight="bold">C</text>
              <text x="133" y="178" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="bold">MeOH</text>

              {/* Bottle D (Buffer) */}
              <rect x="156" y="98" width="30" height="65" rx="5" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
              <rect x="161" y="92" width="20" height="7" rx="2" fill="#16a34a" />
              <text x="171" y="135" textAnchor="middle" fill="#15803d" fontSize="10" fontWeight="bold">D</text>
              <text x="171" y="178" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="bold">Buf</text>

              {/* Sinker Inlet Filters badge */}
              <g transform="translate(45, 155)">
                <circle cx="12" cy="0" r="3" fill="#64748b" />
                <circle cx="50" cy="0" r="3" fill="#64748b" />
                <circle cx="88" cy="0" r="3" fill="#64748b" />
                <circle cx="126" cy="0" r="3" fill="#64748b" />
              </g>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 2: VACUUM DEGASSER */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'degasser');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('degasser')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              <rect
                x="170"
                y="240"
                width="100"
                height="70"
                rx="10"
                fill={isDarkMode ? '#0f172a' : '#ffffff'}
                stroke={hoveredComponentId === 'degasser' ? '#38bdf8' : '#0ea5e9'}
                strokeWidth="2.5"
              />
              <rect x="180" y="250" width="80" height="24" rx="4" fill="#082f49" />
              <text x="220" y="266" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace">
                -92.4 kPa
              </text>
              <text x="220" y="295" textAnchor="middle" fill={isDarkMode ? '#e2e8f0' : '#1e293b'} fontSize="9.5" fontWeight="bold" direction={isArabic ? 'rtl' : 'ltr'} unicodeBidi="isolate">
                {isArabic ? 'مزيل الغازات بالتفريغ' : 'Vacuum Degasser'}
              </text>
              {/* Internal micro-chambers */}
              <circle cx="190" cy="285" r="2.5" fill="#38bdf8" />
              <circle cx="205" cy="285" r="2.5" fill="#38bdf8" />
              <circle cx="235" cy="285" r="2.5" fill="#38bdf8" />
              <circle cx="250" cy="285" r="2.5" fill="#38bdf8" />
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 3: QUATERNARY HIGH-PRESSURE PUMP */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'pump');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('pump')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              <rect
                x="260"
                y="330"
                width="110"
                height="115"
                rx="12"
                fill={isDarkMode ? '#0f172a' : '#ffffff'}
                stroke={hoveredComponentId === 'pump' ? '#0d9488' : '#14b8a6'}
                strokeWidth="2.5"
              />
              {/* Dual Plunger Heads (Primary + Secondary) */}
              <rect x="272" y="342" width="38" height="42" rx="4" fill={isDarkMode ? '#134e4a' : '#ccfbf1'} stroke="#0d9488" strokeWidth="1.5" />
              <text x="291" y="367" textAnchor="middle" fill="#0d9488" fontSize="9" fontWeight="bold">P1</text>
              <circle cx="291" cy="347" r="3" fill="#ef4444" /> {/* ruby check valve */}

              <rect x="320" y="342" width="38" height="42" rx="4" fill={isDarkMode ? '#134e4a' : '#ccfbf1'} stroke="#0d9488" strokeWidth="1.5" />
              <text x="339" y="367" textAnchor="middle" fill="#0d9488" fontSize="9" fontWeight="bold">P2</text>
              <circle cx="339" cy="347" r="3" fill="#ef4444" />

              {/* Digital Pressure & Flow Display */}
              <rect x="270" y="392" width="90" height="26" rx="4" fill="#042f2e" />
              <text x="315" y="404" textAnchor="middle" fill="#2dd4bf" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                185.4 bar
              </text>
              <text x="315" y="415" textAnchor="middle" fill="#99f6e4" fontSize="8" fontFamily="monospace">
                1.000 mL/min
              </text>

              <text x="315" y="437" textAnchor="middle" fill={isDarkMode ? '#e2e8f0' : '#1e293b'} fontSize="9.5" fontWeight="bold" direction={isArabic ? 'rtl' : 'ltr'} unicodeBidi="isolate">
                {isArabic ? (
                  <>
                    مضخة <tspan direction="ltr" unicodeBidi="isolate">HPLC</tspan> الرباعية
                  </>
                ) : (
                  'HPLC Pump'
                )}
              </text>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 4: STATIC MIXER & PULSE DAMPENER */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'mixer');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('mixer')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              <rect
                x="415"
                y="355"
                width="70"
                height="50"
                rx="8"
                fill={isDarkMode ? '#1e293b' : '#f8fafc'}
                stroke={hoveredComponentId === 'mixer' ? '#f59e0b' : '#d97706'}
                strokeWidth="2.5"
              />
              {/* Internal Baffles chevron */}
              <path d="M 430 370 L 440 380 L 430 390" fill="none" stroke="#d97706" strokeWidth="2" />
              <path d="M 445 370 L 455 380 L 445 390" fill="none" stroke="#d97706" strokeWidth="2" />
              <path d="M 460 370 L 470 380 L 460 390" fill="none" stroke="#d97706" strokeWidth="2" />
              <text x="450" y="420" textAnchor="middle" fill="#d97706" fontSize="9" fontWeight="bold" direction={isArabic ? 'rtl' : 'ltr'} unicodeBidi="isolate">
                {isArabic ? (
                  <>
                    غرفة الخلط <tspan direction="ltr" unicodeBidi="isolate">100 µL</tspan>
                  </>
                ) : (
                  'Mixer 100 µL'
                )}
              </text>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 5: 6-PORT INJECTION VALVE & AUTOSAMPLER */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'autosampler');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('autosampler')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              {/* Autosampler Tower Shell */}
              <rect
                x="500"
                y="160"
                width="95"
                height="165"
                rx="12"
                fill={isDarkMode ? '#0f172a' : '#ffffff'}
                stroke={hoveredComponentId === 'autosampler' ? '#38bdf8' : '#0284c7'}
                strokeWidth="2.5"
              />

              {/* Sample Vial Rack Preview */}
              <rect x="510" y="172" width="75" height="38" rx="6" fill={isDarkMode ? '#1e293b' : '#f1f5f9'} />
              <circle cx="522" cy="184" r="5" fill="#38bdf8" />
              <circle cx="537" cy="184" r="5" fill="#d97706" />
              <circle cx="552" cy="184" r="5" fill="#10b981" />
              <circle cx="567" cy="184" r="5" fill="#6366f1" />
              <circle cx="522" cy="198" r="5" fill="#94a3b8" />
              <circle cx="537" cy="198" r="5" fill="#94a3b8" />
              <circle cx="552" cy="198" r="5" fill="#94a3b8" />
              <circle cx="567" cy="198" r="5" fill="#94a3b8" />

              {/* Metering Syringe Plunger */}
              <line x1="547" y1="215" x2="547" y2="242" stroke="#64748b" strokeWidth="3" />
              <rect x="542" y="212" width="10" height="5" rx="1" fill="#0284c7" />

              {/* 6-Port High-Pressure Rotary Valve Stator */}
              <circle cx="547" cy="272" r="28" fill={isDarkMode ? '#1e293b' : '#e2e8f0'} stroke="#0284c7" strokeWidth="2.5" />
              {/* 6 Peripheral Ports */}
              <circle cx="547" cy="249" r="3.5" fill="#0284c7" /> {/* Port 1 */}
              <circle cx="567" cy="260" r="3.5" fill="#0284c7" /> {/* Port 2 */}
              <circle cx="567" cy="284" r="3.5" fill="#0284c7" /> {/* Port 3 */}
              <circle cx="547" cy="295" r="3.5" fill="#0284c7" /> {/* Port 4 */}
              <circle cx="527" cy="284" r="3.5" fill="#0284c7" /> {/* Port 5 */}
              <circle cx="527" cy="260" r="3.5" fill="#0284c7" /> {/* Port 6 */}

              {/* Calibrated 20µL Sample Loop Arc */}
              <path d="M 567 260 C 585 272, 585 284, 567 284" fill="none" stroke="#d97706" strokeWidth="2.5" />

              <text x="547" y="344" textAnchor="middle" fill={isDarkMode ? '#e2e8f0' : '#1e293b'} fontSize="9.2" fontWeight="bold" direction={isArabic ? 'rtl' : 'ltr'} unicodeBidi="isolate">
                {isArabic ? (
                  <>
                    صمام الحقن (<tspan direction="ltr" unicodeBidi="isolate">ALS</tspan>)
                  </>
                ) : (
                  '6-Port Valve / ALS'
                )}
              </text>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 6 & 7: THERMOSTATTED COLUMN COMPARTMENT (OVEN) & C18 COLUMN */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'column_oven');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('column_oven')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              {/* Heated Oven Cabinet Enclosure */}
              <rect
                x="600"
                y="340"
                width="145"
                height="220"
                rx="14"
                fill="url(#hplcOvenGrad)"
                stroke={hoveredComponentId === 'column_oven' ? '#f59e0b' : '#94a3b8'}
                strokeWidth="2.5"
              />
              <rect
                x="610"
                y="350"
                width="125"
                height="200"
                rx="10"
                fill={isDarkMode ? '#0a101d' : '#ffffff'}
                stroke="#cbd5e1"
                strokeWidth="1.5"
              />

              {/* Temperature Display Badge */}
              <rect x="620" y="360" width="105" height="22" rx="4" fill="#450a0a" />
              <text x="672" y="375" textAnchor="middle" fill="#f87171" fontSize="10" fontWeight="bold" fontFamily="monospace">
                35.0 °C (±0.1)
              </text>

              {/* ANALYTICAL COLUMN (STAINLESS STEEL C18) */}
              <g
                onClick={(e) => {
                  e.stopPropagation();
                  const comp = instrument.components.find((c) => c.id === 'column');
                  if (comp) handleComponentClick(comp);
                }}
                onMouseEnter={() => setHoveredComponentId('column')}
                onMouseLeave={() => setHoveredComponentId(null)}
                className="cursor-pointer"
              >
                {/* Column Body Tube */}
                <rect
                  x="626"
                  y="395"
                  width="28"
                  height="135"
                  rx="6"
                  fill="url(#hplcColumnGrad)"
                  stroke={hoveredComponentId === 'column' ? '#38bdf8' : '#475569'}
                  strokeWidth="2"
                />
                {/* End Fittings (Nuts) */}
                <rect x="622" y="390" width="36" height="10" rx="2" fill="#334155" />
                <rect x="622" y="525" width="36" height="10" rx="2" fill="#334155" />

                {/* Internal Packed Bed Visual Cutaway with 3 analyte bands separating! */}
                <rect x="632" y="410" width="16" height="105" rx="3" fill="#f1f5f9" opacity="0.9" />
                {/* Stationary Phase particles */}
                <circle cx="640" cy="425" r="3" fill="#64748b" opacity="0.4" />
                {/* Analyte Band 1 (fast - yellow) */}
                <rect x="632" y="490" width="16" height="6" fill="#eab308" rx="2" />
                {/* Analyte Band 2 (medium - teal) */}
                <rect x="632" y="460" width="16" height="7" fill="#14b8a6" rx="2" />
                {/* Analyte Band 3 (strongly retained - red) */}
                <rect x="632" y="430" width="16" height="8" fill="#ef4444" rx="2" />

                {/* Flow Direction Arrow */}
                <path d="M 662 445 L 662 485 M 658 480 L 662 485 L 666 480" fill="none" stroke="#2563eb" strokeWidth="2" />

                {/* Specs label */}
                <text x="682" y="445" fill="#0284c7" fontSize="10" fontWeight="bold">
                  C18
                </text>
                <text x="682" y="460" fill="#64748b" fontSize="8">
                  150 × 4.6 mm
                </text>
                <text x="682" y="473" fill="#64748b" fontSize="8">
                  5 µm, 100 Å
                </text>
              </g>

              <text x="672" y="575" textAnchor="middle" fill={isDarkMode ? '#e2e8f0' : '#1e293b'} fontSize="10" fontWeight="bold" direction={isArabic ? 'rtl' : 'ltr'} unicodeBidi="isolate">
                {isArabic ? (
                  <>
                    فرن العمود (<tspan direction="ltr" unicodeBidi="isolate">TCC</tspan>)
                  </>
                ) : (
                  'Column Oven (TCC)'
                )}
              </text>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 8: UV-VIS / PDA DETECTOR & FLOW CELL */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'detector');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('detector')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              {/* Detector Housing Enclosure */}
              <rect
                x="765"
                y="240"
                width="140"
                height="115"
                rx="12"
                fill={isDarkMode ? '#0f172a' : '#ffffff'}
                stroke={hoveredComponentId === 'detector' ? '#8b5cf6' : '#7c3aed'}
                strokeWidth="2.5"
              />

              {/* Deuterium D2 Lamp */}
              <circle cx="792" cy="275" r="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
              <text x="792" y="278" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">
                D₂
              </text>

              {/* Collimated UV Light Beam */}
              <rect x="806" y="271" width="30" height="8" fill="url(#hplcUVGrad)" />

              {/* FLOW CELL (Z-PATH OPTICAL CELL) */}
              <g
                onClick={(e) => {
                  e.stopPropagation();
                  const comp = instrument.components.find((c) => c.id === 'flow_cell');
                  if (comp) handleComponentClick(comp);
                }}
                onMouseEnter={() => setHoveredComponentId('flow_cell')}
                onMouseLeave={() => setHoveredComponentId(null)}
                className="cursor-pointer"
              >
                <rect
                  x="836"
                  y="260"
                  width="24"
                  height="30"
                  rx="4"
                  fill="#f1f5f9"
                  stroke={hoveredComponentId === 'flow_cell' ? '#38bdf8' : '#0284c7'}
                  strokeWidth="2"
                />
                {/* Z-shaped internal fluid path */}
                <path d="M 840 265 L 848 265 L 848 285 L 856 285" fill="none" stroke="#0284c7" strokeWidth="2" />
              </g>

              {/* Photodiode Array / Grating Sensor */}
              <rect x="872" y="258" width="22" height="34" rx="3" fill="#312e81" stroke="#818cf8" strokeWidth="1.5" />
              <line x1="875" y1="265" x2="891" y2="265" stroke="#a78bfa" strokeWidth="1" />
              <line x1="875" y1="275" x2="891" y2="275" stroke="#a78bfa" strokeWidth="1" />
              <line x1="875" y1="285" x2="891" y2="285" stroke="#a78bfa" strokeWidth="1" />

              {/* Wavelength Readout */}
              <rect x="780" y="305" width="110" height="20" rx="4" fill="#1e1b4b" />
              <text x="835" y="318" textAnchor="middle" fill="#c084fc" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                λ = 254 nm · 8 µL Cell
              </text>

              <text x="835" y="345" textAnchor="middle" fill={isDarkMode ? '#e2e8f0' : '#1e293b'} fontSize="9.5" fontWeight="bold" direction={isArabic ? 'rtl' : 'ltr'} unicodeBidi="isolate">
                {isArabic ? (
                  <>
                    كاشف الامتصاص <tspan direction="ltr" unicodeBidi="isolate">UV/PDA</tspan>
                  </>
                ) : (
                  'UV-Vis / PDA Detector'
                )}
              </text>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 9: WASTE & DRAINAGE CONTAINER */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'waste_system');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('waste_system')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              {/* Bottle body */}
              <rect
                x="880"
                y="480"
                width="80"
                height="110"
                rx="10"
                fill={isDarkMode ? '#1e293b' : '#f1f5f9'}
                stroke={hoveredComponentId === 'waste_system' ? '#ef4444' : '#64748b'}
                strokeWidth="2.5"
              />
              <rect x="900" y="470" width="40" height="12" rx="3" fill="#475569" />
              {/* Waste liquid level */}
              <rect x="888" y="525" width="64" height="55" rx="6" fill="#94a3b8" opacity="0.35" />
              {/* Vapor filter exhaust trap */}
              <rect x="913" y="450" width="14" height="20" rx="2" fill="#334155" />
              <text x="920" y="442" textAnchor="middle" fill="#ef4444" fontSize="8" fontWeight="bold" direction={isArabic ? 'rtl' : 'ltr'} unicodeBidi="isolate">
                {isArabic ? 'مصيدة الأبخرة' : 'Vapor Trap'}
              </text>
              <text x="920" y="515" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="bold" direction={isArabic ? 'rtl' : 'ltr'} unicodeBidi="isolate">
                {isArabic ? 'حاوية الفضلات' : 'WASTE'}
              </text>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 10: CDS CHROMATOGRAPHY WORKSTATION */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'workstation');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('workstation')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              {/* PC Monitor Screen */}
              <rect
                x="880"
                y="110"
                width="170"
                height="130"
                rx="10"
                fill={isDarkMode ? '#0f172a' : '#ffffff'}
                stroke={hoveredComponentId === 'workstation' ? '#8b5cf6' : '#cbd5e1'}
                strokeWidth="2.5"
              />
              {/* Screen Bezel */}
              <rect x="890" y="120" width="150" height="85" rx="6" fill="#020617" />

              {/* Resolved HPLC Chromatogram Peaks */}
              <path
                d="M 898 185 L 918 185 L 925 180 L 932 145 L 939 185 L 955 185 L 965 130 L 975 185 L 995 185 L 1008 152 L 1018 185 L 1032 185"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
              />
              <text x="932" y="140" textAnchor="middle" fill="#38bdf8" fontSize="7">tR 2.4</text>
              <text x="965" y="125" textAnchor="middle" fill="#38bdf8" fontSize="7">tR 4.8</text>
              <text x="1008" y="147" textAnchor="middle" fill="#38bdf8" fontSize="7">tR 7.1</text>

              {/* Stand */}
              <rect x="955" y="240" width="20" height="15" fill="#475569" />
              <rect x="940" y="255" width="50" height="6" rx="2" fill="#334155" />

              <text x="965" y="222" textAnchor="middle" fill="#8b5cf6" fontSize="9.8" fontWeight="bold" direction={isArabic ? 'rtl' : 'ltr'} unicodeBidi="isolate">
                {isArabic ? (
                  <>
                    محطة معالجة البيانات (<tspan direction="ltr" unicodeBidi="isolate">CDS</tspan>)
                  </>
                ) : (
                  'CDS Workstation'
                )}
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* 3. COMPONENT QUICK INSPECTOR DRAWER (ON TAP/CLICK - IDENTICAL TO GC) */}
      {inspectedComponent && (
        <div
          dir={isArabic ? 'rtl' : 'ltr'}
          className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:w-96 max-h-[80vh] z-40 bg-white/95 dark:bg-[#0D1929]/95 backdrop-blur-md rounded-2xl border-2 shadow-2xl p-4 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-200"
          style={{ borderColor: theme.primary }}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: theme.primary }}
              />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                {inspectedComponent.roleType === 'core'
                  ? isArabic
                    ? 'مكون أساسي'
                    : 'Core Module'
                  : isArabic
                  ? 'مكون اختياري'
                  : 'Optional Module'}
              </span>
            </div>
            <button
              onClick={() => setInspectedComponentId(null)}
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto py-3 space-y-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                {isArabic ? inspectedComponent.nameAr : inspectedComponent.nameEn}
              </h3>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                {isArabic ? inspectedComponent.subtitleAr : inspectedComponent.subtitleEn}
              </p>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {isArabic ? inspectedComponent.descriptionAr : inspectedComponent.descriptionEn}
            </p>

            {/* Quick Badges */}
            <div className="grid grid-cols-2 gap-2 text-[10px] pt-1">
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block font-mono">{isArabic ? 'التحكم' : 'Control'}</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  {isArabic ? 'إلكتروني دقيق' : 'Digital Micro-PID'}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block font-mono">{isArabic ? 'الحالة' : 'Status'}</span>
                <span className="font-bold text-emerald-500 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {isArabic ? 'جاهز ومتصل' : 'ONLINE / OK'}
                </span>
              </div>
            </div>
          </div>

          {/* Drawer Footer Button: Enter Level 3 */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <button
              onClick={() => onSelectComponent(inspectedComponent)}
              className="flex-1 py-2 px-3 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-xs cursor-pointer"
              style={{ backgroundColor: theme.primary }}
            >
              <span>{isArabic ? 'فحص المكون ودوائر المعلومات' : 'Inspect Component (Level 3)'}</span>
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
            ? 'سحب للتنقل · عجلة أو لمس للتكبير · انقر فوق أي مكون للتعرف عليه'
            : 'Drag to pan · Scroll/Pinch to zoom · Click any module to inspect'}
        </span>
      </div>
    </div>
  );
};
