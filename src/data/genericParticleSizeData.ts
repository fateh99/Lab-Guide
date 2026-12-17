import { Instrument } from '../types/models';

export const GENERIC_PARTICLE_SIZE_DATA: Instrument = {
  id: 'generic_particle_size',
  nameEn: 'Laser Diffraction Particle Size Analyzer',
  nameAr: 'جهاز قياس حجم وتوزع الجسيمات بالحيود الليزري (Particle Size Analyzer)',
  techniqueEn: 'Mie & Fraunhofer Multi-Angle Laser Light Scattering',
  techniqueAr: 'تشتت الضوء الليزري متعدد الزوايا بنظرية ميي وفرانهوفر',
  taglineEn: 'Dynamic Particle Sizing from 10 nm to 3,500 µm with Dual Wavelength Wet & Dry Dispersion',
  taglineAr: 'قياس أقطار الحبيبات والجسيمات من 10 نانومتر إلى 3.5 مم بنظامي التشتيت الرطب والجاف',
  descriptionEn:
    'The Laser Diffraction Particle Size Analyzer determines volumetric particle size distributions by measuring the angular intensity distribution of scattered laser light. Built to ISO 13320 and USP <429>, it yields critical statistical parameters (Dv10, Dv50, Dv90, Span) essential for pharmaceutical dissolution, powders, suspensions, cements, and pigments.',
  descriptionAr:
    'جهاز قياس حجم وتوزيع الجسيمات بالحيود الليزري هو المعيار العالمي الأول لتحليل أقطار المساحيق والمعلقات والمستحلبات. يقيس الجهاز شدة وزوايا انحراف الضوء الليزري عند اصطدامه بالحبيبات وفق معادلات ميي وفرانهوفر ومعايير ISO 13320 و USP <429> لتحديد معاملات التوزيع الحجمي (Dv10, Dv50, Dv90).',
  workflowStepsEn: [
    'Sample dispersion into liquid carrier (wet mode) or compressed air venturi stream (dry mode)',
    'Laser beam transmission through precision quartz optical flow cell',
    'Particle interactions scatter light at angles inversely proportional to particle size',
    'High-resolution multi-element logarithmic silicon photodetector array measures angular flux',
    'Full Mie theory matrix inversion computes volumetric frequency distribution curves',
    'Automatic calculation of Dv10, Dv50 (Median), Dv90, Span, and Specific Surface Area (SSA)',
  ],
  workflowStepsAr: [
    'تشتيت العينة في سائل ناقل مع أمواج فوق صوتية (نمط رطب) أو عبر أنبوب فينتوري هوائي (نمط جاف)',
    'عبور حزمة الليزر المستقرة عبر خلية القياس الزجاجية الكوارتزية المتوازية',
    'اصطدام الفوتونات بالجسيمات وتشتت الضوء بزوايا تتناسب عكساً مع حجم الجسيم (الجسيم الأكبر يشتت بزاوية أصغر)',
    'التقاط شدة التشتت عبر مصفوفة كواشف سيليكونية لوغاريتمية متعددة الحلقات بدقة نانوية',
    'حل معادلات ميي الرياضية لحساب منحنى التوزيع الحجمي التراكمي والتكراري',
    'حساب المؤشرات الإحصائية الدستورية: Dv10، Dv50 (القطر المتوسط)، Dv90، ومؤشر الاتساع (Span)',
  ],
  components: [
    {
      id: 'part_dual_lasers',
      nameEn: 'Dual-Wavelength Solid-State Laser Sources',
      nameAr: 'مصادر الليزر المزدوجة (أحمر وأزرق)',
      subtitleEn: 'Red He-Ne/Diode (632.8 nm) & Blue Solid-State (405 nm) Lasers',
      subtitleAr: 'ليزر أحمر 632.8 نانومتر وليزر أزرق 405 نانومتر للحبيبات النانوية',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Dual optical sources: Red laser for particles from 100 nm to 3.5 mm, paired with short-wavelength blue laser for ultra-sensitive sub-micron and nanoparticle backscattering.',
      descriptionAr:
        'مصدران ليزريان: الليزر الأحمر لقياس الحبيبات من 100 نانومتر حتى 3.5 مم، والليزر الأزرق القصير لقياس الجسيمات النانوية الدقيقة والتشتت الخلفي.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Mie vs Fraunhofer Light Scattering Theory',
          titleAr: 'نظرية ميي مقابل تقريب فرانهوفر',
          contentEn:
            'Fraunhofer approximation assumes opaque particles and only works for sizes > 50 µm. Full Mie theory solves Maxwell’s equations for spherical particles of all sizes using real and imaginary refractive indices.',
          contentAr:
            'يفترض تقريب فرانهوفر أن الجسيمات معتمة ولا يصلح إلا للحبيبات الأكبر من 50 ميكرون. بينما تطبق نظرية ميي الكاملة معادلات ماكسويل الكهرومغناطيسية لجميع الأحجام بالاعتماد على قرينة انكسار المادة.',
        },
      ],
    },
    {
      id: 'part_focal_detector',
      nameEn: 'Fourier Lens & Multi-Ring Logarithmic Silicon Array',
      nameAr: 'عدسة فورييه ومصفوفة الكواشف اللوغاريتمية الحلقية',
      subtitleEn: 'High-speed multi-element silicon detector ring array',
      subtitleAr: 'مصفوفة كواشف سيليكونية بـ 120 قطاعاً حلقياً لالتقاط زوايا التشتت',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'A reverse Fourier optical arrangement maps scattered rays to specific radial distances on logarithmic concentric detector rings, corresponding directly to particle diameter.',
      descriptionAr:
        'ترتيب بصري معكوس لعدسة فورييه يركز زوايا التشتت على حلقات الكواشف الحلقية، حيث تسقط زوايا التشتت الضيقة على الحلقات المركزية والزوايا الواسعة على الحلقات الخارجية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Angular Inversion Algorithm',
          titleAr: 'خوارزمية عكس المصفوفات الرياضية',
          contentEn:
            'The instrument solves the matrix equation: I = A * V, where I is measured scattered light intensity, A is the optical scattering matrix, and V is the volume size distribution vector.',
          contentAr:
            'يحل الجهاز معادلة المصفوفات: I = A * V، حيث I شدة الضوء المقاسة، A مصفوفة التشتت البصري النظرية، و V شعاع التوزيع الحجمي الفعلي للجسيمات.',
        },
      ],
    },
    {
      id: 'part_dispersion_unit',
      nameEn: 'Wet Ultrasonic & Dry Venturi Dispersion Units',
      nameAr: 'وحدات التشتيت: الحمام فوق الصوتي الرطب ومسار فينتوري الجاف',
      subtitleEn: 'Controlled de-agglomeration of sticky powders and suspensions',
      subtitleAr: 'تفكيك التكتلات الحبيبية بالأمواج فوق الصوتية أو دفع الهواء المضغوط',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Ensures single-particle presentation to the laser beam. Wet units employ an inline variable-power sonication probe, while dry units utilize an adjustable compressed air venturi nozzle.',
      descriptionAr:
        'تضمن مرور الجسيمات مفردة دون تكتل أمام حزمة الليزر عبر الأمواج الصوتية للسوائل، أو عبر فوهة فينتوري لتشتيت المساحيق الجافة بضغط الهواء.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Preventing Agglomeration Artifacts',
          titleAr: 'منع تشوه النتائج بالتكتل الحبيبي',
          contentEn:
            'USP <429> requires validating dispersion energy: Sonication or air pressure must disperse agglomerates without fracturing primary crystals, demonstrated by stable Dv50 plateaus.',
          contentAr:
            'يشترط دستور الأدوية USP <429> معايرة طاقة التشتيت: يجب تفكيك التكتلات دون كسر البلورات الأصلية، ويتم إثبات ذلك باستقرار قيمة القطر المتوسط Dv50.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_laser', x: 0.20, y: 0.50, componentId: 'part_dual_lasers', labelEn: 'Dual Lasers', labelAr: 'الليزر المزدوج', roleType: 'core' },
    { id: 'hs_detector', x: 0.80, y: 0.50, componentId: 'part_focal_detector', labelEn: 'Detector Array', labelAr: 'مصفوفة الكواشف', roleType: 'core' },
    { id: 'hs_dispersion', x: 0.50, y: 0.75, componentId: 'part_dispersion_unit', labelEn: 'Dispersion Unit', labelAr: 'وحدة التشتيت', roleType: 'core' },
  ],
};
