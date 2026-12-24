import { Instrument } from '../types/models';

// 1. CHEMICAL FUME HOOD (خزانة سحب الأبخرة الكيميائية)
export const GENERIC_FUME_HOOD_DATA: Instrument = {
  id: 'generic_fume_hood',
  nameEn: 'Chemical Fume Hood & Solvent Exhaust Station',
  nameAr: 'خزانة سحب الأبخرة الكيميائية والمذيبات (Chemical Fume Hood)',
  techniqueEn: 'Aerodynamic Negative Pressure Containment & Face Velocity Ventilation',
  techniqueAr: 'تقنية الاحتواء بالضغط السلبي والتهوية الهوائية الموجهة للسلامة الكيميائية',
  taglineEn: 'ASHRAE 110 Certified • 0.5 m/s Face Velocity • Laminated Safety Glass Sash • Chemical-Resistant Ceramic Worktop',
  taglineAr: 'معتمدة وفق ASHRAE 110 • سرعة سحب 0.5 م/ث • زجاج أمان مصفح • سطح سيراميكي مقاوم للأحماض والمذيبات',
  descriptionEn:
    'The Laboratory Chemical Fume Hood is the primary engineering control protecting analysts from toxic vapors, chemical aerosols, volatile organic solvents, and acid fumes during sample preparation, digestion, and extraction. Engineered to comply with OSHA 1910.1450, EN 14175, and ASHRAE 110 standards, it maintains a continuous negative pressure airflow with an aerodynamic face velocity of 0.4 to 0.6 m/s across the working sash.',
  descriptionAr:
    'تُعد خزانة سحب الأبخرة الكيميائية خط الدفاع الهندسي الأول لحماية المحللين من الغازات السامة والأبخرة الحمضية والمذيبات العضوية المتطايرة أثناء تحضير العينات وهضمها واستخلاصها. صُممت وفق معايير OSHA 1910.1450 و EN 14175 و ASHRAE 110، وتعتمد على تدفق مستمر بالضغط السلبي يمنع ارتداد الأبخرة للغرفة بسرعة سحب معيارية تتراوح بين 0.4 و 0.6 م/ث عند فتحة الساش الزجاجي.',
  workflowStepsEn: [
    'Pre-Operational Safety Check: Verify the digital face velocity monitor shows green (0.50 ± 0.05 m/s) with no airflow alarm.',
    'Sash Height Positioning: Adjust the counterbalanced laminated glass sash to the operational height arrow (200–400 mm).',
    'Reagent Ingress & Positioning: Place all reagent bottles and glassware at least 15 cm (6 inches) inside the hood sash line.',
    'Snorkel & Utility Activation: Connect localized apparatus (heating baths, reflux lines) and activate spark-proof lighting.',
    'Sample Digestion & Acid Addition: Execute chemical reactions under negative draw; keep body outside the sash plane.',
    'Waste Neutralization & Sealing: Seal volatile waste containers tightly before removing them from the containment envelope.',
    'Post-Operation Purge: Lower the sash completely to minimum position; allow the hood blower to purge for 5 minutes.',
  ],
  workflowStepsAr: [
    'فحص الأمان والتهوية المسبق: التحقق من قراءة شاشة سرعة السحب الرقمية (0.50 ± 0.05 م/ث) وغياب أي إنذار بتعطل المروحة.',
    'ضبط ارتفاع الساش الزجاجي: ضبط اللوح الزجاجي المتوازن عند سهم الارتفاع التشغيلي الآمن (200 إلى 400 مم) لحماية الوجه والصدر.',
    'إدخال الكواشف وموضع العمل: وضع كافة الزجاجيات والكواشف على بعد لا يقل عن 15 سم (6 بوصات) إلى الداخل عن حافة الساش.',
    'تشغيل ملحقات الغاز والماء: توصيل خطوط التبريد والغازات الخاملة وتشغيل نظام الإنارة المانع للشرر الكهربائي.',
    'إجراء التحضير والهضم الحمضي: تنفيذ عمليات الإذابة والتسخين الكيميائي مع بقاء رأس المحلل خارج الحجرة تماماً.',
    'إحكام إغلاق المخلفات: إغلاق عبوات النفايات العضوية بإحكام قبل إخراجها من الحجرة إلى حاويات المخلفات المخصصة.',
    'التطهير الذاتي النهائي: خفض الساش إلى أدنى مستوى وترك مروحة السحب تعمل لمدة 5 دقائق لتطهير الهواء المتبقي.',
  ],
  components: [
    {
      id: 'fumehood_sash',
      nameEn: 'Counterbalanced Laminated Glass Sash',
      nameAr: 'الساش الزجاجي المنزلق المتوازن (Safety Glass Sash)',
      subtitleEn: '6 mm laminated safety glass with counterweight pulley system protecting operator',
      subtitleAr: 'لوح زجاجي مصفح 6 مم متوازن الأثقال يعمل كدرع واقٍ وموجه لتدفق الهواء',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'The sliding front sash provides a physical barrier against chemical splashes, violent reactions, and thermal bursts while defining the aerodynamic face aperture for airflow velocity control.',
      descriptionAr:
        'الواجهة الزجاجية المنزلقة الأمامية المصنوعة من زجاج الأمان المصفح والمقاوم للصدمات. تعمل كدرع فيزيائي يحمي وجه وعيني المحلل من تطاير السوائل الحارقة وتحدد مساحة الفتحة الهوائية للحفاظ على سرعة سحب ثابتة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Aerodynamic Aperture Control',
          titleAr: 'التحكم الإيروديناميكي بفتحة السحب',
          contentEn:
            'A sash raised beyond the certified stop (typically 400 mm) dramatically lowers face velocity below 0.3 m/s, causing toxic vapor roll-out into the laboratory atmosphere.',
          contentAr:
            'رفع الساش فوق الحد المسموح به يؤدي إلى هبوط حاد في سرعة السحب دون 0.3 م/ث، مما يسمح للأبخرة السامة بالهروب إلى فضاء الغرفة المخبرية.',
        },
      ],
    },
    {
      id: 'fumehood_baffles',
      nameEn: 'Rear Aerodynamic Baffle System',
      nameAr: 'حواجز توجيه وتصريف الهواء الخلفية (Rear Baffles)',
      subtitleEn: 'Multi-slot adjustable baffles creating uniform laminar draw across heavy and light vapors',
      subtitleAr: 'ألواح توجيه خلفية متعددة الفتحات تسحب الأبخرة الثقيلة من الأسفل والخفيفة من الأعلى',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'Positioned along the back wall, multi-tiered slotted baffles balance exhaust velocity. The bottom slot captures dense, heavy solvent vapors (chloroform, hexane), while the top slot evacuates heated light fumes.',
      descriptionAr:
        'ألواح توجيه مثبتة على الجدار الخلفي للخزانة، تحتوي على فتحات سفلية مخصصة لسحب الأبخرة العضوية الكثيفة والثقيلة القريبة من السطح (مثل الكلوروفورم)، وفتحات علوية لسحب الأبخرة الحارة الخفيفة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Density-Stratified Exhaust Mechanics',
          titleAr: 'ميكانيكا سحب الأبخرة حسب الكثافة',
          contentEn:
            'Adjusting baffle slots ensures turbulent dead-zones and eddy currents are eliminated within the working interior.',
          contentAr:
            'تضمن الحواجز الخلفية توزيعاً متساوياً لخطوط السحب وتمنع تشكل الدوامات الهوائية الراكدة داخل زوايا الخزانة.',
        },
      ],
    },
    {
      id: 'fumehood_airfoil',
      nameEn: 'Aerodynamic Lower Airfoil Spill-Curb',
      nameAr: 'الموجّه الهوائي السفلي وحاجز الانسكاب (Aerodynamic Airfoil)',
      subtitleEn: 'Curved stainless steel airfoil sweeping air across worktop surface to eliminate roll-out',
      subtitleAr: 'شفرة هوائية منحنية تسحب الهواء بنعومة فوق سطح العمل وتمنع الانسكابات',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'The curved airfoil at the front threshold directs a smooth continuous stream of room air across the ceramic work surface, preventing eddy turbulence under the sash even when the operator stands directly in front of the hood.',
      descriptionAr:
        'حافة معدنية مصقولة منحنية إيروديناميكياً عند المدخل السفلي، توجه تيار هواء مستمر يمسح سطح العمل لمنع الدوامات العكسية التي تنشأ عند وقوف جسم المحلل أمام الخزانة.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Spill Containment Lip',
          titleAr: 'حاجز احتواء الانسكابات الكيميائية',
          contentEn:
            'The raised lip retains up to 5 liters of accidental chemical spills from leaking onto the laboratory floor.',
          contentAr:
            'يرتفع الحاجز بمقدار 1 سم لاحتواء أي انسكاب كيميائي طارئ ومنع تسربه إلى أرضية المختبر.',
        },
      ],
    },
    {
      id: 'fumehood_monitor',
      nameEn: 'Digital Airflow & Face Velocity Monitor',
      nameAr: 'شاشة مراقبة سرعة السحب والإنذار الرقمية (Airflow Monitor)',
      subtitleEn: 'Thermal anemometer sensor monitoring face velocity in real time with audio-visual alarms',
      subtitleAr: 'مستشعر حراري يقيس سرعة تدفق الهواء بالزمن الحقيقي ويطلق إنذاراً عند هبوط الضغط',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A micro-machined thermal mass flow sensor measures continuous exhaust face velocity. Displays m/s or FPM with LED status (Green = Safe, Red = Airflow Failure) and 85 dB audible alert.',
      descriptionAr:
        'نظام رقمي دقيق مزود بحساس حراري يراقب سرعة السحب بشكل لحظي. يعرض القيمة الرقمية بدقة (م/ث) ويضيء بالأخضر عند الأمان، ويطلق إنذاراً صوتياً فورياً إذا هبطت السرعة عن 0.35 م/ث.',
      informationSections: [
        {
          id: 'troubleshooting',
          titleEn: 'Low Airflow Alarm Causes',
          titleAr: 'أسباب انطلاق إنذار هبوط السحب',
          contentEn:
            'Common causes include exhaust belt slippage, rooftop blower failure, clogged duct filters, or extreme room supply starvation.',
          contentAr:
            'تشمل أسباب الإنذار ارتخاء قشاط مروحة السحب على السطح، أو انسداد فلاتر الكربون، أو نقص تدفق الهواء القادم من نظام التكييف المركزي (HVAC).',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'spot_fh_1', x: 0.5, y: 0.35, componentId: 'fumehood_sash', labelEn: 'Safety Sash', labelAr: 'الساش الزجاجي', roleType: 'core' },
    { id: 'spot_fh_2', x: 0.5, y: 0.65, componentId: 'fumehood_baffles', labelEn: 'Rear Baffles', labelAr: 'الحواجز الخلفية', roleType: 'core' },
    { id: 'spot_fh_3', x: 0.5, y: 0.88, componentId: 'fumehood_airfoil', labelEn: 'Lower Airfoil', labelAr: 'الموجّه السفلي', roleType: 'core' },
    { id: 'spot_fh_4', x: 0.85, y: 0.45, componentId: 'fumehood_monitor', labelEn: 'Airflow Monitor', labelAr: 'مراقب سرعة السحب', roleType: 'core' },
  ],
};

