import { Instrument } from '../types/models';

export const GENERIC_TEXTURE_ANALYZER_DATA: Instrument = {
  id: 'generic_texture_analyzer',
  nameEn: 'Food & Gel Texture Profile Analyzer (TPA / Bloom Strength — ISO 11036)',
  nameAr: 'محلل القوام الغذائي والصلابة الجيلاتينية (Texture Profile Analyzer — ISO 11036)',
  techniqueEn: 'Single-Column Precision Load-Cell Compression, Tension & Puncturing Mechanics',
  techniqueAr: 'الاختبار الميكانيكي أحادي العمود لقوام الأغذية (الصلابة، المرونة، التماسك، قوة بلوم)',
  taglineEn:
    'Automated force-distance-time profiling (0.5 g – 50 kg load cell) for bread crumb springiness, gelatin Bloom, meat shear & cheese spreadability',
  taglineAr:
    'رسم منحنيات القوة-الزمن-المسافة لتحليل طراوة المخبوزات، قوة هلام الجيلاتين (Bloom)، هشاشة البسكويت، وقابلية فرد الأجبان',
  descriptionEn:
    'A high-resolution mechanical texture workstation featuring an ultra-rigid ball-screw linear actuator (0.01–40 mm/s), interchangeable NIST-calibrated S-beam load cells (5 kg / 50 kg capacity with 0.1 g resolution), modular cylindrical acrylic/stainless TPA probes, Warner-Bratzler shear blades, and Bloom plungers operating over a slotted heavy slotted platform to quantify Hardness, Cohesiveness, Springiness, Chewiness, and Fracture Force.',
  descriptionAr:
    'محطة ميكانيكية عالية الدقة لقياس القوام الفيزيائي للأغذية والهلاميات الدوائية: تضم عمود قيادة خطي بالبرغي الكروي (0.01–40 mm/s) مزوداً بخلية حمل معايرة (50 N / 500 N بدقة 0.1 g) مع مجسات TPA أسطوانية وشفرات Warner-Bratzler ومكبس Bloom فوق منصة تثبيت مثقوبة لرسم دورات الضغط المزدوج وحساب الصلابة، التماسك، المرونة، القابلية للمضغ وقوة الكسر.',
  workflowStepsEn: [
    'Mount the method-specific probe (e.g., 36 mm cylindrical AACC 74-09 probe, 12.7 mm Bloom AOAC plunger, or Warner-Bratzler V-blade) and perform auto-zero load cell tare.',
    'Center the conditioned food sample (bread slice, gelatin jar at 10.0 °C, cheese block, or extruded snack) directly beneath the probe on the heavy slotted platform.',
    'Run the programmed double-bite Texture Profile Analysis (TPA) compression cycle (typically 40% strain at 1.0–1.7 mm/s with 5 s recovery delay).',
    'Inspect the real-time Force (g/N) vs. Time/Distance curve to extract Peak Force (Hardness 1 & 2), Area ratio (Cohesiveness A₂/A₁), Springiness, and Bloom Strength.',
  ],
  workflowStepsAr: [
    'تركيب المجس المناسب للاختبار (مكبس أسطواني 36 مم للمخبوزات AACC 74-09، أو مكبس 12.7 مم لقوة Bloom، أو شفرة تقطيع) وتصفير خلية الحمل.',
    'وضع العينة الغذائية المكيّفة حرارياً (لب الخبز، الجيلاتين المبرد عند 10.0 °C، الجبن أو الشيبس) بمركز المنصة السفلية المثقوبة.',
    'تشغيل دورة الضغط المزدوج المبرمجة TPA (انضغاط 40% بسرعة 1.0–1.7 mm/s مع فاصل ارتداد 5 ثوانٍ بين الضغطتين).',
    'تحليل منحنى القوة مقابل الزمن لاستخراج الصلابة القصوى (Hardness)، التماسك (A₂/A₁)، المرونة (Springiness)، وقوة الجيلاتين بوحدة Bloom.',
  ],
  components: [
    {
      id: 'texture_drive_column',
      nameEn: 'Rigid Ball-Screw Linear Actuator & Crosshead Tower',
      nameAr: 'عمود القيادة الخطي فائق الصلابة ورأس الحركة العمودي',
      subtitleEn:
        'Zero-backlash stepper/servo ball-screw drive with 0.001 mm positional repeatability and 0.01–40 mm/s test speed.',
      subtitleAr:
        'ميكانيكية برغي كروي خالية من الفراغ الميكانيكي تتحرك بدقة موضعية 0.001 mm وسرعة مضبوطة.',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'A machined anodized-aluminum extrusion column minimizes frame compliance during high-force snack fracturing and extruded pasta snap tests, ensuring true sample strain measurement without cantilever deflection.',
      descriptionAr:
        'عمود قيادة مصمت من الألمنيوم المؤكسد يمنع أي انحناء مرن للإطار عند قياس الأطعمة القاسية والصلبة، مما يضمن دقة مسافة الانضغاط حتى جزء من الميكرومتر.',
      technicalSpecs: {
        positionAccuracy: '±0.001 mm Optical Encoder Feedback',
        speedRange: '0.01 – 40.0 mm/s (±0.1% Speed Stability)',
        travelStroke: '300 – 450 mm Vertical Crosshead Travel',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Frame Stiffness & True Distance Strain Accuracy',
          titleAr: 'صلابة الإطار ودقة حساب الانضغاط الحقيقي',
          contentEn:
            'Because food crispness and gel rupture occur over fractions of a millimeter, minimal frame compliance prevents artificial deformation error in modulus and Bloom slope calculations.',
          contentAr:
            'تتحدد قرمشة المخبوزات ونقطة انكسار الجيلاتين خلال أجزاء من المليمتر؛ لذا تمنع صلابة العمود أي انحراف حسابي في منحنى الإجهاد.',
        },
      ],
    },
    {
      id: 'texture_load_cell_probe',
      nameEn: 'NIST-Traceable S-Beam Load Cell & Modular TPA Probes',
      nameAr: 'خلية الحمل الدقيقة (Load Cell) ومجموعة مجسات القوام المعيارية',
      subtitleEn:
        'Interchangeable 5 N / 50 N / 500 N strain-gauge transducers with magnetic overload guard and 2,000 Hz sampling.',
      subtitleAr:
        'محسّسات إجهاد معايرة (5 kg / 50 kg) بدقة 0.1 g مع حماية ميكانيكية من الحمل الزائد وأخذ عينات 2000 Hz.',
      roleType: 'core',
      visualKey: 'injector',
      descriptionEn:
        'Quick-swap S-beam load cells house full Wheatstone-bridge foil strain gauges capturing crispness micro-peaks in crackers and biscuits at 2,000 samples/sec alongside soft-cheese penetration or Bloom gel tests.',
      descriptionAr:
        'خلية حمل قابلة للتبديل السريع تلتقط الانهيارات المجهرية المتتابعة في المقرمشات والبسكويت بمعدل 2000 قراءة/ثانية إضافة لاختبارات النعومة والالتصاق.',
      technicalSpecs: {
        capacities: '5 N, 50 N (5 kg), 500 N (50 kg) Plug-and-Play',
        forceResolution: '0.1 g (0.001 N) on 5 kg Cell',
        acquisitionRate: 'Up to 2,000 Hz Crispness Peak Capture',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'High-Frequency Fracture Detection for Crisp Foods',
          titleAr: 'التقاط ذرى التهشم السريع للمنتجات المقرمشة',
          contentEn:
            'Biscuits, potato chips, and breakfast cereals produce dozens of brittle fracture drops within 0.5 seconds; 2,000 Hz telemetry resolves every micro-fracture event for objective crunchiness indexing.',
          contentAr:
            'تُصدر البسكويت والرقائق عشرات الانهيارات الهشة خلال نصف ثانية؛ ويسجل التردد 2000 Hz كل قمة كسر لاحتساب مؤشر القرمشة بدقة.',
        },
      ],
    },
    {
      id: 'texture_slotted_stage',
      nameEn: 'Heavy Anodized Base & Universal Slotted Sample Fixture Bed',
      nameAr: 'القاعدة الثقيلة ومنصة تثبيت العينات والمجسات المثقوبة',
      subtitleEn:
        'Precision-bored stainless/aluminum platform supporting Kramer shear cells, 3-point bend rigs, and Bloom bottles.',
      subtitleAr:
        'منصة متينة متعددة الفتحات لتثبيت فكوك التقطيع (Warner-Bratzler)، حوامل الثني الثلاثي وعبوات الـ Bloom.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Houses a recessed T-slot/radial bolt matrix centered beneath the crosshead axis, equipped with a removable juice/crumb drip catch tray for wet meat shear, canned fruit firmness, and dough extensibility testing.',
      descriptionAr:
        'قاعدة مزودة بشبكة تثبيت قياسية وصينية تجميع للسوائل والفتات لاختبارات قص اللحوم، صلابة الفواكه المعلبة، ومطاطية العجين.',
      technicalSpecs: {
        fixturesSupported: '3-Point Bend, Warner-Bratzler, Ottowa Cell, Bloom Jar',
        dripProtection: 'Sealed Stainless Drain Tray + Splash Collar',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Centric Alignment Under Uniaxial Compression',
          titleAr: 'التمحور المركزي وتفادي قوى القص الجانبية',
          contentEn:
            'Positive dowel alignment ensures symmetrical probe contact with gelatin Bloom jars (AOAC 948.21) and flat cylinder bread crumb cores (AACC 74-09).',
          contentAr:
            'يضمن التثبيت بالخابور الدليلي نزول المكبس عمودياً بدقة في منتصف عبوة الجيلاتين (AOAC) أو لب الخبز (AACC 74-09).',
        },
      ],
    },
    {
      id: 'texture_tpa_telemetry',
      nameEn: 'Force-Distance-Time TPA Curve Engine & Sensory Correlator',
      nameAr: 'وحدة تحليل منحنيات TPA المزدوجة والربط الحسي للصناعات الغذائية',
      subtitleEn:
        'Real-time graphical integration computing Hardness, Springiness, Cohesiveness, Gumminess, Chewiness & Adhesiveness.',
      subtitleAr:
        'تكامل فوري لمساحات المنحنى لحساب الصلابة، المرونة، التماسك، اللدونة، القابلية للمضغ والالتصاق.',
      roleType: 'core',
      visualKey: 'data_system',
      descriptionEn:
        'Automatically partitions double-compression curves into Area 1 (A₁), Area 2 (A₂), negative adhesion area (A₃), and elastic recovery distance ratios, outputting batch pass/fail SPC limits to LIMS.',
      descriptionAr:
        'يفصل آلياً مساحات الضغط الأول (A₁) والثاني (A₂) ومساحة الالتصاق السالبة (A₃) مع حفظ حدود القبول لكل وصفة مخبوزات أو ألبان.',
      technicalSpecs: {
        tpaParameters: 'Hardness, Cohesiveness (A₂/A₁), Springiness, Chewiness',
        standardsLibrary: 'AACC 74-09 (Bread), GMIA Bloom, ISO 11036, ASTM D1384',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Translating Mechanical Plots to Human Mouthfeel',
          titleAr: 'ربط المنحنى الميكانيكي بالإحساس الحسي البشري',
          contentEn:
            'Double-bite compression mimics the first two molar chews: Fmax tracks initial bite hardness, A₂/A₁ measures structural cohesiveness, and Chewiness (Hardness × Cohesiveness × Springiness) correlates directly with trained sensory panels.',
          contentAr:
            'يحاكي الضغط المزدوج قضمتي الأسنان الأولى والثانية: تقيس Fmax صلابة العضّة، و A₂/A₁ التماسك البنيوي، مما يوفر بديلاً كمياً متسقاً للوحات التذوق الحسي.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_tex1',
      x: 0.48,
      y: 0.30,
      componentId: 'texture_drive_column',
      labelEn: 'Rigid Ball-Screw Linear Actuator Tower',
      labelAr: 'عمود القيادة الخطي بالبرغي الكروي',
      roleType: 'core',
    },
    {
      id: 'hs_tex2',
      x: 0.50,
      y: 0.50,
      componentId: 'texture_load_cell_probe',
      labelEn: 'S-Beam Load Cell & TPA Cylindrical Probe',
      labelAr: 'خلية الحمل الدقيقة ومجس الـ TPA',
      roleType: 'core',
    },
    {
      id: 'hs_tex3',
      x: 0.48,
      y: 0.72,
      componentId: 'texture_slotted_stage',
      labelEn: 'Heavy Base & Slotted Sample Platform',
      labelAr: 'القاعدة الثقيلة ومنصة العينة المثقوبة',
      roleType: 'core',
    },
    {
      id: 'hs_tex4',
      x: 0.78,
      y: 0.64,
      componentId: 'texture_tpa_telemetry',
      labelEn: 'Real-Time Force-Time TPA Analyzer Console',
      labelAr: 'شاشة تحليل منحنيات القوام الفورية TPA',
      roleType: 'core',
    },
  ],
};

