import React, { useRef, useState, useEffect, useMemo } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  X,
  Move,
  Sun,
  Radio,
  Flame,
  Sparkles,
  Layers,
  Activity,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Thermometer,
  Gauge,
  Droplets,
  Cpu,
  Eye,
  Sliders,
  Maximize2,
  ExternalLink,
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

export const SpectroscopyStructuralMap: React.FC<Props> = ({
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
  const [isTouchInteracting, setIsTouchInteracting] = useState<boolean>(false);
  const [inspectedComponentId, setInspectedComponentId] = useState<string | null>(null);
  const [hoveredComponentId, setHoveredComponentId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<string>('all');

  const startPanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragDistanceRef = useRef<number>(0);
  const isTouchPanningRef = useRef<boolean>(false);
  const initialPinchDistRef = useRef<number | null>(null);
  const initialZoomRef = useRef<number>(1);
  const initialPanOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const initialPinchMidpointRef = useRef<{ x: number; y: number } | null>(null);

  const panOffsetRef = useRef<{ x: number; y: number }>(panOffset);
  panOffsetRef.current = panOffset;
  const zoomLevelRef = useRef<number>(zoomLevel);
  zoomLevelRef.current = zoomLevel;
  const userInteractedRef = useRef<boolean>(false);

  const isUvVis = instrument.id === 'generic_uv_vis';
  const isFtir = instrument.id === 'generic_ftir';
  const isAas = instrument.id === 'generic_aas';
  const isRaman = instrument.id === 'generic_raman';

  const [showRamanTypesModal, setShowRamanTypesModal] = useState<boolean>(false);
  const [selectedRamanTypeIndex, setSelectedRamanTypeIndex] = useState<number>(0);

  const computeFitZoom = React.useCallback(() => {
    const el = containerRef.current;
    const w = el?.clientWidth || window.innerWidth;
    const h = el?.clientHeight || 520;
    const fitW = (w - 20) / 1200;
    const fitH = (h - 56) / 760;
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

  // Map components by ID
  const compMap = useMemo(() => {
    const map = new Map<string, Component>();
    instrument.components.forEach((c) => map.set(c.id, c));
    return map;
  }, [instrument.components]);

  const inspectedComponent = inspectedComponentId ? compMap.get(inspectedComponentId) || null : null;

  // Touch listener for 1-finger pan and 2-finger pinch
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

  const handleStepPan = (dx: number, dy: number) => {
    setPanOffset((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
  };

  // Optical Presets
  const applyPreset = (presetKey: string) => {
    setActivePreset(presetKey);
    if (presetKey === 'all') {
      userInteractedRef.current = false;
      setZoomLevel(computeFitZoom());
      setPanOffset({ x: 0, y: 0 });
    } else if (presetKey === 'sources') {
      userInteractedRef.current = true;
      setZoomLevel(1.55);
      setPanOffset({ x: isArabic ? -280 : 280, y: 80 });
    } else if (presetKey === 'monochromator' || presetKey === 'confocal') {
      setZoomLevel(1.6);
      setPanOffset({ x: isArabic ? -40 : 40, y: 50 });
    } else if (presetKey === 'cuvettes' || presetKey === 'atr' || presetKey === 'burner' || presetKey === 'spectrograph') {
      setZoomLevel(1.65);
      setPanOffset({ x: isArabic ? 180 : -180, y: 30 });
    } else if (presetKey === 'detector') {
      setZoomLevel(1.6);
      setPanOffset({ x: isArabic ? 340 : -340, y: -40 });
    }
  };

  const instrumentTitleAr = isRaman
    ? 'المخطط البصري لمطياف رامان الليزري التباؤري (Confocal Raman)'
    : isUvVis
    ? 'المخطط البصري لمقياس الطيف الضوئي UV-Vis (Double-Beam)'
    : isFtir
    ? 'المخطط البصري والتداخلي لمطياف الأشعة تحت الحمراء FTIR'
    : 'المخطط البصري والذري لجهاز الامتصاص الذري AAS';

  const instrumentTitleEn = isRaman
    ? 'Confocal Raman Laser Spectrograph & Chemical Mapping Schematic'
    : isUvVis
    ? 'Double-Beam UV-Vis Optical & Photometric Schematic'
    : isFtir
    ? 'FTIR Michelson Interferometer & Diamond ATR Optical Flow'
    : 'AAS Flame & Graphite Furnace Optical Absorption System';

  // Live Component Technical Statuses
  const getLiveStatus = (compId: string) => {
    switch (compId) {
      case 'raman_laser_source':
        return { textEn: '532/785nm SINGLE-MODE LOCKED (<0.05 cm⁻¹)', textAr: 'الليزر أحادي التردد مثبت (<0.05 cm⁻¹)', color: '#10B981' };
      case 'raman_confocal_optics':
        return { textEn: 'RAYLEIGH NOTCH OD>8 & PINHOLE ALIGNED', textAr: 'حجب ريليه OD>8 وثقب التباؤر معاير', color: '#F43F5E' };
      case 'raman_sampling_stage':
        return { textEn: 'XYZ PIEZO STAGE 0.1µm STEP (Solid/Liquid/SERS)', textAr: 'منصة بيزو ثلاثية المحاور بدقة 0.1µm', color: '#3B82F6' };
      case 'raman_spectrograph':
        return { textEn: '1800 L/mm HOLOGRAPHIC GRATING (0.8 cm⁻¹ Res)', textAr: 'شبكة 1800 خط/مم بدقة 0.8 cm⁻¹', color: '#8B5CF6' };
      case 'raman_detector':
        return { textEn: 'DEEP-DEPLETION CCD COOLED TO -70°C', textAr: 'كاشف CCD مبرد كهروحرارياً إلى -70°C', color: '#06B6D4' };
      case 'raman_workstation':
        return { textEn: 'USP <858> POLYSTYRENE VERIFIED (HQI > 99%)', textAr: 'المعايرة وفق معيار USP <858> (HQI>99%)', color: '#F59E0B' };

      case 'uvvis_light_sources':
        return { textEn: 'D2 / W LAMPS STABLE (340nm Crossover)', textAr: 'المصابيح مستقرة (تبديل 340nm)', color: '#06B6D4' };
      case 'uvvis_monochromator':
        return { textEn: '1200 L/mm GRATING LOCKED (1.0nm Slit)', textAr: 'الشبكة متزامنة (عرض الشق 1.0nm)', color: '#3B82F6' };
      case 'uvvis_chopper':
        return { textEn: '50 Hz ROTATING SPLIT ACTIVE', textAr: 'تقسيم الحزمة دوار بتردد 50Hz', color: '#10B981' };
      case 'uvvis_sample_cell':
        return { textEn: 'MATCHED QUARTZ 1.000cm OPTICAL PATH', textAr: 'كوفيتات كوارتز متطابقة 1.000cm', color: '#8B5CF6' };
      case 'uvvis_detector':
        return { textEn: 'DUAL SILICON PHOTODIODE READY', textAr: 'كاشف ثنائي سيليكوني جاهز', color: '#EC4899' };
      case 'uvvis_workstation':
        return { textEn: 'BEER-LAMBERT ADC PROCESSING', textAr: 'معالجة امتصاصية قانون بير-لامبرت', color: '#F59E0B' };

      case 'ftir_ir_source':
        return { textEn: 'CERAMIC GLOBAR 1200°C STABILIZED', textAr: 'مصدر غلوبار سيراميكي 1200°C', color: '#EF4444' };
      case 'ftir_laser_reference':
        return { textEn: 'He-Ne 632.8nm ZERO-DRIFT LOCK', textAr: 'ليزر هيليوم-نيون 632.8nm مثبت', color: '#10B981' };
      case 'ftir_interferometer':
        return { textEn: 'AIR-BEARING SCANNER ACTIVE (0.5 cm⁻¹)', textAr: 'مرآة مايكلسون الهوائية تعمل 0.5 cm⁻¹', color: '#A855F7' };
      case 'ftir_atr_stage':
        return { textEn: 'DIAMOND ATR CONTACT 100% (Evanescent)', textAr: 'بلورة الألماس ATR بتماس 100%', color: '#06B6D4' };
      case 'ftir_detector':
        return { textEn: 'DLATGS PYROELECTRIC READY', textAr: 'كاشف DLATGS الحراري جاهز', color: '#EC4899' };
      case 'ftir_workstation':
        return { textEn: '64-BIT FFT SPECTRAL ENGINE', textAr: 'محرك تحويل فورييه السريع 64-Bit', color: '#3B82F6' };

      case 'aas_hcl_turret':
        return { textEn: '8-LAMP AUTO TURRET (Position #1 Active)', textAr: 'برج 8 مصابيح (المصباح #1 نشط)', color: '#F59E0B' };
      case 'aas_flame_atomizer':
        return { textEn: 'AIR-C2H2 FLAME STABILIZED (2,400 K)', textAr: 'الشعلة مستقرة 2,400 كلفن', color: '#EF4444' };
      case 'aas_graphite_furnace':
        return { textEn: 'ETAAS 3000°C RAMP READY', textAr: 'الفرن الغرافيتي 3000°C جاهز', color: '#8B5CF6' };
      case 'aas_background_correction':
        return { textEn: 'ZEEMAN POLARIZED CORRECTION ON', textAr: 'تصحيح زيمان المغناطيسي مفعّل', color: '#10B981' };
      case 'aas_monochromator':
        return { textEn: 'CZERNY-TURNER RESONANCE LINE ISOLATED', textAr: 'عزل خط الرنين الذري بدقة', color: '#3B82F6' };
      case 'aas_workstation':
        return { textEn: 'CALIBRATION CURVE R² = 0.9999', textAr: 'منحنى المعايرة R² = 0.9999', color: '#06B6D4' };

      default:
        return { textEn: 'ONLINE & CALIBRATED', textAr: 'متصل ومعاير بنجاح', color: '#10B981' };
    }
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
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md border border-slate-300 dark:border-slate-700 shadow-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition font-bold text-xs cursor-pointer"
          >
            {isArabic ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
            <span>{isArabic ? 'المعرض 3D' : '3D Model'}</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md border border-slate-300 dark:border-slate-700 shadow-xs text-xs font-bold text-slate-800 dark:text-slate-100">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: theme.primary }}
            />
            <span>{isArabic ? instrumentTitleAr : instrumentTitleEn}</span>
          </div>

          {isRaman && (
            <button
              onClick={() => setShowRamanTypesModal(true)}
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-gradient-to-r from-rose-500/20 to-pink-500/20 hover:from-rose-500/30 hover:to-pink-500/30 border border-rose-500/40 text-rose-700 dark:text-rose-300 font-bold text-[11px] sm:text-xs cursor-pointer shadow-xs transition"
              title={isArabic ? 'استعراض جميع أنواع أجهزة رامان وتطبيقاتها الدوائية' : 'Explore all Raman instrument types & modalities'}
            >
              <Radio className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-500" />
              <span className="hidden sm:inline">{isArabic ? 'أنواع أجهزة رامان (7 أنواع)' : 'Raman Types (7 Modalities)'}</span>
              <span className="sm:hidden">{isArabic ? 'أنواع رامان' : 'Raman'}</span>
            </button>
          )}
        </div>

        {/* Optical Region Presets */}
        <div className="hidden md:flex items-center gap-1 bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md p-1 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs pointer-events-auto">
          <button
            onClick={() => applyPreset('all')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition cursor-pointer ${
              activePreset === 'all'
                ? 'bg-cyan-500 text-slate-950 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {isArabic ? 'كامل النظام' : 'ALL'}
          </button>
          <button
            onClick={() => applyPreset('sources')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition cursor-pointer ${
              activePreset === 'sources'
                ? 'bg-cyan-500 text-slate-950 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {isRaman
              ? isArabic ? 'الليزر 532/785' : 'LASERS'
              : isArabic ? 'المصادر' : 'SOURCES'}
          </button>
          <button
            onClick={() => applyPreset(isRaman ? 'confocal' : isUvVis ? 'monochromator' : isFtir ? 'interferometer' : 'burner')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition cursor-pointer ${
              activePreset === (isRaman ? 'confocal' : isUvVis ? 'monochromator' : isFtir ? 'interferometer' : 'burner')
                ? 'bg-cyan-500 text-slate-950 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {isRaman
              ? isArabic ? 'المجهر والتباؤر' : 'CONFOCAL'
              : isUvVis
              ? isArabic ? 'موحد اللون' : 'MONO'
              : isFtir
              ? isArabic ? 'مايكلسون' : 'INTERFEROMETER'
              : isArabic ? 'الشعلة/الفرن' : 'ATOMIZER'}
          </button>
          <button
            onClick={() => applyPreset(isRaman ? 'spectrograph' : isUvVis ? 'cuvettes' : isFtir ? 'atr' : 'detector')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition cursor-pointer ${
              activePreset === (isRaman ? 'spectrograph' : isUvVis ? 'cuvettes' : isFtir ? 'atr' : 'detector')
                ? 'bg-cyan-500 text-slate-950 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {isRaman
              ? isArabic ? 'مرسام الطيف' : 'SPECTROGRAPH'
              : isUvVis
              ? isArabic ? 'الكوفيتات' : 'CUVETTES'
              : isFtir
              ? isArabic ? 'بلورة ATR' : 'ATR STAGE'
              : isArabic ? 'الكاشف' : 'DETECTOR'}
          </button>
          {isRaman && (
            <button
              onClick={() => applyPreset('detector')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition cursor-pointer ${
                activePreset === 'detector'
                  ? 'bg-cyan-500 text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {isArabic ? 'كاشف CCD' : 'CCD DETECTOR'}
            </button>
          )}
        </div>

        {/* Right: Controls & Zoom */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          {/* Directional Pan Buttons */}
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
            <button
              onClick={() => {
                userInteractedRef.current = true;
                setZoomLevel((z) => Math.min(z + 0.25, 3.2));
              }}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              title={isArabic ? 'تكبير' : 'Zoom In'}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono font-bold px-1 text-slate-800 dark:text-slate-100">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => {
                userInteractedRef.current = true;
                setZoomLevel((z) => Math.max(z - 0.25, 0.25));
              }}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              title={isArabic ? 'تصغير' : 'Zoom Out'}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                userInteractedRef.current = false;
                setZoomLevel(computeFitZoom());
                setPanOffset({ x: 0, y: 0 });
                setActivePreset('all');
              }}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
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
          className="w-[1200px] h-[760px] shrink-0 relative"
          dir="ltr"
        >
          <svg
            viewBox="0 0 1200 760"
            style={{ direction: 'ltr' }}
            className="w-full h-full drop-shadow-md select-none pointer-events-auto"
          >
            <defs>
              {/* Glow filter for active optical rays */}

              {/* Rainbow dispersion gradient for Monochromator */}
              <linearGradient id="rainbowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#818CF8" />
                <stop offset="25%" stopColor="#06B6D4" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="75%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>

              {/* Monochromatic UV-Vis Beam */}
              <linearGradient id="uvBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.75" />
              </linearGradient>

              {/* Infrared Modulated Waves (FTIR) */}
              <linearGradient id="irModulatedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#A855F7" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.9" />
              </linearGradient>

              {/* AAS Flame Thermal Gradient */}
              <radialGradient id="flameRadial" cx="50%" cy="80%" r="70%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#FB923C" stopOpacity="0.85" />
                <stop offset="70%" stopColor="#EF4444" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1" />
              </radialGradient>

              {/* Cuvette Liquid Gradient */}
              <linearGradient id="cuvetteSampleLiquid" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.75" />
              </linearGradient>

              {/* Raman 532 nm Green Laser Beam */}
              <linearGradient id="laser532Grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#15803D" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#22C55E" stopOpacity="1" />
                <stop offset="100%" stopColor="#4ADE80" stopOpacity="0.85" />
              </linearGradient>

              {/* Raman 785 nm NIR Laser Beam */}
              <linearGradient id="laser785Grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9F1239" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#E11D48" stopOpacity="1" />
                <stop offset="100%" stopColor="#FB7185" stopOpacity="0.85" />
              </linearGradient>

              {/* Inelastic Stokes Raman Scattering Beam */}
              <linearGradient id="stokesRamanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E11D48" stopOpacity="0.9" />
                <stop offset="35%" stopColor="#FB923C" stopOpacity="0.9" />
                <stop offset="70%" stopColor="#FBBF24" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.9" />
              </linearGradient>
            </defs>

            {/* =========================================================================
                SCHEMATIC 1: UV-VIS DOUBLE-BEAM OPTICAL FLOW
                ========================================================================= */}
            {isUvVis && (
              <g id="uvvis_schematic_group">
                {/* 1. DUAL SOURCE COMPARTMENT */}
                <g
                  onClick={() => {
                    const c = compMap.get('uvvis_light_sources');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('uvvis_light_sources')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  <rect
                    x="50"
                    y="240"
                    width="160"
                    height="260"
                    rx="16"
                    fill={isDarkMode ? '#0A1220' : '#FFFFFF'}
                    stroke={inspectedComponentId === 'uvvis_light_sources' ? theme.accent : hoveredComponentId === 'uvvis_light_sources' ? '#38BDF8' : isDarkMode ? '#1E293B' : '#CBD5E1'}
                    strokeWidth={inspectedComponentId === 'uvvis_light_sources' || hoveredComponentId === 'uvvis_light_sources' ? '2.5' : '1.5'}
                    className="transition-all"
                  />
                  {/* Order Badge 01 */}
                  <circle cx="72" cy="262" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="72" y="265.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">01</text>
                  <text x="140" y="265" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="bold" letterSpacing="0.05em">
                    {isArabic ? 'مصادر الضوء (UV/Vis)' : 'LIGHT SOURCES'}
                  </text>
                  
                  {/* D2 Lamp */}
                  <circle cx="100" cy="325" r="20" fill="#818CF8" fillOpacity="0.25" stroke="#818CF8" strokeWidth="2"  />
                  <text x="100" y="329" textAnchor="middle" fill="#818CF8" fontSize="9.5" fontWeight="bold">D2 UV</text>
                  <text x="100" y="354" textAnchor="middle" fill="#64748B" fontSize="7.5">{isArabic ? 'ديوتيريوم 190–380 nm' : '190–380 nm'}</text>
                  
                  {/* Tungsten Halogen Lamp */}
                  <circle cx="100" cy="425" r="20" fill="#FBBF24" fillOpacity="0.25" stroke="#FBBF24" strokeWidth="2"  />
                  <text x="100" y="429" textAnchor="middle" fill="#FBBF24" fontSize="9.5" fontWeight="bold">W Vis</text>
                  <text x="100" y="454" textAnchor="middle" fill="#64748B" fontSize="7.5">{isArabic ? 'تنغستن 340–1100 nm' : '340–1100 nm'}</text>

                  {/* Motorized Source Switching Mirror */}
                  <line x1="155" y1="355" x2="175" y2="385" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
                  <text x="175" y="345" fill="#94A3B8" fontSize="8" fontFamily="monospace">{isArabic ? 'مرآة التبديل M1' : 'M1 Selector'}</text>
                </g>

                {/* Beam from source to monochromator */}
                <path d="M 120 325 L 165 370 L 250 370" fill="none" stroke="#FCD34D" strokeWidth="3.5" strokeDasharray="6 3"  />

                {/* 2. CZERNY-TURNER MONOCHROMATOR */}
                <g
                  onClick={() => {
                    const c = compMap.get('uvvis_monochromator');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('uvvis_monochromator')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  <rect
                    x="250"
                    y="200"
                    width="230"
                    height="340"
                    rx="16"
                    fill={isDarkMode ? '#0F172A' : '#F8FAFC'}
                    stroke={inspectedComponentId === 'uvvis_monochromator' ? theme.accent : hoveredComponentId === 'uvvis_monochromator' ? '#38BDF8' : '#38BDF8'}
                    strokeWidth={inspectedComponentId === 'uvvis_monochromator' || hoveredComponentId === 'uvvis_monochromator' ? '2.5' : '1.5'}
                    strokeDasharray={inspectedComponentId === 'uvvis_monochromator' ? undefined : '4 2'}
                    className="transition-all"
                  />
                  {/* Order Badge 02 */}
                  <circle cx="272" cy="222" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="272" y="225.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">02</text>
                  <text x="375" y="225" textAnchor="middle" fill="#38BDF8" fontSize="10.5" fontWeight="bold">
                    {isArabic ? 'موحد اللون Czerny-Turner' : 'MONOCHROMATOR'}
                  </text>

                  {/* Entrance Slit S1 */}
                  <rect x="245" y="355" width="10" height="30" rx="2" fill="#475569" />
                  <text x="250" y="345" textAnchor="middle" fill="#94A3B8" fontSize="8">S1</text>

                  {/* Collimating Mirror M2 */}
                  <path d="M 310 260 Q 320 280 310 300" fill="none" stroke="#94A3B8" strokeWidth="4" />
                  <text x="315" y="250" fill="#94A3B8" fontSize="8.5">M2 (Collimator)</text>

                  {/* Holographic Diffraction Grating */}
                  <g transform="translate(380, 340) rotate(-15)">
                    <rect x="-15" y="-30" width="30" height="60" rx="4" fill="url(#rainbowGradient)" stroke="#FFFFFF" strokeWidth="1" />
                    <text x="0" y="4" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="black">
                      {isArabic ? 'شبكة الحيود' : 'GRATING'}
                    </text>
                  </g>

                  {/* Dispersed Rainbow Spectrum Paths */}
                  <path d="M 255 370 L 315 280 L 380 340" fill="none" stroke="#FBBF24" strokeWidth="3" />
                  <path d="M 380 340 L 440 430" fill="none" stroke="url(#rainbowGradient)" strokeWidth="4" strokeDasharray="5 2" />

                  {/* Focusing Mirror M3 & Exit Slit S2 */}
                  <path d="M 435 410 Q 445 430 435 450" fill="none" stroke="#94A3B8" strokeWidth="4" />
                  <rect x="475" y="355" width="10" height="30" rx="2" fill="#475569" />
                  <text x="480" y="345" textAnchor="middle" fill="#94A3B8" fontSize="8">S2</text>
                  <path d="M 440 430 L 480 370" fill="none" stroke="#06B6D4" strokeWidth="3.5" />
                </g>

                {/* 3. OPTICAL CHOPPER & BEAM SPLITTER */}
                <g
                  onClick={() => {
                    const c = compMap.get('uvvis_chopper');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('uvvis_chopper')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(540, 370)"
                  className="cursor-pointer group"
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="34"
                    fill={isDarkMode ? '#1E293B' : '#E2E8F0'}
                    stroke={inspectedComponentId === 'uvvis_chopper' ? theme.accent : hoveredComponentId === 'uvvis_chopper' ? '#10B981' : '#10B981'}
                    strokeWidth="2.5"
                    className="transition-all"
                  />
                  {/* Chopper rotating sectors */}
                  <path d="M 0 0 L 0 -34 A 34 34 0 0 1 34 0 Z" fill="#10B981" fillOpacity="0.6" className="animate-spin origin-center" />
                  <path d="M 0 0 L 0 34 A 34 34 0 0 1 -34 0 Z" fill="#10B981" fillOpacity="0.6" className="animate-spin origin-center" />
                  <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
                  {/* Order Badge 03 */}
                  <circle cx="24" cy="-24" r="9" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="24" y="-21" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="bold">03</text>
                  <text x="0" y="50" textAnchor="middle" fill="#10B981" fontSize="9" fontWeight="bold">
                    {isArabic ? 'مجزئ الحزمة 50Hz' : '50Hz CHOPPER'}
                  </text>
                </g>

                {/* Split Beams: Reference Path (Top) & Sample Path (Bottom) */}
                <path d="M 485 370 L 540 370 L 540 280 L 630 280" fill="none" stroke="#06B6D4" strokeWidth="3" strokeDasharray="6 3"  />
                <path d="M 540 370 L 540 460 L 630 460" fill="none" stroke="#06B6D4" strokeWidth="3" strokeDasharray="6 3"  />

                {/* 4. DUAL CUVETTE COMPARTMENT */}
                <g
                  onClick={() => {
                    const c = compMap.get('uvvis_sample_cell');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('uvvis_sample_cell')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  <rect
                    x="630"
                    y="210"
                    width="180"
                    height="320"
                    rx="16"
                    fill={isDarkMode ? '#0A1220' : '#FFFFFF'}
                    stroke={inspectedComponentId === 'uvvis_sample_cell' ? theme.accent : hoveredComponentId === 'uvvis_sample_cell' ? '#8B5CF6' : isDarkMode ? '#334155' : '#CBD5E1'}
                    strokeWidth={inspectedComponentId === 'uvvis_sample_cell' || hoveredComponentId === 'uvvis_sample_cell' ? '2.5' : '2'}
                    className="transition-all"
                  />
                  {/* Order Badge 04 */}
                  <circle cx="652" cy="232" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="652" y="235.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">04</text>
                  <text x="735" y="235" textAnchor="middle" fill="#8B5CF6" fontSize="10.5" fontWeight="bold">
                    {isArabic ? 'حجرة الكوفيتات المزدوجة' : 'CUVETTE STAGE'}
                  </text>

                  {/* Reference Cuvette (Blank Solvent) */}
                  <g transform="translate(680, 255)">
                    <rect x="0" y="0" width="80" height="50" rx="6" fill="#F0FDFA" fillOpacity="0.3" stroke="#06B6D4" strokeWidth="2" />
                    <rect x="5" y="5" width="70" height="40" rx="4" fill="#CCFBF1" fillOpacity="0.25" />
                    <text x="40" y="28" textAnchor="middle" fill="#0D9488" fontSize="9" fontWeight="bold">
                      {isArabic ? 'المقارنة (I₀)' : 'REFERENCE (I₀)'}
                    </text>
                    <text x="40" y="42" textAnchor="middle" fill="#64748B" fontSize="7.5">
                      {isArabic ? 'مذيب الشاهد Blank' : 'Blank Solvent'}
                    </text>
                  </g>
                  <path d="M 630 280 L 760 280 L 850 280" fill="none" stroke="#06B6D4" strokeWidth="3" />

                  {/* Sample Cuvette (Analyte Solution with Absorbed Beam) */}
                  <g transform="translate(680, 435)">
                    <rect x="0" y="0" width="80" height="50" rx="6" fill="#F0F9FF" fillOpacity="0.4" stroke="#3B82F6" strokeWidth="2" />
                    <rect x="5" y="5" width="70" height="40" rx="4" fill="url(#cuvetteSampleLiquid)" />
                    <text x="40" y="28" textAnchor="middle" fill="#1E40AF" fontSize="9" fontWeight="bold">
                      {isArabic ? 'العينة (I)' : 'SAMPLE (I)'}
                    </text>
                    <text x="40" y="42" textAnchor="middle" fill="#0369A1" fontSize="7.5">
                      {isArabic ? 'محلول المادة الماصة' : 'Absorbing Analyte'}
                    </text>
                  </g>
                  <path d="M 630 460 L 680 460" fill="none" stroke="#06B6D4" strokeWidth="3" />
                  <path d="M 760 460 L 850 460" fill="none" stroke="#0284C7" strokeWidth="1.8" strokeDasharray="3 2" />
                </g>

                {/* 5. MATCHED DETECTORS & BEAM RECOMBINER */}
                <g
                  onClick={() => {
                    const c = compMap.get('uvvis_detector');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('uvvis_detector')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  <g transform="translate(850, 335)">
                    <rect
                      x="0"
                      y="-85"
                      width="75"
                      height="65"
                      rx="10"
                      fill={isDarkMode ? '#1E1B4B' : '#EEF2FF'}
                      stroke={inspectedComponentId === 'uvvis_detector' ? theme.accent : hoveredComponentId === 'uvvis_detector' ? '#6366F1' : '#6366F1'}
                      strokeWidth="2"
                    />
                    <text x="37" y="-55" textAnchor="middle" fill="#6366F1" fontSize="8.5" fontWeight="bold">
                      {isArabic ? 'كاشف 1' : 'DETECTOR 1'}
                    </text>
                    <text x="37" y="-40" textAnchor="middle" fill="#818CF8" fontSize="7">Reference (I₀)</text>

                    <rect
                      x="0"
                      y="95"
                      width="75"
                      height="65"
                      rx="10"
                      fill={isDarkMode ? '#1E1B4B' : '#EEF2FF'}
                      stroke={inspectedComponentId === 'uvvis_detector' ? theme.accent : hoveredComponentId === 'uvvis_detector' ? '#6366F1' : '#6366F1'}
                      strokeWidth="2"
                    />
                    <text x="37" y="125" textAnchor="middle" fill="#6366F1" fontSize="8.5" fontWeight="bold">
                      {isArabic ? 'كاشف 2' : 'DETECTOR 2'}
                    </text>
                    <text x="37" y="140" textAnchor="middle" fill="#818CF8" fontSize="7">Sample (I)</text>
                  </g>
                  {/* Order Badge 05 */}
                  <circle cx="887" cy="225" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="887" y="228.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">05</text>
                </g>

                {/* Electronic Signal Lines to DSP Workstation */}
                <path d="M 925 280 L 980 280 L 980 340 L 1020 340" fill="none" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 2" />
                <path d="M 925 460 L 980 460 L 980 400 L 1020 400" fill="none" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 2" />

                {/* Luminous Photon & Dual-Beam Pulses */}
                <SvgFlowParticles
                  paths={[
                    { d: 'M 120 325 L 165 370 L 250 370', color: '#fbbf24', duration: '1.6', radius: 3.1, particles: 2 },
                    { d: 'M 255 370 L 315 280 L 380 340 L 440 430 L 480 370', color: '#38bdf8', duration: '2.1', radius: 3.0, particles: 3 },
                    { d: 'M 485 370 L 540 370 L 540 280 L 850 280', color: '#06b6d4', duration: '2.3', radius: 2.9, particles: 3 },
                    { d: 'M 540 370 L 540 460 L 850 460', color: '#0284c7', duration: '2.3', radius: 2.9, particles: 3 },
                    { d: 'M 925 280 L 980 280 L 980 340 L 1020 340', color: '#818cf8', duration: '1.5', radius: 2.4, particles: 1 },
                    { d: 'M 925 460 L 980 460 L 980 400 L 1020 400', color: '#818cf8', duration: '1.5', radius: 2.4, particles: 1 },
                  ]}
                />

                {/* 6. BEER-LAMBERT DSP WORKSTATION */}
                <g
                  onClick={() => {
                    const c = compMap.get('uvvis_workstation');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('uvvis_workstation')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(1020, 310)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="135"
                    height="125"
                    rx="14"
                    fill={isDarkMode ? '#022C22' : '#ECFDF5'}
                    stroke={inspectedComponentId === 'uvvis_workstation' ? theme.accent : hoveredComponentId === 'uvvis_workstation' ? '#10B981' : '#10B981'}
                    strokeWidth={inspectedComponentId === 'uvvis_workstation' || hoveredComponentId === 'uvvis_workstation' ? '2.5' : '2'}
                    className="transition-all"
                  />
                  {/* Order Badge 06 */}
                  <circle cx="20" cy="20" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="20" y="23.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">06</text>
                  <text x="80" y="24" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="bold">
                    {isArabic ? 'معالج الإشارة DSP' : 'DSP READOUT'}
                  </text>
                  <rect x="15" y="38" width="105" height="40" rx="6" fill="#047857" />
                  <text x="67" y="56" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontFamily="monospace" fontWeight="bold">A = -log₁₀(I/I₀)</text>
                  <text x="67" y="70" textAnchor="middle" fill="#D1FAE5" fontSize="8" fontFamily="monospace">A = ε · b · c</text>
                  <text x="67" y="102" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="bold">R² = 0.99998</text>
                </g>
              </g>
            )}

            {/* =========================================================================
                SCHEMATIC 2: FTIR MICHELSON INTERFEROMETER & DIAMOND ATR
                ========================================================================= */}
            {isFtir && (
              <g id="ftir_schematic_group">
                {/* 1. MID-IR SOURCE & REFERENCE LASER */}
                <g
                  onClick={() => {
                    const c = compMap.get('ftir_ir_source');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('ftir_ir_source')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  <rect
                    x="60"
                    y="240"
                    width="170"
                    height="170"
                    rx="16"
                    fill={isDarkMode ? '#0A1220' : '#FFFFFF'}
                    stroke={inspectedComponentId === 'ftir_ir_source' ? theme.accent : hoveredComponentId === 'ftir_ir_source' ? '#EF4444' : '#EF4444'}
                    strokeWidth={inspectedComponentId === 'ftir_ir_source' || hoveredComponentId === 'ftir_ir_source' ? '2.5' : '1.5'}
                    className="transition-all"
                  />
                  {/* Order Badge 01 */}
                  <circle cx="82" cy="262" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="82" y="265.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">01</text>
                  <text x="150" y="265" textAnchor="middle" fill="#EF4444" fontSize="10" fontWeight="bold">
                    {isArabic ? 'مصدر غلوبار IR' : 'CERAMIC GLOBAR'}
                  </text>

                  {/* Ceramic Globar Heating Rod */}
                  <g transform="translate(145, 330)">
                    <circle cx="0" cy="0" r="24" fill="#EF4444" fillOpacity="0.25" stroke="#EF4444" strokeWidth="2.5"  />
                    <rect x="-6" y="-18" width="12" height="36" rx="3" fill="#F87171" />
                    <text x="0" y="38" textAnchor="middle" fill="#EF4444" fontSize="8.5" fontWeight="bold">
                      {isArabic ? 'غلوبار 1200°C' : 'GLOBAR 1200°C'}
                    </text>
                  </g>
                </g>

                {/* He-Ne Reference Laser Module */}
                <g
                  onClick={() => {
                    const c = compMap.get('ftir_laser_reference');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('ftir_laser_reference')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(60, 420)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="170"
                    height="90"
                    rx="14"
                    fill={isDarkMode ? '#0A1220' : '#FFFFFF'}
                    stroke={inspectedComponentId === 'ftir_laser_reference' ? theme.accent : hoveredComponentId === 'ftir_laser_reference' ? '#10B981' : isDarkMode ? '#1E293B' : '#CBD5E1'}
                    strokeWidth="1.5"
                    className="transition-all"
                  />
                  {/* Order Badge 02 */}
                  <circle cx="22" cy="22" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="22" y="25.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">02</text>
                  <text x="95" y="25" textAnchor="middle" fill="#10B981" fontSize="9.5" fontWeight="bold">
                    {isArabic ? 'ليزر مرجعي He-Ne' : 'He-Ne REFERENCE'}
                  </text>
                  <g transform="translate(85, 52)">
                    <rect x="-40" y="-14" width="80" height="28" rx="6" fill={isDarkMode ? '#1E293B' : '#E2E8F0'} stroke="#10B981" strokeWidth="1.5" />
                    <circle cx="-25" cy="0" r="4" fill="#10B981"  />
                    <text x="4" y="4" textAnchor="middle" fill="#10B981" fontSize="8" fontWeight="bold">632.8 nm Laser</text>
                  </g>
                </g>

                {/* Dual Beam output into Interferometer */}
                <path d="M 170 330 L 290 330" fill="none" stroke="url(#irModulatedGrad)" strokeWidth="4.5" strokeDasharray="8 4"  />
                <path d="M 185 470 L 290 470 L 290 340" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="4 2" />

                {/* 2. MICHELSON INTERFEROMETER COMPARTMENT */}
                <g
                  onClick={() => {
                    const c = compMap.get('ftir_interferometer');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('ftir_interferometer')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  <rect
                    x="290"
                    y="160"
                    width="280"
                    height="420"
                    rx="20"
                    fill={isDarkMode ? '#0F172A' : '#F8FAFC'}
                    stroke={inspectedComponentId === 'ftir_interferometer' ? theme.accent : hoveredComponentId === 'ftir_interferometer' ? '#A855F7' : '#A855F7'}
                    strokeWidth={inspectedComponentId === 'ftir_interferometer' || hoveredComponentId === 'ftir_interferometer' ? '2.5' : '2'}
                    strokeDasharray={inspectedComponentId === 'ftir_interferometer' ? undefined : '4 2'}
                    className="transition-all"
                  />
                  {/* Order Badge 03 */}
                  <circle cx="315" cy="188" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="315" y="191.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">03</text>
                  <text x="440" y="190" textAnchor="middle" fill="#A855F7" fontSize="12" fontWeight="black" letterSpacing="0.05em">
                    {isArabic ? 'مقياس مايكلسون للتداخل' : 'MICHELSON INTERFEROMETER'}
                  </text>

                  {/* 45° KBr Beam Splitter */}
                  <g transform="translate(420, 330)">
                    <line x1="-30" y1="-30" x2="30" y2="30" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
                    <text x="-40" y="-15" textAnchor="end" fill="#38BDF8" fontSize="8.5" fontWeight="bold">
                      {isArabic ? 'مقسم الحزمة KBr' : 'KBr Splitter'}
                    </text>
                    <text x="-40" y="-3" textAnchor="end" fill="#64748B" fontSize="7.5">50% Transmit / 50% Reflect</text>
                  </g>

                  {/* Fixed Mirror Arm (Top) */}
                  <g transform="translate(420, 220)">
                    <rect x="-35" y="-10" width="70" height="12" rx="3" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
                    <text x="0" y="-16" textAnchor="middle" fill="#D97706" fontSize="8.5" fontWeight="bold">
                      {isArabic ? 'مرآة ثابتة ذهبية' : 'FIXED GOLD MIRROR'}
                    </text>
                  </g>
                  <path d="M 420 330 L 420 220" fill="none" stroke="url(#irModulatedGrad)" strokeWidth="3.5" />

                  {/* Moving Scanning Mirror Arm (Right) */}
                  <g transform="translate(530, 330)">
                    <rect x="-8" y="-35" width="12" height="70" rx="3" fill="#60A5FA" stroke="#2563EB" strokeWidth="2" />
                    <path d="M 12 -15 L 22 -15 M 12 15 L 22 15" stroke="#38BDF8" strokeWidth="2" />
                    <text x="0" y="52" textAnchor="middle" fill="#2563EB" fontSize="8" fontWeight="bold">
                      {isArabic ? 'مرآة متحركة هوائية' : 'MOVING MIRROR'}
                    </text>
                    <text x="0" y="64" textAnchor="middle" fill="#64748B" fontSize="7">Air-Bearing Scanner</text>
                  </g>
                  <path d="M 420 330 L 522 330" fill="none" stroke="url(#irModulatedGrad)" strokeWidth="3.5" strokeDasharray="4 2" />

                  {/* Recombined Interferogram Beam exiting bottom */}
                  <path d="M 420 330 L 420 500 L 640 500" fill="none" stroke="url(#irModulatedGrad)" strokeWidth="5"  />
                  <text x="510" y="490" fill="#A855F7" fontSize="9" fontWeight="bold">
                    {isArabic ? 'حزمة التداخل I(δ)' : 'INTERFEROGRAM BEAM I(δ)'}
                  </text>
                </g>

                {/* 3. DIAMOND ATR SAMPLING MODULE */}
                <g
                  onClick={() => {
                    const c = compMap.get('ftir_atr_stage');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('ftir_atr_stage')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  <rect
                    x="640"
                    y="380"
                    width="220"
                    height="240"
                    rx="16"
                    fill={isDarkMode ? '#0A1220' : '#FFFFFF'}
                    stroke={inspectedComponentId === 'ftir_atr_stage' ? theme.accent : hoveredComponentId === 'ftir_atr_stage' ? '#06B6D4' : '#06B6D4'}
                    strokeWidth={inspectedComponentId === 'ftir_atr_stage' || hoveredComponentId === 'ftir_atr_stage' ? '2.5' : '2'}
                    className="transition-all"
                  />
                  {/* Order Badge 04 */}
                  <circle cx="662" cy="402" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="662" y="405.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">04</text>
                  <text x="760" y="405" textAnchor="middle" fill="#06B6D4" fontSize="11" fontWeight="bold">
                    {isArabic ? 'بلورة الألماس ATR' : 'DIAMOND ATR STAGE'}
                  </text>

                  {/* Clamping Pressure Tower */}
                  <g transform="translate(750, 440)">
                    <rect x="-10" y="0" width="20" height="30" fill="#94A3B8" rx="2" />
                    <circle cx="0" cy="-6" r="14" fill="#64748B" />
                    <text x="0" y="-3" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">
                      {isArabic ? 'ضغط' : 'FORCE'}
                    </text>
                  </g>

                  {/* Sample Material layer */}
                  <rect x="710" y="470" width="80" height="12" rx="3" fill="#F472B6" fillOpacity="0.75" />
                  <text x="750" y="479" textAnchor="middle" fill="#831843" fontSize="7.5" fontWeight="black">
                    {isArabic ? 'عينة صلبة أو سائلة' : 'SOLID / LIQUID SAMPLE'}
                  </text>

                  {/* Diamond Inverted Prism Crystal */}
                  <polygon points="710,520 790,520 750,482" fill="#67E8F9" fillOpacity="0.65" stroke="#0891B2" strokeWidth="2" />
                  <text x="750" y="514" textAnchor="middle" fill="#164E63" fontSize="8.5" fontWeight="black">
                    {isArabic ? 'ألماس Diamond' : 'DIAMOND'}
                  </text>

                  {/* Evanescent Wave Reflection inside Diamond */}
                  <path d="M 640 500 L 730 500 L 750 484 L 770 500 L 860 500" fill="none" stroke="url(#irModulatedGrad)" strokeWidth="3" />
                </g>

                {/* 4. HIGH-SENSITIVITY IR DETECTOR (DLATGS) */}
                <g
                  onClick={() => {
                    const c = compMap.get('ftir_detector');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('ftir_detector')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(900, 440)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="85"
                    height="100"
                    rx="14"
                    fill={isDarkMode ? '#1E1B4B' : '#EEF2FF'}
                    stroke={inspectedComponentId === 'ftir_detector' ? theme.accent : hoveredComponentId === 'ftir_detector' ? '#EC4899' : '#EC4899'}
                    strokeWidth="2"
                    className="transition-all"
                  />
                  {/* Order Badge 05 */}
                  <circle cx="20" cy="20" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="20" y="23.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">05</text>
                  <circle cx="42" cy="55" r="18" fill="#EC4899" fillOpacity="0.25" stroke="#EC4899" strokeWidth="2"  />
                  <text x="42" y="54" textAnchor="middle" fill="#EC4899" fontSize="9" fontWeight="bold">DLATGS</text>
                  <text x="42" y="66" textAnchor="middle" fill="#831843" fontSize="7.5">
                    {isArabic ? 'كاشف IR' : 'IR Detector'}
                  </text>
                </g>
                <path d="M 860 500 L 900 500" fill="none" stroke="url(#irModulatedGrad)" strokeWidth="3.5" />

                {/* 5. 64-BIT FFT SPECTRAL WORKSTATION */}
                <g
                  onClick={() => {
                    const c = compMap.get('ftir_workstation');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('ftir_workstation')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(1015, 410)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="145"
                    height="160"
                    rx="16"
                    fill={isDarkMode ? '#0F172A' : '#F1F5F9'}
                    stroke={inspectedComponentId === 'ftir_workstation' ? theme.accent : hoveredComponentId === 'ftir_workstation' ? '#3B82F6' : '#3B82F6'}
                    strokeWidth={inspectedComponentId === 'ftir_workstation' || hoveredComponentId === 'ftir_workstation' ? '2.5' : '2'}
                    className="transition-all"
                  />
                  {/* Order Badge 06 */}
                  <circle cx="22" cy="22" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="22" y="25.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">06</text>
                  <text x="85" y="24" textAnchor="middle" fill="#2563EB" fontSize="10" fontWeight="bold">
                    {isArabic ? 'محطة فورييه FFT' : 'FFT WORKSTATION'}
                  </text>
                  <rect x="15" y="38" width="115" height="65" rx="6" fill="#1E293B" />
                  {/* Waveform to Spectrum Icon */}
                  <path d="M 25 70 Q 35 48 45 70 T 65 70" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
                  <path d="M 75 85 L 85 52 L 95 80 L 105 58 L 115 85" fill="none" stroke="#F43F5E" strokeWidth="2" />
                  <text x="72" y="122" textAnchor="middle" fill="#3B82F6" fontSize="8.5" fontWeight="bold">4000 - 400 cm⁻¹</text>
                  <text x="72" y="140" textAnchor="middle" fill="#10B981" fontSize="8">Resolution: 0.5 cm⁻¹</text>
                </g>
                <path d="M 985 500 L 1015 500" fill="none" stroke="#EC4899" strokeWidth="2" strokeDasharray="4 2" />

                {/* Luminous IR Interferogram & ATR Photon Pulses */}
                <SvgFlowParticles
                  paths={[
                    { d: 'M 170 330 L 290 330 L 420 330', color: '#ef4444', duration: '1.8', radius: 3.1, particles: 2 },
                    { d: 'M 420 330 L 420 220', color: '#f59e0b', duration: '1.4', radius: 2.6, particles: 1 },
                    { d: 'M 420 330 L 522 330', color: '#a855f7', duration: '1.4', radius: 2.6, particles: 1 },
                    { d: 'M 420 330 L 420 500 L 640 500 L 730 500 L 750 484 L 770 500 L 900 500', color: '#c084fc', duration: '2.8', radius: 3.3, particles: 4 },
                  ]}
                />
              </g>
            )}

            {/* =========================================================================
                SCHEMATIC 3: AAS FLAME & GRAPHITE FURNACE ATOMIZER
                ========================================================================= */}
            {isAas && (
              <g id="aas_schematic_group">
                {/* 1. 8-POSITION HCL LAMP TURRET */}
                <g
                  onClick={() => {
                    const c = compMap.get('aas_hcl_turret');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('aas_hcl_turret')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(60, 240)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="180"
                    height="280"
                    rx="16"
                    fill={isDarkMode ? '#0A1220' : '#FFFFFF'}
                    stroke={inspectedComponentId === 'aas_hcl_turret' ? theme.accent : hoveredComponentId === 'aas_hcl_turret' ? '#F59E0B' : '#F59E0B'}
                    strokeWidth={inspectedComponentId === 'aas_hcl_turret' || hoveredComponentId === 'aas_hcl_turret' ? '2.5' : '2'}
                    className="transition-all"
                  />
                  {/* Order Badge 01 */}
                  <circle cx="22" cy="22" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="22" y="25.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">01</text>
                  <text x="100" y="25" textAnchor="middle" fill="#D97706" fontSize="10.5" fontWeight="bold">
                    {isArabic ? 'برج لمبات HCL' : '8-HCL TURRET'}
                  </text>
                  
                  {/* Turret Wheel with Lamp Sockets */}
                  <circle cx="90" cy="120" r="55" fill={isDarkMode ? '#1E293B' : '#F1F5F9'} stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 3" />
                  <circle cx="130" cy="120" r="16" fill="#FBBF24" fillOpacity="0.4" stroke="#F59E0B" strokeWidth="2.5"  />
                  <circle cx="130" cy="120" r="14" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
                  <text x="130" y="124" textAnchor="middle" fill="#78350F" fontSize="8" fontWeight="black">Cu</text>

                  {/* D2 & Zeeman Background Correction Module (Independently clickable) */}
                  <g
                    onClick={(e) => {
                      e.stopPropagation();
                      const c = compMap.get('aas_background_correction');
                      if (c) handleComponentClick(c);
                    }}
                    onMouseEnter={(e) => {
                      e.stopPropagation();
                      setHoveredComponentId('aas_background_correction');
                    }}
                    onMouseLeave={() => setHoveredComponentId(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x="22"
                      y="196"
                      width="136"
                      height="74"
                      rx="10"
                      fill={isDarkMode ? '#0F172A' : '#F0F9FF'}
                      stroke={
                        inspectedComponentId === 'aas_background_correction'
                          ? theme.accent
                          : hoveredComponentId === 'aas_background_correction'
                          ? '#0EA5E9'
                          : '#38BDF8'
                      }
                      strokeWidth={
                        inspectedComponentId === 'aas_background_correction' ||
                        hoveredComponentId === 'aas_background_correction'
                          ? '2.2'
                          : '1.3'
                      }
                    />
                    <circle cx="90" cy="224" r="18" fill="#38BDF8" fillOpacity="0.3" stroke="#0284C7" strokeWidth="2" />
                    <text x="90" y="227" textAnchor="middle" fill="#0369A1" fontSize="8" fontWeight="bold">D2 ARC</text>
                    <text x="90" y="257" textAnchor="middle" fill="#0369A1" fontSize="8" fontWeight="bold">
                      {isArabic ? 'مصحح زيمان والخلفية' : 'Zeeman Corrector'}
                    </text>
                  </g>
                </g>

                {/* Resonant Atomic Light Beam */}
                <path d="M 205 360 L 390 360" fill="none" stroke="#FBBF24" strokeWidth="4.5" strokeDasharray="8 3"  />

                {/* 2. PNEUMATIC NEBULIZER & TITANIUM FLAME BURNER */}
                <g
                  onClick={() => {
                    const c = compMap.get('aas_flame_atomizer');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('aas_flame_atomizer')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  {/* Burner slot head */}
                  <g transform="translate(360, 260)">
                    {/* Order Badge 02 */}
                    <circle cx="-12" cy="70" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x="-12" y="73.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">02</text>

                    <rect x="0" y="80" width="105" height="24" rx="4" fill="#64748B" stroke="#334155" strokeWidth="2" />
                    <text x="52" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">
                      {isArabic ? 'موقد تيتانيوم 10cm' : 'TITANIUM 10cm SLOT'}
                    </text>
                    
                    {/* Air-Acetylene Flame Plasma Zone */}
                    <ellipse cx="50" cy="30" rx="35" ry="50" fill="url(#flameRadial)"  />
                    <path d="M 25 75 Q 50 -10 75 75 Z" fill="#FB923C" fillOpacity="0.75" />
                    <text x="50" y="4" textAnchor="middle" fill="#EF4444" fontSize="8.5" fontWeight="black">
                      {isArabic ? 'لهب 2,400 K' : '2,400 K FLAME'}
                    </text>
                    <text x="50" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">
                      {isArabic ? 'بخار ذري' : 'Atomic Vapor'}
                    </text>
                  </g>

                  {/* Nebulizer & Spray Chamber */}
                  <g transform="translate(380, 480)">
                    <rect x="-100" y="60" width="40" height="60" rx="4" fill="#0284C7" fillOpacity="0.3" stroke="#0284C7" strokeWidth="1.5" />
                    <path d="M -80 70 L -80 0 L 0 0" fill="none" stroke="#0284C7" strokeWidth="2" strokeDasharray="3 2"  />
                    <text x="-80" y="135" textAnchor="middle" fill="#0369A1" fontSize="7.5" fontWeight="bold">
                      {isArabic ? 'سحب العينة' : 'Sample Uptake'}
                    </text>

                    <rect x="-10" y="-30" width="80" height="60" rx="14" fill={isDarkMode ? '#0F172A' : '#F1F5F9'} stroke="#38BDF8" strokeWidth="2" />
                    <circle cx="20" cy="0" r="8" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
                    <text x="30" y="-38" textAnchor="middle" fill="#0284C7" fontSize="8.5" fontWeight="bold">
                      {isArabic ? 'المرذاذ والرش' : 'NEBULIZER'}
                    </text>
                    <path d="M 30 -30 L 30 -110" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeDasharray="4 3"  />
                  </g>
                </g>

                {/* Resonant light passing through flame with atomic absorption */}
                <path d="M 360 360 L 460 360" fill="none" stroke="#FBBF24" strokeWidth="4.5" />
                <path d="M 460 360 L 640 360" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 2" />

                {/* 3. GRAPHITE FURNACE ATOMIZER (ETAAS) PREVIEW */}
                <g
                  onClick={() => {
                    const c = compMap.get('aas_graphite_furnace');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('aas_graphite_furnace')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(500, 160)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="120"
                    height="75"
                    rx="10"
                    fill={isDarkMode ? '#1E1B4B' : '#FAF5FF'}
                    stroke={inspectedComponentId === 'aas_graphite_furnace' ? theme.accent : hoveredComponentId === 'aas_graphite_furnace' ? '#8B5CF6' : '#8B5CF6'}
                    strokeWidth={inspectedComponentId === 'aas_graphite_furnace' || hoveredComponentId === 'aas_graphite_furnace' ? '2.5' : '1.5'}
                    strokeDasharray="3 2"
                    className="transition-all"
                  />
                  {/* Order Badge 03 */}
                  <circle cx="16" cy="16" r="9" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="16" y="19" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="bold">03</text>
                  <circle cx="60" cy="38" r="16" fill="#4C1D95" stroke="#A78BFA" strokeWidth="2" />
                  <text x="68" y="18" textAnchor="middle" fill="#7C3AED" fontSize="8" fontWeight="bold">
                    {isArabic ? 'فرن الغرافيت' : 'FURNACE'}
                  </text>
                  <text x="60" y="42" textAnchor="middle" fill="#DDD6FE" fontSize="7.5">3,000°C</text>
                  <text x="60" y="65" textAnchor="middle" fill="#6B21A8" fontSize="7">Sub-ppb LOD</text>
                </g>

                {/* 4. CZERNY-TURNER HIGH-RESOLUTION MONOCHROMATOR */}
                <g
                  onClick={() => {
                    const c = compMap.get('aas_monochromator');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('aas_monochromator')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(640, 220)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="220"
                    height="280"
                    rx="16"
                    fill={isDarkMode ? '#0F172A' : '#F8FAFC'}
                    stroke={inspectedComponentId === 'aas_monochromator' ? theme.accent : hoveredComponentId === 'aas_monochromator' ? '#3B82F6' : '#3B82F6'}
                    strokeWidth={inspectedComponentId === 'aas_monochromator' || hoveredComponentId === 'aas_monochromator' ? '2.5' : '2'}
                    strokeDasharray={inspectedComponentId === 'aas_monochromator' ? undefined : '4 2'}
                    className="transition-all"
                  />
                  {/* Order Badge 04 */}
                  <circle cx="22" cy="22" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="22" y="25.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">04</text>
                  <text x="110" y="25" textAnchor="middle" fill="#2563EB" fontSize="10.5" fontWeight="bold">
                    {isArabic ? 'مفرق الأطوال الموجية' : 'MONOCHROMATOR'}
                  </text>

                  {/* Slit & Mirrors */}
                  <rect x="0" y="130" width="10" height="24" rx="2" fill="#475569" />
                  <path d="M 60 70 Q 70 85 60 100" fill="none" stroke="#94A3B8" strokeWidth="3" />
                  <rect x="110" y="120" width="20" height="40" rx="3" fill="#3B82F6" stroke="#93C5FD" strokeWidth="1" />
                  <text x="120" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="bold">
                    {isArabic ? 'محزوز' : 'GRATING'}
                  </text>
                  <path d="M 160 190 Q 170 205 160 220" fill="none" stroke="#94A3B8" strokeWidth="3" />
                  <rect x="210" y="130" width="10" height="24" rx="2" fill="#475569" />
                  <path d="M 10 140 L 60 85 L 120 140 L 160 205 L 210 140" fill="none" stroke="#FBBF24" strokeWidth="2.5" />
                </g>

                {/* 5. PMT DETECTOR */}
                <g
                  onClick={() => {
                    const c = compMap.get('aas_monochromator');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('aas_monochromator')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(890, 310)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="90"
                    height="90"
                    rx="14"
                    fill={isDarkMode ? '#1E1B4B' : '#EEF2FF'}
                    stroke="#EC4899"
                    strokeWidth="2"
                  />
                  {/* Order Badge 05 */}
                  <circle cx="20" cy="20" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="20" y="23.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">05</text>
                  <circle cx="45" cy="50" r="20" fill="#EC4899" fillOpacity="0.25" stroke="#EC4899" strokeWidth="2"  />
                  <text x="45" y="48" textAnchor="middle" fill="#EC4899" fontSize="10" fontWeight="black">PMT</text>
                  <text x="45" y="60" textAnchor="middle" fill="#9D174D" fontSize="7.5">
                    {isArabic ? 'مضاعف ضوئي' : 'Photomultiplier'}
                  </text>
                </g>
                <path d="M 860 360 L 890 360" fill="none" stroke="#FBBF24" strokeWidth="2.5" />

                {/* 6. WORKSTATION CALIBRATION ENGINE */}
                <g
                  onClick={() => {
                    const c = compMap.get('aas_workstation');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('aas_workstation')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(1015, 300)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="145"
                    height="130"
                    rx="16"
                    fill={isDarkMode ? '#042F2E' : '#F0FDFA'}
                    stroke={inspectedComponentId === 'aas_workstation' ? theme.accent : hoveredComponentId === 'aas_workstation' ? '#0D9488' : '#0D9488'}
                    strokeWidth={inspectedComponentId === 'aas_workstation' || hoveredComponentId === 'aas_workstation' ? '2.5' : '2'}
                    className="transition-all"
                  />
                  {/* Order Badge 06 */}
                  <circle cx="20" cy="20" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="20" y="23.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">06</text>
                  <text x="80" y="24" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="bold">
                    {isArabic ? 'محرك المعايرة والتركيز' : 'CALIBRATION ENGINE'}
                  </text>
                  <rect x="15" y="38" width="115" height="46" rx="6" fill="#134E4A" />
                  <text x="72" y="56" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="monospace" fontWeight="bold">Absorbance (A)</text>
                  <text x="72" y="72" textAnchor="middle" fill="#99F6E4" fontSize="8" fontFamily="monospace">A = k · [Cu] ppm</text>
                  <text x="72" y="105" textAnchor="middle" fill="#0D9488" fontSize="8.5" fontWeight="bold">LOD: 0.001 ppm</text>
                </g>
                <path d="M 980 355 L 1015 355" fill="none" stroke="#EC4899" strokeWidth="2" strokeDasharray="4 2" />

                {/* Luminous Resonant HCL Photon & Atomic Aerosol Pulses */}
                <SvgFlowParticles
                  paths={[
                    { d: 'M 205 360 L 640 360', color: '#fbbf24', duration: '2.3', radius: 3.2, particles: 3 },
                    { d: 'M 300 540 L 300 480 L 410 480 L 410 370', color: '#38bdf8', duration: '2.0', radius: 2.8, particles: 2 },
                    { d: 'M 650 360 L 700 305 L 760 360 L 800 425 L 850 360 L 890 360', color: '#f59e0b', duration: '2.1', radius: 2.9, particles: 2 },
                  ]}
                />
              </g>
            )}

            {/* =========================================================================
                SCHEMATIC 4: CONFOCAL RAMAN SPECTROMETER & CHEMICAL MAPPING
                ========================================================================= */}
            {isRaman && (
              <g id="raman_schematic_group">
                {/* 1. MULTI-WAVELENGTH LASER EXCITATION ENGINE */}
                <g
                  onClick={() => {
                    const c = compMap.get('raman_laser_source');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('raman_laser_source')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  <rect
                    x="50"
                    y="190"
                    width="190"
                    height="320"
                    rx="16"
                    fill={isDarkMode ? '#0A1220' : '#FFFFFF'}
                    stroke={inspectedComponentId === 'raman_laser_source' ? theme.accent : hoveredComponentId === 'raman_laser_source' ? '#22C55E' : '#22C55E'}
                    strokeWidth={inspectedComponentId === 'raman_laser_source' || hoveredComponentId === 'raman_laser_source' ? '2.5' : '1.5'}
                    className="transition-all"
                  />
                  {/* Order Badge 01 */}
                  <circle cx="72" cy="212" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="72" y="215.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">01</text>
                  <text x="145" y="215" textAnchor="middle" fill="#22C55E" fontSize="10" fontWeight="bold">
                    {isArabic ? 'المصادر الليزرية أحادية التردد' : 'SINGLE-MODE LASERS'}
                  </text>

                  {/* 532 nm Green DPSS Laser Unit */}
                  <g transform="translate(145, 275)">
                    <rect x="-70" y="-22" width="140" height="44" rx="8" fill={isDarkMode ? '#064E3B' : '#DCFCE7'} stroke="#22C55E" strokeWidth="1.5" />
                    <circle cx="-50" cy="0" r="10" fill="#22C55E"  />
                    <text x="5" y="-3" textAnchor="middle" fill="#15803D" fontSize="9.5" fontWeight="black">532 nm DPSS</text>
                    <text x="5" y="10" textAnchor="middle" fill="#166534" fontSize="7.5" fontFamily="monospace">Green Laser (High Raman)</text>
                  </g>

                  {/* 785 nm NIR Diode Laser Unit */}
                  <g transform="translate(145, 345)">
                    <rect x="-70" y="-22" width="140" height="44" rx="8" fill={isDarkMode ? '#4C0519' : '#FFE4E6'} stroke="#E11D48" strokeWidth="1.5" />
                    <circle cx="-50" cy="0" r="10" fill="#E11D48"  />
                    <text x="5" y="-3" textAnchor="middle" fill="#BE123C" fontSize="9.5" fontWeight="black">785 nm Diode NIR</text>
                    <text x="5" y="10" textAnchor="middle" fill="#9F1239" fontSize="7.5" fontFamily="monospace">Low-Fluorescence Mode</text>
                  </g>

                  {/* Clean-Up Bandpass Filter & Power Attenuator */}
                  <g transform="translate(145, 435)">
                    <rect x="-65" y="-18" width="130" height="36" rx="6" fill={isDarkMode ? '#1E293B' : '#E2E8F0'} stroke="#38BDF8" strokeWidth="1.5" />
                    <text x="0" y="-2" textAnchor="middle" fill="#0284C7" fontSize="8" fontWeight="bold">
                      {isArabic ? 'مرشح تنقية الحزمة & الموهن' : 'CLEAN-UP FILTER & ATTENUATOR'}
                    </text>
                    <text x="0" y="10" textAnchor="middle" fill="#64748B" fontSize="7" fontFamily="monospace">OD Bandpass + Power 1-100%</text>
                  </g>
                </g>

                {/* Laser Beam Heading Towards Dichroic Splitter */}
                <path d="M 215 275 L 290 275 L 290 350" fill="none" stroke="url(#laser532Grad)" strokeWidth="4"  />
                <path d="M 215 345 L 290 345" fill="none" stroke="url(#laser785Grad)" strokeWidth="3" strokeDasharray="5 3" />

                {/* 2. CONFOCAL OPTICAL HEAD & RAYLEIGH NOTCH FILTER */}
                <g
                  onClick={() => {
                    const c = compMap.get('raman_confocal_optics');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('raman_confocal_optics')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  <rect
                    x="290"
                    y="170"
                    width="230"
                    height="340"
                    rx="18"
                    fill={isDarkMode ? '#0F172A' : '#F8FAFC'}
                    stroke={inspectedComponentId === 'raman_confocal_optics' ? theme.accent : hoveredComponentId === 'raman_confocal_optics' ? '#F43F5E' : '#F43F5E'}
                    strokeWidth={inspectedComponentId === 'raman_confocal_optics' || hoveredComponentId === 'raman_confocal_optics' ? '2.5' : '1.5'}
                    strokeDasharray={inspectedComponentId === 'raman_confocal_optics' ? undefined : '4 2'}
                    className="transition-all"
                  />
                  {/* Order Badge 02 */}
                  <circle cx="312" cy="192" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="312" y="195.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">02</text>
                  <text x="410" y="195" textAnchor="middle" fill="#F43F5E" fontSize="10.5" fontWeight="black">
                    {isArabic ? 'البصريات التباؤرية وحجب ريليه' : 'CONFOCAL OPTICS & NOTCH'}
                  </text>

                  {/* 45° Dichroic Beam Splitter */}
                  <g transform="translate(370, 310)">
                    <line x1="-25" y1="-25" x2="25" y2="25" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
                    <text x="-30" y="-15" textAnchor="end" fill="#0284C7" fontSize="8" fontWeight="bold">
                      {isArabic ? 'مقسم ثنائي اللون 45°' : 'Dichroic Splitter'}
                    </text>
                    <text x="-30" y="-3" textAnchor="end" fill="#64748B" fontSize="7">Reflects Laser, Transmits Stokes</text>
                  </g>

                  {/* Downward Excitation Beam to Stage */}
                  <path d="M 370 310 L 370 510" fill="none" stroke="url(#laser532Grad)" strokeWidth="4.5" />

                  {/* Upward Stokes Raman Scattered Beam */}
                  <path d="M 374 510 L 374 310 L 440 310" fill="none" stroke="url(#stokesRamanGrad)" strokeWidth="4" strokeDasharray="6 3" />

                  {/* Ultra-Steep Edge/Notch Rayleigh Filter (OD > 8) */}
                  <g transform="translate(435, 310)">
                    <rect x="-8" y="-30" width="16" height="60" rx="3" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x="0" y="44" textAnchor="middle" fill="#DC2626" fontSize="7.5" fontWeight="bold">
                      {isArabic ? 'مرشح ريليه OD>8' : 'NOTCH OD>8'}
                    </text>
                    <text x="0" y="55" textAnchor="middle" fill="#64748B" fontSize="6.5">Rayleigh Rejection</text>
                  </g>

                  {/* Confocal Spatial Pinhole Aperture */}
                  <g transform="translate(485, 310)">
                    <line x1="0" y1="-30" x2="0" y2="-6" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
                    <line x1="0" y1="6" x2="0" y2="30" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
                    <circle cx="0" cy="0" r="4" fill="#F43F5E"  />
                    <text x="0" y="-36" textAnchor="middle" fill="#475569" fontSize="7.5" fontWeight="bold">
                      {isArabic ? 'ثقب تباؤري 50µm' : 'Pinhole 50µm'}
                    </text>
                  </g>
                </g>

                {/* 3. CONFOCAL OBJECTIVE & MOTORIZED XYZ MAPPING STAGE */}
                <g
                  onClick={() => {
                    const c = compMap.get('raman_sampling_stage');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('raman_sampling_stage')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  className="cursor-pointer group"
                >
                  <rect
                    x="270"
                    y="530"
                    width="265"
                    height="160"
                    rx="16"
                    fill={isDarkMode ? '#0B132B' : '#F1F5F9'}
                    stroke={inspectedComponentId === 'raman_sampling_stage' ? theme.accent : hoveredComponentId === 'raman_sampling_stage' ? '#3B82F6' : isDarkMode ? '#1E293B' : '#CBD5E1'}
                    strokeWidth={inspectedComponentId === 'raman_sampling_stage' || hoveredComponentId === 'raman_sampling_stage' ? '2.5' : '1.5'}
                    className="transition-all"
                  />
                  {/* Order Badge 03 */}
                  <circle cx="292" cy="552" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="292" y="555.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">03</text>
                  <text x="410" y="555" textAnchor="middle" fill="#3B82F6" fontSize="10.5" fontWeight="bold">
                    {isArabic ? 'منصة العينات المجهرية والمسح XYZ' : 'XYZ CONFOCAL MAPPING STAGE'}
                  </text>

                  {/* Confocal Objective Lens (100x NA 0.90) */}
                  <g transform="translate(400, 595)">
                    <path d="M -22 -20 L 22 -20 L 12 12 L -12 12 Z" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
                    <rect x="-8" y="12" width="16" height="5" fill="#38BDF8" />
                    <text x="35" y="-3" fill="#64748B" fontSize="8" fontWeight="bold">100x NA 0.90</text>
                    <text x="35" y="8" fill="#94A3B8" fontSize="7">Confocal Objective</text>
                  </g>

                  {/* Sample Plate & Intact Tablet / SERS Substrate */}
                  <g transform="translate(400, 645)">
                    <rect x="-80" y="-8" width="160" height="16" rx="4" fill={isDarkMode ? '#1E293B' : '#CBD5E1'} stroke="#64748B" strokeWidth="1" />
                    {/* Intact Solid Tablet */}
                    <rect x="-24" y="-18" width="48" height="12" rx="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
                    <circle cx="0" cy="-12" r="4" fill="#22C55E"  />
                    <text x="0" y="20" textAnchor="middle" fill="#3B82F6" fontSize="8" fontWeight="bold">
                      {isArabic ? 'قرص دوائي سليم / شريحة SERS' : 'Intact Tablet / SERS Substrate'}
                    </text>
                  </g>
                </g>

                {/* Stokes scattered beam into Spectrograph */}
                <path d="M 520 310 L 560 310" fill="none" stroke="url(#stokesRamanGrad)" strokeWidth="4" strokeDasharray="6 3" />

                {/* 4. CZERNY-TURNER DISPERSIVE SPECTROGRAPH */}
                <g
                  onClick={() => {
                    const c = compMap.get('raman_spectrograph');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('raman_spectrograph')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(560, 200)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="280"
                    height="310"
                    rx="18"
                    fill={isDarkMode ? '#0F172A' : '#F8FAFC'}
                    stroke={inspectedComponentId === 'raman_spectrograph' ? theme.accent : hoveredComponentId === 'raman_spectrograph' ? '#8B5CF6' : '#8B5CF6'}
                    strokeWidth={inspectedComponentId === 'raman_spectrograph' || hoveredComponentId === 'raman_spectrograph' ? '2.5' : '1.5'}
                    strokeDasharray={inspectedComponentId === 'raman_spectrograph' ? undefined : '4 2'}
                    className="transition-all"
                  />
                  {/* Order Badge 04 */}
                  <circle cx="22" cy="22" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="22" y="25.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">04</text>
                  <text x="145" y="25" textAnchor="middle" fill="#8B5CF6" fontSize="11" fontWeight="black">
                    {isArabic ? 'مرسام الطيف ومحزوزات الحيود' : 'CZERNY-TURNER SPECTROGRAPH'}
                  </text>

                  {/* Entrance Slit S1 */}
                  <rect x="0" y="100" width="8" height="24" rx="2" fill="#475569" />
                  <text x="12" y="95" fill="#64748B" fontSize="7.5">Slit 25µm</text>

                  {/* Collimating Mirror M1 */}
                  <path d="M 70 50 Q 82 70 70 90" fill="none" stroke="#94A3B8" strokeWidth="4" />
                  <text x="75" y="42" fill="#94A3B8" fontSize="8">M1 Collimator</text>

                  {/* Motorized Holographic Grating Turret */}
                  <g transform="translate(145, 140) rotate(-12)">
                    <rect x="-18" y="-32" width="36" height="64" rx="4" fill="url(#rainbowGradient)" stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x="0" y="4" textAnchor="middle" fill="#0F172A" fontSize="8.5" fontWeight="black">
                      {isArabic ? '1800 L/mm' : '1800 L/mm'}
                    </text>
                  </g>
                  <text x="145" y="195" textAnchor="middle" fill="#8B5CF6" fontSize="7.5" fontWeight="bold">
                    {isArabic ? 'محزوز هولوغرافي عالي الدقة' : 'Holographic Grating Turret'}
                  </text>

                  {/* Camera Focusing Mirror M2 */}
                  <path d="M 210 210 Q 222 230 210 250" fill="none" stroke="#94A3B8" strokeWidth="4" />
                  <text x="215" y="265" fill="#94A3B8" fontSize="8">M2 Camera</text>

                  {/* Dispersed Spectral Rays Inside Spectrograph */}
                  <path d="M 8 112 L 72 70 L 145 140" fill="none" stroke="url(#stokesRamanGrad)" strokeWidth="3" />
                  <path d="M 145 140 L 210 230" fill="none" stroke="url(#rainbowGradient)" strokeWidth="4" strokeDasharray="5 2" />
                  <path d="M 210 230 L 280 180" fill="none" stroke="#22C55E" strokeWidth="2.5" />
                  <path d="M 210 230 L 280 200" fill="none" stroke="#FBBF24" strokeWidth="2.5" />
                  <path d="M 210 230 L 280 220" fill="none" stroke="#EF4444" strokeWidth="2.5" />
                </g>

                {/* 5. TE-COOLED DEEP-DEPLETION CCD DETECTOR (-70°C) */}
                <g
                  onClick={() => {
                    const c = compMap.get('raman_detector');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('raman_detector')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(875, 275)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="125"
                    height="160"
                    rx="16"
                    fill={isDarkMode ? '#1E1B4B' : '#EEF2FF'}
                    stroke={inspectedComponentId === 'raman_detector' ? theme.accent : hoveredComponentId === 'raman_detector' ? '#EC4899' : '#EC4899'}
                    strokeWidth={inspectedComponentId === 'raman_detector' || hoveredComponentId === 'raman_detector' ? '2.5' : '1.5'}
                    className="transition-all"
                  />
                  {/* Order Badge 05 */}
                  <circle cx="20" cy="20" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="20" y="23.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">05</text>
                  <text x="68" y="24" textAnchor="middle" fill="#EC4899" fontSize="9.5" fontWeight="black">
                    {isArabic ? 'كاشف CCD' : 'CCD ARRAY'}
                  </text>

                  {/* Sensor Silicon Pixel Grid */}
                  <rect x="20" y="42" width="85" height="42" rx="4" fill="#0284C7" stroke="#38BDF8" strokeWidth="1.5" />
                  <line x1="20" y1="56" x2="105" y2="56" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="2 2" />
                  <line x1="20" y1="70" x2="105" y2="70" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="2 2" />
                  <text x="62" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">1024 × 256 Pixels</text>

                  {/* Peltier Cooler Status */}
                  <g transform="translate(62, 115)">
                    <rect x="-48" y="-14" width="96" height="28" rx="6" fill="#0284C7" fillOpacity="0.2" stroke="#0284C7" strokeWidth="1" />
                    <text x="0" y="-1" textAnchor="middle" fill="#0284C7" fontSize="9" fontWeight="black">-70.0 °C</text>
                    <text x="0" y="10" textAnchor="middle" fill="#64748B" fontSize="6.5">Peltier Locked</text>
                  </g>
                </g>

                {/* Signal from CCD to Chemometrics Workstation */}
                <path d="M 1000 355 L 1030 355" fill="none" stroke="#EC4899" strokeWidth="2.5" strokeDasharray="4 2" />

                {/* Luminous Raman Laser Excitation & Stokes Scattered Photons */}
                <SvgFlowParticles
                  paths={[
                    { d: 'M 215 275 L 290 275 L 370 310 L 370 510', color: '#22c55e', duration: '2.2', radius: 3.1, particles: 3 },
                    { d: 'M 374 510 L 374 310 L 568 310', color: '#fb923c', duration: '2.1', radius: 3.0, particles: 2 },
                    { d: 'M 568 312 L 632 270 L 705 340 L 770 430 L 840 380', color: '#a855f7', duration: '2.2', radius: 3.0, particles: 3 },
                  ]}
                />

                {/* 6. CHEMOMETRICS ENGINE & SPECTRAL FINGERPRINT LIBRARY */}
                <g
                  onClick={() => {
                    const c = compMap.get('raman_workstation');
                    if (c) handleComponentClick(c);
                  }}
                  onMouseEnter={() => setHoveredComponentId('raman_workstation')}
                  onMouseLeave={() => setHoveredComponentId(null)}
                  transform="translate(1030, 240)"
                  className="cursor-pointer group"
                >
                  <rect
                    x="0"
                    y="0"
                    width="190"
                    height="230"
                    rx="18"
                    fill={isDarkMode ? '#042F2E' : '#F0FDFA'}
                    stroke={inspectedComponentId === 'raman_workstation' ? theme.accent : hoveredComponentId === 'raman_workstation' ? '#0D9488' : '#0D9488'}
                    strokeWidth={inspectedComponentId === 'raman_workstation' || hoveredComponentId === 'raman_workstation' ? '2.5' : '2'}
                    className="transition-all"
                  />
                  {/* Order Badge 06 */}
                  <circle cx="22" cy="22" r="10" fill={theme.primary} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="22" y="25.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">06</text>
                  <text x="105" y="24" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="black">
                    {isArabic ? 'المطابقة الطيفية والكيمومترية' : 'CHEMOMETRICS & USP <858>'}
                  </text>

                  {/* Spectral Screen with Raman Fingerprint Peaks */}
                  <rect x="15" y="42" width="160" height="95" rx="8" fill="#134E4A" stroke="#2DD4BF" strokeWidth="1" />
                  {/* Grid Lines */}
                  <line x1="15" y1="75" x2="175" y2="75" stroke="#115E59" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="15" y1="105" x2="175" y2="105" stroke="#115E59" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="70" y1="42" x2="70" y2="137" stroke="#115E59" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="130" y1="42" x2="130" y2="137" stroke="#115E59" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Real Raman Fingerprint Peaks Spectrum Path (Polystyrene 1001.4 cm-1 and CH Region) */}
                  <path
                    d="M 25 125 L 45 124 L 55 120 L 60 70 L 65 122 L 80 123 L 90 95 L 95 123 L 110 124 L 125 125 L 140 100 L 145 65 L 150 110 L 155 80 L 160 124 L 170 125"
                    fill="none"
                    stroke="#5EEAD4"
                    strokeWidth="2.5"
                  />
                  <text x="60" y="62" textAnchor="middle" fill="#FEF08A" fontSize="7.5" fontWeight="bold">1001 cm⁻¹</text>
                  <text x="145" y="56" textAnchor="middle" fill="#5EEAD4" fontSize="7.5" fontWeight="bold">C-H 2900</text>
                  <text x="95" y="132" textAnchor="middle" fill="#99F6E4" fontSize="7" fontFamily="monospace">Raman Shift (cm⁻¹)</text>

                  {/* USP <858> Compliance & HQI Matching Status */}
                  <g transform="translate(95, 175)">
                    <rect x="-80" y="-20" width="160" height="40" rx="8" fill={isDarkMode ? '#064E3B' : '#DCFCE7'} stroke="#10B981" strokeWidth="1.5" />
                    <text x="0" y="-4" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="black">
                      HQI: 99.8% (PASS ✓)
                    </text>
                    <text x="0" y="10" textAnchor="middle" fill="#065F46" fontSize="7.5" fontWeight="bold">
                      {isArabic ? 'مطابقة USP <858> / EP 2.2.48' : 'USP <858> / EP 2.2.48 Certified'}
                    </text>
                  </g>
                </g>
              </g>
            )}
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

      {/* 3. TECHNICAL INSPECTOR CARD & DRAWER */}
      {inspectedComponent && (
        <div
          className="absolute bottom-5 left-5 right-5 sm:left-auto sm:right-5 sm:w-[420px] z-40 bg-white/95 dark:bg-[#070D17]/95 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-4 sm:p-5 shadow-2xl animate-in slide-in-from-bottom duration-200 space-y-3"
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          {/* Header with live operational status */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: getLiveStatus(inspectedComponent.id).color }}></span>
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: getLiveStatus(inspectedComponent.id).color }}></span>
              </span>
              <span
                className="text-[10px] font-mono uppercase font-black tracking-wider"
                style={{ color: getLiveStatus(inspectedComponent.id).color }}
              >
                {isArabic ? getLiveStatus(inspectedComponent.id).textAr : getLiveStatus(inspectedComponent.id).textEn}
              </span>
            </div>
            <button
              onClick={() => setInspectedComponentId(null)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition"
              title={isArabic ? 'إغلاق' : 'Close'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Module Title & Role */}
          <div>
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
              {isArabic ? inspectedComponent.nameAr : inspectedComponent.nameEn}
            </h3>
            <p className="text-xs font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">
              {isArabic ? inspectedComponent.subtitleAr : inspectedComponent.subtitleEn}
            </p>
          </div>

          {/* Scientific Function Description */}
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-h-28 overflow-y-auto scrollbar-none">
            {isArabic ? inspectedComponent.descriptionAr : inspectedComponent.descriptionEn}
          </p>

          {/* Technical Specs Tags or Core Technical Sections */}
          {inspectedComponent.technicalSpecs ? (
            <div className="bg-slate-100 dark:bg-white/5 p-2.5 rounded-xl border border-slate-200 dark:border-white/10 grid grid-cols-2 gap-2 text-[10px] font-mono">
              {Object.entries(inspectedComponent.technicalSpecs).slice(0, 4).map(([key, val]) => (
                <div key={key} className="flex flex-col">
                  <span className="text-slate-500 uppercase">{key}</span>
                  <span className="text-slate-900 dark:text-white font-bold">{String(val)}</span>
                </div>
              ))}
            </div>
          ) : (
            inspectedComponent.informationSections && inspectedComponent.informationSections.length > 0 && (
              <div className="bg-slate-100 dark:bg-white/5 p-2.5 rounded-xl border border-slate-200 dark:border-white/10 space-y-1.5 text-[10.5px]">
                {inspectedComponent.informationSections.slice(0, 2).map((sec) => (
                  <div key={sec.id} className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{isArabic ? sec.titleAr : sec.titleEn}: </span>
                      <span className="text-slate-600 dark:text-slate-400">{isArabic ? sec.briefAr : sec.briefEn}</span>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* Action Trigger into Level 3 (3D Mechanism View) */}
          <div className="pt-2 border-t border-slate-200 dark:border-white/10 flex items-center gap-2">
            <button
              onClick={() => onSelectComponent(inspectedComponent)}
              className="flex-1 py-2.5 rounded-xl text-white font-black text-xs uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5 shadow-md hover:scale-[1.02]"
              style={{ backgroundColor: theme.primary }}
            >
              <Zap className="w-3.5 h-3.5 text-white" />
              <span>{isArabic ? 'معاينة الآلية ثلاثية الأبعاد ↗' : 'Inspect 3D Mechanism ↗'}</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. ALL TYPES OF RAMAN INSTRUMENTS MODAL (7 MODALITIES) */}
      {showRamanTypesModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
          dir={isArabic ? 'rtl' : 'ltr'}
          onClick={() => setShowRamanTypesModal(false)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#080E1C] border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500">
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-md border border-rose-500/20">
                      {isArabic ? 'دليل الأجهزة الشامل (7 أنواع)' : '7 RAMAN MODALITIES'}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">USP &lt;858&gt; / EP 2.2.48</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-0.5">
                    {isArabic
                      ? 'جميع أنواع أجهزة مطيافية رامان في الرقابة الدوائية'
                      : 'All Types of Raman Spectrometers in Pharmaceutical QC'}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setShowRamanTypesModal(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
                title={isArabic ? 'إغلاق' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Tabs & Detail View */}
            <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
              {/* Type Selection Tabs (Left on LTR, Right on RTL) */}
              <div className="w-full md:w-80 border-b md:border-b-0 md:border-inline-end border-slate-200 dark:border-white/10 p-3 sm:p-4 overflow-y-auto space-y-2 bg-slate-50/50 dark:bg-white/[0.01]">
                {(instrument.typesOverviewAr || []).map((tAr, idx) => {
                  const tEn = instrument.typesOverviewEn?.[idx];
                  const isSelected = selectedRamanTypeIndex === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedRamanTypeIndex(idx)}
                      className={`w-full text-start p-3 rounded-2xl transition cursor-pointer border flex flex-col gap-1.5 ${
                        isSelected
                          ? 'bg-rose-500 text-white border-rose-600 shadow-lg shadow-rose-500/20'
                          : 'bg-white dark:bg-white/[0.03] hover:bg-slate-100 dark:hover:bg-white/[0.06] text-slate-800 dark:text-slate-200 border-slate-200 dark:border-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-[9.5px] font-mono font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                          }`}
                        >
                          {isArabic ? tAr.badge : tEn?.badge || tAr.badge}
                        </span>
                        <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                          0{idx + 1}
                        </span>
                      </div>
                      <span className={`text-xs sm:text-sm font-bold leading-snug ${isSelected ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                        {isArabic ? tAr.typeName : tEn?.typeName || tAr.typeName}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Raman Type Deep-Dive Details */}
              <div className="flex-1 p-5 sm:p-7 overflow-y-auto space-y-5">
                {(() => {
                  const activeAr = (instrument.typesOverviewAr || [])[selectedRamanTypeIndex];
                  const activeEn = (instrument.typesOverviewEn || [])[selectedRamanTypeIndex];
                  if (!activeAr) return null;

                  return (
                    <>
                      {/* Active Header */}
                      <div className="border-b border-slate-200 dark:border-white/10 pb-4">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-rose-500/10 text-rose-500 border border-rose-500/20">
                            {isArabic ? activeAr.badge : activeEn?.badge}
                          </span>
                          <span className="text-xs font-mono text-slate-400">
                            {isArabic ? `النمط التحليلي 0${selectedRamanTypeIndex + 1}` : `Analytical Modality 0${selectedRamanTypeIndex + 1}`}
                          </span>
                        </div>
                        <h4 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                          {isArabic ? activeAr.typeName : activeEn?.typeName}
                        </h4>
                      </div>

                      {/* Scientific Principle Card */}
                      <div className="bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-2xl p-4 sm:p-5 space-y-2">
                        <div className="flex items-center gap-2 text-rose-500">
                          <Sparkles className="w-4 h-4" />
                          <h5 className="text-xs font-mono font-bold uppercase tracking-wider">
                            {isArabic ? 'المبدأ الفيزيائي والبصري' : 'PHYSICAL & OPTICAL PRINCIPLE'}
                          </h5>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                          {isArabic ? activeAr.principle : activeEn?.principle}
                        </p>
                      </div>

                      {/* Major QC / QA Applications Card */}
                      <div className="bg-gradient-to-br from-rose-500/5 to-cyan-500/5 border border-rose-500/20 rounded-2xl p-4 sm:p-5 space-y-2">
                        <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
                          <CheckCircle2 className="w-4 h-4" />
                          <h5 className="text-xs font-mono font-bold uppercase tracking-wider">
                            {isArabic ? 'تطبيقات الرقابة الدوائية والصيدلانية' : 'PHARMACEUTICAL QC / QA APPLICATIONS'}
                          </h5>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                          {isArabic ? activeAr.mainUseCases : activeEn?.mainUseCases}
                        </p>
                      </div>

                      {/* Key Compliance & Pharmacopeia Strip */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                        <div className="bg-slate-100 dark:bg-white/5 p-3 rounded-xl border border-slate-200 dark:border-white/10 text-center">
                          <span className="text-[9px] font-mono uppercase text-slate-500 block mb-0.5">
                            {isArabic ? 'المعيار الدستوري' : 'PHARMACOPEIA'}
                          </span>
                          <span className="text-xs font-bold font-mono text-slate-900 dark:text-white">
                            USP &lt;858&gt; / EP 2.2.48
                          </span>
                        </div>
                        <div className="bg-slate-100 dark:bg-white/5 p-3 rounded-xl border border-slate-200 dark:border-white/10 text-center">
                          <span className="text-[9px] font-mono uppercase text-slate-500 block mb-0.5">
                            {isArabic ? 'تحضير العينة' : 'SAMPLE PREP'}
                          </span>
                          <span className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400">
                            {isArabic ? 'صفر تحضير (مباشر)' : 'Zero Preparation'}
                          </span>
                        </div>
                        <div className="bg-slate-100 dark:bg-white/5 p-3 rounded-xl border border-slate-200 dark:border-white/10 text-center col-span-2 sm:col-span-1">
                          <span className="text-[9px] font-mono uppercase text-slate-500 block mb-0.5">
                            {isArabic ? 'سلامة العينة' : 'SAMPLE INTEGRITY'}
                          </span>
                          <span className="text-xs font-bold font-mono text-cyan-600 dark:text-cyan-400">
                            {isArabic ? 'غير إتلافي 100%' : '100% Non-Destructive'}
                          </span>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-500">
                {isArabic
                  ? 'تمت إضافة جميع الأنواع الـ 7 لدعم أحدث ممارسات التصنيع الدوائي الجيد (cGMP).'
                  : 'All 7 Raman modalities included for current Good Manufacturing Practices (cGMP).'}
              </span>
              <button
                onClick={() => setShowRamanTypesModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 text-xs font-bold transition cursor-pointer"
              >
                {isArabic ? 'إغلاق والعودة للمخطط' : 'Close and Return to Map'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
