import { Instrument } from '../types/models';

export const WATER_ACTIVITY_METER_DATA: Instrument = {
  "id": "generic_water_activity_meter",
  "nameEn": "Chilled-Mirror Dew-Point Water Activity Meter (aw)",
  "nameAr": "جهاز قياس النشاط المائي بالمرآة المبرّدة ونقطة الندى (aw)",
  "techniqueEn": "Chilled-Mirror Dew-Point / USP <1112> / ISO 18787",
  "techniqueAr": "المرآة المبردة ونقطة الندى (USP <1112> / ISO 18787)",
  "taglineEn": "Primary thermodynamic water activity (0.030–1.000 aw) for microbial growth & moisture stability control",
  "taglineAr": "قياس ترموديناميكي أولي للنشاط المائي (0.030–1.000 aw) لضبط النمو الميكروبي وثبات الصياغات الجافة والغذائية",
  "descriptionEn": "A chilled-mirror dew-point analyzer measuring free, thermodynamically available water (aw = p/p0) inside sealed pharmaceutical capsules, lyophilized powders, cosmetics, and dry/semi-moist food products. Unlike total moisture (%LOD), aw predicts microbial proliferation limits (aw > 0.60) and capsule shell brittleness per USP <1112> and ISO 18787.",
  "descriptionAr": "محلل نقطة الندى بالمرآة المبردة لقياس النشاط المائي الحر المتاح ميكروبيولوجياً وكيميائياً (aw = p/p0) داخل الكبسولات، المساحيق الجافة، المستحضرات التجميلية، والأغذية المجففة. يتنبأ مباشرة بحدود نمو الفطور والبكتيريا (aw > 0.60) وتقصف أغلفة الجيلاتين وفق USP <1112> و ISO 18787.",
  "workflowStepsEn": [
    "Verify instrument accuracy with certified saturated salt verification standards (e.g., 0.753 NaCl, 0.250 LiCl).",
    "Fill disposable sample cup half-full (flat layer, avoiding rim contamination) and lock inside the sealed chamber.",
    "Wait for thermal equilibration and automated Peltier mirror dew-point cycling until optical reflectance stabilizes.",
    "Record equilibrium aw and sample temperature (25.0 °C); verify acceptance vs USP <1112> microbial barrier limit."
  ],
  "workflowStepsAr": [
    "التحقق اليومي من دقة الجهاز باستخدام أملاح التحقق المشبعة القياسية (NaCl 0.753 و LiCl 0.250 aw).",
    "تعبئة كوب العينة حتى نصفه بشكل مستوٍ دون تلويث الحافة ثم إغلاق حجرة القياس المحكمة.",
    "انتظار التوازن الحراري ودوران تبريد المرآة بالبيلتيير حتى استقرار نقطة الندى وانعكاس الأشعة تحت الحمراء.",
    "تسجيل قيمة aw ودرجة حرارة العينة (25.0 °C) ومطابقتها مع حدود الأمان الميكروبي في USP <1112>."
  ],
  "components": [
    {
      "id": "aw_chilled_mirror",
      "nameEn": "Peltier Chilled-Mirror Dew-Point Sensor",
      "nameAr": "حساس نقطة الندى بالمرآة المبردة وبيلتيير",
      "subtitleEn": "Primary first-principles optical dew detector detecting condensation to ±0.003 aw accuracy.",
      "subtitleAr": "كاشف بصري أولي يرصد بدء التكثف على المرآة الذهبية بدقة ±0.003 aw.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "A Peltier cooler cyclically chills a small gold/rhodium mirror inside the sealed headspace while an optical photodiode monitors reflectance drops caused by microscopic dew formation at temperature Td.",
      "descriptionAr": "تقوم خلية بيلتيير بتبريد مرآة معدنية مصقولة داخل الحجرة المغلقة، بينما يلتقط كاشف ضوئي لحظة تغيّر الانعكاس عند تشكّل الندى المجهري لتحديد نقطة الندى Td بدقة أولية لا تنحرف كالحساسات السعوية.",
      "technicalSpecs": {
        "range": "0.030 – 1.000 aw",
        "accuracy": "±0.003 aw (Chilled Mirror)",
        "principle": "First-Principles Optical Dew-Point"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Primary Dew-Point Optics & Principle",
          "titleAr": "الفيزياء الضوئية لمرآة نقطة الندى",
          "contentEn": "A Peltier cooler cyclically chills a small gold/rhodium mirror inside the sealed headspace while an optical photodiode monitors reflectance drops caused by microscopic dew formation at temperature Td.",
          "contentAr": "تقوم خلية بيلتيير بتبريد مرآة معدنية مصقولة داخل الحجرة المغلقة، بينما يلتقط كاشف ضوئي لحظة تغيّر الانعكاس عند تشكّل الندى المجهري لتحديد نقطة الندى Td بدقة أولية لا تنحرف كالحساسات السعوية."
        }
      ]
    },
    {
      "id": "aw_ir_sample_temp",
      "nameEn": "Non-Contact IR Sample Surface Thermometer",
      "nameAr": "حساس الحرارة بالأشعة تحت الحمراء لسطح العينة",
      "subtitleEn": "Measures true sample temperature Ts simultaneously so vapor pressure ratio p/p0(Ts) is exact.",
      "subtitleAr": "يقيس حرارة سطح العينة الفعلي Ts بالتزامن لحساب نسبة ضغط البخار p/p0 بدقة.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Because saturation vapor pressure shifts by ~6% per °C, the infrared pyrometer locks directly onto the sample surface so Td and Ts are referenced synchronously without thermal lag.",
      "descriptionAr": "نظراً لحساسية ضغط البخار للحرارة (~6% لكل درجة مئوية)، يقرأ المسبار الحراري بالليزر سطح العينة مباشرة لمقارنة Td مع Ts في اللحظة نفسها.",
      "technicalSpecs": {
        "tempRange": "15.0 – 50.0 °C (25.0 °C Controlled)",
        "resolution": "0.01 °C"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Vapor Pressure Equilibration Math",
          "titleAr": "حساب التوازن الحراري لضغط البخار",
          "contentEn": "Because saturation vapor pressure shifts by ~6% per °C, the infrared pyrometer locks directly onto the sample surface so Td and Ts are referenced synchronously without thermal lag.",
          "contentAr": "نظراً لحساسية ضغط البخار للحرارة (~6% لكل درجة مئوية)، يقرأ المسبار الحراري بالليزر سطح العينة مباشرة لمقارنة Td مع Ts في اللحظة نفسها."
        }
      ]
    },
    {
      "id": "aw_sealed_chamber",
      "nameEn": "Hermetically Sealed Sample Drawer & Internal Fan",
      "nameAr": "درج العينة محكم الإغلاق ومروحة التوازن الداخلي",
      "subtitleEn": "Small dead-volume sealed block accelerating headspace vapor equilibration under 5 minutes.",
      "subtitleAr": "حجرة محكمة بحجم ميت صغير ومروحة دوران تسرّع الوصول للتوازن خلال أقل من 5 دقائق.",
      "roleType": "core",
      "visualKey": "autosampler",
      "descriptionEn": "O-ring knife-edge sealing prevents laboratory humidity interference while a miniature circulation fan homogenizes headspace vapor across viscous syrups, capsules, and baked matrices.",
      "descriptionAr": "يمنع الختم المطاطي تسرب رطوبة الغرفة بينما توحد المروحة الدقيقة بخار الحيز العلوي فوق المساحيق أو الكبسولات أو الأغذية.",
      "technicalSpecs": {
        "readTime": "< 5 minutes typical",
        "cupVolume": "15 mL stainless / disposable HDPE"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Fast Headspace Equilibration",
          "titleAr": "إغلاق سريع وخالٍ من التسريب",
          "contentEn": "O-ring knife-edge sealing prevents laboratory humidity interference while a miniature circulation fan homogenizes headspace vapor across viscous syrups, capsules, and baked matrices.",
          "contentAr": "يمنع الختم المطاطي تسرب رطوبة الغرفة بينما توحد المروحة الدقيقة بخار الحيز العلوي فوق المساحيق أو الكبسولات أو الأغذية."
        }
      ]
    },
    {
      "id": "aw_salt_verification",
      "nameEn": "Saturated Salt Slurry Standards & Mirror Cleaning Kit",
      "nameAr": "معايير الأملاح المشبعة وطقم تنظيف المرآة",
      "subtitleEn": "Traceable NIST saturated salt vials verifying multi-point thermodynamic linearity.",
      "subtitleAr": "قوارير أملاح مشبعة متعقبة للتحقق من خطية نقطة الندى على كامل المدى.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Saturated salt slurries fix constant equilibrium relative humidity independent of small mass changes, validating both chilled-mirror cleanliness and thermistor calibration before batch release.",
      "descriptionAr": "تُثبّت محاليل الأملاح المشبعة قيمة رطوبة نسبية ديناميكية محددة تماماً لفحص نظافة المرآة ومعايرة الثيرميستور يومياً.",
      "technicalSpecs": {
        "standards": "0.250 LiCl | 0.500 MgCl₂ | 0.753 NaCl | 0.920 KNO₃",
        "compliance": "USP <1112> / USP <922> / ISO 18787"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Multi-Point Salt Verification",
          "titleAr": "التحقق المخبري بالأملاح القياسية",
          "contentEn": "Saturated salt slurries fix constant equilibrium relative humidity independent of small mass changes, validating both chilled-mirror cleanliness and thermistor calibration before batch release.",
          "contentAr": "تُثبّت محاليل الأملاح المشبعة قيمة رطوبة نسبية ديناميكية محددة تماماً لفحص نظافة المرآة ومعايرة الثيرميستور يومياً."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_aw1",
      "x": 0.5,
      "y": 0.34,
      "componentId": "aw_chilled_mirror",
      "labelEn": "Chilled Mirror Optics",
      "labelAr": "المرآة المبردة",
      "roleType": "core"
    },
    {
      "id": "hs_aw2",
      "x": 0.34,
      "y": 0.48,
      "componentId": "aw_ir_sample_temp",
      "labelEn": "IR Sample Temp",
      "labelAr": "حساس الحرارة IR",
      "roleType": "core"
    },
    {
      "id": "hs_aw3",
      "x": 0.52,
      "y": 0.68,
      "componentId": "aw_sealed_chamber",
      "labelEn": "Sealed Sample Drawer",
      "labelAr": "درج العينة المحكم",
      "roleType": "core"
    },
    {
      "id": "hs_aw4",
      "x": 0.78,
      "y": 0.56,
      "componentId": "aw_salt_verification",
      "labelEn": "Salt Verifiers",
      "labelAr": "أملاح التحقق",
      "roleType": "core"
    }
  ]
};