export const GENERIC_RANCIMAT_STABILITY_DATA: Instrument = {
  id: 'generic_rancimat_stability',
  nameEn: 'Automated Oil & Fat Oxidative Stability Analyzer (Rancimat — AOCS Cd 12b-92)',
  nameAr: 'محلل الثبات التأكسدي للزيوت والدهون (Rancimat — AOCS Cd 12b-92 / ISO 6886)',
  techniqueEn: 'Accelerated Thermal Air Oxidation & Aqueous Conductometric Induction Time',
  techniqueAr: 'الأكسدة الحرارية المتسارعة بالهواء وقياس زمن الحث التوصيلي للزيوت والدهون',
  taglineEn:
    '8-position dual-zone heating block (50–220 °C) measuring Lipid Oxidation Induction Time (OSI) and shelf-life stability without toxic solvents',
  taglineAr:
    'جهاز بـ 8 قنوات مستقلة (50–220 °C) لتقدير زمن الحث التأكسدي (OSI) وتوقع صلاحية الزيوت النباتية والمكسرات والسمن',
  descriptionEn:
    'The industry-standard oxidative rancidity workstation compliant with AOCS Cd 12b-92, ISO 6886, and EN 14112 (for FAME biodiesel/edible oils). Up to eight lipid samples (2.5–3.0 g) are held inside dual-zone heated aluminum reaction blocks at 100–130 °C while dry filtered air (10–20 L/h) bubbles continuously through the oil, sweeping volatile secondary oxidation acids (predominantly formic acid) into deionized water cells monitored by platinum conductivity electrodes to pinpoint the Induction Period (IP / OSI).',
  descriptionAr:
    'الجهاز المرجعي المعتمد عالمياً (AOCS Cd 12b-92 و ISO 6886) لتقدير مدة صلاحية الزيوت النباتية والدهون والأغذية الغنية بالدهون دون كواشف عضوية: تُسخّن 8 عينات داخل كتلتين حراريتين مستقلتين (100–130 °C) مع تمرير تيار هواء جاف منقى (10–20 L/h) يجرف نواتج الأكسدة المتطايرة (وخاصة حمض الفورميك) إلى خلايا قياس مائية مزودة بأقطاب توصيل بلاتينية لرصد نقطة الانعطاف الحاد وتحديد زمن الحث التأكسدي (Induction Time / OSI).',
  workflowStepsEn: [
    'Weigh 2.50 g or 3.00 g of clear edible oil, extracted fat, or fat-rich food (nuts, chips, biscuits) into each clean glass reaction vessel.',
    'Fill the eight rear conductivity measuring vessels with 60 mL Type I deionized water and verify baseline cell conductivity (< 2.0 µS/cm).',
    'Insert reaction tubes into the preheated 110 °C or 120 °C aluminum block, connect disposable PTFE/glass air distribution manifolds, and confirm 20 L/h airflow.',
    'Wait for the conductivity curve to remain flat during induction and then climb steeply; the instrument second-derivative algorithm automatically reports the Induction Time (hours).',
  ],
  workflowStepsAr: [
    'وزن 2.50 g أو 3.00 g من الزيت الصافي أو الدهن المستخلص داخل أنابيب التفاعل الزجاجية النظيفة ووضع 60 mL ماء مقطر عالي النقاوة في أوعية القياس.',
    'التحقق من نقاوة الماء في خلايا التوصيل (توصيلية ابتدائية < 2.0 µS/cm) وتوصيل أنابيب نقل الهواء والغازات.',
    'إدخال أنابيب العينات في كتلة التسخين المضبوطة مسبقاً عند 110 °C أو 120 °C وتشغيل تدفق الهواء المضغوط المصفى بمعدل 20 L/h.',
    'متابعة ثبات التوصيلية الكهربائية ثم ارتفاعها المفاجئ نتيجة تشكّل الأحماض المتطايرة، حيث تحسب خوارزمية المشتقة الثانية زمن الحث التأكسدي OSI بالساعات.',
  ],
  components: [
    {
      id: 'rancimat_heating_block',
      nameEn: 'Dual-Zone 8-Position Anodized Heating Block & Air Manifold',
      nameAr: 'كتلتا التسخين الحراري المزدوجتان (8 مواضع) ومشعب الهواء الجاف',
      subtitleEn:
        'Two independent 4-channel Pt100-regulated blocks (50–220 °C) with digital mass-flow controllers (1–25 L/h).',
      subtitleAr:
        'منطقتا تسخين مستقلتان بـ 4 أنابيب لكل منهما (50–220 °C) مع منظمات تدفق هواء رقمية دقيقة 1–25 L/h.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Split dual-block architecture allows simultaneous multi-temperature Q10 accelerated shelf-life extrapolation (e.g., 100 °C + 120 °C on one chassis) while dry silica/charcoal traps scrub ambient moisture and organic vapors from incoming air.',
      descriptionAr:
        'تسمح الكتلتان المستقلتان بإجراء اختبارات درجات حرارة متعددة في وقت واحد لحساب عامل Q10 وتوقع العمر التخزيني عند 25 °C، مع تجفيف وتنقية الهواء الداخل.',
      technicalSpecs: {
        temperatureControl: '50 – 220 °C (±0.1 °C Stability, Dual Independent Zones)',
        airflowControl: '1 – 25 L/h Integrated Electronic Mass Flow per Channel',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Accelerated Shelf-Life Extrapolation via Q10 / Arrhenius',
          titleAr: 'توقع الصلاحية عند درجة حرارة التخزين عبر Q10',
          contentEn:
            'Running identical oil lots at 100, 110, 120, and 130 °C establishes the oxidation rate temperature factor (Q10 ≈ 2.0 per 10 °C), projecting room-temperature oxidative stability in months or years within a single working day.',
          contentAr:
            'بقياس زمن الحث عند 100 و 110 و 120 و 130 °C يُحسب معامل التسارع الحراري Q10 للتنبؤ بعمر الزيت في المتاجر خلال ساعات قليلة.',
        },
      ],
    },
    {
      id: 'rancimat_reaction_vessels',
      nameEn: 'Disposable Borosilicate Reaction Vessels & Vapor Carry-Over Caps',
      nameAr: 'أنابيب التفاعل الزجاجية وأغطية نقل الأبخرة المتطايرة',
      subtitleEn:
        'Single-use glass tubes preventing polymerized hydroperoxide cross-contamination between lipid batches.',
      subtitleAr:
        'أنابيب زجاجية قابلة للاستبدال تمنع تداخل بقايا الزيوت المتبلمرة المؤكسدة بين الفحوصات المتتالية.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Pre-cleaned borosilicate tubes eliminate aggressive chromic/alkali residue scrubbing of polymerized frying oils; trace peroxide remnants on reused glass catalyze premature oxidation and shorten induction time falsely.',
      descriptionAr:
        'تُجنّب الأنابيب الزجاجية الجديدة أثر التبلمر اللزج للزيوت المؤكسدة؛ إذ يؤدي بقاء أي أثر فوق أكسيد على الجدران لتسريع كاذب للأكسدة وتقصير زمن الثبات.',
      technicalSpecs: {
        sampleVolume: '2.50 – 3.00 g Neat Oil or Extracted Lipid / 5 g Solid Matrix',
        tubingPath: 'Chemically Inert PTFE & Borosilicate Dip Pipes',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Volatile Secondary Oxidation Capture (Formic Acid Trap)',
          titleAr: 'اصطياد النواتج الثانوية المتطايرة للأكسدة',
          contentEn:
            'Once natural tocopherol/polyphenol antioxidants deplete, lipid hydroperoxides cleave into volatile aldehydes and low-molecular-weight formic/acetic acids swept directly out of the heated oil by the sparging air stream.',
          contentAr:
            'فور استنفاد مضادات الأكسدة الطبيعية تنشطر فوق الأكاسيد إلى أحماض عضوية متطايرة (أهمها الفورميك) يجرفها تيار الهواء لخلية التوصيل.',
        },
      ],
    },
    {
      id: 'rancimat_conductivity_cells',
      nameEn: '8-Channel Platinum Conductivity Measuring Cells & DI Trap',
      nameAr: 'خلايا قياس التوصيلية الكهربائية الثمانية بالبلاتين',
      subtitleEn:
        'Platinum electrode pairs measuring ionic conductivity from 0–500 µS/cm inside sealed 60 mL water absorption vessels.',
      subtitleAr:
        'أقطاب بلاتينية في 60 mL ماء مقطر ترصد ارتفاع التوصيلية الأيونية فور انحلال حمض الفورميك المتطاير.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Eight borosilicate receiver vessels submerged with precision-spacing platinum sensor lids continuously monitor water conductance. As formic acid dissolves at the end of induction, conductance spikes sharply from ~1 µS/cm past 150 µS/cm.',
      descriptionAr:
        'ثمانية أوعية مملوءة بـ 60 mL ماء منزوع الأيونات تحتوي على أقطاب بلاتين تتابع التوصيلية التي ترتفع فجأة من ~1 إلى >150 µS/cm عند لحظة التزنخ.',
      technicalSpecs: {
        conductivityRange: '0 – 500 µS/cm (Resolution 0.01 µS/cm)',
        absorptionMedium: '60 mL Ultrapure Type I Water (< 2.0 µS/cm Initial)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Tangent Intersection & Second-Derivative Peak Endpoint',
          titleAr: 'تحديد نقطة الانعطاف الحاد بالمشتقة الثانية',
          contentEn:
            'Software fits baseline and exponential-rise tangents or computes the maximum of the second derivative d²κ/dt², providing unambiguous operator-free Induction Time precision (±1–2%).',
          contentAr:
            'تُحدد خوارزمية المشتقة الثانية d²κ/dt² لحظة انكسار المنحنى وتغير الميل بدقة ±1–2% دون تدخل شخصي من المحلل.',
        },
      ],
    },
    {
      id: 'rancimat_antioxidant_software',
      nameEn: 'Real-Time 8-Curve Induction Monitor & Antioxidant Efficacy Studio',
      nameAr: 'برمجية مراقبة المنحنيات الثمانية وتقييم كفاءة مضادات الأكسدة',
      subtitleEn:
        'Automated Induction Time (OSI), Stabilization Factor (F = IP_antiox / IP_ctrl), and AOCS Cd 12b-92 audit trail.',
      subtitleAr:
        'حساب زمن الحث التلقائي ومعامل حماية مضادات الأكسدة (Protection Factor) وسجلات الجودة ISO 17025.',
      roleType: 'core',
      visualKey: 'data_system',
      descriptionEn:
        'Overlays live conductivity traces across all 8 channels with automatic stop upon crossing Δκ thresholds, calculating Protection Factor ratios for BHT, rosemary extract, or mixed tocopherols.',
      descriptionAr:
        'يعرض المنحنيات الثمانية متراكبة للمقارنة المباشرة بين العينات الضابطة والمعاملة بمضادات الأكسدة (توكوفيرول، إكليل الجبل، BHT) ويوقف القناة تلقائياً بعد نقطة التزنخ.',
      technicalSpecs: {
        endpointMethods: 'AOCS Cd 12b-92 | ISO 6886 | EN 14112 | Manual Cutoff',
        outputs: 'Induction Time (h), Protection Factor (PF), Predicted Shelf-Life',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Antioxidant Screening & Biodiesel Oxidation Spec',
          titleAr: 'تقييم مضادات الأكسدة الغذائية والوقود الحيوي',
          contentEn:
            'Quantifies Antioxidant Protection Factor (PF = OSI_treated / OSI_blank) for edible oil stabilization and checks EN 14214 ≥ 8.0 hour stability on biodiesel methyl esters.',
          contentAr:
            'يحسب معامل الحماية لمضادات الأكسدة في الزيوت والمقرمشات، كما يوثق مطابقة ثبات وقود الديزل الحيوي (EN 14214 ≥ 8 ساعات).',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_ran1',
      x: 0.36,
      y: 0.44,
      componentId: 'rancimat_heating_block',
      labelEn: 'Dual-Zone Heated Reaction Block (110–130 °C)',
      labelAr: 'كتلة التسخين المزدوجة ذات الـ 8 مواضع',
      roleType: 'core',
    },
    {
      id: 'hs_ran2',
      x: 0.36,
      y: 0.28,
      componentId: 'rancimat_reaction_vessels',
      labelEn: 'Oil Reaction Tubes & Air Manifold',
      labelAr: 'أنابيب الزيت الزجاجية وتغذية الهواء',
      roleType: 'core',
    },
    {
      id: 'hs_ran3',
      x: 0.68,
      y: 0.42,
      componentId: 'rancimat_conductivity_cells',
      labelEn: '8 Platinum Conductivity Measuring Cells',
      labelAr: 'خلايا التوصيل الكهربائية بالماء المقطر',
      roleType: 'core',
    },
    {
      id: 'hs_ran4',
      x: 0.24,
      y: 0.72,
      componentId: 'rancimat_antioxidant_software',
      labelEn: 'OSI Curves & Protection Factor Telemetry',
      labelAr: 'وحدة منحنيات الثبات ومعامل الأكسدة OSI',
      roleType: 'core',
    },
  ],
};

