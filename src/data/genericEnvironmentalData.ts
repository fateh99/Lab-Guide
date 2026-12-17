import { Instrument } from '../types/models';

export const GENERIC_COD_REACTOR_PHOTOMETER_DATA: Instrument = {
  id: 'generic_cod_reactor_photometer',
  nameEn: 'COD Thermoreactor & Multiparameter Water Photometer (EPA 410.4 / ISO 15705)',
  nameAr: 'مفاعل الهضم الحراري ومقياس الأكسجين المستهلك كيميائياً COD (EPA 410.4 / ISO 15705)',
  techniqueEn: 'Closed-Reflux Dichromate Thermoreactor & LED Colorimetric Photometry',
  techniqueAr: 'الهضم الحراري المغلق بثاني كرومات البوتاسيوم والقياس الطيفي اللوني للمياه',
  taglineEn:
    'Dual-zone 150 °C COD vial digestion + barcode multiparameter photometer (COD, NH₃-N, NO₃⁻, TN, TP, Cl₂)',
  taglineAr:
    'مفاعل هضم أنبوبي على 150 °C مدمج مع مقياس طيفي باركود لتقدير COD والنيتروجين والفوسفور والكلور والكروم',
  descriptionEn:
    'An integrated environmental water compliance workstation pairing a 24-well PID-regulated aluminum heating block (150 °C ± 0.5 °C for EPA 410.4 / ISO 15705 sealed-vial dichromate digestion) behind a hinged polycarbonate splash shield with a beam-split LED multiparameter photometer featuring automatic 16 mm barcode vial rotation reading COD (3–15,000 mg/L), Ammonia-N, Nitrate, Total Nitrogen, Total Phosphorus, Free/Total Chlorine, and Cr⁶⁺.',
  descriptionAr:
    'محطة امتثال بيئي متكاملة لتحليل مياه الشرب والصرف الصحي والصناعي: تجمع بين مفاعل هضم حراري بـ 24 بئراً مزوداً بدرع أمان زجاجي لحفظ أنابيب ثاني كرومات البوتاسيوم عند 150.0 ± 0.5 °C لمدة ساعتين (EPA 410.4 / ISO 15705)، ومقياس طيفي ضوئي أوتوماتيكي يقرأ أنابيب الـ 16 مم بالباركود الدوّار لقياس COD (حتى 15,000 mg/L)، الأمونيا، النترات، النيتروجين الكلي TN، الفوسفور الكلي TP، والكلور الحر/الكلي.',
  workflowStepsEn: [
    'Pipette 2.00 mL homogenized water/wastewater sample into a sealed 16 mm COD dichromate-sulfuric acid reagent vial (with HgSO₄ chloride masker); prepare a deionized water reagent blank.',
    'Preheat the aluminum reactor block to 150.0 °C, insert vials, close the hinged protective polycarbonate shield, and digest for exactly 120 minutes.',
    'Allow vials to cool to ~60 °C inside the rack, invert gently to suspend any Ag₂SO₄/HgCl₂ precipitate, and cool to room temperature (20–25 °C) in the dark.',
    'Zero the photometer with the reagent blank and insert the barcode-labeled 16 mm sample tube; record absorbance at 420 nm (Low Range) or 620 nm (High Range) directly in mg/L O₂.',
  ],
  workflowStepsAr: [
    'سحب 2.00 mL من عينة المياه المتجانسة إلى أنبوب COD المغلق الحاوي على ثاني كرومات البوتاسيوم وحمض الكبريتيك وكبريتات الزئبق، مع تحضير أنبوب Blank بالماء المقطر.',
    'تسخين كتلة الألمنيوم مسبقاً إلى 150.0 °C ووضع الأنابيب ثم إغلاق الدرع الشفاف الواقي وتشغيل مؤقت الهضم لمدة 120 دقيقة.',
    'تبريد الأنابيب بعد الهضم إلى 60 °C ثم قلبها بلطف لمجانسة المكثف وإكمال تبريدها في الظلام إلى حرارة الغرفة (20–25 °C).',
    'تصفير المقياس الطيفي بأنبوب Blank وإدخال أنبوب العينة ليقرأ الباركود الدوار الامتصاص عند 420 nm أو 620 nm ويعرض قيمة COD مباشرة بـ mg/L O₂.',
  ],
  components: [
    {
      id: 'cod_thermoreactor_block',
      nameEn: '24-Well Dual-Zone Aluminum Thermoreactor & Safety Shield',
      nameAr: 'كتلة الهضم الحراري ثنائية المنطقة (24 أنبوباً) ودرع الأمان',
      subtitleEn:
        'Independent PID-controlled 150 °C (COD) & 105 °C (TN/TP/Metals) zones with armored polycarbonate lid.',
      subtitleAr:
        'منطقتا تسخين مستقلتان عند 150 °C (COD) و 105 °C (TN/TP) مع غطاء بولي كربونات مضاد للانفجار والطرطشة.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Precision-bored anodized aluminum block ensuring < ±0.5 °C well-to-well uniformity around 16 mm borosilicate vials, enclosed by a heat-resistant PTFE drip tray and latched polycarbonate blast guard.',
      descriptionAr:
        'كتلة ألمنيوم مؤكسدة مثقوبة بدقة للأنابيب القياسية 16 مم تحقق تجانساً حرارياً أفضل من ±0.5 °C، مع حوض تجميع PTFE ودرع شفاف مقاوم للضغط والرذاذ الحمضي.',
      technicalSpecs: {
        capacity: '24 × 16 mm Sealed Vials (Dual Independent 12+12 Zones)',
        tempRange: '37 °C – 165 °C (±0.5 °C Uniformity, Fixed 150 °C / 100 °C)',
        safetyShield: 'Latching Polycarbonate Blast Hood + Over-Temp Fuse',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Closed-Reflux Chromate Digestion Stability',
          titleAr: 'ثبات الهضم الحمضي المغلق لثاني كرومات البوتاسيوم',
          contentEn:
            'Maintaining 150.0 ± 0.5 °C across all 24 wells oxidizes > 98% of refractory aromatics and short-chain organics without volatile fatty acid loss thanks to PTFE-lined screw caps.',
          contentAr:
            'يضمن ثبات الحرارة عند 150.0 ± 0.5 °C أكسدة أكثر من 98% من الملوثات العضوية العنيدة دون هروب الأحماض المتطايرة بفضل الإغلاق المحكم بـ PTFE.',
        },
      ],
    },
    {
      id: 'cod_barcode_photometer',
      nameEn: '360° Rotating Barcode Cuvette Well & Multiparameter LED Array',
      nameAr: 'حجرة القراءة الطيفية الدوارة وقارئ الباركود متعدد الأطوال الموجية',
      subtitleEn:
        'Zero-moving-optics LED array (420–880 nm) performing 10-point rotational outlier rejection on 16 mm vials.',
      subtitleAr:
        'مصفوفة LED طويلة العمر تقرأ الامتصاص عند 420–880 nm مع تدوير الأنبوب 10 مرات لاستبعاد الخدوش.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A motorized turntable spins each 16 mm reagent tube 360° while scanning the barcode method ID and averaging 10 optical path measurements to eliminate glass scratches, turbidity streaks, and condensation artifacts.',
      descriptionAr:
        'تدور حجرة الأنبوب 360 درجة لقراءة رمز الباركود والتعرف التلقائي على الاختبار (COD/TN/TP/NH₃) وأخذ 10 قراءات واستبعاد الشاذة منها لتجنب تأثير خدوش الزجاج.',
      technicalSpecs: {
        wavelengths: '420, 445, 520, 560, 620, 660, 810, 880 nm Solid-State LED',
        strayLight: '< 0.1 %T (Open-Well Ambient-Light Immune)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: '420 nm Cr⁶⁺ Depletion vs. 620 nm Cr³⁺ Formation',
          titleAr: 'القياس المزدوج لاستهلاك Cr⁶⁺ (420 nm) وتكوّن Cr³⁺ (620 nm)',
          contentEn:
            'Low-range COD (3–150 mg/L) quantifies residual yellow dichromate (Cr⁶⁺) decrease at 420 nm, whereas high-range COD (20–15,000 mg/L) directly measures emergent green chromic ion (Cr³⁺) at 620 nm.',
          contentAr:
            'يُقاس التركيز المنخفض (3–150 mg/L) عبر نقص لون Cr⁶⁺ الأصفر عند 420 nm، بينما يُقاس التركيز العالي عبر زيادة لون Cr³⁺ الأخضر عند 620 nm.',
        },
      ],
    },
    {
      id: 'cod_reagent_chemistry',
      nameEn: 'Pre-Dosed Cr₂O₇²⁻ / Ag₂SO₄ / HgSO₄ Vial Chemistry & Chloride Masking',
      nameAr: 'أنابيب الكواشف المعيارية المحفّزة بالفضة وحاجب الكلوريد الزئبقي',
      subtitleEn:
        'Silver sulfate catalyst oxidizes aliphatic organics; mercuric sulfate eliminates Cl⁻ interference up to 2,000 mg/L.',
      subtitleAr:
        'يحفّز Ag₂SO₄ أكسدة المركبات الأليفاتية ويحجب HgSO₄ تداخل الكلوريدات حتى 2000 mg/L.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Factory-dispensed 16 mm tubes in Ultra-Low (0.7–40), Low (3–150), High (20–1,500), and High+ (200–15,000 mg/L) ranges minimize analyst contact with hot 85% sulfuric acid and toxic hexavalent chromium.',
      descriptionAr:
        'أنابيب مسبقة التعبئة بأربع نطاقات قياسية (من 0.7 حتى 15,000 mg/L) تقلص استهلاك الكواشف السامة وتحمي المحلل من التعامل المباشر مع حمض الكبريتيك المركز والكروم السداسي.',
      technicalSpecs: {
        ranges: '0.7–40 | 3–150 | 20–1,500 | 200–15,000 mg/L O₂',
        chlorideTolerance: 'Up to 2,000 mg/L Cl⁻ (HgSO₄ Complexation)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Controlling Positive Chloride Interference',
          titleAr: 'منع تداخل الكلوريدات الموجب الكاذب',
          contentEn:
            'Without HgSO₄, chloride ions consume dichromate to form Cl₂ gas, inflating effluent COD; complexation into soluble HgCl₂ keeps chloride interference negligible below 2,000 mg/L.',
          contentAr:
            'دون كبريتات الزئبق تستهلك أيونات الكلوريد ثاني الكرومات مسببة ارتفاعاً كاذباً في COD؛ ويربط HgSO₄ الكلوريد في معقّد خامل يحمي دقة القراءة.',
        },
      ],
    },
    {
      id: 'cod_qa_aqa_telemetry',
      nameEn: 'Touchscreen AQA Verification & LIMS Wastewater Discharge Logger',
      nameAr: 'معالج ضمان الجودة (AQA) وتصدير بيانات الامتثال البيئي LIMS',
      subtitleEn:
        'Onboard 200+ pre-programmed EPA/ISO curves, KHP QC control charts, and thermal cooling countdown.',
      subtitleAr:
        'أكثر من 200 منحنى مبرمج لمعايير EPA/ISO ومخططات مراقبة KHP وتصدير مباشر للـ LIMS.',
      roleType: 'core',
      visualKey: 'data_system',
      descriptionEn:
        'Stores 5,000 audit-stamped analytical measurements with operator ID, digestion block batch temperature log, Potassium Hydrogen Phthalate (KHP) recovery check, and Ethernet/USB CSV export.',
      descriptionAr:
        'يخزن 5,000 نتيجة مؤرخة برقم المشغّل، سجل حرارة الهضم الكامل للدفعة، فحص استرداد معيار فثالات هيدروجين البوتاسيوم KHP، وتصدير التقارير عبر الشبكة.',
      technicalSpecs: {
        methodsStored: '> 200 Pre-Calibrated Water & Wastewater Curves',
        qcStandard: 'Potassium Hydrogen Phthalate (KHP 500 mg/L O₂ Check)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Traceable Effluent Compliance Reporting',
          titleAr: 'التحقق بالـ KHP وسجلات التصريف الصناعي',
          contentEn:
            'Every digestion batch pairs its time-temperature profile log with KHP theoretical oxygen demand (1.175 mg O₂/mg KHP) recovery acceptance between 90–110%.',
          contentAr:
            'يرتبط كل تشغيل هضم بسجل حراري موثق مع قراءة معيار KHP الذي يمتلك طلباً نظرياً للأكسجين 1.175 mg O₂/mg للتحقق من قبول الدفعة (90–110%).',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_cod1',
      x: 0.28,
      y: 0.56,
      componentId: 'cod_thermoreactor_block',
      labelEn: '24-Well 150 °C Thermoreactor & Guard',
      labelAr: 'مفاعل الهضم الحراري 150°C والدرع الواقي',
      roleType: 'core',
    },
    {
      id: 'hs_cod2',
      x: 0.72,
      y: 0.50,
      componentId: 'cod_barcode_photometer',
      labelEn: 'Rotating Barcode LED Photometer',
      labelAr: 'المقياس الطيفي وقارئ الباركود الدوار',
      roleType: 'core',
    },
    {
      id: 'hs_cod3',
      x: 0.30,
      y: 0.36,
      componentId: 'cod_reagent_chemistry',
      labelEn: '16 mm Dichromate Reagent Vials',
      labelAr: 'أنابيب ثاني كرومات البوتاسيوم 16mm',
      roleType: 'core',
    },
    {
      id: 'hs_cod4',
      x: 0.72,
      y: 0.25,
      componentId: 'cod_qa_aqa_telemetry',
      labelEn: 'Touchscreen AQA & LIMS Logger',
      labelAr: 'شاشة التحقق AQA وسجل الامتثال',
      roleType: 'core',
    },
  ],
};

