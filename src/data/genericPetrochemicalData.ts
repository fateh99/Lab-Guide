import { Instrument } from '../types/models';

export const GENERIC_ASTM_DISTILLATION_DATA: Instrument = {
  id: 'generic_astm_distillation',
  nameEn: 'Automated Atmospheric Distillation Analyzer (ASTM D86 / ISO 3405)',
  nameAr: 'جهاز التقطير الجوي الآلي للمشتقات النفطية (ASTM D86 / ISO 3405)',
  techniqueEn: 'Automated Atmospheric Distillation / ASTM D86 / ISO 3405',
  techniqueAr: 'التقطير الجوي الآلي للهيدروكربونات (ASTM D86 / ISO 3405 / IP 123)',
  taglineEn:
    'Precision boiling-curve profiling (IBP, T10–T90, FBP & % Recovery) for gasoline, jet fuel & diesel',
  taglineAr:
    'رسم منحنى الغليان الدقيق (IBP، T10–T90، FBP ونسبة الاسترداد) للبنزين ووقود الطيران والديزل',
  descriptionEn:
    'An automated microprocessor-controlled atmospheric distillation analyzer measuring the boiling range characteristics of light and middle distillates (gasoline, aviation turbine fuel, kerosene, and ULSD diesel) at 101.3 kPa. Features a dynamically ramped radiant heater, Pt-100 glass-sheathed vapor thermometer, Peltier-cooled condenser bath, infrared optical meniscus follower inside an insulated receiver chamber, and built-in barometric pressure + N₂ fire suppression.',
  descriptionAr:
    'محلل تقطير جوي أوتوماتيكي عالي الدقة يرسم منحنى التقطير القياسي للبنزين ووقود النفاثات والكيروسين والديزل تحت الضغط الجوي المرجعي (101.3 kPa). يضم مسخناً إشعاعياً مبرمجاً يحافظ على معدل تقطير ثابت 4–5 mL/min، مسبار حرارة بخار Pt-100 زجاجي فائق الاستجابة، حمام مكثف مبرّد بـ Peltier، متتبّعاً ضوئياً بالليزر لمستوى السائل داخل المخبار المدرج المبرد، مع تصحيح بارومتري تلقائي ومنظومة إطفاء ذاتي بالنيتروجين.',
  workflowStepsEn: [
    'Select ASTM D86 Distillation Group (Group 0–4) and verify ambient barometric pressure calibration.',
    'Pipette 100.0 mL chilled sample into the dry 125 mL borosilicate Engler flask, add boiling chips, and insert the centered Pt-100 vapor probe.',
    'Seat the flask on the ceramic heater support plate, connect the vapor side-arm into the condenser tube with a silicone stopper, and place a chilled dry 100 mL graduated cylinder in the receiver chamber.',
    'Run the automated heating profile at 4–5 mL/min; review barometrically corrected IBP, T10, T50, T90, FBP, % recovery, and dry-point / residue.',
  ],
  workflowStepsAr: [
    'اختيار مجموعة الوقود القياسية (Group 0–4) وفق ASTM D86 والتأكد من قراءة البارومتر المدمج.',
    'قياس 100.0 mL من العينة المبرّدة داخل دورق إنغلر الزجاجي الجاف سعة 125 mL مع إضافة حبيبات غليان وتركيب مسبار Pt-100 في مركز عنق البخار.',
    'تثبيت الدورق على الصفيحة الخزفية وتوصيل ذراعه الجانبية بأنبوب المكثف بإحكام، ووضع المخبار المدرج الجاف 100 mL داخل حجرة الاستقبال المبردة.',
    'تشغيل برنامج التسخين الآلي بمعدل 4–5 mL/min وقراءة IBP و T10 و T50 و T90 و FBP ونسبة الاسترداد والمتبقي المصححة للضغط الجوي.',
  ],
  components: [
    {
      id: 'dist_heater_flask',
      nameEn: 'Radiant Low-Mass Heater & 125 mL Engler Distillation Flask',
      nameAr: 'حجرة التسخين الإشعاعي ودورق التقطير الزجاجي 125 mL (Engler)',
      subtitleEn:
        'Dynamic PID-modulated IR quartz heater maintaining exact 4–5 mL/min distillate rate.',
      subtitleAr:
        'سخان كوارتز إشعاعي منخفض الكتلة الحرارية يضبط التقطير عند 4–5 mL/min مع لوحة أمان خزفية.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Uses an ultra-low thermal mass halogen/nichrome heater coupled to a spring-loaded ceramic support board (38 mm or 50 mm aperture) that shuts down instantly at FBP to prevent cracking and heat soak.',
      descriptionAr:
        'يستخدم سخّاناً سريع الاستجابة منخفض القصور الحراري مع صفيحة ارتكاز خزفية (بفتحة 38 أو 50 مم) تُضبط آلياً لمنع التكسير الحراري للهيدروكربونات بعد نهاية التقطير.',
      technicalSpecs: {
        flaskCapacity: '125 mL Borosilicate Engler Flask',
        distillationRate: '4.0 – 5.0 mL/min PID Feedback',
        maxVaporTemp: 'Up to 450 °C (Pt-100 Class AA)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Controlled Vaporization & Boiling Curve Kinetics',
          titleAr: 'ضبط التسخين الإشعاعي ومنع التكسير الحراري',
          contentEn:
            'Real-time meniscus volume rate drives closed-loop heater wattage so initial boiling point (IBP) occurs cleanly within 5–15 minutes and distillate steady rate holds strictly at 4–5 mL/min.',
          contentAr:
            'يتحكم معدل صعود السطح الهلالي في المخبار لحظياً بقدرة السخّان الإشعاعي لضمان ظهور نقطة الغليان الابتدائية IBP خلال الزمن الدستوري واستمرار التدفق بمعدل 4–5 mL/min.',
        },
      ],
    },
    {
      id: 'dist_pt100_vapor_sensor',
      nameEn: 'Glass-Sheathed Pt-100 Vapor Probe & Dynamic Barometer',
      nameAr: 'مسبار حرارة البخار Pt-100 ومستشعر الضغط الجوي التلقائي',
      subtitleEn:
        'Low-lag mercury-emulated Pt-100 temperature sensor + 101.3 kPa Sidney-Young barometric corrector.',
      subtitleAr:
        'حساس بلاتيني دقيق الاستجابة يحاكي زمن الزئبق مع تصحيح سيدني–يونغ إلى 101.3 kPa.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Positioned precisely opposite the Engler flask vapor take-off neck, the Pt-100 RTD emulates traditional ASTM mercury-in-glass lag while an integrated barometer adjusts every boiling point to sea level.',
      descriptionAr:
        'يمتد المسبار البلاتيني في عنق الدورق بمحاذاة فتحة خروج البخار مع محاكاة زمنية للمقياس الزئبقي الكلاسيكي، بينما يصحح البارومتر الداخلي درجات الغليان تلقائياً لـ 101.3 kPa.',
      technicalSpecs: {
        sensorAccuracy: '±0.1 °C (0 – 450 °C)',
        barometricCorr: 'Sidney-Young Equation (Auto 101.3 kPa)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'ASTM D86 Mercury Lag & Barometric Correction',
          titleAr: 'محاكاة الترمومتر وتصحيح الضغط الجوي',
          contentEn:
            'Because hydrocarbon boiling points shift strongly with atmospheric pressure, the internal pressure transducer applies ASTM D86 C = 0.0009 · (101.3 − P) · (273 + t) continuously.',
          contentAr:
            'تتغير نقاط غليان البنزين والديزل مع تغير الضغط الجوي، لذا يطبّق الجهاز معادلة سيدني–يونغ تلقائياً لإصدار منحنيات غليان موحدة المرجعية.',
        },
      ],
    },
    {
      id: 'dist_peltier_condenser',
      nameEn: 'Peltier-Controlled Brass Condenser Bath (0–60 °C)',
      nameAr: 'حمام المكثف المبرّد بالبيلتيير (0 – 60 °C)',
      subtitleEn:
        'Cryogen-free thermoelectric condenser cooling from 0 °C (gasoline) to 60 °C (waxy diesel).',
      subtitleAr:
        'مكثف حراري دون مبردات خارجية يتراوح من 0 °C للبنزين إلى 60 °C لمنع تجمد شمع الديزل.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'An angled stainless/brass condenser tube immersed in a Peltier thermoelectric jacket condenses light gasoline ends at 0–1 °C without vapor loss and warms heavy waxy diesel cuts to 60 °C to prevent wax plugging.',
      descriptionAr:
        'أنبوب تكثيف مائل داخل غلاف حراري Peltier يعمل عند 0 °C لتكثيف الأبخرة الخفيفة للبنزين، ويرتفع حتى 60 °C في المقطرات الثقيلة لمنع تصلب البارافين داخل الأنبوب.',
      technicalSpecs: {
        condenserTemp: '0.0 °C to +60.0 °C Peltier PID',
        tubeMaterial: 'Seamless Brass / Stainless 316',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Volatility vs. Wax Solidification Control',
          titleAr: 'التحكم بتكثيف الخفيفات ومنع انسداد الشموع',
          contentEn:
            'Group 1/2 gasolines demand 0–1 °C condensing to minimize light-end evaporation loss, whereas Group 4 heavy fuels use 60 °C so high-pour-point paraffins drain smoothly.',
          contentAr:
            'تتطلب المجموعات الخفيفة (1 و2) تبريداً عند الصفر لمنع الفقد بالبخار، بينما تمنع حرارة 60 °C ترسب الشموع داخل أنبوب التكثيف في الديزل الثقيل.',
        },
      ],
    },
    {
      id: 'dist_optical_receiver',
      nameEn: 'Optical Meniscus Level Follower, Receiver Chamber & N₂ Fire Guard',
      nameAr: 'متتبّع المستوى الضوئي بالليزر وحجرة المخبار وإطفاء النيتروجين',
      subtitleEn:
        'Tracks 0.0–100.0 mL recovery to ±0.05 mL inside a cooled chamber with optical IBP drop detector.',
      subtitleAr:
        'يتابع تراكم السائل حتى ±0.05 mL مع كاشف ضوئي لأول قطرة IBP وصمام إطفاء غازي.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'An optical drip sensor at the condenser tip marks IBP the instant the first drop falls, while a motorized IR meniscus tracker follows liquid rise along the 100 mL cylinder inside a temperature-controlled chamber.',
      descriptionAr:
        'يلتقط حساس ضوئي أول قطرة متساقطة لتسجيل IBP، ويتحرك القارئ الليزري عمودياً مع السطح الهلالي لقياس نسبة الاسترداد عند كل درجة حرارة بدقة عالية.',
      technicalSpecs: {
        volumeResolution: '±0.05 mL Optical IR Stepper',
        fireProtection: 'Optical Flame Sensor + N₂ / CO₂ Purge',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Automated Meniscus Tracking & Fire Safety',
          titleAr: 'التتبع الليزري للقطرات والحماية التلقائية',
          contentEn:
            'Optical drop counting triggers exact IBP capture, while integrated thermal/IR flame sensors snap shut the heater door and purge inert nitrogen if flask breakage or flash occurs.',
          contentAr:
            'يضمن الحساس الضوئي دقة تسجيل أول قطرة وتصحيح حجم الفقد بالبخار، مع إخماد تلقائي بالنيتروجين عند رصد أي اشتعال طارئ داخل حجرة السخان.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_dist1',
      x: 0.25,
      y: 0.48,
      componentId: 'dist_heater_flask',
      labelEn: 'Engler Flask & IR Heater',
      labelAr: 'حجرة السخان ودورق إنغلر',
      roleType: 'core',
    },
    {
      id: 'hs_dist2',
      x: 0.27,
      y: 0.22,
      componentId: 'dist_pt100_vapor_sensor',
      labelEn: 'Pt-100 Vapor Probe',
      labelAr: 'مسبار البخار Pt-100',
      roleType: 'core',
    },
    {
      id: 'hs_dist3',
      x: 0.52,
      y: 0.38,
      componentId: 'dist_peltier_condenser',
      labelEn: 'Peltier Condenser Bath',
      labelAr: 'حمام المكثف المبرد',
      roleType: 'core',
    },
    {
      id: 'hs_dist4',
      x: 0.78,
      y: 0.56,
      componentId: 'dist_optical_receiver',
      labelEn: 'Optical Receiver & Guard',
      labelAr: 'المتتبع الضوئي للمخبار',
      roleType: 'core',
    },
  ],
};

