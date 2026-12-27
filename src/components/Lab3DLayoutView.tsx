import React, { useEffect, useRef, useState, useMemo, useCallback, Suspense, lazy } from 'react';
import {
  Building2,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Scale,
  Sparkles,
  Info,
  ShieldCheck,
  FlaskConical,
  Activity,
  Layers,
  Thermometer,
  Wind,
  Droplets,
  X,
  Maximize2,
  Compass,
  Play,
} from 'lucide-react';
import { Laboratory, LaboratoryRoom } from '../types/laboratoryModels';
import { BackToTopButton } from './BackToTopButton';
import { Instrument } from '../types/models';
import { isPlayableInLabCraft } from '../config/labcraftLink';
import { AnimatedNumericString, NumberTicker, SpotlightCard } from './MotionPrimitives';
import { useHorizontalSmoothScroll } from '../hooks/useMotionPrimitives';
import { AdaptiveSidebarSheet } from './AdaptiveSidebarSheet';
import { useResponsiveViewport } from '../hooks/useResponsiveViewport';
import { Modal3DSkeleton, PanelSkeleton } from './SuspenseFallback';
import type { IndustryType } from './IndustryComparisonCompass';
import {
  GENETICS_SUBCATEGORY_NAME_AR,
  GENETICS_SUBCATEGORY_NAME_EN,
  getAutoExpandedGeneticsInstruments,
} from '../utils/taxonomyHelpers';
import {
  getAdaptedRoomInfo,
  INDUSTRY_OPTIONS,
  IndustryFilterId,
} from '../utils/industryRoomAdaptation';

const Laboratory3DViewer = lazy(() =>
  import('./Laboratory3DViewer').then((m) => ({ default: m.Laboratory3DViewer }))
);
const IndustryComparisonCompass = lazy(() =>
  import('./IndustryComparisonCompass').then((m) => ({ default: m.IndustryComparisonCompass }))
);

interface Lab3DLayoutViewProps {
  laboratory: Laboratory;
  allInstruments: Instrument[];
  selectedRoom: LaboratoryRoom | null;
  onSelectRoom: (room: LaboratoryRoom) => void;
  onEnterRoom: (room: LaboratoryRoom) => void;
  language: 'ar' | 'en';
  isDarkMode: boolean;
  onSelectInstrument?: (instrumentId: string) => void;
  onEnterInstrumentPage?: (instrumentId: string) => void;
  currentInstrumentId?: string;
  selectedTechniqueId?: string | null;
  onOpenSpecs?: () => void;
  is3DModalOpen?: boolean;
  onToggle3DModal?: (open: boolean) => void;
  initial3DRoomId?: string | null;
  on3DRoomChange?: (room: LaboratoryRoom | null) => void;
  onEnterInstrumentFrom3D?: (instrumentId: string, roomId?: string) => void;
  showIndustryComparison?: boolean;
  onToggleIndustryComparison?: (open: boolean) => void;
  selectedIndustry?: IndustryFilterId;
  onChangeIndustry?: (industry: IndustryFilterId) => void;
}