export const GENERIC_FIBER_ANALYZER_DATA: Instrument = {
  id: 'generic_fiber_analyzer',
  nameEn: 'Automated Weende / Van Soest Crude & Detergent Fiber Analyzer (AOAC 978.10)',
  nameAr: 'محلل الألياف الغذائية الخام والمتعادلة (Weende / Van Soest — AOAC 978.10)',
  techniqueEn: 'Sequential Acid/Alkali Reflux Extraction & Sintered-Crucible Filtration',
  techniqueAr: 'الاستخلاص المتسلسل بالغلي الحمضي والقلوي والترشيح عبر بوتقات الزجاج المسامي',
  taglineEn:
    '6-position hot acid (H₂SO₄) & alkali (NaOH) reflux unit completing AOAC Weende Crude Fiber, Van Soest NDF & ADF proximate food/feed assays',
  taglineAr:
    'منظومة بـ 6 أعمدة غلي وتكثيف متسلسل (H₂SO₄ / NaOH) لتقدير الألياف الخام و NDF / ADF في الحبوب والأعلاف والأغذية',
  descriptionEn:
    'Completes the five-pillar Proximate Analysis suite (Moisture, Ash, Protein, Soxhlet Fat, and Crude/Detergent Fiber) in compliance with AOAC 978.10, ISO 5498, and Van Soest forage/food fiber protocols. Six borosilicate extraction columns clamp sintered-glass P2 crucibles between radiant ceramic-infrared heaters and upper water condensers, enabling sealed sequential hot 1.25% H₂SO₄ digestion, boiling DI rinsing, 1.25% NaOH digestion, and acetone washing without manual sample transfer.',
  descriptionAr:
    'يكمّل منظومة التحليل التقريبي الخماسي للغذاء والأعلاف (الرطوبة، الرماد، البروتين، الدهون، والألياف) وفق AOAC 978.10 و ISO 5498 وطريقة Van Soest للألياف النسيجية: تضم المنظومة 6 مواضع تسخين وإغلاق هوائي متزامن لبوتقات زجاجية مسامية P2 تحت مكثفات مائية علوية، لإجراء الهضم المتعاقب بحمض الكبريتيك 1.25% ثم هيدروكسيد الصوديوم 1.25% فالغسل بالماء المغلي والأسيتون آلياً دون نقل العينة.',
  workflowStepsEn: [
    'Weigh 1.00 g defatted, dried sample into pre-ashed sintered-glass crucibles (porosity P2, 40–100 µm) and clamp under the six condenser columns.',
    'Dispense preheated 1.25% H₂SO₄ (150 mL) plus n-octanol antifoam, bring rapidly to boiling via infrared elements, and reflux for exactly 30 minutes.',
    'Engage vacuum suction with reverse air-pulse declogging to drain acid, wash three times with boiling deionized water, and repeat 30-min reflux with preheated 1.25% NaOH.',
    'Drain, rinse with cold acetone to remove residual lipids, dry crucibles at 130 °C for 2 h (Mass W₁), ash at 550 °C for 2 h (Mass W₂), and compute % Crude Fiber = [(W₁ − W₂)/W₀] × 100.',
  ],
  workflowStepsAr: [
    'وزن 1.00 g من العينة الجافة منزوعة الدهن داخل بوتقات الزجاج المسامي (P2) وتثبيتها بإحكام أسفل أعمدة التكثيف الستة.',
    'تعبئة 150 mL من حمض الكبريتيك 1.25% المسخن مسبقاً مع قطرة مانع رغوة، وتشغيل الغلي والتكثيف الارتجاعي لمدة 30 دقيقة.',
    'شفط الحمض بالتفريغ مع نبض هوائي عكسي لمنع انسداد المسام، الغسل 3 مرات بالماء الساخن، ثم الغلي 30 دقيقة بـ NaOH 1.25%.',
    'الشطف النهائي بالأسيتون وتجفيف البوتقات عند 130 °C (الوزن W₁) ثم ترميدها عند 550 °C في فرن الكلس (W₂) لحساب نسبة الألياف الخام.',
  ],
  components: [
    {
      id: 'fiber_reflux_columns',
      nameEn: '6-Position Borosilicate Reflux Columns & P2 Sintered Crucibles',
      nameAr: 'ستة أعمدة غلي وتكثيف ارتجاعي وبوتقات الزجاج المسامي P2',
      subtitleEn:
        'Viton/PTFE lever-cam sealed extraction wells integrating water condensers and 40–100 µm glass frit crucibles.',
      subtitleAr:
        'ست قنوات مزودة بمكثفات مائية وحلقات إحكام PTFE تغلق مباشرة على بوتقات التلبيد P2.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Each glass column seals tightly around a fritted P2 glass crucible allowing direct solvent heating, reflux condensing without moisture loss, and vacuum filtration in situ — eliminating sample transfer losses inherent to manual muslin filtration.',
      descriptionAr:
        'تغلف كل أنبوبة زجاجية البوتقة المسامية بإحكام لإتمام الغلي والترشيح والتجفيف والترميد داخل البوتقة نفسها دون فقدان أي ألياف أثناء النقل.',
      technicalSpecs: {
        capacity: '6 Parallel Samples (36–42 Tests / Day Capacity)',
        cruciblePorosity: 'Borosilicate Sintered Disc P2 (40 – 100 µm)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'In-Crucible Digestion-to-Muffle Continuity',
          titleAr: 'التكامل من الهضم الرطب إلى فرن الترميد',
          contentEn:
            'Because the sample stays inside its P2 glass crucible from initial weighing through acid/alkali washing, drying at 130 °C, and 550 °C muffle ashing, zero fiber strands are lost on filter cloth.',
          contentAr:
            'تبقى العينة داخل البوتقة الزجاجية نفسها من الوزن الأولي وحتى الترميد على 550 °C، مما يلغي أخطاء ترشيح القماش اليدوي.',
        },
      ],
    },
    {
      id: 'fiber_reagent_doser',
      nameEn: 'Rear Preheated H₂SO₄, NaOH & DI Water Closed Manifold',
      nameAr: 'خزانات الكواشف الساخنة الخلفية ومضخات الضخ المغلقة',
      subtitleEn:
        'Integrated boiler tanks pre-heating acid, alkali, and rinse water prior to rapid 2-minute boil onset.',
      subtitleAr:
        'سخانات مسبقة لمحاليل الحامض والقاعدة والماء المقطر لتفادي ملامسة المحلل للمحاليل الكاوية الحارة.',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'External chemical reservoirs sit behind a safety splash barrier, pre-warming 1.25% H₂SO₄, 1.25% NaOH, NDF/ADF Van Soest detergents, and rinse water so reflux time starts consistently across all 6 columns without hot reagent pouring.',
      descriptionAr:
        'تتسخن محاليل الحمض والقلوي والماء المغلي في خزانات خلفية معزولة وتُضخ عبر صمامات مقاومة للتآكل مباشرة إلى الأعمدة دون سكب يدوي.',
      technicalSpecs: {
        reagentPaths: '3+ Separate PTFE Pumps (Acid, Alkali/Detergent, Hot DI)',
        boilRecovery: '< 2 Minutes to Full Reflux with Preheated Reagents',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Safe Closed-System Acid & Alkali Handling',
          titleAr: 'أمان تام عند التعامل مع الحمض والقاعدة المغلية',
          contentEn:
            'Eliminates open-beaker acid/caustic boiling and spills; spent hot acid and base drain safely through PTFE manifold valves directly to neutralized waste carboys.',
          contentAr:
            'يلغي الحاجة لغلي الكؤوس المفتوحة أو نقل الأحماض الساخنة يدوياً، مع تصريف مغلق إلى خزانات التعادل.',
        },
      ],
    },
    {
      id: 'fiber_vacuum_airpulse',
      nameEn: 'Automated Vacuum Filtration & Reverse Air-Pulse Unblocker',
      nameAr: 'وحدة التفريغ الآلي ونبض الهواء العكسي لفك انسداد المسام',
      subtitleEn:
        'Dual air/vacuum solenoid manifold breaking starch/protein gel blinding on sintered crucible frits.',
      subtitleAr:
        'منظومة صمامات هوائية عكسية تدفع فقاعات هواء من الأسفل لتفتيت الكتلة الهلامية السادّة للفلتر.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Gelatinized starches in cereal or bakery foods rapidly clog P2 sintered frits under vacuum. A reverse compressed-air burst gently lifts the filter cake into suspension between boiling water washes, slashing filtration times from 45 min to under 2 min.',
      descriptionAr:
        'تسد النشويات والبروتينات المتجلتنة مسام الزجاج عند الترشيح؛ يطلق الجهاز نبضة هواء عكسية لطيفة من الأسفل تفك الكعكة المترسبة وتختصر الترشيح لأقل من دقيقتين.',
      technicalSpecs: {
        reversePulse: 'Upward Compressed Air Agitation + Individual Valve Shutoff',
        vacuumDraw: 'PTFE Aspirator / Diaphragm Vacuum Pump (-65 kPa)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Solving Gel-Cake Clogging in Starch-Rich Foods',
          titleAr: 'التغلب على انسداد المرشحات في الحبوب الغنية بالنشا',
          contentEn:
            'Upward air pulses prevent sticky starch-protein cakes from sealing the glass frit, guaranteeing repeatable alkaline extraction and complete residual detergent washing.',
          contentAr:
            'تمنع النبضات الهوائية الصاعدة تشكّل طبقة عازلة فوق الفلتر الزجاجي، مما يضمن غسلاً كاملاً لبقايا المنظف والقلوي.',
        },
      ],
    },
    {
      id: 'fiber_ash_calculator',
      nameEn: 'Sequential Timer Controller & Ash-Corrected Proximate Engine',
      nameAr: 'لوحة التحكم بالتسلسل الزمني وحساب الألياف المصحّح بالرماد',
      subtitleEn:
        'Tracks Weende Crude Fiber, Van Soest NDF/ADF/ADL methods with muffle-ash residual correction.',
      subtitleAr:
        'إدارة برامج الهضم 30/60 دقيقة وتطبيق تصحيح وزن الرماد المتبقي بعد فرن الكلس 550 °C.',
      roleType: 'core',
      visualKey: 'data_system',
      descriptionEn:
        'Guides operators step-by-step through acid timing, rinse cycles, alkali timing, and crucible ash subtraction (W₁ − W₂), logging fat-free basis conversions and AOAC repeatability audits.',
      descriptionAr:
        'ينظّم مراحل الغلي الارتجاعي بدقة 30 دقيقة لكل مرحلة ويحسب النتيجة النهائية بعد طرح رماد البوتقة غير القابل للاحتراق.',
      technicalSpecs: {
        supportedMethods: 'Weende Crude Fiber (AOAC 978.10), NDF, ADF, Lignin (ADL)',
        repeatability: 'RSD ≤ 1.0% Relative Standard Deviation at > 5% Fiber',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Weende Crude Fiber vs. Van Soest Detergent Fractions',
          titleAr: 'الفرق بين الألياف الخام Weende وألياف المنظف Van Soest',
          contentEn:
            'Weende isolates insoluble cellulose and partial lignin via acid/base attack, whereas Van Soest NDF/ADF selectively partitions hemicellulose, cellulose, and acid detergent lignin for precision nutrition and ruminant feed labels.',
          contentAr:
            'تقيس طريقة Weende السليلوز واللجنين المتبقيين بعد المعاملة الحمضية والقلوية، بينما تفصل Van Soest بين الهيميسليلوز والسليلوز واللجنين لتحديد القيمة التغذوية بدقة.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_fib1',
      x: 0.44,
      y: 0.46,
      componentId: 'fiber_reflux_columns',
      labelEn: '6-Position Reflux Columns & P2 Crucibles',
      labelAr: 'أعمدة التكثيف الستة وبوتقات الزجاج المسامي',
      roleType: 'core',
    },
    {
      id: 'hs_fib2',
      x: 0.78,
      y: 0.40,
      componentId: 'fiber_reagent_doser',
      labelEn: 'Preheated H₂SO₄ / NaOH Reagent Manifold',
      labelAr: 'خزانات ومضخات الحامض والقاعدة الساخنة',
      roleType: 'core',
    },
    {
      id: 'hs_fib3',
      x: 0.24,
      y: 0.62,
      componentId: 'fiber_vacuum_airpulse',
      labelEn: 'Vacuum Drain & Air-Pulse Agitation Valve',
      labelAr: 'صمام التفريغ ونبض الهواء العكسي',
      roleType: 'core',
    },
    {
      id: 'hs_fib4',
      x: 0.48,
      y: 0.78,
      componentId: 'fiber_ash_calculator',
      labelEn: 'Digestion Timer & Ash-Correction Controller',
      labelAr: 'وحدة مؤقت الهضم وحساب تصحيح الرماد',
      roleType: 'core',
    },
  ],
};

