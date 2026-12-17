import { Instrument } from '../types/models';

export const GENERIC_IC_DATA: Instrument = {
  id: 'generic_ic',
  nameEn: 'Ion Chromatography System (IC / HPIC)',
  nameAr: 'نظام كروماتوغرافيا الأيونات (IC / HPIC)',
  techniqueEn: 'Ion Chromatography with Suppressed Conductivity (HPIC / IC)',
  techniqueAr: 'كروماتوغرافيا التبادل الأيوني مع التخميد الكهربائي للناقلية (IC)',
  taglineEn: 'Ultratrace electrolytic quantification of inorganic anions, cations, and polar organic ions.',
  taglineAr: 'تحليل كمي فائق الدقة للأنيونات والكاتيونات غير العضوية والأيونات العضوية القطبية.',
  descriptionEn:
    'Ion Chromatography (IC / High-Pressure Ion Chromatography HPIC) is a specialized liquid separation technique that discriminates and quantifies ionic species (inorganic anions, inorganic cations, transition metals, organic acids, and amines) in complex matrices down to sub-ppb (parts-per-billion) levels. Utilizing non-metallic inert PEEK fluidics, electrolytic reagent-free eluent generation (RFIC), high-capacity ion-exchange resin columns, continuous electrolytic membrane suppression (ERS), and high-precision thermostatted conductivity detection, IC eliminates chemical background conductivity while amplifying target ionic signals.',
  descriptionAr:
    'كروماتوغرافيا الأيونات (IC / HPIC) هي تقنية كروماتوغرافية سائلة متطورة مخصصة لفصل والتعرف على وتعيين تراكيز الأنواع الشاردية (الأنيونات غير العضوية كالكلوريد والنترات والفوسفات، والكاتيونات كالصوديوم والبوتاسيوم والكالسيوم، والأحماض العضوية والأمينات) حتى مستويات أثرية فائقة الصغر (أجزاء في البليون ppb). يعتمد النظام على مسار هيدروليكي خامل بالكامل وخالٍ من المعادن مصنوع من مادة PEEK، مع وحدة توليد إلكتروليتي للمحلول الشاردي (RFIC)، وأعمدة تبادل أيوني ذات قدرة فصل فائقة، ومخمّد أيوني غشائي إلكتروليتي مستمر (ERS) لتصفير ناقلية الطور المتحرك ومضاعفة إشارة العينة، وكاشف ناقلية كهربائية رقمي محمي حرارياً.',
  workflowStepsEn: [
    'Ultra-Pure Deionized Water Supply & Inert Nitrogen Blanket (CO2 Scrubbing)',
    'Reagent-Free Electrolytic Eluent Generation (RFIC / KOH or MSA Cartridges)',
    'High-Pressure Inert Metal-Free Dual Piston PEEK Pump Delivery',
    'Robotic Autosampler & Inert Non-Metallic 6-Port PEEK Injection Valve',
    'Ion-Exchange Guard Column & Trap Column Filtration',
    'Analytical Polymer Ion-Exchange Separation Column (Thermostatted Oven)',
    'Continuous Electrolytic Membrane Suppression (ERS / Background Suppression)',
    'Carbonate Removal Device (CRD / Membrane Degassing of H2CO3)',
    'Thermostatted Micro-Volume Digital Conductivity Detector Cell',
    'Suppressor Water Electrolysis Recycle Line & Effluent Disposal',
    'Chromatography Data System (CDS) Multi-Ion Peak Integration & Ion Balance'
  ],
  workflowStepsAr: [
    'إمداد ماء فائق النقاوة وخزان محمي بضغط غاز النيتروجين الخامل لمنع امتصاص ثاني أكسيد الكربون الجوي',
    'التوليد الإلكتروليتي الآلي للمحلول الشاردي الخالي من الكواشف (RFIC - خراطيش KOH أو MSA)',
    'مضخة مكبسية مزدوجة عالية الضغط خالية تماماً من المعادن ومصنوعة من PEEK الخامل',
    'الحاقن الآلي للعينات وصمام الحقن الدوار سداسي المنافذ المصنوع من مادة PEEK الخاملة',
    'عمود الحماية وعمود مصيدة الشوائب الكاتيونية والأنيونية (Guard & Trap Column)',
    'عمود الفصل الأيوني التحليلي داخل حجرة الفرن الحراري المبرمج (Ion-Exchange Column)',
    'المخمّد الغشائي الإلكتروليتي المستمر (ERS) لتصفير ناقلية الخلفية ومضاعفة إشارة العينة',
    'وحدة إزالة الكربونات الغشائية (CRD) للتخلص من حمض الكربونيك المتولد وتحقيق خط أساس فائق الثبات',
    'خلية كاشف الناقلية الكهربائية الميكرونية المحمية حرارياً بدقة ±0.001 درجة مئوية',
    'خط تدوير ماء التحليل الإلكتروليتي لغسيل المخمّد وتصريف الفاقد',
    'محطة معالجة البيانات وتكامل القمم الأيونية وحساب التوازن الشاردي (Ion Balance)'
  ],
  structuralHotspots: [
    {
      id: 'spot_ic_eluent_reservoir',
      componentId: 'ic_eluent_reservoir',
      labelEn: 'Eluent Reservoir & N2 Blanket',
      labelAr: 'خزان المحلول الشاردي مع ضغط النيتروجين',
      roleType: 'core',
      x: 0.18,
      y: 0.12,
    },
    {
      id: 'spot_eluent_generator',
      componentId: 'eluent_generator',
      labelEn: 'Electrolytic Eluent Generator (RFIC)',
      labelAr: 'وحدة التوليد الإلكتروليتي للمحلول RFIC',
      roleType: 'core',
      x: 0.38,
      y: 0.15,
    },
    {
      id: 'spot_peek_pump',
      componentId: 'peek_pump',
      labelEn: 'Metal-Free PEEK Dual Piston Pump',
      labelAr: 'مضخة PEEK الخالية تماماً من المعادن',
      roleType: 'core',
      x: 0.22,
      y: 0.38,
    },
    {
      id: 'spot_ic_autosampler',
      componentId: 'ic_autosampler',
      labelEn: 'Inert Autosampler & PEEK Valve',
      labelAr: 'حاقن العينات الأيوني وصمام PEEK',
      roleType: 'optional_config',
      x: 0.44,
      y: 0.38,
    },
    {
      id: 'spot_guard_column',
      componentId: 'guard_column',
      labelEn: 'Ion Guard & Trap Column',
      labelAr: 'عمود الحماية ومصيدة الشوائب الأيونية',
      roleType: 'optional_config',
      x: 0.62,
      y: 0.28,
    },
    {
      id: 'spot_ic_column',
      componentId: 'ic_column',
      labelEn: 'Ion-Exchange Analytical Column',
      labelAr: 'عمود التبادل الأيوني التحليلي',
      roleType: 'core',
      x: 0.62,
      y: 0.48,
    },
    {
      id: 'spot_ic_suppressor',
      componentId: 'ic_suppressor',
      labelEn: 'Electrolytic Membrane Suppressor (ERS)',
      labelAr: 'المخمّد الأيوني الإلكتروليتي المستمر',
      roleType: 'core',
      x: 0.78,
      y: 0.35,
    },
    {
      id: 'spot_carbonate_removal',
      componentId: 'carbonate_removal',
      labelEn: 'Carbonate Removal Device (CRD)',
      labelAr: 'وحدة إزالة الكربونات الغشائية CRD',
      roleType: 'optional_config',
      x: 0.78,
      y: 0.52,
    },
    {
      id: 'spot_conductivity_detector',
      componentId: 'conductivity_detector',
      labelEn: 'Digital Conductivity Cell',
      labelAr: 'كاشف الناقلية الكهربائية الرقمي',
      roleType: 'core',
      x: 0.90,
      y: 0.35,
    },
    {
      id: 'spot_ic_waste_recycle',
      componentId: 'ic_waste_recycle',
      labelEn: 'Suppressor Recycle & Waste Line',
      labelAr: 'خط تدوير ماء التخميد والتصريف',
      roleType: 'core',
      x: 0.90,
      y: 0.68,
    },
    {
      id: 'spot_ic_workstation',
      componentId: 'ic_workstation',
      labelEn: 'Ion Chromatography Data Station (CDS)',
      labelAr: 'محطة معالجة البيانات وتكامل القمم الأيونية',
      roleType: 'core',
      x: 0.45,
      y: 0.78,
    },
  ],
  components: [
    // 1. ELUENT RESERVOIR & N2 BLANKET
    {
      id: 'ic_eluent_reservoir',
      nameEn: 'Eluent Reservoirs & Nitrogen Inert Blanket',
      nameAr: 'خزانات المحلول الشاردي مع ضغط النيتروجين الخامل',
      subtitleEn: 'High-purity polypropylene containers with positive N2 pressure to exclude ambient CO2',
      subtitleAr: 'أوعية بولي بروبيلين فائقة النقاوة مع ضغط نيتروجين إيجابي لعزل ثاني أكسيد الكربون الجوي',
      roleType: 'core',
      visualKey: 'ic_eluent_reservoir',
      mechanicalAnimation: true,
      descriptionEn:
        'Ion Chromatography relies on strictly metal-free high-density polypropylene or Teflon bottles containing high-purity ASTM Type 1 (18.2 MOhm·cm) deionized water. A low-pressure positive blanket of high-purity Nitrogen gas (3–5 psi) is maintained over the liquid headspace to seal out atmospheric carbon dioxide (CO2). If dissolved in water, CO2 forms carbonic acid (H2CO3) and bicarbonate (HCO3-), causing major baseline conductivity drift, phantom peaks, and compromised anion quantitation.',
      descriptionAr:
        'تعتمد كروماتوغرافيا الأيونات على عبوات بولي بروبيلين أو تفلون خالية تماماً من المعادن والشوائب الشاردية، تحتوي على ماء منزوع الأيونات فائق النقاوة (ASTM Type 1 بمقاومة 18.2 ميغا أوم·سم). يُغذى الحيز العلوي للعبوة بغاز نيتروجين خامل بضغط إيجابي منخفض (3-5 رطل/بوصة²) لعزل العبوة عن الهواء الجوي ومنع ذوبان غاز ثاني أكسيد الكربون (CO2). ذوبان CO2 يؤدي لتشكل حمض الكربونيك وبيكربونات ترفع ناقلية خط الأساس وتخلق قمم شوائب متداخلة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Scientific Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Inert Eluent Storage & Carbonate Exclusion',
          titleAr: 'حفظ الطور المتحرك الشاردي وعزل الكربونات الجوية',
          briefEn: 'Pure water reservoir pressurized with inert N2 to prevent atmospheric carbonic acid generation.',
          briefAr: 'خزان ماء نقي مضغوط بالنيتروجين الخامل لمنع تشكل حمض الكربونيك الناجم عن امتصاص الهواء.',
          explanationEn:
            'In Ion Chromatography, background baseline conductivities are measured in microSiemens per centimeter (µS/cm) or nanoSiemens. Even trace absorption of atmospheric CO2 into deionized water rapidly produces bicarbonate anions (HCO3-), leading to variable elution times, elevated background noise, and severe calibration curvature in trace anion analysis. High-purity polypropylene (PP) bottles eliminate metal cation leaching (Na+, K+, Fe2+) associated with soda-lime glass containers.',
          explanationAr:
            'في كروماتوغرافيا الأيونات، تقاس ناقلية خط الأساس بوحدات الميكروسيمنز/سم (µS/cm) أو النانوسيمنز. إن أي ذوبان ضئيل لغاز CO2 الجوي في الماء النقي يولد أيونات البيكربونات (HCO3-) بسرعة فائقة، مسبباً تذبذب أزمنة الاحتفاظ، وارتفاع ضوضاء خط الأساس، وتشوه منحنيات المعايرة. كما أن استخدام أوعية البولي بروبيلين الخاملة يحمي النظام من ارتشاح الكاتيونات المعدنية مثل الصوديوم والبوتاسيوم والحديد التي ترتشح من الزجاج العادي.',
          bulletPointsEn: [
            'Water Specification: ASTM Type I Reagent Grade (> 18.2 MΩ·cm resistivity, TOC < 5 ppb).',
            'Positive N2 Blanket: 20–35 kPa (3–5 psi) prevents atmospheric ingress and aids pump priming.',
            'Metal-Free Wetted Parts: Hydrophobic polypropylene, PVDF, and virgin PTFE bottle caps.',
            'Gas Scrubber Option: Inline Ascarite / NaOH trap can be used when cylinder N2 is unavailable.'
          ],
          bulletPointsAr: [
            'مواصفة الماء المطلوبة: ماء نقي بدرجة ASTM Type I (مقاومة نوعية > 18.2 MΩ·cm ومحتوى كربون عضوي TOC < 5 ppb).',
            'ضغط النيتروجين الإيجابي: 3 إلى 5 psi يمنع تسرب الهواء ويساعد على سحب السائل للمضخة بسلاسة.',
            'خامات خالية من المعادن: بولي بروبيلين، بوليمير PVDF، وأغطية تفلون PTFE معقمة ونقية.',
            'مصيدة CO2 الكيميائية: يمكن استخدام مصيدة هيدروكسيد الصوديوم في حال عدم توفر اسطوانة نيتروجين.'
          ],
          sources: ['EPA Method 300.0 (Determination of Inorganic Anions by IC)', 'Standard Methods for the Examination of Water and Wastewater 4110B']
        },
        {
          id: 'function',
          labelEn: 'Headspace Control',
          labelAr: 'الوظيفة والتحكم بالحيز العلوي',
          iconName: 'Activity',
          titleEn: 'Atmospheric Gas Isolation & Continuous Degassing',
          titleAr: 'عزل الغازات الجوية وتفريغ الفقاعات المستمر',
          briefEn: 'Provides stable bubble-free deionized water feed to the high-pressure pump and RFIC cartridge.',
          briefAr: 'يوفر إمداداً ثابتاً وخالياً من الفقاعات الدقيقة لمضخة PEEK ووحدة التوليد الإلكتروليتي.',
          explanationEn:
            'The reservoir system features an inlet gas regulator, a sub-micron hydrophobic vent relief valve, and high-purity PEEK liquid suction lines fitted with 10 µm titanium/porous polymer sinker frits. The continuous nitrogen purge also displaces dissolved oxygen, mitigating oxidative degradation of sensitive suppressor membranes.',
          explanationAr:
            'يتضمن نظام الخزان منظماً دقيقاً لضغط الغاز، وصمام أمان بفلتر ميكروني مانع للرطوبة، وخطوط سحب سائل مصنوعة من PEEK الخامل مزودة بفلتر غاطس مسامي بوليميري بحجم 10 ميكرون. كما يزيح تدفق النيتروجين المستمر الأكسجين الذائب، مما يحمي أغشية التخميد الأيونية الحساسة من الأكسدة المبكرة.',
          bulletPointsEn: [
            'Sub-micron sintered porous polyethylene suction filter prevents particulate entry.',
            'Gas manifold distributes equal N2 pressure across up to four eluent bottles.',
            'Minimizes dissolved oxygen and dissolved carbonic acid to near zero levels.'
          ],
          bulletPointsAr: [
            'فلتر غاطس بولي إيثيلين مسامي يمنع دخول أي جسيمات مجهرية للمضخة.',
            'موزع غاز يوزع ضغط النيتروجين بالتساوي على قوارير المحاليل الشاردية المختلفة.',
            'يخفض تركيز الأكسجين وثاني أكسيد الكربون الذائب إلى مستويات شبه معدومة.'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting Matrix',
          labelAr: 'جدول استكشاف الأعطال',
          iconName: 'AlertCircle',
          titleEn: 'Eluent Contamination & Pressure Drop Diagnostics',
          titleAr: 'تشخيص تلوث المحلول الشاردي وهبوط ضغط الخزان',
          briefEn: 'Root causes and rapid fixes for carbonate baseline drift and microbial contamination.',
          briefAr: 'الأسباب الجذرية وحلول تذبذب خط الأساس وتلوث خزانات المياه الشاردية.',
          explanationEn:
            'Poor water quality is the number one cause of failed analytical runs in ion chromatography. Stagnant deionized water rapidly grows bacteria that release acetate and formate, which co-elute with fluoride and chloride.',
          explanationAr:
            'يعد انخفاض جودة الماء منزوع الأيونات السبب الأول لفشل التحاليل الشاردية. الماء الراكد يربي بكتيريا مجهرية تفرز شوائب عضوية مثل الخلات والفورمات التي تتداخل مع قمم الفلوريد والكلوريد.',
          troubleshooting: [
            {
              problem: 'High background conductivity and rising baseline slope during gradient',
              problemAr: 'ارتفاع ناقلية خط الأساس وانحدار غير طبيعي أثناء التدرج الشاردي',
              possibleCauses: [
                'Atmospheric CO2 dissolution due to depleted or disconnected N2 blanket',
                'Exhausted water purification polishing cartridge (resistivity < 18.2 MOhm·cm)',
                'Leaching of metal ions from glass bottles or contaminated reservoir caps'
              ],
              possibleCausesAr: [
                'تسرب CO2 الجوي بسبب نفاد اسطوانة النيتروجين أو انقطاع خط الضغط الإيجابي',
                'استهلاك خرطوشة تنقية الماء في محطة المياه النواة (المقاومة هبطت دون 18.2 MΩ·cm)',
                'ارتشاح أيونات معدنية نتيجة استخدام قوارير زجاجية بدلاً من البولي بروبيلين'
              ],
              consequences: [
                'Loss of resolution between weak organic acids and inorganic anions',
                'False positives and failing system suitability calibration tests'
              ],
              consequencesAr: [
                'فقدان الفصل بين الأحماض العضوية الضعيفة والأنيونات غير العضوية كالفلوريد',
                'فشل اختبارات ملاءمة النظام (System Suitability) وارتفاع نسبة الخطأ'
              ],
              verificationSteps: [
                'Inspect N2 cylinder pressure gauge and ensure 3–5 psi headspace pressure',
                'Check laboratory water system resistivity meter reading (> 18.2 MOhm·cm at 25°C)',
                'Replace eluent water with fresh daily preparation in virgin PEEK/PP bottles'
              ],
              verificationStepsAr: [
                'افحص ساعة ضغط اسطوانة النيتروجين وتأكد من وجود ضغط 3 إلى 5 psi في الحيز العلوي',
                'تحقق من شاشة جهاز تنقية الماء في المختبر وتأكد أن المقاومة 18.2 MΩ·cm تماماً',
                'استبدل الماء بماء طازج محضر يومياً في عبوات بولي بروبيلين معقمة'
              ]
            }
          ]
        }
      ]
    },

    // 2. REAGENT-FREE ELECTROLYTIC ELUENT GENERATION (RFIC)
    {
      id: 'eluent_generator',
      nameEn: 'Electrolytic Eluent Generator Module (RFIC)',
      nameAr: 'وحدة التوليد الإلكتروليتي للمحلول الشاردي (RFIC)',
      subtitleEn: 'High-purity automated electrolytic generation of KOH / MSA eluents using only pure water',
      subtitleAr: 'توليد إلكتروليتي آلي فائق النقاوة لمحاليل KOH و MSA باستخدام الماء النقي فقط',
      roleType: 'core',
      visualKey: 'eluent_generator',
      mechanicalAnimation: true,
      descriptionEn:
        'The Reagent-Free Ion Chromatography (RFIC) Eluent Generation Module automatically generates high-purity potassium hydroxide (KOH) for anion separations, or methanesulfonic acid (MSA) for cation separations, on-demand by applying an exact direct electrical current (DC) across an ion-exchange membrane electrolysis chamber fed with pure water. By adjusting current under Faraday’s law, any isocratic or complex high-resolution multi-step gradient is synthesized electronically without preparing chemical reagents manually or exposing eluents to atmospheric contamination.',
      descriptionAr:
        'وحدة التوليد الإلكتروليتي للمحلول الشاردي (RFIC) تقوم بتوليد محاليل هيدروكسيد البوتاسيوم (KOH) لفصل الأنيونات، أو حمض الميثان سلفونيك (MSA) لفصل الكاتيونات، بدقة فائقة وآلياً بمجرد تدفق الماء النقي. يتم ذلك عبر تطبيق تيار كهربائي مستمر (DC) محسوب بدقة متناهية وفق قانون فاراداي عبر حجرة التحليل الكهربائي وأغشية التبادل الشاردي. يتيح ذلك تطبيق تدرجات تركيز معقدة وفائقة النقاء إلكترونياً دون الحاجة لتحضير كواشف كيميائية يدوياً ودون أي تعرض للهواء.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Electrolytic Principle',
          labelAr: 'مبدأ التوليد الإلكتروليتي',
          iconName: 'Zap',
          titleEn: 'Faradaic Water Splitting & Trans-Membrane Ion Migration',
          titleAr: 'التحليل الكهربائي للماء وفق قانون فاراداي وهجرة الأيونات عبر الغشاء',
          briefEn: 'Generates ultra-pure hydroxide or hydronium eluents electronically with zero manual reagent handling.',
          briefAr: 'يولد محاليل الهيدروكسيد أو الهيدرونيوم فائقة النقاء إلكترونياً دون أي تدخل بشري لتحضير الكواشف.',
          explanationEn:
            'The RFIC cartridge contains an electrolyte reservoir (e.g. concentrated KOH electrolyte), a high-pressure generation chamber, an anode, a cathode, and cation-exchange membranes. At the cathode, water is reduced: 2H2O + 2e- -> 2OH- + H2(g). At the same time, K+ ions migrate selectively across the cation-exchange membrane from the reservoir to balance the electrochemically produced OH-, yielding pure KOH eluent. Micro-bubbles of H2 gas are safely swept away and vented through a high-pressure catalytic degasser tubing.',
          explanationAr:
            'تحتوي خرطوشة RFIC على خزان كهرليتي مركز (مثل KOH)، وحجرة توليد عالية الضغط، وقطبين (مصعد ومهبط)، وغشاء تبادل كاتيوني انتقائي. عند المهبط، يتم إرجاع الماء كهربائياً: 2H2O + 2e- -> 2OH- + H2. وتهاجر أيونات البوتاسيوم (K+) بدقة عبر الغشاء إلى مسار الماء النقي لموازنة أيونات الهيدروكسيد (OH-) المتولدة، ليتشكل محلول KOH فائق النقاوة. تُزال فقاعات الهيدروجين الناتجة تلقائياً عبر أنبوب تفريغ غشائي عالي الضغط.',
          bulletPointsEn: [
            'Faraday Relation: C = (I) / (F · Q), where I = current, F = Faraday constant (96485 C/mol), Q = flow rate.',
            'Electrolytic Degas: Catalytic membrane separates and vents H2 or O2 byproduct gases.',
            'Gradient Range: 0.1 mM to 100 mM KOH/MSA with micro-molar precision and exceptional repeatability.',
            'Zero Baseline Shift: Pure KOH generates water upon suppression, enabling perfectly flat baselines.'
          ],
          bulletPointsAr: [
            'معادلة فاراداي: التركيز C = التيار (I) ÷ (ثابت فاراداي × معدل التدفق Q). دقة تراكيز ميكرومولية فورية.',
            'تفريغ الغازات التحليلية: أنبوب غشائي عالي الضغط يفرغ غازي H2 و O2 بأمان تام.',
            'مجال التدرج: من 0.1 إلى 100 ملي مولار لـ KOH أو MSA مع ثبات مذهل لأزمنة الاحتفاظ (RSD < 0.1%).',
            'خط أساس مسطح تماماً: يتحول KOH النقي إلى ماء متعادل بعد التخميد، مما يلغي انحدار خط الأساس تماماً.'
          ],
          sources: ['Thermo Fisher Dionex RFIC Eluent Generation Technology Guide', 'Journal of Chromatography A 956 (1-2): 3-9']
        },
        {
          id: 'how_it_works',
          labelEn: 'Degas & Gradient Control',
          labelAr: 'آلية العمل والتحكم بالتدرج',
          iconName: 'Sliders',
          titleEn: 'Digital Current Regulation & High-Pressure Gas Removal',
          titleAr: 'التحكم الرقمي بشدة التيار وإزالة الغازات تحت الضغط العالي',
          briefEn: 'Precise DC current loops generate gradient steps with sub-second response times.',
          briefAr: 'حلقات تيار رقمية مستمرة تولد خطوات التدرج الشاردي باستجابة فائقة السرعة.',
          explanationEn:
            'Because the generation is purely electrical, the CDS software changes eluent concentration instantaneously by ramping current. There are no proportioning valves, no mixing chambers, and zero mechanical blending noise. A high-pressure continuously swept degassing tubing downstream of the cartridge strips electrochemical hydrogen/oxygen out of the high-pressure stream before reaching the analytical column.',
          explanationAr:
            'نظراً لأن التوليد يعتمد كلياً على التحكم الرقمي بالتيار، يغير البرنامج تركيز المحلول فوراً بتعديل الأمبير المار. لا توجد صمامات خلط ميكانيكية، ولا غرف خلط، ولا أي ضوضاء هيدروليكية ناجمة عن المزج. يمر الطور بعد التوليد عبر أنبوب تفريغ غشائي خاص تحت الضغط العالي لطرد فقاعات الهيدروجين والأكسجين قبل وصولها إلى العمود التحليلي.',
          bulletPointsEn: [
            'Direct electrical current controls ion flux without valve pulsation.',
            'Eliminates human error, reagent weights, and analytical balance inaccuracies.',
            'Cartridge lifetime: typically 18 to 24 months of standard laboratory operation.'
          ],
          bulletPointsAr: [
            'تحكم رقمي بالتيار المستمر يلغي نبضات صمامات الخلط التقليدية.',
            'يلغي الأخطاء البشرية وأخطاء الوزن في الميزان التحليلي وتفاوت الدفعات المحضرة.',
            'عمر افتراضي طويل للخرطوشة: عادة 18 إلى 24 شهراً من الاستخدام المخبري اليومي.'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting Matrix',
          labelAr: 'جدول استكشاف الأعطال',
          iconName: 'AlertCircle',
          titleEn: 'Cartridge Over-Voltage & Gas Bubble Artifacts',
          titleAr: 'أعطال ارتفاع جهد الخرطوشة وتشكل فقاعات الغاز',
          briefEn: 'Identifying high cell voltage, expired cartridges, and degassing membrane blockages.',
          briefAr: 'تشخيص أخطاء جهد الخلية العالي، انتهاء صلاحية الخرطوشة، وانسداد أغشية التفريغ.',
          explanationEn:
            'The eluent generation power supply monitors electrical resistance across the membrane. High voltage alarms indicate inadequate pure water feed, scaling, or exhausted electrolytic ion reserves.',
          explanationAr:
            'تراقب وحدة القدرة الكهربائية مقاومة الغشاء الداخلي باستمرار. ظهور إنذار الجهد العالي (High Voltage Alarm) يدل على نقص تدفق الماء النقي، أو تراكم أملاح كلسية، أو استنفاد رصيد الأيونات في الخرطوشة.',
          troubleshooting: [
            {
              problem: 'EGC Voltage Exceeded (> 130 V) or High Cell Resistance Error',
              problemAr: 'تجاوز الجهد المسموح لخرطوشة EGC (> 130 فولت) أو خطأ المقاومة العالية',
              possibleCauses: [
                'PEEK high-pressure pump flow stopped or priming lost (dry cartridge)',
                'Electrolyte reservoir depleted (end of cartridge consumable life)',
                'Air bubble trapped inside the electrolytic electrode chamber'
              ],
              possibleCausesAr: [
                'توقف تدفق مضخة PEEK أو فقدان التحضير مما جعل الخرطوشة جافة',
                'استنفاد الرصيد الأيوني داخل الخرطوشة (انتهاء عمر الاستهلاك)',
                'فقاعة هواء محصورة داخل حجرة الأقطاب الكهربائية للتوليد'
              ],
              consequences: [
                'Automated instrument abort to protect electrolytic membrane from thermal burning',
                'Loss of eluent concentration control'
              ],
              consequencesAr: [
                'إيقاف أوتوماتيكي للجهاز لحماية الغشاء الكهربائي من الاحتراق الحراري',
                'فقدان التحكم بتركيز المحلول الشاردي وتوقف تشغيل الدفعة التحليلية'
              ],
              verificationSteps: [
                'Verify pump delivery and eluent flow rate at the cartridge inlet with a graduated cylinder',
                'Check total cumulative ampere-hours consumed in CDS diagnostic log',
                'Perform cartridge de-gas priming cycle at low flow (0.5 mL/min) with current disabled'
              ],
              verificationStepsAr: [
                'تأكد من تدفق مضخة PEEK ومعدل السريان عند مدخل الخرطوشة باستخدام مخبار مدرج',
                'راجع سجل ساعات الأمبير التراكمية في برنامج معالجة البيانات لمعرفة استهلاك الخرطوشة',
                'نفّذ دورة تحضير وتفريغ للخرطوشة بتدفق منخفض (0.5 مل/دقيقة) مع إطفاء التيار مؤقتاً'
              ]
            }
          ]
        }
      ]
    },

    // 3. INERT METAL-FREE PEEK DUAL PISTON PUMP
    {
      id: 'peek_pump',
      nameEn: 'Metal-Free PEEK Dual Piston High-Pressure Pump',
      nameAr: 'مضخة PEEK المكبسية المزدوجة الخالية تماماً من المعادن',
      subtitleEn: 'Inert polyether ether ketone heads with ceramic sapphire plungers & active pulse dampening',
      subtitleAr: 'رؤوس بوليمير PEEK خاملة مع مكابس سيراميك وياقوت ومخمد نبضات نشط',
      roleType: 'core',
      visualKey: 'peek_pump',
      mechanicalAnimation: true,
      descriptionEn:
        'Because ion chromatography measures inorganic cations and anions at trace levels and frequently pumps corrosive acids (0.1 M Methanesulfonic acid) or strong alkalis (0.1 M KOH), all wetted fluidic components must be completely non-metallic. The IC pump utilizes solid medical-grade PEEK (Polyetheretherketone) pump heads, monocrystalline sapphire or ultra-hard zirconia plungers, ruby/sapphire check valves, and fluoropolymer dynamic seals. It delivers pulse-free flows up to 35 MPa (5,000 psi) without leaching iron, nickel, or chromium ions into the analytical stream.',
      descriptionAr:
        'نظراً لأن كروماتوغرافيا الأيونات تقيس تراكيز أثرية بالغة الصغر من الأنيونات والكاتيونات وتستخدم محاليل حمضية وقلوية شديدة التآكل (مثل حمض الميثان سلفونيك 0.1M أو هيدروكسيد البوتاسيوم)، يجب أن تكون جميع الأجزاء الملامسة للسائل خالية تماماً من أي معادن. تستخدم مضخة IC رؤوساً مصنوعة من بوليمير PEEK الصلب، مع مكابس من الياقوت الأحادي البلورة أو سيراميك الزركونيا، وصمامات عدم رجوع من الياقوت، وحشيات بوليميرية ديناميكية خاصة. توفر المضخة تدفقاً ثابتاً خالياً من النبضات بضغط يصل إلى 350 بار (5000 psi) دون ارتشاح أي ذرات حديد أو نيكل أو كروم.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Inert PEEK Engineering',
          labelAr: 'الهندسة البوليميرية الخاملة PEEK',
          iconName: 'Gauge',
          titleEn: 'Biocompatible Non-Metallic Hydraulic Architecture',
          titleAr: 'الهيكل الهيدروليكي الخامل غير المعدني والمقاوم للأحماض والقلويات',
          briefEn: 'Eliminates trace metal leaching and provides complete chemical inertness from pH 0 to 14.',
          briefAr: 'يمنع ارتشاح المعادن نهائياً ويوفر خمولاً كيميائياً تاماً عبر كامل مجال الرقم الهيدروجيني pH 0 - 14.',
          explanationEn:
            'Standard stainless steel HPLC pumps shed micro-traces of transition metal ions (Fe3+, Ni2+, Cr3+, Cu2+) into the mobile phase. In Ion Chromatography, these trace polyvalent cations would instantly bind irreversibly to the sulfonate functional groups on cation columns, rapidly destroying separation capacity, or form insoluble precipitates with phosphate and hydroxide. PEEK heads with ceramic components guarantee an impeccably clean ionic background.',
          explanationAr:
            'إن مضخات HPLC الفولاذية التقليدية ترشح آثاراً ميكرونية من الكاتيونات الانتقائية (مثل Fe3+ و Ni2+ و Cr3+ و Cu2+). في كروماتوغرافيا الأيونات، ترتبط هذه الكاتيونات متعددة الشحنات بقوة لا رجعة فيها مع مواقع التبادل الأيوني في العمود، مما يدمر كفاءته وسعته التحليلية فوراً، أو تشكل رواسب غير ذائبة مع الفوسفات والهيدروكسيد. لذلك تضمن رؤوس PEEK والسيراميك بيئة تحليلية نقية كيميائياً.',
          bulletPointsEn: [
            'Wetted Materials: Solid PEEK, sapphire, ruby, zirconia ceramic, and virgin PTFE.',
            'Broad pH Tolerance: Fully compatible across the entire range from pH 0 to pH 14.',
            'Working Pressure: Continuous rating up to 35 MPa (5,075 psi) for HPIC high-efficiency capillary columns.',
            'Active Pulse Dampening: Electronic feedback reduces flow ripple to less than 0.2% RSD.'
          ],
          bulletPointsAr: [
            'المواد الملامسة للسائل: بوليمير PEEK النقي، بلورات الياقوت والسيراميك والتفلون فقط.',
            'مقاومة استثنائية للرقم الهيدروجيني: خامل تماماً ومستقر عبر كامل مجال الحموضة والقلوية pH 0 - 14.',
            'ضغط تشغيلي فائق: يتحمل ضغوطاً متواصلة حتى 35 ميغاباسكال (5,075 psi) لأعمدة HPIC الدقيقة.',
            'تخميد النبضات النشط: تحكم إلكتروني متقدم بالسرعة يخفض تموج التدفق إلى أقل من 0.2% RSD.'
          ],
          sources: ['ISO 10304-1 Water Quality - Determination of Dissolved Anions', 'Dionex ICS Series Hardware Manual']
        },
        {
          id: 'how_it_works',
          labelEn: 'Dual Piston Mechanism',
          labelAr: 'آلية عمل المكبس المزدوج',
          iconName: 'Activity',
          titleEn: 'Serial/Parallel Micro-Displacement Plungers',
          titleAr: 'المكابيس الترددية متسلسلة/متوازية الإزاحة الميكرونية',
          briefEn: 'Anti-phase sapphire plungers cycle to deliver pulsation-free high-pressure deionized water.',
          briefAr: 'مكبسان من الياقوت بحركة ترددية متناوبة يوفران ضغطاً هيدروليكياً مستمراً وخالياً من التموج.',
          explanationEn:
            'A high-torque micro-stepping drive moves two sapphire plungers in precision reciprocating cycles. Head 1 (primary) draws fluid through the inlet ruby check valve and performs initial compression. Head 2 (secondary) compensates during Head 1 reload, delivering uninterrupted flow into the RFIC generation cartridge.',
          explanationAr:
            'يحرك محرك خطي عالي الدقة مكبسين من الياقوت الصلب بحركة ترددية مدروسة. يقوم الرأس الأول بسحب السائل عبر صمام عدم الرجوع وضغطه، بينما يعوض الرأس الثاني التدفق لحظة إعادة ملء الرأس الأول، مما يضمن خروج تدفق مستمر لا ينقطع أبداً إلى وحدة توليد المحلول الشاردي.',
          bulletPointsEn: [
            'Displacement volume: 25 to 50 µL per stroke with precision digital motor feedback.',
            'PEEK Check Valve Cartridges: Inert ruby ball against optical sapphire seat.',
            'Integrated PEEK pressure transducer with ceramic sensor diaphragm.'
          ],
          bulletPointsAr: [
            'حجم الإزاحة: 25 إلى 50 ميكرولتر في كل شوط مع قراءة رقمية فائقة الدقة.',
            'صمامات عدم رجوع PEEK: كرة ياقوت أحمر تستقر بإحكام على مقعد ياقوت أزرق مصقول.',
            'حساس ضغط مدمج مصنوع من PEEK مع غشاء سيراميكي حساس للضغط.'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting Matrix',
          labelAr: 'جدول استكشاف الأعطال',
          iconName: 'AlertCircle',
          titleEn: 'Pump Seal Leakage & Check Valve Sticking',
          titleAr: 'أعطال تسرب حشيات PEEK والتصاق صمامات الياقوت',
          briefEn: 'Resolving check valve slippage and seal wear caused by crystalline particulate buildup.',
          briefAr: 'معالجة عدم انغلاق الصمامات وتآكل الحشيات الناتج عن الشوائب الدقيقة.',
          explanationEn:
            'While PEEK possesses outstanding chemical resistance, its mechanical modulus is lower than steel. Over-tightening fittings will damage PEEK threads, and particulate contaminants will score sapphire plungers.',
          explanationAr:
            'على الرغم من مقاومة PEEK الكيميائية المذهلة، فإن مرونته الميكانيكية تختلف عن الفولاذ. الشد الزائد للتوصيلات قد يتلف أسنان PEEK اللولبية، ووجود شوائب في السائل يخدش مكابس الياقوت ويؤدي لتسرب الحشيات.',
          troubleshooting: [
            {
              problem: 'Excessive Pressure Ripple (> 2% RSD) or Inability to Reach Target Pressure',
              problemAr: 'تموج مفرط في الضغط (> 2%) أو عجز المضخة عن الوصول للضغط المطلوب',
              possibleCauses: [
                'Microscopic air bubble trapped under inlet check valve ball',
                'Particulate deposition on ruby ball preventing airtight seal',
                'Worn dynamic PEEK plunger seal allowing backward fluid bypass'
              ],
              possibleCausesAr: [
                'فقاعة هواء مجهرية محصورة أسفل كرة صمام عدم الرجوع للسحب',
                'ترسب جسيمات مجهرية على كرة الياقوت تمنع الإغلاق الهيدروليكي المحكم',
                'تآكل حشية PEEK المكبسية مما يسبب تسرباً عكسياً للسائل خلف المكبس'
              ],
              consequences: [
                'Unstable retention times, noisy conductivity detector baseline, and failed chromatography runs'
              ],
              consequencesAr: [
                'تذبذب أزمنة الاحتفاظ، ضوضاء شديدة في خط أساس كاشف الناقلية، وفشل التحليل بالكامل'
              ],
              verificationSteps: [
                'Purge pump at 3 mL/min with pure water and waste prime valve open to expel air',
                'Sonivate check valve cartridges in 10% methanol/pure water for 15 minutes',
                'Inspect plunger wash drainage port for leakage; replace dynamic seals if leaking'
              ],
              verificationStepsAr: [
                'قم بعملية تنفيس (Purge) بتدفق 3 مل/دقيقة مع فتح صمام التصريف لطرد أي فقاعات',
                'نظّف صمامات عدم الرجوع في حمام الموجات فوق الصوتية (Sonication) بمحلول كحولي نقي لمدة 15 دقيقة',
                'افحص منفذ غسيل المكابس الخلفي للتأكد من عدم وجود تسرب واستبدل الحشيات عند الحاجة'
              ]
            }
          ]
        }
      ]
    },

    // 4. INERT AUTOSAMPLER & 6-PORT PEEK INJECTION VALVE
    {
      id: 'ic_autosampler',
      nameEn: 'Inert Metal-Free Autosampler & PEEK Injection Valve',
      nameAr: 'حاقن العينات الأيوني الآلي وصمام الحقن الخالي من المعادن',
      subtitleEn: 'Electrically-actuated 6-port high-pressure PEEK rotary valve with ultra-pure polypropylene vials',
      subtitleAr: 'صمام دوار سداسي المنافذ من مادة PEEK مع قوارير بولي بروبيلين خالية من الأيونات',
      roleType: 'optional_config',
      visualKey: 'ic_autosampler',
      mechanicalAnimation: true,
      descriptionEn:
        'The Ion Chromatography autosampler handles precision micro-injections (typically 10 µL to 25 µL fixed sample loop, or up to 250 µL for trace ppb analysis). To eliminate ionic contamination, sample vials are constructed of virgin non-pigmented polypropylene with pre-split silicone/PTFE septa. The injection valve is an inert motorized 6-port 2-position ceramic/PEEK shear-face valve rated to 35 MPa, switching between LOAD and INJECT within 35 milliseconds.',
      descriptionAr:
        'يقوم حاقن العينات الآلي في كروماتوغرافيا الأيونات بحقن أحجام ميكرونية دقيقة (عادة حلقة حقن ثابتة بحجم 10 إلى 25 ميكرولتر، أو حتى 250 ميكرولتر للتحاليل الأثرية بالغة الصغر). ولتجنب أي تلوث شاردي، تُصنع قوارير العينات من بولي بروبيلين بكر غير ملون مع أغطية سيليكون/تفلون مشقوقة مسبقاً. صمام الحقن هو صمام دوار سداسي المنافذ وموضعين مصنوع من PEEK والسيراميك الخامل ويتحمل ضغط 35 ميغاباسكال، ويتحول بين وضعي الملء والحقن خلال 35 مللي ثانية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Inert Injection Architecture',
          labelAr: 'بنية الحقن الخالية من المعادن',
          iconName: 'RotateCcw',
          titleEn: 'Shear-Face Rotary Valve & Polypropylene Vials',
          titleAr: 'الصمام الدوار فائق الضغط وقوارير العينات البوليميرية',
          briefEn: 'Prevents sample loss and cross-contamination with fast 60° rotor switching.',
          briefAr: 'يمنع فقدان العينة والتلوث التبادلي عبر دوران زاوي سريع 60 درجة لقرص الصمام.',
          explanationEn:
            'Ordinary autosampler needles and valves made of 316 stainless steel adsorb polyvalent anions (like orthophosphate PO4 3-) and leach metal ions that complex with fluoride and organic acids. The IC autosampler utilizes high-purity PEEK needle tubing, ceramic rotor faces, and automated needle exterior wash stations to eliminate sample carryover below 0.005%.',
          explanationAr:
            'إن إبر وصمامات الحقن المصنوعة من الفولاذ المقاوم للصدأ في أجهزة HPLC العادية تمتص الأنيونات متعددة التكافؤ (مثل الفوسفات PO4 3-) وترشح أيونات معدنية تتحد مع الفلوريد والأحماض العضوية مسببة تشوه النتائج. في جهاز IC، تصنع الإبرة وصمام الحقن من PEEK والسيراميك مع محطة غسيل خارجي أوتوماتيكية للإبرة تخفض التلوث التبادلي لأقل من 0.005%.',
          bulletPointsEn: [
            'Valve Type: 2-position 6-port high-pressure PEEK stator with DLC/ceramic rotor.',
            'Sample Loop: Inert PEEK loop (10 µL to 1000 µL) calibrated to ± 0.1% accuracy.',
            'Vial Materials: Virgin polypropylene; borosilicate glass must NOT be used for fluoride/cation runs.',
            'Carryover: < 0.005% with programmable multi-reagent needle wash cycles.'
          ],
          bulletPointsAr: [
            'نوع الصمام: صمام 6 منافذ بموضعين (Load / Inject) بجسم PEEK وقرص سيراميكي دوار عالي التحمل.',
            'حلقة الحقن: حلقة PEEK خاملة (10 إلى 1000 ميكرولتر) بمعايرة دقيقة بنسبة ± 0.1%.',
            'قوارير العينات: بولي بروبيلين نقي؛ يُمنع استخدام الزجاج في تحاليل الفلوريد والكاتيونات لأنه يمتصها ويرشح شوائب.',
            'التلوث التبادلي: أقل من 0.005% بفضل دورات غسيل الإبرة المبرمجة آلياً.'
          ],
          sources: ['Dionex AS-AP Autosampler Operator’s Manual', 'Journal of Chromatography A 1184 (1-2): 296-321']
        },
        {
          id: 'how_it_works',
          labelEn: 'Load vs Inject Flow',
          labelAr: 'مسار التدفق: الملء مقابل الحقن',
          iconName: 'Workflow',
          titleEn: 'Two-Position Hydraulic Circuit Switching',
          titleAr: 'التبديل الهيدروليكي بين وضعي ملء الحلقة وحقن العينة',
          briefEn: 'Rotor switches sample loop from low-pressure syringe circuit to 250 bar analytical column stream.',
          briefAr: 'يحول الصمام حلقة العينة من دائرة السحب منخفضة الضغط إلى مسار العمود التحليلي عالي الضغط.',
          explanationEn:
            'In Position 1 (LOAD), the robotic needle draws the sample into the loop at atmospheric pressure while the high-pressure eluent stream flows directly from the pump into the column. In Position 2 (INJECT), the electric actuator rotates the valve rotor 60°, placing the pressurized sample loop in-line between the pump and the analytical separation column.',
          explanationAr:
            'في وضع الملء (LOAD)، تسحب الإبرة الروبوتية حجم العينة إلى حلقة الحقن تحت الضغط الجوي بينما يمر الطور المتحرك مباشرة من المضخة إلى العمود. وفي وضع الحقن (INJECT)، يدور قرص الصمام 60 درجة بلمح البصر، ليوصل حلقة العينة مباشرة في مجرى التدفق عالي الضغط المتجه للعمود التحليلي دون أي هبوط في الضغط.',
          bulletPointsEn: [
            'Sub-50 ms valve switching prevents hydraulic pressure shocks and column bed disruption.',
            'Full-loop injection mode delivers maximum precision (RSD < 0.25%).',
            'Partial-loop mode allows flexible injection volumes without loop replacement.'
          ],
          bulletPointsAr: [
            'تبديل سريع في أقل من 50 مللي ثانية يحمي حبيبات العمود من الصدمات الهيدروليكية.',
            'حقن الحلقة الكاملة (Full Loop) يوفر أقصى درجات الدقة والتكرارية (RSD < 0.25%).',
            'حقن الحلقة الجزئي (Partial Loop) يتيح حقن أحجام متغيرة برمجياً دون تغيير الحلقة فيزيائياً.'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting Matrix',
          labelAr: 'جدول استكشاف الأعطال',
          iconName: 'AlertCircle',
          titleEn: 'Valve Blockage & Sample Matrix Incompatibilities',
          titleAr: 'انسداد منافذ الصمام وتلوث مصفوفات العينات المعقدة',
          briefEn: 'Diagnosing rotor scratches, cross-port leakage, and particulate clogging.',
          briefAr: 'تشخيص خدوش قرص الصمام، التسرب بين المنافذ، وانسداد الفلاتر بالجسيمات العالقة.',
          explanationEn:
            'Samples containing suspended solids will quickly score the micro-machined PEEK rotor surface, causing leaks between high-pressure and low-pressure ports.',
          explanationAr:
            'العينات التي تحتوي على جسيمات عالقة تخدش سطح قرص PEEK والسيراميك المصقول بدقة، مما يسبب تسرباً داخلياً بين منافذ الضغط العالي والمنخفض وفقدان كمية الحقن.',
          troubleshooting: [
            {
              problem: 'Poor Peak Area Repeatability (RSD > 1.5%) or Ghost Peaks',
              problemAr: 'سوء تكرارية مساحات القمم (RSD > 1.5%) أو ظهور قمم شبح متكررة',
              possibleCauses: [
                'Particulate scoring on PEEK valve rotor face causing cross-port leakage',
                'Sample loop partially blocked with micro-particulates',
                'Air bubbles drawn into sample syringe during aspiration'
              ],
              possibleCausesAr: [
                'خدوش على سطح قرص صمام PEEK تسبب تسرب السائل بين المنافذ',
                'انسداد جزئي في حلقة الحقن بجزيئات ميكرونية غير مفلترة في العينة',
                'سحب فقاعات هواء في محقنة العينة أثناء سحب العينات اللزجة'
              ],
              consequences: [
                'Inaccurate quantification, erroneous calibration slopes, sample loss'
              ],
              consequencesAr: [
                'أخطاء في الحسابات الكمية، تشوه منحنيات المعايرة، وفقدان دقة النتائج'
              ],
              verificationSteps: [
                'Filter all samples through 0.20 µm hydrophilic PES / nylon syringe filters',
                'Perform valve cross-port leak test by inspecting waste port 6 during high-pressure run',
                'Rebuild valve with genuine ceramic/PEEK rotor seal kit and torque to specification'
              ],
              verificationStepsAr: [
                'فلترة جميع العينات عبر فلاتر غشائية مسامية 0.20 ميكرون قبل وضعها في القوارير',
                'افحص منفذ التصريف للتأكد من عدم وجود تسرب مستمر أثناء سريان الضغط العالي',
                'استبدل قرص الصمام الداخلي بطقم غيار PEEK/سيراميك أصلي وشد الصواميل بعزم محدد'
              ]
            }
          ]
        }
      ]
    },

    // 5. ION GUARD & TRAP COLUMN
    {
      id: 'guard_column',
      nameEn: 'Ion Guard & Trap Column',
      nameAr: 'عمود الحماية ومصيدة الشوائب الأيونية (Guard & Trap Column)',
      subtitleEn: 'Sacrificial ion-exchange pre-column protecting the expensive analytical column from particulates and organics',
      subtitleAr: 'عمود استباقي تبادلي لحماية العمود التحليلي الثمين من الجسيمات والمواد العضوية والكاتيونات الثقيلة',
      roleType: 'optional_config',
      visualKey: 'guard_column',
      mechanicalAnimation: false,
      descriptionEn:
        'The Guard Column (e.g. IonPac AG / Metrosep Guard, typically 50 mm length) is installed directly ahead of the analytical separation column. Packed with the identical high-capacity ion-exchange stationary phase chemistry, its sacrificial role is to filter particulate fines, trap irreversibly bound polyvalent metals and humic acids, and ensure long analytical column life and pristine peak shapes.',
      descriptionAr:
        'يتم تركيب عمود الحماية (مثل IonPac AG أو Metrosep Guard بطول 50 مم) مباشرة قبل العمود التحليلي الرئيسي. يُعبأ بنفس حبيبات الطور الساكن التبادلي، وتتمثل وظيفته الفدائية في حجز أي جسيمات مجهرية، وامتصاص المواد العضوية المعقدة (كالأحماض الدبالية) والكاتيونات الثقيلة التي قد ترتبط بشكل دائم وتخرب العمود التحليلي الثمين، مما يطيل عمره لسنوات ويحافظ على تناظر القمم.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Guard Chemistry',
          labelAr: 'كيمياء عمود الحماية',
          iconName: 'ShieldCheck',
          titleEn: 'Sacrificial Ion-Exchange Protection',
          titleAr: 'الحماية التبادلية الفدائية للعمود التحليلي',
          briefEn: 'Matches analytical column chemistry to catch irreversible contaminants without altering retention.',
          briefAr: 'يطابق كيمياء العمود التحليلي لامتصاص الملوثات الدائمة دون التأثير على أزمنة الفصل.',
          explanationEn:
            'A single injection of water containing organic humic substances, suspended clay particles, or transition metals can irreversibly poison the first few centimeters of an analytical column. The guard column acts as a replaceable barrier. Because its chemistry and dimensions are matched, it preserves peak shape without significantly adding system dispersion or band broadening.',
          explanationAr:
            'حقنة واحدة من عينة مياه بيئية تحتوي على أحماض دبالية عضوية أو جسيمات طينية أو معادن ثقيلة كفيلة بتسميم السنتيمترات الأولى من العمود التحليلي وإتلافه. يعمل عمود الحماية كدرع قابل للاستبدال بتكلفة منخفضة. وبما أن قطره وحبيباته متوافقة تماماً، فإنه يحمي النظام دون إحداث أي اتساع غير مرغوب في قمم التحليل.',
          bulletPointsEn: [
            'Chemistry Matching: Packed with identical polymeric substrate and functional groups.',
            'Cost Efficiency: Protects analytical columns costing 4–5 times more.',
            'Trap Columns: Anion/Cation Trap Columns (ATC/CTC) can be placed upstream of the injector to scrub water contaminants.'
          ],
          bulletPointsAr: [
            'توافق كيميائي تام: معبأ بنفس الحبيبات البوليميرية والمجموعات الوظيفية للعمود التحليلي.',
            'جدوى اقتصادية: يحمي العمود التحليلي الرئيسي الذي تبلغ قيمته أضعاف سعر عمود الحماية.',
            'أعمدة المصيدة (Trap Columns): يمكن وضعها قبل الحاقن لتنقية الطور المتحرك من الشوائب القادمة من الماء.'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting Matrix',
          labelAr: 'جدول استكشاف الأعطال',
          iconName: 'AlertCircle',
          titleEn: 'Fouling & Pressure Spikes',
          titleAr: 'انسداد عمود الحماية وارتفاع الضغط المفاجئ',
          briefEn: 'Identifying when to replace or backflush the guard column.',
          briefAr: 'معرفة علامات استهلاك عمود الحماية وضرورة استبداله أو غسيله العكسي.',
          explanationEn:
            'When system backpressure rises significantly above normal baseline levels, disconnecting the analytical column while leaving the guard column in-line quickly isolates whether the guard column has fouled.',
          explanationAr:
            'عند حدوث ارتفاع تدريجي أو مفاجئ في ضغط النظام، يمكن فصل العمود التحليلي وقياس الضغط عبر عمود الحماية فقط لمعرفة ما إذا كان هو مصدر الانسداد واستبداله فوراً.',
          troubleshooting: [
            {
              problem: 'System Backpressure Increased by > 50 bar or Severe Peak Tailing',
              problemAr: 'ارتفاع ضغط النظام بأكثر من 50 بار أو تشوه ذيل القمم الكروماتوغرافية (Peak Tailing)',
              possibleCauses: [
                'Inlet frit of guard column plugged with sample particulates',
                'Irreversible fouling by humic acids or hydrophobic organic matrix'
              ],
              possibleCausesAr: [
                'انسداد الفلتر المسامي عند مدخل عمود الحماية بالجسيمات العالقة',
                'تلوث الطور الساكن بالمركبات العضوية الكارهة للماء والشوائب الدبالية'
              ],
              consequences: [
                'High pressure shutdown, asymmetric peaks, and loss of resolution'
              ],
              consequencesAr: [
                'توقف الجهاز بسبب تجاوز حد الضغط الأقصى وتشوه قمم الأيونات'
              ],
              verificationSteps: [
                'Remove guard column and test pressure across analytical column alone',
                'If pressure normalizes, replace the sacrificial guard column cartridge immediately'
              ],
              verificationStepsAr: [
                'افصل عمود الحماية وقس الضغط عبر العمود التحليلي بمفرده',
                'إذا عاد الضغط للمستوى الطبيعي، استبدل خرطوشة عمود الحماية بخرطوشة جديدة'
              ]
            }
          ]
        }
      ]
    },

    // 6. ANALYTICAL ION-EXCHANGE SEPARATION COLUMN & OVEN
    {
      id: 'ic_column',
      nameEn: 'Analytical Ion-Exchange Separation Column & Oven',
      nameAr: 'عمود التبادل الأيوني التحليلي والفرن الحراري',
      subtitleEn: 'High-capacity polymer resin beads functionalized with quaternary ammonium or sulfonate groups inside a precision oven',
      subtitleAr: 'حبيبات بوليميرية عالية السعة مطعمة بمجموعات أمونيوم رباعية أو سلفونات داخل فرن حراري دقيق',
      roleType: 'core',
      visualKey: 'ic_column',
      mechanicalAnimation: true,
      descriptionEn:
        'The Analytical Column is the separation heart of the Ion Chromatography system. Unlike reverse-phase silica HPLC columns, IC columns employ cross-linked macroporous ethylvinylbenzene-divinylbenzene (EVB/DVB) or polystyrene cores with functionalized latex nanoparticles: quaternary ammonium groups (-NR3+) for Anion Exchange, or sulfonate/carboxylate groups (-SO3- / -COO-) for Cation Exchange. Housed inside a thermostatted convection oven controlled to ± 0.1°C (typically operated at 30°C to 40°C), columns cleanly resolve standard inorganic ions within 15 minutes.',
      descriptionAr:
        'العمود التحليلي هو قلب الفصل في جهاز كروماتوغرافيا الأيونات. على عكس أعمدة HPLC السيليكية، تُصنع أعمدة IC من شبكات بوليميرية مترابطة من إيثيل فينيل بنزين وداي فينيل بنزين (EVB/DVB) مغطاة بجسيمات نانوية مشحونة: مجموعات أمونيوم رباعية موجبة (-NR3+) لتبادل الأنيونات، أو مجموعات سلفونات سالبة (-SO3-) لتبادل الكاتيونات. يوضع العمود داخل فرن حراري مبرمج بدقة ±0.1 درجة مئوية (عادة 30 إلى 40 مئوية) لفصل جميع الأيونات القياسية بكفاءة فائقة خلال 15 دقيقة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Ion-Exchange Mechanism',
          labelAr: 'آلية التبادل الأيوني الكيميائية',
          iconName: 'Sparkles',
          titleEn: 'Electrostatic Partitioning & Ionic Selectivity',
          titleAr: 'التنافس الإلكتروستاتيكي وقوى الانجذاب الشاردي على سطح الطور الساكن',
          briefEn: 'Ions compete with mobile phase eluent ions for fixed charged functional sites on resin beads.',
          briefAr: 'تتنافس أيونات العينة مع أيونات الطور المتحرك على مواقع التبادل المشحونة على سطح الحبيبات.',
          explanationEn:
            'Separation occurs through reversible stoichiometric exchange between sample ions and eluent ions for stationary phase charges: Resin-NR3+ OH- + A- <=> Resin-NR3+ A- + OH-. Ions with higher charge density, larger hydrated radius, and higher polarizability interact more strongly with the stationary phase and elute later. Standard anion elution order: Fluoride (F-) -> Acetate -> Formate -> Chloride (Cl-) -> Nitrite (NO2-) -> Bromide (Br-) -> Nitrate (NO3-) -> Phosphate (PO4 3-) -> Sulfate (SO4 2-).',
          explanationAr:
            'يحدث الفصل عبر تفاعل تبادل شاردي عكسي متوازن بين أيونات العينة وأيونات الطور المتحرك على مواقع الشحنات الثابتة: Resin-NR3+ OH- + A- <=> Resin-NR3+ A- + OH-. الأيونات ذات الكثافة الشحنية الأعلى والقطبية الأكبر ترتبط بقوة أكبر وتتأخر في الخروج. الترتيب القياسي لخروج الأنيونات: الفلوريد (F-) أولاً، ثم الخلات، الفورمات، الكلوريد (Cl-)، النيتريت (NO2-)، البروميد (Br-)، النترات (NO3-)، الفوسفات (PO4 3-)، وأخيراً الكبريتات (SO4 2-).',
          bulletPointsEn: [
            'Resin Substrate: pH-stable polymer core (pH 0–14) resistant to swelling and aggressive hydrolytic cleavage.',
            'Nanoparticle Latex Coating: Electrostatic or covalent agglomeration provides exceptional chromatographic efficiency (> 10,000 plates/m).',
            'Temperature Control: Controlled to ± 0.1°C in column compartment to stabilize retention times and prevent thermal drift.',
            'Standard Formats: 4 mm ID (standard analytical), 2 mm ID (microbore for 4x sensitivity and 75% solvent savings), and 0.4 mm capillary.'
          ],
          bulletPointsAr: [
            'الركيزة البوليميرية: مستقرة تماماً عبر كامل مجال الرقم الهيدروجيني pH 0 - 14 ومقاومة للانتفاخ والتحلل المائي.',
            'طلاء الجسيمات النانوية: يوفر كفاءة فصل كروماتوغرافية استثنائية تتجاوز 10,000 صفيحة نظرية للمتر.',
            'التحكم الحراري الدقيق: ثبات ± 0.1 درجة مئوية يضمن تطابق أزمنة الاحتفاظ بين العينات ومنع أي انزياح حراري.',
            'الأقطار القياسية: قطر 4 مم (التحليلي القياسي)، وقطر 2 مم (الميكروبور لرفع الحساسية 4 أضعاف)، والعمود الشعري 0.4 مم.'
          ],
          sources: ['Haddad & Jackson, Ion Chromatography: Principles and Applications', 'Small, H. Ion Chromatography (Plenum Press)']
        },
        {
          id: 'how_it_works',
          labelEn: 'Selectivity & Selectivity Factors',
          labelAr: 'عوامل الانتقائية وظروف الفصل',
          iconName: 'Activity',
          titleEn: 'Hydrated Radii, Valency & Polarization',
          titleAr: 'أنصاف الأقطار المائية، التكافؤ الشاردي، والاستقطاب',
          briefEn: 'Explains why divalent sulfate elutes much later than monovalent chloride.',
          briefAr: 'يوضح سبب تأخر الكبريتات ثنائية التكافؤ مقارنة بالكلوريد أحادي التكافؤ.',
          explanationEn:
            'Coulombic attraction governs ion retention: retention increases exponentially with ion valency (Z) and decreases with effective hydrated radius. Divalent sulfate (SO4 2-) has far stronger electrostatic interaction with quaternary ammonium sites than monovalent chloride (Cl-), requiring higher hydroxide concentration (via RFIC gradient) to displace it from the column.',
          explanationAr:
            'تحكم قوى كولوم الإلكتروستاتيكية زمن احتفاظ الأيونات: يزداد الاحتفاظ بشكل طردي مع شحنة وتكافؤ الأيون (Z) وينقص مع زيادة نصف القطر المائي للأيون المتميه. لذلك ترتبط الكبريتات ثنائية الشحنة (SO4 2-) بقوة مضاعفة بمواقع الأمونيوم الرباعية مقارنة بالكلوريد أحادي الشحنة (Cl-)، وتتطلب زيادة تركيز هيدروكسيد البوتاسيوم عبر التدرج الشاردي لإزاحتها من العمود.',
          bulletPointsEn: [
            'Monovalent anions (F-, Cl-, NO2-, Br-, NO3-) elute quickly under 10–20 mM KOH.',
            'Multivalent anions (PO4 3-, SO4 2-, Thiosulfate) require high-strength 30–65 mM KOH.',
            'Temperature adjustments selectively shift resolution between critical pairs (e.g. Chlorate and Bromate).'
          ],
          bulletPointsAr: [
            'الأنيونات أحادية الشحنة (الفلوريد، الكلوريد، النيتريت، النترات) تنفصل بسرعة عند تركيز 10-20 ملي مولار.',
            'الأنيونات متعددة التكافؤ (الفوسفات والكبريتات) تتطلب تدرجاً قوياً بتركيز 30-65 ملي مولار لإزاحتها.',
            'تعديل حرارة الفرن يتيح تحسين فصل الأزواج الحرجة مثل البرومات (Bromate) والكلورات (Chlorate).'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting Matrix',
          labelAr: 'جدول استكشاف الأعطال',
          iconName: 'AlertCircle',
          titleEn: 'Column Bleed & Loss of Resolution',
          titleAr: 'تدهور سعة العمود وفقدان الفصل الكروماتوغرافي',
          briefEn: 'Identifying metal contamination, organic fouling, and resin desulfonation.',
          briefAr: 'تشخيص تلوث العمود بالمعادن الثقيلة، انسداد المسام، وانخفاض عدد الصفائح النظرية.',
          explanationEn:
            'Polyvalent transition metals (Fe3+, Al3+) bind so strongly to cation and anion resin beads that they permanently block exchange sites, causing retention times to shorten and peaks to broaden.',
          explanationAr:
            'المعادن الثقيلة متعددة التكافؤ مثل الحديد والألومنيوم ترتبط بروابط تساهمية شديدة مع حبيبات العمود وتغلق مواقع التبادل نهائياً، مما يقصر أزمنة الاحتفاظ ويؤدي لتفلطح القمم وفقدان الفصل.',
          troubleshooting: [
            {
              problem: 'Retention Times Drifting Earlier and Loss of Resolution between Cl- and NO2-',
              problemAr: 'انزياح أزمنة الاحتفاظ للأمام وفقدان الفصل بين قمتي الكلوريد والنيتريت',
              possibleCauses: [
                'Loss of column capacity due to irreversible polyvalent ion poisoning',
                'Organic contamination coating the latex polymer beads',
                'Exhausted eluent generator cartridge delivering higher-than-programmed KOH'
              ],
              possibleCausesAr: [
                'انخفاض سعة العمود التبادلية بسبب التسمم بالأيونات متعددة الشحنات',
                'تراكم مركبات عضوية غير قطبية تغلف الحبيبات البوليميرية وتمنع التبادل الأيوني',
                'خلل في خرطوشة التوليد يضخ تركيزاً أعلى من المحلول الشاردي'
              ],
              consequences: [
                'Failing resolution criteria (Rs < 1.5) for EPA drinking water compliance'
              ],
              consequencesAr: [
                'فشل معايير الفصل الرسمية (Resolution < 1.5) المطلوبة لمطابقة مياه الشرب والمواصفات القياسية'
              ],
              verificationSteps: [
                'Wash column with 0.1 M Oxalic acid / Tartaric acid to chelate and strip transition metals',
                'Perform column cleanup with 80% Acetonitrile / 20% water for organic contaminants',
                'Verify retention times of standard test mix against factory Quality Assurance Report (QAR)'
              ],
              verificationStepsAr: [
                'اغسل العمود بمحلول حمض الأكساليك 0.1M لتخليد وإزالة المعادن الثقيلة المترسبة',
                'نفّذ دورة تنظيف بمذيب أسيتونتريل نقي لإزالة الشوائب العضوية الكارهة للماء',
                'قارن أزمنة الاحتفاظ وتناظر القمم مع شهادة الجودة الأصلية المرفقة مع العمود من المصنع'
              ]
            }
          ]
        }
      ]
    },

    // 7. CONTINUOUS ELECTROLYTIC MEMBRANE SUPPRESSOR (ERS)
    {
      id: 'ic_suppressor',
      nameEn: 'Continuous Electrolytic Membrane Suppressor (ERS / Auto-Suppression)',
      nameAr: 'المخمّد الأيوني الغشائي الإلكتروليتي المستمر (ERS)',
      subtitleEn: 'The revolutionary core of modern IC: neutralizes eluent conductivity while amplifying analyte signal',
      subtitleAr: 'الابتكار الأعظم في كروماتوغرافيا الأيونات: يصفر ناقلية الطور المتحرك ويضاعف إشارة العينة',
      roleType: 'core',
      visualKey: 'ic_suppressor',
      mechanicalAnimation: true,
      descriptionEn:
        'Invented by Hamish Small in 1975, the Suppressor is the single most vital component of high-sensitivity Ion Chromatography. High-concentration ionic eluents (like 30 mM KOH) possess massive baseline conductivity (~ 6,000 µS/cm) that would overwhelm any detector. The Electrolytic Membrane Suppressor continuously splits water electrochemically to generate hydronium (H+) ions that neutralize the eluent: KOH + H+ -> H2O + K+, lowering background conductivity to < 1 µS/cm. Simultaneously, it replaces sample counter-ions with H+, amplifying analyte conductivity by up to 10-fold according to equivalent ionic conductance laws.',
      descriptionAr:
        'ابتكره العالم هاميش سمول عام 1975، ويعد المخمّد الأيوني المكون الأكثر حساسية وأهمية في جهاز كروماتوغرافيا الأيونات. إن المحاليل الشاردية المستخدمة للفصل (مثل KOH بتركيز 30 ملي مولار) تمتلك ناقلية كهربائية هائلة (~ 6000 ميكروسيمنز/سم) تغطي تماماً على إشارة الأيونات المراد قياسها. يقوم المخمّد الإلكتروليتي بشطر الماء كهربائياً لتوليد أيونات الهيدرونيوم (H+) التي تعادل المحلول: KOH + H+ -> H2O + K+، مما يخفض ناقلية الخلفية إلى أقل من 1 ميكروسيمنز/سم. وفي نفس اللحظة، يستبدل المخمد الكاتيونات المرافقة للعينة بأيونات H+ ذات الناقلية الفائقة، مما يضاعف إشارة التحليل 10 أضعاف!',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Dual Suppression Action',
          labelAr: 'الأثر الثنائي للمخمّد الأيوني',
          iconName: 'Zap',
          titleEn: 'Background Suppression & Analyte Signal Enhancement',
          titleAr: 'تصفير ناقلية الخلفية ومضاعفة إشارة العينة التحليلية',
          briefEn: 'Transforms high-conductivity hydroxide into pure water while boosting analyte response.',
          briefAr: 'يحول هيدروكسيد البوتاسيوم عالي الناقلية إلى ماء نقي متعادل ويضاعف حساسية الكشف.',
          explanationEn:
            'The suppressor accomplishes two critical miracles simultaneously: (1) Neutralizes background: K+ + OH- + H+ -> H2O + K+ (removed across membrane), turning a high-conductance salt into neutral, non-conductive pure water (background drops from 6,000 µS/cm to < 0.5 µS/cm); (2) Enhances analyte conductance: Converts Na+Cl- or K+Cl- into H+Cl-. Because hydronium (H+) has the highest limiting equivalent ionic conductance of any chemical species in aqueous solution (lambda = 350 S·cm2/equiv compared to Na+ = 50), the electrical signal of chloride is amplified nearly 7-fold!',
          explanationAr:
            'يحقق المخمّد معجزتين تحليليتين في آن واحد: (1) تصفير ناقلية الخلفية: حيث يعادل K+ + OH- + H+ لتتحول إلى ماء نقي متعادل H2O وتُطرد أيونات K+ عبر الغشاء، فتهبط الناقلية من 6000 إلى أقل من 0.5 ميكروسيمنز/سم؛ (2) مضاعفة إشارة العينة: يحول أملاح العينة مثل Na+Cl- إلى حمض الهيدروكلوريك H+Cl-. وبما أن أيون الهيدرونيوم (H+) يمتلك أعلى ناقلية أيونية مكافئة معروفة في الطبيعة (350 مقارنة بالصوديوم 50)، فإن إشارة قمة الكلوريد تتضاعف بنحو 7 أضعاف كاملة!',
          bulletPointsEn: [
            'Electrolytic Auto-Regeneration: Generates regenerant ions from water electrolysis with zero chemical reagents.',
            'Membrane Design: Ultra-thin ion-exchange membranes sandwiching a micro-channel analytical eluent path.',
            'Dynamic Suppression: Automatically adjusts current according to programmed KOH eluent concentration.',
            'Detection Limit: Enables sub-part-per-billion (ppb, µg/L) and part-per-trillion (ppt) detection limits.'
          ],
          bulletPointsAr: [
            'تجديد إلكتروليتي تلقائي: يولد أيونات التجديد بالتحليل الكهربائي للماء دون استهلاك أي كواشف حامضية خارجية.',
            'تصميم الأغشية: أغشية تبادل أيوني فائقة الرقة تحيط بمسار العينة الميكروني لضمان تبادل شاردي فوري.',
            'تحكم ديناميكي: يعدل تيار التخميد تلقائياً بما يتناسب طرداً مع تركيز KOH المبرمج في التحليل.',
            'حد كشف فائق: يتيح قياس الأيونات بتراكيز بالغة الدقة تصل إلى جزء بالبليون (ppb) وجزء بالتريليون (ppt).'
          ],
          sources: ['Small, Stevens, & Bauman, Analytical Chemistry 47 (11): 1801–1804 (1975)', 'Thermo Fisher Dionex ERS 500 Suppressor Manual']
        },
        {
          id: 'how_it_works',
          labelEn: 'Electrolysis Mechanics',
          labelAr: 'آلية التحليل الكهربائي للماء',
          iconName: 'Activity',
          titleEn: 'Anode/Cathode Reactions & Water Splitting',
          titleAr: 'تفاعلات المصعد والمهبط والشطر الكهروكيميائي للماء',
          briefEn: 'Water electrolysis chambers provide continuous H+ and OH- fluxes across ion-selective membranes.',
          briefAr: 'حجرات التحليل الكهربائي توفر دفقاً مستمراً من أيونات H+ عبر أغشية انتقائية الشحنة.',
          explanationEn:
            'Pure water is directed through the regenerant chambers on both sides of the central eluent channel. At the platinum anode: 2H2O -> O2 + 4H+ + 4e-. The generated H+ ions are driven by the electrical field across the cation-exchange membrane into the eluent channel, replacing K+ ions and combining with OH- to form water. The displaced K+ ions migrate across the membrane to the cathode chamber and are flushed to waste.',
          explanationAr:
            'يمر ماء نقي عبر حجرتي التجديد المحيطتين بمسار الطور المتحرك. عند مصعد البلاتين: 2H2O -> O2 + 4H+ + 4e-. تهاجر أيونات الهيدرونيوم H+ المتولدة تحت تأثير المجال الكهربائي عبر غشاء التبادل الكاتيوني إلى مسار العينة، لتأخذ مكان أيونات K+ وتتحد مع OH- مشكلة الماء المتعادل. أما أيونات K+ المطرودة فتهاجر إلى حجرة المهبط ويتم تصريفها مع تيار الغسيل.',
          bulletPointsEn: [
            'Current Calculation: Optimum suppressor current in mA = (Flow rate in mL/min) x (Eluent mM) x 2.47.',
            'Water Recycle Mode: The conductivity cell effluent is recycled back into the suppressor regenerant chambers, needing no external water supply!',
            'Zero Chemical Waste: Completely green analytical technology utilizing pure water splitting.'
          ],
          bulletPointsAr: [
            'حساب تيار التخميد: شدة التيار المثلى بالميلي أمبير = (معدل التدفق مل/دقيقة) × (تركيز KOH ملي مولار) × 2.47.',
            'وضع تدوير الماء الذاتي: يُعاد تدوير السائل الخارج من خلية الكاشف إلى حجرات التخميد، فلا يحتاج أي مصدر ماء خارجي!',
            'تقنية كيميائية خضراء: خالية تماماً من النفايات الحمضية الخطرة وتعتمد على الماء النقي فقط.'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting Matrix',
          labelAr: 'جدول استكشاف الأعطال',
          iconName: 'AlertCircle',
          titleEn: 'Dry Suppressor Damage & High Cell Noise',
          titleAr: 'تلف المخمّد عند التشغيل الجاف وضوضاء خط الأساس',
          briefEn: 'Preventing permanent membrane burning and unsuppressed background conductivity spikes.',
          briefAr: 'حماية الأغشية من الاحتراق الكهربائي وعلاج الارتفاع المفاجئ في ناقلية خط الأساس.',
          explanationEn:
            'Applying electrical current to a suppressor without liquid flow will immediately overheat and permanently burn the ion-exchange membranes within seconds, destroying the suppressor.',
          explanationAr:
            'إن تشغيل التيار الكهربائي على المخمّد الأيوني دون وجود تدفق سائل كافٍ يؤدي لاحتراق وتفحم الأغشية التبادلية داخلياً خلال ثوانٍ معدودة وبشكل لا يمكن إصلاحه.',
          troubleshooting: [
            {
              problem: 'High Background Conductivity (> 5 µS/cm with KOH) or Suppressor Voltage Alarm',
              problemAr: 'ارتفاع ناقلية الخلفية (> 5 ميكروسيمنز/سم) أو ظهور إنذار الجهد الكهربائي للمخمد',
              possibleCauses: [
                'Suppressor current setting is too low for the programmed KOH eluent concentration',
                'Regenerant water flow line restricted, pinched, or dry',
                'Exhausted or membrane-fouled suppressor cartridge due to transition metal precipitates'
              ],
              possibleCausesAr: [
                'تيار التخميد المبرمج منخفض جداً مقارنة بتركيز هيدروكسيد البوتاسيوم المطبق',
                'خط تدوير ماء التخميد مسدود أو منثنٍ مما جعل حجرة التجديد جافة',
                'تلوث أغشية المخمّد برواسب كلسية أو معادن ثقيلة أعاقت نفاذية الأيونات'
              ],
              consequences: [
                'Massive baseline noise, baseline drift during gradients, loss of sensitivity'
              ],
              consequencesAr: [
                'ضوضاء هائلة في خط الأساس، انحدار حاد في خط الأساس أثناء التدرج، وفقدان كشف القمم الضعيفة'
              ],
              verificationSteps: [
                'Check software suppressor current setting and match to the eluent strength formula',
                'Inspect regenerant waste line to confirm steady droplet flow and gas bubble evolution',
                'Perform chemical regeneration soak with 0.2 M H2SO4 to strip multivalent cations'
              ],
              verificationStepsAr: [
                'تحقق من شدة التيار المبرمجة وطابقها مع معادلة التركيز ومعدل التدفق',
                'افحص أنبوب تصريف ماء التخميد وتأكد من خروج قطرات السائل والفقاعات بشكل مستمر',
                'قم بغسيل وتنشيط كيميائي للمخمد بنقع الأغشية بحمض الكبريتيك المخفف 0.2M لإذابة الأملاح'
              ]
            }
          ]
        }
      ]
    },

    // 8. CARBONATE REMOVAL DEVICE (CRD)
    {
      id: 'carbonate_removal',
      nameEn: 'Carbonate Removal Device (CRD / Membrane Degasser)',
      nameAr: 'وحدة إزالة الكربونات الغشائية (CRD / Carbonate Removal Device)',
      subtitleEn: 'Selective gas-permeable capillary membrane stripping dissolved CO2 to eliminate baseline noise and drift',
      subtitleAr: 'غشاء شعري نفاذ للغازات يمتص ويزيل غاز ثاني أكسيد الكربون المذاب لمنع تذبذب خط الأساس',
      roleType: 'optional_config',
      visualKey: 'carbonate_removal',
      mechanicalAnimation: false,
      descriptionEn:
        'When samples containing dissolved carbonate/bicarbonate (common in drinking water, wastewater, and natural aquifers) pass through the suppressor, they are converted into dissolved carbonic acid (H2CO3 <=> H2O + CO2). Even small amounts of carbonic acid raise background conductivity and produce a wide, interfering carbonate peak. The Carbonate Removal Device (CRD) features a gas-permeable fluoropolymer membrane tube: CO2 gas rapidly diffuses through the membrane walls into a basic regenerant or vacuum stream, removing up to 98% of total carbonate before reaching the conductivity detector.',
      descriptionAr:
        'عندما تمر عينات تحتوي على كربونات أو بيكربونات (وهي شائعة جداً في مياه الشرب والآبار والمياه البيئية) عبر المخمّد، فإنها تتحول إلى حمض الكربونيك الذائب (H2CO3 <=> H2O + CO2). يتفكك حمض الكربونيك جزئياً مسبباً ارتفاعاً في ناقلية خط الأساس وظهور قمة كربونات عريضة تشوه قمم الأنيونات المجاورة. تتكون وحدة CRD من أنبوب غشائي نفاذ للغازات: ينفذ غاز CO2 بسرعة عبر جدران الغشاء نحو تيار تفريغ قلوي، مما يزيل أكثر من 98% من الكربونات قبل وصول السائل إلى كاشف الناقلية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Membrane Gas Transfer',
          labelAr: 'النفاذية الغشائية للغازات',
          iconName: 'Wind',
          titleEn: 'Selective Permeation of Carbonic Acid Vapors',
          titleAr: 'النفاذية الانتقائية لأبخرة حمض الكربونيك والغازات الذائبة',
          briefEn: 'Removes dissolved CO2 gas directly from the analytical stream without analyte loss.',
          briefAr: 'يزيل غاز ثاني أكسيد الكربون مباشرة من مجرى التحليل دون فقدان أي من أنيونات العينة.',
          explanationEn:
            'The CRD leverages Henry’s Law and thin silicone/Teflon AF gas-permeable hollow fiber membranes. Non-volatile ionic analytes (F-, Cl-, SO4 2-) cannot cross the hydrophobic poreless gas-transfer barrier, but uncharged CO2 gas diffuses across the partial pressure gradient into an alkaline sweep stream. The result is an ultra-flat baseline, even with carbonate-rich drinking water.',
          explanationAr:
            'تعتمد وحدة CRD على قانون هنري واستخدام ألياف مجوفة نفاذة للغازات من السيليكون والتفلون النانوي. الأنيونات غير المتطايرة والمشحونة كهربائياً لا يمكنها عبور الغشاء الكاره للماء، بينما ينفذ غاز CO2 غير المشحون بسرعة عبر تدرج الضغط الجزئي نحو تيار الغسيل القلوي. يؤدي ذلك إلى الحصول على خط أساس مستوٍ تماماً حتى مع عينات المياه الكلسية عالية الكربونات.',
          bulletPointsEn: [
            'Removes up to 98% of dissolved CO2 generated from suppressed sample carbonate.',
            'Eliminates the large interfering carbonate peak between chloride and sulfate.',
            'Linearizes calibration curves for trace anions in high-alkalinity waters.'
          ],
          bulletPointsAr: [
            'يزيل حتى 98% من غاز ثاني أكسيد الكربون الناتج عن تحول كربونات العينة.',
            'يلغي تداخل قمة الكربونات العريضة التي قد تغطي على قمم الكلوريد والنيتريت.',
            'يحسن خطية منحنيات المعايرة للأيونات الأثرية في المياه عالية القلوية.'
          ]
        }
      ]
    },

    // 9. THERMOSTATTED DIGITAL CONDUCTIVITY DETECTOR
    {
      id: 'conductivity_detector',
      nameEn: 'Thermostatted Digital Conductivity Detector',
      nameAr: 'كاشف الناقلية الكهربائية الرقمي المحمي حرارياً',
      subtitleEn: 'Micro-volume flow cell with dual platinum/gold electrodes and digital temperature compensation (± 0.001°C)',
      subtitleAr: 'خلية قياس ميكرونية مع أقطاب بلاتين/ذهب وتعويض حراري رقمي فائق الدقة (± 0.001 مئوية)',
      roleType: 'core',
      visualKey: 'conductivity_detector',
      mechanicalAnimation: true,
      descriptionEn:
        'The Conductivity Detector is the universal detector of Ion Chromatography. Because all ions carry electric current in solution, measuring the conductance between two micro-electrodes provides universal, non-destructive, and highly linear detection. The flow cell has an internal volume of less than 1 µL to preserve high chromatographic efficiency. Because conductivity changes by ~ 2% per degree Celsius, the cell is housed inside a heavy insulated thermal block maintained within ± 0.001°C with active digital temperature compensation.',
      descriptionAr:
        'كاشف الناقلية الكهربائية (Conductivity Detector) هو الكاشف الشامل والرئيسي في كروماتوغرافيا الأيونات. نظراً لأن جميع الأيونات تحمل شحنات كهربائية وتنقل التيار في المحاليل المائية، فإن قياس التوصيل الكهربائي بين قطبين ميكرونيين يوفر كشفاً كمياً شاملاً وغير متلف للعينة وذا استجابة خطية ممتازة. يبلغ حجم خلية القياس أقل من 1 ميكرولتر لمنع اتساع القمم. ولأن الناقلية تتغير بنسبة 2% لكل درجة حرارة مئوية، تُحفظ الخلية داخل كتلة حرارية معزولة ومضبوطة بدقة ± 0.001 مئوية مع تعويض حراري رقمي متقدم.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Conductometric Principle',
          labelAr: 'المبدأ الفيزيائي لقياس الناقلية',
          iconName: 'Activity',
          titleEn: 'Alternating-Current Conductance & Kohlrausch’s Law',
          titleAr: 'قياس التوصيل بالتيار المتناوب وقانون كولراوش للناقلية الأيونية',
          briefEn: 'High-frequency AC excitation prevents electrode polarization while measuring conductance in µS/cm.',
          briefAr: 'تيار متناوب عالي التردد يمنع استقطاب الأقطاب ويقيس الناقلية بوحدات الميكروسيمنز/سم بدقة نانوية.',
          explanationEn:
            'Conductance (G) is the reciprocal of resistance (1/R) and is measured in Siemens (S). The specific conductivity kappa = G · (L/A) = G · K_cell. To prevent electrochemical reactions and electrode fouling from direct current (DC), a high-frequency (10 kHz) alternating current (AC) waveform is applied across two passivation-free passivated platinum or 316-PEEK electrodes. Response obeys Kohlrausch’s law: total conductivity equals the sum of the concentrations of each ion multiplied by its limiting ionic equivalent conductance.',
          explanationAr:
            'الناقلية الكهربائية (G) هي مقلوب المقاومة (1/R) وتقاس بالسيمنز (S). الناقلية النوعية kappa = G × ثابت الخلية (K_cell). ولمنع حدوث تفاعلات كهركيميائية أو ترسبات على الأقطاب بفعل التيار المستمر، يُطبق تيار متناوب (AC) عالي التردد (10 كيلوهرتز) بين قطبين من البلاتين النقي. تخضع الإشارة لقانون كولراوش: الناقلية الكلية تساوي مجموع تراكيز الأيونات مضروبة في الناقلية المكافئة لكل أيون.',
          bulletPointsEn: [
            'Cell Volume: Microbore volume < 0.7 µL ensures zero band broadening.',
            'Dynamic Range: 0.001 µS/cm to 15,000 µS/cm with auto-ranging digital amplifiers.',
            'Temperature Coefficient: Electronic compensation normalized to 25°C (1.7% to 2.0% per °C).',
            'Electrodes: 316 Passivated Platinum or Gold with ceramic isolators.'
          ],
          bulletPointsAr: [
            'حجم خلية القياس: حجم ميكروني فائق الصغر < 0.7 ميكرولتر يضمن قمم حادة وخالية من التشتت.',
            'المدى الديناميكي: من 0.001 ميكروسيمنز/سم حتى 15,000 ميكروسيمنز/سم مع معايرة رقمية آلية.',
            'معامل التعويض الحراري: تعويض رقمي فوري يصحح القراءة إلى 25 درجة مئوية القياسية.',
            'الأقطاب: بلاتين نقي أو ذهب مع عوازل سيراميكية فائقة المقاومة للمحاليل الكيميائية.'
          ],
          sources: ['ASTM D5997 Standard Test Method for On-Line Conductivity', 'Dionex ICS Conductivity Detector Manual']
        },
        {
          id: 'how_it_works',
          labelEn: 'Thermal Stabilization',
          labelAr: 'الاستقرار الحراري والتعويض الرقمي',
          iconName: 'Thermometer',
          titleEn: 'Ultra-Precise Temperature Regulation Block',
          titleAr: 'كتلة العزل والتنظيم الحراري فائق الدقة',
          briefEn: 'Insulated block keeps cell temperature stable to ± 0.001°C to eliminate baseline drift.',
          briefAr: 'كتلة معزولة تحافظ على استقرار حرارة الخلية بدقة ± 0.001 مئوية لمنع أي انزياح في خط الأساس.',
          explanationEn:
            'A 1°C temperature fluctuation causes an apparent 2% shift in conductivity—which would translate to an unacceptable drift of 20 nS/cm during trace analysis. The detector embeds a Peltier thermostatic block and a high-speed microprocessor calculating digital temperature compensation in real-time.',
          explanationAr:
            'إن أي تغير طفيف في درجة الحرارة بمقدار 1 درجة مئوية يؤدي لتغير الناقلية بنسبة 2%، وهو ما يترجم إلى انزياح كبير في خط الأساس أثناء التحاليل الدقيقة. لذلك يحتوي الكاشف على عناصر بلتيير (Peltier) لتثبيت الحرارة ومعالج دقيق يقوم بتصحيح القراءات فورياً.',
          bulletPointsEn: [
            'Eliminates laboratory ambient diurnal temperature variations.',
            'Allows quantitation of sub-ppb fluoride and chloride in semiconductor ultrapure water.'
          ],
          bulletPointsAr: [
            'يعزل القياس تماماً عن تقلبات درجات حرارة المختبر بين النهار والليل.',
            'يتيح قياس الأيونات بتراكيز تحت جزء بالبليون في المياه فائقة النقاوة لصناعة الرقائق الإلكترونية.'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting Matrix',
          labelAr: 'جدول استكشاف الأعطال',
          iconName: 'AlertCircle',
          titleEn: 'Cell Contamination & Thermal Drift',
          titleAr: 'تلوث خلية الناقلية وتذبذب القراءات الحراري',
          briefEn: 'Diagnosing baseline noise, bubbling, and electrode fouling.',
          briefAr: 'تشخيص ضوضاء خط الأساس، تشكل الفقاعات داخل الخلية، واتساخ أقطاب البلاتين.',
          explanationEn:
            'Microscopic gas bubbles entering the conductivity cell cause massive sharp spikes on the chromatogram. Backpressure restrictor tubing prevents outgassing inside the cell.',
          explanationAr:
            'دخول فقاعات غاز مجهرية داخل خلية الناقلية يسبب قمم حادة شوكية وهمية (Spikes). لذلك يُركب أنبوب تضييق هيدروليكي عند مخرج الخلية لتوليد ضغط خلفي خفيف يمنع انفصال الغازات داخل الخلية.',
          troubleshooting: [
            {
              problem: 'Random Sharp Spikes Across Chromatogram or Cyclic Baseline Waves',
              problemAr: 'ظهور قمم شوكية حادة عشوائية (Spikes) أو موجات تذبذب دورية في خط الأساس',
              possibleCauses: [
                'Microscopic air or CO2 bubbles passing through the optical conductivity cell',
                'Loss of detector cell backpressure (missing restrictor coil at waste exit)',
                'Air drafts on detector enclosure or loose thermal insulation'
              ],
              possibleCausesAr: [
                'مرور فقاعات هواء أو غاز مجهرية عبر خلية كاشف الناقلية',
                'فقدان الضغط الخلفي لخلية الكاشف بسبب تلف أو نزع أنبوب التضييق عند مخرج التصريف',
                'تيارات هواء باردة تلامس جسم الكاشف أو عدم إغلاق باب حجرة الكاشف المعزولة'
              ],
              consequences: [
                'Erroneous integration of phantom peaks, failing automated batch calibrations'
              ],
              consequencesAr: [
                'تكامل خاطئ لقمم وهمية، فشل المعايرة التلقائية للدفعة وتكرار التحاليل'
              ],
              verificationSteps: [
                'Install a 0.25 mm ID PEEK backpressure coil (30–50 psi) on cell exit port to keep gases dissolved',
                'Clean cell by flushing with 1 M Nitric acid for 10 minutes at 0.5 mL/min (suppressor disconnected)',
                'Ensure detector compartment door is tightly latched during analytical runs'
              ],
              verificationStepsAr: [
                'تأكد من تركيب ملف ضغط خلفي من PEEK عند مخرج الخلية لتوليد 30-50 psi تمنع تشكل الفقاعات',
                'نظّف خلية الكاشف بضخ حمض النتريك 1M لمدة 10 دقائق بتدفق منخفض (مع فصل المخمد لتجنب تلفه)',
                'تأكد من إغلاق باب حجرة الكاشف المعزولة بإحكام أثناء تشغيل التحاليل'
              ]
            }
          ]
        }
      ]
    },

    // 10. EFFLUENT WASTE & SUPPRESSOR REGENERANT RECYCLE LINE
    {
      id: 'ic_waste_recycle',
      nameEn: 'Effluent Waste & Suppressor Recycle System',
      nameAr: 'خط تصريف السوائل وتدوير ماء التخميد (Recycle System)',
      subtitleEn: 'Closed-loop fluidic line recycling suppressed cell effluent into the suppressor regenerant chamber',
      subtitleAr: 'دائرة هيدروليكية مغلقة تعيد تدوير السائل المتعادل من الكاشف إلى حجرات المخمّد الأيوني',
      roleType: 'core',
      visualKey: 'ic_waste_recycle',
      mechanicalAnimation: false,
      descriptionEn:
        'Modern Ion Chromatography operates in an elegant sustainable closed-loop called "Water Recycle Mode". Because the suppressed fluid exiting the conductivity detector has already been converted into high-purity neutral water, it is routed via PEEK tubing back into the suppressor regenerant chambers. This provides the continuous water source required for electrolytic water splitting without consuming external deionized water or generating hazardous chemical waste.',
      descriptionAr:
        'تعمل أجهزة كروماتوغرافيا الأيونات الحديثة بنظام مستدام يعرف باسم "وضع تدوير الماء الذاتي" (Water Recycle Mode). نظراً لأن السائل الخارج من كاشف الناقلية قد تحول بالفعل بعد التخميد إلى ماء متعادل فائق النقاوة، فإنه يُوجّه عبر أنبوب PEEK ليعود إلى حجرات التجديد في المخمّد الأيوني. يوفر هذا تدفقاً مستمراً للماء اللازم لعملية الشطر الإلكتروليتي دون الحاجة لمصدر ماء نقي إضافي ودون إنتاج نفايات كيميائية خطرة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Green Analytical Chemistry',
          labelAr: 'الكيمياء التحليلية الخضراء',
          iconName: 'Droplets',
          titleEn: 'Closed-Loop Electrolytic Water Conservation',
          titleAr: 'الحفاظ على الماء وتدوير السائل في دائرة مغلقة خالية من الكواشف',
          briefEn: 'Recycles neutral detector effluent back into the suppressor to eliminate external water lines.',
          briefAr: 'يعيد تدوير السائل المتعادل إلى المخمد لتوفير الماء وإلغاء الحاجة لخطوط مياه خارجية.',
          explanationEn:
            'In conventional chemical suppression, liters of sulfuric acid regenerant were consumed daily. With Water Recycle Mode, the suppressed eluent serves as the electrolysis feed, producing oxygen and hydrogen gases along with fresh hydronium ions before safely venting to the laboratory waste container.',
          explanationAr:
            'في أنظمة التخميد الكيميائية القديمة، كان المختبر يستهلك لترات من حمض الكبريتيك المركز يومياً لغسيل المخمد. أما في وضع التدوير الذاتي الحديث، فإن الطور المتعادل نفسه يُستخدم كوقود للتحليل الكهربائي، مطلقاً غازي الهيدروجين والأكسجين وأيونات الهيدرونيوم قبل أن يخرج بأمان نحو عبوة تصريف الفاقد.',
          bulletPointsEn: [
            'Eliminates external peristaltic pumps and sulfuric acid regenerant bottles.',
            'Self-sustaining continuous operation for up to one month on a single bottle of water.',
            'Waste container fitted with level sensor and carbon charcoal vapor trap.'
          ],
          bulletPointsAr: [
            'يلغي الحاجة لمضخات تمعجية خارجية وعبوات حمض الكبريتيك الكيميائي.',
            'تشغيل مستمر ذاتي يدوم حتى شهر كامل باستخدام قارورة ماء نقي واحدة في الخزان.',
            'عبوة تصريف الفاقد مزودة بحساس لمستوى السائل وفلتر كربوني لمنع انبعاث الأبخرة.'
          ]
        }
      ]
    },

    // 11. CHROMATOGRAPHY DATA SYSTEM (CDS) WORKSTATION
    {
      id: 'ic_workstation',
      nameEn: 'Ion Chromatography Data System & Water Chemistry Workstation',
      nameAr: 'محطة معالجة البيانات وتكامل القمم الأيونية (CDS Workstation)',
      subtitleEn: 'Comprehensive analytical software (Chromeleon / MagIC Net) for automated ion identification and water balance',
      subtitleAr: 'برمجيات متقدمة لمعالجة الإشارات والتعرف الآلي على الأيونات وحساب التوازن الأيوني للمياه',
      roleType: 'core',
      visualKey: 'ic_workstation',
      mechanicalAnimation: false,
      descriptionEn:
        'The Chromatography Data System (CDS) workstation controls the complete IC system, programs electrolytic gradients, collects real-time 100 Hz conductivity data, performs automated peak deconvolution, and computes specialized water chemistry metrics—including Total Dissolved Solids (TDS), Cation-Anion Balance (Ion Balance error < 5%), and automated compliance reporting for EPA Method 300.0, ISO 10304, and pharmacopeial monographs.',
      descriptionAr:
        'محطة معالجة البيانات وتكامل القمم الأيونية (CDS Workstation) تدير نظام IC بالكامل، وتبرمج تدرجات التوليد الإلكتروليتي، وتسجل قراءات الناقلية بمعدل 100 هرتز في الوقت الحقيقي، وتجري معالجة وحساب مساحات القمم الأيونية تلقائياً. كما تحسب مؤشرات كيمياء المياه المتخصصة مثل المواد الصلبة الذائبة الكلية (TDS)، ونسبة خطأ التوازن الشاردي (Ion Balance < 5%)، وتصدر تقارير المطابقة الرسمية للمواصفات العالمية مثل EPA 300.0 و ISO 10304 ودساتير الأدوية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'CDS Data Intelligence',
          labelAr: 'ذكاء معالجة البيانات الكروماتوغرافية',
          iconName: 'FileText',
          titleEn: 'Digital Peak Integration & Ion Balance Calculation',
          titleAr: 'تكامل القمم الرقمي وحساب ميزان الأيونات الكهربائي في المياه',
          briefEn: 'Processes multi-ion chromatograms, retention time windows, and water chemistry equilibria.',
          briefAr: 'يعالج كروماتوغرامات الأيونات المتعددة، ويحدد نوافذ الاحتفاظ، ويحسب التوازن الشاردي للعينات.',
          explanationEn:
            'In environmental and drinking water analysis, the validity of a complete test is verified by the Electroneutrality Principle: sum of milliequivalents of cations must equal sum of milliequivalents of anions within ± 5%. The IC CDS performs this calculation automatically, flagging matrix interferences or unmeasured ionic species (such as organic acids or bicarbonate).',
          explanationAr:
            'في تحاليل المياه البيئية ومياه الشرب، يتم التحقق من صحة الفحص عبر مبدأ التعادل الكهربائي (Electroneutrality): يجب أن يتساوى مجموع ملي مكافئات الكاتيونات مع مجموع ملي مكافئات الأنيونات بنسبة خطأ أقل من ± 5%. يقوم برنامج CDS بهذا الحساب تلقائياً وينبه المحلل في حال وجود تداخلات أو أيونات مجهولة غير مقاسة (مثل الأحماض العضوية أو البيكربونات).',
          bulletPointsEn: [
            'Automated 7-Anion (F-, Cl-, NO2-, Br-, NO3-, PO4 3-, SO4 2-) and 6-Cation (Li+, Na+, NH4+, K+, Mg2+, Ca2+) peak recognition.',
            'Audit trails with 21 CFR Part 11 electronic signatures and data integrity compliance.',
            'Automated calibration curves with linear and quadratic weighting models (R2 > 0.9995).'
          ],
          bulletPointsAr: [
            'تعرف آلي على 7 أنيونات قياسية (فلوريد، كلوريد، نيتريت، بروميد، نترات، فوسفات، كبريتات) و 6 كاتيونات (ليثيوم، صوديوم، أمونيوم، بوتاسيوم، مغنيسيوم، كالسيوم).',
            'سجل تدقيق كامل متوافق مع معايير 21 CFR Part 11 للتوقيع الإلكتروني وسلامة البيانات المخبرية.',
            'منحنيات معايرة آلية بمعادلات خطية ونماذج تربيعية متقدمة بمعامل ارتباط فائق (R2 > 0.9995).'
          ],
          sources: ['EPA Method 300.0 (Determination of Inorganic Anions)', 'ISO 10304-1 Water Quality by Ion Chromatography']
        }
      ]
    }
  ]
};
