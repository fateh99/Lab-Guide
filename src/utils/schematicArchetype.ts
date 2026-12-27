import type { Instrument } from '../types/models';

export type SchematicArchetype =
  | 'optical'
  | 'fluidic'
  | 'thermal'
  | 'electrochemical'
  | 'mechanical'
  | 'pipeline';

/**
 * Exact 17 instruments that retain their dedicated bespoke SVG structural maps.
 * Do not add fallback instruments here — they are handled by SchematicArchetypeViewer.
 */
export const BESPOKE_STRUCTURAL_MAP_IDS: ReadonlySet<string> = new Set([
  // Chromatography & Plasma bespoke maps (5)
  'generic_hplc',
  'generic_uhplc',
  'generic_gc',
  'generic_ic',
  'generic_icp',
  // Spectroscopy bespoke maps (6)
  'generic_uv_vis',
  'generic_ftir',
  'generic_aas',
  'generic_raman',
  'generic_mercury_analyzer',
  'generic_nir_food_analyzer',
  // Weighing & Balance bespoke maps (6)
  'generic_analytical_balance',
  'generic_micro_balance',
  'generic_precision_top_loading_balance',
  'generic_moisture_analyzer_balance',
  'generic_gravimetric_diluter',
  'generic_calibration_weights',
]);

export interface ArchetypeMeta {
  id: SchematicArchetype;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  startLabelAr: string;
  startLabelEn: string;
  endLabelAr: string;
  endLabelEn: string;
  primaryPathLabelAr: string;
  primaryPathLabelEn: string;
  secondaryPathLabelAr: string;
  secondaryPathLabelEn: string;
  /** Tailwind accent tokens */
  badgeLight: string;
  badgeDark: string;
  dotColor: string;
  activeBorder: string;
  activeRing: string;
  activeIconBg: string;
  primaryStrokeLight: string;
  primaryStrokeDark: string;
  secondaryStrokeLight: string;
  secondaryStrokeDark: string;
  /** Whether the SVG renders a dashed return/feedback arc (e.g., PID loop or closed recirculation) */
  hasFeedbackLoop: boolean;
  /** Style for the primary connector line */
  primaryDashed: boolean;
}

