import React, { useRef, useEffect, useState, useCallback, Suspense, lazy } from 'react';
import * as THREE from 'three';
import { safeLocalStorage } from '../utils/safeStorage';
import {
  RotateCw,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  Move,
  Layers,
  BookOpen,
  FlaskConical,
  Pill,
  HeartPulse,
  Salad,
  ChevronDown,
  ChevronUp,
  X,
  Flame,
  Zap,
  Droplets,
  Factory,
  Cpu,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Activity,
  Gauge,
  Thermometer,
  Radio,
  FileText,
  Scale,
  Dna,
  Lock,
  ExternalLink,
  HelpCircle,
  Disc,
  Wind,
  Atom,
  Play,
} from 'lucide-react';
import { Instrument, CategoryTheme } from '../types/models';
import { isPlayableInLabCraft, getLabCraftSimulationUrl } from '../config/labcraftLink';
import {
  loadInstrument3DAssembly,
  GenericInstrument3DAssembly,
} from '../utils/instrument3DBuilderLoader';
import { optimizeInstrumentAssembly } from '../utils/instrument3DOptimizer';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  detectSoftwareWebGL,
  getOptimalPixelRatio,
  isLowEndDevice,
  isMobileDevice,
} from '../utils/performanceHelper';
import { AdaptiveSidebarSheet, SheetSnapState } from './AdaptiveSidebarSheet';
import { useResponsiveViewport } from '../hooks/useResponsiveViewport';

// Lazy-loaded overview, comparison, and AI modals (fetched strictly when opened)
const HplcOverviewModal = lazy(() =>
  import('./HplcOverviewModal').then((m) => ({ default: m.HplcOverviewModal }))
);
const UhplcOverviewModal = lazy(() =>
  import('./UhplcOverviewModal').then((m) => ({ default: m.UhplcOverviewModal }))
);
const HplcVsUhplcComparisonModal = lazy(() =>
  import('./HplcVsUhplcComparisonModal').then((m) => ({ default: m.HplcVsUhplcComparisonModal }))
);
const GcOverviewModal = lazy(() =>
  import('./GcOverviewModal').then((m) => ({ default: m.GcOverviewModal }))
);
const IcOverviewModal = lazy(() =>
  import('./IcOverviewModal').then((m) => ({ default: m.IcOverviewModal }))
);
const IcpOverviewModal = lazy(() =>
  import('./IcpOverviewModal').then((m) => ({ default: m.IcpOverviewModal }))
);
const UvVisOverviewModal = lazy(() =>
  import('./UvVisOverviewModal').then((m) => ({ default: m.UvVisOverviewModal }))
);
const FtirOverviewModal = lazy(() =>
  import('./FtirOverviewModal').then((m) => ({ default: m.FtirOverviewModal }))
);
const AasOverviewModal = lazy(() =>
  import('./AasOverviewModal').then((m) => ({ default: m.AasOverviewModal }))
);
const RamanOverviewModal = lazy(() =>
  import('./RamanOverviewModal').then((m) => ({ default: m.RamanOverviewModal }))
);
const PhysicalTestingOverviewModal = lazy(() =>
  import('./PhysicalTestingOverviewModal').then((m) => ({ default: m.PhysicalTestingOverviewModal }))
);
const BalanceOverviewModal = lazy(() =>
  import('./BalanceOverviewModal').then((m) => ({ default: m.BalanceOverviewModal }))
);
const SamplePrepOverviewModal = lazy(() =>
  import('./SamplePrepOverviewModal').then((m) => ({ default: m.SamplePrepOverviewModal }))
);
const AiLabSpecialistModal = lazy(() =>
  import('./AiLabSpecialistModal').then((m) => ({ default: m.AiLabSpecialistModal }))
);

/**
 * Generates an ultra-soft radial gradient alpha canvas texture for realistic
 * laboratory ground contact shadowing under the analytical instrument.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(128, 128, 16, 128, 128, 122);
    gradient.addColorStop(0, 'rgba(15, 23, 42, 0.72)');
    gradient.addColorStop(0.35, 'rgba(15, 23, 42, 0.42)');
    gradient.addColorStop(0.65, 'rgba(15, 23, 42, 0.14)');
    gradient.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export interface WebGLDiagnosticStats {
  fps: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  meshCount: number;
}

interface Props {
  instrument?: Instrument;
  allInstruments?: Instrument[];
  theme: CategoryTheme;
  isArabic: boolean;
  isDarkMode?: boolean;
  onEnterStructuralView: () => void;
  onSelectInstrument?: (id: string) => void;
  onOpenAdmin?: () => void;
}

export const Hplc3DViewer: React.FC<Props> = ({
  instrument,
  allInstruments = [],
  theme,
  isArabic,
  isDarkMode = false,
  onEnterStructuralView,
  onSelectInstrument,
  onOpenAdmin,
}) => {
  const isGc = instrument?.id === 'generic_gc';
  const isIc = instrument?.id === 'generic_ic';
  const isIcp = instrument?.id === 'generic_icp';
  const isUhplc = instrument?.id === 'generic_uhplc';
  const isHplc = instrument?.id === 'generic_hplc';
  const isUvVis = instrument?.id === 'generic_uv_vis';
  const isFtir = instrument?.id === 'generic_ftir';
  const isAas = instrument?.id === 'generic_aas';
  const isRaman = instrument?.id === 'generic_raman';
  const isDissolution = instrument?.id === 'generic_dissolution';
  const isHardness = instrument?.id === 'generic_hardness';
  const isViscometer = instrument?.id === 'generic_viscometer';
  const isParticleSize = instrument?.id === 'generic_particle_size';
  const isDisintegration = instrument?.id === 'generic_disintegration';
  const isFriability = instrument?.id === 'generic_friability';
  const isDensity = instrument?.id === 'generic_density_refractometer';
  const isMelting = instrument?.id === 'generic_melting_point';
  const isWeightVariationBalance = instrument?.id === 'generic_weight_variation_balance';
  const isMediaDegasser = instrument?.id === 'generic_media_degasser';
  const isPolarimeter = instrument?.id === 'generic_polarimeter';
  const isTappedDensitySieve = instrument?.id === 'generic_tapped_density_sieve';
  const isVacuumLeakTester = instrument?.id === 'generic_vacuum_leak_tester';
  const isCbcHematology = instrument?.id === 'generic_cbc_hematology';
  const isCoagulationAnalyzer = instrument?.id === 'generic_coagulation_analyzer';
  const isClinicalChemistry = instrument?.id === 'generic_clinical_chemistry';
  const isCliaElisa = instrument?.id === 'generic_clia_elisa_analyzer';
  const isAbgIse = instrument?.id === 'generic_abg_ise_analyzer';
  const isDnaRnaExtractor = instrument?.id === 'generic_dna_rna_extractor';
  const isQpcrCycler = instrument?.id === 'generic_qpcr_cycler';
  const isPcrThermalCycler = instrument?.id === 'generic_pcr_thermal_cycler';
  const isElectrophoresisSystem = instrument?.id === 'generic_electrophoresis_system';
  const isNgsSequencer = instrument?.id === 'generic_ngs_sequencer';
  const isNanodropFluorometer = instrument?.id === 'generic_nanodrop_fluorometer';
  const isSangerSequencer = instrument?.id === 'generic_sanger_sequencer';
  const isUrinalysisAnalyzer = instrument?.id === 'generic_urinalysis_analyzer';
  const isBloodBankAnalyzer = instrument?.id === 'generic_blood_bank_analyzer';
  const isMedicalDiagnostic =
    isCbcHematology ||
    isCoagulationAnalyzer ||
    isClinicalChemistry ||
    isCliaElisa ||
    isAbgIse ||
    isDnaRnaExtractor ||
    isQpcrCycler ||
    isPcrThermalCycler ||
    isElectrophoresisSystem ||
    isNgsSequencer ||
    isNanodropFluorometer ||
    isSangerSequencer ||
    isUrinalysisAnalyzer ||
    isBloodBankAnalyzer;
  const isOrbitalShaker = instrument?.id === 'generic_orbital_shaker';
  const isSteamAutoclave = instrument?.id === 'generic_steam_autoclave';
  const isDryHeatOven = instrument?.id === 'generic_dry_heat_oven';
  const isMicrobialIncubator = instrument?.id === 'generic_microbial_incubator';
  const isColonyCounter = instrument?.id === 'generic_colony_counter';
  const isLaminarFlowCabinet = instrument?.id === 'generic_laminar_flow_cabinet';
  const isMembraneFiltrationManifold = instrument?.id === 'generic_membrane_filtration_manifold';
  const isLalEndotoxinReader = instrument?.id === 'generic_lal_endotoxin_reader';
  const isSteritestPump = instrument?.id === 'generic_steritest_pump';
  const isAirborneParticleCounter = instrument?.id === 'generic_airborne_particle_counter';
  const isMicrobialAirSampler = instrument?.id === 'generic_microbial_air_sampler';
  const isBiAutoReader = instrument?.id === 'generic_bi_auto_reader';
  const isMediaPreparatorPourer = instrument?.id === 'generic_media_preparator_pourer';
  const isStomacherHomogenizer = instrument?.id === 'generic_stomacher_homogenizer';
  const isBiologicalMicroscope = instrument?.id === 'generic_biological_microscope';
  const isMicrobialIdSystem = instrument?.id === 'generic_microbial_id_system';
  const isAnaerobicChamber = instrument?.id === 'generic_anaerobic_chamber';
  const isAntibioticZoneReader = instrument?.id === 'generic_antibiotic_zone_reader';
  const isAtpBioluminometer = instrument?.id === 'generic_atp_bioluminometer';
  const isFilterIntegrityTester = instrument?.id === 'generic_filter_integrity_tester';
  const isVhpBiodecontaminationUnit = instrument?.id === 'generic_vhp_biodecontamination_unit';
  const isMicrobiology =
    isOrbitalShaker ||
    isSteamAutoclave ||
    isDryHeatOven ||
    isMicrobialIncubator ||
    isColonyCounter ||
    isLaminarFlowCabinet ||
    isMembraneFiltrationManifold ||
    isLalEndotoxinReader ||
    isSteritestPump ||
    isAirborneParticleCounter ||
    isMicrobialAirSampler ||
    isBiAutoReader ||
    isMediaPreparatorPourer ||
    isStomacherHomogenizer ||
    isBiologicalMicroscope ||
    isMicrobialIdSystem ||
    isAnaerobicChamber ||
    isAntibioticZoneReader ||
    isAtpBioluminometer ||
    isFilterIntegrityTester ||
    isVhpBiodecontaminationUnit;
  const isMicroBalance = instrument?.id === 'generic_micro_balance';
  const isTopLoadingBalance = instrument?.id === 'generic_precision_top_loading_balance';
  const isMoistureAnalyzer = instrument?.id === 'generic_moisture_analyzer_balance';
  const isGravimetricDiluter = instrument?.id === 'generic_gravimetric_diluter';
  const isCalibrationWeights = instrument?.id === 'generic_calibration_weights';
  const isBalance =
    instrument?.id === 'generic_analytical_balance' ||
    isMicroBalance ||
    isTopLoadingBalance ||
    isMoistureAnalyzer ||
    isGravimetricDiluter ||
    isCalibrationWeights;
  const isFumeHood = instrument?.id === 'generic_fume_hood';
  const isCentrifuge = instrument?.id === 'generic_centrifuge';
  const isRotaryEvaporator = instrument?.id === 'generic_rotary_evaporator';
  const isUltrasonicBath = instrument?.id === 'generic_ultrasonic_bath';
  const isSpeManifold = instrument?.id === 'generic_spe_manifold';
  const isVortexMixer = instrument?.id === 'generic_vortex_mixer';
  const isMagneticStirrer = instrument?.id === 'generic_magnetic_stirrer';
  const isSolventFiltration = instrument?.id === 'generic_solvent_filtration';
  const isBottleTopDispenser = instrument?.id === 'generic_bottle_top_dispenser';
  const isUltrapureWater = instrument?.id === 'generic_ultrapure_water';
  const isGlasswareWasher = instrument?.id === 'generic_glassware_washer';
  const isKarlFischer = instrument?.id === 'generic_karl_fischer_titrator';
  const isKfOven = instrument?.id === 'generic_kf_oven';
  const isPotentiometricTitrator = instrument?.id === 'generic_potentiometric_titrator';
  const isPhotometricTitrator = instrument?.id === 'generic_photometric_titrator';
  const isConductometricTitrator = instrument?.id === 'generic_conductometric_titrator';
  const isDigitalBurette = instrument?.id === 'generic_digital_burette';
  const isPhMeter = instrument?.id === 'generic_ph_meter';
  const isConductivityMeter = instrument?.id === 'generic_conductivity_meter';
  const isIseMeter = instrument?.id === 'generic_ise_meter';
  const isTocAnalyzer = instrument?.id === 'generic_toc_analyzer';
  const isDissolvedOxygen = instrument?.id === 'generic_dissolved_oxygen_meter';
  const isWaterBath = instrument?.id === 'generic_thermostatic_water_bath';
  const isIchClimaticChamber = instrument?.id === 'generic_ich_climatic_chamber';
  const isPhotostabilityChamber = instrument?.id === 'generic_photostability_chamber';
  const isThermalCyclingChamber = instrument?.id === 'generic_thermal_cycling_chamber';
  const isStabilityChamber =
    isIchClimaticChamber || isPhotostabilityChamber || isThermalCyclingChamber;
  const isWaterActivityMeter = instrument?.id === 'generic_water_activity_meter';
  const isCapillaryViscometer = instrument?.id === 'generic_capillary_viscometer';
  const isOsmometer = instrument?.id === 'generic_osmometer';
  const isPowderFlowTester = instrument?.id === 'generic_powder_flow_tester';
  const isHeliumPycnometer = instrument?.id === 'generic_helium_pycnometer';
  const isSubvisibleParticleCounter = instrument?.id === 'generic_subvisible_particle_counter';
  const isTorqueSealTester = instrument?.id === 'generic_torque_seal_tester';
  const isSoxhletExtractor = instrument?.id === 'generic_soxhlet_fat_extractor';
  const isTurbidityMeter = instrument?.id === 'generic_turbidity_meter';
  const isXrfAnalyzer = instrument?.id === 'generic_xrf_analyzer';
  const isBombCalorimeter = instrument?.id === 'generic_bomb_calorimeter';
  const isFlashPointTester = instrument?.id === 'generic_flash_point_tester';
  const isAstmDistillation = instrument?.id === 'generic_astm_distillation';
  const isPourCloudPoint = instrument?.id === 'generic_pour_cloud_point';
  const isRvpVaporPressure = instrument?.id === 'generic_rvp_vapor_pressure';
  const isOctaneCetane = instrument?.id === 'generic_octane_cetane_analyzer';
  const isGcMs = instrument?.id === 'generic_gc_ms';
  const isCodReactorPhotometer = instrument?.id === 'generic_cod_reactor_photometer';
  const isBodRespirometer = instrument?.id === 'generic_bod_respirometer';
  const isJarTester = instrument?.id === 'generic_jar_tester';
  const isLcMsMs = instrument?.id === 'generic_lc_ms_ms';
  const isMercuryAnalyzer = instrument?.id === 'generic_mercury_analyzer';
  const isTextureAnalyzer = instrument?.id === 'generic_texture_analyzer';
  const isRancimatStability = instrument?.id === 'generic_rancimat_stability';
  const isFiberAnalyzer = instrument?.id === 'generic_fiber_analyzer';
  const isNirFoodAnalyzer = instrument?.id === 'generic_nir_food_analyzer';
  const isHeadspaceGasAnalyzer = instrument?.id === 'generic_headspace_gas_analyzer';
  const isFranzDiffusionTester = instrument?.id === 'generic_franz_diffusion_tester';
  const isDscThermalAnalyzer = instrument?.id === 'generic_dsc_thermal_analyzer';
  const isDlsZetaAnalyzer = instrument?.id === 'generic_dls_zeta_analyzer';
  const isDumasAnalyzer = instrument?.id === 'generic_dumas_analyzer';
  const isKjeldahlSystem = instrument?.id === 'generic_kjeldahl_system';
  const isMuffleFurnace = instrument?.id === 'generic_muffle_furnace';
  const isMicrowaveDigester = instrument?.id === 'generic_microwave_digester';
  const isElementalAshing =
    isDumasAnalyzer ||
    isKjeldahlSystem ||
    isMuffleFurnace ||
    isMicrowaveDigester ||
    isBombCalorimeter ||
    isFlashPointTester ||
    isAstmDistillation;
  const isPharmaRefrigerator = instrument?.id === 'generic_pharma_refrigerator';
  const isIrThermometer = instrument?.id === 'generic_ir_thermometer';
  const isVacuumDesiccator = instrument?.id === 'generic_vacuum_desiccator';
  const isAntistaticIonizer = instrument?.id === 'generic_antistatic_ionizer';
  const isThermoHygrometer = instrument?.id === 'generic_thermo_hygrometer';
  const isGasGenerator = instrument?.id === 'generic_gas_generator';
  const isChemicalAuxiliary =
    isPharmaRefrigerator ||
    isIrThermometer ||
    isVacuumDesiccator ||
    isAntistaticIonizer ||
    isThermoHygrometer ||
    isGasGenerator;
  const isElectrochemistry =
    isPhMeter ||
    isConductivityMeter ||
    isIseMeter ||
    isTocAnalyzer ||
    isDissolvedOxygen ||
    isWaterBath;
  const isSamplePrep =
    isFumeHood ||
    isCentrifuge ||
    isRotaryEvaporator ||
    isUltrasonicBath ||
    isSpeManifold ||
    isVortexMixer ||
    isMagneticStirrer ||
    isSolventFiltration ||
    isBottleTopDispenser ||
    isUltrapureWater ||
    isGlasswareWasher ||
    isKarlFischer ||
    isKfOven ||
    isPotentiometricTitrator ||
    isPhotometricTitrator ||
    isConductometricTitrator ||
    isDigitalBurette ||
    isSoxhletExtractor ||
    isTurbidityMeter ||
    isXrfAnalyzer;
  const isPhysicalTesting =
    isDissolution ||
    isHardness ||
    isViscometer ||
    isParticleSize ||
    isDisintegration ||
    isFriability ||
    isDensity ||
    isMelting ||
    isWeightVariationBalance ||
    isMediaDegasser ||
    isPolarimeter ||
    isTappedDensitySieve ||
    isVacuumLeakTester ||
    isWaterActivityMeter ||
    isCapillaryViscometer ||
    isOsmometer ||
    isPowderFlowTester ||
    isHeliumPycnometer ||
    isSubvisibleParticleCounter ||
    isTorqueSealTester ||
    isPourCloudPoint ||
    isRvpVaporPressure ||
    isFranzDiffusionTester ||
    isDscThermalAnalyzer ||
    isDlsZetaAnalyzer;

  const { isMobile } = useResponsiveViewport();
  const mountRef = useRef<HTMLDivElement>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(() => !isMobileDevice());
  const autoRotateRef = useRef<boolean>(!isMobileDevice());
  const [dragMode, setDragMode] = useState<'rotate' | 'pan'>('rotate');
  const dragModeRef = useRef<'rotate' | 'pan'>('rotate');
  const [touchMode, setTouchMode] = useState<'orbit' | 'scroll'>('orbit');
  const touchModeRef = useRef<'orbit' | 'scroll'>('orbit');
  const [mobileSheetSnap, setMobileSheetSnap] = useState<SheetSnapState>('peek');
  const stepRotateRef = useRef<((deltaRad: number) => void) | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const isSoftwareGlRef = useRef<boolean>(false);

  // Performance & WebGL Diagnostic Telemetry State
  const [showDiagnostics, setShowDiagnostics] = useState<boolean>(false);
  const showDiagnosticsRef = useRef<boolean>(false);
  useEffect(() => {
    showDiagnosticsRef.current = showDiagnostics;
  }, [showDiagnostics]);

  const [diagnostics, setDiagnostics] = useState<WebGLDiagnosticStats>({
    fps: 60,
    drawCalls: 0,
    triangles: 0,
    geometries: 0,
    textures: 0,
    meshCount: 0,
  });

  // Track optimal calibrated camera position per instrument
  const initialCameraPosRef = useRef<{ x: number; y: number; z: number }>({ x: 0, y: 0.8, z: 5.0 });
  const initialRotationRef = useRef<{ x: number; y: number }>({ x: 0.06, y: -0.42 });
  const setTargetRotationRef = useRef<((x: number, y: number) => void) | null>(null);
  const hasUserInteractedZoomRef = useRef<boolean>(false);

  useEffect(() => {
    dragModeRef.current = dragMode;
    if (controlsRef.current) {
      controlsRef.current.mouseButtons.LEFT =
        dragMode === 'pan' ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
    }
  }, [dragMode]);

  const requestRenderRef = useRef<(() => void) | null>(null);
  const pauseLoopRef = useRef<(() => void) | null>(null);
  const isModalOpenRef = useRef<boolean>(false);
  const explodeDirtyRef = useRef<boolean>(false);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
    requestRenderRef.current?.();
  }, [autoRotate]);
  const [hoveredModule, setHoveredModule] = useState<{ en: string; ar: string } | null>(null);
  const [showOverviewModal, setShowOverviewModal] = useState<boolean>(false);
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);
  const [showAiSpecialist, setShowAiSpecialist] = useState<boolean>(false);

  useEffect(() => {
    const modalOpen = showOverviewModal || showComparisonModal || showAiSpecialist;
    isModalOpenRef.current = modalOpen;
    if (modalOpen) {
      pauseLoopRef.current?.();
    } else {
      requestRenderRef.current?.();
    }
  }, [showOverviewModal, showComparisonModal, showAiSpecialist]);

  const [explodedProgress, setExplodedProgress] = useState<number>(0);
  const explodedProgressRef = useRef<number>(0);
  const [lightingPreset, setLightingPreset] = useState<'daylight' | 'studio' | 'uv_darkroom'>('studio');
  const lightsRef = useRef<{
    hemiLight: THREE.HemisphereLight;
    keyLight: THREE.DirectionalLight;
    rimLight: THREE.DirectionalLight;
  } | null>(null);

  useEffect(() => {
    explodedProgressRef.current = explodedProgress;
    explodeDirtyRef.current = true;
    requestRenderRef.current?.();
  }, [explodedProgress]);

  useEffect(() => {
    if (!lightsRef.current) return;
    const { hemiLight, keyLight, rimLight } = lightsRef.current;
    if (lightingPreset === 'daylight') {
      hemiLight.color.setHex(0xffffff);
      hemiLight.groundColor.setHex(0x64748b);
      hemiLight.intensity = 1.55;
      keyLight.color.setHex(0xffffff);
      keyLight.intensity = 2.3;
      rimLight.color.setHex(0xe2e8f0);
      rimLight.intensity = 1.15;
    } else if (lightingPreset === 'studio') {
      hemiLight.color.setHex(0xf8fafc);
      hemiLight.groundColor.setHex(0x334155);
      hemiLight.intensity = 1.4;
      keyLight.color.setHex(0xffffff);
      keyLight.intensity = 2.15;
      rimLight.color.setHex(0xa5f3fc);
      rimLight.intensity = 1.45;
    } else if (lightingPreset === 'uv_darkroom') {
      hemiLight.color.setHex(0x4338ca);
      hemiLight.groundColor.setHex(0x0f172a);
      hemiLight.intensity = 1.15;
      keyLight.color.setHex(0xa855f7);
      keyLight.intensity = 2.5;
      rimLight.color.setHex(0x06b6d4);
      rimLight.intensity = 2.4;
    }
    requestRenderRef.current?.();
  }, [lightingPreset]);
  const [isOverviewCardExpanded, setIsOverviewCardExpanded] = useState<boolean>(() => {
    const saved = safeLocalStorage.getItem('lab_guide_card_expanded');
    return saved !== null ? saved === 'true' : true;
  });

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const instrumentGroupRef = useRef<THREE.Group | null>(null);
  const assemblyRef = useRef<GenericInstrument3DAssembly | null>(null);

  // Interaction tracking
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchStartPosRef = useRef<{ x: number; y: number } | null>(null);
  const dragButtonRef = useRef<number>(0);
  const touchDistanceRef = useRef<number | null>(null);
  const raycasterRef = useRef<THREE.Raycaster>(new THREE.Raycaster());
  const mouseCoordsRef = useRef<THREE.Vector2>(new THREE.Vector2());

  // Keep touchModeRef in sync with OrbitControls & dom touchAction
  useEffect(() => {
    touchModeRef.current = touchMode;
    if (controlsRef.current) {
      controlsRef.current.enabled = touchMode === 'orbit';
    }
    if (rendererRef.current?.domElement) {
      rendererRef.current.domElement.style.touchAction = touchMode === 'orbit' ? 'none' : 'pan-y';
    }
  }, [touchMode]);

  // Save card expanded state
  useEffect(() => {
    safeLocalStorage.setItem(
      'lab_guide_card_expanded',
      isOverviewCardExpanded ? 'true' : 'false'
    );
  }, [isOverviewCardExpanded]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. SCENE CREATION
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. CAMERA SETUP
    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 5.0);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 3. STREAMLINED 3-LIGHT STUDIO RIG (Hemisphere + Key + Rim; zero real-time shadow maps)
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x334155, 1.4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.15);
    keyLight.position.set(4.2, 7.5, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa5f3fc, 1.45);
    rimLight.position.set(-4.8, 5.0, -4.2);
    scene.add(rimLight);

    lightsRef.current = { hemiLight, keyLight, rimLight };

    // 4. ASYNC ON-DEMAND 3D BUILDER LOADER + LIFECYCLE GUARD
    const instGroup = new THREE.Group();
    instrumentGroupRef.current = instGroup;
    scene.add(instGroup);

    let isDisposed = false;
    let cleanupRenderer: (() => void) | null = null;

    loadInstrument3DAssembly(instrument, theme.accent)
      .then((assembly) => {
        if (isDisposed || !container) {
          assembly.group.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
              obj.geometry?.dispose();
              if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
              else obj.material?.dispose();
            }
          });
          return;
        }

        const curW = container.clientWidth || width || 500;
        const curH = container.clientHeight || height || 400;

        // 5. WEBGL RENDERER SETUP (Desktop up to 2.0 DPR, Mobile strictly 1.0 DPR)
        const renderer = new THREE.WebGLRenderer({
          antialias: !isMobileDevice(),
          alpha: true,
          powerPreference: 'high-performance',
          precision: 'mediump',
        });
        const isSoftwareGl = detectSoftwareWebGL(renderer);
        isSoftwareGlRef.current = isSoftwareGl;
        const isConstrainedDevice = isSoftwareGl || isMobileDevice() || isLowEndDevice();

        // Optimize instrument geometry & draw calls (micro-part pruning, material pooling, per-module mesh batching)
        optimizeInstrumentAssembly(assembly, { isConstrained: isConstrainedDevice });

        const gcAssembly = isGc ? assembly : null;
        assemblyRef.current = assembly;
        instGroup.add(assembly.group);

        // DYNAMIC THREE.Box3 CALIBRATION: AUTO-CENTERING & BASELINE GROUNDING
        assembly.group.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(assembly.group);
        const modelSize = new THREE.Vector3();
        box.getSize(modelSize);
        const modelCenter = new THREE.Vector3();
        box.getCenter(modelCenter);

        assembly.group.position.x = -modelCenter.x;
        assembly.group.position.y = -box.min.y;
        assembly.group.position.z = -modelCenter.z;

        assembly.group.children.forEach((child) => {
          child.userData.origPosY = child.position.y;
          child.userData.origPosX = child.position.x;
          child.userData.origPosZ = child.position.z;
        });

        const pivotYOffset = modelSize.y * 0.44;
        instGroup.position.set(0, -pivotYOffset, 0);
        instGroup.rotation.set(0, 0, 0);

        const computeFramingPose = (viewW: number, viewH: number) => {
          const safeW = Math.max(viewW, 1);
          const safeH = Math.max(viewH, 1);
          const asp = safeW / safeH;
          const fovYRad = (camera.fov * Math.PI) / 180;
          const tanHalfY = Math.tan(fovYRad / 2);
          const tanHalfX = tanHalfY * asp;
          const isNarrowOrPortrait = safeW <= 768 || asp < 1.05;
          const marginScale = isNarrowOrPortrait ? 1.56 : 1.28;
          const minFloor = isNarrowOrPortrait ? 4.8 : 3.8;

          const boundingWidth = Math.max(
            modelSize.x * 1.15,
            Math.hypot(modelSize.x * 0.92, modelSize.z * 0.75)
          );
          const boundingHeight = modelSize.y * 1.12;

          const distForHeight = (boundingHeight / (2 * tanHalfY)) * marginScale;
          const distForWidth = (boundingWidth / (2 * tanHalfX)) * marginScale;
          const dist = Math.max(distForHeight, distForWidth, minFloor);

          return {
            dist,
            x: -dist * 0.40,
            y: dist * 0.22 + modelSize.y * 0.05,
            z: dist * 0.89,
          };
        };

        camera.aspect = curW / Math.max(curH, 1);
        camera.updateProjectionMatrix();

        const initPose = computeFramingPose(curW, curH);
        camera.position.set(initPose.x, initPose.y, initPose.z);
        camera.lookAt(0, 0, 0);

        initialCameraPosRef.current = { x: initPose.x, y: initPose.y, z: initPose.z };
        initialRotationRef.current = { x: 0, y: 0 };

        // PROCEDURAL STUDIO GROUND CONTACT SHADOW DISC
        const shadowTexture = createContactShadowTexture();
        const shadowDiameter = Math.max(modelSize.x, modelSize.z) * 1.5;
        const shadowGeo = new THREE.PlaneGeometry(shadowDiameter, shadowDiameter);
        const shadowMat = new THREE.MeshBasicMaterial({
          map: shadowTexture,
          transparent: true,
          opacity: 0.86,
          depthWrite: false,
        });
        const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
        shadowPlane.rotation.x = -Math.PI / 2;
        shadowPlane.position.y = -0.006;
        instGroup.add(shadowPlane);

        let totalMeshCount = 0;
        instGroup.traverse((obj) => {
          if (obj instanceof THREE.Mesh) totalMeshCount++;
        });

        renderer.setPixelRatio(getOptimalPixelRatio(isSoftwareGl));
        renderer.setSize(curW, curH, false);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        rendererRef.current = renderer;

        // RoomEnvironment IBL is only used by PBR Standard materials (skip on constrained Lambert devices to eliminate startup stall)
        if (!isConstrainedDevice) {
          const pmremGenerator = new THREE.PMREMGenerator(renderer);
          scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
          pmremGenerator.dispose();
        }

        const dom = renderer.domElement;
        dom.style.display = 'block';
        dom.style.width = '100%';
        dom.style.height = '100%';
        dom.style.touchAction = touchModeRef.current === 'orbit' ? 'none' : 'pan-y';
        container.replaceChildren();
        container.appendChild(dom);

        // 5B. THREE.JS ORBITCONTROLS
        const controls = new OrbitControls(camera, dom);
        controls.enableDamping = !isSoftwareGl;
        controls.dampingFactor = 0.08;
        controls.enableRotate = true;
        controls.enableZoom = true;
        controls.enablePan = true;
        controls.screenSpacePanning = true;
        controls.rotateSpeed = 0.85;
        controls.zoomSpeed = 1.15;
        controls.panSpeed = 0.85;
        controls.minPolarAngle = 0.12;
        controls.maxPolarAngle = Math.PI * 0.56;
        controls.minDistance = initPose.dist * 0.35;
        controls.maxDistance = initPose.dist * 2.5;
        controls.autoRotate = autoRotateRef.current;
        controls.autoRotateSpeed = 1.35;
        controls.touches = {
          ONE: THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY_PAN,
        };
        controls.mouseButtons = {
          LEFT: dragModeRef.current === 'pan' ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE,
          MIDDLE: THREE.MOUSE.DOLLY,
          RIGHT: THREE.MOUSE.PAN,
        };
        controls.enabled = touchModeRef.current === 'orbit';
        controls.target.set(0, 0, 0);
        controls.update();
        controlsRef.current = controls;

        // 6. DEMAND-DRIVEN & VISIBILITY-AWARE ANIMATION LOOP
        let animationFrameId: number | null = null;
        let paceTimeoutId: number | null = null;
        let isPageVisible = typeof document !== 'undefined' ? !document.hidden : true;
        let isInViewport = true;
        let dampingUntil = 0;
        const shouldPaceFrames = isSoftwareGl || isMobileDevice() || isLowEndDevice();
        const clock = new THREE.Clock();

        const yAxis = new THREE.Vector3(0, 1, 0);
        const rotOffset = new THREE.Vector3();

        const hasMechanicalMotion = Boolean(
          (gcAssembly && (gcAssembly.fanGroup || gcAssembly.flameMaterial)) ||
            (isDissolution && assembly.rotatingShafts?.length) ||
            (isViscometer && assembly.rotatingShafts?.length) ||
            (isFriability && assembly.rotatingShafts?.length) ||
            (isDisintegration && assembly.animatedGroup) ||
            (isCentrifuge && assembly.rotatingPart) ||
            (isRotaryEvaporator && assembly.rotatingPart) ||
            (isVortexMixer && assembly.vibratingPart) ||
            ((isMagneticStirrer ||
              isGlasswareWasher ||
              isIseMeter ||
              isTocAnalyzer ||
              isWaterBath ||
              isIchClimaticChamber ||
              isDumasAnalyzer ||
              isMicrowaveDigester) &&
              assembly.rotatingPart)
        );

        const pauseLoop = () => {
          if (animationFrameId !== null) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
          }
          if (paceTimeoutId !== null) {
            clearTimeout(paceTimeoutId);
            paceTimeoutId = null;
          }
        };
        pauseLoopRef.current = pauseLoop;

        const scheduleRender = () => {
          if (isDisposed || !isPageVisible || !isInViewport || isModalOpenRef.current) return;
          if (paceTimeoutId !== null) {
            clearTimeout(paceTimeoutId);
            paceTimeoutId = null;
          }
          if (animationFrameId === null) {
            animationFrameId = requestAnimationFrame(animate);
          }
        };
        requestRenderRef.current = scheduleRender;

        const onControlsStart = () => {
          isDraggingRef.current = true;
          hasUserInteractedZoomRef.current = true;
          dampingUntil = performance.now() + 450;
          scheduleRender();
        };
        const onControlsEnd = () => {
          isDraggingRef.current = false;
          dampingUntil = performance.now() + 380;
          scheduleRender();
        };
        const onControlsChange = () => {
          dampingUntil = performance.now() + 320;
          scheduleRender();
        };
        controls.addEventListener('start', onControlsStart);
        controls.addEventListener('end', onControlsEnd);
        controls.addEventListener('change', onControlsChange);

        setTargetRotationRef.current = (_x: number, _y: number) => {
          controls.target.set(0, 0, 0);
          controls.update();
          scheduleRender();
        };

        stepRotateRef.current = (deltaRad: number) => {
          hasUserInteractedZoomRef.current = true;
          rotOffset.copy(camera.position).sub(controls.target);
          rotOffset.applyAxisAngle(yAxis, deltaRad);
          camera.position.copy(controls.target).add(rotOffset);
          controls.update();
          scheduleRender();
        };

        let frameCount = 0;
        let lastFpsTime = performance.now();
        let lastStatsUpdateTime = 0;

        function animate() {
          animationFrameId = null;
          if (isDisposed || !isPageVisible || !isInViewport || isModalOpenRef.current) return;

          const elapsedTime = clock.getElapsedTime();
          const now = performance.now();

          frameCount++;
          if (now - lastFpsTime >= 500) {
            const calculatedFps = Math.round((frameCount * 1000) / (now - lastFpsTime));
            frameCount = 0;
            lastFpsTime = now;

            if (showDiagnosticsRef.current && now - lastStatsUpdateTime >= 600) {
              lastStatsUpdateTime = now;
              setDiagnostics({
                fps: calculatedFps,
                drawCalls: renderer.info.render.calls,
                triangles: renderer.info.render.triangles,
                geometries: renderer.info.memory.geometries,
                textures: renderer.info.memory.textures,
                meshCount: totalMeshCount,
              });
            }
          }

          controls.autoRotate = autoRotateRef.current && !isDraggingRef.current;
          controls.update();

          // Smooth exponential damping for modular exploded separation view (only runs while settling)
          let explodeStillMoving = false;
          if (explodeDirtyRef.current && assemblyRef.current && assemblyRef.current.group) {
            const targetExplode = explodedProgressRef.current;
            const children = assemblyRef.current.group.children;
            const count = children.length;
            const midIndex = (count - 1) / 2;
            for (let i = 0; i < count; i++) {
              const child = children[i];
              if (child.userData.origPosY !== undefined) {
                const origY = child.userData.origPosY as number;
                const origX = (child.userData.origPosX as number) || 0;
                const origZ = (child.userData.origPosZ as number) || 0;

                const verticalDisp = (i - midIndex) * 0.32 * targetExplode;
                const radialDispX = origX !== 0 ? Math.sign(origX) * 0.22 * targetExplode : 0;
                const radialDispZ = origZ !== 0 ? Math.sign(origZ) * 0.22 * targetExplode : 0;

                const destY = origY + verticalDisp;
                const destX = origX + radialDispX;
                const destZ = origZ + radialDispZ;

                const dy = destY - child.position.y;
                const dx = destX - child.position.x;
                const dz = destZ - child.position.z;
                if (Math.abs(dy) > 0.0008 || Math.abs(dx) > 0.0008 || Math.abs(dz) > 0.0008) {
                  explodeStillMoving = true;
                  child.position.y += dy * 0.14;
                  child.position.x += dx * 0.14;
                  child.position.z += dz * 0.14;
                } else {
                  child.position.set(destX, destY, destZ);
                }
              }
            }
            if (!explodeStillMoving) {
              explodeDirtyRef.current = false;
            }
          }

          // Run subtle mechanical sub-animations only on capable GPUs or when user actively rotates
          const allowMechanicalMotion = hasMechanicalMotion && (!shouldPaceFrames || autoRotateRef.current);
          if (allowMechanicalMotion) {
            if (gcAssembly?.fanGroup) {
              gcAssembly.fanGroup.rotation.z += 0.08;
            }
            if (isDissolution && assemblyRef.current?.rotatingShafts) {
              assemblyRef.current.rotatingShafts.forEach((shaft) => {
                shaft.rotation.y += 0.05;
              });
            }
            if (isViscometer && assemblyRef.current?.rotatingShafts) {
              assemblyRef.current.rotatingShafts.forEach((shaft) => {
                shaft.rotation.y += 0.06;
              });
            }
            if (isFriability && assemblyRef.current?.rotatingShafts) {
              assemblyRef.current.rotatingShafts.forEach((shaft) => {
                shaft.rotation.z += 0.025;
              });
            }
            if (isDisintegration && assemblyRef.current?.animatedGroup) {
              assemblyRef.current.animatedGroup.position.y = 0.52 + Math.sin(elapsedTime * 3) * 0.08;
            }
            if (isCentrifuge && assemblyRef.current?.rotatingPart) {
              assemblyRef.current.rotatingPart.rotation.y += 0.08;
            }
            if (isRotaryEvaporator && assemblyRef.current?.rotatingPart) {
              assemblyRef.current.rotatingPart.rotation.z += 0.04;
            }
            if (isVortexMixer && assemblyRef.current?.vibratingPart) {
              assemblyRef.current.vibratingPart.position.x = Math.sin(elapsedTime * 40) * 0.003;
              assemblyRef.current.vibratingPart.position.z = Math.cos(elapsedTime * 40) * 0.003;
            }
            if (
              (isMagneticStirrer ||
                isGlasswareWasher ||
                isIseMeter ||
                isTocAnalyzer ||
                isWaterBath ||
                isIchClimaticChamber ||
                isDumasAnalyzer ||
                isMicrowaveDigester) &&
              assemblyRef.current?.rotatingPart
            ) {
              assemblyRef.current.rotatingPart.rotation.y += isWaterBath
                ? 0.16
                : isIchClimaticChamber
                ? 0.14
                : isMagneticStirrer || isIseMeter
                ? 0.12
                : isDumasAnalyzer
                ? 0.008
                : isMicrowaveDigester
                ? 0.012
                : isTocAnalyzer
                ? 0.008
                : 0.04;
            }
          }

          renderer.render(scene, camera);

          const isDamping = controls.enableDamping && now < dampingUntil;
          const needsNextFrame =
            autoRotateRef.current ||
            isDraggingRef.current ||
            isDamping ||
            explodeStillMoving ||
            allowMechanicalMotion;

          if (needsNextFrame) {
            if (shouldPaceFrames && !isDraggingRef.current && !isDamping) {
              paceTimeoutId = window.setTimeout(() => {
                paceTimeoutId = null;
                if (
                  !isDisposed &&
                  isPageVisible &&
                  isInViewport &&
                  !isModalOpenRef.current &&
                  animationFrameId === null
                ) {
                  animationFrameId = requestAnimationFrame(animate);
                }
              }, 33);
            } else {
              animationFrameId = requestAnimationFrame(animate);
            }
          }
        }

        scheduleRender();

        const onVisibilityChange = () => {
          isPageVisible = !document.hidden;
          if (!isPageVisible) {
            pauseLoop();
          } else {
            scheduleRender();
          }
        };
        document.addEventListener('visibilitychange', onVisibilityChange);

        let intersectionObserver: IntersectionObserver | null = null;
        if (typeof IntersectionObserver !== 'undefined') {
          intersectionObserver = new IntersectionObserver(
            (entries) => {
              const visible = entries[0]?.isIntersecting ?? true;
              isInViewport = visible;
              if (!visible) {
                pauseLoop();
              } else {
                scheduleRender();
              }
            },
            { threshold: 0.01 }
          );
          intersectionObserver.observe(container);
        }

        // 7. THROTTLED DESKTOP-ONLY POINTER HOVER RAYCAST & UNIFIED RESIZE HANDLER
        let lastHoverRaycastTime = 0;
        const interactiveMeshes = assembly.interactiveMeshes;
        const interactiveList = interactiveMeshes.map((im) => im.mesh);
        let lastHoveredNameEn = '';

        const onPointerMoveHover = (e: PointerEvent) => {
          if (e.pointerType === 'touch' || isDraggingRef.current || !cameraRef.current || !assemblyRef.current) {
            return;
          }
          const now = performance.now();
          if (now - lastHoverRaycastTime < 85) return;
          lastHoverRaycastTime = now;

          const rect = container.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          mouseCoordsRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          mouseCoordsRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

          raycasterRef.current.setFromCamera(mouseCoordsRef.current, cameraRef.current);
          const intersects = raycasterRef.current.intersectObjects(interactiveList, true);

          if (intersects.length > 0) {
            let topObj: THREE.Object3D | null = intersects[0].object;
            let matched = null;
            while (topObj && !matched) {
              matched = interactiveMeshes.find((im) => im.mesh === topObj);
              topObj = topObj.parent;
            }
            if (matched && matched.nameEn !== lastHoveredNameEn) {
              lastHoveredNameEn = matched.nameEn;
              setHoveredModule({ en: matched.nameEn, ar: matched.nameAr });
            }
          } else if (lastHoveredNameEn !== '') {
            lastHoveredNameEn = '';
            setHoveredModule(null);
          }
        };

        let resizeRafId: number | null = null;
        let lastObservedWidth = curW;
        let lastObservedHeight = curH;
        let lastPixelRatio = getOptimalPixelRatio(isSoftwareGl);

        const applyResize = () => {
          resizeRafId = null;
          if (isDisposed || !container || !rendererRef.current || !cameraRef.current) return;
          const newWidth = container.clientWidth;
          const newHeight = container.clientHeight;
          if (newWidth <= 0 || newHeight <= 0) return;
          const nextPixelRatio = getOptimalPixelRatio(isSoftwareGl);
          if (
            newWidth === lastObservedWidth &&
            newHeight === lastObservedHeight &&
            nextPixelRatio === lastPixelRatio
          ) {
            return;
          }
          lastObservedWidth = newWidth;
          lastObservedHeight = newHeight;
          lastPixelRatio = nextPixelRatio;

          const newAspect = newWidth / newHeight;
          cameraRef.current.aspect = newAspect;
          cameraRef.current.updateProjectionMatrix();
          rendererRef.current.setPixelRatio(nextPixelRatio);
          rendererRef.current.setSize(newWidth, newHeight, false);

          const nextPose = computeFramingPose(newWidth, newHeight);
          initialCameraPosRef.current = { x: nextPose.x, y: nextPose.y, z: nextPose.z };
          controls.minDistance = nextPose.dist * 0.35;
          controls.maxDistance = nextPose.dist * 2.5;

          if (!hasUserInteractedZoomRef.current && cameraRef.current) {
            cameraRef.current.position.set(nextPose.x, nextPose.y, nextPose.z);
            controls.target.set(0, 0, 0);
          }
          controls.update();
          scheduleRender();
        };

        const handleResize = () => {
          if (resizeRafId !== null) {
            cancelAnimationFrame(resizeRafId);
          }
          resizeRafId = requestAnimationFrame(applyResize);
        };

        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(container);
        window.addEventListener('resize', handleResize);
        window.addEventListener('orientationchange', handleResize);
        dom.addEventListener('pointermove', onPointerMoveHover);

        cleanupRenderer = () => {
          pauseLoop();
          pauseLoopRef.current = null;
          requestRenderRef.current = null;
          document.removeEventListener('visibilitychange', onVisibilityChange);
          intersectionObserver?.disconnect();
          if (resizeRafId !== null) {
            cancelAnimationFrame(resizeRafId);
          }
          resizeObserver.disconnect();
          window.removeEventListener('resize', handleResize);
          window.removeEventListener('orientationchange', handleResize);
          dom.removeEventListener('pointermove', onPointerMoveHover);
          controls.removeEventListener('start', onControlsStart);
          controls.removeEventListener('end', onControlsEnd);
          controls.removeEventListener('change', onControlsChange);
          controls.dispose();
          controlsRef.current = null;

          shadowGeo.dispose();
          shadowMat.dispose();
          shadowTexture.dispose();

          scene.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
              if (obj.geometry) {
                obj.geometry.dispose();
              }
              if (obj.material) {
                if (Array.isArray(obj.material)) {
                  obj.material.forEach((m) => {
                    if (m.map) m.map.dispose();
                    m.dispose();
                  });
                } else {
                  if (obj.material.map) obj.material.map.dispose();
                  obj.material.dispose();
                }
              }
            }
          });

          if (container.contains(dom)) {
            container.removeChild(dom);
          }
          if (scene.environment) {
            scene.environment.dispose();
            scene.environment = null;
          }
          scene.clear();
          renderer.renderLists.dispose();
          renderer.dispose();
          try {
            renderer.forceContextLoss();
          } catch {
            // Ignore if context was already lost
          }
        };
      })
      .catch((err) => {
        console.error('Failed to load 3D instrument builder:', err);
      });

    // CLEANUP WITH DEEP RESOURCE DISPOSAL TO PREVENT WEBGL CONTEXT LEAKS
    return () => {
      isDisposed = true;
      cleanupRenderer?.();
    };
  }, [instrument?.id, theme]);

  const handleZoom = (delta: number) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    hasUserInteractedZoomRef.current = true;
    const offset = cam.position.clone().sub(ctrl.target);
    const currentDist = offset.length();
    const minDist = ctrl.minDistance || 1.2;
    const maxDist = ctrl.maxDistance || 16;
    const nextDist = Math.max(minDist, Math.min(maxDist, currentDist + delta));
    offset.setLength(nextDist);
    cam.position.copy(ctrl.target).add(offset);
    ctrl.update();
    requestRenderRef.current?.();
  };

  const handleAnglePreset = (preset: 'front' | 'isometric' | 'top') => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    hasUserInteractedZoomRef.current = true;
    const initPos = initialCameraPosRef.current;
    const baseDist = Math.hypot(initPos.x, initPos.y, initPos.z) || 5.0;
    ctrl.target.set(0, 0, 0);
    if (preset === 'front') {
      cam.position.set(0, baseDist * 0.14, baseDist * 0.96);
    } else if (preset === 'isometric') {
      cam.position.set(initPos.x, initPos.y, initPos.z);
    } else if (preset === 'top') {
      cam.position.set(0, baseDist * 0.92, baseDist * 0.34);
    }
    ctrl.update();
    requestRenderRef.current?.();
  };

  const handleResetCamera = () => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (cam && ctrl) {
      hasUserInteractedZoomRef.current = false;
      const initPos = initialCameraPosRef.current;
      ctrl.target.set(0, 0, 0);
      cam.position.set(initPos.x, initPos.y, initPos.z);
      ctrl.update();
      requestRenderRef.current?.();
    }
  };

  const currentMetrics = isUhplc
    ? [
        { labelEn: 'MAX PRESSURE', labelAr: 'أقصى ضغط هيدروليكي', val: '1,500 BAR (22,000 psi)' },
        { labelEn: 'PARTICLE SIZE', labelAr: 'حجم حبيبات الحشوة', val: '1.7 µm Sub-2µm' },
        { labelEn: 'DETECTOR SPEED', labelAr: 'سرعة التقاط الكاشف', val: '240 Hz Light-Pipe' },
        { labelEn: 'RUN DURATION', labelAr: 'متوسط زمن الفحص', val: '1 - 3 Min (10x Speed)' },
      ]
    : isGc
    ? [
        { labelEn: 'MAX OVEN TEMP', labelAr: 'حرارة الفرن', val: '450 °C' },
        { labelEn: 'CARRIER GAS', labelAr: 'الغاز الحامل', val: 'He / H2 / N2' },
        { labelEn: 'INJECTION', labelAr: 'نمط الحقن', val: 'Split / Splitless' },
        { labelEn: 'DETECTOR', labelAr: 'الكاشف', val: 'Capillary FID/MS' },
      ]
    : isIc
    ? [
        { labelEn: 'SENSITIVITY', labelAr: 'حد الحساسية', val: 'Sub-ppb' },
        { labelEn: 'FLUIDIC PATH', labelAr: 'المسار المائي', val: 'PEEK Metal-Free' },
        { labelEn: 'ELUENT GEN', labelAr: 'توليد المحلول', val: 'RFIC Electrolytic' },
        { labelEn: 'SUPPRESSION', labelAr: 'التخميد الغشائي', val: 'Continuous ERS' },
      ]
    : isIcp
    ? [
        { labelEn: 'PLASMA TEMP', labelAr: 'حرارة البلازما', val: '10,000 K' },
        { labelEn: 'MASS LIMIT', labelAr: 'حد كشف الكتلة', val: 'Sub-ppt' },
        { labelEn: 'MULTI-ELEMENT', labelAr: 'سرعة التحليل', val: '73 Elements/min' },
        { labelEn: 'CRC CELL', labelAr: 'خلية التصادم', val: 'Helium KED' },
      ]
    : isUvVis
    ? [
        { labelEn: 'WAVELENGTH', labelAr: 'مجال الأطوال الموجية', val: '190 - 1100 nm' },
        { labelEn: 'OPTICAL GEOMETRY', labelAr: 'النظام البصري', val: 'Double-Beam Chopper' },
        { labelEn: 'BANDWIDTH', labelAr: 'عرض حزمة الشق', val: '1.0 nm Precision' },
        { labelEn: 'PHOTOMETRIC NOISE', labelAr: 'الضجيج الضوئي', val: '< 0.00005 Abs' },
      ]
    : isFtir
    ? [
        { labelEn: 'SPECTRAL RANGE', labelAr: 'المجال الطيفي', val: '4000 - 400 cm⁻¹' },
        { labelEn: 'RESOLUTION', labelAr: 'دقة الفصل الطيفي', val: '0.5 cm⁻¹' },
        { labelEn: 'INTERFEROMETER', labelAr: 'مقياس التداخل', val: 'Michelson / He-Ne' },
        { labelEn: 'SAMPLING', labelAr: 'المعاينة البصرية', val: 'Diamond Crystal ATR' },
      ]
    : isAas
    ? [
        { labelEn: 'ATOMIZATION', labelAr: 'أنماط التذرية', val: 'Flame (Air-C2H2) & ETAAS' },
        { labelEn: 'DETECTION LIMIT', labelAr: 'حد الكشف', val: 'Sub-ppb / ppm' },
        { labelEn: 'LAMP TURRET', labelAr: 'برج المصابيح', val: '8-HCL Auto Carousel' },
        { labelEn: 'CORRECTION', labelAr: 'تصحيح الخلفية', val: 'Zeeman & D2 Arc' },
      ]
    : isRaman
    ? [
        { labelEn: 'EXCITATION LASERS', labelAr: 'أطوال موجة الليزر', val: '532 / 785 / 1064 nm' },
        { labelEn: 'SPECTRAL SHIFT', labelAr: 'المجال الطيفي لرامان', val: '50 - 4000 cm⁻¹' },
        { labelEn: 'CONFOCAL DEPTH', labelAr: 'الدقة البؤرية المكانية', val: '< 0.5 µm Spatial' },
        { labelEn: 'REGULATORY COMPLIANCE', labelAr: 'المعايير الدستورية', val: 'USP <858> / EP 2.2.48' },
      ]
    : isDissolution
    ? [
        { labelEn: 'VESSEL CAPACITY', labelAr: 'سعة الأوعية', val: '6 / 8 Positions (USP 1 & 2)' },
        { labelEn: 'BATH STABILITY', labelAr: 'ثبات حرارة الحمام', val: '37.0 °C ± 0.5 °C' },
        { labelEn: 'PADDLE SPEED', labelAr: 'سرعة التحريك', val: '20 - 250 RPM (±1 RPM)' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <711> / EP 2.9.3' },
      ]
    : isHardness
    ? [
        { labelEn: 'FORCE RANGE', labelAr: 'مجال قياس القوة', val: '3 - 800 N (±1 N)' },
        { labelEn: 'PARAMETERS', labelAr: 'المعايير المقاسة', val: 'Hardness / Thick / Diam / Wt' },
        { labelEn: 'MEASURING MODE', labelAr: 'نمط التحميل', val: 'Linear Force / Speed' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <1217> / EP 2.9.8' },
      ]
    : isViscometer
    ? [
        { labelEn: 'VISCOSITY RANGE', labelAr: 'مجال قياس اللزوجة', val: '1 to 100M mPa·s (cP)' },
        { labelEn: 'SPEED RANGE', labelAr: 'مجال سرعة الدوران', val: '0.01 to 250 RPM' },
        { labelEn: 'TORQUE PRECISION', labelAr: 'دقة عزم الدوران', val: '± 1.0% Full Scale' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة القياسية', val: 'ASTM D2196 / USP <912>' },
      ]
    : isParticleSize
    ? [
        { labelEn: 'SIZE RANGE', labelAr: 'مجال قياس الحجم', val: '0.01 to 3,500 µm' },
        { labelEn: 'LASER SOURCES', labelAr: 'مصادر الليزر', val: 'Dual Red & Blue Solid-State' },
        { labelEn: 'OPTICAL SYSTEM', labelAr: 'المسار البصري', val: 'Reverse Fourier Mie' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة القياسية', val: 'ISO 13320 / USP <429>' },
      ]
    : isDisintegration
    ? [
        { labelEn: 'STROKE FREQUENCY', labelAr: 'تردد السكتات', val: '29 - 32 Cycles/min' },
        { labelEn: 'STROKE HEIGHT', labelAr: 'ارتفاع الحركة', val: '55 ± 2 mm' },
        { labelEn: 'BATH CONTROL', labelAr: 'حرارة الحمام المائي', val: '37.0 °C ± 0.5 °C' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <701> / EP 2.9.1' },
      ]
    : isFriability
    ? [
        { labelEn: 'ROTATION SPEED', labelAr: 'سرعة الدوران', val: '25 ± 1 RPM' },
        { labelEn: 'TOTAL CYCLES', labelAr: 'عدد الدورات المسبق', val: '100 Turns (USP Standard)' },
        { labelEn: 'DRUM CONFIG', labelAr: 'نوع الأسطوانة', val: 'Dual Roche Perspex Drum' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <1216> / EP 2.9.7' },
      ]
    : isDensity
    ? [
        { labelEn: 'DENSITY ACCURACY', labelAr: 'دقة قياس الكثافة', val: '0.00005 g/cm³' },
        { labelEn: 'REFRACTIVE INDEX', labelAr: 'دقة معامل الانكسار', val: '± 0.00002 nD' },
        { labelEn: 'PELTIER CONTROL', labelAr: 'الضبط الحراري بيلتيير', val: '15 - 60 °C (±0.02 °C)' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة القياسية', val: 'USP <841>/<831>, ASTM D4052' },
      ]
    : isMelting
    ? [
        { labelEn: 'TEMP RANGE', labelAr: 'مجال درجات الحرارة', val: 'Ambient to 400 °C' },
        { labelEn: 'RAMP RATE', labelAr: 'معدل التسخين الدقيق', val: '0.1 to 20 °C/min' },
        { labelEn: 'OPTICAL CAMERA', labelAr: 'كاميرا المراقبة الآلية', val: 'CMOS Video Meniscus Zoom' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <741> / EP 2.2.14' },
      ]
    : isMicroBalance
    ? [
        { labelEn: 'READABILITY (d)', labelAr: 'الحساسية الرقمية', val: '0.1 µg (0.0001 mg)' },
        { labelEn: 'MAX CAPACITY', labelAr: 'السعة القصوى', val: '2.1 g – 21 g' },
        { labelEn: 'DRAFT SHIELD', labelAr: 'الحجرة العازلة', val: 'Dual-Nested Motorized' },
        { labelEn: 'MINWEIGH (USP <41>)', labelAr: 'أقل وزن مسموح', val: '0.21 mg (Standard)' },
      ]
    : isTopLoadingBalance
    ? [
        { labelEn: 'READABILITY (d)', labelAr: 'الحساسية الرقمية', val: '1 mg (0.001 g)' },
        { labelEn: 'MAX CAPACITY', labelAr: 'السعة القصوى', val: '6,200 g (6.2 kg)' },
        { labelEn: 'PROTECTION RATING', labelAr: 'معيار الحماية', val: 'IP54 Washdown Chassis' },
        { labelEn: 'PAN DIMENSION', labelAr: 'أبعاد الكفة', val: '170 × 205 mm 316L SS' },
      ]
    : isMoistureAnalyzer
    ? [
        { labelEn: 'HEATING SOURCE', labelAr: 'مصدر التسخين', val: '400 W Circular Halogen' },
        { labelEn: 'TEMP RANGE', labelAr: 'مجال الحرارة', val: '40 – 230 °C (Pt1000)' },
        { labelEn: 'MOISTURE RES.', labelAr: 'دقة الرطوبة %MC', val: '0.001% (0.1 mg)' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة القياسية', val: 'USP <731> / EP 2.2.32' },
      ]
    : isGravimetricDiluter
    ? [
        { labelEn: 'SOLID DOSING', labelAr: 'تلقيم المسحوق', val: '0.1 mg – 5 g (0.01 mg d)' },
        { labelEn: 'SOLVENT PATH', labelAr: 'مسار المذيبات', val: 'Virgin PTFE & Sapphire' },
        { labelEn: 'CONTAINMENT', labelAr: 'الحماية السمية', val: 'OEB 4 / OEB 5 Sealed' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <1251> / ISO 8655' },
      ]
    : isCalibrationWeights
    ? [
        { labelEn: 'ACCURACY CLASS', labelAr: 'رتبة الدقة', val: 'OIML E1/E2 & ASTM Cl.1' },
        { labelEn: 'WEIGHT RANGE', labelAr: 'مدى الكتل', val: '1 mg – 200 g Complete' },
        { labelEn: 'ALLOY DENSITY', labelAr: 'كثافة السبيكة', val: '8000 kg/m³ (Non-Mag)' },
        { labelEn: 'CERTIFICATION', labelAr: 'الاعتماد الدولي', val: 'ISO/IEC 17025 (k=2)' },
      ]
    : isBalance
    ? [
        { labelEn: 'READABILITY (d)', labelAr: 'الحساسية الرقمية', val: '0.1 mg (0.0001 g)' },
        { labelEn: 'MAX CAPACITY', labelAr: 'السعة القصوى', val: '220 g (Full Tare)' },
        { labelEn: 'WEIGHING CELL', labelAr: 'خلية القياس', val: 'Monolithic EMFC' },
        { labelEn: 'CALIBRATION', labelAr: 'المعايرة الذاتية', val: 'isoCAL / FACT Auto' },
      ]
    : isFumeHood
    ? [
        { labelEn: 'FACE VELOCITY', labelAr: 'سرعة سحب الهواء', val: '0.50 m/s (100 FPM)' },
        { labelEn: 'SASH OPENING', labelAr: 'ارتفاع فتحة الساش', val: '400 mm Working Stop' },
        { labelEn: 'WORKTOP RESIN', labelAr: 'سطح العمل الكيميائي', val: 'Acid-Resistant Epoxy' },
        { labelEn: 'CONTAINMENT', labelAr: 'معيار الاحتواء والسلامة', val: 'EN 14175 / ASHRAE 110' },
      ]
    : isCentrifuge
    ? [
        { labelEn: 'MAX SPEED', labelAr: 'السرعة القصوى RCF', val: '15,000 RPM (21,380 ×g)' },
        { labelEn: 'TEMP CONTROL', labelAr: 'الضبط الحراري', val: '-10 °C to +40 °C (CFC-Free)' },
        { labelEn: 'ROTOR CAPACITY', labelAr: 'سعة عضو الدوران', val: '24 × 1.5/2.0 mL' },
        { labelEn: 'SAFETY INTERLOCK', labelAr: 'حساس الأمان وعدم التوازن', val: 'Dual Motorized Lid Lock' },
      ]
    : isRotaryEvaporator
    ? [
        { labelEn: 'ROTATION SPEED', labelAr: 'سرعة دوران الدورق', val: '20 - 280 RPM (Brushless)' },
        { labelEn: 'BATH TEMP', labelAr: 'حرارة الحمام المائي', val: 'Ambient to 210 °C' },
        { labelEn: 'CONDENSER AREA', labelAr: 'مساحة سطح التكثيف', val: '1500 cm² Spiral Glass' },
        { labelEn: 'VACUUM SEAL', labelAr: 'إحكام التفريغ PTFE', val: '< 2 mbar Limit' },
      ]
    : isUltrasonicBath
    ? [
        { labelEn: 'ULTRASONIC FREQ', labelAr: 'التردد الصوتي الفعال', val: '37 kHz / 80 kHz Dual' },
        { labelEn: 'PEAK HF POWER', labelAr: 'قدرة التكهف القصوى', val: '400 W (160 W Effective)' },
        { labelEn: 'TANK CAPACITY', labelAr: 'سعة حوض التكهف', val: '5.7 L Stainless SUS304' },
        { labelEn: 'PROCESSING MODES', labelAr: 'أنماط المعالجة الرقمية', val: 'Pulse Degas & Sweep' },
      ]
    : isSpeManifold
    ? [
        { labelEn: 'EXTRACTION PORTS', labelAr: 'منافذ الاستخلاص', val: '24 Independent Ports' },
        { labelEn: 'FLOW CONTROL', labelAr: 'التحكم بالتدفق', val: 'Individual PTFE Stopcocks' },
        { labelEn: 'VACUUM CHAMBER', labelAr: 'حوض التفريغ الزجاجي', val: 'Borosilicate Glass Block' },
        { labelEn: 'COMPLIANCE', labelAr: 'المطابقة الدستورية', val: 'USP <621> / EPA 525' },
      ]
    : isVortexMixer
    ? [
        { labelEn: 'SPEED RANGE', labelAr: 'مجال سرعة المزج', val: '0 - 3000 RPM Stepless' },
        { labelEn: 'ORBITAL DIAMETER', labelAr: 'قطر المدار الاهتزازي', val: '4.5 mm Hydrodynamic Orbit' },
        { labelEn: 'OPERATING MODES', labelAr: 'أوضاع التشغيل', val: 'Touch-Start & Continuous' },
        { labelEn: 'BASE STABILITY', labelAr: 'ثبات القاعدة والوزن', val: '3.8 kg Die-Cast Zinc' },
      ]
    : isMagneticStirrer
    ? [
        { labelEn: 'MAX TEMPERATURE', labelAr: 'أقصى درجة حرارة', val: '340 °C (Ceramic Plate)' },
        { labelEn: 'SPEED RANGE', labelAr: 'مجال سرعة التحريك', val: '50 - 1500 RPM' },
        { labelEn: 'TEMP ACCURACY', labelAr: 'دقة التحكم بالحرارة', val: '±0.2 °C (Pt1000 Probe)' },
        { labelEn: 'MAX STIR VOLUME', labelAr: 'أقصى حجم تحريك', val: '20 L (H2O)' },
      ]
    : isSolventFiltration
    ? [
        { labelEn: 'MEMBRANE DIAMETER', labelAr: 'قطر غشاء الترشيح', val: '47 mm (0.45 / 0.22 µm)' },
        { labelEn: 'FLASK CAPACITY', labelAr: 'سعة قارورة التفريغ', val: '1000 mL Borosilicate 3.3' },
        { labelEn: 'FUNNEL VOLUME', labelAr: 'سعة قمع الترشيح', val: '300 mL Graduated' },
        { labelEn: 'COMPLIANCE', labelAr: 'المطابقة الدستورية', val: 'USP <621> / EP 2.2.46' },
      ]
    : isBottleTopDispenser
    ? [
        { labelEn: 'VOLUME RANGE', labelAr: 'مجال الحجم القابل للصرف', val: '2.5 - 25.0 mL (0.5 Step)' },
        { labelEn: 'INACCURACY (A)', labelAr: 'معامل الخطأ الحجمي', val: '≤ ±0.5% (Max Volume)' },
        { labelEn: 'IMPRECISION (CV)', labelAr: 'معامل التكرارية', val: '≤ 0.1% (High Precision)' },
        { labelEn: 'FLUID PATH RESISTANCE', labelAr: 'مقاومة مسار السائل', val: 'Al2O3 / Borosilicate / PTFE' },
      ]
    : isUltrapureWater
    ? [
        { labelEn: 'WATER RESISTIVITY', labelAr: 'المقاومة النوعية للمياه', val: '18.2 MΩ·cm at 25 °C' },
        { labelEn: 'TOTAL ORGANIC CARBON', labelAr: 'الكربون العضوي الكلي', val: 'TOC ≤ 5 ppb (Dual UV)' },
        { labelEn: 'ENDOTOXIN LEVEL', labelAr: 'مستوى السموم البكتيرية', val: '< 0.001 EU/mL (Pyrogen Free)' },
        { labelEn: 'DISPENSING FLOW', labelAr: 'معدل تدفق التوزيع', val: 'Up to 2.0 L/min Drop-by-Drop' },
      ]
    : isGlasswareWasher
    ? [
        { labelEn: 'THERMAL DISINFECTION', labelAr: 'درجة التعقيم الحراري', val: 'Up to 93 °C (A0 = 3000)' },
        { labelEn: 'CHAMBER MATERIAL', labelAr: 'مادة حجرة الغسيل', val: 'AISI 316L Electropolished' },
        { labelEn: 'DRYING SYSTEM', labelAr: 'منظومة التجفيف', val: 'HEPA H14 Forced Hot Air' },
        { labelEn: 'COMPLIANCE', labelAr: 'معايير الجودة الدولية', val: 'ISO 15883 / GLP / cGMP' },
      ]
    : isPhMeter
    ? [
        { labelEn: 'pH RESOLUTION', labelAr: 'دقة تفريق pH', val: '0.001 pH (±0.002 Rel.)' },
        { labelEn: 'ELECTROMETER INPUT', labelAr: 'ممانعة الإلكترومتر', val: '> 10¹² Ω Coaxial BNC' },
        { labelEn: 'REFERENCE CELL', labelAr: 'نصف الخلية المرجعي', val: 'Double-Junction Ag/AgCl' },
        { labelEn: 'PHARMACOPEIA', labelAr: 'الامتثال الدستوري', val: 'USP <791> / EP 2.2.3' },
      ]
    : isConductivityMeter
    ? [
        { labelEn: 'MEASURING RANGE', labelAr: 'مدى التوصيلية', val: '0.001 µS/cm – 1000 mS/cm' },
        { labelEn: 'ULTRA-PURE WFI', labelAr: 'المقاومة النوعية', val: '18.2 MΩ·cm (0.055 µS/cm)' },
        { labelEn: 'TEMP PRECISION', labelAr: 'دقة الحرارة Pt1000', val: '± 0.1 °C Class AA RTD' },
        { labelEn: 'PHARMACOPEIA', labelAr: 'الامتثال الدستوري', val: 'USP <645> Stages 1–3' },
      ]
    : isIseMeter
    ? [
        { labelEn: 'CONCENTRATION RANGE', labelAr: 'مدى التركيز الأيوني', val: '10⁻⁶ M to 1.0 M Direct' },
        { labelEn: 'NERNST SLOPE (25°C)', labelAr: 'ميل نيرنست القياسي', val: '±59.16 / ±29.58 mV/dec' },
        { labelEn: 'QUANTIFICATION MODES', labelAr: 'خوارزميات التحليل', val: 'Known Add & Gran Plot' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'Ph. Eur. 2.2.36 / ASTM' },
      ]
    : isTocAnalyzer
    ? [
        { labelEn: 'DETECTION & RANGE', labelAr: 'مدى الكشف (LOD)', val: '0.03 ppb – 50 ppm Carbon' },
        { labelEn: 'OXIDATION REACTOR', labelAr: 'مفاعل الأكسدة الضوئية', val: '185 / 254 nm UV-Persulfate' },
        { labelEn: 'CO₂ ISOLATION', labelAr: 'تقنية العزل والكشف', val: 'PTFE Membrane Diff. Cond.' },
        { labelEn: 'PHARMACOPEIA', labelAr: 'الامتثال الدستوري', val: 'USP <643> / EP 2.2.44' },
      ]
    : isDissolvedOxygen
    ? [
        { labelEn: 'DO MEASURING RANGE', labelAr: 'مدى الأكسجين المذاب', val: '0.00 – 50.00 mg/L (0–500%)' },
        { labelEn: 'SENSING PRINCIPLE', labelAr: 'مبدأ الاستشعار البصري', val: 'Optical LDO (Zero-Flow)' },
        { labelEn: 'BOD₅ PROTOCOL', labelAr: 'فحص BOD₅ والبارومتر', val: '300 mL BOD + MEMS Baro' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير الدولية', val: 'ISO 17289 / ASTM D888' },
      ]
    : isWaterBath
    ? [
        { labelEn: 'THERMAL STABILITY', labelAr: 'الاستقرار الحراري', val: '25.00 ± 0.03 °C (DIN 12876)' },
        { labelEn: 'BASIN METALLURGY', labelAr: 'مادة الحوض والسخان', val: 'AISI 316L & Incoloy 825' },
        { labelEn: 'CIRCULATION PUMP', labelAr: 'تدوير التجانس الحراري', val: '12 L/min PID Immersion' },
        { labelEn: 'COMPLIANCE', labelAr: 'المعايير المرجعية', val: 'USP <791> / <645> / ISO 17025' },
      ]
    : isIchClimaticChamber
    ? [
        { labelEn: 'ICH CLIMATIC PROFILES', labelAr: 'برامج الثبات القياسية', val: '25°C/60% • 30°C/65% • 40°C/75%' },
        { labelEn: 'CONTROL STABILITY', labelAr: 'دقة الضبط والتجانس', val: '±0.2 °C / ±1.5% RH' },
        { labelEn: 'CHAMBER METALLURGY', labelAr: 'مادة الحجرة والعزل', val: 'AISI 316L & 80 mm PU' },
        { labelEn: 'PHARMACOPEIA', labelAr: 'الامتثال الدستوري', val: 'ICH Q1A(R2) / USP <1150>' },
      ]
    : isPhotostabilityChamber
    ? [
        { labelEn: 'NEAR-UV RADIATION', labelAr: 'جرعة الأشعة UV-A', val: '320–400 nm (≥200 W·h/m²)' },
        { labelEn: 'VISIBLE LIGHT DOSE', labelAr: 'جرعة الضوء المرئي D65', val: '≥ 1.2 Million lux·h' },
        { labelEn: 'THERMAL JACKET', labelAr: 'عزل التأثير الحراري', val: '25.0 ± 1.0 °C Forced Air' },
        { labelEn: 'ACTINOMETRY & CODE', labelAr: 'المعايرة الكيميائية', val: 'Quinine ΔA400≥0.5 • ICH Q1B' },
      ]
    : isThermalCyclingChamber
    ? [
        { labelEn: 'THERMAL RANGE', labelAr: 'المجال الحراري', val: '−20.0 °C to +60.0 °C (±0.3 °C)' },
        { labelEn: 'CONTROLLED RAMP', labelAr: 'معدل التدرج الحراري', val: 'Up to 1.5 °C/min (Cycle)' },
        { labelEn: 'PRODUCT CORE PROBE', labelAr: 'مسبار قلب العينة', val: 'Glycerol Pt100 + USP <1079>' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ICH Q5C / ISTA 7D Excursion' },
      ]
    : isDumasAnalyzer
    ? [
        { labelEn: 'COMBUSTION / CU', labelAr: 'حرارة الاحتراق والاختزال', val: '1050 °C O₂ / 650 °C Cu' },
        { labelEn: 'MEASURING RANGE', labelAr: 'مدى قياس النيتروجين', val: '0.002 – 200 mg N (TCD)' },
        { labelEn: 'EDTA PRECISION', labelAr: 'تكرارية EDTA', val: '< 0.5% RSD • 3.5 min/run' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <1057> / AOAC 990.03' },
      ]
    : isKjeldahlSystem
    ? [
        { labelEn: 'DIGESTER BLOCK', labelAr: 'بلوك الهضم الحراري', val: '20-Place Al (up to 450 °C)' },
        { labelEn: 'FUME SCRUBBING', labelAr: 'سحب وغسيل الأبخرة', val: 'NaOH Trap + Fume Hood' },
        { labelEn: 'STEAM DISTILLATION', labelAr: 'التقطير البخاري الآلي', val: '10–100% Steam (≥99.5% Rec.)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <461> / EP 2.5.9' },
      ]
    : isMuffleFurnace
    ? [
        { labelEn: 'MAX TEMPERATURE', labelAr: 'أقصى درجة حرارة', val: '1200 °C Ceramic Chamber' },
        { labelEn: 'USP <281> SETPOINT', labelAr: 'حرارة الرماد الكبريتي', val: '600 ± 50 °C (±5 °C Unif.)' },
        { labelEn: 'CONSTANT WEIGHT', labelAr: 'حد ثبات الوزن', val: 'Δm ≤ 0.5 mg Residue' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <281> / EP 2.4.14' },
      ]
    : isMicrowaveDigester
    ? [
        { labelEn: 'MAX TEMP / PRESSURE', labelAr: 'أقصى حرارة وضغط', val: '260 °C / 60 bar Closed' },
        { labelEn: 'VESSEL MATRIX', labelAr: 'أوعية الهضم المصفحة', val: '12–24× TFM-PTFE + PEEK' },
        { labelEn: 'POWER & SENSORS', labelAr: 'القدرة والمجسات', val: '1800 W + IR & Fiber-Optic' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <233> / ICH Q3D' },
      ]
    : isPharmaRefrigerator
    ? [
        { labelEn: 'CONTROL BAND', labelAr: 'نطاق التحكم الحراري', val: '2.0 °C – 8.0 °C (±1.0 °C)' },
        { labelEn: 'CORE SURROGATE', labelAr: 'مسبار قلب العينة', val: 'Glycerol Pt100 Class A' },
        { labelEn: 'ALARM & MKT AUDIT', labelAr: 'الإنذار وتوثيق MKT', val: '72 h Battery + 21 CFR 11' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <1079> / <659> GDP' },
      ]
    : isIrThermometer
    ? [
        { labelEn: 'THERMAL SPAN', labelAr: 'مدى القياس الحراري', val: '−50 °C to +500 °C (±0.5 °C)' },
        { labelEn: 'OPTICAL D:S RATIO', labelAr: 'النسبة البصرية للبقعة', val: '50:1 + Dual Class II Laser' },
        { labelEn: 'EMISSIVITY RANGE', labelAr: 'ضبط معامل الانبعاثية', val: 'ε = 0.10 – 1.00 (8–14 µm)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <1079> / ASTM E2847' },
      ]
    : isVacuumDesiccator
    ? [
        { labelEn: 'HEADSPACE RH', labelAr: 'الرطوبة النسبية الداخلية', val: '< 2% RH (Silica Indicator)' },
        { labelEn: 'VACUUM RATING', labelAr: 'درجة التفريغ والأمان', val: '≤ 10 mbar Borosilicate 3.3' },
        { labelEn: 'CONSTANT MASS', labelAr: 'معيار ثبات الوزن', val: 'Δm ≤ 0.5 mg Cooling Chamber' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <731> / <281> / EP' },
      ]
    : isAntistaticIonizer
    ? [
        { labelEn: 'DECAY TIME', labelAr: 'زمن تفريغ الشحنة', val: '±5000V → ±50V in ≤ 1.5 s' },
        { labelEn: 'ION BALANCE', labelAr: 'توازن الأيونات الثنائي', val: 'Bipolar HF-AC (< ±10 V)' },
        { labelEn: 'TURBULENCE LEVEL', labelAr: 'تأثير التيار الهوائي', val: 'Zero-Draft Safe to 0.1 µg' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <41> / USP <1251>' },
      ]
    : isThermoHygrometer
    ? [
        { labelEn: 'THERMAL / RH', labelAr: 'الحرارة والرطوبة', val: '±0.1 °C • ±1.5% RH (NIST)' },
        { labelEn: 'BAROMETER SPAN', labelAr: 'قياس الضغط الجوي', val: '500 – 1100 hPa (±0.5 hPa)' },
        { labelEn: 'AIR DENSITY ρ_a', labelAr: 'كثافة الهواء للطفو', val: 'Real-Time CIPM mg/cm³' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <1251> / OIML R111' },
      ]
    : isGasGenerator
    ? [
        { labelEn: 'PEM H₂ PURITY', labelAr: 'نقاوة الهيدروجين PEM', val: '> 99.9999% (−65 °C Dew Pt)' },
        { labelEn: 'PSA N₂ OUTPUT', labelAr: 'نقاوة النيتروجين PSA', val: '> 99.999% (< 5 ppm O₂)' },
        { labelEn: 'ZERO-AIR THC', labelAr: 'الهيدروكربونات الكلية', val: '< 0.05 ppm @ 400 °C Pd' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <467> / NFPA 45' },
      ]
    : isWeightVariationBalance
    ? [
        { labelEn: 'READABILITY (d)', labelAr: 'الحساسية الرقمية', val: '0.1 mg (0.0001 g) EMFC' },
        { labelEn: 'IPC STATISTICAL LOT', labelAr: 'الإحصاء الدوائي', val: '20 Units (AV & %RSD)' },
        { labelEn: 'DRAFT SHIELD', labelAr: 'درع الحماية الهوائي', val: 'Slotted Glass IPC Ring' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <905> / EP 2.9.5' },
      ]
    : isMediaDegasser
    ? [
        { labelEn: 'VACUUM & THERMAL', labelAr: 'التفريغ والتسخين', val: '200 mbar + Inline 37.0 °C' },
        { labelEn: 'OXYGEN RESIDUAL', labelAr: 'الأكسجين المنحل المتبقي', val: '< 4.0 ppm Dissolved O₂' },
        { labelEn: 'DISPENSE ACCURACY', labelAr: 'دقة التوزيع الحجمي', val: '± 0.5% (500 / 900 / 1000 mL)' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <1092> / USP <711>' },
      ]
    : isPolarimeter
    ? [
        { labelEn: 'OPTICAL WAVELENGTH', labelAr: 'الطول الموجي المعتمد', val: '589 nm Na-D Line (LED)' },
        { labelEn: 'ANGULAR PRECISION', labelAr: 'دقة الدوران النوعي', val: '± 0.002° (± 0.01°Z Sugar)' },
        { labelEn: 'PELTIER CELL', labelAr: 'الضبط الحراري للخلية', val: '20.0 ± 0.05 °C (100 mm)' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <781> / EP 2.2.7' },
      ]
    : isTappedDensitySieve
    ? [
        { labelEn: 'STROKE DROP', labelAr: 'ارتفاع وعدد الصدمات', val: '3.0 mm (14 mm) • 1250 Taps' },
        { labelEn: 'FLOWABILITY METRIC', labelAr: 'مؤشر الانسيابية', val: 'Hausner Ratio & Carr Index' },
        { labelEn: '3D SIEVE MOTION', labelAr: 'حركة الغربلة 3D', val: '50–60 Hz Electromagnetic' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <616> / USP <786>' },
      ]
    : isVacuumLeakTester
    ? [
        { labelEn: 'VACUUM DEPRESSION', labelAr: 'درجة التفريغ القصوى', val: '-500 to -850 mbar Regulated' },
        { labelEn: 'DYE TRACER MEDIUM', labelAr: 'وسط كشف التسرب', val: '0.1% Methylene Blue Dye' },
        { labelEn: 'ACRYLIC CHAMBER', labelAr: 'حجرة الاختبار الشفافة', val: '20 mm Cast PMMA + Digital Hold' },
        { labelEn: 'REGULATORY', labelAr: 'المطابقة الدستورية', val: 'USP <1207> / ASTM D3078' },
      ]
    : isCbcHematology
    ? [
        { labelEn: 'CELL ANALYSIS', labelAr: 'تقنية عد الخلايا', val: 'Laser Flow Cytometry + Impedance' },
        { labelEn: 'DIFFERENTIAL', labelAr: 'التفريق الخلوي', val: '5-Part WBC + 29 Parameters' },
        { labelEn: 'ASPIRATION VOLUME', labelAr: 'حجم العينة المطلوب', val: '20 µL Whole Blood (Cap-Pierce)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير السريرية', val: 'ISO 15189 / CLSI H20' },
      ]
    : isCoagulationAnalyzer
    ? [
        { labelEn: 'DETECTION CHANNELS', labelAr: 'قنوات الكشف البصري', val: '660 / 405 / 575 nm Optical' },
        { labelEn: 'HEMOSTASIS PANEL', labelAr: 'فحوصات التخثر', val: 'PT / INR / aPTT / Fib / D-Dimer' },
        { labelEn: 'INCUBATION BATH', labelAr: 'الحاضنة الحرارية', val: '37.0 ± 0.1 °C Reagent & Cuvettes' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير السريرية', val: 'CLSI H47 / ISO 15189' },
      ]
    : isClinicalChemistry
    ? [
        { labelEn: 'THROUGHPUT', labelAr: 'معدل الإنتاجية', val: '400 – 800 Tests/Hour (+ ISE)' },
        { labelEn: 'PHOTOMETRY RANGE', labelAr: 'المجال الطيفي', val: '12 Grating Wavelengths (340–800 nm)' },
        { labelEn: 'CUVETTE WASH', labelAr: 'غسيل الكيوفيتات', val: '8-Stage Type I CLRW Wash Tower' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير السريرية', val: 'CLSI C56 HIL / Westgard QC' },
      ]
    : isCliaElisa
    ? [
        { labelEn: 'ASSAY SENSITIVITY', labelAr: 'حساسية الكشف', val: 'Femtogram (pg/mL) CLIA PMT' },
        { labelEn: 'SEPARATION TECH', labelAr: 'تقنية الفصل المغناطيسي', val: 'Paramagnetic Beads + 4-Step Wash' },
        { labelEn: 'DIAGNOSTIC PANEL', labelAr: 'الاختبارات المناعية', val: 'TSH / Troponin-I / Hepatitis / Tumor' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير السريرية', val: 'CLSI I/LA28 / ISO 15189' },
      ]
    : isAbgIse
    ? [
        { labelEn: 'STAT TURNAROUND', labelAr: 'زمن النتيجة الإسعافي', val: '60 Seconds (100 µL Whole Blood)' },
        { labelEn: 'BLOOD GASES', labelAr: 'غازات الدم الشرياني', val: 'pH, pCO₂, pO₂, HCO₃⁻, Lactate' },
        { labelEn: 'ELECTROLYTES ISE', labelAr: 'الشوارد والهيموغلوبين', val: 'Na⁺, K⁺, Cl⁻, iCa²⁺ + CO-Oximetry' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير السريرية', val: 'CLSI C46-A2 / STAT ICU' },
      ]
    : isDnaRnaExtractor
    ? [
        { labelEn: 'ISOLATION METHOD', labelAr: 'تقنية الاستخلاص', val: 'Automated 96-Well Magnetic Bead' },
        { labelEn: 'PURITY YIELD', labelAr: 'نقاوة الحمض النووي', val: 'A260/A280 ~ 1.85 – 2.05' },
        { labelEn: 'BIOSAFETY ZONE', labelAr: 'حماية التلوث الجزيئي', val: 'HEPA H14 + 254 nm UV-C (+15 Pa)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير الجزيئية', val: 'CLSI MM03 / ISO 15189' },
      ]
    : isQpcrCycler
    ? [
        { labelEn: 'THERMAL BLOCK', labelAr: 'البلوك الحراري السريع', val: '6-Zone Peltier (Up to 6.0 °C/s)' },
        { labelEn: 'OPTICAL CHANNELS', labelAr: 'قنوات الفلورة', val: '6-Plex (FAM, HEX, ROX, Cy5, Cy5.5)' },
        { labelEn: 'HEATED LID', labelAr: 'غطاء منع التبخر', val: '105 °C Motorized Compression Lid' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير الجزيئية', val: 'MIQE / CLSI MM03 (Post-PCR −15 Pa)' },
      ]
    : isNgsSequencer
    ? [
        { labelEn: 'SEQUENCING TECH', labelAr: 'تقنية القراءة الجينية', val: 'Bridge Amp + 2-Channel SBS CMOS' },
        { labelEn: 'BASE ACCURACY', labelAr: 'دقة الجودة القاعدية', val: '> 85% – 92% Bases ≥ Q30' },
        { labelEn: 'FLOW CELL OUTPUT', labelAr: 'إنتاجية شريحة التدفق', val: '1.2 – 120 GB (Paired-End 2×300)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير الجزيئية', val: 'ISO 15189 / CAP NGS / CLSI MM09' },
      ]
    : isNanodropFluorometer
    ? [
        { labelEn: 'MICRO-VOLUME', labelAr: 'حجم القطرة المطلوب', val: '1.0 – 2.0 µL Pedestal + Qubit Well' },
        { labelEn: 'DYNAMIC SPAN', labelAr: 'مجال التركيز الخطي', val: '2.0 – 27,500 ng/µL (No Dilution)' },
        { labelEn: 'PURITY INDICES', labelAr: 'مؤشرات النقاوة', val: 'A260/A280 ~ 1.85 | A260/A230 ≥ 2.0' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير الجزيئية', val: 'Pre-PCR (+15 Pa) / MIQE / CLSI MM03' },
      ]
    : isSangerSequencer
    ? [
        { labelEn: 'CAPILLARY ARRAY', labelAr: 'مصفوفة الشعيرات', val: '8-Capillary 50 cm POP-7 @ 60 °C' },
        { labelEn: 'READ LENGTH', labelAr: 'طول القراءة الدقيق', val: 'Up to 950 bp QV20 (±1 bp STR)' },
        { labelEn: 'LIF OPTICS', labelAr: 'كاشف الليزر والصبغات', val: '505 nm Solid-State Laser (5-Dye CCD)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير الجزيئية', val: 'ISO 15189 / CLSI MM09 / SWGDAM' },
      ]
    : isUrinalysisAnalyzer
    ? [
        { labelEn: 'DUAL MODALITY', labelAr: 'التقنية المزدوجة', val: '12-Pad Strip + 40x Sheath Microscopy' },
        { labelEn: 'THROUGHPUT', labelAr: 'الإنتاجية السريرية', val: '80 – 100 Full Sediment + Chem/h' },
        { labelEn: 'SAMPLE MODE', labelAr: 'معالجة العينة', val: 'Native Uncentrifuged (2.0 mL Urine)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير السريرية', val: 'CLSI GP16-A3 / ISO 15189' },
      ]
    : isBloodBankAnalyzer
    ? [
        { labelEn: 'IMMUNOHEMATOLOGY', labelAr: 'تقنية مصرف الدم', val: 'Column Agglutination Gel Cards (CAT)' },
        { labelEn: 'CROSSMATCH PANEL', labelAr: 'حزمة نقل الدم', val: 'ABO/RhD, Antibody Screen & IAT 37°C' },
        { labelEn: 'CARD THROUGHPUT', labelAr: 'الإنتاجية والسعة', val: '55–80 Cards/h (Up to 250 Cards)' },
        { labelEn: 'STANDARDS', labelAr: 'معايير نقل الدم', val: 'AABB / ISO 15189 / 21 CFR 606' },
      ]
    : isWaterActivityMeter
    ? [
        { labelEn: 'SENSOR OPTICS', labelAr: 'تقنية القياس', val: 'Chilled-Mirror Dew Point' },
        { labelEn: 'MEASUREMENT SPAN', labelAr: 'مجال النشاط المائي', val: '0.030 – 1.000 aw (±0.003)' },
        { labelEn: 'CHAMBER CONTROL', labelAr: 'الضبط الحراري', val: '25.0 ± 0.1 °C Peltier Block' },
        { labelEn: 'STANDARDS', labelAr: 'الدساتير المعتمدة', val: 'USP <1112> / ISO 18787' },
      ]
    : isCapillaryViscometer
    ? [
        { labelEn: 'VISCOSITY METHOD', labelAr: 'طريقة اللزوجة', val: 'Ubbelohde Kinematic ν = C·t' },
        { labelEn: 'TIMING OPTICS', labelAr: 'الدقة الزمنية', val: 'NIR Meniscus Detect (±0.01 s)' },
        { labelEn: 'BATH STABILITY', labelAr: 'ثبات الحمام الحراري', val: '15–150 °C (±0.01 °C PID)' },
        { labelEn: 'STANDARDS', labelAr: 'الدساتير المعتمدة', val: 'USP <911> / ASTM D445' },
      ]
    : isOsmometer
    ? [
        { labelEn: 'PHYSICAL PRINCIPLE', labelAr: 'المبدأ الفيزيائي', val: 'Freezing-Point Depression ΔTf' },
        { labelEn: 'RANGE & ACCURACY', labelAr: 'المجال والدقة', val: '0 – 3000 mOsm/kg (±2)' },
        { labelEn: 'MICRO-SAMPLE VOL', labelAr: 'حجم العينة', val: '20 – 50 µL Direct Pipette' },
        { labelEn: 'STANDARDS', labelAr: 'الدساتير المعتمدة', val: 'USP <785> / EP 2.2.35' },
      ]
    : isPowderFlowTester
    ? [
        { labelEn: 'FLOW METRICS', labelAr: 'مؤشرات الانسياب', val: 'Angle of Repose & g/s Mass' },
        { labelEn: 'ORIFICE SIZES', labelAr: 'أقطار الفتحات', val: '4 to 25 mm Interchangeable' },
        { labelEn: 'LASER PROFILING', labelAr: 'القياس البصري', val: 'Dual-Axis Optical Cone Height' },
        { labelEn: 'STANDARDS', labelAr: 'الدساتير المعتمدة', val: 'USP <1174> / EP 2.9.36' },
      ]
    : isHeliumPycnometer
    ? [
        { labelEn: 'GAS DISPLACEMENT', labelAr: 'غاز الإزاحة', val: '99.999% Helium Boyle Law' },
        { labelEn: 'DENSITY PRECISION', labelAr: 'دقة الكثافة الحقيقية', val: '±0.02% Reproducibility' },
        { labelEn: 'CHAMBER VOLUMES', labelAr: 'خلايا القياس', val: '1 / 3.5 / 10 / 100 cm³' },
        { labelEn: 'STANDARDS', labelAr: 'الدساتير المعتمدة', val: 'USP <699> / ASTM B923' },
      ]
    : isSubvisibleParticleCounter
    ? [
        { labelEn: 'DETECTION METHOD', labelAr: 'تقنية الكشف', val: 'Light Obscuration (HIAC)' },
        { labelEn: 'PARTICLE CHANNELS', labelAr: 'أقطار الجسيمات', val: '≥ 10 µm & ≥ 25 µm Channels' },
        { labelEn: 'SYRINGE FLUIDICS', labelAr: 'دقة الحقن الحجمي', val: '1 – 10 mL ±1% Stepper' },
        { labelEn: 'STANDARDS', labelAr: 'الدساتير المعتمدة', val: 'USP <788> / EP 2.9.19' },
      ]
    : isTorqueSealTester
    ? [
        { labelEn: 'TORQUE & PEEL', labelAr: 'مدى العزم والشد', val: '0.1 – 10.0 N·m | 500 N Peel' },
        { labelEn: 'FOIL MICROMETER', labelAr: 'قياس سماكة التغليف', val: '±0.5 µm Digital Inductance' },
        { labelEn: 'DATA LOGGING', labelAr: 'التوثيق الآلي', val: 'Peak Hold & 21 CFR Part 11' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <671> / ASTM F88' },
      ]
    : isSoxhletExtractor
    ? [
        { labelEn: 'EXTRACTION MODE', labelAr: 'تقنية الاستخلاص', val: '6-Pos Randall Hot Solvent' },
        { labelEn: 'CYCLE EFFICIENCY', labelAr: 'وفر الوقت والمذيب', val: 'Up to 5x Faster + 85% Rec.' },
        { labelEn: 'HEATING RANGE', labelAr: 'حرارة السخانات', val: '30 – 300 °C Explosion-Safe' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'AOAC 920.39 / EPA 3540C' },
      ]
    : isTurbidityMeter
    ? [
        { labelEn: 'OPTICAL ANGLE', labelAr: 'زاوية التشتت الضوئي', val: '90° Nephelometric (+ Ratio)' },
        { labelEn: 'RANGE & LOD', labelAr: 'المدى والحساسية', val: '0.001 – 4000 NTU/FNU' },
        { labelEn: 'LIGHT SOURCES', labelAr: 'المصدر الضوئي', val: 'Tungsten EPA / 860 nm ISO' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'EPA 180.1 / ISO 7027 / USP <855>' },
      ]
    : isXrfAnalyzer
    ? [
        { labelEn: 'ELEMENTAL SPAN', labelAr: 'النطاق العنصري', val: 'Na (11) to U (92) Non-Destruct' },
        { labelEn: 'SDD DETECTOR', labelAr: 'دقة الكاشف الطيفي', val: '< 135 eV @ Mn Kα (5.9 keV)' },
        { labelEn: 'SULFUR DETECTION', labelAr: 'قياس الكبريت بالوقود', val: '1 ppm – 5% ULSD Compliant' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ASTM D4294 / EPA 6200' },
      ]
    : isBombCalorimeter
    ? [
        { labelEn: 'OXYGEN BOMB', labelAr: 'قنبلة الاحتراق', val: '30 bar O₂ High-Pressure SS' },
        { labelEn: 'CALORIFIC PRECISION', labelAr: 'دقة القيمة الحرارية', val: '±0.05% RSD Benzoic Acid' },
        { labelEn: 'THERMAL JACKET', labelAr: 'العزل الحراري', val: 'Isoperibol (±0.0001 K Sensor)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ASTM D240 / ASTM D5865' },
      ]
    : isFlashPointTester
    ? [
        { labelEn: 'TEST METHOD', labelAr: 'طريقة نقطة الوميض', val: 'Pensky-Martens Closed Cup' },
        { labelEn: 'TEMP RANGE', labelAr: 'المدى الحراري', val: 'Ambient to 400 °C (±0.1 °C)' },
        { labelEn: 'FLASH SENSORS', labelAr: 'كشف الوميض التلقائي', val: 'Optical + Thermocouple Ring' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ASTM D93 / ISO 2719 / EP 2.2.4' },
      ]
    : isAstmDistillation
    ? [
        { labelEn: 'BOILING RANGE', labelAr: 'مدى الغليان القياسي', val: '0 – 450 °C (Pt-100 Vapor Probe)' },
        { labelEn: 'CONDENSER BATH', labelAr: 'حمام التكثيف', val: '0 – 60 °C Dual Peltier Cooling' },
        { labelEn: 'VOLUME FOLLOWER', labelAr: 'ملاحقة الحجم بالليزر', val: 'IR Optical ±0.03 mL Meniscus' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ASTM D86 / ISO 3405 / IP 123' },
      ]
    : isPourCloudPoint
    ? [
        { labelEn: 'COOLING RANGE', labelAr: 'مدى التبريد الجاف', val: 'Ambient down to −85 °C Peltier' },
        { labelEn: 'CLOUD OPTICS', labelAr: 'كشف التغيم الضوئي', val: 'Coaxial Fiber Scatter (±0.1 °C)' },
        { labelEn: 'CFPP FILTER', labelAr: 'فلتر الانسداد البارد', val: '45 µm Wire Mesh / 2 kPa Vac' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ASTM D97 / D2500 / D6371' },
      ]
    : isRvpVaporPressure
    ? [
        { labelEn: 'PRESSURE RANGE', labelAr: 'مدى ضغط البخار', val: '0 – 1,000 kPa Absolute DVPE' },
        { labelEn: 'EXPANSION RATIO', labelAr: 'نسبة التمدد المعايرة', val: '4:1 Vapor-Liquid Triple Exp.' },
        { labelEn: 'SAMPLE VOLUME', labelAr: 'حجم الحقن المخبري', val: '1.0 mL Direct Mini-Method' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ASTM D5191 / D6378 / EN 13016' },
      ]
    : isOctaneCetane
    ? [
        { labelEn: 'OCTANE / CETANE', labelAr: 'الأوكتان والسيتان', val: 'RON 40–120 | MON | Cetane 20–80' },
        { labelEn: 'OPTICAL SOURCE', labelAr: 'المطيافية الضوئية', val: '14-Filter NIR 800–1100 nm' },
        { labelEn: 'ANALYSIS TIME', labelAr: 'زمن القراءة', val: '< 20 Seconds (75 mL Sample Cup)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ASTM D2699 / D2700 / D613' },
      ]
    : isGcMs
    ? [
        { labelEn: 'MASS SPAN (m/z)', labelAr: 'نطاق المسح الكتلي', val: 'm/z 1.6 – 1,050 Single Quad' },
        { labelEn: 'IONIZATION SOURCE', labelAr: 'مصدر التأيين الكتلي', val: '70 eV EI / PCI / NCI Heated' },
        { labelEn: 'TURBO VACUUM', labelAr: 'مضخة التفريغ الفائق', val: '< 10⁻⁵ Torr (Dual-Stage Turbo)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ASTM D5769 / EPA 8270 / USP <467>' },
      ]
    : isCodReactorPhotometer
    ? [
        { labelEn: 'REACTOR TEMP', labelAr: 'حرارة الهضم', val: '150.0 °C ± 0.5 °C (Dual-Zone 24-Well)' },
        { labelEn: 'OPTICAL BANDS', labelAr: 'الأطوال الموجية', val: '420 nm (LR) / 620 nm (HR) Barcode' },
        { labelEn: 'COD RANGE', labelAr: 'مدى القياس COD', val: '3 – 15,000 mg/L O₂ (2,000 ppm Cl⁻)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'EPA 410.4 / ISO 15705 / SM 5220 D' },
      ]
    : isBodRespirometer
    ? [
        { labelEn: 'BOD5 RANGE', labelAr: 'مدى BOD5', val: '0 – 4,000 mg/L Manometric (±1 hPa)' },
        { labelEn: 'INCUBATOR TEMP', labelAr: 'حاضنة القياس', val: '20.0 °C ± 0.3 °C (Inductive Stir)' },
        { labelEn: 'CO₂ SCRUBBER', labelAr: 'مصيدة غاز CO₂', val: 'Mercury-Free + KOH Quiver Heads' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ISO 5815-1 / SM 5210 D / OECD 301F' },
      ]
    : isJarTester
    ? [
        { labelEn: 'CAPACITY / PADDLES', labelAr: 'السعة والأذرع', val: '6 × 1,000 mL Jars • 316L SS Paddles' },
        { labelEn: 'SPEED PROFILE', labelAr: 'التحكم بالسرعة', val: '10 – 300 RPM (Flash G>300 → Floc)' },
        { labelEn: 'FLOC ILLUMINATION', labelAr: 'الإضاءة والخلفية', val: 'Cool LED Diffuser + Matte Black Wall' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ASTM D2035 / AWWA Coagulation' },
      ]
    : isLcMsMs
    ? [
        { labelEn: 'MASS ANALYZER', labelAr: 'محلل الكتلة الثلاثي', val: 'Q1–q2–Q3 Triple Quad (m/z 5–2,000)' },
        { labelEn: 'DETECTION LIMIT', labelAr: 'حساسية الفيمتوغرام', val: '< 0.2 ng/L PFAS (Fast MRM Mode)' },
        { labelEn: 'FLUIDICS / SOURCE', labelAr: 'المسار الخالي من PTFE', val: 'PFAS-Free 1300 bar UHPLC + H-ESI' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'EPA 1633 / EPA 537.1 / EU 2020/2184' },
      ]
    : isMercuryAnalyzer
    ? [
        { labelEn: 'ULTRA-TRACE MDL', labelAr: 'حد الكشف النزر', val: '0.05 ng/L (ppt) Dual Au-Amalgamation' },
        { labelEn: 'OPTICAL FLUORESC.', labelAr: 'فلورة الزئبق 253.7', val: '253.7 nm 90° Solar-Blind PMT' },
        { labelEn: 'VAPOR GENERATION', labelAr: 'توليد البخار البارد', val: 'SnCl₂ 2% + Vortex GLS + Nafion Dryer' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'EPA 1631E / EPA 245.7 / ISO 17852' },
      ]
    : isTextureAnalyzer
    ? [
        { labelEn: 'LOAD CELL RANGE', labelAr: 'سعة خلية الحمل', val: '5 – 50 kg Interchangeable (±0.1 g)' },
        { labelEn: 'SAMPLING RATE', labelAr: 'معدل الالتقاط', val: '2,000 pts/sec (Bloom & TPA Burst)' },
        { labelEn: 'CROSSHEAD SPEED', labelAr: 'سرعة الذراع', val: '0.01 – 40.0 mm/s (1 µm Step)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ISO 11036 / AACC 74-09 / GMIA' },
      ]
    : isRancimatStability
    ? [
        { labelEn: 'CHANNELS / BLOCKS', labelAr: 'القنوات الحرارية', val: '8 Independent Vessels (2 × 4 Blocks)' },
        { labelEn: 'TEMP & AIRFLOW', labelAr: 'الحرارة والهواء', val: '50 – 220 °C (±0.1 °C) | 10–20 L/h' },
        { labelEn: 'CONDUCTIVITY CELL', labelAr: 'خلية الناقلية', val: '0 – 400 µS/cm (Auto d²κ/dt² IP)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'AOCS Cd 12b-92 / ISO 6886 / EN 14112' },
      ]
    : isFiberAnalyzer
    ? [
        { labelEn: 'BATCH POSITIONS', labelAr: 'الأعمدة المتزامنة', val: '6 × P2 Sintered Glass Crucibles' },
        { labelEn: 'SOLVENT / REAGENT', labelAr: 'الضخ المغلق', val: 'Hot 1.25% H₂SO₄ / KOH + Backflush' },
        { labelEn: 'PRECISION', labelAr: 'دقة التكرارية', val: 'RSD <= 0.5% (Weende / Van Soest)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'AOAC 978.10 / ISO 5498 / ISO 16472' },
      ]
    : isNirFoodAnalyzer
    ? [
        { labelEn: 'SPECTRAL RANGE', labelAr: 'النطاق الطيفي', val: '12,500 – 4,000 cm⁻¹ (800 – 2,500 nm)' },
        { labelEn: 'SAMPLE PRESENTATION', labelAr: 'نظام المسح الدوار', val: '90 mm Rotating Quartz Cup + Gold Stamp' },
        { labelEn: 'ANALYSIS SPEED', labelAr: 'زمن التحليل', val: '30 s Multi-Analyte PLS (No Solvents)' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ISO 12099 / ISO 21543 / AOAC 2007.04' },
      ]
    : isHeadspaceGasAnalyzer
    ? [
        { labelEn: 'MIN HEADSPACE VOL', labelAr: 'أدنى حجم عينة', val: '1.5 – 3.0 mL Sealed Pouch / Vial' },
        { labelEn: 'O2 ZIRCONIA CELL', labelAr: 'حساس الأوكسجين', val: '0.001% – 100% O₂ (< 4 s Response)' },
        { labelEn: 'CO2 DUAL-BEAM NDIR', labelAr: 'حساس CO2 الطيفي', val: '0.0 – 100.0% CO₂ + %N₂ Balance' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'ASTM F2714 / ISO 14422 / DIN 55508' },
      ]
    : isFranzDiffusionTester
    ? [
        { labelEn: 'DIFFUSION CELLS', labelAr: 'خلايا الانتشار', val: '6 Jacketed Cells (1.77 cm² Orifice)' },
        { labelEn: 'THERMAL CONTROL', labelAr: 'ثبات الحرارة', val: '32.0 / 37.0 °C (±0.2 °C Bath)' },
        { labelEn: 'AUTOSAMPLER TRAY', labelAr: 'الحقن والتجميع', val: '6-Ch Syringe + 60 HPLC Vials' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <1724> / FDA SUPAC-SS' },
      ]
    : isDscThermalAnalyzer
    ? [
        { labelEn: 'THERMAL SPAN', labelAr: 'المدى الحراري', val: '-90 °C to +725 °C (RCS Chiller)' },
        { labelEn: 'BASELINE NOISE', labelAr: 'حساسية التدفق', val: '< 0.2 µW | ±0.02 °C Precision' },
        { labelEn: 'PAN AUTOSAMPLER', labelAr: 'الملقم الآلي', val: '50-Pos Robot Tray + N₂ MFC' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <891> / ISO 11357 / D3418' },
      ]
    : isDlsZetaAnalyzer
    ? [
        { labelEn: 'SIZE RANGE (DLS)', labelAr: 'مدى الحجم النانوي', val: '0.3 nm – 10.0 µm (173° NIBS)' },
        { labelEn: 'ZETA POTENTIAL', labelAr: 'جهد زيتا السطحي', val: '-200 to +200 mV (M3-PALS)' },
        { labelEn: 'THERMAL / VOLUME', labelAr: 'الحرارة والحجم', val: '0 – 90 °C Peltier | 12 µL Min' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <432> / ISO 22412 / 13099' },
      ]
    : isFilterIntegrityTester
    ? [
        { labelEn: 'TEST CAPABILITIES', labelAr: 'اختبارات الفلتر', val: 'Bubble Point / Diffusion / WIT' },
        { labelEn: 'PRESSURE & FLOW', labelAr: 'الضغط والتدفق', val: '0.1 – 8.0 bar | ±0.05 mL/min' },
        { labelEn: 'CLEANROOM GRADE', labelAr: 'تصميم المنطقة النظيفة', val: 'IP65 SS316L VHP/IPA Wipeable' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'EU GMP Annex 1 PUPSIT / PDA TR 26' },
      ]
    : isVhpBiodecontaminationUnit
    ? [
        { labelEn: 'STERILANT VAPOR', labelAr: 'البخار المعقم الجاف', val: '35% H₂O₂ Flash (1–25 g/min)' },
        { labelEn: 'BIO-EFFICACY', labelAr: 'القتل البيولوجي', val: '≥ 6-Log Spores (Ct ≥ 4500)' },
        { labelEn: 'COVERAGE & AERATION', labelAr: 'السعة والأمان', val: 'Up to 300 m³ | < 1.0 ppm Residual' },
        { labelEn: 'STANDARDS', labelAr: 'المعايير المعتمدة', val: 'USP <1229.11> / ISO 13408-6' },
      ]
    : [
        { labelEn: 'MAX PRESSURE', labelAr: 'الضغط الأقصى', val: '600 Bar' },
        { labelEn: 'FLOW RANGE', labelAr: 'مجال التدفق', val: '0.001 - 10 mL/min' },
        { labelEn: 'DETECTION', labelAr: 'مجال الكشف', val: 'DAD 190–950 nm' },
        { labelEn: 'PRECISION', labelAr: 'دقة الاستبقاء', val: '< 0.1% RSD' },
      ];

  const isSpectroscopy = isUvVis || isFtir || isAas || isIcp || isRaman || isOctaneCetane || isMercuryAnalyzer || isNirFoodAnalyzer;
  const seriesBadgeEn = isMicrobiology
    ? 'STERILE MICROBIOLOGY & ASEPTIC CLEANROOM QC'
    : isMedicalDiagnostic
    ? 'ISO 15189 CLINICAL & MOLECULAR DIAGNOSTICS'
    : isChemicalAuxiliary
    ? 'COLD-CHAIN, METROLOGY & GAS UTILITY SERIES'
    : isStabilityChamber
    ? 'CLIMATIC & PHOTOSTABILITY / ICH Q1A–Q1B'
    : isElementalAshing
    ? 'ELEMENTAL, COMBUSTION & ASHING / USP <233>'
    : isElectrochemistry
    ? 'ELECTROCHEMISTRY & WATER QUALITY'
    : isSamplePrep
    ? 'SAMPLE PREPARATION & EXTRACTION'
    : isBalance
    ? 'LABORATORY BALANCES & METROLOGY'
    : isPhysicalTesting
    ? 'PHYSICAL TESTING & QUALITY CONTROL'
    : isSpectroscopy
    ? 'SPECTROSCOPY & ELEMENTAL ANALYSIS'
    : isUhplc
    ? 'UHPLC 1500-BAR SUB-2µm SERIES'
    : 'CHROMATOGRAPHY SERIES';
  const seriesBadgeAr = isMicrobiology
    ? 'سلسلة الأحياء الدقيقة وفحوصات العقامة والغرف النظيفة'
    : isMedicalDiagnostic
    ? 'سلسلة التشخيص الطبي السريري والبيولوجيا الجزيئية ISO 15189'
    : isChemicalAuxiliary
    ? 'سلسلة سلسلة التبريد والبيئة الوزنية وتوليد الغازات'
    : isStabilityChamber
    ? 'سلسلة اختبارات الثبات الدوائي ICH Q1A–Q1B'
    : isElementalAshing
    ? 'سلسلة التحليل العنصري والاحتراق والهضم'
    : isElectrochemistry
    ? 'سلسلة الكيمياء الكهربائية ونقاوة المياه'
    : isSamplePrep
    ? 'سلسلة تحضير واستخلاص العينات المخبرية'
    : isBalance
    ? 'سلسلة الموازين المخبرية والقياس الكتلي'
    : isPhysicalTesting
    ? 'سلسلة الاختبارات الفيزيائية ومراقبة الجودة'
    : isSpectroscopy
    ? 'سلسلة التحليل الطيفي والعنصري'
    : isUhplc
    ? 'سلسلة الضغط الفائق 1500 بار UHPLC'
    : 'سلسلة الفصل الكروماتوغرافي';
  const seriesAccent = isCbcHematology
    ? '#F43F5E'
    : isCoagulationAnalyzer
    ? '#EF4444'
    : isClinicalChemistry
    ? '#10B981'
    : isCliaElisa
    ? '#8B5CF6'
    : isAbgIse
    ? '#0EA5E9'
    : isDnaRnaExtractor
    ? '#A855F7'
    : isQpcrCycler
    ? '#EC4899'
    : isNgsSequencer
    ? '#8B5CF6'
    : isNanodropFluorometer
    ? '#06B6D4'
    : isSangerSequencer
    ? '#6366F1'
    : isUrinalysisAnalyzer
    ? '#0EA5E9'
    : isBloodBankAnalyzer
    ? '#E11D48'
    : isWaterActivityMeter
    ? '#0EA5E9'
    : isCapillaryViscometer
    ? '#10B981'
    : isOsmometer
    ? '#0284C7'
    : isPowderFlowTester
    ? '#F59E0B'
    : isHeliumPycnometer
    ? '#0D9488'
    : isSubvisibleParticleCounter
    ? '#38BDF8'
    : isTorqueSealTester
    ? '#06B6D4'
    : isSoxhletExtractor
    ? '#10B981'
    : isTurbidityMeter
    ? '#38BDF8'
    : isXrfAnalyzer
    ? '#F59E0B'
    : isBombCalorimeter
    ? '#F97316'
    : isFlashPointTester
    ? '#EF4444'
    : isAstmDistillation
    ? '#F97316'
    : isPourCloudPoint
    ? '#0EA5E9'
    : isRvpVaporPressure
    ? '#0284C7'
    : isOctaneCetane
    ? '#F59E0B'
    : isGcMs
    ? '#0284C7'
    : isCodReactorPhotometer
    ? '#F97316'
    : isBodRespirometer
    ? '#10B981'
    : isJarTester
    ? '#06B6D4'
    : isLcMsMs
    ? '#0284C7'
    : isMercuryAnalyzer
    ? '#06B6D4'
    : isTextureAnalyzer
    ? '#0EA5E9'
    : isRancimatStability
    ? '#10B981'
    : isFiberAnalyzer
    ? '#F59E0B'
    : isNirFoodAnalyzer
    ? '#38BDF8'
    : isHeadspaceGasAnalyzer
    ? '#10B981'
    : isFranzDiffusionTester
    ? '#0EA5E9'
    : isDscThermalAnalyzer
    ? '#F97316'
    : isDlsZetaAnalyzer
    ? '#8B5CF6'
    : isFilterIntegrityTester
    ? '#06B6D4'
    : isVhpBiodecontaminationUnit
    ? '#10B981'
    : isWeightVariationBalance
    ? '#F59E0B'
    : isMediaDegasser
    ? '#38BDF8'
    : isPolarimeter
    ? '#6366F1'
    : isTappedDensitySieve
    ? '#8B5CF6'
    : isVacuumLeakTester
    ? '#06B6D4'
    : isPharmaRefrigerator
    ? '#0EA5E9'
    : isIrThermometer
    ? '#F59E0B'
    : isVacuumDesiccator
    ? '#2563EB'
    : isAntistaticIonizer
    ? '#06B6D4'
    : isThermoHygrometer
    ? '#0284C7'
    : isGasGenerator
    ? '#10B981'
    : isDumasAnalyzer
    ? '#0284C7'
    : isKjeldahlSystem
    ? '#EA580C'
    : isMuffleFurnace
    ? '#F97316'
    : isMicrowaveDigester
    ? '#0EA5E9'
    : isIchClimaticChamber
    ? '#EC4899'
    : isPhotostabilityChamber
    ? '#8B5CF6'
    : isThermalCyclingChamber
    ? '#0EA5E9'
    : isPhMeter
    ? '#0284C7'
    : isConductivityMeter
    ? '#059669'
    : isIseMeter
    ? '#6366F1'
    : isTocAnalyzer
    ? '#0EA5E9'
    : isDissolvedOxygen
    ? '#0D9488'
    : isWaterBath
    ? '#0284C7'
    : isSamplePrep
    ? '#0D9488'
    : isBalance
    ? '#06B6D4'
    : isPhysicalTesting
    ? '#10B981'
    : isRaman
    ? '#F43F5E'
    : isUvVis
    ? '#06B6D4'
    : isFtir
    ? '#A855F7'
    : isAas
    ? '#F59E0B'
    : isIcp
    ? '#A855F7'
    : isUhplc
    ? '#06B6D4'
    : isGc
    ? '#F59E0B'
    : isIc
    ? '#10B981'
    : '#0284C7';

  // Jetour-style Engineering Innovations data
  const innovations = isGc
    ? [
        {
          titleEn: 'Electronic Pneumatics Control (EPC)',
          titleAr: 'التحكم الإلكتروني الدقيق بضغط الغاز (EPC)',
          descEn: 'Digitally stabilizes carrier and detector gas flows to 0.001 psi with automatic atmospheric compensation.',
          descAr: 'تثبيت رقمي فائق لتدفق الغاز الحامل وغازات الكاشف بدقة 0.001 psi مع تعويض أوتوماتيكي للضغط الجوي.',
          metric1: '0.001 psi Precision',
          metric2: 'Quadruple Channel Control',
          icon: Gauge,
        },
        {
          titleEn: 'Fast-Ramp Capillary Column Oven',
          titleAr: 'فرن الأعمدة الشعرية سريع التسخين',
          descEn: 'Advanced convection chamber reaches 450 °C with programmable ramps up to 120 °C/min and rapid cooldown.',
          descAr: 'غرفة حمل حراري متقدمة تصل حتى 450 مئوية مع تدرج مبرمج حتى 120 مئوية/دقيقة وتبريد فائق السرعة.',
          metric1: 'Max 450 °C Temp',
          metric2: '120 °C/min Ramp Rate',
          icon: Thermometer,
        },
        {
          titleEn: 'Multi-Mode Split/Splitless Injector',
          titleAr: 'حاقن متعدد الأنماط المقسم وغير المقسم',
          descEn: 'Optimized vaporizing chamber with automated septum purge preventing baseline ghost peaks.',
          descAr: 'غرفة تبخير حراري مثالية مع مسح تلقائي لحاجز الحقن (Septum Purge) لمنع القمم الشبحية في خط الأساس.',
          metric1: 'Split Ratio 1:7500',
          metric2: 'Zero Ghost Peaks',
          icon: Radio,
        },
        {
          titleEn: 'High-Sensitivity Flame Ionization (FID)',
          titleAr: 'كاشف التأين باللهب عالي الحساسية (FID)',
          descEn: 'Sub-picogram carbon sensitivity with unmatched linear dynamic range exceeding 10^7 orders of magnitude.',
          descAr: 'حساسية دون البيكوغرام للمركبات العضوية مع مجال خطي ديناميكي استثنائي يتجاوز 10^7 مراتب.',
          metric1: '< 1.4 pg C/s LOD',
          metric2: '> 10^7 Dynamic Range',
          icon: Flame,
        },
      ]
    : isIc
    ? [
        {
          titleEn: 'Reagent-Free Eluent Generation (RFIC)',
          titleAr: 'التوليد الإلكتروليتي للمحلول بدون كواشف (RFIC)',
          descEn: 'Electrolytically synthesizes ultra-pure KOH or MSA eluents on-demand using only deionized water.',
          descAr: 'توليد كهركيميائي تلقائي لمحلول الفصل النقي فائق الدقة (KOH أو MSA) باستخدام الماء المقطر فقط دون تحضير كواشف.',
          metric1: '0.1–100 mM KOH/MSA',
          metric2: 'Only DI Water Needed',
          icon: Zap,
        },
        {
          titleEn: 'Continuous Membrane Suppression (ERS)',
          titleAr: 'المخمد الغشائي الإلكتروليتي المستمر (ERS)',
          descEn: 'Continuously suppresses eluent background conductivity while enhancing analyte peak signal with zero regeneration downtime.',
          descAr: 'تخفيض مستمر للناقلية الخلفية للمحلول ومضاعفة إشارة الأيونات المحللة دون الحاجة لأي توقف للتجديد.',
          metric1: '< 0.5 µS/cm Background',
          metric2: 'Self-Regenerating',
          icon: Droplets,
        },
        {
          titleEn: '100% Metal-Free PEEK Fluidic Path',
          titleAr: 'مسار سوائل PEEK خامل خالٍ تماماً من المعادن',
          descEn: 'Completely eliminates corrosion from acidic or basic mobile phases and prevents transition metal contamination.',
          descAr: 'يمنع التآكل الكيميائي تماماً من المحاليل الحمضية أو القلوية ويحمي من تلوث العينات بأيونات المعادن الانتقالية.',
          metric1: '5,000 psi Metal-Free',
          metric2: 'Zero Trace Contamination',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Digital Micro-Conductivity Detection Cell',
          titleAr: 'خلية قياس الناقلية الرقمية المعوضة حرارياً',
          descEn: 'Micro-volume cell with microprocessor temperature control ensures baseline drift below 5 nS/cm/hour.',
          descAr: 'خلية قياس بحجم ميكروي مع تعويض حراري رقمي يضمن استقرار خط الأساس بانجراف أقل من 5 نانو سيمنز/ساعة.',
          metric1: 'Sub-ppb Sensitivity',
          metric2: '< 0.005 µS/h Drift',
          icon: Activity,
        },
      ]
    : isIcp
    ? [
        {
          titleEn: '10,000 K High-Frequency Argon Plasma Torch',
          titleAr: 'شعلة بلازما الآرغون فائقة الحرارة (10,000 كلفن)',
          descEn: '27.12 MHz solid-state RF field atomizes and ionizes over 99% of elemental species with zero chemical memory.',
          descAr: 'حقل تردد راديوي صلب يفكك الذرات ويؤين أكثر من 99% من العناصر الكيميائية مع انعدام الذاكرة الكيميائية.',
          metric1: '10,000 Kelvin Torch',
          metric2: '99%+ Ionization Efficiency',
          icon: Sparkles,
        },
        {
          titleEn: 'Peltier-Cooled Quartz Cyclonic Spray Chamber',
          titleAr: 'غرفة الترذيذ الإعصارية المبردة ببيلتيير',
          descEn: 'Maintains 2 °C to stabilize aerosol droplet size distribution and dramatically reduce solvent oxide interferences.',
          descAr: 'تثبيت حراري عند 2 مئوية لتوحيد حجم قطرات الرذاذ وتقليص تداخلات أكاسيد المذيب لأقل من 2%.',
          metric1: '2 °C Peltier Cooling',
          metric2: '< 2% CeO/Ce Oxides',
          icon: Droplets,
        },
        {
          titleEn: 'Dual-View Echelle Optical Spectrometer',
          titleAr: 'مطياف بصري مزدوج المنظور مع شبكة إيشيل',
          descEn: 'Simultaneously captures axial and radial optical emission across 165–900 nm in a single rapid exposure.',
          descAr: 'التقاط متزامن للانبعاث البصري المحوري والقطري عبر مجال 165-900 نانومتر في لقطة واحدة متكاملة.',
          metric1: '165–900 nm Spectrum',
          metric2: 'Sub-ppm Dynamic OES',
          icon: Activity,
        },
        {
          titleEn: 'Hyperbolic Quadrupole Mass Filter & Helium KED',
          titleAr: 'مرشح الكتلة الرباعي وخلية التصادم بهيليوم KED',
          descEn: 'Kinetic energy discrimination eliminates polyatomic argon interferences, unlocking sub-part-per-trillion LOD.',
          descAr: 'مرشح استبعاد التداخلات المتعددة الذرات بالطاقة الحركية (KED)، يتيح الكشف عن آثار المعادن دون جزء من التريليون (sub-ppt).',
          metric1: 'Sub-ppt Mass LOD',
          metric2: 'Helium Collision Cell',
          icon: Cpu,
        },
      ]
    : isRaman
    ? [
        {
          titleEn: 'Triple-Wavelength Stabilized Laser Engines',
          titleAr: 'محركات الليزر ثلاثية الأطوال الموجية المستقرة',
          descEn: 'Ultra-narrow linewidth (< 0.05 cm⁻¹) DPSS & Diode sources (532 nm, 785 nm, 1064 nm) with clean-up bandpass filtering.',
          descAr: 'مصادر ليزرية فائقة ضيق الحزمة مع مرشحات تنقية متقدمة (532 و 785 و 1064 نانومتر) لتفادي الفلورة ومضاعفة إشارة رامان.',
          metric1: '532 / 785 / 1064 nm',
          metric2: '< 0.05 cm⁻¹ Linewidth',
          icon: Radio,
        },
        {
          titleEn: 'Confocal 3D Chemical Mapping Microscope',
          titleAr: 'المجهر التباؤري للخرائط الكيميائية ثلاثية الأبعاد',
          descEn: 'Motorized XYZ sub-micron piezo stage paired with 100x high-NA objectives for depth profiling across tablets and crystals.',
          descAr: 'منصة بيزو كهربائية آلية ثلاثية المحاور XYZ بدقة دون الميكرون مع عدسات 100x لسبر الأشكال البلورية والأقراص الدوائية.',
          metric1: '< 0.5 µm Spatial XYZ',
          metric2: '100x Oil/Air NA 0.90',
          icon: Sparkles,
        },
        {
          titleEn: 'Ultra-Steep Rayleigh Notch/Edge Filters (OD > 8)',
          titleAr: 'مرشحات حجب ريليه فائقة الانحدار (OD > 8)',
          descEn: 'Rejects intense elastic laser scattering by over 8 orders of magnitude, allowing Stokes shift Raman acquisition down to 50 cm⁻¹.',
          descAr: 'حجب تشتت ريليه المرن بأكثر من 8 مراتب أسية، مما يتيح التقاط قمم اهتزازات الشبكة البلورية المنخفضة حتى 50 cm⁻¹.',
          metric1: 'OD > 8 Laser Cutoff',
          metric2: 'Low-Frequency > 50 cm⁻¹',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Deep-Depletion TE-Cooled CCD (-70 °C)',
          titleAr: 'كاشف مصفوفة CCD المبرد كهروحرارياً (-70°C)',
          descEn: 'Back-illuminated sensor with near-infrared quantum efficiency exceeding 85% and dark current below 0.002 e⁻/pixel/sec.',
          descAr: 'حساس خلفي الإضاءة بكفاءة كمومية تفوق 85% في الأشعة تحت الحمراء القريبة وتيار عتمة شبه منعدم لأقصى حساسية كشف.',
          metric1: '-70 °C Peltier Cooled',
          metric2: '> 85% NIR Quantum Eff',
          icon: Activity,
        },
      ]
    : isUhplc
    ? [
        {
          titleEn: 'Sub-2-Micron Particle Chemistry (1.7 µm C18)',
          titleAr: 'حبيبات الطور الساكن الدقيقة تحت 2 ميكرون (1.7 µm)',
          descEn: 'Flattens the Van Deemter resistance-to-mass-transfer slope, yielding over 250,000 plates/meter at ultra-fast flow rates.',
          descAr: 'تسطيح تام لمنحنى فان ديمتر بفضل تقليص مقاومة انتقال المادة، مما يحقق أكثر من 250,000 صفيحة/متر عند سرعات تدفق فائقة.',
          metric1: '1.7 µm Particle Size',
          metric2: '> 250,000 Plates/m',
          icon: Sparkles,
        },
        {
          titleEn: '1500-Bar Dual Binary High-Pressure Pump',
          titleAr: 'مضخة ثنائية للضغط الفائق حتى 1500 بار',
          descEn: 'Independent dual high-torque drives with dynamic solvent compressibility compensation for ripple-free micro-flow delivery.',
          descAr: 'محركات دفع ثنائية مستقلة مع تعويض رقمي آني لانضغاطية المذيبات لضخ فائق الدقة بدون أي نبضات.',
          metric1: '1,500 Bar Maximum Pressure',
          metric2: '< 0.05% RSD Flow Precision',
          icon: Gauge,
        },
        {
          titleEn: 'Active Eluent Pre-Heating Column Oven',
          titleAr: 'حجرة الأعمدة ذات التسخين النشط للمذيب',
          descEn: 'Combats viscous frictional heating (Joule-Thomson) using sub-microliter active pre-heaters and still-air Peltier control.',
          descAr: 'مقاومة التسخين الاحتكاكي اللزج للمذيب عبر أنابيب تسخين نشطة مجهرية ونمط الهواء الساكن للحفاظ على استقامة القمم.',
          metric1: 'Active Micro Pre-Heating',
          metric2: 'Peltier 4 °C to 100 °C',
          icon: Thermometer,
        },
        {
          titleEn: 'Light-Pipe Waveguide DAD Detector (240 Hz)',
          titleAr: 'كاشف مصفوفة الصمامات بأنبوب الضوء (240 Hz)',
          descEn: 'Total internal reflection 60 mm optical path in a 1.0 µL flow cell with 240 Hz acquisition for sub-second peak integration.',
          descAr: 'انعكاس داخلي كلي بمسار ضوئي 60 مم داخل حجم 1 ميكرولتر فقط مع تسجيل 240 قراءة/ثانية لتكامل القمم اللحظية.',
          metric1: '240 Hz Sampling Rate',
          metric2: '60 mm Path in 1.0 µL Cell',
          icon: Activity,
        },
      ]
    : isUvVis
    ? [
        {
          titleEn: 'Dual Light Engine (Deuterium D2 + Tungsten Halogen)',
          titleAr: 'محرك ضوئي مزدوج (ديوتيريوم D2 وهالوجين تنجستن)',
          descEn: 'Automatic motorized source switching at 340 nm provides continuous, flicker-free illumination across 190–1100 nm.',
          descAr: 'مرآة تبديل آلية عند 340 نانومتر توفر إضاءة مستقرة وخالية من الوميض تغطي المجال الطيفي من 190 حتى 1100 نانومتر.',
          metric1: '190–1100 nm Range',
          metric2: 'Zero-Flicker Mirror Flip',
          icon: Sparkles,
        },
        {
          titleEn: 'Czerny-Turner High-Dispersion Monochromator',
          titleAr: 'موحد لون تشيرني-تيرنر عالي التشتيت الطيفي',
          descEn: 'Holographic blazed grating (1200 lines/mm) delivers precise 1.0 nm spectral bandwidth with minimal stray light.',
          descAr: 'شبكة حيود هولوغرافية (1200 حز/مم) تضمن عرض حزمة شق ضوئي 1.0 نانومتر مع خفض الضوء الشارد لأقل من 0.01% T.',
          metric1: '1200 lines/mm Grating',
          metric2: '< 0.01% T Stray Light',
          icon: Radio,
        },
        {
          titleEn: 'True Double-Beam 50 Hz Rotating Chopper',
          titleAr: 'نظام حزمة مزدوجة حقيقي بمقسم دوار 50 هرتز',
          descEn: 'Splits monochromatic light 50 times per second between sample and reference cells to neutralize lamp drift and voltage noise.',
          descAr: 'يقسم الحزمة 50 مرة في الثانية بالتناوب بين خلية العينة وخلية المرجع لإلغاء أي انجراف حراري للمصباح وضمان استقرار خط الأساس.',
          metric1: '50 Hz Chopping Cycle',
          metric2: '± 0.0005 Abs Baseline',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Dual Matched Low-Noise Silicon Detectors',
          titleAr: 'كواشف سيليكونية ثنائية متطابقة فائقة الحساسية',
          descEn: 'Ultra-low dark noise circuitry measures transmittance and computes absorbance using Beer-Lambert law.',
          descAr: 'دوائر قياس منخفضة الضجيج تقيس النفاذية اللحظية وتحسب الامتصاصية بدقة وفق قانون بير-لامبرت حتى 3.0 AU.',
          metric1: '-3.0 to +3.0 AU Dynamic',
          metric2: '< 0.00005 Abs Noise',
          icon: Activity,
        },
      ]
    : isFtir
    ? [
        {
          titleEn: 'Dynamic-Alignment Michelson Interferometer',
          titleAr: 'مقياس تداخل ميكلسون ذو المحاذاة الديناميكية',
          descEn: 'Air-bearing frictionless scanning mirror with KBr beamsplitter ensures ultra-high optical throughput and vibration immunity.',
          descAr: 'مرآة مسح عائمة على محامل هوائية خالية من الاحتكاك مع مقسم KBr يوفران أعلى إنتاجية ضوئية ومناعة ضد الاهتزازات.',
          metric1: 'Air-Bearing Mechanism',
          metric2: '4000–400 cm⁻¹ Mid-IR',
          icon: Sparkles,
        },
        {
          titleEn: 'He-Ne Precision Reference Laser (632.8 nm)',
          titleAr: 'ليزر هيليوم-نيون المرجعي للمعايرة الذاتية (632.8 nm)',
          descEn: 'Continuously tracks scanning mirror position at nanometer accuracy, fulfilling the Connes advantage for exact wavenumber precision.',
          descAr: 'تتبع لحظي لموضع المرآة بدقة نانومترية، محققاً ميزة كونز Connes لدقة العدد الموجي وتجنب أي انحراف طيفي.',
          metric1: '632.8 nm He-Ne Laser',
          metric2: '< 0.01 cm⁻¹ Precision',
          icon: Radio,
        },
        {
          titleEn: 'Monolithic Diamond ATR Sampling Crystal',
          titleAr: 'بلورة الألماس المتراصة للمعاينة بالانعكاس الكلي (ATR)',
          descEn: 'Direct non-destructive analysis of solids, pastes, and corrosive liquids with zero KBr pellet preparation.',
          descAr: 'فحص فوري غير متلف للمساحيق والسوائل المسببة للتآكل والأقراص بضغطة ميكانيكية دون الحاجة لأقراص KBr المضغوطة.',
          metric1: 'Single-Reflection ATR',
          metric2: 'Zero Sample Prep',
          icon: ShieldCheck,
        },
        {
          titleEn: 'High-Responsivity DLATGS Pyroelectric Detector',
          titleAr: 'كاشف DLATGS الحراري الكهروحراري عالي الاستجابة',
          descEn: 'Ultra-fast Fourier transformation captures full mid-IR interferograms in under a second with SNR exceeding 55,000:1.',
          descAr: 'إجراء تحويل فورييه السريع (FFT) خلال ثانية واحدة مع نسبة إشارة إلى ضجيج تفوق 55,000:1 لمطابقة البصمة الجزيئية.',
          metric1: '> 55,000:1 Peak SNR',
          metric2: '0.5 cm⁻¹ Resolution',
          icon: Activity,
        },
      ]
    : isAas
    ? [
        {
          titleEn: '8-Lamp Automated Hollow Cathode Turret',
          titleAr: 'برج آلي يضم 8 مصابيح مهبط مجوف (HCL)',
          descEn: 'Computer-controlled element switching with auto-alignment and RFID lamp recognition for multi-element QA sequences.',
          descAr: 'تبديل آلي للمصابيح مع محاذاة بصرية ذاتية وتعرف رقمي RFID على نوع العنصر لتسلسل الفحص متعدد العناصر.',
          metric1: '8-HCL Auto Carousel',
          metric2: 'RFID Auto Recognition',
          icon: Radio,
        },
        {
          titleEn: 'Dual Flame & Graphite Furnace Atomizer',
          titleAr: 'نظام تذرية مزدوج: شعلة هواء-أسيتيلين وفرن غرافيتي',
          descEn: 'Switch seamlessly between high-throughput ppm flame (2400 K) and ultra-trace sub-ppb graphite tube atomization (3000 °C).',
          descAr: 'تبديل فوري بين شعلة الهواء-أسيتيلين (2400 K) للمعايرة السريعة والفرن الغرافيتي (3000 °C) للكشف عن الشوائب دون ppb.',
          metric1: 'Flame 2400 K (ppm)',
          metric2: 'ETAAS 3000 °C (sub-ppb)',
          icon: Flame,
        },
        {
          titleEn: 'Transverse AC Zeeman Background Correction',
          titleAr: 'تصحيح الخلفية بمجال زيمان المغناطيسي المتعامد',
          descEn: '0.8 Tesla pulsed magnetic field splits atomic energy levels to eliminate intense smoke and matrix absorbance interferences.',
          descAr: 'حقل مغناطيسي نابض (0.8 تسلا) يشطر المستويات الذرية لإلغاء الامتصاص الجزيئي للدخان والمصفوفات المعقدة بدقة تامة.',
          metric1: '0.8 Tesla Pulsed Field',
          metric2: 'Zero Matrix Smoke Bias',
          icon: ShieldCheck,
        },
        {
          titleEn: 'High-Transmission Monochromator & PMT',
          titleAr: 'موحد لون عالي النفاذية ومضاعف ضوئي PMT',
          descEn: 'Narrow-band isolation of element resonance emission lines with high quantum efficiency photomultiplier tube amplification.',
          descAr: 'عزل خط الرنين الذري المميز للعنصر مع تضخيم فوتوني هائل بكاشف صمام التضاعف الضوئي (PMT) عبر مجال 185–900 نانومتر.',
          metric1: '185–900 nm Range',
          metric2: 'High-Gain PMT Detector',
          icon: Activity,
        },
      ]
    : isDissolution
    ? [
        {
          titleEn: 'Automated 6/8-Vessel Agitation Drive',
          titleAr: 'محرك التحريك الآلي لـ 6 و 8 أوعية مستقلة',
          descEn: 'Brushless synchronous drive provides smooth 20–250 RPM rotation with USP Apparatus 1 baskets and Apparatus 2 paddles.',
          descAr: 'محرك متزامن بدون فحمات يوفر دوراناً هادئاً ودقيقاً من 20 إلى 250 دورة/دقيقة لسلات USP 1 ومجاديف USP 2.',
          metric1: '20–250 RPM (±1 RPM)',
          metric2: 'USP App 1 & App 2',
          icon: RotateCw,
        },
        {
          titleEn: 'Precision Thermostatic Water Bath (37.0 °C)',
          titleAr: 'حمام مائي حراري فائق الاستقرار (37.0 مئوية)',
          descEn: 'Circulating immersion heater maintains 37.0 ± 0.5 °C physiological temperature without vibration transmission to vessels.',
          descAr: 'سخان غاطس تدويري يثبت درجة الحرارة الفسيولوجية عند 37.0 ± 0.5 مئوية بدون أي نقل للاهتزازات للأوعية.',
          metric1: '37.0 ± 0.5 °C Control',
          metric2: 'Zero Vibration Bath',
          icon: Thermometer,
        },
        {
          titleEn: 'Automated Filtration & Sampling Cannula',
          titleAr: 'قنيات السحب الآلي وفلاتر المسامية الدقيقة',
          descEn: 'Simultaneous 6-channel automated media extraction with 10 µm porous polyethylene/PTFE filters.',
          descAr: 'سحب آلي متزامن لـ 6 عينات عند أزمنة محددة عبر قنيات مزودة بفلاتر مسامية 10 ميكرون لمنع سحب الجسيمات غير المذابة.',
          metric1: '6-Channel Cannula',
          metric2: '10 µm Micro-Filters',
          icon: Droplets,
        },
        {
          titleEn: 'Noyes-Whitney Dissolution Profiling',
          titleAr: 'نمذجة حركية الذوبان وفق معادلة نويس-ويتني',
          descEn: 'Continuous kinetic release rate calculation with automated f1 difference and f2 similarity factor evaluation.',
          descAr: 'حساب لحظي لمعدل تحرر المادة الفعالة مع تقييم آلي لمعامل التشابه f2 وعامل الاختلاف f1 بين التشغيلات الدوائية.',
          metric1: 'f1 / f2 Auto Factor',
          metric2: 'USP <711> Certified',
          icon: Activity,
        },
      ]
    : isHardness
    ? [
        {
          titleEn: 'High-Accuracy Calibrated Load Cell (800 N)',
          titleAr: 'خلية قياس القوة المعايرة عالية الدقة (800 N)',
          descEn: 'Measures breaking force from 3 to 800 N with class 0.5 precision in linear force (N/s) or linear speed (mm/min) modes.',
          descAr: 'قياس دقيق لقوة كسر الأقراص من 3 إلى 800 نيوتن بدقة الفئة 0.5 بنمطي زيادة القوة الخطية أو السرعة الخطية.',
          metric1: '3 – 800 N Force',
          metric2: 'Linear Speed / Force',
          icon: Scale,
        },
        {
          titleEn: 'Multi-Parameter 4-in-1 Physical Testing',
          titleAr: 'فحص فيزيائي شامل 4 في 1 (صلابة، قطر، سمك، وزن)',
          descEn: 'Automatic optical laser gauges measure diameter and thickness while integrated balance captures individual tablet mass.',
          descAr: 'مجسات ليزرية بصرية تقيس قطر وسمك القرص لحظياً مع ميزان مدمج يسجل كتلة كل قرص بدقة 0.1 مجم.',
          metric1: '4-in-1 Integration',
          metric2: 'Laser Optical Gauging',
          icon: Gauge,
        },
        {
          titleEn: 'Automated Starwheel Tablet Separator',
          titleAr: 'نظام التغذية والفرز القرصي الآلي المستمر',
          descEn: 'Vibratory feeder and rotating starwheel align up to 24 tablets sequentially for unattended batch release testing.',
          descAr: 'مغذي اهتزازي مع قرص دوار يفرز حتى 24 قرصاً ويوجهها بدقة متناهية تحت فك الكسر دون أي تدخل يدوي.',
          metric1: '24-Tablet Carousel',
          metric2: 'Zero Manual Handling',
          icon: Sparkles,
        },
        {
          titleEn: 'Fell-Newton Tensile Fracture Analysis',
          titleAr: 'حساب إجهاد الشد لكسر الأقراص (Fell-Newton)',
          descEn: 'Computes true radial tensile strength normalized for tablet diameter and thickness to detect capping and lamination.',
          descAr: 'حساب إجهاد الشد القطري الحقيقي استناداً للقطر والسمك للكشف المبكر عن عيوب انفصال التاج (Capping) والتشقق.',
          metric1: 'Radial Tensile MPa',
          metric2: 'USP <1217> Compliant',
          icon: Activity,
        },
      ]
    : isViscometer
    ? [
        {
          titleEn: 'High-Precision Beryllium-Copper Torque Sensor',
          titleAr: 'حساس عزم الدوران بنابض بريليوم-نحاس فائق الحساسية',
          descEn: 'Measures fluid drag with 0.1% full-scale resolution across 1 to 100,000,000 mPa·s dynamic viscosity ranges.',
          descAr: 'قياس دقيق لعزم مقاومة السوائل بدقة 0.1% من كامل النطاق عبر مجال لزوجة من 1 إلى 100 مليون ميلي باسكال.ثانية.',
          metric1: '0.1% Torque Resolution',
          metric2: '1 to 100M mPa·s Range',
          icon: Gauge,
        },
        {
          titleEn: 'Continuous Stepless Brushless Drive (0.01–250 RPM)',
          titleAr: 'محرك رقمي متزامن بدون فحمات (0.01 إلى 250 دورة/د)',
          descEn: 'Ripple-free electronic speed control with automated speed ramping for detailed rheological shear curves.',
          descAr: 'تحكم إلكتروني خامل بدون تموجات سرعة مع تدرج آلي لمعدلات الدوران لدراسة سلوك القص وتغير اللزوجة.',
          metric1: '0.01–250 RPM Stepless',
          metric2: 'Zero Mechanical Backlash',
          icon: RotateCw,
        },
        {
          titleEn: 'Thermostatted Peltier Sample Chamber (-20 to +150 °C)',
          titleAr: 'حجرة بيلتيير الكهروحرارية الدقيقة (-20 إلى +150 مئوية)',
          descEn: 'Solid-state thermoelectric heating and cooling maintains sample temperature within ± 0.05 °C stability.',
          descAr: 'تسخين وتبريد كهروحراري صلب يثبت درجة حرارة العينة بهامش ± 0.05 مئوية لمنع أي تذبذب في لزوجة السائل.',
          metric1: '-20 °C to +150 °C',
          metric2: '± 0.05 °C Stability',
          icon: Thermometer,
        },
        {
          titleEn: 'Rheological Non-Newtonian Flow Analysis',
          titleAr: 'برمجيات تحليل السلوك الانسيابي اللانيوتوني',
          descEn: 'Calculates yield stress, thixotropic breakdown, and shear-thinning indices according to ASTM and USP <912>.',
          descAr: 'حساب لحظي لإجهاد الخضوع والتكسير التيكسوتروبي ومؤشرات سيولة البوليمرات والمستحلبات الصيدلانية.',
          metric1: 'Thixotropy & Yield Stress',
          metric2: 'USP <912> / ASTM D2196',
          icon: Activity,
        },
      ]
    : isParticleSize
    ? [
        {
          titleEn: 'Dual-Wavelength Solid-State Laser Engine',
          titleAr: 'محرك ليزري مزدوج الأطوال الموجية (أحمر 632.8 nm وأزرق 405 nm)',
          descEn: 'Combines red He-Ne laser for macro-particles with high-frequency blue diode for sub-micron sensitivity down to 10 nm.',
          descAr: 'دمج الليزر الأحمر للجسيمات الكبيرة مع ديود أزرق قصير الموجة للكشف الحساس عن الجسيمات النانوية حتى 10 نانومتر.',
          metric1: 'Red (632.8) + Blue (405)',
          metric2: '10 nm to 3,500 µm Range',
          icon: Sparkles,
        },
        {
          titleEn: 'Full Mie Scattering Inversion Engine',
          titleAr: 'خوارزمية حل معادلات تشتت ميي الكاملة',
          descEn: 'Rigorous calculation accounts for complex refractive index and absorption coefficients without Fraunhofer truncation.',
          descAr: 'معالجة رياضية متكاملة تأخذ بالحسبان قرينة الانكسار الحقيقية والتخيلية ومعامل الامتصاص لدقة كمية مطلقة.',
          metric1: 'Full Mie Theory',
          metric2: 'ISO 13320 Certified',
          icon: Radio,
        },
        {
          titleEn: '128-Channel Logarithmic Ring Photodiode Array',
          titleAr: 'مصفوفة كواشف لوغاريتمية حلقية بـ 128 قناة',
          descEn: 'Continuous focal-plane angular capture from 0.015° forward to 144° backscatter for high-resolution Dv10/50/90 metrics.',
          descAr: 'التقاط زاوي واسع النطاق من 0.015° أمامي حتى 144° خلفي يعطي دقة استثنائية لمنحنيات التوزع الحجمي.',
          metric1: '128 Logarithmic Sectors',
          metric2: '0.015° to 144° Angular Field',
          icon: Activity,
        },
        {
          titleEn: 'Automated Wet Sonication & Dry Venturi Dispersion',
          titleAr: 'وحدات التشتيت الآلية المزدوجة (رطبة بالموجات وجافة بفينتوري)',
          descEn: 'High-energy ultrasonic circulation breaks agglomerates safely, while compressed-air jet disperses delicate dry powders.',
          descAr: 'وحدة تشتيت بالموجات فوق الصوتية للمحاليل وحاقن فينتوري بضغط الهواء للمساحيق الحساسة للرطوبة دون كسر البلورات.',
          metric1: 'Dry Venturi (0.1–4 bar)',
          metric2: 'Inline Ultrasonic Bath',
          icon: Droplets,
        },
      ]
    : isDisintegration
    ? [
        {
          titleEn: 'Harmonic Cam-Drive Stroke Mechanism (29–32 cpm)',
          titleAr: 'محرك السكتة الترددية الجيبية الدستوري (29 إلى 32 سكتة/د)',
          descEn: 'Smooth mechanical lift provides exact 55 ± 2 mm vertical stroke frequency matching USP <701> and EP 2.9.1.',
          descAr: 'محرك حركة جيبية ميكانيكية دقيقة يرفع ويخفض السلة بمسافة 55 ± 2 مم وبمعدل 29 إلى 32 سكتة/دقيقة بالضبط.',
          metric1: '29–32 Strokes / Min',
          metric2: '55 ± 2 mm Amplitude',
          icon: RotateCw,
        },
        {
          titleEn: '6-Tube Borosilicate Glass Basket Assembly',
          titleAr: 'سلة الأنابيب الزجاجية السداسية مع المنخل الشبكي',
          descEn: 'Calibrated 10-mesh stainless steel screen (1.8–2.2 mm openings) with transparent fluted cylindrical guiding discs.',
          descAr: 'منخل شبكي من الستانلس ستيل 316 بفتحات 1.8 إلى 2.2 مم مع أقراص توجيه مخددة معتمدة تمنع طفو الأقراص.',
          metric1: '10-Mesh Screen',
          metric2: 'Fluted Guiding Discs',
          icon: Layers,
        },
        {
          titleEn: 'Thermostatted Double-Walled Water Bath (37.0 ± 0.5 °C)',
          titleAr: 'حمام مائي حراري منظم ومضاد للاهتزاز (37.0 ± 0.5 مئوية)',
          descEn: 'Circulating immersion heater maintains physiological temperature without transferring vibration to disintegrating tablets.',
          descAr: 'مضخة تسخين وتدوير خارجية تضمن توحيد الحرارة عند 37.0 مئوية وتلغي أي اهتزازات تشوش زمن التفكك الدستوري.',
          metric1: '37.0 ± 0.5 °C Control',
          metric2: 'Zero Vibration Bath',
          icon: Thermometer,
        },
        {
          titleEn: 'Automated Contact Sensing Endpoint Detection',
          titleAr: 'استشعار إلكتروني تلقائي لنقطة التفكك النهائية',
          descEn: 'Sensors detect complete dissolution and passage through mesh, logging exact disintegration times per tube.',
          descAr: 'مجسات كهروميكانيكية تسجل لحظة مرور آخر جزيئات القرص من فتحات المنخل دون أي خطأ في تقدير المحلل البشري.',
          metric1: 'Zero Human Bias',
          metric2: 'USP <701> Compliant',
          icon: ShieldCheck,
        },
      ]
    : isFriability
    ? [
        {
          titleEn: 'Certified Roche Transparent Plexiglass Drum',
          titleAr: 'أسطوانة روش (Roche) الشفافة المعتمدة مع حاجز السقوط',
          descEn: 'Internal curved baffle carries tablets and produces consistent 156 mm free-fall drops per rotation.',
          descAr: 'أسطوانة بقطر 287 مم مع حاجز منحني داخلي يسقط الأقراص من ارتفاع 156 مم بالضبط لمحاكاة صدمات التعبئة والتداول.',
          metric1: '287 mm Drum Diameter',
          metric2: '156 mm Calibrated Drop',
          icon: Sparkles,
        },
        {
          titleEn: 'Precision Synchronous Drive (25 ± 1 RPM)',
          titleAr: 'محرك دوران متزامن فائق الدقة (25 ± 1 دورة/دقيقة)',
          descEn: 'Microprocessor speed controller with automatic 100-revolution count stop and electronic soft start/brake.',
          descAr: 'تحكم رقمي بسرعة الدوران يضمن 25 دورة/دقيقة مع توقف تلقائي عند 100 دورة ونظام إقلاع وتوقف ناعم.',
          metric1: '25 ± 1 RPM Speed',
          metric2: '100-Turn Auto Stop',
          icon: RotateCw,
        },
        {
          titleEn: '10° Angle Tilting Mechanism for Large Tablets',
          titleAr: 'آلية إمالة الأسطوانة بزاوية 10 درجات للأقراص الكبيرة',
          descEn: 'Pharmacopeia-compliant 10° tilt bench ensures oversized tablets tumble freely without rolling along the edges.',
          descAr: 'قاعدة إمالة قابلة للضبط بزاوية 10° تضمن سقوط الأقراص الكبيرة أو الشاذة بحرية ومنع تدحرجها على الحواف الجانبية.',
          metric1: '10° Tilting Stand',
          metric2: 'Oversized Tablet Support',
          icon: Gauge,
        },
        {
          titleEn: 'Automated Weight Loss & Abrasion Profiling',
          titleAr: 'حساب النسبة المئوية لفقدان الوزن ومقاومة التفتت',
          descEn: 'Direct analytical balance integration calculates percentage friability loss against the ≤ 1.0% pharmacopeial limit.',
          descAr: 'ربط إلكتروني مباشر مع الميزان التحليلي لحساب نسبة التفتت تلقائياً ومقارنتها مع الحد الدستوري الصارم (≤ 1.0%).',
          metric1: '≤ 1.0% USP Limit',
          metric2: 'USP <1216> / EP 2.9.7',
          icon: Activity,
        },
      ]
    : isDensity
    ? [
        {
          titleEn: 'Electromagnetic Oscillating U-Tube Resonant Sensor',
          titleAr: 'حساس أنبوب U التذبذبي الكهرومغناطيسي عالي الدقة',
          descEn: 'Measures harmonic resonant period shifts to determine true liquid density with 0.00005 g/cm³ accuracy.',
          descAr: 'قياس دقيق لدور التردد التوافقي لأنبوب زجاجي مجوف لتحديد الكثافة الحقيقية بدقة 0.00005 جم/سم³ والتكرارية 0.00001.',
          metric1: '± 0.00005 g/cm³',
          metric2: 'Oscillating U-Tube',
          icon: Radio,
        },
        {
          titleEn: 'Artificial Sapphire Prism Refractometer (nD & Brix)',
          titleAr: 'منشور الياقوت الاصطناعي للانعكاس الكلي الحرج (معامل الانكسار والبريكس)',
          descEn: 'Scratch-proof optical interface detects critical angle shadow boundaries across 1.30000 to 1.70000 nD.',
          descAr: 'سطح بصري صلب فائق النقاوة يرصد خط الظل لزاوية الانعكاس الكلي الحرج لتحديد معامل الانكسار بدقة ± 0.00002 nD.',
          metric1: '1.30000 to 1.70000 nD',
          metric2: '± 0.00002 Precision',
          icon: Sparkles,
        },
        {
          titleEn: 'Dual Solid-State Peltier Thermostat (15–60 °C)',
          titleAr: 'نظام بيلتيير المزدوج للتحكم الحراري (15 إلى 60 مئوية)',
          descEn: 'Integrated solid-state thermoelectric cells with dual PT100 sensors stabilize sample cell temperature to ± 0.02 °C.',
          descAr: 'خلايا كهروحرارية صلبة مع حساسات بلاتينية مزدوجة تثبت حرارة العينة بهامش ± 0.02 مئوية لضمان ثبات الكثافة والانكسار.',
          metric1: '15 °C to 60 °C Range',
          metric2: '± 0.02 °C Stability',
          icon: Thermometer,
        },
        {
          titleEn: 'Viscosity Damping & Micro-Bubble Auto-Correction',
          titleAr: 'خوارزمية تعويض لزوجة السائل وكشف الفقاعات المجهرية',
          descEn: 'Video inspection detects microscopic bubbles while harmonic damping equations eliminate viscosity-induced density errors.',
          descAr: 'كاميرا تراقب خلو الخلية من الفقاعات ومعادلات تعويض تلغي الخطأ الناتج عن قوى الاحتكاك اللزج للسوائل الكثيفة.',
          metric1: 'Bubble Detection Engine',
          metric2: 'USP <841> / USP <831>',
          icon: Activity,
        },
      ]
    : isMelting
    ? [
        {
          titleEn: 'Precision Linear Heating Block (Ambient to 400 °C)',
          titleAr: 'كتلة التسخين الحراري المتجانس المبرمجة (حتى 400 مئوية)',
          descEn: 'Microprocessor-controlled heating rates from 0.1 to 20 °C/min with calibrated PT1000 temperature accuracy.',
          descAr: 'كتلة تسخين منخفضة العطالة توفر تدرجاً حرارياً من 0.1 حتى 20 مئوية/دقيقة بدقة ± 0.2 مئوية عند 100 مئوية.',
          metric1: 'Ambient to 400 °C',
          metric2: '0.1 to 20 °C/min Ramps',
          icon: Thermometer,
        },
        {
          titleEn: 'High-Resolution CMOS Video Optical Inspection',
          titleAr: 'كاميرا CMOS البصرية الرقمية لتسجيل التحول الطوري',
          descEn: '10x digital magnification records real-time transmittance and reflectance changes during crystal melting.',
          descAr: 'تقريب رقمي 10x يسجل بالفيديو شدة الضوء النافذ والمنعكس أثناء انصهار البلورات ويوثق النتائج بأدلة مرئية.',
          metric1: 'CMOS Video Zoom 10x',
          metric2: 'Real-Time Transmittance',
          icon: Sparkles,
        },
        {
          titleEn: 'Automated 3-Point Transition Phase Detection',
          titleAr: 'التحديد الآلي لنقاط التحول الفيزيائي الثلاث',
          descEn: 'Automatically detects collapse point, meniscus point, and clear liquefaction point with zero human observer subjectivity.',
          descAr: 'تحديد رقمي فوري لنقطة الانهيار الابتدائي، ونقطة السطح الهلالي، ونقطة الذوبان التام الشفاف وفق الدساتير.',
          metric1: 'Collapse, Meniscus, Clear',
          metric2: 'Zero Observer Error',
          icon: Gauge,
        },
        {
          titleEn: 'Pharmacopeial Purity & Melting Range Verification',
          titleAr: 'مطابقة نقاوة المواد الفعالة ونطاق الانصهار الدستوري',
          descEn: 'Evaluates melting range broadening to detect trace synthesis impurities according to USP <741> and EP 2.2.14.',
          descAr: 'كشف فوري عن الشوائب التخليقية وتحديد درجة النقاء الكيميائي استناداً إلى اتساع نطاق الانصهار وانخفاضه.',
          metric1: 'Simultaneous 3 Tubes',
          metric2: 'USP <741> / EP 2.2.14',
          icon: ShieldCheck,
        },
      ]
    : isMicroBalance
    ? [
        {
          titleEn: 'Sub-Microgram NanoBloc EMFC Cell (0.1 µg Readability)',
          titleAr: 'خلية قياس نانوية فائقة الحساسية بدقة 0.1 ميكروغرام',
          descEn: 'Ultra-compact monolithic cell coupled with titanium micro-mesh pan eliminating air convection buoyancy fluctuations.',
          descAr: 'خلية تعويض كهرومغناطيسية مصغرة مع كفة تيتانيوم مخرمة تمنع تأثير تيارات الحمل الحراري الصاعدة.',
          metric1: '0.1 µg Readability',
          metric2: 'MinWeigh ~0.21 mg',
          icon: Zap,
        },
        {
          titleEn: 'Dual-Nested Concentric Convection Draft Shield',
          titleAr: 'حجرة الوزن الزجاجية المزدوجة المتداخلة المضادة للإشعاع الحراري',
          descEn: 'Inner and outer ITO-coated motorized chambers thermally decouple the Ø 16 mm pan from operator body warmth.',
          descAr: 'حجرتان زجاجيتان متداخلتان تعزلان الكفة الدقيقة تماماً عن حرارة يد المحلل وتيارات التكييف.',
          metric1: 'Dual Thermal Barrier',
          metric2: 'Motorized Door Control',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Physically Decoupled Vibration-Isolated Touch Console',
          titleAr: 'شاشة تحكم منفصلة معزولة بالكامل عن جسم خلية الميزان',
          descEn: 'Separated capacitive terminal linked via shielded cable ensures finger taps never transmit vibrations to the weighing cell.',
          descAr: 'فصل واجهة اللمس عن الحجرة الوزنية يمنع انتقال أي اهتزاز ميكانيكي أثناء الضغط على زر التصفير أو الطباعة.',
          metric1: 'Zero Touch Vibration',
          metric2: 'USP <41> Guided',
          icon: Activity,
        },
        {
          titleEn: 'Integrated Bipolar Piezo-Ionizer Static Eliminator',
          titleAr: 'مؤين بيزو ثنائي القطبية لتفريغ الشحنات الساكنة',
          descEn: 'High-frequency ion emitter inside the chamber neutralizes static electricity on filter membranes and micro-boats.',
          descAr: 'مؤين مدمج يفرغ شحنات عبوات الوزن الصغيرة وأوراق الفلاتر خلال ثوانٍ دون إحداث تيارات هوائية.',
          metric1: 'Bipolar Corona Emission',
          metric2: 'Zero Airflow Disturbance',
          icon: Sparkles,
        },
      ]
    : isTopLoadingBalance
    ? [
        {
          titleEn: 'Heavy-Duty IP54 Washdown Aluminum Chassis',
          titleAr: 'هيكل مصبوب محكم مقاوم للسوائل والغبار بمعيار IP54',
          descEn: 'Sealed enclosure protects internal EMFC optics against buffer salt crystals, moisture spills, and solvent washdowns.',
          descAr: 'عزل محيطي يحمي الدوائر الداخلية من أملاح المحاليل المنظمة وانسكابات السوائل أثناء التحضير.',
          metric1: 'IP54 Ingress Rated',
          metric2: 'Chemical-Proof Frame',
          icon: ShieldCheck,
        },
        {
          titleEn: '100 kg Mechanical Overload Stop & High-Capacity Pan',
          titleAr: 'حماية ميكانيكية من الحمل الزائد حتى 100 كغ مع كفة فسيحة',
          descEn: 'Oversized 170 × 205 mm 316L stainless pan handles heavy 5 L carboys and dissolution vessels at 1 mg readability.',
          descAr: 'كفة فولاذ 316L مستطيلة تستوعب قوارير التحضير الثقيلة وأوعية الانحلال مع مصد أمان يمنع تلف الخلية.',
          metric1: '6.2 kg Max / 1 mg d',
          metric2: '100 kg Overload Guard',
          icon: Scale,
        },
        {
          titleEn: 'SmartTrac Tolerance & Dynamic Formulation Guidance',
          titleAr: 'شريط الجرعات الذكي وتتبع نسب التفاوت للوصفات المخبرية',
          descEn: 'Graphic filling guide shows real-time dosing target vs ±1% tolerance bands for rapid multi-component buffer prep.',
          descAr: 'مؤشر رسومي حي يساعد المحلل على الوصول للوزن المستهدف بسرعة فائقة ضمن حدود التفاوت الدستورية.',
          metric1: '0.8 s Fast Settling',
          metric2: 'Multi-Step Recipe Log',
          icon: Gauge,
        },
        {
          titleEn: 'Internal Automated Temperature Adjustment (FACT/isoCAL)',
          titleAr: 'معايرة ذاتية داخلية مؤتمتة لتغيرات حرارة الغرفة',
          descEn: 'Maintains span precision across full 6.2 kg capacity without hauling heavy external multi-kilogram F1 blocks daily.',
          descAr: 'كتل معايرة داخلية تضمن الدقة عبر كامل مدى الـ 6 كغ دون حاجة لحمل أثقال خارجية ثقيلة يومياً.',
          metric1: 'Auto Internal Span',
          metric2: 'USP <41> / <711>',
          icon: Activity,
        },
      ]
    : isMoistureAnalyzer
    ? [
        {
          titleEn: 'Circular 400-Watt Fast Quartz Halogen Radiator',
          titleAr: 'مصباح هالوجين دائري سريع الاستجابة بقدرة 400 واط',
          descEn: 'Heats sample chamber to 105 °C in under 30 seconds with uniform gold-plated parabolic infrared distribution.',
          descAr: 'تسخين بالأشعة تحت الحمراء يصل إلى 105 °C خلال أقل من 30 ثانية بتوزيع حراري متساوٍ فوق العينة.',
          metric1: '40 – 230 °C Range',
          metric2: '< 30 s Heat-Up',
          icon: Zap,
        },
        {
          titleEn: 'Thermally Isolated 0.1 mg Monolithic Balance Cell',
          titleAr: 'خلية وزن 0.1 ملليغرام معزولة حرارياً عن حجرة التسخين',
          descEn: 'Suspended pan architecture and active heat-shield baffle eliminate thermal drift error during high-temp LOD runs.',
          descAr: 'تصميم معزول يمنع تسرب حرارة المصباح إلى خلية EMFC لضمان ثبات الوزن بدقة 0.001% رطوبة.',
          metric1: '0.001% MC Resolution',
          metric2: 'Thermal Drift Isolation',
          icon: Scale,
        },
        {
          titleEn: 'Real-Time Drying Kinetics Curve & 5 Switch-Off Modes',
          titleAr: 'رسم بياني حي لمنحنى التجفيف و5 أوضاع للإيقاف التلقائي',
          descEn: 'Displays %MC, %DC, and dm/dt drying rate simultaneously and auto-stops once equilibrium criteria are satisfied.',
          descAr: 'رصد لحظي لنسبة الرطوبة ومعدل الفقد الزمني مع توقف إلكتروني ذكي عند ثبات الكتلة.',
          metric1: '5 Smart Stop Criteria',
          metric2: 'USP <731> LOD',
          icon: Activity,
        },
        {
          titleEn: '2-Point Certified Pt1000 Temperature Calibration',
          titleAr: 'معايرة حرارية معتمدة بنقطتين عبر مسبار Pt1000',
          descEn: 'Verifies chamber heating accuracy across 100 °C and 160 °C reference points for reproducible pharmacopeial LOD.',
          descAr: 'تحقق دوري من مطابقة حرارة التجفيف الفعلية للدرجة المبرمجة لمنع احتراق العينات الحساسة.',
          metric1: '± 1 °C Calibration',
          metric2: '21 CFR Part 11 Logs',
          icon: ShieldCheck,
        },
      ]
    : isGravimetricDiluter
    ? [
        {
          titleEn: 'Gravimetric Volume Replacement (USP <1251>)',
          titleAr: 'الاستبدال الوزني للتحضير الحجمي وفق USP <1251>',
          descEn: 'Replaces error-prone Class A volumetric flasks by weighing exact solid + density-compensated solvent mass directly.',
          descAr: 'إلغاء أخطاء الدوارق الحجمية والتمدد الحراري للمذيبات عبر وزن الصلب ثم ضخ كتلة المذيب الدقيقة.',
          metric1: '< 0.05% Conc. Error',
          metric2: '60% Less Uncertainty',
          icon: Scale,
        },
        {
          titleEn: 'Closed RFID Powder Dosing Head (OEB 4/5 Containment)',
          titleAr: 'خرطوشة تلقيم مساحيق ذكية مغلقة بمعيار حماية OEB 4/5',
          descEn: 'Micro-auger dispenses 0.1 mg API increments automatically inside sealed chamber while RFID verifies purity & expiry.',
          descAr: 'حماية قصوى للمحلل من غبار المواد السمية مع حفظ نقاوة المعيار وتاريخه تلقائياً بشريحة RFID.',
          metric1: '0.1 mg Solid Step',
          metric2: 'Zero Powder Spill',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Closed-Loop PTFE Liquid Dispensing with Anti-Drip Cutoff',
          titleAr: 'ضخ مذيبات خامل بمسار PTFE وإيقاف قطري مغلق الحلقة',
          descEn: 'High-speed pump transitions to 5 µL micro-steps controlled at 200 Hz by the 0.01 mg EMFC balance.',
          descAr: 'تدرج المضخة من الصرف السريع إلى نبضات 5 ميكرولتر مع سحب ارتدادي يمنع تنقيط أي قطرة زائدة.',
          metric1: '5 µL Step Precision',
          metric2: '200 Hz Feedback Loop',
          icon: Zap,
        },
        {
          titleEn: 'Dynamic Concentration Recalculation & Barcode Printing',
          titleAr: 'إعادة حساب التركيز لحظياً وطباعة ملصق الباركود الدستوري',
          descEn: 'Applies purity %, salt factor, and ambient solvent density to output verified mg/mL barcode labels.',
          descAr: 'تعديل آلي لكتلة المذيب فور استقرار وزن البودرة مع إصدار باركود موثق بالتركيز الفعلي.',
          metric1: 'Auto Purity & Density',
          metric2: 'LIMS & Part 11 Ready',
          icon: Activity,
        },
      ]
    : isCalibrationWeights
    ? [
        {
          titleEn: 'Vacuum-Melted Non-Magnetic Austenitic Steel (ρ = 8000 kg/m³)',
          titleAr: 'فولاذ أوستنيتي مصهور بالتفريغ خالٍ من المغناطيسية',
          descEn: 'Single-piece solid E1/E2 cylinders with χ < 0.005 prevent magnetic attraction to EMFC balance coils.',
          descAr: 'كتل مصمتة من قطعة واحدة دون تجويف ملولب وبنفاذية مغناطيسية منعدمة تمنع خطأ التفاعل مع المغناطيس.',
          metric1: 'OIML R111 E1 / E2',
          metric2: 'χ < 0.005 Non-Mag',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Mirror-Finish Electrolytic Polish & Polygonal Milligram Set',
          titleAr: 'صقل مرآتي فائق وكتل ملليغرامية مشفرة بالشكل الهندسي',
          descEn: 'Rz ≤ 0.5 µm surface repels moisture adsorption, while polygonal 1–500 mg NiCr/Al foils avoid laser engraving mass loss.',
          descAr: 'سطح عاكس كالمرآة يمنع امتزاز بخار الماء مع ترميز هندسي (مثلث/مربع/مخمس) للكتل الكسرية الدقيقة.',
          metric1: '1 mg – 200 g Complete',
          metric2: 'Rz ≤ 0.5 µm Mirror',
          icon: Sparkles,
        },
        {
          titleEn: 'Zero-Contact PTFE/Carbon Forceps & Cleanroom Metrology Kit',
          titleAr: 'ملاقط برؤوس كربونية/PTFE غير خادشة وقفازات قطنية مخصصة',
          descEn: 'Prevents skin-oil lipid contamination (+20–80 µg drift) and micro-abrasion during daily USP <41> tests.',
          descAr: 'تمنع لمس الكتل باليد العارية لحمايتها من بصمات الأصابع والأملاح والخدوش المجهرية أثناء المعايرة.',
          metric1: 'Non-Scratch PTFE Tips',
          metric2: 'Dust-Sealed Case',
          icon: Scale,
        },
        {
          titleEn: 'ISO/IEC 17025 Traceability & CIPM Air Buoyancy Compensation',
          titleAr: 'شهادة تتبع دولية ISO 17025 ومراقب تصحيح الطفو الهوائي',
          descEn: 'Supplies expanded uncertainty (k=2) plus real-time T, RH, and barometric pressure for CIPM air density correction.',
          descAr: 'توثيق الكتلة الاصطلاحية الفعلية مع رصد الضغط والرطوبة لتصحيح قوة دافعة أرخميدس الهوائية.',
          metric1: 'ISO 17025 (k=2)',
          metric2: '1.2 kg/m³ Air Ref',
          icon: Activity,
        },
      ]
    : isBalance
    ? [
        {
          titleEn: 'Monolithic EMFC Weighing Transducer (MonoBloc)',
          titleAr: 'خلية قياس التعويض الكهرومغناطيسي الأحادية (MonoBloc)',
          descEn: 'Single-billet EDM machined aircraft aluminum alloy block eliminating multi-joint hysteresis and delivering 0.1 mg repeatability.',
          descAr: 'كتلة ألمنيوم طيراني أحادية منحوتة بالتفريغ الكهربائي تلغي التخلف الميكانيكي وتوفر تكرارية متناهية بدقة 0.1 ملليغرام.',
          metric1: '0.1 mg (0.0001 g) Readability',
          metric2: 'Hysteresis-Free MonoBloc',
          icon: Zap,
        },
        {
          titleEn: 'Motorized Internal isoCAL / FACT Auto-Calibration',
          titleAr: 'المعايرة الذاتية المؤتمتة بالأوزان الداخلية (isoCAL)',
          descEn: 'Internal Class E2 reference weights deploy automatically via servo motor when room temperature drifts by ΔT = 1.5 K.',
          descAr: 'أوزان عيارية E2 تنزل آلياً بمحرك سيرفو لمعايرة الحساسية والخطية ذاتياً فور تغير حرارة المختبر بمقدار 1.5 مئوية.',
          metric1: 'Class E2 Internal Weights',
          metric2: 'ΔT = 1.5 K Auto Trigger',
          icon: Scale,
        },
        {
          titleEn: 'Conductive Anti-Static Glass Draft Shield Chamber',
          titleAr: 'حجرة الوزن الزجاجية المفرغة للشحنات الكهروستاتيكية',
          descEn: 'ITO-coated sliding glass doors and integrated bipolar deionizer eliminate airborne draft turbulence and electrostatic powder drift.',
          descAr: 'ألواح زجاجية مطلية بمادة موصلة مع مؤين تفريغ الشحنات يمنعان اضطراب تيارات الهواء وقوى كولوم الكهروستاتيكية.',
          metric1: '< 2 s Static Neutralization',
          metric2: '3-Door Frameless Chamber',
          icon: ShieldCheck,
        },
        {
          titleEn: 'USP <41> / <1251> MinWeigh & 21 CFR Part 11 Audit Trail',
          titleAr: 'الامتثال لمعيار أقل وزن USP <41> والنزاهة الرقمية',
          descEn: 'Real-time minimum sample mass warning (MinWeigh ~82 mg) with timestamped user electronic signatures and GLP/GMP printouts.',
          descAr: 'تنبيه فوري للحد الأدنى لوزن العينات الدستورية مع توثيق اسم المحلل والتاريخ والتوقيع الإلكتروني غير القابل للتعديل.',
          metric1: 'MinWeigh (2s/m ≤ 0.10%)',
          metric2: 'FDA 21 CFR Part 11',
          icon: Activity,
        },
      ]
    : isWeightVariationBalance
    ? [
        {
          titleEn: '0.1 mg Monolithic EMFC In-Process Weighing Cell',
          titleAr: 'خلية قياس EMFC أحادية بدقة 0.1 ملغ لفحص الـ IPC',
          descEn: 'Captures 20 individual tablet/capsule masses rapidly with sub-milligram resolution and automated tare cycling.',
          descAr: 'تسجل أوزان 20 قرصاً أو كبسولة متتالية خلال ثوانٍ بدقة 0.1 ملغ وتصفير تلقائي.',
          metric1: '0.1 mg Readability',
          metric2: '20-Tablet IPC Batch',
          icon: Scale,
        },
        {
          titleEn: 'Real-Time USP <905> AV & %RSD Statistical Engine',
          titleAr: 'محرك حساب قيمة القبول AV والانحراف %RSD آلياً',
          descEn: 'Computes Batch Mean, ±5%/±7.5%/±10% compendial weight bands, and Acceptance Value directly on the console.',
          descAr: 'يحسب المتوسط والانحراف المعياري النسبي ونسب التفاوت الدستورية لحظياً على شاشة الميزان.',
          metric1: 'USP <905> AV Engine',
          metric2: 'EP 2.9.5 Limits',
          icon: Activity,
        },
        {
          titleEn: 'Anti-Vibration Granite Footing & Slotted Draft Ring',
          titleAr: 'درع زجاجي مضاد للتيارات الهوائية وحلقة حماية الكفة',
          descEn: 'Eliminates table-press room air drafts and mechanical vibrations around the 316L stainless weighing pan.',
          descAr: 'يمنع اضطراب القراءة الناتج عن التيارات الهوائية واهتزازات صالات الإنتاج.',
          metric1: '316L Anti-Draft Pan',
          metric2: '0.8 s Settling',
          icon: ShieldCheck,
        },
        {
          titleEn: '21 CFR Part 11 Barcode Batch Audit Linkage',
          titleAr: 'توثيق 21 CFR Part 11 وربط مباشر بنظام LIMS',
          descEn: 'Logs operator ID, tablet press turret number, batch code, and timestamped pass/fail flags without manual transcription.',
          descAr: 'يوثق رقم التشغيلة ومكبس الأقراص واسم المحلل في سجل غير قابل للتعديل.',
          metric1: 'Direct LIMS Sync',
          metric2: 'Zero Paper Bias',
          icon: FileText,
        },
      ]
    : isMediaDegasser
    ? [
        {
          titleEn: 'Closed-Loop Vacuum & 37.0 °C Inline Pre-Heating',
          titleAr: 'نزع الغازات بالتفريغ مع تسخين فوري حتى 37.0 °C',
          descEn: 'Combines 200 mbar vacuum cavitation with continuous stirring and PID heating to strip dissolved air per USP <1092>.',
          descAr: 'يدمج التفريغ والضبط الحراري المستمر لإزالة الهواء المنحل ومنع تشكل الفقاعات داخل أوعية الانحلال.',
          metric1: '< 4.0 ppm Residual O₂',
          metric2: '37.0 ± 0.5 °C Heated',
          icon: Droplets,
        },
        {
          titleEn: 'Gravimetric / Volumetric Vessel Dispensing (±0.5%)',
          titleAr: 'توزيع حجمي أو وزني دقيق إلى أوعية الانحلال (±0.5%)',
          descEn: 'Dispenses exact 500, 900, or 1000 mL aliquots directly into USP vessels without re-aerating the medium.',
          descAr: 'يوزع الحجم القياسي بدقة ±0.5% دون السماح للغازات بالانحلال مجدداً أثناء الصب.',
          metric1: '±0.5% Dispense',
          metric2: 'Zero Re-Aeration',
          icon: Gauge,
        },
        {
          titleEn: 'Eliminates Bubble-Induced Bioequivalence Variability',
          titleAr: 'منع التفاف الفقاعات على الأقراص والسلال لتحقيق f2 مستقر',
          descEn: 'Removes micro-bubbles that insulate tablet surfaces and cause erratic dissolution RSD spikes.',
          descAr: 'يمنع الفقاعات المجهرية من إعاقة تلامس السائل مع القرص أو سد ثقوب السلال 40-mesh.',
          metric1: 'Stable f1/f2 Curves',
          metric2: 'USP <711> / <1092>',
          icon: ShieldCheck,
        },
        {
          titleEn: 'PTFE Chemical-Inert Tank & Buffer Compatibility',
          titleAr: 'حوض داخلي مقاوم للأحماض والأملاح المنظمة والـ SDS',
          descEn: 'Handles 0.1N HCl, pH 6.8 phosphate buffer, and surfactant media cleanly with automated DI rinse cycles.',
          descAr: 'يتعامل بأمان مع أوساط HCl 0.1N والبفرات والمواد الخافضة للتوتر السطحي مع دورة شطف آلية.',
          metric1: 'pH 1.0 – 10.0 Media',
          metric2: 'Auto Clean Cycle',
          icon: Sparkles,
        },
      ]
    : isPolarimeter
    ? [
        {
          titleEn: '589 nm Na-D Line High-Stability Interference Optics',
          titleAr: 'مصدر ضوئي أحادي الموجة 589 nm خط الصوديوم D القياسي',
          descEn: 'Dielectric interference filter and long-life LED isolate the exact 589.44 nm wavelength for ±0.002° optical precision.',
          descAr: 'عزل طيفي دقيق للطول الموجي المرجعي 589.44 نانومتر لدقة قياس ±0.002° للنشاط الضوئي.',
          metric1: '589.44 nm Na-D',
          metric2: '± 0.002° Precision',
          icon: Sparkles,
        },
        {
          titleEn: 'Integrated Solid-State Peltier Polarimeter Cell (20 °C)',
          titleAr: 'خلية قياس حرارية بيلتيير مدمجة عند 20.0 ± 0.05 °C',
          descEn: 'Eliminates external water circulators while compensating specific rotation temperature coefficients automatically.',
          descAr: 'تبريد وتسخين صلب يثبت حرارة العينة والخلية 100 مم بدون حاجة لحمامات مائية خارجية.',
          metric1: '20.0 ± 0.05 °C Peltier',
          metric2: '100 / 200 mm Cells',
          icon: Thermometer,
        },
        {
          titleEn: 'Chiral Enantiomeric Purity & Sugar °Z Scales',
          titleAr: 'قياس النقاوة الكيرالية للأدوية ومقياس السكر الدولي °Z',
          descEn: 'Computes Specific Rotation [α]^20_D, enantiomeric excess, and International Sugar Scale (°Z) instantly.',
          descAr: 'يحسب الدوران النوعي تلقائياً للتمييز بين المتصاوغات المرآتية وتحديد تركيز السكريات.',
          metric1: 'Specific Rotation [α]',
          metric2: '±89.99° Range',
          icon: Activity,
        },
        {
          titleEn: 'Bubble-Free Quartz Calibration Plate Traceability',
          titleAr: 'لوح كوارتز مرجعي معاير متتبع لـ NIST والامتثال الدستوري',
          descEn: 'Supports certified quartz control plates for rapid daily USP <781> and EP 2.2.7 linearity verification.',
          descAr: 'يسمح بالتحقق اليومي السريع باستخدام صفائح الكوارتز القياسية المعتمدة.',
          metric1: 'USP <781> / EP 2.2.7',
          metric2: '21 CFR Part 11',
          icon: ShieldCheck,
        },
      ]
    : isTappedDensitySieve
    ? [
        {
          titleEn: 'Dual USP <616> Mechanical Cam Drop (3.0 & 14.0 mm)',
          titleAr: 'نظام الصدمات الميكانيكي المزدوج (3.0 مم و 14.0 مم) وفق USP <616>',
          descEn: 'Motorized eccentric cam executes Method 1 (300 taps/min, 14 mm) and Method 2 (250 taps/min, 3 mm) with rotation.',
          descAr: 'يقوم بإسقاط الأسطوانات المدرجة بتردد وارتفاع دستورين مع تدوير بطيء لتسوية سطح المسحوق.',
          metric1: '3.0 / 14.0 mm Drop',
          metric2: '10–500–1250 Taps',
          icon: Gauge,
        },
        {
          titleEn: 'Automated Carr Index & Hausner Ratio Analytics',
          titleAr: 'حساب فوري لمؤشر كار للانضغاطية ونسبة هاوزنر للانسيابية',
          descEn: 'Evaluates powder compressibility and inter-particle friction to prevent tablet press die weight variability.',
          descAr: 'يحدد قابلية انسياب المساحيق قبل الكبس لتفادي اختلاف أوزان الأقراص.',
          metric1: 'Carr % & Hausner',
          metric2: 'USP <1174> Flow',
          icon: Activity,
        },
        {
          titleEn: '3D Electromagnetic Analytical Sieve Shaker Module',
          titleAr: 'هزاز المناخل ثلاثي الأبعاد الكهرومغناطيسي (USP <786>)',
          descEn: 'Combines vertical throw with orbital rotation across ISO 3310-1 woven wire sieves from 20 µm to 63 mm.',
          descAr: 'حركة ثلاثية الأبعاد تفكك التكتلات وتفرز الجسيمات بدقة عبر مناخل فولاذية معتمدة.',
          metric1: '20 µm – 63 mm Sieves',
          metric2: '3D Orbital + Throw',
          icon: Layers,
        },
        {
          titleEn: 'Acoustic Isolation Cabinet & Quick-Clamp Stack',
          titleAr: 'غلاف كاتم للصوت ومثبت سريع التحرير للمناخل والأسطوانات',
          descEn: 'Reduces mechanical tapping noise inside the powder characterization suite while securing cylinders cleanly.',
          descAr: 'يخفض الضجيج أثناء التشغيل المطول مع تثبيت محكم لمنع انزلاق الأسطوانات.',
          metric1: 'Low-Noise Encl.',
          metric2: 'ISO 3310-1 / USP',
          icon: ShieldCheck,
        },
      ]
    : isVacuumLeakTester
    ? [
        {
          titleEn: 'Thick Cast-Acrylic (PMMA) Vacuum Chamber & O-Ring Seal',
          titleAr: 'حجرة تفريغ شفافة من الأكريليك المصبوب بختم سيليكوني محكم',
          descEn: '20 mm optical-grade acrylic vessel withstands up to -850 mbar vacuum while providing 360° blister bubble visibility.',
          descAr: 'تسمح بمراقبة خروج الفقاعات أو دخول صبغة الميثيلين الزرقاء بوضوح تام من جميع الزوايا.',
          metric1: 'Up to -850 mbar',
          metric2: '360° Bubble View',
          icon: ShieldCheck,
        },
        {
          titleEn: '0.1% Methylene Blue Dye Ingress & Vacuum Hold Timer',
          titleAr: 'مؤقت إمساك التفريغ الدستوري مع اختبار صبغة الميثيلين 0.1%',
          descEn: 'Electronic PID vacuum regulator holds sub-atmospheric depression steadily for 1–30 minutes before controlled vent.',
          descAr: 'ينظم ضغط التفريغ وزمن الثبات بدقة مع تنفيس هوائي بطيء لإبراز التسرب المجهري.',
          metric1: 'USP <1207> / ASTM',
          metric2: 'Auto Hold & Vent',
          icon: Droplets,
        },
        {
          titleEn: 'Oil-Free Diaphragm Vacuum Pump & Submersion Plate',
          titleAr: 'مضخة تفريغ جافة خالية من الزيوت مع صفيحة غمر مثقبة',
          descEn: 'Keeps Alu-PVC blisters, foil sachets, and ampoules fully submerged under dye solution throughout vacuum hold.',
          descAr: 'تضمن غمر جميع الأشرطة والقوارير بالكامل تحت سطح الصبغة طوال زمن الفحص.',
          metric1: 'Oil-Free Diaphragm',
          metric2: 'Submersion Grid',
          icon: Gauge,
        },
        {
          titleEn: 'Non-Destructive Dry Air & Pinhole Integrity Verification',
          titleAr: 'كشف الثقوب المجهرية وتقييم جودة اللحام الحراري للتغليف',
          descEn: 'Verifies moisture/oxygen barrier seals on stability and production-line blister lots before market release.',
          descAr: 'يضمن سلامة حواجز الرطوبة والأكسجين قبل إطلاق التشغيلات الدوائية.',
          metric1: 'Blister & Vial CCI',
          metric2: 'ASTM D3078 Cert.',
          icon: CheckCircle2,
        },
      ]
    : isCbcHematology
    ? [
        {
          titleEn: 'Semiconductor Laser Flow Cytometry (5-Part WBC Diff)',
          titleAr: 'التدفق الخلوي بالليزر للتفريق الخماسي لكريات الدم البيضاء',
          descEn: 'Measures forward scatter (size) and side scatter (granularity/nuclei) to classify Neutrophils, Lymphocytes, Monocytes, Eosinophils, and Basophils.',
          descAr: 'يحلل تشتت الضوء لتصنيف خلايا الدم البيضاء الخمس وكشف الخلايا غير الناضجة بدقة عالية.',
          metric1: '5-Part WBC Diff',
          metric2: '29 CBC Parameters',
          icon: Sparkles,
        },
        {
          titleEn: 'Hydrodynamic Focusing Coulter Impedance (RBC / PLT)',
          titleAr: 'تقنية المعاوقة الكهربائية مع التركيز الهيدروديناميكي',
          descEn: 'Directs red blood cells and platelets single-file through a 50 µm ruby aperture for coincidence-free volumetric sizing.',
          descAr: 'تمرر الكريات الحمراء والصفائح فرادى عبر فتحة ياقوتية مجهرية لمنع أخطاء التراكم.',
          metric1: '50 µm Ruby Aperture',
          metric2: 'Cyanide-Free HGB',
          icon: Activity,
        },
        {
          titleEn: 'Closed-Tube Cap-Piercing & 20 µL Micro-Sampling',
          titleAr: 'ثقب الأنابيب المغلقة BSL-2 بسحب 20 ميكرولتر فقط',
          descEn: 'Eliminates infectious aerosol hazards when sampling K₂EDTA tubes from adults, pediatrics, and neonates.',
          descAr: 'يحمي المحلل من الرذاذ الحيوي عبر سحب العينة آلياً من الأنبوب المغلق وبأقل حجم دم.',
          metric1: '20 µL Sample Vol',
          metric2: 'BSL-2 Cap-Pierce',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Automated Reticulocyte & Flagging Scattergrams',
          titleAr: 'مخططات التبعثر الخلوي والتنبيه الآلي للحالات الحرجة',
          descEn: 'Flags blasts, atypical lymphocytes, and platelet clumps instantly in compliance with CLSI H20 and ISO 15189.',
          descAr: 'يصدر تنبيهات مجهرية تلقائية للانحرافات الشكلية وتكتل الصفائح وفق معايير CLSI.',
          metric1: 'CLSI H20 / ISO 15189',
          metric2: '2D Scattergrams',
          icon: FileText,
        },
      ]
    : isCoagulationAnalyzer
    ? [
        {
          titleEn: 'Multi-Wavelength Optical Clot Detection (660 / 405 / 575 nm)',
          titleAr: 'كشف التجلط البصري ثلاثي الأطوال الموجية (660/405/575 nm)',
          descEn: 'Simultaneously handles clotting (PT, aPTT, Fibrinogen), chromogenic, and immunoturbidimetric (D-Dimer) assays.',
          descAr: 'يدعم فحوصات التجلط بالامتصاص والانثناء والكروموجينيك والـ D-Dimer رغم عكورة البلازما.',
          metric1: 'PT / INR / aPTT',
          metric2: 'D-Dimer & Fib',
          icon: Radio,
        },
        {
          titleEn: 'HIL Pre-Analytical Interference Guard (660 nm Shift)',
          titleAr: 'مراقبة تداخلات الانحلال واليرقان والشحوم HIL آلياً',
          descEn: 'Automatically switches to longer 800 nm channels if lipemia or icterus obscures standard 405 nm clot curves.',
          descAr: 'يحوّل القراءة لطول موجي أطول تلقائياً لتفادي أخطاء البلازما المتعكرة أو المصفرّة.',
          metric1: 'Auto HIL Bypass',
          metric2: 'Zero Clot Bias',
          icon: ShieldCheck,
        },
        {
          titleEn: '37.0 °C Thermostatted Reagent Carousel & Clotting Wells',
          titleAr: 'حاضنة تفاعلات دقيقة عند 37.0 ± 0.1 °C وقنوات كواشف مبردة',
          descEn: 'Maintains enzymatic factor kinetics cleanly at physiological 37 °C while keeping labile thromboplastin refrigerated.',
          descAr: 'تحافظ على حرارة التفاعل الفسيولوجية وتبريد الكواشف الحساسة لثبات معايرة ISI و INR.',
          metric1: '37.0 ± 0.1 °C Bath',
          metric2: 'ISI / INR Traceable',
          icon: Thermometer,
        },
        {
          titleEn: 'Clot Reaction Curve Inspection & STAT Interrupt',
          titleAr: 'عرض منحنيات التجلط اللحظية وإدخال عينات الطوارئ STAT',
          descEn: 'Displays real-time fibrin polymerization waveforms for clinical verification before LIS sign-off.',
          descAr: 'يتيح مراجعة منحنى تشكل الفايبرين بالكامل لاكتشاف تخثر العينة المبكر.',
          metric1: 'CLSI H47 Compliant',
          metric2: 'STAT Priority',
          icon: Activity,
        },
      ]
    : isClinicalChemistry
    ? [
        {
          titleEn: '400–800 Tests/Hour Dual-Disk Photometric & ISE Core',
          titleAr: 'إنتاجية 400–800 تحليل/ساعة مع وحدة شوارد ISE مدمجة',
          descEn: 'High-speed sample & reagent probes execute kinetic enzymes (ALT/AST/ALP) and endpoint substrates concurrently.',
          descAr: 'تنجز الفحوصات الحركية واللونية والشوارد في آن واحد بأقل استهلاك كواشف.',
          metric1: '800 Tests / Hour',
          metric2: '340–800 nm Grating',
          icon: Gauge,
        },
        {
          titleEn: '8-Stage Type I CLRW Ultrapure Cuvette Wash Tower',
          titleAr: 'برج غسيل كيوفيتات من 8 مراحل بماء سريري فائق النقاء',
          descEn: 'Eliminates reagent carry-over below 0.1 ppm using heated alkaline/acid rinses and vacuum drying.',
          descAr: 'يمنع التلوث المتبادل بين الكواشف عبر الغسيل الحمضي والقلوي والتجفيف بالتفريغ.',
          metric1: '< 0.1 ppm Carryover',
          metric2: 'Quartz Cuvettes',
          icon: Droplets,
        },
        {
          titleEn: 'Clot, Liquid-Level & HIL Serum Index Detection',
          titleAr: 'كشف الجلطات وفقاعات السحب ومؤشرات HIL لكل عينة',
          descEn: 'Capacitive pressure transducers halt aspiration on fibrin clots and report exact Hemolysis/Icterus/Lipemia scores.',
          descAr: 'تحمي الإبر من الانسداد بالخثرات وتكشف تحلل الدم قبل إصدار النتيجة.',
          metric1: 'Clot + Foam Guard',
          metric2: 'CLSI C56 HIL',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Real-Time Westgard Multi-Rule & Levey-Jennings QC',
          titleAr: 'مراقبة الجودة اللحظية بقواعد Westgard ومنحنيات Levey-Jennings',
          descEn: 'Continuously enforces 1₂s, 1₃s, 2₂s, and R₄s statistical checks across refrigerated onboard calibrators.',
          descAr: 'ترصد الانحرافات المنهجية والعشوائية آلياً لضمان موثوقية النتائج السريرية.',
          metric1: 'Westgard Multi-Rule',
          metric2: 'ISO 15189 LIS',
          icon: Activity,
        },
      ]
    : isCliaElisa
    ? [
        {
          titleEn: 'Paramagnetic Microparticle Separation & Acridinium CLIA',
          titleAr: 'الخرزات البارامغناطيسية والتألق الكيميائي بالأكريدينيوم/ALP',
          descEn: 'Magnetic separation washes unbound proteins completely, enabling femtogram (pg/mL) detection limits.',
          descAr: 'تفصل الأجسام المضادة المرتبطة مغناطيسياً وتقيس انبعاث الفوتونات بحساسية دون البيكوغرام.',
          metric1: 'Femtogram LOD',
          metric2: 'Magnetic Bead Wash',
          icon: Sparkles,
        },
        {
          titleEn: 'Photon-Counting Photomultiplier Tube (PMT) Dark Chamber',
          titleAr: 'حجرة قياس مظلمة بمضاعف فوتونات PMT عالي المدى الديناميكي',
          descEn: 'Eliminates stray ambient photons and stretches linear calibration across 6 orders of concentration magnitude.',
          descAr: 'يعزل الضوء الخارجي ويوفر مدى خطي واسع لقياس الهرمونات وعلامات الأورام والعدوى.',
          metric1: '6-Log Linearity',
          metric2: 'Single-Photon PMT',
          icon: Radio,
        },
        {
          titleEn: 'Disposable Filter-Tips for Zero Carryover Serology',
          titleAr: 'رؤوس سحب أحادية الاستخدام بفلتر لمنع تلوث الأمصال',
          descEn: 'Protects ultra-sensitive HBsAg, HIV, Troponin-I, and beta-hCG assays from cross-specimen carry-over.',
          descAr: 'تمنع انتقال أي أثر فيروسي أو هرموني من عينة عالية التركيز إلى التي تليها.',
          metric1: 'Zero Carryover',
          metric2: 'Disposable Tips',
          icon: ShieldCheck,
        },
        {
          titleEn: '37.0 °C Incubation Ring & Continuous STAT Loading',
          titleAr: 'حلقة حضانة 37 °C وتحميل مستمر للعينات الإسعافية',
          descEn: 'Delivers first high-sensitivity Cardiac Troponin-I or TSH result in 15–18 minutes with barcode tracking.',
          descAr: 'تصدر نتائج التروبونين القلبي والهرمونات بسرعة عالية مع توثيق كامل بالباركود.',
          metric1: '18 min First Result',
          metric2: 'CLSI I/LA28',
          icon: Activity,
        },
      ]
    : isAbgIse
    ? [
        {
          titleEn: '60-Second Multi-Analyte Arterial Blood Gas & ISE Core',
          titleAr: 'تقييم متكامل لغازات الدم والشوارد خلال 60 ثانية فقط',
          descEn: 'Direct potentiometric ISE (Na⁺, K⁺, Cl⁻, iCa²⁺), pH/pCO₂ Severinghaus, and amperometric pO₂/lactate on 100 µL blood.',
          descAr: 'يقيس التوازن الحمضي القاعدي والأكسجة والشوارد واللاكتات مباشرة من الدم الكامل دون تثفيل.',
          metric1: '60 s STAT Result',
          metric2: '100 µL Whole Blood',
          icon: Zap,
        },
        {
          titleEn: 'Optical Multi-Wavelength CO-Oximetry (Hb, O₂Hb, COHb, MetHb)',
          titleAr: 'مقياس طيف الأكسيمتري اللوني لتقدير مشتقات الهيموغلوبين',
          descEn: 'Ultrasonically hemolyzes red cells in an optical cuvette to quantify total Hb, carboxyhemoglobin, and methemoglobin.',
          descAr: 'يكشف التسمم بأول أكسيد الكربون والميثيموغلوبين بدقة طيفية فائقة.',
          metric1: 'Full CO-Oximetry',
          metric2: 'No Centrifuge',
          icon: Droplets,
        },
        {
          titleEn: 'Snap-In Closed Calibration Cartridge & Intelligent QC (iQM)',
          titleAr: 'خرطوشة معايرة مغلقة مع ضبط جودة ذكي مستمر iQM',
          descEn: 'Automatically checks baseline drift, micro-clots, and bubbles before every STAT patient syringe aspiration.',
          descAr: 'تتحقق ذاتياً من الفقاعات والجلطات الدقيقة وتصحح الانحراف تلقائياً على مدار الساعة.',
          metric1: 'Auto iQM Guard',
          metric2: 'Clot Catcher Inlet',
          icon: ShieldCheck,
        },
        {
          titleEn: 'CLSI C46-A2 ICU / ER Capillary & Syringe Modes',
          titleAr: 'أوضاع سحب متوافقة مع محاقن الشرايين وأنابيب الشعيرات الدموية',
          descEn: 'Bio-safe enclosed waste cartridge and automatic sample-port rinse eliminate biohazard exposure at point of care.',
          descAr: 'تغسل منفذ السحب آلياً وتحفظ المخلفات داخل خرطوشة محكمة الإغلاق.',
          metric1: 'CLSI C46-A2',
          metric2: 'Zero Bio-Spill',
          icon: Activity,
        },
      ]
    : isDnaRnaExtractor
    ? [
        {
          titleEn: '96-Rod Automated Magnetic-Bead Bind, Wash & Elute Gantry',
          titleAr: 'رأس مغناطيسي آلي لالتقاط وغسل وتنقية الأحماض النووية',
          descEn: 'Silica-coated paramagnetic beads isolate viral RNA and genomic DNA across 32–96 samples simultaneously.',
          descAr: 'يستخلص DNA و RNA بنقاوة A260/A280 ~ 1.9 خلال 25–35 دقيقة دون تثفيل يدوي.',
          metric1: 'A260/280 ~ 1.9',
          metric2: '32–96 Samples/Run',
          icon: Dna,
        },
        {
          titleEn: 'Integrated 254 nm UV-C Sterilization & HEPA H14 Airflow',
          titleAr: 'تعقيم بالأشعة فوق البنفسجية UV-C 254 nm وترشيح HEPA H14',
          descEn: 'Programmable post-run UV decontamination cross-links stray nucleic acid fragments to prevent amplicon carryover.',
          descAr: 'يقضي على أي بقايا أحماض نووية بين التشغيلات لحماية دقة التشخيص الجزيئي.',
          metric1: '254 nm UV-C Lamp',
          metric2: 'HEPA H14 Shield',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Heated Lysis & Elution Deck (Up to 100 °C)',
          titleAr: 'صفائح تسخين مدمجة لرفع كفاءة التحلل والإنعاش حتى 100 °C',
          descEn: 'Accelerates proteinase K digestion and alcohol evaporation before pure RNase-free water elution.',
          descAr: 'تسرع التحلل الأنزيمي وتبخر الإيثانول قبل استرداد الحمض النووي النقي.',
          metric1: 'RT to 100 °C Deck',
          metric2: 'Zero EtOH Carryover',
          icon: Thermometer,
        },
        {
          titleEn: 'Pre-PCR (+15 Pa) Positive-Pressure Zone Interlock',
          titleAr: 'مصمم للعمل في جناح Pre-PCR (+15 Pa) المعزول بباب Airlock',
          descEn: 'Supports unidirectional molecular workflow isolation per ISO 15189 and CLSI MM03.',
          descAr: 'يحافظ على مسار عمل أحادي الاتجاه يمنع ارتداد نواتج التضخيم إلى منطقة الاستخلاص.',
          metric1: 'CLSI MM03 Suite',
          metric2: 'Unidirectional Flow',
          icon: Lock,
        },
      ]
    : isQpcrCycler
    ? [
        {
          titleEn: '6-Zone Gradient Peltier Block (Up to 6.0 °C/sec Ramp)',
          titleAr: 'بلوك حراري بيلتيير سريع التدرج (حتى 6.0 °C/ثانية)',
          descEn: 'Delivers ±0.1 °C well-to-well uniformity across 96 reaction wells and supports thermal annealing optimization.',
          descAr: 'يضمن تجانس حرارة فائق بين الآبار الـ 96 مع ميزة التدرج الحراري لتحسين التهجين.',
          metric1: '6.0 °C/s Ramp',
          metric2: '± 0.1 °C Uniformity',
          icon: Thermometer,
        },
        {
          titleEn: '6-Channel Multiplex Fluorescence Optics (FAM / HEX / ROX / Cy5)',
          titleAr: '6 قنوات بصرية للكشف المتعدد المتزامن والكمي',
          descEn: 'High-intensity LED excitation and filtered CMOS/photodiode scanning quantify up to 6 viral or genetic targets per well.',
          descAr: 'يميز حتى 6 أهداف جينية في نفس الأنبوب بدقة كمية عبر دورة العتبة Ct.',
          metric1: '6-Plex Optical Read',
          metric2: '9-Log Dynamic',
          icon: Sparkles,
        },
        {
          titleEn: '105 °C Motorized Compression Heated Lid',
          titleAr: 'غطاء ضاغط مسخّن عند 105 °C لمنع تبخر مزيج الـ PCR',
          descEn: 'Seals 96-well optical plates uniformly against oil-free thermal condensation during 45-cycle runs.',
          descAr: 'يمنع تكثف بخار التفاعل على الأغطية الشفافة للحفاظ على تركيز المزيج وقراءة الفلورة.',
          metric1: '105 °C Heated Lid',
          metric2: 'Zero Condensation',
          icon: ShieldCheck,
        },
        {
          titleEn: 'MIQE Standard Curve, Melt-Curve (HRM) & Post-PCR (-15 Pa)',
          titleAr: 'منحنيات الانصهار عالية الدقة HRM وتوثيق MIQE في جناح Post-PCR',
          descEn: 'Computes reaction efficiency (90–110%), R² ≥ 0.99, and Tm specificity inside sealed −15 Pa rooms.',
          descAr: 'يتحقق من نوعية التضخيم وكفاءة البادئات وفق إرشادات MIQE و ISO 15189.',
          metric1: 'HRM Melt Analysis',
          metric2: 'MIQE / ISO 15189',
          icon: Activity,
        },
      ]
    : isNgsSequencer
    ? [
        {
          titleEn: 'Patterned Nanowell Flow Cell & Clonal Bridge Amplification',
          titleAr: 'شريحة التدفق النانوية وتوليد العناقيد بالتضخيم الجسري',
          descEn: 'Ordered nanowell spacing prevents polyclonal cluster merging, achieving >85% Passing Filter reads.',
          descAr: 'تحصر الحفر النانوية العناقيد المتطابقة بترتيب هندسي يمنع تداخل الإشارات ويرفع نسبة القراءات الصافية.',
          metric1: 'Nanowell Array',
          metric2: '>85% Pass Filter',
          icon: Dna,
        },
        {
          titleEn: 'Reversible Dye-Terminator SBS Dual-Laser Imaging',
          titleAr: 'التسلسل بالتركيب SBS عبر ليزر ثنائي اللون وكاميرا CMOS',
          descEn: '3′-O-azidomethyl terminators enforce single-base step incorporation paired with 450/532 nm tile imaging.',
          descAr: 'يضيف قاعدة واحدة في كل دورة ويصور وميضها بدقة الميكرون قبل قص الواسم لاستكمال القراءة.',
          metric1: '> 85–92% Q30',
          metric2: '2×150 / 2×300 bp',
          icon: Sparkles,
        },
        {
          titleEn: 'RFID Cooled SBS Reagent Cartridge & Sipper Fluidics',
          titleAr: 'خرطوشة الكواشف المبردة ومشط الموائع الآلي RFID',
          descEn: 'Pre-filled foil-sealed cartridge integrates polymerase, cleavage, and wash buffers under Peltier cooling.',
          descAr: 'تغذية مبرمجة للكواشف وإنزيمات البوليميراز والغسل لضمان ثبات الإشارة عبر 300 إلى 600 دورة.',
          metric1: 'Peltier Cooled Bay',
          metric2: 'Zero Bubble Seal',
          icon: FlaskConical,
        },
        {
          titleEn: 'Embedded FPGA RTA & Post-PCR (-15 Pa) Compliance',
          titleAr: 'معالجة FPGA فورية لإخراج FASTQ ضمن جناح Post-PCR',
          descEn: 'Real-Time Analysis monitors PhiX error rate and cluster density while streaming FASTQ files to VCF pipelines.',
          descAr: 'يراقب معدل خطأ شاهد PhiX وكثافة العناقيد لحظياً مع امتثال CAP NGS و ISO 15189.',
          metric1: 'RTA FASTQ Output',
          metric2: 'CAP / ISO 15189',
          icon: ShieldCheck,
        },
      ]
    : isNanodropFluorometer
    ? [
        {
          titleEn: '1–2 µL Surface-Tension Auto-Pathlength Pedestal (No Cuvettes)',
          titleAr: 'منصة التوتر السطحي 1 ميكرولتر بمسار ضوئي متكيف تلقائياً',
          descEn: 'Stretches a single droplet between quartz anvils across 0.03–1.0 mm pathlengths for up to 27,500 ng/µL.',
          descAr: 'يلغي الحاجة للكيوفيتات أو التخفيف عبر ضبط المسافة البصرية ميكرونياً لقراءة التراكيز العالية مباشرة.',
          metric1: '1.0 µL Drop Only',
          metric2: '0.03–1.0 mm Path',
          icon: Droplets,
        },
        {
          titleEn: 'Full 190–850 nm Spectral Purity (A260/280 & A260/230)',
          titleAr: 'مسح طيفي كامل لكشف البروتين (280 nm) والفينول والأملاح (230 nm)',
          descEn: 'Distinguishes clean DNA/RNA (~1.85 / ~2.00) from phenol, guanidinium, and protein carryover with 320 nm zeroing.',
          descAr: 'ينبه فوراً لوجود مثبطات تفاعلات الـ PCR مثل الغوانيدين أو بقايا البروتين قبل إهدار الكواشف.',
          metric1: 'A260/280 ~1.85',
          metric2: 'Acclaro QC Alert',
          icon: Sparkles,
        },
        {
          titleEn: 'Integrated Qubit 470 nm Selective dsDNA Fluorometry Well',
          titleAr: 'بئر فلورة Qubit الانتقائي لقياس الـ dsDNA المزدوج حصراً',
          descEn: 'Intercalating green fluorophore detects intact double-stranded DNA down to 10 pg/µL without RNA inflation.',
          descAr: 'يعطي التركيز الحقيقي للـ dsDNA الصالح لإعداد مكتبات NGS دون أن يتأثر بالـ RNA أو النيوكليوتيدات الحرة.',
          metric1: '470 nm Qubit LED',
          metric2: '10 pg/µL Sensitivity',
          icon: Dna,
        },
        {
          titleEn: 'Pre-PCR (+15 Pa) Clean-Zone Input Normalization Calculator',
          titleAr: 'حاسبة تطبيع التراكيز والمولارية في جناح Pre-PCR النظيف',
          descEn: 'Computes exact nM molarity and template µL dilutions needed for standardized qPCR and NGS prep.',
          descAr: 'يحسب حجم النقل الميكروليتري المطلوب لتوحيد مدخلات التفاعل الجزيئي بدقة.',
          metric1: '< 8 s Read Cycle',
          metric2: 'Pre-PCR (+15 Pa)',
          icon: ShieldCheck,
        },
      ]
    : isSangerSequencer
    ? [
        {
          titleEn: '8-Capillary 50 cm Fused-Silica Array & 60 °C Denaturing Oven',
          titleAr: 'مصفوفة 8 شعيرات كوارتزية داخل فرن حراري مضبوط عند 60 °C',
          descEn: 'Maintains uniform single-strand DNA migration to resolve consecutive fragments within ±1 bp up to 950 bp.',
          descAr: 'يمنع التفاف سلاسل الـ DNA الثانوية ليمنح قمم فحص واضحة بدقة قاعدة نيتروجينية واحدة.',
          metric1: 'Up to 950 bp QV20',
          metric2: '60 °C Isothermal',
          icon: Dna,
        },
        {
          titleEn: 'Automated POP-7 Polymer Syringe & 15 kV Separation Supply',
          titleAr: 'ضخ بوليمر POP-7 الآلي وفصل كهربائي عالي الدقة عند 15 kV',
          descEn: 'RFID polymer pump automatically purges micro-bubbles and replenishes fresh linear polyacrylamide matrix.',
          descAr: 'يجدد وسط الفصل قبل كل جولة آلياً لمنع تشوه القمم بعد 500 زوج قواعد.',
          metric1: '0.1–15.0 kV Drive',
          metric2: 'RFID POP-7 Pouch',
          icon: Zap,
        },
        {
          titleEn: '505 nm Solid-State Laser & 5-Dye Spectral CCD Detection',
          titleAr: 'ليزر 505 nm وكاشف CCD لفصل الأصباغ الخمسة ومعيار الطول LIZ',
          descEn: 'Excites BigDye terminators and STR microsatellite labels cleanly through a single optical cell window.',
          descAr: 'يقرأ تسلسل القواعد والانحرافات المتخالفة اللواقح بالإضافة لفحوصات البصمة الوراثية STR و MLPA.',
          metric1: '505 nm LIF Optics',
          metric2: 'Heterozygote Clear',
          icon: Sparkles,
        },
        {
          titleEn: '96-Well XYZ Electrokinetic Autosampler & Gold-Standard Trace QC',
          titleAr: 'ملقم صفائح 96 بئراً وتأكيد الطفرات المرجعي (Gold Standard)',
          descEn: 'Confirms NGS variants, bone marrow engraftment chimerism, and QF-PCR aneuploidy per ISO 15189.',
          descAr: 'المرجع الأساسي في مختبرات الوراثة لتأكيد طفرات الـ NGS وحفظ مخططات القمم الرقمية.',
          metric1: 'STR / MLPA / Sanger',
          metric2: 'ISO 15189 / CLSI',
          icon: ShieldCheck,
        },
      ]
    : isUrinalysisAnalyzer
    ? [
        {
          titleEn: 'Discrete Strip Micro-Spotting & Dual-λ Reflectance Photometry',
          titleAr: 'تنقيط منفصل للأشرطة الكيميائية الـ 12 مع مقياس انكسار الثقل النوعي',
          descEn: 'Eliminates pad-to-pad acidic reagent bleed while inline refractometry reads true Specific Gravity and color.',
          descAr: 'يمنع تسرب الكواشف بين مربعات الشريط ويقيس الكثافة النوعية SG والعكارة بالانكسار الضوئي.',
          metric1: '240 Strips / Hour',
          metric2: 'No Pad Bleed',
          icon: FlaskConical,
        },
        {
          titleEn: 'Hydrodynamic Planar Sheath Flow & 40x Digital Microscopy',
          titleAr: 'خلية تدفق صفائحية وتصوير مجهري رقمي عالي السرعة 40x للراسب',
          descEn: 'Focuses uncentrifuged urine cells into a single optical plane captured by strobe-LED brightfield/phase CMOS.',
          descAr: 'يلغي الطرد المركزي اليدوي ويلتقط صوراً واضحة للكريات المشوهة والأسطوانات والبلورات والبكتيريا.',
          metric1: '40x Digital Photos',
          metric2: 'No Centrifuge Needed',
          icon: Sparkles,
        },
        {
          titleEn: '60-Tube STAT Autoloader & Gentle Bubble Sediment Mixing',
          titleAr: 'حامل 60 أنبوباً بالباركود مع مزج لطيف وإغلاق التلوث البكتيري',
          descEn: 'Resuspends settled erythrocytes and crystals right before aspiration while keeping bacterial carryover <0.05%.',
          descAr: 'يعيد تعليق الرواسب برفق قبل السحب مع غسيل مضاعف للإبرة بعد العينات الإنتانية الشديدة.',
          metric1: '2.0 mL Native Urine',
          metric2: '<0.05% Carryover',
          icon: Droplets,
        },
        {
          titleEn: 'Chem-to-Sediment Cross-Validation & Nephrology Archive',
          titleAr: 'تدقيق تلقائي متقاطع بين نتائج الشريط الكيميائي وعدّ الراسب المجهري',
          descEn: 'Flags Leukocyte Esterase vs. WBC mismatches or lysed blood per CLSI GP16-A3 directly in LIS.',
          descAr: 'يكتشف انحلال الكريات الحمراء أو فيتامين C المتداخل مع ربط صور الراسب بملف المريض.',
          metric1: 'CLSI GP16-A3',
          metric2: '15+ Formed Classes',
          icon: ShieldCheck,
        },
      ]
    : isBloodBankAnalyzer
    ? [
        {
          titleEn: '3-Axis Robotic Pipettor & Anti-Evaporation Gel-Card Piercer',
          titleAr: 'ذراع روبوتية ثلاثية المحاور لثقب أغطية الجل وتوزيع الكريات برؤوس معقمة',
          descEn: 'Uses conductive disposable filter tips with clot detection to eliminate donor-recipient crossmatch carryover.',
          descAr: 'يستخدم رأس حقن واحداً لكل عينة مع كشف الجلطات الدقيقة لحماية سلامة نقل الدم بالكامل.',
          metric1: 'Zero Cross-Carryover',
          metric2: 'Clot & Level Sense',
          icon: Droplets,
        },
        {
          titleEn: '37.0 °C Coombs Incubator & Dual-Stage Calibrated Gel Centrifuge',
          titleAr: 'حاضنة 37.0 °C لاختبار كومبس IAT مع مثفلة ديكستران جل معايرة',
          descEn: 'Warms IgG antibody reactions and spins gel columns at exact 85–110 ×g to trap weak 1+ clumps cleanly.',
          descAr: 'يحفظ حرارة التفاعل وقوة الطرد المركزية الدقيقة لضمان كشف الأضداد غير الكاملة دون تمزيق التراص.',
          metric1: '37.0 °C Incubator',
          metric2: '85–110 ×g Gel Spin',
          icon: Thermometer,
        },
        {
          titleEn: 'Dual-Side Telecentric CCD Agglutination Grader (0 to 4+ & MF)',
          titleAr: 'تصوير ضوئي ثنائي الوجه لعمود الجل لتقييم التراص (0 إلى 4+ و MF)',
          descEn: 'Inspects both card faces to rule out trapped air bubbles, flag hemolysis, and archive RGB images permanently.',
          descAr: 'يميز التراص الكامل والمختلط (Mixed Field) والانحلال الدموي ويحفظ صورة البطاقة بالألوان في النظام.',
          metric1: 'Front + Rear CCD',
          metric2: 'Hemolysis & MF Flag',
          icon: Sparkles,
        },
        {
          titleEn: 'Mandatory ABO Forward/Reverse Concordance & AABB Interlock',
          titleAr: 'قفل أمان AABB ومنع الإطلاق عند تعارض الزمرة الأمامية والعكسية',
          descEn: 'Full acrylic enclosure interlock plus electronic ABO/RhD crossmatch verification before blood bag release.',
          descAr: 'يشترط التطابق التام للفحصين الأمامي والعكسي ومسح الأضداد الحرجة قبل تسليم أي وحدة دم.',
          metric1: 'AABB / 21 CFR 606',
          metric2: '55–80 Cards / Hour',
          icon: ShieldCheck,
        },
      ]
    : isPhysicalTesting
    ? [
        {
          titleEn: 'Pharmacopeia Physical Testing Standards',
          titleAr: 'مطابقة مواصفات الاختبارات الفيزيائية الدستورية',
          descEn: 'Calibrated mechanical and thermal tolerances complying with USP, European Pharmacopoeia (EP), and ASTM international norms.',
          descAr: 'معايرة ميكانيكية وحرارية دقيقة مطابقة لدساتير الأدوية الأمريكية والأوروبية ومواصفات ASTM العالمية.',
          metric1: 'USP / EP / ASTM',
          metric2: 'ISO 17025 Calibrated',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Precision Stepless Drive & Temperature Control',
          titleAr: 'دوافع حركة متدرجة وتحكم حراري فائق الدقة',
          descEn: 'Brushless high-torque digital motors combined with high-responsivity PT100/PT1000 and thermoelectric Peltier elements.',
          descAr: 'محركات رقمية عالية العزم بدون فحمات مع حساسات بلاتينية PT100 وخلايا بيلتيير للاستقرار التام.',
          metric1: 'Brushless Drive',
          metric2: 'Peltier / PT1000',
          icon: Gauge,
        },
        {
          titleEn: 'Automated Sensor Transduction & Optical Video',
          titleAr: 'استشعار إلكتروني وكاميرات تصوير رقمية',
          descEn: 'Ultra-low drift optical, gravimetric, or torque sensors capturing instantaneous transitions with high repeatability.',
          descAr: 'كواشف عزم دوران، خلايا وزن، ومصفوفات بصرية فيديو ترصد تغيرات العينة الفيزيائية بلحظية تامة.',
          metric1: 'High Repeatability',
          metric2: 'Real-Time Logging',
          icon: Radio,
        },
        {
          titleEn: 'Data Integrity & Audit Trail (21 CFR Part 11)',
          titleAr: 'النزاهة الرقمية وسجلات التتبع (21 CFR Part 11)',
          descEn: 'Full password protection, user role hierarchy, and secure PDF reporting with traceable calibration history.',
          descAr: 'حماية بكلمات مرور وتعدد مستويات الصلاحيات مع تقارير PDF غير قابلة للتعديل وسجل معايرة موثق.',
          metric1: '21 CFR Part 11',
          metric2: 'Secure Audit Trail',
          icon: Activity,
        },
      ]
    : isFumeHood
    ? [
        {
          titleEn: 'Aerodynamic By-Pass Airflow & Dynamic Face Velocity',
          titleAr: 'التحكم الهوائي الديناميكي بسرعة وجه السحب (EN 14175)',
          descEn: 'Constant face velocity of 0.50 m/s maintained automatically across all sash heights to guarantee zero vapor escape.',
          descAr: 'تثبيت سرعة سحب الهواء عند 0.50 م/ثانية بدقة متناهية عند كافة ارتفاعات النافذة لضمان احتواء كامل للأبخرة والغازات السامة.',
          metric1: '0.50 m/s Face Velocity',
          metric2: 'EN 14175 / ASHRAE 110',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Counterbalanced Laminated Tempered Safety Sash',
          titleAr: 'نافذة أمان مصفحة ومتوازنة مع توقف تلقائي',
          descEn: '6 mm laminated safety glass with smooth counterweight suspension and 450 mm ergonomic operating stop limit.',
          descAr: 'زجاج أمان مصفح 6 مم مع أثقال موازنة ناعمة ونقطة توقف ميكانيكية عند ارتفاع العمل 450 مم لحماية وجه المحلل.',
          metric1: '6 mm Laminated Glass',
          metric2: '450 mm Working Limit',
          icon: Sparkles,
        },
        {
          titleEn: 'Solid Epoxy Resin Spill-Curb Worktop',
          titleAr: 'سطح عمل إيبوكسي مصبوب مع حواف احتواء الانسكابات',
          descEn: 'Monolithic non-porous resin impervious to concentrated acids, aggressive organic solvents, and high thermal shocks.',
          descAr: 'راتنج إيبوكسي صلب غير مسامي مقاوم للأحماض المركزة والمذيبات القاسية مع حواف مانعة لتسرب أي انسكاب كيميائي للخارج.',
          metric1: 'Seamless Epoxy Curb',
          metric2: 'Extreme Acid Immunity',
          icon: Droplets,
        },
        {
          titleEn: 'Digital Airflow Monitor & Audible Containment Alarm',
          titleAr: 'شاشة مراقبة التدفق الرقمية مع إنذار صوتي وضوئي',
          descEn: 'Differential pressure sensor triggers visual LED strobe and 85 dB audible alert within 1.5 seconds if airflow drops below 0.35 m/s.',
          descAr: 'حساس ضغط تفاضلي يطلق إنذاراً صوتياً 85 ديسيبل ووميضاً ضوئياً خلال 1.5 ثانية إذا انخفضت سرعة السحب دون الحدود الآمنة.',
          metric1: '< 1.5 s Alarm Trigger',
          metric2: '85 dB Audible Alert',
          icon: Activity,
        },
      ]
    : isCentrifuge
    ? [
        {
          titleEn: 'High Relative Centrifugal Force (21,380 ×g / 15,000 RPM)',
          titleAr: 'قوة طرد مركزي فائقة تصل إلى 21,380 ضعف الجاذبية',
          descEn: 'Precision separation of nanoparticles, nucleic acids, and cellular precipitates in seconds with brushless induction torque.',
          descAr: 'فصل فائق السرعة للجسيمات النانوية والأحماض النووية والرواسب البروتينية بفضل محرك تحريضي هادئ خالي من الفرش.',
          metric1: '21,380 ×g Max RCF',
          metric2: '15,000 RPM Stepless',
          icon: RotateCw,
        },
        {
          titleEn: 'CFC-Free Eco-Refrigeration & FastTemp (-10 to +40 °C)',
          titleAr: 'نظام تبريد صديق للبيئة مع ميزة التبريد السريع (FastTemp)',
          descEn: 'Pre-cools rotor chamber from ambient to 4 °C in under 8 minutes, maintaining strict temperature integrity even at maximum RPM.',
          descAr: 'تبريد سريع من حرارة الغرفة إلى 4 مئوية خلال أقل من 8 دقائق مع الحفاظ التام على برودة العينات الحيوية عند السرعة القصوى.',
          metric1: '-10 °C to +40 °C',
          metric2: 'FastTemp < 8 min',
          icon: Thermometer,
        },
        {
          titleEn: 'Dynamic Electronic Imbalance Cutoff Sensor',
          titleAr: 'حساس إلكتروني ديناميكي لإيقاف الجهاز الفوري عند عدم التوازن',
          descEn: 'Continuous 3-axis accelerometer shuts down drive within milliseconds of asymmetric sample loading, protecting the motor spindle.',
          descAr: 'مقياس تسارع ثلاثي المحاور يقطع الحركة فوراً في أجزاء من الثانية عند تحميل غير متوازن للأنابيب لحماية المحور والمستخدم.',
          metric1: '3-Axis Vibration Sensor',
          metric2: 'Instant Motor Cutoff',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Aerosol-Tight Bio-Containment Rotor Lid (QuickLock)',
          titleAr: 'غطاء محكم ضد الرذاذ الحيوي مع نظام الإغلاق السريع',
          descEn: 'Certified hermetic seal prevents hazardous bio-aerosol leakage during rupture, compliant with biosafety containment standards.',
          descAr: 'إحكام تام معتمد يمنع تسرب أي رذاذ حيوي أو أبخرة خطرة حتى في حال انكسار أنبوب داخلي أثناء الدوران عالي السرعة.',
          metric1: 'Aerosol-Tight Certified',
          metric2: 'QuickLock 1/4 Turn',
          icon: Activity,
        },
      ]
    : isRotaryEvaporator
    ? [
        {
          titleEn: 'Vertical Spiral Borosilicate Condenser (1500 cm²)',
          titleAr: 'مكثف لولبي زجاجي رأسي بمساحة تبريد فائقة (1500 سم²)',
          descEn: 'Heavy borosilicate 3.3 double-helix glass surface ensures solvent vapor condensation efficiency exceeding 99.5%.',
          descAr: 'سطح لولبي مزدوج من زجاج البوروسيليكات 3.3 يضمن استرجاع وتكثيف أبخرة المذيبات بنسبة تفوق 99.5% وتقليل الانبعاثات.',
          metric1: '1500 cm² Cooling Area',
          metric2: '> 99.5% Recovery Rate',
          icon: Sparkles,
        },
        {
          titleEn: 'Digital 5-Liter Heating Bath (Ambient to 210 °C)',
          titleAr: 'حمام تسخين رقمي 5 لتر مع توافق الماء والزيت حتى 210°م',
          descEn: 'Insulated double-wall vessel accommodates flasks up to 4000 mL with precise PID temperature control of ± 1 °C.',
          descAr: 'وعاء مزدوج الجدران معزول حرارياً يتسع لدوارق حتى 4 لتر مع تحكم PID رقمي فائق الدقة وهامش استقرار ± 1 مئوية.',
          metric1: 'Ambient to 210 °C',
          metric2: '± 1 °C PID Control',
          icon: Thermometer,
        },
        {
          titleEn: 'Long-Life Triple-Lip PTFE/FKM Vacuum Seal',
          titleAr: 'مانع تسرب تفريغ ثلاثي الحواف من PTFE المقوى بالفلوروكربون',
          descEn: 'Patented graphite-reinforced PTFE composite delivers ultimate vacuum tightness down to < 2 mbar with low friction wear.',
          descAr: 'مركب تيفلون ثلاثي الحواف معزز بالغرافيت يحافظ على تفريغ عميق حتى أقل من 2 ميلي بار مع مقاومة استثنائية للتآكل الميكانيكي.',
          metric1: '< 2 mbar Ultimate Vacuum',
          metric2: 'Zero Grease Leakage',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Motorized Auto-Lift Safety Retraction Mechanism',
          titleAr: 'نظام الرفع الآلي الذكي مع سحب تلقائي عند انقطاع التيار',
          descEn: 'Smooth electronic lift automatically raises evaporation flask out of heating bath during power loss to prevent sample boiling-over.',
          descAr: 'رفع إلكتروني هادئ يرفع دورق التبخير تلقائياً خارج الحمام الساخن عند انقطاع الكهرباء لحماية العينات الثمينة من الاحتراق.',
          metric1: 'Auto-Lift on Power Loss',
          metric2: 'Smooth Speed 20-280 RPM',
          icon: RotateCw,
        },
      ]
    : isUltrasonicBath
    ? [
        {
          titleEn: 'Dual-Frequency Cavitation Transducers (37 kHz / 80 kHz)',
          titleAr: 'محولات تردد موجات فوق صوتية مزدوجة (37 كيلوهرتز و 80 كيلوهرتز)',
          descEn: '37 kHz for intensive sample extraction and dissolution; 80 kHz for ultra-gentle micro-degassing of delicate suspensions.',
          descAr: 'تردد 37 كيلوهرتز للتفتيت القوي واستخلاص المواد الفعالة، وتردد 80 كيلوهرتز للإزالة الناعمة للغازات من المعلقات الحساسة.',
          metric1: '37 kHz / 80 kHz Switch',
          metric2: 'Cavitation Energy',
          icon: Radio,
        },
        {
          titleEn: 'Continuous Sweep Sound Field Homogenization',
          titleAr: 'خاصية توزيع الحقل الصوتي المتجانس (Sweep Function)',
          descEn: 'Continuously shifts acoustic wave nodes to eliminate standing waves and ensure uniform ultrasonic energy across the entire tank.',
          descAr: 'إزاحة مستمرة لنقاط تلاقي الموجات لإلغاء النقاط الميتة وضمان توزيع متطابق لطاقة الموجات فوق الصوتية في كل زوايا الحوض.',
          metric1: 'Homogeneous Sonic Field',
          metric2: 'Zero Dead-Zone Nodes',
          icon: Sparkles,
        },
        {
          titleEn: 'Pulse & Degas Solvation Modes (USP <621> Mobile Phase Prep)',
          titleAr: 'نمط إزالة الغازات المذابة (Degas) والنبض فائق الطاقة (Pulse)',
          descEn: 'Accelerates degassing of HPLC mobile phases in under 5 minutes, preventing pump cavitation and baseline chromatographic noise.',
          descAr: 'طرد كامل لفقاعات الهواء والغازات الذائبة من محاليل الكروماتوغرافيا خلال 5 دقائق لمنع ضجيج الكواشف وتذبذب خط الأساس.',
          metric1: '< 5 min HPLC Degas',
          metric2: '+20% Power Pulse Mode',
          icon: Droplets,
        },
        {
          titleEn: 'SUS304 Cavitation-Resistant Stainless Steel Basin',
          titleAr: 'حوض ستانلس ستيل SUS304 مسحوب ومعزول حرارياً',
          descEn: 'Seamless deep-drawn steel basin with dry-run protection and heating elements up to 80 °C with precision timer control.',
          descAr: 'حوض متكامل بدون لحامات مقاوم للتآكل التجويفي مع حماية ضد التشغيل الجاف وتسخين مبرمج حتى 80 مئوية ومؤقت رقمي.',
          metric1: 'Seamless SUS304 Steel',
          metric2: 'Dry-Run Safety Switch',
          icon: ShieldCheck,
        },
      ]
    : isSpeManifold
    ? [
        {
          titleEn: '24-Port Simultaneous Vacuum Extraction Platform',
          titleAr: 'منظومة استخلاص متوازية بـ 24 منفذاً مستقلاً',
          descEn: 'High-throughput sample enrichment and cleanup processing up to 24 SPE columns simultaneously with uniform flow.',
          descAr: 'تنقية وإثراء عالي الإنتاجية لما يصل إلى 24 عينة في وقت واحد بتدفق متجانس يوفر ساعات طويلة من العمل المخبري.',
          metric1: '24 Independent Ports',
          metric2: 'High-Throughput Prep',
          icon: Layers,
        },
        {
          titleEn: 'Chemical-Resistant Independent PTFE Stopcocks',
          titleAr: 'صمامات تحكم فردية من التيفلون المقاوم للكيماويات (PTFE)',
          descEn: 'Individual needle valves allow precise dropwise flow adjustment or complete shutoff for each extraction channel.',
          descAr: 'صمامات إبرية مستقلة تتيح ضبط معدل تقطير السائل قطرة بقطرة أو إيقاف السحب لكل عمود استخلاص بمعزل عن الأعمدة الأخرى.',
          metric1: '100% Inert PTFE Valves',
          metric2: 'Drop-by-Drop Metering',
          icon: Droplets,
        },
        {
          titleEn: 'Heavy Borosilicate Glass Transparent Vacuum Chamber',
          titleAr: 'حجرة تفريغ زجاجية سميكة برؤية بصرية بانورامية 360°',
          descEn: 'Provides total visual inspection of collection tubes with zero risk of solvent etching or wall collapse under deep vacuum.',
          descAr: 'جدران زجاجية سميكة تتيح مراقبة لحظية لمستوى التجميع في الأنابيب مع تحمل ضغوط التفريغ العالية دون أي تشقق أو خدش.',
          metric1: '360° Visual Clearance',
          metric2: '-0.1 MPa Vacuum Rating',
          icon: Sparkles,
        },
        {
          titleEn: 'Dual-Scale Calibrated Vacuum Gauge & Bleed Valve',
          titleAr: 'مقياس تفريغ معاير مزدوج المقياس مع صمام تنفيس دقيق',
          descEn: 'Micrometer needle bleed valve regulates vacuum level smoothly to prevent sorbent bed dry-out and erratic recoveries.',
          descAr: 'صمام تنفيس إبري دقيق يحافظ على مستوى التفريغ المطلوب بدقة لمنع جفاف طور السيليكا في أعمدة SPE وضمان استرجاع كمي ثابت.',
          metric1: '0 to -1.0 bar Gauge',
          metric2: 'Precision Bleed Needle',
          icon: Gauge,
        },
      ]
    : isVortexMixer
    ? [
        {
          titleEn: 'High-Torque Orbital Vortex Agitation (0–3000 RPM)',
          titleAr: 'محرك حركة مدارية دائرية عالية العزم (0 إلى 3000 دورة/د)',
          descEn: 'Produces instant deep liquid vortex (4.5 mm orbital diameter) in test tubes, Eppendorf tubes, and microplates.',
          descAr: 'يولد دوامة سائلة عميقة فورية بقطر مداري 4.5 مم لتجانس المساحيق العالقة وتذويب المركبات الصعبة في ثوانٍ معدودة.',
          metric1: '0–3000 RPM Stepless',
          metric2: '4.5 mm Orbit Diameter',
          icon: RotateCw,
        },
        {
          titleEn: 'Pressure-Activated Touch Mode & Continuous Run',
          titleAr: 'نمط التشغيل التلامسي الحساس للضغط والتشغيل المستمر',
          descEn: 'Automatic motor start when tube presses downward into the rubber head; continuous run for prolonged dissolution.',
          descAr: 'تشغيل تلقائي فوري بمجرد ضغط أنبوب الاختبار للأسفل على رأس الكأس المطاطي، أو وضع التشغيل الدائم للمحاليل اللزجة.',
          metric1: 'Touch-Start Auto Sensing',
          metric2: 'Dual Operation Modes',
          icon: Activity,
        },
        {
          titleEn: 'Heavy 3.8 kg Die-Cast Zinc Anti-Walking Base',
          titleAr: 'قاعدة مسبوكة من سبيكة الزنك الثقيلة (3.8 كجم) مانعة للزحف',
          descEn: 'Dampened rubber suction-cup feet absorb vibrational energy, keeping the mixer solidly stationary on the bench at 3000 RPM.',
          descAr: 'أرجل سيليكونية ماصة للاهتزاز تثبت الجهاز بقوة على سطح العمل وتمنع زحفه تماماً حتى عند العمل بالسرعة الدوامية القصوى.',
          metric1: '3.8 kg Solid Cast Base',
          metric2: 'Zero Bench Walking',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Molded Chemical-Resistant Thermoplastic Silicone Cup',
          titleAr: 'رأس كأس سيليكوني مقعر مقاوم للأحماض والمذيبات',
          descEn: 'Specially contoured head securely holds tubes from 0.5 mL up to 50 mL Falcon tubes without solvent deterioration.',
          descAr: 'تصميم مقعر مدروس يحتضن أنابيب إبندورف 0.5 مل وحتى أنابيب فالكون 50 مل مع مقاومة فائقة للانسكابات العضوية والحمضية.',
          metric1: '0.5 to 50 mL Vessels',
          metric2: 'Solvent-Proof Silicone',
          icon: Droplets,
        },
      ]
    : isSamplePrep
    ? [
        {
          titleEn: 'Compendial Sample Extraction & Preparation',
          titleAr: 'استخلاص وتحضير العينات وفق الدساتير الصيدلانية',
          descEn: 'Standardized extraction protocols conforming to USP <621>, EP 2.2.46, and GLP clean analytical workflows.',
          descAr: 'بروتوكولات استخلاص قياسية معتمدة متوافقة مع دساتير الأدوية ومعايير الممارسة المخبرية الجيدة GLP.',
          metric1: 'GLP Compliant',
          metric2: 'USP <621> / <1251>',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Extreme Chemical Resistance (PTFE / SUS304 / Borosilicate)',
          titleAr: 'مقاومة كيميائية فائقة للمذيبات القاسية والأحماض',
          descEn: 'Inert fluid contact paths preventing trace leaching and sample adsorption during prolonged extractions.',
          descAr: 'أسطح تلامس خاملة تمنع تلوث العينات أو امتصاص المركبات النزرة أثناء مراحل الاستخلاص والتركيز.',
          metric1: '100% Inert Contact',
          metric2: 'Corrosion-Proof',
          icon: Droplets,
        },
        {
          titleEn: 'Precision Thermal & Speed Regulation',
          titleAr: 'تحكم رقمي دقيق بدرجات الحرارة ومعدلات الدوران',
          descEn: 'Microprocessor PID control maintaining uniform process parameters across variable sample matrices.',
          descAr: 'تحكم رقمي متقدم يضمن ثبات معايير التشغيل عبر مختلف مصفوفات العينات الدوائية والغذائية.',
          metric1: 'Digital Microprocessor',
          metric2: 'High Reproducibility',
          icon: Activity,
        },
        {
          titleEn: 'Advanced Operator & Environmental Safety',
          titleAr: 'أقصى معايير السلامة المهنية وحماية المشغل والبيئة',
          descEn: 'Engineered safety interlocks, dynamic vapor capture, and explosion-proof containment design.',
          descAr: 'أقفال أمان كهروميكانيكية وسحب لحظي للأبخرة الخطرة مع تصاميم مدرعة تحمي كوادر المختبر.',
          metric1: 'Operator Safety',
          metric2: 'Containment Standards',
          icon: Sparkles,
        },
      ]
    : isPhMeter
    ? [
        {
          titleEn: 'Lithia-Silicate Ion-Exchange Glass Membrane',
          titleAr: 'غشاء زجاج سيليكات الليثيوم قليل الخطأ القلوي',
          descEn: '50 nm hydrated gel layer eliminates sodium alkaline error up to pH 14 while keeping membrane impedance low (10–80 MΩ).',
          descAr: 'طبقة هلامية متميهة بسماكة 50 نانومتر تلغي خطأ الصوديوم حتى pH 14 مع ممانعة منخفضة واستجابة فورية.',
          metric1: 'pH 0.00 – 14.00 Range',
          metric2: 't95 < 5 s Response',
          icon: Droplets,
        },
        {
          titleEn: 'Ultra-High-Impedance Electrometer (> 10¹² Ω)',
          titleAr: 'مكبر إلكترومتري فائق الممانعة (> 10¹² أوم)',
          descEn: 'Driven-guard FET stage with gold-plated coaxial BNC input prevents cell loading and 50/60 Hz electrostatic noise.',
          descAr: 'مدخل BNC مطلي بالذهب مع حراسة نشطة وعوازل PTFE تمنع استنزاف جهد البصلة أو التقاط الضجيج.',
          metric1: '> 10¹² Ω Input',
          metric2: '± 0.002 pH Accuracy',
          icon: Zap,
        },
        {
          titleEn: 'Double-Junction Ag/AgCl & ZrO₂/PTFE Diaphragm',
          titleAr: 'مرجع Ag/AgCl ثنائي الوصلة وغشاء سيراميكي/PTFE',
          descEn: 'Secondary outer salt bridge isolates Ag⁺ ions so Tris buffers, proteins, and sulfides never clog the liquid junction.',
          descAr: 'جسر ملحي خارجي يعزل الفضة عن العينة ويمنع انسداد المسام عند قياس البروتينات ومحاليل Tris.',
          metric1: 'Tris & Protein Safe',
          metric2: '5–15 µL/h Outflow',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Pt1000 ATC & USP <791> Multi-Point GLP Console',
          titleAr: 'تعويض حراري Pt1000 ومعايرة USP <791> وفق GLP',
          descEn: 'Automatically adjusts Nernst slope (-59.16 mV/pH at 25°C) and validates 95–102% slope and ±15 mV zero offset.',
          descAr: 'تعديل آلي لميل نيرنست وتقييم فوري لصلاحية القطب (±15 mV وميل 95–102%) مع أرشفة 21 CFR Part 11.',
          metric1: '± 0.1 °C Pt1000 RTD',
          metric2: '2–5 Pt Bracketing',
          icon: Thermometer,
        },
      ]
    : isConductivityMeter
    ? [
        {
          titleEn: 'Concentric 2-Pole Titanium WFI Cell (K = 0.01–0.1 cm⁻¹)',
          titleAr: 'خلية التيتانيوم ثنائية الأقطاب لمياه الحقن (K = 0.01–0.1)',
          descEn: 'Electropolished Grade 2 Titanium cylinders eliminate ion memory effects across ultra-low 0.055 µS/cm (18.2 MΩ·cm) WFI loops.',
          descAr: 'أسطوانات تيتانيوم ملساء غير مسوّدة تمنع امتزاز الأيونات وخطأ الذاكرة في المياه فائقة النقاوة (18.2 MΩ·cm).',
          metric1: '18.2 MΩ·cm Capable',
          metric2: 'Grade 2 Ti & PEEK',
          icon: Droplets,
        },
        {
          titleEn: 'Sealed Zero-CO₂ Flow-Through Sampling Chamber',
          titleAr: 'حجرة تدفق مغلقة عازلة لغاز ثاني أكسيد الكربون الجوي',
          descEn: 'Prevents atmospheric CO₂ absorption from falsely acidifying Purified Water & WFI past USP <645> Stage 1 thresholds.',
          descAr: 'عزل تام عن هواء المختبر يمنع تكوّن حمض الكربونيك وارتفاع التوصيلية الكاذب أثناء فحص المرحلة الأولى.',
          metric1: 'USP <645> Stage 1–3',
          metric2: '< 15 mL Dead Volume',
          icon: ShieldCheck,
        },
        {
          titleEn: '4-Pole Platinum-Black / Glassy Carbon Wide-Range Cell',
          titleAr: 'خلية الأقطاب الأربعة واسعة المدى للمحاليل والملوحة',
          descEn: 'Kelvin 4-wire decoupling between current excitation and voltage sense eliminates polarization up to 1,000 mS/cm.',
          descAr: 'فصل أقطاب التيار عن أقطاب الجهد يلغي أخطاء الاستقطاب ويكشف حتى 1,000 mS/cm في المحاليل المنظمة.',
          metric1: 'Up to 1,000 mS/cm',
          metric2: 'Zero Polarization Error',
          icon: Zap,
        },
        {
          titleEn: 'Multi-Frequency Lock-In DSP & Class AA Pt1000',
          titleAr: 'معالج طور رقمي متعدد الترددات وحساس Pt1000 ±0.1 °C',
          descEn: 'Auto-ranges 50 Hz–50 kHz sinusoidal AC while Class AA RTD enables raw uncompensated and pure-water compensation.',
          descAr: 'تردد متغير آلي لعزل المقاومة الأومية الصرفة مع دقة حرارة ±0.1 °C المُلزِمة دستورياً.',
          metric1: '50 Hz – 50 kHz AC',
          metric2: '± 0.1 °C Class AA',
          icon: Activity,
        },
      ]
    : isIseMeter
    ? [
        {
          titleEn: 'Single-Crystal LaF₃(Eu²⁺) & Ag₂S Solid-State Probes',
          titleAr: 'أقطاب البلورات الصلبة LaF₃(Eu²⁺) وأقراص Ag₂S',
          descEn: 'Ionic vacancy hopping achieves selective Nernstian response (-59.16 mV/decade) for F⁻, Cl⁻, Br⁻, and heavy metals down to 10⁻⁶ M.',
          descAr: 'توصيل شبكي انتقائي لأيون الفلوريد والهاليدات بمجال يمتد من 10⁻⁶ حتى 1 مولار وعمر تشغيلي طويل.',
          metric1: '10⁻⁶ to 1.0 M Linear',
          metric2: '0.02 ppm Fluoride LOD',
          icon: Sparkles,
        },
        {
          titleEn: 'Macrocyclic PVC Ionophore & ePTFE Gas Membranes',
          titleAr: 'أغشية الأيونوفور PVC وحساسات الغاز الكارهة للماء ePTFE',
          descEn: 'Valinomycin (10,000:1 K⁺/Na⁺) cartridges and 0.2 µm hydrophobic PTFE ammonia probes operate immune to turbidity or color.',
          descAr: 'أيونوفورات تاجية للبوتاسيوم والكالسيوم، ومسبار غاز الأمونيا معزول خلف غشاء ePTFE مقاوم للعكورة والألوان.',
          metric1: '10,000:1 K⁺/Na⁺',
          metric2: '0.2 µm Gas-Only ePTFE',
          icon: Layers,
        },
        {
          titleEn: 'Interference-Free Double-Junction Sleeve Reference',
          titleAr: 'مرجع ثنائي الوصلة قابل لتخصيص الجسر الملحي (KNO₃)',
          descEn: 'Refillable outer salt chamber (1 M KNO₃ or NH₄NO₃) prevents Cl⁻/K⁺ leakage from contaminating Cl⁻ or K⁺ assays.',
          descAr: 'حجرة خارجية قابلة للتعبئة بمحلول متوافق خالٍ من الأيون المقاس، مع كم تيفلون سهل التنظيف.',
          metric1: 'Custom Outer Bridge',
          metric2: '± 0.2 mV Repeatability',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Non-Heating TISAB Stirrer & Known-Addition / Gran Engine',
          titleAr: 'محرك تحريك بارد وخوارزميات الإضافة القياسية وغران',
          descEn: 'Maintains constant diffusion layer thickness without thermal drift while solving Known Addition & Gran Plot per EP 2.2.36.',
          descAr: 'تحريك ثابت خالٍ من الحرارة مع معالج مدمج للإضافة القياسية وتصحيح المصفوفة المعقدة.',
          metric1: '< 0.1 °C Motor Drift',
          metric2: 'Ph. Eur. 2.2.36 Ready',
          icon: Activity,
        },
      ]
    : isTocAnalyzer
    ? [
        {
          titleEn: 'Dual-Wavelength 185/254 nm Suprasil UV Quartz Reactor',
          titleAr: 'مفاعل كوارتز Suprasil ثنائي الطول الموجي (185/254 nm)',
          descEn: 'Generates hydroxyl (•OH) and sulfate (SO₄•⁻) radicals that achieve >99% oxidation even on refractory 1,4-Benzoquinone SST challenges.',
          descAr: 'يولّد جذور الهيدروكسيل والكبريتات لتحقيق أكسدة تامة تتجاوز 99% حتى للمركبات الحلقية المقاومة في اختبار SST.',
          metric1: '185 / 254 nm VUV+UV-C',
          metric2: '85–115% USP <643> SST',
          icon: Sparkles,
        },
        {
          titleEn: 'Hydrophobic PTFE Membrane & Differential Conductivity Block',
          titleAr: 'كتلة غشاء PTFE الانتقائي وخليتا التوصيلية التفاضلية',
          descEn: 'Passively blocks chlorides, nitrates, and persulfate salts while admitting neutral CO₂ gas down to 0.03 µg/L (ppb C).',
          descAr: 'تحجب الأملاح والأحماض كيميائياً وتقيس CO₂ المنتشر بدقة تنازلية تصل إلى 0.03 جزء بالمليار كربون.',
          metric1: '0.03 ppb C Detection',
          metric2: '> 99.99% Ion Rejection',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Septum-Piercing Low-TOC Vial Autosampler Carousel',
          titleAr: 'قرص سحب قوارير 40 مل محكم الإغلاق بـ PTFE Septum',
          descEn: 'Protects WFI and cleaning-validation samples against ambient ethanol vapors and CO₂ until pierced by a concentric 316L needle.',
          descAr: 'يحمي عينات مياه الحقن من امتصاص أبخرة المذيبات و CO₂ الجوي عبر إبرة ثقب مزدوجة من فولاذ 316L.',
          metric1: '< 10 ppb Certified Vials',
          metric2: '< 0.5% Carryover',
          icon: Layers,
        },
        {
          titleEn: 'Acid-Strip TIC Removal & 21 CFR Part 11 SST Engine',
          titleAr: 'فصل الكربون غير العضوي NPOC ومعالج 21 CFR Part 11',
          descEn: 'Supports both differential TC−IC and Acid-Sparge NPOC modes with automated Sucrose/Benzoquinone math and LIMS audit trails.',
          descAr: 'يدعم طريقتي الفرق التفاضلي والطرد الحمضي NPOC مع التوقيع الإلكتروني والتوثيق الدستوري الكامل.',
          metric1: 'NPOC & TC−IC Dual',
          metric2: '21 CFR Part 11 Trail',
          icon: Activity,
        },
      ]
    : isDissolvedOxygen
    ? [
        {
          titleEn: 'Pt-Porphyrin Optical LDO Lifetime Quenching Sensor',
          titleAr: 'مستشعر الوميض البصري (LDO) الخالي من استهلاك الأكسجين',
          descEn: 'Modulated 470 nm blue LED excites immobilized luminophore; O₂ shortens red 650 nm phase lifetime with zero sample flow needed.',
          descAr: 'يقيس إخماد زمن التألق الضوئي بالأكسجين دون استهلاك كيميائي ودون أي تحريك أو سرعة تدفق.',
          metric1: '0.00 cm/s Zero-Flow',
          metric2: '12–24 Month Cap Life',
          icon: Sparkles,
        },
        {
          titleEn: 'Self-Sealing Collar for 300 mL Glass BOD₅ Bottles',
          titleAr: 'إغلاق مخروطي ذاتي لقوارير BOD الزجاجية (300 مل)',
          descEn: 'Precision POM/PTFE cone collar seals directly into standard 24/40 BOD bottle necks for bubble-free DO₀ and Day-5 DO₅ logs.',
          descAr: 'يغلق عنق قارورة BOD القياسية بإحكام لمنع تسلل الهواء الجوي وحساب BOD₅ بدقة تامة.',
          metric1: '300 mL Wheaton BOD',
          metric2: '± 0.1 mg/L Accuracy',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Integrated MEMS Barometer & Salinity Compensation',
          titleAr: 'بارومتر MEMS مدمج ومحرك تعويض الملوحة والحرارة',
          descEn: 'Applies live atmospheric pressure (450–1,100 hPa) and Weiss solubility math for altitude, marine brines, and fermentation broths.',
          descAr: 'يصحح ذوبانية الأكسجين آلياً وفق الضغط الجوي والملوحة حتى 70 ppt والارتفاع الجغرافي.',
          metric1: '450–1,100 hPa MEMS',
          metric2: '0–70 ppt Salinity Comp',
          icon: Gauge,
        },
        {
          titleEn: 'Dual Standby Clark Polarographic Au/Ag Cell',
          titleAr: 'مسبار كلارك القطبي الثانوي (مهبط ذهب / غشاء PTFE)',
          descEn: 'Includes classical ISO 5814 gold-cathode / silver-anode PTFE membrane probe for high-temperature or solvent cross-checks.',
          descAr: 'يدعم القطب الأمبيرومتري التقليدي وفق ISO 5814 للتحقق المقارن ودرجات الحرارة العالية.',
          metric1: '25 µm PTFE Membrane',
          metric2: 'ISO 17289 & ISO 5814',
          icon: Activity,
        },
      ]
    : isWaterBath
    ? [
        {
          titleEn: 'DIN 12876 Adaptive PID Immersion Circulator (±0.02 °C)',
          titleAr: 'رأس التدوير الحراري PID بتجانس ±0.02 °C (DIN 12876)',
          descEn: '12 L/min forced-convection hydraulic impeller eliminates hot/cold pockets so all NIST pH buffers & KCl standards reach 25.00 °C uniformly.',
          descAr: 'مضخة تدوير هيدروليكية بقوة 12 لتر/دقيقة تمنع التدرج الحراري وتوحد حرارة جميع القوارير.',
          metric1: '± 0.02 °C Uniformity',
          metric2: '12 L/min Forced Flow',
          icon: Thermometer,
        },
        {
          titleEn: 'Hinged Sloped Polycarbonate Gable Condensation Roof',
          titleAr: 'غطاء هرمي مائل من البولي كربونات مانع للتقطير',
          descEn: 'Channels evaporated condensate down tank side walls rather than dripping into open calibration flasks, cutting water loss by >70%.',
          descAr: 'يوجه قطرات البخار المتكثف لجدران الحوض ويحمي بفرات المعايرة المفتوحة من التخفيف.',
          metric1: 'Zero-Drip Gable Roof',
          metric2: '> 70% Vapor Retention',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Seamless Deep-Drawn 316L Tank & Incoloy 825 Coil',
          titleAr: 'حوض 316L مسحوب بلا لحام وسخان إنكولوي 825',
          descEn: 'Coved R15 corners prevent biofilm growth while molybdenum-alloyed 316L steel resists trace KCl and buffer salts corrosion.',
          descAr: 'حوض مصقول بزوايا دائرية يمنع الأعشاب الحيوية ويقاوم التآكل الناتج عن انسكابات KCl.',
          metric1: '12 L Seamless 316L',
          metric2: '1,200 W Incoloy 825',
          icon: Layers,
        },
        {
          titleEn: 'Duplex Class AA Pt100 & Independent Dry-Boil Safety',
          titleAr: 'مسبار Pt100 المزدوج ونظام أمان Class III المستقل',
          descEn: 'Independent capillary over-temp limiter, magnetic low-water float, and dual Pt100 probes satisfy USP <645> Stage 2 metrology.',
          descAr: 'عوامة مستوى مغناطيسية وقاطع حراري مستقل وحساس بلاتيني مزدوج لضمان أقصى موثوقية.',
          metric1: 'DIN 12876 Class III',
          metric2: '0.01 °C Display Step',
          icon: Activity,
        },
      ]
    : isIchClimaticChamber
    ? [
        {
          titleEn: 'Electropolished AISI 316L Vapor-Tight Inner Liner',
          titleAr: 'بطانة داخلية من فولاذ AISI 316L مصقول كهربائياً',
          descEn: 'TIG-welded 316L basin with coved corners resists decades of continuous 40°C / 75% RH moisture and PVC blister acid off-gassing.',
          descAr: 'بطانة 316L ملحومة بالليزر تقاوم التكثف المستمر وأبخرة التغليف الدوائي دون صدأ نقطي.',
          metric1: 'AISI 316L Seamless',
          metric2: '80 mm PU Insulation',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Horizontal Laminar Airflow Plenum & Wire Shelving',
          titleAr: 'نظام تدوير الهواء الصفحي الأفقي والأرفف المثقبة',
          descEn: 'Rear stainless blower plenum drives balanced lateral airflow across every shelf, holding < ±0.5 °C and < ±2.0% RH spatial mapping.',
          descAr: 'يوزع الهواء الصفحي أفقياً على جميع الأرفف لتحقيق تجانس < ±0.5 °C و < ±2.0% RH.',
          metric1: '< ±0.5 °C Mapping',
          metric2: '< ±2.0% RH Uniformity',
          icon: Gauge,
        },
        {
          titleEn: 'Salt-Free DI Ultrasonic / Steam Humidification',
          titleAr: 'مولد بخار رطوبة خالٍ من الأملاح بماء منزوع الأيونات',
          descEn: 'Uses Type II DI water (< 5 µS/cm) to generate micro-mist without mineral scaling on transducers or white dust on primary cartons.',
          descAr: 'يعمل بماء منزوع الأيونات لمنع ترسب الكلس وتطاير الغبار المعدني على العينات.',
          metric1: '< 5 µS/cm DI Water',
          metric2: '± 1.5% RH PID Loop',
          icon: Layers,
        },
        {
          titleEn: 'Heated Inner Glass Door & 21 CFR Part 11 Trail',
          titleAr: 'باب زجاجي داخلي مسخّن وتوثيق 21 CFR Part 11',
          descEn: 'Permits rapid pull-point inspection without fogging or thermal excursion while logging tamper-proof audit trails and SMS alerts.',
          descAr: 'يتيح معاينة وسحب العينات دون كسر التوازن مع سجل إلكتروني متعقب وإنذار فوري.',
          metric1: 'Heated Anti-Fog Glass',
          metric2: '21 CFR Part 11 SCADA',
          icon: Activity,
        },
      ]
    : isPhotostabilityChamber
    ? [
        {
          titleEn: 'Dual Option 2 Spectral Banks (UV-A 320–400 nm + D65)',
          titleAr: 'مصدرا إضاءة متوافقان مع ICH Q1B Option 2',
          descEn: 'Independent near-UV fluorescent bank (peak 355–365 nm) and cool-white D65 tubes deliver strictly controlled ICH photostress.',
          descAr: 'مصابيح UV-A قياسية (320–400 nm) ومصابيح ضوء نهاري D65 بجرعات قابلة للبرمجة.',
          metric1: '≥ 200 W·h/m² UV-A',
          metric2: '≥ 1.2M lux·h Visible',
          icon: Sparkles,
        },
        {
          titleEn: 'NIST-Calibrated Radiometer & Cosine Luxmeter',
          titleAr: 'مستشعرا إشعاع ولوكسمتر مدمجان بإيقاف آلي',
          descEn: 'Continuous real-time integration stops illumination automatically once cumulative W·h/m² or lux·h reaches regulatory thresholds.',
          descAr: 'تكامل رقمي لحظي يوقف الإشعاع تلقائياً عند بلوغ الجرعة الدستورية المطلوبة.',
          metric1: 'Auto Dose Cutoff',
          metric2: '± 3% Cosine Sensor',
          icon: Gauge,
        },
        {
          titleEn: 'Quinine HCl 2% Actinometry & Dark Control Validation',
          titleAr: 'موقع قياسي لأكتينومتري الكينين وعينة التحكم المظلمة',
          descEn: 'Specular 316L shelf houses 1 cm quartz cells for ISO 10977 quinine ΔA400 ≥ 0.50 verification alongside foil dark controls.',
          descAr: 'تحقق كيميائي لجرعة UV عبر خلايا كينين الكوارتز وعينات التحكم المظلمة.',
          metric1: 'ΔA400 ≥ 0.50 Verified',
          metric2: 'Foil Dark Control',
          icon: Layers,
        },
        {
          titleEn: '25.0 °C Forced-Air Jacket & UV-400 Interlock Door',
          titleAr: 'عزل حراري 25.0 °C وقفل أمان للأشعة فوق البنفسجية',
          descEn: 'Active thermal jacket prevents sample overheating while amber UV-400 glass and dual magnetic door interlocks protect operators.',
          descAr: 'تبريد قسري يفصل الأثر الحراري عن الضوئي مع حجب فوري للأشعة عند فتح الباب.',
          metric1: '25.0 ± 1.0 °C Jacket',
          metric2: 'Dual UV Interlock',
          icon: ShieldCheck,
        },
      ]
    : isThermalCyclingChamber
    ? [
        {
          titleEn: 'Sub-Zero Low-GWP Compressor & Finned NiCr Heater',
          titleAr: 'دورة تبريد −20 °C وتسخين مقاوم سريع الاستجابة',
          descEn: 'Combines low-GWP refrigeration and shielded Incoloy/NiCr heater coils for repeatable ≥ 1.5 °C/min freeze-thaw cycling.',
          descAr: 'يجمع بين ضاغط التبريد العميق وملفات تسخين سريعة لتحقيق تدرج ±1.5 °C/min.',
          metric1: '−20 °C to +60 °C',
          metric2: '1.5 °C/min Ramp Rate',
          icon: Thermometer,
        },
        {
          titleEn: 'Triple-Lip Heated Silicone Cryogenic Door Seal',
          titleAr: 'حشوة باب سيليكونية ثلاثية الشفاه مسخنة ضد التجمد',
          descEn: 'Platinum-cured silicone gasket and frame anti-condensation heater prevent door frost-welding and vapor leakage at −20 °C.',
          descAr: 'حشوة مقاومة للصقيع تمنع التصاق الباب عند −20 °C وتحافظ على إحكام الإغلاق.',
          metric1: 'Triple-Lip Silicone',
          metric2: 'Heated Perimeter Frame',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Glycerol Product-Core Surrogate Pt100 & MKT Engine',
          titleAr: 'مسبار قلب المنتج Pt100 وحاسبة MKT وفق USP <1079>',
          descEn: 'Immersed surrogate probe tracks true internal product freeze-thaw plateau while logging Mean Kinetic Temperature automatically.',
          descAr: 'يقيس حرارة قلب العبوة الفعلي داخل الجليسرول ويحسب متوسط الحرارة الحركية آلياً.',
          metric1: 'Glycerol Core Pt100',
          metric2: 'Automated MKT Math',
          icon: Activity,
        },
        {
          titleEn: 'Heavy-Duty Epoxy-Coated 316L Cryo Trays & Battery Backup',
          titleAr: 'أرفف فولاذ 316L مطلية بالإيبوكسي وبطارية توثيق',
          descEn: 'Supports 45 kg per tray of freeze-sensitive vials and shipping cartons with continuous 72 h battery telemetry during outages.',
          descAr: 'تتحمل 45 كغ/رف مع بطارية احتياطية تواصل التسجيل لـ 72 ساعة أثناء انقطاع الكهرباء.',
          metric1: '45 kg/Tray Capacity',
          metric2: '72h Backup Logging',
          icon: Layers,
        },
      ]
    : isDumasAnalyzer
    ? [
        {
          titleEn: '1050 °C Pure-O₂ Flash Combustion Reactor',
          titleAr: 'مفاعل احتراق كوارتز بالأكسجين النقي 1050 °C',
          descEn: 'Tin capsule oxidation raises localized combustion heat above 1800 °C to cleave refractory heterocyclic nitrogen rings completely.',
          descAr: 'يولّد القصدير طاقة موضعية تتجاوز 1800 °C لضمان أكسدة حلقات النيتروجين المستعصية بالكامل خلال ثوانٍ.',
          metric1: '950–1050 °C Furnace',
          metric2: 'Acid-Free Oxidation',
          icon: Thermometer,
        },
        {
          titleEn: 'Heated Copper NOₓ-to-N₂ Reduction Train',
          titleAr: 'عمود الاختزال النحاسي الساخن لتحويل NOₓ إلى N₂',
          descEn: 'High-surface-area metallic copper turnings at 650 °C quantitatively strip excess oxygen and reduce all nitrogen oxides to N₂.',
          descAr: 'حبيبات النحاس النقية عند 650 °C تمتص فائض الأكسجين وتختزل أكاسيد النيتروجين تماماً إلى غاز N₂ النقي.',
          metric1: '650 °C Cu Bed',
          metric2: 'Zero Acid Waste',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Dual-Channel Wheatstone Bridge TCD',
          titleAr: 'كاشف الناقلية الحرارية (TCD) ثنائي القنوات',
          descEn: 'Self-referenced thermal conductivity detector isolates pure N₂ elution peaks down to 2 µg N with NIST EDTA traceability.',
          descAr: 'قياس فائق الاستقرار لفروق الناقلية الحرارية بغاز الهيليوم مع حساسية تصل إلى 0.002 ملغ نيتروجين.',
          metric1: '0.002–200 mg N',
          metric2: '< 0.5% EDTA RSD',
          icon: Activity,
        },
        {
          titleEn: '60/120-Position Pneumatic Capsule Carousel',
          titleAr: 'قرص التحميل الآلي لـ 60–120 كبسولة قصدير',
          descEn: 'Zero-air-ingress purge valve sweeps atmospheric N₂ before sample drop into the heated quartz crucible liner.',
          descAr: 'صمام كسح يمنع تسرب هواء الغرفة تماماً قبل إسقاط الكبسولة في بوتقة الرماد الكوارتزية.',
          metric1: 'Zero Air Blank',
          metric2: '3.5 min/Cycle',
          icon: Disc,
        },
      ]
    : isKjeldahlSystem
    ? [
        {
          titleEn: '20-Place Anodized Aluminum Block Digester',
          titleAr: 'بلوك الهضم الحراري بالألمنيوم المؤكسد لـ 20 أنبوباً',
          descEn: 'Precision PID-controlled radiant block maintains 420 ± 2 °C across all 20 Kjeldahl borosilicate digestion tubes.',
          descAr: 'توزيع حراري متجانس عند 420 °C لتحويل النيتروجين العضوي إلى كبريتات الأمونيوم بدون بقع باردة.',
          metric1: '20 Tubes × 250 mL',
          metric2: '50–450 °C PID Block',
          icon: Thermometer,
        },
        {
          titleEn: 'Closed-Hood Acid Fume Neutralizing Scrubber',
          titleAr: 'منظومة غسيل وتحييد أبخرة SO₃ داخل الساحبة الكيميائية',
          descEn: 'Borosilicate suction manifold pulls corrosive sulfuric acid mist into water condensation and 15% NaOH neutralizing baths.',
          descAr: 'سحب متكامل لأبخرة الكبريتيك عبر مكثف وحوض NaOH قلوية ومرشح كربون لحماية الساحبة الكيميائية والمشغل.',
          metric1: 'Zero SO₃ Escape',
          metric2: '3-Stage Neutralizer',
          icon: Wind,
        },
        {
          titleEn: 'Variable-Output Automated Steam Distillation',
          titleAr: 'التقطير بالبخار المبرمج (10–100%) لتحرير NH₃',
          descEn: 'Automated PTFE pumps dose dilution water and 40% NaOH before sweeping released ammonia through a high-efficiency coil condenser.',
          descAr: 'حقن آلي للماء وNaOH وطرد غاز الأمونيا بالبخار نحو محلول حمض البوريك باسترداد يفوق 99.5%.',
          metric1: '≥ 99.5% Recovery',
          metric2: '3–4 min Distillation',
          icon: Droplets,
        },
        {
          titleEn: 'Tube-Presence & Splash-Guard Optical Interlocks',
          titleAr: 'حساسات وجود الأنبوب وإغلاق باب الأمان البصري',
          descEn: 'Prevents alkaline reagent or live steam dosing unless the digestion tube is locked and the polycarbonate shield is latched.',
          descAr: 'تمنع بدء ضخ NaOH أو البخار ما لم يُثبت الأنبوب وتُغلق الواجهة الشفافة المضادة للتناثر بالكامل.',
          metric1: 'USP <461> Safe',
          metric2: 'Dual Interlock',
          icon: ShieldCheck,
        },
      ]
    : isMuffleFurnace
    ? [
        {
          titleEn: 'Low-Mass Alumina Ceramic Fiber Insulation',
          titleAr: 'حجرة ألياف سيراميك الألومينا منخفضة الكتلة الحرارية',
          descEn: 'Rapidly ramps to 600–1200 °C while keeping double-wall air-cooled stainless steel exterior panels safe to touch.',
          descAr: 'تصل إلى 1200 °C بسرعة مع عزل هوائي مزدوج الجدار يحافظ على برودة الهيكل الخارجي وكفاءة الطاقة.',
          metric1: 'Up to 1200 °C Max',
          metric2: '±5 °C Uniformity',
          icon: Thermometer,
        },
        {
          titleEn: 'Ceramic-Sheathed Contamination-Free Kanthal Coils',
          titleAr: 'ملفات تسخين Kanthal محمية داخل ألواح سيراميك',
          descEn: 'Prevents oxide scale flaking into open platinum or porcelain crucibles during sensitive USP <281> sulfated ash runs.',
          descAr: 'تحمي البوتقات المفتوحة من سقوط أي قشور معدنية أثناء وزن بقايا الحرق عند حد 0.5 ملغ.',
          metric1: 'Δm ≤ 0.5 mg Purity',
          metric2: '4-Sided Heating',
          icon: ShieldCheck,
        },
        {
          titleEn: '16-Segment Programmable Ramp/Dwell PID',
          titleAr: 'متحكم PID ثنائي الشاشات بـ 16 مرحلة تدرج حراري',
          descEn: 'Executes controlled slow-charring ramps before stabilizing at 600 ± 50 °C per USP <281> / EP 2.4.14 without spattering.',
          descAr: 'ينفذ تدرجات تسخين بطيئة تمنع فوران العينة ثم يثبت بدقة عند 600 ± 50 °C مع حماية OTP مستقلة.',
          metric1: '600 ± 50 °C USP <281>',
          metric2: '16 Ramp/Soak Steps',
          icon: Activity,
        },
        {
          titleEn: 'Door Interlock Micro-Switch & Rear Fume Chimney',
          titleAr: 'قاطع أمان الباب التلقائي ومدخنة طرد الأبخرة',
          descEn: 'De-energizes heating coils instantly when hinged door opens while venting trace acid vapors directly to lab exhaust.',
          descAr: 'يفصل التيار عن السخانات فور فتح الباب مع تصريف الأبخرة المتبقية من المدخنة الخلفية للساحبة.',
          metric1: 'Zero Shock Hazard',
          metric2: 'Exhaust Flue',
          icon: Lock,
        },
      ]
    : isMicrowaveDigester
    ? [
        {
          titleEn: '1800 W Dual-Magnetron Homogeneous Cavity',
          titleAr: 'تجويف ميكروويف مصفح بقدرة 1800 W ثنائي الماغنترون',
          descEn: 'Couples 2.45 GHz field directly into polar HNO₃/HCl/H₂O₂ acids inside PTFE-coated 316L armored steel housing.',
          descAr: 'يوزع مجال 2.45 GHz بتجانس عالٍ داخل حجرة 316L محمية بطلاء PTFE لتسخين فوري لجميع الأوعية.',
          metric1: '1800 W Dual Magnetron',
          metric2: '2.45 GHz Cavity',
          icon: Zap,
        },
        {
          titleEn: 'Self-Sealing TFM-PTFE & PEEK Pressure Vessels',
          titleAr: 'أوعية TFM-PTFE مع أغلفة PEEK ذاتية التنفيس عند 60 bar',
          descEn: 'Closed-vessel architecture retains volatile Hg, As, and Se cleanly up to 260 °C for USP <233> & ICH Q3D trace metals.',
          descAr: 'تمنع تطاير الزئبق والزرنيخ تماماً تحت حرارة 260 °C وضغط 60 bar مع أمان تنفيس ذاتي عند فرط الضغط.',
          metric1: '260 °C / 60 bar Rated',
          metric2: '>95% Volatile Rec.',
          icon: Layers,
        },
        {
          titleEn: 'Dual Contactless IR + Fiber-Optic Core Feedback',
          titleAr: 'مراقبة مزدوجة عبر حساس IR ليزري ومسبار ألياف ضوئية',
          descEn: 'Tracks internal temperature and exothermic dP/dt spikes of every rotor position in real time to throttle magnetron power.',
          descAr: 'تراقب حرارة كل وعاء بالليزر وقلب العينة بالألياف الضوئية لخفض القدرة تلقائياً عند التفاعلات الطاردة للحرارة.',
          metric1: 'All-Vessel IR Scan',
          metric2: 'Fiber-Optic Ref.',
          icon: Radio,
        },
        {
          titleEn: 'Armored Slam-Proof Door & Acid Exhaust Scrubber',
          titleAr: 'باب فولاذي مصفح مقاوم للانفجار ومروحة طرد أحماض',
          descEn: 'Spring-loaded pressure relief door and high-flow exhaust rapidly cool vessels down to < 50 °C inside < 15 minutes.',
          descAr: 'حماية ميكانيكية ثلاثية للباب مع شفط وتبريد سريع يخفض حرارة الدوار إلى < 50 °C بأمان تام.',
          metric1: 'Zero Acid Leak',
          metric2: 'Fast Air Cooling',
          icon: ShieldCheck,
        },
      ]
    : isPharmaRefrigerator
    ? [
        {
          titleEn: 'EC Forced-Air Laminar Uniformity (2–8 °C)',
          titleAr: 'تبريد هوائي قسري متجانس بتذبذب ±1.0 °C',
          descEn: 'Whisper-quiet EC blower distributes cold air evenly across every epoxy shelf while eliminating evaporator frost.',
          descAr: 'مروحة EC عالية الكفاءة توزع الهواء البارد بالتساوي على كل الأرفف وتمنع تجمد العينات الحيوية.',
          metric1: '2.0 – 8.0 °C Range',
          metric2: 'Zero Freeze Risk',
          icon: Thermometer,
        },
        {
          titleEn: 'Glycerol-Buffered Class A Pt100 Core Probe',
          titleAr: 'مسبار Pt100 مغمور في غليسرول لمحاكاة قلب العينة',
          descEn: 'Filters transient door-opening spikes so alarms reflect actual liquid sample thermal mass rather than brief air gusts.',
          descAr: 'يقيس حرارة السوائل الفعلية ولا يعطي إنذارات كاذبة عند فتح الباب السريع لإدخال العينات.',
          metric1: 'Class A Pt100',
          metric2: '50% Glycerol Vial',
          icon: Radio,
        },
        {
          titleEn: 'Automated USP <1079> MKT & 72h Backup Audit',
          titleAr: 'حساب الحرارة الحركية الوسطية MKT مع بطارية 72 ساعة',
          descEn: 'Tamper-proof 21 CFR Part 11 chart/USB logger computes Arrhenius Mean Kinetic Temperature and alarms during power outages.',
          descAr: 'توثيق 21 CFR Part 11 مستمر يحسب MKT وينبّه فورياً عبر الهاتف أو الجرس عند أي خلل.',
          metric1: '72 h Battery Guard',
          metric2: '21 CFR Part 11',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Triple-Glazed Heated Anti-Condensation Glass Door',
          titleAr: 'باب زجاجي مزدوج العزل ومزود بسخان ضد التكثف',
          descEn: 'Allows rapid visual barcode & quarantine shelf inspection without opening the door and disturbing 5 °C equilibrium.',
          descAr: 'يتيح معاينة العينات المبردة من الخارج دون فتح الباب مع قفل ميكانيكي ومغناطيسي آمن.',
          metric1: 'Heated Glass Pane',
          metric2: 'Keyed Lock + Alarm',
          icon: Lock,
        },
      ]
    : isIrThermometer
    ? [
        {
          titleEn: 'High-Resolution 50:1 Dual-Laser Spot Framing',
          titleAr: 'توجيه ليزري مزدوج بنسبة بصرية 50:1 لتحديد البقعة بدقة',
          descEn: 'Twin coaxial Class II lasers pinpoint the exact measurement circle across cold-chain boxes without contact.',
          descAr: 'شعاعان ليزريان يحددان قطر منطقة القياس بدقة عالية عن بعد لحماية سلامة الختم الدوائي.',
          metric1: '50:1 D:S Optics',
          metric2: 'Class II Dual Laser',
          icon: Radio,
        },
        {
          titleEn: 'Adjustable Surface Emissivity (ε = 0.10–1.00)',
          titleAr: 'معايرة معامل الانبعاثية للكرتون والزجاج والمعادن',
          descEn: 'Compensates radiant flux losses across matte labels (ε = 0.95), glass vials, and polymer cold-pack pouches.',
          descAr: 'يصحح قراءة الأشعة تحت الحمراء (8–14 µm) حسب نوع التغليف لضمان دقة ±0.5 °C عند الاستلام.',
          metric1: 'ε 0.10 – 1.00',
          metric2: '±0.5 °C Cold Accuracy',
          icon: Gauge,
        },
        {
          titleEn: 'Integrated Type-K Contact Reference Input',
          titleAr: 'منفذ مزدوجة حرارية Type-K للتحقق التلامسي السريع',
          descEn: 'Allows side-by-side contact verification to validate unknown packaging emissivity during incoming QC audits.',
          descAr: 'يتيح مطابقة درجة الحرارة التلامسية مع القراءة الليزرية لضبط الانبعاثية المرجعية بدقة.',
          metric1: 'Type-K Port Ready',
          metric2: 'Instant ΔT Check',
          icon: Thermometer,
        },
        {
          titleEn: 'USP <1079> Non-Destructive Receiving Gate Lock',
          titleAr: 'إنذار عتبات فوري لفحص شحنات سلسلة التبريد عند البوابة',
          descEn: 'Visual backlit red/green excursion alarm screens inbound biological shipments in < 0.5 seconds before quarantine login.',
          descAr: 'تنبيه ضوئي وصوتي تلقائي عند تجاوز الطرد لحدود 2–8 °C خلال أقل من نصف ثانية.',
          metric1: '< 500 ms Response',
          metric2: 'Hi/Lo Audio Alarm',
          icon: ShieldCheck,
        },
      ]
    : isVacuumDesiccator
    ? [
        {
          titleEn: 'Heavy-Wall 3.3 Borosilicate Implosion-Safe Dome',
          titleAr: 'وعاء بوروسيليكات 3.3 مقوى مقاوم للتفريغ حتى ≤ 10 mbar',
          descEn: 'Thick-walled transparent chamber withstands deep vacuum sealing while permitting instant desiccant color inspection.',
          descAr: 'زجاج سميك الجدران يتحمل التفريغ العميق مع إتاحة المراقبة البصرية لمؤشر السليكا جيل دون فتح الغطاء.',
          metric1: '≤ 10 mbar Vacuum',
          metric2: '3.3 Borosilicate',
          icon: Layers,
        },
        {
          titleEn: 'Precision 3-Way PTFE Stopcock & Vacuum Gauge',
          titleAr: 'صمام PTFE ثلاثي الإبر مع عداد تفريغ مدمج',
          descEn: 'Fine needle-bleed channel re-admits air slowly so lyophilized USP reference powders never blow inside the jar.',
          descAr: 'تدرج بطيء لتنفيس الهواء يمنع تطاير مساحيق المعايير الأولية أو الرماد الخفيف داخل البوتقات.',
          metric1: 'Needle-Bleed Vent',
          metric2: 'Grease-Free PTFE Valve',
          icon: Gauge,
        },
        {
          titleEn: 'Zero-Humidity Indicator Bed (< 2% RH)',
          titleAr: 'طبقة سليكا جيل ذاتية المؤشر تحفظ جفاف الحجرة < 2% RH',
          descEn: 'Cobalt-free orange-to-green or cobalt silica indicator absorbs residual water vapor and alerts before saturation.',
          descAr: 'تمتص بخار الماء المتبقي فورياً وتحافظ على جفاف المعايير الاسترطابية طوال فترة الحفظ.',
          metric1: '< 2% RH Headspace',
          metric2: '120 °C Regenerable',
          icon: Droplets,
        },
        {
          titleEn: 'Constant-Mass Crucible & Standard Equilibration',
          titleAr: 'منصة خزفية مثقبة لتبريد البوتقات وحفظ المعايير المرجعية',
          descEn: 'Cools ignited 600 °C crucibles to balance-room temperature without atmospheric moisture gain per USP <281>/<731>.',
          descAr: 'يحقق التوازن الحراري قبل الوزن الدقيق لمنع انحراف الكتلة بالرطوبة الجوية وفق USP <281>.',
          metric1: 'Δm ≤ 0.5 mg Std',
          metric2: 'Porcelain Support Deck',
          icon: ShieldCheck,
        },
      ]
    : isAntistaticIonizer
    ? [
        {
          titleEn: 'Balanced Bipolar HF-AC Corona Ionization',
          titleAr: 'تأيين ثنائي القطب عالي التردد متوازن (< ±10 V)',
          descEn: 'High-purity tungsten needles emit perfectly matched positive and negative ion streams to eliminate Coulombic pan forces.',
          descAr: 'يولّد أيونات موجبة وسالبة متساوية العدد تعادل الشحنة السطحية تماماً دون شحن عكسي.',
          metric1: '< ±10 V Ion Balance',
          metric2: 'Tungsten Emitters',
          icon: Zap,
        },
        {
          titleEn: 'Sub-1.5 Second Static Decay Performance',
          titleAr: 'تفريغ ±5000 V في أقل من 1.5 ثانية قبل الوزن',
          descEn: 'Discharges glass tare vials, plastic weigh boats, and hydrophobic PTFE air filters right before micro-balance placement.',
          descAr: 'يحيد شحنات الزجاج والبلاستيك والمرشحات فوراً فيوقف قفز الأرقام العشوائي على الشاشة.',
          metric1: '≤ 1.5 s Decay Time',
          metric2: '±5000V → ±50V',
          icon: Activity,
        },
        {
          titleEn: 'Turbulence-Free Draft-Safe Operating Zone',
          titleAr: 'انسياب أيوني هادئ بدون مروحة يحمي موازين 0.001 mg',
          descEn: 'Silent corona convection avoids air currents that would destabilize 0.1 mg analytical or 1 µg ultra-micro pans.',
          descAr: 'تصميم خالٍ من الدفع الهوائي العنيف يضمن بقاء قراءة الميزان الميكروي ثابتة أثناء التأيين.',
          metric1: 'Zero-Draft Safe',
          metric2: '0.1 µg Compatible',
          icon: Wind,
        },
        {
          titleEn: 'Hands-Free IR Proximity Trigger & Tip Guard',
          titleAr: 'تشغيل بدون لمس بمستشعر الأشعة تحت الحمراء IR',
          descEn: 'Detects forceps or vial passage automatically, cutting maintenance wear and safeguarding emitter needles.',
          descAr: 'يعمل تلقائياً بمجرد تمرير العينة أمام الجبهة مع مؤشر خلل وإعادة تنظيف سهلة للإبر.',
          metric1: 'IR Touchless Sensor',
          metric2: 'USP <1251> Ready',
          icon: ShieldCheck,
        },
      ]
    : isThermoHygrometer
    ? [
        {
          titleEn: 'NIST-Traceable 3-Channel T / RH / Barometer Array',
          titleAr: 'مستشعر ثلاثي القنوات (حرارة / رطوبة / ضغط جوي) معاير لـ NIST',
          descEn: 'Combines Class A Pt100, linear polymer RH sensor, and precision MEMS barometer with annual ISO 17025 traceability.',
          descAr: 'يجمع مجس Pt100 (±0.1 °C) وحساس رطوبة (±1.5% RH) وبارومتر رقمي (±0.5 hPa) في جهاز واحد.',
          metric1: '±0.1 °C / ±1.5% RH',
          metric2: '500–1100 hPa',
          icon: Gauge,
        },
        {
          titleEn: 'Real-Time CIPM Air Density ρ_a Buoyancy Engine',
          titleAr: 'حساب لحظي لكثافة الهواء ρ_a لتصحيح الطفو الوزني',
          descEn: 'Computes air density (~1.20 mg/cm³) and dew point for OIML R111 calibration weight verification and low-density fluids.',
          descAr: 'يوفّر كثافة الهواء الدقيقة لتطبيق معادلة الطفو الهوائي على الأوزان المرجعية OIML E1/E2.',
          metric1: 'CIPM-2007 ρ_air',
          metric2: 'OIML R111 Buoyancy',
          icon: Scale,
        },
        {
          titleEn: 'Balance-Room Static & Excursion Guard (45–55% RH)',
          titleAr: 'إنذار مبكر لانحراف الرطوبة (45–55% RH) والحرارة (20 ± 2 °C)',
          descEn: 'Prevents static buildup below 35% RH and moisture sorption above 65% RH across sensitive micro-balance benches.',
          descAr: 'ينبّه تلقائياً إذا جفّ هواء الغرفة (خطر كهرباء ساكنة) أو ارتفعت الرطوبة عن الحدود القياسية.',
          metric1: '45–55% RH Target',
          metric2: '20 ± 2 °C Band',
          icon: Thermometer,
        },
        {
          titleEn: '50,000-Record Circular Buffer & 21 CFR Audit Export',
          titleAr: 'ذاكرة 50,000 قراءة موثقة للتدقيق والموازين',
          descEn: 'Timestamps ambient logs automatically onto GLP daily balance check certificates with audible Hi/Lo thresholds.',
          descAr: 'يرفق قراءات الجو لحظياً مع تقارير معايرة الميزان اليومية وفق متطلبات USP <1251>.',
          metric1: '50k Memory Logs',
          metric2: 'ISO 17025 Trail',
          icon: FileText,
        },
      ]
    : isGasGenerator
    ? [
        {
          titleEn: 'Proton Exchange Membrane (PEM) H₂ Electrolysis',
          titleAr: 'خلية PEM لإنتاج هيدروجين بنقاوة 99.9999% بدون قلويات',
          descEn: 'Generates ultra-dry H₂ (−65 °C dew point) from pure DI water with auto desiccator cartridge and zero caustic KOH.',
          descAr: 'تفصل الماء النقي كهربائياً لإنتاج H₂ جاف لتشغيل كاشف FID دون أخطار صيانة المحاليل الكاوية.',
          metric1: '> 99.9999% H₂',
          metric2: '−65 °C Dew Point',
          icon: Zap,
        },
        {
          titleEn: 'Dual-Bed PSA Carbon Molecular Sieve N₂ Stack',
          titleAr: 'برجا امتصاص متأرجح الضغط PSA لإنتاج نيتروجين 99.999%',
          descEn: 'Pressure-swing CMS columns strip oxygen continuously to supply steady UHP nitrogen for GC make-up and LC-MS desolvation.',
          descAr: 'يفصلان الأكسجين باستمرار لتزويد GC وLC-MS بنيتروجين خالٍ من الشوائب 24 ساعة يومياً.',
          metric1: '> 99.999% N₂',
          metric2: '< 5 ppm O₂ Residual',
          icon: Wind,
        },
        {
          titleEn: '400 °C Pd/Pt Catalytic Zero-Air Hydrocarbon Scrubber',
          titleAr: 'مفاعل بلاديوم حفزي عند 400 °C لإنتاج هواء صفري < 0.05 ppm',
          descEn: 'Combusts ambient methane and VOC traces completely so GC-FID flame baselines stay flat for sub-ppm USP <467> runs.',
          descAr: 'يؤكسد أي أثر للهيدروكربونات لتأمين خط أساس مستقر وخالٍ من التشويش لكشف المذيبات المتبقية.',
          metric1: '< 0.05 ppm THC',
          metric2: '400 °C Pd Reactor',
          icon: Flame,
        },
        {
          titleEn: 'Ultra-Low Gas Hold-Up (< 50 mL) & Auto Leak Lock',
          titleAr: 'أمان تام بحجم تخزين < 50 mL وقطع فوري عند التسريب',
          descEn: 'Replaces 200-bar gas cylinders while monitoring line pressure decay and DI water resistivity (< 1.0 µS/cm) every second.',
          descAr: 'يلغي مخاطر أسطوانات الضغط العالي ويفصل التوليد فوراً إذا اكتشف انخفاضاً في الضغط أو جودة الماء.',
          metric1: '< 50 mL H₂ Stored',
          metric2: 'NFPA 45 Fail-Safe',
          icon: ShieldCheck,
        },
      ]
    : isWaterActivityMeter
    ? [
        {
          titleEn: 'Chilled-Mirror Dew-Point Primary Physics (USP <1112>)',
          titleAr: 'قياس نقطة الندى بالمرآة المبردة كمعيار أولي مباشر',
          descEn: 'Condenses trace sample headspace vapor on a Peltier mirror to read thermodynamic equilibrium water activity without drift.',
          descAr: 'يكثّف بخار الماء المتزن على مرآة دقيقة لقياس النشاط المائي الحقيقي بدون حاجة لمعايرة متكررة.',
          metric1: '±0.003 aw Accuracy',
          metric2: 'Primary Sensor',
          icon: Droplets,
        },
        {
          titleEn: 'Peltier Isothermal Sample Block (25.0 ± 0.1 °C)',
          titleAr: 'ضبط حراري صلب للغرفة عند 25.0 ± 0.1 °C',
          descEn: 'Eliminates ambient temperature bias between warm powders and hygroscopic capsules in < 5 minutes.',
          descAr: 'يثبت حرارة العينة بسرعة لمنع تغيرات ضغط البخار المشبع وضمان نتائج متطابقة.',
          metric1: '< 5 min Test Time',
          metric2: '25.0 °C Locked',
          icon: Thermometer,
        },
        {
          titleEn: 'Microbial & Hydrolysis Shelf-Life Guard (< 0.60 aw)',
          titleAr: 'التحكم بنمو الأحياء المجهرية وتحلل المواد الفعالة',
          descEn: 'Identifies critical microbial stability thresholds and softgel shell brittleness or moisture migration early.',
          descAr: 'يرصد الرطوبة الحرة النشطة بدلاً من الكتلة الكلية للتنبؤ بثبات الكبسولات والأغذية.',
          metric1: '< 0.60 aw Inhibits',
          metric2: 'ISO 18787 / AOAC',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Optical Volatile & Salt Check (Sodium Chloride Standards)',
          titleAr: 'تحقق يومي بمعايير الأملاح المشبعة القياسية',
          descEn: 'Rapid 1-point verification using traceable K₂SO₄, NaCl, and LiCl unsaturated salt ampoules.',
          descAr: 'تأكيد سريع لدقة المرآة المبردة عبر محاليل ملحية قياسية معتمدة قبل فحص التشغيلات.',
          metric1: '0.030 – 1.000 aw',
          metric2: '21 CFR Part 11',
          icon: CheckCircle2,
        },
      ]
    : isCapillaryViscometer
    ? [
        {
          titleEn: 'Dual- Meniscus NIR Optical Timing (±0.01 s)',
          titleAr: 'قياس زمن الجريان بالأشعة تحت الحمراء القريبة (±0.01 ث)',
          descEn: 'Detects clear and opaque fluid interfaces inside calibrated Ubbelohde glass capillaries eliminating human stopwatch error.',
          descAr: 'يتتبع عبور السوائل الشفافة والداكنة بين علامتي المعايرة بدقة 0.01 ثانية دون خطأ بشري.',
          metric1: '±0.01 s Timing',
          metric2: 'Opaque / Clear Oils',
          icon: Radio,
        },
        {
          titleEn: 'High-Stability Circular Bath (15–150 °C ± 0.01 °C)',
          titleAr: 'حمام حراري مستقر بدقة ±0.01 °C من 15 إلى 150 °C',
          descEn: 'Meets ASTM D445 and USP <911> ultra-tight thermal uniformity required for exponential oil/polymer viscosity.',
          descAr: 'يوفر تجانساً حرارياً فائقاً يمنع الانحراف الأسي للزوجة الحركية في الزيوت والبوليمرات.',
          metric1: '±0.01 °C Stability',
          metric2: 'ASTM D445 Compliant',
          icon: Thermometer,
        },
        {
          titleEn: 'Automated Ubbelohde Solvent Rinse & Heated Dry',
          titleAr: 'تنظيف مزدوج بالمذيبات وتجفيف بالهواء الساخن تلقائياً',
          descEn: 'Flushes capillary bores between viscous pharmaceutical poloxamers or crude lubricants and verifies clean air baseline.',
          descAr: 'يغسل الأنبوب الشعري بمذيبين متتاليين ويجففه آلياً بين العينات دون فك الزجاجيات.',
          metric1: 'Dual-Solvent Wash',
          metric2: 'Zero Carryover',
          icon: Droplets,
        },
        {
          titleEn: 'Intrinsic Viscosity [η] & Viscosity Index (VI) Engine',
          titleAr: 'حساب اللزوجة الجوهرية للبوليمرات ومعامل اللزوجة VI',
          descEn: 'Computes kinematic (mm²/s / cSt), relative viscosity, molecular-weight intrinsic [η], and 40/100 °C VI automatically.',
          descAr: 'يستخرج اللزوجة الحركية والنوعية ومعامل اللزوجة للزيوت عند 40 و 100 °C آلياً.',
          metric1: 'USP <911> / ISO 3104',
          metric2: '0.3 – 30,000 cSt',
          icon: Gauge,
        },
      ]
    : isOsmometer
    ? [
        {
          titleEn: 'Thermoelectric Peltier Supercooling & Controlled Freeze',
          titleAr: 'التبريد الفائق ببيلتيير والتحفيز الميكانيكي للتبلور',
          descEn: 'Supercools 20–50 µL parenteral aliquots cleanly below freezing before ultrasonic/wire crystallization impulse.',
          descAr: 'يبرد العينة دون نقطة التجمد ثم يطلق نبضة تبلور متحكم بها لقياس ثبات الهضبة الحرارية.',
          metric1: '20–50 µL Sample',
          metric2: '60 s Readout',
          icon: Thermometer,
        },
        {
          titleEn: 'High-Resolution NTC Thermistor (0.001 °C Precision)',
          titleAr: 'مجس حرارة دقيق يتحسس هبوط نقطة التجمد (0.001858 °C/mOsm)',
          descEn: 'Detects micro-kelvin latent-heat plateau shifts directly proportional to total dissolved solute particles (mOsm/kg).',
          descAr: 'يرصد تغيرات الحرارة التجميعية بدقة لقراءة التركيز الأسموزي الكلي دون تأثر باللزوجة.',
          metric1: '0–3000 mOsm/kg',
          metric2: '±2 mOsm Accuracy',
          icon: Activity,
        },
        {
          titleEn: 'Parenteral & Ophthalmic Isotonicity Verification (<785>)',
          titleAr: 'التحقق من تساوي التوتر للحقن والقطرات العينية (280–310 mOsm)',
          descEn: 'Ensures intravenous infusions, eye drops, and dialysis concentrates prevent painful erythrocyte hemolysis.',
          descAr: 'يضمن مطابقة المحاليل الوريدية وقطرات العيون للضغط الأسموزي الفيزيولوجي للدم.',
          metric1: 'USP <785> / EP 2.2.35',
          metric2: 'IV & Eye Drops',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Multi-Point NIST NaCl Traceable Auto-Calibration',
          titleAr: 'معايرة متعددة النقاط بمحاليل كلوريد الصوديوم المرجعية',
          descEn: 'Automated 100, 300, and 900 mOsm/kg H₂O reference verification with electronic 21 CFR Part 11 audit trails.',
          descAr: 'تأكيد خطية القراءة عند 100 و 300 و 900 mOsm/kg مع حفظ كامل لسجلات المعايرة.',
          metric1: 'CLSI C34 / USP',
          metric2: 'Auto Calibration',
          icon: CheckCircle2,
        },
      ]
    : isPowderFlowTester
    ? [
        {
          titleEn: 'Laser-Measured Angle of Repose & Funnel Discharge (USP <1174>)',
          titleAr: 'قياس زاوية الراحة ومعدل التدفق عبر الأقماع بالليزر',
          descEn: 'Measures drained cone angle α optically along with automated electronic load-cell mass flow rate (g/s).',
          descAr: 'يقيس زاوية مخروط المسحوق ومعدل سقوط الكتلة بالثانية لتقييم سلوك التعبئة على المكابس.',
          metric1: 'α Angle + g/s Flow',
          metric2: 'Load Cell Mass',
          icon: Gauge,
        },
        {
          titleEn: 'Interchangeable Stainless Orifice Disks (4 – 25 mm)',
          titleAr: 'أقراص فتحات ستانلس ستيل معايرة (4 إلى 25 مم)',
          descEn: 'Evaluates cohesive granulation arching and rat-holing tendencies across increasing precision aperture diameters.',
          descAr: 'يحدد أصغر فتحة تسمح بانسياب المسحوق دون انغلاق أو تقنطر على خطوط الكبس.',
          metric1: '4–25 mm Apertures',
          metric2: 'No Hopper Arching',
          icon: Layers,
        },
        {
          titleEn: 'Direct Rotary Press Segregation & Dose Weight Predictor',
          titleAr: 'التنبؤ المبكر بثبات أوزان المضغوطات على مكابس السرعة العالية',
          descEn: 'Classifies powders from Free-Flowing (α < 30°) to Very Poor prior to committing industrial compression runs.',
          descAr: 'يصنف درجات الانسياب قبل الإنتاج الضخم لمنع تفاوت وزن الأقراص وعيوب الكبس.',
          metric1: 'USP <1174> / EP',
          metric2: 'Rotary Press QC',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Grounded Anti-Static 316L Stainless Collection Cone',
          titleAr: 'حوض تجميع مؤرّض ضد الشحنات الاستاتيكية',
          descEn: 'Prevents triboelectric fine-powder clinging to hopper walls during dry pharmaceutical blend testing.',
          descAr: 'يمنع التصاق المساحيق الناعمة بجدار القمع بسبب الاحتكاك والكهرباء الساكنة.',
          metric1: 'ESD-Safe 316L',
          metric2: 'Zero Wall Cling',
          icon: Zap,
        },
      ]
    : isHeliumPycnometer
    ? [
        {
          titleEn: '99.999% Helium Boyle-Law Skeletal True Density (USP <699>)',
          titleAr: 'قياس الكثافة الحقيقية بإزاحة الهيليوم وفق قانون بويل',
          descEn: 'Small 0.2 nm helium atoms penetrate sub-nanometer open pores to determine exact skeletal solid volume within ±0.02%.',
          descAr: 'يتغلغل الهيليوم بأدق المسامات المفتوحة لقياس الحجم الصلب الفعلي دون أي إتلاف للمسحوق.',
          metric1: '±0.02% Precision',
          metric2: 'Non-Destructive Gas',
          icon: Atom,
        },
        {
          titleEn: 'Multi-Volume Swappable Sample Cells (1 / 3.5 / 10 / 100 cm³)',
          titleAr: 'حجرات قياس متعددة الأحجام للعينات الدقيقة والكتل الكبيرة',
          descEn: 'Matches reference expansion chamber volume cleanly to powder fill factor, optimizing signal-to-noise ratio.',
          descAr: 'تسمح بقياس كميات صغيرة من المادة الفعالة أو حبيبات الحفازات والبوليمرات بأعلى دقة.',
          metric1: '1 – 100 cm³ Cells',
          metric2: 'Optimum Fill Factor',
          icon: Layers,
        },
        {
          titleEn: 'Integrated 20.0 °C Peltier Chamber & Purge Cycling',
          titleAr: 'ثبات حراري عند 20 °C ودورات تطهير متتابعة بالهيليوم',
          descEn: 'Automatically purges adsorbed moisture and air gases over 5–10 cycles until consecutive ΔV equilibrium ≤ 0.005%.',
          descAr: 'يطرد الرطوبة والغازات الممتزة ويكرر التوازن الضغطي حتى تطابق خمس قراءات متتالية.',
          metric1: 'Auto Equilibrium',
          metric2: 'Moisture Purge',
          icon: Thermometer,
        },
        {
          titleEn: 'Tablet Porosity, True API Density & Battery Cathode QC',
          titleAr: 'حساب مسامية الأقراص ونقاوة البطاريات واللدائن والأسمنت',
          descEn: 'Combines with bulk envelope density to calculate total tablet porosity % guiding disintegration and hardness design.',
          descAr: 'يحدد نسبة المسامية الداخلية للأقراص الدوائية وكثافة الكاثودات والحفازات البتروكيماوية.',
          metric1: 'USP <699> / ASTM B923',
          metric2: 'Porosity % Engine',
          icon: ShieldCheck,
        },
      ]
    : isSubvisibleParticleCounter
    ? [
        {
          titleEn: 'Laser Light Obscuration Optical Sensor (USP <788> / EP 2.9.19)',
          titleAr: 'كاشف حجب الضوء الليزري الدقيق للجزيئات دون المرئية (HIAC)',
          descEn: 'Laser diode photodiode measures optical shadow pulse amplitude as particles cross a micro-flow quartz cell.',
          descAr: 'يرصد ظل كل جسيم دقيق عابر لخلية التدفق ليفرز الأعداد حسب القطر (≥10 µm و ≥25 µm).',
          metric1: '1.3 – 100 µm Range',
          metric2: '≥10 & ≥25 µm Std',
          icon: Radio,
        },
        {
          titleEn: 'Precision Stepper-Motor Syringe Aspiration (±1% Volume)',
          titleAr: 'سحب حجمي فائق الدقة بمضخة محقنة مدرّجة (±1%)',
          descEn: 'Delivers laminar pulseless sample pulls (5.0 mL standard aliquots) avoiding coincidence errors at regulated flow speeds.',
          descAr: 'يحافظ على سرعة جريان ثابتة عبر الخلية الليزرية لمنع تداخل جسيمين معاً.',
          metric1: '±1% Flow Volume',
          metric2: 'Zero Coincidence',
          icon: Gauge,
        },
        {
          titleEn: 'LVP / SVP Injectable, Hydraulic Oil & Cleanroom Water',
          titleAr: 'فحص الحقن الوريدية (USP <788>) والزيوت الهيدروليكية (ISO 4406)',
          descEn: 'Screens small/large-volume parenterals, mAbs protein aggregates, hydraulic aviation fuels, and semiconductor DI water.',
          descAr: 'يفحص نقاوة المحاليل الوريدية والأجسام المضادة إلى جانب نظافة الوقود والزيوت الصناعية.',
          metric1: 'USP <788> / ISO 4406',
          metric2: 'Biopharma & Fuel',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Automated Polystyrene Latex (PSL) Sphere Sizing Calibration',
          titleAr: 'تأهيل دوري بكريات اللاتكس القياسية PSL وفلتر إزالة الفقاعات',
          descEn: 'Verifies size resolution and count accuracy against NIST-traceable 10 µm and 25 µm latex spheres (USP <1788>).',
          descAr: 'يؤكد دقة القنوات الحجمية ويطبّق تقليل الفقاعات الهوائية بالتفريغ اللطيف قبل الاختبار.',
          metric1: 'NIST PSL Spheres',
          metric2: '21 CFR Part 11',
          icon: CheckCircle2,
        },
      ]
    : isTorqueSealTester
    ? [
        {
          titleEn: 'Digital Cap Opening & Bridge Break Torque Chuck (0.1–10 N·m)',
          titleAr: 'قياس عزم فتح الأغطية وكسر حلقة الأمان (0.1 إلى 10 N·m)',
          descEn: 'Records initial application torque, bridge-snap peak, and removal torque across child-resistant & induction bottles.',
          descAr: 'يسجل عزم الشد والفتح الدوائي وزاوية التحرير بدقة ±0.5% لتفادي تسرب الأغطية.',
          metric1: '0.1 – 10.0 N·m',
          metric2: 'Tamper-Evident',
          icon: Gauge,
        },
        {
          titleEn: 'ASTM F88 90°/180° Blister & Foil Heat-Seal Peel Force (500 N)',
          titleAr: 'فحص قوة التحام وتقشير أشرطة البليستر والأكياس (ASTM F88)',
          descEn: 'Vertical precision lead-screw crosshead captures continuous N/15mm peel profiles of Alu-PVC and sterile medical pouches.',
          descAr: 'يرسم منحنى قوة نزع الغطاء الفضي أو الكيس الطبي لضمان سهولة الفتح مع إحكام الغلق.',
          metric1: '500 N Load Cell',
          metric2: 'ASTM F88 Peel',
          icon: Activity,
        },
        {
          titleEn: '±0.5 µm Digital Inductance Alu/PVC Film Thickness Micrometer',
          titleAr: 'ميكرومتر رقمي فائق الدقة (±0.5 µm) لسماكة الرقائق والفيالات',
          descEn: 'Measures incoming 20 µm lidding aluminum, 250 µm PVC barrier film, and parenteral glass vial flange tolerances.',
          descAr: 'يتحقق من تجانس سماكة الألمنيوم والـ PVC المطابق لمعايير حاجز الرطوبة والأكسجين.',
          metric1: '±0.5 µm Foil Gauge',
          metric2: 'Barrier Thickness',
          icon: Layers,
        },
        {
          titleEn: 'USP <671> Child-Resistant / Senior-Friendly & MAP Compliance',
          titleAr: 'مطابقة اختبارات التغليف الدوائي ومواد التعبئة الغذائية',
          descEn: 'Combines peak-hold torque statistics, seal yield tracking, and dimension pass/fail tolerances in one QA bench.',
          descAr: 'يدمج كل اختبارات سلامة العبوات النهائية في محطة موثقة رقمياً.',
          metric1: 'USP <671> / ASTM D2063',
          metric2: 'Auto Peak Hold',
          icon: ShieldCheck,
        },
      ]
    : isSoxhletExtractor
    ? [
        {
          titleEn: '3-Stage Randall Hot Immersion, Rinsing & Evaporation Recovery',
          titleAr: 'ثلاث مراحل أوتوماتيكية (غمر ساخن، شطف، واسترجاع المذيب)',
          descEn: 'Reduces classical 6-hour AOAC Soxhlet extraction down to 45–60 minutes by submerging cellulose thimbles in boiling solvent.',
          descAr: 'يختصر زمن استخلاص الدهون والبقايا من 6 ساعات إلى أقل من ساعة واحدة مع استرداد > 85% للمذيب.',
          metric1: '5× Faster Extraction',
          metric2: '> 85% Solvent Rec.',
          icon: Zap,
        },
        {
          titleEn: 'Explosion-Proof Sealed Condenser & Viton/PTFE Fluidics',
          titleAr: 'نظام تبريد مغلق مقاوم للانفجار وأختام Viton/PTFE',
          descEn: 'Handles petroleum ether, n-hexane, diethyl ether, and acetone safely without open hotplate ignition risks.',
          descAr: 'يتعامل بأمان تام مع الإيثر البترولي والهكسان دون تبخر المذيبات القابلة للاشتعال داخل المخبر.',
          metric1: 'PTFE / Viton Seals',
          metric2: 'ATEX Heater Guard',
          icon: ShieldCheck,
        },
        {
          titleEn: '6-Position Independent Aluminum Block Heating (30–300 °C)',
          titleAr: 'تسخين متزامن لـ 6 عينات بكتل ألومنيوم متجانسة الحرارة',
          descEn: 'Simultaneously extracts crude fat in food/feed, polymer additives, and soil PAHs/PCBs prior to GC-MS cleanup.',
          descAr: 'يستخلص الدهن الخام في الأغذية والأعلاف والملوثات العضوية في التربة (EPA 3540C) دفعة واحدة.',
          metric1: '6 Parallel Cups',
          metric2: '30 – 300 °C Block',
          icon: Thermometer,
        },
        {
          titleEn: 'Acid Hydrolysis Total Fat Companion Integration (AOAC / ISO)',
          titleAr: 'التكامل التام مع خطوة التحلل الحمضي لتقدير الدهون الكلية',
          descEn: 'Seamless glass filtration cup transfer from Soxhlet hydrolysis units directly into solvent extraction flasks.',
          descAr: 'نقل مباشر لأكواب السيراميك والسليولوز نحو الاستخلاص النهائي دون فقدان الدهون المرتبطة.',
          metric1: 'AOAC 920.39 / ISO',
          metric2: 'Zero Lipid Loss',
          icon: CheckCircle2,
        },
      ]
    : isTurbidityMeter
    ? [
        {
          titleEn: 'Dual EPA 180.1 (Tungsten) & ISO 7027 (860 nm LED) Ratio Optics',
          titleAr: 'منظومة بصرية مزدوجة 90° EPA و 860 nm ISO لنسبية التشتت',
          descEn: 'Uses a 90° nephelometric scatter detector plus 180° transmitted/forward detectors to cancel color interference and stray light.',
          descAr: 'يجمع بين كاشف 90° الجانبي وكاشف النفاذية لإلغاء تداخل لون السوائل وقياس العكارة بدقة 0.001 NTU.',
          metric1: '90° + Ratio Optics',
          metric2: '0.001 – 4000 NTU',
          icon: Radio,
        },
        {
          titleEn: 'Stray-Light Trap & Bubble-Rejection Averaging Algorithm',
          titleAr: 'حجرة داكنة طاردة للضوء الشارد وخوارزمية استبعاد الفقاعات',
          descEn: 'Filters transient micro-bubble spikes cleanly during ultra-low < 0.1 NTU potable water filtration monitoring.',
          descAr: 'يميز الفقاعات العابرة ويحذف تشويشها في مياه الشرب ومراقبة محطات التحلية وWFI.',
          metric1: '< 0.02 NTU Stray Light',
          metric2: 'De-Bubble Filter',
          icon: Sparkles,
        },
        {
          titleEn: 'Formazin & Sealed StablCal Traceable Primary Calibration',
          titleAr: 'معايرة مرجعية بمعايير الفورمازين وStablCal الموثقة',
          descEn: 'Guided 4-point automated linearity calibration across <0.1, 20, 200, and 1000 NTU sealed quartz vials.',
          descAr: 'تأكيد سريع للمنظومة عند عدة مستويات لضمان الامتثال لمعايير مياه الشرب والدواء.',
          metric1: 'EPA 180.1 / ISO 7027',
          metric2: 'USP <855> Clear',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Potable Water, Bioprocess Clarity & Beverage Filtration QC',
          titleAr: 'فحص مياه الشرب والمشروبات وحساء التخمير الحيوي',
          descEn: 'Verifies filter-press clarity in juices, beer chill-haze, bioreactor OD screening, and parenteral clarity (USP <855>).',
          descAr: 'يقيّم كفاءة الفلترة في العصائر والمياه المعدنية وصفاء المعلق الدوائي والحقن.',
          metric1: 'NTU / FNU / EBC',
          metric2: '21 CFR Audit',
          icon: Droplets,
        },
      ]
    : isXrfAnalyzer
    ? [
        {
          titleEn: 'Silicon Drift Detector (SDD) High-Resolution XRF (< 135 eV)',
          titleAr: 'كاشف انزياح السيليكون SDD بدقة طيفية فائقة (< 135 eV)',
          descEn: 'Peltier-cooled SDD isolates closely spaced Kα/Lα X-ray fluorescence lines cleanly without liquid nitrogen cooling.',
          descAr: 'يفصل خطوط انبعاث العناصر المتجاورة بدقة عالية بدون نيتروجين سائل خلال 60 ثانية.',
          metric1: '< 135 eV @ Mn Kα',
          metric2: 'Na (11) to U (92)',
          icon: Sparkles,
        },
        {
          titleEn: 'ASTM D4294 Ultra-Low Sulfur & Trace Metals in Fuels (1 ppm)',
          titleAr: 'تقدير الكبريت والنيكل والفاناديوم والرصاص في الوقود بدون هضم',
          descEn: 'Directly screens ULSD diesel sulfur (≤10 ppm), lube-oil additives (Ca, P, Zn, Mo), and crude catalysts in disposable cups.',
          descAr: 'يقيس الكبريت والمضافات في الديزل وزيوت التشحيم مباشرة في أكواب مايلر خلال دقيقة واحدة.',
          metric1: 'ASTM D4294 / D6481',
          metric2: '1 ppm – 5% Sulfur',
          icon: Flame,
        },
        {
          titleEn: 'Helium Flush & Multi-Target Secondary Excitation Optics',
          titleAr: 'مسار هيليوم وإثارة ثنائية لزيادة حساسية العناصر الخفيفة (Mg–Cl)',
          descEn: 'Displaces air inside the optical path so low-energy photons from Na, Mg, Al, Si, P, S, and Cl reach the SDD unattenuated.',
          descAr: 'يزيد حساسية الفسفور والكبريت والكلور والمغنيسيوم عشرات الأضعاف في الأسمدة والأغذية والتربة.',
          metric1: 'He Flush Optional',
          metric2: 'EPA 6200 Soil QC',
          icon: Wind,
        },
        {
          titleEn: 'Non-Destructive Pharmaceutical Catalyst & Soil/Food Screening',
          titleAr: 'فحص غير متلف للمحفزات المعدنية الدوائية والتربة والأسمدة',
          descEn: 'Rapid USP <735> Pd/Pt residual catalyst check and environmental heavy-metal screening (Pb, As, Cd) without acid digestion.',
          descAr: 'يكشف متبقيات البلاديوم والمعادن السامة في العينات الصلبة والسائلة بدون أي تحضير حمضي.',
          metric1: 'Zero Acid Prep',
          metric2: 'USP <735> / RoHS',
          icon: ShieldCheck,
        },
      ]
    : isBombCalorimeter
    ? [
        {
          titleEn: '30 bar High-Pressure Oxygen Combustion Bomb (ASTM D240 / D5865)',
          titleAr: 'قنبلة احتراق ستانلس ستيل تتحمل 30 bar أكسجين نقي',
          descEn: 'Ensures 100% complete oxidative combustion of heavy fuel oils, coal, food biomass, and refuse-derived fuels.',
          descAr: 'تحقق احتراقاً تاماً للوقود الثقيل والفحم والغذاء والأعلاف لاستخراج القيمة الحرارية الكاملة.',
          metric1: '30 bar Pure O₂',
          metric2: 'Complete Combustion',
          icon: Flame,
        },
        {
          titleEn: 'Isoperibol Water Jacket & 0.0001 K High-Precision Thermistor',
          titleAr: 'غلاف مائي ثابت الحرارة وحساس بدقة 0.0001 K',
          descEn: 'Maintains outer jacket isothermal stability to compensate radiative heat transfer and yield ±0.05% RSD precision.',
          descAr: 'يعوّض التبادل الحراري مع الغلاف بدقة لإعطاء تكرارية مخبرية تبلغ ±0.05% فقط.',
          metric1: '±0.0001 K Res.',
          metric2: '±0.05% RSD HHV',
          icon: Thermometer,
        },
        {
          titleEn: 'Automated Benzoic Acid EE Calibration & Acid Correction',
          titleAr: 'معايرة آلية بمكافئ الطاقة (EE) لحمض البنزويك القياسي',
          descEn: 'Applies fuse-wire ignition energy, HNO₃/H₂SO₄ enthalpy corrections, and net lower heating value (LHV) conversions.',
          descAr: 'يطرح حرارة سلك الإشعال والأحماض المتكونة تلقائياً ويحول بين القيمة العليا والدنيا (HHV/LHV).',
          metric1: 'Benzoic Acid Cal.',
          metric2: 'ISO 9831 / EN 15400',
          icon: Gauge,
        },
        {
          titleEn: 'Fuels, Food Atwater Gross Calories & Waste Calorific Grading',
          titleAr: 'وقود البترول والفحم، السعرات الحرارية للأغذية، والنفايات البديلة',
          descEn: 'Determines MJ/kg and kcal/g gross calorific values for marine bunkers, animal feeds, chocolate, and RDF waste fuels.',
          descAr: 'مرجع أساسي لاعتماد مواصفات الوقود البحري والجت والأغذية والأعلاف عالية الطاقة.',
          metric1: 'MJ/kg & kcal/g',
          metric2: 'ASTM D240 / ISO 1716',
          icon: CheckCircle2,
        },
      ]
    : isFlashPointTester
    ? [
        {
          titleEn: 'Pensky-Martens Automated Closed-Cup Stirrer & Shutter (ASTM D93)',
          titleAr: 'كأس بنسكي-مارتنز المغلق مع التحريك والغالق التلقائي',
          descEn: 'Controlled brass cup stirring and timed shutter opening introduce electric/gas igniter over oil-vapor equilibrium cleanly.',
          descAr: 'تحريك منتظم للسائل وتوقيت دقيق للغالق والإشعال حسب الإجراءين القياسيين A و B.',
          metric1: 'Proc. A & B Auto',
          metric2: 'Up to 400 °C',
          icon: Flame,
        },
        {
          titleEn: 'Dual Ionization Ring & Differential Thermocouple Flash Sensor',
          titleAr: 'حساس مزدوج للوميض (حلقة تأيين + مزدوجة حرارية سريعة)',
          descEn: 'Detects micro-second vapor-flame thermal spike instantly while suppressing false ambient light reflections.',
          descAr: 'يلتقط لحظة الاشتعال الأولى بدقة ±0.1 °C ويوثق نقطة الوميض دون تردد بشري.',
          metric1: '±0.1 °C Resolution',
          metric2: 'Dual Flash Optics',
          icon: Zap,
        },
        {
          titleEn: 'Integrated 760 mmHg Barometric Pressure Auto-Correction',
          titleAr: 'تصحيح أوتوماتيكي للضغط الجوي إلى المعيار 101.3 kPa',
          descEn: 'Corrects observed closed-cup flash temperature for lab altitude per ASTM D93 thermodynamic conversion equation.',
          descAr: 'يعيد القراءة آلياً إلى مستوى البحر القياسي لمنع أخطاء المرتفعات الجغرافية في الشهادات.',
          metric1: 'Real-Time Baro Corr.',
          metric2: 'ASTM D93 / ISO 2719',
          icon: Gauge,
        },
        {
          titleEn: 'Active Fire-Extinguishing Hood & Over-Temp Purge Guard',
          titleAr: 'غطاء إطفاء تلقائي وفصل أمان حراري لسلامة البتروكيماويات',
          descEn: 'Snaps shut and cuts heater power if persistent combustion occurs, safeguarding biodiesel, lube oil, and solvent QC.',
          descAr: 'يغلق الكأس ويخمد أي اشتعال مستمر تلقائياً لضمان أمان فحص الديزل والمذيبات والأسفلت.',
          metric1: 'Auto Snuff Lid',
          metric2: 'EP 2.2.4 / GHS CLP',
          icon: ShieldCheck,
        },
      ]
    : isAstmDistillation
    ? [
        {
          titleEn: 'Programmed Quartz Radiant Heater & 125 mL Engler Flask',
          titleAr: 'سخان كوارتز إشعاعي مبرمج ودورق إنجلر 125 مل',
          descEn: 'PID feedback modulates heater output to sustain constant 4–5 mL/min distillation recovery rate across Group 0–4 fuels.',
          descAr: 'تحكم PID مستمر يضبط سرعة التقطير عند 4–5 مل/دقيقة من بداية الغليان IBP حتى النهاية FBP لجميع المشتقات.',
          metric1: '4–5 mL/min PID',
          metric2: '0 – 450 °C Range',
          icon: Flame,
        },
        {
          titleEn: 'Pt-100 Vapor Probe & Dual-Peltier Condenser (0–60 °C)',
          titleAr: 'مسبار بخار Pt-100 وحمام تكثيف مبرد ببيلتيير',
          descEn: 'Centred Pt-100 probe tracks vapor equilibrium temperature while Peltier bath prevents vapor breakthrough or wax plugging.',
          descAr: 'يسجل درجة البخار بدقة ±0.1 °C مع تبريد 0–60 °C لمنع تطاير الخفيف أو تجمد شمع الديزل داخل الأنبوب.',
          metric1: '±0.1 °C Pt-100',
          metric2: 'Peltier 0–60 °C',
          icon: Thermometer,
        },
        {
          titleEn: 'Laser IR Meniscus Follower & 100 mL Cooled Receiver',
          titleAr: 'متتبع سوية السطح الليزري ومخبار مدرج مبرد',
          descEn: 'Tracks condensate volume optically to ±0.03 mL resolution to build T10, T50, T90, FBP, and dry-point curves.',
          descAr: 'يرصد نقاط T10 و T50 و T90 وحجم المتبقي بدقة ±0.03 مل ويرسم منحنى التقطير كاملاً آلياً.',
          metric1: '±0.03 mL Optical',
          metric2: 'T10 / T50 / T90',
          icon: Gauge,
        },
        {
          titleEn: 'Barometric Compensation (760 mmHg) & N₂ Fire Guard',
          titleAr: 'تصحيح الضغط الجوي Sid-Young وإطفاء آلي بالنيتروجين',
          descEn: 'Automatically normalizes boiling points to 101.3 kPa via Sidney-Young equation and floods chamber with N₂ if flame occurs.',
          descAr: 'يعاير درجات الغليان حسب معادلة سيدني-يونغ عند 101.3 kPa مع حساسات حرارة/وميض وإخماد فوري بالنيتروجين.',
          metric1: 'Sidney-Young Corr.',
          metric2: 'ASTM D86 / ISO 3405',
          icon: ShieldCheck,
        },
      ]
    : isPourCloudPoint
    ? [
        {
          titleEn: 'Waterless Dual-Stage Peltier Cryo Bath (Down to −85 °C)',
          titleAr: 'تبريد جاف مزدوج المراحل بالبيلتيير حتى −85 °C',
          descEn: 'Solid-state cryo jackets chill diesel, jet fuel, and base oils cleanly without messy dry-ice or methanol baths.',
          descAr: 'تبريد إلكتروني جاف دون ثلج جاف أو سوائل مبردة يضبط معدل الهبوط الحراري بدقة دستورية.',
          metric1: 'Down to −85 °C',
          metric2: 'No External Chiller',
          icon: Thermometer,
        },
        {
          titleEn: 'Coaxial Optical Fiber Cloud Point Scatter Detector',
          titleAr: 'كاشف ألياف بصرية متحد المحور لنقطة التغيم (ASTM D2500)',
          descEn: 'Detects first micro-crystalline paraffin wax haze formation in dark or dyed middle distillates cleanly.',
          descAr: 'يرصد التبلور الشمعي الأول في الديزل ووقود الطائرات حتى في العينات الداكنة بدقة ±0.1 °C.',
          metric1: 'ASTM D2500 / D5771',
          metric2: 'Wax Crystal Optics',
          icon: Sparkles,
        },
        {
          titleEn: 'Automated 45° Tilt & Rotation Pour Point Detection',
          titleAr: 'وحدة الإمالة الآلية 45° لتحديد نقطة الانسكاب (ASTM D97)',
          descEn: 'Periodically tilts the test jar to 45° and verifies surface meniscus movement optically at 1 °C or 3 °C intervals.',
          descAr: 'يميل الأنبوب آلياً بدرجة 45° ويتحقق من توقف انسياب السطح بدقة لإصدار نقطة الانسكاب دون تدخل يدوي.',
          metric1: 'ASTM D97 / D5950',
          metric2: 'Auto Tilt Sensor',
          icon: RotateCw,
        },
        {
          titleEn: '45 µm Brass Mesh Vacuum Pipette for CFPP (ASTM D6371)',
          titleAr: 'ماصة شبكية 45 µm بفراغ 2 kPa لفحص الانسداد البارد CFPP',
          descEn: 'Draws 20 mL chilled diesel through 45 µm wire mesh under 200 mmH₂O vacuum until filter blockage > 60 seconds.',
          descAr: 'يسحب 20 مل عبر مصفاة 45 ميكرون بضغط خلفي معاير 2 kPa لتحديد درجة تعطل فلاتر محركات الديزل شتاءً.',
          metric1: '45 µm Mesh / 2 kPa',
          metric2: 'ASTM D6371 / EN 116',
          icon: ShieldCheck,
        },
      ]
    : isRvpVaporPressure
    ? [
        {
          titleEn: 'Triple-Expansion Piston Chamber at 37.8 °C (ASTM D5191)',
          titleAr: 'حجرة التمدد الثلاثي المكبسية عند 37.8 °C (ASTM D5191)',
          descEn: 'Expands 1.0 mL injected fuel inside a 4:1 air-to-liquid evacuated chamber to measure Ptot cleanly in 5 minutes.',
          descAr: 'تُحقن 1.0 مل في حجرة مفرغة بنسبة 4:1 وتُقاس الحرارة بدقة ±0.02 °C لتحويل Ptot إلى مكافئ DVPE المعتمد.',
          metric1: '4:1 Vapor-Liquid',
          metric2: '37.8 ± 0.02 °C',
          icon: Gauge,
        },
        {
          titleEn: 'High-Resolution Silicon MEMS Absolute Pressure Transducer',
          titleAr: 'محول ضغط مطلق سيليكوني عالي الاستبانة (0–1000 kPa)',
          descEn: 'Zero-dead-volume diaphragm measures total vapor pressure including dissolved air directly to ±0.1 kPa repeatability.',
          descAr: 'حساس معزول يقرأ الضغط الكلي Ptot ويحسب DVPE (EPA/ASTM) بدقة ±0.1 kPa خلال دقائق.',
          metric1: '0 – 1,000 kPa Abs',
          metric2: '±0.1 kPa Repeat.',
          icon: Activity,
        },
        {
          titleEn: 'Automated Suction Piston & Chilled 4 mL Septum Vials',
          titleAr: 'إبرة سحب آلية لحقن القوارير المبردة المغلقة (Zero Vapor Loss)',
          descEn: 'Punctures chilled septum vials directly—eliminating manual Reid bomb air-saturation pouring losses.',
          descAr: 'تثقب أغطية السيبتا المبردة (0–1 °C) مباشرة وتمنع تطاير البيوتان والمركبات الخفيفة قبل الفحص.',
          metric1: '1.0 mL Micro Sample',
          metric2: 'Zero Vapor Loss',
          icon: Droplets,
        },
        {
          titleEn: 'Perfluorinated Kalrez Seals & N₂ Chamber Flush',
          titleAr: 'حشوات كالريز مقاومة للمذيبات وغسيل آلي بالنيتروجين',
          descEn: 'Chemically inert sealing resists MTBE, ethanol E85 blends, crude oil, and high-aromatics reformates.',
          descAr: 'مقاومة كاملة للإيثانول والبنزين والنفط الخام مع تنظيف تلقائي بالحجرة بين العينات المتتالية.',
          metric1: 'E85 & Crude Ready',
          metric2: 'ASTM D5191 / D6378',
          icon: ShieldCheck,
        },
      ]
    : isOctaneCetane
    ? [
        {
          titleEn: '14-Band Near-Infrared Interference Filter Array (800–1100 nm)',
          titleAr: 'مصفوفة 14 قناة طيفية NIR لامتصاص روابط CH/CH₂/CH₃',
          descEn: 'Measures overtone vibrations of branched iso-paraffins, aromatics, olefins, and oxygenates in 20 seconds.',
          descAr: 'تمسح البصمة الاهتزازية للبارافينات المتفرعة والعطريات والإيثانول لإخراج RON و MON و AKI ومؤشر السيتان فوراً.',
          metric1: '800 – 1,100 nm NIR',
          metric2: '< 20 sec Cycle',
          icon: Sparkles,
        },
        {
          titleEn: 'PLS Chemometric Models for Gasoline RON/MON & Diesel Cetane',
          titleAr: 'نماذج المعايرة الكيمومترية PLS لمحركات الأوكتان والسيتان',
          descEn: 'Predicts CFR-correlated Research/Motor Octane (40–120), Anti-Knock Index, and Cetane Number (ASTM D613/D4737).',
          descAr: 'تعوض محرك CFR الميكانيكي المكلف لفحوصات المصافي السريعة وتكتشف الغش بالمنغنيز والأمينات.',
          metric1: 'RON / MON / AKI',
          metric2: 'Cetane 20 – 80',
          icon: Zap,
        },
        {
          titleEn: 'Gold-Plated Light-Locked Optical Cuvette Well (75 mL)',
          titleAr: 'حجرة قياس مطلية بالذهب بغطاء مانع للضوء الشارد (75 مل)',
          descEn: 'Long-path optical cuvette with thermal compensation eliminates ambient light leak across variable field temperatures.',
          descAr: 'كوفيت بمسار ضوئي طويل ومستشعر حرارة مدمج لتصحيح الكثافة الضوئية للوقود في المختبر أو المستودع.',
          metric1: '75 mL Cuvette',
          metric2: '±0.2 Octane Unit',
          icon: Layers,
        },
        {
          titleEn: 'Fuel-Proof Rugged Console & ASTM D2699 / D2700 Compliance',
          titleAr: 'شاشة ولوحة مقاومة للمذيبات البترولية والوقود',
          descEn: 'Stores 100+ refinery blending calibrations and exports tamper-proof batch quality certificates via USB/LIMS.',
          descAr: 'يخزن أكثر من 100 منحنى معايرة لخلط الوقود، مع تصدير شهادات المطابقة المباشرة لأنظمة المصافي.',
          metric1: '100+ Calibration Curves',
          metric2: 'ASTM D2699 / D2700',
          icon: ShieldCheck,
        },
      ]
    : isGcMs
    ? [
        {
          titleEn: 'Capillary GC Oven (450 °C) & 150-Vial Liquid/Headspace Autosampler',
          titleAr: 'فرن كروماتوغرافيا الغاز (450 °C) وحاقن آلي 150 قارورة',
          descEn: 'High-efficiency EPC split/splitless inlet and capillary column separate complex VOC, PAH, and hydrocarbon mixtures cleanly.',
          descAr: 'يحقق فصل مئات المركبات المتطايرة وشبه المتطايرة في النفط والمياه والأدوية بتكرارية زمن استبقاء < 0.008 min.',
          metric1: 'To 450 °C (120°C/min)',
          metric2: 'EPC 0.001 psi',
          icon: Flame,
        },
        {
          titleEn: '70 eV Electron Ionization (EI) Inert Source & 350 °C Transfer Line',
          titleAr: 'مصدر تأيين إلكتروني خامل 70 eV وخط نقل مسخن 350 °C',
          descEn: 'Standardized 70 eV fragmentation patterns match > 300,000 NIST/Wiley spectral library entries for definitive compound ID.',
          descAr: 'يفكك الجزيئات ببصمات كتلية قياسية مطابقة لمكتبات NIST/Wiley مع خط نقل ساخن يمنع تكثف المركبات الثقيلة.',
          metric1: 'Standard 70 eV EI',
          metric2: 'NIST/Wiley Match',
          icon: Zap,
        },
        {
          titleEn: 'Hyperbolic Single Quadrupole Mass Filter (m/z 1.6–1,050) & SIM/Scan',
          titleAr: 'محلل الكتلة الرباعي الأقطاب الفائق الدقة بوضع المسح و SIM',
          descEn: 'Simultaneous Full-Scan identification and Selected Ion Monitoring (SIM) deliver sub-pg/femtogram trace sensitivity.',
          descAr: 'يدمج المسح الكامل والتتبع الأيوني الانتقائي SIM للوصول لحساسية الفيمتوغرام في الملوثات ونيتروزامينات الأدوية.',
          metric1: 'm/z 1.6 – 1,050',
          metric2: 'SIM + Full Scan',
          icon: Activity,
        },
        {
          titleEn: 'Dual-Stage Turbomolecular High-Vacuum & Electron Multiplier',
          titleAr: 'مضخة توربو جزيئية فائقة التفريغ وكاشف مضاعف الإلكترونات',
          descEn: 'Maintains < 10⁻⁵ Torr high vacuum eliminating background scatter for ASTM D5769 aromatics, EPA 8270, and USP <467>.',
          descAr: 'تؤمن فراغاً < 10⁻⁵ Torr لقياس العطريات والبنزين في الوقود والسموم والنيتروزامينات بأعلى استقرار.',
          metric1: '< 10⁻⁵ Torr Turbo',
          metric2: 'ASTM D5769 / EPA 8270',
          icon: ShieldCheck,
        },
      ]
    : isCodReactorPhotometer
    ? [
        {
          titleEn: '24-Well Dual-Zone Aluminum Block (150 °C COD / 100 °C TOC)',
          titleAr: 'كتلة تسخين ألمنيوم مزدوجة النطاق (150 °C هضم / 100 °C تحضير)',
          descEn: 'Simultaneously heats two independent reaction blocks for 120-min EPA 410.4 COD reflux and rapid TOC/total-N digestions.',
          descAr: 'منطقتان حراريتان مستقلتان لهضم قوارير الكود 16 mm عند 150 °C لمدة ساعتين مع أمان حراري ثنائي القناة.',
          metric1: '150 °C ± 0.5 °C',
          metric2: '24 × 16mm Wells',
          icon: Flame,
        },
        {
          titleEn: '16 mm Borosilicate Sealed Dichromate / HgSO₄ Vials',
          titleAr: 'قوارير 16 mm محكمة بكواشف ثنائي كرومات البوتاسيوم وكبريتات الزئبق',
          descEn: 'Pre-dosed silver catalyst and mercuric sulfate mask up to 2,000 mg/L chloride interferences cleanly inside sealed tubes.',
          descAr: 'تحتوي على محفز الفضة وحاجب الكلوريدات HgSO₄ لمنع تداخل الأملاح وتجنب الأبخرة الحمضية السامة.',
          metric1: 'Ag₂SO₄ Catalyst',
          metric2: '2,000 ppm Cl⁻ Mask',
          icon: FlaskConical,
        },
        {
          titleEn: 'Transparent Polycarbonate Hinged Splash & Shatter Hood',
          titleAr: 'غطاء حماية شفاف من البولي كربونات المضاد للكسر والانفجار',
          descEn: 'Protects analysts from pressurized sulfuric acid splashes during 150 °C reflux without blocking visual sample monitoring.',
          descAr: 'درع أمان مفصلي يتحمل الضغط والصدمات الحرارية أثناء التسخين مع رؤية واضحة لجميع القوارير.',
          metric1: 'High-Impact PC Shield',
          metric2: 'Over-Temp Cutout',
          icon: ShieldCheck,
        },
        {
          titleEn: '360° Barcode Turntable VIS Photometer (420 nm & 620 nm)',
          titleAr: 'قارئ طيفي باركودي دوّار بزاوية 360° عند 420 و 620 nm',
          descEn: 'Auto-identifies low/high COD cuvette ranges and averages 10 optical scans across the rotating vial to reject scratches.',
          descAr: 'يقرأ الباركود تلقائياً ويأخذ 10 قياسات حول الأنبوب لإلغاء أثر الخدوش والفقاعات بتوافق EPA 410.4 و ISO 15705.',
          metric1: '420 nm / 620 nm',
          metric2: '3–15,000 mg/L COD',
          icon: Sparkles,
        },
      ]
    : isBodRespirometer
    ? [
        {
          titleEn: 'Thermostatted Dark 20.0 °C ± 0.3 °C BOD Incubator Chamber',
          titleAr: 'حاضنة حرارية مظلمة مضبوطة عند 20.0 °C ± 0.3 °C',
          descEn: 'Double-pane viewing door and PID circulation prevent algal photosynthesis and stabilize bacterial respiration for 5 days.',
          descAr: 'حاضنة عازلة للضوء تمنع التمثيل الضوئي للطحالب وتثبت حرارة التنفس الميكروبي عند 20 °C طوال دورة الخمسة أيام.',
          metric1: '20.0 °C ± 0.3 °C',
          metric2: 'Zero Algae Photolysis',
          icon: Thermometer,
        },
        {
          titleEn: '500 mL Amber Borosilicate Bottles & KOH CO₂-Trap Quivers',
          titleAr: 'زجاجات كهرمانية 500 mL وأقماع هيدروكسيد البوتاسيوم لامتصاص CO₂',
          descEn: 'Evolved CO₂ gas is continuously absorbed by KOH pellets in neck quivers so pressure drop measures pure O₂ uptake.',
          descAr: 'تمتص حبيبات KOH غاز CO₂ المنبعث ليبقى الانخفاض المانومتري في الضغط متناسباً حصرياً مع الأكسجين المستهلك.',
          metric1: '500 mL Amber Glass',
          metric2: 'KOH CO₂ Scrubber',
          icon: FlaskConical,
        },
        {
          titleEn: '6-Position Inductive Stirrer Deck & Wireless Pressure Heads',
          titleAr: 'منصة تقليب حثية 6 مواقع مع حساسات ضغط بيزو-مقاومة لاسلكية',
          descEn: 'Mercury-free electronic manometers log ΔP across 500–1350 hPa every hour without disturbing O₂ transfer equilibria.',
          descAr: 'حساسات خالية من الزئبق تقيس التخلخل الجوي وتنقل قراءات الأكسجين الحيوي لحظياً من داخل الحاضنة.',
          metric1: 'Mercury-Free ΔP',
          metric2: '0 – 4,000 mg/L BOD',
          icon: Activity,
        },
        {
          titleEn: 'Autonomous Telemetry Controller & ISO 5815 / OECD 301F Curves',
          titleAr: 'وحدة عرض لاسلكية ورسم منحنيات التحلل ISO 5815 / OECD 301F',
          descEn: 'Captures 1–28 day biodegradability curves wirelessly without opening the incubator door and exports EPA audit logs.',
          descAr: 'تسجل منحنيات التحلل الحيوي لـ 5 أو 28 يوماً دون فتح باب الحاضنة مع حساب معامل BOD5/COD تلقائياً.',
          metric1: '1–28 Day Logging',
          metric2: 'ISO 5815 / SM 5210D',
          icon: Gauge,
        },
      ]
    : isJarTester
    ? [
        {
          titleEn: '6 × 1,000 mL Synchronized Flocculation Jars & Matte Contrast Board',
          titleAr: 'ستة دوارق سعة 1,000 mL أمام لوح تباين أسود مطفأ لرؤية الندف',
          descEn: 'Simultaneously evaluates 6 coagulant doses (Alum, PAC, FeCl₃) against a high-contrast background for instant floc grading.',
          descAr: 'يتيح مقارنة 6 جرعات متدرجة من الشب أو البولي ألومنيوم في آن واحد مع رؤية واضحة لنمو الندف الدقيقة وترسبها.',
          metric1: '6 × 1,000 mL Jars',
          metric2: 'Matte Black Backdrop',
          icon: FlaskConical,
        },
        {
          titleEn: 'Glare-Free Cool-White Floc-Illuminator Base Deck',
          titleAr: 'لوح إضاءة سفلية باردة خالية من الوهج في قاعدة الجهاز',
          descEn: 'Diffused LED strip illuminates suspended pin-flocs cleanly from below without heating sample water temperature.',
          descAr: 'إضاءة LED موزعة تبرز الندف المتكونة وسرعة هبوطها دون رفع حرارة العينات مقارنة بمصابيح الفلورسنت.',
          metric1: 'Cool-White LED Base',
          metric2: 'Zero Heat Drift',
          icon: Sparkles,
        },
        {
          titleEn: 'Liftable 316L Stainless Paddles & Synchronized Stepper Bridge',
          titleAr: 'أذرع ومجاذيف ستانلس ستيل 316L متزامنة وقابلة للرفع التدريجي',
          descEn: 'Precision flat impellers maintain identical G-value shear gradients across all 6 jars with locking height collars.',
          descAr: 'تحافظ على تطابق طاقة القص (G-Value) بين جميع الدوارق وتُرفع بسهولة بعد انتهاء الدور للسماح بالترسيب الهادئ.',
          metric1: '316L Flat Blades',
          metric2: '10 – 300 RPM Sync',
          icon: RotateCw,
        },
        {
          titleEn: 'Dual-Stage Microprocessor Console (ASTM D2035 / G-Value)',
          titleAr: 'وحدة برمجة المراحل الثنائية للخلط السريع والترويب البطيء',
          descEn: 'Executes programmed flash mix (250 RPM, 60s) followed by slow flocculation (30 RPM, 20 min) before residual NTU testing.',
          descAr: 'تنفذ تلقائياً الخلط الخاطف السريع لتشتيت المخثر ثم الترويب البطيء لنمو الندف وفق معيار ASTM D2035.',
          metric1: 'Flash → Floc Steps',
          metric2: 'ASTM D2035 / AWWA',
          icon: Gauge,
        },
      ]
    : isLcMsMs
    ? [
        {
          titleEn: 'PFAS-Free Binary UHPLC Tower & Pre-Injector Delay Column',
          titleAr: 'برج UHPLC ثنائي خالٍ من الفلوروبوليمر مع عمود تأخير الخلفية',
          descEn: 'PEEK/stainless flow path eliminates PTFE background contamination while a delay column resolves instrument PFAS peaks.',
          descAr: 'مسار PEEK خالٍ من التفلون مع عمود تأخير لعزل أي أثر من خلفيات النظام عند تحليل الملوثات الأبدية EPA 1633.',
          metric1: 'PFAS-Free Fluidics',
          metric2: '1,300 bar UHPLC',
          icon: Droplets,
        },
        {
          titleEn: 'Heated Orthogonal Electrospray Ionization Source (H-ESI)',
          titleAr: 'مصدر التأيين بالرذاذ الكهربائي المسخن المتعامد (H-ESI)',
          descEn: 'Ultrafast polarity switching and superheated N₂ nebulization desolvate complex surface water and wastewater matrices.',
          descAr: 'يحوّل الطور السائل بكفاءة إلى أيونات غازية مع تبديل قطبية فائق السرعة ومناعة عالية ضد أملاح المصفوفات البيئية.',
          metric1: 'H-ESI / APCI Ready',
          metric2: '< 5 ms Polarity Flip',
          icon: Zap,
        },
        {
          titleEn: 'Q1–q2–Q3 Triple Quadrupole & Curved N₂ Collision Cell',
          titleAr: 'محلل الكتلة الثلاثي القطب Q1-q2-Q3 وحجرة التصادم بالنيتروجين',
          descEn: 'Multiple Reaction Monitoring (MRM) links precursor→product ion transitions to hit < 0.2 ng/L detection limits cleanly.',
          descAr: 'تقنية المراقبة الأيونية المتعددة MRM تفصل الضجيج الكيميائي لتحقيق حساسية دون جزء من التريليون للمبيدات و PFAS.',
          metric1: 'm/z 5 – 2,000 QQQ',
          metric2: '< 0.2 ng/L MRM IDL',
          icon: Activity,
        },
        {
          titleEn: 'Isotope Dilution Calibration & EPA 1633 / 537.1 Compliance',
          titleAr: 'المعايرة بالتخفيف النظيري ¹³C وامتثال طرائق EPA 1633 و SANTE',
          descEn: 'Automated quantifier/qualifier ion-ratio verification and ¹³C surrogate recovery reporting satisfy regulatory audits.',
          descAr: 'تتحقق تلقائياً من نسب الأيونات التأكيدية واسترجاع المعايير الموسومة بالنظائر الثقيلة لتصحيح أثر المصفوفة.',
          metric1: '¹³C Isotope Dilution',
          metric2: 'EPA 1633 / SANTE',
          icon: ShieldCheck,
        },
      ]
    : isMercuryAnalyzer
    ? [
        {
          titleEn: 'Peristaltic SnCl₂ Reduction & Borosilicate Vortex GLS',
          titleAr: 'وحدة الاختزال البارد بـ SnCl₂ وفاصل الغاز-سائل الدوامي (GLS)',
          descEn: 'Continuously reduces oxidized Hg²⁺ to volatile Hg⁰ with SnCl₂ and strips mercury vapor into UHP Argon carrier stream.',
          descAr: 'يختزل الزئبق المؤكسد بـ BrCl إلى بخار زئبق عنصري Hg⁰ ويجرده بفقاعات الأرغون النقي مع تجفيف غشاء نافيون.',
          metric1: 'SnCl₂ Cold Vapor',
          metric2: 'Vortex GLS + Nafion',
          icon: Droplets,
        },
        {
          titleEn: 'Dual-Stage 500 °C Gold-Coated Sand Amalgamation Traps',
          titleAr: 'مصائد التلغيم الثنائية برمل الذهب الخالص ومسخّن تحرير 500 °C',
          descEn: 'Two sequential Au traps pre-concentrate ppt mercury selectively and flash-desorb sharp peaks at 500 °C free of halides.',
          descAr: 'تقتنص مصائد الذهب الزئبق حصرياً وتطرح الهاليدات وبخار الماء قبل تحريره حرارياً على شكل قمة حادة خالية من التداخلات.',
          metric1: 'Dual Au-Trap Loop',
          metric2: '500 °C Desorption',
          icon: Flame,
        },
        {
          titleEn: 'Orthogonal 253.7 nm CVAFS Fluorescence Lamp & Solar-Blind PMT',
          titleAr: 'غرفة الفلورة الذرية العمودية 253.7 nm ومضاعف الضوء Solar-Blind',
          descEn: '90° fluorescence optics driven by a stabilized 253.7 nm Hg lamp detect 0.05 ng/L Hg⁰ with 4-order linear range.',
          descAr: 'تقيس الفلورة بزاوية 90° دون ضجيج خلفية الامتصاص لتصل لحساسية 0.05 ppt في مياه الشرب والبحار.',
          metric1: '253.7 nm 90° PMT',
          metric2: '0.05 ng/L MDL',
          icon: Sparkles,
        },
        {
          titleEn: 'Cleanroom HEPA Tray, Gold-Carbon Scrubber & EPA 1631 Suite',
          titleAr: 'منصة سحب نظيفة مع فلتر عادم ذهب-كربون وامتثال EPA 1631E',
          descEn: 'Prevents ppt lab air carryover and scrubs 100% of exhaust Hg⁰ vapor while meeting EPA 1631E / ISO 17852 QA rules.',
          descAr: 'تمنع تلوث العينات بزئبق الهواء وتحجز أبخرة العادم مع توثيق قياسات المعايرة الفارغة (Method Blank < 0.2 ng/L).',
          metric1: 'Au-Carbon Scrubber',
          metric2: 'EPA 1631E / ISO 17852',
          icon: ShieldCheck,
        },
      ]
    : isTextureAnalyzer
    ? [
        {
          titleEn: 'Servo Ball-Screw Vertical Column & Crosshead Frame',
          titleAr: 'العمود اللولبي الدقيق وحامل الرأس المتحرك',
          descEn: 'Drives interchangeable probes at 0.01–40.0 mm/s with 1 µm positional precision across single or cyclic TPA compression.',
          descAr: 'يحرك الرأس بسرعة 0.01–40 mm/s بدقة إزاحة ميكرونية لاختبار اللقمة الثنائية والبلوم.',
          metric1: '0.01–40 mm/s',
          metric2: '1 µm Stepper',
          icon: Activity,
        },
        {
          titleEn: 'Strain-Gauge Load Cell (5–50 kg) & Probe Library',
          titleAr: 'خلية الحمل الإجهادية ومسبر بلوم ومضغ الخبز والقص',
          descEn: 'Captures force-time peaks at 2000 Hz using cylindrical Bloom (12.7 mm), P/36 TPA platen, or Warner-Bratzler blades.',
          descAr: 'ترصد ذروة الصلابة بمعدل 2000 نقطة/ثانية لقياس قوة الجيلاتين وطراوة المخبوزات واللحوم.',
          metric1: '2000 Hz Capture',
          metric2: '±0.1 g Precision',
          icon: Scale,
        },
        {
          titleEn: 'T-Slotted Aluminum Calibration Stage & Alignment Base',
          titleAr: 'المنصة الألمنيومية ذات المجاري T وتثبيت العينات',
          descEn: 'Self-centering heavy platen secures 10.0 °C Bloom jars, sliced bread crumbs, cheese cubes, and shear fixtures.',
          descAr: 'تثبت دوارق الجيلاتين المبردة ومكعبات الجبن والخبز دون أي انزلاق جانبي.',
          metric1: 'Self-Centering Bed',
          metric2: 'Bloom / Crumb Ready',
          icon: ShieldCheck,
        },
        {
          titleEn: 'TPA Telemetry Touch Console (Hardness / Chewiness)',
          titleAr: 'واجهة حساب معاملات القوام TPA والامتثال لـ ISO 11036',
          descEn: 'Computes Hardness, Adhesiveness, Springiness, Cohesiveness (A2/A1), and Chewiness live with emergency cut-off.',
          descAr: 'تحسب الصلابة والتماسك والمرونة والمضغية آلياً مع إيقاف طوارئ لحماية الخلية.',
          metric1: 'Auto TPA Metrics',
          metric2: 'ISO 11036 / AACC',
          icon: Cpu,
        },
      ]
    : isRancimatStability
    ? [
        {
          titleEn: 'Dual-Zone 4+4 Aluminum Heating Blocks (50–220 °C)',
          titleAr: 'كتلتا التسخين المستقلتان لثمانية أنابيب تفاعل (50–220 °C)',
          descEn: 'Two independently controlled 4-position heater zones test edible oils, spreads, and nuts simultaneously at 100–130 °C.',
          descAr: 'تجري الأكسدة المتسارعة لـ 8 عينات زيوت ودهون متزامنة بدقة حرارية ±0.1 °C.',
          metric1: '8 Independent Wells',
          metric2: '±0.1 °C Stability',
          icon: Flame,
        },
        {
          titleEn: 'Glass Reaction Tubes & Purified Molecular-Sieve Air Purge',
          titleAr: 'أنابيب التفاعل الزجاجية ومصفاة تدفق الهواء النقي (10–20 L/h)',
          descEn: 'Constant hydrocarbon-free airflow bubbles through 3.0 g lipid charge to sweep volatile oxidation acids overhead.',
          descAr: 'يمرر هواء منقى بالمنخل الجزيئي لحمل الأحماض الدهنية الطيارة نحو خلية القياس.',
          metric1: '10–20 L/h Flow',
          metric2: 'Hydrocarbon-Free Air',
          icon: Droplets,
        },
        {
          titleEn: 'Ultrapure Water Vessels & Pt Conductivity Electrodes',
          titleAr: 'أوعية الماء فائق النقاء وأقطاب البلاتين لقياس الناقلية',
          descEn: 'Traps formic/acetic volatile acids in 60 mL Type I water (< 1 µS/cm) while tracking sharp conductivity rise.',
          descAr: 'تمتص الأحماض الناتجة عن تفكك البيروكسيدات فترتفع الناقلية الكهربائية فجأة عند نقطة التزنخ.',
          metric1: '0–400 µS/cm',
          metric2: 'Pt Sensor Probes',
          icon: Activity,
        },
        {
          titleEn: 'd²κ/dt² Induction Engine & Q10 Shelf-Life Forecaster',
          titleAr: 'محرك المشتق الثاني وحاسبة العمر التخزيني Q10',
          descEn: 'Pinpoints Induction Period (hours) automatically and extrapolates 25 °C shelf life plus Antioxidant Protection Factor.',
          descAr: 'يحدد زمن الحث بالساعات ويستقرئ العمر الرفي للزيت وفاعلية مضادات الأكسدة.',
          metric1: 'Auto IP Inflection',
          metric2: 'AOCS Cd 12b-92',
          icon: ShieldCheck,
        },
      ]
    : isFiberAnalyzer
    ? [
        {
          titleEn: '6-Position P2 Fritted Crucibles & IR Ceramic Heaters',
          titleAr: '6 بوتقات زجاجية مسامية P2 وسخانات سيراميكية سريعة',
          descEn: 'Digests and filters 6 defatted cereal or feed samples in single crucibles—zero sample transfer between steps.',
          descAr: 'تهضم وترشح 6 عينات حبوب وأعلاف داخل نفس البوتقة دون أي فقد أثناء النقل.',
          metric1: '6 × P2 Crucibles',
          metric2: 'Zero Transfer Loss',
          icon: Flame,
        },
        {
          titleEn: 'Closed Hot H₂SO₄ / NaOH Dosing & Water Reflux Manifold',
          titleAr: 'منظومة الضخ الساخن المغلق للأحماض والقلويات والمكثفات',
          descEn: 'Dispenses preheated 1.25% acid, alkali, and DI rinse safely inside sealed borosilicate boiling columns.',
          descAr: 'توزع الكواشف الساخنة والغسل داخل أعمدة ارتداد مغلقة تحمي المحلّل من الأبخرة الكاوية.',
          metric1: 'Preheated 1.25% Reagents',
          metric2: 'Sealed Reflux Rail',
          icon: Droplets,
        },
        {
          titleEn: 'Vacuum Filtration & Pneumatic Air-Backflush Valve',
          titleAr: 'مضخة التفريغ وصمام النبض الهوائي العكسي لفك الانسداد',
          descEn: 'Rapidly evacuates hydrolysates and pulses compressed air upward to clear sticky starchy/bran filter cakes.',
          descAr: 'يسحب السوائل بانتظام ويكسر كعكة الألياف المتكتلة بنبضة هواء عكسية سريعة.',
          metric1: 'Vacuum Pull',
          metric2: 'Air-Pulse Backflush',
          icon: Activity,
        },
        {
          titleEn: 'Weende & Van Soest Program Controller (Crude/NDF/ADF)',
          titleAr: 'مؤقت البرامج المعياري لتعيين Crude Fiber و NDF/ADF',
          descEn: 'Automates timed 30-min boils for AOAC 978.10 Crude Fiber and ISO 16472/13906 NDF/ADF/ADL fractionation.',
          descAr: 'يضبط أزمنة الغليان القياسية ويحسب نسبة الألياف الصافية بعد الترميد عند 550 °C.',
          metric1: 'AOAC 978.10 / ISO',
          metric2: 'RSD <= 0.5%',
          icon: ShieldCheck,
        },
      ]
    : isNirFoodAnalyzer
    ? [
        {
          titleEn: 'RockSolid™ Gold-Cube FT-NIR Interferometer (800–2500 nm)',
          titleAr: 'مقياس تداخل مايكلسون بالأشعة تحت الحمراء القريبة (800–2500 nm)',
          descEn: 'Collects crisp overtone C–H, N–H, and O–H vibrational spectra in seconds with ±0.04 cm⁻¹ wavenumber precision.',
          descAr: 'يلتقط طيف روابط البروتين والدهن والماء والنشا بدقة موجية فائقة دون طحن أو مذيبات.',
          metric1: '12,500–4,000 cm⁻¹',
          metric2: '±0.04 cm⁻¹ Lock',
          icon: Activity,
        },
        {
          titleEn: 'Motorized Rotating Quartz Cup (90 mm Wide Area Scan)',
          titleAr: 'صينية العينة الدوارة بالكوارتز لمسح أكبر مساحة للحبوب',
          descEn: 'Rotates heterogeneous wheat grains, flour, or dairy powder continuously to eliminate packing bias.',
          descAr: 'تدور الصينية أثناء القياس لأخذ متوسط مئات الأطياف للقمح والدقيق والأعلاف.',
          metric1: '90 mm Quartz Cup',
          metric2: '> 50 cm² Average',
          icon: RotateCw,
        },
        {
          titleEn: 'Gold-Coated Liquid Transflectance & Oil Immersion Kit',
          titleAr: 'ملحق الانعكاس الذهبي النافذ للسوائل والصلصات والزيوت',
          descEn: 'Measures liquid milk, fruit juice Brix, and edible oils directly with zero cuvette cleaning.',
          descAr: 'يقيس السوائل اللزجة والعصائر والزيوت بتغطية العينة بختم الكوارتز العاكس الذهبي.',
          metric1: '0.5 mm Gold Path',
          metric2: 'Liquid & Paste QC',
          icon: Layers,
        },
        {
          titleEn: 'Multivariate PLS Chemometrics & Mahalanobis Outlier Engine',
          titleAr: 'محرك النماذج الكيميائية PLS ومؤشر ماهالانوبيس للتحقق',
          descEn: 'Delivers 8 food parameters in 30 s with automatic Dry-Matter conversion and Mahalanobis H < 3.0 screening.',
          descAr: 'يخرج نتائج البروتين والرطوبة والدهن خلال 30 ثانية مع كشف آلي للعينات الشاذة.',
          metric1: '8 Analytes / 30 s',
          metric2: 'ISO 12099 Certified',
          icon: ShieldCheck,
        },
      ]
    : isHeadspaceGasAnalyzer
    ? [
        {
          titleEn: 'High-Temperature Zirconia Solid-Electrolyte O₂ Cell',
          titleAr: 'خلية الزيركونيا السيراميكية الساخنة لقياس الأوكسجين المتبقي',
          descEn: 'Quantifies residual headspace O₂ down to 0.001% within < 4 s across coffee, nuts, and fresh meat MAP packs.',
          descAr: 'تقيس الأوكسجين المتبقي حتى جزء بالألف % في أكياس القهوة والمكسرات واللحوم خلال ثوانٍ.',
          metric1: '0.001–100% O₂',
          metric2: '< 4 s Zirconia',
          icon: Activity,
        },
        {
          titleEn: 'Dual-Beam 4.26 µm NDIR Optical %CO₂ Analyzer Bench',
          titleAr: 'حساس الأشعة تحت الحمراء ثنائي الشعاع NDIR لقياس %CO₂',
          descEn: 'Selectively reads 0.0–100.0% CO₂ alongside zirconia O₂ and computes protective Nitrogen (%N₂) balance.',
          descAr: 'يقيس ثاني أوكسيد الكربون المثبط للميكروبات بدقة عالية ويستنتج نسبة النيتروجين المالئ.',
          metric1: '4.26 µm NDIR',
          metric2: '0–100% CO₂ + N₂',
          icon: Layers,
        },
        {
          titleEn: 'Side-Port Needle, Foam Septum & 0.45 µm PTFE Trap',
          titleAr: 'الإبرة الجانبية وحاجز الوخز ومصيدة الرطوبة الكارهة للماء',
          descEn: 'Shields optical and zirconia sensors from meat brine, oils, and sauce aerosols during needle aspiration.',
          descAr: 'تحمي الخلايا الحساسة من سحب السوائل والدهون عند وخز عبوات الأغذية الرطبة.',
          metric1: '0.45 µm PTFE Guard',
          metric2: 'Non-Coring Needle',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Ultra-Low Volume Micro-Pump & Line Audit Telemetry',
          titleAr: 'المضخة الميكروية (1.5 mL) ومسجل بيانات خطوط التعبئة',
          descEn: 'Draws just 1.5–3.0 mL to test tight blister packs or snack pouches with pass/fail alarms per ASTM F2714.',
          descAr: 'تكفي لسحب أصغر حجم فراغ رأسي مع إنذارات فورية لخط التغليف وتصدير سجلات الجودة.',
          metric1: '1.5–3.0 mL Draw',
          metric2: 'ASTM F2714 / ISO',
          icon: Cpu,
        },
      ]
    : isFranzDiffusionTester
    ? [
        {
          titleEn: '6-Position Jacketed Borosilicate Franz Cell Bank',
          titleAr: 'صف خلايا فرانز الزجاجية الست مزدوجة الجدار (1.77 cm²)',
          descEn: 'Clamps synthetic 0.45 µm membranes or excised tissue cleanly over 600 rpm magnetically stirred receptor chambers.',
          descAr: 'يثبت الأغشية الاصطناعية أو الحيوية بمساحة 1.77 سم² فوق حجرات استقبال محركة مغناطيسياً بسرعة موحدة.',
          metric1: '6 × 1.77 cm² Cells',
          metric2: '600 rpm Stirring',
          icon: Droplets,
        },
        {
          titleEn: '32.0 ± 0.2 °C Closed-Loop Bath & Heated Manifold',
          titleAr: 'منظم التدوير الحراري المغلق لتثبيت حرارة الغشاء 32.0 °C',
          descEn: 'Supplies identical circulating temperature-controlled fluid serially through all six outer diffusion jackets.',
          descAr: 'يضخ ماءً مسخناً بانتظام عبر قمصان الخلايا الست لمحاكاة حرارة سطح الجلد بدقة دوائية.',
          metric1: '32.0 / 37.0 °C',
          metric2: '±0.2 °C Uniformity',
          icon: Thermometer,
        },
        {
          titleEn: '6-Channel Robotic Syringe & Media Replenishment',
          titleAr: 'محقن السحب السداسي الآلي والتعويض التلقائي للوسط',
          descEn: 'Withdraws exact aliquots simultaneously into 60 sealed HPLC vials while replacing degassed buffer bubble-free.',
          descAr: 'يسحب العينات في التوقيت ذاته إلى صينية 60 قارورة HPLC ويعوض الوسط المنزوع الغازات فوراً.',
          metric1: '6-Ch Synchronized',
          metric2: '60 HPLC Vials',
          icon: Activity,
        },
        {
          titleEn: 'Higuchi √t Regression & SUPAC-SS Equivalence Engine',
          titleAr: 'حساب معدل التدفق Higuchi وتكافؤ التشغيلات (SUPAC-SS)',
          descEn: 'Automates cumulative drug mass Qt correction and verifies USP <1724> slope linearity (R² ≥ 0.97).',
          descAr: 'يصحح التخفيف المتراكم ويرسم القيم مقابل الجذر التربيعي للزمن وفق معيار FDA SUPAC-SS.',
          metric1: 'USP <1724> IVRT',
          metric2: 'R² ≥ 0.97 Gate',
          icon: ShieldCheck,
        },
      ]
    : isDscThermalAnalyzer
    ? [
        {
          titleEn: 'Silver Micro-Furnace & Constantan Heat-Flux Disk',
          titleAr: 'الفرن الفضي المعزول وحساس التدفق الحراري (Constantan)',
          descEn: 'Resolves polymorphic transitions separated by < 2 °C with sub-0.2 µW baseline noise and ±0.02 °C accuracy.',
          descAr: 'يفصل الأشكال البلورية المتقاربة بحساسية 0.2 ميكروواط ودقة حرارية ±0.02 °C.',
          metric1: '< 0.2 µW Noise',
          metric2: '±0.02 °C Temp',
          icon: Flame,
        },
        {
          titleEn: '50-Position Robotic Pan Carousel & Gripper',
          titleAr: 'الملقم الآلي لكبسولات الألمنيوم (50 موضعاً)',
          descEn: 'Unattended X-Z-theta gripper places crimped 40 µL aluminum pans gently onto delicate thermocouple pedestals.',
          descAr: 'ذراع روبوتية تنقل كبسولات الألمنيوم الموزونة بين الصينية والفرن آلياً ليل نهار.',
          metric1: '50 Sample + 5 Ref',
          metric2: 'Automated Day/Night',
          icon: Layers,
        },
        {
          titleEn: 'Closed-Loop RCS -90 °C Mechanical Cryochiller',
          titleAr: 'وحدة التبريد الميكانيكي المدمجة (-90 °C RCS)',
          descEn: 'Two-stage refrigeration covers sub-ambient glass transition (Tg) and controlled polymer cooling without LN₂.',
          descAr: 'تتيح دراسة التزجج تحت الصفر وبرامج التسخين-التبريد دون الحاجة للنيتروجين السائل.',
          metric1: '-90 °C to 725 °C',
          metric2: 'Controlled Cool Ramp',
          icon: Thermometer,
        },
        {
          titleEn: 'Modulated DSC Separation & Polymorph Purity',
          titleAr: 'النمط المعدّل MDSC وفحص التوافق الدوائي (API-Excipient)',
          descEn: 'Deconvolutes reversing heat capacity Tg from non-reversing crystallization, solvent evaporation, or degradation.',
          descAr: 'يفصل السعة الحرارية العكوسة لدرجة التزجج عن التفاعلات الحرارية غير العكوسة المتزامنة.',
          metric1: 'USP <891> / ISO',
          metric2: 'Polymorph & %Xc',
          icon: Cpu,
        },
      ]
    : isDlsZetaAnalyzer
    ? [
        {
          titleEn: '633 nm Laser & 173° NIBS Backscatter APD Optics',
          titleAr: 'ليزر 633 nm وكاشف التشتت الخلفي 173° (NIBS APD)',
          descEn: 'Shortens beam penetration near cuvette wall to analyze both dilute mAbs and turbid LNP emulsions (0.3 nm–10 µm).',
          descAr: 'يقيس الأقطار النانوية من 0.3 نانومتر حتى 10 ميكرومتر ويمنع تعدد التشتت في المعلقات المركزة.',
          metric1: '0.3 nm – 10 µm',
          metric2: '173° Backscatter',
          icon: Atom,
        },
        {
          titleEn: '0–90 °C Peltier Chamber & Gold Zeta Capillary',
          titleAr: 'حجرة بيلتيير (0–90 °C) وخلية زيتا بأقطاب الذهب',
          descEn: 'Hosts 12 µL quartz micro-cuvettes for thermal T_agg melting ramps and DTS1070 cells for ±200 mV Zeta tests.',
          descAr: 'تستوعب كيوفيت 12 ميكروليتر لتحديد حرارة تكتل البروتينات وخلية زيتا الشعرية للشحنة السطحية.',
          metric1: '12 µL Micro-Cell',
          metric2: '-200 to +200 mV',
          icon: Activity,
        },
        {
          titleEn: '25 ns Multi-Tau Correlator & M3-PALS Demodulator',
          titleAr: 'محلل الارتباط الرقمي السريع وتقنية الطور M3-PALS',
          descEn: 'Extracts Stokes-Einstein Z-average size, PDI polydispersity, and Doppler electrophoretic mobility cleanly.',
          descAr: 'يحسب القطر الهيدروديناميكي ومؤشر التجانس PDI والجهد السطحي بتطبيق حقل متناوب.',
          metric1: '25 ns Sampling',
          metric2: 'PDI & Multimodal',
          icon: Cpu,
        },
        {
          titleEn: 'Class-1 Laser Interlock & USP <432> Telemetry',
          titleAr: 'قفل الأمان الليزري وشاشة متابعة معدل العد (kcps)',
          descEn: 'Enforces Class-1 optical interlock and monitors derived kcps photon rate for LNP vaccine & biologic batch QC.',
          descAr: 'تطفئ الليزر فور فتح الغطاء وتضمن بقاء معدل الفوتونات ضمن النطاق الخطي للكاشف.',
          metric1: 'USP <432> / ISO',
          metric2: 'LNP & mAb QC',
          icon: ShieldCheck,
        },
      ]
    : isFilterIntegrityTester
    ? [
        {
          titleEn: '316L Proportional Valve & 0.05 mL/min Mass-Flow',
          titleAr: 'المجمع الهوائي الستينلس 316L وحساس التدفق الكتلي',
          descEn: 'Dual piezo transducers and laminar thermal mass-flow sensor measure forward diffusion accurately without ambient drift.',
          descAr: 'حساسات ضغط وتدفق فائقة الدقة تكشف تسرّب الانتشار الأمامي حتى ±0.05 مل/دقيقة.',
          metric1: '0.1 – 8.0 bar',
          metric2: '±0.05 mL/min Flow',
          icon: Gauge,
        },
        {
          titleEn: '0.22 µm Sterilizing Cartridge & Tri-Clamp Test Stand',
          titleAr: 'حامل اختبار الفلتر المعقم 0.22 µm بوصلات Stäubli',
          descEn: 'Connects directly to stainless or capsule housings for automated Forward Diffusion, Bubble Point, and Pressure Hold.',
          descAr: 'يثبت خراطيش التعقيم والأقراص لإجراء اختبار الانتشار ونقطة الفقاعة وفق معادلة يونغ-لابلاس.',
          metric1: 'Bubble Point ≥3.45 bar',
          metric2: 'Young-Laplace Pore',
          icon: ShieldCheck,
        },
        {
          titleEn: 'Hydrophobic Vent Water Intrusion Testing (WIT)',
          titleAr: 'اختبار تسرب الماء WIT لفلاتر التهوية الكارهة للماء PTFE',
          descEn: 'Tests sterile tank & bioreactor PTFE vent filters using clean WFI only, eliminating solvent/IPA contamination.',
          descAr: 'يفحص فلاتر التهوية باستخدام ماء الحقن النقي WFI فقط دون الحاجة لتبليلها بالكحول.',
          metric1: 'Non-Destructive WIT',
          metric2: '< 0.3 mL/min WFI',
          icon: Droplets,
        },
        {
          titleEn: 'IP65 VHP-Proof Glass HMI & PUPSIT Audit Trail',
          titleAr: 'شاشة IP65 المقاومة للمطهرات وتوثيق EU GMP Annex 1 PUPSIT',
          descEn: 'Flush cleanroom touchscreen supports gloved operation, prints live P(t) release tickets, and logs 21 CFR Part 11.',
          descAr: 'واجهة ملساء تدعم القفازات المزدوجة وتوثق اختبارات ما قبل الاستخدام وبعد التعقيم PUPSIT.',
          metric1: 'Annex 1 PUPSIT',
          metric2: 'IP65 SS316L Body',
          icon: Cpu,
        },
      ]
    : isVhpBiodecontaminationUnit
    ? [
        {
          titleEn: '125 °C PTFE Flash Vaporizer & Desiccant Dryer',
          titleAr: 'المبخر الوميضي (125 °C) ومجفف الرطوبة الدوار (<20% RH)',
          descEn: 'Pre-dries air below 20% RH and flash-vaporizes 35% H₂O₂ instantaneously into dry HEPA-filtered gas without droplets.',
          descAr: 'يسقط الرطوبة أولاً ثم يبخر محلول 35% فوق أكسيد الهيدروجين لحظياً دون أي تكثف موضعي.',
          metric1: '125 °C Dry Vapor',
          metric2: 'RH < 20% Pre-Dry',
          icon: Wind,
        },
        {
          titleEn: 'Dual RFID 35% H₂O₂ Bay & Gravimetric Load Cells',
          titleAr: 'عبوات 35% H₂O₂ المراقبة بـ RFID وموازين القياس الوزنية',
          descEn: 'Continuously weighs 5 L H₂O₂ bottles during injection to guarantee exact mass rate and catch tubing wear immediately.',
          descAr: 'تراقب الكتلة المحقونة لحظة بلحظة بالوزن المستمر وتتحقق من صلاحية المعقم بالـ RFID.',
          metric1: '1–25 g/min Metered',
          metric2: 'Load-Cell Feedback',
          icon: Activity,
        },
        {
          titleEn: '316L Tri-Clamp Isolator Hose & Pt/MnO₂ Catalyst',
          titleAr: 'خرطوم العوازل الفولاذي والمحول الحفاز لإزالة البقايا (<1 ppm)',
          descEn: 'Couples to sterility isolators/cleanrooms up to 300 m³ and breaks down residual H₂O₂ rapidly into pure H₂O + O₂.',
          descAr: 'يصل العوازل بحجم حتى 300 م³ ويفكك المتبقي إلى ماء وأكسجين تحت حد الأمان 1.0 ppm.',
          metric1: 'Up to 300 m³ Vol.',
          metric2: '< 1.0 ppm Aeration',
          icon: Flame,
        },
        {
          titleEn: '6-Log Geobacillus Kill & Real-Time Ct SCADA HMI',
          titleAr: 'خفض أبواغ 6-log وشاشة SCADA لحساب جرعة القتل التكاملية Ct',
          descEn: 'Tracks live ppm, %RH, and cumulative Ct (≥ 4500 ppm·min) with tri-color beacon per USP <1229.11> & ISO 13408-6.',
          descAr: 'تعرض التركيز ppm وجرعة Ct التراكمية مع عمود إنارة تحذيري وتقارير GMP مكتملة.',
          metric1: '≥ 6-Log Spores',
          metric2: 'Ct ≥ 4500 ppm·min',
          icon: ShieldCheck,
        },
      ]
    : [
        {
          titleEn: 'Quaternary Gradient High-Pressure Delivery',
          titleAr: 'نظام ضخ عالي الضغط بتدرج رباعي',
          descEn: 'High-speed proportioning valves blend up to 4 solvents with precision below 0.1% RSD at 600 Bar continuous rating.',
          descAr: 'صمامات خلط سريعة تدمج حتى 4 محاليل بدقة تدرج تفوق 0.1% RSD تحت ضغط تشغيلي مستمر حتى 600 بار.',
          metric1: '600 Bar Operating Pressure',
          metric2: '< 0.1% RSD Flow Precision',
          icon: Gauge,
        },
        {
          titleEn: 'Flow-Through Needle Low-Carryover Autosampler',
          titleAr: 'حاقن آلي بنظام الإبرة متصلة التدفق',
          descEn: 'Continuous mobile phase washing reduces sample carryover below 0.004% across 0.1 to 100 µL injection volumes.',
          descAr: 'غسيل مستمر بمحلول الطور المتحرك يخفض التلوث المتبقي لأقل من 0.004% عبر أحجام حقن من 0.1 إلى 100 ميكرولتر.',
          metric1: '< 0.004% Carryover',
          metric2: '0.1 – 100 µL Range',
          icon: Radio,
        },
        {
          titleEn: 'Thermostatted Dual-Peltier Column Chamber',
          titleAr: 'حجرة حفظ الأعمدة المبردة والمدفأة ببيلتيير',
          descEn: 'Independent Peltier elements maintain temperature from 4 °C to 80 °C with dual pre-column mobile phase heat exchangers.',
          descAr: 'عناصر بيلتيير مستقلة تضبط الحرارة بدقة من 4 إلى 80 مئوية مع مبادلات حرارية مسبقة لتثبيت لزوجة السائل.',
          metric1: '4 °C – 80 °C Range',
          metric2: '± 0.05 °C Stability',
          icon: Thermometer,
        },
        {
          titleEn: '1024-Diode Photodiode Array Detector (DAD)',
          titleAr: 'كاشف مصفوفة الصمامات الثنائية المتزامنة (DAD)',
          descEn: 'Full UV-Visible spectral acquisition from 190 to 950 nm in real time for automatic peak purity verification.',
          descAr: 'مسح طيفي كامل متزامن من 190 حتى 950 نانومتر لحظياً للتحقق التلقائي من نقاوة القمم الكروماتوغرافية.',
          metric1: '190 – 950 nm Spectrum',
          metric2: 'Simultaneous 8 Wavelengths',
          icon: Activity,
        },
      ];

  // Jetour-style Specifications Comparison Table
  const specRows = isGc
    ? [
        { featureEn: 'Column Temperature Range', featureAr: 'مجال حرارة العمود', val: 'Ambient +4 °C to 450 °C' },
        { featureEn: 'Oven Temperature Ramp Rate', featureAr: 'معدل التدرج الحراري للفرن', val: 'Up to 120 °C/min' },
        { featureEn: 'Pressure Setpoint Precision', featureAr: 'دقة ضبط الضغط الإلكتروني', val: '0.001 psi resolution' },
        { featureEn: 'Carrier Gas Compatibility', featureAr: 'توافق الغاز الحامل', val: 'Helium, Hydrogen, Nitrogen, Argon' },
        { featureEn: 'FID Limit of Detection (LOD)', featureAr: 'حد كشف كاشف FID', val: '< 1.4 pg Carbon / sec' },
        { featureEn: 'Injector Split Ratio', featureAr: 'نسبة التقسيم في الحاقن', val: '1:1 up to 1:7,500' },
        { featureEn: 'Regulatory & Data Integrity', featureAr: 'الامتثال للنزاهة الرقمية', val: 'FDA 21 CFR Part 11, ISO 17025' },
      ]
    : isIc
    ? [
        { featureEn: 'Eluent Concentration Range', featureAr: 'مجال تركيز محلول الفصل', val: '0.1 to 100 mM (KOH, MSA, Carbonate)' },
        { featureEn: 'Maximum Pressure Rating', featureAr: 'أقصى ضغط تشغيلي خامل', val: '5,000 psi (345 bar) Metal-Free' },
        { featureEn: 'Flow Rate Range', featureAr: 'مجال تدفق السوائل', val: '0.05 to 5.0 mL/min' },
        { featureEn: 'Suppressor Baseline Conductivity', featureAr: 'ناقلية خط الأساس بعد التخميد', val: '< 0.5 µS/cm (Auto-Regenerating)' },
        { featureEn: 'Detection Sensitivity', featureAr: 'حساسية كشف الأيونات', val: 'Sub-ppb (Parts Per Billion)' },
        { featureEn: 'Column Thermostat Range', featureAr: 'مجال ضبط حرارة العمود', val: '10 °C to 70 °C' },
        { featureEn: 'Regulatory & Data Integrity', featureAr: 'الامتثال للنزاهة الرقمية', val: 'FDA 21 CFR Part 11, USP <621>' },
      ]
    : isIcp
    ? [
        { featureEn: 'Plasma Torch Temperature', featureAr: 'درجة حرارة شعلة البلازما', val: '10,000 Kelvin (RF 27.12 MHz)' },
        { featureEn: 'Spectral Range (OES)', featureAr: 'المجال الطيفي للبصريات OES', val: '165 to 900 nm (Echelle Polychromator)' },
        { featureEn: 'Elemental Detection Limits (MS)', featureAr: 'حدود الكشف الكتلي MS', val: 'Sub-ppt (Parts Per Trillion)' },
        { featureEn: 'Sample Spray Chamber', featureAr: 'غرفة ترذيذ العينة', val: 'Quartz Cyclonic Peltier Cooled (2 °C)' },
        { featureEn: 'Mass Analyzer Type', featureAr: 'نوع محلل الكتلة', val: 'Hyperbolic Quadrupole with Helium KED' },
        { featureEn: 'Analysis Speed', featureAr: 'سرعة التحليل المتعدد', val: 'Up to 73 elements per minute' },
        { featureEn: 'Regulatory & Data Integrity', featureAr: 'الامتثال للنزاهة الرقمية', val: 'ISO 17025, EPA Methods 200.7 / 200.8' },
      ]
    : isRaman
    ? [
        { featureEn: 'Excitation Laser Options', featureAr: 'أطوال موجات الليزر المتاحة', val: '532 nm (High Raman Cross-section), 785 nm (NIR), 1064 nm (Zero Fluorescence)' },
        { featureEn: 'Raman Shift Spectral Range', featureAr: 'مجال إزاحة رامان الطيفية', val: '50 to 4000 cm⁻¹ (Stokes Shift)' },
        { featureEn: 'Spectral Resolution', featureAr: 'دقة الفصل الطيفي', val: 'Down to 0.8 cm⁻¹ (1800 grooves/mm Grating)' },
        { featureEn: 'Confocal Spatial Resolution', featureAr: 'الدقة البؤرية المكانية المجهرية', val: 'Lateral < 0.5 µm, Axial (Depth) < 1.2 µm' },
        { featureEn: 'Detector Technology', featureAr: 'تقنية الكاشف الطيفي', val: 'Deep-Depletion Back-Illuminated CCD, -70 °C Peltier Cooled' },
        { featureEn: 'Supported Analytical Modalities', featureAr: 'أنماط رامان المتوفرة', val: 'Confocal 3D, Handheld RMID, Transmission (TRS), SERS, SORS' },
        { featureEn: 'Pharmacopeia & Data Integrity', featureAr: 'الامتثال للنزاهة والدساتير', val: 'USP <858>, EP 2.2.48, FDA 21 CFR Part 11' },
      ]
    : isUvVis
    ? [
        { featureEn: 'Spectral Wavelength Range', featureAr: 'مجال الأطوال الموجية', val: '190 to 1100 nm (D2 & W Halogen)' },
        { featureEn: 'Spectral Bandwidth (Slit)', featureAr: 'عرض حزمة الشق الطيفي', val: '1.0 nm (Fixed / Selectable 0.5 - 4.0 nm)' },
        { featureEn: 'Photometric Dynamic Range', featureAr: 'المجال الديناميكي للامتصاصية', val: '-3.0 to +3.0 Absorbance Units (AU)' },
        { featureEn: 'Stray Light Specification', featureAr: 'الضوء الشارد (Stray Light)', val: '< 0.01% T at 220 nm (NaI) & 340 nm (NaNO2)' },
        { featureEn: 'Baseline Stability & Noise', featureAr: 'استقرار خط الأساس والضجيج', val: '± 0.0005 Abs (Drift < 0.0002 Abs/h)' },
        { featureEn: 'Optical System Architecture', featureAr: 'البنية البصرية للجهاز', val: 'True Double-Beam with 50 Hz Chopper' },
        { featureEn: 'Pharmacopeia & Data Integrity', featureAr: 'الامتثال للنزاهة والدساتير', val: 'USP <857>, EP 2.2.25, FDA 21 CFR Part 11' },
      ]
    : isFtir
    ? [
        { featureEn: 'Standard Spectral Range', featureAr: 'المجال الطيفي القياسي', val: '4000 to 400 cm⁻¹ (Mid-IR extended to 350 cm⁻¹)' },
        { featureEn: 'Spectral Resolution', featureAr: 'دقة الفصل الطيفي', val: '0.5 cm⁻¹ standard (down to 0.1 cm⁻¹)' },
        { featureEn: 'Wavenumber Accuracy', featureAr: 'دقة تحديد العدد الموجي', val: '< 0.01 cm⁻¹ (He-Ne Laser 632.8 nm)' },
        { featureEn: 'Interferometer Mechanism', featureAr: 'ميكانيزم مقياس التداخل', val: 'Dynamic Alignment Michelson on Air-Bearing' },
        { featureEn: 'Sampling Technology', featureAr: 'ملحقات قياس العينات', val: 'Monolithic Diamond ATR (Single Bounce, 45°)' },
        { featureEn: 'Signal-to-Noise Ratio (SNR)', featureAr: 'نسبة الإشارة إلى الضجيج', val: '> 55,000:1 (Peak-to-Peak, 1 min scan)' },
        { featureEn: 'Pharmacopeia & Data Integrity', featureAr: 'الامتثال للنزاهة والدساتير', val: 'USP <854>, EP 2.2.24, FDA 21 CFR Part 11' },
      ]
    : isAas
    ? [
        { featureEn: 'Wavelength Spectral Range', featureAr: 'مجال الأطوال الموجية', val: '185 to 900 nm (Dual Blazed Holographic Grating)' },
        { featureEn: 'Atomization Configurations', featureAr: 'أنظمة التذرية المتوفرة', val: 'Air-Acetylene (2400 K) & ETAAS Furnace (3000 °C)' },
        { featureEn: 'Background Correction System', featureAr: 'نظام تصحيح الخلفية', val: 'Transverse AC Zeeman (0.8 T) + High-Speed D2 Arc' },
        { featureEn: 'Hollow Cathode Lamp Turret', featureAr: 'برج مصابيح المهبط المجوف', val: '8-Lamp Automated Carousel with RFID Recognition' },
        { featureEn: 'Detection Limits (LOD)', featureAr: 'حدود الكشف العنصري', val: 'Flame: Sub-ppm (mg/L) | Furnace: Sub-ppb (µg/L)' },
        { featureEn: 'Autosampler Capacity', featureAr: 'سعة الحاقن الآلي المرفق', val: '135-Position Carousel with Auto-Dilution' },
        { featureEn: 'Pharmacopeia & Data Integrity', featureAr: 'الامتثال للنزاهة والدساتير', val: 'USP <232>/<233> (Elemental Impurities), ISO 17025' },
      ]
    : isDissolution
    ? [
        { featureEn: 'Vessel Stations Configuration', featureAr: 'عدد محطات وأوعية الفحص', val: '6 to 8 Vessels (1000 mL Flat/Hemispherical Glass)' },
        { featureEn: 'Apparatus Conformity', featureAr: 'مطابقة الأجهزة الدستورية', val: 'USP Apparatus 1 (Basket 40-mesh) & Apparatus 2 (Paddle 316L)' },
        { featureEn: 'Water Bath Temperature Control', featureAr: 'دقة ضبط حرارة الحمام المائي', val: '25.0 °C to 45.0 °C (± 0.2 °C accuracy)' },
        { featureEn: 'Rotational Agitation Speed', featureAr: 'مجال وسرعة دوران المحركات', val: '20 to 250 RPM (Digital ± 1 RPM precision)' },
        { featureEn: 'Sampling Manifold System', featureAr: 'نظام سحب العينات الآلي', val: 'Automated Cannula with 10 µm Porous Filters' },
        { featureEn: 'Vessel Centering Alignment', featureAr: 'دقة محاذاة وتوسيط الأوعية', val: 'Self-centering rings (concentricity < 1.0 mm)' },
        { featureEn: 'Pharmacopeia & Data Integrity', featureAr: 'الامتثال للنزاهة والدساتير', val: 'USP <711>, EP 2.9.3, FDA 21 CFR Part 11' },
      ]
    : isHardness
    ? [
        { featureEn: 'Breaking Force Range', featureAr: 'مجال قياس قوة الكسر (الصلابة)', val: '3 to 800 Newton (0.3 to 80 kp)' },
        { featureEn: 'Force Measurement Accuracy', featureAr: 'دقة خلايا استشعار القوة', val: '± 1 N (Class 0.5 Load Cell Calibrated)' },
        { featureEn: 'Multi-Parameter Capabilities', featureAr: 'الخصائص الفيزيائية المقاسة', val: 'Hardness, Diameter (0.5–35 mm), Thickness (0.5–18 mm), Weight' },
        { featureEn: 'Jaw Movement Modes', featureAr: 'أنماط حركة فك الكسر', val: 'Linear Force Increase (N/sec) or Linear Speed (mm/min)' },
        { featureEn: 'Analytical Balance Integration', featureAr: 'الربط مع الميزان التحليلي', val: 'Integrated Sartorius/Mettler 0.1 mg balance' },
        { featureEn: 'Automated Tablet Feeder', featureAr: 'نظام تغذية الأقراص الآلي', val: '12-to-24 station starwheel auto-separator' },
        { featureEn: 'Pharmacopeia & Data Integrity', featureAr: 'الامتثال للنزاهة والدساتير', val: 'USP <1217>, EP 2.9.8, FDA 21 CFR Part 11' },
      ]
    : isViscometer
    ? [
        { featureEn: 'Dynamic Viscosity Range', featureAr: 'مجال قياس اللزوجة الديناميكية', val: '1 to 100,000,000 mPa·s / cP (With Ultra-Low & Helipath)' },
        { featureEn: 'Spindle Rotational Speeds', featureAr: 'سرعات دوران المغزل (RPM)', val: '0.01 to 250 RPM (Continuous stepless brushless motor)' },
        { featureEn: 'Torque Sensor Accuracy', featureAr: 'دقة قياس عزم الدوران', val: '± 1.0% of full scale range, Repeatability ± 0.2%' },
        { featureEn: 'Spindle Geometries Provided', featureAr: 'أنواع وأشكال المرديات والمغازل', val: 'Standard Disc (LV/RV), Concentric Cylinder (DIN 53019), Cone-Plate' },
        { featureEn: 'Sample Temperature Control', featureAr: 'الضبط الحراري للعينة', val: 'Peltier Thermoelectric Cell (-20 °C to +150 °C, ±0.05 °C)' },
        { featureEn: 'Rheological Analysis Software', featureAr: 'برمجيات تحليل السلوك الريولوجي', val: 'Thixotropy, Yield Stress, Plasticity, Shear Rate curves' },
        { featureEn: 'Regulatory & Standards', featureAr: 'المطابقة للمواصفات الدولية', val: 'ASTM D2196, USP <912>, ISO 2555, DIN 53019' },
      ]
    : isParticleSize
    ? [
        { featureEn: 'Particle Measurement Range', featureAr: 'مجال قياس أحجام الجسيمات', val: '0.01 to 3,500 µm (Nanometer to Millimeter wideband)' },
        { featureEn: 'Laser Light Sources', featureAr: 'مصادر أشعة الليزر المتزامنة', val: 'Dual Wavelength: Red He-Ne (632.8 nm) + Blue Diode (405 nm)' },
        { featureEn: 'Light Scattering Theory', featureAr: 'النموذج الرياضي لحساب الحجم', val: 'Full Mie Scattering Theory & Fraunhofer Approximation' },
        { featureEn: 'Detector Array Architecture', featureAr: 'مصفوفة كواشف التشتت الضوئي', val: '128-channel logarithmic focal plane Si photodiodes' },
        { featureEn: 'Sample Dispersion Units', featureAr: 'وحدات تشتيت العينات الملحقة', val: 'Dry Powder Jet Disperser (0.1–4 bar) & Wet Solvent Recirculator' },
        { featureEn: 'Statistical Metrics Output', featureAr: 'المؤشرات الإحصائية الناتجة', val: 'Dv10, Dv50, Dv90, Span, Specific Surface Area (SSA)' },
        { featureEn: 'Standards & Compliance', featureAr: 'المطابقة للمعايير الدولية', val: 'ISO 13320:2020, USP <429>, EP 2.9.31, FDA 21 CFR 11' },
      ]
    : isDisintegration
    ? [
        { featureEn: 'Basket Stations Capacity', featureAr: 'عدد سلات الفحص المستقلة', val: '1 to 3 Baskets (6 tubes each, 18 samples simultaneous)' },
        { featureEn: 'Stroke Frequency & Height', featureAr: 'تردد ومسافة السكتة الترددية', val: '29 to 32 strokes/min, 55 ± 2 mm stroke amplitude' },
        { featureEn: 'Sieve Mesh Specification', featureAr: 'قياس فتحات المنخل الشبكي', val: '10-mesh stainless steel (1.8 to 2.2 mm opening, USP)' },
        { featureEn: 'Fluted Guiding Discs', featureAr: 'أقراص التوجيه المخددة المعتمدة', val: 'Transparent cylindrical USP fluted discs included' },
        { featureEn: 'Water Bath Temperature Control', featureAr: 'حرارة الحمام المائي الدقيقة', val: 'Ambient to 50 °C (Controlled to 37.0 ± 0.5 °C)' },
        { featureEn: 'Endpoint Detection Technology', featureAr: 'كشف نقطة التفكك النهائية', val: 'Automated Contact Sensing (Zero Operator Bias)' },
        { featureEn: 'Pharmacopeia Conformity', featureAr: 'المطابقة الدستورية', val: 'USP <701>, EP 2.9.1, JP, FDA 21 CFR Part 11' },
      ]
    : isFriability
    ? [
        { featureEn: 'Drum Test Stations', featureAr: 'عدد أسطوانات الاختبار', val: 'Dual Transparent Plexiglass Drums (Left & Right)' },
        { featureEn: 'Drum Geometry & Drop Height', featureAr: 'أبعاد الأسطوانة وارتفاع السقوط', val: 'Diameter 287 mm, Internal curved baffle with 156 mm drop height' },
        { featureEn: 'Drum Rotational Speed', featureAr: 'سرعة دوران الأسطوانة', val: '25 ± 1 RPM (Brushless digital motor with soft start/stop)' },
        { featureEn: 'Test Cycle Duration Modes', featureAr: 'أنماط إنهاء دورة الفحص', val: 'Pre-programmed 100 revolutions (USP) or timer mode (sec/min)' },
        { featureEn: 'Drum Tilting Angle (10°)', featureAr: 'إمكانية إمالة الأسطوانة بزاوية 10°', val: 'Adjustable 10° tilt for effervescent & oversized tablets' },
        { featureEn: 'Analytical Balance Hookup', featureAr: 'الربط الآلي مع الميزان الحساس', val: 'Direct weight capture with auto percentage weight loss calculation' },
        { featureEn: 'Pharmacopeia Conformity', featureAr: 'المطابقة الدستورية', val: 'USP <1216>, EP 2.9.7, JP, FDA 21 CFR Part 11' },
      ]
    : isDensity
    ? [
        { featureEn: 'Density Measuring Range', featureAr: 'مجال قياس الكثافة النوعية', val: '0.00000 to 3.00000 g/cm³ (True density)' },
        { featureEn: 'Density Resolution & Accuracy', featureAr: 'دقة وحساسية قياس الكثافة', val: 'Accuracy: ± 0.00005 g/cm³ | Repeatability: 0.00001 g/cm³' },
        { featureEn: 'Refractive Index (nD) Range', featureAr: 'مجال قياس معامل الانكسار', val: '1.30000 to 1.70000 nD (Brix 0 to 100%)' },
        { featureEn: 'Refractive Index Accuracy', featureAr: 'دقة قياس معامل الانكسار', val: '± 0.00002 nD (± 0.02% Brix accuracy)' },
        { featureEn: 'Thermostatic Peltier Control', featureAr: 'التحكم الحراري بيلتيير', val: '15 °C to 60 °C with dual PT100 sensors (± 0.02 °C)' },
        { featureEn: 'Viscosity Drift Compensation', featureAr: 'تعويض تأثير لزوجة العينة', val: 'Automatic real-time harmonic damping correction' },
        { featureEn: 'Standards & Compliance', featureAr: 'المطابقة للمواصفات الدولية', val: 'USP <841>, USP <831>, ASTM D4052, ISO 12185' },
      ]
    : isMelting
    ? [
        { featureEn: 'Temperature Measuring Range', featureAr: 'مجال درجات حرارة الانصهار', val: 'Ambient to 400.0 °C (PT1000 sensor calibrated)' },
        { featureEn: 'Heating Ramp Rate', featureAr: 'معدل التدرج والتسخين الحراري', val: '0.1 °C/min to 20.0 °C/min (Adjustable per pharmacopeia)' },
        { featureEn: 'Temperature Accuracy', featureAr: 'دقة تحديد درجة الحرارة', val: '± 0.2 °C at 100 °C, ± 0.5 °C at 300 °C' },
        { featureEn: 'Simultaneous Sample Capacity', featureAr: 'سعة العينات الشعرية المتزامنة', val: '3 Capillary tubes simultaneous testing (OD 1.4 mm)' },
        { featureEn: 'Optical Detection Camera', featureAr: 'كاميرا المراقبة البصرية الرقمية', val: 'CMOS high-definition video with 10x digital zoom' },
        { featureEn: 'Automatic Transition Points', featureAr: 'نقاط التحول الفيزيائي المسجلة', val: 'Collapse Point, Meniscus Point, Clear (Liquefaction) Point' },
        { featureEn: 'Pharmacopeia & Data Integrity', featureAr: 'الامتثال للنزاهة والدساتير', val: 'USP <741>, EP 2.2.14, JP, FDA 21 CFR Part 11' },
      ]
    : isMicroBalance
    ? [
        { featureEn: 'Readability & Scale Interval (d)', featureAr: 'دقة التفريق والحساسية (d)', val: '0.1 µg (0.0000001 g) / 1 µg ultra-micro range' },
        { featureEn: 'Maximum Capacity Range', featureAr: 'السعة القصوى المسموحة', val: '2.1 g to 21.0 g (NanoBloc EMFC)' },
        { featureEn: 'Repeatability Precision (s)', featureAr: 'تكرارية القياس والانحراف المعياري', val: 's ≤ 0.25 µg (MinWeigh USP <41> ~0.21 mg)' },
        { featureEn: 'Draft Shield Architecture', featureAr: 'هندسة حجرة العزل الهوائية', val: 'Dual-nested conductive glass chamber with motorized doors' },
        { featureEn: 'Weighing Pan Engineering', featureAr: 'تصميم كفة الوزن الميكروية', val: 'Ø 16–20 mm Titanium Grade 5 micro-mesh lattice pan' },
        { featureEn: 'Console Vibration Isolation', featureAr: 'عزل وحدة التحكم عن الاهتزازات', val: 'Physically decoupled touchscreen terminal via shielded cable' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'الامتثال الدستوري الدولي', val: 'USP <41>, USP <1251>, EP 2.1.7, FDA 21 CFR Part 11' },
      ]
    : isTopLoadingBalance
    ? [
        { featureEn: 'Readability & Scale Interval (d)', featureAr: 'دقة التفريق (d)', val: '1 mg (0.001 g) / 10 mg precision range' },
        { featureEn: 'Maximum Capacity Range', featureAr: 'السعة القصوى المسموحة', val: '6,200 g (6.2 kg) with full-range tare' },
        { featureEn: 'Weighing Pan Size & Alloy', featureAr: 'أبعاد ومادة كفة الوزن', val: '170 × 205 mm heavy-gauge AISI 316L stainless steel' },
        { featureEn: 'Ingress & Overload Protection', featureAr: 'حماية الغبار والتحميل الزائد', val: 'IP54 washdown chassis with 100 kg mechanical overload stop' },
        { featureEn: 'Stabilization Response Time', featureAr: 'زمن استقرار القراءة', val: '0.8 s fast settling under fume hood airflow' },
        { featureEn: 'Compendial Compliance', featureAr: 'المعايير الدستورية المعتمدة', val: 'USP <41>, USP <1251>, USP <711>, OIML Class II' },
      ]
    : isMoistureAnalyzer
    ? [
        { featureEn: 'Radiant Heating Source', featureAr: 'مصدر الإشعاع الحراري', val: 'Circular 400-Watt fast-response quartz halogen lamp' },
        { featureEn: 'Temperature Range & Sensor', featureAr: 'مجال الحرارة وحساس الضبط', val: '40 °C to 230 °C (±1 °C) via Pt1000 RTD probe' },
        { featureEn: 'Moisture Content Readability', featureAr: 'حساسية نسبة الرطوبة (% MC)', val: '0.001% MC (0.1 mg integrated EMFC balance)' },
        { featureEn: 'Sample Pan Diameter', featureAr: 'قطر طبق العينة', val: 'Ø 90 mm disposable ribbed aluminum pans' },
        { featureEn: 'Switch-Off Criteria Modes', featureAr: 'أوضاع إيقاف الفحص التلقائي', val: '5 automated Δm/Δt stop criteria + timed mode' },
        { featureEn: 'Regulatory Standards', featureAr: 'المطابقة الدستورية', val: 'USP <731> Loss on Drying, EP 2.2.32, AOAC' },
      ]
    : isGravimetricDiluter
    ? [
        { featureEn: 'Integrated EMFC Balance Readability', featureAr: 'حساسية خلية الوزن المدمجة', val: '0.01 mg (10 µg) / 0.1 mg up to 220 g' },
        { featureEn: 'Solid Powder Micro-Dosing', featureAr: 'مجال تلقيم المساحيق الصلبة', val: '0.1 mg to 5,000 mg via RFID sealed powder heads' },
        { featureEn: 'Solvent Dispensing Path', featureAr: 'مسار ضخ المذيبات الكيميائي', val: 'Virgin PTFE tubing, Chemraz seals, sapphire check valves' },
        { featureEn: 'Concentration Accuracy', featureAr: 'دقة التركيز النهائي المحقق', val: '< 0.05% deviation (density & purity compensated)' },
        { featureEn: 'Operator Containment Level', featureAr: 'مستوى احتواء المواد السمية', val: 'OEB 4 / OEB 5 (< 1 µg/m³ airborne exposure)' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'المعايير الدستورية المعتمدة', val: 'USP <41>, USP <1251>, ISO 8655, 21 CFR Part 11' },
      ]
    : isCalibrationWeights
    ? [
        { featureEn: 'Accuracy Class & Standard', featureAr: 'رتبة الدقة والمرجع الدولي', val: 'OIML R111-1 Class E1 / E2 & ASTM E617 Class 1' },
        { featureEn: 'Knob Weights Range (1-2-2-5)', featureAr: 'تسلسل الكتل الأسطوانية', val: '1 g to 200 g solid monolithic cylinder weights' },
        { featureEn: 'Fractional Micro-Weights Range', featureAr: 'تسلسل الكتل الملليغرامية', val: '1 mg to 500 mg polygonal & bent-wire NiCr/Al weights' },
        { featureEn: 'Reference Alloy Density', featureAr: 'كثافة السبيكة القياسية', val: 'ρ = 8000 ± 30 kg/m³ (Non-magnetic VAR austenitic steel)' },
        { featureEn: 'Magnetic Susceptibility', featureAr: 'النفاذية المغناطيسية', val: 'χ < 0.005 (E1) / < 0.02 (E2) zero EMFC interference' },
        { featureEn: 'Traceability & Certification', featureAr: 'الاعتماد والتتبع الميتورولوجي', val: 'ISO/IEC 17025 DAkkS / NIST Certificate (k=2, 95%)' },
      ]
    : isBalance
    ? [
        { featureEn: 'Readability / Verification Scale (d / e)', featureAr: 'حساسية وتفريق القراءة (d)', val: '0.1 mg (0.0001 g) / e = 1 mg' },
        { featureEn: 'Maximum Capacity Range', featureAr: 'السعة الوزنية القصوى', val: '220.0000 g (Continuous Full Tare Range)' },
        { featureEn: 'Repeatability Precision (Standard Deviation)', featureAr: 'تكرارية القياس والانحراف المعياري', val: 's ≤ 0.05 mg (at nominal load 200 g)' },
        { featureEn: 'Linearity Deviation Across Full Span', featureAr: 'الخطية وتماثل الاستجابة', val: '± 0.1 mg (Monolithic flexure cell)' },
        { featureEn: 'Typical Stabilization Response Time', featureAr: 'زمن استقرار القراءة الثابتة', val: '1.5 s (Digital IIR noise filtering)' },
        { featureEn: 'Internal Auto-Calibration Mechanism', featureAr: 'المعايرة الذاتية المؤتمتة', val: 'isoCAL / FACT motorized weights (ΔT = 1.5 K)' },
        { featureEn: 'Weighing Pan Dimensions & Material', featureAr: 'أبعاد ومواصفات كفة الوزن', val: 'Ø 90 mm Stainless Steel 316L with draft ring' },
        { featureEn: 'Pharmacopeial Standards & Minimum Weight', featureAr: 'المعايير الدستورية وأقل وزن مسموح', val: 'USP <41> (MinWeigh ~82 mg), USP <1251>, OIML R76' },
      ]
    : isFumeHood
    ? [
        { featureEn: 'Nominal Face Velocity', featureAr: 'سرعة السحب الاسمي للوجه', val: '0.50 m/s ± 10% (EN 14175-3)' },
        { featureEn: 'Sash Operational Opening Height', featureAr: 'ارتفاع فتحة الساش التشغيلي', val: '400 mm certified working stop (max 850 mm)' },
        { featureEn: 'Worktop Chemical Resistance', featureAr: 'مقاومة سطح العمل للكيماويات', val: 'Monolithic Epoxy Resin (Resistant to conc. HNO3/H2SO4/HF)' },
        { featureEn: 'Exhaust Aerodynamic Baffles', featureAr: 'حواجز التدفق الهوائي الخلفية', val: 'Triple slotted stratification baffles (heavy & light vapors)' },
        { featureEn: 'Airflow Monitoring System', featureAr: 'نظام مراقبة تدفق الهواء', val: 'Digital thermal mass flow sensor with 85 dB audible alert' },
        { featureEn: 'Exhaust Volumetric Flow Rate', featureAr: 'معدل التدفق الحجمي للعادم', val: '950 m³/h at 120 Pa static pressure' },
        { featureEn: 'Safety Standards & Certification', featureAr: 'معايير السلامة والاعتماد', val: 'EN 14175 Part 2-6, ASHRAE 110, OSHA 1910.1450' },
      ]
    : isCentrifuge
    ? [
        { featureEn: 'Maximum Rotational Speed (RPM)', featureAr: 'السرعة الدورانية القصوى', val: '15,000 RPM (stepless in 100 rpm increments)' },
        { featureEn: 'Maximum Centrifugal Field (RCF)', featureAr: 'قوة الطرد المركزي النسبية القصوى', val: '21,380 ×g' },
        { featureEn: 'Temperature Range & Stability', featureAr: 'مجال درجات الحرارة والاستقرار', val: '-10 °C to +40 °C (maintains 4 °C at max speed, ±1 °C)' },
        { featureEn: 'FastTemp Pre-Cooling Speed', featureAr: 'زمن التبريد المسبق السريع FastTemp', val: 'From 22 °C to 4 °C in under 8 minutes' },
        { featureEn: 'Rotor Options & Bio-Containment', featureAr: 'خيارات الروتور والعزل الحيوي', val: '24 × 1.5/2.0 mL fixed-angle with aerosol-tight lid' },
        { featureEn: 'Drive Motor & Sound Emission', featureAr: 'محرك الدوران ومستوى الضجيج', val: 'Maintenance-free brushless induction motor (< 54 dB)' },
        { featureEn: 'Imbalance Detection & Safety', featureAr: 'حساس عدم التوازن ونظام الأمان', val: 'Dynamic electronic imbalance cutoff & motorized lid lock' },
      ]
    : isRotaryEvaporator
    ? [
        { featureEn: 'Evaporating Flask Rotation Speed', featureAr: 'سرعة دوران دورق التبخير', val: '20 to 280 RPM (brushless digital drive)' },
        { featureEn: 'Heating Bath Temperature Range', featureAr: 'مجال درجات حرارة حمام التسخين', val: 'Ambient to 210 °C (oil / water compatible, ±1 °C)' },
        { featureEn: 'Condenser Cooling Surface Area', featureAr: 'مساحة سطح التكثيف الفعالة', val: '1500 cm² Borosilicate Glass 3.3 spiral coil' },
        { featureEn: 'Ultimate Vacuum Tightness', featureAr: 'إحكام التفريغ الهوائي الأقصى', val: '< 2 mbar (PTFE / FKM triple lip seal)' },
        { featureEn: 'Evaporation Rate Capacity', featureAr: 'معدل التبخير الحجمي (ماء / إيثانول)', val: '1.4 L/h (water) | 4.2 L/h (acetone/ethanol)' },
        { featureEn: 'Flask Joint Dimensions', featureAr: 'مقاسات وصلات الزجاج المعيارية', val: 'Vapor tube NS 29/32, receiving flask S35/20 spherical' },
        { featureEn: 'Motorized Lift Safety Feature', featureAr: 'نظام الرفع الآلي عند انقطاع التيار', val: 'Automatic motorized flask lift during power blackout' },
      ]
    : isUltrasonicBath
    ? [
        { featureEn: 'Ultrasonic Operating Frequency', featureAr: 'تردد الموجات فوق الصوتية', val: '37 kHz (deep cavitation) / 80 kHz (delicate sweep)' },
        { featureEn: 'Peak Ultrasonic HF Power', featureAr: 'قدرة التكهف الصوتية العظمى', val: '400 W Peak HF Power (160 W effective)' },
        { featureEn: 'Chamber Volume & Tank Material', featureAr: 'سعة ومادة حوض التكهف', val: '5.7 Liters (cavitation-resistant SUS304 stainless steel)' },
        { featureEn: 'Thermostatic Temperature Control', featureAr: 'الضبط والتحكم الحراري', val: '30 °C to 80 °C with dry-run overheat safety shutoff' },
        { featureEn: 'Degas & Pulse Operating Modes', featureAr: 'أنماط تفريغ الغازات والنبضات', val: 'Auto-Degas mode for mobile phases, Sweep for uniform field' },
        { featureEn: 'Tank Internal Dimensions', featureAr: 'أبعاد الحوض الداخلية الفعالة', val: '300 × 150 × 150 mm (L × W × D)' },
        { featureEn: 'Compliance & CE Certification', featureAr: 'المطابقة والمعايير القياسية', val: 'DIN EN 61010-1, CE, RoHS, ISO 9001' },
      ]
    : isSpeManifold
    ? [
        { featureEn: 'Sample Processing Throughput', featureAr: 'سعة معالجة العينات المتزامنة', val: '24 individual ports for simultaneous extraction' },
        { featureEn: 'Stopcock Valve Material & Design', featureAr: 'مادة وتصميم محابس التحكم بالتدفق', val: 'Chemical-inert PTFE stopcocks with stainless steel needles' },
        { featureEn: 'Vacuum Basin Block Construction', featureAr: 'مادة حوض التفريغ المركزي', val: 'Heavy-wall crystal-clear borosilicate glass' },
        { featureEn: 'Vacuum Gauge Range & Precision', featureAr: 'مجال مقياس التفريغ والدقة', val: '0 to -100 kPa (0 to -30 inHg) dual scale' },
        { featureEn: 'Vacuum Bleed & Release Valve', featureAr: 'صمام التنفيس وضبط الضغط الدقيق', val: 'Screw-type fine metering needle bleed valve' },
        { featureEn: 'Collection Vessel Compatibility', featureAr: 'توافق حوامل أنابيب التجميع', val: 'Adjustable rack for 10/12/16 mm test tubes & 1.5 mL vials' },
        { featureEn: 'Pharmacopeia Analytical Standard', featureAr: 'المطابقة المنهجية الدستورية', val: 'USP <621>, EPA Method 525.2, AOAC 2007.01 (QuEChERS)' },
      ]
    : isVortexMixer
    ? [
        { featureEn: 'Oscillation Speed Range', featureAr: 'مجال سرعة الاهتزاز المداري', val: '0 to 3000 RPM (stepless analog/digital regulation)' },
        { featureEn: 'Orbital Motion Diameter', featureAr: 'قطر المدار الاهتزازي الدوامي', val: '4.5 mm circular hydrodynamic vortex' },
        { featureEn: 'Operating Activation Modes', featureAr: 'أوضاع التشغيل والتفعيل', val: 'Touch-Start (pressure activated) & Continuous run mode' },
        { featureEn: 'Motor Drive System & Power', featureAr: 'محرك الدفع والاستطاعة', val: 'Shaded-pole AC motor with thermal overload protection (60 W)' },
        { featureEn: 'Housing Material & Vibration Absorption', featureAr: 'مادة الهيكل وامتصاص الاهتزاز', val: 'Heavy die-cast zinc base (3.8 kg) with silicon suction feet' },
        { featureEn: 'Head Attachment System', featureAr: 'رأس الخلط المرفق والتوافق', val: 'Chemical-resistant molded silicone cup head (Ø 26 mm)' },
        { featureEn: 'Ingress Protection & Rating', featureAr: 'درجة الحماية والعزل البيئي', val: 'IP 21 (splash-proof enclosure per DIN EN 60529)' },
      ]
    : isPhMeter
    ? [
        { featureEn: 'pH Measuring Range & Resolution', featureAr: 'مجال قياس ودقة الأس الهيدروجيني', val: '-2.000 to 20.000 pH (0.001 pH / ±0.002 accuracy)' },
        { featureEn: 'mV / ORP Redox Range', featureAr: 'مجال الجهد الكهربائي mV / ORP', val: '± 2000.0 mV (0.1 mV resolution)' },
        { featureEn: 'Input Electrometer Impedance', featureAr: 'ممانعة مدخل الإلكترومتر', val: '> 10¹² Ω FET stage via gold coaxial BNC' },
        { featureEn: 'Temperature Sensor & Range', featureAr: 'حساس الحرارة والتعويض ATC', val: 'Pt1000 Class A / NTC 30 kΩ (-5.0 to +105.0 °C, ±0.1 °C)' },
        { featureEn: 'Electrode Architecture', featureAr: 'نوع القطب المرجعي والغشاء', val: 'Lithia-Silicate Low-Na Glass + Double-Junction Ag/AgCl' },
        { featureEn: 'GLP Slope & Offset Limits', featureAr: 'حدود القبول في المعايرة GLP', val: 'Slope 95.0–102.0% (-56.2 to -60.3 mV/pH) | Zero ±15 mV' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <791>, Ph. Eur. 2.2.3, ISO 10523, FDA 21 CFR Part 11' },
      ]
    : isConductivityMeter
    ? [
        { featureEn: 'Conductivity Range (Auto)', featureAr: 'مجال التوصيلية الكهربائية', val: '0.001 µS/cm to 1,000 mS/cm (Auto-ranging AC)' },
        { featureEn: 'Resistivity & Water Purity', featureAr: 'المقاومة النوعية والمياه النقية', val: 'Up to 18.2 MΩ·cm (0.055 µS/cm at 25.0 °C)' },
        { featureEn: 'TDS & Salinity Modes', featureAr: 'وضع الأملاح الكلية والملوحة', val: 'TDS 0.01 mg/L – 500 g/L (0.40–1.00 factor) | 0–80 PSU' },
        { featureEn: 'Cell Configurations', featureAr: 'أنواع الخلايا الملحقة', val: '2-Pole Titanium WFI (K=0.01/0.1) & 4-Pole Pt/Carbon (K=1.0)' },
        { featureEn: 'Temperature Sensor Accuracy', featureAr: 'دقة مسبار الحرارة الدستورية', val: '± 0.1 °C (Embedded Pt1000 IEC 60751 Class AA)' },
        { featureEn: 'Electronic Meter Precision', featureAr: 'دقة الدارة الإلكترونية', val: '± 0.1 µS/cm or ± 0.5% (Shunt resistor verified)' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <645> Stages 1–3, Ph. Eur. 2.2.38, ISO 7888, ASTM D1125' },
      ]
    : isIseMeter
    ? [
        { featureEn: 'Ionic Concentration Range', featureAr: 'مجال قياس التراكيز الأيونية', val: '10⁻⁶ M to 1.0 M (mg/L, ppm, ppb, mol/L, % w/v)' },
        { featureEn: 'Supported ISE Membranes', featureAr: 'أنواع الأغشية الانتقائية', val: 'Solid-State LaF₃/Ag₂S, PVC Ionophore, ePTFE Gas Probe' },
        { featureEn: 'Dual-BNC Input Impedance', featureAr: 'ممانعة المدخل ودقة الفولت', val: '> 10¹³ Ω differential input | ±2000.0 mV (0.01 mV res)' },
        { featureEn: 'Reference Bridge System', featureAr: 'القطب المرجعي والجسر الملحي', val: 'Double-Junction Sleeve Ref (1 M KNO₃, NH₄NO₃, LiOAc)' },
        { featureEn: 'Quantification Algorithms', featureAr: 'طرق الحساب المبرمجة', val: 'Direct Log, Non-Linear Low-Level, Known/Sample Add, Gran Plot' },
        { featureEn: 'TISAB Mixing Platform', featureAr: 'منصة التحريك وتثبيت القوة', val: 'Constant-speed 200–1200 RPM non-heating stirrer (< 0.1 °C drift)' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'Ph. Eur. 2.2.36, ASTM D1179, ISO 10359, FDA 21 CFR Part 11' },
      ]
    : isTocAnalyzer
    ? [
        { featureEn: 'TOC Detection & Range', featureAr: 'حد الكشف والمدى الخطي', val: '0.03 ppb (LOD) to 50,000 ppb (50 ppm C)' },
        { featureEn: 'Oxidation Reactor Architecture', featureAr: 'مفاعل الأكسدة الضوئية الكيميائية', val: 'Suprasil UV Quartz Spiral (185/254 nm) + 15% Na₂S₂O₈' },
        { featureEn: 'CO₂ Gas Separation & Detector', featureAr: 'تقنية الفصل الغشائي والكشف', val: '50 µm Hydrophobic ePTFE Membrane + Differential Ti Cells' },
        { featureEn: 'Inorganic Carbon (IC) Modes', featureAr: 'معالجة الكربون غير العضوي', val: 'Differential (TC − IC) & H₃PO₄ Acid-Sparge NPOC' },
        { featureEn: 'Autosampler & Vial Integrity', featureAr: 'نظام السحب الآلي والقوارير', val: '40–64 pos rotary carousel (40 mL <10 ppb PTFE-septum vials)' },
        { featureEn: 'System Suitability Recovery', featureAr: 'استرجاع صلاحية النظام SST', val: '85% – 115% (0.50 mg C/L Sucrose vs. 1,4-Benzoquinone)' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <643>, Ph. Eur. 2.2.44, JP 2.59, FDA 21 CFR Part 11' },
      ]
    : isDissolvedOxygen
    ? [
        { featureEn: 'DO Concentration & Saturation', featureAr: 'مدى الأكسجين المذاب والتشبع', val: '0.00 to 50.00 mg/L (0.0 – 500.0% Air Saturation)' },
        { featureEn: 'Optical Sensing Chemistry', featureAr: 'التقنية البصرية للاستشعار', val: 'Pt-Porphyrin Luminophore Lifetime Quenching (470/650 nm)' },
        { featureEn: 'Secondary Probe Compatibility', featureAr: 'دعم المسبار القطبي الثانوي', val: 'Clark Amperometric Au/Ag Cell (-680 mV, 25 µm PTFE)' },
        { featureEn: 'Flow / Stirring Requirement', featureAr: 'متطلبات سرعة التدفق والتحريك', val: '0.00 cm/s Static Zero-Flow (LDO) | ≥15 cm/s (Clark)' },
        { featureEn: 'Barometric & Salinity Comp', featureAr: 'التعويض البارومتري والملحي', val: 'Integrated MEMS 450–1,100 hPa + 0.0–70.0 ppt Weiss eq.' },
        { featureEn: 'BOD₅ Laboratory Integration', featureAr: 'تجهيزات اختبار BOD₅ المخبري', val: 'Self-sealing tapered collar for 300 mL Wheaton BOD bottles' },
        { featureEn: 'International Compliance', featureAr: 'المعايير الدولية المعتمدة', val: 'ISO 17289, ISO 5814, ASTM D888, Standard Methods 4500-O' },
      ]
    : isWaterBath
    ? [
        { featureEn: 'Temperature Range & Stability', featureAr: 'المجال والثبات الحراري', val: 'Ambient +5 to 99.9 °C (25.00 ± 0.02 °C DIN 12876)' },
        { featureEn: 'Display & Control Resolution', featureAr: 'دقة الضبط والعرض الرقمي', val: '0.01 °C Adaptive PID w/ 2-Pt Offset Calibration' },
        { featureEn: 'Tank Capacity & Metallurgy', featureAr: 'سعة الحوض ومعدن التصنيع', val: '12 L Deep-Drawn Seamless AISI 316L + PU Insulation' },
        { featureEn: 'Immersion Heater & Tray', featureAr: 'ملف التسخين والصينية المغمورة', val: '1,200 W Incoloy 825 Coil + Perforated 316L Flask Tray' },
        { featureEn: 'Circulation & Lid Architecture', featureAr: 'التدوير الهيدروليكي والغطاء', val: '12 L/min PPS Impeller + Hinged Polycarbonate Gable Lid' },
        { featureEn: 'RTD Sensor & Safety Class', featureAr: 'مسبار الحرارة ومستوى الأمان', val: 'Duplex Class AA Pt100 + DIN 12876 Class III (FL) Cutoff' },
        { featureEn: 'Compendial Reference Role', featureAr: 'الامتثال الدستوري المخبري', val: 'USP <791> pH, USP <645> Stage 2, ISO 17025 Metrology' },
      ]
    : isIchClimaticChamber
    ? [
        { featureEn: 'ICH Q1A(R2) Storage Conditions', featureAr: 'شروط الثبات القياسية ICH', val: '25°C/60% RH • 30°C/65% RH • 30°C/75% RH • 40°C/75% RH' },
        { featureEn: 'Temperature Range & Stability', featureAr: 'مدى الحرارة وثبات الضبط', val: '+10.0 to +60.0 °C (±0.2 °C temporal, <±0.5 °C spatial)' },
        { featureEn: 'Relative Humidity Control', featureAr: 'نطاق وثبات الرطوبة النسبية', val: '20% to 90% RH (±1.5% temporal, <±2.0% spatial)' },
        { featureEn: 'Chamber Liner & Insulation', featureAr: 'مادة البطانة الداخلية والعزل', val: 'Electropolished AISI 316L + 80 mm CFC-Free PU Foam' },
        { featureEn: 'Humidification & Water Spec', featureAr: 'نظام الترطيب ونقاوة الماء', val: 'Ultrasonic/Steam DI Humidifier (<5 µS/cm Type II feed)' },
        { featureEn: 'Airflow & Shelf Metallurgy', featureAr: 'تدفق الهواء ومعدن الأرفف', val: 'Horizontal Laminar Plenum + Perforated AISI 316L Trays' },
        { featureEn: 'Compliance & Audit Logging', featureAr: 'الامتثال الدستوري والتوثيق', val: 'ICH Q1A(R2), USP <1150>, WHO TRS 1010, FDA 21 CFR Part 11' },
      ]
    : isPhotostabilityChamber
    ? [
        { featureEn: 'Regulatory Protocol Standard', featureAr: 'البروتوكول التنظيمي القياسي', val: 'ICH Q1B Option 2 (Simultaneous / Sequential Dual Source)' },
        { featureEn: 'Near-UV Illumination Source', featureAr: 'مصدر الأشعة فوق البنفسجية القريبة', val: '320–400 nm Fluorescent Bank (≥ 200 W·h/m² Integrated)' },
        { featureEn: 'Visible Daylight Illumination', featureAr: 'مصدر الضوء الأبيض المرئي', val: 'D65 Cool White Bank (≥ 1.2 Million lux·h Integrated)' },
        { featureEn: 'Dosimetry & Auto-Shutoff', featureAr: 'أجهزة القياس والإيقاف الآلي', val: 'NIST-Calibrated UV Radiometer + Cosine Photopic Luxmeter' },
        { featureEn: 'Chemical Actinometry Check', featureAr: 'التحقق الكيميائي بالأكتينومتري', val: '2% w/v Quinine HCl in 1 cm Quartz Cell (ΔA400 ≥ 0.50)' },
        { featureEn: 'Thermal & Operator Protection', featureAr: 'العزل الحراري وأمان المشغل', val: '25.0 ± 1.0 °C Jacket + Amber UV-400 Glass & Door Interlock' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'المعايير الدستورية المعتمدة', val: 'ICH Q1B, ISO 10977, ISO 18916, FDA 21 CFR Part 11' },
      ]
    : isThermalCyclingChamber
    ? [
        { featureEn: 'Operating Temperature Range', featureAr: 'المجال الحراري التشغيلي', val: '−20.0 °C to +60.0 °C (±0.3 °C temporal stability)' },
        { featureEn: 'Controlled Thermal Ramp Rate', featureAr: 'معدل التدرج الحراري المبرمج', val: 'Up to 1.5 °C/min (3–6 Freeze-Thaw 24–48 h Cycles)' },
        { featureEn: 'Refrigeration & Heater Core', featureAr: 'منظومة التبريد والتسخين', val: 'Low-GWP Compressor + Finned Incoloy/NiCr Heater Bank' },
        { featureEn: 'Door Sealing & Frost Control', featureAr: 'إحكام الباب ومنع التجمد', val: 'Triple-Lip Platinum-Cured Silicone + Heated Perimeter Frame' },
        { featureEn: 'Product Core Surrogate Probe', featureAr: 'مسبار قلب المنتج المرجعي', val: 'Flexible Class A Pt100 in Glycerol Vial + USP <1079> MKT' },
        { featureEn: 'Rack Construction & Load', featureAr: 'تصميم الأرفف وسعة التحميل', val: 'Epoxy-Coated 316L Cryo Wire Racks (45 kg / Shelf)' },
        { featureEn: 'Regulatory & Transit Standards', featureAr: 'المعايير التنظيمية وسلسلة التبريد', val: 'ICH Q5C, ICH Q1A Excursion, USP <1079>, ISTA 7D' },
      ]
    : isDumasAnalyzer
    ? [
        { featureEn: 'Combustion Furnace Temperature', featureAr: 'درجة حرارة فرن الاحتراق', val: '950 °C – 1050 °C (Pure O₂ Quartz Reactor)' },
        { featureEn: 'Reduction Column Catalyst', featureAr: 'عمود الاختزال النحاسي', val: 'Electrolytic Copper Turnings at 650 °C' },
        { featureEn: 'Nitrogen Measuring Range', featureAr: 'نطاق قياس النيتروجين', val: '0.002 to 200 mg N (0.01% – 100% N)' },
        { featureEn: 'Precision & Cycle Time', featureAr: 'التكرارية وزمن العينة', val: '< 0.5% RSD on EDTA • 3.5 – 4.5 min/sample' },
        { featureEn: 'Detector & Carrier Gas', featureAr: 'الكاشف وغاز الحمل', val: 'Dual-Channel Wheatstone TCD • UHP He 99.999%' },
        { featureEn: 'Autosampler & Protein Factors', featureAr: 'الملقم الآلي وعامل التحويل', val: '60 / 120 Tin Capsules • Jones Factors (6.25 / 6.38)' },
        { featureEn: 'Compendial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <1057>, EP 2.5.33, AOAC 990.03, ISO 16634' },
      ]
    : isKjeldahlSystem
    ? [
        { featureEn: 'Digestion Block Capacity & Temp', featureAr: 'سعة وحرارة بلوك الهضم', val: '20-Position Anodized Al Block (50 – 450 °C)' },
        { featureEn: 'Fume Extraction & Scrubber', featureAr: 'سحب وغسيل الأبخرة الحمضية', val: 'Water Condenser + 15% NaOH Trap inside Fume Hood' },
        { featureEn: 'Steam Generator Output', featureAr: 'قدرة مولد البخار الآلي', val: 'Variable 10 – 100% Steam (Boiler Auto-Refill)' },
        { featureEn: 'Reagent Dosing Pumps', featureAr: 'مضخات الجرعات القلوية', val: 'Chemical-Resistant PTFE H₂O, 40% NaOH, H₃BO₃' },
        { featureEn: 'Ammonium Sulfate Recovery', featureAr: 'كفاءة الاسترداد القياسية', val: '≥ 99.5% Recovery (RSD < 1.0%)' },
        { featureEn: 'Distillation Time per Tube', featureAr: 'زمن التقطير لكل أنبوب', val: '3 – 4 minutes per 250 mL Digestion Tube' },
        { featureEn: 'Compendial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <461>, EP 2.5.9, AOAC 984.13, ISO 5663' },
      ]
    : isMuffleFurnace
    ? [
        { featureEn: 'Operating Thermal Range', featureAr: 'المدى الحراري التشغيلي', val: 'Ambient to 1200 °C Continuous Muffle Operation' },
        { featureEn: 'USP <281> Sulfated Ash Zone', featureAr: 'نقطة اختبار USP <281>', val: '600 ± 50 °C (±1 °C Stability, ±5 °C Uniformity)' },
        { featureEn: 'Chamber Insulation & Elements', featureAr: 'العزل وملفات التسخين', val: 'Alumina Ceramic Fiber + SiC-Sheathed Kanthal Coils' },
        { featureEn: 'Thermocouple & Ramp Control', featureAr: 'المزدوجة والبرمجة الحرارية', val: 'Type K/S Probe + 16-Segment Ramp/Dwell PID' },
        { featureEn: 'Constant Mass Criterion', featureAr: 'معيار ثبات الوزن الدستوري', val: 'Crucible Δm ≤ 0.5 mg between 30-min ignitions' },
        { featureEn: 'Safety Interlock & Exhaust', featureAr: 'حماية الباب والمدخنة', val: 'Door Power Cut-off Micro-Switch + Rear Exhaust Flue' },
        { featureEn: 'Compendial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <281>, EP 2.4.14, USP <733>, USP <561>' },
      ]
    : isMicrowaveDigester
    ? [
        { featureEn: 'Microwave Power & Frequency', featureAr: 'قدرة الميكروويف والتردد', val: '1600 – 1800 W Dual Magnetron (2.45 GHz)' },
        { featureEn: 'Max Operating Envelope', featureAr: 'حدود الحرارة والضغط', val: 'Up to 260 °C and 60 bar (100 bar Vessel Burst)' },
        { featureEn: 'Vessel Liner & Sleeve Matrix', featureAr: 'مادة الأوعية والأغلفة', val: '12–24× Virgin TFM-PTFE Liners in PEEK Shields' },
        { featureEn: 'Sensor Monitoring Array', featureAr: 'منظومة الحساسات المزدوجة', val: 'Bottom IR All-Vessel Scan + Internal Fiber-Optic' },
        { featureEn: 'Cavity Armor & Venting', featureAr: 'تحصين التجويف والتبريد', val: 'PTFE-Coated 316L Steel + Self-Resealing Venting' },
        { featureEn: 'Volatile Metal Retention', featureAr: 'الاحتفاظ بالعناصر المتطايرة', val: '> 95% Recovery for As, Cd, Hg, Pb prior to ICP-MS' },
        { featureEn: 'Compendial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <233>, ICH Q3D, EP 2.4.20, EPA 3052' },
      ]
    : isPharmaRefrigerator
    ? [
        { featureEn: 'Controlled Temperature Range', featureAr: 'مدى التبريد الدستوري', val: '2.0 °C to 8.0 °C (Target 5.0 ± 1.0 °C)' },
        { featureEn: 'Core Temperature Probe', featureAr: 'مسبار قلب المنتج المرجعي', val: 'Class A Pt100 in 50/50 Glycerol Surrogate Vial' },
        { featureEn: 'Spatial Thermal Mapping', featureAr: 'التخطيط الحراري للمقصورة', val: '9-Point IQ/OQ Empty & Loaded Uniformity ≤ ±1.5 °C' },
        { featureEn: 'Telemetry & Power Backup', featureAr: 'المراقبة والبطارية الاحتياطية', val: '21 CFR Part 11 MKT Logger + 72 h Alarm Battery' },
        { featureEn: 'Airflow & Frost Control', featureAr: 'توزيع الهواء ومنع الصقيع', val: 'EC Forced-Air Curtain + Off-Cycle Defrost Guard' },
        { featureEn: 'Door Construction & Security', featureAr: 'إحكام الباب والقفل', val: 'Heated Triple-Pane Glass + Keyed Interlock & Buzzer' },
        { featureEn: 'Regulatory Compliance', featureAr: 'الامتثال التنظيمي الدوائي', val: 'USP <1079>, USP <659>, WHO TRS 961, ICH Q5C' },
      ]
    : isIrThermometer
    ? [
        { featureEn: 'Infrared Measurement Span', featureAr: 'مجال القياس الحراري IR', val: '−50.0 °C to +500.0 °C (8–14 µm Spectral Band)' },
        { featureEn: 'Cold-Chain Accuracy', featureAr: 'الدقة في نطاق سلسلة التبريد', val: '±0.5 °C across −10 °C to +30 °C Range' },
        { featureEn: 'Optical Resolution (D:S)', featureAr: 'النسبة البصرية (مسافة:بقعة)', val: '50:1 Coaxial Dual-Laser Spot Framing (Class II)' },
        { featureEn: 'Adjustable Surface Emissivity', featureAr: 'تعديل معامل الانبعاثية ε', val: '0.10 to 1.00 in 0.01 Increments (Preset 0.95 Matte)' },
        { featureEn: 'Response Time & Display', featureAr: 'زمن الاستجابة والشاشة', val: '< 500 ms Backlit Color LCD w/ Hi/Lo Excursion Alert' },
        { featureEn: 'Contact Reference Probe', featureAr: 'التحقق التلامسي المدمج', val: 'Standard Type-K Thermocouple Verification Socket' },
        { featureEn: 'Compendial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <1079>, USP <659>, ASTM E2847, WHO PQS' },
      ]
    : isVacuumDesiccator
    ? [
        { featureEn: 'Chamber Construction', featureAr: 'مادة بناء المجفف', val: 'Heavy-Wall 3.3 Borosilicate Glass (Implosion Rated)' },
        { featureEn: 'Maximum Vacuum Rating', featureAr: 'أقصى تفريغ تشغيلي آمن', val: 'Down to ≤ 10 mbar (Grease-Sealed Ground Flange)' },
        { featureEn: 'Headspace Relative Humidity', featureAr: 'الرطوبة النسبية الداخلية', val: '< 2.0% RH with Regenerable Indicating Silica Gel' },
        { featureEn: 'Stopcock & Vacuum Gauge', featureAr: 'صمام التفريغ والعداد', val: '3-Way Precision Bleed PTFE Valve + Vacuum Dial' },
        { featureEn: 'Internal Specimen Plate', featureAr: 'القرص الداعم للعينات', val: 'Perforated Glazed Porcelain Platform (240–300 mm)' },
        { featureEn: 'Constant-Weight Criterion', featureAr: 'معيار ثبات الوزن الدستوري', val: 'Crucible Δm ≤ 0.5 mg Cooling & USP RS Storage' },
        { featureEn: 'Compendial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <731>, USP <281>, USP <11>, EP 2.2.32' },
      ]
    : isAntistaticIonizer
    ? [
        { featureEn: 'Ionization Technology', featureAr: 'تقنية التأيين ثنائية القطب', val: 'High-Frequency Bipolar AC Corona Discharge' },
        { featureEn: 'Static Decay Time', featureAr: 'زمن تفريغ الشحنات', val: '±5000 V to ±50 V in ≤ 1.5 Seconds (at 10 cm)' },
        { featureEn: 'Ion Balance Offset Voltage', featureAr: 'جهد إزاحة توازن الأيونات', val: 'Within ±10 V (Eliminates Secondary Charging)' },
        { featureEn: 'Balance Draft Interference', featureAr: 'التوافق مع الموازين الحساسة', val: 'Turbulence-Free Convection Safe to 0.1 µg Readability' },
        { featureEn: 'Emitter Electrode Material', featureAr: 'مادة إبر التفريغ الكهربائي', val: 'Pure Tungsten Needles (Detachable & Cleanable)' },
        { featureEn: 'Activation & Maintenance', featureAr: 'مستشعر التفعيل والصيانة', val: 'Hands-Free IR Proximity Trigger + Fault LED' },
        { featureEn: 'Compendial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <41>, USP <1251>, ANSI/ESD STM3.1' },
      ]
    : isThermoHygrometer
    ? [
        { featureEn: 'Temperature Accuracy & Sensor', featureAr: 'دقة الحرارة والحساس', val: '0.0 °C to 50.0 °C (±0.1 °C NIST Class A Pt100)' },
        { featureEn: 'Relative Humidity Precision', featureAr: 'دقة الرطوبة النسبية', val: '10% – 90% RH (±1.5% RH Capacitive Polymer)' },
        { featureEn: 'Barometric Pressure Range', featureAr: 'مجال الضغط الجوي للطفو', val: '500 to 1100 hPa (±0.5 hPa MEMS Barometer)' },
        { featureEn: 'Computed Environmental Engine', featureAr: 'المحرك الحسابي الفيزيائي', val: 'Real-Time CIPM Air Density ρ_a & Dew Point Td' },
        { featureEn: 'Balance Room Control Limits', featureAr: 'حدود غرفة الموازين القياسية', val: '20 ± 2 °C & 45% – 55% RH Anti-Static Band' },
        { featureEn: 'Data Memory & Traceability', featureAr: 'الذاكرة وسلسلة المعايرة', val: '50,000-Pt Buffer + Annual ISO/IEC 17025 Certificate' },
        { featureEn: 'Compendial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <1251>, USP <41>, OIML R111, EURAMET cg-18' },
      ]
    : isGasGenerator
    ? [
        { featureEn: 'PEM Hydrogen Output Purity', featureAr: 'نقاوة الهيدروجين PEM', val: '> 99.9999% H₂ (−65 °C Dew Point, up to 11 bar)' },
        { featureEn: 'PSA Nitrogen Output Purity', featureAr: 'نقاوة النيتروجين PSA', val: '> 99.999% N₂ (< 5 ppm O₂, Dual CMS Columns)' },
        { featureEn: 'Catalytic Zero-Air Quality', featureAr: 'جودة الهواء الصفري الحفزي', val: '< 0.05 – 0.1 ppm THC via 400 °C Pd/Pt Catalyst' },
        { featureEn: 'Feed Water Requirement', featureAr: 'مواصفة ماء التغذية لخلية PEM', val: 'ASTM Type II Deionized Water (< 1.0 µS/cm Guard)' },
        { featureEn: 'Stored Hydrogen Safety Volume', featureAr: 'حجم الغاز المخزن الداخلي', val: '< 50 mL Active Hold-Up + Auto Pressure-Decay Shutdown' },
        { featureEn: 'Flow Capacity & Pressure', featureAr: 'سعة التدفق وضغط الخط', val: 'Up to 500 mL/min H₂ | 5 L/min N₂ | 3 L/min Zero-Air' },
        { featureEn: 'Regulatory & Lab Safety', featureAr: 'الامتثال للسلامة والدساتير', val: 'USP <467>, USP <621>, NFPA 45, ISO 17025' },
      ]
    : isWeightVariationBalance
    ? [
        { featureEn: 'Readability & Scale Interval (d)', featureAr: 'حساسية وتفريق القراءة (d)', val: '0.1 mg (0.0001 g) Monolithic EMFC' },
        { featureEn: 'Compendial Batch Protocol', featureAr: 'بروتوكول الفحص الدستوري', val: '20-Unit Tablet/Capsule Mean, AV & %RSD' },
        { featureEn: 'Pharmacopeial Uniformity Limits', featureAr: 'حدود التفاوت الدستورية', val: '±10% (<130 mg), ±7.5% (130–324 mg), ±5% (>324 mg)' },
        { featureEn: 'Stabilization Time', featureAr: 'زمن استقرار القراءة', val: '0.8 s IPC Rapid Weighing Filter' },
        { featureEn: 'Data & Turret Traceability', featureAr: 'التوثيق وربط خطوط الإنتاج', val: 'Barcode Press Turret ID + 21 CFR Part 11 LIMS' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <905>, USP <41>, Ph. Eur. 2.9.5' },
      ]
    : isMediaDegasser
    ? [
        { featureEn: 'Dissolved Oxygen Reduction', featureAr: 'خفض الأكسجين المنحل', val: '< 4.0 ppm Residual DO (Vacuum + Heat)' },
        { featureEn: 'Pre-Heating Temperature Control', featureAr: 'ضبط تسخين الوسط', val: '25.0 °C to 45.0 °C (37.0 ± 0.5 °C Target)' },
        { featureEn: 'Dispensing Volume Accuracy', featureAr: 'دقة التوزيع الحجمي', val: '± 0.5% across 250 – 1,000 mL Vessels' },
        { featureEn: 'Vacuum Cavitation Level', featureAr: 'درجة التفريغ الهوائي', val: '200 mbar Regulated Oil-Free Diaphragm' },
        { featureEn: 'Media Chemical Compatibility', featureAr: 'توافق الأوساط الكيميائية', val: '0.1 N HCl, Phosphate/Acetate Buffers, SLS/SDS' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <1092>, USP <711>, EP 2.9.3' },
      ]
    : isPolarimeter
    ? [
        { featureEn: 'Measuring Wavelength', featureAr: 'الطول الموجي المعتمد', val: '589.44 nm Sodium D-Line (LED + Interference Filter)' },
        { featureEn: 'Optical Rotation Span & Accuracy', featureAr: 'مدى ودقة الدوران البصري', val: '± 89.99° Arc | Accuracy ± 0.002° (± 0.01°Z)' },
        { featureEn: 'Thermostatic Sample Control', featureAr: 'التحكم الحراري بالخلية', val: 'Built-In Peltier 15–40 °C (20.0 ± 0.05 °C)' },
        { featureEn: 'Sample Polarimeter Tubes', featureAr: 'أنابيب القياس المتوافقة', val: '100 mm & 200 mm Stainless/Borosilicate Micro-Cells' },
        { featureEn: 'Calibration Reference Standard', featureAr: 'معيار التحقق الدوري', val: 'Traceable Quartz Control Plates (USP <781>)' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <781>, Ph. Eur. 2.2.7, ICUMSA, 21 CFR Part 11' },
      ]
    : isTappedDensitySieve
    ? [
        { featureEn: 'Tapped Density Stroke Specs', featureAr: 'مواصفات سكتة الكثافة المطروقة', val: '3.0 mm (250/min) & 14.0 mm (300/min) Dual Cam' },
        { featureEn: 'Graduated Glass Cylinders', featureAr: 'الأسطوانات المدرجة القياسية', val: '100 mL & 250 mL Borosilicate Cylinders' },
        { featureEn: 'Computed Flowability Metrics', featureAr: 'مؤشرات الانسيابية المحسوبة', val: 'Bulk Density, Tapped Density, Hausner Ratio, Carr Index' },
        { featureEn: '3D Sieve Amplitude & Range', featureAr: 'سعة وتردد المناخل 3D', val: '0.2 – 3.0 mm Digital Amplitude | 20 µm – 63 mm' },
        { featureEn: 'Sieve Certification Standard', featureAr: 'معيار المناخل الشبكية', val: 'ISO 3310-1 / ASTM E11 Woven Stainless Mesh' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <616>, USP <786>, USP <1174>, Ph. Eur. 2.9.34' },
      ]
    : isVacuumLeakTester
    ? [
        { featureEn: 'Regulated Vacuum Span', featureAr: 'مدى ضغط التفريغ المنظم', val: '0 to -850 mbar (-85 kPa) Digital Gauge' },
        { featureEn: 'Chamber Construction', featureAr: 'مادة وهيكل الحجرة', val: '20 mm Optical Cast Acrylic (PMMA) + Silicone Seal' },
        { featureEn: 'Dye Tracer Formulation', featureAr: 'محلول كشف التسرب بالصبغة', val: '0.1% w/v Methylene Blue Aqueous Test Bath' },
        { featureEn: 'Vacuum Hold & Vent Timing', featureAr: 'مؤقت الثبات والتنفيس', val: '1 to 30 min Programmable Hold + Controlled Needle Vent' },
        { featureEn: 'Tested Packaging Formats', featureAr: 'العبوات المفحوصة', val: 'Alu-PVC / Alu-Alu Blisters, Foil Pouches, Ampoules & Vials' },
        { featureEn: 'Pharmacopeial Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <1207>, ASTM D3078, EP 3.2' },
      ]
    : isCbcHematology
    ? [
        { featureEn: 'Differential Principle', featureAr: 'مبدأ التفريق الخلوي', val: 'Semiconductor Laser Flow Cytometry + Coulter Impedance' },
        { featureEn: 'Reported Hematology Panel', featureAr: 'مؤشرات الفحص المقاسة', val: '29 Parameters (WBC 5-Diff, RBC, HGB, HCT, MCV, PLT, RDW)' },
        { featureEn: 'Sample Volume & Throughput', featureAr: 'حجم العينة والإنتاجية', val: '20 µL K₂EDTA Whole Blood | 60–90 Samples/Hour' },
        { featureEn: 'Hemoglobin Method', featureAr: 'طريقة قياس الهيموغلوبين', val: 'Cyanide-Free SLS Colorimetry at 555 nm' },
        { featureEn: 'Biosafety Aspiration Mode', featureAr: 'نمط السحب الآمن حيويّاً', val: 'Closed-Tube Cap-Piercing + Automated Needle Rinse' },
        { featureEn: 'Clinical & Quality Standards', featureAr: 'المعايير السريرية المعتمدة', val: 'ISO 15189, CLSI H20-A2, Westgard 3-Level Tri-QC' },
      ]
    : isCoagulationAnalyzer
    ? [
        { featureEn: 'Detection Channels & Wavelengths', featureAr: 'قنوات وأطوال موجة الكشف', val: '660 nm Clotting, 405 nm Chromogenic, 575/800 nm Immuno' },
        { featureEn: 'Core Hemostasis Assay Panel', featureAr: 'فحوصات شلال التخثر', val: 'PT / INR, aPTT, Thrombin Time, Fibrinogen (Clauss), D-Dimer' },
        { featureEn: 'Incubation & Reagent Cooling', featureAr: 'ضبط حرارة التفاعل والكواشف', val: '37.0 ± 0.1 °C Reaction Deck + 15 °C Reagent Carousel' },
        { featureEn: 'Pre-Analytical HIL Check', featureAr: 'كشف تداخلات البلازما', val: 'Automated Lipemia, Icterus & Hemolysis Wavelength Switch' },
        { featureEn: 'Throughput & STAT Priority', featureAr: 'معدل الإنتاجية والطوارئ', val: '120–180 PT/Hour | Immediate STAT Interruption' },
        { featureEn: 'Clinical & Quality Standards', featureAr: 'المعايير السريرية المعتمدة', val: 'CLSI H47, CLSI H21, ISO 15189' },
      ]
    : isClinicalChemistry
    ? [
        { featureEn: 'Analytical Throughput', featureAr: 'معدل الإنتاجية السريرية', val: '400 Photometric + 240 ISE (Up to 800 T/H Total)' },
        { featureEn: 'Photometer Optical Array', featureAr: 'المنظومة الطيفية', val: '12 Diffraction Grating Wavelengths (340 to 800 nm)' },
        { featureEn: 'Cuvette Wash & Ultrapure Feed', featureAr: 'غسيل الكيوفيتات والماء النقي', val: '8-Stage Heated Wash Tower (CLSI Type I CLRW Water)' },
        { featureEn: 'Sample Integrity & Probe Safety', featureAr: 'سلامة العينات والمسبار', val: 'Clot, Foam, Liquid-Level & Quantitative HIL Indexing' },
        { featureEn: 'Assay Menu Coverage', featureAr: 'قائمة الفحوصات الكيميائية', val: 'ALT/AST, Creatinine, Urea, Glucose, Lipids, Electrolytes' },
        { featureEn: 'Clinical & Quality Standards', featureAr: 'المعايير السريرية المعتمدة', val: 'ISO 15189, CLSI C56, Westgard 1₂s/1₃s/2₂s Rules' },
      ]
    : isCliaElisa
    ? [
        { featureEn: 'Chemiluminescence Chemistry', featureAr: 'تقنية التألق الكيميائي', val: 'Acridinium Ester / ALP-AMPPD + Paramagnetic Microparticles' },
        { featureEn: 'Photon Detector & Sensitivity', featureAr: 'الكاشف الفوتوني والحساسية', val: 'Single-Photon PMT (< 1–5 pg/mL Femtogram LOD)' },
        { featureEn: 'Carryover Eradication', featureAr: 'منع التلوث المتبادل', val: 'Disposable Filter-Tip Aspiration (< 0.1 ppm Carryover)' },
        { featureEn: 'Incubation & Wash Architecture', featureAr: 'الحضانة والفصل المغناطيسي', val: '37.0 ± 0.1 °C Ring + 4-Cycle Magnetic Bead Wash' },
        { featureEn: 'Clinical Immunoassay Menu', featureAr: 'حزمة الفحوصات المناعية', val: 'TSH/FT4, hs-Troponin-I, Ferritin, HBsAg/HIV, Tumor Markers' },
        { featureEn: 'Clinical & Quality Standards', featureAr: 'المعايير السريرية المعتمدة', val: 'CLSI I/LA28, ISO 15189, Westgard Multi-Rule' },
      ]
    : isAbgIse
    ? [
        { featureEn: 'STAT Turnaround & Sample Vol', featureAr: 'سرعة النتيجة وحجم الدم', val: '60 Seconds | 100 µL Whole Blood (Syringe/Capillary)' },
        { featureEn: 'Electrochemical Sensor Card', featureAr: 'شريحة الأقطاب والحساسات', val: 'pH, pCO₂, pO₂, Na⁺, K⁺, Cl⁻, iCa²⁺, Glucose & Lactate' },
        { featureEn: 'Optical CO-Oximetry Panel', featureAr: 'أكسيمتري مشتقات الهيموغلوبين', val: 'tHb, sO₂, O₂Hb, COHb, MetHb, HHb (No Centrifugation)' },
        { featureEn: 'Intelligent Quality Control', featureAr: 'الضبط الذكي المستمر iQM', val: 'Auto Micro-Clot/Bubble Catcher + Sealed Calibration Pack' },
        { featureEn: 'Thermostatted Measuring Cell', featureAr: 'حرارة خلية القياس', val: '37.00 ± 0.05 °C Physiological Temperature Equilibration' },
        { featureEn: 'Clinical & Quality Standards', featureAr: 'المعايير السريرية المعتمدة', val: 'CLSI C46-A2, ISO 15189 STAT Critical Care' },
      ]
    : isDnaRnaExtractor
    ? [
        { featureEn: 'Extraction Principle & Throughput', featureAr: 'مبدأ العزل والسعة التشغيلية', val: '96-Rod Magnetic-Bead Transfer (32–96 Samples / 25 min)' },
        { featureEn: 'Nucleic Acid Purity Ratio', featureAr: 'نقاوة الحمض النووي المستخلص', val: 'A260/A280 = 1.80 – 2.05 | High-Yield Viral RNA & gDNA' },
        { featureEn: 'Heated Deck Temperature', featureAr: 'تسخين التحلل والإنعاش', val: 'Ambient to 100 °C Precision Heating Strips' },
        { featureEn: 'Anti-Contamination Biosafety', featureAr: 'التعقيم وحماية التلوث', val: 'Integrated 254 nm UV-C Lamp + HEPA H14 Laminar Exhaust' },
        { featureEn: 'Zone Isolation Requirement', featureAr: 'متطلب العزل المعماري', val: 'Pre-PCR Extraction Room (+15 Pa Positive Pressure)' },
        { featureEn: 'Molecular Compliance', featureAr: 'الامتثال الجزيئي المعتمد', val: 'CLSI MM03, ISO 15189 Molecular Suite' },
      ]
    : isQpcrCycler
    ? [
        { featureEn: 'Thermal Cycler Block & Ramp', featureAr: 'البلوك الحراري وسرعة التدرج', val: '96-Well 6-Zone Peltier Gradient (Up to 6.0 °C/sec)' },
        { featureEn: 'Optical Multiplex Channels', featureAr: 'قنوات الفلورة البصرية', val: '6-Channel LED/CMOS (FAM, HEX/VIC, ROX, Cy5, Cy5.5, HRM)' },
        { featureEn: 'Heated Optical Compression Lid', featureAr: 'الغطاء الضاغط المسخّن', val: '105 °C Motorized Anti-Evaporation Lid' },
        { featureEn: 'Ct Precision & Dynamic Range', featureAr: 'دقة العتبة والمدى الخطي', val: '9-Order Log Range | 2-Fold Copy Discrimination' },
        { featureEn: 'Zone Isolation Requirement', featureAr: 'متطلب العزل المعماري', val: 'Post-PCR Amplification Room (−15 Pa Negative Pressure)' },
        { featureEn: 'Molecular Compliance', featureAr: 'الامتثال الجزيئي المعتمد', val: 'MIQE Guidelines, CLSI MM03, ISO 15189' },
      ]
    : isNgsSequencer
    ? [
        { featureEn: 'Sequencing Chemistry', featureAr: 'كيمياء التسلسل المعتمدة', val: 'Clonal Bridge Amplification + Reversible-Terminator SBS' },
        { featureEn: 'Base Quality & Output Span', featureAr: 'جودة القراءة والإنتاجية', val: '> 85–92% ≥ Q30 | 1.2 GB to 120 GB Paired-End Reads' },
        { featureEn: 'Optical Laser Scanning', featureAr: 'منظومة الليزر والتصوير', val: 'Dual-Wavelength 450 nm / 532 nm High-NA CMOS Tiles' },
        { featureEn: 'On-Board Bio-Compute', featureAr: 'المعالجة المدمجة', val: 'Embedded FPGA/GPU RTA Basecaller + 2 TB NVMe FASTQ' },
        { featureEn: 'Zone Isolation Requirement', featureAr: 'متطلب العزل المعماري', val: 'Post-PCR Sequencing Room (−15 Pa Negative Pressure)' },
        { featureEn: 'Molecular Compliance', featureAr: 'الامتثال الجزيئي المعتمد', val: 'ISO 15189, CAP NGS Checklist, ACMG, CLSI MM09' },
      ]
    : isNanodropFluorometer
    ? [
        { featureEn: 'Microvolume Optical Span', featureAr: 'حجم القطرة والمسار البصري', val: '1.0–2.0 µL Drop • Auto-Ranging 0.03–1.0 mm Pathlength' },
        { featureEn: 'UV-Vis Nucleic Concentration', featureAr: 'مدى التركيز الطيفي UV', val: '2.0 to 27,500 ng/µL dsDNA (190–850 nm Xenon CCD)' },
        { featureEn: 'Purity Ratio Diagnostics', featureAr: 'تشخيص مؤشرات النقاوة', val: 'A260/A280 (~1.85 DNA) & A260/A230 (≥2.0 Salt/Phenol)' },
        { featureEn: 'Qubit Selective Fluorometry', featureAr: 'القياس الفلوري الانتقائي Qubit', val: '470/635 nm LED Well • 0.01–1,000 ng/µL Intact dsDNA' },
        { featureEn: 'Zone Isolation Requirement', featureAr: 'متطلب العزل المعماري', val: 'Pre-PCR Extraction QC Bench (+15 Pa Clean Zone)' },
        { featureEn: 'Molecular Compliance', featureAr: 'الامتثال الجزيئي المعتمد', val: 'MIQE Guidelines, CLSI MM03, ISO 15189' },
      ]
    : isSangerSequencer
    ? [
        { featureEn: 'Capillary Array & Thermal Oven', featureAr: 'مصفوفة الشعيرات والفرن', val: '8 Fused-Silica Capillaries (50 cm) inside 60.0 °C Oven' },
        { featureEn: 'Read Length & Fragment Sizing', featureAr: 'طول القراءة ودقة الفرز', val: 'Up to 950 bp (QV20) • ±0.15 bp STR Sizing Precision' },
        { featureEn: 'Polymer & High Voltage', featureAr: 'البوليمر والجهد الكهربائي', val: 'RFID POP-7 Linear Polyacrylamide • 0.1–15.0 kV Supply' },
        { featureEn: 'LIF Laser Excitation Optics', featureAr: 'منظومة إثارة الليزر LIF', val: '505 nm Solid-State Laser + 5/6-Dye Spectral Matrix CCD' },
        { featureEn: 'Zone Isolation Requirement', featureAr: 'متطلب العزل المعماري', val: 'Post-PCR Confirmatory Room (−15 Pa Negative Pressure)' },
        { featureEn: 'Molecular Compliance', featureAr: 'الامتثال الجزيئي المعتمد', val: 'ISO 15189, CLSI MM09, SWGDAM STR Standards' },
      ]
    : isUrinalysisAnalyzer
    ? [
        { featureEn: 'Integrated Assay Modalities', featureAr: 'المسارات التحليلية المدمجة', val: '12-Pad LED Strip Reflectance + 40x Sheath Microscopy' },
        { featureEn: 'Throughput & Native Volume', featureAr: 'الإنتاجية وحجم البول', val: '80–100 Complete Tests/h • 2.0 mL Uncentrifuged Urine' },
        { featureEn: 'Physical & Optical Indices', featureAr: 'المؤشرات الفيزيائية بالليزر', val: 'Inline Refractive SG (1.000–1.050), Color & Clarity' },
        { featureEn: 'Digital Sediment Archive', featureAr: 'تصنيف وأرشفة الصور المجهرية', val: 'Dysmorphic RBC, WBC, Casts, Crystals, Yeast & Bacteria' },
        { featureEn: 'Autoloader & Mixing', featureAr: 'التلقيم والمزج الآلي', val: '60-Tube STAT Rack + Bubble Stirrer (<0.05% Carryover)' },
        { featureEn: 'Clinical Compliance', featureAr: 'الامتثال السريري المعتمد', val: 'CLSI GP16-A3, ISO 15189, ECLM Guidelines' },
      ]
    : isBloodBankAnalyzer
    ? [
        { featureEn: 'Column Agglutination Method', featureAr: 'تقنية التراص العمودي المعتمدة', val: '6/8-Microtube Dextran-Acrylamide Gel Cards (0–4+, MF)' },
        { featureEn: 'Pipetting & Carryover Guard', featureAr: 'التوزيع ومنع التلوث المتبادل', val: 'XYZ Disposable Filter Tips + Clot/Bubble Level Sensor' },
        { featureEn: 'AHG Incubation & Gel Spin', featureAr: 'حاضنة كومبس والمثفلة الداخلية', val: '37.0 ± 0.5 °C Incubator + Dual-Stage 85–110 ×g Rotor' },
        { featureEn: 'Dual-Side Optical Grading', featureAr: 'التصوير الضوئي للبطاقات', val: 'Front & Rear Color Telecentric CCD + Hemolysis Flag' },
        { featureEn: 'Inventory & STAT Throughput', featureAr: 'السعة ومعدل الإنجاز', val: '80–250 On-Board Gel Cards • 55–80 Cards/Hour + STAT' },
        { featureEn: 'Transfusion Compliance', featureAr: 'الامتثال لمعايير نقل الدم', val: 'AABB Standards, ISO 15189, FDA 21 CFR 606' },
      ]
    : isWaterActivityMeter
    ? [
        { featureEn: 'Sensor Principle', featureAr: 'تقنية الحساس الأولي', val: 'Chilled-Mirror Dew-Point + Optical Reflectance' },
        { featureEn: 'Water Activity Span & Accuracy', featureAr: 'المدى والدقة القياسية', val: '0.030 – 1.000 aw (±0.003 aw)' },
        { featureEn: 'Chamber Temperature Control', featureAr: 'ضبط حرارة الحجرة', val: '25.0 ± 0.1 °C Integrated Peltier Block' },
        { featureEn: 'Measurement Cycle Time', featureAr: 'زمن استقرار القراءة', val: '≤ 5 Minutes Automatic Equilibrium' },
        { featureEn: 'Reference Check Standards', featureAr: 'معايير التحقق الملحية', val: 'LiCl, MgCl₂, NaCl & K₂SO₄ Ampoules' },
        { featureEn: 'Regulatory Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <1112>, ISO 18787, AOAC 978.18' },
      ]
    : isCapillaryViscometer
    ? [
        { featureEn: 'Measurement Method', featureAr: 'طريقة القياس الدستورية', val: 'Automated Ubbelohde / Cannon-Fenske Capillary (ν = C·t)' },
        { featureEn: 'Meniscus Detection & Timing', featureAr: 'كشف السطح وزمن الجريان', val: 'Dual NIR Photodiodes (±0.01 s Quartz Timer)' },
        { featureEn: 'Thermostatic Bath Stability', featureAr: 'ثبات الحمام الحراري', val: '15.0 °C to 150.0 °C (±0.01 °C Uniformity)' },
        { featureEn: 'Kinematic Viscosity Span', featureAr: 'مجال اللزوجة الحركية', val: '0.3 to 30,000 mm²/s (cSt)' },
        { featureEn: 'Auto Rinse & Drying Cycle', featureAr: 'الغسيل والتجفيف الذاتي', val: 'Dual-Solvent Pump Flush + Filtered Air Dry' },
        { featureEn: 'Regulatory Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <911>, ASTM D445, ISO 3104, EP 2.2.9' },
      ]
    : isOsmometer
    ? [
        { featureEn: 'Thermodynamic Method', featureAr: 'المبدأ الفيزيائي القياسي', val: 'Freezing-Point Depression (ΔTf = 1.858 °C/Osmol·kg⁻¹)' },
        { featureEn: 'Measurement Span & Accuracy', featureAr: 'المدى والدقة الاسموزية', val: '0 to 3,000 mOsm/kg H₂O (±2 mOsm or ±0.5%)' },
        { featureEn: 'Sample Aliquot Volume', featureAr: 'حجم العينة المطلوب', val: '20 – 50 µL Direct Micro-Sample Tube' },
        { featureEn: 'Analysis Turnaround Time', featureAr: 'زمن التحليل الفردي', val: '45 – 75 Seconds per Run' },
        { featureEn: 'Calibration Traceability', featureAr: 'معايرة المحاليل المرجعية', val: '100, 300 & 900 mOsm/kg NIST NaCl Standards' },
        { featureEn: 'Regulatory Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <785>, EP 2.2.35, CLSI C34-A' },
      ]
    : isPowderFlowTester
    ? [
        { featureEn: 'Measured Parameters', featureAr: 'معاملات الانسياب المقاسة', val: 'Angle of Repose (α°), Orifice Flow Rate (g/s)' },
        { featureEn: 'Interchangeable Stainless Orifices', featureAr: 'فتحات التصريف المعايرة', val: 'Precision 316L Disks (4, 6, 8, 10, 12, 15, 25 mm)' },
        { featureEn: 'Slope Detection Technology', featureAr: 'قياس زاوية المخروط', val: 'High-Contrast Dual-Axis Laser Profile Sensor' },
        { featureEn: 'Mass Flow Balance Resolution', featureAr: 'دقة خلية الوزن الزمنية', val: '0.01 g Dynamic Mass/Time Integration' },
        { featureEn: 'ESD Protection & Hopper Finish', featureAr: 'العزل الاستاتيكي والسطح', val: 'Grounded Mirror-Polished 316L Funnel (100/200 mL)' },
        { featureEn: 'Regulatory Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <1174>, EP 2.9.36, ISO 4324' },
      ]
    : isHeliumPycnometer
    ? [
        { featureEn: 'Displacement Fluid', featureAr: 'غاز الإزاحة الخامل', val: 'Research-Grade 99.999% Helium (He)' },
        { featureEn: 'Density Precision & Accuracy', featureAr: 'دقة وتكرارية الكثافة', val: 'Reproducibility ±0.02% | Accuracy ±0.03%' },
        { featureEn: 'Sample Cell Inserts', featureAr: 'أحجام خلايا العينة', val: '1.0, 3.5, 10, 50 & 100 cm³ Stainless Inserts' },
        { featureEn: 'Operating Pressure & Temp', featureAr: 'ضغط وحرارة التوازن', val: '19.5 psig Boyle Expansion @ 20.0 ± 0.1 °C Peltier' },
        { featureEn: 'Vacuum/Purge Conditioning', featureAr: 'تهيئة وإزالة الرطوبة', val: 'Programmable 5–20 Pulse Cycles to ≤ 0.005% ΔV' },
        { featureEn: 'Regulatory Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <699>, ASTM B923, ISO 12154, ASTM D4892' },
      ]
    : isSubvisibleParticleCounter
    ? [
        { featureEn: 'Counting Principle', featureAr: 'تقنية العد والتحليل', val: 'Laser Light Extinction / Obscuration (HIAC)' },
        { featureEn: 'Particle Size Channels', featureAr: 'قنوات القطر المقاسة', val: '1.3 – 100 µm (Standard Compendial ≥10 & ≥25 µm)' },
        { featureEn: 'Syringe Sampling Precision', featureAr: 'دقة مضخة السحب الحجمي', val: '0.2 – 10.0 mL Aliquots (±1% Stepper Drive)' },
        { featureEn: 'Max Concentration Tolerance', featureAr: 'الحد الأقصى للتركيز', val: 'Up to 18,000 Counts/mL (< 10% Coincidence)' },
        { featureEn: 'Calibration Verification', featureAr: 'تأهيل الكشف الحجمي', val: 'NIST-Traceable 10 µm & 25 µm PSL Latex Spheres' },
        { featureEn: 'Regulatory Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <788>, USP <787>, EP 2.9.19, ISO 4406' },
      ]
    : isTorqueSealTester
    ? [
        { featureEn: 'Cap Torque Capacity & Acc.', featureAr: 'مدى ودقة عزم الفتح', val: '0.1 – 10.0 N·m (±0.5% FS Bi-Directional Chuck)' },
        { featureEn: 'Heat-Seal Peel Force Cell', featureAr: 'خلية شد تقشير التغليف', val: '500 N Interchangeable S-Beam Tensile Load Cell' },
        { featureEn: 'Foil Thickness Micrometer', featureAr: 'ميكرومتر سماكة الرقائق', val: '0 – 12.7 mm (±0.5 µm Digital Inductance)' },
        { featureEn: 'Peel Crosshead Stroke Speed', featureAr: 'سرعة تقشير اللحام', val: '50 – 500 mm/min (Standard 300 mm/min ASTM F88)' },
        { featureEn: 'Data & Integrity Output', featureAr: 'سجلات التدقيق', val: 'Peak Hold Capture + 21 CFR Part 11 USB/RS-232' },
        { featureEn: 'Regulatory Compliance', featureAr: 'الامتثال الدستوري القياسي', val: 'USP <671>, ASTM F88, ASTM D2063, ISO 11607' },
      ]
    : isSoxhletExtractor
    ? [
        { featureEn: 'Extraction Principle', featureAr: 'تقنية الاستخلاص الحراري', val: '6-Position Hot Randall Solvent Extraction' },
        { featureEn: 'Extraction Time & Yield', featureAr: 'سرعة الاستخلاص والاسترداد', val: '45 – 60 Min Total Cycle | > 85% Solvent Recovery' },
        { featureEn: 'Heater Block Span', featureAr: 'المدى الحراري للسخانات', val: '30 °C to 300 °C Shielded Aluminum Heating Block' },
        { featureEn: 'Compatible Solvents', featureAr: 'توافق المذيبات العضوية', val: 'Petroleum Ether, n-Hexane, Acetone, DCM, Toluene' },
        { featureEn: 'Seals & Explosion Guard', featureAr: 'مقاومة المذيبات والأمان', val: 'Kalrez / Viton-PTFE Seals + Chiller Over-Temp Lock' },
        { featureEn: 'Standard Methods', featureAr: 'الطرائق القياسية المعتمدة', val: 'AOAC 920.39, ISO 11085, EPA 3540C, ASTM D5227' },
      ]
    : isTurbidityMeter
    ? [
        { featureEn: 'Optical Measurement Geometry', featureAr: 'الهندسة البصرية للقياس', val: '90° Nephelometric + 180° Ratio Attenuation' },
        { featureEn: 'Light Source Standards', featureAr: 'مصادر الضوء القياسية', val: 'Tungsten White Lamp (EPA) / 860 nm IR LED (ISO)' },
        { featureEn: 'Measuring Span & Resolution', featureAr: 'مجال ودقة القياس', val: '0.001 to 4,000 NTU / FNU (0.001 Res < 10 NTU)' },
        { featureEn: 'Stray Light Ceiling', featureAr: 'الضوء الشارد المسموح', val: '< 0.02 NTU Optical Dark Chamber Trap' },
        { featureEn: 'Calibration Standards', featureAr: 'معايير التحقق القياسية', val: '4000 NTU Formazin & Sealed StablCal Vials' },
        { featureEn: 'Regulatory Compliance', featureAr: 'المعايير المعتمدة', val: 'US EPA 180.1, ISO 7027, USP <855>, AWWA 2130B' },
      ]
    : isXrfAnalyzer
    ? [
        { featureEn: 'Elemental Coverage Span', featureAr: 'التغطية الدورية للعناصر', val: 'Sodium (11 Na) through Uranium (92 U)' },
        { featureEn: 'X-Ray Tube & Target Anode', featureAr: 'أنبوب الأشعة السينية', val: '50 W Pd/Rh End-Window Tube (5 – 50 kV)' },
        { featureEn: 'SDD Spectral Resolution', featureAr: 'الدقة الطيفية للكاشف', val: '< 135 eV FWHM @ Mn Kα (5.9 keV) Peltier SDD' },
        { featureEn: 'Ultra-Low Sulfur Capability', featureAr: 'حد كشف الكبريت في الوقود', val: 'LOD ~ 1.0 mg/kg (ppm) in Diesel/Gasoline (ASTM D4294)' },
        { featureEn: 'Sample Matrix Handling', featureAr: 'صور العينات المتوافقة', val: 'Liquids (Mylar Cups), Pressed Pellets, Powders & Soils' },
        { featureEn: 'Regulatory Compliance', featureAr: 'المعايير المعتمدة', val: 'ASTM D4294, EPA 6200, ISO 8754, USP <735>' },
      ]
    : isBombCalorimeter
    ? [
        { featureEn: 'Calorimetric Architecture', featureAr: 'النظام الحراري المعتمد', val: 'Isoperibol Water-Jacket Oxygen Combustion' },
        { featureEn: 'Repeatability Precision', featureAr: 'دقة وتكرارية القراءة', val: '≤ 0.05% RSD (Certified Benzoic Acid Standard)' },
        { featureEn: 'Temperature Sensor Res.', featureAr: 'دقة متحسس الحرارة', val: '0.0001 K High-Resolution Platinum/Thermistor' },
        { featureEn: 'Oxygen Bomb Rating', featureAr: 'ضغط التشغيل والأمان', val: '30 bar O₂ Charge (Hydro-Tested to 200 bar SS)' },
        { featureEn: 'Calorific Capacity Span', featureAr: 'السعة الحرارية القصوى', val: 'Up to 45,000 J per Combustion Run (5–8 Min Cycle)' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ASTM D240, ASTM D5865, ISO 9831, ISO 1716' },
      ]
    : isFlashPointTester
    ? [
        { featureEn: 'Cup Geometry & Stirring', featureAr: 'تصميم الكأس والتحريك', val: 'Pensky-Martens Brass Closed-Cup + Paddle Stirrer' },
        { featureEn: 'Flash Operating Temp Span', featureAr: 'المدى الحراري للوميض', val: 'Ambient (or −20 °C Chilled) up to 400.0 °C' },
        { featureEn: 'Test Procedures & Ramp', featureAr: 'إجراءات التدرج الحراري', val: 'Proc. A (5–6 °C/min) & Proc. B (1.0–1.5 °C/min)' },
        { featureEn: 'Flash Ignition & Detection', featureAr: 'الإشعال وكشف الوميض', val: 'Electric Coil/Gas Igniter + Dual Ion/Thermal Sensor' },
        { featureEn: 'Barometric Compensation', featureAr: 'تصحيح الضغط الجوي', val: 'Integrated Barometer Correcting to 101.3 kPa' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ASTM D93, ISO 2719, EP 2.2.4, IP 34' },
      ]
    : isAstmDistillation
    ? [
        { featureEn: 'Distillation Boiling Range', featureAr: 'مدى درجة الغليان', val: '0.0 °C to 450.0 °C (Pt-100 Centered Vapor Probe)' },
        { featureEn: 'Condenser Bath Regulation', featureAr: 'التحكم بحرارة المكثف', val: 'Dual Peltier Cryo Bath (0 °C to +60 °C ±0.2 °C)' },
        { featureEn: 'Distillate Meniscus Tracking', featureAr: 'متابعة الحجم المقطر', val: 'Infrared Optical Meniscus Follower (±0.03 mL)' },
        { featureEn: 'Barometric Normalization', featureAr: 'تصحيح الضغط الجوي', val: 'Integrated MEMS Sensor (Sidney-Young 101.3 kPa)' },
        { featureEn: 'Heating Control & Safety', featureAr: 'التحكم بالتسخين والأمان', val: '1250 W Quartz Heater + IR Flame / N₂ Extinguisher' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ASTM D86 (Groups 0–4), ISO 3405, IP 123, DIN 51751' },
      ]
    : isPourCloudPoint
    ? [
        { featureEn: 'Cryogenic Cooling Span', featureAr: 'المدى الحراري للتبريد', val: 'Ambient down to −85 °C (Waterless Dual Peltier)' },
        { featureEn: 'Cloud Point Detection', featureAr: 'كشف نقطة التغيم', val: 'Coaxial Optical Scatter Fiber (±0.1 °C Repeat.)' },
        { featureEn: 'Pour Point Mechanism', featureAr: 'آلية نقطة الانسكاب', val: 'Automated 45° Tilt & Optical Surface Meniscus Check' },
        { featureEn: 'CFPP Filter & Vacuum', featureAr: 'وحدة الانسداد البارد CFPP', val: '45 µm Brass Wire Mesh Pipette @ 200 mmH₂O (2 kPa)' },
        { featureEn: 'Sample Volume & Intervals', featureAr: 'حجم العينة والفترات', val: '45 mL Test Jars • 1 °C / 3 °C Standard Check Steps' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ASTM D97, ASTM D2500, ASTM D6371, D5771, EN 116' },
      ]
    : isRvpVaporPressure
    ? [
        { featureEn: 'Measurement Principle', featureAr: 'مبدأ القياس المعتمد', val: 'Mini-Method Triple-Expansion Piston (4:1 V/L)' },
        { featureEn: 'Pressure & Precision', featureAr: 'مدى الضغط والتكرارية', val: '0 – 1,000 kPa Absolute (±0.1 kPa / 0.015 psi)' },
        { featureEn: 'Thermostatted Cell Temp', featureAr: 'حرارة خلية القياس', val: '37.8 °C ± 0.02 °C (Programmable 0–100 °C V/L)' },
        { featureEn: 'Sample Aspiration Volume', featureAr: 'حجم السحب المطلوب', val: '1.0 mL Direct from Chilled 4 mL Septum Vials' },
        { featureEn: 'Reporting Calculations', featureAr: 'الحسابات المخرجة', val: 'Ptot, DVPE (EPA/ASTM), RVPE, Air-Free Vapor Pressure' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ASTM D5191, ASTM D6378, EN 13016-1, IP 394' },
      ]
    : isOctaneCetane
    ? [
        { featureEn: 'Optical Measurement Band', featureAr: 'النطاق الطيفي للقياس', val: 'Near-Infrared 800–1,100 nm (14 Interference Filters)' },
        { featureEn: 'Gasoline Octane Span', featureAr: 'مدى الأوكتان للبنزين', val: 'RON 40–120 • MON 40–110 • AKI (R+M)/2 (±0.2 ON)' },
        { featureEn: 'Diesel Cetane Capabilities', featureAr: 'مدى السيتان للديزل', val: 'Cetane Number 20–80 & Calculated Cetane Index D4737' },
        { featureEn: 'Sample Volume & Cycle', featureAr: 'حجم العينة والزمن', val: '75 mL Gold-Plated Light-Lock Cup • < 20 sec Readout' },
        { featureEn: 'Alcohol / Oxygenate ID', featureAr: 'قياس الإيثانول والمضافات', val: 'EtOH / MTBE / Aromatics Content Screening + Outlier Flag' },
        { featureEn: 'Standard Correlations', featureAr: 'المعايير المرجعية', val: 'ASTM D2699, ASTM D2700, ASTM D613, ASTM D4737' },
      ]
    : isGcMs
    ? [
        { featureEn: 'Mass Spectrometer Type', featureAr: 'نوع مطياف الكتلة', val: 'Single Hyperbolic Quadrupole (m/z 1.6 – 1,050)' },
        { featureEn: 'Ionization & Transfer Line', featureAr: 'مصدر التأيين وخط النقل', val: '70 eV EI (Dual Filaments) • Up to 350 °C Heated Bridge' },
        { featureEn: 'Scan Speed & Sensitivity', featureAr: 'سرعة المسح والحساسية', val: '20,000 u/s • 1 pg OFN S/N > 1,500:1 (SIM/Scan)' },
        { featureEn: 'High-Vacuum Architecture', featureAr: 'نظام التفريغ العالي', val: 'Dual-Stage Turbomolecular Pump (< 10⁻⁵ Torr)' },
        { featureEn: 'GC Oven & Autosampler', featureAr: 'الفرن والحاقن الآلي', val: 'Max 450 °C (120 °C/min) + 150-Vial Tray + EPC 0.001 psi' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ASTM D5769, EPA 8270E, EPA 524.2, USP <467> / Nitrosamines' },
      ]
    : isCodReactorPhotometer
    ? [
        { featureEn: 'Digestion Reactor Capacity', featureAr: 'سعة المفاعل الحراري', val: '24 × 16 mm Vials (Two Independent Heated Zones)' },
        { featureEn: 'Thermal Stability & Range', featureAr: 'الثبات والمدى الحراري', val: '100 °C to 170 °C • COD Programmed 150.0 °C ± 0.5 °C (120 min)' },
        { featureEn: 'Optical Measurement Bands', featureAr: 'نطاقات الكشف الضوئي', val: '420 nm (LR 3–150 mg/L) & 620 nm (HR 20–15,000 mg/L)' },
        { featureEn: 'Barcode & Turntable Optics', featureAr: 'البصريات الدوارة والباركود', val: '360° Rotating Cuvette Read (10-Point Optical Averaging)' },
        { featureEn: 'Chloride Interference Limit', featureAr: 'حجب تداخل الكلوريد', val: 'Up to 2,000 mg/L Cl⁻ via HgSO₄ / Ag₂SO₄ Vials' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'EPA Method 410.4, ISO 15705, Standard Methods 5220 D' },
      ]
    : isBodRespirometer
    ? [
        { featureEn: 'BOD Measurement Span', featureAr: 'مدى قياس BOD5', val: '0 – 4,000 mg/L BOD (Selectable 0–40 to 0–4,000 Scales)' },
        { featureEn: 'Manometric Sensor Precision', featureAr: 'دقة حساسات الضغط', val: 'Mercury-Free Piezoresistive (500–1,350 hPa ± 1 hPa)' },
        { featureEn: 'Incubation & Mixing Deck', featureAr: 'الحاضنة ومنصة التحريك', val: '20.0 °C ± 0.3 °C Dark Chamber + 6 Inductive Magnetic Stirrers' },
        { featureEn: 'CO₂ Absorption Trap', featureAr: 'مصيدة ثاني أكسيد الكربون', val: 'Neck Quivers with Anhydrous KOH Pellets + 500 mL Amber Bottles' },
        { featureEn: 'Logging & Telemetry Mode', featureAr: 'التسجيل والنقل اللاسلكي', val: '1 – 28 Days Autonomous Storage via Wireless Controller' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ISO 5815-1, Standard Methods 5210 D, OECD 301F' },
      ]
    : isJarTester
    ? [
        { featureEn: 'Test Jar Positions', featureAr: 'عدد وسعة الدوارق', val: '6 × 1,000 mL Borosilicate Glass Jars (ASTM Spacing)' },
        { featureEn: 'Stirring Speed & Gradient', featureAr: 'مدى السرعة والتقليب', val: '10 – 300 RPM Synchronized (±1 RPM • Flash G > 300 s⁻¹)' },
        { featureEn: 'Paddle Shaft & Blade Alloy', featureAr: 'معدن الأذرع والمجاذيف', val: '316L Stainless Steel Flat Paddles (Liftable w/ Collars)' },
        { featureEn: 'Contrast & Illuminator', featureAr: 'الإضاءة ولوح التباين', val: 'Glare-Free Cool-White LED Deck + Matte-Black Contrast Wall' },
        { featureEn: 'Programmed Sequences', featureAr: 'البرامج متعددة المراحل', val: '10 Programmable Dual-Phase Recipes (Flash Mix + Flocculation)' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ASTM D2035, AWWA Water Coagulation Optimization' },
      ]
    : isLcMsMs
    ? [
        { featureEn: 'Mass Spectrometer Geometry', featureAr: 'معمارية مطياف الكتلة', val: 'Q1–q2–Q3 Triple Quadrupole (m/z 5 – 2,000 Scan / MRM)' },
        { featureEn: 'PFAS Trace Sensitivity', featureAr: 'حساسية الفيمتوغرام PFAS', val: '1 pg Reserpine S/N > 750,000:1 • < 0.2 ng/L PFAS IDL' },
        { featureEn: 'UHPLC Fluidics & Isolation', featureAr: 'وحدة UHPLC الخالية من PTFE', val: '1,300 bar Fluoropolymer-Free Pump + Pre-Injector Delay Column' },
        { featureEn: 'Ionization Interface', featureAr: 'واجهة التأيين الحرارية', val: 'Orthogonal Heated-ESI (+/− 5 ms Fast Polarity Switching)' },
        { featureEn: 'Calibration & Matrix Control', featureAr: 'التصحيح بالتخفيف النظيري', val: '¹³C Mass-Labeled Internal Standards + Qualifier Ion Ratio QC' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'EPA 1633, EPA 537.1, EPA 533, EU 2020/2184, SANTE' },
      ]
    : isMercuryAnalyzer
    ? [
        { featureEn: 'Detection Architecture', featureAr: 'تقنية الكشف والفلورة', val: '253.7 nm Cold-Vapor Atomic Fluorescence (90° Solar-Blind PMT)' },
        { featureEn: 'Method Detection Limit', featureAr: 'حد الكشف المعتمد', val: '0.05 ng/L (0.05 ppt) with Dual Gold-Sand Trap Pre-Concentration' },
        { featureEn: 'Cold-Vapor Reduction System', featureAr: 'وحدة الاختزال والفاصل', val: 'Peristaltic SnCl₂ 2% + Vortex Borosilicate GLS + Nafion Dryer' },
        { featureEn: 'Amalgamation Desorption', featureAr: 'مصائد الذهب والتحرير', val: 'Dual Sequential Gold-Coated Quartz Traps (500 °C Thermal Desorb)' },
        { featureEn: 'Carrier Gas & Exhaust', featureAr: 'الغاز الحامل والعادم', val: 'UHP Argon (99.999%) + Gold-Impregnated Carbon Hg Scrubber' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'EPA Method 1631 Rev. E, EPA 245.7, ISO 17852, EU WFD' },
      ]
    : isTextureAnalyzer
    ? [
        { featureEn: 'Load Cell Capacity Range', featureAr: 'خلايا الحمل القابلة للتبديل', val: '5 kg, 10 kg, 30 kg, 50 kg (±0.1 g Force Resolution)' },
        { featureEn: 'Data Acquisition Burst Rate', featureAr: 'سرعة التقاط القوة', val: 'Up to 2,000 Hz High-Speed Acoustic/Crispness Curve Capture' },
        { featureEn: 'Crosshead Speed & Travel', featureAr: 'سرعة ومدى الذراع', val: '0.01 – 40.0 mm/s • 1 µm Stepper Positional Accuracy' },
        { featureEn: 'Primary Rheology Tests', featureAr: 'الاختبارات القياسية', val: 'Double-Bite TPA (Chewiness), 4 mm Bloom Gel Strength, WB Shear' },
        { featureEn: 'Standard Probes & Anvil', featureAr: 'المسابر والمنصة', val: '12.7 mm Bloom Cylinder, 36 mm Bakery Platen, T-Slot Anvil' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ISO 11036, AACC Method 74-09, GMIA Gelatin Standard, ISO 9665' },
      ]
    : isRancimatStability
    ? [
        { featureEn: 'Heating Block Architecture', featureAr: 'بنية قنوات التسخين', val: 'Dual 4-Channel Aluminum Blocks (8 Independent Samples)' },
        { featureEn: 'Temperature & Airflow Spec', featureAr: 'الحرارة وتدفق الهواء', val: '50 – 220 °C (±0.1 °C) • Purified Air Purge 10 – 20 L/h' },
        { featureEn: 'Conductivity Cell Range', featureAr: 'قياس الناقلية الكهربائية', val: '0 – 400 µS/cm Pt-Electrodes in Ultrapure DI Water (< 1 µS/cm)' },
        { featureEn: 'Inflection & Shelf Modeling', featureAr: 'حساب الحث والعمر الرفي', val: 'Automated d²κ/dt² Induction Period (IP) & Q10 Extrapolation' },
        { featureEn: 'Air Purification Scrubbers', featureAr: 'تنقية الهواء الحامل', val: 'Molecular Sieve & Activated Carbon Moisture/Oil Scrubbers' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'AOCS Cd 12b-92, ISO 6886, EN 14112 (FAME Biodiesel)' },
      ]
    : isFiberAnalyzer
    ? [
        { featureEn: 'Simultaneous Extraction Capacity', featureAr: 'السعة التشغيلية للدفعة', val: '6-Position Hot Reflux Columns & P2 Sintered Glass Crucibles' },
        { featureEn: 'Automated Reagent Delivery', featureAr: 'ضخ الكواشف الساخن', val: 'Closed Preheated H₂SO₄ (1.25%), NaOH/KOH (1.25%) & DI Wash' },
        { featureEn: 'Filtration & Clog Recovery', featureAr: 'الترشيح وكسر الانسداد', val: 'Manifold Vacuum Extraction + Compressed Air Backflush Pulse' },
        { featureEn: 'Analytical Fractions Supported', featureAr: 'الألياف المحللة', val: 'Weende Crude Fiber, Van Soest NDF, ADF, and Acid Lignin (ADL)' },
        { featureEn: 'Heating Control & Reproducibility', featureAr: 'التحكم الحراري والتكرارية', val: 'Independent IR Ceramic Heaters • RSD <= 0.5% on Feed/Flour' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'AOAC 978.10, ISO 5498, ISO 16472 (NDF), ISO 13906 (ADF)' },
      ]
    : isNirFoodAnalyzer
    ? [
        { featureEn: 'Optical Interferometer Bench', featureAr: 'مطيافية التداخل FT-NIR', val: '12,500 – 4,000 cm⁻¹ (800 – 2,500 nm) Gold-Cube Interferometer' },
        { featureEn: 'Sample Presentation Optics', featureAr: 'حاملة العينة الدوارة', val: '90 mm Rotating Quartz Cup (> 50 cm²) + Gold Liquid Transflectance' },
        { featureEn: 'Simultaneous Output Analytes', featureAr: 'المكونات المقاسة لحظياً', val: 'Protein, Moisture, Fat, Ash, Fiber, Starch, Lactose, Brix in 30 s' },
        { featureEn: 'Chemometric Diagnostic Guard', featureAr: 'ضبط الموثوقية الكيميائي', val: 'Multivariate PLS Calibration + Automated Mahalanobis H < 3.0' },
        { featureEn: 'Solvent & Grinding Requirement', featureAr: 'توفير المذيبات والتحضير', val: 'Zero Solvents / Non-Destructive Whole Grain & Powder Analysis' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ISO 12099, ISO 21543 (Dairy), AOAC 2007.04, AACC 39-00' },
      ]
    : isHeadspaceGasAnalyzer
    ? [
        { featureEn: 'O2 Zirconia Sensor Performance', featureAr: 'مواصفات خلية الأوكسجين', val: '0.001% – 100.0% O₂ Ceramic Solid-Electrolyte (< 4 s Response)' },
        { featureEn: 'CO2 Optical NDIR Channel', featureAr: 'قناة ثاني أوكسيد الكربون', val: '0.0 – 100.0% Dual-Beam 4.26 µm NDIR + Calculated %N₂ Balance' },
        { featureEn: 'Minimum Package Volume', featureAr: 'أصغر حجم غازي مطلوب', val: '1.5 – 3.0 mL Ultra-Low Sample Aspiration Mode' },
        { featureEn: 'Sample Line Protection', featureAr: 'حماية الرطوبة والإبرة', val: 'Hydrophobic 0.45 µm PTFE Syringe Filter + Moisture Trap Vial' },
        { featureEn: 'Packaging Compatibility', featureAr: 'أنواع العبوات المدعومة', val: 'MAP Meat Trays, Coffee Valves, Chip Pouches, Pharmaceutical Vials' },
        { featureEn: 'Standard Methods', featureAr: 'المعايير المعتمدة', val: 'ASTM F2714, ISO 14422, DIN 55508, EU 1935/2004' },
      ]
    : isFranzDiffusionTester
    ? [
        { featureEn: 'Cell Bank & Orifice Geometry', featureAr: 'عدد ومساحة خلايا الانتشار', val: '6 Vertical Jacketed Borosilicate Cells (15 mm / 1.77 cm² Orifice)' },
        { featureEn: 'Receptor Volume & Stirring', featureAr: 'حجم حجرة المستقبل والتحريك', val: '12.0 mL – 15.0 mL Jacketed Chambers • Sync 600 rpm Magnetic Bars' },
        { featureEn: 'Thermal Bath Regulation', featureAr: 'الضبط الحراري للغشاء', val: '25.0 °C – 45.0 °C (Skin 32.0 °C / Mucosal 37.0 °C ± 0.2 °C)' },
        { featureEn: 'Robotic Syringe Autosampler', featureAr: 'وحدة الحقن وسحب العينات', val: 'Simultaneous 6-Channel Withdrawal + Fresh Media Refill (60 HPLC Vials)' },
        { featureEn: 'Membranes Supported', featureAr: 'الأغشية المدعومة', val: '0.45 µm Synthetic PTFE / Nylon / Strat-M & Ex-Vivo Skin' },
        { featureEn: 'Regulatory Compliance', featureAr: 'المعايير المعتمدة', val: 'USP <1724>, FDA SUPAC-SS Guidance, OECD TG 428' },
      ]
    : isDscThermalAnalyzer
    ? [
        { featureEn: 'Temperature Operating Span', featureAr: 'المدى الحراري التشغيلي', val: '-90.0 °C to +725.0 °C (Closed-Loop Mechanical RCS Intercooler)' },
        { featureEn: 'Sensor & Calorimetric Noise', featureAr: 'الحساس وضجيج الخط القاعدي', val: 'Constantan Heat-Flux Disk (< 0.2 µW Baseline Noise)' },
        { featureEn: 'Temp & Enthalpy Precision', featureAr: 'دقة الحرارة والإنثالبي', val: '±0.02 °C Temperature Repeatability | ±0.05% Enthalpy Accuracy' },
        { featureEn: 'Robotic Pan Autosampler', featureAr: 'الملقم الآلي للكبسولات', val: '50 Sample Positions + 5 Reference Positions (40 µL Aluminum Pans)' },
        { featureEn: 'Purge Gas & Modes', featureAr: 'غاز التطهير وأنماط المسح', val: 'Digital MFC 50 mL/min Dry N₂ • Standard Heat/Cool & Modulated DSC' },
        { featureEn: 'Regulatory Compliance', featureAr: 'المعايير المعتمدة', val: 'USP <891>, EP 2.2.34, ASTM D3418, ASTM E1356, ISO 11357' },
      ]
    : isDlsZetaAnalyzer
    ? [
        { featureEn: 'Hydrodynamic Size Span (DLS)', featureAr: 'مدى القطر الهيدروديناميكي', val: '0.3 nm – 10.0 µm (Z-Average Diameter & PDI 0.00–1.00)' },
        { featureEn: 'Optical Laser & Detection', featureAr: 'المصدر الليزري وزوايا الرصد', val: '633 nm Stabilized He-Ne Laser + 173° NIBS / 90° / 13° APD Optics' },
        { featureEn: 'Zeta Potential Electrophoresis', featureAr: 'قياس جهد زيتا الكهربائي', val: '-200 mV to +200 mV (M3-PALS Fast/Slow Field Reversal)' },
        { featureEn: 'Peltier Cell Bay & Volumes', featureAr: 'الحجرة الحرارية وأقل حجم', val: '0.0 – 90.0 °C (±0.1 °C) • 12 µL Quartz Cuvette / 750 µL Zeta DTS1070' },
        { featureEn: 'Digital Hardware Correlator', featureAr: 'معالج الارتباط الذاتي', val: '25 ns Multi-Tau 4,000-Channel Hardware Autocorrelator' },
        { featureEn: 'Regulatory Compliance', featureAr: 'المعايير المعتمدة', val: 'USP <432>, USP <1787>, ISO 22412 (DLS), ISO 13099 (Zeta)' },
      ]
    : isFilterIntegrityTester
    ? [
        { featureEn: 'Supported Integrity Tests', featureAr: 'طرق الاختبار المدعومة', val: 'Bubble Point, Forward Diffusion, Pressure Hold, Water Intrusion (WIT)' },
        { featureEn: 'Pressure & Diffusion Spec', featureAr: 'مدى الضغط ودقة الانتشار', val: '0.1 – 8.0 bar Automated Proportional • ±0.05 mL/min Mass-Flow' },
        { featureEn: 'Compatible Sterile Filters', featureAr: 'الفلاتر المتوافقة', val: '0.22 µm / 0.1 µm Hydrophilic PES/PVDF & Hydrophobic PTFE Vents' },
        { featureEn: 'Pneumatic Feed & Venting', featureAr: 'غاز التشغيل والتنفيس الآمن', val: 'Oil-Free Cleanroom Air or N₂ (up to 9 bar) + 0.2 µm Exhaust Muffler' },
        { featureEn: 'Cleanroom Ingress & Chassis', featureAr: 'تصميم الغرفة النظيفة', val: 'IP65 SS316L VHP/IPA-Resistant Fascia + Clean Thermal Batch Printer' },
        { featureEn: 'Regulatory Compliance', featureAr: 'المعايير المعتمدة', val: 'EU GMP Annex 1 (PUPSIT), PDA TR 26, ASTM F316, 21 CFR Part 11' },
      ]
    : isVhpBiodecontaminationUnit
    ? [
        { featureEn: 'Sterilant Vaporization Engine', featureAr: 'نظام التبخير الجاف', val: '125 °C PTFE Flash Vaporizer + Internal Desiccant (< 20% RH Pre-Dry)' },
        { featureEn: '35% H₂O₂ Metering & Telemetry', featureAr: 'ضخ ومراقبة المعقم 35%', val: '1 – 25 g/min Peristaltic Pump with Dual 5 L RFID Gravimetric Scales' },
        { featureEn: 'Bio-Decontamination Efficacy', featureAr: 'كفاءة التعقيم البيولوجي', val: '≥ 6-Log Geobacillus stearothermophilus Kill (Ct ≥ 4,500 ppm·min)' },
        { featureEn: 'Enclosure Coverage Capacity', featureAr: 'سعة التغطية والأبعاد', val: 'Sterility Testing Isolators, Pass-Boxes & Grade A/B Suites up to 300 m³' },
        { featureEn: 'Catalytic Aeration Scrubber', featureAr: 'محول التهوية الحفزي', val: 'Pt/MnO₂ Catalyst Breaking H₂O₂ into H₂O + O₂ (< 1.0 ppm OSHA Re-Entry)' },
        { featureEn: 'Regulatory Compliance', featureAr: 'المعايير المعتمدة', val: 'USP <1229.11>, ISO 13408-6, EU GMP Annex 1, 21 CFR Part 11' },
      ]
    : [
        { featureEn: 'Maximum Operating Pressure', featureAr: 'أقصى ضغط تشغيلي', val: '600 Bar (8,700 psi)' },
        { featureEn: 'Flow Rate Range', featureAr: 'مجال تدفق المضخة', val: '0.001 to 10.0 mL/min' },
        { featureEn: 'Flow Rate Precision', featureAr: 'دقة تدفق السوائل', val: '< 0.07% RSD' },
        { featureEn: 'Injection Volume Range', featureAr: 'مجال حجم الحقن الآلي', val: '0.1 to 100 µL' },
        { featureEn: 'Column Compartment Temperature', featureAr: 'مجال حرارة حجرة الأعمدة', val: '4 °C to 80 °C (Dual Peltier)' },
        { featureEn: 'Detector Spectral Range (DAD)', featureAr: 'مجال الكشف الطيفي DAD', val: '190 to 950 nm (1024 Diodes)' },
        { featureEn: 'Regulatory & Data Integrity', featureAr: 'الامتثال للنزاهة الرقمية', val: 'FDA 21 CFR Part 11, USP <621>, EP' },
      ];

  // Context-accurate industry & field applications per instrument category
  const applications = (() => {
    if (isCbcHematology) {
      return [
        {
          titleEn: 'Complete Hematology & 5-Part WBC Differential',
          titleAr: 'تعداد الدم الكامل والتفريق الخماسي للكريات البيض',
          descEn: 'Automated laser flow cytometry quantifying neutrophils, lymphocytes, monocytes, eosinophils, and basophils (CLSI H20-A2).',
          descAr: 'فرز وتعداد الكريات البيضاء بالتدفق الخلوي الليزري لتشخيص الالتهابات الجرثومية والفيروسية وفق CLSI H20-A2.',
          icon: HeartPulse,
          color: '#EF4444',
        },
        {
          titleEn: 'Anemia & Hemoglobinopathies Screening',
          titleAr: 'استقصاء فقر الدم ومشعرات الكريات الحمر',
          descEn: 'Precision RBC, MCV, MCH, MCHC, RDW, and cyanide-free SLS hemoglobin profiling.',
          descAr: 'تحليل الحجم الكروي الوسطي MCV وتوزع الكريات الحمر RDW وقياس الهيموغلوبين الآمن خالٍ من السيانيد عند 555 نانومتر.',
          icon: Activity,
          color: '#EC4899',
        },
        {
          titleEn: 'Oncology, Sepsis & Bone Marrow Monitoring',
          titleAr: 'مراقبة العلاجات الكيميائية واضطرابات الصفيحات',
          descEn: 'Immature granulocyte flagging, platelet recovery tracking, and severe neutropenia alerts.',
          descAr: 'تنبيهات الخلايا الأرومية غير الناضجة ومراقبة تعافي الصفيحات الدموية والعدلات في أجنحة الأورام والعناية المشددة.',
          icon: ShieldCheck,
          color: '#0284C7',
        },
      ];
    }
    if (isCoagulationAnalyzer) {
      return [
        {
          titleEn: 'Oral Anticoagulant Monitoring (PT / INR)',
          titleAr: 'مراقبة مميعات الدم وزمن البروثرومبين (PT / INR)',
          descEn: 'ISI-calibrated International Normalized Ratio monitoring for warfarin therapy and preoperative screening (CLSI H47).',
          descAr: 'حساب النسبة المعيارية الدولية INR بدقة ISI لمتابعة مرضى الوارفارين وتقييم ما قبل العمليات الجراحية.',
          icon: HeartPulse,
          color: '#EF4444',
        },
        {
          titleEn: 'Heparin Therapy & Intrinsic Pathway (aPTT)',
          titleAr: 'متابعة الهيبارين واضطرابات التخثر الوراثية (aPTT)',
          descEn: 'Monitoring unfractionated heparin anticoagulation and screening Factor VIII/IX/XI deficiencies.',
          descAr: 'ضبط جرعات الهيبارين غير المجزأ واستقصاء نقص عوامل التخثر الداخلية (الهيموفيليا A و B).',
          icon: Activity,
          color: '#0284C7',
        },
        {
          titleEn: 'Thromboembolism & DIC Exclusion (D-Dimer & Clauss Fibrinogen)',
          titleAr: 'نفي الخثرات الرئوية والـ DIC (D-Dimer والفيبرينوجين)',
          descEn: 'Immunoturbidimetric D-dimer exclusion of DVT/PE and Clauss fibrinogen quantification.',
          descAr: 'قياس D-Dimer لنفي الانصمام الرئوي والخثار الوريدي العميق ومعايرة الفيبرينوجين بطريقة Clauss في الطوارئ.',
          icon: ShieldCheck,
          color: '#F59E0B',
        },
      ];
    }
    if (isClinicalChemistry) {
      return [
        {
          titleEn: 'Hepatic & Renal Metabolic Panels',
          titleAr: 'وظائف الكبد والكلى والاستقلاب السريري',
          descEn: 'Kinetic UV enzymatic assays for ALT, AST, ALP, bilirubin, creatinine (Jaffé/enzymatic), and urea (CLSI C56).',
          descAr: 'معايرة إنزيمات الكبد والبليروبين والكرياتينين واليوريا وحمض البول بأطوال موجية متزامنة 340–800 نانومتر.',
          icon: HeartPulse,
          color: '#0284C7',
        },
        {
          titleEn: 'Lipid Profile, Diabetes & Electrolytes (ISE)',
          titleAr: 'شحوم الدم والسكري والشوارد المصلية (ISE)',
          descEn: 'Total cholesterol, HDL/LDL, triglycerides, HbA1c/glucose, plus indirect ISE for Na⁺, K⁺, Cl⁻.',
          descAr: 'تقييم مخاطر القلب الوعائية عبر الشحوم والسكر وقياس شوارد المصل بأقطاب ISE المدمجة.',
          icon: Activity,
          color: '#10B981',
        },
        {
          titleEn: 'Automated Pre-Analytical Serum Indices (HIL)',
          titleAr: 'ضبط تداخلات المصل الآلي (HIL Index)',
          descEn: 'Automatic detection of Hemolysis, Icterus, and Lipemia plus fibrin clot protection.',
          descAr: 'رصد انحلال الدم واليرقان وتغيم الشحوم قبل إصدار النتيجة ومنع انسداد مسابر السحب بالخثرات.',
          icon: ShieldCheck,
          color: '#8B5CF6',
        },
      ];
    }
    if (isCliaElisa) {
      return [
        {
          titleEn: 'Endocrinology & Thyroid Hormone Panels',
          titleAr: 'الهرمونات الغدية ووظائف الدرق والخصوبة',
          descEn: 'Sub-picogram CLIA quantification of TSH, FT4, FT3, β-hCG, LH, FSH, prolactin, and cortisol.',
          descAr: 'معايرة TSH و FT4 وهرمونات الخصوبة والغدة الكظرية بحساسية الفيمتوغرام عبر التألق الكيميائي والمغناطيس.',
          icon: HeartPulse,
          color: '#EC4899',
        },
        {
          titleEn: 'Acute Cardiac Biomarkers & Tumor Markers',
          titleAr: 'الواسمات القلبية الإسعافية وواسمات الأورام',
          descEn: 'High-sensitivity Troponin-I (hs-cTnI), BNP/NT-proBNP, PSA, CEA, and CA-125.',
          descAr: 'كشف التروبونين-I عالي الحساسية في احتشاء العضلة القلبية الحاد ومراقبة واسمات الأورام السريرية.',
          icon: Activity,
          color: '#EF4444',
        },
        {
          titleEn: 'Infectious Serology & Biopharma Immunogenicity',
          titleAr: 'المصليات الإنتانية ومناعة الأدوية الحيوية (ADA)',
          descEn: 'Screening HBsAg, Anti-HCV, HIV Ag/Ab combo, plus anti-drug antibody assays in biologics trials.',
          descAr: 'فحص التهاب الكبد والفيروسات في مصارف الدم ودراسات الأضداد الدوائية للأجسام المضادة وحيدة النسيلة.',
          icon: ShieldCheck,
          color: '#0284C7',
        },
      ];
    }
    if (isAbgIse) {
      return [
        {
          titleEn: 'STAT Acid-Base & Respiratory Blood Gases',
          titleAr: 'توازن الحمض-أساس وغازات الدم الإسعافية (ICU)',
          descEn: 'Simultaneous 60-second pH, pCO₂, and pO₂ profiling for mechanically ventilated patients (CLSI C46-A2).',
          descAr: 'قياس فوري لـ pH و pCO₂ و pO₂ لضبط أجهزة التنفس الاصطناعي ومراقبة الحماض والقلاء في العناية المشددة.',
          icon: HeartPulse,
          color: '#EF4444',
        },
        {
          titleEn: 'Critical Electrolytes, Lactate & Ionized Calcium',
          titleAr: 'الشوارد الحرجة واللاكتات والكالسيوم المتأين',
          descEn: 'Whole-blood Na⁺, K⁺, Cl⁻, iCa²⁺, glucose, and lactate in sepsis shock and emergency resuscitation.',
          descAr: 'رصد البوتاسيوم والكالسيوم المتأين واللاكتات خلال الصدمة الإنتانية والعمليات القلبية دون انتظار طرد مركزي.',
          icon: Activity,
          color: '#F59E0B',
        },
        {
          titleEn: 'Optical CO-Oximetry & Dyshemoglobins',
          titleAr: 'الأكسيمتري الضوئي وتشبع مشتقات الهيموغلوبين',
          descEn: 'Direct multi-wavelength COHb (carbon monoxide poisoning) and MetHb quantification.',
          descAr: 'كشف التسمم بأول أكسيد الكربون (COHb) والميتهيموغلوبين (MetHb) وتشبع الأكسجين الفعلي.',
          icon: ShieldCheck,
          color: '#0284C7',
        },
      ];
    }
    if (isDnaRnaExtractor || isQpcrCycler || isNgsSequencer || isNanodropFluorometer || isSangerSequencer) {
      return [
        {
          titleEn: 'Whole Exome, Oncology Panels & Confirmatory Sanger',
          titleAr: 'التسلسل السريري للإكسوم، لوحات الأورام وتأكيد سانغر',
          descEn: 'High-depth NGS sequencing paired with Qubit normalization and gold-standard Sanger mutation confirmation.',
          descAr: 'فحص طفرات BRCA و EGFR والأمراض النادرة بالـ NGS مع معايرة Qubit وتأكيد الطفرات الحرجة بتقنية سانغر.',
          icon: Dna,
          color: '#8B5CF6',
        },
        {
          titleEn: 'Infectious Viral Load, Metagenomics & STR Chimerism',
          titleAr: 'الحمل الفيروسي، الميتاجينوميات والبصمة الوراثية STR',
          descEn: 'TaqMan qPCR pathogen monitoring, post-transplant STR fragment analysis, and antimicrobial resistance profiling.',
          descAr: 'متابعة الحمل الفيروسي بالـ qPCR وفحوصات البصمة الوراثية وتطابق زرع النقي وتحديد سلالات العدوى المقاومة.',
          icon: HeartPulse,
          color: '#EC4899',
        },
        {
          titleEn: 'Biopharma Mycoplasma, Food GMO & Water eDNA QC',
          titleAr: 'مراقبة الميكوبلازما الدوائية، أغذية الـ GMO و eDNA البيئي',
          descEn: 'USP <63> mycoplasma testing, food species/GMO DNA verification, and aquatic metagenomic surveillance.',
          descAr: 'تقييم نقاوة الأحماض النووية بـ NanoDrop وإثبات خلو اللقاحات من الميكوبلازما وكشف الـ GMO والفيروسات المائية.',
          icon: ShieldCheck,
          color: '#10B981',
        },
      ];
    }
    if (isUrinalysisAnalyzer) {
      return [
        {
          titleEn: 'Glomerular vs. Lower-Tract Hematuria Differentiation',
          titleAr: 'تمييز البيلة الدموية الكلوية (Dysmorphic RBCs) عبر صور 40x',
          descEn: '40x phase-contrast flow microscopy identifies acanthocytes and RBC casts vs. isomorphic urologic bleeding.',
          descAr: 'تسمح صور خلية التدفق برصد الكريات المشوهة والأسطوانات الكلوية دون تحضير شرائح مجهرية يدوياً.',
          icon: HeartPulse,
          color: '#0EA5E9',
        },
        {
          titleEn: 'Rapid UTI Screening & Pyuria Verification',
          titleAr: 'التحري السريع لالتهابات المسالك البولية والبيلة القيحية',
          descEn: 'Combines Nitrite / Leukocyte Esterase pads with direct digital WBC clump and bacterial counts.',
          descAr: 'يدمج قراءة النيتريت وإنزيم الكريات البيضاء مع عد البكتيريا والقيح لتوجيه مزارع البول في الدقيقة نفسها.',
          icon: Activity,
          color: '#10B981',
        },
        {
          titleEn: 'Nephrolithiasis Crystalluria & Tubular Cast Profiling',
          titleAr: 'تصنيف البلورات الكلوية والأسطوانات المرضية',
          descEn: 'Archives calcium oxalate, uric acid, triple-phosphate crystals, and pathologic cellular casts per CLSI GP16.',
          descAr: 'توثيق رقمي لبلورات الأكسالات وحمض البول والأسطوانات الحبيبية مع ضبط الثقل النوعي بالانكسار.',
          icon: ShieldCheck,
          color: '#6366F1',
        },
      ];
    }
    if (isBloodBankAnalyzer) {
      return [
        {
          titleEn: 'Pre-Transfusion ABO/RhD Typing & Electronic Crossmatch',
          titleAr: 'تحديد الزمر ABO/RhD والتصالب قبل نقل الدم للمرضى',
          descEn: 'Automated forward/reverse ABO grouping and immediate-spin/AHG crossmatch preventing hemolytic transfusion reactions.',
          descAr: 'يطبق التوافق الإلزامي بين الفحص الأمامي والعكسي ويختبر التطابق مع أكياس المتبرعين وفق معايير AABB.',
          icon: HeartPulse,
          color: '#E11D48',
        },
        {
          titleEn: 'Unexpected Red Cell Antibody Screening & Identification (IAT)',
          titleAr: 'مسح وتحديد الأضداد الكروية غير المتوقعة (Coombs IAT)',
          descEn: '37.0 °C AHG gel-card incubation sensitively detects clinically significant anti-Kell, anti-Duffy, and anti-Kidd IgG.',
          descAr: 'تكشف حاضنة كومبس مع بطاقات الجل أضداد IgG الحرجة المسببة لانحلال الدم المتأخر أو داء انحلال الوليد.',
          icon: ShieldCheck,
          color: '#F59E0B',
        },
        {
          titleEn: 'Rh/Kell Phenotyping & Direct Antiglobulin Test (DAT)',
          titleAr: 'التنميط المستضدي Rh/Kell وفحص كومبس المباشر (DAT)',
          descEn: 'Automated Rh C/c/E/e and K phenotyping for chronic transfusion patients (thalassemia, sickle cell) & HDN workups.',
          descAr: 'يؤمّن دم متطابق النمط الفرعي لمرضى الثلاسيميا وفقر الدم المنجلي ويقيّم حالات فقر الدم الانحلالي المناعي.',
          icon: Activity,
          color: '#8B5CF6',
        },
      ];
    }
    if (isDissolution || isHardness || isFriability || isDisintegration || isMediaDegasser) {
      return [
        {
          titleEn: 'Solid Dosage Batch Release & IPC Control',
          titleAr: 'إطلاق التشغيلات الدوائية والرقابة أثناء التصنيع (IPC)',
          descEn: 'Compendial USP/EP verification of tablet breaking strength, < 1.0% friability abrasion, disintegration time, and drug dissolution Q-value.',
          descAr: 'تحقق دستوري إلزامي من متانة الكبس والهشاشة (أقل من 1.0%) وزمن التفكك ونسبة التحرر الدوائي Q لإطلاق التشغيلة.',
          icon: Pill,
          color: '#0284C7',
        },
        {
          titleEn: 'Generic Bioequivalence & IVIVC Profiling',
          titleAr: 'دراسات التكافؤ الحيوي ومنحنيات الانحلال المقارنة',
          descEn: 'Multi-point dissolution similarity factor (f2 ≥ 50) evaluation in vacuum-degassed 37 °C physiological media (USP <711>/<1092>).',
          descAr: 'حساب معامل التشابه f2 ومقارنة الدواء الجنيس بالأصيل في أوساط منزوعة الغازات عند 37 °C لمنع الأخطاء الهيدروديناميكية.',
          icon: Layers,
          color: '#10B981',
        },
        {
          titleEn: 'ICH Stability & Film-Coating Performance',
          titleAr: 'متابعة الثباتية وتأثير التلبيس على التحرر الدوائي',
          descEn: 'Detecting post-storage tablet hardening, enteric-coat resistance in 0.1N HCl, and moisture-induced disintegration delays.',
          descAr: 'رصد تغيرات الصلابة وزمن التفكك أثناء دراسات الثباتية والتحقق من مقاومة التغليف المعوي في الوسط الحمضي.',
          icon: ShieldCheck,
          color: '#F59E0B',
        },
      ];
    }
    if (isPhysicalTesting) {
      return [
        {
          titleEn: 'Pharmaceutical Galenic & Packaging QC',
          titleAr: 'الرقابة الصيدلانية والفيزيائية وتغليف الأدوية',
          descEn: 'Measuring topical rheology, chiral optical rotation, API melting range, laser particle D90, powder Hausner ratio, and USP <1207> blister leak integrity.',
          descAr: 'ضبط لزوجة المراهم والشرابات، النقاوة الكيرالية، نقطة الانصهار، حجم جسيمات المادة الفعالة، وإحكام أشرطة البليستر.',
          icon: Pill,
          color: '#0284C7',
        },
        {
          titleEn: 'Food Texture, Brix Sugar & Foil Pouch Integrity',
          titleAr: 'قوام الأغذية وتركيز السكريات وفحص تغليف الأغذية',
          descEn: 'Refractive °Brix and polarimetric °Z sucrose assays, condiment viscosity profiling, flour granulation, and flexible pouch vacuum leak checks.',
          descAr: 'قياس درجة السكر البصرية والانعكاسية (°Brix / °Z)، لزوجة الصلصات والعسل، وإحكام تغليف الأكياس الغذائية.',
          icon: Salad,
          color: '#10B981',
        },
        {
          titleEn: 'Petrochemical Oils, Fuels & Fine Powders',
          titleAr: 'الزيوت البترولية والوقود والمساحيق الصناعية',
          descEn: 'Kinematic/rotational viscosity curves, U-tube API gravity/density, wax melting point, and catalyst/sediment particle sizing (ISO 13320).',
          descAr: 'توصيف لزوجة زيوت المحركات والبوليمرات، قياس الكثافة المعيارية API Gravity، وتحليل حجم جسيمات الحفازات.',
          icon: Factory,
          color: '#F59E0B',
        },
      ];
    }
    if (isElectrochemistry || isKarlFischer || isKfOven || isPotentiometricTitrator || isPhotometricTitrator || isConductometricTitrator || isDigitalBurette) {
      return [
        {
          titleEn: 'Pharmaceutical Compendial Wet Chemistry & Water',
          titleAr: 'المعايرات الدوائية وفحص رطوبة الأدوية والمياه (WFI)',
          descEn: 'USP <921> Karl Fischer trace moisture, <791> pH, <645> water conductivity, <643> TOC sanitization monitoring, and non-aqueous API assay.',
          descAr: 'تقدير الماء الدقيق بكارل فيشر (<921>)، فحص مياه الحقن WFI بالناقلية والـ TOC، ومعايرات المواد الفعالة اللامائية.',
          icon: Pill,
          color: '#0284C7',
        },
        {
          titleEn: 'Food Acidity, Salt Content & Dissolved Oxygen',
          titleAr: 'حموضة الأغذية والملوحة ورطوبة الشوكولا والزيوت',
          descEn: 'Potentiometric titratable acidity in juices/dairy, Mohr chloride assay, and coulometric moisture in chocolate & edible oils.',
          descAr: 'معايرة الحموضة والملح والمكونات الغذائية وتقدير الرطوبة النزرة في الزيوت والكاكاو ومراقبة الأكسجين المنحل في التعبئة.',
          icon: Salad,
          color: '#10B981',
        },
        {
          titleEn: 'Petrochemical TAN/TBN & Environmental Water QC',
          titleAr: 'أرقام الحموضة والقاعدية البترولية ومياه البيئة',
          descEn: 'ASTM D664 TAN / D2896 TBN in lubricants, ASTM D6304 transformer oil moisture, and EPA drinking/wastewater DO, pH & ISE.',
          descAr: 'تعيين رقم الحموضة TAN والقاعدية TBN ورطوبة زيوت المحولات، إلى جانب قياسات الأكسجين المنحل والأيونات البيئية.',
          icon: Factory,
          color: '#F59E0B',
        },
      ];
    }
    if (isAstmDistillation || isPourCloudPoint || isRvpVaporPressure || isOctaneCetane || isGcMs) {
      return [
        {
          titleEn: 'Refinery Fuels, Crude Cut & Blending Release (ASTM / EN)',
          titleAr: 'اعتماد تشغيلات المصافي وخلط الوقود والنفط الخام',
          descEn: 'Verifies ASTM D86 distillation curve, D5191 summer/winter RVP volatility, RON/MON octane, D6371 cold filter plugging, and D5769 aromatics.',
          descAr: 'التحقق من منحنى التقطير D86، ضغط البخار الصيفي والشتوي RVP، رقم الأوكتان والسيتان، نقطة الانسكاب والتغيم والانسداد البارد.',
          icon: Factory,
          color: '#F59E0B',
        },
        {
          titleEn: 'Environmental Hydrocarbons, VOCs, PAHs & Fuel Trace Impurities',
          titleAr: 'الملوثات الهيدروكربونية، المركبات المتطايرة، والبصمات البيئية',
          descEn: 'GC-MS full-scan and SIM trace quantification of EPA 8270 SVOCs, BTEX, PAHs, oil-spill fingerprinting, and diesel sulfur/oxygenates.',
          descAr: 'رصد الملوثات العضوية المتطايرة VOCs و PAHs وبصمات التسرب النفطي في المياه والتربة والهواء وفق طرائق EPA و ASTM.',
          icon: Droplets,
          color: '#0284C7',
        },
        {
          titleEn: 'Pharma Nitrosamines, Residual Solvents & Lubricant Cold Flow',
          titleAr: 'المذيبات المتبقية الدوائية، النيتروزامينات، وزيوت التبريد',
          descEn: 'Ultra-trace GC-MS quantification of USP <467> Class 1/2 solvents and nitrosamine impurities alongside cold-flow diesel/wax QC.',
          descAr: 'تقدير المذيبات المتبقية والشوائب النزرة بالكتلة في المستحضرات الدوائية ومراقبة شمع البرافين وزيوت التشحيم.',
          icon: ShieldCheck,
          color: '#10B981',
        },
      ];
    }
    if (isTextureAnalyzer || isRancimatStability || isFiberAnalyzer || isNirFoodAnalyzer || isHeadspaceGasAnalyzer) {
      return [
        {
          titleEn: 'Grain Silos, Bakery Crumb Texture, Gelatin Bloom & Fiber QC',
          titleAr: 'مختبرات القمح والمخابز وجودة الجيلاتين والألياف الغذائية (ISO 12099 / 5498)',
          descEn: '30-second FT-NIR silo intake screening (protein/moisture/fat), AOAC 978.10 crude fiber extraction, and AACC 74-09 / Bloom rheology.',
          descAr: 'فحص شحنات الحبوب والدقيق خلال 30 ثانية عبر FT-NIR، وتقدير الألياف الخام بالبوتقات P2، وقياس طراوة الخبز وقوة جيل الجيلاتين.',
          icon: Salad,
          color: '#F59E0B',
        },
        {
          titleEn: 'Edible Oils Shelf-Life Stability & Antioxidant Efficacy (Rancimat)',
          titleAr: 'مقاومة تزنخ الزيوت والدهون واستقراء العمر الرفي بالـ Rancimat',
          descEn: '8-channel accelerated oxidation testing (AOCS Cd 12b-92 / ISO 6886) with automated Q10 warehouse shelf-life prediction.',
          descAr: 'قياس زمن الحث التأكسدي للزيوت النباتية والزبدة والمكسرات واختبار كفاءة التوكوفيرول وإكليل الجبل في إطالة العمر المخزني.',
          icon: Flame,
          color: '#10B981',
        },
        {
          titleEn: 'Modified Atmosphere Packaging (MAP) Residual O₂ & CO₂ Release',
          titleAr: 'فحص غازات التغليف المعدل MAP (%O₂ / %CO₂ / %N₂) وسلامة الحفظ',
          descEn: 'Monitors < 0.5% residual oxygen and antimicrobial CO₂ cushions across roasted coffee, meats, cheeses, and snack pouches.',
          descAr: 'منع الأكسدة والتعفن في اللحوم والأجبان والقهوة المحمصة عبر التحقق السريع من نقاوة الضخ الغازي وسلامة اللحام.',
          icon: ShieldCheck,
          color: '#0EA5E9',
        },
      ];
    }
    if (isFranzDiffusionTester || isDscThermalAnalyzer || isDlsZetaAnalyzer) {
      return [
        {
          titleEn: 'Topical Semisolid Release (IVRT) & Transdermal Permeation (IVPT)',
          titleAr: 'تحرر المراهم والكريمات (IVRT) والنفاذية الجلدية (USP <1724>)',
          descEn: 'Automated 6-cell Franz diffusion profiles verify SUPAC-SS lot-to-lot release equivalence across creams, gels, and patches.',
          descAr: 'تقييم ثبات تحرر المستحضرات الموضعية واللصاقات عبر الجلد بحساب تدفق هيغوتشي (Higuchi Flux) ومطابقة SUPAC-SS.',
          icon: Droplets,
          color: '#0EA5E9',
        },
        {
          titleEn: 'API Polymorphism, Glass Transition (Tg) & Excipient Compatibility',
          titleAr: 'التعدد البلوري للمواد الفعالة، التزجج Tg، وتبلور البوليمرات (DSC)',
          descEn: 'Modulated DSC resolves API crystal forms, lyophilized cake Tg, and HDPE/PP container crystallinity down to -90 °C.',
          descAr: 'الكشف المبكر عن تحول الأشكال البلورية أو تفاعل المادة الفعالة مع السواغات وضبط جودة العبوات الدوائية.',
          icon: Flame,
          color: '#F97316',
        },
        {
          titleEn: 'LNP / mRNA Nanoparticles & Monoclonal Antibody Aggregation (DLS / Zeta)',
          titleAr: 'توصيف اللقاحات الشحمية LNP والأجسام المضادة والجهد السطحي (DLS/Zeta)',
          descEn: '173° NIBS DLS and M3-PALS Zeta electrophoresis screen nanoparticle Z-average size (0.3 nm–10 µm), PDI, and ±mV stability.',
          descAr: 'قياس حجم الحويصلات النانوية ومؤشر التشتت PDI وجهد زيتا لضمان عدم تكتل المستحضرات الحيوية طوال فترة الصلاحية.',
          icon: Atom,
          color: '#8B5CF6',
        },
      ];
    }
    if (isFilterIntegrityTester || isVhpBiodecontaminationUnit || isMicrobiology) {
      return [
        {
          titleEn: 'Grade A/B Sterilizing Filter PUPSIT & Hydrophobic Vent Testing',
          titleAr: 'فحص سلامة فلاتر التعقيم 0.22 µm قبل وبعد التصفية (Annex 1 PUPSIT)',
          descEn: 'Automated Bubble Point, Forward Diffusion (±0.05 mL/min), and Water Intrusion Testing safeguard sterile injectables & biologics.',
          descAr: 'ضمان خلو مرشحات الحقن الوريدية والقطرات والأوساط المعقمة من أي ثقب مجهري عبر نقطة الفقاعة واختبار تسرب الماء WIT.',
          icon: ShieldCheck,
          color: '#06B6D4',
        },
        {
          titleEn: '6-Log Sterility Isolator & Cleanroom VHP Bio-Decontamination',
          titleAr: 'تعقيم عوازل فحص العقامة والغرف البيضاء ببخار VHP الجاف (6-Log)',
          descEn: 'Dry 35% H₂O₂ flash vaporization achieves ≥ 6-log Geobacillus spore reduction (Ct ≥ 4500) before catalytic aeration below 1 ppm.',
          descAr: 'تحقيق قتل بوغي شامل دون تكثف رطب داخل عوازل الاختبار وغرف التمرير مع تفكيك حفاز للبقايا لأقل من 1 ppm.',
          icon: Wind,
          color: '#10B981',
        },
        {
          titleEn: 'Aseptic Sterility, Endotoxin (LAL) & Environmental Microbiology QC',
          titleAr: 'مراقبة العقامة الدوائية، السموم البكتيرية LAL، وضبط البيئة النظيفة',
          descEn: 'Comprehensive sterile testing workflow uniting Steritest, membrane filtration, viable air sampling, and ATP/BI verification.',
          descAr: 'منظومة متكاملة لإطلاق التشغيلات المعقمة الخالية من التلوث البكتيري والبايروجين وفق دساتير USP و EU GMP.',
          icon: FlaskConical,
          color: '#0284C7',
        },
      ];
    }
    if (isCodReactorPhotometer || isBodRespirometer || isJarTester || isLcMsMs || isMercuryAnalyzer) {
      return [
        {
          titleEn: 'Municipal Wastewater, Effluent Compliance & Biodegradability',
          titleAr: 'مطابقة مياه الصرف الصحي والصناعي وكفاءة المعالجة البيولوجية',
          descEn: 'Quantifies EPA 410.4 COD, ISO 5815 BOD5 respiration curves, and ASTM D2035 coagulant jar-test alum/PAC dosing.',
          descAr: 'ضبط أحمال COD و BOD5 ومراقبة نسبة BOD5/COD وحساب الجرعة المثلى للشب والمخثرات في محطات المعالجة.',
          icon: Droplets,
          color: '#10B981',
        },
        {
          titleEn: 'Ultra-Trace Drinking Water PFAS, Pesticides & Heavy Metals (ppt)',
          titleAr: 'رصد الملوثات الأبدية PFAS والمبيدات والزئبق النزر في مياه الشرب (ppt)',
          descEn: 'Sub-ppt EPA 1633 PFAS/pesticide quantitation via LC-MS/MS MRM alongside 0.05 ng/L EPA 1631E CVAFS total mercury monitoring.',
          descAr: 'تحليل مركبات PFAS والمبيدات بحدود ppt عبر LC-MS/MS ورصد الزئبق الكلي بتقنية CVAFS دون أي تداخل من الكلوريدات.',
          icon: ShieldCheck,
          color: '#0284C7',
        },
        {
          titleEn: 'Industrial Process Cooling Water, Marine & Food Discharge QC',
          titleAr: 'مراقبة مياه المصانع والمراجل وتصريف المنشآت الغذائية والنفطية',
          descEn: 'Validates environmental discharge permits across cooling towers, refinery API separators, seawater intakes, and food effluents.',
          descAr: 'التحقق من حدود التصريف البيئي لمصافي النفط والمصانع الغذائية ومآخذ محطات التحلية حسب معايير EPA و ISO.',
          icon: Factory,
          color: '#06B6D4',
        },
      ];
    }
    if (isXrfAnalyzer || isBombCalorimeter || isFlashPointTester || isSoxhletExtractor || isTurbidityMeter) {
      return [
        {
          titleEn: 'Petrochemical Fuel, Sulfur & Flash Safety QC',
          titleAr: 'ضبط جودة الوقود، الكبريت، السعرات ونقطة الوميض',
          descEn: 'ASTM D4294 ED-XRF diesel sulfur (1 ppm), ASTM D93 Pensky-Martens flash safety, and ASTM D240 calorific energy.',
          descAr: 'قياس كبريت الديزل (ED-XRF)، نقطة الوميض للسلامة البترولية (ASTM D93)، والقيمة الحرارية للوقود والزيوت.',
          icon: Factory,
          color: '#F59E0B',
        },
        {
          titleEn: 'Food Fats, Gross Calories & Clean Water Nephelometry',
          titleAr: 'استخلاص الدهون الغذائية، السعرات الحرارية ونقاوة المياه',
          descEn: 'AOAC Randall crude fat extraction, oxygen bomb calorie verification, and EPA 180.1/USP <855> drinking & WFI water clarity.',
          descAr: 'استخلاص الدهن الخام في الأغذية والأعلاف (Soxhlet)، حرارة الاحتراق للأغذية، وفحص عكارة المياه الصيدلانية والبيئية.',
          icon: Salad,
          color: '#10B981',
        },
        {
          titleEn: 'Environmental Soil Organics, Heavy Metals & Catalyst Screening',
          titleAr: 'ملوثات التربة العضوية، المعادن الثقيلة، ومحفزات الأدوية',
          descEn: 'EPA 3540C PCB/PAH solvent extraction, EPA 6200 soil heavy-metal XRF, and USP <735> non-destructive palladium catalyst QC.',
          descAr: 'استخلاص مبيدات وملوثات التربة، المسح العنصري غير المتلف للمعادن السامة، ومراقبة متبقيات المحفزات الدوائية.',
          icon: ShieldCheck,
          color: '#0284C7',
        },
      ];
    }
    if (isElementalAshing) {
      return [
        {
          titleEn: 'Protein, Nitrogen & Ashing in Food & Feed',
          titleAr: 'البروتين الكلي والرماد في الأغذية والأعلاف والحبوب',
          descEn: 'AOAC Kjeldahl/Dumas total nitrogen conversion, gravimetric total ash in muffle furnaces, and trace metal microwave digestion.',
          descAr: 'تحديد البروتين بطريقة كيلدال ودوماس، تعيين نسبة الرماد الكلي، وهضم العينات الغذائية لتقدير المعادن الثقيلة.',
          icon: Salad,
          color: '#10B981',
        },
        {
          titleEn: 'Pharmaceutical Elemental Impurities & Sulfated Ash',
          titleAr: 'الشوائب المعدنية الدوائية والرماد الكبريتي (USP <232>/<281>)',
          descEn: 'Closed-vessel acid microwave digestion for USP <233> ICP-OES/MS prep and USP <281> residue on ignition.',
          descAr: 'الهضم الحمضي المغلق لتحضير عينات المعادن الدوائية (<232>/<233>) وفحص المتبقي بعد الحرق (<281>).',
          icon: Pill,
          color: '#0284C7',
        },
        {
          titleEn: 'Petrochemical Nitrogen & Environmental Soils',
          titleAr: 'النيتروجين والرماد البترولي وهضم التربة والرواسب',
          descEn: 'ASTM D5291 Dumas nitrogen in fuels, ASTM D482/D874 petroleum ash, and EPA 3051A/3052 soil/sludge acid digestion.',
          descAr: 'قياس النيتروجين والرماد في المشتقات النفطية والزيوت، وهضم عينات التربة والحمأة وفق طرائق EPA.',
          icon: Factory,
          color: '#F59E0B',
        },
      ];
    }
    if (isStabilityChamber) {
      return [
        {
          titleEn: 'ICH Q1A Long-Term, Intermediate & Accelerated Shelf-Life',
          titleAr: 'دراسات الثباتية الطويلة والمتسارعة لتحديد الصلاحية (ICH Q1A)',
          descEn: 'Continuous 25°C/60%RH, 30°C/65%RH, and 40°C/75%RH pharmaceutical stability programs.',
          descAr: 'حفظ التشغيلات الدوائية تحت ظروف المنطقة المناخية المحددة لتحديد تاريخ الانتهاء وتغيرات التحلل الكيميائي.',
          icon: Thermometer,
          color: '#0284C7',
        },
        {
          titleEn: 'ICH Q1B Photostability & Forced Degradation',
          titleAr: 'ثباتية الضوء الدوائية والتحلل الإجباري (ICH Q1B)',
          descEn: 'Controlled ≥1.2M lux-hr visible and ≥200 W·hr/m² UV-A exposure on exposed and packaged formulations.',
          descAr: 'تعريض المستحضرات الحساسة لجرعات ضوئية وفوق بنفسجية معايرة لتقييم فعالية العبوات الحاجبة للضوء.',
          icon: Zap,
          color: '#F59E0B',
        },
        {
          titleEn: 'Cold-Chain & Freeze-Thaw Excursion Simulation',
          titleAr: 'محاكاة انقطاع سلسلة التبريد واللقاحات والأغذية',
          descEn: 'Cyclic -20°C to +40°C stress testing for vaccines, IVD diagnostic kits, creams, and packaged beverages.',
          descAr: 'اختبار تحمل اللقاحات، الكواشف التشخيصية، والكريمات لتقلبات الحرارة الحادة أثناء الشحن والتخزين.',
          icon: ShieldCheck,
          color: '#10B981',
        },
      ];
    }
    if (isIcp || isUvVis || isFtir || isAas || isRaman) {
      return [
        {
          titleEn: 'Pharmaceutical Identity, Assay & Elemental Impurities',
          titleAr: 'تحقق الهوية، المعايرة، والشوائب العنصرية الدوائية',
          descEn: 'FTIR/Raman raw material & polymorph ID, UV-Vis pharmacopeial assays (<857>), and ICP/AAS heavy-metal screening (<232>/<233>).',
          descAr: 'مطابقة البصمة الطيفية للمواد الأولية (FTIR/Raman)، المعايرات الضوئية السريعة، وتقدير المعادن السامة بالبلازما والامتصاص الذري.',
          icon: Pill,
          color: '#0284C7',
        },
        {
          titleEn: 'Environmental Metals & Water Spectroscopy',
          titleAr: 'مراقبة المعادن الثقيلة والمياه البيئية',
          descEn: 'ppb/ppt quantification of As, Pb, Cd, Hg, and Cr by ICP/AAS plus UV-Vis nitrate/phosphate monitoring (EPA 200.7/200.8).',
          descAr: 'تعيين الرصاص والزرنيخ والكادميوم والزئبق بتراكيز الأجزاء بالمليار والمليون في مياه الشرب والصرف والتربة.',
          icon: Droplets,
          color: '#06B6D4',
        },
        {
          titleEn: 'Food Authenticity, Polymers & Petrochemical QC',
          titleAr: 'نقاوة الأغذية، البوليمرات، والمنتجات البترولية',
          descEn: 'FTIR edible oil/polymer identification, UV-Vis aromatics/PAH screening (ASTM D1840), and wear metals in lubricating oils (ASTM D5185).',
          descAr: 'كشف غش الزيوت والبوليمرات بالـ FTIR، وفحص معادن التآكل في زيوت المحركات والهيدروكربونات العطرية.',
          icon: Factory,
          color: '#F59E0B',
        },
      ];
    }
    if (isBalance || isChemicalAuxiliary || isSamplePrep) {
      return [
        {
          titleEn: 'Traceable Gravimetry & Compendial Preparation',
          titleAr: 'الوزن التحليلي المتتبع وتحضير المحاليل الدستورية',
          descEn: 'USP <41>/<1251> minimum-weight standard preparation, controlled drying, cold-chain storage, and fume containment.',
          descAr: 'تحضير المحاليل القياسية بدقة تتبعية عالية تحت ضبط الحرارة والرطوبة وسحب الأبخرة السامة وفق GLP/cGMP.',
          icon: Scale,
          color: '#0284C7',
        },
        {
          titleEn: 'Food, Clinical & Industrial Sample Handling',
          titleAr: 'تحضير وفصل العينات الغذائية والسريرية والصناعية',
          descEn: 'Centrifugal phase separation (serum & ASTM D4007 BS&W), SPE cleanup, evaporation, and Type I ultrapure water supply.',
          descAr: 'فصل المصل والرواسب بالطرد المركزي، الاستخلاص بالطور الصلب، تركيز المستخلصات، وتأمين المياه فائقة النقاء.',
          icon: FlaskConical,
          color: '#10B981',
        },
        {
          titleEn: 'ISO/IEC 17025 Metrology & Lab Biosafety',
          titleAr: 'المعايرة المترولوجية وسلامة بيئة المختبر',
          descEn: 'Routine E2/F1 weight verification, anti-static neutralization, thermo-hygrometer logging, and high-purity gas supply.',
          descAr: 'ضبط استقرار القياسات الوزنية وإزالة الشحنات الساكنة وتزويد أجهزة التحليل بغازات فائقة النقاء بأمان تام.',
          icon: ShieldCheck,
          color: '#8B5CF6',
        },
      ];
    }
    // Chromatography default (HPLC, UHPLC, GC, IC)
    return [
      {
        titleEn: 'Pharmaceutical & Biopharma QC',
        titleAr: 'الصناعات الدوائية والتقنية الحيوية',
        descEn: 'API assay, impurity & residual solvents (USP <467>/<621>), dissolution profiling, and peptide characterization.',
        descAr: 'معايرة المواد الفعالة (API)، كشف الشوائب والمذيبات المتبقية (USP <467>/<621>)، وتحليل محاليل الانحلال الدوائي.',
        icon: Pill,
        color: '#0284C7',
      },
      {
        titleEn: 'Food Safety & Nutrition',
        titleAr: 'سلامة الأغذية والمراقبة الغذائية',
        descEn: 'Screening pesticide residues, mycotoxins, vitamins, organic acids, FAMEs, and inorganic anions/cations.',
        descAr: 'كشف متبقيات المبيدات، السموم الفطرية، الفيتامينات، الأحماض الدهنية FAMEs، والأنيونات الغذائية.',
        icon: Salad,
        color: '#10B981',
      },
      {
        titleEn: 'Environmental & Clean Water',
        titleAr: 'المراقبة البيئية والمياه النقية',
        descEn: 'Quantifying VOCs, PAHs, PFAS, disinfection byproducts, and regulatory anions/cations (EPA 300.1 / 524.2).',
        descAr: 'تحليل المركبات العضوية المتطايرة VOCs، الهيدروكربونات العطرية PAHs، والأنيونات القياسية في مياه الشرب والصرف.',
        icon: Droplets,
        color: '#06B6D4',
      },
      {
        titleEn: 'Clinical & Forensic Toxicology',
        titleAr: 'السموم السريرية والطب الشرعي',
        descEn: 'Therapeutic drug monitoring (TDM), blood alcohol headspace GC, newborn metabolic screening, and forensic toxicology.',
        descAr: 'مراقبة التراكيز العلاجية للأدوية (TDM)، قياس الإيثانول والسموم المتطايرة في الدم، وفحوصات الاستقلاب والطب الشرعي.',
        icon: HeartPulse,
        color: '#EC4899',
      },
      {
        titleEn: 'Petrochemical & Energy',
        titleAr: 'البتروكيماويات وعلوم الطاقة',
        descEn: 'Detailed hydrocarbon analysis (DHA / ASTM D6730), biodiesel FAMEs, sour water anions, and Li-ion electrolyte profiling.',
        descAr: 'تحليل المكونات الهيدروكربونية التفصيلي (DHA)، وقود الديزل الحيوي، أملاح المياه الحامضية، وشوارد بطاريات الليثيوم.',
        icon: Factory,
        color: '#F59E0B',
      },
    ];
  })();

  // Helper function to return the accurate complete title for the collapsed pill button
  const getInstrumentPillTitle = () => {
    if (isFumeHood) return isArabic ? 'خزانة سحب الأبخرة الكيميائية' : 'Fume Hood';
    if (isCentrifuge) return isArabic ? 'جهاز الطرد المركزي المبرد' : 'Centrifuge';
    if (isRotaryEvaporator) return isArabic ? 'المبخر الدوار المخبري' : 'Rotary Evaporator';
    if (isUltrasonicBath) return isArabic ? 'حمام الأمواج الصوتية' : 'Ultrasonic Bath';
    if (isSpeManifold) return isArabic ? 'وحدة استخلاص الطور الصلب SPE' : 'SPE Manifold';
    if (isVortexMixer) return isArabic ? 'الخلاط الدوامي للعينات' : 'Vortex Mixer';
    if (isMagneticStirrer) return isArabic ? 'جهاز التحريك المغناطيسي' : 'Magnetic Stirrer';
    if (isSolventFiltration) return isArabic ? 'منظومة ترشيح المذيبات' : 'Solvent Filtration';
    if (isBottleTopDispenser) return isArabic ? 'موزع زجاجات الكواشف' : 'Bottle-Top Dispenser';
    if (isUltrapureWater) return isArabic ? 'محطة المياه فائقة النقاء' : 'Ultrapure Water';
    if (isGlasswareWasher) return isArabic ? 'غسالة الزجاجيات المخبرية' : 'Glassware Washer';
    if (isPhMeter) return isArabic ? 'مقياس الأس الهيدروجيني pH/ORP' : 'Research pH / ORP Meter';
    if (isConductivityMeter) return isArabic ? 'مقياس التوصيلية والمياه WFI' : 'WFI Conductivity Meter';
    if (isIseMeter) return isArabic ? 'محلل الأيونات الانتقائي ISE' : 'ISE Ion Analyzer';
    if (isTocAnalyzer) return isArabic ? 'محلل الكربون العضوي TOC' : 'TOC Analyzer (USP <643>)';
    if (isDissolvedOxygen) return isArabic ? 'مقياس الأكسجين المذاب LDO/BOD' : 'Optical DO / BOD Meter';
    if (isWaterBath) return isArabic ? 'الحمام المائي الحراري 25.0 °C' : '25.0 °C Calibration Bath';
    if (isIchClimaticChamber) return isArabic ? 'مقصورة الثبات المناخي ICH Q1A' : 'ICH Climatic Chamber';
    if (isPhotostabilityChamber) return isArabic ? 'مقصورة الثبات الضوئي ICH Q1B' : 'Photostability Chamber';
    if (isThermalCyclingChamber) return isArabic ? 'حجرة التجميد والذوبان (−20..+60 °C)' : 'Freeze-Thaw Chamber';
    if (isDumasAnalyzer) return isArabic ? 'محلل النيتروجين بالاحتراق Dumas' : 'Dumas N₂ Analyzer';
    if (isKjeldahlSystem) return isArabic ? 'منظومة كيلدال للهضم والتقطير' : 'Kjeldahl Digestion & Steam';
    if (isMuffleFurnace) return isArabic ? 'فرن الترميد الخزفي 1200 °C' : 'Muffle Furnace 1200 °C';
    if (isMicrowaveDigester) return isArabic ? 'جهاز الهضم بالميكروويف المغلق' : 'Microwave Digester';
    if (isPharmaRefrigerator) return isArabic ? 'ثلاجة الحفظ الصيدلانية 2–8 °C' : 'Pharma Fridge 2–8 °C';
    if (isIrThermometer) return isArabic ? 'مقياس الحرارة الليزري IR' : 'IR Cold-Chain Pyrometer';
    if (isVacuumDesiccator) return isArabic ? 'المجفف الزجاجي بالتفريغ' : 'Vacuum Desiccator';
    if (isAntistaticIonizer) return isArabic ? 'مؤيّن الشحنات الاستاتيكية' : 'Anti-Static Ionizer';
    if (isThermoHygrometer) return isArabic ? 'مقياس الحرارة والرطوبة والضغط' : 'Thermo-Hygro-Barometer';
    if (isGasGenerator) return isArabic ? 'مولد غازات H₂ / N₂ / Zero-Air' : 'PEM/PSA Gas Generator';
    if (isRaman) return isArabic ? 'مطياف رامان (Raman)' : 'Raman Spectrometer';
    if (isDissolution) return isArabic ? 'جهاز فحص الانحلال (Dissolution)' : 'Dissolution Tester';
    if (isHardness) return isArabic ? 'جهاز قياس الصلابة (Hardness)' : 'Hardness Tester';
    if (isViscometer) return isArabic ? 'مقياس اللزوجة (Viscometer)' : 'Rotational Viscometer';
    if (isParticleSize) return isArabic ? 'محلل حجم الجسيمات بالليزر' : 'Particle Size Analyzer';
    if (isDisintegration) return isArabic ? 'جهاز فحص التفكك (Disintegration)' : 'Disintegration Tester';
    if (isFriability) return isArabic ? 'جهاز فحص الهشاشة (Friability)' : 'Friability Tester';
    if (isDensity) return isArabic ? 'مقياس الكثافة ومعامل الانكسار' : 'Density & Refractometer';
    if (isMelting) return isArabic ? 'جهاز قياس نقطة الانصهار' : 'Melting Point Apparatus';
    if (isWeightVariationBalance) return isArabic ? 'ميزان تجانس الأوزان IPC' : 'Weight Variation Balance';
    if (isMediaDegasser) return isArabic ? 'وحدة نزع غازات الانحلال' : 'Media Degasser';
    if (isPolarimeter) return isArabic ? 'مقياس الاستقطاب الضوئي' : 'Optical Polarimeter';
    if (isTappedDensitySieve) return isArabic ? 'الكثافة المطروقة والمناخل 3D' : 'Tapped Density & Sieve';
    if (isVacuumLeakTester) return isArabic ? 'فحص التسرب بالتفريغ' : 'Vacuum Leak Tester';
    if (isCbcHematology) return isArabic ? 'محلل أمراض الدم CBC' : '5-Part CBC Hematology';
    if (isCoagulationAnalyzer) return isArabic ? 'محلل تخثر الدم PT/aPTT' : 'Coagulation Analyzer';
    if (isClinicalChemistry) return isArabic ? 'محلل الكيمياء السريرية' : 'Clinical Chemistry';
    if (isCliaElisa) return isArabic ? 'محلل المناعة CLIA / ELISA' : 'CLIA / ELISA Immunoassay';
    if (isAbgIse) return isArabic ? 'محلل غازات الدم والشوارد' : 'ABG & ISE Analyzer';
    if (isDnaRnaExtractor) return isArabic ? 'مستخلص الأحماض النووية' : 'DNA/RNA Extractor';
    if (isQpcrCycler) return isArabic ? 'جهاز Real-Time qPCR' : 'Real-Time qPCR Cycler';
    if (isNgsSequencer) return isArabic ? 'التسلسل الجيني NGS' : 'Benchtop NGS Sequencer';
    if (isNanodropFluorometer) return isArabic ? 'النقاوة NanoDrop / Qubit' : 'NanoDrop & Qubit QC';
    if (isSangerSequencer) return isArabic ? 'التسلسل بالشعيرات Sanger' : '8-Cap Sanger Sequencer';
    if (isUrinalysisAnalyzer) return isArabic ? 'محلل البول الآلي 40x' : 'Automated Urinalysis 40x';
    if (isBloodBankAnalyzer) return isArabic ? 'مصرف الدم ببطاقات الجل' : 'Blood Bank Gel-Card CAT';
    if (isWaterActivityMeter) return isArabic ? 'مقياس النشاط المائي aw' : 'Water Activity Meter (aw)';
    if (isCapillaryViscometer) return isArabic ? 'مقياس اللزوجة الشعري' : 'Capillary Viscometer';
    if (isOsmometer) return isArabic ? 'مقياس الأسموزية الدوائي' : 'Freezing-Pt Osmometer';
    if (isPowderFlowTester) return isArabic ? 'جهاز انسياب المساحيق' : 'Powder Flowability Tester';
    if (isHeliumPycnometer) return isArabic ? 'بيكنومتر الهيليوم الحقيقي' : 'Helium True Pycnometer';
    if (isSubvisibleParticleCounter) return isArabic ? 'عداد الجسيمات الليزري HIAC' : 'Sub-Visible Particle Counter';
    if (isTorqueSealTester) return isArabic ? 'مختبر العزم ولحام التغليف' : 'Torque & Seal Peel Tester';
    if (isSoxhletExtractor) return isArabic ? 'مستخلص سوكسليت/راندال' : 'Soxhlet Fat Extractor';
    if (isTurbidityMeter) return isArabic ? 'مقياس عكارة المياه NTU' : 'Nephelometric Turbidity';
    if (isXrfAnalyzer) return isArabic ? 'مطياف الأشعة السينية ED-XRF' : 'ED-XRF Spectrometer';
    if (isBombCalorimeter) return isArabic ? 'المسعر الحراري القنبلي' : 'Oxygen Bomb Calorimeter';
    if (isFlashPointTester) return isArabic ? 'جهاز نقطة الوميض D93' : 'Pensky-Martens Flash Pt';
    if (isAstmDistillation) return isArabic ? 'التقطير الجوي ASTM D86' : 'ASTM D86 Distillation';
    if (isPourCloudPoint) return isArabic ? 'الانسكاب والتغيم والـ CFPP' : 'Pour / Cloud / CFPP';
    if (isRvpVaporPressure) return isArabic ? 'ضغط البخار D5191 (RVP)' : 'Mini-RVP D5191';
    if (isOctaneCetane) return isArabic ? 'محلل الأوكتان والسيتان NIR' : 'NIR Octane / Cetane';
    if (isGcMs) return isArabic ? 'مطياف الكتلة GC-MS' : 'GC-MS Quadrupole';
    if (isCodReactorPhotometer) return isArabic ? 'مفاعل COD والضوئي' : 'COD Reactor & VIS';
    if (isBodRespirometer) return isArabic ? 'جهاز التنفس BOD5' : 'BOD5 Respirometer';
    if (isJarTester) return isArabic ? 'مختبر التخثير Jar Test' : '6-Paddle Jar Tester';
    if (isLcMsMs) return isArabic ? 'مطياف LC-MS/MS QQQ' : 'LC-MS/MS QQQ';
    if (isMercuryAnalyzer) return isArabic ? 'محلل الزئبق CVAFS' : 'CVAFS Mercury';
    if (isTextureAnalyzer) return isArabic ? 'محلل القوام TPA' : 'Texture Analyzer';
    if (isRancimatStability) return isArabic ? 'محلل الثبات Rancimat' : 'Rancimat OSI';
    if (isFiberAnalyzer) return isArabic ? 'محلل الألياف الخام' : 'Crude Fiber';
    if (isNirFoodAnalyzer) return isArabic ? 'مطياف FT-NIR الغذائي' : 'FT-NIR Food';
    if (isHeadspaceGasAnalyzer) return isArabic ? 'غاز التغليف MAP O2/CO2' : 'MAP Gas O2/CO2';
    if (isFranzDiffusionTester) return isArabic ? 'خلايا فرانز IVRT/IVPT' : 'Franz Diffusion IVRT';
    if (isDscThermalAnalyzer) return isArabic ? 'المسح الحراري DSC' : 'Modulated DSC';
    if (isDlsZetaAnalyzer) return isArabic ? 'النانومترية DLS & Zeta' : 'DLS & Zeta Potential';
    if (isFilterIntegrityTester) return isArabic ? 'سلامة الفلاتر PUPSIT' : 'Filter Integrity 0.22µm';
    if (isVhpBiodecontaminationUnit) return isArabic ? 'التعقيم الجاف VHP' : 'VHP Bio-Decon Unit';
    if (isMicroBalance) return isArabic ? 'ميزان الميكرو والألترا-ميكرو (0.1 µg)' : 'Ultra-Micro Balance (0.1 µg)';
    if (isTopLoadingBalance) return isArabic ? 'ميزان الدقة العلوية (6.2 kg)' : 'Precision Top-Loading Balance';
    if (isMoistureAnalyzer) return isArabic ? 'ميزان تحليل الرطوبة بالهالوجين' : 'Halogen Moisture Analyzer';
    if (isGravimetricDiluter) return isArabic ? 'جهاز التحضير والتخفيف الوزني الآلي' : 'Automated Gravimetric Diluter';
    if (isCalibrationWeights) return isArabic ? 'طقم كتل المعايرة OIML E1/E2' : 'OIML E1/E2 Calibration Weights';
    if (isBalance) return isArabic ? 'الميزان التحليلي الإلكتروني' : 'Analytical Balance';
    if (isUhplc) return isArabic ? 'نظام UHPLC فائق الأداء (1500 بار)' : 'UHPLC 1500-Bar';
    if (isGc) return isArabic ? 'نظام كروماتوغرافيا الغاز GC 8890' : 'GC 8890 System';
    if (isIc) return isArabic ? 'نظام الكروماتوغرافيا الأيونية IC' : 'IC HPIC System';
    if (isIcp) return isArabic ? 'مطياف البلازما ICP-OES / MS' : 'ICP-OES / MS';
    if (isUvVis) return isArabic ? 'مقياس الطيف الضوئي UV-Vis' : 'UV-Vis Spectrophotometer';
    if (isFtir) return isArabic ? 'مطياف فورييه للأشعة تحت الحمراء FTIR' : 'FTIR Spectrometer';
    if (isAas) return isArabic ? 'مطياف الامتصاص الذري AAS' : 'AAS Spectrometer';
    if (isHplc) return isArabic ? 'نظام كروماتوغرافيا السائل HPLC 1260' : 'HPLC 1260 System';
    return isArabic
      ? (instrument?.nameAr || 'نظام تحليلي مخبري')
      : (instrument?.nameEn || 'Analytical Laboratory System');
  };

  // Helper function to return the full headline title for the expanded hero card
  const getInstrumentFullTitle = () => {
    if (isFumeHood) return isArabic ? 'خزانة سحب الأبخرة الكيميائية والمذيبات' : 'Chemical Laboratory Fume Hood & Solvent Station';
    if (isCentrifuge) return isArabic ? 'جهاز الطرد المركزي المخبري عالي السرعة المبرد' : 'High-Speed Refrigerated Laboratory Centrifuge';
    if (isRotaryEvaporator) return isArabic ? 'المبخر الدوار المخبري عالي الدقة لتركيز المذيبات' : 'Precision Laboratory Rotary Vacuum Evaporator';
    if (isUltrasonicBath) return isArabic ? 'حمام الموجات فوق الصوتية لإزالة الغازات والاستخلاص' : 'Multi-Frequency Ultrasonic Degasser & Sonicator';
    if (isSpeManifold) return isArabic ? 'منظومة الاستخلاص بالطور الصلب بالتفريغ (SPE Manifold)' : 'Solid Phase Extraction (SPE) Vacuum Manifold';
    if (isVortexMixer) return isArabic ? 'جهاز الخلط الدوامي فائق السرعة للعينات' : 'Digital Touch High-Speed Vortex Mixer';
    if (isMagneticStirrer) return isArabic ? 'جهاز التحريك المغناطيسي مع التسخين الرقمي ومستشعر الحرارة' : 'Digital Magnetic Hotplate Stirrer with External Pt1000';
    if (isSolventFiltration) return isArabic ? 'منظومة ترشيح وتفريغ غازات الأطوار المتحركة بالتفريغ (USP <621>)' : 'All-Glass Vacuum Solvent Filtration Assembly (USP <621>)';
    if (isBottleTopDispenser) return isArabic ? 'موزع السوائل الرقمي عالي الدقة لزجاجات الكواشف' : 'Digital Bottle-Top Reagent Dispenser';
    if (isUltrapureWater) return isArabic ? 'محطة إنتاج المياه فائقة النقاء للصناعات الدوائية Type 1' : 'Pharmaceutical Type 1 Ultrapure Water Polishing System';
    if (isGlasswareWasher) return isArabic ? 'غسالة ومجففة الزجاجيات المخبرية الأوتوماتيكية الحرارية' : 'Automatic Thermal Disinfector & Glassware Washer';
    if (isPhMeter) return isArabic ? 'جهاز قياس الأس الهيدروجيني والجهد الكهربائي المخبري الدقيق (pH/mV/ORP)' : 'Research-Grade Benchtop pH / mV / ORP Meter';
    if (isConductivityMeter) return isArabic ? 'جهاز قياس التوصيلية الكهربائية والمقاومة النوعية والأملاح (USP <645>)' : 'Pharmaceutical Water Conductivity, Resistivity & TDS Meter';
    if (isIseMeter) return isArabic ? 'جهاز تحليل الأيونات بالأقطاب الانتقائية للأيونات (ISE Analyzer)' : 'Ion-Selective Electrode (ISE) & Potentiometric Ion Analyzer';
    if (isTocAnalyzer) return isArabic ? 'جهاز تحليل الكربون العضوي الكلي (Total Organic Carbon / TOC Analyzer)' : 'Total Organic Carbon (TOC) Analyzer (UV-Persulfate / Membrane)';
    if (isDissolvedOxygen) return isArabic ? 'جهاز قياس الأكسجين المذاب البصري والكهروكيميائي (Optical LDO & BOD)' : 'Optical Luminescence (LDO) & Polarographic Dissolved Oxygen / BOD Meter';
    if (isWaterBath) return isArabic ? 'الحمام المائي الحراري الدوراني للمعايرة (Thermostatic Water Bath 25.0 °C)' : 'Precision Circulating Thermostatic Calibration Water Bath (25.0 °C)';
    if (isIchClimaticChamber) return isArabic ? 'مقصورة الثبات المناخي الدوائية (ICH Q1A Stability Chamber — الحرارة والرطوبة)' : 'ICH Q1A(R2) Multi-Zone Climatic Stability Chamber (25°C/60% RH | 40°C/75% RH)';
    if (isPhotostabilityChamber) return isArabic ? 'مقصورة اختبار الثبات الضوئي للأدوية (ICH Q1B Photostability Chamber)' : 'ICH Q1B Option 2 Photostability Test Chamber (Near-UV + Visible)';
    if (isThermalCyclingChamber) return isArabic ? 'حجرة الصدمة الحرارية ودورات التجميد والذوبان (−20 °C إلى +60 °C)' : 'Freeze-Thaw & Cold-Chain Thermal Excursion Stability Chamber (−20 °C to +60 °C)';
    if (isDumasAnalyzer) return isArabic ? 'محلل النيتروجين والبروتين بطريقة الاحتراق الفوري (Dumas Combustion TCD)' : 'Dumas Combustion Total Nitrogen & Protein Analyzer (USP <1057>)';
    if (isKjeldahlSystem) return isArabic ? 'منظومة كيلدال للهضم الحمضي والتقطير بالبخار داخل الساحبة (USP <461>)' : 'Kjeldahl Acid Block Digester & Steam Distillation System (Fume Hood)';
    if (isMuffleFurnace) return isArabic ? 'فرن الترميد الخزفي عالي الحرارة لبقايا الحرق والرماد (Muffle Furnace 1200 °C)' : 'High-Temperature Ceramic Muffle Furnace 1200 °C (USP <281> Sulfated Ash)';
    if (isMicrowaveDigester) return isArabic ? 'نظام الهضم الحمضي المغلق عالي الضغط بالميكروويف (Microwave Digester USP <233>)' : 'Closed-Vessel High-Pressure Microwave Acid Digestion System (USP <233>)';
    if (isPharmaRefrigerator) return isArabic ? 'ثلاجة حفظ العينات الصيدلانية المراقبة 2–8 °C (Quarantine Cold-Chain)' : 'Monitored 2–8 °C Pharmaceutical Quarantine Refrigerator (USP <1079>)';
    if (isIrThermometer) return isArabic ? 'مقياس الحرارة الليزري غير التلامسي لفحص شحنات سلسلة التبريد (IR Pyrometer)' : 'Calibrated Non-Contact Infrared Cold-Chain Thermometer (ε Adjustable)';
    if (isVacuumDesiccator) return isArabic ? 'المجفف الزجاجي بالتفريغ لحفظ المعايير المرجعية وتبريد البوتقات' : 'Borosilicate Glass Vacuum Desiccator for Standards & Crucibles (<2% RH)';
    if (isAntistaticIonizer) return isArabic ? 'مؤيّن تفريغ الشحنات الاستاتيكية ثنائي القطب لغرفة الموازين (USP <41>)' : 'Bipolar High-Frequency AC Anti-Static Ionizer (< ±10 V Offset)';
    if (isThermoHygrometer) return isArabic ? 'مقياس الحرارة والرطوبة والضغط الجوي الرقمي المعاير لحساب الطفو الهوائي' : 'NIST Digital Thermo-Hygrometer & CIPM Air-Buoyancy Barometer';
    if (isGasGenerator) return isArabic ? 'محطة توليد الغازات المخبرية عالية النقاوة (PEM H₂ / PSA N₂ / Zero-Air)' : 'Integrated PEM H₂ / PSA N₂ / Catalytic Zero-Air Gas Generator Stack';
    if (isRaman) return isArabic ? 'مطياف رامان الليزري التباؤري (Confocal Raman)' : 'Confocal Laser Raman Platform';
    if (isDissolution) return isArabic ? 'جهاز فحص الانحلال والذوبان الدوائي (USP Dissolution)' : 'USP Dissolution Tester (Apparatus 1 & 2)';
    if (isHardness) return isArabic ? 'جهاز فحص صلابة وأبعاد الأقراص الدوائية' : 'Tablet Hardness & Multi-Parameter Tester';
    if (isViscometer) return isArabic ? 'جهاز قياس اللزوجة والانسيابية الدوراني' : 'Rotational Viscometer & Rheometer';
    if (isParticleSize) return isArabic ? 'جهاز قياس حجم الجسيمات بالحيود الليزري' : 'Laser Diffraction Particle Size Analyzer';
    if (isDisintegration) return isArabic ? 'جهاز فحص زمن التفكك الدوائي للأقراص' : 'Tablet & Capsule Disintegration Tester';
    if (isFriability) return isArabic ? 'جهاز فحص هشاشة وتفتت الأقراص الدوائية' : 'Tablet Friability & Abrasion Tester';
    if (isDensity) return isArabic ? 'مقياس الكثافة ومعامل الانكسار الرقمي' : 'Digital Density Meter & Refractometer';
    if (isMelting) return isArabic ? 'جهاز قياس نقطة الانصهار الآلي المتقدم' : 'Automatic Melting Point Apparatus';
    if (isWeightVariationBalance) return isArabic ? 'ميزان فحص تجانس أوزان الأقراص والكبسولات الآلي (USP <905>)' : 'Automated 20-Unit Tablet/Capsule Weight Variation IPC Balance (USP <905>)';
    if (isMediaDegasser) return isArabic ? 'وحدة تحضير ونزع غازات وتسخين أوساط الانحلال (USP <1092>)' : 'Closed-Loop Vacuum-Thermal Dissolution Media Degasser & Dispenser (USP <1092>)';
    if (isPolarimeter) return isArabic ? 'مقياس الاستقطاب الضوئي الرقمي الآلي 589 nm (USP <781>)' : 'Automatic Digital 589 nm Optical Polarimeter for Chiral Purity (USP <781>)';
    if (isTappedDensitySieve) return isArabic ? 'جهاز الكثافة المطروقة وهزاز المناخل التحليلية 3D (USP <616>/<786>)' : 'USP <616> Mechanical Tapped Density Volumeter & 3D Sieve Shaker (USP <786>)';
    if (isVacuumLeakTester) return isArabic ? 'جهاز فحص التسرب بالتفريغ وصبغة الميثيلين للأشرطة والقوارير (USP <1207>)' : 'Cast Acrylic Vacuum & 0.1% Methylene Blue Blister/Vial Leak Tester (USP <1207>)';
    if (isCbcHematology) return isArabic ? 'محلل أمراض الدم الآلي الخماسي بالتدفق الخلوي والمعاوقة (5-Part Diff CBC)' : 'Automated 5-Part Differential CBC Hematology Analyzer (Flow Cytometry & Impedance)';
    if (isCoagulationAnalyzer) return isArabic ? 'محلل تخثر الدم الآلي لـ PT/INR و aPTT و D-Dimer (CLSI H47)' : 'Automated Optical & Mechanical Hemostasis / Coagulation Analyzer (CLSI H47)';
    if (isClinicalChemistry) return isArabic ? 'محلل الكيمياء السريرية الآلي عالي الإنتاجية مع وحدة الشوارد ISE' : 'High-Throughput Automated Photometric Clinical Chemistry & ISE Analyzer';
    if (isCliaElisa) return isArabic ? 'محلل المقايسة المناعية بالتألق الكيميائي والخرز المغناطيسي (CLIA / ELISA)' : 'Paramagnetic Bead CLIA / ELISA Chemiluminescence Immunoassay Workstation';
    if (isAbgIse) return isArabic ? 'محلل غازات الدم الشرياني والأكسيمتري والشوارد الإسعافي (ABG & ISE)' : 'STAT Arterial Blood Gas, CO-Oximetry & Direct Whole-Blood ISE Analyzer';
    if (isDnaRnaExtractor) return isArabic ? 'جهاز الاستخلاص الآلي للحمض النووي بالخرز المغناطيسي (Pre-PCR +15 Pa)' : 'Automated 96-Rod Magnetic-Bead DNA/RNA Extraction Workstation (Pre-PCR)';
    if (isQpcrCycler) return isArabic ? 'جهاز تفاعل البوليميراز المتسلسل الكمي 6 قنوات (Real-Time qPCR Post-PCR)' : '6-Channel Real-Time Quantitative PCR Thermal Cycler (Post-PCR −15 Pa)';
    if (isNgsSequencer) return isArabic ? 'جهاز التسلسل الجيني من الجيل التالي بالتضخيم الجسري (Benchtop NGS / SBS)' : 'Benchtop Next-Generation Sequencing System (Patterned Flow Cell SBS — Post-PCR)';
    if (isNanodropFluorometer) return isArabic ? 'مقياس الطيف الميكروي والنقاوة الوراثية والفلورة (NanoDrop & Qubit dsDNA)' : 'Microvolume 1–2 µL UV-Vis Spectrophotometer & Qubit dsDNA Fluorometer (Pre-PCR)';
    if (isSangerSequencer) return isArabic ? 'محلل التسلسل الجيني بـ 8 شعيرات كهربائية والليزر (Multi-Capillary Sanger LIF)' : '8-Capillary Sanger Genetic Analyzer & STR Fragment Sizing System (15 kV LIF)';
    if (isUrinalysisAnalyzer) return isArabic ? 'محلل البول الآلي بالتدفق الخلوي والتصوير المجهري الرقمي 40x والكيمياء الجافة' : 'Automated Flow-Cytometry 40x Digital Microscopy & 12-Pad Strip Urinalysis Workstation';
    if (isBloodBankAnalyzer) return isArabic ? 'محلل مصرف الدم والمناعة الدموية ببطاقات الجل (Blood Bank Gel-Card AABB)' : 'Automated Blood Bank Immunohematology Gel-Card Analyzer (CAT ABO/RhD & Crossmatch)';
    if (isWaterActivityMeter) return isArabic ? 'جهاز قياس النشاط المائي بالمرآة المبردة ونقطة الندى (USP <1112>)' : 'Chilled-Mirror Dew-Point Water Activity Meter (aw — USP <1112> / ISO 18787)';
    if (isCapillaryViscometer) return isArabic ? 'مقياس اللزوجة الحركية الشعري الأوتوماتيكي بأوبيلود (USP <911> / ASTM D445)' : 'Automated Ubbelohde Kinematic Capillary Viscometer (USP <911> / ASTM D445)';
    if (isOsmometer) return isArabic ? 'مقياس الأسموزية والمحاليل الوريدية بانخفاض نقطة التجمد (USP <785>)' : 'Freezing-Point Depression Micro-Osmometer for Parenterals (USP <785>)';
    if (isPowderFlowTester) return isArabic ? 'جهاز قياس انسيابية المساحيق وزاوية الراحة والأقماع (USP <1174>)' : 'Powder Flowability, Orifice & Laser Angle of Repose Tester (USP <1174>)';
    if (isHeliumPycnometer) return isArabic ? 'بيكنومتر الهيليوم لقياس الكثافة الحقيقية للمساحيق والمسامية (USP <699>)' : 'Helium Gas Displacement True Density Pycnometer (USP <699> / ASTM B923)';
    if (isSubvisibleParticleCounter) return isArabic ? 'عداد الجسيمات دون المرئية الليزري للحقن والزيوت (HIAC — USP <788>)' : 'Laser Light Obscuration Sub-Visible Liquid Particle Counter (HIAC — USP <788>)';
    if (isTorqueSealTester) return isArabic ? 'مختبر عزم أغطية العبوات، قوة تقشير اللحام وسماكة الرقائق (USP <671> / ASTM F88)' : 'Digital Cap Torque, ASTM F88 Heat-Seal Peel & Foil Thickness Bench';
    if (isSoxhletExtractor) return isArabic ? 'مستخلص سوكسليت وراندال الآلي للدهون والمذيبات العضوية (AOAC / EPA 3540C)' : 'Automated 6-Position Randall / Soxhlet Solvent & Crude Fat Extractor';
    if (isTurbidityMeter) return isArabic ? 'مقياس عكارة المياه النفيلومتري بالليزر 90° (EPA 180.1 / ISO 7027 / USP <855>)' : 'Nephelometric 90° Scattering Turbidity & Haze Meter (EPA 180.1 / ISO 7027)';
    if (isXrfAnalyzer) return isArabic ? 'مطياف الأشعة السينية المشتت للطاقة لتحليل الكبريت والمعادن (ED-XRF / ASTM D4294)' : 'Energy-Dispersive X-Ray Fluorescence Spectrometer (ED-XRF — ASTM D4294 / EPA 6200)';
    if (isBombCalorimeter) return isArabic ? 'المسعر الحراري الأكسجيني الأيزوبيريبولي للوقود والأغذية (ASTM D240 / D5865)' : 'Isoperibol High-Pressure Oxygen Bomb Calorimeter (ASTM D240 / D5865 / ISO 9831)';
    if (isFlashPointTester) return isArabic ? 'جهاز اختبار نقطة الوميض بالكأس المغلق لبنسكي-مارتنز (ASTM D93 / EP 2.2.4)' : 'Automated Pensky-Martens Closed-Cup Flash Point Tester (ASTM D93 / ISO 2719)';
    if (isAstmDistillation) return isArabic ? 'جهاز التقطير الجوي الآلي للمشتقات النفطية (ASTM D86 / ISO 3405)' : 'Automated Atmospheric Distillation Analyzer (ASTM D86 / ISO 3405)';
    if (isPourCloudPoint) return isArabic ? 'جهاز نقطة الانسكاب والتغيم والانسداد البارد للوقود (ASTM D97 / D2500 / D6371)' : 'Automated Pour Point, Cloud Point & CFPP Cryo Analyzer (ASTM D97 / D2500 / D6371)';
    if (isRvpVaporPressure) return isArabic ? 'محلل ضغط البخار الجاف للوقود والنفط الخام (Mini-RVP ASTM D5191)' : 'Mini-Method Reid Vapor Pressure (DVPE) Analyzer (ASTM D5191 / D6378)';
    if (isOctaneCetane) return isArabic ? 'محلل رقم الأوكتان والسيتان الطيفي بالأشعة تحت الحمراء القريبة (NIR ASTM D2699/D613)' : 'Near-Infrared Octane (RON/MON) & Cetane Fuel Analyzer (ASTM D2699 / D613)';
    if (isGcMs) return isArabic ? 'منظومة كروماتوغرافيا الغاز المقترنة بمطياف الكتلة الرباعي (GC-MS EI 70eV)' : 'Coupled Gas Chromatography – Single Quadrupole Mass Spectrometer (GC-MS)';
    if (isCodReactorPhotometer) return isArabic ? 'مفاعل الهضم الحراري COD 150 °C ومقياس الطيف الباركودي (EPA 410.4 / ISO 15705)' : '24-Well Dual-Zone 150 °C COD Thermoreactor & Barcode Photometer (EPA 410.4)';
    if (isBodRespirometer) return isArabic ? 'جهاز قياس التنفس المانومتري للأكسجين الحيوي الممتص (BOD5 20.0 °C ISO 5815)' : '6-Channel Manometric BOD5 Respirometer & 20.0 °C Incubator (ISO 5815 / SM 5210 D)';
    if (isJarTester) return isArabic ? 'جهاز فحص التخثير والترويب سداسي الأذرع لمعالجة المياه (Jar Test ASTM D2035)' : '6-Paddle Flocculation & Coagulation Jar Tester with Floc Illuminator (ASTM D2035)';
    if (isLcMsMs) return isArabic ? 'منظومة كروماتوغرافيا السائل ومطياف الكتلة الثلاثي رباعي الأقطاب (LC-MS/MS QQQ — EPA 1633)' : 'PFAS-Free UHPLC – Triple Quadrupole Mass Spectrometer (LC-MS/MS QQQ — EPA 1633)';
    if (isMercuryAnalyzer) return isArabic ? 'محلل الزئبق النزر بالفلورة الذرية للبخار البارد وتلغيم الذهب (CVAFS EPA 1631E)' : 'Cold-Vapor Atomic Fluorescence Ultra-Trace Mercury Analyzer (CVAFS — EPA 1631E)';
    if (isTextureAnalyzer) return isArabic ? 'محلل القوام والخواص الريولوجية للأغذية والجيلاتين (TPA / Bloom ISO 11036)' : 'Food & Gel Texture Profile Analyzer (TPA / Bloom Strength — ISO 11036)';
    if (isRancimatStability) return isArabic ? 'محلل الثبات التأكسدي المتسارع للزيوت والدهون ذو الـ 8 قنوات (Rancimat ISO 6886)' : '8-Channel Accelerated Oil & Fat Oxidative Stability Analyzer (Rancimat — ISO 6886)';
    if (isFiberAnalyzer) return isArabic ? 'محلل الألياف الخام والغذائية الآلي سداسي الأعمدة (Weende / Van Soest AOAC 978.10)' : 'Automated 6-Position Weende & Van Soest Crude Fiber Extractor (AOAC 978.10)';
    if (isNirFoodAnalyzer) return isArabic ? 'مطياف الأشعة تحت الحمراء القريبة بتحويل فورييه للأغذية والحبوب (FT-NIR ISO 12099)' : 'FT-NIR Rapid Food, Grain & Dairy Composition Spectrometer (ISO 12099)';
    if (isHeadspaceGasAnalyzer) return isArabic ? 'محلل غازات الفراغ الرأسي في عبوات التغليف المعدل O₂/CO₂ (MAP ASTM F2714)' : 'MAP Packaging Headspace O₂/CO₂ Gas Analyzer (ASTM F2714 / ISO 14422)';
    if (isFranzDiffusionTester) return isArabic ? 'جهاز خلايا فرانز الآلي لتحرر المستحضرات الموضعية والنفاذية الجلدية (USP <1724>)' : 'Automated 6-Cell Franz Vertical Diffusion & Semisolid Release System (USP <1724>)';
    if (isDscThermalAnalyzer) return isArabic ? 'جهاز المسح الحراري التفاضلي للانصهار والتبلور والأشكال البلورية (Modulated DSC USP <891>)' : 'Differential Scanning Calorimeter — Modulated DSC Thermal Analyzer (USP <891> / ISO 11357)';
    if (isDlsZetaAnalyzer) return isArabic ? 'محلل تشتت الضوء الديناميكي والجهد السطحي للجسيمات النانوية واللقاحات (DLS / Zeta USP <432>)' : 'Dynamic Light Scattering & Zeta Potential Nanoparticle Analyzer (173° NIBS / M3-PALS — USP <432>)';
    if (isFilterIntegrityTester) return isArabic ? 'جهاز فحص سلامة فلاتر التعقيم 0.22 µm بنقطة الفقاعة والانتشار (EU GMP Annex 1 PUPSIT)' : 'Automated Sterilizing Filter Integrity Tester — Bubble Point, Diffusion & WIT (EU GMP Annex 1)';
    if (isVhpBiodecontaminationUnit) return isArabic ? 'وحدة التعقيم البيولوجي ببخار فوق أكسيد الهيدروجين الجاف لعوازل العقامة (VHP 6-Log USP <1229.11>)' : 'Vaporized Hydrogen Peroxide (VHP) Bio-Decontamination Isolator Generator (USP <1229.11> / ISO 13408-6)';
    if (isMicroBalance) return isArabic ? 'ميزان الميكرو والألترا-ميكرو فائق الحساسية (0.1 µg)' : 'Ultra-Micro & Micro Analytical Balance (0.1 µg)';
    if (isTopLoadingBalance) return isArabic ? 'ميزان الدقة العلوية للأوزان الكبيرة والمحاليل (6.2 kg)' : 'Precision Top-Loading Laboratory Balance (6.2 kg / 1 mg)';
    if (isMoistureAnalyzer) return isArabic ? 'ميزان تحليل الرطوبة بالهالوجين (Halogen LOD)' : 'Halogen Thermogravimetric Moisture Analyzer Balance';
    if (isGravimetricDiluter) return isArabic ? 'جهاز التحضير والتخفيف الوزني الآلي فائق الدقة' : 'Automated Gravimetric Powder & Liquid Diluter';
    if (isCalibrationWeights) return isArabic ? 'طقم كتل المعايرة المرجعية الخارجية الدستورية (OIML E1/E2)' : 'OIML E1/E2 Reference Calibration Weight Set & Metrology Kit';
    if (isBalance) return isArabic ? 'الميزان التحليلي الإلكتروني فائق الدقة (EMFC)' : 'Electronic Analytical Balance (0.1 mg)';
    if (isUhplc) return isArabic ? 'نظام UHPLC فائق الأداء (1500 بار)' : 'UHPLC 1500-Bar System';
    if (isGc) return isArabic ? 'نظام GC 8890 للغاز' : 'GC 8890 System';
    if (isIc) return isArabic ? 'نظام IC HPIC للأيونات' : 'IC HPIC System';
    if (isIcp) return isArabic ? 'مطياف ICP-OES / MS للبلازما' : 'ICP-OES / MS Platform';
    if (isUvVis) return isArabic ? 'مقياس طيف UV-Vis مزدوج الحزمة' : 'Double-Beam UV-Vis Spectrophotometer';
    if (isFtir) return isArabic ? 'مطياف فورييه للأشعة تحت الحمراء FTIR' : 'FTIR Fourier Transform Spectrometer';
    if (isAas) return isArabic ? 'مطياف الامتصاص الذري AAS (شعلة وفرن)' : 'Atomic Absorption Spectrometer (AAS)';
    if (isHplc) return isArabic ? 'نظام HPLC 1260 للسوائل' : 'HPLC 1260 System';
    return isArabic
      ? (instrument?.nameAr || 'نظام الفحص المخبري')
      : (instrument?.nameEn || 'Analytical Laboratory System');
  };

  return (
    <div className="w-full flex flex-col items-center bg-[#F8FBFC] dark:bg-[#060A13] text-slate-900 dark:text-white transition-colors duration-200">
      {/* =========================================================================
          SECTION 1: JETOUR AUTOMOTIVE SHOWROOM HERO (INTERACTIVE 3D STAGE)
          ========================================================================= */}
      <section className="relative w-full h-[calc(100dvh-4rem)] min-h-[580px] max-h-[920px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-100 via-sky-50/50 to-slate-200/80 dark:from-[#060A13] dark:via-[#080E1C] dark:to-[#060A13] transition-colors duration-200">
        {/* 3D WebGL Canvas Container */}
        <div
          ref={mountRef}
          className={`w-full h-full ${
            dragMode === 'pan'
              ? 'cursor-move active:cursor-grabbing'
              : 'cursor-grab active:cursor-grabbing'
          }`}
          style={{ touchAction: touchMode === 'orbit' ? 'none' : 'pan-y' }}
        />

        {/* 1. ADAPTIVE SIDEBAR (DESKTOP > 768px) <-> SWIPEABLE BOTTOM SHEET (MOBILE <= 768px) */}
        <AdaptiveSidebarSheet
          isOpen={true}
          variant="stage-panel"
          desktopSide="start"
          desktopCollapsed={!isOverviewCardExpanded}
          onToggleDesktopCollapse={() => setIsOverviewCardExpanded((prev) => !prev)}
          mobileSnap={mobileSheetSnap}
          onMobileSnapChange={setMobileSheetSnap}
          allowDismissOnSwipe={true}
          isArabic={isArabic}
          badgeText="3D"
          accentColor={seriesAccent}
          title={getInstrumentFullTitle()}
          subtitle={isArabic ? seriesBadgeAr : seriesBadgeEn}
          collapsedLabel={getInstrumentPillTitle()}
          desktopWidthClass="w-[340px] lg:w-[376px]"
          peekSummary={
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                  {currentMetrics[0] ? `${currentMetrics[0].val}` : getInstrumentPillTitle()}
                </p>
                <span className="text-[11px] text-slate-400 block">
                  {isArabic ? 'اسحب للأعلى للمواصفات والأزرار' : 'Swipe up for full specs & actions'}
                </span>
              </div>
              <button
                type="button"
                onClick={onEnterStructuralView}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shrink-0 cursor-pointer active:scale-95"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{isArabic ? 'الهيكلية' : 'Specs'}</span>
              </button>
            </div>
          }
        >
          <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
            {isArabic ? instrument?.taglineAr : instrument?.taglineEn}
          </p>

          {(isHplc || isUhplc) && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onSelectInstrument?.(isUhplc ? 'generic_hplc' : 'generic_uhplc')}
                className="adaptive-hover-btn flex-1 py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-slate-800 dark:text-white font-bold text-[11px] border border-slate-300 dark:border-white/15 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Zap className="w-3 h-3 text-cyan-500" />
                <span>
                  {isUhplc
                    ? isArabic ? 'التبديل إلى HPLC (400 بار)' : 'Switch to HPLC (400b)'
                    : isArabic ? 'التبديل إلى UHPLC (1500 بار)' : 'Switch to UHPLC (1500b)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowComparisonModal(true)}
                className="adaptive-hover-btn py-2 px-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-700 dark:text-cyan-300 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-cyan-500" />
                <span>{isArabic ? 'المقارنة' : 'Compare'}</span>
              </button>
            </div>
          )}

          {/* 4-METRIC PERFORMANCE SPECIFICATIONS STRIP */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
            {currentMetrics.map((met, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-white/[0.04] p-2.5 rounded-xl border border-slate-200 dark:border-white/5">
                <span className="text-[8.5px] font-mono uppercase text-slate-500 dark:text-slate-400 tracking-wider block">
                  {isArabic ? met.labelAr : met.labelEn}
                </span>
                <span className="text-[11px] sm:text-xs font-mono font-bold text-slate-900 dark:text-slate-100 mt-0.5 block break-words leading-tight">
                  {met.val}
                </span>
              </div>
            ))}
          </div>

          {/* CTA BUTTONS */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onEnterStructuralView}
              className="adaptive-hover-btn flex-1 min-w-[140px] py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              <Layers className="w-4 h-4 text-slate-950" />
              <span>{isArabic ? 'المخطط الهيكلي ↗' : 'ARCHITECTURE ↗'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowOverviewModal(true)}
              className="adaptive-hover-btn py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-slate-800 dark:text-white font-bold text-xs uppercase tracking-wider border border-slate-300 dark:border-white/15 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs hover:border-cyan-400"
            >
              <BookOpen className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>{isArabic ? 'المواصفات' : 'SPECS'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAiSpecialist(true)}
              className="adaptive-hover-btn py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 hover:from-cyan-500/30 hover:to-indigo-500/30 text-cyan-700 dark:text-cyan-300 font-bold text-xs uppercase tracking-wider border border-cyan-500/40 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
              <span>{isArabic ? 'المستشار الذكي' : 'AI EXPERT'}</span>
            </button>

            {instrument?.id && isPlayableInLabCraft(instrument.id) && (
              <a
                href={getLabCraftSimulationUrl(instrument.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="adaptive-hover-btn w-full py-2.5 px-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 active:bg-teal-700 text-white font-bold text-xs flex items-center justify-center gap-2 border border-teal-500/80 shadow-md shadow-teal-600/20 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>
                  {isArabic
                    ? 'تدرّب عملياً على الجهاز (LabCraft)'
                    : 'Launch Interactive Simulation (LabCraft)'}
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-85 shrink-0" />
              </a>
            )}
          </div>
        </AdaptiveSidebarSheet>

        {/* =========================================================================
            FULL PERFORMANCE & WEBGL DIAGNOSTIC HUD OVERLAY (TOP-RIGHT)
            ========================================================================= */}
        {showDiagnostics && (
          <div
            className="absolute top-3 sm:top-5 right-3 sm:right-5 z-25 w-[310px] sm:w-[360px] bg-slate-950/92 dark:bg-[#050811]/95 text-white backdrop-blur-2xl border border-emerald-500/30 p-4 rounded-2xl shadow-2xl space-y-3 pointer-events-auto animate-in fade-in zoom-in-95 duration-200"
            dir={isArabic ? 'rtl' : 'ltr'}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10.5px] font-mono font-black uppercase tracking-wider text-emerald-400">
                  {isArabic ? 'تشخيص WebGL & الأداء الحي' : 'WEBGL 3D DIAGNOSTICS HUD'}
                </span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDiagnostics(false);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                title={isArabic ? 'إغلاق لوحة التشخيص' : 'Close HUD'}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Metrics 2x3 Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {/* FPS */}
              <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex flex-col justify-between">
                <span className="text-[9.5px] text-slate-400 uppercase tracking-wider">
                  {isArabic ? 'معدل الإطارات (FPS)' : 'FRAME RATE'}
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className={`text-xl font-black ${
                    diagnostics.fps >= 50 ? 'text-emerald-400' : diagnostics.fps >= 30 ? 'text-amber-400' : 'text-rose-400'
                  }`}>
                    {diagnostics.fps}
                  </span>
                  <span className="text-[10px] text-slate-500">fps</span>
                </div>
              </div>

              {/* Draw Calls */}
              <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex flex-col justify-between">
                <span className="text-[9.5px] text-slate-400 uppercase tracking-wider">
                  {isArabic ? 'أوامر الرسم (Draw Calls)' : 'DRAW CALLS'}
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-black text-cyan-400">
                    {diagnostics.drawCalls}
                  </span>
                  <span className="text-[10px] text-slate-500">calls/f</span>
                </div>
              </div>

              {/* Polygons / Triangles */}
              <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex flex-col justify-between">
                <span className="text-[9.5px] text-slate-400 uppercase tracking-wider">
                  {isArabic ? 'المثلثات (Polygons)' : 'TRIANGLES'}
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-sm font-black text-indigo-300">
                    {diagnostics.triangles.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-slate-500">▲</span>
                </div>
              </div>

              {/* Active Meshes */}
              <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex flex-col justify-between">
                <span className="text-[9.5px] text-slate-400 uppercase tracking-wider">
                  {isArabic ? 'المجسمات (Meshes)' : 'ACTIVE MESHES'}
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-sm font-black text-violet-300">
                    {diagnostics.meshCount}
                  </span>
                  <span className="text-[10px] text-slate-500">objs</span>
                </div>
              </div>

              {/* GPU Geometries */}
              <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex flex-col justify-between">
                <span className="text-[9.5px] text-slate-400 uppercase tracking-wider">
                  {isArabic ? 'الهندسة بالذاكرة (Geom)' : 'GPU GEOMETRIES'}
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-sm font-black text-amber-300">
                    {diagnostics.geometries}
                  </span>
                  <span className="text-[10px] text-slate-500">buffers</span>
                </div>
              </div>

              {/* GPU Textures */}
              <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex flex-col justify-between">
                <span className="text-[9.5px] text-slate-400 uppercase tracking-wider">
                  {isArabic ? 'الخامات بالذاكرة (Tex)' : 'GPU TEXTURES'}
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-sm font-black text-pink-300">
                    {diagnostics.textures}
                  </span>
                  <span className="text-[10px] text-slate-500">maps</span>
                </div>
              </div>
            </div>

            {/* Calibration & Centering Status */}
            <div className="bg-emerald-500/10 border border-emerald-500/30 px-3 py-2 rounded-xl flex items-center justify-between text-[10.5px]">
              <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                {isArabic ? 'المعايرة: Box3 Auto-Centered (y=0)' : 'Box3 Auto-Centered (y=0)'}
              </span>
              <span className="text-[9px] font-mono text-emerald-400/80 bg-emerald-500/20 px-2 py-0.5 rounded-md">
                DPR: {getOptimalPixelRatio(isSoftwareGlRef.current)}x
              </span>
            </div>

            {/* Quick Actions inside HUD */}
            <div className="flex items-center gap-2 pt-1 border-t border-white/10">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleResetCamera();
                }}
                className="flex-1 py-1.5 px-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                title={isArabic ? 'إعادة ضبط الكاميرا والمحاذاة' : 'Reset Camera Framing'}
              >
                <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isArabic ? 'إعادة ضبط الكاميرا' : 'Reset Camera'}</span>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setAutoRotate((prev) => !prev);
                }}
                className={`py-1.5 px-3 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  autoRotate ? 'bg-cyan-500 text-slate-950' : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
                title={isArabic ? 'تبديل الدوران التلقائي' : 'Toggle 360 Spin'}
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>360°</span>
              </button>
            </div>
          </div>
        )}


        {/* 2. FLOATING HOVER HUD INSPECTION BADGE */}
        {hoveredModule && (
          <div
            className="absolute top-5 left-1/2 -translate-x-1/2 z-25 bg-[#070B14]/90 backdrop-blur-xl text-white px-4 py-2 rounded-full shadow-2xl border border-cyan-400/50 flex items-center gap-2.5 pointer-events-none animate-in fade-in zoom-in duration-200"
            dir={isArabic ? 'rtl' : 'ltr'}
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-300 uppercase">
              {isArabic ? 'الموديول الفني:' : 'INSPECTING:'}
            </span>
            <span className="text-xs font-black text-white">
              {isArabic ? hoveredModule.ar : hoveredModule.en}
            </span>
          </div>
        )}

        {/* INTERACTIVE HINT BADGE */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-15 hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#070B14]/80 backdrop-blur-md border border-white/10 text-slate-300 text-[10px] font-mono pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>{isArabic ? 'اسحب بإصبعك يميناً ويساراً لتدوير المجسم 360°' : 'Drag with finger left & right to rotate 3D model 360°'}</span>
        </div>

        {/* 3. JETOUR 360 CAMERA & STUDIO PRESETS (Top bar on Mobile <=768px to avoid Bottom Sheet collision, Bottom Dock on Desktop >768px) */}
        <div
          className={`glass-adaptive absolute z-20 flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-full border border-slate-200 dark:border-white/15 shadow-2xl pointer-events-auto overflow-x-auto scrollbar-none transition-colors duration-200 ${
            isMobile
              ? 'top-2.5 inset-x-2.5 max-w-[calc(100%-1.25rem)]'
              : 'bottom-4 end-6 max-w-[calc(100%-26rem)]'
          }`}
          dir={isArabic ? 'rtl' : 'ltr'}
        >

          {/* Touch Mode: 3D Orbit vs Page Scroll Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setTouchMode((prev) => (prev === 'orbit' ? 'scroll' : 'orbit'));
            }}
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer shrink-0 ${
              touchMode === 'orbit'
                ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white hover:bg-slate-200 dark:hover:bg-white/20'
            }`}
            title={
              isArabic
                ? touchMode === 'orbit'
                  ? 'وضع اللمس الحالي: تدوير المجسم 3D باليد (اضغط للتبديل لتمرير الصفحة)'
                  : 'وضع اللمس الحالي: تمرير الصفحة للأعلى والأسفل (اضغط للتبديل لتدوير 3D)'
                : touchMode === 'orbit'
                ? 'Touch Mode: 3D Orbit (Click to switch to Page Scroll)'
                : 'Touch Mode: Page Scroll (Click to switch to 3D Orbit)'
            }
          >
            <span className="text-[10px] font-mono font-bold tracking-wider">
              {touchMode === 'orbit'
                ? isArabic ? '🖐️ تدوير 3D' : '🖐️ ORBIT 3D'
                : isArabic ? '📜 تصفح الصفحة' : '📜 SCROLL'}
            </span>
          </button>

          <span className="h-4 w-px bg-slate-200 dark:bg-white/20 shrink-0" />

          {/* Step Rotate Left (-30°) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              stepRotateRef.current?.(-Math.PI / 6);
            }}
            className="p-1.5 text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 rounded-full transition cursor-pointer shrink-0"
            title={isArabic ? 'تدوير 30° لليسار' : 'Rotate Left (-30°)'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Auto 360 Rotation Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setAutoRotate((prev) => !prev);
            }}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer shrink-0 ${
              autoRotate
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10'
            }`}
            title={isArabic ? 'تشغيل / إيقاف الدوران 360° التلقائي' : 'Toggle 360° Auto Spin'}
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
            <span className="text-[11px] font-mono tracking-wider">360°</span>
          </button>

          {/* Step Rotate Right (+30°) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              stepRotateRef.current?.(Math.PI / 6);
            }}
            className="p-1.5 text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 rounded-full transition cursor-pointer shrink-0"
            title={isArabic ? 'تدوير 30° لليمين' : 'Rotate Right (+30°)'}
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <span className="h-4 w-px bg-slate-200 dark:bg-white/20 shrink-0" />

          {/* Camera Angle Presets */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAnglePreset('front');
            }}
            className="px-2 py-1.5 rounded-full text-[10px] font-mono font-bold text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 transition cursor-pointer shrink-0"
            title={isArabic ? 'منظور أمامي' : 'Front View'}
          >
            {isArabic ? 'أمامي' : 'FRONT'}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAnglePreset('isometric');
            }}
            className="px-2 py-1.5 rounded-full text-[10px] font-mono font-bold text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 transition cursor-pointer shrink-0"
            title={isArabic ? 'منظور مائل' : 'Isometric View'}
          >
            {isArabic ? 'مائل' : 'ISO'}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAnglePreset('top');
            }}
            className="px-2 py-1.5 rounded-full text-[10px] font-mono font-bold text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 transition cursor-pointer shrink-0"
            title={isArabic ? 'منظور علوي' : 'Top View'}
          >
            {isArabic ? 'علوي' : 'TOP'}
          </button>

          <span className="h-4 w-px bg-slate-200 dark:bg-white/20 shrink-0" />

          {/* Pan / Orbit Mode Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setDragMode((prev) => (prev === 'rotate' ? 'pan' : 'rotate'));
            }}
            className={`p-1.5 rounded-full transition cursor-pointer shrink-0 ${
              dragMode === 'pan'
                ? 'bg-cyan-500 text-slate-950'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10'
            }`}
            title={isArabic ? (dragMode === 'pan' ? 'وضع التحريك (Pan)' : 'وضع التدوير (Rotate)') : 'Toggle Pan/Rotate Mode'}
          >
            <Move className="w-3.5 h-3.5" />
          </button>

          {/* Zoom In */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoom(-0.6);
            }}
            className="p-1.5 text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 rounded-full transition cursor-pointer shrink-0"
            title={isArabic ? 'تكبير (+)' : 'Zoom In (+)'}
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          {/* Zoom Out */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoom(0.6);
            }}
            className="p-1.5 text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 rounded-full transition cursor-pointer shrink-0"
            title={isArabic ? 'تصغير (-)' : 'Zoom Out (-)'}
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          {/* Reset Camera */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleResetCamera();
            }}
            className="p-1.5 text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 rounded-full transition cursor-pointer shrink-0"
            title={isArabic ? 'إعادة ضبط المنظور والكاميرا' : 'Reset Camera Framing'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <span className="h-4 w-px bg-slate-200 dark:bg-white/20 shrink-0" />

          {/* Diagnostic Telemetry HUD Toggle Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowDiagnostics((prev) => !prev);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer shrink-0 ${
              showDiagnostics
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10'
            }`}
            title={isArabic ? 'لوحة تشخيص الأداء (HUD)' : 'Performance & Diagnostic HUD'}
          >
            <Activity className="w-3.5 h-3.5" />
            <span className="text-[10px] font-mono font-bold tracking-tight">HUD</span>
          </button>

          <span className="h-4 w-px bg-slate-200 dark:bg-white/20 shrink-0" />

          {/* Exploded Modular Separation View Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setExplodedProgress((prev) => (prev > 0.05 ? 0 : 1));
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer shrink-0 ${
              explodedProgress > 0.05
                ? 'bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/20'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10'
            }`}
            title={isArabic ? 'تفكيك الأجزاء والمكونات الداخلية ميكانيكياً (Exploded View)' : 'Toggle Exploded Modular View'}
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="text-[10px] font-mono font-bold tracking-tight">
              {explodedProgress > 0.05
                ? isArabic ? '🧩 مجمع' : '🧩 COLLAPSE'
                : isArabic ? '🧩 تفكيك' : '🧩 EXPLODE'}
            </span>
          </button>

          <span className="h-4 w-px bg-slate-200 dark:bg-white/20 shrink-0" />

          {/* Lighting Preset Swatches */}
          <div className="flex items-center gap-0.5 bg-slate-100 dark:bg-white/5 p-0.5 rounded-full shrink-0">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightingPreset('daylight');
              }}
              className={`px-2 py-1 rounded-full text-[9px] font-mono font-bold transition cursor-pointer ${
                lightingPreset === 'daylight'
                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title={isArabic ? 'إضاءة نهارية سريرية 5500K' : 'Clinical Daylight'}
            >
              ☀️ {isArabic ? 'نهاري' : 'DAY'}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightingPreset('studio');
              }}
              className={`px-2 py-1 rounded-full text-[9px] font-mono font-bold transition cursor-pointer ${
                lightingPreset === 'studio'
                  ? 'bg-cyan-500 text-slate-950 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title={isArabic ? 'استوديو عالي التباين' : 'Studio Contrast'}
            >
              💡 {isArabic ? 'استوديو' : 'STUDIO'}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightingPreset('uv_darkroom');
              }}
              className={`px-2 py-1 rounded-full text-[9px] font-mono font-bold transition cursor-pointer ${
                lightingPreset === 'uv_darkroom'
                  ? 'bg-purple-500 text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title={isArabic ? 'إضاءة فحص الأشعة فوق البنفسجية UV' : 'UV Darkroom'}
            >
              🔮 {isArabic ? 'UV' : 'UV'}
            </button>
          </div>

          <span className="h-4 w-px bg-slate-200 dark:bg-white/20 shrink-0" />

          {/* AI Lab Specialist Quick Trigger */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowAiSpecialist(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition cursor-pointer shrink-0 bg-gradient-to-r from-cyan-500 to-indigo-500 text-slate-950 hover:brightness-110 shadow-md shadow-cyan-500/25"
            title={isArabic ? 'استشارة خبير الأجهزة والمختبرات الذكي (Argon)' : 'Consult AI Lab Specialist (Argon Core)'}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[10.5px] font-bold tracking-tight">
              {isArabic ? 'المستشار الذكي' : 'AI Specialist'}
            </span>
          </button>
        </div>

        {/* 4. SCROLL DOWN TO EXPLORE CUE (Desktop only to keep Mobile Bottom Sheet unobstructed) */}
        {!isMobile && (
          <div
            onClick={() => {
              const nextSec = document.getElementById('innovations-section');
              if (nextSec) nextSec.scrollIntoView({ behavior: 'smooth' });
            }}
            className="glass-adaptive adaptive-hover-btn absolute bottom-18 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer group px-3.5 py-1 rounded-full border border-slate-200 dark:border-white/15 shadow-xl"
          >
            <span className="text-[9px] font-mono tracking-[0.15em] uppercase font-bold group-hover:text-cyan-600 dark:group-hover:text-cyan-300">
              {isArabic ? 'تصفح المواصفات للأسفل ↓' : 'SCROLL DOWN FOR SPECS ↓'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce text-cyan-600 dark:text-cyan-400" />
          </div>
        )}
      </section>

      {/* =========================================================================
          SECTION 2: FLAGSHIP INNOVATIONS & CORE TECHNOLOGIES (JETOUR POWER & INTELLIGENCE)
          ========================================================================= */}
      <section
        id="innovations-section"
        className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 dark:border-white/10 scroll-mt-16 transition-colors duration-200"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: seriesAccent }} />
              <span
                className="text-xs font-mono font-extrabold uppercase tracking-widest"
                style={{ color: seriesAccent }}
              >
                {isArabic ? 'الهندسة والابتكار التحليلي' : 'ENGINEERING & INNOVATION'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight font-sans">
              {isArabic ? 'التقنيات الرائدة والموديولات الأساسية' : 'CORE TECHNOLOGIES & MODULAR ARCHITECTURE'}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              {isArabic
                ? 'تم تصميم كل موديول هندسي بأعلى معايير الدقة العلمية لضمان أقصى كفاءة فصل وتحليل كمي ونوعي موثوق.'
                : 'Every analytical module is engineered for unprecedented precision, rugged stability, and certified data integrity.'}
            </p>
          </div>

          <button
            onClick={onEnterStructuralView}
            className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-slate-800 dark:text-white font-bold text-xs uppercase tracking-wider transition border border-slate-300 dark:border-white/15 flex items-center gap-2 cursor-pointer hover:border-cyan-400 shrink-0 shadow-sm hover:shadow-md"
          >
            <Layers className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>{isArabic ? 'فتح المخطط الهيكلي التفاعلي ↗' : 'OPEN INTERACTIVE MAP ↗'}</span>
          </button>
        </div>

        {/* 4 INNOVATION CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {innovations.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-adaptive adaptive-hover-card group relative rounded-2xl p-6 border border-slate-200 dark:border-white/10 hover:border-cyan-500/50 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: `${seriesAccent}15`,
                        border: `1px solid ${seriesAccent}40`,
                        color: seriesAccent,
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-white/5 px-2.5 py-1 rounded-full border border-slate-200 dark:border-white/10 font-bold">
                      {isArabic ? `موديول 0${idx + 1}` : `MODULE 0${idx + 1}`}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                    {isArabic ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mt-2.5">
                    {isArabic ? item.descAr : item.descEn}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 font-semibold">
                      {item.metric1}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 font-semibold">
                      {item.metric2}
                    </span>
                  </div>

                  <button
                    onClick={onEnterStructuralView}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-white/5 transition cursor-pointer"
                    title={isArabic ? 'فحص في المخطط الهيكلي' : 'Inspect in Architecture'}
                  >
                    {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: SYSTEM FLOWPATH & INSTRUMENTAL JOURNEY (JETOUR CHASSIS)
          ========================================================================= */}
      <section
        className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 dark:border-white/10 transition-colors duration-200"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span
            className="text-xs font-mono font-extrabold uppercase tracking-widest block mb-2"
            style={{ color: seriesAccent }}
          >
            {isArabic ? 'مسار العينة والتحليل' : 'SYSTEM FLOW PATH'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight font-sans">
            {isArabic ? 'رحلة العينة داخل المنظومة التحليلية' : 'SAMPLE & CARRIER FLUIDIC JOURNEY'}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2 leading-relaxed">
            {isArabic
              ? 'تتبع المسار المغلق فائق النقاء من الحقن وحتى الكشف الرقمي والتحليل الطيفي.'
              : 'Follow the ultra-clean, pressurized path from sample introduction to final digital detection.'}
          </p>
        </div>

        {/* 6-STEP FLOWPATH VISUAL TIMELINE */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {[
            {
              step: '01',
              titleEn: isMedicalDiagnostic ? 'LIS Barcode & Pre-Analytical Triage' : isChemicalAuxiliary ? 'Quarantine / Feed Conditioning' : isElementalAshing ? 'Weighing & Capsule / Crucible' : isStabilityChamber ? 'IQ/OQ 9-Pt Mapping & Feed' : isElectrochemistry ? 'Hydration & Conditioning' : isPhysicalTesting ? 'Media & System Setup' : 'Preparation & Ingestion',
              titleAr: isMedicalDiagnostic ? 'باركود LIS وفرز العينة الحيوية' : isChemicalAuxiliary ? 'تجهيز الوسط أو تغذية النظام' : isElementalAshing ? 'الوزن وتجهيز البوتقة أو الكبسولة' : isStabilityChamber ? 'التخطيط الحراري وتجهيز الماء' : isElectrochemistry ? 'ترطيب وتكييف القطب' : isPhysicalTesting ? 'تجهيز الوسط والمحطة' : 'تحضير الطور والحقن',
              subEn: isMedicalDiagnostic ? 'EDTA / Citrate / SST / Swab' : isChemicalAuxiliary ? '2–8°C / Silica / Type-II DI' : isElementalAshing ? 'Sn Foil / Pt Crucible / TFM Liner' : isStabilityChamber ? '9/15-Pt NIST / DI <5 µS' : isElectrochemistry ? 'KCl Soak / TISAB / Zero-CO₂' : isPhysicalTesting ? 'Thermostatted Media' : isGc ? 'Carrier Gas' : isIc ? 'RFIC Eluent' : isIcp ? 'Argon Stream' : isRaman ? 'Laser Engine 532/785' : isUvVis ? 'D2 + W Halogen Lamp' : isFtir ? 'Globar IR Emitter' : isAas ? 'Hollow Cathode Lamp' : 'Degassed Solvent',
              subAr: isMedicalDiagnostic ? 'أنابيب EDTA / سيترات / مصل / مسحة' : isChemicalAuxiliary ? 'حفظ 2–8°C / سليكا / ماء نقي' : isElementalAshing ? 'قصدير / بوتقة بلاتين / وعاء TFM' : isStabilityChamber ? 'خريطة 9 نقاط وماء DI' : isElectrochemistry ? 'نقع KCl أو تحضير TISAB' : isPhysicalTesting ? 'الوسط المنظم 37°C' : isGc ? 'الغاز الحامل' : isIc ? 'توليد المحلول' : isIcp ? 'تيار الآرغون' : isRaman ? 'حزمة الليزر 532/785' : isUvVis ? 'مصباح D2 وتنجستن' : isFtir ? 'باعث غلوبار الحراري' : isAas ? 'مصباح المهبط المجوف' : 'إزالة فقاعات المذيب',
            },
            {
              step: '02',
              titleEn: isMedicalDiagnostic ? 'Closed Aspiration / Isolation' : isChemicalAuxiliary ? 'Sensor / Emitter Activation' : isElementalAshing ? 'Reagent / O₂ & Acid Dosing' : isStabilityChamber ? 'ICH Profile Programming' : isElectrochemistry ? 'Standards Calibration' : isPhysicalTesting ? 'Mechanical Actuation' : 'Pressure Delivery',
              titleAr: isMedicalDiagnostic ? 'السحب المغلق الآمن أو الاستخلاص' : isChemicalAuxiliary ? 'تنشيط الحساس أو خلية التوليد' : isElementalAshing ? 'إضافة الكواشف والأكسجين أو الأحماض' : isStabilityChamber ? 'برمجة البروتوكول القياسي ICH' : isElectrochemistry ? 'المعايرة القياسية المتعقبة' : isPhysicalTesting ? 'التدوير والحركة' : 'الضغط والتدفق',
              subEn: isMedicalDiagnostic ? 'Cap-Pierce / HIL Check / Mag-Bead' : isChemicalAuxiliary ? 'Pt100 / ε IR / PEM / HF-AC' : isElementalAshing ? 'UHP O₂ / H₂SO₄ / HNO₃+H₂O₂' : isStabilityChamber ? '40°C/75% • UV/Lux • −20°C' : isElectrochemistry ? 'NIST Buffers / KCl / Decades' : isPhysicalTesting ? 'Synchronous Drive' : isGc ? 'EPC Regulator' : isIc ? 'Metal-Free Pump' : isIcp ? 'Peristaltic Pump' : isRaman ? 'Laser Clean-up Filter' : isUvVis ? 'Czerny-Turner Monochromator' : isFtir ? 'Michelson KBr Beamsplitter' : isAas ? 'Air-C2H2 Flame / ETAAS' : 'Quaternary Pump',
              subAr: isMedicalDiagnostic ? 'ثقب الغطاء / فحص HIL / خرز مغناطيسي' : isChemicalAuxiliary ? 'Pt100 / انبعاثية / خلية PEM' : isElementalAshing ? 'أكسجين نقي / كبريتيك / نيتريك' : isStabilityChamber ? 'شروط ICH Q1A/Q1B/Q5C' : isElectrochemistry ? 'بفرات NIST أو محاليل KCl' : isPhysicalTesting ? 'محرك التحريك المتزامن' : isGc ? 'منظم EPC' : isIc ? 'مضخة PEEK' : isIcp ? 'مضخة تمعجية' : isRaman ? 'مرشح تنقية الحزمة' : isUvVis ? 'موحد لون تشيرني-تيرنر' : isFtir ? 'مقياس تداخل ميكلسون' : isAas ? 'شعلة أو فرن الغرافيت' : 'مضخة رباعية',
            },
            {
              step: '03',
              titleEn: isMedicalDiagnostic ? '37 °C Reaction / Thermal Cycle' : isChemicalAuxiliary ? 'Chamber / Sample Targeting' : isElementalAshing ? 'Thermal / Microwave Ramp' : isStabilityChamber ? 'Laminar Shelf Loading' : isElectrochemistry ? 'Sample Immersion / Flow' : isPhysicalTesting ? 'Sample Loading / Drop' : 'Automated Injection',
              titleAr: isMedicalDiagnostic ? 'الحضانة 37 °C أو التدوير الحراري' : isChemicalAuxiliary ? 'توجيه العينة أو إحكام الحجرة' : isElementalAshing ? 'التسخين المبرمج أو الميكروويف' : isStabilityChamber ? 'توزيع العينات على الأرفف' : isElectrochemistry ? 'غمر المسبار أو خلية التدفق' : isPhysicalTesting ? 'تحميل العينة وتطبيق القوة' : 'الحقن الآلي الدقيق',
              subEn: isMedicalDiagnostic ? 'Reagent Mix / Clot / PCR 95→60°C' : isChemicalAuxiliary ? '50:1 Spot / ≤10 mbar / Ion Zone' : isElementalAshing ? '1050°C / 420°C / 600°C / 240°C' : isStabilityChamber ? '<70% Load / Dark Control' : isElectrochemistry ? 'Closed Flow / Gentle Stir' : isPhysicalTesting ? 'Tablet / Specimen' : isGc ? 'Split/Splitless' : isIc ? 'PEEK Loop' : isIcp ? 'Quartz Nebulizer' : isRaman ? 'Confocal Objective' : isUvVis ? '50 Hz Chopper & Cuvette' : isFtir ? 'Diamond ATR Crystal' : isAas ? 'Pneumatic Nebulizer' : 'Flow Needle',
              subAr: isMedicalDiagnostic ? 'مزج الكواشف / التجلط / PCR 95→60°C' : isChemicalAuxiliary ? 'ليزر 50:1 / تفريغ / منطقة أيون' : isElementalAshing ? '1050°C / 420°C / 600°C / 240°C' : isStabilityChamber ? 'تغطية <70% وعينة مظلمة' : isElectrochemistry ? 'حجرة مغلقة أو تحريك بارد' : isPhysicalTesting ? 'إنزال القرص / العينة' : isGc ? 'حاقن الغاز' : isIc ? 'حلقة الحقن' : isIcp ? 'مرذاذ الكوارتز' : isRaman ? 'عدسة المجهر التباؤري' : isUvVis ? 'مقسم 50Hz وخلية كوارتز' : isFtir ? 'بلورة الألماس ATR' : isAas ? 'مرذاذ سحب العينة' : 'إبرة الحقن',
            },
            {
              step: '04',
              titleEn: isMedicalDiagnostic ? 'Cytometry / Magnetic Wash / ISE' : isChemicalAuxiliary ? 'Equilibrium / Purification' : isElementalAshing ? 'Scrubbing / Reduction / Ashing' : isStabilityChamber ? 'Sustained Stress / Cycling' : isElectrochemistry ? 'Electrochemical Equilibrium' : isPhysicalTesting ? 'Kinetic / Mechanical Stress' : 'Separation / Ionization',
              titleAr: isMedicalDiagnostic ? 'التحليل الخلوي أو الغسيل المغناطيسي' : isChemicalAuxiliary ? 'الاتزان الحراري أو تنقية التيار' : isElementalAshing ? 'الاختزال وغسل الأبخرة أو الترميد' : isStabilityChamber ? 'الإجهاد المناخي أو الضوئي' : isElectrochemistry ? 'الاتزان الحدّي الأيوني' : isPhysicalTesting ? 'الاستجابة الفيزيائية الحركية' : 'الفصل / التأيين',
              subEn: isMedicalDiagnostic ? 'Coulter Aperture / Bead Sep / 6-Plex' : isChemicalAuxiliary ? 'EC Laminar / PSA CMS / 400°C Pd' : isElementalAshing ? 'Cu Red. / NaOH Trap / Mineralize' : isStabilityChamber ? 'PID Laminar / Photodose' : isElectrochemistry ? 'Nernstian / AC Conductance' : isPhysicalTesting ? 'Hydrodynamics / Breaking' : isGc ? 'Capillary Column' : isIc ? 'Ion Exchanger' : isIcp ? '10,000 K Plasma' : isRaman ? 'Stokes Inelastic Shift' : isUvVis ? 'UV-Vis Photon Absorption' : isFtir ? 'Molecular Bond Vibrations' : isAas ? 'Ground-State Atomization' : 'C18 Column',
              subAr: isMedicalDiagnostic ? 'فتحة كولتر / فصل مغناطيسي / فلورة' : isChemicalAuxiliary ? 'تبريد قسري / منخل PSA / محفز Pd' : isElementalAshing ? 'اختزال نحاسي / مصيدة NaOH / تمعدن' : isStabilityChamber ? 'تدفق صفحي / تكامل ضوئي' : isElectrochemistry ? 'جهد نيرنست / التوصيل المتناوب' : isPhysicalTesting ? 'الانحلال / الكسر الميكانيكي' : isGc ? 'عمود شعري' : isIc ? 'عمود تبادل أيوني' : isIcp ? 'شعلة البلازما' : isRaman ? 'تشتت ستوكس غير المرن' : isUvVis ? 'امتصاص الفوتونات الضوئية' : isFtir ? 'اهتزاز الروابط الجزيئية' : isAas ? 'تفكك الذرات للحالة القاعية' : 'عمود C18',
            },
            {
              step: '05',
              titleEn: isMedicalDiagnostic ? 'Optical / PMT / Ct Signal Lock' : isChemicalAuxiliary ? 'Telemetry / Output Delivery' : isElementalAshing ? 'TCD / Steam / Cool Down' : isStabilityChamber ? 'Telemetry & Actinometry' : isElectrochemistry ? 'Signal Lock & Thermal ATC' : isPhysicalTesting ? 'Sensor & Camera Logging' : 'Transduction & Detection',
              titleAr: isMedicalDiagnostic ? 'التقاط الإشارة البصرية أو الوميض' : isChemicalAuxiliary ? 'القراءة الرقمية أو ضخ الغاز النقي' : isElementalAshing ? 'الكشف الحراري / البخار / التبريد' : isStabilityChamber ? 'مراقبة الحساسات والأكتينومتري' : isElectrochemistry ? 'التقاط الإشارة والتعويض Pt1000' : isPhysicalTesting ? 'الاستشعار ونقطة النهاية' : 'الكشف والتحويل',
              subEn: isMedicalDiagnostic ? 'PMT / 660nm Clot / CO-Ox / Ct Plot' : isChemicalAuxiliary ? 'MKT / ρ_air CIPM / < 0.05 ppm' : isElementalAshing ? 'N₂ Peak / NH₃ / Desiccator / <50°C' : isStabilityChamber ? 'Pt100 / RH / Quinine ΔA400' : isElectrochemistry ? '>10¹² Ω / Lock-In DSP' : isPhysicalTesting ? 'Load Cell / Optics' : isGc ? 'FID Flame' : isIc ? 'Conductivity Cell' : isIcp ? 'Mass Quadrupole' : isRaman ? 'Rayleigh Cutoff & CCD' : isUvVis ? 'Dual Matched Photodiodes' : isFtir ? 'DLATGS Pyroelectric Sensor' : isAas ? 'Zeeman Magnet & PMT' : '1024 DAD Diodes',
              subAr: isMedicalDiagnostic ? 'مضاعف PMT / منحنى تجلط / عتبة Ct' : isChemicalAuxiliary ? 'قيمة MKT / كثافة الهواء / <0.05ppm' : isElementalAshing ? 'قمة N₂ / أمونيا / مجفف / تبريد' : isStabilityChamber ? 'مجس Pt100 / كينين ΔA400' : isElectrochemistry ? 'ممانعة >10¹² Ω / كشف الطور' : isPhysicalTesting ? 'خلية الوزن / الكاميرا' : isGc ? 'كاشف اللهب FID' : isIc ? 'خلية الناقلية' : isIcp ? 'مرشح الكتلة' : isRaman ? 'حجب ريليه وكاشف CCD' : isUvVis ? 'كواشف ضوئية ثنائية متطابقة' : isFtir ? 'كاشف DLATGS وتحويل FFT' : isAas ? 'حقل زيمان ومضاعف PMT' : 'كاشف DAD',
            },
            {
              step: '06',
              titleEn: isMedicalDiagnostic ? 'Westgard QC & LIS Patient Release' : isChemicalAuxiliary ? 'Compendial Log & Safe Use' : isElementalAshing ? 'Compendial Assay & ICP Transfer' : isStabilityChamber ? 'Shelf-Life & MKT Audit' : isElectrochemistry ? 'Compendial Validation' : isPhysicalTesting ? 'QC Pass/Fail Criteria' : 'Digital CDS Processing',
              titleAr: isMedicalDiagnostic ? 'تدقيق Westgard وإطلاق تقرير LIS' : isChemicalAuxiliary ? 'التوثيق الدستوري والاعتماد الآمن' : isElementalAshing ? 'الحساب الدستوري أو قياس ICP' : isStabilityChamber ? 'تحديد الصلاحية وتوثيق ICH' : isElectrochemistry ? 'المطابقة الدستورية GLP' : isPhysicalTesting ? 'المطابقة الدستورية للتشغيلة' : 'المعالجة والتقارير',
              subEn: isMedicalDiagnostic ? 'ISO 15189 / CLSI / Autoclave Bio' : isChemicalAuxiliary ? 'USP <1079>/<1251>/<41>/<467>' : isElementalAshing ? 'USP <1057>/<461>/<281>/<233>' : isStabilityChamber ? 'ICH Q1A/Q1B & 21 CFR Part 11' : isElectrochemistry ? 'USP <791>/<645> & EP 2.2.36' : isPhysicalTesting ? 'USP / EP Specifications' : isSpectroscopy ? 'USP Compliance' : '21 CFR Part 11',
              subAr: isMedicalDiagnostic ? 'ISO 15189 / CLSI / تعقيم BSL-2' : isChemicalAuxiliary ? 'USP <1079>/<1251>/<41>/<467>' : isElementalAshing ? 'USP <1057>/<461>/<281>/<233>' : isStabilityChamber ? 'ICH Q1A/Q1B / 21 CFR Part 11' : isElectrochemistry ? 'USP <791>/<645> / 21 CFR' : isPhysicalTesting ? 'مطابقة معايير USP/EP' : isSpectroscopy ? 'الامتثال للدساتير' : 'الامتثال للنزاهة',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-xl p-3.5 text-center flex flex-col justify-between hover:border-cyan-400 dark:hover:bg-white/[0.06] transition shadow-xs"
            >
              <div>
                <span
                  className="text-[10px] font-mono font-black px-2 py-0.5 rounded-full border inline-block mb-2"
                  style={{
                    color: seriesAccent,
                    borderColor: `${seriesAccent}40`,
                    backgroundColor: `${seriesAccent}15`,
                  }}
                >
                  {item.step}
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">
                  {isArabic ? item.titleAr : item.titleEn}
                </h4>
              </div>
              <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-2">
                {isArabic ? item.subAr : item.subEn}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onEnterStructuralView}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all shadow-xl shadow-cyan-500/20 hover:scale-102 cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>{isArabic ? 'استكشف المخطط الهيكلي ثنائي الأبعاد (المستوى 2)' : 'EXPLORE 2D ARCHITECTURE (LEVEL 2)'}</span>
          </button>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: TECHNICAL SPECIFICATIONS MATRIX (JETOUR SPECS COMPARISON)
          ========================================================================= */}
      <section
        className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 dark:border-white/10 transition-colors duration-200"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span
              className="text-xs font-mono font-extrabold uppercase tracking-widest block mb-2"
              style={{ color: seriesAccent }}
            >
              {isArabic ? 'جدول المواصفات القياسية' : 'TECHNICAL SPECIFICATIONS'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight font-sans">
              {isArabic ? 'المعايير التشغيلية والحدود الفنية' : 'OPERATIONAL PARAMETERS & CERTIFICATIONS'}
            </h2>
          </div>

          <button
            onClick={() => setShowOverviewModal(true)}
            className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-slate-800 dark:text-white font-bold text-xs uppercase tracking-wider transition border border-slate-300 dark:border-white/15 flex items-center gap-2 cursor-pointer hover:border-cyan-400 shrink-0 shadow-sm"
          >
            <BookOpen className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>{isArabic ? 'فتح وثيقة المواصفات الكاملة' : 'FULL SPECS DOCUMENT'}</span>
          </button>
        </div>

        {/* SPECS TABLE */}
        <div className="bg-white dark:bg-[#0B1320]/90 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-xl">
          <table className="w-full text-left text-xs sm:text-sm" dir={isArabic ? 'rtl' : 'ltr'}>
            <thead>
              <tr className="bg-slate-100 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 font-mono text-[10px] sm:text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 sm:px-6 font-bold">{isArabic ? 'المعيار الفني' : 'FEATURE / PARAMETER'}</th>
                <th className="py-3.5 px-4 sm:px-6 font-bold text-cyan-600 dark:text-cyan-400">{isArabic ? 'القيمة والمواصفة' : 'SPECIFICATION'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {specRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-slate-800 dark:text-slate-200">
                    {isArabic ? row.featureAr : row.featureEn}
                  </td>
                  <td className="py-3 px-4 sm:px-6 font-mono font-bold text-slate-900 dark:text-white">
                    {row.val}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: REAL-WORLD APPLICATIONS (JETOUR LIFESTYLE & SOLUTIONS)
          ========================================================================= */}
      <section
        className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 dark:border-white/10 transition-colors duration-200"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span
            className="text-xs font-mono font-extrabold uppercase tracking-widest block mb-2"
            style={{ color: seriesAccent }}
          >
            {isArabic ? 'المجالات والتطبيقات الحيوية' : 'APPLICATIONS & INDUSTRY'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight font-sans">
            {isArabic ? 'تطبيقات المنظومة في الصناعة والبحث العلمي' : 'LABORATORY SOLUTIONS & USE CASES'}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2 leading-relaxed">
            {isMedicalDiagnostic
              ? isArabic
                ? 'تعتمد المختبرات السريرية والمستشفيات المعتمدة (ISO 15189) على هذه المنظومة لضمان دقة التشخيص الطبي وسلامة المرضى.'
                : 'Deployed across ISO 15189 hospital and reference clinical laboratories for rapid, accurate patient diagnostics.'
              : isDissolution || isHardness || isFriability || isDisintegration || isMediaDegasser
              ? isArabic
                ? 'تعتمد مختبرات الرقابة النوعية الدوائية ومصانع الأدوية (cGMP) على هذا الجهاز للتحقق من جودة الأشكال الصيدلانية الصلبة.'
                : 'Used across cGMP pharmaceutical QC laboratories for solid dosage mechanical verification, release testing, and bioequivalence.'
              : isArabic
              ? 'تعتمد المختبرات المرجعية والصناعية الرائدة على هذه التقنية في المجالات التطبيقية الحقيقية الموضحة أدناه.'
              : 'Trusted across accredited laboratories in the verified real-world sectors and applications detailed below.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {applications.map((app, idx) => {
            const AppIcon = app.icon;
            return (
              <div
                key={idx}
                className="glass-adaptive adaptive-hover-card rounded-2xl p-5 border border-slate-200 dark:border-white/10 hover:border-cyan-400/50 shadow-sm group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"
                  style={{
                    backgroundColor: `${app.color}15`,
                    color: app.color,
                    border: `1px solid ${app.color}35`,
                  }}
                >
                  <AppIcon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                  {isArabic ? app.titleAr : app.titleEn}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                  {isArabic ? app.descAr : app.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: INSTRUMENT FLEET SWITCHER (JETOUR EXPLORE ALL MODELS)
          ========================================================================= */}
      {allInstruments.length > 0 && onSelectInstrument && (
        <section
          className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 dark:border-white/10 transition-colors duration-200"
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-mono font-extrabold uppercase tracking-widest block text-cyan-600 dark:text-cyan-400 mb-2">
              {isArabic ? 'أسطول الأجهزة والموسوعة' : 'ENCYCLOPEDIA FLEET'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight font-sans">
              {isArabic ? 'اكتشف جميع الأجهزة في المنصة' : 'EXPLORE ALL INSTRUMENT MODELS'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {allInstruments.map((inst) => {
              const isSelected = inst.id === instrument?.id;
              const isPhys =
                inst.id === 'generic_dissolution' ||
                inst.id === 'generic_hardness' ||
                inst.id === 'generic_viscometer' ||
                inst.id === 'generic_particle_size' ||
                inst.id === 'generic_disintegration' ||
                inst.id === 'generic_friability' ||
                inst.id === 'generic_density_refractometer' ||
                inst.id === 'generic_melting_point' ||
                inst.id === 'generic_weight_variation_balance' ||
                inst.id === 'generic_media_degasser' ||
                inst.id === 'generic_polarimeter' ||
                inst.id === 'generic_tapped_density_sieve' ||
                inst.id === 'generic_vacuum_leak_tester' ||
                inst.id === 'generic_water_activity_meter' ||
                inst.id === 'generic_capillary_viscometer' ||
                inst.id === 'generic_osmometer' ||
                inst.id === 'generic_powder_flow_tester' ||
                inst.id === 'generic_helium_pycnometer' ||
                inst.id === 'generic_subvisible_particle_counter' ||
                inst.id === 'generic_torque_seal_tester' ||
                inst.id === 'generic_pour_cloud_point' ||
                inst.id === 'generic_rvp_vapor_pressure' ||
                inst.id === 'generic_jar_tester' ||
                inst.id === 'generic_texture_analyzer' ||
                inst.id === 'generic_headspace_gas_analyzer' ||
                inst.id === 'generic_franz_diffusion_tester' ||
                inst.id === 'generic_dsc_thermal_analyzer' ||
                inst.id === 'generic_dls_zeta_analyzer';
              const isMed =
                inst.id === 'generic_cbc_hematology' ||
                inst.id === 'generic_coagulation_analyzer' ||
                inst.id === 'generic_clinical_chemistry' ||
                inst.id === 'generic_clia_elisa_analyzer' ||
                inst.id === 'generic_abg_ise_analyzer' ||
                inst.id === 'generic_dna_rna_extractor' ||
                inst.id === 'generic_qpcr_cycler' ||
                inst.id === 'generic_pcr_thermal_cycler' ||
                inst.id === 'generic_electrophoresis_system' ||
                inst.id === 'generic_ngs_sequencer' ||
                inst.id === 'generic_nanodrop_fluorometer' ||
                inst.id === 'generic_sanger_sequencer' ||
                inst.id === 'generic_urinalysis_analyzer' ||
                inst.id === 'generic_blood_bank_analyzer';
              const isSpec =
                inst.id === 'generic_uv_vis' ||
                inst.id === 'generic_ftir' ||
                inst.id === 'generic_aas' ||
                inst.id === 'generic_icp' ||
                inst.id === 'generic_raman' ||
                inst.id === 'generic_xrf_analyzer' ||
                inst.id === 'generic_octane_cetane_analyzer' ||
                inst.id === 'generic_mercury_analyzer' ||
                inst.id === 'generic_nir_food_analyzer';
              const isBal =
                !isPhys && (inst.id === 'generic_analytical_balance' || inst.id.includes('balance'));
              const isEc =
                inst.id === 'generic_ph_meter' ||
                inst.id === 'generic_conductivity_meter' ||
                inst.id === 'generic_ise_meter' ||
                inst.id === 'generic_toc_analyzer' ||
                inst.id === 'generic_dissolved_oxygen_meter' ||
                inst.id === 'generic_thermostatic_water_bath' ||
                inst.id === 'generic_turbidity_meter' ||
                inst.id === 'generic_cod_reactor_photometer' ||
                inst.id === 'generic_bod_respirometer';
              const isStb =
                inst.id === 'generic_ich_climatic_chamber' ||
                inst.id === 'generic_photostability_chamber' ||
                inst.id === 'generic_thermal_cycling_chamber' ||
                inst.id === 'generic_rancimat_stability';
              const isEl =
                inst.id === 'generic_dumas_analyzer' ||
                inst.id === 'generic_kjeldahl_system' ||
                inst.id === 'generic_muffle_furnace' ||
                inst.id === 'generic_microwave_digester' ||
                inst.id === 'generic_bomb_calorimeter' ||
                inst.id === 'generic_flash_point_tester' ||
                inst.id === 'generic_astm_distillation' ||
                inst.id === 'generic_soxhlet_fat_extractor' ||
                inst.id === 'generic_fiber_analyzer';
              const isAux =
                inst.id === 'generic_pharma_refrigerator' ||
                inst.id === 'generic_ir_thermometer' ||
                inst.id === 'generic_vacuum_desiccator' ||
                inst.id === 'generic_antistatic_ionizer' ||
                inst.id === 'generic_thermo_hygrometer' ||
                inst.id === 'generic_gas_generator';
              const isMicro =
                inst.id === 'generic_orbital_shaker' ||
                inst.id === 'generic_steam_autoclave' ||
                inst.id === 'generic_dry_heat_oven' ||
                inst.id === 'generic_microbial_incubator' ||
                inst.id === 'generic_colony_counter' ||
                inst.id === 'generic_laminar_flow_cabinet' ||
                inst.id === 'generic_membrane_filtration_manifold' ||
                inst.id === 'generic_lal_endotoxin_reader' ||
                inst.id === 'generic_steritest_pump' ||
                inst.id === 'generic_airborne_particle_counter' ||
                inst.id === 'generic_microbial_air_sampler' ||
                inst.id === 'generic_bi_auto_reader' ||
                inst.id === 'generic_media_preparator_pourer' ||
                inst.id === 'generic_stomacher_homogenizer' ||
                inst.id === 'generic_biological_microscope' ||
                inst.id === 'generic_microbial_id_system' ||
                inst.id === 'generic_anaerobic_chamber' ||
                inst.id === 'generic_antibiotic_zone_reader' ||
                inst.id === 'generic_atp_bioluminometer' ||
                inst.id === 'generic_filter_integrity_tester' ||
                inst.id === 'generic_vhp_biodecontamination_unit';

              const cardAccent = isMicro
                ? inst.id === 'generic_steam_autoclave' ||
                  inst.id === 'generic_dry_heat_oven' ||
                  inst.id === 'generic_bi_auto_reader'
                  ? '#F97316'
                  : inst.id === 'generic_lal_endotoxin_reader' || inst.id === 'generic_microbial_id_system'
                  ? '#6366F1'
                  : inst.id === 'generic_airborne_particle_counter' || inst.id === 'generic_antibiotic_zone_reader'
                  ? '#0284C7'
                  : inst.id === 'generic_biological_microscope' || inst.id === 'generic_filter_integrity_tester'
                  ? '#06B6D4'
                  : inst.id === 'generic_anaerobic_chamber'
                  ? '#0D9488'
                  : '#10B981'
                : isMed
                ? inst.id === 'generic_cbc_hematology' ||
                  inst.id === 'generic_coagulation_analyzer' ||
                  inst.id === 'generic_blood_bank_analyzer'
                  ? '#F43F5E'
                  : inst.id === 'generic_clinical_chemistry'
                  ? '#10B981'
                  : inst.id === 'generic_clia_elisa_analyzer' ||
                    inst.id === 'generic_dna_rna_extractor' ||
                    inst.id === 'generic_ngs_sequencer'
                  ? '#8B5CF6'
                  : inst.id === 'generic_qpcr_cycler' || inst.id === 'generic_pcr_thermal_cycler'
                  ? '#EC4899'
                  : inst.id === 'generic_electrophoresis_system' || inst.id === 'generic_sanger_sequencer'
                  ? '#6366F1'
                  : inst.id === 'generic_nanodrop_fluorometer'
                  ? '#06B6D4'
                  : '#0EA5E9'
                : isAux
                ? inst.id === 'generic_ir_thermometer'
                  ? '#F59E0B'
                  : inst.id === 'generic_vacuum_desiccator'
                  ? '#2563EB'
                  : inst.id === 'generic_antistatic_ionizer'
                  ? '#06B6D4'
                  : inst.id === 'generic_gas_generator'
                  ? '#10B981'
                  : '#0284C7'
                : isEl
                ? inst.id === 'generic_kjeldahl_system'
                  ? '#EA580C'
                  : inst.id === 'generic_muffle_furnace'
                  ? '#F97316'
                  : inst.id === 'generic_microwave_digester'
                  ? '#0EA5E9'
                  : '#0284C7'
                : isStb
                ? inst.id === 'generic_photostability_chamber'
                  ? '#8B5CF6'
                  : inst.id === 'generic_thermal_cycling_chamber'
                  ? '#0EA5E9'
                  : '#EC4899'
                : isEc
                ? inst.id === 'generic_cod_reactor_photometer'
                  ? '#F97316'
                  : inst.id === 'generic_bod_respirometer'
                  ? '#10B981'
                  : '#0284C7'
                : isBal
                ? '#06B6D4'
                : isPhys
                ? inst.id === 'generic_jar_tester'
                  ? '#06B6D4'
                  : inst.id === 'generic_dsc_thermal_analyzer'
                  ? '#F97316'
                  : inst.id === 'generic_dls_zeta_analyzer'
                  ? '#8B5CF6'
                  : inst.id === 'generic_franz_diffusion_tester'
                  ? '#0EA5E9'
                  : '#10B981'
                : isSpec
                ? inst.id === 'generic_octane_cetane_analyzer'
                  ? '#F59E0B'
                  : inst.id === 'generic_mercury_analyzer'
                  ? '#06B6D4'
                  : inst.id === 'generic_xrf_analyzer'
                  ? '#8B5CF6'
                  : inst.id === 'generic_raman'
                  ? '#F43F5E'
                  : inst.id === 'generic_icp'
                  ? '#A855F7'
                  : '#0284C7'
                : inst.id === 'generic_gc'
                ? '#F59E0B'
                : inst.id === 'generic_ic'
                ? '#10B981'
                : inst.id === 'generic_uhplc'
                ? '#06B6D4'
                : inst.id === 'generic_lc_ms_ms'
                ? '#0284C7'
                : '#0284C7';

              return (
                <div
                  key={inst.id}
                  onClick={() => onSelectInstrument(inst.id)}
                  className={`adaptive-hover-card p-5 rounded-2xl border cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-sky-50 dark:bg-[#131B2E] border-sky-400 dark:border-cyan-400 shadow-lg shadow-sky-500/10'
                      : 'glass-adaptive border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/30 shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border"
                        style={{
                          color: cardAccent,
                          borderColor: `${cardAccent}40`,
                          backgroundColor: `${cardAccent}15`,
                        }}
                      >
                        {isMicro
                          ? isArabic ? 'الأحياء الدقيقة والتعقيم' : 'MICROBIOLOGY QC'
                          : isMed
                          ? isArabic ? 'تشخيص طبي وسريري' : 'MEDICAL DIAGNOSTIC'
                          : isAux
                          ? isArabic ? 'مساندة وتبريد وغازات' : 'AUXILIARY / METROLOGY'
                          : isEl
                          ? isArabic ? 'تحليل عنصري وهضم' : 'ELEMENTAL & ASHING'
                          : isStb
                          ? isArabic ? 'اختبارات الثبات' : 'STABILITY'
                          : isEc
                          ? isArabic ? 'كيمياء كهربائية' : 'ELECTROCHEMISTRY'
                          : isBal
                          ? isArabic ? 'الموازين' : 'BALANCES'
                          : isPhys
                          ? isArabic ? 'اختبارات فيزيائية' : 'PHYSICAL TESTING'
                          : isSpec
                          ? isArabic ? 'تحليل طيفي' : 'SPECTROSCOPY'
                          : inst.id === 'generic_uhplc'
                          ? isArabic ? 'فائق 1500 بار' : 'UHPLC 1500 BAR'
                          : inst.id === 'generic_hplc'
                          ? isArabic ? 'سائل 400 بار' : 'HPLC 400 BAR'
                          : isArabic ? 'كروماتوغرافيا' : 'CHROMATOGRAPHY'}
                      </span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
                      )}
                    </div>

                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                      {isArabic ? inst.nameAr : inst.nameEn}
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed break-words">
                      {isArabic ? inst.taglineAr : inst.taglineEn}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 font-bold">
                      {isSelected ? (isArabic ? 'الجهاز النشط حالياً' : 'ACTIVE MODEL') : (isArabic ? 'عرض المجسم 3D ←' : 'VIEW 3D →')}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 7: JETOUR GLOBAL FOOTER
          ========================================================================= */}
      <footer
        className="w-full bg-slate-100 dark:bg-[#04070D] border-t border-slate-200 dark:border-white/10 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center shadow-sm">
              <FlaskConical className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-sm font-black tracking-widest text-slate-900 dark:text-white uppercase">LAB GUIDE</span>
              <p className="text-[10px] font-mono text-slate-500 uppercase">
                {isArabic ? 'موسوعة الأجهزة والتحاليل المخبرية العالمية' : 'GLOBAL LABORATORY ENCYCLOPEDIA'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-600 dark:text-slate-400 flex-wrap justify-center">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>FDA 21 CFR Part 11 Compliant</span>
            </span>
            <span>•</span>
            <span>ISO 17025 Standard</span>
            <span>•</span>
            <span>GLP & GMP Certified</span>
          </div>

          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="text-[11px] font-mono text-slate-500 hover:text-slate-900 dark:hover:text-white transition flex items-center gap-1 cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              <span>{isArabic ? 'بوابة الإدارة' : 'Admin Portal'}</span>
            </button>
          )}
        </div>
      </footer>

      {/* FULL SCIENTIFIC DEFINITION & APPLICATIONS MODAL (Lazy-loaded & mounted strictly when open) */}
      {showOverviewModal && (
        <Suspense fallback={null}>
          {isGc ? (
            <GcOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
            />
          ) : isIc ? (
            <IcOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
            />
          ) : isIcp ? (
            <IcpOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
            />
          ) : isUhplc ? (
            <UhplcOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
              onOpenComparison={() => setShowComparisonModal(true)}
            />
          ) : isUvVis ? (
            <UvVisOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
            />
          ) : isFtir ? (
            <FtirOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
            />
          ) : isAas ? (
            <AasOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
            />
          ) : isRaman ? (
            <RamanOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
            />
          ) : isBalance ? (
            <BalanceOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
              instrument={instrument}
            />
          ) : isSamplePrep || isElectrochemistry || isStabilityChamber || isElementalAshing || isChemicalAuxiliary || isMedicalDiagnostic || isOctaneCetane || isGcMs || isCodReactorPhotometer || isBodRespirometer || isJarTester || isLcMsMs || isMercuryAnalyzer || isTextureAnalyzer || isRancimatStability || isFiberAnalyzer || isNirFoodAnalyzer || isHeadspaceGasAnalyzer || isFranzDiffusionTester || isDscThermalAnalyzer || isDlsZetaAnalyzer || isFilterIntegrityTester || isVhpBiodecontaminationUnit ? (
            <SamplePrepOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
              instrumentId={instrument?.id}
            />
          ) : isPhysicalTesting ? (
            <PhysicalTestingOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
              instrumentId={instrument?.id}
            />
          ) : (
            <HplcOverviewModal
              isOpen={showOverviewModal}
              onClose={() => setShowOverviewModal(false)}
              isArabic={isArabic}
              isDarkMode={isDarkMode}
              theme={theme}
            />
          )}
        </Suspense>
      )}

      {/* HPLC vs UHPLC COMPARISON MODAL (Lazy-loaded & mounted strictly when open) */}
      {showComparisonModal && (
        <Suspense fallback={null}>
          <HplcVsUhplcComparisonModal
            isOpen={showComparisonModal}
            onClose={() => setShowComparisonModal(false)}
            isArabic={isArabic}
            isDarkMode={isDarkMode}
            onSelectInstrument={onSelectInstrument}
          />
        </Suspense>
      )}

      {/* AI LAB EQUIPMENT SPECIALIST (ARGON CORE) (Lazy-loaded & mounted strictly when open) */}
      {showAiSpecialist && (
        <Suspense fallback={null}>
          <AiLabSpecialistModal
            isOpen={showAiSpecialist}
            onClose={() => setShowAiSpecialist(false)}
            instrumentName={getInstrumentFullTitle()}
            instrumentId={instrument?.id}
            isArabic={isArabic}
            accentColor={seriesAccent}
          />
        </Suspense>
      )}
    </div>
  );
};
