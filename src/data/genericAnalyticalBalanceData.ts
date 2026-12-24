import { Instrument } from '../types/models';

export const GENERIC_ANALYTICAL_BALANCE_DATA: Instrument = {
  id: 'generic_analytical_balance',
  nameEn: 'Electronic Analytical Balance (0.1 mg / 0.01 mg)',
  nameAr: 'الميزان التحليلي الإلكتروني فائق الدقة (Analytical Balance)',
  techniqueEn: 'Electromagnetic Force Compensation (EMFC) Weighing Technology',
  techniqueAr: 'تقنية التعويض الكهرومغناطيسي للقوة (EMFC) والوزن الدستوري فائق الحساسية',
  taglineEn: 'Monolithic EMFC Weighing Cell • 0.1 mg Readability • Motorized isoCAL Auto-Calibration • USP <41> / USP <1251> Compliant',
  taglineAr: 'خلية قياس أحادية EMFC • حساسية 0.1 مغ • معايرة آلية داخلية isoCAL • مطابق لمعايير دستور الأدوية USP <41>',
  descriptionEn:
    'The Modern Electronic Analytical Balance is the fundamental cornerstone of quantitative analysis in pharmaceutical, chemical, and forensic laboratories. Operating on the Electromagnetic Force Compensation (EMFC) principle, it achieves 0.1 mg (0.0001 g) to 0.01 mg readability up to 220 g capacity. Equipped with an anti-static glass draft shield, motorized internal isoCAL adjustment, and an illuminated optical leveling system, it fulfills all USP <41> (Balances) and USP <1251> (Weighing on an Analytical Balance) requirements.',
  descriptionAr:
    'يُعد الميزان التحليلي الإلكتروني الركيزة الأساسية للتحليل الكمي في مختبرات الرقابة النوعية الدوائية والتحاليل الجنائية والبحوث الكيميائية. يعمل الميزان وفق مبدأ التعويض الكهرومغناطيسي للقوة (EMFC) من خلال خلية قياس أحادية توفر حساسية 0.1 مغ (0.0001 غرام) حتى سعة 220 غرام. يتميز بحجرة زجاجية واقية من تيارات الهواء ومفرغة للشحنات الساكنة، ومعايرة داخلية مؤتمتة isoCAL، ونظام تسوية بصري مضيء لضمان الامتثال التام لمعايير دستور الأدوية الأمريكي USP <41> و USP <1251>.',
  workflowStepsEn: [
    'Leveling Verification: Inspect the optical spirit bubble to ensure the balance is perfectly horizontal using the front leveling feet.',
    'System Power-up & Thermal Equilibration: Allow the monolithic weighing cell to thermally stabilize for at least 30 to 60 minutes.',
    'Internal Auto-Adjustment (isoCAL / FACT): Motorized internal weights engage automatically upon temperature shift (ΔT = 1.5 K) or elapsed time.',
    'Tare Container Placement: Open the motorized draft shield door, position the weighing vessel on the center of the pan, and press TARE (0.0000 g).',
    'Sample Dispensing & Static Discharge: Carefully transfer the analyte; the integrated ionizer eliminates electrostatic forces on powders.',
    'Draft Shield Closure & Stabilization: Close the draft shield completely; wait for the stability indicator symbol (●) to appear.',
    'Data Acquisition & GLP/GMP Printout: Record the mass directly via RS232/Ethernet to the electronic lab notebook (ELN) with 21 CFR Part 11 audit trail.',
  ],
  workflowStepsAr: [
    'التحقق من الاستواء الأفقي: فحص فقاعة ميزان الماء البصرية للتأكد من استواء الميزان التام وضبط الأقدام المسننة عند الحاجة.',
    'التشغيل والاستقرار الحراري: ترك الميزان موصولاً بالتيار الكهربائي لمدة 30-60 دقيقة للوصول إلى التوازن الحراري لخلية القياس.',
    'المعايرة الذاتية الآلية (isoCAL / FACT): نزول أوزان المعايرة الداخلية المؤتمتة عند حدوث أي تغير في حرارة الغرفة (ΔT = 1.5 K) أو انقضاء المؤقت.',
    'تصفير وعاء الوزن (Tare): فتح الباب الزجاجي الجانبي، وضع قارب أو زجاجة الوزن في مركز الكفة تماماً، والضغط على زر TARE ليظهر (0.0000 g).',
    'إضافة العينة وتفريغ الشحنات: إضافة المادة بدقة؛ يقوم المؤين المدمج بتحييد الشحنات الكهروستاتيكية المسببة لتذبذب وزن المساحيق.',
    'إغلاق حجرة الوزن وانتظار الاستقرار: إغلاق الأبواب الزجاجية بإحكام ومراقبة مؤشر الاستقرار الرقمي الدائري (●) للتأكد من ثبات القراءة.',
    'توثيق القراءة والطباعة الدستورية: نقل القراءة مباشرة إلى السجل الإلكتروني (ELN/LIMS) مع توثيق اسم المحلل والتاريخ والوقت وفق 21 CFR Part 11.',
  ],
  components: [
    {
      id: 'balance_draft_shield',
      nameEn: 'Anti-Static Glass Draft Shield Chamber',
      nameAr: 'حجرة الوزن الزجاجية المضادة للشحنات الساكنة (Draft Shield)',
      subtitleEn: 'Electrically conductive glass enclosure protecting the pan from ambient air currents',
      subtitleAr: 'حجرة زجاجية معالجة بمادة موصلة تمنع تيارات الهواء وتفرغ الشحنات الكهربائية',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'The draft shield isolates the ultra-sensitive weighing pan from turbulent laboratory airflow and temperature gradients. Constructed from conductive coated glass panels, it dissipates electrostatic charges that could otherwise exert false magnetic-like forces of several milligrams.',
      descriptionAr:
        'تحمي حجرة الوزن الزجاجية كفة الميزان الحساسة من التيارات الهوائية وتدرجات الحرارة الناتجة عن أجهزة التكييف وحركة المحللين. تُطلى الألواح الزجاجية بطبقة أكسيد القصدير والإنديوم الشفافة الموصلة كهربائياً لتفريغ الشحنات الساكنة التي قد تسبب قراءات خاطئة تصل إلى عدة ملليغرامات.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Aerodynamic Protection & Static Dissipation',
          titleAr: 'الحماية الإيروديناميكية وتشتيت الشحنات',
          contentEn:
            'Even a gentle laboratory breath or air conditioning velocity (0.2 m/s) generates aerodynamic lift forces on a 90 mm pan exceeding 5 mg. The draft shield features frameless sliding doors with smooth motorized or magnetic glide mechanisms to prevent turbulence.',
          contentAr:
            'حتى أدنى تيار هوائي صادر عن أنظمة التهوية بسرعة 0.2 م/ث يولد قوة رفع ديناميكية على كفة الميزان تتجاوز 5 ملليغرام. توفر الأبواب الزجاجية الانزلاقية الثلاثية (يمنى ويسرى وعلوية) انسيابية تامة تسمح بالوزن المريح باليد اليمنى أو اليسرى دون إحداث دوامات هوائية.',
        },
        {
          id: 'maintenance',
          titleEn: 'Cleaning & Maintenance Protocols',
          titleAr: 'بروتوكولات التنظيف والصيانة الدستورية',
          contentEn:
            'Clean glass panels daily using lint-free microfiber cloths moistened with 70% isopropanol or mild detergent. Never apply aggressive solvents like acetone to anti-static coatings. The doors dismantle tool-free for complete spill cleanup.',
          contentAr:
            'يتم تنظيف الألواح الزجاجية يومياً بقطعة قماش خالية من الوبر مبللة بكحول إيزوبروبانول 70% أو ماء منزوع الأيونات. يُحظر استخدام الأسيتون لحماية طبقة الطلاء المضادة للشحنات. يمكن تفكيك الألواح الزجاجية بسهولة بدون أدوات لتنظيف أي مسحوق منسكب.',
        },
      ],
    },
    {
      id: 'balance_weighing_pan',
      nameEn: 'Stainless Steel 316L Weighing Pan & Draft Ring',
      nameAr: 'كفة الوزن المعيارية وحلقة كسر التيارات (Pan & Draft Ring)',
      subtitleEn: 'High-grade non-magnetic stainless steel pan with aerodynamic flow diffuser',
      subtitleAr: 'كفة دائرية مصقولة من الفولاذ غير المغناطيسي محاطة بحلقة لكسر التيارات الصاعدة',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'The circular weighing pan (typically Ø 80–90 mm) is manufactured from electropolished, non-magnetic austenitic stainless steel (AISI 316L). It rests on a sapphire or hard-ruby knife-edge carrier that transfers vertical load to the EMFC weighing cell while resisting horizontal torque.',
      descriptionAr:
        'كفة دائرية مصقولة كهربائياً بقطر 90 مم مصنوعة من الفولاذ الأوستنيتي غير القابل للتمغنط (AISI 316L). ترتكز الكفة على عمود ارتكاز دقيق مدعوم بعقيق الياقوت ينقل الحمل العمودي مباشرة إلى خلية القياس، ومحاط بحلقة حماية فولاذية (Draft Ring) تكسر التيارات الهوائية الصاعدة تحت الكفة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Corner Load (Eccentricity) Mechanics',
          titleAr: 'ميكانيكا التحميل اللامركزي (Corner Load Test)',
          contentEn:
            'According to OIML R76 and USP <41>, placing a test mass off-center must not induce measurement errors. The mechanical parallelogram flexure suspension absorbs eccentric moments, maintaining strict ±0.1 mg repeatability across all 4 quadrants.',
          contentAr:
            'وفقاً لمعايير OIML R76 و USP <41>، فإن وضع الكتلة على أطراف الكفة بدلاً من المركز يجب ألا يؤثر على القراءة. يقوم نظام التعليق المتوازي (Parallelogram Flexure) بامتصاص عزم الالتواء، مما يضمن دقة متطابقة في كافة أرباع الكفة ضمن حدود ±0.1 مغ.',
        },
        {
          id: 'safety',
          titleEn: 'Handling Precautions & Maximum Capacity',
          titleAr: 'احتياطات الاستخدام وحماية الحمل الزائد',
          contentEn:
            'Never drop weighing vessels onto the pan. Integrated mechanical overload stops protect the weighing cell against sudden vertical shocks up to 50 kg without zero-point deviation.',
          contentAr:
            'يجب تجنب إسقاط أوعية الوزن بقوة على الكفة. يحتوي الميزان على مصدات ميكانيكية للحماية من الحمل الزائد (Overload Protection) تقي الخلية من الصدمات الرأسية الفجائية حتى 50 كغ دون أن ينحرف خط الصفر.',
        },
      ],
    },
    {
      id: 'balance_emfc_sensor',
      nameEn: 'Monolithic Electromagnetic Force Compensation (EMFC) Weighing Cell',
      nameAr: 'خلية قياس التعويض الكهرومغناطيسي الأحادية (Monolithic EMFC Cell)',
      subtitleEn: 'High-precision electrodynamic force transducer based on Lorentz force feedback',
      subtitleAr: 'محول كهروديناميكي فائق الدقة يعوض وزن العينة بقوة لورنتز الكهرومغناطيسية',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The heart of the analytical balance: a monolithic block milled from a single billet of special aircraft aluminum alloy (MonoBloc). A moving coil suspended in a permanent neodymium magnetic field generates a counteracting Lorentz force: F = B · I · L. An optical position sensor detects deflection down to nanometers and regulates electric current to restore equilibrium.',
      descriptionAr:
        'قلب الميزان التحليلي: كتلة أحادية منحوتة بتقنية التفريغ الكهربائي من سبيكة ألمنيوم طيراني واحدة (MonoBloc) خالية تماماً من البراغي والمفاصل التقليدية. عند وضع عينة على الكفة، ينحرف ذراع الرافعة بمقدار نانومترات ترصدها خلية ضوئية، فتقوم دارة التغذية العكسية بضخ تيار كهربائي دقيق في ملف داخل حقل مغناطيسي دائم لتوليد قوة لورنتز مضادة تعيد الذراع للصفر. يتناسب هذا التيار طردياً وبدقة تامة مع كتلة العينة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Lorentz Force Principle & Dynamic Resolution',
          titleAr: 'مبدأ قوة لورنتز والتعويض الكهرومغناطيسي',
          contentEn:
            'The counterforce equation is F = B · I · L, where B is magnetic flux density, I is coil current, and L is effective coil conductor length. Because F equals gravitational mass times acceleration (m · g), the digital current measurement directly translates to mass with exceptional linearity over 2,200,000 internal digitizer counts.',
          contentAr:
            'معادلة قوة التعويض: F = B · I · L، حيث B شدة المجال المغناطيسي، I شدة التيار، و L طول السلك. بما أن القوة تعادل الكتلة مضروبة بتسارع الجاذبية (m · g)، فإن قياس التيار يعطي كتلة العينة بدقة خيالية تتجاوز 2.2 مليون نقطة تفريق رقمية دون أي تخلف مرن (Hysteresis-free).',
        },
        {
          id: 'troubleshooting',
          titleEn: 'Thermal Drift & Stabilization Troubleshooting',
          titleAr: 'الانجراف الحراري واستقرار خط الأساس',
          contentEn:
            'Temperature fluctuations cause thermal expansion of aluminum and change magnetic field strength. The monolithic design features an integrated PT100 temperature sensor that triggers automatic internal calibration (isoCAL) when temperature drifts exceed 1.5 °C.',
          contentAr:
            'تؤدي تغيرات حرارة الغرفة إلى تمدد المعادن وتغير شدة الحقل المغناطيسي. تحتوي الخلية الأحادية على حساس حراري بلاتيني PT100 يرصد أي تغير يتجاوز 1.5 درجة مئوية، ليطلق فوراً بروتوكول المعايرة الذاتية (isoCAL) لتعويض الانجراف الحراري تلقائياً.',
        },
      ],
    },
    {
      id: 'balance_terminal_display',
      nameEn: 'Touchscreen Terminal & Dynamic Stability Indicator',
      nameAr: 'شاشة التحكم اللمسية ومؤشر الاستقرار الرقمي (Terminal & Display)',
      subtitleEn: 'High-contrast graphic display showing live mass, stability ring, and tare functions',
      subtitleAr: 'شاشة لمسية واضحة تعرض الكتلة الفورية ومؤشر الثبات ودليل الامتثال الدستوري',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'The ergonomic user terminal features a 7-inch color touchscreen display with optical touch buttons for Tare and Zero. It incorporates a real-time stability detector (displaying a stable circle ● when reading fluctuations fall below 0.05 mg), a capacity bar tracker, and digital minimum sample weight indicators (USP <41> MinWeigh).',
      descriptionAr:
        'وحدة تحكم تفاعلية ملونة بشاشة لمسية 7 بوصات مع مفاتيح بصرية للتصفير (Zero) والخصم (Tare). توفر الشاشة مؤشراً دائرياً ديناميكياً يضيء عند استقرار القراءة التام (●)، وشريطاً بصرياً يوضح النسبة المستهلكة من السعة القصوى (Capacity Bar) لمنع التحميل الزائد، بالإضافة إلى تحذير الحد الأدنى لوزن العينة وفق USP <41>.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Digital Filtering & Environmental Adaptation',
          titleAr: 'مرشحات الاهتزاز الرقمية والتكيف البيئي',
          contentEn:
            'Configurable digital infinite impulse response (IIR) and low-pass filters allow the balance to adapt to unstable environments (e.g., fume hoods, production floors, or earthquake-prone zones) by balancing response speed against noise suppression.',
          contentAr:
            'تتيح خوارزميات الترشيح الرقمي (IIR Filters) ضبط حساسية الميزان وفق بيئة العمل: الوضع المستقر للمختبرات النموذجية، أو وضع مقاومة الاهتزازات لخزانات سحب الغازات وغرف الإنتاج، لضمان استقرار سريع للقراءة خلال 1.5 إلى 2 ثانية.',
        },
      ],
    },
    {
      id: 'balance_isocal_weights',
      nameEn: 'Motorized Internal IsoCAL / FACT Calibration Weights',
      nameAr: 'أوزان المعايرة الداخلية المؤتمتة (Internal isoCAL Mechanism)',
      subtitleEn: 'Class E2 stainless steel internal test masses with servo-motorized deployment',
      subtitleAr: 'كتل عيارية داخلية من رتبة E2 تنزل بمحرك سيرفو للمعايرة الذاتية المستمرة',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Dual high-precision OIML Class E2 internal reference weights housed in a dust-tight compartment. Controlled by automated software logic, an internal stepper motor gently lowers the masses onto the weighing mechanism to verify linearity and sensitivity without user intervention.',
      descriptionAr:
        'كتلتان عياريتان من رتبة الدقة E2 محفوظتان داخل حجرة معزولة عن الغبار داخل جسم الميزان. يقوم محرك سيرفو دقيق بإنزال هذه الأوزان على نظام التعليق الداخلي تلقائياً عند تشغيل الميزان أو عند رصد تغير في درجات الحرارة أو الرطوبة، لضبط حساسية وخطية الميزان دون الحاجة لكتل خارجية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'USP <41> Compliance & Automated Verification',
          titleAr: 'الامتثال لمعيار USP <41> والتحقق الذاتي',
          contentEn:
            'USP <41> dictates that analytical balances must be verified for accuracy and repeatability. Internal automatic calibration provides continuous drift correction, recording timestamped calibration logs into the audit trail.',
          contentAr:
            'يشترط دستور الأدوية التحقق الدوري من دقة الموازين. تضمن المعايرة الداخلية المؤتمتة حماية العينات الدوائية الحساسة من أي خطأ ناتج عن حرارة الغرفة، مع تسجيل كافة عمليات الضبط في سجل التدقيق الإلكتروني للامتثال لمتطلبات FDA 21 CFR Part 11.',
        },
      ],
    },
    {
      id: 'balance_leveling_feet',
      nameEn: 'Illuminated Optical Spirit Level & Leveling Feet',
      nameAr: 'ميزان الماء البصري المضيء وأقدام الضبط الأفقية (Leveling System)',
      subtitleEn: 'High-visibility illuminated level bubble with precision brass leveling screws',
      subtitleAr: 'فقاعة ميزان استواء مائي مضيئة مع براغي نحاسية مسننة لتسوية أفقية تامة',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'A precision spirit level with LED backlight situated conveniently on the front panel. Heavy-duty knurled brass feet allow precise leveling. Any tilt angle (θ) induces a cosine error: Measured Mass = Actual Mass · cos(θ), making true horizontal leveling vital for 0.1 mg precision.',
      descriptionAr:
        'ميزان استواء مائي فائق الحساسية مزود بإضاءة خلفية LED مثبت في مقدمة الميزان لسهولة المشاهدة، مدعوم بأقدام نحاسية مسننة ثقيلة تتيح الضبط الدقيق. إن أي ميلان بمقدار زاوية (θ) يؤدي إلى خطأ زاوية جيب التمام: الكتلة المقاسة = الكتلة الحقيقية × cos(θ)، مما يجعل الضبط الأفقي شرطاً حتمياً لدقة 0.1 مغ.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Inclination Error Formula & Real-time Sensor',
          titleAr: 'معادلة خطأ الميل والحساس الإلكتروني',
          contentEn:
            'A tilt of only 0.5 degrees introduces an error of ~0.0038% (8.4 mg on a 220 g capacity). Modern balances integrate an optoelectronic tilt sensor that flashes a warning on the screen if leveling is lost.',
          contentAr:
            'إن ميلاً طفيفاً بمقدار 0.5 درجة يسبب خطأ وزني يبلغ 8.4 ملليغرام عند سعة 220 غرام. تزود الموازين الحديثة بحساس ميلان إلكتروني يعرض تنبيهاً مرئياً على الشاشة إذا فقد الميزان استواءه الأفقي ويمنع توثيق القراءات حتى إعادة التسوية.',
        },
      ],
    },
    {
      id: 'balance_deionizer',
      nameEn: 'Integrated Electrostatic Ionizer & Neutralizer',
      nameAr: 'مؤين تفريغ الشحنات الكهروستاتيكية (Anti-Static Ionizer)',
      subtitleEn: 'Point-discharge bipolar high-voltage ionizer neutralizing charged powders and plastic containers',
      subtitleAr: 'مولد أيونات ثنائي القطبية يزيل الشحنات الساكنة العالقة بالمساحيق والعبوات البلاستيكية',
      roleType: 'optional_config',
      visualKey: 'autosampler',
      descriptionEn:
        'Electrostatic charges accumulated on glass containers, weighing boats, or fine pharmaceutical powders exert attractive or repulsive Coulomb forces on the weighing pan. The integrated ionizer blows positive and negative ions to neutralize static charges within 2 seconds.',
      descriptionAr:
        'تتراكم الشحنات الكهروستاتيكية بسهولة على قوارب الوزن البلاستيكية والزجاج والمساحيق الدوائية الجافة، مما يولد قوى كولوم تجاذبية أو تنافرية مع جسم الميزان تؤدي إلى قراءات طافية غير مستقرة. يقوم المؤين المدمج بضخ سيل من الأيونات الموجبة والسالبة لمعادلة الشحنة خلال ثانيتين.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Coulomb Forces & Weighing Instability',
          titleAr: 'قوى كولوم وتذبذب قراءات الوزن',
          contentEn:
            'Dry powders (relative humidity < 40%) can hold charges exceeding 10 kV, creating phantom forces up to 20 mg. Deionizing neutralizes these forces, ensuring rapid weighing stability and preventing powder scattering.',
          contentAr:
            'في غرف المختبرات الجافة (رطوبة < 40%)، قد تحمل المساحيق جهداً يتجاوز 10 آلاف فولت، مسببة وزناً وهمياً يتذبذب باستمرار وتطايراً للمسحوق بفعل التنافر. يضمن المؤين الحياد الكهربائي التام واستقراراً سريعاً لأوزان المواد الفعالة (API).',
        },
      ],
    },
    {
      id: 'balance_connectivity',
      nameEn: 'RS232 / USB / Ethernet & 21 CFR Part 11 Interface',
      nameAr: 'منافذ الاتصال وتوثيق السجلات الدستورية (Data Connectivity & Audit Trail)',
      subtitleEn: 'Secure bidirectional data ports with GLP/GMP printout engine and electronic signatures',
      subtitleAr: 'منافذ آمنة لنقل البيانات وتوثيق سجلات GLP/GMP والتوقيع الإلكتروني للأدوية',
      roleType: 'optional_config',
      visualKey: 'detector',
      descriptionEn:
        'Comprehensive communication suite including RS232, dual USB ports, and Ethernet/LAN. Interfaces with laboratory LIMS, analytical balances networks, and barcode scanners. Fully compliant with FDA 21 CFR Part 11 for electronic records, user permissions, and tamper-proof audit trails.',
      descriptionAr:
        'منظومة اتصالات متكاملة تشمل منفذ RS232 التسلسلي، ومنافذ USB المزدوجة، ومنفذ شبكة Ethernet. تتصل بنظام إدارة معلومات المختبر (LIMS) وقارئات الباركود والطابعات المعيارية. تدعم متطلبات هيئة الغذاء والدواء الأمريكية FDA 21 CFR Part 11 لضمان سلامة السجلات والتوقيع الإلكتروني وتتبع التدقيق غير القابل للتعديل.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'ALCOA+ Data Integrity Principles',
          titleAr: 'مبادئ سلامة البيانات ALCOA+ والطباعة الدستورية',
          contentEn:
            'Every recorded weight is stamped with the instrument serial number, analyst ID, tare weight, net weight, temperature, and calibration status, preventing manual transcription errors.',
          contentAr:
            'تطبع كل عملية وزن تقريراً معتمداً يتضمن الرقم التسلسلي للميزان، واسم المحلل، وكتلة الوعاء، والكتلة الصافية، وحرارة الغرفة، وحالة المعايرة، امتثالاً لمبادئ ALCOA+ ومنعاً لأي خطأ ناتج عن التدوين اليدوي.',
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hs_shield',
      x: 0.5,
      y: 0.32,
      componentId: 'balance_draft_shield',
      labelEn: 'Anti-Static Draft Shield',
      labelAr: 'حجرة الوزن الزجاجية',
      roleType: 'core',
    },
    {
      id: 'hs_pan',
      x: 0.5,
      y: 0.44,
      componentId: 'balance_weighing_pan',
      labelEn: 'Weighing Pan & Draft Ring',
      labelAr: 'كفة الوزن وحلقة كسر التيارات',
      roleType: 'core',
    },
    {
      id: 'hs_emfc',
      x: 0.5,
      y: 0.58,
      componentId: 'balance_emfc_sensor',
      labelEn: 'Monolithic EMFC Weighing Cell',
      labelAr: 'خلية قياس التعويض الكهرومغناطيسي',
      roleType: 'core',
    },
    {
      id: 'hs_terminal',
      x: 0.5,
      y: 0.76,
      componentId: 'balance_terminal_display',
      labelEn: 'Touch Terminal & Stability Display',
      labelAr: 'شاشة التحكم ومؤشر الاستقرار',
      roleType: 'core',
    },
    {
      id: 'hs_isocal',
      x: 0.72,
      y: 0.55,
      componentId: 'balance_isocal_weights',
      labelEn: 'Internal isoCAL Weights',
      labelAr: 'أوزان المعايرة المؤتمتة',
      roleType: 'core',
    },
    {
      id: 'hs_level',
      x: 0.28,
      y: 0.74,
      componentId: 'balance_leveling_feet',
      labelEn: 'Optical Level Bubble & Feet',
      labelAr: 'ميزان الماء وأقدام الاستواء',
      roleType: 'core',
    },
    {
      id: 'hs_deionizer',
      x: 0.30,
      y: 0.38,
      componentId: 'balance_deionizer',
      labelEn: 'Electrostatic Ionizer',
      labelAr: 'مؤين تفريغ الشحنات',
      roleType: 'optional_config',
    },
    {
      id: 'hs_connectivity',
      x: 0.78,
      y: 0.72,
      componentId: 'balance_connectivity',
      labelEn: 'Connectivity & Audit Trail',
      labelAr: 'منافذ الاتصال وسجل التدقيق',
      roleType: 'optional_config',
    },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Continuous Weight Drift & Unstable Baseline (Non-Stabilizing Digit)',
      faultNameAr: 'انجراف وانزياح مستمر في القراءة وعدم ظهور مؤشر الاستقرار (Drifting Display)',
      rootCauseEn: 'Thermal gradient between sample vessel and weighing cell (weighing warm or cold objects), draft shield door ajar, or strong HVAC air turbulence.',
      rootCauseAr: 'وجود تدرج حراري بين وعاء العينة وخلية الميزان (وزن عينة دافئة أو مبردة تولد تيارات حمل هوائية)، أو عدم إغلاق الأبواب الزجاجية بإحكام، أو هبوب تيارات تكييف مباشرة.',
      analyticalImpactEn: 'Violates USP <41> repeatability requirements; systematic negative drift (evaporation) or positive drift (moisture sorption) corrupts API assay preparation.',
      analyticalImpactAr: 'فشل اختبار التكرارية وفق USP <41>؛ وانحراف وزني إيجابي (امتصاص رطوبة) أو سلبي (تبخر المذيب) يؤدي إلى تحضير محاليل عيارية ذات تراكيز خاطئة تماماً.',
      correctiveActionEn: 'Equilibrate samples to room temperature (21 ± 1 °C) for 30 min, close all draft doors, adjust digital filter to "Unstable Environment", and verify HVAC draft velocity < 0.2 m/s.',
      correctiveActionAr: 'ترك العينات لتتوازن حرارياً مع حرارة الغرفة (21 ± 1 مئوية) لمدة 30 دقيقة على طاولة الغرانيت، إغلاق الدروع الزجاجية بالكامل، وتعديل مرشح الاهتزاز الرقمي إلى "بيئة غير مستقرة".',
    },
    {
      faultNameEn: 'Electrostatic Attraction: Fluctuating Numbers & Floating Zero-Point',
      faultNameAr: 'تذبذب عشوائي في الأرقام وتطاير المساحيق بفعل الشحنات الكهروستاتيكية (Static Charge)',
      rootCauseEn: 'Accumulation of static electric charges (> 5 kV) on plastic weighing boats, borosilicate glass, or dry powders in low ambient humidity (< 40% RH).',
      rootCauseAr: 'تراكم شحنات كهربائية ساكنة تتجاوز 5 آلاف فولت على قوارب الوزن البلاستيكية أو الزجاج الجاف نتيجة الاحتكاك في بيئة ذات رطوبة نسبية منخفضة (< 40%).',
      analyticalImpactEn: 'Coulomb forces exert phantom attractive/repulsive forces up to 10–20 mg; weighing result changes as analyst moves hands near the draft shield.',
      analyticalImpactAr: 'تولد قوى كولوم تجاذبية وهمية مع كفة وهيكل الميزان تصل إلى 10-20 ملليغرام، وتتغير القراءة بمجرد اقتراب يد المحلل من الزجاج.',
      correctiveActionEn: 'Activate point-discharge bipolar ionizer for 3–5 seconds before weighing, use conductive anti-static weighing vessels or aluminum pans, and maintain room humidity at 45–55% RH.',
      correctiveActionAr: 'تشغيل المؤين ثنائي القطبية لمدة 3 إلى 5 ثوانٍ فوق الوعاء والمسحوق قبل الوزن، استخدام قوارب وزن من الألمنيوم أو البلاستيك الموصل للشحنات، وضبط رطوبة الغرفة عند 45-55%.',
    },
    {
      faultNameEn: 'Corner Load (Eccentricity) Error: Unequal Readings at Pan Quadrants',
      faultNameAr: 'خطأ التحميل اللامركزي: اختلاف القراءة عند نقل الكتلة لأطراف الكفة (Corner Load)',
      rootCauseEn: 'Mechanical shock, drop on weighing pan, or damaged parallelogram flexure guides/ruby bearings inside the monolithic EMFC cell.',
      rootCauseAr: 'تعرض الكفة لصدمة ميكانيكية رأسية أو سقوط جسم ثقيل، مما سبب التواءً ميكانيكياً في أذرع التعليق المتوازي (Flexure Pivot Guides) أو محامل الياقوت.',
      analyticalImpactEn: 'Weighing error exceeds ±0.1 mg depending on container placement, failing the mandatory compendial USP <41> eccentricity tolerance.',
      analyticalImpactAr: 'تجاوز حدود الخطأ الدستوري المسموح به (USP <41>) بمقدار يزداد كلما ابتعد الوعاء عن مركز الكفة، مما يخل بموثوقية تحضير العينات المرجعية.',
      correctiveActionEn: 'Perform compendial corner load test per USP <41> using calibrated half-capacity test weight; recalibrate eccentric adjustment screws or replace damaged flexure bearing.',
      correctiveActionAr: 'إجراء فحص التحميل اللامركزي بكتلة عيارية تساوي نصف السعة القصوى في الأرباع الأربعة؛ إعادة ضبط براغي التوازن اللامركزي الداخلية أو استبدال مفاصل التوجيه المرنة.',
    },
    {
      faultNameEn: 'isoCAL / FACT Auto-Calibration Motor Failure or Error 54',
      faultNameAr: 'فشل نزول أوزان المعايرة الداخلية المؤتمتة وظهور رمز الخطأ Err 54',
      rootCauseEn: 'Dust accumulation or mechanical jamming of internal servo-motor lever, defective position limit microswitch, or power dip during internal adjustment.',
      rootCauseAr: 'تراكم الغبار أو انحشار ميكانيكي لذراع محرك السيرفو الداخلي، أو تلف مفتاح نهاية الشوط الميكروي (Limit Switch)، أو هبوط مفاجئ في الجهد الكهربائي أثناء المعايرة.',
      analyticalImpactEn: 'Instrument locks out or fails to compensate for daily temperature expansion, leading to uncalibrated measurements violating 21 CFR Part 11 integrity.',
      analyticalImpactAr: 'توقف الميزان عن المعايرة التلقائية وعرض تنبيه خطأ، مما يجعل جميع القراءات غير معتمدة دستورياً لعدم تعويض الانجراف الحراري اليومي.',
      correctiveActionEn: 'Power-cycle balance; gently inspect internal weight mechanism compartment for foreign powder obstruction, clean with dry nitrogen gas, or run manual external calibration with E2 weights.',
      correctiveActionAr: 'إعادة تشغيل الميزان، فحص حجرة الأوزان الداخلية وتنظيفها بلطف بنفث غاز النيتروجين الجاف لإزالة أي ذرات مسحوق منسكبة، أو تفعيل المعايرة الخارجية بكتل E2 معتمدة مؤقتاً.',
    },
    {
      faultNameEn: 'Inclination Tilt Error: Level Bubble Out-of-Center & Cosine Inaccuracy',
      faultNameAr: 'خطأ ميلان الميزان: خروج فقاعة الاستواء عن المركز وخطأ زاوية جيب التمام',
      rootCauseEn: 'Accidental bumping of weighing table, loose leveling feet locknuts, or floor subsidence shifting the marble table plane.',
      rootCauseAr: 'ارتطام غير مقصود بطاولة الميزان، أو ارتخاء عذقات تثبيت الأقدام النحاسية المسننة، أو هبوط طفيف في أرضية المختبر غير المعزولة.',
      analyticalImpactEn: 'Systematic negative mass error: Measured Mass = True Mass · cos(θ); at 0.5° tilt, introduces ~8.4 mg error at 220 g capacity.',
      analyticalImpactAr: 'خطأ وزني منهجي سالب يتناسب مع زاوية الميلان: الكتلة المقاسة = الحقيقية × cos(θ)؛ حيث يسبب ميل بمقدار 0.5 درجة نقصاً بحدود 8.4 ملليغرام عند السعة القصوى.',
      correctiveActionEn: 'Rotate front knurled leveling feet until the backlit optical bubble is dead-center within the indicator circle, lock nuts tightly, and initiate full recalibration.',
      correctiveActionAr: 'تدوير الأقدام المسننة الأمامية بدقة حتى تتمركز الفقاعة المضيئة تماماً داخل الحلقة المركزية الدائرية، إحكام قفل العذقات، ثم إجراء معايرة داخلية كاملة.',
    },
  ],
};

