import { Instrument } from '../types/models';

/**
 * ============================================================================
 * 1. ICH Q1A(R2) MULTI-ZONE CLIMATIC STABILITY CHAMBER (25°C/60% RH | 40°C/75% RH)
 * ============================================================================
 * Standard Pharmacopeial & International References:
 * - ICH Q1A(R2) Stability Testing of New Drug Substances and Products
 * - USP <1150> Pharmaceutical Stability
 * - WHO Technical Report Series No. 1010, Annex 10 (Climatic Zones I–IVb)
 * - FDA 21 CFR Part 11 / EU Annex 11 Electronic Audit Trail Records
 */
export const GENERIC_ICH_CLIMATIC_CHAMBER_DATA: Instrument = {
  id: 'generic_ich_climatic_chamber',
  nameEn: 'ICH Q1A(R2) Climatic Stability Chamber (Temp & Humidity)',
  nameAr: 'مقصورة الثبات المناخي الدوائية (ICH Q1A Stability Chamber — الحرارة والرطوبة)',
  techniqueEn: 'Controlled Isothermal & Isohumidity Climatic Storage (Long-Term, Intermediate & Accelerated)',
  techniqueAr: 'التخزين المناخي المضبوط للحرارة والرطوبة النسبية (الثبات طويل الأمد، المتوسط، والمسرّع)',
  taglineEn: '25°C/60% RH • 30°C/65% RH • 40°C/75% RH • ±0.2 °C / ±1.5% RH • ICH Q1A(R2) & USP <1150> Compliant',
  taglineAr: 'شروط 25°C/60% و 40°C/75% • ثبات ±0.2 °C و ±1.5% RH • مطابق لـ ICH Q1A(R2) و USP <1150>',
  descriptionEn:
    'A validated reach-in pharmaceutical climatic stability chamber engineered strictly around ICH Q1A(R2), WHO Zone IVb (30°C/75% RH), and USP <1150> protocols for establishing drug substance re-test periods and finished dosage form shelf-life. Combining an electropolished AISI 316L stainless steel inner liner, horizontal laminar airflow plenum, deionized-water ultrasonic/steam humidification, and variable-capacity wet-bulb cooling, the chamber sustains continuous multi-year operation at 25°C/60% RH (Long-Term), 30°C/65% RH (Intermediate), or 40°C/75% RH (Accelerated) with < ±0.5 °C and < ±2.0% RH spatial uniformity across all loaded shelves and full 21 CFR Part 11 audit logging.',
  descriptionAr:
    'مقصورة ثبات مناخية دوائية معتمدة مصممة وفق الدليل الدولي ICH Q1A(R2) ومعايير منظمة الصحة العالمية للمناطق المناخية (Zone I–IVb) ودستور الأدوية USP <1150> لتحديد فترة الصلاحية ومسارات التفكك الكيميائي والفيزيائي للمواد الفعالة والمستحضرات النهائية. تجمع الحجرة بين بطانة داخلية من الفولاذ 316L المصقول، ونظام تدفق هواء صفحي أفقي يضمن تجانساً حرارياً (< ±0.5 °C) ورطوبياً (< ±2.0% RH) في جميع الأرفف المحملة، وتوليد بخار رطوبة خالٍ من الأملاح بماء منزوع الأيونات مع توثيق إلكتروني دائم وفق 21 CFR Part 11.',
  workflowStepsEn: [
    'IQ/OQ/PQ 9-Point Spatial Mapping: Before placing stability batches, execute empty and loaded 24-hour 9- or 15-point NIST thermal/RH mapping verifying spatial variance stays within ±2.0 °C and ±5.0% RH limits per WHO/ICH guidelines.',
    'Deionized Feedwater Supply Check (< 5 µS/cm): Connect the chamber humidifier reservoir to Type II deionized water (< 5 µS/cm) to avoid mineral scale accumulation on piezoelectric transducers or white dust on primary packaging.',
    'ICH Condition Programming & Alarm Limits: Set target profile (e.g., 40.0 °C / 75.0% RH Accelerated or 25.0 °C / 60.0% RH Long-Term) with narrow Excursion Alert bands (±1.5 °C / ±4.0% RH) routed to SMS/SCADA.',
    'Perforated Shelf Loading (< 70% Area Coverage): Distribute blister packs, HDPE bottles, and glass vials evenly on perforated 316L wire shelves leaving ≥ 50 mm wall gap so horizontal laminar airflow is never blocked.',
    'Scheduled Pull-Point Execution (T0, 1M, 3M, 6M, 9M, 12M, 24M, 36M): Minimize door-open duration (< 45 s) using the heated inner glass inspection door; log pull timestamps inside the validated stability inventory matrix.',
    'Annual Metrology Calibration & Descaling: Perform 3-point in-situ calibration of the Pt100 and capacitive RH probe against a traceable chilled-mirror hygrometer and sanitize the humidifier water basin monthly.',
  ],
  workflowStepsAr: [
    'التخطيط الحراري والرطوبي المسبق (9/15-Point OQ/PQ Mapping): توزيع حساسات مرجعية متعقبة لمدة 24 ساعة في المقصورة الفارغة والمحملة للتأكد من أن الفارق المكاني لا يتجاوز ±2.0 °C و ±5.0% RH.',
    'تغذية نظام الترطيب بماء منزوع الأيونات (< 5 µS/cm): ربط خزان الرطوبة بماء نقي لتفادي ترسب الأملاح والكلس على المولد فوق الصوتي أو تطاير غبار أبيض على العبوات الدوائية.',
    'برمجة الظروف القياسية وحدود الإنذار (ICH Profile): ضبط الشروط المطلوبة (مثل 40°C / 75% RH للثبات المسرّع أو 25°C / 60% RH لطويل الأمد) مع حدود إنذار مبكر مربوطة بنظام المراقبة المستمر.',
    'الترتيب العلمي للعينات على الأرفف المثقبة: توزيع الأشرطة والعبوات دون تكديس (< 70% من مساحة الرف) وترك فراغ 5 سم عن الجدران لضمان دوران الهواء الصفحي حول كل عينة.',
    'سحب العينات وفق الجدول الزمني (Pull Points): تقليل زمن فتح الباب لأقل من 45 ثانية بالاعتماد على الباب الزجاجي الداخلي المسخّن قبل السحب لتفادي أي انحراف مناخي (Excursion).',
    'المعايرة الدورية والتعقيم: معايرة مجس Pt100 ومستشعر الرطوبة سنوياً بمقياس نقطة الندى المرجعي (Chilled Mirror) وتنظيف حوض البخار شهرياً لمنع النمو الميكروبي.',
  ],
  components: [
    {
      id: 'stb_ich_316l_inner_liner',
      nameEn: 'Seamless AISI 316L Stainless Inner Chamber & CFC-Free PU Insulation',
      nameAr: 'الحجرة الداخلية من فولاذ AISI 316L المصقول والعزل الحراري عالي الكثافة',
      subtitleEn: 'Vapor-tight TIG-welded basin resisting decades of continuous 75%–85% RH condensation without pitting',
      subtitleAr: 'بطانة ملحومة محكمة ضد البخار تقاوم عقوداً من الرطوبة المستمرة دون صدأ نقطي أو ارتشاح مواد',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A vapor-sealed interior cabinet constructed from heavy-gauge AISI 316L stainless steel with radiused coved corners and double-folded door returns, surrounded by 80 mm high-density CFC-free polyurethane foam. Unlike lower-grade 304 steel or painted aluminum that corrodes and sheds rust flakes under 40 °C / 75% RH accelerated humid heat or trace HCl/acetic acid off-gassing from PVC blisters, molybdenum-alloyed 316L remains passive and chemically non-adsorptive.',
      descriptionAr:
        'حجرة داخلية محكمة الإغلاق ضد تسرب البخار مصنوعة من فولاذ AISI 316L المقاوم للأحماض والرطوبة العالية مع زوايا دائرية ملساء وعزل رغوي بسماكة 80 مم. وبخلاف الفولاذ العادي 304 الذي يصدأ تحت ظروف 40°C / 75% RH أو أبخرة التغليف الدوائي، يحافظ فولاذ 316L الغني بالموليبدينوم على سطح خامل ونظيف تماماً.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Electropolished AISI 316L Liner & Closed-Cell Polyurethane Foam Jacket',
          titleAr: 'فولاذ AISI 316L مصقول كهربائياً وعزل بولي يوريثان مغلق الخلايا',
          contentEn:
            'Inner Liner: 1.5 mm AISI 316L (EN 1.4404) stainless steel with continuous TIG vapor-tight seam welds preventing moisture permeation into the outer 80 mm closed-cell polyurethane insulation core (thermal conductivity λ = 0.022 W/m·K).',
          contentAr:
            'البطانة الداخلية: فولاذ 316L بسماكة 1.5 مم بلحام TIG كتيم يمنع نفاذ بخار الماء نحو طبقة العزل الحراري (80 مم) ذات الموصلية المنخفضة.',
        },
      ],
      specifications: [
        { keyEn: 'Internal Chamber Volume', keyAr: 'الحجم الداخلي للمقصورة', valueEn: '400 – 1,050 Liters (5–8 adjustable tiers)', valueAr: '400 – 1,050 لتر (5–8 أرفف قابلة للتعديل)' },
        { keyEn: 'Thermal Bridge Prevention', keyAr: 'كفاءة العزل ضد الجسور الحرارية', valueEn: '80 mm PU foam + heated door perimeter frame', valueAr: 'عزل 80 مم مع إطار باب مسخّن لمنع التكاثف' },
      ],
    },
    {
      id: 'stb_ich_ultrasonic_steam_humidifier',
      nameEn: 'Deionized Ultrasonic / Micro-Steam Humidifier & PTFE Vapor Nozzle',
      nameAr: 'مولد الرطوبة النقية فوق الصوتي / البخاري وحاقن البخار PTFE',
      subtitleEn: 'Injects droplet-free cold mist or sterile vapor yielding rapid post-door-open RH recovery',
      subtitleAr: 'يحقن ضباباً مجهرياً خالياً من القطرات والأملاح لتحقيق استقرار رطوبي سريع بعد فتح الباب',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'A dedicated self-draining stainless steel humidification generator employing high-frequency ceramic piezoelectric misting discs (1.7 MHz) or clean steam boiler injection paired with a PTFE vapor dispersion manifold. Using pure deionized water prevents ionic salt scale while producing microscopic < 5 µm droplets that flash-evaporate inside the air plenum before touching drug packaging—guaranteeing zero liquid water spotting on cartons or labels.',
      descriptionAr:
        'وحدة ترطيب آلية من الفولاذ المقاوم للصدأ تعمل بأقراص سيراميكية عالية التردد (1.7 MHz) أو غلاية بخار دقيقة لتوليد رطوبة بقطرات أدق من 5 ميكرون تتبخر فورياً داخل مجرى الهواء دون أن تلامس العينات مباشرة، مع تصريف وتجديد تلقائي للماء لمنع التلوث الحيوي.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Piezoceramic BaTiO₃ Transducer, 316L Reservoir & Inert PTFE Vapor Diffuser',
          titleAr: 'محول سيراميكي BaTiO₃، خزان 316L، وموزع بخار خامل من PTFE',
          contentEn:
            'Generator Hardware: Titanium/ceramic-coated ultrasonic nebulizer heads inside an electropolished 316L quick-drain basin equipped with UV-C sanitation and PTFE vapor delivery conduit.',
          contentAr:
            'مكونات المولد: أقراص سيراميكية مطلية بالتيتانيوم داخل حوض 316L سريع التصريف مزود بموزع بخار من التيفلون PTFE مقاوم للترسبات.',
        },
      ],
      specifications: [
        { keyEn: 'Humidity Control Range', keyAr: 'مجال التحكم بالرطوبة النسبية', valueEn: '15% to 90% RH (ICH 60%, 65%, 75% continuous)', valueAr: '15% إلى 90% RH (تشغيل مستمر عند 60/65/75%)' },
        { keyEn: 'RH Recovery After 30s Open', keyAr: 'زمن استعادة الرطوبة بعد فتح الباب', valueEn: '< 4.5 minutes back into ±2% RH band', valueAr: 'أقل من 4.5 دقائق للعودة إلى ±2% RH' },
      ],
    },
    {
      id: 'stb_ich_capacitive_rh_pt100',
      nameEn: 'NIST-Traceable Capacitive RH Sensor & Class AA Pt100 Probe',
      nameAr: 'مستشعر الرطوبة السعوي الدقيق ومجس الحرارة البلاتيني Pt100 Class AA',
      subtitleEn: 'Drift-resistant thin-film polymer dielectric + 4-wire RTD protected behind sintered PTFE filter',
      subtitleAr: 'مجس سعوي فائق الثبات مع حساس بلاتيني رباعي الأسلاك محمي بفلتر PTFE متلبد',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The primary closed-loop feedback assembly positioned directly in the return airstream. A laser-trimmed thin-film hygroscopic polymer capacitor tracks dielectric constant changes linearly from 0–100% RH with negligible hysteresis (< 0.8% RH), paired with a 4-wire Class AA Pt100 RTD calibrated against NIST/ISO 17025 standards. A porous sintered PTFE cap shields the active film from airborne tablet dust or volatile excipient vapors.',
      descriptionAr:
        'وحدة القياس المرجعية المثبتة في مسار الهواء العائد؛ تجمع بين مكثف بوليمري رقيق عالي الخطية يقيس الرطوبة النسبية بتباطؤ مهمل (< 0.8% RH) ومقاوم بلاتيني رباعي الأسلاك Pt100 بدقة ±0.1 °C، محميين بغطاء تيفلون مسامي متلبد يمنع ترسب غبار الأقراص والأبخرة على سطح الحساس.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Porous Sintered PTFE Sensor Guard, Polyimide Capacitor & 316L RTD Sheath',
          titleAr: 'غطاء PTFE مسامي متلبد، مكثف بوليميد، وغمد فولاذي 316L',
          contentEn:
            'Sensing Filter: 5 µm hydrophobic sintered PTFE breather guard blocking liquid splash and dust while passing water vapor rapidly; paired with gold-electrode capacitive element and laser-welded 316L Pt100 tube.',
          contentAr:
            'مرشح الحماية: فلتر PTFE مسامي (5 ميكرون) يمنع دخول الغبار والرذاذ ويسمح بمرور بخار الماء بحرية نحو أقطاب المكثف الذهبية ومجس Pt100.',
        },
      ],
      specifications: [
        { keyEn: 'Temperature Accuracy / Stability', keyAr: 'دقة وثبات درجة الحرارة', valueEn: '± 0.1 °C temporal / ± 0.5 °C spatial', valueAr: '± 0.1 °C زمنياً و ± 0.5 °C مكانياً' },
        { keyEn: 'Relative Humidity Accuracy', keyAr: 'دقة قياس الرطوبة النسبية', valueEn: '± 1.5% RH temporal / ± 2.0% RH spatial', valueAr: '± 1.5% RH زمنياً و ± 2.0% RH مكانياً' },
      ],
    },
    {
      id: 'stb_ich_laminar_plenum_fan',
      nameEn: 'Horizontal Laminar Cross-Flow Air Plenum & ECM Fan Bank',
      nameAr: 'مجرى الهواء الصفحي الأفقي ومراوح التدوير متغيرة السرعة (ECM Plenum)',
      subtitleEn: 'Delivers uniform gentle cross-shelf airflow eliminating hot corners and stratified moisture',
      subtitleAr: 'يوزع الهواء بالتساوي أفقياً عبر جميع الأرفف لإلغاء البؤر الساخنة والتدرج الرطوبي',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'Rather than a single roof fan that creates turbulent dead zones behind loaded boxes, a full-height rear perforated stainless plenum draws chamber air past the heating, cooling, and humidifier coils before discharging balanced horizontal laminar jets across every shelf tier simultaneously—maintaining identical kinetics at top, middle, and bottom sample racks.',
      descriptionAr:
        'جدار خلفي مزدوج مثقّب يغطي كامل ارتفاع الحجرة ويعمل بالتكامل مع مراوح ECM هادئة؛ حيث يمرر الهواء عبر ملفات التكييف والترطيب ثم يوزعه بانتظام أفقي متماثل عبر كل رف من الأرفف، مما يمنع تفاوت حرارة الرف العلوي عن السفلي أثناء اختبارات التحقق PQ.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Perforated AISI 316L Baffle Wall & Sealed Brushless ECM Impellers',
          titleAr: 'جدار توزيع هواء 316L مثقّب ومراوح ECM عديمة الفحمات معزولة',
          contentEn:
            'Baffle & Fans: Precision CNC-perforated 316L rear plenum diffuser coupled with IP67 moisture-sealed Electronically Commutated Motor (ECM) blowers delivering 75% lower waste heat than AC shaded-pole fans.',
          contentAr:
            'الموزع والمراوح: صفيحة 316L مثقبة هندسياً بالتدريج مع محركات ECM معزولة IP67 لا تضيف حرارة طفيلية إلى الحجرة.',
        },
      ],
      specifications: [
        { keyEn: 'Airflow Homogeneity Velocity', keyAr: 'انتظام سرعة تدفق الهواء', valueEn: '0.4 – 0.8 m/s balanced horizontal cross-flow', valueAr: '0.4 إلى 0.8 م/ث بتدفق أفقي متوازن' },
        { keyEn: 'ICH Spatial Mapping Compliance', keyAr: 'تطابق التخطيط المكاني ICH', valueEn: '< ±0.5 °C & < ±2.0% RH (Exceeds ±2 °C/±5% RH)', valueAr: 'تجانس < ±0.5 °C و < ±2.0% RH' },
      ],
    },
    {
      id: 'stb_ich_cascade_refrigeration',
      nameEn: 'Variable-Speed Cooling & Epoxy-Coated Dehumidifying Evaporator Coil',
      nameAr: 'وحدة التبريد متغيرة السعة وملف التكثيف المعالج لإزالة الرطوبة',
      subtitleEn: 'Continuous frost-free proportional cooling enables 25°C/60% RH and low-RH Zone II conditions year-round',
      subtitleAr: 'تبريد تناسبي مستمر خالٍ من الصقيع لتحقيق شروط 25°C/60% RH والتجفيف الدقيق صيفاً وشتاءً',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'Because ambient laboratory air often exceeds 60% RH or warms above 24 °C, cooling and cold-surface dehumidification are essential even for 25 °C chambers. A low-GWP R449A/R134a inverter compressor feeds an epoxy-protected copper-tube/aluminum-fin evaporator coil that simultaneously trims excess moisture and offsets internal fan heat without compressor short-cycling.',
      descriptionAr:
        'تحتاج حجرة الثبات إلى تبريد مستمر وتجفيف هوائي دقيق حتى عند العمل عند 25 °C للتغلب على رطوبة المختبر وحرارة المراوح. تعمل وحدة الضاغط العاكس بمبرد صديق للبيئة R449A مع ملف تبخير مطلي بالإيبوكسي لإزالة الرطوبة الزائدة دون تجمد أو تآكل.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Epoxy-Phenolic Coated Copper/Aluminum Evaporator & Braided SS Refrigerant Lines',
          titleAr: 'ملف نحاس/ألمنيوم مطلي بالإيبوكسي-فينوليك لمنع التآكل في الوسط الرطب',
          contentEn:
            'Heat Exchanger: Seamless Copper tubes expanded into hydrophilic epoxy-phenolic coated aluminum fins (resisting continuous condensate film corrosion and microbial slime) connected to a variable-capacity compressor.',
          contentAr:
            'المبادل الحراري: أنابيب نحاسية متصلة بزعانف ألمنيوم مطلية بالإيبوكسي الفينولي المقاوم لتآكل التكثف المستمر.',
        },
      ],
      specifications: [
        { keyEn: 'Working Temp Window', keyAr: 'مجال درجات الحرارة التشغيلية', valueEn: '+5.0 °C to +65.0 °C (All ICH Q1A Zones)', valueAr: '+5.0 °C إلى +65.0 °C (كافة المناطق المناخية)' },
        { keyEn: 'Refrigerant Type', keyAr: 'نوع وسيط التبريد', valueEn: 'Zero-ODP / Low-GWP R449A or R290', valueAr: 'مبرد R449A أو R290 صديق لطبقة الأوزون' },
      ],
    },
    {
      id: 'stb_ich_glass_door_scada',
      nameEn: 'Heated Anti-Fog Glass Viewing Door & 21 CFR Part 11 SCADA Controller',
      nameAr: 'الباب الزجاجي المسخّن مانع الضباب ووحدة التحكم الموثقة (21 CFR Part 11)',
      subtitleEn: 'Permits visual sample inspection without opening inner seal while logging tamper-proof audit trails',
      subtitleAr: 'يسمح بفحص العينات بصرياً دون فتح الحجرة ويوثق جميع القياسات بسجل تدقيق مشفّر',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'A dual-door architecture featuring an insulated stainless outer door plus an inner low-emissivity electrically warmed glass viewing door sealed with twin compression silicone gaskets. Operators visually inspect sample shelves without breaching climatic equilibrium, while the embedded 21 CFR Part 11 PID controller logs temperature, RH, and door-open events continuously to local and network SCADA servers with SMS escalation.',
      descriptionAr:
        'تصميم مزدوج الأبواب يضم باباً خارجياً معزولاً وباباً داخلياً من الزجاج المقسى المسخّن حرارياً لمنع تكثف الضباب عليه، مما يتيح معاينة العينات دون الإخلال بالرطوبة أو الحرارة. ترتبط الواجهة بوحدة تحكم متوافقة مع FDA 21 CFR Part 11 تسجل الحرارة والرطوبة وفتحات الباب لحظياً.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'ITO-Heated Low-E Tempered Glass, Platinum-Cured Silicone Gasket & Touch HMI',
          titleAr: 'زجاج مقسى مسخّن بطبقة ITO، حشوة سيليكون طبي، وشاشة تحكم صناعية',
          contentEn:
            'Inner Door & Seal: Toughened borosilicate/low-E glass heated subtly by an Indium Tin Oxide (ITO) film to prevent condensation at 40 °C / 75% RH; sealed via peroxide-free platinum-cured silicone compression profile.',
          contentAr:
            'الزجاج والختم: زجاج مقسى مسخّن بطبقة موصلة شفافة لمنع الضباب عند 75% RH، مع حشوة إغلاق من السيليكون المعالج بالبلاتين الخالي من الأبخرة.',
        },
      ],
      specifications: [
        { keyEn: 'Audit Trail & Alarms', keyAr: 'نظام الإنذار وسلامة البيانات', valueEn: '21 CFR Part 11 Logs + Relay/SMS + UPS Backup', valueAr: 'توثيق 21 CFR Part 11 + إنذار SMS + بطارية طوارئ' },
        { keyEn: 'Door-Open Sensor Cutout', keyAr: 'حساس إيقاف المراوح عند الفتح', valueEn: 'Auto-pauses plenum fan & logs pull timestamp', valueAr: 'يوقف المراوح آلياً ويسجل زمن فتح الباب' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_ich_liner', x: 0.44, y: 0.48, componentId: 'stb_ich_316l_inner_liner', labelEn: '316L Seamless Liner', labelAr: 'البطانة الفولاذية 316L', roleType: 'core' },
    { id: 'hs_ich_humid', x: 0.80, y: 0.72, componentId: 'stb_ich_ultrasonic_steam_humidifier', labelEn: 'Ultrasonic/Steam Unit', labelAr: 'مولد الرطوبة النقية', roleType: 'core' },
    { id: 'hs_ich_sensor', x: 0.56, y: 0.34, componentId: 'stb_ich_capacitive_rh_pt100', labelEn: 'RH & Pt100 Probes', labelAr: 'حساس الرطوبة و Pt100', roleType: 'core' },
    { id: 'hs_ich_plenum', x: 0.48, y: 0.30, componentId: 'stb_ich_laminar_plenum_fan', labelEn: 'Laminar Air Plenum', labelAr: 'مجرى الهواء الصفحي', roleType: 'core' },
    { id: 'hs_ich_cool', x: 0.30, y: 0.82, componentId: 'stb_ich_cascade_refrigeration', labelEn: 'Cascade Cooling Coil', labelAr: 'وحدة التبريد والتجفيف', roleType: 'core' },
    { id: 'hs_ich_door', x: 0.24, y: 0.26, componentId: 'stb_ich_glass_door_scada', labelEn: 'Heated Door & SCADA', labelAr: 'الباب المسخن و SCADA', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Elevated Spatial RH Variance (> ±5% RH) or Hot Spots During Full Shelf Load',
      faultNameAr: 'تفاوت مكاني في الرطوبة أو الحرارة (> ±5% RH) بعد تحميل الأرفف بالكامل',
      rootCauseEn: 'Cardboard secondary cartons stacked densely edge-to-edge (> 80% shelf surface area), blocking vertical and horizontal return air slots along the rear plenum.',
      rootCauseAr: 'تكديس العلب الكرتونية بتلاصق كامل (> 80% من مساحة الرف) مما سد فتحات تمرير الهواء الصفحي نحو الجدار الخلفي.',
      analyticalImpactEn: 'Samples in center racks experience higher local thermal accumulation or lower humidity, causing invalid Arrhenius kinetic comparisons.',
      analyticalImpactAr: 'تعرض العينات المركزية لحرارة أعلى أو رطوبة مغايرة للظروف المعتمدة، مما يطعن في مصداقية دراسة الثبات.',
      correctiveActionEn: 'Repack cartons onto open perforated 316L trays leaving ≥ 30% open grid clearance and ≥ 50 mm from chamber walls; re-verify OQ/PQ mapping.',
      correctiveActionAr: 'إعادة توزيع العينات مع ترك ≥ 30% فراغات تهوية على الأرفف و 5 سم عن الجدران وإعادة التحقق المكاني.',
    },
    {
      faultNameEn: 'Ultrasonic Piezo Scaling & "White Mineral Dust" Deposited on Drug Packs',
      faultNameAr: 'تكلّس مولد الرطوبة وتراكم غبار أبيض ملحي على العبوات الدوائية',
      rootCauseEn: 'Humidifier reservoir fed with municipal tap water (> 150 ppm TDS) instead of < 5 µS/cm Type II deionized water; calcium salts atomized with mist droplets.',
      rootCauseAr: 'تغذية خزان الترطيب بماء الصنبور أو ماء غير منقى؛ مما أدى لتطاير أملاح الكالسيوم والمغنيسيوم مع الضباب وتكلس القرص السيراميكي.',
      analyticalImpactEn: 'Obstructs mist output (chamber drifts dry below 60% RH) and contaminates sample exteriors and capacitive RH sensor membranes.',
      analyticalImpactAr: 'ضعف قدرة الترطيب وهبوط الرطوبة دون الحد الدستوري وتلوث الأسطح وحساس الرطوبة السعوي.',
      correctiveActionEn: 'Drain and descale ultrasonic transducer basin gently with 5% citric acid, inspect/replace ceramic disc if etched, and connect strictly to < 5 µS/cm DI water.',
      correctiveActionAr: 'تصريف وتنظيف الحوض بحامض الستريك 5% واستبدال قرص المولد إذا تآكل، وربطه حصراً بمصدر ماء منزوع الأيونات (< 5 µS/cm).',
    },
    {
      faultNameEn: 'Capacitive RH Sensor Positive Drift (+4% to +10% RH) After Outgassing Vial Leak',
      faultNameAr: 'انحراف إيجابي كاذب في قراءة الرطوبة (+4% إلى +10%) بعد تسرب عينة مذيب أو حمض',
      rootCauseEn: 'Leaking liquid vial released volatile ethanol, acetic acid, or essential oils absorbed into the hygroscopic polymer dielectric, shifting capacitance falsely upward.',
      rootCauseAr: 'انكسار أو تسرب قارورة تحتوي على مذيبات متطايرة أو أحماض امتصها بوليمر حساس الرطوبة فزادت سعته الكهربائية كاذباً.',
      analyticalImpactEn: 'Controller believes chamber is over-humidified and actively dehumidifies true moisture down to 60–65% RH while displaying 75% RH!',
      analyticalImpactAr: 'يقوم الجهاز بتجفيف الحجرة فعلياً إلى 60% بينما الشاشة تعرض 75% RH، مما يفسد ثبات التجمعات الجارية.',
      correctiveActionEn: 'Clean chamber interior, bake/recondition capacitive sensor per manufacturer protocol (or replace sensor module), and calibrate against chilled-mirror reference.',
      correctiveActionAr: 'تهوية وتنظيف الحجرة، وتجديد/تبديل مجس الرطوبة المتأثر بالأبخرة، ومعايرته أمام مقياس نقطة الندى المرجعي.',
    },
    {
      faultNameEn: 'Condensation Pooling on Ceiling & Dripping Onto Top Shelf Blisters at 40°C/75% RH',
      faultNameAr: 'تكاثف قطرات الماء على السقف العلوي وتساقطها على عينات الرف الأول عند 40°C / 75% RH',
      rootCauseEn: 'Chamber roof frame heater disabled, top door silicone gasket pinched/leaking cool laboratory air (21 °C), or ambient HVAC room cooled below chamber dew point (~34.6 °C).',
      rootCauseAr: 'تلف سخان الإطار العلوي أو تسرب هواء الغرفة البارد عبر حشوة الباب مما خفّض حرارة السقف دون نقطة الندى (~34.6 °C عند 40°C/75% RH).',
      analyticalImpactEn: 'Soaks paperboard labels, corrodes aluminum foil blisters, and promotes localized microbial mold contamination.',
      analyticalImpactAr: 'تلف الملصقات والعبوات الورقية وخطر التلوث الميكروبي أو تسرب الرطوبة الموضعي داخل الأشرطة.',
      correctiveActionEn: 'Inspect silicone door gasket integrity with paper-strip test, verify perimeter frame heater current, and raise roof heating trim +1 °C above chamber setpoint.',
      correctiveActionAr: 'فحص إحكام حشوة السيليكون للباب والتأكد من عمل سخان الإطار العلوي لمنع تكون بؤر باردة دون نقطة الندى.',
    },
    {
      faultNameEn: 'Repeated RH Undershoot Alarms Following High-Frequency Analytical Sample Pulls',
      faultNameAr: 'تكرار إنذارات هبوط الرطوبة بعد جولات سحب العينات الدورية',
      rootCauseEn: 'Outer and inner doors propped open > 3 minutes while analysts hunted for sample boxes in disorganized trays during busy monthly pull dates.',
      rootCauseAr: 'إبقاء الباب مفتوحاً لأكثر من 3 دقائق أثناء البحث عن العينات غير المفهرسة في أيام السحب الشهرية المزدحمة.',
      analyticalImpactEn: 'Triggers FDA 21 CFR Part 11 Excursion Deviation Investigations requiring QA impact assessment on every active study.',
      analyticalImpactAr: 'توليد تقارير انحراف رسمية (OOT/Excursion Deviation) تتطلب تحقيقات جودة واسعة.',
      correctiveActionEn: 'Pre-stage tray maps and barcoded shelf locations prior to opening, utilize heated glass viewing window to locate racks, and limit door openings to < 30 seconds.',
      correctiveActionAr: 'تحديد موقع العينات مسبقاً بالباركود والنظر عبر الباب الزجاجي المسخن قبل الفتح، وحصر مدة فتح الباب بأقل من 30 ثانية.',
    },
  ],
};

