import { Instrument } from '../types/models';

/**
 * ============================================================================
 * COMPLEMENTARY CHEMICAL LAB INSTRUMENTS (CLOSING CHEMICAL LAB SUITE)
 * 1. Monitored 2–8 °C Pharmaceutical Quarantine Refrigerator (generic_pharma_refrigerator) [CH-ROOM-01]
 * 2. Calibrated Non-Contact Infrared Cold-Chain Thermometer (generic_ir_thermometer) [CH-ROOM-01]
 * 3. Borosilicate Glass Vacuum Desiccator (generic_vacuum_desiccator) [CH-ROOM-02]
 * 4. Bipolar High-Frequency Anti-Static Ionizer (generic_antistatic_ionizer) [CH-ROOM-03]
 * 5. NIST-Calibrated Digital Thermo-Hygrometer & Barometer (generic_thermo_hygrometer) [CH-ROOM-03]
 * 6. PEM H₂ / PSA N₂ / Catalytic Zero-Air Gas Generator Stack (generic_gas_generator) [CH-ROOM-06]
 * ============================================================================
 */

// -----------------------------------------------------------------------------
// 1. MONITORED 2–8 °C PHARMACEUTICAL QUARANTINE REFRIGERATOR (CH-RCV-01)
// -----------------------------------------------------------------------------
export const GENERIC_PHARMA_REFRIGERATOR_DATA: Instrument = {
  id: 'generic_pharma_refrigerator',
  nameEn: 'Monitored 2–8 °C Pharmaceutical Quarantine Refrigerator',
  nameAr: 'ثلاجة حفظ العينات الصيدلانية المراقبة (2–8 °C Pharmaceutical Refrigerator)',
  techniqueEn: 'Forced-Air Closed-Loop Refrigeration (2.0–8.0 °C ± 1.0 °C) with Glycol-Ballasted PT100 Telemetry',
  techniqueAr: 'التبريد القسري المغلق (2.0–8.0 °C) مع مراقبة بمجسات PT100 مغمورة في الجلايكول',
  taglineEn: 'Forced-Air 2–8 °C • Triple-Glazed Anti-Condensation • 21 CFR Part 11 • USP <1079> / EU GDP',
  taglineAr: 'نطاق 2–8 °C • زجاج ثلاثي مانع للتكثف • توثيق 21 CFR Part 11 • امتثال USP <1079> و EU GDP',
  descriptionEn:
    'Purpose-built pharmaceutical cold-storage refrigerator engineered strictly for quarantine samples, biologics, retained vials, and thermally labile reference standards between 2.0 °C and 8.0 °C. Unlike domestic refrigerators that exhibit 6–10 °C spatial stratification and defrost spikes, this unit utilizes an inverter-driven hydrocarbon compressor, full-height forced-air plenum ducts, and a heated triple-pane low-emissivity glass door to guarantee ±1.0 °C cabinet uniformity. Dual NIST-calibrated PT100 sensors—one fast-response air probe and one thermal-ballast 50% glycerol bottle simulating actual liquid sample inertia—feed a 21 CFR Part 11 microprocessor controller with 72-hour battery backup and dry-contact SCADA alarms.',
  descriptionAr:
    'ثلاجة صيدلانية مخبرية مصممة خصيصاً لحفظ العينات الواردة تحت الحجر الصحي والمستحضرات البيولوجية والمواد القياسية الحساسة للحرارة ضمن النطاق الدقيق 2.0–8.0 °C. بخلاف الثلاجات المنزلية التي تعاني من تفاوت حراري حاد وتجمد موضعي عند الملفات، تعتمد هذه الثلاجة على ضاغط عاكس متغير السرعة وموزع هواء قسري متجانس وباب زجاجي ثلاثي الطبقات مسخن لمنع التكثف، مما يضمن تجانساً حرارياً أفضل من ±1.0 °C. كما تضم مسباري PT100 معايرين (مسبار هوائي سريع الاستجابة ومسبار داخل قارورة جلايكول تحاكي السعة الحرارية للعينة السائلة) مع بطارية احتياطية 72 ساعة وسجل 21 CFR Part 11 وفق USP <1079>.',
  workflowStepsEn: [
    '9-Point Temperature Mapping & Pre-Cooling: Verify thermal uniformity across all shelf zones under empty and loaded states per USP <1079> before releasing quarantine shelves.',
    'Glycol Ballast & Min/Max Audit: Check the digital glycol-probe display and reset daily Min/Max logs at shift start before opening the glass door.',
    'Rapid LIMS Barcode Staging: Group incoming cold-chain sample vials into perforated trays, minimizing door-open duration (< 20 seconds) to preserve 2–8 °C recovery.',
    'Airflow Spacing Verification: Keep vials ≥ 3 cm away from rear evaporator baffles and avoid blocking perforated shelf slots so cold air circulates evenly.',
    'Deviation & Door-Ajar Response: Confirm audio-visual alarms trigger immediately at < 2.5 °C or > 7.5 °C and document Mean Kinetic Temperature (MKT) excursions.',
  ],
  workflowStepsAr: [
    'التخطيط الحراري ذو 9 نقاط والتبريد المسبق: التحقق من تجانس الحرارة على كافة الأرفف قبل اعتماد الثلاجة لاستقبال عينات التحفظ (Quarantine) وفق USP <1079>.',
    'فحص قراءة الجلايكول وسجل الأدنى/الأعلى اليومي: مراجعة حرارة قارورة الجلايكول المرجعية وتسجيل القيم الدنيا والعليا قبل فتح الباب.',
    'الفرز السريع للعينات المكودة: وضع العينات في صوانٍ مثقبة وتقليص زمن فتح الباب لأقل من 20 ثانية للحفاظ على استقرار التبريد.',
    'ضمان دوران الهواء حول العينات: ترك مسافة أمان 3 سم عن مجرى الهواء الخلفي وعدم تكديس العلب لمنع تشكل نقاط دافئة أو متجمدة.',
    'الاستجابة للإنذارات وحساب MKT: التحقق من إطلاق الإنذار الفوري عند تجاوز 7.5 °C أو الهبوط دون 2.5 °C وتوثيق متوسط الحرارة الحركية.',
  ],
  components: [
    {
      id: 'fridge_compressor_evaporator',
      nameEn: 'Variable-Speed Compressor & Forced-Air Finless Plenum Evaporator',
      nameAr: 'الضاغط متغير السرعة والمبخر القسري خالي التجمد',
      subtitleEn: 'Closed-loop R600a/R290 cooling deck preventing freezing hotspots',
      subtitleAr: 'منظومة تبريد قسرية تمنع نقاط التجمد الموضعية وتعيد الحرارة بسرعة بعد الفتح',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Bottom-mounted hermetically sealed inverter compressor feeding a top-plenum fin-and-tube evaporator and dual brushless axial circulation fans that maintain continuous laminar cold airflow across every shelf without frost buildup.',
      descriptionAr:
        'ضاغط عاكس محكم الإغلاق يغذي مبدلاً حرارياً علوياً ومروحتي دوران قسري عاليتي الكفاءة لدفع الهواء البارد عبر قناة خلفية مثقبة بالتساوي على جميع الأرفف دون أي تكون للثلج أو تجمد للعينات القريبة من الجدار.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Rapid Recovery & Zero Defrost Spikes',
          titleAr: 'استعادة التبريد السريعة دون ارتفاعات إزالة الصقيع',
          contentEn:
            'Automatic off-cycle adaptive defrost runs brief warm-air sweeps only when coil sensors detect rime ice, keeping sample core temperatures strictly inside 2.0–8.0 °C.',
          contentAr:
            'تعتمد دورة إزالة الصقيع الذكية على حساسات الملفات وتعمل في أجزاء من الدقيقة دون رفع حرارة جلايكول العينات عن 8.0 °C.',
        },
        {
          id: 'materials',
          titleEn: 'Copper Heat Exchanger & AISI 304/316L Interior Liner',
          titleAr: 'مبادل نحاسي وبطانة داخلية من الفولاذ 304/316L',
          contentEn:
            'Seamless antimicrobial-coated galvanized/304 stainless steel interior liner paired with zero-ODP natural R600a refrigerant coils.',
          contentAr:
            'بطانة داخلية ملساء سهلة التطهير من الفولاذ المقاوم للصدأ مع ملفات نحاسية ومبرد R600a صديق للبيئة.',
        },
      ],
      specifications: [
        { keyEn: 'Setpoint & Uniformity', keyAr: 'درجة الضبط والتجانس', valueEn: '5.0 °C default (2.0–8.0 °C ± 1.0 °C)', valueAr: '5.0 °C (نطاق 2.0–8.0 °C بتجانس ±1.0 °C)' },
        { keyEn: 'Door-Open Recovery (30 s)', keyAr: 'زمن استعادة الحرارة', valueEn: '< 3.5 minutes back to 5.0 °C', valueAr: 'أقل من 3.5 دقائق للعودة إلى 5.0 °C' },
      ],
    },
    {
      id: 'fridge_triple_glass_door',
      nameEn: 'Heated Triple-Glazed Anti-Condensation Glass Door & Magnetic Lock',
      nameAr: 'الباب الزجاجي الثلاثي المانع للتكثف والقفل المغناطيسي الآمن',
      subtitleEn: 'Argon-filled Low-E panes allow barcode inspection without opening door',
      subtitleAr: 'زجاج عازل معبأ بالآرغون يسمح بفحص العينات والباركود دون فتح الباب',
      roleType: 'core',
      visualKey: 'sample_bay',
      descriptionEn:
        'Perimeter-heated triple-pane tempered glass door with argon gas cavities and UV-filtering Low-E coating. Enables analysts to verify quarantine sample labels visually prior to opening while eliminating condensation fog in humid summer receiving bays.',
      descriptionAr:
        'باب زجاجي مقوى ثلاثي الطبقات معبأ بغاز الآرغون وطلاء منخفض الانبعاث مع سخان إطار محيطي خفيف يمنع تشكل الضباب، كما يضم قفلاً أمانياً ومفتاح باب مغناطيسي يوقف المراوح تلقائياً عند الفتح لتقليل تسرب الهواء البارد.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Tempered Low-E Glass & Silicone Magnetic Bellows Gasket',
          titleAr: 'زجاج مقوى منخفض الانبعاث وحاشية سيليكون مغناطيسية',
          contentEn:
            'Three 4 mm tempered Low-E panes separated by warm-edge spacers and sealed by replaceable antimicrobial PVC/silicone compression gasket.',
          contentAr:
            'ثلاث ألواح زجاجية مقواة بعزل غازي وإطار إغلاق سيليكوني مغناطيسي مزدوج الشفاه يمنع تسرب البرودة.',
        },
      ],
      specifications: [
        { keyEn: 'Glazing Construction', keyAr: 'بنية العزل الزجاجي', valueEn: 'Triple-pane tempered + Low-E + frame heater', valueAr: 'زجاج ثلاثي مقوى مع تسخين محيطي للإطار' },
        { keyEn: 'Access Security', keyAr: 'أمان الحجر الصحي', valueEn: 'Keyed / electronic lock + magnetic door switch', valueAr: 'قفل أمان للعينات المحجوزة مع حساس فتح الباب' },
      ],
    },
    {
      id: 'fridge_glycol_pt100_probes',
      nameEn: 'Dual NIST PT100 Sensors & Glycerol Sample-Simulation Ballast',
      nameAr: 'مسبارا PT100 المعايران وقارورة محاكاة الكتلة الحرارية بالجلايكول',
      subtitleEn: 'Decouples fleeting air drafts from true liquid sample core temperature',
      subtitleAr: 'يميز بين تغير الهواء العابر عند فتح الباب ودرجة حرارة العينة السائلة الفعلية',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Two 4-wire Class A PT100 RTD probes: one exposed to chamber return air for rapid PID modulation, and one immersed inside a sealed 100 mL HDPE bottle filled with 50% v/v USP glycerol/water to match the thermal inertia of stored liquid vials.',
      descriptionAr:
        'حساسان بلاتينيان من فئة PT100 بأربعة أسلاك؛ الأول يقيس حرارة الهواء العائد للاستجابة السريعة للضاغط، والثاني مغمور داخل قارورة تحوي مزيج غليسيرول/ماء 50% لمحاكاة السعة الحرارية الحقيقية للعينات الدوائية السائلة ومنع الإنذارات الكاذبة.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Why Compendial Monitoring Requires Glycol Ballast',
          titleAr: 'لماذا تشترط الدساتير قارورة الجلايكول؟',
          contentEn:
            'Opening a refrigerator door for 15 seconds raises air temperature momentarily to 10 °C while sealed vial contents remain safely at 4.5 °C. The glycerol probe records authentic product thermal history.',
          contentAr:
            'فتح الباب لثوانٍ يرفع حرارة الهواء لحظياً نحو 10 °C لكن حرارة العينة السائلة داخل القارورة تبقى مستقرة؛ لذلك يعكس مسبار الجلايكول الحرارة الفعلية للمنتج.',
        },
      ],
      specifications: [
        { keyEn: 'Probe Accuracy', keyAr: 'دقة المسبار البلاتيني', valueEn: '±0.15 °C (PT100 Class A, 4-wire)', valueAr: '±0.15 °C (فئة A رباعي الأسلاك)' },
        { keyEn: 'Thermal Ballast Medium', keyAr: 'وسط المحاكاة الحرارية', valueEn: '50% USP Glycerol / Water (100 mL sealed)', valueAr: 'محلول غليسيرول/ماء 50% معزول التبخر' },
      ],
    },
    {
      id: 'fridge_pid_alarm_controller',
      nameEn: '21 CFR Part 11 PID Controller, Data Logger & 72-Hour Battery Backup',
      nameAr: 'متحكم PID ومسجل البيانات 21 CFR Part 11 والبطارية الاحتياطية',
      subtitleEn: 'Continuous telemetry with dry-contact BMS/SCADA alarms & USB CSV export',
      subtitleAr: 'مراقبة متواصلة 24/7 مع إنذارات مبكرة وتخزين آمن حتى عند انقطاع الكهرباء',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Top-fascia digital microprocessor panel logging chamber and glycol temperatures every 60 seconds, with rechargeable NiMH/LiFePO4 backup powering telemetry and alarms for 72 hours during mains failure.',
      descriptionAr:
        'لوحة تحكم رقمية علوية تسجل القراءات كل دقيقة في ذاكرة غير متطايرة متوافقة مع 21 CFR Part 11، وتحتوي بطارية احتياطية تشغّل الشاشة والمسجل والإنذارات 72 ساعة عند انقطاع التيار، مع مخارج جافة للربط بـ SCADA.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Industrial Microcontroller & Non-Volatile Audit Memory',
          titleAr: 'معالج صناعي وذاكرة تدقيق غير متطايرة',
          contentEn:
            'Sealed IP65 front membrane HMI, Modbus/4-20 mA output, and solid-state flash log retaining ≥ 2 years of timestamped audit records.',
          contentAr:
            'واجهة محكمة ضد الرطوبة، مخارج SCADA/Modbus، وذاكرة صلبة تحفظ السجلات لعامين دون حذف.',
        },
      ],
      specifications: [
        { keyEn: 'Alarm Setpoints', keyAr: 'حدود الإنذار القياسية', valueEn: 'Low < 2.5 °C / High > 7.5 °C / Door > 60 s', valueAr: 'إنذار دون 2.5 °C أو فوق 7.5 °C أو فتح > 60 ثانية' },
        { keyEn: 'Power Loss Autonomy', keyAr: 'استقلالية البطارية', valueEn: '72-hour logger & alarm continuity', valueAr: 'استمرار التسجيل والإنذار 72 ساعة' },
      ],
    },
    {
      id: 'fridge_stainless_wire_shelves',
      nameEn: 'Adjustable Perforated 304L Quarantine Shelves & Spill Trays',
      nameAr: 'الأرفف المثقبة من الفولاذ 304L وأدراج عزل عينات التحفظ (Quarantine)',
      subtitleEn: 'Permits vertical laminar cooling flow while isolating leaked vials',
      subtitleAr: 'تسمح بمرور الهواء البارد عمودياً وتفصل عينات التحفظ (Quarantine) عن المفرج عنها',
      roleType: 'optional_config',
      visualKey: 'column_oven',
      descriptionEn:
        'Height-adjustable perforated AISI 304 stainless steel shelves and pull-out quarantine wire baskets preventing bottle tipping and ensuring uninterrupted top-to-bottom air exchange.',
      descriptionAr:
        'أرفف مثقبة قابلة لتعديل الارتفاع مع سلال سلكية مصنفة للتحفظ الدوائي (Quarantine) تفصل بين العينات المعلّقة والتي تم فحصها مع حواف مانعة لتسرب السوائل.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Electropolished AISI 304/316L Stainless Steel',
          titleAr: 'فولاذ مقاوم للصدأ 304/316L مصقول كهربائياً',
          contentEn:
            'Corrosion-proof 304L stainless grilles rated at 45 kg per shelf load with chemical-resistant removable drip pan at the chamber base.',
          contentAr:
            'فولاذ 304L مقاوم للمنظفات والأملاح يتحمل 45 كغ لكل رف مع حوض تجميع سفلي للتسربات.',
        },
      ],
      specifications: [
        { keyEn: 'Load Capacity', keyAr: 'قدرة تحمل الرف', valueEn: '45 kg per shelf (5 adjustable tiers)', valueAr: '45 كغ لكل رف (5 مستويات قابلة للتعديل)' },
        { keyEn: 'Free Air Area', keyAr: 'نسبة التهوية المثقبة', valueEn: '≥ 55% open airflow perforation', valueAr: '≥ 55% ثقوب تهوية متجانسة' },
      ],
    },
  ],
  structuralHotspots: [],
};