export const GENERIC_NIR_FOOD_ANALYZER_DATA: Instrument = {
  id: 'generic_nir_food_analyzer',
  nameEn: 'FT-NIR Rapid Food, Grain & Dairy Composition Analyzer (ISO 12099 / AOAC 2007.04)',
  nameAr: 'محلل التركيب الغذائي السريع بالأشعة تحت الحمراء القريبة (FT-NIR — ISO 12099)',
  techniqueEn: 'Fourier-Transform Near-Infrared Diffuse Reflectance & Transmittance (800–2500 nm)',
  techniqueAr: 'التحليل الطيفي بالانعكاس والنفاذية في مجال تحت الحمراء القريبة (800–2500 nm)',
  taglineEn:
    'Non-destructive 30-second multi-component quantification (Protein, Moisture, Fat, Starch, Ash, Brix) for whole grains, flour, meat & dairy',
  taglineAr:
    'تحليل فوري غير إتلافي خلال 30 ثانية لتقدير البروتين، الرطوبة، الدهون، النشا، الجلوتين واللاكتوز في الحبوب واللحوم والألبان',
  descriptionEn:
    'An industrialized Fourier-Transform Near-Infrared (FT-NIR) composition spectrometer operating across 4,000–12,500 cm⁻¹ (800–2,500 nm) with a rotating gold-plated sampling cup window and sealed InGaAs interferometer module. Delivers simultaneous non-destructive multi-constituent predictions in under 30 seconds — requiring zero sample grinding, acid digestion, or hazardous solvents — to screen incoming grain trucks, milled flour protein/gluten, cheese/butter moisture & fat, and meat intramuscular lipids per ISO 12099.',
  descriptionAr:
    'مطياف تحليل غذائي فوري بتقنية تحويل فورييه للأشعة تحت الحمراء القريبة FT-NIR (4,000–12,500 cm⁻¹) مزود بكوب عينة دوّار بقاعدة كوارتز وحجرة تداخل محكمة بكاشف InGaAs: يقيس غير إتلافياً وفي أقل من 30 ثانية ودون أي كواشف كيميائية محتوى البروتين، الرطوبة، الدهون، النشا، الجلوتين، والرماد في القمح، الدقيق، اللحوم، الأجبان ومنتجات الألبان وفق معيار ISO 12099.',
  workflowStepsEn: [
    'Fill the rotating gold-rimmed quartz sample cup (or disposable liquid vial for milk/oil) uniformly with whole wheat, flour, ground beef, or dairy paste.',
    'Place the cup onto the motorized upper reflectance stage; no chemical extraction, acid digestion, or filtration is needed.',
    'Initiate a 30-second scan — the sample dish spins continuously while the FT-NIR interferometer averages 32 diffuse-reflectance spectra across heterogeneities.',
    'Read calibrated PLS chemometric predictions directly on the angled touchscreen (% Protein, % Moisture, % Fat, % Wet Gluten, % Ash) with Mahalanobis H-outlier flag check.',
  ],
  workflowStepsAr: [
    'ملء كوب العينة الدوار ذي القاعدة الكوارتزية بعينة القمح أو الدقيق أو اللحم المفروم أو الجبن دون أي تحضير كيميائي أو مذيبات.',
    'وضع الكوب على المنصة البصرية الدوارة أعلى الجهاز.',
    'بدء المسح لمدة 30 ثانية، حيث يدور الكوب تلقائياً لجمع ومعدلة 32 طيف انعكاس منتشر (Diffuse Reflectance) من كامل سطح العينة غير المتجانسة.',
    'قراءة التنبؤ الفوري بالنسب المئوية (البروتين، الرطوبة، الدهن، الغلوتين، الرماد) مع فحص مؤشر الشذوذ الطيفي Mahalanobis H.',
  ],
  components: [
    {
      id: 'nir_ft_interferometer',
      nameEn: 'Gold-Optic RockSolid FT-NIR Interferometer & InGaAs Detector',
      nameAr: 'مقياس التداخل المحكم FT-NIR وكاشف InGaAs فائق الحساسية',
      subtitleEn:
        'HeNe-laser-referenced 12,500–4,000 cm⁻¹ Michelson optics achieving < 0.05 cm⁻¹ wavenumber repeatability.',
      subtitleAr:
        'بصريات مايكلسون المعايرة بالليزر تمنح ثبات طول موجي أعلى من 0.05 cm⁻¹ دون انحراف مع الزمن.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Permanently aligned cube-corner interferometer optics inside a desiccated IP54 sealed housing eliminate mechanical vibration drift and allow direct calibration transfer across factory lines without re-calibration.',
      descriptionAr:
        'مرايا زاوية محكمة الغلق ضد الرطوبة والغبار داخل مصانع الأغذية تحفظ ثبات البصريات وتتيح نقل معايرات التنبؤ بين الأجهزة مباشرة.',
      technicalSpecs: {
        spectralRange: '12,500 – 4,000 cm⁻¹ (800 – 2,500 nm)',
        signalToNoise: '> 50,000:1 RMS • Resolution 4 / 8 / 16 cm⁻¹',
        detectorType: 'TE-Cooled Extended InGaAs Photodiode + Tungsten Source',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'O–H, N–H & C–H Overtone & Combination Band Physics',
          titleAr: 'فيزياء التوافقيات الاهتزازية لروابط الرطوبة والبروتين والدهن',
          contentEn:
            'NIR radiation excites molecular vibration overtones: moisture absorbs sharply near 1,450 and 1,940 nm (O–H), protein peptide bonds at 2,050–2,180 nm (N–H), and fats/oils at 1,725 and 2,310 nm (C–H).',
          contentAr:
            'تمتص روابط O–H للماء عند 1450/1940 nm، وروابط N–H للبروتين حول 2180 nm، وروابط C–H للدهون عند 1725/2310 nm، مما يسمح بقياسها كلها في مسح واحد.',
        },
      ],
    },
    {
      id: 'nir_rotating_turret',
      nameEn: 'Motorized Gold-Plated Sample Cup Spinner & Quartz Window',
      nameAr: 'قرص العينة الدوّار بطلاء ذهبي ونافذة الكوارتز الياقوتية',
      subtitleEn:
        'Rotating 75–98 mm dish scans 10× greater surface area to average coarse kernels, meat fat marbling & cheese curds.',
      subtitleAr:
        'تدوير آلي لكوب العينة (75–98 مم) لمسح مساحة أوسع بكثير وتقليل أخطاء عدم تجانس الحبوب واللحوم.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Heterogeneous food commodities like unground wheat kernels, minced meats, and shredded cheese vary spatially; spinning the open sample cup across an internal Spectralon/Gold reference averages tens of square centimeters effortlessly.',
      descriptionAr:
        'تمسح المنصة الدوارة مساراً حلقياً عريضاً من العينة لمعدلة تباين توزيع الدهن في اللحوم أو حبات القمح الكاملة مقارنة بالقياس النقطي الثابت.',
      technicalSpecs: {
        measurementSpot: 'Rotating Ring Averaging (> 45 cm² Scanned Area)',
        referenceStandard: 'Internal Motorized Gold / Spectralon Background Flag',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Automatic Gold Reference Background Standardization',
          titleAr: 'المعايرة الذاتية بمرجع الذهب الداخلي قبل كل عينة',
          contentEn:
            'Before each cup scan, an internal actuator swings a sealed high-reflectance gold mirror into the optical beam to cancel source lamp aging and thermal baseline drift automatically.',
          contentAr:
            'تُدخل آلية داخلية مرآة ذهب مرجعية أمام الشعاع قبل المسح لإلغاء أي انحراف ناتج عن تقادم مصباح الهالوجين.',
        },
      ],
    },
    {
      id: 'nir_transflectance_kit',
      nameEn: 'Liquid Transmittance & Viscous Paste Accessory Interface',
      nameAr: 'وحدة نفاذية السوائل ومعاجين الألبان والزيوت (Transflectance)',
      subtitleEn:
        'Automated optical pathlength adaptation (0.5–4 mm) for liquid milk, syrups, sauces, edible oils & honey.',
      subtitleAr:
        'تكييف مسار الضوء (0.5–4 mm) لتحليل الحليب السائل، الزيوت النباتية، العصائر، الكاتشب والعسل.',
      roleType: 'optional_config',
      visualKey: 'injector',
      descriptionEn:
        'A drop-on anodized reflector lid creates a calibrated double-pass 1.0 mm liquid optical gap inside quartz Petri cups, expanding FT-NIR from dry flours into liquid milk fat/lactose/SNF, olive oil iodine value, and fruit juice Brix.',
      descriptionAr:
        'غطاء عاكس دقيق يثبت مسافة العبور الضوئي للسوائل والمعاجين عند 1.0 mm لتحليل دهن ولاكتوز الحليب أو درجة انكسار ومكونات الصلصات والعسل.',
      technicalSpecs: {
        pathlengthAdapter: '0.5 mm (Oils) / 1.0 mm (Pastes & Dairy) Gold Reflector',
        sampleTemperature: 'Thermostatted Liquid Holder Option (40 °C Milk Fat Melt)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Transflectance vs. Diffuse Reflectance Optics',
          titleAr: 'الانعكاس المنتشر للصلب مقابل النفاذية المرتدة للسوائل',
          contentEn:
            'Dry powders scatter NIR light back upward directly (diffuse reflectance), whereas translucent oils and milk transmit through the 1 mm gap, strike the top diffuse gold reflector, and return through the sample twice to the detector.',
          contentAr:
            'تعكس المساحيق الضوء نحو الأسفل مباشرة، بينما يمر الضوء في السوائل الشفافة عبر طبقة 1 مم ثم ينعكس عن الغطاء الذهبي عائداً للكاشف.',
        },
      ],
    },
    {
      id: 'nir_pls_chemometrics',
      nameEn: 'PLS / ANN Chemometric Model Engine & Mahalanobis QC Screen',
      nameAr: 'محرك المعايرة الكيميائية القياسية PLS وشاشة الفحص الفوري',
      subtitleEn:
        'Partial Least Squares & Artificial Neural Network multi-trait models with Global H / Neighbor H outlier warnings.',
      subtitleAr:
        'نماذج إحصائية PLS/ANN متعددة المكونات مع تنبيه الشذوذ الطيفي عن نطاق المعايرة المرجعية.',
      roleType: 'core',
      visualKey: 'data_system',
      descriptionEn:
        'Converts complex overlapping second-derivative absorbance bands into multi-parameter reports calibrated against primary Kjeldahl protein, Soxhlet fat, and oven moisture references per ISO 12099 statistical validation.',
      descriptionAr:
        'يحوّل تداخلات الامتصاص المتعددة باستخدام المشتقة الثانية ونماذج PLS المعايرة على Kjeldahl و Soxhlet إلى نتائج فورية مع تدقيق حدود الجودة ISO 12099.',
      technicalSpecs: {
        validationStats: 'SEP (Standard Error of Prediction) & Mahalanobis GH/NH < 3.0',
        cycleTime: '15 – 30 Seconds Complete Multi-Component Prediction',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Preventing Extrapolation with Mahalanobis H-Distance',
          titleAr: 'حماية الدقة بكشف العينات الخارجة عن المعايرة',
          contentEn:
            'If an incoming grain lot or adulterated dairy paste lies chemically outside the trained calibration library (Global H > 3.0), the system immediately flags the spectrum for confirmatory Kjeldahl or HPLC inspection.',
          contentAr:
            'إذا كان طيف العينة غريباً أو مغشوشاً خارج مكتبة المعايرة (GH > 3.0)، يطلق الجهاز تنبيهاً لتحويل العينة للفحص الكيميائي المرجعي.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_nir1',
      x: 0.34,
      y: 0.36,
      componentId: 'nir_rotating_turret',
      labelEn: 'Rotating Gold Sample Cup & Quartz Window',
      labelAr: 'قرص العينة الدوار ونافذة الكوارتز',
      roleType: 'core',
    },
    {
      id: 'hs_nir2',
      x: 0.38,
      y: 0.62,
      componentId: 'nir_ft_interferometer',
      labelEn: 'Sealed FT-NIR Interferometer & InGaAs',
      labelAr: 'حجرة التداخل المحكمة وكاشف InGaAs',
      roleType: 'core',
    },
    {
      id: 'hs_nir3',
      x: 0.56,
      y: 0.28,
      componentId: 'nir_transflectance_kit',
      labelEn: 'Liquid Transflectance Gold Reflector Stamp',
      labelAr: 'عاكس النفاذية الذهبي للسوائل والمعاجين',
      roleType: 'optional_config',
    },
    {
      id: 'hs_nir4',
      x: 0.72,
      y: 0.56,
      componentId: 'nir_pls_chemometrics',
      labelEn: 'PLS Multi-Parameter Prediction Touchscreen',
      labelAr: 'شاشة التنبؤ الفوري للبروتين والرطوبة والدهون',
      roleType: 'core',
    },
  ],
};

