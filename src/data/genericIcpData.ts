import { Instrument } from '../types/models';

export const GENERIC_ICP_DATA: Instrument = {
  id: 'generic_icp',
  nameEn: 'Inductively Coupled Plasma Optical Emission Spectrometer with Mass Spectrometry Hyphenation (ICP-OES / ICP-MS)',
  nameAr: 'مطياف الانبعاث البصري للبلازما المقترنة بالحث مع وحدة مطيافية الكتلة (ICP-OES / ICP-MS)',
  techniqueEn: 'Inductively Coupled Plasma Optical Emission & Mass Spectrometry',
  techniqueAr: 'مطيافية البلازما الذرية والنظائرية (الانبعاث البصري وقياس طيف الكتلة)',
  taglineEn: 'High-Throughput Multi-Elemental Quantification from Sub-ppb to Percentage Levels with Isotopic Mass Hyphenation',
  taglineAr: 'تحليل وتحديد كمي متعدد العناصر فائق الدقة والسرعة من مستويات ما دون الجزء في المليار حتى النسب المئوية مع تقنية مطيافية الكتلة النظائرية',
  descriptionEn:
    'Inductively Coupled Plasma Optical Emission Spectrometry (ICP-OES) is the premier analytical technique for rapid, simultaneous multi-elemental analysis across wide dynamic concentrations. The sample aerosol is atomized and excited within an extremely high-temperature argon plasma (6,000–10,000 K), causing elemental outer-shell electrons to emit characteristic photons measured by a cross-dispersed Echelle polychromator and high-quantum-efficiency solid-state detector array (CCD/CID). When coupled with the optional Mass Spectrometry (ICP-MS) add-on interface via water-cooled sampler/skimmer cones and an octapole collision/reaction cell (CRC) with quadrupole mass filtration, the platform provides unmatched sub-part-per-trillion (sub-ppt) detection limits and isotopic ratio determinations for critical elemental impurities, toxic heavy metals, and geochemical tracer assays.',
  descriptionAr:
    'تعد مطيافية الانبعاث البصري للبلازما المقترنة بالحث (ICP-OES) التقنية التحليلية الرائدة والأوسع انتشاراً للتحليل المتزامن متعدد العناصر عبر مجالات تركيز ديناميكية واسعة. يتم تجزيء رذاذ العينة وذرّته وإثارته إلكترونياً داخل شعلة بلازما غاز الآرغون فائقة الحرارة (من 6,000 إلى 10,000 كلفن)، حيث تصدر الإلكترونات المثارة فوتونات ضوئية مميزة بأطوال موجية محددة لكل عنصر يتم رصدها وتفريقها عبر مقياس إيشيل الطيفي عالي التمايز ومصفوفة كواشف الحالة الصلبة (CCD/CID). وعند إضافة وحدة مطيافية الكتلة (ICP-MS) التكميلية عبر مخاريط أخذ العينات وقشط البلازما المبردة بالماء وخلية التصادم والتفاعل ثمانية الأقطاب (CRC) مع مرشح الكتلة رباعي الأقطاب، يكتسب النظام قدرة استثنائية على قياس الشوائب النزرة جداً بمستويات ما دون الجزء في التريليون (sub-ppt) وفصل النظائر المشعة والمستقرة، مما يلبي أشد المعايير الدوائية (ICH Q3D) والبيئية صرامة.',
  workflowStepsEn: [
    'Sample Nebulization & Cyclonic Aerosol Conditioning (<10 µm droplets at 2°C)',
    'High-Temperature Argon Plasma Atomization & Excitation (6,000–10,000 K RF discharge)',
    'Dual-View Optical Photon Collection (Axial mode for sub-ppb traces, Radial mode for high matrix)',
    'Echelle Grating & Quartz Prism 2D Polychromator Dispersion (165–850 nm spectrum)',
    'Solid-State CID / CCD Sensor Focal Plane Detection with Anti-Blooming Protection',
    '[MS Add-on] Water-Cooled Sampler & Skimmer Cones Vacuum Supersonic Extraction',
    '[MS Add-on] Octapole Collision/Reaction Cell (CRC) with Helium KED Polyatomic Removal',
    '[MS Add-on] Hyperbolic Quadrupole Mass Filter & Discrete Dynode Pulse/Analog Detection'
  ],
  workflowStepsAr: [
    'إرذاذ العينة وتكييف الضباب الميكروسكوبي في حجرة الرذاذ الإعصارية المبردة (< 10 ميكرومتر عند 2 مئوية)',
    'التذرير والتأين والإثارة في بلازما غاز الآرغون فائقة الحرارة (6,000-10,000 كلفن بمولد RF)',
    'رصد فوتونات الانبعاث بالرؤية المزدوجة (المحورية للتراكيز النزرة، والقطرية للعينات المركزة والأملاح)',
    'التشتيت ثنائي الأبعاد بمحزوز إيشيل وموشور الكوارتز المتقاطع (165-850 نانومتر)',
    'التسجيل المتزامن بمصفوفة كواشف الحالة الصلبة CID/CCD المبردة عند -40 مئوية',
    '[إضافة مطياف الكتلة] استخلاص الأيونات بنفث فوق صوتي عبر مخاريط السحب والقشط المبردة بالماء',
    '[إضافة مطياف الكتلة] تفكيك التداخلات متعددة الذرات في خلية التصادم ثمانية الأقطاب بنمط Helium KED',
    '[إضافة مطياف الكتلة] الترشيح الكتلي رباعي الأقطاب والتكبير بمضاعف الإلكترونات ذي الأقطاب المنفصلة'
  ],
  components: [
    {
      id: 'icp_sample_intro',
      nameEn: 'Sample Introduction System (Peristaltic Pump & Spray Chamber)',
      nameAr: 'نظام إدخال العينة (المضخة التمعجية وحجرة الرذاذ الإعصارية والمِرذاذ)',
      subtitleEn: 'Sample Introduction & Hydraulics',
      subtitleAr: 'نظام الإدخال والهيدروليك الهوائي',
      roleType: 'core',
      visualKey: 'sample_intro',
      descriptionEn:
        'Computer-controlled multi-channel peristaltic pump, inert concentric glass/PFA nebulizer, and Peltier-cooled cyclonic spray chamber creating a uniform fine aerosol (<10 µm) while draining excess droplet waste.',
      descriptionAr:
        'مضخة تمعجية دقيقة متعددة القنوات متصلة بمرذاذ زجاجي أو بوليمري متراكز وحجرة رذاذ إعصارية مبردة بنظام بلتييه لتوليد ضباب ناعم متجانس (أقل من 10 ميكرومتر) مع تصريف قطرات الرذاذ الكبيرة إلى النفايات.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition & Purpose',
          labelAr: 'التعريف والغرض الأساسي',
          iconName: 'Droplets',
          titleEn: 'Sample Aerosol Generation & Transport Mechanics',
          titleAr: 'توليد رذاذ العينة الدقيق وآلية النقل الهيدروليكي',
          briefEn:
            'A precision hydraulic and aerodynamic interface that converts liquid sample solutions into a microscopic, respirable aerosol suitable for plasma ionization.',
          briefAr:
            'واجهة هيدروليكية وهوائية دقيقة مسؤولة عن تحويل محاليل العينات السائلة إلى رذاذ ميكروسكوبي متجانس قابل للتبخير والتأين داخل شعلة البلازما.',
          explanationEn:
            'Liquid samples cannot be directly injected into a 10,000 K plasma without instantly extinguishing the discharge. The sample introduction assembly uses a 3-to-12 roller peristaltic pump feeding sample solution through flared Tygon/Santoprene tubing at 0.5–2.0 mL/min into a high-efficiency concentric nebulizer. High-velocity argon gas (0.5–1.0 L/min) shears the liquid stream via the Bernoulli effect into droplets. Inside the cyclonic spray chamber, centrifugal momentum removes large droplets (>10 µm) down the peristaltic waste drain, allowing only the finest aerosol fraction (1–3% of total aspirated volume) to reach the plasma injector tube.',
          explanationAr:
            'لا يمكن حقن العينات السائلة بصورة مباشرة في بلازما حرارتها 10,000 كلفن لتجنب إخماد الشعلة وتبريدها الفجائي. لذلك يعتمد نظام الإدخال على مضخة تمعجية مزودة ببكرات دقيقة لدفع السائل عبر أنابيب متخصصة بمعدل 0.5 إلى 2.0 مل/دقيقة نحو مرذاذ متراكز. يندفع غاز الآرغون المضغوط بسرعة فائقة ليقص تيار السائل محولاً إياه إلى قطرات مجهرية. تقوم حجرة الرذاذ الإعصارية بطرد القطرات الثقيلة والأكبر من 10 ميكرومتر نحو مخرج النفايات بقوة الطرد المركزي، بينما يمر الرذاذ فائق النعومة (يمثل 1-3% فقط من حجم العينة) إلى أنبوب الحقن المركزي داخل الشعلة.'
        },
        {
          id: 'how_it_works',
          labelEn: 'Mechanism of Action',
          labelAr: 'آلية العمل والتفتيت الهيدروديناميكي',
          iconName: 'Activity',
          titleEn: 'Peltier Temperature Stabilization & Aerosol Sorting',
          titleAr: 'التثبيت الحراري بنظام بلتييه وتصنيف القطرات الإعصاري',
          briefEn:
            'Cyclonic flow sorting combined with Peltier thermoelectric cooling to 2°C stabilizes solvent vapor pressure and minimizes organic/volatile matrix interferences.',
          briefAr:
            'فرز إعصاري للقطرات مع تبريد كهروحراري عند 2 مئوية لتثبيت ضغط بخار المذيب وتقليل تشويش المذيبات العضوية والمتطايرة.',
          explanationEn:
            'The cyclonic spray chamber introduces the nebulized stream tangentially. Centrifugal force drives heavier droplets to the outer glass walls where they coalesce and gravity-drain through a liquid-sealed U-tube. Lighter droplets are carried upward into the central vortex toward the quartz injector. Operating the spray chamber at 2°C via a solid-state Peltier chiller reduces water/solvent vapor loading onto the plasma by over 60%, drastically improving RF coupling efficiency, reducing polyatomic oxide formation (e.g. CeO+/Ce ratio in MS mode), and enhancing emission signal-to-noise ratio.',
          explanationAr:
            'تدخل قطرات الرذاذ حجرة الرذاذ الإعصارية بشكل مماسي، فتجبر قوى الطرد المركزي القطرات الكبيرة على الاصطدام بالجدران والتجمع للتصريف عبر أنبوب U مائي مانع لتسرب الغاز. أما القطرات متناهية الصغر فتصعد في الدوامة المركزية نحو شعلة البلازما. يضمن تبريد الحجرة عند درجتين مئويتين بواسطة رقائق بلتييه خفض ضغط بخار الماء والمذيبات بنسبة تتجاوز 60%، مما يحافظ على ثبات طاقة البلازما، ويقلل جذرياً تشكل الأكاسيد المتداخلة في نمط الكتلة، ويرفع نسبة الإشارة إلى الضجيج.'
        },
        {
          id: 'materials',
          labelEn: 'Engineering Materials',
          labelAr: 'المواد الهندسية والتوافق الكيميائي',
          iconName: 'ShieldCheck',
          titleEn: 'High-Purity Inert Polymer & Quartz Metallurgy',
          titleAr: 'بوليمرات خاملة فائقة النقاء وكوارتز بصري متقدم',
          briefEn:
            'Borosilicate glass, PFA (perfluoroalkoxy), and sapphire injectors designed for hydrofluoric acid (HF) and high-dissolved-solids tolerance.',
          briefAr:
            'زجاج بوروسيليكات عالي النقاوة، ومواد PFA وسافير لمقاومة حمض الهيدروفلوريك (HF) والأملاح الذائبة العالية.',
          explanationEn:
            'Standard aqueous applications utilize high-purity borosilicate glass nebulizers and spray chambers with quartz injectors (2.0 mm internal diameter). For geological digestion, metallurgy, and semiconductor samples containing Hydrofluoric Acid (HF), an inert sample intro kit made of PFA/PTFE spray chamber, cross-flow PFA nebulizer, and high-purity single-crystal sapphire injector (1.8–2.4 mm ID) is installed to prevent quartz dissolution and silicon contamination.',
          explanationAr:
            'تستخدم المحاليل المائية القياسية مراذذ وحجرات مصنوعة من زجاج البوروسيليكات عالي النقاء وحواقن كوارتزية بقطر 2.0 مم. أما في العينات الجيولوجية والتعدينية وصناعة أشباه الموصلات التي تحتوي على حمض الهيدروفلوريك (HF) المذيب للزجاج، فيتم استبدال المنظومة بمجموعة خاملة بالكامل من PFA/PTFE وحاقن من الياقوت الأزرق (السافير) الأحادي البلورة بقطر 1.8-2.4 مم لمنع التآكل وتجنب تلوث العينات بالسليكون.'
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting & Faults',
          labelAr: 'الأعطال الشائعة والتشخيص',
          iconName: 'AlertCircle',
          titleEn: 'Nebulizer Clogging, Tubing Wear & Drain Leaks',
          titleAr: 'انسداد فوهة المرذاذ، واهتراء أنابيب الضخ، ومشاكل التصريف',
          briefEn:
            'Salting out of capillary orifices, peristaltic tubing flat spots, and air bubbles resulting in flickering signal and RSD degradation.',
          briefAr:
            'ترسب الأملاح على فوهة المرذاذ، وفقدان مرونة أنابيب الضخ التمعجي، ودخول فقاعات هواء تؤدي إلى تذبذب القراءات وارتفاع RSD.',
          explanationEn:
            'High Total Dissolved Solids (TDS > 1–2%) can cause salt encrustation at the concentric nebulizer tip, reducing aerosol generation and causing baseline drift. Peristaltic tubing loses elasticity after 48–72 hours of compression, producing pulsating flow and sample delivery ripples. Failure to maintain a liquid trap in the spray chamber drain allows room air to enter, perturbing plasma stoichiometry and causing plasma extinction.',
          explanationAr:
            'يؤدي ارتفاع الأملاح الكلية الذائبة (TDS > 1-2%) إلى ترسب البلورات الملحية على الفوهة الشعرية للمرذاذ مسبباً هبوطاً تدريجياً في شدة الإشارة وانجراف خط الأساس. تفقد أنابيب المضخة التمعجية مرونتها بعد 48 إلى 72 ساعة من العمل المتواصل مسببة نبضات في تدفق السائل. كما أن جفاف مصيدة السائل في أنبوب التصريف يسمح للهواء الخارجي بالتسرب مسبباً اضطراب شعلة البلازما أو انطفاءها المفاجئ.'
        }
      ]
    },
    {
      id: 'icp_rf_generator',
      nameEn: 'Solid-State RF Generator & Induction Load Coil (27.12 / 40.68 MHz)',
      nameAr: 'مولد الترددات الراديوية الحالة الصلبة وملف الحث النحاسي المبرد بالماء',
      subtitleEn: 'Plasma Power & RF Electrodynamics',
      subtitleAr: 'طاقة البلازما والكهروديناميكا الراديوية',
      roleType: 'core',
      visualKey: 'rf_generator',
      descriptionEn:
        'High-efficiency solid-state RF generator (750–1600 W, 27.12 or 40.68 MHz) coupled with a dynamic impedance matching network and gold/silver-plated water-cooled copper induction load coil.',
      descriptionAr:
        'مولد ترددات راديوية عالي الكفاءة ذو حالة صلبة (750-1600 واط، بتردد 27.12 أو 40.68 ميغاهرتز) متصل بشبكة مواءمة المعاوقة وملف حث نحاسي مبرد بالماء ومطلي بالذهب أو الفضة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition & Theory',
          labelAr: 'التعريف والنظرية الكهرومغناطيسية',
          iconName: 'Zap',
          titleEn: 'Electromagnetic Energy Coupling & Plasma Sustenance',
          titleAr: 'اقتران الطاقة الكهرومغناطيسية واستدامة التفريغ البلازمي',
          briefEn:
            'Generates high-frequency alternating magnetic fields that accelerate free electrons and ionize argon gas through continuous avalanche collisions.',
          briefAr:
            'توليد مجال مغناطيسي عالي التردد يؤدي إلى تسريع الإلكترونات الحرة وتأيين ذرات غاز الآرغون بسلسلة تصادمات متعاقبة ومستدامة.',
          explanationEn:
            'The RF generator delivers oscillation energy (typically at ISM frequency 27.12 MHz or 40.68 MHz) into a 2-to-4 turn hollow copper induction coil wrapped around the quartz torch. The alternating RF current creates a high-density, rapidly oscillating axial magnetic field within the torch. A high-voltage Tesla spark initiates a seed burst of electrons into the argon flow. Accelerated by the induced electric eddy currents, electrons collide with argon atoms (ionization energy 15.76 eV), initiating an intense avalanche ionization cascade that sustains a self-stabilizing toroidal plasma.',
          explanationAr:
            'يولد جهاز RF طاقة ترددية متناوبة (عادة بتردد 27.12 أو 40.68 ميغاهرتز المعتمد دولياً) تسري في ملف حث نحاسي مجوف مكون من 2 إلى 4 لفات يحيط بشعلة الكوارتز. يولد هذا التيار مجالاً مغناطيسياً محورياً عالي الشدة وسريع التذبذب. تطلق شمعة تسلا شرارة كهربائية أولية لتزويد الغاز بإلكترونات حرة تبدأ في التسارع بفعل التيارات الإعصارية المحتثة، فتصطدم بذرات الآرغون وتؤينها (طاقة تأين الآرغون 15.76 إلكترون فولت)، مما يطلق تفريغاً متسلسلاً مستداماً يشكل سحابة البلازما الدائرية (Toroidal Shape).'
        },
        {
          id: 'how_it_works',
          labelEn: 'Auto-Tuning & Dynamic Matching',
          labelAr: 'المواءمة التلقائية وتثبيت المعاوقة',
          iconName: 'Gauge',
          titleEn: 'Solid-State Impedance Matching Network',
          titleAr: 'شبكة مواءمة المعاوقة ومواجهة تغيرات المصفوفة',
          briefEn:
            'Dynamic variable capacitors and frequency agility compensate in milliseconds for solvent evaporation and matrix transitions (aqueous vs organic solvents).',
          briefAr:
            'مكثفات متغيرة ذكية واستجابة ترددية فائقة السرعة لمواءمة المعاوقة خلال أجزاء من الثانية عند تغير طبيعة المذيب (مائي أو عضوي).',
          explanationEn:
            'The impedance of an argon plasma changes dynamically when volatile solvents, high salts, or organic matrices (like kerosene or ethanol) are introduced. Solid-state RF systems monitor forward and reflected RF power in real-time. Dynamic servo-motor capacitors or digital frequency-hopping algorithms match the output impedance to 50 ohms within 20 milliseconds, keeping reflected power below 5 watts and preventing plasma cut-out during heavy solvent loading.',
          explanationAr:
            'تتغير معاوقة البلازما الكهربائية لحظياً عند إدخال مذيبات متطايرة أو أملاح كثيفة أو زيوت بترولية. تقوم دائرة التوجيه المتقدمة بمراقبة القدرة المتقدمة والقدرة المنعكسة في الوقت الحقيقي. تقوم مكثفات ميكانيكية دقيقة أو خوارزميات تعديل التردد بمطابقة المعاوقة عند 50 أوم خلال 20 مللي ثانية فقط، مما يبقي الطاقة المنعكسة تحت 5 واط ويضمن بقاء الشعلة مستقرة حتى عند حقن المذيبات العضوية الصعبة.'
        },
        {
          id: 'safety',
          labelEn: 'Safety & Cooling System',
          labelAr: 'أنظمة السلامة والتبريد المائي الحرج',
          iconName: 'ShieldCheck',
          titleEn: 'RF Shielding, Interlocks & Chiller Loop',
          titleAr: 'الحجب الكهرومغناطيسي، ومفاتيح الأمان، ودورة التبريد',
          briefEn:
            'Water cooling at 1.5 L/min prevents coil melting, while metallic Faraday cages attenuate RF radiation to safe industrial occupational limits.',
          briefAr:
            'تدفق ماء التبريد بمعدل 1.5 لتر/دقيقة لحماية الملف من الانصهار، مع قفص فاراداي لحجب الإشعاع الكهرومغناطيسي وضمان سلامة المشغلين.',
          explanationEn:
            'Due to the extreme thermal dissipation (up to 1600 W electrical power converted into heat), recirculating deionized water chilled to 18–20°C flows continuously through the hollow load coil interior. If coolant flow drops below 1.2 L/min, plasma chamber doors are opened, or exhaust airflow fails, redundant hardware interlocks instantly terminate RF generation in under 5 milliseconds to protect the instrument and personnel.',
          explanationAr:
            'نظراً لضخامة الطاقة الكهربائية المتحولة إلى حرارة، يتدفق ماء منزوع الأيونات مبرد عند 18-20 مئوية باستمرار داخل تجويف ملف الحث النحاسي. وإذا انخفض تدفق التبريد عن 1.2 لتر/دقيقة، أو فُتح باب حجرة الشعلة، أو انخفض سحب مدخنة الشفط، تقوم مفاتيح الأمان بفصل طاقة التردد الراديوي فوراً في أقل من 5 مللي ثانية لمنع انصهار الملف وحماية المشغل.'
        }
      ]
    },
    {
      id: 'icp_torch_plasma',
      nameEn: 'Demountable Quartz Torch & High-Temperature Argon Plasma (10,000 K)',
      nameAr: 'شعلة الكوارتز القابلة للتفكيك وبلازما غاز الآرغون فائقة الحرارة',
      subtitleEn: 'Plasma Generation & Excitation Core',
      subtitleAr: 'قلب توليد البلازما والإثارة الذرية',
      roleType: 'core',
      visualKey: 'plasma_torch',
      descriptionEn:
        'Three concentric quartz tubes establishing tangential argon gas streams to generate and isolate a doughnut-shaped plasma fireball at 6,000–10,000 K with distinct thermal/analytical zones.',
      descriptionAr:
        'ثلاثة أنابيب كوارتزية متحدة المركز لتوجيه تدفقات غاز الآرغون الدوامية وتوليد شعلة بلازما حلقية الشكل بحرارة تصل إلى 10,000 كلفن بمناطق حرارية وتحليلية متباينة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition & Anatomy',
          labelAr: 'التركيب التشريحي ومناطق البلازما الحرارية',
          iconName: 'Flame',
          titleEn: 'Tri-Centric Quartz Structure & Thermal Zones',
          titleAr: 'الهيكل الثلاثي للكوارتز وتوزيع المناطق التحليلية',
          briefEn:
            'Outer coolant tube, intermediate auxiliary tube, and central injector tube creating a stable toroidal plasma discharge.',
          briefAr:
            'أنبوب تبريد خارجي، وأنبوب وسطي مساعد، وأنبوب حقن مركزي يشكلون شعلة بلازما دائرية مستقرة ومتوازنة.',
          explanationEn:
            'The ICP torch comprises three concentric tubes: (1) The outer tube carries high-velocity tangential coolant argon (12–18 L/min), creating a vortex that isolates the 10,000 K plasma fireball from melting the quartz walls; (2) The intermediate tube carries auxiliary argon (0.2–1.5 L/min) to position the base of the plasma away from the injector tip; (3) The central injector tube (quartz, alumina, or sapphire, 1.5–2.5 mm ID) carries nebulizer argon (0.5–1.0 L/min) that punches a central cool channel through the toroidal plasma, introducing the aerosol for desolvation, atomization, excitation, and ionization.',
          explanationAr:
            'تتكون شعلة البلازما من ثلاثة أنابيب متحدة المركز: (1) الأنبوب الخارجي يمرر تيار التبريد الدوامي (12-18 لتر/دقيقة) لعزل الشعلة ومنع انصهار جدران الكوارتز؛ (2) الأنبوب الأوسط يمرر غاز الآرغون المساعد (0.2-1.5 لتر/دقيقة) لرفع قاعدة الشعلة بعيداً عن رأس الحاقن؛ (3) أنبوب الحقن المركزي ينقل رذاذ العينة عبر قناة مركزية تخترق قلب الشعلة الحلقية، حيث تخضع جزيئات العينة للتبخير السريع ثم التفكك الذري والإثارة والتأين الكامل.'
        },
        {
          id: 'how_it_works',
          labelEn: 'Atomic Excitation & Emission Physics',
          labelAr: 'فيزياء الإثارة الذرية والانبعاث الضوئي والتأين',
          iconName: 'Sparkles',
          titleEn: 'Desolvation, Atomization, Excitation & Ionization Progression',
          titleAr: 'مراحل نزع المذيب والتذرير والإثارة وإطلاق الفوتونات',
          briefEn:
            'As droplets traverse the analytical zone (6,000–8,000 K), solvent evaporates in microseconds, salts vaporize, molecules dissociate into atoms, and valence electrons jump to higher energy levels.',
          briefAr:
            'خلال أجزاء من المليثانية داخل المنطقة التحليلية، يتبخر المذيب وتتفكك الجزيئات إلى ذرات حرة تُثار إلكتروناتها وتطلق فوتونات ضوئية ذات طاقة محددة تميز كل عنصر.',
          explanationEn:
            'Upon entering the preheating zone (PHZ ~2,000 K), solvent evaporates leaving solid micro-particles. In the initial radiation zone (IRZ ~6,000 K), vaporization and dissociation into ground-state atoms occur. In the normal analytical zone (NAZ ~7,000–8,000 K, located 10–18 mm above the load coil), violent collisions with argon ions and electrons pump valence electrons to excited states (OES detection) or completely strip electrons creating singly-charged positive ions M+ (MS detection). As excited electrons relax back to lower energy levels, they emit discrete photons whose wavelengths define the element (qualitative) and whose photon flux measures concentration (quantitative).',
          explanationAr:
            'بمجرد دخول الرذاذ إلى منطقة التسخين المسبق (نحو 2000 كلفن) يتبخر المذيب تاركاً بلورات دقيقة. وفي منطقة الإشعاع الأولي (نحو 6000 كلفن) تتحول البلورات إلى بخار ذري وتتفكك الجزيئات إلى ذرات في حالتها الأرضية. وعند وصولها إلى المنطقة التحليلية الأساسية (7000-8000 كلفن) تتصادم الذرات مع إلكترونات وأيونات الآرغون فتكتسب طاقة تقفز بإلكتروناتها إلى مدارات مثارة (في OES) أو تفقد إلكتروناً لتتحول إلى أيونات موجبة أحادية الشحنة M+ (في MS). وعند عودة الإلكترونات المثارة إلى مداراتها تطلق فوتونات ذات أطوال موجية محددة تمثل البصمة الذرية الفريدة لكل عنصر، وتتناسب شدتها طردياً مع التركيز.'
        },
        {
          id: 'maintenance',
          labelEn: 'Torch Maintenance & Devitrification',
          labelAr: 'صيانة الشعلة وظاهرة تفكك الكوارتز (Devitrification)',
          iconName: 'RotateCcw',
          titleEn: 'Cleaning Protocols & Chemical Lifespan',
          titleAr: 'بروتوكولات التنظيف المعتمدة وعمر الكوارتز التشغيلي',
          briefEn:
            'Acid bath soaking (20% HNO3), ultrasonic cleaning, and periodic injector decoking to prevent white cristobalite recrystallization and torch devitrification.',
          briefAr:
            'النقع في حمض النيتريك 20%، والتنظيف بالأمواج فوق الصوتية، وإزالة الكربون لمنع تشكل بلورات الكريستوبالايت البيضاء وتلف الكوارتز.',
          explanationEn:
            'High sodium, potassium, or calcium levels catalyze quartz devitrification at plasma temperatures, causing the clear amorphous silica to convert into brittle, opaque cristobalite. Torches must be inspected daily. Weekly cleaning involves soaking in 20% trace-metal grade nitric acid for 2 hours, thorough rinsing with 18.2 MΩ·cm Milli-Q water, and complete drying. Inspect the injector tip for carbon deposits or salt chips before lighting.',
          explanationAr:
            'تتسبب الأملاح القلوية (مثل الصوديوم والكالسيوم) في تحفيز ظاهرة تفكك الكوارتز (Devitrification) حيث يتحول الكوارتز الشفاف بفعل الحرارة إلى شكل بلوري هش أبيض معتم يُعرف بالكريستوبالايت. يتطلب الحفاظ على الشعلة نقعها أسبوعياً في حمض نيتريك نقي بنسبة 20% لمدة ساعتين، ثم الشطف بماء فائق النقاوة (18.2 ميغا أوم) والتجفيف التام. كما يجب فحص فوهة الحاقن يومياً للتأكد من خلوها من ترسبات الكربون والأملاح المتراكمة.'
        }
      ]
    },
    {
      id: 'icp_gas_controller',
      nameEn: 'Digital Mass Flow Controllers (Coolant, Auxiliary & Nebulizer Argon MFCs)',
      nameAr: 'متحكمات التدفق الكتلي الرقمية لغاز الآرغون (غاز التبريد والمساعد والإرذاذ)',
      subtitleEn: 'Pneumatics & Gas Delivery',
      subtitleAr: 'الأنظمة الهوائية وتوزيع الغازات',
      roleType: 'core',
      visualKey: 'epc_controller',
      descriptionEn:
        'Thermal digital mass flow controllers (MFC) regulating ultra-high purity argon (99.999%) across Coolant (12–18 L/min), Auxiliary (0.2–1.5 L/min), and Nebulizer channels with 0.01 L/min precision.',
      descriptionAr:
        'متحكمات تدفق كتلي حرارية رقمية فائقة الدقة تضبط تدفق غاز الآرغون عالي النقاوة (99.999%) عبر مسارات التبريد والمساعد والإرذاذ بدقة تصل إلى 0.01 لتر/دقيقة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Gas Circuitry & Channels',
          labelAr: 'مسارات الغازات ووظائف التحكم الرقمي',
          iconName: 'Gauge',
          titleEn: 'Argon Distribution & Precision Pneumatic Control',
          titleAr: 'توزيع خطوط الآرغون والتحكم الهوائي الدقيق',
          briefEn:
            'Regulates cylinder supply pressure (5–7 bar) into three dedicated internal flow loops that dictate plasma ignition, stability, and aerosol transit velocity.',
          briefAr:
            'تنظيم ضغط الغاز القادم من الأسطوانات (5-7 بار) وتوزيعه إلى ثلاثة خطوط داخلية تحدد شروط إشعال البلازما واستقرارها وسرعة عبور العينة.',
          explanationEn:
            'ICP instruments consume 15–20 L/min of ultra-pure argon during active operation. The electronic pneumatic controller splits the supply into: (1) Plasma/Coolant flow (12–18 L/min), maintaining the vortex and cooling the quartz; (2) Auxiliary flow (0.2–1.5 L/min), elevating the plasma discharge off the injector to prevent melt-down; (3) Nebulizer flow (0.5–1.0 L/min), controlling the Bernoulli velocity, droplet size distribution, and central channel aerosol residence time.',
          explanationAr:
            'يستهلك جهاز البلازما بين 15 و 20 لتر/دقيقة من غاز الآرغون عالي النقاوة أثناء التحليل. تقوم متحكمات التدفق الكتلي بتقسيم الغاز بدقة متناهية: (1) تدفق التبريد (12-18 لتر/دقيقة) لتكوين الدوامة وحماية الشعلة؛ (2) التدفق المساعد (0.2-1.5 لتر/دقيقة) لإبعاد قاعدة الشعلة عن فوهة الحاقن؛ (3) تدفق الإرذاذ (0.5-1.0 لتر/دقيقة) للتحكم في سرعة تفتيت السائل وحجم القطرات وزمن مكوث الذرات داخل القناة التحليلية للبلازما.'
        },
        {
          id: 'how_it_works',
          labelEn: 'Thermal Mass Flow Sensor Principle',
          labelAr: 'مبدأ مجس التدفق الكتلي الحراري',
          iconName: 'Sliders',
          titleEn: 'Capillary Thermal Transfer & Solenoid Balancing',
          titleAr: 'الانتقال الحراري الشعري والموازنة الكهرومغناطيسية',
          briefEn:
            'A bypass capillary heating coil measures gas mass velocity independent of ambient temperature and barometric pressure variations.',
          briefAr:
            'ملف تسخين شعري يقيس السرعة الكتلية الفعلية للغاز بمعزل عن تغيرات درجة حرارة الغرفة والضغط الجوي المحيط.',
          explanationEn:
            'Unlike primitive mechanical rotameters that vary with ambient temperature and atmospheric pressure, electronic MFCs direct a fraction of the gas stream through a heated capillary sensor tube. Resistance thermometers measure upstream and downstream heat dissipation, yielding true mass flow in standard liters per minute (SLPM). A closed-loop PID microcontroller adjusts a proportional electromagnetic solenoid valve in milliseconds to eliminate flow fluctuations.',
          explanationAr:
            'على خلاف مقاييس التدفق الميكانيكية القديمة التي تتأثر بالحرارة والضغط الجوي، يمرر مجس MFC جزءاً دقيقاً من الغاز عبر أنبوب شعري مسخن. تقيس مجسات المقاومة الحرارية فرق درجات الحرارة قبل وبعد المسخن لحساب التدفق الكتلي الفعلي بدقة متناهية. ثم يقوم معالج PID بضبط صمام كهرومغناطيسي تناسبي خلال أجزاء من الثانية لتعويض أي هبوط في الضغط وتوفير تدفق ثابت تماماً.'
        }
      ]
    },
    {
      id: 'icp_dual_view_optics',
      nameEn: 'Dual-View Optical Interface (Axial & Radial Plasma Viewing Modes)',
      nameAr: 'الواجهة البصرية المزدوجة (الرؤية المحورية للمستويات النزرة والرؤية القطرية للعينات المركزة)',
      subtitleEn: 'Optical Transfer & Plasma Interfacing',
      subtitleAr: 'النقل البصري وواجهة رصد البلازما',
      roleType: 'core',
      visualKey: 'optical_spectrometer',
      descriptionEn:
        'Computer-switched optical transfer system with a shear gas nozzle, allowing automatic selection between Axial viewing (5–10x higher sensitivity for sub-ppb traces) and Radial viewing (extended linearity up to percentages).',
      descriptionAr:
        'منظومة بصرية متطورة متحكم بها حاسوبياً ومزودة بنفاثة غاز قاصة، تتيح التبديل التلقائي بين الرؤية المحورية (حساسية أعلى بـ 5-10 أضعاف للتراكيز النزرة) والرؤية القطرية (مجال خطي واسع للنسب المئوية العالية).',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Dual-View Optical Concept',
          labelAr: 'مفهوم الرؤية البصرية المزدوجة ومزاياها',
          iconName: 'Eye',
          titleEn: 'Axial vs Radial Viewing Geometry Comparison',
          titleAr: 'مقارنة بين هندسة الرؤية المحورية والأفقية القطرية',
          briefEn:
            'Axial mode looks directly down the central plasma channel for maximum path length, while Radial mode views across the side for matrix-tolerant high-concentration samples.',
          briefAr:
            'تنظر الرؤية المحورية بطول القناة المركزية لمضاعفة مسار الضوء، بينما ترصد الرؤية القطرية جانب الشعلة لتفادي إشباع الكاشف في العينات المركزة.',
          explanationEn:
            'In modern dual-view ICP-OES instruments, optical geometry is dynamically tailored for each analytical wavelength: (1) Axial Viewing positions optics directly along the central axis of the horizontal or vertical plasma torch. By collecting photons along the full 15–20 mm length of the analytical channel, photon collection increases by 5 to 10 fold, reaching sub-ppb detection limits for toxic trace metals (Pb, Cd, As); (2) Radial Viewing points the optics perpendicularly across the plasma fireball, sampling a thin cross-section with lower background emissions and expanding the linear dynamic range up to 5 orders of magnitude for major elements (Na, Ca, Mg, Fe at hundreds of ppm).',
          explanationAr:
            'في أجهزة ICP-OES الحديثة ذات الرؤية المزدوجة، يتم تحديد نمط الرصد برمجياً لكل طول موجي على حدة: (1) الرؤية المحورية (Axial) ترصد الضوء على طول المحور المركزي للشعلة، مما يجمع الفوتونات على امتداد مسار 15-20 مم كاملاً، ليرفع الحساسية بمقدار 5 إلى 10 أضعاف ويوفر حدود كشف تصل إلى أجزاء في المليار للعناصر النزرة السامة؛ (2) الرؤية القطرية (Radial) ترصد الشعلة بشكل عمودي من الجانب، وتأخذ مقطعاً عرضياً ضيقاً يقلل انبعاثات الخلفية ويتيح قياس العناصر الرئيسية ذات التراكيز العالية (كالصوديوم والكالسيوم والحديد بنسب مئوية) دون إشباع الكاشف.'
        },
        {
          id: 'how_it_works',
          labelEn: 'Shear Gas & Cold Tail-Flame Elimination',
          labelAr: 'نفاثة الغاز القاصة وإزالة ذيل الشعلة البارد',
          iconName: 'Wind',
          titleEn: 'Counter-Current Air/Nitrogen Shear Gas Jet',
          titleAr: 'نفاثة الهواء أو النيتروجين المضغوط لقص ذيل الشعلة المبرد',
          briefEn:
            'A high-speed jet of compressed dry air or nitrogen cuts across the tip of the plasma to eliminate self-absorption and recombination interferences.',
          briefAr:
            'تيار نفاث عالي السرعة من الهواء المضغوط أو النيتروجين يقص طرف البلازما لمنع الامتصاص الذاتي وتبريد الأطوار المتداخلة.',
          explanationEn:
            'When viewing a plasma axially, the cold recombining plume at the tail-flame creates significant spectral interferences, self-absorption dips, and chemical oxide recombination. A precision ceramic shear gas nozzle blows a knife-like jet of clean dry compressed air (or N2) perpendicular to the torch tip at 20–25 L/min. This shears off the cold tail-flame cleanly, allowing the axial optics to view directly into the hot, non-recombining analytical zone without damaging optical transfer windows.',
          explanationAr:
            'عند النظر إلى الشعلة محورياً، يتسبب ذيل البلازما الخارجي المبرد في حدوث امتصاص ذاتي للضوء الصادر وتشكل تداخلات كيميائية معقدة. يتم وضع فوهة خزفية تنفث سكيناً هوائياً عالي السرعة (20-25 لتر/دقيقة) لقص ذيل الشعلة البارد واستئصاله فوراً، مما يتيح للبصريات رؤية قلب المنطقة التحليلية الساخنة مباشرة دون أي تشويش طيفي أو تبريد للغازات.'
        }
      ]
    },
    {
      id: 'icp_echelle_polychromator',
      nameEn: 'High-Resolution Echelle Polychromator & Prism Cross-Disperser',
      nameAr: 'مونوكروماتور / بوليكروماتور إيشيل عالي التمايز وموشور التشتيت المتقاطع',
      subtitleEn: 'Optical Dispersive Spectrometer',
      subtitleAr: 'المطياف البصري المشتت للتفريق',
      roleType: 'core',
      visualKey: 'optical_spectrometer',
      descriptionEn:
        'Thermostatted, argon/nitrogen-purged polychromator utilizing an Echelle grating and cross-dispersion quartz/CaF2 prism to generate a high-resolution 2D spectral echellogram (165–850 nm).',
      descriptionAr:
        'مقياس طيف بصري محكم العزل ومطهر بغاز الآرغون أو النيتروجين، يعتمد على محزوز إيشيل وموشور تفريق متقاطع لتوليد طيف ثنائي الأبعاد (Echellogram) عالي التمايز عبر المجال 165-850 نانومتر.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Echelle Optical Principles',
          labelAr: 'مبدأ تشتيت إيشيل ثنائي الأبعاد',
          iconName: 'Layers',
          titleEn: 'Two-Dimensional Spatial Dispersion Geometry',
          titleAr: 'التشتيت المكاني ثنائي الأبعاد وتفريق الرتب الطيفية',
          briefEn:
            'Echelle coarse groove grating operates at high diffraction orders (m = 30 to 120), while a cross-dispersing prism separates overlapping orders into a compact 2D focal grid.',
          briefAr:
            'محزوز إيشيل ذو الحزوز الخشنة يعمل عند رتب حيود عليا (m=30 إلى 120)، وموشور تشتيت متقاطع يفصل الرتب المتداخلة فوق مصفوفة ثنائية الأبعاد.',
          explanationEn:
            'Traditional linear diffraction gratings require multi-meter focal lengths to separate closely spaced atomic emission lines (e.g. Fe 238.204 nm vs Fe 238.211 nm). The Echelle polychromator solves this using a coarse, blazed grating with steep blaze angles (~63.5°), operating at very high diffraction orders (n = 30 to 120). This provides extraordinary resolving power (<0.006 nm resolution at 200 nm). Because multiple orders overlap spatially, a fused silica or CaF2 prism placed orthogonal to the grating disperses orders along the Y-axis while the grating disperses wavelengths along the X-axis, projecting a complete 2D echellogram onto the detector array.',
          explanationAr:
            'تتطلب محزوزات الحيود الخطية التقليدية مسافات بؤرية ضخمة تصل لعدة أمتار للفصل بين الخطوط الطيفية المتقاربة جداً. يحل مقياس إيشيل هذه المعضلة باستخدام محزوز ذي زاوية ميلان حادة جداً (~63.5 درجة) يعمل عند رتب حيود عليا (من الرتبة 30 إلى 120)، مما يمنحه قدرة تمايز هائلة تقل عن 0.006 نانومتر عند طول موجة 200 نانومتر. ولمنع تداخل رتب الحيود فوق بعضها، يوضع موشور كوارتزي بزاوية عمودية على المحزوز لتفريق الرتب على المحور الصادي بينما يفرق المحزوز الأطوال الموجية على المحور السيني، لينتج مخطط طيفي ثنائي الأبعاد فائق الوضوح.'
        },
        {
          id: 'safety',
          labelEn: 'Purge Gas & Vacuum Optical Tank',
          labelAr: 'تطهير الحجرة البصرية بالأرجون/النيتروجين لقياس VUV',
          iconName: 'ShieldCheck',
          titleEn: 'Deep UV Transmission (165–190 nm) & Atmospheric Absorption',
          titleAr: 'نفاذية الأشعة فوق البنفسجية العميقة وتفادي امتصاص الأكسجين',
          briefEn:
            'Atmospheric oxygen and moisture absorb UV photons below 190 nm. The optical chamber is continuously purged with high-purity argon or nitrogen to measure critical elements like P, S, B, and Cl.',
          briefAr:
            'يمتص أكسجين الهواء والرطوبة الفوتونات دون 190 نانومتر، لذا تُطهر الحجرة البصرية باستمرار بغاز الآرغون أو النيتروجين لقياس عناصر مثل الكبريت والفوسفور والبورون والكلور.',
          explanationEn:
            'Critical analytical lines for non-metals and metalloids lie in the vacuum ultraviolet (VUV) region: Sulfur (S 180.7 nm, 182.0 nm), Phosphorus (P 177.5 nm, 178.2 nm), Aluminum (Al 167.0 nm), and Halogens. Because ambient oxygen strongly absorbs light between 160 and 190 nm, the optical tank is thermally insulated at 35.0±0.1°C and purged with high-purity argon or nitrogen (or evacuated by a vacuum pump), allowing 100% transmission down to 165 nm.',
          explanationAr:
            'تقع أهم الخطوط الطيفية المميزة للعناصر اللافلزية في مجال الأشعة فوق البنفسجية العميقة (VUV): مثل الكبريت (180.7 نانومتر)، والفوسفور (177.5 نانومتر)، والألمنيوم (167.0 نانومتر). وبما أن أكسجين الهواء الجوي يمتص هذه الأطوال الموجية بالكامل، يتم عزل الحجرة البصرية حرارياً عند 35 درجة مئوية وتطهيرها المستمر بغاز الآرغون أو النيتروجين فائق النقاوة لضمان نفاذية ضوئية تامة حتى 165 نانومتر.'
        }
      ]
    },
    {
      id: 'icp_solid_detector',
      nameEn: 'Charge Injection Device (CID) / Segmented CCD Solid-State Detector',
      nameAr: 'كاشف الحالة الصلبة متعدد القنوات (مصفوفة CID أو CCD فائقة الدقة لرسم الإيشيلوغرام)',
      subtitleEn: 'Solid-State Photodetectors',
      subtitleAr: 'كواشف الفوتونات بالحالة الصلبة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Mega-pixel solid-state focal plane detector array cooled to -40°C by a multi-stage Peltier chiller, capturing full spectrum simultaneous emission across 165–850 nm with zero blooming.',
      descriptionAr:
        'مصفوفة كواشف حالة صلبة متطورة بملايين البيكسلات مبردة عند -40 مئوية بشرائح بلتييه، تسجل كامل الطيف الضوئي دفعة واحدة وبشكل متزامن دون أي تسرب ضوئي (Zero Blooming).',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Solid-State Sensor Technology',
          labelAr: 'تكنولوجيا مجسات الحالة الصلبة (CID مقابل CCD)',
          iconName: 'Cpu',
          titleEn: 'CID Random-Access Non-Destructive Readout vs Segmented CCD',
          titleAr: 'القراءة غير المتلفة لبيكسلات CID مقابل مصفوفات CCD المقسمة',
          briefEn:
            'Measures trace and high-concentration emission lines simultaneously by non-destructively sampling intense pixels while continuing exposure for weak signals.',
          briefAr:
            'قياس الخطوط الضعيفة والقوية في نفس اللحظة عبر القراءة المستقلة غير المتلفة للبيكسلات المشبعة مع استمرار تعريض الإشارات الخافتة.',
          explanationEn:
            'Unlike legacy photomultiplier tubes (PMTs) that only read pre-selected hardware exit slits, modern solid-state arrays capture the entire emission spectrum simultaneously. Charge Injection Devices (CID) allow random pixel addressing and non-destructive readout (NDRO): pixels monitoring major elements (high photons) can be read and cleared quickly, while pixels monitoring sub-ppb traces continue integrating charge for up to 30 seconds without blooming or cross-pixel bleeding. Alternatively, Segmented-array Charge-Coupled Devices (SCD) utilize hundreds of discrete subarrays positioned exactly over analytical lines for ultra-fast readout.',
          explanationAr:
            'على عكس صمامات التضخيم الضوئي القديمة (PMT) التي تقيس خطوطاً محددة سلفاً فقط، تسجل كواشف الحالة الصلبة الطيف كاملاً دفعة واحدة. تتميز كواشف CID بإمكانية الوصول العشوائي للبيكسلات والقراءة غير المتلفة (NDRO): فيتم قراءة وتفريغ البيكسلات التي تستقبل إشارات قوية للعناصر الرئيسية بسرعة، في حين تستمر البيكسلات الراصدة للشوائب النزرة في تجميع الشحنة الضوئية لمدة تصل إلى 30 ثانية دون أي تسرب للشحنة بين البيكسلات المتجاورة (Anti-blooming).'
        },
        {
          id: 'how_it_works',
          labelEn: 'Peltier Deep Cooling & Quantum Efficiency',
          labelAr: 'التبريد العميق بنظام بلتييه وكفاءة التحويل الكمي',
          iconName: 'Thermometer',
          titleEn: 'Thermal Dark Current Suppression at -40°C',
          titleAr: 'كبح تيار الظلام الحراري عند 40 درجة مئوية تحت الصفر',
          briefEn:
            'Three-stage solid-state thermoelectric cooling suppresses thermal electron generation, maximizing signal-to-noise ratio and stability.',
          briefAr:
            'تبريد كهروحراري ثلاثي المراحل يوقف الانبعاث الحراري التلقائي للإلكترونات، مما يخفض ضجيج الخلفية إلى أدنى مستوى ويرفع حساسية الجهاز.',
          explanationEn:
            'Silicon photodiode arrays experience spontaneous thermal electron excitation (dark current) at ambient temperature, which limits sensitivity for weak emission lines. Multi-stage Peltier thermoelectric modules chill the detector substrate down to -30°C to -45°C inside a sealed vacuum chamber with an anti-reflective sapphire window. Dark current is virtually eliminated, yielding a linear response across 8 orders of magnitude.',
          explanationAr:
            'تولد مصفوفات السيليكون إلكترونات حرارية تلقائية (تيار الظلام Dark Current) في درجات الحرارة العادية مما يشوش على الإشارات الضوئية الضعيفة. لذلك يتم تثبيت الكاشف داخل غرفة مفرغة مع نافذة سافير وتبريده بثلاث مراحل بلتييه متتالية حتى 40 درجة مئوية تحت الصفر، مما يقضي على تيار الظلام تماماً ويمنح الكاشف مجال استجابة خطي هائل يتجاوز 8 مراتب أسية.'
        }
      ]
    },
    {
      id: 'icp_ms_interface_cones',
      nameEn: '[MS Add-on] Vacuum Interface Cones (Nickel/Platinum Sampler & Skimmer Cones)',
      nameAr: '[إضافة مطياف الكتلة] واجهة التخلية المخروطية الهوائية (مخروط أخذ العينات ومخروط القشط)',
      subtitleEn: 'MS Hyphenation & Vacuum Extraction',
      subtitleAr: 'واجهة إضافة مطياف الكتلة واستخلاص التخلية',
      roleType: 'optional_config',
      visualKey: 'icp_ms_interface',
      descriptionEn:
        'Water-cooled aerodynamically sculpted Nickel or Platinum cones bridging the extreme pressure gap from atmospheric plasma (1 bar, 8,000 K) into intermediate vacuum (1.5–2.5 mbar) via supersonic jet expansion.',
      descriptionAr:
        'مخاريط هندسية فائقة الدقة من النيكل أو البلاتين مبردة بالماء، تعبر الفجوة الهائلة بين ضغط البلازما الجوي (1 بار، 8000 كلفن) وفراغ التخلية الأولي (1.5-2.5 ميلي بار) عبر تمدد نفاث فوق صوتي.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Interface Vacuum Physics',
          labelAr: 'فيزياء واجهة التخلية والتمدد فوق الصوتي',
          iconName: 'Zap',
          titleEn: 'Bridging Atmospheric Plasma to High-Vacuum Mass Spectrometry',
          titleAr: 'الربط الفيزيائي بين البلازما الجوية وغرفة الكتلة المفرغة',
          briefEn:
            'The core physical bridge of the MS add-on module that extracts ionized sample atoms directly out of the core plasma flame into high vacuum.',
          briefAr:
            'الجسر الفيزيائي الحرج لوحدة مطيافية الكتلة الإضافية، والمسؤول عن استخلاص الأيونات الموجبة مباشرة من قلب الشعلة ونقلها إلى الفراغ العالي.',
          explanationEn:
            'Coupling an atmospheric pressure argon plasma (1013 mbar, 8,000 K) with a high-vacuum mass spectrometer (10^-6 mbar) is the most challenging engineering feat in analytical chemistry. The MS interface consists of two coaxial cones mounted on a water-cooled copper flange: (1) The Sampler Cone (1.0 mm orifice) directly samples the center of the plasma flame; (2) The supersonic jet expands into an intermediate chamber evacuated to 1.5–2.5 mbar by an external rotary/dry vacuum pump; (3) The Skimmer Cone (0.4–0.5 mm orifice) samples the central supersonic "zone of silence" before the Mach disc shockwave, extracting a collimated beam of positive ions.',
          explanationAr:
            'يمثل نقل الأيونات من لهيب البلازما عند الضغط الجوي (1013 ميلي بار وحرارة 8000 كلفن) إلى داخل مطياف الكتلة المفرغ (10^-6 ميلي بار) قمة التحديات الهندسية. تتكون واجهة MS من مخروطين متطابقين محورياً مثبتين على قاعدة نحاسية مبردة بالماء: (1) مخروط أخذ العينات (Sampler Cone بفتحة 1.0 مم) يلامس قلب الشعلة؛ (2) يتمدد الغاز بنفث فوق صوتي داخل حجرة مفرغة عند 1.5-2.5 ميلي بار بواسطة مضخة ميكانيكية؛ (3) مخروط القشط (Skimmer Cone بفتحة 0.4-0.5 مم) يقتنص مركز الحزمة الأيونية قبل اصطدامها بموجة الصدمة (Mach Disc) لتمريرها كشعاع أيوني نقي نحو عدسات التوجيه.'
        },
        {
          id: 'materials',
          labelEn: 'Cone Metallurgy: Nickel vs Platinum',
          labelAr: 'علم مواد المخاريط: النيكل مقابل البلاتين',
          iconName: 'ShieldCheck',
          titleEn: 'Thermal Conductivity, Acid Resistance & Maintenance',
          titleAr: 'المقاومة الكيميائية للأحماض والتوصيل الحراري',
          briefEn:
            'Standard nickel cones for clean aqueous samples, versus platinum cones with copper cores for aggressive hydrofluoric acid (HF), sulfuric acid, and high organic matrices.',
          briefAr:
            'مخاريط النيكل القياسية للمحاليل المائية البسيطة، مقابل مخاريط البلاتين ذات القلب النحاسي لتحمل حمض الهيدروفلوريك (HF) والمصفوفات العضوية القاسية.',
          explanationEn:
            'Nickel cones provide outstanding thermal dissipation at lower operational costs for routine environmental and pharmaceutical testing in nitric acid matrices. However, aggressive acids like HF, concentrated HCl, or high organic solvents dissolve nickel and cause orifice erosion. Platinum-tipped cones (Pt insert bonded to a copper body) provide superior chemical resistance, longevity, and reduced metal background for ultra-pure semiconductor analysis.',
          explanationAr:
            'توفر مخاريط النيكل توصيلاً حرارياً ممتازاً وتكلفة اقتصادية ملائمة للتحاليل الروتينية البيئية والدوائية في أوساط حمض النيتريك. أما في العينات المحتوية على حمض الهيدروفلوريك (HF) أو المذيبات العضوية المعقدة، فيتم استخدام مخاريط ذات رأس بلاتيني (Platinum tipped) ملحومة على جسم نحاسي لمقاومة التآكل الكيميائي وإطالة العمر الافتراضي وضمان عدم تلوث العينات النزرة.'
        }
      ]
    },
    {
      id: 'icp_ms_collision_cell',
      nameEn: '[MS Add-on] Collision/Reaction Cell (CRC) with Kinetic Energy Discrimination (KED)',
      nameAr: '[إضافة مطياف الكتلة] خلية التصادم والتفاعل ثمانية الأقطاب مع ميزة التمييز بالطاقة الحركية',
      subtitleEn: 'MS Polyatomic Interference Removal',
      subtitleAr: 'إزالة التداخلات الطيفية متعددة الذرات في MS',
      roleType: 'optional_config',
      visualKey: 'collision_reaction_cell',
      descriptionEn:
        'Pressurized octapole/hexapole cell injecting pure Helium (He collision mode with KED) or reactive gases (H2/O2/NH3 reaction mode) to eliminate polyatomic spectral interferences like 40Ar16O+ on 56Fe and 40Ar35Cl+ on 75As.',
      descriptionAr:
        'حجرة ثمانية أو سداسية الأقطاب تحقن غاز الهيليوم النقي (نمط التصادم KED) أو غازات تفاعلية (H2/O2/NH3) لتفكيك التداخلات الأيونية متعددة الذرات مثل تداخل ArO+ على الحديد 56 و ArCl+ على الزرنيخ 75.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Polyatomic Interference Theory',
          labelAr: 'معضلة التداخلات متعددة الذرات في مطيافية الكتلة',
          iconName: 'Activity',
          titleEn: 'Spectral Overlaps from Plasma Argon, Solvents & Matrix',
          titleAr: 'تداخلات طيف الكتلة الناتجة عن بلازما الآرغون والمذيبات والأحماض',
          briefEn:
            'Plasma gases, water, and sample acids create polyatomic ions identical in mass-to-charge ratio (m/z) to target analyte elements.',
          briefAr:
            'تتحد ذرات الآرغون مع الأكسجين والكلور لتشكل أيونات تتطابق في كتلتها الاسمية مع العناصر المراد قياسها.',
          explanationEn:
            'In quadrupole ICP-MS, resolution is limited to nominal unit mass (0.7 amu), making it impossible to separate isobars conventionally. Major interferences include: 40Ar16O+ overlapping 56Fe+ (mass 56), 40Ar35Cl+ overlapping 75As+ (mass 75), 40Ar40Ar+ overlapping 80Se+ (mass 80), and 35Cl16O+ overlapping 51V+ (mass 51). The collision/reaction cell resolves this bottleneck, turning false positives into clean, unambiguous sub-ppt detections.',
          explanationAr:
            'في مطيافية الكتلة رباعية الأقطاب، تقتصر قدرة الفصل على وحدة كتلة ذرية واحدة (~0.7 amu)، مما يجعل فصل الأيونات المتطابقة في الكتلة الاسمية مستحيلاً بالمرشح وحده. ومن أبرز التداخلات: تداخل أيون 40Ar16O+ مع نظير الحديد 56Fe+، وتداخل 40Ar35Cl+ مع الزرنيخ 75As+، وتداخل 40Ar40Ar+ مع السيلينيوم 80Se+. تأتي خلية التصادم والتفاعل لحل هذه المعضلة وتحويل النتائج المشوشة إلى قراءات فائقة الدقة والنقاوة.'
        },
        {
          id: 'how_it_works',
          labelEn: 'Helium KED Mechanism (Kinetic Energy Discrimination)',
          labelAr: 'آلية التمييز بالطاقة الحركية (Helium KED Mechanism)',
          iconName: 'Zap',
          titleEn: 'Collision Cross-Section Sizing & Energy Barrier Filtering',
          titleAr: 'الحجم الجزيئي العرضي وحاجز الطاقة الكامن الانتقائي',
          briefEn:
            'Larger polyatomic ions collide more frequently with inert helium atoms, losing kinetic energy faster than compact monatomic ions, allowing a potential barrier to filter them out.',
          briefAr:
            'تصطدم الأيونات متعددة الذرات الأكبر حجماً بذرات الهيليوم بشكل متكرر فتفقد طاقتها الحركية، ليقوم حاجز جهد كهربائي خلف الخلية بمنع عبورها نحو الكاشف.',
          explanationEn:
            'Polyatomic interfering molecules (like ArO+ or ArCl+) have significantly larger physical collision cross-sections than elemental monatomic ions (like Fe+ or As+). In Helium KED mode, pure helium gas is introduced at 3–5 mL/min into the octapole cell. As ions transit the cell, polyatomic ions experience far more collisions, suffering a steep drop in kinetic energy. An electrostatic potential barrier (voltage offset of 2–4 V) at the cell exit allows the high-energy monatomic analyte ions to pass freely while repelling the decelerated polyatomic interferences.',
          explanationAr:
            'تمتلك الأيونات متعددة الذرات (مثل ArO+ أو ArCl+) حجماً فيزيائياً ومساحة تصادم أكبر بكثير من الأيونات أحادية الذرة المدمجة (مثل Fe+ أو As+). عند حقن غاز الهيليوم النقي بمعدل 3-5 مل/دقيقة داخل الخلية ثمانية الأقطاب، تصطدم الأيونات المتداخلة الكبيرة بذرات الهيليوم مرات عديدة فتفقد معظم طاقتها الحركية وسرعتها. يوضع حاجز جهد كهربائي عاكس (2-4 فولت) عند مخرج الخلية، فيسمح بمرور الأيونات الأصلية السريعة ويصد الأيونات المتداخلة البطيئة لتسقط وتتلاشى.'
        }
      ]
    },
    {
      id: 'icp_ms_quadrupole_detector',
      nameEn: '[MS Add-on] Hyperbolic Quadrupole Mass Filter & Discrete Dynode Electron Multiplier',
      nameAr: '[إضافة مطياف الكتلة] مرشح الكتلة رباعي الأقطاب وكاشف مضاعف الإلكترونات ذو الأقطاب المنفصلة',
      subtitleEn: 'MS Mass Separation & Detection',
      subtitleAr: 'فصل الكتلة والكشف الإلكتروني في MS',
      roleType: 'optional_config',
      visualKey: 'quadrupole_detector',
      descriptionEn:
        'High-precision molybdenum hyperbolic quadrupole rods driven by synchronized RF/DC electric fields, scanning 2 to 260 amu in milliseconds with a discrete-dynode electron multiplier operating in dual analog/pulse-counting modes.',
      descriptionAr:
        'أربعة قضبان هذلولية متوازية من الموليبدينوم تتحكم بها حقول كهربائية متناوبة ومستمرة لفصل الأيونات حسب نسبة الكتلة للشحنة (m/z) من 2 إلى 260 مع كاشف تضخيم إلكتروني مزدوج.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Quadrupole Mass Filtering Theory',
          labelAr: 'نظرية الترشيح الكتلي رباعي الأقطاب',
          iconName: 'Gauge',
          titleEn: 'Mathieu Stability Diagram & m/z Trajectory Resonance',
          titleAr: 'مخطط ماثيو للاستقرار ومسار الطنين الكهرومغناطيسي',
          briefEn:
            'Four parallel rods generate a dynamic hyperbolic quadrupole electric field that stabilizes only ions of one specific mass-to-charge ratio (m/z) to reach the detector.',
          briefAr:
            'تولد القضبان الأربعة حقلاً كهربائياً متذبذباً يسمح فقط للأيونات ذات نسبة محددة من الكتلة إلى الشحنة بسلوك مسار مستقر والوصول إلى الكاشف.',
          explanationEn:
            'The quadrupole mass filter consists of four precisely ground hyperbolic metal rods (molybdenum or gold-coated ceramics). Opposite pairs of rods receive a combination of direct current (DC) and radio frequency (RF) oscillating voltages (+[U + V·cos(ωt)] and -[U + V·cos(ωt)]). According to the Mathieu equation of ion motion, only ions possessing a specific mass-to-charge ratio (m/z) maintain a stable, non-colliding oscillating trajectory through the rods. All other ions oscillate with unstable amplitudes and discharge against the rods. Rapidly ramping the RF/DC voltage amplitudes scans the complete mass spectrum from Lithium-7 (m/z 7) to Uranium-238 (m/z 238) in less than 100 milliseconds.',
          explanationAr:
            'يتألف مرشح الكتلة من أربعة قضبان معدنية متوازية مصنوعة من الموليبدينوم فائق النقاء. يُطبق على كل زوج متقابل جهد كهربائي مستمر (DC) وجهد ترددي متناوب (RF). واستناداً إلى معادلة ماثيو لحركة الأيونات، فإن أيونات محددة فقط بنسبة معينة من الكتلة إلى الشحنة (m/z) تتبع مساراً لولبياً مستقراً يمر بين القضبان دون الاصطدام بها لتصل إلى الكاشف، بينما تصطدم بقية الأيونات بالقضبان وتفرغ شحنتها. ومن خلال المسح السريع لجهد التردد والجهد المستمر، يستطيع الجهاز مسح جدول العناصر كاملاً من الليثيوم 7 حتى اليورانيوم 238 في أقل من 100 مللي ثانية.'
        },
        {
          id: 'how_it_works',
          labelEn: 'Dual-Mode Electron Multiplier Detector',
          labelAr: 'كاشف مضاعف الإلكترونات ثنائي النمط (Pulse & Analog)',
          iconName: 'Sparkles',
          titleEn: 'Discrete Dynode Cascade & 9-10 Orders Linear Dynamic Range',
          titleAr: 'التضخيم المتسلسل بالأقطاب المنفصلة ومجال قياس خطي واسع',
          briefEn:
            'Converts single incoming ion impacts into a burst of 10^7 electrons via secondary electron emission, switching automatically between pulse counting (ppt) and analog current (ppm).',
          briefAr:
            'يحول اصطدام الأيون المفرد إلى حزمة من 10 ملايين إلكترون عبر الأقطاب المتتالية، متبدلاً تلقائياً بين عد النبضات (للتراكيز الشحيحة ppt) والتيار التماثلي (للتراكيز العالية ppm).',
          explanationEn:
            'Ions exiting the quadrupole strike a conversion dynode held at high negative potential (-1.5 to -2.0 kV), releasing secondary electrons. These electrons strike a series of 18–24 discrete dynodes, cascading exponentially into an amplification factor exceeding 10^7. At ultra-trace concentrations (sub-ppt to ppb), the detector operates in Digital Pulse Counting mode, registering individual ion impacts. At higher concentrations (ppm), the electronics seamlessly switch to Analog mode measuring continuous dynode current, extending the linear dynamic range across 10 orders of magnitude.',
          explanationAr:
            'تصطدم الأيونات الخارجة من رباعي الأقطاب بالقطب التحويلي الأول المشحون بجهد سالب عالٍ (-1.5 إلى -2.0 كيلو فولت)، مما يحرر إلكترونات ثانوية. تتسارع هذه الإلكترونات لتصطدم بسلسلة من 18 إلى 24 قطباً مضاعفاً (Dynodes)، لتتضاعف أضعافاً مضاعفة بمعامل تضخيم يتجاوز 10 ملايين ضعف. عند التراكيز متناهية الصغر، يعمل الكاشف بنمط عد النبضات الرقمي (Pulse Counting) لعد الأيونات فرداً فرداً. وعند ارتفاع التركيز، يتحول الكاشف تلقائياً وبسلاسة إلى النمط التماثلي (Analog Mode) لقياس شدة التيار، مما يمنح الجهاز مجالاً ديناميكياً خطياً هائلاً يصل إلى 10 مراتب أسية.'
        }
      ]
    },
    {
      id: 'icp_chiller_exhaust',
      nameEn: 'Closed-Loop Recirculating Chiller & Plasma Exhaust Vent Interlock',
      nameAr: 'وحدة التبريد بالماء المغلقة ونظام شفط العوادم وتفريغ الأبخرة الساخنة',
      subtitleEn: 'Utilities & Thermal Management',
      subtitleAr: 'المرافق الهندسية وإدارة الحرارة والتهوية',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Industrial refrigeration chiller providing 1.5–2.0 kW heat extraction for the RF coil, interface cones, and turbo pumps, paired with a dedicated exhaust duct moving 5–8 m³/min of hot corrosive argon fumes.',
      descriptionAr:
        'وحدة تبريد ميكانيكية صناعية بقدرة 1.5-2.0 كيلوواط لتبريد ملف الحث ومخاريط الواجهة ومضخات التخلية، مع مدخنة شفط لسحب 5-8 متر مكعب/دقيقة من غازات الآرغون الساخنة والأبخرة الحمضية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Utility Engineering',
          labelAr: 'المرافق الهندسية وإدارة الحرارة والتهوية',
          iconName: 'Thermometer',
          titleEn: 'Thermal Dissipation & Environmental Safety Interlocks',
          titleAr: 'تشتيت الطاقة الحرارية وحماية المختبر من الغازات الخانقة',
          briefEn:
            'Ensures baseline thermal stability and evacuates argon gas and hazardous toxic acid fumes generated by sample digestion and plasma excitation.',
          briefAr:
            'الحفاظ على الاستقرار الحراري للقطع الميكانيكية وتصريف غاز الآرغون الخانق والأبخرة الحمضية السامة الناتجة عن هضم العينات.',
          explanationEn:
            'The ICP torch dissipates intense heat into its housing. A dedicated closed-loop refrigerated chiller circulates deionized water (conductivity < 5 µS/cm) at 18.0±0.5°C through the RF load coil, solid-state generator cooling blocks, and in MS mode, through the copper interface cone housing and turbomolecular pump jackets. Simultaneously, a dedicated exhaust chimney with an optical vane airflow sensor pulls 5 to 8 cubic meters of air per minute out of the laboratory. If airflow drops below safe limits, the plasma shuts off instantly to prevent argon asphyxiation and ozone/NOx buildup.',
          explanationAr:
            'تبدد شعلة البلازما حرارة هائلة داخل حجرتها. تضخ وحدة التبريد المستقلة ماءً منزوع الأيونات عالي النقاوة بدرجة حرارة ثابتة 18±0.5 مئوية لتبريد ملف الحث، ومولد RF، وفي نمط MS تبرد كتلة المخاريط النحاسية وأغلفة المضخات الجزيئية المفرغة. وفي الوقت نفسه، تسحب مدخنة الشفط المجهزة بمجس تدفق هوائي ضوئي ما بين 5 و 8 أمتار مكعبة من الهواء في الدقيقة لطرد غاز الآرغون والأوزون وأكاسيد النيتروجين وبخار الأحماض خارج المختبر، وتفصل الشعلة آلياً في حال حدوث أي خلل في الشفط حمايةً للبيئة والعاملين.'
        }
      ]
    },
    {
      id: 'icp_workstation_software',
      nameEn: 'Analytical Workstation & Spectral/Mass Deconvolution Software',
      nameAr: 'محطة العمل الطيفية والكتلية مع برمجيات تصحيح التداخلات التلقائية',
      subtitleEn: 'Data Systems & Chemometrics',
      subtitleAr: 'معالجة البيانات والبرمجيات الكيميوترية',
      roleType: 'core',
      visualKey: 'mobile_phase',
      descriptionEn:
        'Advanced multi-technique analytical software suite automating calibration curves, internal standard corrections, Inter-Element Correction (IEC) in OES, and isotopic ratio deconvolution in MS.',
      descriptionAr:
        'حزمة برمجية تحليلية متقدمة تدير منحنيات المعايرة، والتصحيح بالمعايير الداخلية، وخوارزميات تصحيح التداخلات بين العناصر (IEC) في OES، وتفكيك التراكيب النظائرية في MS.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Software & Chemometrics',
          labelAr: 'المعالجة الكيميوترية وتصحيح التداخلات الطيفية',
          iconName: 'FileText',
          titleEn: 'IEC, Fast Automated Curve Fitting & 21 CFR Part 11 Compliance',
          titleAr: 'تصحيح التداخلات البصرية والكتلية والامتثال لمعايير 21 CFR Part 11',
          briefEn:
            'Real-time background subtraction, multi-component spectral fitting (MSF), and automated quality control protocols for high-throughput elemental analysis.',
          briefAr:
            'طرح خلفية الطيف في الوقت الحقيقي، ومطابقة الأطياف متعددة المكونات، والتحكم الآلي بالجودة وفق أشد المعايير الصيدلانية صرامة.',
          explanationEn:
            'The chromatography and spectroscopy data station coordinates simultaneous hardware control and quantitative chemometrics. For ICP-OES, it applies Inter-Element Correction (IEC) and Multi-Component Spectral Fitting (MSF) to deconvolve overlapping emission lines (such as iron or titanium interfering with cadmium or lead). In ICP-MS mode, it applies internal standardization (Sc, Y, In, Bi, Tb) to correct for physical viscosity and ionization suppression, while maintaining full electronic signatures, audit trails, and data integrity compliant with FDA 21 CFR Part 11.',
          explanationAr:
            'تنسق محطة العمل بين التحكم العتادي المتزامن والمعالجة الرياضية المتقدمة للبيانات. في نمط OES، تطبق البرمجيات خوارزميات تصحيح التداخل بين العناصر (IEC) والملاءمة الطيفية متعددة المكونات (MSF) للفصل الرياضي بين الخطوط الطيفية المتداخلة بشدة (مثل تداخل الحديد أو التيتانيوم على الكادميوم والرصاص). وفي نمط MS، تدير تصحيح المعايير الداخلية (مثل الإنديوم والإيتريوم والبزموت) لتعويض لزوجة العينات وكبح التأين، مع تطبيق مسار تدقيق كامل (Audit Trail) وتوقيعات إلكترونية مطابقة لمتطلبات 21 CFR Part 11 الصيدلانية.'
        }
      ]
    }
  ],
  structuralHotspots: [
    {
      id: 'hotspot_sample_intro',
      componentId: 'icp_sample_intro',
      labelEn: 'Peristaltic Pump & Spray Chamber',
      labelAr: 'المضخة التمعجية وحجرة الرذاذ',
      roleType: 'core',
      x: 0.18,
      y: 0.65,
    },
    {
      id: 'hotspot_plasma_torch',
      componentId: 'icp_torch_plasma',
      labelEn: 'Quartz Torch & Argon Plasma',
      labelAr: 'شعلة الكوارتز وبلازما الآرغون',
      roleType: 'core',
      x: 0.40,
      y: 0.42,
    },
    {
      id: 'hotspot_rf_generator',
      componentId: 'icp_rf_generator',
      labelEn: 'Solid-State RF Generator',
      labelAr: 'مولد الترددات الراديوية الحالة الصلبة',
      roleType: 'core',
      x: 0.40,
      y: 0.78,
    },
    {
      id: 'hotspot_dual_view',
      componentId: 'icp_dual_view_optics',
      labelEn: 'Dual-View Optical Transfer',
      labelAr: 'الواجهة البصرية المزدوجة',
      roleType: 'core',
      x: 0.58,
      y: 0.35,
    },
    {
      id: 'hotspot_echelle_polychromator',
      componentId: 'icp_echelle_polychromator',
      labelEn: 'Echelle Grating Polychromator',
      labelAr: 'مقياس طيف إيشيل ثنائي الأبعاد',
      roleType: 'core',
      x: 0.75,
      y: 0.28,
    },
    {
      id: 'hotspot_solid_detector',
      componentId: 'icp_solid_detector',
      labelEn: 'CID / CCD Solid-State Detector',
      labelAr: 'كاشف الحالة الصلبة المبرد (-40°C)',
      roleType: 'core',
      x: 0.90,
      y: 0.25,
    },
    {
      id: 'hotspot_ms_interface',
      componentId: 'icp_ms_interface_cones',
      labelEn: '[MS Add-on] Sampler & Skimmer Cones',
      labelAr: '[إضافة MS] مخاريط السحب والقشط',
      roleType: 'optional_config',
      x: 0.58,
      y: 0.65,
    },
    {
      id: 'hotspot_ms_collision_cell',
      componentId: 'icp_ms_collision_cell',
      labelEn: '[MS Add-on] Octapole Collision Cell (CRC)',
      labelAr: '[إضافة MS] خلية التصادم والتفاعل (KED)',
      roleType: 'optional_config',
      x: 0.75,
      y: 0.70,
    },
    {
      id: 'hotspot_ms_quadrupole',
      componentId: 'icp_ms_quadrupole_detector',
      labelEn: '[MS Add-on] Quadrupole Mass Filter',
      labelAr: '[إضافة MS] مرشح الكتلة رباعي الأقطاب',
      roleType: 'optional_config',
      x: 0.90,
      y: 0.75,
    }
  ]
};
