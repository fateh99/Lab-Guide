import { Instrument } from '../types/models';

export const GENERIC_FRIABILITY_DATA: Instrument = {
  id: 'generic_friability',
  nameEn: 'Tablet Friability & Abrasion Tester',
  nameAr: 'جهاز فحص الهشاشة والتفتت الدوائي (Tablet Friability Tester)',
  techniqueEn: 'Rotational Drum Mechanical Shock & Abrasion Testing',
  techniqueAr: 'فحص التآكل والاحتكاك الميكانيكي للأقراص بالأسطوانة الدوارة',
  taglineEn: 'USP <1216> & EP 2.9.7 Dual-Drum System with Precision 25 RPM Drive & Automatic Tablet Discharge',
  taglineAr: 'نظام أسطواني مزدوج مطابق لـ USP <1216> بدوران 25 دورة/دقيقة وتفريغ آلي للأقراص',
  descriptionEn:
    'The Tablet Friability Tester evaluates the resistance of uncoated compressed tablets to surface abrasion and mechanical shock during manufacturing, packaging, and shipping. Operating to USP <1216> and EP 2.9.7, it drops tablets from a 6-inch height inside transparent Roche drums for 100 revolutions, verifying weight loss remains below 1.0%.',
  descriptionAr:
    'يقيس جهاز هشاشة وتفتت الأقراص مدى قدرة الحبوب الدوائية غير المغلفة على مقاومة التآكل السطحي والكسر والاحتكاك أثناء عمليات التعبئة بالبليستر والنقل. يدور الجهاز بسرعة 25 دورة/دقيقة لمدة 100 دورة مسقطاً الأقراص من ارتفاع 6 بوصات داخل أسطوانات روش الشفافة للتحقق من أن نسبة الفقد بالوزن أقل من 1.0% دستورياً.',
  workflowStepsEn: [
    'Sampling a certified composite weight of tablets (approx. 6.5 g, or minimum 10 to 20 whole tablets)',
    'Dedusting tablet surfaces and recording initial mass (W1) on calibrated analytical balance (± 0.1 mg)',
    'Loading tablets through the aperture into transparent Plexiglas Roche friability drums',
    'Executing 100 revolutions at steady 25 ± 1 RPM (or timed 4-minute cycle)',
    'Automatic discharge of tablets into receiver tray; gentle dedusting of dust and small flakes',
    'Weighing intact tablets (W2) and calculating % Friability = [(W1 - W2) / W1] * 100; criteria: ≤ 1.0%',
  ],
  workflowStepsAr: [
    'أخذ عينة ممثلة من الأقراص (حوالي 6.5 غرام أو 10 إلى 20 قرصاً سليماً وفق وزن الحبة)',
    'إزالة الغبار السطحي برفق وتسجيل الوزن الأولي (W1) على ميزان تحليلي دقيق (± 0.1 ملغ)',
    'وضع الأقراص داخل أسطوانة روش (Roche Drum) المصنوعة من البلكسي غلاس الشفاف المقاوم للكهرباء الساكنة',
    'تشغيل الجهاز ليدور 100 دورة بسرعة معيارية 25 دورة/دقيقة (تستغرق 4 دقائق تماماً)',
    'التفريغ الآلي للأقراص في صينية الاستقبال وإزالة الغبار السطحي الناتج عن الاحتكاك دون كسر',
    'إعادة وزن الأقراص السليمة (W2) وحساب نسبة الهشاشة: [(W1 - W2) / W1] * 100؛ المعيار الدستوري: ≤ 1.0%',
  ],
  components: [
    {
      id: 'friab_roche_drum',
      nameEn: 'Transparent Plexiglas Roche Friability Drum',
      nameAr: 'أسطوانة روش الشفافة ذات الحاجز المنحني (Roche Drum)',
      subtitleEn: 'Certified internal curved baffle creating 6-inch (156 mm) drop',
      subtitleAr: 'أسطوانة بأبعاد دستورية مع حاجز منحني يسقط الأقراص من ارتفاع 156 مم',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Features an internal curved scoop extending from the center to the outer perimeter. With each revolution, the scoop carries tablets upward and lets them free-fall through 156 mm onto the drum wall.',
      descriptionAr:
        'تحتوي الأسطوانة على حاجز منحنٍ يمتد من المركز إلى المحيط، يرفع الأقراص مع كل لفة ويسقطها سقوطاً حراً من ارتفاع 156 مم على الجدار الأكريليكي محاكياً الصدمات الميكانيكية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Drum Geometry & Abrasion Standards',
          titleAr: 'المواصفات الهندسية الدستورية لأسطوانة روش',
          contentEn:
            'Internal diameter must be between 283 and 291 mm, and internal depth 36 to 40 mm. An anti-static formulation prevents tablets from adhering to drum surfaces.',
          contentAr:
            'تشترط المواصفات الدستورية قطراً داخلياً بين 283 و 291 مم وعمقاً 36 إلى 40 مم مع معالجة مضادة للكهرباء الساكنة لضمان سقوط الحبوب بحرية تامة.',
        },
      ],
    },
    {
      id: 'friab_direct_drive',
      nameEn: 'Synchronous Direct-Drive Motor & Counter',
      nameAr: 'محرك الدفع المباشر المتزامن والعداد الرقمي',
      subtitleEn: 'Brushless motor maintaining 25 ± 1 RPM with optical turn counter',
      subtitleAr: 'محرك بدون فحمات يضبط سرعة الدوران بدقة 25 ± 1 دورة/دقيقة',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Directly coupled drive shaft eliminating belt slip, paired with an optical encoder that halts rotation exactly at the 100th revolution.',
      descriptionAr:
        'محرك متصل مباشرة بمحور الدوران لمنع أي انزلاق، مع مرمز ضوئي يوقف الدوران تلقائياً بعد إتمام الدورة رقم 100 بدقة متناهية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'RPM Tolerance & Test Reproducibility',
          titleAr: 'تسامح سرعة الدوران وإعادة إنتاجية الفحص',
          contentEn:
            'USP mandates 25 ± 1 RPM. Speeds exceeding 26 RPM impart excessive kinetic energy, causing false failures, while speeds below 24 RPM lead to insufficient abrasion.',
          contentAr:
            'تحدد الدساتير سرعة 25 ± 1 دورة/دقيقة حصراً، حيث تسبب السرعة الزائدة طاقة حركية غير عادلة تكسر الحبوب، بينما تقلل السرعة المنخفضة من قسوة الاختبار.',
        },
      ],
    },
    {
      id: 'friab_10deg_stand',
      nameEn: '10-Degree Tilt Stand for Large/Effervescent Tablets',
      nameAr: 'قاعدة الإمالة بزاوية 10 درجات للأقراص الكبيرة والفوارة',
      subtitleEn: 'USP accessory preventing irregular tablet landing',
      subtitleAr: 'ملحق دستوري يميل الأسطوانة 10 درجات لمنع استلقاء الحبوب العريضة',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Required for tablets with diameter > 13 mm or specific convex profiles where tablets tend to slide along edges rather than tumbling freely.',
      descriptionAr:
        'تُستخدم للأقراص التي يزيد قطرها عن 13 مم لمنع انزلاقها على حافة الأسطوانة وضمان تقلبها وسقوطها المتكرر كبقية الأقراص العادية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'USP <1216> Criteria for Acceptance',
          titleAr: 'معايير قبول تشغيلة الأقراص الدوائية',
          contentEn:
            'A maximum weight loss of not more than 1.0% is considered acceptable for most tablets. No cracked, cleaved, or broken tablets are permitted at the end of the test.',
          contentAr:
            'الحد الأقصى المسموح به لفقدان الوزن لا يتجاوز 1.0%. كما يُرفض الاختبار تماماً إذا ظهر أي قرص مشطور أو مكسور أو متشقق حتى لو كان الفقد بالوزن أقل من 1%.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_drum', x: 0.60, y: 0.50, componentId: 'friab_roche_drum', labelEn: 'Roche Drum', labelAr: 'أسطوانة روش', roleType: 'core' },
    { id: 'hs_motor', x: 0.30, y: 0.50, componentId: 'friab_direct_drive', labelEn: 'Drive Motor', labelAr: 'محرك الدوران', roleType: 'core' },
    { id: 'hs_stand', x: 0.50, y: 0.80, componentId: 'friab_10deg_stand', labelEn: 'Tilt Stand', labelAr: 'قاعدة الإمالة', roleType: 'core' },
  ],
};