export const GENERIC_BOD_RESPIROMETER_DATA: Instrument = {
  id: 'generic_bod_respirometer',
  nameEn: 'Manometric BOD₅ Respirometer System (6-Position 20 °C Incubated)',
  nameAr: 'نظام قياس الطلب البيوكيميائي للأكسجين المانومتري BOD₅ (ست محطات عند 20 °C)',
  techniqueEn: 'Manometric Barometric Respirometry / ISO 5815 / APHA 5210D',
  techniqueAr: 'القياس التنفسي المانومتري المغلق للطلب البيوكيميائي للأكسجين BOD₅ (5 أيام / 20 °C)',
  taglineEn:
    'Continuous 5-day piezoresistive headspace BOD₅ logging with inductive stirring & CO₂-trap quivers',
  taglineAr:
    'تتبع مستمر لمدة 5 أيام بمجسات ضغط رقمية، تحريك مغناطيسي حثي، ومصائد هيدروكسيد الصوديوم لـ CO₂ عند 20.0 °C',
  descriptionEn:
    'A mercury-free 6-position manometric BOD₅ respirometer rack operating inside a precision 20.0 ± 0.5 °C refrigerated BOD incubator. Microorganisms oxidize organic matter inside sealed 500 mL amber borosilicate bottles under continuous magnetic stirring; evolved CO₂ is scrubbed by KOH/NaOH pellets inside the neck quiver so the net headspace pressure drop directly quantifies mg/L BOD₅ every 15 minutes over 5–28 days.',
  descriptionAr:
    'منظومة قياس تنفسي مانومترية خالية من الزئبق تضم 6 عبوات عنبرية سعة 500 mL موضوعة فوق منصة تحريك مغناطيسي حثي داخل حاضنة مبردة مضبوطة على 20.0 ± 0.5 °C. تستهلك البكتيريا الهوائية الأكسجين المذاب وتطلق CO₂ الذي تمتصه أقراص NaOH/KOH في الكأس العنقية، مما يسبب هبوطاً طردياً في ضغط الحيز العلوي تترجمه الرؤوس الحساسة مباشرة إلى منحنى BOD₅ يومي بالـ mg/L.',
  workflowStepsEn: [
    'Verify sample pH between 6.5–7.5, neutralize free chlorine with Na₂SO₃ if present, and seed nitrification-inhibited wastewater (using allylthiourea ATU) where required.',
    'Dispense the exact sample volume (e.g., 43.5 mL to 428 mL depending on expected 0–4,000 mg/L BOD range) into clean amber 500 mL bottles containing clean PTFE stir bars.',
    'Insert rubber seal quivers into bottle necks holding 3–4 NaOH/KOH pellets (or 45% KOH wicks), screw on calibrated piezoresistive sensor heads, and seat bottles on the 6-position inductive rack at 20.0 °C.',
    'Monitor real-time Day 1 through Day 5 BOD kinetic curves wirelessly or via controller; inspect glucose–glutamic acid (GGA 198 ± 30.5 mg/L) control bottle recovery.',
  ],
  workflowStepsAr: [
    'التحقق من ضبط pH العينة بين 6.5 و 7.5، إزالة الكلور المتبقي وإضافة مثبط النترجة (Allylthiourea ATU) ولقاح بكتيري حي عند اللزوم.',
    'قياس الحجم المحدد من العينة وفق المدى المتوقع (حتى 4,000 mg/L) داخل عبوات 500 mL العنبرية الحاجبة للضوء مع قضيب تحريك مغناطيسي.',
    'وضع مصيدة CO₂ المطاطية في عنق كل زجاجة ووضع 3–4 حبيبات NaOH/KOH بها، ثم تثبيت رؤوس القياس المانومترية بإحكام فوق منصة التحريك داخل حاضنة 20.0 °C.',
    'مراقبة المنحنى الحركي للأكسجين المستهلك يومياً حتى اليوم الخامس BOD₅ والتحقق من نجاح عينة الضبط القياسية GGA (198 ± 30.5 mg/L).',
  ],
  components: [
    {
      id: 'bod_sensor_heads',
      nameEn: '6× Digital Piezoresistive Manometric Sensor Heads',
      nameAr: 'ستة رؤوس استشعار ضغط بيزوريستيفي رقمية عالية الحساسية',
      subtitleEn:
        'Tracks −500 to +350 hPa barometric differential every 15 min without mercury.',
      subtitleAr:
        'تراقب هبوط الضغط الناتج عن التنفس البكتيري كل 15 دقيقة دون الحاجة للزئبق السام.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Seal-threaded sensor caps house barometrically compensated silicon strain-gauge pressure transducers and bright LED digits recording up to 480 BOD data points over 1–28 day biodegradability tests.',
      descriptionAr:
        'أغطية قياس محكمة الغلق تضم محولات ضغط سيليكونية معوّضة حرارياً وشاشات LED لكل عبوة تخزن حتى 480 نقطة زمنية لتجارب BOD₅ و BOD₂₈.',
      technicalSpecs: {
        measurementRange: '0–40 | 0–80 | 0–200 | 0–400 | 0–800 | 0–2,000 | 0–4,000 mg/L',
        pressureSpan: '500 – 1,350 hPa (±1 hPa Piezoresistive)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Ideal Gas Respirometric Conversion (APHA 5210D)',
          titleAr: 'التحويل المانومتري إلى mg/L O₂ بالغاز المثالي',
          contentEn:
            'Because CO₂ evolution stoichiometrically cancels O₂ consumption unless trapped, absorbing all gaseous CO₂ forces headspace pressure ΔP to drop strictly in proportion to consumed O₂ moles.',
          contentAr:
            'بما أن البكتيريا تطلق CO₂ مقابل استهلاك O₂، فإن امتصاص كامل CO₂ يحوّل الاستهلاك الحيوي إلى انخفاض صافي في الضغط ΔP يتناسب طردياً مع قيمة BOD₅.',
        },
      ],
    },
    {
      id: 'bod_amber_bottles_co2_trap',
      nameEn: '500 mL Amber Photoprotected Bottles & NaOH CO₂-Trap Quivers',
      nameAr: 'العبوات العنبرية 500 mL ومصائد هيدروكسيد الصوديوم لغاز CO₂',
      subtitleEn:
        'Blocks photosynthetic algae interference while continuously scrubbing evolved respiration CO₂.',
      subtitleAr:
        'تمنع الطحالب الضوئية من توليد أكسجين كاذب وتمتص غاز CO₂ المنبعث كلياً.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Low-actinic amber borosilicate glass prevents algal photosynthesis that would otherwise release oxygen and depress BOD readings, while elastomeric quivers hold alkaline KOH/NaOH desiccant above the liquid vortex.',
      descriptionAr:
        'يمنع الزجاج العنبري أي تمثيل ضوئي للطحالب قد يفرز أكسجيناً إضافياً، بينما تحجز المصائد المطاطية حبيبات القلوي لإزالة CO₂ بسرعة.',
      technicalSpecs: {
        nominalVolume: '510 mL ± 2 mL Amber Borosilicate Bottles (6 Positions)',
        co2Absorbent: 'NaOH / KOH Pellets or 45% KOH Filter Wick in Quiver',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Headspace-to-Liquid Ratio & Oxygen Supply',
          titleAr: 'تناسب حجم الحيز العلوي مع مدى التركيز',
          contentEn:
            'Unlike classic 300 mL Winkler bottles limited to 9 mg/L dissolved oxygen, manometric air headspace supplies 21% O₂ reservoir enabling direct undiluted analysis up to 4,000 mg/L.',
          contentAr:
            'خلافاً لطريقة التخفيف الكلاسيكية المحدودة بـ 9 mg/L أكسجين مذاب، يوفر هواء الحيز العلوي خزاناً متجدداً من الأكسجين يتيح قياس مياه الصرف حتى 4,000 mg/L.',
        },
      ],
    },
    {
      id: 'bod_inductive_stirrer',
      nameEn: '6-Position Inductive Non-Heating Magnetic Stirrer Tray',
      nameAr: 'منصة التحريك المغناطيسي الحثي سداسية المواقع (خالية من الحرارة)',
      subtitleEn:
        'Synchronous 400 rpm wear-free stirring maintains continuous O₂ mass transfer across the air-water meniscus.',
      subtitleAr:
        'تحريك كهرومغناطيسي بارد بسرعة 400 rpm يضمن ذوبان الأكسجين ومنع ترسب الحمأة الحيوية.',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Solid-state electromagnetic coils generate synchronous rotation without mechanical motors or frictional heating that could warm bottles above 20.0 °C.',
      descriptionAr:
        'ملفات حث صلبة لا تحتوي على أجزاء دوارة ميكانيكية، تمنع تسرب أي حرارة حركية تحافظ على استقرار العينة عند 20.0 °C وتضمن انتقال الأكسجين باستمرار.',
      technicalSpecs: {
        stirSpeed: '400 rpm Synchronous Inductive (180–450 rpm)',
        powerDissipation: '< 5 W Ultra-Low Heat Emission (IP65 Washdown)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Mass-Transfer Limited vs. Biochemical Kinetics',
          titleAr: 'إلغاء مقاومة انتقال الأكسجين بالتحريك الحثي',
          contentEn:
            'Continuous vortex agitation keeps suspended activated sludge biomass dispersed and forces headspace O₂ across the gas-liquid interface faster than microbial respiration demand.',
          contentAr:
            'يحافظ التحريك المستمر على تشتت الكتلة الحيوية ومنع الظروف اللاهوائية الموضعية، مع تعزيز سرعة ذوبان الأكسجين في الطور السائل.',
        },
      ],
    },
    {
      id: 'bod_20c_incubator',
      nameEn: '20.0 °C Peltier/Compressor BOD Incubator & Telemetry Controller',
      nameAr: 'حاضنة التبريد المعيارية 20.0 °C ووحدة التحكم اللاسلكي',
      subtitleEn:
        'Holds 20.0 ± 0.5 °C darkness with internal power socket and IR/wireless curve plotting.',
      subtitleAr:
        'تحفظ الظلام ودرجة 20.0 ± 0.5 °C بدقة عالية مع قراءة لاسلكية لمنحنيات التحلل الخماسية.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Forced-air dual Peltier/compressor thermostatic cabinet featuring internal inductive tray power and real-time graphical display of Day 1–5 oxygen uptake kinetics and lag-phase diagnostics.',
      descriptionAr:
        'خزانة تبريد وتسخين دقيقة التهوية تحفظ العينات عند 20.0 ± 0.5 °C في الظلام الدامس، وتتيح متابعة منحنيات الاستهلاك البيولوجي يومياً وتصديرها للـ LIMS.',
      technicalSpecs: {
        incubationTemp: '20.0 °C ± 0.5 °C (Selectable 2.0 – 40.0 °C)',
        controlStandard: 'GGA Standard Check: 198 ± 30.5 mg/L @ Day 5',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Lag Phase & Toxicity Curve Diagnostics',
          titleAr: 'كشف سمّية المياه وتأخر النمو (Lag Phase)',
          contentEn:
            'Unlike single-endpoint Winkler titration, daily continuous BOD plotting immediately reveals bacteriostatic heavy-metal inhibition or unseeded lag delays during Day 1–2.',
          contentAr:
            'على عكس المعايرة الوحيدة في اليوم الخامس، يكشف التسجيل اليومي المستمر فوراً وجود مثبطات سامة أو نقص اللقاح البكتيري في أول يومين.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_bod1',
      x: 0.36,
      y: 0.28,
      componentId: 'bod_sensor_heads',
      labelEn: 'Digital Manometric Sensor Heads',
      labelAr: 'رؤوس القياس المانومترية الرقمية',
      roleType: 'core',
    },
    {
      id: 'hs_bod2',
      x: 0.36,
      y: 0.48,
      componentId: 'bod_amber_bottles_co2_trap',
      labelEn: '500 mL Amber Bottles & NaOH Quiver',
      labelAr: 'العبوات العنبرية ومصيدة CO₂',
      roleType: 'core',
    },
    {
      id: 'hs_bod3',
      x: 0.36,
      y: 0.68,
      componentId: 'bod_inductive_stirrer',
      labelEn: '6-Pos Inductive Magnetic Stirrer Tray',
      labelAr: 'صينية التحريك المغناطيسي الحثي',
      roleType: 'core',
    },
    {
      id: 'hs_bod4',
      x: 0.74,
      y: 0.48,
      componentId: 'bod_20c_incubator',
      labelEn: '20.0 °C BOD Incubator & Telemetry',
      labelAr: 'حاضنة 20.0 °C ووحدة العرض',
      roleType: 'core',
    },
  ],
};