/**
 * ============================================================================
 * 2. ULTRA-MICRO & MICRO BALANCE (0.1 µg / 1 µg READABILITY)
 * ============================================================================
 * Standard Pharmacopeial Reference:
 * - USP <41> Balances (Minimum Weight Calculation: m_min = 2000 · s)
 * - USP <1251> Weighing on an Analytical Balance (Micro-weighing guidelines)
 * - Ph. Eur. 2.1.7 (Balances for analytical purposes)
 * - OIML R76 / Class I Special Accuracy Instrument
 */
export const GENERIC_MICRO_BALANCE_DATA: Instrument = {
  id: 'generic_micro_balance',
  nameEn: 'Ultra-Micro & Micro Analytical Balance (0.1 µg / 1 µg)',
  nameAr: 'ميزان الميكرو والألترا-ميكرو فائق الحساسية (Micro Balance 0.1 µg)',
  techniqueEn: 'Dual-Chamber Aerodynamic EMFC Micro-Weighing Technology',
  techniqueAr: 'تقنية الوزن الميكروي المعزولة ثنائية الحجرات بالتعويض الكهرومغناطيسي فائق الدقة',
  taglineEn: 'Sub-Microgram Readability (0.0000001 g) • Dual Automated Draft Shields • USP <41> Minimum Sample Weight < 2 mg',
  taglineAr: 'حساسية تحت الميكروغرام (0.1 ميكروغرام) • درعان هوائيان مؤتمتان • وزن عينات دستورياً تحت 2 مغ وفق USP <41>',
  descriptionEn:
    'The Ultra-Micro Analytical Balance represents the pinnacle of mass metrology in pharmaceutical nanotechnology, organic micro-elemental analysis, and quantitative trace reference standard preparation. Featuring a readability of 0.1 µg (0.0000001 g or 0.1 microgram) and 6 to 7 decimal digits, it enables compliant weighing of micro-samples under 2 to 5 mg without violating the strict 0.10% maximum measurement uncertainty demanded by USP <41>. It incorporates a dual-nested motorized glass draft shield, an optical-touch zero-contact door control system, active point-discharge anti-static ionization needles, and a titanium weighing pan suspended on synthetic sapphire knife-edges to prevent thermal air turbulence and magnetic hysteresis.',
  descriptionAr:
    'يمثل ميزان الميكرو والألترا-ميكرو قمة الهندسة المترولوجية للكتلة في أبحاث تكنولوجيا النانو الصيدلانية، وتحاليل العناصر العضوية الدقيقة، وتعيين معايير المقارنة المرجعية الدستورية النادرة وفائقة الفاعلية. يوفر الميزان حساسية ميكروية تصل إلى 0.1 ميكروغرام (0.0000001 غرام، أي 7 خانات عشرية) بسعة تصل إلى 6-10 غرامات، مما يسمح بوزن عينات متناهية الصغر تقل عن 2 إلى 5 ملليغرام مع استيفاء شرط اللايقين الدستوري الصارم (أقل من 0.10%) وفق USP <41> و EP 2.1.7. يعتمد الميزان على تصميم فريد بحجرتين زجاجيتين متداخلتين مؤتمتتين (Inner & Outer Draft Shields)، ونظام فتح بالاستشعار الضوئي دون لمس، وإبر مؤينة مدمجة مفرغة للشحنات الساكنة، وكفة تيتانيوم معلقة على محامل عقيق الياقوت الأزرق الصلب لعزل خلية القياس تماماً عن التيارات الحرارية الناتجة عن حرارة جسم المحلل.',
  workflowStepsEn: [
    'Acoustic & Thermal Pre-Equilibration: System must sit undisturbed on an active vibration-isolation marble table for at least 2 hours in a laminar draft-free room.',
    'Automated Optical Level Verification: Optoelectronic tilt sensor validates planar alignment; auto-leveling motorized feet correct any micro-inclination.',
    'Proactive Static Neutralization: Integrated bipolar piezo-ionizer showers the inner chamber with balanced ion clouds before sample introduction.',
    'Zero-Contact Automatic Draft Door Opening: Hand gesture sensors command the outer and inner draft shields to glide open smoothly without air turbulence.',
    'Micro-Vessel Placement on Titanium Mesh Pan: Tare container (e.g. ultra-light platinum crucible or quartz boat) is positioned with ceramic non-magnetic tweezers.',
    'Dual-Shield Sealing & Micro-Stabilization: Dual shields auto-seal; the EMFC transducer stabilizes within 8–10 seconds to a rock-solid 0.1 µg baseline.',
    'Micro-Dispensing & Audit Logging: Analyte is dispensed under laminar airflow; mass is transmitted via secure Ethernet to LIMS with 21 CFR Part 11 electronic signatures.',
  ],
  workflowStepsAr: [
    'الاستقرار الصوتي والحراري التمهيدي: وضع الميزان على طاولة رخام عازلة للاهتزازات النشطة دون أي تشويش لمدة ساعتين على الأقل في بيئة مستقرة حرارياً (21.0 ± 0.5 مئوية).',
    'التحقق البصري الآلي من الاستواء: حساس الميلان الكهروضوئي يتحقق من الاستواء الأفقي للميزان، مع تصحيح أي ميلان ميكروي بدقة.',
    'تفريغ الشحنات الاستباقي بالمؤين: يطلق مؤين الكوارتز البيزوكهربائي سحابة متوازنة من الأيونات داخل الحجرة لمعادلة أي شحنة ساكنة.',
    'فتح الأبواب الزجاجية بدون لمس: مستشعرات بصرية تستجيب لحركة اليد لفتح الحجرتين الزجاجيتين المتداخلتين بسلاسة فائقة دون إحداث دوامات هوائية.',
    'وضع وعاء الوزن على كفة التيتانيوم: وضع قارب الوزن أو بوتقة البلاتين باستخدام ملاقط خزفية (Ceramic Tweezers) غير ممغنطة في مركز الكفة.',
    'إغلاق الدرع المزدوج والاستقرار الميكروي: انغلاق الحجرتين تلقائياً؛ تستقر قراءة خلية EMFC الميكروية خلال 8-10 ثوانٍ ويظهر رمز الاستقرار (●).',
    'الوزن الدستوري والتوثيق الإلكتروني: وزن العينة بدقة، ونقل القراءة المعتمدة مباشرة إلى نظام LIMS مع التوقيع الإلكتروني الكامل وفق 21 CFR Part 11.',
  ],
  components: [
    {
      id: 'mb_dual_draft_shield',
      nameEn: 'Dual-Nested Motorized Conductive Draft Shield Enclosure',
      nameAr: 'حجرة الحماية الهوائية الزجاجية المزدوجة والمتداخلة آلياً (Dual Draft Shield)',
      subtitleEn: 'Nested inner and outer conductive glass chambers preventing hand-heat thermal drafts',
      subtitleAr: 'حجرتان زجاجيتان متداخلتان مطليتان بمادة موصلة تعزل كفة الميزان عن حرارة يد المحلل',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'A revolutionary dual-chamber shielding system designed specifically for sub-milligram metrology. The outer motorized glass enclosure isolates against room convection drafts, while the inner miniature glass chamber creates a microclimate directly around the weighing pan. This prevents body heat radiation from the operator’s hands from inducing micro-convection air currents that cause baseline drift at the 0.1 µg level.',
      descriptionAr:
        'منظومة درع هوائي متطورة مصممة خصيصاً للموازين الميكروية. تتكون من حجرة زجاجية خارجية مؤتمتة تقي من التيارات الهوائية العامة، وحجرة زجاجية داخلية مصغرة تحيط مباشرة بكفة الميزان. يعمل هذا الدرع المزدوج كحاجز حراري متكامل يمنع الإشعاع الحراري الصادر من يدي المحلل من تسخين الهواء حول الكفة وتوليد تيارات صاعدة تؤدي إلى انزياح الوزن على مستوى 0.1 ميكروغرام.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Thermal Barrier Physics & Hand-Radiated Drafts',
          titleAr: 'الفيزياء الحرارية وتيارات الحمل الناتجة عن إشعاع اليد',
          contentEn:
            'Human body heat radiates approximately 80 to 100 Watts, heating nearby ambient air by 0.5 to 1.5 °C within seconds. In micro-balances, a 0.1 °C temperature differential produces an upward buoyant convective force of up to 2.5 µg. The inner draft shield absorbs and isolates this gradient completely.',
          contentAr:
            'يشع جسم الإنسان طاقة حرارية تعادل 80 إلى 100 واط، مما يرفع حرارة الهواء المحيط بمقدار 0.5 إلى 1.5 مئوية. في الموازين الميكروية، يولد هذا الفارق الحراري البسيط تيار حمل صاعد بقوة طفو تبلغ 2.5 ميكروغرام. تقوم الحجرة الداخلية المصغرة بعزل هذا التدرج الحراري تماماً وتضمن ثبات خط الأساس.',
        },
        {
          id: 'materials',
          titleEn: 'Conductive Indium Tin Oxide (ITO) Coated Borosilicate Glass',
          titleAr: 'زجاج البوروسيليكات المطلي بأكسيد القصدير والإنديوم الموصل (ITO)',
          contentEn:
            'Chamber walls: High-purity Borosilicate 3.3 glass panels coated with a 15 nm vacuum-sputtered layer of transparent Indium Tin Oxide (ITO) with surface resistance < 100 Ω/sq, grounding electrostatic charges instantly while maintaining 92% optical clarity.',
          contentAr:
            'ألواح الحجرة: زجاج بوروسيليكات 3.3 عالي النقاوة مطلي بطبقة فائقة الرقة (15 نانومتر) من أكسيد القصدير والإنديوم الشفاف الموصل كهربائياً (ITO) بمقاومة سطحية تقل عن 100 أوم/مربع، مما يفرغ الشحنات الكهربائية الساكنة فوراً إلى خط التأريض مع الحفاظ على وضوح بصري بنسبة 92%.',
        },
      ],
      specifications: [
        { keyEn: 'Chamber Configuration', keyAr: 'بنية الحجرة', valueEn: 'Dual motorized nested shields (Inner + Outer)', valueAr: 'درعان متداخلان مؤتمتان (داخلي وخارجي)' },
        { keyEn: 'Coating Surface Resistivity', keyAr: 'المقاومة السطحية للطلاء', valueEn: '< 100 Ω/sq (Anti-static ITO coating)', valueAr: 'أقل من 100 أوم/مربع (طلاء ITO موصل)' },
        { keyEn: 'Drive Actuation', keyAr: 'آلية حركة الأبواب', valueEn: 'Precision stepper motor with infrared hand sensors', valueAr: 'محرك خطوي فائق الهدوء مع حساسات أشعة تحت حمراء' },
        { keyEn: 'Thermal Gradient Shielding', keyAr: 'عزل التدرج الحراري', valueEn: 'ΔT < 0.02 °C within inner measurement zone', valueAr: 'تدرج حراري أقل من 0.02 مئوية داخل منطقة الوزن' },
      ],
    },
    {
      id: 'mb_titanium_pan',
      nameEn: 'Titanium Micro-Mesh Weighing Pan with Sapphire Knife-Edge',
      nameAr: 'كفة الوزن الميكروية المصنوعة من التيتانيوم والمشبك الهوائي ومحامل الياقوت',
      subtitleEn: 'Perforated ultra-low mass titanium pan suspended on monocrystalline sapphire pivots',
      subtitleAr: 'كفة تيتانيوم شبكية فائقة الخفة ترتكز على محامل صلبة من بلورات الياقوت الأحادية',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'A miniature perforated grid weighing pan (Ø 16–20 mm) forged from medical-grade Titanium Grade 5 (Ti-6Al-4V). The grid mesh pattern drastically reduces air drag surface area by 85%, eliminating settling delays caused by air resistance. The suspension stem rests on a monocrystalline synthetic sapphire (Al2O3) knife-edge bearing, providing frictionless torque-free load transmission to the EMFC sensor.',
      descriptionAr:
        'كفة وزن شبكية دائرية مصغرة بقطر 16 إلى 20 مم مصنوعة من سبيكة التيتانيوم الطبي من الدرجة الخامسة (Ti-6Al-4V). يقلل التصميم الشبكي المخرم المساحة المعرضة لمقاومة الهواء بنسبة 85%، مما يلغي تماماً بطء الاستقرار الناتج عن قوى مقاومة الموائع. ترتكز الكفة على عمود تعليق مزود بحافة سكينية من بلورات الياقوت الأزرق الاصطناعي شديد الصلابة (Al2O3)، مما يضمن نقلاً عديم الاحتكاك للقوة العمودية دون أي عزم التواء جانبي.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Titanium Grade 5 Alloy & Synthetic Monocrystalline Sapphire',
          titleAr: 'سبيكة التيتانيوم Ti-6Al-4V وبلورات الياقوت الأزرق الأحادية',
          contentEn:
            'Pan: Titanium Grade 5 (Ti-6Al-4V) selected for ultra-low density (4.43 g/cm³), zero magnetic susceptibility (< 10⁻⁶), and complete chemical inertness against acids and solvents. Pivot: Monocrystalline synthetic sapphire (hardness 9 Mohs) diamond-lapped to < 0.05 µm roughness.',
          contentAr:
            'الكفة: سبيكة تيتانيوم من الدرجة الخامسة تم اختيارها لكثافتها المنخفضة جداً (4.43 غ/سم³)، وقابليتها المغناطيسية المنعدمة تماماً لمنع التفاعل مع الحقول المغناطيسية، ومقاومتها الكيميائية الشاملة للأحماض والمذيبات. محمل الارتكاز: ياقوت أزرق اصطناعي أحادي البلورة بصلادة 9 على مقياس موهس مصقول بمسحوق الألماس.',
        },
      ],
      specifications: [
        { keyEn: 'Pan Diameter', keyAr: 'قطر الكفة', valueEn: '16 mm perforated mesh disk', valueAr: 'قرص شبكي مخرم بقطر 16 مم' },
        { keyEn: 'Material', keyAr: 'مادة الصنع', valueEn: 'Titanium Grade 5 (Ti-6Al-4V)', valueAr: 'تيتانيوم طبي عالي النقاء Grade 5' },
        { keyEn: 'Magnetic Susceptibility', keyAr: 'القابلية المغناطيسية', valueEn: 'χ < 1.0 × 10⁻⁶ (Virtually zero)', valueAr: 'شبه منعدمة تماماً لمنع التداخل' },
        { keyEn: 'Air Drag Reduction', keyAr: 'تقليل مقاومة الهواء', valueEn: '85% surface reduction vs solid pan', valueAr: 'تخفيض مقاومة الهواء بنسبة 85%' },
      ],
    },
    {
      id: 'mb_emfc_nanobloc',
      nameEn: 'High-Vacuum Monolithic EMFC Micro-Transducer Cell',
      nameAr: 'خلية القياس الأحادية الميكروية بالتعويض الكهرومغناطيسي (NanoBloc EMFC)',
      subtitleEn: 'EDM-wire cut aircraft alloy cell with samarium-cobalt magnetic circuit and 30-million count ADC',
      subtitleAr: 'خلية أحادية منحوتة بسلك التفريغ الكهربائي مع مغناطيس ساماريوم-كوبالت ومحول تناظري رقمي 30 مليون نبضة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The core sensing engine of the micro-balance: a monolithic flexure system carved from a single block of high-purity aluminum-copper alloy using precision sub-micron wire EDM. It houses a temperature-stabilized Samarium-Cobalt (Sm2Co17) permanent magnet and an ultra-pure gold-wound voice coil. An optical interferometer position sensor detects pan deflections as small as 0.05 nm, feeding a closed-loop digital PID controller and a 30,000,000-count sigma-delta analog-to-digital converter.',
      descriptionAr:
        'قلب الاستشعار النابض للميزان الميكروي: نظام مفاصل توجيه مرنة منحوت من كتلة واحدة من سبيكة الألمنيوم والنحاس فائقة النقاوة بواسطة أسلاك التفريغ الكهربائي (Wire EDM) بدقة دون ميكرونية. تحتوي الخلية على دائرة مغناطيسية متوازنة حرارياً من الساماريوم-كوبالت (Sm2Co17) وملف تعويض كهرومغناطيسي من الذهب النقي، ومستشعر تداخل بصري ليزري يرصد انحراف الكفة بدقة 0.05 نانومتر، متصل بمعالج رقمي فائق السرعة ومحول تناظري-رقمي بدقة 30 مليون نبضة رقمية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Aerospace Al-Cu Monobloc & High-Coercivity Samarium-Cobalt Magnet',
          titleAr: 'سبيكة الألمنيوم الفضائية ومغناطيس الساماريوم-كوبالت عالي القوة القسرية',
          contentEn:
            'Transducer core: Single-billet Al-Cu Aerospace Alloy 7075-T651 stress-relieved and cryo-treated to eliminate mechanical creep and hysteresis. Magnetic core: Sm2Co17 Rare-Earth Magnet with Curie temperature > 800 °C and reversible temperature coefficient < -0.03%/°C.',
          contentAr:
            'جسم الخلية: سبيكة ألمنيوم-نحاس فضائية معالجة حرارياً وتبريدياً تحت الصفر لإلغاء أي تشوه ميكانيكي أو تخلف مرن نهائياً. المغناطيس الدائم: سبيكة ساماريوم-كوبالت أرضية نادرة Sm2Co17 تتميز بدرجة حرارة كوري تتجاوز 800 مئوية ومعامل تغير حراري ضئيل جداً لضمان ثبات شدة الحقل المغناطيسي على مدار السنوات.',
        },
      ],
      specifications: [
        { keyEn: 'Readability (d)', keyAr: 'حساسية القراءة', valueEn: '0.1 µg (0.0000001 g) / 1 µg', valueAr: '0.1 ميكروغرام (0.0000001 غرام)' },
        { keyEn: 'Maximum Capacity', keyAr: 'السعة القصوى', valueEn: '6.1 g to 10.1 g', valueAr: '6.1 غرام إلى 10.1 غرام' },
        { keyEn: 'Repeatability (s)', keyAr: 'تكرارية القياس', valueEn: '0.25 µg at 1 g load', valueAr: '0.25 ميكروغرام عند حمولة 1 غرام' },
        { keyEn: 'Position Detection Resolution', keyAr: 'دقة رصد موقع الكفة', valueEn: '0.05 nm optical interferometer resolution', valueAr: '0.05 نانومتر عبر مقياس التداخل البصري' },
      ],
    },
    {
      id: 'mb_piezo_ionizer',
      nameEn: 'Integrated High-Frequency Bipolar Piezo-Ionizer Static Neutralizer',
      nameAr: 'مؤين التفريغ الكهروستاتيكي عالي التردد بالبلورات البيزوكهربائية المدمج',
      subtitleEn: 'Point-discharge tungsten emitter needles bathing the weighing chamber in positive and negative ion streams',
      subtitleAr: 'إبر تفريغ نقطية من التنجستن تضخ تياراً متوازناً من الأيونات الموجبة والسالبة لمعادلة الشحنات الساكنة',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'A high-frequency (68 kHz) alternating-current bipolar ionizer integrated directly into the upper ceiling and floor of the draft shield. Operating with micro-machined pure tungsten emitter needles, it continuously generates a balanced density of positive and negative atmospheric ions, neutralizing static surface potentials from ±10 kV down to 0 V in under 2 seconds.',
      descriptionAr:
        'مؤين تفريغ كهروستاتيكي عالي التردد (68 كيلوهرتز) مدمج مباشرة في السقف وأرضية حجرة الوزن. يعمل بإبر تفريغ نقطية مصنوعة من التنجستن النقي فائق الصلابة، حيث يولد تياراً غزيراً ومتوازناً بدقة من الأيونات الموجبة والسالبة لمعادلة أي شحنة ساكنة على أوعية الكوارتز والمساحيق الدوائية من ±10 آلاف فولت إلى الصفر المطلق في أقل من ثانيتين.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Pure Tungsten Emitter Pins & Ceramic Corona Insulator',
          titleAr: 'إبر تفريغ من التنجستن النقي وعوازل السيراميك التاجي المقاومة للشرر',
          contentEn:
            'Electrodes: High-purity 99.99% Tungsten pins shaped to a sub-micron tip radius (R < 5 µm) to achieve low-voltage corona ignition without ozone generation. Insulator: High-dielectric Alumina Ceramic (Al2O3 > 99.5%) preventing voltage leakage.',
          contentAr:
            'الأقطاب: إبر تنجستن نقي 99.99% ذات رأس مدبب دون الميكرون لبدء تفريغ الهالة الأيونية عند جهد آمن دون توليد أي غاز أوزون مؤكسد. العوازل: سيراميك الألومينا النقي فائق العزل الكهربائي لمنع أي تسرب للتيار إلى هيكل الميزان.',
        },
      ],
      specifications: [
        { keyEn: 'Operating Frequency', keyAr: 'تردد التشغيل', valueEn: '68 kHz AC high-frequency excitation', valueAr: '68 كيلوهرتز تردد تيار متناوب فائق السرعة' },
        { keyEn: 'Discharge Decay Time', keyAr: 'زمن تفريغ الشحنة', valueEn: '< 1.5 s (from 1,000 V to 100 V)', valueAr: 'أقل من 1.5 ثانية (من 1000V إلى 100V)' },
        { keyEn: 'Ion Balance', keyAr: 'توازن الأيونات', valueEn: 'Auto-balanced to ±5 V offset', valueAr: 'توازن تلقائي ضمن نطاق ±5 فولت' },
        { keyEn: 'Ozone Emission', keyAr: 'انبعاث غاز الأوزون', valueEn: '< 0.005 ppm (Safe for all pharmaceutical APIs)', valueAr: 'أقل من 0.005 ppm (آمن تماماً ولا يؤكسد العينات)' },
      ],
    },
    {
      id: 'mb_touch_terminal',
      nameEn: 'Optically Decoupled Color Graphic Touch Terminal with MinWeigh Warning',
      nameAr: 'وحدة التحكم اللمسية المعزولة بصرياً مع نظام التحذير الدستوري للحد الأدنى للوزن',
      subtitleEn: 'Standalone touchscreen console isolated from the weighing base with USP <41> compliance algorithms',
      subtitleAr: 'شاشة لمسية ملونة منفصلة عن قاعدة الميزان مع خوارزميات حساب الحد الأدنى للوزن USP <41>',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A physically separated 7-inch capacitive touchscreen terminal connected via an shielded cable, completely isolating keyboard pressing vibrations and display heat dissipation from the delicate micro-weighing cell. It runs real-time USP <41> MinWeigh algorithms, dynamically displaying whether the weighed mass meets the legal minimum weight based on the latest certified repeatability test.',
      descriptionAr:
        'وحدة تحكم لمسية ملونة 7 بوصات منفصلة فيزيائياً عن الميزان وموصولة بكابل معزول، مما يعزل تماماً اهتزازات ضغط الأصابع والحرارة الصادرة من الشاشة عن خلية القياس الحساسة. تبرمج الوحدة خوارزميات USP <41> لحساب الحد الأدنى القانوني للوزن (MinWeigh) لحظياً، وتمنع حفظ النتيجة إذا كانت كتلة العينة أقل من الحد الأدنى المحسوب تكرارياً لضمان عدم تجاوز اللايقين 0.10%.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Die-Cast Zinc Housing & Chemically Strengthened Glass Touch Panel',
          titleAr: 'هيكل من مصبوب الزنك الثقيل ولوح زجاجي مقوى كيميائياً ضد المذيبات',
          contentEn:
            'Console casing: Heavy Die-Cast Zinc alloy base with IP54 water/solvent ingress protection. Touch face: Chemically strengthened Gorilla Glass resistant to aggressive laboratory solvents (acetone, DMSO, chloroform).',
          contentAr:
            'هيكل الوحدة: سبيكة زنك ثقيلة مصبوبة تمنح ثباتاً على المكتب ومقاومة للرذاذ وفق IP54. واجهة اللمس: زجاج مقوى كيميائياً عالي الصلابة مقاوم للخدش والتآكل عند تعرضه للمذيبات العضوية القوية كالميثانول والأسيتون وكلوريد الميثيلين.',
        },
      ],
      specifications: [
        { keyEn: 'Display Type', keyAr: 'نوع الشاشة', valueEn: '7-inch color WVGA capacitive touchscreen', valueAr: 'شاشة لمسية سعوية ملونة 7 بوصات' },
        { keyEn: 'Physical Isolation', keyAr: 'العزل الفيزيائي', valueEn: '1.5 m shielded cable (Zero vibration transfer)', valueAr: 'كابل معزول بطول 1.5 م يمنع انتقال الاهتزاز والحرارة' },
        { keyEn: 'USP <41> Monitoring', keyAr: 'المراقبة الدستورية USP <41>', valueEn: 'Active MinWeigh warning with red lockout banner', valueAr: 'تحذير بصري أحمر يمنع تسجيل الأوزان دون الحد الأدنى' },
        { keyEn: 'Compliance Audit Trail', keyAr: 'سجل التدقيق والتوافق', valueEn: '21 CFR Part 11 compliant audit trail & e-signature', valueAr: 'متوافق تماماً مع 21 CFR Part 11 والتوقيع الإلكتروني' },
      ],
    },
    {
      id: 'mb_internal_masses',
      nameEn: 'Dual Automated OIML Class E1 Non-Magnetic Internal Calibration Weights',
      nameAr: 'منظومة كتل المعايرة الداخلية المؤتمتة المزدوجة من فئة الدقة القصوى OIML Class E1',
      subtitleEn: 'High-purity vacuum-melted non-magnetic austenitic stainless steel calibration standards',
      subtitleAr: 'كتل معيارية من فولاذ أوستنيتي نقي مصهور بالتفريغ مع إنزال آلي بمحرك سيرفو نبضي',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'A pair of certified OIML Class E1 internal weights machined from vacuum-melted austenitic stainless steel with magnetic permeability µr < 1.002. Deployed automatically by an ultra-smooth motorized lever mechanism when ambient temperature shifts by ΔT = 0.5 K or after 4 hours of operation, ensuring perpetual traceability and automatic sensitivity calibration.',
      descriptionAr:
        'زوج من الكتل المرجعية الداخلية المعتمدة من أعلى درجات الدقة العالمية OIML Class E1، مصنوعة من الفولاذ الأوستنيتي المصهور بالتفريغ العالي مع نفاذية مغناطيسية معدومة تقريباً (µr < 1.002). يتم إنزال هذه الكتل برفق فائق عبر محرك سيرفو نبضي لمعايرة الحساسية والخطية تلقائياً بمجرد تغير حرارة الغرفة بمقدار 0.5 درجة مئوية أو انقضاء 4 ساعات، مما يحفظ الدقة الدستورية المعتمدة على مدار الساعة دون تدخل بشري.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Vacuum-Arc Remelted Stainless Steel (Density 8,000 kg/m³)',
          titleAr: 'فولاذ غير قابل للصدأ مصهور بقوس التفريغ (الكثافة المعيارية 8000 كغ/م³)',
          contentEn:
            'Weights: Special high-purity alloy (Cr-Ni-Mo) with nominal density exactly 8,000 kg/m³ at 20 °C, diamond-polished to mirror finish (Ra < 0.02 µm) to prevent microscopic particle adhesion.',
          contentAr:
            'الكتل: سبيكة خاصة عالية النقاوة بكثافة معيارية مضبوطة تماماً على 8000 كغ/م³ عند 20 مئوية، مصقولة بمسحوق الألماس لدرجة المرآة العاكسة لمنع التصاق أي ذرات غبار ميكروية قد تغير من كتلتها الدقيقة.',
        },
      ],
      specifications: [
        { keyEn: 'Metrological Class', keyAr: 'الرتبة المترولوجية', valueEn: 'OIML Class E1 (Highest metrological accuracy)', valueAr: 'رتبة OIML E1 (أعلى درجات الدقة المترولوجية عالمياً)' },
        { keyEn: 'Density Traceability', keyAr: 'تتبع الكثافة المعيارية', valueEn: '8,000 ± 10 kg/m³ for precise air buoyancy correction', valueAr: '8000 ± 10 كغ/م³ لتعويض طفو الهواء بدقة متناهية' },
        { keyEn: 'Trigger Criterion', keyAr: 'شروط انطلاق المعايرة', valueEn: 'ΔT ≥ 0.5 °C or elapsed 4 hours (proactive FACT)', valueAr: 'تغير حرارة ≥ 0.5 مئوية أو مرور 4 ساعات تلقائياً' },
        { keyEn: 'Magnetic Permeability', keyAr: 'النفاذية المغناطيسية', valueEn: 'µr < 1.002 (Impervious to external magnetic fields)', valueAr: 'أقل من 1.002 (منيعة تماماً ضد التأثر بالمغناطيسية)' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_mb_shields', x: 0.50, y: 0.28, componentId: 'mb_dual_draft_shield', labelEn: 'Dual Draft Shields', labelAr: 'الحجرة الهوائية المزدوجة', roleType: 'core' },
    { id: 'hs_mb_pan', x: 0.50, y: 0.46, componentId: 'mb_titanium_pan', labelEn: 'Titanium Micro-Pan', labelAr: 'كفة التيتانيوم الميكروية', roleType: 'core' },
    { id: 'hs_mb_cell', x: 0.50, y: 0.62, componentId: 'mb_emfc_nanobloc', labelEn: 'NanoBloc EMFC Cell', labelAr: 'خلية EMFC النانوية', roleType: 'core' },
    { id: 'hs_mb_ionizer', x: 0.30, y: 0.38, componentId: 'mb_piezo_ionizer', labelEn: 'Piezo-Ionizer Static Trap', labelAr: 'مؤين تفريغ الشحنات', roleType: 'core' },
    { id: 'hs_mb_terminal', x: 0.50, y: 0.82, componentId: 'mb_touch_terminal', labelEn: 'Isolated Touch Terminal', labelAr: 'شاشة التحكم المعزولة', roleType: 'core' },
    { id: 'hs_mb_weights', x: 0.72, y: 0.58, componentId: 'mb_internal_masses', labelEn: 'Class E1 Masses', labelAr: 'كتل المعايرة E1', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Persistent Sub-Microgram Drift from Human Thermal Radiation',
      faultNameAr: 'انزياح مستمر في القراءة دون الميكروغرام ناتج عن الإشعاع الحراري لجسم المحلل',
      rootCauseEn: 'Analyst hands resting too long inside the draft shield, warm breath directed toward the open chamber, or absence of thermal equilibration of tweezers.',
      rootCauseAr: 'إبقاء يدي المحلل داخل الحجرة لفترة طويلة، أو الزفير باتجاه الحجرة المفتوحة، أو استخدام ملاقط دافئة نقلت حرارة اليد إلى وعاء الوزن.',
      analyticalImpactEn: 'Systematic negative draft force of 1.5 to 4.0 µg, corrupting ultra-micro API weighing and failing USP <41> repeatability limits.',
      analyticalImpactAr: 'تولد قوى طفو حرارية صاعدة تسبب نقصاً كاذباً في الوزن من 1.5 إلى 4 ميكروغرام، مما يفشل اختبار التكرارية للعينات الحساسة.',
      correctiveActionEn: 'Close both inner and outer draft shields, use long ceramic-tipped tweezers, use the zero-touch hand wave door opening, and wait 60 seconds for thermal stability.',
      correctiveActionAr: 'إغلاق الدرعين الهوائيين الداخلي والخارجي، استخدام ملاقط ذات أطراف خزفية عازلة للحرارة، تفعيل الفتح التلقائي بالحساس البصري، والانتظار 60 ثانية لتوازن الهواء.',
    },
    {
      faultNameEn: 'Severe Air Drag Vibration from Laminar Airflow Velocity > 0.2 m/s',
      faultNameAr: 'تذبذب واهتزاز عنيف في القراءات ناتج عن سرعة الهواء المرتفعة من فتحات التكييف (> 0.2 م/ث)',
      rootCauseEn: 'HVAC supply diffuser positioned directly above the balance, generating turbulent aerodynamic downforce on the balance chassis.',
      rootCauseAr: 'وجود مخرج تكييف أو تدفق هواء صاعد/هابط يوجه تياراً هوائياً مباشراً تزيد سرعته عن 0.2 م/ث نحو طاولة الميزان.',
      analyticalImpactEn: 'Stability symbol (●) never locks in; digit oscillations of ±5 to ±10 µg make measurement impossible.',
      analyticalImpactAr: 'استحالة استقرار القراءة وظهور رمز الثبات (●) نهائياً؛ وتذبذب الخانات العشرية الأخيرة بمقدار ±5 إلى ±10 ميكروغرام.',
      correctiveActionEn: 'Install fabric air-distribution socks or baffle diffusers to drop air velocity < 0.15 m/s, or enclose balance within a dedicated balance safety enclosure (powder hood).',
      correctiveActionAr: 'تركيب مشتتات هواء مسامية ناعمة (Air Diffusers) لخفض سرعة تيار الهواء إلى أقل من 0.15 م/ث، أو نقل الميزان داخل كابينة أمان خاصة بالموازين.',
    },
    {
      faultNameEn: 'Electrostatic Clamping of Weighing Boat to Inner Draft Glass',
      faultNameAr: 'التصاق قارب الوزن الكهروستاتيكي بجدار الحجرة وتذبذب الوزن العشوائي',
      rootCauseEn: 'De-ionizer turned off or tungsten emitter pins fouled with non-conductive powder dust, leaving 5–10 kV charge on polystyrene weighing boats.',
      rootCauseAr: 'إيقاف تشغيل المؤين أو تراكم ذرات الغبار العازل على رؤوس إبر التنجستن، مما يترك شحنة ساكنة تتجاوز 5 آلاف فولت على قوارب الوزن البلاستيكية.',
      analyticalImpactEn: 'Weighing boat is physically attracted toward the glass; apparent weight jumps erratically by tens of micrograms.',
      analyticalImpactAr: 'انجذاب قارب الوزن فيزيائياً نحو جدران الزجاج وتذبذب الوزن عشوائياً بقيم تتجاوز عشرات الميكروغرامات.',
      correctiveActionEn: 'Clean tungsten emitter tips with an alcohol-moistened swab, activate the 68 kHz piezo-ionizer for 5 seconds, and verify charge neutralization with an electrostatic field meter.',
      correctiveActionAr: 'تنظيف رؤوس إبر التنجستن بقطعة مبللة بالإيزوبروبانول، تشغيل المؤين عالي التردد لمدة 5 ثوانٍ، والتأكد من انخفاض الشحنة للصفر باستخدام مقياس الحقل الكهروستاتيكي.',
    },
    {
      faultNameEn: 'Corner Load (Eccentricity) Deviation in Micro-Pan Quad-Positions',
      faultNameAr: 'انحراف التحميل اللامركزي وتغير القراءة عند وضع العينات على أطراف الكفة الميكروية',
      rootCauseEn: 'Off-center weight placement on the 16 mm titanium pan causing asymmetric torque on the sapphire knife-edge bearing.',
      rootCauseAr: 'وضع العينة على الحافة المتطرفة للكفة بقطر 16 مم بدلاً من المركز، مما يولد عزم التواء يؤثر على محمل الياقوت الأزرق الحساس.',
      analyticalImpactEn: 'Reading error exceeds ±0.5 µg between quadrants, exceeding maximum permissible compendial eccentricity for micro-balances.',
      analyticalImpactAr: 'اختلاف النتيجة بين أرباع الكفة بمقدار يتجاوز ±0.5 ميكروغرام، مما يخالف حدود التسامح الدستورية الصارمة لموازين الميكرو.',
      correctiveActionEn: 'Always use centered micro-crucibles with guided self-centering pan inserts; verify eccentricity with a certified 2 g Class E1 test weight per USP <41>.',
      correctiveActionAr: 'استخدام كؤوس وبوتقات متمركزة ذاتياً، واستعمال حلقة التمركز الإرشادية، والتحقق من التسامح اللامركزي بكتلة عيارية معتمدة 2 غرام من فئة E1.',
    },
    {
      faultNameEn: 'Class E1 Internal Motorized Weight Calibration Interruption',
      faultNameAr: 'انقطاع أو بطء شوط إنزال كتل المعايرة الداخلية المؤتمتة E1',
      rootCauseEn: 'Micro-vibrations in building floor exceeding internal tolerance threshold, causing servo safety abort during the 0.1 µg reference weighing cycle.',
      rootCauseAr: 'حدوث اهتزازات أرضية في مبنى المختبر تتجاوز العتبة الميكروية أثناء نزول كتل المعايرة E1، مما يجعل نظام الأمان يوقف المعايرة لحين استقرار الأرضية.',
      analyticalImpactEn: 'Balance locks with "Vibration Error during AutoCal"; system refuses release of quantitative pharmaceutical testing certificates.',
      analyticalImpactAr: 'توقف الميزان وعرض تنبيه "اهتزاز أثناء المعايرة"، ورفض طباعة شهادات التحليل الدستورية حتى اكتمال المعايرة التلقائية بنجاح.',
      correctiveActionEn: 'Check active pneumatic marble table air pressure (maintain 4–6 bar), schedule auto-calibration during quiet hours, or recalibrate damping filters.',
      correctiveActionAr: 'فحص ضغط الهواء في طاولة الغرانيت الهوائية العازلة للاهتزازات (4-6 بار)، وجدولة المعايرة التلقائية في الأوقات الهادئة، أو ضبط حساسية مرشحات التخميد.',
    },
  ],
};