export const ARCHETYPE_META: Record<SchematicArchetype, ArchetypeMeta> = {
  optical: {
    id: 'optical',
    titleAr: 'مخطط مسار بصري / طيفي',
    titleEn: 'Optical & Photometric Beam Schematic',
    subtitleAr: 'مصدر ضوئي ← وسط العينة ← كاشف وتحليل إشارة',
    subtitleEn: 'Light source → sample cell → detector & signal',
    startLabelAr: 'مصدر / عينة',
    startLabelEn: 'Source / Sample',
    endLabelAr: 'قراءة ضوئية',
    endLabelEn: 'Optical Readout',
    primaryPathLabelAr: 'شعاع ضوئي / ليزر',
    primaryPathLabelEn: 'Light / Laser Beam',
    secondaryPathLabelAr: 'إشارة رقمية / مرجعية',
    secondaryPathLabelEn: 'Digital / Ref Signal',
    badgeLight: 'bg-amber-500/10 text-amber-800 border-amber-500/25',
    badgeDark: 'dark:bg-amber-400/12 dark:text-amber-200 dark:border-amber-400/25',
    dotColor: 'bg-amber-500',
    activeBorder: 'border-amber-500 dark:border-amber-400',
    activeRing: 'ring-amber-500/25 dark:ring-amber-400/25',
    activeIconBg: 'bg-amber-500/15 text-amber-700 dark:bg-amber-400/20 dark:text-amber-200',
    primaryStrokeLight: '#D97706',
    primaryStrokeDark: '#F59E0B',
    secondaryStrokeLight: '#0891B2',
    secondaryStrokeDark: '#22D3EE',
    hasFeedbackLoop: true,
    primaryDashed: true,
  },
  fluidic: {
    id: 'fluidic',
    titleAr: 'مخطط جريان وموائع',
    titleEn: 'Fluidic & Flow Tubing Schematic',
    subtitleAr: 'تغذية / وسط ← أنابيب ومعالجة ← تصريف أو جمع',
    subtitleEn: 'Feed / medium → tubing & conditioning → output',
    startLabelAr: 'إدخال / وسط',
    startLabelEn: 'Inlet / Feed',
    endLabelAr: 'جمع / مخرج',
    endLabelEn: 'Outlet / Collection',
    primaryPathLabelAr: 'مسار موائع / هواء',
    primaryPathLabelEn: 'Fluid / Airflow Path',
    secondaryPathLabelAr: 'مسار استرداد / ترشيح',
    secondaryPathLabelEn: 'Return / Filtration Loop',
    badgeLight: 'bg-teal-500/10 text-teal-800 border-teal-500/25',
    badgeDark: 'dark:bg-teal-400/12 dark:text-teal-200 dark:border-teal-400/25',
    dotColor: 'bg-teal-500',
    activeBorder: 'border-teal-500 dark:border-teal-400',
    activeRing: 'ring-teal-500/25 dark:ring-teal-400/25',
    activeIconBg: 'bg-teal-500/15 text-teal-700 dark:bg-teal-400/20 dark:text-teal-200',
    primaryStrokeLight: '#0D9488',
    primaryStrokeDark: '#2DD4BF',
    secondaryStrokeLight: '#0284C7',
    secondaryStrokeDark: '#38BDF8',
    hasFeedbackLoop: true,
    primaryDashed: false,
  },
  thermal: {
    id: 'thermal',
    titleAr: 'مخطط تحكم حراري (PID)',
    titleEn: 'Thermal Chamber & PID Control Schematic',
    subtitleAr: 'حجرة مركزية ← تسخين / تبريد ← تغذية راجعة PID',
    subtitleEn: 'Central chamber → heating/cooling → PID feedback',
    startLabelAr: 'عينة / حجرة',
    startLabelEn: 'Chamber / Load',
    endLabelAr: 'ضبط واستقرار',
    endLabelEn: 'Thermal Control',
    primaryPathLabelAr: 'انتقال حراري / طاقة',
    primaryPathLabelEn: 'Thermal Transfer',
    secondaryPathLabelAr: 'تغذية راجعة PID',
    secondaryPathLabelEn: 'PID Feedback Loop',
    badgeLight: 'bg-rose-500/10 text-rose-800 border-rose-500/25',
    badgeDark: 'dark:bg-rose-400/12 dark:text-rose-200 dark:border-rose-400/25',
    dotColor: 'bg-rose-500',
    activeBorder: 'border-rose-500 dark:border-rose-400',
    activeRing: 'ring-rose-500/25 dark:ring-rose-400/25',
    activeIconBg: 'bg-rose-500/15 text-rose-700 dark:bg-rose-400/20 dark:text-rose-200',
    primaryStrokeLight: '#E11D48',
    primaryStrokeDark: '#FB7185',
    secondaryStrokeLight: '#EA580C',
    secondaryStrokeDark: '#FB923C',
    hasFeedbackLoop: true,
    primaryDashed: false,
  },
  electrochemical: {
    id: 'electrochemical',
    titleAr: 'مخطط كهروكيميائي واستشعار',
    titleEn: 'Electrochemical & Sensing Schematic',
    subtitleAr: 'أقطاب ومجسات ← خلية قياس ← مضخم ومعالج إشارة',
    subtitleEn: 'Electrodes/probes → sample cell → amplifier & readout',
    startLabelAr: 'مسبار / عينة',
    startLabelEn: 'Probe / Sample',
    endLabelAr: 'نتيجة / جهد',
    endLabelEn: 'Signal / Readout',
    primaryPathLabelAr: 'مسار أيوني / كهربائي',
    primaryPathLabelEn: 'Ionic / Electrical Path',
    secondaryPathLabelAr: 'معايرة وتعويض حراري',
    secondaryPathLabelEn: 'Calibration / Temp Comp',
    badgeLight: 'bg-indigo-500/10 text-indigo-800 border-indigo-500/25',
    badgeDark: 'dark:bg-indigo-400/12 dark:text-indigo-200 dark:border-indigo-400/25',
    dotColor: 'bg-indigo-500',
    activeBorder: 'border-indigo-500 dark:border-indigo-400',
    activeRing: 'ring-indigo-500/25 dark:ring-indigo-400/25',
    activeIconBg: 'bg-indigo-500/15 text-indigo-700 dark:bg-indigo-400/20 dark:text-indigo-200',
    primaryStrokeLight: '#4F46E5',
    primaryStrokeDark: '#818CF8',
    secondaryStrokeLight: '#7C3AED',
    secondaryStrokeDark: '#A78BFA',
    hasFeedbackLoop: true,
    primaryDashed: false,
  },
  mechanical: {
    id: 'mechanical',
    titleAr: 'مخطط ميكانيكي وقوة حركة',
    titleEn: 'Mechanical Drive & Force Schematic',
    subtitleAr: 'محرك / قوة ← حجرة أو خلية حمل ← متحكم وقراءة',
    subtitleEn: 'Drive/force → chamber or load cell → controller',
    startLabelAr: 'إجهاد / حركة',
    startLabelEn: 'Drive / Load',
    endLabelAr: 'قياس / تحكم',
    endLabelEn: 'Measurement',
    primaryPathLabelAr: 'نقل قوة / دوران',
    primaryPathLabelEn: 'Force / Motion Path',
    secondaryPathLabelAr: 'حساس إزاحة / توازن',
    secondaryPathLabelEn: 'Sensor / Feedback',
    badgeLight: 'bg-slate-500/10 text-slate-800 border-slate-500/25',
    badgeDark: 'dark:bg-slate-400/15 dark:text-slate-200 dark:border-slate-400/30',
    dotColor: 'bg-slate-500',
    activeBorder: 'border-teal-600 dark:border-teal-400',
    activeRing: 'ring-teal-500/20 dark:ring-teal-400/25',
    activeIconBg: 'bg-slate-500/15 text-slate-700 dark:bg-slate-400/20 dark:text-slate-200',
    primaryStrokeLight: '#475569',
    primaryStrokeDark: '#94A3B8',
    secondaryStrokeLight: '#0D9488',
    secondaryStrokeDark: '#2DD4BF',
    hasFeedbackLoop: false,
    primaryDashed: false,
  },
  pipeline: {
    id: 'pipeline',
    titleAr: 'مخطط مسار تحليلي مزدوج',
    titleEn: 'Dual Analytical Pipeline Schematic',
    subtitleAr: 'تحضير وفصل / تأيين ← كشف متعدد ← معالجة بيانات',
    subtitleEn: 'Prep / separation / ionization → detector → data',
    startLabelAr: 'عينة / فصل',
    startLabelEn: 'Sample / Prep',
    endLabelAr: 'بيانات / طيف',
    endLabelEn: 'Data / Spectrum',
    primaryPathLabelAr: 'تدفق العينة والفصل',
    primaryPathLabelEn: 'Sample & Separation Flow',
    secondaryPathLabelAr: 'قناة الإشارة والبيانات',
    secondaryPathLabelEn: 'Signal & Data Channel',
    badgeLight: 'bg-cyan-500/10 text-cyan-800 border-cyan-500/25',
    badgeDark: 'dark:bg-cyan-400/12 dark:text-cyan-200 dark:border-cyan-400/25',
    dotColor: 'bg-cyan-500',
    activeBorder: 'border-cyan-600 dark:border-cyan-400',
    activeRing: 'ring-cyan-500/25 dark:ring-cyan-400/25',
    activeIconBg: 'bg-cyan-500/15 text-cyan-700 dark:bg-cyan-400/20 dark:text-cyan-200',
    primaryStrokeLight: '#0E7490',
    primaryStrokeDark: '#22D3EE',
    secondaryStrokeLight: '#6366F1',
    secondaryStrokeDark: '#818CF8',
    hasFeedbackLoop: true,
    primaryDashed: false,
  },
};