// 2. REFRIGERATED CENTRIFUGE (جهاز الطرد المركزي المبرد)
export const GENERIC_CENTRIFUGE_DATA: Instrument = {
  id: 'generic_centrifuge',
  nameEn: 'High-Speed Refrigerated Laboratory Centrifuge (15,000 RPM)',
  nameAr: 'جهاز الطرد المركزي المخبري عالي السرعة المبرد (Refrigerated Centrifuge)',
  techniqueEn: 'Centrifugal Sedimentation & Relative Centrifugal Force (RCF / ×g) Separation',
  techniqueAr: 'الفصل بالترسيب النابذ وقوة الطرد المركزي النسبية (RCF) مع تثبيت حراري',
  taglineEn: '15,000 RPM (21,380 ×g) • Temp Range: -10°C to +40°C • Brushless Induction Drive • Motorized Dual Lid Lock',
  taglineAr: 'سرعة 15,000 دورة/دقيقة (21,380 ×g) • تبريد من -10°C إلى +40°C • محرك حثي مغناطيسي • إغلاق أمان كهروميكانيكي',
  descriptionEn:
    'The High-Speed Refrigerated Centrifuge is vital in chemical, biochemical, and pharmaceutical sample preparation for rapid phase separation, protein precipitation, cell debris clearing, and particulate clarification prior to HPLC, GC, and spectrophotometric injection. Featuring a CFC-free refrigeration unit, it maintains sample integrity below 4°C even at maximum centrifugal friction forces up to 21,380 ×g.',
  descriptionAr:
    'جهاز الطرد المركزي المبرد عالي السرعة أساسي في تحضير العينات الكيميائية والصيدلانية والبيوكيميائية لفصل الأطوار، وترسيب البروتينات، وتصفية الرواسب المعلقة قبل الحقن في أجهزة HPLC و GC والمطيافية. يتميز بنظام تبريد خالٍ من الكلوروفلوروكربون يحافظ على ثبات العينات الحساسة حرارياً دون 4 درجات مئوية حتى عند أقصى قوى احتكاك دورانية تصل إلى 21,380 ×g.',
  workflowStepsEn: [
    'Rotor Inspection: Verify the titanium/aluminum rotor and aerosol-tight lids are undamaged and seated properly.',
    'Symmetric Tube Balancing: Weigh opposing sample tubes with an analytical balance (mass differential < 0.05 g).',
    'Rotor Loading: Seat matched tube pairs in diametrically opposite rotor buckets to ensure dynamic balance.',
    'Lid Locking & Pre-Cooling: Engage the motorized lid latch; trigger the Pre-Cool function to reach 4°C.',
    'Parameter Programming: Set target RPM or RCF (×g), run time, and acceleration/braking profile curves.',
    'Centrifugation Cycle: Start rotation; monitor the acoustic vibration profile during the initial ramp-up phase.',
    'Supernatant Decantation: Collect clarified liquid with a micropipette without disturbing the compacted precipitate pellet.',
  ],
  workflowStepsAr: [
    'فحص الدوار والحجرات: فحص دوار الألمنيوم المعالج والأغطية المحكمة لضمان خلوها من التشققات والتآكل.',
    'الموازنة الكتلية الدقيقة للأنابيب: وزن أزواج الأنابيب المتقابلة بميزان تحليلي (فرق الكتلة يجب ألا يتجاوز 0.05 غرام).',
    'تحميل الأنابيب المتناظرة: وضع الأنابيب المتطابقة في تجاويف متقابلة قطرياً لتحقيق التوازن الديناميكي التام.',
    'إغلاق الغطاء والتبريد المسبق: إغلاق القفل الكهروميكانيكي وتشغيل ميزة التبريد المسبق للوصول لدرجة 4°C قبل الدوران.',
    'برمجة معايير الطرد: تحديد السرعة (RPM) وقوة الطرد (×g) وزمن الدوران ومنحنيات التسارع والفرملة.',
    'دورة الطرد المركزي: بدء الدوران ومراقبة الهدوء الاهتزازي للجهاز أثناء مرحلة التسارع الأولي.',
    'سحب الطور الصافي (Supernatant): سحب السائل الرائق بممصّة دقيقة دون المساس بالراسب الصلب المتركز في القاع.',
  ],
  components: [
    {
      id: 'centrifuge_rotor',
      nameEn: 'Fixed-Angle / Swing-Out Microcentrifuge Rotor',
      nameAr: 'الدوار ذو الزاوية الثابتة المتأرجح (Aerosol-Tight Rotor)',
      subtitleEn: 'High-tensile aluminum alloy rotor with certified biocontainment hermetic lid',
      subtitleAr: 'دوار من سبائك الألمنيوم المقواة بأغطية محكمة العزل تمنع انتشار الرذاذ',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Engineered to withstand extreme centrifugal forces exceeding 20,000 times gravity. Features precision-drilled 45° tube cavities with dual O-ring sealing to prevent bioaerosol leakage in case of tube rupture.',
      descriptionAr:
        'مُصمم لتحمل قوى نابذة هائلة تفوق الجاذبية الأرضية بأكثر من 20 ألف مرة. يحتوي على تجاويف أنابيب بزاوية 45 درجة وحلقات عزل مزدوجة تمنع تطاير أي رذاذ كيميائي أو بيولوجي في حال انكسار أنبوب العينة.',
      informationSections: [
        {
          id: 'importance',
          titleEn: 'Centrifugal Stress & Rotor Fatigue',
          titleAr: 'إجهاد الطرد المركزي وعمر الدوار الافتراضي',
          contentEn:
            'Rotors undergo immense cyclic metal fatigue. An electronic logbook tracks total cumulative revolutions to ensure replacement prior to structural failure limits.',
          contentAr:
            'تتعرض المعادن لإجهادات دورية هائلة، لذلك يوثق سجل إلكتروني عدد الدورات التراكمية لتغيير الدوار عند استنفاذ عمره الآمن.',
        },
      ],
    },
    {
      id: 'centrifuge_compressor',
      nameEn: 'Refrigeration Compressor & Armored Stainless Bowl',
      nameAr: 'نظام التبريد الفريوني وغرفة الطرد المصفحة (Refrigeration Chamber)',
      subtitleEn: 'CFC-free compressor with armored stainless steel containment bowl against rotor burst',
      subtitleAr: 'ضاغط تبريد سريع مع حجرة فولاذية مصفحة ضد الصدمات الميكانيكية الشديدة',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'The hermetically sealed refrigeration system maintains temperatures from -10°C to +40°C even during maximum friction speed. Surrounded by an armored steel barrier ring certified to contain full rotor disintegration.',
      descriptionAr:
        'نظام تبريد عالي الكفاءة يثبت درجة الحرارة بين -10 إلى +40 درجة مئوية لمنع تحلل العينات الحساسة حرارياً، محاط بحلقة فولاذية مصفحة معتمدة لاحتواء الدوار في حال حدوث أي انفصال ميكانيكي طارئ.',
      informationSections: [
        {
          id: 'function',
          titleEn: 'Frictional Heat Compensation',
          titleAr: 'تعويض الحرارة الناتجة عن الاحتكاك الهوائي',
          contentEn:
            'Air drag against tubes spins at 15,000 RPM generates up to 15°C of heat. The continuous cooling loop balances this aerodynamic thermal load instantly.',
          contentAr:
            'يولد احتكاك الأنابيب بالهواء عند سرعة 15,000 دورة حرارة تفوق 15 درجة، فتقوم دارة التبريد بامتصاص هذا الحمل الحراري فوراً.',
        },
      ],
    },
    {
      id: 'centrifuge_drive_motor',
      nameEn: 'Brushless Induction Drive Motor & Imbalance Sensor',
      nameAr: 'محرك الدفع المغناطيسي ومستشعر عدم التوازن (Drive & Imbalance Sensor)',
      subtitleEn: 'Maintenance-free brushless motor with sensitive gyro-piezoelectric imbalance detection',
      subtitleAr: 'محرك حثي مغناطيسي عديم الفرش ومستشعر اهتزازي يوقف الجهاز فوراً عند اختلال التوازن',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'A maintenance-free, brushless frequency induction drive provides vibration-free acceleration and deceleration. If sample tube mass is uneven, the dynamic imbalance sensor halts rotation within 2 seconds.',
      descriptionAr:
        'محرك حثي خالي من الفرش الكربونية يمنع انبعاث غبار الكربون ويوفر تسارعاً فائق الهدوء. يتصل بمستشعر كهروبيزوي يرصد أي تذبذب ناتج عن اختلاف وزن الأنابيب ويوقف الدوران فوراً خلال ثانيتين.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Imbalance Protection Protocol',
          titleAr: 'بروتوكول الحماية من اختلال التوازن',
          contentEn:
            'A mass difference of just 0.1 g produces over 2 kg of lateral dynamic vibration force at 15,000 RPM, which could destroy spindle bearings if not immediately cut off.',
          contentAr:
            'فارق كتلة قدره 0.1 غرام فقط يولد قوة جانبية تزيد عن 2 كغ عند سرعة 15 ألف دورة، مما قد يتلف المحامل الميكانيكية إن لم يتم إيقافه.',
        },
      ],
    },
    {
      id: 'centrifuge_lid_lock',
      nameEn: 'Motorized Dual Electromechanical Lid Lock',
      nameAr: 'قفل الأمان الكهروميكانيكي المزدوج للغطاء (Motorized Lid Lock)',
      subtitleEn: 'Dual-pin safety lock preventing lid opening until rotor comes to complete standstill (0 RPM)',
      subtitleAr: 'قفل أوتوماتيكي مزدوج يمنع فتح الغطاء قطعياً طالما أن الدوار في حالة حركة (0 RPM)',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'Certified according to IEC 61010-2-020 safety directives. The lid cannot be unlocked until the tachometer verifies zero RPM.',
      descriptionAr:
        'نظام أمان معتمد دولياً يمنع فتح الغطاء العلوي نهائياً أثناء دوران الجهاز ولا يسمح بالفتح إلا بعد توقف الدوار التام وثبوت السرعة عند صفر دورة.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'IEC Safety Interlock Compliance',
          titleAr: 'مطابقة معايير السلامة الكهربائية والميكانيكية',
          contentEn:
            'Emergency manual release is accessible only via a specialized security key located on the side panel.',
          contentAr:
            'لا يمكن تحرير الغطاء يدوياً في حال انقطاع التيار الكهربائي إلا باستخدام مفتاح أمان ميكانيكي مخصص في جانب الجهاز.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'spot_cf_1', x: 0.5, y: 0.45, componentId: 'centrifuge_rotor', labelEn: 'Rotor Assembly', labelAr: 'مجموعة الدوار', roleType: 'core' },
    { id: 'spot_cf_2', x: 0.5, y: 0.72, componentId: 'centrifuge_compressor', labelEn: 'Chamber & Cooling', labelAr: 'حجرة التبريد', roleType: 'core' },
    { id: 'spot_cf_3', x: 0.25, y: 0.65, componentId: 'centrifuge_drive_motor', labelEn: 'Drive Motor', labelAr: 'محرك الدفع', roleType: 'core' },
    { id: 'spot_cf_4', x: 0.5, y: 0.2, componentId: 'centrifuge_lid_lock', labelEn: 'Lid Interlock', labelAr: 'قفل الغطاء', roleType: 'core' },
  ],
};