export const CAPILLARY_VISCOMETER_DATA: Instrument = {
  "id": "generic_capillary_viscometer",
  "nameEn": "Automated Ubbelohde Kinematic Capillary Viscometer",
  "nameAr": "مقياس اللزوجة الكينماتيكية الشعري الآلي (أوبيلودي Ubbelohde)",
  "techniqueEn": "Capillary Efflux Viscometry / USP <911> / ASTM D445",
  "techniqueAr": "قياس اللزوجة الشعرية الكينماتيكية (USP <911> / ASTM D445 / ISO 3104)",
  "taglineEn": "Ultra-high-precision (±0.01 °C) optical efflux timing for dilute polymers, parenteral oils, & lubricants",
  "taglineAr": "قياس فائق الدقة لزمن الجريان الشعري (±0.01 °C) للبوليمرات الدوائية والزيوت البترولية وزيوت المحركات",
  "descriptionEn": "An automated capillary kinematic viscometer measuring fluid efflux time through calibrated borosilicate Ubbelohde tubes immersed in a ±0.01 °C bath. Essential for determining K-value / intrinsic viscosity of PVP/HPMC excipients (USP <911>) and SAE kinematic viscosity at 40 °C / 100 °C (ASTM D445 / ISO 3104).",
  "descriptionAr": "جهاز قياس اللزوجة الشعرية الآلي الذي يحدد اللزوجة الكينماتيكية (mm²/s أو cSt) عبر توقيت مرور السائل بين نقطتي استشعار ضوئيتين داخل أنبوب أوبيلودي مغمور في حمام دقيق الحرارة (±0.01 °C). أساسي لتوصيف البوليمرات الدوائية (K-value) والزيوت البترولية والبتروكيماويات وفق USP <911> و ASTM D445.",
  "workflowStepsEn": [
    "Select Ubbelohde capillary constant K ensuring liquid efflux time exceeds 200 seconds.",
    "Aspirate sample into the upper timing bulb inside the equilibrated 25 °C, 40 °C, or 100 °C bath.",
    "Record dual optical NIR meniscus passage times across ≥ 2–3 consecutive automatic repeats (< 0.1% RSD).",
    "Engage automated dual-solvent wash and filtered warm air drying cycle before queuing next sample."
  ],
  "workflowStepsAr": [
    "اختيار أنبوب أوبيلودي بثابت معايرة K يضمن زمن جريان يفوق 200 ثانية لتفادي خطأ الطاقة الحركية.",
    "سحب العينة نحو البصلة العليا بعد استقرار حرارة الحمام (25 °C أو 40 °C أو 100 °C بدقة ±0.01 °C).",
    "تسجيل زمن عبور السطح الهلالي آلياً عبر البوابتين الضوئيتين وتكرار القياس (RSD < 0.1%).",
    "تشغيل دورة الغسيل الآلي بمذيبين متتاليين والتجفيف بالهواء المفلتر قبل العينة التالية."
  ],
  "components": [
    {
      "id": "cap_ubbelohde_tube",
      "nameEn": "Calibrated Ubbelohde Suspended-Level Capillary",
      "nameAr": "أنبوب أوبيلودي الشعري المعاير بالثابت K",
      "subtitleEn": "Three-arm borosilicate suspended-level capillary eliminating hydrostatic head error.",
      "subtitleAr": "أنبوب ثلاثي الأفرع يضمن ثبات فرق الضغط الهيدروستاتيكي مستقلاً عن حجم العينة.",
      "roleType": "core",
      "visualKey": "flow_cell",
      "descriptionEn": "The side ventilation arm breaks the liquid column right below the capillary bore, making driving hydrostatic pressure completely independent of sample fill volume in the reservoir.",
      "descriptionAr": "يقطع الأنبوب الجانبي عمود السائل أسفل الأنبوبة الشعرية مباشرة، مما يجعل ضغط الجريان ثابتاً تماماً بغض النظر عن حجم التعبئة الأولي في القاعدة.",
      "technicalSpecs": {
        "range": "0.3 – 30,000 mm²/s (cSt)",
        "standards": "USP <911> / ASTM D445 / ASTM D446"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Suspended-Level Principle",
          "titleAr": "مبدأ المستوى المعلق (Suspended-Level)",
          "contentEn": "The side ventilation arm breaks the liquid column right below the capillary bore, making driving hydrostatic pressure completely independent of sample fill volume in the reservoir.",
          "contentAr": "يقطع الأنبوب الجانبي عمود السائل أسفل الأنبوبة الشعرية مباشرة، مما يجعل ضغط الجريان ثابتاً تماماً بغض النظر عن حجم التعبئة الأولي في القاعدة."
        }
      ]
    },
    {
      "id": "cap_optical_meniscus",
      "nameEn": "Dual Near-IR Meniscus Detection Gates",
      "nameAr": "بوابتان بصريتان NIR لكشف السطح الهلالي",
      "subtitleEn": "Millisecond timing across dark crude/heavy oils and crystal-clear aqueous polymer solutions.",
      "subtitleAr": "توقيت دقيق بالمللي ثانية يرصد السطح الهلالي في السوائل الشفافة والزيوت الداكنة على السواء.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Infrared LED phototransistors track refractive index transitions rather than color alone, achieving zero manual stopwatch bias across clear syrups or dark used engine oils.",
      "descriptionAr": "تتبع بوابات الأشعة تحت الحمراء تغيّر معامل الانكسار عند مرور السطح الهلالي، مما يزيل الخطأ البشري بالكامل حتى مع الزيوت المحروقة.",
      "technicalSpecs": {
        "resolution": "0.001 s Efflux Timing",
        "repeatability": "≤ 0.07% – 0.1% RSD"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Optical & Thermal Meniscus Sensors",
          "titleAr": "استشعار السطح الهلالي بدقة 0.001 ثانية",
          "contentEn": "Infrared LED phototransistors track refractive index transitions rather than color alone, achieving zero manual stopwatch bias across clear syrups or dark used engine oils.",
          "contentAr": "تتبع بوابات الأشعة تحت الحمراء تغيّر معامل الانكسار عند مرور السطح الهلالي، مما يزيل الخطأ البشري بالكامل حتى مع الزيوت المحروقة."
        }
      ]
    },
    {
      "id": "cap_thermostat_bath",
      "nameEn": "High-Stability ±0.01 °C Glass Thermostat Bath",
      "nameAr": "حمام حراري زجاجي فائق الاستقرار ±0.01 °C",
      "subtitleEn": "Dual-pane thermally insulated vessel controlling 20 °C–100 °C within ±0.01 °C.",
      "subtitleAr": "حوض مزدوج الجدران يحافظ على استقرار الحرارة ضمن ±0.01 °C وفق متطلبات ASTM D445.",
      "roleType": "core",
      "visualKey": "column_oven",
      "descriptionEn": "Oil and polymer viscosities vary by 2–8% per °C; maintaining ±0.01 °C spatial uniformity guarantees true compendial accuracy at 40.00 °C and 100.00 °C.",
      "descriptionAr": "تتغير لزوجة الزيوت بنسبة تصل إلى 8% لكل درجة مئوية واحدة؛ لذا يفرض دستور الأدوية ومعيار ASTM D445 ثباتاً حرارياً ±0.01 °C.",
      "technicalSpecs": {
        "tempRange": "15.00 °C to 100.00 °C",
        "stability": "±0.01 °C across ASTM points"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Why ±0.01 °C Stability Is Mandatory",
          "titleAr": "أهمية الاستقرار الحراري الصارم للزوجة",
          "contentEn": "Oil and polymer viscosities vary by 2–8% per °C; maintaining ±0.01 °C spatial uniformity guarantees true compendial accuracy at 40.00 °C and 100.00 °C.",
          "contentAr": "تتغير لزوجة الزيوت بنسبة تصل إلى 8% لكل درجة مئوية واحدة؛ لذا يفرض دستور الأدوية ومعيار ASTM D445 ثباتاً حرارياً ±0.01 °C."
        }
      ]
    },
    {
      "id": "cap_autosampler_wash",
      "nameEn": "Dual-Solvent Rinse & Automated Drying Manifold",
      "nameAr": "منظومة الغسيل بمذيبين والتجفيف الآلي",
      "subtitleEn": "Programmable heptane/acetone or DI/ethanol purge leaving zero residue between batches.",
      "subtitleAr": "غسيل مبرمج بمذيبين متدرجين وتجفيف كامل بالهواء الدافئ لمنع تلوث الأنابيب.",
      "roleType": "core",
      "visualKey": "autosampler",
      "descriptionEn": "Sequential solvent rinsing flushes viscous polymers or heavy hydrocarbons before volatile drying strips residual film inside the delicate capillary bore.",
      "descriptionAr": "يضمن الغسيل المتدرج بمتبوعٍ سريع التبخر إزالة أي أثر للزيوت أو البوليمرات الثقيلة قبل الاختبار اللاحق.",
      "technicalSpecs": {
        "solvents": "2 Independent Wash Solvents + Vacuum Drain"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Solvent Recovery & Contamination Control",
          "titleAr": "منع الحمل التتابعي للعينات اللزجة",
          "contentEn": "Sequential solvent rinsing flushes viscous polymers or heavy hydrocarbons before volatile drying strips residual film inside the delicate capillary bore.",
          "contentAr": "يضمن الغسيل المتدرج بمتبوعٍ سريع التبخر إزالة أي أثر للزيوت أو البوليمرات الثقيلة قبل الاختبار اللاحق."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_cv1",
      "x": 0.48,
      "y": 0.42,
      "componentId": "cap_ubbelohde_tube",
      "labelEn": "Ubbelohde Tube",
      "labelAr": "أنبوب أوبيلودي",
      "roleType": "core"
    },
    {
      "id": "hs_cv2",
      "x": 0.48,
      "y": 0.56,
      "componentId": "cap_optical_meniscus",
      "labelEn": "NIR Timing Gates",
      "labelAr": "بوابات القياس NIR",
      "roleType": "core"
    },
    {
      "id": "hs_cv3",
      "x": 0.32,
      "y": 0.6,
      "componentId": "cap_thermostat_bath",
      "labelEn": "±0.01 °C Bath",
      "labelAr": "الحمام الحراري",
      "roleType": "core"
    },
    {
      "id": "hs_cv4",
      "x": 0.78,
      "y": 0.52,
      "componentId": "cap_autosampler_wash",
      "labelEn": "Solvent Wash",
      "labelAr": "وحدة الغسيل",
      "roleType": "core"
    }
  ]
};

export const OSMOMETER_DATA: Instrument = {
  "id": "generic_osmometer",
  "nameEn": "Freezing-Point Depression Micro-Osmometer",
  "nameAr": "جهاز قياس الأسمولية بخفض نقطة التجمد (Micro-Osmometer)",
  "techniqueEn": "Freezing-Point Cryoscopy / USP <785> / EP 2.2.35",
  "techniqueAr": "تعيين الأسمولية بانخفاض نقطة التجمد (USP <785> / EP 2.2.35 / CLSI C34)",
  "taglineEn": "Isotonicity & osmolality verification (0–4000 mOsm/kg) for parenterals, eye drops, serum, & sports drinks",
  "taglineAr": "ضبط توتر المحاليل (0–4000 mOsm/kg) للحقن الوريدية والقطرات العينية والمصل السريري والمشروبات الغذائية",
  "descriptionEn": "A cryoscopic freezing-point depression micro-osmometer requiring only 20–50 µL of liquid sample. By supercooling the sample to −7 °C and triggering instant ice nucleation, it reads the exothermic heat-of-fusion freezing plateau via a high-precision thermistor probe to verify isotonicity (270–310 mOsm/kg) per USP <785> and EP 2.2.35.",
  "descriptionAr": "جهاز قياس الأسمولية بالاعتماد على انخفاض نقطة التجمد (ΔTf = Kf · Osm) لعينات صغيرة الحجم (20–50 ميكرولتر). يبرد العينة فائقاً حتى −7 °C ثم يحرض التبلور اللحظي ويلتقط هضبة حرارة التجمد بدقة الألف من الدرجة للتحقق من تساوي التوتر (270–310 mOsm/kg) للحقن والقطرات العينية والمصول وفق USP <785> و CLSI C34.",
  "workflowStepsEn": [
    "Calibrate across multi-point NIST NaCl reference standards (e.g., 100, 290, 850 mOsm/kg H2O).",
    "Pipette exact 20 µL or 50 µL bubble-free aliquot into a clean disposable polypropylene sample microtube.",
    "Seat tube onto cooling probe head; initiate automated supercooling, mechanical freeze pulse, and plateau hold.",
    "Clean thermistor probe & stir wire immediately with DI wipe between runs to prevent salt crystal carryover."
  ],
  "workflowStepsAr": [
    "معايرة الجهاز بمحالييل NaCl القياسية المعتمدة (100 و 290 و 850 mOsm/kg H2O).",
    "سحب 20 أو 50 ميكرولتر خالية من الفقاعات بماصة معايرة داخل أنبوبة القياس الوحيدة الاستعمال.",
    "تركيب الأنبوبة على رأس التبريد وبدء دورة التبريد الفائق والرجّ الآلي لتحريض التبلور وحساب الأسمولية.",
    "تنظيف المسبار وسلك التحريض فور انتهاء القراءة بمسحة ناعمة لمنع تراكم الأملاح."
  ],
  "components": [
    {
      "id": "osmo_peltier_well",
      "nameEn": "Dual-Stage Peltier Supercooling Chamber (−7.0 °C)",
      "nameAr": "حجرة التبريد الفائق بالبيلتيير (−7.0 °C)",
      "subtitleEn": "Rapidly cools liquid micro-aliquots below 0 °C in supercooled liquid state without premature freezing.",
      "subtitleAr": "تبرد العينة السائلة بدقة إلى ما دون الصفر في حالة تبريد فائق قبل تحريض التجمد.",
      "roleType": "core",
      "visualKey": "column_oven",
      "descriptionEn": "Heat dissipates quietly through a dual thermoelectric Peltier cascade into an ambient heatsink fan, holding exact bath stability at −7.0 °C prior to mechanical nucleation.",
      "descriptionAr": "تقوم وحدات بيلتيير الثنائية بتبريد حجرة العينة إلى −7.0 °C بدقة عالية دون حركة ميكانيكية لتأمين تبلور موحد اللحظة.",
      "technicalSpecs": {
        "sampleVolume": "20 – 50 µL Micro-Sample",
        "range": "0 – 4000 mOsm/kg H₂O"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Controlled Supercooling Thermodynamics",
          "titleAr": "التبريد الفائق المراقب حرارياً",
          "contentEn": "Heat dissipates quietly through a dual thermoelectric Peltier cascade into an ambient heatsink fan, holding exact bath stability at −7.0 °C prior to mechanical nucleation.",
          "contentAr": "تقوم وحدات بيلتيير الثنائية بتبريد حجرة العينة إلى −7.0 °C بدقة عالية دون حركة ميكانيكية لتأمين تبلور موحد اللحظة."
        }
      ]
    },
    {
      "id": "osmo_stir_wire",
      "nameEn": "High-Frequency Solenoid Nucleation Probe",
      "nameAr": "إبرة التحريك والتبلور عالية التردد",
      "subtitleEn": "Delivers a brief intense mechanical oscillation breaking supercooling into uniform ice crystal slurry.",
      "subtitleAr": "تطلق نبضة اهتزاز لحظية تحوّل السائل فائق التبريد إلى بلورات جليدية متجانسة فوراً.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Instantaneous ice crystal formation releases latent heat of fusion, snapping sample temperature smoothly up to its thermodynamic freezing equilibrium plateau.",
      "descriptionAr": "يحرر تشكل الجليد المفاجئ حرارة الانصهار الكامنة فترتفع حرارة العينة وتثبت عند نقطة التجمد التوازنية الحقيقية للعينة.",
      "technicalSpecs": {
        "cycleTime": "60 – 90 Seconds per Test"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Latent Heat Fusion Plateau",
          "titleAr": "هضبة حرارة الانصهار الكامنة",
          "contentEn": "Instantaneous ice crystal formation releases latent heat of fusion, snapping sample temperature smoothly up to its thermodynamic freezing equilibrium plateau.",
          "contentAr": "يحرر تشكل الجليد المفاجئ حرارة الانصهار الكامنة فترتفع حرارة العينة وتثبت عند نقطة التجمد التوازنية الحقيقية للعينة."
        }
      ]
    },
    {
      "id": "osmo_thermistor",
      "nameEn": "Glass-Bead Micro-Thermistor (±0.001 °C)",
      "nameAr": "حساس ثيرميستور زجاجي فائق الحساسية (±0.001 °C)",
      "subtitleEn": "Resolves thousandth-of-a-degree freezing plateau changes corresponding to ±1 mOsm/kg.",
      "subtitleAr": "يرصد تغيرات نقطة التجمد بدقة 0.001 °C المكافئة لدقة ±1 mOsm/kg.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Unlike vapor-pressure osmometry, freezing-point cryoscopy detects volatile alcohols/ethanol accurately and exhibits linear calibration response up to 4000 mOsm/kg.",
      "descriptionAr": "على عكس أجهزة ضغط البخار، تقيس طريقة التجمد المحاليل الحاوية على مواد متطايرة كالكحوليات بدقة فائقة عبر ثابت الماء Kf = 1.858.",
      "technicalSpecs": {
        "resolution": "1 mOsm/kg H₂O",
        "repeatability": "±2 mOsm/kg (<400)"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Cryoscopic Constant Kf = 1.858",
          "titleAr": "العلاقة الخطية بدستور الأدوية USP <785>",
          "contentEn": "Unlike vapor-pressure osmometry, freezing-point cryoscopy detects volatile alcohols/ethanol accurately and exhibits linear calibration response up to 4000 mOsm/kg.",
          "contentAr": "على عكس أجهزة ضغط البخار، تقيس طريقة التجمد المحاليل الحاوية على مواد متطايرة كالكحوليات بدقة فائقة عبر ثابت الماء Kf = 1.858."
        }
      ]
    },
    {
      "id": "osmo_clinitrol_std",
      "nameEn": "NIST-Traceable NaCl Calibration Standards",
      "nameAr": "معايير كلوريد الصوديوم المعتمدة NIST",
      "subtitleEn": "Hermetically sealed glass ampoules calibrated at 100, 290, 850, and 2000 mOsm/kg.",
      "subtitleAr": "أمبولات زجاجية محكمة الغلق عند 100 و 290 و 850 و 2000 mOsm/kg.",
      "roleType": "core",
      "visualKey": "workstation",
      "descriptionEn": "Single-use flame-sealed ampoules prevent evaporative concentration drift, guaranteeing strict bracketing around isotonic 290 mOsm/kg formulations and clinical serum assays.",
      "descriptionAr": "تمنع الأمبولات المختومة التبخر المغير للتركيز وتضمن تحققاً موثوقاً حول نقطة التوتر الفيزيولوجي 290 mOsm/kg.",
      "technicalSpecs": {
        "compliance": "USP <785> / EP 2.2.35 / CLSI C34"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Daily Osmolality Verification",
          "titleAr": "ضبط الجودة السريري والصيدلاني",
          "contentEn": "Single-use flame-sealed ampoules prevent evaporative concentration drift, guaranteeing strict bracketing around isotonic 290 mOsm/kg formulations and clinical serum assays.",
          "contentAr": "تمنع الأمبولات المختومة التبخر المغير للتركيز وتضمن تحققاً موثوقاً حول نقطة التوتر الفيزيولوجي 290 mOsm/kg."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_os1",
      "x": 0.46,
      "y": 0.44,
      "componentId": "osmo_peltier_well",
      "labelEn": "Peltier Freezing Well",
      "labelAr": "حجرة التبريد",
      "roleType": "core"
    },
    {
      "id": "hs_os2",
      "x": 0.46,
      "y": 0.28,
      "componentId": "osmo_stir_wire",
      "labelEn": "Nucleation Probe",
      "labelAr": "إبرة التحريض",
      "roleType": "core"
    },
    {
      "id": "hs_os3",
      "x": 0.34,
      "y": 0.34,
      "componentId": "osmo_thermistor",
      "labelEn": "Micro-Thermistor",
      "labelAr": "الثيرميستور",
      "roleType": "core"
    },
    {
      "id": "hs_os4",
      "x": 0.78,
      "y": 0.6,
      "componentId": "osmo_clinitrol_std",
      "labelEn": "Calibration Ampoules",
      "labelAr": "أمبولات المعايرة",
      "roleType": "core"
    }
  ]
};