/**
 * ============================================================================
 * 3. PRECISION TOP-LOADING BALANCE (0.001 g / 0.01 g - HEAVY CAPACITY)
 * ============================================================================
 * Standard Pharmacopeial Reference:
 * - USP <41> Balances (Reagent, Buffer, and Culture Media Preparation)
 * - USP <1251> Weighing on an Analytical Balance
 * - Ph. Eur. 2.1.7 (Top-loading balances for buffer solutions)
 * - ISO 9001 / GLP Quality Control Weighing
 */
export const GENERIC_PRECISION_TOP_LOADING_BALANCE_DATA: Instrument = {
  id: 'generic_precision_top_loading_balance',
  nameEn: 'Precision Top-Loading Balance (1 mg / 10 mg - 6,200 g)',
  nameAr: 'ميزان الدقة العلوية للأوزان الكبيرة والمحاليل المنظمة (Precision Top-Loading Balance)',
  techniqueEn: 'Heavy-Capacity High-Dynamic-Range EMFC Monobloc Technology',
  techniqueAr: 'تقنية التعويض الكهرومغناطيسي ذات المدى الديناميكي العالي والسعة الكبيرة (حتى 6.2 كغ)',
  taglineEn: 'High Capacity up to 6.2 kg • 1 mg (0.001 g) Readability • Rugged Overload Protection • Buffer & Formulation Compliant',
  taglineAr: 'سعة كبيرة حتى 6.2 كغ • حساسية 1 مغ (0.001 غرام) • حماية فائقة من الصدمات • معتمد لتحضير المحاليل الدستورية المنظمة',
  descriptionEn:
    'The Precision Top-Loading Balance is the workhorse instrument in pharmaceutical and chemical laboratories, engineered specifically for high-capacity quantitative weighing where analytical micro-balances lack sufficient volume and pan dimensions. Operating with high-speed Electromagnetic Force Compensation (EMFC) or rugged Strain-Gauge Monobloc technology, it achieves 1 mg (0.001 g) to 10 mg readability across massive capacities ranging from 1,200 g up to 6,200 g. It is the mandatory compendial instrument for preparing volumetric buffer solutions, dissolution test media (USP <711>), mobile phases for HPLC/GC, and gross excipient batch blending. Featuring an expansive 170 × 205 mm stainless steel pan, robust mechanical overload stops withstanding 100 kg impacts, and an IP54 washdown sealed housing, it provides ultra-fast stabilization times under 1.0 second.',
  descriptionAr:
    'يعد ميزان الدقة العلوية (Top-Loading Balance) ركيزة العمل اليومية الأساسية في مختبرات الرقابة النوعية الدوائية والصناعات الكيميائية، حيث تم تصميمه لتحمل الأوزان الكبيرة والأحجام الضخمة التي تعجز موازين التحليل الدقيقة عن استيعابها. يعمل بتقنية التعويض الكهرومغناطيسي EMFC عالية المدى أو خلايا الحمل الأحادية المعالجة، ليقدم حساسية تبلغ 1 ملليغرام (0.001 غرام) بسعات ضخمة تصل من 1.2 كغ حتى 6.2 كغ. يعتبر الجهاز الإلزامي المعتمد دستورياً لتحضير المحاليل المنظمة الدستورية (Buffer Solutions)، وأوساط اختبار الانحلالية (Dissolution Media per USP <711>)، والأطوار المتحركة لكروماتوغرافيا السائل والغاز (HPLC/GC)، ووزن السواغات الدوائية للخلطات التجريبية. يتميز بكفة مستطيلة فسيحة من الفولاذ 316L (170 × 205 مم)، ومصدات ميكانيكية تتحمل صدمات حتى 100 كغ، وهيكل معزول ومقاوم للانسكابات وفق معيار IP54، مع زمن استقرار خاطف يقل عن ثانية واحدة.',
  workflowStepsEn: [
    'Leveling Check: Ensure the front optical bubble is centered; adjust the heavy non-slip rubber feet.',
    'Fast Power-On & Internal Auto-Check: Balance runs self-diagnostics and internal calibration test.',
    'Tare of Heavy Vessel: Place large glassware (e.g. 5-liter dissolution beaker or carboy) onto the center of the pan and press TARE (0.000 g).',
    'High-Speed Dynamic Dispensing: Pour salts or solid raw materials directly; the fast graphic bar tracks capacity consumption up to 100%.',
    'Target Formulation Tolerance Verification: Integrated formulation software validates whether ingredient mass falls within ±1% formulation limit.',
    'Instant Digital Stabilization: Reading locks in under 1 second; the green stability circle illuminates.',
    'Data Export & Barcode Tracking: Net weight, tare weight, and ingredient batch number are transmitted to ELN/ERP with traceability.',
  ],
  workflowStepsAr: [
    'فحص الاستواء الأفقي: التأكد من تمركز فقاعة ميزان الماء الأمامية وضبط الأقدام المطاطية المقاومة للانزلاق.',
    'التشغيل السريع والفحص الذاتي: يقوم المعالج بفحص إلكتروني شامل لخلية القياس والمعايرة الداخلية.',
    'خصم وزن الأوعية الكبيرة (Tare): وضع أوعية الوزن الضخمة (مثل بيشرات 5 لتر أو قوارير تحضير الأطوار المتحركة) في مركز الكفة والضغط على TARE ليصبح (0.000 g).',
    'إضافة المواد والسكب السريع: سكب الأملاح الكيميائية والمواد الخام؛ يقوم شريط السعة الرقمي برصد النسبة المستهلكة من السعة فورياً.',
    'التحقق من نسب التفاوت الدستورية: يتحقق برنامج التركيب المدمج من مطابقة وزن المادة لحدود الخطأ المسموح بها للخلطة (±1%).',
    'الاستقرار الخاطف وتأكيد القراءة: تستقر القراءة خلال أقل من ثانية واحدة ويضيء مؤشر الاستقرار الأخضر (●).',
    'التوثيق الرقمي والباركود: طباعة أو إرسال الكتلة الصافية ورقم تشغيلة المادة إلى نظام LIMS/ERP لضمان التتبع الكامل.',
  ],
  components: [
    {
      id: 'pb_large_pan',
      nameEn: 'Heavy-Gauge Stainless Steel 316L Rectangular Weighing Pan',
      nameAr: 'كفة الوزن المستطيلة الفسيحة من الفولاذ المقاوم للأحماض 316L',
      subtitleEn: 'Electropolished 170 × 205 mm pan accommodating 5-liter volumetric flasks and dissolution beakers',
      subtitleAr: 'كفة مصقولة كهربائياً بمساحة 170 × 205 مم تتسع للدوارق العيارية الكبيرة وبيشرات الانحلال سعة 5 لتر',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'A large-area rectangular weighing pan (170 × 205 mm) stamped from 1.5 mm thick chemical-resistant AISI 316L stainless steel. Designed with rounded drip-containment borders and an electropolished mirror surface, it comfortably accommodates heavy volumetric flasks, dissolution vessels, and bulky powder containers without tilting or edge-spill contamination.',
      descriptionAr:
        'كفة وزن مستطيلة فسيحة بمقاس 170 × 205 مم مصنوعة من صفائح الفولاذ الأوستنيتي AISI 316L المقاوم للأحماض والمذيبات بسماكة 1.5 مم. تتميز بحواف منحنية مصقولة كهربائياً لاحتواء أي انسكاب عرضي للمساحيق أو السوائل، وتتسع براحة تامة للدوارق العيارية الكبيرة حتى 5 لترات وحاويات المواد الخام دون أي انزلاق.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'AISI 316L Austenitic Stainless Steel & Heavy Sub-Plate',
          titleAr: 'الفولاذ المقاوم للصدأ AISI 316L وقاعدة التثبيت المعزولة',
          contentEn:
            'Pan: Electropolished AISI 316L containing 2.5% Molybdenum, providing outstanding passivation against chlorides, strong acids (HCl, H2SO4), and organic solvents. Under-pan: Die-cast aluminum support spider with rubber damping bumpers absorbing container placement shocks.',
          contentAr:
            'الكفة: فولاذ أوستنيتي 316L يحوي 2.5% موليبدنوم يمنح مقاومة استثنائية لأملاح الكلوريدات والأحماض القوية كحمض الهيدروكلوريك والكبريتيك، مع خمول تام تجاه المذيبات العضوية. قاعدة الارتكاز السفلية: عنكبوتية ألمنيوم مصبوبة مدعمة بمطاط صناعي يمتص صدمات وضع الأوعية الزجاجية الثقيلة.',
        },
      ],
      specifications: [
        { keyEn: 'Dimensions', keyAr: 'أبعاد الكفة', valueEn: '170 mm × 205 mm rectangular', valueAr: '170 مم × 205 مم مستطيلة فسيحة' },
        { keyEn: 'Material', keyAr: 'مادة الكفة', valueEn: 'Electropolished AISI 316L Stainless Steel', valueAr: 'فولاذ أوستنيتي 316L مصقول كهربائياً' },
        { keyEn: 'Chemical Resistance', keyAr: 'المقاومة الكيميائية', valueEn: 'Resistant to acids, bases, salts, and solvents', valueAr: 'مقاومة تامة للأحماض والقواعد والمذيبات' },
        { keyEn: 'Shock Absorption', keyAr: 'امتصاص الصدمات', valueEn: 'Integrated elastomeric dampers absorbing 50 J impact', valueAr: 'مخمدات مرنة تمتص صدمات هبوط الأوعية حتى 50 جول' },
      ],
    },
    {
      id: 'pb_emfc_heavy_cell',
      nameEn: 'High-Capacity Overload-Protected Monolithic EMFC Cell',
      nameAr: 'خلية القياس الأحادية الكهرومغناطيسية عالية السعة المحمية من الصدمات (6.2 kg EMFC)',
      subtitleEn: 'High-power magnetic circuit with parallel-link flexure suspension and 100 kg mechanical stop',
      subtitleAr: 'دائرة مغناطيسية عالية الطاقة مع نظام تعليق متوازي ومصد ميكانيكي يتحمل 100 كغ صدمة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A heavy-duty monolithic Electromagnetic Force Compensation cell machined from high-strength forged aluminum alloy. It combines a high-flux Neodymium magnetic assembly capable of counteracting up to 6,200 grams with a massive mechanical overload-stop cage that prevents sensor deformation even if a 100 kg downward force is accidentally applied.',
      descriptionAr:
        'خلية قياس كهرومغناطيسية أحادية فائقة المتانة مصنوعة من سبيكة الألمنيوم المطروق عالي القوة. تجمع بين مغناطيس نيوديميوم فائق الشدة قادر على تعويض كتل تصل إلى 6200 غرام بدقة 1 مغ، مع قفص ميكانيكي فولاذي مصمت يمنع أي تشوه في نوابض القياس حتى في حال تعرض الكفة لضغط رأسي فجائي يصل إلى 100 كيلوغرام.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Forged Aerospace Alloy & Neodymium-Iron-Boron (NdFeB) Magnet',
          titleAr: 'سبيكة الألمنيوم المطروق ومغناطيس النيوديميوم فائق الشدة (NdFeB)',
          contentEn:
            'Transducer: Single forged billet of high-yield-strength Al-Zn-Mg alloy (Yield strength > 450 MPa). Magnet: High-grade NdFeB Grade N48SH with working temperature up to 150 °C, ensuring stable flux linearity across the entire 6.2 kg range.',
          contentAr:
            'جسم الخلية: كتلة مطروقة واحدة من سبيكة ألمنيوم-زنك-مغنيسيوم بحد مرونة يتجاوز 450 ميغاباسكال لمنع التشوه الدائم. المغناطيس الدائم: نيوديميوم-حديد-بورون من رتبة N48SH يتحمل درجات حرارة عالية ويمنح خطية تدفق مغناطيسي متكاملة على كامل مدى الـ 6200 غرام.',
        },
      ],
      specifications: [
        { keyEn: 'Capacity Range', keyAr: 'السعة القصوى', valueEn: '1,200 g to 6,200 g (compendial buffer scale)', valueAr: 'من 1200 غرام إلى 6200 غرام' },
        { keyEn: 'Readability (d)', keyAr: 'حساسية القراءة', valueEn: '0.001 g (1 mg) or 0.01 g', valueAr: '0.001 غرام (1 ملليغرام) أو 0.01 غرام' },
        { keyEn: 'Stabilization Time', keyAr: 'زمن الاستقرار', valueEn: '< 0.8 to 1.0 second (ultra-fast)', valueAr: 'أقل من ثانية واحدة (استقرار خاطف)' },
        { keyEn: 'Overload Safety Limit', keyAr: 'حد حماية التحميل الزائد', valueEn: 'Up to 100 kg vertical static overload stop', valueAr: 'حماية ميكانيكية ضد الصدمات الرأسية حتى 100 كغ' },
      ],
    },
    {
      id: 'pb_ip54_housing',
      nameEn: 'IP54 Washdown Sealed Die-Cast Aluminum Enclosure',
      nameAr: 'الهيكل الخارجي المصبوب المقاوم للغبار ورذاذ السوائل وفق معيار IP54',
      subtitleEn: 'Heavy cast-metal chassis with EPDM peripheral gaskets and chemical-resistant powder coat',
      subtitleAr: 'شاسيه معدني ثقيل مع حشوات مطاطية EPDM وطلاء بوليستر حراري مقاوم للأحماض',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'A rugged die-cast aluminum housing engineered to withstand harsh chemical preparation environments. Sealed with EPDM elastomeric gaskets to meet IP54 ingress protection against dust and liquid splashes, it features a sloping drainage profile that diverts accidentally spilled acids or buffer salts away from the internal electronic boards and weighing cell.',
      descriptionAr:
        'هيكل معدني ثقيل من مصبوب الألمنيوم مصمم خصيصاً ليتحمل بيئات تحضير المحاليل القاسية. محكم الإغلاق بحشوات مطاطية متطورة (EPDM Gaskets) تحقق معيار الحماية العالمي IP54 ضد الغبار ورذاذ السوائل، ومزود بمجاري تصريف منحدرة توجه أي سائل منسكب بعيداً عن اللوحات الإلكترونية الداخلية وخلية القياس.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Die-Cast Aluminum with Chemically Inert Epoxy Powder Coating',
          titleAr: 'مصبوب الألمنيوم المغطى بطبقة بودرة الإيبوكسي المقاومة كيميائياً',
          contentEn:
            'Chassis: High-pressure die-cast aluminum alloy (EN AC-46100) coated with a baked epoxy-polyester powder finish (120 µm thickness) impervious to organic solvents, cleaning detergents, and concentrated salt solutions.',
          contentAr:
            'الهيكل: ألمنيوم مصبوب بالضغط العالي مغلف بطبقة بودرة إيبوكسي-بوليستر حرارية بسماكة 120 ميكرون تمنحه مناعة كاملة ضد المذيبات العضوية، ومحاليل التنظيف المطهرة، ومخاليط الأملاح المركزة.',
        },
      ],
      specifications: [
        { keyEn: 'Ingress Protection', keyAr: 'معيار الحماية من السوائل', valueEn: 'IP54 Dust and Washdown Splash-Proof', valueAr: 'معيار IP54 المقاوم للغبار ورذاذ الماء والأحماض' },
        { keyEn: 'Spill Drainage Profile', keyAr: 'قنوات التصريف', valueEn: 'Integrated perimeter run-off groove channels', valueAr: 'مجاري تصريف محيطية لحماية الدوائر الإلكترونية' },
        { keyEn: 'Chassis Material', keyAr: 'مادة الشاسيه', valueEn: 'Heavy die-cast aluminum alloy (6.5 kg ballast)', valueAr: 'ألمنيوم مصبوب ثقيل يمنح ثباتاً استثنائياً على البنش' },
        { keyEn: 'Chemical Coating', keyAr: 'الطلاء الواقي', valueEn: 'Corrosion-proof baked industrial epoxy powder', valueAr: 'طلاء إيبوكسي صناعي مخبوز مقاوم للتآكل' },
      ],
    },
    {
      id: 'pb_terminal_display',
      nameEn: 'Color Graphic Terminal with Formulation Bar & Tare Key',
      nameAr: 'وحدة العرض البيانية الملونة مع شريط التركيب الدستوري ومفتاح التصفير السريع',
      subtitleEn: 'High-contrast 5.7-inch display with dosing guide bar and formulation recipe manager',
      subtitleAr: 'شاشة بيانية 5.7 بوصة مع شريط بصري للجرعات وبرنامج إدارة الوصفات الدوائية',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A vibrant graphic terminal featuring a live SmartTrac dosing bar that visually guides the analyst when pouring powders toward a target mass. It includes an integrated Recipe Formulation Mode that automatically prompts for each raw material, tares, verifies target tolerance (e.g. ±1.0%), and calculates net active ingredients for batch scaling.',
      descriptionAr:
        'شاشة عرض بيانية واضحة مزودة بشريط جرعات ذكي (SmartTrac) يرشد المحلل بصرياً أثناء سكب المسحوق نحو الكتلة المستهدفة. تحتوي على برنامج متقدم لإدارة وصفات تحضير المحاليل (Formulation Mode) يطلب كل مادة بالتتابع، ويقوم بالتصفير الآلي، ويتحقق من نسبة التفاوت المقبولة، ويحسب المجموع الإجمالي للدفعة الدوائية تلقائياً.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Hardened Acrylic Membrane & Tactile Mechanical Switches',
          titleAr: 'غشاء الأكريليك المقوى ومفاتيح الغشاء الميكانيكية المقاومة للمذيبات',
          contentEn:
            'Front panel: Sealed polyester membrane with tactile domes tested for > 1,000,000 actuations, impervious to powder penetration and cleanable with 70% ethanol or bleach solutions.',
          contentAr:
            'اللوحة الأمامية: غشاء بوليستر محكم مع مفاتيح ميكانيكية لمسية تم اختبارها لأكثر من مليون ضغطة، منيعة ضد دخول ذرات البودرة ويمكن تنظيفها وتعقيمها بمحلول الإيثانول 70% أو محاليل التعقيم المخبرية.',
        },
      ],
      specifications: [
        { keyEn: 'Display Interface', keyAr: 'واجهة العرض', valueEn: '5.7-inch high-contrast backlit graphic display', valueAr: 'شاشة رسومية بيانية واضحة 5.7 بوصة بإضاءة خلفية' },
        { keyEn: 'Dosing Guide', keyAr: 'دليل الجرعات البصري', valueEn: 'SmartTrac visual target dosing progress bar', valueAr: 'شريط بصري يوضح النسبة المئوية نحو الكتلة المستهدفة' },
        { keyEn: 'Formulation Memory', keyAr: 'ذاكرة الوصفات', valueEn: 'Up to 99 multi-component buffer recipes stored', valueAr: 'تخزين حتى 99 وصفة تحضير محاليل منظمة بأسماء المواد' },
        { keyEn: 'Key Lifetime', keyAr: 'عمر المفاتيح', valueEn: '> 1,000,000 cycles with glove-friendly response', valueAr: 'أكثر من مليون ضغطة مع استجابة مريحة للأيدي المرتدية للقفازات' },
      ],
    },
    {
      id: 'pb_internal_weights',
      nameEn: 'Motorized Internal isoCAL / FACT Automatic Calibration Weights (Class F1)',
      nameAr: 'أوزان المعايرة الداخلية المؤتمتة ذات الحجم الكبير من رتبة OIML Class F1',
      subtitleEn: 'Servo-motor deployed stainless steel test masses correcting daily temperature drift',
      subtitleAr: 'كتل عيارية داخلية من الفولاذ المقاوم تنزل بمحرك سيرفو لتعويض تغيرات الحرارة تلقائياً',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Dual high-precision OIML Class F1 stainless steel calibration weights integrated internally. Controlled by automated firmware, an internal motor engages the masses upon temperature shifts (ΔT = 2.0 K) or after elapsed time intervals, ensuring that large-capacity buffer preparation remains fully traceable without external weight sets.',
      descriptionAr:
        'زوج من الكتل العيارية الداخلية المعتمدة من رتبة الدقة OIML Class F1 مصنوعة من الفولاذ المقاوم. يتحكم بها نظام التشغيل لإنزالها بمحرك سيرفو تلقائياً عند تغير حرارة الغرفة بمقدار درجتين مئويتين أو انقضاء الفترات الزمنية المحددة، مما يضمن دقة تحضير المحاليل الدوائية الضخمة دون الحاجة لأوزان خارجية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Austenitic Non-Magnetic Stainless Steel (Class F1)',
          titleAr: 'الفولاذ الأوستنيتي غير المغناطيسي المطابق لمواصفات OIML F1',
          contentEn:
            'Weights: Solid cylindrical stainless steel test masses adjusted to OIML R111-1 Class F1 maximum permissible errors, polished to mirror finish.',
          contentAr:
            'الكتل: أسطوانات صلبة من الفولاذ الأوستنيتي المضبوط بدقة فائقة ضمن حدود التفاوت القصوى لفئة F1 وفق OIML R111-1، ومصقولة لدرجة المرآة لمنع التلوث.',
        },
      ],
      specifications: [
        { keyEn: 'Accuracy Class', keyAr: 'رتبة الدقة', valueEn: 'OIML Class F1 certified internal reference masses', valueAr: 'فئة الدقة OIML F1 المعتمدة دولياً' },
        { keyEn: 'Temperature Trigger', keyAr: 'شرط الانطلاق الحراري', valueEn: 'Automatic deployment at ΔT ≥ 2.0 K', valueAr: 'انطلاق آلي عند تغير الحرارة بمقدار ≥ 2.0 مئوية' },
        { keyEn: 'Actuation Mechanism', keyAr: 'آلية الحركة', valueEn: 'Quiet stepper motor with optocoupler feedback', valueAr: 'محرك خطوي هادئ مع مشفر ضوئي لضمان الإنزال التام' },
        { keyEn: 'Traceability', keyAr: 'التتبع المترولوجي', valueEn: 'Full ISO/GLP calibration timestamp audit log', valueAr: 'توثيق سجل معايرة معتمد ومختوم بالتاريخ والوقت' },
      ],
    },
    {
      id: 'pb_connectivity',
      nameEn: 'Industrial Bidirectional Interfaces (RS232, USB, Ethernet, LIMS)',
      nameAr: 'منافذ الاتصال الصناعية ونقل البيانات لنظام إدارة المختبرات (LIMS & ERP)',
      subtitleEn: 'Seamless integration with barcode readers, label printers, and pharmaceutical ERPs',
      subtitleAr: 'تكامل مباشر مع طابعات اللصاقات وقارئات الباركود وشبكات المختبر المركزية',
      roleType: 'optional_config',
      visualKey: 'detector',
      descriptionEn:
        'A comprehensive industrial interface module offering dual RS232 ports, USB-Host for barcode scanners and flash drives, and direct RJ45 Ethernet/LAN connectivity. Enables automated data exchange with LIMS and enterprise resource planning (ERP) platforms without human transcription errors.',
      descriptionAr:
        'منظومة اتصالات صناعية متكاملة توفر منفذين تسلسليين RS232، ومنفذ USB لقارئات الباركود، ومنفذ شبكة إيثرنت RJ45 مباشر. تتيح إرسال أوزان المواد فورياً إلى أنظمة LIMS و ERP وتلقي أوامر الوصفات، مما يلغي تماماً الأخطاء البشرية الناتجة عن النقل اليدوي.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Optically Isolated Serial Drivers & Gold-Plated Connectors',
          titleAr: 'دوائر عزل بصري وموصلات مطلية بالذهب لمقاومة التآكل الكيميائي',
          contentEn:
            'Interface: Optically isolated RS232/Ethernet transceiver circuits preventing ground loops and electrical interference from nearby stirrers or pumps. Connectors: Gold-plated contacts with rubber sealing caps.',
          contentAr:
            'الدوائر: دارات عزل بصري لمنافذ البيانات تحمي اللوحات من الحلقات الأرضية والتشويش الكهرومغناطيسي الناتج عن محركات التحريك المجاورة. المقابس: موصلات مطلية بالذهب محاطة بأغطية مطاطية واقية من الرطوبة.',
        },
      ],
      specifications: [
        { keyEn: 'Ports Included', keyAr: 'المنافذ المتوفرة', valueEn: '2× RS232, 1× USB-B Device, 1× USB-A Host, Ethernet', valueAr: 'منفذان RS232، ومنفذا USB، ومنفذ إيثرنت LAN' },
        { keyEn: 'Protocols', keyAr: 'البروتوكولات البرمجية', valueEn: 'MT-SICS, Sartorius SBI, ASCII, Modbus TCP', valueAr: 'بروتوكولات قياسية متوافقة مع كافة البرمجيات' },
        { keyEn: 'Data Integrity', keyAr: 'سلامة البيانات', valueEn: 'ALCOA+ compliant automatic record generation', valueAr: 'توليد سجلات أوتوماتيكية مطابقة لمبادئ ALCOA+' },
        { keyEn: 'Barcode Integration', keyAr: 'الربط بالباركود', valueEn: 'Direct 1D/2D scanner support for sample IDs', valueAr: 'دعم مباشر لقراءة باركود عبوات المواد الخام' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_pb_pan', x: 0.50, y: 0.38, componentId: 'pb_large_pan', labelEn: 'Large 316L Pan', labelAr: 'كفة الفولاذ 316L الفسيحة', roleType: 'core' },
    { id: 'hs_pb_cell', x: 0.50, y: 0.55, componentId: 'pb_emfc_heavy_cell', labelEn: 'Heavy EMFC Cell', labelAr: 'خلية EMFC المحمية', roleType: 'core' },
    { id: 'hs_pb_housing', x: 0.28, y: 0.48, componentId: 'pb_ip54_housing', labelEn: 'IP54 Sealed Housing', labelAr: 'الهيكل المقاوم IP54', roleType: 'core' },
    { id: 'hs_pb_terminal', x: 0.50, y: 0.78, componentId: 'pb_terminal_display', labelEn: 'Formulation Terminal', labelAr: 'شاشة تحضير الوصفات', roleType: 'core' },
    { id: 'hs_pb_weights', x: 0.72, y: 0.52, componentId: 'pb_internal_weights', labelEn: 'Class F1 Masses', labelAr: 'كتل المعايرة F1', roleType: 'core' },
    { id: 'hs_pb_connectivity', x: 0.74, y: 0.75, componentId: 'pb_connectivity', labelEn: 'LIMS & Barcode Interface', labelAr: 'منافذ LIMS والباركود', roleType: 'optional_config' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Corner Load Error: Weight Discrepancy Across the Expansive 205 mm Pan',
      faultNameAr: 'خطأ التحميل اللامركزي: اختلاف الوزن عند وضع الأوعية الكبيرة على زوايا الكفة',
      rootCauseEn: 'Mechanical distortion of under-pan spider flexures caused by dropped heavy vessel (> 10 kg) or uneven table legs.',
      rootCauseAr: 'تشوه ميكانيكي في أذرع عنكبوتية تثبيت الكفة السفلية نتيجة سقوط وعاء زجاجي ثقيل، أو عدم استواء أرجل طاولة المختبر.',
      analyticalImpactEn: 'Weight differs by 20 to 50 mg depending on where the flask is placed, causing compounding errors in large buffer formulations.',
      analyticalImpactAr: 'تغير الوزن بمقدار 20 إلى 50 ملليغرام حسب موضع وضع الدورق، مما يؤدي إلى خطأ تراكمي في تركيز المحاليل المنظمة.',
      correctiveActionEn: 'Inspect under-pan spider for bending; perform 4-corner calibration test using a certified 2 kg Class F1 weight per OIML R76.',
      correctiveActionAr: 'فحص قاعدة الكفة العنكبوتية للتأكد من استقامتها، وإجراء فحص الأركان الأربعة بكتلة عيارية معتمدة 2 كغ من فئة F1 وإعادة ضبط براغي الموازنة.',
    },
    {
      faultNameEn: 'Erratic Reading Drift Caused by Ferromagnetic Beaker Stirring Bars',
      faultNameAr: 'تذبذب وانزياح عشوائي في الوزن ناتج عن وجود قضيب تحريك مغناطيسي داخل البيشر',
      rootCauseEn: 'Magnetic stir bar inside the weighing vessel interacting with the EMFC voice coil magnetic field beneath the pan.',
      rootCauseAr: 'تفاعل المغناطيس الدائم داخل قضيب التحريك (Stir Bar) الموجود في وعاء المحلول مع الحقل المغناطيسي لملف خلية EMFC أسفل الكفة.',
      analyticalImpactEn: 'False mass shifts by several grams; reading changes if the beaker is slightly rotated on the pan.',
      analyticalImpactAr: 'تغير زائف في الوزن بعدة غرامات، وتغير القراءة بمجرد تدوير البيشر على الكفة بسبب تفاعل الحقول المغناطيسية.',
      correctiveActionEn: 'Never weigh vessels containing magnetic stir bars directly; remove stir bar before weighing or use an elevated non-magnetic spacer stand.',
      correctiveActionAr: 'إزالة قضيب التحريك المغناطيسي من البيشر قبل الوزن، أو استخدام حامل رفع عازل من التيفلون غير الممغنط لزيادة المسافة عن الكفة.',
    },
    {
      faultNameEn: 'Unstable Zero-Point Induced by Severe Floor Vibration (Centrifuges / Shakers)',
      faultNameAr: 'عدم استقرار خط الصفر والاهتزاز المستمر بفعل الأجهزة المجاورة (أجهزة الطرد المركزي)',
      rootCauseEn: 'Top-loading balance placed on a standard wooden bench shared with high-speed vortexers, centrifuges, or shakers.',
      rootCauseAr: 'وضع الميزان على طاولة خشبية عادية تشترك مع أجهزة طرد مركزي أو أجهزة تحريك وتدوير سريعة تنقل اهتزازات ميكانيكية قوية.',
      analyticalImpactEn: 'The last digit (1 mg) fluctuates wildly; stabilization delay exceeds 5 seconds, slowing down routine buffer preparation.',
      analyticalImpactAr: 'تذبذب الخانة العشرية الأخيرة (1 مغ) باستمرار، وتأخر ظهور مؤشر الاستقرار لأكثر من 5 ثوانٍ، مما يعطل وتيرة العمل المخبري.',
      correctiveActionEn: 'Move balance onto a dedicated anti-vibration rubber-damped station; configure digital vibration filter to "Very Unstable Environment".',
      correctiveActionAr: 'نقل الميزان إلى سطح معزول ومخمد للاهتزازات، أو تعديل إعدادات المرشح الرقمي في شاشة الميزان إلى خيار "بيئة عالية الاهتزاز".',
    },
    {
      faultNameEn: 'Liquid Ingress Error Code Err 30 / Keypad Membrane Failure',
      faultNameAr: 'تسرب المحاليل الملحية المنكوبة وظهور رمز الخطأ Err 30 أو تعطل أزرار الغشاء',
      rootCauseEn: 'Massive spill of corrosive buffer solution (e.g. phosphate buffer pH 2.0) bypassing the pan seal into interface connectors.',
      rootCauseAr: 'انسكاب كميات كبيرة من المحاليل المنظمة الحامضية وتجمعها حول مقابس التوصيل أو تغلغلها عبر حواف الغشاء المتضررة.',
      analyticalImpactEn: 'Short-circuit in terminal keypad, erratic button triggering, or balance failing to power on.',
      analyticalImpactAr: 'حدوث تماس كهربائي في أزرار لوحة المفاتيح، أو استجابة عشوائية للأوامر، أو توقف الميزان عن العمل لحماية الدوائر.',
      correctiveActionEn: 'Unplug power immediately; remove pan and wipe drain channels with dry microfiber; replace damaged EPDM perimeter gasket if compromised.',
      correctiveActionAr: 'فصل التيار الكهربائي فوراً، رفع الكفة وتنظيف مجاري التصريف بميثانول جاف، والتأكد من سلامة الحشوة المطاطية EPDM واستبدالها إذا تلفت.',
    },
    {
      faultNameEn: 'Auto-Calibration Failed / Incomplete Motor Stroke',
      faultNameAr: 'فشل دورة المعايرة الداخلية المؤتمتة وظهور تنبيه "Calibration Aborted"',
      rootCauseEn: 'Foreign salt residue or glass fragment jamming the internal lever arm that lowers the Class F1 cylindrical calibration weights.',
      rootCauseAr: 'تسرب بلورات أملاح أو شظايا زجاج دقيقة عبر الفجوات السفلية أدت إلى انحشار ذراع محرك السيرفو الذي ينزل كتل F1 الداخلية.',
      analyticalImpactEn: 'Balance operates with unverified sensitivity; calibration audit trail logs a failure, rendering GMP release logs invalid.',
      analyticalImpactAr: 'تشغيل الميزان بحساسية غير مؤكدة، وتوثيق سجل تدقيق فاشل في تقارير GLP/GMP يمنع اعتماد تحضير المحاليل الصيدلانية.',
      correctiveActionEn: 'Perform external cleaning; inspect mechanical clearance through side service hatch; run manual external calibration with a certified weight.',
      correctiveActionAr: 'إجراء تنظيف خارجي دقيق، فحص حرية حركة الذراع من فتحة الصيانة السفلية ونفخ الغبار بغاز خامل، وإجراء معايرة خارجية مؤقتة بكتلة معتمدة.',
    },
  ],
};

