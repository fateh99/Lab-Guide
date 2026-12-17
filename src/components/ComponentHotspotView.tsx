import React, { useState, useEffect, useMemo, Suspense, lazy } from 'react';
import { ArrowLeft, ChevronRight, Layers, Info, Sparkles, ExternalLink, Box, Settings, Cog, Zap } from 'lucide-react';
import { Component, InformationSection, CategoryTheme } from '../types/models';
import { InfoModalPopup } from './InfoModalPopup';
import { Mechanical2D5Layer } from './Mechanical2D5Layer';
import { detectMechanicalMovingParts } from '../utils/mechanicalLogicEngine';
import { instrumentRepository } from '../repositories/instrumentRepository';
import { Modal3DSkeleton } from './SuspenseFallback';

const Component3DMechanismViewer = lazy(() =>
  import('./Component3DMechanismViewer').then((m) => ({ default: m.Component3DMechanismViewer }))
);

interface Props {
  component: Component;
  allComponents: Component[];
  instrumentId?: string;
  theme: CategoryTheme;
  isArabic: boolean;
  isDarkMode?: boolean;
  isAdmin?: boolean;
  onEditInAdmin?: () => void;
  onComponentUpdated?: (updated: Component) => void;
  onSelectSubComponent: (subId: string) => void;
  onBackToParent: () => void;
  onBackToStructuralMap: () => void;
}

// Components with genuine physical, mechanical, optical, or chemical 3D mechanisms
const HAS_3D_MECHANISM: Record<string, boolean> = {
  pump: true,
  pump_module: true,
  pump_head: true,
  plunger: true,
  pump_seal: true,
  column: true,
  detector: true,
  autosampler: true,
  degasser: true,
  column_oven: true,
  flow_cell: true,
  mixer: true,
  mobile_phase: true,
  // GC System Components:
  carrier_gas: true,
  epc_controller: true,
  gc_injector: true,
  gc_autosampler: true,
  capillary_column: true,
  fid_detector: true,
  tcd_ms_detector: true,
  gas_generators: true,
  // Components where 3D is not logical or needed:
  workstation: false,
  electrometer_data: false,
  waste_system: false,
};