export const POWDER_FLOW_TESTER_DATA: Instrument = {
  "id": "generic_powder_flow_tester",
  "nameEn": "Powder Flowability, Orifice & Angle of Repose Tester",
  "nameAr": "جهاز فحص انسيابية المساحيق وزاوية الراحة (USP <1174>)",
  "techniqueEn": "Granule Mass Flow & Angle of Repose / USP <1174> / EP 2.9.36",
  "techniqueAr": "تدفق المساحيق عبر الفوهة وزاوية الراحة (USP <1174> / EP 2.9.36 / ISO 4324)",
  "taglineEn": "Evaluates powder/granule discharge rate (g/s) & angle of repose (α) prior to tablet press & capsule filling",
  "taglineAr": "تقييم سرعة انسياب المساحيق والحبيبات (g/s) وزاوية الراحة (α) لمنع تباين وزن الأقراص والكبسولات",
  "descriptionEn": "Compendial USP <1174> and EP 2.9.36 powder flow tester quantifying mass flow rate (g/s) through calibrated 316L stainless steel funnels/orifices (10, 15, 25 mm) and measuring the static Angle of Repose (α) using an integrated digital laser height gauge over a 100 mm circular test platform.",
  "descriptionAr": "جهاز قياس انسيابية المساحيق الدستوري (USP <1174> و EP 2.9.36 و ISO 4324) المجهز بأقماع ستانلس ستيل 316L بفوهات معايرة (10 و 15 و 25 مم) وميزان داخلي لتحديد معدل التدفق (g/s)، مع منصة دائرية قياسية ومقياس ارتفاع ليزري لقياس زاوية الراحة (α) بدقة عالية.",
  "workflowStepsEn": [
    "Select calibrated stainless orifice nozzle (10, 15, or 25 mm) and attach ground wire to discharge static.",
    "Pour 100.0 g of blended pharmaceutical powder or food/catalyst granules evenly into closed funnel.",
    "Trigger motorized shutter gate; balance logs cumulative g/s discharge profile into computer.",
    "Align laser height cursor to apex of undisturbed powder cone over 100 mm platform to read Angle of Repose α."
  ],
  "workflowStepsAr": [
    "اختيار الفوهة القياسية (10 أو 15 أو 25 مم) وتوصيل سلك التأريض لتفريغ الشحنات الاستاتيكية.",
    "صب 100.0 غ من مزيج المسحوق أو الحبيبات داخل القمع والفوهة مغلقة.",
    "فتح البوابة المؤتمتة لتسجيل منحنى معدل التدفق بالغرام/ثانية لحظياً على الميزان الداخلي.",
    "ضبط مؤشر الليزر فوق قمة مخروط المسحوق على القاعدة القياسية (100 مم) لحساب زاوية الراحة α."
  ],
  "components": [
    {
      "id": "flow_stainless_funnel",
      "nameEn": "316L Stainless Funnels & Precision Orifices (10/15/25 mm)",
      "nameAr": "أقماع الفولاذ 316L والفوهات المعايرة",
      "subtitleEn": "Electropolished internal funnel walls minimizing cohesive wall-friction artifacts.",
      "subtitleAr": "أقماع مصقولة كهربائياً تقلل احتكاك المسحوق بالجدار لضمان انسياب قياسي.",
      "roleType": "core",
      "visualKey": "autosampler",
      "descriptionEn": "Testing across ascending orifice steps reveals bridging or rat-holing tendencies in cohesive API/excipient blends, directly forecasting hopper flow stability on high-speed rotary tablet presses.",
      "descriptionAr": "يكشف الاختبار عبر فوهات متدرجة عن قابلية المسحوق للتقوّس والانسداد داخل قادوس ماكينة الكبس وتعبئة الكبسولات.",
      "technicalSpecs": {
        "orifices": "10 mm, 15 mm, 25 mm Interchangeable",
        "volume": "480 mL 316L Stainless Steel"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Orifice Diameter Selection",
          "titleAr": "اختيار قطر الفوهة الدستوري",
          "contentEn": "Testing across ascending orifice steps reveals bridging or rat-holing tendencies in cohesive API/excipient blends, directly forecasting hopper flow stability on high-speed rotary tablet presses.",
          "contentAr": "يكشف الاختبار عبر فوهات متدرجة عن قابلية المسحوق للتقوّس والانسداد داخل قادوس ماكينة الكبس وتعبئة الكبسولات."
        }
      ]
    },
    {
      "id": "flow_laser_repose",
      "nameEn": "Laser-Guided Angle of Repose Height Gauge",
      "nameAr": "مقياس الليزر لارتفاع القمع وزاوية الراحة (α)",
      "subtitleEn": "Measures undisturbed cone height h above fixed D=100 mm circular base to compute α = arctan(2h/D).",
      "subtitleAr": "يقيس ارتفاع مخروط المسحوق فوق القاعدة الثابتة دون لمس القمة لحساب α بدقة.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Angle of repose 25–30° signifies Excellent flow; 31–35° Good; 36–40° Fair; and > 45° Poor flow requiring glidant (colloidal SiO2) optimization.",
      "descriptionAr": "زاوية 25–30° تعني انسياباً ممتازاً، و 31–35° جيداً، بينما تتطلب الزاوية >45° إعادة صياغة بإضافة مزلقات كالسيليكا الغروية.",
      "technicalSpecs": {
        "angleRange": "15.0° to 65.0° (±0.2°)",
        "goodFlowLimit": "α ≤ 35° (USP <1174>)"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "USP <1174> Flow Classification Scale",
          "titleAr": "تصنيف الانسيابية وفق USP <1174>",
          "contentEn": "Angle of repose 25–30° signifies Excellent flow; 31–35° Good; 36–40° Fair; and > 45° Poor flow requiring glidant (colloidal SiO2) optimization.",
          "contentAr": "زاوية 25–30° تعني انسياباً ممتازاً، و 31–35° جيداً، بينما تتطلب الزاوية >45° إعادة صياغة بإضافة مزلقات كالسيليكا الغروية."
        }
      ]
    },
    {
      "id": "flow_mass_rate_cell",
      "nameEn": "Integrated 0.01 g Mass Flow-Rate Load Cell",
      "nameAr": "خلية وزن رقمية مدمجة (0.01 g) لحساب g/s",
      "subtitleEn": "Continuously samples accumulating mass vs time to plot flow rate linearity & pulsatility.",
      "subtitleAr": "تسجل الكتلة المتساقطة بالنسبة للزمن لحظياً لرسم ثبات معدل الانسياب.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Continuous gravimetric curves immediately distinguish smooth laminar discharge from intermittent slugging or flood-flow pulses.",
      "descriptionAr": "تفرق المنحنيات الوزنية اللحظية بين التدفق المنتظم والتقطع الناتج عن التكتل داخل القمع.",
      "technicalSpecs": {
        "resolution": "0.01 g (20 Hz sampling)"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Mass-Flow Continuity Profiling",
          "titleAr": "مراقبة انتظام السيلان الوزني",
          "contentEn": "Continuous gravimetric curves immediately distinguish smooth laminar discharge from intermittent slugging or flood-flow pulses.",
          "contentAr": "تفرق المنحنيات الوزنية اللحظية بين التدفق المنتظم والتقطع الناتج عن التكتل داخل القمع."
        }
      ]
    },
    {
      "id": "flow_ground_plate",
      "nameEn": "ESD Grounding & Anti-Vibration Base Platform",
      "nameAr": "قاعدة التأريض الكهربائي وعزل الاهتزازات",
      "subtitleEn": "Eliminates triboelectric static cling that artificially stalls fine powder flow.",
      "subtitleAr": "تفرّغ الشحنات الاحتكاكية التي تُبطئ انسياب المساحيق الدقيقة كاذباً.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Connecting the chassis ground lug prevents dry micronized powders and polymer resins from sticking electrostatically to the stainless funnel cone.",
      "descriptionAr": "يمنع التأريض التصاق الحبيبات الدقيقة وجافّة التبريد كهربائياً بجدار القمع الفولاذي.",
      "technicalSpecs": {
        "compliance": "USP <1174> / EP 2.9.36 / ISO 4324"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Static-Free Powder Rheology",
          "titleAr": "تفادي أثر الشحنات الاحتكاكية",
          "contentEn": "Connecting the chassis ground lug prevents dry micronized powders and polymer resins from sticking electrostatically to the stainless funnel cone.",
          "contentAr": "يمنع التأريض التصاق الحبيبات الدقيقة وجافّة التبريد كهربائياً بجدار القمع الفولاذي."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_pf1",
      "x": 0.5,
      "y": 0.28,
      "componentId": "flow_stainless_funnel",
      "labelEn": "Stainless Funnel",
      "labelAr": "القمع الفولاذي",
      "roleType": "core"
    },
    {
      "id": "hs_pf2",
      "x": 0.7,
      "y": 0.48,
      "componentId": "flow_laser_repose",
      "labelEn": "Laser Repose Arm",
      "labelAr": "ذراع قياس الليزر",
      "roleType": "core"
    },
    {
      "id": "hs_pf3",
      "x": 0.5,
      "y": 0.72,
      "componentId": "flow_mass_rate_cell",
      "labelEn": "Mass Load Cell",
      "labelAr": "ميزان التدفق",
      "roleType": "core"
    },
    {
      "id": "hs_pf4",
      "x": 0.28,
      "y": 0.76,
      "componentId": "flow_ground_plate",
      "labelEn": "Grounding Plate",
      "labelAr": "القاعدة المؤرضة",
      "roleType": "core"
    }
  ]
};

export const HELIUM_PYCNOMETER_DATA: Instrument = {
  "id": "generic_helium_pycnometer",
  "nameEn": "Gas Displacement Helium True Density Pycnometer",
  "nameAr": "بيكنوميتر إزاحة غاز الهيليوم للكثافة الحقيقية (USP <699>)",
  "techniqueEn": "Helium Gas Pycnometry / USP <699> / ASTM B923 / ISO 12154",
  "techniqueAr": "البيكنوميتر الغازي بالهيليوم (USP <699> / ASTM B923 / ISO 12154)",
  "taglineEn": "Non-destructive skeletal/true density (±0.03%) of powders, porous catalysts, foams, & tablets",
  "taglineAr": "تعيين الكثافة الحقيقية (g/cm³ ±0.03%) للمساحيق، الحفازات المسامية، البوليمرات، والمكونات الدوائية بالهيليوم",
  "descriptionEn": "An automated gas-displacement pycnometer employing Boyle-Mariotte expansion (P1·V1 = P2·V2) with Grade 5.0 Helium to measure true skeletal volume excluding open surface pores. Essential under USP <699> (API/excipient true density & tablet porosity calculation), ASTM B923 (metal/catalyst powders), and ISO 12154.",
  "descriptionAr": "جهاز قياس الكثافة الحقيقية غير المتلف المعتمد على قانون بويل–ماريوت لإزاحة غاز الهيليوم النقي داخل حجرتي العينة والتمدد، حيث يتغلغل الهيليوم داخل أدق المسامات المفتوحة لقياس الحجم الهيكلي الحقيقي فقط بدقة ±0.03% وفق USP <699> و ASTM B923 و ISO 12154.",
  "workflowStepsEn": [
    "Dry sample under vacuum/desiccator and weigh accurate net mass m_s on a 0.1 mg analytical balance.",
    "Place sample cup in the calibrated 10 cm³ or 35 cm³ cell and lock the bayonet cap tightly.",
    "Run 5–10 automated Helium purge cycles to flush trapped air and moisture from open pores.",
    "Equilibrate expansion valve pressures (P1 -> P2) across ≥ 5 cycles until consecutive volumes agree within 0.02%."
  ],
  "workflowStepsAr": [
    "تجفيف العينة ووزن الكتلة الصافية بدقة 0.1 ملغ على الميزان التحليلي قبل الإدخال.",
    "وضع كأس العينة في الحجرة المعايرة (10 أو 35 سم³) وإغلاق الغطاء المحكم بإحكام.",
    "تشغيل دورات كسح بغاز الهيليوم النقي لطرد الهواء والرطوبة المحتبسة من المسام المفتوحة.",
    "تنفيذ دورات قياس التمدد (P1 ثم P2) آلياً حتى تطابق القراءات المتتالية ضمن 0.02% وحساب ρtrue."
  ],
  "components": [
    {
      "id": "pyc_sample_chamber",
      "nameEn": "Calibrated Stainless Sample & Reference Expansion Cells",
      "nameAr": "حجرة العينة وحجرة التمدد المرجعية المعايرة",
      "subtitleEn": "Isothermal aluminum-jacketed stainless steel chambers of known volume V_cell and V_exp.",
      "subtitleAr": "غرفتا قياس وتمدد فولاذيتان بثوابت حجمية معايرة بكرات الفولاذ المرجعية.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Tiny non-adsorbing Helium atoms (0.26 nm kinetic diameter) penetrate fine pores cleanly without reacting or swelling pharmaceutical powders, food starches, or battery electrodes.",
      "descriptionAr": "تمتلك ذرات الهيليوم قطراً ذرياً بالغ الصغر وخمولاً تاماً، فتدخل جميع المسامات المفتوحة دون امتزاز أو إذابة أو انتفاخ كالماء.",
      "technicalSpecs": {
        "cellVolumes": "1 cm³, 10 cm³, 35 cm³, 100 cm³",
        "accuracy": "±0.03% of Reading"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Why Helium Instead of Nitrogen or Water?",
          "titleAr": "لماذا يستخدم غاز الهيليوم بالذات؟",
          "contentEn": "Tiny non-adsorbing Helium atoms (0.26 nm kinetic diameter) penetrate fine pores cleanly without reacting or swelling pharmaceutical powders, food starches, or battery electrodes.",
          "contentAr": "تمتلك ذرات الهيليوم قطراً ذرياً بالغ الصغر وخمولاً تاماً، فتدخل جميع المسامات المفتوحة دون امتزاز أو إذابة أو انتفاخ كالماء."
        }
      ]
    },
    {
      "id": "pyc_pressure_transducer",
      "nameEn": "High-Resolution Temperature-Compensated Pressure Sensor",
      "nameAr": "محول الضغط عالي الدقة والمصحح حرارياً",
      "subtitleEn": "Measures initial charge P1 (~19.5 psig) and post-expansion P2 to 0.0001 psi precision.",
      "subtitleAr": "يرصد الضغط الابتدائي P1 وضغط التمدد P2 بدقة 0.0001 psi بعد الاتزان.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Smart equilibrium logic waits until dP/dt drops below 0.005 psi/min before recording P1 and P2, ensuring complete pore penetration in high-surface-area materials.",
      "descriptionAr": "ينتظر الحساس استقرار تغير الضغط الزمني تماماً لضمان امتلاء كل المسام بالغاز قبل أخذ القراءة.",
      "technicalSpecs": {
        "operatingPressure": "19.5 psig Nominal Charge",
        "resolution": "0.0001 psi"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Equilibrium Rate Thresholding",
          "titleAr": "عتبة الاستقرار التلقائي للضغط",
          "contentEn": "Smart equilibrium logic waits until dP/dt drops below 0.005 psi/min before recording P1 and P2, ensuring complete pore penetration in high-surface-area materials.",
          "contentAr": "ينتظر الحساس استقرار تغير الضغط الزمني تماماً لضمان امتلاء كل المسام بالغاز قبل أخذ القراءة."
        }
      ]
    },
    {
      "id": "pyc_helium_manifold",
      "nameEn": "Grade 5.0 Helium Purge & Solenoid Valve Block",
      "nameAr": "مشعب صمامات الكسح بغاز الهيليوم النقي",
      "subtitleEn": "Zero-dead-volume solenoid valves controlling purge, fill, expansion, and vent stages.",
      "subtitleAr": "صمامات سولينويد عديمة الحجم الميت تنظم مراحل الكسح والتعبئة والتمدد.",
      "roleType": "core",
      "visualKey": "flow_cell",
      "descriptionEn": "Certified tungsten-carbide/stainless calibration spheres allow rapid two-step recalculation of V_cell and V_exp whenever ambient barometric conditions or cup inserts change.",
      "descriptionAr": "تتيح كرات المعايرة المعتمدة التحقق من ثوابت الحجرتين وتصحيحها بدقة متناهية.",
      "technicalSpecs": {
        "gasRequirement": "Ultra-High Purity Helium (99.999%)"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "NIST Sphere Calibration Routine",
          "titleAr": "معايرة الحجم بكرة الفولاذ المرجعية",
          "contentEn": "Certified tungsten-carbide/stainless calibration spheres allow rapid two-step recalculation of V_cell and V_exp whenever ambient barometric conditions or cup inserts change.",
          "contentAr": "تتيح كرات المعايرة المعتمدة التحقق من ثوابت الحجرتين وتصحيحها بدقة متناهية."
        }
      ]
    },
    {
      "id": "pyc_peltier_block",
      "nameEn": "Isothermal Peltier Temperature Control Block",
      "nameAr": "كتلة تثبيت الحرارة الأيزوثرمية بالبيلتيير",
      "subtitleEn": "Holds V_cell and V_exp at identical constant 25.0 °C so Boyle’s Law remains exact.",
      "subtitleAr": "تثبت حرارة حجرتي العينة والتمدد عند 25.0 °C ليبقى قانون بويل مثالياً.",
      "roleType": "core",
      "visualKey": "column_oven",
      "descriptionEn": "Combining True Density (USP <699>) with Tablet Envelope Density directly calculates Solid Fraction (0.80–0.90 target) controlling tablet tensile strength and disintegration.",
      "descriptionAr": "بدمج الكثافة الحقيقية مع الحجم الظاهري للقرص يمكن حساب المسامية الكلية ونسبة الجزء الصلب بدقة.",
      "technicalSpecs": {
        "compliance": "USP <699> / ASTM B923 / ISO 12154"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Solid Fraction & Tablet Porosity",
          "titleAr": "حساب مسامية الأقراص والكتل الصلبة",
          "contentEn": "Combining True Density (USP <699>) with Tablet Envelope Density directly calculates Solid Fraction (0.80–0.90 target) controlling tablet tensile strength and disintegration.",
          "contentAr": "بدمج الكثافة الحقيقية مع الحجم الظاهري للقرص يمكن حساب المسامية الكلية ونسبة الجزء الصلب بدقة."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_hp1",
      "x": 0.42,
      "y": 0.48,
      "componentId": "pyc_sample_chamber",
      "labelEn": "Sample Chamber",
      "labelAr": "حجرة العينة",
      "roleType": "core"
    },
    {
      "id": "hs_hp2",
      "x": 0.58,
      "y": 0.34,
      "componentId": "pyc_pressure_transducer",
      "labelEn": "Pressure Transducer",
      "labelAr": "محول الضغط",
      "roleType": "core"
    },
    {
      "id": "hs_hp3",
      "x": 0.72,
      "y": 0.48,
      "componentId": "pyc_helium_manifold",
      "labelEn": "Helium Valve Block",
      "labelAr": "صمامات الهيليوم",
      "roleType": "core"
    },
    {
      "id": "hs_hp4",
      "x": 0.48,
      "y": 0.7,
      "componentId": "pyc_peltier_block",
      "labelEn": "Isothermal Block",
      "labelAr": "الكتلة الحرارية",
      "roleType": "core"
    }
  ]
};

