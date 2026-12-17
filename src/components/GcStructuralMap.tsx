import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Move,
  Crosshair,
  Sparkles,
  Info,
  Layers,
  LayoutGrid,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  Wind,
  Flame,
  Gauge,
  Thermometer,
  Radio,
  FileText,
  Activity,
  CheckCircle2,
  X,
  ExternalLink,
  AlertCircle,
  BookOpen,
  ShieldCheck,
  Maximize2,
  Minimize2,
  Fuel,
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

export interface GcComponentAnchor {
  id: string;
  componentId: string;
  nameEn: string;
  nameAr: string;
  roleEn: string;
  roleAr: string;
  isCore: boolean;
  bayNumber: number;
  bayTitleEn: string;
  bayTitleAr: string;
  color: string;
  side: 'left' | 'right';
  targetX: number;
  targetY: number;
}

export const GcStructuralMap: React.FC<Props> = ({
  instrument,
  theme,
  isArabic,
  isDarkMode = false,
  onSelectComponent,
  onBackTo3D,
}) => {
  // View mode: default to schematic
  const [viewMode, setViewMode] = useState<'schematic' | 'bays'>('schematic');
  const [hoveredComponentId, setHoveredComponentId] = useState<string | null>(null);
  const [inspectedComponentId, setInspectedComponentId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<'fit' | 'inlet' | 'oven' | 'detector'>('fit');

  // Zoom & Pan state
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [isTouchInteracting, setIsTouchInteracting] = useState<boolean>(false);

  // References
  const containerRef = useRef<HTMLDivElement>(null);
  const startPanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const initialPinchDistRef = useRef<number | null>(null);
  const initialPinchMidpointRef = useRef<{ x: number; y: number } | null>(null);
  const initialZoomRef = useRef<number>(1);
  const initialPanOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastTapTimeRef = useRef<number>(0);
  const dragDistanceRef = useRef<number>(0);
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
  const handleApplyPreset = (preset: 'fit' | 'inlet' | 'oven' | 'detector') => {
    setActivePreset(preset);
    if (preset === 'fit') {
      userInteractedRef.current = false;
      setZoomLevel(computeFitZoom());
      setPanOffset({ x: 0, y: 0 });
    } else if (preset === 'inlet') {
      userInteractedRef.current = true;
      setZoomLevel(1.6);
      setPanOffset({ x: 140, y: 120 });
    } else if (preset === 'oven') {
      userInteractedRef.current = true;
      setZoomLevel(1.5);
      setPanOffset({ x: 0, y: -40 });
    } else if (preset === 'detector') {
      userInteractedRef.current = true;
      setZoomLevel(1.7);
      setPanOffset({ x: -180, y: 100 });
    }
  };

  const handleZoomIn = () => {
    userInteractedRef.current = true;
    setZoomLevel((prev) => Math.min(prev + 0.25, 3.0));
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

  // NATIVE TOUCH LISTENERS FOR PINCH-TO-ZOOM & TWO-FINGER PAN
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        setIsTouchInteracting(true);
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

        // Midpoint movement pan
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
      } else if (e.touches.length === 1 && isPanning) {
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
  }, [zoomLevel, panOffset, isPanning]);

  // Mouse wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    userInteractedRef.current = true;
    const zoomFactor = e.deltaY < 0 ? 1.15 : 0.88;
    setZoomLevel((prev) => Math.min(Math.max(prev * zoomFactor, 0.25), 3.0));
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
      {/* 1. TOP FLOATING CONTROL BAR */}
      <div
        className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between gap-2 pointer-events-none"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        {/* Left: Back to 3D & Level Title */}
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
                ? 'خريطة المنظومة الهوائية والحرارية لجهاز GC'
                : 'GC Pneumatic & Thermal Flow Map'}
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
                  ? 'bg-cyan-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'الكل' : 'Overview'}
            </button>
            <button
              onClick={() => handleApplyPreset('inlet')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'inlet'
                  ? 'bg-cyan-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'الحاقن' : 'Inlet & EPC'}
            </button>
            <button
              onClick={() => handleApplyPreset('oven')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'oven'
                  ? 'bg-cyan-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'الفرن والعمود' : 'Oven & Column'}
            </button>
            <button
              onClick={() => handleApplyPreset('detector')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                activePreset === 'detector'
                  ? 'bg-cyan-500 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'الكاشف FID' : 'Detector & MS'}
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
          {/* HIGH-PRECISION GC SCHEMATIC SVG */}
          <svg
            viewBox="0 0 1100 720"
            style={{ direction: 'ltr' }}
            className="w-full h-full drop-shadow-md select-none pointer-events-auto"
          >
            <defs>
              {/* Gradients */}
              <linearGradient id="gcGasGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
              <linearGradient id="gcOvenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isDarkMode ? '#1e293b' : '#f1f5f9'} />
                <stop offset="100%" stopColor={isDarkMode ? '#0f172a' : '#e2e8f0'} />
              </linearGradient>
              <linearGradient id="gcHeatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="gcFlameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>

            {/* FLOW LINES & PNEUMATIC PIPING */}
            {/* 1. Carrier Gas Supply line (He) -> Filters -> EPC */}
            <path
              d="M 120 180 L 220 180 L 280 180"
              fill="none"
              stroke="#0284c7"
              strokeWidth="4"
              strokeDasharray="6 3"
              
            />
            {/* 2. EPC -> Inlet */}
            <path
              d="M 370 180 L 450 180 L 450 240"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="4"
            />
            {/* 3. Inlet Split Vent (top right exit with trap) */}
            <path
              d="M 480 250 L 530 250 L 530 210"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="3"
            />
            {/* 4. Inlet Septum Purge Vent */}
            <path
              d="M 450 220 L 450 150 L 500 150"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />
            {/* 5. Inlet -> Capillary Column in Oven */}
            <path
              d="M 450 340 L 450 400 L 480 400"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="3"
            />
            {/* 6. Capillary Column Exit -> FID Detector */}
            <path
              d="M 660 400 L 780 400 L 780 270"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="3"
            />
            {/* 7. Fuel Gases (H2 and Air) into FID */}
            <path
              d="M 880 160 L 820 160 L 800 200"
              fill="none"
              stroke="#ef4444"
              strokeWidth="2.5"
            />
            <path
              d="M 880 190 L 840 190 L 800 220"
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
            />
            {/* 8. FID Signal -> Electrometer & CDS */}
            <path
              d="M 800 140 L 870 140 L 870 360"
              fill="none"
              stroke="#6366f1"
              strokeWidth="3"
              strokeDasharray="5 3"
            />

            {/* Luminous Carrier Gas, Capillary Vapor & FID Signal Pulses */}
            <SvgFlowParticles
              paths={[
                { d: 'M 120 180 L 220 180 L 280 180', color: '#38bdf8', duration: '2.0', radius: 3.0, particles: 2 },
                { d: 'M 370 180 L 450 180 L 450 240', color: '#0ea5e9', duration: '1.9', radius: 3.0, particles: 2 },
                { d: 'M 450 340 L 450 400 L 480 400', color: '#f59e0b', duration: '1.6', radius: 3.0, particles: 2 },
                { d: 'M 660 400 L 780 400 L 780 270', color: '#fbbf24', duration: '2.2', radius: 3.2, particles: 3 },
                { d: 'M 880 160 L 820 160 L 800 200', color: '#ef4444', duration: '1.8', radius: 2.5, particles: 2 },
                { d: 'M 880 190 L 840 190 L 800 220', color: '#10b981', duration: '1.9', radius: 2.5, particles: 2 },
                { d: 'M 800 140 L 870 140 L 870 360', color: '#818cf8', duration: '2.1', radius: 2.7, particles: 2 },
              ]}
            />

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 1: CARRIER GAS SUPPLY & TRAPS */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'carrier_gas');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('carrier_gas')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer transition-transform duration-150"
            >
              {/* Gas Cylinder */}
              <rect
                x="30"
                y="110"
                width="70"
                height="150"
                rx="15"
                fill={isDarkMode ? '#1e293b' : '#e2e8f0'}
                stroke={hoveredComponentId === 'carrier_gas' ? '#38bdf8' : '#64748b'}
                strokeWidth="2.5"
              />
              <path d="M 45 110 C 45 90, 85 90, 85 110 Z" fill="#64748b" />
              <rect x="58" y="75" width="14" height="20" fill="#d97706" rx="2" />
              {/* Pressure dials */}
              <circle cx="50" cy="85" r="9" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
              <circle cx="80" cy="85" r="9" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
              <text x="65" y="185" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="bold">
                He 99.999%
              </text>
              <text x="65" y="205" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="bold">
                {isArabic ? 'غاز الحمل He' : 'Carrier Gas'}
              </text>

              {/* Inline Traps (Moisture / O2 / Hydrocarbon) */}
              <g transform="translate(130, 155)">
                <rect x="0" y="0" width="30" height="50" rx="6" fill="#0284c7" opacity="0.8" />
                <rect x="36" y="0" width="30" height="50" rx="6" fill="#0369a1" opacity="0.8" />
                <rect x="72" y="0" width="30" height="50" rx="6" fill="#075985" opacity="0.8" />
                <text x="51" y="65" textAnchor="middle" fill="#64748b" fontSize="9" fontWeight="bold">
                  {isArabic ? 'فلاتر O2/H2O' : 'Traps'}
                </text>
              </g>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 2: EPC / AFC PNEUMATIC CONTROLLER */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'epc_controller');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('epc_controller')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              <rect
                x="260"
                y="140"
                width="110"
                height="80"
                rx="10"
                fill={isDarkMode ? '#0f172a' : '#ffffff'}
                stroke={hoveredComponentId === 'epc_controller' ? '#38bdf8' : '#28B8D4'}
                strokeWidth="2.5"
              />
              <rect x="272" y="152" width="86" height="30" rx="4" fill="#082f49" />
              <text x="315" y="172" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="bold" fontFamily="monospace">
                24.5 psi
              </text>
              <text x="315" y="206" textAnchor="middle" fill={isDarkMode ? '#e2e8f0' : '#1e293b'} fontSize="10" fontWeight="bold">
                {isArabic ? 'متحكم الضغط EPC' : 'EPC Controller'}
              </text>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 3: SPLIT/SPLITLESS INJECTOR & AUTOSAMPLER */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'gc_injector');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('gc_injector')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              {/* Heated Inlet Body */}
              <rect
                x="415"
                y="230"
                width="70"
                height="110"
                rx="8"
                fill={isDarkMode ? '#1e293b' : '#f8fafc'}
                stroke={hoveredComponentId === 'gc_injector' ? '#f59e0b' : '#64748b'}
                strokeWidth="2.5"
              />
              {/* Septum Cap */}
              <rect x="430" y="220" width="40" height="12" rx="3" fill="#d97706" />
              {/* Glass Liner with quartz wool inside */}
              <rect x="435" y="245" width="30" height="75" rx="4" fill="#38bdf8" opacity="0.25" stroke="#38bdf8" strokeWidth="1" />
              <ellipse cx="450" cy="280" rx="10" ry="6" fill="#cbd5e1" opacity="0.6" />
              <text x="450" y="325" textAnchor="middle" fill="#d97706" fontSize="10" fontWeight="bold">
                250 °C
              </text>

              {/* Autosampler Needle & Tower (ALS) */}
              <g
                onClick={(e) => {
                  e.stopPropagation();
                  const comp = instrument.components.find((c) => c.id === 'gc_autosampler');
                  if (comp) handleComponentClick(comp);
                }}
                onMouseEnter={() => setHoveredComponentId('gc_autosampler')}
                onMouseLeave={() => setHoveredComponentId(null)}
                className="cursor-pointer"
              >
                <line x1="450" y1="120" x2="450" y2="245" stroke="#94a3b8" strokeWidth="2.5" />
                <rect x="440" y="70" width="20" height="50" rx="4" fill="#0284c7" />
                <circle cx="450" cy="50" r="16" fill={isDarkMode ? '#334155' : '#e2e8f0'} stroke="#0284c7" strokeWidth="2" />
                <text x="450" y="54" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="bold">
                  ALS
                </text>
              </g>
            </g>

            {/* Split Vent Trap */}
            <g transform="translate(520, 185)">
              <rect x="0" y="0" width="36" height="28" rx="4" fill="#64748b" opacity="0.8" />
              <text x="18" y="18" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
                {isArabic ? 'تفريغ' : 'Split'}
              </text>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 4: CONVECTION COLUMN OVEN & CAPILLARY COLUMN */}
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
              {/* Large Oven Enclosure */}
              <rect
                x="370"
                y="370"
                width="340"
                height="280"
                rx="16"
                fill="url(#gcOvenGrad)"
                stroke={hoveredComponentId === 'column_oven' ? '#f59e0b' : '#94a3b8'}
                strokeWidth="3"
              />
              {/* Oven Chamber Bezel */}
              <rect
                x="390"
                y="390"
                width="300"
                height="240"
                rx="12"
                fill={isDarkMode ? '#0b1320' : '#ffffff'}
                stroke="#cbd5e1"
                strokeWidth="1.5"
              />

              {/* Heating Coil surrounding oven */}
              <circle
                cx="540"
                cy="510"
                r="95"
                fill="none"
                stroke="url(#gcHeatGrad)"
                strokeWidth="4"
                strokeDasharray="10 4"
                opacity="0.85"
              />

              {/* Convection Fan in center */}
              <circle cx="540" cy="510" r="28" fill="#475569" />
              <path
                d="M 540 482 L 546 510 L 540 538 L 534 510 Z"
                fill="#94a3b8"
                className="animate-spin"
                style={{ transformOrigin: '540px 510px' }}
              />
              <path
                d="M 512 510 L 540 516 L 568 510 L 540 504 Z"
                fill="#94a3b8"
                className="animate-spin"
                style={{ transformOrigin: '540px 510px' }}
              />

              {/* Iconic Fused Silica Capillary Column (Golden Coiled Loop) */}
              <g
                onClick={(e) => {
                  e.stopPropagation();
                  const comp = instrument.components.find((c) => c.id === 'capillary_column');
                  if (comp) handleComponentClick(comp);
                }}
                onMouseEnter={() => setHoveredComponentId('capillary_column')}
                onMouseLeave={() => setHoveredComponentId(null)}
                className="cursor-pointer"
              >
                <circle
                  cx="540"
                  cy="510"
                  r="75"
                  fill="none"
                  stroke={hoveredComponentId === 'capillary_column' ? '#fbbf24' : '#f59e0b'}
                  strokeWidth="6"
                  strokeDasharray="20 4"
                />
                <circle
                  cx="540"
                  cy="510"
                  r="67"
                  fill="none"
                  stroke={hoveredComponentId === 'capillary_column' ? '#fbbf24' : '#d97706'}
                  strokeWidth="4"
                  strokeDasharray="16 5"
                />
                <text x="540" y="555" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="bold">
                  DB-5ms (30m × 0.25mm)
                </text>
              </g>

              {/* Oven readout */}
              <text x="410" y="420" fill="#ef4444" fontSize="13" fontWeight="bold">
                RAMP: 40°C → 300°C
              </text>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 5: FLAME IONIZATION DETECTOR (FID) */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'fid_detector');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('fid_detector')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              {/* FID Housing */}
              <rect
                x="745"
                y="130"
                width="70"
                height="140"
                rx="8"
                fill={isDarkMode ? '#1e293b' : '#f8fafc'}
                stroke={hoveredComponentId === 'fid_detector' ? '#38bdf8' : '#28B8D4'}
                strokeWidth="2.5"
              />
              {/* Chimney Cap */}
              <rect x="755" y="115" width="50" height="16" rx="4" fill="#334155" />

              {/* Collector Electrode Cylinder */}
              <rect x="760" y="150" width="40" height="50" rx="4" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray="4 2" />

              {/* Hydrogen-Air Micro Flame */}
              <path
                d="M 770 215 C 770 195, 780 180, 780 180 C 780 180, 790 195, 790 215 C 790 225, 770 225, 770 215 Z"
                fill="url(#gcFlameGrad)"
                
              />

              {/* FID Jet Tip */}
              <polygon points="775,230 785,230 782,218 778,218" fill="#d97706" />

              <text x="780" y="255" textAnchor="middle" fill={isDarkMode ? '#e2e8f0' : '#1e293b'} fontSize="11" fontWeight="bold">
                {isArabic ? 'كاشف FID' : 'FID Jet'}
              </text>
            </g>

            {/* Fuel Gas inlets text */}
            <g transform="translate(890, 165)">
              <text x="0" y="0" fill="#ef4444" fontSize="10" fontWeight="bold">
                H2 (30 mL/min)
              </text>
              <text x="0" y="30" fill="#10b981" fontSize="10" fontWeight="bold">
                Air (350 mL/min)
              </text>
            </g>

            {/* ======================================================== */}
            {/* SCHEMATIC BLOCK 6: ELECTROMETER & CHROMATOGRAPHY WORKSTATION */}
            {/* ======================================================== */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'electrometer_data');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('electrometer_data')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
            >
              {/* Electrometer Board */}
              <rect
                x="820"
                y="360"
                width="190"
                height="150"
                rx="12"
                fill={isDarkMode ? '#0f172a' : '#ffffff'}
                stroke={hoveredComponentId === 'electrometer_data' ? '#6366f1' : '#cbd5e1'}
                strokeWidth="2.5"
              />
              <rect x="835" y="375" width="160" height="85" rx="6" fill="#020617" />

              {/* Live Chromatogram Trace */}
              <path
                d="M 845 440 L 870 440 L 880 435 L 890 395 L 900 440 L 925 440 L 935 405 L 945 440 L 980 440"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
              />
              <text x="915" y="490" textAnchor="middle" fill="#6366f1" fontSize="11" fontWeight="bold">
                {isArabic ? 'محطة معالجة البيانات CDS' : 'CDS Workstation'}
              </text>
            </g>

            {/* MASS SPECTROMETER OPTION BADGE */}
            <g
              onClick={() => {
                const comp = instrument.components.find((c) => c.id === 'tcd_ms_detector');
                if (comp) handleComponentClick(comp);
              }}
              onMouseEnter={() => setHoveredComponentId('tcd_ms_detector')}
              onMouseLeave={() => setHoveredComponentId(null)}
              className="cursor-pointer"
              transform="translate(820, 540)"
            >
              <rect
                x="0"
                y="0"
                width="190"
                height="70"
                rx="10"
                fill={isDarkMode ? '#1e1b4b' : '#eef2ff'}
                stroke="#6366f1"
                strokeWidth="2"
              />
              <text x="95" y="28" textAnchor="middle" fill="#6366f1" fontSize="11" fontWeight="bold">
                {isArabic ? 'خيار مطياف الكتلة (GC-MS)' : 'Optional GC-MS Quadrupole'}
              </text>
              <text x="95" y="48" textAnchor="middle" fill="#64748b" fontSize="9">
                EI 70 eV · NIST Spectral Library
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* 3. COMPONENT QUICK INSPECTOR DRAWER (ON TAP/CLICK) */}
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
