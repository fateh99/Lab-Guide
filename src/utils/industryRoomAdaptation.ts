import { LaboratoryRoom } from '../types/laboratoryModels';

export type IndustryFilterId =
  | 'all'
  | 'pharma'
  | 'clinical'
  | 'food'
  | 'petrochemical'
  | 'environmental';

export interface IndustryOptionMeta {
  id: IndustryFilterId;
  labelAr: string;
  shortAr: string;
  labelEn: string;
  shortEn: string;
}

export const INDUSTRY_OPTIONS: IndustryOptionMeta[] = [
  { id: 'all', labelAr: 'كل الصناعات', shortAr: 'الصناعات', labelEn: 'All Industries', shortEn: 'All Sectors' },
  { id: 'pharma', labelAr: 'الصناعات الدوائية', shortAr: 'الدوائية', labelEn: 'Pharmaceuticals', shortEn: 'Pharma' },
  { id: 'clinical', labelAr: 'التشخيص الطبي والسريري', shortAr: 'السريرية', labelEn: 'Clinical & Diagnostics', shortEn: 'Clinical' },
  { id: 'food', labelAr: 'الصناعات الغذائية', shortAr: 'الغذائية', labelEn: 'Food & Beverage', shortEn: 'Food QA' },
  { id: 'petrochemical', labelAr: 'البترول والبتروكيماويات', shortAr: 'البتروكيماويات', labelEn: 'Petrochemicals', shortEn: 'Petrochem' },
  { id: 'environmental', labelAr: 'البيئة والمياه', shortAr: 'البيئة والمياه', labelEn: 'Environmental & Water', shortEn: 'Environ.' },
];

export interface AdaptedRoomInfo {
  nameAr: string;
  nameEn: string;
  shortLabelAr: string;
  shortLabelEn: string;
  functionAr: string;
  functionEn: string;
  isAdapted: boolean;
  isOutOfScope: boolean;
}

interface RoomIndustryOverride {
  nameAr: string;
  nameEn: string;
  shortLabelAr: string;
  shortLabelEn: string;
  functionAr: string;
  functionEn: string;
  isOutOfScope?: boolean;
}

const DEFAULT_SHORT_LABELS: Record<string, { ar: string; en: string }> = {
  // Chemical Lab
  room_sample_receiving: { ar: 'استلام العينات', en: 'Sample Receiving' },
  room_documentation_standards: { ar: 'التوثيق والمعايير', en: 'Docs & Standards' },
  room_analytical_balance: { ar: 'الموازين الدقيقة', en: 'Micro-Balances' },
  room_sample_prep: { ar: 'تحضير العينات', en: 'Sample Prep' },
  room_titration: { ar: 'المعايرة و KF', en: 'Titration & KF' },
  room_instrumental_analysis: { ar: 'الكروماتوغرافيا', en: 'Chromatography' },
  room_spectroscopy_suite: { ar: 'المطيافية', en: 'Spectroscopy' },
  room_elemental_ashing: { ar: 'التحليل العنصري', en: 'Elemental & Ash' },
  room_stability_testing: { ar: 'دراسات الثبات', en: 'Stability' },
  room_chemical_storage: { ar: 'التخزين والغسيل', en: 'Storage & Wash' },
  // Physical Lab
  room_physical_receiving: { ar: 'استلام الفيزيائية', en: 'Sample Receiving' },
  room_mechanical_tablets: { ar: 'فحص المضغوطات', en: 'Tablet Mechanics' },
  room_dissolution_testing: { ar: 'الانحلال الدوائي', en: 'Dissolution' },
  room_rheology_thermal: { ar: 'الريولوجيا واللزوجة', en: 'Rheology & Optical' },
  room_particle_characterization: { ar: 'حجم الجسيمات', en: 'Particle & Flow' },
  room_packaging_leak: { ar: 'التغليف والتسريب', en: 'Packaging & Leak' },
  // Medical & Genetic Hospital Lab
  room_medical_triage_lis: { ar: 'الفرز و LIS', en: 'Triage & LIS' },
  room_operating_theater: { ar: 'غرفة العمليات', en: 'Operating Theater' },
  room_hematology_coag: { ar: 'أمراض الدم والتخثر', en: 'Hematology & Coag' },
  room_chemistry_immuno: { ar: 'الهرمونات والكيمياء', en: 'Hormone & CLIA' },
  room_blood_gas_poc: { ar: 'العناية المشددة و ABG', en: 'ICU & Blood Gas' },
  room_molecular_pcr: { ar: 'الوراثة والبيولوجيا الجزيئية', en: 'Genetics & Mol. Bio' },
  // Microbiology Lab
  room_mb_sample_receiving: { ar: 'استلام العينات', en: 'Sample Receiving' },
  room_mb_documentation: { ar: 'التوثيق والـ ISO', en: 'Docs & ISO' },
  room_mb_media_prep: { ar: 'تحضير الأوساط', en: 'Media Prep' },
  room_mb_sterilization: { ar: 'التعقيم والأوتوكلاف', en: 'Sterilization' },
  room_mb_incubation: { ar: 'التحضين والعد', en: 'Incubation & CFU' },
  room_mb_washing: { ar: 'الغسيل والتنظيف', en: 'Glassware Wash' },
  room_mb_media_pouring: { ar: 'صب الأطباق', en: 'Media Pouring' },
  room_mb_water_testing: { ar: 'المياه والسموم LAL', en: 'Water & LAL' },
  room_mb_mlt_testing: { ar: 'الحدود الميكروبية', en: 'MLT Suite' },
  room_mb_black_zone: { ar: 'المنطقة السوداء', en: 'Black Zone' },
  room_mb_grey_zone: { ar: 'المنطقة الرمادية', en: 'Grey Zone' },
  room_mb_white_zone: { ar: 'العقامة البيضاء', en: 'White Zone' },
};

const ROOM_INDUSTRY_OVERRIDES: Record<
  string,
  Partial<Record<Exclude<IndustryFilterId, 'all'>, RoomIndustryOverride>>