export const SUBVISIBLE_PARTICLE_COUNTER_DATA: Instrument = {
  "id": "generic_subvisible_particle_counter",
  "nameEn": "Light Obscuration Sub-Visible Liquid Particle Counter (HIAC)",
  "nameAr": "عدّاد الجسيمات دون المرئية بالسوائل بحجب الضوء (USP <788>)",
  "techniqueEn": "Light Obscuration Sizing / USP <788> / EP 2.9.19 / ISO 4406",
  "techniqueAr": "تعداد الجسيمات المجهرية بحجب الضوء الليزري (USP <788> / EP 2.9.19 / ISO 4406)",
  "taglineEn": "Compendial parenteral & injectable particulate counting (≥10 µm & ≥25 µm) plus hydraulic oil ISO 4406 grading",
  "taglineAr": "الاختبار الإلزامي للجسيمات الدقيقة في الحقن الوريدية (≥10 µm و ≥25 µm) وتصنيف نقاوة الزيوت الهيدروليكية والمياه",
  "descriptionEn": "A laser light-obscuration liquid particle counter quantifying invisible foreign particulates (1.3–400 µm across ≥ 8 size bins) in injectables, ophthalmics, purified water, and petrochemical hydraulic fluids. Directly enforces USP <788> / EP 2.9.19 limits (≤ 6000 particles ≥ 10 µm and ≤ 600 ≥ 25 µm per ≤100 mL container) as well as ISO 4406 cleanliness codes.",
  "descriptionAr": "جهاز تعداد وتصنيف الجسيمات العالقة دون المرئية في المحاليل الحقنية والقطرات العينية والسوائل الصيدلانية والزيوت الهيدروليكية بتقنية حجب حزمة الليزر (Light Obscuration). يتحقق إلزامياً من حدود الدستور USP <788> و EP 2.9.19 للحقن الصغيرة والكبيرة، بالإضافة إلى رموز نقاوة الزيوت الهيدروليكية ISO 4406.",
  "workflowStepsEn": [
    "Degass sample gently under mild vacuum or ultrasonic rest (60 min) to eliminate false micro-bubble counts.",
    "Flush sensor manifold with particle-free DI water (< 5 particles/mL at ≥ 10 µm) before loading.",
    "Run 4 consecutive ≥ 5.0 mL aspirations; discard first priming run and average runs 2–4 automatically.",
    "Verify particle counts per container against USP <788> / EP 2.9.19 LVP/SVP thresholds or ISO 4406 codes."
  ],
  "workflowStepsAr": [
    "نزع الغازات بلطف من العينة أو تركها للراحة لتفادي عد الفقاعات الهوائية المجهرية كجسيمات صلبة.",
    "غسل مجرى الكاشف بماء فائق النقاوة خالٍ من الجسيمات (< 5 جسيم/مل عند ≥ 10 µm).",
    "سحب 4 تكرارات بحجم ≥ 5.0 مل لكل مرة؛ استبعاد القراءة الأولى وحساب متوسط القراءات 2–4 آلياً.",
    "مقارنة عدد الجسيمات للعبوة بحدود USP <788> أو رمز ISO 4406 للزيوت الصناعية."
  ],
  "components": [
    {
      "id": "sv_laser_sensor",
      "nameEn": "Light Obscuration Laser Diode Sensor (1.3–400 µm)",
      "nameAr": "كاشف حجب الضوء الليزري (1.3–400 µm)",
      "subtitleEn": "Measures individual pulse voltage drop proportional to particle cross-sectional area.",
      "subtitleAr": "يحوّل تظليل كل جسيم لحزمة الليزر إلى نبضة جهد تتناسب طردياً مع قطره المكافئ.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Every single particle traversing the sapphire micro-flow cell casts a transient shadow onto a silicon photodiode; pulse height yields equivalent spherical diameter without coincidence dilution errors below 18,000 counts/mL.",
      "descriptionAr": "كل جسيم يمر منفرداً عبر خلية الياقوت الدقيقة يقطع شعاع الليزر مسبباً انخفاضاً لحظياً في الإشارة يتناسب طردياً مع مساحته.",
      "technicalSpecs": {
        "sizeRange": "1.3 to 400 µm (Up to 32 Channels)",
        "compendialBins": "≥ 2, ≥ 5, ≥ 10, ≥ 25 µm"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Single-Particle Optical Shadowing",
          "titleAr": "مبدأ حجب الحزمة الليزرية",
          "contentEn": "Every single particle traversing the sapphire micro-flow cell casts a transient shadow onto a silicon photodiode; pulse height yields equivalent spherical diameter without coincidence dilution errors below 18,000 counts/mL.",
          "contentAr": "كل جسيم يمر منفرداً عبر خلية الياقوت الدقيقة يقطع شعاع الليزر مسبباً انخفاضاً لحظياً في الإشارة يتناسب طردياً مع مساحته."
        }
      ]
    },
    {
      "id": "sv_syringe_pump",
      "nameEn": "Precision Stepper Syringe Aspiration Pump",
      "nameAr": "مضخة الحقن التدرجية عالية الدقة الحجمية",
      "subtitleEn": "Controls exact laminar flow speed (10–25 mL/min) through the laser view volume.",
      "subtitleAr": "تضبط سرعة السحب الصفحي بدقة حجمية ثابتة عبر حجم المراقبة البصري.",
      "roleType": "core",
      "visualKey": "pump_module",
      "descriptionEn": "Because particle pulse width depends on residence velocity inside the laser sheet, exact stepper syringe speed is vital to size accuracy and USP <788> volume compliance.",
      "descriptionAr": "ثبات سرعة المحقنة أساسي لأن عرض النبضة الضوئية ودقة الحجم المسحوب يعتمدان على ثبات سرعة المرور.",
      "technicalSpecs": {
        "flowAccuracy": "±1.0% Precision Syringe"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Calibrated View-Volume Flow Rate",
          "titleAr": "استقرار التدفق وحجم السحب المعاير",
          "contentEn": "Because particle pulse width depends on residence velocity inside the laser sheet, exact stepper syringe speed is vital to size accuracy and USP <788> volume compliance.",
          "contentAr": "ثبات سرعة المحقنة أساسي لأن عرض النبضة الضوئية ودقة الحجم المسحوب يعتمدان على ثبات سرعة المرور."
        }
      ]
    },
    {
      "id": "sv_magnetic_stirrer",
      "nameEn": "Slow Non-Aerating Vial Platform & Sampling Probe",
      "nameAr": "مسبار السحب ومحرك التحريك البطيء",
      "subtitleEn": "Keeps dense particles uniformly suspended without whipping air bubbles into solution.",
      "subtitleAr": "يبقي الجسيمات معلقة بتجانس دون إدخال فقاعات هوائية كاذبة.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Siliconized or gentle low-shear magnetic stirring keeps glass lamellae or subvisible particulates suspended while protecting viscous protein biologics from foam.",
      "descriptionAr": "يمنع التحريك اللطيف ترسب الجسيمات الثقيلة أو توليد رغوة هوائية داخل مستحضرات البروتينات الحيوية.",
      "technicalSpecs": {
        "stirring": "Low-Shear Vortex-Free Stir Plate"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Bubble-Free Parenteral Sampling",
          "titleAr": "تجنب أخطاء الفقاعات في الحقن",
          "contentEn": "Siliconized or gentle low-shear magnetic stirring keeps glass lamellae or subvisible particulates suspended while protecting viscous protein biologics from foam.",
          "contentAr": "يمنع التحريك اللطيف ترسب الجسيمات الثقيلة أو توليد رغوة هوائية داخل مستحضرات البروتينات الحيوية."
        }
      ]
    },
    {
      "id": "sv_latex_standards",
      "nameEn": "NIST Polystyrene Latex (PSL) Count & Size Standards",
      "nameAr": "معايير كرات اللاتكس القياسية (PSL) المتعقبة",
      "subtitleEn": "Mono-disperse 10 µm, 15 µm, and 25 µm spheres plus USP Count Standard verifying accuracy.",
      "subtitleAr": "كرات متجانسة 10 و 15 و 25 ميكرون ومحلول عدّ دستور الأدوية.",
      "roleType": "core",
      "visualKey": "workstation",
      "descriptionEn": "Annual calibration checks laser threshold voltages against NIST PSL size standards while USP Particle Count Reference Standard checks within ±10% recovery at ≥ 10 µm.",
      "descriptionAr": "تضبط كرات PSL عتبة الفولتية لكل قناة حجمية بينما يتحقق معيار العدّ من كفاءة الاسترجاع ضمن ±10%.",
      "technicalSpecs": {
        "compliance": "USP <788> / EP 2.9.19 / ISO 21501-3"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "ISO 21501-3 Size & Count Validation",
          "titleAr": "التحقق المزدوج من المقاس والعدّ",
          "contentEn": "Annual calibration checks laser threshold voltages against NIST PSL size standards while USP Particle Count Reference Standard checks within ±10% recovery at ≥ 10 µm.",
          "contentAr": "تضبط كرات PSL عتبة الفولتية لكل قناة حجمية بينما يتحقق معيار العدّ من كفاءة الاسترجاع ضمن ±10%."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_sv1",
      "x": 0.44,
      "y": 0.48,
      "componentId": "sv_laser_sensor",
      "labelEn": "Laser Sensor Cell",
      "labelAr": "كاشف حجب الضوء",
      "roleType": "core"
    },
    {
      "id": "hs_sv2",
      "x": 0.6,
      "y": 0.42,
      "componentId": "sv_syringe_pump",
      "labelEn": "Syringe Pump",
      "labelAr": "مضخة السحب",
      "roleType": "core"
    },
    {
      "id": "hs_sv3",
      "x": 0.25,
      "y": 0.62,
      "componentId": "sv_magnetic_stirrer",
      "labelEn": "Sample Probe & Stir",
      "labelAr": "منصة العينة",
      "roleType": "core"
    },
    {
      "id": "hs_sv4",
      "x": 0.8,
      "y": 0.64,
      "componentId": "sv_latex_standards",
      "labelEn": "PSL Standards",
      "labelAr": "معايير اللاتكس",
      "roleType": "core"
    }
  ]
};