// -----------------------------------------------------------------------------
// 2. CALIBRATED NON-CONTACT INFRARED COLD-CHAIN THERMOMETER (CH-RCV-02)
// -----------------------------------------------------------------------------
export const GENERIC_IR_THERMOMETER_DATA: Instrument = {
  id: 'generic_ir_thermometer',
  nameEn: 'Calibrated Non-Contact Infrared Cold-Chain Thermometer',
  nameAr: 'مقياس الحرارة الليزري غير التلامسي لفحص سلسلة التبريد (IR Thermometer)',
  techniqueEn: 'Passive Stefan-Boltzmann Long-Wave Infrared (8–14 µm) Radiometric Thermometry',
  techniqueAr: 'القياس الإشعاعي السلبي بالأشعة تحت الحمراء (8–14 µm) وفق قانون ستيفان-بولتزمان',
  taglineEn: '8–14 µm Thermopile • 12:1 / 30:1 Optics • Adjustable Emissivity ε • USP <1079> Cold-Chain',
  taglineAr: 'نطاق 8–14 µm • عدسة 12:1 / 30:1 • ضبط الانبعاثية ε • فحص الشحنات المبردة USP <1079>',
  descriptionEn:
    'Handheld NIST-traceable non-contact infrared radiometer engineered specifically for rapid Receiving Bay cold-chain audits (USP <1079> / WHO PQS) of insulated shipping coolers, gel-pack totes, and quarantined pharmaceutical vials without breaking tamper-evident seals. Focusing emitted blackbody radiation (8–14 µm atmospheric window) through a precision Fresnel/Germanium lens onto a micro-machined bismuth-antimony thermopile detector, the processor computes surface temperature via the Stefan-Boltzmann law (E = εσT⁴) adjusted for target emissivity (ε = 0.95 for cardboard/vial labels vs ε = 0.20 for bare aluminum foil).',
  descriptionAr:
    'جهاز قياس حرارة إشعاعي محمول ومعاير وفق NIST مخصص لفحص سلسلة التبريد عند استلام الشحنات الدوائية والكيميائية في الغرفة 01 (وفق USP <1079>) دون فتح العبوات المعقمة أو لمس المواد. يلتقط الجهاز الأشعة تحت الحمراء الحرارية المنبعثة طبيعياً من سطح العلبة ضمن النافذة الطيفية (8–14 µm) عبر عدسة فرينل أو الجرمانيوم، ويسقطها على كاشف الثيرموبيل (Thermopile) الذي يحول الإشعاع إلى جهد دقيق وفق قانون ستيفان-بولتزمان مع تعويض معامل الانبعاثية (Emissivity ε) لاختلاف المواد بين الورق المقوى (0.95) والزجاج والرقائق المعدنية.',
  workflowStepsEn: [
    'Thermal Acclimatization in Receiving Bay: Allow the IR gun to sit at ambient receiving temperature (20–24 °C) for 15 minutes before checking cold boxes to avoid lens condensation or cold-junction drift.',
    'Set Target Emissivity (ε): Select ε = 0.95 for matte cartons, plastic totes, or labeled glass vials; apply matte black tape strips before measuring shiny aluminum blister foil (low ε).',
    'Respect Distance-to-Spot Ratio (D:S = 12:1): Hold the lens perpendicular within 20–30 cm of the shipper wall so the 25 mm laser ring spot lies completely inside the target box face.',
    'Multi-Point Cooler Scan: Trigger readings across top lid, ice-pack boundary, and central product vial pouch, verifying every point sits inside 2.0–8.0 °C.',
    'Cross-Check Against Type-K Probe: If a surface reading triggers > 8.0 °C or < 2.0 °C, verify core pack temperature with the calibrated contact Type-K probe and file an excursion CAPA.',
  ],
  workflowStepsAr: [
    'التأقلم الحراري في منطقة الاستلام: ترك الجهاز في حرارة الغرفة 15 دقيقة قبل الفحص لتفادي تكثف البخار على العدسة أو انزياح الوصلة المرجعية.',
    'ضبط معامل الانبعاثية (Emissivity ε): ضبط ε = 0.95 للورق والكرتون والزجاج الملصق، وتجنب القياس المباشر على الألمنيوم اللامع (أو لصق شريط معتم ε=0.95 عليه).',
    'احترام نسبة المسافة إلى البقعة (D:S = 12:1): توجيه الجهاز عمودياً على بعد 20–30 سم لضمان احتواء حلقة الليزر داخل السطح المراد قياسه فقط.',
    'مسح نقاط الصندوق المبرد: أخذ 3 قراءات على الغطاء، جانب أكياس الثلج، ومحيط العبوة الوسطى والتحقق من بقائها بين 2.0–8.0 °C.',
    'التحقق المزدوج بمسبار التلامس: عند رصد أي قراءة خارج النطاق، يُفحص قلب الشحنة بمسبار Type-K أو قراءة مسجل الشحنة الداخلي لتوثيق المخالفة.',
  ],
  components: [
    {
      id: 'ir_germanium_optics',
      nameEn: 'Germanium / Silicon Fresnel Bandpass Optics (12:1 D:S Cone)',
      nameAr: 'عدسة الجرمانيوم / السيليكون المجمّعة (نسبة مساحة 12:1)',
      subtitleEn: 'Passes 8–14 µm thermal IR while blocking visible sunlight interference',
      subtitleAr: 'تمرر الأشعة تحت الحمراء الحرارية 8–14 µm وتحجب تداخل الضوء المرئي',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Precision AR-coated IR Fresnel lens defining a crisp 12:1 (or 30:1) optical field of view so stray radiation from warm analyst hands or adjacent cartons never skews the cold-box reading.',
      descriptionAr:
        'عدسة بصرية دقيقة من الجرمانيوم أو السيليكون عالي النفاذية مصممة بنسبة مسافة إلى بقعة 12:1 لحصر الأشعة القادمة من الصندوق المبرد فقط وعزلها عن حرارة الغرفة المحيطة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'HDPE IR-Grade Fresnel / AR-Coated Germanium Lens',
          titleAr: 'عدسة فرينل بوليمرية أو جرمانيوم مطلي ضد الانعكاس',
          contentEn:
            'Standard borosilicate glass absorbs >8 µm radiation completely! IR thermometers therefore require special IR-transparent Polyethylene Fresnel or Monocrystalline Germanium optics.',
          contentAr:
            'الزجاج العادي يحجب الأشعة تحت الحمراء الحرارية تماماً؛ لذا تصنع العدسة من بوليمر IR خاص أو الجرمانيوم النافذ لمجال 8–14 µm.',
        },
      ],
      specifications: [
        { keyEn: 'Spectral Passband', keyAr: 'النطاق الطيفي', valueEn: '8 – 14 µm (Atmospheric IR window)', valueAr: '8 – 14 ميكرومتر' },
        { keyEn: 'Optical Resolution (D:S)', keyAr: 'نسبة المسافة إلى البقعة', valueEn: '12:1 (e.g. 25 mm spot at 300 mm)', valueAr: '12:1 (بقعة 2.5 سم عند بعد 30 سم)' },
      ],
    },
    {
      id: 'ir_thermopile_detector',
      nameEn: 'Micro-Machined Bi-Sb Thermopile Detector & Ambient Cold-Junction NTC',
      nameAr: 'كاشف الثيرموبيل الدقيق (Thermopile) وحساس الحرارة المرجعية',
      subtitleEn: 'Converts µW infrared flux into microvolt signal via Seebeck effect',
      subtitleAr: 'يحول الفيض الحراري تحت الأحمر إلى جهد ميكروفولتي بدقة ±1.0 °C',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Silicon MEMS array of 60+ series-connected bismuth-antimony thermocouple junctions coated with high-absorptivity black gold, integrated inside a TO-39 hermetic can alongside an internal thermistor measuring detector body reference temperature.',
      descriptionAr:
        'شريحة سيليكونية MEMS تضم أكثر من 60 مزدوجة حرارية متصلة على التوالي مطلية بأسود الذهب الممتص للإشعاع داخل حافظة معدنية TO-39 مع ثيرمستور مرجعي لتعويض حرارة جسم الجهاز.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Ambient Thermistor Compensation',
          titleAr: 'تعويض الحرارة المرجعية للجهاز',
          contentEn:
            'The thermopile measures net radiative heat exchange Δ(T_target⁴ − T_sensor⁴), so the internal NTC reference sensor must accurately track housing temperature.',
          contentAr:
            'يقيس الثيرموبيل الفرق الإشعاعي بين الهدف وجسم الكاشف؛ لذا يجب أن يكون الجهاز في حالة استقرار حراري مع الغرفة.',
        },
      ],
      specifications: [
        { keyEn: 'Accuracy (0 to 65 °C)', keyAr: 'دقة القياس في مجال التبريد', valueEn: '±1.0 °C (±0.5 °C calibrated cold-chain)', valueAr: '±1.0 °C (±0.5 °C بعد المعايرة المرجعية)' },
        { keyEn: 'Response Time', keyAr: 'زمن الاستجابة', valueEn: '< 250 ms (95% step response)', valueAr: 'أقل من 250 مللي ثانية' },
      ],
    },
    {
      id: 'ir_dual_laser_sighting',
      nameEn: 'Dual Class-II Coaxial Red Laser Boundary Ring Guide',
      nameAr: 'نظام التصويب الليزري المزدوج لتحديد قطر بقعة القياس',
      subtitleEn: 'Two converging beams delineate exact spot diameter at any distance',
      subtitleAr: 'شعاعان يحددان بدقة حواف الدائرة المقاسة مع تغير المسافة',
      roleType: 'core',
      visualKey: 'lamp',
      descriptionEn:
        'Two 650 nm Class II (<1 mW) laser diodes calibrated to trace the exact upper and lower edges (or circle ring) of the optical measurement cone—preventing novices from thinking the laser dot itself is the entire measurement point.',
      descriptionAr:
        'مصدرا ليزر مرئي من الفئة الآمنة II (< 1 mW) يرسمان حدود دائرة القياس الفعلية على سطح الصندوق لمنع الخطأ الشائع بالظن أن القياس يشمل نقطة الليزر فقط وليس كامل مخروط العدسة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: '650 nm Diode Laser & Collimating Brass Barrel',
          titleAr: 'ثنائي ليزر 650 nm وعدسة تجميع نحاسية',
          contentEn:
            'Class II eye-safe visible red diode assembly mechanically aligned on the optical axis of the main IR thermopile window.',
          contentAr:
            'ليزر أحمر آمن للعين (< 1 mW) مضبوط المحور ميكانيكياً ليتطابق مع حقل رؤية عدسة القياس.',
        },
      ],
      specifications: [
        { keyEn: 'Laser Class & Wavelength', keyAr: 'فئة الليزر والطول الموجي', valueEn: 'Class II (< 1 mW), 635–650 nm', valueAr: 'الفئة II الآمنة (< 1 mW) عند 650 nm' },
      ],
    },
    {
      id: 'ir_emissivity_mcu',
      nameEn: 'Emissivity-Compensated (ε = 0.10–1.00) DSP & Excursion Alarm LCD',
      nameAr: 'معالج تعويض الانبعاثية وشاشة الإنذار الملونة',
      subtitleEn: 'Applies real-time ε correction and flashes red outside 2–8 °C',
      subtitleAr: 'يصحح عامل الانبعاثية ويطلق وميض إنذار فور الخروج عن 2–8 °C',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        '16-bit low-noise ADC & microprocessor storing user-tunable emissivity (0.10 to 1.00), Min/Max/Avg hold, and programmable Hi/Lo audible-visual excursion alerts for receiving bay screening.',
      descriptionAr:
        'محول رقمي عالي الدقة ومعالج يحفظ عامل الانبعاثية القابل للضبط (0.10–1.00) مع إظهار القيمة العظمى والصغرى وإنذار صوتي ولوني فوري عند خروج قراءة الصندوق عن حد 2–8 °C.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Emissivity Pitfall on Shiny Metal Foil',
          titleAr: 'فخ الانبعاثية على الأسطح المعدنية اللامعة',
          contentEn:
            'Bare aluminum foil has ε ≈ 0.05–0.15 and reflects 22 °C room ceiling radiation into the sensor, falsely reading 20 °C even when freezing cold! Always aim at matte label or cardboard (ε = 0.95).',
          contentAr:
            'الألمنيوم اللامع يملك انبعاثية منخفضة جداً (~0.1) ويعكس حرارة سقف الغرفة فيعطي قراءة خادعة 20 °C؛ لذا يُقاس دوماً على الورق أو الملصق المعتم (ε = 0.95).',
        },
      ],
      specifications: [
        { keyEn: 'Emissivity Range', keyAr: 'نطاق الانبعاثية', valueEn: '0.10 – 1.00 (0.01 step; default 0.95)', valueAr: '0.10 – 1.00 (الافتراضي 0.95)' },
        { keyEn: 'Resolution', keyAr: 'دقة العرض الرقمي', valueEn: '0.1 °C across −50 °C to +500 °C', valueAr: '0.1 °C (مدى −50 إلى +500 °C)' },
      ],
    },
    {
      id: 'ir_k_type_probe_port',
      nameEn: 'Type-K Contact Verification Jack & NIST Calibration Port',
      nameAr: 'مقبس مسبار التلامس القياسي Type-K ومنفذ المعايرة المرجعية',
      subtitleEn: 'Permits immediate core probe verification and blackbody calibration checks',
      subtitleAr: 'يتيح التحقق المباشر عبر مسبار ملامس وفحص المعايرة الدورية',
      roleType: 'optional_config',
      visualKey: 'injector',
      descriptionEn:
        'Standard miniature yellow Type-K thermocouple connector enabling instant side-by-side emissivity determination and contact confirmation of cold-chain shipments inside sealed totes.',
      descriptionAr:
        'مقبس مزدوجة حرارية Type-K معياري يسمح بتوصيل مسبار سطحي أو غاطس لتأكيد القراءة الإشعاعية أو ضبط معامل الانبعاثية ε عملياً على مادة جديدة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Chromel-Alumel Type-K Socket & ABS/TPE Impact Shell',
          titleAr: 'مقبس كروميل-ألوميل وهيكل ABS مضاد للصدمات',
          contentEn:
            'IP54 drop-tested ABS casing overmolded with chemical-resistant TPE elastomer grip.',
          contentAr:
            'هيكل ABS مقوى بغلاف مطاطي مانع للانزلاق ومقاوم للمطهرات الكحولية.',
        },
      ],
      specifications: [
        { keyEn: 'Thermocouple Input', keyAr: 'مدخل التلامس', valueEn: 'ANSI Type-K mini-plug (−50 to +1000 °C)', valueAr: 'مقبس Type-K قياسي للمعايرة الميدانية' },
      ],
    },
  ],
  structuralHotspots: [],
};