// 3. ULTRASONIC SONICATOR BATH (حمام الأمواج فوق الصوتية)
export const GENERIC_ULTRASONIC_BATH_DATA: Instrument = {
  id: 'generic_ultrasonic_bath',
  nameEn: 'Digital Ultrasonic Sonicator & Degassing Bath (37/80 kHz)',
  nameAr: 'حمام الموجات فوق الصوتية لإذابة العينات وطرد الغازات (Ultrasonic Bath)',
  techniqueEn: 'Acoustic Cavitation & Ultrasonic Dissolution / Degassing',
  techniqueAr: 'التكهف الصوتي عالي التردد (Acoustic Cavitation) لإذابة العينات ونزع الغازات الذائبة',
  taglineEn: 'Dual-Frequency 37/80 kHz • Sweep & Pulse Modes • Stainless Steel 316L Tank • Integrated Rapid Heating (30–80°C)',
  taglineAr: 'تردد مزدوج 37/80 كيلوهرتز • أنماط Sweep و Pulse • حوض فولاذ مقاوم للصدأ 316L • تسخين سريع مدمج (30–80°C)',
  descriptionEn:
    'The Digital Ultrasonic Bath is an indispensable sample preparation system utilized for the complete dissolution of tablets, active pharmaceutical ingredients (APIs), and complex powder matrices, as well as the ultrasonic degassing of HPLC/UHPLC mobile phases. Operating via high-power piezoelectric transducers, it generates microscopic cavitation bubbles whose violent implosions release extreme localized shear energy without destroying thermolabile chemical bonds.',
  descriptionAr:
    'يُعد حمام الموجات فوق الصوتية الرقمي جهازاً لا غنى عنه في تحضير العينات للإذابة التامة للأقراص والمساحيق الدوائية والمواد الفعالة الصعبة الذوبان، وكذلك لطرد ونزع فقاعات الغاز الذائبة من الأطوار المتحركة لأجهزة HPLC. يعتمد على محولات طاقة كهروضغطية تولد ملايين الفقاعات التكهفية الميكروسكوبية التي تنهار بقوة مطلقة طاقة قص موضعية هائلة تفتت التكتلات الصلبة دون تخريب الروابط الكيميائية الحساسة.',
  workflowStepsEn: [
    'Fluid Filling & Degassing: Fill the stainless tank with deionized water; run the DEGASS mode for 10 minutes to expel dissolved air.',
    'Beaker Rack Immersion: Place sample volumetric flasks or mobile phase bottles into the suspended immersion basket.',
    'Frequency Selection: Choose 37 kHz for aggressive dissolution of stubborn powders, or 80 kHz for delicate micro-mixing.',
    'Heating Equilibration: Program the target temperature (typically 25–40°C) with electronic thermostat control.',
    'Sweep Mode Activation: Engage Sweep mode to modulate frequencies continuously, preventing standing wave cold spots.',
    'Ultrasonic Cycle Execution: Run sonication for 10–20 minutes until complete optical clarity and dissolution is achieved.',
    'Post-Sonication Inspection: Allow samples to cool to room temperature (20°C) before final volumetric mark dilution.',
  ],
  workflowStepsAr: [
    'ملء الحوض وطرد الغازات: ملء الحوض بالماء منزوع الأيونات وتشغيل نمط Degas لمدة 10 دقائق لطرد الغازات من ماء الحمام.',
    'وضع الدوارق في السلة: وضع الدوارق العيارية أو زجاجات الطور المتحرك داخل سلة التعليق دون ملامسة قاع الحوض مباشرة.',
    'اختيار التردد المناسب: اختيار تردد 37 kHz للإذابة القوية للمساحيق العنيدة، أو 80 kHz للمحاليل الحساسة والميكروية.',
    'ضبط درجة الحرارة: برمجة درجة الحرارة المطلوبة (عادة 25 إلى 40 درجة مئوية) مع تفعيل منظم الحرارة الرقمي.',
    'تفعيل نمط التردد المتغير (Sweep): تشغيل نمط Sweep لتحريك نقاط الأمواج ومنع تشكل بقع ميتة عديمة الموجات داخل الحمام.',
    'تنفيذ دورة التفتيت الصوتي: تشغيل الأمواج لمدة 10-20 دقيقة حتى اكتمال ذوبان العينة وظهور محلول رائق تماماً.',
    'التبريد قبل ضبط الحجم: ترك الدوارق لتبرد إلى درجة حرارة الغرفة (20°C) قبل الإكمال إلى الخط العياري النهائي لمنع خطأ التمدد.',
  ],
  components: [
    {
      id: 'sonicator_transducers',
      nameEn: 'PZT Piezoelectric Ultrasonic Transducers',
      nameAr: 'محولات الطاقة الكهروضغطية (Piezoelectric Transducers)',
      subtitleEn: 'Lead zirconate titanate (PZT) ceramic elements bonded to tank floor converting electric power to ultrasound',
      subtitleAr: 'أقراص سيراميكية كهروضغطية مثبتة في قاع الحوض تحول التيار الكهربائي إلى موجات ميكانيكية صوتية',
      roleType: 'core',
      visualKey: 'pump_head',
      descriptionEn:
        'Heavy-duty industrial PZT transducers convert high-frequency electrical oscillations into intense longitudinal acoustic sound waves (37,000 vibrations per second).',
      descriptionAr:
        'محولات كهروميكانيكية مثبتة أسفل الحوض الفولاذي، تهتز بمعدل 37,000 إلى 80,000 مرة في الثانية لتنقل موجات ضغط ميكانيكية صوتية عبر السائل مسببة التكهف الفعال.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Cavitation Implosion Physics',
          titleAr: 'فيزياء الانهيار التكهفي المجهري',
          contentEn:
            'Acoustic negative pressure pulls liquid molecules apart, creating vacuum micro-bubbles. During the positive pressure half-cycle, bubbles collapse violently, generating localized micro-jets at 400 km/h.',
          contentAr:
            'يؤدي الضغط الصوتي السلبي إلى فصم جزيئات السائل وتكوين فقاعات مفرغة تنهار في مرحلة الضغط الإيجابي مطلقة قوى نفاثة دقيقة بسرعة 400 كم/سا تؤدي لتفتيت الجزيئات الصلبة.',
        },
      ],
    },
    {
      id: 'sonicator_tank',
      nameEn: 'Electropolished Stainless Steel Tank 316L',
      nameAr: 'حوض الفولاذ المقاوم للصدأ المصقول كهربائياً (Tank 316L)',
      subtitleEn: 'Deep-drawn cavitation-resistant stainless steel tub with sloping drain outlet',
      subtitleAr: 'حوض غير ملحوم من الفولاذ 316L المقاوم للتآكل التكهفي والمذيبات مع صنبور تصريف مائل',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Constructed from high-grade AISI 316L stainless steel resistant to cavitation erosion and chemical solvents. Features rounded hygienic corners and an integrated drain tap.',
      descriptionAr:
        'حوض قطعة واحدة مسحوب هيدروليكياً من فولاذ مقاوم للصدأ عالي النقاوة AISI 316L يقاوم التآكل الناتج عن التكهف المديد والأحماض، ومزود بصنبور تصريف سريع.',
      informationSections: [
        {
          id: 'maintenance',
          titleEn: 'Tank Protection & Basket Use',
          titleAr: 'حماية قاع الحوض واستخدام السلة الإلزامي',
          contentEn:
            'Never place glass beakers directly on the tank floor. Contact dampens transducer resonance and causes rapid localized metal perforation.',
          contentAr:
            'يُحظر وضع الزجاجيات مباشرة على قاع الحوض لأنها تكتم رنين المحولات وتسبب تآكلاً ونقراً في قعر الحوض الفولاذي.',
        },
      ],
    },
    {
      id: 'sonicator_generator',
      nameEn: 'Microprocessor Generator & Sweep Controller',
      nameAr: 'مولد الترددات الإلكتروني ونمط الإزاحة (Sweep Generator)',
      subtitleEn: 'Solid-state generator modulating frequency continuously to homogenize sound fields',
      subtitleAr: 'دارة إلكترونية متطورة تغير التردد بانتظام لضمان وصول طاقة الموجات إلى كافة أجزاء الحوض',
      roleType: 'core',
      visualKey: 'epc_controller',
      descriptionEn:
        'The electronic generator continuously sweeps the operating frequency by ±1 kHz to eliminate standing wave nodes and acoustic shadow zones.',
      descriptionAr:
        'وحدة إلكترونية تحرك تردد الموجات بمقدار ±1 kHz باستمرار لمنع تشكل مناطق ميتة خالية من الاهتزاز وضمان توزيع متجانس تماماً لقوة التفتيت على كافة الدوارق.',
      informationSections: [
        {
          id: 'function',
          titleEn: 'Degas Pulse Mode',
          titleAr: 'نمط نبضات طرد الغازات (Degas Mode)',
          contentEn:
            'Switches between high sonication bursts and silent relaxation pauses, coalescing dissolved micro-bubbles and forcing them to rise to the surface rapidly.',
          contentAr:
            'يبدل النظام بين دفعات صوتية قوية وفترات سكون قصيرة، مما يجعل فقاعات الهواء الذائبة تتجمع وتكبر وتصعد سريعاً لسطح السائل للتخلص منها.',
        },
      ],
    },
    {
      id: 'sonicator_heater',
      nameEn: 'Ceramic Heating Element & Digital Thermostat',
      nameAr: 'سترة التسخين الخزفية والتحكم الحراري (Heating Jacket)',
      subtitleEn: 'Dry-run protected silicone heating pad warming fluid from 30°C to 80°C',
      subtitleAr: 'عناصر تسخين سيليكونية مسطحة ترفع حرارة الحمام حتى 80 درجة مئوية مع حماية من التشغيل الجاف',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Mounted beneath the tank, the heating elements provide controlled thermal energy up to 80°C with an auto-off dry-run safety sensor.',
      descriptionAr:
        'عناصر تسخين خارجية أسفل الحوض ترفع درجة الحرارة لتسريع ذوبان المواد الصلبة مع حساس حماية يقطع الكهرباء فوراً إذا نفد الماء من الحوض.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Thermal Cavitation Interaction',
          titleAr: 'تأثير الحرارة على كفاءة التكهف',
          contentEn:
            'Cavitation intensity peaks around 50°C. Exceeding 60°C increases vapor pressure inside bubbles, cushioning implosion forces.',
          contentAr:
            'تصل قوة التكهف إلى ذروتها عند 50 درجة مئوية، في حين أن تجاوز 60 درجة يرفع ضغط البخار داخل الفقاعات ويقلل من عنف الانهيار التكهفي.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'spot_sb_1', x: 0.5, y: 0.85, componentId: 'sonicator_transducers', labelEn: 'PZT Transducers', labelAr: 'المحولات الصوتية', roleType: 'core' },
    { id: 'spot_sb_2', x: 0.5, y: 0.45, componentId: 'sonicator_tank', labelEn: '316L Tank', labelAr: 'حوض الفولاذ المقاوم للصدأ', roleType: 'core' },
    { id: 'spot_sb_3', x: 0.85, y: 0.35, componentId: 'sonicator_generator', labelEn: 'Sweep Generator', labelAr: 'مولد الترددات', roleType: 'core' },
    { id: 'spot_sb_4', x: 0.15, y: 0.7, componentId: 'sonicator_heater', labelEn: 'Heating Jacket', labelAr: 'سترة التسخين', roleType: 'core' },
  ],
};

