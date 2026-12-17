import { Instrument } from '../types/models';

export const GENERIC_FTIR_DATA: Instrument = {
  id: 'generic_ftir',
  nameEn: 'FTIR Spectrometer (Fourier Transform Infrared)',
  nameAr: 'مقياس طيف الأشعة تحت الحمراء بتحويل فورييه (FTIR)',
  techniqueEn: 'Fourier Transform Infrared Molecular Vibration Spectroscopy (4000 - 400 cm⁻¹)',
  techniqueAr: 'مطيافية الاهتزازات الجزيئية للأشعة تحت الحمراء بتحويل فورييه الرياضي',
  taglineEn: 'Chemical fingerprinting and functional group identification via molecular vibrations.',
  taglineAr: 'البصمة الكيميائية والتعرف الجزيئي على المجموعات الوظيفية بالاهتزازات الجزيئية.',
  descriptionEn:
    'Fourier Transform Infrared (FTIR) spectroscopy is the premier analytical technique for organic compound identification, polymer characterization, and structural elucidation. By measuring infrared radiation absorption across the mid-infrared region (4000 to 400 cm⁻¹), FTIR probes fundamental vibrational modes (stretching and bending) of covalent chemical bonds. The instrument utilizes a silicon carbide Globar IR source, a Michelson interferometer with a moving mirror and helium-neon (He-Ne) reference laser, an attenuated total reflectance (ATR) diamond crystal sampling interface, and mathematical Fast Fourier Transformation (FFT) to convert complex interferograms into high-resolution infrared spectra.',
  descriptionAr:
    'مطيافية الأشعة تحت الحمراء بتحويل فورييه (FTIR) هي التقنية الطيفية الذهبية للتعرف على المركبات العضوية وتوصيف البوليمرات وكشف المجموعات الوظيفية الكيميائية. من خلال قياس امتصاص الأشعة تحت الحمراء في المجال المتوسط (4000 إلى 400 سم⁻¹)، تكشف التقنية عن أنماط الاهتزاز الطبيعية للروابط التساهمية (الشد والانحناء). يتألف الجهاز من مصدر أشعة IR من كربيد السيليكون (Globar)، ومقياس تداخل مايكلسون مزود بمرآة متحركة فائقة الدقة وليزر هيليوم-نيون للمعايرة، ووحدة انعكاس كلي مخفف (ATR) ببلورة ألماسية صلبة، مع خوارزمية تحويل فورييه السريع (FFT) لتحويل مخطط التداخل إلى طيف امتصاص فائق الوضوح.',
  workflowStepsEn: [
    'Silicon Carbide Globar Infrared Light Source',
    'Helium-Neon (He-Ne) Reference Laser Alignment',
    'Michelson Interferometer (KBr Beam Splitter & Moving Mirror)',
    'Collimated Infrared Modulated Beam Delivery',
    'Diamond ATR Crystal Sampling Interface (Evanescent Wave Absorption)',
    'High-Sensitivity Pyroelectric DLATGS / Liquid N2 MCT Detector',
    'Fast Fourier Transform (FFT) Algorithm & Library Spectral Search'
  ],
  workflowStepsAr: [
    'مصدر الأشعة تحت الحمراء السيراميكي المتوهج (Globar Source)',
    'ليزر الهيليوم-نيون المرجعي للمعايرة الطولية بالغة الدقة (He-Ne Laser)',
    'مقياس التداخل مايكلسون (مقسم حزمة KBr ومرآة متحركة هوائياً)',
    'توجيه الحزمة الطيفية المعدلة نحو العينة',
    'وحدة الانعكاس الكلي المخفف بلورة الألماس (Diamond ATR Unit)',
    'كاشف الأشعة تحت الحمراء عالي الحساسية (DLATGS / MCT مبرد)',
    'معالج تحويل فورييه الرياضي والبحث في مكتبات الأطياف الكيميائية'
  ],
  structuralHotspots: [
    {
      id: 'spot_ftir_source',
      componentId: 'ftir_ir_source',
      labelEn: 'Ceramic Globar IR Source',
      labelAr: 'مصدر الأشعة تحت الحمراء السيراميكي',
      roleType: 'core',
      x: 0.15,
      y: 0.40,
    },
    {
      id: 'spot_ftir_laser',
      componentId: 'ftir_laser_reference',
      labelEn: 'He-Ne Reference Calibration Laser',
      labelAr: 'ليزر الهيليوم-نيون للمعايرة المتزامنة',
      roleType: 'core',
      x: 0.28,
      y: 0.22,
    },
    {
      id: 'spot_ftir_interferometer',
      componentId: 'ftir_interferometer',
      labelEn: 'Michelson Interferometer',
      labelAr: 'مقياس التداخل مايكلسون',
      roleType: 'core',
      x: 0.40,
      y: 0.42,
    },
    {
      id: 'spot_ftir_atr',
      componentId: 'ftir_atr_stage',
      labelEn: 'Diamond ATR Sampling Stage',
      labelAr: 'وحدة الانعكاس الكلي ببلورة الألماس (ATR)',
      roleType: 'core',
      x: 0.65,
      y: 0.42,
    },
    {
      id: 'spot_ftir_detector',
      componentId: 'ftir_detector',
      labelEn: 'DLATGS / MCT IR Detector',
      labelAr: 'كاشف الأشعة تحت الحمراء DLATGS',
      roleType: 'core',
      x: 0.85,
      y: 0.42,
    },
    {
      id: 'spot_ftir_workstation',
      componentId: 'ftir_workstation',
      labelEn: 'FFT Processor & Spectral Library',
      labelAr: 'معالج تحويل فورييه ومكتبة الأطياف',
      roleType: 'core',
      x: 0.85,
      y: 0.75,
    },
  ],
  components: [
    {
      id: 'ftir_ir_source',
      nameEn: 'Ceramic Globar Mid-Infrared Emitter',
      nameAr: 'مصدر الأشعة تحت الحمراء السيراميكي (Silicon Carbide Globar)',
      subtitleEn: 'High-emissivity blackbody radiation from 4000 to 400 cm⁻¹',
      subtitleAr: 'إشعاع جسم أسود حراري متصل عالي الطاقة من 4000 إلى 400 سم⁻¹',
      roleType: 'core',
      visualKey: 'mobile_phase',
      descriptionEn:
        'The infrared radiation source is a ceramic Silicon Carbide (SiC) rod electrically heated to approximately 1100°C to 1200°C. Known as a Globar, it behaves as an ideal blackbody emitter, producing a smooth, high-intensity continuum throughout the mid-infrared spectrum (4000 to 400 cm⁻¹, or 2.5 to 25 µm wavelength). The source housing is water- or air-cooled and sealed with parabolic gold-coated collimating mirrors to minimize atmospheric absorption by ambient water vapor and carbon dioxide.',
      descriptionAr:
        'مصدر الأشعة تحت الحمراء هو قضيب سيراميكي من كربيد السيليكون (SiC) يُسخن كهربائياً إلى درجات حرارة بين 1100 و 1200 مئوية. يُعرف باسم جلوبار (Globar)، ويعمل كمشع جسم أسود حراري يولد طيفاً متصلاً غنياً بالطاقة في نطاق الأشعة تحت الحمراء المتوسطة (4000 إلى 400 سم⁻¹ أي بأطوال موجية من 2.5 إلى 25 ميكرومتر). يُحاط المصباح بغلاف تبريد حراري ومرايا مقعرة مطلية بالذهب النقي لتركيز الحزمة ومنع تشتتها.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Blackbody IR Physics',
          labelAr: 'فيزياء إشعاع الجسم الأسود',
          iconName: 'Sun',
          titleEn: 'Thermal Emission Profile & Planck Distribution',
          titleAr: 'طيف الانبعاث الحراري وتوزيع بلانك للأشعة تحت الحمراء',
          briefEn: 'Continuous broadband IR photons matched to molecular vibrational resonance.',
          briefAr: 'فوتونات متصلة تتوافق طاقاتها مع ترددات الرنين الاهتزازي للروابط الكيميائية.',
          explanationEn:
            'IR absorption only occurs when the frequency of the infrared photon matches the natural vibrational frequency of a chemical bond, and when that vibration induces a net change in the molecular dipole moment (selection rule dµ/dr ≠ 0). The Globar ensures robust photon delivery across functional group frequencies.',
          explanationAr:
            'لا يحدث امتصاص الأشعة تحت الحمراء إلا عندما يتطابق تردد فوتون الأشعة مع التردد الطبيعي لاهتزاز الرابطة الكيميائية، وبشرط أن يرافق هذا الاهتزاز تغير في عزم ثنائي القطب الجزيئي (dµ/dr ≠ 0). يوفر مصدر الجلوبار طاقة كافية لإثارة كافة الروابط الكيميائية الشائعة مثل O-H و N-H و C=O و C-H.',
          bulletPointsEn: [
            'Operating temperature: 1150°C stabilized with electronic power control.',
            'Mid-IR spectral range: 4000 to 400 cm⁻¹ (2.5 to 25 µm).',
            'Gold-coated parabolic mirror with > 98% infrared reflectivity.',
            'Desiccated or purged source chamber preventing moisture degradation.'
          ],
          bulletPointsAr: [
            'حرارة التشغيل: 1150 درجة مئوية مستقرة إلكترونياً.',
            'النطاق الطيفي الفعال: من 4000 إلى 400 سم⁻¹.',
            'مرايا توجيه بؤرية مطلية بالذهب بنسبة انعكاس تتجاوز 98%.',
            'حجرة تجفيف محكمة تمنع تداخل بخار الماء الجوي وغاز ثاني أكسيد الكربون.'
          ]
        }
      ]
    },
    {
      id: 'ftir_interferometer',
      nameEn: 'Michelson Interferometer & Air-Bearing Mirror',
      nameAr: 'مقياس التداخل مايكلسون (Michelson Interferometer)',
      subtitleEn: 'KBr beam splitter with ultra-precise air-bearing moving mirror',
      subtitleAr: 'مقسم حزمة من بروميد البوتاسيوم ومرآة متحركة هوائياً فائقة السلاسة',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'The heart of any FTIR spectrometer is the Michelson interferometer. It splits the incoming infrared beam using a Potassium Bromide (KBr) beam splitter with a thin germanium coating into two mutually perpendicular paths: one reflecting off a fixed mirror, and the other off an ultra-smooth moving mirror driven by an electromagnetic voice coil on an air bearing. When the beams recombine at the beam splitter, constructive and destructive interference creates an optical path difference (retardation δ), generating an interferogram containing all infrared frequencies simultaneously (Fellgett / Multiplex advantage).',
      descriptionAr:
        'قلب جهاز الـ FTIR هو مقياس التداخل مايكلسون (Michelson Interferometer). يقوم مقسم حزمة مصنوع من بلورة بروميد البوتاسيوم (KBr) ومطلي بطبقة رقيقة من الجرمانيوم بتقسيم حزمة الأشعة إلى نصفين متعامدين: نصف ينعكس على مرآة ثابتة، ونصف ينعكس على مرآة متحركة مدعومة بمسند هوائي (Air Bearing) عديم الاحتكاك. عندما تلتقي الحزمتان مجدداً، يحدث تداخل بنّاء وهدام ينتج عنه مخطط تداخل ضوئي (Interferogram) يجمع كل الترددات في نفس اللحظة (ميزة فيلجيت / التعددية).',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Interferometer Physics',
          labelAr: 'فيزياء مقياس التداخل',
          iconName: 'Activity',
          titleEn: 'Optical Path Difference (Retardation) & Jacquinot Advantage',
          titleAr: 'فرق المسار البصري وميزات FTIR مقارنة بالمطياف التشتتي',
          briefEn: 'Measures all wavelengths simultaneously with 100x higher throughput.',
          briefAr: 'قياس جميع الأطوال الموجية معاً في ثوانٍ مع طاقة ضوئية أعلى بمئة ضعف.',
          explanationEn:
            'Unlike dispersive spectrometers that discard most light through narrow slits, FTIR has no entrance or exit slits, granting high optical throughput (Jacquinot throughput advantage) and measuring all spectral points concurrently in seconds (Fellgett multiplex advantage). High-resolution models achieve 0.5 to 0.1 cm⁻¹ spectral resolution.',
          explanationAr:
            'على عكس أجهزة الأشعة تحت الحمراء القديمة التشتتية التي تهدر أكثر من 99% من الضوء عبر الشقوق الضيقة، يعمل مقياس التداخل دون شقوق مما يمنحه إنتاجية طاقية هائلة (ميزة جاكينو - Jacquinot Advantage)، ويسجل كافة نقاط الطيف في ثانية واحدة (ميزة فيلجيت). ويتيح التحكم الدقيق بالمرآة الوصول لدقة فصل طيفي تصل إلى 0.5 سم⁻¹.',
          bulletPointsEn: [
            'Fellgett Advantage (Multiplex): All frequencies measured simultaneously.',
            'Jacquinot Advantage (Throughput): No energy-restricting slits.',
            'Connes Advantage: Extreme wavelength precision calibrated by reference laser.',
            'Air-bearing mirror mechanism: Zero friction and decades of operational lifetime.'
          ],
          bulletPointsAr: [
            'ميزة فيلجيت (Multiplex): قياس كل الترددات في آن واحد خلال مسحة واحدة.',
            'ميزة جاكينو (Throughput): غياب الشقوق الضيقة يضاعف كمية الضوء النافذ.',
            'ميزة كونز (Connes): دقة طولية استثنائية بفضل ليزر المعايرة الداخلي.',
            'محمل هوائي للمرآة: انعدام تام للاحتكاك الميكانيكي مع استقرارية لعقود.'
          ]
        }
      ]
    },
    {
      id: 'ftir_laser_reference',
      nameEn: 'Helium-Neon (He-Ne) Calibration Reference Laser',
      nameAr: 'ليزر الهيليوم-نيون المرجعي للمعايرة (He-Ne Reference Laser)',
      subtitleEn: 'Internal 632.8 nm monochromatic reference for continuous optical sampling',
      subtitleAr: 'مرجع ليزري أحادي اللون بطول موجة 632.8 نانومتر لضبط مسافة المرآة',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'To transform an optical interferogram accurately into a frequency spectrum, the position of the moving mirror must be known with nanometer precision. A built-in Helium-Neon (He-Ne) gas laser emits a coherent reference beam at exactly λ = 632.816 nm that travels parallel to the infrared beam through the same interferometer. The resulting sinusoidal laser interference fringes trigger optical sampling at precise intervals of λ/2 (316.4 nm), ensuring absolute wavenumber accuracy and reproducibility (Connes advantage).',
      descriptionAr:
        'لتحويل مخطط التداخل الضوئي بدقة رياضية إلى طيف ترددات، يجب معرفة موقع المرآة المتحركة بدقة النانومتر. يُدمج بالجهاز ليزر هيليوم-نيون (He-Ne) يطلق حزمة ليزر حمراء بطول موجة قياسي ثابت يبلغ بالضبط 632.816 نانومتر تسير موازية لحزمة الأشعة تحت الحمراء في نفس مقياس التداخل. تشكل أهداب تداخل الليزر نبضات استشعار دورية تشغل مجسات القراءة الرقمية كل 316 نانومتر، مما يضمن دقة ترددية مطلقة لا تتغير مع الزمن (ميزة كونز).',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Laser Metrology',
          labelAr: 'المعايرة الليزرية الفائقة',
          iconName: 'Zap',
          titleEn: 'Precision Position Metrology & Wavenumber Reproducibility',
          titleAr: 'القياس المتري لمرآة مايكلسون بدقة النانومتر',
          briefEn: 'Guarantees absolute wavenumber reproducibility within ± 0.01 cm⁻¹.',
          briefAr: 'يضمن تكرارية مطلقة لأرقام الموجة بهامش خطأ أقل من 0.01 سم⁻¹.',
          explanationEn:
            'Without the reference laser, mechanical vibrations and temperature expansion in the moving mirror track would cause frequency distortion. The laser provides an internal frequency standard, eliminating the need for external wavelength calibration standards.',
          explanationAr:
            'لولا ليزر المعايرة، لتسببت أي اهتزازات ميكانيكية أو تمدد حراري في تشويه الأطياف وحيود القمم. يوفر الليزر معيار تردد داخلي مطلق، مما يلغي تماماً الحاجة للمعايرة اليدوية الخارجية لأرقام الموجة.',
          bulletPointsEn: [
            'He-Ne Laser Wavelength: 632.816 nm fundamental atomic transition.',
            'Sampling trigger spacing: 316.4 nm (half-wavelength zero-crossing).',
            'Wavenumber precision: ± 0.01 cm⁻¹ across entire 4000–400 cm⁻¹ range.',
            'Automated phase correction and dynamic mirror alignment tracking.'
          ],
          bulletPointsAr: [
            'طول موجة ليزر He-Ne: 632.816 نانومتر كانتقال ذري مرجعي ثابت.',
            'فواصل أخذ العينات: كل 316.4 نانومتر عند نقاط العبور الصفري للأهداب.',
            'دقة رقم الموجة: ± 0.01 سم⁻¹ عبر كامل المجال الطيفي.',
            'تصحيح طوري آلي ومراقبة دائمة لمحاذاة المرآة في الوقت الفعلي.'
          ]
        }
      ]
    },
    {
      id: 'ftir_atr_stage',
      nameEn: 'Attenuated Total Reflectance (ATR) Diamond Crystal Stage',
      nameAr: 'وحدة الانعكاس الكلي المخفف ببلورة الألماس (Diamond ATR Unit)',
      subtitleEn: 'Single-reflection monolithic diamond crystal with pressure clamp tower',
      subtitleAr: 'بلورة ألماسية صلبة بانعكاس مفرد مع ذراع ضغط ميكانيكي لعينات البودرة والصلبة',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Attenuated Total Reflectance (ATR) has revolutionized FTIR by virtually eliminating sample preparation (no KBr pellets, no Nujol mulls, and no liquid transmission cells). The infrared beam enters an optically dense internal reflection element (monolithic Diamond or Zinc Selenide ZnSe) at an angle exceeding the critical angle (typically 45°), undergoing total internal reflection. At each reflection, an evanescent wave penetrates 0.5 to 2.0 µm into the sample placed in direct contact with the crystal. Solid, liquid, paste, or powder samples are measured directly in seconds.',
      descriptionAr:
        'أحدثت تقنية الانعكاس الكلي المخفف (ATR) ثورة في عالم مطيافية FTIR لأنها ألغت تماماً الحاجة للتحضير المعقد للعينات (لا حاجة لأقراص KBr المضغوطة بالهيدروليك ولا لزيوت نيوجول). تدخل حزمة الأشعة بلورة بصرية ذات معامل انكسار مرتفع جداً (بلورة ألماس متجانسة Diamond أو سيلينيد الزنك ZnSe) بزاوية تفوق الزاوية الحرجة (45 درجة) ليحدث انعكاس كلي داخلي. يتولد عند سطح البلورة موجة متضائلة (Evanescent Wave) تخترق العينة الملامسة للسطح لعمق ميكروميتر واحد فقط، مما يسمح بتحليل العينات الصلبة والسائلة والمساحيق والبوليمرات مباشرة في ثوانٍ.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Evanescent Wave Absorption',
          labelAr: 'فيزياء الموجة المتضائلة (Evanescent Wave)',
          iconName: 'Shield',
          titleEn: 'Penetration Depth Equation & Optical Contact Pressure',
          titleAr: 'معادلة عمق الاختراق وضغط التلامس الميكانيكي',
          briefEn: 'dp = λ / [2π·n1·√(sin²θ - (n2/n1)²)] yields ~1 µm reproducible pathlength.',
          briefAr: 'عمق الاختراق dp يحقق مساراً ضوئياً ميكروياً ثابتاً دون تخفيف العينة.',
          explanationEn:
            'Because diamond is the hardest known material (Mohs 10) and chemically inert across pH 1 to 14, high pressure can be applied via the slip-clutch pressure tower to achieve perfect optical contact even with hard plastic pellets or pharmaceutical tablets without scratching the crystal.',
          explanationAr:
            'نظراً لأن الألماس هو أصلب مادة في الطبيعة وخامل كيميائياً بالكامل في درجات الحموضة من 1 إلى 14، يتيح برج الضغط الميكانيكي المزود بمفتاح عزم عازل تطبيق ضغط هائل على العينات الصلبة والحبوب الدوائية والبوليمرات لضمان تلامس بصري كامل دون أي خدش لسطح البلورة.',
          bulletPointsEn: [
            'Monolithic Diamond Crystal: Chemical resistance from pH 1 to 14.',
            'Penetration depth (dp): Typically 1.66 µm at 1000 cm⁻¹.',
            'Calibrated torque-limiting pressure clamp (up to 40 kg/mm²).',
            'Sample volume required: < 5 mg of powder or 1 drop of liquid.'
          ],
          bulletPointsAr: [
            'بلورة ألماس متجانسة: مقاومة مطلقة للأحماض والقواعد والمذيبات.',
            'عمق الاختراق النموذجي: 1.66 ميكرون عند تردد 1000 سم⁻¹.',
            'ذراع ضغط محدد العزم لتطبيق قوة كبس مثالية تصل لـ 40 كغ/ملم².',
            'حجم العينة المطلوب: أقل من 5 ملغ للمساحيق أو قطرة واحدة للسوائل.'
          ]
        }
      ]
    },
    {
      id: 'ftir_detector',
      nameEn: 'High-Sensitivity Infrared Detectors (DLATGS & MCT)',
      nameAr: 'كواشف الأشعة تحت الحمراء (DLATGS الحبيبي وحساس MCT المبرد)',
      subtitleEn: 'Room-temperature pyroelectric DLATGS and liquid-N2 cooled photoconductive MCT',
      subtitleAr: 'كواشف كهروبيرودية تعمل بحرارة الغرفة وكواشف كمية فائقة السرعة مبردة بالنيتروجين',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'FTIR spectrometers require detectors with rapid response times and high signal-to-noise ratios across the broad infrared spectrum. Routine laboratory systems employ a Deuterated L-Alanine Doped Triglycine Sulfate (DLATGS) pyroelectric detector, which operates at room temperature by measuring temperature changes induced by modulated IR absorption. High-speed kinetics, microscopic FTIR, and trace analysis utilize Mercury Cadmium Telluride (MCT) photoconductive detectors, cryogenically cooled by Liquid Nitrogen (77 K) to achieve 10-to-50 times higher sensitivity (D*).',
      descriptionAr:
        'تتطلب مطيافية FTIR كواشف ذات استجابة زمنية فائقة السرعة ونسبة إشارة إلى ضجيج مرتفعة عبر كامل الطيف. تستخدم الأجهزة الروتينية كاشف DLATGS الكهروبيرودي الذي يعمل في درجة حرارة الغرفة بقياس تغيرات الشحنة السطحية الناتجة عن الحرارة المجهرية لفوتونات IR. بينما تستخدم الأبحاث المتقدمة وتحاليل الآثار الدقيقة كواشف MCT (تيلوريد الكادميوم والزئبق) المبردة بنيتروجين سائل (عند 77 كلفن / -196 مئوية) لتحقيق حساسية تفوق كواشف الغرفة بعشرات المرات.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Detector Physics',
          labelAr: 'فيزياء الكشف بالأشعة تحت الحمراء',
          iconName: 'Activity',
          titleEn: 'Pyroelectric Effect vs Cryogenic Quantum Photoconductivity',
          titleAr: 'مقارنة التأثير الكهروبيرودي والكواشف الكمومية المبردة',
          briefEn: 'DLATGS provides robust uncooled operation; Liquid-N2 MCT provides ultra-fast speed.',
          briefAr: 'كاشف DLATGS يوفر استقراراً دون تبريد، وكاشف MCT يوفر سرعة متناهية للحركية السريعة.',
          explanationEn:
            'DLATGS crystals exhibit spontaneous electrical polarization that varies with temperature (pyroelectric effect), detecting fast modulation frequencies up to 5 kHz. Cryogenic cooling in MCT suppresses thermal lattice vibrations (phonons), enabling bandgap photon absorption with sub-nanosecond response times for rapid kinetic studies.',
          explanationAr:
            'تتميز بلورات DLATGS بظاهرة الاستقطاب الكهربائي التلقائي المتغير مع الحرارة المجهرية، مما يتيح التقاط ترددات التعديل حتى 5 كيلوهرتز. أما كاشف MCT المبرد بالنيتروجين فيخمد الاهتزازات الشبكية الحرارية مما يسمح بامتصاص فوتونات IR بزمن استجابة أقل من جزء من النانوثانية للمطيافية الميكروية.',
          bulletPointsEn: [
            'DLATGS Detector: Uncooled pyroelectric, wide range 4000 to 400 cm⁻¹.',
            'Liquid N2-Cooled MCT Detector: D* > 2 × 10^10 cm·Hz^(1/2)/W, cut-off at 600 cm⁻¹.',
            'Analog-to-Digital Converter (ADC): 24-bit delta-sigma with dynamic range > 130 dB.',
            'Signal-to-noise ratio: Exceeding 50,000:1 for 1-minute collection at 4 cm⁻¹.'
          ],
          bulletPointsAr: [
            'كاشف DLATGS: كاشف كهروبيرودي متين يغطي من 4000 إلى 400 سم⁻¹ بحرارة الغرفة.',
            'كاشف MCT المبرد بالنيتروجين: حساسية كشف استثنائية مع قطع عند 600 سم⁻¹.',
            'محول إشارة تناظرية لرقمية (ADC): 24-بت بمدى ديناميكي يتجاوز 130 ديسبل.',
            'نسبة الإشارة إلى الضجيج (S/N): تفوق 50,000:1 لمسح مدته دقيقة واحدة بدقة 4 سم⁻¹.'
          ]
        }
      ]
    },
    {
      id: 'ftir_workstation',
      nameEn: 'FFT Mathematical Engine & Spectral Database Library',
      nameAr: 'معالج تحويل فورييه الرياضي ومكتبة الأطياف الكيميائية',
      subtitleEn: 'Interferogram Fourier deconvolution and automated chemical identification',
      subtitleAr: 'تحويل مخطط التداخل إلى طيف امتصاص والتعرف الآلي على المركبات بالذكاء الاصطناعي',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The FTIR workstation processes raw optical interferograms using the Fast Fourier Transform (FFT) algorithm, converting time/distance retardation data into an intensity-versus-wavenumber absorption spectrum: B(ν) = ∫ I(δ)·cos(2πνδ) dδ. It performs automated apodization (e.g., Happ-Genzel, Blackman-Harris) to minimize spectral leakage, phase correction, and background subtraction. The built-in identification engine compares sample spectra against comprehensive digital libraries containing over 250,000 compound reference spectra (USP, EPA, Sadtler, Aldrich) with automated Hit Quality Index (HQI) scoring.',
      descriptionAr:
        'تقوم محطة البيانات والمعالج الرياضي بمعالجة مخطط التداخل الضوئي الخام عبر خوارزمية تحويل فورييه السريع (FFT)، محولة بيانات المسار الضوئي إلى طيف امتصاصية مقابل أرقام الموجة: B(ν) = ∫ I(δ)·cos(2πνδ) dδ. تطبق المحطة دوال الترشيح الطيفي (Apodization مثل Happ-Genzel) لمنع التشوهات الجانبية، مع تصحيح الطور وطرح الخلفية الجوية ($H_2O$ و $CO_2$). كما تحتوي على محرك مطابقة آلي يقارن بصمة العينة مع مكتبات رقمية تضم أكثر من 250,000 مركب مرجعي لاشتقاق مؤشر جودة المطابقة (HQI).',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Fourier Transform Mathematics',
          labelAr: 'رياضيات تحويل فورييه ومطابقة البصمة',
          iconName: 'BookOpen',
          titleEn: 'Mathematical Transformation, Apodization & Spectral Search',
          titleAr: 'التحويل التكاملي، دوال التنعيم ومؤشر جودة المطابقة (HQI)',
          briefEn: 'Instantaneous mathematical conversion from interferogram to clean functional spectrum.',
          briefAr: 'تحويل رياضي فوري لمخطط التداخل إلى طيف مجموعات وظيفية نقي ومفسر.',
          explanationEn:
            'Because the moving mirror has finite travel, the interferogram is truncated, causing ringing artifacts around sharp peaks. Apodization functions smooth the edges to yield true peak shapes. Spectral search calculates Hit Quality Index (HQI) via Euclidean distance or correlation algorithms: HQI = 100 × (r_sample · r_lib)².',
          explanationAr:
            'نظراً لأن حركة مرآة مايكلسون محدودة بالمسافة الفيزيائية، فإن مخطط التداخل يقتطع عند النهايات مما يولد تموجات اهتزازية زائفة (Sinc function ringing). تقوم دوال Apodization بتنعيم النهايات للحصول على قمم حقيقية. ويقوم محرك البحث بحساب مؤشر جودة المطابقة (HQI) لتأكيد هوية المادة الدوائية أو الشائبة بنسبة مطابقة مئوية موثوقة.',
          bulletPointsEn: [
            'Fast Fourier Transform (FFT) processing time: < 0.05 seconds per scan.',
            'Functional group identification: Hydroxyls (3300 cm⁻¹), Carbonyls (1700 cm⁻¹), etc.',
            'Fingerprint region (1500 to 400 cm⁻¹) providing unique chemical identification.',
            'Pharmacopeial compliance: USP <854>, EP 2.2.24, and 21 CFR Part 11 audit trails.'
          ],
          bulletPointsAr: [
            'زمن معالجة تحويل فورييه: أقل من 0.05 ثانية للمسحة الواحدة.',
            'تشخيص المجموعات الوظيفية: الهيدروكسيل عند 3300 سم⁻¹، والكربونيل عند 1700 سم⁻¹.',
            'منطقة بصمة الأصبع (1500 إلى 400 سم⁻¹): تميز المركبات المتشابهة بدقة جزيئية مطلقة.',
            'مطابقة دساتير الأدوية العالمية: USP <854> و EP 2.2.24 وسجلات تدقيق 21 CFR Part 11.'
          ]
        }
      ]
    }
  ]
};