// -----------------------------------------------------------------------------
// 3. BOROSILICATE GLASS VACUUM DESICCATOR (CH-DOC-01)
// -----------------------------------------------------------------------------
export const GENERIC_VACUUM_DESICCATOR_DATA: Instrument = {
  id: 'generic_vacuum_desiccator',
  nameEn: 'Borosilicate Glass Vacuum Desiccator (Reference Standards & Crucibles)',
  nameAr: 'المجفف الزجاجي بالتفريغ لحفظ المعايير المرجعية (Glass Vacuum Desiccator)',
  techniqueEn: 'Low-Humidity Vapor-Pressure Equilibration under Sub-Atmospheric Vacuum (< 10% RH)',
  techniqueAr: 'التجفيف والحفظ قليل الرطوبة تحت التفريغ الجزئي لحماية المعايير والبوتقات',
  taglineEn: 'Borosilicate 3.3 • PTFE Vacuum Stopcock • Cobalt-Free Silica Gel • Supports USP <11> Standards & <281> Ashing',
  taglineAr: 'زجاج البورسليكات 3.3 • صمام تفريغ PTFE • سليكا جيل مؤشر • داعم لحفظ المعايير (USP <11>) والترميد (<281>)',
  descriptionEn:
    'Heavy-wall annealed Borosilicate 3.3 vacuum desiccator used in Documentation & Reference Standards rooms (hygroscopic materials addressed in USP <11>) and Elemental Ashing cooling workflows (USP <281>). Designed to maintain an ultra-dry internal microenvironment (< 5% RH) for hygroscopic primary USP/EP Reference Standards, Karl Fischer calibration salts, and red-hot porcelain/platinum crucibles cooling to ambient equilibrium before 0.1 mg / 0.01 mg weighing. Evacuating internal air down to ~50–100 mbar via the PTFE needle stopcock removes humid ambient air instantaneously while preventing buoyant air draft uptake.',
  descriptionAr:
    'وعاء تجفيف مخبري سميك الجدران مصنوع من زجاج البورسليكات 3.3 المقاوم للصدمات الحرارية والضغط السالب، يُستخدم لحفظ المواد القياسية المرجعية الشرهة للرطوبة (المشار إليها في USP <11>) وتبريد البوتقات في غرفة الترميد والوزن (USP <281>). يوفر المجفف بيئة جافة محكمة (< 5% RH) لحفظ المواد القياسية المرجعية وتبريد البوتقات الخزفية والبلاتينية الساخنة حتى درجة حرارة الغرفة دون أن تمتص بخار الماء من الهواء الجوي فتفسد دقة الوزن التحليلي.',
  workflowStepsEn: [
    'Regenerate Indicator Desiccant: Confirm silica gel or molecular sieve granules in the lower reservoir display fresh dry color (e.g., vibrant orange/amber or deep cobalt blue, not pale pink).',
    'Clean & Grease Ground Flange Lightly: Inspect the flat ground glass rim and apply a thin, continuous, streak-free film of high-vacuum silicone or Apiezon grease.',
    'Load Standards or Warm Crucibles Safely: Wait until red-hot crucibles lose visible glow (< 250 °C) before placing them on the porcelain plate to avoid thermal cracking or intense vacuum pop.',
    'Slide Lid Shut & Evacuate Slowly: Seat the dome by sliding (never slamming) and draw controlled vacuum through the PTFE stopcock until the Bourdon gauge stabilizes.',
    'Bleed Vacuum Gently Before Opening: Crack the stopcock valve open slowly to equalize pressure over 15–20 seconds so sudden air inrush never blows powders out of vials or crucibles.',
  ],
  workflowStepsAr: [
    'فحص فعالية المادة المجففة: التأكد من أن حبيبات السليكا جيل أو المناخل الجزيئية في الحوض السفلي بلونها الجاف النشط (أزرق غامق أو برتقالي نشط وليست وردية متشبعة).',
    'تنظيف وتشحيم الحافة المصنفرة: مسح الحافة الزجاجية المطحونة ودهنها بطبقة رقيقة جداً ومتجانسة من شحم التفريغ السيليكوني.',
    'تلقيم المعايير أو البوتقات بأمان: انتظار زوال التوهج الأحمر للبوتقة الساخنة قبل وضعها فوق الصفيحة الخزفية المثقبة ثم إغلاق الغطاء بانزلاق جانبي.',
    'سحب الهواء تدريجياً: وصل صمام PTFE بمضخة التفريغ حتى هبوط الضغط الداخلي ثم إغلاق الصمام وعزل الغرفة.',
    'تنفيس الضغط ببطء قبل الفتح: فتح الصمام ببطء شديد عند انتهاء التبريد للسماح بدخول الهواء تدريجياً حتى لا يطير المسحوق أو الرماد الخفيف.',
  ],
  components: [
    {
      id: 'desc_borosilicate_dome',
      nameEn: 'Heavy-Wall Annealed Borosilicate 3.3 Vacuum Bell & Lower Base',
      nameAr: 'القبة والقاعدة سميكة الجدران من زجاج البورسليكات 3.3',
      subtitleEn: 'Implosion-resistant thermal-shock glass rated to full vacuum (10⁻² mbar)',
      subtitleAr: 'زجاج مقسى حرارياً يتحمل الفروق العالية للضغط الجوي والحرارة',
      roleType: 'core',
      visualKey: 'cuvette',
      descriptionEn:
        'Precision-molded and oven-annealed borosilicate 3.3 upper dome and lower desiccant bowl featuring thick 6–8 mm walls engineered to withstand 1 atm inward crushing pressure cleanly without optical distortion.',
      descriptionAr:
        'جسم زجاجي مخبري ثقيل الجدران (6–8 مم) مصبوب ومعالج حرارياً لإزالة الإجهادات الداخلية ليتحمل ضغط التفريغ الجوي التام والاختلاف الحراري الناتج عن وضع البوتقات الدافئة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'DIN ISO 3585 Borosilicate 3.3 Low-Expansion Glass',
          titleAr: 'زجاج بورسليكات 3.3 منخفض التمدد الحراري',
          contentEn:
            'Linear thermal expansion coefficient α = 3.3 × 10⁻⁶ K⁻¹, chemically resistant to acid vapors and completely impermeable to atmospheric moisture diffusion.',
          contentAr:
            'معامل تمدد حراري منخفض جداً (3.3 × 10⁻⁶ K⁻¹) ومقاومة تامة للأبخرة الحمضية ومنع تام لنفاذية بخار الماء.',
        },
      ],
      specifications: [
        { keyEn: 'Internal Diameter', keyAr: 'القطر الداخلي القياسي', valueEn: '250 mm / 300 mm clear aperture', valueAr: '250 أو 300 مم قياسي' },
        { keyEn: 'Vacuum Rating', keyAr: 'تحمل التفريغ', valueEn: 'Down to 0.1 mbar (750 mmHg gauge)', valueAr: 'حتى تفريغ 0.1 mbar (أمان implosion-tested)' },
      ],
    },
    {
      id: 'desc_ptfe_stopcock_gauge',
      nameEn: 'PTFE Vacuum Control Stopcock & Analog Vacuum Gauge Assembly',
      nameAr: 'صمام التحكم بالتفريغ من التيفلون PTFE ومقياس الضغط السالب',
      subtitleEn: 'Grease-free throttling valve allows gentle venting without powder blow-off',
      subtitleAr: 'صمام خانق يتحكم بدقة في سرعة سحب الهواء وإعادة تنفيسه',
      roleType: 'core',
      visualKey: 'valve',
      descriptionEn:
        'Top-knob borosilicate socket housing a self-lubricating virgin PTFE needle plug valve and hose barb, optionally fitted with an integrated stainless Bourdon vacuum gauge confirming seal integrity over multi-week reference standard storage.',
      descriptionAr:
        'مقبض علوي يضم صمام تيفلون مخروطي خالي من الشحوم مع وصلة خرطوم ومقياس تفريغ بوردون يؤكد ثبات الضغط السالب وعدم تسرب الهواء طوال أسابيع التخزين.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Preventing Ash & Standard Blow-Out',
          titleAr: 'منع تطاير الرماد والمعايير عند فتح الصمام',
          contentEn:
            'Opening a wide-bore valve abruptly creates a supersonic air jet inside the desiccator that can blow 2 mg of sulfated ash straight out of a platinum crucible. The fine-pitch PTFE thread restricts air ingress safely.',
          contentAr:
            'الفتح المفاجئ يسبب تيار هواء عنيف يطير مساحيق المعايير والرماد؛ لذا يضمن اللولب الدقيق لصمام PTFE دخولاً لطيفاً ومتدرجاً للهواء.',
        },
      ],
      specifications: [
        { keyEn: 'Valve Plug Material', keyAr: 'مادة الصمام الدوار', valueEn: 'Virgin PTFE with Viton O-ring stem seal', valueAr: 'تيفلون بكر PTFE مع حاشية Viton' },
        { keyEn: 'Pressure Gauge Range', keyAr: 'نطاق مؤشر التفريغ', valueEn: '−1.0 to 0.0 bar (0 to −760 mmHg)', valueAr: 'من 0 إلى −760 mmHg' },
      ],
    },
    {
      id: 'desc_ground_flange_seal',
      nameEn: 'Precision-Ground Flat Glass Flange & Elastomer / Silicone Grease Seal',
      nameAr: 'الشفة الزجاجية المطحونة بدقة وإحكام السيليكون المانع للتسرب',
      subtitleEn: 'Micro-lapped optical mating surface maintains seal for months',
      subtitleAr: 'سطح تلامس مستوٍ يحافظ على العزل الرطوبي لشهور متواصلة',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'Wide, diamond-lapped flat mating flange between lid and base. Forms a microscopic hermetic capillary barrier when lubricated with silicone vacuum grease or fitted with a dry neoprene/silicone O-ring.',
      descriptionAr:
        'حافة عريضة مسطحة مصقولة بدقة بين الغطاء والقاعدة تشكل حاجزاً محكماً غير منفذ لبخار الماء عند تزويدها بطبقة مجهرية من شحم السيليكون أو حلقة O-Ring جافة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Diamond-Lapped Flange & High-Vacuum Silicone Seal',
          titleAr: 'حافة ملساء مطحونة بالألماس وحاشية سيليكونية',
          contentEn:
            'Never pull the lid upward vertically; always slide horizontally across the flange to shear the grease film cleanly without shattering glass rims.',
          contentAr:
            'يُفتح الغطاء بالسحب الجانبي الأفقي عبر الشفة وليس بالرفع العمودي القسري لحماية الحافة الزجاجية.',
        },
      ],
      specifications: [
        { keyEn: 'Flange Width', keyAr: 'عرض شفة الإحكام', valueEn: '18 – 24 mm flat ground glass seat', valueAr: '18 – 24 مم مصنفرة بدقة' },
      ],
    },
    {
      id: 'desc_porcelain_plate',
      nameEn: 'Perforated Glazed Porcelain Crucible & Vial Support Plate',
      nameAr: 'الصفيحة الخزفية المثقبة الحاملة للبوتقات وقوارير المعايير',
      subtitleEn: 'Supports hot crucibles at 250 °C while diffusing dry vapor upward',
      subtitleAr: 'تتحمل حرارة البوتقات وتسمح بصعود الهواء الجاف من الأسفل',
      roleType: 'core',
      visualKey: 'sample_bay',
      descriptionEn:
        'High-alumina glazed porcelain shelf resting on the inner glass ledge above the desiccant well. Evenly spaced 8–10 mm holes and a center lift hole allow free convective drying while preventing hot crucible bottoms from touching silica gel directly.',
      descriptionAr:
        'صفيحة من الخزف الصيني المطلي بالزجاج المقاوم للصدمات الحرارية والأحماض، مثقبة بانتظام لتمرير الهواء الجاف إلى قوارير المعايير أو البوتقات دون ملامسة المادة المجففة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Thermal-Shock Glazed Chemical Porcelain (up to 1000 °C)',
          titleAr: 'خزف كيميائي مزجج مقاوم حتى 1000 °C',
          contentEn:
            'Acid-glazed porcelain top face resists chemical spills and remains easy to brush clean from ash particles.',
          contentAr:
            'خزف مقسى لا يتشقق عند وضع بوتقة دافئة خارجة من فرن الترميد وسهل التنظيف.',
        },
      ],
      specifications: [
        { keyEn: 'Thermal Endurance', keyAr: 'التحمل الحراري', valueEn: 'Continuous thermal cycling up to 1000 °C', valueAr: 'تتحمل صدمات حرارية حتى 1000 °C' },
      ],
    },
    {
      id: 'desc_indicating_desiccant',
      nameEn: 'Self-Indicating Silica Gel & 4Å Molecular Sieve Desiccant Bed',
      nameAr: 'حبيبات السليكا جيل المؤشرة للرطوبة والمناخل الجزيئية 4Å',
      subtitleEn: 'Hygroscopic adsorbent visually signals saturation via color change',
      subtitleAr: 'مادة مجففة شديدة الشراهة للرطوبة يتغير لونها تلقائياً عند التشبع',
      roleType: 'optional_config',
      visualKey: 'column',
      descriptionEn:
        'Deep lower chamber loaded with anhydrous calcium sulfate (Drierite), cobalt-free orange-to-green/white indicating silica gel, or P₂O₅ when very low humidity (< 5% RH) is required for hygroscopic reference materials.',
      descriptionAr:
        'القاعدة السفلية المعبأة بمادة التجفيف (سليكا جيل مؤشرة، كبريتات الكالسيوم اللامائية Drierite، أو خامس أكسيد الفوسفور عند الحاجة لتجفيف شديد) لخفض الرطوبة النسبية إلى أقل من 5% (< 5% RH).',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Thermal Regeneration Cycle',
          titleAr: 'دورة إعادة التنشيط الحراري',
          contentEn:
            'Spent silica gel is baked at 120–150 °C for 2 hours in a drying oven until original deep blue or bright orange activity is restored.',
          contentAr:
            'عند تغير اللون للتشبع، تُجفف حبيبات السليكا في فرن 120–150 °C لمدة ساعتين لاستعادة لونها وكفاءتها.',
        },
      ],
      specifications: [
        { keyEn: 'Equilibrium Chamber RH', keyAr: 'رطوبة الحجرة المحققة', valueEn: '< 5% RH (Silica Gel) / < 1% RH (P₂O₅)', valueAr: 'أقل من 5% RH (وأقل من 1% مع P₂O₅)' },
      ],
    },
  ],
  structuralHotspots: [],
};