/**
 * ============================================================================
 * 4. HALOGEN MOISTURE ANALYZER (THERMOGRAVIMETRIC BALANCE - LOD)
 * ============================================================================
 * Standard Pharmacopeial Reference:
 * - USP <731> Loss on Drying (LOD Compendial Alternative)
 * - Ph. Eur. 2.2.32 (Loss on drying)
 * - ISO 6496 (Animal feeding stuffs - Determination of moisture)
 * - AOAC 925.09 (Moisture in Flour and Food Matrices)
 */
export const GENERIC_MOISTURE_ANALYZER_BALANCE_DATA: Instrument = {
  id: 'generic_moisture_analyzer_balance',
  nameEn: 'Halogen Moisture Analyzer Balance (Thermogravimetric LOD 0.001% / 0.1 mg)',
  nameAr: 'ميزان تحديد الرطوبة بالهالوجين والتحليل الحراري الوزني (Halogen Moisture Analyzer)',
  techniqueEn: 'Thermogravimetric Loss on Drying (TGA/LOD) with Rapid Halogen Infrared Radiation',
  techniqueAr: 'التحليل الوزني الحراري للفقد بالتجفيف (LOD) بالأشعة تحت الحمراء وحلقة الهالوجين السريعة',
  taglineEn: 'Fast Loss on Drying per USP <731> • 0.001% Moisture Resolution • 400 W Circular Halogen Lamp up to 230 °C • Real-time Drying Curve',
  taglineAr: 'فحص الفقد بالتجفيف السريع وفق USP <731> • حساسية 0.001% رطوبة • مصباح هالوجين دائري 400 واط حتى 230 مئوية • منحنى تجفيف فوري',
  descriptionEn:
    'The Halogen Moisture Analyzer is an advanced thermogravimetric analytical instrument combining a high-precision 0.1 mg EMFC balance cell with a high-intensity circular 400-Watt halogen infrared radiator. Operating on the compendial Loss on Drying (LOD) principle per USP <731> and Ph. Eur. 2.2.32, it determines the percentage of volatile matter (free moisture, surface water, and organic solvents) by continuously weighing the sample while heating it with uniform infrared radiation up to 230 °C. The instrument replaces lengthy 4-hour drying oven methods with rapid 5- to 15-minute testing, utilizing smart auto-switch-off criteria based on weight loss rate (e.g. Δm < 1 mg per 50 seconds). Equipped with automated motorized heating hood actuation, reusable sample pan holders, an integrated temperature calibration kit, and real-time drying curve visualization, it is essential for pharmaceutical tablet granulates, raw chemical powders, and food quality control.',
  descriptionAr:
    'يعد جهاز وميزان تحليل الرطوبة بالهالوجين أداة تحليل وزنية حرارية متطورة تجمع بين خلية ميزان كهرومغناطيسي EMFC فائق الدقة (حساسية 0.1 مغ) مع مصباح هالوجين دائري عالي الكثافة بقدرة 400 واط يعمل بالأشعة تحت الحمراء. يعمل وفق مبدأ الفقد بالتجفيف الدستوري (Loss on Drying LOD) المطابق لفصل USP <731> ودستور الأدوية الأوروبي EP 2.2.32، حيث يعين النسبة المئوية للمواد المتطايرة (الماء الحر، الرطوبة السطحية، والمذيبات المتبقية) عبر قياس الكتلة بشكل مستمر أثناء التسخين المنتظم بحرارة تصل إلى 230 درجة مئوية. يختصر الجهاز عمليات التجفيف التقليدية في الأفران التي تستغرق 4 ساعات إلى اختبار سريع يستغرق من 5 إلى 15 دقيقة فقط، بفضل معايير الإيقاف التلقائي الذكية المعتمدة على معدل ثبات الوزن (مثل Δm أقل من 1 مغ خلال 50 ثانية). يتميز بغطاء تسخين مؤتمت بمحرك، وحامل أطباق عينات مزود بملاقط أمان، وحساس حرارة بلاتيني Pt1000، وشاشة تعرض منحنى التجفيف اللحظي، مما يجعله عنصراً إلزامياً للرقابة على حبيبات الأقراص الدوائية والمواد الخام الكيميائية.',
  workflowStepsEn: [
    'System Preheat & Tare: Place a clean disposable aluminum pan onto the pan supporter and press TARE (0.000 g).',
    'Sample Distribution: Uniformly spread 2 to 5 grams of powder or granulate across the entire pan surface to prevent uneven baking.',
    'Program Selection: Select the validated pharmacopeial drying method (e.g., Standard Ramp, 105 °C, Auto-Switch-off criterion 3).',
    'Motorized Hood Closure: The motorized halogen heating hood closes smoothly, automatically starting the test cycle.',
    'Infrared Radiation & Continuous Weighing: Circular 400 W halogen lamp heats the sample uniformly; internal EMFC cell records mass loss at 10 Hz.',
    'Endpoint Recognition: When mass loss drops below the threshold (e.g. < 1 mg/50 s), heating terminates and the hood opens automatically.',
    'Result Calculation & Graphing: Percentage moisture (% MC), dry content (% DC), and ATRO ratio are calculated and plotted on the drying curve report.',
  ],
  workflowStepsAr: [
    'التسخين التمهيدي وتصفير الطبق: وضع طبق ألمنيوم معقم على حامل الأطباق والضغط على مفتاح TARE ليظهر (0.000 g).',
    'توزيع العينة المتجانس: فرد 2 إلى 5 غرامات من المسحوق أو حبيبات الأقراص على كامل مساحة الطبق كطبقة رقيقة لتجنب تكون قشرة متفحمة.',
    'اختيار طريقة الفحص الدستورية: اختيار البرنامج المعتمد (مثل التسخين القياسي عند 105 مئوية مع معيار إيقاف تلقائي معدل الفقد 3).',
    'إغلاق غطاء الهالوجين المؤتمت: ينغلق غطاء مصباح الهالوجين بسلاسة بمحرك كهربائي، لتبدأ دورة التجفيف والقياس فورياً.',
    'التسخين بالأشعة تحت الحمراء والوزن المستمر: يشع مصباح الهالوجين 400 واط حرارة منتظمة، وتقوم خلية EMFC بتسجيل الفقد في الكتلة بمعدل 10 مرات في الثانية.',
    'التعرف التلقائي على نقطة النهاية: بمجرد ثبات الوزن وتوقف الفقد، ينطفئ مصباح الهالوجين ويرتفع الغطاء تلقائياً لمنع احتراق العينة.',
    'حساب النتائج ورسم منحنى التجفيف: حساب نسبة الرطوبة (% Moisture) والكتلة الجافة الصافية، وطباعة منحنى التجفيف المتوافق مع معايير GLP.',
  ],
  components: [
    {
      id: 'ma_halogen_lamp',
      nameEn: 'Circular 400-Watt Fast Halogen Infrared Radiator',
      nameAr: 'مصباح الهالوجين الدائري فائق السرعة بالأشعة تحت الحمراء (400 Watt Halogen Lamp)',
      subtitleEn: 'Tungsten-halogen quartz emitter delivering 360° uniform radiant heating without hot spots',
      subtitleAr: 'أنبوب كوارتز هالوجيني بحلقة 360 درجة يمنح توزيعاً حرارياً متجانساً تماماً فوق طبق العينة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A high-efficiency 400-Watt circular quartz halogen lamp mounted in the upper heating hood directly above the sample pan. Emitting short-wave to medium-wave infrared radiation (wavelength 0.75 to 2.5 µm), it heats the sample uniformly from edge to center within seconds, achieving rapid thermal ramps up to 230 °C without creating local hot spots that scorch organic API matrices.',
      descriptionAr:
        'مصباح هالوجين دائري فائق الكفاءة بقدرة 400 واط مصنوع من أنبوب كوارتز نقي ومثبت في الغطاء العلوي فوق طبق العينة مباشرة. يطلق أشعة تحت حمراء قصيرة ومتوسطة الموجة (بين 0.75 و 2.5 ميكرون) تخترق طبقات العينة وتسخنها بانتظام مذهل من الأطراف إلى المركز خلال ثوانٍ معدودة، مع وصول خاطف لدرجة الحرارة المطلوبة حتى 230 مئوية دون إحداث نقاط تسخين بؤرية تحرق المواد العضوية الدوائية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Fused Silica Quartz Envelope & Tungsten Filament',
          titleAr: 'أنبوب السيليكا المصهورة (الكوارتز النقي) وسلك التنجستن الحلزوني',
          contentEn:
            'Envelope: High-purity optical fused quartz (SiO2 > 99.9%) with high thermal shock resistance capable of surviving instant 250 °C cycles. Filament: Coiled tungsten alloy wire sealed with halogen gas mix (iodine/bromine) ensuring a 3,000-hour operational lifetime without tungsten blackening.',
          contentAr:
            'الأنبوب الخارجي: كوارتز نقي مصهور (SiO2 > 99.9%) يتحمل الصدمات الحرارية الفجائية الشديدة حتى 250 مئوية دون تشقق. السلك المتوهج: تنجستن حلزوني محكم داخل بيئة غاز الهالوجين (يود وبروم) لمنع تبخر ذرات التنجستن وترسبها على الزجاج، مما يمنح المصباح عمراً تشغيلياً يتجاوز 3000 ساعة.',
        },
      ],
      specifications: [
        { keyEn: 'Heating Element', keyAr: 'عنصر التسخين', valueEn: '400 W Circular Quartz Halogen Infrared Lamp', valueAr: 'مصباح هالوجين كوارتزي دائري 400 واط' },
        { keyEn: 'Temperature Range', keyAr: 'نطاق درجات الحرارة', valueEn: '40 °C to 230 °C in 1 °C increments', valueAr: 'من 40 إلى 230 مئوية بتدرج 1 مئوية' },
        { keyEn: 'Heating Profiles', keyAr: 'أنماط التسخين', valueEn: 'Standard, Fast, Gentle, and Stepwise ramps', valueAr: 'تسخين قياسي، سريع، لطيف، ومتدرج على مراحل' },
        { keyEn: 'Infrared Wavelength', keyAr: 'الطول الموجي للأشعة', valueEn: '0.75 to 2.5 µm (Deep penetrative IR)', valueAr: '0.75 إلى 2.5 ميكرون (أشعة تحت حمراء نافذة)' },
      ],
    },
    {
      id: 'ma_weighing_cell',
      nameEn: 'Thermal-Isolated Monolithic 0.1 mg EMFC Weighing Transducer',
      nameAr: 'خلية الميزان التحليلي الكهرومغناطيسية المعزولة حرارياً (0.1 mg EMFC Cell)',
      subtitleEn: 'High-resolution balance cell isolated beneath the heating zone by a ceramic heat mirror',
      subtitleAr: 'خلية قياس أحادية توفر حساسية 0.1 مغ معزولة عن الحرارة العلوية بحاجز خزفي عاكس',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A high-precision 0.1 mg (0.0001 g) resolution Electromagnetic Force Compensation weighing cell housed in the lower base of the instrument. It is isolated from the 200 °C upper heating chamber by a dual-layer ceramic heat mirror and an active cooling fan, ensuring zero thermal drift is transferred to the electromagnetic coil during continuous loss-on-drying measurements.',
      descriptionAr:
        'خلية قياس كهرومغناطيسية EMFC فائقة الدقة بحساسية 0.1 مغ (0.0001 غرام) مثبتة في القاعدة السفلية للجهاز بعيداً عن الحرارة. تُعزل الخلية تماماً عن حجرة التسخين العلوية التي تصل حرارتها إلى 200 مئوية عبر مرآة حرارية خزفية مزدوجة ومروحة تبريد توجه تياراً هوائياً عازلاً، مما يمنع انتقال أي حرارة إلى ملف القياس ويضمن ثبات خط الأساس الوزني أثناء التجفيف.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Monolithic Aircraft Aluminum & Alumina Ceramic Thermal Shield',
          titleAr: 'سبيكة الألمنيوم الأحادية ودرع سيراميك الألومينا العاكس للإشعاع الحراري',
          contentEn:
            'Transducer: Monolithic aluminum EMFC cell with temperature compensation. Thermal barrier: Macor machinable glass-ceramic disk and gold-coated reflective stainless steel heat baffle providing thermal resistance Rth > 15 K/W.',
          contentAr:
            'الخلية: ألمنيوم طيراني أحادي مع تعويض حراري دقيق. الحاجز الحراري: قرص خزفي عازل من سيراميك ماكور مع لوح فولاذ مقاوم للصدأ مطلي بالذهب العاكس للإشعاع الحراري بمقاومة حرارية فائقة تمنع تسرب أي حرارة إلى قلب الميزان.',
        },
      ],
      specifications: [
        { keyEn: 'Weight Readability', keyAr: 'حساسية الوزن', valueEn: '0.1 mg (0.0001 g)', valueAr: '0.1 ملليغرام (0.0001 غرام)' },
        { keyEn: 'Moisture Readability', keyAr: 'حساسية قراءة الرطوبة', valueEn: '0.001% (0.01% standard LOD)', valueAr: '0.001% رطوبة أو 0.01% للفقد بالتجفيف' },
        { keyEn: 'Capacity', keyAr: 'سعة العينة القصوى', valueEn: '150 g to 200 g capacity', valueAr: '150 إلى 200 غرام سعة قصوى' },
        { keyEn: 'Sampling Rate', keyAr: 'معدل أخذ القراءات', valueEn: '10 measurements/second (real-time curve)', valueAr: '10 قراءات في الثانية لتتبع منحنى الفقد اللحظي' },
      ],
    },
    {
      id: 'ma_sample_pan_assembly',
      nameEn: 'Reflective Pan Supporter with Disposable Aluminum Sample Pans',
      nameAr: 'حامل الأطباق العاكس للحرارة وأطباق الألمنيوم الاستهلاكية المعقمة (Sample Pan Assembly)',
      subtitleEn: 'High-purity disposable aluminum foil pans (Ø 90 mm) with ergonomic insulated handling tongs',
      subtitleAr: 'أطباق ألمنيوم دائرية بقطر 90 مم لنقل العينات مع ملقط أمان عازل للحرارة',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'A precision balanced pan supporter accommodating disposable Ø 90 mm high-purity aluminum sample pans. The shallow rim aluminum pans provide maximum surface-to-volume ratio for quick evaporative release of trapped volatiles. The assembly includes specialized heat-insulated pan handling tongs that prevent operator burns and eliminate contamination of tare weights.',
      descriptionAr:
        'حامل أطباق متوازن عالي الدقة يرتكز على عمود الميزان ويحمل أطباق عينات دائرية استهلاكية بقطر 90 مم مصنوعة من رقائق الألمنيوم عالي النقاوة. يوفر تصميم الطبق الضحل أقصى مساحة سطحية ممكنة بالنسبة لحجم العينة لتسريع تبخر الرطوبة والمذيبات. تشتمل المنظومة على ملقط أمان معدني عازل للحرارة لنقل الأطباق الساخنة بأمان تام دون لمسها بالأيدي.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'High-Purity Degreased Aluminum Foil (Al > 99.5%)',
          titleAr: 'رقائق الألمنيوم الخالية من الزيوت عالي النقاوة (Al > 99.5%)',
          contentEn:
            'Sample Pans: Annealed, solvent-degreased high-purity aluminum foil (thickness 0.15 mm) with zero organic stamping residues, ensuring no false mass loss from pan outgassing at 200 °C.',
          contentAr:
            'أطباق العينات: رقائق ألمنيوم معالجة حرارياً وخالية تماماً من الزيوت والشحوم الصناعية (سماكة 0.15 مم) لضمان عدم تطاير أي مركبات عضوية من الطبق نفسه عند تسخينه إلى 200 مئوية وظهور فقد كاذب في الوزن.',
        },
      ],
      specifications: [
        { keyEn: 'Pan Diameter', keyAr: 'قطر طبق العينة', valueEn: '90 mm standard disposable disk', valueAr: '90 مم قطر دائري قياسي' },
        { keyEn: 'Material Purity', keyAr: 'نقاوة الألمنيوم', valueEn: 'Al > 99.5% degreased medical foil', valueAr: 'ألمنيوم نقي أكثر من 99.5% خالٍ من الشحوم' },
        { keyEn: 'Tare Mass', keyAr: 'كتلة الطبق الفارغ', valueEn: '~ 1.2 g consistent tare mass', valueAr: 'حوالي 1.2 غرام كتلة متجانسة للطبق' },
        { keyEn: 'Fiberglass Filter Option', keyAr: 'خيار مرشحات الألياف الزجاجية', valueEn: 'Glass fiber pads available for liquid/pasty samples', valueAr: 'أقراص ألياف زجاجية لتجفيف العينات السائلة واللزجة' },
      ],
    },
    {
      id: 'ma_pt1000_sensor',
      nameEn: 'Precision Platinum RTD Pt1000 Temperature Monitoring Sensor',
      nameAr: 'حساس درجة الحرارة البلاتيني عالي الدقة (Pt1000 RTD Sensor)',
      subtitleEn: 'High-precision platinum thin-film element positioned at pan height for microclimate tracking',
      subtitleAr: 'حساس بلاتيني رقيق مثبت على نفس ارتفاع طبق العينة لضبط حرارة حجرة التجفيف بدقة ±0.5°C',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A compendial-grade Platinum Resistance Temperature Detector (Pt1000 Class A) mounted horizontally exactly at sample pan level. It continuously measures the microclimate temperature of the drying chamber, feeding a high-speed proportional-integral-derivative (PID) heating loop to hold the programmed drying temperature within ±0.5 °C without thermal overshoot.',
      descriptionAr:
        'مستشعر حراري بلاتيني فائق الدقة (Pt1000 من الفئة A) مثبت أفقياً على نفس مستوى ارتفاع طبق العينة تماماً. يقيس حرارة الهواء الدقيقة المحيطة بالعينة باستمرار، ويغذي دارة تحكم تناسبية متكاملة (PID Controller) لتنظيم طاقة مصباح الهالوجين والحفاظ على درجة الحرارة المطلوبة ضمن نطاق صارم ±0.5 مئوية دون تجاوز أو تذبذب حراري.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Platinum Thin-Film Element in 316L Stainless Sheath',
          titleAr: 'عنصر بلاتيني رقيق داخل غلاف واقٍ من الفولاذ المقاوم 316L',
          contentEn:
            'Sensor: Laser-trimmed platinum thin-film resistor deposited on high-purity alumina substrate, hermetically enclosed in a miniature passivation-treated AISI 316L protective sheath.',
          contentAr:
            'الحساس: مقاومة بلاتينية رقيقة مشذبة بالليزر ومثبتة على قاعدة سيراميك ألومينا عالية النقاوة، مغلفة داخل أنبوب دقيق من الفولاذ 316L المقاوم للأبخرة الحامضية ورذاذ العينات المتطايرة.',
        },
      ],
      specifications: [
        { keyEn: 'Sensor Type', keyAr: 'نوع الحساس', valueEn: 'Platinum RTD Pt1000 Class A (IEC 60751)', valueAr: 'مقاومة بلاتينية Pt1000 رتبة A' },
        { keyEn: 'Control Accuracy', keyAr: 'دقة ضبط الحرارة', valueEn: '± 0.5 °C at 105 °C compendial LOD', valueAr: '± 0.5 مئوية عند حرارة الفحص الدستوري 105°C' },
        { keyEn: 'Response Time', keyAr: 'زمن الاستجابة الحرارية', valueEn: 't90 < 2.0 seconds in air stream', valueAr: 'أقل من ثانيتين لمواكبة التغيرات الحرارية السريعة' },
        { keyEn: 'Calibration Verification', keyAr: 'المعايرة والتحقق الدستوري', valueEn: 'Certified dual-temperature calibration kit (100°C / 160°C)', valueAr: 'طقم معايرة حراري معتمد بنقطتين (100°C و 160°C)' },
      ],
    },
    {
      id: 'ma_motorized_hood',
      nameEn: 'Motorized Halogen Chamber Actuation System with Safety Interlock',
      nameAr: 'منظومة فتح وإغلاق غطاء الهالوجين المؤتمتة بمحرك كهربائي وحساسات الأمان',
      subtitleEn: 'Smooth hands-free opening and closing preventing sample spillage and operator burns',
      subtitleAr: 'حركة آلية سلسة بالكامل للأبواب تمنع اهتزاز العينة وتضمن سلامة المحلل من الحروق',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'A motorized drive assembly that automatically raises and lowers the halogen heating chamber with smooth, vibration-free deceleration. Hands-free closure via touch keys or automation scripts prevents accidental manual slamming of the hood, which could cause dry powder samples to disperse across the pan before initial weight recording.',
      descriptionAr:
        'منظومة محرك كهربائي متطورة تقوم بفتح وإغلاق غطاء التسخين الهالوجيني آلياً بحركة فائقة النعومة وتخميد تدريجي للاهتزاز. تمنع الحركة المؤتمتة الارتجاج اليدوي الفجائي للغطاء الذي قد يؤدي إلى تطاير المساحيق الدوائية الخفيفة خارج الطبق قبل تسجيل وزن العينة الأولي، كما تحمي المحلل من ملامسة الأجزاء الساخنة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Low-Noise Planetary Gear Motor & High-Temp PEEK Guide Bushings',
          titleAr: 'محرك كوكبي منخفض الضجيج مع بطانات توجيه من بوليمر PEEK المقاوم للحرارة',
          contentEn:
            'Drive: Brushless DC motor with planetary reduction gear. Bushings: Polyetheretherketone (PEEK) guide bushings operating up to 250 °C without requiring hydrocarbon lubricants.',
          contentAr:
            'المحرك: محرك كهربائي بدون فحمات (Brushless DC) مع تروس تخفيض كوكبية هادئة. البطانات: بوليمر PEEK الهندسي المقاوم للاحتكاك والحرارة حتى 250 مئوية دون الحاجة لأي زيوت تشحيم قد تتطاير أثناء الفحص.',
        },
      ],
      specifications: [
        { keyEn: 'Actuation Type', keyAr: 'آلية الحركة', valueEn: 'Fully motorized automatic opening & closing', valueAr: 'فتح وإغلاق آلي بالكامل بمحرك كهربائي' },
        { keyEn: 'Auto-Open Feature', keyAr: 'ميزة الفتح الذاتي', valueEn: 'Opens instantly when endpoint is reached (prevents burning)', valueAr: 'يرتفع تلقائياً فور انتهاء الفحص لمنع تفحم العينة' },
        { keyEn: 'Cycle Duration', keyAr: 'زمن الفتح والإغلاق', valueEn: '3.5 seconds smooth travel time', valueAr: '3.5 ثانية بحركة ناعمة مانعة لتطاير البودرة' },
        { keyEn: 'Safety Interlock', keyAr: 'أقفال الأمان', valueEn: 'Automatic lamp shut-off if hood opened manually', valueAr: 'إطفاء آلي لمصباح الهالوجين عند فتح الغطاء يدوياً' },
      ],
    },
    {
      id: 'ma_touch_display',
      nameEn: '7-Inch Color Touchscreen with Real-Time Drying Curve Analytics',
      nameAr: 'شاشة التحكم اللمسية الملونة 7 بوصات مع الرسم البياني اللحظي لمنحنى التجفيف',
      subtitleEn: 'High-definition graphic UI plotting drying kinetics (mass loss vs. time and temperature)',
      subtitleAr: 'واجهة رسومية تفاعلية ترسم حركية التجفيف ومعدل الفقد الوزني مقابل الزمن ودرجة الحرارة',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A comprehensive graphic user interface with a 7-inch color capacitive touchscreen. It plots real-time drying kinetics, displaying the simultaneous curves of mass loss (g), percentage moisture (% MC), rate of loss (dm/dt), and chamber temperature (°C). It stores over 100 validated compendial methods and enforces user credentials and audit trails in compliance with FDA 21 CFR Part 11.',
      descriptionAr:
        'واجهة تحكم رسومية متطورة بشاشة لمسية ملونة 7 بوصات تعرض رسماً بيانياً حياً لحركية الفقد بالتجفيف (Drying Kinetics)، حيث ترسم منحنيات تغير الكتلة، ونسبة الرطوبة (% MC)، ومعدل الفقد الزمني (dm/dt)، ودرجة الحرارة اللحظية. تتيح تخزين أكثر من 100 طريقة فحص معتمدة، وتدير صلاحيات المستخدمين وسجلات التدقيق الإلكتروني وفق معايير 21 CFR Part 11.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Chemically Resistant Glass-on-Glass Touchscreen & Die-Cast Console',
          titleAr: 'شاشة لمسية زجاجية مقاومة للكيماويات وهيكل وحدة تحكم معدني معزول',
          contentEn:
            'Display: Industrial capacitive touchscreen covered with 1.8 mm chemically strengthened glass impervious to hot solvent vapours and cleanable with laboratory disinfectants.',
          contentAr:
            'الشاشة: زجاج مقوى كيميائياً بسماكة 1.8 مم منيع ضد الأبخرة الكيميائية الساخنة ورذاذ المذيبات، مع إمكانية مسحه وتنظيفه بمطهرات المختبر القياسية.',
        },
      ],
      specifications: [
        { keyEn: 'Screen Dimensions', keyAr: 'مقاس الشاشة', valueEn: '7-inch color WVGA graphical touch terminal', valueAr: 'شاشة لمسية ملونة 7 بوصات عالية الوضوح' },
        { keyEn: 'Curves Displayed', keyAr: 'المنحنيات المعروضة', valueEn: 'Moisture %, Dry Content %, Mass (g), Temp (°C)', valueAr: 'نسبة الرطوبة، المحتوى الجاف، الكتلة، والحرارة' },
        { keyEn: 'Auto-Switch-Off Criteria', keyAr: 'معايير الإيقاف التلقائي', valueEn: '5 selectable switch-off modes (1 to 5) or timed', valueAr: '5 معايير ذكية لانقطاع الفقد أو التوقيت الثابت' },
        { keyEn: 'Method Storage', keyAr: 'سعة تخزين الطرق', valueEn: '100 validated moisture determination methods', valueAr: 'تخزين حتى 100 طريقة فحص دستورية معتمدة' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_ma_lamp', x: 0.50, y: 0.28, componentId: 'ma_halogen_lamp', labelEn: 'Halogen Radiator', labelAr: 'مصباح الهالوجين الدائري', roleType: 'core' },
    { id: 'hs_ma_cell', x: 0.50, y: 0.64, componentId: 'ma_weighing_cell', labelEn: '0.1 mg EMFC Cell', labelAr: 'خلية الميزان 0.1 مغ', roleType: 'core' },
    { id: 'hs_ma_pan', x: 0.50, y: 0.44, componentId: 'ma_sample_pan_assembly', labelEn: 'Sample Pan Assembly', labelAr: 'حامل وأطباق العينة', roleType: 'core' },
    { id: 'hs_ma_sensor', x: 0.34, y: 0.40, componentId: 'ma_pt1000_sensor', labelEn: 'Pt1000 Temp Sensor', labelAr: 'حساس الحرارة Pt1000', roleType: 'core' },
    { id: 'hs_ma_hood', x: 0.68, y: 0.32, componentId: 'ma_motorized_hood', labelEn: 'Motorized Hood', labelAr: 'غطاء التسخين المؤتمت', roleType: 'core' },
    { id: 'hs_ma_touch', x: 0.50, y: 0.82, componentId: 'ma_touch_display', labelEn: 'Drying Curve Display', labelAr: 'شاشة منحنى التجفيف', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Sample Surface Skinning & Crust Formation (False Low Moisture Result)',
      faultNameAr: 'تشكل قشرة سطحية محروقة على العينة تمنع تبخر الرطوبة الداخلية (Skinning)',
      rootCauseEn: 'Initial heating temperature too high (e.g. fast ramp at 140 °C instead of 105 °C) or sample layer too thick (> 3 mm on the pan).',
      rootCauseAr: 'بدء التسخين بحرارة مرتفعة جداً بشكل فجائي أو استخدام نمط تسخين سريع مع مساحيق نشوية/سكرية، أو زيادة سماكة طبقة العينة في الطبق عن 3 مم.',
      analyticalImpactEn: 'Crust traps water underneath; test terminates prematurely with falsely low moisture result, failing USP <731> LOD verification.',
      analyticalImpactAr: 'احتجاز الرطوبة العميقة تحت القشرة السطحية المتفحمة وظهور نتيجة رطوبة ناقصة وزائفة بشكل كبير عن الواقع.',
      correctiveActionEn: 'Switch heating profile to "Gentle Ramp", decrease test temperature by 15 °C, and spread a thinner 1.5–2.0 g sample aliquot evenly across the pan.',
      correctiveActionAr: 'تغيير نمط التسخين إلى "تسخين لطيف" (Gentle Ramp)، خفض الحرارة بمقدار 10-15 مئوية، وفرد كمية أصغر من العينة (1.5 إلى 2 غ) كطبقة رقيقة متجانسة.',
    },
    {
      faultNameEn: 'Thermal Decomposition & Sample Charring (Mass Loss Exceeding True Moisture)',
      faultNameAr: 'التفكك الحراري وتفحم العينة العضوية وظهور فقد وزني وهمي متزايد (Thermal Decomposition)',
      rootCauseEn: 'Thermolabile active ingredient or excipient heated above its thermal decomposition point; organic matrix decomposes into gaseous CO2 and volatile amines.',
      rootCauseAr: 'تسخين مادة دوائية حساسة حرارياً فوق درجة تفككها، مما يؤدي إلى تكسر الروابط العضوية وتطاير غازات الاحتراق المستمرة بدلاً من الماء فقط.',
      analyticalImpactEn: 'Continuous mass loss never stops; drying curve fails to plateau and reports wildly inflated moisture values (e.g. 12% instead of true 1.8%).',
      analyticalImpactAr: 'عدم وصول منحنى التجفيف إلى خط استقرار ثابت، واستمرار الفقد في الوزن وظهور نسبة رطوبة هائلة كاذبة وغير منطقية.',
      correctiveActionEn: 'Determine the true thermal decomposition onset via DSC/TGA; reduce test temperature below the degradation threshold or validate vs. Karl Fischer titration.',
      correctiveActionAr: 'مراجعة ثبات المادة بالتحليل الحراري DSC/TGA، وخفض حرارة الفحص إلى ما دون نقطة التفكك، أو مقارنة الطريقة واعتماد معايرة كارل فيشر المرجعية.',
    },
    {
      faultNameEn: 'Temperature Discrepancy & Pt1000 Calibration Drift',
      faultNameAr: 'انحراف معايرة حساس الحرارة واختلاف درجة حرارة حجرة التجفيف الفعلية',
      rootCauseEn: 'Dirt or volatile film condensed onto the Pt1000 stainless steel sheath, or reflector mirror tarnished by decomposed solvent vapors.',
      rootCauseAr: 'ترسب طبقة من الأبخرة الكيميائية المتطايرة على غلاف حساس Pt1000 أو على السطح العاكس لحجرة الهالوجين، مما شوش قراءة الحرارة.',
      analyticalImpactEn: 'Actual pan temperature drifts by ±5 to 10 °C from programmed target, leading to inconsistent drying times and out-of-specification LOD batches.',
      analyticalImpactAr: 'اختلاف حرارة العينة الحقيقية عن الحرارة المبرمجة بمقدار 5 إلى 10 درجات مئوية، مما يسبب تبايناً في نتائج التشغيلات الدوائية.',
      correctiveActionEn: 'Clean Pt1000 probe with an isopropanol wipe; clean the gold reflector with ethanol; execute certified 2-point temperature calibration (100 °C / 160 °C).',
      correctiveActionAr: 'مسح حساس Pt1000 والمرآة العاكسة بقطعة قماش مبللة بالإيزوبروبانول لإزالة أي ترسبات، وإجراء معايرة حرارية بنقطتين معتمدتين (100°C و 160°C).',
    },
    {
      faultNameEn: 'Premature Auto-Switch-Off Termination of Test Cycle',
      faultNameAr: 'توقف الفحص بشكل مبكر وخاطئ قبل اكتمال تبخر كامل الرطوبة الدستورية',
      rootCauseEn: 'Switch-off criterion set too aggressively (e.g. Criterion 5: Δm < 1 mg/10 s) before bound crystallization water had time to diffuse out.',
      rootCauseAr: 'اختيار معيار إيقاف تلقائي حساس وسريع جداً (مثل معيار 5: توقف عند ثبات الوزن لـ 10 ثوانٍ فقط)، قبل أن تجد رطوبة التبلور الداخلية وقتاً كافياً للانتشار.',
      analyticalImpactEn: 'Test aborts before deep hydrate moisture is evaporated, reporting variable and falsely low water percentages.',
      analyticalImpactAr: 'إنهاء الفحص والعينة ما تزال تفقد رطوبتها ببطء، مما يعطي نتائج رطوبة ناقصة وغير متكررة بين فحص وآخر.',
      correctiveActionEn: 'Select switch-off Criterion 3 (Δm < 1 mg/50 s) or set fixed time profile (e.g., 15 minutes) validated against pharmacopeial oven reference.',
      correctiveActionAr: 'تعديل معيار الإيقاف التلقائي إلى المعيار القياسي المتوازن 3 (Δm أقل من 1 مغ خلال 50 ثانية)، أو ضبط زمن تجفيف ثابت ومطابق لنتائج فرن التجفيف.',
    },
    {
      faultNameEn: 'Halogen Lamp Ignition Failure / Error Code Err 12',
      faultNameAr: 'فشل إشعال مصباح الهالوجين وظهور رمز الخطأ Err 12',
      rootCauseEn: 'Burned-out tungsten filament after extended service lifetime (> 3,000 h), broken quartz envelope, or defective solid-state relay triac.',
      rootCauseAr: 'احتراق سلك التنجستن الداخلي لمصباح الهالوجين بعد انتهاء عمره الافتراضي، أو تلف ريليه التحكم الإلكتروني (Solid-State Triac).',
      analyticalImpactEn: 'Heating chamber fails to rise in temperature; balance displays error code and aborts the moisture measurement entirely.',
      analyticalImpactAr: 'عدم ارتفاع حرارة الحجرة نهائياً، وتوقف الجهاز وعرض رسالة خطأ، مما يعطل اختبارات الإفراج عن تشغيلات الإنتاج.',
      correctiveActionEn: 'Check lamp electrical resistance with a multimeter (healthy lamp ≈ 10–15 Ω cold); replace circular 400 W halogen module with genuine OEM part.',
      correctiveActionAr: 'فحص المقاومة الكهربائية للمصباح بالمولتميتر (المصباح السليم يعطي 10-15 أوم عند البرودة)؛ واستبدال حلقة الهالوجين 400 واط بقطعة غيار أصلية.',
    },
  ],
};