export const GENERIC_POUR_CLOUD_POINT_DATA: Instrument = {
  id: 'generic_pour_cloud_point',
  nameEn: 'Automated Pour Point, Cloud Point & CFPP Cryogenic Analyzer (ASTM D97 / D2500 / D6371)',
  nameAr: 'جهاز نقطة الانسكاب والتغيم والانسداد البارد (Pour / Cloud / CFPP)',
  techniqueEn: 'Automated Cold Flow Properties / ASTM D97 / D2500 / D6371',
  techniqueAr: 'الخصائص الحرارية الباردة للوقود والزيوت (ASTM D97 / D2500 / D6371)',
  taglineEn:
    'Dual cryogenic cooling heads (-105 °C) for wax crystallization (Cloud Point), Pour Point & diesel CFPP',
  taglineAr:
    'رؤوس تبريد كريوجينية (-105 °C) لرصد بدء تبلور الشمع (التغيم) ونقطة الانسكاب وانسداد فلتر الديزل',
  descriptionEn:
    'A dual-head benchtop cryogenic cold-flow analyzer measuring Cloud Point (ASTM D2500/D5771), Pour Point (ASTM D97/D5950), and Cold Filter Plugging Point (CFPP — ASTM D6371 / EN 116) down to -105 °C without external chiller baths. Optical scatter rings detect sub-visible wax micro-crystals at Cloud Point, automated tilt/air-pulse servos sense fluid immobilization at Pour Point, and a 45-µm wire-mesh vacuum pipette tests diesel filterability.',
  descriptionAr:
    'جهاز تحليل خصائص الجريان البارد للوقود والزيوت بالبيلتيير المتدرج حتى -105 °C دون حمامات تبريد خارجية. يقيس بدقة نقطة التغيم (ASTM D2500) عبر تشتت الضوء من بلورات الشمع، ونقطة الانسكاب (ASTM D97) بالإمالة الآلية أو كاشف حركة السطح، ونقطة انسداد المرشح البارد CFPP للديزل (ASTM D6371 / EN 116) عبر سحب العينة بالتفريغ خلال شبكة معدنية قياسية 45 ميكرون.',
  workflowStepsEn: [
    'Fill the pre-cleaned glass test jar to the 45 mL etched mark with moisture-free diesel, biodiesel, or lubricating oil.',
    'Preheat sample in the pre-conditioning sleeve (e.g., 45 °C) if prior wax history exists, then seat into the cryogenic Peltier cooling jacket.',
    'Engage the active test head: optical coaxial scatter probe (Cloud Point), automated tilt/air-pulse sensor (Pour Point), or 45-µm mesh vacuum pipette (CFPP).',
    'Monitor live cooling ramp down to -105 °C until crystallization, no-flow threshold, or filter plugging > 60 s triggers automatic result capture and warming.',
  ],
  workflowStepsAr: [
    'تعبئة الأنبوب الزجاجي الجاف بالعينة الخالية من الماء الحر حتى علامة 45 mL القياسية.',
    'تسخين العينة مسبقاً عند 45 °C لإذابة البلورات السابقة عند الحاجة ثم إدخال الأنبوب في جاكيت التبريد الكريوجيني.',
    'اختيار رأس الاختبار المطلوب: حساس التشتت البصري (نقطة التغيم)، ذراع الإمالة الآلية (نقطة الانسكاب)، أو ماصة الشبكة 45 µm بالتفريغ (CFPP).',
    'تتبع منحنى التبريد التدريجي حتى التقاط أول تبلور شمعي أو توقف الجريان أو تجاوز زمن الشفط 60 ثانية ثم استرجاع النتيجة وتدفئة الكأس آلياً.',
  ],
  components: [
    {
      id: 'pc_peltier_cryo_deck',
      nameEn: 'Multi-Stage Cascade Peltier Cryogenic Block (-105 °C)',
      nameAr: 'منصة التبريد الكريوجيني متعددة المراحل بالبيلتيير (-105 °C)',
      subtitleEn:
        'CFC-free direct thermoelectric cooling jackets following exact ASTM stepped cooling baths.',
      subtitleAr:
        'جاكيت تبريد جاف فائق البرودة يغني عن حمامات الميثانول والثلج الجاف.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Cascaded Peltier modules paired with liquid-assisted heat-sink fins reproduce traditional stepped cold baths (0 °C, -18 °C, -33 °C, -51 °C, -69 °C) automatically inside sealed anodized aluminum wells.',
      descriptionAr:
        'وحدات بيلتيير متسلسلة تحاكي حمامات التبريد المتدرجة في المواصفة ASTM بدقة، وتخفض حرارة العينة بسلاسة من +50 °C حتى -105 °C بدون مذيبات تبريد قابلة للاشتعال.',
      technicalSpecs: {
        tempRange: '+50.0 °C down to -105.0 °C',
        coolingPrecision: '±0.1 °C Dual Pt-100 Jacket & Sample',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Stepped Jacket Cooling Profile',
          titleAr: 'التبريد المتدرج القياسي للوقود والزيوت',
          contentEn:
            'Reproducing exact ASTM D97 thermal lag prevents supercooling artifacts in lubricating base oils and ultra-low sulfur winter diesel blends.',
          contentAr:
            'ضبط معدل التبريد المتدرج يمنع ظاهرة فرط التبريد الوهمية ويضمن تطابق النتائج مع الحمامات المرجعية في الديزل الشتوي وزيوت التروس.',
        },
      ],
    },
    {
      id: 'pc_cloud_optical_head',
      nameEn: 'Coaxial Optical Scatter Head (Cloud Point ASTM D2500 / D5771)',
      nameAr: 'رأس الكشف البصري المحوري لنقطة التغيم (Cloud Point)',
      subtitleEn:
        'Detects initial paraffin wax crystal haze even in dark biodiesel and heavy fuels.',
      subtitleAr:
        'يرصد أول ظهور لبلورات الشمع المجهرية في الديزل والوقود الحيوي الداكن بدقة 0.1 °C.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A fiber-optic coaxial light ring illuminates the chilled bottom layer of the jar and senses abrupt forward/side light scatter as wax crystals nucleate at the Cloud Point temperature.',
      descriptionAr:
        'يوجّه حزمة ضوئية مرجعية نحو قاع الأنبوب المبرد ويلتقط تغيّر التشتت والانعكاس فور تشكل أولى نويات شمع البارافين عند نقطة التغيم.',
      technicalSpecs: {
        detectionSensitivity: '0.1 °C Cloud Step Resolution',
        optics: '8-Fiber Coaxial Dark-Fuel Compensated',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Wax Crystallization Onset Optics',
          titleAr: 'بصريات رصد تبلور البارافين',
          contentEn:
            'Dual reference photodiodes compensate for sample color intensity so transparent kerosene and amber biodiesel achieve identical ±1 °C repeatability.',
          contentAr:
            'يعوّض الكاشف المرجعي لون العينة الداكن بحيث تُقاس نقطة التغيم في الديزل الملون والكيروسين الصافي بنفس الموثوقية.',
        },
      ],
    },
    {
      id: 'pc_pour_tilt_servo',
      nameEn: 'Automated 45° Tilt & Optical Meniscus Pour-Point Head (ASTM D97 / D5950)',
      nameAr: 'ذراع الإمالة الآلية ومستشعر توقف السطح لنقطة الانسكاب (Pour Point)',
      subtitleEn:
        'Tests sample surface movement at every 1 °C or 3 °C step until complete gel immobilization.',
      subtitleAr:
        'يفحص حركة سطح الزيت أو الوقود كل 1 °C أو 3 °C آلياً حتى التوقف التام للانسكاب.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'At programmed temperature steps, the motorized sleeve tilts the jar and checks optical surface deflection for 5 seconds; the last temperature showing movement (or +3 °C above solid point) is logged as Pour Point.',
      descriptionAr:
        'تقوم الآلية بإمالة الأنبوب بلطف لمدة 5 ثوانٍ ومراقبة أي حركة للسطح الهلالي عبر مصفوفة بصرية لتحديد أدنى درجة حرارة يتدفق عندها الوقود أو الزيت.',
      technicalSpecs: {
        stepInterval: '3 °C (ASTM D97) or 1 °C High-Res (D5950)',
        compliance: 'ASTM D97 / D5950 / ISO 3016',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Pour Point Immobilization Logic',
          titleAr: 'منهجية تحديد توقف الانسكاب',
          contentEn:
            'Automated gentle tilting eliminates agitation-induced shear thinning that would artificially depress pour point in pour-point-depressant (PPD) treated lubricants.',
          contentAr:
            'تحافظ الإمالة المنتظمة على البنية الهلامية الحقيقية للزيت دون كسر شبكة الشمع بالاهتزاز اليدوي.',
        },
      ],
    },
    {
      id: 'pc_cfpp_mesh_pipette',
      nameEn: 'CFPP 45-µm Brass Wire-Mesh Vacuum Pipette Head (ASTM D6371 / EN 116)',
      nameAr: 'رأس ماصة التفريغ وشبكة 45 ميكرون لنقطة انسداد المرشح البارد (CFPP)',
      subtitleEn:
        'Draws 20 mL chilled diesel under regulated 200 mmH₂O vacuum across a standardized 45-µm screen.',
      subtitleAr:
        'يسحب 20 mL من الديزل المبرد تحت تفريغ 200 mmH₂O عبر شبكة نحاسية قياسية 45 µm.',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Simulates winter vehicle fuel-filter blockage: every 1 °C drop triggers a 2.0 kPa vacuum draw through a 45-µm brass mesh until wax crystals restrict flow past the 60-second limit.',
      descriptionAr:
        'يحاكي انسداد فلتر الديزل في المحركات شتاءً بسحب العينة كل 1 °C عبر شبكة قياسية بمسام 45 ميكرون حتى يتجاوز زمن امتلاء الحجرة 60 ثانية أو يتعذر السحب.',
      technicalSpecs: {
        filterMesh: '45 µm Standardized Brass Wire Screen',
        vacuumDraw: '200 ± 1 mmH₂O (1.96 kPa) Regulated',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Cold Filter Plugging & Additive Efficacy',
          titleAr: 'كفاءة إضافات تحسين الجريان البارد',
          contentEn:
            'While Cloud Point reflects pure wax nucleation, CFPP proves whether Cold Flow Improver (CFI) refinery additives shrink crystal size enough to pass a 45-µm engine filter.',
          contentAr:
            'يثبت اختبار CFPP فاعلية محسنات الجريان البارد المضافة في المصفاة لتصغير حجم بلورات الشمع ومنع انسداد فلاتر الشاحنات في الأجواء المتجمدة.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_pc1',
      x: 0.45,
      y: 0.62,
      componentId: 'pc_peltier_cryo_deck',
      labelEn: 'Cascade Peltier Deck',
      labelAr: 'منصة التبريد الكريوجيني',
      roleType: 'core',
    },
    {
      id: 'hs_pc2',
      x: 0.30,
      y: 0.32,
      componentId: 'pc_cloud_optical_head',
      labelEn: 'Cloud Point Optics',
      labelAr: 'حساس التغيم البصري',
      roleType: 'core',
    },
    {
      id: 'hs_pc3',
      x: 0.48,
      y: 0.28,
      componentId: 'pc_pour_tilt_servo',
      labelEn: 'Pour Point Tilt Servo',
      labelAr: 'ذراع الإمالة للانسكاب',
      roleType: 'core',
    },
    {
      id: 'hs_pc4',
      x: 0.68,
      y: 0.34,
      componentId: 'pc_cfpp_mesh_pipette',
      labelEn: 'CFPP 45-µm Pipette',
      labelAr: 'ماصة شبكة 45 µm CFPP',
      roleType: 'core',
    },
  ],
};

