import React, { useState, useMemo, useRef, useEffect, Suspense, lazy } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Box,
  Layers,
  Wrench,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Info,
  Cpu,
  ShieldCheck,
  Search,
  Filter,
  Activity,
  Sliders,
  Scale,
  RotateCcw,
  FlaskConical,
  Eye,
  HelpCircle,
  FileCheck,
  Play,
  ExternalLink,
} from 'lucide-react';
import { Instrument, Component, CategoryTheme, TroubleshootingEntry } from '../types/models';
import { isPlayableInLabCraft, getLabCraftSimulationUrl } from '../config/labcraftLink';
import { getCentralInstrument } from '../data/labDatabase';
import { useHorizontalSmoothScroll } from '../hooks/useMotionPrimitives';
import { NumberTicker, SpotlightCard } from './MotionPrimitives';
import { instrumentSupportsFaultCurve } from '../utils/faultCurveSupport';
import { hasInteractive3DModel } from '../utils/instrument3DRegistry';
import { LaboratoryRoom } from '../types/laboratoryModels';
import { Modal3DSkeleton, PanelSkeleton } from './SuspenseFallback';

type ExtraTroubleshootingModule = typeof import('../data/instrumentTroubleshootingData');
let cachedTroubleshootingModule: ExtraTroubleshootingModule | null = null;
let troubleshootingModulePromise: Promise<ExtraTroubleshootingModule> | null = null;

function loadTroubleshootingModule(): Promise<ExtraTroubleshootingModule> {
  if (cachedTroubleshootingModule) return Promise.resolve(cachedTroubleshootingModule);
  if (!troubleshootingModulePromise) {
    troubleshootingModulePromise = import('../data/instrumentTroubleshootingData').then((mod) => {
      cachedTroubleshootingModule = mod;
      return mod;
    });
  }
  return troubleshootingModulePromise;
}

/**
 * Defers mounting heavy below-the-fold panels (Equation Suite 445 KB, Structural SVG Maps)
 * until the user scrolls near them, keeping initial Level 4 paint instantaneous.
 */
const ViewportDeferredPanel: React.FC<{
  children: React.ReactNode;
  fallback: React.ReactNode;
  minHeightClass?: string;
  rootMargin?: string;
}> = ({ children, fallback, minHeightClass = 'min-h-[140px]', rootMargin = '280px' }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState<boolean>(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (shouldRender) return;
    const node = hostRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldRender, rootMargin]);

  return (
    <div ref={hostRef} className={shouldRender ? undefined : minHeightClass}>
      {shouldRender ? children : fallback}
    </div>
  );
};

// Lightweight Isometric 3D Vector SVG Blueprint viewer, shared Three.js 3D viewer (registry-driven, lazy-loaded), curve simulator, dossier, equation suite, and structural maps loaded strictly on demand
const IsometricInstrumentViewer = lazy(() =>
  import('./IsometricInstrumentViewer').then((m) => ({ default: m.IsometricInstrumentViewer }))
);
const InteractiveInstrument3DViewer = lazy(() =>
  import('./InteractiveInstrument3DViewer').then((m) => ({ default: m.InteractiveInstrument3DViewer }))
);
const FaultCurveSimulator = lazy(() =>
  import('./FaultCurveSimulator').then((m) => ({ default: m.FaultCurveSimulator }))
);
const InstrumentOverviewDossier = lazy(() =>
  import('./InstrumentOverviewDossier').then((m) => ({ default: m.InstrumentOverviewDossier }))
);
const AnalyticalEquationSuite = lazy(() =>
  import('./AnalyticalEquationSuite').then((m) => ({ default: m.AnalyticalEquationSuite }))
);
const HplcStructuralMap = lazy(() =>
  import('./HplcStructuralMap').then((m) => ({ default: m.HplcStructuralMap }))
);
const SpectroscopyStructuralMap = lazy(() =>
  import('./SpectroscopyStructuralMap').then((m) => ({ default: m.SpectroscopyStructuralMap }))
);
const GcStructuralMap = lazy(() =>
  import('./GcStructuralMap').then((m) => ({ default: m.GcStructuralMap }))
);
const UhplcStructuralMap = lazy(() =>
  import('./UhplcStructuralMap').then((m) => ({ default: m.UhplcStructuralMap }))
);
const IcStructuralMap = lazy(() =>
  import('./IcStructuralMap').then((m) => ({ default: m.IcStructuralMap }))
);
const IcpStructuralMap = lazy(() =>
  import('./IcpStructuralMap').then((m) => ({ default: m.IcpStructuralMap }))
);
const BalanceStructuralMap = lazy(() =>
  import('./BalanceStructuralMap').then((m) => ({ default: m.BalanceStructuralMap }))
);
const PhysicalTestingStructuralMap = lazy(() =>
  import('./PhysicalTestingStructuralMap').then((m) => ({ default: m.PhysicalTestingStructuralMap }))
);
const SamplePrepStructuralMap = lazy(() =>
  import('./SamplePrepStructuralMap').then((m) => ({ default: m.SamplePrepStructuralMap }))
);