export const TORQUE_SEAL_TESTER_DATA: Instrument = {
  "id": "generic_torque_seal_tester",
  "nameEn": "Digital Cap Torque, Peel/Seal Strength & Foil Thickness Tester",
  "nameAr": "جهاز قياس عزم أغطية العبوات ومتانة اللحام وسماكة القصدير (USP <671>)",
  "techniqueEn": "Container Closure Torque, ASTM F88 Seal Peel & Micrometry",
  "techniqueAr": "اختبار عزم الغلق (ASTM D2063)، متانة اللحام (ASTM F88) وسماكة الرقائق",
  "taglineEn": "Evaluates CRC bottle opening/application torque, pouch/blister heat-seal peel force, & foil thickness",
  "taglineAr": "قياس عزم فتح وإحكام أغطية العبوات، قوة تقشير اللحام الحراري للأكياس والأشرطة، وسماكة الألمنيوم والتغليف الدوائي والغذائي",
  "descriptionEn": "A dual-station packaging QC platform pairing a digital bidirectional cap torque gauge (ASTM D2063 / USP <671>) with a 90°/180° motorized heat-seal peel strength tester (ASTM F88) and ball-anvil foil micrometer. Used across pharmaceutical bottles/blisters, food retort pouches, and lubricant/solvent container closures.",
  "descriptionAr": "محطة فحص متكاملة لجودة مواد التعبئة والتغليف، تجمع بين مقياس عزم الأغطية اللولبية الرقمي (فتح/إغلاق وفق ASTM D2063 و USP <671>)، وجهاز شد وقشر اللحام الحراري للأشرطة والأكياس (ASTM F88)، وميكرومتر قياس سماكة رقائق الألمنيوم وPVC في الصناعات الدوائية والغذائية والكيماوية.",
  "workflowStepsEn": [
    "Clamp bottle squarely between the four rubberized chuck pegs and zero the torque sensor.",
    "Twist cap smoothly at constant angular motion to capture peak Release/Bridge Torque (N·m or lbf·in).",
    "For foil pouches or blister lidding, clamp 15 mm cut seal strip in ASTM F88 grips and record average peel N/15 mm.",
    "Check aluminum/PVC foil gauge across 5 points with the ball-anvil digital micrometer against supplier CoA."
  ],
  "workflowStepsAr": [
    "تثبيت العبوة بإحكام بين أوتاد الماسك الأربعة وتصفير قراءة مستشعر العزم.",
    "تدوير الغطاء بحركة سلسة ومنتظمة لالتقاط ذروة عزم الفتح أو كسر طوق الأمان (N·m).",
    "لاختبارات اللحام الحراري: تثبيت شريحة بعرض 15 مم في فكي الشد وقياس قوة القشر وفق ASTM F88.",
    "قياس سماكة رقائق الألمنيوم وPVC عبر 5 نقاط بالميكرومتر الكروي ومطابقتها بشهادة التحليل CoA."
  ],
  "components": [
    {
      "id": "tq_chuck_cell",
      "nameEn": "4-Peg Adjustable Chuck & Strain-Gauge Torque Cell",
      "nameAr": "رأس التثبيت الرباعي ومستشعر العزم ثنائي الاتجاه",
      "subtitleEn": "Measures clockwise Application and counter-clockwise Removal/Bridge torque to ±0.5% FS.",
      "subtitleAr": "يقيس عزم الشد والفتح وكسر طوق الأمان في الاتجاهين بدقة ±0.5% من المدى الكامل.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "High-speed 1000 Hz peak capture differentiates initial cap breakaway torque from tamper-evident ring snap torque and downward push-turn child-resistant closures.",
      "descriptionAr": "يلتقط أخذ العينات بسرعة 1000 هرتز ذروة فك الغطاء ونقطة انكسار حلقة الأمان بدقة عالية.",
      "technicalSpecs": {
        "torqueRange": "0.05 – 10.00 N·m (100 lbf·in)",
        "accuracy": "±0.5% Full Scale"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "CRC & Tamper-Evident Closure Control",
          "titleAr": "ضبط أغطية الأمان للأطفال والطوق الأمني",
          "contentEn": "High-speed 1000 Hz peak capture differentiates initial cap breakaway torque from tamper-evident ring snap torque and downward push-turn child-resistant closures.",
          "contentAr": "يلتقط أخذ العينات بسرعة 1000 هرتز ذروة فك الغطاء ونقطة انكسار حلقة الأمان بدقة عالية."
        }
      ]
    },
    {
      "id": "tq_peel_grips",
      "nameEn": "ASTM F88 Heat-Seal 90°/180° Peel Tension Module",
      "nameAr": "وحدة شد وقشر اللحام الحراري ASTM F88",
      "subtitleEn": "Linear crosshead pulls 15 mm sealed foil/film strips at 200–300 mm/min to verify seal integrity.",
      "subtitleAr": "تسحب فك الشد شريحة عرضها 15 مم بسرعة معايرة لقياس مقاومة فصل اللحام الحراري.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Tracks force-vs-displacement curve identifying weak cold-seals (moisture ingress risk) vs over-melted brittle seals in Alu-PVC blisters and sterile pouches.",
      "descriptionAr": "يفرق منحنى القوة عن اللحام الضعيف القابل للتسريب مقابل اللحام المفرط الهش.",
      "technicalSpecs": {
        "forceRange": "0 – 500 N (0.01 N Resolution)",
        "testSpeed": "200 – 300 mm/min (ASTM F88)"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Blister Lidding & Pouch Seal Validation",
          "titleAr": "التحقق من متانة لحام البليستر والأكياس",
          "contentEn": "Tracks force-vs-displacement curve identifying weak cold-seals (moisture ingress risk) vs over-melted brittle seals in Alu-PVC blisters and sterile pouches.",
          "contentAr": "يفرق منحنى القوة عن اللحام الضعيف القابل للتسريب مقابل اللحام المفرط الهش."
        }
      ]
    },
    {
      "id": "tq_foil_micrometer",
      "nameEn": "Ball-Anvil Digital Foil & Film Thickness Micrometer",
      "nameAr": "ميكرومتر سماكة الرقائق والأغشية الدوائية",
      "subtitleEn": "0.001 mm micrometer verifying PVC (250 µm), Alu (20 µm), and cold-form Alu-Alu laminate thickness.",
      "subtitleAr": "يقيس بدقة 1 ميكرون سماكة الألمنيوم 20 µm وPVC 250 µm ورقائق الأكياس.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Prevents blister cavity thinning and pinholing on high-speed thermoforming machines by validating incoming foil and rigid film gauge tolerances.",
      "descriptionAr": "يمنع تمزق الرقائق أثناء التشكيل الحراري عبر فحص التجانس السماكي لمواد التعبئة الأولية.",
      "technicalSpecs": {
        "resolution": "0.001 mm (1 µm)"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Incoming Packaging Material Verification",
          "titleAr": "فحص مطابقة رولات التغليف الواردة",
          "contentEn": "Prevents blister cavity thinning and pinholing on high-speed thermoforming machines by validating incoming foil and rigid film gauge tolerances.",
          "contentAr": "يمنع تمزق الرقائق أثناء التشكيل الحراري عبر فحص التجانس السماكي لمواد التعبئة الأولية."
        }
      ]
    },
    {
      "id": "tq_peak_controller",
      "nameEn": "High-Speed 1000 Hz Digital Peak Console",
      "nameAr": "وحدة التحكم الرقمية وتسجيل الذروة 1000 Hz",
      "subtitleEn": "Stores statistical Min/Max/SD batches with pass-fail audible flags and USB audit export.",
      "subtitleAr": "تخزن إحصائيات العزم وقوة الشد مع تنبيهات حدود القبول والرفض.",
      "roleType": "core",
      "visualKey": "workstation",
      "descriptionEn": "Monitors torque relaxation over ICH stability months—verifying desiccant canister closures and induction seals retain moisture-barrier force.",
      "descriptionAr": "يتابع ارتخاء عزم الأغطية على مدار أشهر الثباتية لضمان بقاء حاجز الرطوبة سليماً.",
      "technicalSpecs": {
        "compliance": "USP <671> / ASTM F88 / ASTM D2063"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Cap Line Setup & Stability Checks",
          "titleAr": "مراقبة خطوط التعبئة ودراسات الثباتية",
          "contentEn": "Monitors torque relaxation over ICH stability months—verifying desiccant canister closures and induction seals retain moisture-barrier force.",
          "contentAr": "يتابع ارتخاء عزم الأغطية على مدار أشهر الثباتية لضمان بقاء حاجز الرطوبة سليماً."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_tq1",
      "x": 0.34,
      "y": 0.48,
      "componentId": "tq_chuck_cell",
      "labelEn": "4-Peg Torque Chuck",
      "labelAr": "ماسك قياس العزم",
      "roleType": "core"
    },
    {
      "id": "hs_tq2",
      "x": 0.68,
      "y": 0.38,
      "componentId": "tq_peel_grips",
      "labelEn": "ASTM F88 Peel Arm",
      "labelAr": "ذراع قشر اللحام",
      "roleType": "core"
    },
    {
      "id": "hs_tq3",
      "x": 0.8,
      "y": 0.68,
      "componentId": "tq_foil_micrometer",
      "labelEn": "Foil Micrometer",
      "labelAr": "ميكرومتر السماكة",
      "roleType": "core"
    },
    {
      "id": "hs_tq4",
      "x": 0.48,
      "y": 0.72,
      "componentId": "tq_peak_controller",
      "labelEn": "1000 Hz Console",
      "labelAr": "الشاشة الرقمية",
      "roleType": "core"
    }
  ]
};

export const SOXLET_FAT_EXTRACTOR_DATA: Instrument = {
  "id": "generic_soxhlet_fat_extractor",
  "nameEn": "Automated 6-Position Soxhlet / Randall Solvent & Fat Extractor",
  "nameAr": "جهاز سوكسليت / راندال الآلي لاستخلاص الدهون والمذيبات العضوية (6 مواقع)",
  "techniqueEn": "Hot Solvent Extraction / AOAC 920.39 / ISO 11085 / EPA 3540C",
  "techniqueAr": "الاستخلاص الساخن بالمذيبات العضوية (AOAC 920.39 / ISO 11085 / EPA 3540C / ASTM D5227)",
  "taglineEn": "Total crude fat in foods/feeds, extractables in polymers, and PAH/PCB soil extraction with >90% solvent recovery",
  "taglineAr": "تقدير الدهون الكلية في الأغذية والأعلاف، المستخلصات البوليمرية، والملوثات العضوية في التربة مع استرجاع >90% من المذيب",
  "descriptionEn": "A 6-position automated Randall hot-solvent extraction unit executing boiling immersion, rinsing, and closed-loop solvent distillation recovery inside the sample preparation zone. Serves AOAC 920.39 / ISO 11085 food & feed crude fat determination, EPA 3540C environmental soil/sediment organics extraction, and ASTM D5227 polymer additive extractables.",
  "descriptionAr": "منظومة سوكسليت / راندال الآلية ذات 6 مواقع لتنفيذ دورات الغمر بالغليان والشطف المستمر واستعادة المذيب بنسبة تفوق 90%. تُعد ركيزة أساسية لتعيين الدهون الكلية في الأغذية والألبان والأعلاف (AOAC 920.39 / ISO 11085)، واستخلاص الملوثات العضوية من التربة (EPA 3540C)، وفحص المضافات المستخلصة في البتروكيماويات والبوليمرات (ASTM D5227).",
  "workflowStepsEn": [
    "Weigh dry homogenized sample into porous cellulose extraction thimble and cap with cotton wool.",
    "Tare clean pre-dried aluminum or borosilicate extraction cups to 0.1 mg and add 50–80 mL hexane/petroleum ether.",
    "Lock thimbles into boiling immersion mode (30 min), elevate to hot reflux rinsing (60 min), then close valve for solvent recovery.",
    "Dry extraction cups at 105 °C to constant mass, cool in vacuum desiccator, and compute % extractable fat/residue."
  ],
  "workflowStepsAr": [
    "وزن العينة المجففة والمتجانسة داخل كبسولة السليلوز المسامية وتغطيتها بقطن خالٍ من الدهون.",
    "وزن كؤوس الاستخلاص الجافة بدقة 0.1 ملغ وإضافة 50–80 مل من الهكسان أو الإيثر البترولي.",
    "تشغيل مرحلة الغمر بالغليان (30 دقيقة) ثم الرفع للشطف بالتكثيف (60 دقيقة) وأخيراً استعادة المذيب بالصمامات.",
    "تجفيف الكؤوس عند 105 °C وتبريدها في المجفف الزجاجي ثم وزن المتبقي لحساب النسبة المئوية للدهون."
  ],
  "components": [
    {
      "id": "sox_heating_mantle",
      "nameEn": "6-Position Explosion-Proof Ceramic Heating Block",
      "nameAr": "لوح التسخين الخزفي سداسي المواقع المضاد للانفجار",
      "subtitleEn": "PID-controlled ATEX-safe radiant block handling low-boiling diethyl ether, hexane, and DCM.",
      "subtitleAr": "تسخين مبرمج آمن للمذيبات الطيارة سريعة الاشتعال دون لهب مكشوف.",
      "roleType": "core",
      "visualKey": "column_oven",
      "descriptionEn": "Submerging thimbles directly into boiling solvent accelerates lipid/organic solubilization 5x faster than traditional cold Soxhlet siphoning—reducing run time from 16 hours to under 2 hours.",
      "descriptionAr": "غمر الكبسولات مباشرة في المذيب المغلي يضاعف سرعة الاستخلاص 5 مرات مقارنة بسوكسليت التقليدي ويختصر الزمن لأقل من ساعتين.",
      "technicalSpecs": {
        "tempRange": "Ambient to 285 °C (Programmable Ramp)",
        "positions": "6 Independent Heated Wells"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Hot Extraction Kinetics (Randall vs Classical)",
          "titleAr": "سرعة الاستخلاص في طريقة راندال الحديثة",
          "contentEn": "Submerging thimbles directly into boiling solvent accelerates lipid/organic solubilization 5x faster than traditional cold Soxhlet siphoning—reducing run time from 16 hours to under 2 hours.",
          "contentAr": "غمر الكبسولات مباشرة في المذيب المغلي يضاعف سرعة الاستخلاص 5 مرات مقارنة بسوكسليت التقليدي ويختصر الزمن لأقل من ساعتين."
        }
      ]
    },
    {
      "id": "sox_cellulose_thimbles",
      "nameEn": "Thimble Carrier Mechanism & Extraction Cups",
      "nameAr": "حوامل الكبسولات وكؤوس الاستخلاص المعايرة",
      "subtitleEn": "Pneumatic/manual vertical lift transitions cleanly between Immersion and Rinsing positions.",
      "subtitleAr": "آلية رفع آمنة تنقل الكبسولات بين وضعية الغمر ووضعية الشطف بالتكثيف.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Fat-free cellulose and glass microfiber thimbles withstand direct acid hydrolysis (Weibull-Stoldt) for bound lipids in dairy, meat, cocoa, and baked goods.",
      "descriptionAr": "تتحمل الكبسولات الزجاجية والسليلوزية خطوة التحلل الحمضي المسبق لتحرير الدهون المرتبطة في الألبان والشوكولا.",
      "technicalSpecs": {
        "thimbleSize": "33 × 80 mm High-Purity Cellulose / Glass"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Hydrolysis & Gravimetric Purity",
          "titleAr": "التوافق مع الهضم الحمضي الأولي",
          "contentEn": "Fat-free cellulose and glass microfiber thimbles withstand direct acid hydrolysis (Weibull-Stoldt) for bound lipids in dairy, meat, cocoa, and baked goods.",
          "contentAr": "تتحمل الكبسولات الزجاجية والسليلوزية خطوة التحلل الحمضي المسبق لتحرير الدهون المرتبطة في الألبان والشوكولا."
        }
      ]
    },
    {
      "id": "sox_reflux_condensers",
      "nameEn": "6-Column Water-Cooled Reflux Condensers",
      "nameAr": "مكثفات التكثيف المبردة بالماء (6 أعمدة)",
      "subtitleEn": "High-efficiency glass coil condensers preventing vapor escape while returning pure condensate.",
      "subtitleAr": "ملفات زجاجية تكثف أبخرة المذيب بكفاءة تمنع الفقد والتبخر للمختبر.",
      "roleType": "core",
      "visualKey": "flow_cell",
      "descriptionEn": "Integrated cooling water flow sensor halts heater coils automatically if chilled water circulation drops, protecting flammable solvent loops.",
      "descriptionAr": "يفصل حساس جريان الماء التسخين فوراً إذا توقف التبريد لمنع تبخر المذيبات العضوية.",
      "technicalSpecs": {
        "solventRecovery": "> 90% Closed-Loop Distillation"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Flow-Monitored Chiller Integration",
          "titleAr": "تكامل التبريد وحماية الفقد",
          "contentEn": "Integrated cooling water flow sensor halts heater coils automatically if chilled water circulation drops, protecting flammable solvent loops.",
          "contentAr": "يفصل حساس جريان الماء التسخين فوراً إذا توقف التبريد لمنع تبخر المذيبات العضوية."
        }
      ]
    },
    {
      "id": "sox_solvent_valves",
      "nameEn": "PTFE Recovery Manifold & Seal Gaskets",
      "nameAr": "مشعب استعادة المذيب وحشوات PTFE الكيميائية",
      "subtitleEn": "Viton/Kalrez-free pure PTFE and fluoroelastomer seals impervious to aggressive organic solvents.",
      "subtitleAr": "صمامات وحلقات تفلون تقاوم الهكسان والأسيتون وثنائي كلورو ميثان والتولوين.",
      "roleType": "core",
      "visualKey": "flow_cell",
      "descriptionEn": "Inert glass-and-PTFE vapor paths prevent phthalate or elastomer plasticizer leaching during EPA 3540C PAH/pesticide extraction prior to GC-MS.",
      "descriptionAr": "يمنع مسار التفلون والزجاج تسرب أي شوائب ملدنة عند استخلاص التربة قبل الحقن في GC-MS.",
      "technicalSpecs": {
        "compliance": "AOAC 920.39 / ISO 11085 / EPA 3540C"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Trace Environmental & Polymer Readiness",
          "titleAr": "جاهزية الفحوصات البيئية والبتروكيماوية",
          "contentEn": "Inert glass-and-PTFE vapor paths prevent phthalate or elastomer plasticizer leaching during EPA 3540C PAH/pesticide extraction prior to GC-MS.",
          "contentAr": "يمنع مسار التفلون والزجاج تسرب أي شوائب ملدنة عند استخلاص التربة قبل الحقن في GC-MS."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_sx1",
      "x": 0.5,
      "y": 0.72,
      "componentId": "sox_heating_mantle",
      "labelEn": "6-Well Heating Block",
      "labelAr": "بلوك التسخين السداسي",
      "roleType": "core"
    },
    {
      "id": "hs_sx2",
      "x": 0.48,
      "y": 0.54,
      "componentId": "sox_cellulose_thimbles",
      "labelEn": "Thimble Chambers",
      "labelAr": "حجرات الكبسولات",
      "roleType": "core"
    },
    {
      "id": "hs_sx3",
      "x": 0.48,
      "y": 0.28,
      "componentId": "sox_reflux_condensers",
      "labelEn": "Glass Condensers",
      "labelAr": "المكثفات الزجاجية",
      "roleType": "core"
    },
    {
      "id": "hs_sx4",
      "x": 0.78,
      "y": 0.46,
      "componentId": "sox_solvent_valves",
      "labelEn": "PTFE Recovery",
      "labelAr": "استعادة المذيب",
      "roleType": "core"
    }
  ]
};