export const GENERIC_RVP_VAPOR_PRESSURE_DATA: Instrument = {
  id: 'generic_rvp_vapor_pressure',
  nameEn: 'Automated Mini-Method Reid Vapor Pressure Analyzer (ASTM D5191 / D6378)',
  nameAr: 'محلل ضغط البخار الجاف للوقود والنفط الخام (Mini-RVP ASTM D5191 / D6378)',
  techniqueEn: 'Triple-Expansion Vapor Pressure / ASTM D5191 / ASTM D6378',
  techniqueAr: 'قياس ضغط البخار بطريقة التمدد الثلاثي (ASTM D5191 / D6378 / EN 13016)',
  taglineEn:
    'Dry Vapor Pressure Equivalent (DVPE) in 5 minutes using 1–10 mL chilled gasoline, LPG/crude & solvents',
  taglineAr:
    'تحديد ضغط البخار المكافئ الجاف DVPE خلال 5 دقائق بعينة 1–10 mL للبنزين والمذيبات والخام',
  descriptionEn:
    'A compact, mercury-free mini-method Reid Vapor Pressure (RVP) analyzer operating per ASTM D5191 (gasoline/oxygenates, 4:1 V/L ratio at 37.8 °C) and ASTM D6378 (triple-expansion method for crude oil and volatile hydrocarbons). A Peltier-thermostatted precision piston creates an exact vacuum/4:1 vapor-liquid chamber, eliminating air interference and calculating DVPE (kPa / psi) with ±0.2 kPa repeatability.',
  descriptionAr:
    'محلل ضغط بخار ريد المصغر الخالي من الزئبق (Mini-Method RVP) وفق المواصفتين ASTM D5191 للبنزين والأوكسجينات و ASTM D6378 بطريقة التمدد الثلاثي للنفط الخام والمذيبات. يسحب المحلل حجماً دقيقاً عبر إبرة مبرّدة داخل حجرة مكبسية مضبوطة عند 37.8 °C مع نسبة بخار إلى سائل 4:1 لحساب ضغط البخار الكلي وضغط البخار الجاف المكافئ DVPE بدقة ±0.2 kPa.',
  workflowStepsEn: [
    'Chill the 4 mL septum vial or pressurized floating-piston cylinder to 0–1 °C and verify air-saturation conditioning if running ASTM D5191.',
    'Rinse the internal stainless piston chamber with clean nitrogen or test fuel, then pierce the septum vial via the chilled suction capillary.',
    'Aspirate exact sample volume (1.0 mL), seal the inlet micro-valve, and retract the precision stepper piston to expand the chamber to a 4:1 vapor-to-liquid ratio.',
    'Equilibrate at 37.80 ± 0.05 °C with high-speed shaking; read Total Vapor Pressure (P_tot) and convert automatically to DVPE (kPa / psi) via EPA/ASTM correlation.',
  ],
  workflowStepsAr: [
    'تبريد قارورة العينة ذات الغطاء الحاجز (Septum) عند 0–1 °C وتهيئة إشباع الهواء إذا طُبقت طريقة ASTM D5191.',
    'تنظيف حجرة المكبس الداخلية بغاز النيتروجين الجاف ثم إنزال إبرة الشفط المبرّدة داخل القارورة.',
    'سحب حجم عينة دقيق (1.0 mL)، إغلاق الصمام الميكروي، وسحب المكبس الدقيق لتكوين نسبة فراغ بخاري إلى سائل 4:1.',
    'تحقيق التوازن الحراري عند 37.80 ± 0.05 °C مع الرج، وقراءة الضغط الكلي وتحويله آلياً إلى ضغط البخار الجاف DVPE بوحدة kPa و psi.',
  ],
  components: [
    {
      id: 'rvp_triple_expansion_piston',
      nameEn: 'Peltier-Thermostatted Triple-Expansion Piston Cell (37.8 °C)',
      nameAr: 'حجرة المكبس الحرارية ثلاثية التمدد (37.8 °C)',
      subtitleEn:
        'Machined 316L stainless measuring chamber creating exact 4:1 V/L vacuum expansion.',
      subtitleAr:
        'أسطوانة قياس غير قابلة للصدأ تضبط نسبة البخار إلى السائل 4:1 آلياً دون ملامسة ماء.',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Instead of bulky 37.8 °C water baths and 130 mL bombs (ASTM D323), a motorized stepper piston expands 1 mL of chilled fuel into a 5 mL vacuum cell heated to 37.80 °C, allowing triple-expansion dissolved-gas subtraction (D6378).',
      descriptionAr:
        'يستعيض عن قنبلة ريد الضخمة والحمام المائي بحجرة مكبسية دقيقة تتمدد آلياً إلى 4:1 وتحسب الغاز المنحل بطريقة التمدد الثلاثي دون تسرب للخفيفات.',
      technicalSpecs: {
        chamberTemp: '0.0 °C to 120.0 °C (37.80 ± 0.02 °C std)',
        vlRatio: '4:1 Exact (plus 0.02:1 to 4:1 D6378)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Dry Mini-Method & Triple-Expansion Advantage',
          titleAr: 'ميزة الطريقة الجافة والتمدد الثلاثي D6378',
          contentEn:
            'Measuring dry eliminates water contamination bias in ethanol-blended E10/E85 gasolines while triple expansion separates dissolved air/methane from true hydrocarbon vapor pressure.',
          contentAr:
            'القياس الجاف يمنع تفاعل الإيثانول في البنزين مع الماء، كما تعزل خطوات التمدد الثلاثي ضغط الهواء المذاب بدقة تامة.',
        },
      ],
    },
    {
      id: 'rvp_pressure_transducer',
      nameEn: 'High-Accuracy Silicon Piezoresistive Absolute Pressure Transducer',
      nameAr: 'محوّل الضغط المطلق عالي الدقة (Piezo-Silicon Sensor)',
      subtitleEn:
        'Reads 0 to 1000 kPa absolute vapor pressure with ±0.1 kPa resolution and zero hysteresis.',
      subtitleAr:
        'يقيس الضغط المطلق حتى 1000 kPa بدقة ±0.1 kPa ومقاومة تامة للأبخرة العطرية.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Flush-mounted stainless diaphragm pressure sensor bonded directly to the expansion dome measures equilibrated vapor pressure every 100 ms to confirm true plateau stability.',
      descriptionAr:
        'حساس ضغط مطلق ذو غشاء فولاذي مدمج في قبة الحجرة يراقب ثبات الضغط لحظياً لتحديد لحظة الاتزان الترموديناميكي الحقيقي.',
      technicalSpecs: {
        pressureSpan: '0 – 1,000 kPa (0 – 145 psi)',
        repeatability: '±0.2 kPa (ASTM D5191)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'DVPE Conversion & EPA Compliance',
          titleAr: 'تحويل القراءة إلى DVPE وضوابط البيئة',
          contentEn:
            'Microprocessor applies ASTM D5191 DVPE = 0.965 · P_tot − 3.78 kPa (or EPA RFG equation) to flag seasonal volatility limits and vapor-lock protection.',
          contentAr:
            'يطبق المعالج معادلة ASTM D5191 لحساب DVPE والتحقق من عدم تجاوز الحدود البيئية لتبخر الوقود صيفاً.',
        },
      ],
    },
    {
      id: 'rvp_chilled_suction_probe',
      nameEn: 'Chilled Capillary Suction Needle & Septum Vial Carousel',
      nameAr: 'إبرة الشفط المبرّدة ودوار قوارير العينات المغلقة',
      subtitleEn:
        'Transfers 1–3 mL volatile fuel directly through vial septum without vapor flashing.',
      subtitleAr:
        'تسحب العينة عبر غطاء القارورة المحكم دون تعريض البنزين الطيار للجو.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Pierces sealed 4 mL septum vials or connects via high-pressure fitting to crude oil floating-piston cylinders (FPC), preventing light-end C4/C5 butane flash-off during transfer.',
      descriptionAr:
        'تثقب إبرة مزدوجة الجدران غطاء القارورة المغلقة أو تتصل بأسطوانة المكبس العائم للنفط الخام لضمان بقاء البيوتان والبنتان داخل العينة.',
      technicalSpecs: {
        sampleVolume: '1.0 mL (2.2 mL total incl. rinse)',
        inletCompatibility: '4 mL Septum Vials & FPC Crude Bombs',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Loss-Free Volatile Hydrocarbon Sampling',
          titleAr: 'سحب العينات الطيارة دون فقدان البيوتان',
          contentEn:
            'Chilling and closed septum piercing preserve high-volatility butane spikes critical for winter cold-start specification and pipeline Reid blending.',
          contentAr:
            'يمنع السحب المغلق تطاير المركبات الخفيفة C4–C5 التي ترفع ضغط البخار الحقيقي للوقود.',
        },
      ],
    },
    {
      id: 'rvp_clean_purge_manifold',
      nameEn: 'Automated Dry-Air / Nitrogen Purge & Solvent Flush Valve Block',
      nameAr: 'صمامات التنظيف والتجفيف الآلي بالنيتروجين والهواء الجاف',
      subtitleEn:
        'High-pressure inert purge clears heavy crude and high-boiling residues between runs.',
      subtitleAr:
        'دورة كنس بالنيتروجين والضغط لإزالة بقايا الخام والمذيبات ومنع التلوث المتبادل.',
      roleType: 'core',
      visualKey: 'valve',
      descriptionEn:
        'Zero-dead-volume Kalrez solenoid valves flush the chamber with dry nitrogen/air and optional light solvent rinse, passing automated dry-cell vacuum leak verification before next aspiration.',
      descriptionAr:
        'صمامات كالريز مقاومة للمذيبات العطرية تقوم بتنظيف الحجرة وتجفيفها بالغاز الجاف وإجراء فحص إحكام التفريغ قبل بدء العينة التالية.',
      technicalSpecs: {
        sealMaterial: 'Kalrez Perfluoroelastomer (FFKM)',
        cycleTime: '5 Minutes Total Run-to-Run',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Carryover Elimination & Leak Self-Check',
          titleAr: 'فحص التسريب الذاتي ومنع التداخل',
          contentEn:
            'Before every test, the piston pulls vacuum and monitors pressure drift (< 0.1 kPa/min) to guarantee airtight seals.',
          contentAr:
            'يفحص الجهاز إحكام المكبس تحت التفريغ قبل كل عينة للتأكد من عدم وجود أي تسريب هوائي يفسد قراءة الضغط.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_rvp1',
      x: 0.34,
      y: 0.38,
      componentId: 'rvp_triple_expansion_piston',
      labelEn: '37.8 °C Piston Cell',
      labelAr: 'حجرة المكبس 37.8 °C',
      roleType: 'core',
    },
    {
      id: 'hs_rvp2',
      x: 0.35,
      y: 0.19,
      componentId: 'rvp_pressure_transducer',
      labelEn: 'Absolute Pressure Sensor',
      labelAr: 'محوّل الضغط المطلق',
      roleType: 'core',
    },
    {
      id: 'hs_rvp3',
      x: 0.72,
      y: 0.52,
      componentId: 'rvp_chilled_suction_probe',
      labelEn: 'Chilled Vial Sampler',
      labelAr: 'إبرة السحب المبردة',
      roleType: 'core',
    },
    {
      id: 'hs_rvp4',
      x: 0.56,
      y: 0.68,
      componentId: 'rvp_clean_purge_manifold',
      labelEn: 'N₂ Purge Manifold',
      labelAr: 'صمامات التنظيف والتجفيف',
      roleType: 'core',
    },
  ],
};

