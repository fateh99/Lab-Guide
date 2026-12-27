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
  MapPin,
  LayoutGrid,
  X,
} from 'lucide-react';
import { Instrument, Component, CategoryTheme, TroubleshootingEntry } from '../types/models';
import { isPlayableInLabCraft, getLabCraftSimulationUrl } from '../config/labcraftLink';
import { getCentralInstrument } from '../data/labDatabase';
import { useHorizontalSmoothScroll } from '../hooks/useMotionPrimitives';
import { NumberTicker, SpotlightCard } from './MotionPrimitives';
import { instrumentSupportsFaultCurve } from '../utils/faultCurveSupport';
import { hasInteractive3DModel } from '../utils/instrument3DRegistry';
import { BESPOKE_STRUCTURAL_MAP_IDS, classifySchematicArchetype } from '../utils/schematicArchetype';
import { LaboratoryRoom } from '../types/laboratoryModels';
import { Modal3DSkeleton, PanelSkeleton } from './SuspenseFallback';
import { RichScientificText, BidiText } from './RichScientificText';
import { BackToTopButton, scrollPageToTop } from './BackToTopButton';

const EXPLICIT_SAFETY_REGEX =
  /(خطر|سلامة|حروق|حارق|سام|تسمم|انفجار|صدمة|كهربائ|إشعاع|قابل للاشتعال|أبخرة ضارة|تسرب غاز|hazard|safety|toxic|explosion|flammable|corrosive|electric shock|burn|radiation|high voltage|biohazard)/i;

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
  activeClassName?: string;
  rootMargin?: string;
}> = ({ children, fallback, minHeightClass = 'min-h-[140px]', activeClassName, rootMargin = '280px' }) => {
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
    <div ref={hostRef} className={shouldRender ? activeClassName : minHeightClass}>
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
const SchematicArchetypeViewer = lazy(() =>
  import('./SchematicArchetypeViewer').then((m) => ({ default: m.SchematicArchetypeViewer }))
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
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const rootContainerRef = useRef<HTMLDivElement>(null);
  const troubleFilterStripRef = useRef<HTMLDivElement>(null);
  useHorizontalSmoothScroll(switcherStripRef);
  useHorizontalSmoothScroll(troubleFilterStripRef);

  const [isRoomSheetOpen, setIsRoomSheetOpen] = useState<boolean>(false);
  const [stripFade, setStripFade] = useState<{ start: boolean; end: boolean }>({
    start: false,
    end: false,
  });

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
        setActiveTab('3d_model');
        window.setTimeout(() => {
          document.getElementById('module-deep-anatomy-card')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 120);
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
    // All other 112 instruments use the interactive Hybrid SVG+HTML Archetype Schematic Engine
    return <SchematicArchetypeViewer key={instrument.id} {...commonProps} />;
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

  const currentRoomIndex = useMemo(
    () => roomInstruments.findIndex((i) => i.id === instrument.id),
    [roomInstruments, instrument.id]
  );
  const prevRoomInstrument = currentRoomIndex > 0 ? roomInstruments[currentRoomIndex - 1] : null;
  const nextRoomInstrument =
    currentRoomIndex >= 0 && currentRoomIndex < roomInstruments.length - 1
      ? roomInstruments[currentRoomIndex + 1]
      : null;

  const roomContextTitle = useMemo(() => {
    const rawName = owningRoom ? (isAr ? owningRoom.nameAr : owningRoom.nameEn).trim() : '';
    if (!rawName) {
      return isAr ? 'أجهزة هذه الغرفة' : 'Instruments in this Room';
    }
    if (isAr) {
      return /^غرفة\b/.test(rawName) ? `داخل ${rawName}` : `داخل غرفة ${rawName}`;
    }
    return /\broom\b/i.test(rawName) ? `Inside ${rawName}` : `Inside ${rawName} Room`;
  }, [owningRoom, isAr]);

  const scrollToPageTop = () => {
    scrollPageToTop(rootContainerRef.current);
  };

  const handleRoomInstrumentSwitch = (targetId: string, options?: { scrollTop?: boolean }) => {
    if (targetId === instrument.id) {
      setIsRoomSheetOpen(false);
      return;
    }
    setIsRoomSheetOpen(false);
    onSelectInstrument(targetId);
    if (options?.scrollTop) {
      scrollToPageTop();
    }
  };

  // Track horizontal strip edges accurately across both LTR and RTL browsers
  useEffect(() => {
    const el = switcherStripRef.current;
    if (!el) return;

    const updateFadeState = () => {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      if (maxScroll <= 4) {
        setStripFade({ start: false, end: false });
        return;
      }
      const distFromStart = Math.abs(el.scrollLeft);
      const nextStart = distFromStart > 4;
      const nextEnd = distFromStart < maxScroll - 4;
      setStripFade((prev) =>
        prev.start === nextStart && prev.end === nextEnd ? prev : { start: nextStart, end: nextEnd }
      );
    };

    updateFadeState();
    el.addEventListener('scroll', updateFadeState, { passive: true });
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateFadeState);
      resizeObserver.observe(el);
    } else {
      window.addEventListener('resize', updateFadeState);
    }

    return () => {
      el.removeEventListener('scroll', updateFadeState);
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener('resize', updateFadeState);
      }
    };
  }, [roomInstruments.length, language]);

  // Smoothly center active chip inside the switcher strip whenever instrument changes
  useEffect(() => {
    const activeChip = chipRefs.current[instrument.id];
    if (!activeChip || typeof activeChip.scrollIntoView !== 'function') return;
    const rafId = window.requestAnimationFrame(() => {
      try {
        activeChip.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      } catch {
        // Fallback for older browsers without smooth scroll options
        activeChip.scrollIntoView();
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [instrument.id, roomInstruments.length]);

  // Close room instruments bottom sheet on Escape
  useEffect(() => {
    if (!isRoomSheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsRoomSheetOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isRoomSheetOpen]);

  const PrevChevron = isAr ? ChevronRight : ChevronLeft;
  const NextChevron = isAr ? ChevronLeft : ChevronRight;

  return (
    <div
      ref={rootContainerRef}
      className="w-full max-w-md md:max-w-5xl lg:max-w-7xl mx-auto px-4 py-6 pb-28 transition-colors duration-200 box-border overflow-x-hidden"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      
      {/* 1. BACK BUTTONS ROW */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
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

      {/* 1.5 DEDICATED ROOM SWITCHER CARD (Anchored directly beneath back buttons, above device title) */}
      {owningRoom && roomInstruments.length > 0 && (
        <section
          aria-label={roomContextTitle}
          className="mb-5 rounded-2xl border border-teal-500/30 dark:border-teal-400/25 bg-gradient-to-br from-teal-50/90 via-white to-cyan-50/65 dark:from-[#0E1B29] dark:via-[#111D30] dark:to-[#0C1926] p-3 sm:p-4 shadow-sm shadow-teal-900/5 dark:shadow-black/25"
        >
          {/* Card Header: Room Identity + Clickable Position Counter ("1 / 9 · عرض الكل") */}
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-lg bg-teal-500/15 dark:bg-teal-400/15 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0">
                <span className="block text-xs sm:text-[13px] font-extrabold text-slate-900 dark:text-white truncate">
                  {roomContextTitle}
                </span>
              </div>
            </div>

            {roomInstruments.length > 1 ? (
              <button
                type="button"
                onClick={() => setIsRoomSheetOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-[#162236] border border-teal-500/30 dark:border-teal-400/30 hover:border-teal-500 text-[11px] font-bold text-slate-700 dark:text-slate-200 shadow-xs transition cursor-pointer shrink-0"
              >
                <span className="font-mono tabular-nums font-black text-teal-700 dark:text-teal-300">
                  {currentRoomIndex >= 0 ? currentRoomIndex + 1 : 1} / {roomInstruments.length}
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                <span>{isAr ? 'عرض الكل' : 'View all'}</span>
                <LayoutGrid className="w-3 h-3 text-teal-600 dark:text-teal-400 shrink-0" />
              </button>
            ) : (
              <span className="font-mono tabular-nums text-[11px] font-bold text-teal-700 dark:text-teal-300 px-2 py-0.5 rounded-lg bg-teal-500/10 shrink-0">
                1 / 1
              </span>
            )}
          </div>

          {/* Horizontal Instrument Switcher Strip with Prev/Next Arrows & Edge Fade Gradients */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {roomInstruments.length > 1 && (
              <button
                type="button"
                disabled={!prevRoomInstrument}
                onClick={() => prevRoomInstrument && handleRoomInstrumentSwitch(prevRoomInstrument.id)}
                aria-label={isAr ? 'الجهاز السابق في الغرفة' : 'Previous instrument in room'}
                title={
                  prevRoomInstrument
                    ? `${isAr ? 'السابق' : 'Previous'}: ${getSwitcherLabel(prevRoomInstrument)}`
                    : isAr
                      ? 'أول جهاز في الغرفة'
                      : 'First instrument in room'
                }
                className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl bg-white dark:bg-[#162236] border border-teal-500/30 dark:border-teal-400/25 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-500/15 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center shadow-xs transition cursor-pointer"
              >
                <PrevChevron className="w-4 h-4" />
              </button>
            )}

            <div className="relative flex-1 min-w-0">
              {/* Leading (inline-start) fade gradient */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 bottom-0 start-0 w-8 sm:w-12 z-10 transition-opacity duration-200 ${
                  isAr
                    ? 'bg-gradient-to-l from-teal-50 via-teal-50/85 to-transparent dark:from-[#0E1B29] dark:via-[#0E1B29]/85 dark:to-transparent'
                    : 'bg-gradient-to-r from-teal-50 via-teal-50/85 to-transparent dark:from-[#0E1B29] dark:via-[#0E1B29]/85 dark:to-transparent'
                } ${stripFade.start ? 'opacity-100' : 'opacity-0'}`}
              />

              <div
                ref={switcherStripRef}
                className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-0.5 scroll-smooth"
              >
                {roomInstruments.map((inst, idx) => {
                  const isCurrent = inst.id === instrument.id;
                  return (
                    <button
                      key={inst.id}
                      type="button"
                      ref={(el) => {
                        chipRefs.current[inst.id] = el;
                      }}
                      aria-current={isCurrent ? 'true' : undefined}
                      onClick={() => handleRoomInstrumentSwitch(inst.id)}
                      className={`adaptive-hover-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${
                        isCurrent
                          ? 'bg-teal-600 text-white border border-teal-600 shadow-md shadow-teal-600/25 ring-2 ring-teal-500/25'
                          : 'bg-white dark:bg-[#162236] border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:border-teal-500/50 hover:text-teal-700 dark:hover:text-teal-300 shadow-xs'
                      }`}
                    >
                      <span
                        className={`font-mono tabular-nums text-[10px] font-black px-1.5 py-0.5 rounded-md leading-none ${
                          isCurrent
                            ? 'bg-white/20 text-white'
                            : 'bg-teal-500/10 text-teal-700 dark:text-teal-300'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span>
                        <BidiText text={getSwitcherLabel(inst)} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Trailing (inline-end) fade gradient */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 bottom-0 end-0 w-8 sm:w-12 z-10 transition-opacity duration-200 ${
                  isAr
                    ? 'bg-gradient-to-r from-cyan-50 via-cyan-50/85 to-transparent dark:from-[#0C1926] dark:via-[#0C1926]/85 dark:to-transparent'
                    : 'bg-gradient-to-l from-cyan-50 via-cyan-50/85 to-transparent dark:from-[#0C1926] dark:via-[#0C1926]/85 dark:to-transparent'
                } ${stripFade.end ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>

            {roomInstruments.length > 1 && (
              <button
                type="button"
                disabled={!nextRoomInstrument}
                onClick={() => nextRoomInstrument && handleRoomInstrumentSwitch(nextRoomInstrument.id)}
                aria-label={isAr ? 'الجهاز التالي في الغرفة' : 'Next instrument in room'}
                title={
                  nextRoomInstrument
                    ? `${isAr ? 'التالي' : 'Next'}: ${getSwitcherLabel(nextRoomInstrument)}`
                    : isAr
                      ? 'آخر جهاز في الغرفة'
                      : 'Last instrument in room'
                }
                className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl bg-white dark:bg-[#162236] border border-teal-500/30 dark:border-teal-400/25 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-500/15 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center shadow-xs transition cursor-pointer"
              >
                <NextChevron className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>
      )}

      {/* 1.8 INSTRUMENT TITLE & COMPENDIAL BADGES */}
      <div className="mb-5 pb-5 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex-1 min-w-0">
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
      </div>

      {/* 2. THREE HIGH-CONTRAST PRIMARY TABS: (1) Overview & Principle -> (2) 3D & Components -> (3) Faults & Impact */}
      <div
        data-tour="inst-tabs"
        className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] mb-7 max-w-2xl mx-auto sm:mx-0"
      >
        <button
          type="button"
          onClick={() => setActiveTab('anatomy')}
          className={`py-2.5 px-2 sm:px-3 rounded-xl text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition cursor-pointer ${
            activeTab === 'anatomy'
              ? 'bg-white dark:bg-[#1E293B] text-teal-600 dark:text-teal-400 shadow-sm border border-teal-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <FlaskConical className="w-4 h-4 shrink-0 text-teal-600 dark:text-teal-400" />
          <span className="leading-tight text-center">{isAr ? 'التعريف ومبدأ العمل' : 'Overview & Principle'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('3d_model')}
          className={`py-2.5 px-2 sm:px-3 rounded-xl text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition cursor-pointer ${
            activeTab === '3d_model'
              ? 'bg-white dark:bg-[#1E293B] text-teal-600 dark:text-teal-400 shadow-sm border border-teal-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Box className="w-4 h-4 shrink-0 text-teal-600 dark:text-teal-400" />
          <span className="leading-tight text-center">{isAr ? 'المجسم 3D والمكونات' : '3D & Components'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('troubleshooting')}
          className={`py-2.5 px-2 sm:px-3 rounded-xl text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition cursor-pointer ${
            activeTab === 'troubleshooting'
              ? 'bg-white dark:bg-[#1E293B] text-amber-600 dark:text-amber-400 shadow-sm border border-amber-500/30'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Wrench className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <span className="leading-tight text-center">{isAr ? 'الأعطال وتأثيرها على النتائج' : 'Faults & Impact'}</span>
        </button>
      </div>

      {/* ========================================================
          TAB 1: COMPONENTS & ENGINEERING MATERIALS ANATOMY (FULL WIDTH)
          ======================================================== */}
      {activeTab === 'anatomy' && (
        <div key={instrument.id} className="w-full space-y-8 clinical-stagger-item">
          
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
                {BESPOKE_STRUCTURAL_MAP_IDS.has(instrument.id)
                  ? isAr
                    ? 'تحريك وتكبير (Zoom & Pan) ونقر مباشر على الأجزاء'
                    : 'Interactive Zoom & Pan with Direct Component Inspect'
                  : isAr
                  ? 'انقر على أي مرحلة لاستعراض وظيفتها ومواصفاتها'
                  : 'Tap any stage to inspect its role & specs'}
              </span>
            </div>

            <div
              data-tour="inst-structural-map"
              className="w-full h-[560px] sm:h-[600px] lg:h-[660px] rounded-3xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E293B] shadow-xl relative bg-[#F4F7F9] dark:bg-[#090D16] bg-blueprint-grid"
            >
              <ViewportDeferredPanel
                minHeightClass="w-full h-full"
                activeClassName="w-full h-full"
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
        </div>
      )}

      {/* ========================================================
          TAB 2: 3D MODEL & INSTRUMENT COMPONENTS (3D Viewer above, Components ALWAYS rendered outside WebGL boundary)
          ======================================================== */}
      {activeTab === '3d_model' && (
        <div className="w-full space-y-6">
          {/* (A) Interactive 3D Viewer (or Isometric SVG Blueprint fallback) */}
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
                  onEnterStructuralView={() => {
                    document.getElementById('module-deep-anatomy-card')?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }}
                />
              ) : (
                <IsometricInstrumentViewer
                  key={instrument.id}
                  instrument={instrument}
                  allInstruments={allInstruments}
                  theme={theme}
                  isArabic={isAr}
                  isDarkMode={isDarkMode}
                  onEnterStructuralView={() => {
                    document.getElementById('module-deep-anatomy-card')?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }}
                  onSelectInstrument={onSelectInstrument}
                  onOpenAdmin={() => {}}
                />
              )}
            </Suspense>
          </div>

          {/* (B) Instrument Components Grid — OUTSIDE WebGL/Suspense boundary so it renders instantly even if 3D is loading or fails */}
          <section
            aria-label={isAr ? 'مكونات الجهاز' : 'Instrument Components'}
            className="w-full space-y-6 clinical-stagger-item"
          >
            <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-teal-500/12 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                    <Cpu className="w-4 h-4" />
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                    {isAr ? 'مكونات الجهاز' : 'Instrument Components'}
                  </h3>
                </div>
                <span className="tech-spec-tag shiny-spec-badge font-mono shrink-0">
                  <NumberTicker value={componentsList.length} /> {isAr ? 'وحدات تفصيلية' : 'Modules'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                {componentsList.map((comp, compIdx) => {
                  const isSelected = comp.id === selectedComponent?.id;
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => {
                        setSelectedCompId(comp.id);
                        window.setTimeout(() => {
                          document.getElementById('module-deep-anatomy-card')?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                        }, 40);
                      }}
                      style={{ '--stagger-index': compIdx } as React.CSSProperties}
                      className={`adaptive-hover-card clinical-stagger-item p-3.5 rounded-2xl text-start transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                        isSelected
                          ? 'bg-teal-600 text-white shadow-md shadow-teal-600/25 ring-2 ring-teal-500/50'
                          : 'bg-slate-50/80 dark:bg-[#0E1729] border border-[#E2E8F0] dark:border-[#1E293B] text-slate-700 dark:text-slate-300 hover:border-teal-500/40'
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
                        <span className="truncate">{comp.id.toUpperCase()}</span>
                        <Arrow className="w-3.5 h-3.5 shrink-0" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* (C) Selected Component Deep Anatomy & Engineering Materials Detail Card */}
            <div id="module-deep-anatomy-card" className="w-full space-y-6 scroll-mt-24">
              {selectedComponent && (
                <div className="p-5 sm:p-7 rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xl space-y-6">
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

                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('troubleshooting');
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
                      <BidiText text={isAr ? selectedComponent.nameAr : selectedComponent.nameEn} />
                    </h2>
                    <p className={`text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-2 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                      <RichScientificText
                        text={isAr ? selectedComponent.descriptionAr : selectedComponent.descriptionEn}
                        isAr={isAr}
                        maxStandardBadges={3}
                        maxNumericHighlights={4}
                      />
                    </p>
                  </div>

                  {/* Internal Sub-Assembly Breakdown */}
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
                              <BidiText text={isAr ? part.partNameAr : part.partNameEn} />
                            </span>
                            <p className={`text-slate-700 dark:text-slate-300 ${isAr ? 'leading-6' : 'leading-relaxed'}`}>
                              <RichScientificText
                                text={isAr ? part.descriptionAr : part.descriptionEn}
                                isAr={isAr}
                                maxStandardBadges={2}
                                maxNumericHighlights={3}
                              />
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

                  {/* Engineering Materials Rationale */}
                  <div className="p-5 rounded-3xl bg-gradient-to-br from-sky-500/8 via-teal-500/5 to-slate-50 dark:to-white/5 border border-sky-500/20 border-s-4 border-s-teal-600/65 dark:border-s-teal-400/65 space-y-3">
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
                                    <BidiText text={isAr ? mat.materialNameAr : mat.materialNameEn} />
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <bdi dir="ltr" className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-600 dark:text-teal-400 font-mono text-[10px] font-bold uppercase [unicode-bidi:isolate]">
                                    {mat.category}
                                  </bdi>
                                  {mat.maxPressureOrTemp && (
                                    <bdi dir="ltr" className="px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-400 font-mono text-[10px] font-bold tabular-nums [unicode-bidi:isolate]">
                                      {mat.maxPressureOrTemp}
                                    </bdi>
                                  )}
                                </div>
                              </div>

                              <div className={`text-slate-700 dark:text-slate-300 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                                <strong className="text-slate-900 dark:text-slate-50 font-semibold">{isAr ? 'سبب الاختيار الدستوري: ' : 'Pharmacopeial Rationale: '}</strong>
                                <RichScientificText
                                  text={isAr ? mat.selectionRationaleAr : mat.selectionRationaleEn}
                                  isAr={isAr}
                                  maxStandardBadges={3}
                                  maxNumericHighlights={4}
                                />
                              </div>

                              <div className={`text-slate-600 dark:text-slate-300/90 text-[11px] sm:text-xs pt-1.5 border-t border-slate-100 dark:border-white/5 ${isAr ? 'leading-6' : 'leading-relaxed'}`}>
                                <strong className="text-slate-800 dark:text-slate-100 font-semibold">{isAr ? 'الخمول والتوافق الكيميائي: ' : 'Chemical Inertness: '}</strong>
                                <RichScientificText
                                  text={isAr ? mat.chemicalInertnessAr : mat.chemicalInertnessEn}
                                  isAr={isAr}
                                  maxStandardBadges={2}
                                  maxNumericHighlights={3}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : materialsSection ? (
                        (isAr ? materialsSection.bulletPointsAr : materialsSection.bulletPointsEn)?.map((point: string, idx: number) => (
                          <div key={idx} className="flex items-start gap-2 text-xs">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className={`text-slate-700 dark:text-slate-300 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                              <RichScientificText
                                text={point}
                                isAr={isAr}
                                highlightLeadIn
                                maxStandardBadges={2}
                                maxNumericHighlights={3}
                              />
                            </span>
                          </div>
                        ))
                      ) : (
                        <>
                          <div className="flex items-start gap-2 text-xs">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className={`text-slate-700 dark:text-slate-300 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                              <RichScientificText
                                text={
                                  isAr
                                    ? 'ستانلس ستيل 316L مصقول كهربائياً (Electropolished 316L): مقاوم للضغوط الهيدروليكية الفائقة (حتى 600 bar) مع خمول تام يمنع امتزاز البروتينات والمركبات الدوائية.'
                                    : 'Electropolished 316L Stainless Steel: Resists 600 bar hydraulic pressure with passivation preventing protein/drug adsorption.'
                                }
                                isAr={isAr}
                                highlightLeadIn
                                maxStandardBadges={2}
                                maxNumericHighlights={3}
                              />
                            </span>
                          </div>
                          <div className="flex items-start gap-2 text-xs">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className={`text-slate-700 dark:text-slate-300 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                              <RichScientificText
                                text={
                                  isAr
                                    ? 'بوليمر PEEK عالي النقاوة: خامل كيميائياً بنسبة 100% في المدى الكامل (pH 0–14) وخالٍ تماماً من المعادن لمنع تسميم العينات الحيوية.'
                                    : 'High-Purity PEEK: Biocompatible, completely metal-free inert polymer across the entire pH 0–14 spectrum.'
                                }
                                isAr={isAr}
                                highlightLeadIn
                                maxStandardBadges={2}
                                maxNumericHighlights={3}
                              />
                            </span>
                          </div>
                          <div className="flex items-start gap-2 text-xs">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className={`text-slate-700 dark:text-slate-300 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                              <RichScientificText
                                text={
                                  isAr
                                    ? 'الكوارتز المصهور فائق النقاوة (Synthetic Fused Quartz): نفاذية ضوئية بنسبة 99% في مجال الأشعة فوق البنفسجية العميقة UV وصولاً إلى 190 nm.'
                                    : 'Synthetic Fused Quartz (Suprasil): 99% optical transmittance down to 190 nm UV without baseline absorbance cutoff.'
                                }
                                isAr={isAr}
                                highlightLeadIn
                                maxStandardBadges={2}
                                maxNumericHighlights={3}
                              />
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* System Synergy */}
                  {(() => {
                    const isChromatography =
                      instrument.id === 'generic_hplc' ||
                      instrument.id === 'generic_uhplc' ||
                      instrument.id === 'generic_ic' ||
                      instrument.id === 'generic_gc';
                    const isHyphenatedChrom =
                      isChromatography ||
                      instrument.id === 'generic_lc_ms_ms' ||
                      instrument.id === 'generic_gc_ms';
                    const arch = classifySchematicArchetype(instrument);
                    const roomLabelAr = owningRoom?.nameAr ? ` داخل ${owningRoom.nameAr}` : '';
                    const roomLabelEn = owningRoom?.nameEn ? ` within ${owningRoom.nameEn}` : '';

                    const headingText = isChromatography
                      ? isAr
                        ? 'كيف تتكامل الأجزاء وتعمل معاً؟ (التكامل الهيدروليكي والتحليلي)'
                        : 'System Synergy (Hydraulic & Analytical Flow)'
                      : isAr
                      ? 'كيف يتكامل هذا المكوّن مع باقي أجزاء الجهاز؟'
                      : 'System Integration & Operational Flow';

                    const fallbackSynergyAr = (() => {
                      const comp = selectedComponent.nameAr;
                      if (isChromatography) {
                        return `يعمل هذا المكوّن (${comp}) بالتكامل مع المراحل السابقة واللاحقة في مسار الكروماتوغرافيا لضبط التدفق والضغط واستقرار خط الأساس دون ارتداد ضغطي أو تشوّه في القمم، بما يدعم كفاءة الفصل وفق متطلبات USP <621>.`;
                      }
                      if (isHyphenatedChrom) {
                        return `يتكامل هذا المكوّن (${comp}) بين مرحلة الفصل التحليلي ونظام الكشف الكتلي لتأمين نقل متوازن للعينة وإشارة مستقرة عالية الحساسية${roomLabelAr}.`;
                      }
                      switch (arch) {
                        case 'thermal':
                          return `يعمل هذا المكوّن (${comp}) ضمن منظومة الجهاز${roomLabelAr} بالتكامل مع وحدات التبريد أو التسخين ومستشعرات الحرارة والإنذار للحفاظ على تجانس الظروف الحرارية واستقرار التشغيل وفق المعايير المعتمدة للجهاز.`;
                        case 'optical':
                          return `يتكامل هذا المكوّن (${comp}) مع المسار البصري وحجرة العينة ووحدة الكشف${roomLabelAr} لضمان استقرار الإشارة الضوئية ودقة القياس وقابلية تكرار القراءات.`;
                        case 'electrochemical':
                          return `يعمل هذا المكوّن (${comp}) بالتنسيق مع المجسات وخلية القياس ووحدة المعايرة ومعالجة الإشارة${roomLabelAr} لضمان ثبات الجهد أو الناقلية وتعويض أثر الحرارة بدقة.`;
                        case 'mechanical':
                          return `يتكامل هذا المكوّن (${comp}) مع آلية الحركة أو التحميل وحساسات المراقبة ووحدة التحكم${roomLabelAr} لضمان أداء ميكانيكي متوازن ونتائج اختبار قابلة للتكرار.`;
                        case 'pipeline':
                          return `يتكامل هذا المكوّن (${comp}) ضمن سلسلة التحليل متعددة المراحل${roomLabelAr} لضمان انتقال منظّم للعينة والبيانات بين وحدات التحضير والقياس وإصدار النتائج بدقة.`;
                        default:
                          return `يعمل هذا المكوّن (${comp}) بالتنسيق مع باقي وحدات الجهاز وأنظمة التحكم والحماية${roomLabelAr} لضمان استقرار التشغيل وتكامل مسار العمل المخبري بأمان وكفاءة.`;
                      }
                    })();

                    const fallbackSynergyEn = (() => {
                      const comp = selectedComponent.nameEn;
                      if (isChromatography) {
                        return `This module (${comp}) coordinates with upstream and downstream chromatographic stages to stabilize flow, pressure, and baseline behavior without backpressure spikes or peak distortion, supporting separation efficiency under USP <621>.`;
                      }
                      if (isHyphenatedChrom) {
                        return `This module (${comp}) bridges chromatographic separation and mass detection to ensure stable sample transfer and high-sensitivity signal acquisition${roomLabelEn}.`;
                      }
                      switch (arch) {
                        case 'thermal':
                          return `This module (${comp}) operates in coordination with thermal conditioning units, sensors, and alarm controls${roomLabelEn} to maintain temperature uniformity and stable operation.`;
                        case 'optical':
                          return `This module (${comp}) aligns with the optical path, sample compartment, and detector electronics${roomLabelEn} to deliver stable light transmission and reproducible readings.`;
                        case 'electrochemical':
                          return `This module (${comp}) coordinates with probes, the measurement cell, calibration routines, and signal conditioning${roomLabelEn} to maintain reliable readings with thermal compensation.`;
                        case 'mechanical':
                          return `This module (${comp}) works alongside drive or loading assemblies, monitoring sensors, and the controller${roomLabelEn} to preserve smooth mechanical performance and repeatable results.`;
                        case 'pipeline':
                          return `This module (${comp}) integrates across multi-stage analytical processing${roomLabelEn} to ensure coordinated sample handling, measurement, and accurate data output.`;
                        default:
                          return `This module (${comp}) coordinates with connected functional units, control loops, and safety interlocks${roomLabelEn} to support safe, reliable laboratory workflow integration.`;
                      }
                    })();

                    return (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                            <Activity className="w-4 h-4" />
                          </div>
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                            {headingText}
                          </h3>
                        </div>

                        <p className={`text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 border-s-4 border-s-teal-600/50 dark:border-s-teal-400/50 rounded-2xl p-4 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                          <RichScientificText
                            text={
                              selectedCentralComponent?.systemSynergyAr
                                ? isAr
                                  ? selectedCentralComponent.systemSynergyAr
                                  : selectedCentralComponent.systemSynergyEn
                                : isAr
                                ? fallbackSynergyAr
                                : fallbackSynergyEn
                            }
                            isAr={isAr}
                            maxStandardBadges={3}
                            maxNumericHighlights={4}
                          />
                        </p>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ========================================================
          TAB 2: INTERACTIVE TROUBLESHOOTING MATRIX (تشخيص الأعطال)
          ======================================================== */}
      {activeTab === 'troubleshooting' && (
        <div key={instrument.id} className="space-y-6 clinical-stagger-item">
          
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

              {/* Dynamic Symptom Category Chips with Scroll Edge Fade */}
              <div className="relative min-w-0 max-w-full">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 bottom-0 start-0 w-5 z-10 ${
                    isAr
                      ? 'bg-gradient-to-l from-white via-white/80 to-transparent dark:from-[#131B2E] dark:via-[#131B2E]/80 dark:to-transparent'
                      : 'bg-gradient-to-r from-white via-white/80 to-transparent dark:from-[#131B2E] dark:via-[#131B2E]/80 dark:to-transparent'
                  }`}
                />
                <div
                  ref={troubleFilterStripRef}
                  className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 px-1 pe-7"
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
                      <BidiText text={isAr ? cat.ar : cat.en} />
                    </button>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 bottom-0 end-0 w-8 z-10 ${
                    isAr
                      ? 'bg-gradient-to-r from-white via-white/85 to-transparent dark:from-[#131B2E] dark:via-[#131B2E]/85 dark:to-transparent'
                      : 'bg-gradient-to-l from-white via-white/85 to-transparent dark:from-[#131B2E] dark:via-[#131B2E]/85 dark:to-transparent'
                  }`}
                />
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
                    <bdi dir="ltr" className="text-[10px] text-slate-400 block font-mono [unicode-bidi:isolate]">1. ROOT CAUSE</bdi>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'السبب العلمي الدقيق وراء العطل' : 'Scientific & Physical Root Cause'}
                    </h4>
                  </div>
                </div>
                {(() => {
                  const rootText = isAr ? activeTroubleCase.rootCauseAr : activeTroubleCase.rootCauseEn;
                  const isSafetyRoot = EXPLICIT_SAFETY_REGEX.test(rootText);
                  return (
                    <p
                      className={`text-xs sm:text-sm text-slate-700 dark:text-slate-300 border border-[#E2E8F0] dark:border-[#1E293B] border-s-4 rounded-2xl p-3.5 ${
                        isSafetyRoot
                          ? 'bg-rose-500/[0.04] dark:bg-rose-500/[0.08] border-s-rose-500/80 dark:border-s-rose-400/80'
                          : 'bg-slate-50 dark:bg-white/5 border-s-slate-300 dark:border-s-slate-600'
                      } ${isAr ? 'leading-7' : 'leading-relaxed'}`}
                    >
                      <RichScientificText
                        text={rootText}
                        isAr={isAr}
                        maxStandardBadges={3}
                        maxNumericHighlights={4}
                      />
                    </p>
                  );
                })()}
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
                    <bdi dir="ltr" className="text-[10px] text-slate-400 block font-mono [unicode-bidi:isolate]">2. SYSTEM IMPACT</bdi>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'كيف يؤثر العطل على أداء الجهاز الميكانيكي؟' : 'Impact on Instrument Mechanics'}
                    </h4>
                  </div>
                </div>
                <p className={`text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-amber-500/[0.04] dark:bg-amber-500/[0.07] border border-amber-500/20 border-s-4 border-s-amber-500/75 dark:border-s-amber-400/75 rounded-2xl p-3.5 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                  <RichScientificText
                    text={isAr ? activeTroubleCase.instrumentImpactAr : activeTroubleCase.instrumentImpactEn}
                    isAr={isAr}
                    maxStandardBadges={3}
                    maxNumericHighlights={4}
                  />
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
                    <bdi dir="ltr" className="text-[10px] text-amber-600 dark:text-amber-400 block font-mono font-bold [unicode-bidi:isolate]">3. ANALYTICAL RESULT SYMPTOM</bdi>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'كيف يظهر الخطأ في النتيجة النهائية للتحليل؟' : 'Chromatogram & Assay Symptoms'}
                    </h4>
                  </div>
                </div>
                <p className={`text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-white/85 dark:bg-black/20 border border-amber-500/20 border-s-4 border-s-amber-500/85 dark:border-s-amber-400/80 rounded-2xl p-3.5 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                  <RichScientificText
                    text={isAr ? activeTroubleCase.analyticalResultImpactAr : activeTroubleCase.analyticalResultImpactEn}
                    isAr={isAr}
                    maxStandardBadges={3}
                    maxNumericHighlights={4}
                  />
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
                    <bdi dir="ltr" className="text-[10px] text-teal-600 dark:text-teal-400 block font-mono font-bold [unicode-bidi:isolate]">4. CORRECTIVE ACTION SOP</bdi>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      <BidiText text={isAr ? 'بروتوكول وطريقة الإصلاح المعتمدة (SOP)' : 'Standard Maintenance & Corrective SOP'} />
                    </h4>
                  </div>
                </div>
                <p className={`text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-white/85 dark:bg-black/20 border border-teal-500/20 border-s-4 border-s-teal-600/75 dark:border-s-teal-400/75 rounded-2xl p-3.5 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                  <RichScientificText
                    text={isAr ? activeTroubleCase.correctiveActionAr : activeTroubleCase.correctiveActionEn}
                    isAr={isAr}
                    highlightLeadIn
                    maxStandardBadges={3}
                    maxNumericHighlights={4}
                  />
                </p>
              </SpotlightCard>

            </div>
          )}

        </div>
      )}



      {/* ========================================================
          BOTTOM BACK TO TOP FOOTER (ALL TABS)
          ======================================================== */}
      <BackToTopButton isAr={isAr} />

      {/* ========================================================
          ROOM INSTRUMENTS BOTTOM SHEET ("عرض الكل")
          ======================================================== */}
      {isRoomSheetOpen && owningRoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={roomContextTitle}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 sm:backdrop-blur-xs p-0 sm:p-4"
          onClick={() => setIsRoomSheetOpen(false)}
          dir={isAr ? 'rtl' : 'ltr'}
        >
          <div
            className="w-full sm:max-w-md max-h-[82dvh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#0E1729] border border-teal-500/25 dark:border-teal-400/20 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile drag handle */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0">
              <span className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
            </div>

            {/* Sheet Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200/80 dark:border-white/10 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-teal-500/15 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-sm font-black text-slate-900 dark:text-white truncate">
                    {roomContextTitle}
                  </h2>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {isAr
                      ? `${roomInstruments.length} أجهزة متاحة للتبديل السريع`
                      : `${roomInstruments.length} instruments available for quick switching`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsRoomSheetOpen(false)}
                aria-label={isAr ? 'إغلاق القائمة' : 'Close list'}
                className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 cursor-pointer transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Vertical Device List */}
            <div className="overflow-y-auto overscroll-y-contain p-3 space-y-1.5">
              {roomInstruments.map((inst, idx) => {
                const isCurrent = inst.id === instrument.id;
                const fullName = isAr ? inst.nameAr : inst.nameEn;
                const shortName = getSwitcherLabel(inst);
                return (
                  <button
                    key={inst.id}
                    type="button"
                    aria-current={isCurrent ? 'true' : undefined}
                    onClick={() => handleRoomInstrumentSwitch(inst.id, { scrollTop: true })}
                    className={`w-full flex items-center gap-3 p-3 rounded-2xl border text-start transition cursor-pointer ${
                      isCurrent
                        ? 'bg-teal-50 dark:bg-teal-500/15 border-teal-500/60 shadow-xs'
                        : 'bg-slate-50/70 dark:bg-[#131B2E] border-slate-200/80 dark:border-[#1E293B] hover:border-teal-500/40'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg font-mono tabular-nums text-xs font-black flex items-center justify-center shrink-0 ${
                        isCurrent
                          ? 'bg-teal-600 text-white'
                          : 'bg-white dark:bg-[#0E1729] border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-xs sm:text-sm font-extrabold truncate ${
                          isCurrent
                            ? 'text-teal-800 dark:text-teal-200'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {shortName}
                      </span>
                      {fullName && fullName !== shortName && (
                        <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {fullName}
                        </span>
                      )}
                    </span>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-teal-600 text-white text-[10px] font-bold shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{isAr ? 'الحالي' : 'Current'}</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

    </div>
  );
});
