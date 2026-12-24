import { Instrument } from '../types/models';

export const GENERIC_ORBITAL_SHAKER_DATA: Instrument = {
  id: 'generic_orbital_shaker',
  nameEn: 'Orbital Platform Shaker & Media Mixer',
  nameAr: 'الهزاز المداري لتحضير ومجانسة الأوساط (Orbital Shaker)',
  techniqueEn: 'Orbital Agitation / Culture & Media Mixing',
  techniqueAr: 'الرج المداري ومجانسة المزارع والأوساط',
  taglineEn: 'Brushless triple-eccentric orbital agitation (30–500 rpm) for broth aeration & dehydrated agar dispersion',
  taglineAr: 'رجّ مداري ثلاثي اللامركزية (30–500 rpm) لتهوية المزارع السائلة ومجانسة مساحيق الأوساط قبل التعقيم',
  descriptionEn:
    'A precision microbiological orbital platform shaker engineered with a brushless DC motor and triple-eccentric counterbalanced drive. Ensures smooth vortex aeration in Erlenmeyer broth flasks, uniform suspension of dehydrated culture media prior to autoclaving, and reproducible biofilm/antimicrobial challenge mixing.',
  descriptionAr:
    'هزاز مداري مخبري مزود بمحرك لا فرشي ونظام دفع ثلاثي اللامركزية متوازن لتوليد حركة دوامية متجانسة. يُستخدم لمجانسة الأوساط المغذية الجافة قبل الأوتوكلاف وتهوية المزارع البكتيرية والفطرية السائلة في دوارق إرلنماير.',
  workflowStepsEn: [
    'Balance Erlenmeyer flasks symmetrically across the non-slip rubber mat or universal spring-clamp platform.',
    'Set target orbital speed (150–250 rpm for aerobic broth; 80–120 rpm for gentle media dispersion) and timer.',
    'Confirm smooth ramp-up (soft start) preventing neck-plug wetting of sterile cotton or breathable caps.',
    'Clean spill tray with 70% IPA or disinfectant immediately after unloading.',
  ],
  workflowStepsAr: [
    'توزيع دوارق إرلنماير بشكل متناظر على البساط المطاطي أو حوامل المشابك المخصصة لتفادي الاهتزاز.',
    'ضبط سرعة الدوران المدارية (150–250 rpm للمزارع الهوائية أو 80–120 rpm لإذابة الأوساط) والمؤقت الرقمي.',
    'التأكد من الإقلاع الناعم (Soft-Start) لمنع وصول الوسط السائل إلى سدادة القطن أو الغطاء المنفّس المعقم.',
    'تطهير صينية المنصة بكحول 70% بعد انتهاء الدورة.',
  ],
  components: [
    {
      id: 'shaker_eccentric_drive',
      nameEn: 'Triple-Eccentric Brushless DC Drive',
      nameAr: 'محرك الدفع ثلاثي اللامركزية اللافرشي',
      subtitleEn: 'Maintains uniform 19 mm / 25 mm orbit radius under unbalanced flask loads.',
      subtitleAr: 'يحافظ على نصف قطر مداري ثابت 19/25 مم حتى مع الأحمال غير المتوازنة.',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Three synchronized eccentric bearings distribute radial loads evenly across a maintenance-free brushless motor capable of continuous 24/7 operation inside warm incubation chambers.',
      descriptionAr:
        'توزع ثلاث محامل لا مركزية متزامنة الأحمال الشعاعية بالتساوي لتشغيل متواصل بدون احتكاك كربوني حتى داخل الحواضن الدافئة.',
      technicalSpecs: { speedRange: '30 – 500 rpm (±1 rpm)', orbitDiameter: '19 mm / 25 mm selectable' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Orbital Oxygen Transfer & Soft-Start',
          titleAr: 'مبدأ انتقال الأوكسجين والإقلاع الناعم',
          contentEn:
            'Orbital circular motion creates a slanted liquid meniscus that maximizes gas-liquid surface area for aerobic microorganism growth without foaming or wetting sterile closures.',
          contentAr:
            'تولد الحركة الدائرية المدارية سطحاً سائلاً مائلاً يعظّم مساحة التبادل الغازي دون رذاذ أو تبليل لسدادات التعقيم.',
        },
      ],
    },
    {
      id: 'shaker_clamp_platform',
      nameEn: 'Universal Flask Clamp Deck & Non-Slip Tray',
      nameAr: 'منصة مشابك الدوارق والسطح المانع للانزلاق',
      subtitleEn: 'Anodized aluminum deck holding 50 mL to 2 L Erlenmeyer flasks securely.',
      subtitleAr: 'سطح ألمنيوم مؤكسد يستوعب دوارق من 50 mL إلى 2 L بأمان.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Interchangeable stainless spring clamps and dimpled silicone mats secure borosilicate flasks during extended overnight enrichments.',
      descriptionAr:
        'تؤمن المشابك الفولاذية المرنة والبساط السيليكوني تثبيت الدوارق الزجاجية خلال فترات التحضين والهز الطويلة.',
      technicalSpecs: { maxLoad: '15 kg continuous', trayMaterial: 'Anodized 6061 Aluminum + Silicone' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Load Balancing & Spill Containment',
          titleAr: 'توازن الحمل واحتواء الانسكاب',
          contentEn:
            'Removable silicone trays contain accidental broth spills and protect internal drive bearings from corrosive media.',
          contentAr:
            'تحتوي الصواني القابلة للإزالة أي انسكاب عرضي للأوساط وتحمي محامل الحركة من التآكل.',
        },
      ],
    },
    {
      id: 'shaker_digital_controller',
      nameEn: 'PID Tachometer & Overload Sensor Controller',
      nameAr: 'وحدة التحكم الرقمية ومراقبة السرعة والحمل الزائد',
      subtitleEn: 'Closed-loop optical encoder stabilizing rpm within ±1% across viscosity shifts.',
      subtitleAr: 'حساس بصري مغلق الحلقة يثبّت عدد الدورات عند تغير لزوجة الوسط.',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'Monitors real-time motor torque and triggers automatic imbalance cutout with audible alarm if a clamp loosens.',
      descriptionAr:
        'يراقب عزم المحرك لحظياً ويوقف التشغيل آلياً مع إنذار صوتي عند اختلال توازن أي دورق.',
      technicalSpecs: { timer: '1 min – 99 h 59 min / Continuous', safetyCutout: 'Imbalance & Over-temp Protection' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Reproducible Agitation Control',
          titleAr: 'ثبات سرعة الخلط القياسي',
          contentEn:
            'Closed-loop optical tachometer feedback guarantees identical shear rate between replicates during USP <61> enrichment.',
          contentAr:
            'يضمن التغذية الراجعة البصرية ثبات سرعة الخلط وقوة القص بين التكرارات في الإثراء الميكروبي.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_STEAM_AUTOCLAVE_DATA: Instrument = {
  id: 'generic_steam_autoclave',
  nameEn: 'Segmented Microbiology Steam Autoclaves (121 °C Clean vs. Biohazard Waste)',
  nameAr: 'أجهزة التعقيم بالبخار المضغوط الأوتوكلاف 121 °C (فصل تام: أوساط نظيفة / نفايات بيولوجية)',
  techniqueEn: 'Saturated Steam Sterilization / USP <1229.1> / EN 285',
  techniqueAr: 'التعقيم بالبخار المشبع تحت الضغط (USP <1229.1>)',
  taglineEn: 'Dedicated Clean-Media & Biohazard-Kill 121–134 °C autoclaves with Bowie-Dick, F0 & Geobacillus BI validation',
  taglineAr: 'فصل صارم بين أوتوكلاف تعقيم الأوساط النظيفة وأوتوكلاف إعدام النفايات الملوثة مع شرائط Bowie-Dick ومؤشرات Geobacillus الحيوية',
  descriptionEn:
    'In WHO/GMP microbiology facilities, two physically separated saturated-steam autoclaves must operate: a Clean Autoclave strictly for culture media (121.1 °C, 15–20 min), glassware, and sterile garments, and a dedicated Decontamination/Kill Autoclave (121–134 °C, 30–60 min) for biohazardous used plates and infectious waste. Both track lethality factor F0 and require Bowie-Dick air-removal checks and Geobacillus stearothermophilus biological indicators.',
  descriptionAr:
    'تفرض دساتير GMP و WHO <1117> وجود جهازي أوتوكلاف منفصلين تماماً في مخبر الأحياء الدقيقة: أوتوكلاف الأوساط النظيف لتعقيم الآغار والأواني النظيفة، وأوتوكلاف الإعدام والتطهير لحرق وتثبيط أطباق الزراعة المستخدمة والنفايات المعدية دون أي تلوث متبادل، مع التحقق عبر شريط Bowie-Dick وحساب عامل القتل الحراري F0 والمؤشر البيولوجي Geobacillus stearothermophilus.',
  workflowStepsEn: [
    'STRICT SEGREGATION: Verify whether load is Clean Media/Glassware (Clean Autoclave) or Used Biohazard Plates (Kill Autoclave).',
    'Run daily pre-vacuum Bowie-Dick leak & steam penetration test (134 °C, 3.5 min) before media loads.',
    'Arrange media flasks in perforated stainless wire baskets with loosened caps and autoclave indicator tape.',
    'Confirm continuous F0 >= 15 min at 121.1 °C via PT100 load probe, allow safe cool-down < 80 °C before door release, and incubate Geobacillus BI weekly/monthly.',
  ],
  workflowStepsAr: [
    'الفصل الصارم: التأكد من توجيه الأوساط والزجاجيات النظيفة لأوتوكلاف الأوساط، والأطباق الملوثة لأوتوكلاف النفايات حصراً.',
    'تنفيذ فحص Bowie-Dick الصباحي (134 °C لمدة 3.5 دقائق) للتحقق من تفريغ الهواء ونفاذ البخار في الأوتوكلاف المفرّغ.',
    'ترتيب الدوارق في سلال سلكية مثقبة مع إرخاء الأغطية ولصق الشريط الكيميائي الحساس للحرارة.',
    'التأكد من بلوغ عامل الفتك F0 >= 15 دقيقة عند 121.1 °C عبر مسبار الحمل، وعدم فتح الباب قبل انخفاض الحرارة تحت 80 °C، وحضن أمبولات Geobacillus الدورية.',
  ],
  components: [
    {
      id: 'autoclave_316l_chamber',
      nameEn: 'Clean Media vs. Biohazard 316L Pressure Vessels',
      nameAr: 'حجرة الضغط من الفولاذ المقاوم للصدأ 316L (أوساط نظيفة مقابل نفايات)',
      subtitleEn: 'ASME/PED pressure vessel separating sterile media cycles from pathogenic kill loads.',
      subtitleAr: 'حجرة معزولة تفصل تماماً مسار الأوساط المعقمة عن مسار النفايات الممرضة.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Electropolished AISI 316L jacketed chambers paired with wire baskets guarantee rapid steam distribution. Clean-cycle vessels include gentle slow-exhaust cooling so agar bottles do not boil over, whereas waste-kill autoclaves integrate effluent 0.2 µm exhaust filters and condensate inactivation traps.',
      descriptionAr:
        'حجرات مزدوجة الجدار من الفولاذ 316L مع سلال سلكية مثقبة؛ مزودة بدورة تبريد وتفريغ بطيء للسوائل لمنع فوران الآغار في وحدة الأوساط، وفلاتر عادم 0.2 µm لاحتجاز الأبواغ في وحدة النفايات.',
      technicalSpecs: { tempRange: '105 – 138 °C (0 – 3.5 bar)', separation: 'Dedicated Clean & Waste Units' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Why Clean Media & Waste Autoclaves Are Separated',
          titleAr: 'أهمية الفصل الهندسي بين أوتوكلاف الأوساط والنفايات',
          contentEn:
            'Autoclaving contaminated waste in the same chamber used for sterile nutrient agar introduces volatile toxic residues, foul odors, and heat-resistant spore/pyrogen carryover into fresh culture media.',
          contentAr:
            'تعقيم النفايات البيولوجية داخل نفس الأوتوكلاف المخصص للأوساط الغذائية يؤدي إلى تلوثها بالأبخرة والذيفانات والأبواغ المقاومة، ويفسد صلاحية الفحوصات الميكروبية.',
        },
      ],
    },
    {
      id: 'autoclave_vacuum_steam',
      nameEn: 'Pre-Vacuum Pump & Bowie-Dick / Indicator Validation',
      nameAr: 'مضخة التفريغ الأولي وفحص Bowie-Dick والمؤشرات الكيميائية',
      subtitleEn: 'Pulsed pre-vacuum removes insulating air pockets for true saturated steam contact.',
      subtitleAr: 'نبضات تفريغ متعاقبة لطرد جيوب الهواء العازلة وضمان تشبّع البخار.',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Residual air lowers partial steam temperature and shields spores from moist-heat coagulation. Fractionated vacuum pulses expel trapped air, verified daily using a Bowie-Dick chemical test pack and external/internal Type 1 & Type 5 chemical indicator strips.',
      descriptionAr:
        'يمنع الهواء المحبوس وصول البخار المشبع للسطوح الداخلية؛ لذا تطرد مضخة التفريغ الهواء بنبضات متتالية يُتحقق منها يومياً باختبار Bowie-Dick وشرائط التغير اللوني.',
      technicalSpecs: { airLeakRate: '< 1.3 mbar/min', validation: 'Bowie-Dick EN 285 & Class 5 Strips' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Chemical vs. Biological Indicators',
          titleAr: 'الفرق بين المؤشرات الكيميائية والبيولوجية',
          contentEn:
            'Autoclave tape (Type 1) confirms heat exposure only; Type 5 integrators verify time-temp-steam; Geobacillus stearothermophilus spores (10^6 CFU) prove true lethal sterilization.',
          contentAr:
            'يثبت الشريط اللاصق التعرض للحرارة فقط، بينما تثبت أبواغ Geobacillus stearothermophilus القتل الفعلي للأبواغ المقاومة.',
        },
      ],
    },
    {
      id: 'autoclave_safety_interlock',
      nameEn: 'PT100 Load Probe, F0 Integrator & Radial Thermal Door Lock',
      nameAr: 'مجس PT100 وحاسبة F0 والقفل الحراري الشعاعي للباب',
      subtitleEn: 'Prevents scalding liquid boil-over by locking doors until core temp drops < 80 °C.',
      subtitleAr: 'يمنع فتح الباب قبل هبوط حرارة السوائل عن 80 °C لتجنب انفجار القوارير.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A flexible load probe immersed inside a dummy water bottle measures true liquid core temperature rather than chamber drain temperature, computing real-time F0 = integral(10^((T-121.1)/10) dt) while keeping the pressure-sensing radial door locked.',
      descriptionAr:
        'يقيس المجس المغمور داخل قارورة مرجعية حرارة الوسط الفعلي ويحسب F0 لحظياً، مع قفل ميكانيكي وحراري يمنع فتح الباب تحت الضغط أو الغليان المفاجئ.',
      technicalSpecs: { f0Target: 'F0 >= 15.0 min (121.1 °C, z=10 °C)', safetyInterlock: 'Dual Pressure + <80 °C Liquid Lock' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'F0 Lethality & Liquid Boil-Over Guard',
          titleAr: 'حساب القتل الحراري F0 وحماية غليان الأوساط',
          contentEn:
            'Overheating agar (>121 °C or excessive F0) caramelizes sugars and degrades nutrients (failing GPT), while under-sterilization risks false-positive contamination.',
          contentAr:
            'تجاوز الزمن أو الحرارة يكرمل السكريات في الوسط ويفشل اختبار GPT، ونقص F0 يهدد ببقاء الأبواغ حية.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_DRY_HEAT_OVEN_DATA: Instrument = {
  id: 'generic_dry_heat_oven',
  nameEn: 'Dry Heat Sterilization & Depyrogenation Oven (180–250 °C)',
  nameAr: 'فرن التعقيم الحراري الجاف وإتلاف الذيفانات (Dry Heat Depyrogenation Oven)',
  techniqueEn: 'Dry Heat Sterilization & Endotoxin Reduction / USP <1228.1>',
  techniqueAr: 'التعقيم بالحرارة الجافة وإزالة البايروجينات (USP <1228.1>)',
  taglineEn: 'HEPA-filtered 250 °C forced convection achieving >= 3-log bacterial endotoxin (LPS) destruction on glassware',
  taglineAr: 'حمل حراري قسري مرشّح HEPA حتى 250 °C لتحقيق اختزال >= 3-Log للذيفانات البكتيرية على الزجاجيات والملاقط',
  descriptionEn:
    'Essential in microbiology and LAL endotoxin laboratories where moist steam fails to destroy heat-stable bacterial lipopolysaccharides (endotoxins). Circulates HEPA-filtered hot air at 180 °C (30–120 min for sterilization) or 250 °C (30–60 min for depyrogenation) across aluminum-foil-wrapped glassware, glass pipettes, and LAL dilution tubes.',
  descriptionAr:
    'فرن تعقيم وتجفيف وإزالة البايروجينات (Depyrogenation) مخصص للزجاجيات المخبريّة وأنابيب اختبار LAL والملاقط الفولاذية التي تتطلب القضاء على الذيفانات الداخلية LPS غير القابلة للإتلاف بالأوتوكلاف العادي. يعمل بتيارات هواء ساخن مرشحة HEPA عند 180 °C للتعقيم أو 250 °C لإتلاف الذيفانات.',
  workflowStepsEn: [
    'Rinse washed glassware thoroughly with WFI / LAL-reagent water and cap openings tightly with heavy-duty aluminum foil.',
    'Arrange glassware without touching chamber walls to preserve forced laminar airflow uniformity.',
    'Select Depyrogenation Cycle (250 °C for >= 30 min) for LAL tubes/WFI glassware, or Sterilization (180 °C for 60 min).',
    'Verify 3-log Endotoxin Challenge Indicator (ECI >= 1,000 EU reduced to < 1 EU) during routine qualification.',
  ],
  workflowStepsAr: [
    'شطف الزجاجيات المغسولة بماء WFI خالٍ من الذيفانات وتغطية فوهاتها برقائق الألمنيوم النظيفة.',
    'توزيع الزجاجيات على الرفوف الشبكية مع ترك فراغات لمرور الهواء الساخن دون ملامسة الجدران.',
    'اختيار برنامج إزالة الذيفانات (250 °C لمدة >= 30 دقيقة لأنابيب LAL) أو برنامج التعقيم الجاف (180 °C).',
    'التحقق الدوري بمؤشرات تحدي الذيفانات (ECI) لضمان اختزال >= 3 لوغاريتمات (من 1000 EU إلى < 1 EU).',
  ],
  components: [
    {
      id: 'dryheat_hepa_blower',
      nameEn: 'High-Temperature HEPA H13/H14 Forced-Air Plenum',
      nameAr: 'منفاخ الحمل القسري مع فلتر HEPA عالي الحرارة',
      subtitleEn: 'Delivers ISO 5 / Class 100 hot clean air at ±2 °C spatial uniformity.',
      subtitleAr: 'يوزع هواءً ساخناً معقماً بتجانس حراري ±2 °C داخل كامل الحجرة.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'High-temperature ceramic-sealed HEPA filters prevent environmental particulate re-contamination during both heating and cooling phases.',
      descriptionAr:
        'تمنع فلاتر HEPA المقاومة للحرارة دخول أي جسيمات أو ذيفانات جوية إلى الزجاجيات أثناء التبريد أو التسخين.',
      technicalSpecs: { tempRange: '50 – 300 °C (±1.5 °C)', depyroSpec: '250 °C / 30 min -> >= 3-Log LPS Drop' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Dry Heat vs. Steam Autoclave',
          titleAr: 'لماذا نستخدم الحرارة الجافة بدل البخار للزجاجيات LAL؟',
          contentEn:
            'Bacterial lipopolysaccharides withstand 121 °C steam autoclaving intact; only dry oxidation/pyrolysis at 250 °C cleaves Lipid A and guarantees endotoxin-free glassware.',
          contentAr:
            'تتحمل الذيفانات البكتيرية (LPS) درجة حرارة الأوتوكلاف 121 °C دون أن تتكسر، ولا تتحطم إلا بالحرارة الجافة عند 250 °C.',
        },
      ],
    },
    {
      id: 'dryheat_pid_controller',
      nameEn: 'Multi-Point Type-K/PT100 Controller & Class-3.1 Limiter',
      nameAr: 'متحكم PID متعدد النقاط ومحدد أمان حراري مستقل',
      subtitleEn: 'Independent thermal cutoff protects laboratory safety at 250–300 °C.',
      subtitleAr: 'قاطع أمان حراري مستقل يمنع فرط التسخين عند 250–300 °C.',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'Tracks soak start only after the coldest mapped chamber thermocouple crosses setpoint (250.0 °C) and logs time-temperature audit records.',
      descriptionAr:
        'لا يبدأ عداد زمن التعقيم إلا بعد وصول أبرد نقطة في الحجرة إلى الدرجة المستهدفة مع توثيق المنحنى الحراري.',
      technicalSpecs: { safetyClass: 'DIN 12880 Class 3.1 Over-Temp Limiter', dwellTimer: '0 – 9999 min' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Soak Guarantee Logic',
          titleAr: 'شرط بدء مؤقت التعقيم الحقيقي',
          contentEn:
            'Controller holds the depyrogenation countdown until worst-case load thermocouples equilibrate above 250 °C.',
          contentAr:
            'يوقف المؤقت حتى وصول أبطأ قطعة زجاجية في الحجرة إلى 250 °C كاملة لضمان صلاحية الدفعة.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_MICROBIAL_INCUBATOR_DATA: Instrument = {
  id: 'generic_microbial_incubator',
  nameEn: 'Microbiological Incubators (Bacterial 30–35 °C / Fungal 20–25 °C / Cooling)',
  nameAr: 'حواضن التحضين الميكروبي (بكتيرية 30–35 °C / فطرية 20–25 °C / مبردة)',
  techniqueEn: 'Controlled Thermal & Peltier Microbial Incubation / USP <61>/<71>',
  techniqueAr: 'التحضين الميكروبي المضبوط (USP <61>/<71>)',
  taglineEn: 'Segregated 32.5±2.5 °C bacterial, 22.5±2.5 °C fungal, and Peltier cooling incubators with PT100 logging',
  taglineAr: 'حواضن منفصلة مضبوطة: بكتيرية (30–35 °C)، فطرية وخمائر (20–25 °C)، ومبردة مع مراقبة PT100 مستمرة 24/7',
  descriptionEn:
    'Compendial enumeration (USP <61>), sterility testing (USP <71>), and environmental monitoring require dedicated incubators operating at strictly separated thermal regimes: 30–35 °C (TSA/SCDA for bacteria), 20–25 °C (SDA/TSB for molds & yeasts), and Peltier-cooled 2–25 °C chambers for BOD, enrichment holds, and dual-temperature sterility regimens.',
  descriptionAr:
    'تتطلب اختبارات العد الميكروبي (USP <61>) والعقامة (USP <71>) حواضن متخصصة مفصولة حرارياً: حواضن بكتيرية عند 30–35 °C (أطباق TSA)، حواضن فطور وخمائر عند 20–25 °C (أطباق SDA)، وحواضن تبريد بيلتيير دقيقة لتخزين الأوساط أو التحضين ثنائي المرحلة، مزودة بمجسات PT100 ومسجلات بيانات مستمرة.',
  workflowStepsEn: [
    'Verify continuous PT100 logger displays 32.5 ± 2.5 °C (Bacterial) or 22.5 ± 2.5 °C (Fungal) with zero excursion alarms.',
    'Invert agar Petri plates (lid down) so condensation water does not drip onto colonies and cause swarming.',
    'Leave >= 2 cm airflow gap between plate stacks (< 6–8 plates high) and perforated shelves for uniform temperature.',
    'Inspect through inner tempered glass door first to avoid thermal shock before pulling plates at 24h / 48h / 72h / 5 days.',
  ],
  workflowStepsAr: [
    'التحقق من استقرار مسجل الحرارة PT100 عند 32.5 ± 2.5 °C للبكتيريا أو 22.5 ± 2.5 °C للفطور دون إنذار انحراف.',
    'وضع أطباق بتري مقلوبة (الغطاء للأسفل) لمنع تساقط قطرات التكثف على المستعمرات وطمسها.',
    'ترك مسافة تهوية >= 2 سم بين أرفف الأطباق (بحد أقصى 6–8 أطباق لكل كومة) لضمان تجانس الحرارة.',
    'الفحص الأولي عبر الباب الزجاجي الداخلي لتقليل الفقد الحراري قبل إخراج الأطباق في مواعيد القراءة (48 ساعة – 5 أيام).',
  ],
  components: [
    {
      id: 'inc_dual_door_chamber',
      nameEn: 'Inner Tempered Glass Door & Gasketed 304/316L Chamber',
      nameAr: 'الباب الزجاجي الداخلي والحجرة الفولاذية المعزولة',
      subtitleEn: 'Permits visual plate inspection without disturbing chamber temperature or humidity.',
      subtitleAr: 'يتيح معاينة الأطباق بصرياً دون فتح الحجرة وتشتيت استقرار الحرارة.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Deep-drawn rounded corners facilitate sporicidal wipe-down while silicone magnetic door gaskets seal out ambient drafts.',
      descriptionAr:
        'زوايا داخلية مستديرة لسهولة التعقيم الدقيق مع حشوات سيليكون محكمة تمنع تسرب الحرارة أو الأبواغ.',
      technicalSpecs: { uniformity: '±0.3 °C at 32.5 °C', innerDoor: 'Low-E Tempered Observation Glass' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Bacterial vs. Fungal Thermal Zones',
          titleAr: 'التفريق الحراري بين الحواضن البكتيرية والفطرية',
          contentEn:
            'USP <61> mandates 30–35 °C (3–5 days) for aerobic bacteria (TAMC) and 20–25 °C (5–7 days) for yeasts/molds (TYMC) because fungal growth slows or arrests above 30 °C.',
          contentAr:
            'يُلزم دستور USP <61> بحرارة 30–35 °C للبكتيريا الهوائية و 20–25 °C للفطور والخمائر لأن ارتفاع الحرارة فوق 30 °C يثبط نمو معظم الفطور.',
        },
      ],
    },
    {
      id: 'inc_peltier_cooling',
      nameEn: 'Peltier Solid-State Heating/Cooling & Air Jacket',
      nameAr: 'وحدة التبريد والتسخين بيلتيير والسترة الهوائية الدافئة',
      subtitleEn: 'Maintains 20–25 °C sub-ambient fungal stability even in warm 26 °C labs.',
      subtitleAr: 'يحافظ على ثبات 20–25 °C للفطور حتى عند ارتفاع حرارة المختبر المحيطة.',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'Vibration-free Peltier thermoelectric modules hold 22.5 °C reliably without compressor vibration or CFC refrigerants, preventing drying of agar plates.',
      descriptionAr:
        'وحدات بيلتيير عديمة الاهتزاز تثبّت درجة 22.5 °C دون ضواغط تهز الأطباق ودون جفاف الآغار.',
      technicalSpecs: { range: '5.0 – 65.0 °C (Cooling) / +5 amb – 70 °C', precision: '±0.1 °C fluctuation' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Why Non-Cooling Incubators Fail Fungal Assays',
          titleAr: 'أهمية التبريد الفعلي في حواضن الفطور 20–25 °C',
          contentEn:
            'Heat generated by internal fans and summer room ambient (>24 °C) pushes non-cooled incubators past 25 °C, invalidating USP <61> TYMC results.',
          contentAr:
            'الحواضن غير المبردة ترتفع حرارتها فوق 25 °C في الصيف أو بفعل مراوح التدوير مما يبطل صلاحية اختبار الخمائر والفطور.',
        },
      ],
    },
    {
      id: 'inc_pt100_logger',
      nameEn: 'Calibrated PT100 Probe & 21 CFR Part 11 Data Logger',
      nameAr: 'مجس PT100 المعاير ومسجل البيانات المستمر',
      subtitleEn: 'Auditable temperature curve tracking with glycol-buffered dummy vial.',
      subtitleAr: 'رصد مستمر لدرجة الحرارة عبر قارورة مملوءة بالغليكول لحاكاة الوسط الفعلي.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'An independent external PT100 RTD immersed in a thermal-buffer vial reports true medium temperature to the SCADA/LIMS alarm console.',
      descriptionAr:
        'مجس PT100 مستقل مغمور في سائل عازل يرصد حرارة الأطباق الفعلية ويرسل إنذاراً فورياً عند أي خروج عن الحد الدستوري.',
      technicalSpecs: { sensor: 'Class A 4-Wire PT100 (±0.15 °C)', auditTrail: 'Continuous 1-min Logging' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Continuous Excursion Monitoring',
          titleAr: 'مراقبة الانحرافات الحرارية أثناء العطلات',
          contentEn:
            'Provides immutable temperature history across 14-day USP <71> sterility incubation cycles.',
          contentAr:
            'يوثّق استقرار الحرارة على مدار 14 يوماً كاملة لاختبارات العقامة دون أي فجوة زمنية.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_COLONY_COUNTER_DATA: Instrument = {
  id: 'generic_colony_counter',
  nameEn: 'Digital Colony Counter & Illuminated Magnifying Lens',
  nameAr: 'جهاز عدّ المستعمرات الرقمي مع العدسة المكبّرة المضيئة (Colony Counter)',
  techniqueEn: 'Colony Forming Unit (CFU) Enumeration / USP <61>',
  techniqueAr: 'العد البصري والرقمي للمستعمرات الميكروبية (CFU)',
  taglineEn: 'Glare-free darkfield LED plate illumination, 3x–9x magnifying lens & pressure-pen electronic CFU tallying',
  taglineAr: 'إضاءة الحقل المظلم الخالية من الوهج مع عدسة مكبّرة 3x–9x وقلم إلكتروني مانع للتكرار لإحصاء وحدات CFU بدقة',
  descriptionEn:
    'An ergonomic benchtop colony counter combining glare-free darkfield / translucent ring illumination, an articulated 1.7x–9x optical magnifying lens, and a pressure-sensitive felt-tip marker that registers each marked colony electronically with an audible beep and digital counter.',
  descriptionAr:
    'جهاز عدّ المستعمرات الرقمي يدمج لوحة إضاءة دائرية بنمط الحقل المظلم (Darkfield) مع عدسة مكبرة مفصلية وقلم تأشير ضغطي يُسجل كل مستعمرة بنقرة صوتية وعداد رقمي، لمنع نسيان المستعمرات أو عدّها مرتين أثناء اختبارات TAMC و TYMC.',
  workflowStepsEn: [
    'Place the incubated 90 mm Petri dish or 47 mm membrane filter pad centered on the Wolffhuegel grid plate.',
    'Adjust darkfield side-LED illumination and magnifying lens focus so pinpoint colonies (< 0.5 mm) stand out clearly.',
    'Tap each colony on the back of the Petri plate with the electronic pressure pen (confirm beep & ink dot).',
    'Verify countable plate range (25–250 CFU for bacteria; 8–80 CFU for molds/yeasts per USP <61>) and compute CFU/g or CFU/mL.',
  ],
  workflowStepsAr: [
    'وضع طبق بتري (90 مم) أو ورقة الترشيح الغشائي (47 مم) على لوحة شبكة Wolffhuegel المضيئة.',
    'ضبط إضاءة الحقل المظلم الجانبية والعدسة المكبّرة لإظهار المستعمرات الدقيقة (< 0.5 مم) دون انعكاس مزعج.',
    'الضغط بالقلم الإلكتروني على ظهر الطبق فوق كل مستعمرة لتعليمها بالحبر وزيادة العداد الرقمي مع صوت تنبيه.',
    'اعتماد الأطباق ضمن المدى القياسي (25–250 CFU للبكتيريا و 8–80 للفطور وفق USP <61>) وحساب النتيجة النهائية.',
  ],
  components: [
    {
      id: 'colony_darkfield_stage',
      nameEn: 'Darkfield LED Ring & Wolffhuegel Counting Grid Stage',
      nameAr: 'منصة الحقل المظلم LED وشبكة العد القياسية',
      subtitleEn: 'Side-angled illumination highlights pinpoint colorless colonies against dark backdrop.',
      subtitleAr: 'إضاءة جانبية تبرز المستعمرات الشفافة والصغيرة على خلفية داكنة واضحة.',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Oblique peripheral LED lighting eliminates direct eye glare while maximizing contrast between translucent bacterial colonies, bubbles, and agar debris.',
      descriptionAr:
        'تسلّط الإضاءة الجانبية المائلة ضوءاً غير مباشر يبرز حواف المستعمرات البكتيرية الشفافة ويميزها عن فقاعات الآغار.',
      technicalSpecs: { plateSupport: '50 – 150 mm Petri Dishes & 47 mm Filters', lightMode: 'Brightfield + Darkfield' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Why Darkfield Optics Prevent Under-Counting',
          titleAr: 'دور إضاءة الحقل المظلم في منع إغفال المستعمرات',
          contentEn:
            'Translucent pinpoint colonies (e.g., slow-growing environmental isolates on R2A agar) are nearly invisible on plain lab benches but glow crisply under lateral darkfield LED illumination.',
          contentAr:
            'المستعمرات الدقيقة الشفافة في اختبارات المياه (R2A) يصعب تمييزها على الطاولة العادية لكنها تتوهج بوضوح تحت إضاءة الحقل المظلم.',
        },
      ],
    },
    {
      id: 'colony_magnifier_arm',
      nameEn: 'Articulated Optical Glass Magnifying Lens (3x–9x)',
      nameAr: 'ذراع العدسة الزجاجية المكبرة المفصلية (3x–9x)',
      subtitleEn: 'Distortion-free biconvex glass lens resolves adjacent satellite colonies.',
      subtitleAr: 'عدسة زجاجية عالية النقاء تفصل المستعمرات المتجاورة وتمنع إجهاد العين.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Swivel-mounted glass magnifier positions effortlessly over the counting stage to distinguish true microbial colonies from particulate media precipitates.',
      descriptionAr:
        'ذراع مرن يثبّت العدسة فوق الطبق لتمييز المستعمرات الحية المتقاربة عن جزيئات العينة الصلبة.',
      technicalSpecs: { magnification: '1.7x / 3.0x Primary + 9x Spot Loupe', lensDiameter: '120 mm Glass' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Colony vs. Particulate Discrimination',
          titleAr: 'التمييز بين المستعمرة وجسيمات العينة',
          contentEn:
            'Optical magnification reveals smooth dome morphology and halo zones characteristic of viable CFU vs. jagged drug excipient crystals.',
          contentAr:
            'يكشف التكبير البصري الشكل القبيبي المميز للمستعمرة الحية مقارنة بالحبيبات والبلورات الصلبة للعينة.',
        },
      ],
    },
    {
      id: 'colony_tally_pen',
      nameEn: 'Pressure-Sensitive Ink Counter Pen & Digital Tally Unit',
      nameAr: 'قلم العد الضغطي الإلكتروني وشاشة الإحصاء الرقمي',
      subtitleEn: 'Every ink mark simultaneously increments 4-digit LCD & prevents double counting.',
      subtitleAr: 'كل علامة حبر على الطبق تضيف +1 للعداد الرقمي وتمنع تكرار العد.',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'A micro-switch inside the pen barrel triggers on gentle contact with the dish plastic, issuing a tone and advancing the count with +/- correction keys and average calculator.',
      descriptionAr:
        'مفتاح لمسي حساس داخل القلم يصدر نغمة ويسجل +1 عند لمس الطبق مع أزرار تصحيح وحساب المتوسط الحسابي للأطباق المكررة.',
      technicalSpecs: { countRange: '0 – 9,999 CFU', export: 'USB / Audit-Ready Tally Memory' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Zero Double-Count Integrity',
          titleAr: 'منع الخطأ البشري في العد المتسلسل',
          contentEn:
            'Simultaneous ink marking and electronic tallying eliminates manual mental counting errors on crowded 150–250 CFU plates.',
          contentAr:
            'يقضي التزامن بين وضع نقطة الحبر والتسجيل الإلكتروني على أخطاء العد الذهني في الأطباق الكثيفة.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_LAMINAR_FLOW_CABINET_DATA: Instrument = {
  id: 'generic_laminar_flow_cabinet',
  nameEn: 'Laminar Airflow (LAF) & Biosafety Cabinet Class II A2 (HEPA H14)',
  nameAr: 'كابينة التدفق الصفائحي المعقم والأمان الحيوي (LAF / BSC Class II - HEPA H14)',
  techniqueEn: 'ISO Class 5 / EU GMP Grade A Unidirectional Airflow / USP <1116>',
  techniqueAr: 'بيئة عمل معقمة ISO 5 / Grade A بالتدفق الصفائحي وفلتر HEPA H14',
  taglineEn: '0.45 m/s (±20%) HEPA H14 laminar downflow/crossflow protecting aseptic pouring, MLT, and Sterility Suite Grade A core',
  taglineAr: 'تدفق صفائحي منتظم 0.45 m/s عبر فلتر HEPA H14 (كفاءة 99.995%) لحماية صب الأوساط، فحص MLT، وجناح العقامة Grade A',
  descriptionEn:
    'Provides an ultra-clean ISO Class 5 (EU GMP Grade A) workspace using HEPA H14 filtration (99.995% efficiency at MPPS per EN 1822). Unidirectional LAF units (0.45 m/s ±20% flow) protect sterile media pouring and non-hazardous preparations only, whereas Class II Type A2 Biosafety Cabinets protect product, operator, and environment via an inward front air curtain (minimum inflow ≥ 0.40 m/s under EN 12469 / ≥ 0.50 m/s under NSF/ANSI 49) and HEPA-filtered downflow (~0.30–0.36 m/s) when handling pathogens in MLT USP <62> or Sterility Testing.',
  descriptionAr:
    'منظومة حماية ميكروبيولوجية تولد بيئة ISO Class 5 / Grade A عبر ترشيح الهواء بفلتر HEPA H14 (كفاءة 99.995% عند MPPS وفق EN 1822). تعمل كابينة LAF بتدفق صفائحي أحادي الاتجاه بسرعة 0.45 m/s (±20%) لحماية المنتج فقط (صب أطباق الآغار)، بينما توفر كابينة الأمان الحيوي Class II Type A2 حماية للمنتج والمحلل والبيئة معاً عبر ستارة سحب أمامية (حد أدنى ≥ 0.40 m/s في EN 12469 و ≥ 0.50 m/s في NSF/ANSI 49) وتدفق سفلي (~0.30–0.36 m/s).',
  workflowStepsEn: [
    'Turn off 254 nm UV-C germicidal lamp (interlocked), switch on HEPA blower, and purge cabinet for 15–20 minutes.',
    'Confirm laminar face velocity (0.45 m/s ± 20%) and Magnehelic filter differential pressure stay inside green limits.',
    'Wipe stainless workdeck from back-to-front using sterile 70% IPA or sporicidal wipe; avoid blocking front/rear air grilles.',
    'Expose TSA settle plates inside Grade A zone during work for viable environmental monitoring (limit < 1 CFU/4h).',
  ],
  workflowStepsAr: [
    'إطفاء مصباح التعقيم UV-C 254 nm وتشغيل مروحة الـ HEPA لمدة 15–20 دقيقة قبل العمل لتنقية الحجرة.',
    'التحقق من شاشة سرعة التدفق الصفائحي (0.45 m/s ± 20%) ومؤشر فرق ضغط الفلتر المغناطيسي.',
    'تطهير سطح العمل الفولاذي من الخلف للأمام بكحول 70% معقم، وعدم سد فتحات السحب الهوائية الأمامية والخلفية.',
    'وضع أطباق الترسّب البيئي (Settle Plates) داخل منطقة Grade A لمراقبة التلوث الجوي أثناء الاختبار (< 1 CFU).',
  ],
  components: [
    {
      id: 'laf_hepa_h14_filter',
      nameEn: 'HEPA H14 (99.995% MPPS) Pleated Filter & Plenum',
      nameAr: 'فلتر HEPA H14 عالي الكفاءة (99.995%) وغرفة التوزيع',
      subtitleEn: 'Removes 99.995% of >= 0.3 µm bacteria, fungal spores, and aerosols.',
      subtitleAr: 'يحتجز 99.995% من الجسيمات >= 0.3 ميكرون والأبواغ والبكتيريا.',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'Micro-fiberglass pleated filter tested semi-annually by PAO/DOP aerosol photometer scan (< 0.01% penetration) delivering uniform unidirectional clean air.',
      descriptionAr:
        'مرشح ألياف زجاجية مطوية يُفحص دورياً باختبار التسرب الضبابي PAO/DOP لضمان انعدام الثغرات ودفع هواء Grade A نقي تماماً.',
      technicalSpecs: { efficiency: '99.995% @ MPPS (EN 1822 H14)', airflowVelocity: '0.45 m/s ± 20%' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'LAF vs. Class II Biosafety Cabinet (BSC)',
          titleAr: 'الفرق بين كابينة LAF وكابينة الأمان الحيوي BSC Class II',
          contentEn:
            'Horizontal LAF blows sterile air straight toward the operator (never use for pathogens!). Class II BSC pulls an inward front air barrier and exhausts through a second HEPA filter, protecting both sample and analyst.',
          contentAr:
            'كابينة LAF تدفع الهواء للأمام لحماية المنتج النظيف فقط (لا تُستخدم للممرضات)، بينما تسحب كابينة BSC ستارة هوائية أمامية لحماية المحلل والمنتج معاً.',
        },
      ],
    },
    {
      id: 'laf_sash_uv_interlock',
      nameEn: 'Sloped Safety Glass Sash, Magnehelic Gauge & 254 nm UV-C Interlock',
      nameAr: 'النافذة الزجاجية المائلة ومقياس الضغط وتشابك مصباح UV-C',
      subtitleEn: 'Automatically shuts off UV-C radiation if sash opens to protect operator eyes.',
      subtitleAr: 'يفصل أشعة UV-C فوراً عند رفع الزجاج لحماية عيني وجلد المحلل.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Integrated Magnehelic/digital pressure differential monitor warns immediately of HEPA clogging or blower drop, while sash-height micro-switches ensure safe working aperture (200 mm).',
      descriptionAr:
        'يرصد مقياس فرق الضغط انسداد الفلتر أو انخفاض السرعة فوراً، مع حساس ارتفاع النافذة لضبط فتحة العمل الآمنة (200 مم).',
      technicalSpecs: { classification: 'ISO Class 5 / EU GMP Grade A', uvWavelength: '253.7 nm Germicidal' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Critical Aseptic Airflow Discipline',
          titleAr: 'قواعد منع الدوامات داخل منطقة Grade A',
          contentEn:
            'Never place large bottles upstream of open plates or Steritest canisters; keep sterile manipulations >= 15 cm inside the front intake grille.',
          contentAr:
            'يُمنع وضع القوارير الكبيرة أمام مسار الهواء باتجاه الأطباق المفتوحة أو العمل على الحافة الأمامية مباشرة.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_MEMBRANE_FILTRATION_MANIFOLD_DATA: Instrument = {
  id: 'generic_membrane_filtration_manifold',
  nameEn: '0.45 µm Membrane Filtration Manifold & Oil-Free Vacuum Pump',
  nameAr: 'منظومة الترشيح الغشائي 0.45 µm مع مضخة التفريغ (Water & MLT USP <61>/<1231>)',
  techniqueEn: 'Membrane Filtration Microbiology / USP <61> / <1231> / ISO 7704',
  techniqueAr: 'الترشيح الغشائي الميكروبي للمياه والمستحضرات (USP <61>/<1231>)',
  taglineEn: '3-branch autoclavable SS316L manifold, 0.45 µm gridded cellulose nitrate membranes & sterile vacuum flask',
  taglineAr: 'شعبة ترشيح ثلاثية/سداسية من الفولاذ 316L مع أغشية 0.45 µm الشبكية ومضخة تفريغ جافة لفحص مياه PW/WFI والعد الميكروبي',
  descriptionEn:
    'The primary microbiology technique for enumerating low-bioburden pharmaceuticals, Purified Water (PW), Water for Injection (WFI), and antimicrobial liquids. Samples (e.g., 100–1000 mL water or neutralized oral liquid) are drawn under controlled vacuum across sterile 0.45 µm gridded cellulose nitrate/ester membranes, rinsed with peptone buffer to remove inhibitors, and transferred onto agar (R2A, TSA, Cetrimide, or MacConkey).',
  descriptionAr:
    'الأداة المعيارية لفحص مياه الحقن WFI والمياه المنقاة PW واختبار العد الميكروبي MLT للسوائل الدوائية والغذائية. يتم تمرير العينة عبر غشاء ترشيح شبكي معقم بمسامية 0.45 µm يحجز البكتيريا على سطحه، ثم يُشطف لإزالة أي بقايا مضادة للميكروبات ويُنقل إلى أطباق الآغار المتخصصة (R2A / TSA / Cetrimide).',
  workflowStepsEn: [
    'Flame-sterilize or mount pre-autoclaved SS316L funnels and place sterile 0.45 µm gridded filter membrane using flamed forceps.',
    'Pour 100 mL Water / diluted sample into funnel and switch on oil-free vacuum pump (-400 to -600 mbar).',
    'Rinse funnel walls with 3 x 100 mL sterile Peptone / Buffered NaCl solution to flush antimicrobial preservatives.',
    'Aseptically peel membrane onto R2A agar (Water) or TSA/SDA (MLT) ensuring ZERO trapped air bubbles beneath membrane.',
  ],
  workflowStepsAr: [
    'تركيب أقماع الفولاذ 316L المعقمة بالأوتوكلاف ووضع غشاء 0.45 µm الشبكي المعقم بملاقط معقمة باللهب.',
    'صب 100 mL من عينة الماء أو المستحضر الممدد وتشغيل مضخة التفريغ (-400 إلى -600 mbar) لسحب السائل.',
    'غسل جدار القمع بمحلول الببتون المعقم (3 × 100 mL) لتحييد وشطف أي مواد حافظة أو مضادات حيوية.',
    'نقل الغشاء بملقط معقم إلى طبق الآغار (R2A للمياه أو TSA للـ MLT) دون حبس أي فقاعات هواء تحته.',
  ],
  components: [
    {
      id: 'mf_316l_manifold',
      nameEn: '3-Branch Autoclavable SS316L Valve Manifold',
      nameAr: 'الشعبة الفولاذية 316L ثلاثية الفروع القابلة للتعقيم',
      subtitleEn: 'Independent PTFE-sealed 2-way valves & removable sintered support frits.',
      subtitleAr: 'صمامات مستقلة بأختام PTFE وفريتس دعم قابلة للفك والتعقيم الكامل.',
      roleType: 'core',
      visualKey: 'spe_manifold',
      descriptionEn:
        'Each station features an individual vacuum shut-off valve, hydrophobic vent filter, and quick-release funnel clamp enabling simultaneous water/MLT filtration.',
      descriptionAr:
        'تضم كل محطة صمام تفريغ مستقل وفلتر تهوية كاره للماء وفريتس شبكية قابلة للتعقيم في الأوتوكلاف دون بؤر تلوث.',
      technicalSpecs: { branches: '3 or 6 Independent Branches', poreCompatibility: '47 mm Diameter, 0.45 µm / 0.22 µm' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Potable vs. Purified Water vs. WFI Filtration Volumes',
          titleAr: 'فروق أحجام الترشيح بين المياه الصالحة للشرب و PW و WFI',
          contentEn:
            'Potable water screens coliforms/E. coli in 100 mL (<= 100-500 CFU/mL); Purified Water (PW) tests 1-100 mL on R2A (Limit <= 100 CFU/mL, zero P. aeruginosa / B. cepacia); WFI tests >= 100–200 mL on R2A (Limit <= 10 CFU/100 mL).',
          contentAr:
            'تفحص المياه الصالحة للشرب للكشف عن القولونيات، والمياه المنقاة PW بحد <= 100 CFU/mL مع خلوها من B. cepacia و P. aeruginosa، ومياه الحقن WFI بحجم >= 100–200 mL بحد <= 10 CFU/100 mL.',
        },
      ],
    },
    {
      id: 'mf_gridded_membrane',
      nameEn: '0.45 µm Gridded Mixed Cellulose Ester (MCE) Membranes',
      nameAr: 'أغشية السليلوز الشبكية المعقمة 0.45 µm',
      subtitleEn: 'Retains > 99.99% of bacteria while allowing nutrients to diffuse upward from agar.',
      subtitleAr: 'تحجز البكتيريا على السطح مع السماح بنفاذ مغذيات الآغار للأعلى.',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        '3.1 mm printed black/green grid squares aid rapid CFU counting on 47 mm sterile cellulose nitrate discs certified per ISO 7704.',
      descriptionAr:
        'شبكة مطبوعة بدقة 3.1 مم تسهل عدّ المستعمرات على أقراص 47 مم المعقمة والمعتمدة وفق ISO 7704.',
      technicalSpecs: { poreSize: '0.45 µm nominal (0.22 µm for Mycoplasma/B. diminuta)', membraneDiam: '47 mm' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Zero-Bubble Agar Placement Rule',
          titleAr: 'خطورة فقاعات الهواء تحت غشاء الترشيح',
          contentEn:
            'Any air pocket trapped between the membrane and agar blocks nutrient diffusion, creating false-negative dead zones on the filter grid.',
          contentAr:
            'أي فقاعة هواء محبوسة أسفل الغشاء تمنع وصول الغذاء من الآغار فتظهر بقع فارغة تعطي نتائج سلبية كاذبة.',
        },
      ],
    },
    {
      id: 'mf_vacuum_trap',
      nameEn: 'Oil-Free Diaphragm Vacuum Pump & Liquid Trap Flask',
      nameAr: 'مضخة التفريغ الجافة ودورق الأمان الحاجز للسوائل',
      subtitleEn: 'Protects cleanroom from oil mist and stops filtrate from entering pump.',
      subtitleAr: 'مضخة خالية من الزيت لحماية الغرفة النظيفة مع دورق احتجاز السوائل.',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Chemical-resistant PTFE diaphragm pump coupled via 0.2 µm hydrophobic inline filter to a graduated autoclavable collection flask.',
      descriptionAr:
        'مضخة غشائية مقاومة للتآكل متصلة بدورق تجميع مفرغ عبر فلتر حماية 0.2 µm لمنع تلوث هواء الغرفة النظيفة.',
      technicalSpecs: { vacuum: '-600 mbar regulated', exhaustFilter: '0.2 µm Hydrophobic Inline' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Controlled Filtration Suction',
          titleAr: 'ضبط شدة التفريغ لحماية الخلايا المجهدة',
          contentEn:
            'Excessive vacuum (> 700 mbar) can shear stressed waterborne bacteria; gentle suction maximizes viable colony recovery.',
          contentAr:
            'الشفط القاسي قد يمزق الخلايا البكتيرية المجهدة في المياه النقية؛ لذا يُفضل التفريغ المعتدل لرفع استرداد الميكروبات.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_LAL_ENDOTOXIN_READER_DATA: Instrument = {
  id: 'generic_lal_endotoxin_reader',
  nameEn: 'Kinetic Bacterial Endotoxins Reader (LAL / rFC — USP <85>)',
  nameAr: 'جهاز فحص الذيفانات البكتيرية الداخلي الحركي (LAL Endotoxin Reader - USP <85>)',
  techniqueEn: 'Kinetic Chromogenic & Turbidimetric LAL / USP <85> / EP 2.6.14',
  techniqueAr: 'القياس الحركي اللوني والعكري للذيفانات البكتيرية (USP <85>)',
  taglineEn: '0.001–100 EU/mL endotoxin quantification at 37.0 °C for WFI, parenterals, and medical devices',
  taglineAr: 'تقدير كمي فائق الحساسية (0.001–100 EU/mL) لسموم البكتيريا سلبية الغرام LPS في مياه الحقن WFI والمستحضرات الوريدية',
  descriptionEn:
    'An incubating 96-well optical microplate/tube reader calibrated at 37.0 ± 0.1 °C for Bacterial Endotoxins Testing (BET) per USP <85> and EP 2.6.14. Uses Limulus Amebocyte Lysate (LAL) or recombinant Factor C (rFC) cascades to detect pyrogenic Gram-negative cell-wall lipopolysaccharides (LPS) in Water for Injection (WFI <= 0.25 EU/mL) and injectable formulations.',
  descriptionAr:
    'قارئ بصري حركي حاضن عند 37.0 ± 0.1 °C لاختبار الذيفانات الداخلية البكتيرية (BET / LAL) وفق USP <85> و EP 2.6.14. يقيس التفاعل الأنزيمي اللوني (Chromogenic 405 nm) أو العكري للتحري عن سموم LPS الخاصة بالبكتيريا سلبية الغرام في مياه الحقن WFI (الحد <= 0.25 EU/mL) والأمبولات والمحاليل الوريدية.',
  workflowStepsEn: [
    'Verify all glassware and tips are certified pyrogen-free (< 0.001 EU/mL, depyrogenated at 250 °C).',
    'Calculate Maximum Valid Dilution (MVD = [Endotoxin Limit x Concentration] / lambda) to dilute product interference.',
    'Prepare CSE standard curve (50 to 0.005 EU/mL), negative water control (LRW), sample, and Positive Product Control (PPC spike).',
    'Incubate at 37.0 °C and verify curve r >= |0.980| and PPC spike recovery strictly within 50%–200% per USP <85>.',
  ],
  workflowStepsAr: [
    'التأكد من خلو جميع الزجاجيات والأنابيب من البايروجينات (< 0.001 EU/mL بعد تحميصها عند 250 °C).',
    'حساب التخفيف الأقصى الصالح MVD لتلافي تثبيط أو تعزيز العينة للتفاعل الإنزيمي.',
    'تحضير منحنى المعايرة القياسي CSE، وضابط الماء السلبي LRW، والعينة مع شوكة التحكم الإيجابي PPC.',
    'التحضين عند 37.0 °C والتحقق من معامل الارتباط |r| >= 0.980 واسترداد الشوكة PPC بين 50%–200% وفق USP <85>.',
  ],
  components: [
    {
      id: 'lal_incubating_optics',
      nameEn: '37.0 °C Heated Microplate Block & 405 nm Optical Reader',
      nameAr: 'كتلة الحاضنة البصرية 37.0 °C وقارئ الطول الموجي 405 nm',
      subtitleEn: 'Measures time-to-onset optical density threshold for log-log EU/mL quantification.',
      subtitleAr: 'يرصد زمن بدء تطور اللون أو العكارة لحساب تركيز EU/mL بدقة لوغاريتمية.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Each microplate well is scanned continuously every 15–30 seconds at 340/405 nm (chromogenic/turbidimetric) or 380/440 nm (rFC fluorescence) until delta-OD reaches threshold onset time.',
      descriptionAr:
        'تُمسح كل بئر كل 15–30 ثانية لتسجيل زمن البداية Onset Time الذي يتناسب عكسياً ولوغاريتمياً مع تركيز الذيفان EU/mL.',
      technicalSpecs: { sensitivity: '0.001 – 100 EU/mL', tempAccuracy: '37.0 ± 0.1 °C across 96 wells' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Why Endotoxins Matter Even After Autoclaving WFI',
          titleAr: 'خطورة الذيفانات البكتيرية LPS في مياه الحقن WFI',
          contentEn:
            'Killing Gram-negative bacteria by heat or sterile filtration leaves dead cell-wall LPS fragments (endotoxins) behind. Even 5 EU/kg/h causes high pyrogenic fever, hypotension, and fatal septic shock in patients.',
          contentAr:
            'قتل البكتيريا سلبية الغرام بالتعقيم لا يزيل أجزاء جدارها الخلوي (LPS) التي تسبب حمى شديدة وصدمة إنتانية قاتلة عند الحقن الوريدي حتى بوجود 0 عينة حية.',
        },
      ],
    },
    {
      id: 'lal_validation_software',
      nameEn: '21 CFR Part 11 Kinetic Onset & PPC Spike Validator',
      nameAr: 'برمجية التحقق من استرداد PPC ومنحنى CSE القياسي',
      subtitleEn: 'Enforces USP <85> 50%–200% Positive Product Control spike acceptance.',
      subtitleAr: 'يتحقق آلياً من استرداد الشوكة الإيجابية (50%–200%) وخطية المنحنى |r| >= 0.980.',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'Automatically flags inhibition/enhancement failures if PPC recovery drifts outside 50%–200% or negative blanks trigger false clot.',
      descriptionAr:
        'يرفض النتيجة آلياً إذا أظهرت العينة تثبيطاً أو تعزيزاً خارج مجال 50%–200% لضمان صحة النتيجة السريرية.',
      technicalSpecs: { ppcRule: '50% – 200% Spike Recovery', curveRule: '|r| >= 0.980 across >= 3 logs' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Inhibition & Enhancement Control',
          titleAr: 'منع التثبيط والتعزيز في التفاعل الحيوي',
          contentEn:
            'Chelators (EDTA), high ionic strength, or extreme pH inhibit LAL coagulation enzymes unless adjusted to pH 6.0–8.0 and diluted within MVD.',
          contentAr:
            'تُثبط المواد المخلبية مثل EDTA والأس الهيدروجيني المتطرف إنزيمات LAL إذا لم يُضبط pH العينة بين 6.0–8.0 وتمدد ضمن MVD.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_STERITEST_PUMP_DATA: Instrument = {
  id: 'generic_steritest_pump',
  nameEn: 'Closed Canister Sterility Testing Pump (Steritest — Grade A/B USP <71>)',
  nameAr: 'مضخة فحص العقامة المغلقة للعبوات المعقمة (Steritest Closed Pump - Grade A/B)',
  techniqueEn: 'Closed Membrane Filtration Sterility Testing / USP <71> / EP 2.6.1',
  techniqueAr: 'فحص العقامة المغلق بالترشيح الغشائي داخل Grade A/B (USP <71>)',
  taglineEn: 'Peristaltic twin-canister closed filtration pump preventing false-positive airborne contamination during 14-day sterility incubation',
  taglineAr: 'مضخة تمعجية مزدوجة القنوات لإجراء فحص العقامة USP <71> داخل عبوات مغلقة محمية من تلوث الهواء في جناح White Zone +45 Pa',
  descriptionEn:
    'The gold-standard closed-system sterility testing instrument housed inside an ISO 5 / Grade A Laminar Flow Cabinet or Isolator within the Grade B White Zone (+45 Pa). Dual peristaltic pump rollers transfer the entire injectable batch sample through two sterile 0.45 µm closed canisters, rinse with Fluid A/D, fill one canister with TSB (20–25 °C) and the second with Fluid Thioglycollate Medium (FTM, 30–35 °C) for 14-day incubation.',
  descriptionAr:
    'الجهاز المعياري لاختبار عقامة الحقن والقطرات العينية والمضادات الحيوية وفق USP <71> و EP 2.6.1 داخل كابينة Grade A أو عازل في المنطقة البيضاء (+45 Pa). تضخ بكرات تمعجية معقمة محتوى العينات داخل عبوتين مغلقتين تماماً عبر غشاء 0.45 µm، ثم تُشطف وتُملأ الأولى بوسط TSB للتحضين عند 20–25 °C والثانية بوسط FTM للتحضين عند 30–35 °C لمدة 14 يوماً.',
  workflowStepsEn: [
    'Gown sequentially Black (+15 Pa) -> Grey (+30 Pa) -> White Grade B (+45 Pa) and disinfect vials before entering Grade A LAF.',
    'Lock dual sterile Steritest canisters onto the stainless manifold cradle and thread silicone peristaltic tubing into the pump head.',
    'Pierce sample vials/ampoules via closed vented needle to split filtration equally across both 0.45 µm PVDF/MCE canisters.',
    'Rinse 3 x 100 mL Fluid A/D, clamp bases, fill Canister A with TSB (22.5 °C) & Canister B with FTM (32.5 °C), and incubate 14 days.',
  ],
  workflowStepsAr: [
    'تنفيذ بروتوكول التعاقب (Black +15 Pa -> Grey +30 Pa -> White +45 Pa) وتعقيم أسطح العينات قبل إدخالها لكابينة Grade A.',
    'تثبيت عبوتي Steritest المعقمتين المغلقتين وإدخال أنابيب السيليكون التمعجية داخل رأس المضخة الفولاذي.',
    'سحب العينة بإبرة مغلقة منفّسة وتقسيمها بالتساوي للترشيح عبر غشائي 0.45 µm في العبوة الأولى والثانية.',
    'شطف الأغشية 3 × 100 mL بمحلول Fluid A، ثم تعبئة وسط TSB (22.5 °C) ووسط FTM (32.5 °C) وتحضينها 14 يوماً.',
  ],
  components: [
    {
      id: 'steri_peristaltic_head',
      nameEn: '316L Stainless Peristaltic Split-Head & Safety Guard',
      nameAr: 'رأس المضخة التمعجي الفولاذي 316L مزدوج المسار',
      subtitleEn: 'Delivers closed aseptic pumping without sample ever contacting pump hardware.',
      subtitleAr: 'يضخ العينات داخل أنابيب مغلقة دون تلامس ميكانيكي مع أجزاء المضخة.',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Precision stepper-controlled stainless rollers compress sterile tubing to push equal volume splits simultaneously into both medium canisters.',
      descriptionAr:
        'بكرات فولاذية دقيقة تعصر الأنبوب المعقم لتوزيع الحجم بالتساوي على عبوتي الفحص دون فتح العبوات أو تعريض الأغشية للهواء.',
      technicalSpecs: { pumpSpeed: '10 – 100% stepless (Soft-Ramp)', enclosure: 'VHP-Resistant 316L Polished Chassis' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Why Closed Canisters Replace Open Membrane Funnels',
          titleAr: 'تفوق النظام المغلق على الترشيح المفتوح في فحص العقامة',
          contentEn:
            'Open funnel forceps manipulation accounts for >80% of false-positive sterility failures (OOS). Closed Steritest canisters eliminate forceps transfers entirely.',
          contentAr:
            'يمثل نقل الأغشية بالملاقط في الطريقة المفتوحة السبب الرئيسي (>80%) لنتائج العقامة الإيجابية الكاذبة، بينما يلغي نظام Steritest المغلق لمس الغشاء نهائياً.',
        },
      ],
    },
    {
      id: 'steri_dual_canisters',
      nameEn: 'Twin 0.45 µm Sterile Canisters (TSB Aerobic + FTM Anaerobic)',
      nameAr: 'عبوتان معقمتان مغلقتان (وسط TSB الهوائي + وسط FTM اللاهوائي)',
      subtitleEn: 'Simultaneously detects aerobic bacteria/fungi (22.5 °C) & anaerobes (32.5 °C).',
      subtitleAr: 'تكشف البكتيريا الهوائية والفطور (22.5 °C) واللاهوائيات (32.5 °C) في آن واحد.',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Low-binding PVDF/Durapore canisters resist antibiotics and preservatives while holding 100 mL broth sealed for the mandatory 14-day USP <71> observation period.',
      descriptionAr:
        'عبوات ذات غشاء PVDF منخفض الامتزاز للمضادات الحيوية، تُحفظ مغلقة بوسطي TSB و FTM طوال فترة التحضين القانونية (14 يوماً).',
      technicalSpecs: { incubation: '14 Days (TSB 20–25 °C / FTM 30–35 °C)', membrane: '0.45 µm Low-Binding PVDF' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Why White Zone Requires +45 Pa Over Grey (+30) & Black (+15)',
          titleAr: 'ضرورة الضغط +45 Pa في الغرفة البيضاء White Zone',
          contentEn:
            'Any microscopic door crack causes +45 Pa sterile air to push outward toward Grey (+30 Pa) and Black (+15 Pa), creating a protective outward air shield so zero unsterile spores can ever enter the Sterility Suite.',
          contentAr:
            'يخلق تدرج الضغط الموجب (+45 -> +30 -> +15 -> 0 Pa) ستاراً هوائياً طارداً يمنع تماماً تسرب أي بوغ أو ميكروب من الممرات الخارجية إلى غرفة العقامة.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_AIRBORNE_PARTICLE_COUNTER_DATA: Instrument = {
  id: 'generic_airborne_particle_counter',
  nameEn: 'Laser Airborne Particle Counter (0.5 / 5.0 µm — ISO 14644 / Annex 1)',
  nameAr: 'عداد الجسيمات الهوائية الليزري للغرف النظيفة (Airborne Particle Counter 0.5 / 5.0 µm)',
  techniqueEn: 'Laser Light Scattering Non-Viable Cleanroom Monitoring / ISO 14644-1',
  techniqueAr: 'العدّ الليزري للجسيمات الهوائية غير الحية (ISO 14644-1 / EU GMP Annex 1)',
  taglineEn: 'Isokinetic 28.3–100 L/min laser diode nephelometry tracking Grade A/B/C 0.5 µm & 5.0 µm cleanroom counts',
  taglineAr: 'مسبار أيزوكينيتيكي بمعدل 28.3–100 L/min لرصد جسيمات 0.5 و 5.0 ميكرون في مناطق Grade A/B/C وفق Annex 1',
  descriptionEn:
    'A continuous or portable cleanroom non-viable airborne particle counter utilizing a solid-state laser diode and elliptical mirror detector to classify Grade A/ISO 5 (<= 3,520 particles >= 0.5 µm/m³; <= 20/29 >= 5.0 µm/m³) and Grade B/C microbiology zones under EU GMP Annex 1 and ISO 14644-1.',
  descriptionAr:
    'جهاز قياس ورصد الجسيمات الهوائية غير الحية في الغرف النظيفة بمناطق الأحياء الدقيقة (البيضاء +45 Pa وصب الأطباق +15 Pa). يسحب الهواء بمعدل قياسي 28.3 L/min (1 CFM) أو 100 L/min عبر فوهة أيزوكينيتيكية نحو حزمة ليزر تقيس تشتت الضوء لتصنيف الجسيمات >= 0.5 µm و >= 5.0 µm لحظياً.',
  workflowStepsEn: [
    'Install sterile isokinetic stainless probe facing directly into Grade A unidirectional airflow (0.45 m/s) or vertically in Grade B.',
    'Run daily zero-count purge check with attached 0.2 µm HEPA zero-filter (< 1 count per 5 minutes).',
    'Sample full 1.0 m³ air volume per Grade A/B location (35.3 min at 28.3 L/min or 10 min at 100 L/min) continuously during Sterility testing.',
    'Confirm zero 5.0 µm macro-particle alarm excursions and export 21 CFR Part 11 signed batch cleanroom log.',
  ],
  workflowStepsAr: [
    'تثبيت الفوهة الأيزوكينيتيكية باتجاه معاكس تماماً لتدفق هواء كابينة Grade A (0.45 m/s) أو رأسياً في الغرفة البيضاء.',
    'تنفيذ اختبار التصفير الصباحي (Zero-Count Check) بتركيب مرشح HEPA 0.2 µm والتأكد من قراءة < 1 جسيم خلال 5 دقائق.',
    'سحب حجم قياسي كامل 1.0 m³ لكل نقطة مراقبة أثناء اختبارات العقامة أو صب الأطباق العقيمة.',
    'التحقق من عدم تجاوز حدود 0.5 µm و 5.0 µm المحددة في EU GMP Annex 1 وحفظ التقرير الموقّع إلكترونياً.',
  ],
  components: [
    {
      id: 'apc_isokinetic_probe',
      nameEn: '316L Isokinetic Sampling Probe & Anti-Static Tubing',
      nameAr: 'فوهة السحب الأيزوكينيتيكية ومسبار الهواء غير المكهرب',
      subtitleEn: 'Matches air intake speed to 0.45 m/s laminar downflow so heavy 5.0 µm particles are not deflected.',
      subtitleAr: 'تطابق سرعة السحب مع التدفق الصفائحي لمنع انحراف جسيمات 5.0 µm الثقيلة.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Sharp-edged stainless nozzle minimizes turbulence and electrostatic wall losses across conductive Bev-A-Line tubing (< 1 m length).',
      descriptionAr:
        'فوهة فولاذية حادة الحافة متصلّة بأنبوب موصل للشحنات (< 1 م) لمنع التصاق الجسيمات على الجدران وضمان تمثيل دقيق لحجم 5.0 µm.',
      technicalSpecs: { flowRate: '28.3 L/min (1 CFM) / 100 L/min', tubingLimit: '< 1.0 m Anti-Static Conductive' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Why Tubing Length Matters for 5.0 µm Particles',
          titleAr: 'سبب تحديد طول أنبوب السحب (< 1 م) للجسيمات الكبيرة',
          contentEn:
            'Long or sharply bent plastic tubing traps 5.0 µm particles via impaction and static attraction, falsely passing dirty Grade A zones.',
          contentAr:
            'الأنابيب الطويلة أو المنحنية تحتجز جسيمات 5.0 µm بالقصور الذاتي والشحنات الساكنة فتُعطي قراءات نظافة مضللة.',
        },
      ],
    },
    {
      id: 'apc_laser_chamber',
      nameEn: 'Laser Diode Optical Scattering Cell & Elliptical Mirror',
      nameAr: 'حجرة التشتت الضوئي بالليزر والمرآة الإهليلجية',
      subtitleEn: 'Resolves 0.3 / 0.5 / 1.0 / 3.0 / 5.0 / 10.0 µm aerodynamic particle sizes simultaneously.',
      subtitleAr: 'تفصل 6 قنوات حجمية متزامنة من 0.3 حتى 10.0 ميكرون بدقة ISO 21501-4.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Focused laser beam intersects the air sheath stream; scattered pulses are collected by a gold-plated parabolic mirror onto a PIN photodiode.',
      descriptionAr:
        'يتقاطع شعاع الليزر مع تيار الهواء المحاط بهواء حماية نظيف، فتُجمع النبضات المتشتتة عبر مرآة مقعرة نحو كاشف ضوئي يقيس سعة كل نبضة.',
      technicalSpecs: { channels: '6 Channels (0.3 – 10.0 µm)', calibration: 'ISO 21501-4 PSL Spheres' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'EU GMP Annex 1 Grade A/B Classification',
          titleAr: 'حدود تصنيف Grade A و Grade B وفق EU GMP Annex 1',
          contentEn:
            'Grade A permits <= 3,520 particles/m³ (>= 0.5 µm) both at rest and in operation; Grade B allows <= 3,520 at rest and <= 352,000 in operation.',
          contentAr:
            'تسمح منطقة Grade A بحد <= 3,520 جسيماً/م³ (>= 0.5 µm) أثناء التشغيل والراحة، بينما تسمح Grade B بـ 3,520 في الراحة و 352,000 أثناء التشغيل.',
        },
      ],
    },
    {
      id: 'apc_vacuum_blower',
      nameEn: 'HEPA-Exhausted Closed-Loop Mass-Flow Blower',
      nameAr: 'مضخة السحب المنظّمة بالتدفق الكتلي وعادم HEPA الداخلي',
      subtitleEn: 'Holds +/- 5% volumetric flow stability and exhausts sterile air back into cleanroom.',
      subtitleAr: 'تحافظ على ثبات معدل السحب ±5% وتُعيد الهواء مرشحاً بفلتر HEPA.',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Mass-flow sensor feedback compensates filter loading while internal exhaust HEPA prevents pump brush particulates from entering Grade B air.',
      descriptionAr:
        'حساس تدفق كتلي يثبّت سرعة السحب تلقائياً مع فلتر عادم HEPA يمنع تلويث الغرفة البيضاء بهواء المضخة.',
      technicalSpecs: { flowAccuracy: '± 2.5% (ISO 21501-4 ± 5%)', exhaust: 'Built-in HEPA H13 Exhaust' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Closed Cleanroom Exhaust Hygiene',
          titleAr: 'سلامة عادم الجهاز داخل الغرف العقيمة',
          contentEn:
            'Every portable instrument entering a +45 Pa Grade B suite must filter its own cooling/vacuum exhaust through integral HEPA media.',
          contentAr:
            'يُلزم أي جهاز محمول يعمل داخل الغرفة البيضاء (+45 Pa) بترشيح عادمه عبر فلتر HEPA لمنع نفث جزيئات ميكانيكية.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_MICROBIAL_AIR_SAMPLER_DATA: Instrument = {
  id: 'generic_microbial_air_sampler',
  nameEn: 'Active Viable Microbial Air Sampler (Impaction — USP <1116> / ISO 14698)',
  nameAr: 'جهاز سحب العينات الهوائية الميكروبية النشط (Active Viable Air Sampler)',
  techniqueEn: 'Andersen / Sieve-Impaction Viable Air Monitoring / USP <1116>',
  techniqueAr: 'الجمع النشط بالاصطدام لميكروبات الهواء الحية (USP <1116> / ISO 14698)',
  taglineEn: '100 L/min perforated 316L sieve head impacting airborne bacteria & fungal spores onto 90 mm TSA/SDA plates',
  taglineAr: 'رأس فولاذي مثقب 316L يسحب 100 L/min ليصدم البكتيريا والأبواغ على طبق TSA/SDA لتقييم التلوث الحي (CFU/m³)',
  descriptionEn:
    'Used alongside passive TSA settle plates in Grade A/B/C microbiology zones to quantify viable airborne colony-forming units (CFU/m³) per USP <1116>, ISO 14698, and EU GMP Annex 1. Precision turbine suction accelerates 1,000 L of room air through micro-drilled head apertures so microorganisms impact gently onto sterile agar.',
  descriptionAr:
    'الجهاز المعتمد للمراقبة البيئية النشطة (Active Viable Air Sampling) في غرف العقامة (+45 Pa) والحدود الميكروبية وصب الأطباق (+15 Pa). يسحب حجماً مضبوطاً 1,000 لتر (1 m³) بمعدل 100 L/min عبر رأس مثقّب معقم بالأوتوكلاف فتصطدم الخلايا الميكروبية بسطح الآغار لتنمو وتُعدّ كـ CFU/m³.',
  workflowStepsEn: [
    'Mount an autoclaved 316L perforated sampling head and wipe sampler chassis with sporicidal / 70% sterile IPA.',
    'Aseptically place a pre-incubated 90 mm TSA (or SDA) plate on the retention ring and lock the perforated sieve cover.',
    'Program 1,000 L (10 min at 100 L/min) delayed-start cycle so analyst steps away from Grade A airflow before sampling begins.',
    'Remove plate, incubate 30–35 °C (3 days) then 20–25 °C (2 days), and apply Feller positive-hole correction if CFU > 10.',
  ],
  workflowStepsAr: [
    'تركيب الرأس الفولاذي المثقّب المعقم بالأوتوكلاف وتطهير هيكل الجهاز بمناديل مبيدة للأبواغ وكحول 70%.',
    'تثبيت طبق TSA أو SDA معقم بقطر 90 مم فوق الحامل الداخلي وإغلاق الغطاء المثقب دون لمس سطح الآغار.',
    'تفعيل مؤقت التأخير (Delay Start) لسحب 1,000 لتر حتى يبتعد المحلل عن مسار الهواء الصفائحي قبل بدء الشفط.',
    'تحضين الطبق وتصحيح العدد الإحصائي وفق جدول Feller إذا تجاوز العدد 10 مستعمرات ومقارنته بحدود Annex 1.',
  ],
  components: [
    {
      id: 'mas_sieve_head',
      nameEn: 'Autoclavable 316L 300-Hole Perforated Impaction Head',
      nameAr: 'الرأس الفولاذي 316L ذو الـ 300 ثقب معقم بالأوتوكلاف',
      subtitleEn: 'Achieves d50 cutoff < 1.1 µm biological particle collection efficiency per ISO 14698.',
      subtitleAr: 'يحقق عتبة التجميع الفيزيائي d50 < 1.1 µm وفق معيار ISO 14698.',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Precision laser-drilled anodized aluminum or 316L stainless lid with bayonet lock establishes uniform jet velocity (~20 m/s) across the agar surface.',
      descriptionAr:
        'غطاء فولاذي محفور بالليزر يوجه تيارات هوائية متساوية بسرعة مثالية تصدم الجراثيم بالآغار دون قتلها أو تجفيف الطبق.',
      technicalSpecs: { d50Cutoff: '< 1.1 µm (ISO 14698 validated)', headMaterial: 'Autoclavable AISI 316L (121 °C)' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'EU GMP Annex 1 Viable Air Limits (CFU/m³)',
          titleAr: 'حدود التلوث الميكروبي الحي المسموحة في الهواء (CFU/m³)',
          contentEn:
            'Grade A: < 1 CFU/m³ (Zero growth); Grade B: <= 10 CFU/m³; Grade C: <= 100 CFU/m³; Grade D: <= 200 CFU/m³.',
          contentAr:
            'حد منطقة Grade A: أقل من 1 CFU/m³ (خلو تام)، Grade B: <= 10 CFU/m³، Grade C: <= 100 CFU/m³، Grade D: <= 200 CFU/m³.',
        },
      ],
    },
    {
      id: 'mas_turbine_anemometer',
      nameEn: 'Closed-Loop Turbine & Thermal Mass Anemometer',
      nameAr: 'التوربين المغلق ومقياس التدفق الحراري للمعايرة المستمرة',
      subtitleEn: 'Compensates for agar plate height tolerances and battery drop to lock 100.0 L/min.',
      subtitleAr: 'يعوض تفاوت ارتفاع الآغار في الطبق لتثبيت التدفق على 100.0 L/min.',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Real-time internal mass airflow sensor adjusts brushless impeller RPM automatically, preventing volume under-sampling.',
      descriptionAr:
        'يعدل مستشعر التدفق الداخلي سرعة التوربين لحظياً لضمان سحب 1,000 لتر دقيقة دون تأثر بسمك طبقة الآغار.',
      technicalSpecs: { nominalFlow: '100.0 L/min (± 2.5%)', sampleVolumes: '50 – 2,000 L programmable' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Positive-Hole Statistical Correction (Feller Table)',
          titleAr: 'التصحيح الإحصائي لاحتمال تداخل المستعمرات (Feller Correction)',
          contentEn:
            'When multiple airborne organisms pass through the same sieve hole, one colony forms. Feller formula Pr = N * sum(1/(N-i)) corrects raw CFU counts.',
          contentAr:
            'عند دخول ميكروبين عبر الثقب نفسه ينموان كمستعمرة واحدة؛ لذا يصحح جدول Feller العدد الخام وفق عدد ثقوب الرأس N.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_BI_AUTO_READER_DATA: Instrument = {
  id: 'generic_bi_auto_reader',
  nameEn: 'Rapid Biological Indicator Incubator & Auto-Reader (USP <1229.5>)',
  nameAr: 'حاضنة وقارئ المؤشرات الحيوية السريع للأوتوكلاف (BI Auto-Reader - Geobacillus)',
  techniqueEn: 'Rapid Fluorescence & Spore-Kill Autoclave Validation / USP <1229.5>',
  techniqueAr: 'التحقق السريع من قتل أبواغ Geobacillus stearothermophilus (USP <1229.5>)',
  taglineEn: '56–60 °C incubation & enzymatic alpha-glucosidase fluorescence detection reading 10^6 spore kill in 20–180 min',
  taglineAr: 'حضن حراري 56–60 °C مع كشف فلوري إنزيمي يثبت قتل 10^6 بوغ Geobacillus في الأوتوكلاف خلال دقائق بدل 7 أيام',
  descriptionEn:
    'Dual-purpose heated well incubator and optical fluorescence auto-reader placed in the Sterilization Suite (MB-ROOM-04) to verify every Clean Media and Biohazard Waste Autoclave load. Measures Geobacillus stearothermophilus spore alpha-glucosidase enzyme activity at 57 °C alongside 48-hour visual pH color change.',
  descriptionAr:
    'وحدة حضن وقراءة بصرية مخصصة لغرفة التعقيم والأوتوكلاف (MB-ROOM-04) للتحقق البيولوجي من فعالية دورات التعقيم البخاري في أوتوكلاف الأوساط النظيفة وأوتوكلاف النفايات الحيوية. تقرأ فلورة إنزيم alpha-glucosidase لأبواغ Geobacillus stearothermophilus عند 57 °C خلال 20 دقيقة إلى 3 ساعات.',
  workflowStepsEn: [
    'Retrieve the processed Geobacillus stearothermophilus (>= 10^6 CFU) self-contained BI ampoule after autoclave F0 cycle cools.',
    'Include an unprocessed Positive Control BI ampoule from the exact same lot number.',
    'Crush internal glass media ampoule inside the BI vial and insert both Test and Positive Control into 57.0 °C reader wells.',
    'Confirm Positive Control flashes (+) fluorescence while Autoclaved BI reads NEGATIVE (Pass / Sterile) before releasing media.',
  ],
  workflowStepsAr: [
    'استخراج أمبولة المؤشر الحيوي Geobacillus stearothermophilus (>= 10^6 أبواغ) بعد انتهاء دورة الأوتوكلاف وتبريدها.',
    'تجهيز أمبولة تحكم موجبة غير معقمة (Positive Control) من نفس رقم التشغيلة للمقارنة.',
    'كسر الكبسولة الزجاجية الداخلية للأمبولتين ووضعهما في حفر القارئ المضبوط على 57.0 °C.',
    'التأكد من إيجابية أمبولة التحكم وسلبية الأمبولة المعقمة (Pass) قبل الإفراج عن دفعة الأوساط أو إتلاف النفايات.',
  ],
  components: [
    {
      id: 'bi_heated_wells',
      nameEn: '57.0 °C Multi-Well Thermal Block & Ampoule Crusher',
      nameAr: 'كتلة الحضن متعددة الآبار (57.0 °C) وكاسر الأمبولات',
      subtitleEn: 'Optimal 56–60 °C thermophilic growth regime for Geobacillus stearothermophilus.',
      subtitleAr: 'درجة الحرارة المثلى (56–60 °C) لنمو البكتيريا المحبة للحرارة Geobacillus.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Precision PID-controlled anodized aluminum wells accommodate 8–16 self-contained biological indicators simultaneously with audible pass/fail alerts.',
      descriptionAr:
        'حفر تسخين دقيقة من الألمنيوم تستوعب 8–16 أمبولة مؤشر حيوي مع مؤقت مستقل لكل بئر ومنبه صوتي فوري.',
      technicalSpecs: { incubationTemp: '57.0 ± 1.0 °C (Steam) / 37.0 °C (EO/Dry Heat)', wellCapacity: '10 Independent Wells' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Steam (Geobacillus) vs. Dry Heat (Bacillus atrophaeus)',
          titleAr: 'اختيار نوع البوغ: Geobacillus للبخار مقابل B. atrophaeus للجاف',
          contentEn:
            'USP <1229.5> designates Geobacillus stearothermophilus (D121 >= 1.5 min) for steam autoclaves and Bacillus atrophaeus for 180 °C dry heat ovens.',
          contentAr:
            'تُستخدم أبواغ Geobacillus stearothermophilus للأوتوكلاف البخاري (57 °C حضن)، بينما تُستخدم Bacillus atrophaeus لأفران الحرارة الجافة (37 °C حضن).',
        },
      ],
    },
    {
      id: 'bi_fluorescence_optics',
      nameEn: 'UV-LED Excitation & Alpha-Glucosidase Fluorescence Detector',
      nameAr: 'وحدة الإثارة بالأشعة فوق البنفسجية وكاشف الفلورة الإنزيمية',
      subtitleEn: 'Detects 4-methylumbelliferone cleavage hours before visible pH color shift.',
      subtitleAr: 'يرصد نشاط الإنزيم الحيوي بالساعات الأولى قبل تغير لون الوسط البنفسجي.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Even 1 surviving spore generates active enzyme that hydrolyzes non-fluorescent substrate into bright blue fluorophore detected at 365/460 nm.',
      descriptionAr:
        'حتى بوغ حي واحد يفرز إنزيماً يحلل الركيزة غير المضيئة إلى مركب فلوري يُرصد فورياً على 365/460 nm لتقليص زمن انتظار الإفراج.',
      technicalSpecs: { readoutTime: '20 min – 3 h Rapid Fluorescence', wavelengths: 'Ex 365 nm / Em 460 nm' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Mandatory Positive Control Rule',
          titleAr: 'إلزامية فحص أمبولة التحكم الموجبة في كل اختبار',
          contentEn:
            'If the unsterilized Positive Control fails to turn fluorescent/yellow, the BI lot itself is dead/expired and the entire sterilization verification is invalid.',
          contentAr:
            'إذا لم تعطِ أمبولة التحكم الموجبة غير المعقمة نتيجة إيجابية، يُعد الاختبار باطلاً لعدم حيوية الأبواغ في العبوة.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_MEDIA_PREPARATOR_POURER_DATA: Instrument = {
  id: 'generic_media_preparator_pourer',
  nameEn: 'Automated Culture Media Preparator & Petri Dish Stacker-Pourer',
  nameAr: 'منظومة تحضير الأوساط الآلية وموزع صب الأطباق العقيمة (Media Preparator & Pourer)',
  techniqueEn: 'Closed Sterile Media Dispensing & Automated Plate Pouring / USP <61>',
  techniqueAr: 'الصب الآلي المعقم لأطباق بتري ومضخة توزيع الآغار عند 45 °C',
  taglineEn: 'Peristaltic bubble-free dispensing (15–20 mL/plate) & UV-shielded Petri carousel yielding 600–900 uniform plates/h',
  taglineAr: 'موزع تمعجي خالٍ من الفقاعات يصب 15–20 mL بدقة ±0.5 mL في برج أطباق محمي بـ UV-C ومبرّد هوائياً دون تكثف',
  descriptionEn:
    'Installed inside the Media Pouring Suite (MB-ROOM-07, +15 Pa) directly beside the Grade A Laminar Airflow station. Automates aseptic transfer of autoclaved, 45–50 °C tempered agar through sterile silicone tubing into stacked 90 mm Petri dishes with automated lid lifting, smooth spiral plate leveling, and zero condensation cooling.',
  descriptionAr:
    'جهاز توزيع وصب الأوساط الزراعية الآلي داخل غرفة صب الأطباق العقيمة (MB-ROOM-07 +15 Pa). يسحب الآغار المعقم والمحفوظ عند 45–50 °C بمضخة تمعجية دقيقة، ويرفع أغطية أطباق بتري آلياً داخل حجرة محمية بـ UV-C ليصب 15–20 mL لكل طبق بتجانس سمك تام ومنع تكثف البخار.',
  workflowStepsEn: [
    'Sterilize silicone dispensing tubing assembly inside the Clean Media Autoclave (121 °C, 20 min) prior to setup.',
    'Connect tempered 45.0 °C TSA/SDA media vessel and prime tubing cleanly without introducing foam bubbles.',
    'Load sterile 90 mm Petri dishes into the carousel tower and set target fill volume (e.g., 18.0 mL per plate).',
    'Allow poured stacks to solidify at controlled ambient (+15 Pa), bag, label batch expiry, and run Pre-Incubation & GPT.',
  ],
  workflowStepsAr: [
    'تعقيم أنابيب السيليكون وفوهة الصب داخل الأوتوكلاف النظيف (121 °C) قبل التوصيل.',
    'توصيل دورق الآغار المعقم والمبرّد إلى 45.0 °C وسحب الهواء من الأنبوب دون تكوين فقاعات رغوية.',
    'تعبئة برج الدوران بأطباق بتري المعقمة (90 مم) وضبط حجم الصب القياسي (18–20 mL لكل طبق).',
    'ترك الأطباق لتتصلب دون تكثف، ثم تغليفها وترقيمها وإخضاع عينة منها للتحضين المسبق واختبار GPT.',
  ],
  components: [
    {
      id: 'mp_peristaltic_dispenser',
      nameEn: 'Anti-Drip Peristaltic Agar Pump & Heated Nozzle',
      nameAr: 'مضخة الصب التمعجية المانعة للتقطير والفوهة المدفأة',
      subtitleEn: 'Dispenses 18.0 ± 0.3 mL with reverse-suck anti-drip preventing rim contamination.',
      subtitleAr: 'توزع 18.0 ± 0.3 mL مع شفط عكسي يمنع تلوث حواف الأطباق.',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Stepper-driven rollers execute a micro-retraction at end of each dose so hot molten agar never strings across lid edges.',
      descriptionAr:
        'تُجري البكرات سحباً عكسياً دقيقاً في نهاية كل جرعة لمنع سقوط قطرة آغار على حافة الطبق أو الغطاء.',
      technicalSpecs: { doseAccuracy: '± 0.5% (1 – 99 mL)', throughput: 'Up to 800 plates / hour' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Importance of Uniform Agar Depth (3–4 mm)',
          titleAr: 'أهمية توحيد سماكة الآغار (3–4 مم) في الأطباق',
          contentEn:
            'Shallow agar (< 12 mL) dries out during 5-day fungal incubation, while inconsistent thickness skews antibiotic diffusion zone diameters.',
          contentAr:
            'الأطباق الرقيقة (< 12 mL) تجف خلال 5–7 أيام من التحضين، كما أن تفاوت السمك يخل بنتائج اختبارات الانتشار.',
        },
      ],
    },
    {
      id: 'mp_petri_carousel',
      nameEn: 'UV-C Sterilized Petri Dish Carousel & Vacuum Lid Lifter',
      nameAr: 'برج الأطباق الدوّار المحمي بـ UV-C ورافعة الأغطية الآلية',
      subtitleEn: 'Pauses dispensing automatically during lid movement inside enclosed sterile chamber.',
      subtitleAr: 'حجرة صب مغلقة معقمة ترفع الغطاء لثانية واحدة فقط أثناء الصب.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Automated stacker holds 220–600 dishes under positive filtered air, minimizing exposure window to < 1.5 seconds per plate.',
      descriptionAr:
        'يستوعب البرج 220–600 طبقاً في بيئة محمية بحيث لا يُرفع الغطاء إلا لأجزاء من الثانية مما يخفض التلوث التبادلي.',
      technicalSpecs: { plateCapacity: '220 – 660 Dishes (90 mm)', exposureTime: '< 1.5 sec open lid / plate' },
      informationSections: [
        {
          id: 'definition',
          titleEn: '45 °C Pouring Temp & Zero Condensation Control',
          titleAr: 'ضبط حرارة الصب 45 °C لمنع قطرات التكثف على الغطاء',
          contentEn:
            'Pouring agar above 52 °C fills Petri lids with water droplets that smear bacterial colonies later during incubation.',
          contentAr:
            'الصب بحرارة تفوق 52 °C يملأ الأغطية بقطرات ماء تتساقط على المستعمرات فتطمس العد الدستوري.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_STOMACHER_HOMOGENIZER_DATA: Instrument = {
  id: 'generic_stomacher_homogenizer',
  nameEn: 'Stomacher Paddle Blender Homogenizer (ISO 7218 / USP <61>)',
  nameAr: 'جهاز مجانسة العينات بالمجداف المعقم (Stomacher Paddle Homogenizer)',
  techniqueEn: 'Sterile Bagged Shear-Free Microbial Extraction / ISO 7218 / USP <61>',
  techniqueAr: 'الاستخلاص ومجانسة العينات الميكروبية داخل الأكياس المعقمة (ISO 7218 / USP <61>)',
  taglineEn: 'Twin stainless paddles blending 10–400 mL pharmaceutical ointments, tablets & food matrices inside sterile bags',
  taglineAr: 'مجدافان فولاذيان يستخلصان الميكروبات من المراهم والأقراص والأغذية داخل أكياس معقمة دون تلامس أو غسيل بين العينات',
  descriptionEn:
    'The standard microbial sample homogenization device across Food (ISO 7218 / ISO 6887) and Pharmaceutical Non-Sterile MLT (USP <61>/<62>) QC laboratories. Two reciprocating stainless paddles compress a sterile disposable polyethylene bag containing sample (e.g., 10 g cream/tablet or 25 g food) + 90/225 mL Buffered Peptone Water or TSB-Polysorbate neutralizer, releasing embedded microorganisms without mechanical blade heating or cross-contamination.',
  descriptionAr:
    'الجهاز المعياري لتحضير ومجانسة العينات الصلبة واللزجة في فحوصات الحدود الميكروبية للأدوية (USP <61>) وسلامة الأغذية (ISO 7218). تضغط مجاديف فولاذية متناوبة على كيس معقم وحيد الاستخدام يحتوي العينة ومحلول التخفيف المعادل، فتُحرر البكتيريا من النسيج دون شفر معدنية ترفع الحرارة أو تسبب تلوثاً تبادلياً.',
  workflowStepsEn: [
    'Aseptically weigh 10.0 g (pharma) or 25.0 g (food) into a sterile filter-lined Stomacher bag via gravimetric diluter.',
    'Add 90 mL / 225 mL sterile Buffered Sodium Chloride-Peptone or Lecithin/Polysorbate neutralizer (1:10 initial dilution).',
    'Clamp top of sterile bag tightly inside the stainless front door (3–5 cm above paddle stroke zone).',
    'Run 60–120 seconds at 230–260 strokes/min; pipette clarified supernatant directly from the integrated filter chamber.',
  ],
  workflowStepsAr: [
    'وزن 10.0 g (دواء/تجميل) أو 25.0 g (غذاء) داخل كيس Stomacher معقم مبطن بفلتر جانبي.',
    'إضافة 90 mL أو 225 mL من محلول الببتون الموقّى أو معادل التوين/ليسيثين لتحقيق التخفيف الأولي 1:10.',
    'إغلاق فوهة الكيس داخل الباب الفولاذي بإحكام مع ترك هامش أمان أعلى المجدافين.',
    'التشغيل لمدة 60–120 ثانية وسحب السائل الرائق من حجرة الفلتر الجانبية مباشرة للزرع أو الترشيح.',
  ],
  components: [
    {
      id: 'st_dual_paddles',
      nameEn: 'Reciprocating 316L Stainless Paddles & Adjustable Stroke Plate',
      nameAr: 'المجدافان التردديان من الفولاذ 316L ولوحة ضبط المسافة',
      subtitleEn: 'Delivers gentle peristaltic shear that detaches bacteria without lethal heat rise.',
      subtitleAr: 'يولدان ضغطاً تمعجياً متناوباً يفكك العينة دون تسخين قاتل للبكتيريا.',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'Alternating forward-reverse paddle strokes create rapid hydrodynamic swirling inside the sealed bag; gap spacing adjusts to match thick tablets vs. soft creams.',
      descriptionAr:
        'تولد الضربات المتناوبة تياراً مائياً سريعاً يفصل الميكروبات عن الدهون والنشا، مع إمكانية ضبط مسافة الضغط حسب قساوة العينة.',
      technicalSpecs: { speedRange: '4 – 10 strokes/sec (240–600 rpm)', bagVolume: '50 – 400 mL Standard Bags' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Paddle Blender vs. Rotary Blade Homogenizer',
          titleAr: 'أفضلية المجداف (Stomacher) على الخلاط ذي الشفرات',
          contentEn:
            'High-speed metal blades generate frictional heat (> 45 °C) that kills heat-sensitive Gram-negatives and require full autoclaving between every single sample.',
          contentAr:
            'الشفرات الدوارة ترفع حرارة العينة فتقتل البكتيريا الحساسة وتستوجب تعقيماً كاملاً بعد كل عينة، بينما الأكياس المعقمة تلغي التلوث التبادلي نهائياً.',
        },
      ],
    },
    {
      id: 'st_drip_door',
      nameEn: 'Sealed Drip-Tray Door & Filter-Bag Containment Chamber',
      nameAr: 'باب الإحكام الفولاذي وصينية الأمان السفلية',
      subtitleEn: 'Removable autoclavable drip tray catches accidental bag tears safely.',
      subtitleAr: 'صينية فولاذية قابلة للإزالة والتعقيم تحتجز أي تسرب عرضي فوراً.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Quick-release door latch clamps the bag collar securely and automatically halts paddles if unlatched during operation.',
      descriptionAr:
        'مقبض أمان يثبّت عنق الكيس ويوقف المجدافين تلقائياً عند فتح الباب مع نافذة مراقبة واضحة.',
      technicalSpecs: { timer: '10 s – 30 min / Continuous', safety: 'Door-Open Auto Cutout + Drip Tray' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Side-Filter Bag Supernatant Separation',
          titleAr: 'دور الغشاء الجانبي داخل الكيس في اختبارات MLT',
          contentEn:
            'Lateral 250 µm mesh inside filter bags holds back insoluble tablet excipients and food pulp so pipettes and 0.45 µm membranes never clog.',
          contentAr:
            'يحجز الفلتر الجانبي رواسب الأقراص وألياف الغذاء داخل الكيس ليُتيح سحب رشاحة صافية جاهزة للعدّ أو الترشيح الغشائي.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_BIOLOGICAL_MICROSCOPE_DATA: Instrument = {
  id: 'generic_biological_microscope',
  nameEn: 'Phase-Contrast & Brightfield Biological Microscope (1000× Oil — USP <1113>)',
  nameAr: 'المجهر البيولوجي المزدوج بتباين الطور والزيت المغمور 1000× (Biological Microscope)',
  techniqueEn: 'Brightfield, Phase-Contrast & 1000× Oil Immersion Microscopy / USP <1113>',
  techniqueAr: 'الفحص المجهري الضوئي وتباين الطور للصبغات والفطور والأبواغ (USP <1113>)',
  taglineEn: 'Köhler LED optics, 4×–100× Oil Plan-Achromat turret & phase condenser for Gram stain, yeasts, hyphae & spore checks',
  taglineAr: 'عدسات Plan-Achromat حتى 1000× بالزيت المغمور مع مكثف تباين الطور لفحص صبغة غرام والخيوط الفطرية والأبواغ',
  descriptionEn:
    'Essential compendial optical microscope (Olympus CX43 / Zeiss Primostar 3 class) positioned in the Incubation & Examination Suite (MB-ROOM-05) for primary USP <1113> / ISO 7218 cellular morphology triage. Supports both stained brightfield (Gram crystal violet/safranin differentiation at 1000× oil immersion, N.A. 1.25) and unstained phase-contrast imaging of yeast budding, mold conidiophores, and endospore motility.',
  descriptionAr:
    'مجهر مخبري ثلاثي العينية متكامل (في غرفة التحضين والفحص المجهري MB-ROOM-05) يُعد الخطوة الأولى الإلزامية في تعريف الميكروبات وفق USP <1113> و ISO 7218. يجمع بين الحقل المضيء بتكبير 1000× بالزيت المغمور لقراءة صبغة غرام وتباين الطور (Phase-Contrast) لفحص الخمائر والخيوط الفطرية والأبواغ الحية دون تلوين.',
  workflowStepsEn: [
    'Prepare a thin heat-fixed bacterial smear stained via Gram protocol (Crystal Violet -> Iodine -> Acetone-Alcohol -> Safranin) or lactophenol cotton blue wet mount for fungi.',
    'Align Köhler LED illumination and open Abbe N.A. 1.25 condenser diaphragm cleanly (or rotate turret to PH3 ring for phase-contrast).',
    'Focus at 10× and 40× first, then swing to 100× with one drop of Type A immersion oil (nD = 1.515) to verify Gram (+/-), cocci/rods, or spore morphology.',
    'Wipe 100× oil objective immediately after inspection using clean optical lens tissue only (zero xylene/acetone); document digital image to LIMS.',
  ],
  workflowStepsAr: [
    'تحضير شريحة زجاجية رقيقة مصبوغة بصبغة غرام (بنفسجي بلوري ← يود لوغول ← مزيل لون ← سافرانين) أو تحضير رطب باللاكتوفينول للفطور.',
    'ضبط إضاءة كوهلر LED وفتحة مكثف آبي (Abbe N.A. 1.25) أو تدوير القرص إلى حلقة الطور PH3 عند الفحص الرطب.',
    'الفحص التدرجي بالعدسة 10× ثم 40×، ثم وضع قطرة زيت مغمور (nD = 1.515) والفحص بعدسة 100× (تكبير كلي 1000×) لتمييز الشكل والغرام.',
    'مسح عدسة الزيت 100× فور الانتهاء بورق تنظيف العدسات الجاف المخصص وتوثيق الصورة الرقمية في سجل التعريف.',
  ],
  components: [
    {
      id: 'mic_oil_objectives',
      nameEn: '4-Position Plan-Achromat Nosepiece (4×, 10×, 40×, 100× Oil N.A. 1.25)',
      nameAr: 'البرج الرباعي للعدسات الشيئية (حتى 100× زيت N.A. 1.25)',
      subtitleEn: 'Resolves 0.22 µm bacterial cell walls and diplococci at 1000× total magnification.',
      subtitleAr: 'يوفر قدرة تحليلية تصل إلى 0.22 µm لتمييز أشكال البكتيريا الدقيقة عند 1000×.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Infinity-corrected spring-loaded 100× oil immersion objective matches glass slide refractive index (n = 1.515) to capture wide-angle diffracted rays.',
      descriptionAr:
        'عدسة زيتية مزودة بنابض حماية، تطابق قرينة انكسار الزجاج (1.515) لمنع تشتت الضوء وتحقيق أعلى وضوح للخلايا البكتيرية.',
      technicalSpecs: { magnification: '40× – 1000× (10× Eyepieces)', resolutionLimit: '≈ 0.22 µm (N.A. 1.25 @ 550 nm)' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Compendial Gram Reaction Significance (USP <1113>)',
          titleAr: 'الأهمية الدستورية لصبغة غرام قبل التعريف الآلي',
          contentEn:
            'USP <1113> mandates Gram staining + catalase/oxidase triage before loading VITEK cards so correct GN, GP, or YST identification card sets are chosen.',
          contentAr:
            'يشترط دستور USP <1113> تحديد تفاعل غرام وشكل الخلية أولاً لاختيار بطاقة التعريف الصحيحة (سالبة/موجبة الغرام أو خمائر) في أجهزة التعريف الآلي.',
        },
      ],
    },
    {
      id: 'mic_phase_condenser',
      nameEn: 'Abbe 1.25 N.A. Phase-Contrast Condenser & Köhler LED Illuminator',
      nameAr: 'مكثف آبي لتباين الطور (N.A. 1.25) ووحدة إضاءة كوهلر LED',
      subtitleEn: 'Reveals translucent endospores, capsules, and fungal septa without staining distortion.',
      subtitleAr: 'يكشف الأبواغ البكتيرية والخيوط الفطرية الشفافة بتباين حاد دون صبغ.',
      roleType: 'core',
      visualKey: 'lamp_source',
      descriptionEn:
        'Matching annular phase ring retards undeviated background light by λ/4, converting phase shifts in live bacteria into crisp dark contrast.',
      descriptionAr:
        'تحول حلقات الطور الموجودة بالمكثف فروق معامل الانكسار في الخلايا الحية إلى تباين ضوئي واضح يظهر الأبواغ وحركة البكتيريا.',
      technicalSpecs: { lightSource: '5500 K Constant-Color LED', phaseTurret: 'BF / PH1 / PH2 / PH3 Annuli' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Immediate Fungal Hyphae & Spore Triage',
          titleAr: 'الفحص الفوري للخيوط الفطرية والأبواغ',
          contentEn:
            'Phase contrast identifies filamentous molds (Aspergillus vs. Penicillium) and endospores inside Bacillus colonies within 2 minutes.',
          contentAr:
            'يمكّن الفحص بتباين الطور من تمييز الخيوط الفطرية والأبواغ البكتيرية الداخلية في مستعمرات العصيات خلال دقيقتين.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_MICROBIAL_ID_SYSTEM_DATA: Instrument = {
  id: 'generic_microbial_id_system',
  nameEn: 'Automated Microbial ID System & McFarland Densitometer (VITEK 2 / MALDI-TOF)',
  nameAr: 'منظومة التعريف الميكروبي الآلي ومقياس عكورة مكفرلاند (Microbial ID & McFarland)',
  techniqueEn: 'Automated Biochemical Card / MALDI-TOF Identification / USP <1113>',
  techniqueAr: 'التعريف البكتيري والفطري الآلي وضبط عكورة اللقاح 0.5 McFarland (USP <1113>)',
  taglineEn: '64-well biochemical/enzymatic cards & DensiCHEK 0.50–0.63 McFarland densitometer identifying USP <62> isolates',
  taglineAr: 'بطاقات تفاعل حيوي (64 بئراً) مع مقياس عكورة مكفرلاند (0.50–0.63 McF) لتحديد هوية العزلات والممرضات المحددة بدقة',
  descriptionEn:
    'Compendial microbial identification suite (bioMérieux VITEK 2 Compact / Bruker Biotyper + DensiCHEK Plus class) sited in the MLT Testing Room (MB-ROOM-09) directly beside the Biosafety LAF Cabinet. Quantifies pure colony suspensions to exact McFarland turbidity (0.50–0.63 McF ≈ 1.5 × 10^8 CFU/mL) and resolves species identity for USP <62> / Annex 1 environmental and water isolates (including Burkholderia cepacia complex).',
  descriptionAr:
    'منظومة التعريف الميكروبي الكمي والنوعي الموضوعة في غرفة الفحوصات الميكروبية (MB-ROOM-09) بجانب كابينة الأمان الحيوي. تضبط تركيز معلق المستعمرة النقية بمقياس عكورة مكفرلاند الرقمي (0.50–0.63 McF) ثم تحضن وتقرأ بطاقات التفاعلات البيوكيميائية آلياً لتعريف الممرضات المحددة USP <62> وعزلات المياه والرقابة البيئية.',
  workflowStepsEn: [
    'Verify colony purity by subculturing 18–24 h isolated colonies; check Gram stain and oxidase/catalase first per USP <1113>.',
    'Suspend pure colonies into 3.0 mL sterile 0.45% saline and verify 0.50–0.63 McFarland reading on the optical densitometer.',
    'Select matching GN (Gram-Negative), GP (Gram-Positive), BCL (Bacillus), or YST (Yeast) card and dock rack into vacuum filler module.',
    'Confirm >= 93% species confidence score in 21 CFR Part 11 software; review any low-discrimination B. cepacia or Salmonella alerts.',
  ],
  workflowStepsAr: [
    'التأكد من نقاء المستعمرة بعزل حديث (18–24 ساعة) وإجراء فحص صبغة غرام والأوكسيداز والكاتالاز أولاً وفق USP <1113>.',
    'تعليق المستعمرة النقية في 3.0 mL محلول ملحي معقم 0.45% وضبط العكورة بدقة بين 0.50 و 0.63 McFarland.',
    'اختيار البطاقة المطابقة (GN لسلبية الغرام، GP لموجبة الغرام، BCL للعصيات، أو YST للخمائر) وتفريغ الهواء لتعبئتها آلياً.',
    'مراجعة نسبة الثقة (>= 93%) في التقرير الإلكتروني مع التشديد على عزل Burkholderia cepacia و Salmonella.',
  ],
  components: [
    {
      id: 'id_biochemical_incubator_optics',
      nameEn: '64-Well Biochemical Card Incubator & Multi-Wavelength Photometer',
      nameAr: 'حاضنة البطاقات ذات الـ 64 بئراً والقارئ الطيفي المتعدد',
      subtitleEn: 'Monitors kinetic colorimetric & turbidimetric enzymatic reactions every 15 minutes.',
      subtitleAr: 'يقرأ التغيرات اللونية والإنزيمية وتحلل السكريات كل 15 دقيقة آلياً.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        '35.5 °C sealed carousel holds 15–60 miniaturized reagent cards; 430 nm, 568 nm, and 660 nm LED detectors track substrate utilization profiles.',
      descriptionAr:
        'حاضنة دوارة عند 35.5 °C تحلل بصمة الأيض الكربوهيدراتي والإنزيمي لـ 64 تفاعلاً كل 15 دقيقة لتحديد النوع البكتيري خلال 4–8 ساعات.',
      technicalSpecs: { incubationTemp: '35.5 ± 1.0 °C', databaseCoverage: '> 500 Clinical, Pharma & Water Taxa' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'USP <62> & Water Objectionable Species Detection',
          titleAr: 'التعريف الحاسم لمجموعة Burkholderia cepacia وممرضات USP <62>',
          contentEn:
            'Accurately flags Burkholderia cepacia complex (critical USP <60> aqueous formulation hazard), P. aeruginosa, S. aureus, E. coli, and C. albicans.',
          contentAr:
            'يعرّف بدقة البكتيريا المرفوضة دستورياً مثل Burkholderia cepacia complex في المستحضرات المائية إضافة لممرضات USP <62>.',
        },
      ],
    },
    {
      id: 'id_mcfarland_densitometer',
      nameEn: 'Optical 580 nm McFarland Turbidity Densitometer (DensiCHEK)',
      nameAr: 'مقياس عكورة مكفرلاند الضوئي (McFarland Densitometer)',
      subtitleEn: 'Standardizes bacterial inoculum concentration (0.50–0.63 McF ≈ 1.5 × 10^8 CFU/mL).',
      subtitleAr: 'يضبط تركيز معلق البكتيريا بدقة (0.5 McF) لمنع تباطؤ أو إغراق البطاقات.',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'LED nephelometric tube reader calibrated with NIST traceable 0.0, 0.5, 2.0, and 3.0 McFarland glass/latex turbidity standards.',
      descriptionAr:
        'مقياس ضوئي للأنابيب يُعاير يومياً بأنابيب مكفرلاند المرجعية (0.0، 0.5، 2.0، 3.0) لضمان تجانس كثافة اللقاح.',
      technicalSpecs: { range: '0.00 – 4.00 McFarland (± 0.05 McF)', targetWindow: '0.50 – 0.63 McF (GN/GP)' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Why Inoculum Turbidity Controls ID Accuracy',
          titleAr: 'أثر دقة عكورة اللقاح على موثوقية التعريف',
          contentEn:
            'Under-inoculated suspensions (< 0.45 McF) cause false-negative enzyme wells and delayed IDs, whereas > 0.70 McF skews antibiotic resistance profiles.',
          contentAr:
            'نقص العكورة عن 0.45 يعطي نتائج سلبية كاذبة في البطاقات، بينما زيادتها عن 0.70 تربك قراءات التحسس الدوائي.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_ANAEROBIC_CHAMBER_DATA: Instrument = {
  id: 'generic_anaerobic_chamber',
  nameEn: 'Anaerobic Incubation Chamber & GasPak Jar System (USP <62>/<71>)',
  nameAr: 'حجرة ونظام التحضين اللاهوائي (Anaerobic Chamber & GasPak System)',
  techniqueEn: 'Obligate Anaerobic Incubation (<0.1% O2) & Clostridium Assay / USP <62>',
  techniqueAr: 'الزرع والتحضين اللاهوائي لمطثيات Clostridium spp. (< 0.1% O2)',
  taglineEn: 'Oxygen-free (<0.1% O2, 5–10% CO2) palladium-catalyzed chamber & jars for Clostridium sporogenes & anaerobes',
  taglineAr: 'بيئة معزولة خالية من الأوكسجين (< 0.1% O2) مع محفز البلاديوم ومؤشر ريزازورين لزرع Clostridium واختبار مطثيات USP <62>',
  descriptionEn:
    'Specialized anaerobic atmosphere workstation and GasPak palladium-catalyst jar assembly located in the Incubation Suite (MB-ROOM-05). Maintains < 0.1% O2 and 5–10% CO2 at 35.0 °C (monitored continuously via resazurin redox indicator strips) for USP <62> Clostridium sporogenes enumeration, ISO 15213 sulfite-reducing Clostridia in water/foods, and anaerobic media fertility controls.',
  descriptionAr:
    'حجرة تحضين وأوعية لاهوائية محكمة موضوعة في غرفة التحضين (MB-ROOM-05) لتوفير جو خالٍ من الأوكسجين (< 0.1% O2 مع 5–10% CO2) عند 35 °C. تُستخدم لفحص جراثيم Clostridium المحددة في الدواء وفق USP <62>، واختبارات خصب وسط FTM اللاهوائي في فحص العقامة، وفحص المطثيات المختزلة للكبريتيت في المياه والأغذية (ISO 15213).',
  workflowStepsEn: [
    'Place freshly inoculated Reinforced Clostridial Agar (RCA) or blood agar plates plus a sterile sealed methylene blue/resazurin anaerobic indicator strip inside the jar or pass-through lock.',
    'Flush chamber with mixed anaerobic gas (80% N2 / 10% H2 / 10% CO2) across regenerated palladium catalyst pellets, or insert activated ascorbic-acid GasPak sachet and clamp lid tightly.',
    'Confirm redox indicator strip turns from pink/blue to completely colorless within 2–4 hours at 35.0 ± 1.0 °C.',
    'Inspect Clostridium sporogenes positive controls and sample plates after 48 hours immediately to avoid air-exposure loss.',
  ],
  workflowStepsAr: [
    'ترتيب أطباق آغار الكلوستريديوم المعزز (RCA) أو أطباق الدم المزروعة مع شريط مؤشر ريزازورين/أزرق الميثيلين داخل الوعاء أو حجرة التمرير.',
    'تمرير مزيج الغاز اللاهوائي (80% N2 / 10% H2 / 10% CO2) عبر محفز البلاديوم، أو تفعيل ظرف GasPak وإحكام غلق الغطاء.',
    'التحقق من تحوّل شريط المؤشر من الوردي/الأزرق إلى عديم اللون خلال 2–4 ساعات من التحضين عند 35.0 °C.',
    'فحص مستعمرات Clostridium sporogenes ومقارنة شاهد النمو بعد 48 ساعة فور الفتح لتفادي موت اللاهوائيات بالهواء.',
  ],
  components: [
    {
      id: 'ana_catalyst_envelope',
      nameEn: 'Palladium Catalyst Module & Anaerobic Gas Regulation Manifold',
      nameAr: 'وحدة محفز البلاديوم ومنظم مزيج الغاز اللاهوائي',
      subtitleEn: 'Scavenges trace residual oxygen to < 0.1% while establishing 5–10% CO2.',
      subtitleAr: 'يزيل أي أثر للأوكسجين (< 0.1% O2) ويثبّت نسبة ثاني أكسيد الكربون 5–10%.',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Palladium-coated alumina catalyst converts residual O2 + H2 into harmless H2O vapor, driving redox potential below -110 mV required by strict anaerobes.',
      descriptionAr:
        'يتفاعل محفز البلاديوم مع آثار الأوكسجين لإزالتها كلياً وخفض جهد الأكسدة والاختزال لأقل من -110 mV اللازم لنمو المطثيات.',
      technicalSpecs: { residualO2: '< 0.10% (< 1,000 ppm)', atmosphereMix: '80% N2 / 10% H2 / 10% CO2' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Regenerating vs. Single-Use Sachet Systems',
          titleAr: 'صيانة محفز البلاديوم ومراقبة تسممه بالـ H2S',
          contentEn:
            'Hydrogen sulfide produced by Clostridia poisons palladium catalysts over time; bake reusable catalysts at 160 °C for 2 h or replace sachets every run.',
          contentAr:
            'تُتلف أبخرة كبريتيد الهيدروجين H2S الناتجة عن الكلوستريديوم محفز البلاديوم؛ لذا يجب تنشيطه حرارياً على 160 °C أو استخدام ظروف وحيدة الاستعمال.',
        },
      ],
    },
    {
      id: 'ana_redox_monitor',
      nameEn: 'Resazurin Redox Indicator & Digital O2 / Temp Controller',
      nameAr: 'مؤشر الأكسدة والاختزال ريزازورين ومراقب الحرارة 35.0 °C',
      subtitleEn: 'Continuous proof of true anoxic conditions (< -110 mV) throughout 48 h hold.',
      subtitleAr: 'إثبات بصري ورقمي مستمر لانعدام الأوكسجين طوال فترة التحضين 48 ساعة.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Dual verification combining electrochemical O2 telemetry in workstation cabinets with irreversible pink-to-white chemical strips inside jars.',
      descriptionAr:
        'مراقبة مزدوجة تجمع بين حساس الأوكسجين الإلكتروني في الحجرة وشرائط ريزازورين الكيميائية التي تبيض تماماً عند انعدام الأوكسجين.',
      technicalSpecs: { tempControl: '35.0 ± 0.5 °C', redoxIndicator: 'Resazurin (< -110 mV colorless)' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'USP <62> Clostridium Absence Validation',
          titleAr: 'التحقق من غياب المطثيات وفق USP <62>',
          contentEn:
            'A negative sample test is valid ONLY if the colorless resazurin strip confirms anoxia and the C. sporogenes ATCC 11437 control shows luxuriant anaerobic growth.',
          contentAr:
            'لا تُقبل النتيجة السلبية للعينة ما لم يُثبت شريط المؤشر اللاهوائية الكاملة وتنمو سلالة الشاهد C. sporogenes بوضوح.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_ANTIBIOTIC_ZONE_READER_DATA: Instrument = {
  id: 'generic_antibiotic_zone_reader',
  nameEn: 'Antibiotic Bioassay Zone Reader (Cylinder-Plate Potency — USP <81> / EP 2.7.2)',
  nameAr: 'قارئ هالات تثبيط المضادات الحيوية (Antibiotic Bioassay Zone Reader — USP <81>)',
  techniqueEn: 'Microbiological Antibiotic Potency Bioassay / USP <81> / EP 2.7.2',
  techniqueAr: 'قياس فعالية المضادات الحيوية بيولوجياً بهالات التثبيط (USP <81>)',
  taglineEn: '0.01 mm precision darkfield optical projector & caliper computing % potency from 5×1 / 3×3 inhibition zone diameters',
  taglineAr: 'جهاز قياس ضوئي رقمي بدقة 0.01 mm يحسب النسبة المئوية لفعالية المضاد الحيوي (% Potency) من أقطار هالات التثبيط',
  descriptionEn:
    'Specialized microbiological potency reader (ProtoCOL 3 / BIOMIC / Fisher Zone Reader class) placed beside the Colony Counter in MB-ROOM-05. Measures razor-sharp circular inhibition zone diameters (mm) cast around stainless Penicillin cylinders or paper discs on large assay plates to calculate biological potency (%) of Vancomycin, Gentamicin, Polymyxin B, Neomycin, and Nystatin per USP <81> and EP 2.7.2.',
  descriptionAr:
    'قارئ هالات تثبيط المضادات الحيوية الدستوري الموضوع في غرفة التحضين والقياس (MB-ROOM-05). يقيس أقطار دوائر التثبيط الشفافة حول أسطوانات الفولاذ أو الأقراص بدقة ±0.01 mm لحساب الفاعلية البيولوجية للمضادات الحيوية (% Potency) في المستحضرات الدوائية وفق دستور USP <81> و EP 2.7.2، واختبارات التحسس السريرية.',
  workflowStepsEn: [
    'Incubate seeded bioassay agar plates (5×1 USP <81> or 3×3 EP Latin-square design) carrying reference Standard and Unknown dilutions at 32–37 °C for 16–18 hours.',
    'Verify sharp, symmetrical circular zone edges without microbial haze overgrowth before placing plate on the backlit glass platen.',
    'Align optical crosshairs or automated camera ring onto opposite edges of each inhibition halo to capture exact diameter in mm.',
    'Export 6–15 Standard vs. Sample replicate diameters to calculate log-dose parallel-line regression and confirm 90.0%–115.0% potency.',
  ],
  workflowStepsAr: [
    'تحضين أطباق المعايرة الحيوية المصبوبة بالتلقيح المنتظم (تصميم 5×1 لـ USP <81> أو المربع اللاتيني 3×3) لمدة 16–18 ساعة.',
    'فحص حدة واستدارة حواف هالات التثبيط حول الأسطوانات وخلوها من تداخل النمو السطحي قبل القياس.',
    'محاذاة مؤشر القارئ البصري الدقيق على طرفي قطر كل هالة لتسجيل القطر بالمليمتر (بدقة 0.01–0.1 mm).',
    'حساب انحدار الجرعة اللوغاريتمي ومطابقة الفعالية الدوائية ضمن المدى الدستوري (عادة 90.0%–115.0%).',
  ],
  components: [
    {
      id: 'azr_darkfield_stage',
      nameEn: 'Darkfield Optical Platen & Stainless Penicillin-Cylinder Assay Plate',
      nameAr: 'منصة الحقل المظلم البصرية وطبق أسطوانات الفحص الدستوري',
      subtitleEn: 'High-contrast oblique illumination sharpens faint halo boundaries.',
      subtitleAr: 'إضاءة مائلة عالية التباين توضح حافة هالة التثبيط بدقة بالغة.',
      roleType: 'core',
      visualKey: 'lamp_source',
      descriptionEn:
        'Anti-glare darkfield stage accommodates both 90 mm Kirby-Bauer dishes and large 240 × 240 mm EP bioassay trays with zero parallax error.',
      descriptionAr:
        'لوح إضاءة مائلة خالية من الوهج يستوعب أطباق 90 مم وألواح المعايرة المربعة 240 مم مع إلغاء خطأ اختلاف المنظر البصري.',
      technicalSpecs: { plateSupport: '90 mm – 245 mm Bioassay Trays', illumination: 'Telecentric Dual Darkfield LED' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'USP <81> 5×1 Design & Parallelism Check',
          titleAr: 'تصميم 5×1 الدستوري ومقارنة الجرعة المرجعية S3',
          contentEn:
            'Alternates Reference Median (S3) and Unknown sample cylinders across three plates per concentration to eliminate plate-to-plate agar thickness drift.',
          contentAr:
            'يتناوب وضع الجرعة المرجعية الوسطى S3 مع العينة المجهولة في كل طبق لإلغاء أثر فروقات سماكة الآغار بين الأطباق.',
        },
      ],
    },
    {
      id: 'azr_digital_caliper',
      nameEn: '0.01 mm Optical / Digital Ring Caliper & USP <81> Regression Engine',
      nameAr: 'مقياس القطر الرقمي (0.01 mm) وحاسبة الفعالية الدستورية USP <81>',
      subtitleEn: 'Automated ANOVA validity, slope parallelism, and 95% confidence fiducial limits.',
      subtitleAr: 'تحقق إحصائي آلي من خطية المنحنى والتوازي وحدود الثقة 95%.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'High-resolution telecentric vision sensor or vernier ring measures 5–45 mm halos accurately and flags non-parallel or skewed replicates.',
      descriptionAr:
        'حساس قياس دقيق يرصد الهالات من 5 إلى 45 mm ويطبق معادلات الخطوط المتوازية للتحقق من سلامة الميل وتباين القياس.',
      technicalSpecs: { resolution: '0.01 mm (10 µm)', zoneRange: '5.0 – 50.0 mm Halo Diameter' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Why Potency Bioassays Complement HPLC',
          titleAr: 'لماذا يكمل الفحص الحيوي USP <81> تحليل HPLC؟',
          contentEn:
            'For complex multi-component antibiotics (Polymyxin B, Vancomycin, Nystatin, Bacitracin), chemical peak area alone cannot prove biological antimicrobial activity.',
          contentAr:
            'في المضادات متعددة المكونات (مثل البوليميكسين والباستراسين والنيستاتين)، يثبت الفحص الحيوي الفعالية القاتلة الفعلية ولا يكتفى بمساحة قمة HPLC.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const GENERIC_ATP_BIOLUMINOMETER_DATA: Instrument = {
  id: 'generic_atp_bioluminometer',
  nameEn: 'ATP Hygiene Surface & Rinse Bioluminometer (ISO 18593 / GMP / HACCP)',
  nameAr: 'مقياس التلألؤ الحيوي السريع لنظافة الأسطح والمياه (ATP Bioluminometer)',
  techniqueEn: 'Firefly Luciferase ATP Bioluminescence Cleanliness Verification / ISO 18593',
  techniqueAr: 'التحقق السريع من نظافة الأسطح وشطف CIP بالتلألؤ الحيوي ATP (RLU)',
  taglineEn: '10-second photodiode detection of organic & microbial ATP residues (RLU) on washed glassware, LAF decks & food lines',
  taglineAr: 'كشف فوري خلال 10 ثوانٍ لبقايا ATP العضوية والميكروبية بوحدة RLU بعد غسل الزجاجيات وتطهير خطوط الإنتاج النظيفة',
  descriptionEn:
    'Docked rapid hygiene verification monitor (Hygiena EnSURE Touch / 3M Clean-Trace class) stationed in the Glassware Washing & Decontamination Bay (MB-ROOM-06) next to the Lab Washer. Reacts swabbed surface ATP (plus AMP) with firefly luciferin-luciferase reagent to quantify Relative Light Units (RLU) within 10 seconds, catching detergent/protein films on washed flasks, sterile workbenches, and food packaging lines prior to sterilization.',
  descriptionAr:
    'جهاز فحص النظافة السريع بالتلألؤ الحيوي الموضوع على طاولة التجهيز في غرفة الغسيل والتطهير (MB-ROOM-06) بجانب غسالة الزجاجيات الآلية. يتفاعل كاشف اللوسيفرين-لوسيفيراز مع جزيئات ATP الملتقطة بمسحة السطح أو ماء الشطف النهائي ليصدر إشارة ضوئية تقاس بوحدة RLU خلال 10 ثوانٍ للتأكد من فعالية الغسيل والتعقيم الفوري قبل الانتظار 48 ساعة للزرع.',
  workflowStepsEn: [
    'Collect a pre-moistened ATP surface swab across a defined 10 × 10 cm (100 cm²) template on washed benchtops/vessels, or dip water-pen tip into final CIP rinse.',
    'Snap reagent reservoir bulb above swab stem and shake firmly for 5 seconds to mix sample ATP with lyophilized luciferin-luciferase enzyme.',
    'Insert pen vertically into dark chamber well, close lid cleanly, and press Measure for 10-second PMT/photodiode RLU integration.',
    'Compare RLU against validated Pass/Caution/Fail limits (e.g., <= 30 RLU Pass Cleanroom/Washed Surface); immediately re-wash & re-swab if > 30 RLU.',
  ],
  workflowStepsAr: [
    'مسح مساحة قياسية 10 × 10 سم (100 cm²) على السطح النظيف أو غمس قلم الماء في الشطف النهائي لغسالة الزجاجيات.',
    'كسر صمام الكاشف العلوي وخض الأنبوب لمدة 5 ثوانٍ لمزج بقايا ATP مع إنزيم اللوسيفيراز واللوسيفرين.',
    'إدخال القلم عمودياً داخل الحجرة المظلمة للجهاز وإغلاق الغطاء والضغط للقياس لمدة 10 ثوانٍ.',
    'قراءة قيمة RLU ومقارنتها بالحد المعتمد (<= 30 RLU سطح نظيف جاهز) وإعادة الغسل الفوري عند أي تجاوز.',
  ],
  components: [
    {
      id: 'atp_dark_photodiode',
      nameEn: 'Light-Tight Photodiode / PMT Chamber & Temperature Compensation',
      nameAr: 'حجرة الكاشف الضوئي المعزولة (PMT/Photodiode) ومعوّض الحرارة',
      subtitleEn: 'Captures ultra-faint 560 nm bioluminescent photons down to 0.5 femtomoles ATP.',
      subtitleAr: 'يلتقط فوتونات التلألؤ الضعيفة على 560 nm بحساسية تصل إلى 0.5 فيمتومول ATP.',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Precision solid-state photodiode and automatic background dark-current subtraction ensure repeatable RLU readouts across room temperatures.',
      descriptionAr:
        'كاشف ضوئي فائق الحساسية مع تصفير تلقائي للتيار المظلم يمنح قراءة RLU دقيقة وثابتة بمجرد إغلاق الحجرة.',
      technicalSpecs: { detectionLimit: '0.5 fmol ATP (~1–5 RLU blank)', assayTime: '10 Seconds Integration' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Firefly Luciferase Reaction Mechanism',
          titleAr: 'آلية تفاعل التلألؤ الحيوي لإنزيم اليراعة (Luciferase)',
          contentEn:
            'ATP + Luciferin + O2 --(Luciferase, Mg2+)--> Oxyluciferin + AMP + PPi + Light (560 nm). Emitted photon rate (RLU) scales linearly with organic + microbial ATP load.',
          contentAr:
            'يتفاعل جزيء ATP مع اللوسيفرين والأوكسجين بوساطة إنزيم اللوسيفيراز والمغنيزيوم ليُطلق ضوءاً بطول موجة 560 nm يتناسب خطياً مع التلوث العضوي والميكروبي.',
        },
      ],
    },
    {
      id: 'atp_snap_swab',
      nameEn: 'Liquid-Stable Luciferin-Luciferase Snap-Valve Swab & Dock',
      nameAr: 'مسحات الكاشف الفورية مع صمام المزج وقاعدة الشحن والمزامنة',
      subtitleEn: 'Pre-moistened cationic-surfactant swabs disrupt biofilms to expose intracellular ATP.',
      subtitleAr: 'رؤوس مشبعة بمحلول يحرر ATP داخل الخلايا والأغشية الحيوية فور المسح.',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Single-use calibrated reagent pens prevent cross-contamination; benchtop dock calibrates device via built-in Positive/Negative LED verification rod.',
      descriptionAr:
        'أنابيب وحيدة الاستعمال تحرر ATP من البكتيريا وبقايا المنتجات في لحظة واحدة، وتتحقق قاعدة المعايرة من استقرار الكاشف يومياً.',
      technicalSpecs: { swabArea: '10 × 10 cm (100 cm²) Standard', thresholdDefault: 'Pass <= 30 RLU / Fail > 100 RLU' },
      informationSections: [
        {
          id: 'definition',
          titleEn: 'ATP Screening vs. Viable CFU Culture',
          titleAr: 'الفرق الدستوري بين فحص ATP والزرع الميكروبي CFU',
          contentEn:
            'ATP detects BOTH live microbes and non-viable food/product residue in 10 s (preventing microbial regrowth), complementing — not replacing — 48 h CFU contact plates.',
          contentAr:
            'يرصد ATP البقايا العضوية والخلايا الحية والميتة خلال 10 ثوانٍ كإنذار فوري لفشل التنظيف، وهو يكمل فحص أطباق التلامس CFU ولا يلغيه.',
        },
      ],
    },
  ],
  structuralHotspots: [],
};

export const MICROBIOLOGY_INSTRUMENTS: Instrument[] = [
  GENERIC_ORBITAL_SHAKER_DATA,
  GENERIC_STEAM_AUTOCLAVE_DATA,
  GENERIC_DRY_HEAT_OVEN_DATA,
  GENERIC_MICROBIAL_INCUBATOR_DATA,
  GENERIC_COLONY_COUNTER_DATA,
  GENERIC_LAMINAR_FLOW_CABINET_DATA,
  GENERIC_MEMBRANE_FILTRATION_MANIFOLD_DATA,
  GENERIC_LAL_ENDOTOXIN_READER_DATA,
  GENERIC_STERITEST_PUMP_DATA,
  GENERIC_AIRBORNE_PARTICLE_COUNTER_DATA,
  GENERIC_MICROBIAL_AIR_SAMPLER_DATA,
  GENERIC_BI_AUTO_READER_DATA,
  GENERIC_MEDIA_PREPARATOR_POURER_DATA,
  GENERIC_STOMACHER_HOMOGENIZER_DATA,
  GENERIC_BIOLOGICAL_MICROSCOPE_DATA,
  GENERIC_MICROBIAL_ID_SYSTEM_DATA,
  GENERIC_ANAEROBIC_CHAMBER_DATA,
  GENERIC_ANTIBIOTIC_ZONE_READER_DATA,
  GENERIC_ATP_BIOLUMINOMETER_DATA,
];