export const Lab3DLayoutView: React.FC<Lab3DLayoutViewProps> = React.memo(({
  laboratory,
  allInstruments,
  selectedRoom,
  onSelectRoom,
  onEnterRoom,
  language,
  isDarkMode,
  onSelectInstrument,
  onEnterInstrumentPage,
  currentInstrumentId,
  selectedTechniqueId,
  onOpenSpecs,
  is3DModalOpen: controlled3DModalOpen,
  onToggle3DModal,
  initial3DRoomId = null,
  on3DRoomChange,
  onEnterInstrumentFrom3D,
  showIndustryComparison: controlledIndustryComparison,
  onToggleIndustryComparison,
  selectedIndustry: controlledIndustry,
  onChangeIndustry,
}) => {
  const isAr = language === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const { isMobile } = useResponsiveViewport();
  const [internalIndustry, setInternalIndustry] = useState<IndustryFilterId>('all');
  const selectedIndustry = controlledIndustry ?? internalIndustry;
  const handleSelectIndustry = (next: IndustryFilterId) => {
    if (onChangeIndustry) {
      onChangeIndustry(next);
    } else {
      setInternalIndustry(next);
    }
    if (next === 'pharma' || next === 'food' || next === 'environmental') {
      setActiveIndustry(next);
    } else if (next === 'petrochemical') {
      setActiveIndustry('petro');
    }
  };

  // On-Demand 3D Lab Modal State (Supports controlled & internal fallback)
  const [internal3DModalOpen, setInternal3DModalOpen] = useState<boolean>(false);
  const is3DModalOpen = controlled3DModalOpen !== undefined ? controlled3DModalOpen : internal3DModalOpen;
  const setIs3DModalOpen = (open: boolean) => {
    if (onToggle3DModal) {
      onToggle3DModal(open);
    } else {
      setInternal3DModalOpen(open);
    }
  };

  const [selected3DRoom, setSelected3DRoom] = useState<LaboratoryRoom | null>(() =>
    initial3DRoomId ? laboratory.rooms.find((r) => r.id === initial3DRoomId) || null : null
  );
  const [desktopSidebarCollapsed, setDesktopSidebarCollapsed] = useState<boolean>(false);
  const [externalRoomRequest, setExternalRoomRequest] = useState<{ roomId: string | null; nonce: number } | null>(null);

  useEffect(() => {
    if (!is3DModalOpen) {
      setSelected3DRoom(null);
      return;
    }
    if (initial3DRoomId) {
      const target = laboratory.rooms.find((r) => r.id === initial3DRoomId) || null;
      if (target) {
        setSelected3DRoom(target);
      }
    }
  }, [initial3DRoomId, is3DModalOpen, laboratory.rooms]);

  // Industry Comparison Expandable State (Supports controlled & internal fallback)
  const [internalIndustryComparison, setInternalIndustryComparison] = useState<boolean>(false);
  const showIndustryComparison = controlledIndustryComparison !== undefined ? controlledIndustryComparison : internalIndustryComparison;
  const setShowIndustryComparison = (val: boolean | ((prev: boolean) => boolean)) => {
    const nextVal = typeof val === 'function' ? val(showIndustryComparison) : val;
    if (onToggleIndustryComparison) {
      onToggleIndustryComparison(nextVal);
    } else {
      setInternalIndustryComparison(nextVal);
    }
  };
  const [activeIndustry, setActiveIndustry] = useState<IndustryType>('pharma');

  // Room Filter Category
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const filterStripRef = useRef<HTMLDivElement>(null);
  useHorizontalSmoothScroll(filterStripRef);

  const handleSelectIndustryTab = useCallback(
    (type: IndustryType, filterId: IndustryFilterId) => {
      setActiveIndustry(type);
      handleSelectIndustry(filterId);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onChangeIndustry]
  );

  useEffect(() => {
    setSelectedCategory('all');
  }, [laboratory.id]);

  // Dynamic Filter Categories Definition per Laboratory Sector
  const filterCategories = useMemo(
    () =>
    laboratory.id === 'physical_lab'
      ? [
          { id: 'all', labelAr: `الكل (${laboratory.rooms.length})`, labelEn: `All (${laboratory.rooms.length})` },
          {
            id: 'phys_receiving',
            labelAr: 'الاستلام والميزان',
            labelEn: 'Receiving & Balance',
            matchIds: ['room_physical_receiving'],
          },
          {
            id: 'phys_solid',
            labelAr:
              selectedIndustry === 'petrochemical'
                ? 'نطاقات دوائية (غير مفعّلة للنفط)'
                : selectedIndustry === 'food'
                ? 'النشاط المائي aw وتجانس الوزن'
                : selectedIndustry === 'environmental' || selectedIndustry === 'clinical'
                ? 'نطاقات دوائية (غير مفعّلة)'
                : 'المضغوطات والانحلال',
            labelEn:
              selectedIndustry === 'petrochemical'
                ? 'Pharma Bays (Inactive)'
                : selectedIndustry === 'food'
                ? 'Water Activity & Net Weight'
                : selectedIndustry === 'environmental' || selectedIndustry === 'clinical'
                ? 'Pharma Bays (Inactive)'
                : 'Tablets & Dissolution',
            matchIds: ['room_mechanical_tablets', 'room_dissolution_testing'],
          },
          {
            id: 'phys_rheo',
            labelAr:
              selectedIndustry === 'petrochemical'
                ? 'اللزوجة وكثافة API'
                : selectedIndustry === 'food'
                ? '°Brix ولزوجة الزيوت'
                : 'الريولوجيا والبصريات',
            labelEn:
              selectedIndustry === 'petrochemical'
                ? 'Fuel Viscosity & API'
                : selectedIndustry === 'food'
                ? 'Brix & Oil Viscosity'
                : 'Rheology & Optics',
            matchIds: ['room_rheology_thermal'],
          },
          {
            id: 'phys_particles',
            labelAr:
              selectedIndustry === 'petrochemical'
                ? 'الحفازات وتغليف الزيوت'
                : selectedIndustry === 'food'
                ? 'نعومة الدقيق وتغليف MAP'
                : 'المساحيق والتغليف',
            labelEn:
              selectedIndustry === 'petrochemical'
                ? 'Catalysts & Lube Seals'
                : selectedIndustry === 'food'
                ? 'Flour PSD & Food MAP'
                : 'Powders & Packaging',
            matchIds: ['room_particle_characterization', 'room_packaging_leak'],
          },
        ]
      : laboratory.id === 'medical_lab'
      ? [
          { id: 'all', labelAr: `الكل (${laboratory.rooms.length})`, labelEn: `All (${laboratory.rooms.length})` },
          {
            id: 'med_triage',
            labelAr: '1. الفرز والـ LIS',
            labelEn: '1. Triage & LIS',
            matchIds: ['room_medical_triage_lis'],
          },
          {
            id: 'med_or_icu',
            labelAr: '2. العمليات والعناية المشددة',
            labelEn: '2. OR & ICU / ABG',
            matchIds: ['room_operating_theater', 'room_blood_gas_poc'],
          },
          {
            id: 'med_heme',
            labelAr: '3. أمراض الدم والتخثر',
            labelEn: '3. Hematology & Coag',
            matchIds: ['room_hematology_coag'],
          },
          {
            id: 'med_chem',
            labelAr: '4. المخبر الهرموني والكيمياء CLIA',
            labelEn: '4. Hormone & CLIA',
            matchIds: ['room_chemistry_immuno'],
          },
          {
            id: 'med_genetics',
            labelAr: `5. ${GENETICS_SUBCATEGORY_NAME_AR}`,
            labelEn: `5. ${GENETICS_SUBCATEGORY_NAME_EN}`,
            matchIds: ['room_molecular_pcr'],
          },
        ]
      : laboratory.id === 'microbiology_lab'
      ? [
          { id: 'all', labelAr: `الكل (${laboratory.rooms.length})`, labelEn: `All (${laboratory.rooms.length})` },
          {
            id: 'mb_prep_steril',
            labelAr: 'الاستلام، الأوساط والتعقيم',
            labelEn: 'Receiving, Media & Autoclave',
            matchIds: ['room_mb_sample_receiving', 'room_mb_documentation', 'room_mb_media_prep', 'room_mb_sterilization'],
          },
          {
            id: 'mb_incub_wash',
            labelAr: 'الحاضنات والغسيل',
            labelEn: 'Incubation & Washing',
            matchIds: ['room_mb_incubation', 'room_mb_washing'],
          },
          {
            id: 'mb_clean_qc',
            labelAr: 'الصب، المياه و MLT (+15 Pa)',
            labelEn: 'Pouring, Water/LAL & MLT',
            matchIds: ['room_mb_media_pouring', 'room_mb_water_testing', 'room_mb_mlt_testing'],
          },
          {
            id: 'mb_sterility_cascade',
            labelAr: 'تدرج العقامة (Black→Grey→White)',
            labelEn: 'Sterility Cascade (+15→+45 Pa)',
            matchIds: ['room_mb_black_zone', 'room_mb_grey_zone', 'room_mb_white_zone'],
          },
        ]
      : [
          { id: 'all', labelAr: `الكل (${laboratory.rooms.length})`, labelEn: `All (${laboratory.rooms.length})` },
          {
            id: 'receiving_docs',
            labelAr: 'الاستلام والتوثيق',
            labelEn: 'Receiving & Docs',
            matchIds: ['room_sample_receiving', 'room_documentation_standards'],
          },
          {
            id: 'instrumental',
            labelAr: 'الكروماتوغرافيا والمطيافية',
            labelEn: 'Chromatography & Spec',
            matchIds: ['room_instrumental_analysis', 'room_spectroscopy_suite'],
          },
          {
            id: 'prep',
            labelAr: 'الكيمياء الرطبة والهضم',
            labelEn: 'Wet Prep & Ashing',
            matchIds: ['room_sample_prep', 'room_elemental_ashing'],
          },
          {
            id: 'titration',
            labelAr: 'المعايرة و KF و pH',
            labelEn: 'Titration, KF & pH',
            matchIds: ['room_titration', 'room_ph_conductivity', 'room_reagents_standards', 'room_reagent_prep'],
          },
          {
            id: 'balance',
            labelAr: 'الموازين والميكرو',
            labelEn: 'Micro-Balances',
            matchIds: ['room_analytical_balance'],
          },
          {
            id: 'stability',
            labelAr: 'الثبات والتخزين والغسيل',
            labelEn: 'Stability & Storage',
            matchIds: ['room_stability_testing', 'room_chemical_storage', 'room_refrigerated_storage'],
          },
        ],
    [laboratory.id, laboratory.rooms.length, selectedIndustry]
  );

  const filteredRooms = useMemo(
    () =>
      laboratory.rooms.filter((room) => {
        if (selectedCategory === 'all') return true;
        const cat = filterCategories.find((c) => c.id === selectedCategory);
        return cat?.matchIds ? cat.matchIds.includes(room.id) : true;
      }),
    [laboratory.rooms, selectedCategory, filterCategories]
  );

  const geneticsDevices = useMemo(
    () =>
      laboratory.id === 'medical_lab' ? getAutoExpandedGeneticsInstruments(allInstruments) : [],
    [laboratory.id, allInstruments]
  );

  return (
    <div className="w-full max-w-full min-h-[100dvh] bg-[#F4F7F9] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors duration-200 overflow-x-hidden box-border">
      
      {/* =========================================================================
          NORMAL VERTICAL SCROLL PAGE (NO FLOATING OVERLAPS, STRICT DOCUMENT FLOW)
          ========================================================================= */}
      <div
        className={
          is3DModalOpen
            ? 'hidden'
            : 'w-full max-w-md md:max-w-5xl mx-auto px-4 py-4 sm:py-6 lg:py-8 space-y-6 pb-28 box-border'
        }
      >

        {/* 1. DEPARTMENT HEADER CARD WITH BLUEPRINT GRID */}
        <section className="relative w-full p-5 sm:p-7 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm transition-all space-y-4 box-border overflow-hidden">
          {/* Subtle blueprint grid overlay */}
          <div className="absolute inset-0 bg-blueprint-grid opacity-80 pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 dark:bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                <FlaskConical className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider">
                    {isAr ? 'القطاع المخبري الرئيسي' : 'MAIN LAB SECTOR'}
                  </span>
                  <span className="tech-spec-tag">
                    <NumberTicker value={laboratory.rooms.length} durationMs={650} /> {isAr ? 'غرف معمارية' : 'Rooms'}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {isAr ? laboratory.nameAr : laboratory.nameEn}
                </h1>
              </div>
            </div>

            {/* Quick Status Pill */}
            <div className="shiny-spec-badge flex items-center gap-1.5 self-start sm:self-center px-3 py-1 rounded-full bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/25 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>{isAr ? 'مطابق لدساتير USP / cGMP / ISO' : 'Compliant with USP & ISO'}</span>
            </div>
          </div>

          {/* Quick Purpose Description */}
          <p className="relative z-10 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {isAr ? laboratory.shortDescriptionAr : laboratory.shortDescriptionEn}
          </p>

          {/* ACTION BUTTONS ROW */}
          <div className="relative z-10 pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 border-t border-slate-100 dark:border-white/5">
            {/* 3D LAB VIEW TRIGGER BUTTON */}
            <button
              data-tour="lab-3d-btn"
              onClick={() => {
                setSelected3DRoom(null);
                setIs3DModalOpen(true);
              }}
              className="adaptive-hover-btn shiny-spec-badge shiny-spec-badge-pulse flex-1 py-3 px-5 rounded-2xl bg-gradient-to-r from-teal-700 via-teal-600 to-teal-500 hover:from-teal-600 hover:to-teal-400 text-white font-bold text-sm shadow-md shadow-teal-600/20 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span className="text-lg">🌐</span>
              <span>{isAr ? '3D Lab: استعراض المخطط الهندسي ثلاثي الأبعاد' : '3D Lab: Open Interactive 3D Floor Plan'}</span>
            </button>

            {/* TECHNIQUE & INDUSTRY COMPARISON COMPASS BUTTON */}
            <button
              data-tour="lab-comparison-btn"
              onClick={() => setShowIndustryComparison((prev) => !prev)}
              className="adaptive-hover-btn py-3 px-4 rounded-2xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-[#E2E8F0] dark:border-[#1E293B] text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>
                {showIndustryComparison
                  ? (isAr ? 'إخفاء بوصلة مقارنة التقنيات' : 'Hide Comparison Compass')
                  : (isAr ? 'بوصلة مقارنة التقنيات والصناعات' : 'Technique & Industry Compass')}
              </span>
              {showIndustryComparison ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </section>

        {/* 2. EXPANDABLE INDUSTRY COMPARISON SECTION (Lazy-loaded on demand) */}
        {showIndustryComparison && (
          <Suspense
            fallback={
              <PanelSkeleton
                compact
                label={isAr ? 'جاري تحميل بوصلة مقارنة التقنيات...' : 'LOADING COMPARISON COMPASS...'}
              />
            }
          >
            <IndustryComparisonCompass
              isAr={isAr}
              activeIndustry={activeIndustry}
              onSelectIndustryTab={handleSelectIndustryTab}
            />
          </Suspense>
        )}

        {/* 3. CLEAN FILTER TABS (STRICTLY IN DOCUMENT FLOW WITH CLEAR MARGINS) */}
        <section className="w-full space-y-3 box-border">
          <div className="flex items-center justify-between gap-3 w-full px-1">
            <h2 className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right flex-1">
              {isAr ? `غرف وأقسام ${laboratory.nameAr} (اختر غرفة للدخول)` : `${laboratory.nameEn.toUpperCase()} ROOMS DIRECTORY`}
            </h2>
            <span className="text-xs font-mono font-bold text-slate-400 shrink-0">
              <NumberTicker value={filteredRooms.length} durationMs={480} /> {isAr ? 'غرفة متاحة' : 'Rooms Available'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 px-1 pb-1">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 shrink-0 me-1">
              {isAr ? 'تخصيص الغرف حسب الصناعة:' : 'Industry Profile:'}
            </span>
            {INDUSTRY_OPTIONS.map((opt) => {
              const activeInd = selectedIndustry === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectIndustry(opt.id)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap transition cursor-pointer border ${
                    activeInd
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-xs'
                      : 'bg-white dark:bg-[#131B2E] text-slate-600 dark:text-slate-300 border-[#E2E8F0] dark:border-[#1E293B] hover:border-amber-500/40'
                  }`}
                >
                  {isAr ? opt.labelAr : opt.labelEn}
                </button>
              );
            })}
          </div>

          <div ref={filterStripRef} data-tour="lab-filter-strip" className="w-full overflow-x-auto no-scrollbar py-1">
            <div className="flex items-center gap-1.5 w-max">
              {filterCategories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${
                      isActive
                        ? 'bg-teal-600 text-white shadow-md shadow-teal-600/25'
                        : 'bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                    }`}
                  >
                    {isAr ? cat.labelAr : cat.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {laboratory.id === 'medical_lab' && (selectedCategory === 'all' || selectedCategory === 'med_genetics') && geneticsDevices.length > 0 && (() => {
            return (
              <div className="p-3.5 rounded-2xl bg-purple-500/8 dark:bg-purple-500/12 border border-purple-500/25 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-purple-700 dark:text-purple-300">
                    🧬 {isAr ? `${GENETICS_SUBCATEGORY_NAME_AR} (أجهزة التحليل الجيني المدرجة تلقائياً)` : `${GENETICS_SUBCATEGORY_NAME_EN} (Auto-Indexed Instruments)`}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-purple-600 dark:text-purple-300">
                    {geneticsDevices.length} {isAr ? 'أجهزة' : 'Devices'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {geneticsDevices.map((inst) => (
                    <button
                      key={inst.id}
                      onClick={() => onEnterInstrumentPage?.(inst.id)}
                      className="px-2.5 py-1 rounded-xl bg-white dark:bg-[#0F172A] border border-purple-400/30 hover:border-purple-500 text-[11px] font-bold text-slate-800 dark:text-slate-100 transition cursor-pointer"
                    >
                      {isAr ? inst.nameAr.split('(')[0].trim() : inst.nameEn.split('(')[0].trim()}
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}
        </section>

        {/* 4. CLEAN STACKED CARDS FOR THE 10 ROOMS (NO OVERLAPS) */}
        <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 box-border">
          {filteredRooms.map((room, idx) => {
            const roomNum = room.code.split('-')[2] || room.code;
            const accentColor = room.roomPosition3D.accentColor || '#14b8a6';
            const adaptedRoom = getAdaptedRoomInfo(room, selectedIndustry, isAr);

            return (
              <SpotlightCard
                key={`${selectedCategory}-${selectedIndustry}-${room.id}`}
                data-tour={idx === 0 ? 'lab-room-card-first' : undefined}
                staggerIndex={idx}
                spotlightColor={`${accentColor}20`}
                spotlightBorderColor={`${accentColor}66`}
                className={`adaptive-hover-card w-full p-5 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-teal-500/50 shadow-xs flex flex-col justify-between gap-4 group box-border ${
                  adaptedRoom.isOutOfScope ? 'opacity-65' : ''
                }`}
              >
                {/* TOP ROW: ROOM NUMBER PIN & TITLES */}
                <div className="flex items-start gap-3.5">
                  {/* Number Badge with Precision Monospace */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm shrink-0 shadow-xs border border-[#E2E8F0] dark:border-[#1E293B]"
                    style={{
                      backgroundColor: `${accentColor}12`,
                      color: accentColor,
                    }}
                  >
                    {roomNum}
                  </div>

                  {/* Room Names */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                      <span className="tech-spec-tag">
                        {room.code}
                      </span>
                      <span className="tech-spec-tag">
                        {room.environmentalCriteriaAr.cleanlinessClass || 'ISO Class 7'}
                      </span>
                      {adaptedRoom.isOutOfScope && (
                        <span className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                          {isAr ? 'خارج نطاق هذه الصناعة' : 'Inactive for Sector'}
                        </span>
                      )}
                      {room.pressureDifferentialPa !== undefined && (
                        <span
                          dir="ltr"
                          className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-black border ${
                            room.pressureDifferentialPa >= 45
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                              : room.pressureDifferentialPa >= 30
                              ? 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30'
                              : room.pressureDifferentialPa >= 15
                              ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30'
                              : room.pressureDifferentialPa < 0
                              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                              : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-white/10'
                          }`}
                        >
                          {room.pressureDifferentialPa > 0 ? `+${room.pressureDifferentialPa} Pa` : `${room.pressureDifferentialPa} Pa`}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      {isAr ? adaptedRoom.nameAr : adaptedRoom.nameEn}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 break-words leading-relaxed">
                      {isAr ? adaptedRoom.nameEn : adaptedRoom.nameAr}
                    </p>
                  </div>
                </div>

                {/* MIDDLE: ROOM PURPOSE */}
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                  {isAr ? adaptedRoom.functionAr : adaptedRoom.functionEn}
                </p>

                {/* BOTTOM: SPECS PILLS & ENTER BUTTON */}
                <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="font-bold text-teal-600 dark:text-teal-400">
                      <NumberTicker value={room.assignedInstrumentIds.length} durationMs={520} /> {isAr ? 'أجهزة رئيسية' : 'Instruments'}
                    </span>
                    <span>·</span>
                    <AnimatedNumericString
                      text={room.environmentalCriteriaAr.temperature}
                      className="font-mono"
                    />
                  </div>

                  {/* ENTER ROOM BUTTON */}
                  <button
                    onClick={() => onEnterRoom(room)}
                    className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-teal-600 dark:hover:bg-teal-400 hover:text-white dark:hover:text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition shadow-xs"
                  >
                    <span>{isAr ? 'دخول الغرفة' : 'Enter Room'}</span>
                    <Arrow className="w-3.5 h-3.5" />
                  </button>
                </div>
              </SpotlightCard>
            );
          })}
        </section>

        <BackToTopButton isAr={isAr} compactBottom />
      </div>

      {/* =========================================================================
          ON-DEMAND FULL-SCREEN 3D LAB MODAL (DESKTOP SIDEBAR <-> MOBILE BOTTOM SHEET)
          ========================================================================= */}
      {is3DModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#F4F7F9] dark:bg-[#090D16] flex flex-col animate-fadeIn select-none">
          
          {/* MODAL TOP BAR */}
          <div className="shrink-0 px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-[#131B2E] border-b border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between gap-3 z-30 shadow-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-lg sm:text-xl shrink-0">🌐</span>
              <div className="min-w-0">
                <h2 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight truncate">
                  {isAr ? `المخطط الهندسي ثلاثي الأبعاد - ${laboratory.nameAr}` : `3D ${laboratory.nameEn} Floor Plan`}
                </h2>
                <span className="text-[10px] sm:text-[11px] text-teal-600 dark:text-teal-400 font-mono block truncate">
                  {isAr ? 'انقر على اسم أي غرفة للتقريب المباشر (Zoom In) وكشف أجهزتها' : 'Click any room name to Zoom In & reveal its instruments'}
                </span>
              </div>
            </div>

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setIs3DModalOpen(false)}
              className="adaptive-hover-btn px-3 sm:px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-rose-500/15 hover:bg-slate-200 dark:hover:bg-rose-500/25 text-slate-700 dark:text-rose-300 border border-slate-300 dark:border-rose-500/30 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0"
            >
              <X className="w-4 h-4 text-rose-500 dark:text-rose-400" />
              <span className="hidden xs:inline">{isAr ? 'إغلاق / العودة' : 'Close 3D'}</span>
              <span className="xs:hidden">{isAr ? 'إغلاق' : 'Close'}</span>
            </button>
          </div>

          {/* 3D CANVAS AREA WITH UNIFIED ADAPTIVE SIDEBAR / BOTTOM SHEET */}
          <div className="flex-1 min-h-0 relative w-full overflow-hidden bg-[#F4F7F9] dark:bg-[#090D16] bg-blueprint-dots">
            <Suspense fallback={<Modal3DSkeleton isAr={isAr} />}>
              <Laboratory3DViewer
                laboratory={laboratory}
                allInstruments={allInstruments}
                currentInstrumentId={undefined}
                externalRoomRequest={externalRoomRequest}
                initialRoomId={initial3DRoomId}
                onSelectRoom={(r) => {
                  setSelected3DRoom(r);
                  on3DRoomChange?.(r);
                }}
                onOpenSpecs={onOpenSpecs || (() => {})}
                onSelectInstrument={(instId) => {
                  if (onSelectInstrument) onSelectInstrument(instId);
                }}
                onEnterInstrumentPage={(instId) => {
                  if (onEnterInstrumentFrom3D) {
                    onEnterInstrumentFrom3D(instId, selected3DRoom?.id);
                  } else if (onEnterInstrumentPage) {
                    onEnterInstrumentPage(instId);
                  }
                }}
                isArabic={isAr}
                isDarkMode={isDarkMode}
                selectedTechniqueId={selectedTechniqueId}
                selectedIndustry={selectedIndustry}
                onChangeIndustry={handleSelectIndustry}
              />
            </Suspense>

            {/* DESKTOP GLASSMORPHIC SIDEBAR (>768px) ONLY — Mobile keeps full unobstructed 3D view */}
            {!isMobile && (
            <AdaptiveSidebarSheet
              isOpen={true}
              variant="stage-panel"
              desktopSide="end"
              desktopCollapsed={desktopSidebarCollapsed}
              onToggleDesktopCollapse={() => setDesktopSidebarCollapsed((prev) => !prev)}
              isArabic={isAr}
              badgeText={
                selected3DRoom
                  ? selected3DRoom.code.split('-')[2] || '01'
                  : `${laboratory.rooms.length}`
              }
              accentColor={selected3DRoom?.roomPosition3D.accentColor || '#0D9488'}
              title={
                selected3DRoom
                  ? isAr
                    ? getAdaptedRoomInfo(selected3DRoom, selectedIndustry, isAr).nameAr
                    : getAdaptedRoomInfo(selected3DRoom, selectedIndustry, isAr).nameEn
                  : isAr
                  ? `غرف ${laboratory.nameAr}`
                  : `${laboratory.nameEn} Rooms`
              }
              subtitle={
                selected3DRoom
                  ? `${selected3DRoom.code} · ${selected3DRoom.assignedInstrumentIds.length} ${isAr ? 'أجهزة' : 'Instruments'}`
                  : isAr
                  ? 'انقر على غرفة للتقريب أو اسحب للعرض'
                  : 'Select a room to focus or swipe up'
              }
              collapsedLabel={
                selected3DRoom
                  ? isAr
                    ? getAdaptedRoomInfo(selected3DRoom, selectedIndustry, isAr).nameAr
                    : getAdaptedRoomInfo(selected3DRoom, selectedIndustry, isAr).nameEn
                  : isAr
                  ? 'لوحة الغرف والأجهزة'
                  : 'Rooms Panel'
              }
              peekSummary={
                selected3DRoom ? (
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0 flex items-center gap-2 flex-wrap">
                      {selected3DRoom.pressureDifferentialPa !== undefined && (
                        <span
                          dir="ltr"
                          className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] font-black"
                        >
                          {selected3DRoom.pressureDifferentialPa > 0
                            ? `+${selected3DRoom.pressureDifferentialPa} Pa`
                            : `${selected3DRoom.pressureDifferentialPa} Pa`}
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                        <AnimatedNumericString text={selected3DRoom.environmentalCriteriaAr.temperature} />
                      </span>
                      <span className="text-[11px] text-slate-400">
                        · {isAr ? 'اسحب للأعلى للتفاصيل' : 'Swipe up for details'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (!onToggle3DModal) setInternal3DModalOpen(false);
                        onEnterRoom(selected3DRoom);
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs flex items-center gap-1.5 shrink-0 cursor-pointer active:scale-95"
                    >
                      <span>{isAr ? 'دخول الغرفة' : 'Enter'}</span>
                      <Arrow className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                    {laboratory.rooms.map((r) => {
                      const adapted = getAdaptedRoomInfo(r, selectedIndustry, isAr);
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => {
                            setExternalRoomRequest({ roomId: r.id, nonce: Date.now() });
                          }}
                          className={`min-h-[40px] px-3 py-1.5 rounded-xl bg-[#F4F7F9] dark:bg-[#090D16] border font-bold text-xs whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                            adapted.isOutOfScope
                              ? 'opacity-60 border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                              : adapted.isAdapted
                              ? 'border-amber-300 dark:border-amber-700/60 text-slate-800 dark:text-slate-100'
                              : 'border-[#E2E8F0] dark:border-[#1E293B] text-slate-800 dark:text-slate-100'
                          }`}
                        >
                          <span className="font-mono text-[10px] text-teal-600 dark:text-teal-400 font-black">
                            {r.code.split('-')[2] || '01'}
                          </span>
                          <span className="truncate max-w-[130px]">
                            {isAr ? adapted.nameAr : adapted.nameEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )
              }
              footer={
                selected3DRoom ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setExternalRoomRequest({ roomId: null, nonce: Date.now() });
                        setSelected3DRoom(null);
                      }}
                      className="adaptive-hover-btn px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 font-bold text-xs cursor-pointer"
                    >
                      {isAr ? 'كل الغرف' : 'All Rooms'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!onToggle3DModal) setInternal3DModalOpen(false);
                        onEnterRoom(selected3DRoom);
                      }}
                      className="adaptive-hover-btn flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-teal-700 via-teal-600 to-teal-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-teal-600/25"
                    >
                      <span>{isAr ? 'دخول الغرفة واستكشاف الأجهزة' : 'Enter Room & Instruments'}</span>
                      <Arrow className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : null
              }
            >
              {selected3DRoom ? (
                <div className="space-y-4">
                  {/* Environmental Telemetry Chips */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10">
                      <span className="text-[10px] font-mono text-slate-400 block">
                        {isAr ? 'الحرارة والرطوبة' : 'Temp / RH'}
                      </span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 tabular-nums">
                        <AnimatedNumericString text={selected3DRoom.environmentalCriteriaAr.temperature} />
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10">
                      <span className="text-[10px] font-mono text-slate-400 block">
                        {isAr ? 'فارق الضغط' : 'Pressure Cascade'}
                      </span>
                      <span dir="ltr" className="text-xs font-mono font-black text-teal-600 dark:text-teal-400">
                        {selected3DRoom.pressureDifferentialPa !== undefined
                          ? `${selected3DRoom.pressureDifferentialPa > 0 ? '+' : ''}${selected3DRoom.pressureDifferentialPa} Pa`
                          : selected3DRoom.environmentalCriteriaAr.cleanlinessClass || 'ISO 7'}
                      </span>
                    </div>
                  </div>

                  {/* Function Description */}
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isAr
                      ? getAdaptedRoomInfo(selected3DRoom, selectedIndustry, isAr).functionAr
                      : getAdaptedRoomInfo(selected3DRoom, selectedIndustry, isAr).functionEn}
                  </p>

                  {/* Assigned Instruments List */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400">
                        {isAr ? 'الأجهزة داخل الغرفة' : 'Room Instruments'}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-teal-600 dark:text-teal-400">
                        {selected3DRoom.assignedInstrumentIds.length}
                      </span>
                    </div>

                    {selected3DRoom.assignedInstrumentIds.map((instId) => {
                      const inst = allInstruments.find((item) => item.id === instId);
                      if (!inst) return null;
                      return (
                        <button
                          key={inst.id}
                          type="button"
                          onClick={() => {
                            if (onEnterInstrumentFrom3D) {
                              onEnterInstrumentFrom3D(inst.id, selected3DRoom?.id);
                            } else if (onEnterInstrumentPage) {
                              onEnterInstrumentPage(inst.id);
                            } else if (onSelectInstrument) {
                              onSelectInstrument(inst.id);
                            }
                          }}
                          className="adaptive-hover-card w-full text-start p-3 rounded-xl bg-slate-50 dark:bg-white/5 hover:bg-teal-500/10 border border-slate-200/80 dark:border-white/10 hover:border-teal-500/40 flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {isAr ? inst.nameAr : inst.nameEn}
                              </h4>
                              {isPlayableInLabCraft(inst.id) && (
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/25 shrink-0">
                                  <Play className="w-2 h-2 fill-current shrink-0" />
                                  <span>LabCraft</span>
                                </span>
                              )}
                            </div>
                            <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                              {isAr ? inst.techniqueAr : inst.techniqueEn}
                            </p>
                          </div>
                          <Arrow className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {laboratory.rooms.map((room) => {
                    const num = room.code.split('-')[2] || '01';
                    const accent = room.roomPosition3D.accentColor || '#0D9488';
                    const adaptedSidebarRoom = getAdaptedRoomInfo(room, selectedIndustry, isAr);
                    return (
                      <div
                        key={room.id}
                        className={`adaptive-hover-card p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 hover:border-teal-500/45 flex items-center justify-between gap-2.5 ${
                          adaptedSidebarRoom.isOutOfScope ? 'opacity-55' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setExternalRoomRequest({ roomId: room.id, nonce: Date.now() });
                          }}
                          className="flex items-center gap-2.5 min-w-0 flex-1 text-start cursor-pointer"
                        >
                          <span
                            className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-black text-xs shrink-0 border"
                            style={{
                              backgroundColor: `${accent}15`,
                              color: accent,
                              borderColor: `${accent}40`,
                            }}
                          >
                            {num}
                          </span>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {isAr ? adaptedSidebarRoom.nameAr : adaptedSidebarRoom.nameEn}
                            </h4>
                            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                              <span>
                                {room.assignedInstrumentIds.length} {isAr ? 'أجهزة' : 'inst'}
                              </span>
                              {room.pressureDifferentialPa !== undefined && (
                                <span dir="ltr" className="text-teal-600 dark:text-teal-400 font-bold">
                                  {room.pressureDifferentialPa > 0 ? `+${room.pressureDifferentialPa} Pa` : `${room.pressureDifferentialPa} Pa`}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (!onToggle3DModal) setInternal3DModalOpen(false);
                            onEnterRoom(room);
                          }}
                          className="adaptive-hover-btn px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-teal-600 dark:hover:bg-teal-400 text-[10px] font-bold shrink-0 cursor-pointer"
                        >
                          {isAr ? 'دخول' : 'Enter'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </AdaptiveSidebarSheet>
            )}
          </div>

        </div>
      )}

    </div>
  );
});