const SHORT_SWITCHER_LABELS: Record<string, { ar: string; en: string }> = {
  generic_hplc: { ar: 'HPLC', en: 'HPLC' },
  generic_uhplc: { ar: 'UHPLC', en: 'UHPLC' },
  generic_gc: { ar: 'GC', en: 'GC' },
  generic_ic: { ar: 'IC الأيوني', en: 'Ion (IC)' },
  generic_raman: { ar: 'رامان', en: 'Raman' },
  generic_icp: { ar: 'ICP-MS', en: 'ICP-MS' },
  generic_ftir: { ar: 'FTIR', en: 'FTIR' },
  generic_uv_vis: { ar: 'UV-Vis', en: 'UV-Vis' },
  generic_aas: { ar: 'AAS', en: 'AAS' },
  generic_fume_hood: { ar: 'ساحبة الأبخرة', en: 'Fume Hood' },
  generic_rotary_evaporator: { ar: 'المبخر الدوار', en: 'Rotavap' },
  generic_centrifuge: { ar: 'الطرد المركزي', en: 'Centrifuge' },
  generic_ultrasonic_bath: { ar: 'حمام الأمواج', en: 'Ultrasonic' },
  generic_spe_manifold: { ar: 'وحدة SPE', en: 'SPE' },
  generic_vortex_mixer: { ar: 'الخلاط الدوامي', en: 'Vortex' },
  generic_magnetic_stirrer: { ar: 'محرك مغناطيسي', en: 'Stirrer' },
  generic_solvent_filtration: { ar: 'ترشيح المذيبات', en: 'Filtration' },
  generic_bottle_top_dispenser: { ar: 'الموزع الحجمي', en: 'Dispenser' },
  generic_ultrapure_water: { ar: 'الماء النقي', en: 'Ultrapure H₂O' },
  generic_glassware_washer: { ar: 'غسالة الزجاجيات', en: 'Glass Washer' },
  generic_karl_fischer_titrator: { ar: 'كارل فيشر', en: 'KF Titrator' },
  generic_kf_oven: { ar: 'فرن كارل فيشر', en: 'KF Oven' },
  generic_potentiometric_titrator: { ar: 'المعاير الكموني', en: 'Potentiometric' },
  generic_photometric_titrator: { ar: 'المعاير الضوئي', en: 'Photometric' },
  generic_conductometric_titrator: { ar: 'المعاير بالناقلية', en: 'Conductometric' },
  generic_digital_burette: { ar: 'السحاحة الرقمية', en: 'Digital Burette' },
  generic_density_refractometer: { ar: 'الكثافة والانكسار', en: 'Density / RI' },
  generic_analytical_balance: { ar: 'الميزان التحليلي', en: 'Analytical Bal.' },
  generic_micro_balance: { ar: 'الميزان الميكروي', en: 'Microbalance' },
  generic_precision_top_loading_balance: { ar: 'ميزان التحضير', en: 'Top-Loading' },
  generic_moisture_analyzer_balance: { ar: 'ميزان الرطوبة', en: 'Moisture Bal.' },
  generic_gravimetric_diluter: { ar: 'المخفف الوزني', en: 'Grav. Diluter' },
  generic_calibration_weights: { ar: 'أوزان المعايرة', en: 'Cal. Weights' },
  generic_ph_meter: { ar: 'مقياس pH', en: 'pH Meter' },
  generic_conductivity_meter: { ar: 'مقياس الناقلية', en: 'Conductivity' },
  generic_ise_meter: { ar: 'مقياس ISE', en: 'ISE Meter' },
  generic_toc_analyzer: { ar: 'محلل TOC', en: 'TOC Analyzer' },
  generic_dissolved_oxygen_meter: { ar: 'الأكسجين المنحل', en: 'DO Meter' },
  generic_thermostatic_water_bath: { ar: 'الحمام المائي', en: 'Water Bath' },
  generic_ich_climatic_chamber: { ar: 'حجرة الثباتية ICH', en: 'ICH Chamber' },
  generic_photostability_chamber: { ar: 'الثباتية الضوئية', en: 'Photostability' },
  generic_thermal_cycling_chamber: { ar: 'التدوير الحراري', en: 'Thermal Cycle' },
  generic_pharma_refrigerator: { ar: 'ثلاجة العينات', en: 'Pharma Fridge' },
  generic_ir_thermometer: { ar: 'حرارة ليزري IR', en: 'IR Therm.' },
  generic_vacuum_desiccator: { ar: 'المجفف الفراغي', en: 'Desiccator' },
  generic_antistatic_ionizer: { ar: 'مؤين الشحنات', en: 'Ionizer' },
  generic_thermo_hygrometer: { ar: 'الحرارة والرطوبة', en: 'Thermo-Hygro' },
  generic_gas_generator: { ar: 'مولد الغازات', en: 'Gas Gen.' },
  generic_dumas_analyzer: { ar: 'دوماس للنيتروجين', en: 'Dumas N' },
  generic_kjeldahl_system: { ar: 'كيلدال للبروتين', en: 'Kjeldahl' },
  generic_muffle_furnace: { ar: 'فرن الترميد', en: 'Muffle Furnace' },
  generic_microwave_digester: { ar: 'الهضم بالميكروويف', en: 'Microwave Dig.' },
  generic_dissolution: { ar: 'الانحلال الدوائي', en: 'Dissolution' },
  generic_hardness: { ar: 'القساوة والأبعاد', en: 'Hardness' },
  generic_friability: { ar: 'الهشاشية', en: 'Friability' },
  generic_disintegration: { ar: 'التفكك', en: 'Disintegration' },
  generic_weight_variation_balance: { ar: 'تجانس الوزن', en: 'Weight Var.' },
  generic_media_degasser: { ar: 'نازع الغازات', en: 'Degasser' },
  generic_viscometer: { ar: 'اللزوجة والريولوجيا', en: 'Viscometer' },
  generic_polarimeter: { ar: 'الاستقطاب الضوئي', en: 'Polarimeter' },
  generic_melting_point: { ar: 'نقطة الانصهار', en: 'Melting Pt.' },
  generic_particle_size: { ar: 'حجم الجسيمات', en: 'Particle Size' },
  generic_tapped_density_sieve: { ar: 'الكثافة والمناخل', en: 'Tapped / Sieve' },
  generic_vacuum_leak_tester: { ar: 'التسرب بالتفريغ', en: 'Vacuum Leak' },
  generic_cbc_hematology: { ar: 'تعداد الدم CBC', en: '5-Part CBC' },
  generic_coagulation_analyzer: { ar: 'تخثر الدم', en: 'Coagulation' },
  generic_clinical_chemistry: { ar: 'الكيمياء السريرية', en: 'Clin. Chem' },
  generic_clia_elisa_analyzer: { ar: 'المناعة CLIA', en: 'CLIA / ELISA' },
  generic_abg_ise_analyzer: { ar: 'غازات الدم ABG', en: 'ABG / ISE' },
  generic_dna_rna_extractor: { ar: 'استخلاص DNA/RNA', en: 'DNA/RNA Ext.' },
  generic_pcr_thermal_cycler: { ar: 'PCR المتدرج', en: 'Gradient PCR' },
  generic_qpcr_cycler: { ar: 'جهاز qPCR', en: 'Real-Time PCR' },
  generic_electrophoresis_system: { ar: 'الفصل الكهربائي', en: 'Electrophoresis' },
  generic_ngs_sequencer: { ar: 'التسلسل الجيني NGS', en: 'NGS Sequencer' },
  generic_nanodrop_fluorometer: { ar: 'النقاوة NanoDrop', en: 'NanoDrop / Qubit' },
  generic_sanger_sequencer: { ar: 'التسلسل سانغر 8-Cap', en: 'Sanger 8-Cap' },
  generic_urinalysis_analyzer: { ar: 'تحليل البول الآلي', en: 'Urinalysis 40x' },
  generic_blood_bank_analyzer: { ar: 'مصرف الدم Gel-Card', en: 'Blood Bank CAT' },
  generic_water_activity_meter: { ar: 'النشاط المائي aw', en: 'Water Activity' },
  generic_capillary_viscometer: { ar: 'اللزوجة الشعرية', en: 'Cap. Viscometer' },
  generic_osmometer: { ar: 'الأسمولية', en: 'Osmometer' },
  generic_powder_flow_tester: { ar: 'انسياب المساحيق', en: 'Powder Flow' },
  generic_helium_pycnometer: { ar: 'بيكنوميتر الهيليوم', en: 'He Pycnometer' },
  generic_subvisible_particle_counter: { ar: 'الجسيمات HIAC', en: 'Particle HIAC' },
  generic_torque_seal_tester: { ar: 'العزم واللحام', en: 'Torque & Peel' },
  generic_soxhlet_fat_extractor: { ar: 'استخلاص سوكسليت', en: 'Soxhlet Fat' },
  generic_turbidity_meter: { ar: 'العكارة NTU', en: 'Turbidity' },
  generic_xrf_analyzer: { ar: 'طيف XRF', en: 'ED-XRF' },
  generic_bomb_calorimeter: { ar: 'المسعر الأوكسجيني', en: 'Calorimeter' },
  generic_flash_point_tester: { ar: 'نقطة الوميض', en: 'Flash Point' },
  generic_astm_distillation: { ar: 'التقطير ASTM D86', en: 'ASTM D86 Dist' },
  generic_pour_cloud_point: { ar: 'الانسكاب والتغيم', en: 'Pour / Cloud' },
  generic_rvp_vapor_pressure: { ar: 'ضغط البخار RVP', en: 'Mini-RVP' },
  generic_octane_cetane_analyzer: { ar: 'الأوكتان والسيتان', en: 'Octane / Cetane' },
  generic_gc_ms: { ar: 'مطياف GC-MS', en: 'GC-MS Quad' },
  generic_orbital_shaker: { ar: 'الهزاز المداري', en: 'Orbital Shaker' },
  generic_steam_autoclave: { ar: 'الأوتوكلاف 121°C', en: 'Autoclave' },
  generic_dry_heat_oven: { ar: 'فرن البايروجين 250°C', en: 'Depyro Oven' },
  generic_microbial_incubator: { ar: 'حواضن التحضين', en: 'Incubators' },
  generic_colony_counter: { ar: 'عدّاد المستعمرات', en: 'Colony Counter' },
  generic_laminar_flow_cabinet: { ar: 'كابينة LAF/BSC', en: 'LAF / BSC' },
  generic_membrane_filtration_manifold: { ar: 'الترشيح الغشائي 0.45', en: 'Filtration 0.45' },
  generic_lal_endotoxin_reader: { ar: 'الذيفانات LAL', en: 'LAL Endotoxin' },
  generic_steritest_pump: { ar: 'مضخة Steritest', en: 'Steritest' },
  generic_airborne_particle_counter: { ar: 'الجسيمات الهوائية', en: 'Air Particle' },
  generic_microbial_air_sampler: { ar: 'ساحب الهواء الحي', en: 'Air Sampler' },
  generic_bi_auto_reader: { ar: 'قارئ المؤشر الحيوي', en: 'BI Reader' },
  generic_media_preparator_pourer: { ar: 'موزع الأطباق', en: 'Media Pourer' },
  generic_stomacher_homogenizer: { ar: 'مجانس Stomacher', en: 'Stomacher' },
  generic_biological_microscope: { ar: 'المجهر 1000×', en: 'Microscope 1000×' },
  generic_microbial_id_system: { ar: 'التعريف الميكروبي', en: 'Microbial ID' },
  generic_anaerobic_chamber: { ar: 'التحضين اللاهوائي', en: 'Anaerobic Chamber' },
  generic_antibiotic_zone_reader: { ar: 'قارئ المضادات <81>', en: 'Zone Reader' },
  generic_atp_bioluminometer: { ar: 'نظافة الأسطح ATP', en: 'ATP Luminometer' },
  generic_cod_reactor_photometer: { ar: 'مفاعل COD والضوئي', en: 'COD Reactor' },
  generic_bod_respirometer: { ar: 'جهاز التنفس BOD5', en: 'BOD5 System' },
  generic_jar_tester: { ar: 'الترويب Jar Test', en: 'Jar Tester' },
  generic_lc_ms_ms: { ar: 'مطياف LC-MS/MS', en: 'LC-MS/MS QQQ' },
  generic_mercury_analyzer: { ar: 'محلل الزئبق CVAFS', en: 'CVAFS Mercury' },
  generic_texture_analyzer: { ar: 'محلل القوام TPA', en: 'Texture TPA' },
  generic_rancimat_stability: { ar: 'ثبات الزيوت Rancimat', en: 'Rancimat OSI' },
  generic_fiber_analyzer: { ar: 'الألياف الخام', en: 'Crude Fiber' },
  generic_nir_food_analyzer: { ar: 'مطياف FT-NIR الغذائي', en: 'FT-NIR Food' },
  generic_headspace_gas_analyzer: { ar: 'غاز التغليف MAP', en: 'MAP O2/CO2' },
  generic_franz_diffusion_tester: { ar: 'خلايا فرانز IVRT', en: 'Franz IVRT' },
  generic_dsc_thermal_analyzer: { ar: 'المسح الحراري DSC', en: 'Modulated DSC' },
  generic_dls_zeta_analyzer: { ar: 'النانومترية DLS/Zeta', en: 'DLS & Zeta' },
  generic_filter_integrity_tester: { ar: 'سلامة الفلاتر 0.22', en: 'Filter Integrity' },
  generic_vhp_biodecontamination_unit: { ar: 'التعقيم الجاف VHP', en: 'VHP Isolator' },
};

