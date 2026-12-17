import { Instrument } from '../types/models';

export const GENERIC_RAMAN_DATA: Instrument = {
  id: 'generic_raman',
  nameEn: 'Laser Raman Spectrometer (Dispersive, Confocal & Transmission)',
  nameAr: 'مقياس طيف رامان الليزري (المجهري، النفاذي والمحمول)',
  techniqueEn: 'Inelastic Light Scattering Molecular Spectroscopy (50 - 4000 cm⁻¹)',
  techniqueAr: 'مطيافية التشتت غير المرن للضوء لدراسة الاهتزازات الجزيئية والبصمة الكيميائية',
  taglineEn: 'Non-destructive molecular fingerprinting, polymorph quantification, and instant raw material ID.',
  taglineAr: 'البصمة الجزيئية غير الإتلافية للمركبات، كشف الأشكال البلورية، والتحقق الفوري من المواد الأولية.',
  descriptionEn:
    'Raman spectroscopy is a premier non-destructive vibrational spectroscopic technique based on the inelastic scattering of monochromatic laser light. When laser photons interact with molecular electron clouds, a tiny fraction (~1 in 10⁷) undergoes inelastic Raman scattering, gaining or losing vibrational energy (Stokes and Anti-Stokes shifts). Raman spectroscopy provides distinct chemical fingerprints without sample destruction, requires no preparation, and can measure through transparent glass and blister packs. In modern pharmaceutical QC and QA, Raman is indispensable for polymorph characterization, 100% raw material identification (RMID) under USP <858> and EP 2.2.48, counterfeit detection, continuous manufacturing process verification, and whole-tablet content uniformity using Transmission Raman Spectroscopy (TRS).',
  descriptionAr:
    'مطيافية رامان هي إحدى أرقى التقنيات الطيفية الاهتزازية غير الإتلافية المعتمدة على التشتت غير المرن للضوء الليزري أحادي اللون. عند اصطدام فوتونات الليزر بالسحابة الإلكترونية للجزيئات، يخضع جزء ضئيل جداً (فوتون واحد من كل 10 ملايين فوتون) لتشتت رامان غير المرن، مكتسباً أو فاقداً طاقة اهتزازية جزيئية (إزاحة ستوكس Stokes وإزاحة مضاد ستوكس Anti-Stokes). تمنح مطيافية رامان بصمة كيميائية فريدة دون الحاجة لتحضير العينة أو تخريبها، مع القدرة الفائقة على القياس المباشر عبر الزجاج والعبوات البلاستيكية وأغلفة البليستر. في مختبرات الرقابة الدوائية (QC/QA)، تعد التقنية حجر الزاوية للتمييز بين الأشكال البلورية متعددة الأشكال (Polymorphs)، والفحص الفوري 100% لهوية المواد الخام (RMID) وفق دساتير الأدوية USP <858> و EP 2.2.48، وكشف الأدوية المزيفة، وتحليل التجانس الدوائي للأقراص السليمة عبر مطيافية رامان بالنفاذ (TRS).',
  workflowStepsEn: [
    'Ultra-Narrow Linewidth Single-Frequency Laser Source (532 nm / 785 nm / 1064 nm)',
    'Laser Clean-up Bandpass Filter & Beam Collimation',
    'Dichroic Beam Splitter & High-NA Confocal Objective Lens',
    'Sample Interaction: Elastic Rayleigh & Inelastic Stokes Raman Scattering',
    'Steep Rayleigh Rejection Edge / Notch Filter (OD > 8)',
    'Confocal Pinhole Spatial Spatial Resolution (< 0.5 µm Depth Profiling)',
    'Czerny-Turner High-Throughput Spectrograph with Motorized Holographic Gratings',
    'Deep-Depletion Thermoelectrically Cooled CCD / InGaAs Array Detector (-70°C)',
    'Automated Baseline Correction, USP <858> Polystyrene Calibration & HQI Library Matching'
  ],
  workflowStepsAr: [
    'مصدر ليزري أحادي التردد فائق ضيق الحزمة (532 نانومتر / 785 نانومتر / 1064 نانومتر)',
    'مرشح تنقية وتمرير حزمة الليزر وتوجيهها بدقة عالية',
    'مقسم الحزمة ثنائي اللون (Dichroic Splitter) وعدسة المجهر التباؤري عالية الفتحة العددية',
    'تفاعل الفوتونات مع العينة: تشتت ريليه المرن وتشتت رامان الاهتزازي غير المرن',
    'مرشح القطع الحاد لحجب تشتت ريليه الفائق (Rayleigh Edge/Notch Filter OD > 8)',
    'ثقب التباؤر المكاني (Confocal Pinhole) لدقة ميكرومترية عميقة (< 0.5 ميكرون)',
    'مرسام الطيف عالي النفاذية ومحزوزات الحيود الهولوغرافية (Czerny-Turner Spectrograph)',
    'كاشف مصفوفة CCD المبرد كهروحرارياً بعمق النفاذ (-70°C) / كاشف InGaAs',
    'معالجة الإشارات، المعايرة الآلية وفق معيار بوليستيرين USP <858>، والمطابقة الطيفية HQI'
  ],
  structuralHotspots: [
    {
      id: 'spot_raman_laser',
      componentId: 'raman_laser_source',
      labelEn: 'Multi-Line Diode & DPSS Laser System',
      labelAr: 'نظام الليزر أحادي التردد متعدد الأطوال الموجية',
      roleType: 'core',
      x: 0.16,
      y: 0.38,
    },
    {
      id: 'spot_raman_optics',
      componentId: 'raman_confocal_optics',
      labelEn: 'Confocal Optics & Rayleigh Filter',
      labelAr: 'البصريات التباؤرية ومرشح حجب ريليه',
      roleType: 'core',
      x: 0.38,
      y: 0.38,
    },
    {
      id: 'spot_raman_stage',
      componentId: 'raman_sampling_stage',
      labelEn: 'Motorized XYZ Confocal Mapping Stage',
      labelAr: 'منصة العينات المجهرية الآلية XYZ والمسح الكيميائي',
      roleType: 'core',
      x: 0.50,
      y: 0.65,
    },
    {
      id: 'spot_raman_spectrograph',
      componentId: 'raman_spectrograph',
      labelEn: 'Czerny-Turner Spectrograph & Grating Turret',
      labelAr: 'مرسام الطيف ومحزوزات الحيود الهولوغرافية',
      roleType: 'core',
      x: 0.68,
      y: 0.38,
    },
    {
      id: 'spot_raman_detector',
      componentId: 'raman_detector',
      labelEn: 'Deep-Depletion TE-Cooled CCD (-70°C)',
      labelAr: 'كاشف CCD فائق الحساسية المبرد حرارياً (-70°C)',
      roleType: 'core',
      x: 0.86,
      y: 0.38,
    },
    {
      id: 'spot_raman_workstation',
      componentId: 'raman_workstation',
      labelEn: 'Chemometrics & 21 CFR Part 11 Spectral Engine',
      labelAr: 'محطة التحليل الكيمومتري والمطابقة الطيفية 21 CFR',
      roleType: 'core',
      x: 0.86,
      y: 0.75,
    },
  ],
  components: [
    {
      id: 'raman_laser_source',
      nameEn: 'Multi-Wavelength Single-Frequency Laser System',
      nameAr: 'نظام المصادر الليزرية أحادية التردد (532 / 785 / 1064 nm)',
      subtitleEn: 'Ultra-narrow linewidth (< 0.05 cm⁻¹) with precision power attenuation',
      subtitleAr: 'عرض خطي ليزري فائق الضيق مع تخميد وتحكم دقيق بالطاقة لمنع حرق العينات',
      roleType: 'core',
      visualKey: 'mobile_phase',
      descriptionEn:
        'The excitation engine houses stabilized, single-frequency lasers optimized for different pharmaceutical sample types. The standard 785 nm near-infrared diode laser provides the ideal compromise between Raman scattering efficiency and fluorescence suppression. A 532 nm green DPSS laser maximizes Raman scattering intensity (which scales inversely with the fourth power of wavelength, 1/λ⁴) for inorganic minerals and carbon nanomaterials, while a 1064 nm Nd:YAG / fiber laser completely eliminates biological and excipient autofluorescence. Automated optical power attenuators allow precise power stepping (0.1 mW to 500 mW) to prevent sample photothermal degradation.',
      descriptionAr:
        'محرك الإثارة الضوئي يضم مصادر ليزرية مستقرة أحادية التردد وموجهة خصيصاً لمختلف أنواع العينات الصيدلانية. يوفر ليزر 785 نانومتر بالأشعة تحت الحمراء القريبة التوازن الذهبي بين كفاءة تشتت رامان وتثبيط الفلورة الذاتية. بينما يقدم ليزر 532 نانومتر الأخضر أعلى شدة تشتت (حيث تتناسب شدة رامان عكساً مع القوة الرابعة لطول الموجة 1/λ⁴) لتحليل المركبات غير العضوية والأشكال الكربونية، في حين يقضي ليزر 1064 نانومتر تماماً على وميض الفلورة في المواد البيولوجية والملونات والسواغات الطبيعية. وتتيح مخمدات الطاقة الآلية ضبط طاقة الحزمة من 0.1 إلى 500 ميلي واط لحماية العينات الحساسة من الاحتراق الحراري.',
      specifications: [
        { keyEn: 'Available Wavelengths', keyAr: 'الأطوال الموجية المتوفرة', valueEn: '532 nm, 785 nm, 1064 nm', valueAr: '532 نانومتر، 785 نانومتر، 1064 نانومتر' },
        { keyEn: 'Spectral Linewidth', keyAr: 'العرض الطيفي للحزمة', valueEn: '< 0.05 cm⁻¹ (< 1 MHz)', valueAr: '< 0.05 سم⁻¹ (< 1 ميغاهرتز)' },
        { keyEn: 'Power Output Range', keyAr: 'نطاق طاقة الليزر', valueEn: '0.1 mW to 450 mW (variable)', valueAr: '0.1 ميلي واط إلى 450 ميلي واط (متغير بدقة)' },
        { keyEn: 'Wavelength Stability', keyAr: 'استقرار طول الموجة', valueEn: '< 0.005 nm / 24 hours', valueAr: '< 0.005 نانومتر على مدار 24 ساعة' },
        { keyEn: 'Laser Safety Class', keyAr: 'فئة الأمان الليزري', valueEn: 'Class 1 (interlocked enclosure)', valueAr: 'الفئة 1 (حجرة مقفلة بحساسات أمان)' }
      ],
      informationSections: [
        {
          id: 'sec_laser_physics',
          titleEn: '1/λ⁴ Wavelength Selection Strategy in QC',
          titleAr: 'فيزياء التشتت واستراتيجية اختيار طول موجة الليزر 1/λ⁴',
          contentEn:
            'Raman scattering intensity is governed by the Rayleigh-Jeans 1/λ⁴ law, meaning a 532 nm laser generates ~4.8 times stronger Raman scattering than a 785 nm laser for identical laser power. However, pharmaceutical APIs and excipients often contain conjugated double bonds or impurities that fluoresce intensely under visible excitation. The 785 nm laser is the global pharmaceutical industry standard because it suppresses most fluorescence while maintaining fast acquisition times. For heavily colored, natural, or biological samples, 1064 nm excitation completely avoids electronic transitions that trigger fluorescence.',
          contentAr:
            'تخضع شدة تشتت رامان لقانون فيزيائي صارم يتناسب مع مقلوب القوة الرابعة لطول الموجة (1/λ⁴)، مما يعني أن ليزر 532 نانومتر ينتج إشارة رامان أقوى بحوالي 4.8 مرات مقارنة بليزر 785 نانومتر عند نفس القدرة. ولكن نظراً لأن معظم المواد الفعالة الدوائية والسواغات تحتوي على روابط مترافقة أو شوائب تطلق فلورة قوية تحت الضوء المرئي، أصبح ليزر 785 نانومتر المعيار الصناعي العالمي الأول في شركات الأدوية لأنه يحجب الفلورة مع الحفاظ على سرعة قياس فائقة. وفي حال العينات البيولوجية أو الملونة بشدة، يتم التحول إلى 1064 نانومتر للقضاء الجذري على الفلورة.'
        }
      ]
    },
    {
      id: 'raman_confocal_optics',
      componentId: 'raman_confocal_optics',
      nameEn: 'Confocal Optical Microscope & Rayleigh Filter Module',
      nameAr: 'المجهر التباؤري ومرشحات حجب ريليه (Rayleigh Edge / Notch Filters)',
      subtitleEn: 'Ultra-steep OD > 8 filters with diffraction-limited confocal pinhole',
      subtitleAr: 'مرشحات فائقة الانحدار لحجب فوتونات الليزر غير المتشتتة مع ثقب تباؤري ميكروني',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'The optical engine combines clean-up bandpass filters, a 45° dichroic beam splitter, high-numerical-aperture Olympus/Leica microscope objectives (5x to 100x), and an ultra-steep Rayleigh rejection edge filter. Because elastic Rayleigh scattering is 10⁶ to 10⁸ times more intense than Raman scattering, the edge filter must attenuate the laser line by optical density > OD 8 while maintaining > 90% transmission for Stokes Raman shifted photons down to 50 cm⁻¹ from the laser line. An adjustable confocal pinhole rejects out-of-focus scattered light, providing true sub-micron 3D spatial resolution (< 0.5 µm lateral, < 1.5 µm axial).',
      descriptionAr:
        'يجمع النظام البصري بين مرشحات التنقية الأولية، ومقسم حزمة ثنائي اللون 45 درجة، وعدسات مجهرية متطورة عالية الفتحة العددية (من 5x إلى 100x)، ومرشح حجب ريليه فائق الانحدار (Ultra-Steep Edge Filter). ولأن تشتت ريليه المرن أشد بمقدار 10 ملايين إلى 100 مليون مرة من إشارة رامان، يجب على المرشح حجب خط الليزر بكثافة بصرية تتجاوز OD 8، مع السماح بنفاذ أكثر من 90% من فوتونات رامان المبتعدة بمقدار 50 سم⁻¹ فقط عن الليزر. ويعمل ثقب التباؤر (Confocal Pinhole) على استبعاد أي أشعة متشتتة خارج بؤرة التركيز، محققاً دقة تصوير مجهرية ثلاثية الأبعاد تقل عن 0.5 ميكرون.',
      specifications: [
        { keyEn: 'Rayleigh Rejection Filter', keyAr: 'مرشح حجب خط ريليه', valueEn: 'Edge Filter OD > 8.0 (> 99.999999%)', valueAr: 'مرشح حافات بكثافة بصرية تتجاوز OD 8.0' },
        { keyEn: 'Cut-off Low Wavenumber', keyAr: 'الحد الأدنى للعدد الموجي', valueEn: 'Down to 50 cm⁻¹ (Low-frequency Raman)', valueAr: 'يصل حتى 50 سم⁻¹ لكشف الروابط الشبكية' },
        { keyEn: 'Confocal Pinhole Aperture', keyAr: 'فتحة ثقب التباؤر', valueEn: 'Software motorized 10 µm to 200 µm', valueAr: 'فتحة متغيرة آلياً من 10 إلى 200 ميكرون' },
        { keyEn: 'Spatial Resolution (Lateral)', keyAr: 'الدقة المكانية الجانبية', valueEn: '< 0.5 µm (with 100x / 0.9 NA objective)', valueAr: '< 0.5 ميكرون (مع عدسة 100x)' },
        { keyEn: 'Axial Depth Resolution', keyAr: 'الدقة البؤرية في العمق (Z)', valueEn: '< 1.5 µm optical slicing', valueAr: '< 1.5 ميكرون للتشريح البصري الطبقي' }
      ],
      informationSections: [
        {
          id: 'sec_confocal_polymorph',
          titleEn: 'Confocal 3D Depth Profiling & Tablet Coating QC',
          titleAr: 'التشريح البصري التباؤري ومراقبة جودة طبقات تغليف الأقراص',
          contentEn:
            'True confocal Raman microscopy allows non-destructive optical slicing through solid pharmaceutical dosage forms without physical sectioning. By shifting the microscope focal plane in the Z-axis, analysts can measure through tablet enteric coatings, evaluate layer thickness uniformity (± 1 µm), map API distribution within sustained-release matrices, and identify crystal polymorphic transformations occurring at tablet surfaces versus cores.',
          contentAr:
            'تتيح المجهرية التباؤرية لرامان إجراء تشريح بصري ثلاثي الأبعاد غير متلف عبر المستحضرات الصيدلانية الصلبة دون الحاجة لتقطيع القرص أو كشطه. وعبر تحريك البؤرة على المحور Z، يستطيع المحلل قياس سمك طبقات التغليف المعوي (بدقة ± 1 ميكرون)، ورسم خريطة كيميائية لتوزع المادة الفعالة داخل مصفوفة القرص ممتد المفعول، وكشف أي تحول في الشكل البلوري (Polymorphism) على سطح القرص مقارنة بقلبه.'
        }
      ]
    },
    {
      id: 'raman_sampling_stage',
      componentId: 'raman_sampling_stage',
      nameEn: 'Motorized Precision XYZ Stage & Macro Sampling Adapters',
      nameAr: 'منصة العينات المجهرية الآلية XYZ ووحدات القياس المتعددة (TRS/Fiber)',
      subtitleEn: 'Sub-micron mapping with interchangeable Handheld, Fiber Probe, and TRS accessories',
      subtitleAr: 'مسح آلي عالي الدقة مع دعم مجسات الألياف الضوئية وتقنية النفاذ TRS',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'The sampling interface features a high-precision motorized XYZ translation stage with 100 nm step resolution, enabling automated area mapping, depth slicing, and high-throughput multi-well plate screening. In addition to microscopic measurement, the system incorporates specialized macro sampling accessories: an optical fiber probe for reaction monitoring and warehouse RMID, a non-contact holder for measuring through glass vials and plastic bags, and a dedicated Transmission Raman Spectroscopy (TRS) module designed specifically for intact tablet content uniformity.',
      descriptionAr:
        'تتميز واجهة أخذ العينات بمنصة آلية ثلاثية المحاور (XYZ) بدقة تحريك تصل إلى 100 نانومتر، مما يتيح المسح الكيميائي الآلي ثنائي وثلاثي الأبعاد ومسح مصفوفات العينات في أطباق الـ 96 عيناً. وبالإضافة للتحليل المجهري، يدعم النظام ملحقات قياس متخصصة: مجس الألياف الضوئية لمتابعة تفاعلات التصنيع والتحقق في المستودعات، وحامل العينات اللاتلامسي للقياس المباشر عبر القوارير الزجاجية والبوليمرية، ووحدة مطيافية رامان بالنفاذ (TRS) المخصصة لاختبار التجانس الدوائي للأقراص الدوائية السليمة دون سحقها.',
      specifications: [
        { keyEn: 'Stage Travel Range (XYZ)', keyAr: 'مجال حركة المنصة (XYZ)', valueEn: '75 mm × 50 mm × 25 mm', valueAr: '75 مم × 50 مم × 25 مم' },
        { keyEn: 'Step Resolution / Precision', keyAr: 'دقة الحركة والخطوة', valueEn: '100 nm encoder resolution (± 0.2 µm repeatability)', valueAr: '100 نانومتر (دقة تكرارية ± 0.2 ميكرون)' },
        { keyEn: 'Mapping Speed', keyAr: 'سرعة المسح الطيفي', valueEn: 'Up to 1000 spectra / second (fast mapping)', valueAr: 'تصل إلى 1000 طيف في الثانية (مسح فائق السرعة)' },
        { keyEn: 'Packaging Penetration', keyAr: 'اختراق العبوات والتغليف', valueEn: 'Up to 5 mm through clear/amber glass and polymers', valueAr: 'اختراق حتى 5 مم عبر الزجاج العسلي والبوليمرات' }
      ],
      informationSections: [
        {
          id: 'sec_transmission_raman',
          titleEn: 'Transmission Raman (TRS) for Whole-Tablet Content Uniformity',
          titleAr: 'مطيافية رامان بالنفاذ (TRS) لاختبار التجانس الدوائي للأقراص السليمة',
          contentEn:
            'Unlike conventional backscattering Raman which probes only the sample surface (top 100-200 µm), Transmission Raman Spectroscopy (TRS) illuminates one side of the intact tablet and collects scattered photons from the opposite face. Due to multiple diffuse scattering events, the collected light samples the entire bulk volume of the tablet. TRS provides representative bulk quantification in under 5 seconds per tablet, replacing destructive HPLC sample preparation and making 100% batch release feasible.',
          contentAr:
            'على عكس مطيافية رامان الانعكاسية التقليدية التي تقيس سطح العينة فقط (أول 100 إلى 200 ميكرون)، تعتمد مطيافية رامان بالنفاذ (TRS) على إضاءة وجه القرص الدوائي السليم بالليزر وجمع الفوتونات المتشتتة من الوجه المقابل. وبفضل التشتت الانتشاري المتكرر، تخترق الفوتونات كامل الحجم الداخلي للقرص. توفر هذه التقنية تقييماً دقيقاً وممثلاً لكمية المادة الفعالة خلال أقل من 5 ثوانٍ لكل قرص، مستغنية عن تحضير عينات HPLC المضني ومعلنة إمكانية فحص دفعات كاملة بنسبة 100% دون تخريب.'
        }
      ]
    },
    {
      id: 'raman_spectrograph',
      componentId: 'raman_spectrograph',
      nameEn: 'Czerny-Turner High-Throughput Spectrograph & Dual Grating Turret',
      nameAr: 'مرسام الطيف عالي النفاذية (Czerny-Turner) وبرج محزوزات الحيود الآلي',
      subtitleEn: 'Motorized dual-grating turret for broad spectral coverage or ultra-high resolution (< 0.5 cm⁻¹)',
      subtitleAr: 'محزوزات حيود هولوغرافية آلية تمنح مجالاً عريضاً (50-4000 سم⁻¹) أو دقة طيفية فائقة (< 0.5 سم⁻¹)',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'The dispersion block utilizes an aberration-corrected Czerny-Turner optical configuration with toroidal collimating and focusing mirrors for optimal light throughput and minimal astigmatism. A motorized turret holds multiple blazed holographic diffraction gratings (e.g., 600 lines/mm for wide spectral overview from 50 to 4000 cm⁻¹, and 1800 or 2400 lines/mm for resolving split vibrational bands in crystal polymorphs). The spectrograph features motorized slit control (10 µm to 200 µm) and zero-backlash wavelength positioning.',
      descriptionAr:
        'تعتمد وحدة تفريق الأطوال الموجية على تصميم بصري متقدم خالٍ من الانحرافات (Czerny-Turner) مزود بمرايا حلقية تركز الضوء بكفاءة قصوى وتمنع التشتت اللابؤري. يحمل البرج الآلي محزوزات حيود هولوغرافية متعددة (مثل محزوز 600 خط/مم للمسح الطيفي العريض الشامل من 50 إلى 4000 سم⁻¹، ومحزوز 1800 أو 2400 خط/مم للفصل فائق الدقة بين القمم الاهتزازية المتقاربة جداً للأشكال البلورية متعددة الأشكال). كما يتميز المرسام بشق دخول آلي التحكم ومحركات توجيه عديمة الارتجاع (Zero-Backlash).',
      specifications: [
        { keyEn: 'Optical Focal Length', keyAr: 'البعد البؤري البصري', valueEn: '250 mm to 300 mm', valueAr: '250 مم إلى 300 مم' },
        { keyEn: 'Diffraction Gratings', keyAr: 'محزوزات الحيود', valueEn: '600, 1200, 1800 lines/mm (blazed holographic)', valueAr: '600، 1200، 1800 خط/مم هولوغرافية' },
        { keyEn: 'Spectral Range', keyAr: 'المجال الطيفي المقاس', valueEn: '50 to 4000 cm⁻¹ (Stokes shift)', valueAr: '50 إلى 4000 سم⁻¹ (إزاحة ستوكس)' },
        { keyEn: 'Spectral Resolution', keyAr: 'الدقة الطيفية الفاصلة', valueEn: '< 0.8 cm⁻¹ (with 1800 l/mm grating)', valueAr: '< 0.8 سم⁻¹ (مع محزوز 1800 خط/مم)' },
        { keyEn: 'Wavelength Repeatability', keyAr: 'دقة تكرارية الطول الموجي', valueEn: '± 0.05 cm⁻¹', valueAr: '± 0.05 سم⁻¹' }
      ],
      informationSections: [
        {
          id: 'sec_raman_shift_math',
          titleEn: 'Raman Shift Formula & Stokes vs. Anti-Stokes Physics',
          titleAr: 'معادلة إزاحة رامان وفيزياء قمم ستوكس ومضاد ستوكس',
          contentEn:
            'The Raman shift (Δν in cm⁻¹) is calculated independently of the excitation laser wavelength: Δν = (1/λ_laser - 1/λ_scattered) × 10⁷. Stokes Raman photons emerge at lower frequencies (longer wavelengths) because the molecule was excited from its ground vibrational state (v=0) to an excited state (v=1). Anti-Stokes photons occur when an already vibrationally excited molecule drops to the ground state, emerging with higher energy. In pharmaceutical QC, Stokes scattering is measured because ground-state populations are vastly higher at room temperature according to the Boltzmann distribution: N_excited/N_ground = exp(-ΔE/kT).',
          contentAr:
            'تحسب إزاحة رامان (Δν بواحدة سم⁻¹) كخاصية جزيئية مستقلة تماماً عن طول موجة ليزر الإثارة: Δν = (1/λ_laser - 1/λ_scattered) × 10⁷. تنبعث فوتونات ستوكس بترددات أقل (أطوال موجية أطول) لأن الجزيء امتص طاقة وانتقل من الحالة الاهتزازية القاعية (v=0) إلى حالة مثارة (v=1). بينما تنبعث فوتونات مضاد ستوكس عندما يكون الجزيء مثاراً أصلاً فيهبط إلى الحالة القاعية مانحاً طاقته للفوتون. وفي التحاليل الدوائية القياسية، يتم قياس تشتت ستوكس لأن أغلبية الجزيئات تتواجد في الحالة القاعية عند درجة حرارة الغرفة وفق توزيع بولتزمان: N_excited/N_ground = exp(-ΔE/kT).'
        }
      ]
    },
    {
      id: 'raman_detector',
      componentId: 'raman_detector',
      nameEn: 'Deep-Depletion Thermoelectrically Cooled CCD Array (-70°C)',
      nameAr: 'كاشف مصفوفة CCD المبرد كهروحرارياً فائق النفاذ (-70°C)',
      subtitleEn: 'Back-illuminated deep depletion sensor with ultra-low dark current (< 0.001 e⁻/pixel/s)',
      subtitleAr: 'مصفوفة إلكترونية مضاءة خلفياً بتيار عتمة شبه معدوم وكفاءة كمومية قصوى في الـ NIR',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The detection module features a scientific back-illuminated, deep-depletion Charge-Coupled Device (CCD) array sensor (1024 × 256 or 2048 × 512 pixels). The deep-depletion silicon architecture enhances quantum efficiency in the near-infrared region (700 to 1050 nm) up to > 85%, while proprietary fringe-suppression coating eliminates etaloning artifacts. The CCD is hermetically vacuum-sealed and thermoelectrically cooled down to -70°C (or liquid-nitrogen cooled to -100°C), reducing thermal dark current to negligible levels (< 0.001 electrons/pixel/second) for long integration times on weak Raman scatterers.',
      descriptionAr:
        'تحتوي وحدة الكشف على مصفوفة حساسات CCD علمية مضاءة خلفياً ذات عمق نفاذ فائق (1024 × 256 أو 2048 × 512 بكسل). ترفع تقنية عمق النفاذ الكفاءة الكمومية (Quantum Efficiency) في مجال الأشعة تحت الحمراء القريبة (700 إلى 1050 نانومتر) لأكثر من 85%، مع طلاء مضاد للانعكاس الداخلي يمنع تشكل تموجات التداخل (Etaloning). ويتم عزل الحساس في غرفة مفرغة ومبردة بواسطة بلتييه خماسي المراحل حتى -70°C، مما يقلص تيار العتمة الحراري إلى مستويات شبه معدومة (< 0.001 إلكترون/بكسل/ثانية) ويتيح أوقات تكامل طويلة لكشف الإشارات الضعيفة جداً.',
      specifications: [
        { keyEn: 'Sensor Architecture', keyAr: 'بنية الحساس الإلكتروني', valueEn: 'Back-Illuminated Deep-Depletion CCD (1024 × 256 pixels)', valueAr: 'مصفوفة CCD مضاءة خلفياً بعمق نفاذ فائق (1024 × 256 بكسل)' },
        { keyEn: 'Cooling Temperature', keyAr: 'درجة حرارة التبريد', valueEn: '-70°C (multi-stage thermoelectric Peltier)', valueAr: '-70 مئوية (تبريد بلتييه كهروحراري بدون سوائل)' },
        { keyEn: 'Dark Current', keyAr: 'تيار العتمة الحراري', valueEn: '< 0.001 e⁻/pixel/sec at -70°C', valueAr: '< 0.001 إلكترون/بكسل/ثانية عند -70°C' },
        { keyEn: 'Readout Noise', keyAr: 'ضجيج القراءة الإلكترونية', valueEn: '< 3.5 e⁻ RMS at 100 kHz', valueAr: '< 3.5 إلكترون RMS عند 100 كيلوهرتز' },
        { keyEn: 'Dynamic Range', keyAr: 'المجال الديناميكي للحساس', valueEn: '16-bit A/D converter (65,536 counts)', valueAr: 'محول رقمي 16-بت (65,536 تدريجة)' }
      ],
      informationSections: [
        {
          id: 'sec_detector_etloning',
          titleEn: 'Anti-Etaloning & NIR Sensitivity in Raman QC',
          titleAr: 'منع تداخلات إيتالونينغ وحساسية الأشعة تحت الحمراء القريبة',
          contentEn:
            'When conducting Raman spectroscopy with 785 nm excitation, Stokes Raman photons fall between 800 and 1050 nm. Standard silicon CCDs become semi-transparent at these wavelengths, causing multiple internal reflections between the front and back surfaces known as optical etaloning (fringe oscillations that look like false Raman peaks). Deep-depletion CCD technology increases silicon thickness to 40-50 µm with graded dopant fields, completely absorbing NIR photons, preventing etaloning, and ensuring pure spectral peaks.',
          contentAr:
            'عند إجراء مطيافية رامان بإثارة 785 نانومتر، تقع فوتونات رامان في المجال بين 800 و 1050 نانومتر. تصبح رقاقات السيليكون التقليدية شبه شفافة عند هذه الأطوال، مما يسبب انعكاسات داخلية متكررة بين سطحي الشريحة ينتج عنها تموجات اهتزازية وهمية تشبه قمم رامان الكاذبة (ظاهرة الإيتالونينغ Etaloning). وتقوم تقنية CCD ذات عمق النفاذ بزيادة سماكة طبقة السيليكون إلى 40-50 ميكرون، مما يضمن امتصاص كامل الفوتونات ومنع التموجات وتوليد أطياف نقية مطابقة للمواصفات الدستورية.'
        }
      ]
    },
    {
      id: 'raman_workstation',
      componentId: 'raman_workstation',
      nameEn: 'Chemometrics Workstation & 21 CFR Part 11 RMID Engine',
      nameAr: 'محطة التحليل الكيمومتري والمطابقة الطيفية 21 CFR Part 11',
      subtitleEn: 'USP <858> / EP 2.2.48 compliant with HQI library matching and PLS quantification',
      subtitleAr: 'مطابقة لمواصفات دساتير الأدوية الأمريكية والأوروبية مع خوارزميات المطابقة والتحليل الكمي',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The software workstation operates in full compliance with FDA 21 CFR Part 11, USP <858>, and EP 2.2.48. It features automated daily qualification protocols using traceable polystyrene and silicon standards, automated polynomial baseline correction to remove residual fluorescence, and advanced Hit Quality Index (HQI) spectral matching against verified pharmaceutical library databases (over 15,000 APIs, excipients, and counterfeits). The chemometrics suite includes Principal Component Analysis (PCA) for raw material clustering and Partial Least Squares (PLS) regression for quantitating amorphous versus crystalline API ratios down to 0.5% w/w.',
      descriptionAr:
        'تعمل محطة البرمجيات بتوافق كامل مع معايير إدارة الغذاء والدواء الأمريكية FDA 21 CFR Part 11، ودستور الأدوية الأمريكي USP <858> والأوروبي EP 2.2.48. وتتضمن بروتوكولات تأهيل يومية آلية باستخدام معايير البوليستيرين والسيليكون المعتمدة دولياً، وخوارزميات تصحيح خط الأساس متعدّدة الحدود لإزالة أي فلورة متبقية، ونظام مطابقة طيفي ذكي يحسب مؤشر جودة التطابق (Hit Quality Index - HQI) بمقارنة العينة مع قواعد بيانات تحتوي أكثر من 15,000 مادة فعالة وسواغ ودواء مزيف. كما يشتمل البرنامج على أدوات كيمومترية متقدمة مثل تحليل المكونات الرئيسية (PCA) وتراجع المربعات الصغرى الجزئية (PLS) لتقدير نسبة المادة غير المتبلورة (Amorphous) مقابل المتبلورة بدقة تصل إلى 0.5% بالوزن.',
      specifications: [
        { keyEn: 'Regulatory Compliance', keyAr: 'الامتثال للمعايير التنظيمية', valueEn: 'FDA 21 CFR Part 11, USP <858>, EP 2.2.48, PIC/S', valueAr: 'FDA 21 CFR Part 11، ودساتير الأدوية USP <858> و EP 2.2.48' },
        { keyEn: 'Calibration Verification', keyAr: 'معايرة التحقق الطيفي', valueEn: 'Automated Polystyrene standard (1001.4 cm⁻¹ peak)', valueAr: 'معيار بوليستيرين آلي (قمة 1001.4 سم⁻¹ بدقة ± 1 سم⁻¹)' },
        { keyEn: 'Identification Algorithm', keyAr: 'خوارزمية التعرف والمطابقة', valueEn: 'Spectral Correlation Coefficient / HQI > 95%', valueAr: 'معامل الارتباط الطيفي ومؤشر جودة التطابق HQI > 95%' },
        { keyEn: 'Quantitative Chemometrics', keyAr: 'الكيمومترية والتحليل الكمي', valueEn: 'PLS, PCR, PCA, Classical Least Squares (CLS)', valueAr: 'نماذج PLS و PCA و CLS للتحليل الكمي البلوري' },
        { keyEn: 'Data Audit Trail', keyAr: 'سجل التدقيق الإلكتروني', valueEn: 'Encrypted tamper-evident database with e-signatures', valueAr: 'قاعدة بيانات مشفرة ضد التعديل مع توقيعات إلكترونية' }
      ],
      informationSections: [
        {
          id: 'sec_rmid_warehouse',
          titleEn: '100% Warehouse Container Raw Material ID (RMID)',
          titleAr: 'التحقق الفوري 100% من هوية براميل المواد الأولية في المستودعات',
          contentEn:
            'Traditional raw material release requires quarantine, manual drum opening, sampling, and multi-day chromatographic testing—risking operator exposure, cross-contamination, and warehouse bottlenecks. Using handheld or fiber-optic Raman, operators analyze raw materials through sealed transparent or amber polyethylene liners in seconds. By passing laser light through the packaging and collecting scattered Raman signals, warehouse receiving bays achieve 100% drum-by-drum verification with zero exposure and zero material waste.',
          contentAr:
            'تتطلب إجراءات تحرير المواد الأولية التقليدية عزل البراميل وفتحها وأخذ عينات ونقلها للمختبر وفحصها بالكروماتوغرافيا لعدة أيام، مما يعرض الفني للمواد الكيميائية ويزيد خطر التلوث التبادلي ويبطئ سلاسل التوريد. وباستخدام أجهزة رامان المحمولة، يستطيع المشغل مسح المواد مباشرة عبر أكياس البولي إيثيلين الشفافة أو العسّلية المغلقة خلال 3 ثوانٍ فقط. ومن خلال اختراق الليزر للغلاف والتقاط البصمة الجزيئية الصافية، ينجز مستودع المواد الأولية فحصاً شاملاً بنسبة 100% لكل برميل على حدة دون فتح العبوات أو إهدار غرام واحد من المادة.'
        }
      ]
    }
  ],
  typesOverviewEn: [
    {
      typeName: 'Dispersive Confocal Raman Microscopy',
      badge: 'Confocal 3D',
      principle: 'Combines optical microscopy with spatial pinholes to provide sub-micron lateral (< 0.5 µm) and depth (< 1.5 µm) chemical imaging and polymorph mapping of solid formulations.',
      mainUseCases: 'API polymorphic phase transitions, tablet coating thickness uniformity, drug-excipient interaction mapping, stability degradation kinetics.'
    },
    {
      typeName: 'Handheld & Portable Raman (RMID)',
      badge: 'Warehouse RMID',
      principle: 'Compact ergonomic battery-powered unit with 785 nm or 1064 nm laser, barcode scanner, and point-and-shoot packaging penetration optics.',
      mainUseCases: '100% raw material container identification in warehouse quarantine bays, counterfeit pharmaceutical screening in field inspections.'
    },
    {
      typeName: 'Transmission Raman Spectroscopy (TRS)',
      badge: 'Bulk Content Uniformity',
      principle: 'Illuminates one side of an intact solid tablet/capsule and collects transmitted scattered photons from the opposite side, sampling the entire internal bulk volume.',
      mainUseCases: 'Non-destructive content uniformity (CU) testing (replaces HPLC dissolution/assay), polymorph quantification in intact tablets, continuous manufacturing release.'
    },
    {
      typeName: 'Surface-Enhanced Raman Spectroscopy (SERS)',
      badge: 'Ultra-Trace Plasmonic',
      principle: 'Uses localized surface plasmon resonance on metallic nanostructures (silver/gold colloids or patterned substrates) to amplify Raman cross-sections by 10⁶ to 10¹⁴ fold.',
      mainUseCases: 'Ultra-trace detection of genotoxic impurities (nitrosamines, alkyl halides), picogram-level cleaning validation on stainless steel vessels, biomarker diagnostics.'
    },
    {
      typeName: 'Spatially Offset Raman Spectroscopy (SORS)',
      badge: 'Deep Non-Invasive',
      principle: 'Collects Raman scattered photons at spatial offsets (several millimeters) from the laser excitation point to suppress surface packaging signals and isolate sub-surface chemistry.',
      mainUseCases: 'Identification through thick opaque plastic containers, dark amber glass bottles, paper sacks, and multi-layer blister packaging without opening.'
    },
    {
      typeName: 'FT-Raman (1064 nm Interferometric)',
      badge: 'Zero Fluorescence',
      principle: 'Utilizes an Nd:YAG 1064 nm laser paired with a Michelson interferometer and InGaAs detector to excite samples below the energy threshold of electronic fluorescence.',
      mainUseCases: 'Biological macromolecules, colored herbal extracts, fluorescent APIs and dyes, polymers, and complex natural product formulations.'
    },
    {
      typeName: 'Resonance Raman Spectroscopy (RRS)',
      badge: 'Chromophore Selective',
      principle: 'Tunes laser excitation wavelength to match an electronic absorption band of a specific chromophore, enhancing its vibrational modes by 10³ to 10⁵ times.',
      mainUseCases: 'Metalloproteins, heme-containing biopharmaceuticals, conjugated polyenes, and targeted active site structural characterization in biotechnology.'
    }
  ],
  typesOverviewAr: [
    {
      typeName: 'المطيافية المجهرية التشتتية التباؤرية (Confocal Raman Microscopy)',
      badge: 'مجهري تباؤري 3D',
      principle: 'تدمج المجهر الضوئي فائق التكبير مع ثقوب التباؤر المكانية لتوفير تصوير كيميائي مجهري ثلاثي الأبعاد بدقة أفقية (< 0.5 ميكرون) وعمودية (< 1.5 ميكرون).',
      mainUseCases: 'كشف الأشكال البلورية المتعددة (Polymorphs)، قياس تجانس سماكة طبقات التغليف المعوي، رسم خرائط توزع المادة الفعالة، ودراسة حركية التحلل الفيزيائي.'
    },
    {
      typeName: 'أجهزة رامان المحمولة للتحقق السريع (Handheld & Portable RMID)',
      badge: 'فحص المستودعات 100%',
      principle: 'أجهزة مدمجة تعمل بالبطارية مزودة بليزر 785 أو 1064 نانومتر، وقارئ باركود، وبصريات موجهة لاختراق العبوات البلاستيكية والزجاجية دون فتحها.',
      mainUseCases: 'التحقق الفوري 100% من هوية براميل المواد الأولية الواردة إلى مستودعات الأدوية، وكشف الأدوية المقلدة والمغشوشة في التفتيش الميداني.'
    },
    {
      typeName: 'مطيافية رامان بالنفاذ الكلي (Transmission Raman - TRS)',
      badge: 'تجانس الأقراص السليمة',
      principle: 'تسليط الليزر على أحد وجهي القرص الدوائي السليم وجمع الفوتونات المتشتتة من الوجه المقابل، مما يتيح سبر كامل الحجم الداخلي للقرص دون الاكتفاء بالسطح.',
      mainUseCases: 'اختبار تجانس المحتوى الدوائي (Content Uniformity) للأقراص السليمة دون تحضير عينات أو إتلافها (بديل الـ HPLC)، ومراقبة التصنيع المستمر.'
    },
    {
      typeName: 'مطيافية رامان المعززة بالسطح النانوي (SERS)',
      badge: 'كشف فائق الحساسية',
      principle: 'تعتمد على رنين البلازمون السطحي على البنى النانوية للمعادن النبيلة (الذهب أو الفضة) لتضخيم إشارة رامان بمقدار مليون إلى 100 تريليون مرة (10⁶ - 10¹⁴).',
      mainUseCases: 'الكشف عن الشوائب الجينية فائقة السمية (النيتروزامينات) بتراكيز النانو والبيكوغرام، واختبارات التحقق من تنظيف خطوط الإنتاج (Cleaning Validation).'
    },
    {
      typeName: 'مطيافية رامان بالإزاحة الفضائية (Spatially Offset - SORS)',
      badge: 'اختراق العبوات المعتمة',
      principle: 'جمع فوتونات رامان من نقاط تبعد مسافة مليمترية عن نقطة الإثارة، مما يقمع إشارة غلاف العبوة السطحي ويعزل طيف المادة الكيميائية الموجودة في العمق.',
      mainUseCases: 'التعرف على المواد عبر عبوات البلاستيك المعتمة، وزجاجات الزجاج العسلي الداكن، وأكياس الورق السميكة متعددة الطبقات دون الحاجة لفتحها.'
    },
    {
      typeName: 'مطيافية رامان بتحويل فورييه (FT-Raman 1064 nm)',
      badge: 'انعدام الفلورة تماماً',
      principle: 'تستخدم ليزر 1064 نانومتر في الأشعة تحت الحمراء القريبة مع مقياس تداخل مايكلسون وكاشف InGaAs لإثارة الجزيئات دون بلوغ عتبة الفلورة الإلكترونية.',
      mainUseCases: 'تحليل الجزيئات البيولوجية الضخمة، الخلاصات العشبية والملونة، البوليمرات، والمستحضرات الطبيعية التي تفشل الأجهزة العادية في قياسها بسبب الوميض.'
    },
    {
      typeName: 'مطيافية رامان بالرنين (Resonance Raman - RRS)',
      badge: 'انتقائية الكروموفور',
      principle: 'مواءمة طول موجة الليزر مع حزمة الامتصاص الإلكتروني لمجموعة لونية محددة في الجزيء، مما يضخم قممها الاهتزازية بنحو 1000 إلى 100,000 مرة.',
      mainUseCases: 'البروتينات المعدنية، والمستحضرات الصيدلانية البيولوجية الحاوية على الهيم، والجزيئات المعقدة لدراسة مراكز التفاعل النشطة بدقة فائقة.'
    }
  ]
};
