import { Instrument } from '../types/models';

export const GENERIC_VISCOMETER_DATA: Instrument = {
  id: 'generic_viscometer',
  nameEn: 'Rotational Viscometer & Rheometer',
  nameAr: 'جهاز قياس اللزوجة والديناميكا الانسيابية (Rotational Viscometer)',
  techniqueEn: 'Rotational Torque Viscometry & Rheological Fluid Characterization',
  techniqueAr: 'قياس اللزوجة الديناميكية بعزم الدوران والتوصيف الريولوجي للسوائل',
  taglineEn: 'Precision Dynamic Viscosity from 1 to 100,000,000 cP with Digital Shear Stress Analysis',
  taglineAr: 'قياس اللزوجة الديناميكية من 1 حتى 100 مليون سنتيبواز مع تحليل إجهاد القص ومعدل الجريان',
  descriptionEn:
    'The Rotational Viscometer determines fluid resistance to flow by measuring the torque required to rotate a certified spindle at constant angular velocity inside a sample. Fully compliant with ASTM D2196, USP <912>, and ISO 2555, it analyzes Newtonian and non-Newtonian behaviors (shear thinning, thixotropy, and yield stress).',
  descriptionAr:
    'يقيس مقياس اللزوجة الدوراني مقاومة السائل للجريان عبر قياس عزم الفتل (Torque) اللازم لتدوير مغزل معتمد بسرعة زاوية ثابتة داخل العينة. يتوافق الجهاز مع معايير ASTM D2196 و USP <912> و ISO 2555، ويدرس السلوك النيوتوني واللانيوتوني مثل الترقق بالقص والتكسوتروبيا عبر مختلف الصناعات الدوائية والغذائية والكيميائية.',
  workflowStepsEn: [
    'Sample volume loading into standardized temperature-jacketed measuring cup',
    'Peltier temperature equilibration to target test temperature (e.g., 20.0 or 25.0 ± 0.1 °C)',
    'Selecting calibrated spindle geometry (LV-1 through LV-4, RV-1 through RV-7, or cone-plate)',
    'Setting rotational speed (RPM) generating certified shear rate (1/s)',
    'Continuous digital optical encoder captures beryllium-copper spring deflection torque (%)',
    'Direct software conversion to dynamic viscosity (mPa·s / cP), shear stress, and flow curve',
  ],
  workflowStepsAr: [
    'تعبئة حجم محدد من العينة داخل خلية القياس المعيارية المزودة بغلاف حراري',
    'موازنة حرارة العينة بدقة عبر نظام بيلتيير الإلكتروني (مثلاً 20.0 أو 25.0 ± 0.1 مئوية)',
    'تركيب المغزل المعاير المناسب لنطاق اللزوجة (LV للسوائل الخفيفة، RV للمتوسطة، مخروط وسطح)',
    'تحديد سرعة الدوران الزاوية (RPM) التي تولد معدل قص معتمد في السائل (1/s)',
    'قياس انحراف نابض البريليوم-نحاس فائق الدقة كهروبصرياً لحساب نسبة عزم الدوران المطبق (%)',
    'التحويل الرقمي المباشر إلى اللزوجة الديناميكية بميلي باسكال.ثانية (mPa·s / cP) ومنحنى الانسياب',
  ],
  components: [
    {
      id: 'visc_torque_spring',
      nameEn: 'Calibrated Beryllium-Copper Torque Sensor',
      nameAr: 'نابض قياس عزم الفتل الكهروبصري (Torque Sensor)',
      subtitleEn: 'Ultra-low hysteresis spring sensing internal viscous drag',
      subtitleAr: 'نابض بريليوم-نحاس خالي من التباطؤ يحول مقاومة السائل إلى عزم فتل',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The heart of the rotational viscometer: precisely calibrated spring measuring deflection between the motor drive shaft and the rotating spindle, accurate to ± 1.0% of full scale.',
      descriptionAr:
        'قلب جهاز قياس اللزوجة: نابض عالي المعايرة يقيس زاوية الانحراف بين محور المحرك ومحور المغزل الغاطس في السائل بدقة تفوق ± 1% من كامل النطاق.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Viscosity Torque Equations',
          titleAr: 'معادلات عزم الدوران وقانون نيوتن للزوجة',
          contentEn:
            'Dynamic viscosity (η) is defined by Newton’s law: τ = η * γ̇, where τ is shear stress and γ̇ is shear rate. Viscometer software calculates η = (Torque * Spindle Factor) / RPM, expressing results in mPa·s (equivalent to cP).',
          contentAr:
            'تُعرّف اللزوجة الديناميكية بقانون نيوتن: τ = η * γ̇، حيث τ إجهاد القص و γ̇ معدل القص. يحسب الجهاز اللزوجة: η = (عزم الفتل * معامل المغزل) / سرعة الدوران، بوحدة ميلي باسكال.ثانية (mPa·s).',
        },
      ],
    },
    {
      id: 'visc_spindle_set',
      nameEn: 'Certified Precision Spindles (LV / RV / Cone-Plate)',
      nameAr: 'مجموعة المغازل القياسية المعايرة (LV / RV / المخروط والسطح)',
      subtitleEn: '316L Stainless steel polished cylindrical and disk geometries',
      subtitleAr: 'مغازل أسطوانية وقرصية مصقولة من فولاذ مقاوم للصدأ 316L',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Interchangeable geometries engineered to produce well-defined laminar shear fields without turbulent vortex breakdown.',
      descriptionAr:
        'أشكال هندسية معيارية دقيقة مصممة لتوليد حقل قص صفيحي منتظم داخل السائل دون حدوث دوامات اضطرابية تشوش قراءة اللزوجة الحقيقية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Spindle Geometry Selection',
          titleAr: 'اختيار المغزل المناسب لمجال اللزوجة',
          contentEn:
            'LV spindles are optimized for low-viscosity juices, broths, and solvents (1–6,000 cP). RV spindles handle medium-viscosity creams, emulsions, and oils (100–100,000 cP). HA/HB handle high-viscosity pastes and polymers.',
          contentAr:
            'تُخصص مغازل LV للسوائل الخفيفة والشرابات (1 إلى 6000 cP)، ومغازل RV للكريمات والزيوت والمستحلبات (100 إلى 100,000 cP)، ومغازل HA/HB للمعاجين والبوليمرات العالية اللزوجة.',
        },
      ],
    },
    {
      id: 'visc_temp_jacket',
      nameEn: 'Thermostatted Small-Sample Chamber & Peltier Jacket',
      nameAr: 'حجرة العينات الدقيقة ذات الغلاف الحراري ببيلتيير',
      subtitleEn: 'Solid-state Peltier jacket controlling temperature to ± 0.05 °C',
      subtitleAr: 'غلاف بيلتيير حراري صلب يضبط حرارة العينة بدقة ± 0.05 مئوية',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Viscosity is exponentially temperature-dependent (typically changing 2% to 10% per °C). The Peltier cell maintains rapid, stable thermal equilibrium from 0 °C to 100 °C.',
      descriptionAr:
        'اللزوجة حساسة جداً للحرارة وتتغير بنسبة 2% إلى 10% لكل درجة مئوية واحدة. يضمن غلاف بيلتيير تثبيت حرارة السائل بدقة بالغة لمنع أي أخطاء في نتائج الفحص.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Arrhenius Temperature Dependence',
          titleAr: 'علاقة أرهينيوس للحرارة واللزوجة',
          contentEn:
            'Fluid viscosity follows the Arrhenius equation: η = A * exp(Ea / RT). Strict temperature control is mandatory for QC release specifications in pharmaceuticals and food production.',
          contentAr:
            'تتبع لزوجة السوائل معادلة أرهينيوس: η = A * exp(Ea / RT). يعد التثبيت الحراري شرطاً إجبارياً لإجازة تشغيلات الأدوية والأغذية وزيوت المحركات.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_spring', x: 0.50, y: 0.25, componentId: 'visc_torque_spring', labelEn: 'Torque Sensor', labelAr: 'مستشعر عزم الفتل', roleType: 'core' },
    { id: 'hs_spindle', x: 0.50, y: 0.55, componentId: 'visc_spindle_set', labelEn: 'Spindle Geometry', labelAr: 'المغزل المعاير', roleType: 'core' },
    { id: 'hs_jacket', x: 0.50, y: 0.75, componentId: 'visc_temp_jacket', labelEn: 'Thermal Jacket', labelAr: 'الغلاف الحراري', roleType: 'core' },
  ],
};