export const TURBIDITY_METER_DATA: Instrument = {
  "id": "generic_turbidity_meter",
  "nameEn": "Nephelometric 90° Scattering Turbidity Meter (NTU / FNU)",
  "nameAr": "مقياس العكارة النفلومتري بزاوية 90° (EPA 180.1 / ISO 7027 / USP <855>)",
  "techniqueEn": "90° Nephelometry / EPA 180.1 / ISO 7027 / USP <855>",
  "techniqueAr": "النفلومترية الضوئية 90° (EPA 180.1 / ISO 7027 / USP <855>)",
  "taglineEn": "Drinking water, beverage clarification & pharmaceutical suspension turbidity (0.00–4000 NTU/FNU)",
  "taglineAr": "قياس العكارة فائقة الانخفاض لمياه الشرب والمشروبات والمستحضرات الصيدلانية (0.00–4000 NTU/FNU)",
  "descriptionEn": "A dual-beam ratio nephelometer quantifying suspended particulate light scattering at 90° using both a tungsten white-light lamp (EPA 180.1 NTU) and an 860 nm infrared LED (ISO 7027 / EP 2.2.1 FNU, immune to sample color). Vital for environmental municipal/wastewater discharge compliance, food/beverage filtration clarity, and USP <855> nephelometry.",
  "descriptionAr": "مقياس عكارة نفلومتري متقدم يقيس شدة الضوء المشتت بزاوية 90° عبر الجسيمات العالقة، بفضل مزدوج مصدر الإضاءة: مصباح التنجستن الأبيض (EPA 180.1) وليزر LED بالأشعة تحت الحمراء 860 nm (ISO 7027 و EP 2.2.1) الذي يلغي تداخل لون العينة. يُستخدم أساساً في محطات المياه البيئية والمشروبات والعصائر والرقابة الدوائية.",
  "workflowStepsEn": [
    "Verify calibration curve using sealed StablCal / Formazin primary turbidity vials (0.1, 20, 200, 1000 NTU).",
    "Rinse 25 mm borosilicate sample vial three times with test water and fill smoothly down wall to avoid bubbles.",
    "Wipe glass exterior dry, apply a thin coat of silicone indexing oil to mask micro-scratches, and cap vial.",
    "Align vial index triangle inside optical well, close light-tight lid, and read stabilized Ratio NTU / FNU value."
  ],
  "workflowStepsAr": [
    "التحقق من المعايرة بقوارير الفورمازين أو StablCal القياسية المختومة (0.1، 20، 200، 1000 NTU).",
    "شطف قارورة القياس الزجاجية 3 مرات بالعينة ثم صب العينة بهدوء على الجدار لمنع تشكل الفقاعات.",
    "تجفيف السطح الخارجي ومسحه بطبقة مجهرية من زيت السيليكون الضوئي لإخفاء الخدوش ثم إغلاق الغطاء.",
    "محاذاة مثلث التوجيه في الحجرة المعتمة وإغلاق الغطاء لقراءة قيمة العكارة المستقرة NTU أو FNU."
  ],
  "components": [
    {
      "id": "turb_source_optics",
      "nameEn": "Dual Tungsten (EPA) & 860 nm IR LED (ISO) Sources",
      "nameAr": "مصدر التنجستن الأبيض (EPA) و 860 nm IR (ISO)",
      "subtitleEn": "Supports regulatory white-light EPA 180.1 NTU and color-immune IR 860 nm ISO 7027 / EP 2.2.1 FNU.",
      "subtitleAr": "يتيح التبديل بين معيار EPA 180.1 (أبيض) و ISO 7027 (أشعة تحت حمراء غير متأثرة باللون).",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Ratio mode divides the primary 90° scatter signal by weighted forward-scatter and transmitted detector intensities, eliminating false attenuation in amber beer, juices, or wastewater.",
      "descriptionAr": "تقسم تقنية النسبة إشارة التشتت عند 90° على إشارة الكاشف الأمامي والنافذ لتصحيح امتصاص اللون في العصائر ومياه الصرف.",
      "technicalSpecs": {
        "range": "0.000 – 4,000 NTU / FNU (Auto-Ratio)",
        "wavelength": "400–600 nm Tungsten & 860 nm NIR"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Ratio Compensation Against Sample Color",
          "titleAr": "تصحيح أثر لون العينة بنسبة الكواشف",
          "contentEn": "Ratio mode divides the primary 90° scatter signal by weighted forward-scatter and transmitted detector intensities, eliminating false attenuation in amber beer, juices, or wastewater.",
          "contentAr": "تقسم تقنية النسبة إشارة التشتت عند 90° على إشارة الكاشف الأمامي والنافذ لتصحيح امتصاص اللون في العصائر ومياه الصرف."
        }
      ]
    },
    {
      "id": "turb_90deg_pmt",
      "nameEn": "90° Primary Nephelometric Detector & Optical Trap",
      "nameAr": "كاشف التشتت عند 90° ومصيدة الضوء الخلفي",
      "subtitleEn": "Resolves trace 0.001 NTU signals inside an ultra-black matte optical light-trap well.",
      "subtitleAr": "يميز عكارة 0.001 NTU داخل حجرة سوداء ماصة تمنع انعكاسات الضوء الشارد.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Deep matte black optical baffles trap straight-through unscattered beam photons so clean ultrapure water filtration breakthrough (≥ 0.3 NTU) triggers instant alerts.",
      "descriptionAr": "تمتص الحواجز المعتمة الحزمة المباشرة لتبقى قراءة الشاهد المائي قريبة من الصفر دون تشتت داخلي.",
      "technicalSpecs": {
        "resolution": "0.001 NTU (< 10 NTU range)",
        "accuracy": "±2% of reading + 0.01 NTU"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Ultra-Low Stray Light (< 0.02 NTU)",
          "titleAr": "تقليل الضوء الشارد إلى < 0.02 NTU",
          "contentEn": "Deep matte black optical baffles trap straight-through unscattered beam photons so clean ultrapure water filtration breakthrough (≥ 0.3 NTU) triggers instant alerts.",
          "contentAr": "تمتص الحواجز المعتمة الحزمة المباشرة لتبقى قراءة الشاهد المائي قريبة من الصفر دون تشتت داخلي."
        }
      ]
    },
    {
      "id": "turb_cuvette_well",
      "nameEn": "25 mm Indexed Borosilicate Sample Well",
      "nameAr": "حجرة قارورة القياس الزجاجية 25 مم",
      "subtitleEn": "Spring-loaded indexing socket locking optical path orientation reproducibly run-to-run.",
      "subtitleAr": "مقبس محاذاة يثبت القارورة بنفس الزاوية في كل قياس لضمان تكرارية القراءة.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Silicone oil shares the refractive index of borosilicate glass (~1.46), optically erasing surface scratches that would otherwise scatter light like suspended particulates.",
      "descriptionAr": "يتطابق معامل انكسار زيت السيليكون مع زجاج البوروسيليكات فيلغي أي تشتت ناتج عن الخدوش المجهرية.",
      "technicalSpecs": {
        "sampleVolume": "15 – 30 mL Glass Vial"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Why Silicone Oiling & Indexing Matter",
          "titleAr": "دور زيت السيليكون ومحاذاة القارورة",
          "contentEn": "Silicone oil shares the refractive index of borosilicate glass (~1.46), optically erasing surface scratches that would otherwise scatter light like suspended particulates.",
          "contentAr": "يتطابق معامل انكسار زيت السيليكون مع زجاج البوروسيليكات فيلغي أي تشتت ناتج عن الخدوش المجهرية."
        }
      ]
    },
    {
      "id": "turb_formazin_stds",
      "nameEn": "StablCal / Formazin Primary Reference Set",
      "nameAr": "معايير الفورمازين و StablCal القياسية المختومة",
      "subtitleEn": "Factory-sealed NIST primary polymer suspension ampoules spanning 0.1 to 4000 NTU.",
      "subtitleAr": "قوارير مرجعية مستقرة تغطي المدى من 0.1 حتى 4000 NTU للمعايرة الدورية.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Regulatory water treatment standards enforce ≤ 0.3 – 1.0 NTU effluent turbidity to guarantee effective chlorine/UV pathogen disinfection.",
      "descriptionAr": "تفرض مواصفات مياه الشرب بقاء العكارة دون 1.0 NTU (وغالباً ≤ 0.3 NTU) لضمان فعالية التعقيم.",
      "technicalSpecs": {
        "compliance": "EPA 180.1 / ISO 7027 / USP <855>"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "WHO & EPA Drinking Water Enforcement",
          "titleAr": "حدود مياه الشرب ومياه المعالجة",
          "contentEn": "Regulatory water treatment standards enforce ≤ 0.3 – 1.0 NTU effluent turbidity to guarantee effective chlorine/UV pathogen disinfection.",
          "contentAr": "تفرض مواصفات مياه الشرب بقاء العكارة دون 1.0 NTU (وغالباً ≤ 0.3 NTU) لضمان فعالية التعقيم."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_tb1",
      "x": 0.38,
      "y": 0.4,
      "componentId": "turb_cuvette_well",
      "labelEn": "Optical Lid & Well",
      "labelAr": "حجرة القارورة المعتمة",
      "roleType": "core"
    },
    {
      "id": "hs_tb2",
      "x": 0.52,
      "y": 0.48,
      "componentId": "turb_90deg_pmt",
      "labelEn": "90° Detector Optics",
      "labelAr": "كاشف 90° البصري",
      "roleType": "core"
    },
    {
      "id": "hs_tb3",
      "x": 0.58,
      "y": 0.6,
      "componentId": "turb_source_optics",
      "labelEn": "Tungsten + 860nm LED",
      "labelAr": "مصدرا الإضاءة",
      "roleType": "core"
    },
    {
      "id": "hs_tb4",
      "x": 0.8,
      "y": 0.58,
      "componentId": "turb_formazin_stds",
      "labelEn": "Formazin Standards",
      "labelAr": "معايير الفورمازين",
      "roleType": "core"
    }
  ]
};

