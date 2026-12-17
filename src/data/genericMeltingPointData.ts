import { Instrument } from '../types/models';

export const GENERIC_MELTING_POINT_DATA: Instrument = {
  id: 'generic_melting_point',
  nameEn: 'Automatic Melting Point & Boiling Point Apparatus',
  nameAr: 'جهاز تحديد نقطة الانصهار والغليان الآلي (Melting Point Apparatus)',
  techniqueEn: 'Video Optical Transmission Capillary Phase Transition Analysis',
  techniqueAr: 'التحليل البصري بالفيديو للتحول الطوري في الأنابيب الشعرية',
  taglineEn: 'Simultaneous 3-Capillary Video Analysis up to 400 °C with Automatic Meniscus & Clear Point Detection',
  taglineAr: 'تحليل مصور متزامن لـ 3 عينات شعرية حتى 400 مئوية مع رصد آلي لنقطتي التقعر والصفاء التام',
  descriptionEn:
    'The Automatic Melting Point Apparatus determines the melting temperature, melting range, and thermal purity of crystalline chemical substances and pharmaceutical active ingredients (APIs). Fully compliant with USP <741> and EP 2.2.14, it utilizes a high-resolution CMOS camera and digital heating furnace to eliminate subjective human viewing errors.',
  descriptionAr:
    'جهاز قياس درجة ونقطة الانصهار الآلي هو الأداة الدستورية الأساسية لتحديد هوية ونقاوة المواد الخام الدوائية والبلورات العضوية وفق دستور الأدوية USP <741> و EP 2.2.14. يستخدم الجهاز كاميرا CMOS رقمية عالية الدقة تسجل تحول المادة من الحالة الصلبة إلى السائلة وتلتقط نقطتي التقعر الأولي (Meniscus) والذوبان التام (Clear Point) دون أي خطأ بشري.',
  workflowStepsEn: [
    'Packing fine dry substance powder into standardized glass capillary tubes to 3 mm height',
    'Inserting up to 3 capillaries simultaneously into the anodized heating furnace block',
    'Programming thermal method: starting temperature, fast pre-heating ramp, and linear measuring ramp (0.5 to 2.0 °C/min)',
    'High-magnification digital camera continuously illuminates and captures sample reflection/transmission',
    'Image processing algorithms detect onset collapse, meniscus formation point, and final clear point',
    'Automatic generation of thermodynamic melting curve, synchronized video replay, and USP compliance certificate',
  ],
  workflowStepsAr: [
    'دك مسحوق المادة الخام الجاف والناعم داخل أنبوب شعري زجاجي معتمد بارتفاع 3 مم',
    'إدخال حتى 3 أنابيب شعرية بالتزامن داخل الفرن الحراري المعدني المعزول',
    'برمجة طريقة الفحص: حرارة البدء، التسخين السريع، ثم معدل التدرج الحراري الدستوري البطيء (0.5 إلى 2 مئوية/دقيقة)',
    'كاميرا مجهرية رقمية عالية السرعة تسجل التغير في نفاذية وانعكاس الضوء للبلورات إطاراً بإطار',
    'خوارزمية الذكاء الاصطناعي ترصد لحظة تقعر السائل الأولي (Meniscus Point) ونقطة الانصهار الصافية (Clear Point)',
    'إصدار منحنى التحول الطوري الحراري الكامل مع تسجيل فيديو قابل للمراجعة وتوثيق المطابقة الدستورية',
  ],
  components: [
    {
      id: 'melt_heating_block',
      nameEn: 'Precision Anodized Aluminum Heating Block',
      nameAr: 'حجرة التسخين المعدنية المعزولة عالية الدقة',
      subtitleEn: 'Resistance-heated ceramic/aluminum block from Ambient to 400 °C',
      subtitleAr: 'كتلة تسخين متجانسة تصل حتى 400 مئوية مع تبريد هوائي مدمج',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Engineered with dual PT1000 platinum resistance temperature sensors, providing linear temperature ramps down to 0.1 °C/min and rapid post-test fan cooling.',
      descriptionAr:
        'كتلة تسخين بأعلى درجات العزل والتجانس مزودة بحساسات بلاتينية مزدوجة PT1000، تتيح تدرجاً حرارياً فائق النعومة يبدأ من 0.1 مئوية/دقيقة مع تبريد توربيني سريع بعد الفحص.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Thermal Uniformity & Ramp Rates',
          titleAr: 'التجانس الحراري ومعدل التسخين الدستوري',
          contentEn:
            'USP <741> requires ramp rates not exceeding 1.0 °C/min near the expected melting point. Faster rates induce thermal lag, leading to artificially elevated melting temperatures.',
          contentAr:
            'يشترط دستور الأدوية معدل تدرج حراري بطيء (1 مئوية/دقيقة) عند الاقتراب من نقطة الانصهار لتفادي التباطؤ الحراري الذي يرفع درجة الانصهار المقاسة بشكل خاطئ.',
        },
      ],
    },
    {
      id: 'melt_video_engine',
      nameEn: 'CMOS Video Camera & Digital Image Analysis Engine',
      nameAr: 'كاميرا CMOS الرقمية وخوارزمية تحليل الصور',
      subtitleEn: 'High-speed optical sensor measuring light transmission changes',
      subtitleAr: 'مستشعر بصري عالي السرعة يرصد تحول المادة المعتمة إلى سائل شفاف',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Measures the shift from opaque scattering powder to transparent liquid meniscus, plotting transmitted light percentage versus temperature.',
      descriptionAr:
        'يرصد تحول المسحوق المعتم المشتت للضوء إلى سائل رائق شفاف ينفذ منه الضوء، ويرسم منحنى بياني لنسبة النفاذية الضوئية مقابل درجة الحرارة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Meniscus vs Clear Point Definitions',
          titleAr: 'تعريف نقطة التقعر ونقطة الانصهار التام',
          contentEn:
            'Meniscus Point corresponds to the temperature at which the solid substance collapses and a liquid meniscus is first observed. Clear Point is when the last solid particle dissolves completely.',
          contentAr:
            'نقطة التقعر (Meniscus) هي درجة الحرارة التي يظهر عندها أول سائل متقعر، ونقطة الصفاء (Clear Point) هي اللحظة التي تختفي فيها آخر نواة صلبة داخل الأنبوب.',
        },
      ],
    },
    {
      id: 'melt_capillary_holder',
      nameEn: 'Triple-Capillary Precision Optical Guide',
      nameAr: 'دليل الأنابيب الشعرية الثلاثي المعاير',
      subtitleEn: 'Houses 3 standard melting point capillaries with shadow-free LED backlighting',
      subtitleAr: 'يستوعب 3 أنابيب شعرية مع إضاءة خلفية متجانسة خالية من الظلال',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Allows simultaneous testing of reference standard and sample duplicates under identical thermal conditions to confirm chemical identity and polymorph purity.',
      descriptionAr:
        'يتيح فحص عينة قياسية مع عينتي اختبار بالتزامن تحت ظروف حرارية متطابقة تماماً لتأكيد هوية المادة الدوائية ونقاوة شكلها البلوري.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Polymorphism & Melting Depression',
          titleAr: 'تعدد الأشكال البلورية وانخفاض نقطة الانصهار',
          contentEn:
            'Impure substances exhibit a broadened melting range and depressed onset temperature according to the Van ’t Hoff equation. Sharp 0.5 °C melting ranges indicate high chemical purity.',
          contentAr:
            'تسبب الشوائب انخفاض نقطة الانصهار واتساع مجال الذوبان وفق معادلة فان هوف. ويدل مجال الانصهار الضيق (0.5 مئوية) على النقاوة الكيميائية الفائقة.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_furnace', x: 0.50, y: 0.40, componentId: 'melt_heating_block', labelEn: 'Heating Block', labelAr: 'كتلة التسخين', roleType: 'core' },
    { id: 'hs_cam', x: 0.50, y: 0.70, componentId: 'melt_video_engine', labelEn: 'Video Camera', labelAr: 'كاميرا الفيديو', roleType: 'core' },
    { id: 'hs_cap', x: 0.50, y: 0.20, componentId: 'melt_capillary_holder', labelEn: 'Capillary Holder', labelAr: 'حامل الأنابيب الشعرية', roleType: 'core' },
  ],
};