// -----------------------------------------------------------------------------
// 4. BIPOLAR HIGH-FREQUENCY ANTI-STATIC IONIZER (CH-BAL-07)
// -----------------------------------------------------------------------------
export const GENERIC_ANTISTATIC_IONIZER_DATA: Instrument = {
  id: 'generic_antistatic_ionizer',
  nameEn: 'Bipolar High-Frequency AC Anti-Static Ionizer',
  nameAr: 'مؤيّن تفريغ الشحنات الاستاتيكية للوزن الميكروي (Bipolar Anti-Static Ionizer)',
  techniqueEn: 'High-Frequency Corona Discharge Bipolar Ion Neutralization (±7 kV)',
  techniqueAr: 'معادلة الشحنات بالتفريغ الإكليلي ثنائي القطب عالي التردد',
  taglineEn: 'Bipolar ± Ions • Zero Air-Draft Corona • Decay < 1.5 s • USP <41> & <1251> Compliant',
  taglineAr: 'أيونات موجبة وسالبة متوازنة • دون تيار هواء يزعج الميزان • تفريغ < 1.5 s • مطابقة USP <41>',
  descriptionEn:
    'Precision laboratory anti-static point ionizer engineered specifically for analytical (0.1 mg) and ultra-micro (0.1 µg) weighing rooms per USP <1251>. Plastic weighing boats, glass volumetric flasks, PTFE filters, and dry micronized API powders carry 1,000–15,000 V of triboelectric static charge—especially when RH drops below 45%—exerting electrostatic attraction/repulsion forces against the metal balance floor that cause erratic 0.5–15 mg mass drift! Unlike industrial fan ionizers that ruin balance readings with wind gusts, this lab unit emits balanced alternating packets of positive and negative ions via gentle natural/micro-corona diffusion in < 1.5 seconds.',
  descriptionAr:
    'جهاز معادلة الشحنات الكهربائية الساكنة المخصص لغرف الموازين التحليلية والميكروية وفق USP <1251>. تكتسب القوارير البلاستيكية وفلاتر PTFE وبودرة المواد الفعالة الميكرونية شحنات استاتيكية تصل إلى آلاف الفولتات عند الاحتكاك أو انخفاض الرطوبة عن 45%، مما يخلق قوة جذب أو تنافر كهرومغناطيسي مع كفة الميزان تسبب انحرافاً وهمياً خطيراً يتراوح بين 0.5 إلى 15 ملغ! يقوم هذا المؤيّن ثنائي القطب بتوليد سحابة متوازنة تماماً من الأيونات الموجبة والسالبة عبر أقطاب التنغستن دون مروحة قوية (Zero-Draft) لمعادلة الشحنة خلال أقل من ثانيتين.',
  workflowStepsEn: [
    'Position Nozzle Adjacent to Draft Shield: Place the ionizer head 10–25 cm from the balance weighing chamber opening, aimed diagonally so ions bathe the sample vessel without blowing onto the pan.',
    'Confirm Green Ion-Balance Indicator: Verify the LED confirms active ± HV output and zero emitter needle fault before weighing hygroscopic filters or plastic vials.',
    'Pass Sample Container Through Ion Zone (1–2 s): Hold glass vials, PTFE filter membranes, or antistatic weighing boats steadily in front of the emitter window via IR sensor trigger for 1–2 seconds.',
    'Neutralize Gloves & Tweezers: Wave gloved fingers or stainless forceps briefly near the ionizer beam if dry nitrile gloves transferred fresh triboelectric charge.',
    'Weekly Emitter Needle Tip Cleaning: Swab tungsten emitter needles gently with lint-free IPA buds every week to clear dielectric dust buildup that upsets ± ion balance.',
  ],
  workflowStepsAr: [
    'توجيه رأس المؤيّن بزاوية آمنة: وضع الوحدة على بعد 10–25 سم جانب باب غرفة الميزان دون تسليط أي تيار هواء مباشر نحو كفة الوزن.',
    'التحقق من مؤشر توازن الأيونات: التأكد من إضاءة مؤشر التشغيل الأخضر وخلو الإبر من أعطال الجهد العالي.',
    'تمرير العينة أمام الحساس (1–2 ثانية): تمرير القارورة الزجاجية أو قارب الوزن أو فلتر الغشاء أمام الحساس الضوئي IR لثانية أو ثانيتين حتى زوال الشحنة تماماً.',
    'تفريغ القفازات والملاقط: تمرير طرف الملقط أو القفاز المطاطي قرب الحقل الأيوني إذا حدث احتكاك قبل الإمساك بالعينة.',
    'التنظيف الأسبوعي لإبر التنغستن: مسح رؤوس إبر التفريغ الإكليلي بمسحة كحول IPA أسبوعياً لإزالة الغبار العازل والحفاظ على توازن الشحنات ±5 V.',
  ],
  components: [
    {
      id: 'ion_tungsten_emitters',
      nameEn: 'Pure Tungsten / Monocrystalline Silicon Corona Emitter Needles',
      nameAr: 'إبر التفريغ الإكليلي من التنغستن النقي أو السيليكون البلوري',
      subtitleEn: 'Micro-radius needle tips generate dense bipolar ion pairs cleanly',
      subtitleAr: 'رؤوس دقيقة تولّد أزواجاً كثيفة من الأيونات الموجبة والسالبة',
      roleType: 'core',
      visualKey: 'lamp',
      descriptionEn:
        'Four precision-ground ultra-pure tungsten (or single-crystal silicon) emitter pins recessed inside protective PEEK nozzle shrouds. Generates corona ionization at the tip threshold while minimizing ozone (< 0.01 ppm) and sputtering particle contamination.',
      descriptionAr:
        'أربع إبر دقيقة من التنغستن عالي النقاوة أو السيليكون أحادي البلورة غائرة داخل غطاء حماية من PEEK؛ تولّد سحابة أيونية كثيفة عند جهد العتبة دون إنتاج أوزون مزعج أو تآكل معدني يلوث الوزن الميكروي.',
      informationSections: [
        {
          id: 'materials',
          titleEn: '99.95% Pure Tungsten Needles & ESD-Safe PEEK Nozzles',
          titleAr: 'إبر تنغستن 99.95% وأغلفة حماية PEEK مبددة للكهرباء',
          contentEn:
            'High melting-point tungsten resists tip blunting under continuous ±6–7 kV corona discharge, maintaining stable decay speed for thousands of operating hours.',
          contentAr:
            'يقاوم التنغستن التآكل الكهربائي الناتج عن الجهد العالي، مما يحافظ على حدة الطرف الإبري وسرعة تفريغ الشحنة لسنوات.',
        },
      ],
      specifications: [
        { keyEn: 'Discharge Method', keyAr: 'تقنية التأيين', valueEn: 'High-Frequency AC Corona (Zero Ozone)', valueAr: 'تفريغ إكليلي متناوب عالي التردد' },
        { keyEn: 'Static Decay Time (±5 kV to 0 V)', keyAr: 'زمن تفريغ الشحنة', valueEn: '< 1.5 seconds at 15 cm distance', valueAr: 'أقل من 1.5 ثانية على بعد 15 سم' },
      ],
    },
    {
      id: 'ion_high_freq_ac_psu',
      nameEn: 'Balanced High-Frequency Bipolar HV Power Module (±7 kV)',
      nameAr: 'وحدة التغذية عالية الجهد والتردد ثنائية القطب (±7 kV)',
      subtitleEn: 'Alternates positive and negative corona pulses at > 20 kHz',
      subtitleAr: 'تبدّل النبضات الموجبة والسالبة بتردد فائق لمنع الشحن العكسي',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Encapsulated piezoelectric high-voltage transformer generating clean symmetrical positive and negative HV waveforms (> 20 kHz) so neutral zones never oscillate.',
      descriptionAr:
        'محول بيزوكهربائي معزول يولّد موجة جهد عالٍ متناظرة بتردد يتجاوز 20 كيلوهرتز لضمان وصول الأيونين الموجب والسالب بنسب متساوية تماماً دون شحن عكسي للعينة.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Why High-Frequency AC Beats DC Ionizers Near Balances',
          titleAr: 'لماذا يتفوق التردد العالي AC على المؤيّنات المستمرة؟',
          contentEn:
            'Low-frequency DC emitters can accidentally overcharge a nearby balance draft shield with net positive or negative drift; HF-AC eliminates space-charge oscillation.',
          contentAr:
            'المؤيّنات ذات الجهد المستمر أو التردد المنخفض قد تسبب تذبذباً في شحنة زجاج الميزان، بينما التردد العالي يُلغي هذا التأثير كلياً.',
        },
      ],
      specifications: [
        { keyEn: 'HV Output Envelope', keyAr: 'مخرج الجهد الإكليلي', valueEn: '±5 to ±7 kV symmetrical @ 25–60 kHz', valueAr: '±5 إلى ±7 كيلوفولت متناظر' },
      ],
    },
    {
      id: 'ion_laminar_nozzle_hood',
      nameEn: 'Zero-Draft Diffusion Nozzle & Hands-Free IR Optical Sensor',
      nameAr: 'فوهة الانتشار الهادئة وحساس التقريب الضوئي IR',
      subtitleEn: 'Triggers automatically on hand/vial approach without air-turbulence gusts',
      subtitleAr: 'يعمل تلقائياً عند تقريب العينة دون أي تيار هواء يهز كفة الميزان',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Reflective optical proximity sensor mounted beside the emitter face triggers a timed 2–5 s ionization burst the moment an analyst passes a sample vial—avoiding continuous room air stirring.',
      descriptionAr:
        'مستشعر تقريب ضوئي أمامي يشغّل نبضة التأيين تلقائياً فور تمرير قارورة العينة دون الحاجة للمس أي زر قد يعيد شحن القفاز، وبتوزيع هوائي صامت يحمي الميزان الميكروي من الاهتزاز.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Fanless / Micro-Flow Architecture for 0.1 µg Stability',
          titleAr: 'تصميم خالٍ من المراوح لاستقرار 0.1 ميكروغرام',
          contentEn:
            'Zero mechanical fan turbulence ensures adjacent 0.1 µg microbalance pans maintain rock-steady tare zero.',
          contentAr:
            'غياب المراوح القوية يحفظ استقرار قراءة الميزان التحليلي والميكروي على الصفر التام.',
        },
      ],
      specifications: [
        { keyEn: 'Trigger Mode', keyAr: 'نمط التشغيل', valueEn: 'Hands-free IR proximity / Continuous / External Foot Switch', valueAr: 'حساس IR لا تلامسي / مستمر' },
      ],
    },
    {
      id: 'ion_balance_feedback_loop',
      nameEn: 'Closed-Loop Ion Balance Monitor (±5 V Offset Control)',
      nameAr: 'دارة مراقبة توازن الأيونات المغلقة (اتزان ±5 V)',
      subtitleEn: 'Continuously regulates positive/negative pulse duty to zero offset',
      subtitleAr: 'تضبط تساوي الشحنات الموجبة والسالبة لحظياً لمنع الانحياز',
      roleType: 'core',
      visualKey: 'electronics',
      descriptionEn:
        'Internal capacitive feedback loop sensing net corona current imbalance and dynamically trimming pulse symmetry within ±5 V per ANSI/ESD STM3.1.',
      descriptionAr:
        'حساس داخلي يراقب توازن التيار الموجب والسالب ويعدل عرض النبضة تلقائياً لإبقاء الجهد المتبقي ضمن ±5 فولت وفق معيار ANSI/ESD STM3.1.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Automated Drift Compensation & Fault Alarm LED',
          titleAr: 'تعويض الانزياح الآلي ومؤشر خطأ الإبر',
          contentEn:
            'Alerts the metrologist via amber/red LED the instant emitter needle oxidation shifts balance offset beyond ±15 V.',
          contentAr:
            'تنبّه الدارة المحلل بوميض تحذيري فور اتساخ الإبر أو خروج توازن الأيونات عن ±15 V.',
        },
      ],
      specifications: [
        { keyEn: 'Ion Balance Offset', keyAr: 'توازن الجهد المتبقي', valueEn: '0 V ± 5 V (per ANSI/ESD STM3.1)', valueAr: '0 ± 5 فولت قياسي' },
      ],
    },
    {
      id: 'ion_grounded_chassis',
      nameEn: 'ESD-Grounded Aluminum Body & Articulated Benchtop Stand',
      nameAr: 'الهيكل المؤرض المبدد للشحنات وذراع التوجيه المفصلية',
      subtitleEn: 'Provides true earth ground reference for effective charge dissipation',
      subtitleAr: 'يوفر مرجع تأريض فعلي لتفريغ الشحنة وحماية الحيز الوزني',
      roleType: 'optional_config',
      visualKey: 'housing',
      descriptionEn:
        'Powder-coated static-dissipative cast aluminum pedestal linked via 3-pin earth ground and multi-axis articulated swivel arm positioning the ion emitter exactly alongside analytical or microbalance doors.',
      descriptionAr:
        'قاعدة ألمنيوم مصبوبة متصلة بالأرضي الكهربائي للمخبر مع ذراع مفصلية قابلة للتوجيه بدقة بجانب باب الميزان.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Grounded Die-Cast Aluminum & ESD Polymer Housing',
          titleAr: 'ألمنيوم مؤرض وبوليمر مبدد للشحنات',
          contentEn:
            'Requires proper protective-earth outlet grounding; ungrounded outlets neutralize ion balance effectiveness.',
          contentAr:
            'يشترط التوصيل بمأخذ مؤرض بشكل سليم لعمل دارة المرجع الأيوني بكفاءة.',
        },
      ],
      specifications: [
        { keyEn: 'Ozone Emission', keyAr: 'انبعاث الأوزون', valueEn: '< 0.01 ppm at 15 cm', valueAr: '< 0.01 ppm (آمن لمساحات العمل المغلقة)' },
      ],
    },
  ],
  structuralHotspots: [],
};