export const GENERIC_HEADSPACE_GAS_ANALYZER_DATA: Instrument = {
  id: 'generic_headspace_gas_analyzer',
  nameEn: 'MAP Packaging Headspace O₂/CO₂ Gas & Carbonation Analyzer (ASTM F2714)',
  nameAr: 'محلل غازات التغليف المعدّل جوياً O₂/CO₂ للعبوات الغذائية (MAP — ASTM F2714)',
  techniqueEn: 'Zirconia / Electrochemical O₂ & NDIR Infrared CO₂ Package Headspace Sampling',
  techniqueAr: 'القياس الانتقائي لأكسجين الزيركونيا وثاني أكسيد الكربون بالأشعة تحت الحمراء NDIR داخل العبوات',
  taglineEn:
    'Rapid needle-probe %O₂ (0.001–100%), %CO₂ (0–100%), %N₂ balance & residual gas QC for snack bags, coffee pouches, fresh meat trays & pharma vials',
  taglineAr:
    'تحليل فوري بوخز إبرة الحقن للتحقق من بقايا الأكسجين %O₂ وتركيز %CO₂ و %N₂ في عبوات القهوة، اللحوم، البطاطس والأدوية المعقمة',
  descriptionEn:
    'A precision Modified Atmosphere Packaging (MAP) and beverage headspace analyzer built around a solid-state zirconia ceramic or galvanic O₂ sensor coupled inline with a dual-beam Non-Dispersive Infrared (NDIR) CO₂ detector. A stainless steel beveled hypodermic sampling needle pierces adhesive foam septa applied to sealed snack pouches, meat trays, roasted coffee bags, or N₂-sparged pharmaceutical blister/vial packs, aspirating just 3–6 mL of headspace gas through a hydrophobic particulate/moisture trap to certify < 0.5%–2.0% residual oxygen compliance per ASTM F2714 and ISO 14422.',
  descriptionAr:
    'جهاز رقابة جودة أساسي لخطوط التغليف المعدّل جوياً (MAP): يجمع بين حساس الأكسجين الصلب بالزيركونيا/الخلية الكهروكيميائية وكاشف الأشعة تحت الحمراء غير المشتت NDIR لـ CO₂. تخترق إبرة فولاذية مائلة لاصق الحاجز المطاطي (Septum) على كيس البطاطس أو علبة اللحم أو القهوة المحمصة لسحب 3–6 mL فقط من الغاز الداخلي عبر مرشح رطوبة وجسيمات، وعرض نسب %O₂ (حتى 0.001%) و %CO₂ و %N₂ خلال ثوانٍ لمنع التزنخ والأعفان وفق ASTM F2714.',
  workflowStepsEn: [
    'Attach a self-adhesive closed-cell foam septum patch onto the flexible food pouch, coffee bag, or rigid MAP tray lid to guarantee an airtight seal during puncture.',
    'Remove the needle safety sheath, inspect the inline 0.45 µm hydrophobic PTFE syringe filter/moisture trap, and verify baseline 20.9% O₂ air calibration.',
    'Pierce squarely through the center of the foam septum into the package headspace without touching food solids or liquid brine.',
    'Press Start to aspirate a preset 4 mL micro-aliquot; within 5–10 seconds, read stabilized %O₂, %CO₂, and calculated %N₂ balance against target packaging tolerances.',
  ],
  workflowStepsAr: [
    'لصق حاجز الإغلاق المطاطي (Foam Septum) على سطح الكيس الغذائي أو غطاء عبوة اللحم لمنع دخول الهواء المحيط لحظة الوخز.',
    'نزع غطاء الأمان عن الإبرة الفولاذية والتأكد من نظافة فلتر الحماية الكاره للماء PTFE وجفاف مصيدة الرطوبة.',
    'إدخال الإبرة عمودياً عبر منتصف اللاصق المطاطي إلى الفراغ الغازي العلوي للعبوة دون ملامسة المنتج الصلب أو السائل.',
    'الضغط على زر السحب الآلي لامتصاص 4 mL فقط وقراءة نسب %O₂ و %CO₂ والمتبقي %N₂ خلال 5–10 ثوانٍ ومطابقتها مع حدود الجودة.',
  ],
  components: [
    {
      id: 'map_o2_zirconia_sensor',
      nameEn: 'High-Speed Zirconia / Galvanic Oxygen Sensor Module',
      nameAr: 'حساس الأكسجين عالي الاستجابة بالزيركونيا (أو الخلية الكيميائية)',
      subtitleEn:
        'Measures trace O₂ from 0.001% (10 ppm) up to 100% with T90 < 4 seconds response across low-volume pouches.',
      subtitleAr:
        'قياس فائق السرعة لبقايا الأكسجين من 10 ppm (0.001%) حتى 100% بزمن استجابة أقل من 4 ثوانٍ.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'At 700 °C, an yttria-stabilized zirconia ceramic cell pumps oxygen ions proportionally to partial-pressure logarithmic differences, delivering trace ppm sensitivity for nitrogen-flushed milk powder, potato chips, and roasted coffee without dry-cell electrolyte exhaustion.',
      descriptionAr:
        'تعمل خلية الزيركونيا على مضخة أيونية للأكسجين تقيس المستويات النزرة من O₂ دون الحاجة لاستبدال خلايا كيميائية مستهلكة، مثالية لأكياس القهوة والبطاطس والحليب المجفف.',
      technicalSpecs: {
        o2RangeResolution: '0.001% – 100% O₂ (10 ppm Trace Resolution)',
        responseTime: 'T90 < 3.5 Seconds • Sample Volume ≥ 3 mL',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Trace Residual Oxygen Control (< 0.5% O₂)',
          titleAr: 'أهمية ضبط بقايا الأكسجين أقل من 0.5%',
          contentEn:
            'Even 1–2% residual O₂ triggers lipid rancidity in nuts/snacks and molds in baked goods; zirconia telemetry immediately isolates leaky thermoformer trays or failing nitrogen purge nozzles on the packaging line.',
          contentAr:
            'يكفي وجود 1–2% من الأكسجين المتبقي لإفساد طعم المكسرات ونمو العفن في المعجنات؛ لذا تكشف القراءة الفورية فوراً عن خلل في فوهة ضخ النيتروجين أو لحام الكيس.',
        },
      ],
    },
    {
      id: 'map_ndir_co2_sensor',
      nameEn: 'Dual-Beam NDIR Infrared CO₂ Optical Bench (0–100%)',
      nameAr: 'خلية الأشعة تحت الحمراء غير المشتتة (NDIR) لثاني أكسيد الكربون',
      subtitleEn:
        '4.26 µm wavelength-filtered infrared absorption unaffected by high-moisture food volatiles or ethanol.',
      subtitleAr:
        'امتصاص طيفي انتقائي عند 4.26 µm لا يتأثر ببخار الماء أو الإيثانول في المخبوزات المعدلة جوياً.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Infrared radiation passes through a gold-plated micro-chamber while dual pyroelectric detectors (4.26 µm CO₂ channel vs. 3.95 µm reference) measure bacteriostatic CO₂ concentrations (typically 20–80%) inside fresh meat, poultry, cheese, and bakery MAP packs.',
      descriptionAr:
        'خلية مزدوجة الشعاع عند 4.26 µm تقاوم تغيم الرطوبة والأبخرة وتقيس نسبة غاز CO₂ المثبط للبكتيريا (عادة 20–80%) في عبوات اللحوم والدواجن والأجبان.',
      technicalSpecs: {
        co2RangeAccuracy: '0 – 100% CO₂ (±0.5% Absolute Accuracy)',
        spectralFilter: '4.26 µm CO₂ Bandpass + 3.95 µm Drift Reference',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Bacteriostatic Carbon Dioxide Synergy in MAP',
          titleAr: 'دور غاز CO₂ في تثبيط البكتيريا داخل عبوات MAP',
          contentEn:
            'Elevated CO₂ (≥ 20–30%) dissolves into meat/cheese surface moisture forming mild carbonic acid that inhibits aerobic spoilage Pseudomonads, tripling refrigerated shelf-life without chemical preservatives.',
          contentAr:
            'يذوب CO₂ (>20–30%) على سطح اللحوم والأجبان مكوناً حمض كربونيك لطيف يثبط بكتيريا التلف الهوائية ويضاعف صلاحية التبريد ثلاث مرات.',
        },
      ],
    },
    {
      id: 'map_needle_septum_trap',
      nameEn: 'Beveled SS Sampling Needle, Hydrophobic Trap & Foam Septa',
      nameAr: 'إبرة الوخز الجانبية الفولاذية، مصيدة الرطوبة ولاصق Septum',
      subtitleEn:
        'Non-coring side-port needle with replaceable 0.45 µm PTFE liquid-stop filter preventing brine or powder aspiration.',
      subtitleAr:
        'إبرة بفتحة جانبية غير سادّة مع فلتر PTFE كاره للماء يمنع دخول مسحوق الحليب أو سوائل اللحم للحساسات.',
      roleType: 'core',
      visualKey: 'injector',
      descriptionEn:
        'Side-hole needle geometry resists plugging by rubber septum cores or coffee/milk powder particles, routing sampled gas through a clear hydrophobic coalescing trap that halts liquids automatically before entering the NDIR/zirconia sensors.',
      descriptionAr:
        'تصميم الإبرة بفتحة جانبية يمنع انسدادها بفتات اللاصق أو مسحوق القهوة والحليب، ويوقف فلتر PTFE الكاره للماء أي سوائل قبل وصولها للحساسات.',
      technicalSpecs: {
        needleType: '0.8 mm Side-Port Stainless Needle + Luer Lock Filter',
        protectionStage: '0.45 µm Hydrophobic PTFE Membrane + Particulate Trap',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Zero Atmospheric Ingress During Low-Volume Aspiration',
          titleAr: 'منع تسرب هواء الغرفة أثناء سحب العينة',
          contentEn:
            'Using a closed-cell neoprene foam septum prevents ambient 20.9% O₂ air from bleeding around the needle shaft when drawing gas from small 15 mL pouches under partial vacuum.',
          contentAr:
            'يمنع اللاصق الإسفنجي المغلق الخلايا تسرّب هواء الغرفة (20.9% O₂) حول جسم الإبرة عند سحب الغاز من الأكياس الصغيرة ذات التفريغ الجزئي.',
        },
      ],
    },
    {
      id: 'map_pump_lims_logger',
      nameEn: 'Micro-Peristaltic Aspirator Pump & HACCP Line Audit Logger',
      nameAr: 'مضخة السحب الدقيقة ووحدة توثيق خطوط التعبئة HACCP / LIMS',
      subtitleEn:
        'Selectable 3–10 mL sample draw volume with automatic flow-blockage alarm and barcode batch audit memory.',
      subtitleAr:
        'سحب مبرمج (3–10 mL) مع إنذار انسداد الإبرة وتسجيل قراءات خطوط الإنتاج بالباركود.',
      roleType: 'core',
      visualKey: 'data_system',
      descriptionEn:
        'A pressure-monitored micro-diaphragm pump detects clogged needles or wet filters instantaneously, stops aspiration to preserve sample integrity, and timestamps every pass/fail MAP reading to 2,000+ shift QC records.',
      descriptionAr:
        'تكشف مضخة السحب مزوّدة الحساس عن انسداد الإبرة أو تشبع الفلتر فوراً، وتحفظ القراءات حسب خط التعبئة وتوقيت الوردية لتدقيق HACCP.',
      technicalSpecs: {
        flowSafety: 'Differential Pressure Needle-Block & Filter-Wet Alarm',
        auditMemory: '2,000+ Line-ID Batch Readings (USB / Ethernet CSV Export)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Sampling Low-Headspace Rigid & Flexible Containers',
          titleAr: 'تكييف حجم السحب للعبوات صغيرة الفراغ الغازي',
          contentEn:
            'Timed micro-aspiration down to 3 mL enables valid non-collapsed measurements inside tightly vacuum-flushed coffee bricks and single-serve pharma nitrogen vials.',
          contentAr:
            'يتيح الضبط الحجمي الصغير حتى 3 mL فحص العبوات محدودة الفراغ كأكياس القهوة المضغوطة والأشرطة/القوارير المحقونة بالنيتروجين.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_map1',
      x: 0.72,
      y: 0.56,
      componentId: 'map_o2_zirconia_sensor',
      labelEn: 'Zirconia Ceramic O₂ Sensor Engine',
      labelAr: 'حساس الأكسجين الصلب بالزيركونيا',
      roleType: 'core',
    },
    {
      id: 'hs_map2',
      x: 0.56,
      y: 0.52,
      componentId: 'map_ndir_co2_sensor',
      labelEn: '4.26 µm NDIR CO₂ Optical Bench',
      labelAr: 'خلية الأشعة تحت الحمراء NDIR لـ CO₂',
      roleType: 'core',
    },
    {
      id: 'hs_map3',
      x: 0.24,
      y: 0.50,
      componentId: 'map_needle_septum_trap',
      labelEn: 'Piercing Needle, PTFE Filter & MAP Pouch',
      labelAr: 'إبرة الوخز وفلتر PTFE وكيس MAP',
      roleType: 'core',
    },
    {
      id: 'hs_map4',
      x: 0.64,
      y: 0.34,
      componentId: 'map_pump_lims_logger',
      labelEn: 'OLED %O₂ / %CO₂ & HACCP Data Screen',
      labelAr: 'شاشة نسب %O₂/%CO₂ وسجل خطوط HACCP',
      roleType: 'core',
    },
  ],
};

export const FOOD_EXTRA_INSTRUMENTS: Instrument[] = [
  GENERIC_TEXTURE_ANALYZER_DATA,
  GENERIC_RANCIMAT_STABILITY_DATA,
  GENERIC_FIBER_ANALYZER_DATA,
  GENERIC_NIR_FOOD_ANALYZER_DATA,
  GENERIC_HEADSPACE_GAS_ANALYZER_DATA,
];
