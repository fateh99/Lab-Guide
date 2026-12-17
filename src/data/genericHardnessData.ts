import { Instrument } from '../types/models';

export const GENERIC_HARDNESS_DATA: Instrument = {
  id: 'generic_hardness',
  nameEn: 'Tablet Hardness & Multi-Parameter Tester',
  nameAr: 'جهاز فحص صلابة وأبعاد الأقراص الدوائية (Tablet Hardness Tester)',
  techniqueEn: 'Diametral Compression Breaking Force & Tablet Geometry Testing',
  techniqueAr: 'قوة الكسر بالضغط القطري والقياس المتعدد لأبعاد ووزن الأقراص',
  taglineEn: 'Automated 4-in-1 Testing of Tablet Breaking Force, Diameter, Thickness, and Weight',
  taglineAr: 'فحص آلي متكامل 4 في 1 لقياس قوة الكسر، القطر، السماكة، ووزن القرص الدوائي',
  descriptionEn:
    'The Tablet Hardness Tester measures the mechanical integrity and breaking force of compressed solid dosage tablets under controlled diametral compression. Compliant with USP <1217> and EP 2.9.8, it records fracture profiles in Newtons (N), Kiloponds (kp), or Strong-Cobb units (SCU) with high-resolution load cells.',
  descriptionAr:
    'جهاز اختبار صلابة وكسر الأقراص هو الركيزة الأساسية في خطوط إنتاج وضبط جودة الحبوب الدوائية لضمان قدرتها على تحمل التعبئة والنقل والتغليف مع سرعة تحرر الدواء داخل الجسم. يعمل الجهاز وفق دستور الأدوية الأمريكي USP <1217> والأوروبي EP 2.9.8 عبر قياس قوة الكسر بدقة بنيوتن أو الكيلوبوند.',
  workflowStepsEn: [
    'Placing tablets into the automated vibratory feeder carousel or manual test station',
    'High-precision analytical balance records individual tablet mass (mg)',
    'Optical micrometer caliper measures tablet thickness and diametral profile (mm)',
    'Motorized compression jaw advances at constant speed or constant force rate',
    'Piezoelectric/strain-gauge load cell captures peak fracture breaking force (N)',
    'Real-time statistical processing (Mean, Min, Max, SD, RSD%) and USP batch compliance report',
  ],
  workflowStepsAr: [
    'تغذية الأقراص في القرص الدوار الاهتزازي أو منصة القياس اليدوية المعايرة',
    'تسجيل الوزن الفردي لكل قرص بدقة الميزان التحليلي الرقمي المدمج (ملغ)',
    'قياس سماكة وقطر القرص الدوائي بواسطة الفكوك الحركية أو الحساسات الضوئية (مم)',
    'تقدم الفك المتحرك بسرعة خطية ثابتة ومضبوطة نحو الفك الثابت (Constant Speed/Force)',
    'تسجيل ذروة قوة الكسر الميكانيكية اللحظية بواسطة خلية الحمل (Load Cell) بنيوتن أو kp',
    'معالجة إحصائية فورية (المتوسط، الانحراف المعياري RSD%) وإصدار تقرير المطابقة الدستورية',
  ],
  components: [
    {
      id: 'hard_load_cell',
      nameEn: 'Precision Strain-Gauge Load Cell Sensor',
      nameAr: 'خلية قياس القوة والحمل عالية الدقة (Load Cell)',
      subtitleEn: 'High-linearity force transducer (0.1 N to 500 N / 800 N range)',
      subtitleAr: 'محول قوة عالي الخطية بمجال قياس من 0.1 إلى 500 أو 800 نيوتن',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Strain-gauge transducer measuring breaking force with 0.1 N resolution, calibrated with traceable certified reference weights.',
      descriptionAr:
        'حساس قياس كهروميكانيكي يحدد ذروة قوة التهشيم بدقة 0.1 نيوتن، ومعاير بأوزان قياسية معتمدة لضمان أقصى موثوقية دستورية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Breaking Force Measurement Principle',
          titleAr: 'مبدأ قياس قوة الكسر والانضغاط',
          contentEn:
            'A tablet is placed between two jaws, one fixed and one moving. As force increases linearly, internal micro-fissures propagate until catastrophic fracture occurs. The peak force immediately prior to break is recorded as tablet hardness.',
          contentAr:
            'يوضع القرص قطرياً بين فك ثابت وآخر متحرك. مع تزايد قوة الضغط الخطية، تنشأ شقوق مجهرية حتى ينكسر القرص تماماً، فتسجل خلية الحمل أعلى قوة لحظية سبقت الانهيار الميكانيكي.',
        },
      ],
    },
    {
      id: 'hard_motor_jaw',
      nameEn: 'Linear Stepping Motor & Compression Jaw',
      nameAr: 'محرك الخطو الخطي والفك الضاغط',
      subtitleEn: 'Microprocessor-controlled linear lead screw drive',
      subtitleAr: 'محرك خطوي فائق النعومة يقدم الفك بسرعة ثابتة قابلة للبرمجة',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Drives the movable compression jaw smoothly at certified speeds (e.g., 1.0 to 3.0 mm/sec or constant force ramp) to eliminate momentum-induced artifact breaks.',
      descriptionAr:
        'يحرك الفك الضاغط بنعومة تامة وبسرعات معيارية (1.0 إلى 3.0 مم/ثانية) لمنع أي صدمات حركية قد تسبب كسراً مبكراً غير حقيقي للقرص.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Constant Speed vs Constant Force Rate',
          titleAr: 'نمط السرعة الثابتة مقابل نمط القوة المتصاعدة',
          contentEn:
            'USP <1217> permits two modes: Constant speed of jaw movement or constant loading rate. Constant speed (e.g. 2.0 mm/s) is the most widespread standard in pharmaceutical QC.',
          contentAr:
            'يسمح دستور الأدوية بنمطين: سرعة حركة الفك الثابتة (مثل 2 مم/ثانية) أو معدل زيادة القوة الثابت (نيوتن/ثانية). نمط السرعة الثابتة هو الأكثر اعتماداً وشيوعاً.',
        },
      ],
    },
    {
      id: 'hard_micrometer',
      nameEn: 'Optical & Contact Thickness / Diameter Gauge',
      nameAr: 'مقياس السماكة والقطر البصري والتلامسي',
      subtitleEn: 'Integrated digital linear encoder for tablet geometry',
      subtitleAr: 'مرمز خطي رقمي لقياس أبعاد القرص بدقة ميكرونية',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Measures tablet thickness and diameter before breaking, allowing automatic calculation of tensile strength in MPa according to Fell-Newton equations.',
      descriptionAr:
        'يقيس سماكة وقطر القرص قبل بدء الكسر، مما يتيح حساب إجهاد الشد وقوة التماسك الداخلي بالميغاباسكال (MPa) وفق معادلات فيل-نيوتن.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Tensile Strength Calculation (MPa)',
          titleAr: 'حساب مقاومة الشد الشريطي للأقراص',
          contentEn:
            'Tensile strength (σ) for cylindrical flat-faced tablets is calculated as: σ = 2F / (π * D * T), where F is breaking force, D is diameter, and T is thickness. This isolates formulation bonding from tablet size.',
          contentAr:
            'تُحسب مقاومة الشد للأقراص الأسطوانية بالمعادلة: σ = 2F / (π * D * T)، حيث F قوة الكسر، D القطر، و T السماكة، مما يسمح بمقارنة تماسك التركيبة بغض النظر عن حجم القرص.',
        },
      ],
    },
    {
      id: 'hard_carousel_feeder',
      nameEn: 'Automated Tablet Feeder & Waste Chute',
      nameAr: 'منصة التغذية الآلية ومصرف بقايا التهشيم',
      subtitleEn: 'Rotary multi-station carousel with automatic debris sweeper',
      subtitleAr: 'قرص دوار متعدد المحطات مع مكنسة آلية لتنظيف فتات الأقراص',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Rotates tablets sequentially into testing position, with pneumatic debris sweeper clearing broken fragments after each test into an integrated waste drawer.',
      descriptionAr:
        'يغذي الأقراص تتابعياً إلى حجرة الفحص، ومزود بذراع تنظيف آلي أو سحب هوائي لكنس فتات الأقراص المكسورة لمنع تداخل الشظايا مع الفحص اللاحق.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Automation & Data Integrity',
          titleAr: 'الأتمتة وسلامة البيانات 21 CFR Part 11',
          contentEn:
            'Automated 20-tablet testing ensures unbiased batch sampling, generating audit-trail logged batch reports with complete statistical distributions.',
          contentAr:
            'فحص تسلسلي آلي لـ 20 أو 50 قرصاً يمنع التحيز البشري، ويولد تقارير مطابقة إحصائية محمية بسجل تتبع وتوافق 21 CFR Part 11.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_load_cell', x: 0.35, y: 0.55, componentId: 'hard_load_cell', labelEn: 'Load Cell', labelAr: 'خلية قياس القوة', roleType: 'core' },
    { id: 'hs_jaw', x: 0.50, y: 0.55, componentId: 'hard_motor_jaw', labelEn: 'Motorized Jaw', labelAr: 'الفك الضاغط الحركي', roleType: 'core' },
    { id: 'hs_gauge', x: 0.65, y: 0.55, componentId: 'hard_micrometer', labelEn: 'Thickness Gauge', labelAr: 'مقياس السماكة والأبعاد', roleType: 'core' },
    { id: 'hs_feeder', x: 0.50, y: 0.30, componentId: 'hard_carousel_feeder', labelEn: 'Tablet Carousel Feeder', labelAr: 'قرص التغذية الآلية', roleType: 'core' },
  ],
};