// -----------------------------------------------------------------------------
// 5. NIST-CALIBRATED DIGITAL THERMO-HYGROMETER & BAROMETER (CH-BAL-08)
// -----------------------------------------------------------------------------
export const GENERIC_THERMO_HYGROMETER_DATA: Instrument = {
  id: 'generic_thermo_hygrometer',
  nameEn: 'NIST-Calibrated Digital Thermo-Hygrometer & Air-Buoyancy Barometer',
  nameAr: 'مقياس الحرارة والرطوبة والضغط الجوي الرقمي المعاير (NIST Thermo-Hygrometer & Barometer)',
  techniqueEn: 'PT100 RTD + Capacitive Thin-Film RH + Piezoresistive MEMS Barometry for Air Density Metrology',
  techniqueAr: 'قياس الحرارة PT100 والرطوبة السعوية والضغط البارومتري لحساب طفو الهواء في الأوزان',
  taglineEn: '±0.15 °C PT100 • ±1.5% RH • hPa Barometer • Air Buoyancy (USP <41> / OIML R111)',
  taglineAr: 'حرارة ±0.15 °C • رطوبة ±1.5% RH • ضغط بارومتري hPa • تصحيح طفو الهواء USP <41>',
  descriptionEn:
    'Continuous metrology-grade environmental monitor mounted inside the Precision & Micro-Balance Room (CH-ROOM-03). Beyond verifying GLP/ISO 17025 room limits (21.0 ± 0.5 °C and 45–55% RH to suppress triboelectric static), this 3-axis transducer measures ambient barometric pressure (hPa), temperature (T), and relative humidity (RH%) simultaneously to compute air density ρₐ (~1.18–1.20 mg/cm³). Because low-density organic powders and HPLC liquids displace significantly more air volume than 8000 kg/m³ stainless OIML reference weights, tracking real-time ρₐ is essential for USP <41>, USP <1251>, and OIML R111 air-buoyancy mass correction.',
  descriptionAr:
    'جهاز قياس ومراقبة بيئية مرجعي معاير وفق NIST يُثبت داخل غرفة الموازين الحساسة والميكروية (الغرفة 03). لا تقتصر مهمته على توثيق استقرار حرارة الغرفة (21.0 ± 0.5 °C) والرطوبة النسبية (45–55% RH لمنع جفاف الهواء وتولد الكهرباء الساكنة)، بل يقيس أيضاً الضغط الجوي البارومتري (hPa) لحساب كثافة الهواء اللحظية ρₐ (~1.2 mg/cm³). وبما أن المذيبات والمساحيق العضوية تزيح حجماً هوائياً أكبر بكثير من أوزان المعايرة الفولاذية ذات الكثافة العالية (8000 kg/m³)، فإن رصد كثافة الهواء شرط أساسي لتصحيح دافعة الطفو الهوائي (Air Buoyancy) في فحوصات USP <41> و OIML R111.',
  workflowStepsEn: [
    'Verify Daily Environmental Envelope: Check display at shift start ensuring T = 20.5–21.5 °C and RH = 45–55% RH before performing any USP <41> balance Minimum Weight check.',
    'Confirm Static-Safe Humidity Threshold: If RH drops below 40%, halt sensitive micro-weighing on plastic boats and engage room humidifier + anti-static ionizer.',
    'Record T, RH%, and Barometric Pressure (P): Log ambient hPa, °C, and %RH directly into the OIML E1/E2 calibration worksheet or LIMS buoyancy calculator.',
    'Check 24-Hour Min/Max Excursion Trend: Inspect stored HVAC overnight excursions to verify zero AC blasts or nighttime condensation occurred above marble tables.',
    'Annual ISO 17025 Multi-Point Verification: Calibrate PT100 and capacitive RH cell yearly against NIST-traceable saturated salt baths and chilled-mirror hygrometers.',
  ],
  workflowStepsAr: [
    'التحقق اليومي من نطاق الغرفة: فحص الشاشة قبل بدء الوزن للتأكد من استقرار الحرارة عند 21.0 ± 0.5 °C والرطوبة بين 45–55% RH.',
    'مراقبة عتبة الكهرباء الساكنة: إذا هبطت الرطوبة دون 40% RH، يتعين تشغيل مرطب الغرفة ومؤيّن الشحنات قبل استخدام الميزان الميكروي.',
    'تسجيل الضغط البارومتري والحرارة لحساب الطفو: إدخال قيم (T, RH, P) في معادلة كثافة الهواء ضمن ورقة المعايرة الدستورية OIML R111 و USP <41>.',
    'مراجعة سجل الأدنى والأعلى ليوم كامل: كشف أي تذبذب ناتج عن نظام التكييف ليلاً قبل اعتماد شهادة صلاحية الموازين.',
    'المعايرة السنوية المتعقبة وفق ISO 17025: مقارنة مسبار الرطوبة والحرارة سنوياً بمرايا الندى المرجعية وأملاح الرطوبة القياسية.',
  ],
  components: [
    {
      id: 'hygro_pt100_rtd_sensor',
      nameEn: 'Class AA PT100 Platinum Resistance Temperature Probe (±0.15 °C)',
      nameAr: 'حساس الحرارة البلاتيني فئة AA من نوع PT100 (±0.15 °C)',
      subtitleEn: '4-wire RTD eliminates lead resistance error across room mount',
      subtitleAr: 'مقاومة بلاتينية رباعية الأسلاك تلغي خطأ مقاومة التوصيلات',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Precision laser-trimmed thin-film platinum RTD (100.00 Ω at 0 °C) housed inside a sintered stainless breathable filter tip detecting micro-shifts in balance room temperature.',
      descriptionAr:
        'مقاوم حراري بلاتيني مرجعي (100.00 Ω عند الصفر المئوي) محمي داخل غطاء فولاذي مسامي يسمح بالتبادل الحراري السريع ويرصد أي تقلب تكييفي في غرفة الموازين.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Platinum Film Element & Sintered 316L Protective Cap',
          titleAr: 'عنصر البلاتين المرجعي وغطاء 316L المسامي',
          contentEn:
            'Linear Callendar-Van Dusen calibration curve stored inside the probe EEPROM allows plug-and-play recalibrated probe swaps without losing NIST traceability.',
          contentAr:
            'يحتفظ رأس المسبار بمعادلة المعايرة في ذاكرته الداخلية لتسهيل استبداله سنوياً دون إيقاف عمل الغرفة.',
        },
      ],
      specifications: [
        { keyEn: 'Temperature Accuracy', keyAr: 'دقة قياس الحرارة', valueEn: '±0.15 °C at 15–30 °C (0.01 °C res)', valueAr: '±0.15 °C بدقة عرض 0.01 °C' },
      ],
    },
    {
      id: 'hygro_capacitive_rh_cell',
      nameEn: 'Thin-Film Polymer Capacitive Relative Humidity Transducer',
      nameAr: 'محول الرطوبة النسبية السعوي ذو الغشاء البوليمري الدقيق',
      subtitleEn: 'Linear capacitance response tracks water vapor adsorption cleanly',
      subtitleAr: 'مكثف بوليمري يستجيب خطياً لبخار الماء دون تباطؤ (Hysteresis < 1%)',
      roleType: 'core',
      visualKey: 'cell',
      descriptionEn:
        'Micro-capacitor formed by a hygroscopic polyimide dielectric sandwiched between porous gold electrodes; dielectric permittivity shifts linearly with ambient water vapor partial pressure.',
      descriptionAr:
        'مكثف ميكروي يضم طبقة عازلة من البولي إيميد بين قطبين ذهبيين مساميين، تتغير سعته الكهربائية خطياً مع نسبة الرطوبة النسبية مع حماية بمصفاة PTFE ضد الغبار.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Why 45–55% RH Prevents Static & Moisture Uptake',
          titleAr: 'لماذا نختار 45–55% RH تحديداً في غرف الموازين؟',
          contentEn:
            'Below 40% RH, insulating glass and plastic surfaces build lethal kV static charges; above 60% RH, hygroscopic APIs absorb moisture rapidly on the pan.',
          contentAr:
            'دون 40% تتراكم الشحنات الاستاتيكية وتشتت قراءة الميزان؛ وفوق 60% تمتص العينات الدوائية رطوبة الجو بسرعة فتتضخم كتلتها.',
        },
      ],
      specifications: [
        { keyEn: 'RH Accuracy & Range', keyAr: 'دقة ونطاق الرطوبة', valueEn: '±1.5% RH (10–90% RH); hysteresis < 0.8%', valueAr: '±1.5% RH في النطاق 10–90%' },
      ],
    },
    {
      id: 'hygro_mems_barometer',
      nameEn: 'Piezoresistive MEMS Barometric Pressure Transducer (hPa)',
      nameAr: 'حساس الضغط الجوي البارومتري الدقيق (MEMS hPa)',
      subtitleEn: 'Measures 500–1100 hPa atmospheric shifts driving air density',
      subtitleAr: 'يرصد تغيرات الضغط الجوي اللازمة لحساب كثافة الهواء في تصحيح الطفو',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Vacuum-referenced piezoresistive Wheatstone silicon diaphragm monitoring atmospheric pressure changes (storm fronts, altitude, cleanroom room-pressurization) to 0.1 hPa resolution.',
      descriptionAr:
        'غشاء سيليكوني مفرغ المرجع يقيس تغيرات الضغط الجوي بدقة 0.1 هيكتوباسكال؛ وهي المعلومة الأهم لحساب كثافة الهواء في معادلات CIPM-2007 لتصحيح الكتلة الحقيقية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Vacuum-Sealed Silicon MEMS Die',
          titleAr: 'شريحة سيليكونية مفرغة المرجع',
          contentEn:
            'Internal vacuum cavity provides absolute pressure output independent of room air draft gusts.',
          contentAr:
            'تجويف مرجعي مفرغ يعطي قياس ضغط مطلق مستقل عن تيارات الغرفة.',
        },
      ],
      specifications: [
        { keyEn: 'Barometric Range & Error', keyAr: 'نطاق ودقة البارومتر', valueEn: '500 – 1100 hPa (±0.5 hPa)', valueAr: '500 – 1100 hPa بدقة ±0.5 hPa' },
      ],
    },
    {
      id: 'hygro_buoyancy_display',
      nameEn: 'High-Contrast Tri-Channel Display & Out-of-Spec Alarm Strobe',
      nameAr: 'الشاشة ثلاثية القنوات ومنظومة التنبيه عند الخروج عن الحدود',
      subtitleEn: 'Displays T, RH%, hPa & Dew Point simultaneously for quick audit check',
      subtitleAr: 'تعرض الحرارة والرطوبة والضغط ونقطة الندى بوضوح مع إنذار بصري',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Large backlit wide-angle LCD showing real-time Temperature (°C), Relative Humidity (%RH), Barometric Pressure (hPa), and computed Air Density / Dew Point, turning amber/red when limits drift.',
      descriptionAr:
        'شاشة رقمية واسعة الزاوية تعرض لحظياً درجة الحرارة والرطوبة النسبية والضغط الجوي ونقطة الندى مع إضاءة تحذيرية فورية عند تجاوز الحدود الدستورية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Wall/Bench Dual-Mount Cleanroom Housing',
          titleAr: 'هيكل قابل للتثبيت على الطاولة أو الجدار',
          contentEn:
            'Smooth easy-wipe ABS/polycarbonate bezel positioned near balance benches away from AC supply diffusers.',
          contentAr:
            'واجهة ملساء قابلة للمسح بالمطهرات توضع على ارتفاع النظر قرب الطاولات الرخامية.',
        },
      ],
      specifications: [
        { keyEn: 'Displayed Channels', keyAr: 'القيم المعروضة', valueEn: 'T (°C), RH (%), P (hPa), Dew Point & ρₐ', valueAr: 'T, RH%, P (hPa)، نقطة الندى، وكثافة الهواء' },
      ],
    },
    {
      id: 'hygro_air_density_logger',
      nameEn: '21 CFR Part 11 Audit Data Logger & OIML Air-Density Exporter',
      nameAr: 'مسجل البيانات الدستوري ومخرج كثافة الهواء لبرنامج الموازين',
      subtitleEn: 'Feeds real-time ρₐ directly into microbalance buoyancy correction',
      subtitleAr: 'يرسل قيمة كثافة الهواء تلقائياً لمعادلة تصحيح الطفو في الموازين',
      roleType: 'optional_config',
      visualKey: 'electronics',
      descriptionEn:
        'Internal circular audit memory (50,000+ records) with RS-232/Ethernet interface streaming live CIPM-2007 air density directly to microbalance terminals and LIMS audit logs.',
      descriptionAr:
        'ذاكرة تدقيق مشفرة تحفظ أكثر من 50,000 قراءة وتبث قيمة كثافة الهواء المحسوبة رقمياً نحو طرفيات الموازين الميكروية ونظام LIMS.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Traceable Air Buoyancy Correction Formula',
          titleAr: 'أهمية الربط الآلي في تصحيح الطفو',
          contentEn:
            'Correcting a 10 g water/solvent aliquot (ρ ≈ 1.0 g/cm³) against stainless OIML weights (8.0 g/cm³) shifts true mass by ~1.05 mg/g (0.105%)—larger than the entire USP <41> tolerance!',
          contentAr:
            'تُحدث دافعة الطفو الهوائي فرقاً قدره ~1.05 مغ لكل غرام عند وزن سائل أو ماء مقارنة بالأوزان الفولاذية؛ وهو ما يتجاوز كامل سماحية USP <41> إن لم يُصحح!',
        },
      ],
      specifications: [
        { keyEn: 'Data Memory', keyAr: 'سعة الذاكرة', valueEn: '≥ 50,000 timestamped T/RH/P points', valueAr: 'أكثر من 50,000 نقطة مؤرخة' },
      ],
    },
  ],
  structuralHotspots: [],
};