interface InstrumentDeepDiveViewProps {
  instrument: Instrument;
  allInstruments: Instrument[];
  currentRoom?: LaboratoryRoom | null;
  onSelectInstrument: (instrumentId: string) => void;
  onBackToRoom: () => void;
  onBackTo3DRoom?: () => void;
  openedFrom3DModel?: boolean;
  language: 'ar' | 'en';
  isDarkMode: boolean;
  theme: CategoryTheme;
  onOpenComparison?: () => void;
  externalTabRequest?: { tab: 'anatomy' | 'troubleshooting'; nonce: number } | null;
}

type TabType = 'anatomy' | 'troubleshooting' | '3d_model';

// Structured common troubleshooting database with deep scientific root causes and chromatogram impacts
interface MasterTroubleCase {
  id: string;
  categoryAr: string;
  categoryEn: string;
  titleAr: string;
  titleEn: string;
  componentNameAr: string;
  componentNameEn: string;
  rootCauseAr: string;
  rootCauseEn: string;
  instrumentImpactAr: string;
  instrumentImpactEn: string;
  analyticalResultImpactAr: string;
  analyticalResultImpactEn: string;
  correctiveActionAr: string;
  correctiveActionEn: string;
  applicableTechniques: string[];
}

const MASTER_TROUBLESHOOTING_DATA: MasterTroubleCase[] = [
  {
    id: 'hplc_piston_seal_leak',
    categoryAr: 'الضغط والتدفق الهيدروليكي',
    categoryEn: 'Pressure & Hydraulic Flow',
    titleAr: 'تسريب مانع تسريب المكبس (Piston Seal Leakage)',
    titleEn: 'Reciprocating Piston Seal Degradation & Solvent Leakage',
    componentNameAr: 'مضخة المذيبات (Solvent Pump)',
    componentNameEn: 'Solvent Delivery Pump',
    rootCauseAr: 'تآكل حلقة بوليمر UHMW-PE أو PTFE بعد أكثر من 1500 ساعة ضخ أو بسبب تبلور أملاح المحاليل المنظمة الدستورية غير المغسولة خلف المكبس.',
    rootCauseEn: 'Mechanical friction wear of UHMW-PE/PTFE lip seal or salt crystal abrasion from unwashed phosphate buffer salts behind plunger.',
    instrumentImpactAr: 'هبوط غير مستقر في الضغط الهيدروليكي بنسبة 10-30 bar وتدفق قطرات مذيب من منفذ التصريف التحتي لرأس المضخة.',
    instrumentImpactEn: 'Unstable hydraulic pressure drop (10–30 bar) and audible pulsation with solvent droplets leaking from pump head wash port.',
    analyticalResultImpactAr: 'انزياح مستمر في زمن الاحتفاظ (Retention Time Drift) نحو اليمين لجميع المواد، وتغير مساحات القمم وانخفاض تكرارية العيار (RSD > 2.0%).',
    analyticalResultImpactEn: 'Systematic retention time shift toward longer times, area under peak irreproducibility, and failing USP precision acceptance (RSD > 2.0%).',
    correctiveActionAr: 'إيقاف الجريان، فك رأس المضخة المصنوع من 316L، استبدال حلقة الختم بأخرى أصلية، وغسل قضيب الياقوت بميثانول 50% وتفعيل مضخة الغسيل الخلفي المستمر.',
    correctiveActionEn: 'Depressurize, remove 316L pump head, replace worn seal with genuine UHMW-PE kit, clean sapphire plunger with 50% MeOH, and engage active seal wash.',
    applicableTechniques: ['chromatography', 'generic_hplc', 'generic_uhplc', 'generic_ic'],
  },
  {
    id: 'hplc_check_valve_air_bubble',
    categoryAr: 'الضغط والتدفق الهيدروليكي',
    categoryEn: 'Pressure & Hydraulic Flow',
    titleAr: 'فقاعة هواء عالقة في صمام عدم الرجوع (Check Valve Cavitation)',
    titleEn: 'Air Bubble Entrapment in Inlet/Outlet Check Valve',
    componentNameAr: 'صمامات عدم الرجوع الياقوتية (Check Valves)',
    componentNameEn: 'Inlet/Outlet Sapphire Check Valves',
    rootCauseAr: 'عدم تفريغ الغازات الذائبة (Degassing) من الطور المتحرك بشكل كافٍ أو تبخر المذيب أثناء تراجع المكبس مما يمنع انغلاق كرة الياقوت على مقرها الأملس.',
    rootCauseEn: 'Inadequate mobile phase degassing or cavitation during plunger intake preventing synthetic ruby ball from sealing on optical sapphire seat.',
    instrumentImpactAr: 'تذبذب دوري حاد في الضغط (Pressure Ripple > 2.5 bar) مع صوت نقر غير منتظم في رأس المضخة وتوقف تدفق السائل جزئياً.',
    instrumentImpactEn: 'Severe cyclical pressure ripple (> 2.5 bar pulsation) with irregular pumping strokes and intermittent loss of prime.',
    analyticalResultImpactAr: 'تذبذب خط القاعدة على شكل موجات جيبية دورية (Sinusoidal Baseline Noise)، وانخفاض دقة قياس الشوائب النزرة وفشل اختبار كفاءة الفصل (USP Resolution).',
    analyticalResultImpactEn: 'Cyclic sinusoidal baseline noise matching pump cycle, false peaks, and compromised USP peak resolution (Rs < 1.5).',
    correctiveActionAr: 'تفعيل نمط التطهير السريع (Purge) بمعدل تدفق 5.0 mL/min بميثانول منزوع الغازات لـ 5 دقائق لطرد الفقاعة، أو فك الصمام وتنظيفه بالموجات فوق الصوتية في IPA.',
    correctiveActionEn: 'Open purge valve and flush with degassed MeOH at 5.0 mL/min for 5 min to expel bubbles, or sonicate check valve assembly in isopropanol.',
    applicableTechniques: ['chromatography', 'generic_hplc', 'generic_uhplc', 'generic_ic'],
  },
  {
    id: 'hplc_column_frit_clogging',
    categoryAr: 'فصل وتشوه القمم الكروماتوغرافية',
    categoryEn: 'Peak Distortion & Chromatography',
    titleAr: 'انسداد الفريت أو رأس عمود الفصل (Column Inlet Frit Clogging)',
    titleEn: 'Column Inlet Frit Blockage & Stationary Phase Void',
    componentNameAr: 'عمود الفصل الكروماتوغرافي (C18 Column)',
    componentNameEn: 'Analytical Chromatographic Column',
    rootCauseAr: 'ترسب جسيمات ميكروية غير مرشحة من العينة أو تعكر الطور المتحرك، مما يسد مسامات قرص الفولاذ 316L المسامي (0.5–2 µm) عند مدخل العمود.',
    rootCauseEn: 'Accumulation of un-filtered sub-micron particulates from sample extract or precipitating mobile phase salts blocking inlet stainless steel frit.',
    instrumentImpactAr: 'ارتفاع حاد وتدريجي في ضغط النظام الكلي (System Backpressure) يتجاوز 350-400 bar مع إطلاق إنذار الضغط الزائد وإيقاف المضخة التلقائي.',
    instrumentImpactEn: 'Sharp, abnormal backpressure elevation exceeding safe limits (> 350 bar on HPLC) triggering automated high-pressure shutdown.',
    analyticalResultImpactAr: 'ظهور قمم منقسمة (Peak Splitting / Double Peaks) لجميع المكونات، وتفرطح الذيل (Peak Tailing Asymmetry > 1.8) وفقدان ملحوظ لعدد الصفائح النظرية N.',
    analyticalResultImpactEn: 'Universal peak splitting (double peaks) for all eluted compounds, severe peak tailing (T > 1.8), and catastrophic loss of theoretical plates N.',
    correctiveActionAr: 'عكس اتجاه العمود وغسله ببطء بـ 90% ماء/10% أسيتونيتريل (فقط للأعمدة التي تسمح بذلك)، واستبدال فلتر الأمان الخامل (Guard Column)، واستخدام فلتر 0.22 µm قبل الحقن دائماً.',
    correctiveActionEn: 'Reverse-flush column at low flow without detector connected (if manufacturer allows), replace guard column cartridge, and filter samples through 0.22 µm PTFE.',
    applicableTechniques: ['chromatography', 'generic_hplc', 'generic_uhplc'],
  },
  {
    id: 'hplc_rotor_seal_scratch',
    categoryAr: 'الحقن والعيّان الآلي',
    categoryEn: 'Autosampler & Injection',
    titleAr: 'تلف وخدش قرص صمام الحقن الدوار PEEK Rotor Seal',
    titleEn: 'PEEK Rotor Seal Scratch & Cross-Port Internal Leakage',
    componentNameAr: 'المحقن الآلي وصمام الحقن (Autosampler Valve)',
    componentNameEn: 'Autosampler 6-Port Injection Valve',
    rootCauseAr: 'حقن عينات تحتوي على بلورات أو حبيبات غير ذائبة تجرح السطح المصقول لقرص بوليمر PEEK أثناء دورانه السريع تحت ضغط 400 bar.',
    rootCauseEn: 'Abrasive particulates in sample scratching high-precision micro-machined PEEK rotor face during high-pressure valve switching.',
    instrumentImpactAr: 'تسرب داخلي للسائل بين منفذ حلقة العينة (Loop) ومنفذ الفضلات (Waste)، مع عدم ثبات الضغط أثناء لحظة الحقن (Switching Spike).',
    instrumentImpactEn: 'Internal bypass leakage between high-pressure ports and atmospheric waste with an audible valve drag and pressure switching spike.',
    analyticalResultImpactAr: 'تفاوت عشوائي شديد في مساحات وارتفاعات القمم (Peak Area Inconsistency)، وانخفاض ملحوظ في الحساسية وفقاعات وهمية تظهر في الكروماتوغرام.',
    analyticalResultImpactEn: 'Severe erratic peak area reproducibility (RSD > 5.0%), partial sample loss to waste, and ghost peaks due to carryover.',
    correctiveActionAr: 'فك صمام الحقن وفحص السطح تحت المجهر واستبدال قرص PEEK Rotor Seal بآخر أصلي وشد براغي العزم بمفتاح العزم المحدد (Torque Wrench).',
    correctiveActionEn: 'Disassemble valve stator, inspect under loupe, install genuine replacement PEEK/ceramic rotor seal, and torque evenly with factory tool.',
    applicableTechniques: ['chromatography', 'generic_hplc', 'generic_uhplc', 'generic_ic'],
  },
  {
    id: 'detector_lamp_aging',
    categoryAr: 'الكواشف والقياس البصري',
    categoryEn: 'Detectors & Optical Measurement',
    titleAr: 'شيخوخة واستهلاك لمبة الديوتيريوم D2 (Deuterium Lamp Aging)',
    titleEn: 'Deuterium D2 Arc Lamp Lifetime Depletion',
    componentNameAr: 'كاشف صفيف الصمامات DAD (Diode Array Detector)',
    componentNameEn: 'UV-Vis / Photodiode Array Detector',
    rootCauseAr: 'تجاوز ساعات التشغيل الافتراضية للمبة (عادة 2000 ساعة)، مما يسبب استهلاك قطب التنغستن وتناثر ذراته على الغلاف الكوارتزي وتضاؤل الشحنة البلازمية.',
    rootCauseEn: 'Exceeding rated lamp lifespan (> 2000 operational hours) causing cathode degradation, envelope solarization, and dwindling plasma intensity.',
    instrumentImpactAr: 'انخفاض شدة الطاقة الضوئية المرجعية (Reference Energy) دون 1000 counts في مجال الأطوال الموجية القصيرة (190–220 nm).',
    instrumentImpactEn: 'Severe drop in raw reference optical counts below minimum diagnostic thresholds (< 1000 counts at 210 nm) and ignition failures.',
    analyticalResultImpactAr: 'ضجيج شديد في خط القاعدة (High Baseline Noise > 0.1 mAU) وانجراف خطي مستمر، مما يرفع حد الكشف LOD وحد التعيين الكمي LOQ ويشوه قمم الشوائب.',
    analyticalResultImpactEn: 'Excessive high-frequency baseline noise, wandering baseline drift, inflated LOD/LOQ, and unacceptable signal-to-noise ratio (S/N < 10).',
    correctiveActionAr: 'استبدال لمبة D2 بلمبة كوارتزية جديدة معتمدة (مع تجنب لمس الزجاج الكوارتزي بالأصابع)، وإجراء معايرة الطول الموجي باستخدام خطوط انبعاث الديوتيريوم 486.0 nm و 656.1 nm.',
    correctiveActionEn: 'Replace with genuine pre-aligned D2 lamp (never touch quartz envelope with bare skin), reset hour counter, and run Holmium/Deuterium wavelength calibration.',
    applicableTechniques: ['chromatography', 'spectroscopy', 'generic_hplc', 'generic_uhplc', 'generic_uv_vis'],
  },
  {
    id: 'gc_septum_bleed_leak',
    categoryAr: 'كروماتوغرافيا الغاز GC',
    categoryEn: 'Gas Chromatography GC',
    titleAr: 'نزيف وتآكل حاجز الحقن المطاطي (Septum Bleed & Leakage)',
    titleEn: 'GC Inlet Septum Puncture Coring & Siloxane Bleed',
    componentNameAr: 'حاجز منفذ الحقن (GC Injection Septum)',
    componentNameEn: 'GC Split/Splitless Injector Septum',
    rootCauseAr: 'تكرار ثقب إبرة المحقن الآلي لحاجز السيليكون أكثر من 100 مرة عند درجات حرارة تتجاوز 250 °C، مما يسبب تمزق الحاجز وتحلل مركبات السيلوكسان بالحرارة.',
    rootCauseEn: 'Excessive needle punctures (> 100 injections) at high temperatures (> 250°C) causing mechanical tearing and thermal siloxane degradation.',
    instrumentImpactAr: 'انخفاض ضغط غاز التدفق (Carrier Gas Head Pressure) وفشل متحكم التدفق الإلكتروني EPC في ضبط نسبة التقسيم (Split Ratio).',
    instrumentImpactEn: 'Carrier gas head pressure leak, unstable column flow, and electronic pneumatics controller (EPC) alarm.',
    analyticalResultImpactAr: 'ظهور قمم شبحية وهمية (Ghost Peaks) ناتجة عن نزيف السيلوكسان (مجموعات m/z 207, 281)، وانخفاض ملحوظ في استرجاعية المواد المتطايرة.',
    analyticalResultImpactEn: 'Ghost peaks throughout chromatogram corresponding to cyclic siloxanes, broad solvent tails, and declining recovery of volatile analytes.',
    correctiveActionAr: 'تبريد منفذ الحقن لدرجة حرارة الغرفة، استبدال حاجز السيليكون المسبق التهيئة (Low-Bleed BTO Septum)، وتغيير الحشوة الزجاجية (Inlet Liner) وتفعيل صمام غسيل الحاجز (Septum Purge).',
    correctiveActionEn: 'Cool inlet, replace with high-temperature low-bleed BTO septum, replace de-activated glass liner, and verify 3 mL/min septum purge flow.',
    applicableTechniques: ['chromatography', 'generic_gc'],
  },
];