// =========================================================================
// 5. AUTOMATED GRAVIMETRIC DILUTER & POWDER/LIQUID DISPENSER (التخفيف والجرعات الوزني الآلي)
// =========================================================================
export const GENERIC_GRAVIMETRIC_DILUTER_DATA: Instrument = {
  id: 'generic_gravimetric_diluter',
  nameEn: 'Automated Gravimetric Diluter & Powder/Liquid Dispenser',
  nameAr: 'جهاز التحضير والتخفيف الوزني الآلي فائق الدقة',
  taglineEn: 'Gravimetric Solution Preparation • Dynamic Concentration Target • USP <41> / USP <1251> / ISO 8655',
  taglineAr: 'التخفيف الوزني بدلاً من الحجمي • دقة mg/g أو mg/mL آلية • مطابقة USP <41> و USP <1251> و ISO 8655',
  techniqueEn: 'Automated Gravimetric Powder & Liquid Dosing (0.01 mg / 0.1 mg)',
  techniqueAr: 'الوزن والتخفيف الوزني المؤتمت للمعايير والمحاليل الصيدلانية (0.01 – 0.1 ملليغرام)',
  descriptionEn:
    'A fully automated gravimetric sample and standard preparation platform combining a 0.01 mg–0.1 mg electromagnetic force compensation (EMFC) weighing cell with motorized rotary powder dosing cartridges and precision peristaltic/syringe solvent dispensers. Rather than relying on error-prone Class A volumetric flasks and manual meniscus reading, the system weighs the exact dispensed API powder and dynamically calculates and dispenses the exact solvent mass (compensated for temperature and density) to yield an ultra-exact target concentration (e.g., 1.0000 mg/mL) with closed-door containment for potent compounds (OEB 4/5).',
  descriptionAr:
    'منظومة تحضير وتخفيف وزني مؤتمتة بالكامل تدمج بين خلية وزن كهرومغناطيسية فائقة الدقة (0.01 – 0.1 مغ) ورأس تلقيم آلي للمساحيق (Powder Dosing Head) ومضخة صرف مذيبات فائقة الدقة. بدلاً من الاعتماد على الدوارق الحجمية التقليدية وأخطاء قراءة الهلال الزجاجي والتمدد الحراري للمذيبات، يقوم الجهاز وفق مبدأ الاستبدال الوزني للحجم (USP <1251> / USP <841>) بوزن المادة الصلبة الفعلية داخل الفيال مباشرة، ثم يحسب آلياً كتلة المذيب المطلوبة من المعادلة (m_solvent = [m_solid / C_target] × ρ_solvent(T) × Purity) ويضخها بإغلاق إلكتروني لحظي عند الكتلة المستهدفة، مما يخفض اللايقين التحليلي بأكثر من 60% ويحمي المحلل من غبار المواد الفعالة (OEB 4/5) مع توثيق فوري لملصقات الباركود.',
  workflowStepsEn: [
    'RFID Powder Cartridge & Vial Placement: Mount the sealed powder dosing head (fitted with an RFID chip storing compound ID, purity, expiry, and density) and place an empty septum vial or centrifuge tube on the EMFC weighing pan.',
    'Automated Solid Powder Micro-Dosing: The motorized auger and tapping actuator gently dispenses micro-increments of API powder down to 0.1 mg into the vessel while the internal ionizer eliminates electrostatic powder adhesion.',
    'Dynamic Concentration Recalculation: Once the true dispensed solid mass stabilizes, the terminal recalculates the exact required solvent mass based on target concentration (mg/mL), solvent density at room temperature, and potency factor.',
    'Closed-Loop Gravimetric Solvent Dispensing: The precision solvent pump dispenses rapidly at first, then transitions to micro-drop pulse mode as the balance approaches target weight, eliminating meniscus reading errors and solvent splash.',
    'Automated Labeling & 21 CFR Part 11 Audit Sign-off: A thermal barcode label is printed automatically containing actual solid weight, actual solvent mass, final concentration in mg/mL (or mg/g), expiry, and operator electronic signature.',
  ],
  workflowStepsAr: [
    'تركيب عبوة المسحوق الذكية وتثبيت الفيال: تثبيت خرطوشة المادة الصلبة المجهزة بشريحة RFID (التي تخزن اسم المادة ونقاوتها وصلاحيتها) ووضع عبوة أو فيال الاستقبال فارغاً على كفة الميزان التحليلي وتصفير الوزن تلقائياً (Tare).',
    'التلقيم الوزني الدقيق للمسحوق الصلب (0.1 – 100 mg): تتحكم الوحدة الدوارة والمطرقة الاهتزازية الدقيقة بتلقيم المادة الصلبة بتدرجات متناهية الصغر تصل إلى 0.1 مغ داخل الفيال، بالتزامن مع تفعيل المؤين لمنع تطاير أو التصاق جزيئات المسحوق بالزجاج.',
    'إعادة حساب كتلة المذيب آلياً وفق الوزن الصلب الفعلي: بمجرد استقرار قراءة وزن المسحوق الفعلي، يعيد المعالج فوراً حساب الكتلة المطلوبة من المذيب للوصول للتركيز النهائي الدقيق، مع التصحيح التلقائي لكثافة المذيب عند الحرارة الحالية ودرجة نقاوة المعيار.',
    'ضخ وتوزيع المذيب بالتحكم الوزني المغلق حتى الصفر الدقيق: تقوم مضخة المذيبات بالصرف السريع للمذيب عبر أنابيب PTFE الخاملة ثم تتباطأ تدريجياً إلى نبضات قطرية متناهية الدقة حتى الوصول التام إلى الكتلة المستهدفة دون رذاذ أو هدر.',
    'طباعة ملصق التركيز الفعلي وتوثيق سجل التدقيق: يصدر ملصق باركود فوري للعبوة يتضمن الكتلة الصلبة الفعلية، كتلة المذيب، التركيز النهائي المحقق بدقة، واسم المحلل، مع حفظ السجل غير القابل للتعديل وفق 21 CFR Part 11.',
  ],
  components: [
    {
      id: 'gd_emfc_weighing_core',
      nameEn: '0.01 mg Monolithic EMFC Weighing Cell & Draft Ring',
      nameAr: 'خلية الوزن الكهرومغناطيسية الأحادية (0.01 مغ) وحلقة التوازن',
      subtitleEn: 'Ultra-fast real-time gravimetric feedback loop with dynamic liquid-cutoff damping',
      subtitleAr: 'حساس قياس كتلي لحظي فائق الاستجابة يتحكم بإيقاف ضخ السائل والمسحوق بدقة متناهية',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'High-speed monolithic aluminum electromagnetic force compensation cell supporting 0.01 mg readability (semi-micro) up to 220 g capacity. Equipped with real-time dynamic settling filters specifically tuned to compensate for liquid droplet impact forces during gravimetric solvent dilution.',
      descriptionAr:
        'خلية قياس كتلي أحادية من سبيكة الألمنيوم الطيراني بحساسية 0.01 ملليغرام وسعة حتى 220 غرام. تتميز بمرشحات رقمية فائقة السرعة تتعقب ارتطام قطرات المذيب لحظياً وتوقف المضخة عند الكتلة المستهدفة دون تجاوز (Overshoot).',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Aircraft Aluminum MonoBloc, AISI 316L Pan & Viton Spill Barrier',
          titleAr: 'سبيكة ألمنيوم طيراني أحادية، كفة فولاذ 316L، وعازل انسكاب Viton',
          contentEn:
            'Cell Chassis: Wire-EDM machined AlZnMgCu1.5 alloy for zero thermal hysteresis. Pan & Spindle Guard: Electropolished AISI 316L stainless steel sealed with FKM (Viton) chemical-resistant bellow gasket to protect internal optics from aggressive HPLC solvent spills (ACN, THF, DMSO).',
          contentAr:
            'جسم الخلية: سبيكة ألمنيوم طيراني منحوتة كقطعة واحدة لإلغاء التخلف الميكانيكي. الكفة والمصد: فولاذ 316L مقاوم للتآكل محاط بحلقة عزل مطاطية من الفايتون (FKM) تمنع تسرب قطرات المذيبات العضوية كالأسيتونيتريل و THF إلى الدوائر الداخلية.',
        },
      ],
      specifications: [
        { keyEn: 'Readability (d)', keyAr: 'حساسية القياس', valueEn: '0.01 mg (10 µg) / 0.1 mg', valueAr: '0.01 ملليغرام (10 ميكروغرام)' },
        { keyEn: 'MinWeigh (USP <41>)', keyAr: 'أقل وزن دستوري', valueEn: '12 mg (at 0.10% uncertainty)', valueAr: '12 ملليغرام وفق معيار USP <41>' },
        { keyEn: 'Control Loop Update Rate', keyAr: 'معدل تحديث حلقة التحكم', valueEn: '200 Hz real-time closed-loop feedback', valueAr: '200 هرتز تحديث لحظي مستمر' },
        { keyEn: 'Calibration Mode', keyAr: 'معايرة الخلية', valueEn: 'Motorized internal Class E2 isoCAL', valueAr: 'معايرة داخلية مؤتمتة بأوزان E2' },
      ],
    },
    {
      id: 'gd_powder_dosing_head',
      nameEn: 'Motorized RFID Powder Dosing Head & Micro-Auger',
      nameAr: 'رأس تلقيم المساحيق الآلي المزود ببريمة دقيقة وشريحة RFID',
      subtitleEn: 'Closed powder-containment cartridge delivering 0.1 mg powder increments safely',
      subtitleAr: 'خرطوشة محكمة الإغلاق تلقّم المساحيق القياسية بدقة 0.1 مغ دون تطاير الغبار السمي',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'A removable, sealed powder cartridge coupled to a precision stepper-driven micro-auger screw and pneumatic/electromagnetic tapping mechanism inside the dosing turret. An integrated 13.56 MHz RFID tag records powder molecular weight, assay purity, expiration date, and remaining mass, preventing sample handling mix-ups.',
      descriptionAr:
        'وحدة تلقيم مغلقة قابلة للاستبدال تحتوي على بريمة حلزونية ميكروية ومحفز اهتزازي دقيق يفكك تكتلات المساحيق ويُسقطها بدقة 0.1 مغ داخل قمع التوجيه فوق الفيال. تحمل كل خرطوشة شريحة RFID ذكية تحفظ نقاوة المادة القياسية وتاريخ انتهاء صلاحيتها والكمية المتبقية لمنع أي خطأ بشري أو تلوث متبادل.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Antistatic PEEK Body, Tungsten-Carbide Auger & Zirconia Valve Pin',
          titleAr: 'جسم PEEK مضاد للاستاتيكية وبريمة تنغستن كربيد وصمام زركونيا',
          contentEn:
            'Cartridge & Funnel: Carbon-filled conductive PEEK polymer (surface resistivity < 10^5 Ω·cm) preventing electrostatic bridging of micronized APIs. Auger & Sealing Cone: Mirror-finished 316L steel / Zirconia (ZrO2) ceramic tip ensuring zero metallic shedding and resistance to corrosive crystalline salts.',
          contentAr:
            'الخرطوشة والقمع: بوليمر PEEK موصل مملوء بالكربون يفرغ الشحنات الساكنة ويمنع التصاق المساحيق الناعمة بالجدار. البريمة ورأس الإغلاق: فولاذ 316L فائق الصقل مع صمام خزفي من الزركونيا لضمان عدم تلوث المادة الدوائية بأي شوائب معدنية.',
        },
      ],
      specifications: [
        { keyEn: 'Minimum Solid Dose', keyAr: 'أقل جرعة مسحوق آلية', valueEn: '0.1 mg to 5000 mg automated dispensing', valueAr: 'من 0.1 مغ حتى 5000 مغ تلقيم آلي' },
        { keyEn: 'Dosing Accuracy', keyAr: 'دقة الجرعة الصلبة', valueEn: '± 0.15 mg (for target 5 mg dose)', valueAr: '± 0.15 ملليغرام لجرعة هدف 5 مغ' },
        { keyEn: 'Containment Rating', keyAr: 'تصنيف الاحتواء الصحي', valueEn: 'OEB 4 / OEB 5 (< 1 µg/m³ airborne API)', valueAr: 'تصنيف عزل OEB 4/5 للمواد شديدة الفعالية' },
        { keyEn: 'Cartridge Memory', keyAr: 'ذاكرة الخرطوشة', valueEn: 'Integrated contactless RFID read/write tag', valueAr: 'شريحة RFID لاسلكية لتوثيق البيانات' },
      ],
    },
    {
      id: 'gd_solvent_pump_module',
      nameEn: 'High-Precision Liquid Dispensing Pump & PTFE Fluid Path',
      nameAr: 'وحدة مضخة صرف المذيبات الدقيقة ومسار السوائل الخامل PTFE',
      subtitleEn: 'Dual-speed gravimetric liquid dosing with anti-drip sapphire/PTFE nozzle',
      subtitleAr: 'ضخ مذيبات ثنائي السرعة يتبدل للتقطير الميكروي مع فوهة مانعة للتنقيط',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'An external dual-mode solvent dispensing pump connected to glass HPLC reagent bottles. It pumps bulk solvent up to 120 mL/min and smoothly steps down to single 5 µL micro-pulses as the balance reaches within 50 mg of the calculated target mass. Features an active suck-back anti-drip PTFE nozzle suspended over the weighing pan without touching it.',
      descriptionAr:
        'وحدة ضخ عالية الدقة تسحب المذيبات العضوية أو المحاليل المنظمة من قوارير المختبر، وتضخ بسرعة عالية حتى 120 مل/دقيقة لتعبئة الحجم الأكبر، ثم تتحول آلياً إلى وضع التقطير النبضي الميكروي (5 ميكرولتر/نبضة) عند الاقتراب من الوزن الهدف. مزودة بفوهة سحب ارتدادي نشط تمنع سقوط أي قطرة زائدة بعد التوقف.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Virgin PTFE Tubing, Chemraz Seals & Sapphire Ball Check Valves',
          titleAr: 'أنابيب PTFE نقي، حشوات Chemraz، وصمامات ياقوتية (Sapphire)',
          contentEn:
            'Wetted Path: Pure virgin Polytetrafluoroethylene (PTFE) tubing, perfluoroelastomer (FFKM/Chemraz) piston seals, and synthetic sapphire/ruby ball check valves. Completely inert to ACN, MeOH, THF, HCl, and NaOH with zero leachable plasticizers.',
          contentAr:
            'المسار الملامس للسائل: أنابيب PTFE بكر، وحلقات إحكام بيرفلوروإلاستومر (FFKM)، وصمامات كروية من الياقوت الصناعي. مسار خامل كيميائياً بنسبة 100% أمام جميع المذيبات الكروماتوغرافية والأحماض دون تحرير أي ملدنات (Leachables).',
        },
      ],
      specifications: [
        { keyEn: 'Liquid Dispense Range', keyAr: 'مجال الصرف السائل', valueEn: '0.1 mL to 5,000 mL (Gravimetric control)', valueAr: 'من 0.1 مل حتى 5,000 مل بتحكم وزني' },
        { keyEn: 'Gravimetric Dilution Accuracy', keyAr: 'دقة التركيز النهائي المحقق', valueEn: '< 0.05% concentration deviation (USP <1251>)', valueAr: 'انحراف تركيز أقل من 0.05%' },
        { keyEn: 'Droplet Resolution', keyAr: 'دقة القطرة النهائية', valueEn: '5 µL micro-step pulse termination', valueAr: '5 ميكرولتر لإنهاء الجرعة بدقة' },
        { keyEn: 'Cross-Contamination', keyAr: 'منع التلوث المتبادل', valueEn: 'Non-contact overhead dispensing + purge line', valueAr: 'صرف علوي بدون تلامس مع دورة غسيل آلية' },
      ],
    },
    {
      id: 'gd_ionizer_ring',
      nameEn: 'Circular Bipolar Deionizer Ring & Airflow Draft Dome',
      nameAr: 'حلقة التأيين الثنائية وحجرة الحماية المزدوجة من التيارات والغبار',
      subtitleEn: 'Neutralizes triboelectric powder charges inside the dosing chamber (< 1.5 s)',
      subtitleAr: 'تفريغ فوري لشحنات المساحيق الاحتكاكية وحماية جوهرية لعينات المعايير',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'Encircling the weighing vessel inside a sealed chemically resistant glass draft shield is a multi-emitter bipolar corona ionizer ring. High-voltage alternating pulses ionize surrounding nitrogen/air to neutralize static forces built up during rotary auger grinding, ensuring 100% of powder drops cleanly into the neck of volumetric or autosampler vials.',
      descriptionAr:
        'تحيط بعبوة الاستقبال داخل حجرة الوزن الزجاجية المغلقة حلقة مؤين ثنائية القطب متعددة الإبر. تطلق الحلقة أيونات موجبة وسالبة متناوبة تعادل الشحنات المتولدة عن احتكاك المسحوق بالبريمة فور سقوطه، مما يمنع التصاق البودرة على جدران الفيال أو تطايرها خارج الكفة، بينما تمنع الحجرة الزجاجية تسرب الأبخرة والغبار.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Tungsten Emitter Pins, Conductive ITO Glass & Anodized Shielding',
          titleAr: 'إبر تنغستن خالصة وزجاج ITO موصل مطلي ومعدن مؤكسد',
          contentEn:
            'Ionizer Needles: Pure Tungsten-Thorium sharpened micro-pins resistant to ozone-induced oxidation. Chamber Glass: Clear borosilicate glass panes coated with conductive Indium Tin Oxide (ITO) grounded to chassis earth.',
          contentAr:
            'أقطاب التفريغ: إبر دقيقة من التنغستن النقي المقاوم للأكسدة بالأوزون. ألواح الحجرة: زجاج بوروسيليكات مطلي بطبقة ITO موصلة ومؤرضة لتبديد المجالات الكهروستاتيكية.',
        },
      ],
      specifications: [
        { keyEn: 'Static Decay Time', keyAr: 'زمن تبديد الشحنة الساكنة', valueEn: '< 1.5 seconds (10 kV to 0 V)', valueAr: 'أقل من 1.5 ثانية' },
        { keyEn: 'Ozone Emission', keyAr: 'انبعاث الأوزون', valueEn: '< 0.01 ppm balanced AC corona', valueAr: 'أقل من 0.01 جزء بالمليون (آمن مخبرياً)' },
        { keyEn: 'Door Operation', keyAr: 'تشغيل الأبواب', valueEn: 'Motorized hands-free automatic safety glass shield', valueAr: 'أبواب زجاجية آلية الفتح بدون لمس' },
      ],
    },
    {
      id: 'gd_concentration_controller',
      nameEn: 'Gravimetric Formulation Terminal & Barcode Engine',
      nameAr: 'وحدة التحكم بحساب التركيز ومحرك طباعة الباركود',
      subtitleEn: 'Real-time buoyancy, purity & density compensation with 21 CFR Part 11 logs',
      subtitleAr: 'حساب فوري للتراكيز مع تعويض النقاوة وكثافة المذيب والتوثيق الإلكتروني',
      roleType: 'optional_config',
      visualKey: 'detector',
      descriptionEn:
        'The touchscreen computational console automates all dilution mathematics: applying Reference Standard assay purity (e.g., 99.4%), salt-to-base conversion factor, air buoyancy correction (based on integrated T/P/RH sensors), and temperature-adjusted solvent density tables. Automatically prints GLP barcode labels upon dispense completion.',
      descriptionAr:
        'وحدة المعالجة اللمسية التي تدير كامل الحسابات المخبرية للتحضير الوزني؛ حيث تطبق آلياً عامل نقاوة المادة المرجعية (Assay %)، ومعامل الملح للقاعدة (Salt/Base Factor)، وتصحيح الطفو الهوائي، وكثافة المذيب تبعاً لحرارة الغرفة. تطبع مباشرة ملصق تعريف بالتركيز الفعلي الدقيق للفيال.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Tempered Gorilla Glass Touch Screen & Sealed Aluminum Bezel',
          titleAr: 'شاشة زجاجية مقساة مقاومة للمذيبات وإطار ألمنيوم محكم',
          contentEn:
            'Console Housing: Solvent-resistant anodized aluminum bezel housing an optically bonded tempered glass touchscreen operable through double nitrile laboratory gloves.',
          contentAr:
            'واجهة التشغيل: شاشة زجاجية مقساة مقاومة للمذيبات في إطار ألمنيوم مؤكسد محكم الإغلاق يمكن تشغيلها بسلاسة عبر القفازات المخبرية المزدوجة.',
        },
      ],
      specifications: [
        { keyEn: 'Built-In Corrections', keyAr: 'التصحيحات المدمجة', valueEn: 'Purity %, Water Content %, Salt Factor, Buoyancy', valueAr: 'النقاوة، المحتوى المائي، معامل الملح، الطفو الهوائي' },
        { keyEn: 'Method Capacity', keyAr: 'الطرق المحفوظة', valueEn: 'Up to 10-step serial dilutions & multi-component cocktails', valueAr: 'تخفيفات متسلسلة حتى 10 مراحل ومزائج متعددة' },
        { keyEn: 'Data Integrity', keyAr: 'أمن البيانات', valueEn: 'FDA 21 CFR Part 11, Ethernet/LIMS XML export', valueAr: 'متوافق مع 21 CFR Part 11 وتصدير LIMS' },
      ],
    },
    {
      id: 'gd_vial_adapter_turntable',
      nameEn: 'Universal Vial/Flask Centered Holder & Thermal Transfer Printer Port',
      nameAr: 'حامل العبوات والفيالات الممركز ومنفذ طابعة الملصقات الحرارية',
      subtitleEn: 'Self-centering adapters for 1.5 mL HPLC vials to 250 mL media bottles',
      subtitleAr: 'قواعد تمركز ذاتي للفيالات الصغيرة حتى زجاجات 250 مل لتجنب الخطأ اللامركزي',
      roleType: 'optional_config',
      visualKey: 'column',
      descriptionEn:
        'A modular set of low-mass CNC-machined PEEK and aluminum adapters mounted directly over the EMFC pan center. Guarantees exact vertical alignment beneath the overhead powder nozzle and liquid tip for tiny 2 mL HPLC autosampler vials up to 250 mL volumetric replacement bottles without eccentricity corner-load errors.',
      descriptionAr:
        'مجموعة حوامل تثبيت خفيفة الوزن من الألمنيوم المؤكسد و PEEK تتمركز تلقائياً على مركز كفة الميزان؛ تضمن اصطفاف عنق الفيال الدقيق (من فيال HPLC سعة 2 مل إلى زجاجات 250 مل) مباشرة تحت فوهة سقوط المسحوق وفوهة ضخ المذيب، مما يلغي أخطاء السقوط اللامركزي.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Hard-Anodized 6061 Aluminum & ESD-Safe PEEK Nesting Rings',
          titleAr: 'ألمنيوم 6061 مؤكسد صلب وحلقات تثبيت من PEEK المانع للشحنات',
          contentEn:
            'Adapters: Precision-turned lightweight anodized 6061-T6 aluminum minimizing dead-load tare weight paired with ESD-safe PEEK inserts preventing glass vial scratching.',
          contentAr:
            'الحوامل: ألمنيوم طيراني خفيف الوزن مؤكسد لتقليل وزن التصفير الميت (Dead Tare)، مزود بحلقات داخلية من PEEK لحماية زجاج الفيالات من الخدش والشحنات.',
        },
      ],
      specifications: [
        { keyEn: 'Vessel Compatibility', keyAr: 'الأوعية المدعومة', valueEn: '2 mL HPLC vials, 10–50 mL tubes, 100–250 mL flasks', valueAr: 'فيالات 2 مل، أنابيب 10-50 مل، زجاجات حتى 250 مل' },
        { keyEn: 'Alignment Tolerance', keyAr: 'دقة التمركز المحوري', valueEn: '< ±0.25 mm beneath dosing nozzle orifice', valueAr: 'أقل من ±0.25 مم تحت محور التلقيم' },
        { keyEn: 'Eccentricity Impact', keyAr: 'التحميل اللامركزي', valueEn: 'Eliminated via geometric center-lock pins', valueAr: 'ملغى تماماً بفضل أوتاد التمركز الهندسي' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_gd_cell', x: 0.50, y: 0.62, componentId: 'gd_emfc_weighing_core', labelEn: '0.01 mg EMFC Cell', labelAr: 'خلية الوزن 0.01 مغ', roleType: 'core' },
    { id: 'hs_gd_powder', x: 0.50, y: 0.22, componentId: 'gd_powder_dosing_head', labelEn: 'RFID Powder Head', labelAr: 'رأس تلقيم المساحيق', roleType: 'core' },
    { id: 'hs_gd_pump', x: 0.80, y: 0.50, componentId: 'gd_solvent_pump_module', labelEn: 'Liquid Dosing Pump', labelAr: 'مضخة المذيبات الدقيقة', roleType: 'core' },
    { id: 'hs_gd_ionizer', x: 0.25, y: 0.38, componentId: 'gd_ionizer_ring', labelEn: 'Bipolar Ionizer', labelAr: 'حلقة التأيين الثنائية', roleType: 'core' },
    { id: 'hs_gd_term', x: 0.50, y: 0.84, componentId: 'gd_concentration_controller', labelEn: 'Formulation Terminal', labelAr: 'وحدة حساب التركيز', roleType: 'optional_config' },
    { id: 'hs_gd_adapter', x: 0.50, y: 0.46, componentId: 'gd_vial_adapter_turntable', labelEn: 'Centered Vial Holder', labelAr: 'حامل الفيال الممركز', roleType: 'optional_config' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Target Solid Dose Exceeded (Powder Overshoot / Avalanche Clump)',
      faultNameAr: 'تجاوز الجرعة الصلبة المستهدفة بسبب تساقط تكتلات المسحوق (Powder Overshoot)',
      rootCauseEn: 'Hygroscopic or sticky API formed moisture bridges inside the cartridge or tapping frequency set too aggressive at fine-dosing end.',
      rootCauseAr: 'امتصاص المادة الصلبة للرطوبة وتكتلها داخل خرطوشة البريمة، أو ضبط شدة النقر الاهتزازي على درجة عالية أثناء مرحلة الإغلاق الدقيق.',
      analyticalImpactEn: 'Higher solid mass triggers dynamic recalculation of extra solvent volume, potentially overflowing a small 2 mL HPLC autosampler vial.',
      analyticalImpactAr: 'ازدياد وزن المسحوق يفرض ضخ كمية أكبر من المذيب للحفاظ على التركيز الهدف، مما قد يفيض عن سعة فيال HPLC الصغير (2 مل).',
      correctiveActionEn: 'Store cartridges in a silica-gel desiccator; reduce tapping amplitude to Level 2 (Gentle) and select "Target Concentration Re-calc" mode for larger vials.',
      correctiveActionAr: 'حفظ خراطيش المساحيق داخل مجفف زجاجي، وخفض شدة طرق البريمة للمستوى اللطيف، مع ترك هامش أمان 20% في حجم الفيال لاستيعاب التصحيح الآلي.',
    },
    {
      faultNameEn: 'Air Bubbles in PTFE Liquid Line Causing Spitting & Weight Fluctuation',
      faultNameAr: 'وجود فقاعات هواء في أنبوب المذيب يؤدي إلى رش قطرات متقطعة وتذبذب القراءة',
      rootCauseEn: 'Incomplete pump priming after switching between high-vapor-pressure solvents (e.g., dichloromethane or pentane) or loose tubing ferrule.',
      rootCauseAr: 'عدم تفريغ الهواء (Purging) بالكامل عند تبديل المذيبات عالية التطاير، أو ارتخاء صامولة التثبيت الطرفية للأنبوب.',
      analyticalImpactEn: 'Droplet bursts disturb the sensitive 0.01 mg load cell and exceed solvent tolerance limit (> 0.1%).',
      analyticalImpactAr: 'اندفاع فقاعات مع السائل يحدث رذاذاً يخل باستقرار الخلية الوزنية ويتجاوز حدود التفاوت المسموحة في دقة التركيز.',
      correctiveActionEn: 'Run a 30-second "Prime & Purge" cycle into the waste beaker; tighten PEEK flangeless fittings finger-tight; inspect suction filter frit for blockage.',
      correctiveActionAr: 'تنفيذ دورة تفريغ هواء (Prime & Purge) لمدة 30 ثانية في كوب التصريف، وإحكام ربط وصلات PEEK، وفحص مرشح السحب في زجاجة المذيب.',
    },
    {
      faultNameEn: 'Powder Clinging to Vial Neck Above Meniscus (Incomplete Dissolution)',
      faultNameAr: 'التصاق ذرات المسحوق على عنق الفيال الزجاجي وعدم ذوبانها بالكامل',
      rootCauseEn: 'Ionizer turned off or needle fouled, allowing electrostatic repulsion to push micronized powder particles onto upper dry vial walls.',
      rootCauseAr: 'توقف مؤين التفريغ الكهربائي أو اتساخ إبَره، مما يجعل الشحنات الساكنة تدفع المسحوق الناعم للالتصاق بأعلى عنق الفيال الجاف.',
      analyticalImpactEn: 'Powder fails to dissolve into the dispensed solvent at the bottom of the vial, causing artificially low assay potency (~96% instead of 100%).',
      analyticalImpactAr: 'بقاء جزء من المادة الفعالة عالقاً فوق سطح المذيب وعدم ذوبانه، مما يعطي نتائج تركيز منخفضة ومضللة عند التحليل على HPLC.',
      correctiveActionEn: 'Activate Bipolar Ionizer 5 seconds before dosing; clean tungsten needles with ethanol swab; use "Wall-Rinse Liquid Jet" option during solvent dispensing.',
      correctiveActionAr: 'تفعيل المؤين قبل التلقيم بـ 5 ثوانٍ، تنظيف إبر المؤين بالإيثانول، واستخدام خيار غسيل جدار الفيال الداخلي بالمذيب أثناء الصرف.',
    },
    {
      faultNameEn: 'Incorrect Concentration Due to Uncompensated Solvent Density Change',
      faultNameAr: 'خطأ منهجي في حساب التركيز الحجمي (mg/mL) بسبب عدم تحديث كثافة المذيب بالحرارة',
      rootCauseEn: 'Operator selected water density (1.000 g/mL) while actually dispensing pure acetonitrile (0.786 g/mL at 20 °C) or lab temperature drifted by 4 °C.',
      rootCauseAr: 'اختيار المذيب الخطأ في قائمة الجهاز (تطبيق كثافة الماء 1.000 بدلاً من الأسيتونيتريل 0.786)، أو تغير حرارة المختبر دون تفعيل جدول التعويض.',
      analyticalImpactEn: 'Systematic 21% concentration error across every standard in the analytical sequence, invalidating the entire HPLC calibration curve.',
      analyticalImpactAr: 'انحراف منهجي هائل في التركيز يصل إلى 21% إذا استُخدم معامل كثافة خاطئ، مما يفشل منحنى المعايرة التحليلي بالكامل.',
      correctiveActionEn: 'Verify the linked RFID solvent bottle profile matches the physical solvent; enable automatic temperature-compensated density calculation (ASTM D4052 table).',
      correctiveActionAr: 'التحقق الإلزامي من مطابقة بطاقة المذيب على زجاجة الصرف للبرنامج، وتفعيل التعويض الآلي لكثافة المذيب وفق درجة حرارة المختبر اللحظية.',
    },
    {
      faultNameEn: 'Slow / Timeout Stabilization During Liquid Dispense Approach',
      faultNameAr: 'تأخر استقرار قراءة الميزان أو توقفه بانتظار الثبات أثناء ضخ المذيب',
      rootCauseEn: 'Solvent evaporation from an open volatile vial (acetone/hexane) continuously decreases mass faster than the fine-settling stability band.',
      rootCauseAr: 'تبخر المذيبات سريعة التطاير (مثل الأسيتون أو الهكسان) من فوهة الفيال المفتوحة بمعدل ينافس حساسية الميزان ويمنع تحقق شرط الاستقرار الرقمي.',
      analyticalImpactEn: 'System stalls in infinite "Settling..." loop until timeout error aborts the automated preparation batch.',
      analyticalImpactAr: 'دخول الميزان في حالة انتظار استقرار لا نهائية بسبب التبخر المستمر ثم توقف الدفعة بظهور رسالة Timeout.',
      correctiveActionEn: 'Dispense through a pierced PTFE/silicone septa cap using a narrow liquid needle tip, and enable "Volatile Solvent Stability Band" in method settings.',
      correctiveActionAr: 'تنفيذ الصرف عبر ثقب دقيق في غطاء سيليكوني/PTFE مثقب (Septum) لتقليل مساحة التبخر، وتفعيل وضع المذيبات المتطايرة في إعدادات الطريقة.',
    },
  ],
};

