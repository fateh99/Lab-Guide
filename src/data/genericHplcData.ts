import { Instrument, Component } from '../types/models';

export const GENERIC_HPLC_DATA: Instrument = {
  id: 'generic_hplc',
  nameEn: 'HPLC System',
  nameAr: 'نظام كروماتوغرافيا السائل عالية الأداء HPLC',
  techniqueEn: 'High Performance Liquid Chromatography',
  techniqueAr: 'High Performance Liquid Chromatography (HPLC)',
  taglineEn: 'Explore the instrument from the outside in.',
  taglineAr: 'استكشف الجهاز التحليلي من الخارج إلى أدق المكونات الداخلية.',
  descriptionEn: 
    'High Performance Liquid Chromatography (HPLC) is an analytical chemistry technique used to separate, identify, and quantify each component in a chemical mixture. A liquid solvent (mobile phase) carries the sample through a column packed with solid adsorbent material (stationary phase), where each analyte interacts differently, causing separation before reaching an optical or physical detector.',
  descriptionAr:
    'كروماتوغرافيا السائل عالية الأداء (HPLC) هي تقنية كيميائية تحليلية تُستخدم لفصل وتحديد وتعيين كميات المركبات في مزيج كيميائي. يقوم سائل مذيب (الطور المتحرك) بنقل العينة عبر عمود محشو بمادة صلبة ممتزة (الطور الساكن)، حيث تتفاعل مكونات العينة بدرجات متفاوتة مما يؤدي لانفصالها قبل وصولها إلى الكاشف.',
  workflowStepsEn: [
    'Mobile Phase Reservoirs',
    'Vacuum Degasser',
    'High-Pressure Pump',
    'Mixer & Pulse Damper',
    'Sample Injector / Autosampler',
    'Chromatographic Column (in Oven)',
    'Detector (UV / PDA / FLD)',
    'Flow Cell & Signal Transduction',
    'Data System & Waste'
  ],
  workflowStepsAr: [
    'خزانات الطور المتحرك (Mobile Phase)',
    'وحدة إزالة الغازات (Degasser)',
    'مضخة الضغط العالي (Pump)',
    'الخلاط الهيدروليكي (Mixer)',
    'حاقن العينات (Injector / Autosampler)',
    'عمود الفصل الكروماتوغرافي (Column)',
    'الكاشف التحليلي (Detector)',
    'خلية التدفق الضوئي (Flow Cell)',
    'نظام معالجة البيانات وتصريف الفضلات (Waste)'
  ],
  structuralHotspots: [
    {
      id: 'spot_mobile_phase',
      componentId: 'mobile_phase',
      labelEn: 'Mobile Phase Reservoir',
      labelAr: 'خزان المذيب / الطور المتحرك',
      roleType: 'core',
      x: 0.50,
      y: 0.12,
    },
    {
      id: 'spot_degasser',
      componentId: 'degasser',
      labelEn: 'Degasser Unit',
      labelAr: 'وحدة إزالة الغازات Degasser',
      roleType: 'core',
      x: 0.72,
      y: 0.24,
    },
    {
      id: 'spot_pump',
      componentId: 'pump',
      labelEn: 'High-Pressure Pump',
      labelAr: 'مضخة الضغط العالي Pump',
      roleType: 'core',
      x: 0.28,
      y: 0.38,
    },
    {
      id: 'spot_mixer',
      componentId: 'mixer',
      labelEn: 'Gradient Mixer',
      labelAr: 'خلاط التدرج Mixer',
      roleType: 'optional_config',
      x: 0.44,
      y: 0.38,
    },
    {
      id: 'spot_injector',
      componentId: 'autosampler',
      labelEn: 'Sample Injector / Autosampler',
      labelAr: 'الحاقن الآلي للعينات Autosampler',
      roleType: 'core',
      x: 0.74,
      y: 0.45,
    },
    {
      id: 'spot_column_oven',
      componentId: 'column_oven',
      labelEn: 'Column Oven',
      labelAr: 'فرن ضبط حرارة العمود',
      roleType: 'optional_config',
      x: 0.28,
      y: 0.65,
    },
    {
      id: 'spot_column',
      componentId: 'column',
      labelEn: 'Analytical Column',
      labelAr: 'عمود الفصل التحليلي Column',
      roleType: 'core',
      x: 0.42,
      y: 0.65,
    },
    {
      id: 'spot_detector',
      componentId: 'detector',
      labelEn: 'Optical / Physical Detector',
      labelAr: 'الكاشف التحليلي Detector',
      roleType: 'core',
      x: 0.72,
      y: 0.68,
    },
    {
      id: 'spot_flow_cell',
      componentId: 'flow_cell',
      labelEn: 'Detector Flow Cell',
      labelAr: 'خلية التدفق Flow Cell',
      roleType: 'core',
      x: 0.58,
      y: 0.72,
    },
    {
      id: 'spot_waste',
      componentId: 'waste_system',
      labelEn: 'Waste / Drainage System',
      labelAr: 'نظام تصريف الفضلات Waste',
      roleType: 'core',
      x: 0.42,
      y: 0.88,
    },
    {
      id: 'spot_workstation',
      componentId: 'workstation',
      labelEn: 'Data System / Workstation',
      labelAr: 'محطة العمل وبرمجيات البيانات',
      roleType: 'core',
      x: 0.50,
      y: 0.28,
    },
  ],
  components: [
    // 1. PUMP (PRIMARY MODULE FOR DEEP HIERARCHICAL DEMO)
    {
      id: 'pump',
      nameEn: 'Solvent Delivery Pump',
      nameAr: 'مضخة إمداد المذيبات (Solvent Pump)',
      subtitleEn: 'High-pressure reciprocating hydraulic displacement mechanism',
      subtitleAr: 'آلية إزاحة هيدروليكية ترددية عالية الضغط لتوصيل المذيبات',
      roleType: 'core',
      visualKey: 'pump_module',
      mechanicalAnimation: true,
      descriptionEn: 'The solvent delivery pump forces liquid mobile phase through the tightly packed stationary phase bed inside the chromatographic column at a strictly controlled flow rate and pressure (typically 5 to 40+ MPa).',
      descriptionAr: 'تقوم مضخة توصيل المذيب بدفع الطور المتحرك السائل عبر عمود الفصل المحشو بجسيمات الطور الساكن الدقيقة بمعدل تدفق وضغط متحكم بهما بدقة فائقة (عادة بين 5 إلى أكثر من 40 MPa).',
      subComponentIds: ['pump_head'],
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Definition of an HPLC Pump',
          titleAr: 'تعريف مضخة الكروماتوغرافيا السائلة HPLC',
          briefEn: 'The core hydraulic heart of the liquid chromatography system responsible for constant volumetric delivery.',
          briefAr: 'القلب الهيدروليكي لنظام الكروماتوغرافيا المسؤول عن التوصيل الحجمي الثابت للمذيبات.',
          explanationEn: 'In high-performance liquid chromatography, the mobile phase cannot flow by gravity due to the extreme hydraulic resistance of sub-micron packed particles in the column. The pump generates the force needed to overcome this resistance while maintaining a smooth, pulse-free flow rate.',
          explanationAr: 'في كروماتوغرافيا السائل عالية الأداء، لا يمكن للمذيب أن يتدفق بفعل الجاذبية بسبب المقاومة الهيدروليكية الشديدة لجسيمات الحشوة الميكرونية داخل العمود. تقوم المضخة بتوليد القوة المطلوبة للتغلب على هذه المقاومة مع الحفاظ على تدفق سلس وخالٍ من النبضات.',
          bulletPointsEn: [
            'Provides flow rates typically ranging from 0.05 to 5.0 mL/min for analytical scales.',
            'Withstands operating backpressures up to 40 MPa (400 bar) or up to 100+ MPa in UHPLC.',
            'Must maintain volumetric precision within ±0.1% RSD to guarantee reproducible retention times.'
          ],
          bulletPointsAr: [
            'توفر معدلات تدفق تتراوح عادة بين 0.05 إلى 5.0 mL/min للتطبيقات التحليلية.',
            'تتحمل ضغوطاً تشغيلية عكسية تصل إلى 40 MPa (400 bar) أو أكثر من 100 MPa في تقنية UHPLC.',
            'يجب أن تحافظ على دقة حجمية بانحراف معياري نسبي ±0.1% RSD لضمان ثبات أزمنة الاستبقاء.'
          ],
          sources: ['HPLC Fundamentals & Engineering Principles', 'Analytical Chemistry Standard Textbooks']
        },
        {
          id: 'function',
          labelEn: 'Function',
          labelAr: 'الوظيفة التشغيلية',
          iconName: 'Activity',
          titleEn: 'Operational Function of the Pump',
          titleAr: 'الوظيفة التشغيلية لمضخة HPLC',
          briefEn: 'Continuous, pulse-free volumetric delivery of mobile phase through the analytical flow path.',
          briefAr: 'التوصيل الحجمي المستمر والخالي من النبض للطور المتحرك عبر مسار التدفق التحليلي.',
          explanationEn: 'The pump draws degassed solvent from reservoirs, compresses it to system operating pressure, and delivers it downstream through the injector, column, and detector. Under gradient elution, it blends multiple solvents in precise proportions according to a programmed time curve.',
          explanationAr: 'تسحب المضخة المذيب المزال الغازات منه، وتضغطه إلى ضغط تشغيل النظام، وتوصله بسلاسة عبر الحاقن والعمود والكاشف. وفي الفصل التدرجي (Gradient Elution)، تخلط عدة مذيبات بنسب مبرمجة بدقة فائقة عبر الزمن.',
          bulletPointsEn: [
            'Suction Stroke: Creates negative pressure to draw solvent into displacement chamber.',
            'Compression Stroke: Drives pressurized mobile phase through the outlet check valve.',
            'Electronic or mechanical pulsation dampening prevents baseline detector ripple.'
          ],
          bulletPointsAr: [
            'شوط السحب: يولد ضغطاً سالباً لسحب المذيب داخل غرفة الإزاحة عبر صمام السحب.',
            'شوط الانضغاط: يدفع المذيب المضغوط عبر صمام الطرد نحو مسار التحليل.',
            'تخميد النبضات إلكترونياً أو ميكانيكياً لمنع حدوث تموجات في خط الأساس للكاشف.'
          ],
          sources: ['Chromatography Engineering Principles']
        },
        {
          id: 'importance',
          labelEn: 'Importance',
          labelAr: 'الأهمية في التحليل',
          iconName: 'ShieldAlert',
          titleEn: 'Why Pump Stability Matters in Chromatography',
          titleAr: 'أهمية استقرار المضخة في النتائج الكروماتوغرافية',
          briefEn: 'Retention time repeatability and quantitative peak area accuracy rely directly on pump performance.',
          briefAr: 'تعتمد دقة أزمنة الاستبقاء ومساحات القمم الحسابية مباشرة على استقرار تدفق المضخة.',
          explanationEn: 'Chromatographic compound identification is based on retention time (tR). If mobile phase velocity fluctuates even by 1%, retention times drift, making automated peak identification fail. Furthermore, in concentration-sensitive detectors, flow instability causes baseline noise and quantitative errors.',
          explanationAr: 'يعتمد تحديد هوية المركبات الكروماتوغرافية على زمن الاستبقاء (tR). إذا تذبذب معدل التدفق بنسبة 1% فقط، فإن أزمنة الاستبقاء ستنحرف، مما يفشل برمجيات التعرف الآلي على القمم. بالإضافة إلى ذلك، يسبب عدم استقرار التدفق ضوضاء في خط الأساس وأخطاء في الحساب الكمي.',
          bulletPointsEn: [
            'Retention Time Stability: Constant velocity keeps analyte peak positions locked across batches.',
            'Peak Area Precision: Consistent mobile phase delivery ensures reliable integration.',
            'Gradient Reproducibility: Accurate solvent proportioning ensures consistent selectivity.'
          ],
          bulletPointsAr: [
            'ثبات زمن الاستبقاء: السرعة الثابتة تحافظ على مواقع قمم المركبات متطابقة عبر العينات.',
            'دقة مساحة القمة: التدفق المتسق يضمن تكاملاً وحساباً دقيقاً للتركيز.',
            'تكرارية التدرج: دقة نسب المذيبات تضمن ثبات انتقائية الفصل عبر الزمن.'
          ],
          sources: ['Pharmacopoeia System Suitability Guidelines (USP / Ph. Eur.)']
        },
        {
          id: 'types',
          labelEn: 'Types',
          labelAr: 'أنواع المضخات',
          iconName: 'Layers',
          titleEn: 'Common HPLC Pump Architectures',
          titleAr: 'الأنماط والتصاميم الشائعة لمضخات HPLC',
          briefEn: 'Reciprocating piston pumps dominate modern analytical laboratories.',
          briefAr: 'تهيمن مضخات المكابس الترددية على المختبرات التحليلية الحديثة.',
          explanationEn: 'While early liquid chromatography utilized constant-pressure pneumatic or syringe displacement pumps, virtually all modern analytical systems employ reciprocating plunger designs for continuous operation and unlimited reservoir capacity.',
          explanationAr: 'في حين استخدمت الأجهزة القديمة مضخات هوائية أو مضخات محاقن ذات سعة محدودة، تعتمد كافة الأنظمة التحليلية الحديثة تقريباً على مضخات المكابس الترددية للعمل المستمر وسعة المذيب غير المحدودة.',
          bulletPointsEn: [
            'Dual Parallel Piston: Two identical heads operate 180° out of phase; head 1 dispenses while head 2 fills.',
            'Dual Serial Piston: Primary head draws and pre-compresses; secondary head delivers pulse-free flow.',
            'Quaternary Low-Pressure Gradient: Single pump with multi-channel proportioning valves before intake.',
            'Binary High-Pressure Gradient: Two independent high-pressure pumps blending after discharge.'
          ],
          bulletPointsAr: [
            'المكبس المزدوج المتوازي (Parallel Dual Piston): يعمل رأسان بإزاحة طورية 180°، أحدهما يضخ بينما الآخر يملأ.',
            'المكبس المزدوج التسلسلي (Serial Dual Piston): الرأس الأول يسحب ويضغط مسبقاً، بينما الرأس الثاني يضخ تدفقاً مستمراً.',
            'المضخة الرباعية منخفضة الضغط (Quaternary): مضخة واحدة مع صمامات تناسب تمزج 4 مذيبات قبل السحب.',
            'المضخة الثنائية عالية الضغط (Binary): مضختان مستقلتان عالياتا الضغط تمزجان المذيب بعد الطرد.'
          ],
          sources: ['HPLC Technology & Instrumentation Review']
        },
        {
          id: 'how_it_works',
          labelEn: 'How It Works',
          labelAr: 'آلية العمل الميكانيكية',
          iconName: 'Settings',
          titleEn: 'Mechanical Principle of Reciprocating Displacement',
          titleAr: 'المبدأ الميكانيكي للإزاحة الترددية',
          briefEn: 'A motor-driven cam drives a sapphire or ceramic plunger in and out of a displacement cavity.',
          briefAr: 'محرك دقيق يقود كامة تحرك قضيب الياقوت أو السيراميك ذهاباً وإياباً داخل تجويف الضخ.',
          explanationEn: 'The reciprocating plunger moves linearly inside a stainless steel or titanium pump head cavity. As the plunger retracts, the inlet check valve opens and solvent fills the cavity. As the plunger advances, the inlet valve seals shut, the outlet valve opens, and fluid is driven into the high-pressure system.',
          explanationAr: 'يتحرك المكبس خطياً داخل تجويف رأس المضخة المصنوع من الفولاذ أو التيتانيوم. عند تراجع المكبس، يفتح صمام السحب ويملأ المذيب التجويف. وعند تقدم المكبس، ينغلق صمام السحب بفعل الضغط ويفتح صمام الطرد ليدفع السائل نحو مسار التحليل عالي الضغط.',
          sources: ['Instrument Engineering Fundamentals']
        },
        {
          id: 'materials',
          labelEn: 'Materials',
          labelAr: 'المواد المصنعة',
          iconName: 'Cpu',
          titleEn: 'Engineering Materials in HPLC Pumps',
          titleAr: 'المواد الهندسية المستخدمة في تصنيع المضخات',
          briefEn: 'Selected for extreme chemical inertness, high yield strength, and wear resistance.',
          briefAr: 'تم اختيار المواد لتحقيق أعلى خمول كيميائي ومقاومة للتآكل والضغوط العالية.',
          explanationEn: 'Because pumps contact harsh organic solvents (methanol, acetonitrile, THF) and corrosive buffer salts, all fluid-contacting surfaces must remain completely unreactive. No single material is used everywhere; rather, specific materials are matched to mechanical roles.',
          explanationAr: 'نظراً لأن المضخة تلامس مذيبات عضوية قاسية (مثل الميثانول والأسيتونيتريل) ومحاليل منظمة ملحية، يجب أن تكون جميع الأسطح الملامسة للسائل خاملة كيميائياً تماماً.',
          bulletPointsEn: [
            'Pump Head Body: 316-grade stainless steel (standard) or titanium / Hastelloy (biocompatible).',
            'Plunger Rod: Single-crystal sapphire or high-purity zirconia ceramic (Mohs hardness 9).',
            'High-Pressure Seal: UHMW-PE (Ultra-High Molecular Weight Polyethylene) or PTFE composite.',
            'Check Valve Balls & Seats: Precision synthetic ruby balls and optical sapphire seats.'
          ],
          bulletPointsAr: [
            'جسم رأس المضخة: فولاذ مقاوم للصدأ SUS316L (قياسي) أو التيتانيوم / Hastelloy (للتطبيقات الحيوية).',
            'قضيب المكبس: ياقوت صناعي أحادي البلورة أو سيراميك الزركونيا (صلابة موهس 9).',
            'مانع تسريب الضغط العالي: بوليمر UHMW-PE فائق الوزن الجزيئي أو مركبات PTFE المدعمة.',
            'كريات ومقار صمامات عدم الرجوع: كريات ياقوت أحمر صناعي ومقار ياقوت أزرق أملس.'
          ],
          sources: ['Materials Science in Analytical Instrumentation']
        },
        {
          id: 'common_problems',
          labelEn: 'Common Problems',
          labelAr: 'استكشاف الأعطال الشائعة',
          iconName: 'AlertCircle',
          titleEn: 'Pump Troubleshooting & Failure Modes',
          titleAr: 'استكشاف أعطال المضخة وأنماط الفشل الهيدروليكي',
          briefEn: 'System pressure and flow rate symptoms provide immediate clues for diagnosis.',
          briefAr: 'توفر أعراض ضغط النظام ومعدل التدفق مؤشرات تشخيصية مباشرة.',
          explanationEn: 'Troubleshooting HPLC pumps requires isolating hydraulic components. Symptoms are clues, not automatic diagnoses; always verify against official instrument documentation.',
          explanationAr: 'يتطلب استكشاف أعطال مضخات HPLC عزل المكونات الهيدروليكية خطوة بخطوة. الأعراض هي مؤشرات استدلالية وليست تشخيصاً حتمياً، ويجب دائماً الرجوع لوثائق الخدمة الرسمية.',
          troubleshooting: [
            {
              problem: 'Pressure Fluctuation (Periodic cycling or irregular pressure drops)',
              problemAr: 'تذبذب الضغط (تذبذب دوري منتظم أو هبوط مفاجئ في الضغط)',
              possibleCauses: [
                'Air bubbles trapped inside pump head displacement chamber',
                'Inlet or outlet check valve ball sticking or contaminated',
                'Worn plunger seal allowing pressure leakage on delivery stroke',
                'Insufficient solvent degassing from degasser unit'
              ],
              possibleCausesAr: [
                'فقاعات هواء محتجزة داخل حجرة إزاحة رأس المضخة',
                'التصاق أو تلوث كرية صمام عدم الرجوع (السحب أو الطرد)',
                'تآكل مانع تسريب المكبس مما يسبب تسرباً أثناء شوط الضغط',
                'عدم كفاية إزالة الغازات من المذيب عبر وحدة Degasser'
              ],
              consequences: [
                'Retention time instability and peak area reproducibility failure',
                'Cyclic baseline ripple matching pump piston frequency'
              ],
              consequencesAr: [
                'عدم استقرار أزمنة الاستبقاء وفشل تكرارية مساحات القمم',
                'تموج دوري في خط الأساس يتوافق مع تردد شوط مكبس المضخة'
              ],
              verificationSteps: [
                'Perform high-flow purge with degassed isopropanol to expel micro-bubbles.',
                'Sonicate check valves in solvent to clear particulate debris.',
                'Inspect seal wash lines for visible liquid leakage.'
              ],
              verificationStepsAr: [
                'تنفيذ عملية تطهير Purge بمعدل تدفق مرتفع بمذيب Isopropanol لطرد الفقاعات.',
                'تنظيف صمامات عدم الرجوع بالموجات فوق الصوتية (Sonicate) في المذيب لإزالة الشوائب.',
                'فحص خطوط غسيل موانع التسريب للتأكد من عدم وجود تسرب سائل مرئي.'
              ]
            },
            {
              problem: 'Abnormally High System Pressure',
              problemAr: 'ارتفاع الضغط عن المعدل الطبيعي بشكل حاد',
              possibleCauses: [
                'Blocked column inlet frit or guard column',
                'Clogged inline filter between pump and injector',
                'Precipitation of buffer salts upon mixing with organic solvent',
                'Crimped or restricted stainless steel capillary tubing'
              ],
              possibleCausesAr: [
                'انسداد فريتة مدخل العمود التحليلي أو عمود الحماية Guard Column',
                'انسداد الفلتر الداخلي المضمن (Inline filter) بين المضخة والحاقن',
                'ترسب أملاح المحاليل المنظمة عند خلطها بمذيب عضوي مرتفع النسبة',
                'انسداد أو انحناء في الأنابيب الشعرية المصنوعة من الفولاذ المقاوم للصدأ'
              ],
              consequences: [
                'System triggers emergency over-pressure alarm and shuts down',
                'Accelerated wear on pump seals and risk of capillary fitting leaks'
              ],
              consequencesAr: [
                'إطلاق جهاز الإنذار وتوقف النظام لحماية العمود من التلف',
                'تسارع تآكل موانع التسريب وخطر انفصال أو تسرب وصلات الأنابيب'
              ],
              verificationSteps: [
                'Disconnect column inlet to verify whether pressure drops to zero (isolates column).',
                'Flush system with warm HPLC-grade water if buffer precipitation is suspected.'
              ],
              verificationStepsAr: [
                'فصل مدخل العمود وملاحظة هبوط الضغط (لعزل سبب الانسداد وتحديده في العمود أو قبله).',
                'غسل النظام بالماء النقي الدافئ لإذابة الأملاح المترسبة في حال الاشتباه بتبلورها.'
              ]
            },
            {
              problem: 'Low or Zero Pressure Generation',
              problemAr: 'انخفاض حاد في الضغط أو عدم توليد أي ضغط',
              possibleCauses: [
                'Liquid reservoir ran dry, introducing air throughout pump heads',
                'Major fitting leak upstream of the analytical column',
                'Check valve ball stuck wide open due to dry buffer crystallization',
                'Plunger fractured or crosshead mechanical coupling failure'
              ],
              possibleCausesAr: [
                'نفاد المذيب من القارورة ودخول الهواء إلى كامل حجرات المضخة',
                'تسرب سائل كبير عند أحد الوصلات قبل العمود التحليلي',
                'التصاق كرية صمام عدم الرجوع في وضع الفتح التام بسبب تبلور جاف للأملاح',
                'كسر في قضيب المكبس أو عطل في الوصلة الميكانيكية للمحرك'
              ],
              consequences: [
                'Zero mobile phase flow reaching the column; chromatography stops',
                'Analytes fail to elute'
              ],
              consequencesAr: [
                'توقف تدفق الطور المتحرك بالكامل وتوقف عملية الفصل الكروماتوغرافي',
                'فشل خروج المركبات وظهور خط أساس مسطح تماماً دون قمم'
              ],
              verificationSteps: [
                'Check solvent level in bottle and refill.',
                'Prime pump head using a syringe attached to the purge valve.',
                'Inspect head area for liquid pools.'
              ],
              verificationStepsAr: [
                'التحقق من مستوى المذيب في القوارير وإعادة ملئها.',
                'تحضير المضخة وسحب السائل بواسطة محقنة موصولة بصمام التنفيس Purge valve.',
                'فحص منطقة رأس المضخة للتأكد من عدم وجود تجمعات سائل ناتجة عن كسر أو تسرب.'
              ]
            }
          ],
          sources: ['HPLC Troubleshooting Guide', 'Instrument Service Documentation']
        },
        {
          id: 'maintenance',
          labelEn: 'Maintenance',
          labelAr: 'إجراءات الصيانة',
          iconName: 'Wrench',
          titleEn: 'Routine & Preventive Maintenance for Pumps',
          titleAr: 'الصيانة الروتينية والوقائية لمضخات HPLC',
          briefEn: 'Proper seal washing and scheduled replacement prevent costly hydraulic downtime.',
          briefAr: 'غسيل موانع التسريب بانتظام والاستبدال الدوري يمنعان الأعطال المكلفة.',
          explanationEn: 'The pump contains dynamic moving parts under continuous mechanical and hydraulic stress. Preventive maintenance focuses on keeping plungers clean and replacing seals before failure.',
          explanationAr: 'تحتوي المضخة على أجزاء متحركة تخضع لإجهاد ميكانيكي وهيدروليكي مستمر. تركز الصيانة الوقائية على الحفاظ على نظافة المكابس واستبدال موانع التسريب قبل حدوث التلف.',
          bulletPointsEn: [
            'Daily: Inspect seal wash reservoir (typically 10% isopropanol in water) and ensure lines are flowing.',
            'Routine: Perform purge sequence and monitor pressure ripple percentage.',
            'Preventive: Replace high-pressure plunger seals every 6–12 months or when leakage is detected.',
            'Service Level: Motor cam drive alignment and pressure transducer calibration must follow service manuals.'
          ],
          bulletPointsAr: [
            'يومياً: فحص خزان غسيل موانع التسريب (عادة 10% إيزوبروبانول في الماء) والتأكد من تدفقه.',
            'روتينياً: إجراء دورة التطهير Purge ومراقبة نسبة تموج الضغط (Pressure ripple).',
            'وقائياً: استبدال موانع تسريب المكبس كل 6 إلى 12 شهراً أو عند ملاحظة أي تسرب سائل.',
            'مستوى مهندس الخدمة: معايرة محرك الكامة ومحول الضغط تتطلب اتباع دليل الصيانة المعتمد.'
          ],
          sources: ['Standard Laboratory Operating Procedures (SOP)']
        },
        {
          id: 'safety',
          labelEn: 'Safety',
          labelAr: 'إرشادات السلامة',
          iconName: 'ShieldAlert',
          titleEn: 'Safety Precautions During Pump Operation & Service',
          titleAr: 'احتياطات السلامة أثناء تشغيل وصيانة المضخة',
          briefEn: 'Never disconnect pressurized fittings; confirm zero pressure before opening.',
          briefAr: 'لا تفك التوصيلات تحت الضغط أبداً؛ تأكد من وصول الضغط إلى الصفر قبل الفتح.',
          explanationEn: 'HPLC pumps store significant potential energy under hydraulic pressures exceeding 40 MPa. Spraying solvent can cause eye injury or fire hazards with flammable organic solvents.',
          explanationAr: 'تخزن مضخات HPLC طاقة كامنة هائلة تحت ضغوط هيدروليكية تتجاوز 40 MPa. قد يتسبب رذاذ المذيب المضغوط في إصابات خطيرة للعينين أو مخاطر حريق مع المذيبات العضوية القابلة للاشتعال.',
          bulletPointsEn: [
            'Always depressurize to 0.0 MPa before loosening any tubing fitting or check valve.',
            'Wear certified eye protection (safety glasses with side shields) and chemical-resistant gloves.',
            'Ensure solvent waste line is conductive and grounded when pumping volatile flammable solvents.',
            'Disconnect main AC power before removing protective chassis covers to prevent electrical shock.'
          ],
          bulletPointsAr: [
            'تفريغ الضغط دائماً إلى 0.0 MPa قبل فك أي أنبوب أو صمام عدم رجوع.',
            'ارتداء نظارات الأمان المعتمدة وقفازات مقاومة للمذيبات الكيميائية.',
            'التأكد من تأريض خط تصريف الفضلات كهربائياً عند ضخ مذيبات عضوية سريعة الاشتعال.',
            'فصل التيار الكهربائي قبل فك أغطية الهيكل الخارجي لتفادي مخاطر الصعق الكهربائي.'
          ],
          sources: ['Laboratory Safety Standards (OSHA / ISO)']
        }
      ]
    },

    // 1.1 SUBCOMPONENT: PUMP HEAD
    {
      id: 'pump_head',
      nameEn: 'Pump Head Assembly',
      nameAr: 'تجميعة رأس المضخة (Pump Head)',
      subtitleEn: 'High-pressure displacement block and micro-valve cartridge housing',
      subtitleAr: 'كتلة الإزاحة عالية الضغط وحاضنة خراطيش الصمامات الدقيقة',
      roleType: 'core',
      visualKey: 'pump_head',
      parentComponentId: 'pump',
      subComponentIds: ['plunger', 'pump_seal'],
      descriptionEn: 'The precision-machined solid block that houses the reciprocating displacement chamber, check valves, and dynamic plunger seals.',
      descriptionAr: 'كتلة صلبة مخرطة بدقة فائقة تحوي حجرة الإزاحة الترددية وصمامات عدم الرجوع وموانع تسريب المكبس الديناميكية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Pump Head Assembly',
          titleAr: 'تجميعة رأس المضخة',
          briefEn: 'The mechanical containment block where fluid compression occurs.',
          briefAr: 'كتلة الاحتواء الميكانيكية التي يتم داخلها ضغط السائل.',
          explanationEn: 'The pump head is bolted to the motor drive housing. It contains precision counter-bores for check valves, the plunger guide bore, and high-pressure fluid conduits.',
          explanationAr: 'يتم تثبيت رأس المضخة بمسامير إلى هيكل المحرك الميكانيكي. ويحتوي على تجاويف دقيقة لصمامات عدم الرجوع ومجرى المكبس وقنوات سريان السائل عالي الضغط.',
          sources: ['Mechanical Design of Analytical Equipment']
        },
        {
          id: 'materials',
          labelEn: 'Materials',
          labelAr: 'المواد المصنعة',
          iconName: 'Cpu',
          titleEn: 'Pump Head Metallurgy',
          titleAr: 'المعادن والسبائك المصنعة لرأس المضخة',
          briefEn: 'SUS316L stainless steel or titanium alloys for extreme chemical resistance.',
          briefAr: 'فولاذ SUS316L المقاوم للصدأ أو سبائك التيتانيوم لتحمل المواد الكيميائية.',
          explanationEn: 'The block must withstand cyclic pressure pulses up to 40+ MPa millions of times without fatigue cracking. SUS316L provides exceptional resistance to pitting in HPLC mobile phases.',
          explanationAr: 'يجب أن تتحمل الكتلة ملايين نبضات الضغط المتكررة حتى 40+ MPa دون تشقق ميكانيكي. يوفر فولاذ SUS316L مقاومة ممتازة للتآكل النقري في محاليل HPLC.',
          sources: ['Corrosion Engineering in Chromatography']
        }
      ]
    },

    // 1.2 SUBCOMPONENT: PLUNGER / PISTON
    {
      id: 'plunger',
      nameEn: 'Sapphire / Ceramic Plunger',
      nameAr: 'مكبس الياقوت / السيراميك (Plunger)',
      subtitleEn: 'Ultra-hard reciprocating displacement rod with mirror finish',
      subtitleAr: 'قضيب إزاحة ترددي فائق الصلابة بإنهاء سطحي مرآوي',
      roleType: 'core',
      visualKey: 'plunger',
      parentComponentId: 'pump_head',
      descriptionEn: 'The reciprocating rod that physically moves in and out of the pump chamber to displace solvent and generate hydraulic pressure.',
      descriptionAr: 'القضيب الترددي الذي يتحرك ميكانيكياً داخل وخارج تجويف رأس المضخة لإزاحة المذيب وتوليد الضغط الهيدروليكي.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Plunger (Piston) in HPLC',
          titleAr: 'المكبس (الغاطس) في مضخة HPLC',
          briefEn: 'Precision cylindrical rod executing linear reciprocating displacement.',
          briefAr: 'قضيب أسطواني فائق الدقة ينفذ حركة ترددية خطية لإزاحة السائل.',
          explanationEn: 'The plunger moves back and forth thousands of times per hour. Its mirror-like cylindrical surface slides against the dynamic seal lip without causing abrasion.',
          explanationAr: 'يتحرك المكبس ذهاباً وإياباً آلاف المرات في الساعة. ينزلق سطحه الأملس كالمرآة داخل شفة مانع التسريب دون إحداث خدوش أو اهتراء سريع.',
          sources: ['Hydraulic Principles in HPLC']
        },
        {
          id: 'materials',
          labelEn: 'Materials',
          labelAr: 'المواد المصنعة',
          iconName: 'Cpu',
          titleEn: 'Plunger Materials: Sapphire vs Ceramic',
          titleAr: 'مواد تصنيع المكبس: الياقوت والسيراميك',
          briefEn: 'Single-crystal sapphire or high-purity zirconia ceramic (Mohs hardness 9).',
          briefAr: 'ياقوت أحادي البلورة أو سيراميك الزركونيا عالي النقاوة (صلابة موهس 9).',
          explanationEn: 'Synthetic sapphire is grown as a single crystal and ground with diamond polish to achieve nanometer surface roughness. Zirconia ceramic offers comparable hardness with superior fracture toughness.',
          explanationAr: 'يتم إنماء الياقوت الصناعي كبلورة أحادية وصقله بمسحوق الماس للوصول إلى نعومة سطحية نانوية. ويوفر سيراميك الزركونيا صلابة مكافئة مع مقاومة ممتازة للكسر.',
          sources: ['Engineering Ceramics Handbook']
        },
        {
          id: 'common_problems',
          labelEn: 'Common Problems',
          labelAr: 'الأعطال والتلف',
          iconName: 'AlertCircle',
          titleEn: 'Plunger Wear & Scratches',
          titleAr: 'تآكل وخدوش قضيب المكبس',
          briefEn: 'Salt crystals from unwashed buffers create micro-grooves along the shaft.',
          briefAr: 'تبلور أملاح المحاليل المنظمة عند جفافها يسبب خدوشاً مجهرية تتلف مانع التسريب.',
          explanationEn: 'If mobile phase containing buffer salts is allowed to evaporate behind the seal, sharp crystals form. As the plunger strokes, these crystals act as an abrasive, scoring the plunger shaft and ripping the seal lip.',
          explanationAr: 'إذا تبخر الطور المتحرك الحاوي على أملاح خلف مانع التسريب، تتشكل بلورات حادة تعمل كمبرد خادش يمزق شفة مانع التسريب ويخدش سطح المكبس.',
          sources: ['HPLC Maintenance Guide']
        }
      ]
    },

    // 1.3 SUBCOMPONENT: PUMP SEAL
    {
      id: 'pump_seal',
      nameEn: 'Dynamic Plunger Seal',
      nameAr: 'مانع تسريب المكبس (Plunger Seal)',
      subtitleEn: 'High-pressure polymeric dynamic barrier limiting solvent bypass',
      subtitleAr: 'حاجز بوليمري ديناميكي عالي الضغط لمنع تسرب المذيب حول المكبس',
      roleType: 'core',
      visualKey: 'pump_seal',
      parentComponentId: 'pump_head',
      descriptionEn: 'The primary consumable dynamic wear part that seals the 40+ MPa fluid displacement chamber against atmospheric crosshead drive mechanisms.',
      descriptionAr: 'القطعة الاستهلاكية الديناميكية الأساسية التي تعزل غرفة الضغط العالي (40+ MPa) عن المحرك الميكانيكي الجوي الخلفي.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Dynamic Plunger Seal',
          titleAr: 'مانع تسريب المكبس الديناميكي',
          briefEn: 'An energized U-cup polymer ring maintaining fluid-tight sealing around the moving plunger.',
          briefAr: 'حلقة بوليمرية محكمة على شكل حرف U معززة بنابض تمنع التسرب حول المكبس.',
          explanationEn: 'The seal maintains hydraulic containment under extreme pressure while withstanding continuous linear friction from the reciprocating plunger.',
          explanationAr: 'يحافظ مانع التسريب على الإحكام الهيدروليكي تحت الضغط الهائل مع تحمل الاحتكاك الخطي المستمر لحركة المكبس الترددية.',
          sources: ['Tribology in Analytical Instruments']
        },
        {
          id: 'materials',
          labelEn: 'Materials',
          labelAr: 'المواد المصنعة',
          iconName: 'Cpu',
          titleEn: 'Polymeric Seal Compounds',
          titleAr: 'المركبات البوليمرية لموانع التسريب',
          briefEn: 'UHMW-PE, reinforced PTFE, and energized titanium springs.',
          briefAr: 'مبلمر UHMW-PE ومركبات PTFE المدعمة ونوابض التيتانيوم الشعاعية.',
          explanationEn: 'UHMW-PE offers superior abrasion resistance and long operational life for standard organic/aqueous phases. Modified PTFE composites are used when aggressive solvents like chlorinated hydrocarbons or tetrahydrofuran (THF) are pumped.',
          explanationAr: 'يوفر UHMW-PE مقاومة ممتازة للاحتكاك وعمراً تشغيلياً طويلاً للأطوار المائية والعضوية القياسية. وتُستخدم مركبات PTFE عند ضخ مذيبات كيميائية قاسية مثل THF أو المذيبات المكلورة.',
          sources: ['Polymer Applications in HPLC']
        }
      ]
    },

    // 2. ANALYTICAL COLUMN
    {
      id: 'column',
      nameEn: 'Analytical Column',
      nameAr: 'عمود الفصل التحليلي (Analytical Column)',
      subtitleEn: 'The heart of separation containing functionalized stationary phase particles',
      subtitleAr: 'قلب عملية الفصل الحاوي على جسيمات الطور الساكن الوظيفية',
      roleType: 'core',
      visualKey: 'column',
      mechanicalAnimation: false,
      descriptionEn: 'A high-pressure stainless steel tube packed with porous silica or polymer particles bonded with functional chemical ligands that resolve sample mixtures into discrete chromatographic peaks.',
      descriptionAr: 'أنبوب فولاذي يتحمل الضغط العالي محشو بجسيمات السيليكا أو البوليمرات المسامية المرتبطة بروابط كيميائية وظيفية تفصل مكونات العينة إلى حزم وقمم كروماتوغرافية نقية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'The Chromatographic Column',
          titleAr: 'العمود الكروماتوغرافي التحليلي',
          briefEn: 'The central separation matrix where chemical partitioning takes place.',
          briefAr: 'مصفوفة الفصل المركزية التي يحدث فيها التوزيع الكيميائي والتفاضلي للمركبات.',
          explanationEn: 'As sample analytes travel through the packed bed carried by the mobile phase, they partition continuously between the stationary phase and the moving fluid. Molecules with stronger affinity for the stationary phase are retained longer, causing temporal separation.',
          explanationAr: 'أثناء انتقال جزيئات العينة عبر الحشوة محمولة بالطور المتحرك، تتوزع باستمرار بين الطور الساكن والسائل المتحرك. وتتأخر المركبات ذات الألفة الأقوى للطور الساكن، مما يؤدي إلى انفصالها زمنياً.',
          sources: ['Fundamentals of Analytical Chromatography']
        },
        {
          id: 'types',
          labelEn: 'Types',
          labelAr: 'أنواع الأعمدة الكروماتوغرافية',
          iconName: 'Layers',
          titleEn: 'Stationary Phase Modes',
          titleAr: 'أنماط الأطوار الساكنة وآليات الفصل',
          briefEn: 'Reversed-Phase (C18), Normal-Phase, HILIC, Ion-Exchange, and SEC.',
          briefAr: 'الطور المعكوس (C18)، الطور العادي، HILIC، التبادل الأيوني، والاستبعاد الحجمي SEC.',
          explanationEn: 'Different chromatographic modes separate compounds based on distinct physical-chemical properties (hydrophobicity, polarity, charge, or hydrodynamic size).',
          explanationAr: 'تعتمد الأنماط الكروماتوغرافية المختلفة على فصل المركبات استناداً إلى خواص فيزيوكيميائية مميزة (الكراهية للماء، القطبية، الشحنة الكهربائية، أو الحجم الجزيئي).',
          bulletPointsEn: [
            'Reversed-Phase (RPC, e.g. C18 / C8): Non-polar stationary phase, polar mobile phase. Dominates ~80% of analyses.',
            'Normal-Phase (NPC): Polar stationary phase (silica, cyano), non-polar mobile phase.',
            'HILIC (Hydrophilic Interaction): Retains polar hydrophilic compounds using water-rich mobile phases.',
            'Ion-Exchange (IEX): Separates ionic molecules based on electrostatic charge interactions.',
            'Size Exclusion (SEC / GPC): Separates macromolecules based on molecular size and pore penetration.'
          ],
          bulletPointsAr: [
            'الطور المعكوس (Reversed-Phase C18/C8): طور ساكن غير قطبي مع طور متحرك قطبي؛ يمثل ~80% من التطبيقات.',
            'الطور العادي (Normal-Phase): طور ساكن قطبي (سيليكا نقية) مع مذيب عضوي غير قطبي.',
            'كروماتوغرافيا التفاعل المحب للماء (HILIC): لفصل المركبات شديدة القطبية التي لا تحتجز في C18.',
            'التبادل الأيوني (Ion-Exchange): يفصل الجزيئات المشحونة كهربائياً استناداً إلى التجاذب الكهروستاتيكي.',
            'الاستبعاد الحجمي (Size Exclusion / GPC): يفصل الجزيئات الضخمة كالبروتينات والبوليمرات حسب حجمها الفيزيائي.'
          ],
          sources: ['Chromatography Column Selection Guidelines']
        },
        {
          id: 'common_problems',
          labelEn: 'Common Problems',
          labelAr: 'أعطال العمود التحليلي',
          iconName: 'AlertCircle',
          titleEn: 'Column Failure Modes',
          titleAr: 'أنماط تدهور وفشل العمود الكروماتوغرافي',
          briefEn: 'Clogging, peak tailing, void formation, and loss of theoretical plates.',
          briefAr: 'انسداد الفريتة، ذيلية القمم (Peak tailing)، تشكل فراغات في الحشوة، وفقدان الكفاءة.',
          explanationEn: 'Columns deteriorate over hundreds of injections. Particulates from samples or mobile phase clog inlet frits, while extreme pH can strip bonded stationary phase ligands or dissolve the silica backbone.',
          explanationAr: 'تتدهور الأعمدة عبر مئات الحقنات؛ حيث تسد الجسيمات الدقيقة فريتة المدخل، بينما تؤدي قيم pH القصوى إلى تفكك الروابط الكيميائية للطور الساكن أو إذابة هيكل السيليكا.',
          sources: ['Column Troubleshooting & Lifetime Care']
        }
      ]
    },

    // 3. DETECTOR
    {
      id: 'detector',
      nameEn: 'Optical / Physical Detector',
      nameAr: 'الكاشف التحليلي (Detector)',
      subtitleEn: 'Translates chemical bands into digitized electrical chromatogram signals',
      subtitleAr: 'يحول الحزم الكيميائية المنفصلة إلى إشارات كهربائية رقمية ومخططات كروماتوغرافية',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn: 'The detector continuously monitors the column eluent and generates a real-time signal proportional to the concentration or mass of separated analytes.',
      descriptionAr: 'يراقب الكاشف باستمرار السائل الخارج من العمود ويولد إشارة كهربائية تتناسب طردياً مع تركيز أو كتلة المركبات المنفصلة في كل لحظة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'The HPLC Detector',
          titleAr: 'كاشف الكروماتوغرافيا السائلة',
          briefEn: 'The sensing transducer converting physicochemical compound properties into analytical signals.',
          briefAr: 'المحول الحسي الذي يترجم الخواص الفيزيوكيميائية للمركبات إلى إشارات قابلة للقياس.',
          explanationEn: 'As separated analyte bands leave the column, they enter the detector flow cell where their interaction with electromagnetic radiation, refractive index, or ionization generates a measurable response.',
          explanationAr: 'عندما تخرج حزم المركبات المنفصلة من العمود، تعبر خلية التدفق حيث يتفاعل وجودها مع الإشعاع الكهرومغناطيسي أو معامل الانكسار لتوليد استجابة رقمية.',
          sources: ['Principles of Instrumental Analysis']
        },
        {
          id: 'types',
          labelEn: 'Types',
          labelAr: 'أنواع الكواشف الكروماتوغرافية',
          iconName: 'Layers',
          titleEn: 'Common HPLC Detector Types',
          titleAr: 'الكواشف الشائعة في تقنية HPLC',
          briefEn: 'UV-Vis, PDA, Fluorescence (FLD), Refractive Index (RID), ELSD, and Mass Spectrometry (MS).',
          briefAr: 'الأشعة فوق البنفسجية UV، صفيف الثنائي الضوئي PDA، الفلورة FLD، معامل الانكسار RID، ومطياف الكتلة MS.',
          explanationEn: 'No single detector fits all chemical classes. Selection depends on analyte chromophores, required sensitivity, dynamic range, and whether gradient elution is used.',
          explanationAr: 'لا يوجد كاشف وحيد يناسب جميع المركبات؛ حيث يعتمد الاختيار على وجود مجموعات ممتصة للضوء (Chromophores)، والحساسية المطلوبة، والتوافق مع التدرج المذيب.',
          bulletPointsEn: [
            'UV-Vis / VWD: Measures absorbance at selected wavelengths (Beer-Lambert law). Universal for chromophore compounds.',
            'PDA / DAD (Photodiode Array): Simultaneously monitors entire UV-Vis spectrum (190–800 nm) for peak purity analysis.',
            'Fluorescence Detector (FLD): High sensitivity and selectivity for naturally fluorescent or derivatized molecules.',
            'Refractive Index Detector (RID): Universal detector for sugars and polymers (cannot use with gradient elution).',
            'ELSD / CAD: Aerosol-based universal detection for non-volatile compounds lacking chromophores.',
            'Mass Spectrometer (LC-MS): Measures mass-to-charge ratio (m/z) providing ultimate structural identification.'
          ],
          bulletPointsAr: [
            'كاشف UV-Vis: يقيس امتصاص الضوء وفق قانون بير-لامبرت؛ وهو الأكثر استخداماً للمركبات الحاوية على روابط مزدوجة.',
            'كاشف صفيف الثنائي الضوئي PDA/DAD: يقيس الطيف الكامل (190–800 nm) متزامناً لتأكيد نقاء وهوية القمم.',
            'كاشف الفلورة FLD: فائق الحساسية والنوعية للمركبات الفلورية ذاتياً أو المشتقة كيميائياً.',
            'كاشف معامل الانكسار RID: كاشف عام للسكريات والبوليمرات (لا يدعم التدفق التدرجي Gradient).',
            'كواشف التشتت والجسيمات (ELSD / CAD): كواشف عامة للمركبات غير المتطايرة التي تفتقر للمجموعات الملونة.',
            'مطياف الكتلة (LC-MS): يقيس نسبة الكتلة إلى الشحنة (m/z) لتحديد البنية الجزيئية بدقة مطلقة.'
          ],
          sources: ['HPLC Detection Technology Handbook']
        }
      ]
    },

    // 4. AUTOSAMPLER / INJECTOR
    {
      id: 'autosampler',
      nameEn: 'Sample Injector / Autosampler',
      nameAr: 'حاقن العينات / الحاقن الآلي (Autosampler)',
      subtitleEn: 'High-precision automated fluidic sample introduction into high-pressure stream',
      subtitleAr: 'إدخال حجمي دقيق للعينات داخل تيار الطور المتحرك عالي الضغط',
      roleType: 'core',
      visualKey: 'autosampler',
      mechanicalAnimation: true,
      descriptionEn: 'The injector introduces accurately metered micro-volumes of liquid sample into the high-pressure mobile phase stream with minimal dispersion and near-zero carryover.',
      descriptionAr: 'يقوم الحاقن بإدخال حجوم ميكرونية محددة بدقة من العينة السائلة داخل تيار الطور المتحرك عالي الضغط بأقل تشتت ممكن ودون تلوث بين العينات.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Sample Introduction in HPLC',
          titleAr: 'إدخال وحقن العينات في HPLC',
          briefEn: 'Precision metering valve bridging atmospheric sample vials with 40+ MPa mobile phase stream.',
          briefAr: 'صمام تحويل حجمي دقيق يربط بين قوارير العينات الجوية ومسار الضغط العالي.',
          explanationEn: 'Because mobile phase is under high pressure, a simple syringe cannot puncture the flow line directly. High-pressure rotary switching valves and robotic needle metering syringes are required.',
          explanationAr: 'نظراً لأن الطور المتحرك يقع تحت ضغط عالٍ جداً، لا يمكن وخز خط التدفق مباشرة؛ بل تتطلب العملية صمامات تحويل دوارة عالية الضغط مع محاقن إبرية آلية.',
          sources: ['Autosampler Fluid Dynamics']
        },
        {
          id: 'types',
          labelEn: 'Types',
          labelAr: 'أنماط الحقن',
          iconName: 'Layers',
          titleEn: 'Fixed Loop vs Direct Needle-in-Flow-Path',
          titleAr: 'أنظمة الحلقة الثابتة مقابل الإبرة داخل المسار',
          briefEn: 'Fixed-loop injection valves vs modern direct-injection metering architectures.',
          briefAr: 'صمامات الحلقة الثابتة (Fixed Loop) مقابل معمارية الحقن المباشر الحديثة.',
          explanationEn: 'In fixed-loop injection, sample fills a calibrated external loop at atmospheric pressure before a 6-port valve rotates to place the loop into the stream. In needle-in-flow-path designs, the needle itself becomes part of the high-pressure flow line, reducing sample loss.',
          explanationAr: 'في نظام الحلقة الثابتة، تملأ العينة حلقة معايرة عند الضغط الجوي قبل أن يدور صمام سداسي المنافذ ليدخلها في المسار. أما في نظام الحقن المباشر، فتصبح الإبرة جزءاً من مسار الضغط العالي لتقليل فقدان العينة.',
          sources: ['Instrument Design Manuals']
        }
      ]
    },

    // 5. DEGASSER
    {
      id: 'degasser',
      nameEn: 'Vacuum Degasser Unit',
      nameAr: 'وحدة إزالة الغازات المفرغة (Vacuum Degasser)',
      subtitleEn: 'Continuously extracts dissolved atmospheric gases from mobile phases',
      subtitleAr: 'إزالة مستمرة للغازات الجوية الذائبة من المذيبات لمنع تشكل الفقاعات',
      roleType: 'core',
      visualKey: 'degasser',
      mechanicalAnimation: true,
      descriptionEn: 'Passes mobile phase solvents through gas-permeable fluoropolymer membranes enclosed in a vacuum chamber to remove dissolved oxygen and nitrogen before reaching the pump.',
      descriptionAr: 'يمر المذيب عبر أغشية بوليمرية دقيقة نفاذة للغازات محتواة داخل حجرة مفرغة لطرد الأكسجين والنيتروجين المذابين قبل وصول السائل إلى المضخة لمنع تشكل الفقاعات الميكرونية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Vacuum Membrane Degassing Technology',
          titleAr: 'التعريف العلمي بوحدة إزالة الغازات عبر التفريغ',
          briefEn: 'Continuous online degassing eliminating bubble cavitation in HPLC pumps.',
          briefAr: 'وحدة أوتوماتيكية متصلة عبر الإنترنت تعمل على تفريغ الغازات الجوية الذائبة من المذيبات قبل دخولها للمضخة.',
          explanationEn: 'Solvents saturated with ambient air will outgas when mixed or subjected to sudden pressure drops. Vacuum degassers use amorphous Teflon AF tubing inside an evacuated chamber (~10 kPa absolute) to pull gases through membrane pores without fluid loss.',
          explanationAr: 'تستخدم وحدة Degasser تقنية تفريغ الغشاء (Vacuum Membrane Degassing)، حيث يتدفق المذيب عبر أنابيب شعرية مصنوعة من بوليمر التفلون غير المتبلور (Teflon AF) داخل حجرة مفرغة من الهواء عند ضغط سالب يقارب 10 kPa (75 Torr). تسمح المسام الدقيقة بنفاذ جزيئات الغازات (الأكسجين والنيتروجين) للخارج دون السماح بنفاذ السائل.',
          bulletPointsEn: [
            'Removes >92% of dissolved atmospheric oxygen and nitrogen from analytical mobile phases.',
            'Contains independent channels (typically 4–5 channels) dedicated to each solvent line.',
            'Maintains constant vacuum envelope dynamically governed by an automated vacuum pump.'
          ],
          bulletPointsAr: [
            'تزيل أكثر من 92% من الأكسجين والنيتروجين الجويين الذائبين في تيار الطور المتحرك.',
            'تحتوي على حجرات وقنوات مستقلة (عادة 4 إلى 5 قنوات) مخصصة لكل خط مذيب على حدة.',
            'تحافظ على ضغط تفريغ سالب مضبوط آلياً بواسطة مضخة تفريغ كهروميكانيكية ومستشعر ضغط مدمج.'
          ],
          sources: ['Degassing Technology Principles', 'Modern HPLC Instrumentation Handbook']
        },
        {
          id: 'function',
          labelEn: 'Function',
          labelAr: 'الوظيفة التشغيلية',
          iconName: 'Activity',
          titleEn: 'Operational Role: Cavitation Prevention',
          titleAr: 'الوظيفة التشغيلية لمنع التكهف وحماية التدفق',
          briefEn: 'Prevents micro-bubble cavitation inside displacement chambers and gradient mixing points.',
          briefAr: 'منع تشكل الفقاعات الهوائية المجهرية داخل حجرات المضخة وعند نقطة خلط المذيبات.',
          explanationEn: 'When organic solvents (such as methanol or acetonitrile) mix with water, gas solubility drops drastically, releasing micro-bubbles. If these bubbles enter pump check valves, hydraulic pressure collapses (cavitation). The degasser guarantees continuous single-phase liquid delivery.',
          explanationAr: 'عندما تختلط المذيبات العضوية بالماء (مثل الميثانول أو الأسيتونيتريل مع الماء)، تنخفض ذائبية الغازات بشكل حاد مما يطلق فقاعات مجهرية. إذا وصلت هذه الفقاعات لصمامات ومكابس المضخة، يحدث انهيار للضغط الهيدروليكي (ظاهرة التكهف Cavitation). تضمن الوحدة إمداداً سائلاً نقياً خالياً من أي طور غازي.',
          bulletPointsEn: [
            'Protects check valve ruby balls from floating open due to trapped bubbles.',
            'Ensures stable baseline pressure under steep gradient solvent proportioning.',
            'Shields stationary phase bonded ligands from oxidative degradation.'
          ],
          bulletPointsAr: [
            'حماية صمامات عدم الرجوع من التعطل والطفو المفتوح بفعل احتباس الفقاعات الهوائية.',
            'ضمان استقرار الضغط الهيدروليكي وعدم تذبذبه أثناء التدرج المذيب الحاد.',
            'حماية الروابط الكيميائية للطور الساكن في العمود من التحلل والأكسدة.'
          ],
          sources: ['Fluidics in Liquid Chromatography']
        },
        {
          id: 'importance',
          labelEn: 'Importance',
          labelAr: 'الأهمية في التحليل',
          iconName: 'ShieldAlert',
          titleEn: 'Why Degassing Matters in Chromatography',
          titleAr: 'الأهمية في استقرار خط الأساس ودقة الكواشف',
          briefEn: 'Dissolved oxygen absorbs in the low UV region and quenches fluorescence emission.',
          briefAr: 'الأكسجين الذائب يمتص الأشعة فوق البنفسجية في النطاق المنخفض ويخمد إشارة الفلورة.',
          explanationEn: 'Atmospheric oxygen absorbs UV radiation below 220 nm, producing climbing baselines and severe optical noise in UV-Vis and PDA detectors. Additionally, dissolved oxygen acts as a powerful collisional quencher in fluorescence detectors, diminishing analyte sensitivity by up to 60%.',
          explanationAr: 'يمتص الأكسجين الجوي الذائب الأشعة فوق البنفسجية عند أطوال موجية دون 220 nm، مما يسبب ارتفاعاً وضوضاء مستمرة في خط الأساس لكواشف UV و PDA. وعلاوة على ذلك، يعمل الأكسجين كمخمد تصادمي قوي لإشارة كواشف الفلورة (Fluorescence Quenching)، مخفضاً استجابة المركبات التحليلية بنسبة تصل إلى 60%.',
          bulletPointsEn: [
            'Reduces optical baseline noise by up to 80% in low-wavelength UV monitoring.',
            'Prevents fluorescence signal quenching, maximizing quantitative detection limits (LOD).',
            'Eliminates ghost peaks and retention time wander across analytical batches.'
          ],
          bulletPointsAr: [
            'تخفيض ضوضاء خط الأساس البصري بنسبة تفوق 80% عند قياس الأطوال الموجية المنخفضة.',
            'منع خمود إشارة كاشف الفلورة ورفع حدود الكشف الكمي (LOD) إلى أقصى حد.',
            'منع ظهور القمم الوهمية الشبحية وضمان ثبات أزمنة الاستبقاء عبر الدفعات.'
          ],
          sources: ['Optical Detection & Baseline Stability Guidelines']
        },
        {
          id: 'how_it_works',
          labelEn: 'How It Works',
          labelAr: 'آلية العمل والمكونات',
          iconName: 'Settings',
          titleEn: 'Mechanical Principle of Teflon AF Vacuum Chambers',
          titleAr: 'آلية العمل الميكانيكية لغشاء Teflon AF ومضخة التفريغ',
          briefEn: 'A miniature diaphragm pump pulls a vacuum envelope across semi-permeable coils.',
          briefAr: 'محرك تفريغ غشائي يولد ضغطاً سالباً يسحب الغازات عبر جدران أنابيب التفلون.',
          explanationEn: 'The vacuum degasser contains an airtight evacuated aluminum chamber enclosing coiled Teflon AF tubes. A stepping motor drives an elastomeric diaphragm to maintain chamber vacuum at approximately 10 kPa. The partial pressure difference forces dissolved gas molecules across the membrane pores while leaving the liquid solvent stream completely intact.',
          explanationAr: 'تحتوي الوحدة على حجرة تفريغ محكمة الإغلاق ومضخة تفريغ ترددية غشائية (Diaphragm Vacuum Pump) ومستشعر تفريغ إلكتروني. يمر المذيب داخل ملفات Teflon AF التي تتميز بنفاذية استثنائية للغازات مع مقاومة هيدروليكية تامة للماء والمذيبات العضوية. يعمل فرق الضغط الجزيئي على سحب الغازات عبر الغشاء وطردها عبر صمام العادم.',
          bulletPointsEn: [
            'Internal tubing volume is minimized (<500 µL) for rapid solvent changeover.',
            'Automated pressure switch powers pump only when vacuum falls below threshold.'
          ],
          bulletPointsAr: [
            'حجم القناة الداخلي ميكروني (أقل من 500 µL) لتقليل زمن التأخير عند تبديل المذيبات.',
            'مفتاح ضغط آلي يشغل مضخة التفريغ فقط عند هبوط مستوى التفريغ عن الحد المعياري.'
          ],
          sources: ['Analytical Instrument Engineering Handbook']
        },
        {
          id: 'materials',
          labelEn: 'Materials',
          labelAr: 'المواد المصنعة والتوافق',
          iconName: 'Cpu',
          titleEn: 'Engineering Materials in Degasser Units',
          titleAr: 'المواد المقاومة كيميائياً في وحدة التفريغ',
          briefEn: 'Amorphous fluoropolymer membranes and chemical-resistant manifolds.',
          briefAr: 'أغشية تفلون غير متبلورة وسبائك ومكونات عازلة غير قابلة للتآكل.',
          explanationEn: 'Teflon AF (amorphous fluoropolymer) provides gas permeability 100× higher than standard PTFE while maintaining absolute chemical resistance to all HPLC solvents. Manifolds and chamber bodies are manufactured from passivated anodized aluminum or 316L stainless steel with Viton/FFKM dynamic seals.',
          explanationAr: 'توفر أغشية Teflon AF البوليمرية خمولاً كيميائياً فائقاً ونفاذية للغازات أعلى بـ 100 مرة من التفلون القياسي (PTFE). يصنع جسم حجرة التفريغ ومجمعات التوزيع من سبائك الألمنيوم المؤكسد أو الفولاذ المقاوم للصدأ SUS316L مع موانع تسريب Viton أو FFKM لمقاومة أبخرة المذيبات العضوية.',
          bulletPointsEn: [
            'Degassing Membrane: Teflon AF (amorphous perfluoro-2,2-dimethyl-1,3-dioxole).',
            'Manifold Fittings: Chemically inert PEEK / ETFE ferrules.',
            'Vacuum Chamber: Sealed passivated alloy with hermetic feedthroughs.'
          ],
          bulletPointsAr: [
            'غشاء إزالة الغازات: تفلون غير متبلور Teflon AF عالي النفاذية للغازات وخامل كيميائياً.',
            'وصلات التوزيع: بوليمرات PEEK و ETFE الخاملة تماماً للأحماض والمذيبات.',
            'حجرة التفريغ: سبيكة مفرغة ومعالجة ضد التآكل مع منافذ هيرميتية مانعة للتسرب.'
          ],
          sources: ['Materials Science in Chromatography Instrumentation']
        },
        {
          id: 'common_problems',
          labelEn: 'Common Problems',
          labelAr: 'استكشاف الأعطال الشائعة',
          iconName: 'AlertCircle',
          titleEn: 'Degasser Troubleshooting & Diagnostic Matrix',
          titleAr: 'استكشاف أعطال وحدة إزالة الغازات وأنماط الفشل',
          briefEn: 'Continuous pump running, error LEDs, or persistent bubbles downstream indicate failure.',
          briefAr: 'استمرار عمل مضخة التفريغ دون توقف أو تسرب سائل في العادم أو ظهور فقاعات.',
          explanationEn: 'A malfunctioning degasser directly compromises HPLC performance. Troubleshooting requires distinguishing between electrical vacuum pump errors, vacuum envelope leaks, and membrane rupture.',
          explanationAr: 'يؤدي تعطل وحدة إزالة الغازات إلى شلل مباشر في أداء نظام HPLC. يتطلب استكشاف الأعطال التمييز بين أعطال مضخة التفريغ الكهربائية، وتسرب الهواء إلى الحجرة المفرغة، وتمزق أغشية التفلون.',
          troubleshooting: [
            {
              problem: 'Vacuum Pump Runs Continuously Without Stopping (Vacuum Error Alarm)',
              problemAr: 'استمرار عمل مضخة التفريغ دون توقف مع إطلاق إنذار عطل التفريغ',
              possibleCauses: [
                'Vacuum chamber seal or manifold tubing fitting leak admitting ambient air',
                'Vacuum pressure sensor drift or failed internal pressure transducer',
                'Exhaust check valve contaminated with solvent condensation',
                'Worn diaphragm pump elastomer failing to achieve 10 kPa target vacuum'
              ],
              possibleCausesAr: [
                'تسرب هواء خارجي إلى حجرة التفريغ عبر موانع التسريب أو الوصلات',
                'انحراف أو تلف مستشعر قياس الضغط السالب داخل الحجرة المفرغة',
                'تلوث أو انسداد صمام عدم رجوع العادم بفعل تكثف أبخرة المذيبات',
                'تآكل غشاء مضخة التفريغ المطاطي وفشلها في بلوغ ضغط 10 kPa المطلوب'
              ],
              consequences: [
                'System displays degasser hardware error and halts scheduled queue',
                'Degassing efficiency drops, introducing micro-bubbles into high-pressure pump'
              ],
              consequencesAr: [
                'توقف الجهاز عن العمل تلقائياً مع ظهور رسالة خطأ Degasser Error',
                'هبوط كفاءة إزالة الغازات وتدفق الفقاعات الهوائية نحو مضخة الضغط العالي'
              ],
              verificationSteps: [
                'Inspect vacuum exhaust tube for liquid or solvent droplets.',
                'Run automated degasser decay self-test in instrument diagnostic software.',
                'Check all channel inlet and outlet tubing connections for tightness.'
              ],
              verificationStepsAr: [
                'فحص أنبوب عادم التفريغ للتأكد من عدم خروج قطرات مذيب تشير لتمزق غشائي.',
                'إجراء اختبار الفحص الذاتي لتسرب التفريغ (Vacuum Decay Test) في برنامج الجهاز.',
                'التحقق من إحكام شد وصلات الأنابيب الشعرية عند مداخل ومخارج قنوات الوحدة.'
              ]
            },
            {
              problem: 'Solvent Detected in Vacuum Exhaust Line (Membrane Tubing Rupture)',
              problemAr: 'تسرب سائل الطور المتحرك في خط عادم التفريغ (تمزق غشاء التفلون)',
              possibleCauses: [
                'Mechanical puncture or burst of Teflon AF capillary tubing from overpressure',
                'Incompatible solvent or particulate abrasion scoring internal membrane wall'
              ],
              possibleCausesAr: [
                'تمزق أو انثقاب أنبوب Teflon AF الشعري داخل حجرة التفريغ نتيجة ضغط زائد',
                'استخدام مذيب غير متوافق أو دخول جسيمات خادشة مزقت جدار الغشاء الرقيق'
              ],
              consequences: [
                'Liquid mobile phase is sucked directly into vacuum chamber and pump motor',
                'Severe chemical corrosion of vacuum pump and cross-contamination of all channels'
              ],
              consequencesAr: [
                'شفط المذيب الكيميائي مباشرة إلى داخل حجرة ومحرك مضخة التفريغ',
                'تلف وتآكل محرك التفريغ وحدوث تلوث تبادلي بين قنوات المذيبات المختلفة'
              ],
              verificationSteps: [
                'Immediately power off degasser to prevent motor destruction.',
                'Test each solvent channel individually with water to identify which channel is ruptured.',
                'Replace damaged degasser vacuum chamber cartridge.'
              ],
              verificationStepsAr: [
                'إيقاف تشغيل وحدة التفريغ فوراً لحماية المحرك من الاحتراق والتآكل الكيميائي.',
                'ضخ الماء النقي في كل قناة على حدة لتحديد القناة المثقوبة بدقة.',
                'استبدال خرطوشة حجرة التفريغ المتضررة بالكامل وفق تعليمات الصيانة.'
              ]
            },
            {
              problem: 'Persistent Baseline Noise or Micro-bubbles Downstream of Degasser',
              problemAr: 'ظهور فقاعات هوائية بعد وحدة التفريغ أو استمرار ضوضاء خط الأساس',
              possibleCauses: [
                'Solvent flow rate exceeds maximum degassing capacity (>5.0 mL/min)',
                'Loose fitting between degasser outlet and pump head inlet sucking air',
                'Vacuum level degraded below specification (<70 kPa absolute)'
              ],
              possibleCausesAr: [
                'معدل تدفق المذيب يتجاوز السعة القصوى لإزالة الغازات (أعلى من 5 mL/min)',
                'ارتخاء الوصلة بين مخرج وحدة التفريغ ومدخل المضخة مما يسحب الهواء الجوي',
                'انخفاض كفاءة التفريغ داخل الحجرة عن المستوى التشغيلي المعياري'
              ],
              consequences: [
                'Erratic baseline ripple and sudden pump pressure drop alarms',
                'Ghost peaks and retention time shifts in analyte chromatograms'
              ],
              consequencesAr: [
                'تموجات في خط الأساس وانخفاض مفاجئ في ضغط مضخة التحليل',
                'ظهور قمم وهمية وانحراف أزمنة استبقاء المركبات في الكروماتوغرام'
              ],
              verificationSteps: [
                'Inspect transparent tubing between degasser and pump for visible bubbles.',
                'Re-tighten inlet tubing fittings with proper PEEK finger-tight torque.',
                'Purge channel with degassed isopropanol to clear trapped micro-bubbles.'
              ],
              verificationStepsAr: [
                'فحص الأنابيب الشفافة بين وحدة التفريغ والمضخة لملاحظة أي فقاعات مرئية.',
                'إعادة إحكام شد وصلات الأنابيب بإحكام ملائم بالأصابع دون إفراط.',
                'تطهير القناة بمذيب الإيزوبروبانول النقي لطرد أي فقاعات هواء عالقة.'
              ]
            }
          ],
          sources: ['HPLC Troubleshooting & Maintenance Standard Manuals']
        },
        {
          id: 'maintenance',
          labelEn: 'Maintenance',
          labelAr: 'إجراءات الصيانة الوقائية',
          iconName: 'Wrench',
          titleEn: 'Routine & Preventive Maintenance for Degassers',
          titleAr: 'الصيانة الروتينية والوقائية لوحدة إزالة الغازات',
          briefEn: 'Periodic flushing, vacuum decay verification, and avoiding buffer salt crystallization.',
          briefAr: 'غسل القنوات بانتظام ومنع جفاف الأملاح واختبار كفاءة التفريغ الدوري.',
          explanationEn: 'Vacuum degassers require minimal mechanical maintenance but demand strict operational cleanliness. Buffer salts must never be left stagnant in channels when the instrument is powered down.',
          explanationAr: 'لا تتطلب وحدة إزالة الغازات صيانة ميكانيكية معقدة، لكنها تستوجب نظافة تشغيلية صارمة؛ حيث يمنع تماماً ترك المحاليل المنظمة الملحية راكدة داخل قنوات التفريغ عند إيقاف تشغيل الجهاز لتفادي تبلور الأملاح.',
          bulletPointsEn: [
            'Daily / Shutdown: Flush buffer channels with HPLC-grade water followed by pure methanol.',
            'Quarterly: Execute automated vacuum decay diagnostic test in instrument workstation.',
            'Annual: Inspect exhaust lines and replace vacuum pump filter discs if discolored.'
          ],
          bulletPointsAr: [
            'يومياً / عند إيقاف الجهاز: غسل قنوات المحاليل المنظمة بالماء النقي ثم الميثانول.',
            'ربع سنوياً: إجراء اختبار اضمحلال التفريغ الآلي (Vacuum Decay Test) للتحقق من سلامة الأغشية.',
            'سنوياً: فحص خطوط العادم واستبدال فلاتر مضخة التفريغ في حال تغير لونها أو انسدادها.'
          ],
          sources: ['Laboratory SOP for Analytical Instruments']
        },
        {
          id: 'safety',
          labelEn: 'Safety',
          labelAr: 'إرشادات السلامة المخبرية',
          iconName: 'ShieldAlert',
          titleEn: 'Safety Precautions During Degasser Operation',
          titleAr: 'احتياطات السلامة وتصريف أبخرة المذيبات',
          briefEn: 'Vent exhaust lines safely; never introduce aggressive solvents exceeding Teflon rating.',
          briefAr: 'توصيل عادم التفريغ بنظام التهوية وعدم ضخ مذيبات تهاجم المواد البوليمرية.',
          explanationEn: 'The vacuum pump expels extracted atmospheric gases mixed with volatile organic solvent vapors. The exhaust line must always discharge into a laboratory fume extraction system or activated carbon trap.',
          explanationAr: 'تطرد مضخة التفريغ الغازات الجوية ممزوجة بنسب طفيفة من أبخرة المذيبات العضوية المتطايرة. يجب دائماً توجيه خط العادم إلى نظام الشفط والتهوية المعتمد في المختبر أو وصله بمرشح كربوني لمنع استنشاق الأبخرة السامة.',
          bulletPointsEn: [
            'Ensure vacuum exhaust line is routed into approved solvent charcoal vapor trap.',
            'Never pressurize degasser channels from external lines; designed for suction only.',
            'Do not pump concentrated fluorinated acids or aggressive reagents attacking Teflon AF.'
          ],
          bulletPointsAr: [
            'التأكد من توجيه خط عادم التفريغ إلى مصيدة فحم نشط مرخصة لحجز الأبخرة العضوية.',
            'عدم تعريض قنوات وحدة التفريغ لضغط خارجي موجب؛ فالأنابيب مصممة للعمل تحت السحب فقط.',
            'تجنب ضخ أحماض فلورية مركزة أو كواشف كيميائية قاسية قد تهاجم غشاء التفلون.'
          ],
          sources: ['OSHA Laboratory Safety Guidelines', 'Chemical Hygiene Protocols']
        }
      ]
    },

    // 6. COLUMN OVEN
    {
      id: 'column_oven',
      nameEn: 'Thermostatted Column Oven',
      nameAr: 'فرن ضبط حرارة العمود (Column Oven)',
      subtitleEn: 'Isothermal temperature control optimizing retention, selectivity, and pressure',
      subtitleAr: 'تحكم حراري متجانس وثابت لتحسين كفاءة وانتقائية الفصل وتخفيض الضغط',
      roleType: 'optional_config',
      visualKey: 'column_oven',
      descriptionEn: 'Encloses the analytical column in a controlled thermal environment (typically ambient to 85°C) to eliminate laboratory temperature fluctuations and improve chromatographic reproducibility.',
      descriptionAr: 'يحوي العمود التحليلي في بيئة حرارية متحكم بها بدقة (عادة من حرارة الغرفة حتى 85°C) لإلغاء تأثير تقلبات حرارة المختبر وضمان ثبات الفصل.',
      informationSections: [
        {
          id: 'function',
          labelEn: 'Function',
          labelAr: 'الوظيفة والأهمية',
          iconName: 'Activity',
          titleEn: 'Temperature Control in Chromatography',
          titleAr: 'التحكم بدرجة الحرارة في الكروماتوغرافيا',
          briefEn: 'Eliminates ambient temperature drift, reduces viscosity, and sharpens peaks.',
          briefAr: 'يلغي تأثير التغيرات الجوية، ويقلل لزوجة المذيب مما يخفض الضغط ويحسن شكل القمة.',
          explanationEn: 'Chemical retention factors are temperature-dependent. Elevated temperature accelerates mass transfer, reduces mobile phase viscosity (lowering pump pressure), and maintains constant selectivity.',
          explanationAr: 'تعتمد معاملات الاستبقاء الكيميائية على درجة الحرارة. تؤدي الحرارة المنظمة إلى تسريع انتقال الكتلة، وتقليل لزوجة المذيب (خفض الضغط)، وضمان تكرارية أزمنة الاستبقاء عبر الفصول.',
          sources: ['Thermodynamics of Chromatography']
        }
      ]
    },

    // 7. FLOW CELL
    {
      id: 'flow_cell',
      nameEn: 'Optical Flow Cell',
      nameAr: 'خلية التدفق الضوئي (Flow Cell)',
      subtitleEn: 'Precision micro-channel where flowing eluent intersects measuring light beam',
      subtitleAr: 'قناة ميكرونية دقيقة يتقاطع فيها السائل المتدفق مع الحزمة الضوئية المقاسة',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn: 'The optical heart of UV/Vis and fluorescence detectors. Features a calibrated optical path length (typically 10 mm) and quartz windows withstanding hydraulic pressures up to 12 MPa.',
      descriptionAr: 'القلب البصري لكواشف UV والفلورة؛ يتميز بمسار ضوئي معاير (عادة 10 mm) ونوافذ كوارتز شفافة تتحمل ضغطاً هيدروليكياً يصل إلى 12 MPa.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Detector Flow Cell Architecture',
          titleAr: 'بنية وتصميم خلية التدفق الضوئي',
          briefEn: 'A low-volume quartz micro-chamber balancing optical sensitivity with peak dispersion.',
          briefAr: 'حجرة كوارتز ميكرونية ذات حجم منخفض توازن بين الحساسية الضوئية ومنع اتساع القمم.',
          explanationEn: 'According to the Beer-Lambert law (A = ε·b·c), longer path lengths (b) increase absorbance signal (A). However, excessive internal volume causes extra-column band broadening. Modern analytical flow cells typically have volumes of 8–12 µL (or <2 µL for UHPLC).',
          explanationAr: 'وفق قانون بير-لامبرت (A = ε·b·c)، يزيد المسار الضوئي الأطول من إشارة الامتصاص. ولكن الحجم الزائد يسبب اتساعاً وتشتتاً للقمم؛ لذا تتراوح أحجام الخلايا التحليلية بين 8 إلى 12 µL (أو أقل من 2 µL في UHPLC).',
          sources: ['Spectrophotometric Flow Cell Optics']
        }
      ]
    },

    // 8. WASTE SYSTEM
    {
      id: 'waste_system',
      nameEn: 'Waste & Drainage System',
      nameAr: 'نظام تصريف الفضلات ومستشعر التسريب (Waste System)',
      subtitleEn: 'Safe fluidic containment with leak detection sensors and vapor traps',
      subtitleAr: 'تجميع آمن للمذيبات العادمة مع مستشعرات كشف التسرب ومصائد الأبخرة',
      roleType: 'core',
      visualKey: 'waste_system',
      descriptionEn: 'Collects hazardous organic solvent effluent from detector and autosampler rinse ports into designated containment carboys, monitored by optical/conductivity leak sensors.',
      descriptionAr: 'يجمع السوائل العادمة والمذيبات العضوية الخارجة من الكاشف والحاقن داخل حاويات مخصصة، مع مراقبة مستمرة بواسطة مستشعرات تسرب لحماية المختبر.',
      informationSections: [
        {
          id: 'safety',
          labelEn: 'Safety',
          labelAr: 'السلامة والبيئة',
          iconName: 'ShieldAlert',
          titleEn: 'Solvent Waste Safety & Static Discharge Prevention',
          titleAr: 'سلامة تصريف المذيبات والوقاية من الشحنات الساكنة',
          briefEn: 'Grounded conductive containers and charcoal vapor filters protect laboratory personnel.',
          briefAr: 'حاويات مؤرضة كهربائياً ومصائد فحمية لحماية كوادر المختبر من الأبخرة والاشتعال.',
          explanationEn: 'Pumping organic solvents through dielectric plastic tubes generates electrostatic charges. Flammable solvents like hexane or acetonitrile can ignite if containers are not grounded.',
          explanationAr: 'يولد سريان المذيبات العضوية عبر أنابيب عازلة شحنات كهربائية ساكنة؛ وقد تشتعل المذيبات المتطايرة إذا لم تكن حاويات التجميع مؤرضة كهربائياً ومزودة بمرشحات عادم فحمية.',
          sources: ['Laboratory Chemical Hygiene Plans']
        }
      ]
    },

    // 9. WORKSTATION / DATA SYSTEM
    {
      id: 'workstation',
      nameEn: 'Data System & Chromatography Workstation',
      nameAr: 'محطة العمل ونظام البيانات (CDS Workstation)',
      subtitleEn: 'Chromatography Data System controlling hardware and integrating detector peaks',
      subtitleAr: 'برمجيات التحكم بالأجهزة وحساب مساحات القمم وضمان النزاهة الرقمية',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn: 'The computer and Chromatography Data System (CDS) software that programs batch queues, acquires raw detector voltage streams, integrates peaks, and calculates quantitative concentrations.',
      descriptionAr: 'الحاسوب وبرمجيات بيانات الكروماتوغرافيا (CDS) المسؤولة عن برمجة دفعات الحقن، ورقمنة إشارات الكواشف، وحساب مساحات القمم والتركيزات بدقة.',
      informationSections: [
        {
          id: 'function',
          labelEn: 'Function',
          labelAr: 'الوظيفة والتكامل',
          iconName: 'Activity',
          titleEn: 'Role of the Chromatography Data System (CDS)',
          titleAr: 'دور نظام البيانات الكروماتوغرافية CDS',
          briefEn: 'Acquisition, signal filtering, baseline tracking, peak integration, and audit trails.',
          briefAr: 'جمع البيانات، تنقية الإشارة، تتبع خط الأساس، حساب المساحات، وسجلات التدقيق.',
          explanationEn: 'The CDS transforms raw detector signals into chromatograms. Algorithms identify peak start, apex, and end points to calculate retention times and areas against calibration curves.',
          explanationAr: 'يحول نظام CDS إشارات الكاشف الخام إلى مخططات كروماتوغرافية؛ حيث تحدد الخوارزميات بداية القمة وذروتها ونهايتها لحساب زمن الاستبقاء والمساحة ومقارنتها بمنحنيات المعايرة.',
          sources: ['Data Integrity in Analytical Laboratories (FDA 21 CFR Part 11 / ALCOA+)']
        }
      ]
    },

    // 10. MIXER
    {
      id: 'mixer',
      nameEn: 'Gradient Mixer & Pulse Damper',
      nameAr: 'خلاط التدرج ومخمد النبضات (Mixer & Damper)',
      subtitleEn: 'Ensures homogeneous solvent blending and smooth baseline pressure',
      subtitleAr: 'يضمن تجانس خلط المذيبات واستقرار الضغط لمنع تموجات خط الأساس',
      roleType: 'optional_config',
      visualKey: 'mixer',
      descriptionEn: 'A high-efficiency micro-chamber containing static mixing baffles or magnetic beads that thoroughly homogenizes blended solvents before reaching the autosampler.',
      descriptionAr: 'حجرة ميكرونية عالية الكفاءة تحوي حواجز خلط ساكنة لمزج المذيبات بتجانس تام قبل وصولها إلى الحاقن الآلي في طرق التدرج المذيب.',
      informationSections: [
        {
          id: 'function',
          labelEn: 'Function',
          labelAr: 'الوظيفة والخلط',
          iconName: 'Activity',
          titleEn: 'Homogeneous Solvent Blending',
          titleAr: 'تجانس مزج المذيبات في الفصل التدرجي',
          briefEn: 'Prevents refractive index baseline ripples caused by incompletely mixed solvent streams.',
          briefAr: 'يمنع تموجات خط الأساس الناتجة عن تفاوت معامل الانكسار للمذيبات غير المتجانسة.',
          explanationEn: 'When aqueous buffers and organic modifiers mix, viscosity and volume contraction occur non-linearly. Static mixers eliminate compositional gradients, stabilizing optical baselines.',
          explanationAr: 'عند اختلاط المحاليل المائية بالمذيبات العضوية، يحدث انكماش حجمي وتغير غير خطي في اللزوجة. يضمن الخلاط تجانس التركيب وإلغاء أي فروق في معامل الانكسار.',
          sources: ['Fluid Mixing in HPLC']
        }
      ]
    },

    // 11. MOBILE PHASE
    {
      id: 'mobile_phase',
      nameEn: 'Mobile Phase Reservoirs & Suction Assembly',
      nameAr: 'خزانات الطور المتحرك وفلاتر السحب (Mobile Phase)',
      subtitleEn: 'High-purity solvent containment with particulate sinker filtration',
      subtitleAr: 'حفظ المذيبات عالية النقاوة مع ترشيح غاطس لحجز الجسيمات العالقة',
      roleType: 'core',
      visualKey: 'mobile_phase',
      descriptionEn: 'Chemically inert borosilicate glass bottles fitted with airtight caps, vapor filters, and 10 µm porous sinker filters that feed clean mobile phase to the vacuum degasser.',
      descriptionAr: 'قوارير زجاجية خاملة كيميائياً من البوروسيليكات GL45 مزودة بأغطية محكمة وفلاتر بخارية وفلاتر غاطسة بمسامية 10 µm لتزويد وحدة إزالة الغازات بمذيب نقي ومستقر وخالٍ من الغبار والترسبات.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Mobile Phase Reservoir Bottles & Trays',
          titleAr: 'التعريف العلمي بقوارير حفظ وتغذية الطور المتحرك',
          briefEn: 'Standardized GL45 borosilicate containment bottles engineered with vapor-tight delivery caps.',
          briefAr: 'قوارير زجاجية تحليلية معيارية GL45 مجهزة بفلاتر غاطسة وأغطية تنفيس بخارية محكمة.',
          explanationEn: 'Mobile phase reservoirs are inert containment vessels housing high-purity chromatographic solvents (water, organic modifiers, buffer salts, ion-pairing agents). Positioned in an elevated tray above the HPLC stack, they feed solvent lines by positive suction head to prevent pump cavitation.',
          explanationAr: 'خزانات الطور المتحرك هي الأوعية الزجاجية الخاملة كيميائياً والمصممة لاحتواء المذيبات التحليلية النقية (مثل الأسيتونيتريل، الميثانول، الماء النقي، والمحاليل المنظمة الملحية). توضع في رف علوي محمي فوق الجهاز وتزود بخطوط سحب فلوروبوليمرية مع فلاتر مسامية غاطسة تستقر في قاع القوارير.',
          bulletPointsEn: [
            'Manufactured from Type 1 Class A borosilicate 3.3 glass with near-zero ion leaching.',
            'Equipped with standardized GL45 screw threads and multi-hole fluoropolymer caps.',
            'Available in clear glass and amber glass (for photosensitive light-sensitive mobile phases).'
          ],
          bulletPointsAr: [
            'مصنوعة من زجاج البوروسيليكات 3.3 عالي الخمول مع انعدام إطلاق أي أيونات قلوية.',
            'مزودة بأعناق معيارية GL45 وأغطية محكمة متعددة المنافذ من الفلوروبوليمر.',
            'تتوفر بنوعين: زجاج شفاف وزجاج بني داكن (Amber) للمذيبات والمركبات الحساسة للضوء.'
          ],
          sources: ['USP <621> Chromatography Solvents', 'Laboratory Glassware Specifications']
        },
        {
          id: 'function',
          labelEn: 'Function',
          labelAr: 'الوظيفة والتشغيل',
          iconName: 'Activity',
          titleEn: 'Continuous Solvent Supply & Evaporation Prevention',
          titleAr: 'الوظيفة في تزويد المذيبات ومنع التبخر التفاضلي',
          briefEn: 'Guarantees uninterrupted volumetric suction while halting composition drift.',
          briefAr: 'إمداد هيدروليكي مستمر دون انقطاع مع منع التبخر التفاضلي وتغير تراكيز المذيب.',
          explanationEn: 'The reservoirs serve as the hydraulic starting point of the chromatography flow path. Sealed safety caps fitted with one-way check valves allow air to enter as liquid is drawn down, while preventing volatile organic solvent components (like methanol or acetonitrile) from evaporating into the ambient air, which would otherwise alter retention times.',
          explanationAr: 'تعمل الخزانات كنقطة انطلاق هيدروليكية لمسار التحليل؛ حيث تغذي مضخة الضغط العالي بتدفق مستمر. تسمح أغطية الأمان المزودة بصمامات تنفيس أحادية الاتجاه بدخول الهواء مع انخفاض مستوى السائل، بينما تمنع تطاير وتبخر المذيبات العضوية السريعة التطاير التي قد يؤدي تبخرها إلى انحراف نسبة الطور المتحرك وتغير أزمنة الاستبقاء.',
          bulletPointsEn: [
            'Provides steady gravity/suction feed preventing dry-running of pump heads.',
            'Maintains constant solvent mixture stoichiometry over multi-day batch runs.',
            'Isolates mobile phase from ambient laboratory particulates and microbial contamination.'
          ],
          bulletPointsAr: [
            'تغذية مستمرة بالسحب الهيدروليكي لمنع جفاف خطوط ورؤوس مضخة الضغط العالي.',
            'الحفاظ على ثبات نسبة خلط المذيبات عبر ساعات وأيام التحليل المتواصلة.',
            'عزل الطور المتحرك عن الغبار المحيط والتلوث الجرثومي المعلق في المختبر.'
          ],
          sources: ['Chromatographic Solvent Preparation Guidelines']
        },
        {
          id: 'importance',
          labelEn: 'Importance',
          labelAr: 'الأهمية والنقاء',
          iconName: 'ShieldAlert',
          titleEn: 'Solvent Purity Standards in HPLC',
          titleAr: 'معايير نقاء المذيبات وتجنب القمم الشبحية',
          briefEn: 'HPLC-grade or LC-MS grade solvents prevent ghost peaks and protect check valves.',
          briefAr: 'المذيبات بدرجة HPLC Grade تمنع ظهور القمم الوهمية وتحمي صمامات ومكونات المضخة.',
          explanationEn: 'Impurities in mobile phase solvents absorb UV light, causing climbing baselines during gradient runs and depositing non-volatile residues on column packing frits. Using analytical HPLC-grade or LC-MS grade solvents with ultrapure water (18.2 MΩ·cm) is the foundational requirement for reproducible chromatography.',
          explanationAr: 'تمتص الشوائب في المذيبات الرديئة الأشعة فوق البنفسجية مما يسبب ارتفاعاً وانجرافاً حاداً في خط الأساس أثناء التدرج، وترسب مواد غير متطايرة تسد فريتات العمود ورؤوس المضخات. كما تتراكم الشوائب العضوية لتخرج لاحقاً على شكل قمم وهمية شبحية (Ghost Peaks) تشوه نتائج التحليل.',
          bulletPointsEn: [
            'Ultrapure water requirement: Type 1 Milli-Q with resistivity of 18.2 MΩ·cm and TOC < 5 ppb.',
            'Low UV cutoff: HPLC-grade solvents must exhibit high optical transparency down to 190 nm.',
            'Eliminates ghost peaks and baseline drift during steep organic modifier gradient runs.'
          ],
          bulletPointsAr: [
            'اشتراطات الماء فائق النقاوة: مقاومة كهربائية 18.2 MΩ·cm ومحتوى كربون عضوي TOC < 5 ppb.',
            'عتبة امتصاص ضوئي منخفضة (UV Cutoff): شفافية بصرية عالية حتى 190 nm في الأشعة فوق البنفسجية.',
            'منع ظهور القمم الوهمية وانجراف خط الأساس أثناء تشغيل التدرج العضوي للمذيبات.'
          ],
          sources: ['Reagent Chemical Specifications', 'ACS Guidelines for Analytical Reagents']
        },
        {
          id: 'main_parts',
          labelEn: 'Sinker Filters',
          labelAr: 'الفلاتر الغاطسة والأنابيب',
          iconName: 'Layers',
          titleEn: '10 µm Sinker Frits & Fluoropolymer Suction Lines',
          titleAr: 'بنية الفلاتر الغاطسة (Sinker Frits) والأنابيب الشعرية',
          briefEn: 'Heavy porous frits rest at bottle floor to capture particulates before pump intake.',
          briefAr: 'فلاتر مسامية ثقيلة تستقر في قاع القارورة بمسامية 10 إلى 20 ميكرون لحجز الشوائب.',
          explanationEn: 'Each suction line is weighted with a porous sinker filter fabricated from sintered titanium, 316L stainless steel, or porous PTFE. Weighing 30–50 grams, it keeps the tube end submerged at the lowest point of the reservoir while blocking any particulate debris larger than 10 µm from entering degasser channels.',
          explanationAr: 'يركب في نهاية كل خط سحب فلتر غاطس ثقيل مصنوع من التيتانيوم المسامي أو الفولاذ SUS316L أو سيراميك PTFE المسامي. يزن الفلتر 30 إلى 50 غراماً لضمان استقراره في أعمق نقطة من القارورة لسحب المذيب حتى آخر قطرة، ويحجز أي شوائب أو بلورات دقيقة تتجاوز 10 ميكرون.',
          bulletPointsEn: [
            'Standard porosity: 10 µm or 20 µm sintered pores providing high surface area with negligible pressure drop.',
            'Suction tubing: Flexible FEP or PFA fluoropolymer lines with 1/8" OD and 1/16" ID.',
            'Titanium sinker frits are preferred for biocompatible and UHPLC applications.'
          ],
          bulletPointsAr: [
            'مسامية معيارية 10 µm أو 20 µm توفر مساحة ترشيح واسعة دون إحداث مقاومة سحب للمضخة.',
            'أنابيب السحب مصنوعة من بوليمرات FEP أو PFA المرنة والخاملة تماماً بقطر خارجي 1/8 بوصة.',
            'تفضل فلاتر التيتانيوم الغاطسة للتطبيقات الصيدلانية والحيوية وأنظمة UHPLC.'
          ],
          sources: ['HPLC Plumbing & Fluid Connections Manual']
        },
        {
          id: 'materials',
          labelEn: 'Materials',
          labelAr: 'المواد والتوافق الكيميائي',
          iconName: 'Cpu',
          titleEn: 'Engineering Materials: Glass, Titanium & Fluoropolymers',
          titleAr: 'المواد الهندسية: زجاج البوروسيليكات والتيتانيوم وPTFE',
          briefEn: 'Chemically inert components preventing leaching and solvent attack.',
          briefAr: 'خمول كيميائي تام لمنع تحلل المذيبات أو تداخل الملدنات البلاستيكية.',
          explanationEn: 'Standard plastic containers (polyethylene, PVC) leach plasticizers (phthalates) that generate massive interference peaks in UV and Mass Spectrometry detectors. Only borosilicate glass and fluoropolymers (PTFE, FEP, PFA) contact mobile phase liquids.',
          explanationAr: 'تحرر العبوات البلاستيكية العادية ملدنات كيميائية وفثالات تظهر كقمم ملوثة هائلة في كواشف الأشعة فوق البنفسجية ومطياف الكتلة. لذلك تصنع الخزانات حصراً من زجاج البوروسيليكات 3.3 الخامل، وتصنع الأغطية وموانع التسريب من PTFE و PBT المقاوم للتآكل.',
          bulletPointsEn: [
            'Bottle: Type 1 Class A Borosilicate Glass 3.3 with hydrolytic resistance class 1.',
            'Safety Caps: Polybutylene terephthalate (PBT) bodies with insert molded PTFE inserts.',
            'Exhaust Valve: Integrated activated carbon filter with PTFE hydrophobic membrane.'
          ],
          bulletPointsAr: [
            'القارورة: زجاج بوروسيليكات Type 1 فئة A بمقاومة مائية من الدرجة الأولى.',
            'أغطية الأمان: بوليمر PBT مع بطانات عازلة من PTFE الخامل.',
            'صمام التنفيس: مرشح فحم نشط مدمج مع غشاء PTFE كاره للماء لحجز الأبخرة.'
          ],
          sources: ['Materials Compatibility in Liquid Chromatography']
        },
        {
          id: 'common_problems',
          labelEn: 'Common Problems',
          labelAr: 'استكشاف الأعطال الشائعة',
          iconName: 'AlertCircle',
          titleEn: 'Reservoir Troubleshooting & Failure Symptom Matrix',
          titleAr: 'استكشاف أعطال خزانات الطور المتحرك وأنماط الفشل',
          briefEn: 'Algal growth, clogged sinker filters, and dry-running are primary operational hazards.',
          briefAr: 'انسداد الفلاتر، نمو الطحالب في المحاليل المائية، ونفاد المذيب ودخول الهواء.',
          explanationEn: 'Careful daily monitoring of solvent bottles prevents costly downstream failures in pumps, autosamplers, and columns.',
          explanationAr: 'تعد المراقبة اليومية الدقيقة لقوارير الطور المتحرك خط الدفاع الأول لحماية المضخة والحاقن وأعمدة الفصل من التلف والأعطال المكلفة.',
          troubleshooting: [
            {
              problem: 'Clogged Solvent Sinker Filter (Pump Cavitation & Pressure Fluctuations)',
              problemAr: 'انسداد الفلتر الغاطس المسامي (تكهف المضخة وتذبذب الضغط)',
              possibleCauses: [
                'Particulates or dust entered unsealed solvent bottle',
                'Buffer salt precipitation inside sintered titanium/stainless pores',
                'Microbial biofilm growth inside porous frit pores from aged buffer'
              ],
              possibleCausesAr: [
                'دخول غبار أو جسيمات عالقة نتيجة ترك القارورة مفتوحة دون غطاء محكم',
                'ترسب وتبلور أملاح المحاليل المنظمة داخل مسام الفلتر المعدني الغاطس',
                'تشكل غشاء حيوي بكتيري (Biofilm) يسد مسام الفلتر نتيجة قدم المحلول المنظم'
              ],
              consequences: [
                'High vacuum resistance at pump inlet causes severe degassing cavitation',
                'Periodic pressure drop and noisy detector baseline'
              ],
              consequencesAr: [
                'مقاومة سحب شديدة تؤدي لتفريغ غير مكتمل وتكهف فقاعات داخل المضخة',
                'هبوط دوري في ضغط النظام وظهور تموجات صاخبة في خط الأساس'
              ],
              verificationSteps: [
                'Remove sinker filter from tubing; if pump pressure stabilizes, filter is clogged.',
                'Sonicate filter in 20% nitric acid (for titanium/stainless) or pure isopropanol.',
                'Replace sinker frit if sonic cleaning fails to restore free flow.'
              ],
              verificationStepsAr: [
                'فصل الفلتر الغاطس عن أنبوب السحب مؤقتاً؛ إذا استقر الضغط، فإن الفلتر مسدود.',
                'تنظيف الفلتر في حمام موجات فوق صوتية (Sonicate) بحامض نيتريك 20% أو إيزوبروبانول.',
                'استبدال الفلتر الغاطس بآخر جديد في حال عدم استعادة التدفق الحر.'
              ]
            },
            {
              problem: 'Microbial or Algal Growth in Aqueous Buffers (Ghost Peaks & Column Clogging)',
              problemAr: 'نمو بكتيري وفطري في المحاليل المائية المنظمة (قمم وهمية وانسداد العمود)',
              possibleCauses: [
                'Aqueous mobile phase left at room temperature without preservative for >48 hours',
                'Buffer salts (phosphate, acetate) providing nutrient medium for microbes',
                'Failure to filter prepared aqueous buffer through 0.22 µm nylon membrane'
              ],
              possibleCausesAr: [
                'ترك الطور المتحرك المائي عند حرارة الغرفة دون مادة حافظة لأكثر من 48 ساعة',
                'أملاح المحاليل المنظمة (الفوسفات والأسيتات) تشكل بيئة غذائية خصبة للبكتيريا',
                'عدم ترشيح المحلول المائي المحضر بفلتر 0.22 µm قبل وضعه في القارورة'
              ],
              consequences: [
                'Irreversible clogging of column inlet frit and skyrocketing backpressure',
                'Broad mysterious ghost peaks eluting across chromatogram'
              ],
              consequencesAr: [
                'انسداد دائم لفريتة مدخل العمود التحليلي وارتفاع حاد في الضغط العكسي للنظام',
                'ظهور قمم وهمية عريضة وغير مبررة تشوش على قمم العينات التحليلية'
              ],
              verificationSteps: [
                'Inspect bottle liquid against bright light for haziness or floating filaments.',
                'Discard contaminated buffer; wash bottle thoroughly with hot ultrapure water.',
                'Add 0.05% sodium azide or 5% organic modifier if method permits.'
              ],
              verificationStepsAr: [
                'فحص سائل القارورة أمام ضوء ساطع لملاحظة أي عكارة أو خيوط معلقة.',
                'إتلاف المحلول الملوث فوراً وغسل القارورة جيداً بالماء النقي الدافئ ثم الميثانول.',
                'إضافة 0.05% أزيد الصوديوم أو 5% أسيتونيتريل لحفظ المحلول إذا سمحت الطريقة.'
              ]
            },
            {
              problem: 'Solvent Bottle Ran Dry (Massive Air Introduction into HPLC System)',
              problemAr: 'نفاد المذيب من القارورة ودخول الهواء إلى كامل مسار الجهاز',
              possibleCauses: [
                'Batch injection sequence exceeded solvent reservoir volume',
                'Sinker filter floating near liquid surface due to kinked or curled tubing'
              ],
              possibleCausesAr: [
                'حجم المذيب غير كافٍ لعدد الحقنات المبرمجة في دفعة التحليل',
                'التواء أنبوب السحب مما جعل الفلتر الغاطس يطفو قرب سطح السائل'
              ],
              consequences: [
                'Air fills degasser, pump heads, autosampler, and column; chromatography halts',
                'Total loss of system pressure generation and possible column bed damage'
              ],
              consequencesAr: [
                'امتلاء قنوات التفريغ ورؤوس المضخات والحاقن والعمود بالهواء وتوقف التحليل',
                'فقدان كامل لضغط النظام وخطر تضرر حشوة العمود الكروماتوغرافي'
              ],
              verificationSteps: [
                'Refill bottle with fresh degassed mobile phase.',
                'Open pump manual purge valve and prime system at 5.0 mL/min with syringe.',
                'Purge autosampler metering needle line and re-equilibrate column.'
              ],
              verificationStepsAr: [
                'إعادة ملء القارورة بمذيب طازج ومحضر بدقة.',
                'فتح صمام التطهير (Purge Valve) وتحضير المضخة بمعدل 5.0 mL/min لسحب الهواء بمحقنة.',
                'تطهير مسار الحاقن الآلي وضخ الطور المتحرك لإعادة استقرار العمود.'
              ]
            }
          ],
          sources: ['Standard Operating Procedures (SOP) for HPLC Systems']
        },
        {
          id: 'maintenance',
          labelEn: 'Maintenance',
          labelAr: 'الممارسات المخبرية والصيانة',
          iconName: 'Wrench',
          titleEn: 'Best Practices & Preventive Maintenance',
          titleAr: 'أفضل الممارسات المخبرية والصيانة الدورية',
          briefEn: 'Daily fresh preparation, dedicated glassware, and ultrasonic cleaning of frits.',
          briefAr: 'تحضير يومي طازج، أوعية زجاجية مخصصة، وتنظيف دوري للفلاتر بالألتراسونيك.',
          explanationEn: 'Maintaining pristine mobile phase reservoirs requires disciplined laboratory hygiene. Never top-off old buffers with fresh solution; always discard remaining liquid and rinse bottles thoroughly.',
          explanationAr: 'تتطلب العناية بخزانات الطور المتحرك انضباطاً صارماً في النظافة المخبرية؛ حيث يُمنع منعاً باتاً إضافة محلول جديد فوق محلول قديم متبقٍ في القارورة، بل يجب إتلاف المتبقي وغسل القارورة جيداً قبل كل تحضير.',
          bulletPointsEn: [
            'Daily: Prepare fresh aqueous buffer solutions; never use aqueous phases older than 48 hours.',
            'Weekly: Ultrasonic clean sinker frits in isopropanol for 15 minutes to clear micro-pores.',
            'Monthly: Replace exhaust vapor filters on GL45 safety caps to ensure unhindered venting.'
          ],
          bulletPointsAr: [
            'يومياً: تحضير محاليل منظمة طازجة، وعدم استخدام أي محلول مائي تجاوز 48 ساعة.',
            'أسبوعياً: تنظيف الفلاتر الغاطسة في حمام الموجات فوق الصوتية بالإيزوبروبانول لمدة 15 دقيقة.',
            'شهرياً: فحص واستبدال فلاتر الأبخرة الكاربونية على أغطية الأمان لضمان تنفيس سليم.'
          ],
          sources: ['GLP Good Laboratory Practice Guidelines']
        },
        {
          id: 'safety',
          labelEn: 'Safety',
          labelAr: 'إرشادات السلامة المخبرية',
          iconName: 'ShieldAlert',
          titleEn: 'Laboratory Chemical Safety for Reservoirs',
          titleAr: 'احتياطات السلامة الكيميائية في المختبر',
          briefEn: 'Vapor containment caps, secondary spill trays, and antistatic grounding.',
          briefAr: 'أغطية مصائد الأبخرة، أحواض احتواء الانسكاب الثانوية، والتأريض ضد الكهرباء الساكنة.',
          explanationEn: 'Organic mobile phase solvents like acetonitrile, methanol, tetrahydrofuran, and hexane are volatile, toxic, and flammable. Standard open bottles allow dangerous fumes into the lab atmosphere.',
          explanationAr: 'المذيبات العضوية مثل الأسيتونيتريل والميثانول والـ THF والهكسان هي مواد متطايرة وسامة وسريعة الاشتعال. يمنع استخدام قوارير مفتوحة أو سدادات قطنية؛ ويجب دائماً استخدام أغطية أمان بمصائد فحمية وحوض احتواء سفلي ضد انسكاب السوائل.',
          bulletPointsEn: [
            'Always position bottles inside the raised secondary spill containment tray on top of HPLC.',
            'Use certified GL45 safety caps with integrated charcoal exhaust filters.',
            'Label each bottle clearly with chemical composition, preparation date, and analyst initials.'
          ],
          bulletPointsAr: [
            'وضع القوارير دائماً داخل حوض احتواء الانسكاب الثانوي في الرف العلوي للجهاز.',
            'استخدام أغطية أمان GL45 معتمدة مزودة بفلاتر فحم نشط لمنع تسرب الأبخرة.',
            'وضع ملصق تعريفي واضح على كل قارورة يبين اسم المذيب، تاريخ التحضير، وتوقيع المحلل.'
          ],
          sources: ['OSHA Laboratory Safety Standard (29 CFR 1910.1450)']
        }
      ]
    }
  ]
};