export const GENERIC_JAR_TESTER_DATA: Instrument = {
  id: 'generic_jar_tester',
  nameEn: '6-Paddle Jar Test Coagulation & Flocculation Analyzer (ASTM D2035 / AWWA)',
  nameAr: 'جهاز اختبار الترويب والتخثير سداسي المجاذيف لمحطات المياه (Jar Tester ASTM D2035)',
  techniqueEn: 'Multi-Stage Coagulation, Flocculation & Settling Simulation (G-Gradient)',
  techniqueAr: 'محاكاة مراحل المزج السريع والتنديف البطيء والترسيب لمعالجة المياه',
  taglineEn:
    'Synchronized 6-beaker variable-speed flocculator optimizing alum, PACl, ferric chloride & polymer dosage',
  taglineAr:
    'ستة مجاذيف متزامنة ولوحة إضاءة سفلية خالية من الوهج لتحديد الجرعة المثلى للشبّة والكلوريد الحديدي والبوليمرات',
  descriptionEn:
    'A precision 6-position laboratory flocculator built to ASTM D2035 for drinking water treatment plants, industrial effluent DAF units, and desalination pre-treatment. Six height-adjustable 316 stainless steel paddles spin identically (10–300 rpm, programmable Rapid Mix -> Slow Flocculation -> Settling profiles) inside 1 L square Boro-floc jars seated over a cool, glare-free white LED illuminated diffuser deck for crisp pinpoint floc visualization.',
  descriptionAr:
    'منظومة معملية قياسية لتقييم الترويب والتخثير وفق ASTM D2035 في محطات تنقية مياه الشرب ومحطات الصرف الصناعي وتحلية المياه. يضم ستة مجاذيف من الفولاذ 316 قابلة لرفعها وإدخالها بسرعة دوران متطابقة تماماً (10–300 rpm) مع برمجة متعددة المراحل (خلط سريع، تخثير بطيء، وترسيب) فوق قاعدة إضاءة LED بيضاء مضيئة للأسفل تبرز نمو الندف (Flocs) وحجمها وسرعة ترسيبها بوضوح.',
  workflowStepsEn: [
    'Fill six 1,000 mL square/round borosilicate jars equally with raw water (adjust initial pH and measure baseline turbidity & UV₂₅₄ organics).',
    'Lower the six synchronized stainless paddles into the jars, select stepped coagulant doses (e.g., 5, 10, 20, 30, 40, 50 mg/L Alum or PACl), and inject simultaneously across all beakers.',
    'Run Stage 1 Rapid Flash Mix (e.g., 250 rpm / G ≈ 350 s⁻¹ for 60 s), auto-step to Stage 2 Slow Flocculation (e.g., 30 rpm / G ≈ 25 s⁻¹ for 20 min), and lift paddles cleanly for Stage 3 quiescent settling (30 min).',
    'Switch on the glare-free LED floc illuminator, score visual floc size & settling velocity, and draw clarified supernatant from 2 cm below surface for turbidity (< 1.0 NTU) and zeta-potential/color verification.',
  ],
  workflowStepsAr: [
    'تعبئة 6 أكواب قياسية سعة 1,000 mL بالمياه الخام المتجانسة وقياس العكارة الابتدائية ودرجة الـ pH واللون UV₂₅₄.',
    'إنزال المجاذيف الستة داخل الأكواب وتوزيع جرعات متدرجة من المروّب (مثل 5، 10، 20، 30، 40، 50 mg/L شبّة أو PACl) وحقنها في آن واحد.',
    'تشغيل البرنامج المتسلسل: خلط سريع فوري (250 rpm لمدة دقيقة واحدة) يتبعه تنديف بطيء (30 rpm لمدة 20 دقيقة) ثم إيقاف ورفع المجاذيف للترسيب الساكن (30 دقيقة).',
    'تفعيل الإضاءة السفلية لمراقبة حجم الندف وسرعة هبوطها، ثم سحب الماء الرائق من عمق 2 cm لقياس العكارة المتبقية (< 1.0 NTU) واعتماد الجرعة الاقتصادية المثلى.',
  ],
  components: [
    {
      id: 'jar_paddle_bridge',
      nameEn: 'Synchronous Belt-Driven 6-Paddle Overhead Bridge (316L SS)',
      nameAr: 'الجسر العلوي المتزامن وستة مجاذيف فولاذية قابلة للرفع (316L SS)',
      subtitleEn:
        'Flat 76 × 25 mm impellers locked via a zero-slip timing belt delivering identical G-values across all 6 jars.',
      subtitleAr:
        'دفاعات مسطحة قياسية مدفوعة بحزام توقيت يضمن تطابق تدرج السرعة G في جميع الأكواب الستة.',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'A DC brushless stepper drive turns all six precision-ground stainless steel shafts via a single toothed belt at 10–300 rpm (±1 rpm), with friction-clutch collars allowing instant individual paddle retraction at test end.',
      descriptionAr:
        'يدير محرك عديم الفحمات كافة الأعمدة الستة عبر حزام مسنن موحد بدقة ±1 rpm، مع قابض احتكاكي يتيح رفع كل مجذاف عمودياً دون تشويش الندف المتشكلة.',
      technicalSpecs: {
        speedRange: '10 – 300 rpm (±1 rpm) Digital Stepper',
        paddleGeometry: '6 × 316L SS Flat Blades (76 × 25 mm ASTM D2035)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Camp-Stein Velocity Gradient (G-Value) Control',
          titleAr: 'تدرج السرعة الهيدروليكي G وكفاءة التخثير',
          contentEn:
            'Rapid mix requires high G (300–600 s⁻¹) to disperse hydrolyzed metal coagulants before charge neutralization ends, whereas slow flocculation drops G (20–50 s⁻¹) so fragile micro-flocs aggregate without shear breakup.',
          contentAr:
            'يتطلب المزج السريع G عالياً لتشتيت المروّب قبل تمام التحلل المائي، بينما يخفض التنديف البطيء قيمة G لتنمو الندف بالاصطدام اللطيف دون تمزقها.',
        },
      ],
    },
    {
      id: 'jar_beakers_array',
      nameEn: '6× 1,000 mL Boro-Floc Beakers with Sampling Ports',
      nameAr: 'ستة أكواب ترسيب 1,000 mL من البوروسيليكات القياسي',
      subtitleEn:
        'Baffled square/cylindrical 1 L glass jars positioned cleanly on non-slip centering rings.',
      subtitleAr:
        'أكواب زجاجية سعة 1 لتر موضوعة في حلقات تثبيت مركزية تمنع الدوامة المفرطة.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'High-clarity 1 L borosilicate jars calibrated at 1,000 mL minimize vortexing and maintain identical hydraulic drag profiles matching full-scale plant flash-mix and flocculation basins.',
      descriptionAr:
        'أكواب زجاجية عالية الشفافية معايرة بدقة مع حوامل مانعة للانزلاق تضمن تماثل الظروف الهيدروليكية مع أحواض التنقية الفعلية.',
      technicalSpecs: {
        vesselCapacity: '6 × 1,000 mL High-Clarity Borosilicate Beakers',
        dosingRack: 'Simultaneous 6-Tube Tip-Rack Holder (Optional)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Scaling Coagulant Dosage to Plant Basins',
          titleAr: 'مقارنة الجرعات المتدرجة بالتوازي',
          contentEn:
            'Testing six coagulant or flocculant-aid polymer concentrations in parallel isolates the narrow sweep-floc / charge-neutralization window and prevents over-dosing chemical sludge.',
          contentAr:
            'يتيح فحص ست جرعات متوازية اصطياد النافذة الضيقة لمعادلة الشحنة وتجنب إهدار الشبّة وزيادة كميات الحمأة.',
        },
      ],
    },
    {
      id: 'jar_backlit_stage',
      nameEn: 'Glare-Free White LED Bottom Floc-Observation Stage',
      nameAr: 'منصة الإضاءة السفلية LED الخالية من الوهج لمراقبة الندف',
      subtitleEn:
        'Vertical upward diffused light against a matte-black rear baffle highlights sub-millimeter pin-flocs.',
      subtitleAr:
        'إضاءة سفلية منتشرة مع خلفية سوداء مطفية تكشف أصغر الندف الدقيقة وأول لحظات الترسيب.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Cold low-heat LED strip diffuser transmits uniform upward illumination through jar bases without warming water samples (preventing thermal convection currents during 30 min settling), contrasted against a matte black backdrop.',
      descriptionAr:
        'تبعث الإضاءة البيضاء الباردة ضوءاً من الأسفل دون تسخين العينة لمنع تيارات الحمل الحراري أثناء الترسيب، مقابل لوح خلفي أسود يبرز تكتل الجسيمات بوضوح.',
      technicalSpecs: {
        illumination: 'Zero-Heat Cool-White LED Diffuser + Black Contrast Panel',
        thermalDrift: '< 0.2 °C over 60 min (Zero Settling Convection)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Eliminating Thermal Settling Convection',
          titleAr: 'منع تيارات الحمل الحراري أثناء الترسيب',
          contentEn:
            'Legacy fluorescent tubes warmed the beaker floor and resuspended fine flocs; solid-state LED light keeps water quiescent for true Stokes settling velocity measurements.',
          contentAr:
            'تجنّب تقنية LED الباردة تسخين قاع الأكواب، مما يمنع تيارات الصعود التي كانت تعيد تعليق الندف الدقيقة وتشوه فحص الترسيب.',
        },
      ],
    },
    {
      id: 'jar_programmable_controller',
      nameEn: 'Multi-Step Digital Speed, Timer & Profile Programmer',
      nameAr: 'وحدة البرمجة الرقمية متعددة المراحل (RPM & Time)',
      subtitleEn:
        'Stores 10 multi-phase coagulation programs (Flash Mix -> Tapered Flocculation -> Settle).',
      subtitleAr:
        'تخزن 10 برامج متكاملة للتسلسل من المزج الفائق إلى التنديف المتدرج فالترسيب.',
      roleType: 'core',
      visualKey: 'data_system',
      descriptionEn:
        'Microprocessor controller with dual OLED/7-segment readouts for real-time RPM, remaining stage timer, and automatic buzzer alert at settling completion.',
      descriptionAr:
        'معالج رقمي بشاشات عرض واضحة للسرعة والزمن المتبقي مع انتقال تلقائي ناعم بين سرعات المراحل وتنبيه صوتي عند انتهاء الترسيب.',
      technicalSpecs: {
        programs: '10 User Methods (Up to 5 Steps Each: 1 s – 99 h)',
        powerCompliance: 'ASTM D2035 / AWWA B200 / ISO 9001',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Tapered Flocculation G-Stepping',
          titleAr: 'التنديف المتناقص متعدد المراحل',
          contentEn:
            'Programmable stepping (e.g., 250 rpm -> 60 rpm -> 35 rpm -> 20 rpm) mimics baffled hydraulic flocculation chambers, yielding denser, faster-settling flocs.',
          contentAr:
            'تحاكي البرمجة التنازلية (250 -> 60 -> 35 -> 20 rpm) أحواض التنديف المتدرجة الحقيقية لإنتاج ندف أثقل وأسرع ترسيباً.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_jar1',
      x: 0.48,
      y: 0.25,
      componentId: 'jar_paddle_bridge',
      labelEn: '6-Paddle 316L Synchronized Bridge',
      labelAr: 'جسر المجاذيف الستة المتزامن 316L',
      roleType: 'core',
    },
    {
      id: 'hs_jar2',
      x: 0.48,
      y: 0.50,
      componentId: 'jar_beakers_array',
      labelEn: '6 × 1 L Borosilicate Floc Jars',
      labelAr: 'ستة أكواب ترسيب 1 لتر',
      roleType: 'core',
    },
    {
      id: 'hs_jar3',
      x: 0.50,
      y: 0.72,
      componentId: 'jar_backlit_stage',
      labelEn: 'Cool-LED Floc Illuminator Deck',
      labelAr: 'منصة الإضاءة السفلية للندف',
      roleType: 'core',
    },
    {
      id: 'hs_jar4',
      x: 0.14,
      y: 0.42,
      componentId: 'jar_programmable_controller',
      labelEn: 'Programmable Multi-Step Controller',
      labelAr: 'وحدة البرمجة متعددة المراحل',
      roleType: 'core',
    },
  ],
};