/**
 * Explicit scientific mapping for all 112 fallback instruments.
 * Prevents ambiguous keyword collisions (e.g., photometric titrator or photostability chamber -> optical,
 * qPCR -> optical fluorescence, conventional PCR -> thermal, Karl Fischer -> electrochemical, etc.).
 */
const EXPLICIT_ARCHETYPE_BY_ID: Record<string, SchematicArchetype> = {
  // --- OPTICAL (19) ---
  generic_density_refractometer: 'optical',
  generic_polarimeter: 'optical',
  generic_particle_size: 'optical',
  generic_subvisible_particle_counter: 'optical',
  generic_turbidity_meter: 'optical',
  generic_photometric_titrator: 'optical',
  generic_photostability_chamber: 'optical',
  generic_ir_thermometer: 'optical',
  generic_antibiotic_zone_reader: 'optical',
  generic_atp_bioluminometer: 'optical',
  generic_biological_microscope: 'optical',
  generic_colony_counter: 'optical',
  generic_lal_endotoxin_reader: 'optical',
  generic_bi_auto_reader: 'optical',
  generic_octane_cetane_analyzer: 'optical',
  generic_nanodrop_fluorometer: 'optical',
  generic_cod_reactor_photometer: 'optical',
  generic_qpcr_cycler: 'optical',
  generic_dls_zeta_analyzer: 'optical',

  // --- FLUIDIC (22) ---
  generic_dissolution: 'fluidic',
  generic_media_degasser: 'fluidic',
  generic_rotary_evaporator: 'fluidic',
  generic_spe_manifold: 'fluidic',
  generic_bottle_top_dispenser: 'fluidic',
  generic_glassware_washer: 'fluidic',
  generic_solvent_filtration: 'fluidic',
  generic_ultrapure_water: 'fluidic',
  generic_digital_burette: 'fluidic',
  generic_fume_hood: 'fluidic',
  generic_laminar_flow_cabinet: 'fluidic',
  generic_soxhlet_fat_extractor: 'fluidic',
  generic_media_preparator_pourer: 'fluidic',
  generic_membrane_filtration_manifold: 'fluidic',
  generic_steritest_pump: 'fluidic',
  generic_filter_integrity_tester: 'fluidic',
  generic_franz_diffusion_tester: 'fluidic',
  generic_fiber_analyzer: 'fluidic',
  generic_kjeldahl_system: 'fluidic',
  generic_vacuum_desiccator: 'fluidic',
  generic_gas_generator: 'fluidic',
  generic_vhp_biodecontamination_unit: 'fluidic',

  // --- THERMAL (23) ---
  generic_melting_point: 'thermal',
  generic_thermostatic_water_bath: 'thermal',
  generic_ich_climatic_chamber: 'thermal',
  generic_thermal_cycling_chamber: 'thermal',
  generic_kf_oven: 'thermal',
  generic_dumas_analyzer: 'thermal',
  generic_microwave_digester: 'thermal',
  generic_muffle_furnace: 'thermal',
  generic_pharma_refrigerator: 'thermal',
  generic_thermo_hygrometer: 'thermal',
  generic_pcr_thermal_cycler: 'thermal',
  generic_bomb_calorimeter: 'thermal',
  generic_flash_point_tester: 'thermal',
  generic_water_activity_meter: 'thermal',
  generic_osmometer: 'thermal',
  generic_anaerobic_chamber: 'thermal',
  generic_dry_heat_oven: 'thermal',
  generic_microbial_incubator: 'thermal',
  generic_steam_autoclave: 'thermal',
  generic_astm_distillation: 'thermal',
  generic_pour_cloud_point: 'thermal',
  generic_rancimat_stability: 'thermal',
  generic_dsc_thermal_analyzer: 'thermal',

  // --- ELECTROCHEMICAL (11) ---
  generic_ph_meter: 'electrochemical',
  generic_conductivity_meter: 'electrochemical',
  generic_ise_meter: 'electrochemical',
  generic_dissolved_oxygen_meter: 'electrochemical',
  generic_toc_analyzer: 'electrochemical',
  generic_conductometric_titrator: 'electrochemical',
  generic_potentiometric_titrator: 'electrochemical',
  generic_karl_fischer_titrator: 'electrochemical',
  generic_abg_ise_analyzer: 'electrochemical',
  generic_antistatic_ionizer: 'electrochemical',
  generic_headspace_gas_analyzer: 'electrochemical',

  // --- MECHANICAL (22) ---
  generic_hardness: 'mechanical',
  generic_viscometer: 'mechanical',
  generic_disintegration: 'mechanical',
  generic_friability: 'mechanical',
  generic_weight_variation_balance: 'mechanical',
  generic_tapped_density_sieve: 'mechanical',
  generic_vacuum_leak_tester: 'mechanical',
  generic_centrifuge: 'mechanical',
  generic_ultrasonic_bath: 'mechanical',
  generic_vortex_mixer: 'mechanical',
  generic_magnetic_stirrer: 'mechanical',
  generic_capillary_viscometer: 'mechanical',
  generic_powder_flow_tester: 'mechanical',
  generic_torque_seal_tester: 'mechanical',
  generic_orbital_shaker: 'mechanical',
  generic_stomacher_homogenizer: 'mechanical',
  generic_jar_tester: 'mechanical',
  generic_texture_analyzer: 'mechanical',
  generic_bod_respirometer: 'mechanical',
  generic_helium_pycnometer: 'mechanical',
  generic_rvp_vapor_pressure: 'mechanical',
  generic_microbial_air_sampler: 'mechanical',

  // --- PIPELINE (15) ---
  generic_gc_ms: 'pipeline',
  generic_lc_ms_ms: 'pipeline',
  generic_xrf_analyzer: 'pipeline',
  generic_airborne_particle_counter: 'pipeline',
  generic_cbc_hematology: 'pipeline',
  generic_clia_elisa_analyzer: 'pipeline',
  generic_clinical_chemistry: 'pipeline',
  generic_coagulation_analyzer: 'pipeline',
  generic_dna_rna_extractor: 'pipeline',
  generic_electrophoresis_system: 'pipeline',
  generic_microbial_id_system: 'pipeline',
  generic_blood_bank_analyzer: 'pipeline',
  generic_ngs_sequencer: 'pipeline',
  generic_sanger_sequencer: 'pipeline',
  generic_urinalysis_analyzer: 'pipeline',
};