export const ComponentHotspotView: React.FC<Props> = ({
  component,
  allComponents,
  instrumentId = 'hplc_generic_system',
  theme,
  isArabic,
  isDarkMode = false,
  isAdmin = false,
  onEditInAdmin,
  onComponentUpdated,
  onSelectSubComponent,
  onBackToParent,
  onBackToStructuralMap,
}) => {
  const [selectedSection, setSelectedSection] = useState<InformationSection | null>(null);
  const [hoveredSectionId, setHoveredSectionId] = useState<string | null>(null);
  const compKey = component.visualKey || component.id;
  const has3D = HAS_3D_MECHANISM[compKey] ?? false;

  // MECHANICAL LOGIC ENGINE: Detect whether selected component has physical moving parts
  const mechanicalProfile = useMemo(() => detectMechanicalMovingParts(component), [component]);
  const hasMovingParts = mechanicalProfile.hasMovingParts;

  // Prioritize 2.5D visual layer if moving parts are present, to immediately demonstrate mechanical movement
  const [viewMode, setViewMode] = useState<'3d' | '2.5d' | '2d'>(
    hasMovingParts ? '2.5d' : has3D ? '3d' : '2d'
  );

  // Sync viewMode when component or moving parts status changes
  useEffect(() => {
    setViewMode(hasMovingParts ? '2.5d' : has3D ? '3d' : '2d');
  }, [hasMovingParts, has3D, compKey]);

  // Admin action: Toggle mechanical 2.5D animation on/off directly
  const handleToggleMechanicalAnimation = async () => {
    const isCurrentlyDisabled =
      component.mechanicalAnimation === false || component.disableMechanicalAnimation === true;
    const nextEnabled = isCurrentlyDisabled; // toggles to enabled

    const updated: Component = {
      ...component,
      mechanicalAnimation: nextEnabled,
      disableMechanicalAnimation: !nextEnabled,
    };
    await instrumentRepository.saveComponent(instrumentId, updated);
    if (onComponentUpdated) {
      onComponentUpdated(updated);
    }
  };

  // Subcomponents lookup if any
  const subComponents = (component.subComponentIds || [])
    .map((id) => allComponents.find((c) => c.id === id))
    .filter(Boolean) as Component[];

  const parentComponent = component.parentComponentId
    ? allComponents.find((c) => c.id === component.parentComponentId)
    : null;

  // Circular Hotspots arrangement around the central component visual
  const sections = component.informationSections;

  return (
    <div className="component-hotspot-view relative w-full h-full flex flex-col items-center justify-between bg-[#F8FBFC] dark:bg-[#0B1320] select-none overflow-hidden p-1.5 sm:p-3 transition-colors duration-200 overscroll-none touch-none">
      {/* TOP BREADCRUMB & BACK NAVIGATION */}
      <div className="w-full flex flex-wrap items-center justify-between gap-1.5 sm:gap-3 z-20 shrink-0" dir={isArabic ? 'rtl' : 'ltr'}>
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-0.5">
          {/* Back Button */}
          {parentComponent ? (
            <button
              onClick={onBackToParent}
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 bg-white dark:bg-[#132337] hover:bg-[#EAF6FA] dark:hover:bg-[#1A2E46] text-[#123B5D] dark:text-slate-200 rounded-lg sm:rounded-xl border border-[#CBD5E1] dark:border-slate-700 shadow-xs font-bold text-[11px] sm:text-xs transition cursor-pointer"
            >
              <ArrowLeft className={`w-3.5 h-3.5 text-[#176B87] dark:text-cyan-400 ${isArabic ? 'rotate-180' : ''}`} />
              <span>{isArabic ? `← العودة إلى ${parentComponent.nameAr}` : `← Back to ${parentComponent.nameEn}`}</span>
            </button>
          ) : (
            <button
              onClick={onBackToStructuralMap}
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 bg-white dark:bg-[#132337] hover:bg-[#EAF6FA] dark:hover:bg-[#1A2E46] text-[#123B5D] dark:text-slate-200 rounded-lg sm:rounded-xl border border-[#CBD5E1] dark:border-slate-700 shadow-xs font-bold text-[11px] sm:text-xs transition cursor-pointer"
            >
              <ArrowLeft className={`w-3.5 h-3.5 text-[#176B87] dark:text-cyan-400 ${isArabic ? 'rotate-180' : ''}`} />
              <span>{isArabic ? '← العودة للخريطة' : '← Back to Map'}</span>
            </button>
          )}

          <ChevronRight className={`w-3 h-3 text-slate-400 dark:text-slate-500 shrink-0 ${isArabic ? 'rotate-180' : ''}`} />

          <span className="text-[11px] sm:text-xs font-bold text-[#123B5D] dark:text-slate-100">
            {isArabic ? component.nameAr : component.nameEn}
          </span>
        </div>

        {/* Level Indicator Badge & Optional Admin Quick Edit */}
        <div className="flex items-center gap-2">
          {isAdmin && (() => {
            const isCurrentlyDisabled =
              component.mechanicalAnimation === false || component.disableMechanicalAnimation === true;
            return (
              <button
                onClick={handleToggleMechanicalAnimation}
                className={`px-3 py-1.5 rounded-lg border shadow-xs text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  isCurrentlyDisabled
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/60'
                    : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                }`}
                title={
                  isArabic
                    ? 'تبديل تفعيل/تعطيل محاكاة الحركة 2.5D لهذا المكون كمسؤول'
                    : 'Admin quick toggle: 2.5D mechanical motion on/off'
                }
              >
                <Zap className="w-3.5 h-3.5" />
                <span>
                  {isArabic
                    ? isCurrentlyDisabled
                      ? 'الحركة 2.5D: معطلة'
                      : 'الحركة 2.5D: مفعّلة'
                    : isCurrentlyDisabled
                    ? '2.5D Motion: Disabled'
                    : '2.5D Motion: Enabled'}
                </span>
              </button>
            );
          })()}

          {isAdmin && onEditInAdmin && (
            <button
              onClick={onEditInAdmin}
              className="px-3 py-1.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white rounded-lg border border-sky-400 shadow-xs text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              title={isArabic ? 'تعديل هذا المكون في لوحة الإدارة' : 'Edit this component in Admin Panel'}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{isArabic ? 'إعدادات المكون' : 'Component Settings'}</span>
            </button>
          )}

          <div className="bg-white/95 dark:bg-[#0D1929]/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-slate-700 shadow-xs text-xs font-mono font-bold text-[#123B5D] dark:text-slate-200">
            {isArabic ? 'المستوى 3: المكون مع دوائر المعلومات' : 'LEVEL 3: COMPONENT VIEW'}
          </div>
        </div>
      </div>

      {/* MAIN CENTER STAGE: COMPONENT GRAPHIC + CIRCULAR INFORMATION HOTSPOTS */}
      {/* SPATIALLY STABILIZED CONTAINER (DIR=LTR): LEFT COLUMN IS ALWAYS ON LEFT, RIGHT ON RIGHT */}
      <div
        className="relative w-full flex-1 max-w-[1240px] flex flex-col md:flex-row items-center justify-center my-2 gap-3 lg:gap-8 overflow-y-auto md:overflow-visible"
        dir="ltr"
        style={{ direction: 'ltr' }}
      >
        {/* LEFT COLUMN OF CIRCULAR HOTSPOTS (SECTIONS 1, 2, 3) */}
        {/* ON DESKTOP: LEFT OF COMPONENT. ON MOBILE: CLEAN BALANCED GRID */}
        <div className="flex md:flex-col flex-wrap md:flex-nowrap items-center md:items-start justify-center gap-2.5 sm:gap-3.5 z-10 shrink-0">
          {sections.slice(0, Math.ceil(sections.length / 2)).map((sec) => {
            const isHovered = hoveredSectionId === sec.id;
            return (
              <div
                key={sec.id}
                onClick={() => setSelectedSection(sec)}
                onMouseEnter={() => setHoveredSectionId(sec.id)}
                onMouseLeave={() => setHoveredSectionId(null)}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                {/* 1. CIRCLE HOTSPOT */}
                <button
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white font-bold transition-all duration-300 shadow-md shrink-0 cursor-pointer ${
                    isHovered ? 'scale-115 ring-4 ring-[#28B8D4]' : 'scale-100 hover:scale-105'
                  }`}
                  style={{ backgroundColor: theme.primary }}
                  title={isArabic ? sec.titleAr : sec.titleEn}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                </button>

                {/* 2. RECTANGLE WITH NAME BESIDE CIRCLE */}
                <div
                  dir={isArabic ? 'rtl' : 'ltr'}
                  style={{ direction: isArabic ? 'rtl' : 'ltr', textAlign: isArabic ? 'right' : 'left' }}
                  className={`px-3 py-1.5 sm:py-2 rounded-xl border text-xs font-extrabold transition-all duration-200 shadow-xs select-none min-w-[120px] sm:min-w-[140px] ${
                    isHovered
                      ? 'bg-white dark:bg-[#162942] text-[#123B5D] dark:text-slate-100 border-[#28B8D4] ring-2 ring-[#28B8D4]/30 scale-102 shadow-md'
                      : 'bg-white/95 dark:bg-[#0E1B2D] text-slate-800 dark:text-slate-200 border-[#CBD5E1] dark:border-slate-700 hover:border-[#28B8D4] hover:bg-white dark:hover:bg-[#162942]'
                  }`}
                >
                  <span style={{ unicodeBidi: 'isolate' }}>
                    {isArabic ? sec.labelAr : sec.labelEn}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CENTRAL COMPONENT STAGE: 3D ANIMATED MECHANISM (DEFAULT) + OPTIONAL 2D DIAGRAM */}
        <div className="flex flex-col items-center gap-2 w-full max-w-[560px] lg:max-w-[620px] shrink-0">
          {/* TOP TOGGLE: 3D MECHANISM / 2.5D KINETIC ENGINE / 2D BLUEPRINT */}
          <div className="flex items-center gap-1.5 bg-white/95 dark:bg-[#0D1929]/95 backdrop-blur-md p-1 rounded-xl border border-[#CBD5E1] dark:border-slate-700 shadow-xs flex-wrap justify-center">
            {has3D && (
              <button
                onClick={() => setViewMode('3d')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  viewMode === '3d'
                    ? 'bg-[#176B87] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#123B5D] dark:hover:text-white hover:bg-[#EAF6FA] dark:hover:bg-[#1A2E46]'
                }`}
                title={isArabic ? 'عرض المحاكاة ثلاثية الأبعاد لآلية العمل' : '3D Working Mechanism Simulation'}
              >
                <Box className="w-3.5 h-3.5 text-cyan-300" />
                <span>{isArabic ? 'محاكاة ثلاثية الأبعاد 3D' : '3D Mechanism Animation'}</span>
              </button>
            )}

            {/* AUTOMATICALLY INJECTED 2.5D KINETIC MECHANICAL BUTTON */}
            {hasMovingParts ? (
              <button
                onClick={() => setViewMode('2.5d')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  viewMode === '2.5d'
                    ? 'bg-linear-to-r from-sky-600 to-cyan-600 text-white shadow-xs ring-1 ring-cyan-400'
                    : 'text-slate-700 dark:text-slate-200 hover:text-[#123B5D] dark:hover:text-white hover:bg-cyan-50 dark:hover:bg-[#1A2E46]'
                }`}
                title={isArabic ? 'عرض محاكاة الحركة الميكانيكية 2.5D للأجزاء المتحركة' : '2.5D Kinetic Mechanical Principle Simulation'}
              >
                <Cog className={`w-3.5 h-3.5 ${viewMode === '2.5d' ? 'animate-spin text-cyan-200' : 'text-cyan-600'}`} />
                <span>{isArabic ? 'محرك الحركة 2.5D' : '2.5D Mechanical Engine'}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              </button>
            ) : (component.mechanicalAnimation === false || component.disableMechanicalAnimation) ? (
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-lg cursor-help"
                title={
                  isArabic
                    ? 'تم تعطيل محاكاة الحركة 2.5D من إعدادات المشرف في Firestore (mechanicalAnimation: false)'
                    : '2.5D kinetic motion animation was disabled in Admin Component Settings (mechanicalAnimation: false)'
                }
              >
                <Zap className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                <span>{isArabic ? 'حركة 2.5D معطلة بالأدمن' : '2.5D Motion Disabled by Admin'}</span>
              </div>
            ) : !has3D ? (
              <div className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <span>{isArabic ? 'بنية ساكنة (بدون أجزاء متحركة)' : 'Solid-State (No Moving Parts)'}</span>
              </div>
            ) : null}

            <button
              onClick={() => setViewMode('2d')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                viewMode === '2d'
                  ? 'bg-[#176B87] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#123B5D] dark:hover:text-white hover:bg-[#EAF6FA] dark:hover:bg-[#1A2E46]'
              }`}
              title={isArabic ? 'عرض المخطط التقني الثنائي الأبعاد' : '2D Technical Diagram'}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isArabic ? 'مخطط تقني 2D' : '2D Schematic'}</span>
            </button>
          </div>

          {/* MAIN VISUAL CARD (3D MECHANISM VIEWER, 2.5D MECHANICAL KINETIC ENGINE, OR 2D SCHEMATIC) */}
          <div className="relative w-full h-[320px] sm:h-[370px] lg:h-[400px] rounded-2xl overflow-hidden shadow-xl border-2 border-[#CBD5E1] dark:border-slate-700">
            {/* FLOATING QUICK TOGGLE FOR 2.5D MECHANICAL MOTION WHEN NOT ALREADY IN 2.5D */}
            {hasMovingParts && viewMode !== '2.5d' && (
              <button
                onClick={() => setViewMode('2.5d')}
                className="absolute top-3 right-3 z-30 flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-900/90 hover:bg-slate-950 backdrop-blur-md text-cyan-300 rounded-xl border border-cyan-500/60 shadow-lg text-[11px] font-bold transition cursor-pointer group hover:scale-105"
                title={isArabic ? 'تفعيل محاكاة الحركة الميكانيكية 2.5D' : 'Switch to 2.5D Kinetic Mechanical View'}
              >
                <Cog className="w-3.5 h-3.5 animate-spin text-cyan-400 group-hover:rotate-180 transition-transform" />
                <span>{isArabic ? 'محاكاة الحركة 2.5D' : '2.5D Kinetic Engine'}</span>
              </button>
            )}

            {viewMode === '3d' ? (
              <Suspense fallback={<Modal3DSkeleton isAr={isArabic} />}>
                <Component3DMechanismViewer
                  visualKey={component.visualKey || component.id}
                  theme={theme}
                  isArabic={isArabic}
                  componentNameEn={component.nameEn}
                  componentNameAr={component.nameAr}
                />
              </Suspense>
            ) : viewMode === '2.5d' ? (
              <Mechanical2D5Layer
                profile={mechanicalProfile}
                theme={theme}
                isArabic={isArabic}
              />
            ) : (
              <div className="relative w-full h-full bg-white dark:bg-[#0B1523] p-3 sm:p-4 flex flex-col items-center justify-center overflow-hidden transition-colors duration-200">
                {/* Subtle Technical Grid Background */}
                <div className="absolute inset-0 opacity-15 dark:opacity-25 pointer-events-none">
                  <svg width="100%" height="100%">
                    <pattern id="compGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke={isDarkMode ? '#38BDF8' : '#123B5D'} strokeWidth="0.5" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#compGrid)" />
                  </svg>
                </div>

                {/* DYNAMIC COMPONENT VECTOR VISUAL ACCORDING TO VISUAL KEY */}
                {component.visualKey === 'pump_module' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    {/* Outer Pump Housing */}
                    <rect x="50" y="30" width="400" height="260" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
                    <rect x="50" y="30" width="400" height="24" rx="4" fill="#123B5D" />
                    <text x="250" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">HIGH-PRESSURE RECIPROCATING PUMP (40 MPa)</text>
                    {/* Dual Heads */}
                    <rect x="90" y="80" width="130" height="150" rx="6" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
                    <rect x="280" y="80" width="130" height="150" rx="6" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
                    <text x="155" y="140" textAnchor="middle" fill="#123B5D" fontSize="12" fontWeight="800">HEAD 1</text>
                    <text x="345" y="140" textAnchor="middle" fill="#123B5D" fontSize="12" fontWeight="800">HEAD 2</text>
                    {/* Check valves */}
                    <circle cx="155" cy="70" r="12" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
                    <circle cx="155" cy="70" r="5" fill="#E11D48" />
                    <circle cx="155" cy="240" r="12" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
                    <circle cx="155" cy="240" r="5" fill="#E11D48" />
                    <circle cx="345" cy="70" r="12" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
                    <circle cx="345" cy="70" r="5" fill="#E11D48" />
                    <circle cx="345" cy="240" r="12" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
                    <circle cx="345" cy="240" r="5" fill="#E11D48" />
                    {/* Purge Valve Knob */}
                    <circle cx="250" cy="190" r="18" fill="#18313F" stroke="#28B8D4" strokeWidth="2" />
                    <text x="250" y="222" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="700">PURGE</text>
                  </svg>
                )}

                {component.visualKey === 'pump_head' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    {/* Pump Head Solid Cutaway */}
                    <rect x="100" y="20" width="300" height="280" rx="10" fill="#E2E8F0" stroke="#334155" strokeWidth="2.5" />
                    {/* Chamber cavity */}
                    <rect x="160" y="70" width="180" height="180" rx="6" fill="#0F2738" />
                    <rect x="220" y="50" width="60" height="220" fill="rgba(40,184,212,0.3)" />
                    {/* Check valves */}
                    <rect x="230" y="10" width="40" height="50" rx="4" fill="#CBD5E1" stroke="#334155" />
                    <circle cx="250" cy="35" r="8" fill="#E11D48" />
                    <rect x="230" y="260" width="40" height="50" rx="4" fill="#CBD5E1" stroke="#334155" />
                    <circle cx="250" cy="285" r="8" fill="#E11D48" />
                    {/* Sapphire plunger entering */}
                    <rect x="80" y="145" width="160" height="26" rx="4" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
                    <text x="140" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">PLUNGER</text>
                    {/* Seal */}
                    <rect x="210" y="135" width="25" height="46" rx="3" fill="#18313F" stroke="#28B8D4" strokeWidth="1.5" />
                  </svg>
                )}

                {component.visualKey === 'plunger' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    {/* Reciprocating Sapphire Rod */}
                    <rect x="60" y="130" width="380" height="55" rx="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
                    <line x1="80" y1="145" x2="420" y2="145" stroke="#FFFFFF" strokeWidth="4" />
                    <text x="250" y="162" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="900">SINGLE-CRYSTAL SAPPHIRE ROD (MOHS 9)</text>
                    <text x="250" y="210" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="600">Linear Reciprocating Stroke ⇄ Nanometer Mirror Finish</text>
                  </svg>
                )}

                {component.visualKey === 'pump_seal' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    {/* Seal Cross-section */}
                    <rect x="140" y="60" width="220" height="90" rx="6" fill="#18313F" stroke="#28B8D4" strokeWidth="2" />
                    <circle cx="200" cy="105" r="16" fill="#94A3B8" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="200" y="109" textAnchor="middle" fill="#000000" fontSize="8" fontWeight="800">SPRING</text>
                    <rect x="140" y="170" width="220" height="90" rx="6" fill="#18313F" stroke="#28B8D4" strokeWidth="2" />
                    <circle cx="200" cy="215" r="16" fill="#94A3B8" stroke="#FFFFFF" strokeWidth="2" />
                    {/* Plunger through middle */}
                    <rect x="60" y="135" width="380" height="50" rx="6" fill="#38BDF8" opacity="0.8" />
                    <text x="250" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">PLUNGER SHAFT</text>
                  </svg>
                )}

                {component.visualKey === 'column' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    {/* Stainless steel tube */}
                    <rect x="60" y="110" width="380" height="100" rx="10" fill="#E2E8F0" stroke="#334155" strokeWidth="2.5" />
                    <rect x="50" y="100" width="25" height="120" rx="4" fill="#475569" />
                    <rect x="425" y="100" width="25" height="120" rx="4" fill="#475569" />
                    {/* Packed silica beads inside cutaway */}
                    <rect x="100" y="125" width="300" height="70" rx="4" fill="#F8FAFC" />
                    {/* Separation bands */}
                    <rect x="150" y="125" width="25" height="70" fill="#EF4444" opacity="0.8" />
                    <rect x="230" y="125" width="25" height="70" fill="#3B82F6" opacity="0.8" />
                    <rect x="310" y="125" width="25" height="70" fill="#10B981" opacity="0.8" />
                    <text x="250" y="235" textAnchor="middle" fill="#123B5D" fontSize="11" fontWeight="800">SEPARATION BANDS (PACKED C18 STATIONARY PHASE)</text>
                  </svg>
                )}

                {component.visualKey === 'detector' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    <rect x="50" y="40" width="400" height="240" rx="12" fill="#0F2738" stroke="#CBD5E1" strokeWidth="2" />
                    {/* D2 Lamp */}
                    <circle cx="110" cy="160" r="30" fill="#F59E0B" opacity="0.3" />
                    <circle cx="110" cy="160" r="18" fill="#FDE68A" />
                    <text x="110" y="205" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">D2 LAMP</text>
                    {/* Light beam */}
                    <polygon points="130,160 230,140 230,180" fill="#28B8D4" opacity="0.6" />
                    {/* Flow cell */}
                    <rect x="230" y="135" width="40" height="50" rx="4" fill="#FFFFFF" stroke="#28B8D4" strokeWidth="2" />
                    <text x="250" y="164" textAnchor="middle" fill="#0284C7" fontSize="8" fontWeight="800">CELL</text>
                    {/* Dispersed spectrum beam */}
                    <polygon points="270,160 380,110 380,210" fill="rgba(40,184,212,0.4)" />
                    {/* Diode array */}
                    <rect x="380" y="105" width="20" height="110" rx="2" fill="#E2E8F0" />
                    <text x="390" y="164" textAnchor="middle" fill="#18313F" fontSize="8" fontWeight="800" transform="rotate(90, 390, 164)">DIODE ARRAY</text>
                  </svg>
                )}

                {/* AUTOSAMPLER SCHEMATIC */}
                {component.visualKey === 'autosampler' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    <rect x="40" y="30" width="420" height="260" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
                    <rect x="40" y="30" width="420" height="24" rx="4" fill="#123B5D" />
                    <text x="250" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">6-PORT INJECTION VALVE & SAMPLE METERING SYSTEM</text>
                    
                    {/* 6-port Rotary Stator/Rotor Valve */}
                    <circle cx="250" cy="160" r="54" fill="#18313F" stroke="#28B8D4" strokeWidth="3" />
                    <circle cx="250" cy="160" r="24" fill="#0F2738" />
                    <text x="250" y="164" textAnchor="middle" fill="#28B8D4" fontSize="9" fontWeight="900">ROTOR</text>
                    {/* 6 Ports around valve */}
                    {[0, 60, 120, 180, 240, 300].map((deg, i) => {
                      const rad = (deg * Math.PI) / 180;
                      const px = 250 + Math.cos(rad) * 40;
                      const py = 160 + Math.sin(rad) * 40;
                      return (
                        <g key={i}>
                          <circle cx={px} cy={py} r="6" fill="#FFFFFF" stroke="#123B5D" strokeWidth="2" />
                          <text x={px} y={py + 3} textAnchor="middle" fill="#123B5D" fontSize="7" fontWeight="800">{i + 1}</text>
                        </g>
                      );
                    })}

                    {/* External Sample Loop */}
                    <path d="M 285 140 C 330 110, 330 210, 285 180" fill="none" stroke="#E11D48" strokeWidth="3.5" />
                    <text x="350" y="165" fill="#E11D48" fontSize="9" fontWeight="800">SAMPLE LOOP (20 µL)</text>

                    {/* Robotic Needle & Septum Vial on Left */}
                    <g transform="translate(70, 90)">
                      <rect x="10" y="60" width="40" height="70" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
                      <rect x="18" y="50" width="24" height="12" rx="2" fill="#176B87" />
                      <rect x="25" y="10" width="6" height="55" rx="1" fill="#475569" />
                      <polygon points="25,65 31,65 28,75" fill="#0284C7" />
                      <text x="30" y="150" textAnchor="middle" fill="#123B5D" fontSize="9" fontWeight="700">VIAL & NEEDLE</text>
                    </g>

                    {/* Precision Metering Syringe on Right */}
                    <g transform="translate(370, 75)">
                      <rect x="15" y="15" width="26" height="90" rx="4" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" />
                      <rect x="19" y="30" width="18" height="50" fill="#38BDF8" opacity="0.7" />
                      <text x="28" y="125" textAnchor="middle" fill="#123B5D" fontSize="8" fontWeight="800">METERING SYRINGE</text>
                    </g>
                  </svg>
                )}

                {/* DEGASSER SCHEMATIC */}
                {component.visualKey === 'degasser' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    <rect x="40" y="30" width="420" height="260" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
                    <rect x="40" y="30" width="420" height="24" rx="4" fill="#123B5D" />
                    <text x="250" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">ONLINE VACUUM MEMBRANE DEGASSER (~10 kPa)</text>

                    {/* Vacuum Chamber */}
                    <rect x="90" y="80" width="240" height="170" rx="10" fill="#0F2738" stroke="#334155" strokeWidth="2.5" />
                    <text x="210" y="105" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="700">EVACUATED CHAMBER</text>

                    {/* Coiled Teflon AF Membrane Tubing */}
                    <path d="M 120 140 Q 160 120, 200 140 T 280 140 M 120 170 Q 160 150, 200 170 T 280 170 M 120 200 Q 160 180, 200 200 T 280 200" fill="none" stroke="#28B8D4" strokeWidth="4" />
                    <text x="210" y="235" textAnchor="middle" fill="#38BDF8" fontSize="9" fontWeight="800">AMORPHOUS TEFLON AF TUBING</text>

                    {/* Vacuum Pump & Sensor */}
                    <g transform="translate(350, 110)">
                      <circle cx="35" cy="40" r="32" fill="#1E293B" stroke="#475569" strokeWidth="2" />
                      <path d="M 25 30 L 45 50 M 45 30 L 25 50" stroke="#28B8D4" strokeWidth="2.5" />
                      <text x="35" y="90" textAnchor="middle" fill="#123B5D" fontSize="9" fontWeight="800">VACUUM PUMP</text>
                      <text x="35" y="105" textAnchor="middle" fill="#64748B" fontSize="8">Diaphragm Motor</text>
                    </g>
                  </svg>
                )}

                {/* COLUMN OVEN SCHEMATIC */}
                {component.visualKey === 'column_oven' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    <rect x="40" y="30" width="420" height="260" rx="12" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2" />
                    <rect x="40" y="30" width="420" height="24" rx="4" fill="#B45309" />
                    <text x="250" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">THERMOSTATTED COLUMN COMPARTMENT (Ambient to 85°C)</text>

                    {/* Thermostatted Chamber */}
                    <rect x="70" y="75" width="360" height="185" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" strokeDasharray="4,4" />
                    
                    {/* Forced Air Convection Fan */}
                    <g transform="translate(100, 155)">
                      <circle cx="20" cy="20" r="22" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
                      <path d="M 20 6 L 20 34 M 6 20 L 34 20" stroke="#B45309" strokeWidth="2" />
                      <text x="20" y="55" textAnchor="middle" fill="#92400E" fontSize="8" fontWeight="800">PELTIER FAN</text>
                    </g>

                    {/* Capillary Mobile Phase Pre-Heater Coil */}
                    <path d="M 160 125 C 180 105, 200 145, 220 125 S 260 145, 270 125" fill="none" stroke="#DC2626" strokeWidth="2.5" />
                    <text x="215" y="110" textAnchor="middle" fill="#DC2626" fontSize="8" fontWeight="800">PRE-HEATING COIL</text>

                    {/* Column inside oven */}
                    <g transform="translate(170, 160)">
                      <rect x="0" y="0" width="220" height="28" rx="4" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
                      <rect x="-8" y="-3" width="10" height="34" rx="2" fill="#475569" />
                      <rect x="218" y="-3" width="10" height="34" rx="2" fill="#475569" />
                      <text x="110" y="18" textAnchor="middle" fill="#123B5D" fontSize="10" fontWeight="800">C18 COLUMN (±0.1°C ISOTHERMAL)</text>
                    </g>
                  </svg>
                )}

                {/* FLOW CELL SCHEMATIC */}
                {component.visualKey === 'flow_cell' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    <rect x="40" y="30" width="420" height="260" rx="12" fill="#0F2738" stroke="#334155" strokeWidth="2" />
                    <rect x="40" y="30" width="420" height="24" rx="4" fill="#123B5D" />
                    <text x="250" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">DETECTOR MICRO FLOW CELL (10 mm Optical Path · 10 µL Volume)</text>

                    {/* Z-shape Flow Channel */}
                    <rect x="120" y="85" width="260" height="150" rx="10" fill="#18313F" stroke="#28B8D4" strokeWidth="2" />
                    
                    {/* Quartz Windows at ends */}
                    <rect x="150" y="140" width="10" height="40" rx="1" fill="#BAE6FD" stroke="#38BDF8" />
                    <rect x="340" y="140" width="10" height="40" rx="1" fill="#BAE6FD" stroke="#38BDF8" />
                    <text x="155" y="125" textAnchor="middle" fill="#7DD3FC" fontSize="8">QUARTZ</text>
                    <text x="345" y="125" textAnchor="middle" fill="#7DD3FC" fontSize="8">QUARTZ</text>

                    {/* Fluidic Channel Path */}
                    <path d="M 190 70 L 190 155 L 310 155 L 310 240" fill="none" stroke="#28B8D4" strokeWidth="6" strokeLinecap="round" />
                    <text x="250" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">10 mm PATHLENGTH</text>

                    {/* Light Beam traversing cell */}
                    <line x1="80" y1="160" x2="420" y2="160" stroke="#FDE68A" strokeWidth="4" strokeDasharray="6,4" />
                    <polygon points="415,155 425,160 415,165" fill="#FDE68A" />
                    <text x="90" y="150" fill="#FDE68A" fontSize="9" fontWeight="800">UV BEAM ➔</text>
                  </svg>
                )}

                {/* MOBILE PHASE RESERVOIR SCHEMATIC */}
                {component.visualKey === 'mobile_phase' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    <rect x="40" y="30" width="420" height="260" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
                    <rect x="40" y="30" width="420" height="24" rx="4" fill="#123B5D" />
                    <text x="250" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">MOBILE PHASE RESERVOIR & SUCTION ASSEMBLY</text>

                    {/* Borosilicate Glass Bottle */}
                    <g transform="translate(180, 75)">
                      <rect x="0" y="30" width="140" height="150" rx="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
                      <rect x="35" y="10" width="70" height="22" rx="4" fill="#176B87" />
                      {/* Solvent fill */}
                      <rect x="6" y="70" width="128" height="104" rx="6" fill="#E0F2FE" opacity="0.7" />
                      <text x="70" y="125" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="800">HPLC-GRADE SOLVENT</text>

                      {/* Sinker Filter */}
                      <rect x="55" y="145" width="30" height="20" rx="4" fill="#94A3B8" stroke="#475569" />
                      <text x="70" y="159" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="800">10 µm FRIT</text>
                      
                      {/* Suction Line */}
                      <line x1="70" y1="145" x2="70" y2="0" stroke="#0284C7" strokeWidth="2.5" />
                    </g>
                  </svg>
                )}

                {/* GRADIENT MIXER SCHEMATIC */}
                {component.visualKey === 'mixer' && (
                  <svg viewBox="0 0 500 320" className="w-full h-full max-h-[300px]">
                    <rect x="40" y="30" width="420" height="260" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
                    <rect x="40" y="30" width="420" height="24" rx="4" fill="#123B5D" />
                    <text x="250" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">GRADIENT STATIC MIXER & DAMPENING CHAMBER</text>

                    <g transform="translate(150, 85)">
                      <rect x="0" y="0" width="200" height="140" rx="10" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
                      <circle cx="100" cy="70" r="50" fill="#FFFFFF" stroke="#123B5D" strokeWidth="2" />
                      {/* Helical baffle blades */}
                      <path d="M 65 70 Q 100 40, 135 70 T 135 90" fill="none" stroke="#28B8D4" strokeWidth="4" />
                      <text x="100" y="115" textAnchor="middle" fill="#123B5D" fontSize="9" fontWeight="800">STATIC BAFFLES</text>
                    </g>
                  </svg>
                )}

                {/* WASTE & DRAINAGE SYSTEM SCHEMATIC (SAFETY & ENVIRONMENTAL CONTAINMENT) */}
                {component.visualKey === 'waste_system' && (
                  <div className="w-full h-full flex flex-col justify-between p-3 bg-[#0F172A] text-slate-100 rounded-xl overflow-hidden font-mono" dir={isArabic ? 'rtl' : 'ltr'}>
                    <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                        <span className="text-xs font-bold text-rose-300">
                          {isArabic ? 'نظام تصريف المذيبات والوقاية من الشحنات الساكنة' : 'SOLVENT WASTE & STATIC DISCHARGE SAFETY'}
                        </span>
                      </div>
                      <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-300 border border-slate-700">
                        {isArabic ? 'حاوية مؤرضة كهربائياً' : 'GROUNDED CARBOY'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto text-[11px]">
                      <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 flex flex-col gap-1.5">
                        <div className="text-slate-400 font-bold">{isArabic ? 'عناصر الحماية والأمان:' : 'Safety Features:'}</div>
                        <div className="flex items-center justify-between text-slate-300">
                          <span>{isArabic ? '• التأريض الكهربائي الاستاتيكي' : '• Electrostatic Earth Ground'}</span>
                          <span className="text-emerald-400 font-bold">&lt; 10 Ω (SECURE)</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-300">
                          <span>{isArabic ? '• مصيدة الفحم النشط للأبخرة' : '• Dual Charcoal Vapor Trap'}</span>
                          <span className="text-cyan-400 font-bold">99.9% Adsorbed</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-300">
                          <span>{isArabic ? '• حوض الاحتواء الثانوي' : '• Secondary Spill Basin'}</span>
                          <span className="text-slate-400">Chemical Resistant</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 flex flex-col gap-1.5">
                        <div className="text-slate-400 font-bold">{isArabic ? 'المراقبة اللحظية للمستوى:' : 'Live Level Telemetry:'}</div>
                        <div className="flex items-center justify-between text-slate-300">
                          <span>{isArabic ? '• مستوى المذيب الحالي' : '• Current Fill Level'}</span>
                          <span className="text-amber-400 font-bold">42% (3.4 L / 8.0 L)</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-300">
                          <span>{isArabic ? '• مستشعر الإنذار البصري' : '• Optical Cut-Off Sensor'}</span>
                          <span className="text-emerald-400 font-bold">ACTIVE (Interlock OK)</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-300">
                          <span>{isArabic ? '• إيقاف المضخة التلقائي' : '• Auto-Pump Interlock'}</span>
                          <span className="text-cyan-400">Armed at 90%</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-400 border-t border-slate-800 pt-1.5 flex items-center justify-between">
                      <span>{isArabic ? 'معيار السلامة المخبرية: OSHA / EPA Chemical Hygiene' : 'Lab Hygiene Compliance: OSHA / EPA Standards'}</span>
                      <span className="text-emerald-400 font-bold">{isArabic ? 'حماية تامة من الاشتعال والأبخرة' : 'Zero Emission Vapor Seal'}</span>
                    </div>
                  </div>
                )}

                {/* CDS WORKSTATION INTERACTIVE CONSOLE (HIGH-FIDELITY CHROMATOGRAPHY SOFTWARE) */}
                {component.visualKey === 'workstation' && (
                  <div className="w-full h-full flex flex-col justify-between p-3 bg-[#090D16] text-slate-100 rounded-xl overflow-hidden font-mono" dir={isArabic ? 'rtl' : 'ltr'}>
                    {/* Software Menu & Method Bar */}
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[10px]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                        <span className="font-bold text-cyan-300 tracking-wider">
                          {isArabic ? 'برمجيات معالجة البيانات CDS · Empower Pro v4.2' : 'CDS CHROMATOGRAPHY WORKSTATION · Pro v4.2'}
                        </span>
                      </div>
                      <span className="bg-cyan-950/80 border border-cyan-800/60 px-2 py-0.5 rounded text-cyan-300">
                        {isArabic ? 'اكتمل التحليل (3 قمم مفصولة)' : 'ACQUISITION COMPLETE (3 Peaks Resolved)'}
                      </span>
                    </div>

                    {/* Chromatogram Baseline Display */}
                    <div className="relative w-full h-[140px] bg-[#030712] rounded-lg border border-slate-800 p-2 overflow-hidden my-1">
                      <svg viewBox="0 0 500 130" className="w-full h-full" preserveAspectRatio="none">
                        {/* Grid lines */}
                        <line x1="0" y1="30" x2="500" y2="30" stroke="#1E293B" strokeWidth="0.5" strokeDasharray="2,2" />
                        <line x1="0" y1="65" x2="500" y2="65" stroke="#1E293B" strokeWidth="0.5" strokeDasharray="2,2" />
                        <line x1="0" y1="100" x2="500" y2="100" stroke="#1E293B" strokeWidth="0.5" strokeDasharray="2,2" />
                        
                        {/* Baseline */}
                        <line x1="10" y1="110" x2="490" y2="110" stroke="#334155" strokeWidth="1.5" />

                        {/* Baseline drop integration lines */}
                        <line x1="120" y1="110" x2="120" y2="40" stroke="#0284C7" strokeWidth="0.8" strokeDasharray="2,2" />
                        <line x1="240" y1="110" x2="240" y2="15" stroke="#0284C7" strokeWidth="0.8" strokeDasharray="2,2" />
                        <line x1="380" y1="110" x2="380" y2="25" stroke="#0284C7" strokeWidth="0.8" strokeDasharray="2,2" />

                        {/* Chromatogram Peaks Path */}
                        <path
                          d="M 10 110 L 80 110 Q 105 110, 115 65 Q 120 40, 125 40 Q 130 40, 135 65 Q 145 110, 190 110 Q 220 110, 233 45 Q 240 15, 245 15 Q 250 15, 257 45 Q 270 110, 330 110 Q 360 110, 372 50 Q 380 25, 385 25 Q 390 25, 398 50 Q 415 110, 490 110"
                          fill="none"
                          stroke="#10B981"
                          strokeWidth="2.5"
                        />

                        {/* Peak Labels */}
                        <text x="120" y="32" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">Peak 1 (tR=1.84)</text>
                        <text x="240" y="10" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">Peak 2 (tR=3.25)</text>
                        <text x="380" y="20" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">Peak 3 (tR=6.40)</text>
                      </svg>
                    </div>

                    {/* Quantitative Integration Results Table */}
                    <div className="bg-slate-900/90 rounded-lg border border-slate-800 p-2 text-[10px] overflow-x-auto">
                      <div className="grid grid-cols-6 gap-1 pb-1 font-bold text-slate-400 border-b border-slate-800 text-center">
                        <span>{isArabic ? 'القمة' : 'Peak'}</span>
                        <span className="col-span-2 text-start">{isArabic ? 'المركب التحليلي' : 'Analyte Name'}</span>
                        <span>tR (min)</span>
                        <span>{isArabic ? 'المساحة' : 'Area (µV·s)'}</span>
                        <span>{isArabic ? 'الصفائح N' : 'Plates (N)'}</span>
                      </div>
                      <div className="grid grid-cols-6 gap-1 py-0.5 text-center text-slate-300">
                        <span className="font-bold text-emerald-400">1</span>
                        <span className="col-span-2 text-start truncate font-semibold text-white">Paracetamol</span>
                        <span>1.84</span>
                        <span>542,180</span>
                        <span className="text-cyan-300">14,200</span>
                      </div>
                      <div className="grid grid-cols-6 gap-1 py-0.5 text-center text-slate-300">
                        <span className="font-bold text-emerald-400">2</span>
                        <span className="col-span-2 text-start truncate font-semibold text-white">Caffeine</span>
                        <span>3.25</span>
                        <span>982,450</span>
                        <span className="text-cyan-300">19,500</span>
                      </div>
                      <div className="grid grid-cols-6 gap-1 py-0.5 text-center text-slate-300">
                        <span className="font-bold text-emerald-400">3</span>
                        <span className="col-span-2 text-start truncate font-semibold text-white">Aspirin</span>
                        <span>6.40</span>
                        <span>721,300</span>
                        <span className="text-cyan-300">22,800</span>
                      </div>
                    </div>

                    {/* Data Integrity Footer */}
                    <div className="flex items-center justify-between text-[9px] text-slate-400 border-t border-slate-800 pt-1.5">
                      <span className="text-emerald-400 font-bold">{isArabic ? 'مطابقة متطلبات الصلاحية: USP PASS (%RSD < 0.5%)' : 'System Suitability: PASSED (%RSD < 0.5%)'}</span>
                      <span>{isArabic ? 'النزاهة الرقمية: ALCOA+ · 21 CFR Part 11 Audit Trail' : '21 CFR Part 11 Audit Trail Secured'}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Subcomponents Deep Navigation Bar if any */}
          {subComponents.length > 0 && (
            <div className="w-full flex items-center justify-center flex-wrap gap-2 bg-white/95 dark:bg-[#0D1929]/95 backdrop-blur-md p-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 shadow-xs">
              <span className="text-[11px] font-bold text-[#123B5D] dark:text-cyan-400">
                {isArabic ? 'استكشف التجميعات الداخلية:' : 'Explore Sub-Assemblies:'}
              </span>
              {subComponents.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => onSelectSubComponent(sub.id)}
                  className="px-2.5 py-1 text-xs font-bold bg-[#176B87] hover:bg-[#123B5D] text-white rounded-lg transition shadow-2xs flex items-center gap-1 cursor-pointer"
                >
                  <span>{isArabic ? sub.nameAr : sub.nameEn}</span>
                  <ChevronRight className={`w-3 h-3 ${isArabic ? 'rotate-180' : ''}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN OF CIRCULAR HOTSPOTS (SECTIONS 4, 5, 6) */}
        {/* ON DESKTOP: RIGHT OF COMPONENT. ON MOBILE: CLEAN BALANCED GRID */}
        <div className="flex md:flex-col flex-wrap md:flex-nowrap items-center md:items-end justify-center gap-2.5 sm:gap-3.5 z-10 shrink-0">
          {sections.slice(Math.ceil(sections.length / 2)).map((sec) => {
            const isHovered = hoveredSectionId === sec.id;
            return (
              <div
                key={sec.id}
                onClick={() => setSelectedSection(sec)}
                onMouseEnter={() => setHoveredSectionId(sec.id)}
                onMouseLeave={() => setHoveredSectionId(null)}
                className="flex items-center gap-2.5 cursor-pointer group"
                dir="ltr"
              >
                {/* 1. RECTANGLE WITH NAME BESIDE CIRCLE (FACING INWARD) */}
                <div
                  dir={isArabic ? 'rtl' : 'ltr'}
                  style={{ direction: isArabic ? 'rtl' : 'ltr', textAlign: isArabic ? 'right' : 'left' }}
                  className={`px-3 py-1.5 sm:py-2 rounded-xl border text-xs font-extrabold transition-all duration-200 shadow-xs select-none min-w-[120px] sm:min-w-[140px] ${
                    isHovered
                      ? 'bg-white dark:bg-[#162942] text-[#123B5D] dark:text-slate-100 border-[#28B8D4] ring-2 ring-[#28B8D4]/30 scale-102 shadow-md'
                      : 'bg-white/95 dark:bg-[#0E1B2D] text-slate-800 dark:text-slate-200 border-[#CBD5E1] dark:border-slate-700 hover:border-[#28B8D4] hover:bg-white dark:hover:bg-[#162942]'
                  }`}
                >
                  <span style={{ unicodeBidi: 'isolate' }}>
                    {isArabic ? sec.labelAr : sec.labelEn}
                  </span>
                </div>

                {/* 2. CIRCLE HOTSPOT */}
                <button
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white font-bold transition-all duration-300 shadow-md shrink-0 cursor-pointer ${
                    isHovered ? 'scale-115 ring-4 ring-[#28B8D4]' : 'scale-100 hover:scale-105'
                  }`}
                  style={{ backgroundColor: theme.primary }}
                  title={isArabic ? sec.titleAr : sec.titleEn}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* BOTTOM HINT */}
      <div className="w-full flex items-center justify-center py-1 z-10 shrink-0">
        <div className="bg-white/90 dark:bg-[#0D1929]/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#CBD5E1] dark:border-slate-700 shadow-xs text-xs text-[#18313F] dark:text-slate-200 flex items-center gap-2" dir={isArabic ? 'rtl' : 'ltr'}>
          <Info className="w-3.5 h-3.5 text-[#176B87] dark:text-cyan-400" />
          <span>
            {isArabic
              ? 'انقر فوق أي دائرة لعرض نافذة المعلومات المنبثقة فوق المكون'
              : 'Tap any circular hotspot to open its floating information popup over the component'}
          </span>
        </div>
      </div>

      {/* LEVEL 4: FLOATING MODAL POPUP WINDOW OVER CURRENT VISUAL */}
      <InfoModalPopup
        section={selectedSection}
        theme={theme}
        isArabic={isArabic}
        isDarkMode={isDarkMode}
        onClose={() => setSelectedSection(null)}
      />
    </div>
  );
};