/**
 * ============================================================================
 * 2. ICH Q1B PHOTOSTABILITY TEST CHAMBER (NEAR-UV 320–400nm & VISIBLE LIGHT)
 * ============================================================================
 * Standard Pharmacopeial & International References:
 * - ICH Q1B Photostability Testing of New Drug Substances and New Products (Option 2)
 * - USP <1150> Pharmaceutical Stability (Photostability Qualification)
 * - ISO 10977 / CIE D65 Daylight Illumination Standard
 * - Ph. Eur. Light-Sensitive Substance Monograph Testing
 */
export const GENERIC_PHOTOSTABILITY_CHAMBER_DATA: Instrument = {
  id: 'generic_photostability_chamber',
  nameEn: 'ICH Q1B Photostability Test Chamber (UV-A & Visible Light)',
  nameAr: 'مقصورة اختبارات الثبات الضوئي الدوائية (ICH Q1B Photostability Chamber)',
  techniqueEn: 'Calibrated Near-UV (320–400 nm) & Cool-White Visible Exposure with Quinine Actinometry',
  techniqueAr: 'التعريض الضوئي المعاير بالأشعة فوق البنفسجية القريبة (UV-A) والضوء المرئي الأبيض مع التحقق الأكتينومتري',
  taglineEn: '≥ 1.2M lux·h Visible + ≥ 200 W·h/m² Near-UV • Real-Time Radiometer & 25 °C Cooling • ICH Q1B Option 2',
  taglineAr: '≥ 1.2 مليون لوكس·ساعة مرئي + ≥ 200 واط·ساعة/م² UV-A • راديومتر حي وتبريد 25°C • مطابق لـ ICH Q1B',
  descriptionEn:
    'A dedicated ICH Q1B Option 2 compliant photostability cabinet engineered to evaluate intrinsic photolytic degradation of active pharmaceutical ingredients (APIs), immediate-release tablets, and light-protective primary packaging (amber glass vs. clear vials). Combining independent Cool White fluorescent (400–700 nm, D65/ISO 10977) and Near-UV fluorescent (320–400 nm, peaking around 350–365 nm) lamp banks inside a mirror-polished anodized aluminum chamber with integrated NIST-traceable lux/UV-A radiometers and active 25.0 ± 1.0 °C cooling, the system delivers the mandatory ≥ 1.2 million lux·hours visible and ≥ 200 watt·hours/m² UV-A doses automatically while protecting dark control foils from lamp heating.',
  descriptionAr:
    'مقصورة ثبات ضوئي متخصصة وفق الخيار الثاني من الدليل الدولي ICH Q1B لتقييم حساسية المواد الفعالة والمستحضرات الدوائية والتغليف الوقائي (مثل الزجاج الكهرماني والأشرطة المعتمة) للتحلل الضوئي. تدمج المقصورة مصابيح فلورسنت بيضاء باردة للطيف المرئي (400–700 nm) ومصابيح UV-A قريبة (320–400 nm بذروة 365 nm) داخل حجرة عاكسة من الألمنيوم المؤكسد المصقول مع حساسات قياس ضوئي فورية (Luxmeter + UV Radiometer) ونظام تبريد نشط يثبت الحرارة عند 25.0 ± 1.0 °C لعزل التحلل الحراري عن التحلل الضوئي.',
  workflowStepsEn: [
    'Quinine Chemical Actinometry Qualification (ICH Q1B): Fill matching 1 cm quartz spectrophotometer cuvettes with 2% w/v Quinine Monohydrochloride dihydrate; expose alongside wrapped dark control until ΔA₄₀₀ₙₘ ≥ 0.50 AU.',
    'Unwrapped Sample & Dark Control Placement: Spread API powder (< 3 mm thin layer) in quartz-covered dishes or line up blister/ampoule sets on the mirrored shelf next to aluminum-foil-wrapped dark controls (measuring thermal-only artifact).',
    'Set Target Integrated Light Doses (Option 2): Program visible bank to ≥ 1,200,000 lux·h and Near-UV bank to ≥ 200 W·h/m²; verify chamber cooling setpoint locks cleanly at 25.0 °C to counter lamp wattage.',
    'Automated Simultaneous Exposure & Dose Shutdown: Activate both lamp banks; integrated silicon photodiode sensors monitor cumulative W·h/m² and klux·h directly at sample elevation and extinguish lamps automatically upon reaching 100% target dose.',
    'Post-Exposure Dark Control Subtracted Assay: Inspect physical appearance (discoloration, yellowing) and transfer exposed + foil-wrapped dark controls to HPLC/UV-Vis (CH-ROOM-01) to quantify photolytic degradants.',
    'Quarterly UV Radiometer Calibration & Lamp Rotation: Verify photodiode sensors against NIST radiometric transfer meters and rotate/replace UV-A tubes every 1,500 operating hours before phosphor decay occurs.',
  ],
  workflowStepsAr: [
    'التحقق الكيميائي بأكتينومتري الكينين (ICH Q1B Quinine Actinometry): تعبئة خلايا كوارتز (1 سم) بمحلول هيدروكلوريد الكينين 2% w/v وتعريضها بجوار خلية مرجعية مغلفة بالقصدير حتى تتجاوز قراءة الامتصاص عند 400 nm قيمة ΔA ≥ 0.50 AU.',
    'ترتيب العينات المكشوفة وشاهد الظلام (Dark Control): فرد المسحوق بسماكة < 3 مم أو وضع الأمبولات والأقراص على الرف العاكس وبجانبها عينات مطابقة مغلفة برقائق الألمنيوم لقياس أثر الحرارة الصرف.',
    'ضبط الجرعة الضوئية والتبريد الحراري: برمجة الإضاءة المرئية لتحقيق ≥ 1.2 مليون لوكس·ساعة و UV-A لتحقيق ≥ 200 واط·ساعة/م² مع تثبيت حرارة المقصورة عند 25.0 °C.',
    'التعريض الآلي المغلق الحلقة: تشغيل مجموعتي المصابيح؛ حيث تراقب حساسات الراديومتر واللوكس الجرعة التراكمية على مستوى الرف وتفصل المصابيح تلقائياً بمجرد اكتمال الجرعة الدستورية.',
    'التحليل الكروماتوغرافي والمقارنة بالشاهد المعتم: فحص تغير اللون أو التفتت ثم إرسال العينات المعرّضة وشاهد الظلام إلى غرفة HPLC لكشف نواتج التفكك الضوئي بدقة.',
    'معايرة الحساسات وتبديل المصابيح: فحص معايرة الراديومتر ربع سنوياً وتبديل أنابيب UV-A كل 1,500 ساعة لتجنب تراجع شدة الفوسفور.',
  ],
  components: [
    {
      id: 'stb_photo_uva_fluorescent_bank',
      nameEn: 'Near-UV (320–400 nm) Borosilicate-Filtered Fluorescent Lamp Bank',
      nameAr: 'مجموعة مصابيح الأشعة فوق البنفسجية القريبة (Near-UV 320–400 nm)',
      subtitleEn: 'Peaks cleanly at 350–365 nm while glass envelope blocks non-solar UV-C (< 315 nm)',
      subtitleAr: 'تبث طيف UV-A قياسي بذروة 350–365 nm مع زجاج فلترة يمنع تسرب أشعة UV-C الضارة',
      roleType: 'core',
      visualKey: 'uv_lamp',
      descriptionEn:
        'An overhead array of ICH Q1B Option 2 calibrated near-UV blacklight-blue / phosphor fluorescent lamps delivering continuous spectral irradiance spanning 320 to 400 nm with maximum output between 350 and 370 nm. Specular parabolic reflectors bounce photons uniformly across the test plane so the mandatory ≥ 200 W·h/m² UV dose completes reliably within ~20–36 hours.',
      descriptionAr:
        'مجموعة مصابيح فلورسنت مخصصة لطيف UV-A وفق الخيار الثاني من ICH Q1B، تصدر إشعاعاً مركزاً بين 320 و 400 نانومتر (ذروة 350–365 nm) محصوراً داخل عاكس مكافئ لتوزيع متساوٍ يحقق الجرعة الدستورية ≥ 200 W·h/m² خلال 20–36 ساعة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Borosilicate UV-C Cutoff Envelope, Strontium-Doped Phosphor & Aluminum Reflectors',
          titleAr: 'زجاج بوروسيليكات قاطع لـ UV-C، فوسفور السترونشيوم، وعاكس ألمنيوم مصقول',
          contentEn:
            'Lamp Physics: Phosphor-coated soda/borosilicate glass tubes doped with Cerium/Europium strontium fluoroborate sharply attenuate wavelengths below 315 nm (eliminating unnatural 254 nm UV-C over-destruction) while maintaining high 365 nm quantum output.',
          contentAr:
            'الزجاج والفوسفور: أنابيب زجاجية مطلية بفوسفور السترونشيوم-يوروبيوم تقطع الموجات دون 315 nm لمنع التحلل القسري غير الواقعي، وتثبّت ذروة 365 nm بدقة.',
        },
      ],
      specifications: [
        { keyEn: 'Spectral Emission Band', keyAr: 'نطاق الطول الموجي المنبعث', valueEn: '320 – 400 nm (Peak 350 – 365 nm UV-A)', valueAr: '320 – 400 نانومتر (ذروة 350–365 nm)' },
        { keyEn: 'Mandated ICH Q1B UV Dose', keyAr: 'الجرعة الدستورية الإلزامية', valueEn: '≥ 200 W·h/m² integrated UV-A exposure', valueAr: '≥ 200 واط·ساعة/م² متكاملة' },
      ],
    },
    {
      id: 'stb_photo_d65_visible_bank',
      nameEn: 'ISO 10977 Cool-White Fluorescent Daylight Bank (400–700 nm Visible)',
      nameAr: 'مجموعة مصابيح الضوء المرئي الأبيض البارد (ISO 10977 / Cool White Visible)',
      subtitleEn: 'Simulates indoor pharmacy & window daylight illumination to ≥ 1.2 million lux·hours',
      subtitleAr: 'تحاكي إضاءة الصيدليات والنهار الطبيعي لتحقيق جرعة ≥ 1.2 مليون لوكس·ساعة',
      roleType: 'core',
      visualKey: 'lamp',
      descriptionEn:
        'A bank of high-CRI Cool White tri-phosphor fluorescent lamps matching ISO 10977 spectral distribution across 400–700 nm. Equipped with electronic high-frequency ballasts preventing 50/60 Hz flicker and mounted independently of the UV-A bank so analysts can run sequential or simultaneous visible (≥ 1.2 million lux·hours) and UV exposures.',
      descriptionAr:
        'مصفوفة مصابيح فلورسنت ثلاثية الفوسفور عالية الوضوح الطيفي مطابقة لمعيار ISO 10977 عبر الطيف المرئي (400–700 nm)، مزودة بكابحات إلكترونية عالية التردد تمنع الوميض وتتيح التشغيل المنفرد أو المتزامن مع مصابيح UV.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Tri-Phosphor Daylight Tubes & High-Frequency Dimming Electronic Ballasts',
          titleAr: 'أنابيب ثلاثية الفوسفور عالية الثبات وكوابح إلكترونية عالية التردد',
          contentEn:
            'Optics & Drive: 6500K / Cool White tri-band phosphor emitters driven by zero-ripple HF electronic ballasts minimizing tube-end dark zones and thermal heat rejection.',
          contentAr:
            'التقنية: باعثات ثلاثية الفوسفور بضبط إلكتروني يمنع التعتيم الطرفي ويقلل الانبعاث الحراري.',
        },
      ],
      specifications: [
        { keyEn: 'Mandated Visible Dose', keyAr: 'جرعة الضوء المرئي القياسية', valueEn: '≥ 1,200,000 lux·hours (ICH Q1B)', valueAr: '≥ 1,200,000 لوكس·ساعة وفق ICH Q1B' },
        { keyEn: 'Illuminance Intensity', keyAr: 'شدة الإضاءة على الرف', valueEn: '15,000 – 25,000 lux uniform shelf plane', valueAr: '15,000 – 25,000 لوكس بتجانس عالٍ' },
      ],
    },
    {
      id: 'stb_photo_radiometer_luxmeter',
      nameEn: 'Calibrated UV-A Radiometer & V(λ) Photometric Luxmeter Probes',
      nameAr: 'حساسا قياس الجرعة الضوئية المعايران (UV-A Radiometer & Luxmeter)',
      subtitleEn: 'Real-time dose integration (W·h/m² & klux·h) at sample shelf height with auto-cutoff',
      subtitleAr: 'حساب تراكمي لحظي لطاقة UV واللوكس على مستوى العينة مع إيقاف آلي عند تمام الجرعة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Precision NIST-traceable solid-state silicon carbide (SiC) UV-A radiometer and CIE V(λ) photopic-filtered photodiode placed directly at sample tray level. Because lamp intensity drops gradually with tube age and chamber temperature, time-based timers fail—live radiometric dose integration tracks every watt-hour/m² and lux-hour accurately and shuts down the lamps automatically the instant ICH Q1B criteria are reached.',
      descriptionAr:
        'زوج من الكواشف الضوئية المعايرة دولياً (كاشف كربيد السيليكون لطيف UV-A وكاشف فوتومتري بفلتر V(λ) للضوء المرئي) يثبتان على مستوى صينية العينات لتعويض شيخوخة المصابيح وحساب الجرعة المتكاملة لحظياً وإطفاء المصابيح آلياً عند بلوغ الهدف الدستوري.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'SiC UV-A Photodiode, Quartz Cosine Diffuser & V(λ) Optical Glass Filter',
          titleAr: 'دايود كربيد السيليكون، موزع كوارتز جيب تمامي، ومرشح زجاجي V(λ)',
          contentEn:
            'Sensor Optics: Solar-blind Silicon Carbide (SiC) photodiode under a PTFE/fused-quartz cosine-corrected diffuser rejecting visible stray photons cleanly during UV-A integration.',
          contentAr:
            'البصريات: دايود كربيد السيليكون غير الحساس للضوء المرئي خلف ناشر كوارتز/PTFE مصحح لزاوية السقوط.',
        },
      ],
      specifications: [
        { keyEn: 'Dose Calibration Uncertainty', keyAr: 'ارتياب معايرة الجرعة', valueEn: '± 3.5% NIST traceable spectral calibration', valueAr: '± 3.5% معايرة طيفية متعقبة NIST' },
        { keyEn: 'Auto-Shutoff Control', keyAr: 'التحكم الآلي في الإطفاء', valueEn: 'Dual independent W·h/m² & klux·h accumulators', valueAr: 'عدادا تراكم مستقلان يوقفان المصابيح فور تمام الجرعة' },
      ],
    },
    {
      id: 'stb_photo_quinine_actinometry_tray',
      nameEn: 'Quinine Actinometry Quartz Holder & Dark Control Tray',
      nameAr: 'منصة التحقق الأكتينومتري (Quinine Cell) وصينية شاهد الظلام',
      subtitleEn: 'Accommodates ICH Q1B 2% Quinine HCl quartz cells and aluminum-foil dark controls side-by-side',
      subtitleAr: 'تستوعب خلايا كينين الكوارتز الدستورية وبجانبها عينات شاهد الظلام المعزولة بالقصدير',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'A removable mirrored anodized slide-out exposure tray engineered with dedicated 10 mm quartz cell nests for ICH Q1B Option 2 Quinine Monohydrochloride (2% w/v) chemical actinometry alongside open sample dishes and aluminum-foil-wrapped dark controls. Isolates true photon-driven degradation from thermal artifacts.',
      descriptionAr:
        'صينية سحب علوية عاكسة تحتوي على مواضع مخصصة لخلايا الكوارتز (10 مم) لإجراء اختبار أكتينومتري هيدروكلوريد الكينين (2% w/v) الذي يشترط تغير امتصاص ΔA ≥ 0.5 عند 400 nm، إضافة لموضع عينات شاهد الظلام المغلفة برقائق الألمنيوم.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Mirror-Bright Anodized Aluminum Tray & UV-Transparent Type 3 Quartz Cells',
          titleAr: 'صينية ألمنيوم مؤكسد عاكس وخلايا كوارتز من النوع الثالث فائق النفاذية',
          contentEn:
            'Tray & Cells: 99.9% optical-grade bright-dipped anodized aluminum shelf paired with matched 1 cm Hellma-grade fused-quartz stopper cells transmitting 100% of 320–400 nm radiation.',
          contentAr:
            'الصينية والخلايا: ألمنيوم عالي النقاء مصقول لتعكيس الضوء أسفل الأقراص، وخلايا كوارتز منصهرة منفذة لـ 100% من أشعة UV-A.',
        },
      ],
      specifications: [
        { keyEn: 'Quinine ΔA₄₀₀ Pass Criterion', keyAr: 'معيار نجاح أكتينومتري الكينين', valueEn: 'ΔA (400 nm) ≥ 0.50 AU vs. foil-wrapped dark cell', valueAr: 'ΔA عند 400 nm ≥ 0.50 مقارنة بالخلية المعتمة' },
        { keyEn: 'Dose Spatial Uniformity', keyAr: 'تجانس الإضاءة عبر الصينية', valueEn: '≤ ± 8% variation across 90% usable shelf width', valueAr: 'تفاوت ≤ ±8% عبر كامل مساحة الصينية' },
      ],
    },
    {
      id: 'stb_photo_cooling_airflow_jacket',
      nameEn: 'Active 25.0 °C Cooling Loop & Radiant Lamp Heat Exhaust Plenum',
      nameAr: 'منظومة التبريد النشط (25.0 °C) وسحب الحرارة الإشعاعية للمصابيح',
      subtitleEn: 'Prevents ~400 W lamp heat from triggering false thermal degradation inside exposed blisters',
      subtitleAr: 'تعزل حرارة المصابيح (~400 W) عن العينات لتفادي الخلط بين التفكك الحراري والتفكك الضوئي',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'Fluorescent UV and daylight banks radiate substantial infrared/ballast heat. A thermally decoupled glass ceiling barrier separates the upper lamp loft (swept by dedicated exhaust fans) from the sample chamber below, where a dedicated compressor or Peltier chiller holds sample temperature precisely at 25.0 ± 1.0 °C—critical for temperature-sensitive biologics, creams, and low-melting excipients.',
      descriptionAr:
        'بسبب الحرارة الكبيرة الصادرة عن مصابيح الإضاءة العالية، يفصل حاجز زجاجي منفذ للأشعة بين حجرة المصابيح العلوية المبردة بمراوح سحب مستقلة وبين حجرة العينات التي تثبتها وحدة تبريد عند 25.0 ± 1.0 °C لمنع ذوبان الكريمات أو تحلل المواد حرارياً.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'UV-Transmissive Tempered Quartz/Boroflash Ceiling Barrier & Copper Cooling Coil',
          titleAr: 'فاصل زجاجي منفذ للـ UV-A ومبادل تبريد نحاسي نشط للحجرة',
          contentEn:
            'Lamp Loft Isolation: Low-iron borosilicate/quartz-lite thermal glass pane transmitting >92% of 320–700 nm light while trapping convective lamp heat inside an upper aluminum heat-sink exhaust plenum.',
          contentAr:
            'عزل حجرة المصابيح: حاجز زجاجي منخفض الحديد ينفذ >92% من الطيف المطلوب (320–700 nm) ويحجز هواء المصابيح الساخن ليُطرد عبر مروحة السقف.',
        },
      ],
      specifications: [
        { keyEn: 'Sample Chamber Temperature', keyAr: 'حرارة غرفة العينات أثناء التعريض', valueEn: '15.0 °C to 45.0 °C (25.0 ± 1.0 °C standard)', valueAr: '15.0 – 45.0 °C (القياسي 25.0 ± 1.0 °C)' },
        { keyEn: 'Heat Removal Capacity', keyAr: 'قدرة تشتيت الحمل الحراري', valueEn: '> 450 W continuous radiant heat rejection', valueAr: 'طرد مستمر لأكثر من 450 واط حراري' },
      ],
    },
    {
      id: 'stb_photo_uv_interlock_door',
      nameEn: 'Specular Aluminum Chamber, UV-Blocking Window & Door Interlock',
      nameAr: 'الحجرة العاكسة ونافذة الفحص الحاجبة لـ UV مع قفل الأمان الفوري',
      subtitleEn: 'Protects operator eyes/skin from 365 nm UV-A glare while maximizing 360° photon bounce',
      subtitleAr: 'تحمي عيني وبشرة المحلل من الأشعة فوق البنفسجية وتقطع الطاقة فور فتح الباب',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'Surrounds the sample tray with specular mirror-anodized aluminum side walls ensuring angled illumination hits vial labels and bottle shoulders uniformly. Fitted with a magnetic reed safety interlock switch that kills all UV-A and high-intensity visible lamps in < 50 ms upon door opening, plus an amber polycarbonate UV-400 absorbing observation viewport and digital controller.',
      descriptionAr:
        'جدران داخلية من الألمنيوم العاكس لتوزيع الأشعة على جوانب القوارير والأشرطة، مع نافذة مراقبة من البولي كربونات الأصفر الممتص للأشعة فوق البنفسجية (< 400 nm) ومفتاح قفل أمان يطفئ المصابيح خلال أقل من 50 ميلي ثانية فور فتح الباب لحماية المشغل.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Mirror-Anodized 1085 Aluminum Walls & UV-400 Amber Polycarbonate Viewport',
          titleAr: 'ألمنيوم 1085 مؤكسد عاكس للمرايا وزجاج بولي كربونات حاجب لـ UV-400',
          contentEn:
            'Safety Glazing: UV-400 doped polycarbonate viewing shield transmitting gentle attenuated visible light while blocking 99.99% of 320–400 nm near-UV emission; magnetic door interlock breaks ballast relay.',
          contentAr:
            'النافذة الواقية: بولي كربونات معالج بمرشح UV-400 يحجب 99.99% من الأشعة فوق البنفسجية الضارة مع قاطع مغناطيسي فوري للباب.',
        },
      ],
      specifications: [
        { keyEn: 'Operator UV-A Leakage', keyAr: 'تسرب الأشعة للمشغل', valueEn: '< 0.001 mW/cm² (UV-400 block + 50 ms interlock)', valueAr: 'تسرب شبه معدوم (< 0.001 mW/cm²)' },
        { keyEn: 'Data & GLP Reporting', keyAr: 'توثيق تقرير الجرعة النهائي', valueEn: '21 CFR Part 11 Dose Certificate (lux·h + W·h/m²)', valueAr: 'شهادة جرعة موثقة بسجل 21 CFR Part 11' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_photo_uva', x: 0.42, y: 0.24, componentId: 'stb_photo_uva_fluorescent_bank', labelEn: 'UV-A 365 nm Bank', labelAr: 'مصابيح UV-A 365 nm', roleType: 'core' },
    { id: 'hs_photo_vis', x: 0.58, y: 0.24, componentId: 'stb_photo_d65_visible_bank', labelEn: 'Visible D65 Bank', labelAr: 'مصابيح الضوء المرئي', roleType: 'core' },
    { id: 'hs_photo_rad', x: 0.62, y: 0.56, componentId: 'stb_photo_radiometer_luxmeter', labelEn: 'Radiometer / Luxmeter', labelAr: 'كاشفا UV واللوكس', roleType: 'core' },
    { id: 'hs_photo_quin', x: 0.46, y: 0.64, componentId: 'stb_photo_quinine_actinometry_tray', labelEn: 'Quinine Actinometry Tray', labelAr: 'صينية الكينين والظلام', roleType: 'core' },
    { id: 'hs_photo_cool', x: 0.36, y: 0.80, componentId: 'stb_photo_cooling_airflow_jacket', labelEn: '25 °C Active Cooling', labelAr: 'منظومة التبريد 25°C', roleType: 'core' },
    { id: 'hs_photo_door', x: 0.22, y: 0.46, componentId: 'stb_photo_uv_interlock_door', labelEn: 'UV Interlock & Panel', labelAr: 'قفل الأمان والشاشة', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Quinine Actinometry Fails Qualification (ΔA₄₀₀ < 0.50 AU) After Reaching Timer Hours',
      faultNameAr: 'فشل اختبار أكتينومتري الكينين (ΔA₄₀₀ < 0.50) رغم انتهاء زمن التعريض المبرمج',
      rootCauseEn: 'Aged UV-A fluorescent lamps lost > 35% of their 350–365 nm phosphor emission, or dusty quartz loft divider absorbed UV photons before reaching the tray.',
      rootCauseAr: 'تراجع كفاءة الفوسفور في أنابيب UV-A المستهلكة بأكثر من 35% أو اتساخ الحاجز الزجاجي العازل للمصابيح.',
      analyticalImpactEn: 'Exposed drug products receive sub-compendial photon flux, risking false claims of photostability during regulatory filings.',
      analyticalImpactAr: 'تعرض الدواء لجرعة ضوئية ناقصة مما يعطي انطباعاً كاذباً بالثبات الضوئي أمام الجهات الرقابية.',
      correctiveActionEn: 'Switch control mode strictly to Live Radiometric Integration (≥ 200 W·h/m²), clean the borosilicate loft barrier with IPA, and replace aged UV-A tubes.',
      correctiveActionAr: 'الاعتماد حصراً على الإيقاف حسب جرعة الراديومتر الحية (200 W·h/m²)، وتنظيف الفاصل الزجاجي، وتبديل أنابيب UV-A.',
    },
    {
      faultNameEn: 'Foil-Wrapped Dark Control Shows Unexpected Degradation / Excipient Melting',
      faultNameAr: 'ظهور تفكك أو انصهار في عينات شاهد الظلام المغلفة برقائق الألمنيوم',
      rootCauseEn: 'Upper lamp-loft exhaust fan stalled or chamber chiller underperformed, pushing tray skin temperature from 25 °C up to 42–48 °C under radiant heat.',
      rootCauseAr: 'توقف مروحة طرد حرارة المصابيح أو ضعف نظام التبريد، مما رفع حرارة الرف من 25 °C إلى أكثر من 42 °C.',
      analyticalImpactEn: 'Thermal degradation mimics photodegradation, invalidating ICH Q1B mechanistic distinction and failing low-melting semi-solid drugs.',
      analyticalImpactAr: 'التباس التفكك الحراري مع الضوئي وذوبان المراهم/التحاميل في شاهد الظلام.',
      correctiveActionEn: 'Verify upper loft exhaust blower RPM, clean condenser dust filters, place a calibrated thermocouple probe directly beneath the dark foil, and keep chamber ≤ 25.0 °C.',
      correctiveActionAr: 'فحص مروحة التهوية العلوية، وتنظيف مكثف التبريد، ومراقبة حرارة السطح تحت الرقاقة للتأكد من بقائها ≤ 25.0 °C.',
    },
    {
      faultNameEn: 'Visible White / Yellow API Powder Degradation Varies > 25% Across Tray Edges',
      faultNameAr: 'تفاوت نسبة التحلل الضوئي بأكثر من 25% بين وسط الرف وزوايا الصينية',
      rootCauseEn: 'Tall secondary jars cast shadows over neighboring dishes, powder layer thickness exceeded 3 mm (shielding lower crystals), or side lamp bank tubes burned out.',
      rootCauseAr: 'إلقاء القوارير الطويلة بظلال على الأطباق المجاورة، أو فرد المسحوق بسماكة > 3 مم حجب الضوء عن القاع، أو احتراق أحد المصابيح الطرفية.',
      analyticalImpactEn: 'Non-reproducible % assay loss between duplicate samples placed in center vs. perimeter zones.',
      analyticalImpactAr: 'عدم تجانس نتائج التحليل المكررة بين وسط المقصورة وأطرافها.',
      correctiveActionEn: 'Expose flat API powders strictly < 3 mm depth (stir/re-spread mid-run if allowed), separate tall containers from flat dishes, and verify all fluorescent tubes ignite.',
      correctiveActionAr: 'فرد المساحيق بسماكة < 3 مم، وفصل القوارير المرتفعة عن الأطباق المسطحة، والتأكد من عمل كل المصابيح.',
    },
    {
      faultNameEn: 'Radiometer Sensor Over-Reports UV Dose or Trips Early Error ("ERR-UV-CAL")',
      faultNameAr: 'تسجيل جرعة UV مبالغ فيها أو توقف مبكر من حساس الراديومتر',
      rootCauseEn: 'Radiometer PTFE cosine diffuser stained by chemical spill or misplaced upside down/shadowed under a sample tray.',
      rootCauseAr: 'اتساخ ناشر الكوارتز/PTFE الخاص بالحساس بمواد عضوية أو انحجابه بظل الصواني داخل الحجرة.',
      analyticalImpactEn: 'Premature or delayed automatic shutoff shifts true delivered energy outside ICH Q1B tolerances.',
      analyticalImpactAr: 'إطفاء مبكر أو متأخر للمصابيح يخرج الجرعة الحقيقية عن الحدود القياسية لـ ICH Q1B.',
      correctiveActionEn: 'Mount radiometer probe in its dedicated unobstructed bracket at tray plane, clean diffuser gently with optical methanol, and verify calibration factor.',
      correctiveActionAr: 'تثبيت الحساس في موضعه المفتوح الخالي من الظل على مستوى العينة وتنظيف الناشر الضوئي ومطابقته مع مقياس مرجعي.',
    },
    {
      faultNameEn: 'Lamp Bank Refuses to Ignite When Start Button Pressed ("INTERLOCK OPEN")',
      faultNameAr: 'رفض المصابيح الإشعال مع بقاء تنبيه أمان الباب نشطاً ("INTERLOCK OPEN")',
      rootCauseEn: 'Magnetic door safety reed sensor misaligned after gasket compression, or door latch imperfectly engaged.',
      rootCauseAr: 'عدم محاذاة حساس الأمان المغناطيسي للباب أو عدم انطباق مزلاج الباب بالكامل.',
      analyticalImpactEn: 'Halts scheduled photostability sequence before dose timer begins.',
      analyticalImpactAr: 'توقف بدء برنامج التعريض الضوئي التلقائي لحين إغلاق الدائرة الآمنة.',
      correctiveActionEn: 'Close and latch door firmly, inspect reed switch gap alignment (< 4 mm), and test door interlock auto-shutoff safety compliance.',
      correctiveActionAr: 'إحكام إغلاق الباب والتحقق من محاذاة المفتاح المغناطيسي (< 4 مم) وفحص أمان القطع الفوري عند الفتح.',
    },
  ],
};