export const XRF_ANALYZER_DATA: Instrument = {
  "id": "generic_xrf_analyzer",
  "nameEn": "Energy-Dispersive X-Ray Fluorescence Spectrometer (ED-XRF)",
  "nameAr": "مطياف الأشعة السينية الفلورية مشتت الطاقة (ED-XRF)",
  "techniqueEn": "Energy-Dispersive XRF / ASTM D4294 / EPA 6200 / USP <735>",
  "techniqueAr": "مطيافية الأشعة السينية الفلورية (ASTM D4294 / EPA 6200 / USP <735>)",
  "taglineEn": "Rapid non-destructive elemental quantification (Na–U): Sulfur in diesel/fuels, heavy metals in soil, food minerals",
  "taglineAr": "تحليل عنصري فوري غير متلف (من الصوديوم إلى اليورانيوم): الكبريت في الوقود والزيوت، المعادن في التربة، والأملاح في الأغذية",
  "descriptionEn": "A benchtop Energy-Dispersive X-Ray Fluorescence (ED-XRF) spectrometer measuring characteristic secondary K/L X-ray photon energies via a Peltier-cooled Silicon Drift Detector (SDD). Delivers direct, digestion-free quantification of Sulfur in petroleum fuels (ASTM D4294, ULSD < 15 ppm), RoHS/heavy metals in soils & polymers (EPA 6200 / ISO 13032), and essential minerals (Ca, Fe, Zn, P, K) in fortified foods & pharmaceuticals (USP <735>).",
  "descriptionAr": "مطياف الأشعة السينية الفلورية المنضدي (ED-XRF) الذي يثير ذرات العينة بأنبوب أشعة سينية ويفرز الفوتونات الفلورية المميزة لكل عنصر باستخدام كاشف السيليكون الانجرافي SDD المبرد بالبيلتيير دون أي هضم حمضي مسبق. يُعد الجهاز المعياري لتعيين الكبريت في الديزل والزيوت البترولية (ASTM D4294 / ISO 13032)، ورصد الرصاص والزرنيخ والكروم في التربة (EPA 6200)، والمعادن الغذائية والصيدلانية (USP <735>).",
  "workflowStepsEn": [
    "Prepare sample cup sealed cleanly with taut 3.6 µm Mylar or 4.0 µm Polypropylene X-ray transparent film.",
    "Load cup into the 12-position autosampler carousel; verify Helium purge flow if analyzing light elements (Na–Cl, Sulfur).",
    "Close radiation-interlocked leaded lid and initiate multi-filter excitation program (Low-Z, Mid-Z, High-Z tubes).",
    "Inspect deconvoluted energy spectrum (keV) and validate against certified reference oil/soil check standard."
  ],
  "workflowStepsAr": [
    "تجهيز كوب العينة وتغطيته بغشاء Mylar (3.6 µm) أو بولي بروبيلين (4.0 µm) مشدود تماماً خالٍ من التجاعيد.",
    "وضع الكوب في دوار العينات ذي 12 موضعاً وتفعيل غاز الهيليوم عند تحليل العناصر الخفيفة والكبريت.",
    "إغلاق الغطاء الرصاصي ذي القفل الأوتوماتيكي للأمان الإشعاعي وبدء برنامج الإثارة متعدد الفلاتر.",
    "مراجعة الطيف الطاقي (keV) والتحقق من النتيجة أمام مرجع معايرة معتمد للنفط أو التربة."
  ],
  "components": [
    {
      "id": "xrf_xray_tube",
      "nameEn": "Rh/Pd Micro-Focus X-Ray Tube & Beam Filters",
      "nameAr": "أنبوب الأشعة السينية وفلاتر التعديل الأولية",
      "subtitleEn": "5–50 kV excitation tube with automated secondary filters optimizing peak-to-background ratio.",
      "subtitleAr": "أنبوب إثارة 5–50 kV مع فلاتر آلية تحسن نسبة الإشارة إلى الخلفية لكل منطقة عنصرية.",
      "roleType": "core",
      "visualKey": "flow_cell",
      "descriptionEn": "Primary X-ray photons eject inner K- or L-shell electrons; outer-shell electrons drop in to fill the vacancy, emitting element-unique X-ray energies governed by Moseley’s Law.",
      "descriptionAr": "تُخرج الأشعة الأولية إلكترونات المدار الداخلي K أو L فتنتقل إلكترونات خارجية لسد الفراغ مطلقةً فوتوناً بطاقة فريدة لكل عنصر.",
      "technicalSpecs": {
        "excitation": "4 – 50 kV / Up to 50 W Air-Cooled",
        "elementRange": "Na (11) to U (92) Non-Destructive"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Inner-Shell Photoelectric Excitation",
          "titleAr": "الإثارة الكهروضوئية للمدارات الداخلية",
          "contentEn": "Primary X-ray photons eject inner K- or L-shell electrons; outer-shell electrons drop in to fill the vacancy, emitting element-unique X-ray energies governed by Moseley’s Law.",
          "contentAr": "تُخرج الأشعة الأولية إلكترونات المدار الداخلي K أو L فتنتقل إلكترونات خارجية لسد الفراغ مطلقةً فوتوناً بطاقة فريدة لكل عنصر."
        }
      ]
    },
    {
      "id": "xrf_sdd_detector",
      "nameEn": "Peltier-Cooled Silicon Drift Detector (SDD)",
      "nameAr": "كاشف السيليكون الانجرافي المبرد (SDD)",
      "subtitleEn": "Resolves adjacent elemental spectral lines (< 130 eV FWHM at Mn Kα) at ultra-high count rates.",
      "subtitleAr": "يفصل خطوط العناصر المتجاورة بدقة عالية (< 130 eV عند Mn Kα) دون تبريد بالنيتروجين السائل.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Modern thermoelectrically cooled SDD chips process > 250,000 counts/second cleanly without pile-up distortion, accurately quantifying trace sulfur down to ~2 mg/kg.",
      "descriptionAr": "تعالج شرائح SDD الحديثة مئات آلاف الفوتونات بالثانية بتبريد بيلتيير صلب فقط وبحساسية تصل إلى جزءين بالمليون للكبريت.",
      "technicalSpecs": {
        "resolution": "< 130 eV @ Mn Kα (5.9 keV)",
        "detectionLimit": "Low-ppm (e.g. < 2 ppm Sulfur)"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Liquid-Nitrogen-Free High Count Throughput",
          "titleAr": "فرز رقمي عالي السرعة بدون نيتروجين سائل",
          "contentEn": "Modern thermoelectrically cooled SDD chips process > 250,000 counts/second cleanly without pile-up distortion, accurately quantifying trace sulfur down to ~2 mg/kg.",
          "contentAr": "تعالج شرائح SDD الحديثة مئات آلاف الفوتونات بالثانية بتبريد بيلتيير صلب فقط وبحساسية تصل إلى جزءين بالمليون للكبريت."
        }
      ]
    },
    {
      "id": "xrf_helium_carousel",
      "nameEn": "12-Position Autosampler & Light-Element Helium Purge",
      "nameAr": "دوار 12 عينة وحجرة الكسح بغاز الهيليوم",
      "subtitleEn": "Displaces atmospheric air argon/nitrogen so soft Na, Mg, Al, Si, P, S X-rays reach the detector.",
      "subtitleAr": "يزيح الهواء الجوي بالهيليوم لمنع امتصاص الأشعة اللينة لعناصر Na–S.",
      "roleType": "core",
      "visualKey": "autosampler",
      "descriptionEn": "Atmospheric nitrogen and oxygen absorb > 80% of 2.31 keV Sulfur Kα X-rays; purging the optical gap with Helium boosts light-element sensitivity dramatically.",
      "descriptionAr": "يمتص الهواء أكثر من 80% من فوتونات الكبريت اللينة (2.31 keV)، لذا يضاعف الهيليوم حساسية التحليل أضعافاً.",
      "technicalSpecs": {
        "capacity": "12 × 32 mm / 40 mm XRF Sample Cups"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Air Attenuation vs Helium Window",
          "titleAr": "تفادي امتصاص الهواء لأشعة الكبريت والفوسفور",
          "contentEn": "Atmospheric nitrogen and oxygen absorb > 80% of 2.31 keV Sulfur Kα X-rays; purging the optical gap with Helium boosts light-element sensitivity dramatically.",
          "contentAr": "يمتص الهواء أكثر من 80% من فوتونات الكبريت اللينة (2.31 keV)، لذا يضاعف الهيليوم حساسية التحليل أضعافاً."
        }
      ]
    },
    {
      "id": "xrf_leaded_interlock",
      "nameEn": "Lead-Shielded Chamber & Dual Safety Interlocks",
      "nameAr": "حجرة التدريع الرصاصي وقواطع الأمان الإشعاعي",
      "subtitleEn": "Fail-safe twin micro-switches instantly cut X-ray high voltage if lid unlocks.",
      "subtitleAr": "قفل أمان مزدوج يقطع الجهد العالي عن الأنبوب فور فتح الغطاء مع مصباح تحذير.",
      "roleType": "core",
      "visualKey": "autosampler",
      "descriptionEn": "Complete lead-lined chassis enclosure maintains external surface radiation leakage strictly at ambient background levels (< 1 µSv/h).",
      "descriptionAr": "التدريع الكامل يحصر الإشعاع تماماً داخل الجهاز لتبقى القراءة الخارجية مساوية للخلفية الطبيعية.",
      "technicalSpecs": {
        "compliance": "ASTM D4294 / EPA 6200 / USP <735>",
        "leakage": "< 1 µSv/h Cabinet X-Ray Exempt"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Zero-Dose Cabinet Safety",
          "titleAr": "سلامة مشعّة معتمدة للعمل المخبري",
          "contentEn": "Complete lead-lined chassis enclosure maintains external surface radiation leakage strictly at ambient background levels (< 1 µSv/h).",
          "contentAr": "التدريع الكامل يحصر الإشعاع تماماً داخل الجهاز لتبقى القراءة الخارجية مساوية للخلفية الطبيعية."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_xf1",
      "x": 0.34,
      "y": 0.58,
      "componentId": "xrf_xray_tube",
      "labelEn": "X-Ray Source Tube",
      "labelAr": "أنبوب الأشعة السينية",
      "roleType": "core"
    },
    {
      "id": "hs_xf2",
      "x": 0.58,
      "y": 0.6,
      "componentId": "xrf_sdd_detector",
      "labelEn": "SDD Detector",
      "labelAr": "كاشف SDD المبرد",
      "roleType": "core"
    },
    {
      "id": "hs_xf3",
      "x": 0.48,
      "y": 0.44,
      "componentId": "xrf_helium_carousel",
      "labelEn": "Helium Sample Tray",
      "labelAr": "دوار العينات والهيليوم",
      "roleType": "core"
    },
    {
      "id": "hs_xf4",
      "x": 0.52,
      "y": 0.26,
      "componentId": "xrf_leaded_interlock",
      "labelEn": "Leaded Shield Hood",
      "labelAr": "الغطاء الرصاصي الآمن",
      "roleType": "core"
    }
  ]
};

export const BOMB_CALORIMETER_DATA: Instrument = {
  "id": "generic_bomb_calorimeter",
  "nameEn": "Isoperibol Oxygen Bomb Calorimeter (Gross Calorific Value)",
  "nameAr": "المسعر الحراري الأوكسجيني أيزوبيريبول (Bomb Calorimeter)",
  "techniqueEn": "Oxygen Bomb Calorimetry / ASTM D240 / ASTM D5865 / ISO 9831",
  "techniqueAr": "المسعر الحراري بالاحتراق الأوكسجيني (ASTM D240 / D5865 / ISO 9831 / Food kcal)",
  "taglineEn": "Measures gross heating value (HHV, MJ/kg or kcal/g) of petroleum fuels, coal, waste, and food/animal feed",
  "taglineAr": "تعيين القيمة الحرارية الكلية (MJ/kg أو kcal/g) لوقود الديزل والطيران والفحم، والسعرات الحرارية للأغذية والأعلاف",
  "descriptionEn": "An automated isoperibol oxygen bomb calorimeter determining Higher Heating Value (HHV) by completely combusting ~0.5–1.0 g sample inside a 30-bar pure oxygen pressure vessel submerged in 2000 g water. Measures petrochemical liquid fuel calorific value (ASTM D240), solid coal/RDF waste energy (ASTM D5865 / ISO 1716), and gross food/feed nutritional energy (ISO 9831 / AOAC).",
  "descriptionAr": "المسعر الحراري الأوكسجيني الآلي (Isoperibol Bomb Calorimeter) لقياس القيمة الحرارية العظمى (HHV) عبر الحرق التام للعينة داخل قنبلـة ضغط من سبائك مقاومة مملوءة بـ 30 بار أكسجين نقي ومغمورة في دلو مائي سعته 2000 غرام. معياري لفحص القيمة الحرارية للوقود والزيوت النفطية (ASTM D240) والفحم (ASTM D5865) والسعرات الحرارية للأغذية والأعلاف (ISO 9831).",
  "workflowStepsEn": [
    "Determine calorimeter energy equivalent W_cal using certified NIST Benzoic Acid pellets (26.454 MJ/kg).",
    "Weigh 0.5–1.0 g oil/food/fuel into combustion crucible; thread fuse wire just above (touching solid/capsule) without touching cup.",
    "Seal bomb head, charge slowly with 3.0 MPa (30 bar) Oxygen, submerge in exact 2000.0 g water bucket inside jacket.",
    "Initiate ignition; system logs pre-, firing-, and post-period ΔT curves and prints acid/fuse-corrected HHV."
  ],
  "workflowStepsAr": [
    "معايرة المكافئ الحراري للمسعر W_cal بحرق أقراص حمض البنزويك القياسي (26.454 MJ/kg).",
    "وزن 0.5–1.0 غ من العينة داخل البوتقة وتمرير سلك الإشعال القريب منها دون ملامسة المعدن.",
    "إحكام إغلاق رأس القنبلة وتعبئتها تدريجياً بالأكسجين حتى 30 بار ثم غمرها في 2000.0 غ ماء.",
    "بدء الإشعال الآلي؛ يراقب الحساس تغير ΔT ويطبق تصحيحات الحمض والسلك لإصدار القيمة الحرارية HHV."
  ],
  "components": [
    {
      "id": "bomb_pressure_vessel",
      "nameEn": "316Ti / Hastelloy Oxygen Combustion Bomb (30 bar)",
      "nameAr": "قنبلة الاحتراق الأوكسجيني عالية الضغط (30 bar)",
      "subtitleEn": "340 mL high-pressure alloy vessel tested hydrostatically to 21 MPa containing rapid 30-bar combustion.",
      "subtitleAr": "وعاء ضغط من سبيكة مقاومة للأحماض يتحمل احتراق الأكسجين المضغوط وحرارة التفاعل.",
      "roleType": "core",
      "visualKey": "column_oven",
      "descriptionEn": "High-pressure pure oxygen ensures instantaneous stoichiometric conversion of carbon to CO2 and hydrogen to liquid water inside the crucible, capturing full latent heat.",
      "descriptionAr": "يضمن الأكسجين المضغوط احتراقاً لحظياً وكاملاً للكربون والهيدروجين دون تكون سخام كربوني.",
      "technicalSpecs": {
        "operatingPressure": "3.0 MPa (30 atm / 435 psi O₂)",
        "bombVolume": "340 mL Screw-Ring / Bayonet"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Complete Adiabatic/Isoperibol Oxidation",
          "titleAr": "أكسدة كاملة تحت ضغط 30 بار",
          "contentEn": "High-pressure pure oxygen ensures instantaneous stoichiometric conversion of carbon to CO2 and hydrogen to liquid water inside the crucible, capturing full latent heat.",
          "contentAr": "يضمن الأكسجين المضغوط احتراقاً لحظياً وكاملاً للكربون والهيدروجين دون تكون سخام كربوني."
        }
      ]
    },
    {
      "id": "bomb_isoperibol_jacket",
      "nameEn": "Water-Jacketed Isoperibol Bucket & Circulator",
      "nameAr": "دلو المسعر وغطاء الماء الحراري الثابت (Isoperibol)",
      "subtitleEn": "Constant-temperature outer water jacket enabling Regnault-Pfaundler heat-exchange correction.",
      "subtitleAr": "قميص مائي خارجي مثبت الحرارة يسمح بتصحيح التبادل الحراري مع المحيط بدقة.",
      "roleType": "core",
      "visualKey": "column_oven",
      "descriptionEn": "Precision volumetric or gravimetric bucket dosing ensures identical thermal mass (2000.0 ± 0.1 g water) across every combustion determination.",
      "descriptionAr": "تضمن دقة تعبئة ماء الدلو ثبات السعة الحرارية الكلية في كل تجربة احتراق.",
      "technicalSpecs": {
        "repeatability": "≤ 0.1% RSD on Benzoic Acid"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Automated Bucket Filling & Draining",
          "titleAr": "تعبئة الدلو الأوتوماتيكية المستقرة",
          "contentEn": "Precision volumetric or gravimetric bucket dosing ensures identical thermal mass (2000.0 ± 0.1 g water) across every combustion determination.",
          "contentAr": "تضمن دقة تعبئة ماء الدلو ثبات السعة الحرارية الكلية في كل تجربة احتراق."
        }
      ]
    },
    {
      "id": "bomb_pt100_probe",
      "nameEn": "0.0001 °C Precision Thermistor Temperature Probe",
      "nameAr": "حساس الحرارة فائق الدقة (0.0001 °C)",
      "subtitleEn": "Tracks bucket ΔT rise (~2–3 °C) to ten-thousandths of a degree for ±0.1% calorimetric repeatability.",
      "subtitleAr": "يقيس ارتفاع حرارة الماء ΔT بدقة واحد من عشرة آلاف من الدرجة المئوية.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Nitric/sulfuric acid titration of bomb washings and residual fuse-wire heat corrections are deducted automatically from total observed ΔT · W_cal.",
      "descriptionAr": "تُخصم حرارة احتراق السلك وحرارة تشكل أحماض الآزوت والكبريتيك للحصول على القيمة الصافية بدقة معيارية.",
      "technicalSpecs": {
        "resolution": "0.0001 °C (0.1 mK)"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Acid & Fuse Thermochemical Corrections",
          "titleAr": "تصحيح حرارة سلك الإشعال والأحماض المتكونة",
          "contentEn": "Nitric/sulfuric acid titration of bomb washings and residual fuse-wire heat corrections are deducted automatically from total observed ΔT · W_cal.",
          "contentAr": "تُخصم حرارة احتراق السلك وحرارة تشكل أحماض الآزوت والكبريتيك للحصول على القيمة الصافية بدقة معيارية."
        }
      ]
    },
    {
      "id": "bomb_ignition_o2",
      "nameEn": "Automated 30-bar O2 Filling & Ignition Controller",
      "nameAr": "منظومة التعبئة الآلية بالأكسجين ووحدة الإشعال",
      "subtitleEn": "Controlled ramp-rate oxygen charging prevents sample powder blow-out prior to firing.",
      "subtitleAr": "تعبئة متدرجة الضغط للأكسجين تمنع تطاير المسحوق من البوتقة قبل الإشعال.",
      "roleType": "core",
      "visualKey": "column_oven",
      "descriptionEn": "Never exceed maximum energy charge (~40 kJ / ~1.0 g sample); gelatin capsules are used cleanly to encapsulate volatile light fuels like gasoline or kerosene.",
      "descriptionAr": "تُحفظ السوائل الطيارة كالبنزين داخل كبسولات جيلاتينية معلومة القيمة الحرارية وتُطرح قيمتها من النتيجة.",
      "technicalSpecs": {
        "compliance": "ASTM D240 / ASTM D5865 / ISO 9831 / ISO 1716"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Calorimetric Explosive Containment Safety",
          "titleAr": "أمان الحرق والوقود المتفجر",
          "contentEn": "Never exceed maximum energy charge (~40 kJ / ~1.0 g sample); gelatin capsules are used cleanly to encapsulate volatile light fuels like gasoline or kerosene.",
          "contentAr": "تُحفظ السوائل الطيارة كالبنزين داخل كبسولات جيلاتينية معلومة القيمة الحرارية وتُطرح قيمتها من النتيجة."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_bc1",
      "x": 0.34,
      "y": 0.44,
      "componentId": "bomb_pressure_vessel",
      "labelEn": "Combustion Bomb",
      "labelAr": "قنبلة الاحتراق",
      "roleType": "core"
    },
    {
      "id": "hs_bc2",
      "x": 0.54,
      "y": 0.56,
      "componentId": "bomb_isoperibol_jacket",
      "labelEn": "Isoperibol Jacket",
      "labelAr": "الحوض الحراري",
      "roleType": "core"
    },
    {
      "id": "hs_bc3",
      "x": 0.54,
      "y": 0.32,
      "componentId": "bomb_pt100_probe",
      "labelEn": "0.0001°C Probe",
      "labelAr": "مسبار الحرارة الدقيق",
      "roleType": "core"
    },
    {
      "id": "hs_bc4",
      "x": 0.78,
      "y": 0.52,
      "componentId": "bomb_ignition_o2",
      "labelEn": "O2 & Ignition Unit",
      "labelAr": "التعبئة والإشعال",
      "roleType": "core"
    }
  ]
};