// =========================================================================
// 6. OIML E1/E2 & ASTM CLASS 1 REFERENCE CALIBRATION WEIGHT SET (طقم كتل المعايرة المرجعية)
// =========================================================================
export const GENERIC_CALIBRATION_WEIGHTS_DATA: Instrument = {
  id: 'generic_calibration_weights',
  nameEn: 'OIML E1/E2 & ASTM Class 1 Reference Calibration Weight Set & Metrology Kit',
  nameAr: 'طقم كتل المعايرة المرجعية الخارجية الدستورية (OIML E1/E2)',
  taglineEn: 'Primary Mass Metrology Standards • Density 8000 kg/m³ • USP <41> / OIML R111-1 / ASTM E617',
  taglineAr: 'معايير الكتلة الأولية • فولاذ أوستنيتي غير ممغنط (8000 kg/m³) • مطابقة USP <41> و OIML R111-1',
  techniqueEn: 'Primary Gravimetric Mass Metrology & Buoyancy Verification (1 mg – 200 g)',
  techniqueAr: 'القياس العياري الأولي للكتل والتحقق اليومي من دقة وخطية ولا-مركزية الموازين',
  descriptionEn:
    'Traceable primary reference standard mass kit manufactured from single-piece vacuum-melted non-magnetic austenitic stainless steel (density ρ = 7950–8050 kg/m³, magnetic susceptibility χ < 0.005) calibrated against national SI kilogram prototypes (PTB/NIST/ISO 17025). Comprising cylindrical knob weights (1 g to 200 g) and bent wire/polygonal sheet fractional milligram weights (1 mg to 500 mg), housed in an airtight metrology box complete with carbon/agate-tipped forceps, lint-free cotton handling gloves, and an air-buoyancy environmental barometer module for daily USP <41> repeatability, sensitivity, and corner-load verification.',
  descriptionAr:
    'طقم الكتل العيارية المرجعية المعتمدة والمُعايرة بسلسلة قياس متصلة إلى المعهد الوطني للمعايير (SI/NIST/DAkkS). تُصنع الكتل الغرامية (1 غ إلى 200 غ) من قطعة واحدة صلبة من الفولاذ الأوستنيتي غير القابل للتمغنط بكثافة اصطلاحية مضبوطة تماماً عند 8000 kg/m³ ونفاذية مغناطيسية بالغة الانخفاض (χ < 0.005) لمنع تأثرها بمغناطيس خلية EMFC، وتُصقل كالمرآة لمنع امتزاز الرطوبة؛ بينما تُصنع الكتل الكسرية الملليغرامية (1 مغ إلى 500 مغ) من سبائك النيكل كروم والألمنيوم. يُحفظ الطقم داخل صندوق ميتورولوجي محكم الإغلاق مع ملقط برأس PTFE/كربوني، وقفازات قطنية، وشهادة معايرة ISO 17025 ووحدة رصد جوي لحساب دافعة الطفو الهوائي (Air Buoyancy) وتنفيذ فحوصات التكرارية والخطية الدستورية.',
  workflowStepsEn: [
    'Thermal Equilibration & Environmental Verification: Allow the sealed metrology weight box to equilibrate in the balance room for at least 4–24 hours (for E1 class) until the weights match ambient temperature (ΔT < 0.5 °C) and record T, RH%, and barometric pressure.',
    'Non-Contact Lifting Using Forceps & Gloves: Never touch OIML E1/E2 weights with bare fingers (skin oils add 20–80 µg mass and cause corrosion). Lift weights strictly using dedicated carbon/PTFE/agate-tipped forceps or clean lint-free gloves.',
    'USP <41> Repeatability & MinWeigh Verification (10 Readings): Place a test weight ≤ 5% of balance capacity (e.g., 10 g or 100 mg) onto the exact pan center 10 consecutive times, zeroing between drops, to calculate standard deviation (s) and verify 2s/m ≤ 0.10%.',
    'Accuracy (Sensitivity) & Linearity Span Verification: Weigh nominal reference masses at the upper span (e.g., 100 g + 200 g, or 5% and 100% capacity) verifying deviation from the ISO 17025 certified conventional mass value remains within ±0.05%.',
    'Eccentricity (Corner-Load) Off-Center Test: Place a weight (~1/3 of max capacity, e.g., 100 g) at the center and four quadrants (front, back, left, right) per OIML R76 / USP <1251> to verify parallel-guide lever alignment.',
  ],
  workflowStepsAr: [
    'التوازن الحراري للكتل ورصد الضغط والرطوبة الجوية: ترك صندوق الكتل العيارية داخل غرفة الموازين لفترة تتراوح بين 4 إلى 24 ساعة قبل المعايرة لتحقيق التوازن الحراري التام (ΔT أقل من 0.5 °C) ومنع تيارات الحمل الحراري الصاعدة فوق الكفة.',
    'حمل الكتل بالملقط غير المغناطيسي أو القفازات القطنية فقط: يُمنع منعاً باتاً لمس الكتل العيارية بالأصابع العارية لأن بصمات اليد وزيوت الجلد تضيف 20–80 ميكروغراماً وتُسبب التآكل؛ تُحمل الكتل حصراً بملقط PTFE/كربوني الرأس أو قفازات قطنية خالية من الوبر.',
    'اختبار التكرارية وتحديد أقل وزن دستوري (10 قراءات متتالية): وضع كتلة عيارية صغيرة (لا تتجاوز 5% من سعة الميزان مثل 10 غ أو 100 مغ) على مركز الكفة 10 مرات متتالية مع التصفير بين كل مرة لحساب الانحراف المعياري s والتحقق من استيفاء شرط USP <41> أن يكون (2000 × s ≤ العينة).',
    'اختبار الدقة (الحساسية) والخطية عبر مجال الميزان الكامل: وزن الكتل المرجعية عند نقاط متعددة من مجال الميزان (مثل 5% و 50% و 100% من السعة القصوى) للتأكد من أن الانحراف المنهجي لا يتجاوز ±0.05% من القيمة الشهادية المعتمدة.',
    'اختبار التحميل اللامركزي على أرباع الكفة (Eccentricity Test): وضع كتلة تساوي ثلث السعة القصوى للميزان تقريباً في المركز ثم في الأرباع الأربعة (أمام، خلف، يمين، يسار) للتحقق من سلامة نوابض التوجيه المتوازية للخلية الوزنية.',
  ],
  components: [
    {
      id: 'cw_e1_knob_weights',
      nameEn: 'OIML E1/E2 Monolithic Cylindrical Knob Weights (1 g – 200 g)',
      nameAr: 'الكتل الأسطوانية العيارية المصمتة ذات المقبض (1 غ – 200 غ)',
      subtitleEn: 'Mirror-polished single-piece non-magnetic austenitic steel (ρ = 8000 ± 30 kg/m³)',
      subtitleAr: 'كتل مخرطة من قطعة واحدة صلبة مصقولة كالمرآة ومضبوطة الكثافة والمغناطيسية',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'Precision CNC-turned and electrolytically mirror-polished cylindrical mass standards ranging from 1 g to 200 g (1-2-2-5 OIML sequence). Unlike lower F1/M1 classes that feature threaded adjustment cavities, Class E1/E2 weights are solid monolithic cylinders with no hollow cavity, eliminating trapped-gas drift and wear contamination. Laser-engraved micro-denomination markings on the top shoulder allow effortless identification.',
      descriptionAr:
        'مجموعة كتل أسطوانية قياسية متدرجة وفق السلسلة الدولية (1-2-2-5) من 1 غرام إلى 200 غرام. تتميز كتل الرتبة E1/E2 بأنها مصمتة تماماً من قطعة معدنية واحدة دون أي تجويف تعديل ملولب (Adjustment Cavity) لمنع تغير الكتلة بتسرب الغازات أو الغبار، ومصقولة إلكتروليتياً لدرجة انعكاس المرآة (Rz < 0.1 µm) لمنع التصاق بخار الماء الجوي.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Vacuum-Melted Austenitic Stainless Steel (X2CrNiMoN17-13 / 1.4404+)',
          titleAr: 'فولاذ أوستنيتي مصهور بالتفريغ عالي النقاوة خالٍ من المغناطيسية',
          contentEn:
            'Alloy: Special vacuum-arc remelted (VAR) non-magnetic austenitic stainless steel adjusted to exact reference density ρ = 7950–8050 kg/m³ with magnetic susceptibility χ < 0.005 (E1) / < 0.02 (E2) to guarantee zero attraction to balance magnets.',
          contentAr:
            'السبيكة: فولاذ مقاوم للصدأ أوستنيتي نقي معاد صهره بالتفريغ بكثافة مضبوطة بدقة عند 8000 kg/m³ ونفاذية مغناطيسية أقل من 0.005؛ وذلك لأن الكتل العادية تتأثر بالمجال المغناطيسي للملف الكهرومغناطيسي داخل الميزان فتُظهر وزناً زائفاً.',
        },
      ],
      specifications: [
        { keyEn: 'Accuracy Class & Standard', keyAr: 'رتبة الدقة والمرجع', valueEn: 'OIML R111-1 Class E1 / E2 & ASTM E617 Class 1', valueAr: 'رتبة E1 / E2 حسب OIML R111-1 و ASTM Class 1' },
        { keyEn: 'Nominal Mass Sequence', keyAr: 'تسلسل الكتل الغرامية', valueEn: '1g, 2g, 2g*, 5g, 10g, 20g, 20g*, 50g, 100g, 200g', valueAr: 'سلسلة (1-2-2*-5) من 1 غرام حتى 200 غرام' },
        { keyEn: 'Surface Roughness (Rz)', keyAr: 'خشونة السطح القصوى', valueEn: 'Mirror polished Rz ≤ 0.5 µm (E1) / ≤ 1.0 µm (E2)', valueAr: 'صقل مرآتي فائق (Rz ≤ 0.5 ميكرومتر)' },
        { keyEn: 'Max Permissible Error (100 g)', keyAr: 'أقصى خطأ مسموح (كتلة 100 غ)', valueEn: '± 0.05 mg (E1) / ± 0.16 mg (E2)', valueAr: '± 0.05 مغ لـ E1 و ± 0.16 مغ لـ E2' },
      ],
    },
    {
      id: 'cw_fractional_wire_weights',
      nameEn: 'Milligram Fractional Wire & Leaf Reference Weights (1 mg – 500 mg)',
      nameAr: 'الكتل الكسرية الملليغرامية السلكية والصفيحية (1 مغ – 500 مغ)',
      subtitleEn: 'Polygonal and bent wire micro-masses for microbalance sensitivity & USP <41> testing',
      subtitleAr: 'أوزان ميكروية سلكية ومضلعة لاختبار حساسية موازين الميكرو وتحديد أقل وزن',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A delicate micro-metrology sub-tray housing weights from 1 mg up to 500 mg beneath an individual protective glass slide. Per OIML R111-1, masses are geometrically shaped into distinct polygons or bent wires (1 = triangle/straight bar, 2 = square/2-bend, 5 = pentagon/hook) so analysts verify value instantaneously without engraving wear that alters mass.',
      descriptionAr:
        'مجموعة الأوزان الكسرية متناهية الصغر (من 1 مغ إلى 500 مغ) المحفوظة في حاضنة مغلقة بشريحة زجاجية خاصة. تُشكل الأوزان هندسياً وفق معيار OIML بأشكال مضلعة أو أسلاك مثنية مميزة (الشكل المثلث يمثل 1، والمربع يمثل 2، والمخمس يمثل 5) لتجنب الحفر على السطح الذي قد يغير وزن الكتلة في فئة الميكروغرام.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Nickel-Chromium (NiCr 80/20), Platinum-Iridium & High-Purity Aluminum',
          titleAr: 'سبيكة نيكل-كروم (NiCr)، بلاتين، وألمنيوم عالي النقاوة',
          contentEn:
            '5 mg–500 mg: Corrosion-proof German Silver / Nickel-Chromium alloy (ρ ≈ 8400 kg/m³) or Stainless Steel sheet. 1 mg–2 mg: Anodized high-purity Aluminum (ρ ≈ 2700 kg/m³) providing larger physical volume so 1 mg weights remain easily graspable with micro-forceps.',
          contentAr:
            'كتل 5–500 مغ: سبيكة نيكل كروم (NiCr) مقاومة للأكسدة والتآكل. كتل 1–2 مغ: ألمنيوم عالي النقاوة منخفض الكثافة ليمنح الكتلة حجماً فيزيائياً أكبر يسهل التقاطه بالملقط دون انزلاق أو طيران.',
        },
      ],
      specifications: [
        { keyEn: 'Fractional Sequence', keyAr: 'تسلسل الكتل الميكروية', valueEn: '1mg, 2mg, 2mg*, 5mg, 10mg, 20mg, 20mg*, 50mg, 100mg, 200mg, 200mg*, 500mg', valueAr: 'من 1 ملليغرام إلى 500 ملليغرام (سلسلة 1-2-2-5)' },
        { keyEn: 'Max Permissible Error (10 mg)', keyAr: 'أقصى خطأ مسموح (10 مغ)', valueEn: '± 0.003 mg (E1) / ± 0.008 mg (E2)', valueAr: '± 0.003 مغ (3 ميكروغرام) لـ E1' },
        { keyEn: 'Shape Encoding', keyAr: 'الترميز الهندسي للأوزان', valueEn: 'OIML polygonal plates & bent-wire profile', valueAr: 'صفائح مضلعة / أسلاك مثنية لتفادي الحفر الميكانيكي' },
      ],
    },
    {
      id: 'cw_metrology_case',
      nameEn: 'Cleanroom Velvet-Lined Metrological Protection Case',
      nameAr: 'الحقيبة الميتورولوجية المحكمة والمبطنة لغرف النظافة',
      subtitleEn: 'Scratch-free PTFE/velvet precision pockets isolating masses from dust & humidity',
      subtitleAr: 'تجويفات مصممة بالكمبيوتر تحمي الأوزان من الخدش والتلوث والرطوبة',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'Precision-milled protective storage enclosure featuring dust-sealing silicone lid gaskets and individual contoured inserts lined with chemically inert PTFE/lint-free suede. Isolates each reference weight from touching adjacent masses or metallic edges that could cause microscopic abrasion.',
      descriptionAr:
        'صندوق حفظ هندسي محكم الإغلاق مبطن بمخمل تقني خالٍ من الوبر أو حشوات PTFE المخرطة بالليزر؛ يعزل كل كتلة داخل تجويف مستقل مخصص لحجمها لمنع احتكاك الأسطح المصقولة ببعضها البعض، ويحميها بحاشية سيليكونية مانعة لتسلل الغبار.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Anodized Aluminum Case / Polycarbonate Tray & Non-Outgassing PTFE Pockets',
          titleAr: 'هيكل ألمنيوم مؤكسد / صينية بولي كربونات وحشوات PTFE غير مبخرة',
          contentEn:
            'Housing: Brushed anodized aluminum (or lacquered kiln-dried mahogany for traditional metrology) lined with zero-outgassing, sulfur-free PTFE/POM polymer wells preventing tarnishing over years of storage.',
          contentAr:
            'الهيكل: ألمنيوم مؤكسد عالي الصلابة (أو خشب ماهوغاني معالج مخبرياً) مبطن بتجاويف من بوليمر POM/PTFE الخالي من الكبريت والملدنات الغازية لمنع تغير لون الكتل وتآكلها طويل الأمد.',
        },
      ],
      specifications: [
        { keyEn: 'Ingress Protection', keyAr: 'الحماية من الغبار', valueEn: 'Dust-tight silicone perimeter seal with dual latches', valueAr: 'إحكام غبار محيطي بالسيليكون مع أقفال مزدوجة' },
        { keyEn: 'Seat Cushioning', keyAr: 'مادة تبطين التجويفات', valueEn: 'Zero-outgassing PTFE / low-friction POM nests', valueAr: 'حشوات PTFE / POM غير خادشة ولا تسبب التآكل' },
        { keyEn: 'Fractional Lid', keyAr: 'حاضنة الكتل الكسرية', valueEn: 'Dedicated sliding borosilicate glass cover', valueAr: 'غطاء زجاجي منزلق مستقل للأوزان الملليغرامية' },
      ],
    },
    {
      id: 'cw_nonmagnetic_forceps',
      nameEn: 'Non-Magnetic Carbon / PTFE-Tipped Metrology Forceps & Handling Kit',
      nameAr: 'الملاقط الميتورولوجية غير الممغنطة برؤوس كربونية/PTFE وقفازات قطنية',
      subtitleEn: 'Prevents metal-on-metal micro-scratching, static charging, and fingerprint drift',
      subtitleAr: 'ملاقط مخصصة تمنع خدش الأوزان المصقولة ونقل دهون الأصابع أو الشحنات',
      roleType: 'optional_config',
      visualKey: 'injector',
      descriptionEn:
        'Specialized stainless steel tongs fitted with soft, non-scratching curved Carbon-PEEK or PTFE protective jaw sleeves for knob weights (1 g – 200 g), paired with an ultra-fine needle-nose tweezers for fractional mg weights and 100% unbleached lint-free cotton handling gloves.',
      descriptionAr:
        'ملاقط مخصصة غير مغناطيسية مزودة بأغطية فكوك منحنية من التفلون (PTFE) أو الكربون اللين للقبض على عنق الكتل الأسطوانية دون إحداث أي خدش مجهري، بالإضافة إلى ملقط دقيق لرؤوس الكتل الكسرية وزوج من القفازات القطنية الملساء الخالية من الوبر.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Non-Magnetic 316L Arms, Virgin PTFE Jaw Sleeves & 100% Cotton',
          titleAr: 'أذرع فولاذ 316L غير ممغنطة، فكوك PTFE بكر، وقطن 100%',
          contentEn:
            'Forceps Body: Austenitic 316L stainless steel coated with smooth PTFE/PEEK tips (Mohs hardness < steel) ensuring forceps yield instead of scratching the mirror-finish reference weight.',
          contentAr:
            'جسم الملقط: فولاذ 316L غير مغناطيسي مزود بأطراف مكسوة ببوليمر PTFE/PEEK ذي صلادة أقل من الفولاذ بحيث لا يخدش السطح المصقول للكتلة مهما تكرر الاستخدام.',
        },
      ],
      specifications: [
        { keyEn: 'Tip Material', keyAr: 'مادة أطراف الفكوك', valueEn: 'Curved Carbon-PEEK / Virgin PTFE sleeves', valueAr: 'أغطية PTFE / Carbon-PEEK ناعمة' },
        { keyEn: 'Magnetic Susceptibility', keyAr: 'المغناطيسية', valueEn: 'Zero residual magnetism (Austenitic Grade)', valueAr: 'معدومة التمغنط المتبقي' },
        { keyEn: 'Gloves Standard', keyAr: 'القفازات المرفقة', valueEn: '100% unbleached lint-free metrology cotton', valueAr: 'قطن ميتورولوجي خالٍ من الوبر والشمع' },
      ],
    },
    {
      id: 'cw_iso17025_certificate',
      nameEn: 'ISO/IEC 17025 Calibration Certificate & Traceability Dossier',
      nameAr: 'شهادة المعايرة المعتمدة ISO/IEC 17025 وسجل التتبع الدولي',
      subtitleEn: 'Certified conventional mass values, density, and expanded uncertainty (k=2)',
      subtitleAr: 'توثيق الكتلة الاصطلاحية الفعلية واللايقين الموسع (k=2) القابل للتتبع',
      roleType: 'optional_config',
      visualKey: 'detector',
      descriptionEn:
        'An accredited DAkkS / UKAS / NIST traceable ISO/IEC 17025 calibration certificate accompanying the weight set. Specifies the exact measured conventional mass deviation (e.g., 100.000012 g ± 0.000016 g at 95% confidence k = 2), actual alloy density, magnetic susceptibility check, and recommended annual recalibration interval.',
      descriptionAr:
        'شهادة معايرة دولية معتمدة وفق مواصفة ISO/IEC 17025 وموثقة بسلسلة تتبع متصلة إلى الكيلوغرام الدولي. تسرد الشهادة القيمة الفعلية الدقيقة للكتلة الاصطلاحية لكل قطعة (مثلاً 100.000012 g)، ومقدار اللايقين الموسع (k=2 عند ثقة 95%)، وكثافة السبيكة المقاسة واختبار الخلو من المغناطيسية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Archival Cotton-Fiber Certificate & Tamper-Evident Security Seal',
          titleAr: 'وثيقة ورقية أرشيفية مع ختم أمان ورقم تسلسلي محفور بالليزر',
          contentEn:
            'Documentation: Acid-free archival certificate cross-referenced to the laser-etched serial number on the metrology box and each primary mass above 1 g, ensuring permanent audit compliance.',
          contentAr:
            'التوثيق: شهادة أرشيفية خالية من الأحماض مطابقة للرقم التسلسلي المحفور بالليزر على الحقيبة والكتل، تضمن القبول التنظيمي الفوري في تفتيش FDA و EMA.',
        },
      ],
      specifications: [
        { keyEn: 'Accreditation Standard', keyAr: 'معيار الاعتماد', valueEn: 'ISO/IEC 17025 (DAkkS / NIST Traceable)', valueAr: 'مختبر معايرة معتمد ISO/IEC 17025' },
        { keyEn: 'Coverage Factor', keyAr: 'عامل التغطية واليقين', valueEn: 'k = 2 (95.45% confidence level)', valueAr: 'k = 2 (مستوى ثقة 95.45%)' },
        { keyEn: 'Calibration Validity', keyAr: 'دورية إعادة المعايرة', valueEn: '12 Months (or immediately after shock/drop)', valueAr: 'كل 12 شهراً أو فور تعرض الكتل لصدمة' },
      ],
    },
    {
      id: 'cw_environmental_buoyancy_monitor',
      nameEn: 'Environmental Climate & Air Buoyancy Compensation Module',
      nameAr: 'وحدة رصد الظروف الجوية وتصحيح دافعة الطفو الهوائي (Air Buoyancy)',
      subtitleEn: 'Tracks air density (ρ_air ≈ 1.2 kg/m³) via Temp, Pressure, and %RH',
      subtitleAr: 'مقياس دقيق للحرارة والضغط والرطوبة لحساب كثافة الهواء وتصحيح قوة الطفو',
      roleType: 'optional_config',
      visualKey: 'column',
      descriptionEn:
        'A NIST-calibrated compact thermo-hygro-barometer stationed alongside the calibration kit inside the balance room. Feeds exact ambient temperature (°C), barometric pressure (hPa), and relative humidity (%RH) into the CIPM-2007 air-density equation to calculate air buoyancy correction when calibrating ultra-micro balances (0.1 µg) or measuring low-density materials.',
      descriptionAr:
        'جهاز رصد بيئي معاير يوضع بجوار حقيبة الكتل لقياس درجة الحرارة والضغط الجوي (hPa) والرطوبة النسبية. تُستخدم قراءاته في معادلة CIPM-2007 لحساب كثافة الهواء الفعلية في المختبر (المثالية 1.2 kg/m³) وتصحيح خطأ دافعة أرخميدس الهوائية خاصة عند معايرة موازين الميكرو أو الكتل في المرتفعات الجبلية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'MEMS Piezoresistive Barometer, Capacitive RH & Pt100 Element',
          titleAr: 'حساس ضغط سيليكوني MEMS، حساس رطوبة سعوي، وعنصر Pt100',
          contentEn:
            'Sensors: Hermetically packaged MEMS silicon piezoresistive pressure transducer (±0.5 hPa), polymer capacitive humidity sensor, and platinum RTD Pt100 probe.',
          contentAr:
            'الحساسات: حساس ضغط جوي MEMS من السيليكون بدقة ±0.5 hPa، مع حساس رطوبة سعوي بوليمري ومسبار حرارة بلاتيني Pt100.',
        },
      ],
      specifications: [
        { keyEn: 'Temperature Accuracy', keyAr: 'دقة قياس الحرارة', valueEn: '± 0.1 °C (15–30 °C balance room zone)', valueAr: '± 0.1 درجة مئوية' },
        { keyEn: 'Barometric Accuracy', keyAr: 'دقة الضغط الجوي', valueEn: '± 0.5 hPa (for CIPM air density calc)', valueAr: '± 0.5 هكتوباسكال' },
        { keyEn: 'Humidity Accuracy', keyAr: 'دقة الرطوبة النسبية', valueEn: '± 1.5% RH (Recommended 45–60% RH)', valueAr: '± 1.5% رطوبة نسبية' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_cw_knobs', x: 0.38, y: 0.48, componentId: 'cw_e1_knob_weights', labelEn: 'E1/E2 Knob Weights', labelAr: 'الكتل الأسطوانية 1-200g', roleType: 'core' },
    { id: 'hs_cw_mg', x: 0.72, y: 0.52, componentId: 'cw_fractional_wire_weights', labelEn: 'Milligram Weights', labelAr: 'الكتل الملليغرامية 1-500mg', roleType: 'core' },
    { id: 'hs_cw_case', x: 0.50, y: 0.76, componentId: 'cw_metrology_case', labelEn: 'Metrology Case', labelAr: 'الحقيبة الميتورولوجية', roleType: 'core' },
    { id: 'hs_cw_forceps', x: 0.22, y: 0.68, componentId: 'cw_nonmagnetic_forceps', labelEn: 'PTFE Forceps & Gloves', labelAr: 'الملقط والقفازات', roleType: 'optional_config' },
    { id: 'hs_cw_cert', x: 0.50, y: 0.20, componentId: 'cw_iso17025_certificate', labelEn: 'ISO 17025 Certificate', labelAr: 'شهادة ISO 17025', roleType: 'optional_config' },
    { id: 'hs_cw_env', x: 0.80, y: 0.28, componentId: 'cw_environmental_buoyancy_monitor', labelEn: 'Air Buoyancy Module', labelAr: 'راصد الطفو الهوائي', roleType: 'optional_config' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Apparent Mass Gain Over Time Due to Fingerprint Oils & Dust Contamination',
      faultNameAr: 'زيادة ظاهرية في وزن الكتلة العيارية بسبب بصمات الأصابع أو الغبار المترسب',
      rootCauseEn: 'Analyst handled a Class E2 weight without forceps or gloves, leaving 30–100 µg of skin lipids/salts that attract ambient moisture.',
      rootCauseAr: 'إمساك الكتلة المرجعية باليد العارية أو بملقط ملوث، مما نقل دهون الجلد والأملاح الممتصة للرطوبة وأفسد دقة الميكروغرام.',
      analyticalImpactEn: 'Weight exceeds OIML E2 maximum permissible error (MPE) and induces systematic negative bias during external balance adjustment.',
      analyticalImpactAr: 'خروج الكتلة عن حدود الخطأ المسموح به، مما يجعل الميزان يُعاير بقيمة منخفضة خاطئة في كل التحاليل اللاحقة.',
      correctiveActionEn: 'Inspect under oblique light; clean strictly per OIML R111-1 Annex B (pure ethanol/distilled water vapor flush, no abrasive cloth) and send immediately for ISO 17025 recalibration.',
      correctiveActionAr: 'فحص السطح بإضاءة مائلة؛ تنظيفها وفق ملحق OIML (غسل خفيف بالإيثانول النقي دون مسح مخرش) وإرسال الطقم فوراً لإعادة المعايرة والشهادة.',
    },
    {
      faultNameEn: 'Drifting / Unstable Reading During Calibration Due to Thermal Non-Equilibration',
      faultNameAr: 'تذبذب قراءة الميزان وعدم ثباتها أثناء المعايرة بسبب عدم التوازن الحراري للكتلة',
      rootCauseEn: 'Weight case was just brought from a cold storage cabinet (16 °C) into a warm 22 °C balance room, creating downward convection air drafts around the pan.',
      rootCauseAr: 'جلب حقيبة الأوزان من خزانة باردة إلى غرفة الموازين الدافئة وبدء المعايرة فوراً، مما ولد تيارات هوائية هابطة تضغط على الكفة (أثر الحرارة).',
      analyticalImpactEn: 'A cold 100 g weight appears 0.2 to 0.6 mg heavier than its true mass, falsely failing daily USP <41> accuracy check.',
      analyticalImpactAr: 'الكتلة الأبرد من الغرفة تُظهر وزناً ظاهرياً أثقل بمقدار 0.2 إلى 0.6 مغ، مما يسبب رسوباً كاذباً في اختبار المعايرة اليومي.',
      correctiveActionEn: 'Place the open/closed metrology case inside the balance room beside the instrument for a minimum 4-hour thermal soak prior to calibration.',
      correctiveActionAr: 'إبقاء حقيبة الكتل في نفس غرفة الموازين لمدة 4 ساعات على الأقل (أو 24 ساعة لـ E1) لمعادلة حرارتها تماماً مع درجة حرارة الغرفة.',
    },
    {
      faultNameEn: 'False Mass Error Caused by Magnetized Weight or Stray Magnetic Field',
      faultNameAr: 'انحراف القراءة بسبب تمغنط الكتلة أو استخدام ملقط ممغنط قرب خلية الميزان',
      rootCauseEn: 'Low-grade steel weight or ordinary tweezers stored near magnetic stirrers acquired residual magnetism, interacting with the EMFC permanent magnet.',
      rootCauseAr: 'استخدام كتل من سبيكة رديئة أو اقتراب ملاقط ممغنطة من أجهزة التحريك المغناطيسي، فتفاعلت مغناطيسياً مع المغناطيس الدائم لخلية الميزان.',
      analyticalImpactEn: 'Reading shifts dramatically depending on where on the pan the weight sits, and flipping the weight upside-down changes the measured mass.',
      analyticalImpactAr: 'تغير القراءة بشكل كبير عند قلب الكتلة رأساً على عقب أو تغيير موضعها على الكفة.',
      correctiveActionEn: 'Perform a 180° flip test and Gaussmeter check; demagnetize using a laboratory degausser or replace with certified OIML E1/E2 austenitic steel (χ < 0.005).',
      correctiveActionAr: 'تنفيذ اختبار قلب الكتلة 180 درجة؛ وفي حال تغير القراءة يُلغى استخدامها أو تُزال مغنطتها وتُستبدل بكتل أوستنيتية معتمدة.',
    },
    {
      faultNameEn: 'High-Altitude / Low-Pressure Calibration Discrepancy (Air Buoyancy Drift)',
      faultNameAr: 'انحراف قراءة المعايرة في المختبرات المرتفعة عن سطح البحر بسبب تغير الطفو الهوائي',
      rootCauseEn: 'Calibrating an analytical balance against reference masses at high elevation (e.g., barometric pressure 850 hPa -> ρ_air ≈ 1.0 kg/m³ instead of 1.2 kg/m³) when weighing low-density aqueous solutions.',
      rootCauseAr: 'المعايرة في مدن مرتفعة ذات ضغط جوي منخفض، مما يغير قوة دفع الهواء (Buoyancy) بين الفولاذ عالي الكثافة (8000) والسوائل أو البودرة منخفضة الكثافة.',
      analyticalImpactEn: 'For 100 g of water (ρ = 1000 kg/m³) vs steel weights, uncompensated air buoyancy creates ~18 mg error per 100 g at lower air density.',
      analyticalImpactAr: 'إهمال تصحيح الطفو الهوائي عند وزن السوائل المنخفضة الكثافة قد يسبب خطأً نسبياً يصل إلى 0.018% - 0.1% في المواصفات الفائقة.',
      correctiveActionEn: 'Record actual barometric pressure, T, and %RH from the environmental module and enter sample/standard density into the balance CIPM buoyancy compensation menu.',
      correctiveActionAr: 'تسجيل الضغط الجوي والحرارة والرطوبة من وحدة الرصد وإدخالها مع كثافة العينة في برنامج الميزان لتفعيل تعويض الطفو الهوائي تلقائياً.',
    },
    {
      faultNameEn: 'Physical Dent or Scratch on Weight Base / Missing Milligram Wire Weight',
      faultNameAr: 'خدش أو انبعاج في قاعدة الكتلة العيارية بعد سقوطها أو فقدان أحد الأوزان السلكية',
      rootCauseEn: 'Forceps slipped during placement, dropping a 50 g weight onto the stainless steel pan edge or bending a delicate 2 mg aluminum wire.',
      rootCauseAr: 'انزلاق الملقط وسقوط الكتلة على حافة الكفة الصلبة، أو ثني سلك 2 مغ المصنوع من الألمنيوم الرقيق.',
      analyticalImpactEn: 'Mechanical abrasion removes metallic micrograms permanently, invalidating the ISO 17025 certificate and failing audit traceability.',
      analyticalImpactAr: 'فقدان جزء ميكروي من المعدن أو تلف الشكل يبطل صلاحية شهادة المعايرة فوراً ويُفقد الكتلة تتبعها القياسي.',
      correctiveActionEn: 'Quarantine the dropped weight immediately with an "Out of Service" red tag; never file or glue a reference weight; replace and obtain fresh ISO 17025 certification.',
      correctiveActionAr: 'عزل الكتلة الساقطة فوراً ببطاقة حمراء "خارج الخدمة"، ومنع استخدامها أو محاولة تعديلها، وطلب استبدالها ومعايرة الطقم بالكامل.',
    },
  ],
};