export const GENERIC_LC_MS_MS_DATA: Instrument = {
  id: 'generic_lc_ms_ms',
  nameEn: 'LC-MS/MS Triple Quadrupole Mass Spectrometer (PFAS, Pesticides & Ultra-Trace)',
  nameAr: 'كروماتوغرافيا السائل المقترنة بمطياف الكتلة الترادفي (LC-MS/MS Triple Quadrupole)',
  techniqueEn: 'UHPLC + Heated Electrospray Ionization (H-ESI) + Triple Quadrupole MRM',
  techniqueAr: 'الـ UHPLC المقترن بالتأيين الإلكتروسبراي (ESI) والمحلل ثلاثي الرباعي MRM (EPA 533/537.1)',
  taglineEn:
    'Sub-ppt MRM quantitation for EPA 533/537.1 PFAS forever chemicals, multi-residue pesticides & pharma nitrosamines',
  taglineAr:
    'تحليل فائق الحساسية (ppt / fg) لملوثات PFAS الأبدية، متبقيات المبيدات والهرمونات في المياه والأغذية والنيتروزامينات الدوائية',
  descriptionEn:
    'An integrated ultra-high performance liquid chromatograph coupled to a Triple Quadrupole Tandem Mass Spectrometer (UHPLC-QQQ). Aqueous/polar analytes separate on a PFAS-free delay-column UHPLC stack, nebulize inside a heated ESI/APCI source at atmospheric pressure, isolate precursor ions in Q1, fragment inside a pressurized argon/nitrogen collision cell (q2), and monitor hyper-selective quantifier/qualifier transitions in Q3 at up to 500 MRM transitions/sec down to part-per-trillion (ng/L) limits.',
  descriptionAr:
    'أعلى منظومة تحليلية للحساسية والانتقائية في تحليل الملوثات الأثرية غير المتطايرة والقطبية: تضم مكدس UHPLC خالي من التفلون (PFAS-Free) مع مصدر تأيين رذاذي كهربائي مسخّن H-ESI يغذي مطياف كتلة ثلاثي رباعي الأقطاب (Q1 -> خلية التصادم q2 -> Q3). تلتقط تقنية الرصد التفاعلي المتعدد MRM أيون السلف وأيونات الشظايا المميزة بدقة أجزاء من التريليون (ng/L) وفق طرق EPA 533 و EPA 537.1 و EU DWD.',
  workflowStepsEn: [
    'Pre-concentrate water sample via Weak-Anion-Exchange SPE (or dilute/filter 0.2 µm) with mass-labeled ¹³C internal standards; verify UHPLC solvent lines use PEEK/stainless PFAS-delay hardware.',
    'Inject 10 µL onto a C18 reversed-phase column running water/ammonium acetate + methanol UHPLC gradient into the 350 °C Heated-ESI source (negative/positive polarity switching < 15 ms).',
    'Tune compound-specific Q1 precursor m/z, Collision Energy (eV), and Q3 Quantifier/Qualifier product ions; confirm ion ratio tolerance (±30%) and signal-to-noise > 10:1 at 1–2 ng/L.',
    'Integrate isotopic dilution calibration curves (r² ≥ 0.995) and verify blank contamination < 1/3 MRL before issuing EPA 533 / EU Drinking Water Directive compliance reports.',
  ],
  workflowStepsAr: [
    'تركيز عينة المياه على أعمدة SPE (أو الترشيح المباشر) مع إضافة المعايير الداخلية الموسومة بنظائر الكربون ¹³C، والتأكد من استخدام خطوط خالية من PTFE عند فحص PFAS.',
    'حقن 10 µL في عمود C18 بتدرج ماء/أسيتات الأمونيوم وميثانول نحو مصدر التأيين الرذاذي المسخّن H-ESI (تبديل القطبية +/- خلال 15 ms).',
    'ضبط تحولات الـ MRM (أيون السلف Q1 -> طاقة التصادم q2 -> الأيون الكمي والنوعي Q3) والتحقق من ثبات نسبة الأيونين (±30%) وحساسية الإشارة عند 1–2 ng/L.',
    'حساب التركيزات بالتخفيف النظائري ومراجعة خلو الفحص المرجعي الفارغ قبل اعتماد تقارير EPA 533 / 537.1 والمبيدات الأوروبية.',
  ],
  components: [
    {
      id: 'lcms_uhplc_frontend',
      nameEn: 'PFAS-Free Binary UHPLC Stack & Autosampler (1,300 bar)',
      nameAr: 'مكدس UHPLC الثنائي الخالي من PTFE والحاقن الآلي المبرد',
      subtitleEn:
        'PEEK/stainless delay column + 4 °C thermostatted vial sampler isolating instrument background.',
      subtitleAr:
        'أنابيب PEEK وعمود تأخير خلفية مع حاقن مبرد عند 4 °C لمنع تلوث PFAS الخلفي.',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Replaces standard PTFE solvent tubing with low-fluoropolymer PEEK and steel lines plus an isolator delay column between mixer and injector so mobile-phase PFAS traces elute later than native sample peaks.',
      descriptionAr:
        'يستبدل أنابيب التفلون التقليدية بخطوط PEEK/فولاذ ويضم عمود تأخير بين المضخة والحاقن لفصل أي أثر خلفي للـ PFAS عن قمة العينة الحقيقية.',
      technicalSpecs: {
        pressureLimit: 'Up to 1,300 bar (UHPLC Gradient Precision)',
        pfasKit: 'PFAS-Free Plumbing + Delay Isolator Column',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'PFAS Delay Column Chromatography',
          titleAr: 'آلية عمود التأخير لفصل خلفية المذيبات',
          contentEn:
            'Trace PFOA/PFOS leaching from pump seals gets trapped on the upstream C18 isolator column and elutes ~1.5 min after the injected sample peak, preventing false positives at 2 ng/L.',
          contentAr:
            'تُحتجز آثار الـ PFAS القادمة من المذيبات والمضخة مؤقتاً في عمود التأخير لتخرج بعد قمة العينة الحقيقية بـ 1.5 دقيقة مما يمنع الإيجابية الكاذبة عند 2 ng/L.',
        },
      ],
    },
    {
      id: 'lcms_hesi_source',
      nameEn: 'Heated Electrospray Ionization (H-ESI) & Sweeping Curtain Gas Interface',
      nameAr: 'مصدر التأيين الرذاذي الكهربائي المسخّن (H-ESI) وحاجز الغاز الحامي',
      subtitleEn:
        'Orthogonal desolvation nozzle + heated N₂ drying gas resisting dirty wastewater matrix fouling.',
      subtitleAr:
        'فوهة تأيين متعامدة مع نيتروجين تجفيف ساخن يقاوم تلوث مخلفات الصرف والأملاح.',
      roleType: 'core',
      visualKey: 'injector',
      descriptionEn:
        'High-voltage electrospray needle (2–5 kV) inside a 450 °C auxiliary nitrogen sheath transforms UHPLC effluent droplets into gas-phase molecular ions ([M+H]⁺ or [M−H]⁻), while orthogonal geometry shields the vacuum cone from matrix salts.',
      descriptionAr:
        'تحوّل الإبرة المشحونة (2–5 kV) مع تيار النيتروجين الساخن القطيرات السائلة إلى أيونات غازية، بينما يمنع المسار المتعامد دخول الأملاح والرواسب نحو مدخل التفريغ.',
      technicalSpecs: {
        polaritySwitch: '< 15 ms Positive/Negative Fast Switching',
        sourceTemp: 'Ambient to 550 °C Heated Auxiliary Gas',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Soft ESI Ionization vs. Matrix Suppression',
          titleAr: 'التأيين الناعم وتقليل قمع المصفوفة',
          contentEn:
            'Soft atmospheric electrospray preserves intact molecular [M−H]⁻ ions of thermolabile PFAS and pesticides, while high-flow countercurrent curtain gas sweeps neutral matrix co-extracts away.',
          contentAr:
            'يحفظ التأيين الكهربائي الجزيئات الحساسة للحرارة دون تفتيت مبكر، ويطرد تيار غاز الستارة المعاكس الملوثات المتعادلة بعيداً عن عدسات الكتلة.',
        },
      ],
    },
    {
      id: 'lcms_triple_quad',
      nameEn: 'Hyperbolic Triple Quadrupole (Q1 – q2 Collision Cell – Q3)',
      nameAr: 'محلل الكتلة ثلاثي الرباعي (Q1 وخلية التصادم q2 و Q3)',
      subtitleEn:
        'High-speed curved collision cell executes 500 MRM transitions/sec with zero cross-talk.',
      subtitleAr:
        'خلية تصادم منحنية مزودة بغاز الأرغون/النيتروجين تنفذ 500 تحول MRM/ثانية دون تداخل.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Q1 isolates the exact precursor m/z; pressurized q2 fragments it via Collision-Induced Dissociation (CID) using Ar/N₂ gas; Q3 filters unique product fragment ions (Quantifier + Qualifier) into an off-axis electron multiplier.',
      descriptionAr:
        'يعزل Q1 الأيون السلف المحدد، ثم يفتته q2 بالتصادم مع غاز الأرغون/النيتروجين المبرمج، وينتقي Q3 أيونات الشظايا الفريدة نحو مضاعف الإلكترون فائق الديناميكية.',
      technicalSpecs: {
        mrmSpeed: 'Up to 500 MRM Transitions/sec (0.5 ms Dwell Time)',
        massRange: 'm/z 5 – 2,000 amu (Triple-Stage Turbo Vacuum)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Two-Stage Mass Filtration Eliminating Chemical Noise',
          titleAr: 'ضاعف الانتقائية بالترشيح الكتلي الثنائي (MS/MS)',
          contentEn:
            'Requiring both exact precursor m/z AND unique fragment m/z strips away virtually 99.9% of co-eluting river/effluent chemical noise, lowering LOD by 100–1,000× vs. single MS.',
          contentAr:
            'اشتراط تطابق كتلة الأيون الأصلي والشظية الناتجة معاً يزيل ضجيج الخلفية العضوية للمياه السطحية، مما يخفض حد الكشف إلى مستويات التريليون (ppt).',
        },
      ],
    },
    {
      id: 'lcms_turbo_cds',
      nameEn: 'Dual-Turbo Vacuum Housing, Roughing Pump & 21 CFR Part 11 Data System',
      nameAr: 'منظومة التفريغ التوربيني المزدوج وبرمجية MRM الكمي',
      subtitleEn:
        'Differential vacuum (< 10⁻⁶ Torr) with automated Scheduled-MRM retention windowing.',
      subtitleAr:
        'تفريغ تفاضلي حتى 10⁻⁶ Torr مع جدولة زمنية ذكية لتحولات MRM وحساب النظائر.',
      roleType: 'core',
      visualKey: 'data_system',
      descriptionEn:
        'Split-flow turbomolecular pump backed by dual oil-free scroll/rotary forepumps sustains high analyzer vacuum, while Scheduled-MRM software triggers transitions only around expected retention windows to screen 300+ pesticides in one 12-minute injection.',
      descriptionAr:
        'مضخة توربينية مقسومة التدفق مدعومة بمضخات أمامية تحفظ فراغ المطياف، وتجدول البرمجية تحولات MRM حول أزمنة الاحتباس لقياس أكثر من 300 مبيد في حقنة واحدة.',
      technicalSpecs: {
        sensitivity: '1 pg Reserpine S/N > 500,000:1 (ESI+)',
        compliance: 'EPA 533 / EPA 537.1 / EU 2020/2184 / USP <1058>',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Scheduled MRM & Isotopic Internal Standard Ratio',
          titleAr: 'الجدولة الزمنية MRM وحساب التخفيف النظائري',
          contentEn:
            'Time-windowed MRM keeps 15+ data points across ultra-narrow 3-second UHPLC peaks while paired ¹³C isotopologues dynamically correct river-water ion suppression.',
          contentAr:
            'تضمن الجدولة الزمنية أخذ 15 نقطة على الأقل عبر القمم الضيقة، وتصحح المعايير النظيرية ¹³C قمع التأين الناتج عن أملاح المياه.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_lcms1',
      x: 0.20,
      y: 0.50,
      componentId: 'lcms_uhplc_frontend',
      labelEn: 'PFAS-Free Binary UHPLC Stack',
      labelAr: 'مكدس UHPLC الخالي من PTFE',
      roleType: 'core',
    },
    {
      id: 'hs_lcms2',
      x: 0.44,
      y: 0.46,
      componentId: 'lcms_hesi_source',
      labelEn: 'Heated-ESI Ionization Interface',
      labelAr: 'مصدر التأيين H-ESI المتعامد',
      roleType: 'core',
    },
    {
      id: 'hs_lcms3',
      x: 0.68,
      y: 0.46,
      componentId: 'lcms_triple_quad',
      labelEn: 'Q1 – q2 – Q3 Triple Quadrupole',
      labelAr: 'محلل الكتلة ثلاثي الرباعي QQQ',
      roleType: 'core',
    },
    {
      id: 'hs_lcms4',
      x: 0.78,
      y: 0.74,
      componentId: 'lcms_turbo_cds',
      labelEn: 'Differential Turbo Vacuum & MRM Engine',
      labelAr: 'التفريغ التوربيني ونظام MRM',
      roleType: 'core',
    },
  ],
};