/**
 * Classifies any laboratory instrument into one of 6 scientifically faithful schematic archetypes.
 * Uses the explicit ID lookup first, then falls back to safe keyword heuristics for any future additions.
 */
export function classifySchematicArchetype(
  instrument: Pick<Instrument, 'id' | 'nameEn' | 'nameAr' | 'techniqueEn' | 'techniqueAr'>
): SchematicArchetype {
  const explicit = EXPLICIT_ARCHETYPE_BY_ID[instrument.id];
  if (explicit) return explicit;

  const text = `${instrument.id} ${instrument.nameEn} ${instrument.techniqueEn ?? ''} ${instrument.nameAr}`.toLowerCase();

  if (/(ms\/ms|gc-ms|lc-ms|xrf|sequenc|hematolog|elisa|clia|electrophor|urinalys|blood_bank|clinical_chemistry|coagul|maldi|vitek)/.test(text)) {
    return 'pipeline';
  }
  if (/(polarim|refractom|turbid|microscop|fluorom|luminom|photomet|photo|laser|optical|nir|particle_size|colony|zone_reader|endotoxin|qpcr|dls)/.test(text)) {
    return 'optical';
  }
  if (/(ph_meter|conductiv|ise|potentiomet|conductomet|karl_fischer|oxygen_meter|toc|ioniz|electrod)/.test(text)) {
    return 'electrochemical';
  }
  if (/(furnace|oven|autoclave|incubat|bath|climatic|thermal|calorimet|melting|flash_point|distill|freeze|cryo|refrigerat|hygromet|osmomet|water_activity|dsc|pcr|microwave|rancimat|dumas)/.test(text)) {
    return 'thermal';
  }
  if (/(centrifug|hardness|friabil|disintegrat|viscomet|rheomet|shaker|vortex|stirrer|ultrason|sieve|tapped|torque|texture|pycnomet|stomacher|jar_test|respiromet|vapor_pressure|air_sampler|flow_tester|leak)/.test(text)) {
    return 'mechanical';
  }
  return 'fluidic';
}