export const GENERIC_OCTANE_CETANE_ANALYZER_DATA: Instrument = {
  id: 'generic_octane_cetane_analyzer',
  nameEn: 'NIR Optical Octane & Cetane Number Fuel Analyzer (ASTM D2699 / D2700 / D613)',
  nameAr: 'محلل رقم الأوكتان والسيتان الطيفي للوقود (NIR Octane & Cetane Analyzer)',
  techniqueEn: 'Near-Infrared Fuel Chemometrics / ASTM D2699 / D2700 / D613',
  techniqueAr: 'التحليل الطيفي بالأشعة تحت الحمراء القريبة للوقود (ASTM D2699 / D2700 / D613)',
  taglineEn:
    'Rapid 20-second RON, MON, AKI & Cetane Number + oxygenates/aromatics without CFR knock-engine delay',
  taglineAr:
    'قياس سريع خلال 20 ثانية لرقم الأوكتان RON/MON ورقم السيتان CN والأوكسجينات والعطريات',
  descriptionEn:
    'A ruggedized solid-state Near-Infrared (NIR, 800–1100 nm) transmission fuel analyzer correlating C–H overtone vibrational bands via PLS chemometrics to deliver Research Octane Number (RON — ASTM D2699), Motor Octane Number (MON — ASTM D2700), Anti-Knock Index ((R+M)/2), Cetane Number / Index (ASTM D613 / D4737), and % ethanol/MTBE/aromatics in 20 seconds on a 75 mL sample.',
  descriptionAr:
    'جهاز تحليل طيفي بالأشعة تحت الحمراء القريبة (NIR 800–1100 nm) مزوّد بنماذج معايرة كيميائية إحصائية PLS لتقدير رقم الأوكتان البحثي RON والمحركي MON ومؤشر مقاومة الطرق AKI للبنزين، ورقم السيتان CN ومؤشر السيتان CI للديزل، بالإضافة إلى نسب الإيثانول والـ MTBE والمركبات العطرية خلال 20 ثانية باستخدام 75 mL فقط من العينة.',
  workflowStepsEn: [
    'Run the built-in optical polystyrene / empty-well dark-current check to verify wavelength alignment.',
    'Pour 75 mL clear fuel (gasoline or diesel) into the precision quartz/borosilicate sample cup avoiding air bubbles.',
    'Seat the cup inside the gold-plated light-lock optical well and close the shielded top cover.',
    'Press Measure; the 14-band NIR LED interferometer acquires transmission spectra in 20 seconds and outputs RON, MON, AKI, Cetane Number, and Oxygenates.',
  ],
  workflowStepsAr: [
    'إجراء الفحص البصري المرجعي اليومي (Dark & Reference Check) للتحقق من ثبات الطول الموجي.',
    'سكب 75 mL من عينة البنزين أو الديزل الصافية في الكوب البصري القياسي مع تجنب الفقاعات.',
    'وضع الكوب داخل الحجرة الذهبية العازلة للضوء وإغلاق الغطاء العلوي المحكم.',
    'بدء القياس لمدة 20 ثانية للحصول فوراً على RON و MON ومؤشر الطرق (R+M)/2 ورقم السيتان ونسبة الإيثانول.',
  ],
  components: [
    {
      id: 'oct_nir_interferometer',
      nameEn: '14-Band Solid-State NIR Optical Source & Silicon Photodiode Array',
      nameAr: 'مصفوفة مصابيح NIR الصلبة وكاشف السيليكون الطيفي (800–1100 nm)',
      subtitleEn:
        'Zero-moving-parts 14-wavelength narrowband filter array immune to refinery vibration.',
      subtitleAr:
        'نظام بصري صلب بدون أجزاء متحركة يغطي نطاق توافقيات الروابط الكربوهيدروجينية بدقة.',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Uses 14 temperature-stabilized narrowband interference filters across 810–1045 nm to resolve methyl (CH₃), methylene (CH₂), aromatic C–H, and O–H oxygenate overtone absorbances cleanly.',
      descriptionAr:
        'يحلل امتصاص توافقيات روابط الميثيل CH₃ والميثيلين CH₂ والعطريات والكحوليات عبر 14 حزمة طول موجي ضيقة مثبتة حرارياً لتمييز الأيزوبارافينات عالية الأوكتان عن البارافينات الخطية.',
      technicalSpecs: {
        spectralBand: '810 – 1045 nm (14 Narrowband Channels)',
        scanSpeed: '< 20 Seconds per Sample (32 Averages)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Hydrocarbon Branching & Octane Correlation',
          titleAr: 'علاقة البنية الجزيئية برقم الأوكتان والسيتان',
          contentEn:
            'Branched iso-alkanes display sharp CH₃ third-overtone bands raising RON/MON, whereas straight-chain n-paraffins increase CH₂ band intensity and boost diesel Cetane Number.',
          contentAr:
            'تزيد المتفرعات الألكانية من امتصاص حزم CH₃ فترفع رقم الأوكتان، بينما تعزز السلاسل الخطية الطويلة امتصاص CH₂ وتزيد رقم السيتان في الديزل.',
        },
      ],
    },
    {
      id: 'oct_gold_cuvette_well',
      nameEn: 'Gold-Plated Thermostatted 75 mL Cuvette Well & Light-Lock Lid',
      nameAr: 'حجرة الكوب البصري المطلية بالذهب (75 mL) وغطاء عزل الضوء',
      subtitleEn:
        '75 mm optical path length thermostatted chamber blocking external UV/visible stray light.',
      subtitleAr:
        'مسار بصري بطول 75 مم مضبوط حرارياً لمنع انحراف الكثافة والضوء الشارد.',
      roleType: 'core',
      visualKey: 'sample_chamber',
      descriptionEn:
        'Machined anodized/gold-lined well maintains stable fuel temperature so refractive index and density fluctuations never bias NIR absorbance measurements.',
      descriptionAr:
        'تحافظ الحجرة المعزولة على ثبات حرارة الوقود والانطباق التام للكوفيت الزجاجي لمنع دخول ضوء المختبر إلى كاشف السيليكون.',
      technicalSpecs: {
        cuvettePath: '75 mm Optical Borosilicate Jar (75 mL)',
        tempControl: 'Thermal Compensation + Sample Temp Sensor',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Long-Path Third-Overtone Sensitivity',
          titleAr: 'حساسية المسار البصري الطويل',
          contentEn:
            'A long 75 mm optical path boosts weak third-overtone CH and OH bands enough to quantify 0.1% ethanol/MTBE adulteration without dilution.',
          contentAr:
            'يضاعف المسار البصري 75 مم إشارة الامتصاص الضعيفة لتمييز فروق 0.2 وحدة أوكتان بدقة عالية.',
        },
      ],
    },
    {
      id: 'oct_pls_chemometrics',
      nameEn: 'Multi-Fuel PLS Chemometric Regression Engine (Gasoline & Diesel)',
      nameAr: 'محرك المعايرة الإحصائية PLS المتعدد للبنزين والديزل',
      subtitleEn:
        'Pre-calibrated against >1,200 CFR F1/F2/F5 engine runs (ASTM D2699 / D2700 / D613).',
      subtitleAr:
        'معايرة مسبقة على أكثر من 1200 عينة مرجعية من محركات CFR القياسية.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Partial Least Squares (PLS) regression maps multi-wavelength absorbance vectors simultaneously into RON (65–115), MON (60–105), AKI, Cetane Number (30–75), Biodiesel %, and Ethanol/MTBE % with outlier Mahalanobis H-distance flagging.',
      descriptionAr:
        'يحوّل الأطياف فوراً باستخدام نماذج الانحدار الجزئي PLS إلى RON و MON و AKI ورقم السيتان ونسب المضافات، مع تحذير إحصائي تلقائي للعينات الشاذة.',
      technicalSpecs: {
        octaneAccuracy: '±0.2 – 0.4 Octane Units (vs CFR Engine)',
        cetaneAccuracy: '±0.5 – 0.8 Cetane Units (vs D613)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Rapid Refinery Blending vs. CFR Engine Verification',
          titleAr: 'سرعة ضبط خلط المصافي مقارنة بمحرك CFR',
          contentEn:
            'Delivers instant tank-blending guidance in 20 seconds instead of 45-minute CFR knock-engine testing, saving fuel volume and laboratory throughput.',
          contentAr:
            'يوفر نتائج فورية لضبط خلط خزانات المصافي خلال ثوانٍ قبل الاعتماد النهائي على محرك الاحتراق المرجعي.',
        },
      ],
    },
    {
      id: 'oct_field_thermal_chassis',
      nameEn: 'Spark-Safe Rugged Chassis, Cooling Fins & Fuel-Resistant Keypad',
      nameAr: 'الهيكل الصناعي الآمن ومشتت الحرارة ولوحة التشغيل المقاومة للوقود',
      subtitleEn:
        'Solvent-sealed aluminum housing with side thermal fins and instant PDF/LIMS printout.',
      subtitleAr:
        'هيكل محكم مقاوم لأبخرة الوقود والمذيبات مع منفذ LIMS وطابعة حرارية.',
      roleType: 'core',
      visualKey: 'electronics',
      descriptionEn:
        'Engineered for both central petrochemical QC benches and refinery tank-farm shelters with chemical-resistant membrane controls and rechargeable/AC power.',
      descriptionAr:
        'مصمم للعمل في المختبرات البتروكيميائية ونقاط الفحص الميدانية للمحطات بفضل مقاومته لأبخرة البنزين ووجود مشتت حراري جانبي.',
      technicalSpecs: {
        outputs: 'RON, MON, (R+M)/2, CN, CI, EtOH%, MTBE%, Arom%',
        interface: 'Touchscreen + RS-232 / USB LIMS Export',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Downstream Blending & Customs Screening',
          titleAr: 'مراقبة خلط الوقود وفحص الغش التجاري',
          contentEn:
            'Flags illegally blended low-octane naphtha, excess methanol/MTBE, or off-spec diesel Cetane in customs and fuel terminal inspections.',
          contentAr:
            'يكشف الغش بخلط النافتا أو الميثانول غير المطابق في محطات الوقود والموانئ خلال أقل من دقيقة.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_oct1',
      x: 0.44,
      y: 0.34,
      componentId: 'oct_gold_cuvette_well',
      labelEn: 'Gold Cuvette Well (75 mL)',
      labelAr: 'حجرة الكوب الذهبية',
      roleType: 'core',
    },
    {
      id: 'hs_oct2',
      x: 0.36,
      y: 0.56,
      componentId: 'oct_nir_interferometer',
      labelEn: '14-Band NIR Optics',
      labelAr: 'بصريات 14 حزمة NIR',
      roleType: 'core',
    },
    {
      id: 'hs_oct3',
      x: 0.66,
      y: 0.48,
      componentId: 'oct_pls_chemometrics',
      labelEn: 'PLS Fuel Engine',
      labelAr: 'معالج المعايرة PLS',
      roleType: 'core',
    },
    {
      id: 'hs_oct4',
      x: 0.22,
      y: 0.66,
      componentId: 'oct_field_thermal_chassis',
      labelEn: 'Rugged Chassis & Fins',
      labelAr: 'الهيكل والمشتت الحراري',
      roleType: 'core',
    },
  ],
};

