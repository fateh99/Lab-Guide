import type { Instrument3DRegistryEntry } from '../types/instrument3DModel';

const PILOT_HPLC_GLB_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_PILOT_HPLC_GLB_URL
    ? String(import.meta.env.VITE_PILOT_HPLC_GLB_URL).trim()
    : '';

const GENERIC_AAS_ENTRY: Instrument3DRegistryEntry = {
  loadProcedural: () => import('./models3d/genericAasModel'),
  labelAr: 'جهاز الامتصاص الذري (AAS)',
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
    labelAr: 'كروماتوغرافيا السائل (HPLC)',
    labelEn: 'HPLC',
  },
  generic_gc: {
    loadProcedural: () => import('./models3d/genericGcModel'),
    labelAr: 'كروماتوغرافيا الغاز (GC)',
    labelEn: 'GC',
  },
  generic_uhplc: {
    loadProcedural: () => import('./models3d/genericUhplcModel'),
    labelAr: 'كروماتوغرافيا السائل فائقة الأداء (UHPLC)',
    labelEn: 'UHPLC',
  },
  generic_ic: {
    loadProcedural: () => import('./models3d/genericIcModel'),
    labelAr: 'كروماتوغرافيا الأيونات (IC)',
    labelEn: 'IC',
  },
  generic_uv_vis: {
    loadProcedural: () => import('./models3d/genericUvVisModel'),
    labelAr: 'مقياس الطيف الضوئي (UV-Vis)',
    labelEn: 'UV-Vis',
  },
  generic_ftir: {
    loadProcedural: () => import('./models3d/genericFtirModel'),
    labelAr: 'مقياس طيف الأشعة تحت الحمراء (FTIR)',
    labelEn: 'FTIR',
  },
  generic_icp: {
    loadProcedural: () => import('./models3d/genericIcpModel'),
    labelAr: 'مطياف البلازما المقترنة بالحث (ICP)',
    labelEn: 'ICP',
  },
  Generic_aas: GENERIC_AAS_ENTRY,
  generic_aas: GENERIC_AAS_ENTRY,
  generic_gc_ms: {
    loadProcedural: () => import('./models3d/genericGcMsModel'),
    labelAr: 'كروماتوغرافيا الغاز والكتلة (GC-MS)',
    labelEn: 'GC-MS',
  },
  generic_lc_ms_ms: {
    loadProcedural: () => import('./models3d/genericLcMsMsModel'),
    labelAr: 'كروماتوغرافيا السائل والكتلة الترادفي (LC-MS/MS)',
    labelEn: 'LC-MS/MS',
  },
  generic_raman: {
    loadProcedural: () => import('./models3d/genericRamanModel'),
    labelAr: 'مقياس طيف رامان الليزري',
    labelEn: 'Raman',
  },
  generic_xrf_analyzer: {
    loadProcedural: () => import('./models3d/genericXrfAnalyzerModel'),
    labelAr: 'مطياف الأشعة السينية الفلورية (ED-XRF)',
    labelEn: 'ED-XRF',
  },
  generic_mercury_analyzer: {
    loadProcedural: () => import('./models3d/genericMercuryAnalyzerModel'),
    labelAr: 'محلل الزئبق بالفلورة الذرية (CVAFS)',
    labelEn: 'CVAFS Hg',
  },
  generic_analytical_balance: {
    loadProcedural: () => import('./models3d/genericAnalyticalBalanceModel'),
    labelAr: 'الميزان التحليلي الإلكتروني',
    labelEn: 'Analytical Balance',
  },
  generic_micro_balance: {
    loadProcedural: () => import('./models3d/genericMicroBalanceModel'),
    labelAr: 'ميزان الميكرو والألترا-ميكرو',
    labelEn: 'Micro Balance',
  },
  generic_precision_top_loading_balance: {
    loadProcedural: () => import('./models3d/genericPrecisionBalanceModel'),
    labelAr: 'ميزان الدقة العلوية',
    labelEn: 'Precision Balance',
  },
  generic_moisture_analyzer_balance: {
    loadProcedural: () => import('./models3d/genericMoistureAnalyzerModel'),
    labelAr: 'ميزان تحليل الرطوبة بالهالوجين',
    labelEn: 'Moisture Analyzer',
  },
  generic_calibration_weights: {
    loadProcedural: () => import('./models3d/genericCalibrationWeightsModel'),
    labelAr: 'طقم كتل المعايرة (OIML E1/E2)',
    labelEn: 'OIML E1/E2 Weights',
  },
  generic_gravimetric_diluter: {
    loadProcedural: () => import('./models3d/genericGravimetricDiluterModel'),
    labelAr: 'جهاز التخفيف الوزني الآلي',
    labelEn: 'Gravimetric Diluter',
  },
  generic_antistatic_ionizer: {
    loadProcedural: () => import('./models3d/genericAntistaticIonizerModel'),
    labelAr: 'مؤيّن تفريغ الشحنات الاستاتيكية',
    labelEn: 'Anti-Static Ionizer',
  },
  generic_potentiometric_titrator: {
    loadProcedural: () => import('./models3d/genericPotentiometricTitratorModel'),
    labelAr: 'جهاز المعايرة الجهدية الآلي',
    labelEn: 'Potentiometric Titrator',
  },
  generic_conductometric_titrator: {
    loadProcedural: () => import('./models3d/genericConductometricTitratorModel'),
    labelAr: 'جهاز المعايرة بالناقلية الكهربائية',
    labelEn: 'Conductometric Titrator',
  },
  generic_photometric_titrator: {
    loadProcedural: () => import('./models3d/genericPhotometricTitratorModel'),
    labelAr: 'محطة المعايرة اللونية البصرية',
    labelEn: 'Photometric Titrator',
  },
  generic_digital_burette: {
    loadProcedural: () => import('./models3d/genericDigitalBuretteModel'),
    labelAr: 'السحاحة الرقمية الميكانيكية',
    labelEn: 'Digital Burette',
  },
  generic_karl_fischer_titrator: {
    loadProcedural: () => import('./models3d/genericKarlFischerTitratorModel'),
    labelAr: 'جهاز معايرة كارل فيشر',
    labelEn: 'Karl Fischer',
  },
  generic_kf_oven: {
    loadProcedural: () => import('./models3d/genericKfOvenModel'),
    labelAr: 'فرن تبخير عينات كارل فيشر',
    labelEn: 'KF Oven',
  },
  generic_dumas_analyzer: {
    loadProcedural: () => import('./models3d/genericDumasAnalyzerModel'),
    labelAr: 'محلل النيتروجين بالاحتراق (دوماس)',
    labelEn: 'Dumas Analyzer',
  },
  generic_kjeldahl_system: {
    loadProcedural: () => import('./models3d/genericKjeldahlSystemModel'),
    labelAr: 'منظومة كلدال للهضم والتقطير',
    labelEn: 'Kjeldahl System',
  },
  generic_ph_meter: {
    loadProcedural: () => import('./models3d/genericPhMeterModel'),
    labelAr: 'جهاز قياس الأس الهيدروجيني (pH)',
    labelEn: 'pH Meter',
  },
  generic_ise_meter: {
    loadProcedural: () => import('./models3d/genericIseMeterModel'),
    labelAr: 'محلل الأقطاب الانتقائية للأيونات (ISE)',
    labelEn: 'ISE Analyzer',
  },
  generic_conductivity_meter: {
    loadProcedural: () => import('./models3d/genericConductivityMeterModel'),
    labelAr: 'جهاز قياس التوصيلية الكهربائية',
    labelEn: 'Conductivity Meter',
  },
  generic_dissolved_oxygen_meter: {
    loadProcedural: () => import('./models3d/genericDissolvedOxygenMeterModel'),
    labelAr: 'جهاز قياس الأكسجين المذاب (DO/BOD)',
    labelEn: 'DO / BOD Meter',
  },
  generic_turbidity_meter: {
    loadProcedural: () => import('./models3d/genericTurbidityMeterModel'),
    labelAr: 'مقياس العكارة النفلومتري',
    labelEn: 'Turbidity Meter',
  },
  generic_toc_analyzer: {
    loadProcedural: () => import('./models3d/genericTocAnalyzerModel'),
    labelAr: 'محلل الكربون العضوي الكلي (TOC)',
    labelEn: 'TOC Analyzer',
  },
  generic_thermo_hygrometer: {
    loadProcedural: () => import('./models3d/genericThermoHygrometerModel'),
    labelAr: 'مقياس الحرارة والرطوبة والضغط',
    labelEn: 'Thermo-Hygrometer',
  },
  generic_ir_thermometer: {
    loadProcedural: () => import('./models3d/genericIrThermometerModel'),
    labelAr: 'مقياس الحرارة الليزري (IR)',
    labelEn: 'IR Thermometer',
  },
  generic_microwave_digester: {
    loadProcedural: () => import('./models3d/genericMicrowaveDigesterModel'),
    labelAr: 'جهاز الهضم الحمضي بالميكروويف',
    labelEn: 'Microwave Digester',
  },
  generic_muffle_furnace: {
    loadProcedural: () => import('./models3d/genericMuffleFurnaceModel'),
    labelAr: 'فرن الترميد الكهربائي',
    labelEn: 'Muffle Furnace',
  },
  generic_bomb_calorimeter: {
    loadProcedural: () => import('./models3d/genericBombCalorimeterModel'),
    labelAr: 'المسعر الحراري الأوكسجيني',
    labelEn: 'Bomb Calorimeter',
  },
  generic_soxhlet_fat_extractor: {
    loadProcedural: () => import('./models3d/genericSoxhletFatExtractorModel'),
    labelAr: 'جهاز سوكسليت لاستخلاص الدهون',
    labelEn: 'Soxhlet Extractor',
  },
  generic_astm_distillation: {
    loadProcedural: () => import('./models3d/genericAstmDistillationModel'),
    labelAr: 'جهاز التقطير الجوي الآلي (ASTM D86)',
    labelEn: 'ASTM D86 Distillation',
  },
  generic_flash_point_tester: {
    loadProcedural: () => import('./models3d/genericFlashPointTesterModel'),
    labelAr: 'جهاز نقطة الوميض (بنسكي-مارتنز)',
    labelEn: 'Flash Point (D93)',
  },
  generic_pour_cloud_point: {
    loadProcedural: () => import('./models3d/genericPourCloudPointModel'),
    labelAr: 'جهاز نقطة الانسكاب والتغيم (CFPP)',
    labelEn: 'Pour / Cloud / CFPP',
  },
  generic_rvp_vapor_pressure: {
    loadProcedural: () => import('./models3d/genericRvpVaporPressureModel'),
    labelAr: 'محلل ضغط البخار (Mini-RVP)',
    labelEn: 'Mini-RVP Analyzer',
  },
  generic_cod_reactor_photometer: {
    loadProcedural: () => import('./models3d/genericCodReactorPhotometerModel'),
    labelAr: 'مفاعل ومقياس COD الحراري',
    labelEn: 'COD Reactor & Photometer',
  },
  generic_bod_respirometer: {
    loadProcedural: () => import('./models3d/genericBodRespirometerModel'),
    labelAr: 'نظام قياس الطلب البيوكيميائي (BOD₅)',
    labelEn: 'BOD₅ Respirometer',
  },
  generic_jar_tester: {
    loadProcedural: () => import('./models3d/genericJarTesterModel'),
    labelAr: 'جهاز اختبار الترويب والتخثير (6 مجاذيف)',
    labelEn: 'Jar Tester (6-Paddle)',
  },
  generic_ultrapure_water: {
    loadProcedural: () => import('./models3d/genericUltrapureWaterModel'),
    labelAr: 'محطة المياه فائقة النقاء (Type 1)',
    labelEn: 'Ultrapure Water Type 1',
  },
  generic_nir_food_analyzer: {
    loadProcedural: () => import('./models3d/genericNirFoodAnalyzerModel'),
    labelAr: 'محلل الغذاء بالأشعة تحت الحمراء (FT-NIR)',
    labelEn: 'FT-NIR Food Analyzer',
  },
  generic_octane_cetane_analyzer: {
    loadProcedural: () => import('./models3d/genericOctaneCetaneAnalyzerModel'),
    labelAr: 'محلل الأوكتان والسيتان (NIR)',
    labelEn: 'Octane / Cetane NIR',
  },
  generic_fiber_analyzer: {
    loadProcedural: () => import('./models3d/genericFiberAnalyzerModel'),
    labelAr: 'محلل الألياف الغذائية الخام',
    labelEn: 'Fiber Analyzer',
  },
  generic_texture_analyzer: {
    loadProcedural: () => import('./models3d/genericTextureAnalyzerModel'),
    labelAr: 'محلل القوام والصلابة الغذائية',
    labelEn: 'Texture Analyzer',
  },
  generic_rancimat_stability: {
    loadProcedural: () => import('./models3d/genericRancimatStabilityModel'),
    labelAr: 'محلل الثبات التأكسدي (Rancimat)',
    labelEn: 'Rancimat Stability',
  },
  generic_headspace_gas_analyzer: {
    loadProcedural: () => import('./models3d/genericHeadspaceGasAnalyzerModel'),
    labelAr: 'محلل غازات التغليف (MAP)',
    labelEn: 'MAP Gas Analyzer',
  },
  generic_rotary_evaporator: {
    loadProcedural: () => import('./models3d/genericRotaryEvaporatorModel'),
    labelAr: 'المبخر الدوار المخبري',
    labelEn: 'Rotary Evaporator',
  },
  generic_spe_manifold: {
    loadProcedural: () => import('./models3d/genericSpeManifoldModel'),
    labelAr: 'وحدة الاستخلاص بالطور الصلب (SPE)',
    labelEn: 'SPE Manifold (12-Port)',
  },
  generic_centrifuge: {
    loadProcedural: () => import('./models3d/genericCentrifugeModel'),
    labelAr: 'جهاز الطرد المركزي المبرد',
    labelEn: 'Refrigerated Centrifuge',
  },
  generic_solvent_filtration: {
    loadProcedural: () => import('./models3d/genericSolventFiltrationModel'),
    labelAr: 'منظومة ترشيح المذيبات بالتفريغ',
    labelEn: 'Solvent Filtration (47 mm)',
  },
  generic_ultrasonic_bath: {
    loadProcedural: () => import('./models3d/genericUltrasonicBathModel'),
    labelAr: 'حمام الموجات فوق الصوتية',
    labelEn: 'Ultrasonic Bath (37 kHz)',
  },
  generic_vortex_mixer: {
    loadProcedural: () => import('./models3d/genericVortexMixerModel'),
    labelAr: 'الخلاط الدوامي المخبري',
    labelEn: 'Vortex Mixer',
  },
  generic_magnetic_stirrer: {
    loadProcedural: () => import('./models3d/genericMagneticStirrerModel'),
    labelAr: 'جهاز التحريك المغناطيسي بالتسخين',
    labelEn: 'Magnetic Stirrer & Pt1000',
  },
  generic_thermostatic_water_bath: {
    loadProcedural: () => import('./models3d/genericThermostaticWaterBathModel'),
    labelAr: 'الحمام المائي الحراري الدوراني',
    labelEn: 'Thermostatic Water Bath',
  },
  generic_bottle_top_dispenser: {
    loadProcedural: () => import('./models3d/genericBottleTopDispenserModel'),
    labelAr: 'موزع السوائل الرقمي لزجاجات الكواشف',
    labelEn: 'Bottle-Top Dispenser',
  },
  generic_vacuum_desiccator: {
    loadProcedural: () => import('./models3d/genericVacuumDesiccatorModel'),
    labelAr: 'المجفف الزجاجي بالتفريغ',
    labelEn: 'Vacuum Desiccator',
  },
  generic_fume_hood: {
    loadProcedural: () => import('./models3d/genericFumeHoodModel'),
    labelAr: 'خزانة سحب الأبخرة الكيميائية',
    labelEn: 'Chemical Fume Hood',
  },
  generic_glassware_washer: {
    loadProcedural: () => import('./models3d/genericGlasswareWasherModel'),
    labelAr: 'غسالة ومجففة الزجاجيات المخبرية',
    labelEn: 'Glassware Washer & Dryer',
  },
  generic_gas_generator: {
    loadProcedural: () => import('./models3d/genericGasGeneratorModel'),
    labelAr: 'مولد الغازات المخبرية (H₂/N₂/Air)',
    labelEn: 'Gas Generator (H₂/N₂/Air)',
  },
  generic_pharma_refrigerator: {
    loadProcedural: () => import('./models3d/genericPharmaRefrigeratorModel'),
    labelAr: 'ثلاجة حفظ العينات الدوائية (2–8 °C)',
    labelEn: 'Pharma Refrigerator (2–8 °C)',
  },
  generic_density_refractometer: {
    loadProcedural: () => import('./models3d/genericDensityRefractometerModel'),
    labelAr: 'مقياس الكثافة ومعامل الانكسار',
    labelEn: 'Density & Refractometer',
  },
  generic_ich_climatic_chamber: {
    loadProcedural: () => import('./models3d/genericIchClimaticChamberModel'),
    labelAr: 'مقصورة الثبات المناخي (ICH Q1A)',
    labelEn: 'ICH Q1A Climatic Chamber',
  },
  generic_photostability_chamber: {
    loadProcedural: () => import('./models3d/genericPhotostabilityChamberModel'),
    labelAr: 'مقصورة الثبات الضوئي (ICH Q1B)',
    labelEn: 'ICH Q1B Photostability',
  },
  generic_thermal_cycling_chamber: {
    loadProcedural: () => import('./models3d/genericThermalCyclingChamberModel'),
    labelAr: 'مقصورة التدوير الحراري',
    labelEn: 'Thermal Cycling Chamber',
  },
  generic_hardness: {
    loadProcedural: () => import('./models3d/genericHardnessModel'),
    labelAr: 'جهاز فحص صلابة الأقراص',
    labelEn: 'Tablet Hardness Tester',
  },
  generic_friability: {
    loadProcedural: () => import('./models3d/genericFriabilityModel'),
    labelAr: 'جهاز فحص هشاشة الأقراص',
    labelEn: 'Friability Tester',
  },
  generic_disintegration: {
    loadProcedural: () => import('./models3d/genericDisintegrationModel'),
    labelAr: 'جهاز فحص تفكك الأقراص والكبسولات',
    labelEn: 'Disintegration Tester',
  },
  generic_weight_variation_balance: {
    loadProcedural: () => import('./models3d/genericWeightVariationBalanceModel'),
    labelAr: 'ميزان تجانس الوزن والفحص المرحلي',
    labelEn: 'IPC Weight Balance',
  },
  generic_dissolution: {
    loadProcedural: () => import('./models3d/genericDissolutionModel'),
    labelAr: 'جهاز فحص الانحلال الدوائي (USP)',
    labelEn: 'USP Dissolution (1 & 2)',
  },
  generic_franz_diffusion_tester: {
    loadProcedural: () => import('./models3d/genericFranzDiffusionTesterModel'),
    labelAr: 'جهاز خلايا فرانز للنفاذية الجلدية',
    labelEn: 'Franz Diffusion (IVRT/IVPT)',
  },
  generic_media_degasser: {
    loadProcedural: () => import('./models3d/genericMediaDegasserModel'),
    labelAr: 'وحدة نزع الغازات وتوزيع الأوساط',
    labelEn: 'Media Degasser & Dispenser',
  },
  generic_viscometer: {
    loadProcedural: () => import('./models3d/genericViscometerModel'),
    labelAr: 'مقياس اللزوجة الدوراني والريومتر',
    labelEn: 'Rotational Viscometer & Rheometer',
  },
  generic_capillary_viscometer: {
    loadProcedural: () => import('./models3d/genericCapillaryViscometerModel'),
    labelAr: 'مقياس اللزوجة الشعري (أوبيلودي)',
    labelEn: 'Ubbelohde Capillary Viscometer',
  },
  generic_polarimeter: {
    loadProcedural: () => import('./models3d/genericPolarimeterModel'),
    labelAr: 'مقياس الاستقطاب الضوئي الرقمي',
    labelEn: 'Digital Polarimeter (USP <781>)',
  },
  generic_water_activity_meter: {
    loadProcedural: () => import('./models3d/genericWaterActivityMeterModel'),
    labelAr: 'جهاز قياس النشاط المائي (aw)',
    labelEn: 'Water Activity Meter (aw)',
  },
  generic_osmometer: {
    loadProcedural: () => import('./models3d/genericOsmometerModel'),
    labelAr: 'جهاز قياس الأسمولية بالتجمد',
    labelEn: 'Micro-Osmometer (FP)',
  },
  generic_melting_point: {
    loadProcedural: () => import('./models3d/genericMeltingPointModel'),
    labelAr: 'جهاز تحديد نقطة الانصهار الآلي',
    labelEn: 'Melting Point Apparatus',
  },
  generic_dsc_thermal_analyzer: {
    loadProcedural: () => import('./models3d/genericDscThermalAnalyzerModel'),
    labelAr: 'جهاز المسح الحراري التفاضلي (DSC)',
    labelEn: 'Modulated DSC (USP <891>)',
  },
  generic_particle_size: {
    loadProcedural: () => import('./models3d/genericParticleSizeModel'),
    labelAr: 'محلل حجم الجسيمات بالحيود الليزري',
    labelEn: 'Laser Diffraction Particle Size',
  },
  generic_tapped_density_sieve: {
    loadProcedural: () => import('./models3d/genericTappedDensitySieveModel'),
    labelAr: 'جهاز الكثافة المطروقة ومناخل المساحيق',
    labelEn: 'Tapped Density & Sieve Shaker',
  },
  generic_powder_flow_tester: {
    loadProcedural: () => import('./models3d/genericPowderFlowTesterModel'),
    labelAr: 'جهاز فحص انسيابية المساحيق',
    labelEn: 'Powder Flow & Angle of Repose',
  },
  generic_helium_pycnometer: {
    loadProcedural: () => import('./models3d/genericHeliumPycnometerModel'),
    labelAr: 'بيكنوميتر إزاحة غاز الهيليوم',
    labelEn: 'Helium Pycnometer (USP <699>)',
  },
  generic_subvisible_particle_counter: {
    loadProcedural: () => import('./models3d/genericSubvisibleParticleCounterModel'),
    labelAr: 'عدّاد الجسيمات دون المرئية',
    labelEn: 'Subvisible Particle Counter',
  },
  generic_dls_zeta_analyzer: {
    loadProcedural: () => import('./models3d/genericDlsZetaAnalyzerModel'),
    labelAr: 'محلل DLS وجهد زيتا للجسيمات',
    labelEn: 'DLS & Zeta Potential Analyzer',
  },
  generic_vacuum_leak_tester: {
    loadProcedural: () => import('./models3d/genericVacuumLeakTesterModel'),
    labelAr: 'جهاز فحص التسرب بالتفريغ',
    labelEn: 'Vacuum Leak Tester (USP <1207>)',
  },
  generic_torque_seal_tester: {
    loadProcedural: () => import('./models3d/genericTorqueSealTesterModel'),
    labelAr: 'جهاز قياس عزم الأغطية واللحام',
    labelEn: 'Torque & Seal Tester (USP <671>)',
  },
  generic_steam_autoclave: {
    loadProcedural: () => import('./models3d/genericSteamAutoclaveModel'),
    labelAr: 'جهاز التعقيم بالبخار (الأوتوكلاف)',
    labelEn: 'Dual Steam Autoclave (121 °C)',
  },
  generic_dry_heat_oven: {
    loadProcedural: () => import('./models3d/genericDryHeatOvenModel'),
    labelAr: 'فرن التعقيم الحراري الجاف',
    labelEn: 'Dry Heat Oven (180–250 °C)',
  },
  generic_bi_auto_reader: {
    loadProcedural: () => import('./models3d/genericBiAutoReaderModel'),
    labelAr: 'حاضنة وقارئ المؤشرات الحيوية',
    labelEn: 'BI Auto-Reader (USP <1229.5>)',
  },
  generic_vhp_biodecontamination_unit: {
    loadProcedural: () => import('./models3d/genericVhpBiodecontaminationUnitModel'),
    labelAr: 'وحدة التعقيم ببخار فوق أكسيد الهيدروجين',
    labelEn: 'VHP Biodecontamination Unit',
  },
  generic_laminar_flow_cabinet: {
    loadProcedural: () => import('./models3d/genericLaminarFlowCabinetModel'),
    labelAr: 'كابينة التدفق الصفائحي والأمان الحيوي',
    labelEn: 'LAF / BSC Class II A2 Cabinet',
  },
  generic_airborne_particle_counter: {
    loadProcedural: () => import('./models3d/genericAirborneParticleCounterModel'),
    labelAr: 'عدّاد الجسيمات الهوائية الليزري',
    labelEn: 'Airborne Particle Counter',
  },
  generic_microbial_air_sampler: {
    loadProcedural: () => import('./models3d/genericMicrobialAirSamplerModel'),
    labelAr: 'جهاز سحب العينات الهوائية الميكروبية',
    labelEn: 'Microbial Air Sampler',
  },
  generic_atp_bioluminometer: {
    loadProcedural: () => import('./models3d/genericAtpBioluminometerModel'),
    labelAr: 'مقياس التلألؤ الحيوي السريع (ATP)',
    labelEn: 'ATP Bioluminometer',
  },
  generic_microbial_incubator: {
    loadProcedural: () => import('./models3d/genericMicrobialIncubatorModel'),
    labelAr: 'حاضنة التحضين الميكروبي المبردة',
    labelEn: 'Cooled Microbial Incubator',
  },
  generic_anaerobic_chamber: {
    loadProcedural: () => import('./models3d/genericAnaerobicChamberModel'),
    labelAr: 'حجرة التحضين اللاهوائي (GasPak)',
    labelEn: 'Anaerobic Chamber & GasPak',
  },
  generic_colony_counter: {
    loadProcedural: () => import('./models3d/genericColonyCounterModel'),
    labelAr: 'عدّاد المستعمرات الرقمي',
    labelEn: 'Digital Colony Counter',
  },
  generic_biological_microscope: {
    loadProcedural: () => import('./models3d/genericBiologicalMicroscopeModel'),
    labelAr: 'المجهر البيولوجي بتباين الطور 1000×',
    labelEn: 'Phase-Contrast Microscope 1000×',
  },
  generic_media_preparator_pourer: {
    loadProcedural: () => import('./models3d/genericMediaPreparatorPourerModel'),
    labelAr: 'منظومة تحضير وصب الأوساط الآلية',
    labelEn: 'Media Preparator & Pourer',
  },
  generic_orbital_shaker: {
    loadProcedural: () => import('./models3d/genericOrbitalShakerModel'),
    labelAr: 'الهزاز المداري المخبري',
    labelEn: 'Orbital Platform Shaker',
  },
  generic_stomacher_homogenizer: {
    loadProcedural: () => import('./models3d/genericStomacherHomogenizerModel'),
    labelAr: 'جهاز مجانسة العينات بالمجداف',
    labelEn: 'Stomacher Paddle Blender',
  },
  generic_membrane_filtration_manifold: {
    loadProcedural: () => import('./models3d/genericMembraneFiltrationManifoldModel'),
    labelAr: 'منظومة الترشيح الغشائي الثلاثية',
    labelEn: '3-Branch Membrane Manifold',
  },
  generic_steritest_pump: {
    loadProcedural: () => import('./models3d/genericSteritestPumpModel'),
    labelAr: 'مضخة فحص العقامة المغلقة (Steritest)',
    labelEn: 'Steritest Closed Pump',
  },
  generic_filter_integrity_tester: {
    loadProcedural: () => import('./models3d/genericFilterIntegrityTesterModel'),
    labelAr: 'جهاز فحص سلامة الفلاتر 0.22 µm',
    labelEn: 'Filter Integrity Tester 0.22 µm',
  },
  generic_antibiotic_zone_reader: {
    loadProcedural: () => import('./models3d/genericAntibioticZoneReaderModel'),
    labelAr: 'قارئ هالات تثبيط المضادات الحيوية',
    labelEn: 'Antibiotic Zone Reader',
  },
  generic_lal_endotoxin_reader: {
    loadProcedural: () => import('./models3d/genericLalEndotoxinReaderModel'),
    labelAr: 'جهاز فحص الذيفانات البكتيرية (LAL)',
    labelEn: 'LAL / rFC Endotoxin Reader',
  },
  generic_microbial_id_system: {
    loadProcedural: () => import('./models3d/genericMicrobialIdSystemModel'),
    labelAr: 'منظومة التعريف الميكروبي ومكفرلاند',
    labelEn: 'Automated Microbial ID / McFarland',
  },
  generic_cbc_hematology: {
    loadProcedural: () => import('./models3d/genericCbcHematologyModel'),
    labelAr: 'محلل أمراض الدم الخماسي (CBC)',
    labelEn: '5-Part Diff CBC Analyzer',
  },
  generic_blood_bank_analyzer: {
    loadProcedural: () => import('./models3d/genericBloodBankAnalyzerModel'),
    labelAr: 'محلل مصرف الدم ببطاقات الجل',
    labelEn: 'Gel-Card Blood Bank Analyzer',
  },
  generic_coagulation_analyzer: {
    loadProcedural: () => import('./models3d/genericCoagulationAnalyzerModel'),
    labelAr: 'محلل تخثر الدم الآلي (PT/aPTT)',
    labelEn: 'Coagulation Analyzer (PT/aPTT)',
  },
  generic_abg_ise_analyzer: {
    loadProcedural: () => import('./models3d/genericAbgIseAnalyzerModel'),
    labelAr: 'محلل غازات الدم والشوارد (ABG/ISE)',
    labelEn: 'ABG / CO-Ox / ISE Analyzer',
  },
  generic_clinical_chemistry: {
    loadProcedural: () => import('./models3d/genericClinicalChemistryModel'),
    labelAr: 'محلل الكيمياء السريرية الآلي',
    labelEn: 'Clinical Chemistry Analyzer',
  },
  generic_clia_elisa_analyzer: {
    loadProcedural: () => import('./models3d/genericCliaElisaAnalyzerModel'),
    labelAr: 'محلل المقايسة المناعية (CLIA/ELISA)',
    labelEn: 'CLIA / ELISA Immunoassay',
  },
  generic_urinalysis_analyzer: {
    loadProcedural: () => import('./models3d/genericUrinalysisAnalyzerModel'),
    labelAr: 'محلل البول الآلي',
    labelEn: 'Automated Urinalysis System',
  },
  generic_dna_rna_extractor: {
    loadProcedural: () => import('./models3d/genericDnaRnaExtractorModel'),
    labelAr: 'جهاز استخلاص الأحماض النووية الآلي',
    labelEn: 'Magnetic-Bead DNA/RNA Extractor',
  },
  generic_nanodrop_fluorometer: {
    loadProcedural: () => import('./models3d/genericNanodropFluorometerModel'),
    labelAr: 'مقياس الطيف الميكروي وفلوروميتر Qubit',
    labelEn: 'NanoDrop UV / Qubit Fluorometer',
  },
  generic_pcr_thermal_cycler: {
    loadProcedural: () => import('./models3d/genericPcrThermalCyclerModel'),
    labelAr: 'جهاز تفاعل البوليميراز التدرجي (PCR)',
    labelEn: 'Gradient PCR Thermal Cycler',
  },
  generic_qpcr_cycler: {
    loadProcedural: () => import('./models3d/genericQpcrCyclerModel'),
    labelAr: 'جهاز PCR الكمي في الزمن الحقيقي (qPCR)',
    labelEn: 'Real-Time qPCR System',
  },
  generic_electrophoresis_system: {
    loadProcedural: () => import('./models3d/genericElectrophoresisSystemModel'),
    labelAr: 'نظام الفصل الكهربائي للأحماض النووية',
    labelEn: 'Nucleic Acid Gel & Capillary Electrophoresis System',
  },
  generic_sanger_sequencer: {
    loadProcedural: () => import('./models3d/genericSangerSequencerModel'),
    labelAr: 'محلل التسلسل الجيني بالشعيرات (Sanger)',
    labelEn: 'Multi-Capillary Sanger Genetic Analyzer',
  },
  generic_ngs_sequencer: {
    loadProcedural: () => import('./models3d/genericNgsSequencerModel'),
    labelAr: 'جهاز التسلسل الجيني من الجيل التالي (NGS)',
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