// -----------------------------------------------------------------------------
// 6. PEM H₂ / PSA N₂ / CATALYTIC ZERO-AIR GAS GENERATOR STACK (CH-CHR-05)
// -----------------------------------------------------------------------------
export const GENERIC_GAS_GENERATOR_DATA: Instrument = {
  id: 'generic_gas_generator',
  nameEn: 'PEM Hydrogen, PSA Nitrogen & Catalytic Zero-Air Gas Generator System',
  nameAr: 'مولد غاز الهيدروجين والنيتروجين والهواء الصفري (H₂ / N₂ / Zero-Air Gas Generator Stack)',
  techniqueEn: 'PEM Water Electrolysis + Carbon Molecular Sieve PSA + Catalytic Hydrocarbon Oxidation',
  techniqueAr: 'التحليل الكهربائي بغشاء PEM + الامتزاز متغير الضغط PSA + الأكسدة الحفازية',
  taglineEn: 'H₂ 99.99999% (PEM) • N₂ 99.9995% (PSA) • Zero-Air < 0.05 ppm THC • GC-FID & LC-MS',
  taglineAr: 'هيدروجين 99.99999% • نيتروجين 99.9995% • هواء صفري < 0.05 ppm • آمن لـ GC-FID و LC-MS',
  descriptionEn:
    'Point-of-use laboratory gas generation tower stack installed directly inside the Chromatography Suite (CH-ROOM-06) to supply ultra-high-purity fuel/carrier Hydrogen (99.99999%), PSA Nitrogen (99.9995%), and hydrocarbon-free Zero Air (< 0.05 ppm THC) for GC-FID, GC-MS, and LC-MS/MS instruments. Eliminates hazardous high-pressure 200-bar H₂ cylinders inside clean QC wings: the PEM electrolyzer splits Type I/II deionized water on demand storing < 50 mL internal gas volume and automatically shutting down upon minute downstream flow leaks. Ensures rock-steady GC-FID baselines and eliminates cylinder change-out downtime.',
  descriptionAr:
    'منظومة توليد غازات عالية النقاوة في نقطة الاستخدام تُركب مباشرة في جناح الكروماتوغرافيا (الغرفة 06) لتزويد أجهزة GC-FID و GC-MS و LC-MS بغاز الهيدروجين (نقاوة 99.99999%) والنيتروجين (99.9995%) والهواء الصفري الخالي من الهيدروكربونات (< 0.05 ppm THC). تستبدل هذه المنظومة أسطوانات الهيدروجين المضغوطة الخطرة (200 bar) بأمان تام، إذ تولد الهيدروجين لحظياً بالتحليل الكهربائي للماء منزوع الأيونات بحجم غاز مخزن لا يتجاوز 50 مل وبحماية فصل تلقائي فوري عند استشعار أي تسرب في التمديدات، مما يحافظ على استقرار خط أساس GC دون انقطاع.',
  workflowStepsEn: [
    'Check Deionized Water Reservoir Quality: Fill the PEM hydrogen module exclusively with Type I/II ASTM deionized water (< 1 µS/cm) to prevent platinum membrane poisoning.',
    'Confirm Compressed Air Inlet & Auto-Drain Traps: Verify oil-free compressor feed pressure (7–8 bar) and clean pre-filters feeding the PSA N₂ and Zero-Air towers.',
    'Allow Catalytic Zero-Air Oven Warm-Up: Wait until the Pt/Pd catalyst bed reaches 350–400 °C so trace methane and ambient hydrocarbons oxidize completely (< 0.05 ppm THC).',
    'Verify Outlet Pressure & Purity Lock LEDs: Check HMI pressures (H₂ 4.0 bar, N₂ 5.5 bar, Zero-Air 4.5 bar) before igniting GC-FID flame jets.',
    'Replace Desiccant & Water Cartridges on Schedule: Monitor internal deionizer resin and moisture-trap sight glasses to keep outlet dew point < −70 °C.',
  ],
  workflowStepsAr: [
    'التأكد من نقاوة الماء منزوع الأيونات: تعبئة خزان مولد الهيدروجين حصراً بماء فائق النقاوة (< 1 µS/cm) لحماية غشاء البلاتين PEM من التلف.',
    'فحص ضغط الهواء المضغوط ومصائد التكثف: التأكد من تغذية هواء خالٍ من الزيت (7–8 bar) وسلامة فلاتر الفصل الأولية لمولدي النيتروجين والهواء الصفري.',
    'تسخين المفاعل الحفازي للهواء الصفري: انتظار وصول فرن البلاتين/البلاديوم إلى 350–400 °C لأكسدة الميثان والهيدروكربونات إلى < 0.05 ppm.',
    'مراقبة ضغوط المخارج ومؤشرات النقاوة: التحقق من استقرار ضغط المخارج (H₂ 4.0 bar، N₂ 5.5 bar، Zero-Air 4.5 bar) قبل إشعال كاشف GC-FID.',
    'الصيانة الدورية لراتنج التبادل والمجففات: مراقبة خراطيش إزالة الأيونات وأعمدة التجفيف لضمان نقطة ندى دون −70 °C.',
  ],
  components: [
    {
      id: 'gasgen_pem_h2_cell',
      nameEn: 'Proton Exchange Membrane (PEM) Electrolytic H₂ Cell (99.99999%)',
      nameAr: 'خلية التحليل الكهربائي بغشاء البروتون PEM لإنتاج الهيدروجين',
      subtitleEn: 'Splits pure deionized water into zero-oxygen H₂ carrier/FID fuel on demand',
      subtitleAr: 'تفصل الماء النقي كهربائياً لتوليد هيدروجين نقي عند الطلب دون تخزين خطير',
      roleType: 'core',
      visualKey: 'cell',
      descriptionEn:
        'Solid polymer electrolyte Nafion membrane coated with platinum/iridium electrodes operating without caustic KOH electrolyte. Generates ultra-pure H₂ cleanly at the cathode while safely venting byproduct O₂ outside the stack.',
      descriptionAr:
        'غشاء بوليمري صلب (Nafion PEM) مطلي بأقطاب البلاتين والإيريديوم يعمل بالماء المقطر فقط دون هيدروكسيد البوتاسيوم الكاوي؛ ينتج الهيدروجين النقي في المهبط ويطرد الأكسجين بأمان إلى الخارج.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Inherent Safety vs 200-Bar H₂ Cylinders',
          titleAr: 'أمان مطلق مقارنة بأسطوانات 200 بار',
          contentEn:
            'Stores < 50 mL total hydrogen at operating pressure—well below room explosion threshold—with automatic leak-shutoff if flow spikes above method setpoint.',
          contentAr:
            'الحجم الغازي الداخلي أقل من 50 مل فقط مقارنة بآلاف اللترات في الأسطوانة، مع إغلاق أوتوماتيكي فوري عند أي كسر في أنبوب GC.',
        },
        {
          id: 'materials',
          titleEn: 'PFSA Nafion Membrane, Titanium Flow Plates & Pt/Ir Catalysts',
          titleAr: 'غشاء Nafion وصفائح تيتانيوم ومحفزات بلاتين/إيريديوم',
          contentEn:
            'Sintered titanium porous transport layers resist anodic oxidation indefinitely as long as feed water conductivity stays < 1.0 µS/cm.',
          contentAr:
            'صفائح التيتانيوم المسامية تمنع التآكل الكهربائي شريطة التغذية بماء توصيليته < 1.0 µS/cm.',
        },
      ],
      specifications: [
        { keyEn: 'Hydrogen Purity & Dew Point', keyAr: 'نقاوة الهيدروجين ونقطة الندى', valueEn: '99.99999% (UHP 7.0), Dew point < −75 °C', valueAr: '99.99999% ونقطة ندى < −75 °C' },
        { keyEn: 'Outlet Pressure & Flow', keyAr: 'الضغط ومعدل التدفق', valueEn: '0.5 – 11.0 bar; 160 – 600 mL/min', valueAr: '0.5 – 11.0 bar حتى 600 مل/دقيقة' },
      ],
    },
    {
      id: 'gasgen_psa_n2_sieves',
      nameEn: 'Dual-Tower Carbon Molecular Sieve PSA Nitrogen Generator',
      nameAr: 'مولد النيتروجين ثنائي الأعمدة بتقنية الامتزاز متغير الضغط (PSA)',
      subtitleEn: 'Alternates pressurized adsorption/purge towers for continuous 99.9995% N₂',
      subtitleAr: 'يتناوب بين برجَي المناخل الكربونية لإنتاج نيتروجين نقي مستمر',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'Twin anodized aluminum vessels packed with precision Carbon Molecular Sieve (CMS) granules selectively adsorbing O₂, CO₂, and water molecules under 7 bar compression while allowing pure N₂ to permeate continuously to GC make-up and LC-MS nebulizer lines.',
      descriptionAr:
        'برجان من الألمنيوم محشوان بمناخل جزيئية كربونية (CMS) تمتص جزيئات الأكسجين وثاني أكسيد الكربون وبخار الماء انتقائياً تحت الضغط، وتمرر النيتروجين النقي المستمر إلى أجهزة GC و LC-MS وتبخير العينات.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Carbon Molecular Sieve (CMS) & 316L Switching Manifold',
          titleAr: 'مناخل كربونية مسامية وصمامات تبديل فولاذية',
          contentEn:
            'Uniform sub-nanometer CMS pores exploit kinetic molecular diffusion differences between O₂ (3.46 Å) and N₂ (3.64 Å) under cyclic pressure swings.',
          contentAr:
            'تستغل المناخل الكربونية فرق الحجم والانتشار الحركي الدقيق بين جزيء الأكسجين والنيتروجين لفصلهما بنقاوة تحليلية.',
        },
      ],
      specifications: [
        { keyEn: 'Nitrogen Purity (Make-up / Carrier)', keyAr: 'نقاوة النيتروجين', valueEn: '99.9995% (≤ 5 ppm O₂) for GC-FID/ECD', valueAr: '99.9995% (≤ 5 ppm O₂) لكواشف GC' },
      ],
    },
    {
      id: 'gasgen_zero_air_catalyst',
      nameEn: 'Heated Pt/Pd Catalytic Hydrocarbon Cracker (Zero-Air < 0.05 ppm THC)',
      nameAr: 'المفاعل الحفازي الساخن بالبلاتين لإنتاج الهواء الصفري (Zero-Air)',
      subtitleEn: 'Oxidizes trace VOCs & methane yielding ultra-flat FID flame baseline',
      subtitleAr: 'يؤكسد الهيدروكربونات والميثان لتوفير خط أساس مستقر تماماً لكاشف FID',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'High-temperature (350–400 °C) stainless-steel oxidation reactor packed with Platinum-Palladium alumina pellets converting ambient hydrocarbons and CO in compressed air completely into benign trace H₂O/CO₂ (< 0.05 ppm residual THC).',
      descriptionAr:
        'مفاعل تسخين عند 350–400 °C مملوء بكريات البلاتين/البلاديوم على الألومينا، يحرق أي آثار للميثان والأبخرة العضوية في الهواء المضغوط لتقليص الضوضاء القاعدية في كاشف اللهب FID إلى الحد الأدنى.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Eliminating FID Baseline Drift & Ghost Noise',
          titleAr: 'إزالة ضوضاء خط الأساس في كاشف FID',
          contentEn:
            'Laboratory room air frequently carries 2–5 ppm of volatile solvents; catalytic oxidation strips >99% of hydrocarbons so FID standing current stays near zero.',
          contentAr:
            'يحتوي هواء المخبر عادةً على أبخرة مذيبات ترفع ضوضاء كاشف اللهب FID؛ ويزيلها المحفز البلاتيني بنسبة تتجاوز 99%.',
        },
      ],
      specifications: [
        { keyEn: 'Residual Hydrocarbons (THC)', keyAr: 'الهيدروكربونات المتبقية', valueEn: '< 0.05 ppm (as Methane)', valueAr: 'أقل من 0.05 جزء بالمليون (THC)' },
      ],
    },
    {
      id: 'gasgen_moisture_desiccant',
      nameEn: 'Nafion / Self-Regenerating Desiccant Dryer & Sub-Micron Coalescing Traps',
      nameAr: 'مجفف الغاز ذاتي التجديد ومصائد الرطوبة والزيت 0.01 µm',
      subtitleEn: 'Protects expensive capillary GC columns from oxygen & water stripping',
      subtitleAr: 'تحمي الأعمدة الشعرية المكلفة لـ GC من الأكسدة وتلف الطور الثابت',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'Two-stage coalescing oil filter plus self-regenerating PSA molecular sieve / Nafion membrane dryers dropping gas dew point below −75 °C so GC stationary phases never suffer hydrolytic bleed.',
      descriptionAr:
        'مرشحات تكتل دقيقة (0.01 µm) مع أعمدة تجفيف ذاتية التجديد أو غشاء Nafion تخفض نقطة الندى إلى دون −75 °C لحماية الطور الثابت في أعمدة الكروماتوغرافيا الغازية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Borosilicate 0.01 µm Filter & Pressure-Swing Sieve Dryer',
          titleAr: 'مرشح ألياف دقيقة 0.01 µm ومجفف مناخل جزيئية',
          contentEn:
            'Continuous dry-gas back-purge sweeps trapped moisture safely out of the off-line column without manual oven baking.',
          contentAr:
            'عملية شطف عكسية آلية تزيل الرطوبة المحبوسة دون حاجة لاستبدال الخرطوشة كل أسبوع.',
        },
      ],
      specifications: [
        { keyEn: 'Particulate Filtration', keyAr: 'درجة الترشيح', valueEn: '0.01 µm coalescing + sterile PTFE final', valueAr: 'ترشيح حتى 0.01 ميكرومتر' },
      ],
    },
    {
      id: 'gasgen_pressure_safety_manifold',
      nameEn: 'Automatic Leak-Shutoff Solenoid Manifold, DI Cartridge & Touch HMI',
      nameAr: 'موزع الصمامات المانع للتسرب وخرطوشة تنقية الماء وشاشة اللمس',
      subtitleEn: 'Monitors flow demand, cell conductivity, and line integrity continuously',
      subtitleAr: 'يراقب استهلاك الغاز وتوصيلية الماء ويوقف الإنتاج فوراً عند التسرب',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Modular touchscreen HMI monitoring cell voltage, feedwater resistivity, delivery pressure, and automated leak detection across 316L brass-free stainless delivery manifolds.',
      descriptionAr:
        'شاشة تحكم لمسية تراقب جهد الخلية، توصيلية ماء التغذية، ضغوط المخارج، وحماية الكشف التلقائي عن التسرب على شبكة أنابيب 316L النظيفة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Pre-Cleaned 316L Stainless Piping & Brass Back-Pressure Regulators',
          titleAr: 'تمديدات 316L نظيفة ومنظمات ضغط دقيقة',
          contentEn:
            'Includes dual-stage internal pressure regulators and 4-20 mA / RS-485 telemetry alarms.',
          contentAr:
            'تضم منظمات ضغط مزدوجة ومخارج إنذار رقمية للربط بنظام مراقبة المختبر.',
        },
      ],
      specifications: [
        { keyEn: 'Auto-Shutoff Threshold', keyAr: 'عتبة إغلاق التسرب', valueEn: 'Trips < 2 s if flow exceeds 110% max rating', valueAr: 'فصل آلي خلال ثانيتين عند التسرب أو هبوط الضغط' },
      ],
    },
  ],
  structuralHotspots: [],
};