/**
 * ============================================================================
 * 3. FREEZE-THAW & THERMAL EXCURSION STABILITY CHAMBER (-20 °C TO +60 °C)
 * ============================================================================
 * Standard Pharmacopeial & International References:
 * - ICH Q1A(R2) Thermal Cycling & Cold-Chain / Freezer Stability (-20 °C ± 5 °C)
 * - ICH Q5C Quality of Biotechnological Products: Stability Testing
 * - ISTA 7D / WHO PQS Cold-Chain Excursion Stress Protocols
 * - ISO 18816 / Cosmetics & Biologics Freeze-Thaw Stress Guidelines
 */
export const GENERIC_THERMAL_CYCLING_CHAMBER_DATA: Instrument = {
  id: 'generic_thermal_cycling_chamber',
  nameEn: 'Freeze-Thaw & Cold-Chain Thermal Excursion Chamber (-20 °C to +60 °C)',
  nameAr: 'مقصورة التدوير الحراري ودراسات التجمد والانصهار (-20 °C إلى +60 °C)',
  techniqueEn: 'Programmable Cryo-Thermal Cycling, Cold-Chain Excursion Simulation & Biologics Freezer Testing',
  techniqueAr: 'التدوير الحراري المبرمج، محاكاة انحرافات سلسلة التبريد، واختبارات الثبات بالتجمد والانصهار',
  taglineEn: '-20.0 °C to +60.0 °C • 2–8 °C Cold-Chain • Frost-Free Hot-Gas Defrost • Core Product Pt100 • ICH Q5C',
  taglineAr: 'مدى -20.0 °C إلى +60.0 °C • حفظ اللقاحات 2–8 °C • ذوبان جليد آلي • حساس قلب العينة • ICH Q5C',
  descriptionEn:
    'A rugged wide-range thermal cycling and refrigerated stability chamber spanning sub-zero freezer storage (-20 °C ± 5 °C per ICH Q1A/Q5C), refrigerated 5 °C ± 3 °C biologics/vaccine stability, and elevated +40 °C / +60 °C excursion stress cycles. Driven by a low-GWP R449A cascade/hot-gas-bypass refrigeration loop, finned Incoloy air heaters, heated triple-seal silicone door mullions, and an immersed vial-core product Pt100 probe, the chamber executes automated freeze-thaw stress tests (e.g., 3 cycles of -20 °C 48 h ↔ +40 °C 48 h) to detect emulsion phase separation, protein aggregation, glass delamination, and cold-chain shipping resilience.',
  descriptionAr:
    'مقصورة ثبات حرارية واسعة المدى مصممة لتغطية اختبارات التخزين المجمّد (-20 °C ± 5 °C وفق ICH Q1A و Q5C)، وحفظ المستحضرات الحيوية واللقاحات المبردة (5 °C ± 3 °C)، ودورات التجمد والانصهار المبرمجة (-20 °C ↔ +40 °C / +60 °C). تعتمد المقصورة على ضاغط تبريد مزود بصمام تمرير الغاز الساخن (Hot-Gas Bypass) لمنع تشكل الصقيع، وسخانات Incoloy 800 ذات زعانف، وإطار باب مسخّن لمنع التصاق الجليد، وحساس حرارة مغمور داخل قارورة محاكاة لتتبع الحرارة الحقيقية في قلب المستحضر الدوائي.',
  workflowStepsEn: [
    'Cold-Chain / Freeze-Thaw Ramp Selection: Program multi-segment dwell-and-ramp sequence (e.g., ICH Q5C 5.0 °C continuous, -20.0 °C freezer storage, or ISTA 7D -20 °C ↔ +40 °C 3-cycle freeze-thaw stress).',
    'Product Core Simulant Probe Placement: Submerge the flexible glycerol/water-vial core Pt100 probe inside a representative glass vial in the center rack to log actual formulation core phase transitions alongside chamber air.',
    'Vial Headspace & Spill Tray Inspection: Verify sealed parenteral vials, syringes, and cosmetic emulsion jars stand upright inside stainless spill-catch trays with sufficient headspace for aqueous ice expansion.',
    'Frost-Free Defrost Scheduling: Enable intelligent demand-initiated hot-gas defrost during transition ramps or sub-zero holds so evaporator fins remain ice-free without raising product core temperature.',
    'Visual Phase-Separation & Integrity Check: After completing thaw plateau (25 °C / 40 °C), inspect biologics for visible particulates/turbidity, emulsions for creaming/cracking, and vials for micro-hairline fractures.',
    'Gasket De-Icing & Audit Export: Wipe perimeter triple-lip silicone door seals dry after sub-zero pulls and export full time-temperature excursions and MKT (Mean Kinetic Temperature) reports under 21 CFR Part 11.',
  ],
  workflowStepsAr: [
    'برمجة دورة التجمد والانصهار أو سلسلة التبريد: ضبط جدول الخطوات الزمنية (مثلاً 5.0 °C لحفظ المستحضرات الحيوية، -20.0 °C للتجميد، أو 3 دورات بين -20 °C و +40 °C).',
    'تثبيت مجس حرارة قلب العينة (Product Core Pt100): غمر المجس المرن داخل قارورة محاكاة بالجليسيرول/الماء وسط الحجرة لرصد حرارة المستحضر الفعلية وتأخرها الحراري مقارنة بهواء الحجرة.',
    'ترتيب العبوات وصواني الاحتواء: التأكد من ترك فراغ تمدد كافٍ داخل الأمبولات والمستحلبات المائية قبل التجميد وترتيبها داخل صواني 316L مانعة للتسرب.',
    'تفعيل إذابة الصقيع الذكية (Hot-Gas Defrost): ضبط دورة تذويب الصقيع السريعة على ملف التبخير دون التسبب بارتفاع حراري داخل قلب القوارير.',
    'الفحص الفيزيائي بعد كل دورة انصهار: تقييم عدم انفصال الطور في المستحلبات والكريمات، وخلو المستحضرات البروتينية من التكتل والعكورة، وسلامة الإغلاق الزجاجي.',
    'تجفيف الحشوات وتوثيق متوسط الحرارة الحركي (MKT): مسح حشوات السيليكون الثلاثية وتصدير تقرير الدورات الزمنية وقيمة MKT وفق متطلبات 21 CFR Part 11.',
  ],
  components: [
    {
      id: 'stb_cyc_lowtemp_compressor',
      nameEn: 'Low-GWP R449A Refrigeration & Hot-Gas Bypass Valve System',
      nameAr: 'ضاغط التبريد المنخفض وصمام تمرير الغاز الساخن (Hot-Gas Bypass)',
      subtitleEn: 'Achieves rapid frost-free pull-down to -20.0 °C and tight ±0.3 °C refrigerated 5 °C control',
      subtitleAr: 'يحقق تبريداً سريعاً حتى -20.0 °C وضبطاً مستمراً عند 5.0 °C (±0.3 °C) دون تكوّن جليد خانق',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'A heavy-duty industrial hermetic refrigeration loop utilizing non-ozone-depleting R449A refrigerant paired with an electronically modulated Hot-Gas Bypass / Electronic Expansion Valve (EEV). Rather than hammering the compressor on/off at 2–8 °C (which risks freezing delicate mAb solutions below 0 °C!), proportional hot-gas modulation delivers continuous steady cooling down to -20.0 °C and automatic short-pulse coil defrosting.',
      descriptionAr:
        'دورة تبريد صناعية بمبرد R449A الآمن بيئياً، مزودة بصمام تمدد إلكتروني وصمام تمرير الغاز الساخن (Hot-Gas Bypass)؛ مما يلغي التشغيل المتقطع العنيف للضاغط عند حفظ اللقاحات عند 2–8 °C (الذي قد يجمّد القوارير بالخطأ) ويمنح قدرة نزول سلسة حتى -20.0 °C مع إذابة تلقائية سريعة للصقيع.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Hermetic Scroll/Piston Compressor, Brazed Copper Condenser & Stainless EEV',
          titleAr: 'ضاغط محكم الغلق، مكثف نحاسي ملحوم، وصمام تمدد إلكتروني فولاذي',
          contentEn:
            'Refrigeration Loop: Seamless refrigeration-grade Phosphorous-deoxidized Copper tubing silver-brazed cleanly under dry nitrogen purge (zero internal oxide scale), paired with 316L/brass electronic expansion valves.',
          contentAr:
            'أنابيب التبريد: أنابيب نحاسية نقية ملحومة بالفضة تحت غاز النيتروجين لمنع تكون الأكاسيد الداخلية مع صمامات تمدد فولاذية دقيقة.',
        },
      ],
      specifications: [
        { keyEn: 'Cryo-Thermal Range', keyAr: 'المدى الحراري التشغيلي', valueEn: '-20.0 °C to +60.0 °C (± 0.3 °C stability)', valueAr: 'من -20.0 °C إلى +60.0 °C (ثبات ± 0.3 °C)' },
        { keyEn: 'Cooling Pull-Down Rate', keyAr: 'معدل التبريد المبرمج', valueEn: '+25 °C to -20 °C in < 55 minutes (empty)', valueAr: 'من +25 إلى -20 °C خلال أقل من 55 دقيقة' },
      ],
    },
    {
      id: 'stb_cyc_nichrome_heater_bank',
      nameEn: 'Finned Incoloy 800 Air Heater Bank & Defrost Elements',
      nameAr: 'مجموعة سخانات الهواء ذات الزعانف (Incoloy 800) وعنصر إذابة الصقيع',
      subtitleEn: 'Drives rapid controlled thaw ramps (+40/+60 °C) with zero thermal shock overshoot',
      subtitleAr: 'تقود صعود الحرارة المبرمج (+40/+60 °C) بسلاسة وبدون قفزات حرارية مفرطة',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'Low-mass finned tubular resistive heaters driven by Solid-State Relays (SSR) with zero-crossing proportional phase firing. Delivers smooth upward thermal cycling transitions from -20 °C up to +60 °C while independently defrosting condensate drain pans below the evaporator during sub-zero operation.',
      descriptionAr:
        'سخانات أنبوبية مزعنفة من سبيكة Incoloy 800 تُدار عبر مرحلات الحالة الصلبة (SSR) بتشغيل تناسبي يضمن ارتفاعاً تدريجياً مضبوطاً من -20 °C إلى +60 °C مع تسخين مستقل لحوض التصريف لمنع تجمده.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Incoloy 800 Nickel-Alloy Sheath & AISI 304/316L Spiral Cooling Fins',
          titleAr: 'غمد سبيكة Incoloy 800 المقاوم للأكسدة وزعانف تبادل حراري فولاذية',
          contentEn:
            'Heater Construction: High-nickel Incoloy 800 outer tube swaged tightly around Nichrome 80/20 coils and high-purity MgO insulation, fitted with corrosion-proof stainless heat-dissipation fins resistant to freeze-thaw moisture.',
          contentAr:
            'تركيب السخان: ملف نيكروم داخل عزل أكسيد المغنيسيوم وغمد إنكولوي 800 مزود بزعانف فولاذية تقاوم التآكل الناتج عن ذوبان الجليد المتكرر.',
        },
      ],
      specifications: [
        { keyEn: 'Heating Ramp Capacity', keyAr: 'معدل التسخين المبرمج', valueEn: '0.5 to 2.5 °C/min SSR proportional control', valueAr: '0.5 إلى 2.5 °C/دقيقة بتحكم SSR تناسبي' },
        { keyEn: 'Over-Temp Cutout Class', keyAr: 'حماية فرط الحرارة', valueEn: 'DIN 12876 Class II / III mechanical backup', valueAr: 'فصل أمان ميكانيكي مستقل عن المعالج' },
      ],
    },
    {
      id: 'stb_cyc_silicone_triple_seal',
      nameEn: 'Triple-Lip Silicone Door Gasket & Heated Perimeter Frame',
      nameAr: 'حشوة الباب السيليكونية ثلاثية الحواف وإطار التدفئة المحيطي (Anti-Frost Seal)',
      subtitleEn: 'Prevents sub-zero door freeze-lock and blocks humid room air frosting inside -20 °C holds',
      subtitleAr: 'تمنع تجمد والتصاق الباب عند -20 °C وتحجب تسلل هواء المختبر الرطب المسبب للصقيع',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'At -20 °C, standard single rubber door seals stiffen and glue shut with ice crystals. This chamber incorporates a cryo-flexible triple-baffle magnetic silicone profile paired with a low-wattage embedded stainless perimeter frame heater (30 W) keeping the mating steel face strictly above freezing (+10 °C) so the door opens cleanly every pull cycle.',
      descriptionAr:
        'في درجات التجميد (-20 °C)، تتصلب الحشوات المطاطية التقليدية وتلتصق بالجليد؛ لذا يعتمد هذا التصميم على حشوة سيليكون ثلاثية الشفاه مرنة عند البرودة القصوى، مع إطار باب معدني مدفأ بقدرة منخفضة لمنع تكوّن الجليد على الحافة وضمان فتح الباب بسلاسة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Cryo-Flexible Platinum-Cured Silicone (-60 °C Rated) & Thermal Break POM Frame',
          titleAr: 'سيليكون معالج بالبلاتين مرن حتى -60 °C وفواصل عزل حراري من الديلرين POM',
          contentEn:
            'Gasket & Thermal Break: Peroxide-free silicone elastomer rated from -60 °C to +180 °C compression elasticity paired with low-conductivity Polyoxymethylene (POM) door thermal breaks.',
          contentAr:
            'الحشوة والفواصل: سيليكون نقي يحافظ على مرونته حتى -60 °C مع قواطع جسر حراري من بوليمر POM.',
        },
      ],
      specifications: [
        { keyEn: 'Elastomer Cold Rating', keyAr: 'تحمل الحشوة للبرودة', valueEn: '-60 °C to +180 °C continuous elasticity', valueAr: 'مرونة مستمرة من -60 °C حتى +180 °C' },
        { keyEn: 'Door Frame Anti-Frost', keyAr: 'سخان منع تجمد الإطار', valueEn: 'Integrated 30 W perimeter mullion strip', valueAr: 'شريط تدفئة محيطي مدمج بقدرة 30 واط' },
      ],
    },
    {
      id: 'stb_cyc_product_core_pt100',
      nameEn: 'Vial-Core Product Simulant Pt100 Probe (Glycerol Ballast Sensor)',
      nameAr: 'مسبار قياس حرارة قلب العينة المرن (Product Core Pt100 / Glycerol Ballast)',
      subtitleEn: 'Tracks true thermal lag of liquid/frozen drug vials rather than only fast-swinging air',
      subtitleAr: 'يرصد حرارة السائل داخل القوارير وتأخرها الحراري الفعلي مقارنة بسرعة تغير هواء المقصورة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Chamber air drops from +25 °C to -20 °C far faster than a 50 mL parenteral vial freezes or thaws due to latent heat of fusion. An armored flexible 316L Pt100 probe threaded through the side validation port sits immersed inside a borosilicate thermal-ballast vial filled with 50% glycerol-water—triggering freeze-thaw dwell timers ONLY once the true formulation core reaches target temperature.',
      descriptionAr:
        'تهبط حرارة الهواء داخل الحجرة أسرع بكثير من تجمد المحلول الدوائي الفعلي داخل القارورة الزجاجية بسبب الحرارة الكامنة للانصهار. لذا يدخل حساس Pt100 مرن عبر منفذ التحقق الجانبي ويُغمر في قارورة محاكاة بالجليسيرول/الماء لبدء عدّ زمن الدورة فقط بعد وصول قلب المستحضر فعلياً إلى الدرجة المطلوبة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'FEP-Jacketed Flexible Cable, 316L Needle Probe & Borosilicate Ballast Vial',
          titleAr: 'كابل مرن مغلف بـ FEP، إبرة مجس 316L، وقارورة محاكاة بوروسيليكات',
          contentEn:
            'Probe Assembly: Class AA 4-wire Pt100 sensor inside a seamless 3.0 mm AISI 316L sheath sealed through an autoclavable butyl-septum borosilicate vial filled with 50% v/v USP Glycerol/Water simulant.',
          contentAr:
            'التركيب: مجس Pt100 فئة AA داخل غمد 316L بقطر 3 مم مغروس في قارورة بوروسيليكات مملوءة بمحلول محاكاة جليسيرول/ماء.',
        },
      ],
      specifications: [
        { keyEn: 'Core Probe Accuracy', keyAr: 'دقة حساس قلب العينة', valueEn: '± 0.1 °C Class AA across -50 °C to +100 °C', valueAr: '± 0.1 °C ضمن المجال -50 إلى +100 °C' },
        { keyEn: 'Validation Port Diameter', keyAr: 'منفذ إدخال الحساسات الجانبي', valueEn: '50 mm insulated silicone-plugged port', valueAr: 'منفذ جانبي معزول بقطر 50 مم لمجسات OQ/PQ' },
      ],
    },
    {
      id: 'stb_cyc_epoxy_tray_racks',
      nameEn: 'Heavy-Duty 316L Wire Grid Shelves & Leak-Containment Trays',
      nameAr: 'الأرفف الشبكية الفولاذية 316L وصواني احتواء التسربات الدوائية',
      subtitleEn: 'Supports glass vials & cosmetic jars cleanly under freezing expansion and thermal shock',
      subtitleAr: 'تحمل القوارير الزجاجية والعبوات وتحتوي أي كسر ناتج عن التمدد أثناء التجميد',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Electropolished AISI 316L high-load wire racks paired with removable shallow stainless spill-containment catch trays preventing any cracked glass vial or leaking emulsion bottle from dripping onto lower sample tiers or contaminating the evaporator sump below.',
      descriptionAr:
        'أرفف سلكية ثقيلة من الفولاذ 316L المصقول تسمح بانسياب الهواء البارد عمودياً وأفقياً، ومزودة بصواني احتواء قابلة للإزالة تحمي العينات السفلية والملف الحراري في حال تشقق أي قارورة أثناء التمدد بالانجماد.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Electropolished AISI 316L Stainless Rods & Raised-Lip Catch Pans',
          titleAr: 'قضبان فولاذ 316L مصقولة وصواني حجز بحواف مرتفعة',
          contentEn:
            'Rack Material: 6.0 mm TIG-welded AISI 316L stainless steel grids rated to 45 kg per shelf without deflection at +60 °C or embrittlement at -20 °C.',
          contentAr:
            'معدن الأرفف: شبك 316L ملحوم بمتانة 45 كغ للرف الواحد دون التواء حراري أو هشاشة عند البرودة القصوى.',
        },
      ],
      specifications: [
        { keyEn: 'Max Load Per Shelf', keyAr: 'الحمولة القصوى للرف', valueEn: '45 kg distributed vial/carton load', valueAr: '45 كغ موزعة بانتظام لكل رف' },
        { keyEn: 'Containment Protection', keyAr: 'حماية الاحتواء السفلي', valueEn: 'Removable 316L spill trays + frost-proof drain', valueAr: 'صواني احتواء مانعة للتسرب ومصرف غير متجمد' },
      ],
    },
    {
      id: 'stb_cyc_ramp_logger_controller',
      nameEn: 'Multi-Segment Ramp/Soak Controller & MKT 21 CFR Part 11 Logger',
      nameAr: 'وحدة برمجة الدورات الزمنية وحساب متوسط الحرارة الحركي (MKT Controller)',
      subtitleEn: 'Automates multi-day freeze-thaw loops, Mean Kinetic Temperature math & battery-backed alarms',
      subtitleAr: 'تدير برامج التدوير لعدة أيام وتحسب قيمة MKT آلياً مع إنذارات مدعومة ببطارية احتياطية',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'An embedded PLC/PID thermal profiler storing up to 50 multi-step ramp-and-soak programs (up to 99 cycles each). Computes Haynes Mean Kinetic Temperature (MKT) automatically after cold-chain excursions, records dual air + product core curves at 1-minute intervals, and maintains 72-hour battery-backed logging & SMS alarms during mains failure.',
      descriptionAr:
        'وحدة تحكم مبرمجة تخزن 50 برنامج تدوير متعدد الخطوات (حتى 99 دورة متصلة)، وتحتسب آلياً متوسط الحرارة الحركي (MKT) وفق معادلة هاينز لتقييم انحرافات سلسلة التبريد، مع تسجيل المنحنى المزدوج للهواء وقلب العينة وبطارية احتياطية للبيانات لمدة 72 ساعة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Sealed Industrial Glass HMI, Non-Volatile FRAM & LiFePO₄ Telemetry Battery',
          titleAr: 'واجهة زجاجية معزولة IP65، ذاكرة غير متطايرة، وبطارية إنذار LiFePO₄',
          contentEn:
            'Controller Hardware: IP65 wipe-clean glass touch screen, redundant solid-state relay drivers, and industrial LiFePO₄ backup battery sustaining telemetry and dry-contact BMS alarms for 72 hours.',
          contentAr:
            'مكونات التحكم: شاشة لمس معزولة IP65 ومفاتيح مرحل صلبة وبطارية LiFePO₄ تدعم الإنذار والتسجيل لـ 72 ساعة عند انقطاع الكهرباء.',
        },
      ],
      specifications: [
        { keyEn: 'Programmable Profiles', keyAr: 'سعة برامج التدوير', valueEn: '50 profiles × 20 steps (up to 99 cycles loop)', valueAr: '50 برنامجاً × 20 خطوة (حتى 99 دورة)' },
        { keyEn: 'Compliance & MKT Math', keyAr: 'الامتثال وحساب MKT', valueEn: 'USP <1079> MKT + FDA 21 CFR Part 11 CSV', valueAr: 'حساب USP <1079> MKT وسجل 21 CFR Part 11' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_cyc_comp', x: 0.78, y: 0.80, componentId: 'stb_cyc_lowtemp_compressor', labelEn: 'R449A Hot-Gas Loop', labelAr: 'ضاغط التبريد -20°C', roleType: 'core' },
    { id: 'hs_cyc_heat', x: 0.42, y: 0.72, componentId: 'stb_cyc_nichrome_heater_bank', labelEn: 'Incoloy Ramp Heaters', labelAr: 'سخانات الصعود +60°C', roleType: 'core' },
    { id: 'hs_cyc_seal', x: 0.24, y: 0.48, componentId: 'stb_cyc_silicone_triple_seal', labelEn: 'Heated Triple Door Seal', labelAr: 'حشوة الباب المسخنة', roleType: 'core' },
    { id: 'hs_cyc_core', x: 0.56, y: 0.44, componentId: 'stb_cyc_product_core_pt100', labelEn: 'Vial Core Pt100 Probe', labelAr: 'حساس قلب القارورة', roleType: 'core' },
    { id: 'hs_cyc_rack', x: 0.46, y: 0.36, componentId: 'stb_cyc_epoxy_tray_racks', labelEn: '316L Vial Grids', labelAr: 'أرفف 316L وصواني الحجز', roleType: 'core' },
    { id: 'hs_cyc_ctrl', x: 0.28, y: 0.22, componentId: 'stb_cyc_ramp_logger_controller', labelEn: 'Ramp & MKT Controller', labelAr: 'مبرمج الدورات و MKT', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Evaporator Coil Ice Blockage After Multiple -20 °C ↔ +40 °C Cycles',
      faultNameAr: 'تراكم الجليد وانسداد ملف التبريد بعد عدة دورات بين -20 °C و +40 °C',
      rootCauseEn: 'Door opened while chamber was at -20 °C (admitting humid 55% RH lab air), or hot-gas defrost cycle interval disabled during continuous multi-week cycling.',
      rootCauseAr: 'فتح الباب أثناء وجود الحجرة عند -20 °C مما سمح بدخول هواء المختبر الرطب، أو تعطيل دورة إذابة الصقيع التلقائية.',
      analyticalImpactEn: 'Chamber loses cooling capacity and stalls at -6 °C instead of -20 °C, spoiling freeze-thaw stress validity.',
      analyticalImpactAr: 'عجز المقصورة عن النزول إلى -20 °C وتوقفها عند -6 °C، مما يبطل صلاحية دورة الإجهاد بالتجميد.',
      correctiveActionEn: 'Enable scheduled 15-minute hot-gas coil defrost between cycle plateaus, inspect triple door seal integrity, and restrict door openings strictly to the +25 °C thaw hold.',
      correctiveActionAr: 'تفعيل دورة إذابة الصقيع المجدولة عند فترات الثبات، وفحص حشوة الباب، وقصر فتح الباب على مرحلة +25 °C فقط.',
    },
    {
      faultNameEn: 'Product Core Fails to Reach -20 °C Despite Air Dwell Timer Completing',
      faultNameAr: 'عدم تجمد قلب القارورة الفعلي رغم انتهاء مؤقت مرحلة -20 °C للهواء',
      rootCauseEn: 'Controller timed the 12-hour soak based on Chamber Air Pt100 rather than Vial Core Simulant Pt100; large dense bottle batches require 3–5 hours extra to overcome latent heat.',
      rootCauseAr: 'برمجة المؤقت بناءً على حرارة هواء المقصورة فقط دون الانتظار حتى تعادل قلب القارورة الكبير الذي يتأخر بسبب الحرارة الكامنة.',
      analyticalImpactEn: 'Formulations undergo partial supercooling without true ice crystallization, under-testing protein aggregation or emulsion cracking.',
      analyticalImpactAr: 'عدم تجمد المستحضر فعلياً أو تجمد جزئي يفشل في كشف انفصال المستحلب أو تكتل البروتينات.',
      correctiveActionEn: 'Switch soak-timer trigger to the immersed Glycerol Vial Core Pt100 probe ("Wait-For-Core") and extend sub-zero hold duration by thermal lag margin.',
      correctiveActionAr: 'ربط بدء عداد زمن البقاء بقراءة حساس قلب القارورة المغمور (Product Core Control) وتمديد زمن الثبات.',
    },
    {
      faultNameEn: 'Frozen Silicone Door Seal Tears or Refuses to Open After Sub-Zero Hold',
      faultNameAr: 'التصاق حشوة الباب السيليكونية بالجليد وتمزقها عند محاولة الفتح بعد التجميد',
      rootCauseEn: 'Perimeter door frame anti-frost heater fuse tripped or moisture condensed between outer and middle silicone gasket baffles.',
      rootCauseAr: 'توقف شريط التدفئة المحيطي لإطار الباب أو تجمع قطرات رطوبة بين شفاه حشوة السيليكون وتحولها لجليد.',
      analyticalImpactEn: 'Forced prying tears expensive triple-lip silicone seals, causing chronic frost ingress on subsequent runs.',
      analyticalImpactAr: 'تمزق الحشوة الثلاثية عند الفتح القسري مما يؤدي لتسرب دائم للهواء الرطب والصقيع لاحقاً.',
      correctiveActionEn: 'Warm chamber to +25 °C before pulling latches if ice-bound, verify 30 W perimeter heater continuity, and wipe gasket channel dry + dust lightly with food-grade silicone.',
      correctiveActionAr: 'رفع الحرارة إلى +25 °C قبل سحب الباب إذا تجمد، وفحص سخان الإطار المحيطي، وتجفيف الحشوة بعد كل دورة.',
    },
    {
      faultNameEn: 'Vial Cracking / Stopper Pop-Out During Aqueous -20 °C Freezing Cycle',
      faultNameAr: 'تشقق القوارير الزجاجية أو اندفاع السدادات المطاطية أثناء التجميد عند -20 °C',
      rootCauseEn: 'Water-based vials overfilled (> 85% capacity) left insufficient headspace for the ~9% volumetric expansion of ice, or rigid vials rested flush on cold metal plates.',
      rootCauseAr: 'ملء القوارير المائية بأكثر من 85% دون ترك فراغ كافٍ لتمدد الجليد (~9%)، أو ملامسة القاع لصفائح معدنية شديدة التبريد.',
      analyticalImpactEn: 'Loss of sterile container-closure integrity (CCI) and messy cross-contamination inside spill trays.',
      analyticalImpactAr: 'فقدان إحكام الإغلاق الدوائي (CCI) وتسرب المحلول في صينية الاحتواء.',
      correctiveActionEn: 'Enforce ≤ 75–80% aqueous fill volume for freeze-thaw test vials, store upright inside ventilated 316L wire racks, and cap transition cooling ramp to ≤ 1.0 °C/min.',
      correctiveActionAr: 'تحديد حجم التعبئة للعينات المائية بحد أقصى 75–80% مع تركها عمودية على شبك التهوية وتحديد سرعة التبريد بـ ≤ 1.0 °C/دقيقة.',
    },
    {
      faultNameEn: 'Heat-Sensitive Biologics/mAb Denaturation During Refrigerated 5 °C Hold',
      faultNameAr: 'تدهور المستحضرات الحيوية الحساسة للحرارة أثناء التشغيل المبرمج على 5.0 °C',
      rootCauseEn: 'Compressor evaporator froze solid or hot-gas bypass valve stuck open, spiking chamber temperature from 5 °C up to 22 °C overnight without immediate alarm acknowledgement.',
      rootCauseAr: 'تجمّد المبخر أو تعليق صمام الغاز الساخن مفتوحاً، مما رفع حرارة المقصورة إلى 22 °C ليلاً وتسبب بتخرب الأجسام المضادة.',
      analyticalImpactEn: 'Out-of-specification (OOS) molecular weight aggregates detected by SEC-HPLC, invalidating stability timepoint.',
      analyticalImpactAr: 'ظهور تكتلات بروتينية عالية الوزن الجزيئي في تحليل SEC-HPLC وفساد العينة البيولوجية.',
      correctiveActionEn: 'Set strict high/low excursion alarm band at 2.0–8.0 °C with secondary GSM/BMS relay contact, verify EEV/hot-gas valve action, and compute MKT impact.',
      correctiveActionAr: 'تثبيت حدود إنذار صارمة (2.0–8.0 °C) مربوطة بنظام الإنذار الفوري، وصيانة صمام التمدد، وتقييم الأثر بحساب MKT.',
    },
  ],
};