> = {
  // =========================================================================
  // PHYSICAL LABORATORY (PH-ROOM-01 to 06)
  // =========================================================================
  room_physical_receiving: {
    petrochemical: {
      nameAr: 'غرفة استلام وأرشفة عينات الوقود والزيوت والبتروكيماويات',
      nameEn: 'Crude, Fuel & Lubricant Physical Receiving Suite',
      shortLabelAr: 'استلام الزيوت والوقود',
      shortLabelEn: 'Fuel & Oil Intake',
      functionAr: 'استلام وتكويد عينات الخام، المقطرات النفطية، زيوت التشحيم وحبيبات البوليمر وفحص بطاقات السلامة MSDS.',
      functionEn: 'Chain-of-custody intake for crude oil, fuels, lubricants, and polymer pellets with temperature and MSDS verification.',
    },
    food: {
      nameAr: 'غرفة استلام وأرشفة العينات الغذائية والعبوات',
      nameEn: 'Food Physical QC Sample Receiving & Archiving Room',
      shortLabelAr: 'استلام عينات الغذاء',
      shortLabelEn: 'Food Intake',
      functionAr: 'استلام عينات خطوط الإنتاج الغذائية وفحص سلامة الشحن الحراري والأرشفة المرجعية وفق ISO 22000.',
      functionEn: 'Food batch intake, cold-chain IR logging, moisture sealing, and retained sample custody per ISO 22000.',
    },
    environmental: {
      nameAr: 'غرفة استلام عينات المياه والرواسب والمخلفات الصلبة',
      nameEn: 'Water, Sediment & Environmental Physical Intake',
      shortLabelAr: 'استلام المياه والتربة',
      shortLabelEn: 'Water & Soil Intake',
      functionAr: 'استلام وتوثيق عينات المياه الجوفية، الصرف الصناعي والتربة ومتابعة سلسلة الحيازة البيئية (EPA).',
      functionEn: 'Environmental water, effluent, and sediment intake with continuous thermal logging and EPA chain of custody.',
    },
    clinical: {
      nameAr: 'غرفة استلام وأرشفة العينات الفيزيائية السريرية',
      nameEn: 'Clinical Physical QC & Sample Archive Room',
      shortLabelAr: 'استلام السريري',
      shortLabelEn: 'Clinical Intake',
      functionAr: 'استلام وضبط حرارة العينات المرجعية ومستلزمات التشخيص السريري.',
      functionEn: 'Temperature-controlled intake for diagnostic consumables and clinical reference vials.',
    },
  },
  room_mechanical_tablets: {
    petrochemical: {
      nameAr: 'مختبر الحبيبات والراتنجات البوليمرية (نطاق دوائي — غير مفعّل للوقود)',
      nameEn: 'Polymer Pellets & Solid Dosage Bay (Pharma Scope — Inactive)',
      shortLabelAr: 'نطاق دوائي (غير مفعّل)',
      shortLabelEn: 'Pharma Only (N/A)',
      functionAr: 'غرفة اختبارات المضغوطات والأقراص الدوائية (USP <1217>/<701>)؛ غير مطبّقة في فحوصات السوائل البترولية والوقود.',
      functionEn: 'Pharmaceutical tablet compression, friability, and disintegration bay — not active for liquid fuel or crude oil QC.',
      isOutOfScope: true,
    },
    food: {
      nameAr: 'غرفة القوام الغذائي (TPA / Bloom)، النشاط المائي (aw) وتجانس أوزان العبوات',
      nameEn: 'Food Texture Profile (TPA/Bloom), Water Activity (aw) & Net Weight Suite',
      shortLabelAr: 'القوام الغذائي والنشاط aw',
      shortLabelEn: 'Texture TPA & aw',
      functionAr: 'تحليل القوام الغذائي والهلاميات (TPA / قوة بلوم ISO 11036)، قياس النشاط المائي aw بالمرآة المبردة (ISO 18787)، ومراقبة تجانس أوزان العبوات.',
      functionEn: 'Food texture profile analysis (TPA crumb softness, gel Bloom per ISO 11036), chilled-mirror water activity aw (ISO 18787), and net weight uniformity.',
    },
    environmental: {
      nameAr: 'وحدة الاختبارات الميكانيكية الصلبة (نطاق دوائي — غير مفعّل للمياه)',
      nameEn: 'Solid Dosage Mechanical Bay (Pharma Scope — Inactive)',
      shortLabelAr: 'نطاق دوائي (غير مفعّل)',
      shortLabelEn: 'Pharma Only (N/A)',
      functionAr: 'تختص هذه الغرفة بفحوصات قساوة وهشاشة الأقراص الدوائية ولا تدخل في اختبارات المياه والبيئة.',
      functionEn: 'Dedicated to solid pharmaceutical tablet testing; inactive in environmental water and soil workflows.',
      isOutOfScope: true,
    },
    clinical: {
      nameAr: 'وحدة الفحوصات الميكانيكية للجرعات الصلبة (نطاق صيدلاني)',
      nameEn: 'Solid Dosage Mechanical Bay (Pharma Scope — Inactive)',
      shortLabelAr: 'جرعات صلبة (دوائي)',
      shortLabelEn: 'Pharma Only (N/A)',
      functionAr: 'قسم صناعي لفحص الأقراص الصيدلانية (غير مطبّق في التحاليل السريرية).',
      functionEn: 'Industrial pharmaceutical tablet QC suite (outside clinical hospital diagnostics).',
      isOutOfScope: true,
    },
  },
  room_dissolution_testing: {
    petrochemical: {
      nameAr: 'حمامات التحرر الدوائي (نطاق صيدلاني — غير مفعّل للبتروكيماويات)',
      nameEn: 'USP Drug Dissolution Suite (Pharma Scope — Inactive)',
      shortLabelAr: 'انحلال دوائي (غير مفعّل)',
      shortLabelEn: 'Dissolution (N/A)',
      functionAr: 'مختبر انحلال الأقراص في أوساط فسيولوجية 37 °C وفق USP <711>؛ غير مستخدم في البتروكيماويات والوقود.',
      functionEn: 'USP <711> physiological drug dissolution suite at 37 °C — inactive for petrochemical workflows.',
      isOutOfScope: true,
    },
    food: {
      nameAr: 'وحدة الانحلال والذوبانية الدوائية (نطاق صيدلاني)',
      nameEn: 'Pharmaceutical Dissolution Suite (Pharma Scope — Inactive)',
      shortLabelAr: 'انحلال دوائي (غير مفعّل)',
      shortLabelEn: 'Dissolution (N/A)',
      functionAr: 'غرفة USP <711> مخصصة لاختبار تحرر المستحضرات الدوائية (غير مفعّلة في الرقابة الغذائية الروتينية).',
      functionEn: 'Dedicated to USP <711> pharmaceutical bioequivalence dissolution testing.',
      isOutOfScope: true,
    },
    environmental: {
      nameAr: 'غرفة الترويب والتخثير والترسيب لمعالجة المياه (Jar Test ASTM D2035)',
      nameEn: 'Water Coagulation, Flocculation & Jar Test Suite (ASTM D2035)',
      shortLabelAr: 'الترويب والتخثير Jar Test',
      shortLabelEn: 'Jar Test & Floc',
      functionAr: 'تحسين جرعات الشبّة والكلوريد الحديدي والبوليمرات في محطات تنقية مياه الشرب والصرف الصناعي عبر جهاز Jar Test سداسي المجاذيف.',
      functionEn: '6-paddle Jar Test coagulation, G-gradient flocculation, and settling optimization for potable and effluent water plants.',
    },
    clinical: {
      nameAr: 'وحدة الانحلال الدوائي (نطاق صيدلاني)',
      nameEn: 'Pharmaceutical Dissolution Suite (Pharma Scope — Inactive)',
      shortLabelAr: 'انحلال دوائي (غير مفعّل)',
      shortLabelEn: 'Dissolution (N/A)',
      functionAr: 'مختبر صناعي للانحلال الدوائي وفق USP <711>.',
      functionEn: 'Industrial pharmaceutical dissolution testing bay.',
      isOutOfScope: true,
    },
  },
  room_rheology_thermal: {
    petrochemical: {
      nameAr: 'غرفة اللزوجة (ASTM D445)، الانسكاب والتغيم (D97/D2500)، ضغط البخار RVP وكثافة API',
      nameEn: 'Fuel Viscosity (D445), Pour/Cloud/CFPP (D97/D6371), Mini-RVP & API Gravity Suite',
      shortLabelAr: 'اللزوجة و RVP والانسكاب',
      shortLabelEn: 'Viscosity, RVP & Cold Flow',
      functionAr: 'قياس اللزوجة الكينماتيكية (ASTM D445)، نقطة الانسكاب والتغيم والانسداد البارد CFPP (ASTM D97/D2500/D6371)، ضغط البخار الجاف Mini-RVP (ASTM D5191/D6378)، والكثافة المعيارية API (D4052).',
      functionEn: 'Kinematic viscosity (ASTM D445), cryogenic Pour/Cloud/CFPP (D97/D2500/D6371), Mini-RVP vapor pressure (D5191/D6378), and API density (D4052).',
    },
    food: {
      nameAr: 'غرفة قياس °Brix السكر، الانكسار ولزوجة الزيوت والشرابات الغذائية',
      nameEn: 'Food Brix Refractometry, Polarimetry & Syrup/Oil Rheology Suite',
      shortLabelAr: '°Brix ولزوجة الزيوت',
      shortLabelEn: 'Brix & Oil Rheology',
      functionAr: 'تقدير السكريات بالانكسار (°Brix) والاستقطاب (°Z)، لزوجة الزيوت والعصائر والشوكولاتة، والأسمولية للمشروبات الرياضية وأغذية الرضع.',
      functionEn: 'Brix sugar profiling, optical polarimetry (°Z), beverage/oil viscosity, and isotonic osmometry.',
    },
    clinical: {
      nameAr: 'غرفة قياس الأسمولية الحيوية للمصل والبول والخواص السائلية',
      nameEn: 'Clinical Serum/Urine Osmometry & Fluid Properties Room',
      shortLabelAr: 'الأسمولية الحيوية',
      shortLabelEn: 'Clinical Osmometry',
      functionAr: 'تقدير الأسمولية المصلية والبولية بانخفاض نقطة التجمد (USP <785> / EP 2.2.35) ومراقبة المحاليل الوريدية.',
      functionEn: 'Freezing-point depression osmometry for clinical serum, urine, and isotonic medical fluids.',
    },
    environmental: {
      nameAr: 'وحدة اللزوجة والكثافة الفيزيائية للمخلفات السائلة (نطاق محدود)',
      nameEn: 'Liquid Effluent Viscosity & Density Bay (Limited Scope)',
      shortLabelAr: 'كثافة ولزوجة السوائل',
      shortLabelEn: 'Effluent Density',
      functionAr: 'فحص الكثافة والانسيابية في المختبرات البيئية المتخصصة بالزيوت الصناعية والحمأة السائلة.',
      functionEn: 'Supplemental physical characterization of industrial liquid sludge and oil-contaminated effluents.',
    },
  },
  room_particle_characterization: {
    petrochemical: {
      nameAr: 'غرفة توصيف الحفازات الكيميائية (Catalysts)، البوليمرات ونظافة الزيوت (ISO 4406)',
      nameEn: 'Catalyst Particle Sizing, Polymer Bulk Density & Oil Cleanliness (ISO 4406)',
      shortLabelAr: 'الحفازات وتلوث الزيوت',
      shortLabelEn: 'Catalysts & ISO 4406',
      functionAr: 'توزيع حجم حبيبات الحفازات والراتنجات بالليزر والمناخل، الكثافة الحقيقية بغاز الهيليوم (ASTM B923)، وعدّ شوائب زيوت التوربينات والهيدروليك (ISO 4406).',
      functionEn: 'Laser PSD & sieve grading of catalyst/polymer beads, helium true density, and ISO 4406 hydraulic/turbine oil particle cleanliness.',
    },
    food: {
      nameAr: 'غرفة تحليل نعومة الدقيق، مساحيق الأغذية والتدرج الحجمي',
      nameEn: 'Flour Granulation, Cocoa/Milk Powder PSD & Flowability Room',
      shortLabelAr: 'نعومة الدقيق والمساحيق',
      shortLabelEn: 'Food Powder & Sieve',
      functionAr: 'تقييم نعومة مساحيق الدقيق، السكر، الكاكاو والحليب المجفف بالمناخل والليزر ومؤشرات الانسياب الصناعي.',
      functionEn: 'Laser diffraction, analytical sieving, tapped density, and hopper flow profiling for flour, dairy, and cocoa powders.',
    },
    environmental: {
      nameAr: 'غرفة عدّ الجسيمات المعلقة والرواسب الدقيقة في المياه',
      nameEn: 'Suspended Water Particulates & Sediment Size Distribution Room',
      shortLabelAr: 'جسيمات المياه والرواسب',
      shortLabelEn: 'Water Particulates',
      functionAr: 'تحليل توزيع أحجام حبيبات الطمي والرواسب بالليزر وعدّ الجسيمات الدقيقة العالقة في محطات المعالجة.',
      functionEn: 'Laser silt/sediment particle sizing and subvisible particulate filtration efficiency counts in water plants.',
    },
    clinical: {
      nameAr: 'توصيف الجسيمات والمساحيق (نطاق صناعي)',
      nameEn: 'Powder & Particle Sizing Suite (Industrial Scope)',
      shortLabelAr: 'الجسيمات (صناعي)',
      shortLabelEn: 'Particles (Ind.)',
      functionAr: 'وحدة توصيف المساحيق الصناعية والدوائية.',
      functionEn: 'Industrial powder and particulate characterization suite.',
      isOutOfScope: true,
    },
  },
  room_packaging_leak: {
    petrochemical: {
      nameAr: 'غرفة فحص عزم وإحكام عبوات وبراميل الزيوت والمذيبات الصناعية',
      nameEn: 'Lubricant Container Torque & Chemical Drum Seal Integrity Bay',
      shortLabelAr: 'إحكام وعزم عبوات الزيوت',
      shortLabelEn: 'Lube Cap Torque',
      functionAr: 'فحص عزم فتح وغلق أغطية الأمان لعبوات زيوت المحركات والمذيبات البتروكيماوية لمنع التسرب والتبخر.',
      functionEn: 'Digital cap torque and tamper-evident seal testing for lubricant bottles and petrochemical solvent containers.',
    },
    food: {
      nameAr: 'غرفة التغليف المعدّل جوياً (MAP O₂/CO₂)، إحكام اللحام وفحص التسرب الفراغي',
      nameEn: 'MAP Headspace Gas (O₂/CO₂), Pouch Heat-Seal Strength & Vacuum Leak Room',
      shortLabelAr: 'غازات MAP وإحكام التغليف',
      shortLabelEn: 'MAP O₂/CO₂ & Seal QC',
      functionAr: 'فحص نسبة الأكسجين المتبقي %O₂ وثاني أكسيد الكربون %CO₂ داخل عبوات الـ MAP (ASTM F2714)، وقوة لحام الرقائق والفحص الفراغي (ASTM D3078/F88).',
      functionEn: 'Headspace %O₂/%CO₂ MAP gas verification (ASTM F2714), vacuum bubble leak testing (ASTM D3078), pouch peel force (ASTM F88), and cap torque.',
    },
    environmental: {
      nameAr: 'فحص التغليف الصناعي (خارج النطاق المائي)',
      nameEn: 'Industrial Packaging Integrity (Out of Water Scope)',
      shortLabelAr: 'التغليف (خارج النطاق)',
      shortLabelEn: 'Packaging (N/A)',
      functionAr: 'غرفة مخصصة لاختبار عبوات التصنيع الغذائي والدوائي.',
      functionEn: 'Industrial packaging closure testing bay.',
      isOutOfScope: true,
    },
    clinical: {
      nameAr: 'فحص التغليف الصناعي (نطاق تصنيعي)',
      nameEn: 'Industrial Packaging Integrity (Out of Clinical Scope)',
      shortLabelAr: 'التغليف (تصنيعي)',
      shortLabelEn: 'Packaging (N/A)',
      functionAr: 'تختص بخطوط تعبئة المصانع ولا تُستخدم في التشخيص الطبي.',
      functionEn: 'Manufacturing packaging testing suite.',
      isOutOfScope: true,
    },
  },

  // =========================================================================
  // CHEMICAL LABORATORY (CH-ROOM-01 to 10)
  // =========================================================================
  room_sample_receiving: {
    petrochemical: {
      nameAr: 'غرفة استلام وأرشفة عينات الخام والمقطرات والمذيبات النفطية',
      nameEn: 'Crude, Distillate & Solvent Sample Receiving Room',
      shortLabelAr: 'استلام الخام والمقطرات',
      shortLabelEn: 'Crude & Fuel Intake',
      functionAr: 'استلام عينات التكرير والبتروكيماويات في عبوات مقاومة للضغط والشرر مع توثيق LIMS.',
      functionEn: 'Explosion-safe intake, thermal IR screening, and retention custody for refinery and petrochemical cuts.',
    },
    food: {
      nameAr: 'غرفة استلام وتبريد العينات الغذائية والمواد الأولية',
      nameEn: 'Food & Beverage Cold-Chain Sample Receiving Room',
      shortLabelAr: 'استلام وتبريد الأغذية',
      shortLabelEn: 'Food Intake & Cold',
      functionAr: 'فحص درجة حرارة شحن الأغذية الطازجة والمبردة (2–8 °C) وتكويد العينات الغذائية وفق HACCP.',
      functionEn: 'Chilled food chain-of-custody logging and barcode intake per HACCP / ISO 22000.',
    },
    environmental: {
      nameAr: 'غرفة استلام وحفظ عينات المياه والصرف والتربة البيئية',
      nameEn: 'Environmental Water, Effluent & Soil Receiving Room',
      shortLabelAr: 'استلام العينات البيئية',
      shortLabelEn: 'Water & Soil Intake',
      functionAr: 'فحص زمن الحفظ (Holding Time) والحفظ الحمضي/المبرد لعينات المياه والتربة وفق EPA.',
      functionEn: 'EPA holding-time verification, thermal cold-chain audit, and LIMS registration for water/soil samples.',
    },
    clinical: {
      nameAr: 'غرفة استلام العينات الكيميائية السريرية المرجعية',
      nameEn: 'Clinical Toxicology & Biochemical Sample Receiving Room',
      shortLabelAr: 'استلام السريري',
      shortLabelEn: 'Clinical Intake',
      functionAr: 'استلام وحفظ العينات السريرية المبردة والمواد المرجعية لفحوصات السموم والأدوية العلاجية.',
      functionEn: 'Refrigerated clinical intake for therapeutic drug monitoring and toxicology batches.',
    },
  },
  room_documentation_standards: {
    petrochemical: {
      nameAr: 'غرفة التوثيق ومكتبة معايير ASTM / IP والمرجعيات النفطية',
      nameEn: 'ASTM / IP Petroleum Standards & Calibration Desiccator Room',
      shortLabelAr: 'معايير ASTM النفطية',
      shortLabelEn: 'ASTM & IP Docs',
      functionAr: 'حفظ المعايير المرجعية الهيدروكربونية والمواصفات القياسية (ASTM / ISO 17025) وسجلات المراجعة.',
      functionEn: 'Repository for ASTM/IP petrochemical reference materials, certificates of analysis, and ISO 17025 records.',
    },
    food: {
      nameAr: 'غرفة التوثيق ومعايير ISO 22000 / Codex ومواد القياس الغذائية',
      nameEn: 'ISO 22000 / AOAC Food Reference Standards & Documentation Room',
      shortLabelAr: 'معايير ISO 22000',
      shortLabelEn: 'Food Docs & Codex',
      functionAr: 'حفظ المعايير الغذائية (السكريات، الفيتامينات، المبيدات) ومراجع AOAC و Codex Alimentarius.',
      functionEn: 'Controlled desiccator archiving of food standards (vitamins, pesticides) and AOAC dossiers.',
    },
    environmental: {
      nameAr: 'غرفة التوثيق وبروتوكولات EPA / APHA المائية المرجعية',
      nameEn: 'EPA / APHA Environmental Standards & Documentation Room',
      shortLabelAr: 'بروتوكولات EPA / APHA',
      shortLabelEn: 'EPA & Water Docs',
      functionAr: 'إدارة ملفات الاعتماد البيئي ومعايير المعادن الثقيلة والملوثات العضوية وفق ISO 17025.',
      functionEn: 'EPA/APHA trace reference archiving and ISO 17025 chain-of-custody documentation.',
    },
  },
  room_analytical_balance: {
    petrochemical: {
      nameAr: 'غرفة الموازين التحليلية وتقدير الفاقد الحراري للزيوت واللدائن',
      nameEn: 'Precision Balances & Petrochemical Thermal Loss (LOD) Room',
      shortLabelAr: 'الموازين والفاقد الحراري',
      shortLabelEn: 'Petro Balances',
      functionAr: 'وزن عينات اللدائن والحفازات وتقدير الفاقد بالتسخين الهالوجيني بدقة ميكروغرامية.',
      functionEn: 'Anti-vibration weighing of catalysts, polymers, and oil residues with halogen moisture/volatiles testing.',
    },
    food: {
      nameAr: 'غرفة الموازين التحليلية وميزان رطوبة الأغذية السريع (LOD)',
      nameEn: 'Food Analytical Balances & Halogen Moisture Testing Room',
      shortLabelAr: 'الموازين ورطوبة الغذاء',
      shortLabelEn: 'Food Balances & LOD',
      functionAr: 'تقدير نسبة الرطوبة والمواد الصلبة الكلية في الأغذية والحبوب بميزان الهالوجين ووزن معايير الفيتامينات.',
      functionEn: 'Rapid halogen moisture determination in grains/dairy alongside precision reagent weighing.',
    },
    environmental: {
      nameAr: 'غرفة الموازين الفائقة (وزن فلاتر الغبار والرواسب المعلقة TSS)',
      nameEn: 'Micro-Balance Room for Air Filters & Total Suspended Solids (TSS)',
      shortLabelAr: 'الموازين وفلاتر الرواسب',
      shortLabelEn: 'TSS Micro-Balances',
      functionAr: 'الوزن الميكروي الدقيق لفلاتر الجسيمات الهوائية (PM2.5/PM10) والمواد العالقة الكلية TSS مع تحييد الشحنات الساكنة.',
      functionEn: 'Sub-microgram filter weighing (PM2.5/TSS) inside anti-static marble balance tables.',
    },
  },
  room_sample_prep: {
    petrochemical: {
      nameAr: 'غرفة الاستخلاص السوكسليتي (Soxhlet)، التبخير والترشيح للمشتقات النفطية',
      nameEn: 'Petrochemical Solvent Extraction (Soxhlet), Rotavap & Filtration Prep',
      shortLabelAr: 'الاستخلاص والتبخير النفطي',
      shortLabelEn: 'Petro Extraction Prep',
      functionAr: 'استخلاص الأسفلتين والزيوت بـ Soxhlet، تبخير المذيبات الهيدروكربونية داخل ساحبات أمان عالية السحب.',
      functionEn: 'Ducted high-exhaust hydrocarbon prep: Soxhlet resin/asphaltene extraction and vacuum rotary evaporation.',
    },
    food: {
      nameAr: 'غرفة استخلاص الدهون (Soxhlet)، تنقية المبيدات (SPE) وتحضير الغذاء',
      nameEn: 'Food Lipid Soxhlet Extraction, Pesticide SPE Cleanup & Wet Prep',
      shortLabelAr: 'استخلاص الدهون والمبيدات',
      shortLabelEn: 'Food Fat & SPE Prep',
      functionAr: 'تعيين الدهون الكلية في الأغذية باستخلاص سوكسليت وتنقية بقايا المبيدات والسموم الفطرية بأعمدة SPE.',
      functionEn: 'AOAC Soxhlet total fat extraction, QuEChERS/SPE pesticide cleanup, and ultrasonic food extraction.',
    },
    environmental: {
      nameAr: 'غرفة استخلاص الملوثات العضوية (SPE) وترشيح عينات المياه والتربة',
      nameEn: 'Environmental Water/Soil SPE Cleanup & Solvent Extraction Prep',
      shortLabelAr: 'استخلاص الملوثات SPE',
      shortLabelEn: 'Water SPE & Prep',
      functionAr: 'استخلاص وتركيز المبيدات والمركبات العضوية الثابتة (POPs) من المياه والتربة قبل حقنها بالـ GC/HPLC.',
      functionEn: 'Solid-phase extraction (SPE), solvent concentration, and membrane filtration for trace water pollutants.',
    },
    clinical: {
      nameAr: 'غرفة الطرد المركزي واستخلاص العينات الحيوية (SPE)',
      nameEn: 'Clinical Centrifugation, Vortex & Bio-Matrix SPE Prep Room',
      shortLabelAr: 'تحضير وطرد العينات',
      shortLabelEn: 'Bio Sample Prep',
      functionAr: 'فصل البلازما والمصل بالطرد المركزي وتنقية العينات الحيوية بالطور الصلب قبل التحليل الكروماتوغرافي.',
      functionEn: 'Serum/plasma centrifugation and SPE extraction for clinical LC/MS toxicology.',
    },
  },
  room_titration: {
    petrochemical: {
      nameAr: 'غرفة المعايرة النفطية (TAN / TBN / الميركابتان) ورطوبة الوقود كارل فيشر',
      nameEn: 'Petrochemical Potentiometric Titration (TAN/TBN) & Fuel Karl Fischer Moisture',
      shortLabelAr: 'معايرة TAN/TBN وكارل فيشر',
      shortLabelEn: 'TAN/TBN & Fuel KF',
      functionAr: 'قياس رقم الحموضة الكلي TAN ورقم القلوية TBN في الزيوت (ASTM D664/D2896)، ومعايرة أثر الماء في الوقود والزيوت بالـ KF وفرن الاستخلاص.',
      functionEn: 'ASTM D664/D2896 TAN/TBN non-aqueous potentiometric titration paired with coulometric/oven Karl Fischer oil moisture.',
    },
    food: {
      nameAr: 'غرفة المعايرة الحمضية والبيروكسيد، رطوبة الأغذية KF، الانكسار والـ pH',
      nameEn: 'Food Acidity/Peroxide Titration, KF Moisture, Brix Refractometry & pH',
      shortLabelAr: 'الحموضة والبيروكسيد و KF',
      shortLabelEn: 'Acidity, Peroxide & KF',
      functionAr: 'تقدير رقم الحموضة والبيروكسيد في الزيوت، رطوبة الشوكولاتة والعسل بكارل فيشر، قرينة الانكسار ودرجة pH الأغذية.',
      functionEn: 'Automated titration for food acidity, peroxide value & salt, KF moisture in oils/chocolate, and Brix/pH.',
    },
    environmental: {
      nameAr: 'غرفة جودة المياه والامتثال البيئي (COD 150°C, TOC, DO, العكارة والـ pH)',
      nameEn: 'Environmental Water Quality & Effluent Suite (COD, TOC, LDO, NTU & pH)',
      shortLabelAr: 'جودة المياه و COD',
      shortLabelEn: 'Water COD, TOC & NTU',
      functionAr: 'فحص الامتثال البيئي الكامل: مفاعل ومقياس COD الأنبوبي (EPA 410.4)، الكربون العضوي TOC، الأكسجين المذاب LDO، العكارة NTU، التوصيلية والقلوية.',
      functionEn: 'Full EPA/APHA water compliance: 150 °C COD thermoreactor photometer, TOC oxidation, optical DO, NTU turbidity, EC, and ISE ions.',
    },
    clinical: {
      nameAr: 'غرفة الكيمياء الكهربائية والأقطاب الانتقائية والـ pH السريري',
      nameEn: 'Clinical Electrochemistry, ISE Ion & pH Calibration Room',
      shortLabelAr: 'الأقطاب والـ pH',
      shortLabelEn: 'ISE & pH Metrics',
      functionAr: 'معايرة الأقطاب الانتقائية للشوارد والـ pH والتوصيلية للمحاليل الحيوية والكواشف.',
      functionEn: 'Ion-selective electrode (ISE), pH, and conductivity measurement of diagnostic buffers and biofluids.',
    },
  },
  room_instrumental_analysis: {
    petrochemical: {
      nameAr: 'غرفة الكروماتوغرافيا البتروكيماوية ومطياف الكتلة (GC-FID / GC-MS / HPLC)',
      nameEn: 'Petrochemical Chromatography & Mass Spec Suite (GC-FID / GC-MS / SimDis / HPLC)',
      shortLabelAr: 'كروماتوغرافيا و GC-MS',
      shortLabelEn: 'Petro GC-MS & HPLC',
      functionAr: 'تحليل العطريات والـ BTX والهيدروكربونات (GC-MS ASTM D5769)، التقطير المحاكي (SimDis)، وغازات التكرير والمضافات عبر GC/HPLC مع مولدات H₂/N₂.',
      functionEn: 'GC-MS EI/NIST speciation (ASTM D5769 aromatics & PAHs), Simulated Distillation (SimDis), PIONA hydrocarbon GC, additive HPLC, and H₂/N₂ generators.',
    },
    food: {
      nameAr: 'غرفة الكروماتوغرافيا الغذائية (المبيدات، الفيتامينات، السكريات والأحماض الدهنية)',
      nameEn: 'Food Chromatography Suite (Pesticides, FAMEs, Vitamins & Mycotoxins)',
      shortLabelAr: 'كروماتوغرافيا الغذاء',
      shortLabelEn: 'Food LC/GC/IC',
      functionAr: 'تحديد الفيتامينات والمحليات والسموم الفطرية (HPLC/UHPLC)، الأحماض الدهنية FAMEs والمبيدات (GC)، والنتريت والأنيونات (IC).',
      functionEn: 'HPLC/UHPLC mycotoxin & vitamin assays, GC fatty-acid methyl ester (FAME) & pesticide analysis, and IC anion testing.',
    },
    environmental: {
      nameAr: 'غرفة كروماتوغرافيا المياه والملوثات الأثرية (LC-MS/MS PFAS, GC-MS & IC)',
      nameEn: 'Environmental Chromatography & Mass Spec (LC-MS/MS PFAS, GC-MS & IC)',
      shortLabelAr: 'LC-MS/MS PFAS و GC-MS',
      shortLabelEn: 'PFAS LC-MS/MS & IC',
      functionAr: 'تحليل ملوثات PFAS الأبدية والمبيدات بتركيز ppt عبر LC-MS/MS، والمركبات الطيارة بـ GC-MS، والنترات والفلوريد والكبريتات والبرومات بالـ IC.',
      functionEn: 'Sub-ppt EPA 533/537.1 PFAS & pesticides via triple-quad LC-MS/MS, VOCs via GC-MS, and water anions via Ion Chromatography.',
    },
    clinical: {
      nameAr: 'غرفة الفصل الكروماتوغرافي السريري (قياس الأدوية العلاجية TDM والسموم)',
      nameEn: 'Clinical Toxicology & Therapeutic Drug Monitoring (TDM) Chromatography',
      shortLabelAr: 'الكروماتوغرافيا السريرية',
      shortLabelEn: 'TDM Chromatography',
      functionAr: 'قياس مستويات الأدوية العلاجية في الدم، الهيموغلوبين السكري HbA1c، وفحص السموم الكحولية بالـ HPLC والـ GC.',
      functionEn: 'Therapeutic drug monitoring (TDM), HbA1c separation, and blood alcohol/volatile screening via LC/GC.',
    },
  },
  room_spectroscopy_suite: {
    petrochemical: {
      nameAr: 'غرفة المطيافية والـ ED-XRF ومحلل الأوكتان والسيتان الطيفي (NIR / XRF / ICP)',
      nameEn: 'Petrochemical ED-XRF (Sulfur D4294), NIR Octane/Cetane & ICP Wear Metals Suite',
      shortLabelAr: 'XRF والأوكتان والمطيافية',
      shortLabelEn: 'XRF, Octane & ICP',
      functionAr: 'تقدير الكبريت الكلي في الوقود عبر ED-XRF (ASTM D4294)، رقم الأوكتان RON/MON والسيتان CN عبر NIR (ASTM D2699/D613)، ومعادن التآكل بالـ ICP وبصمة البوليمرات بـ FT-IR.',
      functionEn: 'Fuel sulfur via ED-XRF (ASTM D4294), NIR RON/MON Octane & Cetane Number (D2699/D2700/D613), ICP wear metals, and FT-IR/Raman fingerprinting.',
    },
    food: {
      nameAr: 'غرفة مطيافية الأغذية (محلل FT-NIR السريع، المعادن الثقيلة ICP/AAS والغش FTIR)',
      nameEn: 'Food Rapid FT-NIR Composition (ISO 12099), Heavy Metals (ICP/AAS) & FTIR Authenticity',
      shortLabelAr: 'FT-NIR ومعادن الغذاء',
      shortLabelEn: 'Food FT-NIR & Metals',
      functionAr: 'تحليل الحبوب واللحوم والألبان غير الإتلافي بـ FT-NIR (بروتين/رطوبة/دهن خلال 30 ث)، وكشف المعادن الثقيلة (ICP/AAS) وغش الزيوت والعسل بـ FT-IR.',
      functionEn: '30-second FT-NIR grain/meat/dairy composition (ISO 12099), trace toxic metals by ICP-MS/AAS/CVAFS, and oil/honey adulteration screening by FT-IR/Raman.',
    },
    environmental: {
      nameAr: 'غرفة مطيافية المعادن الثقيلة والزئبق الأثري (ICP-MS / CVAFS Hg / AAS / XRF)',
      nameEn: 'Environmental Heavy Metals & Trace Mercury Suite (ICP-MS / CVAFS Hg / XRF)',
      shortLabelAr: 'المعادن والزئبق CVAFS',
      shortLabelEn: 'ICP-MS & Hg CVAFS',
      functionAr: 'كشف المعادن الثقيلة السامة بالبلازما ICP-MS والامتصاص الذري AAS، والزئبق الأثري حتى 0.05 ng/L بالبخار البارد والفلورة الذرية CVAFS، ومسح التربة بـ XRF.',
      functionEn: 'Sub-ppb heavy metals by ICP-MS/AAS, sub-ppt total/methyl mercury via EPA 1631 CVAFS, and rapid soil screening by ED-XRF.',
    },
    clinical: {
      nameAr: 'غرفة مطيافية العناصر النزرة السريرية (ICP / AAS / UV-Vis)',
      nameEn: 'Clinical Trace Elements & Bio-Spectroscopy Suite',
      shortLabelAr: 'مطيافية العناصر النزرة',
      shortLabelEn: 'Clinical Trace Metals',
      functionAr: 'قياس مستويات النحاس، الزنك، السيلينيوم والرصاص في الدم والبول بدقة ICP-MS و AAS.',
      functionEn: 'Blood & urine trace essential elements and toxic heavy-metal clinical assays.',
    },
  },
  room_elemental_ashing: {
    petrochemical: {
      nameAr: 'غرفة التقطير الجوي (ASTM D86)، مسعّر الاحتراق (BTU) ونقطة الوميض (ASTM D93)',
      nameEn: 'ASTM D86 Atmospheric Distillation, Fuel Calorimetry (BTU) & Flash Point (D93) Suite',
      shortLabelAr: 'التقطير D86 والوميض والمسعّر',
      shortLabelEn: 'D86 Dist, BTU & Flash Pt',
      functionAr: 'رسم منحنى التقطير الجوي للبنزين والديزل (ASTM D86)، قياس القيمة الحرارية بمسعّر القنبلة (ASTM D240)، ونقطة الوميض بالكأس المغلق (ASTM D93)، والرماد النفطي.',
      functionEn: 'Automated ASTM D86 atmospheric boiling curve, oxygen bomb calorimetry (ASTM D240), Pensky-Martens closed-cup flash point (ASTM D93), and ash.',
    },
    food: {
      nameAr: 'غرفة التحليل التقريبي للأغذية: البروتين (Kjeldahl/Dumas)، الألياف (AOAC 978.10)، الرماد والسعرات',
      nameEn: 'Food Proximate Suite: Protein (Kjeldahl/Dumas), Crude Fiber (AOAC), Ash & Calories',
      shortLabelAr: 'البروتين والألياف والرماد',
      shortLabelEn: 'Protein, Fiber & Ash',
      functionAr: 'الركن الشامل لملصق القيمة الغذائية: البروتين الكلي (كلدال ودوماس)، الألياف الخام و NDF/ADF (AOAC 978.10)، الرماد الكلي (550 °C) والسعرات بالمسعّر.',
      functionEn: 'Complete nutritional proximate suite: crude protein (Kjeldahl/Dumas), crude/detergent fiber (AOAC 978.10), 550 °C total ash, and bomb calorimetry.',
    },
    environmental: {
      nameAr: 'غرفة الهضم الحمضي بالميكروويف للرواسب والتربة وتقدير الكتلة الحيوية',
      nameEn: 'Environmental Microwave Soil Digestion, Sludge Ash & Calorimetry Suite',
      shortLabelAr: 'الهضم والنيتروجين والرماد',
      shortLabelEn: 'Digestion & Sludge Ash',
      functionAr: 'الهضم الحمضي المغلق بالميكروويف لعينات التربة والحمأة (EPA 3051A)، وتقدير النيتروجين الكلي TKN والمواد المتطايرة في الفرن.',
      functionEn: 'Closed-vessel microwave digestion of soil/sludge (EPA 3051A), TKN Kjeldahl, and volatile solids muffle ashing.',
    },
    clinical: {
      nameAr: 'وحدة الرماد والهضم العنصري (نطاق صناعي وبحثي)',
      nameEn: 'Elemental Ashing & Digestion Bay (Industrial/Research Scope)',
      shortLabelAr: 'التحليل العنصري (بحثي)',
      shortLabelEn: 'Elemental (Research)',
      functionAr: 'غرفة مخصصة لتحليل الوقود والأغذية والهضم الحمضي الصناعي.',
      functionEn: 'Industrial calorimetry, Kjeldahl, and high-temperature ashing suite.',
      isOutOfScope: true,
    },
  },
  room_stability_testing: {
    petrochemical: {
      nameAr: 'غرفة اختبارات الثبات الدوائي (نطاق صيدلاني/غذائي — غير مفعّل للنفط)',
      nameEn: 'ICH Pharmaceutical Stability Chambers (Pharma/Food Scope — Inactive)',
      shortLabelAr: 'ثبات دوائي (غير مفعّل)',
      shortLabelEn: 'Stability (N/A)',
      functionAr: 'حاضنات الثبات الدوائي ICH Q1A/Q1B؛ غير مطبّقة في فحوصات البتروكيماويات الأساسية.',
      functionEn: 'ICH Q1A/Q1B climatic and photostability cabinets for pharmaceuticals and packaged goods.',
      isOutOfScope: true,
    },
    food: {
      nameAr: 'غرفة ثبات الأغذية، التزنخ التأكسدي للزيوت (Rancimat ISO 6886) والصلاحية المتسارعة',
      nameEn: 'Food Shelf-Life & Oil Oxidative Stability (Rancimat AOCS Cd 12b-92 / ISO 6886) Room',
      shortLabelAr: 'ثبات الأغذية و Rancimat',
      shortLabelEn: 'Rancimat & Shelf-Life',
      functionAr: 'تقدير زمن الحث التأكسدي (OSI) للزيوت والدهون والمكسرات عبر Rancimat ومحاكاة التخزين الحراري والرطوبي المتسارعة للتنبؤ بتاريخ الصلاحية.',
      functionEn: 'Oil/fat oxidative stability (Rancimat AOCS Cd 12b-92 / ISO 6886) paired with T/RH% accelerated shelf-life chambers and freeze-thaw testing.',
    },
    environmental: {
      nameAr: 'غرفة الحاضنات البيئية المبردة (BOD₅ 20°C Respirometer) والمحاكاة المناخية',
      nameEn: 'Environmental 20 °C BOD₅ Respirometry & Climatic Simulation Room',
      shortLabelAr: 'حاضنات BOD₅ والبيئة',
      shortLabelEn: 'BOD₅ 20°C & Climate',
      functionAr: 'مراقبة التحلل الحيوي للطلب البيوكيميائي للأكسجين BOD₅ خلال 5 أيام عند 20.0 °C بمنظومة القياس المانومتري المغلقة مع المحاكاة المناخية.',
      functionEn: 'Dark 20.0 ± 0.5 °C 5-day manometric BOD₅ respirometry for wastewater biodegradability alongside controlled environmental cycling.',
    },
    clinical: {
      nameAr: 'غرفة دورات التجميد والذوبان لحفظ الكواشف والمحاليل الحيوية',
      nameEn: 'Clinical Reagent Freeze-Thaw Stress & Thermal Cycling Room',
      shortLabelAr: 'التجميد والذوبان للكواشف',
      shortLabelEn: 'Reagent Freeze-Thaw',
      functionAr: 'اختبار ثبات الكواشف المخبرية والأمصال عبر دورات التجميد والذوبان الحرارية.',
      functionEn: 'Thermal cycling (-20 °C to +40 °C) to verify stability of diagnostic reagents and calibrators.',
    },
  },
  room_chemical_storage: {
    petrochemical: {
      nameAr: 'غرفة تخزين المذيبات الهيدروكربونية وغسيل الزجاجيات النفطية',
      nameEn: 'Flammable Solvent Store & Hydrocarbon Glassware Washing Bay',
      shortLabelAr: 'تخزين المذيبات والغسيل',
      shortLabelEn: 'Solvents & Wash',
      functionAr: 'خزائن مقاومة للحريق للمذيبات البترولية وغسيل الزجاجيات من بقايا الزيوت والشمع.',
      functionEn: 'Fire-rated solvent storage paired with high-temperature solvent-residue glassware washers.',
    },
    food: {
      nameAr: 'غرفة تخزين الكواشف النظيفة وغسيل الزجاجيات الغذائية',
      nameEn: 'Food Lab Reagent Storage & Detergent-Free Glassware Wash',
      shortLabelAr: 'الكواشف والغسيل الغذائي',
      shortLabelEn: 'Food Store & Wash',
      functionAr: 'فصل وتخزين الكواشف الغذائية وغسيل الدورق والأكواب المخبرية دون بقايا منظفات.',
      functionEn: 'Segregated food reagent cabinets and automated detergent-free laboratory glassware washing.',
    },
    environmental: {
      nameAr: 'غرفة الغسيل الحمضي الخالي من المعادن وتخزين الأحماض البيئية',
      nameEn: 'Trace-Metal Acid-Leaching Wash & Environmental Reagent Store',
      shortLabelAr: 'الغسيل الحمضي النقي',
      shortLabelEn: 'Acid-Clean & Wash',
      functionAr: 'غسيل زجاجيات وآنيات فحص المعادن الثقيلة بالأحماض فائقة النقاء لمنع أي تلوث أثري.',
      functionEn: 'Ultra-clean acid washing of trace-metal sample bottles paired with segregated acid/alkali cabinets.',
    },
  },

  // =========================================================================
  // MICROBIOLOGY LABORATORY (MB-ROOM-01 to 12)
  // =========================================================================
  room_mb_water_testing: {
    food: {
      nameAr: 'غرفة التحليل الميكروبي لمياه التصنيع الغذائي والغسيل (CIP)',
      nameEn: 'Food Process Water & CIP Microbiology Testing Suite',
      shortLabelAr: 'مياه التصنيع الغذائي',
      shortLabelEn: 'Process Water Micro',
      functionAr: 'العد البكتيري والترشيح الغشائي لمياه خطوط الإنتاج الغذائي ومياه الغسيل وفق ISO 9308.',
      functionEn: 'Membrane filtration coliform/total count monitoring for food production & CIP rinse water.',
    },
    environmental: {
      nameAr: 'غرفة الفحص الميكروبي لمياه الشرب والصرف الصحي (Coliform / E. coli)',
      nameEn: 'Drinking Water & Wastewater Coliform / E. coli Membrane Filtration Suite',
      shortLabelAr: 'مياه الشرب والقولونيات',
      shortLabelEn: 'Water Coliforms',
      functionAr: 'عزل وعدّ بكتيريا القولون البرازية و E. coli والمكورات المعوية في مياه الشرب والآبار بالترشيح الغشائي.',
      functionEn: 'EPA/ISO 9308 membrane filtration enumeration of total coliforms, E. coli, and enterococci in water.',
    },
    clinical: {
      nameAr: 'غرفة فحص جودة مياه غسيل الكلى والذيفانات البكتيرية (LAL)',
      nameEn: 'Dialysis Water Bioburden & Clinical Endotoxin (LAL) Suite',
      shortLabelAr: 'مياه الكلى و LAL',
      shortLabelEn: 'Dialysis Water & LAL',
      functionAr: 'فحص خلو مياه وحدات غسيل الكلى والمحاليل الطبية من البكتيريا والذيفانات الداخلية LAL.',
      functionEn: 'AAMI dialysis water membrane bioburden and kinetic LAL endotoxin testing.',
    },
    petrochemical: {
      nameAr: 'وحدة فحص البكتيريا الملوثة للمياه الصناعية والوقود (MIC / SRB)',
      nameEn: 'Industrial Cooling Water & Fuel Bio-Corrosion (SRB) Screening',
      shortLabelAr: 'فحص التآكل البيولوجي SRB',
      shortLabelEn: 'Water Bio-Corrosion',
      functionAr: 'مراقبة التلوث الميكروبي في مياه التبريد وخزانات الوقود الحيوي (البكتيريا المختزلة للكبريتات SRB).',
      functionEn: 'Supplemental screening of sulfate-reducing bacteria (SRB) and biofilm in industrial cooling water.',
    },
  },
  room_mb_mlt_testing: {
    food: {
      nameAr: 'غرفة فحص الممرضات الغذائية وتجانس العينات (Salmonella / Listeria / Stomacher)',
      nameEn: 'Food Pathogen Isolation & Stomacher Homogenization Suite (ISO 7218)',
      shortLabelAr: 'الممرضات الغذائية',
      shortLabelEn: 'Food Pathogens',
      functionAr: 'تجانس الأغذية بـ Stomacher وفحص السالمونيلا والليستيريا والإيكولاي والمكورات العنقودية وفق ISO 7218.',
      functionEn: 'Sterile bag homogenization and enrichment screening for Salmonella, Listeria, E. coli, and S. aureus.',
    },
    environmental: {
      nameAr: 'غرفة ميكروبيولوجيا التربة والحمأة وتجانس العينات البيئية',
      nameEn: 'Soil, Compost & Environmental Matrix Microbiology Suite',
      shortLabelAr: 'ميكروبيولوجيا التربة',
      shortLabelEn: 'Soil & Sludge Micro',
      functionAr: 'استخلاص وتجانس عينات التربة والحمأة البيئية وتقدير الأحمال الجرثومية والمؤشرات الحيوية.',
      functionEn: 'Homogenization and microbial bioburden enumeration of soil, sludge, and biosolid environmental matrices.',
    },
    clinical: {
      nameAr: 'غرفة زرع العينات السريرية وفحص الممرضات والبكتيريا',
      nameEn: 'Clinical Specimen Inoculation & Pathogen Culture Room',
      shortLabelAr: 'الزرع السريري',
      shortLabelEn: 'Clinical Culture',
      functionAr: 'تجهيز وزرع المسحات السريرية وعينات الأنسجة تحت كابينة التدفق المعقمة.',
      functionEn: 'Aseptic preparation, homogenization, and primary plating of clinical microbiological specimens.',
    },
    petrochemical: {
      nameAr: 'وحدة الحدود الميكروبية (نطاق دوائي/غذائي — غير مفعّل للنفط)',
      nameEn: 'Microbial Limits Testing (Pharma/Food Scope — Inactive)',
      shortLabelAr: 'حدود ميكروبية (غير مفعّل)',
      shortLabelEn: 'MLT (Pharma N/A)',
      functionAr: 'مخصصة لفحص المنتجات الصيدلانية والغذائية غير العقيمة؛ خارج النطاق الأساسي للبتروكيماويات.',
      functionEn: 'USP <61>/<62> bioburden & pathogen screening — outside standard petrochemical testing.',
      isOutOfScope: true,
    },
  },
  room_mb_black_zone: {
    petrochemical: {
      nameAr: 'منطقة تحضير العقامة الدوائية (نطاق صيدلاني — غير مفعّل)',
      nameEn: 'Sterility Airlock Black Zone (Pharma Scope — Inactive)',
      shortLabelAr: 'تبديل العقامة (دوائي)',
      shortLabelEn: 'Aseptic Prep (N/A)',
      functionAr: 'غرفة ارتداء بدلات العقامة الصيدلانية (غير مطلوبة في مخابر البتروكيماويات).',
      functionEn: 'Pharmaceutical cleanroom gowning suite — not required for petrochemical labs.',
      isOutOfScope: true,
    },
  },
  room_mb_grey_zone: {
    petrochemical: {
      nameAr: 'غرفة النقل المعقمة Grey Zone (نطاق صيدلاني — غير مفعّل)',
      nameEn: 'ISO Class 6 Sterility Buffer Grey Zone (Pharma Scope — Inactive)',
      shortLabelAr: 'نقل عقامة (دوائي)',
      shortLabelEn: 'Grey Airlock (N/A)',
      functionAr: 'قفل هوائي متدرج الضغط خاص بغرف فحص العقامة الدوائية.',
      functionEn: 'Pharmaceutical ISO 6 sterility buffer airlock.',
      isOutOfScope: true,
    },
  },
  room_mb_white_zone: {
    petrochemical: {
      nameAr: 'جناح فحص العقامة البيضاء (نطاق دوائي ISO 5 — غير مفعّل للنفط)',
      nameEn: 'ISO Class 5 White Sterility Suite (Pharma Scope — Inactive)',
      shortLabelAr: 'العقامة البيضاء (دوائي)',
      shortLabelEn: 'White Sterility (N/A)',
      functionAr: 'غرفة فحص العقامة الصيدلانية المغلقة USP <71>؛ خارج نطاق البتروكيماويات.',
      functionEn: 'USP <71> pharmaceutical sterility testing suite — not used in petrochemical QC.',
      isOutOfScope: true,
    },
    food: {
      nameAr: 'نطاق التدفق الهوائي فائق النظافة لفحص المعلبات والمنتجات المعقمة UHT',
      nameEn: 'UHT / Commercial Sterility Cleanroom Testing Zone (ISO 5)',
      shortLabelAr: 'فحص عقامة الأغذية UHT',
      shortLabelEn: 'Food UHT Sterility',
      functionAr: 'فحص العقامة التجارية للأغذية المعقمة حرارياً والحليب UHT تحت هواء ISO 5 فائق النظافة.',
      functionEn: 'Commercial sterility verification of UHT milk and canned foods under ISO Class 5 airflow.',
    },
    environmental: {
      nameAr: 'جناح فحص العقامة الدوائية (نطاق صيدلاني — غير مفعّل)',
      nameEn: 'ISO Class 5 Pharmaceutical Sterility Suite (Pharma Scope — Inactive)',
      shortLabelAr: 'العقامة البيضاء (دوائي)',
      shortLabelEn: 'White Sterility (N/A)',
      functionAr: 'جناح متخصص لفحص عقامة المستحضرات الحقنية الدوائية وفق USP <71>.',
      functionEn: 'Dedicated to USP <71> sterile pharmaceutical testing.',
      isOutOfScope: true,
    },
  },

  // =========================================================================
  // MEDICAL & GENETICS HOSPITAL LAB (MD-ROOM-01 to 06)
  // =========================================================================
  room_medical_triage_lis: {
    petrochemical: {
      nameAr: 'وحدة الفرز الطبي السريري (خارج نطاق البتروكيماويات)',
      nameEn: 'Hospital Clinical Triage & LIS (Clinical Scope — Inactive)',
      shortLabelAr: 'الفرز السريري (طبي)',
      shortLabelEn: 'Clinical Triage (N/A)',
      functionAr: 'قسم طبي سريري مخصص للمرضى وعينات الدم والمصل.',
      functionEn: 'Hospital clinical patient sample triage bay.',
      isOutOfScope: true,
    },
    food: {
      nameAr: 'مختبر استقبال وتحضير عينات الفحص الجزيئي والأغذية المبردة',
      nameEn: 'Food Molecular PCR Sample Intake & Cold Storage Room',
      shortLabelAr: 'استقبال عينات PCR الغذاء',
      shortLabelEn: 'Food PCR Intake',
      functionAr: 'استقبال وتبريد عينات الأغذية المعدة لفحص الـ PCR والكشف الجزيئي عن الممرضات.',
      functionEn: 'Refrigerated intake and centrifugation of food samples bound for molecular PCR pathogen testing.',
    },
    environmental: {
      nameAr: 'استقبال وتبريد عينات المياه والـ eDNA البيئي للفحص الجزيئي',
      nameEn: 'Environmental eDNA & Viral Water Sample Receiving Room',
      shortLabelAr: 'استقبال عينات eDNA',
      shortLabelEn: 'eDNA Intake',
      functionAr: 'استقبال وحفظ عينات المياه المبردة والطرد المركزي لتركيز الحمض النووي البيئي eDNA.',
      functionEn: 'Cold storage (2–8 °C) and concentration centrifugation for waterborne eDNA/qPCR samples.',
    },
  },
  room_operating_theater: {
    petrochemical: {
      nameAr: 'غرفة العمليات الجراحية (نطاق مستشفيات — غير مفعّل)',
      nameEn: 'Hospital Operating Theater (Clinical Only)',
      shortLabelAr: 'العمليات (مستشفى)',
      shortLabelEn: 'OR (Clinical)',
      functionAr: 'غرفة عمليات سريرية للمستشفيات.',
      functionEn: 'Hospital clinical surgical operating room.',
      isOutOfScope: true,
    },
    food: {
      nameAr: 'غرفة العمليات الجراحية (نطاق مستشفيات)',
      nameEn: 'Hospital Operating Theater (Clinical Only)',
      shortLabelAr: 'العمليات (مستشفى)',
      shortLabelEn: 'OR (Clinical)',
      functionAr: 'غرفة عمليات سريرية للمستشفيات.',
      functionEn: 'Hospital clinical surgical operating room.',
      isOutOfScope: true,
    },
    environmental: {
      nameAr: 'غرفة العمليات الجراحية (نطاق مستشفيات)',
      nameEn: 'Hospital Operating Theater (Clinical Only)',
      shortLabelAr: 'العمليات (مستشفى)',
      shortLabelEn: 'OR (Clinical)',
      functionAr: 'غرفة عمليات سريرية للمستشفيات.',
      functionEn: 'Hospital clinical surgical operating room.',
      isOutOfScope: true,
    },
    pharma: {
      nameAr: 'غرفة العمليات الجراحية السريرية (نطاق مستشفيات)',
      nameEn: 'Hospital Operating Theater (Clinical Only)',
      shortLabelAr: 'العمليات (مستشفى)',
      shortLabelEn: 'OR (Clinical)',
      functionAr: 'غرفة عمليات سريرية للمستشفيات.',
      functionEn: 'Hospital clinical surgical operating room.',
      isOutOfScope: true,
    },
  },
  room_hematology_coag: {
    petrochemical: {
      nameAr: 'مختبر أمراض الدم والتخثر (نطاق طبي)',
      nameEn: 'Hematology & Coagulation (Clinical Only)',
      shortLabelAr: 'أمراض الدم (طبي)',
      shortLabelEn: 'Hematology (Clinical)',
      functionAr: 'فحوصات الدم السريرية.',
      functionEn: 'Clinical blood count & coagulation suite.',
      isOutOfScope: true,
    },
    food: {
      nameAr: 'مختبر أمراض الدم والتخثر (نطاق طبي)',
      nameEn: 'Hematology & Coagulation (Clinical Only)',
      shortLabelAr: 'أمراض الدم (طبي)',
      shortLabelEn: 'Hematology (Clinical)',
      functionAr: 'فحوصات الدم السريرية.',
      functionEn: 'Clinical blood count & coagulation suite.',
      isOutOfScope: true,
    },
    environmental: {
      nameAr: 'مختبر أمراض الدم والتخثر (نطاق طبي)',
      nameEn: 'Hematology & Coagulation (Clinical Only)',
      shortLabelAr: 'أمراض الدم (طبي)',
      shortLabelEn: 'Hematology (Clinical)',
      functionAr: 'فحوصات الدم السريرية.',
      functionEn: 'Clinical blood count & coagulation suite.',
      isOutOfScope: true,
    },
    pharma: {
      nameAr: 'مختبر أمراض الدم والتخثر (نطاق طبي/سريري)',
      nameEn: 'Hematology & Coagulation (Clinical/Preclinical)',
      shortLabelAr: 'أمراض الدم (طبي)',
      shortLabelEn: 'Hematology (Clinical)',
      functionAr: 'فحوصات الدم السريرية والتجارب الدوائية قبل السريرية.',
      functionEn: 'Clinical hematology and preclinical pharmacology diagnostics.',
      isOutOfScope: true,
    },
  },
  room_chemistry_immuno: {
    pharma: {
      nameAr: 'مختبر المقايسات المناعية CLIA / ELISA للأجسام المضادة واللقاحات',
      nameEn: 'Biopharma CLIA / ELISA Immunoassay & Potency Suite',
      shortLabelAr: 'مناعة CLIA الدوائية',
      shortLabelEn: 'Pharma CLIA / ELISA',
      functionAr: 'معايرة اللقاحات والهرمونات الببتيدية والأجسام المضادة العلاجية عبر المقايسة المناعية ELISA و CLIA.',
      functionEn: 'Biopharmaceutical monoclonal antibody, peptide hormone, and vaccine potency immunoassays via CLIA/ELISA.',
    },
    petrochemical: {
      nameAr: 'مختبر الهرمونات والكيمياء السريرية (نطاق طبي)',
      nameEn: 'Clinical Chemistry & Hormones (Clinical Only)',
      shortLabelAr: 'الكيمياء السريرية (طبي)',
      shortLabelEn: 'Clinical Chem (N/A)',
      functionAr: 'قسم طبي سريري للهرمونات وإنزيمات الدم.',
      functionEn: 'Hospital clinical chemistry & endocrinology suite.',
      isOutOfScope: true,
    },
    food: {
      nameAr: 'مختبر الهرمونات والكيمياء السريرية (نطاق طبي)',
      nameEn: 'Clinical Chemistry & Hormones (Clinical Only)',
      shortLabelAr: 'الكيمياء السريرية (طبي)',
      shortLabelEn: 'Clinical Chem (N/A)',
      functionAr: 'قسم طبي سريري للهرمونات وإنزيمات الدم.',
      functionEn: 'Hospital clinical chemistry & endocrinology suite.',
      isOutOfScope: true,
    },
    environmental: {
      nameAr: 'مختبر الهرمونات والكيمياء السريرية (نطاق طبي)',
      nameEn: 'Clinical Chemistry & Hormones (Clinical Only)',
      shortLabelAr: 'الكيمياء السريرية (طبي)',
      shortLabelEn: 'Clinical Chem (N/A)',
      functionAr: 'قسم طبي سريري للهرمونات وإنزيمات الدم.',
      functionEn: 'Hospital clinical chemistry & endocrinology suite.',
      isOutOfScope: true,
    },
  },
  room_blood_gas_poc: {
    petrochemical: {
      nameAr: 'العناية المشددة وغازات الدم (نطاق مستشفيات)',
      nameEn: 'ICU & Blood Gas POC (Clinical Only)',
      shortLabelAr: 'العناية المشددة (طبي)',
      shortLabelEn: 'ICU / ABG (Clinical)',
      functionAr: 'وحدة طبية طارئة لغازات الدم الشرياني للمرضى.',
      functionEn: 'Hospital ICU point-of-care blood gas unit.',
      isOutOfScope: true,
    },
    food: {
      nameAr: 'العناية المشددة وغازات الدم (نطاق مستشفيات)',
      nameEn: 'ICU & Blood Gas POC (Clinical Only)',
      shortLabelAr: 'العناية المشددة (طبي)',
      shortLabelEn: 'ICU / ABG (Clinical)',
      functionAr: 'وحدة طبية طارئة لغازات الدم الشرياني للمرضى.',
      functionEn: 'Hospital ICU point-of-care blood gas unit.',
      isOutOfScope: true,
    },
    environmental: {
      nameAr: 'العناية المشددة وغازات الدم (نطاق مستشفيات)',
      nameEn: 'ICU & Blood Gas POC (Clinical Only)',
      shortLabelAr: 'العناية المشددة (طبي)',
      shortLabelEn: 'ICU / ABG (Clinical)',
      functionAr: 'وحدة طبية طارئة لغازات الدم الشرياني للمرضى.',
      functionEn: 'Hospital ICU point-of-care blood gas unit.',
      isOutOfScope: true,
    },
    pharma: {
      nameAr: 'العناية المشددة وغازات الدم (نطاق مستشفيات)',
      nameEn: 'ICU & Blood Gas POC (Clinical Only)',
      shortLabelAr: 'العناية المشددة (طبي)',
      shortLabelEn: 'ICU / ABG (Clinical)',
      functionAr: 'وحدة طبية طارئة لغازات الدم الشرياني للمرضى.',
      functionEn: 'Hospital ICU point-of-care blood gas unit.',
      isOutOfScope: true,
    },
  },
  room_molecular_pcr: {
    pharma: {
      nameAr: 'مختبر البيولوجيا الجزيئية الدوائية وفحص الميكوبلازما والتلوث الفيروسي (qPCR)',
      nameEn: 'Biopharma Mycoplasma, Residual Host-Cell DNA & Viral qPCR Suite',
      shortLabelAr: 'فحص الميكوبلازما والـ DNA',
      shortLabelEn: 'Pharma Mycoplasma PCR',
      functionAr: 'استخلاص بقايا الحمض النووي للخلايا المضيفة وفحص خلو اللقاحات والمستحضرات الحيوية من الميكوبلازما والفيروسات بالـ qPCR.',
      functionEn: 'USP <63>/<509> mycoplasma qPCR, residual host-cell DNA quantification, and viral vector characterization.',
    },
    food: {
      nameAr: 'مختبر الوراثة الغذائية والكشف الجزيئي عن الممرضات والأغذية المعدّلة (GMO / qPCR)',
      nameEn: 'Food GMO Authenticity, Halal Species & Pathogen qPCR Suite',
      shortLabelAr: 'فحص GMO وممرضات PCR',
      shortLabelEn: 'Food GMO & Pathogen PCR',
      functionAr: 'استخلاص الـ DNA الغذائي والكشف الجزيئي السريع عن السالمونيلا والليستيريا وتحديد الأنواع النباتية والحيوانية والـ GMO.',
      functionEn: 'Rapid real-time qPCR screening for foodborne pathogens, Halal meat speciation, and GMO verification.',
    },
    environmental: {
      nameAr: 'مختبر البيولوجيا الجزيئية البيئية وكشف الحمض النووي المائي (eDNA / qPCR)',
      nameEn: 'Environmental eDNA, Wastewater Virology & Waterborne Pathogen qPCR Suite',
      shortLabelAr: 'البيولوجيا المائية eDNA',
      shortLabelEn: 'Water eDNA & qPCR',
      functionAr: 'كشف الفيروسات المائية ومقاومة المضادات الحيوية وتنوع الكائنات المائية عبر استخلاص eDNA وتفاعل qPCR.',
      functionEn: 'Wastewater viral surveillance, antibiotic resistance gene tracking, and aquatic eDNA monitoring via qPCR.',
    },
    petrochemical: {
      nameAr: 'مخابر الوراثة والبيولوجيا الجزيئية (خارج نطاق البتروكيماويات)',
      nameEn: 'Genetics & Molecular Biology Labs (Out of Petrochemical Scope)',
      shortLabelAr: 'الوراثة (خارج النطاق)',
      shortLabelEn: 'Genetics (N/A)',
      functionAr: 'مخبر متخصص بالتحاليل الوراثية والطبية والحيوية؛ لا يُستخدم في الفحوصات النفطية القياسية.',
      functionEn: 'Clinical & molecular nucleic-acid diagnostics suite — inactive in standard petroleum testing.',
      isOutOfScope: true,
    },
  },
};