// 4. SOLID-PHASE EXTRACTION VACUUM MANIFOLD (وحدة الاستخلاص بالطور الصلب)
export const GENERIC_SPE_MANIFOLD_DATA: Instrument = {
  id: 'generic_spe_manifold',
  nameEn: 'Solid-Phase Extraction (SPE) Vacuum Manifold System (12/24 Port)',
  nameAr: 'وحدة الاستخلاص بالطور الصلب بالتفريغ (SPE Vacuum Manifold)',
  techniqueEn: 'Selective Solid-Phase Adsorption, Matrix Cleanup & Trace Analyte Enrichment',
  techniqueAr: 'الامتزاز الانتقائي بالطور الصلب وتنقية المصفوفات وتركيز الآثار التحليلية',
  taglineEn: '24-Port High-Throughput Manifold • Inert PTFE Stopcock Valves • Heavy Thick-Walled Glass Basin • Traceable Vacuum Gauge',
  taglineAr: 'منظومة 24 منفذاً للإنتاجية العالية • أقفال تدفق تفلونية خاملة PTFE • حوض زجاجي سميك مصفح • مقياس تفريغ معياري',
  descriptionEn:
    'The Solid-Phase Extraction (SPE) Vacuum Manifold is the premier analytical cleanup workstation used to selectively isolate, purify, and pre-concentrate target analytes from complex biological fluids, pharmaceutical formulations, environmental waters, and food extracts. By pulling samples through sorbent cartridges (C18, Silica, Ion-Exchange) under controlled vacuum, it eliminates interfering matrix compounds before HPLC, UHPLC, and GC-MS determination.',
  descriptionAr:
    'تُعد وحدة الاستخلاص بالطور الصلب بالتفريغ محطة العمل الأساسية لتنقية واستخلاص وتركيز المركبات الدوائية والكيميائية من المصفوفات المعقدة (مثل السوائل البيولوجية، المستحضرات الصيدلانية، وعينات المياه والأغذية). تسحب المنظومة العينات عبر خراطيش محشوة بأطوار صلبة منتقاة (C18، بوليمرات، أو مبادلات أيونية) تحت تفريغ محكم، لعزل الملوثات وتمرير المركب النقي بتركيز عالٍ للتحليل الكروماتوغرافي.',
  workflowStepsEn: [
    'Manifold Assembly & Vacuum Seal: Place the collection test tube rack inside the glass basin and secure the gasketed cover plate.',
    'Cartridge Conditioning: Mount SPE columns and condition with methanol under gentle vacuum (-5 to -10 inHg) to wet sorbent ligands.',
    'Cartridge Equilibration: Flush with aqueous buffer matching sample ionic strength without allowing sorbent bed to dry out.',
    'Sample Loading: Introduce the complex sample matrix at a slow, controlled flow rate (1–2 mL/min) to achieve thermodynamic retention.',
    'Impurity Washing: Rinse through with selective wash solvents to eliminate proteins, salts, and interfering matrix components.',
    'Vacuum Drying: Apply maximum vacuum (-20 inHg) for 2–5 minutes to strip residual wash moisture from the sorbent bed.',
    'Target Analyte Elution: Align delivery needles into clean collection tubes; elute target compound with a minimal volume of strong solvent.',
  ],
  workflowStepsAr: [
    'تجميع المنظومة والتفريغ: وضع رف أنابيب التجميع داخل الحوض الزجاجي وتثبيت الغطاء العلوي المحكم بحلقة السيليكون.',
    'تكييف وتنشيط الخرطوشة (Conditioning): تثبيت خراطيش SPE وترطيب الطور الصلب بالميثانول تحت سحب تفريغ هادئ (-5 to -10 inHg).',
    'موازنة الخرطوشة (Equilibration): غسل الطور بمحلول منظم يماثل العينة مع الحرص على عدم جفاف طبقة الطور الصلب نهائياً.',
    'تحميل العينة (Sample Loading): تمرير العينة بمعدل تدفق بطيء ومضبوط (1-2 مل/دقيقة) لضمان ارتباط جزيئات التحليل بالطور الصلب.',
    'غسل الشوائب المتداخلة (Washing): تمرير مذيب غسيل منتقى يزيل الأملاح والبروتينات والمواد المتداخلة دون نزع المركب الهدف.',
    'تجفيف الطور بالتفريغ (Drying): تطبيق أقصى تفريغ (-20 inHg) لمدة 2-5 دقائق لتجفيف الخرطوشة من بقايا الماء.',
    'استخلاص واسترداد المركب (Elution): توجيه الإبر لأنابيب تجميع نظيفة، وتمرير مذيب قطبي قوي يفكك ارتباط المركب ويستخلصه بأقل حجم ممكن.',
  ],
  components: [
    {
      id: 'spe_glass_basin',
      nameEn: 'Thick-Walled Vacuum Glass Basin & Waste Trap',
      nameAr: 'حوض التفريغ الزجاجي المصفح ومصيدة المذيبات (Glass Vacuum Basin)',
      subtitleEn: 'High-vacuum resistant transparent borosilicate glass basin with bottom drain valve',
      subtitleAr: 'حوض زجاجي بوروسيليكات سميك مقاوم للضغط السلبي والمذيبات مع صمام تصريف سفلي',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'A transparent, heavy-walled borosilicate glass chamber capable of withstanding full vacuum (-30 inHg) without implosion risk. Allows continuous visual monitoring of drops and collection tube levels.',
      descriptionAr:
        'غرفة زجاجية سميكة شفافة من البوروسيليكات المقسى تتحمل ضغط التفريغ الشديد دون أي خطر للتصدع، وتتيح للمحلل رؤية تساقط القطرات واستواء منسوب السائل في أنابيب التجميع.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Vacuum Implosion Safety Integrity',
          titleAr: 'سلامة مقاومة الانهيار بالتفريغ',
          contentEn:
            'Inspect glass surfaces before each run. Any star-crack or deep scratch under vacuum can cause catastrophic glassware failure.',
          contentAr:
            'يجب فحص الحوض الزجاجي للتأكد من خلوه من أي شروخ شعرية قد تسبب انهيار الحوض تحت ضغط التفريغ العالي.',
        },
      ],
    },
    {
      id: 'spe_cover_stopcocks',
      nameEn: 'Top Cover Plate & Independent PTFE Stopcock Valves',
      nameAr: 'غطاء المنافذ وأقفال التدفق التفلونية الفردية (PTFE Stopcocks)',
      subtitleEn: 'Chemically inert cover plate with 24 individual flow control Luer-lock stopcock valves',
      subtitleAr: 'غطاء خامل كيميائياً مزود بـ 24 صمام تحكم مستقل لضبط سرعة تدفق كل عينة بدقة',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'Manufactured from solvent-impermeable polymer, the top cover holds up to 24 independent PTFE stopcocks allowing precise, individual flow rate regulation for each SPE column.',
      descriptionAr:
        'غطاء مصبوب من بوليمرات خاملة يحمل 24 صماماً تفلونياً مستقلاً، يتيح إيقاف أو ضبط سرعة السحب لكل خرطوشة على حدة دون التأثير على بقية العينات.',
      informationSections: [
        {
          id: 'function',
          titleEn: 'Individual Flow Regulation',
          titleAr: 'التحكم الفردي في تدفق العينات',
          contentEn:
            'Ensures viscous samples can be throttled independently to prevent premature breakthrough of target molecules.',
          contentAr:
            'يضمن ضبط تدفق العينات اللزجة ببطء لمنع اختراق المركب للطور الصلب دون امتزاز (Breakthrough).',
        },
      ],
    },
    {
      id: 'spe_collection_rack',
      nameEn: 'Multi-Format Collection Tube Rack & Guide Needles',
      nameAr: 'رف أنابيب التجميع وإبر التوجيه من الفولاذ المقاوم للصدأ (Collection Rack & Needles)',
      subtitleEn: 'Height-adjustable stainless rack holding volumetric tubes, autosampler vials, or flasks',
      subtitleAr: 'رف متعدد الارتفاعات يحمل أنابيب الاختبار أو فالات الحاقن الآلي مع إبر توجيه غير قابلة للصدأ',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Positioned inside the vacuum chamber, the rack adjusts in height to position collection vessels directly below stainless steel or PTFE delivery needles, eliminating cross-contamination splattering.',
      descriptionAr:
        'رف داخلي قابل لتعديل الارتفاع يحمل أنابيب التجميع أو فالات أجهزة HPLC/GC مباشرة تحت إبر الاستخلاص لمنع تناثر القطرات ومنع التلوث المتبادل بين العينات.',
      informationSections: [
        {
          id: 'importance',
          titleEn: 'Zero Cross-Contamination Design',
          titleAr: 'تصميم مانع للتلوث التبادلي',
          contentEn:
            'Disposable guide needles prevent analyte carryover across consecutive analytical extraction batches.',
          contentAr:
            'استخدام إبر توجيه معزولة يمنع اختلاط القطرات بين العينات المتجاورة ويوفر أعلى درجات الموثوقية.',
        },
      ],
    },
    {
      id: 'spe_vacuum_gauge',
      nameEn: 'Precision Vacuum Gauge & Bleed Valve Assembly',
      nameAr: 'مقياس التفريغ وصمام التحكم الدقيق (Gauge & Bleed Valve)',
      subtitleEn: 'Calibrated analog/digital vacuum gauge with knurled air bleed needle valve',
      subtitleAr: 'مقياس ضغط تفريغ دقيق مع صمام تسريب مسنن لضبط ضغط السحب بدقة بالغة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Controls vacuum depth between 0 and -30 inHg (0 to -1 bar). The needle bleed valve allows micro-adjustments for delicate extraction drop rates.',
      descriptionAr:
        'مقياس تفريغ مدمج يقيس الضغط السلبي، ومزود بصمام تسريب مسنن يسمح بضبط تدفق السحب بنعومة من قطرة واحدة بالثانية حتى التدفق السريع.',
      informationSections: [
        {
          id: 'troubleshooting',
          titleEn: 'Vacuum Leak Diagnosis',
          titleAr: 'تشخيص تسريب ضغط التفريغ',
          contentEn:
            'If vacuum fails to hold, inspect the perimeter silicone perimeter gasket and verify unused manifold ports have closed stopcocks.',
          contentAr:
            'في حال عدم تشكل التفريغ، يتم فحص حلقة السيليكون المحيطية والتأكد من إغلاق صمامات المنافذ غير المستخدمة.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'spot_spe_1', x: 0.5, y: 0.7, componentId: 'spe_glass_basin', labelEn: 'Glass Basin', labelAr: 'الحوض الزجاجي', roleType: 'core' },
    { id: 'spot_spe_2', x: 0.5, y: 0.25, componentId: 'spe_cover_stopcocks', labelEn: 'Stopcock Cover', labelAr: 'غطاء الصمامات', roleType: 'core' },
    { id: 'spot_spe_3', x: 0.5, y: 0.52, componentId: 'spe_collection_rack', labelEn: 'Collection Rack', labelAr: 'رف التجميع الداخلي', roleType: 'core' },
    { id: 'spot_spe_4', x: 0.85, y: 0.3, componentId: 'spe_vacuum_gauge', labelEn: 'Vacuum Gauge', labelAr: 'مقياس التفريغ', roleType: 'core' },
  ],
};

// 5. ROTARY EVAPORATOR (المبخر الدوار)
export const GENERIC_ROTARY_EVAPORATOR_DATA: Instrument = {
  id: 'generic_rotary_evaporator',
  nameEn: 'Precision Laboratory Rotary Evaporator & Solvent Recovery System',
  nameAr: 'المبخر الدوار المخبري لتركيز واسترجاع المذيبات (Rotary Evaporator)',
  techniqueEn: 'Thin-Film Vacuum Distillation & Reduced-Pressure Solvent Evaporation',
  techniqueAr: 'التقطير الغشائي الرقيق تحت التفريغ والتبخير السريع منخفض الحرارة للمذيبات',
  taglineEn: 'Motorized Lift • 20–280 RPM Rotation • Dual-Coil Condenser • 5L Water/Oil Bath (20–180°C) • PTFE Vacuum Seals',
  taglineAr: 'نظام رفع كهربائي • دوران 20-280 د/د • مكثف لولبي مزدوج • حمام تسخين حتى 180°C • حشوات تفريغ تفلونية',
  descriptionEn:
    'The Rotary Evaporator (Rotavap) is the quintessential sample preparation instrument used to gently, rapidly, and efficiently concentrate liquid extracts, evaporate volatile extraction solvents, and isolate active compounds under reduced pressure. By continuously rotating the evaporating flask in a thermostatic bath, it forms an ultra-thin liquid film over a large surface area, drastically accelerating evaporation while preventing thermal degradation and violent bumping.',
  descriptionAr:
    'يُعد المبخر الدوار (Rotavap) الأداة الأبرز في تحضير العينات لتركيز المستخلصات السائلة بلطف وسرعة، والتخلص من المذيبات العضوية المستعملة في الاستخلاص تحت ضغط مخلخل. يؤدي تدوير دورق التبخير داخل حمام مائي إلى تشكيل غشاء سائل رقيق جداً على مساحة سطحية واسعة، مما يضاعف سرعة التبخير ويمنع تفكك المركبات الحساسة حرارياً ويمنع حدوث الفوران العنيف (Bumping).',
  workflowStepsEn: [
    'Heating Bath Activation: Power the thermostatic bath and set temperature (typically 40°C for organic solvents like DCM/hexane).',
    'Cooling Chiller Initiation: Circulate chilled fluid (-10°C to +5°C) through the dual-coil condenser to ensure 100% solvent recovery.',
    'Evaporating Flask Mounting: Attach sample flask to the vapor duct with a Keck clamp; seal the vacuum release stopcock.',
    'Vacuum Application: Start vacuum pump to reach target boiling pressure according to Delta-20 rule.',
    'Flask Rotation Start: Engage rotation at 100–160 RPM to generate the continuous thin liquid evaporation film.',
    'Distillation Monitoring: Observe smooth condensation droplets returning to the receiving flask without foaming or bumping.',
    'Ventilation & Product Recovery: Stop rotation, vent system to atmospheric pressure, lower bath, and recover concentrated sample.',
  ],
  workflowStepsAr: [
    'تشغيل حمام التسخين: تشغيل الحمام المائي وضبط الحرارة (عادة 40 درجة مئوية لمذيبات مثل ثنائي كلورو ميثان والأسيتون).',
    'تشغيل سائل التبريد: تدوير سائل التبريد المثلج (-10 إلى +5 درجات) عبر المكثف الزجاجي اللولبي لضمان تكثيف المذيب بنسبة 100%.',
    'تثبيت دورق التبخير: تثبيت دورق العينة على عمود البخار باستخدام ملقط كيك (Keck Clamp) وإحكام صمام التفريغ.',
    'تطبيق التفريغ المخفض: تشغيل مضخة التفريغ للوصول إلى ضغط الغليان المناسب وفق قاعدة الدلتا 20 (Delta-20 Rule).',
    'بدء التدوير الميكانيكي: تدوير الدورق بسرعة 100-160 دورة/دقيقة لتشكيل غشاء السائل الرقيق على جدران الدورق.',
    'مراقبة التقطير والتكثيف: مراقبة انسياب قطرات المذيب المسترجع إلى دورق التجميع السفلي دون حدوث رغوة أو غليان فجائي.',
    'معادلة الضغط واستعادة العينة: إيقاف الدوران، فتح صمام التهوية لموازنة الضغط الجوي، رفع الدورق واستعادة العينة المركزة.',
  ],
  components: [
    {
      id: 'rotavap_condenser',
      nameEn: 'Dual-Coil High-Efficiency Glass Condenser',
      nameAr: 'المكثف الزجاجي اللولبي المزدوج فائق الكفاءة (Dual-Coil Condenser)',
      subtitleEn: 'Vertical 1500 cm² condensation surface cooling solvent vapors into receiving flask',
      subtitleAr: 'مكثف زجاجي لولبي بمساحة تبريد 1500 سم² يحول الأبخرة إلى سائل نقي مسترجع',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A borosilicate vertical double-helix coil condenser providing a large cooling area for high solvent recovery rates (>99.5%), preventing toxic vapors from escaping into the vacuum pump.',
      descriptionAr:
        'مكثف زجاجي لولبي مزدوج يوفر مساحة تبريد واسعة تضمن استرجاع المذيبات بنسبة تفوق 99.5% وتمنع وصول أي أبخرة سامة لمضخة التفريغ.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Delta-20 Condensation Rule',
          titleAr: 'قاعدة الدلتا 20 في التبخير الدوار',
          contentEn:
            'A 20°C differential between heating bath (e.g. 60°C), vapor temp (40°C), and condenser coolant (20°C) provides thermodynamic efficiency.',
          contentAr:
            'فرق 20 درجة بين حمام التسخين (60°C) وحرارة البخار (40°C) ومبرد المكثف (20°C) يحقق أقصى كفاءة تقطير متوازنة.',
        },
      ],
    },
    {
      id: 'rotavap_bath',
      nameEn: 'Microprocessor Heating Water/Oil Bath',
      nameAr: 'حمام التسخين المائي والزيتي المنضبط (Thermostatic Bath)',
      subtitleEn: 'Insulated 5-liter stainless steel bath heating from ambient to 180°C with safety cut-off',
      subtitleAr: 'حمام تسخين معزول حرارياً بسعة 5 لتر يسخن حتى 180°C مع مستشعر أمان ضد الجفاف',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Features an integrated heating element providing uniform thermal transfer. Handles water (up to 95°C) or silicone oil (up to 180°C) for high-boiling solvents.',
      descriptionAr:
        'حمام تسخين مغلف بالفولاذ المقاوم للصدأ يوفر توزيعاً حرارياً منتظماً، يعمل بالماء حتى 95°C أو بالزيت السيليكوني حتى 180°C للمذيبات ذات درجات الغليان العالية.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Over-Temperature Protection',
          titleAr: 'الحماية من فرط الحرارة والتشغيل الجاف',
          contentEn:
            'Dual independent temperature sensors cut power instantly if fluid level drops below safety thresholds.',
          contentAr:
            'حساسات حرارية مستقلة تقطع الطاقة الكهربائية فوراً عند انخفاض منسوب الماء لتفادي احتراق الحمام.',
        },
      ],
    },
    {
      id: 'rotavap_drive_lift',
      nameEn: 'Electronic Motor Drive & Automated Quick Lift',
      nameAr: 'محرك الدوران ونظام الرفع الآلي (Drive Motor & Motorized Lift)',
      subtitleEn: 'Smooth brushless motor rotating flask at 20–280 RPM with emergency power-loss lift',
      subtitleAr: 'محرك سلس عديم الفرش يدور بسرعة 20-280 د/د ونظام رفع يرفع الدورق تلقائياً عند انقطاع الكهرباء',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Rotates the evaporating flask smoothly without vibration. In case of power failure, the motorized safety lift automatically raises the flask out of the hot bath to prevent sample burning.',
      descriptionAr:
        'يدور دورق التبخير بسلاسة تامة لتشكيل الغشاء الرقيق. يحتوي على نظام أمان كهروميكانيكي يرفع الدورق تلقائياً خارج الحمام الساخن في حال انقطاع التيار لحماية العينة من الاحتراق.',
      informationSections: [
        {
          id: 'importance',
          titleEn: 'Thin-Film Heat Transfer Advantage',
          titleAr: 'ميزة النقل الحراري للغشاء الرقيق',
          contentEn:
            'Rotation increases effective liquid surface area by over 400%, multiplying evaporation rate while eliminating bubble nucleations.',
          contentAr:
            'يضاعف الدوران مساحة سطح السائل المعرض للحرارة بنسبة 400%، مما يسرع التبخير ويمنع الفوران العنيف للعينات.',
        },
      ],
    },
    {
      id: 'rotavap_ptfe_seal',
      nameEn: 'PTFE/Carbon Composite Vacuum Seal Ring',
      nameAr: 'حلقة عزل التفريغ المركبة من التفلون والكربون (PTFE Vacuum Seal)',
      subtitleEn: 'High-vacuum dynamic rotary seal resistant to aggressive organic solvents and abrasions',
      subtitleAr: 'عازل تفريغ دوار عالي التحمل مصنوع من التفلون المقوى بالكربون ومقاوم لأقسى المذيبات العضوية',
      roleType: 'core',
      visualKey: 'pump_seal',
      descriptionEn:
        'A precision engineered composite seal maintaining airtight vacuum tight seals down to 2 mbar while the vapor duct spins continuously.',
      descriptionAr:
        'حلقة عزل تفلونية محكمة تمنع تسريب ضغط التفريغ حتى 2 ميلي بار أثناء دوران عمود البخار الزجاجي المستمر وتقاوم تآكل المذيبات العضوية الحارة.',
      informationSections: [
        {
          id: 'maintenance',
          titleEn: 'Vacuum Seal Inspection & Cleaning',
          titleAr: 'فحص وتنظيف حلقة عزل التفريغ',
          contentEn:
            'Clean and lubricate with vacuum-compatible grease regularly. Worn seals represent 90% of rotavap vacuum failure cases.',
          contentAr:
            'يجب فحص وتنظيف حلقة التفلون دورياً لأن تآكلها هو المسؤول عن 90% من حالات هبوط ضغط التفريغ في أجهزة المبخر الدوار.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'spot_rv_1', x: 0.65, y: 0.35, componentId: 'rotavap_condenser', labelEn: 'Glass Condenser', labelAr: 'المكثف الزجاجي', roleType: 'core' },
    { id: 'spot_rv_2', x: 0.35, y: 0.75, componentId: 'rotavap_bath', labelEn: 'Heating Bath', labelAr: 'حمام التسخين', roleType: 'core' },
    { id: 'spot_rv_3', x: 0.45, y: 0.4, componentId: 'rotavap_drive_lift', labelEn: 'Drive & Lift', labelAr: 'محرك الدوران والرفع', roleType: 'core' },
    { id: 'spot_rv_4', x: 0.52, y: 0.5, componentId: 'rotavap_ptfe_seal', labelEn: 'PTFE Vacuum Seal', labelAr: 'عازل التفريغ التفلوني', roleType: 'core' },
  ],
};

// 6. MULTI-TUBE VORTEX MIXER (الخلاط الدوامي للعينات)
export const GENERIC_VORTEX_MIXER_DATA: Instrument = {
  id: 'generic_vortex_mixer',
  nameEn: 'High-Speed Multi-Tube Vortex Mixer (3000 RPM)',
  nameAr: 'الخلاط الدوامي فائق السرعة للعينات المخبرية (Vortex Mixer)',
  techniqueEn: 'Eccentric Orbital Vortex Agitation & Liquid Homogenization',
  techniqueAr: 'الخلط الدوامي المداري اللامركزي وتجنيس المعلقات والمحاليل السائلة',
  taglineEn: '0–3000 RPM Infinitely Variable Speed • Touch / Continuous Modes • 4.5 mm Orbit • Heavy Die-Cast Zinc Base',
  taglineAr: 'سرعة متغيرة 0-3000 د/د • تشغيل باللمس أو المستمر • مدار اهتزاز 4.5 مم • قاعدة ثقيلة من الزنك المصبوب مانعة للانزلاق',
  descriptionEn:
    'The Laboratory Vortex Mixer is an essential everyday sample preparation tool designed for the rapid, vigorous resuspension of pellets, reconstitution of lyophilized standards, mixing of immiscible biphasic reagents, and homogeneous vortex blending of test tubes, Eppendorf micro-tubes, and microplates before analysis.',
  descriptionAr:
    'يُعد الخلاط الدوامي للعينات (Vortex Mixer) أداة يومية محورية في مختبرات التحضير الكيميائي، يُستخدم لإعادة تعليق الرواسب بسرعة فائقة، وحل المعايير المجففة بالتجميد، ومزج الأطوار غير القابلة للامتزاج، وتجنيس العينات في أنابيب الاختبار وفالات الحقن قبل القياس.',
  workflowStepsEn: [
    'Mode Selection: Choose TOUCH mode for single tube agitation, or CONTINUOUS mode for multi-tube foam attachments.',
    'Speed Dial Setting: Adjust the electronic speed dial to desired intensity (typically 1500–2500 RPM for chemical vials).',
    'Tube Placement: Firmly press the base of the sample tube into the cup head depression to engage the touch pressure switch.',
    'Vortex Funnel Formation: Observe the liquid swirling upward into a deep central vortex funnel for 5 to 15 seconds.',
    'Pressure Release: Remove the tube; the motor halts immediately in touch mode, minimizing user hand fatigue.',
    'Visual Inspection: Verify complete dissolution or phase homogenization against optical light before loading into autosampler.',
  ],
  workflowStepsAr: [
    'اختيار نمط التشغيل: اختيار نمط اللمس (Touch) لخلط أنبوب مفرد، أو النمط المستمر (Continuous) لمنصات الأنابيب المتعددة.',
    'ضبط مقبض السرعة: تدوير مقبض السرعة التناظري لاختيار الشدة المطلوبة (عادة 1500 إلى 2500 دورة للمحاليل الكيميائية).',
    'وضع الأنبوب والضغط: الضغط الخفيف بقعر الأنبوب على الرأس المطاطي لتفعيل مفتاح التشغيل بالضغط التلقائي.',
    'تشكل الدوامة المخروطية: مراقبة صعود السائل مشكلاً دوامة قمعية عميقة تضمن الخلط التام للجزيئات خلال 5-15 ثانية.',
    'تحرير الضغط والتوقف: رفع الأنبوب ليتوقف المحرك فوراً في نمط اللمس، مما يوفر راحة تامة لمعصم المحلل.',
    'فحص التجانس البصري: فحص رائق الأنبوب أمام الضوء للتأكد من ذوبان كافة الجزيئات الصلبة قبل نقلها لفالات التحليل.',
  ],
  components: [
    {
      id: 'vortex_cup_head',
      nameEn: 'Molded Rubber Cup Head & Universal Platform',
      nameAr: 'الرأس المطاطي المقعر والمنصة الشاملة (Rubber Cup Head)',
      subtitleEn: 'Chemical-resistant elastomer cup gripping test tubes firmly without scratching glass',
      subtitleAr: 'رأس مقعر من المطاط المقاوم للمذيبات يمسك بقاع الأنبوب بإحكام دون خدش الزجاج',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'A durable synthetic rubber cup head with a concave indentation that transfers orbital kinetic energy to test tubes ranging from 0.5 mL microcentrifuge tubes to 50 mL Falcon tubes.',
      descriptionAr:
        'رأس مطاطي مقعر مصنوع من مادة مطاطية مرنة خاملة، ينقل الطاقة الحركية الدورانية إلى الأنابيب بمختلف أحجامها من 0.5 مل وحتى 50 مل.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Orbital Motion Transfer',
          titleAr: 'نقل الحركة المدارية لقلب الأنبوب',
          contentEn:
            'The 4.5 mm circular orbital throw generates strong centrifugal shear forces driving liquid against tube walls.',
          contentAr:
            'ينتج مدار الاهتزاز بقطر 4.5 مم قوى قص هيدروديناميكية تدفع السائل نحو جدران الأنبوب مشكلاً دوامة سريعة.',
        },
      ],
    },
    {
      id: 'vortex_eccentric_drive',
      nameEn: 'Eccentric Counterbalanced Drive Mechanism',
      nameAr: 'آلية الدفع اللامركزية المتوازنة (Eccentric Drive)',
      subtitleEn: 'Precision-machined offset counterweight converting rotation into 3000 RPM orbital shake',
      subtitleAr: 'عمود دفع لامركزي دقيق يحول الدوران المحوري إلى اهتزاز مداري فائق السرعة',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'An eccentric weight mounted on the electric motor shaft creates an engineered orbital oscillation at 3000 RPM while internal counterweights absorb vibration.',
      descriptionAr:
        'ثقل لامركزي مثبت على محور المحرك الكهربائي يحول الحركة الدورانية إلى ذبذبة مدارية قوية بسرعة 3000 دورة مع تخميد الاهتزاز الداخلي.',
      informationSections: [
        {
          id: 'importance',
          titleEn: 'Bearing Durability & Thermal Load',
          titleAr: 'متانة المحامل والتحمل الحراري',
          contentEn:
            'Permanently lubricated ball bearings ensure 24/7 continuous mixing capability without bearing seizure or excessive heat generation.',
          contentAr:
            'محامل كريات محكمة التزييت تضمن إمكانية التشغيل المستمر دون ارتفاع مفرط في حرارة العينات الحساسة.',
        },
      ],
    },
    {
      id: 'vortex_zinc_base',
      nameEn: 'Heavy Die-Cast Zinc Housing & Suction Feet',
      nameAr: 'القاعدة الثقيلة المصبوبة من الزنك وأقدام التثبيت (Die-Cast Zinc Base)',
      subtitleEn: '4 kg solid zinc base with silicone suction cups preventing desktop walk-away during high speed',
      subtitleAr: 'قاعدة ثقيلة بوزن 4 كغ من الزنك المصبوب مع أقدام شفط سيليكونية تمنع انزلاق الجهاز أثناء السرعات العالية',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'Manufactured from heavy die-cast zinc alloy (approx. 4 kg) equipped with elastomer suction feet that anchor the mixer firmly to the lab bench, preventing "walking" at 3000 RPM.',
      descriptionAr:
        'قاعدة متينة مصبوبة من سبيكة الزنك الثقيلة ومزودة بأقدام شفط سيليكونية تمتص الاهتزازات وتثبت الجهاز بإحكام على طاولة المختبر دون أي زحف ميكانيكي.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Anti-Vibration Stability',
          titleAr: 'الاستقرار الميكانيكي ومكافحة الانزلاق',
          contentEn:
            'High mass damping ensures adjoining analytical balances or delicate instruments are not disturbed by mixer operation.',
          contentAr:
            'الوزن الثقيل للقاعدة يخمد الاهتزازات ويمنع انتقالها إلى الموازين أو الأجهزة المجاورة على نفس الطاولة.',
        },
      ],
    },
    {
      id: 'vortex_control_switch',
      nameEn: 'Touch / Continuous 3-Way Mode Switch & Speed Dial',
      nameAr: 'مفتاح التشغيل ثلاثي الأوضاع ومقبض التحكم (Mode Switch & Speed Dial)',
      subtitleEn: 'Three-position toggle (Touch / Off / Continuous) and solid-state speed regulator',
      subtitleAr: 'مفتاح ثلاثي الوضعيات (باللمس / إيقاف / مستمر) مع منظم سرعة إلكتروني سلس',
      roleType: 'core',
      visualKey: 'epc_controller',
      descriptionEn:
        'Allows instantaneous activation when sample pressure is applied to the head, or continuous unattended mixing for multi-tube racks.',
      descriptionAr:
        'مفتاح أمان يتيح التشغيل التلقائي عند ضغط الأنبوب على الرأس (Touch Mode) للعينات الفردية، أو التشغيل المستمر للأنابيب المتعددة.',
      informationSections: [
        {
          id: 'function',
          titleEn: 'Touch Mode Pressure Sensor',
          titleAr: 'حساس الضغط التلقائي في نمط اللمس',
          contentEn:
            'A light touch pressure of just 20 grams triggers instant orbital acceleration to preset speed.',
          contentAr:
            'ضغط خفيف يعادل 20 غراماً فقط يفعل الدوران فوراً بالسرعة المحددة مسبقاً دون الحاجة لأي أزرار إضافية.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'spot_vm_1', x: 0.5, y: 0.2, componentId: 'vortex_cup_head', labelEn: 'Rubber Cup Head', labelAr: 'الرأس المطاطي', roleType: 'core' },
    { id: 'spot_vm_2', x: 0.5, y: 0.45, componentId: 'vortex_eccentric_drive', labelEn: 'Eccentric Drive', labelAr: 'الدفع اللامركزي', roleType: 'core' },
    { id: 'spot_vm_3', x: 0.5, y: 0.8, componentId: 'vortex_zinc_base', labelEn: 'Zinc Base', labelAr: 'قاعدة الزنك الثقيلة', roleType: 'core' },
    { id: 'spot_vm_4', x: 0.8, y: 0.7, componentId: 'vortex_control_switch', labelEn: 'Mode & Speed Control', labelAr: 'مفاتيح التحكم', roleType: 'core' },
  ],
};
