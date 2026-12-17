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
  Zap,
  FileText,
  Sparkles,
  Layers,
  ChevronRight,
  ChevronLeft,
  Flame,
  ShieldCheck,
  Wind,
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

export const IcStructuralMap: React.FC<Props> = ({
  instrument,
  theme,
  isArabic,
  isDarkMode = false,
  onSelectComponent,
  onBackTo3D,
}) => {
  const [selectedCompId, setSelectedCompId] = useState<string | null>(null);
  const [hoveredCompId, setHoveredCompId] = useState<string | null>(null);

  // Pan & Zoom state
  const [scale, setScale] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [activePreset, setActivePreset] = useState<'all' | 'eluent' | 'separation' | 'detection'>('all');

  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchDistanceRef = useRef<number | null>(null);
  const touchStartPanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchMidpointRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Map components by ID
  const compMap = useMemo(() => {
    const map = new Map<string, Component>();
    instrument.components.forEach((c) => map.set(c.id, c));
    return map;
  }, [instrument.components]);

  const activeComponent = selectedCompId ? compMap.get(selectedCompId) || null : null;

  const userInteractedRef = useRef<boolean>(false);

  const computeFitZoom = React.useCallback(() => {
    const el = containerRef.current;
    const w = el?.clientWidth || window.innerWidth;
    const h = el?.clientHeight || 520;
    const fitW = (w - 20) / 1180;
    const fitH = (h - 56) / 700;
    return Number(Math.min(1, Math.max(0.25, Math.min(fitW, fitH))).toFixed(2));
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!userInteractedRef.current) {
      setScale(computeFitZoom());
    }
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      if (!userInteractedRef.current) {
        setScale(computeFitZoom());
        setPan({ x: 0, y: 0 });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [computeFitZoom]);

  // Zoom preset configurations
  const applyPreset = (preset: 'all' | 'eluent' | 'separation' | 'detection') => {
    setActivePreset(preset);
    if (preset === 'all') {
      userInteractedRef.current = false;
      setScale(computeFitZoom());
      setPan({ x: 0, y: 0 });
    } else if (preset === 'eluent') {
      userInteractedRef.current = true;
      // Focus on Eluent Reservoirs, RFIC generator, PEEK pump
      setScale(1.6);
      setPan({ x: isArabic ? -280 : 280, y: 110 });
    } else if (preset === 'separation') {
      userInteractedRef.current = true;
      // Focus on Autosampler, Injection Valve, Guard & Analytical Column
      setScale(1.7);
      setPan({ x: 0, y: 30 });
    } else if (preset === 'detection') {
      userInteractedRef.current = true;
      // Focus on Suppressor, Carbonate Removal, Conductivity Detector
      setScale(1.65);
      setPan({ x: isArabic ? 300 : -300, y: -20 });
    }
  };

  const handleZoom = (delta: number) => {
    userInteractedRef.current = true;
    setScale((prev) => {
      const next = Math.min(Math.max(prev + delta, 0.25), 2.8);
      return Number(next.toFixed(2));
    });
  };

  const handleResetZoom = () => {
    applyPreset('all');
  };

  // Mouse wheel zoom
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      userInteractedRef.current = true;
      const zoomFactor = e.deltaY < 0 ? 0.12 : -0.12;
      setScale((prev) => {
        const next = Math.min(Math.max(prev + zoomFactor, 0.25), 2.8);
        return Number(next.toFixed(2));
      });
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    setPan({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // Touch handlers for mobile & tablet (Pinch to Zoom & Two-Finger Pan)
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      isDraggingRef.current = true;
      dragStartRef.current = {
        x: e.touches[0].clientX - pan.x,
        y: e.touches[0].clientY - pan.y,
      };
    } else if (e.touches.length === 2) {
      isDraggingRef.current = false;
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      touchDistanceRef.current = dist;
      touchStartPanRef.current = { ...pan };
      touchMidpointRef.current = {
        x: (t1.clientX + t2.clientX) / 2,
        y: (t1.clientY + t2.clientY) / 2,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && isDraggingRef.current) {
      setPan({
        x: e.touches[0].clientX - dragStartRef.current.x,
        y: e.touches[0].clientY - dragStartRef.current.y,
      });
    } else if (e.touches.length === 2 && touchDistanceRef.current !== null) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const currentDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const ratio = currentDist / touchDistanceRef.current;

      setScale((prev) => {
        const next = Math.min(Math.max(prev * (1 + (ratio - 1) * 0.7), 0.7), 2.8);
        return Number(next.toFixed(2));
      });
      touchDistanceRef.current = currentDist;
    }
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
    touchDistanceRef.current = null;
  };

  // Nominal reference telemetry values (static to avoid re-rendering the full SVG map on a timer)
  const telemetry = {
    pressure: 15.4,
    flowRate: 1.0,
    cellConductivity: 0.68,
    suppressorCurrent: 43,
    columnTemp: 35.0,
    eluentConcentration: 24.5,
  };

  const handleNodeClick = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedCompId(id);
  };

  const isDark = isDarkMode;

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full flex flex-col overflow-hidden select-none touch-none ${
        isDark ? 'bg-[#060D17] text-slate-100' : 'bg-[#F4F8FA] text-slate-800'
      }`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      {/* 1. TOP FLOATING CONTROL BAR */}
      <div className="absolute top-2 sm:top-3 inset-x-2 sm:inset-x-4 z-20 flex items-center justify-between pointer-events-none gap-2">
        {/* LEFT: BACK BUTTON & TITLE BADGE */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={onBackTo3D}
            className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition shadow-xs border cursor-pointer shrink-0 ${
              isDark
                ? 'bg-[#0E1A2B]/95 text-cyan-300 border-cyan-800/70 hover:bg-[#13233A]'
                : 'bg-white/95 text-[#123B5D] border-slate-300 hover:bg-slate-50'
            }`}
          >
            {isArabic ? <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
            <span className="hidden sm:inline">{isArabic ? 'المجسم ثلاثي الأبعاد' : '3D System'}</span>
            <span className="sm:hidden">{isArabic ? 'المجسم 3D' : '3D'}</span>
          </button>

          <div
            className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold border backdrop-blur-md shadow-md ${
              isDark
                ? 'bg-[#0E1A2B]/90 border-cyan-800/60 text-slate-200'
                : 'bg-white/90 border-slate-200 text-slate-700'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400" />
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono uppercase tracking-wider text-[11px]">
              {isArabic ? 'مخطط التدفق الشاردي (HPIC Schematic)' : 'IC Hydraulic & Ionic Circuit'}
            </span>
            <span className="text-[10px] opacity-60 font-mono">
              [RFIC · PEEK · ERS · CD]
            </span>
          </div>
        </div>

        {/* RIGHT: PRESETS & ZOOM CONTROLS */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          {/* VIEW PRESET BUTTONS */}
          <div
            className={`flex items-center p-0.5 rounded-lg border shadow-sm ${
              isDark ? 'bg-[#0E1A2B]/95 border-slate-700/80' : 'bg-white/95 border-slate-200'
            }`}
          >
            <button
              onClick={() => applyPreset('all')}
              className={`px-2 py-1 rounded text-[10px] sm:text-xs font-bold transition cursor-pointer ${
                activePreset === 'all'
                  ? 'bg-cyan-500 text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {isArabic ? 'الكل' : 'All'}
            </button>
            <button
              onClick={() => applyPreset('eluent')}
              className={`px-2 py-1 rounded text-[10px] sm:text-xs font-bold transition cursor-pointer ${
                activePreset === 'eluent'
                  ? 'bg-cyan-500 text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {isArabic ? 'المحلول والمضخة' : 'Eluent & Pump'}
            </button>
            <button
              onClick={() => applyPreset('separation')}
              className={`px-2 py-1 rounded text-[10px] sm:text-xs font-bold transition cursor-pointer ${
                activePreset === 'separation'
                  ? 'bg-cyan-500 text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {isArabic ? 'الحاقن والعمود' : 'Column & Oven'}
            </button>
            <button
              onClick={() => applyPreset('detection')}
              className={`px-2 py-1 rounded text-[10px] sm:text-xs font-bold transition cursor-pointer ${
                activePreset === 'detection'
                  ? 'bg-cyan-500 text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {isArabic ? 'المخمّد والكاشف' : 'Suppressor & CD'}
            </button>
          </div>

          {/* ZOOM BUTTONS */}
          <div
            className={`flex items-center p-0.5 rounded-lg border shadow-sm ${
              isDark ? 'bg-[#0E1A2B]/95 border-slate-700/80' : 'bg-white/95 border-slate-200'
            }`}
          >
            <button
              onClick={() => handleZoom(0.15)}
              className="p-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition cursor-pointer"
              title={isArabic ? 'تكبير' : 'Zoom In'}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleZoom(-0.15)}
              className="p-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition cursor-pointer"
              title={isArabic ? 'تصغير' : 'Zoom Out'}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition cursor-pointer"
              title={isArabic ? 'إعادة ضبط' : 'Reset View'}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME TELEMETRY FLOATING TICKER */}
      <div className="absolute top-12 sm:top-14 inset-x-2 sm:inset-x-4 z-10 flex items-center justify-center pointer-events-none">
        <div
          className={`flex items-center flex-wrap justify-center gap-2 sm:gap-4 px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold shadow-md border backdrop-blur-md transition-colors ${
            isDark
              ? 'bg-[#0A1424]/85 border-cyan-900/50 text-cyan-200'
              : 'bg-white/85 border-slate-200 text-slate-700'
          }`}
        >
          <div className="flex items-center gap-1">
            <span className="opacity-50">FLOW:</span>
            <span className="text-cyan-500 font-bold">{telemetry.flowRate.toFixed(2)} mL/min</span>
          </div>
          <span className="opacity-30">|</span>
          <div className="flex items-center gap-1">
            <span className="opacity-50">PRESS:</span>
            <span className="text-emerald-500 font-bold">{telemetry.pressure} MPa</span>
          </div>
          <span className="opacity-30">|</span>
          <div className="flex items-center gap-1">
            <span className="opacity-50">KOH:</span>
            <span className="text-amber-500 font-bold">{telemetry.eluentConcentration} mM</span>
          </div>
          <span className="opacity-30">|</span>
          <div className="flex items-center gap-1">
            <span className="opacity-50">OVEN:</span>
            <span className="text-orange-400 font-bold">{telemetry.columnTemp}°C</span>
          </div>
          <span className="opacity-30">|</span>
          <div className="flex items-center gap-1">
            <span className="opacity-50">SUPP:</span>
            <span className="text-indigo-400 font-bold">{telemetry.suppressorCurrent} mA</span>
          </div>
          <span className="opacity-30">|</span>
          <div className="flex items-center gap-1">
            <span className="opacity-50">BASELINE:</span>
            <span className="text-teal-400 font-bold">{telemetry.cellConductivity} µS/cm</span>
          </div>
        </div>
      </div>

      {/* 3. MAIN INTERACTIVE SVG SCHEMATIC CANVAS */}
      <div
        className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing transition-transform duration-100 ease-out"
        dir="ltr"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <svg
          viewBox="0 0 1180 700"
          style={{ direction: 'ltr' }}
          className="w-[1180px] h-[700px] max-w-none overflow-visible filter drop-shadow-sm select-none"
        >
          <defs>
            {/* Grid Pattern */}
            <pattern id="ic-grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path
                d="M 30 0 L 0 0 0 30"
                fill="none"
                stroke={isDark ? '#14253D' : '#E2E8F0'}
                strokeWidth="0.8"
                strokeDasharray="2,3"
              />
            </pattern>

            {/* Glowing filters for selection & hover */}

            {/* Animated Flow Gradients */}
            <linearGradient id="flow-water-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="flow-eluent-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="flow-recycle-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0.8" />
            </linearGradient>

            <linearGradient id="column-pack-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="25%" stopColor="#10B981" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="75%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          {/* Subdued Background Grid */}
          <rect x="0" y="0" width="1180" height="700" fill="url(#ic-grid)" />

          {/* =========================================================================
              FLUIDIC LINES & FLOW PATHS (ANIMATED SVG PATHS)
              ========================================================================= */}

          {/* 1. Nitrogen Supply Line into Reservoir Headspace */}
          <path
            d="M 60 70 L 130 70 L 130 110"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2.5"
            strokeDasharray="4,3"
          />
          <text x="60" y="60" fill={isDark ? '#94A3B8' : '#64748B'} fontSize="9" fontFamily="monospace">
            N2 (3-5 psi)
          </text>

          {/* 2. Deionized Water from Reservoir to PEEK Pump */}
          <path
            d="M 170 230 L 170 310 L 210 310"
            fill="none"
            stroke="#0284C7"
            strokeWidth="3.5"
            strokeDasharray="8,4"
            className="animate-[dash_1.5s_linear_infinite]"
          />

          {/* 3. High-Pressure Pure Water from PEEK Pump to RFIC Eluent Generator */}
          <path
            d="M 330 330 L 370 330 L 370 220"
            fill="none"
            stroke="#0284C7"
            strokeWidth="3.5"
            strokeDasharray="7,3"
            className="animate-[dash_1.2s_linear_infinite]"
          />

          {/* 4. Generated KOH/MSA Eluent from RFIC Cartridge down to Autosampler Injection Valve */}
          <path
            d="M 450 170 L 510 170 L 510 310"
            fill="none"
            stroke="#10B981"
            strokeWidth="3.5"
            strokeDasharray="6,3"
            className="animate-[dash_1s_linear_infinite]"
          />
          {/* Catalytic Degas micro-vent line on RFIC */}
          <path
            d="M 410 100 L 410 65 L 435 65"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.8"
            strokeDasharray="3,3"
          />
          <text x="440" y="69" fill={isDark ? '#94A3B8' : '#64748B'} fontSize="8" fontFamily="monospace">
            H2 / O2 Degas Vent
          </text>

          {/* 5. Sample Injection stream from Autosampler Valve to Guard & Analytical Column */}
          <path
            d="M 570 340 L 630 340 L 630 250 L 670 250"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="3.5"
            strokeDasharray="6,3"
            className="animate-[dash_0.9s_linear_infinite]"
          />

          {/* 6. Guard Column to Analytical Separation Column */}
          <path
            d="M 770 250 L 800 250 L 800 350 L 770 350"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="3.5"
          />

          {/* 7. Analytical Column exit stream to Electrolytic Suppressor (ERS) */}
          <path
            d="M 670 410 L 640 410 L 640 500 L 780 500 L 780 470"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="3.5"
            strokeDasharray="6,3"
            className="animate-[dash_0.9s_linear_infinite]"
          />

          {/* 8. Suppressed Eluent stream from Suppressor to Carbonate Removal Device (CRD) */}
          <path
            d="M 870 430 L 910 430"
            fill="none"
            stroke="#14B8A6"
            strokeWidth="3.5"
            strokeDasharray="6,3"
            className="animate-[dash_0.8s_linear_infinite]"
          />

          {/* 9. CRD stream into Digital Conductivity Detector Flow Cell */}
          <path
            d="M 985 430 L 1025 430"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="3.5"
            strokeDasharray="6,3"
            className="animate-[dash_0.8s_linear_infinite]"
          />

          {/* 10. Water Recycle Line: Effluent from Conductivity Cell routed back into Suppressor Regenerant Chambers */}
          <path
            d="M 1080 430 L 1110 430 L 1110 570 L 825 570 L 825 470"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="2.8"
            strokeDasharray="4,4"
            className="animate-[dash_1.5s_linear_infinite]"
          />
          <text
            x="960"
            y="562"
            fill="#8B5CF6"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="bold"
            textAnchor="middle"
          >
            Water Recycle Mode (Self-Sustaining Electrolysis) ⟲
          </text>

          {/* 11. Final Waste Line to Waste Container */}
          <path
            d="M 825 470 L 825 590 L 740 590"
            fill="none"
            stroke="#64748B"
            strokeWidth="2.5"
          />

          {/* Luminous Ion & Eluent Stream Pulses */}
          <SvgFlowParticles
            paths={[
              { d: 'M 170 230 L 170 310 L 210 310', color: '#38bdf8', duration: '1.8', radius: 3.0, particles: 2 },
              { d: 'M 330 330 L 370 330 L 370 220', color: '#0284c7', duration: '1.8', radius: 3.0, particles: 2 },
              { d: 'M 450 170 L 510 170 L 510 310', color: '#10b981', duration: '2.0', radius: 3.1, particles: 2 },
              { d: 'M 570 340 L 630 340 L 630 250 L 670 250', color: '#f59e0b', duration: '2.0', radius: 3.1, particles: 2 },
              { d: 'M 770 250 L 800 250 L 800 350 L 770 350', color: '#06b6d4', duration: '1.8', radius: 3.0, particles: 2 },
              { d: 'M 670 410 L 640 410 L 640 500 L 780 500 L 780 470', color: '#3b82f6', duration: '2.4', radius: 3.1, particles: 3 },
              { d: 'M 870 430 L 910 430', color: '#14b8a6', duration: '1.2', radius: 2.8, particles: 1 },
              { d: 'M 985 430 L 1025 430', color: '#06b6d4', duration: '1.2', radius: 2.8, particles: 1 },
              { d: 'M 1080 430 L 1110 430 L 1110 570 L 825 570 L 825 470', color: '#a855f7', duration: '3.2', radius: 2.8, particles: 3 },
            ]}
          />

          {/* =========================================================================
              INTERACTIVE COMPONENT SCHEMATIC MODULES (CLICKABLE CARDS)
              ========================================================================= */}

          {/* MODULE 1: ELUENT RESERVOIR & N2 BLANKET */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('ic_eluent_reservoir', e)}
            onMouseEnter={() => setHoveredCompId('ic_eluent_reservoir')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            <rect
              x="100"
              y="110"
              width="140"
              height="120"
              rx="12"
              fill={isDark ? '#0F1D30' : '#FFFFFF'}
              stroke={
                selectedCompId === 'ic_eluent_reservoir'
                  ? '#06B6D4'
                  : hoveredCompId === 'ic_eluent_reservoir'
                  ? '#38BDF8'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'ic_eluent_reservoir' ? 3 : 2}
            />
            {/* Reservoir Bottle Graphic */}
            <rect x="135" y="130" width="70" height="75" rx="10" fill="#0284C7" fillOpacity="0.15" stroke="#0284C7" strokeWidth="2" />
            <path d="M 155 122 L 185 122 L 185 130 L 155 130 Z" fill="#0284C7" />
            {/* Water Level Wave */}
            <path d="M 137 170 Q 152 165 170 170 T 203 170 L 203 203 Q 203 205 201 205 L 139 205 Q 137 205 137 203 Z" fill="#38BDF8" fillOpacity="0.4" />
            <text x="170" y="188" fill={isDark ? '#E2E8F0' : '#0F172A'} fontSize="9" fontWeight="bold" textAnchor="middle">
              18.2 MΩ·cm H2O
            </text>
            <text x="170" y="145" fill="#0284C7" fontSize="8" fontFamily="monospace" textAnchor="middle">
              N2 Blanket
            </text>
            <text x="170" y="222" fill={isDark ? '#94A3B8' : '#475569'} fontSize="10" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'خزان المحلول والنيتروجين' : 'Eluent & N2 Purge'}
            </text>
          </g>

          {/* MODULE 2: REAGENT-FREE ELUENT GENERATOR (RFIC) */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('eluent_generator', e)}
            onMouseEnter={() => setHoveredCompId('eluent_generator')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            <rect
              x="320"
              y="100"
              width="150"
              height="120"
              rx="12"
              fill={isDark ? '#0F1D30' : '#FFFFFF'}
              stroke={
                selectedCompId === 'eluent_generator'
                  ? '#10B981'
                  : hoveredCompId === 'eluent_generator'
                  ? '#34D399'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'eluent_generator' ? 3 : 2}
            />
            {/* RFIC Cartridge Graphic */}
            <rect x="350" y="118" width="90" height="60" rx="8" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeWidth="2" />
            <line x1="365" y1="125" x2="365" y2="170" stroke="#EF4444" strokeWidth="2" strokeDasharray="3,2" />
            <line x1="425" y1="125" x2="425" y2="170" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3,2" />
            <text x="395" y="142" fill="#10B981" fontSize="10" fontWeight="extrabold" textAnchor="middle">
              KOH / MSA
            </text>
            <text x="395" y="156" fill={isDark ? '#A7F3D0' : '#065F46'} fontSize="8" fontFamily="monospace" textAnchor="middle">
              Electrolysis ⚡
            </text>
            <text x="395" y="168" fill={isDark ? '#94A3B8' : '#64748B'} fontSize="8" fontFamily="monospace" textAnchor="middle">
              {telemetry.eluentConcentration} mM
            </text>
            <text x="395" y="212" fill={isDark ? '#94A3B8' : '#475569'} fontSize="10" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'وحدة التوليد RFIC' : 'RFIC Generator'}
            </text>
          </g>

          {/* MODULE 3: PEEK DUAL PISTON HIGH-PRESSURE PUMP */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('peek_pump', e)}
            onMouseEnter={() => setHoveredCompId('peek_pump')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            <rect
              x="190"
              y="290"
              width="150"
              height="115"
              rx="12"
              fill={isDark ? '#0F1D30' : '#FFFFFF'}
              stroke={
                selectedCompId === 'peek_pump'
                  ? '#06B6D4'
                  : hoveredCompId === 'peek_pump'
                  ? '#38BDF8'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'peek_pump' ? 3 : 2}
            />
            {/* Dual PEEK Pump Heads */}
            <circle cx="235" cy="335" r="18" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="295" cy="335" r="18" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="235" cy="335" r="6" fill="#06B6D4" />
            <circle cx="295" cy="335" r="6" fill="#06B6D4" />
            <line x1="253" y1="335" x2="277" y2="335" stroke="#F59E0B" strokeWidth="2" />
            <text x="265" y="370" fill="#06B6D4" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              {telemetry.pressure} MPa
            </text>
            <text x="265" y="396" fill={isDark ? '#94A3B8' : '#475569'} fontSize="10" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'مضخة PEEK الخاملة' : 'PEEK Dual Pump'}
            </text>
          </g>

          {/* MODULE 4: INERT AUTOSAMPLER & 6-PORT PEEK INJECTION VALVE */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('ic_autosampler', e)}
            onMouseEnter={() => setHoveredCompId('ic_autosampler')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            <rect
              x="440"
              y="285"
              width="145"
              height="125"
              rx="12"
              fill={isDark ? '#0F1D30' : '#FFFFFF'}
              stroke={
                selectedCompId === 'ic_autosampler'
                  ? '#F59E0B'
                  : hoveredCompId === 'ic_autosampler'
                  ? '#FBBF24'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'ic_autosampler' ? 3 : 2}
            />
            {/* 6-Port Rotary Valve Icon */}
            <circle cx="510" cy="335" r="26" fill="#F59E0B" fillOpacity="0.15" stroke="#F59E0B" strokeWidth="2.5" />
            {/* 6 Ports */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => {
              const rad = (deg * Math.PI) / 180;
              const px = 510 + 17 * Math.cos(rad);
              const py = 335 + 17 * Math.sin(rad);
              return <circle key={i} cx={px} cy={py} r="3" fill="#1E293B" stroke="#F59E0B" strokeWidth="1" />;
            })}
            {/* Sample Loop Arc */}
            <path d="M 495 320 Q 480 300 500 295 Q 520 300 515 318" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
            <text x="510" y="340" fill={isDark ? '#FCD34D' : '#D97706'} fontSize="8" fontWeight="bold" textAnchor="middle">
              25 µL
            </text>
            <text x="510" y="380" fill={isDark ? '#E2E8F0' : '#1E293B'} fontSize="8" fontFamily="monospace" textAnchor="middle">
              [INJECT MODE]
            </text>
            <text x="510" y="401" fill={isDark ? '#94A3B8' : '#475569'} fontSize="10" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'حاقن العينات وصمام PEEK' : 'Autosampler & Valve'}
            </text>
          </g>

          {/* MODULE 5: GUARD & TRAP COLUMN */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('guard_column', e)}
            onMouseEnter={() => setHoveredCompId('guard_column')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            <rect
              x="670"
              y="225"
              width="100"
              height="50"
              rx="8"
              fill={isDark ? '#0F1D30' : '#FFFFFF'}
              stroke={
                selectedCompId === 'guard_column'
                  ? '#06B6D4'
                  : hoveredCompId === 'guard_column'
                  ? '#38BDF8'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'guard_column' ? 3 : 2}
            />
            <rect x="680" y="235" width="80" height="18" rx="4" fill="#06B6D4" fillOpacity="0.2" stroke="#06B6D4" strokeWidth="1.5" />
            <text x="720" y="248" fill="#06B6D4" fontSize="8" fontWeight="bold" textAnchor="middle">
              AG Guard (50mm)
            </text>
            <text x="720" y="267" fill={isDark ? '#94A3B8' : '#475569'} fontSize="9" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'عمود الحماية' : 'Guard Column'}
            </text>
          </g>

          {/* MODULE 6: THERMOSTATTED COLUMN OVEN & ANALYTICAL SEPARATION COLUMN */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('ic_column', e)}
            onMouseEnter={() => setHoveredCompId('ic_column')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            {/* Column Oven Enclosure */}
            <rect
              x="660"
              y="310"
              width="120"
              height="140"
              rx="12"
              fill={isDark ? '#0C1626' : '#F8FAFC'}
              stroke={
                selectedCompId === 'ic_column'
                  ? '#06B6D4'
                  : hoveredCompId === 'ic_column'
                  ? '#38BDF8'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'ic_column' ? 3 : 2}
            />
            {/* Analytical Column Cylinder */}
            <rect x="690" y="325" width="60" height="85" rx="6" fill="url(#column-pack-grad)" fillOpacity="0.8" stroke="#0284C7" strokeWidth="2" />
            {/* Separation Ion Bands */}
            <line x1="692" y1="340" x2="748" y2="340" stroke="#EF4444" strokeWidth="3" />
            <line x1="692" y1="355" x2="748" y2="355" stroke="#F59E0B" strokeWidth="3" />
            <line x1="692" y1="370" x2="748" y2="370" stroke="#10B981" strokeWidth="3" />
            <line x1="692" y1="385" x2="748" y2="385" stroke="#06B6D4" strokeWidth="3" />
            <line x1="692" y1="400" x2="748" y2="400" stroke="#8B5CF6" strokeWidth="3" />
            {/* Oven Temp Badge */}
            <text x="720" y="425" fill="#F59E0B" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              {telemetry.columnTemp}°C Oven
            </text>
            <text x="720" y="442" fill={isDark ? '#94A3B8' : '#475569'} fontSize="10" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'عمود التبادل الأيوني' : 'Analytical Column'}
            </text>
          </g>

          {/* MODULE 7: CONTINUOUS ELECTROLYTIC SUPPRESSOR (ERS) */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('ic_suppressor', e)}
            onMouseEnter={() => setHoveredCompId('ic_suppressor')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            <rect
              x="755"
              y="370"
              width="125"
              height="115"
              rx="12"
              fill={isDark ? '#0F1D30' : '#FFFFFF'}
              stroke={
                selectedCompId === 'ic_suppressor'
                  ? '#3B82F6'
                  : hoveredCompId === 'ic_suppressor'
                  ? '#60A5FA'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'ic_suppressor' ? 3 : 2}
            />
            {/* Electrolytic Suppressor Stack Graphic */}
            <rect x="775" y="385" width="85" height="55" rx="6" fill="#3B82F6" fillOpacity="0.15" stroke="#3B82F6" strokeWidth="2" />
            {/* Membrane Layer Lines */}
            <line x1="790" y1="390" x2="790" y2="435" stroke="#EC4899" strokeWidth="2" strokeDasharray="3,2" />
            <line x1="845" y1="390" x2="845" y2="435" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3,2" />
            <text x="818" y="405" fill="#3B82F6" fontSize="8" fontWeight="bold" textAnchor="middle">
              H+ Split
            </text>
            <text x="818" y="420" fill="#10B981" fontSize="9" fontWeight="extrabold" textAnchor="middle">
              KOH → H2O
            </text>
            <text x="818" y="433" fill={isDark ? '#93C5FD' : '#1D4ED8'} fontSize="8" fontFamily="monospace" textAnchor="middle">
              {telemetry.suppressorCurrent} mA
            </text>
            <text x="818" y="473" fill={isDark ? '#94A3B8' : '#475569'} fontSize="10" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'المخمّد الأيوني (ERS)' : 'ERS Suppressor'}
            </text>
          </g>

          {/* MODULE 8: CARBONATE REMOVAL DEVICE (CRD) */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('carbonate_removal', e)}
            onMouseEnter={() => setHoveredCompId('carbonate_removal')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            <rect
              x="900"
              y="390"
              width="90"
              height="80"
              rx="10"
              fill={isDark ? '#0F1D30' : '#FFFFFF'}
              stroke={
                selectedCompId === 'carbonate_removal'
                  ? '#14B8A6'
                  : hoveredCompId === 'carbonate_removal'
                  ? '#2DD4BF'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'carbonate_removal' ? 3 : 2}
            />
            {/* Hollow Fiber Membrane coil */}
            <circle cx="945" cy="420" r="16" fill="none" stroke="#14B8A6" strokeWidth="2" strokeDasharray="4,2" />
            <text x="945" y="424" fill="#14B8A6" fontSize="8" fontWeight="bold" textAnchor="middle">
              - CO2 ↑
            </text>
            <text x="945" y="460" fill={isDark ? '#94A3B8' : '#475569'} fontSize="9" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'إزالة الكربونات' : 'CRD Module'}
            </text>
          </g>

          {/* MODULE 9: THERMOSTATTED DIGITAL CONDUCTIVITY DETECTOR */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('conductivity_detector', e)}
            onMouseEnter={() => setHoveredCompId('conductivity_detector')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            <rect
              x="1015"
              y="370"
              width="135"
              height="115"
              rx="12"
              fill={isDark ? '#0F1D30' : '#FFFFFF'}
              stroke={
                selectedCompId === 'conductivity_detector'
                  ? '#06B6D4'
                  : hoveredCompId === 'conductivity_detector'
                  ? '#38BDF8'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'conductivity_detector' ? 3 : 2}
            />
            {/* Flow Cell Platinum Electrodes */}
            <rect x="1035" y="388" width="95" height="50" rx="8" fill="#06B6D4" fillOpacity="0.12" stroke="#06B6D4" strokeWidth="1.8" />
            <circle cx="1060" cy="413" r="6" fill="#F59E0B" />
            <circle cx="1105" cy="413" r="6" fill="#F59E0B" />
            <line x1="1066" y1="413" x2="1099" y2="413" stroke="#06B6D4" strokeWidth="2" strokeDasharray="2,2" />
            <text x="1082" y="430" fill="#06B6D4" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              {telemetry.cellConductivity} µS/cm
            </text>
            <text x="1082" y="473" fill={isDark ? '#94A3B8' : '#475569'} fontSize="10" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'كاشف الناقلية الرقمي' : 'Conductivity Cell'}
            </text>
          </g>

          {/* MODULE 10: SUPPRESSOR RECYCLE & WASTE LINE */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('ic_waste_recycle', e)}
            onMouseEnter={() => setHoveredCompId('ic_waste_recycle')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            <rect
              x="630"
              y="550"
              width="110"
              height="90"
              rx="10"
              fill={isDark ? '#0F1D30' : '#FFFFFF'}
              stroke={
                selectedCompId === 'ic_waste_recycle'
                  ? '#64748B'
                  : hoveredCompId === 'ic_waste_recycle'
                  ? '#94A3B8'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'ic_waste_recycle' ? 3 : 2}
            />
            {/* Waste Container Icon */}
            <rect x="660" y="565" width="50" height="50" rx="6" fill="#64748B" fillOpacity="0.2" stroke="#64748B" strokeWidth="2" />
            <path d="M 670 560 L 700 560 L 700 565 L 670 565 Z" fill="#475569" />
            <text x="685" y="594" fill="#94A3B8" fontSize="8" fontWeight="bold" textAnchor="middle">
              WASTE
            </text>
            <text x="685" y="628" fill={isDark ? '#94A3B8' : '#475569'} fontSize="9" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'تصريف الفاقد' : 'Waste Container'}
            </text>
          </g>

          {/* MODULE 11: CHROMATOGRAPHY DATA SYSTEM (CDS) WORKSTATION */}
          <g
            className="cursor-pointer group"
            onClick={(e) => handleNodeClick('ic_workstation', e)}
            onMouseEnter={() => setHoveredCompId('ic_workstation')}
            onMouseLeave={() => setHoveredCompId(null)}
          >
            <rect
              x="260"
              y="480"
              width="210"
              height="150"
              rx="12"
              fill={isDark ? '#0B1524' : '#FFFFFF'}
              stroke={
                selectedCompId === 'ic_workstation'
                  ? '#06B6D4'
                  : hoveredCompId === 'ic_workstation'
                  ? '#38BDF8'
                  : isDark
                  ? '#1E344F'
                  : '#CBD5E1'
              }
              strokeWidth={selectedCompId === 'ic_workstation' ? 3 : 2}
            />
            {/* CDS Monitor Graphic */}
            <rect x="275" y="495" width="180" height="95" rx="6" fill="#030712" stroke="#334155" strokeWidth="2" />
            {/* Chromatogram Peaks in SVG (7 standard anions) */}
            <path
              d="M 285 570 L 300 570 L 305 540 L 310 570 L 325 570 L 330 520 L 335 570 L 350 570 L 354 535 L 358 570 L 375 570 L 380 510 L 385 570 L 405 570 L 412 498 L 418 570 L 445 570"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2"
            />
            {/* Peak labels */}
            <text x="305" y="534" fill="#F87171" fontSize="6" textAnchor="middle">F-</text>
            <text x="330" y="514" fill="#FBBF24" fontSize="6" textAnchor="middle">Cl-</text>
            <text x="354" y="528" fill="#34D399" fontSize="6" textAnchor="middle">NO2-</text>
            <text x="380" y="504" fill="#60A5FA" fontSize="6" textAnchor="middle">NO3-</text>
            <text x="412" y="492" fill="#A78BFA" fontSize="6" textAnchor="middle">SO4²-</text>
            {/* CDS Stand */}
            <rect x="350" y="590" width="30" height="15" fill="#334155" />
            <rect x="330" y="605" width="70" height="6" rx="2" fill="#475569" />
            <text x="365" y="622" fill={isDark ? '#94A3B8' : '#475569'} fontSize="10" fontWeight="bold" textAnchor="middle">
              {isArabic ? 'محطة معالجة البيانات CDS' : 'CDS Workstation'}
            </text>
          </g>
        </svg>
      </div>

      {/* 4. BOTTOM SLIDE-UP QUICK INSPECTOR DRAWER (ON NODE CLICK) */}
      {activeComponent && (
        <div
          className={`absolute bottom-3 inset-x-2 sm:inset-x-8 max-w-4xl mx-auto z-30 rounded-2xl p-3.5 sm:p-5 shadow-2xl border backdrop-blur-xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-6 ${
            isDark
              ? 'bg-[#0E1A2C]/95 border-cyan-800/80 text-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
              : 'bg-white/95 border-slate-300 text-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.15)]'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 shadow-inner"
                style={{
                  backgroundColor: isDark ? `${theme.primary}25` : theme.softBg,
                  color: isDark ? theme.accent : theme.primary,
                }}
              >
                <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                      activeComponent.roleType === 'core'
                        ? 'bg-cyan-500/15 text-cyan-500 border-cyan-500/30'
                        : 'bg-amber-500/15 text-amber-500 border-amber-500/30'
                    }`}
                  >
                    {activeComponent.roleType === 'core'
                      ? isArabic
                        ? 'مكون أساسي'
                        : 'CORE MODULE'
                      : isArabic
                      ? 'تكوين متقدم'
                      : 'OPTIONAL CONFIG'}
                  </span>
                  <span className="text-[10px] opacity-40 font-mono">
                    ID: {activeComponent.id}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base md:text-lg font-black tracking-tight mt-0.5 leading-snug break-words">
                  {isArabic ? activeComponent.nameAr : activeComponent.nameEn}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 break-words leading-tight mt-0.5">
                  {isArabic ? activeComponent.subtitleAr : activeComponent.subtitleEn}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedCompId(null)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition cursor-pointer shrink-0"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          <p className="text-[11.5px] sm:text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed break-words">
            {isArabic ? activeComponent.descriptionAr : activeComponent.descriptionEn}
          </p>

          {/* ACTIONS: CLOSE & ENTER LEVEL 3 HOTSPOTS/MECHANISM */}
          <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-cyan-600 dark:text-cyan-400">
              <Activity className="w-3.5 h-3.5" />
              <span>
                {activeComponent.informationSections?.length || 0}{' '}
                {isArabic ? 'أقسام علمية وتشخيصية' : 'Scientific Knowledge Modules'}
              </span>
            </div>

            <button
              onClick={() => onSelectComponent(activeComponent)}
              className="flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold text-white shadow-md transition cursor-pointer hover:opacity-95 transform active:scale-98"
              style={{
                backgroundColor: theme.primary,
              }}
            >
              <span>{isArabic ? 'فحص الآلية وتفاصيل المكون' : 'Explore Component Mechanism'}</span>
              {isArabic ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