export const FLASH_POINT_TESTER_DATA: Instrument = {
  "id": "generic_flash_point_tester",
  "nameEn": "Automated Pensky-Martens Closed-Cup Flash Point Tester",
  "nameAr": "جهاز قياس نقطة الوميض بالكأس المغلق الآلي (Pensky-Martens ASTM D93)",
  "techniqueEn": "Pensky-Martens Closed Cup / ASTM D93 / ISO 2719 / EP 2.2.4",
  "techniqueAr": "قياس نقطة الوميض بالكأس المغلق (ASTM D93 / ISO 2719 / EP 2.2.4)",
  "taglineEn": "Determines lowest ignition flash temperature (to 400 °C) for fuels, lube oils, pharma solvents, & edible oils",
  "taglineAr": "تحديد أدنى درجة حرارة وميض واشتعال للمذيبات الصيدلانية، الديزل، زيوت التشحيم، والأغذية الدهنية بدقة معيارية",
  "descriptionEn": "An automated Pensky-Martens closed-cup flash point analyzer operating up to 400 °C under programmable heating ramps (5–6 °C/min Method A; 1.0–1.5 °C/min Method B) with standardized twin-paddle stirring, dual electric/gas ignition source, ionization flash ring detector, and built-in barometric pressure compensation to 101.3 kPa per ASTM D93, ISO 2719, and EP 2.2.4.",
  "descriptionAr": "جهاز قياس نقطة الوميض بالكأس المغلق (Pensky-Martens Closed-Cup) يعمل حتى 400 °C بمعدلات تسخين قياسية (5–6 °C/min للطريقة A أو 1–1.5 °C/min للطريقة B) مع خلاط ذي شفرتين وإشعال مزدوج (شعلة غاز أو سلك كهربائي)، وكاشف وميض أيوني مع تصحيح آلي للضغط الجوي وفق ASTM D93 و ISO 2719 و EP 2.2.4 لتقييم سلامة الوقود والمذيبات والمستخلصات الزيتية.",
  "workflowStepsEn": [
    "Fill clean dry brass cup exactly to internal etched fill line (~75 mL) with chilled or ambient liquid fuel/solvent.",
    "Mount cover assembly with synchronized stirrer, shutter gate, igniter arm, and Pt100 sample probe.",
    "Select ASTM D93 Procedure A (5.5 °C/min, 90–110 RPM) or Procedure B (1.3 °C/min, 250 RPM viscous oils).",
    "At each 1 °C or 2 °C interval, shutter opens and dips igniter; record barometric-corrected flash point temperature."
  ],
  "workflowStepsAr": [
    "تعبئة الكأس النحاسي النظيف الجاف بالعينة حتى علامة الملء المحفورة بدقة (~75 مل).",
    "تركيب وحدة الغطاء المجهزة بالخلاط، البوابة المنزلقة، ذراع الإشعال، ومسبار حرارة العينة Pt100.",
    "اختيار الطريقة القياسية A (تسخين 5.5 °C/min للمذيبات والوقود) أو B للزيوت اللزجة (1.3 °C/min).",
    "عند كل فاصل حراري يفتح الغطاء وينخفض المشعل لثانية واحدة حتى رصد الوميض وتصحيحه بالضغط الجوي."
  ],
  "components": [
    {
      "id": "fp_brass_cup",
      "nameEn": "ASTM D93 Brass Test Cup & Twin-Blade Stirrer",
      "nameAr": "كأس القياس النحاسي وخلاط الشفرتين القياسي",
      "subtitleEn": "Exact ~75 mL enclosed geometry sustaining equilibrium vapor-air mixture at controlled ramp.",
      "subtitleAr": "كأس نحاسي بأبعاد قياسية يمزج البخار بالسائل بانتظام تام تحت الغطاء المغلق.",
      "roleType": "core",
      "visualKey": "column_oven",
      "descriptionEn": "Keeping the sliding shutter tightly closed between discrete dips traps volatile hydrocarbons evenly, revealing dangerous trace gasoline contamination in diesel fuel (< 1% contamination drops flash point sharply).",
      "descriptionAr": "يحفظ الغطاء المنزلق المغلق الأبخرة المتطايرة داخل الكأس، مما يكشف فوراً أي تلوث للديزل بنسبة 1% من البنزين.",
      "technicalSpecs": {
        "tempRange": "Ambient / Sub-Ambient to 405 °C",
        "stirSpeed": "90–120 rpm (Proc A) | 250 rpm (Proc B)"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Equilibrium Vapor-Air Ratio Under Closed Shutter",
          "titleAr": "تحقيق توازن البخار والهواء داخل الكأس",
          "contentEn": "Keeping the sliding shutter tightly closed between discrete dips traps volatile hydrocarbons evenly, revealing dangerous trace gasoline contamination in diesel fuel (< 1% contamination drops flash point sharply).",
          "contentAr": "يحفظ الغطاء المنزلق المغلق الأبخرة المتطايرة داخل الكأس، مما يكشف فوراً أي تلوث للديزل بنسبة 1% من البنزين."
        }
      ]
    },
    {
      "id": "fp_igniter",
      "nameEn": "Dual Electric Hot-Wire & Pilot Gas Igniter Arm",
      "nameAr": "ذراع الإشعال المزدوج (كهربائي وغازي)",
      "subtitleEn": "Precision dip actuator dipping test flame or 4 mm hot-wire coil cleanly for 1.0 second.",
      "subtitleAr": "آلية غمس متزامنة تنزل المشعل لثانية واحدة فقط عند فتح بوابة الكأس.",
      "roleType": "core",
      "visualKey": "column_oven",
      "descriptionEn": "Electric hot-wire coils provide constant ignition energy without needing laboratory gas plumbing, while pilot-gas mode conforms strictly to classic ASTM D93 reference arbitration.",
      "descriptionAr": "يعمل السلك الكهربائي المتوهج دون حاجة لأسطوانة غاز، بينما تستخدم شعلة الغاز المرجعية للتحكيم القياسي.",
      "technicalSpecs": {
        "dipSchedule": "Every 1 °C (≤ 110 °C) / 2 °C (> 110 °C)"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Gas vs Electric Ignition Precision",
          "titleAr": "الاختيار بين الشرارة الكهربائية وشعلة الغاز",
          "contentEn": "Electric hot-wire coils provide constant ignition energy without needing laboratory gas plumbing, while pilot-gas mode conforms strictly to classic ASTM D93 reference arbitration.",
          "contentAr": "يعمل السلك الكهربائي المتوهج دون حاجة لأسطوانة غاز، بينما تستخدم شعلة الغاز المرجعية للتحكيم القياسي."
        }
      ]
    },
    {
      "id": "fp_ionization_sensor",
      "nameEn": "Ionization-Ring Flash Detector & MEMS Barometer",
      "nameAr": "حلقة كشف الوميض الأيونية ومستشعر الضغط الجوي",
      "subtitleEn": "Detects ionized flame flash front in milliseconds and corrects T_obs to 101.3 kPa automatically.",
      "subtitleAr": "تلتقط تأين موجة الوميض فور حدوثها مع تصحيح فوري لنقطة الوميض عند 101.3 kPa.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Lower atmospheric pressure at high elevation reduces the temperature required for solvent vapor pressure to reach lower flammable limit, corrected via +0.25·(101.3 − P).",
      "descriptionAr": "في المرتفعات ذات الضغط المنخفض تتبخر السوائل عند حرارة أقل؛ لذا يضاف تصحيح الضغط تلقائياً للعودة للضغط القياسي 101.3 kPa.",
      "technicalSpecs": {
        "accuracy": "±0.5 °C Repeatability"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "Why Barometric Correction Is Required",
          "titleAr": "تصحيح الضغط الجوي الدستوري ASTM D93",
          "contentEn": "Lower atmospheric pressure at high elevation reduces the temperature required for solvent vapor pressure to reach lower flammable limit, corrected via +0.25·(101.3 − P).",
          "contentAr": "في المرتفعات ذات الضغط المنخفض تتبخر السوائل عند حرارة أقل؛ لذا يضاف تصحيح الضغط تلقائياً للعودة للضغط القياسي 101.3 kPa."
        }
      ]
    },
    {
      "id": "fp_fire_suppression",
      "nameEn": "Automated Inert Gas Fire Suppression & Cooling Fan",
      "nameAr": "نظام إخماد الحريق الآلي بالغاز الخامل والتبريد السريع",
      "subtitleEn": "Covers cup and triggers CO2/N2 purge if continuous combustion persists past flash ignition.",
      "subtitleAr": "يغلق البوابة ويطلق غازاً خاملاً فورياً عند استمرار الاشتعال مع مروحة تبريد سريعة.",
      "roleType": "core",
      "visualKey": "detector",
      "descriptionEn": "Flash point determines whether solvents, extracts, and fuels fall into GHS Flammable Category 1 (< 23 °C, BP ≤ 35 °C), Category 2 (< 23 °C), or Category 3 (23–60 °C).",
      "descriptionAr": "يحدد الجهاز تصنيف المواد الكيميائية القابلة للاشتعال للشحن والتخزين الآمن في المستودعات.",
      "technicalSpecs": {
        "compliance": "ASTM D93 / ISO 2719 / EP 2.2.4 / UN GHS"
      },
      "informationSections": [
        {
          "id": "definition",
          "titleEn": "UN GHS & HazMat Transport Classification",
          "titleAr": "تصنيف خطورة النقل الكيميائي والصيدلاني",
          "contentEn": "Flash point determines whether solvents, extracts, and fuels fall into GHS Flammable Category 1 (< 23 °C, BP ≤ 35 °C), Category 2 (< 23 °C), or Category 3 (23–60 °C).",
          "contentAr": "يحدد الجهاز تصنيف المواد الكيميائية القابلة للاشتعال للشحن والتخزين الآمن في المستودعات."
        }
      ]
    }
  ],
  "structuralHotspots": [
    {
      "id": "hs_fp1",
      "x": 0.44,
      "y": 0.52,
      "componentId": "fp_brass_cup",
      "labelEn": "Brass Test Cup",
      "labelAr": "كأس القياس النحاسي",
      "roleType": "core"
    },
    {
      "id": "hs_fp2",
      "x": 0.52,
      "y": 0.32,
      "componentId": "fp_igniter",
      "labelEn": "Dip Igniter Arm",
      "labelAr": "ذراع الإشعال",
      "roleType": "core"
    },
    {
      "id": "hs_fp3",
      "x": 0.6,
      "y": 0.44,
      "componentId": "fp_ionization_sensor",
      "labelEn": "Ionization Detector",
      "labelAr": "كاشف التأين",
      "roleType": "core"
    },
    {
      "id": "hs_fp4",
      "x": 0.34,
      "y": 0.36,
      "componentId": "fp_fire_suppression",
      "labelEn": "Fire Suppression Ring",
      "labelAr": "طوق الإخماد الآمن",
      "roleType": "core"
    }
  ]
};

export const MULTI_INDUSTRY_EXTRA_INSTRUMENTS: Instrument[] = [
  WATER_ACTIVITY_METER_DATA,
  CAPILLARY_VISCOMETER_DATA,
  OSMOMETER_DATA,
  POWDER_FLOW_TESTER_DATA,
  HELIUM_PYCNOMETER_DATA,
  SUBVISIBLE_PARTICLE_COUNTER_DATA,
  TORQUE_SEAL_TESTER_DATA,
  SOXLET_FAT_EXTRACTOR_DATA,
  TURBIDITY_METER_DATA,
  XRF_ANALYZER_DATA,
  BOMB_CALORIMETER_DATA,
  FLASH_POINT_TESTER_DATA,
];
