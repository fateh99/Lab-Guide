import { Instrument } from '../types/models';

/**
 * ============================================================================
 * PHYSICAL & GALENIC QC AUXILIARY & COMPENDIAL INSTRUMENTS (PH-ROOM-02 .. PH-ROOM-06)
 * 1. Weight Variation & Analytical IPC Balance (generic_weight_variation_balance)
 * 2. Dissolution Media Degasser & Heated Dispenser (generic_media_degasser)
 * 3. Automatic Digital Optical Polarimeter (generic_polarimeter)
 * 4. Tapped Density Tester & Analytical Sieve Shaker (generic_tapped_density_sieve)
 * 5. Vacuum & Methylene Blue Blister/Vial Leak Tester (generic_vacuum_leak_tester)
 * ============================================================================
 */

export const GENERIC_WEIGHT_VARIATION_BALANCE_DATA: Instrument = {
  id: 'generic_weight_variation_balance',
  nameEn: 'Tablet Weight Variation & Analytical IPC Balance (USP <905>)',
  nameAr: 'ميزان تجانس الوزن والفحص المرحلي للأقراص والكبسولات (Weight Variation IPC Balance)',
  techniqueEn: 'Electromagnetic Force Restoration (EMFR) Gravimetry & Statistical Uniformity Control',
  techniqueAr: 'الوزن الكهرومغناطيسي عالي الاستجابة (EMFR) والتحكم الإحصائي بتجانس الجرعات',
  taglineEn: '0.1 mg Automated 20-Unit Tablet/Capsule Weight Uniformity, AV & SPC Statistical Engine per USP <905> & EP 2.9.5',
  taglineAr: 'تعيين تجانس أوزان 20 مضغوطة أو كبسولة بدقة 0.1 ملغ مع حساب الانحراف المعياري وقيمة القبول (AV) وفق USP <905> و EP 2.9.5',
  descriptionEn:
    'Dedicated In-Process Control (IPC) and compendial Uniformity of Dosage Units analytical weighing station engineered for solid dosage testing (tablets, coated cores, hard/soft gelatin capsules). Built around an Electromagnetic Force Restoration (EMFR) weighing cell isolated on an anti-vibration marble table with motorized draft shields, static-eliminator ionizing grid, and automated 20-unit feeder chute. The firmware calculates mean mass, relative standard deviation (%RSD), individual ±5%/±7.5%/±10% compendial mass tolerances per Ph. Eur. 2.9.5, and USP <905> Acceptance Value (AV ≤ 15.0) with automatic 21 CFR Part 11 audit-trail printing.',
  descriptionAr:
    'محطة وزن تحليلية متخصصة في الفحص الفيزيائي للمضغوطات والكبسولات (In-Process Control & Compendial Uniformity of Mass) وفق الفصل الدستوري USP <905> والدستور الأوروبي EP 2.9.5. يعتمد الجهاز على خلية استعادة القوة الكهرومغناطيسية (EMFR) المعزولة فوق طاولة رخامية مضادة للاهتزازات مع أبواب زجاجية واقية من تيارات الهواء ومزيل شحنات استاتيكية (Static Eliminator) ومجرى تغذية آلي لـ 20 وحدة متتالية، حيث يحسب تلقائياً متوسط الوزن والانحراف النسبي %RSD وحدود التسامح الدستورية (±5% أو ±7.5% أو ±10%) وقيمة القبول (AV ≤ 15.0) مع توثيق إلكتروني معتمد.',
  workflowStepsEn: [
    'Anti-Vibration & Level Verification: Confirm spirit bubble centering on the 350 kg granite/marble isolation slab and verify daily calibration weight check (E2/F1 class)',
    'De-Dusting & Static Neutralization: Brush 20 intact tablets or weigh/empty 20 hard capsules; pass dosage units through built-in bipolar ionizer to discharge static drift',
    'Sequential 20-Unit Weighing: Drop each unit individually onto the perforated stainless weighing pan; EMFR cell locks reading stability within 1.5 seconds',
    'Compendial Tier Classification (EP 2.9.5): Software automatically applies ±10% (≤80 mg), ±7.5% (80–250 mg), or ±5% (≥250 mg) tolerance brackets to all 20 tablets',
    'USP <905> Acceptance Value & Batch Release: Computes Weight Variation AV = |M − X̄| + k·s; verify AV ≤ L1 (15.0) and export signed audit report to LIMS',
  ],
  workflowStepsAr: [
    'التحقق من العزل والاستواء: التأكد من تمركز فقاعة التوازن فوق الطاولة الرخامية المعزولة وإجراء اختبار الحساسية اليومي بأوزان معايرة F1/E2',
    'تنظيف الغبار وتحييد الشحنات: إزالة المسحوق السطحي لـ 20 مضغوطة (أو وزن الكبسولات مملوءة وفارغة) وتمريرها عبر مزيل الشحنات الأيوني لمنع انجراف القراءة',
    'الوزن المتسلسل لـ 20 وحدة: وضع كل مضغوطة في كفة الوزن المثقبة المصنوعة من الفولاذ 316L حيث تستقر خلية EMFR خلال 1.5 ثانية تلقائياً',
    'التصنيف الدستوري الأوروبي (EP 2.9.5): يطبق البرنامج تلقائياً حدود التسامح (±10% دون 80 ملغ، ±7.5% بين 80–250 ملغ، ±5% فوق 250 ملغ)',
    'حساب قيمة القبول USP <905> والاعتماد: حساب قيمة القبول AV والتأكد من عدم وجود أكثر من وحدتين خارج الحد المسموح وإصدار تقرير 21 CFR Part 11',
  ],
  components: [
    {
      id: 'wv_emfr_weighing_cell',
      nameEn: 'Monoblock Electromagnetic Force Restoration (EMFR) Cell',
      nameAr: 'خلية الوزن الكهرومغناطيسية أحادية الكتلة (EMFR Monoblock Cell)',
      subtitleEn: '0.1 mg analytical resolution with internal motorized calibration weights',
      subtitleAr: 'خلية وزن مغناطيسية بدقة 0.1 ملغ مزودة بأوزان معايرة داخلية آلية',
      roleType: 'core',
      visualKey: 'sensor',
      descriptionEn:
        'Machined from a single aerospace-grade aluminum-alloy block, the EMFR lever-coil transducer balances downward tablet weight against a precisely controlled electromagnetic current, achieving 0.1 mg readability with rapid 1.5 s settling and automatic internal FACT temperature-drift adjustment.',
      descriptionAr:
        'خلية وزن متطورة منحوتة من كتلة واحدة من سبيكة الألمنيوم الفضائي لتقليل الإجهاد الحراري، توازن وزن القرص بواسطة ملف كهرومغناطيسي عالي الاستقرار لتحقيق دقة 0.1 ملغ خلال 1.5 ثانية مع معايرة ذاتية داخلية حسب تغير الحرارة.',
      informationSections: [
        {
          id: 'principle',
          titleEn: 'Electromagnetic Force Compensation & Zero-Drift',
          titleAr: 'مبدأ تعويض القوة الكهرومغناطيسية ومنع الانجراف',
          contentEn:
            'An optical position slit detects sub-micron beam deflection upon tablet placement; PID feedback drives compensation coil current directly proportional to mass (m = k · I / g).',
          contentAr:
            'يرصد حساس ضوئي أي انحراف مجهري عند وضع المضغوطة، فيضخ متحكم PID تياراً متناسباً طردياً مع الكتلة لإعادة الذراع لنقطة الصفر.',
        },
        {
          id: 'materials',
          titleEn: 'Transducer & Pan Metallurgy',
          titleAr: 'سبائك الحساس وكفة الوزن',
          contentEn:
            'CNC-milled 7075 aluminum monoblock, 316L electropolished perforated stainless pan, and high-coercivity samarium-cobalt permanent magnet.',
          contentAr:
            'كتلة ألمنيوم 7075 متجانسة حرارياً، كفة وزن من الفولاذ 316L مصقول كهربائياً ومثقب لتقليل مقاومة الهواء، ومغناطيس سماريوم-كوبالت عالي الثبات.',
        },
      ],
      specifications: [
        { keyEn: 'Capacity / Readability', keyAr: 'السعة / دقة القراءة', valueEn: '220 g / 0.1 mg (0.0001 g)', valueAr: '220 غرام / 0.1 ملغ' },
        { keyEn: 'Repeatability (SD)', keyAr: 'التكرارية القياسية', valueEn: '≤ 0.08 mg (at 10 g test weight)', valueAr: '≤ 0.08 ملغ' },
        { keyEn: 'Stabilization Time', keyAr: 'زمن استقرار القراءة', valueEn: '1.5 seconds typical', valueAr: '1.5 ثانية نموذجياً' },
      ],
    },
    {
      id: 'wv_draft_shield_ionizer',
      nameEn: 'Automated Glass Draft Shield & Bipolar Electrostatic Ionizer',
      nameAr: 'الحاجز الزجاجي الآلي للتيارات الهوائية ومزيل الشحنات الاستاتيكية',
      subtitleEn: 'Low-static borosilicate chamber neutralizing electrostatic capsule cling',
      subtitleAr: 'حجرة زجاجية مزودة بمرشح أيوني متعادل لمنع أخطاء الشحنات الكهربائية في الكبسولات',
      roleType: 'core',
      visualKey: 'chamber',
      descriptionEn:
        'Motorized sliding borosilicate glass doors lined with conductive transparent indium-tin-oxide (ITO) coating and an integrated AC bipolar corona-discharge ionizer bar neutralize static charge on gelatin capsules and film-coated tablets within 1 second.',
      descriptionAr:
        'أبواب زجاجية آلية من البوروسيليكات مطلية بطبقة موصلة شفافة (ITO) ومزودة بقضيب تأين ثنائي القطب يفرغ الشحنات الكهروستاتيكية المتراكمة على أغلفة الكبسولات الجيلاتينية والأقراص خلال ثانية واحدة.',
      informationSections: [
        {
          id: 'principle',
          titleEn: 'Electrostatic Elimination in Capsule IPC',
          titleAr: 'تفريغ الشحنات الساكنة في فحص الكبسولات',
          contentEn:
            'Empty gelatin capsule shells easily accumulate ±2–5 kV triboelectric charge producing 1–15 mg phantom weight drift; balanced ± ions discharge shells instantly.',
          contentAr:
            'تراكم الكبسولات الجيلاتينية شحنات احتكاكية تسبب خطأً وزنياً قد يصل إلى 15 ملغ؛ يعادل المؤين ثنائي القطب الشحنات فوراً قبل الوزن.',
        },
      ],
      specifications: [
        { keyEn: 'Discharge Speed', keyAr: 'سرعة التفريغ الأيوني', valueEn: '< 1.0 second (±5 kV to <50 V)', valueAr: 'أقل من ثانية واحدة' },
        { keyEn: 'Glass Coating', keyAr: 'طلاء الزجاج الواقي', valueEn: 'Anti-static ITO coated borosilicate', valueAr: 'بوروسيليكات مطلي بموصل ITO' },
      ],
    },
    {
      id: 'wv_tablet_feeder_chute',
      nameEn: '20-Tablet Sequential Chute & Capsule Empty/Full Indexer',
      nameAr: 'مجرى التغذية المتسلسل لـ 20 مضغوطة وفهرسة الكبسولات',
      subtitleEn: 'Guided ergonomic chute & vacuum debris extractor for rapid batch IPC',
      subtitleAr: 'قناة إدخال وتفريغ سريعة تسرّع فحص 20 قرصاً متتالياً دون لمس باليد',
      roleType: 'optional_config',
      visualKey: 'feeder',
      descriptionEn:
        'Stainless-steel vibratory guide trough coupled with an automatic drop-drawer tray allows operators to sequentially weigh 20 tablets or match full-vs-empty capsule shell weights without thermal hand transfer or mix-ups.',
      descriptionAr:
        'مسار إدخال انسيابي من الفولاذ غير القابل للصدأ مع درج تفريغ آلي يمكّن المحلل من وزن 20 قرصاً متتالياً أو مطابقة الكبسولات مملوءة وفارغة دون نقل حرارة اليد أو الخلط بين الوحدات.',
      informationSections: [
        {
          id: 'function',
          titleEn: 'Zero-Mixup Paired Capsule Weighing',
          titleAr: 'منع الخلط في وزن الكبسولات المملوءة والفارغة',
          contentEn:
            'Indexed 20-pocket tray preserves exact Unit #1–#20 identity between full weighing, powder evacuation, and empty shell subtraction per EP 2.9.5.',
          contentAr:
            'صينية مرقمة من 1 إلى 20 تحفظ ترتيب كل كبسولة بدقة لحساب صافي محتوى البودرة داخلها وفق EP 2.9.5.',
        },
      ],
      specifications: [
        { keyEn: 'Batch Sequence Size', keyAr: 'حجم الدفعة الدستوري', valueEn: '10, 20, or 30 units programmable', valueAr: '10 أو 20 أو 30 وحدة قابلة للبرمجة' },
      ],
    },
    {
      id: 'wv_marble_isolation_table',
      nameEn: 'Anti-Vibration Granite/Marble Weighing Plinth',
      nameAr: 'طاولة الرخام والغرانيت الثقيلة المعزولة للاهتزازات',
      subtitleEn: 'High-mass elastomer-decoupled slab isolating tablet compression vibrations',
      subtitleAr: 'قاعدة غرانيتية بكتلة > 300 كغ ممتصة لاهتزازات أرضية المصنع والمختبر',
      roleType: 'core',
      visualKey: 'stand',
      descriptionEn:
        'Two-stage decoupled steel frame supporting a polished 300+ kg granite inset slab resting on neoprene/Sorbothane shock-absorbing mounts to filter <50 Hz HVAC and floor vibrations.',
      descriptionAr:
        'هيكل مزدوج العزل يحمل بلاطة غرانيت/رخام مصقولة عالية الكتلة مرتكزة على ممتصات صدمات مطاطية لعزل الترددات الاهتزازية الميكانيكية عن خلية الوزن الحساسة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Vibration Damping Construction',
          titleAr: 'مكونات العزل الميكانيكي',
          contentEn:
            'Polished black Impala granite insert decoupled by high-damping viscoelastic mounts within a tubular epoxy-coated steel frame.',
          contentAr:
            'بلاطة غرانيت أسود مصقول مفصولة بمخمدات فيزيكو-مرنة داخل هيكل فولاذي مطلي بالإيبوكسي المقاوم للمطهرات.',
        },
      ],
      specifications: [
        { keyEn: 'Attenuation Ratio', keyAr: 'نسبة إخماد الاهتزاز', valueEn: '> 95% isolation above 8 Hz', valueAr: 'عزل يتجاوز 95% فوق 8 هرتز' },
      ],
    },
    {
      id: 'wv_spc_audit_terminal',
      nameEn: '21 CFR Part 11 IPC Statistical Terminal & LIMS Interface',
      nameAr: 'وحدة المعالجة الإحصائية (SPC / AV) وربط نظام LIMS الدوائي',
      subtitleEn: 'Real-time USP <905> / EP 2.9.5 pass/fail control charts and audit logs',
      subtitleAr: 'شاشة لمس ذكية تحسب القيم الدستورية ورسوم السيطرة الإحصائية وتصدر التقارير',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Color touchscreen analytical controller executing built-in USP <905>, EP 2.9.5, and X̄-R SPC control charts, flagging out-of-trend tablet press weight drift before batch rejection occurs.',
      descriptionAr:
        'واجهة لمس ذكية تحسب فوراً معايير USP <905> و EP 2.9.5 وترسم مخططات الضبط الإحصائي للمتوسط والمدى وتنبه لانحراف مكبس الأقراص قبل تلف التشغيلة.',
      informationSections: [
        {
          id: 'compliance',
          titleEn: 'Electronic Audit Trail & LIMS Sync',
          titleAr: 'سجل التدقيق الإلكتروني والتكامل البرمجي',
          contentEn:
            'Stores user ID, calibration timestamp, tare mass, individual 20 tablet weights, mean, %RSD, and Acceptance Value via Ethernet/RS232.',
          contentAr:
            'توثيق هوية المحلل وزمن المعايرة والوزن الفردي والمتوسط والانحراف وقيمة القبول وفق متطلبات FDA 21 CFR Part 11.',
        },
      ],
      specifications: [
        { keyEn: 'Compliance Engine', keyAr: 'الحسابات الدستورية', valueEn: 'USP <905>, EP 2.9.5, JP, 21 CFR Part 11', valueAr: 'USP <905>, EP 2.9.5, 21 CFR Part 11' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_wv_cell', x: 0.48, y: 0.54, componentId: 'wv_emfr_weighing_cell', labelEn: 'EMFR Cell (0.1 mg)', labelAr: 'خلية الوزن EMFR', roleType: 'core' },
    { id: 'hs_wv_shield', x: 0.48, y: 0.30, componentId: 'wv_draft_shield_ionizer', labelEn: 'Draft Shield & Ionizer', labelAr: 'الواقي الزجاجي والمؤين', roleType: 'core' },
    { id: 'hs_wv_chute', x: 0.72, y: 0.42, componentId: 'wv_tablet_feeder_chute', labelEn: '20-Unit IPC Chute', labelAr: 'مجرى تغذية 20 قرصاً', roleType: 'optional_config' },
    { id: 'hs_wv_marble', x: 0.48, y: 0.78, componentId: 'wv_marble_isolation_table', labelEn: 'Marble Anti-Vib Plinth', labelAr: 'طاولة الرخام المعزولة', roleType: 'core' },
    { id: 'hs_wv_ctrl', x: 0.24, y: 0.65, componentId: 'wv_spc_audit_terminal', labelEn: 'SPC & USP <905> UI', labelAr: 'وحدة الإحصاء والتقارير', roleType: 'core' },
  ],
};

export const GENERIC_MEDIA_DEGASSER_DATA: Instrument = {
  id: 'generic_media_degasser',
  nameEn: 'Dissolution Media Preparator, Degasser & Heated Dispenser',
  nameAr: 'وحدة تحضير ونزع الغازات وتوزيع أوساط الانحلال الدوائية (Media Degasser & Dispenser)',
  techniqueEn: 'Vacuum-Thermal Media Degassing, Gravimetric/Volumetric Dosing & 37 °C Pre-Heating',
  techniqueAr: 'نزع الغازات بالتخلخل الهوائي والتسخين المسبق إلى 37 °C والتعبئة الحجمية الدقيقة',
  taglineEn: 'Eliminates Dissolved Air Bubbles Causing False Slow Dissolution per USP <711> & USP <1092>',
  taglineAr: 'تخليص أوساط الانحلال من الأكسجين والغازات المنحلة وتوزيع 900 مل بدقة ±1% عند 37 °C وفق USP <711> و USP <1092>',
  descriptionEn:
    'Compendial dissolution testing strictly requires dissolved gases to be purged from buffer media (0.1N HCl, pH 4.5 acetate, pH 6.8 phosphate, or surfactant solutions) prior to introducing tablets or capsules. Dissolved air forms micro-bubbles that cling to tablet surfaces, slow wetting, float capsules, or shield drug particles from hydrodynamic shear, creating artificial variability and false OOS failures. This stainless-steel automated preparator combines closed-loop vacuum degassing (< 6.0 ppm DO), inline 0.45 µm filtration, rapid 37–42 °C pre-heating, and precision gravimetric/volumetric dispensing (500/900/1000 mL within ±1%) directly into USP dissolution bath vessels.',
  descriptionAr:
    'تشترط دساتير الأدوية (USP <711> و USP <1092>) نزع الغازات المنحلة من أوساط الانحلال المائية (مثل حمض 0.1N HCl ومنظمات الفوسفات والأسيتات) قبل بدء الاختبار، لأن الغازات المنحلة تشكل فقاعات دقيقة تلتصق بسطح الأقراص فتعيق تبللها أو ترفع الكبسولات، مما يعطي نتائج انحلال منخفضة كاذبة. تقوم هذه الوحدة المؤتمتة بسحب الوسط وتمريره عبر مضخة تفريغ هوائي مستمرة (< 6 ppm أكسجين منحل) مع تسخين فوري مضبوط حرارياً إلى 37–41 °C وضخ آلي موزون أو حجمي دقيق (500 أو 900 أو 1000 مل بهامش خطأ أقل من ±1%) مباشرة داخل كؤوس جهاز الانحلال دون إعادة التهوية.',
  workflowStepsEn: [
    'Buffer Preparation & Inline Degassing Tank Fill: Load freshly prepared deionized buffer into the 15–30 L jacketed stainless tank',
    'Simultaneous Heating & Vacuum Degassing: Activate heater (41 °C target to compensate dispensing cooling) and oil-free diaphragm vacuum pump (< 150 mbar) for 10–15 minutes',
    'Dissolved Oxygen (DO) Verification: Inline luminescence DO sensor confirms total dissolved oxygen < 6.0 ppm (typically 2.5–4.0 ppm) per USP <1092>',
    'Zero-Splash Laminar Vessel Dispensing: Position ergonomic heated PTFE wand along vessel inner wall; dispense exact 900 ± 9 mL aliquot gravimetrically',
    'Immediate Dissolution Bath Transfer: Verify final bath vessel temperature stabilizes at 37.0 ± 0.5 °C within 2 minutes of dispensing before dropping dosage units',
  ],
  workflowStepsAr: [
    'تعبئة خزان التحضير بالوسط المنظم: تزويد الخزان المعزول من الفولاذ المقاوم للصدأ (15–30 لتر) بالوسط المائي المنظم أو الحمضي',
    'التسخين ونزع الغازات المتزامن: تشغيل السخان (40–41 °C لتعويض التبريد أثناء التعبئة) ومضخة التفريغ الجافة (< 150 مليبار) لمدة 10–15 دقيقة',
    'التحقق من انخفاض الأكسجين المنحل (DO): التأكد عبر الحساس البصري أن نسبة الأكسجين المنحل أقل من 6.0 ppm وفق توصيات USP <1092>',
    'التعبئة الهادئة بدون فقاعات: توجيه ذراع الضخ الـ PTFE على الجدار الداخلي لكأس الانحلال وتوزيع 900 ± 9 مل بدقة حجمية/وزنية معتمدة',
    'تثبيت الحرارة وبدء الفحص: التأكد من استقرار الوسط داخل الكؤوس عند 37.0 ± 0.5 °C قبل إسقاط الأقراص أو الكبسولات مباشرة',
  ],
  components: [
    {
      id: 'deg_vacuum_tank',
      nameEn: '316L Jacketed Vacuum-Thermal Degassing Reservoir',
      nameAr: 'خزان التفريغ والتسخين المعزول من الفولاذ 316L المقاوم للأحماض',
      subtitleEn: '15–30 L electropolished pressure vessel resistant to HCl & surfactants',
      subtitleAr: 'وعاء سعة 15–30 لتر مصقول كهربائياً يتحمل حمض الهيدروكلوريك والمواد الفعالة سطحياً',
      roleType: 'core',
      visualKey: 'vessel',
      descriptionEn:
        'Heavy-walled AISI 316L stainless-steel tank featuring clamped top sight-glass lid, high-shear recirculation impeller, and external silicone heating band to combine vigorous agitation with vacuum stripping.',
      descriptionAr:
        'خزان متين من الفولاذ المقاوم للصدأ 316L بغطاء محكم وزجاجة مراقبة، يجمع بين الخلط الدوراني والتسخين الجداري لطرد الهواء المذاب تحت التفريغ بسرعة قياسية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Acid-Resistant Corrosion Metallurgy',
          titleAr: 'مقاومة التآكل الحمضي',
          contentEn:
            'Passivated electropolished 316L steel + EPDM/FKM acid-resistant seals prevent leaching of Fe/Cr ions into 0.1 N HCl USP media.',
          contentAr:
            'فولاذ 316L مخمل ومصقول كهربائياً مع حشوات فايتون تمنع تسرب أي شوائب معدنية إلى حمض كلور الماء 0.1N.',
        },
      ],
      specifications: [
        { keyEn: 'Tank Volume', keyAr: 'سعة الخزان', valueEn: '15 L or 30 L (serves 16–33 vessels)', valueAr: '15 إلى 30 لتر' },
        { keyEn: 'Target Vacuum', keyAr: 'درجة التفريغ', valueEn: '80 – 150 mbar absolute', valueAr: '80 إلى 150 مليبار' },
      ],
    },
    {
      id: 'deg_vacuum_pump',
      nameEn: 'Oil-Free PTFE Diaphragm Vacuum Pump & Spray Defoamer',
      nameAr: 'مضخة التفريغ الغشائية الجافة (PTFE Diaphragm Vacuum Pump)',
      subtitleEn: 'Chemical-duty dry vacuum generator pulling dissolved N2/O2 without foam carry-over',
      subtitleAr: 'مضخة خالية من الزيوت تسحب الغازات دون تلويث الوسط ومعالجة لرغوة SDS',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Chemically inert twin-head PTFE diaphragm vacuum pump strips dissolved N2 and O2 rapidly without hydrocarbon oil vapor contamination, fitted with an automatic foam trap for SDS surfactant media.',
      descriptionAr:
        'مضخة تفريغ غشائية ثنائية الرأس مبطنة بالـ PTFE تسحب الغازات الذائبة بكفاءة دون استخدام أي زيوت، ومزودة بمصيدة رغوة أوتوماتيكية لأوساط الـ SLS/SDS.',
      informationSections: [
        {
          id: 'principle',
          titleEn: 'Henry’s Law Degassing Efficiency',
          titleAr: 'كفاءة نزع الغازات وفق قانون هنري',
          contentEn:
            'Lowering headspace partial pressure reduces gas solubility proportionally (C = k_H · P) while warm 40 °C water sharply accelerates diffusion out of liquid.',
          contentAr:
            'خفض الضغط الجزئي فوق السطح مع التسخين إلى 40 °C يدفع الأكسجين والنيتروجين الذائب للمغادرة الفورية طبقاً لقانون هنري.',
        },
      ],
      specifications: [
        { keyEn: 'Residual DO Achieved', keyAr: 'الأكسجين المتبقي', valueEn: '< 3.5 ppm (USP <1092> compliant < 6 ppm)', valueAr: 'أقل من 3.5 ppm (أفضل من حد الدستور)' },
      ],
    },
    {
      id: 'deg_flow_heater',
      nameEn: 'PID Inline Quartz/316L Heat Exchanger (37–45 °C)',
      nameAr: 'المبادل الحراري الفوري المضبوط بـ PID (37–45 °C)',
      subtitleEn: 'Rapid digital temperature conditioning matching bath setpoint',
      subtitleAr: 'تسخين فوري بدقة ±0.3 °C لتجهيز الوسط مباشرة عند درجة حرارة الجسم',
      roleType: 'core',
      visualKey: 'heater',
      descriptionEn:
        'Closed-loop PID thermal controller with dual PT100 sensors brings ambient media up to 37.0–42.0 °C cleanly before vessel filling, cutting dissolution bath stabilization waiting time from 45 minutes to under 3 minutes.',
      descriptionAr:
        'مسخن رقمي مضبوط بحساسين PT100 يرفع حرارة الوسط قبل ضخه إلى 37–42 °C فيلغي ساعات الانتظار لتسخين الكؤوس داخل الحمام المائي.',
      informationSections: [
        {
          id: 'calibration',
          titleEn: 'Dispensing Drop Compensation',
          titleAr: 'تعويض الفقد الحراري أثناء الضخ',
          contentEn:
            'Setting target pre-heat to 39.5 °C precisely offsets heat absorbed by dry glass vessels so resulting bath temperature locks directly at 37.0 °C.',
          contentAr:
            'ضبط التسخين المسبق عند 39.5 °C يعوض حرارة الزجاج البارد لتستقر الكؤوس فورياً عند 37.0 °C.',
        },
      ],
      specifications: [
        { keyEn: 'Thermal Accuracy', keyAr: 'الدقة الحرارية', valueEn: '± 0.3 °C (Range: 25–48 °C)', valueAr: '± 0.3 °C (المدى 25–48 °C)' },
      ],
    },
    {
      id: 'deg_gravimetric_dispenser',
      nameEn: 'Gravimetric/Piston Precision Dispensing Valve & Wand',
      nameAr: 'صمام وذراع التعبئة الوزني/المكبسي المضاد لتكوين الفقاعات',
      subtitleEn: '±1.0% certified 500–1000 mL delivery with laminar flow diffuser',
      subtitleAr: 'ذراع حقن مرن بـ PTFE يوزع 900 مل بهدوء وبنسبة خطأ أقل من ±1%',
      roleType: 'core',
      visualKey: 'injector',
      descriptionEn:
        'Teflon-lined flexible filling wand with angled wall-deflector tip delivers laminar bottom-up filling while a built-in load cell or positive-displacement piston verifies 900.0 g ± 1% exact volume per USP <711>.',
      descriptionAr:
        'خرطوم وفوهة PTFE مصممة لتوجيه الوسط على جدار الكأس بانسياب صفيحي خالٍ من الدوامات الهوائية، مع خلية وزن أو مكبس دقيق يحقق حجم 900 مل ± 1% دستورياً.',
      informationSections: [
        {
          id: 'compliance',
          titleEn: 'USP <711> Vessel Volume Tolerance',
          titleAr: 'حدود الحجم الدستوري USP <711>',
          contentEn:
            'USP <711> permits ±1% medium volume tolerance (±9 mL on 900 mL); manual graduated cylinders often exceed ±2–3% error due to thermal expansion.',
          contentAr:
            'يسمح دستور USP <711> بخطأ ±1% فقط (أي ±9 مل من أصل 900 مل)، وهي دقة يصعب بلوغها بالمخابير اليدوية مع السوائل الساخنة.',
        },
      ],
      specifications: [
        { keyEn: 'Volume Accuracy', keyAr: 'دقة التوزيع الحجمي', valueEn: '≤ ±1.0% across 250–1000 mL', valueAr: '≤ ±1.0% (250–1000 مل)' },
      ],
    },
    {
      id: 'deg_do_sensor_controller',
      nameEn: 'Optical Dissolved Oxygen (DO) Probe & Batch Logger UI',
      nameAr: 'حساس الأكسجين المنحل البصري وواجهة التوثيق الرقمية',
      subtitleEn: 'Live ppm DO monitoring with printable batch degassing verification',
      subtitleAr: 'مراقبة لحظية لنسبة الغاز المذاب مع إصدار شهادة تأكيد لكل تحضيرة',
      roleType: 'optional_config',
      visualKey: 'detector',
      descriptionEn:
        'Optical fluorescence-quenching DO sensor continuously displays dissolved oxygen (mg/L / ppm) and media temperature, locking the dispense trigger until compendial degassing threshold (<6 ppm) is verified.',
      descriptionAr:
        'مجس بصري يعتمد على إخماد التألق الفلوري لقياس الأكسجين المنحل بالميليغرام/لتر (ppm) لحظياً، مع إمكانية منع التوزيع قبل هبوط الغازات تحت الحد المطلوب.',
      informationSections: [
        {
          id: 'qa',
          titleEn: 'OOS Prevention & Traceability',
          titleAr: 'منع فشل الانحلال الكاذب والتتبع الرقمي',
          contentEn:
            'Attaching printed DO < 5 ppm & temperature logs to dissolution raw data proves media compliance during FDA/EMA inspections.',
          contentAr:
            'إرفاق إيصال نسبة الغازات والحرارة مع ملف التحليل يثبت الامتثال التام لـ USP <1092> أمام لجان التفتيش الدوائية.',
        },
      ],
      specifications: [
        { keyEn: 'DO Measuring Range', keyAr: 'نطاق قياس الأكسجين', valueEn: '0.00 – 20.00 mg/L (±0.1 mg/L)', valueAr: '0.00 – 20.00 ppm (±0.1)' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_deg_tank', x: 0.30, y: 0.38, componentId: 'deg_vacuum_tank', labelEn: '316L Vacuum Tank', labelAr: 'خزان التفريغ 316L', roleType: 'core' },
    { id: 'hs_deg_pump', x: 0.30, y: 0.72, componentId: 'deg_vacuum_pump', labelEn: 'PTFE Vacuum Pump', labelAr: 'مضخة التفريغ الجافة', roleType: 'core' },
    { id: 'hs_deg_heater', x: 0.56, y: 0.62, componentId: 'deg_flow_heater', labelEn: '37°C Flow Heater', labelAr: 'المبادل الحراري 37°C', roleType: 'core' },
    { id: 'hs_deg_wand', x: 0.78, y: 0.42, componentId: 'deg_gravimetric_dispenser', labelEn: 'Laminar Dispense Wand', labelAr: 'ذراع الضخ الهادئ', roleType: 'core' },
    { id: 'hs_deg_do', x: 0.56, y: 0.25, componentId: 'deg_do_sensor_controller', labelEn: 'Optical DO & Controller', labelAr: 'حساس DO واللوحة', roleType: 'optional_config' },
  ],
};

export const GENERIC_POLARIMETER_DATA: Instrument = {
  id: 'generic_polarimeter',
  nameEn: 'Automatic Digital Optical Polarimeter (USP <781>)',
  nameAr: 'مقياس الاستقطاب الضوئي الرقمي الآلي (Digital Automatic Polarimeter)',
  techniqueEn: 'Polarized Plane Rotation & Chiral Enantiomeric Purity Measurement (589 nm Na-D / Multi-λ)',
  techniqueAr: 'دوران مستوى الضوء المستقطب وقياس الفعالية الضوئية والنقاء الكيرالي (589 nm)',
  taglineEn: '±0.002° Optical Rotation & Specific Rotation [α]D Verification for Chiral APIs & Sugars per USP <781> & EP 2.2.7',
  taglineAr: 'تعيين الدوران الضوئي والنوعي [α]D بدقة ±0.002° للمركبات الكيرالية والسكريات وفق USP <781> و EP 2.2.7',
  descriptionEn:
    'The Automatic Digital Polarimeter quantifies optical rotation angle (α) of optically active chiral pharmaceutical molecules (dextrose, sucrose, amino acids, steroids, L-epinephrine, antibiotics) and computes Specific Optical Rotation [α]ₜλ = (100 · α) / (l · c) strictly according to USP <781> and Ph. Eur. 2.2.7. A monochromatic LED + interference filter isolates the Sodium D-line (589.3 nm; optional 546/405/365 nm Hg lines), passing through a motorized Glan-Thompson polarizer prism, Peltier-thermostatted 100 mm optical sample cell (20.0 °C ± 0.05 °C), and synchronous Faraday magneto-optical modulator toward a high-sensitivity photomultiplier/photodiode detector to eliminate human eye visual matching error.',
  descriptionAr:
    'يقيس مقياس الاستقطاب الضوئي الرقمي الآلي زاوية انحراف مستوى الضوء المستقطب (α) الناتج عن مرور الحزمة الضوئية عبر محاليل الجزيئات الفعالة ضوئياً (المركبات الكيرالية والأدوية والسكريات مثل الديكستروز والسكروز والأحماض الأمينية والستيروئيدات) لحساب الدوران النوعي [α]ₜλ وفق دستور USP <781> و EP 2.2.7. تصدر وحدة الإضاءة ضوءاً أحادي اللون بطول موجة الصوديوم D-line (589.3 nm) يمر عبر موشور استقطاب Glan-Thompson ثم خلية عينة من البوروسيليكات مضبوطة حرارياً بتقنية بيلتيير عند 20.0 °C ± 0.05 °C قبل أن يحلل كاشف فائقة الحساسية مع معدل فاراداي (Faraday Modulator) زاوية الانحراف رقمياً بدقة ±0.002° دون أي خطأ بصري بشري.',
  workflowStepsEn: [
    'Peltier Cell Equilibration & Quartz Control Standard: Stabilize sample chamber at 20.00 °C or 25.00 °C and verify calibration with NIST-traceable quartz control plate (~+34.6°)',
    'Blank Solvent Zeroing: Fill clean 100 mm glass polarimeter tube with blank solvent (water, ethanol, or specific buffer), inspect zero air bubbles, and press Zero/Blank',
    'Chiral Sample Preparation & Filtration: Dissolve accurately weighed API sample to known concentration c (g/100 mL) and filter through 0.45 µm membrane to eliminate turbidity',
    'Bubble-Free Cell Loading: Fill the sample tube smoothly, capture any micro-bubble inside the bulb enlargement collar, and seat inside the Peltier cradle',
    'Specific Rotation [α] Computation: Enter cell path length l (dm) and concentration c; instrument locks angle α and exports [α]ₜλ per USP <781> acceptance limits',
  ],
  workflowStepsAr: [
    'الاستقرار الحراري وفحص لوحة الكوارتز القياسية: تثبيت حرارة حجرة الخلية عند 20.00 °C والتحقق من المعايرة بلوحة الكوارتز المرجعية المعتمدة (~+34.6°)',
    'التصفير بالمذيب الخالص (Blank): تعبئة أنبوب العينة (100 مم) بالمذيب الخالص (ماء أو إيثانول) والتأكد من خلوه التام من الفقاعات ثم تصفير الجهاز',
    'تحضير المحلول الكيرالي وترشيحه: وزن المادة الفعالة بدقة وتذويبها لحساب التركيز c (غ/100 مل) ثم الترشيح بفلتر 0.45 µm لإزالة أي عكارة مشتتة للضوء',
    'تعبئة خلية القياس بدون فقاعات: ملء الأنبوب بعناية مع حبس أي فقاعة في التجويف الجانبي ووضعه في سرير بيلتيير الحراري',
    'حساب الدوران النوعي [α] والاعتماد: إدخال طول المسار l (ديسيمتر) والتركيز c ليستخرج الجهاز [α]ₜλ ومقارنته مع حدود النقاء الدستورية USP <781>',
  ],
  components: [
    {
      id: 'pol_led_monochromator',
      nameEn: 'High-Intensity LED Source & 589.3 nm Sodium D Interference Filter',
      nameAr: 'مصدر الضوء LED ومرشح التداخل الأحادي بطول موجة الصوديوم 589.3 nm',
      subtitleEn: 'Long-life (>50,000 h) monochromatic illumination replacing fragile Na vapor lamps',
      subtitleAr: 'إضاءة LED طويلة العمر عالية الثبات مع فلتر بصري ضيق الحزمة (±0.3 nm)',
      roleType: 'core',
      visualKey: 'lamp',
      descriptionEn:
        'Solid-state high-brightness amber LED paired with a narrow-bandpass interference filter isolates 589.3 nm (±0.3 nm) emission matching classical sodium vapor spectral D-line without 15-minute warm-up or mercury-sodium lamp aging.',
      descriptionAr:
        'مصدر LED صلب عالي الشدة مقترن بمرشح تداخل ضيق الحزمة يعزل الطول الموجي القياسي لخط الصوديوم D (589.3 nm) دون الحاجة لإحماء مصابيح الصوديوم التقليدية أو استبدالها المتكرر.',
      informationSections: [
        {
          id: 'optics',
          titleEn: 'Wavelength Dependency (Drude Equation)',
          titleAr: 'اعتماد الدوران على الطول الموجي',
          contentEn:
            'Because optical rotation rises sharply at shorter wavelengths (Optical Rotatory Dispersion), narrow 589.3 nm filtering is mandatory for pharmacopeial reproducibility.',
          contentAr:
            'بما أن زاوية الدوران تتغير بشدة مع الطول الموجي، يضمن المرشح الضيق ثبات القراءة ومطابقتها للمعايير الدستورية.',
        },
      ],
      specifications: [
        { keyEn: 'Standard Wavelength', keyAr: 'الطول الموجي القياسي', valueEn: '589.3 nm (Na D-line) + optional 365–633 nm', valueAr: '589.3 نانومتر (خط الصوديوم D)' },
      ],
    },
    {
      id: 'pol_glan_thompson_prisms',
      nameEn: 'Glan-Thompson Calcite Polarizer & Analyzer Prisms',
      nameAr: 'مواشير الاستقطاب والتحليل الكالسيتية (Glan-Thompson Calcite Prisms)',
      subtitleEn: 'Optical-grade Iceland spar birefringent calcite achieving >10⁵:1 extinction ratio',
      subtitleAr: 'بلورات كالسيت نقية عالية الانكسار المزدوج تضمن استقطاباً خطياً نقياً',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Dual precision-cemented birefringent calcite Glan-Thompson prisms establish an ultra-pure linearly polarized plane and track angular rotation across full ±89.9° measuring range via high-resolution optical encoder.',
      descriptionAr:
        'موشوران من بلورات الكالسيت النقية يولدان استقطاباً خطياً بالغ النقاء مع متابعة دقيقة لزاوية الاستقطاب على كامل النطاق ±89.9° عبر مرمز زاوي فائق الدقة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Optical Crystal Engineering',
          titleAr: 'مادة البلورات البصرية',
          contentEn:
            'Natural optical-grade calcite (CaCO₃) prisms mounted in stress-free kinematic brass/invar holders preventing strain birefringence.',
          contentAr:
            'كالسيت بصري طبيعي نقي مثبت في حوامل إنفار عديمة الإجهاد لمنع أي تشوه استقطابي حراري.',
        },
      ],
      specifications: [
        { keyEn: 'Measuring Range', keyAr: 'مجال قياس الزاوية', valueEn: '±89.9° Arc (Resolution 0.0001°)', valueAr: '±89.9° بدقة قراءة 0.0001°' },
      ],
    },
    {
      id: 'pol_peltier_sample_tube',
      nameEn: 'Peltier-Thermostatted Chamber & 100 mm Borosilicate Sample Cell',
      nameAr: 'حجرة بيلتيير الحرارية وأنبوب العينة البوروسيليكات (100 مم)',
      subtitleEn: '20.00 ± 0.05 °C temperature lock with low-expansion quartz/glass end windows',
      subtitleAr: 'تثبيت حراري عند 20.00 °C مع نوافذ بصرية خالية من الإجهاد ونظام طرد الفقاعات',
      roleType: 'core',
      visualKey: 'cell',
      descriptionEn:
        'Closed solid-state Peltier cradle holds stainless-jacketed 100 mm (or 50/200 mm) sample tubes with optically flat strain-free windows and a side bubble-trap neck ensuring continuous beam clarity.',
      descriptionAr:
        'سرير حراري بتقنية بيلتيير يحيط بأنبوب القياس المغلف بالفولاذ المقاوم للصدأ بطول 100 مم (1 ديسيمتر) مع نوافذ زجاجية خالية من الإجهاد الميكانيكي وعنق جانبي لحجز أي فقاعة هوائية بعيداً عن مسار الشعاع.',
      informationSections: [
        {
          id: 'temperature',
          titleEn: 'Why ±0.05 °C Control Matters',
          titleAr: 'أهمية الضبط الحراري الدقيق',
          contentEn:
            'Specific rotation varies up to 1–2% per °C (due to thermal volume expansion & conformational shift); Peltier control removes external water-bath tubing mess.',
          contentAr:
            'يتأثر الدوران النوعي بنسبة تصل إلى 2% لكل درجة مئوية؛ لذا يثبت نظام بيلتيير الحرارة إلى ±0.05 °C تلقائياً دون حمام مائي خارجي.',
        },
      ],
      specifications: [
        { keyEn: 'Temperature Control', keyAr: 'التحكم الحراري', valueEn: '10.0 – 45.0 °C (±0.05 °C stability)', valueAr: '10.0 – 45.0 °C (ثبات ±0.05 °C)' },
      ],
    },
    {
      id: 'pol_faraday_modulator',
      nameEn: 'Faraday Magneto-Optical Modulator & Null-Lock Servo',
      nameAr: 'معدل فاراداي المغناطيسي-البصري وسيرفو التوازن الصفرى',
      subtitleEn: 'Contactless phase-sensitive oscillation achieving ±0.002° optical accuracy',
      subtitleAr: 'ملف تعديل مغناطيسي عالي الدقة يرصد نقطة الانطفاء الحقيقية دون أجزاء متحركة متآكلة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'An AC electromagnetic solenoid surrounding a Faraday glass rod oscillates polarization plane ±1° at 500 Hz; lock-in amplifier drives the analyzer servo directly to the exact intensity null with zero visual fatigue.',
      descriptionAr:
        'ملف كهرومغناطيسي يذبذب مستوى الاستقطاب بمقدار ±1° عبر قضيب زجاجي (تأثير فاراداي)، مما يمكن مضخم الإشارة المتزامن من ضبط المحلل على نقطة الإظلام التام بدقة فائقة.',
      informationSections: [
        {
          id: 'principle',
          titleEn: 'Null-Balance Optical Lock-In',
          titleAr: 'تقنية القفل الطوري المتزامن',
          contentEn:
            'Phase-sensitive lock-in detection remains immune to modest lamp brightness shifts or slight sample tint.',
          contentAr:
            'يحجب الكشف المتزامن تأثير تغير شدة المصباح أو تلون العينة الطفيف مع الحفاظ على دقة ±0.002°.',
        },
      ],
      specifications: [
        { keyEn: 'Angular Accuracy', keyAr: 'الدقة الزاوية المعتمدة', valueEn: '± 0.002° (0° to ±10°), ±0.005° full range', valueAr: '± 0.002° (في المدى القياسي)' },
      ],
    },
    {
      id: 'pol_photodetector_dsp',
      nameEn: 'Silicon Photodiode Array & Pharmacopeial Calculation Unit',
      nameAr: 'كاشف الفوتودايود السيليكوني ووحدة حساب الدوران النوعي USP <781>',
      subtitleEn: 'Direct conversion to Specific Rotation [α], Sugar °Z, and Enantiomeric Excess %ee',
      subtitleAr: 'حساب مباشر للدوران النوعي ودرجة السكر الدولية °Z والنقاء التماثلي %ee',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Low-noise PIN silicon photodiode feeds a 24-bit DSP computing optical rotation (α), Specific Rotation [α]ₜλ, ICUMSA International Sugar Scale (°Z), and optical purity directly onto an audit-ready PDF/LIMS interface.',
      descriptionAr:
        'حساس سيليكوني منخفض الضوضاء مع معالج 24-بت يحسب فوراً زاوية الدوران α والدوران النوعي [α] ودرجة السكر °Z والنقاء التماثلي الكيرالي مع توثيق إلكتروني كامل.',
      informationSections: [
        {
          id: 'compliance',
          titleEn: '21 CFR Part 11 & Chiral QC Output',
          titleAr: 'الامتثال الصيدلاني وحفظ النتائج',
          contentEn:
            'Built-in electronic signature, quartz-plate calibration log, and automatic path-length/concentration formula scaling.',
          contentAr:
            'حفظ سجل معايرة لوحة الكوارتز والتواقيع الإلكترونية وحسابات الطول والتركيز آلياً لمنع الأخطاء الحسابية.',
        },
      ],
      specifications: [
        { keyEn: 'Max Sample Absorption', keyAr: 'تحمل الامتصاصية/اللون', valueEn: 'Up to 3.0 OD optical transmittance', valueAr: 'حتى عتامة/لون 3.0 OD' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_pol_led', x: 0.16, y: 0.45, componentId: 'pol_led_monochromator', labelEn: '589 nm LED & Filter', labelAr: 'مصدر 589 nm', roleType: 'core' },
    { id: 'hs_pol_prisms', x: 0.34, y: 0.45, componentId: 'pol_glan_thompson_prisms', labelEn: 'Glan-Thompson Prisms', labelAr: 'مواشير الكالسيت', roleType: 'core' },
    { id: 'hs_pol_cell', x: 0.52, y: 0.45, componentId: 'pol_peltier_sample_tube', labelEn: 'Peltier 100 mm Cell', labelAr: 'حجرة بيلتيير والخلية', roleType: 'core' },
    { id: 'hs_pol_faraday', x: 0.70, y: 0.45, componentId: 'pol_faraday_modulator', labelEn: 'Faraday Modulator', labelAr: 'معدل فاراداي', roleType: 'core' },
    { id: 'hs_pol_dsp', x: 0.85, y: 0.65, componentId: 'pol_photodetector_dsp', labelEn: 'Photodiode & DSP', labelAr: 'الكاشف ووحدة الحساب', roleType: 'core' },
  ],
};

export const GENERIC_TAPPED_DENSITY_SIEVE_DATA: Instrument = {
  id: 'generic_tapped_density_sieve',
  nameEn: 'Powder Tapped Density & Analytical Sieve Shaker Suite (USP <616> / <786>)',
  nameAr: 'جهاز الكثافة المطروقة ومناخل التدرج الحبيبي للمساحيق (Tapped Density & Sieve Shaker)',
  techniqueEn: 'Volumetric Powder Compaction (Hausner/Carr Index) & Electromagnetic 3D Sieving',
  techniqueAr: 'الدمك الميكانيكي المعياري للمساحيق (مؤشر هاوزنر وكار) والغربلة الكهرومغناطيسية ثلاثية الأبعاد',
  taglineEn: 'Bulk/Tapped Density, Compressibility Index & Sieve Mesh Distribution per USP <616>, USP <786> & EP 2.9.34',
  taglineAr: 'تعيين الكثافة الظاهرية والمطروقة وقابلية الانضغاط وتوزع الأحجام بالغربلة وفق USP <616> و USP <786>',
  descriptionEn:
    'Dual compendial powder characterization workstation pairing a USP <616> Mechanical Tapped Density Volumeter (Method I: 300 taps/min @ 14 mm drop; Method II: 250 taps/min @ 3 mm drop) with a 3D Electromagnetic Analytical Sieve Shaker per USP <786>. Evaluating Bulk Density (ρ₀), Tapped Density (ρₜ), Carr Compressibility Index, Hausner Ratio, and weight-fraction mesh retention predicts tableting die-fill uniformity, hopper arching, and granulation segregation risk before full-scale tablet compression.',
  descriptionAr:
    'محطة مزدوجة لتوصيف الخواص الانسيابية والتدرج الحجمي للمساحيق والحبيبات الدوائية، تجمع بين جهاز الكثافة المطروقة (USP <616> / EP 2.9.34) ذو الكامات الدوارة المعيارية (14 مم / 3 مم) وهزاز المناخل الكهرومغناطيسي ثلاثي الأبعاد (USP <786>). تحدد المحطة بدقة الكثافة الظاهرية (ρ₀) والمطروقة (ρₜ) ومؤشر كار للانضغاطية ونسبة هاوزنر (Hausner Ratio) بالإضافة لمنحنى التوزيع الكتلي على المناخل القياسية (20 µm – 4 mm) لضمان تدفق المسحوق وتجانس وزن الأقراص أثناء الكبس.',
  workflowStepsEn: [
    'Bulk Volume Measurement (V₀): Gently sieve 100 g dry powder through a 1.0 mm screen into a clean, tared 250 mL graduated glass cylinder without tapping; record exact V₀',
    'Standardized Mechanical Tapping: Lock cylinder on rotating cam pedestal; run 10, 500, and 1250 taps (repeating 1250 until ΔV ≤ 2 mL) to measure tapped volume Vf',
    'Hausner Ratio & Carr Index Calculation: Compute ρ₀ = m/V₀, ρₜ = m/Vf, HR = ρₜ/ρ₀, and Carr% = 100·(ρₜ−ρ₀)/ρₜ to grade powder flowability',
    'Analytical Sieve Stack Assembly: Tare each clean ASTM/ISO wire-mesh sieve (e.g., 500, 250, 180, 125, 63 µm + bottom pan) and assemble descending aperture stack',
    '3D Electromagnetic Sieving & Endpoint Check: Vibrate at 1.5 mm amplitude for 5-min intervals until individual sieve weight change < 5% (< 0.1 g); plot cumulative %undersize curve',
  ],
  workflowStepsAr: [
    'قياس الحجم الظاهري الأولي (V₀): نخل 100 غ من المسحوق الجاف بهدوء عبر منخل 1.0 مم داخل مخبار مدرج 250 مل موزون مسبقاً دون طرق وتسجيل الحجم V₀ بدقة',
    'الطرق الميكانيكي القياسي: تثبيت المخبار على قاعدة الدوران الكامية وتشغيل 10 ثم 500 ثم 1250 طرقة (وتكرار 1250 حتى ثبات الحجم ΔV ≤ 2 مل) لقراءة الحجم المطروق Vf',
    'حساب مؤشرات الانسياب (Hausner & Carr): حساب الكثافة الظاهرية ρ₀ والمطروقة ρₜ ونسبة هاوزنر (ρₜ/ρ₀) ومعامل كار لتصنيف انسيابية المسحوق',
    'ترتيب عمود المناخل التحليلية: وزن كل منخل جاف ونظيف بدقة وتجميع البرج من الفتحة الأكبر أعلى إلى الأصغر أسفل مع صينية التجميع',
    'الغربلة ثلاثية الأبعاد وتحديد الثبات: الاهتزاز الكهرومغناطيسي بسعة 1.5 مم لفترات 5 دقائق حتى ثبات وزن كل منخل (< 5% تغير) ورسم منحنى التدرج الحبيبي',
  ],
  components: [
    {
      id: 'tds_cam_tap_mechanism',
      nameEn: 'USP <616> Dual-Drop Eccentric Cam & Rotating Pedestal',
      nameAr: 'آلية الكامة اللامركزية وقاعدة الدوران المزدوجة (USP <616>)',
      subtitleEn: 'Simultaneous drop + slow rotation leveling top powder surface cleanly',
      subtitleAr: 'طرق معياري بارتفاع 14 مم / 3 مم مع تدوير مستمر لتسوية سطح المسحوق',
      roleType: 'core',
      visualKey: 'motor',
      descriptionEn:
        'Precision-hardened stainless-steel eccentric cam lifts and releases the cylinder cradle at 300 ± 15 drops/min (14 mm Method 1) or 250 drops/min (3 mm Method 2) while simultaneously rotating the cylinder ~6 rpm so the settled powder meniscus stays flat.',
      descriptionAr:
        'كامة فولاذية مقساة ترفع وتُسقط حامل المخبار بمعدل 300 طرقة/دقيقة (مسافة 14 مم) أو 250 طرقة/دقيقة (مسافة 3 مم) مع تدوير بطيء للمخبار يضمن بقاء سطح المسحوق مستوياً لسهولة قراءة الحجم.',
      informationSections: [
        {
          id: 'compliance',
          titleEn: 'Pharmacopeial Drop Geometry Tolerance',
          titleAr: 'الدقة الميكانيكية لمسافة السقوط',
          contentEn:
            'Even ±1 mm wear on anvil height alters compaction energy; hardened tool-steel strike pads inside an acoustic enclosure maintain USP Method 1/2 precision while keeping noise < 65 dBA.',
          contentAr:
            'أي تآكل في مسافة السقوط يغيّر طاقة الدمك؛ لذا تصنع المطارق من فولاذ مقسى داخل غطاء كاتم للصوت يبقي الضجيج دون 65 ديسيبل.',
        },
      ],
      specifications: [
        { keyEn: 'Tap Stroke / Rate', keyAr: 'شوط ومعدل الطرق', valueEn: '14 ± 2 mm @ 300/min | 3 ± 0.2 mm @ 250/min', valueAr: '14 مم (300/د) أو 3 مم (250/د)' },
      ],
    },
    {
      id: 'tds_graduated_cylinder',
      nameEn: 'Class A Calibrated 250 mL Borosilicate Cylinder & Holder',
      nameAr: 'مخبار القياس المدرج 250 مل (Class A) وحاضن التثبيت السريع',
      subtitleEn: '±1 mL precision graduation scale with lightweight Delrin/polymer locking sleeve',
      subtitleAr: 'بوروسيليكات مدرج عالي الدقة مع طوق تثبيت سريع الوزن الموحد (450 ± 5 غ)',
      roleType: 'core',
      visualKey: 'vessel',
      descriptionEn:
        'Matched Class A 250 mL (and 100 mL fine-powder) borosilicate graduated cylinder clamped into a standardized mass aluminum/acetal adapter assembly complying strictly with USP total moving mass specifications.',
      descriptionAr:
        'مخبار زجاجي مدرج من البوروسيليكات من الفئة A بسعة 250 مل مع محول تثبيت قياسي يضمن مطابقة الكتلة الكلية المتحركة للمخبار والحامل مع دستور الأدوية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Standardized Mass Compliance',
          titleAr: 'التوافق الوزني الدستوري',
          contentEn:
            'USP <616> specifies total mass of cylinder + support assembly (e.g., 450 ± 10 g for 250 mL Method 1) to guarantee identical kinetic impact momentum.',
          contentAr:
            'يشترط دستور USP <616> وزناً إجمالياً قياسياً للمخبار والحامل (450 ± 10 غ) لتوحيد زخم الصدمة بين كل المختبرات.',
        },
      ],
      specifications: [
        { keyEn: 'Cylinder Capacity', keyAr: 'سعة المخبار', valueEn: '250 mL (±2 mL grad) & 100 mL (±1 mL)', valueAr: '250 مل و 100 مل Class A' },
      ],
    },
    {
      id: 'tds_em_sieve_drive',
      nameEn: '3D Electromagnetic Orbital-Vertical Sieve Shaker Drive',
      nameAr: 'المحرك الكهرومغناطيسي ثلاثي الأبعاد لهزاز المناخل (3D Sieve Drive)',
      subtitleEn: 'Microprocessor-controlled 0–3.0 mm continuous vertical-rotational throwing motion',
      subtitleAr: 'اهتزاز كهرومغناطيسي صامت بدون محركات دوارة يوفر حركة قذف ثلاثية الأبعاد للمسحوق',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Electromagnetic coil and leaf-spring resonator impart an elliptical 3D throwing motion to the sieve stack, continuously fluidizing powder across the full mesh surface without aperture blinding or granule attrition.',
      descriptionAr:
        'ملف كهرومغناطيسي ونوابض رنانة تولد حركة قذف إهليلجية ثلاثية الأبعاد توزع المسحوق بانتظام فوق كامل سطح المنخل وتمنع انسداد الفتحات أو تفتت الحبيبات الهشة.',
      informationSections: [
        {
          id: 'principle',
          titleEn: 'Constant Feedback Amplitude Control',
          titleAr: 'تثبيت سعة الاهتزاز إلكترونياً',
          contentEn:
            'Integrated accelerometer continuously locks vibration amplitude (0.5–3.0 mm) regardless of sample load or floor stiffness, guaranteeing reproducible USP <786> endpoints.',
          contentAr:
            'مقياس تسارع مدمج يراقب سعة الاهتزاز باستمرار ويحفظها ثابتة مهما تغير وزن العينة على البرج.',
        },
      ],
      specifications: [
        { keyEn: 'Vibration Amplitude', keyAr: 'سعة الاهتزاز', valueEn: '0.2 – 3.0 mm digitally regulated (50/60 Hz)', valueAr: '0.2 – 3.0 مم مضبوطة رقمياً' },
      ],
    },
    {
      id: 'tds_woven_wire_sieves',
      nameEn: 'ISO 3310-1 / ASTM E11 Certified Stainless Sieve Stack',
      nameAr: 'برج مناخل الفولاذ 316L المعاير وفق ISO 3310-1 و ASTM E11',
      subtitleEn: 'Laser-verified 200 mm woven-mesh sieves from 20 µm to 4.0 mm',
      subtitleAr: 'أقراص غربلة بفولاذ طبي ممسوحة ليزرياً من 20 ميكرون حتى 4.0 مم مع غطاء وصينية',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'One-piece deep-drawn 316L stainless-steel 200 mm frames eliminate solder crevices where fine API powder hides; wire mesh apertures are optically inspected against ISO 3310-1 tolerances.',
      descriptionAr:
        'مناخل بقطر 200 مم مصنعة بسحب عميق خالٍ من فجوات اللحام لمنع احتجاز المسحوق الفعال، مع فحص ليزري لدقة فتحات الشبكة السلكية وفق ISO 3310-1.',
      informationSections: [
        {
          id: 'maintenance',
          titleEn: 'Ultrasonic Mesh Care',
          titleAr: 'صيانة وتنظيف شبكات المناخل',
          contentEn:
            'Avoid stiff metal brushes that stretch fine <100 µm mesh wires; clean solely via gentle ultrasonic surfactant bath and inspect under calibrated optical comparator.',
          contentAr:
            'يُحذر استخدام الفرش المعدنية القاسية مع المناخل الدقيقة (< 100 ميكرون) لأنها توسع الفتحات؛ تُنظف حصراً بحمام أمواج فوق صوتية لطيف.',
        },
      ],
      specifications: [
        { keyEn: 'Aperture Range', keyAr: 'مجال فتحات المناخل', valueEn: '20 µm (#635 mesh) to 4.0 mm (#5 mesh)', valueAr: '20 ميكرون حتى 4.0 مم' },
      ],
    },
    {
      id: 'tds_digital_counter_acoustic',
      nameEn: 'Acoustic Safety Cabinet & Digital Tap/Flowability Controller',
      nameAr: 'الكابينة العازلة للصوت ولوحة الحساب الرقمية لمؤشرات الانسياب',
      subtitleEn: 'Sound-attenuated hood + instant Hausner Ratio & Carr Index readout',
      subtitleAr: 'غطاء عازل للضجيج مع حاسبة مدمجة لمؤشر كار ونسبة هاوزنر وإحصاء الغربلة',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Polycarbonate-windowed sound-damping hood shields laboratory personnel from repetitive tapping noise while the programmable touch keypad automatically computes Bulk Density, Tapped Density, Hausner Ratio, and Carr% on entering weights.',
      descriptionAr:
        'غطاء عازل للصوت مزود بنافذة مراقبة يحمي بيئة المختبر من ضجيج الطرق المتكرر، فيما تحسب لوحة التحكم الرقمية فوراً الكثافة الظاهرية والمطروقة ومؤشر الانضغاطية وتصنيف الانسياب.',
      informationSections: [
        {
          id: 'interpretation',
          titleEn: 'Compendial Flowability Scale (USP <1174>)',
          titleAr: 'مقياس تصنيف الانسياب الدستوري',
          contentEn:
            'Carr Index ≤ 10% (HR 1.00–1.11) = Excellent Flow; 11–15% = Good; 16–20% = Fair; > 26% (HR > 1.35) = Poor Flow requiring glidant (colloidal SiO₂) or granulation.',
          contentAr:
            'مؤشر كار ≤ 10% يعني انسيابية ممتازة، بينما > 26% يدل على انسيابية سيئة تتطلب إضافة مسهل انسياب (مثل السيليكا الغروية) أو التحبيب.',
        },
      ],
      specifications: [
        { keyEn: 'Acoustic Rating', keyAr: 'خفض الضجيج', valueEn: '< 65 dBA inside sound enclosure', valueAr: 'أقل من 65 ديسيبل' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_tds_cam', x: 0.25, y: 0.65, componentId: 'tds_cam_tap_mechanism', labelEn: 'USP <616> Tap Cam', labelAr: 'آلية الطرق المعيارية', roleType: 'core' },
    { id: 'hs_tds_cyl', x: 0.25, y: 0.30, componentId: 'tds_graduated_cylinder', labelEn: '250 mL Class A Cylinder', labelAr: 'المخبار المدرج 250 مل', roleType: 'core' },
    { id: 'hs_tds_sievedrv', x: 0.68, y: 0.72, componentId: 'tds_em_sieve_drive', labelEn: '3D Sieve Drive', labelAr: 'محرك الغربلة 3D', roleType: 'core' },
    { id: 'hs_tds_sieves', x: 0.68, y: 0.36, componentId: 'tds_woven_wire_sieves', labelEn: 'ISO 3310-1 Sieve Stack', labelAr: 'برج المناخل', roleType: 'core' },
    { id: 'hs_tds_ctrl', x: 0.45, y: 0.78, componentId: 'tds_digital_counter_acoustic', labelEn: 'Acoustic Hood & UI', labelAr: 'الغطاء ولوحة التحكم', roleType: 'optional_config' },
  ],
};

export const GENERIC_VACUUM_LEAK_TESTER_DATA: Instrument = {
  id: 'generic_vacuum_leak_tester',
  nameEn: 'Blister & Vial Vacuum / Methylene Blue Leak Tester (USP <1207> / ASTM D3078)',
  nameAr: 'جهاز فحص إحكام التغليف والتسرب بالتفريغ وصبغة الميثيلين (Vacuum Leak Tester)',
  techniqueEn: 'Negative-Pressure Differential Vacuum Bubble Emission & Dye-Ingress Package Integrity',
  techniqueAr: 'اختبار التخلخل التفريغي لانبعاث الفقاعات أو نفاذ صبغة الميثيلين الزرقاء (ASTM D3078 / USP <1207>)',
  taglineEn: 'Deterministic Vacuum Lock & Micro-Hole Integrity Testing for Alu-PVC Blisters, Strip Packs, Foil Pouches & Vials',
  taglineAr: 'كشف الثقوب المجهرية وفشل اللحام الحراري للأشرطة الدوائية (Blisters) والأكياس والقوارير تحت تفريغ مبرمج وفق ASTM D3078 و USP <1207>',
  descriptionEn:
    'Essential packaging quality-control apparatus for solid and sterile dosage forms verifying Container Closure Integrity (CCI) and moisture-barrier seal tightness on Alu-Alu/Alu-PVC tablet blisters, foil sachets, bottles, and parenteral vials. Samples are submerged in clear USP water or 0.1% w/v Methylene Blue aqueous dye inside a thick-walled cast acrylic vacuum desiccator bell jar. A digital Venturi/diaphragm vacuum regulator draws a programmed sub-atmospheric vacuum (−200 to −900 mbar / 25 inHg) held for a precise dwell timer (30–300 s). Pinholes or micro-channel heat-seal leaks expel telltale continuous bubble streams under vacuum or aspirate blue dye cleanly inside damaged cavities upon atmospheric re-pressurization.',
  descriptionAr:
    'جهاز جوهري في مختبر مراقبة جودة التغليف الفيزيائية للتحقق من سلامة إغلاق العبوات الدوائية (Container Closure Integrity) لأشرطة المضغوطات والأكياس المعدنية والقناني المغلقة. تُغمر الشرائط أو القوارير داخل حوض أسطواني سميك من الأكريليك البصري الشفاف مملوء بالماء أو بمحلول صبغة الميثيلين الزرقاء 0.1%، ثم تسحب مضخة التفريغ الضغط إلى قيمة مبرمجة بدقة (مثلاً −400 إلى −850 مليبار) خلال زمن ثبات محدد (30–300 ثانية). عند وجود أي ثقب مجهري أو عيب في اللحام الحراري يندفع الهواء للخارج كسلسلة فقاعات متصلة تحت التفريغ أو تنجذب الصبغة الزرقاء داخل الجيب المعطوب بمجرد إعادة الضغط الجوي للغرفة وفق ASTM D3078 و USP <1207>.',
  workflowStepsEn: [
    'Test Medium & Bath Preparation: Fill cast acrylic vacuum chamber to immersion mark with surfactant-tinted 0.1% Methylene Blue dye solution (or clear degassed water for bubble test)',
    'Submerged Sample Placement: Seat tablet blister cards or capped vials beneath the perforated acrylic immersion plate so all heat seals stay ≥ 25 mm below liquid surface',
    'Programmed Vacuum Ramp & Dwell: Seal top O-ring lid; select compendial vacuum setpoint (e.g. −500 mbar / −15 inHg for PVC blisters, −800 mbar for Alu-Alu) and hold 60–180 seconds',
    'Dynamic Bubble Observation (ASTM D3078): Monitor all blister pockets and seal seams under vacuum; reject any pocket generating continuous micro-bubble streams',
    'Controlled Venting & Dye-Ingress Inspection: Release vacuum smoothly over 10–15 seconds, soak 60 s at ambient pressure, dry exterior, peel foil, and verify zero blue dye penetration inside tablet cavities',
  ],
  workflowStepsAr: [
    'تحضير حوض الفحص والصبغة: ملء الأسطوانة الأكريليكية بمحلول صبغة أزرق الميثيلين 0.1% مع مادة خافضة للتوتر السطحي (أو ماء مقطر لاختبار الفقاعات)',
    'غمر العينات تحت الصفيحة المثقبة: وضع أشرطة الأقراص أو القوارير تحت القرص الغامر المثقب لضمان غمر كافة مناطق اللحام بعمق ≥ 25 مم تحت السطح',
    'ضبط التفريغ وزمن الثبات: إحكام الغطاء على حلقة السيليكون وضبط التفريغ المبرمج (−400 إلى −850 مليبار حسب نوع الشريط) وزمن الثبات 60–180 ثانية',
    'مراقبة الفقاعات أثناء التفريغ (ASTM D3078): متابعة حواف اللحام بدقة تحت التفريغ لرصد أي تدفق مستمر للفقاعات الهوائية من فجوات اللحام',
    'إعادة الضغط وفحص نفاذ الصبغة: تنفيس التفريغ تدريجياً وترك الشرائط 60 ثانية إضافية، ثم تجفيفها وتقشير الألومنيوم للتأكد من عدم تسلل أي نقطة زرقاء إلى جيب القرص',
  ],
  components: [
    {
      id: 'vlt_acrylic_chamber',
      nameEn: 'Heavy-Wall Cast Polycarbonate / Acrylic Vacuum Bell Chamber',
      nameAr: 'غرفة التفريغ الأسطوانية من الأكريليك والبولي كربونات البصري السميك',
      subtitleEn: '360° optical clarity implosion-rated chamber (200–300 mm ID) with silicone O-ring',
      subtitleAr: 'حجرة رؤية محيطية بزاوية 360° بجدار مقوى يتحمل التفريغ العالي وحشوة سيليكون مانعة للتسرب',
      roleType: 'core',
      visualKey: 'chamber',
      descriptionEn:
        'Machined from 12 mm crystal-clear cast PMMA acrylic or polycarbonate with polished base, top lid silicone gasket, and anti-float perforated stainless/acrylic hold-down disk keeping blister strips cleanly submerged.',
      descriptionAr:
        'أسطوانة صلبة مصبوبة بسمك جدار 12 مم من الأكريليك/البولي كربونات النقي فائق الشفافية، مزودة بصفيحة غمر مثقبة تمنع طفو الأشرطة أو القوارير وحلقة إحكام سيليكونية ذاتية التثبيت تحت التفريغ.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Implosion & Solvent Safety Design',
          titleAr: 'سلامة جدار التفريغ والتوافق مع المحاليل',
          contentEn:
            '12 mm cast monolithic PMMA resists cyclic full-vacuum collapse (−950 mbar); never clean acrylic walls with acetone or ethanol to prevent stress-crazing.',
          contentAr:
            'جدار بسمك 12 مم يتحمل دورات التفريغ الكامل بأمان؛ ويُمنع تنظيف الأكريليك بالأسيتون أو الكحول لتجنب التشققات الإجهادية.',
        },
      ],
      specifications: [
        { keyEn: 'Chamber Dimensions', keyAr: 'أبعاد حجرة الفحص', valueEn: '200 / 250 / 300 mm ID × 180 mm height', valueAr: 'قطر 200–300 مم × ارتفاع 180 مم' },
      ],
    },
    {
      id: 'vlt_vacuum_pump_manifold',
      nameEn: 'Oil-Free Vacuum Pump & Venturi Proportional Regulator',
      nameAr: 'مضخة التفريغ الجافة وصمام التنظيم التناسبي للتخلخل',
      subtitleEn: 'Maintains exact setpoint (−100 to −900 mbar) with closed-loop hysteresis control',
      subtitleAr: 'نظام تفريغ ثابت يضبط الضغط السالب بدقة رقمية من −100 إلى −900 مليبار',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Compact diaphragm/Venturi vacuum generator coupled with solenoid vent valve and hydrophobic liquid trap protecting pump internals from aspirated blue dye aerosols.',
      descriptionAr:
        'مولد تفريغ جاف مزود بصمام تنفيس كهربائي ومصيدة سوائل كارهة للماء تمنع شفط رذاذ صبغة الميثيلين نحو المضخة.',
      informationSections: [
        {
          id: 'principle',
          titleEn: 'Pressure-Differential Leak Driving Force',
          titleAr: 'القوة الدافعة لكشف التسرب',
          contentEn:
            'Lowering chamber pressure creates ΔP across the blister pocket; trapped pocket air expands proportionally (Boyle’s Law P₁V₁ = P₂V₂) forcing micro-leaks to bubble.',
          contentAr:
            'يتمدد الهواء المحبوس داخل جيب القرص عند خفض الضغط المحيط طبقاً لقانون بويل فيندفع بقوة عبر أي ثقب مجهري مولداً فقاعات واضحة.',
        },
      ],
      specifications: [
        { keyEn: 'Vacuum Range', keyAr: 'نطاق التفريغ المضبوط', valueEn: '0 to −900 mbar (0 to −26.6 inHg)', valueAr: '0 إلى −900 مليبار' },
      ],
    },
    {
      id: 'vlt_piezo_pressure_sensor',
      nameEn: 'Digital Piezoresistive Vacuum Transducer & Analog Gauge',
      nameAr: 'حساس الضغط السالب البيزومقاوم ومقياس التفريغ الدقيق',
      subtitleEn: '±0.5% FS accuracy tracking real-time vacuum ramp, leak decay, and hold time',
      subtitleAr: 'قياس رقمي وتناظري بدقة ±0.5% لتوثيق ثبات التفريغ طوال مدة الاختبار',
      roleType: 'core',
      visualKey: 'sensor',
      descriptionEn:
        'Temperature-compensated stainless diaphragm piezoresistive transducer feeds live chamber vacuum (mbar / kPa / inHg) to the controller, verifying zero lid gasket leak during the hold countdown.',
      descriptionAr:
        'محول ضغط بيزومقاوم معوّض حرارياً بغشاء فولاذ مقاوم للصدأ ينقل قيمة التفريغ الحقيقية لحظياً إلى لوحة التحكم لضمان استقرار الاختبار وعدم تسرب غطاء الجهاز.',
      informationSections: [
        {
          id: 'calibration',
          titleEn: 'NIST-Traceable Vacuum Calibration',
          titleAr: 'المعايرة الدورية لحساس التفريغ',
          contentEn:
            'Calibrated annually against a reference digital manometer across 3 vacuum points (−250, −500, −800 mbar) to satisfy FDA/ISO 17025 packaging IQ/OQ/PQ.',
          contentAr:
            'يُعاير سنوياً في ثلاث نقاط سالبة مطابقة لمتطلبات المصادقة التشغيلية OQ/PQ ومواصفات الأيزو 17025.',
        },
      ],
      specifications: [
        { keyEn: 'Sensor Accuracy', keyAr: 'دقة حساس التفريغ', valueEn: '± 0.5% full scale (±2 mbar)', valueAr: '± 0.5% (±2 مليبار)' },
      ],
    },
    {
      id: 'vlt_immersion_lid_valve',
      nameEn: 'Perforated Hold-Down Plate & Controlled Venting Solenoid',
      nameAr: 'صفيحة الغمر المثقبة وصمام التنفيس التدريجي الآمن',
      subtitleEn: 'Controlled post-vacuum re-pressurization driving diagnostic dye ingress',
      subtitleAr: 'تحرير متدرج للضغط يضمن سحب الصبغة للداخل دون تحطيم الجيوب السليمة',
      roleType: 'core',
      visualKey: 'valve',
      descriptionEn:
        'Weighted perforated hold-down disk immerses buoyant blister packs evenly while a needle-throttled solenoid valve restores atmospheric pressure over 10–15 seconds so external dye rushes cleanly into compromised cavities.',
      descriptionAr:
        'صفيحة مثقبة تثبت الأشرطة الطافية تحت سطح المحلول، فيما يتحكم صمام إبرة خانق في إعادة الضغط الجوي تدريجياً لدفع الصبغة الزرقاء داخل أي جيب مثقوب.',
      informationSections: [
        {
          id: 'physics',
          titleEn: 'Why Controlled Post-Vacuum Soak Is Critical',
          titleAr: 'أهمية مرحلة النقع بعد إعادة الضغط',
          contentEn:
            'Internal air escapes during vacuum dwell; once atmospheric pressure returns, internal cavity sub-pressure sucks surrounding blue dye sharply back through even <15 µm pinholes.',
          contentAr:
            'يخرج الهواء من الثقب أثناء التفريغ، وعند عودة الضغط الجوي يتشكل تخلخل داخل الجيب يسحب الصبغة الزرقاء بقوة عبر ثقوب لا تُرى بالعين (< 15 ميكرون).',
        },
      ],
      specifications: [
        { keyEn: 'Dye Sensitivity', keyAr: 'حساسية كشف الثقوب', valueEn: 'Down to ~10–15 µm micro-channel defect', valueAr: 'كشف ثقوب دقيقة حتى 10–15 ميكرون' },
      ],
    },
    {
      id: 'vlt_touch_timer_printer',
      nameEn: 'Programmable HMI Controller & GMP Batch Receipt Printer',
      nameAr: 'وحدة البرمجة باللمس وطابعة تقارير التغليف GMP',
      subtitleEn: 'Stores up to 50 product vacuum-dwell recipes with pass/fail operator sign-off',
      subtitleAr: 'حفظ 50 برنامج فحص لمختلف الأشرطة والقوارير مع طباعة سجل الاختبار',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Digital microprocessor console stores product-specific vacuum levels, dwell timers, and soak intervals with password-protected recipe lock and thermal/Ethernet GMP batch printout.',
      descriptionAr:
        'شاشة رقمية تحفظ وصفات التفريغ والزمن لكل مستحضر صيدلاني مع حماية بكلمة مرور وطباعة إيصال GMP المرفق بدوسيه التشغيلة.',
      informationSections: [
        {
          id: 'compliance',
          titleEn: 'Compendial Reference Standards',
          titleAr: 'المراجع الدستورية المعتمدة',
          contentEn:
            'Fully aligns with ASTM D3078 (Bubble Emission), ASTM D4991 (Rigid Containers), and USP <1207> Package Integrity Evaluation probabilistic dye ingress protocols.',
          contentAr:
            'يطابق بالكامل مواصفات ASTM D3078 و ASTM D4991 والفصل الدستوري USP <1207> لتقييم سلامة التغليف الدوائي.',
        },
      ],
      specifications: [
        { keyEn: 'Timer Range', keyAr: 'مجال المؤقت', valueEn: '1 – 9999 s (Dwell & Soak dual timers)', valueAr: '1 إلى 9999 ثانية (تخلخل + نقع)' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_vlt_chamber', x: 0.36, y: 0.38, componentId: 'vlt_acrylic_chamber', labelEn: 'Acrylic Vacuum Jar', labelAr: 'حوض التفريغ الأكريليكي', roleType: 'core' },
    { id: 'hs_vlt_pump', x: 0.72, y: 0.70, componentId: 'vlt_vacuum_pump_manifold', labelEn: 'Oil-Free Vacuum Pump', labelAr: 'مضخة التفريغ الجافة', roleType: 'core' },
    { id: 'hs_vlt_sensor', x: 0.72, y: 0.34, componentId: 'vlt_piezo_pressure_sensor', labelEn: 'Vacuum Gauge/Sensor', labelAr: 'مقياس وحساس التفريغ', roleType: 'core' },
    { id: 'hs_vlt_plate', x: 0.36, y: 0.56, componentId: 'vlt_immersion_lid_valve', labelEn: 'Immersion Plate & Vent', labelAr: 'صفيحة الغمر والتنفيس', roleType: 'core' },
    { id: 'hs_vlt_ctrl', x: 0.58, y: 0.78, componentId: 'vlt_touch_timer_printer', labelEn: 'HMI & Timer Controller', labelAr: 'لوحة التحكم والمؤقت', roleType: 'optional_config' },
  ],
};

export const PHYSICAL_AUXILIARY_INSTRUMENTS: Instrument[] = [
  GENERIC_WEIGHT_VARIATION_BALANCE_DATA,
  GENERIC_MEDIA_DEGASSER_DATA,
  GENERIC_POLARIMETER_DATA,
  GENERIC_TAPPED_DENSITY_SIEVE_DATA,
  GENERIC_VACUUM_LEAK_TESTER_DATA,
];