export const GENERIC_GC_MS_DATA: Instrument = {
  id: 'generic_gc_ms',
  nameEn: 'Gas Chromatography–Single/Triple Quadrupole Mass Spectrometer (GC-MS)',
  nameAr: 'كروماتوغرافيا الغاز المقترنة بمطياف الكتلة (GC-MS Quadrupole)',
  techniqueEn: 'Capillary GC + Electron Impact Mass Spectrometry (EI 70 eV / NIST)',
  techniqueAr: 'كروماتوغرافيا الغاز ومطيافية الكتلة بالتأين الإلكتروني (GC-MS / EI 70 eV)',
  taglineEn:
    'Definitive molecular identification (NIST library) & sub-ppb quantification for BTX, PAHs, VOCs & nitrosamines',
  taglineAr:
    'تعريف جزيئي مؤكد (مكتبة NIST) وقياس فائق الحساسية sub-ppb للـ BTX والهيدروكربونات العطرية والـ VOCs',
  descriptionEn:
    'A coupled Gas Chromatograph–Mass Spectrometer (GC-MS) joining a precision capillary GC oven and liquid/headspace autosampler via a heated stainless/ceramic transfer line to a high-vacuum Electron Impact (EI 70 eV) Quadrupole Mass Selective Detector (MSD). Essential in petrochemicals for ASTM D5769 aromatics, PIONA fingerprinting, and refinery sulfur/oxygenate speciation, as well as pharma USP <467> nitrosamines/extractables and EPA 8270/524.2 environmental VOCs/PAHs.',
  descriptionAr:
    'منظومة تحليل متكاملة تجمع بين كروماتوغرافيا الغاز الشعرية عالية الدقة ومطياف الكتلة رباعي الأقطاب (Quadrupole MSD) متصلين عبر خط نقل مسخّن حتى 350 °C. يقوم المصدر الأيوني بالتأين الإلكتروني القياسي (EI 70 eV) وتفريز الأيونات بدقة الكتلة للشحنة (m/z 10–1050) في وضع المسح الكامل (Full Scan لمكتبة NIST) أو الرصد الأيوني الانتقائي (SIM). يُعد المرجع الأعلى لتحليل العطريات في البنزين (ASTM D5769) ومركبات الـ PAHs والملوثات الطيارة والنيتروزامينات الدوائية.',
  workflowStepsEn: [
    'Verify helium carrier flow (1.0–1.5 mL/min), turbomolecular high vacuum (< 2×10⁻⁵ Torr), and run daily PFTBA Perfluorotributylamine autotune.',
    'Load 2 mL crimp/screw autosampler vials onto the robotic turret and program split/splitless inlet (280 °C) and capillary temperature ramp (40 °C → 320 °C).',
    'Acquire chromatographic separation and 70 eV Electron Impact fragmentation across Full Scan (m/z 35–550) for NIST library matching and SIM channels for trace target quantitation.',
    'Confirm compound identity via Retention Index (RI) + NIST Spectral Match Factor (> 850) and quantify peak areas against deuterated internal standards (e.g., Benzene-d₆ / Phenanthrene-d₁₀).',
  ],
  workflowStepsAr: [
    'التحقق من تدفق غاز الهيليوم الحامل (99.999%) ووصول التفريغ التوربيني إلى < 2×10⁻⁵ Torr ثم إجراء المعايرة التلقائية Autotune بمادة PFTBA.',
    'ترتيب قوارير العينات في الحاقن الآلي وضبط حرارة الحاقن (280 °C) وبرنامج تسخين عمود الكابيلاري (40 °C → 320 °C).',
    'تشغيل الفصل الكروماتوغرافي مع التأين الإلكتروني (70 eV) والتقاط الطيف في وضعي Full Scan (لمطابقة مكتبة NIST) و SIM (للتراكيز النزرة جداً).',
    'تأكيد هوية كل قمة بمؤشر الاحتباس RI ونسبة التطابق الطيفي (> 850) وحساب التركيز باستخدام المعايير الداخلية الديوتيرية.',
  ],
  components: [
    {
      id: 'gcms_capillary_gc_oven',
      nameEn: 'Capillary GC Tower, Split/Splitless Inlet & Robotic Liquid Autosampler',
      nameAr: 'وحدة GC الشعرية، الحاقن المنقسم/غير المنقسم والبرج الآلي للعينات',
      subtitleEn:
        'Electronic Pneumatic Control (EPC) inlet + fast-ramp capillary oven (up to 450 °C) + 150-vial turret.',
      subtitleAr:
        'تحكم إلكتروني بضغط الهيليوم وحاقن منقسم/غير منقسم مع فرن كابيلاري حتى 450 °C وبرج حقن آلي.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Volatilizes liquid/headspace mixtures in a deactivated glass liner and resolves complex isomers across a 30 m × 0.25 mm × 0.25 µm fused-silica capillary column with ±0.008 min retention precision.',
      descriptionAr:
        'يبخّر العينات داخل حاقن مزوّد ببطانة زجاجية خاملة ويفصل المتصاوغات الهيدروكربونية على عمود كابيلاري شعري طويل بتكرارية زمنية ±0.008 دقيقة.',
      technicalSpecs: {
        ovenRamp: 'Ambient +4 °C to 450 °C (120 °C/min)',
        autosampler: '150-Vial Tower (0.1 – 50 µL Precision Syringe)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Capillary Resolution & Retention Locking',
          titleAr: 'قوة الفصل الشعرية وتثبيت زمن الاحتباس',
          contentEn:
            'Retention Time Locking (RTL) holds carrier pressure constant across column trims so NIST retention indices align seamlessly.',
          contentAr:
            'يحافظ تثبيت زمن الاحتباس RTL على ثبات أزمنة القمم مع برامج المكتبات الطيفية عبر دورات الصيانة.',
        },
      ],
    },
    {
      id: 'gcms_heated_transfer_line',
      nameEn: 'Heated Capillary Transfer Line Interface (350 °C)',
      nameAr: 'خط النقل المسخّن بين عمود الـ GC ومصدر مطياف الكتلة (350 °C)',
      subtitleEn:
        'Isothermal vacuum-sealed capillary guide preventing high-boiling PAH/wax condensation.',
      subtitleAr:
        'ممر مفرّغ مسخّن يمنع تكثف المركبات الثقيلة والهيدروكربونات متعددة الحلقات عند الانتقال للكتلة.',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'Guides the capillary column exit directly to the Electron Impact source mouth inside a PID-heated sheath (typically 280–320 °C) with zero cold spots.',
      descriptionAr:
        'يوصل نهاية العمود الشعري مباشرة إلى فوهة مصدر الأيونات داخل غلاف حراري متجانس لمنع اتساع القمم أو ترسب المركبات الثقيلة.',
      technicalSpecs: {
        interfaceTemp: 'Up to 350 °C PID Isothermal',
        deadVolume: 'Zero-Dead-Volume Direct Capillary Insertion',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Cold-Spot Elimination for Heavy Ends',
          titleAr: 'منع البقع الباردة للمركبات الثقيلة',
          contentEn:
            'Any cool zone along the transfer bridge broadens C20–C40 hydrocarbon and PAH peaks; tight PID regulation guarantees sharp elution straight into vacuum.',
          contentAr:
            'يضمن ضبط حرارة خط النقل بقاء المركبات الثقيلة C20–C40 في الحالة الغازية حتى لحظة تأينها.',
        },
      ],
    },
    {
      id: 'gcms_ei_quadrupole',
      nameEn: '70 eV Electron Impact (EI) Source & Gold-Quartz Quadrupole Analyzer',
      nameAr: 'مصدر التأين الإلكتروني (70 eV) ومحلل الكتلة رباعي الأقطاب (Quadrupole)',
      subtitleEn:
        'Turbo-pumped high-vacuum mass filter (m/z 10–1050) running simultaneous Scan & SIM modes.',
      subtitleAr:
        'مصفاة كتلية عالية التفريغ تفرز الأيونات بدقة m/z 10–1050 في وضعي Scan و SIM.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A dual-filament rhenium/tungsten EI source (70 eV) generates standardized reproducible fragment fingerprints matched against >300,000 NIST/Wiley spectra while hyperbolic gold-quartz quadrupole rods filter ions by RF/DC stability.',
      descriptionAr:
        'تقوم حزمة إلكترونات 70 eV بتشظية الجزيئات إلى بصمة كتلية قياسية مطابقة لمكتبة NIST العالمية، بينما تفرز قضبان الكوارتز الذهبية الأيونات بتناوب RF/DC حتى كاشف المضاعف الإلكتروني.',
      technicalSpecs: {
        massRange: 'm/z 10 – 1,050 amu (Unit Mass Resolution)',
        scanRate: 'Up to 20,000 u/s (Simultaneous Scan / SIM)',
        sensitivity: 'OFN 1 pg IDL ≤ 10 fg (S/N ≥ 1500:1)',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'PFTBA Autotune & Scan/SIM Selectivity',
          titleAr: 'المعايرة بـ PFTBA والجمع بين المسح والانتقاء',
          contentEn:
            'PFTBA locks diagnostic ions at m/z 69, 219, and 502; Selected Ion Monitoring (SIM) amplifies trace sensitivity 100× for ppt benzene, nitrosamines, and benzo[a]pyrene.',
          contentAr:
            'تعاير مادة PFTBA دقة الكتلة عند 69 و 219 و 502، ويرفع وضع SIM الحساسية 100 ضعفاً لكشف الملوثات عند حدود أجزاء بالتريليون.',
        },
      ],
    },
    {
      id: 'gcms_turbo_vacuum_nist',
      nameEn: 'Turbomolecular High-Vacuum Pump, Roughing Pump & NIST Data Station',
      nameAr: 'مضخة التفريغ التوربينية الفائقة ومحطة بيانات ومكتبة NIST',
      subtitleEn:
        'Maintains < 2×10⁻⁵ Torr collision-free ion flight path with real-time spectral deconvolution.',
      subtitleAr:
        'تحفظ التفريغ < 2×10⁻⁵ Torr لمنع تصادم الأيونات مع معالجة فورية لمطابقة مكتبة NIST.',
      roleType: 'core',
      visualKey: 'electronics',
      descriptionEn:
        'Dual-stage rotary/scroll roughing pump backs a 255 L/s air-cooled turbomolecular pump monitored by an integrated Pirani/cold-cathode vacuum gauge and automated spectral deconvolution workstation.',
      descriptionAr:
        'تؤمّن المضخة التوربينية فائقة السرعة مدعوماً بمضخة تفريغ أولية مساراً خالياً من التصادمات للأيونات حتى الكاشف، مع حاسوب فصل طيفي متكامل لمطابقة مكتبات NIST/ASTM.',
      technicalSpecs: {
        vacuumLevel: '1.0 – 3.0 × 10⁻⁵ Torr @ 1.2 mL/min He',
        libraryMatch: 'NIST / EPA / ASTM Spectral Deconvolution',
      },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Collision-Free Mean Free Path & Deconvolution',
          titleAr: 'التفريغ الفائق وفك تداخل القمم الطيفية',
          contentEn:
            'High vacuum extends ion mean free path beyond 1 meter so co-eluting petrochemical isomers can be cleanly deconvolved mathematically by extracted ion profiles.',
          contentAr:
            'يسمح التفريغ العالي بفك تداخل القمم الهيدروكربونية المتقاربة رياضياً عبر تتبع الأيونات المميزة لكل مركب.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_gcms1',
      x: 0.28,
      y: 0.44,
      componentId: 'gcms_capillary_gc_oven',
      labelEn: 'GC Oven & Autosampler',
      labelAr: 'فرن GC والحاقن الآلي',
      roleType: 'core',
    },
    {
      id: 'hs_gcms2',
      x: 0.48,
      y: 0.36,
      componentId: 'gcms_heated_transfer_line',
      labelEn: 'Heated Transfer Line',
      labelAr: 'خط النقل المسخّن',
      roleType: 'core',
    },
    {
      id: 'hs_gcms3',
      x: 0.66,
      y: 0.46,
      componentId: 'gcms_ei_quadrupole',
      labelEn: '70 eV Quadrupole MSD',
      labelAr: 'مطياف الكتلة Quadrupole',
      roleType: 'core',
    },
    {
      id: 'hs_gcms4',
      x: 0.80,
      y: 0.62,
      componentId: 'gcms_turbo_vacuum_nist',
      labelEn: 'Turbo Vacuum & NIST',
      labelAr: 'التفريغ التوربيني و NIST',
      roleType: 'core',
    },
  ],
};

export const PETROCHEMICAL_EXTRA_INSTRUMENTS: Instrument[] = [
  GENERIC_ASTM_DISTILLATION_DATA,
  GENERIC_POUR_CLOUD_POINT_DATA,
  GENERIC_RVP_VAPOR_PRESSURE_DATA,
  GENERIC_OCTANE_CETANE_ANALYZER_DATA,
  GENERIC_GC_MS_DATA,
];
