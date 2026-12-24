import { Instrument } from '../types/models';

export const GENERIC_DISSOLUTION_DATA: Instrument = {
  id: 'generic_dissolution',
  nameEn: 'USP Dissolution Tester (Apparatus 1 & 2)',
  nameAr: 'جهاز فحص الانحلال والذوبان الدوائي (USP Dissolution Tester)',
  techniqueEn: 'Drug Release Kinetics & Pharmacopeial In-Vitro Dissolution',
  techniqueAr: 'حركية تحرر وانحلال المادة الفعالة واختبار الذوبان الدستوري',
  taglineEn: '6/8-Vessel Precision Water Bath with Automated Automated Sampling & Dual Paddle/Basket Drives',
  taglineAr: 'حمام مائي فائق الدقة بـ 6 إلى 8 كؤوس مع سحب آلي للعينات ومحركات مزدوجة للمجاديف والسلال',
  descriptionEn:
    'The USP Dissolution Tester evaluates the rate and extent of active pharmaceutical ingredient (API) release from solid dosage forms (tablets, capsules, transdermal patches). Operating in strict accordance with USP <711> and EP 2.9.3, it maintains 37 ± 0.5 °C physiological conditions with wobble-free shaft rotation and automated autosampling.',
  descriptionAr:
    'يعد جهاز الانحلال الدوائي المعيار الذهبي في مختبرات الرقابة النوعية الدوائية لتقييم سرعة ومدى تحرر المادة الفعالة من الأقراص والكبسولات ومقارنتها حيوياً. يعمل الجهاز بدقة متناهية وفق دستور الأدوية الأمريكي USP <711> والأوروبي EP 2.9.3 تحت حرارة 37 ± 0.5 مئوية مع انعدام أي اهتزاز للمحاور وسحب آلي مبرمج.',
  workflowStepsEn: [
    'Degassing & dispensing 900 mL dissolution medium (0.1N HCl, Buffer pH 4.5 or 6.8)',
    'Pre-heating water bath and vessels to 37.0 ± 0.5 °C with calibrated thermistor probes',
    'Simultaneous tablet drop using automated drop manifold into all active vessels',
    'Synchronous stirring at specified RPM (e.g., 50 RPM for paddle, 100 RPM for basket)',
    'Automated automated micro-sampling at validated timepoints (5, 10, 15, 30, 45, 60 min)',
    'Online/Offline quantification via UV-Vis Spectrophotometry or HPLC at analytical wavelength',
  ],
  workflowStepsAr: [
    'إزالة الغازات وتعبئة 900 مل من وسط الانحلال (حمض HCl 0.1 عياري أو دارئ pH 4.5 / 6.8)',
    'تسخين الحمام المائي والكؤوس حتى 37.0 ± 0.5 مئوية والتحقق بحساسات الحرارة المعايرة',
    'إسقاط الأقراص الدوائية بشكل متزامن في جميع الكؤوس عبر مزلاق الإسقاط الآلي',
    'التحريك المتزامن بسرعة دوران مضبوطة بدقة (50 دورة/دقيقة للمجداف أو 100 دورة للسلة)',
    'سحب العينات آلياً عند أزمنة محددة بدقة (5، 10، 15، 30، 45، 60 دقيقة) مع تعويض الحجم',
    'القياس الكمي بنسبة الذوبان عبر مقياس طيف UV-Vis أو HPLC وفق الدستور المعتمد',
  ],
  components: [
    {
      id: 'diss_water_bath',
      nameEn: 'Constant-Temperature Acrylic Water Bath',
      nameAr: 'حمام مائي أكريليكي متجانس الحرارة',
      subtitleEn: 'Seamless molded bath with 37.0 ± 0.5 °C circulation heater',
      subtitleAr: 'حمام مقولب خالي من الفواصل مع مضخة تدوير وسخان رقمي',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Thick clear acrylic bath holding heating medium with high-flow circulating pump ensuring zero thermal gradient across all 6 to 8 dissolution vessels.',
      descriptionAr:
        'حمام من الأكريليك المقوى عالي النقاء يحمل ماء التسخين مع مضخة تدوير صامتة تضمن توحيد الحرارة التام عند 37 ± 0.5 مئوية دون أي تدرج حراري بين الكؤوس.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Thermal Bath Principle & Construction',
          titleAr: 'المبدأ الهندسي للحمام المائي المتجانس',
          contentEn:
            'The water bath replicates internal human body core temperature (37.0 ± 0.5 °C) as mandated by USP <711>. It features an external circulating pump with heating elements isolated from the test bench to prevent any vibration transfer to the dissolution vessels.',
          contentAr:
            'يحاكي الحمام المائي درجة حرارة الجسم البشري الفيزيولوجية (37.0 ± 0.5 مئوية) وفق اشتراطات دستور الأدوية الأمريكي USP <711>. يتميز بسخان خارجي ومضخة تدوير معزولة ميكانيكياً لمنع انتقال أي اهتزازات إلى كؤوس الانحلال.',
        },
      ],
    },
    {
      id: 'diss_vessels',
      nameEn: 'Precision Hemispherical Glass Vessels (1000 mL)',
      nameAr: 'كؤوس الانحلال الزجاجية نصف الكروية (1000 مل)',
      subtitleEn: 'Precision cylindrical borosilicate glass with spherical bottom',
      subtitleAr: 'زجاج بوروسيليكات عالي المتانة بقاع نصف كروي متطابق هندسياً',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Standard 1000 mL glass vessels with strictly controlled hemispherical bottom geometry, certified zero optical eccentricity, and individual covers to prevent evaporation.',
      descriptionAr:
        'كؤوس قياسية بسعة 1000 مل بقاع نصف كروي فائق الدقة الهندسية لمنع تكون أي مناطق ركود هيدروديناميكية، ومزودة بأغطية محكمة لمنع تبخر وسط الانحلال.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Vessel Hydrodynamics & Centering',
          titleAr: 'هيدروديناميكية الكأس والمحاذاة المركزية',
          contentEn:
            'USP compliance requires vessels to be centered within ± 1.0 mm of the stirring shaft axis. Any tilt or irregularity creates vortex distortion, causing erroneous dissolution profile shifts.',
          contentAr:
            'يشترط دستور الأدوية تطابق محور الكأس مع محور التحريك بدقة انحراف أقل من 1.0 مم. أي ميلان أو تشوه في القاع يؤدي إلى اضطراب الدوامة وتغيير سرعة ذوبان الدواء.',
        },
      ],
    },
    {
      id: 'diss_paddles_baskets',
      nameEn: 'USP Apparatus 1 Baskets & Apparatus 2 Paddles',
      nameAr: 'أدوات التحريك: سلال USP 1 ومجاديف USP 2',
      subtitleEn: 'Passivated 316 stainless steel or PTFE-coated stirring shafts',
      subtitleAr: 'محاور تحريك من الفولاذ المقاوم للصدأ 316 المعالج أو المغلف بالتيفلون',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Certified interchangeable shafts with USP Apparatus 1 (40-mesh stainless steel baskets for capsules) and Apparatus 2 (precision blades/paddles for tablets) maintaining exact 25 ± 2 mm height from vessel bottom.',
      descriptionAr:
        'محاور تحريك معيارية قابلة للتبديل تشمل سلال الفولاذ المقاوم للصدأ قياس 40 مش (Apparatus 1) ومجاديف التحريك نصف الدائرية (Apparatus 2) مع ضبط الارتفاع بدقة 25 ± 2 مم من قاع الكأس.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Stirring Mechanics & Noyes-Whitney Kinetics',
          titleAr: 'ميكانيكا التحريك ومعادلة نويز-ويتني',
          contentEn:
            'The dissolution rate is governed by the Noyes-Whitney equation: dC/dt = (D * A / h) * (Cs - C). Rotation speed directly modulates the diffusion layer thickness (h). Standard testing runs at 50 RPM (paddles) or 100 RPM (baskets).',
          contentAr:
            'يخضع معدل الانحلال لمعادلة نويز-ويتني الشهيرة: dC/dt = (D * A / h) * (Cs - C). تؤثر سرعة الدوران مباشرة على سماكة طبقة الانتشار (h). السرعة القياسية المعتمدة هي 50 دورة/دقيقة للمجداف و 100 دورة/دقيقة للسلة.',
        },
      ],
    },
    {
      id: 'diss_drive_head',
      nameEn: 'Motorized Lift Drive Head & Tachometer',
      nameAr: 'رأس القيادة الآلي الحركي ومقياس سرعة الدوران',
      subtitleEn: 'Microprocessor-controlled belt/gear drive with optical RPM sensor',
      subtitleAr: 'محرك رقمي مع مستشعر بصري للدوران وضبط الارتفاع الآلي',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Motorized upper housing that smoothly lifts and lowers shafts simultaneously, with digital tachometer maintaining speed within ± 1 RPM.',
      descriptionAr:
        'القسم العلوي الحركي الذي يرفع ويخفض محاور التحريك بالتزامن وبشكل آلي ناعم، ومزود بمقياس دوران ليزري يحافظ على استقرار السرعة بهامش لا يتجاوز ± 1 دورة/دقيقة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Wobble & Vibration Specifications',
          titleAr: 'معايير الاهتزاز والدوران اللامركزي (Wobble)',
          contentEn:
            'Under mechanical qualification standards, total shaft wobble must remain strictly below 1.0 mm total indicator reading (TIR), and vibration acceleration must remain under 0.20 mils.',
          contentAr:
            'وفق معايير الفحص الميكانيكي الدستورية، يجب ألا يتجاوز الانحراف الدوراني (Wobble) لمحور التحريك 1.0 مم، ويجب عزل أي اهتزازات ميكانيكية لضمان عدم تسريع الانحلال صناعياً.',
        },
      ],
    },
    {
      id: 'diss_autosampler',
      nameEn: 'Automated Sampling Manifold & Cannula Probes',
      nameAr: 'منظومة السحب الآلي وأنابيب الكانيولا المبرمجة',
      subtitleEn: 'Peristaltic or syringe pump with inline porous cannula filters',
      subtitleAr: 'مضخة تمعجية/محقنية مع فلاتر كانيولا مسامية لسحب العينات الدقيق',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Automated arm lowers sampling probes to the exact mid-point zone of dissolution medium at programmed time intervals, drawing filtered aliquots and replacing fresh medium volume.',
      descriptionAr:
        'ذراع آلي ينزل أنابيب السحب إلى منتصف المسافة بين سطح السائل وأعلى الشفرة بدقة لسحب حجم محدد وفلترته فورياً مع تعويض الوسط تلقائياً لمنع تغير الحجم الكلي.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Autosampling Integrity & Filtration',
          titleAr: 'نزاهة السحب الآلي والفلترة الفورية',
          contentEn:
            'Immediate filtration at the cannula tip (using 10 µm to 35 µm UHMW-PE or porous steel filters) stops ongoing tablet particle dissolution, capturing the exact instantaneous concentration.',
          contentAr:
            'الفلترة الفورية عند رأس أنبوب السحب (بفلاتر 10 إلى 35 ميكرون) توقف فوراً ذوبان أي جزيئات دوائية عالقة، مما يثبت التركيز الفعلي اللحظي لنقطة الفحص الزمنية بدقة تامة.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_bath', x: 0.5, y: 0.75, componentId: 'diss_water_bath', labelEn: 'Water Bath', labelAr: 'الحمام المائي', roleType: 'core' },
    { id: 'hs_vessels', x: 0.5, y: 0.60, componentId: 'diss_vessels', labelEn: 'Dissolution Vessels', labelAr: 'كؤوس الانحلال', roleType: 'core' },
    { id: 'hs_paddles', x: 0.5, y: 0.45, componentId: 'diss_paddles_baskets', labelEn: 'Paddles / Baskets', labelAr: 'المجاديف والسلال', roleType: 'core' },
    { id: 'hs_head', x: 0.5, y: 0.25, componentId: 'diss_drive_head', labelEn: 'Motor Drive Head', labelAr: 'رأس القيادة الآلي', roleType: 'core' },
    { id: 'hs_sampler', x: 0.78, y: 0.35, componentId: 'diss_autosampler', labelEn: 'Autosampler', labelAr: 'حاقن وساحب العينات', roleType: 'core' },
  ],
};
