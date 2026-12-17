import React, { useRef, useState, useEffect, useMemo } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  X,
  Scale,
  ShieldCheck,
  Zap,
  Activity,
  ExternalLink,
  Sliders,
  Radio,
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

export const BalanceStructuralMap: React.FC<Props> = ({
  instrument,
  theme,
  isArabic,
  isDarkMode,
  onSelectComponent,
  onBackTo3D,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [inspectedComponentId, setInspectedComponentId] = useState<string | null>(
    instrument.id === 'generic_analytical_balance'
      ? 'balance_emfc_sensor'
      : instrument.components[0]?.id || null
  );

  const startPanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragDistanceRef = useRef<number>(0);
  const isTouchPanningRef = useRef<boolean>(false);
  const initialPinchDistRef = useRef<number | null>(null);
  const initialZoomRef = useRef<number>(1);
  const initialPanOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const hasAutoFitRef = useRef<boolean>(false);

  const computeFitZoom = () => {
    const w = containerRef.current?.clientWidth || window.innerWidth;
    if (w < 920) {
      return Number(Math.min(0.95, Math.max(0.36, (w - 24) / 900)).toFixed(2));
    }
    return 1;
  };

  useEffect(() => {
    if (!hasAutoFitRef.current && containerRef.current) {
      hasAutoFitRef.current = true;
      setZoomLevel(computeFitZoom());
    }
  }, []);

  const compMap = useMemo(() => {
    const map = new Map<string, Component>();
    instrument.components.forEach((c) => map.set(c.id, c));
    return map;
  }, [instrument.components]);

  const inspectedComponent = inspectedComponentId ? compMap.get(inspectedComponentId) || null : null;

  // Touch listener for 1-finger pan & 2-finger pinch
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        isTouchPanningRef.current = false;
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        initialPinchDistRef.current = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
        initialZoomRef.current = zoomLevel;
        initialPanOffsetRef.current = { ...panOffset };
      } else if (e.touches.length === 1) {
        const touch = e.touches[0];
        startPanRef.current = {
          x: touch.clientX - panOffset.x,
          y: touch.clientY - panOffset.y,
        };
        dragDistanceRef.current = 0;
        isTouchPanningRef.current = true;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && initialPinchDistRef.current !== null) {
        e.preventDefault();
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        const currentDist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
        const factor = currentDist / initialPinchDistRef.current;
        const newZoom = Math.min(Math.max(initialZoomRef.current * factor, 0.5), 3.0);
        setZoomLevel(newZoom);
      } else if (e.touches.length === 1 && isTouchPanningRef.current) {
        const touch = e.touches[0];
        const nx = touch.clientX - startPanRef.current.x;
        const ny = touch.clientY - startPanRef.current.y;
        dragDistanceRef.current += Math.hypot(nx - panOffset.x, ny - panOffset.y);
        setPanOffset({ x: nx, y: ny });
      }
    };

    const onTouchEnd = () => {
      isTouchPanningRef.current = false;
      initialPinchDistRef.current = null;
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

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    setIsPanning(true);
    startPanRef.current = { x: e.clientX - panOffset.x, y: e.clientY - panOffset.y };
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isPanning) return;
    const nx = e.clientX - startPanRef.current.x;
    const ny = e.clientY - startPanRef.current.y;
    dragDistanceRef.current += Math.hypot(nx - panOffset.x, ny - panOffset.y);
    setPanOffset({ x: nx, y: ny });
  };

  const handlePointerUp = () => {
    setIsPanning(false);
  };

  const handleReset = () => {
    setZoomLevel(computeFitZoom());
    setPanOffset({ x: 0, y: 0 });
    setInspectedComponentId(
      instrument.id === 'generic_analytical_balance'
        ? 'balance_emfc_sensor'
        : instrument.components[0]?.id || null
    );
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden select-none ${
        isDarkMode ? 'bg-[#050914] text-white' : 'bg-[#F4F8FA] text-slate-900'
      } transition-colors duration-200`}
      dir={isArabic ? 'rtl' : 'ltr'}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{ cursor: isPanning ? 'grabbing' : 'grab' }}
    >
      {/* TOP HEADER CONTROLS */}
      <div className="absolute top-2 sm:top-3 inset-x-2 sm:inset-x-4 z-20 flex items-center justify-between gap-2 pointer-events-none" dir={isArabic ? 'rtl' : 'ltr'}>
        <div className="flex items-center gap-2 pointer-events-auto bg-white/90 dark:bg-[#070B14]/90 backdrop-blur-md px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl border border-slate-200 dark:border-white/10 shadow-xs">
          <button
            onClick={onBackTo3D}
            className="p-1 sm:p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 transition cursor-pointer flex items-center gap-1 text-[11px] sm:text-xs font-bold shrink-0"
            title={isArabic ? 'العودة للمجسم 3D' : 'Back to 3D'}
          >
            {isArabic ? <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
            <span>{isArabic ? 'المجسم 3D' : '3D'}</span>
          </button>
          <span className="hidden sm:block h-3.5 w-px bg-slate-200 dark:bg-white/20" />
          <span className="hidden sm:flex text-xs font-mono font-bold text-sky-600 dark:text-cyan-400 items-center gap-1 max-w-[200px] md:max-w-md truncate">
            <Scale className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
            <span className="truncate">{isArabic ? instrument.nameAr : instrument.nameEn}</span>
          </span>
        </div>

        {/* ZOOM & RESET CONTROLS */}
        <div className="flex items-center gap-1 pointer-events-auto bg-white/90 dark:bg-[#070B14]/90 backdrop-blur-md p-1 rounded-xl border border-slate-200 dark:border-white/10 shadow-xs shrink-0">
          <button
            onClick={() => setZoomLevel((z) => Math.min(z + 0.25, 3.0))}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
            title={isArabic ? 'تكبير' : 'Zoom In'}
          >
            <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => setZoomLevel((z) => Math.max(z - 0.25, 0.5))}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
            title={isArabic ? 'تصغير' : 'Zoom Out'}
          >
            <ZoomOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={handleReset}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
            title={isArabic ? 'إعادة ضبط' : 'Reset View'}
          >
            <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {/* 2D SCHEMATIC BLUEPRINT CANVAS */}
      <div
        className="absolute inset-0 flex items-center justify-center transition-transform duration-75"
        style={{
          transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`,
          transformOrigin: 'center center',
        }}
      >
        <div className="relative w-[880px] min-h-[580px] bg-white/85 dark:bg-[#0B1320]/85 backdrop-blur-xl border-2 border-slate-300 dark:border-white/15 rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
          {/* Header row */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-sky-600 dark:text-cyan-400 font-black">
                {isArabic ? 'المخطط الهندسي والهيكلي (المستوى 2)' : 'ENGINEERING ARCHITECTURE (LEVEL 2)'}
              </span>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {instrument.id === 'generic_analytical_balance'
                  ? (isArabic ? 'مخطط التعويض الكهرومغناطيسي للقوة (EMFC)' : 'Electromagnetic Force Compensation (EMFC) Blueprint')
                  : (isArabic ? instrument.nameAr : instrument.nameEn)}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-cyan-300 border border-sky-200 dark:border-sky-800/40">
                {instrument.id === 'generic_micro_balance'
                  ? '0.1 µg / 21 g'
                  : instrument.id === 'generic_precision_top_loading_balance'
                  ? '1 mg / 6.2 kg'
                  : instrument.id === 'generic_moisture_analyzer_balance'
                  ? '400 W Halogen LOD'
                  : instrument.id === 'generic_gravimetric_diluter'
                  ? '0.01 mg / ISO 8655'
                  : instrument.id === 'generic_calibration_weights'
                  ? 'OIML E1/E2 • 8000 kg/m³'
                  : '0.1 mg / 220 g'}
              </span>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40">
                USP &lt;41&gt; / &lt;1251&gt;
              </span>
            </div>
          </div>

          {/* Interactive Schematic Diagram */}
          <div className="relative flex-1 my-3 flex items-center justify-center">
            {/* Background Grid & Luminous EMFC Signal Conduits SVG */}
            <svg viewBox="0 0 800 400" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="balance-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#balance-grid)" />
              <path
                d="M 400 185 L 400 250 L 180 250 L 180 320 L 620 320 L 620 250 L 400 250"
                fill="none"
                stroke="#06b6d4"
                strokeOpacity="0.35"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                className="svg-flow-animate"
              />
              <SvgFlowParticles
                paths={[
                  {
                    d: 'M 400 185 L 400 250 L 180 250 L 180 320 L 620 320 L 620 250 L 400 250',
                    color: '#06b6d4',
                    duration: '3.2',
                    radius: 3.2,
                    particles: 4,
                  },
                ]}
              />
            </svg>

            {instrument.id === 'generic_analytical_balance' ? (
            /* Central Schematic Layout */
            <div className="relative w-[760px] h-[380px] border border-dashed border-sky-400/30 rounded-2xl p-4 bg-sky-500/[0.02]">
              {/* Draft Shield Box */}
              <div
                onClick={() => setInspectedComponentId('balance_draft_shield')}
                className={`absolute top-4 left-24 right-24 h-48 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between p-3 ${
                  inspectedComponentId === 'balance_draft_shield'
                    ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/20'
                    : 'border-slate-300 dark:border-white/20 bg-slate-100/50 dark:bg-white/[0.02] hover:border-cyan-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
                    <span>{isArabic ? 'حجرة الوزن الزجاجية المضادة للشحنات' : 'Anti-Static Glass Draft Shield'}</span>
                  </span>
                  <span className="text-[10px] text-cyan-600 dark:text-cyan-400">Conductive ITO Glass</span>
                </div>

                {/* Inside Chamber: Pan + Spindle + Deionizer */}
                <div className="relative flex-1 flex flex-col items-center justify-center">
                  {/* Electrostatic Deionizer */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setInspectedComponentId('balance_deionizer');
                    }}
                    className={`absolute top-1 right-3 px-2 py-1 rounded-lg text-[10px] font-mono font-bold cursor-pointer border transition-all ${
                      inspectedComponentId === 'balance_deionizer'
                        ? 'bg-cyan-500 text-slate-950 border-cyan-300 ring-2 ring-cyan-400/40'
                        : 'bg-white/80 dark:bg-black/40 text-cyan-600 dark:text-cyan-300 border-cyan-400/30 hover:border-cyan-400'
                    }`}
                  >
                    ⚡ {isArabic ? 'مؤين تفريغ الشحنات' : 'Anti-Static Ionizer'}
                  </div>

                  {/* Weighing Pan */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setInspectedComponentId('balance_weighing_pan');
                    }}
                    className={`px-8 py-2.5 rounded-full border-2 transition-all cursor-pointer flex items-center gap-2 shadow-md ${
                      inspectedComponentId === 'balance_weighing_pan'
                        ? 'border-sky-400 bg-sky-500/20 shadow-sky-500/30 text-sky-700 dark:text-sky-200'
                        : 'border-slate-400 dark:border-slate-600 bg-gradient-to-r from-slate-200 via-white to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 hover:border-sky-300'
                    }`}
                  >
                    <Scale className="w-4 h-4 text-sky-500" />
                    <span className="text-xs font-extrabold">{isArabic ? 'كفة الوزن (Ø 90 mm) وحلقة كسر التيارات' : 'Weighing Pan & Draft Ring (316L)'}</span>
                  </div>

                  {/* Spindle shaft */}
                  <div className="w-1.5 h-12 bg-slate-400 dark:bg-slate-600 my-1" />
                </div>
              </div>

              {/* Lower Chassis: Monolithic EMFC Cell + isoCAL + Level Bubble */}
              <div className="absolute bottom-4 left-10 right-10 h-32 flex items-center justify-between gap-3">
                {/* Level Bubble & Feet */}
                <div
                  onClick={() => setInspectedComponentId('balance_leveling_feet')}
                  className={`w-36 h-full rounded-xl border-2 p-2.5 flex flex-col justify-between cursor-pointer transition-all ${
                    inspectedComponentId === 'balance_leveling_feet'
                      ? 'border-emerald-400 bg-emerald-500/10 shadow-emerald-500/20'
                      : 'border-slate-300 dark:border-white/10 bg-slate-100/60 dark:bg-white/[0.02] hover:border-emerald-300'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{isArabic ? 'ميزان الاستواء' : 'Optical Level'}</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full border-2 border-emerald-500 flex items-center justify-center bg-emerald-500/20">
                      <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-sm" />
                    </div>
                  </div>
                  <span className="text-[9px] text-center text-slate-500 dark:text-slate-400">
                    {isArabic ? 'أقدام مسننة للضبط' : '4 Knurled Feet'}
                  </span>
                </div>

                {/* Center Core: Monolithic EMFC Sensor Block */}
                <div
                  onClick={() => setInspectedComponentId('balance_emfc_sensor')}
                  className={`flex-1 h-full rounded-xl border-2 p-3 flex flex-col justify-between cursor-pointer transition-all ${
                    inspectedComponentId === 'balance_emfc_sensor'
                      ? 'border-cyan-400 bg-cyan-500/15 shadow-xl shadow-cyan-500/30'
                      : 'border-slate-300 dark:border-white/15 bg-slate-100/60 dark:bg-white/[0.03] hover:border-cyan-400'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono font-extrabold text-cyan-600 dark:text-cyan-400">
                    <span className="flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-cyan-500" />
                      <span>{isArabic ? 'خلية التعويض الكهرومغناطيسي الأحادية (MonoBloc EMFC)' : 'Monolithic EMFC Weighing Transducer'}</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 px-2 py-0.5 rounded">
                      F = B · I · L
                    </span>
                  </div>

                  {/* Lorentz Force Feedback Circuit Mini-Diagram */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-600 dark:text-slate-300 bg-white/70 dark:bg-black/30 p-2 rounded-lg border border-slate-200 dark:border-white/10">
                    <div className="text-center">
                      <div className="font-bold text-slate-900 dark:text-white">Load (m·g)</div>
                      <div className="text-[9px] text-slate-500">حمل الكفة</div>
                    </div>
                    <span className="text-cyan-500 font-bold">➔</span>
                    <div className="text-center">
                      <div className="font-bold text-slate-900 dark:text-white">Opto Sensor</div>
                      <div className="text-[9px] text-slate-500">حساس الإزاحة</div>
                    </div>
                    <span className="text-cyan-500 font-bold">➔</span>
                    <div className="text-center">
                      <div className="font-bold text-slate-900 dark:text-white">PID Controller</div>
                      <div className="text-[9px] text-slate-500">المعالج الرقمي</div>
                    </div>
                    <span className="text-cyan-500 font-bold">➔</span>
                    <div className="text-center">
                      <div className="font-bold text-slate-900 dark:text-white">Lorentz Coil</div>
                      <div className="text-[9px] text-slate-500">قوة التعويض F</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[9px] text-slate-500 dark:text-slate-400">
                    <span>MonoBloc Aircraft Aluminum Alloy</span>
                    <span>No Hysteresis • Sub-Millisecond Response</span>
                  </div>
                </div>

                {/* Internal isoCAL Weights */}
                <div
                  onClick={() => setInspectedComponentId('balance_isocal_weights')}
                  className={`w-40 h-full rounded-xl border-2 p-2.5 flex flex-col justify-between cursor-pointer transition-all ${
                    inspectedComponentId === 'balance_isocal_weights'
                      ? 'border-amber-400 bg-amber-500/10 shadow-amber-500/20'
                      : 'border-slate-300 dark:border-white/10 bg-slate-100/60 dark:bg-white/[0.02] hover:border-amber-300'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <Sliders className="w-3.5 h-3.5 text-amber-500" />
                    <span>{isArabic ? 'أوزان isoCAL' : 'isoCAL Weights'}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-8 rounded-sm bg-amber-500/40 border border-amber-500 flex items-center justify-center text-[8px] font-bold">E2</div>
                    <div className="w-5 h-8 rounded-sm bg-amber-500/40 border border-amber-500 flex items-center justify-center text-[8px] font-bold">E2</div>
                  </div>
                  <span className="text-[9px] text-center text-slate-500 dark:text-slate-400">
                    {isArabic ? 'معايرة ذاتية مؤتمتة' : 'Auto Motorized'}
                  </span>
                </div>
              </div>
            </div>
            ) : (
            /* Dynamic Component Blueprint Grid for Micro, Top-Loading, Moisture, Gravimetric Diluter, Calibration Weights */
            <div className="relative z-10 w-[780px] grid grid-cols-3 gap-3 p-3 border border-dashed border-sky-400/30 rounded-2xl bg-sky-500/[0.02]">
              {instrument.components.map((comp, idx) => {
                const isSelected = inspectedComponentId === comp.id;
                return (
                  <div
                    key={comp.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setInspectedComponentId(comp.id);
                    }}
                    className={`rounded-xl border-2 p-3 flex flex-col justify-between cursor-pointer transition-all min-h-[168px] ${
                      isSelected
                        ? 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-500/25'
                        : 'border-slate-300 dark:border-white/15 bg-white/75 dark:bg-white/[0.03] hover:border-cyan-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-600 dark:text-cyan-300 font-mono text-[10px] font-black">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] font-mono uppercase text-slate-400">
                        {comp.roleType || 'core'}
                      </span>
                    </div>
                    <div className="my-1.5">
                      <h4 className="text-xs font-black text-slate-900 dark:text-white leading-snug break-words">
                        {isArabic ? comp.nameAr : comp.nameEn}
                      </h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed break-words">
                        {isArabic ? comp.subtitleAr || comp.descriptionAr : comp.subtitleEn || comp.descriptionEn}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-1.5 border-t border-slate-200/70 dark:border-white/10 text-[10px] font-mono text-sky-600 dark:text-cyan-400 font-bold">
                      <span>{comp.specifications?.[0]?.valueEn || 'USP <41>'}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </div>
                  </div>
                );
              })}
            </div>
            )}
          </div>
        </div>
      </div>

      {/* INSPECTED COMPONENT DETAILS MODAL / DRAWER */}
      {inspectedComponent && (
        <div
          className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-30 bg-white/95 dark:bg-[#0A1220]/95 backdrop-blur-xl border-2 border-sky-400/40 dark:border-cyan-400/30 rounded-3xl p-5 shadow-2xl transition-all"
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
              <h4 className="text-sm font-black text-slate-900 dark:text-white">
                {isArabic ? inspectedComponent.nameAr : inspectedComponent.nameEn}
              </h4>
            </div>
            <button
              onClick={() => setInspectedComponentId(null)}
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 hover:text-slate-700 dark:hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 mb-3 leading-relaxed">
            {isArabic ? inspectedComponent.descriptionAr : inspectedComponent.descriptionEn}
          </p>

          {inspectedComponent.informationSections && inspectedComponent.informationSections.length > 0 && (
            <div className="bg-sky-50 dark:bg-sky-950/40 p-3 rounded-2xl border border-sky-200 dark:border-sky-800/30 mb-3 text-xs">
              <span className="font-extrabold text-sky-700 dark:text-cyan-300 block mb-1">
                {isArabic
                  ? inspectedComponent.informationSections[0].titleAr
                  : inspectedComponent.informationSections[0].titleEn}
              </span>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-normal">
                {isArabic
                  ? inspectedComponent.informationSections[0].contentAr
                  : inspectedComponent.informationSections[0].contentEn}
              </p>
            </div>
          )}

          <button
            onClick={() => onSelectComponent(inspectedComponent)}
            className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold text-xs transition cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-sky-500/20"
          >
            <span>{isArabic ? 'فحص التشريح الكامل والمواد ↓' : 'Inspect Full Anatomy & Materials ↓'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
