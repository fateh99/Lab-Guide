import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';
import {
  Building2,
  Eye,
  RotateCcw,
  Layers,
  FileText,
  Box,
  Tag,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  X,
  Compass,
  Radio,
  FlaskConical,
  Zap,
  Flame,
  Droplets,
  Scale,
  Activity,
  Atom,
  ChevronRight,
  ChevronLeft,
  Thermometer,
  Wind,
  ShieldCheck,
  CheckCircle2,
  Factory,
  ChevronUp,
  Check,
  DoorOpen,
} from 'lucide-react';
import { Laboratory, LaboratoryRoom } from '../types/laboratoryModels';
import { Instrument } from '../types/models';
import { ANALYTICAL_TECHNIQUES } from '../data/laboratoriesData';
import {
  detectSoftwareWebGL,
  disposeThreeScene,
  getOptimalPixelRatio,
  getOptimalShadowMapSize,
  isLowEndDevice,
  isMobileDevice,
  optimizeSceneMaterialsForMobile,
} from '../utils/performanceHelper';
import { useResponsiveViewport } from '../hooks/useResponsiveViewport';
import {
  getAdaptedRoomInfo,
  getAdaptedRoomShortLabel,
  INDUSTRY_OPTIONS,
  IndustryFilterId,
} from '../utils/industryRoomAdaptation';
import { getInstrument3DRegistryEntry } from '../utils/instrument3DRegistry';

interface Props {
  laboratory: Laboratory;
  allInstruments: Instrument[];
  currentInstrumentId?: string;
  onSelectRoom: (room: LaboratoryRoom | null) => void;
  onOpenSpecs: () => void;
  onSelectInstrument: (instrumentId: string) => void;
  onEnterInstrumentPage?: (instrumentId: string) => void;
  isArabic: boolean;
  isDarkMode: boolean;
  selectedTechniqueId?: string | null;
  externalRoomRequest?: { roomId: string | null; nonce: number } | null;
  initialRoomId?: string | null;
  selectedIndustry?: IndustryFilterId;
  onChangeIndustry?: (industry: IndustryFilterId) => void;
}

interface EquipmentLocation {
  instrumentId: string;
  roomId: string;
  x: number;
  y: number;
  z: number;
  shortLabel: string;
  stationCode: string;
}

// Physical 3D equipment placement map per laboratory
const FACILITY_EQUIPMENT_LOCATIONS: Record<string, EquipmentLocation[]> = {
  chemical_lab: [
    // Room 01: Sample Receiving & Retention Room (CH-ROOM-01) - center x = -10.5, z = -5.5, width = 5.0, depth = 7.0
    { instrumentId: 'generic_pharma_refrigerator', roomId: 'room_sample_receiving', x: -12.0, y: 0.04, z: -7.9, shortLabel: '2–8°C FRIDGE', stationCode: 'CH-RCV-01' },
    { instrumentId: 'generic_ir_thermometer', roomId: 'room_sample_receiving', x: -8.95, y: 0.92, z: -6.0, shortLabel: 'IR PYROMETER', stationCode: 'CH-RCV-02' },

    // Room 02: Documentation, ISO & Reference Standards Room (CH-ROOM-02) - center x = -5.0, z = -5.5, width = 5.2, depth = 7.0
    { instrumentId: 'generic_vacuum_desiccator', roomId: 'room_documentation_standards', x: -3.9, y: 0.92, z: -3.5, shortLabel: 'DESICCATOR', stationCode: 'CH-DOC-01' },

    // Room 03: Precision & Micro-Balance Room (CH-ROOM-03) - center x = 1.0, z = -5.5, width = 6.0, depth = 7.0
    // Heavy Anti-Vibration Marble Tables placed away from corridor & exterior corners (z = -7.2)
    { instrumentId: 'generic_analytical_balance', roomId: 'room_analytical_balance', x: -0.3, y: 0.92, z: -7.2, shortLabel: 'ANALYTICAL', stationCode: 'CH-BAL-01' },
    { instrumentId: 'generic_micro_balance', roomId: 'room_analytical_balance', x: 2.3, y: 0.92, z: -7.2, shortLabel: 'MICRO BALANCE', stationCode: 'CH-BAL-02' },
    { instrumentId: 'generic_antistatic_ionizer', roomId: 'room_analytical_balance', x: 1.0, y: 0.92, z: -7.2, shortLabel: 'IONIZER', stationCode: 'CH-BAL-07' },
    { instrumentId: 'generic_thermo_hygrometer', roomId: 'room_analytical_balance', x: 1.0, y: 0.92, z: -8.45, shortLabel: 'T/RH BARO', stationCode: 'CH-BAL-08' },
    // Precision Top-Loading & Halogen Moisture Analyzer (Center bench z = -5.2)
    { instrumentId: 'generic_precision_top_loading_balance', roomId: 'room_analytical_balance', x: -0.3, y: 0.92, z: -5.2, shortLabel: 'TOP-LOADING', stationCode: 'CH-BAL-03' },
    { instrumentId: 'generic_moisture_analyzer_balance', roomId: 'room_analytical_balance', x: 2.3, y: 0.92, z: -5.2, shortLabel: 'HALOGEN LOD', stationCode: 'CH-BAL-04' },
    // Automated Gravimetric Diluter & OIML E1/E2 Calibration Weights (South bench z = -3.4)
    { instrumentId: 'generic_gravimetric_diluter', roomId: 'room_analytical_balance', x: -0.3, y: 0.92, z: -3.4, shortLabel: 'GRAV DILUTER', stationCode: 'CH-BAL-05' },
    { instrumentId: 'generic_calibration_weights', roomId: 'room_analytical_balance', x: 2.3, y: 0.92, z: -3.4, shortLabel: 'OIML WEIGHTS', stationCode: 'CH-BAL-06' },

    // Room 04: Wet Chemistry & Sample Preparation Room (CH-ROOM-04) - center x = 8.2, z = -5.5, width = 7.6, depth = 7.0
    // North Extraction Hood Wall (z = -7.4)
    { instrumentId: 'generic_fume_hood', roomId: 'room_sample_prep', x: 5.8, y: 0.92, z: -7.4, shortLabel: 'FUME HOOD', stationCode: 'CH-PREP-01' },
    { instrumentId: 'generic_rotary_evaporator', roomId: 'room_sample_prep', x: 8.2, y: 0.92, z: -7.4, shortLabel: 'ROTAVAP', stationCode: 'CH-PREP-02' },
    { instrumentId: 'generic_solvent_filtration', roomId: 'room_sample_prep', x: 10.6, y: 0.92, z: -7.4, shortLabel: 'FILTRATION', stationCode: 'CH-PREP-03' },
    // Center Island Wet Bench (z = -5.4)
    { instrumentId: 'generic_centrifuge', roomId: 'room_sample_prep', x: 5.4, y: 0.92, z: -5.4, shortLabel: 'CENTRIFUGE', stationCode: 'CH-PREP-04' },
    { instrumentId: 'generic_ultrasonic_bath', roomId: 'room_sample_prep', x: 7.2, y: 0.92, z: -5.4, shortLabel: 'SONICATOR', stationCode: 'CH-PREP-05' },
    { instrumentId: 'generic_spe_manifold', roomId: 'room_sample_prep', x: 9.0, y: 0.92, z: -5.4, shortLabel: 'SPE', stationCode: 'CH-PREP-06' },
    { instrumentId: 'generic_vortex_mixer', roomId: 'room_sample_prep', x: 10.8, y: 0.92, z: -5.4, shortLabel: 'VORTEX', stationCode: 'CH-PREP-07' },
    // South Solution Formulation, Soxhlet Extraction & Ultrapure Water Bench (z = -3.4)
    { instrumentId: 'generic_magnetic_stirrer', roomId: 'room_sample_prep', x: 5.4, y: 0.92, z: -3.4, shortLabel: 'STIRRER', stationCode: 'CH-PREP-08' },
    { instrumentId: 'generic_bottle_top_dispenser', roomId: 'room_sample_prep', x: 7.2, y: 0.92, z: -3.4, shortLabel: 'DISPENSER', stationCode: 'CH-PREP-09' },
    { instrumentId: 'generic_soxhlet_fat_extractor', roomId: 'room_sample_prep', x: 9.0, y: 0.92, z: -3.4, shortLabel: 'SOXHLET', stationCode: 'CH-PREP-11' },
    { instrumentId: 'generic_ultrapure_water', roomId: 'room_sample_prep', x: 10.8, y: 0.92, z: -3.4, shortLabel: 'MILLI-Q WATER', stationCode: 'CH-PREP-10' },

    // Room 05: Titration, pH & Karl Fischer Room (CH-ROOM-05) - center x = 16.2, z = -5.5, width = 7.6, depth = 7.4
    // North Titration & Karl Fischer Bench (z = -7.5)
    { instrumentId: 'generic_karl_fischer_titrator', roomId: 'room_titration', x: 13.5, y: 0.92, z: -7.5, shortLabel: 'KF TITRATOR', stationCode: 'CH-TIT-01' },
    { instrumentId: 'generic_kf_oven', roomId: 'room_titration', x: 15.3, y: 0.92, z: -7.5, shortLabel: 'KF OVEN', stationCode: 'CH-TIT-02' },
    { instrumentId: 'generic_potentiometric_titrator', roomId: 'room_titration', x: 17.1, y: 0.92, z: -7.5, shortLabel: 'POTENTIOMETRIC', stationCode: 'CH-TIT-03' },
    { instrumentId: 'generic_photometric_titrator', roomId: 'room_titration', x: 18.9, y: 0.92, z: -7.5, shortLabel: 'PHOTOMETRIC', stationCode: 'CH-TIT-04' },
    // Center Electrochemistry & pH/Conductivity Bench (z = -5.5)
    { instrumentId: 'generic_conductometric_titrator', roomId: 'room_titration', x: 13.5, y: 0.92, z: -5.5, shortLabel: 'CONDUCTOMETRIC', stationCode: 'CH-TIT-05' },
    { instrumentId: 'generic_digital_burette', roomId: 'room_titration', x: 15.3, y: 0.92, z: -5.5, shortLabel: 'DIGITAL BURETTE', stationCode: 'CH-TIT-06' },
    { instrumentId: 'generic_ph_meter', roomId: 'room_titration', x: 17.1, y: 0.92, z: -5.5, shortLabel: 'pH METER', stationCode: 'CH-TIT-07' },
    { instrumentId: 'generic_conductivity_meter', roomId: 'room_titration', x: 18.9, y: 0.92, z: -5.5, shortLabel: 'CONDUCTIVITY', stationCode: 'CH-TIT-08' },
    // South Water Compliance & Equilibration Bench (z = -3.5)
    { instrumentId: 'generic_ise_meter', roomId: 'room_titration', x: 13.5, y: 0.92, z: -3.5, shortLabel: 'ISE ANALYZER', stationCode: 'CH-TIT-09' },
    { instrumentId: 'generic_toc_analyzer', roomId: 'room_titration', x: 15.3, y: 0.92, z: -3.5, shortLabel: 'TOC ANALYZER', stationCode: 'CH-TIT-10' },
    { instrumentId: 'generic_dissolved_oxygen_meter', roomId: 'room_titration', x: 17.1, y: 0.92, z: -3.5, shortLabel: 'LDO / BOD METER', stationCode: 'CH-TIT-11' },
    { instrumentId: 'generic_thermostatic_water_bath', roomId: 'room_titration', x: 18.9, y: 0.92, z: -3.5, shortLabel: '25°C WATER BATH', stationCode: 'CH-TIT-12' },
    // Auxiliary Optical, Turbidity & Refractometry Station (z = -2.45)
    { instrumentId: 'generic_density_refractometer', roomId: 'room_titration', x: 13.2, y: 0.92, z: -2.45, shortLabel: 'REFRACTOMETER', stationCode: 'CH-TIT-13' },
    { instrumentId: 'generic_turbidity_meter', roomId: 'room_titration', x: 14.6, y: 0.92, z: -2.45, shortLabel: 'TURBIDITY', stationCode: 'CH-TIT-14' },
    { instrumentId: 'generic_cod_reactor_photometer', roomId: 'room_titration', x: 17.65, y: 0.92, z: -2.45, shortLabel: 'COD REACTOR', stationCode: 'CH-TIT-15' },

    // Room 06: Chromatography Suite (CH-ROOM-06) - center x = -9.6, z = 5.5, width = 6.8, depth = 7.4
    { instrumentId: 'generic_hplc', roomId: 'room_instrumental_analysis', x: -11.65, y: 0.92, z: 3.7, shortLabel: 'HPLC', stationCode: 'CH-CHR-01' },
    { instrumentId: 'generic_lc_ms_ms', roomId: 'room_instrumental_analysis', x: -9.6, y: 0.92, z: 3.7, shortLabel: 'LC-MS/MS QQQ', stationCode: 'CH-CHR-07' },
    { instrumentId: 'generic_uhplc', roomId: 'room_instrumental_analysis', x: -7.55, y: 0.92, z: 3.7, shortLabel: 'UHPLC', stationCode: 'CH-CHR-02' },
    { instrumentId: 'generic_gc', roomId: 'room_instrumental_analysis', x: -11.3, y: 0.92, z: 6.1, shortLabel: 'GC', stationCode: 'CH-CHR-03' },
    { instrumentId: 'generic_ic', roomId: 'room_instrumental_analysis', x: -7.9, y: 0.92, z: 6.1, shortLabel: 'IC', stationCode: 'CH-CHR-04' },
    { instrumentId: 'generic_gas_generator', roomId: 'room_instrumental_analysis', x: -11.3, y: 0.92, z: 8.15, shortLabel: 'H₂ / N₂ GEN', stationCode: 'CH-CHR-05' },
    { instrumentId: 'generic_gc_ms', roomId: 'room_instrumental_analysis', x: -9.15, y: 0.92, z: 8.15, shortLabel: 'GC-MS', stationCode: 'CH-CHR-06' },

    // Room 07: Spectroscopy Suite (CH-ROOM-07) - center x = -2.2, z = 5.5, width = 7.2, depth = 7.4
    // Molecular Spectroscopy Bench (z = 3.7)
    { instrumentId: 'generic_uv_vis', roomId: 'room_spectroscopy_suite', x: -4.4, y: 0.92, z: 3.7, shortLabel: 'UV-VIS', stationCode: 'CH-SPC-01' },
    { instrumentId: 'generic_ftir', roomId: 'room_spectroscopy_suite', x: -2.2, y: 0.92, z: 3.7, shortLabel: 'FTIR', stationCode: 'CH-SPC-02' },
    { instrumentId: 'generic_raman', roomId: 'room_spectroscopy_suite', x: 0.0, y: 0.92, z: 3.7, shortLabel: 'RAMAN', stationCode: 'CH-SPC-03' },
    // Atomic & Plasma Spectroscopy Bench under Metallic Exhaust Canopy (z = 6.1)
    { instrumentId: 'generic_aas', roomId: 'room_spectroscopy_suite', x: -4.25, y: 0.92, z: 6.1, shortLabel: 'AAS', stationCode: 'CH-SPC-04' },
    { instrumentId: 'generic_mercury_analyzer', roomId: 'room_spectroscopy_suite', x: -2.2, y: 0.92, z: 6.1, shortLabel: 'CVAFS MERCURY', stationCode: 'CH-SPC-08' },
    { instrumentId: 'generic_icp', roomId: 'room_spectroscopy_suite', x: -0.15, y: 0.92, z: 6.1, shortLabel: 'ICP-MS', stationCode: 'CH-SPC-05' },
    // ED-XRF, FT-NIR Food & Fuel Octane/Cetane Bench (z = 8.15)
    { instrumentId: 'generic_xrf_analyzer', roomId: 'room_spectroscopy_suite', x: -4.05, y: 0.92, z: 8.15, shortLabel: 'ED-XRF', stationCode: 'CH-SPC-06' },
    { instrumentId: 'generic_nir_food_analyzer', roomId: 'room_spectroscopy_suite', x: -2.10, y: 0.92, z: 8.15, shortLabel: 'FT-NIR FOOD', stationCode: 'CH-SPC-09' },
    { instrumentId: 'generic_octane_cetane_analyzer', roomId: 'room_spectroscopy_suite', x: -0.15, y: 0.92, z: 8.15, shortLabel: 'OCTANE/CETANE', stationCode: 'CH-SPC-07' },

    // Room 08: Elemental, Nitrogen & Ashing Room (CH-ROOM-08) - center x = 4.8, z = 5.5, width = 6.0, depth = 7.4
    // North Bench (z = 3.8): Dumas N2 Analyzer (West) & Kjeldahl System inside Ducted Fume Hood (East)
    { instrumentId: 'generic_dumas_analyzer', roomId: 'room_elemental_ashing', x: 3.3, y: 0.92, z: 3.8, shortLabel: 'DUMAS N2', stationCode: 'CH-ELM-01' },
    { instrumentId: 'generic_kjeldahl_system', roomId: 'room_elemental_ashing', x: 6.1, y: 0.92, z: 3.8, shortLabel: 'KJELDAHL', stationCode: 'CH-ELM-02' },
    // Center Digestion, Fiber & Refractory Bench (z = 6.3): Microwave Digester (West), Weende Fiber (Center), Muffle Furnace (East)
    { instrumentId: 'generic_microwave_digester', roomId: 'room_elemental_ashing', x: 3.05, y: 0.92, z: 6.3, shortLabel: 'MICROWAVE', stationCode: 'CH-ELM-04' },
    { instrumentId: 'generic_fiber_analyzer', roomId: 'room_elemental_ashing', x: 4.80, y: 0.92, z: 6.3, shortLabel: 'CRUDE FIBER', stationCode: 'CH-ELM-08' },
    { instrumentId: 'generic_muffle_furnace', roomId: 'room_elemental_ashing', x: 6.55, y: 0.92, z: 6.3, shortLabel: 'MUFFLE 1200°C', stationCode: 'CH-ELM-03' },
    // South Calorimetry, ASTM D86 Distillation & Flash Point Bench (z = 8.25)
    { instrumentId: 'generic_bomb_calorimeter', roomId: 'room_elemental_ashing', x: 3.25, y: 0.92, z: 8.25, shortLabel: 'CALORIMETER', stationCode: 'CH-ELM-05' },
    { instrumentId: 'generic_astm_distillation', roomId: 'room_elemental_ashing', x: 4.8, y: 0.92, z: 8.25, shortLabel: 'ASTM D86 DIST', stationCode: 'CH-ELM-07' },
    { instrumentId: 'generic_flash_point_tester', roomId: 'room_elemental_ashing', x: 6.35, y: 0.92, z: 8.25, shortLabel: 'FLASH PT', stationCode: 'CH-ELM-06' },

    // Room 09: Stability Chambers & Rancimat Room (CH-ROOM-09) - center x = 11.4, z = 5.5, width = 6.4, depth = 7.4
    { instrumentId: 'generic_ich_climatic_chamber', roomId: 'room_stability_testing', x: 9.8, y: 0.92, z: 3.8, shortLabel: 'ICH CLIMATIC', stationCode: 'CH-STB-01' },
    { instrumentId: 'generic_rancimat_stability', roomId: 'room_stability_testing', x: 11.45, y: 0.92, z: 3.8, shortLabel: 'RANCIMAT OSI', stationCode: 'CH-STB-05' },
    { instrumentId: 'generic_photostability_chamber', roomId: 'room_stability_testing', x: 13.0, y: 0.92, z: 3.8, shortLabel: 'PHOTOSTABILITY', stationCode: 'CH-STB-02' },
    { instrumentId: 'generic_thermal_cycling_chamber', roomId: 'room_stability_testing', x: 10.1, y: 0.92, z: 6.4, shortLabel: 'FREEZE-THAW', stationCode: 'CH-STB-03' },
    { instrumentId: 'generic_bod_respirometer', roomId: 'room_stability_testing', x: 12.7, y: 0.92, z: 6.4, shortLabel: 'BOD5 SYSTEM', stationCode: 'CH-STB-04' },

    // Room 10: Chemical Storage & Acid Washing Room (CH-ROOM-10) - center x = 18.0, z = 5.5, width = 6.0, depth = 7.4
    // West Washing Zone Bench
    { instrumentId: 'generic_glassware_washer', roomId: 'room_chemical_storage', x: 16.3, y: 0.92, z: 4.2, shortLabel: 'GLASS WASHER', stationCode: 'CH-WSH-01' },
  ],
  physical_lab: [
    // Room 1: Receiving, Archiving & Environmental Control (PH-ROOM-01) - center x = -8.5, z = -4.5, width = 7.5, depth = 6.2
    { instrumentId: 'generic_ir_thermometer', roomId: 'room_physical_receiving', x: -7.5, y: 0.92, z: -6.2, shortLabel: 'IR PYROMETER', stationCode: 'PH-RCV-01' },
    { instrumentId: 'generic_thermo_hygrometer', roomId: 'room_physical_receiving', x: -5.8, y: 0.92, z: -6.2, shortLabel: 'T/RH BARO', stationCode: 'PH-RCV-02' },
    { instrumentId: 'generic_analytical_balance', roomId: 'room_physical_receiving', x: -6.3, y: 0.94, z: -3.1, shortLabel: 'ANALYTICAL', stationCode: 'PH-RCV-03' },

    // Room 2: Solid Dosage & Food Texture Mechanical Testing (PH-ROOM-02) - center x = 0.0, z = -4.5, width = 8.5, depth = 6.2
    { instrumentId: 'generic_hardness', roomId: 'room_mechanical_tablets', x: -1.8, y: 0.94, z: -6.0, shortLabel: 'HARDNESS', stationCode: 'PH-TAB-01' },
    { instrumentId: 'generic_texture_analyzer', roomId: 'room_mechanical_tablets', x: 0.0, y: 0.94, z: -6.0, shortLabel: 'TEXTURE TPA', stationCode: 'PH-TAB-06' },
    { instrumentId: 'generic_friability', roomId: 'room_mechanical_tablets', x: 1.8, y: 0.94, z: -6.0, shortLabel: 'FRIABILITY', stationCode: 'PH-TAB-02' },
    { instrumentId: 'generic_disintegration', roomId: 'room_mechanical_tablets', x: -2.1, y: 0.94, z: -3.3, shortLabel: 'DISINTEGRATION', stationCode: 'PH-TAB-03' },
    { instrumentId: 'generic_water_activity_meter', roomId: 'room_mechanical_tablets', x: 0.0, y: 0.94, z: -3.3, shortLabel: 'WATER ACT aw', stationCode: 'PH-TAB-05' },
    { instrumentId: 'generic_weight_variation_balance', roomId: 'room_mechanical_tablets', x: 2.1, y: 0.94, z: -3.3, shortLabel: 'WT VARIATION', stationCode: 'PH-TAB-04' },

    // Room 3: Dissolution, Semisolid IVRT & Water Flocculation Suite (PH-ROOM-03) - center x = 8.8, z = -4.5, width = 8.2, depth = 6.2
    { instrumentId: 'generic_dissolution', roomId: 'room_dissolution_testing', x: 6.5, y: 0.92, z: -6.0, shortLabel: 'DISSOLUTION', stationCode: 'PH-DIS-01' },
    { instrumentId: 'generic_franz_diffusion_tester', roomId: 'room_dissolution_testing', x: 8.85, y: 0.92, z: -6.0, shortLabel: 'FRANZ IVRT', stationCode: 'PH-DIS-04' },
    { instrumentId: 'generic_media_degasser', roomId: 'room_dissolution_testing', x: 11.1, y: 0.92, z: -6.0, shortLabel: 'DEGASSER', stationCode: 'PH-DIS-02' },
    { instrumentId: 'generic_jar_tester', roomId: 'room_dissolution_testing', x: 7.6, y: 0.92, z: -3.2, shortLabel: 'JAR TESTER', stationCode: 'PH-DIS-03' },

    // Room 4: Rheology, Optics & Thermal Properties (PH-ROOM-04) - center x = -8.2, z = 4.5, width = 8.5, depth = 6.2
    { instrumentId: 'generic_viscometer', roomId: 'room_rheology_thermal', x: -11.1, y: 0.92, z: 3.1, shortLabel: 'VISCOMETER', stationCode: 'PH-RHE-01' },
    { instrumentId: 'generic_capillary_viscometer', roomId: 'room_rheology_thermal', x: -9.2, y: 0.92, z: 3.1, shortLabel: 'CAPILLARY VISC', stationCode: 'PH-RHE-05' },
    { instrumentId: 'generic_density_refractometer', roomId: 'room_rheology_thermal', x: -7.3, y: 0.92, z: 3.1, shortLabel: 'DENSITY/RI', stationCode: 'PH-RHE-02' },
    { instrumentId: 'generic_pour_cloud_point', roomId: 'room_rheology_thermal', x: -5.4, y: 0.92, z: 3.1, shortLabel: 'POUR/CLOUD PT', stationCode: 'PH-RHE-07' },
    { instrumentId: 'generic_polarimeter', roomId: 'room_rheology_thermal', x: -11.4, y: 0.94, z: 5.9, shortLabel: 'POLARIMETER', stationCode: 'PH-RHE-03' },
    { instrumentId: 'generic_osmometer', roomId: 'room_rheology_thermal', x: -9.8, y: 0.94, z: 5.9, shortLabel: 'OSMOMETER', stationCode: 'PH-RHE-06' },
    { instrumentId: 'generic_melting_point', roomId: 'room_rheology_thermal', x: -8.2, y: 0.94, z: 5.9, shortLabel: 'MELTING PT', stationCode: 'PH-RHE-04' },
    { instrumentId: 'generic_dsc_thermal_analyzer', roomId: 'room_rheology_thermal', x: -6.6, y: 0.94, z: 5.9, shortLabel: 'DSC THERMAL', stationCode: 'PH-RHE-09' },
    { instrumentId: 'generic_rvp_vapor_pressure', roomId: 'room_rheology_thermal', x: -5.0, y: 0.94, z: 5.9, shortLabel: 'RVP D5191', stationCode: 'PH-RHE-08' },

    // Room 5: Particle Size, Nanoparticles DLS & Powder Flowability (PH-ROOM-05) - center x = 0.5, z = 4.5, width = 8.0, depth = 6.2
    { instrumentId: 'generic_particle_size', roomId: 'room_particle_characterization', x: -1.3, y: 0.92, z: 3.2, shortLabel: 'LASER PSD', stationCode: 'PH-PSD-01' },
    { instrumentId: 'generic_tapped_density_sieve', roomId: 'room_particle_characterization', x: 2.2, y: 0.92, z: 3.2, shortLabel: 'TAPPED/SIEVE', stationCode: 'PH-PSD-02' },
    { instrumentId: 'generic_powder_flow_tester', roomId: 'room_particle_characterization', x: -2.2, y: 0.92, z: 6.0, shortLabel: 'POWDER FLOW', stationCode: 'PH-PSD-03' },
    { instrumentId: 'generic_helium_pycnometer', roomId: 'room_particle_characterization', x: -0.4, y: 0.92, z: 6.0, shortLabel: 'HE PYCNOMETER', stationCode: 'PH-PSD-04' },
    { instrumentId: 'generic_subvisible_particle_counter', roomId: 'room_particle_characterization', x: 1.4, y: 0.92, z: 6.0, shortLabel: 'HIAC PARTICLE', stationCode: 'PH-PSD-05' },
    { instrumentId: 'generic_dls_zeta_analyzer', roomId: 'room_particle_characterization', x: 3.2, y: 0.92, z: 6.0, shortLabel: 'DLS / ZETA', stationCode: 'PH-PSD-06' },

    // Room 6: Packaging Integrity, Leak & MAP Headspace Gas Testing (PH-ROOM-06) - center x = 8.8, z = 4.5, width = 7.5, depth = 6.2
    { instrumentId: 'generic_vacuum_leak_tester', roomId: 'room_packaging_leak', x: 7.4, y: 0.92, z: 3.2, shortLabel: 'VACUUM LEAK', stationCode: 'PH-PKG-01' },
    { instrumentId: 'generic_headspace_gas_analyzer', roomId: 'room_packaging_leak', x: 7.4, y: 0.92, z: 5.6, shortLabel: 'MAP O2/CO2 GAS', stationCode: 'PH-PKG-03' },
    { instrumentId: 'generic_torque_seal_tester', roomId: 'room_packaging_leak', x: 10.6, y: 0.92, z: 3.2, shortLabel: 'TORQUE / SEAL', stationCode: 'PH-PKG-02' },
  ],
  medical_lab: [
    // Room 1: Triage, LIS & Pre-Analytical Prep (MD-ROOM-01) - center x = -9.6, z = -4.8, width = 5.8, depth = 6.0
    { instrumentId: 'generic_pharma_refrigerator', roomId: 'room_medical_triage_lis', x: -11.4, y: 0.04, z: -6.4, shortLabel: '2–8°C FRIDGE', stationCode: 'MD-LIS-01' },
    { instrumentId: 'generic_ir_thermometer', roomId: 'room_medical_triage_lis', x: -9.8, y: 0.92, z: -3.7, shortLabel: 'COLD-CHAIN IR', stationCode: 'MD-LIS-02' },
    { instrumentId: 'generic_centrifuge', roomId: 'room_medical_triage_lis', x: -7.9, y: 0.92, z: -5.8, shortLabel: 'CENTRIFUGE', stationCode: 'MD-LIS-03' },

    // Room 2: Sterile Operating Theater (+15 Pa) (MD-ROOM-02) - center x = -3.1, z = -4.8, width = 6.4, depth = 6.0
    { instrumentId: 'generic_abg_ise_analyzer', roomId: 'room_operating_theater', x: -1.4, y: 0.92, z: -3.8, shortLabel: 'OR STAT ABG', stationCode: 'MD-OR-01' },
    { instrumentId: 'generic_ir_thermometer', roomId: 'room_operating_theater', x: -4.7, y: 0.92, z: -3.8, shortLabel: 'OR THERMAL IR', stationCode: 'MD-OR-02' },

    // Room 3: Hematology, Coagulation & Blood Bank Suite (MD-ROOM-03) - center x = 3.6, z = -4.8, width = 6.2, depth = 6.0
    { instrumentId: 'generic_cbc_hematology', roomId: 'room_hematology_coag', x: 1.85, y: 0.92, z: -4.8, shortLabel: '5-PART CBC', stationCode: 'MD-HEM-01' },
    { instrumentId: 'generic_blood_bank_analyzer', roomId: 'room_hematology_coag', x: 3.60, y: 0.92, z: -4.8, shortLabel: 'BLOOD BANK', stationCode: 'MD-HEM-03' },
    { instrumentId: 'generic_coagulation_analyzer', roomId: 'room_hematology_coag', x: 5.35, y: 0.92, z: -4.8, shortLabel: 'COAGULATION', stationCode: 'MD-HEM-02' },

    // Room 4: Hormone CLIA, Clinical Chemistry & Urinalysis Core (MD-ROOM-04) - center x = 10.3, z = -4.8, width = 6.4, depth = 6.0
    { instrumentId: 'generic_clinical_chemistry', roomId: 'room_chemistry_immuno', x: 8.7, y: 0.92, z: -4.8, shortLabel: 'CHEM ANALYZER', stationCode: 'MD-CHM-01' },
    { instrumentId: 'generic_clia_elisa_analyzer', roomId: 'room_chemistry_immuno', x: 11.9, y: 0.92, z: -4.8, shortLabel: 'CLIA / HORMONE', stationCode: 'MD-CHM-02' },
    { instrumentId: 'generic_urinalysis_analyzer', roomId: 'room_chemistry_immuno', x: 10.45, y: 0.92, z: -6.9, shortLabel: 'URINALYSIS', stationCode: 'MD-CHM-03' },

    // Room 5: Intensive Care Unit (ICU) & STAT ABG (MD-ROOM-05) - center x = -7.5, z = 4.8, width = 8.6, depth = 6.4
    { instrumentId: 'generic_abg_ise_analyzer', roomId: 'room_blood_gas_poc', x: -5.4, y: 0.92, z: 4.6, shortLabel: 'ICU ABG / ISE', stationCode: 'MD-ICU-01' },

    // Room 6: Genetics & Molecular Biology Labs (+15 Pa West -> -15 Pa East) (MD-ROOM-06) - center x = 5.5, z = 4.8, width = 12.6, depth = 6.8
    { instrumentId: 'generic_dna_rna_extractor', roomId: 'room_molecular_pcr', x: 0.85, y: 0.92, z: 3.65, shortLabel: 'DNA/RNA EXT', stationCode: 'MD-GEN-01' },
    { instrumentId: 'generic_nanodrop_fluorometer', roomId: 'room_molecular_pcr', x: 0.90, y: 0.92, z: 6.45, shortLabel: 'NANODROP', stationCode: 'MD-GEN-05' },
    { instrumentId: 'generic_pcr_thermal_cycler', roomId: 'room_molecular_pcr', x: 3.60, y: 0.92, z: 6.45, shortLabel: 'GRADIENT PCR', stationCode: 'MD-GEN-02' },
    { instrumentId: 'generic_qpcr_cycler', roomId: 'room_molecular_pcr', x: 7.45, y: 0.92, z: 3.45, shortLabel: 'REAL-TIME qPCR', stationCode: 'MD-GEN-03' },
    { instrumentId: 'generic_ngs_sequencer', roomId: 'room_molecular_pcr', x: 10.25, y: 0.92, z: 3.45, shortLabel: 'NGS SEQ', stationCode: 'MD-GEN-06' },
    { instrumentId: 'generic_sanger_sequencer', roomId: 'room_molecular_pcr', x: 7.45, y: 0.92, z: 6.45, shortLabel: 'SANGER CE', stationCode: 'MD-GEN-07' },
    { instrumentId: 'generic_electrophoresis_system', roomId: 'room_molecular_pcr', x: 10.25, y: 0.92, z: 6.45, shortLabel: 'ELECTROPHORESIS', stationCode: 'MD-GEN-04' },
  ],
  microbiology_lab: [
    // Room 03: Media Preparation & Weighing (MB-ROOM-03) - center x = -2.2, z = -5.5
    { instrumentId: 'generic_precision_top_loading_balance', roomId: 'room_mb_media_prep', x: -3.7, y: 0.92, z: -7.1, shortLabel: 'MEDIA BALANCE', stationCode: 'MB-MED-01' },
    { instrumentId: 'generic_magnetic_stirrer', roomId: 'room_mb_media_prep', x: -2.2, y: 0.92, z: -7.1, shortLabel: 'MAG STIRRER', stationCode: 'MB-MED-02' },
    { instrumentId: 'generic_ph_meter', roomId: 'room_mb_media_prep', x: -0.7, y: 0.92, z: -7.1, shortLabel: 'MEDIA pH METER', stationCode: 'MB-MED-03' },
    { instrumentId: 'generic_thermostatic_water_bath', roomId: 'room_mb_media_prep', x: -3.1, y: 0.92, z: -4.2, shortLabel: 'AGAR BATH 48°C', stationCode: 'MB-MED-04' },
    { instrumentId: 'generic_orbital_shaker', roomId: 'room_mb_media_prep', x: -1.3, y: 0.92, z: -4.2, shortLabel: 'ORBITAL SHAKER', stationCode: 'MB-MED-05' },

    // Room 04: Sterilization & Depyrogenation (MB-ROOM-04) - center x = 3.5, z = -5.5
    { instrumentId: 'generic_steam_autoclave', roomId: 'room_mb_sterilization', x: 2.1, y: 0.92, z: -7.1, shortLabel: 'CLEAN AUTOCLAVE', stationCode: 'MB-STR-01' },
    { instrumentId: 'generic_steam_autoclave', roomId: 'room_mb_sterilization', x: 4.8, y: 0.92, z: -7.1, shortLabel: 'WASTE AUTOCLAVE', stationCode: 'MB-STR-03' },
    { instrumentId: 'generic_dry_heat_oven', roomId: 'room_mb_sterilization', x: 2.3, y: 0.92, z: -4.2, shortLabel: 'DRY HEAT 250°C', stationCode: 'MB-STR-02' },
    { instrumentId: 'generic_bi_auto_reader', roomId: 'room_mb_sterilization', x: 4.7, y: 0.92, z: -4.2, shortLabel: 'BI AUTO-READER', stationCode: 'MB-STR-04' },

    // Room 05: Incubation & Colony Counting (MB-ROOM-05) - center x = 9.2, z = -5.5
    { instrumentId: 'generic_microbial_incubator', roomId: 'room_mb_incubation', x: 7.7, y: 0.92, z: -7.1, shortLabel: 'INCUBATOR 30-35°C', stationCode: 'MB-INC-01' },
    { instrumentId: 'generic_anaerobic_chamber', roomId: 'room_mb_incubation', x: 9.2, y: 0.92, z: -7.1, shortLabel: 'ANAEROBIC SYSTEM', stationCode: 'MB-INC-03' },
    { instrumentId: 'generic_colony_counter', roomId: 'room_mb_incubation', x: 7.7, y: 0.92, z: -4.2, shortLabel: 'COLONY COUNTER', stationCode: 'MB-INC-02' },
    { instrumentId: 'generic_antibiotic_zone_reader', roomId: 'room_mb_incubation', x: 9.2, y: 0.92, z: -4.2, shortLabel: 'ZONE READER USP<81>', stationCode: 'MB-INC-04' },
    { instrumentId: 'generic_biological_microscope', roomId: 'room_mb_incubation', x: 10.7, y: 0.92, z: -4.2, shortLabel: 'MICROSCOPE 1000×', stationCode: 'MB-INC-05' },

    // Room 06: Washing & Decontamination (-5 Pa) (MB-ROOM-06) - center x = 14.2, z = -5.5
    { instrumentId: 'generic_glassware_washer', roomId: 'room_mb_washing', x: 13.4, y: 0.92, z: -7.1, shortLabel: 'LAB WASHER', stationCode: 'MB-WSH-01' },
    { instrumentId: 'generic_atp_bioluminometer', roomId: 'room_mb_washing', x: 15.0, y: 0.92, z: -7.1, shortLabel: 'ATP BIOLUMINOMETER', stationCode: 'MB-WSH-02' },

    // Room 07: Media Pouring & Grade A Filling (+15 Pa) (MB-ROOM-07) - center x = -12.2, z = 5.8
    { instrumentId: 'generic_laminar_flow_cabinet', roomId: 'room_mb_media_pouring', x: -12.2, y: 0.92, z: 5.8, shortLabel: 'GRADE A LAF', stationCode: 'MB-POR-01' },
    { instrumentId: 'generic_media_preparator_pourer', roomId: 'room_mb_media_pouring', x: -11.3, y: 0.92, z: 7.8, shortLabel: 'MEDIA POURER', stationCode: 'MB-POR-02' },
    { instrumentId: 'generic_airborne_particle_counter', roomId: 'room_mb_media_pouring', x: -13.1, y: 0.92, z: 7.8, shortLabel: 'AIR PARTICLE', stationCode: 'MB-POR-03' },

    // Room 08: Water & LAL Endotoxin Testing (+15 Pa) (MB-ROOM-08) - center x = -6.8, z = 5.8
    { instrumentId: 'generic_membrane_filtration_manifold', roomId: 'room_mb_water_testing', x: -8.0, y: 0.92, z: 4.5, shortLabel: 'MEMBRANE MANIFOLD', stationCode: 'MB-WAT-01' },
    { instrumentId: 'generic_lal_endotoxin_reader', roomId: 'room_mb_water_testing', x: -5.6, y: 0.92, z: 4.5, shortLabel: 'LAL ENDOTOXIN', stationCode: 'MB-WAT-02' },
    { instrumentId: 'generic_ultrapure_water', roomId: 'room_mb_water_testing', x: -6.8, y: 0.92, z: 7.2, shortLabel: 'LRW WATER TYPE I', stationCode: 'MB-WAT-03' },

    // Room 09: Non-Sterile Microbial Limits MLT (+15 Pa) (MB-ROOM-09) - center x = -1.1, z = 5.8
    { instrumentId: 'generic_laminar_flow_cabinet', roomId: 'room_mb_mlt_testing', x: -2.2, y: 0.92, z: 5.8, shortLabel: 'BIOSAFETY LAF', stationCode: 'MB-MLT-01' },
    { instrumentId: 'generic_membrane_filtration_manifold', roomId: 'room_mb_mlt_testing', x: 0.1, y: 0.92, z: 5.8, shortLabel: 'MLT FILTRATION', stationCode: 'MB-MLT-02' },
    { instrumentId: 'generic_microbial_air_sampler', roomId: 'room_mb_mlt_testing', x: -2.7, y: 0.92, z: 7.8, shortLabel: 'AIR SAMPLER', stationCode: 'MB-MLT-04' },
    { instrumentId: 'generic_stomacher_homogenizer', roomId: 'room_mb_mlt_testing', x: -1.1, y: 0.92, z: 7.8, shortLabel: 'STOMACHER', stationCode: 'MB-MLT-03' },
    { instrumentId: 'generic_microbial_id_system', roomId: 'room_mb_mlt_testing', x: 0.5, y: 0.92, z: 7.8, shortLabel: 'MICROBIAL ID', stationCode: 'MB-MLT-05' },

    // Room 12: White Zone Sterility Suite (+45 Pa) (MB-ROOM-12) - center x = 14.0, z = 5.8
    { instrumentId: 'generic_steritest_pump', roomId: 'room_mb_white_zone', x: 12.8, y: 0.92, z: 5.8, shortLabel: 'STERITEST PUMP', stationCode: 'MB-STR-A1' },
    { instrumentId: 'generic_laminar_flow_cabinet', roomId: 'room_mb_white_zone', x: 15.2, y: 0.92, z: 5.8, shortLabel: 'GRADE A ISOLATOR', stationCode: 'MB-STR-A2' },
    { instrumentId: 'generic_airborne_particle_counter', roomId: 'room_mb_white_zone', x: 12.4, y: 0.92, z: 7.9, shortLabel: 'AIR PARTICLE', stationCode: 'MB-STR-A3' },
    { instrumentId: 'generic_filter_integrity_tester', roomId: 'room_mb_white_zone', x: 14.0, y: 0.92, z: 7.9, shortLabel: 'FILTER INTEGRITY', stationCode: 'MB-STR-A5' },
    { instrumentId: 'generic_microbial_air_sampler', roomId: 'room_mb_white_zone', x: 15.6, y: 0.92, z: 7.9, shortLabel: 'AIR SAMPLER', stationCode: 'MB-STR-A4' },
    { instrumentId: 'generic_vhp_biodecontamination_unit', roomId: 'room_mb_white_zone', x: 15.85, y: 0.04, z: 3.65, shortLabel: 'VHP ISOLATOR', stationCode: 'MB-STR-A6' },
  ],
};

// Shared IndustryFilterId & INDUSTRY_OPTIONS imported from ../utils/industryRoomAdaptation

// Scientific applicability matrix mapping each 3D instrument to real-world QC/QA sectors
const INSTRUMENT_INDUSTRIES: Record<string, Exclude<IndustryFilterId, 'all'>[]> = {
  // Room 1: Instrumental Analysis
  generic_hplc: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_uhplc: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_gc: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_ic: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_raman: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_icp: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_ftir: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_uv_vis: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_aas: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  // Room 2: Sample Preparation
  generic_fume_hood: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_rotary_evaporator: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_centrifuge: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_ultrasonic_bath: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_spe_manifold: ['pharma', 'clinical', 'food', 'environmental'],
  generic_vortex_mixer: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  // Room 3: Reagent Preparation
  generic_magnetic_stirrer: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_solvent_filtration: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_bottle_top_dispenser: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_ultrapure_water: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_glassware_washer: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  // Room 4: Titration
  generic_karl_fischer_titrator: ['pharma', 'food', 'petrochemical'],
  generic_kf_oven: ['pharma', 'food', 'petrochemical'],
  generic_potentiometric_titrator: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_photometric_titrator: ['pharma', 'food', 'environmental'],
  generic_conductometric_titrator: ['pharma', 'petrochemical', 'environmental'],
  generic_digital_burette: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_density_refractometer: ['pharma', 'food', 'petrochemical'],
  // Room 5: Analytical Balances
  generic_analytical_balance: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_micro_balance: ['pharma', 'environmental'],
  generic_precision_top_loading_balance: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_moisture_analyzer_balance: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_gravimetric_diluter: ['pharma', 'food'],
  generic_calibration_weights: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  // Room 6: pH & Conductivity
  generic_ph_meter: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_conductivity_meter: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_ise_meter: ['pharma', 'clinical', 'food', 'environmental'],
  generic_toc_analyzer: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_dissolved_oxygen_meter: ['pharma', 'food', 'environmental'],
  generic_thermostatic_water_bath: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  // Room 7: Stability Testing
  generic_ich_climatic_chamber: ['pharma', 'food', 'environmental'],
  generic_photostability_chamber: ['pharma'],
  generic_thermal_cycling_chamber: ['pharma', 'clinical', 'food'],
  // Room 01 & Room 02: Sample Receiving & Reference Standards
  generic_pharma_refrigerator: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_ir_thermometer: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  generic_vacuum_desiccator: ['pharma', 'food', 'petrochemical', 'environmental'],
  // Room 03 Balances Auxiliary
  generic_antistatic_ionizer: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_thermo_hygrometer: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  // Room 06 Gas Supply
  generic_gas_generator: ['pharma', 'clinical', 'food', 'petrochemical', 'environmental'],
  // Room 8: Elemental, Nitrogen & Ashing
  generic_dumas_analyzer: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_kjeldahl_system: ['pharma', 'food', 'environmental'],
  generic_muffle_furnace: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_microwave_digester: ['pharma', 'food', 'petrochemical', 'environmental'],
  // Physical & Galenic QC Lab
  generic_dissolution: ['pharma'],
  generic_hardness: ['pharma'],
  generic_friability: ['pharma'],
  generic_disintegration: ['pharma'],
  generic_weight_variation_balance: ['pharma', 'food'],
  generic_media_degasser: ['pharma'],
  generic_viscometer: ['pharma', 'food', 'petrochemical'],
  generic_polarimeter: ['pharma', 'food'],
  generic_melting_point: ['pharma', 'petrochemical'],
  generic_particle_size: ['pharma', 'food', 'petrochemical', 'environmental'],
  generic_tapped_density_sieve: ['pharma', 'food', 'petrochemical'],
  generic_vacuum_leak_tester: ['pharma', 'food'],
  // Medical & Clinical Diagnostic Lab
  generic_cbc_hematology: ['clinical'],
  generic_coagulation_analyzer: ['clinical'],
  generic_clinical_chemistry: ['clinical'],
  generic_clia_elisa_analyzer: ['clinical', 'pharma'],
  generic_abg_ise_analyzer: ['clinical'],
  generic_dna_rna_extractor: ['clinical', 'pharma', 'food', 'environmental'],
  generic_pcr_thermal_cycler: ['clinical', 'pharma', 'food', 'environmental'],
  generic_qpcr_cycler: ['clinical', 'pharma', 'food', 'environmental'],
  generic_electrophoresis_system: ['clinical', 'pharma', 'food', 'environmental'],
  generic_ngs_sequencer: ['clinical', 'pharma', 'food', 'environmental'],
  generic_nanodrop_fluorometer: ['clinical', 'pharma', 'food', 'environmental'],
  generic_sanger_sequencer: ['clinical', 'pharma'],
  generic_urinalysis_analyzer: ['clinical'],
  generic_blood_bank_analyzer: ['clinical'],
  // Multi-Industry & Extended Compendial QC Fleet
  generic_water_activity_meter: ['pharma', 'food'],
  generic_capillary_viscometer: ['pharma', 'petrochemical', 'food'],
  generic_osmometer: ['pharma', 'clinical', 'food'],
  generic_powder_flow_tester: ['pharma', 'food', 'petrochemical'],
  generic_helium_pycnometer: ['pharma', 'petrochemical', 'food'],
  generic_subvisible_particle_counter: ['pharma', 'petrochemical', 'environmental'],
  generic_torque_seal_tester: ['pharma', 'food', 'petrochemical'],
  generic_soxhlet_fat_extractor: ['food', 'environmental', 'petrochemical', 'pharma'],
  generic_turbidity_meter: ['environmental', 'food', 'pharma'],
  generic_xrf_analyzer: ['petrochemical', 'environmental', 'food', 'pharma'],
  generic_bomb_calorimeter: ['petrochemical', 'food', 'environmental'],
  generic_flash_point_tester: ['petrochemical', 'pharma', 'food'],
  // Petrochemical & Petroleum Refining Sector Dedicated Fleet
  generic_gc_ms: ['petrochemical', 'environmental', 'pharma', 'food'],
  generic_astm_distillation: ['petrochemical'],
  generic_pour_cloud_point: ['petrochemical'],
  generic_rvp_vapor_pressure: ['petrochemical'],
  generic_octane_cetane_analyzer: ['petrochemical'],
  // Environmental & Water Sector Dedicated Fleet
  generic_cod_reactor_photometer: ['environmental', 'food', 'petrochemical'],
  generic_bod_respirometer: ['environmental', 'food'],
  generic_jar_tester: ['environmental', 'petrochemical'],
  generic_lc_ms_ms: ['environmental', 'pharma', 'food', 'clinical'],
  generic_mercury_analyzer: ['environmental', 'food', 'petrochemical', 'pharma'],
  // Food & Beverage Sector Dedicated Fleet
  generic_texture_analyzer: ['food', 'pharma'],
  generic_rancimat_stability: ['food', 'pharma'],
  generic_fiber_analyzer: ['food'],
  generic_nir_food_analyzer: ['food', 'pharma'],
  generic_headspace_gas_analyzer: ['food', 'pharma'],
  // Microbiology QC Lab
  generic_orbital_shaker: ['pharma', 'food', 'environmental', 'clinical'],
  generic_steam_autoclave: ['pharma', 'clinical', 'food', 'environmental'],
  generic_dry_heat_oven: ['pharma', 'clinical'],
  generic_microbial_incubator: ['pharma', 'clinical', 'food', 'environmental'],
  generic_colony_counter: ['pharma', 'clinical', 'food', 'environmental'],
  generic_laminar_flow_cabinet: ['pharma', 'clinical', 'food'],
  generic_membrane_filtration_manifold: ['pharma', 'food', 'environmental'],
  generic_lal_endotoxin_reader: ['pharma', 'clinical'],
  generic_steritest_pump: ['pharma'],
  generic_airborne_particle_counter: ['pharma', 'clinical'],
  generic_microbial_air_sampler: ['pharma', 'food', 'clinical'],
  generic_bi_auto_reader: ['pharma', 'clinical', 'food'],
  generic_media_preparator_pourer: ['pharma', 'food', 'environmental'],
  generic_stomacher_homogenizer: ['pharma', 'food', 'environmental'],
  generic_biological_microscope: ['pharma', 'clinical', 'food', 'environmental'],
  generic_microbial_id_system: ['pharma', 'clinical', 'food'],
  generic_anaerobic_chamber: ['pharma', 'clinical', 'food', 'environmental'],
  generic_antibiotic_zone_reader: ['pharma', 'clinical'],
  generic_atp_bioluminometer: ['pharma', 'food', 'clinical', 'environmental'],
  // Pharmaceutical, Advanced Physical QC & Microbiology Annex 1 Fleet
  generic_franz_diffusion_tester: ['pharma', 'clinical'],
  generic_dsc_thermal_analyzer: ['pharma', 'petrochemical', 'food', 'environmental'],
  generic_dls_zeta_analyzer: ['pharma', 'clinical', 'food', 'petrochemical'],
  generic_filter_integrity_tester: ['pharma', 'clinical', 'food'],
  generic_vhp_biodecontamination_unit: ['pharma', 'clinical'],
};

// Reusable module-scope vectors for zero-allocation airflow particle streaming
const _airflowPosVec = new THREE.Vector3();

function createEpoxyFloorTexture(
  isDark: boolean,
  zone?: 'non_sterile' | 'clean' | 'black' | 'grey' | 'white'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    let baseColor = isDark ? '#152238' : '#f8fafc';
    let seamColor = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(148, 163, 184, 0.28)';
    if (zone === 'black') {
      baseColor = isDark ? '#0f172a' : '#cbd5e1';
      seamColor = 'rgba(100, 116, 139, 0.35)';
    } else if (zone === 'grey') {
      baseColor = isDark ? '#1e253e' : '#e0e7ff';
      seamColor = 'rgba(99, 102, 241, 0.25)';
    } else if (zone === 'white') {
      baseColor = isDark ? '#102a2e' : '#ecfdf5';
      seamColor = 'rgba(16, 185, 129, 0.25)';
    } else if (zone === 'clean') {
      baseColor = isDark ? '#13273d' : '#f0fdfa';
      seamColor = 'rgba(20, 184, 166, 0.22)';
    }
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle terrazzo/epoxy cleanroom micro-specks
    for (let i = 0; i < 90; i++) {
      const sx = (i * 73) % 256;
      const sy = (i * 137) % 256;
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.035)' : 'rgba(15,23,42,0.035)';
      ctx.fillRect(sx, sy, 2, 2);
    }

    // Precision cleanroom epoxy tile grid seams (2x2 tiles per repeat)
    ctx.strokeStyle = seamColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 254, 254);
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 256);
    ctx.moveTo(0, 128);
    ctx.lineTo(256, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface AirflowArrowItem {
  mesh: THREE.Mesh;
  start: THREE.Vector3;
  end: THREE.Vector3;
  offset: number;
  speed: number;
}

const isInstrumentInIndustry = (instrumentId: string, industryId: IndustryFilterId): boolean => {
  if (industryId === 'all') return true;
  const sectors = INSTRUMENT_INDUSTRIES[instrumentId];
  return sectors ? sectors.includes(industryId) : false;
};

type EquipLabelVisualState = 'default' | 'hovered' | 'active';

const EQUIP_LABEL_SPRITE_H_ONE_LINE = 0.38;
const EQUIP_LABEL_SPRITE_H_TWO_LINE = 0.50;

// Concise 1-2 word Arabic labels strictly for 3D scene sprites (full names appear in details card on tap)
const EQUIP_SHORT_AR_LABELS: Readonly<Record<string, string>> = {
  // Chemical Lab (67 spots / 67 instruments)
  generic_pharma_refrigerator: 'ثلاجة 2–8°C',
  generic_ir_thermometer: 'حرارة IR',
  generic_vacuum_desiccator: 'مجفف فراغي',
  generic_analytical_balance: 'ميزان تحليلي',
  generic_micro_balance: 'ميزان ميكرو',
  generic_antistatic_ionizer: 'مؤين شحنات',
  generic_thermo_hygrometer: 'حرارة/رطوبة',
  generic_precision_top_loading_balance: 'ميزان علوي',
  generic_moisture_analyzer_balance: 'محلل رطوبة',
  generic_gravimetric_diluter: 'مخفف وزني',
  generic_calibration_weights: 'أوزان معايرة',
  generic_fume_hood: 'هود غازات',
  generic_rotary_evaporator: 'مبخر دوّار',
  generic_solvent_filtration: 'ترشيح مذيبات',
  generic_centrifuge: 'طرد مركزي',
  generic_ultrasonic_bath: 'حمام أمواج',
  generic_spe_manifold: 'استخلاص SPE',
  generic_vortex_mixer: 'خلاط فورتكس',
  generic_magnetic_stirrer: 'محرك مغناطيسي',
  generic_bottle_top_dispenser: 'موزع محاليل',
  generic_soxhlet_fat_extractor: 'سوكسلت',
  generic_ultrapure_water: 'مياه Milli-Q',
  generic_karl_fischer_titrator: 'كارل فيشر',
  generic_kf_oven: 'فرن KF',
  generic_potentiometric_titrator: 'معاير جهدي',
  generic_photometric_titrator: 'معاير ضوئي',
  generic_conductometric_titrator: 'معاير توصيل',
  generic_digital_burette: 'السحاحة',
  generic_ph_meter: 'pH',
  generic_conductivity_meter: 'الموصلية',
  generic_ise_meter: 'ISE',
  generic_toc_analyzer: 'TOC',
  generic_dissolved_oxygen_meter: 'LDO',
  generic_thermostatic_water_bath: 'حمام مائي',
  generic_density_refractometer: 'الانكسار',
  generic_turbidity_meter: 'العكارة',
  generic_cod_reactor_photometer: 'COD',
  generic_hplc: 'HPLC',
  generic_lc_ms_ms: 'LC-MS/MS',
  generic_uhplc: 'UHPLC',
  generic_gc: 'GC',
  generic_ic: 'IC',
  generic_gas_generator: 'مولد غازات',
  generic_gc_ms: 'GC-MS',
  generic_uv_vis: 'UV-Vis',
  generic_ftir: 'FTIR',
  generic_raman: 'رامان',
  generic_aas: 'AAS',
  generic_mercury_analyzer: 'محلل زئبق',
  generic_icp: 'ICP-MS',
  generic_xrf_analyzer: 'ED-XRF',
  generic_nir_food_analyzer: 'FT-NIR',
  generic_octane_cetane_analyzer: 'أوكتان/سيتان',
  generic_dumas_analyzer: 'دوماس N₂',
  generic_kjeldahl_system: 'كلدال',
  generic_microwave_digester: 'هضم ميكروويف',
  generic_fiber_analyzer: 'محلل ألياف',
  generic_muffle_furnace: 'فرن ترميد',
  generic_bomb_calorimeter: 'مسعر حراري',
  generic_astm_distillation: 'تقطير D86',
  generic_flash_point_tester: 'نقطة وميض',
  generic_ich_climatic_chamber: 'حجرة ثبات',
  generic_rancimat_stability: 'رانسمات',
  generic_photostability_chamber: 'ثبات ضوئي',
  generic_thermal_cycling_chamber: 'دورات حرارية',
  generic_bod_respirometer: 'نظام BOD5',
  generic_glassware_washer: 'غسالة زجاجيات',
  // Physical Lab
  generic_hardness: 'الصلابة',
  generic_texture_analyzer: 'القوام TPA',
  generic_friability: 'الهشاشة',
  generic_disintegration: 'التفتت',
  generic_water_activity_meter: 'نشاط الماء',
  generic_weight_variation_balance: 'تباين الوزن',
  generic_dissolution: 'الذوبان',
  generic_franz_diffusion_tester: 'فرانز IVRT',
  generic_media_degasser: 'نزع الغاز',
  generic_jar_tester: 'اختبار التلبيد',
  generic_viscometer: 'اللزوجة',
  generic_capillary_viscometer: 'لزوجة شعرية',
  generic_pour_cloud_point: 'نقطة انسكاب',
  generic_polarimeter: 'الاستقطاب',
  generic_osmometer: 'الأسموزية',
  generic_melting_point: 'نقطة الانصهار',
  generic_dsc_thermal_analyzer: 'DSC حراري',
  generic_rvp_vapor_pressure: 'ضغط بخار',
  generic_particle_size: 'حجم الجسيمات',
  generic_tapped_density_sieve: 'كثافة مدكوكة',
  generic_powder_flow_tester: 'انسياب المساحيق',
  generic_helium_pycnometer: 'بيكنومتر He',
  generic_subvisible_particle_counter: 'عداد HIAC',
  generic_dls_zeta_analyzer: 'DLS / زيتا',
  generic_vacuum_leak_tester: 'اختبار تسرب',
  generic_headspace_gas_analyzer: 'غاز العبوة',
  generic_torque_seal_tester: 'عزم الإغلاق',
  // Medical & Genetics Lab
  generic_abg_ise_analyzer: 'غازات الدم',
  generic_cbc_hematology: 'عد دم CBC',
  generic_blood_bank_analyzer: 'بنك الدم',
  generic_coagulation_analyzer: 'التخثر',
  generic_clinical_chemistry: 'كيمياء سريرية',
  generic_clia_elisa_analyzer: 'هرمونات CLIA',
  generic_urinalysis_analyzer: 'تحليل بول',
  generic_dna_rna_extractor: 'استخلاص DNA',
  generic_nanodrop_fluorometer: 'نانودروب',
  generic_pcr_thermal_cycler: 'PCR حراري',
  generic_qpcr_cycler: 'qPCR فوري',
  generic_ngs_sequencer: 'تسلسل NGS',
  generic_sanger_sequencer: 'سانغر CE',
  generic_electrophoresis_system: 'ترحيل كهربائي',
  // Microbiology Lab
  generic_orbital_shaker: 'رجّاج مداري',
  generic_steam_autoclave: 'أوتوكلاف',
  generic_dry_heat_oven: 'فرن تعقيم',
  generic_bi_auto_reader: 'قارئ BI',
  generic_microbial_incubator: 'حاضنة 35°C',
  generic_anaerobic_chamber: 'نظام لاهوائي',
  generic_colony_counter: 'عداد مستعمرات',
  generic_antibiotic_zone_reader: 'قارئ الهالة',
  generic_biological_microscope: 'مجهر ضوئي',
  generic_atp_bioluminometer: 'كاشف ATP',
  generic_laminar_flow_cabinet: 'كابينة LAF',
  generic_media_preparator_pourer: 'موزع آغار',
  generic_airborne_particle_counter: 'جسيمات هواء',
  generic_membrane_filtration_manifold: 'ترشيح غشائي',
  generic_lal_endotoxin_reader: 'سموم LAL',
  generic_microbial_air_sampler: 'أخذ هواء',
  generic_stomacher_homogenizer: 'ستوماكر',
  generic_microbial_id_system: 'تعريف ميكروبي',
  generic_steritest_pump: 'مضخة عقامة',
  generic_filter_integrity_tester: 'سلامة الفلتر',
  generic_vhp_biodecontamination_unit: 'عازل VHP',
};

function getEquipmentLabelText(
  spot: EquipmentLocation,
  instrument: Instrument | undefined,
  isArabic: boolean
): string {
  if (isArabic) {
    const shortAr = EQUIP_SHORT_AR_LABELS[spot.instrumentId];
    if (shortAr) return shortAr;
    const regAr = getInstrument3DRegistryEntry(spot.instrumentId)?.labelAr?.replace(/\s*\([^)]*\)\s*/g, '').trim();
    if (regAr) {
      const words = regAr.split(/\s+/).filter(Boolean);
      return words.slice(0, 2).join(' ');
    }
    const instAr = instrument?.nameAr?.replace(/\s*\([^)]*\)\s*/g, '').trim();
    if (instAr) {
      const words = instAr.split(/\s+/).filter(Boolean);
      return words.slice(0, 2).join(' ');
    }
  }
  return spot.shortLabel;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function splitIntoTwoBalancedLines(text: string): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [text.trim()];
  if (words.length === 2 && text.length <= 13) return [text.trim()];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
}

interface LabelTextureResult {
  texture: THREE.CanvasTexture;
  aspect: number;
  worldHeight: number;
}

function createEquipmentLabelCanvasTexture(
  text: string,
  isArabic: boolean,
  isDark: boolean,
  state: EquipLabelVisualState,
  maxAnisotropy: number
): LabelTextureResult {
  const fontStack = `"Cairo", "Tajawal", "Noto Sans Arabic", "IBM Plex Sans Arabic", Arial, sans-serif`;
  const lines = splitIntoTwoBalancedLines(text);
  const isTwoLine = lines.length === 2;

  const canvasHeight = isTwoLine ? 176 : 128;
  const fontSize = isTwoLine ? 58 : 66;
  const padX = 36;
  const borderWidth = state === 'default' ? 5 : 6;
  const borderInset = 6;

  // Measure actual rendered text width FIRST so canvas aspect matches text 100% (ZERO maxWidth compression!)
  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');
  let maxLineW = 140;
  if (mCtx) {
    mCtx.font = `700 ${fontSize}px ${fontStack}`;
    mCtx.direction = isArabic ? 'rtl' : 'ltr';
    for (const line of lines) {
      const w = mCtx.measureText(line).width;
      if (w > maxLineW) maxLineW = w;
    }
  }

  const canvasWidth = Math.max(isTwoLine ? 220 : 176, Math.ceil(maxLineW + padX * 2 + borderInset * 2));
  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Solid crisp high-contrast pill surface
    let bgFill = isDark ? '#0f172a' : '#ffffff';
    let borderStroke = isDark ? '#22d3ee' : '#0891b2';
    let textColor = isDark ? '#f8fafc' : '#0f172a';

    if (state === 'active') {
      bgFill = '#fbbf24';
      borderStroke = '#92400e';
      textColor = '#0f172a';
    } else if (state === 'hovered') {
      bgFill = '#0284c7';
      borderStroke = '#e0f2fe';
      textColor = '#ffffff';
    }

    drawRoundedRectPath(
      ctx,
      borderInset,
      borderInset,
      canvasWidth - borderInset * 2,
      canvasHeight - borderInset * 2,
      isTwoLine ? 34 : 30
    );
    ctx.fillStyle = bgFill;
    ctx.fill();
    ctx.lineWidth = borderWidth;
    ctx.strokeStyle = borderStroke;
    ctx.stroke();

    ctx.direction = isArabic ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${fontSize}px ${fontStack}`;
    ctx.fillStyle = textColor;

    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2 + (isArabic ? 2 : 0);

    // Strictly NO maxWidth parameter so Arabic glyph shaping stays 100% crisp and natural
    if (lines.length === 1) {
      ctx.fillText(lines[0], centerX, centerY);
    } else {
      const lineGap = 72;
      ctx.fillText(lines[0], centerX, centerY - lineGap / 2);
      ctx.fillText(lines[1], centerX, centerY + lineGap / 2);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = Math.min(4, Math.max(1, maxAnisotropy));
  texture.needsUpdate = true;

  return {
    texture,
    aspect: canvasWidth / canvasHeight,
    worldHeight: isTwoLine ? EQUIP_LABEL_SPRITE_H_TWO_LINE : EQUIP_LABEL_SPRITE_H_ONE_LINE,
  };
}

interface Equipment3DEntry {
  spot: EquipmentLocation;
  instrument?: Instrument;
  equipGroup: THREE.Group;
  padMesh: THREE.Mesh;
  outline: THREE.LineSegments;
  beaconRing: THREE.Mesh;
  markerDisc: THREE.Mesh;
  modelGroup: THREE.Group;
  anchorPos: THREE.Vector3;
  labelGroup: THREE.Group;
  labelSprite: THREE.Sprite;
  labelStem: THREE.Line;
  labelDot: THREE.Mesh;
  labelVisualKey: string;
}

type AirlockDoorSlot = 'outer' | 'mid' | 'inner';

interface AirlockDoor3DEntry {
  slot: AirlockDoorSlot;
  pivot: THREE.Group;
  closedRotY: number;
  openRotY: number;
  greenLedMat: THREE.MeshStandardMaterial;
  redLedMat: THREE.MeshStandardMaterial;
}

export const Laboratory3DViewer: React.FC<Props> = React.memo(({
  laboratory,
  allInstruments,
  currentInstrumentId,
  onSelectRoom,
  onOpenSpecs,
  onSelectInstrument,
  onEnterInstrumentPage,
  isArabic,
  isDarkMode,
  selectedTechniqueId = null,
  externalRoomRequest = null,
  initialRoomId = null,
  selectedIndustry: controlledIndustry,
  onChangeIndustry,
}) => {
  const { isMobile } = useResponsiveViewport();
  const mountRef = useRef<HTMLDivElement>(null);
  const industryMenuRef = useRef<HTMLDivElement>(null);
  const initialRoomIdRef = useRef<string | null>(initialRoomId);
  initialRoomIdRef.current = initialRoomId;
  const resolvedInitialRoom = initialRoomId
    ? laboratory.rooms.find((r) => r.id === initialRoomId) || null
    : null;

  const [hoveredRoom, setHoveredRoom] = useState<LaboratoryRoom | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<LaboratoryRoom | null>(resolvedInitialRoom);
  const [tourStage, setTourStage] = useState<'exterior' | 'rooms' | 'equipment'>(
    resolvedInitialRoom ? 'equipment' : 'exterior'
  );
  const [cameraMode, setCameraMode] = useState<'isometric' | 'top'>('isometric');
  const [showRoomLabels, setShowRoomLabels] = useState<boolean>(true);
  const [showAirflow, setShowAirflow] = useState<boolean>(true);
  const [activeAirlockDoor, setActiveAirlockDoor] = useState<AirlockDoorSlot | null>(null);
  const [airlockAlertMsg, setAirlockAlertMsg] = useState<string | null>(null);
  const [isAutoCyclingAirlock, setIsAutoCyclingAirlock] = useState<boolean>(false);
  const [showAirlockModal, setShowAirlockModal] = useState<boolean>(false);
  const [internalIndustry, setInternalIndustry] = useState<IndustryFilterId>('all');
  const selectedIndustry = controlledIndustry ?? internalIndustry;
  const setSelectedIndustry = useCallback(
    (next: IndustryFilterId) => {
      if (onChangeIndustry) {
        onChangeIndustry(next);
      } else {
        setInternalIndustry(next);
      }
    },
    [onChangeIndustry]
  );
  const [isIndustryMenuOpen, setIsIndustryMenuOpen] = useState<boolean>(false);

  // Equipment Highlight and Inspection State (defaults to null to prevent popups on launch)
  const [activeEquipmentId, setActiveEquipmentId] = useState<string | null>(null);
  const [hoveredEquipmentId, setHoveredEquipmentId] = useState<string | null>(null);

  // Synchronized refs to decouple Three.js render loop from React state re-renders
  const tourStageRef = useRef<'exterior' | 'rooms' | 'equipment'>(
    resolvedInitialRoom ? 'equipment' : 'exterior'
  );
  const hoveredRoomRef = useRef<LaboratoryRoom | null>(null);
  const selectedRoomRef = useRef<LaboratoryRoom | null>(resolvedInitialRoom);
  const activeEquipmentIdRef = useRef<string | null>(null);
  const hoveredEquipmentIdRef = useRef<string | null>(null);
  const selectedIndustryRef = useRef<IndustryFilterId>('all');
  const cameraModeRef = useRef<'isometric' | 'top'>('isometric');
  const hasUserInteractedRef = useRef<boolean>(Boolean(resolvedInitialRoom));
  const isDarkModeRef = useRef<boolean>(isDarkMode);
  const isArabicRef = useRef<boolean>(isArabic);
  const showAirflowRef = useRef<boolean>(true);
  const activeAirlockDoorRef = useRef<AirlockDoorSlot | null>(null);
  const airlockAlarmUntilRef = useRef<number>(0);
  const onSelectRoomRef = useRef(onSelectRoom);
  const onSelectInstrumentRef = useRef(onSelectInstrument);
  const refreshEquipment3DLabelsRef = useRef<((forceRedraw?: boolean) => void) | null>(null);

  // Keep callback refs fresh
  useEffect(() => {
    onSelectRoomRef.current = onSelectRoom;
    onSelectInstrumentRef.current = onSelectInstrument;
    isDarkModeRef.current = isDarkMode;
    isArabicRef.current = isArabic;
  }, [onSelectRoom, onSelectInstrument, isDarkMode, isArabic]);

  // Refs for Three.js state & DOM labels
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const exteriorGroupRef = useRef<THREE.Group | null>(null);
  const exteriorFadeMatsRef = useRef<THREE.Material[]>([]);
  const exteriorDoorsRef = useRef<{
    left: THREE.Mesh;
    right: THREE.Mesh;
    leftClosedX: number;
    rightClosedX: number;
  } | null>(null);
  const exteriorPortalMeshesRef = useRef<THREE.Mesh[]>([]);
  const isTransitioningExteriorRef = useRef<boolean>(false);
  const roomMeshesRef = useRef<{ mesh: THREE.Mesh; room: LaboratoryRoom; outline: THREE.LineSegments }[]>([]);
  const equipmentEntriesRef = useRef<Equipment3DEntry[]>([]);
  const airflowStreamsRef = useRef<AirflowArrowItem[]>([]);
  const airflowGroupRef = useRef<THREE.Group | null>(null);
  const airlockDoorsRef = useRef<AirlockDoor3DEntry[]>([]);
  const targetCameraPos = useRef<THREE.Vector3 | null>(null);
  const targetLookAt = useRef<THREE.Vector3 | null>(null);
  const labelRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const labelLineRefs = useRef<{ [key: string]: SVGLineElement | null }>({});
  const labelDotRefs = useRef<{ [key: string]: SVGCircleElement | null }>({});
  const requestRenderRef = useRef<(() => void) | null>(null);
  const labelsDirtyRef = useRef<boolean>(true);

  useEffect(() => {
    showAirflowRef.current = showAirflow;
    if (airflowGroupRef.current) {
      airflowGroupRef.current.visible = showAirflow;
    }
    requestRenderRef.current?.();
  }, [showAirflow]);

  useEffect(() => {
    activeAirlockDoorRef.current = activeAirlockDoor;
    requestRenderRef.current?.();
  }, [activeAirlockDoor]);

  // Reset airlock and tour stage when switching laboratories (respecting initialRoomId if provided)
  useEffect(() => {
    setActiveAirlockDoor(null);
    setAirlockAlertMsg(null);
    setIsAutoCyclingAirlock(false);
    setShowAirlockModal(false);
    setActiveEquipmentId(null);
    activeEquipmentIdRef.current = null;

    const matchedInitRoom = initialRoomIdRef.current
      ? laboratory.rooms.find((r) => r.id === initialRoomIdRef.current) || null
      : null;

    if (matchedInitRoom) {
      setSelectedRoom(matchedInitRoom);
      selectedRoomRef.current = matchedInitRoom;
      tourStageRef.current = 'equipment';
      setTourStage('equipment');
      hasUserInteractedRef.current = true;
    } else {
      setSelectedRoom(null);
      selectedRoomRef.current = null;
      tourStageRef.current = 'exterior';
      setTourStage('exterior');
      hasUserInteractedRef.current = false;
    }
  }, [laboratory.id, laboratory.rooms]);

  // Sequential automated sterile pass-through cycle (Black -> Grey -> White)
  useEffect(() => {
    if (!isAutoCyclingAirlock) return;
    setAirlockAlertMsg(null);
    const sequence: AirlockDoorSlot[] =
      laboratory.id === 'medical_lab' ? ['outer', 'inner'] : ['outer', 'mid', 'inner'];
    let stepIdx = 0;
    let phase: 'open' | 'close' = 'open';
    setActiveAirlockDoor(sequence[0]);

    const intervalId = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      if (phase === 'open') {
        phase = 'close';
        setActiveAirlockDoor(null);
      } else {
        stepIdx += 1;
        if (stepIdx >= sequence.length) {
          setIsAutoCyclingAirlock(false);
          setActiveAirlockDoor(null);
          window.clearInterval(intervalId);
          return;
        }
        phase = 'open';
        setActiveAirlockDoor(sequence[stepIdx]);
      }
    }, 1150);

    return () => window.clearInterval(intervalId);
  }, [isAutoCyclingAirlock, laboratory.id]);

  // Airlock focus callback is defined after ensureInteriorRevealed & flyCameraTo below

  const handleToggleAirlockDoor = useCallback(
    (slot: AirlockDoorSlot) => {
      setIsAutoCyclingAirlock(false);
      if (activeAirlockDoor === slot) {
        setActiveAirlockDoor(null);
        setAirlockAlertMsg(null);
        return;
      }
      if (activeAirlockDoor !== null) {
        airlockAlarmUntilRef.current = performance.now() + 1800;
        const openNameAr =
          laboratory.id === 'medical_lab'
            ? activeAirlockDoor === 'outer'
              ? 'باب Pre-PCR (+15 Pa)'
              : 'بوابة Post-PCR (-15 Pa)'
            : activeAirlockDoor === 'outer'
            ? 'باب Black (+15 Pa)'
            : activeAirlockDoor === 'mid'
            ? 'باب Grey (+30 Pa)'
            : 'باب White (+45 Pa)';
        const openNameEn =
          laboratory.id === 'medical_lab'
            ? activeAirlockDoor === 'outer'
              ? 'Pre-PCR (+15 Pa)'
              : 'Post-PCR (-15 Pa)'
            : activeAirlockDoor === 'outer'
            ? 'Black (+15 Pa)'
            : activeAirlockDoor === 'mid'
            ? 'Grey (+30 Pa)'
            : 'White (+45 Pa)';

        setAirlockAlertMsg(
          isArabic
            ? `🚫 القفل الهوائي مُفعّل: أغلق ${openNameAr} أولاً قبل فتح أي باب آخر لمنع انهيار تدرج الضغط!`
            : `🚫 Interlock Engaged: Close ${openNameEn} first before opening another airlock door to protect pressure cascade!`
        );
        requestRenderRef.current?.();
        return;
      }
      setAirlockAlertMsg(null);
      setActiveAirlockDoor(slot);
    },
    [activeAirlockDoor, isArabic, laboratory.id]
  );

  // Compute exact world bounding box across all rooms in this laboratory
  const computeBuildingMetrics = useCallback(() => {
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;

    laboratory.rooms.forEach((r) => {
      const { x, z, width, depth } = r.roomPosition3D;
      minX = Math.min(minX, x - width / 2);
      maxX = Math.max(maxX, x + width / 2);
      minZ = Math.min(minZ, z - depth / 2);
      maxZ = Math.max(maxZ, z + depth / 2);
    });

    if (!Number.isFinite(minX)) {
      return {
        minX: -12,
        maxX: 12,
        minZ: -8,
        maxZ: 8,
        centerX: 0,
        centerZ: 0,
        spanX: 24,
        spanZ: 16,
        frontZ: 9.2,
      };
    }

    const centerX = (minX + maxX) / 2;
    const centerZ = (minZ + maxZ) / 2;
    const spanX = maxX - minX + 2.2;
    const spanZ = maxZ - minZ + 2.2;
    const frontZ = centerZ + spanZ / 2;
    return { minX, maxX, minZ, maxZ, centerX, centerZ, spanX, spanZ, frontZ };
  }, [laboratory.rooms]);

  const computeExteriorPose = useCallback(
    (viewWidth: number, viewHeight: number) => {
      const { centerX, spanX, frontZ } = computeBuildingMetrics();
      const aspect = viewWidth > 0 && viewHeight > 0 ? viewWidth / viewHeight : 1.3;
      const isNarrowOrPortrait = viewWidth <= 768 || aspect < 1.05;
      const tanHalfX = Math.tan((42 * Math.PI) / 360) * aspect;
      const distForWidth = (spanX * 0.56) / Math.max(tanHalfX * 0.85, 0.35);
      const camDist = Math.max(distForWidth, isNarrowOrPortrait ? 20.5 : 15.5);
      return {
        pos: new THREE.Vector3(centerX + (isNarrowOrPortrait ? 2.2 : 4.2), isNarrowOrPortrait ? 8.2 : 6.6, frontZ + camDist),
        target: new THREE.Vector3(centerX, 2.2, frontZ - 1.5),
      };
    },
    [computeBuildingMetrics]
  );

  const computeOverviewPose = useCallback(
    (mode: 'isometric' | 'top', viewWidth: number, viewHeight: number) => {
      const { centerX, centerZ, spanX, spanZ } = computeBuildingMetrics();
      const aspect = viewWidth > 0 && viewHeight > 0 ? viewWidth / viewHeight : 1.3;
      const tanHalfY = Math.tan((42 * Math.PI) / 360);
      const tanHalfX = tanHalfY * aspect;
      const isNarrowOrPortrait = viewWidth <= 768 || aspect < 1.05;
      // Zoom out slightly on Mobile / Portrait so wide wings and rooms never clip; frame closer on Desktop Landscape
      const framingFactor = isNarrowOrPortrait ? 1.15 : 0.94;
      const minOverviewDist = isNarrowOrPortrait ? 34 : 28;
      const minTopDist = isNarrowOrPortrait ? 26 : 21;

      const target = new THREE.Vector3(centerX, 0, centerZ);

      if (mode === 'top') {
        const distY = (spanZ / 2) / (tanHalfY * 0.84);
        const distX = (spanX / 2) / (tanHalfX * 0.88);
        const dist = Math.max(distX, distY, minTopDist) * framingFactor;
        return {
          pos: new THREE.Vector3(centerX, dist, centerZ + 0.02),
          target,
        };
      }

      // 45° architectural cutaway framing: fits entire width (including front corner) & height inside viewport
      const distForWidth = (spanX / 2) / (tanHalfX * 0.88) + (spanZ / 2) * 0.707;
      const distForHeight = ((spanZ * 0.707 + 2.6) / 2) / (tanHalfY * 0.82);
      const totalDist = Math.max(distForWidth, distForHeight, minOverviewDist) * framingFactor;
      const offset = totalDist / Math.SQRT2;

      return {
        pos: new THREE.Vector3(centerX, offset, centerZ + offset),
        target,
      };
    },
    [computeBuildingMetrics]
  );

  const killActiveCameraTweens = useCallback(() => {
    if (cameraRef.current) gsap.killTweensOf(cameraRef.current.position);
    if (controlsRef.current) gsap.killTweensOf(controlsRef.current.target);
    exteriorFadeMatsRef.current.forEach((m) => gsap.killTweensOf(m));
    if (exteriorDoorsRef.current) {
      gsap.killTweensOf(exteriorDoorsRef.current.left.position);
      gsap.killTweensOf(exteriorDoorsRef.current.right.position);
    }
    targetCameraPos.current = null;
    targetLookAt.current = null;
  }, []);

  const flyCameraTo = useCallback(
    (
      nextPos: THREE.Vector3,
      nextLook: THREE.Vector3,
      duration = 0.95,
      ease = 'power3.inOut',
      onComplete?: () => void
    ) => {
      const camera = cameraRef.current;
      const controls = controlsRef.current;
      if (!camera || !controls) return;
      killActiveCameraTweens();
      const prevDamping = controls.enableDamping;
      controls.enableDamping = false;
      const syncUpdate = () => {
        controls.update();
        labelsDirtyRef.current = true;
        requestRenderRef.current?.();
      };
      gsap.to(camera.position, {
        x: nextPos.x,
        y: nextPos.y,
        z: nextPos.z,
        duration,
        ease,
        onUpdate: syncUpdate,
      });
      gsap.to(controls.target, {
        x: nextLook.x,
        y: nextLook.y,
        z: nextLook.z,
        duration,
        ease,
        onUpdate: syncUpdate,
        onComplete: () => {
          controls.enableDamping = prevDamping;
          controls.update();
          labelsDirtyRef.current = true;
          requestRenderRef.current?.();
          onComplete?.();
        },
      });
    },
    [killActiveCameraTweens]
  );

  const ensureInteriorRevealed = useCallback(() => {
    const extGroup = exteriorGroupRef.current;
    if (extGroup) {
      extGroup.visible = false;
    }
    exteriorFadeMatsRef.current.forEach((mat) => {
      gsap.killTweensOf(mat);
      (mat as THREE.Material).opacity = 0;
    });
    if (tourStageRef.current === 'exterior') {
      tourStageRef.current = 'rooms';
      setTourStage('rooms');
    }
  }, []);

  const focusCameraOnAirlock = useCallback(() => {
    if (laboratory.id !== 'microbiology_lab' && laboratory.id !== 'medical_lab') return;
    hasUserInteractedRef.current = true;
    ensureInteriorRevealed();
    selectedRoomRef.current = null;
    setSelectedRoom(null);
    tourStageRef.current = 'equipment';
    setTourStage('equipment');
    if (laboratory.id === 'microbiology_lab') {
      flyCameraTo(new THREE.Vector3(8.8, 8.6, 13.8), new THREE.Vector3(8.8, 0.9, 5.4), 0.95);
    } else {
      flyCameraTo(new THREE.Vector3(5.6, 8.2, 13.0), new THREE.Vector3(5.6, 0.9, 4.6), 0.95);
    }
  }, [ensureInteriorRevealed, flyCameraTo, laboratory.id]);

  // GSAP Fly-Through: Opens double sliding glass entrance doors -> penetrates lobby -> dissolves exterior shell -> frames Rooms View
  const enterBuildingWithGSAP = useCallback(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const extGroup = exteriorGroupRef.current;
    if (!camera || !controls) return;
    if (isTransitioningExteriorRef.current) return;

    isTransitioningExteriorRef.current = true;
    hasUserInteractedRef.current = true;
    killActiveCameraTweens();

    const mount = mountRef.current;
    const w = mount?.clientWidth || window.innerWidth;
    const h = mount?.clientHeight || window.innerHeight || 1;
    const { centerX, frontZ } = computeBuildingMetrics();
    const overviewPose = computeOverviewPose(cameraModeRef.current, w, h);

    if (extGroup) extGroup.visible = true;
    exteriorFadeMatsRef.current.forEach((mat) => {
      mat.opacity = typeof mat.userData.baseOpacity === 'number' ? mat.userData.baseOpacity : 1;
    });

    const prevDamping = controls.enableDamping;
    controls.enableDamping = false;
    const syncFrame = () => {
      controls.update();
      labelsDirtyRef.current = true;
      requestRenderRef.current?.();
    };

    const tl = gsap.timeline({
      onComplete: () => {
        if (extGroup) extGroup.visible = false;
        controls.enableDamping = prevDamping;
        isTransitioningExteriorRef.current = false;
        tourStageRef.current = 'rooms';
        setTourStage('rooms');
        labelsDirtyRef.current = true;
        requestRenderRef.current?.();
      },
    });

    // Step 1: Slide double entrance glass doors apart
    if (exteriorDoorsRef.current) {
      const { left, right, leftClosedX, rightClosedX } = exteriorDoorsRef.current;
      tl.to(left.position, { x: leftClosedX - 1.55, duration: 0.72, ease: 'power2.out', onUpdate: syncFrame }, 0);
      tl.to(right.position, { x: rightClosedX + 1.55, duration: 0.72, ease: 'power2.out', onUpdate: syncFrame }, 0);
    }

    // Step 2: Glide camera smoothly up to and straight through the open entrance lobby
    tl.to(
      camera.position,
      { x: centerX, y: 2.0, z: frontZ + 2.6, duration: 0.65, ease: 'power2.inOut', onUpdate: syncFrame },
      0.08
    );
    tl.to(
      controls.target,
      { x: centerX, y: 1.5, z: 0, duration: 0.65, ease: 'power2.inOut', onUpdate: syncFrame },
      0.08
    );

    tl.to(
      camera.position,
      { x: centerX, y: 2.35, z: Math.max(frontZ - 4.2, 1.5), duration: 0.65, ease: 'power1.inOut', onUpdate: syncFrame },
      0.72
    );

    // Step 3: Dissolve exterior cladding & roof opacity while ascending smoothly to the Rooms cutaway overview
    if (exteriorFadeMatsRef.current.length > 0) {
      tl.to(
        exteriorFadeMatsRef.current,
        { opacity: 0, duration: 0.78, ease: 'power2.out', onUpdate: syncFrame },
        0.98
      );
    }
    tl.to(
      camera.position,
      {
        x: overviewPose.pos.x,
        y: overviewPose.pos.y,
        z: overviewPose.pos.z,
        duration: 1.05,
        ease: 'power3.inOut',
        onUpdate: syncFrame,
      },
      1.15
    );
    tl.to(
      controls.target,
      {
        x: overviewPose.target.x,
        y: overviewPose.target.y,
        z: overviewPose.target.z,
        duration: 1.05,
        ease: 'power3.inOut',
        onUpdate: syncFrame,
      },
      1.15
    );
  }, [computeBuildingMetrics, computeOverviewPose, killActiveCameraTweens]);

  // Reverse GSAP Fly-Out back to Level 1 Exterior Building View
  const exitToExteriorWithGSAP = useCallback(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const extGroup = exteriorGroupRef.current;
    if (!camera || !controls) return;

    isTransitioningExteriorRef.current = true;
    killActiveCameraTweens();
    selectedRoomRef.current = null;
    setSelectedRoom(null);
    activeEquipmentIdRef.current = null;
    setActiveEquipmentId(null);
    onSelectRoomRef.current?.(null);
    hasUserInteractedRef.current = false;

    const mount = mountRef.current;
    const w = mount?.clientWidth || window.innerWidth;
    const h = mount?.clientHeight || window.innerHeight || 1;
    const extPose = computeExteriorPose(w, h);

    if (extGroup) extGroup.visible = true;
    if (exteriorDoorsRef.current) {
      const { left, right, leftClosedX, rightClosedX } = exteriorDoorsRef.current;
      gsap.to(left.position, { x: leftClosedX, duration: 0.7, ease: 'power2.inOut' });
      gsap.to(right.position, { x: rightClosedX, duration: 0.7, ease: 'power2.inOut' });
    }
    exteriorFadeMatsRef.current.forEach((mat) => {
      const targetOpacity = typeof mat.userData.baseOpacity === 'number' ? mat.userData.baseOpacity : 1;
      gsap.to(mat, { opacity: targetOpacity, duration: 0.75, ease: 'power2.out' });
    });

    tourStageRef.current = 'exterior';
    setTourStage('exterior');
    flyCameraTo(extPose.pos, extPose.target, 1.15, 'power3.inOut', () => {
      isTransitioningExteriorRef.current = false;
    });
  }, [computeExteriorPose, flyCameraTo, killActiveCameraTweens]);

  // Update 3D equipment visibility whenever selectedIndustry changes
  useEffect(() => {
    selectedIndustryRef.current = selectedIndustry;
    equipmentEntriesRef.current.forEach((entry) => {
      const visible = isInstrumentInIndustry(entry.spot.instrumentId, selectedIndustry);
      entry.equipGroup.visible = visible;
    });

    if (activeEquipmentIdRef.current && !isInstrumentInIndustry(activeEquipmentIdRef.current, selectedIndustry)) {
      activeEquipmentIdRef.current = null;
      setActiveEquipmentId(null);
    }
    if (hoveredEquipmentIdRef.current && !isInstrumentInIndustry(hoveredEquipmentIdRef.current, selectedIndustry)) {
      hoveredEquipmentIdRef.current = null;
      setHoveredEquipmentId(null);
    }
    refreshEquipment3DLabelsRef.current?.(false);
    labelsDirtyRef.current = true;
    requestRenderRef.current?.();
  }, [selectedIndustry, laboratory.id]);

  // Close Industries dropdown on outside pointerdown
  useEffect(() => {
    if (!isIndustryMenuOpen) return;
    const handleOutside = (e: PointerEvent) => {
      if (industryMenuRef.current && !industryMenuRef.current.contains(e.target as Node)) {
        setIsIndustryMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleOutside);
    return () => window.removeEventListener('pointerdown', handleOutside);
  }, [isIndustryMenuOpen]);

  const resetCamera = useCallback(
    (mode: 'isometric' | 'top' = 'isometric') => {
      if (!cameraRef.current || !controlsRef.current) return;
      ensureInteriorRevealed();
      const mount = mountRef.current;
      const w = mount?.clientWidth || window.innerWidth;
      const h = mount?.clientHeight || window.innerHeight;
      const { pos, target } = computeOverviewPose(mode, w, h);

      cameraModeRef.current = mode;
      hasUserInteractedRef.current = false;
      setCameraMode(mode);
      selectedRoomRef.current = null;
      setSelectedRoom(null);
      activeEquipmentIdRef.current = null;
      setActiveEquipmentId(null);
      tourStageRef.current = 'rooms';
      setTourStage('rooms');
      onSelectRoomRef.current?.(null);
      flyCameraTo(pos, target, 0.9, 'power3.inOut');
    },
    [computeOverviewPose, ensureInteriorRevealed, flyCameraTo]
  );

  // Level 2 -> Level 3: GSAP Zoom-in into specific room and reveal its equipment (adaptive framing per viewport)
  const zoomInToRoom = useCallback(
    (room: LaboratoryRoom) => {
      ensureInteriorRevealed();
      selectedRoomRef.current = room;
      setSelectedRoom(room);
      activeEquipmentIdRef.current = null;
      setActiveEquipmentId(null);
      tourStageRef.current = 'equipment';
      setTourStage('equipment');
      hasUserInteractedRef.current = true;
      onSelectRoomRef.current?.(room);

      const { x, z, width, depth } = room.roomPosition3D;
      const mount = mountRef.current;
      const viewW = mount?.clientWidth || window.innerWidth;
      const viewH = mount?.clientHeight || window.innerHeight || 1;
      const aspect = viewW / viewH;
      const isNarrowOrPortrait = viewW <= 768 || aspect < 1.05;
      const tanHalfY = Math.tan((42 * Math.PI) / 360);
      const tanHalfX = tanHalfY * aspect;
      const rawDist = Math.max(
        (isNarrowOrPortrait ? 7.6 : 6.4) * Math.SQRT2,
        (width / 2) / (tanHalfX * 0.85) + (depth / 2) * 0.707
      );
      const roomDist = rawDist * (isNarrowOrPortrait ? 1.15 : 0.94);
      const off = roomDist / Math.SQRT2;
      flyCameraTo(new THREE.Vector3(x + 0.9, off, z + off), new THREE.Vector3(x, 0.9, z), 0.92, 'power3.inOut');
    },
    [ensureInteriorRevealed, flyCameraTo]
  );

  // Zoom out to Level 2 interactive rooms floorplan and hide equipment pins
  const zoomToFullLab = useCallback(() => {
    ensureInteriorRevealed();
    selectedRoomRef.current = null;
    setSelectedRoom(null);
    activeEquipmentIdRef.current = null;
    setActiveEquipmentId(null);
    tourStageRef.current = 'rooms';
    setTourStage('rooms');
    onSelectRoomRef.current?.(null);
    hasUserInteractedRef.current = false;
    const mount = mountRef.current;
    const w = mount?.clientWidth || window.innerWidth;
    const h = mount?.clientHeight || window.innerHeight;
    const { pos, target } = computeOverviewPose(cameraModeRef.current, w, h);
    flyCameraTo(pos, target, 0.95, 'power3.inOut');
  }, [computeOverviewPose, ensureInteriorRevealed, flyCameraTo]);

  // Allow external Desktop Sidebar / Mobile Bottom Sheet to focus a room or reset overview
  useEffect(() => {
    if (!externalRoomRequest) return;
    if (!externalRoomRequest.roomId) {
      zoomToFullLab();
      return;
    }
    const targetRoom = laboratory.rooms.find((r) => r.id === externalRoomRequest.roomId);
    if (targetRoom) {
      zoomInToRoom(targetRoom);
    }
  }, [externalRoomRequest, laboratory.rooms, zoomInToRoom, zoomToFullLab]);

  const appliedInitialRoomKeyRef = useRef<string | null>(
    initialRoomId ? `${laboratory.id}::${initialRoomId}` : null
  );

  // Focus target room if initialRoomId changes while viewer stays mounted
  useEffect(() => {
    if (!initialRoomId) {
      appliedInitialRoomKeyRef.current = null;
      return;
    }
    const nextKey = `${laboratory.id}::${initialRoomId}`;
    if (appliedInitialRoomKeyRef.current === nextKey) return;
    const targetRoom = laboratory.rooms.find((r) => r.id === initialRoomId);
    if (
      targetRoom &&
      (tourStageRef.current === 'exterior' || selectedRoomRef.current?.id !== targetRoom.id)
    ) {
      appliedInitialRoomKeyRef.current = nextKey;
      zoomInToRoom(targetRoom);
    }
  }, [initialRoomId, laboratory.id, laboratory.rooms, zoomInToRoom]);

  // Zoom into specific instrument on workbench
  const zoomInToEquipment = useCallback(
    (spot: EquipmentLocation) => {
      ensureInteriorRevealed();
      activeEquipmentIdRef.current = spot.instrumentId;
      setActiveEquipmentId(spot.instrumentId);
      tourStageRef.current = 'equipment';
      setTourStage('equipment');
      hasUserInteractedRef.current = true;
      onSelectInstrumentRef.current?.(spot.instrumentId);

      const parentRoom = laboratory.rooms.find((r) => r.id === spot.roomId);
      if (parentRoom) {
        selectedRoomRef.current = parentRoom;
        setSelectedRoom(parentRoom);
        onSelectRoomRef.current?.(parentRoom);
      }

      flyCameraTo(
        new THREE.Vector3(spot.x + 1.0, 3.5, spot.z + 3.5),
        new THREE.Vector3(spot.x, 1.1, spot.z),
        0.85,
        'power3.inOut'
      );
    },
    [ensureInteriorRevealed, flyCameraTo, laboratory.rooms]
  );

  // Ensure clear/selection/stage/language/theme toggle updates 3D sprites & room badges immediately without rebuilding scene
  useEffect(() => {
    activeEquipmentIdRef.current = activeEquipmentId;
    hoveredEquipmentIdRef.current = hoveredEquipmentId;
    hoveredRoomRef.current = hoveredRoom;
    isArabicRef.current = isArabic;
    isDarkModeRef.current = isDarkMode;
    refreshEquipment3DLabelsRef.current?.(false);
    labelsDirtyRef.current = true;
    requestRenderRef.current?.();
  }, [activeEquipmentId, hoveredEquipmentId, hoveredRoom, selectedRoom, showRoomLabels, tourStage, isArabic, isDarkMode]);

  // Update scene background and fog on theme change without tearing down Three.js
  useEffect(() => {
    if (sceneRef.current) {
      const bgColor = isDarkMode ? 0x070b14 : 0xf8fafc;
      sceneRef.current.background = new THREE.Color(bgColor);
      if (sceneRef.current.fog) {
        sceneRef.current.fog.color.set(bgColor);
      }
      refreshEquipment3DLabelsRef.current?.(false);
      requestRenderRef.current?.();
    }
  }, [isDarkMode]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. SCENE CREATION
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const bgColor = isDarkModeRef.current ? 0x070b14 : 0xf8fafc;
    scene.background = new THREE.Color(bgColor);
    scene.fog = new THREE.FogExp2(bgColor, isDarkModeRef.current ? 0.0032 : 0.0018);

    // 2. CAMERA (Opens at Level 1 Exterior Architectural View ready for GSAP Enter fly-through)
    const initWidth = Math.max(mount.clientWidth, 1);
    const initHeight = Math.max(mount.clientHeight, 1);
    const aspect = initWidth / initHeight;
    const camera = new THREE.PerspectiveCamera(42, aspect, 0.5, 400);
    const initialPose = computeExteriorPose(initWidth, initHeight);
    camera.position.copy(initialPose.pos);
    camera.lookAt(initialPose.target);
    cameraRef.current = camera;

    // 3. RENDERER (Optimized for Older/Low-Power & Modern GPUs)
    const isConstrainedBase = isMobileDevice() || isLowEndDevice();

    const renderer = new THREE.WebGLRenderer({
      antialias: !isConstrainedBase,
      alpha: true,
      powerPreference: 'high-performance',
      precision: 'mediump',
    });
    const isSoftwareGl = detectSoftwareWebGL(renderer);
    const isConstrained = isSoftwareGl || isConstrainedBase;

    const labelPixelRatio = isSoftwareGl
      ? 1
      : Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 1.5);
    renderer.setPixelRatio(labelPixelRatio);
    renderer.setSize(initWidth, initHeight, false);
    renderer.shadowMap.enabled = false;
    renderer.toneMapping = isConstrained ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    mount.style.touchAction = 'none';
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. CONTROLS WITH SNAPPY ZOOM & INTERRUPTIBLE AUTOMATION
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.14;
    controls.rotateSpeed = 0.9;
    controls.zoomSpeed = 1.65;
    controls.panSpeed = 0.95;
    controls.screenSpacePanning = true;
    controls.maxPolarAngle = Math.PI / 2.15; // Prevent camera dipping below floor
    controls.minDistance = 2.2;
    controls.maxDistance = 160;
    controls.target.copy(initialPose.target);
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    controlsRef.current = controls;

    // 5. LIGHTING (Optimized Shadow Map & Pristine Clinical Daylighting)
    const ambientLight = new THREE.HemisphereLight(
      isDarkMode ? 0x94a3b8 : 0xffffff,
      isDarkMode ? 0x0f172a : 0xe2e8f0,
      isDarkMode ? 0.75 : 1.35
    );
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, isDarkMode ? 1.4 : 2.0);
    dirLight.position.set(18, 30, 20);
    dirLight.castShadow = !isConstrained;
    const shadowSize = getOptimalShadowMapSize(isConstrained);
    if (shadowSize > 0) {
      dirLight.shadow.mapSize.width = shadowSize;
      dirLight.shadow.mapSize.height = shadowSize;
    }
    dirLight.shadow.camera.near = 5;
    dirLight.shadow.camera.far = 80;
    const d = 28;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(isDarkMode ? 0x38bdf8 : 0xe0f2fe, 0.75);
    fillLight.position.set(-20, 15, -15);
    scene.add(fillLight);

    // 6. MAIN FACILITY GROUND BASE & EXTERIOR PLAZA APRON
    const groundGeo = new THREE.BoxGeometry(54, 0.4, 34);
    const groundMat = new THREE.MeshStandardMaterial({
      color: isDarkMode ? 0x0c1322 : 0xf1f5f9,
      roughness: 0.9,
      metalness: 0.05,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.set(3.5, -0.2, 0);
    ground.receiveShadow = true;
    scene.add(ground);

    // Grid Floor Overlay
    const gridHelper = new THREE.GridHelper(54, 54, isDarkMode ? 0x1e293b : 0xe2e8f0, isDarkMode ? 0x111e33 : 0xf8fafc);
    gridHelper.position.set(3.5, 0.01, 0);
    scene.add(gridHelper);

    // 7. BUILD PROCEDURAL ROOMS, WALLS, SAFETY CORRIDOR, AND INTERIOR ARCHITECTURAL FURNITURE
    roomMeshesRef.current = [];
    equipmentEntriesRef.current = [];
    airflowStreamsRef.current = [];
    airlockDoorsRef.current = [];
    const roomsGroup = new THREE.Group();
    scene.add(roomsGroup);

    const airflowGroup = new THREE.Group();
    airflowGroup.visible = showAirflowRef.current;
    scene.add(airflowGroup);
    airflowGroupRef.current = airflowGroup;

    // Reusable Helper: Stylized Seated Lab Specialist 3D Avatar + Chair + Laptop
    const addSeatedAvatar = (ax: number, az: number, coatHex = 0xf8fafc, faceDirZ = 1) => {
      const av = new THREE.Group();
      av.position.set(ax, 0.02, az);
      const chair = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.44, 0.44),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
      );
      chair.position.set(0, 0.24, 0);
      av.add(chair);
      const backRest = new THREE.Mesh(
        new THREE.BoxGeometry(0.44, 0.46, 0.07),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4 })
      );
      backRest.position.set(0, 0.62, -faceDirZ * 0.19);
      av.add(backRest);
      const torso = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.48, 0.22),
        new THREE.MeshStandardMaterial({ color: coatHex, roughness: 0.4 })
      );
      torso.position.set(0, 0.72, 0);
      av.add(torso);
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.135, 14, 12),
        new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.5 })
      );
      head.position.set(0, 1.12, 0);
      av.add(head);
      const hair = new THREE.Mesh(
        new THREE.SphereGeometry(0.142, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 })
      );
      hair.position.set(0, 1.135, -faceDirZ * 0.015);
      av.add(hair);
      roomsGroup.add(av);
    };

    // Reusable Helper: Glass-Front Cabinet with Colored ISO / GMP Binders
    const addGlassIsoCabinet = (cx: number, cz: number, rotY = 0) => {
      const cab = new THREE.Group();
      cab.position.set(cx, 0.02, cz);
      cab.rotation.y = rotY;
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.55, 1.62, 0.52),
        new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0xe2e8f0, roughness: 0.35 })
      );
      body.position.y = 0.81;
      cab.add(body);
      const glassFront = new THREE.Mesh(
        new THREE.BoxGeometry(1.42, 1.44, 0.04),
        new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.28, depthWrite: false })
      );
      glassFront.position.set(0, 0.81, 0.25);
      cab.add(glassFront);
      [0.42, 0.88, 1.32].forEach((by, rIdx) => {
        [0x0284c7, 0x10b981, 0xf59e0b, 0x6366f1, 0xef4444].forEach((bCol, bIdx) => {
          const binder = new THREE.Mesh(
            new THREE.BoxGeometry(0.13, 0.28, 0.26),
            new THREE.MeshStandardMaterial({ color: bCol, roughness: 0.4 })
          );
          binder.position.set(-0.52 + bIdx * 0.26 + rIdx * 0.02, by, 0.08);
          cab.add(binder);
        });
      });
      roomsGroup.add(cab);
    };

    // Reusable Helper: Animated Airflow Stream Segment
    const addAirflowStream = (
      x1: number,
      y1: number,
      z1: number,
      x2: number,
      y2: number,
      z2: number,
      colorHex: number,
      count = 2,
      speed = 0.42
    ) => {
      const start = new THREE.Vector3(x1, y1, z1);
      const end = new THREE.Vector3(x2, y2, z2);
      const dir = new THREE.Vector3().subVectors(end, start).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

      for (let i = 0; i < count; i++) {
        const coneMat = new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: 1.4,
          transparent: true,
          opacity: 0.88,
        });
        const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 8), coneMat);
        arrow.quaternion.copy(quat);
        arrow.position.lerpVectors(start, end, i / count);
        airflowGroup.add(arrow);
        airflowStreamsRef.current.push({
          mesh: arrow,
          start,
          end,
          offset: i / count,
          speed,
        });
      }
    };

    // Helper: Acid-Resistant Epoxy/Polypropylene Chemical Sink + DI/Gooseneck Tap
    const addEpoxySink = (sx: number, sy: number, sz: number) => {
      const sinkGroup = new THREE.Group();
      sinkGroup.position.set(sx, sy, sz);
      // Recessed black epoxy rim & inner dark polypropylene well
      const rim = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.04, 0.52),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.2 })
      );
      rim.position.y = 0.02;
      sinkGroup.add(rim);

      const basin = new THREE.Mesh(
        new THREE.BoxGeometry(0.54, 0.015, 0.38),
        new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.15, metalness: 0.1 })
      );
      basin.position.y = 0.036;
      sinkGroup.add(basin);

      // Stainless steel drain strainer
      const drain = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.008, 12),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.15 })
      );
      drain.position.set(0, 0.046, 0);
      sinkGroup.add(drain);

      // Tall gooseneck faucet + DI side valve
      const faucetMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.14 });
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.32, 10), faucetMat);
      stem.position.set(0, 0.18, -0.21);
      sinkGroup.add(stem);

      const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 10), faucetMat);
      spout.rotation.x = Math.PI / 2;
      spout.position.set(0, 0.33, -0.14);
      sinkGroup.add(spout);

      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.05, 10), faucetMat);
      nozzle.position.set(0, 0.305, -0.06);
      sinkGroup.add(nozzle);

      // Blue/Red acid-proof valve knobs
      [-0.12, 0.12].forEach((kx, idx) => {
        const knob = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.022, 0.04, 10),
          new THREE.MeshStandardMaterial({ color: idx === 0 ? 0x0284c7 : 0xef4444, roughness: 0.35 })
        );
        knob.position.set(kx, 0.06, -0.21);
        sinkGroup.add(knob);
      });

      roomsGroup.add(sinkGroup);
    };

    // Helper: Ducted Fume Hood / Canopy Exhaust + Vertical Duct & Glowing Negative-Pressure Upward Arrows
    const addDuctedFumeCanopy = (
      hx: number,
      hy: number,
      hz: number,
      w: number,
      d: number,
      withEnclosure: boolean,
      arrowHex: number = 0x10b981
    ) => {
      const hoodGroup = new THREE.Group();
      hoodGroup.position.set(hx, hy, hz);
      const steelMat = new THREE.MeshStandardMaterial({
        color: isDarkMode ? 0x334155 : 0xdbeafe,
        metalness: 0.55,
        roughness: 0.25,
      });

      if (withEnclosure) {
        // Side cheeks & back baffle
        const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.05, d), steelMat);
        leftWall.position.set(-w / 2 + 0.035, 0.525, 0);
        hoodGroup.add(leftWall);

        const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.05, d), steelMat);
        rightWall.position.set(w / 2 - 0.035, 0.525, 0);
        hoodGroup.add(rightWall);

        const backWall = new THREE.Mesh(new THREE.BoxGeometry(w, 1.05, 0.07), steelMat);
        backWall.position.set(0, 0.525, -d / 2 + 0.035);
        hoodGroup.add(backWall);

        // Tempered glass sliding sash
        const sash = new THREE.Mesh(
          new THREE.BoxGeometry(w - 0.16, 0.62, 0.02),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.34, depthWrite: false })
        );
        sash.position.set(0, 0.66, d / 2 - 0.03);
        hoodGroup.add(sash);
      }

      // Overhead sloped hood canopy + exhaust plenum collar
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(w, 0.18, d), steelMat);
      canopy.position.set(0, withEnclosure ? 1.12 : 1.05, 0);
      canopy.castShadow = !isConstrained;
      hoodGroup.add(canopy);

      const duct = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.17, 1.15, 14),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.78, roughness: 0.22 })
      );
      duct.position.set(0, (withEnclosure ? 1.18 : 1.11) + 0.55, -d * 0.15);
      hoodGroup.add(duct);

      // Negative-pressure upward extraction arrows (shaft + arrowhead) showing toxic vapor extraction
      const arrowMat = new THREE.MeshStandardMaterial({
        color: arrowHex,
        emissive: arrowHex,
        emissiveIntensity: 1.35,
        roughness: 0.2,
      });
      const arrowOffsets = w > 2.2 ? [-w * 0.26, 0, w * 0.26] : [-w * 0.2, w * 0.2];
      arrowOffsets.forEach((ax) => {
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.38, 8), arrowMat);
        shaft.position.set(ax, 1.52, d * 0.12);
        hoodGroup.add(shaft);

        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.16, 10), arrowMat);
        cone.position.set(ax, 1.78, d * 0.12);
        hoodGroup.add(cone);
      });

      roomsGroup.add(hoodGroup);
    };

    // Build Chemical Lab Safety Corridor, Emergency Shower/Eyewash, and Gas Cylinder Quad Manifold
    if (laboratory.id === 'chemical_lab') {
      // 7A. Central Safety Corridor Floor & Guidance Striping (z = 0, x ∈ [-13.2, +21.2])
      const corridorSlab = new THREE.Mesh(
        new THREE.PlaneGeometry(34.6, 3.3),
        new THREE.MeshStandardMaterial({
          color: isDarkMode ? 0x0f1a2e : 0xe2e8f0,
          roughness: 0.45,
          metalness: 0.08,
        })
      );
      corridorSlab.rotation.x = -Math.PI / 2;
      corridorSlab.position.set(4.0, 0.018, 0);
      corridorSlab.receiveShadow = !isConstrained;
      roomsGroup.add(corridorSlab);

      const corridorCenterStripe = new THREE.Mesh(
        new THREE.PlaneGeometry(34.0, 0.14),
        new THREE.MeshBasicMaterial({ color: isDarkMode ? 0x0ea5e9 : 0x0284c7, transparent: true, opacity: 0.45 })
      );
      corridorCenterStripe.rotation.x = -Math.PI / 2;
      corridorCenterStripe.position.set(4.0, 0.025, 0);
      roomsGroup.add(corridorCenterStripe);

      // 7B. Emergency Safety Shower & Eyewash Station (Yellow/Green Warning Hub near Reagent/Prep Corridor x=8.2, z=0.0)
      const showerGroup = new THREE.Group();
      showerGroup.position.set(8.2, 0.02, 0.0);

      // Green/Yellow emergency floor pad
      const safetyMat = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.025, 1.15),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 })
      );
      safetyMat.position.y = 0.012;
      showerGroup.add(safetyMat);

      const innerGreenPad = new THREE.Mesh(
        new THREE.BoxGeometry(0.88, 0.03, 0.88),
        new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 })
      );
      innerGreenPad.position.y = 0.015;
      showerGroup.add(innerGreenPad);

      const yellowPipeMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.35, roughness: 0.3 });
      const greenAccentMat = new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x16a34a,
        emissiveIntensity: 0.35,
        roughness: 0.25,
      });

      // Vertical stanchion pipe
      const stanchion = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 2.35, 12), yellowPipeMat);
      stanchion.position.set(-0.28, 1.18, -0.25);
      stanchion.castShadow = !isConstrained;
      showerGroup.add(stanchion);

      // Overhead shower horizontal arm + flared green deluge shower head + pull triangle
      const showerArm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.56, 10), yellowPipeMat);
      showerArm.rotation.z = Math.PI / 2;
      showerArm.position.set(-0.02, 2.28, -0.25);
      showerGroup.add(showerArm);

      const showerHead = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.16, 16), greenAccentMat);
      showerHead.position.set(0.22, 2.18, -0.25);
      showerGroup.add(showerHead);

      const pullRod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.65, 8),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
      );
      pullRod.position.set(-0.02, 1.85, -0.25);
      showerGroup.add(pullRod);

      // Dual Eyewash Bowl & Green Nozzles at waist height (y = 1.05)
      const eyewashArm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.34, 10), yellowPipeMat);
      eyewashArm.rotation.x = Math.PI / 2;
      eyewashArm.position.set(-0.28, 1.02, -0.08);
      showerGroup.add(eyewashArm);

      const eyewashBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.12, 0.12, 16), greenAccentMat);
      eyewashBowl.position.set(-0.28, 1.06, 0.08);
      showerGroup.add(eyewashBowl);

      // Top Emergency Beacon Cube
      const emergencySign = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.20, 0.10),
        new THREE.MeshStandardMaterial({ color: 0x16a34a, emissive: 0x22c55e, emissiveIntensity: 0.75 })
      );
      emergencySign.position.set(-0.05, 2.52, -0.25);
      showerGroup.add(emergencySign);

      roomsGroup.add(showerGroup);

      // 7C. High-Purity Gas Cylinder Quad Manifold Bay (Helium, Nitrogen, Hydrogen, Synthetic Air)
      // Positioned in West safety alcove serving Chromatography (GC) & Spectroscopy (AAS/ICP)
      const gasBay = new THREE.Group();
      gasBay.position.set(-14.2, 0.02, 5.2);

      // Heavy steel rack base & safety backrest frame
      const rackBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.08, 3.0),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.35 })
      );
      rackBase.position.y = 0.04;
      gasBay.add(rackBase);

      const rackBack = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 1.75, 2.95),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.3 })
      );
      rackBack.position.set(-0.38, 0.9, 0);
      gasBay.add(rackBack);

      // 4 High-Purity Cylinders: Helium (Brown/Tan), Nitrogen (Slate Black), Hydrogen (Safety Red), Synthetic Air (Sky Blue)
      const cylinders = [
        { zOff: -1.05, bodyColor: 0x92400e, shoulderColor: 0xd97706 }, // He
        { zOff: -0.35, bodyColor: 0x1e293b, shoulderColor: 0x64748b }, // N2
        { zOff: 0.35, bodyColor: 0xdc2626, shoulderColor: 0xef4444 },  // H2
        { zOff: 1.05, bodyColor: 0x0284c7, shoulderColor: 0x38bdf8 },  // Synthetic Air
      ];
      cylinders.forEach((cyl) => {
        const cBody = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.18, 1.32, 16),
          new THREE.MeshStandardMaterial({ color: cyl.bodyColor, metalness: 0.45, roughness: 0.28 })
        );
        cBody.position.set(0.02, 0.74, cyl.zOff);
        cBody.castShadow = !isConstrained;
        gasBay.add(cBody);

        const cDome = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
          new THREE.MeshStandardMaterial({ color: cyl.shoulderColor, metalness: 0.5, roughness: 0.25 })
        );
        cDome.position.set(0.02, 1.40, cyl.zOff);
        gasBay.add(cDome);

        // Brass dual-stage pressure regulator + dual gauges
        const regulator = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.12, 0.14),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.2 })
        );
        regulator.position.set(0.12, 1.62, cyl.zOff);
        gasBay.add(regulator);

        [-0.04, 0.04].forEach((gz) => {
          const gauge = new THREE.Mesh(
            new THREE.CylinderGeometry(0.036, 0.036, 0.025, 12),
            new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 })
          );
          gauge.rotation.z = Math.PI / 2;
          gauge.position.set(0.19, 1.64, cyl.zOff + gz);
          gasBay.add(gauge);
        });
      });

      // Safety Restraint Chain Bar across cylinders
      const chainBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.06, 2.95),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 })
      );
      chainBar.position.set(0.24, 0.92, 0);
      gasBay.add(chainBar);

      // Stainless Steel Gas Supply Manifold Line entering Chromatography Suite
      const supplyPipe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 2.6, 10),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.15 })
      );
      supplyPipe.rotation.z = Math.PI / 2;
      supplyPipe.position.set(0.85, 1.55, 0.0);
      gasBay.add(supplyPipe);

      roomsGroup.add(gasBay);
    } else if (laboratory.id === 'physical_lab') {
      // 7D. Physical & Galenic QC Lab Central Corridor & Emergency Safety Shower/Eyewash Station
      const corridorSlab = new THREE.Mesh(
        new THREE.PlaneGeometry(26.4, 3.2),
        new THREE.MeshStandardMaterial({
          color: isDarkMode ? 0x0f1a2e : 0xe2e8f0,
          roughness: 0.45,
          metalness: 0.08,
        })
      );
      corridorSlab.rotation.x = -Math.PI / 2;
      corridorSlab.position.set(0.25, 0.018, 0);
      corridorSlab.receiveShadow = !isConstrained;
      roomsGroup.add(corridorSlab);

      const corridorCenterStripe = new THREE.Mesh(
        new THREE.PlaneGeometry(25.8, 0.14),
        new THREE.MeshBasicMaterial({ color: isDarkMode ? 0xf59e0b : 0xd97706, transparent: true, opacity: 0.45 })
      );
      corridorCenterStripe.rotation.x = -Math.PI / 2;
      corridorCenterStripe.position.set(0.25, 0.025, 0);
      roomsGroup.add(corridorCenterStripe);

      // Corridor Safety Shower & Eyewash Station near Dissolution & Particle Suite (x = 4.6, z = 0.0)
      const phShower = new THREE.Group();
      phShower.position.set(4.6, 0.02, 0.0);
      const phPad = new THREE.Mesh(
        new THREE.BoxGeometry(1.05, 0.025, 1.05),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 })
      );
      phPad.position.y = 0.012;
      phShower.add(phPad);
      const phGreen = new THREE.Mesh(
        new THREE.BoxGeometry(0.80, 0.03, 0.80),
        new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 })
      );
      phGreen.position.y = 0.015;
      phShower.add(phGreen);
      const phPole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.042, 0.045, 2.25, 12),
        new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.35, roughness: 0.3 })
      );
      phPole.position.set(-0.24, 1.13, -0.22);
      phShower.add(phPole);
      const phHead = new THREE.Mesh(
        new THREE.ConeGeometry(0.16, 0.14, 14),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 0.35 })
      );
      phHead.position.set(0.18, 2.10, -0.22);
      phShower.add(phHead);
      const phEyeBowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.20, 0.11, 0.11, 14),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.28 })
      );
      phEyeBowl.position.set(-0.24, 1.04, 0.06);
      phShower.add(phEyeBowl);
      roomsGroup.add(phShower);
    } else if (laboratory.id === 'medical_lab') {
      // 7E. Hospital & Genetics Diagnostic Complex Corridor, Eyewash Hub & Shared BSL-2 Wash/Autoclave Bay
      const corridorSlab = new THREE.Mesh(
        new THREE.PlaneGeometry(30.4, 3.4),
        new THREE.MeshStandardMaterial({
          color: isDarkMode ? 0x0f1a2e : 0xe2e8f0,
          roughness: 0.45,
          metalness: 0.08,
        })
      );
      corridorSlab.rotation.x = -Math.PI / 2;
      corridorSlab.position.set(1.5, 0.018, 0);
      corridorSlab.receiveShadow = !isConstrained;
      roomsGroup.add(corridorSlab);

      const corridorCenterStripe = new THREE.Mesh(
        new THREE.PlaneGeometry(29.6, 0.14),
        new THREE.MeshBasicMaterial({ color: isDarkMode ? 0x06b6d4 : 0x0891b2, transparent: true, opacity: 0.48 })
      );
      corridorCenterStripe.rotation.x = -Math.PI / 2;
      corridorCenterStripe.position.set(1.5, 0.025, 0);
      roomsGroup.add(corridorCenterStripe);

      // Emergency Safety Shower & Eyewash Station near Triage / OR / ICU (x = -6.5, z = 0.0)
      const mdShower = new THREE.Group();
      mdShower.position.set(-6.5, 0.02, 0.0);
      const mdPad = new THREE.Mesh(
        new THREE.BoxGeometry(1.05, 0.025, 1.05),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 })
      );
      mdPad.position.y = 0.012;
      mdShower.add(mdPad);
      const mdGreen = new THREE.Mesh(
        new THREE.BoxGeometry(0.80, 0.03, 0.80),
        new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 })
      );
      mdGreen.position.y = 0.015;
      mdShower.add(mdGreen);
      const mdPole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.042, 0.045, 2.25, 12),
        new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.35, roughness: 0.3 })
      );
      mdPole.position.set(-0.24, 1.13, -0.22);
      mdShower.add(mdPole);
      const mdHead = new THREE.Mesh(
        new THREE.ConeGeometry(0.16, 0.14, 14),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 0.35 })
      );
      mdHead.position.set(0.18, 2.10, -0.22);
      mdShower.add(mdHead);
      const mdEyeBowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.20, 0.11, 0.11, 14),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.28 })
      );
      mdEyeBowl.position.set(-0.24, 1.04, 0.06);
      mdShower.add(mdEyeBowl);
      roomsGroup.add(mdShower);

      // Shared BSL-2 Wash, Autoclave & Bio-Decontamination Bay (East Corridor Alcove x = 15.1, z = 0.0)
      const bslBay = new THREE.Group();
      bslBay.position.set(15.1, 0.02, 0.0);

      const bayFloor = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.028, 3.0),
        new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0xf1f5f9, roughness: 0.38 })
      );
      bayFloor.position.y = 0.014;
      bslBay.add(bayFloor);

      const bayBorder = new THREE.Mesh(
        new THREE.BoxGeometry(3.24, 0.016, 3.04),
        new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.42 })
      );
      bayBorder.position.y = 0.008;
      bslBay.add(bayBorder);

      // Stainless Steel Bio-Decontamination Bench
      const ssBenchBase = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.85, 2.2),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.28 })
      );
      ssBenchBase.position.set(0.65, 0.425, 0);
      ssBenchBase.castShadow = !isConstrained;
      bslBay.add(ssBenchBase);

      // High-Pressure Steam Autoclave Chamber (North Side of Bay)
      const autoBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 1.25, 0.95),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.25 })
      );
      autoBody.position.set(-0.65, 0.625, -0.78);
      autoBody.castShadow = !isConstrained;
      bslBay.add(autoBody);

      const autoDoor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.08, 18),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.78, roughness: 0.22 })
      );
      autoDoor.rotation.z = Math.PI / 2;
      autoDoor.position.set(-1.14, 0.72, -0.78);
      bslBay.add(autoDoor);

      const autoWheel = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.025, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 })
      );
      autoWheel.rotation.y = Math.PI / 2;
      autoWheel.position.set(-1.19, 0.72, -0.78);
      bslBay.add(autoWheel);

      const autoLcd = new THREE.Mesh(
        new THREE.PlaneGeometry(0.24, 0.14),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      autoLcd.rotation.y = -Math.PI / 2;
      autoLcd.position.set(-1.135, 1.08, -0.78);
      bslBay.add(autoLcd);

      // Red Biohazard Autoclave Waste Bin (South Side of Bay)
      const bioBin = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.88, 0.62),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
      );
      bioBin.position.set(-0.65, 0.44, 0.75);
      bslBay.add(bioBin);

      const bioLid = new THREE.Mesh(
        new THREE.BoxGeometry(0.66, 0.08, 0.66),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 })
      );
      bioLid.position.set(-0.65, 0.90, 0.75);
      bslBay.add(bioLid);

      roomsGroup.add(bslBay);

      // BSL-2 Deep Acid/Bio-Wash Epoxy Sink on Stainless Bench
      addEpoxySink(15.75, 0.90, -0.35);

      // Airflow Vectors: OR (+15 Pa) -> Corridor, Pre-PCR (+15 Pa) -> Post-PCR (-15 Pa), Corridor -> BSL-2
      addAirflowStream(-3.1, 1.55, -2.2, -3.1, 1.55, -0.6, 0x0ea5e9, 2, 0.36);
      addAirflowStream(4.0, 1.55, 4.8, 7.2, 1.55, 4.8, 0x06b6d4, 2, 0.45);
      addAirflowStream(2.3, 1.55, 2.8, 2.3, 1.55, 0.9, 0x10b981, 2, 0.38);
      addAirflowStream(13.0, 1.55, 0.0, 14.8, 1.55, 0.0, 0xf59e0b, 2, 0.38);
    } else if (laboratory.id === 'microbiology_lab') {
      // 7F. Microbiology QC Lab Central Reference Corridor (0 Pa, x ∈ [-15.2, +17.2], z = 0)
      const corridorSlab = new THREE.Mesh(
        new THREE.PlaneGeometry(33.2, 3.8),
        new THREE.MeshStandardMaterial({
          color: isDarkMode ? 0x0f1a2e : 0xe2e8f0,
          roughness: 0.42,
          metalness: 0.08,
        })
      );
      corridorSlab.rotation.x = -Math.PI / 2;
      corridorSlab.position.set(1.0, 0.018, 0);
      corridorSlab.receiveShadow = !isConstrained;
      roomsGroup.add(corridorSlab);

      const corridorCenterStripe = new THREE.Mesh(
        new THREE.PlaneGeometry(32.4, 0.14),
        new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.5 })
      );
      corridorCenterStripe.rotation.x = -Math.PI / 2;
      corridorCenterStripe.position.set(1.0, 0.025, 0);
      roomsGroup.add(corridorCenterStripe);

      // Emergency Safety Shower & Eyewash Station near Media Prep / Sterilization Corridor (x = 0.8, z = 0)
      const mbShower = new THREE.Group();
      mbShower.position.set(0.8, 0.02, 0.0);
      const mbPad = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.025, 1.05), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 }));
      mbPad.position.y = 0.012;
      mbShower.add(mbPad);
      const mbGreen = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.03, 0.80), new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 }));
      mbGreen.position.y = 0.015;
      mbShower.add(mbGreen);
      const mbPole = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.045, 2.25, 12), new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.35 }));
      mbPole.position.set(-0.24, 1.13, -0.22);
      mbShower.add(mbPole);
      const mbHead = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.14, 14), new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 0.35 }));
      mbHead.position.set(0.18, 2.10, -0.22);
      mbShower.add(mbHead);
      const mbEye = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.11, 0.11, 14), new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.28 }));
      mbEye.position.set(-0.24, 1.04, 0.06);
      mbShower.add(mbEye);
      roomsGroup.add(mbShower);

      // Primary Interlocked Airlock Vestibule Gating Clean QC Wing (+15 Pa) at x = -6.8, z = 2.05
      const cleanVestW = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.38, 1.15), new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1f2e47 : 0xe2e8f0 }));
      cleanVestW.position.set(-7.65, 0.69, 2.0);
      roomsGroup.add(cleanVestW);
      const cleanVestE = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.38, 1.15), new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1f2e47 : 0xe2e8f0 }));
      cleanVestE.position.set(-5.95, 0.69, 2.0);
      roomsGroup.add(cleanVestE);

      // UV-C Interlocked Pass-Box bridging Sample Receiving (-12.5, -2.1) & Media Pouring (-12.2, +2.5)
      const passBridge = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.55, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.72, roughness: 0.25 })
      );
      passBridge.position.set(-12.35, 1.05, 2.5);
      roomsGroup.add(passBridge);
      const passUvStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.78, 0.08, 0.68),
        new THREE.MeshStandardMaterial({ color: 0x8b5cf6, emissive: 0x7c3aed, emissiveIntensity: 1.4 })
      );
      passUvStrip.position.set(-12.35, 1.36, 2.5);
      roomsGroup.add(passUvStrip);

      // Animated Pressure Cascade Airflow Vectors across Microbiology Suite:
      // White (+45 Pa) -> Grey (+30 Pa) -> Black (+15 Pa) -> Corridor (0 Pa)
      addAirflowStream(12.2, 1.6, 5.8, 9.8, 1.6, 5.8, 0x10b981, 3, 0.45);
      addAirflowStream(7.4, 1.6, 5.8, 5.2, 1.6, 5.8, 0x06b6d4, 2, 0.42);
      addAirflowStream(4.2, 1.6, 2.8, 4.2, 1.6, 0.6, 0x38bdf8, 2, 0.40);
      // Clean QC Wing (+15 Pa) outward protective airflow toward Corridor (0 Pa)
      addAirflowStream(-12.2, 1.6, 3.0, -12.2, 1.6, 0.8, 0x10b981, 2, 0.36);
      addAirflowStream(-6.8, 1.6, 3.0, -6.8, 1.6, 0.8, 0x06b6d4, 2, 0.36);
      addAirflowStream(-1.1, 1.6, 3.0, -1.1, 1.6, 0.8, 0x22c55e, 2, 0.36);
      // Negative Pressure Washing Exhaust (-5 Pa): Corridor (0 Pa) -> Washing (-5 Pa)
      addAirflowStream(14.2, 1.6, -0.7, 14.2, 1.6, -2.7, 0xf59e0b, 2, 0.40);

      // Progressive Interior Interlocked Airlock Door Frames between Black (+15 Pa) -> Grey (+30 Pa) -> White (+45 Pa)
      [6.45, 11.15].forEach((ax, idx) => {
        const slot: AirlockDoorSlot = idx === 0 ? 'mid' : 'inner';
        const frameTop = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.16, 1.35),
          new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.25 })
        );
        frameTop.position.set(ax, 1.44, 5.8);
        roomsGroup.add(frameTop);

        const doorPivot = new THREE.Group();
        doorPivot.position.set(ax, 0.02, 5.22);
        const doorLeaf = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 1.34, 1.12),
          new THREE.MeshPhysicalMaterial({ color: idx === 0 ? 0x6366f1 : 0x10b981, transparent: true, opacity: 0.52 })
        );
        doorLeaf.position.set(0, 0.67, 0.56);
        doorPivot.add(doorLeaf);
        const doorHandle = new THREE.Mesh(
          new THREE.BoxGeometry(0.11, 0.04, 0.14),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 })
        );
        doorHandle.position.set(0, 0.68, 0.96);
        doorPivot.add(doorHandle);
        roomsGroup.add(doorPivot);

        const greenLedMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 1.2 });
        const greenBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), greenLedMat);
        greenBeacon.position.set(ax, 1.56, 5.25);
        roomsGroup.add(greenBeacon);

        const redLedMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.2 });
        const redBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), redLedMat);
        redBeacon.position.set(ax, 1.56, 6.35);
        roomsGroup.add(redBeacon);

        airlockDoorsRef.current.push({
          slot,
          pivot: doorPivot,
          closedRotY: 0,
          openRotY: 1.05,
          greenLedMat,
          redLedMat,
        });
      });
    }

    if (laboratory.id === 'chemical_lab') {
      // Positive Balance Room (+15 Pa) -> Corridor & Corridor -> Negative Chemical Storage (-15 Pa)
      addAirflowStream(1.0, 1.6, -2.5, 1.0, 1.6, -0.6, 0x38bdf8, 2, 0.38);
      addAirflowStream(18.0, 1.6, 0.8, 18.0, 1.6, 2.6, 0xf59e0b, 2, 0.38);
    } else if (laboratory.id === 'physical_lab') {
      addAirflowStream(-6.3, 1.6, -2.0, -6.3, 1.6, -0.5, 0x38bdf8, 2, 0.34);
    }

    laboratory.rooms.forEach((room) => {
      const { x, z, width, depth, accentColor } = room.roomPosition3D;
      const wallHeight = 1.38; // Architectural cutaway height

      // A. Room Floor Slab with Procedural Cleanroom Epoxy Texture
      const floorGeo = new THREE.PlaneGeometry(width - 0.12, depth - 0.12);
      floorGeo.rotateX(-Math.PI / 2);
      const floorTex = createEpoxyFloorTexture(isDarkMode, room.zoneClassification);
      const floorMat = new THREE.MeshStandardMaterial({
        color: isDarkMode ? 0xffffff : 0xffffff,
        map: floorTex,
        roughness: 0.32,
        metalness: 0.06,
      });
      const floorMesh = new THREE.Mesh(floorGeo, floorMat);
      floorMesh.position.set(x, 0.02, z);
      floorMesh.receiveShadow = !isConstrained;
      floorMesh.userData = { type: 'room', room, dynamicMaterial: true };
      roomsGroup.add(floorMesh);

      // B. Room Border Line Highlight
      const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(width, 0.05, depth));
      const lineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(accentColor),
        transparent: true,
        opacity: isDarkMode ? 0.6 : 0.4,
        linewidth: 2,
      });
      const outline = new THREE.LineSegments(edges, lineMat);
      outline.position.set(x, 0.05, z);
      roomsGroup.add(outline);

      roomMeshesRef.current.push({ mesh: floorMesh, room, outline });

      // C. Cutaway Architectural Walls & Distinct Framed Doors
      const wallMat = new THREE.MeshStandardMaterial({
        color: isDarkMode ? 0x1f2e47 : 0xe2e8f0,
        roughness: 0.5,
        metalness: 0.05,
      });
      const doorFrameMat = new THREE.MeshStandardMaterial({
        color: isDarkMode ? 0x475569 : 0x64748b,
        metalness: 0.45,
        roughness: 0.3,
      });
      const doorLeafMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(accentColor),
        roughness: 0.35,
        metalness: 0.15,
      });
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.3,
        roughness: 0.08,
        metalness: 0.05,
      });

      const wallThickness = 0.18;

      if (
        laboratory.id === 'chemical_lab' ||
        laboratory.id === 'physical_lab' ||
        laboratory.id === 'medical_lab' ||
        laboratory.id === 'microbiology_lab'
      ) {
        const isNorthWing = z < 0;
        const corridorWallZ = isNorthWing ? z + depth / 2 - wallThickness / 2 : z - depth / 2 + wallThickness / 2;
        const exteriorWallZ = isNorthWing ? z - depth / 2 + wallThickness / 2 : z + depth / 2 - wallThickness / 2;
        const doorW = 1.25;
        const doorCenterX = room.id === 'room_molecular_pcr' ? 2.3 : x;
        const leftWallEnd = doorCenterX - doorW / 2;
        const rightWallStart = doorCenterX + doorW / 2;
        const roomLeftEdge = x - width / 2;
        const roomRightEdge = x + width / 2;
        const leftSegW = Math.max(leftWallEnd - roomLeftEdge, 0.4);
        const rightSegW = Math.max(roomRightEdge - rightWallStart, 0.4);

        // West & East Side Walls (leave interior airlock doorway gap at z = 5.8 between Black <-> Grey <-> White)
        const isBlackZone = room.id === 'room_mb_black_zone';
        const isGreyZone = room.id === 'room_mb_grey_zone';
        const isWhiteZone = room.id === 'room_mb_white_zone';
        [-1, 1].forEach((sideSign) => {
          const skipForDoor =
            (isBlackZone && sideSign === 1) ||
            (isGreyZone && (sideSign === -1 || sideSign === 1)) ||
            (isWhiteZone && sideSign === -1);
          if (skipForDoor) {
            // Split side wall into North and South segments around the z=5.8 airlock door opening
            [z - depth * 0.33, z + depth * 0.33].forEach((segZ) => {
              const segWall = new THREE.Mesh(new THREE.BoxGeometry(wallThickness, wallHeight, depth * 0.32), wallMat);
              segWall.position.set(x + sideSign * (width / 2 - wallThickness / 2), wallHeight / 2, segZ);
              segWall.castShadow = true;
              segWall.receiveShadow = true;
              roomsGroup.add(segWall);
            });
          } else {
            const sideWall = new THREE.Mesh(new THREE.BoxGeometry(wallThickness, wallHeight, depth), wallMat);
            sideWall.position.set(x + sideSign * (width / 2 - wallThickness / 2), wallHeight / 2, z);
            sideWall.castShadow = true;
            sideWall.receiveShadow = true;
            roomsGroup.add(sideWall);
          }
        });

        // Exterior Wall: North Wing gets solid back wall; South Wing gets low dwarf wall + panoramic glass cutaway
        if (isNorthWing) {
          const backWall = new THREE.Mesh(new THREE.BoxGeometry(width, wallHeight, wallThickness), wallMat);
          backWall.position.set(x, wallHeight / 2, exteriorWallZ);
          backWall.castShadow = true;
          backWall.receiveShadow = true;
          roomsGroup.add(backWall);
        } else {
          const dwarfWall = new THREE.Mesh(new THREE.BoxGeometry(width, wallHeight * 0.38, wallThickness), wallMat);
          dwarfWall.position.set(x, (wallHeight * 0.38) / 2, exteriorWallZ);
          dwarfWall.castShadow = true;
          roomsGroup.add(dwarfWall);

          const glassPanel = new THREE.Mesh(
            new THREE.BoxGeometry(width * 0.86, wallHeight * 0.62, wallThickness * 0.45),
            glassMat
          );
          glassPanel.position.set(x, wallHeight * 0.38 + (wallHeight * 0.62) / 2, exteriorWallZ);
          roomsGroup.add(glassPanel);
        }

        // Corridor-facing Wall with Framed Doorway + Swinging Leaf + Observation Glass
        [
          { lr: -1, segW: leftSegW, segX: roomLeftEdge + leftSegW / 2 },
          { lr: 1, segW: rightSegW, segX: rightWallStart + rightSegW / 2 },
        ].forEach(({ lr, segW, segX }) => {
          const lowerSeg = new THREE.Mesh(new THREE.BoxGeometry(segW, wallHeight * 0.42, wallThickness), wallMat);
          lowerSeg.position.set(segX, (wallHeight * 0.42) / 2, corridorWallZ);
          lowerSeg.castShadow = true;
          roomsGroup.add(lowerSeg);

          const glassWindow = new THREE.Mesh(
            new THREE.BoxGeometry(segW * 0.88, wallHeight * 0.56, wallThickness * 0.45),
            glassMat
          );
          glassWindow.position.set(segX, wallHeight * 0.42 + (wallHeight * 0.56) / 2, corridorWallZ);
          roomsGroup.add(glassWindow);

          // Vertical Door Jamb Post
          const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.10, wallHeight + 0.08, wallThickness + 0.06), doorFrameMat);
          jamb.position.set(doorCenterX + lr * (doorW / 2), (wallHeight + 0.08) / 2, corridorWallZ);
          roomsGroup.add(jamb);
        });

        // Overhead Door Lintel + Open 45-degree Architectural Door Leaf + Chrome Handle
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.2, 0.12, wallThickness + 0.06), doorFrameMat);
        lintel.position.set(doorCenterX, wallHeight + 0.02, corridorWallZ);
        roomsGroup.add(lintel);

        const doorPivot = new THREE.Group();
        doorPivot.position.set(doorCenterX - doorW / 2 + 0.06, 0.02, corridorWallZ);
        const isInteractiveOuterAirlock =
          (laboratory.id === 'microbiology_lab' && room.id === 'room_mb_black_zone') ||
          (laboratory.id === 'medical_lab' && room.id === 'room_molecular_pcr');
        const defaultDoorRotY = isInteractiveOuterAirlock ? 0 : (isNorthWing ? 0.85 : -0.85);
        doorPivot.rotation.y = defaultDoorRotY;
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(doorW * 0.82, wallHeight - 0.04, 0.055), doorLeafMat);
        leaf.position.set((doorW * 0.82) / 2, (wallHeight - 0.04) / 2, 0);
        doorPivot.add(leaf);

        const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(doorW * 0.36, 0.45, 0.07), glassMat);
        doorGlass.position.set(doorW * 0.46, wallHeight * 0.65, 0);
        doorPivot.add(doorGlass);

        const doorHandle = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.03, 0.11),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 })
        );
        doorHandle.position.set(doorW * 0.72, 0.68, 0);
        doorPivot.add(doorHandle);
        roomsGroup.add(doorPivot);

        // Interlocked Airlock Status Beacons (Green = Ready / Red = Locked) on airlock-protected rooms
        if (room.isAirlockProtected) {
          const greenLedMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 1.3 });
          const greenLed = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), greenLedMat);
          greenLed.position.set(doorCenterX - doorW * 0.58, wallHeight + 0.08, corridorWallZ);
          roomsGroup.add(greenLed);

          const redLedMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.2 });
          const redLed = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), redLedMat);
          redLed.position.set(doorCenterX + doorW * 0.58, wallHeight + 0.08, corridorWallZ);
          roomsGroup.add(redLed);

          if (isInteractiveOuterAirlock) {
            airlockDoorsRef.current.push({
              slot: 'outer',
              pivot: doorPivot,
              closedRotY: 0,
              openRotY: -1.05,
              greenLedMat,
              redLedMat,
            });
          }
        }
      } else {
        // North Wall
        const northWallGeo = new THREE.BoxGeometry(width, wallHeight, wallThickness);
        const northWall = new THREE.Mesh(northWallGeo, wallMat);
        northWall.position.set(x, wallHeight / 2, z - depth / 2 + wallThickness / 2);
        northWall.castShadow = true;
        northWall.receiveShadow = true;
        roomsGroup.add(northWall);

        // South Wall with Glass Partition Cutout
        const southWallGeo = new THREE.BoxGeometry(width, wallHeight * 0.4, wallThickness);
        const southWall = new THREE.Mesh(southWallGeo, wallMat);
        southWall.position.set(x, (wallHeight * 0.4) / 2, z + depth / 2 - wallThickness / 2);
        southWall.castShadow = true;
        roomsGroup.add(southWall);

        const glassGeo = new THREE.BoxGeometry(width * 0.7, wallHeight * 0.6, wallThickness * 0.5);
        const glassMesh = new THREE.Mesh(glassGeo, glassMat);
        glassMesh.position.set(x, (wallHeight * 0.4) + (wallHeight * 0.6) / 2, z + depth / 2 - wallThickness / 2);
        roomsGroup.add(glassMesh);

        // West Wall
        const westWallGeo = new THREE.BoxGeometry(wallThickness, wallHeight, depth);
        const westWall = new THREE.Mesh(westWallGeo, wallMat);
        westWall.position.set(x - width / 2 + wallThickness / 2, wallHeight / 2, z);
        westWall.castShadow = true;
        westWall.receiveShadow = true;
        roomsGroup.add(westWall);

        // East Wall with Door Opening (gap)
        const eastWallGeo = new THREE.BoxGeometry(wallThickness, wallHeight, depth * 0.6);
        const eastWall = new THREE.Mesh(eastWallGeo, wallMat);
        eastWall.position.set(x + width / 2 - wallThickness / 2, wallHeight / 2, z - depth * 0.2);
        eastWall.castShadow = true;
        roomsGroup.add(eastWall);
      }

      // D. Specialized Interior Benches & Bespoke Room Fixtures
      const benchMat = new THREE.MeshStandardMaterial({
        color: isDarkMode ? 0x24344d : 0xffffff,
        roughness: 0.2,
        metalness: 0.05,
      });
      const benchTopMat = new THREE.MeshStandardMaterial({
        color: isDarkMode ? 0x0f172a : 0x475569,
        roughness: 0.2,
        metalness: 0.3,
      });

      const addBench = (bx: number, bz: number, bW: number, bD: number, bH: number = 0.85) => {
        const base = new THREE.Mesh(new THREE.BoxGeometry(bW, bH, bD), benchMat);
        base.position.set(bx, bH / 2, bz);
        base.castShadow = true;
        base.receiveShadow = true;
        roomsGroup.add(base);

        const top = new THREE.Mesh(new THREE.BoxGeometry(bW + 0.08, 0.08, bD + 0.08), benchTopMat);
        top.position.set(bx, bH + 0.04, bz);
        top.castShadow = true;
        roomsGroup.add(top);
      };

      if (room.id === 'room_sample_receiving') {
        // Room 01: Reception Counter + Specialist Figure + Logbook + Barcode Scanner + Retained Cabinets + 2-8°C Fridge
        addBench(-10.5, -4.4, 3.0, 0.95);
        // Open Chain-of-Custody Logbook
        const logbook = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.04, 0.34),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
        );
        logbook.position.set(-10.8, 0.95, -4.35);
        roomsGroup.add(logbook);
        // LIMS Monitor + Barcode Scanner Stand with red laser tip
        const pcScreen = new THREE.Mesh(
          new THREE.BoxGeometry(0.54, 0.38, 0.04),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
        );
        pcScreen.position.set(-9.7, 1.15, -4.6);
        roomsGroup.add(pcScreen);
        const pcDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.31), new THREE.MeshBasicMaterial({ color: 0x14b8a6 }));
        pcDisplay.position.set(-9.7, 1.15, -4.575);
        roomsGroup.add(pcDisplay);

        const scanner = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.22, 0.14),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
        );
        scanner.position.set(-10.25, 1.04, -4.35);
        roomsGroup.add(scanner);

        // Seated Reception Specialist Figure behind counter
        const specTorso = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.50, 0.24),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45 }) // Lab coat
        );
        specTorso.position.set(-10.4, 0.95, -5.25);
        roomsGroup.add(specTorso);
        const specHead = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.5 })
        );
        specHead.position.set(-10.4, 1.34, -5.25);
        roomsGroup.add(specHead);

        // Cold-Chain Inspection Bench for Calibrated IR Pyrometer (Room 01 East Side)
        addBench(-8.95, -6.0, 1.35, 0.95);

        // Retained Sample Archiving Cabinets (North-East Wall)
        [-10.4, -9.0].forEach((cx) => {
          const cab = new THREE.Mesh(
            new THREE.BoxGeometry(1.15, 1.55, 0.72),
            new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x334155 : 0xcbd5e1, metalness: 0.4, roughness: 0.3 })
          );
          cab.position.set(cx, 0.79, -8.05);
          cab.castShadow = true;
          roomsGroup.add(cab);
        });
      } else if (room.id === 'room_documentation_standards') {
        // Room 02: Glass-Front USP/BP/EP Bookcases + LIMS & CDS Dual Monitors + Locked Standards Safe + Vacuum Desiccators
        // Glass Bookcase containing colorful USP/EP/BP Pharmacopoeia & CoA binders
        const bookcase = new THREE.Mesh(
          new THREE.BoxGeometry(1.75, 1.65, 0.62),
          new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0xe2e8f0, roughness: 0.35 })
        );
        bookcase.position.set(-6.45, 0.84, -8.15);
        bookcase.castShadow = true;
        roomsGroup.add(bookcase);
        [0.52, 0.98, 1.40].forEach((by, rowIdx) => {
          [0x0284c7, 0x10b981, 0xef4444, 0x6366f1, 0xf59e0b].forEach((bCol, bi) => {
            const binder = new THREE.Mesh(
              new THREE.BoxGeometry(0.14, 0.30, 0.24),
              new THREE.MeshStandardMaterial({ color: bCol, roughness: 0.4 })
            );
            binder.position.set(-7.05 + bi * 0.28 + rowIdx * 0.03, by, -7.95);
            roomsGroup.add(binder);
          });
        });

        // Locked Reference Standards Vault & Cold Safe (North-East Wall)
        const stdSafe = new THREE.Mesh(
          new THREE.BoxGeometry(1.45, 1.60, 0.72),
          new THREE.MeshStandardMaterial({ color: 0x312e81, metalness: 0.55, roughness: 0.28 })
        );
        stdSafe.position.set(-3.45, 0.82, -8.10);
        stdSafe.castShadow = true;
        roomsGroup.add(stdSafe);
        const safeLock = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.04, 12),
          new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.2 })
        );
        safeLock.rotation.x = Math.PI / 2;
        safeLock.position.set(-3.45, 0.92, -7.73);
        roomsGroup.add(safeLock);

        // LIMS & CDS Dual Workstation Desk (Center)
        addBench(-5.0, -5.5, 3.4, 1.0);
        [-5.75, -4.25].forEach((mx, idx) => {
          const mon = new THREE.Mesh(
            new THREE.BoxGeometry(0.68, 0.42, 0.04),
            new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
          );
          mon.position.set(mx, 1.22, -5.68);
          roomsGroup.add(mon);
          const disp = new THREE.Mesh(
            new THREE.PlaneGeometry(0.60, 0.34),
            new THREE.MeshBasicMaterial({ color: idx === 0 ? 0x38bdf8 : 0x818cf8 })
          );
          disp.position.set(mx, 1.22, -5.655);
          roomsGroup.add(disp);
        });

        // Desiccator Bench hosting the Interactive Borosilicate Vacuum Desiccator (x = -3.9, z = -3.5)
        addBench(-3.9, -3.5, 2.2, 0.95);
      } else if (room.id === 'room_analytical_balance') {
        // Room 03: Two Heavy Polished Marble Anti-Vibration Tables (z = -7.2) + Buffer & Metrology Benches
        [-0.3, 2.3].forEach((gx) => {
          const gBase = new THREE.Mesh(
            new THREE.BoxGeometry(1.9, 0.84, 1.3),
            new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0x334155, roughness: 0.25, metalness: 0.2 })
          );
          gBase.position.set(gx, 0.42, -7.2);
          gBase.castShadow = true;
          roomsGroup.add(gBase);

          const marbleSlab = new THREE.Mesh(
            new THREE.BoxGeometry(2.05, 0.14, 1.42),
            new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.45 })
          );
          marbleSlab.position.set(gx, 0.85 + 0.04, -7.2);
          marbleSlab.castShadow = true;
          roomsGroup.add(marbleSlab);
        });

        // Central Marble Anti-Vibration Ionizer Bridge Pedestal (x = 1.0, z = -7.2)
        const bridgeBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.92, 0.84, 0.94),
          new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0x334155, roughness: 0.25, metalness: 0.2 })
        );
        bridgeBase.position.set(1.0, 0.42, -7.2);
        roomsGroup.add(bridgeBase);
        const bridgeMarble = new THREE.Mesh(
          new THREE.BoxGeometry(0.98, 0.08, 0.98),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.45 })
        );
        bridgeMarble.position.set(1.0, 0.88, -7.2);
        roomsGroup.add(bridgeMarble);

        // North Balance Room Environmental Telemetry Pedestal for NIST Thermo-Hygro-Barometer
        addBench(1.0, -8.45, 1.15, 0.85);

        addBench(x, -5.2, 4.4, 1.05);
        addBench(x, -3.4, 4.4, 1.05);
      } else if (room.id === 'room_sample_prep') {
        // Room 04: Wet Chemistry — North Fume Hood Bench + Center Island Bench w/ Epoxy Sink + South DI Bench
        addBench(x, -7.4, 6.4, 1.1);
        addDuctedFumeCanopy(5.8, 0.92, -7.4, 1.45, 0.95, true, 0x34d399);
        addDuctedFumeCanopy(8.2, 0.92, -7.4, 1.45, 0.95, true, 0x34d399);

        addBench(x, -5.4, 6.8, 1.15);
        addEpoxySink(8.1, 0.92, -5.4);

        addBench(x, -3.4, 6.8, 1.05);
      } else if (room.id === 'room_titration') {
        // Room 05: Titration, pH & KF — 3 Parallel Epoxy Benches + West & East Aux Benches (COD Reactor + Wet Sink)
        [-7.5, -5.5, -3.5].forEach((bz) => addBench(x, bz, 6.8, 1.05));
        addBench(13.9, -2.45, 2.8, 0.82);
        addBench(18.3, -2.45, 2.55, 0.82);
        addEpoxySink(19.15, 0.92, -2.45);
      } else if (room.id === 'room_instrumental_analysis') {
        // Room 06: Chromatography Suite — 2 Long Benches + Column Storage Cabinet + H2/N2 Gas Generators
        addBench(x, 3.7, 6.0, 1.15);
        addBench(x, 6.1, 5.6, 1.15);

        // Tall Chromatographic Column Storage Cabinet (South-East Wall)
        const colCab = new THREE.Mesh(
          new THREE.BoxGeometry(1.15, 1.55, 0.72),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.45, roughness: 0.25 })
        );
        colCab.position.set(-7.1, 0.79, 8.2);
        colCab.castShadow = true;
        roomsGroup.add(colCab);

        // Gas Generator Stack Utility Bench (South-West Corner) + GC-MS Bench (South-Center)
        addBench(-11.3, 8.15, 1.6, 1.05);
        addBench(-9.15, 8.15, 1.85, 1.05);
      } else if (room.id === 'room_spectroscopy_suite') {
        // Room 07: Spectroscopy Suite — North Optical Bench + South Atomic/Hg Bench w/ Metallic Extraction Canopy + ED-XRF, FT-NIR & Fuel Bench
        [3.7, 6.1].forEach((bz) => addBench(x, bz, 6.2, 1.15));
        addDuctedFumeCanopy(-2.2, 0.92, 6.1, 5.2, 1.1, false, 0x38bdf8);
        addBench(-2.2, 8.15, 5.8, 1.0);
      } else if (room.id === 'room_elemental_ashing') {
        // Room 08: Elemental, Nitrogen & Ashing — Refractory/Fiber Benches + Calorimetry/ASTM D86/Flash Pt Bench + Kjeldahl Canopy + Desiccator
        addBench(x, 3.8, 5.0, 1.15);
        addBench(x, 6.3, 5.4, 1.15);
        addBench(4.8, 8.25, 5.0, 0.95);
        addDuctedFumeCanopy(6.1, 0.92, 3.8, 1.75, 1.0, true, 0xf97316);

        // Glass Vacuum Crucible Desiccator parked cleanly between Dumas (x=3.3) and Kjeldahl hood (x=6.1) on north bench
        const desiccator = new THREE.Group();
        desiccator.position.set(4.45, 0.93, 3.8);
        const descBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.11, 0.14, 16),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.65, depthWrite: false })
        );
        descBase.position.y = 0.07;
        desiccator.add(descBase);
        const descSilica = new THREE.Mesh(
          new THREE.CylinderGeometry(0.10, 0.10, 0.025, 16),
          new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.4 })
        );
        descSilica.position.y = 0.03;
        desiccator.add(descSilica);
        const descDome = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.65, depthWrite: false })
        );
        descDome.position.y = 0.14;
        desiccator.add(descDome);
        const descKnob = new THREE.Mesh(
          new THREE.CylinderGeometry(0.025, 0.025, 0.04, 10),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.75 })
        );
        descKnob.position.y = 0.29;
        desiccator.add(descKnob);
        roomsGroup.add(desiccator);
      } else if (room.id === 'room_stability_testing') {
        // Room 09: Stability Chambers & BOD5 Room — Heavy Benches + SCADA Wall Monitor
        addBench(x, 3.8, 5.2, 1.1);
        addBench(x, 6.4, 5.2, 1.1);

        const scadaScreen = new THREE.Mesh(
          new THREE.BoxGeometry(0.85, 0.45, 0.06),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
        );
        scadaScreen.position.set(11.4, 1.08, 8.6);
        roomsGroup.add(scadaScreen);
        const scadaGlow = new THREE.Mesh(
          new THREE.PlaneGeometry(0.75, 0.36),
          new THREE.MeshBasicMaterial({ color: 0xec4899 })
        );
        scadaGlow.position.set(11.4, 1.08, 8.56);
        scadaGlow.rotation.y = Math.PI;
        roomsGroup.add(scadaGlow);
      } else if (room.id === 'room_chemical_storage') {
        // Room 10: Split Washing Zone (West) & Ventilated Negative-Pressure Segregated Storage Zone (East)
        addBench(16.3, 4.2, 1.9, 1.1);
        // Deep Acid-Washing Soaking Sink in West Washing Zone
        addBench(16.3, 6.4, 1.9, 1.05);
        addEpoxySink(16.3, 0.92, 6.4);

        // Floor yellow divider line splitting Washing Zone vs Storage Zone
        const splitLine = new THREE.Mesh(
          new THREE.PlaneGeometry(0.10, depth - 0.6),
          new THREE.MeshBasicMaterial({ color: 0xfacc15 })
        );
        splitLine.rotation.x = -Math.PI / 2;
        splitLine.position.set(17.7, 0.032, z);
        roomsGroup.add(splitLine);

        // 4 Color-Coded Ventilated Safety Cabinets along East Zone:
        // Flammable Solvents (Yellow), Corrosive Acids (Blue), Alkaline Bases (Emerald), Locked Poisons (Dark Slate)
        const cabinets = [
          { cx: 19.3, cz: 3.35, color: 0xeab308 }, // Flammable Solvents
          { cx: 19.3, cz: 4.85, color: 0x0284c7 }, // Corrosive Acids
          { cx: 19.3, cz: 6.35, color: 0x10b981 }, // Bases
          { cx: 19.3, cz: 7.85, color: 0x1e293b }, // Locked Poisons
        ];
        cabinets.forEach((c) => {
          const cabBody = new THREE.Mesh(
            new THREE.BoxGeometry(1.15, 1.48, 1.15),
            new THREE.MeshStandardMaterial({ color: c.color, roughness: 0.32, metalness: 0.28 })
          );
          cabBody.position.set(c.cx, 0.76, c.cz);
          cabBody.castShadow = true;
          roomsGroup.add(cabBody);
        });

        // Continuous Negative-Pressure Extraction Canopy & Upward Arrows above Cabinets
        addDuctedFumeCanopy(19.3, 0.95, 5.6, 1.45, 5.2, false, 0xef4444);
      } else if (room.id === 'room_physical_receiving') {
        // PH-ROOM-01: Reception Counter + Specialist + LIMS Laptop + Glass Bookcases + Cold-Chain Bench + Balance Marble Pedestal
        addBench(-10.4, -4.2, 2.6, 0.95);
        const phLog = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.04, 0.32),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
        );
        phLog.position.set(-10.9, 0.95, -4.15);
        roomsGroup.add(phLog);

        const limsScreen = new THREE.Mesh(
          new THREE.BoxGeometry(0.52, 0.36, 0.04),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
        );
        limsScreen.position.set(-9.75, 1.14, -4.38);
        roomsGroup.add(limsScreen);
        const limsGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.30), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
        limsGlow.position.set(-9.75, 1.14, -4.355);
        roomsGroup.add(limsGlow);

        const phTorso = new THREE.Mesh(
          new THREE.BoxGeometry(0.40, 0.48, 0.24),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45 })
        );
        phTorso.position.set(-10.35, 0.95, -5.05);
        roomsGroup.add(phTorso);
        const phHead = new THREE.Mesh(
          new THREE.SphereGeometry(0.13, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.5 })
        );
        phHead.position.set(-10.35, 1.32, -5.05);
        roomsGroup.add(phHead);

        // Glass-Front Pharmacopoeia Archiving Cabinets (North-West Wall)
        [-11.0, -9.5].forEach((cx) => {
          const cab = new THREE.Mesh(
            new THREE.BoxGeometry(1.15, 1.55, 0.65),
            new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x334155 : 0xcbd5e1, metalness: 0.38, roughness: 0.3 })
          );
          cab.position.set(cx, 0.79, -6.95);
          cab.castShadow = true;
          roomsGroup.add(cab);
        });

        // Environmental & Cold-Chain Inspection Bench (North-East)
        addBench(-6.7, -6.2, 3.2, 0.95);

        // Anti-Vibration Marble Pedestal for Reference Analytical Balance (South-East)
        const phMBase = new THREE.Mesh(
          new THREE.BoxGeometry(1.5, 0.84, 1.05),
          new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0x334155, roughness: 0.25, metalness: 0.2 })
        );
        phMBase.position.set(-6.3, 0.42, -3.1);
        roomsGroup.add(phMBase);
        const phMSlab = new THREE.Mesh(
          new THREE.BoxGeometry(1.62, 0.12, 1.15),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.45 })
        );
        phMSlab.position.set(-6.3, 0.89, -3.1);
        roomsGroup.add(phMSlab);
      } else if (room.id === 'room_mechanical_tablets') {
        // PH-ROOM-02: Twin Anti-Vibration Marble Tables for Solid Dosage Testing (North z = -6.0, South z = -3.3)
        [-6.0, -3.3].forEach((mz) => {
          const mBase = new THREE.Mesh(
            new THREE.BoxGeometry(6.4, 0.84, 1.15),
            new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0x334155, roughness: 0.25, metalness: 0.2 })
          );
          mBase.position.set(0.0, 0.42, mz);
          mBase.castShadow = true;
          roomsGroup.add(mBase);

          const marbleTop = new THREE.Mesh(
            new THREE.BoxGeometry(6.6, 0.12, 1.25),
            new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.45 })
          );
          marbleTop.position.set(0.0, 0.89, mz);
          marbleTop.castShadow = true;
          roomsGroup.add(marbleTop);
        });
      } else if (room.id === 'room_dissolution_testing') {
        // PH-ROOM-03: North Dissolution & Franz IVRT Bench + South Media Prep & Dedicated Vessel-Wash Epoxy Sink
        addBench(8.8, -6.0, 6.8, 1.15);
        addBench(8.8, -3.2, 5.8, 1.05);
        addEpoxySink(10.8, 0.92, -3.2);
      } else if (room.id === 'room_rheology_thermal') {
        // PH-ROOM-04: North Rheology/Optical/Cold-Flow Bench + South Vibration-Isolated Marble Bench (Polarimetry, Thermal, DSC & RVP)
        addBench(-8.2, 3.1, 7.4, 1.1);
        const rheBase = new THREE.Mesh(
          new THREE.BoxGeometry(7.5, 0.84, 1.1),
          new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0x334155, roughness: 0.25, metalness: 0.2 })
        );
        rheBase.position.set(-8.2, 0.42, 5.9);
        roomsGroup.add(rheBase);
        const rheMarble = new THREE.Mesh(
          new THREE.BoxGeometry(7.7, 0.12, 1.2),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.45 })
        );
        rheMarble.position.set(-8.2, 0.89, 5.9);
        roomsGroup.add(rheMarble);
      } else if (room.id === 'room_particle_characterization') {
        // PH-ROOM-05: North Optical & Sieving Benches + South Powder Flow, Pycnometer, HIAC & DLS/Zeta Bench
        addBench(-1.3, 3.2, 2.4, 1.15);
        addBench(2.2, 3.2, 2.4, 1.15);
        addDuctedFumeCanopy(2.2, 0.92, 3.2, 2.0, 1.05, false, 0xf59e0b);
        addBench(0.5, 6.0, 6.8, 1.1);
      } else if (room.id === 'room_packaging_leak') {
        // PH-ROOM-06: Twin West Benches (Vacuum Dye-Ingress NW & MAP Headspace O2/CO2 SW) + Torque/Seal Bench NE + Dye Rinse Sink SE
        addBench(7.4, 3.2, 2.6, 1.1);
        addBench(7.4, 5.6, 2.6, 1.1);
        addBench(10.6, 3.2, 2.2, 1.05);
        addBench(10.6, 5.4, 2.0, 1.0);
        addEpoxySink(10.6, 0.92, 5.4);
      } else if (room.id === 'room_medical_triage_lis') {
        // MD-ROOM-01 (x = -9.6, z = -4.8): Dual-PC LIS Triage Counter + Color-Coded Vacutainer Racks + Centrifuge Bench
        addBench(-9.8, -3.7, 2.6, 0.92);
        [-10.6, -9.5].forEach((mx, idx) => {
          const lisMon = new THREE.Mesh(
            new THREE.BoxGeometry(0.52, 0.34, 0.04),
            new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
          );
          lisMon.position.set(mx, 1.14, -3.95);
          roomsGroup.add(lisMon);
          const lisGlow = new THREE.Mesh(
            new THREE.PlaneGeometry(0.44, 0.28),
            new THREE.MeshBasicMaterial({ color: idx === 0 ? 0x06b6d4 : 0x10b981 })
          );
          lisGlow.position.set(mx, 1.14, -3.925);
          roomsGroup.add(lisGlow);
        });

        [0x8b5cf6, 0xf59e0b, 0x38bdf8].forEach((rCol, ri) => {
          const rack = new THREE.Mesh(
            new THREE.BoxGeometry(0.22, 0.10, 0.15),
            new THREE.MeshStandardMaterial({ color: rCol, roughness: 0.35 })
          );
          rack.position.set(-11.2 + ri * 0.28, 0.96, -3.45);
          roomsGroup.add(rack);
        });

        const triTorso = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.46, 0.22),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45 })
        );
        triTorso.position.set(-10.1, 0.95, -4.65);
        roomsGroup.add(triTorso);
        const triHead = new THREE.Mesh(
          new THREE.SphereGeometry(0.125, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.5 })
        );
        triHead.position.set(-10.1, 1.31, -4.65);
        roomsGroup.add(triHead);

        addBench(-7.9, -5.8, 1.9, 0.95);
      } else if (room.id === 'room_operating_theater') {
        // MD-ROOM-02 (x = -3.1, z = -4.8): Sterile Operating Theater (+15 Pa)
        // Central Electro-Hydraulic Surgical Operating Table
        const orPedestal = new THREE.Mesh(
          new THREE.BoxGeometry(0.70, 0.72, 0.85),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.65, roughness: 0.22 })
        );
        orPedestal.position.set(-3.1, 0.36, -5.2);
        orPedestal.castShadow = !isConstrained;
        roomsGroup.add(orPedestal);
        const orTop = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 0.14, 2.25),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
        );
        orTop.position.set(-3.1, 0.78, -5.2);
        roomsGroup.add(orTop);
        const orDrape = new THREE.Mesh(
          new THREE.BoxGeometry(0.88, 0.08, 1.85),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.55 })
        );
        orDrape.position.set(-3.1, 0.88, -5.2);
        roomsGroup.add(orDrape);

        // Dual Overhead Shadowless Surgical LED Light Domes
        const domeArm = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.06, 0.9, 10),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.2 })
        );
        domeArm.position.set(-3.1, 2.15, -5.2);
        roomsGroup.add(domeArm);
        [-3.55, -2.65].forEach((lx) => {
          const dome = new THREE.Mesh(
            new THREE.CylinderGeometry(0.42, 0.46, 0.12, 18),
            new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0xe0f2fe, emissiveIntensity: 0.55, roughness: 0.2 })
          );
          dome.position.set(lx, 1.88, -5.2);
          roomsGroup.add(dome);
        });

        // Anesthesia Machine & Multi-Parameter Vitals Monitor
        const anesBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.75, 1.28, 0.62),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.25, roughness: 0.3 })
        );
        anesBody.position.set(-3.1, 0.64, -6.95);
        roomsGroup.add(anesBody);
        const anesMonitor = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.32, 0.08),
          new THREE.MeshBasicMaterial({ color: 0x10b981 })
        );
        anesMonitor.position.set(-3.1, 1.46, -6.95);
        roomsGroup.add(anesMonitor);

        // Side STAT ABG / IR Thermal Side Benches
        addBench(-1.4, -3.8, 1.4, 0.95);
        addBench(-4.7, -3.8, 1.4, 0.95);
      } else if (room.id === 'room_hematology_coag') {
        // MD-ROOM-03 (x = 3.6, z = -4.8): BSL-2 Hematology, Blood Bank Gel-Card & Coagulation Deck
        addBench(3.6, -4.8, 5.5, 1.2);
        const hemRack = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 0.85, 0.62),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 })
        );
        hemRack.position.set(1.1, 0.43, -6.9);
        roomsGroup.add(hemRack);
      } else if (room.id === 'room_chemistry_immuno') {
        // MD-ROOM-04 (x = 10.3, z = -4.8): Automated Chemistry & Hormone CLIA Bench + North Urinalysis Bench + Wet Sink
        addBench(10.3, -4.8, 5.4, 1.25);
        addBench(10.45, -6.9, 2.2, 0.95);
        addBench(7.7, -6.7, 1.2, 0.85);
        addEpoxySink(7.7, 0.92, -6.7);
        const diUnit = new THREE.Mesh(
          new THREE.BoxGeometry(0.62, 1.15, 0.62),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
        );
        diUnit.position.set(12.9, 0.58, -6.9);
        roomsGroup.add(diUnit);
      } else if (room.id === 'room_blood_gas_poc') {
        // MD-ROOM-05 (x = -7.5, z = 4.8): ICU Critical Care Bed + Mechanical Ventilator + STAT ABG Bench
        addBench(-5.4, 4.6, 2.8, 1.15);

        // ICU Patient Bed Frame + Mattress + Pillow
        const icuFrame = new THREE.Mesh(
          new THREE.BoxGeometry(1.15, 0.46, 2.15),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.45, roughness: 0.3 })
        );
        icuFrame.position.set(-9.6, 0.25, 4.8);
        icuFrame.castShadow = !isConstrained;
        roomsGroup.add(icuFrame);
        const icuMattress = new THREE.Mesh(
          new THREE.BoxGeometry(1.06, 0.16, 2.02),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.55 })
        );
        icuMattress.position.set(-9.6, 0.56, 4.8);
        roomsGroup.add(icuMattress);
        const icuPillow = new THREE.Mesh(
          new THREE.BoxGeometry(0.64, 0.12, 0.36),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 })
        );
        icuPillow.position.set(-9.6, 0.68, 5.58);
        roomsGroup.add(icuPillow);

        // Mechanical Ventilator Tower & ECG Vitals Monitor Beside ICU Bed
        const ventTower = new THREE.Mesh(
          new THREE.BoxGeometry(0.45, 1.25, 0.45),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 })
        );
        ventTower.position.set(-10.8, 0.63, 5.4);
        roomsGroup.add(ventTower);
        const ventScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.32, 0.22),
          new THREE.MeshBasicMaterial({ color: 0x0ea5e9 })
        );
        ventScreen.rotation.y = Math.PI / 2;
        ventScreen.position.set(-10.57, 1.05, 5.4);
        roomsGroup.add(ventScreen);

        const sharpsBin = new THREE.Mesh(
          new THREE.BoxGeometry(0.44, 0.72, 0.44),
          new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
        );
        sharpsBin.position.set(-7.6, 0.36, 4.8);
        roomsGroup.add(sharpsBin);
        [-4.2, -3.75].forEach((gx) => {
          const calCyl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.11, 0.11, 1.05, 12),
            new THREE.MeshStandardMaterial({ color: 0x06b6d4, metalness: 0.45, roughness: 0.25 })
          );
          calCyl.position.set(gx, 0.53, 7.1);
          roomsGroup.add(calCyl);
        });
      } else if (room.id === 'room_molecular_pcr') {
        // MD-ROOM-06 (x = 5.5, z = 4.8, width = 12.6): Expanded 7-Station Genetics & Sequencing Lab (+15 Pa West -> -15 Pa East)
        // West Pre-PCR Clean Zone (+15 Pa): DNA/RNA Extraction + NanoDrop/Qubit QC + Gradient PCR
        addBench(0.85, 3.65, 2.2, 1.15);
        addBench(0.90, 6.45, 1.9, 1.10);
        addBench(3.60, 6.45, 2.2, 1.15);
        // East Post-PCR Zone (-15 Pa): Symmetric 2x2 Layout (qPCR, NGS Sequencer, Sanger 8-Cap, Gel Electrophoresis)
        addBench(7.45, 3.45, 2.2, 1.15);
        addBench(10.25, 3.45, 2.2, 1.15);
        addBench(7.45, 6.45, 2.2, 1.15);
        addBench(10.25, 6.45, 2.2, 1.15);

        // Central Glass Partition Dividing Pre-PCR (+15 Pa) and Post-PCR (-15 Pa) with Pass-Through Window at x = 5.5
        const partDwarfN = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.85, 2.6),
          wallMat
        );
        partDwarfN.position.set(5.5, 0.425, 2.8);
        roomsGroup.add(partDwarfN);
        const partDwarfS = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.85, 2.6),
          wallMat
        );
        partDwarfS.position.set(5.5, 0.425, 6.8);
        roomsGroup.add(partDwarfS);
        const partGlass = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 0.55, 6.5),
          glassMat
        );
        partGlass.position.set(5.5, 1.12, 4.8);
        roomsGroup.add(partGlass);

        // Stainless Steel Interlocking Sample Pass-Through Hatch at Partition Center (x = 5.5, z = 4.8)
        const passPivot = new THREE.Group();
        passPivot.position.set(5.5, 0.82, 4.48);
        const passHatch = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.46, 0.64),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.72, roughness: 0.22 })
        );
        passHatch.position.set(0, 0.23, 0.32);
        passPivot.add(passHatch);
        roomsGroup.add(passPivot);
        const passGlow = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.08, 0.60),
          new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x06b6d4, emissiveIntensity: 1.2 })
        );
        passGlow.position.set(5.5, 1.34, 4.8);
        roomsGroup.add(passGlow);

        const pcrGreenMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 1.3 });
        const pcrGreenLed = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), pcrGreenMat);
        pcrGreenLed.position.set(5.5, 1.46, 4.46);
        roomsGroup.add(pcrGreenLed);
        const pcrRedMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.2 });
        const pcrRedLed = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), pcrRedMat);
        pcrRedLed.position.set(5.5, 1.46, 5.14);
        roomsGroup.add(pcrRedLed);
        airlockDoorsRef.current.push({
          slot: 'inner',
          pivot: passPivot,
          closedRotY: 0,
          openRotY: 0.9,
          greenLedMat: pcrGreenMat,
          redLedMat: pcrRedMat,
        });

        // 3D Interlocking Airlock Vestibule at Pre-PCR Entry (x = 2.3, z = 2.05)
        const airlockWallE = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.38, 1.15), wallMat);
        airlockWallE.position.set(3.2, 0.69, 2.05);
        roomsGroup.add(airlockWallE);
        const airlockWallW = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.38, 1.15), wallMat);
        airlockWallW.position.set(1.4, 0.69, 2.05);
        roomsGroup.add(airlockWallW);
        const airlockInnerGlass = new THREE.Mesh(
          new THREE.BoxGeometry(1.75, 1.34, 0.05),
          glassMat
        );
        airlockInnerGlass.position.set(2.3, 0.69, 2.62);
        roomsGroup.add(airlockInnerGlass);

        // Airlock Interlock Status Beacons & +15 Pa (Cyan) / -15 Pa (Violet) Differential Pressure Gauges
        const posGauge = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.05, 16),
          new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x06b6d4, emissiveIntensity: 1.1 })
        );
        posGauge.rotation.x = Math.PI / 2;
        posGauge.position.set(1.05, 1.15, 1.55);
        roomsGroup.add(posGauge);

        const negGauge = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.05, 16),
          new THREE.MeshStandardMaterial({ color: 0x8b5cf6, emissive: 0x8b5cf6, emissiveIntensity: 1.1 })
        );
        negGauge.rotation.z = Math.PI / 2;
        negGauge.position.set(5.64, 1.15, 2.45);
        roomsGroup.add(negGauge);

        // 254 nm UV-C Sterilization Light Bars Suspended Cleanly Above Each of the 4 Staggered Stations
        [
          { x: 0.85, z: 3.65 },
          { x: 3.45, z: 6.45 },
          { x: 7.55, z: 3.45 },
          { x: 10.15, z: 6.45 },
        ].forEach(({ x: ux, z: uz }) => {
          const uvcBar = new THREE.Mesh(
            new THREE.BoxGeometry(1.65, 0.06, 0.12),
            new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7c3aed, emissiveIntensity: 1.6 })
          );
          uvcBar.position.set(ux, 1.95, uz);
          roomsGroup.add(uvcBar);
        });

        // Glowing Unidirectional Workflow Floor Arrows Along Central Walkway (West +15 Pa -> Pass-Through -> East -15 Pa)
        const arrowMat = new THREE.MeshStandardMaterial({
          color: 0x10b981,
          emissive: 0x10b981,
          emissiveIntensity: 1.35,
        });
        [3.7, 4.55, 6.15, 7.0].forEach((ax) => {
          const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.02, 0.12), arrowMat);
          shaft.position.set(ax, 0.03, 4.9);
          roomsGroup.add(shaft);
          const tip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 3), arrowMat);
          tip.rotation.z = -Math.PI / 2;
          tip.position.set(ax + 0.30, 0.03, 4.9);
          roomsGroup.add(tip);
        });
      } else if (room.id === 'room_mb_sample_receiving') {
        // MB-ROOM-01: Reception Counter + Seated 3D Avatar + Open Sample Logbook + Laptop + UV Pass-Box
        addBench(-12.5, -4.4, 3.1, 0.95);
        const logbook = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.04, 0.34),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
        );
        logbook.position.set(-13.0, 0.95, -4.35);
        roomsGroup.add(logbook);
        const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.03, 0.30), new THREE.MeshStandardMaterial({ color: 0x334155 }));
        laptopBase.position.set(-11.8, 0.94, -4.35);
        roomsGroup.add(laptopBase);
        const laptopScreen = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.03), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
        laptopScreen.position.set(-11.8, 1.09, -4.50);
        laptopScreen.rotation.x = -0.15;
        roomsGroup.add(laptopScreen);
        const laptopDisp = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.22), new THREE.MeshBasicMaterial({ color: 0x14b8a6 }));
        laptopDisp.position.set(-11.8, 1.09, -4.48);
        roomsGroup.add(laptopDisp);
        addSeatedAvatar(-12.5, -5.3, 0xf8fafc, 1);
        addGlassIsoCabinet(-13.4, -7.8);
        // UV-C Receiving Pass-Box inside West wall alcove
        const rcvPass = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.56, 0.48), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.72 }));
        rcvPass.position.set(-11.2, 1.05, -2.55);
        roomsGroup.add(rcvPass);
      } else if (room.id === 'room_mb_documentation') {
        // MB-ROOM-02: Glass-front Cabinets with ISO Binders + Desks with Laptops & Seated Analyst
        addGlassIsoCabinet(-8.6, -7.8);
        addGlassIsoCabinet(-6.4, -7.8);
        addBench(-7.5, -5.0, 3.3, 1.0);
        [-8.3, -6.7].forEach((lx) => {
          const lBase = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.03, 0.30), new THREE.MeshStandardMaterial({ color: 0x334155 }));
          lBase.position.set(lx, 0.94, -4.95);
          roomsGroup.add(lBase);
          const lScr = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.24), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
          lScr.position.set(lx, 1.08, -5.12);
          roomsGroup.add(lScr);
        });
        addSeatedAvatar(-7.5, -5.9, 0xe2e8f0, 1);
      } else if (room.id === 'room_mb_media_prep') {
        // MB-ROOM-03: North Prep Bench + South Water Bath / Shaker Bench + Stainless Sink + Dust Hood
        addBench(-2.2, -7.1, 4.4, 1.15);
        addBench(-2.2, -4.2, 4.2, 1.05);
        addEpoxySink(0.05, 0.92, -4.2);
      } else if (room.id === 'room_mb_sterilization') {
        // MB-ROOM-04: Clean Media Autoclave (West Blue) vs. SEGREGATED Biohazard Waste Kill Autoclave (East Red) + Dry Heat 250C & BI Auto-Reader Bench
        addBench(3.5, -7.1, 4.6, 1.2);
        addBench(3.5, -4.2, 4.2, 1.1);
        addDuctedFumeCanopy(3.5, 0.92, -7.1, 4.0, 1.1, false, 0xf97316);
      } else if (room.id === 'room_mb_incubation') {
        // MB-ROOM-05: Bacterial (30-35C), Anaerobic, Fungal (20-25C) Incubators + Colony Counter, Zone Reader & Microscope
        addBench(9.2, -7.1, 4.4, 1.15);
        addBench(9.2, -4.2, 4.6, 1.05);
        // Dedicated 20-25 C Fungal Cooled Incubator Tower next to main Bacterial Incubator
        const fungInc = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.88, 0.58),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.28, metalness: 0.3 })
        );
        fungInc.position.set(10.7, 1.36, -7.1);
        roomsGroup.add(fungInc);
      } else if (room.id === 'room_mb_washing') {
        // MB-ROOM-06: Glassware Washer Bench + Deep Stainless Double Sink + Drying Racks
        addBench(14.2, -7.1, 3.2, 1.15);
        addBench(14.2, -4.2, 3.2, 1.05);
        addEpoxySink(14.8, 0.92, -4.2);
        // Slotted stainless drying rack
        const rack = new THREE.Mesh(
          new THREE.BoxGeometry(0.75, 0.52, 0.22),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
        );
        rack.position.set(13.2, 1.18, -4.2);
        roomsGroup.add(rack);
      } else if (room.id === 'room_mb_media_pouring') {
        // MB-ROOM-07: Grade A LAF Agar Pouring Bench + Petri Dish Stacks
        addBench(-12.2, 5.8, 3.4, 1.25);
        addBench(-12.2, 7.8, 3.0, 0.85);
      } else if (room.id === 'room_mb_water_testing') {
        // MB-ROOM-08: Filtration + LAL Endotoxin Bench + Type I LRW Water Bench + Sink
        addBench(-6.8, 4.5, 4.4, 1.15);
        addBench(-6.8, 7.2, 4.0, 1.05);
        addEpoxySink(-5.2, 0.92, 7.2);
      } else if (room.id === 'room_mb_mlt_testing') {
        // MB-ROOM-09: Class II BSC / LAF + MLT Filtration Bench + Air Sampler / Stomacher / Microbial ID Bench
        addBench(-1.1, 5.8, 4.2, 1.25);
        addBench(-1.1, 7.8, 4.6, 0.85);
      } else if (room.id === 'room_mb_black_zone') {
        // MB-ROOM-10: Street-Wear Lockers + Step-Over Bench + Hands-Free Sanitization Sink
        [3.1, 4.2].forEach((lx) => {
          const locker = new THREE.Mesh(
            new THREE.BoxGeometry(0.85, 1.48, 0.58),
            new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.3 })
          );
          locker.position.set(lx, 0.76, 8.2);
          roomsGroup.add(locker);
        });
        // Step-Over Transition Bench
        const stepBench = new THREE.Mesh(
          new THREE.BoxGeometry(2.6, 0.45, 0.55),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.2 })
        );
        stepBench.position.set(4.2, 0.24, 5.6);
        roomsGroup.add(stepBench);
        addBench(5.3, 4.1, 1.2, 0.75);
        addEpoxySink(5.3, 0.92, 4.1);
      } else if (room.id === 'room_mb_grey_zone') {
        // MB-ROOM-11: Sterile Tyvek Gowning Rack + Gloving Station + Step-Over Bench + Mirror
        const gownRack = new THREE.Mesh(
          new THREE.BoxGeometry(1.8, 1.52, 0.48),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.5, roughness: 0.25 })
        );
        gownRack.position.set(8.8, 0.78, 8.2);
        roomsGroup.add(gownRack);
        // Hanging Tyvek White Suits
        [-0.5, 0, 0.5].forEach((sx) => {
          const suit = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.95, 0.14),
            new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
          );
          suit.position.set(8.8 + sx, 0.85, 7.88);
          roomsGroup.add(suit);
        });
        const greyStepBench = new THREE.Mesh(
          new THREE.BoxGeometry(2.8, 0.45, 0.55),
          new THREE.MeshStandardMaterial({ color: 0x6366f1, metalness: 0.45, roughness: 0.25 })
        );
        greyStepBench.position.set(8.8, 0.24, 5.6);
        roomsGroup.add(greyStepBench);
      } else if (room.id === 'room_mb_white_zone') {
        // MB-ROOM-12: Grade A LAF & Steritest Clean Bench + Airborne Particle, Filter Integrity PUPSIT & Viable Sampler Bench (VHP cart in NE bay)
        addBench(14.0, 5.8, 4.2, 1.25);
        addBench(14.0, 7.9, 4.4, 0.95);
      } else {
        // Standard fallback rooms: single functional bench
        const benchW = Math.max(width * 0.6, 2.4);
        const benchD = 1.0;
        const benchH = 0.85;
        const benchBase = new THREE.Mesh(new THREE.BoxGeometry(benchW, benchH, benchD), benchMat);
        benchBase.position.set(x, benchH / 2, z - 0.4);
        benchBase.castShadow = true;
        benchBase.receiveShadow = true;
        roomsGroup.add(benchBase);

        const benchTop = new THREE.Mesh(new THREE.BoxGeometry(benchW + 0.1, 0.08, benchD + 0.1), benchTopMat);
        benchTop.position.set(x, benchH + 0.04, z - 0.4);
        benchTop.castShadow = true;
        roomsGroup.add(benchTop);
      }
    });

    // 8. BUILD AESTHETIC 3D EQUIPMENT PADS, DOTS, BEACONS, AND MODELS
    const facilitySpots = FACILITY_EQUIPMENT_LOCATIONS[laboratory.id] || [];
    const sharedPadGeo = new THREE.BoxGeometry(0.88, 0.06, 0.88);
    const sharedPadEdges = new THREE.EdgesGeometry(sharedPadGeo);
    const sharedMarkerGeo = new THREE.CircleGeometry(0.18, 16);
    sharedMarkerGeo.rotateX(-Math.PI / 2);
    const sharedRingGeo = new THREE.RingGeometry(0.24, 0.38, 16);
    sharedRingGeo.rotateX(-Math.PI / 2);

    facilitySpots.forEach((spot) => {
      const instObj = allInstruments.find((i) => i.id === spot.instrumentId);

      // Equipment Group
      const equipGroup = new THREE.Group();
      equipGroup.position.set(spot.x, spot.y, spot.z);
      equipGroup.visible = isInstrumentInIndustry(spot.instrumentId, selectedIndustryRef.current);
      roomsGroup.add(equipGroup);

      // A. High-Tech Beveled Equipment Base Pad
      const padMat = new THREE.MeshLambertMaterial({
        color: isDarkMode ? 0x1e293b : 0xf1f5f9,
      });
      const padMesh = new THREE.Mesh(sharedPadGeo, padMat);
      padMesh.position.set(0, 0.03, 0);
      padMesh.castShadow = !isConstrained;
      padMesh.receiveShadow = !isConstrained;
      padMesh.userData = { type: 'equipment', spot, instrument: instObj, dynamicMaterial: true };
      equipGroup.add(padMesh);

      // B. Glowing Border Lines on Pad
      const padLineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.7,
      });
      const outline = new THREE.LineSegments(sharedPadEdges, padLineMat);
      outline.position.set(0, 0.03, 0);
      equipGroup.add(outline);

      // C. Inner Center Dot / Marker Disc
      const markerMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.85,
      });
      const markerDisc = new THREE.Mesh(sharedMarkerGeo, markerMat);
      markerDisc.position.set(0, 0.065, 0);
      markerDisc.userData = { dynamicMaterial: true };
      equipGroup.add(markerDisc);

      // D. Pulsing Beacon Ring
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
      });
      const beaconRing = new THREE.Mesh(sharedRingGeo, ringMat);
      beaconRing.position.set(0, 0.068, 0);
      beaconRing.userData = { dynamicMaterial: true };
      equipGroup.add(beaconRing);

      // E. Stylized 3D Miniature Model on Top of Pad
      const modelGroup = new THREE.Group();
      modelGroup.position.set(0, 0.06, 0);
      equipGroup.add(modelGroup);

      if (spot.instrumentId === 'generic_hplc' || spot.instrumentId === 'generic_uhplc') {
        // Stacked liquid chromatography modules
        const modCount = spot.instrumentId === 'generic_uhplc' ? 4 : 3;
        for (let i = 0; i < modCount; i++) {
          const mod = new THREE.Mesh(
            new THREE.BoxGeometry(0.55, 0.16, 0.48),
            new THREE.MeshStandardMaterial({
              color: spot.instrumentId === 'generic_uhplc' ? 0x0284c7 : 0xe0f2fe,
              metalness: 0.4,
              roughness: 0.3,
            })
          );
          mod.position.set(0, 0.08 + i * 0.17, 0);
          mod.castShadow = true;
          modelGroup.add(mod);
        }
      } else if (spot.instrumentId === 'generic_gc') {
        // Gas Chromatograph with oven door and detector stack
        const gcMain = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, 0.45, 0.5),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.3, roughness: 0.3 })
        );
        gcMain.position.set(0, 0.23, 0);
        gcMain.castShadow = true;
        modelGroup.add(gcMain);

        const gcTower = new THREE.Mesh(
          new THREE.BoxGeometry(0.2, 0.2, 0.2),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.5, roughness: 0.2 })
        );
        gcTower.position.set(0.15, 0.52, -0.1);
        modelGroup.add(gcTower);
      } else if (spot.instrumentId === 'generic_analytical_balance') {
        // Analytical balance die-cast chassis + sloped touchscreen + 4-pillar glass draft shield + 316L pan
        const balBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.14, 0.56),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.2 })
        );
        balBase.position.set(0, 0.07, 0.02);
        balBase.castShadow = true;
        modelGroup.add(balBase);

        const balSlope = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.05, 0.18),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.4 })
        );
        balSlope.position.set(0, 0.10, 0.24);
        balSlope.rotation.x = -0.32;
        modelGroup.add(balSlope);

        const balScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.12), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        balScreen.position.set(0, 0.13, 0.24);
        balScreen.rotation.x = -Math.PI / 2 - 0.32;
        modelGroup.add(balScreen);

        const draftShield = new THREE.Mesh(
          new THREE.BoxGeometry(0.40, 0.36, 0.36),
          new THREE.MeshStandardMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.35,
            roughness: 0.08,
            depthWrite: false,
          })
        );
        draftShield.position.set(0, 0.32, -0.05);
        modelGroup.add(draftShield);

        const ceilingBar = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.03, 0.38),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3, metalness: 0.2 })
        );
        ceilingBar.position.set(0, 0.51, -0.05);
        modelGroup.add(ceilingBar);

        const pan = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.11, 0.02, 16),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.12 })
        );
        pan.position.set(0, 0.17, -0.05);
        modelGroup.add(pan);
      } else if (spot.instrumentId === 'generic_micro_balance') {
        // Ultra-Micro Balance (0.1 µg): Dual-nested draft shield + miniature titanium pan + isolated terminal
        const outerShield = new THREE.Mesh(
          new THREE.BoxGeometry(0.44, 0.38, 0.40),
          new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.32, roughness: 0.08, depthWrite: false })
        );
        outerShield.position.set(0, 0.20, -0.05);
        modelGroup.add(outerShield);

        // Inner micro-chamber
        const innerShield = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.24, 0.24),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35, roughness: 0.05, depthWrite: false })
        );
        innerShield.position.set(0, 0.15, -0.05);
        modelGroup.add(innerShield);

        // Miniature titanium mesh pan
        const microPan = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, 0.015, 16),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.95, roughness: 0.1 })
        );
        microPan.position.set(0, 0.12, -0.05);
        modelGroup.add(microPan);

        // Separated decoupled touchscreen terminal in front
        const microTerm = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.08, 0.20),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.4 })
        );
        microTerm.position.set(0, 0.04, 0.24);
        modelGroup.add(microTerm);

        const microLcd = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.12), new THREE.MeshBasicMaterial({ color: 0x06b6d4 }));
        microLcd.rotation.x = -Math.PI / 4;
        microLcd.position.set(0, 0.085, 0.24);
        modelGroup.add(microLcd);
      } else if (spot.instrumentId === 'generic_precision_top_loading_balance') {
        // Precision Top-Loading Balance (6.2 kg): Low-profile die-cast chassis + large rectangular 316L pan
        const topLoadBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.58, 0.20, 0.62),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3, metalness: 0.3 })
        );
        topLoadBase.position.set(0, 0.10, 0);
        topLoadBase.castShadow = true;
        modelGroup.add(topLoadBase);

        // Large rectangular stainless steel weighing pan (No glass draft shield needed)
        const largePan = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.03, 0.44),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.15, metalness: 0.9 })
        );
        largePan.position.set(0, 0.22, -0.06);
        largePan.castShadow = true;
        modelGroup.add(largePan);

        // Front display terminal with green SmartTrac bar
        const pbScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.08), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        pbScreen.rotation.x = -Math.PI / 5;
        pbScreen.position.set(0, 0.14, 0.25);
        modelGroup.add(pbScreen);
      } else if (spot.instrumentId === 'generic_moisture_analyzer_balance') {
        // Halogen Moisture Analyzer Balance: Lower 0.1 mg balance unit + upper circular halogen heating hood
        const maBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.52, 0.22, 0.56),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.35 })
        );
        maBase.position.set(0, 0.11, 0);
        maBase.castShadow = true;
        modelGroup.add(maBase);

        // Upper Halogen Heating Hood (Cylindrical hood dome)
        const hoodDome = new THREE.Mesh(
          new THREE.CylinderGeometry(0.20, 0.22, 0.24, 24),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.25, metalness: 0.5 })
        );
        hoodDome.position.set(0, 0.35, -0.06);
        hoodDome.castShadow = true;
        modelGroup.add(hoodDome);

        // Glowing halogen ring glow inside
        const halogenGlow = new THREE.Mesh(
          new THREE.TorusGeometry(0.12, 0.018, 12, 24),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 2.0 })
        );
        halogenGlow.rotation.x = Math.PI / 2;
        halogenGlow.position.set(0, 0.27, -0.06);
        modelGroup.add(halogenGlow);

        // Color touchscreen front UI
        const maLcd = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.11), new THREE.MeshBasicMaterial({ color: 0x0284c7 }));
        maLcd.rotation.x = -Math.PI / 4.5;
        maLcd.position.set(0, 0.15, 0.22);
        modelGroup.add(maLcd);
      } else if (spot.instrumentId === 'generic_gravimetric_diluter') {
        // Automated Gravimetric Diluter: Analytical EMFC base + overhead powder dosing turret + side solvent pump & bottle
        const gdBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.44, 0.14, 0.48),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.2 })
        );
        gdBase.position.set(-0.10, 0.07, 0);
        gdBase.castShadow = true;
        modelGroup.add(gdBase);

        const gdChamber = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.34, 0.34),
          new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.34, depthWrite: false })
        );
        gdChamber.position.set(-0.10, 0.31, -0.03);
        modelGroup.add(gdChamber);

        const powderHead = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.045, 0.18, 16),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.4 })
        );
        powderHead.position.set(-0.10, 0.57, -0.03);
        modelGroup.add(powderHead);

        const sidePump = new THREE.Mesh(
          new THREE.BoxGeometry(0.20, 0.28, 0.26),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.3 })
        );
        sidePump.position.set(0.24, 0.14, -0.02);
        modelGroup.add(sidePump);

        const bottle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.065, 0.065, 0.18, 16),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
        );
        bottle.position.set(0.24, 0.37, -0.02);
        modelGroup.add(bottle);

        const gdScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        gdScreen.rotation.x = -Math.PI / 4;
        gdScreen.position.set(-0.10, 0.12, 0.21);
        modelGroup.add(gdScreen);
      } else if (spot.instrumentId === 'generic_calibration_weights') {
        // OIML E1/E2 Reference Calibration Weight Set: Open anodized aluminum metrology case + knob weights
        const caseBottom = new THREE.Mesh(
          new THREE.BoxGeometry(0.56, 0.10, 0.38),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 })
        );
        caseBottom.position.set(-0.04, 0.05, 0.04);
        caseBottom.castShadow = true;
        modelGroup.add(caseBottom);

        const caseLid = new THREE.Mesh(
          new THREE.BoxGeometry(0.56, 0.34, 0.04),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.8 })
        );
        caseLid.position.set(-0.04, 0.24, -0.15);
        caseLid.rotation.x = -0.18;
        modelGroup.add(caseLid);

        // Row of mirror-polished cylindrical weights
        [-0.20, -0.08, 0.03, 0.12].forEach((wx, i) => {
          const wHeight = 0.14 - i * 0.022;
          const wRad = 0.045 - i * 0.006;
          const wt = new THREE.Mesh(
            new THREE.CylinderGeometry(wRad, wRad, wHeight, 16),
            new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.08 })
          );
          wt.position.set(wx, 0.10 + wHeight / 2, 0.0);
          modelGroup.add(wt);
        });

        // Digital buoyancy barometer module next to case
        const envMini = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.06, 0.20),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 })
        );
        envMini.position.set(0.34, 0.03, 0.05);
        modelGroup.add(envMini);
      } else if (spot.instrumentId === 'generic_dissolution') {
        // Dissolution apparatus with vessels
        const head = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, 0.15, 0.45),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.5, roughness: 0.3 })
        );
        head.position.set(0, 0.48, 0);
        modelGroup.add(head);

        const bath = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, 0.3, 0.45),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.48 })
        );
        bath.position.set(0, 0.15, 0);
        modelGroup.add(bath);
      } else if (spot.instrumentId === 'generic_fume_hood') {
        // Chemical fume hood enclosure with glass sash and aerodynamic top
        const hoodCabinet = new THREE.Mesh(
          new THREE.BoxGeometry(0.78, 0.62, 0.62),
          new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x334155 : 0xe2e8f0, roughness: 0.3, metalness: 0.3 })
        );
        hoodCabinet.position.set(0, 0.31, 0);
        hoodCabinet.castShadow = true;
        modelGroup.add(hoodCabinet);

        const sashGlass = new THREE.Mesh(
          new THREE.BoxGeometry(0.72, 0.34, 0.04),
          new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.3, depthWrite: false })
        );
        sashGlass.position.set(0, 0.36, 0.29);
        modelGroup.add(sashGlass);
      } else if (spot.instrumentId === 'generic_rotary_evaporator') {
        // Rotary evaporator with heating bath, diagonal motor, and spiral condenser
        const bathBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.15, 0.15, 20),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.4 })
        );
        bathBase.position.set(-0.16, 0.08, 0);
        bathBase.castShadow = true;
        modelGroup.add(bathBase);

        const glassCondenser = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.48, 16),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.35, depthWrite: false })
        );
        glassCondenser.position.set(0.16, 0.28, 0);
        modelGroup.add(glassCondenser);
      } else if (spot.instrumentId === 'generic_centrifuge') {
        // High-speed refrigerated centrifuge with aerodynamic domed lid
        const cfChassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.66, 0.28, 0.6),
          new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0xf1f5f9, roughness: 0.2, metalness: 0.4 })
        );
        cfChassis.position.set(0, 0.14, 0);
        cfChassis.castShadow = true;
        modelGroup.add(cfChassis);

        const domeCap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.24, 0.26, 0.07, 24),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.5 })
        );
        domeCap.position.set(0, 0.3, -0.05);
        modelGroup.add(domeCap);
      } else if (spot.instrumentId === 'generic_ultrasonic_bath') {
        // Ultrasonic sonicator bath with stainless tank
        const bathBox = new THREE.Mesh(
          new THREE.BoxGeometry(0.62, 0.32, 0.44),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.8 })
        );
        bathBox.position.set(0, 0.16, 0);
        bathBox.castShadow = true;
        modelGroup.add(bathBox);

        const innerTank = new THREE.Mesh(
          new THREE.BoxGeometry(0.5, 0.06, 0.34),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.2, metalness: 0.4 })
        );
        innerTank.position.set(0, 0.31, 0);
        modelGroup.add(innerTank);
      } else if (spot.instrumentId === 'generic_spe_manifold') {
        // SPE vacuum manifold clear glass block with top stopcock cover
        const speGlass = new THREE.Mesh(
          new THREE.BoxGeometry(0.5, 0.26, 0.36),
          new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.32, depthWrite: false })
        );
        speGlass.position.set(0, 0.13, 0);
        modelGroup.add(speGlass);

        const speTop = new THREE.Mesh(
          new THREE.BoxGeometry(0.54, 0.06, 0.4),
          new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.2, metalness: 0.4 })
        );
        speTop.position.set(0, 0.29, 0);
        modelGroup.add(speTop);
      } else if (spot.instrumentId === 'generic_vortex_mixer') {
        // Vortex mixer base with concave rubber cup head
        const vortexBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.22, 0.36),
          new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x0f172a : 0x475569, roughness: 0.4, metalness: 0.6 })
        );
        vortexBody.position.set(0, 0.11, 0);
        vortexBody.castShadow = true;
        modelGroup.add(vortexBody);

        const rubberCup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.06, 0.09, 16),
          new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.8, metalness: 0.1 })
        );
        rubberCup.position.set(0, 0.26, 0);
        modelGroup.add(rubberCup);
      } else if (spot.instrumentId === 'generic_magnetic_stirrer') {
        // Digital Hotplate Magnetic Stirrer with ceramic plate, beaker & Pt1000 sensor
        const stirrerBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.52, 0.14, 0.54),
          new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0xe2e8f0, roughness: 0.3, metalness: 0.3 })
        );
        stirrerBase.position.set(0, 0.07, 0);
        stirrerBase.castShadow = true;
        modelGroup.add(stirrerBase);

        const ceramicPlate = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.03, 0.46),
          new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.1 })
        );
        ceramicPlate.position.set(0, 0.155, 0.02);
        ceramicPlate.castShadow = true;
        modelGroup.add(ceramicPlate);

        // Glass beaker with solution
        const beaker = new THREE.Mesh(
          new THREE.CylinderGeometry(0.12, 0.12, 0.22, 16),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false })
        );
        beaker.position.set(0, 0.28, 0.02);
        modelGroup.add(beaker);

        // Vertical stainless rod with Pt1000 probe
        const standRod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.012, 0.44, 12),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.2 })
        );
        standRod.position.set(0.18, 0.32, -0.16);
        modelGroup.add(standRod);

        const probeArm = new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 0.02, 0.02),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.4, roughness: 0.3 })
        );
        probeArm.position.set(0.1, 0.44, -0.07);
        modelGroup.add(probeArm);
      } else if (spot.instrumentId === 'generic_solvent_filtration') {
        // Vacuum Solvent Filtration Assembly: Erlenmeyer flask, fritted base, funnel & clamp
        const filterFlask = new THREE.Mesh(
          new THREE.CylinderGeometry(0.07, 0.22, 0.30, 20),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false })
        );
        filterFlask.position.set(0, 0.15, 0);
        filterFlask.castShadow = true;
        modelGroup.add(filterFlask);

        const frittedBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.10, 0.10, 0.06, 20),
          new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.6, roughness: 0.2 })
        );
        frittedBase.position.set(0, 0.33, 0);
        modelGroup.add(frittedBase);

        const filterFunnel = new THREE.Mesh(
          new THREE.CylinderGeometry(0.12, 0.09, 0.22, 20),
          new THREE.MeshStandardMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false })
        );
        filterFunnel.position.set(0, 0.47, 0);
        modelGroup.add(filterFunnel);
      } else if (spot.instrumentId === 'generic_bottle_top_dispenser') {
        // Bottle-Top Dispenser: Amber GL45 reagent bottle + dispensing tower & spout
        const amberBottle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.16, 0.32, 20),
          new THREE.MeshPhysicalMaterial({ color: 0x78350f, transparent: true, opacity: 0.75, roughness: 0.2 })
        );
        amberBottle.position.set(0, 0.16, 0);
        amberBottle.castShadow = true;
        modelGroup.add(amberBottle);

        const dispenserHead = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.24, 0.18),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.3, roughness: 0.3 })
        );
        dispenserHead.position.set(0, 0.44, 0);
        dispenserHead.castShadow = true;
        modelGroup.add(dispenserHead);

        const dischargeSpout = new THREE.Mesh(
          new THREE.CylinderGeometry(0.016, 0.016, 0.18, 12),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.2, roughness: 0.4 })
        );
        dischargeSpout.rotation.z = Math.PI / 4;
        dischargeSpout.position.set(0.14, 0.40, 0);
        modelGroup.add(dischargeSpout);

        const plungerButton = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05, 0.05, 0.04, 16),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.4, roughness: 0.2 })
        );
        plungerButton.position.set(0, 0.58, 0);
        modelGroup.add(plungerButton);
      } else if (spot.instrumentId === 'generic_ultrapure_water') {
        // Type 1 Ultrapure Water System tower with digital display, UV chamber, and dispensing arm
        const waterChassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.52, 0.44),
          new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x1e293b : 0xf8fafc, roughness: 0.2, metalness: 0.3 })
        );
        waterChassis.position.set(0, 0.26, 0);
        waterChassis.castShadow = true;
        modelGroup.add(waterChassis);

        const screen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.20, 0.14),
          new THREE.MeshBasicMaterial({ color: 0x0284c7 })
        );
        screen.position.set(-0.06, 0.35, 0.225);
        modelGroup.add(screen);

        const uvTube = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.035, 0.28, 16),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.8, roughness: 0.2 })
        );
        uvTube.position.set(0.14, 0.32, 0.12);
        modelGroup.add(uvTube);

        // Articulated dispensing arm + POU bell
        const armPost = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.012, 0.32, 12),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.2 })
        );
        armPost.position.set(0.22, 0.22, -0.08);
        modelGroup.add(armPost);

        const nozzleBell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.025, 0.012, 0.06, 16),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.35, depthWrite: false })
        );
        nozzleBell.position.set(0.22, 0.12, 0.08);
        modelGroup.add(nozzleBell);
      } else if (spot.instrumentId === 'generic_glassware_washer') {
        // Automatic Glassware Washer: 316L stainless cabinet with glass door & top digital panel
        const washerBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.66, 0.58, 0.60),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.85 })
        );
        washerBody.position.set(0, 0.29, 0);
        washerBody.castShadow = true;
        modelGroup.add(washerBody);

        const glassDoor = new THREE.Mesh(
          new THREE.BoxGeometry(0.52, 0.38, 0.02),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.32, roughness: 0.1, depthWrite: false })
        );
        glassDoor.position.set(0, 0.25, 0.305);
        modelGroup.add(glassDoor);

        const topControlBar = new THREE.Mesh(
          new THREE.BoxGeometry(0.58, 0.08, 0.02),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.5 })
        );
        topControlBar.position.set(0, 0.51, 0.305);
        modelGroup.add(topControlBar);

        const displayLed = new THREE.Mesh(
          new THREE.PlaneGeometry(0.16, 0.04),
          new THREE.MeshBasicMaterial({ color: 0x10b981 })
        );
        displayLed.position.set(-0.12, 0.51, 0.318);
        modelGroup.add(displayLed);
      } else if (spot.instrumentId === 'generic_karl_fischer_titrator') {
        // Karl Fischer Titrator: Main console, titration stand, glass vessel, double platinum pin electrode, burette syringe
        const kfBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.28, 0.34),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.2 })
        );
        kfBody.position.set(-0.1, 0.14, 0);
        kfBody.castShadow = true;
        modelGroup.add(kfBody);

        // Touchscreen
        const kfScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.14), new THREE.MeshBasicMaterial({ color: 0x0284c7 }));
        kfScreen.position.set(-0.1, 0.16, 0.175);
        modelGroup.add(kfScreen);

        // Titration Stand & Glass Titration Cell
        const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.26), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4 }));
        standBase.position.set(0.18, 0.02, 0);
        modelGroup.add(standBase);

        const glassCell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.18, 16),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false })
        );
        glassCell.position.set(0.18, 0.13, 0);
        modelGroup.add(glassCell);

        // Brown iodine reagent liquid in cell
        const liquidMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.076, 0.076, 0.08, 16),
          new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.2 })
        );
        liquidMesh.position.set(0.18, 0.08, 0);
        modelGroup.add(liquidMesh);

        // Desiccant tube (Drying tube) with silica gel
        const dryingTube = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.02, 0.14, 12),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 })
        );
        dryingTube.position.set(0.22, 0.26, -0.06);
        modelGroup.add(dryingTube);

        // Burette glass cylinder atop the unit
        const glassBurette = new THREE.Mesh(
          new THREE.CylinderGeometry(0.028, 0.028, 0.22, 16),
          new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false })
        );
        glassBurette.position.set(-0.16, 0.38, -0.06);
        modelGroup.add(glassBurette);
      } else if (spot.instrumentId === 'generic_kf_oven') {
        // KF Headspace Oven: High-temp heating chamber + circular autosampler carousel with headspace vials
        const ovenChassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.50, 0.32, 0.40),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.4 })
        );
        ovenChassis.position.set(-0.06, 0.16, 0);
        ovenChassis.castShadow = true;
        modelGroup.add(ovenChassis);

        // Oven Heating Block (Aluminium core)
        const heatBlock = new THREE.Mesh(
          new THREE.CylinderGeometry(0.09, 0.09, 0.18, 16),
          new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.6 })
        );
        heatBlock.position.set(-0.14, 0.28, 0);
        modelGroup.add(heatBlock);

        // Rotary Vial Carousel Plate
        const carouselPlate = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.16, 0.025, 24),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.8 })
        );
        carouselPlate.position.set(0.18, 0.18, 0);
        modelGroup.add(carouselPlate);

        // Miniature Headspace Vials in carousel
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2;
          const vial = new THREE.Mesh(
            new THREE.CylinderGeometry(0.02, 0.02, 0.07, 10),
            new THREE.MeshStandardMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.35, depthWrite: false })
          );
          vial.position.set(0.18 + Math.cos(angle) * 0.11, 0.22, Math.sin(angle) * 0.11);
          modelGroup.add(vial);
        }
      } else if (spot.instrumentId === 'generic_potentiometric_titrator') {
        // Multi-Channel Potentiometric Titrator: Large touchscreen base + burette tower + pH glass combination electrode
        const mainBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.44, 0.26, 0.36),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.15 })
        );
        mainBase.position.set(-0.08, 0.13, 0);
        mainBase.castShadow = true;
        modelGroup.add(mainBase);

        // Angled Color Screen
        const touchScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.14), new THREE.MeshBasicMaterial({ color: 0x0ea5e9 }));
        touchScreen.position.set(-0.08, 0.15, 0.185);
        modelGroup.add(touchScreen);

        // Dual Burette Drive towers
        const burette1 = new THREE.Mesh(
          new THREE.CylinderGeometry(0.025, 0.025, 0.24, 16),
          new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false })
        );
        burette1.position.set(-0.16, 0.38, -0.06);
        modelGroup.add(burette1);

        const burette2 = new THREE.Mesh(
          new THREE.CylinderGeometry(0.025, 0.025, 0.24, 16),
          new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false })
        );
        burette2.position.set(-0.06, 0.38, -0.06);
        modelGroup.add(burette2);

        // Titration Beaker on Magnetic Stirrer
        const titBeaker = new THREE.Mesh(
          new THREE.CylinderGeometry(0.07, 0.07, 0.16, 16),
          new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.45, depthWrite: false })
        );
        titBeaker.position.set(0.20, 0.10, 0);
        modelGroup.add(titBeaker);

        // pH Electrode Probe in beaker
        const phProbe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.008, 0.20, 10),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.2, metalness: 0.3 })
        );
        phProbe.position.set(0.20, 0.16, 0);
        modelGroup.add(phProbe);
      } else if (spot.instrumentId === 'generic_photometric_titrator') {
        // Photometric & Turbidimetric Titration Station: Spectro-probe with fiber optic cable & colored LED array
        const photoChassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.26, 0.36),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.4 })
        );
        photoChassis.position.set(-0.08, 0.13, 0);
        photoChassis.castShadow = true;
        modelGroup.add(photoChassis);

        const photoScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.13), new THREE.MeshBasicMaterial({ color: 0x6366f1 }));
        photoScreen.position.set(-0.08, 0.15, 0.185);
        modelGroup.add(photoScreen);

        // Stainless Titration Stand with Optical Probe Arm
        const optBeaker = new THREE.Mesh(
          new THREE.CylinderGeometry(0.075, 0.075, 0.16, 16),
          new THREE.MeshStandardMaterial({ color: 0xc7d2fe, transparent: true, opacity: 0.45, depthWrite: false })
        );
        optBeaker.position.set(0.19, 0.10, 0);
        modelGroup.add(optBeaker);

        // Solid-state optical sensor immersed in beaker with mirrored tip
        const photoSensor = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.012, 0.20, 12),
          new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.1, metalness: 0.8 })
        );
        photoSensor.position.set(0.19, 0.16, 0);
        modelGroup.add(photoSensor);
      } else if (spot.instrumentId === 'generic_conductometric_titrator') {
        // Conductometric Titration Station: 4-electrode platinum conductivity cell + high-accuracy temperature compensator
        const condChassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.40, 0.24, 0.34),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.2, metalness: 0.3 })
        );
        condChassis.position.set(-0.08, 0.12, 0);
        condChassis.castShadow = true;
        modelGroup.add(condChassis);

        const condScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.12), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        condScreen.position.set(-0.08, 0.14, 0.175);
        modelGroup.add(condScreen);

        // Glass conductivity cell with 4 platinum rings
        const condCell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.065, 0.065, 0.15, 16),
          new THREE.MeshStandardMaterial({ color: 0xa7f3d0, transparent: true, opacity: 0.45, depthWrite: false })
        );
        condCell.position.set(0.18, 0.10, 0);
        modelGroup.add(condCell);

        const condProbe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.01, 0.01, 0.18, 12),
          new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.2, metalness: 0.6 })
        );
        condProbe.position.set(0.18, 0.15, 0);
        modelGroup.add(condProbe);
      } else if (spot.instrumentId === 'generic_digital_burette') {
        // Digital Electronic Burette: Direct-mount motorized dispenser atop amber reagent bottle
        const ambBottle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.10, 0.11, 0.26, 20),
          new THREE.MeshPhysicalMaterial({ color: 0x78350f, transparent: true, opacity: 0.85, roughness: 0.15 })
        );
        ambBottle.position.set(0, 0.13, 0);
        ambBottle.castShadow = true;
        modelGroup.add(ambBottle);

        // Digital Electronic Dispensing Head
        const buretteHead = new THREE.Mesh(
          new THREE.BoxGeometry(0.20, 0.18, 0.16),
          new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3, metalness: 0.3 })
        );
        buretteHead.position.set(0, 0.35, 0);
        modelGroup.add(buretteHead);

        // LCD digital volume display
        const lcdScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.04), new THREE.MeshBasicMaterial({ color: 0x93c5fd }));
        lcdScreen.position.set(0, 0.36, 0.085);
        modelGroup.add(lcdScreen);

        // Precision delivery spout
        const spoutTube = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.008, 0.16, 10),
          new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.1 })
        );
        spoutTube.rotation.z = Math.PI / 3;
        spoutTube.position.set(0.10, 0.30, 0);
        modelGroup.add(spoutTube);
      } else if (spot.instrumentId === 'generic_ph_meter') {
        // Research pH/mV/ORP Meter: Sloped console + OLED display + articulated arm + beaker + glass probe + 3 NIST buffer bottles
        const meterRear = new THREE.Mesh(
          new THREE.BoxGeometry(0.30, 0.14, 0.22),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.15 })
        );
        meterRear.position.set(-0.15, 0.07, -0.02);
        meterRear.castShadow = true;
        modelGroup.add(meterRear);

        const phLcd = new THREE.Mesh(
          new THREE.PlaneGeometry(0.22, 0.12),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        phLcd.rotation.x = -Math.PI / 3.2;
        phLcd.position.set(-0.15, 0.12, 0.08);
        modelGroup.add(phLcd);

        // Electrode stand post + articulated arm
        const standPost = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.012, 0.30, 10),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2 })
        );
        standPost.position.set(0.16, 0.15, -0.08);
        modelGroup.add(standPost);

        const armClip = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.03, 0.05),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
        );
        armClip.position.set(0.16, 0.27, 0.0);
        modelGroup.add(armClip);

        // Glass beaker + lithia glass pH electrode dipping inside
        const phBeaker = new THREE.Mesh(
          new THREE.CylinderGeometry(0.07, 0.065, 0.13, 16),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.35, depthWrite: false })
        );
        phBeaker.position.set(0.16, 0.065, 0.04);
        modelGroup.add(phBeaker);

        const phProbe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.011, 0.011, 0.22, 10),
          new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.15, metalness: 0.3 })
        );
        phProbe.position.set(0.16, 0.17, 0.04);
        modelGroup.add(phProbe);

        // Color-coded NIST Buffer bottles (pH 4 Red, 7 Yellow, 10 Blue)
        [
          { col: 0xef4444, bx: 0.29, bz: -0.14 },
          { col: 0xf59e0b, bx: 0.33, bz: -0.05 },
          { col: 0x0284c7, bx: 0.31, bz: 0.04 },
        ].forEach((b) => {
          const btl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.024, 0.024, 0.09, 10),
            new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
          );
          btl.position.set(b.bx, 0.045, b.bz);
          modelGroup.add(btl);
          const cap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.014, 0.014, 0.02, 10),
            new THREE.MeshStandardMaterial({ color: b.col })
          );
          cap.position.set(b.bx, 0.10, b.bz);
          modelGroup.add(cap);
        });
      } else if (spot.instrumentId === 'generic_conductivity_meter') {
        // Pharmaceutical Conductivity/Resistivity Meter: Console + Emerald Screen + Sealed Zero-CO2 WFI Flow Cell + 4-Pole KCl Beaker
        const condRear = new THREE.Mesh(
          new THREE.BoxGeometry(0.30, 0.14, 0.22),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.18 })
        );
        condRear.position.set(-0.16, 0.07, -0.02);
        condRear.castShadow = true;
        modelGroup.add(condRear);

        const condLcd = new THREE.Mesh(
          new THREE.PlaneGeometry(0.22, 0.12),
          new THREE.MeshBasicMaterial({ color: 0x10b981 })
        );
        condLcd.rotation.x = -Math.PI / 3.2;
        condLcd.position.set(-0.16, 0.12, 0.08);
        modelGroup.add(condLcd);

        // Sealed WFI Titanium/Glass Flow Chamber on clamp tower
        const flowTower = new THREE.Mesh(
          new THREE.CylinderGeometry(0.048, 0.048, 0.22, 16),
          new THREE.MeshStandardMaterial({ color: 0xd1fae5, transparent: true, opacity: 0.45, depthWrite: false })
        );
        flowTower.position.set(0.14, 0.16, -0.02);
        modelGroup.add(flowTower);

        const tiCore = new THREE.Mesh(
          new THREE.CylinderGeometry(0.016, 0.016, 0.28, 12),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.92, roughness: 0.15 })
        );
        tiCore.position.set(0.14, 0.18, -0.02);
        modelGroup.add(tiCore);

        // Secondary 4-Pole cell in NIST 1413 KCl beaker
        const kclCup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.052, 0.11, 14),
          new THREE.MeshPhysicalMaterial({ color: 0xa7f3d0, transparent: true, opacity: 0.48 })
        );
        kclCup.position.set(0.29, 0.055, 0.06);
        modelGroup.add(kclCup);
      } else if (spot.instrumentId === 'generic_ise_meter') {
        // Ion-Selective Electrode (ISE) Analyzer: Dual-BNC Console + Non-Heating Stirrer + Dual LaF3/Ref Probes + Rack & TISAB
        const iseBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.30, 0.15, 0.22),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.15 })
        );
        iseBody.position.set(-0.18, 0.075, -0.02);
        iseBody.castShadow = true;
        modelGroup.add(iseBody);

        const iseLcd = new THREE.Mesh(
          new THREE.PlaneGeometry(0.22, 0.12),
          new THREE.MeshBasicMaterial({ color: 0x818cf8 })
        );
        iseLcd.rotation.x = -Math.PI / 3.2;
        iseLcd.position.set(-0.18, 0.125, 0.08);
        modelGroup.add(iseLcd);

        // Non-heating Magnetic Stirrer stand beside meter
        const stirBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.20, 0.045, 0.20),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3 })
        );
        stirBase.position.set(0.11, 0.022, 0.0);
        modelGroup.add(stirBase);

        const iseBeaker = new THREE.Mesh(
          new THREE.CylinderGeometry(0.07, 0.068, 0.13, 16),
          new THREE.MeshStandardMaterial({ color: 0xe0e7ff, transparent: true, opacity: 0.45, depthWrite: false })
        );
        iseBeaker.position.set(0.11, 0.11, 0.0);
        modelGroup.add(iseBeaker);

        // Dual probes (LaF3 solid-state + Sleeve Double-Junction Ref)
        const crystalRod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.010, 0.010, 0.21, 10),
          new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.25 })
        );
        crystalRod.position.set(0.085, 0.18, 0.0);
        modelGroup.add(crystalRod);

        const refRod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.010, 0.010, 0.21, 10),
          new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.25 })
        );
        refRod.position.set(0.135, 0.18, 0.0);
        modelGroup.add(refRod);

        // Side Electrode Rack & TISAB II Reagent Bottle
        const rack = new THREE.Mesh(
          new THREE.BoxGeometry(0.10, 0.20, 0.14),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 })
        );
        rack.position.set(0.30, 0.10, -0.06);
        modelGroup.add(rack);

        const tisab = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.032, 0.10, 12),
          new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.3 })
        );
        tisab.position.set(0.30, 0.05, 0.11);
        modelGroup.add(tisab);
      } else if (spot.instrumentId === 'generic_toc_analyzer') {
        // TOC Analyzer: Vertical Main Tower + OLED Display + Glowing 185/254nm UV Quartz Window + Left Reagent Bottles + Right Vial Carousel
        const tocTower = new THREE.Mesh(
          new THREE.BoxGeometry(0.34, 0.34, 0.26),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.15 })
        );
        tocTower.position.set(-0.04, 0.17, -0.02);
        tocTower.castShadow = true;
        modelGroup.add(tocTower);

        const tocTop = new THREE.Mesh(
          new THREE.BoxGeometry(0.35, 0.025, 0.27),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 })
        );
        tocTop.position.set(-0.04, 0.35, -0.02);
        modelGroup.add(tocTop);

        const tocScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.18, 0.10),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        tocScreen.position.set(-0.09, 0.25, 0.115);
        modelGroup.add(tocScreen);

        // Glowing actinic UV 185/254nm Quartz Reactor Chamber window
        const uvBox = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 0.15, 0.06),
          new THREE.MeshStandardMaterial({ color: 0xa5f3fc, emissive: 0x0ea5e9, emissiveIntensity: 1.5 })
        );
        uvBox.position.set(0.06, 0.21, 0.11);
        modelGroup.add(uvBox);

        // Left Reagent Bottles (H3PO4 Blue + Amber Persulfate)
        [
          { z: -0.04, col: 0x0284c7 },
          { z: 0.06, col: 0x92400e },
        ].forEach((rb) => {
          const btl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.032, 0.032, 0.11, 12),
            new THREE.MeshStandardMaterial({ color: rb.col, roughness: 0.25 })
          );
          btl.position.set(-0.27, 0.055, rb.z);
          modelGroup.add(btl);
        });

        // Right 12-vial Rotary Autosampler Deck
        const carouselDeck = new THREE.Mesh(
          new THREE.CylinderGeometry(0.10, 0.10, 0.04, 18),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 })
        );
        carouselDeck.position.set(0.24, 0.02, 0.02);
        modelGroup.add(carouselDeck);

        for (let vi = 0; vi < 6; vi++) {
          const ang = (vi / 6) * Math.PI * 2;
          const vial = new THREE.Mesh(
            new THREE.CylinderGeometry(0.013, 0.013, 0.06, 8),
            new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.65 })
          );
          vial.position.set(0.24 + Math.cos(ang) * 0.068, 0.065, 0.02 + Math.sin(ang) * 0.068);
          modelGroup.add(vial);
        }
      } else if (spot.instrumentId === 'generic_dissolved_oxygen_meter') {
        // Optical LDO / BOD Meter: Sloped Teal Console + Probe Stand Arm + LDO Probe inside 300 mL BOD Bottle + Standby Clark Probe
        const doConsole = new THREE.Mesh(
          new THREE.BoxGeometry(0.30, 0.14, 0.21),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.14 })
        );
        doConsole.position.set(-0.18, 0.07, 0.0);
        doConsole.castShadow = true;
        modelGroup.add(doConsole);

        const doScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.21, 0.11),
          new THREE.MeshBasicMaterial({ color: 0x2dd4bf })
        );
        doScreen.rotation.x = -Math.PI / 3.2;
        doScreen.position.set(-0.18, 0.12, 0.09);
        modelGroup.add(doScreen);

        // Stand + Arm over 300 mL Glass BOD Bottle
        const bodPost = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.012, 0.32, 10),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 })
        );
        bodPost.position.set(0.04, 0.16, -0.06);
        modelGroup.add(bodPost);

        const bodArm = new THREE.Mesh(
          new THREE.BoxGeometry(0.11, 0.02, 0.025),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 })
        );
        bodArm.position.set(0.08, 0.30, -0.02);
        modelGroup.add(bodArm);

        const bodBottle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.056, 0.056, 0.14, 16),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, depthWrite: false })
        );
        bodBottle.position.set(0.12, 0.07, 0.02);
        modelGroup.add(bodBottle);

        const ldoProbe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.012, 0.22, 10),
          new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.25, metalness: 0.5 })
        );
        ldoProbe.position.set(0.12, 0.19, 0.02);
        modelGroup.add(ldoProbe);

        // Glowing blue LED excitation tip inside BOD bottle
        const ldoGlow = new THREE.Mesh(
          new THREE.SphereGeometry(0.016, 10, 10),
          new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x2563eb, emissiveIntensity: 1.8 })
        );
        ldoGlow.position.set(0.12, 0.08, 0.02);
        modelGroup.add(ldoGlow);

        // Secondary Clark Probe hydration sleeve on right
        const clarkRack = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.032, 0.12, 12),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.55 })
        );
        clarkRack.position.set(0.28, 0.06, 0.02);
        modelGroup.add(clarkRack);
      } else if (spot.instrumentId === 'generic_thermostatic_water_bath') {
        // Precision Circulating 25.0 C Water Bath: 316L Stainless Tank + Translucent Blue Water + Top PID Circulator Bridge + Open Gable Lid + NIST Buffer Bottles
        const bathBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.52, 0.20, 0.34),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.18 })
        );
        bathBody.position.set(0, 0.10, 0);
        bathBody.castShadow = true;
        modelGroup.add(bathBody);

        const bathWater = new THREE.Mesh(
          new THREE.BoxGeometry(0.44, 0.04, 0.27),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, depthWrite: false })
        );
        bathWater.position.set(0.02, 0.19, 0);
        modelGroup.add(bathWater);

        // Top PID Immersion Circulator Head on Left Edge
        const circHead = new THREE.Mesh(
          new THREE.BoxGeometry(0.13, 0.14, 0.22),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 })
        );
        circHead.position.set(-0.17, 0.26, -0.02);
        modelGroup.add(circHead);

        const pidDisplay = new THREE.Mesh(
          new THREE.PlaneGeometry(0.10, 0.08),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        pidDisplay.position.set(-0.17, 0.27, 0.095);
        modelGroup.add(pidDisplay);

        // Color-coded NIST Buffer & KCl bottles partially submerged inside bath
        [
          { col: 0xef4444, bx: 0.00, bz: 0.04 },
          { col: 0xf59e0b, bx: 0.10, bz: -0.04 },
          { col: 0x10b981, bx: 0.19, bz: 0.04 },
        ].forEach((b) => {
          const flask = new THREE.Mesh(
            new THREE.CylinderGeometry(0.032, 0.032, 0.12, 12),
            new THREE.MeshStandardMaterial({ color: b.col, roughness: 0.3 })
          );
          flask.position.set(b.bx, 0.21, b.bz);
          modelGroup.add(flask);
        });

        // Hinged Polycarbonate Gable Lid tilted open at back
        const gableLid = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.015, 0.26),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.45, depthWrite: false })
        );
        gableLid.position.set(0.07, 0.28, -0.14);
        gableLid.rotation.x = -0.6;
        modelGroup.add(gableLid);
      } else if (spot.instrumentId === 'generic_ich_climatic_chamber') {
        // ICH Q1A(R2) Climatic Stability Chamber: Upright Insulated Cabinet + Glass Door + 3 Perforated Shelves w/ Blister Cartons + OLED Top Fascia + Side DI Tank
        const cabinet = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.64, 0.40),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.16 })
        );
        cabinet.position.set(-0.03, 0.32, 0);
        cabinet.castShadow = true;
        modelGroup.add(cabinet);

        const topFascia = new THREE.Mesh(
          new THREE.BoxGeometry(0.47, 0.10, 0.41),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32 })
        );
        topFascia.position.set(-0.03, 0.61, 0);
        modelGroup.add(topFascia);

        const oled = new THREE.Mesh(
          new THREE.PlaneGeometry(0.18, 0.065),
          new THREE.MeshBasicMaterial({ color: 0xec4899 })
        );
        oled.position.set(-0.03, 0.61, 0.208);
        modelGroup.add(oled);

        // Transparent inner glass viewport + 3 stainless shelves + pink stability cartons
        const glassDoor = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.44, 0.015),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42, depthWrite: false })
        );
        glassDoor.position.set(-0.03, 0.30, 0.202);
        modelGroup.add(glassDoor);

        [0.16, 0.29, 0.42].forEach((sy, idx) => {
          const shelf = new THREE.Mesh(
            new THREE.BoxGeometry(0.34, 0.014, 0.04),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.75, roughness: 0.22 })
          );
          shelf.position.set(-0.03, sy, 0.175);
          modelGroup.add(shelf);

          const sampleBox = new THREE.Mesh(
            new THREE.BoxGeometry(0.14, 0.06, 0.03),
            new THREE.MeshStandardMaterial({ color: idx % 2 === 0 ? 0xf472b6 : 0x78350f, roughness: 0.35 })
          );
          sampleBox.position.set(-0.05 + idx * 0.04, sy + 0.035, 0.175);
          modelGroup.add(sampleBox);
        });

        // Right-side Type II DI Water Humidifier Bottle
        const diTank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05, 0.05, 0.26, 14),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, depthWrite: false })
        );
        diTank.position.set(0.26, 0.14, 0.04);
        modelGroup.add(diTank);
      } else if (spot.instrumentId === 'generic_photostability_chamber') {
        // ICH Q1B Photostability Chamber: White/Slate Cabinet + Amber UV-400 Shielded Door + Glowing UV-A/Visible Tubes + Mirror Shelf + Top Hood
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(0.56, 0.50, 0.40),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26, metalness: 0.18 })
        );
        body.position.set(0, 0.25, 0);
        body.castShadow = true;
        modelGroup.add(body);

        const uvHood = new THREE.Mesh(
          new THREE.BoxGeometry(0.57, 0.11, 0.41),
          new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.34 })
        );
        uvHood.position.set(0, 0.51, 0);
        modelGroup.add(uvHood);

        const controllerScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.20, 0.065),
          new THREE.MeshBasicMaterial({ color: 0x8b5cf6 })
        );
        controllerScreen.position.set(0, 0.51, 0.208);
        modelGroup.add(controllerScreen);

        // Amber UV-400 viewport door revealing glowing violet UV-A & white lamps
        const amberDoor = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.34, 0.015),
          new THREE.MeshPhysicalMaterial({ color: 0xd97706, transparent: true, opacity: 0.38, depthWrite: false })
        );
        amberDoor.position.set(0, 0.24, 0.202);
        modelGroup.add(amberDoor);

        const uvGlowBar = new THREE.Mesh(
          new THREE.BoxGeometry(0.40, 0.025, 0.025),
          new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x8b5cf6, emissiveIntensity: 1.5 })
        );
        uvGlowBar.position.set(0, 0.38, 0.182);
        modelGroup.add(uvGlowBar);

        const visGlowBar = new THREE.Mesh(
          new THREE.BoxGeometry(0.40, 0.022, 0.022),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0xe0f2fe, emissiveIntensity: 1.2 })
        );
        visGlowBar.position.set(0, 0.34, 0.182);
        modelGroup.add(visGlowBar);

        // Quinine quartz cells & foil dark control on mirror shelf
        const quinineCell = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 0.07, 0.03),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, depthWrite: false })
        );
        quinineCell.position.set(-0.08, 0.15, 0.18);
        modelGroup.add(quinineCell);

        const foilControl = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 0.07, 0.03),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.14 })
        );
        foilControl.position.set(0.08, 0.15, 0.18);
        modelGroup.add(foilControl);
      } else if (spot.instrumentId === 'generic_thermal_cycling_chamber') {
        // Freeze-Thaw Thermal Excursion Chamber (-20 to +60 C): Cryo Cabinet + Blue Silicone Door Gasket + Top Controller + Lower Compressor Louver Bay
        const cryoCabinet = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.56, 0.42),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.18 })
        );
        cryoCabinet.position.set(0, 0.36, 0);
        cryoCabinet.castShadow = true;
        modelGroup.add(cryoCabinet);

        // Lower compressor & copper condenser bay
        const compBay = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.18, 0.42),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.42, metalness: 0.45 })
        );
        compBay.position.set(0, 0.09, 0);
        compBay.castShadow = true;
        modelGroup.add(compBay);

        const cryoFascia = new THREE.Mesh(
          new THREE.BoxGeometry(0.49, 0.09, 0.43),
          new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.3 })
        );
        cryoFascia.position.set(0, 0.62, 0);
        modelGroup.add(cryoFascia);

        const cryoDisplay = new THREE.Mesh(
          new THREE.PlaneGeometry(0.20, 0.058),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        cryoDisplay.position.set(0, 0.62, 0.218);
        modelGroup.add(cryoDisplay);

        // Triple-lip blue silicone door perimeter seal + glass window + amber surrogate glycerol probe bottle
        const siliconeSeal = new THREE.Mesh(
          new THREE.BoxGeometry(0.39, 0.35, 0.014),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 })
        );
        siliconeSeal.position.set(0, 0.37, 0.212);
        modelGroup.add(siliconeSeal);

        const cryoGlass = new THREE.Mesh(
          new THREE.BoxGeometry(0.34, 0.30, 0.018),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.45, depthWrite: false })
        );
        cryoGlass.position.set(0, 0.37, 0.215);
        modelGroup.add(cryoGlass);

        const glycerolBottle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.032, 0.08, 12),
          new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.3 })
        );
        glycerolBottle.position.set(0.08, 0.30, 0.19);
        modelGroup.add(glycerolBottle);
      } else if (spot.instrumentId === 'generic_dumas_analyzer') {
        // Dumas Combustion N2 / Protein Analyzer (Reactor Tower + 60-pos Carousel + Front Display)
        const dumasChassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.38, 0.48),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.22 })
        );
        dumasChassis.position.y = 0.19;
        dumasChassis.castShadow = true;
        modelGroup.add(dumasChassis);

        const frontScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.24, 0.15),
          new THREE.MeshBasicMaterial({ color: 0x0ea5e9 })
        );
        frontScreen.position.set(-0.14, 0.21, 0.244);
        modelGroup.add(frontScreen);

        const furnaceTower = new THREE.Mesh(
          new THREE.CylinderGeometry(0.095, 0.095, 0.30, 14),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.55, roughness: 0.25 })
        );
        furnaceTower.position.set(-0.18, 0.53, -0.04);
        modelGroup.add(furnaceTower);

        const ashGlow = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, 0.09, 12),
          new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 1.5 })
        );
        ashGlow.position.set(-0.18, 0.56, 0.045);
        modelGroup.add(ashGlow);

        const carouselWheel = new THREE.Mesh(
          new THREE.CylinderGeometry(0.15, 0.15, 0.05, 18),
          new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.25 })
        );
        carouselWheel.position.set(0.15, 0.405, 0.04);
        modelGroup.add(carouselWheel);
      } else if (spot.instrumentId === 'generic_kjeldahl_system') {
        // Kjeldahl Acid Block Digester + Distillation Tower + Neutralization Scrubber inside Fume Hood
        const kjelBlock = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.14, 0.32),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.35 })
        );
        kjelBlock.position.set(-0.19, 0.07, 0);
        kjelBlock.castShadow = true;
        modelGroup.add(kjelBlock);

        [-0.27, -0.19, -0.11].forEach((kx) => {
          const tube = new THREE.Mesh(
            new THREE.CylinderGeometry(0.025, 0.025, 0.26, 10),
            new THREE.MeshPhysicalMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.72, depthWrite: false })
          );
          tube.position.set(kx, 0.24, 0);
          modelGroup.add(tube);
        });

        const steamUnit = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.54, 0.36),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.22 })
        );
        steamUnit.position.set(0.20, 0.27, 0);
        steamUnit.castShadow = true;
        modelGroup.add(steamUnit);

        const kjelFascia = new THREE.Mesh(
          new THREE.PlaneGeometry(0.20, 0.11),
          new THREE.MeshBasicMaterial({ color: 0xf97316 })
        );
        kjelFascia.position.set(0.20, 0.44, 0.184);
        modelGroup.add(kjelFascia);

        const receiverFlask = new THREE.Mesh(
          new THREE.CylinderGeometry(0.024, 0.055, 0.12, 12),
          new THREE.MeshPhysicalMaterial({ color: 0x34d399, transparent: true, opacity: 0.75, depthWrite: false })
        );
        receiverFlask.position.set(0.24, 0.11, 0.15);
        modelGroup.add(receiverFlask);
      } else if (spot.instrumentId === 'generic_muffle_furnace') {
        // 1200 °C Ceramic Muffle Furnace w/ Glowing Core, PID Screen & Top Exhaust Chimney
        const kilnOuter = new THREE.Mesh(
          new THREE.BoxGeometry(0.64, 0.56, 0.58),
          new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x334155 : 0xd1d5db, metalness: 0.62, roughness: 0.30 })
        );
        kilnOuter.position.y = 0.28;
        kilnOuter.castShadow = true;
        modelGroup.add(kilnOuter);

        const glowingCore = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.22, 0.04),
          new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xf97316, emissiveIntensity: 1.75 })
        );
        glowingCore.position.set(0, 0.35, 0.285);
        modelGroup.add(glowingCore);

        const pidDisplay = new THREE.Mesh(
          new THREE.PlaneGeometry(0.28, 0.11),
          new THREE.MeshBasicMaterial({ color: 0xf97316 })
        );
        pidDisplay.position.set(0, 0.11, 0.294);
        modelGroup.add(pidDisplay);

        const chimney = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.055, 0.18, 12),
          new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.75, roughness: 0.25 })
        );
        chimney.position.set(0, 0.64, -0.14);
        modelGroup.add(chimney);
      } else if (spot.instrumentId === 'generic_microwave_digester') {
        // Closed-Vessel High-Pressure Microwave Acid Digester + Armored Door & Vessel Rotor
        const mwBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.56, 0.46, 0.48),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.28, metalness: 0.45 })
        );
        mwBody.position.y = 0.23;
        mwBody.castShadow = true;
        modelGroup.add(mwBody);

        const mwWindow = new THREE.Mesh(
          new THREE.BoxGeometry(0.26, 0.24, 0.018),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42, depthWrite: false })
        );
        mwWindow.position.set(-0.08, 0.24, 0.24);
        modelGroup.add(mwWindow);

        const vesselTurret = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.16, 14),
          new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.35, roughness: 0.25 })
        );
        vesselTurret.position.set(-0.08, 0.23, 0.16);
        modelGroup.add(vesselTurret);

        const mwScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.13, 0.18),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        mwScreen.position.set(0.17, 0.26, 0.244);
        modelGroup.add(mwScreen);
      } else if (spot.instrumentId === 'generic_pharma_refrigerator') {
        // 2-8 °C Pharmaceutical Sample Quarantine Refrigerator (Glass Door + Cyan Interior + Top TelemetryFascia)
        const refBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.84, 1.62, 0.78),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.22 })
        );
        refBody.position.y = 0.81;
        refBody.castShadow = true;
        modelGroup.add(refBody);

        const refHeader = new THREE.Mesh(
          new THREE.BoxGeometry(0.84, 0.20, 0.785),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
        );
        refHeader.position.y = 1.52;
        modelGroup.add(refHeader);

        const refLedScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.28, 0.11),
          new THREE.MeshBasicMaterial({ color: 0x0ea5e9 })
        );
        refLedScreen.position.set(-0.14, 1.52, 0.396);
        modelGroup.add(refLedScreen);

        const refGlassDoor = new THREE.Mesh(
          new THREE.BoxGeometry(0.70, 1.24, 0.025),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.48, depthWrite: false })
        );
        refGlassDoor.position.set(0, 0.74, 0.395);
        modelGroup.add(refGlassDoor);

        [0.45, 0.76, 1.06].forEach((sy) => {
          const shelf = new THREE.Mesh(
            new THREE.BoxGeometry(0.66, 0.018, 0.56),
            new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5 })
          );
          shelf.position.set(0, sy, 0.02);
          modelGroup.add(shelf);
        });
      } else if (spot.instrumentId === 'generic_ir_thermometer') {
        // Handheld Calibrated Dual-Laser IR Pyrometer in Bench Dock + Cold Package Target
        const targetBox = new THREE.Mesh(
          new THREE.BoxGeometry(0.26, 0.20, 0.22),
          new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 })
        );
        targetBox.position.set(0.18, 0.10, 0);
        modelGroup.add(targetBox);

        const dock = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.05, 0.16),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
        );
        dock.position.set(-0.18, 0.025, 0);
        modelGroup.add(dock);

        const handle = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 0.20, 0.08),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3 })
        );
        handle.position.set(-0.18, 0.14, 0);
        handle.rotation.z = -0.18;
        modelGroup.add(handle);

        const barrel = new THREE.Mesh(
          new THREE.BoxGeometry(0.19, 0.09, 0.09),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.28 })
        );
        barrel.position.set(-0.12, 0.26, 0);
        modelGroup.add(barrel);

        const irBeam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.004, 0.004, 0.22, 8),
          new THREE.MeshBasicMaterial({ color: 0xef4444 })
        );
        irBeam.rotation.z = Math.PI / 2;
        irBeam.position.set(0.04, 0.24, 0);
        modelGroup.add(irBeam);
      } else if (spot.instrumentId === 'generic_vacuum_desiccator') {
        // Borosilicate Glass Vacuum Desiccator w/ Cobalt Blue Silica Gel & PTFE Stopcock
        const dBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.16, 0.17, 18),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.56, depthWrite: false })
        );
        dBase.position.y = 0.085;
        modelGroup.add(dBase);

        const dSilica = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.13, 0.035, 16),
          new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3 })
        );
        dSilica.position.y = 0.035;
        modelGroup.add(dSilica);

        const dPlate = new THREE.Mesh(
          new THREE.CylinderGeometry(0.19, 0.19, 0.02, 18),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 })
        );
        dPlate.position.y = 0.145;
        modelGroup.add(dPlate);

        const dDome = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.50, depthWrite: false })
        );
        dDome.position.y = 0.17;
        modelGroup.add(dDome);

        const stopcock = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.022, 0.09, 10),
          new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.25 })
        );
        stopcock.position.y = 0.41;
        modelGroup.add(stopcock);
      } else if (spot.instrumentId === 'generic_antistatic_ionizer') {
        // Bipolar AC Anti-Static Ionizer Bridge Unit
        const ionBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.26, 0.06, 0.20),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 })
        );
        ionBase.position.y = 0.03;
        modelGroup.add(ionBase);

        const ionArch = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.28, 0.11),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.18 })
        );
        ionArch.position.y = 0.20;
        modelGroup.add(ionArch);

        const ionGlow = new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 0.16, 0.03),
          new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x06b6d4, emissiveIntensity: 1.5 })
        );
        ionGlow.position.set(0, 0.21, 0.055);
        modelGroup.add(ionGlow);
      } else if (spot.instrumentId === 'generic_thermo_hygrometer') {
        // NIST Digital Thermo-Hygro-Barometer Balance Room Console
        const consoleTilt = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.24, 0.14),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.25 })
        );
        consoleTilt.position.y = 0.12;
        modelGroup.add(consoleTilt);

        const lcdPanel = new THREE.Mesh(
          new THREE.PlaneGeometry(0.34, 0.16),
          new THREE.MeshBasicMaterial({ color: 0x06b6d4 })
        );
        lcdPanel.position.set(0, 0.13, 0.074);
        modelGroup.add(lcdPanel);

        const probeRod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.015, 0.015, 0.14, 10),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2 })
        );
        probeRod.position.set(0.14, 0.29, -0.02);
        modelGroup.add(probeRod);
      } else if (spot.instrumentId === 'generic_gas_generator') {
        // Multi-Gas PEM H2 + PSA N2 + Catalytic Zero-Air Stacked Towers
        [-0.20, 0, 0.20].forEach((gx, idx) => {
          const tower = new THREE.Mesh(
            new THREE.BoxGeometry(0.18, 0.50, 0.42),
            new THREE.MeshStandardMaterial({ color: idx === 1 ? 0xf8fafc : 0x334155, roughness: 0.25, metalness: 0.35 })
          );
          tower.position.set(gx, 0.25, 0);
          tower.castShadow = true;
          modelGroup.add(tower);

          const led = new THREE.Mesh(
            new THREE.BoxGeometry(0.10, 0.05, 0.015),
            new THREE.MeshBasicMaterial({ color: idx === 0 ? 0x10b981 : idx === 1 ? 0x0ea5e9 : 0xf59e0b })
          );
          led.position.set(gx, 0.42, 0.215);
          modelGroup.add(led);
        });
      } else if (spot.instrumentId === 'generic_hardness') {
        // Motorized Tablet Hardness, Diameter & Thickness Tester
        const hBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.54, 0.20, 0.42),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.2 })
        );
        hBase.position.set(0, 0.10, 0);
        hBase.castShadow = true;
        modelGroup.add(hBase);
        const hScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.12), new THREE.MeshBasicMaterial({ color: 0x06b6d4 }));
        hScreen.position.set(-0.12, 0.11, 0.214);
        modelGroup.add(hScreen);
        const hJawChamber = new THREE.Mesh(
          new THREE.BoxGeometry(0.20, 0.18, 0.22),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.55, depthWrite: false })
        );
        hJawChamber.position.set(0.13, 0.29, 0);
        modelGroup.add(hJawChamber);
        const hCarousel = new THREE.Mesh(
          new THREE.CylinderGeometry(0.09, 0.09, 0.05, 16),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.55, roughness: 0.25 })
        );
        hCarousel.position.set(-0.14, 0.225, 0);
        modelGroup.add(hCarousel);
      } else if (spot.instrumentId === 'generic_friability') {
        // Roche Dual-Drum Tablet Friability Tester
        const fStand = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.22, 0.32),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.35 })
        );
        fStand.position.set(0, 0.11, 0);
        fStand.castShadow = true;
        modelGroup.add(fStand);
        const fLcd = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.08), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        fLcd.position.set(0, 0.12, 0.164);
        modelGroup.add(fLcd);
        [-0.14, 0.14].forEach((dx) => {
          const drum = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.14, 0.08, 18),
            new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.52, depthWrite: false })
          );
          drum.rotation.z = Math.PI / 2;
          drum.position.set(dx, 0.36, 0);
          modelGroup.add(drum);
        });
        const axle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.018, 0.018, 0.42, 10),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85 })
        );
        axle.rotation.z = Math.PI / 2;
        axle.position.set(0, 0.36, 0);
        modelGroup.add(axle);
      } else if (spot.instrumentId === 'generic_disintegration') {
        // USP <701> 2-Basket Disintegration Bath Apparatus
        const dBath = new THREE.Mesh(
          new THREE.BoxGeometry(0.58, 0.24, 0.38),
          new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.45, depthWrite: false })
        );
        dBath.position.set(0, 0.12, 0.04);
        modelGroup.add(dBath);
        const dTower = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.46, 0.18),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.2 })
        );
        dTower.position.set(0, 0.23, -0.14);
        modelGroup.add(dTower);
        [-0.15, 0.15].forEach((bx) => {
          const basket = new THREE.Mesh(
            new THREE.CylinderGeometry(0.065, 0.065, 0.14, 14),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.25 })
          );
          basket.position.set(bx, 0.18, 0.04);
          modelGroup.add(basket);
        });
        const dArm = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.04, 0.08),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.5 })
        );
        dArm.position.set(0, 0.38, 0.04);
        modelGroup.add(dArm);
      } else if (spot.instrumentId === 'generic_weight_variation_balance') {
        // High-Speed Tablet Weight Variation Balance with Auto-Feeder Chute
        const wBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.10, 0.46),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.35 })
        );
        wBase.position.set(0, 0.05, 0);
        modelGroup.add(wBase);
        const wShield = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.28, 0.32),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.42, depthWrite: false })
        );
        wShield.position.set(0, 0.24, -0.02);
        modelGroup.add(wShield);
        const wPan = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.02, 16),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 })
        );
        wPan.position.set(0, 0.12, -0.02);
        modelGroup.add(wPan);
        const wLcd = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.06), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        wLcd.position.set(0, 0.06, 0.234);
        modelGroup.add(wLcd);
      } else if (spot.instrumentId === 'generic_media_degasser') {
        // USP <1092> Heated Vacuum Dissolution Media Degasser & Dispenser
        const degBody = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.22, 0.42, 20),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.72, roughness: 0.24 })
        );
        degBody.position.set(-0.08, 0.21, 0);
        degBody.castShadow = true;
        modelGroup.add(degBody);
        const degConsole = new THREE.Mesh(
          new THREE.BoxGeometry(0.22, 0.32, 0.30),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
        );
        degConsole.position.set(0.18, 0.16, 0);
        modelGroup.add(degConsole);
        const degScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        degScreen.position.set(0.18, 0.21, 0.154);
        modelGroup.add(degScreen);
        const degGauge = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, 0.03, 12),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 })
        );
        degGauge.rotation.x = Math.PI / 2;
        degGauge.position.set(-0.08, 0.44, 0.08);
        modelGroup.add(degGauge);
      } else if (spot.instrumentId === 'generic_viscometer') {
        // Brookfield Rotational Viscometer / Rheometer on Lab Stand
        const vBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.05, 0.36),
          new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.3 })
        );
        vBase.position.set(0, 0.025, 0);
        modelGroup.add(vBase);
        const vPost = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.02, 0.54, 10),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85 })
        );
        vPost.position.set(0, 0.29, -0.12);
        modelGroup.add(vPost);
        const vHead = new THREE.Mesh(
          new THREE.BoxGeometry(0.22, 0.20, 0.22),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.28, metalness: 0.25 })
        );
        vHead.position.set(0, 0.46, 0.02);
        modelGroup.add(vHead);
        const vScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.09), new THREE.MeshBasicMaterial({ color: 0x67e8f9 }));
        vScreen.position.set(0, 0.47, 0.134);
        modelGroup.add(vScreen);
        const vBeaker = new THREE.Mesh(
          new THREE.CylinderGeometry(0.09, 0.085, 0.16, 16),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.52, depthWrite: false })
        );
        vBeaker.position.set(0, 0.13, 0.04);
        modelGroup.add(vBeaker);
      } else if (spot.instrumentId === 'generic_density_refractometer') {
        // Combined U-Tube Digital Density Meter & Abbe Refractometer
        const drChassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.50, 0.22, 0.40),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.18 })
        );
        drChassis.position.set(0, 0.11, 0);
        drChassis.castShadow = true;
        modelGroup.add(drChassis);
        const drScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.12), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        drScreen.rotation.x = -0.35;
        drScreen.position.set(-0.08, 0.16, 0.205);
        modelGroup.add(drScreen);
        const prismWell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.065, 0.075, 0.04, 14),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88 })
        );
        prismWell.position.set(0.14, 0.23, 0);
        modelGroup.add(prismWell);
      } else if (spot.instrumentId === 'generic_polarimeter') {
        // Automatic Digital Optical Polarimeter (Sodium 589 nm)
        const polBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.18, 0.34),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.24, metalness: 0.22 })
        );
        polBase.position.set(0, 0.09, 0);
        polBase.castShadow = true;
        modelGroup.add(polBase);
        const polTrough = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.12, 0.18),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
        );
        polTrough.position.set(0.06, 0.24, -0.02);
        modelGroup.add(polTrough);
        const polScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        polScreen.position.set(-0.22, 0.11, 0.174);
        modelGroup.add(polScreen);
      } else if (spot.instrumentId === 'generic_melting_point') {
        // Digital Capillary Melting Point Apparatus
        const mpBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.22, 0.36),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.3 })
        );
        mpBody.position.set(0, 0.11, 0);
        mpBody.castShadow = true;
        modelGroup.add(mpBody);
        const mpLens = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, 0.08, 14),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.65 })
        );
        mpLens.rotation.x = Math.PI / 3;
        mpLens.position.set(-0.08, 0.22, 0.10);
        modelGroup.add(mpLens);
        const mpScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.11), new THREE.MeshBasicMaterial({ color: 0xfb923c }));
        mpScreen.position.set(0.10, 0.13, 0.184);
        modelGroup.add(mpScreen);
      } else if (spot.instrumentId === 'generic_particle_size') {
        // Laser Diffraction Particle Size Analyzer
        const psdBench = new THREE.Mesh(
          new THREE.BoxGeometry(0.72, 0.28, 0.42),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.22 })
        );
        psdBench.position.set(-0.04, 0.14, 0);
        psdBench.castShadow = true;
        modelGroup.add(psdBench);
        const laserStripe = new THREE.Mesh(
          new THREE.BoxGeometry(0.64, 0.03, 0.02),
          new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.25 })
        );
        laserStripe.position.set(-0.04, 0.19, 0.215);
        modelGroup.add(laserStripe);
        const dispTank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.09, 0.09, 0.24, 14),
          new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.58, depthWrite: false })
        );
        dispTank.position.set(0.28, 0.12, 0.05);
        modelGroup.add(dispTank);
      } else if (spot.instrumentId === 'generic_tapped_density_sieve') {
        // Electromagnetic Sieve Shaker Stack + Tapped Density Graduated Cylinder
        const svBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.20, 0.14, 18),
          new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.3 })
        );
        svBase.position.set(-0.12, 0.07, 0);
        modelGroup.add(svBase);
        [0.18, 0.25, 0.32, 0.39].forEach((sy) => {
          const sieve = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.14, 0.055, 18),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
          );
          sieve.position.set(-0.12, sy, 0);
          modelGroup.add(sieve);
        });
        const tapCol = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, 0.34, 14),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.6, depthWrite: false })
        );
        tapCol.position.set(0.22, 0.21, 0);
        modelGroup.add(tapCol);
      } else if (spot.instrumentId === 'generic_vacuum_leak_tester') {
        // USP <1207> Methylene Blue Vacuum Integrity Chamber
        const vlChassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.58, 0.16, 0.44),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.25 })
        );
        vlChassis.position.set(0, 0.08, 0);
        modelGroup.add(vlChassis);
        const vlChamber = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.26, 0.34),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.48, depthWrite: false })
        );
        vlChamber.position.set(0, 0.29, 0);
        modelGroup.add(vlChamber);
        const vlBlueTray = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.06, 0.24),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.2 })
        );
        vlBlueTray.position.set(0, 0.20, 0);
        modelGroup.add(vlBlueTray);
      } else if (spot.instrumentId === 'generic_cbc_hematology') {
        // 5-Part Diff Automated CBC Hematology Analyzer
        const cbcMain = new THREE.Mesh(
          new THREE.BoxGeometry(0.64, 0.48, 0.48),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.18 })
        );
        cbcMain.position.set(-0.04, 0.24, 0);
        cbcMain.castShadow = true;
        modelGroup.add(cbcMain);
        const cbcAccent = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, 0.08, 0.49),
          new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 })
        );
        cbcAccent.position.set(-0.04, 0.46, 0);
        modelGroup.add(cbcAccent);
        const cbcLcd = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.16), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        cbcLcd.position.set(0.10, 0.28, 0.244);
        modelGroup.add(cbcLcd);
        const cbcBottle = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.26, 0.18),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
        );
        cbcBottle.position.set(0.35, 0.13, 0);
        modelGroup.add(cbcBottle);
      } else if (spot.instrumentId === 'generic_coagulation_analyzer') {
        // Automated Optical & Mechanical Coagulation Analyzer
        const cgChassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.62, 0.34, 0.46),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.24, metalness: 0.2 })
        );
        cgChassis.position.set(0, 0.17, 0);
        cgChassis.castShadow = true;
        modelGroup.add(cgChassis);
        const cgShield = new THREE.Mesh(
          new THREE.BoxGeometry(0.44, 0.12, 0.30),
          new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.45, depthWrite: false })
        );
        cgShield.position.set(0, 0.38, -0.02);
        modelGroup.add(cgShield);
        const cgScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
        cgScreen.position.set(-0.14, 0.18, 0.234);
        modelGroup.add(cgScreen);
      } else if (spot.instrumentId === 'generic_clinical_chemistry') {
        // High-Throughput Random-Access Clinical Chemistry Analyzer
        const chDeck = new THREE.Mesh(
          new THREE.BoxGeometry(0.76, 0.38, 0.56),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.25 })
        );
        chDeck.position.set(0, 0.19, 0);
        chDeck.castShadow = true;
        modelGroup.add(chDeck);
        const chWheel1 = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.16, 0.05, 20),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.45 })
        );
        chWheel1.position.set(-0.15, 0.39, 0);
        modelGroup.add(chWheel1);
        const chWheel2 = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.13, 0.05, 18),
          new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.45 })
        );
        chWheel2.position.set(0.18, 0.39, 0);
        modelGroup.add(chWheel2);
        const chMon = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.15), new THREE.MeshBasicMaterial({ color: 0x06b6d4 }));
        chMon.position.set(0.24, 0.50, -0.18);
        modelGroup.add(chMon);
      } else if (spot.instrumentId === 'generic_clia_elisa_analyzer') {
        // Automated Chemiluminescence (CLIA / ELISA) Immunoassay Analyzer
        const clBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.44, 0.50),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.28, metalness: 0.35 })
        );
        clBody.position.set(0, 0.22, 0);
        clBody.castShadow = true;
        modelGroup.add(clBody);
        const clHood = new THREE.Mesh(
          new THREE.BoxGeometry(0.56, 0.16, 0.38),
          new THREE.MeshPhysicalMaterial({ color: 0xa855f7, transparent: true, opacity: 0.45, depthWrite: false })
        );
        clHood.position.set(0, 0.50, 0);
        modelGroup.add(clHood);
        const clScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.15), new THREE.MeshBasicMaterial({ color: 0xc084fc }));
        clScreen.position.set(-0.14, 0.24, 0.254);
        modelGroup.add(clScreen);
      } else if (spot.instrumentId === 'generic_abg_ise_analyzer') {
        // STAT Point-of-Care Blood Gas & Electrolyte Analyzer
        const abgBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.28, 0.38),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.2 })
        );
        abgBody.position.set(0, 0.14, 0);
        abgBody.castShadow = true;
        modelGroup.add(abgBody);
        const abgScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.15), new THREE.MeshBasicMaterial({ color: 0x0ea5e9 }));
        abgScreen.rotation.x = -0.3;
        abgScreen.position.set(0, 0.22, 0.195);
        modelGroup.add(abgScreen);
        const abgCartridge = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.18, 0.08),
          new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
        );
        abgCartridge.position.set(0.17, 0.14, 0.16);
        modelGroup.add(abgCartridge);
      } else if (spot.instrumentId === 'generic_dna_rna_extractor') {
        // Automated Magnetic-Bead DNA/RNA Extraction System (Pre-PCR +15 Pa)
        const extCab = new THREE.Mesh(
          new THREE.BoxGeometry(0.64, 0.50, 0.48),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.22 })
        );
        extCab.position.set(0, 0.25, 0);
        extCab.castShadow = true;
        modelGroup.add(extCab);
        const extSash = new THREE.Mesh(
          new THREE.BoxGeometry(0.56, 0.28, 0.02),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, depthWrite: false })
        );
        extSash.position.set(0, 0.32, 0.242);
        modelGroup.add(extSash);
        const extUvc = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.03, 0.03),
          new THREE.MeshStandardMaterial({ color: 0x8b5cf6, emissive: 0x7c3aed, emissiveIntensity: 1.5 })
        );
        extUvc.position.set(0, 0.45, 0.20);
        modelGroup.add(extUvc);
      } else if (spot.instrumentId === 'generic_pcr_thermal_cycler') {
        // 96-Well Gradient Endpoint PCR Thermal Cycler (Pre-PCR / Genetics)
        const gBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.24, 0.44),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.28, metalness: 0.2 })
        );
        gBase.position.set(0, 0.12, 0);
        gBase.castShadow = true;
        modelGroup.add(gBase);
        const gLid = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.11, 0.30),
          new THREE.MeshStandardMaterial({ color: 0xec4899, metalness: 0.35, roughness: 0.25 })
        );
        gLid.position.set(0, 0.295, -0.04);
        modelGroup.add(gLid);
        const gScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.12), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        gScreen.rotation.x = -0.42;
        gScreen.position.set(0, 0.22, 0.21);
        modelGroup.add(gScreen);
      } else if (spot.instrumentId === 'generic_qpcr_cycler') {
        // Real-Time Thermal Cycler (qPCR) System (Post-PCR -15 Pa)
        const qpBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.52, 0.28, 0.48),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.28, metalness: 0.35 })
        );
        qpBase.position.set(0, 0.14, 0);
        qpBase.castShadow = true;
        modelGroup.add(qpBase);
        const qpLid = new THREE.Mesh(
          new THREE.BoxGeometry(0.40, 0.10, 0.32),
          new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.35, roughness: 0.25 })
        );
        qpLid.position.set(0, 0.33, -0.04);
        modelGroup.add(qpLid);
        const qpScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.15), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        qpScreen.rotation.x = -0.45;
        qpScreen.position.set(0, 0.24, 0.22);
        modelGroup.add(qpScreen);
      } else if (spot.instrumentId === 'generic_electrophoresis_system') {
        // Agarose Gel Electrophoresis Tank + 300V HV PSU + Blue-LED DNA Bands
        const tank = new THREE.Mesh(
          new THREE.BoxGeometry(0.52, 0.14, 0.38),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
        );
        tank.position.set(-0.10, 0.08, 0);
        modelGroup.add(tank);
        const gelGlow = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.03, 0.24),
          new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0284c7, emissiveIntensity: 1.3 })
        );
        gelGlow.position.set(-0.10, 0.09, 0);
        modelGroup.add(gelGlow);
        const psu = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.22, 0.34),
          new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.3, metalness: 0.35 })
        );
        psu.position.set(0.32, 0.12, 0);
        psu.castShadow = true;
        modelGroup.add(psu);
        const psuLed = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.07), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        psuLed.position.set(0.32, 0.17, 0.175);
        modelGroup.add(psuLed);
      } else if (spot.instrumentId === 'generic_ngs_sequencer') {
        // Benchtop Next-Generation Sequencer (NGS / SBS Flow-Cell + RTA Screen)
        const ngsChassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.40, 0.50),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.22 })
        );
        ngsChassis.position.set(0, 0.20, 0);
        ngsChassis.castShadow = true;
        modelGroup.add(ngsChassis);
        const ngsFlowHood = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.08, 0.28),
          new THREE.MeshStandardMaterial({ color: 0x6366f1, metalness: 0.35, roughness: 0.25 })
        );
        ngsFlowHood.position.set(-0.14, 0.44, 0);
        modelGroup.add(ngsFlowHood);
        const ngsScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.20), new THREE.MeshBasicMaterial({ color: 0x8b5cf6 }));
        ngsScreen.position.set(0.16, 0.26, 0.255);
        modelGroup.add(ngsScreen);
      } else if (spot.instrumentId === 'generic_nanodrop_fluorometer') {
        // Microvolume UV-Vis Pedestal + Qubit Fluorometer
        const ndBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.50, 0.16, 0.38),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26, metalness: 0.18 })
        );
        ndBase.position.set(0, 0.08, 0);
        ndBase.castShadow = true;
        modelGroup.add(ndBase);
        const ndArm = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 0.14, 0.24),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.22 })
        );
        ndArm.position.set(-0.12, 0.22, -0.02);
        ndArm.rotation.x = -0.25;
        modelGroup.add(ndArm);
        const qubitRing = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.05, 16),
          new THREE.MeshBasicMaterial({ color: 0x2563eb })
        );
        qubitRing.position.set(0.14, 0.18, 0.02);
        modelGroup.add(qubitRing);
      } else if (spot.instrumentId === 'generic_sanger_sequencer') {
        // 8-Capillary Sanger Genetic Analyzer
        const sgTower = new THREE.Mesh(
          new THREE.BoxGeometry(0.66, 0.48, 0.48),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.2 })
        );
        sgTower.position.set(0, 0.24, 0);
        sgTower.castShadow = true;
        modelGroup.add(sgTower);
        const sgDoor = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.34, 0.03),
          new THREE.MeshPhysicalMaterial({ color: 0x6366f1, transparent: true, opacity: 0.42, depthWrite: false })
        );
        sgDoor.position.set(-0.08, 0.25, 0.245);
        modelGroup.add(sgDoor);
        const sgScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.18), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        sgScreen.position.set(0.20, 0.28, 0.245);
        modelGroup.add(sgScreen);
      } else if (spot.instrumentId === 'generic_urinalysis_analyzer') {
        // Dual-Module Flow-Cytometry & Chemistry Strip Urinalysis
        const urBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.84, 0.36, 0.50),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.22 })
        );
        urBase.position.set(0, 0.18, 0);
        urBase.castShadow = true;
        modelGroup.add(urBase);
        const urScope = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.14, 0.34),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.35 })
        );
        urScope.position.set(0.18, 0.42, 0);
        modelGroup.add(urScope);
        const urScr = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.16), new THREE.MeshBasicMaterial({ color: 0x0ea5e9 }));
        urScr.position.set(0.18, 0.52, 0.12);
        modelGroup.add(urScr);
      } else if (spot.instrumentId === 'generic_blood_bank_analyzer') {
        // Automated Blood Bank Gel-Card Immunohematology Workstation
        const bbBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.82, 0.26, 0.52),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.22 })
        );
        bbBody.position.set(0, 0.13, 0);
        bbBody.castShadow = true;
        modelGroup.add(bbBody);
        const bbHood = new THREE.Mesh(
          new THREE.BoxGeometry(0.74, 0.24, 0.44),
          new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.32, depthWrite: false })
        );
        bbHood.position.set(0, 0.38, 0);
        modelGroup.add(bbHood);
        const bbScr = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.16), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
        bbScr.position.set(0.28, 0.36, 0.24);
        modelGroup.add(bbScr);
      } else if (spot.instrumentId === 'generic_water_activity_meter') {
        // Chilled-Mirror Dew-Point Water Activity Meter (aw)
        const awBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.16, 0.40),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.2 })
        );
        awBase.position.set(0, 0.08, 0);
        awBase.castShadow = true;
        modelGroup.add(awBase);
        const awChamber = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.12, 0.09, 20),
          new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.65, roughness: 0.2 })
        );
        awChamber.position.set(-0.08, 0.20, 0.04);
        modelGroup.add(awChamber);
        const awScr = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        awScr.position.set(0.11, 0.17, 0.15);
        awScr.rotation.x = -0.35;
        modelGroup.add(awScr);
      } else if (spot.instrumentId === 'generic_capillary_viscometer') {
        // Automated Ubbelohde Kinematic Capillary Viscometer Bath
        const cvCtrl = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.18, 0.34),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.35 })
        );
        cvCtrl.position.set(0, 0.09, 0);
        cvCtrl.castShadow = true;
        modelGroup.add(cvCtrl);
        const cvBath = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.32, 20),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.55, depthWrite: false })
        );
        cvBath.position.set(-0.08, 0.34, 0);
        modelGroup.add(cvBath);
        const cvTube = new THREE.Mesh(
          new THREE.CylinderGeometry(0.015, 0.015, 0.42, 10),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25 })
        );
        cvTube.position.set(-0.08, 0.38, 0);
        modelGroup.add(cvTube);
        const cvScr = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.10), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        cvScr.position.set(0.12, 0.11, 0.175);
        modelGroup.add(cvScr);
      } else if (spot.instrumentId === 'generic_osmometer') {
        // Freezing-Point Depression Micro-Osmometer
        const osBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.22, 0.38),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.22 })
        );
        osBody.position.set(0, 0.11, 0);
        osBody.castShadow = true;
        modelGroup.add(osBody);
        const osWell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.07, 0.07, 0.14, 16),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.65, roughness: 0.2 })
        );
        osWell.position.set(-0.08, 0.27, 0.02);
        modelGroup.add(osWell);
        const osScr = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.12), new THREE.MeshBasicMaterial({ color: 0x0ea5e9 }));
        osScr.position.set(0.08, 0.14, 0.195);
        modelGroup.add(osScr);
      } else if (spot.instrumentId === 'generic_powder_flow_tester') {
        // Powder Flowability, Funnel Orifice & Angle of Repose Tester
        const pfBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.44, 0.07, 0.40),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3, metalness: 0.45 })
        );
        pfBase.position.set(0, 0.035, 0);
        modelGroup.add(pfBase);
        const pfStand = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.022, 0.46, 12),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.2 })
        );
        pfStand.position.set(-0.14, 0.26, -0.10);
        modelGroup.add(pfStand);
        const pfFunnel = new THREE.Mesh(
          new THREE.ConeGeometry(0.12, 0.18, 18),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.18 })
        );
        pfFunnel.rotation.x = Math.PI;
        pfFunnel.position.set(0.02, 0.38, 0);
        modelGroup.add(pfFunnel);
        const pfHeap = new THREE.Mesh(
          new THREE.ConeGeometry(0.11, 0.08, 18),
          new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.85 })
        );
        pfHeap.position.set(0.02, 0.11, 0);
        modelGroup.add(pfHeap);
      } else if (spot.instrumentId === 'generic_helium_pycnometer') {
        // Gas Displacement Helium True Density Pycnometer
        const hpBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.28, 0.40),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.24, metalness: 0.3 })
        );
        hpBody.position.set(0, 0.14, 0);
        hpBody.castShadow = true;
        modelGroup.add(hpBody);
        const hpCell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.07, 0.07, 0.11, 16),
          new THREE.MeshStandardMaterial({ color: 0x0f766e, metalness: 0.7, roughness: 0.2 })
        );
        hpCell.position.set(-0.10, 0.31, 0.04);
        modelGroup.add(hpCell);
        const hpTank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05, 0.05, 0.36, 14),
          new THREE.MeshStandardMaterial({ color: 0x92400e, metalness: 0.45, roughness: 0.3 })
        );
        hpTank.position.set(0.18, 0.18, -0.14);
        modelGroup.add(hpTank);
        const hpScr = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.10), new THREE.MeshBasicMaterial({ color: 0x14b8a6 }));
        hpScr.position.set(0.08, 0.17, 0.205);
        modelGroup.add(hpScr);
      } else if (spot.instrumentId === 'generic_subvisible_particle_counter') {
        // Light Obscuration Sub-Visible Liquid Particle Counter (HIAC / USP <788>)
        const spBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.34, 0.42),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.28, metalness: 0.35 })
        );
        spBody.position.set(0, 0.17, 0);
        spBody.castShadow = true;
        modelGroup.add(spBody);
        const spSyringe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.03, 0.03, 0.24, 14),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.7, depthWrite: false })
        );
        spSyringe.position.set(-0.11, 0.42, 0.06);
        modelGroup.add(spSyringe);
        const spStage = new THREE.Mesh(
          new THREE.CylinderGeometry(0.09, 0.09, 0.04, 16),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.6 })
        );
        spStage.position.set(0.10, 0.36, 0.06);
        modelGroup.add(spStage);
        const spScr = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.13), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        spScr.position.set(0.05, 0.19, 0.215);
        modelGroup.add(spScr);
      } else if (spot.instrumentId === 'generic_torque_seal_tester') {
        // Digital Cap Torque, Heat-Seal Peel & Foil Thickness Bench
        const tqBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.50, 0.14, 0.38),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.28, metalness: 0.35 })
        );
        tqBase.position.set(0, 0.07, 0);
        tqBase.castShadow = true;
        modelGroup.add(tqBase);
        const tqChuck = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.12, 0.07, 18),
          new THREE.MeshStandardMaterial({ color: 0x06b6d4, metalness: 0.75, roughness: 0.2 })
        );
        tqChuck.position.set(-0.10, 0.175, 0.02);
        modelGroup.add(tqChuck);
        const tqTower = new THREE.Mesh(
          new THREE.BoxGeometry(0.10, 0.36, 0.12),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.6, roughness: 0.25 })
        );
        tqTower.position.set(0.14, 0.32, -0.05);
        modelGroup.add(tqTower);
        const tqScr = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.10), new THREE.MeshBasicMaterial({ color: 0x06b6d4 }));
        tqScr.position.set(-0.10, 0.08, 0.195);
        modelGroup.add(tqScr);
      } else if (spot.instrumentId === 'generic_soxhlet_fat_extractor') {
        // Automated 6-Position Soxhlet / Randall Solvent & Fat Extractor
        const sxFrame = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.52, 0.38),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.4 })
        );
        sxFrame.position.set(0, 0.26, -0.05);
        sxFrame.castShadow = true;
        modelGroup.add(sxFrame);
        [-0.20, 0.0, 0.20].forEach((bx) => {
          const sxCol = new THREE.Mesh(
            new THREE.CylinderGeometry(0.04, 0.04, 0.34, 12),
            new THREE.MeshPhysicalMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.65, depthWrite: false })
          );
          sxCol.position.set(bx, 0.32, 0.12);
          modelGroup.add(sxCol);
        });
        const sxScr = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.10), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        sxScr.position.set(0.18, 0.12, 0.145);
        modelGroup.add(sxScr);
      } else if (spot.instrumentId === 'generic_turbidity_meter') {
        // Nephelometric 90-Degree Scattering Turbidity Meter (NTU)
        const tbBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.40, 0.18, 0.36),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.2 })
        );
        tbBody.position.set(0, 0.09, 0);
        tbBody.castShadow = true;
        modelGroup.add(tbBody);
        const tbWell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05, 0.05, 0.12, 16),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
        );
        tbWell.position.set(-0.09, 0.21, 0.02);
        modelGroup.add(tbWell);
        const tbScr = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        tbScr.position.set(0.09, 0.13, 0.185);
        modelGroup.add(tbScr);
      } else if (spot.instrumentId === 'generic_xrf_analyzer') {
        // Energy-Dispersive X-Ray Fluorescence (ED-XRF) Spectrometer
        const xfBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.36, 0.56),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.28, metalness: 0.45 })
        );
        xfBody.position.set(0, 0.18, 0);
        xfBody.castShadow = true;
        modelGroup.add(xfBody);
        const xfLid = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.25, 0.12, 20),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.55, roughness: 0.25 })
        );
        xfLid.position.set(-0.06, 0.42, 0);
        modelGroup.add(xfLid);
        const xfScr = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
        xfScr.position.set(0.16, 0.22, 0.285);
        modelGroup.add(xfScr);
      } else if (spot.instrumentId === 'generic_bomb_calorimeter') {
        // Isoperibol Oxygen Bomb Calorimeter
        const bcBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.60, 0.42, 0.48),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.3 })
        );
        bcBody.position.set(0, 0.21, 0);
        bcBody.castShadow = true;
        modelGroup.add(bcBody);
        const bcWell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.16, 0.10, 20),
          new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.65, roughness: 0.2 })
        );
        bcWell.position.set(-0.12, 0.46, 0);
        modelGroup.add(bcWell);
        const bcO2 = new THREE.Mesh(
          new THREE.CylinderGeometry(0.04, 0.04, 0.38, 12),
          new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.5, roughness: 0.3 })
        );
        bcO2.position.set(0.22, 0.19, -0.14);
        modelGroup.add(bcO2);
        const bcScr = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
        bcScr.position.set(0.14, 0.25, 0.245);
        modelGroup.add(bcScr);
      } else if (spot.instrumentId === 'generic_flash_point_tester') {
        // Automated Pensky-Martens Closed-Cup Flash Point Tester
        const fpBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.30, 0.42),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.4 })
        );
        fpBody.position.set(0, 0.15, 0);
        fpBody.castShadow = true;
        modelGroup.add(fpBody);
        const fpCup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.10, 0.10, 0.12, 18),
          new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.2 })
        );
        fpCup.position.set(-0.10, 0.35, 0.02);
        modelGroup.add(fpCup);
        const fpArm = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 0.16, 0.18),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.75, roughness: 0.2 })
        );
        fpArm.position.set(-0.10, 0.44, -0.04);
        modelGroup.add(fpArm);
        const fpScr = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.12), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
        fpScr.position.set(0.11, 0.18, 0.215);
        modelGroup.add(fpScr);
      } else if (spot.instrumentId === 'generic_astm_distillation') {
        // Automated Atmospheric Distillation Analyzer (ASTM D86)
        const dPlinth = new THREE.Mesh(
          new THREE.BoxGeometry(0.76, 0.08, 0.46),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.3 })
        );
        dPlinth.position.set(0, 0.04, 0);
        modelGroup.add(dPlinth);
        const dHeaterCab = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.38, 0.38),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26, metalness: 0.18 })
        );
        dHeaterCab.position.set(-0.22, 0.27, -0.02);
        dHeaterCab.castShadow = true;
        modelGroup.add(dHeaterCab);
        const dFlask = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 14, 12),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.5 })
        );
        dFlask.position.set(-0.22, 0.22, 0.06);
        modelGroup.add(dFlask);
        const dCoil = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.02, 16),
          new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 1.2 })
        );
        dCoil.position.set(-0.22, 0.14, 0.06);
        modelGroup.add(dCoil);
        const dCondenser = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.15, 0.28),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.78, roughness: 0.22 })
        );
        dCondenser.position.set(0.02, 0.33, -0.02);
        modelGroup.add(dCondenser);
        const dRecCab = new THREE.Mesh(
          new THREE.BoxGeometry(0.26, 0.38, 0.38),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26, metalness: 0.18 })
        );
        dRecCab.position.set(0.24, 0.27, -0.02);
        dRecCab.castShadow = true;
        modelGroup.add(dRecCab);
        const dCyl = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.032, 0.20, 12),
          new THREE.MeshPhysicalMaterial({ color: 0xfef08a, transparent: true, opacity: 0.7 })
        );
        dCyl.position.set(0.24, 0.19, 0.06);
        modelGroup.add(dCyl);
        const dScr = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.11), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
        dScr.position.set(0.02, 0.18, 0.185);
        modelGroup.add(dScr);
      } else if (spot.instrumentId === 'generic_pour_cloud_point') {
        // Automated Pour / Cloud Point & CFPP Cryo Analyzer
        const pcBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.22, 0.48),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28, metalness: 0.15 })
        );
        pcBody.position.set(0, 0.11, 0);
        pcBody.castShadow = true;
        modelGroup.add(pcBody);
        const pcDeck = new THREE.Mesh(
          new THREE.BoxGeometry(0.64, 0.03, 0.44),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 })
        );
        pcDeck.position.set(0, 0.23, 0);
        modelGroup.add(pcDeck);
        [-0.16, 0.16].forEach((wx, idx) => {
          const well = new THREE.Mesh(
            new THREE.CylinderGeometry(0.095, 0.10, 0.10, 18),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.22 })
          );
          well.position.set(wx, 0.29, -0.04);
          modelGroup.add(well);
          const head = new THREE.Mesh(
            new THREE.CylinderGeometry(0.045, 0.055, 0.11, 14),
            new THREE.MeshStandardMaterial({ color: idx === 0 ? 0x0284c7 : 0x059669, roughness: 0.3 })
          );
          head.position.set(wx, 0.39, -0.04);
          modelGroup.add(head);
        });
        const pcScr = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.12), new THREE.MeshBasicMaterial({ color: 0x0ea5e9 }));
        pcScr.rotation.x = -0.5;
        pcScr.position.set(0, 0.28, 0.18);
        modelGroup.add(pcScr);
      } else if (spot.instrumentId === 'generic_rvp_vapor_pressure') {
        // Mini-Method Reid Vapor Pressure Analyzer (ASTM D5191)
        const rvBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.58, 0.24, 0.46),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.18 })
        );
        rvBase.position.set(0, 0.12, 0);
        rvBase.castShadow = true;
        modelGroup.add(rvBase);
        const rvPiston = new THREE.Mesh(
          new THREE.CylinderGeometry(0.095, 0.105, 0.20, 18),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
        );
        rvPiston.position.set(-0.15, 0.34, -0.04);
        modelGroup.add(rvPiston);
        const rvRing = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.06, 0.06, 14),
          new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.6 })
        );
        rvRing.position.set(-0.15, 0.46, -0.04);
        modelGroup.add(rvRing);
        const rvTray = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.15, 0.05, 18),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 })
        );
        rvTray.position.set(0.14, 0.26, 0.04);
        modelGroup.add(rvTray);
        const rvScr = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.11), new THREE.MeshBasicMaterial({ color: 0x0284c7 }));
        rvScr.rotation.x = -0.35;
        rvScr.position.set(-0.10, 0.28, 0.21);
        modelGroup.add(rvScr);
      } else if (spot.instrumentId === 'generic_octane_cetane_analyzer') {
        // NIR Octane & Cetane Number Fuel Analyzer
        const ocBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.64, 0.20, 0.48),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.32, metalness: 0.38 })
        );
        ocBody.position.set(0, 0.10, 0);
        ocBody.castShadow = true;
        modelGroup.add(ocBody);
        const ocWell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.14, 0.08, 20),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.82, roughness: 0.2 })
        );
        ocWell.position.set(-0.12, 0.24, -0.02);
        modelGroup.add(ocWell);
        const ocCup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.085, 0.085, 0.10, 16),
          new THREE.MeshPhysicalMaterial({ color: 0xfde047, transparent: true, opacity: 0.72 })
        );
        ocCup.position.set(-0.12, 0.29, -0.02);
        modelGroup.add(ocCup);
        const ocLid = new THREE.Mesh(
          new THREE.CylinderGeometry(0.12, 0.12, 0.03, 18),
          new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3 })
        );
        ocLid.rotation.x = -0.75;
        ocLid.position.set(-0.12, 0.34, -0.14);
        modelGroup.add(ocLid);
        const ocScr = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.14), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
        ocScr.rotation.x = -0.35;
        ocScr.position.set(0.16, 0.26, 0.02);
        modelGroup.add(ocScr);
      } else if (spot.instrumentId === 'generic_gc_ms') {
        // Coupled GC-MS Single Quadrupole System
        const gcmTray = new THREE.Mesh(
          new THREE.BoxGeometry(0.88, 0.04, 0.50),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 })
        );
        gcmTray.position.set(0, 0.02, 0);
        modelGroup.add(gcmTray);
        const gcBox = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.36, 0.38),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26, metalness: 0.2 })
        );
        gcBox.position.set(-0.25, 0.22, -0.02);
        gcBox.castShadow = true;
        modelGroup.add(gcBox);
        const gcDoor = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.22, 0.02),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.25 })
        );
        gcDoor.position.set(-0.25, 0.20, 0.175);
        modelGroup.add(gcDoor);
        const asHead = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.20, 0.14),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3 })
        );
        asHead.position.set(-0.22, 0.49, 0);
        modelGroup.add(asHead);
        const bridge = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.035, 0.18, 12),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.5, roughness: 0.3 })
        );
        bridge.rotation.z = Math.PI / 2;
        bridge.position.set(-0.02, 0.28, -0.02);
        modelGroup.add(bridge);
        const msdBox = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.28, 0.36),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26, metalness: 0.25 })
        );
        msdBox.position.set(0.22, 0.18, -0.02);
        msdBox.castShadow = true;
        modelGroup.add(msdBox);
        const vacCyl = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.11, 0.26, 18),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
        );
        vacCyl.rotation.z = Math.PI / 2;
        vacCyl.position.set(0.22, 0.29, -0.02);
        modelGroup.add(vacCyl);
        const msdScr = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.10), new THREE.MeshBasicMaterial({ color: 0x0284c7 }));
        msdScr.position.set(0.22, 0.14, 0.165);
        modelGroup.add(msdScr);
      } else if (spot.instrumentId === 'generic_cod_reactor_photometer') {
        // 24-Well Dual-Zone COD 150C Reactor & EPA Barcode Photometer
        const codDeck = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.44), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 }));
        codDeck.position.set(0, 0.02, 0);
        modelGroup.add(codDeck);
        const reactorBlock = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.32), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }));
        reactorBlock.position.set(-0.18, 0.15, 0);
        reactorBlock.castShadow = true;
        modelGroup.add(reactorBlock);
        const reactorTrim = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.04, 0.33), new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.3 }));
        reactorTrim.position.set(-0.18, 0.26, 0);
        modelGroup.add(reactorTrim);
        [-0.24, -0.18, -0.12].forEach((vx, idx) => {
          const v = new THREE.Mesh(
            new THREE.CylinderGeometry(0.018, 0.018, 0.12, 10),
            new THREE.MeshStandardMaterial({ color: idx === 2 ? 0x10b981 : 0xf59e0b, roughness: 0.2 })
          );
          v.position.set(vx, 0.32, 0);
          modelGroup.add(v);
        });
        const blastLid = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.03, 0.26),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.55 })
        );
        blastLid.rotation.x = -0.35;
        blastLid.position.set(-0.18, 0.39, -0.04);
        modelGroup.add(blastLid);
        const photoUnit = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.22, 0.34), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.26 }));
        photoUnit.position.set(0.18, 0.15, 0);
        photoUnit.castShadow = true;
        modelGroup.add(photoUnit);
        const wellCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 14), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 }));
        wellCyl.position.set(0.18, 0.29, -0.06);
        modelGroup.add(wellCyl);
        const photoScr = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.12), new THREE.MeshBasicMaterial({ color: 0x0284c7 }));
        photoScr.rotation.x = -0.45;
        photoScr.position.set(0.18, 0.28, 0.08);
        modelGroup.add(photoScr);
      } else if (spot.instrumentId === 'generic_bod_respirometer') {
        // BOD5 20C Incubator Chamber + 6 Amber Bottles + Telemetry Display
        const bodBody = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.48, 0.44), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }));
        bodBody.position.set(-0.08, 0.24, 0);
        bodBody.castShadow = true;
        modelGroup.add(bodBody);
        const bodBand = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.05, 0.45), new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3 }));
        bodBand.position.set(-0.08, 0.48, 0);
        modelGroup.add(bodBand);
        const bodDoorGlass = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.36, 0.03),
          new THREE.MeshPhysicalMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.35 })
        );
        bodDoorGlass.position.set(-0.08, 0.22, 0.22);
        modelGroup.add(bodDoorGlass);
        [-0.18, -0.08, 0.02].forEach((bx) => {
          const btl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.038, 0.04, 0.18, 12),
            new THREE.MeshPhysicalMaterial({ color: 0x92400e, transparent: true, opacity: 0.78 })
          );
          btl.position.set(bx, 0.18, 0.04);
          modelGroup.add(btl);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.05, 12), new THREE.MeshStandardMaterial({ color: 0x10b981 }));
          cap.position.set(bx, 0.29, 0.04);
          modelGroup.add(cap);
        });
        const rfBox = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.26, 0.26), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 }));
        rfBox.position.set(0.30, 0.13, 0.04);
        modelGroup.add(rfBox);
        const rfScr = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.12), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        rfScr.rotation.x = -0.35;
        rfScr.position.set(0.30, 0.29, 0.08);
        modelGroup.add(rfScr);
      } else if (spot.instrumentId === 'generic_jar_tester') {
        // 6-Paddle Flocculation Jar Tester (ASTM D2035)
        const jtBase = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.07, 0.38), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 }));
        jtBase.position.set(0, 0.035, 0);
        jtBase.castShadow = true;
        modelGroup.add(jtBase);
        const jtGlow = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.02, 0.16), new THREE.MeshBasicMaterial({ color: 0xbae6fd }));
        jtGlow.position.set(0.05, 0.075, 0.04);
        modelGroup.add(jtGlow);
        const jtBack = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.28, 0.03), new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.9 }));
        jtBack.position.set(0.05, 0.21, -0.14);
        modelGroup.add(jtBack);
        const jtGantry = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.08, 0.12), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25 }));
        jtGantry.position.set(0.05, 0.48, 0.03);
        modelGroup.add(jtGantry);
        [-0.31, 0.40].forEach((px) => {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 10), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85 }));
          post.position.set(px, 0.27, -0.04);
          modelGroup.add(post);
        });
        [-0.18, -0.04, 0.10, 0.24].forEach((jx, idx) => {
          const jar = new THREE.Mesh(
            new THREE.CylinderGeometry(0.048, 0.048, 0.20, 14),
            new THREE.MeshPhysicalMaterial({ color: idx < 2 ? 0xb45309 : 0x38bdf8, transparent: true, opacity: 0.65 })
          );
          jar.position.set(jx, 0.18, 0.04);
          modelGroup.add(jar);
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.36, 8), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85 }));
          rod.position.set(jx, 0.28, 0.04);
          modelGroup.add(rod);
        });
        const jtScr = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.09), new THREE.MeshBasicMaterial({ color: 0x0284c7 }));
        jtScr.rotation.x = -0.45;
        jtScr.position.set(-0.34, 0.16, 0.12);
        modelGroup.add(jtScr);
      } else if (spot.instrumentId === 'generic_lc_ms_ms') {
        // Coupled PFAS-Free UHPLC + Triple Quadrupole MS/MS System
        const lcmDeck = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.04, 0.50), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 }));
        lcmDeck.position.set(0, 0.02, 0);
        modelGroup.add(lcmDeck);
        const lcTower = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.40, 0.36), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26 }));
        lcTower.position.set(-0.27, 0.24, -0.02);
        lcTower.castShadow = true;
        modelGroup.add(lcTower);
        const lcStripe = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.04, 0.37), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.25 }));
        lcStripe.position.set(-0.27, 0.42, -0.02);
        modelGroup.add(lcStripe);
        [0x38bdf8, 0x10b981, 0xf59e0b].forEach((bCol, bi) => {
          const sb = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.09, 10), new THREE.MeshPhysicalMaterial({ color: bCol, transparent: true, opacity: 0.72 }));
          sb.position.set(-0.34 + bi * 0.07, 0.49, -0.02);
          modelGroup.add(sb);
        });
        const esiBridge = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 12), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85 }));
        esiBridge.rotation.z = Math.PI / 2;
        esiBridge.position.set(-0.06, 0.30, 0.04);
        modelGroup.add(esiBridge);
        const qqqBox = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.36, 0.40), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26, metalness: 0.22 }));
        qqqBox.position.set(0.21, 0.22, -0.02);
        qqqBox.castShadow = true;
        modelGroup.add(qqqBox);
        const qqqWin = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.10, 0.02), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        qqqWin.position.set(0.20, 0.30, 0.185);
        modelGroup.add(qqqWin);
        const qqqScr = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.10), new THREE.MeshBasicMaterial({ color: 0x0284c7 }));
        qqqScr.position.set(0.20, 0.14, 0.185);
        modelGroup.add(qqqScr);
      } else if (spot.instrumentId === 'generic_mercury_analyzer') {
        // CVAFS Ultra-Trace Mercury Analyzer (EPA 1631)
        const hgDeck = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.04, 0.44), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 }));
        hgDeck.position.set(0, 0.02, 0);
        modelGroup.add(hgDeck);
        const snclBtl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.15, 12), new THREE.MeshPhysicalMaterial({ color: 0x92400e, transparent: true, opacity: 0.78 }));
        snclBtl.position.set(-0.34, 0.115, -0.06);
        modelGroup.add(snclBtl);
        const glsCol = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.19, 12), new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 }));
        glsCol.position.set(-0.14, 0.16, 0);
        modelGroup.add(glsCol);
        const goldTrap = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.28), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }));
        goldTrap.position.set(0.04, 0.16, 0);
        modelGroup.add(goldTrap);
        const heaterRing = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.01, 8, 14), new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.8 }));
        heaterRing.rotation.x = Math.PI / 2;
        heaterRing.position.set(0.04, 0.29, 0);
        modelGroup.add(heaterRing);
        const cvafsOptical = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 0.32), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32 }));
        cvafsOptical.position.set(0.28, 0.18, 0);
        cvafsOptical.castShadow = true;
        modelGroup.add(cvafsOptical);
        const hgUvGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 12), new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x9333ea, emissiveIntensity: 0.9 }));
        hgUvGlow.rotation.z = Math.PI / 2;
        hgUvGlow.position.set(0.22, 0.29, 0);
        modelGroup.add(hgUvGlow);
        const cvafsScr = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.10), new THREE.MeshBasicMaterial({ color: 0x06b6d4 }));
        cvafsScr.position.set(0.28, 0.14, 0.165);
        modelGroup.add(cvafsScr);
      } else if (spot.instrumentId === 'generic_texture_analyzer') {
        // Food & Gel Texture Profile Analyzer (TPA / Bloom)
        const txBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.48), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 }));
        txBase.position.set(0, 0.03, 0);
        modelGroup.add(txBase);
        const txStage = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.03, 0.34), new THREE.MeshStandardMaterial({ color: 0xdbeafe, metalness: 0.85, roughness: 0.2 }));
        txStage.position.set(-0.06, 0.075, 0.03);
        modelGroup.add(txStage);
        const txSample = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 0.10), new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.65 }));
        txSample.position.set(-0.06, 0.13, 0.03);
        modelGroup.add(txSample);
        const txTower = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.66, 0.16), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }));
        txTower.position.set(-0.06, 0.39, -0.15);
        modelGroup.add(txTower);
        const txArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.22), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.28 }));
        txArm.position.set(-0.06, 0.36, -0.02);
        modelGroup.add(txArm);
        const txPlunger = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 14), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.88 }));
        txPlunger.position.set(-0.06, 0.19, 0.03);
        modelGroup.add(txPlunger);
        const txPod = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.18, 0.26), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3 }));
        txPod.position.set(0.21, 0.15, 0.04);
        modelGroup.add(txPod);
        const txScr = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.11), new THREE.MeshBasicMaterial({ color: 0x0ea5e9 }));
        txScr.position.set(0.21, 0.26, 0.08);
        txScr.rotation.x = -0.35;
        modelGroup.add(txScr);
      } else if (spot.instrumentId === 'generic_rancimat_stability') {
        // 8-Channel Rancimat Oil & Fat Oxidative Stability Analyzer
        const rcDeck = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.16, 0.46), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }));
        rcDeck.position.set(0, 0.08, 0);
        modelGroup.add(rcDeck);
        const rcBlock = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.18), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65 }));
        rcBlock.position.set(0, 0.19, 0.11);
        modelGroup.add(rcBlock);
        for (let ch = 0; ch < 6; ch++) {
          const rx = -0.30 + ch * 0.12;
          const rTube = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.18, 10), new THREE.MeshPhysicalMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.68 }));
          rTube.position.set(rx, 0.29, 0.11);
          modelGroup.add(rTube);
          const cCell = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.14, 10), new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.58 }));
          cCell.position.set(rx, 0.24, -0.09);
          modelGroup.add(cCell);
        }
        const rcScr = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.10), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        rcScr.position.set(0, 0.10, 0.235);
        modelGroup.add(rcScr);
      } else if (spot.instrumentId === 'generic_fiber_analyzer') {
        // 6-Position Weende / Van Soest Crude Fiber Extractor
        const fbBase = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.08, 0.44), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 }));
        fbBase.position.set(0, 0.04, 0);
        modelGroup.add(fbBase);
        const fbSpine = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.46, 0.18), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }));
        fbSpine.position.set(0, 0.31, -0.10);
        modelGroup.add(fbSpine);
        const fbHood = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.08, 0.28), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 }));
        fbHood.position.set(0, 0.56, -0.04);
        modelGroup.add(fbHood);
        for (let fc = 0; fc < 6; fc++) {
          const cx = -0.32 + fc * 0.128;
          const fCol = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.28, 10), new THREE.MeshPhysicalMaterial({ color: fc % 2 === 0 ? 0xfbbf24 : 0x38bdf8, transparent: true, opacity: 0.55 }));
          fCol.position.set(cx, 0.28, 0.08);
          modelGroup.add(fCol);
        }
        const fbScr = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.08), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
        fbScr.position.set(0, 0.09, 0.225);
        fbScr.rotation.x = -0.3;
        modelGroup.add(fbScr);
      } else if (spot.instrumentId === 'generic_nir_food_analyzer') {
        // FT-NIR Rapid Food & Grain Analyzer
        const nrBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.28, 0.48), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 }));
        nrBody.position.set(-0.12, 0.14, 0);
        modelGroup.add(nrBody);
        const nrStripe = new THREE.Mesh(new THREE.BoxGeometry(0.57, 0.04, 0.03), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.2 }));
        nrStripe.position.set(-0.12, 0.22, 0.235);
        modelGroup.add(nrStripe);
        const nrDish = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 18), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.75 }));
        nrDish.position.set(-0.12, 0.30, 0.04);
        modelGroup.add(nrDish);
        const nrMon = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.04), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 }));
        nrMon.position.set(0.28, 0.26, 0.02);
        nrMon.rotation.x = -0.22;
        modelGroup.add(nrMon);
        const nrScr = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.16), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        nrScr.position.set(0.28, 0.26, 0.045);
        nrScr.rotation.x = -0.22;
        modelGroup.add(nrScr);
      } else if (spot.instrumentId === 'generic_headspace_gas_analyzer') {
        // MAP Packaging Headspace O2 / CO2 Gas Analyzer
        const mpBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.34), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.32 }));
        mpBase.position.set(-0.16, 0.12, 0);
        modelGroup.add(mpBase);
        const mpScr = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.12), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        mpScr.position.set(-0.16, 0.15, 0.175);
        modelGroup.add(mpScr);
        const mpPack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.10, 0.24), new THREE.MeshPhysicalMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.65 }));
        mpPack.position.set(0.24, 0.06, 0.02);
        modelGroup.add(mpPack);
        const mpNeedle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.16, 8), new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.7 }));
        mpNeedle.position.set(0.24, 0.16, 0.02);
        modelGroup.add(mpNeedle);
      } else if (spot.instrumentId === 'generic_orbital_shaker') {
        const shBase = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 0.46), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3 }));
        shBase.position.set(0, 0.07, 0);
        modelGroup.add(shBase);
        const shPlat = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.04, 0.42), new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.4 }));
        shPlat.position.set(0, 0.16, 0);
        modelGroup.add(shPlat);
        [-0.12, 0.12].forEach((fx) => {
          const flask = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 0.16, 12), new THREE.MeshPhysicalMaterial({ color: 0xfde68a, transparent: true, opacity: 0.65 }));
          flask.position.set(fx, 0.26, 0);
          modelGroup.add(flask);
        });
      } else if (spot.instrumentId === 'generic_steam_autoclave') {
        const isWasteAutoclave = spot.shortLabel === 'WASTE AUTOCLAVE';
        const acBody = new THREE.Mesh(
          new THREE.BoxGeometry(0.58, 0.66, 0.54),
          new THREE.MeshStandardMaterial({
            color: isWasteAutoclave ? 0xdc2626 : 0xdbeafe,
            metalness: isWasteAutoclave ? 0.28 : 0.65,
            roughness: 0.26,
          })
        );
        acBody.position.set(0, 0.33, 0);
        modelGroup.add(acBody);
        const acStripe = new THREE.Mesh(
          new THREE.BoxGeometry(0.60, 0.10, 0.56),
          new THREE.MeshStandardMaterial({ color: isWasteAutoclave ? 0xfacc15 : 0x0284c7, roughness: 0.28 })
        );
        acStripe.position.set(0, 0.60, 0);
        modelGroup.add(acStripe);
        const acDoor = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.18, 0.06, 16),
          new THREE.MeshStandardMaterial({ color: isWasteAutoclave ? 0xfacc15 : 0x334155, metalness: 0.75 })
        );
        acDoor.rotation.x = Math.PI / 2;
        acDoor.position.set(0, 0.34, 0.28);
        modelGroup.add(acDoor);
      } else if (spot.instrumentId === 'generic_dry_heat_oven') {
        const dhBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.62, 0.48), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }));
        dhBody.position.set(0, 0.31, 0);
        modelGroup.add(dhBody);
        const dhWin = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.30, 0.04), new THREE.MeshPhysicalMaterial({ color: 0xfb923c, transparent: true, opacity: 0.5 }));
        dhWin.position.set(0, 0.30, 0.25);
        modelGroup.add(dhWin);
      } else if (spot.instrumentId === 'generic_microbial_incubator') {
        const incBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.70, 0.50), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }));
        incBody.position.set(0, 0.35, 0);
        modelGroup.add(incBody);
        const incGlass = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.50, 0.04), new THREE.MeshPhysicalMaterial({ color: 0x99f6e4, transparent: true, opacity: 0.45 }));
        incGlass.position.set(0, 0.32, 0.26);
        modelGroup.add(incGlass);
      } else if (spot.instrumentId === 'generic_colony_counter') {
        const ccBase = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.44), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3 }));
        ccBase.position.set(0, 0.07, 0);
        modelGroup.add(ccBase);
        const ccRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.018, 10, 20), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.8 }));
        ccRing.rotation.x = Math.PI / 2;
        ccRing.position.set(0, 0.15, 0);
        modelGroup.add(ccRing);
        const ccLens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 16), new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.5 }));
        ccLens.position.set(0, 0.36, 0);
        modelGroup.add(ccLens);
      } else if (spot.instrumentId === 'generic_laminar_flow_cabinet') {
        const lafDeck = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.54), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 }));
        lafDeck.position.set(0, 0.11, 0);
        modelGroup.add(lafDeck);
        const lafBack = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.56, 0.10), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.28 }));
        lafBack.position.set(0, 0.38, -0.22);
        modelGroup.add(lafBack);
        const lafPlenum = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.14, 0.54), new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.25 }));
        lafPlenum.position.set(0, 0.68, 0);
        modelGroup.add(lafPlenum);
        const lafSash = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.34, 0.03), new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.38 }));
        lafSash.position.set(0, 0.44, 0.24);
        modelGroup.add(lafSash);
      } else if (spot.instrumentId === 'generic_membrane_filtration_manifold') {
        const mfBar = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.20), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 }));
        mfBar.position.set(0, 0.06, 0);
        modelGroup.add(mfBar);
        [-0.22, 0, 0.22].forEach((mx) => {
          const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.05, 0.22, 14), new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.55 }));
          funnel.position.set(mx, 0.20, 0);
          modelGroup.add(funnel);
        });
      } else if (spot.instrumentId === 'generic_lal_endotoxin_reader') {
        const lalBody = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.28, 0.46), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25 }));
        lalBody.position.set(0, 0.14, -0.04);
        modelGroup.add(lalBody);
        const lalBand = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.47), new THREE.MeshStandardMaterial({ color: 0x4f46e5 }));
        lalBand.position.set(0, 0.24, -0.04);
        modelGroup.add(lalBand);
        const lalTray = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.03, 0.20), new THREE.MeshStandardMaterial({ color: 0xfacc15 }));
        lalTray.position.set(0, 0.12, 0.26);
        modelGroup.add(lalTray);
      } else if (spot.instrumentId === 'generic_steritest_pump') {
        const stBase = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.22, 0.44), new THREE.MeshStandardMaterial({ color: 0xdbeafe, metalness: 0.78, roughness: 0.2 }));
        stBase.position.set(-0.06, 0.11, 0);
        modelGroup.add(stBase);
        const stHead = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.5 }));
        stHead.position.set(-0.06, 0.25, 0);
        modelGroup.add(stHead);
        [-0.10, 0.10].forEach((cz) => {
          const can = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 12), new THREE.MeshPhysicalMaterial({ color: 0xfef08a, transparent: true, opacity: 0.6 }));
          can.position.set(0.28, 0.12, cz);
          modelGroup.add(can);
        });
      } else if (spot.instrumentId === 'generic_airborne_particle_counter') {
        const apcBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.34), new THREE.MeshStandardMaterial({ color: 0xdbeafe, metalness: 0.72, roughness: 0.22 }));
        apcBox.position.set(0, 0.14, 0);
        modelGroup.add(apcBox);
        const apcTrim = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.05, 0.35), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
        apcTrim.position.set(0, 0.26, 0);
        modelGroup.add(apcTrim);
        const apcProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.02, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85 }));
        apcProbe.position.set(-0.10, 0.38, 0);
        modelGroup.add(apcProbe);
      } else if (spot.instrumentId === 'generic_microbial_air_sampler') {
        const masBody = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.26, 16), new THREE.MeshStandardMaterial({ color: 0xdbeafe, metalness: 0.72, roughness: 0.22 }));
        masBody.position.set(0, 0.13, 0);
        modelGroup.add(masBody);
        const masCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 16), new THREE.MeshStandardMaterial({ color: 0x10b981 }));
        masCollar.position.set(0, 0.27, 0);
        modelGroup.add(masCollar);
        const masHead = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.06, 16), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.8 }));
        masHead.position.set(0, 0.32, 0);
        modelGroup.add(masHead);
      } else if (spot.instrumentId === 'generic_bi_auto_reader') {
        const biBase = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.16, 0.38), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28 }));
        biBase.position.set(0, 0.08, 0);
        modelGroup.add(biBase);
        const biBand = new THREE.Mesh(new THREE.BoxGeometry(0.51, 0.04, 0.39), new THREE.MeshStandardMaterial({ color: 0xf97316 }));
        biBand.position.set(0, 0.15, 0);
        modelGroup.add(biBand);
        [-0.14, -0.05, 0.05, 0.14].forEach((vx, idx) => {
          const cap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.025, 0.025, 0.08, 10),
            new THREE.MeshStandardMaterial({ color: idx === 3 ? 0xfacc15 : 0x10b981 })
          );
          cap.position.set(vx, 0.20, -0.04);
          modelGroup.add(cap);
        });
      } else if (spot.instrumentId === 'generic_media_preparator_pourer') {
        const mpBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.18, 0.44), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26 }));
        mpBase.position.set(0, 0.09, 0);
        modelGroup.add(mpBase);
        const mpDome = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.24, 16), new THREE.MeshPhysicalMaterial({ color: 0xc4b5fd, transparent: true, opacity: 0.42 }));
        mpDome.position.set(-0.11, 0.30, 0);
        modelGroup.add(mpDome);
        const mpBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.22, 12), new THREE.MeshPhysicalMaterial({ color: 0xfef08a, transparent: true, opacity: 0.6 }));
        mpBottle.position.set(0.20, 0.28, 0);
        modelGroup.add(mpBottle);
      } else if (spot.instrumentId === 'generic_stomacher_homogenizer') {
        const stHome = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.38, 0.36), new THREE.MeshStandardMaterial({ color: 0xdbeafe, metalness: 0.72, roughness: 0.22 }));
        stHome.position.set(0, 0.19, 0);
        modelGroup.add(stHome);
        const stBezel = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.06, 0.37), new THREE.MeshStandardMaterial({ color: 0x10b981 }));
        stBezel.position.set(0, 0.36, 0);
        modelGroup.add(stBezel);
        const stWin = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.03), new THREE.MeshPhysicalMaterial({ color: 0xfef08a, transparent: true, opacity: 0.55 }));
        stWin.position.set(0, 0.18, 0.19);
        modelGroup.add(stWin);
      } else if (spot.instrumentId === 'generic_biological_microscope') {
        const micBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.42), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28 }));
        micBase.position.set(0, 0.04, 0);
        modelGroup.add(micBase);
        const micArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.36, 0.14), new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.3 }));
        micArm.position.set(0, 0.24, -0.12);
        modelGroup.add(micArm);
        const micStage = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.24), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
        micStage.position.set(0, 0.18, 0.06);
        modelGroup.add(micStage);
        const micHead = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.18, 12), new THREE.MeshStandardMaterial({ color: 0x334155 }));
        micHead.rotation.x = 0.45;
        micHead.position.set(0, 0.42, 0.06);
        modelGroup.add(micHead);
      } else if (spot.instrumentId === 'generic_microbial_id_system') {
        const idBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.38), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26 }));
        idBox.position.set(-0.08, 0.18, 0);
        modelGroup.add(idBox);
        const idTop = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.05, 0.39), new THREE.MeshStandardMaterial({ color: 0x6366f1 }));
        idTop.position.set(-0.08, 0.35, 0);
        modelGroup.add(idTop);
        const densiBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.24), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
        densiBox.position.set(0.28, 0.07, 0.05);
        modelGroup.add(densiBox);
        const mcfVial = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.18, 10), new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.72 }));
        mcfVial.position.set(0.28, 0.18, 0.05);
        modelGroup.add(mcfVial);
      } else if (spot.instrumentId === 'generic_anaerobic_chamber') {
        const anaBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.10, 0.44), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 }));
        anaBase.position.set(0, 0.05, 0);
        modelGroup.add(anaBase);
        const anaHood = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.34, 0.38), new THREE.MeshPhysicalMaterial({ color: 0x99f6e4, transparent: true, opacity: 0.42 }));
        anaHood.position.set(-0.04, 0.27, 0);
        modelGroup.add(anaHood);
        const anaLock = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.16, 14), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8 }));
        anaLock.rotation.z = Math.PI / 2;
        anaLock.position.set(0.28, 0.24, 0);
        modelGroup.add(anaLock);
      } else if (spot.instrumentId === 'generic_antibiotic_zone_reader') {
        const zrBase = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.12, 0.44), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28 }));
        zrBase.position.set(0, 0.06, 0);
        modelGroup.add(zrBase);
        const zrTray = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.32), new THREE.MeshPhysicalMaterial({ color: 0xfef08a, transparent: true, opacity: 0.55 }));
        zrTray.position.set(0, 0.135, 0.02);
        modelGroup.add(zrTray);
        const zrCol = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.34, 0.10), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
        zrCol.position.set(0, 0.28, -0.16);
        modelGroup.add(zrCol);
        const zrCam = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
        zrCam.position.set(0, 0.42, 0.02);
        modelGroup.add(zrCam);
      } else if (spot.instrumentId === 'generic_atp_bioluminometer') {
        const atpDock = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.32), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }));
        atpDock.position.set(-0.08, 0.06, 0);
        modelGroup.add(atpDock);
        const atpMeter = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.10), new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.28 }));
        atpMeter.rotation.x = -0.22;
        atpMeter.position.set(-0.08, 0.24, 0);
        modelGroup.add(atpMeter);
        const atpSwab = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.24, 10), new THREE.MeshPhysicalMaterial({ color: 0x34d399, transparent: true, opacity: 0.65 }));
        atpSwab.position.set(0.18, 0.14, 0.04);
        modelGroup.add(atpSwab);
      } else if (spot.instrumentId === 'generic_franz_diffusion_tester') {
        const fRack = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.12, 0.42), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3 }));
        fRack.position.set(0, 0.06, 0);
        modelGroup.add(fRack);
        [-0.22, -0.07, 0.07, 0.22].forEach((fx) => {
          const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 10), new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.58 }));
          cell.position.set(fx, 0.22, 0.04);
          modelGroup.add(cell);
        });
        const syrBank = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.18), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }));
        syrBank.position.set(0.18, 0.22, -0.10);
        modelGroup.add(syrBank);
      } else if (spot.instrumentId === 'generic_dsc_thermal_analyzer') {
        const dscBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.42), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.26 }));
        dscBox.position.set(-0.08, 0.11, 0);
        modelGroup.add(dscBox);
        const furnace = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.12, 16), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85 }));
        furnace.position.set(-0.14, 0.27, 0.06);
        modelGroup.add(furnace);
        const cryo = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.28, 0.36), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 }));
        cryo.position.set(0.24, 0.14, 0);
        modelGroup.add(cryo);
      } else if (spot.instrumentId === 'generic_dls_zeta_analyzer') {
        const dlsChassis = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.40), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.26 }));
        dlsChassis.position.set(0, 0.12, 0);
        modelGroup.add(dlsChassis);
        const dlsLid = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.05, 0.42), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 }));
        dlsLid.position.set(0, 0.26, 0);
        modelGroup.add(dlsLid);
        const dlsBeam = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.04), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
        dlsBeam.position.set(0, 0.14, 0.21);
        modelGroup.add(dlsBeam);
      } else if (spot.instrumentId === 'generic_filter_integrity_tester') {
        const fitConsole = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.26, 0.32), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.82, roughness: 0.2 }));
        fitConsole.position.set(-0.10, 0.13, 0);
        modelGroup.add(fitConsole);
        const fitHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.30, 14), new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.62 }));
        fitHousing.position.set(0.20, 0.18, 0.02);
        modelGroup.add(fitHousing);
      } else if (spot.instrumentId === 'generic_vhp_biodecontamination_unit') {
        const vhpCart = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.72, 0.44), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.82, roughness: 0.22 }));
        vhpCart.position.set(0, 0.36, 0);
        modelGroup.add(vhpCart);
        const vhpNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0x10b981 }));
        vhpNozzle.position.set(0.12, 0.80, -0.06);
        modelGroup.add(vhpNozzle);
        const vhpBeacon = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.14, 10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        vhpBeacon.position.set(-0.16, 0.78, 0.12);
        modelGroup.add(vhpBeacon);
      } else {
        // Sleek research chassis for other instruments (Spectroscopy, IC, Hardness, etc.)
        const chassis = new THREE.Mesh(
          new THREE.BoxGeometry(0.58, 0.32, 0.48),
          new THREE.MeshStandardMaterial({
            color: isDarkMode ? 0x334155 : 0xcbd5e1,
            metalness: 0.5,
            roughness: 0.25,
          })
        );
        chassis.position.set(0, 0.16, 0);
        chassis.castShadow = true;
        modelGroup.add(chassis);

        const screen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.22, 0.15),
          new THREE.MeshBasicMaterial({ color: 0x0284c7 })
        );
        screen.position.set(-0.12, 0.18, 0.245);
        modelGroup.add(screen);
      }

      const dummyLabelGroup = new THREE.Group();
      dummyLabelGroup.visible = false;
      const dummySprite = new THREE.Sprite();
      const dummyStem = new THREE.Line();
      const dummyDot = new THREE.Mesh();

      equipmentEntriesRef.current.push({
        spot,
        instrument: instObj,
        equipGroup,
        padMesh,
        outline,
        beaconRing,
        markerDisc,
        modelGroup,
        anchorPos: new THREE.Vector3(spot.x, spot.y + 0.36, spot.z),
        labelGroup: dummyLabelGroup,
        labelSprite: dummySprite,
        labelStem: dummyStem,
        labelDot: dummyDot,
        labelVisualKey: '',
      });
    });

    // Compute exact world-space Box3 top-center anchor & attach real 3D Sprite + stem labels in scene space
    // (ZERO X/Z displacement, ZERO HTML overlay, ZERO vertical repulsion across rooms)
    roomsGroup.updateMatrixWorld(true);
    const equipAnchorBox = new THREE.Box3();
    const equipAnchorCenter = new THREE.Vector3();
    const sharedAnchorDotGeo = new THREE.SphereGeometry(0.032, 10, 10);
    const placedLabelAnchorsByRoom: Record<string, { x: number; z: number; topY: number; stemH: number }[]> = {};
    const labelRootGroup = new THREE.Group();
    scene.add(labelRootGroup);

    equipmentEntriesRef.current.forEach((entry) => {
      equipAnchorBox.setFromObject(entry.modelGroup);
      let baseX = entry.spot.x;
      let baseZ = entry.spot.z;
      let maxY = entry.spot.y + 0.32;

      if (!equipAnchorBox.isEmpty()) {
        equipAnchorBox.getCenter(equipAnchorCenter);
        baseX = equipAnchorCenter.x;
        baseZ = equipAnchorCenter.z;
        maxY = Math.max(equipAnchorBox.max.y, entry.spot.y + 0.16);
      }

      // Vertical Y-only gentle stagger if two instruments sit almost identically together on the same bench
      const roomPlaced = placedLabelAnchorsByRoom[entry.spot.roomId] || (placedLabelAnchorsByRoom[entry.spot.roomId] = []);
      let stemH = 0.24;
      for (const prev of roomPlaced) {
        const dx = baseX - prev.x;
        const dz = baseZ - prev.z;
        if (Math.hypot(dx, dz) < 0.92 && Math.abs(maxY + stemH - (prev.topY + prev.stemH)) < 0.28) {
          stemH = Math.max(stemH, prev.topY + prev.stemH + 0.31 - maxY);
        }
      }
      roomPlaced.push({ x: baseX, z: baseZ, topY: maxY, stemH });
      entry.anchorPos.set(baseX, maxY, baseZ);

      const labelGroup = new THREE.Group();
      labelGroup.position.set(baseX, maxY, baseZ);
      labelGroup.visible = false;

      // Tiny anchor bead directly on instrument Box3 top-center
      const dotMat = new THREE.MeshBasicMaterial({
        color: isDarkModeRef.current ? 0x38bdf8 : 0x0d9488,
        transparent: true,
        opacity: 0.9,
        depthTest: true,
        depthWrite: false,
      });
      dotMat.userData = { dynamicMaterial: true };
      const dotMesh = new THREE.Mesh(sharedAnchorDotGeo, dotMat);
      dotMesh.renderOrder = 19;
      labelGroup.add(dotMesh);

      // Thin vertical 3D anchor stem connecting instrument top to bottom of Sprite label
      const stemGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, stemH, 0),
      ]);
      const stemMat = new THREE.LineBasicMaterial({
        color: isDarkModeRef.current ? 0x38bdf8 : 0x0d9488,
        transparent: true,
        opacity: 0.72,
        depthTest: true,
        depthWrite: false,
      });
      stemMat.userData = { dynamicMaterial: true };
      const stemLine = new THREE.Line(stemGeo, stemMat);
      stemLine.renderOrder = 18;
      labelGroup.add(stemLine);

      // Real 3D Sprite nameplate (exact dynamic aspect, sizeAttenuation: true, depthTest: true, depthWrite: false)
      const labelText = getEquipmentLabelText(entry.spot, entry.instrument, isArabicRef.current);
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const builtTex = createEquipmentLabelCanvasTexture(
        labelText,
        isArabicRef.current,
        isDarkModeRef.current,
        'default',
        maxAniso
      );
      const spriteMat = new THREE.SpriteMaterial({
        map: builtTex.texture,
        transparent: true,
        alphaTest: 0.05,
        depthTest: true,
        depthWrite: false,
        sizeAttenuation: true,
      });
      spriteMat.userData = { dynamicMaterial: true };
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(0, stemH + builtTex.worldHeight * 0.5, 0);
      sprite.scale.set(builtTex.worldHeight * builtTex.aspect, builtTex.worldHeight, 1);
      sprite.renderOrder = 20;
      sprite.userData = {
        type: 'equipment',
        spot: entry.spot,
        instrument: entry.instrument,
        stemH,
        dynamicMaterial: true,
      };
      labelGroup.add(sprite);

      labelRootGroup.add(labelGroup);
      entry.labelGroup = labelGroup;
      entry.labelSprite = sprite;
      entry.labelStem = stemLine;
      entry.labelDot = dotMesh;
      entry.labelVisualKey = `${isArabicRef.current ? 'ar' : 'en'}|${isDarkModeRef.current ? 'd' : 'l'}|default|${labelText}`;
    });

    const refreshEquipment3DLabels = (forceRedraw = false) => {
      const curRoom = selectedRoomRef.current;
      const curIndustry = selectedIndustryRef.current;
      const curActive = activeEquipmentIdRef.current;
      const curHovered = hoveredEquipmentIdRef.current;
      const isAr = isArabicRef.current;
      const isDark = isDarkModeRef.current;
      const showRoomStage = tourStageRef.current !== 'exterior';
      const maxAniso = renderer.capabilities.getMaxAnisotropy();

      equipmentEntriesRef.current.forEach((entry) => {
        const isInActiveRoom =
          showRoomStage &&
          curRoom !== null &&
          entry.spot.roomId === curRoom.id &&
          isInstrumentInIndustry(entry.spot.instrumentId, curIndustry);

        entry.labelGroup.visible = isInActiveRoom;
        if (!isInActiveRoom) return;

        const isActive = entry.spot.instrumentId === curActive;
        const isHovered = entry.spot.instrumentId === curHovered;
        const state: EquipLabelVisualState = isActive ? 'active' : isHovered ? 'hovered' : 'default';
        const labelText = getEquipmentLabelText(entry.spot, entry.instrument, isAr);
        const nextKey = `${isAr ? 'ar' : 'en'}|${isDark ? 'd' : 'l'}|${state}|${labelText}`;

        if (forceRedraw || entry.labelVisualKey !== nextKey) {
          entry.labelVisualKey = nextKey;
          const spriteMat = entry.labelSprite.material as THREE.SpriteMaterial;
          const oldMap = spriteMat.map;
          const nextTex = createEquipmentLabelCanvasTexture(labelText, isAr, isDark, state, maxAniso);
          spriteMat.map = nextTex.texture;
          spriteMat.needsUpdate = true;
          if (oldMap) oldMap.dispose();

          const stemH = typeof entry.labelSprite.userData?.stemH === 'number' ? entry.labelSprite.userData.stemH : 0.24;
          entry.labelSprite.scale.set(nextTex.worldHeight * nextTex.aspect, nextTex.worldHeight, 1);
          entry.labelSprite.position.set(0, stemH + nextTex.worldHeight * 0.5, 0);

          const accentHex = isActive ? 0xf59e0b : isHovered ? 0x0284c7 : isDark ? 0x22d3ee : 0x0891b2;
          (entry.labelStem.material as THREE.LineBasicMaterial).color.setHex(accentHex);
          (entry.labelDot.material as THREE.MeshBasicMaterial).color.setHex(accentHex);
          entry.labelSprite.renderOrder = isActive ? 24 : isHovered ? 22 : 20;
        }
      });
    };
    refreshEquipment3DLabelsRef.current = refreshEquipment3DLabels;
    refreshEquipment3DLabels(false);

    // 8B. ARCHITECTURAL EXTERIOR BUILDING SHELL (Unified Single Scene: Exterior -> Lobby Fly-Through -> Rooms)
    const {
      centerX: extCX,
      centerZ: extCZ,
      spanX: extW,
      spanZ: extD,
      frontZ: extFrontZ,
    } = computeBuildingMetrics();
    const extH = 5.4;
    const extGroup = new THREE.Group();
    const fadeMats: THREE.Material[] = [];
    const portalMeshes: THREE.Mesh[] = [];

    const registerExtMat = <T extends THREE.Material>(mat: T, baseOpacity = 1): T => {
      mat.transparent = true;
      mat.opacity = baseOpacity;
      mat.userData = { ...(mat.userData || {}), baseOpacity };
      fadeMats.push(mat);
      return mat;
    };

    const facadeWallMat = registerExtMat(
      new THREE.MeshStandardMaterial({
        color: isDarkMode ? 0x1e293b : 0xf8fafc,
        roughness: 0.38,
        metalness: 0.12,
      }),
      1
    );
    const claddingBandMat = registerExtMat(
      new THREE.MeshStandardMaterial({
        color: laboratory.id === 'medical_lab' ? 0x0284c7 : 0x0d9488,
        roughness: 0.32,
        metalness: 0.25,
      }),
      1
    );
    const curtainGlassMat = registerExtMat(
      new THREE.MeshPhysicalMaterial({
        color: isDarkMode ? 0x0ea5e9 : 0xbae6fd,
        roughness: 0.08,
        metalness: 0.15,
      }),
      0.46
    );
    const frameMetalMat = registerExtMat(
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.25 }),
      1
    );
    const roofDeckMat = registerExtMat(
      new THREE.MeshStandardMaterial({
        color: isDarkMode ? 0x0f172a : 0xe2e8f0,
        roughness: 0.65,
        metalness: 0.1,
      }),
      1
    );

    const doorWidth = 3.6;
    const doorHeight = 3.2;
    const facadeHalfW = extW / 2;
    const sideWingW = Math.max(2.0, facadeHalfW - doorWidth / 2);

    // Front Facade (Left Wing, Right Wing, and Upper Transom above Entrance Doors)
    const leftFrontWall = new THREE.Mesh(new THREE.BoxGeometry(sideWingW, extH, 0.34), facadeWallMat);
    leftFrontWall.position.set(extCX - doorWidth / 2 - sideWingW / 2, extH / 2, extFrontZ);
    extGroup.add(leftFrontWall);

    const rightFrontWall = new THREE.Mesh(new THREE.BoxGeometry(sideWingW, extH, 0.34), facadeWallMat);
    rightFrontWall.position.set(extCX + doorWidth / 2 + sideWingW / 2, extH / 2, extFrontZ);
    extGroup.add(rightFrontWall);

    const upperEntranceWall = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, extH - doorHeight, 0.34),
      facadeWallMat
    );
    upperEntranceWall.position.set(extCX, doorHeight + (extH - doorHeight) / 2, extFrontZ);
    extGroup.add(upperEntranceWall);

    // Architectural Ribbon Glass Bands along Left & Right Front Wings
    const wingGlassW = Math.max(1.2, sideWingW - 1.2);
    [extCX - doorWidth / 2 - sideWingW / 2, extCX + doorWidth / 2 + sideWingW / 2].forEach((wx) => {
      const glassPane = new THREE.Mesh(new THREE.BoxGeometry(wingGlassW, 2.6, 0.38), curtainGlassMat);
      glassPane.position.set(wx, 2.35, extFrontZ);
      extGroup.add(glassPane);
    });

    // Rear & Side Exterior Enclosing Walls
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(extW, extH, 0.34), facadeWallMat);
    backWall.position.set(extCX, extH / 2, extCZ - extD / 2);
    extGroup.add(backWall);

    [-1, 1].forEach((side) => {
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.34, extH, extD), facadeWallMat);
      sideWall.position.set(extCX + side * (extW / 2), extH / 2, extCZ);
      extGroup.add(sideWall);
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.38, 2.4, extD * 0.72), curtainGlassMat);
      sideGlass.position.set(extCX + side * (extW / 2), 2.4, extCZ);
      extGroup.add(sideGlass);
    });

    // Roof Slab + Parapet Rim + Rooftop HVAC Units + Hospital Helipad (medical_lab)
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(extW + 0.6, 0.28, extD + 0.6), roofDeckMat);
    roofSlab.position.set(extCX, extH + 0.14, extCZ);
    extGroup.add(roofSlab);

    const accentCornice = new THREE.Mesh(new THREE.BoxGeometry(extW + 0.72, 0.24, 0.42), claddingBandMat);
    accentCornice.position.set(extCX, extH + 0.22, extFrontZ + 0.15);
    extGroup.add(accentCornice);

    [-extW * 0.28, extW * 0.28].forEach((hx) => {
      const hvacBox = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.95, 1.8), frameMetalMat);
      hvacBox.position.set(extCX + hx, extH + 0.75, extCZ - extD * 0.18);
      extGroup.add(hvacBox);
    });

    if (laboratory.id === 'medical_lab') {
      const helipadDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(3.2, 3.2, 0.08, 28),
        registerExtMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 }), 1)
      );
      helipadDisc.position.set(extCX, extH + 0.32, extCZ + extD * 0.12);
      extGroup.add(helipadDisc);

      const helipadRing = new THREE.Mesh(
        new THREE.RingGeometry(2.55, 2.85, 28),
        registerExtMat(new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }), 0.95)
      );
      helipadRing.rotation.x = -Math.PI / 2;
      helipadRing.position.set(extCX, extH + 0.37, extCZ + extD * 0.12);
      extGroup.add(helipadRing);

      const hBarMat = registerExtMat(new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.95);
      [-0.75, 0.75].forEach((bx) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 2.2), hBarMat);
        bar.position.set(extCX + bx, extH + 0.37, extCZ + extD * 0.12);
        extGroup.add(bar);
      });
      const hCross = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.04, 0.32), hBarMat);
      hCross.position.set(extCX, extH + 0.37, extCZ + extD * 0.12);
      extGroup.add(hCross);
    }

    // Entrance Portico Canopy, Plaza Steps & Double Sliding Glass Doors
    const porticoCanopy = new THREE.Mesh(new THREE.BoxGeometry(doorWidth + 2.6, 0.24, 2.4), claddingBandMat);
    porticoCanopy.position.set(extCX, doorHeight + 0.22, extFrontZ + 1.2);
    extGroup.add(porticoCanopy);

    [-doorWidth / 2 - 0.85, doorWidth / 2 + 0.85].forEach((px) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, doorHeight + 0.15, 14), frameMetalMat);
      col.position.set(extCX + px, (doorHeight + 0.15) / 2, extFrontZ + 2.1);
      extGroup.add(col);
    });

    const doorGlassMat = registerExtMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        roughness: 0.06,
        metalness: 0.1,
      }),
      0.58
    );
    const doorHalfW = doorWidth / 2 - 0.06;
    const leftDoorClosedX = extCX - doorHalfW / 2 - 0.02;
    const rightDoorClosedX = extCX + doorHalfW / 2 + 0.02;

    const leftEntranceDoor = new THREE.Mesh(new THREE.BoxGeometry(doorHalfW, doorHeight - 0.1, 0.09), doorGlassMat);
    leftEntranceDoor.position.set(leftDoorClosedX, (doorHeight - 0.1) / 2, extFrontZ);
    extGroup.add(leftEntranceDoor);

    const rightEntranceDoor = new THREE.Mesh(new THREE.BoxGeometry(doorHalfW, doorHeight - 0.1, 0.09), doorGlassMat);
    rightEntranceDoor.position.set(rightDoorClosedX, (doorHeight - 0.1) / 2, extFrontZ);
    extGroup.add(rightEntranceDoor);

    portalMeshes.push(leftEntranceDoor, rightEntranceDoor, porticoCanopy);
    exteriorDoorsRef.current = {
      left: leftEntranceDoor,
      right: rightEntranceDoor,
      leftClosedX: leftDoorClosedX,
      rightClosedX: rightDoorClosedX,
    };

    // High-Resolution CanvasTexture Facade Signboard above Main Entrance
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 1024;
    signCanvas.height = 192;
    const sCtx = signCanvas.getContext('2d');
    if (sCtx) {
      sCtx.fillStyle = laboratory.id === 'medical_lab' ? '#082f49' : '#064e3b';
      sCtx.fillRect(0, 0, signCanvas.width, signCanvas.height);
      sCtx.strokeStyle = laboratory.id === 'medical_lab' ? '#38bdf8' : '#34d399';
      sCtx.lineWidth = 8;
      sCtx.strokeRect(8, 8, signCanvas.width - 16, signCanvas.height - 16);
      sCtx.fillStyle = '#ffffff';
      sCtx.font = 'bold 42px Cairo, Segoe UI, sans-serif';
      sCtx.textAlign = 'center';
      sCtx.textBaseline = 'middle';
      const signTitle =
        laboratory.id === 'medical_lab'
          ? 'المشفى التخصصي — الأجهزة الطبية والتحاليل الوراثية'
          : `المجمع المخبري التخصصي — ${laboratory.nameAr}`;
      sCtx.fillText(signTitle, signCanvas.width / 2, 72);
      sCtx.fillStyle = laboratory.id === 'medical_lab' ? '#7dd3fc' : '#6ee7b7';
      sCtx.font = '600 24px monospace';
      sCtx.fillText(
        laboratory.id === 'medical_lab'
          ? 'MEDICAL DEVICES & GENETIC DIAGNOSTICS HOSPITAL'
          : laboratory.nameEn.toUpperCase(),
        signCanvas.width / 2,
        136
      );
    }
    const signTex = new THREE.CanvasTexture(signCanvas);
    const signMat = registerExtMat(
      new THREE.MeshBasicMaterial({ map: signTex }),
      1
    );
    const signBoard = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 1.35), signMat);
    signBoard.position.set(extCX, extH - 0.9, extFrontZ + 0.24);
    extGroup.add(signBoard);
    portalMeshes.push(signBoard);

    // Protect all exterior materials from mobile deduplication so GSAP opacity fades animate cleanly
    extGroup.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.userData = { ...(obj.userData || {}), dynamicMaterial: true };
      }
    });
    scene.add(extGroup);
    exteriorGroupRef.current = extGroup;
    exteriorFadeMatsRef.current = fadeMats;
    exteriorPortalMeshesRef.current = portalMeshes;

    // If mounted directly for a specific 3D room (e.g., returning from an instrument), skip exterior shell and frame the room immediately
    const matchedMountRoom = initialRoomIdRef.current
      ? laboratory.rooms.find((r) => r.id === initialRoomIdRef.current) || null
      : null;
    if (matchedMountRoom) {
      extGroup.visible = false;
      fadeMats.forEach((m) => {
        (m as THREE.Material).opacity = 0;
      });
      selectedRoomRef.current = matchedMountRoom;
      tourStageRef.current = 'equipment';
      hasUserInteractedRef.current = true;

      const { x, z, width, depth } = matchedMountRoom.roomPosition3D;
      const roomAspect = initWidth / initHeight;
      const isNarrowOrPortrait = initWidth <= 768 || roomAspect < 1.05;
      const tanHalfY = Math.tan((42 * Math.PI) / 360);
      const tanHalfX = tanHalfY * roomAspect;
      const rawDist = Math.max(
        (isNarrowOrPortrait ? 7.6 : 6.4) * Math.SQRT2,
        width / 2 / (tanHalfX * 0.85) + (depth / 2) * 0.707
      );
      const roomDist = rawDist * (isNarrowOrPortrait ? 1.15 : 0.94);
      const off = roomDist / Math.SQRT2;
      camera.position.set(x + 0.9, off, z + off);
      controls.target.set(x, 0.9, z);
      controls.update();
    }

    // Optimize materials & small-mesh shadows, pool static shaders, and strip refraction passes
    optimizeSceneMaterialsForMobile(scene, {
      isSoftwareGl,
      stripTransmission: true,
      deduplicateStatic: true,
    });

    // Pre-build O(1) lookup structures for raycasting and animation
    const spotByInstrumentId = new Map<string, EquipmentLocation>();
    facilitySpots.forEach((s) => spotByInstrumentId.set(s.instrumentId, s));

    const padToEntryMap = new Map<THREE.Object3D, Equipment3DEntry>();
    equipmentEntriesRef.current.forEach((e) => {
      padToEntryMap.set(e.padMesh, e);
      padToEntryMap.set(e.labelSprite, e);
    });

    const meshToRoomMap = new Map<THREE.Mesh, LaboratoryRoom>();
    const allRoomMeshes: THREE.Mesh[] = [];
    roomMeshesRef.current.forEach((item) => {
      meshToRoomMap.set(item.mesh, item.room);
      allRoomMeshes.push(item.mesh);
    });

    // 9. HIGH-PRECISION RAYCASTING & CLICK/DRAG DISCRIMINATION
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let pointerDownTime = 0;
    let isPointerDown = false;
    let isInternalControlsUpdate = false;
    let lastHoverTime = 0;
    let dampingUntil = 0;
    let scheduleRenderFn: () => void = () => {};

    controls.addEventListener('start', () => {
      hasUserInteractedRef.current = true;
      killActiveCameraTweens();
      dampingUntil = performance.now() + 450;
      scheduleRenderFn();
    });
    controls.addEventListener('change', () => {
      if (isInternalControlsUpdate) return;
      if (controls.enableDamping) {
        dampingUntil = Math.max(dampingUntil, performance.now() + 300);
      }
      scheduleRenderFn();
    });
    controls.addEventListener('end', () => {
      if (controls.enableDamping) {
        dampingUntil = performance.now() + 450;
      }
      scheduleRenderFn();
    });

    const handlePointerMove = (event: MouseEvent | PointerEvent) => {
      // Skip hover raycasting while dragging, on touch pointers, during zoom flights, or within 45ms throttle window
      if (
        isPointerDown ||
        ('pointerType' in event && event.pointerType === 'touch') ||
        targetCameraPos.current !== null ||
        isTransitioningExteriorRef.current
      ) {
        return;
      }
      const now = performance.now();
      if (now - lastHoverTime < 45) return;
      lastHoverTime = now;

      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      if (tourStageRef.current === 'exterior') {
        const doorHits = raycaster.intersectObjects(exteriorPortalMeshesRef.current);
        renderer.domElement.style.cursor = doorHits.length > 0 ? 'pointer' : 'grab';
        return;
      }

      // Check equipment pads & visible 3D label sprites first (higher precision priority)
      const equipTargets: THREE.Object3D[] = [];
      for (let i = 0; i < equipmentEntriesRef.current.length; i++) {
        const entry = equipmentEntriesRef.current[i];
        if (entry.equipGroup.visible) equipTargets.push(entry.padMesh);
        if (entry.labelGroup.visible) equipTargets.push(entry.labelSprite);
      }
      const equipIntersects = raycaster.intersectObjects(equipTargets, false);

      if (equipIntersects.length > 0) {
        const hit = equipIntersects[0].object;
        const entry = padToEntryMap.get(hit);
        if (entry) {
          if (hoveredEquipmentIdRef.current !== entry.spot.instrumentId) {
            hoveredEquipmentIdRef.current = entry.spot.instrumentId;
            setHoveredEquipmentId(entry.spot.instrumentId);
            scheduleRenderFn();
          }
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
      }

      if (hoveredEquipmentIdRef.current !== null) {
        hoveredEquipmentIdRef.current = null;
        setHoveredEquipmentId(null);
        scheduleRenderFn();
      }

      // Check room floors
      const roomIntersects = raycaster.intersectObjects(allRoomMeshes);
      if (roomIntersects.length > 0) {
        const hit = roomIntersects[0].object as THREE.Mesh;
        const room = meshToRoomMap.get(hit);
        if (room) {
          if (hoveredRoomRef.current?.id !== room.id) {
            hoveredRoomRef.current = room;
            setHoveredRoom(room);
            scheduleRenderFn();
          }
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
      }

      if (hoveredRoomRef.current !== null) {
        hoveredRoomRef.current = null;
        setHoveredRoom(null);
        scheduleRenderFn();
      }
      renderer.domElement.style.cursor = 'grab';
    };

    const handleRaycastClick = (clientX: number, clientY: number) => {
      if (isTransitioningExteriorRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      // Level 1 Exterior View: clicking building entrance doors/portal triggers GSAP enter fly-through
      if (tourStageRef.current === 'exterior') {
        const portalHits = raycaster.intersectObjects(exteriorPortalMeshesRef.current);
        if (portalHits.length > 0) {
          enterBuildingWithGSAP();
        }
        return;
      }

      // Level 3 Priority: Check visible Equipment Pad & 3D Label Sprite Clicks
      const equipTargets: THREE.Object3D[] = [];
      for (let i = 0; i < equipmentEntriesRef.current.length; i++) {
        const entry = equipmentEntriesRef.current[i];
        if (entry.equipGroup.visible) equipTargets.push(entry.padMesh);
        if (entry.labelGroup.visible) equipTargets.push(entry.labelSprite);
      }
      const equipIntersects = raycaster.intersectObjects(equipTargets, false);

      if (equipIntersects.length > 0) {
        const hit = equipIntersects[0].object;
        const entry = padToEntryMap.get(hit);
        if (entry) {
          zoomInToEquipment(entry.spot);
          return;
        }
      }

      // Level 2 -> Level 3: Room Clicks zoom smoothly inside room
      const roomIntersects = raycaster.intersectObjects(allRoomMeshes);
      if (roomIntersects.length > 0) {
        const hit = roomIntersects[0].object as THREE.Mesh;
        const room = meshToRoomMap.get(hit);
        if (room) {
          zoomInToRoom(room);
        }
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      pointerDownPos = { x: event.clientX, y: event.clientY };
      pointerDownTime = performance.now();
      isPointerDown = true;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      renderer.domElement.style.cursor = 'grab';

      const dx = event.clientX - pointerDownPos.x;
      const dy = event.clientY - pointerDownPos.y;
      const dist = Math.hypot(dx, dy);
      const elapsed = performance.now() - pointerDownTime;

      if (dist > 6 || elapsed > 350) {
        return;
      }

      handleRaycastClick(event.clientX, event.clientY);
    };

    const onPointerCancel = () => {
      isPointerDown = false;
      renderer.domElement.style.cursor = 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
    renderer.domElement.addEventListener('pointermove', handlePointerMove, { passive: true });

    // 10. EVENT-DRIVEN + DELTA-NORMALIZED RENDER LOOP (0% IDLE OVERHEAD, SNAPPY ZOOM)
    let animationFrameId: number | null = null;
    let pulseTimeoutId: number | null = null;
    let isDisposed = false;
    let lastFrameTime = performance.now();
    let elapsedTime = 0;
    const tempVec = new THREE.Vector3();
    let lastHighlightKey = '';
    let lastCamX = Number.NaN;
    let lastCamY = Number.NaN;
    let lastCamZ = Number.NaN;
    let lastCamRotW = Number.NaN;
    const mountSize = { width: initWidth, height: initHeight };

    const renderFrame = (now: number) => {
      animationFrameId = null;
      if (isDisposed) return;

      const dt = Math.min(Math.max((now - lastFrameTime) / 1000, 0.001), 0.05);
      lastFrameTime = now;
      elapsedTime += dt;

      // Frame-rate independent camera & target zoom smoothing (fast & consistent on 30fps and 120fps)
      const isZoomFlight = Boolean(targetCameraPos.current && targetLookAt.current);
      if (targetCameraPos.current && targetLookAt.current) {
        const camAlpha = isSoftwareGl ? 1.0 : 1 - Math.exp(-13.5 * dt);
        camera.position.lerp(targetCameraPos.current, camAlpha);
        controls.target.lerp(targetLookAt.current, camAlpha);

        if (
          camera.position.distanceToSquared(targetCameraPos.current) < 0.03 &&
          controls.target.distanceToSquared(targetLookAt.current) < 0.02
        ) {
          camera.position.copy(targetCameraPos.current);
          controls.target.copy(targetLookAt.current);
          targetCameraPos.current = null;
          targetLookAt.current = null;
          labelsDirtyRef.current = true;
        }
      }

      isInternalControlsUpdate = true;
      if (isZoomFlight) {
        const prevDamping = controls.enableDamping;
        controls.enableDamping = false;
        controls.update();
        controls.enableDamping = prevDamping;
      } else {
        controls.update();
      }
      isInternalControlsUpdate = false;
      camera.updateMatrixWorld();

      const curActiveEquipmentId = activeEquipmentIdRef.current;
      const curHoveredEquipmentId = hoveredEquipmentIdRef.current;
      const curSelectedRoom = selectedRoomRef.current;
      const curHoveredRoom = hoveredRoomRef.current;
      const isDark = isDarkModeRef.current;

      const activeSpot = curActiveEquipmentId ? spotByInstrumentId.get(curActiveEquipmentId) : undefined;
      const activeRoomId = activeSpot ? activeSpot.roomId : curSelectedRoom?.id;

      // Update material colors only when highlight state or theme changed
      const highlightKey = `${curActiveEquipmentId || ''}_${curHoveredEquipmentId || ''}_${curSelectedRoom?.id || ''}_${curHoveredRoom?.id || ''}_${isDark ? 1 : 0}`;
      if (highlightKey !== lastHighlightKey) {
        lastHighlightKey = highlightKey;

        roomMeshesRef.current.forEach(({ mesh, room, outline }) => {
          const isHovered = curHoveredRoom?.id === room.id;
          const isSelected = curSelectedRoom?.id === room.id;
          const containsActiveEquipment = room.id === activeRoomId;
          const material = mesh.material as THREE.MeshStandardMaterial;
          const lineMaterial = outline.material as THREE.LineBasicMaterial;

          if (containsActiveEquipment && curActiveEquipmentId) {
            material.color.set(isDark ? 0x1e3a5f : 0xdbeafe);
            lineMaterial.color.set(0xf59e0b);
            lineMaterial.opacity = 1.0;
            outline.position.y = 0.14;
          } else if (isSelected) {
            material.color.set(isDark ? 0x1e3a5f : 0xe0f2fe);
            lineMaterial.color.set(room.roomPosition3D.accentColor);
            lineMaterial.opacity = 1.0;
            outline.position.y = 0.12;
          } else if (isHovered) {
            material.color.set(isDark ? 0x17283c : 0xf0fdf4);
            lineMaterial.opacity = 0.9;
            outline.position.y = 0.09;
          } else {
            material.color.set(0xffffff);
            lineMaterial.color.set(room.roomPosition3D.accentColor);
            lineMaterial.opacity = isDark ? 0.45 : 0.25;
            outline.position.y = 0.05;
          }
        });

        equipmentEntriesRef.current.forEach((entry) => {
          const isCurrent = entry.spot.instrumentId === curActiveEquipmentId && (!curSelectedRoom || entry.spot.roomId === curSelectedRoom.id);
          const isHovered = entry.spot.instrumentId === curHoveredEquipmentId;
          const padMat = entry.padMesh.material as THREE.MeshStandardMaterial;
          const lineMat = entry.outline.material as THREE.LineBasicMaterial;
          const markerMat = entry.markerDisc.material as THREE.MeshBasicMaterial;
          const ringMat = entry.beaconRing.material as THREE.MeshBasicMaterial;

          if (isCurrent) {
            padMat.color.set(0xf59e0b);
            padMat.emissive.set(0xf59e0b);
            padMat.emissiveIntensity = 0.6;
            lineMat.color.set(0xfbbf24);
            lineMat.opacity = 1.0;
            markerMat.color.set(0xfffbeb);
            ringMat.color.set(0xfbbf24);
            ringMat.opacity = 0.85;
          } else if (isHovered) {
            padMat.color.set(isDark ? 0x38bdf8 : 0x0284c7);
            padMat.emissive.set(0x38bdf8);
            padMat.emissiveIntensity = 0.4;
            lineMat.color.set(0x7dd3fc);
            lineMat.opacity = 0.9;
            markerMat.color.set(0xffffff);
            ringMat.color.set(0x38bdf8);
            ringMat.opacity = 0.7;
            entry.beaconRing.scale.set(1.15, 1.15, 1.15);
          } else {
            padMat.color.set(isDark ? 0x1e293b : 0xf1f5f9);
            padMat.emissive.set(0x000000);
            padMat.emissiveIntensity = 0;
            lineMat.color.set(0x38bdf8);
            lineMat.opacity = 0.5;
            markerMat.color.set(0x38bdf8);
            ringMat.color.set(0x38bdf8);
            ringMat.opacity = 0.35;
            entry.beaconRing.scale.set(1.0, 1.0, 1.0);
          }
        });
      }

      // Continuous subtle pulsing only when an instrument is selected
      if (curActiveEquipmentId) {
        const activeEntry = equipmentEntriesRef.current.find(
          (e) => e.spot.instrumentId === curActiveEquipmentId && (!curSelectedRoom || e.spot.roomId === curSelectedRoom.id)
        );
        if (activeEntry) {
          const pulse = 1.0 + 0.22 * Math.sin(elapsedTime * 6);
          activeEntry.beaconRing.scale.set(pulse, pulse, pulse);
        }
      }

      // Animate positive/negative pressure cascade airflow arrows (zero allocations)
      if (showAirflowRef.current && airflowStreamsRef.current.length > 0) {
        for (let i = 0; i < airflowStreamsRef.current.length; i++) {
          const item = airflowStreamsRef.current[i];
          const t = (elapsedTime * item.speed + item.offset) % 1;
          _airflowPosVec.lerpVectors(item.start, item.end, t);
          item.mesh.position.copy(_airflowPosVec);
          const mat = item.mesh.material as THREE.MeshStandardMaterial;
          mat.opacity = Math.sin(t * Math.PI) * 0.92 + 0.08;
        }
      }

      // Smoothly damp 3D Interlocked Airlock Doors & LED status beacons
      const curOpenAirlock = activeAirlockDoorRef.current;
      const alarmActive = now < airlockAlarmUntilRef.current;
      let isAirlockAnimating = alarmActive;
      for (let i = 0; i < airlockDoorsRef.current.length; i++) {
        const door = airlockDoorsRef.current[i];
        const isThisOpen = curOpenAirlock === door.slot;
        const isThisLocked = curOpenAirlock !== null && curOpenAirlock !== door.slot;
        const targetRot = isThisOpen ? door.openRotY : door.closedRotY;
        if (Math.abs(door.pivot.rotation.y - targetRot) > 0.004) {
          door.pivot.rotation.y = THREE.MathUtils.damp(door.pivot.rotation.y, targetRot, 8.5, dt);
          isAirlockAnimating = true;
        } else {
          door.pivot.rotation.y = targetRot;
        }

        if (isThisOpen) {
          door.greenLedMat.emissiveIntensity = 1.9;
          door.redLedMat.emissiveIntensity = 0.08;
        } else if (isThisLocked) {
          const alarmFlash = alarmActive ? (Math.sin(elapsedTime * 22) > 0 ? 2.4 : 0.4) : 1.7;
          door.greenLedMat.emissiveIntensity = 0.06;
          door.redLedMat.emissiveIntensity = alarmFlash;
        } else {
          door.greenLedMat.emissiveIntensity = 1.1;
          door.redLedMat.emissiveIntensity = 0.15;
        }
      }

      // Project Room Labels & Equipment Pins only when camera moved or UI filter changed (zero layout reads)
      const camMoved =
        Math.abs(camera.position.x - lastCamX) > 0.004 ||
        Math.abs(camera.position.y - lastCamY) > 0.004 ||
        Math.abs(camera.position.z - lastCamZ) > 0.004 ||
        Math.abs(camera.quaternion.w - lastCamRotW) > 0.0008;

      if (camMoved || labelsDirtyRef.current) {
        lastCamX = camera.position.x;
        lastCamY = camera.position.y;
        lastCamZ = camera.position.z;
        lastCamRotW = camera.quaternion.w;
        labelsDirtyRef.current = false;

        const width = renderer.domElement.clientWidth || mount.clientWidth || mountSize.width;
        const height = renderer.domElement.clientHeight || mount.clientHeight || mountSize.height;

        // Pass 1: Project room floor-center anchors (hidden automatically whenever inside a selected room)
        laboratory.rooms.forEach((room) => {
          const el = labelRefs.current[room.id];
          const lineEl = labelLineRefs.current[room.id] || null;
          const dotEl = labelDotRefs.current[room.id] || null;
          if (!el) return;

          if (curSelectedRoom !== null) {
            el.style.display = 'none';
            if (lineEl) lineEl.style.display = 'none';
            if (dotEl) dotEl.style.display = 'none';
            return;
          }

          tempVec.set(room.roomPosition3D.x, 0.28, room.roomPosition3D.z);
          tempVec.project(camera);

          const inFront = tempVec.z >= -1 && tempVec.z <= 1;
          const screenX = (tempVec.x * 0.5 + 0.5) * width;
          const screenY = (-tempVec.y * 0.5 + 0.5) * height;
          const insideCanvas = screenX >= -24 && screenX <= width + 24 && screenY >= -24 && screenY <= height + 24;

          if (inFront && insideCanvas) {
            el.style.display = 'flex';
            if (lineEl) lineEl.style.display = 'block';
            if (dotEl) dotEl.style.display = 'block';
            const pillY = Math.max(18, screenY - 14);
            el.style.transform = `translate(-50%, -100%) translate3d(${screenX}px, ${pillY}px, 0)`;
            if (lineEl) {
              lineEl.setAttribute('x1', String(screenX));
              lineEl.setAttribute('y1', String(screenY));
              lineEl.setAttribute('x2', String(screenX));
              lineEl.setAttribute('y2', String(pillY));
            }
            if (dotEl) {
              dotEl.setAttribute('cx', String(screenX));
              dotEl.setAttribute('cy', String(screenY));
            }
          } else {
            el.style.display = 'none';
            if (lineEl) lineEl.style.display = 'none';
            if (dotEl) dotEl.style.display = 'none';
          }
        });

        // Equipment names are true in-scene 3D THREE.Sprite objects (zero HTML projection/repulsion)
      }

      renderer.render(scene, camera);

      const isAnimatingZoom = targetCameraPos.current !== null || targetLookAt.current !== null;
      const isDamping = controls.enableDamping && now < dampingUntil;
      const hasPulse =
        Boolean(curActiveEquipmentId) ||
        (showAirflowRef.current && airflowStreamsRef.current.length > 0) ||
        isAirlockAnimating;

      if (isAnimatingZoom || isDamping || isAirlockAnimating) {
        if (!isDisposed && isPageVisible && isInViewport) {
          animationFrameId = requestAnimationFrame(renderFrame);
        }
      } else if (hasPulse && !isDisposed && isPageVisible && isInViewport) {
        if (isSoftwareGl || isMobileOrLowEnd) {
          // Pace idle beacon & airflow animation cleanly on mobile/low-end/software WebGL
          pulseTimeoutId = window.setTimeout(() => {
            pulseTimeoutId = null;
            if (!isDisposed && isPageVisible && isInViewport && animationFrameId === null) {
              lastFrameTime = performance.now();
              animationFrameId = requestAnimationFrame(renderFrame);
            }
          }, isSoftwareGl ? 110 : 85);
        } else {
          animationFrameId = requestAnimationFrame(renderFrame);
        }
      }
    };

    let isPageVisible = typeof document !== 'undefined' ? !document.hidden : true;
    let isInViewport = true;
    const isMobileOrLowEnd = isMobileDevice() || isLowEndDevice();

    const pauseLabRenderLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      if (pulseTimeoutId !== null) {
        clearTimeout(pulseTimeoutId);
        pulseTimeoutId = null;
      }
    };

    scheduleRenderFn = () => {
      if (isDisposed || !isPageVisible || !isInViewport) return;
      if (pulseTimeoutId !== null) {
        clearTimeout(pulseTimeoutId);
        pulseTimeoutId = null;
      }
      if (animationFrameId === null) {
        lastFrameTime = performance.now();
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };
    requestRenderRef.current = scheduleRenderFn;

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (!isPageVisible) {
        pauseLabRenderLoop();
      } else {
        scheduleRenderFn();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let labIntersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      labIntersectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting ?? true;
          isInViewport = visible;
          if (!visible) {
            pauseLabRenderLoop();
          } else {
            scheduleRenderFn();
          }
        },
        { threshold: 0.01 }
      );
      labIntersectionObserver.observe(mount);
    }

    // Render initial overview frame
    scheduleRenderFn();

    // 11. UNIFIED RESIZE HANDLER (window resize + orientationchange + ResizeObserver + dynamic PixelRatio)
    let resizeRafId: number | null = null;
    let lastObservedWidth = initWidth;
    let lastObservedHeight = initHeight;
    let lastPixelRatio = isSoftwareGl
      ? 1
      : Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 1.5);

    const applyResize = () => {
      resizeRafId = null;
      if (!mount || isDisposed) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w <= 0 || h <= 0) return;
      const nextPixelRatio = isSoftwareGl
        ? 1
        : Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 1.5);
      if (w === lastObservedWidth && h === lastObservedHeight && nextPixelRatio === lastPixelRatio) return;

      lastObservedWidth = w;
      lastObservedHeight = h;
      lastPixelRatio = nextPixelRatio;
      mountSize.width = w;
      mountSize.height = h;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextPixelRatio);
      renderer.setSize(w, h, false);

      // Re-fit framing cleanly on resize / orientation change if user has not zoomed or orbited manually
      if (!hasUserInteractedRef.current && !selectedRoomRef.current && !isTransitioningExteriorRef.current) {
        const pose =
          tourStageRef.current === 'exterior'
            ? computeExteriorPose(w, h)
            : computeOverviewPose(cameraModeRef.current, w, h);
        camera.position.copy(pose.pos);
        controls.target.copy(pose.target);
        controls.update();
      }
      labelsDirtyRef.current = true;
      scheduleRenderFn();
    };

    const handleResize = () => {
      if (resizeRafId !== null) {
        cancelAnimationFrame(resizeRafId);
      }
      resizeRafId = requestAnimationFrame(applyResize);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    // Re-render Arabic/English 3D sprite labels once web fonts finish loading
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!isDisposed) {
          refreshEquipment3DLabelsRef.current?.(true);
          scheduleRenderFn();
        }
      }).catch(() => {});
    }

    return () => {
      isDisposed = true;
      requestRenderRef.current = null;
      refreshEquipment3DLabelsRef.current = null;
      killActiveCameraTweens();
      pauseLabRenderLoop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      labIntersectionObserver?.disconnect();
      if (resizeRafId !== null) {
        cancelAnimationFrame(resizeRafId);
      }
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      equipmentEntriesRef.current.forEach((entry) => {
        const spriteMat = entry.labelSprite?.material as THREE.SpriteMaterial | undefined;
        if (spriteMat?.map) {
          spriteMat.map.dispose();
          spriteMat.map = null;
        }
      });
      controls.dispose();
      disposeThreeScene(scene);
      if (scene.environment) {
        scene.environment.dispose();
        scene.environment = null;
      }
      if (scene.background && typeof (scene.background as THREE.Texture).dispose === 'function') {
        (scene.background as THREE.Texture).dispose();
      }
      scene.clear();
      if (renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.renderLists.dispose();
      renderer.dispose();
      try {
        renderer.forceContextLoss();
      } catch {
        // Ignore if context was already lost
      }
    };
  }, [laboratory.id]);

  // Check which rooms have instruments matching selectedTechniqueId
  const activeTechniqueObj = selectedTechniqueId
    ? ANALYTICAL_TECHNIQUES.find((t) => t.id === selectedTechniqueId)
    : null;

  const matchingRoomIds = activeTechniqueObj
    ? laboratory.rooms
        .filter((r) => r.assignedInstrumentIds.some((id) => activeTechniqueObj.instrumentIds.includes(id)))
        .map((r) => r.id)
    : [];

  // Active highlighted instrument object and its room (disambiguates shared multi-room instruments)
  const labSpotsList = FACILITY_EQUIPMENT_LOCATIONS[laboratory.id] || [];
  const activeSpot =
    labSpotsList.find((s) => s.instrumentId === activeEquipmentId && selectedRoom && s.roomId === selectedRoom.id) ||
    labSpotsList.find((s) => s.instrumentId === activeEquipmentId);
  const activeInstrument = allInstruments.find((i) => i.id === activeEquipmentId);
  const activeEquipmentRoom = activeSpot
    ? laboratory.rooms.find((r) => r.id === activeSpot.roomId)
    : null;

  return (
    <div className="relative w-full h-full overflow-hidden select-none" dir={isArabic ? 'rtl' : 'ltr'}>
      {/* 3D CANVAS MOUNT */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* =========================================================================
          LEVEL 1 EXTERIOR VIEW: FLOATING "دخول" (ENTER) BUTTON
          ========================================================================= */}
      {tourStage === 'exterior' && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 ${
            isMobile ? 'bottom-8' : 'bottom-16'
          } z-35 flex flex-col items-center gap-2 pointer-events-auto animate-fadeIn`}
        >
          <div className="glass-adaptive px-3.5 py-1.5 rounded-xl border border-teal-500/35 text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100 shadow-md whitespace-nowrap">
            {laboratory.id === 'medical_lab'
              ? isArabic
                ? '🏥 الواجهة الخارجية: المشفى التخصصي للأجهزة الطبية والتحاليل الوراثية'
                : '🏥 Exterior View: Medical Devices & Genetic Diagnostics Hospital'
              : isArabic
              ? `🏛️ الواجهة الخارجية: المجمع المخبري التخصصي — ${laboratory.nameAr}`
              : `🏛️ Exterior View: ${laboratory.nameEn} Complex`}
          </div>

          <button
            data-testid="enter-building-btn"
            onClick={enterBuildingWithGSAP}
            className="adaptive-hover-btn px-7 py-3 sm:px-9 sm:py-3.5 rounded-2xl bg-gradient-to-r from-teal-600 via-cyan-600 to-sky-600 hover:from-teal-500 hover:to-sky-500 text-white font-black text-sm sm:text-base shadow-2xl shadow-teal-600/35 border border-white/25 flex items-center gap-2.5 cursor-pointer"
          >
            <DoorOpen className="w-5 h-5 shrink-0" />
            <span>{isArabic ? 'دخول' : 'Enter Building'}</span>
            {isArabic ? <ArrowLeft className="w-4 h-4 shrink-0" /> : <ArrowRight className="w-4 h-4 shrink-0" />}
          </button>
        </div>
      )}

      {/* =========================================================================
          COMPACT 3D ROOM NAME BADGES + ARCHITECTURAL LEADER LINES (HIDDEN INSIDE SELECTED ROOM)
          ========================================================================= */}
      {showRoomLabels && !selectedRoom && tourStage !== 'exterior' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {laboratory.rooms.map((room) => {
              const containsActiveEquip = activeSpot?.roomId === room.id;
              const strokeColor = containsActiveEquip
                ? '#f59e0b'
                : isDarkMode
                ? 'rgba(45, 212, 191, 0.52)'
                : 'rgba(13, 148, 136, 0.45)';

              return (
                <g key={`leader_${room.id}`}>
                  <line
                    ref={(el) => {
                      labelLineRefs.current[room.id] = el;
                    }}
                    stroke={strokeColor}
                    strokeWidth={containsActiveEquip ? 1.8 : 1.15}
                    strokeDasharray={containsActiveEquip ? undefined : '3 2.5'}
                    strokeLinecap="round"
                    style={{ display: 'none' }}
                  />
                  <circle
                    ref={(el) => {
                      labelDotRefs.current[room.id] = el;
                    }}
                    r={containsActiveEquip ? 4 : 3}
                    fill={containsActiveEquip ? '#f59e0b' : '#14b8a6'}
                    stroke={isDarkMode ? '#090D16' : '#ffffff'}
                    strokeWidth={1.3}
                    style={{ display: 'none' }}
                  />
                </g>
              );
            })}
          </svg>

          {laboratory.rooms.map((room) => {
            const isSelected = false;
            const isHovered = hoveredRoom?.id === room.id;
            const isTechniqueMatch = matchingRoomIds.includes(room.id);
            const containsActiveEquip = activeSpot?.roomId === room.id;
            const adaptedRoom = getAdaptedRoomInfo(room, selectedIndustry, isArabic);
            const isDimmed = adaptedRoom.isOutOfScope;
            const compactName = getAdaptedRoomShortLabel(room, selectedIndustry, isArabic);
            const pressurePa = room.pressureDifferentialPa;
            const showPressureChip = pressurePa !== undefined && pressurePa !== 0;

            return (
              <div
                key={room.id}
                ref={(el) => {
                  labelRefs.current[room.id] = el;
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  zoomInToRoom(room);
                }}
                onMouseEnter={() => {
                  setHoveredRoom(room);
                }}
                onMouseLeave={() => {
                  setHoveredRoom(null);
                }}
                className={`absolute top-0 left-0 pointer-events-auto cursor-pointer flex flex-col items-center group transition-opacity duration-200 ${
                  containsActiveEquip || isSelected
                    ? 'z-40'
                    : isHovered
                    ? 'z-30'
                    : 'z-10'
                } ${isDimmed ? 'opacity-45 scale-90' : 'opacity-100'}`}
                style={{
                  display: 'none',
                  willChange: 'transform',
                  transformOrigin: 'center center',
                }}
              >
                {/* COMPACT HARMONIZED ROOM NAME PILL */}
                <div
                  title={`${room.code}: ${isArabic ? adaptedRoom.nameAr : adaptedRoom.nameEn}`}
                  className={`flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-xl border shadow-sm transition-all whitespace-nowrap ${
                    containsActiveEquip
                      ? 'bg-amber-500 text-slate-950 border-amber-300 ring-2 ring-amber-400/50 shadow-amber-500/30 font-black'
                      : isSelected
                      ? 'bg-teal-600 text-white border-teal-300 ring-2 ring-teal-400/45 shadow-lg shadow-teal-600/30 font-bold'
                      : isHovered
                      ? 'bg-teal-50 dark:bg-[#0D9488]/30 text-teal-900 dark:text-teal-100 border-teal-500 shadow-md shadow-teal-500/20 font-bold'
                      : adaptedRoom.isOutOfScope
                      ? 'glass-adaptive text-slate-500 dark:text-slate-400 border-slate-300/60 dark:border-white/10 font-medium'
                      : isTechniqueMatch
                      ? 'glass-adaptive text-teal-700 dark:text-teal-300 border-teal-500 ring-1 ring-teal-500/35 font-bold'
                      : adaptedRoom.isAdapted
                      ? 'glass-adaptive text-amber-800 dark:text-amber-200 border-amber-500/45 shadow-slate-900/10 dark:shadow-black/40 font-bold'
                      : 'glass-adaptive text-slate-800 dark:text-slate-100 border-teal-600/35 dark:border-teal-400/35 shadow-slate-900/10 dark:shadow-black/40 font-semibold'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      containsActiveEquip
                        ? 'bg-slate-950 animate-ping'
                        : isSelected
                        ? 'bg-white animate-pulse'
                        : adaptedRoom.isOutOfScope
                        ? 'bg-slate-400'
                        : adaptedRoom.isAdapted
                        ? 'bg-amber-500'
                        : 'bg-teal-500 dark:bg-teal-400'
                    }`}
                  />
                  <span className="text-[9px] sm:text-[10.5px] leading-tight tracking-tight max-w-[112px] sm:max-w-[170px] truncate">
                    {compactName}
                  </span>

                  {showPressureChip && (
                    <span
                      dir="ltr"
                      className={`px-1 py-0.5 rounded-md font-mono text-[8px] sm:text-[9px] font-extrabold leading-none shrink-0 border ${
                        containsActiveEquip
                          ? 'bg-slate-950/15 text-slate-950 border-slate-950/25'
                          : isSelected
                          ? 'bg-white/20 text-white border-white/30'
                          : pressurePa > 0
                          ? 'bg-teal-500/12 text-teal-700 dark:text-teal-300 border-teal-500/30'
                          : 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {pressurePa > 0 ? `+${pressurePa}Pa` : `${pressurePa}Pa`}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Equipment labels are rendered directly inside the 3D scene as THREE.Sprite + CanvasTexture objects (zero floating HTML pins) */}

      {/* =========================================================================
          FLOATING ZOOM OUT / RETURN TO FULL LAB (ROOMS VIEW) + ACTIVE ROOM CHIP
          ========================================================================= */}
      {tourStage !== 'exterior' && (selectedRoom !== null || activeEquipmentId !== null) && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 ${
            isMobile ? 'top-16' : 'top-4'
          } z-25 flex flex-col items-center gap-1.5 animate-fadeIn pointer-events-auto`}
        >
          <button
            onClick={zoomToFullLab}
            className="glass-adaptive adaptive-hover-btn flex items-center gap-2 px-4 py-2 rounded-full text-slate-900 dark:text-white border-2 border-sky-500 shadow-xl font-black text-xs hover:bg-sky-500 hover:text-white transition cursor-pointer group whitespace-nowrap"
            title={isArabic ? 'العودة للمنظور الشامل لكامل المخبر' : 'Return to full lab overview'}
          >
            <RotateCcw className="w-3.5 h-3.5 text-sky-500 group-hover:text-white transition-transform duration-300" />
            <span>{isArabic ? '🔍 العودة لمجسم المخبر الكامل' : '🔍 Return to Full Lab 3D'}</span>
          </button>

          {selectedRoom && !activeEquipmentId && (
            <div className="glass-adaptive flex items-center gap-1.5 px-3 py-1 rounded-full border border-teal-500/40 shadow-md text-[10.5px] sm:text-xs font-bold text-teal-800 dark:text-teal-200 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
              <span>{getAdaptedRoomShortLabel(selectedRoom, selectedIndustry, isArabic)}</span>
              {selectedRoom.pressureDifferentialPa !== undefined && selectedRoom.pressureDifferentialPa !== 0 && (
                <span
                  dir="ltr"
                  className="font-mono text-[9.5px] font-extrabold px-1.5 py-0.5 rounded bg-teal-500/12 text-teal-700 dark:text-teal-300"
                >
                  {selectedRoom.pressureDifferentialPa > 0
                    ? `+${selectedRoom.pressureDifferentialPa}Pa`
                    : `${selectedRoom.pressureDifferentialPa}Pa`}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          FLOATING EQUIPMENT DETAILS CARD
          ========================================================================= */}
      {activeEquipmentId && activeInstrument && activeSpot && (
        <div
          className={`absolute ${
            isMobile ? 'top-28' : 'top-16'
          } inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[480px] z-35 animate-fadeIn pointer-events-auto`}
        >
          <div className="glass-adaptive p-4 rounded-2xl border-2 border-amber-400/90 shadow-2xl text-slate-900 dark:text-white">
            <div className="flex items-start justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-600 dark:text-amber-300 border border-amber-400/40 flex items-center justify-center font-bold text-lg shrink-0">
                  🔬
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-mono text-[10px] font-black uppercase">
                      {activeSpot.shortLabel}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 break-words">
                      {isArabic ? activeInstrument.techniqueAr : activeInstrument.techniqueEn}
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white leading-snug break-words">
                    {isArabic ? activeInstrument.nameAr : activeInstrument.nameEn}
                  </h3>
                </div>
              </div>

              {/* CLOSE BUTTON */}
              <button
                onClick={() => setActiveEquipmentId(null)}
                className="adaptive-hover-btn w-7 h-7 rounded-lg bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center justify-center cursor-pointer transition shrink-0"
                title={isArabic ? 'إغلاق التفاصيل' : 'Close details'}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3 break-words">
              {isArabic ? activeInstrument.descriptionAr : activeInstrument.descriptionEn}
            </p>

            {/* ACTION BUTTON TO ENTER 3D ANATOMY / DEEP DIVE */}
            <button
              onClick={() => {
                if (onEnterInstrumentPage) {
                  onEnterInstrumentPage(activeInstrument.id);
                }
              }}
              className="adaptive-hover-btn w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-sky-600 to-teal-600 hover:from-amber-400 hover:via-sky-500 hover:to-teal-500 text-slate-950 font-black text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-sky-600/20"
            >
              <span>{isArabic ? 'الانتقال إلى تشريح واستكشاف الجهاز 3D 🔬' : 'Explore Instrument Anatomy 3D 🔬'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isArabic ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      )}

      {/* CAMERA, ROOM LABELS & INDUSTRY FILTER CONTROLS (Top Bar on Mobile to avoid Bottom Sheet collision, Bottom Dock on Desktop) */}
      <div
        className={`glass-adaptive absolute z-25 flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-2xl border border-slate-200 dark:border-white/15 shadow-lg pointer-events-auto ${
          isMobile
            ? 'top-2.5 inset-x-2.5 overflow-x-auto no-scrollbar justify-start'
            : 'bottom-4 start-4 max-w-[calc(100%-24rem)] flex-nowrap justify-start'
        }`}
      >
        {tourStage !== 'exterior' && (
          <button
            onClick={exitToExteriorWithGSAP}
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-100 hover:bg-teal-600 hover:text-white"
            title={isArabic ? 'العودة للواجهة الخارجية للمبنى' : 'Return to Exterior Building View'}
          >
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span>{isArabic ? 'الواجهة الخارجية' : 'Exterior'}</span>
          </button>
        )}

        <button
          onClick={() => resetCamera('isometric')}
          className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
            cameraMode === 'isometric' && tourStage !== 'exterior'
              ? 'bg-cyan-500 text-slate-950 font-black shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10'
          }`}
          title={isArabic ? 'منظور متساوي القياس 3D' : 'Isometric 3D View'}
        >
          <Box className="w-3.5 h-3.5 shrink-0" />
          <span>{isArabic ? 'مجسم 3D' : 'Isometric'}</span>
        </button>

        <button
          onClick={() => resetCamera('top')}
          className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
            cameraMode === 'top'
              ? 'bg-cyan-500 text-slate-950 font-black shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10'
          }`}
          title={isArabic ? 'مخطط أرضي علوي' : 'Top-down Floorplan'}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span>{isArabic ? 'علوي' : 'Top-Down'}</span>
        </button>

        {/* TOGGLE ROOM LABELS BADGES */}
        <button
          onClick={() => setShowRoomLabels((prev) => !prev)}
          className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
            showRoomLabels
              ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10'
          }`}
          title={isArabic ? 'إظهار / إخفاء لافتات أسماء الغرف والضغط' : 'Show / Hide Room Badges & Pa'}
        >
          <Tag className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
          <span>{isArabic ? 'الغرف' : 'Rooms'}</span>
        </button>

        {/* TOGGLE ANIMATED AIRFLOW CASCADE VECTORS */}
        <button
          onClick={() => setShowAirflow((prev) => !prev)}
          className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
            showAirflow
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10'
          }`}
          title={isArabic ? 'إظهار / إخفاء أسهم تدفق الهواء وفروق الضغط' : 'Toggle Airflow Vectors'}
        >
          <Wind className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span dir="ltr">{isArabic ? 'Pa هواء' : 'Airflow'}</span>
        </button>

        {/* AIRLOCK & PRESSURE CASCADE SIMULATOR TRIGGER */}
        {(laboratory.id === 'microbiology_lab' || laboratory.id === 'medical_lab') && (
          <button
            onClick={() => {
              setShowAirlockModal((prev) => {
                const next = !prev;
                if (next) {
                  focusCameraOnAirlock();
                }
                return next;
              });
            }}
            className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
              showAirlockModal
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/20'
            }`}
            title={isArabic ? 'محاكي الأقفال الهوائية وتدرج الضغط' : 'Interlocked Airlock & Pressure Cascade Simulator'}
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>{isArabic ? 'محاكي القفل' : 'Airlock Sim'}</span>
          </button>
        )}

        {/* INDUSTRIES DROPDOWN FILTER (ANCHORED CLEANLY INSIDE VIEWPORT) */}
        <div ref={industryMenuRef} className="relative shrink-0">
          {(() => {
            const activeOpt =
              INDUSTRY_OPTIONS.find((opt) => opt.id === selectedIndustry) || INDUSTRY_OPTIONS[0];
            const isFiltered = selectedIndustry !== 'all';
            const labSpots = FACILITY_EQUIPMENT_LOCATIONS[laboratory.id] || [];

            return (
              <>
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={isIndustryMenuOpen}
                  onClick={() => setIsIndustryMenuOpen((prev) => !prev)}
                  className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                    isFiltered
                      ? 'bg-teal-600 text-white shadow-sm'
                      : isIndustryMenuOpen
                      ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40'
                      : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/20'
                  }`}
                  title={isArabic ? 'تصفية الأجهزة حسب الصناعة' : 'Filter room equipment by industry'}
                >
                  <Factory className={`w-3.5 h-3.5 shrink-0 ${isFiltered ? 'text-white' : 'text-amber-500'}`} />
                  <span className="max-w-[78px] sm:max-w-[130px] truncate">
                    {isArabic ? activeOpt.shortAr : activeOpt.shortEn}
                  </span>
                  <ChevronUp
                    className={`w-3 h-3 shrink-0 transition-transform duration-150 ${
                      isIndustryMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isIndustryMenuOpen && (
                  <div
                    role="listbox"
                    aria-label={isArabic ? 'اختيار الصناعة' : 'Select Industry'}
                    className={`${
                      isMobile
                        ? 'fixed top-28 inset-x-3 mx-auto max-w-xs'
                        : 'absolute bottom-full mb-2 end-0 w-72'
                    } rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 shadow-2xl p-1.5 z-40`}
                  >
                    {INDUSTRY_OPTIONS.map((opt, idx) => {
                      const isSelected = selectedIndustry === opt.id;
                      const matchCount = labSpots.filter((s) =>
                        isInstrumentInIndustry(s.instrumentId, opt.id)
                      ).length;

                      return (
                        <React.Fragment key={opt.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setSelectedIndustry(opt.id);
                              setIsIndustryMenuOpen(false);
                            }}
                            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                              isSelected
                                ? 'bg-teal-500/15 text-teal-700 dark:text-teal-300'
                                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 ${
                                  isSelected
                                    ? 'bg-teal-600 text-white'
                                    : 'border border-slate-300 dark:border-slate-600'
                                }`}
                              >
                                {isSelected && <Check className="w-3 h-3" />}
                              </span>
                              <span className="truncate whitespace-nowrap">
                                {isArabic ? opt.labelAr : opt.labelEn}
                              </span>
                            </div>
                            <span className="font-mono tabular-nums text-[10px] text-slate-400 dark:text-slate-500 shrink-0">
                              {matchCount}
                            </span>
                          </button>
                          {idx === 0 && (
                            <div className="my-1 border-t border-slate-200 dark:border-slate-800" />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}
              </>
            );
          })()}
        </div>

        <button
          onClick={() => resetCamera('isometric')}
          className="p-1.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer shrink-0"
          title={isArabic ? 'إعادة ضبط المنظور الكامل' : 'Reset Full Lab Camera'}
        >
          <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* INTERACTIVE 3D PRESSURE CASCADE & INTERLOCKED AIRLOCK DOOR SIMULATOR */}
      {showAirlockModal && (
        <div
          className={`glass-adaptive absolute ${
            isMobile ? 'top-14 inset-x-3' : 'top-4 start-4 w-[360px]'
          } z-40 rounded-2xl border border-indigo-500/40 shadow-2xl p-3.5 text-xs pointer-events-auto animate-fadeIn`}
        >
          <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-2 min-w-0">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span className="font-black text-slate-900 dark:text-white truncate">
                {laboratory.id === 'medical_lab'
                  ? isArabic
                    ? 'محاكي القفل الهوائي لقسم PCR'
                    : 'PCR Unidirectional Airlock Sim'
                  : isArabic
                  ? 'محاكي القفل الهوائي وتدرج الضغط'
                  : 'Interlocked Airlock & Pressure Cascade'}
              </span>
            </div>
            <button
              onClick={() => {
                setIsAutoCyclingAirlock(false);
                setShowAirlockModal(false);
              }}
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer shrink-0"
              aria-label={isArabic ? 'إغلاق المحاكي' : 'Close simulator'}
            >
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          {laboratory.id === 'medical_lab' ? (
            <>
              <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[10px] mb-2.5" dir="ltr">
                <div className={`p-1.5 rounded-lg border font-black ${activeAirlockDoor === 'outer' ? 'bg-amber-500/20 border-amber-500 text-amber-700 dark:text-amber-300' : 'bg-cyan-500/15 border-cyan-500/40 text-cyan-700 dark:text-cyan-300'}`}>
                  Pre-PCR<br />{activeAirlockDoor === 'outer' ? '+8 Pa' : '+15 Pa'}
                </div>
                <div className="p-1.5 rounded-lg bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-600 dark:text-slate-300 font-bold">
                  Pass-Hatch<br />{activeAirlockDoor === 'inner' ? 'OPEN' : 'LOCKED'}
                </div>
                <div className="p-1.5 rounded-lg bg-violet-500/15 border border-violet-500/40 text-violet-700 dark:text-violet-300 font-black">
                  Post-PCR<br />-15 Pa
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-2.5">
                <button
                  type="button"
                  onClick={() => handleToggleAirlockDoor('outer')}
                  className={`p-2 rounded-xl border font-bold transition cursor-pointer ${
                    activeAirlockDoor === 'outer'
                      ? 'bg-emerald-600 text-white border-emerald-400 shadow-sm'
                      : activeAirlockDoor !== null
                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/40'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-white/10 hover:border-emerald-500/40'
                  }`}
                >
                  <span className="block text-[9px] font-mono mb-0.5" dir="ltr">
                    {activeAirlockDoor === 'outer' ? '● OPEN (CLICK TO CLOSE)' : activeAirlockDoor !== null ? '● RED: INTERLOCKED' : '● READY'}
                  </span>
                  {isArabic ? 'باب Pre-PCR (+15 Pa)' : 'Pre-PCR Door'}
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleAirlockDoor('inner')}
                  className={`p-2 rounded-xl border font-bold transition cursor-pointer ${
                    activeAirlockDoor === 'inner'
                      ? 'bg-emerald-600 text-white border-emerald-400 shadow-sm'
                      : activeAirlockDoor !== null
                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/40'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-white/10 hover:border-emerald-500/40'
                  }`}
                >
                  <span className="block text-[9px] font-mono mb-0.5" dir="ltr">
                    {activeAirlockDoor === 'inner' ? '● OPEN (CLICK TO CLOSE)' : activeAirlockDoor !== null ? '● RED: INTERLOCKED' : '● READY'}
                  </span>
                  {isArabic ? 'نافذة التمرير إلى -15 Pa' : 'Post-PCR Pass-Hatch'}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-4 gap-1 text-center font-mono text-[10px] mb-2.5" dir="ltr">
                <div className={`p-1.5 rounded-lg border font-black transition ${activeAirlockDoor === 'inner' ? 'bg-amber-500/20 border-amber-500 text-amber-700 dark:text-amber-300' : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'}`}>
                  White<br />{activeAirlockDoor === 'inner' ? '+38 Pa' : '+45 Pa'}
                </div>
                <div className={`p-1.5 rounded-lg border font-black transition ${activeAirlockDoor === 'mid' ? 'bg-amber-500/20 border-amber-500 text-amber-700 dark:text-amber-300' : 'bg-indigo-500/15 border-indigo-500/40 text-indigo-700 dark:text-indigo-300'}`}>
                  Grey<br />{activeAirlockDoor === 'mid' ? '+22 Pa' : '+30 Pa'}
                </div>
                <div className={`p-1.5 rounded-lg border font-black transition ${activeAirlockDoor === 'outer' ? 'bg-amber-500/20 border-amber-500 text-amber-700 dark:text-amber-300' : 'bg-slate-500/15 border-slate-500/40 text-slate-700 dark:text-slate-300'}`}>
                  Black<br />{activeAirlockDoor === 'outer' ? '+8 Pa' : '+15 Pa'}
                </div>
                <div className="p-1.5 rounded-lg bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-600 dark:text-slate-400 font-bold">
                  Corridor<br />0 Pa
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 mb-2.5">
                {([
                  { slot: 'outer' as AirlockDoorSlot, labelAr: 'باب Black', labelEn: 'Black Door', pa: '+15 Pa' },
                  { slot: 'mid' as AirlockDoorSlot, labelAr: 'باب Grey', labelEn: 'Grey Door', pa: '+30 Pa' },
                  { slot: 'inner' as AirlockDoorSlot, labelAr: 'باب White', labelEn: 'White Door', pa: '+45 Pa' },
                ]).map((item) => {
                  const isOpen = activeAirlockDoor === item.slot;
                  const isLocked = activeAirlockDoor !== null && !isOpen;
                  return (
                    <button
                      key={item.slot}
                      type="button"
                      onClick={() => handleToggleAirlockDoor(item.slot)}
                      className={`p-2 rounded-xl border font-bold transition cursor-pointer text-center ${
                        isOpen
                          ? 'bg-emerald-600 text-white border-emerald-400 shadow-sm'
                          : isLocked
                          ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/40 hover:bg-rose-500/25'
                          : 'bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-white/10 hover:border-emerald-500/40'
                      }`}
                    >
                      <span className="block text-[9px] font-mono mb-0.5" dir="ltr">
                        {isOpen ? '● OPEN' : isLocked ? '🔒 LOCKED' : '● READY'}
                      </span>
                      <span className="block text-[11px]">{isArabic ? item.labelAr : item.labelEn}</span>
                      <span className="block text-[9px] font-mono opacity-80" dir="ltr">{item.pa}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {airlockAlertMsg && (
            <div className="mb-2.5 p-2 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-700 dark:text-rose-300 text-[11px] font-bold leading-snug">
              {airlockAlertMsg}
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                focusCameraOnAirlock();
                setIsAutoCyclingAirlock((prev) => !prev);
              }}
              className={`flex-1 py-1.5 px-2.5 rounded-xl font-bold text-[11px] transition cursor-pointer border ${
                isAutoCyclingAirlock
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-500'
              }`}
            >
              {isAutoCyclingAirlock
                ? isArabic
                  ? '⏹ إيقاف دورة العبور'
                  : '⏹ Stop Auto Cycle'
                : isArabic
                ? '▶ تشغيل دورة عبور كاملة في 3D'
                : '▶ Run 3D Pass-Through Cycle'}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsAutoCyclingAirlock(false);
                setActiveAirlockDoor(null);
                setAirlockAlertMsg(null);
              }}
              className="py-1.5 px-2.5 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-700 dark:text-slate-200 font-bold text-[11px] transition cursor-pointer"
            >
              {isArabic ? 'إغلاق الكل' : 'Close All'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
});

