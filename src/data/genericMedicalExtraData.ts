import { Instrument } from '../types/models';

/**
 * ============================================================================
 * EXTENDED MEDICAL DIAGNOSTICS & GENETICS / MOLECULAR BIOLOGY FLEET
 * 1. Benchtop Next-Generation Sequencing System (generic_ngs_sequencer)
 * 2. Microvolume UV-Vis & Qubit Fluorometer (generic_nanodrop_fluorometer)
 * 3. Multi-Capillary Sanger Genetic Analyzer (generic_sanger_sequencer)
 * 4. Automated Flow-Cytometry & Microscopy Urinalysis (generic_urinalysis_analyzer)
 * 5. Automated Blood Bank Gel-Card Analyzer (generic_blood_bank_analyzer)
 * ============================================================================
 */

export const GENERIC_NGS_SEQUENCER_DATA: Instrument = {
  id: 'generic_ngs_sequencer',
  nameEn: 'Benchtop Next-Generation Sequencing System (NGS / Sequencing-by-Synthesis)',
  nameAr: 'جهاز التسلسل الجيني من الجيل التالي (Benchtop NGS DNA/RNA Sequencer)',
  techniqueEn: 'Clonal Bridge Amplification & Dual-Color Sequencing-by-Synthesis (SBS)',
  techniqueAr: 'التضخيم الجسري النسيلي والتسلسل الكيميائي بالتركيب (Sequencing-by-Synthesis SBS)',
  taglineEn: 'Clinical Exome, Oncology Panel & Microbial Metagenomics at Q30 > 85% and 1–120 GB Output per Flow Cell',
  taglineAr: 'قراءة الجينوم ولوحات الأورام والأمراض الوراثية بدقة Q30 > 85% وإنتاجية تصل إلى 120 جيجابايت لكل شريحة تدفق',
  descriptionEn:
    'Integrated clinical Next-Generation Sequencing (NGS) benchtop platform (Illumina MiSeq / NextSeq class) combining microfluidic patterned flow-cell fluidics, on-board isothermal cluster generation, reversible dye-terminator Sequencing-by-Synthesis (SBS) chemistry, and high-NA dual-wavelength CMOS optical scanning. Denatured adapter-ligated DNA libraries hybridize onto nanowell flow cells, amplify clonally into dense clusters, and undergo cyclic incorporation-cleavage imaging to call millions of paired-end reads simultaneously with Phred Q-scores > Q30 for hereditary panels, somatic tumor profiling, and viral surveillance.',
  descriptionAr:
    'منصة مخبرية متكاملة لقراءة التسلسل الجيني من الجيل التالي (NGS) بنظام Sequencing-by-Synthesis (SBS) في جناح Post-PCR (−15 Pa). تستقبل المنصة مكتبات الـ DNA/cDNA المحضرة داخل شريحة تدفق زجاجية دقيقة (Flow Cell) مطلية بمسابير الأوليغونيوكليوتيد، حيث يتم التضخيم الجسري المتساوي الحرارة لتكوين ملايين العناقيد النسيلية، ثم تضاف النيوكليوتيدات الموسومة فلورياً القابلة للعكس دورةً بعد أخرى وتُلتقط إشارتها بكاميرا CMOS عالية الدقة لإصدار ملايين القراءات المزدوجة (Paired-End Reads) بجودة Q30 تتجاوز 85%.',
  workflowStepsEn: [
    'Library Quantification & Pooling: Quantify normalized dsDNA libraries via fluorometry/qPCR; dilute and NaOH-denature pooled libraries with PhiX control spike-in (1–5%)',
    'Pre-Filled Reagent Cartridge & Flow Cell Seating: Thaw sealed SBS reagent cartridge gently, load sample library well, wipe patterned glass flow cell, and latch onto vacuum fluidics manifold',
    'Isothermal Clonal Bridge Amplification: Microfluidic pump primes flow cell; grafted primers capture library fragments and amplify into 500–1,000 identical clonal clusters per nanowell',
    'Cyclic SBS Chemistry & Dual-Laser Imaging: Reversible fluorescent terminators incorporate one base per cycle; high-NA objective scans across tiles before chemical cleavage resets the 3′-OH group',
    'Primary Base-Calling & FASTQ/VCF Secondary QC: Real-Time Analysis (RTA) computes cluster density, %PF, Q30 quality distribution, and demultiplexes FASTQ files to clinical bioinformatics pipeline',
  ],
  workflowStepsAr: [
    'معايرة المكتبة الجينية وتفككها: قياس تركيز مكتبة الـ dsDNA بالفلورومتر وإضافة شاهد PhiX القياسي (1–5%) مع التمسخ القلوي للخيوط المفردة',
    'تحميل خرطوشة الكواشف وشريحة التدفق (Flow Cell): تثبيت الشريحة الزجاجية النظيفة على قاعدة التفريغ وإدخال خرطوشة الكواشف المبردة في الحجرة السفلية',
    'توليد العناقيد بالتضخيم الجسري: تتدفق الشدف وترتبط بمسابير السطح لتتضاعف حرارياً إلى ملايين العناقيد المتطابقة داخل الحفر النانوية',
    'دورات التسلسل بالتركيب والتصوير الليزري: يرتبط نيوكليوتيد واحد موقوف الطرف في كل دورة، تلتقط الكاميرا وميض الفلورة ثم يُقصّ الواسم لبدء القاعدة التالية',
    'تحويل الإشارة إلى ملفات FASTQ ومراجعة جودة Q30: تدقيق كثافة العناقيد ونسبة القراءات المارة (%PF) وجودة Phred ≥ Q30 قبل استدعاء الطفرات السريرية VCF',
  ],
  components: [
    {
      id: 'ngs_flowcell_stage',
      nameEn: 'Patterned Nanowell Glass Flow Cell & Vacuum Fluidics Manifold',
      nameAr: 'حجرة شريحة التدفق الزجاجية النانوية ومنظم الموائع الدقيقة (Flow Cell Stage)',
      subtitleEn: 'Thermally controlled 20–60 °C glass microfluidic chip hosting millions of clonal clusters',
      subtitleAr: 'منصة تفريغ وتسخين دقيقة تثبت شريحة التدفق المبطنة وتضخ الكواشف والإنزيمات بدقة ميكروليترية',
      roleType: 'core',
      visualKey: 'cell',
      descriptionEn:
        'Precision vacuum chuck locks the borosilicate patterned flow cell flat within ±2 µm focal tolerance over a fast Peltier temperature block for isothermal bridge amplification and controlled cleavage kinetics.',
      descriptionAr:
        'حامل بتفريغ ميكانيكي يثبت شريحة التدفق الزجاجية بدقة محورية ±2 ميكرون فوق صفيحة بيلتيير حرارية لضمان التضخيم الجسري المتساوي الحرارة وإدخال الموائع عبر القنوات الدقيقة.',
      informationSections: [
        {
          id: 'alignment',
          titleEn: 'Nanowell Spacing & Cluster Density',
          titleAr: 'الحفر النانوية ومنع تداخل العناقيد',
          contentEn:
            'Ordered nanowell exclusion limits prevent polyclonal cluster merging, raising usable Passing Filter (%PF) density up to >85%.',
          contentAr:
            'تمنع الحفر النانوية المنظمة تداخل العناقيد الجينية المجاورة، مما يرفع نسبة القراءات الصافية (%PF) وتقليل التشويش البصري.',
        },
      ],
      specifications: [
        { keyEn: 'Flow Cell Output Tiers', keyAr: 'إنتاجية شرائح التدفق', valueEn: '1.2 – 120 GB / Run (15M – 400M Reads)', valueAr: '1.2 إلى 120 جيجابايت لكل دورة' },
      ],
    },
    {
      id: 'ngs_sbs_reagent_cartridge',
      nameEn: 'RFID-Tracked Refrigerated SBS Reagent Cartridge & Sipper Manifold',
      nameAr: 'حجرة خرطوشة الكواشف المبردة ومشط الأنابيب الآلي (SBS Cartridge Bay)',
      subtitleEn: 'Foil-sealed reversible terminators, polymerase, and cleavage buffers under Peltier cooling',
      subtitleAr: 'حاضنة مبردة تضم النيوكليوتيدات الموسومة وإنزيمات البوليميراز والقطع مع قارئ RFID',
      roleType: 'core',
      visualKey: 'cooler',
      descriptionEn:
        'Lower front bay cools ready-to-run RFID-coded SBS reagent cartridges while multi-channel metallic sippers pierce foil seals to aspirate incorporation, scan, cleavage, and wash buffers sequentially.',
      descriptionAr:
        'حجرة سفلية مبردة بباب زجاجي تثبت خرطوشة الكواشف المغلفة؛ تخترق إبر السحب المعدنية أغطية القصدير لضخ محاليل الإضافة والغسل والقطع وفق الترتيب المبرمج.',
      informationSections: [
        {
          id: 'chemistry',
          titleEn: 'Reversible Terminator Cycle',
          titleAr: 'آلية الموقف العكوس للنيوكليوتيدات',
          contentEn:
            '3′-O-azidomethyl blocking groups halt polymerase after exactly one nucleotide addition, then TCEP cleaves both blocker and fluorophore cleanly.',
          contentAr:
            'توقف مجموعة الحماية إضافة أكثر من قاعدة واحدة في الدورة، ثم يزيلها محلول TCEP مع الصبغة لتنطلق الدورة التالية بسلاسة.',
        },
      ],
      specifications: [
        { keyEn: 'Read Length Configs', keyAr: 'أطوال القراءة', valueEn: '2×75 bp, 2×150 bp, 2×300 bp Paired-End', valueAr: '2×75، 2×150، 2×300 زوج قواعد' },
      ],
    },
    {
      id: 'ngs_dual_laser_cmos_optics',
      nameEn: 'Dual-Wavelength Solid-State Laser & High-NA CMOS Camera Engine',
      nameAr: 'منظومة التصوير البصري بالليزر المزدوج وكاميرا CMOS عالية الاستبانة',
      subtitleEn: '450 nm Blue / 532 nm Green excitation resolving 2-channel & 4-channel cluster bases',
      subtitleAr: 'موضوعات ضوئية مزدوجة الليزر تمسح سطح الشريحة بدقة الميكرون لاستدعاء قواعد A/T/C/G',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Closed vibration-isolated optical deck utilizes high-power 450 nm and 532 nm excitation lasers paired with precision autofocus tracking and scientific CMOS detectors capturing >1,000 tiles per cycle.',
      descriptionAr:
        'طاولة بصرية معزولة الاهتزاز تستخدم شعاعي ليزر (أزرق وأخضر) مع ضبط بؤري تلقائي فوري وعدسات واسعة الفتحة لتصوير ملايين العناقيد المضيئة بدقة فائقة.',
      informationSections: [
        {
          id: 'two_color',
          titleEn: '2-Channel Base Matrix',
          titleAr: 'فك تشفير القواعد الأربع باللونين',
          contentEn:
            'C emits Blue only, T emits Green only, A emits both Blue+Green, and G remains dark—halving scan duration without sacrificing Q30 fidelity.',
          contentAr:
            'تضيء C بالأزرق، T بالأخضر، A باللونين معاً، وتبقى G داكنة؛ مما يضاعف سرعة المسح ويحافظ على دقة > Q30.',
        },
      ],
      specifications: [
        { keyEn: 'Phred Q30 Accuracy', keyAr: 'نسبة جودة Q30', valueEn: '> 85% – 92% Bases ≥ Q30 (Error < 0.1%)', valueAr: 'أكثر من 85%–92% بمؤشر Q30' },
      ],
    },
    {
      id: 'ngs_onboard_rta_compute',
      nameEn: 'On-Board FPGA Real-Time Analysis (RTA) Compute & Touchscreen UI',
      nameAr: 'وحدة المعالجة الجينية الفورية FPGA وواجهة متابعة القراءات الحية',
      subtitleEn: 'Hardware-accelerated image intensity extraction, phasing correction & FASTQ generation',
      subtitleAr: 'معالج مسرّع يحول صور الفلورة إلى قراءات FASTQ ويراقب Phasing وتداخل الأطياف',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Embedded NVMe SSD array and FPGA/GPU acceleration process terabytes of raw cycle TIFFs on the fly, applying phasing/pre-phasing correction and streaming encrypted FASTQ files to clinical LIMS.',
      descriptionAr:
        'تتولى شرائح FPGA وأقراص NVMe عالية السرعة معالجة صور الفلورة لحظياً وتصحيح انزياح الطور وإخراج ملفات FASTQ المشفرة لإحالتها لبرمجيات استكشاف الطفرات.',
      informationSections: [
        {
          id: 'qc_metrics',
          titleEn: 'Key Run QC Metrics',
          titleAr: 'مؤشرات نجاح جولة التسلسل',
          contentEn:
            'Monitor Cluster Density, % Passing Filter (%PF), PhiX Error Rate (<1.5%), and %Q30 across Read 1 and Read 2 simultaneously.',
          contentAr:
            'تظهر الشاشة مباشرة كثافة العناقيد ونسبة الصلاحية %PF ومعدل خطأ شاهد PhiX للتدخل المبكر عند تعثر المكتبة.',
        },
      ],
      specifications: [
        { keyEn: 'On-Board Compute', keyAr: 'المعالجة والتخزين', valueEn: 'Embedded FPGA/GPU + 2 TB NVMe Raid', valueAr: 'معالج FPGA + تخزين 2 تيرابايت NVMe' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_ngs_flow', x: 0.45, y: 0.45, componentId: 'ngs_flowcell_stage', labelEn: 'Patterned Flow Cell', labelAr: 'حجرة شريحة التدفق', roleType: 'core' },
    { id: 'hs_ngs_cart', x: 0.38, y: 0.72, componentId: 'ngs_sbs_reagent_cartridge', labelEn: 'SBS Reagent Bay', labelAr: 'خرطوشة الكواشف المبردة', roleType: 'core' },
    { id: 'hs_ngs_opt', x: 0.62, y: 0.34, componentId: 'ngs_dual_laser_cmos_optics', labelEn: 'Dual-Laser CMOS', labelAr: 'عدسات الليزر و CMOS', roleType: 'core' },
    { id: 'hs_ngs_ui', x: 0.80, y: 0.28, componentId: 'ngs_onboard_rta_compute', labelEn: 'RTA FASTQ Engine', labelAr: 'وحدة المعالجة RTA', roleType: 'optional_config' },
  ],
};

export const GENERIC_NANODROP_FLUOROMETER_DATA: Instrument = {
  id: 'generic_nanodrop_fluorometer',
  nameEn: 'Microvolume UV-Vis Spectrophotometer & dsDNA Fluorometer (NanoDrop / Qubit)',
  nameAr: 'مقياس الطيف الميكروي والنقاوة الوراثية (Microvolume UV-Vis & Qubit dsDNA Fluorometer)',
  techniqueEn: '1–2 µL Surface-Tension Pathlength UV Absorbance (230/260/280 nm) & Intercalating Dye Fluorometry',
  techniqueAr: 'القياس الطيفي الميكروي (1 ميكرولتر) لنقاوة A260/A280 والفلورة النوعية للـ dsDNA',
  taglineEn: 'Pre-PCR Nucleic Acid QC Measuring 2 – 27,500 ng/µL DNA/RNA Purity & Specific Qubit dsDNA Quantification',
  taglineAr: 'التحقق المخبري من تركيز ونقاوة DNA/RNA قبل الـ PCR والـ NGS باستخدام 1–2 ميكرولتر فقط',
  descriptionEn:
    'Dual-modality pre-PCR nucleic acid quality control bench combining pedesal surface-tension microvolume UV-Vis spectrophotometry (190–850 nm Xenon flash / CCD) with high-sensitivity dsDNA-selective fluorescence detection (Ex 470 nm / Em 520 nm). Eliminates cuvettes and dilutions by pinching a single 1.0–2.0 µL drop between fiber-optic stainless anvils across auto-ranging 0.03–1.0 mm pathlengths, instantly reporting dsDNA/RNA concentration alongside A260/A280 protein contamination and A260/A230 guanidine/phenol carryover indices.',
  descriptionAr:
    'جهاز فحص نقاوة وكمية الأحماض النووية قبل الـ PCR والتسلسل الجيني في جناح Pre-PCR (+15 Pa). يدمج الجهاز مسارَين متكاملَين: (1) مسار طيفي ميكروي بدون كيوفيتات يحصر قطرة 1.0–2.0 ميكرولتر بالتوتر السطحي بين سندانَين بصريين، ليقيس الامتصاصية عند 230 و 260 و 280 نانومتر ويحسب نسبة النقاوة A260/A280 و A260/A230 ويكشف تلوث البروتين أو الغوانيدين؛ (2) بئر قياس فلوري انتقائي (Qubit) يقيس الـ dsDNA السليم حصراً بصبغة خضراء متداخلة دون تأثر بالـ RNA الحر أو النيوكليوتيدات المتكسرة.',
  workflowStepsEn: [
    'Micro-Pedestal Cleaning & Elution Buffer Blank: Wipe upper/lower optical quartz mirrors with lint-free lab tissue and DI water; pipette 1.5 µL RNase-free elution buffer to establish 0.00 Abs blank',
    '1–2 µL Liquid Column Drop Load: Dispense 1.5 µL extracted DNA/RNA onto lower fiber-optic pedestal; lower stainless arm to stretch an exact liquid surface-tension bridge',
    'Full-Spectrum 190–850 nm Scan & Auto-Pathlength: Xenon lamp scans absorbance ratios A260/A280 (protein check ~1.8 DNA / ~2.0 RNA) and A260/A230 (chaotropic salt/phenol carryover ≥ 2.0)',
    'Specific Qubit dsDNA Fluorometry Assay: Mix 1–2 µL sample in 198 µL fluorogenic reagent tube; insert into blue-LED 470 nm optical well for interference-free intact dsDNA concentration (ng/µL)',
    'PCR / NGS Input Normalization Export: Automatically compute exact µL template transfer volume required for standardized 10–100 ng reaction input',
  ],
  workflowStepsAr: [
    'تنظيف السندان الضوئي ومعايرة الصفر (Blank): مسح العدستين العلوية والسفلية بمنديل نظيف ووضع 1.5 ميكرولتر من محلول الإنعاش لتصفير الامتصاصية',
    'وضع قطرة العينة الميكروية (1–2 ميكرولتر): سحب قطرة من مستخلص الحمض النووي على العدسة السفلى وإغلاق الذراع لتشكيل عمود سائل بالتوتر السطحي',
    'المسح الطيفي الكامل وتحديد نسب النقاوة: قراءة الامتصاص عند 260 و 280 و 230 و 320 نانومتر لحساب النقاوة A260/A280 (المثالي ~1.85 لـ DNA) وكشف أملاح الاستخلاص',
    'القياس الفلوري النوعي للـ dsDNA (Qubit): وضع أنبوب التفاعل الفلوري في البئر الجانبي بإثارة زرقاء 470 nm لتأكيد التركيز الحقيقي للـ dsDNA السليم قبل الـ NGS',
    'تصدير حسابات التخفيف والتطبيع (Normalization): تحديد الحجم الدقيق اللازم لنقله إلى أنابيب التضخيم PCR أو إعداد المكتبات الجينية',
  ],
  components: [
    {
      id: 'nano_microvolume_pedestal',
      nameEn: 'Surface-Tension Fiber-Optic Pedestal & Stepper Arm',
      nameAr: 'منصة التوتر السطحي البصرية وذراع الضبط الميكروني (Microvolume Pedestal)',
      subtitleEn: 'Dynamic 0.03 – 1.0 mm auto-ranging pathlength liquid column requiring 1 µL sample',
      subtitleAr: 'عمود قياس ضوئي يشد قطرة 1 ميكرولتر أوتوماتيكياً بمسار ضوئي متكيف حتى 0.03 mm بدون كيوفيت',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Hydrophobic polished quartz illumination and receiving windows embedded in 316L stainless pedestals pinch 1 µL nucleic acid droplets and dynamically adjust optical pathlength from 1.0 mm down to 0.03 mm for linear dynamic span.',
      descriptionAr:
        'نوافذ كوارتز مصقولة تحصر القطرة الدقيقة وتشكل عموداً سائلاً يغيّر المسافة بين السطحين تلقائياً من 1.0 mm إلى 0.03 mm لقياس التراكيز العالية جداً دون تخفيف.',
      informationSections: [
        {
          id: 'ratios',
          titleEn: 'Purity Benchmarks (A260/280 & A260/230)',
          titleAr: 'دلالات مؤشرات النقاوة',
          contentEn:
            'Pure dsDNA exhibits A260/280 ≈ 1.80–1.90 and RNA ≈ 2.00; low A260/230 (< 1.8) signals residual guanidinium thiocyanate, ethanol, or phenol.',
          contentAr:
            'نسبة A260/A280 دون 1.65 تشير لتلوث بروتيني، بينما تشير نسبة A260/A230 دون 1.8 لبقاء أملاح الغوانيدين أو الإيثانول.',
        },
      ],
      specifications: [
        { keyEn: 'Dynamic UV-Vis Range', keyAr: 'مجال التركيز الطيفي', valueEn: '2.0 – 27,500 ng/µL dsDNA (No Dilution)', valueAr: '2.0 حتى 27,500 نانوغرام/ميكرولتر' },
      ],
    },
    {
      id: 'nano_xenon_ccd_spectrometer',
      nameEn: '190–850 nm Pulsed Xenon Lamp & 2048-Element CMOS Spectrometer',
      nameAr: 'مصباح الزينون النابض ومطياف المصفوفة الضوئية (190–850 nm CCD)',
      subtitleEn: 'Simultaneous 230/260/280/320 nm capture diagnosing sample turbidity & phenol',
      subtitleAr: 'مسح طيفي كامل خلال ثانيتين يميز بين الأحماض النووية والفينول والأملاح والعكارة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Long-life Xenon flash lamp and concave grating CCD linear array acquire full 190–850 nm absorption spectra in 2.5 seconds, applying 320–340 nm baseline turbidity subtraction.',
      descriptionAr:
        'مصباح زينون ومطياف صفوف متزامن يرصد الطيف الكامل ليميز ذروة 260 نانومتر عن تداخل ذروة الفينول (270 nm) وامتصاص البروتين (280 nm).',
      informationSections: [
        {
          id: 'correction',
          titleEn: '320 nm Turbidity Baseline Zeroing',
          titleAr: 'التصحيح المرجعي عند 320–340 nm',
          contentEn:
            'Magnetic bead carryover or air micro-bubbles scatter light broadly; subtracting A320–A340 restores accurate true nucleic acid absorbance.',
          contentAr:
            'طرح الامتصاص الخلفي عند 320–340 nm يصحح تأثير الشوائب الدقيقة أو الخرز المغناطيسي المتبقي.',
        },
      ],
      specifications: [
        { keyEn: 'Spectral Resolution', keyAr: 'الاستبانة الطيفية', valueEn: '≤ 1.8 nm FWHM (190–850 nm)', valueAr: '≤ 1.8 نانومتر FWHM' },
      ],
    },
    {
      id: 'nano_qubit_fluorometer_well',
      nameEn: 'Dual-Channel Qubit dsDNA / RNA Selective Fluorometry Well',
      nameAr: 'بئر القياس الفلوري الانتقائي (Qubit 470 nm / 635 nm Fluorometer)',
      subtitleEn: 'Sub-picogram sensitivity immune to free nucleotides, RNA, and protein absorbance',
      subtitleAr: 'حجرة إثارة ضوئية بـ LED أزرق وأحمر تقيس تركيز الـ dsDNA المزدوج حصراً بدقة فائقة',
      roleType: 'optional_config',
      visualKey: 'cell',
      descriptionEn:
        'Integrated thin-walled 0.5 mL PCR tube fluorescence chamber uses Blue 470 nm and Red 635 nm LEDs with orthogonal photodiodes to excite dsDNA-specific intercalating fluorophores down to 10 pg/µL.',
      descriptionAr:
        'حجرة متكاملة لأنابيب 0.5 ml تقيس فلورة الصبغات المرتبطة بالـ dsDNA ثنائي السلسلة فقط، ما يمنع خطأ التضخيم الكاذب لتركيز الـ NGS المكتبي.',
      informationSections: [
        {
          id: 'specificity',
          titleEn: 'Why Both UV & Qubit Matter for NGS',
          titleAr: 'تكامل NanoDrop و Qubit قبل الـ NGS',
          contentEn:
            'NanoDrop assesses chemical purity (A260/280, A260/230), while Qubit verifies exact double-stranded DNA molar concentration without RNA inflation.',
          contentAr:
            'يكشف الـ NanoDrop نقاوة الاستخلاص من الملوثات، بينما يحدد الـ Qubit الكمية الحقيقية للـ dsDNA الصالح لتكوين مكتبة التسلسل.',
        },
      ],
      specifications: [
        { keyEn: 'Fluorometric LOD', keyAr: 'حساسية القياس الفلوري', valueEn: '0.01 – 1,000 ng/µL (Intact dsDNA)', valueAr: 'حتى 0.01 نانوغرام/ميكرولتر' },
      ],
    },
    {
      id: 'nano_qc_touchscreen_ui',
      nameEn: 'Standalone Glove-Friendly Touchscreen & Sample Integrity AI Alert',
      nameAr: 'شاشة العرض الذكية ونظام تنبيه شوائب الاستخلاص (Acclaro QC)',
      subtitleEn: 'Instant graphical UV curves flagging phenol, protein, and degraded RNA peaks',
      subtitleAr: 'عرض بياني لمنحنيات الامتصاص مع تنبيه فوري عند وجود بقايا فينول أو تلوث بروتيني',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'High-contrast capacitive screen plots real-time spectral profiles, detects unstretched liquid columns or micro-bubbles mechanically, and calculates molarity (nM) from fragment base-pair size.',
      descriptionAr:
        'شاشة لمسية متوافقة مع قفازات المختبر ترسم طيف الامتصاص مباشرة وتحسب التركيز المولاري (نانومولار) اللازم لمعايرة مكتبات التسلسل الجيني.',
      informationSections: [
        {
          id: 'column_check',
          titleEn: 'Liquid Bridge Bubble Detection',
          titleAr: 'رصد انقطاع قطرة العينة',
          contentEn:
            'Integrated sensor detects broken surface-tension liquid columns caused by detergent residues and alerts for immediate re-loading.',
          contentAr:
            'يكتشف وجود فقاعات أو انقطاع في عمود القطرة نتيجة بقايا المنظفات وينبه لإعادة التحميل.',
        },
      ],
      specifications: [
        { keyEn: 'Cycle Speed', keyAr: 'سرعة القياس', valueEn: '< 8 Seconds per Sample (Print & LIMS)', valueAr: 'أقل من 8 ثوانٍ لكل عينة' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_nano_ped', x: 0.34, y: 0.44, componentId: 'nano_microvolume_pedestal', labelEn: '1 µL Quartz Pedestal', labelAr: 'منصة القطرة 1 ميكرولتر', roleType: 'core' },
    { id: 'hs_nano_spec', x: 0.46, y: 0.65, componentId: 'nano_xenon_ccd_spectrometer', labelEn: '190–850 nm CCD', labelAr: 'مطياف الزينون CCD', roleType: 'core' },
    { id: 'hs_nano_qubit', x: 0.72, y: 0.56, componentId: 'nano_qubit_fluorometer_well', labelEn: 'Qubit Fluorometer Well', labelAr: 'بئر الفلورة Qubit', roleType: 'optional_config' },
    { id: 'hs_nano_ui', x: 0.58, y: 0.28, componentId: 'nano_qc_touchscreen_ui', labelEn: '260/280 Curve Display', labelAr: 'شاشة طيف النقاوة', roleType: 'core' },
  ],
};

export const GENERIC_SANGER_SEQUENCER_DATA: Instrument = {
  id: 'generic_sanger_sequencer',
  nameEn: 'Multi-Capillary Sanger Genetic Analyzer & Fragment Sizing System',
  nameAr: 'محلل التسلسل الجيني والشعيرات الكهربائية (Multi-Capillary Sanger Genetic Analyzer)',
  techniqueEn: 'Capillary Electrophoresis (CE) with 5-Dye Laser-Induced Fluorescence (LIF)',
  techniqueAr: 'الرحلان الكهربائي الشعري (Capillary Electrophoresis) والكشف بالفلورة المستحثة بالليزر',
  taglineEn: 'Gold-Standard Confirmatory Mutation Sequencing, STR Chimerism & MLPA Copy Number Analysis (Up to 1,000 bp)',
  taglineAr: 'المعيار الذهبي لتأكيد الطفرات الوراثية، البصمة الوراثية STR وفحص النسخ الجينية MLPA بدقة قاعدة واحدة',
  descriptionEn:
    '8-capillary automated genetic analyzer (Applied Biosystems 3500 / SeqStudio class) executing gold-standard Sanger chain-termination dideoxynucleotide (ddNTP) sequencing and multiplex microsatellite fragment analysis (STR / QF-PCR / MLPA). Electrokinetically injects fluorescently labeled BigDye amplicons into 36–50 cm fused-silica capillaries filled with POP-7 linear polyacrylamide polymer under 15 kV high-voltage separation. Single-nucleotide resolution separates consecutive bands down to ±1 bp across 900+ base reads illuminated by a 505 nm solid-state laser.',
  descriptionAr:
    'محلل وراثي بشعيرات كوارتزية دقيقة (8 شعيرات، فئة 3500xL) يمثل المعيار المرجعي (Gold Standard) لتأكيد الطفرات الفردية المكتشفة بالـ NGS وفحوصات البصمة الوراثية STR والاضطرابات الصبغية QF-PCR و MLPA. يحقن الجهاز العينات كهربائياً (Electrokinetic Injection) داخل شعيرات مملوءة بهلام البوليمر POP-7 تحت جهد يصل إلى 15 كيلوفولت، ثم يمسح ليزر 505 nm الحزم المتفلورة بالأصباغ الخمسة لإخراج مخطط Electropherogram ذي قمم واضحة بدقة قاعدة نيتروجينية واحدة حتى 950 زوج قواعد.',
  workflowStepsEn: [
    'Cycle Sequencing & BigDye Terminator Cleanup: Run BigDye PCR reaction with fluorescent ddNTPs; purify unincorporated dye-terminators via ethanol/magnetic beads prior to Hi-Di Formamide resuspension',
    '96-Well Autosampler & Buffer Tray Docking: Seal heat-denatured plate with septa mat, snap into autosampler deck, and verify fresh 1x running buffer + cathode/anode septa positions',
    'Automated POP-7 Polymer Filling & Bubble Purge: Stepper-driven syringe pump flushes fresh viscosity-calibrated linear polyacrylamide gel polymer into fused-silica capillaries at 60 °C',
    'Electrokinetic Injection & 15 kV Separation: Apply 1.6 kV (10 s) electrokinetic injection followed by 8.5–15 kV capillary electrophoresis sorting DNA fragments strictly by nucleotide length',
    '5-Dye LIF Electropherogram & Base Calling: 505 nm laser excites separated fluorophores inside optical detection cell; KB Basecaller assigns QV>20 Phred bases & heterozygote double peaks',
  ],
  workflowStepsAr: [
    'تفاعل التسلسل BigDye وتنقية الأصباغ: إجراء تضخيم الموقفات ثنائية الديوكسي ddNTPs وتنقية الأصباغ الحرة ثم تعليق الناتج في فورماميد عالي النقاوة',
    'تحميل الصفيحة 96 بئراً وفحص المحاليل المنظمة: تثبيت الصفيحة المغطاة بسجادة السيبتا داخل الحامل الآلي مع التأكد من مستوى محلول الفصل وحوض الماء',
    'ضخ بوليمر POP-7 في الشعيرات: تضخ محقنة ميكانيكية هلام البوليمر الطازج داخل الشعيرات الزجاجية المسخنة عند 60 °C لطرد أي فقاعات مجهرية',
    'الحقن الكهرومتحرك والفصل عند 15 kV: تطبيق نبضة حقن 1.6 kV ثم جهد فصل عالٍ يرتب جزيئات الـ DNA بفارق نيوكليوتيد واحد بدقة تامة',
    'إثارة الليزر ورسم مخطط القمم (Electropherogram): قراءة ألوان القواعد الأربع وصبغة الحجم LIZ لتأكيد الطفرات المتخالفة اللواقح (Heterozygote Peaks)',
  ],
  components: [
    {
      id: 'sanger_capillary_array_oven',
      nameEn: '8-Capillary Fused-Silica Array & 60 °C Iso-Thermal Oven',
      nameAr: 'مصفوفة الـ 8 شعيرات الكوارتزية وفرن الفصل الحراري 60 °C',
      subtitleEn: '50 cm polyimide-coated capillaries suppressing secondary DNA hairpin structures',
      subtitleAr: 'شعيرات زجاجية قطرها 50 ميكرون داخل فرن مضبوط عند 60 °C لفرد الالتفافات الجينية الثانوية',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'Precision laser-welded detection window bundles eight 50 µm I.D. capillaries suspended inside an actively circulated 60.0 ± 0.1 °C thermal oven preventing renaturation and compression artifacts.',
      descriptionAr:
        'حزمة من 8 شعيرات سيليكا مصهورة بقطر داخلي 50 ميكرون محضونة بدقة عند 60 °C لمنع التفاف السلاسل المفردة والحصول على قمم حادة منفصلة قاعدةً تلو قاعدة.',
      informationSections: [
        {
          id: 'thermal_stability',
          titleEn: 'Single-Base Denaturing Resolution',
          titleAr: 'أهمية الحرارة الثابتة في دقة الفرز',
          contentEn:
            'Even ±0.5 °C thermal drift alters fragment migration mobility; isothermal forced-air control locks STR sizing reproducibility within ±0.15 bp.',
          contentAr:
            'تضمن الحرارة المستقرة انضباط دقة تحديد أطوال القطع STR بحدود ±0.15 زوج قواعد بين الجولات المختلفة.',
        },
      ],
      specifications: [
        { keyEn: 'Capillary Format & Read', keyAr: 'عدد الشعيرات وطول القراءة', valueEn: '8 Capillaries (50 cm) • Up to 950 bp QV20', valueAr: '8 شعيرات • حتى 950 زوج قواعد' },
      ],
    },
    {
      id: 'sanger_pop7_polymer_pump',
      nameEn: 'POP-7 Polymer Pouch & High-Pressure Syringe Pump',
      nameAr: 'منظومة ضخ بوليمر POP-7 ومحقن الضغط العالي للشعيرات',
      subtitleEn: 'Automated RFID polymer refill, bubble trapper & 15 kV check-valve manifold',
      subtitleAr: 'حجرة محكمة لضخ مادة الفصل الجزيئي وتفريغ الفقاعات قبل كل حقن عينة',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Glass precision syringe coupled to RFID-monitored POP-7 polymer pouch refills all eight capillaries automatically between runs up to 70 bar pressure while purging dissolved micro-bubbles.',
      descriptionAr:
        'محقنة زجاجية عالية الضغط تسحب البوليمر من الكيس المزود بشريحة RFID وتجدد وسط الفصل داخل الشعيرات الثماني آلياً بين كل حقنة.',
      informationSections: [
        {
          id: 'dye_blobs',
          titleEn: 'Preventing Dye Blobs & Resolution Loss',
          titleAr: 'تأثير قدم البوليمر ونقاء الحقن',
          contentEn:
            'Expired polymer degrades sieving resolution past 500 bp; automatic cartridge shelf-life tracking protects clinical electropherograms.',
          contentAr:
            'تدهور البوليمر يفقد القمم وضوحها بعد 500 قاعدة؛ لذا يتتبع الجهاز عدد الحقنات وصلاحية العبوة تلقائياً.',
        },
      ],
      specifications: [
        { keyEn: 'Separation Polymer', keyAr: 'وسط الفصل الكهربائي', valueEn: 'POP-7 / POP-4 RFID-Tracked Pouch', valueAr: 'POP-7 / POP-4 بحساس RFID' },
      ],
    },
    {
      id: 'sanger_lif_laser_detector',
      nameEn: '505 nm Solid-State Laser & 5-Dye Spectral CCD Detector',
      nameAr: 'كاشف الفلورة بالليزر 505 nm ومطياف الأصباغ الخمسة (LIF CCD)',
      subtitleEn: 'Simultaneous excitation of G5/BigDye fluorophores + LIZ internal size standard',
      subtitleAr: 'يرصد توهج قواعد A/C/G/T ومعيار الطول الداخلي LIZ عبر نافذة الكوارتز في وقت واحد',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Dual-side illumination of the 8-capillary optical array excites up to 5 or 6 distinct fluorescent dyes simultaneously; holographic transmission grating projects spectral matrices onto a cooled CCD.',
      descriptionAr:
        'يسلط ليزر 505 nm على نافذة الشعيرات المكشوفة ويفرز المحزز الطيفي وميض الأصباغ الخمسة على كاشف CCD مبرد لفصل التداخل اللوني عبر مصفوفة المعايرة الطيفية.',
      informationSections: [
        {
          id: 'spectral_cal',
          titleEn: 'Multi-Dye Matrix Deconvolution',
          titleAr: 'المعايرة الطيفية (Spectral Calibration)',
          contentEn:
            'Fluorescent emission tails overlap; periodic spectral matrix calibration mathematically isolates each ddNTP dye channel cleanly.',
          contentAr:
            'تتطلب الأصباغ المتجاورة معايرة مصفوفة طيفية دورية لتفادي قمم السحب المتداخل (Pull-Up Peaks).',
        },
      ],
      specifications: [
        { keyEn: 'Excitation & Optics', keyAr: 'الليزر والكاشف', valueEn: '505 nm Diode Laser + 5/6-Dye CCD', valueAr: 'ليزر 505 nm + كاشف CCD خماسي' },
      ],
    },
    {
      id: 'sanger_hv_autosampler_ui',
      nameEn: '15 kV Electrokinetic 96-Well Autosampler & Basecaller Console',
      nameAr: 'ملقم الصفائح 96 بئراً ووحدة الجهد العالي وقارئ التتابع الجيني',
      subtitleEn: 'XYZ robotic stage dipping capillaries into micro-wells with real-time trace preview',
      subtitleAr: 'منصة XYZ تغمس أطراف الشعيرات والمصعد في الآبار بدقة عالية مع عرض فوري للقمم',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Precision XYZ translation deck aligns micro-well septa directly beneath cathode pins and capillary ends inside a door-interlocked 15 kV chamber, paired with embedded touch control displaying live electropherograms.',
      descriptionAr:
        'منصة روبوتية ثلاثية المحاور ترفع الصفيحة 96 بئراً نحو أطراف الشعيرات والأقطاب، مزودة بقفل أمان 15 kV وشاشة لمسية تعرض القمم اللونية مباشرة.',
      informationSections: [
        {
          id: 'electrokinetic',
          titleEn: 'Electrokinetic Injection Sensitivity',
          titleAr: 'تأثير الأملاح على الحقن الكهربائي',
          contentEn:
            'Small competitive anions (Cl⁻, sulfate) migrate faster than large DNA molecules; proper bead/ethanol desalting boosts Sanger peak heights >10x.',
          contentAr:
            'تنافس أيونات الكلور والأملاح المتبقية جزيئات الـ DNA أثناء الحقن الكهربائي؛ لذا فإن الغسل الجيد يضاعف ارتفاع القمم 10 مرات.',
        },
      ],
      specifications: [
        { keyEn: 'HV Electrophoresis Range', keyAr: 'نطاق الجهد العالي', valueEn: '0.1 – 15.0 kV Regulated HV Supply', valueAr: '0.1 – 15.0 كيلوفولت مستقر' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_sang_arr', x: 0.42, y: 0.44, componentId: 'sanger_capillary_array_oven', labelEn: '8-Capillary 60°C Oven', labelAr: 'مصفوفة الشعيرات 60°C', roleType: 'core' },
    { id: 'hs_sang_pump', x: 0.25, y: 0.56, componentId: 'sanger_pop7_polymer_pump', labelEn: 'POP-7 Polymer Pump', labelAr: 'مضخة بوليمر POP-7', roleType: 'core' },
    { id: 'hs_sang_lif', x: 0.62, y: 0.42, componentId: 'sanger_lif_laser_detector', labelEn: '505 nm LIF Detector', labelAr: 'ليزر الكشف 505 nm', roleType: 'core' },
    { id: 'hs_sang_auto', x: 0.72, y: 0.70, componentId: 'sanger_hv_autosampler_ui', labelEn: '15 kV 96-Well Stage', labelAr: 'منصة الحقن 15 kV', roleType: 'core' },
  ],
};

export const GENERIC_URINALYSIS_ANALYZER_DATA: Instrument = {
  id: 'generic_urinalysis_analyzer',
  nameEn: 'Automated Flow-Cytometry & Digital Microscopy Urinalysis Workstation',
  nameAr: 'محلل البول الآلي بالتدفق الخلوي والمجهرية الرقمية (Automated Urinalysis System)',
  techniqueEn: 'Dual-Wavelength Strip Reflectance Photometry & Flow-Cytometry Digital Sediment Imaging',
  techniqueAr: 'القياس الضوئي الانعكاسي لأشرطة البول مع التدفق الخلوي والتصوير المجهري الرقمي للراسب',
  taglineEn: 'Fully Automated Urine Chemistry (12-Parameter Strip) + Formed Element Microscopy (RBC, WBC, Casts, Bacteria) at 100 Samples/h',
  taglineAr: 'نظام مزدوج يفحص كيمياء البول (12 مؤشراً) ويصوّر الرواسب (كريات، أسطوانات، بلورات، بكتيريا) بسرعة 100 عينة/ساعة',
  descriptionEn:
    'Integrated automated clinical urinalysis workstation uniting an automated urine test-strip chemistry reader (dual-wavelength LED reflectance photometry for glucose, protein, ketones, bilirubin, nitrite, leukocyte esterase, plus refractometric Specific Gravity & color/clarity turbidity) with a planar flow-cytometry / automated digital sediment microscope module. Uncentrifuged native urine passes through a laminar sheath cell captured at 40x brightfield & phase-contrast magnification where AI-assisted morphology classifies RBCs (dysmorphic vs isomorphic), WBC clumps, hyaline/cellular casts, calcium oxalate/uric acid crystals, yeast, and bacteria.',
  descriptionAr:
    'محطة تحليل بول سريرية أوتوماتيكية متكاملة تجمع بين الكيمياء الجافة الانعكاسية للأشرطة والعدّ المجهري الرقمي للراسب في وحدة متصلة، مما يلغي الحاجة للطرد المركزي اليدوي وفحص الشرائح التقليدي. تُسحب العينة غير المثفّلة وتُوزّع قطرات معايرة على أشرطة الفحص الكيميائي ذات الـ 12 منطقة مع قياس الثقل النوعي بالانكسار الضوئي، بالتوازي مع مرور جزء من البول داخل خلية تدفق صفائحية أمام كاميرا مجهرية عالية السرعة تلتقط آلاف الإطارات لتصنيف الكريات الحمراء والبيضاء والأسطوانات والبلورات والبكتيريا تلقائياً.',
  workflowStepsEn: [
    'Native Urine Rack Mixing & Barcode Read: Load uncentrifuged 10 mL urine tubes; rocking probe stirrer suspends settled cellular sediment gently right before aspiration',
    'Precision Micro-Drop Strip Spotting & SG Refractometer: Pipette exact equal µL drops onto every individual pad of the 12-parameter dry reagent strip—preventing pad-to-pad reagent bleed',
    'Dual-Wavelength LED Reflectance & Clarity Photometry: Scan reacted reagent pads after fixed 60 s reaction latency alongside inline laser color/turbidity and refractive Specific Gravity',
    'Hydrodynamic Planar Sheath Flow & Cuvette Focusing: Inject sheath-focused native urine stream through an optical glass cuvette slowing cells along a single 40x focal plane',
    'Automated Digital Sediment Image Verification: On-screen morphology gallery groups RBCs, WBCs, Epithelial cells, Casts, and Crystals for rapid technologist confirmation to LIS',
  ],
  workflowStepsAr: [
    'التجانس الآلي لأنابيب البول وقراءة الباركود: مزج العينات غير المثفلة برفق مباشرة قبل السحب لمنع ترسب الخلايا والبلورات في القاع',
    'تنقيط الأشرطة الدقيق ومقياس الانكسار للثقل النوعي: توزيع قطرات متساوية على مناطق الشريط الـ 12 لمنع تسرب الكواشف بين المربعات وقياس الوزن النوعي SG واللون والعكارة',
    'القراءة الضوئية الانعكاسية للكيمياء البولية: مسح كل مربع ضوئياً بطولين موجيين بعد زمن حضن ثابت (60 ثانية) لتجنب التداخل اللوني للأدوية',
    'التصوير المجهري لخلية التدفق الصفائحية: مرور الراسب البولي داخل شريحة ضوئية رقيقة أمام عدسة 40x وكاميرا سريعة تلتقط صوراً مجهرية حادة للخلايا والأسطوانات',
    'فرز الصور والتوثيق السريري: تصنيف الكريات الحمراء المشوهة والبيضاء والبلورات والبكتيريا مع مراجعة سريعة على الشاشة قبل الاعتماد في نظام LIS',
  ],
  components: [
    {
      id: 'uri_strip_photometer',
      nameEn: 'Discrete Strip Spotting Probe & Dual-λ Reflectance Photometer',
      nameAr: 'وحدة تنقيط الأشرطة الكيميائية ومقياس الانعكاس الضوئي',
      subtitleEn: '300-strip humidity-protected feeder + refractive Specific Gravity optical prism',
      subtitleAr: 'خزان حفظ 300 شريط كيميائي معزول الرطوبة مع مقياس انكسار الثقل النوعي SG',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Desiccant-sealed cassette stores up to 300 chemistry reagent strips; precision probe dots individual pads to eliminate capillary cross-bleeding while an inline refractometer reads SG (1.000–1.050).',
      descriptionAr:
        'مغذٍّ آلي محكم مع مجفف رطوبة يحفظ الأشرطة الجافة، فيما ينقّط المسبار كل مربع كيميائي على حدة ويقيس مقياس الانكسار الثقل النوعي الحقيقي واللون.',
      informationSections: [
        {
          id: 'spotting',
          titleEn: 'Why Discrete Spotting Outperforms Dipping',
          titleAr: 'تفوق التنقيط المنفصل على الغمس',
          contentEn:
            'Immersion carries acidic pH buffers across onto adjacent protein pads causing false positives; discrete micro-spotting isolates each pad cleanly.',
          contentAr:
            'يمنع التنقيط المنفصل تسرب كاشف الأس الهيدروجيني أو البروتين إلى المربعات المجاورة ويحفظ دقة الاختبارات.',
        },
      ],
      specifications: [
        { keyEn: 'Chemistry Throughput', keyAr: 'إنتاجية الكيمياء', valueEn: 'Up to 240 Chemistry Strips / Hour', valueAr: 'حتى 240 شريط كيمياء/ساعة' },
      ],
    },
    {
      id: 'uri_sheath_microscopy_cell',
      nameEn: 'Laminar Sheath Planar Flow Cell & 40x CMOS Microscope Optics',
      nameAr: 'خلية التدفق الصفائحي الكوارتزية وعدسة المجهر الرقمي 40x',
      subtitleEn: 'Hydrodynamic cell alignment capturing high-resolution whole-field sediment frames',
      subtitleAr: 'توجيه هيدروديناميكي يصف الخلايا والبلورات في مستوًى بؤري واحد لتصويرها بوضوح تام',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Isotonic diluent envelopes the urine core stream into a flat ribbon inside a sapphire/quartz flow cuvette positioned beneath a strobe-LED brightfield/phase 40x microscope capturing crisp real-cell photographs.',
      descriptionAr:
        'يغلف سائل التغليف تيار البول على شكل شريط مسطح داخل خلية قياس أمام مجهر رقمي مزود بضوء وامض يجمّد حركة البكتيريا والكريات في صور واضحة.',
      informationSections: [
        {
          id: 'image_review',
          titleEn: 'Dysmorphic RBC & Cast Recognition',
          titleAr: 'تمييز الكريات المشوهة والأسطوانات',
          contentEn:
            'Visual image archiving allows nephrology/clinical verification of glomerular dysmorphic RBCs and pathologic granular casts without manual slide prep.',
          contentAr:
            'تتيح الصور الحقيقية تمييز كريات البيلة الدموية الكلوية والأسطوانات المرضية دون تجهيز شرائح يدوياً.',
        },
      ],
      specifications: [
        { keyEn: 'Sediment Throughput', keyAr: 'إنتاجية الفحص المجهري', valueEn: '80 – 100 Full Sediment + Chem/h', valueAr: '80 إلى 100 عينة كاملة/ساعة' },
      ],
    },
    {
      id: 'uri_rack_autoloader',
      nameEn: 'Pneumatic Mixer Probe & 60-Tube STAT Autoloader Track',
      nameAr: 'ساحب العينات والمزج الآلي مع مسار الطوارئ (60 Tube Autoloader)',
      subtitleEn: 'Automated gentle tube inversion & external probe wash reducing carryover',
      subtitleAr: 'حامل أنابيب آلي مزود بباسط مزج بالهواء وغسيل ثنائي للإبرة لمنع تلوث البكتيريا',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Continuous barcode rack conveyor accepts mixed native urine tubes plus urgent STAT port insertion; pneumatic aspiration bubble-mixing homogenizes heavy crystal and cell sediments immediately before sampling.',
      descriptionAr:
        'حزام ناقل لـ 60 أنبوباً بالباركود مع مدخل طوارئ STAT، يمزج العينة بضخ هواء لطيف منظم لإعادة تعليق الرواسب الثقيلة قبل سحبها.',
      informationSections: [
        {
          id: 'bact_carryover',
          titleEn: 'Bacteriuria Carryover Control',
          titleAr: 'منع انتقال البكتيريا بين العينات',
          contentEn:
            'High-pressure internal/external sheath flushing ensures <0.05% bacterial carryover after heavily infected UTI specimens.',
          contentAr:
            'تنظيف مضاعف للإبرة يضمن عدم انتقال الجراثيم من عينات الالتهاب الحاد للعينات السليمة التالية.',
        },
      ],
      specifications: [
        { keyEn: 'Minimum Urine Volume', keyAr: 'أقل حجم عينة مطلوب', valueEn: '2.0 mL Native Uncentrifuged', valueAr: '2.0 مل بول طبيعي غير مثفل' },
      ],
    },
    {
      id: 'uri_sediment_ai_console',
      nameEn: 'Digital Particle Classification Engine & Auto-Verify Console',
      nameAr: 'محرك فرز الجسيمات البولية بالصور وشاشة التحقق السريري',
      subtitleEn: 'Concordance cross-check auditing Leukocyte Esterase vs. WBC & Blood vs. RBC counts',
      subtitleAr: 'مطابقة ذكية بين نتائج الشريط الكيميائي والعدّ المجهري قبل إرسال التقرير',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Cross-validation software compares dry chemistry indicators against actual sediment counts—flagging lysed RBCs (Blood positive / intact RBC zero) or ascorbic acid interference automatically for review.',
      descriptionAr:
        'يربط البرنامج بين قراءة الشريط الكيميائي والصور المجهرية؛ فينبه تلقائياً عند إيجابية الدم كيميائياً مع غياب الكريات السليمة (انحلال دموي في البول).',
      informationSections: [
        {
          id: 'cross_check',
          titleEn: 'Chem-to-Sediment Cross-Validation',
          titleAr: 'التدقيق المتقاطع بين الكيمياء والراسب',
          contentEn:
            'CLSI GP16 rules flag discrepancies between Nitrite/Leukocyte Esterase and bacterial/WBC sediment counts to prevent missed UTIs.',
          contentAr:
            'تطابق قواعد CLSI GP16 بين النيتريت وإنزيم الكريات البيضاء مع وجود البكتيريا في العد المجهري.',
        },
      ],
      specifications: [
        { keyEn: 'Sediment Categories', keyAr: 'العناصر المصنفة', valueEn: '15+ Formed Elements w/ Archived Images', valueAr: 'أكثر من 15 نوعاً بالصور المحفوظة' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_uri_strip', x: 0.28, y: 0.50, componentId: 'uri_strip_photometer', labelEn: 'Strip Reflectance Unit', labelAr: 'قارئ أشرطة البول', roleType: 'core' },
    { id: 'hs_uri_flow', x: 0.56, y: 0.44, componentId: 'uri_sheath_microscopy_cell', labelEn: '40x Flow Microscope', labelAr: 'مجهر خلية التدفق 40x', roleType: 'core' },
    { id: 'hs_uri_rack', x: 0.34, y: 0.72, componentId: 'uri_rack_autoloader', labelEn: '60-Tube Autoloader', labelAr: 'مغذّي الأنابيب الآلي', roleType: 'core' },
    { id: 'hs_uri_ui', x: 0.78, y: 0.32, componentId: 'uri_sediment_ai_console', labelEn: 'Sediment Gallery UI', labelAr: 'شاشة صور الرواسب', roleType: 'optional_config' },
  ],
};

export const GENERIC_BLOOD_BANK_ANALYZER_DATA: Instrument = {
  id: 'generic_blood_bank_analyzer',
  nameEn: 'Automated Blood Bank Immunohematology Gel-Card Analyzer (ABO/RhD & Crossmatch)',
  nameAr: 'محلل مصرف الدم والمناعة الدموية ببطاقات الجل (Automated Blood Bank Gel-Card Analyzer)',
  techniqueEn: 'Column Agglutination Technology (CAT) Dextran-Gel Microtube Centrifugation & Optical Grading',
  techniqueAr: 'تقنية التراص العمودي ببطاقات الجل (Gel-Card Column Agglutination) مع التثفيل والتصوير الآلي',
  taglineEn: 'Walk-Away ABO/RhD Blood Grouping, Kell/Rh Phenotyping, Antibody Screening (IAT) & Donor Crossmatch per AABB Standards',
  taglineAr: 'تحديد الزمر الدموية ABO/RhD والتصالب الدوائي ومسح الأضداد الحرجة (DAT/IAT) آلياً وفق معايير AABB',
  descriptionEn:
    'Fully automated robotic immunohematology workstation (Ortho Vision / Bio-Rad IH-1000 class) automating Column Agglutination Technology (CAT) micro-column gel cards for blood bank compatibility and transfusion safety. Precision disposable-tip liquid handler pierces foil-sealed 6- or 8-microtube dextran-acrylamide gel cards, dispenses patient plasma and washed donor/reagent erythrocytes, incubates Anti-Human Globulin (AHG) Coombs cards strictly at 37.0 °C, spins inside an integrated calibrated dual-speed centrifuge rotor, and reads front/back microtube images via CCD camera to objectively grade agglutination reactions (0 to 4+ and Mixed Field).',
  descriptionAr:
    'محطة روبوتية مؤتمتة لمصرف الدم وبنك نقل الدم تعتمد تقنية التراص العمودي في بطاقات الجل (Column Agglutination Gel Cards) لضمان سلامة نقل الدم ومنع التفاعلات الانحلالية القاتلة وفق معايير AABB. يقوم الروبوت بسحب البلازما وكريات الدم الحمراء برؤوس مفردة الاستخدام ويوزعها داخل أنابيب الجل المجهرية، ثم ينقل البطاقات لحاضنة 37.0 °C لإتمام اختبار كومبس غير المباشر (IAT) فإلى المثفلة الداخلية المعايرة التي تفصل الخلايا المتراصة أعلى العمود (4+) عن الحرة في القاع (0)، قبل التقاط صور عالية الدقة من الوجهين لقراءة النتيجة واعتماد التطابق رقمياً.',
  workflowStepsEn: [
    'Centrifuged EDTA Sample & Gel Card Inventory Load: Barcode-scan patient EDTA tubes, reagent RBC panels (3-cell screen, A1/B cells), and foil-sealed ABO/RhD or AHG Coombs gel cards',
    'Dynamic Foil Piercing & Micro-Dispensing: Heated stainless/piercer opens target gel microtube foils; single-use filter-tipped pipettor adds exact µL RBC suspension (0.8%) + plasma into incubation chamber',
    '37.0 °C Heated Card Incubation (IAT/Crossmatch): Robotic card gripper transfers AHG/IAT antibody screening and donor crossmatch cards into 37.0 ± 0.5 °C thermal incubator for 15 min',
    'Two-Stage Calibrated Gel-Card Centrifugation: Internal rotor accelerates 10 min (85–110 ×g); strongly agglutinated antigen-antibody lattices stay trapped on top of Sephadex gel while free RBCs pellet at tip',
    'Dual-Side CCD Optical Image Grading & AABB Verification: Integrated RGB camera photographs front and rear of every microtube, assigning 0, ±, 1+, 2+, 3+, 4+, or MF (Mixed Field) to LIS',
  ],
  workflowStepsAr: [
    'مسح عينات المرضى وبطاقات الجل بالباركود: إدخال أنابيب الدم EDTA المثفّلة وكواشف الكريات الحمراء المعيارية وبطاقات الجل المغطاة بالقصدير',
    'ثقب الأغطية والتوزيع الروبوتي برؤوس منفردة: ثقب أنابيب الجل المجهرية وتوزيع معلق الكريات (0.8%) مع البلازما باستخدام رؤوس حقن وحيدة الاستخدام لمنع التلوث',
    'الحضن الحراري عند 37.0 °C لاختبار كومبس والتصالب: نقل البطاقات بالذراع القابض إلى الحاضنة لمدة 15 دقيقة لتعزيز ارتباط الأضداد غير الكاملة IgG',
    'التثفيل ثنائي السرعة داخل المثفلة المدمجة: تدوير البطاقات بقوة طرد معايرة (85–110g)؛ تبقى الكريات المتراصة أعلى عمود الجل بينما تهبط الكريات الحرة للقاع',
    'التصوير الضوئي مزدوج الوجه وتقييم التراص: تلتقط الكاميرا صورة من الجهتين لتصنيف قوة التفاعل (0 إلى 4+ أو مختلط MF) وحفظها بصورة مرجعية في نظام المصرف',
  ],
  components: [
    {
      id: 'bb_robotic_pipettor_piercer',
      nameEn: '3-Axis Robotic Pipettor & Gel-Card Foil Piercer Gantry',
      nameAr: 'الذراع الروبوتي ثلاثي المحاور ووحدة ثقب بطاقات الجل',
      subtitleEn: 'Clot/liquid-level sensing disposable filter tips + heated anti-evaporation foil punch',
      subtitleAr: 'رؤوس سحب وحيدة الاستخدام كاشفة للجلطات مع مثقب معدني لفتح الحجرات المطلوبة فقط',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'High-speed XYZ robotic gantry houses a capacitance/pressure liquid-level pipettor alongside a dedicated gel-card foil piercer and dual-jaw gripper moving cards smoothly between storage, incubators, and centrifuge.',
      descriptionAr:
        'روبوت توزيع ونقل ثلاثي المحاور يتضمن وحدة ثقب لأغطية القصدير لتقليل التبخر وذراع ماصّ برؤوس معقمة وحيدة الاستخدام وقابض ينقل البطاقات بين الحاضنة والمثفلة.',
      informationSections: [
        {
          id: 'single_tip',
          titleEn: 'Zero Carryover Crossmatch Safety',
          titleAr: 'منع تداخل الزمر عند السحب',
          contentEn:
            'Even 0.1 µL donor-A blood carried into an O-recipient microtube yields false agglutination; disposable conductive filter tips guarantee zero cross-contamination.',
          contentAr:
            'استخدام رأس جديد لكل سحب يمنع انتقال قطرة مصل أو كريات بين المرضى، وهو شرط جوهري في سلامة نقل الدم.',
        },
      ],
      specifications: [
        { keyEn: 'On-Board Gel Card Capacity', keyAr: 'سعة بطاقات الجل', valueEn: '80 – 250 Cards + 60 Samples + STAT Lane', valueAr: '80 – 250 بطاقة + 60 عينة دم' },
      ],
    },
    {
      id: 'bb_gel_card_incubator_centrifuge',
      nameEn: '37.0 °C Card Incubator & Internal Two-Stage Gel Centrifuge',
      nameAr: 'حاضنة بطاقات 37.0 °C والمثفلة الداخلية ثنائية المرحلة',
      subtitleEn: '24-card heated bay coupled to vibration-balanced 85–110 ×g dextran gel rotor',
      subtitleAr: 'حاضنة مضبوطة لاختبار كومبس IAT متصلة بمثفلة دقيقة السرعة تفصل المتراص في عمود الجل',
      roleType: 'core',
      visualKey: 'cooler',
      descriptionEn:
        'Closed 37.0 ± 0.5 °C incubator bays warm IgG antibody/AHG reactions cleanly while an integrated servo-balanced horizontal card centrifuge applies exact programmed RCF gradients (55 ×g / 110 ×g) forcing unagglutinated erythrocytes smoothly through Sephadex beads.',
      descriptionAr:
        'حاضنة حرارية عند 37.0 °C مدمجة مع دوار تثفيل أفقي للبطاقات يحافظ على ثبات التسارع والقوة الطاردة لمنع تكسّر التراص الضعيف أو انحباس الخلايا السليمة خطأً.',
      informationSections: [
        {
          id: 'rcf_physics',
          titleEn: 'Dextran-Gel Column Sieving Physics',
          titleAr: 'فيزياء الترشيح في عمود الديكستران جل',
          contentEn:
            'Calibrated gel pore size allows individual free red cells to migrate under ~85–110 ×g RCF while physically arresting antibody-bridged RBC clumps near the top (3+/4+).',
          contentAr:
            'تسمح مسام حبيبات الجل بمرور الكريات الحرة نحو القاع وتحتجز التجمعات الخلوية المرتبطة بالأضداد في الأعلى لتحديد درجة التراص بدقة.',
        },
      ],
      specifications: [
        { keyEn: 'Centrifuge RCF Control', keyAr: 'ضبط قوة الطرد المركزية', valueEn: '55–120 ×g Dual-Stage Programmed Spin', valueAr: '55 – 120 g بدقتي تثفيل' },
      ],
    },
    {
      id: 'bb_ccd_agglutination_reader',
      nameEn: 'Dual-Side Telecentric CCD Agglutination Grader & Barcode Verification',
      nameAr: 'الكاميرا المزدوجة CCD لتقييم درجات التراص ومراجعة الباركود',
      subtitleEn: 'Front + back darkfield/brightfield microtube inspection classifying 0 to 4+ & Hemolysis',
      subtitleAr: 'تصوير أمامي وخلفي لأنابيب الجل يكشف درجات التراص (0 إلى 4+) وانحلال الدم والـ Mixed Field',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'High-resolution telecentric color camera photographs both faces of spun gel cards simultaneously—preventing skewed reading from micro-clots or bubbles and checking hemolysis / partial agglutination (Mixed Field).',
      descriptionAr:
        'تلتقط الكاميرا ثنائية الوجه صوراً رقمية ملونة لكافة أنابيب البطاقة، مفرقة بين التراص الكامل (4+) والتراص المختلط (MF) بعد نقل الدم وبين انحلال الدم الكاذب.',
      informationSections: [
        {
          id: 'hemolysis_alert',
          titleEn: 'Hemolysis & Complement Activation Flag',
          titleAr: 'تنبيه الانحلال الدموي النشط',
          contentEn:
            'Pink/red supernatant above clear gel flags complement-mediated intravascular hemolysis alongside agglutination scoring.',
          contentAr:
            'يعد تغير لون الطبقة الطافية للأحمر مؤشراً خطيراً لانحلال الخلايا بالمتممة يستلزم تنبيهاً فورياً.',
        },
      ],
      specifications: [
        { keyEn: 'Image Archiving', keyAr: 'أرشفة الصور السريرية', valueEn: 'Full Front/Back Color Card Images in LIS', valueAr: 'أرشفة الصور الملونة كاملة مع النتيجة' },
      ],
    },
    {
      id: 'bb_aabb_safety_console',
      nameEn: 'Smoked Acrylic Enclosure Interlock & AABB Crossmatch Workstation UI',
      nameAr: 'غطاء الأمان المفصلي وشاشة اعتماد التطابق الدوائي (AABB Safety UI)',
      subtitleEn: 'Double-check positive patient ID verification & electronic crossmatch release lock',
      subtitleAr: 'قفل أمان للذراع المتحركة مع عرض مرئي لتوافق الزمرة وتاريخ المريض في بنك الدم',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Full safety-interlocked tinted acrylic hood prevents hand intrusion during robotic XYZ pipetting, paired with an intuitive monitor displaying patient forward/reverse ABO typing alongside donor unit crossmatch grids.',
      descriptionAr:
        'غطاء حماية شفاف يقفل تلقائياً أثناء حركة الروبوت، مع شاشة تفاعلية تعرض تطابق الزمرة الأمامية والعكسية مع أكياس المتبرعين.',
      informationSections: [
        {
          id: 'forward_reverse',
          titleEn: 'Mandatory Forward + Reverse ABO Match',
          titleAr: 'شرط التطابق بين الفحص الأمامي والعكسي',
          contentEn:
            'Analyzer locks release if forward RBC antigen typing conflicts with reverse plasma anti-A/anti-B typing (ABO discrepancy check).',
          contentAr:
            'يرفض النظام اعتماد النتيجة آلياً عند أي تعارض بين فحص الكريات الأمامي وفحص البلازما العكسي قبل تدخل أخصائي بنك الدم.',
        },
      ],
      specifications: [
        { keyEn: 'Compliance & Throughput', keyAr: 'الامتثال والإنتاجية', valueEn: 'AABB / ISO 15189 • ~55–80 Cards/h', valueAr: 'AABB / ISO 15189 • 55–80 بطاقة/ساعة' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_bb_rob', x: 0.45, y: 0.34, componentId: 'bb_robotic_pipettor_piercer', labelEn: 'XYZ Robotic Pipettor', labelAr: 'الذراع الموزع الروبوتي', roleType: 'core' },
    { id: 'hs_bb_cent', x: 0.28, y: 0.62, componentId: 'bb_gel_card_incubator_centrifuge', labelEn: '37°C + Gel Centrifuge', labelAr: 'الحاضنة والمثفلة 37°C', roleType: 'core' },
    { id: 'hs_bb_cam', x: 0.68, y: 0.54, componentId: 'bb_ccd_agglutination_reader', labelEn: 'CCD Card Reader', labelAr: 'كاميرا قراءة الجل CCD', roleType: 'core' },
    { id: 'hs_bb_ui', x: 0.80, y: 0.28, componentId: 'bb_aabb_safety_console', labelEn: 'AABB Crossmatch UI', labelAr: 'شاشة اعتماد التطابق', roleType: 'core' },
  ],
};

export const MEDICAL_EXTRA_INSTRUMENTS: Instrument[] = [
  GENERIC_NGS_SEQUENCER_DATA,
  GENERIC_NANODROP_FLUOROMETER_DATA,
  GENERIC_SANGER_SEQUENCER_DATA,
  GENERIC_URINALYSIS_ANALYZER_DATA,
  GENERIC_BLOOD_BANK_ANALYZER_DATA,
];