export function getAdaptedRoomInfo(
  room: LaboratoryRoom,
  industry: IndustryFilterId,
  isArabic: boolean
): AdaptedRoomInfo {
  const defaultShort = DEFAULT_SHORT_LABELS[room.id];
  const fallbackShortAr =
    defaultShort?.ar ||
    room.shortTagAr ||
    room.nameAr.replace(/\([^)]*\)/g, '').split('—')[0].replace(/^غرفة\s+/, '').trim();
  const fallbackShortEn =
    defaultShort?.en ||
    room.nameEn.replace(/\([^)]*\)/g, '').split('—')[0].trim();

  if (industry === 'all') {
    return {
      nameAr: room.nameAr,
      nameEn: room.nameEn,
      shortLabelAr: fallbackShortAr,
      shortLabelEn: fallbackShortEn,
      functionAr: room.functionAr,
      functionEn: room.functionEn,
      isAdapted: false,
      isOutOfScope: false,
    };
  }

  const override = ROOM_INDUSTRY_OVERRIDES[room.id]?.[industry];
  if (!override) {
    return {
      nameAr: room.nameAr,
      nameEn: room.nameEn,
      shortLabelAr: fallbackShortAr,
      shortLabelEn: fallbackShortEn,
      functionAr: room.functionAr,
      functionEn: room.functionEn,
      isAdapted: false,
      isOutOfScope: false,
    };
  }

  return {
    nameAr: override.nameAr,
    nameEn: override.nameEn,
    shortLabelAr: override.shortLabelAr,
    shortLabelEn: override.shortLabelEn,
    functionAr: override.functionAr,
    functionEn: override.functionEn,
    isAdapted: true,
    isOutOfScope: Boolean(override.isOutOfScope),
  };
}

export function getAdaptedRoomShortLabel(
  room: LaboratoryRoom,
  industry: IndustryFilterId,
  isArabic: boolean
): string {
  const info = getAdaptedRoomInfo(room, industry, isArabic);
  const raw = isArabic ? info.shortLabelAr : info.shortLabelEn;
  return raw.length > 26 ? `${raw.slice(0, 24)}…` : raw;
}