export const InstrumentDeepDiveView: React.FC<InstrumentDeepDiveViewProps> = React.memo(({
  instrument,
  allInstruments,
  currentRoom,
  onSelectInstrument,
  onBackToRoom,
  onBackTo3DRoom,
  openedFrom3DModel = false,
  language,
  isDarkMode,
  theme,
  onOpenComparison,
  externalTabRequest,
}) => {
  const isAr = language === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState<TabType>('anatomy');

  React.useEffect(() => {
    if (externalTabRequest) {
      setActiveTab(externalTabRequest.tab);
    }
  }, [externalTabRequest]);
  const switcherStripRef = useRef<HTMLDivElement>(null);
  const troubleFilterStripRef = useRef<HTMLDivElement>(null);
  useHorizontalSmoothScroll(switcherStripRef);
  useHorizontalSmoothScroll(troubleFilterStripRef);

  // Retrieve central gold-standard instrument record from centralized labDatabase
  const centralInstrument = useMemo(() => {
    return getCentralInstrument(instrument.id);
  }, [instrument.id]);

  // Combined dynamic components list
  const componentsList = useMemo(() => {
    if (centralInstrument && centralInstrument.components && centralInstrument.components.length > 0) {
      return centralInstrument.components;
    }
    return instrument.components;
  }, [centralInstrument, instrument.components]);

  // Currently selected component for deep inspection (defaults to first component)
  const [selectedCompId, setSelectedCompId] = useState<string>(
    componentsList[0]?.id || ''
  );

  // Sync selectedCompId when instrument changes
  React.useEffect(() => {
    if (componentsList[0]) {
      setSelectedCompId(componentsList[0].id);
    }
  }, [instrument.id, componentsList]);

  const selectedComponent = useMemo(() => {
    return (
      componentsList.find((c) => c.id === selectedCompId) ||
      componentsList[0]
    );
  }, [componentsList, selectedCompId]);

  const selectedCentralComponent = useMemo(() => {
    return centralInstrument?.components?.find((c) => c.id === selectedCompId);
  }, [centralInstrument, selectedCompId]);

  // Troubleshooting category filter
  const [troubleFilter, setTroubleFilter] = useState<string>('all');

  // Helper to infer clean category labels for legacy inline troubleshooting entries
  const inferInlineCategory = (titleEn: string, titleAr: string): { ar: string; en: string } => {
    const text = `${titleEn} ${titleAr}`.toLowerCase();
    if (
      text.includes('temp') ||
      text.includes('humid') ||
      text.includes('heat') ||
      text.includes('thermal') ||
      text.includes('cool') ||
      text.includes('uv') ||
      text.includes('photostab') ||
      text.includes('حرار') ||
      text.includes('رطوب') ||
      text.includes('إضاء') ||
      text.includes('تبريد')
    ) {
      return { ar: 'الحرارة والظروف البيئية', en: 'Thermal & Environment' };
    }
    if (
      text.includes('calib') ||
      text.includes('drift') ||
      text.includes('slope') ||
      text.includes('weight') ||
      text.includes('zero') ||
      text.includes('air') ||
      text.includes('static') ||
      text.includes('معاير') ||
      text.includes('انزياح') ||
      text.includes('وزن') ||
      text.includes('استاتيك')
    ) {
      return { ar: 'المعايرة والدقة', en: 'Calibration & Accuracy' };
    }
    if (
      text.includes('electrode') ||
      text.includes('probe') ||
      text.includes('titr') ||
      text.includes('reagent') ||
      text.includes('buffer') ||
      text.includes('sensor') ||
      text.includes('membrane') ||
      text.includes('قطب') ||
      text.includes('كاشف') ||
      text.includes('محلول') ||
      text.includes('غشاء')
    ) {
      return { ar: 'الأقطاب والكواشف', en: 'Probes & Reagents' };
    }
    return { ar: 'الميكانيك والتدفق', en: 'Mechanics & Flow' };
  };

  // Lazy-loaded 653 KB troubleshooting database: fetched strictly when Tab 2 is opened
  const [extraTroubles, setExtraTroubles] = useState<MasterTroubleCase[]>(() =>
    cachedTroubleshootingModule
      ? cachedTroubleshootingModule.getExtraInstrumentTroubles(instrument.id).map((c) => ({ ...c }))
      : []
  );

  useEffect(() => {
    if (activeTab !== 'troubleshooting') return;
    if (cachedTroubleshootingModule) {
      setExtraTroubles(
        cachedTroubleshootingModule.getExtraInstrumentTroubles(instrument.id).map((c) => ({ ...c }))
      );
      return;
    }
    let cancelled = false;
    loadTroubleshootingModule()
      .then((mod) => {
        if (!cancelled) {
          setExtraTroubles(mod.getExtraInstrumentTroubles(instrument.id).map((c) => ({ ...c })));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [activeTab, instrument.id]);

  // Master combined troubleshooting cases
  const allAvailableTroubles = useMemo(() => {
    const centralCases: MasterTroubleCase[] = (centralInstrument?.troubleshootingMatrix || []).map((c) => ({
      id: c.id,
      categoryAr: c.categoryAr,
      categoryEn: c.categoryEn,
      titleAr: c.titleAr,
      titleEn: c.titleEn,
      componentNameAr: c.affectedComponentNameAr,
      componentNameEn: c.affectedComponentNameEn,
      rootCauseAr: c.scientificRootCauseAr,
      rootCauseEn: c.scientificRootCauseEn,
      instrumentImpactAr: c.instrumentPerformanceImpactAr,
      instrumentImpactEn: c.instrumentPerformanceImpactEn,
      analyticalResultImpactAr: c.analyticalResultSymptomAr,
      analyticalResultImpactEn: c.analyticalResultSymptomEn,
      correctiveActionAr: c.correctiveActionSopAr,
      correctiveActionEn: c.correctiveActionSopEn,
      applicableTechniques: [instrument.id, 'chromatography', 'spectroscopy'],
    }));

    const instCases: MasterTroubleCase[] = (instrument.troubleshootingMatrix || []).map((c, idx) => {
      const cat = inferInlineCategory(c.faultNameEn || '', c.faultNameAr || '');
      return {
        id: `${instrument.id}_trouble_${idx}`,
        categoryAr: cat.ar,
        categoryEn: cat.en,
        titleAr: c.faultNameAr,
        titleEn: c.faultNameEn,
        componentNameAr: instrument.nameAr,
        componentNameEn: instrument.nameEn,
        rootCauseAr: c.rootCauseAr,
        rootCauseEn: c.rootCauseEn,
        instrumentImpactAr: c.analyticalImpactAr,
        instrumentImpactEn: c.analyticalImpactEn,
        analyticalResultImpactAr: c.analyticalImpactAr,
        analyticalResultImpactEn: c.analyticalImpactEn,
        correctiveActionAr: c.correctiveActionAr,
        correctiveActionEn: c.correctiveActionEn,
        applicableTechniques: [instrument.id],
      };
    });

    const generalCases = MASTER_TROUBLESHOOTING_DATA.filter(
      (item) => item.applicableTechniques.includes(instrument.id)
    );

    const merged = [...centralCases, ...instCases, ...extraTroubles, ...generalCases];
    const seen = new Set<string>();
    return merged.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [centralInstrument, extraTroubles, instrument.id, instrument.troubleshootingMatrix, instrument.nameAr, instrument.nameEn]);

  const availableTroubleCategories = useMemo(() => {
    const map = new Map<string, { id: string; ar: string; en: string }>();
    allAvailableTroubles.forEach((item) => {
      if (!map.has(item.categoryEn)) {
        map.set(item.categoryEn, { id: item.categoryEn, ar: item.categoryAr, en: item.categoryEn });
      }
    });
    return [{ id: 'all', ar: 'كافة الأعطال', en: 'All Faults' }, ...Array.from(map.values())];
  }, [allAvailableTroubles]);

  const [selectedTroubleId, setSelectedTroubleId] = useState<string>('');

  // Reset filter & sync selected trouble id when instrument or troubles update
  React.useEffect(() => {
    setTroubleFilter('all');
  }, [instrument.id]);

  React.useEffect(() => {
    if (allAvailableTroubles.length > 0) {
      setSelectedTroubleId(allAvailableTroubles[0].id);
    }
  }, [allAvailableTroubles]);

  // Filtered troubleshooting entries
  const filteredTroubles = useMemo(() => {
    if (troubleFilter === 'all') return allAvailableTroubles;
    return allAvailableTroubles.filter(
      (item) => item.categoryEn === troubleFilter || item.categoryAr === troubleFilter
    );
  }, [allAvailableTroubles, troubleFilter]);

  const activeTroubleCase = useMemo(() => {
    return (
      filteredTroubles.find((t) => t.id === selectedTroubleId) ||
      filteredTroubles[0] ||
      allAvailableTroubles[0] ||
      MASTER_TROUBLESHOOTING_DATA[0]
    );
  }, [filteredTroubles, selectedTroubleId, allAvailableTroubles]);

  // Extract material details from legacy structure if needed
  const materialsSection = useMemo(() => {
    return (selectedComponent as any)?.informationSections?.find(
      (s: any) => s.id === 'materials'
    );
  }, [selectedComponent]);

  // Render corresponding structural schematic map for the active instrument
  const renderStructuralMap = () => {
    const commonProps = {
      instrument,
      theme,
      isArabic: isAr,
      isDarkMode,
      onSelectComponent: (comp: Component) => {
        setSelectedCompId(comp.id);
        window.setTimeout(() => {
          document.getElementById('module-deep-anatomy-card')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 60);
      },
      onBackTo3D: () => {
        setActiveTab('3d_model');
      },
    };

    if (instrument.id === 'generic_hplc') {
      return <HplcStructuralMap key={instrument.id} {...commonProps} />;
    }
    if (instrument.id === 'generic_uhplc') {
      return <UhplcStructuralMap key={instrument.id} {...commonProps} />;
    }
    if (instrument.id === 'generic_gc') {
      return <GcStructuralMap key={instrument.id} {...commonProps} />;
    }
    if (instrument.id === 'generic_ic') {
      return <IcStructuralMap key={instrument.id} {...commonProps} />;
    }
    if (instrument.id === 'generic_icp') {
      return <IcpStructuralMap key={instrument.id} {...commonProps} />;
    }
    if (
      instrument.id === 'generic_uv_vis' ||
      instrument.id === 'generic_ftir' ||
      instrument.id === 'generic_aas' ||
      instrument.id === 'generic_raman' ||
      instrument.id === 'generic_mercury_analyzer' ||
      instrument.id === 'generic_nir_food_analyzer'
    ) {
      return <SpectroscopyStructuralMap key={instrument.id} {...commonProps} />;
    }
    if (
      instrument.id === 'generic_analytical_balance' ||
      instrument.id === 'generic_micro_balance' ||
      instrument.id === 'generic_precision_top_loading_balance' ||
      instrument.id === 'generic_moisture_analyzer_balance' ||
      instrument.id === 'generic_gravimetric_diluter' ||
      instrument.id === 'generic_calibration_weights'
    ) {
      return <BalanceStructuralMap key={instrument.id} {...commonProps} />;
    }
    if (
      instrument.id === 'generic_dissolution' ||
      instrument.id === 'generic_hardness' ||
      instrument.id === 'generic_viscometer' ||
      instrument.id === 'generic_particle_size' ||
      instrument.id === 'generic_disintegration' ||
      instrument.id === 'generic_friability' ||
      instrument.id === 'generic_density_refractometer' ||
      instrument.id === 'generic_melting_point' ||
      instrument.id === 'generic_weight_variation_balance' ||
      instrument.id === 'generic_media_degasser' ||
      instrument.id === 'generic_polarimeter' ||
      instrument.id === 'generic_tapped_density_sieve' ||
      instrument.id === 'generic_vacuum_leak_tester' ||
      instrument.id === 'generic_water_activity_meter' ||
      instrument.id === 'generic_capillary_viscometer' ||
      instrument.id === 'generic_osmometer' ||
      instrument.id === 'generic_powder_flow_tester' ||
      instrument.id === 'generic_helium_pycnometer' ||
      instrument.id === 'generic_subvisible_particle_counter' ||
      instrument.id === 'generic_torque_seal_tester' ||
      instrument.id === 'generic_pour_cloud_point' ||
      instrument.id === 'generic_rvp_vapor_pressure' ||
      instrument.id === 'generic_jar_tester' ||
      instrument.id === 'generic_texture_analyzer' ||
      instrument.id === 'generic_headspace_gas_analyzer'
    ) {
      return <PhysicalTestingStructuralMap key={instrument.id} {...commonProps} />;
    }

    // Sample preparation, reagent preparation, and auxiliary lab instruments
    return <SamplePrepStructuralMap key={instrument.id} {...commonProps} />;
  };

  // Owning room is already resolved by App.tsx without re-importing LABORATORIES_DATA
  const owningRoom = currentRoom;

  const roomInstruments = useMemo<Instrument[]>(() => {
    if (!owningRoom || owningRoom.assignedInstrumentIds.length === 0) {
      return [instrument];
    }
    const instById = new Map(allInstruments.map((i) => [i.id, i]));
    const resolved: Instrument[] = [];
    const seen = new Set<string>();
    for (const id of owningRoom.assignedInstrumentIds) {
      if (seen.has(id)) continue;
      seen.add(id);
      const found = instById.get(id) || (id === instrument.id ? instrument : undefined);
      if (found) resolved.push(found);
    }
    if (!seen.has(instrument.id)) {
      resolved.unshift(instrument);
    }
    return resolved.length > 0 ? resolved : [instrument];
  }, [owningRoom, allInstruments, instrument]);

  const getSwitcherLabel = (inst: Instrument): string => {
    const mapped = SHORT_SWITCHER_LABELS[inst.id];
    if (mapped) return isAr ? mapped.ar : mapped.en;
    return isAr ? inst.nameAr.split('(')[0].trim() : inst.nameEn.split('(')[0].trim();
  };

  return (
    <div className="w-full max-w-md md:max-w-5xl lg:max-w-7xl mx-auto px-4 py-6 pb-28 transition-colors duration-200 box-border overflow-x-hidden" dir={isAr ? 'rtl' : 'ltr'}>
      
      {/* 1. TOP HEADER & BREADCRUMB JUMP */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-6 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            {onBackTo3DRoom && openedFrom3DModel && (
              <button
                type="button"
                onClick={onBackTo3DRoom}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition cursor-pointer border border-teal-500 shadow-sm shadow-teal-600/20"
              >
                {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                <Box className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'رجوع لنموذج الغرفة 3D' : 'Back to 3D Room'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackToRoom}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 text-xs font-bold transition cursor-pointer border border-[#E2E8F0] dark:border-[#1E293B]"
            >
              {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              <span>{isAr ? 'الرجوع إلى الغرفة' : 'Back to Room'}</span>
            </button>
            {onBackTo3DRoom && !openedFrom3DModel && (
              <button
                type="button"
                onClick={onBackTo3DRoom}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 text-teal-700 dark:text-teal-300 text-xs font-bold transition cursor-pointer border border-teal-500/30"
              >
                <Box className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'رجوع لنموذج الغرفة 3D' : 'Back to 3D Room'}</span>
              </button>
            )}
            <span className="tech-spec-tag shiny-spec-badge">
              {isAr ? 'المستوى 4: تشريح الجهاز الدقيق' : 'Level 4: Instrument Deep Anatomy'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight break-words">
              {isAr ? instrument.nameAr : instrument.nameEn}
            </h1>
          </div>
          {/* Technical Specs & Compendial Badges Row */}
          {(() => {
            const rawTagline = (isAr ? instrument.taglineAr : instrument.taglineEn) || instrument.taglineAr || instrument.taglineEn || '';
            if (!rawTagline) return null;
            if (rawTagline.includes('•')) {
              const parts = rawTagline.split('•').map((p) => p.trim()).filter(Boolean);
              return (
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                  {parts.map((part, idx) => {
                    const hasCode = /USP|EP|BP|ISO|316L|PEEK|PTFE|\d/i.test(part);
                    return (
                      <span
                        key={idx}
                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                          hasCode
                            ? 'tech-spec-tag font-mono'
                            : 'bg-slate-100 dark:bg-[#131B2E] border-[#E2E8F0] dark:border-[#1E293B] text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {part}
                      </span>
                    );
                  })}
                </div>
              );
            }
            return (
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed break-words" dir={isAr ? 'rtl' : 'ltr'}>
                {rawTagline}
              </p>
            );
          })()}

          {isPlayableInLabCraft(instrument.id) && (
            <div className="mt-3.5">
              <a
                href={getLabCraftSimulationUrl(instrument.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="adaptive-hover-btn inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 active:bg-teal-700 text-white font-bold text-xs sm:text-sm border border-teal-500/80 shadow-md shadow-teal-600/20 transition-all"
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                <span>
                  {isAr
                    ? 'تدرّب عملياً على الجهاز (LabCraft)'
                    : 'Launch Interactive Simulation (LabCraft)'}
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-85 shrink-0" />
              </a>
            </div>
          )}
        </div>

        {/* Quick Room Instrument Switcher Pills */}
        <div className="flex flex-col gap-1.5 sm:items-end max-w-full">
          {owningRoom && (
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
              <span className="truncate">
                {isAr
                  ? `أجهزة هذه الغرفة (${roomInstruments.length}):`
                  : `Instruments in this Room (${roomInstruments.length}):`}
              </span>
            </span>
          )}
          <div
            ref={switcherStripRef}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 max-w-full"
          >
            {roomInstruments.map((inst) => {
              const isCurrent = inst.id === instrument.id;
              return (
                <button
                  key={inst.id}
                  onClick={() => onSelectInstrument(inst.id)}
                  className={`adaptive-hover-btn px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${
                    isCurrent
                      ? 'bg-teal-600 text-white shadow-md shadow-teal-600/25'
                      : 'bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {getSwitcherLabel(inst)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. THREE HIGH-CONTRAST PRIMARY TABS */}
      <div
        data-tour="inst-tabs"
        className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] mb-8 max-w-2xl mx-auto sm:mx-0"
      >
        <button
          onClick={() => setActiveTab('anatomy')}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
            activeTab === 'anatomy'
              ? 'bg-white dark:bg-[#1E293B] text-teal-600 dark:text-teal-400 shadow-sm border border-teal-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Cpu className="w-4 h-4 shrink-0 text-teal-600 dark:text-teal-400" />
          <span>{isAr ? 'المكونات ومبدأ العمل' : 'Components & Materials'}</span>
        </button>

        <button
          onClick={() => setActiveTab('troubleshooting')}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
            activeTab === 'troubleshooting'
              ? 'bg-white dark:bg-[#1E293B] text-amber-600 dark:text-amber-400 shadow-sm border border-amber-500/30'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Wrench className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>{isAr ? 'الأعطال وتأثيرها على النتائج' : 'Troubleshooting Matrix'}</span>
        </button>

        <button
          onClick={() => setActiveTab('3d_model')}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
            activeTab === '3d_model'
              ? 'bg-white dark:bg-[#1E293B] text-teal-600 dark:text-teal-400 shadow-sm border border-teal-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Box className="w-4 h-4 shrink-0 text-teal-600 dark:text-teal-400" />
          <span>
            {hasInteractive3DModel(instrument.id)
              ? isAr
                ? 'المجسم 3D التفاعلي'
                : 'Interactive 3D View'
              : isAr
                ? 'المجسم الهندسي 3D'
                : '3D Isometric Blueprint'}
          </span>
        </button>
      </div>

      {/* ========================================================
          TAB 1: COMPONENTS & ENGINEERING MATERIALS ANATOMY (FULL WIDTH)
          ======================================================== */}
      {activeTab === 'anatomy' && (
        <div className="w-full space-y-8">
          
          {/* 0. PRECISE SCIENTIFIC DEFINITION & CORE APPLICATIONS (Lazy-loaded) */}
          <Suspense
            fallback={
              <PanelSkeleton
                compact
                label={isAr ? 'جاري تحميل الملف العلمي للجهاز...' : 'LOADING SCIENTIFIC DOSSIER...'}
              />
            }
          >
            <InstrumentOverviewDossier
              instrument={instrument}
              language={language}
              isDarkMode={isDarkMode}
            />
          </Suspense>

          {/* 0.5 ANALYTICAL EQUATIONS, VARIABLE LEGEND & LIVE SUITABILITY CALCULATOR (Viewport-deferred + Lazy-loaded) */}
          <ViewportDeferredPanel
            minHeightClass="min-h-[160px]"
            fallback={
              <PanelSkeleton
                compact
                label={isAr ? 'جاري تحميل الحاسبة الدستورية...' : 'LOADING EQUATION SUITE...'}
              />
            }
          >
            <Suspense
              fallback={
                <PanelSkeleton
                  compact
                  label={isAr ? 'جاري تحميل الحاسبة الدستورية...' : 'LOADING EQUATION SUITE...'}
                />
              }
            >
              <AnalyticalEquationSuite
                instrument={instrument}
                language={language}
                isDarkMode={isDarkMode}
              />
            </Suspense>
          </ViewportDeferredPanel>

          {/* 1. INTERACTIVE STRUCTURAL ARCHITECTURE MAP (Viewport-deferred + Lazy-loaded per instrument family) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  {isAr ? 'المخطط الهيكلي التفاعلي للأجزاء والمكونات' : 'Interactive Structural Architecture Map'}
                </h3>
              </div>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {isAr ? 'تحريك وتكبير (Zoom & Pan) ونقر مباشر على الأجزاء' : 'Interactive Zoom & Pan with Direct Component Inspect'}
              </span>
            </div>

            <div
              data-tour="inst-structural-map"
              className="w-full h-[520px] sm:h-[600px] lg:h-[660px] rounded-3xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E293B] shadow-xl relative bg-[#F4F7F9] dark:bg-[#090D16] bg-blueprint-grid"
            >
              <ViewportDeferredPanel
                minHeightClass="w-full h-full"
                fallback={
                  <PanelSkeleton
                    label={isAr ? 'جاري تحميل المخطط الهيكلي التفاعلي...' : 'LOADING STRUCTURAL BLUEPRINT...'}
                  />
                }
              >
                <Suspense
                  fallback={
                    <PanelSkeleton
                      label={isAr ? 'جاري تحميل المخطط الهيكلي التفاعلي...' : 'LOADING STRUCTURAL BLUEPRINT...'}
                    />
                  }
                >
                  {renderStructuralMap()}
                </Suspense>
              </ViewportDeferredPanel>
            </div>
          </div>

          {/* B. Component Selection Grid across full width */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                {isAr ? 'أجزاء ومكونات الجهاز التفاعلية (انقر لتشريح القطعة وموادها):' : 'Interactive Modules (Click to Inspect):'}
              </span>
              <span className="tech-spec-tag shiny-spec-badge font-mono">
                <NumberTicker value={componentsList.length} /> {isAr ? 'وحدات تفصيلية' : 'Modules'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
              {componentsList.map((comp, compIdx) => {
                const isSelected = comp.id === selectedComponent?.id;
                return (
                  <button
                    key={comp.id}
                    onClick={() => setSelectedCompId(comp.id)}
                    style={{ '--stagger-index': compIdx } as React.CSSProperties}
                    className={`adaptive-hover-card clinical-stagger-item p-3.5 rounded-2xl text-start transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                      isSelected
                        ? 'bg-teal-600 text-white shadow-md shadow-teal-600/25 ring-2 ring-teal-500/50'
                        : 'bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-slate-700 dark:text-slate-300 hover:border-teal-500/40'
                    }`}
                  >
                    <div>
                      <h4 className={`text-xs sm:text-sm font-bold leading-snug break-words ${isSelected ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                        {isAr ? comp.nameAr : comp.nameEn}
                      </h4>
                      <p className={`text-[11px] leading-relaxed break-words mt-1 ${isSelected ? 'text-teal-100' : 'text-slate-500 dark:text-slate-400'}`}>
                        {isAr ? comp.subtitleAr : comp.subtitleEn}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-mono opacity-80">
                      <span>{comp.id.toUpperCase()}</span>
                      <Arrow className="w-3.5 h-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* C. Component Deep Anatomy & Materials Detail Card (Full Width) */}
          <div id="module-deep-anatomy-card" className="w-full space-y-6 scroll-mt-24">
            {selectedComponent && (
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xl space-y-6">
                
                {/* Header */}
                <div className="border-b border-slate-100 dark:border-white/10 pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="tech-spec-tag">
                        {selectedComponent.id.toUpperCase()}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {isAr ? 'عنصر فيزيائي معتمد' : 'Validated Functional Unit'}
                      </span>
                    </div>

                    {/* Quick jump to related troubleshooting button */}
                    <button
                      onClick={() => {
                        setActiveTab('troubleshooting');
                        // Pre-filter to component
                        const matched = allAvailableTroubles.find(
                          (t) =>
                            t.componentNameAr.includes(selectedComponent.nameAr.slice(0, 4)) ||
                            t.componentNameEn.toLowerCase().includes(selectedComponent.nameEn.toLowerCase().slice(0, 4))
                        );
                        if (matched) setSelectedTroubleId(matched.id);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 text-xs font-bold transition cursor-pointer self-start sm:self-auto"
                    >
                      <Wrench className="w-3.5 h-3.5" />
                      <span>{isAr ? 'أعطال هذه القطعة في مصفوفة التشخيص ←' : 'Troubleshooting for this module →'}</span>
                    </button>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {isAr ? selectedComponent.nameAr : selectedComponent.nameEn}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {isAr ? selectedComponent.descriptionAr : selectedComponent.descriptionEn}
                  </p>
                </div>

                {/* 1. مما يتألف كل جزء؟ (INTERNAL SUB-PARTS BREAKDOWN) */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'مما يتألف هذا المكون؟ (الأجزاء والميكانيكا الداخلية)' : 'Internal Sub-Assembly Breakdown'}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedCentralComponent?.subPartsListAr && selectedCentralComponent.subPartsListAr.length > 0 ? (
                      selectedCentralComponent.subPartsListAr.map((part, idx) => (
                        <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 text-xs space-y-1">
                          <span className="font-bold text-slate-900 dark:text-white block">
                            {isAr ? part.partNameAr : part.partNameEn}
                          </span>
                          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            {isAr ? part.descriptionAr : part.descriptionEn}
                          </p>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 text-xs">
                          <span className="font-bold text-slate-900 dark:text-white block mb-0.5">
                            {isAr ? 'غرفة الاحتواء الهيكلية (Module Housing)' : 'Chamber & Structural Body'}
                          </span>
                          <span className="text-slate-600 dark:text-slate-400">
                            {isAr ? 'غلاف معدني معزول ومقاوم للحرارة والرطوبة والانبعاثات الكهرومغناطيسية.' : 'Precision-cast isolated chamber shielded against electromagnetic interference.'}
                          </span>
                        </div>
                        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 text-xs">
                          <span className="font-bold text-slate-900 dark:text-white block mb-0.5">
                            {isAr ? 'المجسات الإلكترونية والمتحكمات (Sensors & Firmware)' : 'Optoelectronic & Pressure Sensors'}
                          </span>
                          <span className="text-slate-600 dark:text-slate-400">
                            {isAr ? 'حساسات ضغط بيزومترية أو ألياف بصرية ترسل قراءات التدفق والحرارة للمعالج.' : 'Piezoelectric pressure transducers and optical feedback sensors.'}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* 2. المادة المصنوع منها ولماذا اختيرت؟ (MATERIALS SCIENCE RATIONALE) */}
                <div className="p-5 rounded-3xl bg-gradient-to-br from-sky-500/10 via-teal-500/5 to-slate-50 dark:to-white/5 border border-sky-500/20 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'المواد المصنوع منها ولماذا اختيرت؟ (Materials Science & Rationale)' : 'Engineering Materials & Selection Rationale'}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isAr
                      ? 'لا تُستخدم المواد المخبرية عشوائياً؛ كل مادة تخضع لاختبارات توافق كيميائي وميكانيكي صارمة وفق المعايير الدستورية:'
                      : 'Materials are engineered to satisfy stringent mechanical strength, chemical inertness, and optical transparency standards:'}
                  </p>

                  <div className="space-y-2.5">
                    {selectedCentralComponent?.materialsEngineered && selectedCentralComponent.materialsEngineered.length > 0 ? (
                      <div className="grid grid-cols-1 gap-3">
                        {selectedCentralComponent.materialsEngineered.map((mat, idx) => (
                          <div key={idx} className="p-4 rounded-2xl bg-white/80 dark:bg-black/25 border border-sky-500/20 shadow-xs space-y-2 text-xs">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                                  {isAr ? mat.materialNameAr : mat.materialNameEn}
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-600 dark:text-teal-400 font-mono text-[10px] font-bold uppercase">
                                  {mat.category}
                                </span>
                                {mat.maxPressureOrTemp && (
                                  <span className="px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-400 font-mono text-[10px] font-bold">
                                    {mat.maxPressureOrTemp}
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                              <strong className="text-slate-900 dark:text-white font-medium">{isAr ? 'سبب الاختيار الدستوري: ' : 'Pharmacopeial Rationale: '}</strong>
                              {isAr ? mat.selectionRationaleAr : mat.selectionRationaleEn}
                            </div>

                            <div className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed pt-1.5 border-t border-slate-100 dark:border-white/5">
                              <strong className="text-slate-600 dark:text-slate-300 font-medium">{isAr ? 'الخمول والتوافق الكيميائي: ' : 'Chemical Inertness: '}</strong>
                              {isAr ? mat.chemicalInertnessAr : mat.chemicalInertnessEn}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : materialsSection ? (
                      (isAr ? materialsSection.bulletPointsAr : materialsSection.bulletPointsEn)?.map((point: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-2 text-xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-slate-700 dark:text-slate-200 font-medium">{point}</span>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="flex items-start gap-2 text-xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-slate-700 dark:text-slate-200 font-medium">
                            {isAr
                              ? 'ستانلس ستيل 316L مصقول كهربائياً (Electropolished 316L): مقاوم للضغوط الهيدروليكية الفائقة (حتى 600 bar) مع خمول تام يمنع امتزاز البروتينات والمركبات الدوائية.'
                              : 'Electropolished 316L Stainless Steel: Resists 600 bar hydraulic pressure with passivation preventing protein/drug adsorption.'}
                          </span>
                        </div>
                        <div className="flex items-start gap-2 text-xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-slate-700 dark:text-slate-200 font-medium">
                            {isAr
                              ? 'بوليمر PEEK عالي النقاوة: خامل كيميائياً بنسبة 100% في المدى الكامل (pH 0–14) وخالٍ تماماً من المعادن لمنع تسميم العينات الحيوية.'
                              : 'High-Purity PEEK: Biocompatible, completely metal-free inert polymer across the entire pH 0–14 spectrum.'}
                          </span>
                        </div>
                        <div className="flex items-start gap-2 text-xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-slate-700 dark:text-slate-200 font-medium">
                            {isAr
                              ? 'الكوارتز المصهور فائق النقاوة (Synthetic Fused Quartz): نفاذية ضوئية بنسبة 99% في مجال الأشعة فوق البنفسجية العميقة UV وصولاً إلى 190 nm.'
                              : 'Synthetic Fused Quartz (Suprasil): 99% optical transmittance down to 190 nm UV without baseline absorbance cutoff.'}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* 3. كيف تتكامل الأجزاء وتعمل معاً؟ (SYSTEM SYNERGY) */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <Activity className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'كيف تتكامل الأجزاء وتعمل معاً؟ (التكامل الهيدروليكي والفيزيائي)' : 'System Synergy & Operational Flow'}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 rounded-2xl p-4">
                    {selectedCentralComponent?.systemSynergyAr
                      ? (isAr ? selectedCentralComponent.systemSynergyAr : selectedCentralComponent.systemSynergyEn)
                      : (isAr
                          ? `يستقبل هذا المكون (${selectedComponent.nameAr}) السوائل أو الإشارات من المرحلة السابقة، ويقوم بمعايرتها بدقة متناهية تحت تحكم المعالج الدقيق لضمان تغذية المرحلة اللاحقة بدون أي ارتداد ضغطي أو تشوه في خط الأساس، مما يضمن كفاءة فصل كروماتوغرافي تتوافق مع اشتراطات USP <621>.`
                          : `This module (${selectedComponent.nameEn}) synchronizes with upstream fluidic/optical modules to condition flow rate, temperature, or wavelength before delivering analytes to downstream detection cells without signal distortion.`)}
                  </p>
                </div>

              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================
          TAB 2: INTERACTIVE TROUBLESHOOTING MATRIX (تشخيص الأعطال)
          ======================================================== */}
      {activeTab === 'troubleshooting' && (
        <div className="space-y-6">
          
          {/* Header & Category Filters */}
          <div
            data-tour={!instrumentSupportsFaultCurve(instrument.id) ? 'inst-fault-simulator' : undefined}
            className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider font-mono">
                    {isAr ? 'أداة التشخيص المخبري التفاعلية' : 'Interactive Lab Diagnostic Engine'}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {isAr ? 'مصفوفة الأعطال الشائعة وتأثيرها على النتيجة التحليلية' : 'Failure Modes & Analytical Result Impact'}
                </h3>
              </div>

              {/* Dynamic Symptom Category Chips */}
              <div
                ref={troubleFilterStripRef}
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1"
              >
                {availableTroubleCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setTroubleFilter(cat.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                      troubleFilter === cat.id
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-white/5 border border-[#E2E8F0] dark:border-[#1E293B] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isAr ? cat.ar : cat.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Select Fault Pill selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2 border-t border-slate-100 dark:border-white/5">
              {filteredTroubles.map((trouble) => {
                const isSelected = trouble.id === activeTroubleCase.id;
                return (
                  <button
                    key={trouble.id}
                    onClick={() => setSelectedTroubleId(trouble.id)}
                    className={`adaptive-hover-card p-3 rounded-2xl text-start transition cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-amber-500/15 border-2 border-amber-500 text-amber-900 dark:text-amber-100 font-bold'
                        : 'bg-slate-50 dark:bg-white/5 border border-[#E2E8F0] dark:border-[#1E293B] text-slate-700 dark:text-slate-300 hover:border-amber-500/40'
                    }`}
                  >
                    <span className="text-xs leading-snug break-words">{isAr ? trouble.titleAr : trouble.titleEn}</span>
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* INTERACTIVE FAULT CURVE MORPHING SIMULATOR (Lazy-loaded strictly when Troubleshooting tab is active) */}
          {activeTroubleCase && instrumentSupportsFaultCurve(instrument.id) && (
            <div data-tour="inst-fault-simulator">
              <Suspense
                fallback={
                  <PanelSkeleton
                    compact
                    label={isAr ? 'جاري تحميل محاكي الأعطال والمنحنيات...' : 'LOADING FAULT CURVE SIMULATOR...'}
                  />
                }
              >
                <FaultCurveSimulator
                  faultId={activeTroubleCase.id}
                  faultTitleAr={activeTroubleCase.titleAr}
                  faultTitleEn={activeTroubleCase.titleEn}
                  instrumentId={instrument.id}
                  instrumentNameAr={instrument.nameAr}
                  instrumentNameEn={instrument.nameEn}
                  language={language}
                />
              </Suspense>
            </div>
          )}

          {/* FOUR STRUCTURED CLINICAL DIAGNOSTIC PANELS */}
          {activeTroubleCase && (
            <div
              key={activeTroubleCase.id}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
            >
              
              {/* PANEL 1: ROOT CAUSE */}
              <SpotlightCard
                staggerIndex={0}
                spotlightColor="rgba(244, 63, 94, 0.14)"
                spotlightBorderColor="rgba(244, 63, 94, 0.45)"
                className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xs space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">1. ROOT CAUSE</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'السبب العلمي الدقيق وراء العطل' : 'Scientific & Physical Root Cause'}
                    </h4>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-white/5 border border-[#E2E8F0] dark:border-[#1E293B] rounded-2xl p-3.5">
                  {isAr ? activeTroubleCase.rootCauseAr : activeTroubleCase.rootCauseEn}
                </p>
              </SpotlightCard>

              {/* PANEL 2: INSTRUMENT PERFORMANCE IMPACT */}
              <SpotlightCard
                staggerIndex={1}
                spotlightColor="rgba(245, 158, 11, 0.14)"
                spotlightBorderColor="rgba(245, 158, 11, 0.45)"
                className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xs space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">2. SYSTEM IMPACT</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'كيف يؤثر العطل على أداء الجهاز الميكانيكي؟' : 'Impact on Instrument Mechanics'}
                    </h4>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-white/5 border border-[#E2E8F0] dark:border-[#1E293B] rounded-2xl p-3.5">
                  {isAr ? activeTroubleCase.instrumentImpactAr : activeTroubleCase.instrumentImpactEn}
                </p>
              </SpotlightCard>

              {/* PANEL 3: ANALYTICAL RESULT / CHROMATOGRAM IMPACT */}
              <SpotlightCard
                staggerIndex={2}
                spotlightColor="rgba(245, 158, 11, 0.18)"
                spotlightBorderColor="rgba(245, 158, 11, 0.55)"
                className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#131B2E] border border-amber-500/25 shadow-xs space-y-2.5 bg-gradient-to-br from-amber-500/5 to-transparent"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-amber-600 dark:text-amber-400 block font-mono font-bold">3. ANALYTICAL RESULT SYMPTOM</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'كيف يظهر الخطأ في النتيجة النهائية للتحليل؟' : 'Chromatogram & Assay Symptoms'}
                    </h4>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-white/80 dark:bg-black/20 border border-amber-500/20 rounded-2xl p-3.5 font-medium">
                  {isAr ? activeTroubleCase.analyticalResultImpactAr : activeTroubleCase.analyticalResultImpactEn}
                </p>
              </SpotlightCard>

              {/* PANEL 4: CORRECTIVE ACTION PROTOCOL */}
              <SpotlightCard
                staggerIndex={3}
                spotlightColor="rgba(13, 148, 136, 0.16)"
                spotlightBorderColor="rgba(20, 184, 166, 0.55)"
                className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#131B2E] border border-teal-500/25 shadow-xs space-y-2.5 bg-gradient-to-br from-teal-500/5 to-transparent"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-teal-500/15 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                    <FileCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-teal-600 dark:text-teal-400 block font-mono font-bold">4. CORRECTIVE ACTION SOP</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'بروتوكول وطريقة الإصلاح المعتمدة (SOP)' : 'Standard Maintenance & Corrective SOP'}
                    </h4>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-white/80 dark:bg-black/20 border border-teal-500/20 rounded-2xl p-3.5 font-medium">
                  {isAr ? activeTroubleCase.correctiveActionAr : activeTroubleCase.correctiveActionEn}
                </p>
              </SpotlightCard>

            </div>
          )}

        </div>
      )}

      {/* ========================================================
          TAB 3: SHARED THREE.JS 3D VIEWER (registered instruments) OR ISOMETRIC 2D SVG BLUEPRINT (fallback)
          ======================================================== */}
      {activeTab === '3d_model' && (
        <div
          className={`w-full rounded-3xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E293B] shadow-lg relative bg-[#F4F7F9] dark:bg-[#090D16] ${
            hasInteractive3DModel(instrument.id)
              ? 'h-[540px] sm:h-[600px] lg:h-[72dvh] lg:min-h-[580px]'
              : 'min-h-[580px] lg:h-[72dvh]'
          }`}
        >
          <Suspense fallback={<Modal3DSkeleton isAr={isAr} />}>
            {hasInteractive3DModel(instrument.id) ? (
              <InteractiveInstrument3DViewer
                key={instrument.id}
                instrumentId={instrument.id}
                instrumentNameAr={instrument.nameAr}
                instrumentNameEn={instrument.nameEn}
                isArabic={isAr}
                isDarkMode={isDarkMode}
                onEnterStructuralView={() => setActiveTab('anatomy')}
              />
            ) : (
              <IsometricInstrumentViewer
                key={instrument.id}
                instrument={instrument}
                allInstruments={allInstruments}
                theme={theme}
                isArabic={isAr}
                isDarkMode={isDarkMode}
                onEnterStructuralView={() => setActiveTab('anatomy')}
                onSelectInstrument={onSelectInstrument}
                onOpenAdmin={() => {}}
              />
            )}
          </Suspense>
        </div>
      )}

    </div>
  );
});
