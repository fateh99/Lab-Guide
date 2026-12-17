import { Instrument } from '../types/models';

export const GENERIC_UV_VIS_DATA: Instrument = {
  id: 'generic_uv_vis',
  nameEn: 'UV-Vis Spectrophotometer (Double-Beam)',
  nameAr: 'مقياس الطيف الضوئي للأشعة المرئية وفوق البنفسجية (UV-Vis)',
  techniqueEn: 'UV-Visible Molecular Absorption Spectroscopy (190 - 1100 nm)',
  techniqueAr: 'مطيافية الامتصاص الجزيئي في المجالين المرئي وفوق البنفسجي',
  taglineEn: 'High-precision double-beam optical absorption for molecular quantification.',
  taglineAr: 'قياس كمي ونوعي عالي الدقة بامتصاص الجزيئات للضوء وفق قانون بير-لامبرت.',
  descriptionEn:
    'Double-beam UV-Vis spectrophotometry is an indispensable fundamental analytical technique used to measure the attenuation of light across ultraviolet (190–400 nm) and visible (400–1100 nm) spectral regions as it passes through a liquid sample. Utilizing a dual light source (Deuterium arc lamp for UV and Tungsten-Halogen lamp for visible), high-dispersion diffraction grating monochromator, and rotating beam splitter chopper, the instrument simultaneously compares sample transmittance against a reference blank, eliminating drift and fluctuations to achieve Beer-Lambert precision (A = ε·b·c).',
  descriptionAr:
    'مطيافية الأشعة المرئية وفوق البنفسجية ذات الحزمة المزدوجة (Double-Beam UV-Vis) هي التقنية الطيفية الجزيئية الأساسية في مختبرات الرقابة الدوائية والتحاليل الحيوية والبيئية. تعتمد على قياس امتصاصية المحاليل للضوء في المجال فوق البنفسجي (190-400 نانومتر) والمجال المرئي (400-1100 نانومتر). يضم الجهاز مصباحين ضوئيين (دوتيريوم للمجال UV وتنجستن للمجال المرئي)، وموحد لون بمحزوز حيود فائق الدقة، مع مقسم حزمة دوار (Optical Chopper) يقارن شعاع العينة وشعاع المرجع آنياً لعزل أي تذبذب ضوئي وضمان دقة قانون بير-لامبرت (A = ε·b·c).',
  workflowStepsEn: [
    'Dual Light Sources (D2 Lamp & Tungsten-Halogen)',
    'Motorized Source Selector Mirror',
    'Precision Slit & Czerny-Turner Monochromator',
    'Optical Rotating Beam Chopper (Sample & Reference Split)',
    'Dual Cuvette Compartment (Matched Quartz Cells)',
    'High-Sensitivity Photodiode / PMT Detectors',
    'Logarithmic Beer-Lambert Conversion & Spectrum Processing'
  ],
  workflowStepsAr: [
    'المصادر الضوئية المزدوجة (مصباح دوتيريوم ومصباح تنجستن-هالوجين)',
    'مرآة تبديل المصدر الضوئي الآلية',
    'شق الدخول وموحد اللون ذو شبكة الحيود (Czerny-Turner)',
    'مقسم الحزمة الضوئية الدوار (Optical Chopper)',
    'حجرة الكوفيتات المزدوجة (كوفيت العينة وكوفيت الشاهد المرجعي)',
    'كواشف المضاعف الضوئي والثنائي السيليكوني (PMT / Photodiode)',
    'محول الامتصاصية اللوغاريتمي وحاسوب معالجة الأطياف'
  ],
  structuralHotspots: [
    {
      id: 'spot_uvvis_sources',
      componentId: 'uvvis_light_sources',
      labelEn: 'Dual Light Sources (D2 + W)',
      labelAr: 'المصادر الضوئية المزدوجة (D2 + هالوجين)',
      roleType: 'core',
      x: 0.12,
      y: 0.28,
    },
    {
      id: 'spot_uvvis_monochromator',
      componentId: 'uvvis_monochromator',
      labelEn: 'Czerny-Turner Monochromator',
      labelAr: 'موحد اللون وشبكة الحيود',
      roleType: 'core',
      x: 0.32,
      y: 0.28,
    },
    {
      id: 'spot_uvvis_chopper',
      componentId: 'uvvis_chopper',
      labelEn: 'Rotating Beam Splitter Chopper',
      labelAr: 'مقسم الحزمة الضوئية الدوار',
      roleType: 'core',
      x: 0.50,
      y: 0.28,
    },
    {
      id: 'spot_uvvis_sample_holder',
      componentId: 'uvvis_sample_cell',
      labelEn: 'Dual Cuvette Chamber (Sample & Blank)',
      labelAr: 'حجرة الكوفيتات المزدوجة (عينة وبلانك)',
      roleType: 'core',
      x: 0.68,
      y: 0.28,
    },
    {
      id: 'spot_uvvis_detector',
      componentId: 'uvvis_detector',
      labelEn: 'Photomultiplier / Silicon Detector',
      labelAr: 'كاشف المضاعف الضوئي / الثنائي',
      roleType: 'core',
      x: 0.84,
      y: 0.28,
    },
    {
      id: 'spot_uvvis_workstation',
      componentId: 'uvvis_workstation',
      labelEn: 'Beer-Lambert Processor & Display',
      labelAr: 'محطة المعالجة وشاشة قانون بير-لامبرت',
      roleType: 'core',
      x: 0.84,
      y: 0.68,
    },
  ],
  components: [
    {
      id: 'uvvis_light_sources',
      nameEn: 'Dual Optical Sources (Deuterium & Tungsten-Halogen)',
      nameAr: 'المصادر الضوئية المزدوجة (مصباح دوتيريوم وتنجستن)',
      subtitleEn: 'Continuum light emission spanning 190 nm to 1100 nm',
      subtitleAr: 'انبعاث طيفي متصل يغطي كامل المجال من 190 إلى 1100 نانومتر',
      roleType: 'core',
      visualKey: 'mobile_phase',
      descriptionEn:
        'A single lamp cannot cover the entire UV-Vis spectrum with high stability and sufficient photon flux. The instrument employs two complementary lamps: a Deuterium (D2) discharge lamp that emits an intense molecular continuum in the ultraviolet region (190–380 nm), and a Tungsten-Halogen incandescent lamp providing broad-band emission throughout the visible and near-infrared regions (340–1100 nm). An automated motorized switching mirror shifts the beam between the lamps at the user-defined crossover wavelength (typically 340 or 360 nm).',
      descriptionAr:
        'لا يمكن لمصباح ضوئي منفرد تغطية كامل مجالي الأشعة المرئية وفوق البنفسجية بكفاءة واستقرار كافيين. لذلك يدمج الجهاز مصباحين متكاملين: مصباح تفريغ الدوتيريوم (D2) الذي يولد طيفاً متصلاً غنياً بالطاقة في مجال الأشعة فوق البنفسجية (190-380 نانومتر)، ومصباح التنجستن-هالوجين المتوهج الذي يغطي المجال المرئي والأشعة تحت الحمراء القريبة (340-1100 نانومتر). تقوم مرآة آلية متحركة بالتبديل السلس بين المصباحين عند طول موجة الانتقال المحدد (عادة 340 أو 360 نانومتر).',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Dual-Source Physics',
          labelAr: 'التعريف الفيزيائي للمصادر المزدوجة',
          iconName: 'Sun',
          titleEn: 'Spectral Range, Output Power & Lamp Crossover',
          titleAr: 'النطاق الطيفي والتبديل الآلي للمصابيح',
          briefEn: 'Seamless 190–1100 nm continuous illumination with zero spectral gaps.',
          briefAr: 'تغطية طيفية متصلة من 190 إلى 1100 نانومتر دون أي فجوات طاقية.',
          explanationEn:
            'The Deuterium lamp excites molecular D2 gas via an arc discharge, releasing ultraviolet photons via continuum dissociation. The Tungsten-halogen bulb uses a halogen regenerative cycle to prevent filament evaporation, operating at higher temperatures for strong visible output. The optical switcher mirror operates via stepper motor in < 200 ms during wavelength scanning.',
          explanationAr:
            'يعمل مصباح الدوتيريوم من خلال تفريغ قوسي كهربائي في غاز الدوتيريوم الجزيئي، مما يطلق فوتونات UV متصلة نتيجة تفكك الجزيئات المثارة. بينما يعتمد مصباح التنجستن-هالوجين على دورة تجديد الهالوجين الحرارية لمنع تبخر السلك ورفع حرارة الفتيلة لزيادة الانبعاث المرئي. وتقوم مرآة التوجيه بالتحرك خلال أقل من 200 جزء من الثانية أثناء المسح الطيفي.',
          bulletPointsEn: [
            'Deuterium Lamp: 190–380 nm UV range with high arc stability.',
            'Tungsten-Halogen Lamp: 340–1100 nm visible/NIR range.',
            'Automatic crossover mirror switching at 340 nm.',
            'Active electronic ballast ensuring < 0.0002 A/hr baseline drift.'
          ],
          bulletPointsAr: [
            'مصباح الدوتيريوم: يغطي مجال UV من 190 إلى 380 نانومتر باستقرارية قوس كهربائي فائقة.',
            'مصباح التنجستن: يغطي المجال المرئي و NIR من 340 إلى 1100 نانومتر.',
            'تبديل آلي بمرآة عاكسة كهروميكانيكية عند 340 نانومتر.',
            'دوائر تغذية إلكترونية فائقة الاستقرار تقلل انجراف خط الأساس لأقل من 0.0002 وحدة امتصاص/ساعة.'
          ],
          sources: ['USP <857> Ultraviolet-Visible Spectroscopy', 'Ph. Eur. 2.2.25']
        },
        {
          id: 'function',
          labelEn: 'Operational Function',
          labelAr: 'الوظيفة التشغيلية',
          iconName: 'Activity',
          titleEn: 'Continuous Photon Emission Across UV and Visible Bands',
          titleAr: 'التوليد المستمر للفوتونات عبر مجالي UV والمرئي',
          briefEn: 'Provides stable, high-intensity radiant flux for optical absorption measurement.',
          briefAr: 'توفير تدفق إشعاعي مستقر وعالي الشدة لقياس الامتصاصية الضوئية.',
          explanationEn:
            'The primary function is to deliver an uninterrupted photon stream to the monochromator. The lamp housing includes integrated parabolic reflectors that collimate the emitted light cone directly onto the entrance slit, minimizing light loss and maximizing signal-to-noise ratio.',
          explanationAr:
            'الوظيفة الأساسية هي توفير تدفق فوتوني متصل ومستقر لموحد اللون. تضم حجرة المصابيح عواكس قطع مكافئ مدمجة تجمع الضوء المنبعث وتوجهه بدقة نحو شق الدخول، مما يخفض الضياع الضوئي ويرفع نسبة الإشارة إلى الضجيج (S/N).',
          bulletPointsEn: [
            'Maintains constant radiant power output during scanning runs.',
            'Prevents thermal blooming through controlled heat dissipation.',
            'Automated pre-heating cycle during instrument ignition.'
          ],
          bulletPointsAr: [
            'المحافظة على استقرار شدة الإشعاع طوال فترة التحليل والمسح.',
            'منع التشوه الحراري بفضل نظام تبريد هوائي مخصص للمصابيح.',
            'دورة تسخين واستقرار حراري آلية تبدأ فور تشغيل الجهاز.'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Common Problems',
          labelAr: 'أبرز المشاكل والأعطال',
          iconName: 'AlertTriangle',
          titleEn: 'Lamp Aging, Baseline Drift & Ignition Failures',
          titleAr: 'تقادم المصابيح، انجراف خط الأساس وفشل الإشعال',
          briefEn: 'Filament thinning and deuterium gas depletion lead to photometric noise.',
          briefAr: 'ترقق الفتيلة وتناقص غاز الدوتيريوم يسببان ضوضاء وفقدان حساسية القياس.',
          explanationEn:
            'With operating hours exceeding 1500–2000 hours, D2 lamp intensity drops significantly below 250 nm, causing high photometric noise and absorbance saturation errors. Tungsten lamps suffer filament thinning, tungsten evaporation onto the quartz envelope (blackening), and sudden filament burnout.',
          explanationAr:
            'مع تجاوز ساعات العمل 1500 إلى 2000 ساعة، تنخفض شدة مصباح D2 بشكل حاد تحت 250 نانومتر مسببة ضوضاء عالية في الامتصاص. أما مصابيح التنجستن فتعاني من ترقق الفتيلة وتبخر التنجستن على الغلاف الزجاجي (السواد) ثم الاحتراق المفاجئ.',
          bulletPointsEn: [
            'D2 lamp output drop leading to noisy baseline below 220 nm.',
            'Tungsten envelope blackening shifting color temperature.',
            'Mirror motor misalignment causing sudden intensity steps at crossover.'
          ],
          bulletPointsAr: [
            'هبوط شدة مصباح D2 يؤدي إلى خط أساس مشوه ومليء بالضجيج تحت 220 نانومتر.',
            'اسوداد زجاج مصباح التنجستن يغير درجة الحرارة اللونية وكفاءة الانبعاث.',
            'انحراف مرآة التبديل يسبب قفزة مفاجئة في الامتصاص عند نقطة الانتقال (340 نانومتر).'
          ]
        },
        {
          id: 'maintenance',
          labelEn: 'Maintenance & Lifespan',
          labelAr: 'الصيانة الوقائية وساعات العمل',
          iconName: 'Wrench',
          titleEn: 'Lamp Replacement Protocols & Lifetime Tracking',
          titleAr: 'بروتوكول استبدال المصابيح وتتبع ساعات التشغيل',
          briefEn: 'Replace D2 lamp every 2000 hours and perform wavelength qualification.',
          briefAr: 'استبدال مصباح D2 كل 2000 ساعة وإجراء معايرة الأطوال الموجية فوراً.',
          explanationEn:
            'Software tracks operating hours for each lamp. Never touch quartz envelopes with bare hands (oils cause localized hot spots and devitrification). After lamp replacement, optical alignment and wavelength verification using Holmium oxide or Deuterium emission lines (486.0 nm and 656.1 nm) is mandatory.',
          explanationAr:
            'تتتبع برمجيات الجهاز ساعات عمل كل مصباح تلقائياً. يُمنع منعاً باتاً لمس زجاج المصابيح بالأصابع العارية (زيوت الجلد تسبب نقاط حرارية وتلف الكوارتز). بعد الاستبدال، يجب معايرة المحاذاة البصرية وفحص دقة الأطوال الموجية باستخدام خطوط انبعاث الدوتيريوم (486.0 و 656.1 نانومتر) أو فلتر أكسيد الهولميوم.',
          bulletPointsEn: [
            'Track hours: D2 lifespan ~2000 hrs; Tungsten lifespan ~2000–3000 hrs.',
            'Clean optical windows with lint-free spectroscopic wipes and isopropanol.',
            'Qualify wavelength accuracy post-replacement per USP <857>.'
          ],
          bulletPointsAr: [
            'تتبع الساعات: عمر D2 حوالي 2000 ساعة؛ عمر التنجستن 2000 إلى 3000 ساعة.',
            'تنظيف النوافذ البصرية بمسحات خالية من الوبر مبللة بكحول إيزوبروبيل نقي.',
            'إجراء توثيق دقة الطول الموجي بعد التبديل وفق دستور الأدوية الأمريكي USP <857>.'
          ]
        }
      ]
    },
    {
      id: 'uvvis_monochromator',
      nameEn: 'Czerny-Turner Grating Monochromator',
      nameAr: 'موحد اللون وشبكة الحيود (Czerny-Turner Monochromator)',
      subtitleEn: 'Holographic diffraction grating with 1200 lines/mm and motorized slit',
      subtitleAr: 'شبكة حيود هولوغرافية بكثافة 1200 خط/ملم مع شق مرور متغير آلياً',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'The monochromator isolates a precise, narrow band of wavelengths (spectral bandwidth 0.5 to 2.0 nm) from the broad continuum emission of the lamps. Built on the classic Czerny-Turner optical geometry, light enters through an entrance slit, is collimated by a concave mirror onto a holographic blazed diffraction grating, which disperses the wavelengths angularly. A focusing mirror directs the selected wavelength through an exit slit toward the sample.',
      descriptionAr:
        'يقوم موحد اللون (Monochromator) بعزل حزمة ضوئية أحادية اللون بالغة الدقة (عرض النطاق الطيفي 0.5 إلى 2.0 نانومتر) من الضوء المتصل المنبعث من المصابيح. يعتمد على تصميم Czerny-Turner البصري، حيث يدخل الضوء من شق الدخول، وينعكس على مرآة تجميع مقعرة توجهه نحو محزوز الحيود الهولوغرافي (Diffraction Grating) الذي يشتت الأطوال الموجية بزوايا مختلفة وفق زاوية دورانه، ثم تجمعه مرآة ثانية ليمر الطول الموجي المستهدف فقط عبر شق الخروج.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Diffraction & Dispersion',
          labelAr: 'الحيود والتشتيت الطيفي',
          iconName: 'Layers',
          titleEn: 'Diffraction Grating Equation & Spectral Bandwidth',
          titleAr: 'معادلة الحيود وعرض النطاق الطيفي (Bandwidth)',
          briefEn: 'Resolves complex light into discrete wavelengths with 0.1 nm precision.',
          briefAr: 'فصل الضوء إلى أطوال موجية متناهية الدقة بهامش خطأ لا يتجاوز 0.1 نانومتر.',
          explanationEn:
            'Diffraction obeys the grating equation: m·λ = d·(sin α + sin β). By rotating the grating with a high-precision micro-stepper motor, exact wavelengths are sequentially delivered through the exit slit. Holographic gratings drastically reduce stray light (< 0.01% T at 220 nm and 340 nm), which is critical for measuring high-absorbance pharmaceutical samples without non-linear deviation.',
          explanationAr:
            'يخضع الحيود لمعادلة المحزوز: m·λ = d·(sin α + sin β). من خلال تدوير المحزوز بواسطة محرك خطوي ميكروي فائق الدقة، يتم توجيه الأطوال الموجية بدقة متناهية عبر شق الخروج. وتتميز المحازز الهولوغرافية بخفض الضوء الشارد (Stray Light) إلى أقل من 0.01%، وهو أمر حاسم لقياس العينات ذات الامتصاصية العالية دون انحراف عن خطية قانون بير-لامبرت.',
          bulletPointsEn: [
            'Holographic blazed grating: 1200 lines/mm with low stray light.',
            'Selectable spectral bandwidth: 0.5, 1.0, 2.0, and 5.0 nm.',
            'Wavelength scanning speed: Up to 3800 nm/min.',
            'Stray radiant energy (SRE): < 0.01% T at 220 nm (NaI) and 340 nm (NaNO2).'
          ],
          bulletPointsAr: [
            'شبكة حيود هولوغرافية: 1200 خط/ملم مع نسبة ضوء شارد شبه معدومة.',
            'عرض حزمة طيفية قابل للتعديل: 0.5، 1.0، 2.0، و 5.0 نانومتر.',
            'سرعة مسح طيفي فائقة تصل إلى 3800 نانومتر/دقيقة.',
            'الضوء الشارد (Stray Light): أقل من 0.01% نفوذية عند 220 و 340 نانومتر.'
          ]
        },
        {
          id: 'how_it_works',
          labelEn: 'Optical Mechanism',
          labelAr: 'آلية العمل البصرية',
          iconName: 'Cpu',
          titleEn: 'Czerny-Turner Optical Configuration',
          titleAr: 'المسار البصري لتصميم Czerny-Turner',
          briefEn: 'Mirrors and grating convert polychromatic light into monochromatic rays.',
          briefAr: 'مرايا تجميع ومحزوز يحولان الضوء متعدد الألوان إلى شعاع نقي أحادي اللون.',
          explanationEn:
            'Light from the source passes through entrance slit S1, striking concave collimating mirror M1. Parallel rays reflect onto the flat diffraction grating G. Dispersed light strikes concave focusing mirror M2, which focuses a monochromatic slice through exit slit S2.',
          explanationAr:
            'يمر الضوء من شق الدخول S1 ليسقط على مرآة التجميع المقعرة M1 محولة إياه إلى حزمة متوازية تسقط على محزوز الحيود G. ينعكس الضوء المشتت نحو مرآة التركيز M2 لتعكس الطول الموجي المطلوب بدقة عبر شق الخروج S2.',
          bulletPointsEn: [
            'Collimating mirror parallelizes the incoming divergence cone.',
            'Holographic grooves disperse wavelengths according to Bragg diffraction.',
            'Exit slit width sets the exact optical resolution (Spectral Bandwidth).'
          ],
          bulletPointsAr: [
            'مرآة التجميع توازي مخروط الضوء الداخل وتمنع التشتت.',
            'الحزوز الهولوغرافية تشتت الأطوال الموجية وفق ظاهرة الحيود.',
            'عرض شق الخروج يحدد بدقة درجة الفصل الطيفي (Spectral Bandwidth).'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Optical Anomalies',
          labelAr: 'المشاكل البصرية والضوء الشارد',
          iconName: 'AlertTriangle',
          titleEn: 'Stray Light, Wavelength Shift & Resolution Loss',
          titleAr: 'الضوء الشارد، انزياح الطول الموجي وفقدان دقة الفصل',
          briefEn: 'Dust or mechanical wear creates false transmittance plateaus at high absorbance.',
          briefAr: 'الغبار أو الاحتكاك الميكانيكي يسببان انحرافاً في الخطية وثباتاً كاذباً في الامتصاص.',
          explanationEn:
            'Stray light is radiation of unwanted wavelengths reaching the detector. When measuring solutions with Absorbance > 2.0, stray light produces negative deviations from Beer-Lambert law, making calibration curves bend downward falsely. Dusty mirrors cause light scattering and wavelength inaccuracy.',
          explanationAr:
            'الضوء الشارد (Stray Light) هو أي ضوء بأطوال موجية غير مستهدفة يصل إلى الكاشف. عند قياس محاليل ذات امتصاصية أعلى من 2.0، يسبب الضوء الشارد انحرافاً سالباً عن قانون بير-لامبرت فتظهر منحنيات المعايرة منحنية نحو الأسفل كاذبة. كما يسبب تراكم الغبار على المرايا تشتتاً وانزياحاً في قمم الامتصاص.',
          bulletPointsEn: [
            'Non-linear calibration curves at high concentrations (Abs > 2.5).',
            'Wavelength shift detected with Holmium oxide filter peaks.',
            'Mechanical backlash in stepper drive gears causing peak hysteresis.'
          ],
          bulletPointsAr: [
            'فقدان الخطية عند التراكيز العالية (امتصاصية أعلى من 2.5 وحدة).',
            'انزياح موقع قمم الامتصاص عن قيمها المرجعية عند فحص أكسيد الهولميوم.',
            'فضاوة ميكانيكية في مسننات المحرك تسبب تبايناً في موقع القمة ذهاباً وإياباً.'
          ]
        }
      ]
    },
    {
      id: 'uvvis_chopper',
      nameEn: 'Rotating Optical Beam Chopper',
      nameAr: 'مقسم الحزمة الضوئية الدوار (Optical Beam Chopper)',
      subtitleEn: 'Alternating sector mirror providing real-time sample & blank reference ratio',
      subtitleAr: 'مرآة قطاعية دوارة تقسم الشعاع آنياً بين مسار العينة والشاهد',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'The optical chopper is the defining hardware component of double-beam spectrophotometers. Rotating at a synchronized frequency (typically 30–60 Hz), it alternates the monochromatic light beam between two paths: transmitting through the sample cuvette, reflecting through the reference blank cuvette, and blocking light momentarily to measure detector dark current. This allows instantaneous baseline compensation and zero thermal drift.',
      descriptionAr:
        'مقسم الحزمة الدوار (Chopper) هو المكون المحوري في أجهزة الحزمة المزدوجة (Double-Beam). يدور بتردد متزامن دقيق (عادة 30 إلى 60 دورة بالثانية)، ويقسم الشعاع الضوئي بالتناوب بين مسارين: مسار يمر عبر كوفيت العينة، ومسار ينعكس عبر كوفيت الشاهد المرجعي (Blank)، مع فاصل معتم يقيس تيار الظلام للكاشف. يتيح ذلك تصحيحاً فورياً لخط الأساس وإلغاء أي انجراف ناتج عن حرارة المصابيح أو تذبذب الجهد.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Double-Beam Principle',
          labelAr: 'مبدأ الحزمة المزدوجة والمقسم الدوار',
          iconName: 'RotateCw',
          titleEn: 'Synchronous Beam Switching & Drift Cancellation',
          titleAr: 'التبديل التزامني للحزمة وإلغاء الانجراف الضوئي',
          briefEn: 'Compares sample vs reference 50 times per second for drift-free baseline.',
          briefAr: 'مقارنة العينة مع الشاهد المرجعي 50 مرة في الثانية لعزل أي تذبذب ضوئي.',
          explanationEn:
            'In single-beam instruments, lamp intensity variations or detector warm-up cause baseline drift between blank zeroing and sample measurement. In a double-beam chopper system, both sample beam (I) and reference blank beam (I0) are measured virtually simultaneously, making the absorbance calculation completely immune to lamp flicker or line voltage fluctuations.',
          explanationAr:
            'في أجهزة الحزمة المفردة، يسبب تذبذب شدة المصباح انجرافاً في خط الأساس بين وقت تصفير الشاهد ووقت قياس العينة. أما في نظام الحزمة المزدوجة بمقسم دوار، يتم قياس شعاع العينة (I) وشعاع الشاهد المرجعي (I0) آنياً في نفس اللحظة، مما يجعل حساب الامتصاصية محصناً تماماً ضد أي وميض للمصباح أو تغير في جهد الكهرباء.',
          bulletPointsEn: [
            'Sector chopper with mirror, transparent window, and opaque sector.',
            'Chopping frequency: 50 Hz synchronous with digital demodulator.',
            'Automatic dark current subtraction on every cycle.',
            'Ensures baseline flatness < ±0.001 A across full 190–1100 nm spectrum.'
          ],
          bulletPointsAr: [
            'قرص قطاعي يضم قسماً عاكساً، وقسماً نافذاً، وقسماً معتماً لقياس تيار الظلام.',
            'تردد التقطيع: 50 هرتز متزامن مع معالج فك التضمين الرقمي.',
            'طرح تلقائي لإشارة الظلام للكواشف في كل دورة.',
            'ضمان استواء خط الأساس بأقل من ±0.001 وحدة امتصاص عبر كامل المجال.'
          ]
        },
        {
          id: 'importance',
          labelEn: 'Analytical Superiority',
          labelAr: 'الأهمية في الدقة الدوائية والتحليلية',
          iconName: 'ShieldCheck',
          titleEn: 'Why Double-Beam is Mandated for Pharmacopoeia Compliance',
          titleAr: 'لماذا تشترط دساتير الأدوية تقنية الحزمة المزدوجة',
          briefEn: 'Guarantees reliable long kinetic studies and quantitative assays.',
          briefAr: 'ضمان ثبات خط الأساس في الدراسات الحركية الطويلة والتحاليل الكمية الدقيقة.',
          explanationEn:
            'Enzyme kinetics and dissolution testing span hours where single-beam baselines drift unacceptable amounts. Double-beam chopper optics maintain baseline stability over 8+ hours without needing re-zeroing.',
          explanationAr:
            'دراسات حركية الإنزيمات واختبارات انحلال الأدوية تستمر لساعات طويلة قد ينجرف فيها خط الأساس بالأجهزة المفردة. بينما تحافظ أنظمة الحزمة المزدوجة على استقرار خط الأساس لأكثر من 8 ساعات دون الحاجة لإعادة التصفير.',
          bulletPointsEn: [
            'Critical for long kinetic reaction curves.',
            'Enables high photometric accuracy at trace levels.',
            'Eliminates warm-up waiting time before scanning.'
          ],
          bulletPointsAr: [
            'حاسم لمنحنيات التفاعلات الحركية والإنزيمية الطويلة.',
            'تحقيق دقة قياس ضوئية فائقة عند التراكيز المنخفضة جداً.',
            'إلغاء الحاجة لانتظار فترات إحماء طويلة للمصابيح قبل القياس.'
          ]
        }
      ]
    },
    {
      id: 'uvvis_sample_cell',
      nameEn: 'Dual Cuvette Compartment (Matched Quartz Cells)',
      nameAr: 'حجرة الكوفيتات المزدوجة (كوفيتات كوارتز متطابقة)',
      subtitleEn: 'High-purity synthetic fused silica cells with 10.00 mm optical pathlength',
      subtitleAr: 'خلايا كوارتز بصرية عالية النقاوة بمسار ضوئي معياري 10.00 ملم',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'The cuvette compartment houses the sample and reference blank solutions. In UV spectrophotometry, standard glass or plastic cuvettes are completely unusable below 340 nm because they absorb ultraviolet radiation intensely. Only high-purity synthetic fused quartz (Suprasil) cuvettes are transparent down to 190 nm. The compartment features thermo-stated Peltier temperature control (±0.1°C) and precision magnetic stirrers for reaction kinetics.',
      descriptionAr:
        'تحتوي حجرة العينات على كوفيتين متطابقتين: واحدة لمحلول العينة والأخرى للشاهد المرجعي (المذيب الخالي من المادة الفعالة). في المجال فوق البنفسجي، لا يمكن أبداً استخدام الكوفيتات الزجاجية أو البلاستيكية العادية لأنها تمتص أشعة UV بالكامل تحت 340 نانومتر، بل يجب استخدام كوفيتات الكوارتز المصهور عالي النقاوة (Synthetic Fused Quartz) الشفافة حتى 190 نانومتر. وتتميز الحجرة بإمكانية التحكم الحراري الدقيق بتقنية بلتيير (±0.1°C) مع محرك تحريك مغناطيسي للتفاعلات الحركية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Cuvette Material Science',
          labelAr: 'علم مواد الكوفيتات والمسار الضوئي',
          iconName: 'Droplets',
          titleEn: 'Quartz vs Glass Transmission & 10 mm Pathlength Accuracy',
          titleAr: 'مقارنة نفاذية الكوارتز والزجاج ودقة المسار 10 ملم',
          briefEn: 'Quartz is mandatory for UV (< 340 nm); optical pathlength b = 1.000 cm.',
          briefAr: 'الكوارتز إلزامي للمجال UV تحت 340 نانومتر؛ المسار الضوئي b = 1.000 سم.',
          explanationEn:
            'According to Beer-Lambert law A = ε·b·c, absorbance is directly proportional to pathlength b. Standard analytical cuvettes are certified to 10.00 ± 0.01 mm. Quartz cells show > 80% transmission at 200 nm, whereas optical glass cuts off sharply around 320–340 nm.',
          explanationAr:
            'وفق قانون بير-لامبرت A = ε·b·c، تتناسب الامتصاصية طردياً مع طول المسار الضوئي b. الكوفيتات القياسية معتمدة بمسار 10.00 ± 0.01 ملم. وتتميز خلايا الكوارتز بنفاذية تتجاوز 80% عند 200 نانومتر، في حين يمتص الزجاج العادي الضوء تماماً تحت 320-340 نانومتر.',
          bulletPointsEn: [
            'Fused Quartz (Far UV): 190–2500 nm transmission range.',
            'Optical Glass (Visible only): 340–2500 nm range.',
            'Matched pairs: Transmittance matched within ±0.5% T.',
            'Certified optical pathlength: 10.00 mm ± 0.01 mm.'
          ],
          bulletPointsAr: [
            'كوارتز مصهور نقي: مجال نفاذية من 190 إلى 2500 نانومتر.',
            'زجاج بصري (للمجال المرئي فقط): من 340 إلى 2500 نانومتر.',
            'أزواج متطابقة (Matched Pairs): تفاوت النفاذية أقل من ±0.5% بين الكوفيتين.',
            'مسار ضوئي عياري معتمد: 10.00 ملم بهامش دقة ±0.01 ملم.'
          ]
        },
        {
          id: 'maintenance',
          labelEn: 'Handling & Cleaning',
          labelAr: 'العناية والتنظيف السليم للكوفيتات',
          iconName: 'Wrench',
          titleEn: 'Preventing Scratches, Fingerprints & Optical Contamination',
          titleAr: 'منع الخدوش، بصمات الأصابع والتلوث الضوئي',
          briefEn: 'Never touch optical faces; clean with spectroscopic ethanol and lens paper.',
          briefAr: 'يُمنع لمس الوجوه البصرية الملساء؛ التنظيف بإيثانول نقي وورق عدسات مخصص.',
          explanationEn:
            'Fingerprint oils absorb strongly in the UV range (around 200–260 nm), causing massive false absorbance readings. Always hold cuvettes by the frosted/ribbed side faces. Clean immediately after use; never use sonication with metal tips or abrasive detergents which scratch the optical surface.',
          explanationAr:
            'تمتص دهون وبصمات الأصابع أشعة UV بشدة بين 200 و 260 نانومتر مسببة قراءات امتصاصية كاذبة وضخمة. يجب دائماً مسك الكوفيت من الوجهين المعتمين (المحببين). ويجب شطفها وتجفيفها بورق عدسات غير خادش وعدم تعريضها للمنظفات الخادشة.',
          bulletPointsEn: [
            'Hold cuvettes exclusively by frosted sides.',
            'Wipe optical faces gently with dedicated lens paper.',
            'Inspect for bubbles adhering to interior cell walls before measurement.'
          ],
          bulletPointsAr: [
            'مسك الكوفيت حصراً من الجوانب المعتمة الخشنة.',
            'مسح الوجوه الشفافة برفق بورق عدسات بصري مخصص.',
            'التأكد من خلو الجدران الداخلية من الفقاعات الهوائية قبل القياس.'
          ]
        }
      ]
    },
    {
      id: 'uvvis_detector',
      nameEn: 'Dual Photodiode & PMT Detection Engine',
      nameAr: 'كواشف المضاعف الضوئي والثنائي السيليكوني (PMT / Photodiode)',
      subtitleEn: 'High dynamic range light-to-current converters with quantum efficiency > 85%',
      subtitleAr: 'محولات كهروضوئية عالية المجال الديناميكي بكفاءة كمية تتجاوز 85%',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The detection module converts transmitted photon flux into linear electrical currents. High-end research double-beam instruments feature Photomultiplier Tubes (PMTs) with multi-stage dynodes providing million-fold electron amplification for ultra-low light detection (Absorbance up to 4.0 or 5.0 Abs). Routine analytical models use wide-area Silicon Photodiodes offering exceptional linearity, zero hysteresis, and maintenance-free longevity.',
      descriptionAr:
        'يقوم موديول الكواشف بتحويل الفوتونات الضوئية النافذة إلى تيار كهربائي متناسب خطياً مع شدة الضوء. في أجهزة الأبحاث المتقدمة، يُستخدم أنبوب المضاعف الضوئي (Photomultiplier Tube - PMT) الذي يضم أقطاب تضخيم متتالية (Dynodes) تضاعف الإلكترونات ملايين المرات لقياس مستويات الضوء شديدة الانخفاض (امتصاصية تصل إلى 4 أو 5 وحدات). بينما تعتمد الأجهزة الروتينية على ثنائيات السيليكون الضوئية (Silicon Photodiode) التي توفر استجابة خطية ممتازة وعمراً تشغيلياً مديداً دون صيانة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Photodetection Physics',
          labelAr: 'الفيزياء الكهروضوئية للكواشف',
          iconName: 'Zap',
          titleEn: 'Photoelectric Effect & Photodiode Linearity',
          titleAr: 'التأثير الكهروضوئي واستجابة الكواشف الخطية',
          briefEn: 'Linear conversion of photons to microamperes across 6 orders of magnitude.',
          briefAr: 'تحويل خطي مباشر من شدة الفوتونات إلى ميكروأمبير عبر 6 رتب أسية.',
          explanationEn:
            'Incoming photons strike the photocathode or p-n silicon junction, exciting valence electrons into the conduction band. The resulting photocurrent is amplified by ultra-low-noise operational transimpedance amplifiers, maintaining linearity across a dynamic range from 0.0001 to 4.0 Absorbance units.',
          explanationAr:
            'تسقط الفوتونات النافذة على المهبط الضوئي أو وصلة السيليكون p-n، محررة إلكترونات تولد تياراً ضوئياً دقيقاً. تتم معالجة هذا التيار بمضخمات مقاومة نقل (Transimpedance Amplifiers) فائقة انخفاض الضجيج تضمن استجابة خطية من 0.0001 وحتى 4.0 وحدات امتصاص.',
          bulletPointsEn: [
            'Photomultiplier Tube (PMT): Ultra-sensitive, dynode cascade gain 10^6.',
            'Silicon Photodiode: High quantum efficiency (85%) in visible/NIR range.',
            'Low noise floor: Photometric noise < 0.00005 A at 500 nm.',
            'Response speed: Sub-millisecond signal capture during spectral scanning.'
          ],
          bulletPointsAr: [
            'أنبوب المضاعف الضوئي (PMT): حساسية قصوى مع تضخيم إلكتروني يصل إلى مليون ضعف.',
            'الثنائي السيليكوني: كفاءة كمية فائقة (85%) في المجالين المرئي والأشعة القريبة.',
            'ضجيج أرضي شبه منعدم: أقل من 0.00005 وحدة امتصاص عند 500 نانومتر.',
            'سرعة استجابة فائقة في التقاط الإشارات اللحظية أثناء المسح الطيفي.'
          ]
        },
        {
          id: 'importance',
          labelEn: 'Dynamic Range',
          labelAr: 'المجال الديناميكي ودقة النتائج',
          iconName: 'Scale',
          titleEn: 'Linearity Limits and Absorbance Saturation',
          titleAr: 'حدود الخطية والتشبع الضوئي في الكاشف',
          briefEn: 'Prevents false low readings caused by detector saturation at high Abs.',
          briefAr: 'منع قراءات التركيز الخاطئة الناتجة عن تشبع الكاشف عند الامتصاص العالي.',
          explanationEn:
            'When absorbance exceeds 3.0, only 0.1% of incident light reaches the detector. A detector with poor sensitivity will read random noise, resulting in flat, plateaued peaks and invalid quantification. High-grade PMT detectors resolve down to 0.001% T, extending linear assay range.',
          explanationAr:
            'عندما تتجاوز الامتصاصية 3.0، فإن 0.1% فقط من الضوء الأصلي يصل إلى الكاشف. إذا كان الكاشف ضعيف الحساسية، فإنه سيقرأ ضجيجاً عشوائياً وتظهر قمم الامتصاص مقطوعة القمة ومسطحة. تتيح كواشف PMT المتقدمة قياس نفاذية حتى 0.001%، مما يوسع نطاق المعايرة المباشرة دون تخفيف العينات.',
          bulletPointsEn: [
            'Linear dynamic range up to 4.0 Absorbance units.',
            'Photometric repeatability within ±0.001 A.',
            'Automated dark current compensation prevents zero-point drift.'
          ],
          bulletPointsAr: [
            'نطاق خطي ديناميكي يصل إلى 4.0 وحدات امتصاصية.',
            'تكرارية قياس ضوئي بانحراف أقل من ±0.001 وحدة امتصاص.',
            'تعويض آلي لتيار الظلام يمنع انحراف نقطة الصفر الكهربائية.'
          ]
        }
      ]
    },
    {
      id: 'uvvis_workstation',
      nameEn: 'Beer-Lambert Digital Processor & Spectroscopy CDS',
      nameAr: 'محطة المعالجة وشاشة قانون بير-لامبرت (Beer-Lambert Engine)',
      subtitleEn: 'Real-time logarithmic conversion A = -log10(I/I0) with automated peak picking',
      subtitleAr: 'تحويل لوغاريتمي آني A = -log(I/I0) مع استخلاص آلي للقمم ومعايرة الخطية',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The workstation microprocessor executes high-speed digital signal processing (DSP). It receives raw digitized sample and blank intensities (I and I0), subtracts dark currents, and computes absorbance via the fundamental Beer-Lambert law: A = -log10(I / I0) = ε·b·c. It automates baseline calibration, multi-wavelength quantitative regression curves, derivative spectroscopy (1st to 4th derivatives), and regulatory 21 CFR Part 11 electronic records auditing.',
      descriptionAr:
        'تتولى محطة المعالجة الرقمية تطبيق الخوارزميات الرياضية لمعالجة الإشارات الضوئية. تستقبل شدة شعاع العينة وشعاع الشاهد (I و I0)، وتطرح تيارات الظلام، وتطبق قانون بير-لامبرت الأساسي: A = -log10(I/I0) = ε·b·c لحساب الامتصاصية بدقة. وتدير محطة العمل المعايرة التلقائية، واستخلاص أطياف المشتقات (Derivative Spectroscopy)، وحساب منحنيات الانحدار الخطي للتركيز مع الامتثال التام لمعايير 21 CFR Part 11 لضمان سلامة السجلات الإلكترونية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Beer-Lambert Law',
          labelAr: 'قانون بير-لامبرت والتحليل الرياضي',
          iconName: 'BookOpen',
          titleEn: 'Mathematical Foundation of Quantitative Spectrophotometry',
          titleAr: 'الأساس الرياضي للتحليل الطيفي الكمي (Beer-Lambert Law)',
          briefEn: 'Absorbance is directly proportional to molar absorptivity and concentration.',
          briefAr: 'الامتصاصية تتناسب طردياً مع الامتصاصية المولية والتركيز وطول المسار.',
          explanationEn:
            'The Beer-Lambert equation states: A = ε·b·c, where A is Absorbance (unitless), ε is the molar absorptivity coefficient (L·mol⁻¹·cm⁻¹), b is optical pathlength (cm), and c is analyte molar concentration (mol/L). The computer plots linear calibration lines (R² > 0.999) from known standards to determine unknown concentrations.',
          explanationAr:
            'ينص قانون بير-لامبرت على: A = ε·b·c، حيث A هي الامتصاصية، و ε هي الامتصاصية المولية المميزة للمركب (L·mol⁻¹·cm⁻¹)، و b هو طول المسار الضوئي (1.00 سم)، و c هو التركيز المولي للمادة. تقوم محطة المعالجة برسم خطوط المعايرة الخطية بمعامل ارتباط R² يتجاوز 0.999 لتحديد تراكيز العينات المجهولة تلقائياً.',
          bulletPointsEn: [
            'Absorbance definition: A = -log10(T) = -log10(I / I0).',
            'Linearity requirements: Deviation < 1% across assay working range.',
            'Derivative spectroscopy: Resolves overlapping multicomponent peaks.',
            'USP <857> and 21 CFR Part 11 compliant audit trails.'
          ],
          bulletPointsAr: [
            'تعريف الامتصاصية: A = -log10(T) = -log10(I / I0).',
            'اشتراطات الخطية: ألا يتجاوز الانحراف 1% في النطاق التحليلي.',
            'الأطياف الاشتقاقية (Derivatives): فصل القمم المتداخلة لمزيج الأدوية.',
            'امتثال دستوري كامل لمتطلبات USP <857> وسجلات 21 CFR Part 11.'
          ]
        },
        {
          id: 'function',
          labelEn: 'Software Capabilities',
          labelAr: 'وظائف المعالجة الطيفية',
          iconName: 'Activity',
          titleEn: 'Automated Spectral Scanning & Kinetic Analysis',
          titleAr: 'المسح الطيفي الآلي والتحليل الحركي للتفاعلات',
          briefEn: 'Automated lambda-max detection and enzyme rate constants calculation.',
          briefAr: 'تحديد آلي لطول موجة الامتصاص الأعظمي وحساب ثوابت سرعة التفاعلات.',
          explanationEn:
            'The CDS software automatically identifies peak maxima (λmax) and minima, computes area under the curve, calculates concentration via standard addition or external calibration, and measures enzymatic reaction velocity (ΔA/min).',
          explanationAr:
            'يقوم البرنامج تلقائياً برصد طول موجة الامتصاص الأعظمي (λmax)، وحساب المساحة تحت المنحنى، وتقدير التراكيز عبر الإضافة القياسية أو منحنى المعايرة الخارجي، وحساب سرعة التفاعلات الإنزيمية (تغير الامتصاص بالدقيقة ΔA/min).',
          bulletPointsEn: [
            'Automated peak picking with user threshold sensitivity.',
            'Kinetic rate calculations (Michaelis-Menten kinetics).',
            'Multi-component spectral deconvolution.'
          ],
          bulletPointsAr: [
            'استخلاص آلي للقمم مع ضبط حساسية عتبة الكشف.',
            'حسابات الحركية والتفاعلات الإنزيمية.',
            'تحليل طيفي مركب لفك تداخل المواد متعددة المكونات.'
          ]
        }
      ]
    }
  ]
};
