import type { Instrument3DRegistryEntry } from '../types/instrument3DModel';

const PILOT_HPLC_GLB_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_PILOT_HPLC_GLB_URL
    ? String(import.meta.env.VITE_PILOT_HPLC_GLB_URL).trim()
    : '';

const GENERIC_AAS_ENTRY: Instrument3DRegistryEntry = {
  loadProcedural: () => import('./models3d/genericAasModel'),
  labelAr: 'AAS',
  labelEn: 'AAS',
};

/**
 * Dynamic Lazy Model Registry.
 * - Zero eager Three.js imports: every procedural model is loaded strictly via `() => import(...)`.
 * - Ready to add more instruments one by one without changing the shared viewer or entry bundle.
 * - Optional `glbUrl` activates GLTF/GLB + Draco loading with seamless procedural fallback.
 */
export const INSTRUMENT_3D_REGISTRY: Readonly<Record<string, Instrument3DRegistryEntry>> = {
  generic_hplc: {
    loadProcedural: () => import('./models3d/genericHplcModel'),
    glbUrl: PILOT_HPLC_GLB_URL || undefined,
    labelAr: 'HPLC',
    labelEn: 'HPLC',
  },
  generic_gc: {
    loadProcedural: () => import('./models3d/genericGcModel'),
    labelAr: 'GC',
    labelEn: 'GC',
  },
  generic_uhplc: {
    loadProcedural: () => import('./models3d/genericUhplcModel'),
    labelAr: 'UHPLC',
    labelEn: 'UHPLC',
  },
  generic_ic: {
    loadProcedural: () => import('./models3d/genericIcModel'),
    labelAr: 'IC',
    labelEn: 'IC',
  },
  generic_uv_vis: {
    loadProcedural: () => import('./models3d/genericUvVisModel'),
    labelAr: 'UV-Vis',
    labelEn: 'UV-Vis',
  },
  generic_ftir: {
    loadProcedural: () => import('./models3d/genericFtirModel'),
    labelAr: 'FTIR',
    labelEn: 'FTIR',
  },
  generic_icp: {
    loadProcedural: () => import('./models3d/genericIcpModel'),
    labelAr: 'ICP',
    labelEn: 'ICP',
  },
  Generic_aas: GENERIC_AAS_ENTRY,
  generic_aas: GENERIC_AAS_ENTRY,
  generic_gc_ms: {
    loadProcedural: () => import('./models3d/genericGcMsModel'),
    labelAr: 'GC-MS',
    labelEn: 'GC-MS',
  },
  generic_lc_ms_ms: {
    loadProcedural: () => import('./models3d/genericLcMsMsModel'),
    labelAr: 'LC-MS/MS',
    labelEn: 'LC-MS/MS',
  },
  generic_raman: {
    loadProcedural: () => import('./models3d/genericRamanModel'),
    labelAr: 'Raman',
    labelEn: 'Raman',
  },
  generic_xrf_analyzer: {
    loadProcedural: () => import('./models3d/genericXrfAnalyzerModel'),
    labelAr: 'ED-XRF',
    labelEn: 'ED-XRF',
  },
  generic_mercury_analyzer: {
    loadProcedural: () => import('./models3d/genericMercuryAnalyzerModel'),
    labelAr: 'CVAFS Hg',
    labelEn: 'CVAFS Hg',
  },
  generic_analytical_balance: {
    loadProcedural: () => import('./models3d/genericAnalyticalBalanceModel'),
    labelAr: 'Analytical Balance',
    labelEn: 'Analytical Balance',
  },
  generic_micro_balance: {
    loadProcedural: () => import('./models3d/genericMicroBalanceModel'),
    labelAr: 'Micro Balance',
    labelEn: 'Micro Balance',
  },
  generic_precision_top_loading_balance: {
    loadProcedural: () => import('./models3d/genericPrecisionBalanceModel'),
    labelAr: 'Precision Balance',
    labelEn: 'Precision Balance',
  },
  generic_moisture_analyzer_balance: {
    loadProcedural: () => import('./models3d/genericMoistureAnalyzerModel'),
    labelAr: 'Moisture Analyzer',
    labelEn: 'Moisture Analyzer',
  },
  generic_calibration_weights: {
    loadProcedural: () => import('./models3d/genericCalibrationWeightsModel'),
    labelAr: 'OIML E1/E2 Weights',
    labelEn: 'OIML E1/E2 Weights',
  },
  generic_gravimetric_diluter: {
    loadProcedural: () => import('./models3d/genericGravimetricDiluterModel'),
    labelAr: 'Gravimetric Diluter',
    labelEn: 'Gravimetric Diluter',
  },
  generic_antistatic_ionizer: {
    loadProcedural: () => import('./models3d/genericAntistaticIonizerModel'),
    labelAr: 'Anti-Static Ionizer',
    labelEn: 'Anti-Static Ionizer',
  },
  generic_potentiometric_titrator: {
    loadProcedural: () => import('./models3d/genericPotentiometricTitratorModel'),
    labelAr: 'Potentiometric Titrator',
    labelEn: 'Potentiometric Titrator',
  },
  generic_conductometric_titrator: {
    loadProcedural: () => import('./models3d/genericConductometricTitratorModel'),
    labelAr: 'Conductometric Titrator',
    labelEn: 'Conductometric Titrator',
  },
  generic_photometric_titrator: {
    loadProcedural: () => import('./models3d/genericPhotometricTitratorModel'),
    labelAr: 'Photometric Titrator',
    labelEn: 'Photometric Titrator',
  },
  generic_digital_burette: {
    loadProcedural: () => import('./models3d/genericDigitalBuretteModel'),
    labelAr: 'Digital Burette',
    labelEn: 'Digital Burette',
  },
  generic_karl_fischer_titrator: {
    loadProcedural: () => import('./models3d/genericKarlFischerTitratorModel'),
    labelAr: 'Karl Fischer',
    labelEn: 'Karl Fischer',
  },
  generic_kf_oven: {
    loadProcedural: () => import('./models3d/genericKfOvenModel'),
    labelAr: 'KF Oven',
    labelEn: 'KF Oven',
  },
  generic_dumas_analyzer: {
    loadProcedural: () => import('./models3d/genericDumasAnalyzerModel'),
    labelAr: 'Dumas Analyzer',
    labelEn: 'Dumas Analyzer',
  },
  generic_kjeldahl_system: {
    loadProcedural: () => import('./models3d/genericKjeldahlSystemModel'),
    labelAr: 'Kjeldahl System',
    labelEn: 'Kjeldahl System',
  },
  generic_ph_meter: {
    loadProcedural: () => import('./models3d/genericPhMeterModel'),
    labelAr: 'pH Meter',
    labelEn: 'pH Meter',
  },
  generic_ise_meter: {
    loadProcedural: () => import('./models3d/genericIseMeterModel'),
    labelAr: 'ISE Analyzer',
    labelEn: 'ISE Analyzer',
  },
  generic_conductivity_meter: {
    loadProcedural: () => import('./models3d/genericConductivityMeterModel'),
    labelAr: 'Conductivity Meter',
    labelEn: 'Conductivity Meter',
  },
  generic_dissolved_oxygen_meter: {
    loadProcedural: () => import('./models3d/genericDissolvedOxygenMeterModel'),
    labelAr: 'DO / BOD Meter',
    labelEn: 'DO / BOD Meter',
  },
  generic_turbidity_meter: {
    loadProcedural: () => import('./models3d/genericTurbidityMeterModel'),
    labelAr: 'Turbidity Meter',
    labelEn: 'Turbidity Meter',
  },
  generic_toc_analyzer: {
    loadProcedural: () => import('./models3d/genericTocAnalyzerModel'),
    labelAr: 'TOC Analyzer',
    labelEn: 'TOC Analyzer',
  },
  generic_thermo_hygrometer: {
    loadProcedural: () => import('./models3d/genericThermoHygrometerModel'),
    labelAr: 'Thermo-Hygrometer',
    labelEn: 'Thermo-Hygrometer',
  },
  generic_ir_thermometer: {
    loadProcedural: () => import('./models3d/genericIrThermometerModel'),
    labelAr: 'IR Thermometer',
    labelEn: 'IR Thermometer',
  },
  generic_microwave_digester: {
    loadProcedural: () => import('./models3d/genericMicrowaveDigesterModel'),
    labelAr: 'Microwave Digester',
    labelEn: 'Microwave Digester',
  },
  generic_muffle_furnace: {
    loadProcedural: () => import('./models3d/genericMuffleFurnaceModel'),
    labelAr: 'Muffle Furnace',
    labelEn: 'Muffle Furnace',
  },
  generic_bomb_calorimeter: {
    loadProcedural: () => import('./models3d/genericBombCalorimeterModel'),
    labelAr: 'Bomb Calorimeter',
    labelEn: 'Bomb Calorimeter',
  },
  generic_soxhlet_fat_extractor: {
    loadProcedural: () => import('./models3d/genericSoxhletFatExtractorModel'),
    labelAr: 'Soxhlet Extractor',
    labelEn: 'Soxhlet Extractor',
  },
  generic_astm_distillation: {
    loadProcedural: () => import('./models3d/genericAstmDistillationModel'),
    labelAr: 'ASTM D86 Distillation',
    labelEn: 'ASTM D86 Distillation',
  },
  generic_flash_point_tester: {
    loadProcedural: () => import('./models3d/genericFlashPointTesterModel'),
    labelAr: 'Flash Point (D93)',
    labelEn: 'Flash Point (D93)',
  },
  generic_pour_cloud_point: {
    loadProcedural: () => import('./models3d/genericPourCloudPointModel'),
    labelAr: 'Pour / Cloud / CFPP',
    labelEn: 'Pour / Cloud / CFPP',
  },
  generic_rvp_vapor_pressure: {
    loadProcedural: () => import('./models3d/genericRvpVaporPressureModel'),
    labelAr: 'Mini-RVP Analyzer',
    labelEn: 'Mini-RVP Analyzer',
  },
  generic_cod_reactor_photometer: {
    loadProcedural: () => import('./models3d/genericCodReactorPhotometerModel'),
    labelAr: 'COD Reactor & Photometer',
    labelEn: 'COD Reactor & Photometer',
  },
  generic_bod_respirometer: {
    loadProcedural: () => import('./models3d/genericBodRespirometerModel'),
    labelAr: 'BOD₅ Respirometer',
    labelEn: 'BOD₅ Respirometer',
  },
  generic_jar_tester: {
    loadProcedural: () => import('./models3d/genericJarTesterModel'),
    labelAr: 'Jar Tester (6-Paddle)',
    labelEn: 'Jar Tester (6-Paddle)',
  },
  generic_ultrapure_water: {
    loadProcedural: () => import('./models3d/genericUltrapureWaterModel'),
    labelAr: 'Ultrapure Water Type 1',
    labelEn: 'Ultrapure Water Type 1',
  },
  generic_nir_food_analyzer: {
    loadProcedural: () => import('./models3d/genericNirFoodAnalyzerModel'),
    labelAr: 'FT-NIR Food Analyzer',
    labelEn: 'FT-NIR Food Analyzer',
  },
  generic_octane_cetane_analyzer: {
    loadProcedural: () => import('./models3d/genericOctaneCetaneAnalyzerModel'),
    labelAr: 'Octane / Cetane NIR',
    labelEn: 'Octane / Cetane NIR',
  },
  generic_fiber_analyzer: {
    loadProcedural: () => import('./models3d/genericFiberAnalyzerModel'),
    labelAr: 'Fiber Analyzer',
    labelEn: 'Fiber Analyzer',
  },
  generic_texture_analyzer: {
    loadProcedural: () => import('./models3d/genericTextureAnalyzerModel'),
    labelAr: 'Texture Analyzer',
    labelEn: 'Texture Analyzer',
  },
  generic_rancimat_stability: {
    loadProcedural: () => import('./models3d/genericRancimatStabilityModel'),
    labelAr: 'Rancimat Stability',
    labelEn: 'Rancimat Stability',
  },
  generic_headspace_gas_analyzer: {
    loadProcedural: () => import('./models3d/genericHeadspaceGasAnalyzerModel'),
    labelAr: 'MAP Gas Analyzer',
    labelEn: 'MAP Gas Analyzer',
  },
  generic_rotary_evaporator: {
    loadProcedural: () => import('./models3d/genericRotaryEvaporatorModel'),
    labelAr: 'Rotary Evaporator',
    labelEn: 'Rotary Evaporator',
  },
  generic_spe_manifold: {
    loadProcedural: () => import('./models3d/genericSpeManifoldModel'),
    labelAr: 'SPE Manifold (12-Port)',
    labelEn: 'SPE Manifold (12-Port)',
  },
  generic_centrifuge: {
    loadProcedural: () => import('./models3d/genericCentrifugeModel'),
    labelAr: 'Refrigerated Centrifuge',
    labelEn: 'Refrigerated Centrifuge',
  },
  generic_solvent_filtration: {
    loadProcedural: () => import('./models3d/genericSolventFiltrationModel'),
    labelAr: 'Solvent Filtration (47 mm)',
    labelEn: 'Solvent Filtration (47 mm)',
  },
  generic_ultrasonic_bath: {
    loadProcedural: () => import('./models3d/genericUltrasonicBathModel'),
    labelAr: 'Ultrasonic Bath (37 kHz)',
    labelEn: 'Ultrasonic Bath (37 kHz)',
  },
  generic_vortex_mixer: {
    loadProcedural: () => import('./models3d/genericVortexMixerModel'),
    labelAr: 'Vortex Mixer',
    labelEn: 'Vortex Mixer',
  },
  generic_magnetic_stirrer: {
    loadProcedural: () => import('./models3d/genericMagneticStirrerModel'),
    labelAr: 'Magnetic Stirrer & Pt1000',
    labelEn: 'Magnetic Stirrer & Pt1000',
  },
  generic_thermostatic_water_bath: {
    loadProcedural: () => import('./models3d/genericThermostaticWaterBathModel'),
    labelAr: 'Thermostatic Water Bath',
    labelEn: 'Thermostatic Water Bath',
  },
  generic_bottle_top_dispenser: {
    loadProcedural: () => import('./models3d/genericBottleTopDispenserModel'),
    labelAr: 'Bottle-Top Dispenser',
    labelEn: 'Bottle-Top Dispenser',
  },
  generic_vacuum_desiccator: {
    loadProcedural: () => import('./models3d/genericVacuumDesiccatorModel'),
    labelAr: 'Vacuum Desiccator',
    labelEn: 'Vacuum Desiccator',
  },
  generic_fume_hood: {
    loadProcedural: () => import('./models3d/genericFumeHoodModel'),
    labelAr: 'Chemical Fume Hood',
    labelEn: 'Chemical Fume Hood',
  },
  generic_glassware_washer: {
    loadProcedural: () => import('./models3d/genericGlasswareWasherModel'),
    labelAr: 'Glassware Washer & Dryer',
    labelEn: 'Glassware Washer & Dryer',
  },
  generic_gas_generator: {
    loadProcedural: () => import('./models3d/genericGasGeneratorModel'),
    labelAr: 'Gas Generator (H₂/N₂/Air)',
    labelEn: 'Gas Generator (H₂/N₂/Air)',
  },
  generic_pharma_refrigerator: {
    loadProcedural: () => import('./models3d/genericPharmaRefrigeratorModel'),
    labelAr: 'Pharma Refrigerator (2–8 °C)',
    labelEn: 'Pharma Refrigerator (2–8 °C)',
  },
  generic_density_refractometer: {
    loadProcedural: () => import('./models3d/genericDensityRefractometerModel'),
    labelAr: 'Density & Refractometer',
    labelEn: 'Density & Refractometer',
  },
  generic_ich_climatic_chamber: {
    loadProcedural: () => import('./models3d/genericIchClimaticChamberModel'),
    labelAr: 'ICH Q1A Climatic Chamber',
    labelEn: 'ICH Q1A Climatic Chamber',
  },
  generic_photostability_chamber: {
    loadProcedural: () => import('./models3d/genericPhotostabilityChamberModel'),
    labelAr: 'ICH Q1B Photostability',
    labelEn: 'ICH Q1B Photostability',
  },
  generic_thermal_cycling_chamber: {
    loadProcedural: () => import('./models3d/genericThermalCyclingChamberModel'),
    labelAr: 'Thermal Cycling Chamber',
    labelEn: 'Thermal Cycling Chamber',
  },
  generic_hardness: {
    loadProcedural: () => import('./models3d/genericHardnessModel'),
    labelAr: 'Tablet Hardness Tester',
    labelEn: 'Tablet Hardness Tester',
  },
  generic_friability: {
    loadProcedural: () => import('./models3d/genericFriabilityModel'),
    labelAr: 'Friability Tester',
    labelEn: 'Friability Tester',
  },
  generic_disintegration: {
    loadProcedural: () => import('./models3d/genericDisintegrationModel'),
    labelAr: 'Disintegration Tester',
    labelEn: 'Disintegration Tester',
  },
  generic_weight_variation_balance: {
    loadProcedural: () => import('./models3d/genericWeightVariationBalanceModel'),
    labelAr: 'IPC Weight Balance',
    labelEn: 'IPC Weight Balance',
  },
  generic_dissolution: {
    loadProcedural: () => import('./models3d/genericDissolutionModel'),
    labelAr: 'USP Dissolution (1 & 2)',
    labelEn: 'USP Dissolution (1 & 2)',
  },
  generic_franz_diffusion_tester: {
    loadProcedural: () => import('./models3d/genericFranzDiffusionTesterModel'),
    labelAr: 'Franz Diffusion (IVRT/IVPT)',
    labelEn: 'Franz Diffusion (IVRT/IVPT)',
  },
  generic_media_degasser: {
    loadProcedural: () => import('./models3d/genericMediaDegasserModel'),
    labelAr: 'Media Degasser & Dispenser',
    labelEn: 'Media Degasser & Dispenser',
  },
  generic_viscometer: {
    loadProcedural: () => import('./models3d/genericViscometerModel'),
    labelAr: 'Rotational Viscometer & Rheometer',
    labelEn: 'Rotational Viscometer & Rheometer',
  },
  generic_capillary_viscometer: {
    loadProcedural: () => import('./models3d/genericCapillaryViscometerModel'),
    labelAr: 'Ubbelohde Capillary Viscometer',
    labelEn: 'Ubbelohde Capillary Viscometer',
  },
  generic_polarimeter: {
    loadProcedural: () => import('./models3d/genericPolarimeterModel'),
    labelAr: 'Digital Polarimeter (USP <781>)',
    labelEn: 'Digital Polarimeter (USP <781>)',
  },
  generic_water_activity_meter: {
    loadProcedural: () => import('./models3d/genericWaterActivityMeterModel'),
    labelAr: 'Water Activity Meter (aw)',
    labelEn: 'Water Activity Meter (aw)',
  },
  generic_osmometer: {
    loadProcedural: () => import('./models3d/genericOsmometerModel'),
    labelAr: 'Micro-Osmometer (FP)',
    labelEn: 'Micro-Osmometer (FP)',
  },
  generic_melting_point: {
    loadProcedural: () => import('./models3d/genericMeltingPointModel'),
    labelAr: 'Melting Point Apparatus',
    labelEn: 'Melting Point Apparatus',
  },
  generic_dsc_thermal_analyzer: {
    loadProcedural: () => import('./models3d/genericDscThermalAnalyzerModel'),
    labelAr: 'Modulated DSC (USP <891>)',
    labelEn: 'Modulated DSC (USP <891>)',
  },
  generic_particle_size: {
    loadProcedural: () => import('./models3d/genericParticleSizeModel'),
    labelAr: 'Laser Diffraction Particle Size',
    labelEn: 'Laser Diffraction Particle Size',
  },
  generic_tapped_density_sieve: {
    loadProcedural: () => import('./models3d/genericTappedDensitySieveModel'),
    labelAr: 'Tapped Density & Sieve Shaker',
    labelEn: 'Tapped Density & Sieve Shaker',
  },
  generic_powder_flow_tester: {
    loadProcedural: () => import('./models3d/genericPowderFlowTesterModel'),
    labelAr: 'Powder Flow & Angle of Repose',
    labelEn: 'Powder Flow & Angle of Repose',
  },
  generic_helium_pycnometer: {
    loadProcedural: () => import('./models3d/genericHeliumPycnometerModel'),
    labelAr: 'Helium Pycnometer (USP <699>)',
    labelEn: 'Helium Pycnometer (USP <699>)',
  },
  generic_subvisible_particle_counter: {
    loadProcedural: () => import('./models3d/genericSubvisibleParticleCounterModel'),
    labelAr: 'Subvisible Particle Counter',
    labelEn: 'Subvisible Particle Counter',
  },
  generic_dls_zeta_analyzer: {
    loadProcedural: () => import('./models3d/genericDlsZetaAnalyzerModel'),
    labelAr: 'DLS & Zeta Potential Analyzer',
    labelEn: 'DLS & Zeta Potential Analyzer',
  },
  generic_vacuum_leak_tester: {
    loadProcedural: () => import('./models3d/genericVacuumLeakTesterModel'),
    labelAr: 'Vacuum Leak Tester (USP <1207>)',
    labelEn: 'Vacuum Leak Tester (USP <1207>)',
  },
  generic_torque_seal_tester: {
    loadProcedural: () => import('./models3d/genericTorqueSealTesterModel'),
    labelAr: 'Torque & Seal Tester (USP <671>)',
    labelEn: 'Torque & Seal Tester (USP <671>)',
  },
  generic_steam_autoclave: {
    loadProcedural: () => import('./models3d/genericSteamAutoclaveModel'),
    labelAr: 'Dual Steam Autoclave (121 °C)',
    labelEn: 'Dual Steam Autoclave (121 °C)',
  },
  generic_dry_heat_oven: {
    loadProcedural: () => import('./models3d/genericDryHeatOvenModel'),
    labelAr: 'Dry Heat Oven (180–250 °C)',
    labelEn: 'Dry Heat Oven (180–250 °C)',
  },
  generic_bi_auto_reader: {
    loadProcedural: () => import('./models3d/genericBiAutoReaderModel'),
    labelAr: 'BI Auto-Reader (USP <1229.5>)',
    labelEn: 'BI Auto-Reader (USP <1229.5>)',
  },
  generic_vhp_biodecontamination_unit: {
    loadProcedural: () => import('./models3d/genericVhpBiodecontaminationUnitModel'),
    labelAr: 'VHP Biodecontamination Unit',
    labelEn: 'VHP Biodecontamination Unit',
  },
  generic_laminar_flow_cabinet: {
    loadProcedural: () => import('./models3d/genericLaminarFlowCabinetModel'),
    labelAr: 'LAF / BSC Class II A2 Cabinet',
    labelEn: 'LAF / BSC Class II A2 Cabinet',
  },
  generic_airborne_particle_counter: {
    loadProcedural: () => import('./models3d/genericAirborneParticleCounterModel'),
    labelAr: 'Airborne Particle Counter',
    labelEn: 'Airborne Particle Counter',
  },
  generic_microbial_air_sampler: {
    loadProcedural: () => import('./models3d/genericMicrobialAirSamplerModel'),
    labelAr: 'Microbial Air Sampler',
    labelEn: 'Microbial Air Sampler',
  },
  generic_atp_bioluminometer: {
    loadProcedural: () => import('./models3d/genericAtpBioluminometerModel'),
    labelAr: 'ATP Bioluminometer',
    labelEn: 'ATP Bioluminometer',
  },
  generic_microbial_incubator: {
    loadProcedural: () => import('./models3d/genericMicrobialIncubatorModel'),
    labelAr: 'Cooled Microbial Incubator',
    labelEn: 'Cooled Microbial Incubator',
  },
  generic_anaerobic_chamber: {
    loadProcedural: () => import('./models3d/genericAnaerobicChamberModel'),
    labelAr: 'Anaerobic Chamber & GasPak',
    labelEn: 'Anaerobic Chamber & GasPak',
  },
  generic_colony_counter: {
    loadProcedural: () => import('./models3d/genericColonyCounterModel'),
    labelAr: 'Digital Colony Counter',
    labelEn: 'Digital Colony Counter',
  },
  generic_biological_microscope: {
    loadProcedural: () => import('./models3d/genericBiologicalMicroscopeModel'),
    labelAr: 'Phase-Contrast Microscope 1000×',
    labelEn: 'Phase-Contrast Microscope 1000×',
  },
  generic_media_preparator_pourer: {
    loadProcedural: () => import('./models3d/genericMediaPreparatorPourerModel'),
    labelAr: 'Media Preparator & Pourer',
    labelEn: 'Media Preparator & Pourer',
  },
  generic_orbital_shaker: {
    loadProcedural: () => import('./models3d/genericOrbitalShakerModel'),
    labelAr: 'Orbital Platform Shaker',
    labelEn: 'Orbital Platform Shaker',
  },
  generic_stomacher_homogenizer: {
    loadProcedural: () => import('./models3d/genericStomacherHomogenizerModel'),
    labelAr: 'Stomacher Paddle Blender',
    labelEn: 'Stomacher Paddle Blender',
  },
  generic_membrane_filtration_manifold: {
    loadProcedural: () => import('./models3d/genericMembraneFiltrationManifoldModel'),
    labelAr: '3-Branch Membrane Manifold',
    labelEn: '3-Branch Membrane Manifold',
  },
  generic_steritest_pump: {
    loadProcedural: () => import('./models3d/genericSteritestPumpModel'),
    labelAr: 'Steritest Closed Pump',
    labelEn: 'Steritest Closed Pump',
  },
  generic_filter_integrity_tester: {
    loadProcedural: () => import('./models3d/genericFilterIntegrityTesterModel'),
    labelAr: 'Filter Integrity Tester 0.22 µm',
    labelEn: 'Filter Integrity Tester 0.22 µm',
  },
  generic_antibiotic_zone_reader: {
    loadProcedural: () => import('./models3d/genericAntibioticZoneReaderModel'),
    labelAr: 'Antibiotic Zone Reader',
    labelEn: 'Antibiotic Zone Reader',
  },
  generic_lal_endotoxin_reader: {
    loadProcedural: () => import('./models3d/genericLalEndotoxinReaderModel'),
    labelAr: 'LAL / rFC Endotoxin Reader',
    labelEn: 'LAL / rFC Endotoxin Reader',
  },
  generic_microbial_id_system: {
    loadProcedural: () => import('./models3d/genericMicrobialIdSystemModel'),
    labelAr: 'Automated Microbial ID / McFarland',
    labelEn: 'Automated Microbial ID / McFarland',
  },
  generic_cbc_hematology: {
    loadProcedural: () => import('./models3d/genericCbcHematologyModel'),
    labelAr: '5-Part Diff CBC Analyzer',
    labelEn: '5-Part Diff CBC Analyzer',
  },
  generic_blood_bank_analyzer: {
    loadProcedural: () => import('./models3d/genericBloodBankAnalyzerModel'),
    labelAr: 'Gel-Card Blood Bank Analyzer',
    labelEn: 'Gel-Card Blood Bank Analyzer',
  },
  generic_coagulation_analyzer: {
    loadProcedural: () => import('./models3d/genericCoagulationAnalyzerModel'),
    labelAr: 'Coagulation Analyzer (PT/aPTT)',
    labelEn: 'Coagulation Analyzer (PT/aPTT)',
  },
  generic_abg_ise_analyzer: {
    loadProcedural: () => import('./models3d/genericAbgIseAnalyzerModel'),
    labelAr: 'ABG / CO-Ox / ISE Analyzer',
    labelEn: 'ABG / CO-Ox / ISE Analyzer',
  },
  generic_clinical_chemistry: {
    loadProcedural: () => import('./models3d/genericClinicalChemistryModel'),
    labelAr: 'Clinical Chemistry Analyzer',
    labelEn: 'Clinical Chemistry Analyzer',
  },
  generic_clia_elisa_analyzer: {
    loadProcedural: () => import('./models3d/genericCliaElisaAnalyzerModel'),
    labelAr: 'CLIA / ELISA Immunoassay',
    labelEn: 'CLIA / ELISA Immunoassay',
  },
  generic_urinalysis_analyzer: {
    loadProcedural: () => import('./models3d/genericUrinalysisAnalyzerModel'),
    labelAr: 'Automated Urinalysis System',
    labelEn: 'Automated Urinalysis System',
  },
  generic_dna_rna_extractor: {
    loadProcedural: () => import('./models3d/genericDnaRnaExtractorModel'),
    labelAr: 'Magnetic-Bead DNA/RNA Extractor',
    labelEn: 'Magnetic-Bead DNA/RNA Extractor',
  },
  generic_nanodrop_fluorometer: {
    loadProcedural: () => import('./models3d/genericNanodropFluorometerModel'),
    labelAr: 'NanoDrop UV / Qubit Fluorometer',
    labelEn: 'NanoDrop UV / Qubit Fluorometer',
  },
  generic_pcr_thermal_cycler: {
    loadProcedural: () => import('./models3d/genericPcrThermalCyclerModel'),
    labelAr: 'Gradient PCR Thermal Cycler',
    labelEn: 'Gradient PCR Thermal Cycler',
  },
  generic_qpcr_cycler: {
    loadProcedural: () => import('./models3d/genericQpcrCyclerModel'),
    labelAr: 'Real-Time qPCR System',
    labelEn: 'Real-Time qPCR System',
  },
  generic_electrophoresis_system: {
    loadProcedural: () => import('./models3d/genericElectrophoresisSystemModel'),
    labelAr: 'Nucleic Acid Gel & Capillary Electrophoresis System',
    labelEn: 'Nucleic Acid Gel & Capillary Electrophoresis System',
  },
  generic_sanger_sequencer: {
    loadProcedural: () => import('./models3d/genericSangerSequencerModel'),
    labelAr: 'Multi-Capillary Sanger Genetic Analyzer',
    labelEn: 'Multi-Capillary Sanger Genetic Analyzer',
  },
  generic_ngs_sequencer: {
    loadProcedural: () => import('./models3d/genericNgsSequencerModel'),
    labelAr: 'Benchtop NGS DNA/RNA Sequencer',
    labelEn: 'Benchtop NGS DNA/RNA Sequencer',
  },
};

/**
 * Checks in O(1) whether an instrument currently has an interactive Three.js 3D model registered.
 * Safe to call from catalog lists and detail views with zero Three.js bundle cost.
 */
export function hasInteractive3DModel(instrumentId: string): boolean {
  return Object.prototype.hasOwnProperty.call(INSTRUMENT_3D_REGISTRY, instrumentId);
}

/**
 * Returns the lazy registry entry for an instrument, or `null` if it uses the 2D blueprint fallback.
 */
export function getInstrument3DRegistryEntry(
  instrumentId: string
): Instrument3DRegistryEntry | null {
  if (!hasInteractive3DModel(instrumentId)) return null;
  return INSTRUMENT_3D_REGISTRY[instrumentId];
}