export const GENERIC_MERCURY_ANALYZER_DATA: Instrument = {
  id: 'generic_mercury_analyzer',
  nameEn: 'Cold-Vapor Atomic Fluorescence Mercury Analyzer (CVAFS / EPA 245.7 & 1631)',
  nameAr: 'محلل الزئبق الأثري بالبخار البارد والفلورة الذرية (CVAFS Mercury — EPA 245.7 / 1631)',
  techniqueEn: 'SnCl₂ Cold-Vapor Reduction + Gold Amalgamation + 253.7 nm CVAFS',
  techniqueAr: 'الاختزال البارد بـ SnCl₂ والمملغمة الذهبية والفلورة الذرية عند 253.7 nm',
  taglineEn:
    'Sub-part-per-trillion (0.05 ng/L) ultra-trace total & methyl-mercury detection in water, fish & crude oil',
  taglineAr:
    'كشف فائق الحساسية للزئبق حتى 0.05 ng/L في مياه الشرب والبحار والأسماك والنفط الخام وفق EPA 1631 / 245.7',
  descriptionEn:
    'A dedicated ultra-trace Cold-Vapor Atomic Fluorescence & Absorption Mercury Analyzer complying with EPA Method 1631E, EPA 245.7, and ISO 17852. Sample Hg²⁺ (after BrCl digestion) is chemically reduced to volatile elemental Hg⁰ using Stannous Chloride (SnCl₂) inside a gas-liquid separator, stripped with ultra-pure Argon, pre-concentrated onto dual Gold-Sand Amalgamation traps, thermally desorbed at 500 °C, and excited by a 253.7 nm low-pressure Hg lamp for zero-background atomic fluorescence down to 0.05 ng/L (ppq).',
  descriptionAr:
    'محلل متخصص للزئبق الأثري يجمع بين الاختزال الكيميائي البارد بكلوريد القصديريك SnCl₂ والمملغمة الحرارية المزدوجة على الذهب والفلورة الذرية (CVAFS) عند الطول الموجي 253.7 nm وفق EPA 1631 و EPA 245.7 و ISO 17852. تتحول أيونات الزئبق المؤكسدة بالـ BrCl إلى بخار زئبق عنصري Hg⁰ يجمعه فاصل الغاز-السائل مع الأرغون النقي ليُركّز على مصيدة الذهب عند 500 °C مما يحقق حد كشف 0.05 ng/L (أجزاء من الكوادرليون).',
  workflowStepsEn: [
    'Digest preserved water samples with Bromine Monochloride (BrCl) overnight to convert organomercury/methyl-Hg completely into inorganic Hg²⁺; neutralize excess halogen with Hydroxylamine Hydrochloride (NH₂OH·HCl).',
    'Prime the peristaltic pump with 2% SnCl₂ in HCl reductant and 99.999% Argon carrier gas (pass through activated gold-coated scrubbers to ensure < 0.02 ng/L baseline).',
    'Inject/pump sample into the continuous-flow Gas-Liquid Separator (GLS), sweeping reduced Hg⁰ vapor through a Nafion moisture dryer onto the analytical Gold Trap (single or dual-amalgamation for EPA 1631).',
    'Flash-heat the gold trap to 500 °C to release a sharp atomic Hg⁰ plug into the 253.7 nm fluorescence optical cell; evaluate Beer-Lambert / fluorescence peak area against 0.5–100 ng/L standards.',
  ],
  workflowStepsAr: [
    'هضم عينات المياه المحفوظة بمحلول أحادي كلوريد البروم (BrCl) لأكسدة كافة مركبات الزئبق العضوية إلى Hg²⁺، ثم معادلة الفائض بهيدروكسيلامين هيدروكلوريد.',
    'تحضير المضخة التمعجية بمحلول الاختزال 2% SnCl₂ وضبط تيار الأرغون عالي النقاوة المار عبر مصيدة كربون/ذهب لتصفير الخلفية.',
    'ضخ العينة إلى فاصل الغاز-السائل GLS حيث يختزل SnCl₂ الأيونات إلى بخار Hg⁰ ينسحب عبر مجفف Nafion نحو مصيدة الرمل الذهبي (مملغمة فردية أو مزدوجة).',
    'تسخين مصيدة الذهب لحظياً إلى 500 °C لتحرير نبضة بخار زئبق مركّزة داخل خلية الفلورة الذرية عند 253.7 nm وحساب التركيز بالـ ng/L.',
  ],
  components: [
    {
      id: 'hg_gls_reductant',
      nameEn: 'Peristaltic SnCl₂ Reduction Pump, GLS & Nafion Dryer',
      nameAr: 'المضخة التمعجية وفاصل الغاز-السائل GLS ومجفف الرطوبة Nafion',
      subtitleEn:
        'Automated SnCl₂ chemical reduction + borosilicate vortex gas-liquid separator strips elemental Hg⁰.',
      subtitleAr:
        'يختزل أيونات Hg²⁺ فوراً بـ SnCl₂ ويفصل بخار Hg⁰ بتيار الأرغون مع نزع بخار الماء بغشاء Nafion.',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'A multi-channel peristaltic pump mixes acidified sample with SnCl₂ inside a PTFE mixing coil before entering a baffled gas-liquid separator where zero-moisture Nafion membrane tubing strips water vapor that would otherwise quench fluorescence.',
      descriptionAr:
        'تمزج المضخة العينة مع عامل الاختزال SnCl₂ في ملف PTFE، ويفصل الزئبق المتطاير في الفاصل الزجاجي ثم يمر عبر غشاء Nafion لتجفيفه ومنع إخماد إشارة الفلورة.',
      technicalSpecs: {
        reductant: '2% w/v SnCl₂ in 10% HCl + 0.02–0.2% BrCl Oxidant',
        dryingMembrane: 'Nafion Counter-Current Zero-Moisture Permeation Dryer',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Cold-Vapor Advantage over Flame/Plasma AAS',
          titleAr: 'لماذا يتفوق البخار البارد على ICP و AAS للزئبق؟',
          contentEn:
            'Mercury uniquely possesses significant vapor pressure at room temperature; transferring 100% of reduced Hg⁰ vapor rather than 2% nebulized aerosol boosts detection sensitivity 50–1,000× over conventional flame AAS/ICP.',
          contentAr:
            'الزئبق عنصر فريد بتطايره عند حرارة الغرفة؛ لذا يوجّه الاختزال البارد 100% من الزئبق إلى الخلية الضوئية بدلاً من 2% فقط في الرذاذ التقليدي مما يرفع الحساسية مئات الأضعاف.',
        },
      ],
    },
    {
      id: 'hg_gold_amalgam_trap',
      nameEn: 'Dual Gold-Sand Amalgamation Pre-Concentrator Trap (500 °C)',
      nameAr: 'مصيدة المملغمة الذهبية المزدوجة للتسخين الوميضي (500 °C)',
      subtitleEn:
        'Selectively binds elemental Hg⁰ vapor at ambient temperature and desorbs a crisp pulse at 500 °C.',
      subtitleAr:
        'تقتنص بخار الزئبق وتطرد الشوائب والغازات الخاملة، ثم تحرره بنبضة مركزة عند 500 °C.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Quartz columns packed with gold-coated silica sand selectively form a reversible Au–Hg amalgam while sweeping out interfering organics/halogens, before nichrome coil heating flashes to 500 °C for peak sharpness.',
      descriptionAr:
        'أنبوب كوارتز محشو برمل السيليكا المطلي بالذهب يشكّل ملغماً عكوساً مع بخار Hg⁰ ويطرد الأبخرة العضوية والهالوجينات، ثم ينبض سخان النيكروم إلى 500 °C لقمة حادة.',
      technicalSpecs: {
        trapCycle: 'Collect 25 °C -> Purge Argon -> Flash Desorb 500 °C',
        methodScope: 'Single-Trap (EPA 245.7) & Dual-Trap (EPA 1631E ppt)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Dual-Amalgamation Matrix Interference Rejection',
          titleAr: 'المملغمة المزدوجة لعزل تداخلات المصفوفة المعقدة',
          contentEn:
            'Under EPA 1631, transferring desorbed Hg⁰ onto a second analytical gold trap leaves residual BrCl, acid mist, and volatile organics behind so baseline fluorescence reaches sub-ng/L perfection.',
          contentAr:
            'في طريقة EPA 1631 ينتقل البخار من مصيدة أولى إلى مصيدة تحليلية ثانية للتخلص التام من أي أبخرة هالوجينية أو أحماض، مما يحفظ قمة نقية حتى 0.05 ng/L.',
        },
      ],
    },
    {
      id: 'hg_cvafs_optics',
      nameEn: '253.7 nm Atomic Fluorescence Optical Cell & Solar-Blind PMT',
      nameAr: 'خلية الفلورة الذرية (253.7 nm) ومضاعف الفوتونات الضوئي PMT',
      subtitleEn:
        '90° right-angle excitation rejects lamp scatter; detects 0.05 ng/L to 10 µg/L linearly.',
      subtitleAr:
        'إثارة متعامدة بزاوية 90° تعزل إضاءة المصباح وتحقق مدى خطي 5 رتب عشرية.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A low-pressure Hg discharge lamp excites Hg⁰ resonance at 253.7 nm inside a collimated argon-sheathed quartz cuvette; isotropic fluorescence emitted at 90° passes through a 254 nm interference filter into a solar-blind photomultiplier tube.',
      descriptionAr:
        'يثير مصباح الزئبق منخفض الضغط ذرات Hg⁰ عند 253.7 nm في كوفيت كوارتز محمي بتيار أرغون، ويلتقط PMT المحجوب بالزاوية 90° إشعاع الفلورة النقي الخالي من الخلفية.',
      technicalSpecs: {
        detectionLimit: '0.05 ng/L (ppq, EPA 1631) | 0.2 ng/L (EPA 245.7)',
        dynamicRange: '0.05 ng/L – 250 µg/L (Linear > 4 Decades)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Why Fluorescence (CVAFS) Beats Absorption (CVAAS) at ppt',
          titleAr: 'تفوق الفلورة CVAFS على الامتصاص CVAAS في التراكيز النزرة',
          contentEn:
            'Absorption measures a tiny dip on top of a bright lamp beam (noisy near zero); 90° fluorescence measures dark-background emitted photons whose intensity grows directly proportional to mercury mass.',
          contentAr:
            'الامتصاص يقيس نقصاً طفيفاً من شعاع قوي مما يزيد الضجيج قرب الصفر، أما الفلورة فتقيس فوتونات صافية تنبعث على خلفية مظلمة لتضاعف النسبة للإشارة/الضجيج.',
        },
      ],
    },
    {
      id: 'hg_autosampler_scrubber',
      nameEn: 'Random-Access Cleanroom Autosampler & Gold-Carbon Exhaust Trap',
      nameAr: 'الحاقن الآلي النظيف ومصيدة الكربون المذهب للعادم',
      subtitleEn:
        'Corrosive-proof 120-vial polypropylene sampler + OSHA mercury vapor exhaust scrubber.',
      subtitleAr:
        'حاقن مقاوم للأحماض سعة 120 أنبوباً مع فلتر كربون مذهب لالتقاط بخار الزئبق بالعادم.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Fully enclosed HEPA-filtered autosampler prevents atmospheric Hg lab contamination while chemically inert PEEK probes sip BrCl-preserved tubes; an inline sulfur/gold carbon scrubber traps 100% of exhaust Hg⁰ before venting.',
      descriptionAr:
        'غلاف مغلق بالـ HEPA يمنع تلوث العينات بزئبق الجو المخبري بينما تسحب إبرة PEEK العينات المؤكسدة؛ ويمتص فلتر الكربون الكبريتي 100% من بخار الزئبق بالعادم لحماية المختبر.',
      technicalSpecs: {
        samplerCapacity: '120–180 Acid-Clean Borosilicate/FEP Tubes',
        exhaustTrap: 'Iodized / Sulfur-Impregnated Carbon + HEPA Enclosure',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Clean-Hands / Dirty-Hands Contamination Control',
          titleAr: 'الوقاية من التلوث الخلفي بالزئبق عند مستوى التريليون',
          contentEn:
            'At EPA 1631 ppt levels, dust or unpurged reagent water can triple sample blanks; HEPA hooding plus fluorinated FEP/glass plumbing keeps Method Blanks consistently < 0.2 ng/L.',
          contentAr:
            'عند مستوى ng/L يرفع الغبار أو الماء غير النقي قراءة الـ Blank؛ لذا تضمن أنابيب FEP والغطاء الفلتر بقاء الخلفية أقل من 0.2 ng/L.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_hg1',
      x: 0.22,
      y: 0.56,
      componentId: 'hg_gls_reductant',
      labelEn: 'SnCl₂ Pump, GLS & Nafion Dryer',
      labelAr: 'مضخة SnCl₂ وفاصل GLS ومجفف Nafion',
      roleType: 'core',
    },
    {
      id: 'hs_hg2',
      x: 0.45,
      y: 0.44,
      componentId: 'hg_gold_amalgam_trap',
      labelEn: '500 °C Gold Amalgamation Trap',
      labelAr: 'مصيدة المملغمة الذهبية 500°C',
      roleType: 'core',
    },
    {
      id: 'hs_hg3',
      x: 0.68,
      y: 0.42,
      componentId: 'hg_cvafs_optics',
      labelEn: '253.7 nm CVAFS Cell & PMT',
      labelAr: 'خلية الفلورة 253.7nm والمضاعف PMT',
      roleType: 'core',
    },
    {
      id: 'hs_hg4',
      x: 0.80,
      y: 0.68,
      componentId: 'hg_autosampler_scrubber',
      labelEn: 'Cleanroom Autosampler & Exhaust Trap',
      labelAr: 'الحاقن النظيف ومصيدة العادم',
      roleType: 'core',
    },
  ],
};

export const ENVIRONMENTAL_EXTRA_INSTRUMENTS: Instrument[] = [
  GENERIC_COD_REACTOR_PHOTOMETER_DATA,
  GENERIC_BOD_RESPIROMETER_DATA,
  GENERIC_JAR_TESTER_DATA,
  GENERIC_LC_MS_MS_DATA,
  GENERIC_MERCURY_ANALYZER_DATA,
];
