export interface ApplicationItem {
  sectorAr: string;
  sectorEn: string;
  icon: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  standardCode: string;
}

export interface InstrumentProfileData {
  preciseDefinitionAr: string;
  preciseDefinitionEn: string;
  physicochemicalPrincipleAr: string;
  physicochemicalPrincipleEn: string;
  governingStandards: string[];
  keyApplications: ApplicationItem[];
  operationalCapabilities: Array<{
    labelAr: string;
    labelEn: string;
    valueAr: string;
    valueEn: string;
  }>;
}

export const EXTRA_INSTRUMENT_PROFILES: Record<string, InstrumentProfileData> = {
  generic_uhplc: {
    preciseDefinitionAr:
      'كروماتوغرافيا السائل فائقة الأداء (UHPLC / UPLC) هي الجيل المتطور من الكروماتوغرافيا السائلة عالية الأداء، يعمل بضغوط تشغيل تصل إلى 1,000–1,500 بار باستخدام أعمدة معبأة بحبيبات دون 2 ميكرومتر (Sub-2 µm) وحجوم ميتة فائقة الانخفاض لتحقيق سرعة فصل تفوق HPLC التقليدي بـ 3–10 أضعاف.',
    preciseDefinitionEn:
      'Ultra-High Performance Liquid Chromatography (UHPLC) operates at 1,000–1,500 bar using sub-2 µm packed particles and ultra-low dispersion fluidics to deliver 3–10× faster separations and dramatically higher peak capacity than conventional HPLC.',
    physicochemicalPrincipleAr:
      'وفق معادلة فان ديمتر (Van Deemter)، يؤدي تصغير قطر حبيبات الطور الثابت (< 2 µm) إلى تقليص حدود الانتشار الدوامي وانتقال الكتلة (حدي A و C)، مما يحافظ على كفاءة صفائح نظرية مرتفعة جداً عند سرعات تدفق خطية عالية.',
    physicochemicalPrincipleEn:
      'Per the Van Deemter equation, sub-2 µm stationary phase particles dramatically minimize eddy diffusion (A-term) and mass-transfer resistance (C-term), preserving minimal plate height across high linear mobile phase velocities.',
    governingStandards: ['USP <621>', 'EP 2.2.46', 'ICH Q2(R1)', 'FDA 21 CFR Part 11'],
    keyApplications: [
      {
        sectorAr: 'الرقابة الدوائية وبروفيل الشوائب (Pharma QC)',
        sectorEn: 'Pharmaceutical Impurity Profiling',
        icon: '💊',
        titleAr: 'فصل الشوائب الحرجة والمتماكبات في زمن قياسي',
        titleEn: 'Ultra-Fast Impurity & Forced-Degradation Separation',
        descriptionAr:
          'فصل أكثر من 15 شائبة دوائية قريبة الاستبقاء في أقل من 6 دقائق مع خفض استهلاك الأسيتونيتريل والمذيبات بنسبة 75%.',
        descriptionEn:
          'Resolving 15+ closely eluting API impurities in under 6 minutes while cutting organic solvent consumption by up to 75%.',
        standardCode: 'USP <621> / ICH Q3B',
      },
      {
        sectorAr: 'التحليل الحيوي والسريري (Bioanalysis / TDM)',
        sectorEn: 'Clinical Bioanalysis & Proteomics',
        icon: '🩸',
        titleAr: 'الربط المباشر مع مطياف الكتلة LC-MS/MS',
        titleEn: 'High-Sensitivity LC-MS/MS Peptide & TDM Assays',
        descriptionAr:
          'ضخ حزم كروماتوغرافية ضيقة وعالية التركيز ترفع حساسية تأين الببتيدات ومستقلبات الأدوية في البلازما السريرية.',
        descriptionEn:
          'Delivering razor-sharp concentrated peaks into ESI-MS/MS sources for therapeutic drug monitoring and peptide quantification.',
        standardCode: 'FDA Bioanalytical / CLSI C62-A',
      },
      {
        sectorAr: 'سلامة الأغذية والبيئة (Food & Environmental)',
        sectorEn: 'Food Contaminants & Water Trace Screening',
        icon: '🍏',
        titleAr: 'المسح المتعدد للمبيدات والسموم وملوثات PFAS',
        titleEn: 'Multi-Residue Pesticides, Mycotoxins & PFAS Screening',
        descriptionAr:
          'تحليل عشرات متبقيات المبيدات والسموم الفطرية في الأغذية أو مركبات PFAS النزرة في مياه الشرب في حقنة واحدة.',
        descriptionEn:
          'Simultaneous trace screening of multi-class pesticides, mycotoxins in foods, and perfluoroalkyl substances (PFAS) in water.',
        standardCode: 'EPA 537.1 / SANTE 11312',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'أقصى ضغط هيدروليكي', labelEn: 'Max System Pressure', valueAr: '1,300 – 1,500 bar (21,750 psi)', valueEn: '1,300 – 1,500 bar' },
      { labelAr: 'مقاس حبيبات العمود', labelEn: 'Column Particle Size', valueAr: '1.5 – 1.9 µm Sub-2 µm', valueEn: '1.5 – 1.9 µm' },
      { labelAr: 'تردد جمع البيانات', labelEn: 'Detector Sampling Rate', valueAr: '80 – 240 Hz (قمة < 1 ثانية)', valueEn: '80 – 240 Hz' },
      { labelAr: 'الحجم الميت الكلي', labelEn: 'Extra-Column Dispersion', valueAr: '< 1.0 – 2.5 µL Ultra-Low', valueEn: '< 2.5 µL' },
    ],
  },

  generic_ic: {
    preciseDefinitionAr:
      'منظومة الكروماتوغرافيا الأيونية عالية الضغط مع كبت التوصيلية (Suppressed Ion Chromatography - IC) هي تقنية فصل متخصصة لقياس الأنيونات غير العضوية، الكاتيونات، والأحماض العضوية والأمينات منخفضة الوزن الجزيئي بدقة تصل لأجزاء البليون (ppb).',
    preciseDefinitionEn:
      'High-Pressure Suppressed Ion Chromatography (IC / HPIC) is a specialized liquid chromatographic system engineered to separate and quantify inorganic anions, cations, organic acids, and oxyhalides down to sub-ppb levels.',
    physicochemicalPrincipleAr:
      'تعتمد على التبادل الأيوني الستوكيومتري بين الأيونات الذائبة في العينة والمجموعات الوظيفية المشحونة على راتنج العمود، يليها كابح أيوني غشائي/كهروليتي يخفض التوصيلية الخلفية للطور المتحرك ويعظّم توصيلية أيونات العينة.',
    physicochemicalPrincipleEn:
      'Separates dissolved ions via stoichiometric ion-exchange equilibria on polymeric pellicular resins, followed by electrolytic eluent suppression to neutralize background conductance and boost analyte signal-to-noise.',
    governingStandards: ['EPA 300.0 / 300.1', 'USP <1065>', 'ISO 10304-1', 'ASTM D4327'],
    keyApplications: [
      {
        sectorAr: 'المياه والبيئة (Water & Environmental)',
        sectorEn: 'Drinking Water & Effluent Monitoring',
        icon: '💧',
        titleAr: 'تحليل الأنيونات السبع والبرومات والبيركلورات',
        titleEn: '7 Priority Anions (F⁻, Cl⁻, NO₂⁻, Br⁻, NO₃⁻, PO₄³⁻, SO₄²⁻) & Bromate',
        descriptionAr:
          'الفحص الدستوري لمياه الشرب والمياه الجوفية للكشف عن النترات والكلوريد والكبريتات والبرومات الناتجة عن التعقيم بالأوزون.',
        descriptionEn:
          'EPA-mandated compliance screening of drinking water anions and trace carcinogenic oxyhalides (bromate, chlorite, perchlorate).',
        standardCode: 'EPA 300.0 / ISO 10304-1',
      },
      {
        sectorAr: 'الصناعات الدوائية (Pharmaceutical QC)',
        sectorEn: 'Pharmaceutical Counter-Ions & Trace Impurities',
        icon: '💊',
        titleAr: 'قياس الأيونات المرافقة للأملاح الدوائية (Counter-Ions) والأزيد',
        titleEn: 'API Counter-Ion Stoichiometry, Azide & Residual Sulfates',
        descriptionAr:
          'تحديد الكاتيونات (Na⁺, K⁺, Ca²⁺, Mg²⁺) والأنيونات المرافقة في أملاح الأدوية وقياس شوائب الأزيد والهاليدات النزرة.',
        descriptionEn:
          'Quantitative counter-ion assay in drug salts and trace ionic impurity screening per USP <1065> and monograph limits.',
        standardCode: 'USP <1065> / EP 2.2.29',
      },
      {
        sectorAr: 'البتروكيماويات والطاقة (Petrochemical & Power)',
        sectorEn: 'Refinery Process Water & Amine Scrubbers',
        icon: '🏭',
        titleAr: 'رصد أملاح الكلوريد والأحماض المسببة للتآكل في المصافي',
        titleEn: 'Sour Water Anions, Heat-Stable Amine Salts & Glycol Degradation',
        descriptionAr:
          'قياس الكلوريدات والكبريتات والأحماض العضوية المسببة لتآكل المراجل والمبادلات الحرارية ومحاليل الغاز الأمينية.',
        descriptionEn:
          'Tracking corrosive chlorides, sulfates, and heat-stable organic acid salts in refinery boiler feedwater, glycols, and amine units.',
        standardCode: 'ASTM D4327 / UOP 959',
      },
      {
        sectorAr: 'الصناعات الغذائية (Food & Beverage)',
        sectorEn: 'Food Preservatives & Electrolytes',
        icon: '🍏',
        titleAr: 'النتريت والنترات والكبريتيت في اللحوم والمشروبات',
        titleEn: 'Nitrite, Nitrate & Sulfite Preservatives in Food',
        descriptionAr:
          'تعيين مستويات النتريت في اللحوم المصنعة والكبريتيت في العصائر والمجففات الغذائية دون تداخل الصبغات.',
        descriptionEn:
          'Accurate determination of curing nitrites/nitrates and total sulfites in beverages, cured meats, and dried fruits.',
        standardCode: 'AOAC 993.30 / EN 12014',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق التوصيلية', labelEn: 'Conductivity Range', valueAr: '0 – 15,000 µS/cm (مسار PEEK خامل)', valueEn: '0 – 15,000 µS/cm' },
      { labelAr: 'توليد الطور المتحرك', labelEn: 'Reagent-Free Eluent', valueAr: 'توليد آلي KOH / MSA بالتحليل الكهربائي', valueEn: 'Electrolytic KOH / MSA' },
      { labelAr: 'حساسية الكشف', labelEn: 'Detection Sensitivity', valueAr: 'حتى 0.1 – 1.0 ppb للأنيونات والبرومات', valueEn: '0.1 – 1.0 ppb LOD' },
      { labelAr: 'خمول المسار السائل', labelEn: 'Flow Path Material', valueAr: 'PEEK خالٍ من المعادن بالكامل', valueEn: '100% Metal-Free PEEK' },
    ],
  },

  generic_icp: {
    preciseDefinitionAr:
      'مطياف البلازما المقترنة حثياً (ICP-OES / ICP-MS) هو المنظومة المرجعية العليا لتحليل العناصر الأثرية والمعادن الثقيلة عبر تأيين وتهيج ذرات العينة داخل شعلة بلازما أرغون عند 6,000–10,000 كلفن، موفراً قياساً متزامناً متعدد العناصر حتى حدود ppt/ppb.',
    preciseDefinitionEn:
      'Inductively Coupled Plasma Optical Emission / Mass Spectrometry (ICP-OES / ICP-MS) is the premier multi-element trace analyzer atomizing and ionizing samples inside a 6,000–10,000 K argon plasma to quantify metals from % levels down to sub-ppt.',
    physicochemicalPrincipleAr:
      'تُضخ العينة كرذاذ دقيق إلى بلازما الأرغون المتولدة بمجال تردد راديوي (RF 27–40 MHz)؛ يقيس ICP-OES الطيف الذري المنبعث المميز لكل عنصر، بينما يفصل ICP-MS الأيونات حسب نسبة الكتلة إلى الشحنة (m/z) مع خلية تصادم/تفاعل لإزالة التداخلات.',
    physicochemicalPrincipleEn:
      'Nebulized sample enters a RF-sustained argon plasma torch (up to 10,000 K). ICP-OES resolves element-specific UV-Vis atomic emission lines, whereas ICP-MS sorts ionized atoms by mass-to-charge ratio (m/z) using collision/reaction cells.',
    governingStandards: ['USP <232> / <233>', 'ICH Q3D', 'EPA 200.7 / 200.8', 'ASTM D5185'],
    keyApplications: [
      {
        sectorAr: 'الشوائب العنصرية الدوائية (Pharma Elemental)',
        sectorEn: 'Pharmaceutical Elemental Impurities',
        icon: '💊',
        titleAr: 'امتثال ICH Q3D للعناصر السامة Class 1–3 (Cd, Pb, As, Hg)',
        titleEn: 'ICH Q3D & USP <232>/<233> Elemental Impurities Release',
        descriptionAr:
          'الفحص الإلزامي لبقايا المعادن الثقيلة والحفازات المعدنية (Pd, Pt, Ir) في المواد الفعالة والأدوية الجاهزة والحقن.',
        descriptionEn:
          'Mandatory trace quantification of Class 1 toxic metals (Cd, Pb, As, Hg) and Class 2/3 catalyst residues across finished drugs.',
        standardCode: 'USP <232>/<233> / ICH Q3D',
      },
      {
        sectorAr: 'البيئة ومياه الشرب (Environmental & Water)',
        sectorEn: 'Environmental Metals & Wastewater',
        icon: '🌱',
        titleAr: 'تحليل أكثر من 30 معدناً ثقيلاً في المياه والتربة والهواء',
        titleEn: 'EPA Priority Trace Metal Panels in Water & Soil Digests',
        descriptionAr:
          'رصد الزرنيخ والرصاص والزئبق والكادميوم والكروم والنيكل في مياه الشرب والصرف الصناعي وهضم التربة.',
        descriptionEn:
          'Simultaneous ppt/ppb quantitation of As, Pb, Cd, Cr, Hg, Se, and Ni in drinking water, effluents, and acid-digested soils.',
        standardCode: 'EPA 200.7 / EPA 200.8 / 6020B',
      },
      {
        sectorAr: 'البتروكيماويات ومراقبة التآكل (Petrochemical & Lubricants)',
        sectorEn: 'Petrochemical Catalyst Poisons & Wear Metals',
        icon: '🏭',
        titleAr: 'معادن التآكل وإضافات زيوت التشحيم والوقود (V, Ni, Fe, S)',
        titleEn: 'In-Service Lube Wear Metals & Crude Catalyst Poisons',
        descriptionAr:
          'قياس الفاناديوم والنيكل والحديد والكبريت والفوسفور في النفط الخام وزيوت التوربينات لحماية المحركات والمحفزات.',
        descriptionEn:
          'Multi-element analysis of wear metals (Fe, Cu, Cr), additive elements (Zn, P, Ca), and catalyst poisons (V, Ni) in oils and crude.',
        standardCode: 'ASTM D5185 / ASTM D4951',
      },
      {
        sectorAr: 'سلامة الأغذية (Food & Infant Formula)',
        sectorEn: 'Food Heavy Metals & Nutritional Minerals',
        icon: '🍏',
        titleAr: 'رصد الزرنيخ غير العضوي والرصاص في أغذية الأطفال والأرز',
        titleEn: 'Toxic Heavy Metals & Fortification Minerals in Foods',
        descriptionAr:
          'قياس الرصاص والكادميوم والزرنيخ والزئبق إضافة للمعادن المغذية (Fe, Zn, Ca, Se) في الحليب والأرز والمكملات.',
        descriptionEn:
          'Quantifying toxic heavy metals alongside essential nutritional trace minerals in infant formula, grains, seafood, and supplements.',
        standardCode: 'AOAC 2015.01 / FDA EAM 4.7',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'طاقة البلازما الترددية', labelEn: 'RF Plasma Power', valueAr: '750 – 1,600 W (6,000 – 10,000 K)', valueEn: '750 – 1,600 W' },
      { labelAr: 'حد الكشف (ICP-MS)', labelEn: 'Detection Limits', valueAr: '< 0.1 – 10 ppt (أجزاء التريليون)', valueEn: '< 0.1 – 10 ppt' },
      { labelAr: 'المدى الخطي الديناميكي', labelEn: 'Dynamic Linear Range', valueAr: '9–11 رتبة عشرية (ppt إلى %)', valueEn: '9–11 Orders of Magnitude' },
      { labelAr: 'معالجة التداخلات', labelEn: 'Interference Removal', valueAr: 'خلية تصادم هيليوم KED / ربط طيفي', valueEn: 'He KED Collision Cell' },
    ],
  },

  generic_ftir: {
    preciseDefinitionAr:
      'مطياف فورييه للأشعة تحت الحمراء (FTIR Spectrometer) هو جهاز تحليلي بصري يحدد البصمة الاهتزازية الجزيئية للمواد الصلبة والسائلة والغازية خلال ثوانٍ عبر قياس امتصاص الروابط التساهمية لأشعة تحت الحمراء المتوسطة (4000–400 cm⁻¹) باستخدام مقياس تداخل مايكلسون.',
    preciseDefinitionEn:
      'Fourier Transform Infrared (FTIR) Spectrometer rapidly records molecular vibrational fingerprints across 4000–400 cm⁻¹ using a Michelson interferometer and ATR/transmission optics to verify chemical identity, polymer composition, and functional group degradation.',
    physicochemicalPrincipleAr:
      'تمتص الروابط الكيميائية ذات تغير في العزم ثنائي القطب (Dipole Moment) ترددات محددة من الأشعة تحت الحمراء لتنتقل بين مستويات الاهتزاز (تمدد وانحناء)؛ يقوم تحويل فورييه الرياضي بتحويل رسم التداخل الزمني (Interferogram) إلى طيف امتصاصي دقيق.',
    physicochemicalPrincipleEn:
      'Covalent bonds undergoing net dipole-moment changes absorb discrete mid-IR frequencies corresponding to stretching and bending vibrational modes. Fast Fourier Transformation converts the interferometer time-domain signal into a high-SNR infrared spectrum.',
    governingStandards: ['USP <197>', 'EP 2.2.24', 'ASTM E1252 / E2412', 'ISO 18473'],
    keyApplications: [
      {
        sectorAr: 'الصناعات الدوائية (Pharma Raw ID)',
        sectorEn: 'Pharmaceutical Raw Material Identity',
        icon: '💊',
        titleAr: 'اختبار البصمة التعريفية الإلزامي للمواد الأولية (USP <197>)',
        titleEn: 'Compendial ATR/KBr Fingerprint ID of APIs & Excipients',
        descriptionAr:
          'مطابقة الطيف الاهتزازي لكل برميل مادة خام أو مسوّغ مع طيف المرجع القياسي (USP <197A / 197K>) قبل الإدخال للإنتاج.',
        descriptionEn:
          'Mandatory qualitative identity verification of incoming active pharmaceutical ingredients and excipients against compendial libraries.',
        standardCode: 'USP <197> / EP 2.2.24',
      },
      {
        sectorAr: 'البتروكيماويات وزيوت التزليق (Petrochemical & Polymers)',
        sectorEn: 'In-Service Oil Condition & Polymer QC',
        icon: '🏭',
        titleAr: 'مراقبة أكسدة ونيترة وسخام زيوت المحركات والتوربينات',
        titleEn: 'Lubricant Oxidation, Nitration, Soot & Polymer Copolymer Analysis',
        descriptionAr:
          'قياس نواتج الأكسدة (1710 cm⁻¹) والنيترة (1630 cm⁻¹) وتلوث الغليكول/الماء في الزيوت المستعملة، وتحديد أنواع البلاستيك والراتنجات.',
        descriptionEn:
          'Condition monitoring of oxidation, nitration, soot, and water/glycol in lubricants per ASTM E2412 alongside polymer/resin identification.',
        standardCode: 'ASTM E2412 / ASTM D7414',
      },
      {
        sectorAr: 'الصناعات الغذائية (Food Authenticity)',
        sectorEn: 'Edible Oils, Dairy & Authenticity',
        icon: '🫒',
        titleAr: 'كشف غش زيت الزيتون والدهون المتحولة (Trans-Fats)',
        titleEn: 'Trans-Fat Quantification & Edible Oil Adulteration',
        descriptionAr:
          'قياس الأحماض الدهنية المتحولة (966 cm⁻¹) وكشف خلط زيت الزيتون بزيوت بذور رخيصة أو التحقق من الدهون والبروتينات.',
        descriptionEn:
          'Quantifying isolated trans-fatty acids per AOAC/AOCS and screening olive oil, honey, and dairy powders for adulteration.',
        standardCode: 'AOAC 2000.10 / AOCS Cd 14d-99',
      },
      {
        sectorAr: 'المراقبة البيئية (Environmental Microplastics)',
        sectorEn: 'Microplastics & Oil/Grease Water Check',
        icon: '🌱',
        titleAr: 'تعريف الجسيمات البلاستيكية الدقيقة والزيوت والشحوم في المياه',
        titleEn: 'Microplastic Polymer ID & Water Oil/Grease Screening',
        descriptionAr:
          'تحديد البوليمرات الملوثة (PE, PP, PET, PS) في عينات المياه والرواسب، وقياس إجمالي الهيدروكربونات المستخلصة.',
        descriptionEn:
          'Identifying marine/freshwater microplastic polymer types and measuring total petroleum hydrocarbons / oil & grease.',
        standardCode: 'ASTM D7066 / ISO 24187',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'النطاق الطيفي', labelEn: 'Spectral Range', valueAr: '7,800 – 350 cm⁻¹ (الأوسط المعياري 4000–400)', valueEn: '4000 – 400 cm⁻¹ Mid-IR' },
      { labelAr: 'الدقة الطيفية', labelEn: 'Spectral Resolution', valueAr: 'أفضل من 0.4 – 0.5 cm⁻¹', valueEn: '< 0.5 cm⁻¹' },
      { labelAr: 'ملحق القياس السريع', labelEn: 'Sampling Interface', valueAr: 'بلورة ألماس ATR أحادية الارتداد بدون تحضير', valueEn: 'Diamond Single-Bounce ATR' },
      { labelAr: 'نسبة الإشارة للضجيج', labelEn: 'Peak-to-Peak SNR', valueAr: '> 45,000 : 1 (فحص دقيقة واحدة)', valueEn: '> 45,000 : 1' },
    ],
  },

  generic_aas: {
    preciseDefinitionAr:
      'مطياف الامتصاص الذري (AAS) باللهب أو فرن الغرافيت هو جهاز تحليل عنصري انتقائي يقيس امتصاص الذرات الحرة في الحالة الأرضية لأشعة منبعثة من مصباح كاثود مجوف (HCL) خاص بالعنصر المطلوب لتعيين تراكيز المعادن بدقة عالية.',
    preciseDefinitionEn:
      'Atomic Absorption Spectrometer (Flame & Graphite Furnace AAS) measures resonant photon absorption by ground-state free gas-phase atoms generated in an air-acetylene/N₂O flame or electrothermal graphite atomizer using element-specific hollow-cathode lamps.',
    physicochemicalPrincipleAr:
      'تتناسب شدة امتصاص الضوء المميز للعنصر (عند طول موجي رنيني محدد مثل 283.3 nm للرصاص) طردياً مع كثافة الذرات الحرة في المسار الضوئي وفق قانون بير-لامبرت، مع تصحيح الخلفية بمصباح ديوتيريوم أو تأثير زيمان.',
    physicochemicalPrincipleEn:
      'Ground-state analyte atoms selectively absorb narrow atomic line emission from a hollow-cathode lamp proportional to concentration per Beer-Lambert law, corrected for molecular background absorption via D₂ or Zeeman correction.',
    governingStandards: ['EPA 7000B / 7010', 'USP <233> / <852>', 'ASTM D5863', 'ISO 15586'],
    keyApplications: [
      {
        sectorAr: 'المياه والبيئة (Water & Soil Metals)',
        sectorEn: 'Drinking Water & Effluent Metals',
        icon: '💧',
        titleAr: 'قياس الرصاص والكادميوم والكروم والحديد والنحاس',
        titleEn: 'Trace Pb, Cd, Cr, As, Cu, Fe & Mn in Water and Soil',
        descriptionAr:
          'تحليل روتيني موثوق باللهب (ppm) وفرن الغرافيت (ppb) لمراقبة جودة مياه الشرب والصرف الصحي ومياه الآبار.',
        descriptionEn:
          'Cost-effective routine Flame (mg/L) and Graphite Furnace (µg/L) compliance testing for toxic and regulated metals in water.',
        standardCode: 'EPA 7000B / ISO 15586',
      },
      {
        sectorAr: 'البتروكيماويات والوقود (Petrochemical & Crude)',
        sectorEn: 'Crude Oil, Fuels & Lubricant Metals',
        icon: '🏭',
        titleAr: 'تقدير الصوديوم والبوتاسيوم والفاناديوم والنيكل في الوقود',
        titleEn: 'Na, K, V, Ni & Pb Determination in Crude Oil & Turbine Fuels',
        descriptionAr:
          'فحص المعادن المسببة للتآكل الساخن في توربينات الغاز أو تسمم محفزات التكرير في النفط الخام والمازوت.',
        descriptionEn:
          'Preventing turbine hot-corrosion (Na/K) and FCC catalyst poisoning (V/Ni) in crude oils, heavy fuels, and naphtha.',
        standardCode: 'ASTM D5863 / ASTM D3605',
      },
      {
        sectorAr: 'الأغذية والدواء والطب السريري (Food, Pharma & Clinical)',
        sectorEn: 'Food Metals, Pharma & Clinical Trace Elements',
        icon: '🍏',
        titleAr: 'المعادن الثقيلة في الأغذية وعناصر الزنك والنحاس السريرية',
        titleEn: 'Heavy Metals in Food/Supplements & Clinical Trace Elements',
        descriptionAr:
          'قياس الزنك والنحاس والحديد والكالسيوم في الأغذية والمستحضرات الدوائية، ومستويات الرصاص أو السيلينيوم في العينات الحيوية.',
        descriptionEn:
          'Quantifying fortification metals (Ca, Fe, Zn), food contaminants (Pb, Cd, As via hydride generation), and clinical blood Pb/Zn.',
        standardCode: 'AOAC 999.11 / USP <852>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'أنماط التذرير', labelEn: 'Atomization Modes', valueAr: 'لهب هواء-أسيتيلين / N₂O + فرن غرافيت ETAAS', valueEn: 'Flame + Graphite Furnace' },
      { labelAr: 'حساسية فرن الغرافيت', labelEn: 'GFAAS Sensitivity', valueAr: 'تحت 0.5 – 2.0 ppb (تحت الميكروغرام/لتر)', valueEn: '< 0.5 – 2.0 µg/L (ppb)' },
      { labelAr: 'تصحيح الخلفية', labelEn: 'Background Correction', valueAr: 'ديوتيريوم D₂ أو زيمان المغناطيسي العرضي', valueEn: 'Deuterium D₂ / Zeeman' },
      { labelAr: 'نظام المصابيح', labelEn: 'Lamp Turret', valueAr: 'برج آلي 6–8 مصابيح كاثود HCL مشفرة', valueEn: '6–8 Coded HCL Turret' },
    ],
  },

  generic_raman: {
    preciseDefinitionAr:
      'مطياف رامان الليزري (Laser Raman Spectrometer) هو جهاز تحليل طيفي غير متلف يكشف البصمة الاهتزازية الجزيئية عبر قياس التشتت غير المرن لفوتونات الليزر (785 أو 532 أو 1064 نانومتر)، متيحاً فحص المواد حتى عبر العبوات الزجاجية والبلاستيكية الشفافة.',
    preciseDefinitionEn:
      'Laser Raman Spectrometer provides rapid, non-destructive molecular fingerprinting by measuring inelastic Raman scattering of monochromatic laser photons (532/785/1064 nm), enabling through-container identification without sample preparation.',
    physicochemicalPrincipleAr:
      'عند اصطدام فوتونات الليزر بالجزيء تتشتت الغالبية مرناً (تشتت رايلي)، بينما يتبادل جزء ضئيل طاقة مع اهتزازات الروابط ذات تغير الاستقطابية (Polarizability)، مُنتجاً إزاحة طيفية نوعية (Raman Shift, cm⁻¹) تكمل طيف FTIR.',
    physicochemicalPrincipleEn:
      'While most laser photons undergo elastic Rayleigh scattering, ~1 in 10⁷ undergoes inelastic Stokes/anti-Stokes scattering modulated by molecular polarizability shifts, producing sharp vibrational fingerprint spectra (cm⁻¹).',
    governingStandards: ['USP <1120> / <858>', 'EP 2.2.48', 'ASTM E1840', 'FDA Raw Material ID'],
    keyApplications: [
      {
        sectorAr: 'التحقق الدوائي عبر العبوات (Pharma Raw Material ID)',
        sectorEn: 'Through-Container Pharma Verification',
        icon: '💊',
        titleAr: 'فحص 100% من براميل المواد الخام دون فتح العبوات (USP <1120>)',
        titleEn: '100% Raw Material ID Through Bags, Glass & Blisters',
        descriptionAr:
          'التحقق السريع من هوية المواد الفعالة والمسوغات والأشكال البلورية (Polymorphs) عبر الأكياس المغلقة أو الأمبولات دون تلوث.',
        descriptionEn:
          'Non-invasive identification of incoming APIs, excipients, and crystal polymorphs directly through polyethylene bags or amber glass.',
        standardCode: 'USP <1120> / <858>',
      },
      {
        sectorAr: 'البتروكيماويات والبوليمرات (Petrochemical & Polymers)',
        sectorEn: 'Fuels, Aromatics & Polymer Crystallinity',
        icon: '🏭',
        titleAr: 'تقدير رقم الأوكتان والعطريات وتبلور البوليمرات',
        titleEn: 'Octane/Aromatics Correlation & Polymer Morphology',
        descriptionAr:
          'قياس الروابط غير المشبعة والعطرية (C=C / حلقات البنزين) في الوقود والبتروكيماويات وتحديد كثافة تبلور البولي إيثيلين.',
        descriptionEn:
          'Rapid quantitation of aromatic rings, olefin unsaturation, and polymer crystallinity/stress bands without destructive prep.',
        standardCode: 'ASTM E1840 / D6122',
      },
      {
        sectorAr: 'الأغذية والبيئة (Food & Microplastics)',
        sectorEn: 'Food Adulteration & Microplastics Screening',
        icon: '🍏',
        titleAr: 'كشف الميلامين وغش الزيوت وتعريف البلاستيك الدقيق بالمياه',
        titleEn: 'Melamine, Oil Adulteration & <10 µm Microplastic Mapping',
        descriptionAr:
          'المسح السريع للميلامين والكاروتينات في الألبان والزيوت، وتعريف جزيئات الميكروبلاستيك دون تأثر بالماء (الماء مبعثر ضعيف لرامان).',
        descriptionEn:
          'Screening food adulterants and mapping sub-10 µm microplastics in aqueous matrices since water exhibits minimal Raman interference.',
        standardCode: 'ISO 24187 / AOAC Screening',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'أطوال ليزر الإثارة', labelEn: 'Excitation Lasers', valueAr: '785 nm (قياسي) / 1064 nm (لمنع الفلورة) / 532 nm', valueEn: '532 / 785 / 1064 nm' },
      { labelAr: 'المدى الاهتزازي', labelEn: 'Raman Shift Range', valueAr: '50 – 4,000 cm⁻¹ (كشف مباشر في المحاليل المائية)', valueEn: '50 – 4,000 cm⁻¹' },
      { labelAr: 'الدقة الطيفية', labelEn: 'Spectral Resolution', valueAr: '4 – 8 cm⁻¹ FWHM', valueEn: '4 – 8 cm⁻¹' },
      { labelAr: 'القياس غير المتلف', labelEn: 'Sampling Advantage', valueAr: 'مسح مباشر عبر الزجاج والبلاستيك بدون تحضير', valueEn: 'Through-Container Scan' },
    ],
  },

  generic_dissolution: {
    preciseDefinitionAr:
      'جهاز اختبار الانحلال الدوائي (USP Dissolution Tester - Apparatus 1 & 2) هو المنظومة المرجعية الدستورية لمحاكاة تحرر المادة الفعالة من الأقراص والكبسولات داخل القناة الهضمية عند حرارة مضبوطة 37.0 ± 0.5 °C لتقييم التوافر الحيوي والتكافؤ الدوائي.',
    preciseDefinitionEn:
      'The USP Dissolution Tester (Apparatus 1 Basket & Apparatus 2 Paddle) simulates in-vitro gastrointestinal drug release at strictly controlled 37.0 ± 0.5 °C to evaluate solid dosage bioavailability, batch consistency, and generic bioequivalence.',
    physicochemicalPrincipleAr:
      'يخضع معدل ذوبان المادة الصلبة لمعادلة نويز-ويتني (Noyes-Whitney): dM/dt = (D·A/h)·(Cs − C)، حيث يتم تثبيت الهيدروديناميكية والانتشار الحراري عبر محرك عديم الاهتزاز (50–100 RPM) وأكواب نصف كروية بسعة 500–1000 mL.',
    physicochemicalPrincipleEn:
      'Governed by the Noyes-Whitney dissolution rate law dM/dt = (D·A/h)·(Cs − C), maintaining standardized hydrodynamic shear and laminar diffusion at fixed RPM (50–100 rpm) and strictly degassed isothermal media (37.0 ± 0.5 °C).',
    governingStandards: ['USP <711>', 'EP 2.9.3', 'JP 6.10', 'FDA Dissolution Guidance'],
    keyApplications: [
      {
        sectorAr: 'إطلاق التشغيلات الدوائية (Pharma Batch Release)',
        sectorEn: 'Immediate-Release Dosage QC',
        icon: '💊',
        titleAr: 'اختبار التحرر الفوري للأقراص والكبسولات (Q Value)',
        titleEn: 'USP <711> Stage S1/S2/S3 Compliance Release Testing',
        descriptionAr:
          'التحقق من تحرر النسبة الدستورية المحددة (عادة Q ≥ 80% خلال 30–45 دقيقة) لكل تشغيلة تجارية قبل طرحها في الأسواق.',
        descriptionEn:
          'Verifying commercial solid dosage batches achieve pharmacopeial Q-value release thresholds across Stage S1/S2/S3 criteria.',
        standardCode: 'USP <711> / EP 2.9.3',
      },
      {
        sectorAr: 'التكافؤ الحيوي للأدوية الجنيسة (Bioequivalence)',
        sectorEn: 'Comparative f1/f2 Bioequivalence Profiling',
        icon: '🧬',
        titleAr: 'مقارنة منحنيات التحرر بين الدواء الجنيس والمرجعي (f₂ ≥ 50)',
        titleEn: 'Multi-Point pH Media Profiling & Similarity Factor (f₂)',
        descriptionAr:
          'رسم منحنى الانحلال متعدد النقاط في ثلاثة أوساط فسيولوجية (pH 1.2, 4.5, 6.8) وحساب معامل التشابه f₂ لضمان التكافؤ العلاجي.',
        descriptionEn:
          'Multi-timepoint dissolution profiling across pH 1.2, 4.5, and 6.8 biorelevant media to demonstrate f₂ ≥ 50 similarity to the RLD.',
        standardCode: 'FDA BCS / EMA Bioequivalence',
      },
      {
        sectorAr: 'المستحضرات مديدة التحرر والمعوية (Modified-Release)',
        sectorEn: 'Extended & Delayed-Release Formulations',
        icon: '⏱️',
        titleAr: 'اختبار الكبسولات المعوية والمستحضرات المديدة على 12–24 ساعة',
        titleEn: 'Enteric-Coated Acid Stage + Buffer Switch Release',
        descriptionAr:
          'إثبات مقاومة الغلاف المعوي لحمض المعدة 0.1 N HCl لمدة ساعتين ثم التحرر المنضبط في وسط الأمعاء pH 6.8.',
        descriptionEn:
          'Confirming zero premature release in 0.1 N HCl acid stage followed by sustained or delayed release in pH 6.8 phosphate buffer.',
        standardCode: 'USP <711> Delayed/Extended',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'سعة وضبط الحرارة', labelEn: 'Bath Temperature', valueAr: '37.0 ± 0.5 °C (دقة 0.1 °C في كل كوب)', valueEn: '37.0 ± 0.5 °C' },
      { labelAr: 'ثبات سرعة الدوران', labelEn: 'Spindle Speed Control', valueAr: '25 – 250 RPM (± 1 RPM / اهتزاز < 0.2 mm)', valueEn: '25 – 250 RPM (±1 RPM)' },
      { labelAr: 'الترتيب الهندسي', labelEn: 'Vessel Configurations', valueAr: '6 – 8 مواضع (USP 1 سلة / USP 2 مجداف / 5/6)', valueEn: '6–8 Vessels (App 1 & 2)' },
      { labelAr: 'محاذاة الأعمدة', labelEn: 'Shaft Wobble & Centering', valueAr: 'تمركز ≤ 1.0 mm وتأرجح محوري ≤ 0.2 mm', valueEn: '≤ 1.0 mm Center / ≤ 0.2 mm Wobble' },
    ],
  },

  generic_hardness: {
    preciseDefinitionAr:
      'جهاز اختبار صلابة الأقراص ومتعدد المعاملات (Tablet Hardness & Multi-Parameter Tester) هو جهاز ميكانيكي دقيق يقيس قوة الكسر القطرية اللازمة لتحطيم القرص الدوائي بالنيوتن (N) أو الكيلوبوند (kp) مع قياس القطر والسماكة والوزن.',
    preciseDefinitionEn:
      'The Tablet Hardness & Multi-Parameter Tester measures diametral compression breaking force (N / kp / Sc) required to fracture compressed tablets alongside automated diameter, thickness, and unit weight IPC measurements.',
    physicochemicalPrincipleAr:
      'يضغط الفك المتحرك بسرعة ثابتة (Constant Speed) أو معدل تحميل خطي (Constant Force) على محور القرص الأسطواني حتى حدوث الكسر الهش الشدّي على طول القطر وفق معادلة إجهاد الشد البرازيلي (σt = 2F / π·D·T).',
    physicochemicalPrincipleEn:
      'A motorized platen compresses the tablet radially at constant velocity or constant force loading until tensile cleavage occurs across its loaded diameter, tracking peak force F in Newtons and tensile strength σt = 2F / (πDT).',
    governingStandards: ['USP <1217>', 'EP 2.9.8', 'cGMP IPC Tableting'],
    keyApplications: [
      {
        sectorAr: 'مراقبة خطوط الكبس (Tableting IPC)',
        sectorEn: 'In-Process Compression Control',
        icon: '💊',
        titleAr: 'ضبط قوة الكبس اللحظية بجانب المكابس الدوارة',
        titleEn: 'At-Line Rotary Press Compression Force Verification',
        descriptionAr:
          'فحص عينات الأقراص دورياً كل 15–30 دقيقة لضمان عدم هشاشتها أثناء التعبئة وعدم قساوتها المفرطة التي تعيق التفكك.',
        descriptionEn:
          'Routine 15–30 min press-side IPC checks balancing mechanical strength for packaging against rapid in-vivo disintegration.',
        standardCode: 'USP <1217> / EP 2.9.8',
      },
      {
        sectorAr: 'التحقق من التغليف الفيلمي (Coating Readiness)',
        sectorEn: 'Film-Coating Core Qualification',
        icon: '🛡️',
        titleAr: 'قياس مقاومة أنوية الأقراص قبل الدخول لحوض التغليف',
        titleEn: 'Core Tensile Strength & Dimensional Uniformity',
        descriptionAr:
          'التأكد من امتلاك أنوية الأقراص قوة شد كافية وتجانس سماكة لتفادي التآكل أو التشقق داخل مقالي الرش الدوارة.',
        descriptionEn:
          'Confirming uniform thickness, diameter, and breaking force across tablet cores prior to high-shear pan film coating.',
        standardCode: 'EP 2.9.8 / ICH Q8',
      },
      {
        sectorAr: 'تطوير الصياغة الصيدلانية (Formulation R&D)',
        sectorEn: 'Powder Compactibility Profiling',
        icon: '🔬',
        titleAr: 'بناء منحنيات القساوة مقابل ضغط الكبس (Compactibility)',
        titleEn: 'Tensile Strength vs Compression Force Profiles',
        descriptionAr:
          'دراسة أثر نوع المواد الرابطة وسرعة الكبس على الإجهاد الميكانيكي للأقراص غير المغلفة والمستطيلة والـ Caplets.',
        descriptionEn:
          'Characterizing binder performance, dwell-time sensitivity, and ejection capping tendencies during solid dosage R&D.',
        standardCode: 'USP <1217> / <1062>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق قياس القوة', labelEn: 'Force Range', valueAr: '5 – 500 N (دقة خلية الحمل ±0.5 – 1.0 N)', valueEn: '5 – 500 N (±1 N)' },
      { labelAr: 'الوحدات المدعومة', labelEn: 'Force Units', valueAr: 'Newton (N), Kilopond (kp), Strong Cobb (Sc)', valueEn: 'N / kp / Sc' },
      { labelAr: 'القياسات الهندسية', labelEn: 'Geometry & Mass', valueAr: 'السماكة (±0.02 mm)، القطر (±0.05 mm)، الوزن', valueEn: 'Thickness, Diameter & Weight' },
      { labelAr: 'نوع التشغيل', labelEn: 'Drive Principle', valueAr: 'سرعة ثابتة (0.5–3.5 mm/s) أو قوة خطية وفق EP', valueEn: 'Constant Speed / Constant Force' },
    ],
  },

  generic_viscometer: {
    preciseDefinitionAr:
      'مقياس اللزوجة الدوراني والريومتر (Rotational Viscometer & Rheometer) هو جهاز توصيف ريولوجي يقيس مقاومة السوائل والمعلقات والكريمات والزيوت للانسياب عبر رصد عزم الدوران اللازم لتدوير مغزل مغمور بسرعة قص محددة.',
    preciseDefinitionEn:
      'A Rotational Viscometer / Rheometer quantifies dynamic fluid viscosity (mPa·s / cP) and shear flow curves by measuring the calibrated torque needed to rotate an immersed spindle at defined shear rates and Peltier-controlled temperatures.',
    physicochemicalPrincipleAr:
      'يُحسب معامل اللزوجة الديناميكية η من نسبة إجهاد القص τ (الناتج عن عزم الدوران على زنبرك البريليوم-نحاس أو المحرك المعاير) إلى معدل القص γ̇، مما يكشف السلوك النيوتوني وغير النيوتوني (الترقق بالقص والانسياب اللدن).',
    physicochemicalPrincipleEn:
      'Calculates dynamic viscosity η = τ / γ̇ from calibrated spring torque or low-friction air-bearing motor deflection against rotational shear rate, resolving Newtonian linearity as well as shear-thinning (pseudoplastic) and thixotropic hysteresis.',
    governingStandards: ['USP <911> / <912>', 'EP 2.2.10', 'ASTM D2196 / D2983', 'ISO 2555'],
    keyApplications: [
      {
        sectorAr: 'الصناعات الدوائية والتجميلية (Pharma & Cosmetics)',
        sectorEn: 'Syrups, Ophthalmic Gels & Creams',
        icon: '🧴',
        titleAr: 'ضبط قوام الشرابات والمستحلبات والكريمات وقطرات العين',
        titleEn: 'Rheology of Suspensions, Topical Creams & Ophthalmic Gels',
        descriptionAr:
          'التحقق من اللزوجة ونقطة الإذعان (Yield Stress) لمنع ترسب المعلقات الدوائية وضمان سهولة عصر المراهم وثبات المستحلبات.',
        descriptionEn:
          'Controlling viscosity and yield stress to prevent API sedimentation in suspensions and ensure spreadability of creams and gels.',
        standardCode: 'USP <912> / EP 2.2.10',
      },
      {
        sectorAr: 'البتروكيماويات وزيوت التزليق (Petrochemical & Lubricants)',
        sectorEn: 'Lubricants, Greases & Crude Oils',
        icon: '🛢️',
        titleAr: 'قياس اللزوجة الظاهرية والباردة للزيوت والشحوم (ASTM D2983)',
        titleEn: 'Low-Temperature Brookfield Viscosity of Gear Oils & ATF',
        descriptionAr:
          'تقييم لزوجة زيوت نواقل الحركة والتروس والنفط الخام عند درجات حرارة منخفضة حتى −40 °C وفق معايير SAE/ASTM.',
        descriptionEn:
          'Measuring apparent low-temperature Brookfield viscosity of automotive gear oils, ATFs, and polymer-modified bitumens.',
        standardCode: 'ASTM D2983 / ASTM D4402',
      },
      {
        sectorAr: 'الصناعات الغذائية والمشروبات (Food & Beverages)',
        sectorEn: 'Sauces, Dairy, Honey & Chocolate',
        icon: '🍯',
        titleAr: 'مراقبة انسيابية الصلصات والألبان والشوكولا الذائبة',
        titleEn: 'Chocolate Casson Yield, Sauce Consistency & Dairy Texture',
        descriptionAr:
          'قياس لزوجة الشوكولا السائلة (نموذج Casson)، الكاتشب، الزبادي، والعسل لضمان ثبات الضخ وجودة الإحساس الفموي.',
        descriptionEn:
          'Quantifying melt viscosity of cocoa/chocolate, yogurt shear recovery, and pumpability of sauces and syrups.',
        standardCode: 'ISO 2555 / IOCCC 46',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق اللزوجة المقاس', labelEn: 'Viscosity Range', valueAr: '1 – 8,000,000 mPa·s (cP) حسب المغزل', valueEn: '1 – 8×10⁶ mPa·s' },
      { labelAr: 'التحكم الحراري', labelEn: 'Temperature Control', valueAr: 'حمام مائي / وحدة بيلتيير ±0.05 °C', valueEn: '±0.05 °C Peltier/Bath' },
      { labelAr: 'دقة العزم', labelEn: 'Torque Accuracy', valueAr: '±1.0% من المدى الكامل • تكرارية ±0.2%', valueEn: '±1.0% FS Accuracy' },
      { labelAr: 'مغازل القياس', labelEn: 'Spindle Geometry', valueAr: 'مغازل LV/RV/HA، مخروط-لوح Cone/Plate و ULA', valueEn: 'LV/RV Spindles & Cone/Plate' },
    ],
  },

  generic_particle_size: {
    preciseDefinitionAr:
      'جهاز تحليل حجم الجسيمات بحيود الليزر (Laser Diffraction Particle Size Analyzer) هو أداة قياس بصرية تقيس التوزيع الحجمي الكامل للجسيمات من النانومتر إلى المليمتر (0.01–3,500 µm) عبر تحليل أنماط تشتت ضوء الليزر بزاويا متعددة.',
    preciseDefinitionEn:
      'A Laser Diffraction Particle Size Analyzer measures full volume-weighted particle size distributions from 0.01 to 3,500 µm by capturing multi-angle scattered light intensity patterns across wet liquid or dry powder dispersions.',
    physicochemicalPrincipleAr:
      'تنثر الجسيمات الكبيرة الضوء بزاويا ضيقة وشدة عالية، بينما تنثر الجسيمات الدقيقة الضوء بزاويا واسعة وشدة أضعف؛ وتُطبق نظريتا مي (Mie) أو فراونهوفر (Fraunhofer) لحل توزيع الأقطار المكافئة D10 و D50 و D90.',
    physicochemicalPrincipleEn:
      'Large particles scatter laser photons at narrow forward angles while sub-micron particles scatter broadly at high angles. Dual-wavelength Mie/Fraunhofer optical deconvolution yields volume-based percentiles (Dv10, Dv50, Dv90).',
    governingStandards: ['USP <429>', 'ISO 13320', 'ASTM B822', 'EP 2.9.31'],
    keyApplications: [
      {
        sectorAr: 'المواد الفعالة والبخاخات الدوائية (Pharma APIs & Inhalers)',
        sectorEn: 'Micronized APIs, Inhalers & Suspensions',
        icon: '💊',
        titleAr: 'ضبط Dv10 / Dv50 / Dv90 لطحن المادة الفعالة وبخاخات الربو',
        titleEn: 'API Milling QC & Respirable Fraction (< 5 µm) Screening',
        descriptionAr:
          'مراقبة دقة طحن المواد الفعالة ضعيفة الذوبان (BCS II) ومساحيق الاستنشاق الجافة لضمان الوصول للرئتين والتوافر الحيوي.',
        descriptionEn:
          'Monitoring micronization consistency of poorly soluble APIs and aerosolized inhalation formulations per USP <429>.',
        standardCode: 'USP <429> / ISO 13320',
      },
      {
        sectorAr: 'البتروكيماويات والمحفزات والإسمنت (Petrochemical & Materials)',
        sectorEn: 'Catalysts, Emulsions & Industrial Powders',
        icon: '🏭',
        titleAr: 'تحليل حجم محفزات التكسير الحفزي (FCC) ومستحلبات البوليمر',
        titleEn: 'FCC Catalyst Sizing, Carbon Black & Asphalt Emulsions',
        descriptionAr:
          'تحديد التوزيع الحجمي لحبيبات محفزات التصفية، الصبغات الصناعية، اللدائن الدقيقة ومستحلبات البيتومين.',
        descriptionEn:
          'Evaluating fluid catalytic cracking (FCC) catalysts, polymer latices, industrial coatings, and bitumen droplet emulsions.',
        standardCode: 'ISO 13320 / ASTM B822',
      },
      {
        sectorAr: 'الصناعات الغذائية والتربة البيئية (Food & Environmental)',
        sectorEn: 'Food Powders & Soil/Sediment PSD',
        icon: '🌱',
        titleAr: 'نعومة الكاكاو والدقيق والحليب المجفف ورواسب التربة والمياه',
        titleEn: 'Chocolate/Flour Milling & Soil Silt-Clay Characterization',
        descriptionAr:
          'ضمان نعومة عجينة الشوكولا (< 25 µm) والدقيق والحليب المجفف، وتصنيف نسب الطين والغرين والرمل في التربة البيئية.',
        descriptionEn:
          'Controlling chocolate grittiness (< 25 µm), spray-dried dairy powders, and environmental clay-silt-sand sediment textures.',
        standardCode: 'ISO 13320 / ASTM D4464',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى الحجمي', labelEn: 'Dynamic Size Range', valueAr: '0.01 – 3,500 µm (من 10 نانومتر إلى 3.5 مم)', valueEn: '0.01 – 3,500 µm' },
      { labelAr: 'مصادر الليزر', labelEn: 'Optical System', valueAr: 'ليزر أحمر He-Ne 633 nm + مصدر أزرق 405–470 nm', valueEn: 'Dual Red 633 nm + Blue LED' },
      { labelAr: 'وحدات التشتيت', labelEn: 'Dispersion Modules', valueAr: 'تشتيت رطب بالموجات فوق الصوتية + فينتوري جاف', valueEn: 'Wet Sonicator & Dry Venturi' },
      { labelAr: 'الدقة والتكرارية', labelEn: 'Dv50 Precision', valueAr: 'دقة وتكرارية أفضل من ±0.5 – 1.0% وفق ISO 13320', valueEn: '< 1.0% RSD on Dv50' },
    ],
  },

  generic_disintegration: {
    preciseDefinitionAr:
      'جهاز اختبار تفكك الأقراص والكبسولات (Pharmaceutical Disintegration Tester) هو جهاز ترددي ميكانيكي يحدد الزمن اللازم لتفتت كامل جرعة دوائية صلبة إلى شظايا غير متماسكة داخل وسط سائل محكوم الحرارة عند 37.0 ± 2.0 °C.',
    preciseDefinitionEn:
      'The Pharmaceutical Disintegration Tester determines whether oral tablets and capsules disintegrate completely within prescribed monograph times when reciprocated vertically (29–32 cycles/min) in an immersion medium at 37.0 ± 2.0 °C.',
    physicochemicalPrincipleAr:
      'ترتفع وتنخفض سلة السداسي أنابيب المزودة بشبكة سلكية مقاس #10 mesh بشوط عمودي ثابت (53–57 mm) محدثة إجهاداً هيدروديناميكياً متكرراً يكسر الروابط البينية للقرص أو غلاف الجيلاتين.',
    physicochemicalPrincipleEn:
      'Reciprocates a standardized 6-tube basket-rack assembly fitted with 10-mesh stainless wire cloth over a 53–57 mm vertical stroke at 29–32 cycles/min inside an isothermal 37 °C immersion beaker until no palpable firm core remains.',
    governingStandards: ['USP <701>', 'EP 2.9.1', 'JP 6.09'],
    keyApplications: [
      {
        sectorAr: 'المضغوطات الفورية والمغلفة (Immediate-Release Tablets)',
        sectorEn: 'Uncoated & Film-Coated Tablet QC',
        icon: '💊',
        titleAr: 'التحقق من زمن التفكك خلال 15–30 دقيقة (USP <701>)',
        titleEn: 'Rapid 15–30 Min Compendial Disintegration Verification',
        descriptionAr:
          'اختبار تحرير التشغيلات الصيدلانية للأقراص غير المغلفة (≤ 15 دقيقة) والمغلفة بالفيلم (≤ 30 دقيقة) وكبسولات الجيلاتين.',
        descriptionEn:
          'Mandatory lot-release check confirming uncoated tablets disintegrate in ≤ 15 min (EP) and film-coated/capsules within monograph limits.',
        standardCode: 'USP <701> / EP 2.9.1',
      },
      {
        sectorAr: 'الأقراص المغلفة معوياً (Gastro-Resistant / Enteric)',
        sectorEn: 'Enteric-Coated Delayed Disintegration',
        icon: '🛡️',
        titleAr: 'اختبار المرحلتين: مقاومة 0.1 N HCl والتفكك في pH 6.8',
        titleEn: '2-Stage Acid Resistance (1–2 h) & pH 6.8 Buffer Test',
        descriptionAr:
          'ضمان بقاء القرص المعوي سليماً بلا تشقق في حمض المعدة 0.1 N HCl لمدة ساعة إلى ساعتين ثم تفككه التام في الأمعاء (pH 6.8).',
        descriptionEn:
          'Ensuring zero rupture in simulated gastric acid (0.1 N HCl) for 60–120 min, followed by complete disintegration within 60 min in pH 6.8 buffer.',
        standardCode: 'USP <701> Enteric / EP 2.9.1',
      },
      {
        sectorAr: 'الأقراص الفوارة والشدقية (Effervescent & Buccal)',
        sectorEn: 'Effervescent & Orodispersible Tablets',
        icon: '🫧',
        titleAr: 'زمن تشتت الأقراص سريعة الذوبان والفوارة',
        titleEn: 'Orodispersible (< 3 min) & Effervescent Dispersion Timing',
        descriptionAr:
          'تقييم كفاءة المواد المفككة الفائقة (Superdisintegrants) في الأقراص الفموية سريعة التفتت (< 3 دقائق وفق دستور الأدوية الأوروبي).',
        descriptionEn:
          'Qualifying superdisintegrant performance in orodispersible tablets (< 3 min per Ph. Eur.) and sublingual dosage forms.',
        standardCode: 'EP 2.9.1 / USP <701>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'تردد الشوط العمودي', labelEn: 'Basket Stroke Cadence', valueAr: '29 – 32 دورة/دقيقة • شوط 53 – 57 mm', valueEn: '29–32 cycles/min (55±2 mm)' },
      { labelAr: 'حرارة حوض الغمر', labelEn: 'Immersion Temperature', valueAr: '37.0 ± 0.5 °C (حد الدستور ±2.0 °C)', valueEn: '37.0 ± 0.5 °C' },
      { labelAr: 'مقاس الشبكة السفلية', labelEn: 'Mesh Aperture Size', valueAr: 'شبكة ستانلس ستيل مقاس 10-Mesh (1.8–2.2 mm)', valueEn: '10-Mesh (2.0 mm Aperture)' },
      { labelAr: 'الكشف الآلي للنهاية', labelEn: 'Automated Detection', valueAr: 'مؤقت مستقل لكل سلة + استشعار سقوط القرص المغناطيسي', valueEn: 'Per-Station Endpoint Sensors' },
    ],
  },

  generic_friability: {
    preciseDefinitionAr:
      'جهاز اختبار هشاشة الأقراص (Tablet Friability & Abrasion Tester) هو أسطوانة أكريليك شفافة معيارية مزودة بحاجز منحنٍ (Roche Drum) لقياس فقدان الوزن الناتج عن التآكل والصدم الميكانيكي للأقراص غير المغلفة.',
    preciseDefinitionEn:
      'The Tablet Friability Tester uses standardized baffled cast-acrylic Roche drums rotating at 25 ± 1 rpm to quantify the mechanical abrasion, chipping, and weight-loss percentage of uncoated compressed tablets during handling and transport.',
    physicochemicalPrincipleAr:
      'عند دوران الأسطوانة بسرعة 25 دورة/دقيقة لـ 100 دورة (4 دقائق)، ترفع الشفرة المنحنية الأقراص وتسقطها مسافة ~156 mm في كل دورة، مما يحاكي قوى الاحتكاك والسقوط المتكرر؛ ويُشترط دستورياً ألا يتجاوز الفقدان الوزني 1.0%.',
    physicochemicalPrincipleEn:
      'Rotating at 25 ± 1 rpm for 100 revolutions (4 minutes), an internal curved scoop elevates tablets and drops them ~156 mm per rotation, applying standardized impact and surface attrition. Pharmacopeial acceptance typically limits total mass loss to ≤ 1.0%.',
    governingStandards: ['USP <1216>', 'EP 2.9.7', 'JP 14'],
    keyApplications: [
      {
        sectorAr: 'تحرير الأقراص غير المغلفة (Uncoated Tablets IPC)',
        sectorEn: 'Compressed Tablet Friability Qualification',
        icon: '💊',
        titleAr: 'التحقق من حد الهشاشة الدستوري (≤ 1.0% فقدان وزن)',
        titleEn: 'USP <1216> 100-Revolution ≤ 1.0% Weight-Loss Acceptance',
        descriptionAr:
          'تحديد مقاومة الأقراص للتقشر وتكسر الحواف أثناء النقل الآلي، العدّ والتعبئة في خطوط التغليف، مع رفض أي قرص متشقق.',
        descriptionEn:
          'Confirming compressed tablets exhibit ≤ 1.0% mass loss and zero cracked, cleaved, or broken tablets after 100 drops.',
        standardCode: 'USP <1216> / EP 2.9.7',
      },
      {
        sectorAr: 'تحضير أنوية الأقراص للتغليف (Pre-Coating Core Check)',
        sectorEn: 'Pre-Coating Core Attrition Testing',
        icon: '🛡️',
        titleAr: 'حماية الأنوية من التآكل داخل مقالي التغليف الدوارة',
        titleEn: 'Preventing Edge Chipping & Dusting Inside Coating Pans',
        descriptionAr:
          'اختبار متانة حواف الأقراص (خاصة الأقراص المحدبة أو ذات الحز) قبل إخضاعها للتدحرج المستمر أثناء رش الغلاف السكري أو الفيلم.',
        descriptionEn:
          'Ensuring bevel-edged and scored tablet cores resist edge erosion and twinning inside rotating film-coating pans.',
        standardCode: 'EP 2.9.7 / cGMP IPC',
      },
      {
        sectorAr: 'تحسين خليط التحبيب والمزج (Formulation Optimization)',
        sectorEn: 'Granulation & Binder Efficiency Validation',
        icon: '⚗️',
        titleAr: 'كشف ظاهرة التقبع (Capping) وضعف الترابط البيني للحبيبات',
        titleEn: 'Screening Over-Lubrication, Moisture & Capping Tendencies',
        descriptionAr:
          'الكشف المبكر عن زيادة نسبة ستيرات المغنيسيوم أو جفاف الحبيبات المفرط الذي يجعل الأقراص هشة وتتقشر رغم ارتفاع قساوتها.',
        descriptionEn:
          'Detecting lubricant over-mixing or over-dried granules that suffer surface capping despite acceptable diametral hardness.',
        standardCode: 'USP <1216> / ICH Q8',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'أبعاد الأسطوانة المعيارية', labelEn: 'Drum Dimensions', valueAr: 'قطر داخلي 283–291 mm • عرض 36–40 mm', valueEn: '287 mm ID × 38 mm Depth' },
      { labelAr: 'سرعة الدوران والدقائق', labelEn: 'Rotation Speed', valueAr: '25 ± 1 RPM • عداد رقمي لـ 100 دورة (4 دقائق)', valueEn: '25 ± 1 rpm (100 Revs)' },
      { labelAr: 'إمالة الأسطوانة للأقراص الكبيرة', labelEn: '10° Tilt Support', valueAr: 'زاوية 10° عند تعثر الأقراص > 650 mg وفق USP', valueEn: '10° Tilt Angle Option' },
      { labelAr: 'عينة الفحص القياسية', labelEn: 'Sample Mass Requirement', valueAr: '≥ 6.5 g (أو 10 أقراص إذا فاق وزن القرص 650 mg)', valueEn: '≥ 6.5 g or 10 Units' },
    ],
  },

  generic_density_refractometer: {
    preciseDefinitionAr:
      'المنظومة المدمجة لمقياس الكثافة الرقمي والانكسار الضوئي (Digital Density Meter & Refractometer) تجمع بين أنبوب U الزجاجي المتذبذب لقياس الكثافة بدقة 0.0001 g/cm³ ومنشور الياقوت لقياس قرينة الانكسار nD والـ °Brix.',
    preciseDefinitionEn:
      'An integrated Oscillating U-Tube Digital Density Meter & Critical-Angle Sapphire Refractometer providing simultaneous specific gravity (0.0001 g/cm³) and refractive index (nD / °Brix) characterization within 2 mL liquid samples.',
    physicochemicalPrincipleAr:
      'في مقياس الكثافة يتغير تردد الرنين الطبيعي لأنبوب البوروسيليكات المملوء بالعينة عكسياً مع كتلتها الحجمية (ρ = A·τ² − B)؛ أما مقياس الانكسار فيحدد زاوية الانعكاس الكلي الحرجة لشعاع LED 589.3 nm عند السطح الفاصل بين العينة ومنشور الياقوت.',
    physicochemicalPrincipleEn:
      'Density derives from the harmonic oscillation period τ of a filled borosilicate U-tube (ρ = A·τ² − B), while refractometry measures the critical angle of total internal reflection at 589.3 nm across a temperature-controlled sapphire prism.',
    governingStandards: ['USP <841> / <831>', 'EP 2.2.5 / 2.2.6', 'ASTM D4052 / D1218', 'ICUMSA / AOAC'],
    keyApplications: [
      {
        sectorAr: 'المواد الأولية والشرابات الدوائية (Pharma Liquids & APIs)',
        sectorEn: 'Pharma Specific Gravity & Refractive Identity',
        icon: '💊',
        titleAr: 'هوية المذيبات، الغليسيرين، والزيوت والشرابات (USP <841>/<831>)',
        titleEn: 'Compendial Identity & Concentration of Syrups, Glycols & Oils',
        descriptionAr:
          'التحقق السريع من نقاوة الغليسيرين والإيثانول والبروبيلين غليكول وتركيز السكروز في الشرابات ومحاليل الحقن.',
        descriptionEn:
          'Rapid lot identification and purity verification of pharmaceutical excipients, glycerin, alcohols, and IV infusion concentrates.',
        standardCode: 'USP <841> & <831> / EP',
      },
      {
        sectorAr: 'البتروكيماويات والوقود (Petrochemical & Fuels)',
        sectorEn: 'API Gravity & Fuel Density Control',
        icon: '🛢️',
        titleAr: 'الكثافة النوعية ومؤشر API للنفط والديزل والبنزين (ASTM D4052)',
        titleEn: 'ASTM D4052 Petroleum Density, °API Gravity & Aromatics Check',
        descriptionAr:
          'قياس كثافة الديزل ووقود الطائرات ومذيبات التكرير ومقارنتها بقرينة الانكسار لتقدير المحتوى العطري ومزج الوقود.',
        descriptionEn:
          'Custody transfer density and °API gravity of crude fractions, jet fuels, and lubricants alongside ASTM D1218 refractive index.',
        standardCode: 'ASTM D4052 / ASTM D1218',
      },
      {
        sectorAr: 'الصناعات الغذائية والعصائر (Food & Beverage)',
        sectorEn: '°Brix, Honey Moisture & Edible Oils',
        icon: '🍯',
        titleAr: 'درجة السكر (°Brix)، رطوبة العسل ونقاوة زيوت الطعام',
        titleEn: '°Brix Solids, Honey Moisture & Olive/Vegetable Oil Purity',
        descriptionAr:
          'قياس تركيز المواد الصلبة الذائبة °Brix في العصائر والمربيات والمشروبات، ونسبة رطوبة العسل (Chataway Table) ومطابقة الزيوت.',
        descriptionEn:
          'Measuring °Brix in beverages and concentrates, honey moisture percentage, and refractive fatty-acid confirmation in edible oils.',
        standardCode: 'AOAC 932.14 / ISO 6320',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'دقة الكثافة (U-Tube)', labelEn: 'Density Precision', valueAr: '0.00001 – 0.0001 g/cm³ (0–3 g/cm³)', valueEn: '±0.0001 g/cm³' },
      { labelAr: 'نطاق ودقة الانكسار', labelEn: 'Refractive Index (nD)', valueAr: '1.30000 – 1.70000 (±0.00002 nD / 0–100 °Brix)', valueEn: '±0.00002 nD / °Brix' },
      { labelAr: 'ضبط الحرارة بيلتيير', labelEn: 'Peltier Temperature Control', valueAr: '15 – 40 °C (دقة ±0.02 °C عند 20.0 / 25.0 °C)', valueEn: '±0.02 °C Internal Peltier' },
      { labelAr: 'التصحيح التلقائي للزوجة', labelEn: 'Viscosity Compensation', valueAr: 'تصحيح أوتوماتيكي للتخميد في العينات عالية اللزوجة', valueEn: 'Full U-Tube Viscosity Comp.' },
    ],
  },

  generic_melting_point: {
    preciseDefinitionAr:
      'جهاز قياس نقطة الانصهار والغليان الآلي (Automatic Video Capillary Melting Point Apparatus) يحدد بدقة حرارة بدء ونهاية الانصهار للمواد البلورية في أنابيب شعرية عبر تتبع النفاذية الضوئية وكاميرا CMOS الرقمية.',
    preciseDefinitionEn:
      'The Automatic Video Melting Point Apparatus determines capillary onset and clear-point melting temperatures (up to 400 °C) using synchronized optical transmittance photometry and high-resolution CMOS video recording.',
    physicochemicalPrincipleAr:
      'تُرفع حرارة الكتلة الفضية/النحاسية بمعدل خطي منضبط (0.5–1.0 °C/min قرب نقطة التحول)؛ يراقب الحساس الضوئي تحول المسحوق المعتم داخل الأنبوب الشعري إلى مصهور شفاف متجانس مسجلاً نطاق الانصهار الذي يضيق مع ارتفاع النقاوة.',
    physicochemicalPrincipleEn:
      'Ramps a low-thermal-mass oven block linearly (typically 1.0 °C/min through the transition window) while tracking optical light transmittance and pixel-contrast shift as opaque crystals liquefy into an isotropic clear melt.',
    governingStandards: ['USP <741>', 'EP 2.2.14', 'OECD TG 102', 'ASTM D127'],
    keyApplications: [
      {
        sectorAr: 'هوية ونقاوة المواد الدوائية (Pharma Identity & Purity)',
        sectorEn: 'API Identity & Melting Range Purity',
        icon: '💊',
        titleAr: 'التحقق الدستوري من هوية المادة الفعالة وكشف الشوائب (USP <741>)',
        titleEn: 'Compendial Melting Range Identity & Eutectic Depression Check',
        descriptionAr:
          'تحديد مدى انصهار المادة الفعالة بدقة 0.1 °C؛ أي انخفاض أو اتساع في النطاق يكشف فوراً عن شوائب تخليقية أو تعدد أشكال بلوري.',
        descriptionEn:
          'Verifying Class I/II API melting ranges within ±0.2 °C; broadened or depressed ranges rapidly expose chemical impurities or wrong polymorphs.',
        standardCode: 'USP <741> / EP 2.2.14',
      },
      {
        sectorAr: 'البتروكيماويات والشموع والبوليمرات (Petrochemical & Waxes)',
        sectorEn: 'Paraffin Waxes, Resins & Synthesis Intermediates',
        icon: '🕯️',
        titleAr: 'درجة انصهار شموع البارافين والراتنجات والمواد الوسيطة',
        titleEn: 'Slip/Clear Melting Point of Waxes, Polymers & Petrochemical Solids',
        descriptionAr:
          'توصيف درجة انزلاق وانصهار الشموع البترولية واللدائن والمركبات العطرية الصلبة لتصنيف درجات التسويق الصناعي.',
        descriptionEn:
          'Measuring melting and slip points of refined paraffin waxes, polymer additives, and synthetic organic intermediates.',
        standardCode: 'ASTM D127 / OECD TG 102',
      },
      {
        sectorAr: 'الكيمياء التخليقية والأكاديمية (Organic Synthesis QC)',
        sectorEn: 'Synthetic Crystallization & Co-Crystals',
        icon: '⚗️',
        titleAr: 'متابعة نقاوة إعادة التبلور وتأكيد درجة الانصهار المختلطة',
        titleEn: 'Recrystallization Purity & Mixed Melting Point Confirmation',
        descriptionAr:
          'تقييم نجاح خطوات التبلور أثناء التخليق الكيميائي وتسجيل الفيديو للتحقق من التحلل الحراري أو التسامي وفق GLP.',
        descriptionEn:
          'Documenting video-recorded melt curves for synthetic purity, decomposition onset, and audit-ready GLP verification.',
        standardCode: 'Ph. Eur. 2.2.14 / GLP',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى الحراري', labelEn: 'Temperature Range', valueAr: 'درجة الغرفة حتى 400.0 °C (بدقة عرض 0.1 °C)', valueEn: 'Ambient to 400.0 °C' },
      { labelAr: 'سرعة التسخين الدستورية', labelEn: 'Heating Ramp Rates', valueAr: '0.1 – 20.0 °C/min (معايرة USP عند 1.0 °C/min)', valueEn: '0.1 – 20.0 °C/min' },
      { labelAr: 'قنوات القياس المتزامنة', labelEn: 'Simultaneous Capillaries', valueAr: '3 – 6 أنابيب شعرية بقطر داخلي 1.0 mm معاً', valueEn: '3–6 Parallel Capillaries' },
      { labelAr: 'دقة المعايرة الحرارية', labelEn: 'Calibration Accuracy', valueAr: '±0.2 °C (معايرة بـ Vanillin, Phenacetin, Caffeine)', valueEn: '±0.2 °C (USP/LGC Stds)' },
    ],
  },

  generic_analytical_balance: {
    preciseDefinitionAr:
      'الميزان التحليلي الإلكتروني (Electronic Analytical Balance - 0.1 mg / 0.01 mg) هو أداة الوزن الكمية الأساسية في جميع مختبرات الجودة، يعتمد على استرجاع القوة الكهرومغناطيسية (EMFC) داخل حجرة زجاجية عازلة للتيارات الهوائية.',
    preciseDefinitionEn:
      'The Electronic Analytical Balance (0.1 mg / 0.01 mg readability) is the foundational mass-metrology instrument in QC laboratories, utilizing Electromagnetic Force Compensation (EMFC) inside a draft-shielded weighing chamber.',
    physicochemicalPrincipleAr:
      'تُولد قوة الجاذبية لعينة الكتلة انحرافاً مجهرياً في ذراع الرافعة، فتمرر دارة تغذية راجعة بصرية تياراً كهربائياً دقيقاً في ملف مغمور بحقل مغناطيسي دائم لاستعادة نقطة الصفر، ويتناسب التيار طردياً مع الكتلة.',
    physicochemicalPrincipleEn:
      'Sample gravitational force displaces an optical position sensor; a high-speed PID feedback loop adjusts current through an EMFC coil suspended in a permanent magnet to restore null equilibrium, measuring mass strictly proportional to compensating current.',
    governingStandards: ['USP <41> / <1251>', 'EP 2.1.7', 'OIML R76 Class I', 'ISO/IEC 17025'],
    keyApplications: [
      {
        sectorAr: 'الرقابة الصيدلانية (Pharma Standards & Assay)',
        sectorEn: 'Primary Reference Standards & Assays',
        icon: '💊',
        titleAr: 'وزن المواد القياسية المرجعية وعينات العيار الدوائي (USP <41>)',
        titleEn: 'Weighing USP Reference Standards Above Minimum Weight (Mmin)',
        descriptionAr:
          'وزن كميات المعايرة الأولية وعينات الاختبار فوق حد الوزن الأدنى المعتمد لضمان خطأ وزني نسبي لا يتجاوز 0.10%.',
        descriptionEn:
          'Weighing API standards and monograph assay aliquots strictly above validated Mmin so weighing uncertainty remains ≤ 0.10% (2s/m).',
        standardCode: 'USP <41> / EP 2.1.7',
      },
      {
        sectorAr: 'المختبرات الكيميائية والبيئية والغذائية (General QC Prep)',
        sectorEn: 'Volumetric Solutions & Environmental Gravimetry',
        icon: '⚖️',
        titleAr: 'تحضير المحاليل العيارية ووزن رواسب المياه والألياف الغذائية',
        titleEn: 'Standard Molarity Preparation, TSS/TDS & Ash Gravimetry',
        descriptionAr:
          'تحضير المحاليل المرجعية بدقة 4–5 خانات عشرية ووزن فلاتر المواد العالقة الكلية (TSS) أو رماد الأغذية والبتروكيماويات.',
        descriptionEn:
          'Preparing traceable standard solutions for HPLC/ICP/titration and weighing crucible residues, TSS filters, and food ash.',
        standardCode: 'ASTM E898 / EPA 160.2',
      },
      {
        sectorAr: 'تطبيقات المعايرة والتوثيق المخبري (GLP/LIMS Audit)',
        sectorEn: 'Electronic Audit Trail Weighing',
        icon: '📋',
        titleAr: 'نقل الأوزان آلياً لنظام LIMS ومنع أخطاء النسخ اليدوي',
        titleEn: 'Direct 21 CFR Part 11 Electronic Mass Transfer',
        descriptionAr:
          'إصدار شريط وزن موثق بالوقت والتاريخ ورقم المعايرة الداخلي (FACT/isoCAL) وربطه مباشرة بسجل العينة الإلكتروني.',
        descriptionEn:
          'Automated real-time transmission of stable net/tare weights with internal-adjustment logs directly into LIMS/CDS.',
        standardCode: '21 CFR Part 11 / USP <1251>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الدقة والقدرة التحليلية', labelEn: 'Readability & Capacity', valueAr: '0.1 mg (0.0001 g) أو 0.01 mg • سعة 120–320 g', valueEn: '0.1 mg / 0.01 mg up to 320 g' },
      { labelAr: 'تكرارية الوزن (s)', labelEn: 'Repeatability (SD)', valueAr: '0.08 – 0.1 mg (تحدد الوزن الأدنى ~160–200 mg)', valueEn: '0.08 – 0.1 mg' },
      { labelAr: 'المعايرة الحرارية الذاتية', labelEn: 'Internal Adjustment', valueAr: 'كتلة داخلية آلية تستجيب لتغير الحرارة والزمن', valueEn: 'Motorized Temp-Triggered Cal' },
      { labelAr: 'التحكم بالمناخ', labelEn: 'Environmental Spec', valueAr: 'طاولة رخام معزولة الاهتزاز + تأريض استاتيكي', valueEn: 'Anti-Vibration Marble + Ionizer' },
    ],
  },

  generic_micro_balance: {
    preciseDefinitionAr:
      'الميزان الميكروي وفائق الدقة (Ultra-Micro / Micro Balance - 0.1 µg / 1 µg) هو أعلى فئات الموازين المختبرية حساسية، مصمم لوزن الكتل دون المليغرام بدقة تصل إلى جزء من عشرة ملايين من الغرام داخل حجرة أسطوانية مزدوجة.',
    preciseDefinitionEn:
      'An Ultra-Micro / Micro Balance (0.1 µg / 1 µg readability) represents the highest tier of laboratory mass metrology, engineered with a dual-wall cylindrical draft shield and active ionizer to weigh sub-milligram quantities down to 0.0000001 g.',
    physicochemicalPrincipleAr:
      'يعتمد على خلية EMFC فائقة الصغر معزولة حرارياً ومزودة بدرع هوائي مزدوج الجدران يبدد تيارات الحمل الحراري، وإلكترونيات تعوض أقل تذبذب كهرومغناطيسي لإتاحة أوزان صافية آمنة بدءاً من بضعة مليغرامات.',
    physicochemicalPrincipleEn:
      'An ultra-low-mass EMFC monolith enclosed in concentric motorized cylindrical shields prevents thermal convection eddies, enabling compliant minimum weights (Mmin) as low as 0.2–2.0 mg per USP <41>.',
    governingStandards: ['USP <41> / <1251>', 'EPA 40 CFR Part 50 (PM2.5)', 'OIML R76 Class I'],
    keyApplications: [
      {
        sectorAr: 'المواد الفعالة عالية السمية والمرجعية النادرة (Potent APIs)',
        sectorEn: 'Micro-Weighing Rare USP Reference Standards',
        icon: '💊',
        titleAr: 'تحضير معايير الأدوية باهظة الثمن بكميات 1–5 mg',
        titleEn: 'Micro-Aliquot Preparation of Potent & High-Cost Standards',
        descriptionAr:
          'خفض استهلاك المواد المرجعية النادرة والمواد السامة للخلايا بأكثر من 80% عبر التوزين الآمن حتى 1–2 mg بامتثال تام لـ USP <41>.',
        descriptionEn:
          'Slashing expensive USP reference standard and HPAPI consumption by 80% via validated 1–2 mg direct weighings.',
        standardCode: 'USP <41> Minimum Weight',
      },
      {
        sectorAr: 'مراقبة تلوث الهواء البيئي (EPA PM2.5 / PM10)',
        sectorEn: 'Ambient Particulate Filter Gravimetry',
        icon: '🌫️',
        titleAr: 'وزن فلاتر الجسيمات الدقيقة العالقة في الهواء (PTFE Filters)',
        titleEn: 'Gravimetric Quantification of PM2.5 / PM10 Air Filters',
        descriptionAr:
          'قياس الفارق الوزني الدقيق (بالميكروغرام) لفلاتر PTFE مقاس 47 mm قبل وبعد سحب عينات الهواء البيئي.',
        descriptionEn:
          'Quantifying microgram-level particulate mass collected on 47 mm PTFE/quartz air filters inside climate-controlled chambers.',
        standardCode: 'EPA 40 CFR Part 50 / EN 12341',
      },
      {
        sectorAr: 'التحليل العنصري CHNS والدعامات البيولوجية (Elemental & Stents)',
        sectorEn: 'CHN Capsules, Filters & Medical Micro-Coatings',
        icon: '🧬',
        titleAr: 'توزين كبسولات القصدير للتحليل العنصري وطلاء الدعامات القلبية',
        titleEn: 'Elemental Tin-Capsule Weighing & Stent Polymer Coating Mass',
        descriptionAr:
          'قياس وزن عينات 0.5–2 mg داخل كبسولات القصدير لأجهزة CHNS/Dumas، أو قياس كتلة الطلاء الدوائي على الدعامات التاجية.',
        descriptionEn:
          'Weighing 0.5–2 mg organic aliquots in tin capsules and verifying sub-milligram drug-eluting stent polymer coatings.',
        standardCode: 'ISO 17025 / USP <1251>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الدقة التحليلية', labelEn: 'Readability', valueAr: '0.1 µg (Ultra-Micro) / 1 µg (Micro)', valueEn: '0.1 µg / 1 µg' },
      { labelAr: 'الوزن الأدنى الدستوري', labelEn: 'USP <41> Min Weight', valueAr: '0.3 – 2.0 mg (توفير كبير بالمعايير)', valueEn: '0.3 – 2.0 mg Mmin' },
      { labelAr: 'التحييد الاستاتيكي المدمج', labelEn: 'Static Elimination', valueAr: 'مؤيّن U-ionizer ثنائي القطب مدمج بفتحة التوزين', valueEn: 'Integrated Bipolar Ionizer' },
      { labelAr: 'زمن الاستقرار', labelEn: 'Stabilization Time', valueAr: '3.5 – 8.0 ثانية تحت شروط غرفة متوازنة', valueEn: '3.5 – 8.0 s' },
    ],
  },

  generic_precision_top_loading_balance: {
    preciseDefinitionAr:
      'ميزان الدقة العلوية ذو السعة العالية (Precision Top-Loading Balance - 1 mg / 10 mg up to 6.2 kg) يجمع بين سعة التحميل الكبيرة والسرعة الفائقة لتحضير المحاليل، الأوساط المنظمة، ووزن العبوات.',
    preciseDefinitionEn:
      'A high-capacity Precision Top-Loading Balance (1 mg to 10 mg readability, up to 6,200 g capacity) built on rugged EMFC monobloc cells for preparing liters of mobile phases, dissolution media, and bulk QA samples.',
    physicochemicalPrincipleAr:
      'يعمل بخلية أحادية الكتلة Monobloc EMFC مقاومة للصدمات الجانبية والتحميل الزائد، مع كفة علوية واسعة من الفولاذ المقاوم للصدأ 316L وحماية ضد تسرب السوائل والغبار.',
    physicochemicalPrincipleEn:
      'Utilizes an overload-protected monobloc Electromagnetic Force Compensation load cell beneath an open or draft-ring stainless 316L weighing pan to stabilize high-mass loads in < 1.5 seconds.',
    governingStandards: ['OIML R76 Class II', 'USP <1251>', 'NIST Handbook 44'],
    keyApplications: [
      {
        sectorAr: 'تحضير المحاليل والأوساط (Buffer & Mobile Phase Prep)',
        sectorEn: 'Mobile Phase & Dissolution Media Prep',
        icon: '🧪',
        titleAr: 'وزن الأملاح والمذيبات لتحضير لترات من أوساط الانحلال والـ HPLC',
        titleEn: 'Bulk Buffer Salts & Gravimetric Solvent Mixing (1–5 L)',
        descriptionAr:
          'وزن أملاح الفوسفات والأسيتات ومذيبات HPLC بدقة 1–10 mg لتحضير 1–5 لتر وسط انحلال أو طور متحرك سريعاً.',
        descriptionEn:
          'Accurately weighing buffer salts and liters of aqueous/organic solvents for dissolution tanks and chromatographic mobile phases.',
        standardCode: 'USP <621> / <711>',
      },
      {
        sectorAr: 'التعبئة والوزن الكتلي (Packaging & Food/Petrochem)',
        sectorEn: 'Net Fill Check & Bulk Sample Compositing',
        icon: '📦',
        titleAr: 'مراقبة الوزن الصافي للعبوات وتجنيس عينات التربة والأغذية',
        titleEn: 'Finished Pack Net-Weight Audit & Soil/Food Sample Prep',
        descriptionAr:
          'التحقق من الوزن الكلي والصافي للقوارير والشرابات، وتوزين عينات التربة والأغذية الكبيرة (100–2000 g) قبل الاستخلاص أو الهضم.',
        descriptionEn:
          'Verifying net container fills in pharma/food packaging and compositing large soil, grain, or crude-oil sample vessels.',
        standardCode: 'NIST HB 133 / ISO 17025',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الدقة والسعة', labelEn: 'Readability & Max Load', valueAr: '1 mg – 10 mg • سعة قصوى حتى 6,200 g', valueEn: '1–10 mg up to 6,200 g' },
      { labelAr: 'زمن الاستقرار', labelEn: 'Settling Time', valueAr: '1.0 – 1.5 ثانية على كفة 316L واسعة', valueEn: '1.0 – 1.5 s' },
      { labelAr: 'الحماية الميكانيكية', labelEn: 'Overload Protection', valueAr: 'حماية IP54 ضد سكب السوائل والتحميل الزائد', valueEn: 'IP54 Spill & Overload Guard' },
      { labelAr: 'أنماط التحليل', labelEn: 'Built-In Workflows', valueAr: 'التحضير المئوي، عدّ القطع، التوزين التفاضلي', valueEn: 'Formulation %, Piece Counting' },
    ],
  },

  generic_moisture_analyzer_balance: {
    preciseDefinitionAr:
      'ميزان تحليل الرطوبة بمصباح الهالوجين (Halogen Moisture Analyzer - Thermogravimetric LOD) هو جهاز مدمج يجمع بين ميزان تحليلي دقيق وسخان هالوجين بالأشعة تحت الحمراء لقياس الفقد بالتجفيف (%LOD) والمواد الصلبة الجافة خلال دقائق.',
    preciseDefinitionEn:
      'The Halogen Moisture Analyzer combines an analytical weighing cell with a rapid ring-shaped halogen infrared radiator to determine thermogravimetric Loss on Drying (%LOD) and dry-solids percentage in 3–15 minutes.',
    physicochemicalPrincipleAr:
      'يسخّن مشع الهالوجين العينة بسرعة حتى حرارة مستهدفة (50–200 °C) ليتبخر الماء والمواد المتطايرة، بينما يتتبع الميزان لحظياً تناقص الكتلة Δm حتى بلوغ الثبات الوزني التلقائي (%LOD = [(m₀ − m_f)/m₀] × 100).',
    physicochemicalPrincipleEn:
      'A low-thermal-inertia halogen emitter rapidly heats the spread sample pan while the integrated EMFC balance continuously logs mass loss Δm until weight constancy is achieved, computing %Moisture or %Dry Content automatically.',
    governingStandards: ['USP <731> (Reference Correlation)', 'AOAC 925.10', 'ASTM D6980', 'ISO 665'],
    keyApplications: [
      {
        sectorAr: 'صناعة المضغوطات الدوائية (Pharma Granulation IPC)',
        sectorEn: 'Wet Granulation In-Process LOD Control',
        icon: '💊',
        titleAr: 'ضبط رطوبة الحبيبات أثناء التجفيف السريع قبل الكبس',
        titleEn: 'Rapid Fluid-Bed Granule Moisture Release (< 10 Min)',
        descriptionAr:
          'قياس رطوبة حبيبات التحبيب الرطب فوراً لاتخاذ قرار إيقاف المجفف دون انتظار 3–4 ساعات في فرن التجفيف التقليدي USP <731>.',
        descriptionEn:
          'Providing 5-minute in-process %LOD checks on fluid-bed granulations correlated against the 3-hour USP <731> reference oven.',
        standardCode: 'USP <731> Correlated IPC',
      },
      {
        sectorAr: 'الصناعات الغذائية (Food & Dairy Solids)',
        sectorEn: 'Grains, Dairy, Spices & Paste Dry Solids',
        icon: '🌾',
        titleAr: 'المواد الجافة والرطوبة في الحبوب والألبان والعجائن والبهارات',
        titleEn: 'Moisture & Total Dry Solids in Grains, Milk Powder & Tomato Paste',
        descriptionAr:
          'السيطرة على النشاط المائي والتخزين في الدقيق، البسكويت، مسحوق الحليب، اللحوم والصلصات لمنع التعفن.',
        descriptionEn:
          'Routine %Moisture and %Solids verification across flour, milk powder, cocoa, spices, and dairy spreads.',
        standardCode: 'AOAC / ISO Moisture Prep',
      },
      {
        sectorAr: 'البتروكيماويات والبلاستيك والبيئة (Polymers & Sludge)',
        sectorEn: 'Resin Pellets & Environmental Solids',
        icon: '🏭',
        titleAr: 'فحص رطوبة حبيبات البوليمر (PET/Nylon) والحمأة والتربة',
        titleEn: 'Polymer Resin Pellet Moisture & Sludge % Total Solids',
        descriptionAr:
          'كشف رطوبة اللدائن الهندسية قبل الحقن الحراري لتفادي التشقق، وتقدير المادة الجافة في رواسب محطات المعالجة.',
        descriptionEn:
          'Rapid screening of hygroscopic resin pellets before molding (ASTM D6980) and wastewater sludge dry solids.',
        standardCode: 'ASTM D6980 / EPA Solids',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'دقة الكتلة والرطوبة', labelEn: 'Mass & %MC Readability', valueAr: '0.1 mg / 0.001% MC (أو 1 mg / 0.01% MC)', valueEn: '0.1 mg / 0.001% MC' },
      { labelAr: 'نطاق حرارة الهالوجين', labelEn: 'Halogen Temp Range', valueAr: '40 – 230 °C (استجابة تسخين فورية < 30 ث)', valueEn: '40 – 230 °C' },
      { labelAr: 'برامج التسخين', labelEn: 'Drying Profiles', valueAr: 'قياسي، سريع، لطيف، ومتدرج (Step Drying)', valueEn: 'Standard, Rapid, Gentle, Step' },
      { labelAr: 'معيار الإيقاف الآلي', labelEn: 'Switch-Off Criteria', valueAr: 'معيار الثبات الآلي (1 mg / 50–140 s) أو زمني', valueEn: 'Auto Δm/Δt Switch-Off' },
    ],
  },

  generic_gravimetric_diluter: {
    preciseDefinitionAr:
      'جهاز التخفيف والتوزيع الوزني الآلي (Automated Gravimetric Diluter & Dispenser) يحسب كتلة العينة الموزونة لحظياً ويضخ آلياً الكتلة المضبوطة من المذيب أو المرق المعقم لتحقيق نسب تخفيف وزنية (w/w) أو مولارية خالية من أخطاء الحجم الحرارية.',
    preciseDefinitionEn:
      'The Automated Gravimetric Diluter & Dispenser weighs solid/liquid aliquots directly on an integrated analytical cell and automatically dispenses the exact gravimetric solvent mass required to achieve target dilution ratios or concentrations.',
    physicochemicalPrincipleAr:
      'بعكس التخفيف الحجمي المتأثر بالتمدد الحراري ولزوجة المذيب، تُقاس كل من العينة والمذيب على خلية وزن معايرة (M_total = M_sample × Dilution Factor)، مما يلغي الحاجة للدوراق العيارية ويخفض عدم اليقين.',
    physicochemicalPrincipleEn:
      'Eliminating volumetric thermal-expansion errors and meniscus parallax, an analytical EMFC sensor drives peristaltic or syringe pumps to dispense solvent mass until M_solvent = M_sample × (DF − 1), guaranteeing mass-traceable dilutions.',
    governingStandards: ['ISO 7218 (Micro Dilutions)', 'USP <1251> / <841>', 'FDA 21 CFR Part 11'],
    keyApplications: [
      {
        sectorAr: 'التحضير الصيدلاني لمعايير HPLC/ICP (Pharma Prep)',
        sectorEn: 'Automated Gravimetric Standard Preparation',
        icon: '💊',
        titleAr: 'تحضير المحاليل المرجعية والتركيز المحدد (mg/g) بدون دوراق حجمية',
        titleEn: 'Volumetric-Flask-Free HPLC/ICP Standard Dilution (w/w)',
        descriptionAr:
          'تحضير المحاليل القياسية عند تركيز مستهدف دقيق عبر حساب المذيب المضاف تلقائياً للكمية الموزونة فعلياً دون تكرار الوزن.',
        descriptionEn:
          'Preparing calibration standards at exact target concentrations by automatically matching solvent mass to any weighed aliquot.',
        standardCode: 'USP <1251> / ISO 17025',
      },
      {
        sectorAr: 'سلامة الأغذية والميكروبيولوجيا (Food & Microbial Prep)',
        sectorEn: 'Sterile 1:10 Food & Environmental Homogenate Dilution',
        icon: '🍏',
        titleAr: 'تخفيف 1:10 آلياً لعينات الأغذية بالمرق المعقم قبل التجنيس',
        titleEn: 'ISO 7218 Automated 1:10 Sterile Broth Dilution in Food QC',
        descriptionAr:
          'إضافة 225.0 g من ماء الببتون الموقّى تلقائياً إلى 25.0 g من العينة الغذائية داخل أكياس Stomacher المعقمة بسرعة فائقة.',
        descriptionEn:
          'Dispensing exact 9× sterile buffered peptone water into 25 g food aliquots inside Stomacher bags with full barcode traceability.',
        standardCode: 'ISO 7218 / BAM FDA',
      },
      {
        sectorAr: 'العينات البيئية والرواسب (Environmental Dilution)',
        sectorEn: 'Soil, Sludge & High-Viscosity Extract Dilution',
        icon: '🌱',
        titleAr: 'التخفيف الدقيق للمستخلصات العضوية وعينات التربة اللزجة',
        titleEn: 'Gravimetric Dilution of Viscous Extracts & Soil Leachates',
        descriptionAr:
          'تجنب أخطاء الماصات الحجمية عند تخفيف الزيوت والمستخلصات اللزجة أو مذيبات الاستخلاص ذات التمدد الحراري المرتفع.',
        descriptionEn:
          'Overcoming pipetting viscosity bias when diluting extracts, oils, and high-expansion organic solvents.',
        standardCode: 'EPA / ISO 17025',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق دقة التخفيف', labelEn: 'Dilution Accuracy', valueAr: '> 99.0 – 99.9% دقة وزنية (من 0.1 mg أو 10 mg)', valueEn: '> 99.5% Gravimetric Accuracy' },
      { labelAr: 'نسبة التخفيف المبرمجة', labelEn: 'Dilution Factor Range', valueAr: '1:2 حتى 1:1,000 آلياً في خطوة أو متسلسلة', valueEn: '1:2 to 1:1,000' },
      { labelAr: 'سرعة التوزيع', labelEn: 'Dispensing Speed', valueAr: 'حتى 225 g خلال < 10 ثوانٍ عبر مضخات معايرة', valueEn: '225 g in < 10 s' },
      { labelAr: 'التعقيم والخمول', labelEn: 'Fluid Path', valueAr: 'أنابيب PTFE خاملة للمذيبات أو سيليكون قابل للأوتوكلاف', valueEn: 'PTFE / Autoclavable Silicone' },
    ],
  },

  generic_calibration_weights: {
    preciseDefinitionAr:
      'طقم كتل المعايرة المرجعية (OIML E1 / E2 & ASTM Class 1 Calibration Weights) هو المرجع المترولوجي الفيزيائي المصنوع من فولاذ أوستينيتي لا مغناطيسي مصقول بدقة لقياس ومعايرة الموازين التحليلية والميكروية والربط بسلسلة القياس الدولية (SI).',
    preciseDefinitionEn:
      'OIML R111 Class E1/E2 & ASTM Class 1 Reference Calibration Weights are non-magnetic mirror-polished austenitic stainless-steel primary mass standards used to calibrate, verify repeatability, and audit analytical and micro balances with SI traceability.',
    physicochemicalPrincipleAr:
      'تمتلك سبائك الفولاذ المقاوم للصدأ عالية الكثافة (7.95–8.00 g/cm³) نفاذية مغناطيسية متدنية جداً (χ < 0.02) واستقراراً سطحياً يمنع تغير الكتلة بالأكسدة أو الامتصاص الرطوبي، وتُعاير بالكتلة التقليدية (Conventional Mass) عند كثافة هواء مرجعية 1.2 mg/cm³.',
    physicochemicalPrincipleEn:
      'Mirror-polished non-magnetic stainless alloy (density ~7.95 g/cm³, magnetic susceptibility χ < 0.02) ensures long-term surface mass stability, calibrated in terms of conventional mass relative to a reference 8,000 kg/m³ density in 1.2 kg/m³ air.',
    governingStandards: ['OIML R111-1', 'ASTM E617 Class 1', 'USP <41> / <1251>', 'EURAMET cg-18'],
    keyApplications: [
      {
        sectorAr: 'الفحص اليومي والروتيني للموازين (Daily Balance Verification)',
        sectorEn: 'Daily Analytical Balance Routine Checks',
        icon: '⚖️',
        titleAr: 'اختبارات الدقة والتكرارية اليومية وفق USP <41> و ISO 17025',
        titleEn: 'Daily Sensitivity, Repeatability & Eccentricity Audits',
        descriptionAr:
          'توثيق التحقق اليومي للموازين التحليلية قبل وزن العينات باستخدام كتلة في نطاق الاستخدام التشغيلي أو عند الحافة.',
        descriptionEn:
          'Performing documented daily accuracy and off-center corner-load checks across regulated pharmaceutical, food, and chemical labs.',
        standardCode: 'USP <41> / <1251> / EURAMET',
      },
      {
        sectorAr: 'حساب الوزن الأدنى واللايقين (Minimum Weight Determination)',
        sectorEn: 'USP <41> Mmin & Linearity Profiling',
        icon: '📐',
        titleAr: 'تنفيذ 10 قياسات متكررة لتحديد الوزن الأدنى (Mmin = 2000 × s)',
        titleEn: 'Determining Validated Minimum Weight (10 Replicates)',
        descriptionAr:
          'إجراء اختبار التكرارية بـ 10 وزينات متتابعة لكتلة صغيرة (≤ 5% من السعة القصوى) لحساب الانحراف المعياري والوزن الأدنى الدستوري.',
        descriptionEn:
          'Executing 10 consecutive replicate weighings using a weight ≤ 5% of capacity to establish compliant USP <41> minimum weight.',
        standardCode: 'USP <41> / OIML R111',
      },
      {
        sectorAr: 'التحقق السريري والبيئي والبتروكيماوي (Cross-Lab Metrology)',
        sectorEn: 'Accredited Mass Metrology Across All Labs',
        icon: '🏅',
        titleAr: 'ضمان إسناد القياس الوطني (NIST / DKD / ISO 17025)',
        titleEn: 'SI-Traceable Mass Chain for Accreditation Audits',
        descriptionAr:
          'حفظ سلسلة الإسناد القياسي للأوزان في مختبرات الأدوية، المياه (EPA)، النفط، والأبحاث السريرية دون أي انحراف مغناطيسي.',
        descriptionEn:
          'Maintaining unbroken NIST/DKD-traceable calibration chains across environmental gravimetry, clinical labs, and petrochemical QC.',
        standardCode: 'ISO/IEC 17025 / ASTM E617',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الفئة والمجال الاسمي', labelEn: 'Class & Mass Range', valueAr: 'OIML E1 / E2 & ASTM Class 1 (1 mg – 200 g / 1 kg)', valueEn: 'OIML E1/E2 (1 mg – 1 kg)' },
      { labelAr: 'النفاذية المغناطيسية', labelEn: 'Magnetic Susceptibility', valueAr: 'χ < 0.02 (مقاومة للتداخل مع خلية EMFC)', valueEn: 'χ < 0.02 Non-Magnetic' },
      { labelAr: 'كثافة السبيكة القياسية', labelEn: 'Alloy Reference Density', valueAr: '7.95 – 8.00 g/cm³ فولاذ أوستينيتي مصقول', valueEn: '7.95 – 8.00 g/cm³' },
      { labelAr: 'الربط القياسي', labelEn: 'Traceability', valueAr: 'شهادة معايرة ISO 17025 معتمدة بالكتلة التقليدية واللايقين', valueEn: 'ISO 17025 Accredited Cert' },
    ],
  },

  generic_fume_hood: {
    preciseDefinitionAr:
      'خزانة سحب الأبخرة الكيميائية (Chemical Fume Hood) هي منظومة العزل الهندسي الأولية ذات الضغط السلبي، مصممة لسحب الغازات السامة، الأبخرة المتطايرة، ورذاذ الأحماض القوية خارج بيئة المختبر لحماية المحللين ومنع تلوث الجو.',
    preciseDefinitionEn:
      'A Chemical Fume Hood is a primary negative-pressure engineering containment enclosure with variable-height safety sash and aerodynamic baffles that captures and exhausts toxic vapors, volatile organic solvents, and corrosive acid mists safely outside the laboratory.',
    physicochemicalPrincipleAr:
      'تخلق مروحة الطرد العلوية تدفقاً هوائياً صفيحياً داخلياً بسرعة واجهة مضبوطة (Face Velocity 0.4–0.6 m/s) عبر فتحة الساش، وتوجه الحواجز الخلفية الثلاثية كلاً من الغازات الثقيلة القريبة من السطح والأبخرة الدافئة الصاعدة نحو مجرى السحب.',
    physicochemicalPrincipleEn:
      'An external roof blower generates negative static pressure pulling room air across the sash opening at laminar 0.4–0.6 m/s face velocity, while triple rear slotted baffles extract both dense solvent vapors and buoyant thermal fumes.',
    governingStandards: ['EN 14175-3', 'ASHRAE 110', 'OSHA 1910.1450', 'NFPA 45'],
    keyApplications: [
      {
        sectorAr: 'تحضير المذيبات والأطوار المتحركة (Solvent & Mobile Phase Prep)',
        sectorEn: 'Volatile Organic Solvent Handling',
        icon: '🧪',
        titleAr: 'خلط الأسيتونيتريل والميثانول والكلوروفورم والـ TFA بأمان',
        titleEn: 'Safe Handling of ACN, MeOH, DCM & Volatile Acids',
        descriptionAr:
          'منع استنشاق أبخرة المذيبات العضوية والمسرطنات الكيميائية أثناء ترشيح الأطوار المتحركة أو استخلاص العينات الدوائية والغذائية.',
        descriptionEn:
          'Eliminating inhalation exposure while pouring volatile HPLC solvents, halogenated extractants, and fuming reagents.',
        standardCode: 'EN 14175 / OSHA Lab',
      },
      {
        sectorAr: 'الهضم الحمضي ومعالجة الوقود والبتروكيماويات (Acid & Crude Prep)',
        sectorEn: 'Corrosive Acid Digestion & Hydrocarbon Vapors',
        icon: '⚠️',
        titleAr: 'إجراء تفاعلات الأحماض المدخنة والـ H₂S وأبخرة النفط الخام',
        titleEn: 'Containing Fuming HNO₃/HCl Digestions & Crude H₂S Vapors',
        descriptionAr:
          'احتواء الأبخرة الأكالة (حمض الآزوت، كلور الماء، أو بيركلوريك بخزانات مخصصة) وأبخرة المشتقات النفطية والكبريتية.',
        descriptionEn:
          'Safely venting corrosive acid digestions prior to ICP/AAS analysis and toxic hydrocarbon/mercaptan vapors in refineries.',
        standardCode: 'ASHRAE 110 / NFPA 45',
      },
      {
        sectorAr: 'حماية الطاقم من المساحيق والعينات البيولوجية-الكيميائية (Containment)',
        sectorEn: 'Hazardous Dilution & Sample Aliquoting',
        icon: '🛡️',
        titleAr: 'عزل الرذاذ والغبار الكيميائي مع إنذار انخفاض السحب الصوتي',
        titleEn: 'Sash Height Interlock & Continuous Airflow Monitoring',
        descriptionAr:
          'مراقبة سرعة السحب لحظياً عبر حساس حراري مع إطلاق إنذار عند هبوط التدفق عن 0.30 m/s أو رفع الزجاج فوق حد الأمان 50 cm.',
        descriptionEn:
          'Continuous digital airflow monitoring alerting immediately if face velocity drops below 0.30 m/s or sash exceeds 50 cm safety stop.',
        standardCode: 'EN 14175-2 / ANSI Z9.5',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'سرعة السحب الواجهية', labelEn: 'Nominal Face Velocity', valueAr: '0.45 – 0.55 m/s (إنذار < 0.30 m/s)', valueEn: '0.45 – 0.55 m/s' },
      { labelAr: 'مؤشر الاحتواء (ASHRAE/EN)', labelEn: 'Containment Integrity', valueAr: 'تسرب غاز التتبع SF₆ أقل من 0.01 – 0.05 ppm', valueEn: '< 0.05 ppm SF₆ Tracer' },
      { labelAr: 'سطح العمل والحوض', labelEn: 'Worktop & Liner', valueAr: 'راتنج إيبوكسي مصبوب مقاوم للأحماض والمذيبات', valueEn: 'Monolithic Epoxy Resin' },
      { labelAr: 'زجاج الأمان الأمامي', labelEn: 'Safety Sash', valueAr: 'زجاج مصفح مقاوم للانفجار مع محدد فتح 500 mm', valueEn: 'Laminated Safety Glass' },
    ],
  },

  generic_centrifuge: {
    preciseDefinitionAr:
      'جهاز الطرد المركزي المبرد عالي السرعة (High-Speed Refrigerated Centrifuge) هو جهاز فصل ميكانيكي يولّد تسارعاً طارداً مركزياً يصل لأكثر من 21,000 ×g لفصل الرواسب والكريات والخلايا والمستحلبات تحت تحكم حراري دقيق (−10 إلى +40 °C).',
    preciseDefinitionEn:
      'A High-Speed Refrigerated Centrifuge applies controlled relative centrifugal force (RCF > 21,000 ×g) inside a temperature-regulated chamber (−10 to +40 °C) to rapidly sediment cells, proteins, serum phases, or crude-oil water and sediment.',
    physicochemicalPrincipleAr:
      'تتناسب قوة الفصل الطردي النسبي طردياً مع نصف قطر الدوار ومربع السرعة الدورانية: RCF = 1.118 × 10⁻⁵ · r · (RPM)²، مما يسرّع ترسيب الجسيمات مختلفة الكثافة وفق قانون ستوكس بمعدل يفوق الجاذبية بعشرات الآلاف من المرات.',
    physicochemicalPrincipleEn:
      'Applies Relative Centrifugal Force RCF = 1.118 × 10⁻⁵ · r · (RPM)², accelerating Stokes-law phase separation of solids and immiscible liquids by > 20,000× Earth gravity while refrigeration prevents frictional sample heating.',
    governingStandards: ['CLSI GP44-A4', 'DIN 58970', 'ASTM D4007 / D91', 'USP <1058>'],
    keyApplications: [
      {
        sectorAr: 'المختبرات الطبية والسريرية (Clinical Blood Processing)',
        sectorEn: 'STAT Serum, Plasma & PPP Separation',
        icon: '🩸',
        titleAr: 'فصل المصل والبلازما الفقيرة بالصفيحات (PPP) للتحاليل والتخثر',
        titleEn: 'CLSI GP44-A4 Serum & Platelet-Poor Plasma Separation',
        descriptionAr:
          'تثفيل أنابيب الجل والسيترات بسرعة مضبوطة (1500–3500 ×g لمدة 10–15 دقيقة) للحصول على مصل خالٍ من الخلايا دون انحلال دموي.',
        descriptionEn:
          'Spinning EDTA, SST, and citrate tubes cleanly at controlled g-force to harvest cell-free serum and <10,000/µL platelet-poor plasma.',
        standardCode: 'CLSI GP44-A4 / H21-A5',
      },
      {
        sectorAr: 'تحضير العينات الدوائية والغذائية (Pharma & Food Extraction)',
        sectorEn: 'Chromatography Clarifying & QuEChERS',
        icon: '🧪',
        titleAr: 'ترويق مستخلصات الأقراص والمبيدات الغذائية (QuEChERS)',
        titleEn: 'Clearing Excipient Suspensions & Food QuEChERS Extracts',
        descriptionAr:
          'ترسيب السواغات غير الذائبة في مستخلصات الحبوب أو فصل الأطوار في استخلاص المبيدات قبل التمرير بفلتر 0.22 µm والـ HPLC.',
        descriptionEn:
          'Pelleting insoluble tablet excipients and separating acetonitrile/salt layers in food QuEChERS pesticide workflows.',
        standardCode: 'AOAC 2007.01 / USP <621>',
      },
      {
        sectorAr: 'البتروكيماويات والبيئة (Petrochemical BS&W & Water)',
        sectorEn: 'Crude Oil Water & Sediment (BS&W)',
        icon: '🛢️',
        titleAr: 'تقدير نسبة الماء والرواسب في النفط الخام والوقود (ASTM D4007)',
        titleEn: 'ASTM D4007 Crude Oil Basic Sediment & Water (BS&W)',
        descriptionAr:
          'تحديد نسبة الماء والرواسب الطردية في النفط الخام والمكثفات عند حرارة 60 °C بمذيب التولوين، وترسيب الحمأة البيئية.',
        descriptionEn:
          'Quantifying water and sediment volume percentage in crude oil and fuel oils using heated 60 °C centrifuge tubes.',
        standardCode: 'ASTM D4007 / ASTM D1796',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'أقصى سرعة وقوة فصل', labelEn: 'Max Speed & RCF', valueAr: '15,000 – 18,000 RPM • حتى 24,000 ×g', valueEn: '15,000+ RPM / > 21,000 ×g' },
      { labelAr: 'مجال التبريد النشط', labelEn: 'Refrigeration Range', valueAr: '−10 °C إلى +40 °C (ثبات عند +4 °C في السرعة القصوى)', valueEn: '−10 °C to +40 °C' },
      { labelAr: 'مراقبة عدم التوازن', labelEn: 'Imbalance Detection', valueAr: 'إيقاف آلي فوري + أقفال دوار محكمة ضد الرذاذ', valueEn: 'Auto-Imbalance + Aerosol Lid' },
      { labelAr: 'تنوع الدوارات', labelEn: 'Rotor Compatibility', valueAr: 'دوار زاوية ثابتة (1.5/50 mL) + دوار أفقي Swing-Out', valueEn: 'Fixed-Angle & Swing-Bucket' },
    ],
  },

  generic_ultrasonic_bath: {
    preciseDefinitionAr:
      'حمام الموجات فوق الصوتية وتفريغ الغازات (Digital Ultrasonic Sonicator & Degassing Bath) يولد اهتزازات صوتية عالية التردد (37 / 80 kHz) لإزالة الغازات الذائبة في المذيبات وتسريع ذوبان واستخلاص العينات الصلبة وتنظيف الأدوات الدقيقة.',
    preciseDefinitionEn:
      'A Multi-Frequency Digital Ultrasonic Bath (37 / 80 kHz) generates controlled acoustic cavitation inside a temperature-controlled stainless tank for solvent degassing, solid-liquid analyte extraction, and precision cleaning.',
    physicochemicalPrincipleAr:
      'تُحدث المحولات الكهرضغطية (Piezoelectric Transducers) موجات ضغط وتخلخل متناوبة تشكّل ملايين الفقاعات المجهرية التي تنهار آنياً (Acoustic Cavitation) مُحررة طاقة قص موضعية تطرد الغازات الذائبة وتشتت الجسيمات.',
    physicochemicalPrincipleEn:
      'Bottom-mounted piezoelectric transducers emit 37/80 kHz pressure waves inducing microscopic cavitation bubble formation and implosion, generating micro-streaming shear that coalesces dissolved gases and accelerates surface dissolution.',
    governingStandards: ['USP <621> (Degassing)', 'ASTM G131', 'ISO 17025'],
    keyApplications: [
      {
        sectorAr: 'تحضير أطوار الكروماتوغرافيا (HPLC/IC Mobile Phase)',
        sectorEn: 'Chromatographic Solvent Degassing',
        icon: '🧪',
        titleAr: 'تفريغ الغازات الذائبة من محاليل الفوسفات والأسيتونيتريل',
        titleEn: 'Degassing Aqueous Buffers & Organic Mobile Phases (USP <621>)',
        descriptionAr:
          'منع تكون فقاعات الهواء في صمامات المضخة وكاشف UV عبر تشغيل نمط Degas المتقطع قبل ضخ الطور المتحرك.',
        descriptionEn:
          'Preventing pump check-valve cavitation and UV baseline spikes by running pulsed Degas cycles on filtered mobile phases.',
        standardCode: 'USP <621> / EP 2.2.46',
      },
      {
        sectorAr: 'استخلاص العينات الصيدلانية والغذائية والبيئية (Extraction)',
        sectorEn: 'Ultrasonic Analyte Extraction',
        icon: '💊',
        titleAr: 'تفتيت الأقراص واستخلاص المواد الفعالة والمبيدات والتربة',
        titleEn: 'Complete Tablet Disaggregation & Soil/Food Analyte Extraction',
        descriptionAr:
          'تسريع ذوبان الأقراص والسواغات في الدوارق الحجمية، واستخلاص الهيدروكربونات (PAHs) والمبيدات من التربة والأغذية.',
        descriptionEn:
          'Accelerating API extraction from crushed dosage matrices and EPA 3550C extraction of organics from soils and sediments.',
        standardCode: 'EPA 3550C / USP Assays',
      },
      {
        sectorAr: 'صيانة وتنظيف القطع المخبرية الدقيقة (Precision Cleaning)',
        sectorEn: 'Sieve, Frit & Glassware Micro-Cleaning',
        icon: '✨',
        titleAr: 'تنظيف شبكات المناخل وصمامات Check Valves والأجزاء البصرية',
        titleEn: 'Unclogging Analytical Sieves, Check Valves & Quartz Cuvettes',
        descriptionAr:
          'إزالة المساحيق العالقة في مسام المناخل الدقيقة (< 75 µm) وأملاح البروتين من صمامات HPLC دون خدش ميكانيكي.',
        descriptionEn:
          'Safely clearing blinded fine-mesh sieves, HPLC check valves, and delicate glassware crevices without mechanical abrasion.',
        standardCode: 'ASTM G131 / SOP',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'ترددات التكهف المزدوجة', labelEn: 'Dual Frequencies', valueAr: '37 kHz (قوة استخلاص) + 80 kHz (تنظيف لطيف) + Sweep', valueEn: '37 kHz / 80 kHz + Sweep' },
      { labelAr: 'أنماط التشغيل', labelEn: 'Operating Modes', valueAr: 'Degas (نبضي لطرد الغاز)، Normal، وتوقيت رقمي', valueEn: 'Pulse Degas / Continuous' },
      { labelAr: 'التحكم الحراري', labelEn: 'Bath Heating', valueAr: 'من درجة الغرفة حتى 80 °C (304/316L Stainless)', valueEn: 'Ambient to 80 °C' },
      { labelAr: 'الحماية الكهربائية', labelEn: 'Tank Protection', valueAr: 'مستشعر حماية من التشغيل الجاف + سلة تعليق معزولة', valueEn: 'Dry-Run Cutoff + Basket' },
    ],
  },

  generic_spe_manifold: {
    preciseDefinitionAr:
      'منظومة الاستخلاص بالطور الصلب بالتفريغ (SPE Vacuum Manifold 12/24-Port) هي وحدة تنقية وتركيز للعينات السائلة تمرر المستخلص عبر خراطيش ماصّة انتقائية لإزالة مكونات المصفوفة المتداخلة وإغناء الملوثات النزرة قبل التحليل.',
    preciseDefinitionEn:
      'A 12/24-Port Solid-Phase Extraction (SPE) Vacuum Manifold selectively retains, washes, and elutes target analytes on sorbent cartridges (C18, HLB, SCX, Florisil) under controlled vacuum to purify complex matrices and enrich trace analytes.',
    physicochemicalPrincipleAr:
      'يستقر المركب المستهدف (أو الشوائب) على الطور الماص الصلب وفق آليات الكراهية للماء، القطبية، أو التبادل الأيوني؛ وبعد شطف التداخلات تُسترد المادة المركزة بحجم ضئيل من مذيب عضوي نقي يرفع الحساسية 10–100 مرة.',
    physicochemicalPrincipleEn:
      'Analytes partition selectively onto bonded silica or polymeric sorbents via hydrophobic, polar, or ion-exchange interactions. Sequential washing removes matrix interferents before minimal-volume elution achieves 10–100× trace enrichment.',
    governingStandards: ['EPA 525.2 / 537.1', 'AOAC QuEChERS/SPE', 'USP <621>', 'CLSI C62-A'],
    keyApplications: [
      {
        sectorAr: 'التحاليل الطبية الحيوية والدوائية (Clinical & Bioanalysis)',
        sectorEn: 'Plasma/Urine TDM & Drug Cleanup',
        icon: '🩸',
        titleAr: 'تنقية المصل والبول من البروتينات والفسفوليبيدات قبل LC-MS',
        titleEn: 'Eliminating Plasma Phospholipids & Matrix Ion Suppression',
        descriptionAr:
          'إزالة الأملاح والبروتينات والدهون من عينات المرضى لحماية أعمدة HPLC/MS ومنع تثبيط التأين في فحوصات الأدوية والسموم.',
        descriptionEn:
          'Removing proteins, salts, and phospholipids from serum/urine prior to LC-MS/MS therapeutic drug monitoring and toxicology.',
        standardCode: 'CLSI C62-A / FDA Bioanalytical',
      },
      {
        sectorAr: 'الرقابة البيئية والمياه (Environmental Trace Enrichment)',
        sectorEn: 'Water PFAS, PAHs & Pesticide Concentration',
        icon: '💧',
        titleAr: 'تركيز لتر من مياه الشرب إلى 1 mL لرصد المبيدات والـ PFAS',
        titleEn: 'Enriching 1 L Water Samples Down to 1 mL (EPA 537.1)',
        descriptionAr:
          'استخلاص وتكثيف الملوثات عند تراكيز ppt (PFAS، المبيدات الكلورية، والمركبات الدوائية في المياه) لتصل لحد كشف GC/LC-MS.',
        descriptionEn:
          'Pre-concentrating trace PFAS, polycyclic aromatics, and pharmaceuticals from large water volumes into sub-milliliter eluates.',
        standardCode: 'EPA 537.1 / EPA 525.2',
      },
      {
        sectorAr: 'سلامة الأغذية (Food Mycotoxins & Veterinary Drugs)',
        sectorEn: 'Mycotoxins & Antibiotic Residues in Food',
        icon: '🍏',
        titleAr: 'تنقية الأفلاتوكسين والمضادات الحيوية من الحليب والعسل والحبوب',
        titleEn: 'Immunoaffinity & Polymeric SPE for Mycotoxins and Residues',
        descriptionAr:
          'عزل الدهون والصبغات والأحماض الدسمة من مستخلصات الأغذية قبل تعيين السموم الفطرية وبقايا الأدوية البيطرية.',
        descriptionEn:
          'Removing fats and pigments from milk, honey, and grain extracts for clean chromatography of mycotoxins and veterinary residues.',
        standardCode: 'AOAC / ISO 14501',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'عدد المنافذ المستقلة', labelEn: 'Port Configuration', valueAr: '12 أو 24 منفذاً بمحابس PTFE مستقلة الضبط', valueEn: '12 / 24 Individual PTFE Valves' },
      { labelAr: 'انضباط التدفق', labelEn: 'Vacuum Flow Control', valueAr: 'مقياس 0 إلى −100 kPa وصمام تنفيس دقيق (1–2 mL/min)', valueEn: '0 to −100 kPa Gauge + Bleed' },
      { labelAr: 'مادة الحجرة', labelEn: 'Basin Construction', valueAr: 'زجاج بوروسيليكات 3.3 سميك مقاوم للتفريغ والمذيبات', valueEn: 'Heavy Borosilicate 3.3 Tank' },
      { labelAr: 'حوامل الاستقبال', labelEn: 'Collection Racks', valueAr: 'متوافقة مع أنابيب 10–16 mm وقوارير الحقن الآلي 2 mL', valueEn: 'Tubes & 2 mL Autosampler Vials' },
    ],
  },

  generic_rotary_evaporator: {
    preciseDefinitionAr:
      'المبخر الدوار المخبري (Precision Rotary Vacuum Evaporator) هو جهاز تقطير غشائي رقيق تحت ضغط منخفض يزيل المذيبات العضوية أو يركز المستخلصات الحرارية الحساسة بلطف وسرعة مع استرداد المذيب المكثف.',
    preciseDefinitionEn:
      'A Precision Rotary Vacuum Evaporator performs gentle thin-film vacuum distillation by rotating a heated sample flask under reduced pressure to rapidly strip and recover volatile organic solvents without thermal degradation.',
    physicochemicalPrincipleAr:
      'يخفض التفريغ الهوائي نقطة غليان المذيبات (مثلاً تبخر الأسيتونيتريل أو الإيثانول عند 30–40 °C بدلاً من 78–82 °C)، بينما يولّد دوران الدورق غشاءً سائلاً واسع المساحة يتجدد باستمرار ويكبح الفوران الفجائي (Bumping).',
    physicochemicalPrincipleEn:
      'Reduced system pressure lowers solvent vapor-pressure boiling thresholds by 40–60 °C, while flask rotation spreads liquid into a thin high-surface-area film that accelerates evaporation and suppresses violent bumping.',
    governingStandards: ['ASTM E1148', 'EPA Method 3510C/3540C', 'USP <621> Prep'],
    keyApplications: [
      {
        sectorAr: 'التحليل البيئي والغذائي (Extract Concentration)',
        sectorEn: 'Pesticide, PAH & Lipid Extract Concentration',
        icon: '🌱',
        titleAr: 'تركيز وتبديل مذيبات الاستخلاص قبل الحقن في GC/HPLC',
        titleEn: 'Solvent Concentration & Solvent-Exchange Prior to GC/LC',
        descriptionAr:
          'تبخير مئات المليلترات من ثنائي كلورو ميثان أو الهكسان بعد استخلاص الأغذية والتربة لتركيز الملوثات في 1–2 mL.',
        descriptionEn:
          'Rapidly concentrating hundreds of milliliters of dichloromethane/hexane food or soil extracts down to 1–2 mL for chromatographic injection.',
        standardCode: 'EPA 3510C / AOAC',
      },
      {
        sectorAr: 'التصنيع والتخليق الدوائي (Pharma Synthesis & API)',
        sectorEn: 'Organic Synthesis & API Isolation',
        icon: '💊',
        titleAr: 'استخلاص النواتج الدوائية الحساسة للحرارة واسترداد المذيبات',
        titleEn: 'Gentle Solvent Stripping of Heat-Labile Intermediates',
        descriptionAr:
          'فصل المذيبات عن المواد الفعالة والنباتات الطبية والمستخلصات الطبيعية تحت حرارة منخفضة تحافظ على الفعالية البيولوجية.',
        descriptionEn:
          'Isolating heat-sensitive synthetic intermediates, botanical extracts, and APIs while recovering >90% pure condensed solvents.',
        standardCode: 'ICH Q3C / cGMP R&D',
      },
      {
        sectorAr: 'البتروكيماويات واسترداد المذيبات (Petrochemical & Oils)',
        sectorEn: 'Bitumen, Wax & Solvent Fraction Recovery',
        icon: '🏭',
        titleAr: 'استرداد المذيبات من عينات الأسفلت والراتنجات البترولية',
        titleEn: 'ASTM Asphalt/Bitumen Extraction Solvent Recovery',
        descriptionAr:
          'عزل البيتومين والأسفلت عن مذيبات الاستخلاص (ASTM D5404) أو تركيز الإضافات البوليمرية الثقيلة بدقة حرارية.',
        descriptionEn:
          'Recovering binder asphalt from trichloroethylene/toluene solutions per ASTM D5404 without hardening polymer modifiers.',
        standardCode: 'ASTM D5404',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق دوران المحرك', labelEn: 'Rotation Speed', valueAr: '20 – 280 RPM (محرك DC عديم الفرش + رفع آلي)', valueEn: '20 – 280 RPM + Auto-Lift' },
      { labelAr: 'حمام التسخين', labelEn: 'Heating Bath', valueAr: 'درجة الغرفة حتى 210 °C (ماء / زيت سيليكون)', valueEn: 'Ambient to 210 °C' },
      { labelAr: 'التفريغ والمكثف', labelEn: 'Vacuum & Condenser', valueAr: '< 2 mbar مع طلاء أمان وزجاج بوروسيليكات 1500 cm²', valueEn: '< 2 mbar / 1500 cm² Coil' },
      { labelAr: 'منع ارتداد الأبخرة', labelEn: 'Vapor Sealing', valueAr: 'حشوة PTFE محكمة + مصيدة باردة ومبرد دائري Chiller', valueEn: 'PTFE Seal + Chiller Port' },
    ],
  },

  generic_vortex_mixer: {
    preciseDefinitionAr:
      'الخلاط الدوامي عالي التردد (Digital Multi-Tube Vortex Mixer) هو جهاز تجنيس ميكانيكي سريع يولّد حركة مدارية لا مركزية بتردد يصل إلى 3,000 RPM لخلط ومجانسة السوائل واستخلاص المحاليل داخل الأنابيب وقوارير الحقن في ثوانٍ.',
    preciseDefinitionEn:
      'A High-Speed Digital Vortex Mixer (up to 3,000 RPM) drives a small-orbit eccentric shaft to generate a rapid hydraulic vortex inside test tubes, centrifuge vials, and microplates for instantaneous mixing and liquid-liquid extraction.',
    physicochemicalPrincipleAr:
      'تحول الحركة الدائرية السريعة بقطر مداري ضيق (4–5 mm) الطاقة الحركية للأنبوب إلى دوامة قص عالية السرعة تفتت التدرجات التركيزية وتعلق الرواسب وتدمج الأطوار السائلة بسرعة فائقة دون إدخال شفرات ملوثة للعينة.',
    physicochemicalPrincipleEn:
      'High-frequency 4.5 mm orbital oscillation imparts centrifugal shear to tube walls, creating an internal liquid vortex that rapidly suspends pellets and homogenizes solutions without invasive stirring paddles.',
    governingStandards: ['USP <1251> Prep', 'AOAC QuEChERS', 'CLSI Sample Handling'],
    keyApplications: [
      {
        sectorAr: 'المختبرات السريرية والجزيئية (Clinical & Molecular PCR)',
        sectorEn: 'Cell Pellet Resuspension & Lysis Mixing',
        icon: '🧬',
        titleAr: 'مجانسة أنابيب الدم، الكواشف، ومحاليل التحلل الخلوي DNA/RNA',
        titleEn: 'Reagent Homogenization & Biological Lysis Extraction',
        descriptionAr:
          'تعليق الكريات الخلوية ومزج محاليل التحلل (Lysis Buffer) وأنابيب الفحص المناعي أو المصل المذاب بعد التجميد.',
        descriptionEn:
          'Rapidly homogenizing thawed serum aliquots, bacterial lysis tubes, and reagent cartridges prior to PCR or immunoassay.',
        standardCode: 'CLSI / ISO 15189',
      },
      {
        sectorAr: 'الأغذية والدواء والبيئة (QuEChERS & Assay Extraction)',
        sectorEn: 'QuEChERS & Pharmaceutical Extract Vortexing',
        icon: '🍏',
        titleAr: 'رجّ أنابيب استخلاص المبيدات (QuEChERS) وإذابة عينات الدواء',
        titleEn: '60-Second QuEChERS Shaking & API Solvent Extraction',
        descriptionAr:
          'خلط مستخلصات الأسيتونيتريل مع أملاح الفصل MgSO₄/NaCl في تحاليل المبيدات، وإعادة إذابة رواسب التبخير قبل الحقن بالـ HPLC.',
        descriptionEn:
          'Vigorous multi-tube agitation for QuEChERS pesticide extraction and reconstituting dried extracts before chromatographic injection.',
        standardCode: 'AOAC 2007.01 / USP Assays',
      },
      {
        sectorAr: 'البتروكيماويات والكيماويات (Chemical & Petrochem Mix)',
        sectorEn: 'Reagent & Emulsion Sample Mixing',
        icon: '⚗️',
        titleAr: 'مجانسة المذيبات وإضافات المعايرة والعيّنات المبردة',
        titleEn: 'Quick Homogenization of Vial Standards & Reagents',
        descriptionAr:
          'ضمان تجانس المحاليل المخففة والمحاليل القياسية الداخلية في قوارير 2 mL و 15/50 mL قبل التمرير للتحليل الآلي.',
        descriptionEn:
          'Homogenizing internal-standard spiked vials and diluted chemical solutions prior to GC/ICP/titration runs.',
        standardCode: 'ISO 17025 / SOP',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق السرعة الرقمية', labelEn: 'Orbital Speed Range', valueAr: '200 – 3,000 RPM (ضبط رقمي + تشغيل باللمس)', valueEn: '200 – 3,000 RPM' },
      { labelAr: 'القطر المداري', labelEn: 'Shaking Orbit', valueAr: '4.5 mm حركة لا مركزية عالية التوازن', valueEn: '4.5 mm Orbital Diameter' },
      { labelAr: 'ملحقات التشغيل', labelEn: 'Attachments', valueAr: 'رأس كوب مفرد (Touch) + حامل متعدد لأنابيب 15/50 mL', valueEn: 'Single Cup + Multi-Tube Rack' },
      { labelAr: 'ثبات القاعدة', labelEn: 'Chassis Stability', valueAr: 'هيكل معدني مصبوب ثقيل (Die-Cast) بأقدام ممتصة للاهتزاز', valueEn: 'Heavy Die-Cast Anti-Slip Base' },
    ],
  },

  generic_karl_fischer_titrator: {
    preciseDefinitionAr:
      'جهاز معايرة كارل فيشر للرطوبة (Volumetric & Coulometric Karl Fischer Titrator) هو المنظومة المعيارية المرجعية عالمياً لتعيين محتوى الماء الكلي (الحر والمرتبط) بدقة كيميائية انتقائية من 1 ppm حتى 100% دون تداخل المذيبات المتطايرة.',
    preciseDefinitionEn:
      'The Volumetric & Coulometric Karl Fischer Titrator is the global chemical reference analyzer for selective water determination from 1 ppm (coulometric) up to 100% (volumetric) without false positive interference from volatile organics.',
    physicochemicalPrincipleAr:
      'يتفاعل اليود (I₂) المضاف حجمياً أو المولد كهربائياً (بمعدل 10.72 ملي كولوم لكل 1 µg ماء) ستوكيومترياً بنسبة 1:1 مع الماء بوجود ثاني أكسيد الكبريت وقاعدة الإيميدازول والميثانول حتى كشف أول فائض يود على قطب البلاتين المزدوج.',
    physicochemicalPrincipleEn:
      'Water reacts stoichiometrically 1:1 with iodine (volumetrically dosed or coulometrically electro-generated at 10.72 mC/µg H₂O) alongside SO₂ and an imidazole buffer in methanol; a double-platinum indicator detects the first free I₂ excess at the endpoint.',
    governingStandards: ['USP <921> Method I', 'EP 2.5.12 / 2.5.32', 'ASTM D6304 / D1533', 'ISO 760'],
    keyApplications: [
      {
        sectorAr: 'الصناعات الدوائية (Pharma API & Lyophilized Vials)',
        sectorEn: 'API Water Content & Lyophilized Biologics',
        icon: '💊',
        titleAr: 'الماء الدستوري في المواد الفعالة والمسوغات والأمبولات المجفدة',
        titleEn: 'USP <921> Water Determination in APIs & Lyophilized Cakes',
        descriptionAr:
          'تمييز الماء الحقيقي عن المذيبات المتبقية (بخلاف طريقة LOD الحرارية)، وحفظ ثبات اللقاحات والمضادات الحيوية المجفدة.',
        descriptionEn:
          'Selectively quantifying true H₂O (unlike thermal LOD) in hygroscopic APIs, gelatin shells, and freeze-dried biological vials.',
        standardCode: 'USP <921> / EP 2.5.12',
      },
      {
        sectorAr: 'البتروكيماويات وزيوت المحولات (Petrochemical & Insulating Oils)',
        sectorEn: 'Transformer Oils, Fuels & Lubricants',
        icon: '⚡',
        titleAr: 'رطوبة زيوت المحولات الكهربائية (ppm) ووقود الديزل والطائرات',
        titleEn: 'Coulometric Trace Moisture in Transformer Oil (ASTM D1533) & Fuels',
        descriptionAr:
          'قياس الرطوبة النزرة (5–100 ppm) في زيوت العزل الكهربائي، الديزل، البنزين، ومبردات البطاريات لمنع الانهيار الكهربائي والتآكل.',
        descriptionEn:
          'Coulometric ppm water determination in transformer dielectric oils, jet fuels, and lithium electrolytes per ASTM D1533/D6304.',
        standardCode: 'ASTM D1533 / ASTM D6304',
      },
      {
        sectorAr: 'الصناعات الغذائية (Food & Confectionery)',
        sectorEn: 'Edible Oils, Chocolate, Honey & Spices',
        icon: '🍫',
        titleAr: 'تعيين الماء الكلي في الشوكولا، العسل، والزيوت النباتية',
        titleEn: 'True Moisture in Chocolate, Milk Powder, Honey & Oils',
        descriptionAr:
          'منع التكتل أو تزنخ الدهون وتغير لزوجة الشوكولا بتقدير محتوى الماء بدقة دون حرق السكريات كما يحدث بالأفران الحرارية.',
        descriptionEn:
          'Measuring exact moisture in chocolate, honey, vegetable oils, and dried dairy without caramelizing sugars thermally.',
        standardCode: 'ISO 8534 / AOAC 977.10',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى التحليلي المزدوج', labelEn: 'Volumetric vs Coulometric', valueAr: 'كولومتري (1 ppm – 5%) • حجمي (0.01% – 100%)', valueEn: 'Coulometric 1 ppm–5% / Vol 0.01–100%' },
      { labelAr: 'دقة الكولومترية', labelEn: 'Coulometric Precision', valueAr: 'خطأ مطلق ≤ ±3 µg ماء (عند 10–1000 µg)', valueEn: '≤ ±3 µg H₂O Resolution' },
      { labelAr: 'منع تسرب الرطوبة', labelEn: 'Sealed Cell Integrity', valueAr: 'معدل انجراف رطوبة جوي (Drift) < 5 µg/min', valueEn: 'Ambient Drift < 5 µg/min' },
      { labelAr: 'الكواشف المتوافقة', labelEn: 'Reagent Compatibility', valueAr: 'كواشف خالية من البيريدين + خلايا خاصة للزيوت والألدهيدات', valueEn: 'Pyridine-Free & Ketone/Oil Reagents' },
    ],
  },

  generic_potentiometric_titrator: {
    preciseDefinitionAr:
      'جهاز المعايرة الجهدية الآلي (Automated Multi-Parameter Potentiometric Titrator) يقيس التغير اللحظي لفرق الجهد الكهروكيميائي (mV/pH) بين قطب دال وقطب مرجعي أثناء ضخ المحلول المعاير بسحاحة ميكرومترية لتحديد نقطة التكافؤ رياضياً.',
    preciseDefinitionEn:
      'An Automated Potentiometric Titrator doses titrant via a high-resolution stepping-motor burette while recording zero-current galvanic cell EMF (mV / pH), computing exact equivalence points mathematically via first/second derivatives.',
    physicochemicalPrincipleAr:
      'وفق معادلة نرنست (E = E⁰ − [RT/nF]·ln Q)، ينتج عن تفاعل المعايرة تغير سيغمويدي حاد في الجهد عند نقطة التكافؤ، فتحدد الخوارزمية القيمة العظمى للمشتقة الأولى (dE/dV) ونقطة انعدام المشتقة الثانية (d²E/dV² = 0).',
    physicochemicalPrincipleEn:
      'Governed by the Nernst equation, the galvanic cell potential exhibits a sharp sigmoidal inflection at equivalence; dynamic dosing algorithms pinpoint maximum first derivative (dE/dV) and zero second derivative (d²E/dV² = 0) with high reproducibility.',
    governingStandards: ['USP <541>', 'ASTM D664 / D2896 / D3227', 'ISO 660 / 3960', 'EPA 310.1'],
    keyApplications: [
      {
        sectorAr: 'المعايرات الدوائية المائية واللامائية (Pharma Assays)',
        sectorEn: 'Aqueous & Non-Aqueous USP <541> Assays',
        icon: '💊',
        titleAr: 'معايرة القلويات والأملاح بالبيركلوريك في حمض الخل الجليدي',
        titleEn: 'Non-Aqueous Perchloric Acid & Halide Precipitation Assays',
        descriptionAr:
          'تنفيذ معايرات المواد الفعالة الضعيفة القاعدية بـ 0.1 N HClO₄ اللامائي ومعايرة أملاح الهاليدات بنترات الفضة (AgNO₃) بقطب فضي.',
        descriptionEn:
          'Automated non-aqueous perchloric acid assays in glacial acetic acid and argentometric AgNO₃ halide titrations per USP <541>.',
        standardCode: 'USP <541> / EP 2.2.20',
      },
      {
        sectorAr: 'البتروكيماويات والنفط (Petrochemical TAN/TBN & Mercaptans)',
        sectorEn: 'Total Acid/Base Number & Sulfur Mercaptans',
        icon: '🛢️',
        titleAr: 'الرقم الحمضي (TAN) والقاعدي (TBN) والمركبتانات في النفط والزيوت',
        titleEn: 'ASTM D664 TAN, ASTM D2896 TBN & D3227 Mercaptan Sulfur',
        descriptionAr:
          'مراقبة تآكل النفط الخام وتدهور زيوت التزليق (TAN/TBN) ومستويات الكبريت المركبتاني في وقود الطائرات والبنزين.',
        descriptionEn:
          'Evaluating oil acidity degradation (TAN), lubricant alkaline reserve (TBN), and corrosive mercaptan sulfur in jet fuels.',
        standardCode: 'ASTM D664 / D2896 / D3227',
      },
      {
        sectorAr: 'الصناعات الغذائية والبيئة (Food & Water QC)',
        sectorEn: 'Food Acidity/Salt/Peroxide & Water Alkalinity',
        icon: '🍏',
        titleAr: 'حجم الملح والرقم الحامضي والبيروكسيد بالزيوت، وقلوية المياه',
        titleEn: 'Oil Acid/Peroxide Value, Food Salt/Vitamin C & Water Alkalinity',
        descriptionAr:
          'معايرة الأحماض الدسمة الحرة وبيروكسيد الزيوت النباتية، نسبة الملح (NaCl) في الأجبان والصلصات، وقلوية المياه وعسر الكالسيوم.',
        descriptionEn:
          'Measuring free fatty acids and peroxide value in oils, chloride/salt in foods, and total alkalinity/hardness in water.',
        standardCode: 'ISO 660 / AOAC / EPA 310.1',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'دقة السحاحة الآلية', labelEn: 'Burette Resolution', valueAr: '1/20,000 – 1/40,000 من سعة الأسطوانة (≤ 0.5 µL)', valueEn: '≤ 0.5 µL Step Resolution' },
      { labelAr: 'مدى قياس الجهد', labelEn: 'Potential & pH Range', valueAr: '±2,000 mV (دقة 0.1 mV) • pH 0.000–14.000', valueEn: '±2000 mV / 0.001 pH' },
      { labelAr: 'مدخلات الأقطاب', labelEn: 'Electrode Channels', valueAr: 'قطب زجاجي/لامائي/فضي/بلاتيني + حساس حرارة Pt1000', valueEn: 'pH / Ag / Pt / Non-Aqueous' },
      { labelAr: 'أنماط التقطير', labelEn: 'Titration Algorithms', valueAr: 'ديناميكي DET، رتيب MET، ونقطة نهاية ثابتة SET', valueEn: 'DET, MET & Preset Endpoint' },
    ],
  },

  generic_digital_burette: {
    preciseDefinitionAr:
      'السحاحة الرقمية الآلية المثبتة على القارورة (Digital Motorized Burette & Electronic Titration Station) هي بديل هندسي عالي الدقة للسحاحات الزجاجية، يضخ المعايرات بمكبس خطي دون أخطاء قراءة الهلال السطحي (Parallax).',
    preciseDefinitionEn:
      'A Bottle-Top Digital Motorized Burette replaces fragile manual glass burettes with a microprocessor-controlled positive-displacement PTFE plunger delivering continuous titrant volumes down to 0.01 mL without meniscus reading errors.',
    physicochemicalPrincipleAr:
      'يحرك محرك متدرج أو عجلة تحكم إلكترونية مكبساً زجاجياً/فلوروبوليمرياً خالي المسام لتفريغ حجم متناسب تماماً مع إزاحة الشوط، مع صمام إعادة تدوير مغلق لتفريغ الفقاعات دون إهدار الكواشف.',
    physicochemicalPrincipleEn:
      'A precision-bored borosilicate/PTFE barrel coupled to a digital rotary encoder meters continuous titrant increments directly from the reagent bottle, featuring a zero-waste recirculation priming valve.',
    governingStandards: ['ISO 8655-3', 'USP <541>', 'ASTM E287'],
    keyApplications: [
      {
        sectorAr: 'المعايرات الروتينية الدوائية والكيميائية (Routine Titrimetry)',
        sectorEn: 'Acid-Base, Redox & Complexometric Titrations',
        icon: '🧪',
        titleAr: 'تنفيذ معايرات الكلوريد، الفورمول، وعيار المحاليل بسرعة وأمان',
        titleEn: 'High-Precision Routine Assay & Standardization Titrations',
        descriptionAr:
          'توحيد قراءات المحللين وإلغاء أخطاء التقدير البصري للشرطات الزجاجية عند معايرة الأحماض والقواعد ومعايرة NaOH/HCl.',
        descriptionEn:
          'Eliminating operator parallax error during standardization of volumetric titrants and routine wet-chemistry assays.',
        standardCode: 'ISO 8655-3 / USP <541>',
      },
      {
        sectorAr: 'مختبرات المياه والأغذية والبتروكيماويات (Field & Bench QC)',
        sectorEn: 'Water Hardness, Food Acidity & TAN Screening',
        icon: '💧',
        titleAr: 'فحوصات عسر المياه بالـ EDTA وحموضة العصائر والألبان السريعة',
        titleEn: 'Water EDTA Hardness/Chloride, Juice Acidity & Tank Checks',
        descriptionAr:
          'استخدام مريح ومغلق لقوارير المعايرة الحساسة للضوء أو القلويات القوية دون تعرض المحلل لانسكاب الكواشف.',
        descriptionEn:
          'Safe closed-bottle titration of caustic, acidic, or light-sensitive reagents across environmental, food, and plant labs.',
        standardCode: 'ISO 8655 / APHA Standard',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الدقة والخطأ المنهجي', labelEn: 'Accuracy (ISO 8655-3)', valueAr: 'دقة ≤ ±0.2% • تكرارية CV ≤ 0.1%', valueEn: '≤ ±0.2% Acc / ≤ 0.1% CV' },
      { labelAr: 'أحجام الأسطوانة', labelEn: 'Nominal Capacities', valueAr: '10 mL / 25 mL / 50 mL بتدريج رقمي 0.01 mL', valueEn: '10 / 25 / 50 mL (0.01 mL)' },
      { labelAr: 'الخمول الكيميائي', labelEn: 'Wetted Materials', valueAr: 'PTFE, ETFE, FEP، بوروسيليكات، وياقوت صناعي', valueEn: 'PTFE / Borosilicate / Sapphire' },
      { labelAr: 'التفريغ الآمن', labelEn: 'Recirculation Valve', valueAr: 'صمام تدوير مغلق يطرد الفقاعات لداخل القارورة', valueEn: 'Bubble-Free Safety Purge' },
    ],
  },

  generic_conductometric_titrator: {
    preciseDefinitionAr:
      'جهاز المعايرة بالتوصيلية الكهربائية متعدد التردد (Conductometric Titrator) يتتبع تغير الموصلية الأيونية للمحلول (mS/cm) أثناء إضافة المعاير لرسم خطوط متقاطعة حادة تحدد نقطة التكافؤ حتى في المحاليل العكرة أو الملونة أو الضعيفة جداً.',
    preciseDefinitionEn:
      'A Multi-Frequency Conductometric Titrator measures bulk ionic conductance changes (mS/cm) throughout titrant addition, locating equivalence points via the sharp intersection of two linear conductance slopes even in turbid or deeply colored matrices.',
    physicochemicalPrincipleAr:
      'تمتلك أيونات H⁺ و OH⁻ موصلية مولارية أيونية عالية جداً تفوق بقية الأيونات بأضعاف؛ ولذا فإن استبدالها بأيونات أبطأ أثناء التفاعل ينشئ انكساراً حاداً (V-Shape) في منحنى التوصيلية المصحح بالحجم والحرارة.',
    physicochemicalPrincipleEn:
      'Because H₃O⁺ and OH⁻ possess abnormally high ionic mobilities compared to other ions, stoichiometric ion substitution produces sharp V-shaped or L-shaped conductance-volume breakpoints immune to electrode fouling by dyes or precipitates.',
    governingStandards: ['ASTM D1125', 'DIN 38409', 'EP 2.2.38', 'UOP Petrochem'],
    keyApplications: [
      {
        sectorAr: 'المياه والبيئة (Water Sulfates & Salinity)',
        sectorEn: 'Turbid Water Sulfate, Chloride & Alkalinity',
        icon: '💧',
        titleAr: 'معايرة الكبريتات والكلوريد والأحماض الضعيفة في المياه العكرة',
        titleEn: 'Conductometric Sulfate (BaCl₂), Chloride & Weak Acid Assays',
        descriptionAr:
          'تعيين الكبريتات بملح الباريوم ومعايرة المياه الصناعية الملونة أو العكرة التي يتعذر فيها استخدام الكواشف اللونية.',
        descriptionEn:
          'Quantifying sulfate via Ba²⁺ precipitation and chloride/alkalinity in deeply colored or turbid industrial effluents.',
        standardCode: 'DIN 38409 / EPA Screening',
      },
      {
        sectorAr: 'البتروكيماويات والمصافي (Petrochemical Scrubbers & Salts)',
        sectorEn: 'Caustic Scrubbers, Sulfonic Acids & Crude Salt',
        icon: '🏭',
        titleAr: 'معايرة محاليل الغسيل القلوية والأحماض الكبريتية المخلوطة',
        titleEn: 'Amine/Caustic Scrubber Profiling & Organic Acid Mixtures',
        descriptionAr:
          'تمييز الأحماض القوية عن الأحماض الضعيفة في مخاليط واحدة وقياس الملوحة الكلية في مستخلصات النفط الخام.',
        descriptionEn:
          'Simultaneously resolving strong vs weak acid mixtures in petrochemical wash streams and crude-oil aqueous extracts.',
        standardCode: 'ASTM D1125 / UOP',
      },
      {
        sectorAr: 'الصناعات الدوائية والكيميائية (Pharma Weak Salts)',
        sectorEn: 'Weak Organic Acids & Polyelectrolytes',
        icon: '💊',
        titleAr: 'معايرة الأحماض العضوية الضعيفة جداً والهيبارين والأملاح',
        titleEn: 'Endpoint Detection of Very Weak Acids & Polyelectrolytes',
        descriptionAr:
          'إجراء معايرات الأحماض الضعيفة التي تفشل أقطاب pH في إظهار انعطاف حاد لها، وفحص الكلورهيكسيدين والأملاح.',
        descriptionEn:
          'Titrating very weak carboxylic acids, phenolic compounds, and quaternary ammonium salts lacking sharp potentiometric inflections.',
        standardCode: 'EP 2.2.38 / Analytical Chem',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق التوصيلية', labelEn: 'Conductance Span', valueAr: '0.001 µS/cm حتى 2,000 mS/cm (تردد تكيفي)', valueEn: '0.001 µS/cm – 2,000 mS/cm' },
      { labelAr: 'خلية القياس', labelEn: 'Conductivity Cell', valueAr: 'خلية 4 أو 5 أقطاب بلاتينية غير مستقطبة مع Pt1000', valueEn: '5-Ring Platinum Cell + Pt1000' },
      { labelAr: 'تقييم المنحنى', labelEn: 'Curve Evaluation', valueAr: 'تقاطع خطّي المماس قبل وبعد نقطة التكافؤ', valueEn: 'Linear Two-Slope Intersection' },
      { labelAr: 'التصحيح الحراري', labelEn: 'Temp Compensation', valueAr: 'تعويض حرارة تلقائي وتصحيح تخفيف الحجم', valueEn: 'Volume & Thermal Correction' },
    ],
  },

  generic_kf_oven: {
    preciseDefinitionAr:
      'فرن التبخير الحراري لعينات كارل فيشر (Karl Fischer Thermal Evaporation Oven Sample Processor) هو وحدة تحضير مغلقة تسخّن العينات الصلبة أو غير الذائبة أو المتفاعلة جانبياً مع كواشف KF لتحرير رطوبتها كيميائياً ونقلها بغاز جاف إلى خلية المعايرة.',
    preciseDefinitionEn:
      'A Karl Fischer Oven Sample Processor thermally extracts bound or surface moisture from insoluble, viscous, or side-reacting solid matrices inside sealed headspace vials and sweeps it cleanly via dry carrier gas into the coulometric KF cell.',
    physicochemicalPrincipleAr:
      'تُختم العينة داخل قارورة زجاجية وتُسخن في الفرن (50–300 °C) فيتبخر الماء النقي دون تلامس الكبسولات أو الحديد أو الكيتونات مع الكاشف، وينقله تيار نيتروجين أو هواء جاف فائق النقاوة (نقطة ندى < −70 °C) عبر إبرة مزدوجة ساخنة.',
    physicochemicalPrincipleEn:
      'Heats sealed headspace vials (50–300 °C) to volatilize moisture exclusively, transferring water vapor via dried nitrogen/air carrier gas through a heated transfer line into the KF coulometer while leaving insoluble or interfering matrices behind.',
    governingStandards: ['USP <921> Oven Option', 'ASTM D6869 (Plastics)', 'ISO 15512'],
    keyApplications: [
      {
        sectorAr: 'الأدوية غير الذائبة والمجفدات (Pharma Solids & Stoppers)',
        sectorEn: 'Insoluble Tablets, Excipients & Rubber Stoppers',
        icon: '💊',
        titleAr: 'رطوبة الأقراص المغلفة، الجيلاتين، وسدادات المطاط المعقمة',
        titleEn: 'Moisture in Insoluble Tablets, Lyophilized Cakes & Elastomers',
        descriptionAr:
          'منع تلويث الخلية أو التفاعلات الجانبية عند فحص السواغات غير الذائبة، سدادات البيوتيل المطاطية، وأقراص المضادات الحيوية.',
        descriptionEn:
          'Extracting exact moisture from insoluble excipients, butyl rubber vial stoppers, and reactive APIs without fouling the KF cell.',
        standardCode: 'USP <921> / EP 2.5.32',
      },
      {
        sectorAr: 'البتروكيماويات والبلاستيك والشحوم (Polymers & Greases)',
        sectorEn: 'Resin Pellets & Lubricating Greases',
        icon: '🏭',
        titleAr: 'رطوبة حبيبات البوليمرات الهندسية والشحوم الثقيلة (ASTM D6869)',
        titleEn: 'ASTM D6869 Polymer Moisture & ASTM D6304 Greases',
        descriptionAr:
          'تعيين الرطوبة الحرجة في راتنجات البولي أميد والبولي كربونات وPET والشحوم المعدنية التي تذوب بصعوبة في الميثانول.',
        descriptionEn:
          'Determining trace moisture in nylon, PET, polycarbonate resins, and thick greases that cannot dissolve in methanol.',
        standardCode: 'ASTM D6869 / ISO 15512',
      },
      {
        sectorAr: 'الصناعات الغذائية (Food Powders & Starch)',
        sectorEn: 'Starch, Coffee, Spices & Confectionery',
        icon: '☕',
        titleAr: 'الماء المقيد في النشا، القهوة سريعة الذوبان، ومساحيق الطعام',
        titleEn: 'Trace Water in Starches, Freeze-Dried Foods & Spices',
        descriptionAr:
          'تحديد الرطوبة دون انسداد أقطاب البلاتين برواسب الكربوهيدرات أو تداخل مضادات الأكسدة مع اليود.',
        descriptionEn:
          'Preventing electrode fouling and iodine side-reactions when analyzing starches, instant coffee, milk powders, and botanicals.',
        standardCode: 'ISO 15512 / AOAC',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'مجال التسخين بالفرن', labelEn: 'Oven Temp Range', valueAr: '50 – 300 °C (متدرج للتشخيص أو ثابت Iso-Thermal)', valueEn: '50 – 300 °C (Gradient/Iso)' },
      { labelAr: 'تجفيف الغاز الناقل', labelEn: 'Dry Carrier Gas', valueAr: 'نيتروجين N₂ أو هواء مجفف بمناخل جزيئية (0–100 mL/min)', valueEn: 'Dry N₂ / Air (< 5 ppm H₂O)' },
      { labelAr: 'سعة المعالج الآلي', labelEn: 'Autosampler Carousel', valueAr: 'قرص آلي لـ 24–36 قارورة زجاجية محكمة الإغلاق', valueEn: '24–36 Sealed Vial Rack' },
      { labelAr: 'خط النقل الحراري', labelEn: 'Heated Transfer Line', valueAr: 'إبرة نقل مسخّنة تمنع تكثف البخار في الطريق للخلية', valueEn: 'Heated Anti-Condensation Line' },
    ],
  },

  generic_photometric_titrator: {
    preciseDefinitionAr:
      'جهاز المعايرة الضوئية الأوتوماتيكية (Automated Photometric Titration Station - DP5 Optrode) يكتشف تغير لون الكاشف أو تعكر المحلول موضوعياً عبر ليف بصري غاطس متعدد الأطوال الموجية بدلاً من تقدير العين البشرية.',
    preciseDefinitionEn:
      'An Automated Photometric Titration Station replaces subjective visual color-indicator judgment with a submersible multi-wavelength fiber-optic optrode (DP5 Phototrode) that records sharp absorbance/transmittance inflections.',
    physicochemicalPrincipleAr:
      'يسلط صمام LED مختار الطول الموجي (470–660 nm) ضوءه عبر فتحة مرآوية غاطسة داخل وعاء التفاعل؛ وعند نقطة التكافؤ يتحول لون الكاشف اللوني أو تتبدل العكارة فتنعكس إشارة الفوتون كمنحنى سيغمويدي حاد يُحدد مشتقتُه نقطة النهاية بدقة.',
    physicochemicalPrincipleEn:
      'Selectable LED wavelengths (470–660 nm) traverse a mirrored fiber-optic tip immersed in the stirred beaker; abrupt indicator color shifts or surfactant precipitation change transmittance, generating an objective derivative endpoint curve.',
    governingStandards: ['USP <541> Colorimetric', 'EP 2.2.20 / Complexometry', 'ISO 6059 (Water Hardness)', 'ASTM D5839'],
    keyApplications: [
      {
        sectorAr: 'تحليل المياه والبيئة (Water EDTA Hardness)',
        sectorEn: 'Automated Water Calcium/Magnesium Hardness',
        icon: '💧',
        titleAr: 'معايرة العسر الكلي والكالسيوم في المياه بالـ EDTA بدون خطأ بصري',
        titleEn: 'Objective EDTA Calcium & Total Water Hardness (ISO 6059)',
        descriptionAr:
          'رصد التحول الدقيق لكاشف Eriochrome Black T أو Calcon من الأحمر للنقي الأزرق دون أي خلاف بين المحللين.',
        descriptionEn:
          'Pinpointing sharp EBT/Calcon indicator transitions from wine-red to pure blue for total and Ca²⁺ water hardness.',
        standardCode: 'ISO 6059 / EPA 130.2',
      },
      {
        sectorAr: 'المستحضرات الدوائية (Pharma Colorimetric & Surfactants)',
        sectorEn: 'Pharmaceutical Complexometric & Non-Aqueous Indicators',
        icon: '💊',
        titleAr: 'معايرة أملاح الكالسيوم والماغنيسيوم والزنك والتوتال أسيد',
        titleEn: 'USP Complexometric Metals & Indicator-Based Pharma Assays',
        descriptionAr:
          'أتمتة المعايرات التي تشترط كواشف لونية دستورية أو في أوساط غير مائية ذات توصيلية ضعيفة جداً.',
        descriptionEn:
          'Automating compendial EDTA complexometric assays of Ca/Mg/Zn salts and non-aqueous indicator titrations.',
        standardCode: 'USP <541> / EP 2.5.11',
      },
      {
        sectorAr: 'الأغذية والمنظفات (Food & Surfactant QC)',
        sectorEn: 'Food Vitamin C, TAN/Color & Surfactant Titration',
        icon: '🍏',
        titleAr: 'تقدير فيتامين C (DCPIP)، والمنظفات السطحية الأيونية بالتعكر',
        titleEn: 'Turbidimetric Surfactants & Ascorbic Acid Colorimetry',
        descriptionAr:
          'قياس المنظفات الأنيونية والكاتيونية عبر منحنى العكارة الضوئي ومعايرة حمض الأسكوربيك في العصائر الملونة.',
        descriptionEn:
          'Determining ionic surfactant activity via turbidity endpoints and Vitamin C in colored beverages.',
        standardCode: 'ISO 2271 / AOAC 967.21',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الأطوال الموجية المدمجة', labelEn: 'Selectable Wavelengths', valueAr: '8 أطوال موجية (470, 520, 555, 574, 590, 620, 660 nm)', valueEn: '5–8 Wavelength LED (470–660 nm)' },
      { labelAr: 'المسبار البصري', labelEn: 'Submersible Optrode', valueAr: 'طرف زجاجي/ياقوتي مقاوم للمذيبات العضوية والأحماض', valueEn: 'Solvent-Resistant Glass/Sapphire' },
      { labelAr: 'الاستقلالية عن الأقطاب', labelEn: 'Ionic Independence', valueAr: 'مثالي للمحاليل الضعيفة التوصيل أو قليلة الأيونات', valueEn: 'Works in Zero-Conductance Media' },
      { labelAr: 'زمن الاستجابة', labelEn: 'Optical Response', valueAr: 'استجابة لحظية فورية أقل من 0.1 ثانية لكل قطرة', valueEn: '< 0.1 s Photometric Response' },
    ],
  },

  generic_ph_meter: {
    preciseDefinitionAr:
      'مقياس الأس الهيدروجيني والجهد المخبري البحثي (Research-Grade Benchtop pH / mV / ORP Meter) يقيس تركيز أيون الهيدروجين الفعّال وجهد الأكسدة والاختزال بدقة تصل إلى 0.001 pH باستخدام قطب غشاء زجاجي حساس ومجس حرارة مدمج.',
    preciseDefinitionEn:
      'A Research-Grade Benchtop pH / mV / ORP Meter measures hydrogen-ion activity and redox potential at up to 0.001 pH resolution via a high-impedance (> 10¹² Ω) glass membrane electrode paired with automatic ATC temperature compensation.',
    physicochemicalPrincipleAr:
      'ينشئ تبادل أيونات H⁺ عبر طبقة الجل السيليكاتية الرقيقة لغشاء القطب الزجاجي فرق جهد كهربائياً يلتزم نظرياً بميل نرنست (−59.16 mV لكل وحدة pH عند 25.0 °C)، وتُصحح الدائرة الميل والانزياح بمعايرة معايير NIST متعددة النقاط.',
    physicochemicalPrincipleEn:
      'Hydrated silica gel layers on the glass bulb develop a selective Nernstian EMF (−59.16 mV/pH at 25.0 °C) across a > 10¹² Ω input amplifier, automatically compensated for slope (95–105%) and offset (±30 mV) via NIST buffer calibration.',
    governingStandards: ['USP <791>', 'EP 2.2.3', 'EPA 150.1', 'ASTM D1293'],
    keyApplications: [
      {
        sectorAr: 'الرقابة الدوائية والمحاليل المنظمة (Pharma pH & Buffers)',
        sectorEn: 'Injectable, Ophthalmic & Mobile Phase pH',
        icon: '💊',
        titleAr: 'ضبط pH المحقونات وقطرات العيون والأطوار المتحركة (USP <791>)',
        titleEn: 'Compendial pH Verification of Parenterals & HPLC Buffers',
        descriptionAr:
          'معايرة المحاليل المنظمة لـ HPLC وأوساط الانحلال وضمان مطابقة pH المستحضرات الوريدية والعينية لمنع تهيج الأنسجة.',
        descriptionEn:
          'Verifying sterile injectable/ophthalmic monograph pH and adjusting phosphate/acetate buffers for reproducible HPLC retention.',
        standardCode: 'USP <791> / EP 2.2.3',
      },
      {
        sectorAr: 'جودة المياه والبيئة (Water & Effluent Monitoring)',
        sectorEn: 'Drinking Water, Wastewater & Soil pH',
        icon: '💧',
        titleAr: 'اختبارات مياه الشرب ومخارج المعالجة البيئية (EPA 150.1)',
        titleEn: 'Municipal Water Compliance & Soil Suspension pH',
        descriptionAr:
          'مراقبة توازن الكربونات والتآكل في شبكات مياه الشرب (6.5–8.5) وقياس pH المياه العادمة ومستخلصات التربة.',
        descriptionEn:
          'Continuous QC of drinking water distribution pH, wastewater discharge limits, and agricultural/environmental soil extracts.',
        standardCode: 'EPA 150.1 / ASTM D1293',
      },
      {
        sectorAr: 'سلامة الأغذية والبتروكيماويات والسريرية (Food, Petrochem & Clinical)',
        sectorEn: 'Food HACCP, Sour Water & Clinical Media',
        icon: '🍏',
        titleAr: 'حفظ الأغذية (pH < 4.6)، المياه الحامضية النفطية، وكواشف المختبر',
        titleEn: 'Food Fermentation/HACCP, Refinery Sour Water & Clinical Reagents',
        descriptionAr:
          'تأكيد حاجز الحموضة الآمن ضد التسمم الغذائي في المعلبات والألبان، وقياس pH مياه الغسيل في المصافي والأوساط الحيوية.',
        descriptionEn:
          'Monitoring critical pH < 4.6 acidification limits in preserved foods, refinery aqueous condensates, and clinical buffer prep.',
        standardCode: 'FDA 21 CFR 114 / ISO 17025',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الدقة والوضوح', labelEn: 'pH Resolution & Accuracy', valueAr: '0.001 pH (دقة ±0.002 pH / ±0.1 mV ORP)', valueEn: '0.001 pH (±0.002)' },
      { labelAr: 'معايرة الدساتير', labelEn: 'Buffer Calibration', valueAr: 'من نقطتين إلى 5 نقاط NIST (1.68, 4.01, 7.00, 10.01, 12.45)', valueEn: 'Up to 5-Point NIST/DIN' },
      { labelAr: 'مؤشرات سلامة القطب', labelEn: 'Electrode Diagnostics', valueAr: 'مراقبة الميل (95–105%) وجهد الصفر (±30 mV)', valueEn: 'Slope 95–105% / Offset ±30 mV' },
      { labelAr: 'تعويض الحرارة', labelEn: 'ATC Compensation', valueAr: 'مجس Pt1000 / NTC تلقائي (−5 إلى +105 °C)', valueEn: 'Automatic Pt1000 ATC' },
    ],
  },

  generic_conductivity_meter: {
    preciseDefinitionAr:
      'مقياس التوصيلية الكهربائية والمقاومة النوعية للمياه الصيدلانية (Pharmaceutical Water Conductivity, Resistivity & TDS Meter) يقيس قدرة المحاليل والمياه فائقة النقاء على نقل التيار الكهربائي باستخدام أقطاب تيتانيوم أو بلاتين مع ضبط دقيق لثابت الخلية.',
    preciseDefinitionEn:
      'A Pharmaceutical Water Conductivity & Resistivity Meter measures electrolytic conductance (µS/cm) and ultrapure water resistivity (up to 18.2 MΩ·cm) using phase-sensitive AC excitation and NIST-calibrated 2-pole titanium or 4-pole platinum cells.',
    physicochemicalPrincipleAr:
      'يُطبق جهد تيار متناوب عالي التردد لمنع استقطاب الأقطاب وتحلل الماء، وتُحسب التوصيلية النوعية κ = G × K_cell (حاصل ضرب التوصيل المقاس في ثابت الخلية المعاير عند 25.0 °C أو غير المعوض للمرحلة الأولى USP <645>).',
    physicochemicalPrincipleEn:
      'Applies phase-sensitive AC excitation across fixed-geometry electrodes to avoid polarization, calculating conductivity κ = G × K_cell and enabling uncompensated Stage 1 checks vs 25 °C temperature-compensated readings.',
    governingStandards: ['USP <645>', 'EP 2.2.38 / Purified Water', 'ASTM D1125', 'ISO 7888'],
    keyApplications: [
      {
        sectorAr: 'المياه الصيدلانية PW و WFI (USP <645> Compliance)',
        sectorEn: 'Purified Water & WFI 3-Stage Release',
        icon: '💊',
        titleAr: 'اختبار المراحل الثلاث الإلزامي لمياه الحقن (≤ 1.3 µS/cm عند 25 °C)',
        titleEn: 'USP <645> Stage 1–3 Verification for PW & WFI Loops',
        descriptionAr:
          'قياس التوصيلية غير المعوضة حرارياً في المرحلة الأولى، والتحقق المغلق في المرحلة الثانية (≤ 2.1 µS/cm) والموازنة مع pH في الثالثة.',
        descriptionEn:
          'Executing uncompensated Stage 1, sealed 25 °C equilibrated Stage 2 (≤ 2.1 µS/cm), and pH-referenced Stage 3 WFI water audits.',
        standardCode: 'USP <645> / EP Purified Water',
      },
      {
        sectorAr: 'جودة المياه البيئية والملوحة (Environmental Salinity/TDS)',
        sectorEn: 'Groundwater, Effluent & TDS Monitoring',
        icon: '💧',
        titleAr: 'مراقبة إجمالي الأملاح الذائبة (TDS) وتملح المياه الجوفية',
        titleEn: 'Drinking Water TDS, Effluent Salinity & Boiler Blowdown',
        descriptionAr:
          'فحص ملوحة مياه الشرب ومخارج محطات التحلية ومراقبة فعالية المبادلات الأيونية في المختبرات والغلايات.',
        descriptionEn:
          'Monitoring drinking water TDS, industrial wastewater conductivity, and deionization resin exhaustion across labs and boilers.',
        standardCode: 'EPA 120.1 / ISO 7888',
      },
      {
        sectorAr: 'التحقق من المياه السريرية والغذائية (Clinical & CIP Rinse)',
        sectorEn: 'CLSI Clinical Water & Food CIP Control',
        icon: '🏥',
        titleAr: 'اعتماد مياه أجهزة الكيمياء السريرية والغسيل المكاني (CIP)',
        titleEn: 'CLSI CLRW (≤ 0.1 µS/cm) Water & Beverage CIP Rinse End',
        descriptionAr:
          'التأكد من بلوغ المياه المستخدمة في محللات الكيمياء والمناعة السريرية مقاومة ≥ 10 MΩ·cm، وكشف بقايا القلوي في غسيل خطوط الأغذية.',
        descriptionEn:
          'Verifying CLRW ultrapure water (≥ 10 MΩ·cm) for clinical chemistry analyzers and final caustic rinse clearance in food CIP.',
        standardCode: 'CLSI C3-A4 / ISO 3696',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق التوصيلية والمقاومة', labelEn: 'Conductivity / Resistivity', valueAr: '0.001 µS/cm – 2,000 mS/cm • حتى 18.2 MΩ·cm', valueEn: '0.001 µS/cm – 2000 mS/cm' },
      { labelAr: 'أنواع الخلايا المتاحة', labelEn: 'Measurement Cells', valueAr: 'خلية تدفق تيتانيوم (K=0.1/0.01) + خلية 4 أقطاب (K=1.0)', valueEn: 'K=0.01/0.1 Ti Flow & 4-Pole Pt' },
      { labelAr: 'ضبط وضع الدستور', labelEn: 'USP <645> Mode', valueAr: 'وضع خاص لقراءة Non-Compensated + جدول مقارنة مدمج', valueEn: 'Built-In USP <645> Table Mode' },
      { labelAr: 'المعايرة القياسية', labelEn: 'Cell Verification', valueAr: 'معايرة بمحلول KCl القياسي المرجعي ±0.5% عند 25.0 °C', valueEn: 'NIST 1413 / 84 µS/cm KCl Cal' },
    ],
  },

  generic_ise_meter: {
    preciseDefinitionAr:
      'محلل الأيونات الانتقائي (Ion-Selective Electrode - ISE Meter) هو جهاز قياس كهروكيميائي مباشر يقيس التركيز الأيوني الحر لـ الفلورايد، النترات، الأمونيوم، الصوديوم، الكلوريد، الكالسيوم أو السيانيد من أجزاء المليون حتى النسب المئوية.',
    preciseDefinitionEn:
      'An Ion-Selective Electrode (ISE) Analyzer quantifies free dissolved ion concentrations—including fluoride, nitrate, ammonia, chloride, sodium, calcium, and cyanide—directly in aqueous extracts or turbid samples via selective membrane potentiometry.',
    physicochemicalPrincipleAr:
      'يولّد الغشاء الانتقائي (بلورة صلبة مثل LaF₃ للفلورايد، أو مبادل أيوني بوليمري، أو غشاء نفاذ للغاز) فرق جهد لوغاريتمي وفق معادلة نيكولسكي-أيزنمان بعد تثبيت القوة الأيونية بمحلول TISAB.',
    physicochemicalPrincipleEn:
      'Develops a selective logarithmic Nernstian EMF (59.16/z mV per decade) across solid-state crystal (LaF₃), PVC ionophore, or gas-permeable membranes; total ionic strength adjustor (TISAB) maintains constant activity coefficients.',
    governingStandards: ['EPA 340.2 (Fluoride)', 'AOAC 986.26', 'USP ISE Monographs', 'ASTM D1179'],
    keyApplications: [
      {
        sectorAr: 'المياه والبيئة (Water Fluoride, Ammonia & Nitrate)',
        sectorEn: 'Drinking Water Fluoride & Wastewater Ammonia',
        icon: '💧',
        titleAr: 'قياس الفلورايد والأمونيا والنترات والسيانيد في المياه (EPA)',
        titleEn: 'EPA 340.2 Fluoride, Ammonia & Nitrate Compliance Testing',
        descriptionAr:
          'تعيين تركيز أيون الفلورايد في مياه الشرب (0.7–1.5 mg/L)، والأمونيوم والنترات في مياه الصرف الصحي دون حاجة للترشيح المعقد.',
        descriptionEn:
          'Direct potentiometric quantitation of drinking water fluoride (LaF₃ probe) and wastewater ammonia/nitrate even in colored water.',
        standardCode: 'EPA 340.2 / 350.3 / ISO 10359',
      },
      {
        sectorAr: 'الأغذية والمشروبات (Food Sodium, Chloride & Nitrate)',
        sectorEn: 'Food Salt (Na⁺/Cl⁻) & Nitrate Curing',
        icon: '🧂',
        titleAr: 'تحديد الصوديوم والكلوريد والنترات في منتجات الأغذية والألبان',
        titleEn: 'Direct Sodium/Salt Content & Potassium/Nitrate in Food',
        descriptionAr:
          'القياس السريع للصوديوم والملح في الأجبان واللحوم والصلصات دون حرق العينة أو استخدام مذيبات خطرة.',
        descriptionEn:
          'Fast direct measurement of sodium, chloride, potassium, and curing nitrate in dairy, meats, beverages, and baby foods.',
        standardCode: 'AOAC / ISO Food ISE',
      },
      {
        sectorAr: 'الصناعات الدوائية ومعاجين الأسنان (Pharma Fluoride & Calcium)',
        sectorEn: 'Toothpaste Fluoride & Excipient Ion Checks',
        icon: '💊',
        titleAr: 'تقدير الفلورايد الحر والكالسيوم والبروميد في المستحضرات',
        titleEn: 'Available Fluoride in Dental Formulations & Salt Ions',
        descriptionAr:
          'قياس الفلورايد الفعال في معاجين الأسنان وغسولات الفم، وأيونات الكالسيوم أو البوتاسيوم في المحاليل الصيدلانية.',
        descriptionEn:
          'Determining bioavailable fluoride ion in oral care preparations and trace chloride/calcium/potassium in pharma liquids.',
        standardCode: 'USP <411> / Monograph ISE',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق التركيز الأيوني', labelEn: 'Concentration Range', valueAr: '0.01 mg/L (ppm) إلى 100,000 mg/L (متعدد الوحدات)', valueEn: '0.01 ppm – 100,000 ppm' },
      { labelAr: 'طرق التحليل المدمجة', labelEn: 'Analytical Modes', valueAr: 'مباشر، إضافة قياسية (Known Addition)، وإضافة عينة', valueEn: 'Direct & Known Addition' },
      { labelAr: 'تقنية الأغشية', labelEn: 'Membrane Types', valueAr: 'بلوري صلب (F⁻, Cl⁻, CN⁻)، PVC (Ca²⁺, NO₃⁻)، وغازي NH₃', valueEn: 'Crystal, PVC & Gas-Sensing' },
      { labelAr: 'التحقق من الميل', labelEn: 'Nernstian Slope Audit', valueAr: 'عرض آلي لميل الإشارة (54–60 mV/dec لأحادي التكافؤ)', valueEn: '54–60 mV/dec Validation' },
    ],
  },

  generic_toc_analyzer: {
    preciseDefinitionAr:
      'محلل الكربون العضوي الكلي (Total Organic Carbon - TOC Analyzer) يقيس إجمالي التلوث العضوي الكربوني في المياه الصيدلانية ومياه الشرب والغلايات حتى 0.5 ppb عن طريق أكسدة المركبات العضوية إلى ثاني أكسيد الكربون CO₂ وقياسه بانتقائية.',
    preciseDefinitionEn:
      'A Total Organic Carbon (TOC) Analyzer quantifies organic carbon contamination down to 0.5 ppb by oxidizing dissolved organic molecules into CO₂ (via UV-persulfate or high-temperature combustion) and measuring CO₂ via membrane conductivity or NDIR.',
    physicochemicalPrincipleAr:
      'تُحمّض العينة أولاً لإزالة الكربون غير العضوي (TIC/CO₃²⁻)، ثم تؤكسد المركبات العضوية بجذور الهيدروكسيل والكبريتات تحت أشعة UV (185/254 nm) أو الاحتراق الحفزي إلى CO₂ الذي يعبر غشاء ePTFE الانتقائي ليُقاس بتوصيليه التفاضلية أو الأشعة تحت الحمراء.',
    physicochemicalPrincipleEn:
      'Inorganic carbon (TIC) is stripped after acidification, while organic molecules are oxidized by UV-persulfate radicals or catalytic combustion into CO₂; gas-permeable ePTFE membrane conductivity or NDIR quantifies resulting CO₂ cleanly.',
    governingStandards: ['USP <643>', 'EP 2.2.44', 'EPA 415.3 / 9060A', 'ASTM D4839'],
    keyApplications: [
      {
        sectorAr: 'المياه الصيدلانية والتحقق من التنظيف (Pharma PW/WFI & Cleaning)',
        sectorEn: 'PW/WFI Compliance & Cleaning Validation',
        icon: '💊',
        titleAr: 'ضمان حد ≤ 500 ppb لمياه الحقن ومسحات التحقق من النظافة (USP <643>)',
        titleEn: 'USP <643> ≤ 500 ppb Water Release & Cleaning Validation Swabs',
        descriptionAr:
          'الفحص الدستوري اليومي لمياه WFI/PW واجتياز اختبار مطابقة النظام بالسكروز والبنزوكينون (85–115%)، وقياس بقايا المواد الفعالة على المسحات.',
        descriptionEn:
          'Mandatory < 500 ppb organic carbon release for PW/WFI loops (with USP sucrose/benzoquinone SST) and non-specific swab cleaning validation.',
        standardCode: 'USP <643> / EP 2.2.44',
      },
      {
        sectorAr: 'مياه الشرب والبيئة (Water Treatment & DBP Control)',
        sectorEn: 'Drinking Water NOM & Wastewater Compliance',
        icon: '💧',
        titleAr: 'رصد المادة العضوية المكونة لمسرطنات الكلور (THMs) ومياه الصرف',
        titleEn: 'EPA 415.3 TOC Removal for Disinfection Byproduct Control',
        descriptionAr:
          'قياس فعالية محطات المعالجة في إزالة المواد العضوية الطبيعية قبل الكلورة، ومراقبة الحمل العضوي لمياه الصرف.',
        descriptionEn:
          'Measuring TOC removal efficiency prior to chlorination to minimize trihalomethanes and tracking industrial effluent organic load.',
        standardCode: 'EPA 415.3 / ISO 8245',
      },
      {
        sectorAr: 'البتروكيماويات والأغذية (Boiler Condensate & Food CIP)',
        sectorEn: 'Condensate Hydrocarbon Leaks & Food CIP',
        icon: '🏭',
        titleAr: 'كشف تسربات الهيدروكربون لمياه المراجل وتحقق شطف خطوط الأغذية',
        titleEn: 'Refinery Boiler Condensate Leak Detection & Beverage Rinse QC',
        descriptionAr:
          'الحماية المبكرة لغلايات محطات الطاقة والمصافي من تسرب الزيوت والمذيبات لخطوط التكاثف، وضمان خلو خطوط العصائر من المنظفات.',
        descriptionEn:
          'Detecting trace oil/solvent leaks into petrochemical steam condensate and verifying zero organic detergent residue after food CIP.',
        standardCode: 'ASTM D4839 / Food CIP',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى وحد الكشف', labelEn: 'Range & Sensitivity', valueAr: '0.5 ppb – 50,000 ppb (50 ppm) أو أعلى بالاحتراق', valueEn: '0.5 ppb – 50+ ppm' },
      { labelAr: 'كفاءة أكسدة النظام (SST)', labelEn: 'USP <643> SST Recovery', valueAr: 'كفاءة استرداد بنزوكينون/سكروز 85% – 115%', valueEn: '85–115% SST Compliant' },
      { labelAr: 'تقنية الفصل', labelEn: 'CO₂ Detection Tech', valueAr: 'مقياس توصيل غشائي انتقائي ePTFE أو NDIR', valueEn: 'Membrane Cond. / NDIR' },
      { labelAr: 'التمييز الرقمي', labelEn: 'Carbon Channels', valueAr: 'قنوات متزامنة TC و TIC و TOC (TC − TIC)', valueEn: 'Simultaneous TC, TIC, TOC' },
    ],
  },

  generic_dissolved_oxygen_meter: {
    preciseDefinitionAr:
      'مقياس الأكسجين المذاب البصري والـ BOD (Optical Luminescence LDO & Polarographic DO Meter) يقيس تركيز الأكسجين الجزيئي المذاب في الماء والمشروبات والمفاعلات الحيوية (mg/L أو % إشباع) دون استهلاك الأكسجين أو الحاجة لجريان مستمر في النمط البصري.',
    preciseDefinitionEn:
      'An Optical Luminescence (LDO) & Polarographic Dissolved Oxygen / BOD Meter measures dissolved O₂ concentration (0.00–50.0 mg/L or % saturation) for wastewater BOD₅ testing, beverage shelf-life control, and bioprocess monitoring.',
    physicochemicalPrincipleAr:
      'في الحساس البصري LDO يثير ضوء LED أزرق صبغة لومينوفور بلاتينية/روثينيوم؛ تصطدم جزيئات O₂ بالصبغة المثارة فتخمد تألقها وتقلص عمر الفلورة وفق معادلة ستيرن-فولمر (τ₀/τ = 1 + Ksv·[O₂]) دون استهلاك أو إتلاف للعينة.',
    physicochemicalPrincipleEn:
      'Optical LDO sensors excite a platinum/ruthenium luminophore layer with blue LED pulses; dissolved oxygen quenches excited-state lifetime inversely to partial pressure per Stern-Volmer kinetics without consuming O₂ or requiring stir flow.',
    governingStandards: ['EPA 405.1 (BOD₅)', 'ISO 5815-1', 'ASTM D888', 'ASBC Beverage O₂'],
    keyApplications: [
      {
        sectorAr: 'الرقابة البيئية ومعالجة المياه (Wastewater BOD₅ & Rivers)',
        sectorEn: '5-Day Biochemical Oxygen Demand (BOD₅)',
        icon: '🌊',
        titleAr: 'قياس الطلب الحيوي للأكسجين BOD₅ وجودة الأنهار وتربية الأسماك',
        titleEn: 'EPA/ISO 5-Day BOD Bottle Incubations & Surface Water Profiling',
        descriptionAr:
          'قياس الأكسجين المذاب الأولي والنهائي بعد 5 أيام تحضين عند 20.0 °C لتحديد التلوث العضوي القابل للتحلل في محطات الصرف.',
        descriptionEn:
          'Measuring initial and day-5 dissolved O₂ depletion in sealed 300 mL BOD bottles at 20 °C to quantify wastewater organic load.',
        standardCode: 'EPA 405.1 / ISO 5815-1',
      },
      {
        sectorAr: 'صناعة المشروبات والأغذية (Beverage Headspace O₂)',
        sectorEn: 'Beverage, Wine & Juice Oxidation Control',
        icon: '🍾',
        titleAr: 'مراقبة الأكسجين المذاب لمنع أكسدة العصائر والنبيذ والمشروبات',
        titleEn: 'Controlling Dissolved O₂ to Protect Flavor & Shelf Life',
        descriptionAr:
          'تحديد مستويات O₂ النزرة (ppb/ppm) في خطوط التعبئة لمنع تغير اللون والطعم ونقصان فيتامين C.',
        descriptionEn:
          'Verifying low dissolved oxygen during bottling to prevent ascorbic-acid oxidation, browning, and spoilage.',
        standardCode: 'ASBC / OIV Method',
      },
      {
        sectorAr: 'التخمر الدوائي والتقنية الحيوية (Biopharma Fermentation)',
        sectorEn: 'Bioreactor & Vaccine Culture Oxygenation',
        icon: '🧬',
        titleAr: 'مراقبة إشباع الأكسجين المذاب في مزارع البكتيريا والخلايا',
        titleEn: 'Verifying Aerobiosis & DO Calibration in Bioreactors',
        descriptionAr:
          'فحص وفحص مواءمة حساسات المخمرات الحيوية لإنتاج المضادات الحيوية واللقاحات ومحاليل التغذية المعقمة.',
        descriptionEn:
          'Checking dissolved O₂ levels and calibrating inline bioprocess probes during aerobic fermentation and cell culture.',
        standardCode: 'ASTM D888 / Bioprocess QC',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'مجال القياس البصري', labelEn: 'DO Measuring Range', valueAr: '0.00 – 20.00 mg/L (حتى 50 mg/L) • 0 – 200% إشباع', valueEn: '0.00 – 50.0 mg/L' },
      { labelAr: 'دقة القراءة', labelEn: 'Resolution & Accuracy', valueAr: '±0.1 mg/L (< 8 mg/L) • استجابة T90 خلال < 30 ث', valueEn: '±0.1 mg/L (< 30 s T90)' },
      { labelAr: 'ثبات الغطاء البصري', labelEn: 'LDO Cap Maintenance', valueAr: 'لا يتطلب تغيير إلكتروليت ولا تدفق تحريك المستهلك للقطب', valueEn: 'No Electrolyte / Zero Flow Need' },
      { labelAr: 'التعويض الآلي', labelEn: 'Compensation Sensors', valueAr: 'بارومتر مدمج لتصحيح الضغط الجوي + تصحيح الملوحة والحرارة', valueEn: 'Built-In Barometer + Salinity' },
    ],
  },

  generic_thermostatic_water_bath: {
    preciseDefinitionAr:
      'الحمام المائي الحراري الدقيق (Precision Circulating Thermostatic Calibration Water Bath) هو خزان معزول ومضبوط بدائرة تدوير قسرية وحساس PID فائق الاستقرار لتثبيت حرارة العينات وخلايا المعايرة عند 25.00 ± 0.02 °C أو 37.00 °C.',
    preciseDefinitionEn:
      'A Precision Circulating Thermostatic Water Bath combines forced-convection impeller circulation with PID heating control to hold liquid samples, KCl conductivity reference cells, and serological tubes isothermal within ±0.02–0.05 °C.',
    physicochemicalPrincipleAr:
      'يقوم الدافع التدويري بتحريك الماء عبر المبادِل الحراري ليُزيل التدرجات الحرارية داخل الحوض، بينما يضبط متحكم PID نبضات السخان بالاعتماد على حساس Pt100 لتوفير بيئة حرارية متجانسة تماماً.',
    physicochemicalPrincipleEn:
      'An integrated circulator pump eliminates thermal stratification across the stainless tank while a Pt100-driven PID controller modulates heater duty cycles to achieve ±0.02 °C temporal and spatial uniformity.',
    governingStandards: ['USP <645> (25.0 °C Stage 2)', 'ASTM D445 Bath Equilibration', 'DIN 12876'],
    keyApplications: [
      {
        sectorAr: 'المعايرة الدوائية والتوصيلية (Pharma 25.0 °C Calibration)',
        sectorEn: '25.0 °C Conductivity & Refractometry Loops',
        icon: '💊',
        titleAr: 'موازنة خلايا KCl واختبار المرحلة الثانية لمياه WFI عند 25.0 °C',
        titleEn: 'Equilibrating USP <645> Stage 2 Water & Reference KCl Standards',
        descriptionAr:
          'تثبيت حرارة عينات المياه وقياسات التوصيلية واللزوجة والـ pH عند الدرجة المرجعية 25.0 °C أو 20.0 °C دون أي تذبذب.',
        descriptionEn:
          'Stabilizing WFI samples and NIST KCl standards at strictly 25.0 °C to eliminate the ~2%/°C conductivity temperature coefficient.',
        standardCode: 'USP <645> / DIN 12876',
      },
      {
        sectorAr: 'المختبرات السريرية والحيوية (Clinical 37 °C Incubation)',
        sectorEn: 'Serology, Coagulation & Enzyme Warming',
        icon: '🩸',
        titleAr: 'تحضين الأمصال وتفاعلات التخثر والإنزيمات عند 37.0 °C',
        titleEn: '37.0 °C Blood-Bank Crossmatch, Enzymatic & Media Tempering',
        descriptionAr:
          'تدفئة أوساط الزرع والأجار المصهور عند 45–50 °C، وإجراء اختبارات فصائل الدم والإنزيمات السريرية عند 37.0 °C.',
        descriptionEn:
          'Tempering molten agar media (45–50 °C) and incubating 37.0 °C immunohematology and enzyme kinetic tubes.',
        standardCode: 'CLSI / ISO 15189',
      },
      {
        sectorAr: 'البتروكيماويات والأغذية (Petrochem & Food Conditioning)',
        sectorEn: 'Oil Conditioning & Food Sample Heating',
        icon: '🛢️',
        titleAr: 'تهيئة الزيوت والدهون والشوكولا قبل قياس الكثافة واللزوجة',
        titleEn: 'Isothermal Conditioning of Oils, Fuels, Honey & Fats',
        descriptionAr:
          'صهر الشوكولا والدهون الحيوانية أو تثبيت حرارة أنابيب الكثافة والانكسار واللزوجة في مختبرات البترول والأغذية.',
        descriptionEn:
          'Pre-conditioning viscous oils, fats, honey, and petroleum distillates to exact test temperatures prior to viscosity/density runs.',
        standardCode: 'ASTM / AOAC Prep',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى والثبات الحراري', labelEn: 'Temp Range & Stability', valueAr: '+5 °C فوق المحيط حتى 99.9 °C (ثبات ±0.02 – 0.05 °C)', valueEn: 'Ambient+5 to 99.9 °C (±0.02 °C)' },
      { labelAr: 'تجانس الحوض', labelEn: 'Spatial Uniformity', valueAr: 'تدوير قسري يضمن تباين ≤ ±0.05 °C بين الزوايا', valueEn: '≤ ±0.05 °C Uniformity' },
      { labelAr: 'التجهيزات الواقية', labelEn: 'Safety Interlocks', valueAr: 'فصل تلقائي عند انخفاض مستوى الماء أو الحرارة الزائدة Class III', valueEn: 'Low-Liquid & Over-Temp Cutoff' },
      { labelAr: 'تغذيـة الأجهزة الخارجية', labelEn: 'External Loop Ports', valueAr: 'منافذ مضخة تدوير خارجية للريفرإكتوميتر أو البولاريميتر', valueEn: 'External Closed-Loop Circulation' },
    ],
  },

  generic_ich_climatic_chamber: {
    preciseDefinitionAr:
      'مقصورة الثبات المناخي ICH Q1A(R2) (Climatic Stability Chamber) هي خزانة بيئية فائقة الدقة تحافظ على استقرار طويل الأمد ومستمر لدرجة الحرارة والرطوبة النسبية مع تسجيل رقمي موثق لدراسات تحديد عمر الصلاحية الدوائية والغذائية.',
    preciseDefinitionEn:
      'An ICH Q1A(R2) Climatic Stability Chamber is a walk-in or reach-in controlled-environment cabinet engineered to sustain continuous long-term, intermediate, and accelerated temperature/humidity setpoints for validated shelf-life expiration studies.',
    physicochemicalPrincipleAr:
      'يعمل مبرد متناسب ومبخر لا بخاري بالبخار النقي مع مجسات رطوبة سعوية (Capacitive RH) ومجسات حرارة Pt100 عبر تحكم PID متواصل لمنع التكاثف وتثبيت النشاط الحراري والرطوبي بدقة ±0.5 °C و ±2.0% RH.',
    physicochemicalPrincipleEn:
      'Proportional refrigeration, ultrasonic/steam vapor humidification, and PID-regulated laminar airflow maintain tight spatial uniformity (±0.5 °C, ±2.0% RH) continuously for 6 to 60 months with automated alarm redundancy.',
    governingStandards: ['ICH Q1A(R2)', 'WHO Climatic Zones I–IVb', 'FDA 21 CFR Part 11', 'USP <1150>'],
    keyApplications: [
      {
        sectorAr: 'تحديد الصلاحية الدوائية (Pharma Shelf-Life Studies)',
        sectorEn: 'ICH Long-Term, Intermediate & Accelerated Studies',
        icon: '💊',
        titleAr: 'دراسات الثبات عند 25/60% و 30/65% و 30/75% و 40/75% (ICH Q1A)',
        titleEn: 'Continuous 25°C/60%RH, 30°C/75%RH & 40°C/75%RH Storage',
        descriptionAr:
          'اعتماد تاريخ انتهاء الصلاحية الرسمي (2–5 سنوات) للأدوية ومراقبة تفكك المادة الفعالة وتغير الانحلال في مناطق المناخ الحارة والرطبة (Zone IVb).',
        descriptionEn:
          'Validating commercial expiration dating (Zones I–IVb) across real-time (25/60, 30/75) and 6-month accelerated (40/75) pulls.',
        standardCode: 'ICH Q1A(R2) / WHO TRS 1010',
      },
      {
        sectorAr: 'التغليف الدوائي ومقاومة الرطوبة (Packaging Barrier QC)',
        sectorEn: 'Container Moisture Barrier & In-Use Stability',
        icon: '📦',
        titleAr: 'اختبار نفاذية بخار الماء (WVTR) عبر الأشرطة والعبوات',
        titleEn: 'Blister & HDPE Bottle Moisture Ingress Qualification',
        descriptionAr:
          'التحقق من قدرة الأشرطة الدوائية والعبوات البلاستيكية على حماية الأقراص الماصة للرطوبة في الظروف المدارية الحارة.',
        descriptionEn:
          'Challenging Alu-PVC blisters and desiccant-capped bottles under 40 °C / 75% RH to verify moisture barrier performance.',
        standardCode: 'USP <671> / ICH Q1A',
      },
      {
        sectorAr: 'الأغذية والمكملات ومستحضرات التجميل (Food, Nutraceutical & Environmental)',
        sectorEn: 'Food Shelf-Life & Material Weathering',
        icon: '🍏',
        titleAr: 'تقدير العمر التخزيني للمكملات الغذائية والكريمات والمواد البيئية',
        titleEn: 'Accelerated Shelf-Life of Foods, Probiotics & Cosmetics',
        descriptionAr:
          'دراسة ثبات القوام والفيتامينات والبروبيوتيك واللون في المكملات الغذائية ومستحضرات التجميل ومواد البناء والترشيح.',
        descriptionEn:
          'Tracking vitamin retention, probiotic viability, emulsion stability, and packaging durability in foods and cosmetics.',
        standardCode: 'ASTM F1980 / ISO 17025',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى الحراري والرطوبي', labelEn: 'Operating Setpoints', valueAr: '5 – 65 °C (±0.3–0.5 °C) • 10 – 85% RH (±1.5–2.0%)', valueEn: '5–65 °C (±0.5 °C) / 10–85% RH' },
      { labelAr: 'تغذية المياه والتعقيم', labelEn: 'Humidity Water Feed', valueAr: 'تغذية أوتوماتيكية بماء منقى RO/DI لمنع تكلس السخانات', valueEn: 'Purified RO/DI Closed Loop' },
      { labelAr: 'البيانات والسجلات', labelEn: '21 CFR Part 11 SCADA', valueAr: 'تسجيل مستمر مشفر + بطارية احتياطية + رسائل إنذار SMS', valueEn: '21 CFR Part 11 + SMS Alarms' },
      { labelAr: 'توزع الهواء المعماري', labelEn: 'Airflow Uniformity', valueAr: 'مراوح طرد هادئة تضمن تجانس كل الرفوف دون تعريض مباشر', valueEn: 'Laminar Horizontal Airflow' },
    ],
  },

  generic_photostability_chamber: {
    preciseDefinitionAr:
      'مقصورة الثبات الضوئي ICH Q1B (Photostability Test Chamber) هي خزانة اختبار متخصصة تعرّض الأدوية ومستحضرات التجميل لجرعات معايرة بدقة من الأشعة فوق البنفسجية القريبة (UV-A) والضوء الأبيض المرئي لتقييم الحساسية الضوئية وكفاءة العبوة الواقية.',
    preciseDefinitionEn:
      'An ICH Q1B Photostability Chamber exposes drug substances, finished formulations, and packaging to calibrated Cool-White fluorescent (D65/ID65) visible light and Near-UV (320–400 nm) radiation while strictly regulating chamber temperature at 25.0 °C.',
    physicochemicalPrincipleAr:
      'تُصدر مصابيح متوازنة الطيف فيضاً ضوئياً يجمع ≥ 1.2 مليون لوكس·ساعة من الضوء المرئي و ≥ 200 وات·ساعة/م² من طاقة UV-A (مُتحقق منها كيميائياً بأكتينومترية الكينين وفق ICH Q1B الخيار الثاني) بالتوازي مع عينة ضابطة مغطاة بالألومنيوم لعزل الأثر الحراري.',
    physicochemicalPrincipleEn:
      'Dual-bank Cool-White and UV-A lamps deliver ≥ 1.2 million lux·hours visible illumination and ≥ 200 W·h/m² near-UV energy (verified by calibrated sensors and 2% quinine hydrochloride chemical actinometry) alongside foil-wrapped dark thermal controls.',
    governingStandards: ['ICH Q1B Option 2', 'USP <1150>', '21 CFR Part 11'],
    keyApplications: [
      {
        sectorAr: 'التطوير الدوائي والإجهاد الضوئي (Pharma ICH Q1B Confirmatory)',
        sectorEn: 'API & Finished Product Photostability',
        icon: '☀️',
        titleAr: 'اختبار الثبات الضوئي التأكيدي والقسري (Option 2)',
        titleEn: 'ICH Q1B Confirmatory ≥ 1.2M lux·h & 200 W·h/m² Testing',
        descriptionAr:
          'تحديد هل تتفكك المادة الفعالة بالضوء وما هي نواتج التفكك الضوئي (Photodegradants) لوضع تحذير "يحفظ بعيداً عن الضوء" في النشرة الدوائية.',
        descriptionEn:
          'Evaluating light-induced impurity formation in exposed APIs and finished dosage forms to substantiate photoprotection labeling.',
        standardCode: 'ICH Q1B Option 2',
      },
      {
        sectorAr: 'تأهيل العبوات الواقية من الضوء (Protective Packaging)',
        sectorEn: 'Amber Glass & Opaque Blister Validation',
        icon: '📦',
        titleAr: 'إثبات حماية الزجاج الكهرماني وأشرطة الألمنيوم Alu-Alu',
        titleEn: 'Qualifying Amber Vials, UV-Blocking Cartons & Alu-Alu Blisters',
        descriptionAr:
          'مقارنة التحلل بين العينة المكشوفة والعينة داخل العبوة التسويقية والعينة المغلفة برقائق الألمنيوم (Dark Control).',
        descriptionEn:
          'Comparing exposed API vs immediate pack vs marketing carton vs aluminum-foil dark control to prove package photoprotection.',
        standardCode: 'ICH Q1B Step-by-Step',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'جرعة الضوء المرئي', labelEn: 'Visible Exposure Spec', valueAr: '≥ 1.2 مليون lux·h (مصابيح D65 / Cool White)', valueEn: '≥ 1.2M lux·h (D65 / Vis)' },
      { labelAr: 'جرعة UV-A القريبة', labelEn: 'Near-UV Energy Spec', valueAr: '≥ 200 W·h/m² في المجال 320–400 nm (قمة 350–365 nm)', valueEn: '≥ 200 W·h/m² (320–400 nm)' },
      { labelAr: 'التحقق الأكتينومتري', labelEn: 'Chemical Actinometry', valueAr: 'معايرة بمحلول Quinine HCl 2% w/v (ΔA400 ≥ 0.5)', valueEn: '2% Quinine HCl ΔA400 ≥ 0.5' },
      { labelAr: 'التحكم الحراري أثناء الإضاءة', labelEn: 'Thermal Stabilization', valueAr: 'تبريد مستمر لتثبيت العينة عند 25.0 ± 1.0 °C ومنع السخونة', valueEn: '25.0 ± 1.0 °C Active Cooling' },
    ],
  },

  generic_thermal_cycling_chamber: {
    preciseDefinitionAr:
      'حجرة التدوير الحراري ومحاكاة سلسلة التبريد (Freeze-Thaw & Cold-Chain Thermal Excursion Chamber - −20 °C to +60 °C) هي وحدة مبرمجة لمحاكاة التغيرات الحرارية القاسية أثناء الشحن الدولي أو التجميد والذوبان المتكرر للأدوية واللقاحات.',
    preciseDefinitionEn:
      'A Programmable Freeze-Thaw & Cold-Chain Excursion Chamber (−20 °C to +60 °C) simulates extreme seasonal transport temperature excursions and multi-cycle freeze-thaw stress on vaccines, biologics, creams, and clinical reagents.',
    physicochemicalPrincipleAr:
      'تجمع بين ضاغط تبريد منخفض الحرارة ودارة تسخين دقيقة بمعدلات تغير حراري مبرمجة (Ramp/Soak Cycles) لإحداث إجهاد تبلور الجليد وإعادة الذوبان أو اختبار انفصال المستحلبات والترسب البلوري.',
    physicochemicalPrincipleEn:
      'Executes programmable sub-zero (−20 °C) to elevated (+60 °C) ramp-and-soak profiles via cascade refrigeration and PID heating to stress-test phase separation, protein aggregation, and crystal precipitation.',
    governingStandards: ['ICH Q1A Cycling', 'USP <1079>', 'WHO Cold-Chain Excursion', 'ISTA 7D'],
    keyApplications: [
      {
        sectorAr: 'اللقاحات والأدوية الحيوية (Biologics & Vaccines Freeze-Thaw)',
        sectorEn: 'Cold-Chain Excursion & Freeze-Thaw Cycles',
        icon: '❄️',
        titleAr: 'محاكاة انقطاع التبريد والانجماد العرضي للقاحات والـ mAbs',
        titleEn: 'Testing Biologics Potency Under ISTA 7D & Freeze-Thaw Stress',
        descriptionAr:
          'إخضاع الأمبولات الحيوية والأنسولين واللقاحات لـ 3–5 دورات تجميد وذوبان (−20 °C / +25 °C) أو تقلب شحن حار (+40 °C) لإثبات الاستقرار.',
        descriptionEn:
          'Challenging monoclonal antibodies, insulins, and vaccines with multi-cycle freeze-thaw or acute shipping excursions per USP <1079>.',
        standardCode: 'USP <1079> / ISTA 7D',
      },
      {
        sectorAr: 'المستحلبات والكريمات والشرابات (Emulsion & Crystal Stress)',
        sectorEn: 'Emulsion Cracking & Crystal Precipitation',
        icon: '🧴',
        titleAr: 'كشف انفصال الطور وتنمو البلورات في الكريمات والشرابات',
        titleEn: 'Detecting Cream Phase Separation & Syrup Crystallization',
        descriptionAr:
          'كشف فشل المستحلبات الموضعية والشرابات المعلقة مبكراً عبر تعريضها لتدوير متكرر بين 4 °C و 45 °C لمدة أسابيع.',
        descriptionEn:
          'Exposing topical creams and liquid suspensions to alternating 4 °C / 45 °C thermal cycling to catch cracking or API precipitation.',
        standardCode: 'ICH Q1A / Formulation QC',
      },
      {
        sectorAr: 'كواشف التشخيص السريري والأغذية المجمدة (Clinical & Food Cold-Chain)',
        sectorEn: 'Diagnostic Kits & Frozen Food Excursion Audit',
        icon: '🏥',
        titleAr: 'تأهيل ثبات كواشف المناعة والـ PCR والمنتجات المبردة أثناء الشحن',
        titleEn: 'Shipping Validation for Diagnostic Reagent Packs & Cold Food',
        descriptionAr:
          'التحقق من احتفاظ خراطيش التحاليل السريرية وعبوات الأغذية المبردة بفعاليتها بعد تعرضها لتقلبات درجات حرارة الشحن.',
        descriptionEn:
          'Validating reagent kit integrity and chilled food packaging stability across simulated winter-to-summer distribution routes.',
        standardCode: 'ISO 15189 / GDP',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى الحراري الواسع', labelEn: 'Temperature Range', valueAr: '−20.0 °C إلى +60.0 °C (دقة ±0.5 °C)', valueEn: '−20.0 °C to +60.0 °C' },
      { labelAr: 'برمجة الدورات', labelEn: 'Cycle Programming', valueAr: 'حتى 99 خطوة Ramp/Soak لتكرار دورات الشحن والذوبان', valueEn: 'Programmable Ramp/Soak Profiles' },
      { labelAr: 'حماية الباب والتكثف', labelEn: 'Gasket & Defrost', valueAr: 'حشوة سيليكون ثلاثية الإحكام + محبس أمان + تسجيل 21 CFR', valueEn: 'Triple Silicone Seal + Part 11' },
      { labelAr: 'قوارير المرجع الحراري', labelEn: 'Product Probe Port', valueAr: 'منفذ إدخال مجس داخل زجاجة غليسيرول لمحاكاة درجة المنتج', valueEn: 'Surrogate Vial Core Probe' },
    ],
  },

  generic_water_activity_meter: {
    preciseDefinitionAr:
      'جهاز قياس النشاط المائي بالمرآة المبرّدة ونقطة الندى (Chilled-Mirror Dew-Point Water Activity Meter - aw) هو مقياس ترموديناميكي أولي يقيس حالة الطاقة الحرة للماء المتاح بيولوجياً وكيميائياً (aw = p/p₀) داخل الصياغات الدوائية الجافة والأغذية ومستحضرات التجميل دون الحاجة لمعايرة كيميائية منحرفة.',
    preciseDefinitionEn:
      'A primary thermodynamic Chilled-Mirror Dew-Point Analyzer measuring free equilibrium water activity (aw = p/p₀ from 0.030 to 1.000 aw) in pharmaceuticals, lyophilized cakes, cosmetics, and dry/intermediate-moisture foods.',
    physicochemicalPrincipleAr:
      'تُبرّد خلية بيلتيير مرآة ذهبية/روديوم داخل حجرة العينة المحكمة حتى تبدأ قطرات الندى المجهرية بالتكثف عند درجة حرارة نقطة الندى Td (يرصدها كاشف بصري فوري)، بالتزامن مع قياس حرارة سطح العينة بالليزر IR (Ts) لحساب النسبة الترموديناميكية الدقيقة p_sat(Td)/p_sat(Ts).',
    physicochemicalPrincipleEn:
      'A Peltier element cools an optical mirror inside a sealed headspace chamber until microscopic condensation occurs at dew-point Td, while a synchronous non-contact IR pyrometer measures true sample temperature Ts to compute exact aw = psat(Td)/psat(Ts).',
    governingStandards: ['USP <1112>', 'USP <922>', 'ISO 18787', 'AOAC 978.18'],
    keyApplications: [
      {
        sectorAr: 'الأدوية والوقاية الميكروبية (USP <1112> Microbial Risk)',
        sectorEn: 'Pharmaceutical Dry Dosage & Capsule Shell Integrity',
        icon: '💊',
        titleAr: 'ضبط حد النمو الميكروبي وهشاشة كبسولات الجيلاتين',
        titleEn: 'Microbial Proliferation Threshold & Gelatin Capsule Embrittlement QC',
        descriptionAr:
          'إثبات أن النشاط المائي للمضغوطات والمساحيق دون 0.60 aw لمنع نمو البكتيريا والفطور وتقليص الفحوصات الميكروبية الروتينية وفق USP <1112>، وضبط aw الكبسولات (0.35–0.50) لمنع التشقق أو الالتصاق.',
        descriptionEn:
          'Confirming solid formulations remain below aw 0.60 to justify reduced USP <1112> microbial limit testing and keeping soft/hard gelatin shells within 0.35–0.50 aw.',
        standardCode: 'USP <1112> / USP <922>',
      },
      {
        sectorAr: 'الأغذية ومستحضرات التجميل (Food & Cosmetics Stability)',
        sectorEn: 'Food Preservation & Cosmetic Preservative Efficacy',
        icon: '🥖',
        titleAr: 'منع تزنخ وتكتل الأغذية المجففة والكريمات',
        titleEn: 'Controlling Lipid Oxidation, Clumping & Microbial Spoilage in Foods',
        descriptionAr:
          'تحديد العمر التخزيني للبهارات، الشوكولا، حليب الأطفال المجفف، والجبن عبر مراقبة هجرة الرطوبة وتفاعلات ميلارد والحدود الآمنة (S. aureus > 0.86, molds > 0.70 aw).',
        descriptionEn:
          'Controlling caking in infant milk powders, crispness loss in snacks, Maillard browning, and pathogenic safety boundaries per ISO 18787 and AOAC 978.18.',
        standardCode: 'ISO 18787 / AOAC 978.18',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى والدقة الأولية', labelEn: 'Range & Primary Accuracy', valueAr: '0.030 – 1.000 aw (±0.003 aw مرآة مبردة)', valueEn: '0.030 – 1.000 aw (±0.003 aw)' },
      { labelAr: 'حساس حرارة العينة', labelEn: 'Sample Temp Sensor', valueAr: 'مسبار أشعة تحت حمراء غير تلامسي 15–50 °C (دقة 0.01 °C)', valueEn: 'Non-contact IR Pyrometer (±0.01 °C)' },
      { labelAr: 'زمن القراءة النموذجي', labelEn: 'Equilibration Speed', valueAr: 'أقل من 5 دقائق مع مروحة تجانس البخار الداخلي', valueEn: '< 5 min with internal fan' },
      { labelAr: 'التحقق بالمعايير المشبعة', labelEn: 'Salt Verification', valueAr: 'أملاح LiCl (0.250) و MgCl₂ (0.500) و NaCl (0.753 aw)', valueEn: 'NIST Saturated Salt Slurries' },
    ],
  },

  generic_capillary_viscometer: {
    preciseDefinitionAr:
      'مقياس اللزوجة الكينماتيكية الشعري الآلي بنظام أوبيلودي (Automated Ubbelohde Kinematic Viscometer) هو أداة قياس فيزيائية عالية الدقة تقيس زمن تدفق حجم محدد من السائل تحت الجاذبية عبر أنبوبة شعرية معايرة داخل حمام حراري دقيق الاستقرار (±0.01 °C).',
    preciseDefinitionEn:
      'An Automated Ubbelohde Suspended-Level Capillary Viscometer quantifying kinematic viscosity (ν = C · t in mm²/s or cSt) via dual near-IR optical timing gates inside a ±0.01 °C thermostatic bath.',
    physicochemicalPrincipleAr:
      'وفق قانون بوازوي لتدفق السوائل الصفيحي عبر أنبوبة شعرية أسطوانية، تتناسب اللزوجة الكينماتيكية طردياً مع زمن عبور السطح الهلالي بين العلامتين البصريتين العلويّة والسفليّة مضروباً بثابت معايرة الأنبوب الشعري (ν = C · t). يلغي الذراع الهوائي الجانبي لأوبيلودي أثر تغيّر حجم العينة.',
    physicochemicalPrincipleEn:
      'Governed by Poiseuille laminar capillary flow, suspended-level Ubbelohde geometry eliminates hydrostatic head variations while near-IR gates time meniscus passage to 0.001 s, yielding ν = C · t (cSt) or polymer K-value / intrinsic viscosity [η].',
    governingStandards: ['USP <911>', 'EP 2.2.9', 'ASTM D445', 'ASTM D446', 'ISO 3104'],
    keyApplications: [
      {
        sectorAr: 'البتروكيماويات وزيوت التشحيم والوقود (ASTM D445 / ISO 3104)',
        sectorEn: 'Lubricating Oils, Jet Fuel & Petroleum Refining',
        icon: '🛢️',
        titleAr: 'تصنيف لزوجة الزيوت SAE عند 40 °C و 100 °C ومؤشر اللزوجة VI',
        titleEn: 'SAE Oil Grading at 40 °C / 100 °C & Viscosity Index (ASTM D2270)',
        descriptionAr:
          'القياس المرجعي الأساسي للزوجة الكينماتيكية لزيوت المحركات والهيدروليك ووقود الديزل والطيران للتأكد من عدم تخفف الزيت بالوقود أو تأكسده حرارياً.',
        descriptionEn:
          'Primary referee determination of engine, hydraulic, diesel, and aviation fuel kinematic viscosity at 40.00 °C and 100.00 °C to verify SAE grading and oil oxidation.',
        standardCode: 'ASTM D445 / ISO 3104',
      },
      {
        sectorAr: 'الصناعات الدوائية والبوليمرات (USP <911> & K-Value)',
        sectorEn: 'Pharmaceutical Excipients (PVP, HPMC) & Biopolymers',
        icon: '🧪',
        titleAr: 'تعيين قيمة K للبوفيدون واللزوجة الجوهرية للسليلوز والمحاليل الوريدية',
        titleEn: 'Povidone (PVP) K-Value & Dilute Polymer Intrinsic Viscosity [η]',
        descriptionAr:
          'فحص السواغات المخففة بدقة عالية (HPMC, CMC, PVP, Dextran) لتحديد الوزن الجزيئي المتوسط ومطابقة شهادة الدستور الدوائي الأوروبي والأمريكي.',
        descriptionEn:
          'Measuring relative, reduced, and intrinsic viscosity of dilute aqueous cellulose derivatives and povidone polymers to confirm compendial K-value and molecular weight.',
        standardCode: 'USP <911> / EP 2.2.9',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى اللزوجي للشعريات', labelEn: 'Kinematic Range', valueAr: '0.3 – 30,000 mm²/s (cSt) عبر أنابيب K معايرة', valueEn: '0.3 – 30,000 mm²/s (cSt)' },
      { labelAr: 'استقرار الحمام الحراري', labelEn: 'Bath Stability', valueAr: '15.00 – 100.00 °C (±0.01 °C متوافق ASTM D445)', valueEn: '±0.01 °C (15–100 °C)' },
      { labelAr: 'حساسات التوقيت البصرية', labelEn: 'NIR Timing Resolution', valueAr: 'دقة توقيت 0.001 s وتكرارية RSD ≤ 0.07%', valueEn: '0.001 s (≤ 0.07% RSD)' },
      { labelAr: 'الغسيل والتجفيف الآلي', labelEn: 'Solvent Rinse Cycle', valueAr: 'غسيل مبرمج بمذيبين (هبتان/أسيتون أو ماء/إيثانول) وتجفيف هوائي', valueEn: 'Automated Dual-Solvent Wash' },
    ],
  },

  generic_osmometer: {
    preciseDefinitionAr:
      'مقياس الأسمولية بخفض نقطة التجمد (Freezing-Point Depression Micro-Osmometer) هو جهاز مختبري دقيق يقيس التركيز الكلي للمواد المذابة الفعالة أسموزياً (mOsm/kg H₂O) انطلاقاً من 20–50 ميكرولتر فقط عبر رصد نقطة تجمد المحلول.',
    preciseDefinitionEn:
      'A Cryoscopic Freezing-Point Depression Micro-Osmometer measuring total osmolality (0–4000 mOsm/kg H₂O) on 20–50 µL micro-aliquots for parenterals, ophthalmic formulations, and clinical body fluids.',
    physicochemicalPrincipleAr:
      'يعتمد على قانون الخصائص الجمعية للمحاليل حيث ينخفض تجمد الماء بمقدار 1.858 °C لكل أسمول واحد مذاب في الكيلوغرام (Osm = ΔTf / 1.858 × 1000). يُبرّد الجهاز العينة فائقاً إلى −7 °C ثم يحرض التبلور بسلك مهتز لقراءة هضبة التجمد بدقة ±0.001 °C.',
    physicochemicalPrincipleEn:
      'Governed by Raoult’s colligative freezing-point depression (ΔTf = Kf · mOsm, Kf = 1.858 °C·kg/mol), thermoelectric Peltier supercooling to −7 °C plus solenoid ice nucleation captures the true exothermic equilibrium plateau.',
    governingStandards: ['USP <785>', 'EP 2.2.35', 'CLSI C34', 'ISO 15189'],
    keyApplications: [
      {
        sectorAr: 'الحقن الوريدية والقطرات العينية الدوائية (USP <785>)',
        sectorEn: 'Parenteral Injectables, Ophthalmics & Biologics QC',
        icon: '💉',
        titleAr: 'التحقق من تساوي التوتر الأسموزي (Isotonicity 270–310 mOsm/kg)',
        titleEn: 'Validating Isotonicity of IV Infusions, Eye Drops & mAb Formulations',
        descriptionAr:
          'منع انحلال كريات الدم أو تهيج العين عبر ضبط الأسمولية الصيدلانية، كما يكشف أخطاء تحضير المحاليل الملحية والتركيبات البروتينية المركزة.',
        descriptionEn:
          'Preventing hemolysis in IV parenterals and stinging in ophthalmic drops while serving as an in-process concentration check during monoclonal antibody ultrafiltration.',
        standardCode: 'USP <785> / EP 2.2.35',
      },
      {
        sectorAr: 'التشخيص السريري والمشروبات الغذائية (Clinical & Sports Beverages)',
        sectorEn: 'Clinical Serum/Urine Osmolality & Beverage QC',
        icon: '🩺',
        titleAr: 'فحص الفجوة الأسموزية في المصل والترطيب في المشروبات الرياضية',
        titleEn: 'Serum/Urine Osmolal Gap Diagnostics & Isotonic Drink QC',
        descriptionAr:
          'كشف التسمم بالكحوليات السامة (الميثانول والإيثيلين غليكول) عبر الفجوة الأسموزية لأن طريقة التجمد تقيس المتطايرات، إضافة لضبط مشروبات الإماهة الفموية ORS.',
        descriptionEn:
          'Detecting toxic alcohol ingestion via clinical serum osmolal gap (cryoscopy accurately senses volatiles) and verifying oral rehydration / sports beverage tonicity.',
        standardCode: 'CLSI C34 / ISO 15189',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'حجم العينة والمدى', labelEn: 'Sample & Measuring Range', valueAr: '20 – 50 µL فقط • مدى 0 – 4000 mOsm/kg H₂O', valueEn: '20–50 µL • 0–4000 mOsm/kg' },
      { labelAr: 'دقة وقابلية التكرار', labelEn: 'Accuracy & Repeatability', valueAr: '±2 mOsm/kg عند التركيزات < 400 mOsm/kg (زمن ~60 ث)', valueEn: '±2 mOsm/kg (<400) • 60 s run' },
      { labelAr: 'حساس الحرارة المرجعي', labelEn: 'Thermistor Probe', valueAr: 'ثيرميستور زجاجي بدقة 0.001 °C معاير بأملاح NaCl NIST', valueEn: '±0.001 °C NIST-Calibrated' },
      { labelAr: 'الميزة التحليلية الفريدة', labelEn: 'Volatile Compatibility', valueAr: 'يكشف الإيثانول والمذيبات المتطايرة التي تفشل معها أجهزة ضغط البخار', valueEn: 'Detects Volatile Alcohols' },
    ],
  },

  generic_powder_flow_tester: {
    preciseDefinitionAr:
      'جهاز فحص انسيابية المساحيق وزاوية الراحة (Powder Flowability & Angle of Repose Tester) هو جهاز ميكانيكي-رقمي دستوري يقيس معدل التدفق الكتلي (g/s) عبر فوهات فولاذية معايرة وزاوية كومة المسحوق بالليزر للتنبؤ بسلوك الخلطات داخل مكابس الأقراص.',
    preciseDefinitionEn:
      'A USP <1174> / EP 2.9.36 / ISO 4324 powder characterization bench quantifying gravimetric mass flow rate (g/s) through calibrated orifices and static Angle of Repose (α) via non-contact laser height measurement.',
    physicochemicalPrincipleAr:
      'يقيس الميزان الإلكتروني تراكم الكتلة الخارجة من فوهة القمع بالنسبة للزمن لتحديد انتظام الانسياب (g/s)، كما يحدد مقياس الليزر ارتفاع المخروط الطبيعي h المتشكل على قرص قطره 100 مم لحساب زاوية الراحة α = arctan(2h / D).',
    physicochemicalPrincipleEn:
      'Synchronized gravimetric sampling plots mass discharge rate (g/s) through 10–25 mm electropolished nozzles, while laser height reading over a fixed D = 100 mm circular platen gives Angle of Repose α = arctan(2h/D).',
    governingStandards: ['USP <1174>', 'EP 2.9.36', 'ISO 4324'],
    keyApplications: [
      {
        sectorAr: 'تصنيع الأقراص والكبسولات الدوائية (USP <1174> Granulation QC)',
        sectorEn: 'Pharmaceutical Blending, Tablet Press & Capsule Filling',
        icon: '💊',
        titleAr: 'ضمان تعبئة قوالب الكبس وتقليل تباين وزن المضغوطات',
        titleEn: 'Preventing Hopper Bridging & Weight Variation on High-Speed Presses',
        descriptionAr:
          'تأهيل نسبة السيليكا الغروية المزلقـة وتحديد الحد الأدنى لقطر الفوهة الذي تنساب منه الحبيبات بسلاسة (زاوية راحة ≤ 35° تعني انسياباً ممتازاً/جيداً).',
        descriptionEn:
          'Optimizing glidant levels and wet-granulation moisture so blends exhibit α ≤ 35° (Good/Excellent USP <1174> flow) into high-speed rotary tablet dies.',
        standardCode: 'USP <1174> / EP 2.9.36',
      },
      {
        sectorAr: 'المساحيق الغذائية والكيماويات والحفازات (Food & Chemical Powders)',
        sectorEn: 'Infant Formula, Cocoa, Detergents & Industrial Catalysts',
        icon: '🧂',
        titleAr: 'مراقبة انسياب مساحيق الحليب والتوابل وحبيبات البوليمر',
        titleEn: 'Flow Consistency of Dairy Powders, Resins & Pelletized Catalysts',
        descriptionAr:
          'تقييم قابلية التعبئة في خطوط التغليف الحجمي (Auger Fillers) وكشف تكتل المساحيق المسترطبة في الصناعات الغذائية والكيماوية.',
        descriptionEn:
          'Ensuring uninterrupted auger-filler dosing for food ingredients, polymer pellets, and ceramic/catalyst powders per ISO 4324.',
        standardCode: 'ISO 4324 / Powder QC',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'فوهات الاختبار المعيارية', labelEn: 'Orifice Nozzle Set', valueAr: 'فولاذ 316L بأقطار 10 و 15 و 25 مم مع قمع 480 mL', valueEn: '10, 15, 25 mm 316L Nozzles' },
      { labelAr: 'نطاق زاوية الراحة', labelEn: 'Angle of Repose α', valueAr: '15.0° – 65.0° (ليزر لا تلامسي بدقة ±0.2°)', valueEn: '15–65° (±0.2° Laser)' },
      { labelAr: 'خلية معدل التدفق', labelEn: 'Mass Flow Sensor', valueAr: 'ميزان رقمي مدمج بدقة 0.01 g ومعدل التقاط 20 Hz', valueEn: '0.01 g Load Cell @ 20 Hz' },
      { labelAr: 'تفريغ الشحنات', labelEn: 'ESD Static Control', valueAr: 'تأريض كامل يمنع التصاق المساحيق الدقيقة بالجدار', valueEn: 'Grounded Chassis & Platen' },
    ],
  },

  generic_helium_pycnometer: {
    preciseDefinitionAr:
      'بيكنوميتر إزاحة غاز الهيليوم للكثافة الحقيقية (Gas Displacement Helium Pycnometer) هو جهاز غير متلف يقيس الحجم الهيكلي الصافي والكثافة الحقيقية (True/Skeletal Density - g/cm³) للمساحيق والمواد المسامية بدقة تتجاوز ±0.03% عبر تمدد غاز الهيليوم النقي.',
    preciseDefinitionEn:
      'A non-destructive Gas Displacement Pycnometer applying Boyle-Mariotte Helium expansion (V_s = V_c − V_r·(P₁/P₂ − 1)) to determine True Skeletal Density (g/cm³ ±0.03%) per USP <699>, ASTM B923, and ISO 12154.',
    physicochemicalPrincipleAr:
      'تتغلغل ذرات الهيليوم الخاملة صغيرة القطر (~0.26 nm) داخل كافة المسامات المفتوحة والفجوات السطحية. بتعريض الحجرة لضغط أولي P₁ (~19.5 psig) ثم فتح الصمام إلى حجرة التمدد المرجعية لحساب P₂ عند حرارة متزنة 25 °C، يُستخرج الحجم الصلب الصافي V_s وفق قانون بويل-ماريوت.',
    physicochemicalPrincipleEn:
      'Inert Helium atoms (0.26 nm kinetic diameter) penetrate open sub-nanometer pores without adsorption. Measuring pressurized P₁ (~19.5 psig) and equilibrated expansion pressure P₂ at constant 25.0 °C resolves exact skeletal volume V_s and ρ_true = m / V_s.',
    governingStandards: ['USP <699>', 'ASTM B923', 'ASTM D6226', 'ISO 12154'],
    keyApplications: [
      {
        sectorAr: 'المساحيق الدوائية والجزء الصلب للأقراص (USP <699> Solid Fraction)',
        sectorEn: 'Pharmaceutical API Density & Tablet Porosity Control',
        icon: '💊',
        titleAr: 'حساب الكثافة الحقيقية ومسـامية الأقراص والضغط الأقصى',
        titleEn: 'API True Density, Compaction Solid Fraction & Amorphous Monitoring',
        descriptionAr:
          'تحديد الكثافة الحقيقية لتمييز التعدد البلوري (Polymorphism) وحساب نسبة الجزء الصلب (0.80–0.90) في الأقراص المضغوطة لمنع التشقق الأفقي (Capping).',
        descriptionEn:
          'Monitoring API polymorphic/amorphous shifts and deriving exact tablet solid fraction (0.80–0.90) to prevent tablet capping and lamination.',
        standardCode: 'USP <699> / ICH Q6A',
      },
      {
        sectorAr: 'البتروكيماويات، الحفازات، البطاريات والرغوات (Catalysts & Polymers)',
        sectorEn: 'Refining Catalysts, Carbon Blacks, Foams & Battery Cathodes',
        icon: '🔋',
        titleAr: 'قياس محتوى الخلايا المغلقة في الرغوات وكثافة الحفازات والمعادن',
        titleEn: 'Closed-Cell Foam Percentage (ASTM D6226), Catalysts & Lithium Electrodes',
        descriptionAr:
          'تحديد الكثافة الهيكلية للزيوليت والحفازات البترولية ومساحيق المعادن (ASTM B923) ومواد الكاثود في البطاريات دون بلل العينة أو إتلافها.',
        descriptionEn:
          'Measuring skeletal density of petro-catalysts, powder metallurgy feedstocks (ASTM B923), carbon black, and closed-cell insulation foams without destructive immersion.',
        standardCode: 'ASTM B923 / ISO 12154',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'دقة الكثافة والحجم', labelEn: 'Density Accuracy', valueAr: 'دقة حجمية ±0.03% من القراءة • تكرارية ±0.015%', valueEn: '±0.03% Reading • ±0.015% Repeat.' },
      { labelAr: 'أحجام حجرات العينة', labelEn: 'Sample Cell Sizes', valueAr: 'كؤوس معايرة بأحجام 1 و 10 و 35 و 100 cm³', valueEn: '1, 10, 35, 100 cm³ Cells' },
      { labelAr: 'الغاز المستهلك', labelEn: 'Displacement Gas', valueAr: 'هيليوم فائق النقاوة Grade 5.0 (99.999%) لضمان عدم الامتزاز', valueEn: '99.999% Grade 5.0 Helium' },
      { labelAr: 'توازن الحرارة والضغط', labelEn: 'Equilibration Control', valueAr: 'كتلة حرارية 25.0 °C ومحول ضغط بدقة 0.0001 psi', valueEn: '25 °C Block + 0.0001 psi Sensor' },
    ],
  },

  generic_subvisible_particle_counter: {
    preciseDefinitionAr:
      'عدّاد الجسيمات دون المرئية بالسوائل بتقنية حجب الضوء الليزري (Light Obscuration Sub-Visible Particle Counter - HIAC) هو جهاز تحليل دستوري يعدّ ويفزر الجسيمات العالقة غير المرئية (1.3–400 µm) في الحقن الوريدية والقطرات العينية والزيوت الهيدروليكية.',
    preciseDefinitionEn:
      'A laser Light-Obscuration Sub-Visible Liquid Particle Counter (HIAC) sizing and counting foreign particulates (1.3–400 µm across ≥ 8 bins) in injectables (USP <788>), ophthalmic solutions (USP <789>), and industrial hydraulic fluids (ISO 4406).',
    physicochemicalPrincipleAr:
      'تمرر مضخة حقن تدرجية دقيقة العينة بسرعة صفحية ثابتة عبر خلية ياقوت دقيقة يقطعها شعاع ليزر متوازٍ. كل جسيم يمر يحجب جزءاً من الضوء الساقط على الفوتوديود مسبباً نبضة جهد يتناسب ارتفاعها مع قطر الدائرة المكافئ للجسيم، فترتب آلياً في قنوات ≥ 2, ≥ 5, ≥ 10, ≥ 25 µm.',
    physicochemicalPrincipleEn:
      'A high-accuracy stepper syringe pumps liquid smoothly through an optical sapphire flow cell illuminated by a laser diode. Each particle casts a shadow pulse proportional to equivalent spherical cross-section, sorting counts into ≥ 2, 5, 10, 25 µm bins.',
    governingStandards: ['USP <788>', 'USP <789>', 'EP 2.9.19', 'ISO 21501-3', 'ISO 4406'],
    keyApplications: [
      {
        sectorAr: 'الحقن الوريدية والبيولوجيا والقطرات العينية (USP <788> / <789>)',
        sectorEn: 'Parenteral SVP/LVP Release & Ophthalmic Particulate QC',
        icon: '💉',
        titleAr: 'التحقق الإلزامي من حدود ≤ 6000 (≥10 µm) و ≤ 600 (≥25 µm) للعبوة',
        titleEn: 'Compendial Injectable Release (SVP ≤ 6000 / 600 & LVP ≤ 25 / 3 per mL)',
        descriptionAr:
          'منع الانسداد الشعيرات الدموية في المرضى بكشف شظايا الزجاج، مطاط السدادات، وتكتلات البروتينات في الأمبولات والفيالات قبل تحرير الدفعة الدوائية.',
        descriptionEn:
          'Safeguarding patients from capillary embolism by enforcing strict USP <788> and EP 2.9.19 particulate thresholds across small- and large-volume parenterals.',
        standardCode: 'USP <788> / EP 2.9.19',
      },
      {
        sectorAr: 'الزيوت الهيدروليكية والبتروكيماويات والمياه النقية (ISO 4406)',
        sectorEn: 'Hydraulic Oil Cleanliness (ISO 4406) & Ultrapure Water',
        icon: '⚙️',
        titleAr: 'تصنيف نقاوة زيوت التوربينات والهيدروليك برموز ISO 4406 الثلاثية',
        titleEn: 'Turbine/Hydraulic Lubrication ISO 4406 Three-Number Cleanliness Codes',
        descriptionAr:
          'حساب رموز التلوث عند ≥ 4, ≥ 6, ≥ 14 µm(c) في مصافي التكرير وصيانة المعدات ومنع التآكل في الصمامات المؤازرة الدقيقة.',
        descriptionEn:
          'Grading hydraulic, aviation turbine, and transformer oils across 4/6/14 µm(c) ISO 4406 contamination brackets alongside WFI water purification monitoring.',
        standardCode: 'ISO 4406 / ISO 21501-3',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق مقاس الجسيمات', labelEn: 'Dynamic Size Range', valueAr: '1.3 – 400 µm عبر 8 إلى 32 قناة قياس متزامنة', valueEn: '1.3 – 400 µm (8–32 Size Bins)' },
      { labelAr: 'الحدود الدستورية الآلية', labelEn: 'Built-In USP Calculations', valueAr: 'حساب فوري لـ SVPs/عبوة و LVPs/mL و USP <789> العينية', valueEn: 'USP <788> / <789> Auto-Pass' },
      { labelAr: 'دقة السحب والحجم', labelEn: 'Syringe Volume Precision', valueAr: 'مضخة محقنة ±1.0% مع استبعاد تلقائي للشفطة الأولى (4 سحبات)', valueEn: '±1.0% Syringe (4-Run Protocol)' },
      { labelAr: 'معايرة اللاتكس PSL', labelEn: 'Calibration Standard', valueAr: 'كرات NIST Polystyrene Latex (10 و 15 و 25 µm)', valueEn: 'NIST PSL Spheres & USP Std' },
    ],
  },

  generic_torque_seal_tester: {
    preciseDefinitionAr:
      'محطة فحص عزم أغطية العبوات ومتانة اللحام وسماكة الرقائق (Digital Cap Torque, ASTM F88 Seal Peel & Foil Micrometer) هي منصة رقابة تغليف متكاملة تتحقق من عزم فتح/إغلاق العبوات، وقوة قشر اللحام الحراري، وتجانس سماكة الألمنيوم وPVC.',
    preciseDefinitionEn:
      'An integrated Packaging Closure & Material QC Station combining bidirectional digital cap torque measurement (ASTM D2063 / USP <671>), motorized 90°/180° heat-seal peel tensile testing (ASTM F88), and 1 µm foil/film micrometry.',
    physicochemicalPrincipleAr:
      'تقرأ خلية عزم بدقة 1000 Hz قوى الشد والفتح أو كسر طوق الأمان (N·m)، بينما يسحب فك شدّ خطي شرائح تغليف عرضها 15 mm بسرعة 200–300 mm/min لحساب قوة تقشير اللحام S_peel = F_peak / w (N/15mm) بالتكامل مع ميكرومتر قياس سماكة القصدير.',
    physicochemicalPrincipleEn:
      'High-speed 1000 Hz strain-gauge torque sensing captures cap application/removal and tamper-band peak forces, while a linear peel arm tests 15 mm cut seal strips per ASTM F88 and a ball-anvil micrometer resolves foil gauges to 0.001 mm.',
    governingStandards: ['USP <671>', 'ASTM D2063', 'ASTM F88', 'ISO 11607'],
    keyApplications: [
      {
        sectorAr: 'أغطية الأمان والأقراص الحساسة للرطوبة (USP <671> / ASTM D2063)',
        sectorEn: 'Pharmaceutical HDPE Bottles, CRC Caps & Moisture Barrier Seals',
        icon: '🧴',
        titleAr: 'التحقق من عزم الإغلاق وأغطية أمان الأطفال وطوق الضمان',
        titleEn: 'Application/Removal Torque, Child-Resistant Closures & Induction Liners',
        descriptionAr:
          'منع ارتخاء الأغطية أو فقدان الإحكام المانع للرطوبة على خطوط التعبئة الأوتوماتيكية وفي دراسات الثباتية الطويلة (USP <671>).',
        descriptionEn:
          'Preventing moisture-ingress cap back-off on high-speed capping turrets while ensuring elderly accessibility and CRC compliance.',
        standardCode: 'USP <671> / ASTM D2063',
      },
      {
        sectorAr: 'البليستر والأكياس الغذائية المعقمة (ASTM F88 / Foil QC)',
        sectorEn: 'Blister Lidding, Retort Food Pouches & Aluminum Foil Gauge',
        icon: '📦',
        titleAr: 'اختبار قوة قشر اللحام الحراري وسماكة رقائق الألمنيوم وPVC',
        titleEn: 'ASTM F88 Pouch/Blister Seal Strength (N/15mm) & Laminate Micrometry',
        descriptionAr:
          'قياس متانة لحام أشرطة البليستر (Alu-PVC / Alu-Alu) والأكياس الغذائية (Retort / MAP) وفحص سماكة رولات التغليف الواردة قبل التشكيل.',
        descriptionEn:
          'Validating peelable or weld heat seals on pharmaceutical blisters, medical device sterile pouches (ISO 11607), and flexible food packs.',
        standardCode: 'ASTM F88 / ISO 11607',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'مدى عزم الغلق', labelEn: 'Torque Cell Capacity', valueAr: '0.05 – 10.00 N·m (دقة ±0.5% FS وتصوير ذروة 1000 Hz)', valueEn: '0.05–10.00 N·m (±0.5% FS)' },
      { labelAr: 'قوة قشر اللحام ASTM F88', labelEn: 'Heat-Seal Peel Module', valueAr: 'خلية شد 0–500 N بسرعة 200–300 mm/min لشرائط 15 mm', valueEn: '0–500 N @ 200–300 mm/min' },
      { labelAr: 'ميكرومتر سماكة الرقائق', labelEn: 'Ball-Anvil Micrometer', valueAr: 'دقة 0.001 mm (1 µm) للألمنيوم 20 µm وPVC 250 µm', valueEn: '0.001 mm (1 µm) Resolution' },
      { labelAr: 'توافق خطوط الإنتاج', labelEn: 'Data & Audit Trail', valueAr: 'تقارير إحصائية Min/Max/SD ومخارج USB للربط بالـ LIMS', valueEn: 'Batch Stats & USB Export' },
    ],
  },

  generic_soxhlet_fat_extractor: {
    preciseDefinitionAr:
      'جهاز سوكسليت / راندال الآلي لاستخلاص الدهون والمذيبات العضوية (Automated 6-Position Soxhlet / Randall Extractor) هو وحدة تحضير واستخلاص وزني ساخن مغلقة الدارة تعين نسبة الدهون الكلية في الأغذية والأعلاف والملوثات العضوية في التربة والمضافات البوليمرية بسرعة تفوق الطريقة الكلاسيكية بخمسة أضعاف.',
    preciseDefinitionEn:
      'A 6-position Automated Randall Hot-Solvent Extractor executing boiling immersion, continuous solvent reflux rinsing, and >90% closed-loop solvent recovery for total crude fat, polymer extractables, and environmental soil organics.',
    physicochemicalPrincipleAr:
      'تُغمر الكبسولة المسامية المحتوية على العينة مباشرة في المذيب العضوي المغلي (هكسان/إيثر بترولي) لإذابة الليبيدات والمركبات شبه المتطايرة بسرعة، ثم تُرفع إلى مرحلة الشطف بالمذيب النقي المتكثف، وتُغلق الصمامات لاسترداد المذيب وتجفيف الكأس عند 105 °C لحساب النسبة الوزنية %Extract = [(W₂ − W₁)/W_s] × 100.',
    physicochemicalPrincipleEn:
      'Submerging sample thimbles directly into boiling hexane/petroleum ether accelerates partitioning 5x over cold Soxhlet, followed by elevated vapor reflux rinsing and valve-closed distillation recovery prior to gravimetric drying.',
    governingStandards: ['AOAC 920.39', 'ISO 11085', 'EPA 3540C', 'ASTM D5227'],
    keyApplications: [
      {
        sectorAr: 'الأغذية، الألبان، اللحوم والأعلاف الحيوانية (AOAC 920.39 / ISO 11085)',
        sectorEn: 'Food, Dairy, Oilseed & Animal Feed Crude Fat Assay',
        icon: '🧀',
        titleAr: 'تقدير محتوى الدهون الكلي والحر لصياغة البطاقة الغذائية',
        titleEn: 'Crude & Total Fat Labeling QC Across Dairy, Cocoa, Grains & Feeds',
        descriptionAr:
          'التحليل المرجعي لمحتوى الدهون في الحبوب، البذور الزيتية، اللحوم المصنعة، الشوكولا، والألبان بعد خطوة التحلل الحمضي Weibull-Stoldt عند اللزوم.',
        descriptionEn:
          'Rapid nutritional crude fat quantification across snacks, oilseeds, chocolate, processed meats, and feeds (with optional acid hydrolysis).',
        standardCode: 'AOAC 920.39 / ISO 11085',
      },
      {
        sectorAr: 'البيئة والتربة والبتروكيماويات والبوليمرات (EPA 3540C / ASTM D5227)',
        sectorEn: 'Environmental Soil Organics & Polymer Hexane Extractables',
        icon: '🌱',
        titleAr: 'استخلاص الهيدروكربونات والمبيدات من التربة والمضافات من اللدائن',
        titleEn: 'EPA 3540C Soil PAHs/PCBs & ASTM D5227 Polyolefin Additive Extractables',
        descriptionAr:
          'تحضير مستخلصات التربة والرواسب البيئية لتحليل المبيدات والهيدروكربونات العطرية PAH عبر GC-MS، وفحص المستخلصات الهكسانية في حبيبات البولي أوليفين.',
        descriptionEn:
          'Extracting persistent organic pollutants (PAHs/pesticides) from soil prior to GC-MS and quantifying FDA-regulated hexane extractables in food-grade plastics.',
        standardCode: 'EPA 3540C / ASTM D5227',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المواقع والكتل الحرارية', labelEn: 'Throughput & Heating', valueAr: '6 مواقع مستقلة • تسخين خزفي آمن للمذيبات حتى 285 °C', valueEn: '6 Positions • Up to 285 °C ATEX' },
      { labelAr: 'استرداد المذيبات', labelEn: 'Solvent Recovery', valueAr: 'استعادة مغلقة > 90% مع حساسات جريان ماء التبريد', valueEn: '> 90% Closed-Loop Recovery' },
      { labelAr: 'الخمول الكيميائي للوصلات', labelEn: 'Chemical Compatibility', valueAr: 'مسار زجاجي وPTFE نقي مقاوم للهكسان والأسيتون وDCM', valueEn: 'Pure Glass & PTFE Vapor Path' },
      { labelAr: 'اختصار الزمن', labelEn: 'Run Time Reduction', valueAr: 'إنهاء الاستخلاص خلال 90–120 دقيقة بدل 8–16 ساعة تقليدياً', valueEn: '90–120 min vs 16h Classic' },
    ],
  },

  generic_turbidity_meter: {
    preciseDefinitionAr:
      'مقياس العكارة النفلومتري بزاوية 90° (Nephelometric 90° Scattering Turbidity Meter) هو جهاز بصري عالي الحساسية يقيس شدة الضوء المشتت عبر الجسيمات الدقيقة العالقة في السوائل بوحدات NTU (التنجستن الأبيض EPA 180.1) و FNU (الليزر تحت الأحمر 860 nm ISO 7027) لحماية نقاوة المياه والمشروبات.',
    preciseDefinitionEn:
      'A Dual-Source Ratio Nephelometer quantifying suspended particulate light scatter at 90° under both white-light tungsten (EPA 180.1 NTU) and color-immune 860 nm NIR LED (ISO 7027 / EP 2.2.1 FNU) from 0.000 to 4000 units.',
    physicochemicalPrincipleAr:
      'وفق تشتت رايلي ومي للضوء على الجسيمات الدقيقة، تقيس خلية كشف رئيسية عند زاوية 90° الضوء المبعثر جانبياً بينما تقيس كواشف إضافية التشتت الأمامي والضوء النافذ لحساب النسبة المصححة للّون، بحيث لا تُحسب صبغة المشروبات أو المياه الغنية بالدوبال كعكارة حقيقية.',
    physicochemicalPrincipleEn:
      'Monitors 90° Rayleigh/Mie particle scatter alongside transmitted and forward-scatter detectors; ratio compensation dynamically cancels dissolved color absorbance while ultra-black baffles suppress stray light below 0.02 NTU.',
    governingStandards: ['EPA 180.1', 'ISO 7027', 'USP <855>', 'EP 2.2.1'],
    keyApplications: [
      {
        sectorAr: 'المياه البيئية ومحطات التحلية والصرف الصحي (EPA 180.1 / ISO 7027)',
        sectorEn: 'Drinking Water Filtration, Desalination & Wastewater Monitoring',
        icon: '💧',
        titleAr: 'مراقبة كفاءة الفلاتر الرملية والالتزام بحدود مياه الشرب (≤ 0.3–1.0 NTU)',
        titleEn: 'Municipal Water Filter Breakthrough & Potable Compliance (≤ 0.3 NTU)',
        descriptionAr:
          'الكشف الفوري عن تسرب العكارة الميكروبية عبر المرشحات لضمان فعالية الكلورة والتعقيم بالأشعة UV في محطات المياه وحماية أغشية التناضح العكسي RO.',
        descriptionEn:
          'Verifying ≤ 0.3–1.0 NTU potable water clarity required for effective chlorine/UV disinfection and monitoring RO membrane pretreatment SDI.',
        standardCode: 'EPA 180.1 / ISO 7027',
      },
      {
        sectorAr: 'الأغذية والمشروبات والمحاليل الدوائية (Food & USP <855>)',
        sectorEn: 'Beverage Polishing, Oil Clarity & Pharmaceutical Clarity',
        icon: '🍷',
        titleAr: 'تقييم صفاء العصائر والمشروبات المفلترة وصفاء الحقن الدوائية',
        titleEn: 'Beer/Juice Filtration Clarity & EP 2.2.1 Opalescence Reference',
        descriptionAr:
          'مراقبة ترويق العصائر والخل والزيوت النباتية بفضل مصدر 860 nm غير المتأثر باللون، إضافة لاختبار العتامة المرجعية في الدستور الدوائي.',
        descriptionEn:
          'Evaluating clarified juices, beers, edible oils (color-immune 860 nm FNU), and pharmacopeial suspension opalescence against Formazin I–IV.',
        standardCode: 'USP <855> / EP 2.2.1',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى والدقة النفلومترية', labelEn: 'Dynamic Ratio Range', valueAr: '0.000 – 4,000 NTU / FNU (±2% + 0.01 NTU)', valueEn: '0.000 – 4000 NTU/FNU' },
      { labelAr: 'ثنائية المصادر الضوئية', labelEn: 'Dual Regulatory Optics', valueAr: 'تنجستن أبيض (EPA 180.1) + LED تحت الأحمر 860 nm (ISO 7027)', valueEn: 'Tungsten + 860 nm NIR LED' },
      { labelAr: 'الضوء الشارد', labelEn: 'Stray Light Ceiling', valueAr: 'أقل من 0.02 NTU لقراءات الماء فائق النقاوة', valueEn: '< 0.02 NTU Stray Light' },
      { labelAr: 'المعايرة الأولية', labelEn: 'Formazin Standards', valueAr: 'قوارير StablCal القياسية المختومة (0.1، 20، 200، 1000 NTU)', valueEn: 'Sealed Formazin / StablCal' },
    ],
  },

  generic_xrf_analyzer: {
    preciseDefinitionAr:
      'مطياف الأشعة السينية الفلورية مشتت الطاقة (Energy-Dispersive X-Ray Fluorescence Spectrometer - ED-XRF) هو محلل عنصري فوري غير متلف يكمّم العناصر من الصوديوم إلى اليورانيوم في السوائل والوقود والتربة والأغذية والمساحيق الدوائية خلال دقائق دون أي هضم حمضي.',
    preciseDefinitionEn:
      'A benchtop Energy-Dispersive XRF Spectrometer quantifying elemental concentrations from Na (11) to U (92) down to low-ppm limits without acid digestion using an air-cooled Rh/Pd X-ray tube and Peltier-cooled Silicon Drift Detector (SDD).',
    physicochemicalPrincipleAr:
      'تقذف الأشعة السينية الأولية إلكترونات المدار الداخلي K أو L لذرات العينة، وعند هبوط إلكترونات المدارات العليا لملء الفراغ تنبعث أشعة سينية ثانوية ذات طاقة مميزة (keV) لكل عنصر حسب قانون موزلي. يفرز كاشف SDD هذه الفوتونات بالطاقات والشدات مع تصحيح التداخل المصفوفي ونسبة كومبتون.',
    physicochemicalPrincipleEn:
      'Primary X-rays eject inner-shell electrons; outer-shell relaxation emits element-specific K/L fluorescent photons separated energetically (<130 eV FWHM) by a thermoelectrically cooled SDD and normalized via Compton backscatter ratios.',
    governingStandards: ['ASTM D4294', 'ISO 13032', 'EPA 6200', 'USP <735>', 'IEC 62321'],
    keyApplications: [
      {
        sectorAr: 'البتروكيماويات والوقود وزيوت التشحيم (ASTM D4294 / ISO 13032)',
        sectorEn: 'Ultra-Low Sulfur Diesel (ULSD), Crude Oil & Lube Additives',
        icon: '⛽',
        titleAr: 'تقدير الكبريت الكلي في الديزل والبنزين ومعادن التآكل في الزيوت',
        titleEn: 'ASTM D4294 Total Sulfur (<10–15 ppm ULSD) & Ca/Zn/P Oil Additives',
        descriptionAr:
          'الطريقة السريعة المعتمدة دولياً لضبط الكبريت في وقود الديزل النظيف والسفن، إضافة لقياس مضافات زيوت المحركات (Ca, P, Zn, Mo) وتركيز الكلور والفاناديوم والنيكل في النفط الخام.',
        descriptionEn:
          'Routine refinery compliance for Ultra-Low Sulfur Diesel, marine bunker fuel (IMO 0.50%), crude trace Ni/V, and lubricant additive blending (ASTM D6481).',
        standardCode: 'ASTM D4294 / ISO 13032',
      },
      {
        sectorAr: 'البيئة والأغذية المدعّمة والدواء (EPA 6200 / USP <735>)',
        sectorEn: 'Soil Heavy Metals, Fortified Foods & Pharmaceutical Catalysts',
        icon: '🌍',
        titleAr: 'مسح الرصاص والزرنيخ في التربة والمعادن الغذائية (Fe, Zn, Ca, K)',
        titleEn: 'EPA 6200 Soil Heavy Metal Screening & Food Mineral Fortification Assay',
        descriptionAr:
          'الكشف السريع عن الرصاص والكادميوم والزرنيخ والزئبق في التربة والنفايات والبلاستيك (RoHS)، وقياس الكالسيوم والحديد والزنك في الحبوب المدعّمة وحفازات البالاديوم الدوائية.',
        descriptionEn:
          'Fast digestion-free heavy metal screening in environmental soils (EPA 6200), RoHS polymers (IEC 62321), fortified cereals/formula, and pharma catalysis checks.',
        standardCode: 'EPA 6200 / USP <735>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى العنصري', labelEn: 'Elemental Coverage', valueAr: 'من الصوديوم Na (11) حتى اليورانيوم U (92) غير متلف', valueEn: 'Na (11) – U (92) Non-Destructive' },
      { labelAr: 'كاشف الطاقة الفائق', labelEn: 'SDD Resolution', valueAr: 'تبريد بيلتيير صلب بدقة < 130 eV عند Mn Kα (بدون N₂ سائل)', valueEn: '< 130 eV FWHM Peltier SDD' },
      { labelAr: 'نظام الهيليوم والدوار', labelEn: 'Autosampler & He Purge', valueAr: 'دوار 12 موضعاً مع غاز هيليوم لرفع حساسية الكبريت Na–Cl', valueEn: '12-Pos Tray + Helium Light-Z' },
      { labelAr: 'الأمان الإشعاعي', labelEn: 'Cabinet Interlock', valueAr: 'تدريع رصاصي مزدوج القفل (< 1 µSv/h خارجياً)', valueEn: '< 1 µSv/h Interlocked Shield' },
    ],
  },

  generic_bomb_calorimeter: {
    preciseDefinitionAr:
      'المسعر الحراري الأوكسجيني أيزوبيريبول (Isoperibol Oxygen Bomb Calorimeter) هو أداة ترموكيميائية مرجعية تقيس القيمة الحرارية الكلية العليا (HHV بالـ MJ/kg أو kcal/g) عبر الاحتراق الكامل للعينة تحت 30 بار من الأكسجين النقي.',
    preciseDefinitionEn:
      'An Isoperibol Oxygen Bomb Calorimeter determining Higher Heating Value (HHV / Gross Calorific Value in MJ/kg or kcal/g) via complete 30-bar O₂ combustion of solids and liquids inside a precision thermostatted water bucket.',
    physicochemicalPrincipleAr:
      'تحترق العينة داخل قنبلة سبيكة 316Ti/Hastelloy تحت ضغط 3.0 MPa O₂ فتنتقل الحرارة الكلية إلى 2000 g من الماء. يرصد حساس بدقة 0.0001 °C تغير ΔT ويحسب المحتوى الحراري الكلي H_g = (W · ΔT − e₁ − e₂ − e₃)/m بعد خصم حرارة تشكل الأحماض وسلك الإشعال وتبادل القميص المائي.',
    physicochemicalPrincipleEn:
      'Complete 30-bar oxygen combustion inside a 340 mL alloy bomb transfers exothermic energy to a 2000 g bucket measured to 0.0001 °C; Regnault-Pfaundler cooling drift, fuse, and acid thermochemical corrections deliver ±0.1% RSD repeatability.',
    governingStandards: ['ASTM D240', 'ASTM D5865', 'ISO 9831', 'ISO 1716', 'DIN 51900'],
    keyApplications: [
      {
        sectorAr: 'الوقود البترولي والفحم والطاقة والكتلة الحيوية (ASTM D240 / D5865)',
        sectorEn: 'Petroleum Fuels, Coal, Biomass & Waste-to-Energy',
        icon: '🔥',
        titleAr: 'تعيين القيمة الحرارية للبنزين والديزل ووقود الطائرات والفحم',
        titleEn: 'Gross/Net Heat of Combustion for Jet Fuel, Diesel, Coal & RDF',
        descriptionAr:
          'تسعير شحنات الفحم والوقود الثقيل والتحقق من مطابقة الكفاءة الحرارية لوقود الطيران والبيوديزل وفق ASTM D240 و D5865.',
        descriptionEn:
          'Commercial valuation and specification testing of liquid hydrocarbon fuels (ASTM D240), metallurgical coal, pellets, and refuse-derived fuels.',
        standardCode: 'ASTM D240 / ASTM D5865',
      },
      {
        sectorAr: 'السعرات الحرارية للأغذية والأعلاف ومواد البناء (ISO 9831 / ISO 1716)',
        sectorEn: 'Food/Feed Gross Energy & Construction Material Fire Load',
        icon: '🥗',
        titleAr: 'قياس الطاقة الكلية في الأغذية والأعلاف والمنتجات العازلة',
        titleEn: 'Direct Bomb Gross Energy (kcal/g) of Feeds & ISO 1716 Fire Testing',
        descriptionAr:
          'التحقق المباشر من المحتوى الحراري الخام للأعلاف الحيوانية والمكملات الغذائية، بالإضافة لاختبار الحمل الحراري للمنتجات الإنشائية حسب ISO 1716.',
        descriptionEn:
          'Direct gross energy quantification in animal feeds and clinical enteral nutrition plus ISO 1716 total heat of combustion certification for building materials.',
        standardCode: 'ISO 9831 / ISO 1716',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'قنبلة الضغط العالي', labelEn: 'Combustion Bomb', valueAr: 'حجم 340 mL مضاد للأحماض مضغوط إلى 3.0 MPa (30 bar) O₂', valueEn: '340 mL 30-bar Alloy Vessel' },
      { labelAr: 'دقة التغير الحراري', labelEn: 'Thermometer Resolution', valueAr: '0.0001 °C مع تكرارية ≤ 0.1% RSD على حمض البنزويك', valueEn: '0.0001 °C (≤ 0.1% RSD)' },
      { labelAr: 'المعايرة المرجعية', labelEn: 'Calorific Reference', valueAr: 'أقراص NIST Benzoic Acid القياسية (26.454 MJ/kg)', valueEn: 'NIST Benzoic Acid Pellets' },
      { labelAr: 'مضاعفة الأمان', labelEn: 'Volatiles & Safety', valueAr: 'تعبئة آلية مبرمجة + كبسولات جيلاتين للوقود المتطاير', valueEn: 'Auto-O2 + Gelatin Capsules' },
    ],
  },

  generic_flash_point_tester: {
    preciseDefinitionAr:
      'جهاز قياس نقطة الوميض بالكأس المغلق الآلي بنظام بنسكي–مارتنز (Automated Pensky-Martens Closed-Cup Flash Point Tester) هو جهاز سلامة بتروكيميائية ودوائية يحدد أدنى درجة حرارة تُصدر فيها العينة بخاراً كافياً للاشتعال اللحظي عند ملامسة شرارة أو شعلة معايرة.',
    preciseDefinitionEn:
      'An Automated Pensky-Martens Closed-Cup Flash Point Tester (ambient to 405 °C) determining minimum ignitable vapor temperature under controlled heating and stirring with barometric correction per ASTM D93, ISO 2719, and EP 2.2.4.',
    physicochemicalPrincipleAr:
      'تُسخّن عينة سعتها 75 mL داخل كأس نحاسي مغلق مع تقليب مستمر لتكوين خليط بخار-هواء متوازن. عند كل فاصل حراري تفتح بوابة الكأس وتنخفض شعلة الغاز أو السلك الكهربائي المتوهج لمدة ثانية واحدة حتى يلتقط مستشعر التأين أو الثرموكبل لحظة الوميض وتُصحح القراءة بالضغط الجوي عبر T_c = T_o + 0.25·(101.3 − P_kPa).',
    physicochemicalPrincipleEn:
      'Maintains a 75 mL sample in a stirred enclosed brass cup at 5.5 °C/min (Proc A) or 1.3 °C/min (Proc B), periodically dipping an electric or gas igniter; an ionization detector captures flame front formation and corrects T_obs to 101.3 kPa.',
    governingStandards: ['ASTM D93', 'ISO 2719', 'EP 2.2.4', 'UN GHS HazMat'],
    keyApplications: [
      {
        sectorAr: 'مصافي التكرير، الديزل، الطيران وزيوت التشحيم (ASTM D93 / ISO 2719)',
        sectorEn: 'Diesel Contamination, Lubricants & Jet/Bunker Safety QC',
        icon: '🛢️',
        titleAr: 'كشف تلوث الديزل بنسبة < 1% بنزين وتأمين زيوت التوربينات',
        titleEn: 'Detecting Trace Gasoline Dilution in Diesel (<1%) & Lube Oil Safety',
        descriptionAr:
          'أداة فحص الإطلاق الإلزامية للديزل ووقود السفن وزيوت المحركات المستعملة لأن تلوثاً طفيفاً بمذيب أو بنزين يخفض نقطة الوميض بشكل خطير جداً.',
        descriptionEn:
          'Mandatory release check for ULSD diesel, marine fuels, and in-service lube oil contamination where 1% light ends drops flash point precipitously.',
        standardCode: 'ASTM D93 Proc A & B',
      },
      {
        sectorAr: 'المذيبات الصيدلانية والكيماويات والزيوت النباتية (EP 2.2.4 / UN GHS)',
        sectorEn: 'Pharma Solvents, Flavor Extracts & UN Transport Classification',
        icon: '⚠️',
        titleAr: 'تصنيف خطورة الاشتعال للشحن والتخزين الدوائي (GHS Categories 1–3)',
        titleEn: 'HazMat Transport Classification & Solvent Extraction Residue Safety',
        descriptionAr:
          'تحديد فئة خطورة النقل للمذيبات والراتنجات والمستخلصات العطرية والتحقق من إزالة الهكسان المتبقي في الزيوت النباتية المستخلصة بالمذيبات.',
        descriptionEn:
          'Assigning UN GHS Flammable Liquid categories for chemical logistics and detecting residual extraction hexane in commercial edible oils.',
        standardCode: 'ISO 2719 / EP 2.2.4 / UN GHS',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى الحراري والتقليب', labelEn: 'Temp Range & Methods', valueAr: 'حرارة الغرفة حتى 405 °C • طريقة A (5.5 °C/min) و B (1.3 °C/min)', valueEn: 'To 405 °C (Proc A & Proc B)' },
      { labelAr: 'ثنائية الإشعال والكاشف', labelEn: 'Igniter & Flash Sensor', valueAr: 'سلك كهربائي أو شعلة غاز + حلقة كشف التأين فائقة السرعة', valueEn: 'Electric/Gas + Ionization Ring' },
      { labelAr: 'تصحيح الضغط الجوي', labelEn: 'Barometric Compensation', valueAr: 'مستشعر ضغط مدمج يصحح القراءة آلياً لمرجع 101.3 kPa', valueEn: 'Auto Barometric Correction' },
      { labelAr: 'نظام إخماد الحريق', labelEn: 'Integrated Suppression', valueAr: 'بوابة إغلاق تلقائية وصمام إطفاء غازي ومروحة تبريد', valueEn: 'Auto Inert-Gas Suppression' },
    ],
  },

  generic_astm_distillation: {
    preciseDefinitionAr:
      'جهاز التقطير الجوي الآلي للمشتقات النفطية (Automated Atmospheric Distillation Analyzer) هو أداة تكرير مرجعية ترسم منحنى الغليان القياسي للبنزين ووقود النفاثات والديزل عند 101.3 kPa عبر قياس IBP و T10 و T50 و T90 و FBP ونسبة الاسترداد.',
    preciseDefinitionEn:
      'An Automated Atmospheric Distillation Analyzer quantifying hydrocarbon boiling-range distributions (IBP, T10–T90, FBP, % Recovery & Residue) at 101.3 kPa per ASTM D86 and ISO 3405.',
    physicochemicalPrincipleAr:
      'تُبخّر عينة 100 mL داخل دورق إنغلر 125 mL عبر سخان إشعاعي مضبوط يثبّت معدل التقطير عند 4–5 mL/min. يتكثف البخار داخل أنبوب مبرد بالبيلتيير (0 °C للبنزين / 60 °C للديزل) ويلتقط متتبّع ضوئي حجم السائل المتراكم بدقة ±0.05 mL مع تصحيح سيدني–يونغ للضغط الجوي.',
    physicochemicalPrincipleEn:
      'PID-modulated low-mass radiant heating vaporizes 100 mL sample at 4–5 mL/min while a glass-sheathed Pt-100 probe tracks vapor temperature, a Peltier condenser (0–60 °C) liquefies vapors, and an optical IR meniscus follower records recovery vs. Sidney–Young corrected boiling temperature.',
    governingStandards: ['ASTM D86', 'ISO 3405', 'IP 123', 'EN ISO 3405'],
    keyApplications: [
      {
        sectorAr: 'مصافي التكرير ومواصفات البنزين والديزل (ASTM D86 / EN 228 / EN 590)',
        sectorEn: 'Refinery Blending, Gasoline Driveability & Diesel Distillation QC',
        icon: '⛽',
        titleAr: 'ضبط القابلية للتشغيل البارد ومنع قفل البخار ومطابقة نقاط T50/T90/95%',
        titleEn: 'Gasoline Cold-Start Volatility (T10/T50) & Diesel 95% Recovery Compliance',
        descriptionAr:
          'تتحكم T10 و T50 في سرعة تشغيل المحرك ومنع التبخر الزائد، بينما يضمن حد T95 (< 360 °C) احتراق الديزل النظيف دون سخام.',
        descriptionEn:
          'T10/T50 balance cold-start driveability vs. vapor lock while ULSD T95 (≤ 360 °C) prevents incomplete combustion and injector fouling.',
        standardCode: 'ASTM D86 Groups 0–4',
      },
      {
        sectorAr: 'وقود الطيران والمذيبات البتروكيميائية (ASTM D1655 / IP 123)',
        sectorEn: 'Jet A-1 Turbine Fuel & Petrochemical Solvents',
        icon: '✈️',
        titleAr: 'فحص نطاق غليان وقود النفاثات Jet A-1 والمذيبات الصناعية',
        titleEn: 'Jet A-1 Distillation Curve & Narrow-Cut Solvent Purity',
        descriptionAr:
          'التأكد من مطابقة منحنى التقطير وفارق T50−T10 وضمان خلو المذيبات الهيدروكربونية من المكونات الثقيلة المتبقية.',
        descriptionEn:
          'Certifies aviation turbine fuel boiling spread and detects heavy-end contamination in industrial hexane/heptane/white-spirit cuts.',
        standardCode: 'ISO 3405 / ASTM D1655',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى الحراري للبخار', labelEn: 'Vapor Temp Span', valueAr: '0 حتى 450 °C بمسبار Pt-100 عالي الدقة (±0.1 °C)', valueEn: '0 – 450 °C (±0.1 °C Pt-100)' },
      { labelAr: 'حمام المكثف والاستقبال', labelEn: 'Condenser & Receiver', valueAr: 'تبريد Peltier حتى 0 °C – +60 °C + متتبع ليزري ±0.05 mL', valueEn: 'Peltier 0–60 °C | ±0.05 mL' },
      { labelAr: 'التصحيح البارومتري', labelEn: 'Pressure Compensation', valueAr: 'معادلة سيدني–يونغ مدمجة آلياً لمرجع 101.3 kPa', valueEn: 'Auto Sidney–Young (101.3 kPa)' },
      { labelAr: 'الأمان والإطفاء', labelEn: 'Safety & Fire Guard', valueAr: 'حساس لهب بصري + صمام إطفاء بالنيتروجين N₂ أو CO₂', valueEn: 'IR Flame Sensor + Auto N₂ Purge' },
    ],
  },

  generic_pour_cloud_point: {
    preciseDefinitionAr:
      'جهاز نقطة الانسكاب والتغيم والانسداد البارد الكريوجيني (Automated Pour, Cloud Point & CFPP Analyzer) هو محلل خصائص التدفق البارد للديزل وزيوت التشحيم والوقود الحيوي حتى -105 °C وفق ASTM D97 و D2500 و D6371.',
    preciseDefinitionEn:
      'A dual-head cryogenic Peltier-cascade analyzer measuring Cloud Point (ASTM D2500/D5771), Pour Point (ASTM D97/D5950), and Cold Filter Plugging Point (CFPP — ASTM D6371 / EN 116) down to -105 °C.',
    physicochemicalPrincipleAr:
      'تُبرّد العينة 45 mL داخل جاكيت Peltier متدرج. يرصد التشتت البصري المحوري تشكل أول بلورة شمع عند نقطة التغيم، وتحدد ذراع الإمالة توقف حركة السطح عند نقطة الانسكاب، بينما تسحب ماصة تفريغ (200 mmH₂O) العينة عبر شبكة 45 µm لتحديد نقطة انسداد المرشح البارد CFPP.',
    physicochemicalPrincipleEn:
      'Stepwise cascade Peltier cooling tracks initial wax nucleation via coaxial fiber-optic scatter (Cloud), gel immobilization via 45° automated jar tilt (Pour), and 45-µm brass wire-mesh vacuum draw restriction > 60 s (CFPP).',
    governingStandards: ['ASTM D97', 'ASTM D2500', 'ASTM D6371', 'EN 116'],
    keyApplications: [
      {
        sectorAr: 'وقود الديزل الشتوي والوقود الحيوي (EN 116 / ASTM D6371 / D2500)',
        sectorEn: 'Winter Diesel Cold-Flow Operability & FAME Biodiesel QC',
        icon: '❄️',
        titleAr: 'منع تجمد الديزل وانسداد فلاتر الشاحنات والمعدات في الأجواء الباردة',
        titleEn: 'Winter Diesel Wax Control & Cold Filter Improver (CFI) Additive Validation',
        descriptionAr:
          'يحدد فعالية المضافات المحسّنة للجريان البارد عبر مقارنة نقطة التغيم بنقطة الانسداد البارد CFPP لحماية محركات الديزل شتاءً.',
        descriptionEn:
          'Certifies arctic/winter diesel grades and proves refinery Cold Flow Improver additive performance across Cloud-to-CFPP spreads.',
        standardCode: 'ASTM D6371 / EN 116 / D2500',
      },
      {
        sectorAr: 'زيوت الأساس، زيوت التوربينات والمحولات الكهربائية (ASTM D97 / D5950)',
        sectorEn: 'Lubricating Base Oils, Hydraulic & Transformer Oils',
        icon: '🛢️',
        titleAr: 'اختبار سيولة زيوت المحركات والهيدروليك عند درجات الحرارة تحت الصفرية',
        titleEn: 'Sub-Zero Pumpability of Automotive, Turbine & Transformer Oils',
        descriptionAr:
          'ضمان عدم تجمد زيوت الأساس والمحولات والهيدروليك أثناء التشغيل البارد والتحقق من إزالة الشموع في وحدات التكرير.',
        descriptionEn:
          'Measures pour point depression in synthetic/mineral lubricants and verifies solvent-dewaxing efficiency at refinery lube units.',
        standardCode: 'ASTM D97 / D5950 / ISO 3016',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاق التبريد الكريوجيني', labelEn: 'Cryogenic Span', valueAr: '+50 °C حتى -105 °C بتبريد Peltier بدون سوائل تبريد خارجية', valueEn: '+50 to -105 °C Cascade Peltier' },
      { labelAr: 'كشف التغيم والانسكاب', labelEn: 'Cloud & Pour Heads', valueAr: 'تشتت بصري محوري للوقود الداكن + ذراع إمالة كل 1 °C أو 3 °C', valueEn: 'Coaxial Optics + 1°C/3°C Tilt' },
      { labelAr: 'مرشح اختبار CFPP', labelEn: 'CFPP Filter Spec', valueAr: 'شبكة نحاسية قياسية 45 µm تحت تفريغ منظم 200 mmH₂O', valueEn: '45 µm Mesh @ 200 mmH₂O Vac' },
      { labelAr: 'التكرارية والتسخين', labelEn: 'Precision & Preheat', valueAr: '±0.1 °C دقة حرارية + تسخين تمهيدي آلي 45 °C لإذابة الشمع', valueEn: '±0.1 °C + Auto 45 °C Preheat' },
    ],
  },

  generic_rvp_vapor_pressure: {
    preciseDefinitionAr:
      'محلل ضغط البخار الجاف للوقود والنفط الخام (Mini-Method Reid Vapor Pressure Analyzer) هو جهاز قياس ترموديناميكي سريع وخالٍ من الزئبق يحدد ضغط البخار الكلي وضغط البخار الجاف المكافئ DVPE عند 37.8 °C بعينة صغيرة 1–10 mL وفق ASTM D5191 و D6378.',
    preciseDefinitionEn:
      'A compact dry Mini-Method Reid Vapor Pressure (RVP) analyzer determining Total Vapor Pressure and Dry Vapor Pressure Equivalent (DVPE) at 37.8 °C using 1–10 mL chilled sample per ASTM D5191 and triple-expansion ASTM D6378.',
    physicochemicalPrincipleAr:
      'يسحب المكبس الدقيق 1.0 mL من العينة المبرّدة داخل حجرة فولاذية مفرّغة عند 37.80 °C ثم يتراجع لتكوين نسبة بخار إلى سائل 4:1 بالضبط. يقيس محوّل الضغط المطلق ضغط الاتزان ويطبّق معادلة التحويل DVPE = 0.965·P_tot − 3.78 kPa.',
    physicochemicalPrincipleEn:
      'Aspirates 1.0 mL chilled fuel into a vacuum-sealed stainless piston heated to 37.80 °C and expands to a 4:1 vapor-to-liquid ratio (or triple steps for dissolved-gas subtraction); piezo diaphragm sensor converts P_tot to ASTM DVPE.',
    governingStandards: ['ASTM D5191', 'ASTM D6378', 'EN 13016-1', 'EPA RFG'],
    keyApplications: [
      {
        sectorAr: 'مواصفات البنزين، مزائج الإيثانول والامتثال البيئي (ASTM D5191 / EPA)',
        sectorEn: 'Gasoline Seasonal Volatility, Ethanol Blends & Vapor-Lock Control',
        icon: '⛽',
        titleAr: 'ضبط ضغط البخار الفصلي للبنزين ومزائج الإيثانول E10/E85 دون تدخل مائي',
        titleEn: 'Summer EPA VOC Emissions Compliance & Winter Cold-Start Butane Blending',
        descriptionAr:
          'تمكّن الطريقة الجافة من قياس بنزين الإيثانول بدقة دون أخطاء ذوبان الكحول في الماء، وتحدد مزج البيوتان في المصافي.',
        descriptionEn:
          'Dry 4:1 measurement prevents ethanol/water phase distortion while maximizing safe refinery butane blending margins.',
        standardCode: 'ASTM D5191 / EN 13016',
      },
      {
        sectorAr: 'النفط الخام، المكثفات، والمذيبات المتطايرة (ASTM D6378 / D6377)',
        sectorEn: 'Crude Oil Stabilization, Condensates & Tanker Safety RVP',
        icon: '🚢',
        titleAr: 'تقييم استقرار النفط الخام والمكثفات قبل النقل البحري والأنابيب',
        titleEn: 'Triple-Expansion Crude Oil VPCR4 Vapor Pressure & Transport Safety',
        descriptionAr:
          'يعزل التمدد الثلاثي الغازات الخفيفة المنحلة (الميثان/الإيثان/النيتروجين) لتقدير ضغط بخار النفط الخام الحقيقي بدقة.',
        descriptionEn:
          'Triple-expansion eliminates dissolved air/methane bias when certifying crude oil vapor pressure from floating-piston cylinders.',
        standardCode: 'ASTM D6378 / ASTM D6377',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'حجم العينة والزمن', labelEn: 'Sample & Speed', valueAr: '1.0 mL قياس (2.2 mL مع الشطف) خلال ~5 دقائق', valueEn: '1.0 mL Sample | ~5 Min Run' },
      { labelAr: 'نطاق الضغط والحرارة', labelEn: 'Pressure & Temp', valueAr: '0 – 1,000 kPa (±0.2 kPa تكرارية) • 0 – 120 °C (37.80 °C)', valueEn: '0–1000 kPa (±0.2) | 37.8 °C' },
      { labelAr: 'نسبة البخار للسائل', labelEn: 'V/L Expansion', valueAr: '4:1 آلية ثابتة (D5191) ومتعددة 0.02:1–4:1 (D6378)', valueEn: '4:1 Exact + Triple Expansion' },
      { labelAr: 'المقاومة الكيميائية', labelEn: 'Wetted Seals', valueAr: 'مكبس 316L وأختام Kalrez FFKM مع فحص تسريب آلي', valueEn: '316L + Kalrez FFKM Auto-Leak' },
    ],
  },

  generic_octane_cetane_analyzer: {
    preciseDefinitionAr:
      'محلل رقم الأوكتان والسيتان الطيفي للوقود (NIR Optical Octane & Cetane Number Analyzer) هو مطياف أشعة تحت حمراء قريبة صلب (800–1100 nm) يقيس فوراً RON و MON ومؤشر الطرق AKI للبنزين ورقم السيتان CN للديزل ونسب الإيثانول والعطريات خلال 20 ثانية.',
    preciseDefinitionEn:
      'A solid-state 14-band Near-Infrared (NIR) optical fuel analyzer quantifying Gasoline RON (ASTM D2699), MON (ASTM D2700), AKI, Diesel Cetane Number (ASTM D613), and % Ethanol/MTBE/Aromatics in 20 seconds via PLS chemometrics.',
    physicochemicalPrincipleAr:
      'يرسل مصفوف 14 ثنائياً ضوئياً حزم NIR عبر مسار بصري 75 mm في الكوفيت الذهبي لقياس توافقيات اهتزاز روابط C–H (ميثيل CH₃، ميثيلين CH₂، وعطريات) و O–H، ثم يحوّلها محرك الانحدار الجزئي PLS المعاير على محركات CFR إلى أرقام الأوكتان والسيتان بدقة عالية.',
    physicochemicalPrincipleEn:
      'Measures third-overtone CH₃, CH₂, aromatic C–H, and alcohol O–H NIR absorbances across a 75 mm gold-plated cuvette path; factory CFR-calibrated Partial Least Squares (PLS) models solve RON, MON, CN, and oxygenate content simultaneously.',
    governingStandards: ['ASTM D2699 (Corr)', 'ASTM D2700 (Corr)', 'ASTM D613 (Corr)', 'EN 228'],
    keyApplications: [
      {
        sectorAr: 'مختبرات خلط الوقود بالمصافي ومحطات التوزيع والجمارك',
        sectorEn: 'Refinery Blending QC, Fuel Terminals & Customs Adulteration Checks',
        icon: '🔬',
        titleAr: 'تقدير فوري لـ RON 91 / 95 / 98 و MON و (R+M)/2 وتوفير تكلفة محرك CFR',
        titleEn: '20-Second RON / MON / AKI Tank-Release & Anti-Adulteration Screening',
        descriptionAr:
          'يتحقق من مطابقة شحنات البنزين 91 و 95 و 98 ويكشف الغش بالميثانول أو النافتا الرخيصة خلال ثوانٍ في الميدان والمختبر.',
        descriptionEn:
          'Verifies RON 91/95/98 grades in seconds and flags illegal naphtha dilution or excessive methanol/MTBE oxygenate spikes.',
        standardCode: 'ASTM D2699 / D2700 NIR',
      },
      {
        sectorAr: 'جودة وقود الديزل والوقود الحيوي (ASTM D613 / D4737)',
        sectorEn: 'Diesel Cetane Number (CN), Cetane Index & Biodiesel FAME %',
        icon: '🚛',
        titleAr: 'قياس رقم السيتان CN ونسبة الديزل الحيوي FAME لتحسين الاشتعال الضاغط',
        titleEn: 'Rapid Diesel Cetane Rating & FAME Blend Verification',
        descriptionAr:
          'يحسّن ضبط رقم السيتان كفاءة اشتعال محركات الديزل الثقيلة ويخفض انبعاثات الدخان الأسود وأكاسيد النيتروجين.',
        descriptionEn:
          'Optimizes diesel auto-ignition quality, cold-start smoothness, and particulate emissions without slow single-cylinder cetane engines.',
        standardCode: 'ASTM D613 / D4737',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى البصري والمسار', labelEn: 'NIR Optics & Path', valueAr: '14 حزمة ضيقة 810–1045 nm • كوفيت 75 mL مسار 75 mm', valueEn: '14-Band NIR | 75 mm Cuvette' },
      { labelAr: 'دقة الأوكتان والسيتان', labelEn: 'Precision vs CFR', valueAr: '±0.2–0.4 وحدة أوكتان RON/MON • ±0.5–0.8 وحدة سيتان', valueEn: '±0.3 Octane | ±0.6 Cetane' },
      { labelAr: 'زمن التحليل والنتائج', labelEn: 'Speed & Outputs', valueAr: '20 ثانية • RON, MON, AKI, CN, EtOH%, MTBE%, Arom%', valueEn: '20 sec | Multi-Parameter PLS' },
      { labelAr: 'كشف العينات الشاذة', labelEn: 'Outlier Diagnostics', valueAr: 'تحذير مسافة ماهالانوبيس H التلقائي لمنع قراءات مضللة', valueEn: 'Mahalanobis H-Distance Guard' },
    ],
  },

  generic_gc_ms: {
    preciseDefinitionAr:
      'منظومة كروماتوغرافيا الغاز المقترنة بمطياف الكتلة رباعي الأقطاب (GC-MS Quadrupole) هي التقنية المرجعية الأعلى للفصل الجزيئي عالي الدقة والتعريف الكتلي للمركبات الطيارة وشبه الطيارة عبر مكتبات NIST القياسية.',
    preciseDefinitionEn:
      'A coupled Capillary Gas Chromatograph–Quadrupole Mass Spectrometer (GC-MS) uniting temperature-programmed capillary separation with 70 eV Electron Impact (EI) mass filtration (m/z 10–1050) for definitive NIST identification and sub-ppb SIM quantitation.',
    physicochemicalPrincipleAr:
      'يفصل العمود الشعري في فرن الـ GC مكونات الخليط الغازي حسب تطايرها وقطبيتها، ثم تنتقل عبر خط نقل مسخّن (حتى 350 °C) إلى مصدر التأين الإلكتروني (EI 70 eV) في فراغ توربيني (< 2×10⁻⁵ Torr). تفرز قضبان الكوارتز رباعية الأقطاب الشظايا الأيونية حسب نسبة الكتلة للشحنة (m/z) مع مطابقة تلقائية لمكتبة NIST.',
    physicochemicalPrincipleEn:
      'Volatiles vaporize inside a split/splitless inlet, separate across a fused-silica capillary column, and pass through a 350 °C transfer interface into a turbo-pumped 70 eV EI source where RF/DC quadrupole rods resolve m/z 10–1050 fragments in simultaneous Scan and SIM modes.',
    governingStandards: ['ASTM D5769', 'EPA 8270 / 524.2', 'USP <467>', 'ICH M7'],
    keyApplications: [
      {
        sectorAr: 'البتروكيماويات وتوصيف الهيدروكربونات (ASTM D5769 / D5580 / PIONA)',
        sectorEn: 'Refinery Aromatics (BTX), Oxygenates & Trace Sulfur Speciation',
        icon: '🛢️',
        titleAr: 'تقدير البنزين والتولوين والزيلين (BTX) والـ PAHs وتفكيك بصمة النفط الخام',
        titleEn: 'ASTM D5769 Total Aromatics in Gasoline & Petroleum Biomarker Fingerprinting',
        descriptionAr:
          'يفصل ويحدد بدقة كل مركب عطري وأليفاتي متشابه، بما فيها البنزين المسرطن (< 1% vol) ومركبات الـ PAHs والثيوفينات.',
        descriptionEn:
          'Separates and quantifies individual C6–C12 aromatics, benzene (< 1% v/v), oxygenates, and polycyclic biomarkers without co-elution ambiguity.',
        standardCode: 'ASTM D5769 / ASTM D5769-20',
      },
      {
        sectorAr: 'البيئة والمياه، الدواء والسموم، وسلامة الأغذية (EPA / USP / ICH M7)',
        sectorEn: 'Environmental VOCs/PAHs, Pharma Nitrosamines & Food Pesticides',
        icon: '🧪',
        titleAr: 'كشف النيتروزامينات والمذيبات المتبقية والملوثات العضوية عند تراكيز ppt–ppb',
        titleEn: 'Ultra-Trace Nitrosamines (NDMA), EPA 8270 SVOCs & Pesticide Screening',
        descriptionAr:
          'تحديد الشوائب المسرطنة والمركبات العطرية متعددة الحلقات والمبيدات بدقة مطابقة مكتبية مع معايير داخلية ديوتيرية.',
        descriptionEn:
          'Delivers sub-ppb SIM quantitation paired with full-scan NIST library confirmation for regulated toxins, leachables, and priority pollutants.',
        standardCode: 'EPA 8270E / USP <467>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى الكتلي والسرعة', labelEn: 'Mass Range & Speed', valueAr: 'm/z 10 – 1,050 amu بسرعة مسح حتى 20,000 u/s (Scan/SIM)', valueEn: 'm/z 10–1,050 | 20,000 u/s' },
      { labelAr: 'الحساسية والتأين', labelEn: 'Ion Source & IDL', valueAr: 'تأين إلكتروني مزدوج الفتيل 70 eV • حد كشف IDL ≤ 10 fg OFN', valueEn: 'Dual-Filament 70 eV | ≤ 10 fg' },
      { labelAr: 'نظام التفريغ التوربيني', labelEn: 'High-Vacuum Turbo', valueAr: 'مضخة توربينية 255 L/s تصل إلى 10⁻⁵ Torr مع معايرة PFTBA', valueEn: '255 L/s Turbo | PFTBA Tune' },
      { labelAr: 'الأتمتة والفرن الشعري', labelEn: 'GC Oven & Turret', valueAr: 'فرن حتى 450 °C (120 °C/min) + حاقن آلي 150 قارورة', valueEn: '450 °C Oven + 150-Vial Turret' },
    ],
  },

  generic_cod_reactor_photometer: {
    preciseDefinitionAr:
      'منظومة مفاعل الهضم الحراري ومقياس الأكسجين المستهلك كيميائياً (COD Thermoreactor & Barcode Photometer) هي وحدة معيارية مطابقة لـ EPA 410.4 و ISO 15705 تقيس الحمل العضوي الإجمالي في مياه الصرف الصحي والصناعي ومياه الشرب إضافة إلى الأمونيا والنترات والفوسفور والكلور.',
    preciseDefinitionEn:
      'An integrated EPA 410.4 / ISO 15705 Closed-Reflux COD Thermoreactor (150 °C, 24 wells) and Rotating-Barcode Multiparameter Photometer quantifying COD (0.7–15,000 mg/L O₂), NH₃-N, NO₃⁻, TN, TP, Cl₂, and Cr⁶⁺.',
    physicochemicalPrincipleAr:
      'يُؤكسَد الحمل العضوي داخل أنابيب مغلقة على 150 °C لمدة 120 دقيقة بمزيج ثاني كرومات البوتاسيوم وحمض الكبريتيك المحفّز بالفضة (مع حجب الكلوريدات بكبريتات الزئبق HgSO₄)، ثم يُقاس اختزال Cr⁶⁺ إلى Cr³⁺ طيفياً عند 420 nm أو 620 nm بمسح باركود دوّار.',
    physicochemicalPrincipleEn:
      'Sealed acidic potassium dichromate/Ag₂SO₄ oxidizes organics at 150 °C for 2 hours while HgSO₄ masks chloride interference; rotating LED photometry measures Cr⁶⁺ depletion (420 nm) or Cr³⁺ formation (620 nm).',
    governingStandards: ['EPA 410.4', 'ISO 15705', 'APHA 5220D', 'DIN 38409-H41'],
    keyApplications: [
      {
        sectorAr: 'محطات معالجة الصرف الصحي والصناعي (WWTP Effluent Control)',
        sectorEn: 'Municipal & Industrial Wastewater Effluent Compliance',
        icon: '🌊',
        titleAr: 'مراقبة حمل التصريف اليومي COD والنيتروجين الكلي والفوسفور TN/TP',
        titleEn: 'Rapid 2-Hour COD Discharge Profiling & Nutrient Removal Monitoring',
        descriptionAr:
          'يتحقق من مطابقة مياه الصرف المعالجة لحدود التصريف البيئية وتوجيه أحواض التهوية قبل ظهور نتائج BOD₅.',
        descriptionEn:
          'Delivers actionable COD/TN/TP compliance feedback in 2 hours instead of waiting 5 days for biological oxygen demand.',
        standardCode: 'EPA 410.4 / ISO 15705',
      },
      {
        sectorAr: 'معالجة مياه الصناعات الغذائية والورق والبتروكيماويات',
        sectorEn: 'High-Strength Food, Pulp & Petrochemical Effluent Screening',
        icon: '🏭',
        titleAr: 'قياس نطاقات COD العالية حتى 15,000 mg/L مع فحص استرداد KHP',
        titleEn: 'High-Range (200–15,000 mg/L O₂) Industrial Waste Digestions & KHP QC',
        descriptionAr:
          'يمكّن محطات المعالجة البيولوجية واللاهوائية من ضبط كفاءة الهاضم وتجنب الصدمات العضوية.',
        descriptionEn:
          'Protects anaerobic/aerobic bioreactors from organic shock loads with traceable 500 mg/L KHP verification.',
        standardCode: 'Standard Methods 5220D',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'كتلة الهضم والسعة', labelEn: 'Thermoreactor Block', valueAr: '24 بئراً بقطر 16 mm (منطقتان 150 °C / 105 °C ±0.5 °C)', valueEn: '24 × 16 mm Wells | Dual 150/105 °C' },
      { labelAr: 'نطاقات قياس COD', labelEn: 'COD Measurement Span', valueAr: '0.7–40 | 3–150 | 20–1,500 | 200–15,000 mg/L O₂', valueEn: '0.7 – 15,000 mg/L O₂ (4 Ranges)' },
      { labelAr: 'حاجب الكلوريدات', labelEn: 'Chloride Tolerance', valueAr: 'تغطية تداخل Cl⁻ حتى 2,000 mg/L بفضل كبريتات الزئبق', valueEn: 'Up to 2,000 mg/L Cl⁻ Masked' },
      { labelAr: 'البصريات وضمان الجودة', labelEn: 'Barcode & AQA', valueAr: '8 أطوال موجية LED + قارئ باركود دوار 360° + KHP QC', valueEn: '8-λ LED + 360° Barcode + AQA' },
    ],
  },

  generic_bod_respirometer: {
    preciseDefinitionAr:
      'نظام قياس الطلب البيوكيميائي للأكسجين المانومتري BOD₅ (Manometric 6-Position Respirometer System) هو جهاز خالٍ من الزئبق يحفظ 6 عبوات عنبرية 500 mL داخل حاضنة 20.0 °C لمتابعة استهلاك الأكسجين البيولوجي عبر هبوط الضغط الحيزي خلال 5–28 يوماً.',
    preciseDefinitionEn:
      'A mercury-free 6-station piezoresistive BOD₅ respirometer operating inside a 20.0 ± 0.5 °C dark incubator, continuously measuring biological oxygen uptake via closed-bottle headspace pressure drop.',
    physicochemicalPrincipleAr:
      'تستهلك الكائنات الهوائية الأكسجين المذاب لأكسدة المادة العضوية القابلة للتحلل وتنتج غاز CO₂؛ تمتص أقراص NaOH/KOH في مصيدة العنق كامل CO₂، فيؤدي ذلك إلى انخفاض صافٍ في ضغط الهواء داخل العبوة يتناسب مباشرة مع BOD₅ بوحدة mg/L O₂.',
    physicochemicalPrincipleEn:
      'Aerobic microorganisms consume O₂ and evolve CO₂ which is scrubbed quantitatively by KOH/NaOH pellets inside neck quivers; the proportional piezoresistive pressure drop converts directly to mg/L BOD₅.',
    governingStandards: ['ISO 5815-1', 'APHA 5210D', 'EN 1899-1', 'OECD 301F'],
    keyApplications: [
      {
        sectorAr: 'محطات معالجة مياه الصرف والمراقبة النهرية (ISO 5815 / APHA 5210D)',
        sectorEn: 'Municipal Wastewater BOD₅ & Biodegradability Ratios',
        icon: '🧪',
        titleAr: 'قياس مباشر بدون تخفيف متسلسل حتى 4,000 mg/L ورسم المنحنى اليومي',
        titleEn: 'Undiluted Respirometric BOD₅ up to 4,000 mg/L with 5-Day Curves',
        descriptionAr:
          'يتيح قياس الصرف الصناعي المركز دون سلسلة تخفيفات Winkler ويكشف السموم المثبطة للنمو خلال اليوم الأول.',
        descriptionEn:
          'Eliminates tedious DO dilution bottles and immediately detects toxic shock lag phases via continuous Day 1–5 kinetics.',
        standardCode: 'APHA 5210D / DIN EN 1899',
      },
      {
        sectorAr: 'اختبارات التحلل الحيوي السريع OECD 301F وإدارة الحمأة',
        sectorEn: 'OECD 301F Ready Biodegradability & Sludge Activity',
        icon: '🌱',
        titleAr: 'دراسة قابلية التحلل الحيوي للمنظفات والمواد الكيميائية خلال 28 يوماً',
        titleEn: '28-Day Chemical Biodegradability & Respiration Inhibition Assays',
        descriptionAr:
          'يسجل منحنى التنفس الآلي حتى 28 يوماً لحساب نسبة التحلل الحيوي مقارنةً بالطلب النظري على الأكسجين ThOD.',
        descriptionEn:
          'Logs oxygen uptake profiles over 28 days to verify % ThOD biodegradability for REACH and environmental registrations.',
        standardCode: 'OECD 301F',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'نطاقات BOD₅ المدمجة', labelEn: 'BOD₅ Ranges', valueAr: '0–40 حتى 0–4,000 mg/L باختيار حجم العينة (7 نطاقات)', valueEn: '0–40 to 0–4,000 mg/L (7 Spans)' },
      { labelAr: 'المجسات المانومترية', labelEn: 'Sensor Heads', valueAr: '6 رؤوس بيزوريستيفي خالية من الزئبق (500–1,350 hPa)', valueEn: '6× Piezoresistive Mercury-Free' },
      { labelAr: 'التحريك والحضانة', labelEn: 'Stirring & Temp', valueAr: 'منصة حثية لا مسخّنة 400 rpm + حاضنة مظلمة 20.0 ± 0.5 °C', valueEn: 'Inductive 400 rpm + 20.0 °C' },
      { labelAr: 'معيار الضبط الحيوي', labelEn: 'QC Reference Check', valueAr: 'تحقق GGA القياسي (Glucose-Glutamic Acid 198 ± 30.5 mg/L)', valueEn: 'GGA Standard 198 ± 30.5 mg/L' },
    ],
  },

  generic_jar_tester: {
    preciseDefinitionAr:
      'جهاز اختبار الترويب والتخثير سداسي المجاذيف (6-Paddle Jar Tester ASTM D2035) هو منصة معالجة محاكاة معملية متزامنة السرعة تضم ستة أكواب 1 L وإضاءة سفلية باردة لتحديد الجرعة المثلى للمروّبات والبوليمرات في محطات المياه.',
    preciseDefinitionEn:
      'An ASTM D2035 / AWWA B200 6-paddle synchronized variable-speed flocculator with 1,000 mL jars and cool-white LED bottom diffuser stage optimizing coagulant/polymer dosing and settling rates.',
    physicochemicalPrincipleAr:
      'يعمل الخلط السريع (Flash Mix بتدرج سرعة G عالٍ 300–600 s⁻¹) على معادلة الشحنة السطحية للغرويات السالبة بأيونات Al³⁺/Fe³⁺، يليه التنديف البطيء (G = 20–50 s⁻¹) لدمج الجسيمات الدقيقة في ندف ثقيلة تترسب بالجاذبية في المرحلة الساكنة.',
    physicochemicalPrincipleEn:
      'High-G flash mixing disperses trivalent metal coagulants to neutralize negative colloidal zeta potential, followed by low-shear slow G flocculation growing dense aggregates that settle rapidly under quiescent Stokes conditions.',
    governingStandards: ['ASTM D2035', 'AWWA B200', 'US EPA Enhanced Coag.', 'ISO 9001'],
    keyApplications: [
      {
        sectorAr: 'محطات تنقية مياه الشرب وتحلية المياه البحرية (RO Pre-Treatment)',
        sectorEn: 'Potable Water Clarification & Desalination DAF/UF Pre-Treatment',
        icon: '💧',
        titleAr: 'تحسين جرعات الشبّة و PACl وخفض العكارة والمواد العضوية NOM',
        titleEn: 'Alum / PACl Dose Optimization for < 0.5 NTU Turbidity & TOC Removal',
        descriptionAr:
          'يحدد أدنى جرعة مروّب ودرجة pH مثلى لإزالة العكارة والطمي وخفض مخلفات ثلاثي هالوميثان THM.',
        descriptionEn:
          'Identifies the exact optimum pH and coagulant dose lowering settled turbidity, UV₂₅₄ organics, and disinfection byproduct precursors.',
        standardCode: 'ASTM D2035 / EPA',
      },
      {
        sectorAr: 'معالجة الصرف الصناعي وفصل الزيوت بالطفو (DAF) والحمأة',
        sectorEn: 'Industrial Effluent Chemical Precipitation & Polymer Floc Aid',
        icon: '🏭',
        titleAr: 'اختبار البوليمرات الكاتيونية والأنيونية وتقدير زمن الترسيب',
        titleEn: 'Polymer Screening & Floc Settling Velocity Benchmarking',
        descriptionAr:
          'يضبط زمن المزج وسرعة السكاكين دون تمزيق الندف لتحسين فصل المعادن الثقيلة والفوسفات.',
        descriptionEn:
          'Evaluates anionic/cationic flocculant aids to maximize heavy-metal hydroxide and phosphorus precipitation.',
        standardCode: 'AWWA Coagulation Manual',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المجاذيف والتزامن', labelEn: 'Synchronized Drive', valueAr: '6 مجاذيف 316L SS متطابقة السرعة 10–300 rpm (±1 rpm)', valueEn: '6× 316L SS | 10–300 rpm (±1 rpm)' },
      { labelAr: 'البرامج متعددة المراحل', labelEn: 'Multi-Step Memory', valueAr: '10 برامج × 5 مراحل تلقائية (خلط سريع -> تنديف -> ترسيب)', valueEn: '10 Programs × 5 Stepped Stages' },
      { labelAr: 'منصة المراقبة الضوئية', labelEn: 'Floc Illuminator', valueAr: 'إضاءة LED باردة سفلية خالية من الحمل الحراري + خلفية سوداء', valueEn: 'Zero-Heat LED + Matte Black' },
      { labelAr: 'أكواب التجارب', labelEn: 'Jar Array', valueAr: '6 أكواب بوروسيليكات سعة 1,000 mL مع قواعد تمركز مضادة للانزلاق', valueEn: '6 × 1,000 mL Boro-Floc Jars' },
    ],
  },

  generic_lc_ms_ms: {
    preciseDefinitionAr:
      'نظام كروماتوغرافيا السائل المقترنة بمطياف الكتلة الترادفي ثلاثي الرباعي (LC-MS/MS QQQ) هو الأداة التحليلية الحاسمة لتحديد الملوثات الأثرية القطبية وغير المتطايرة في المياه والأغذية والدواء حتى مستوى أجزاء من التريليون (ng/L) بتقنية MRM.',
    preciseDefinitionEn:
      'A high-pressure UHPLC coupled to a Heated-ESI Triple Quadrupole Tandem Mass Spectrometer (LC-MS/MS) achieving part-per-trillion (ng/L) Multiple Reaction Monitoring (MRM) sensitivity for PFAS, pesticides, and nitrosamines.',
    physicochemicalPrincipleAr:
      'تفصل الكروماتوغرافيا السائلة الخالية من التفلون الملوثات ثم تحوّلها فوهة H-ESI تحت الضغط الجوي إلى أيونات جزيئية؛ يعزل Q1 الأيون السلف المحدد، ويفتته q2 بالتصادم مع الأرغون (CID)، ويختار Q3 شظيتين كمية ونوعية مما يلغي ضجيج المصفوفة.',
    physicochemicalPrincipleEn:
      'PFAS-free UHPLC resolves polar analytes into a 550 °C Heated-ESI nozzle; Q1 selects precursor ions, pressurized q2 argon cell executes Collision-Induced Dissociation, and Q3 monitors quantifier/qualifier product ions.',
    governingStandards: ['EPA 533', 'EPA 537.1', 'EU 2020/2184', 'ICH Q2 / M7'],
    keyApplications: [
      {
        sectorAr: 'مراقبة مياه الشرب ومكافحة الملوثات الأبدية PFAS (EPA 533 / 537.1)',
        sectorEn: 'Drinking Water PFAS "Forever Chemicals" & Pharmaceutical Residues',
        icon: '🧬',
        titleAr: 'قياس PFOA و PFOS و GenX حتى حد < 1–4 ng/L (أجزاء من التريليون)',
        titleEn: 'Ultra-Trace EPA 533 / 537.1 PFAS Quantitation at < 2 ng/L',
        descriptionAr:
          'يفصل أكثر من 29–40 مركب PFAS قصير وطويل السلسلة باستخدام عمود التأخير Isolator ومعايير ¹³C النظيرية.',
        descriptionEn:
          'Resolves 29+ short- and long-chain PFAS congeners using ¹³C mass-labeled internal standards and PTFE-free pump delay isolation.',
        standardCode: 'EPA 533 / EPA 537.1',
      },
      {
        sectorAr: 'متبقيات المبيدات والسموم الفطرية والنيتروزامينات الدوائية (LC-MS/MS)',
        sectorEn: 'Multi-Residue QuEChERS Pesticides & Nitrosamine Impurity Control',
        icon: '🌾',
        titleAr: 'مسح أكثر من 300 مبيد ومضاد حيوي ونيتروزامين في حقنة واحدة بالـ Scheduled MRM',
        titleEn: '300+ Pesticide / Veterinary Drug / Nitrosamine Scheduled-MRM Panels',
        descriptionAr:
          'تبديل قطبية سريع +/- خلال 15 ms ومراقبة انتقائية لـ NDMA و NDEA في المياه والأدوية والمحاصيل.',
        descriptionEn:
          'Rapid < 15 ms polarity switching monitors multi-class toxins in complex river, food, and pharmaceutical matrices.',
        standardCode: 'SANTE /11312 / FDA NDMA',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المحلل الترادفي و MRM', labelEn: 'QQQ Mass & Speed', valueAr: 'Q1–q2–Q3 بمعدل 500 MRM/ثانية (Dwell 0.5 ms) • m/z 5–2,000', valueEn: '500 MRM/s | m/z 5–2,000' },
      { labelAr: 'مصدر التأيين والقطبية', labelEn: 'H-ESI Polarity Switch', valueAr: 'H-ESI متعامد ضد التلوث + تبديل قطبية +/- خلال < 15 ms', valueEn: 'Orthogonal H-ESI | < 15 ms' },
      { labelAr: 'الحساسية الكتلية', labelEn: 'Instrument Sensitivity', valueAr: '1 pg Reserpine S/N > 500,000:1 • حد كشف PFAS < 0.5 ng/L', valueEn: '1 pg S/N > 500,000:1' },
      { labelAr: 'تجهيز PFAS والتفريغ', labelEn: 'PFAS Kit & Vacuum', valueAr: 'خطوط PEEK/فولاذ + عمود Delay Isolator + تفريغ توربو مزدوج', valueEn: 'PFAS-Free + Dual Turbo' },
    ],
  },

  generic_mercury_analyzer: {
    preciseDefinitionAr:
      'محلل الزئبق الأثري بالبخار البارد والفلورة الذرية (Cold-Vapor Atomic Fluorescence Mercury Analyzer — CVAFS) هو جهاز فائق التخصص لقياس الزئبق الكلي والعضوي في مياه الشرب والبحار والأسماك والنفط الخام عند حدود أجزاء من الكوادرليون (0.05 ng/L).',
    preciseDefinitionEn:
      'An ultra-trace EPA 1631E / EPA 245.7 Cold-Vapor Atomic Fluorescence & Absorption Mercury Analyzer uniting BrCl/SnCl₂ cold reduction, dual 500 °C gold-sand amalgamation, and 253.7 nm 90° fluorescence down to 0.05 ng/L.',
    physicochemicalPrincipleAr:
      'تؤكسد برومات البروم BrCl جميع أشكال الزئبق إلى Hg²⁺، ثم يختزلها SnCl₂ في فاصل الغاز-السائل إلى ذرات زئبق متطايرة Hg⁰ تُسحَب بالأرغون عبر مجفف Nafion نحو مصيدة رمل الذهب (مملغمة 500 °C) لتطلق نبضة ذرية تبعث فلورة عند 253.7 nm.',
    physicochemicalPrincipleEn:
      'SnCl₂ chemically reduces BrCl-digested Hg²⁺ to volatile Hg⁰ gas inside a vortex GLS; argon sweeps dried Hg⁰ through Nafion onto dual gold-sand traps that thermally flash-desorb (500 °C) into a 253.7 nm 90° fluorescence cell.',
    governingStandards: ['EPA 1631E', 'EPA 245.7', 'ISO 17852', 'UOP 938 (Crude Hg)'],
    keyApplications: [
      {
        sectorAr: 'مياه الشرب، المحيطات، ومياه الصرف المقيدة (EPA 1631E / ISO 17852)',
        sectorEn: 'Ultra-Trace Drinking Water, Seawater & Wastewater Effluent Hg',
        icon: '💎',
        titleAr: 'كشف الزئبق عند < 0.5 ng/L (تحت الحد الأوروبي والأمريكي للشرب والحياة المائية)',
        titleEn: 'Sub-ppt (0.05 ng/L) Environmental Compliance Below Strict Criteria',
        descriptionAr:
          'يتفوق بحساسية 100–1,000 ضعف على الـ ICP-OES و AAS دون تأثيرات تداخل البلازما أو الذاكرة.',
        descriptionEn:
          'Achieves 100–1,000× better MDL than ICP-OES/flame AAS with zero polyatomic interference or carryover memory.',
        standardCode: 'EPA 1631E / EPA 245.7',
      },
      {
        sectorAr: 'المأكولات البحرية، الرواسب، والنفط الخام والغاز الطبيعي (UOP 938)',
        sectorEn: 'Seafood Methylmercury, Soil & Refinery Crude/Condensate Hg Screening',
        icon: '🐟',
        titleAr: 'حماية المبادلات الألمنيوم في المصافي والرقابة الغذائية للأسماك والرواسب',
        titleEn: 'Biota Toxicity Audits & Refinery Mercury-Induced Corrosion Prevention',
        descriptionAr:
          'يقيس آثار الزئبق السامة في التونة والرواسب ومكثفات الغاز لتجنب تآكل مبادلات الألومنيوم الكريوجينية.',
        descriptionEn:
          'Quantifies bioaccumulated mercury in seafood/sediment and safeguards cryogenic aluminum heat exchangers in LNG/refinery streams.',
        standardCode: 'ISO 17852 / UOP 938',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'حد الكشف والمدى', labelEn: 'MDL & Linear Span', valueAr: 'MDL 0.05 ng/L (EPA 1631) • مدى خطي 0.05 ng/L – 250 µg/L', valueEn: '0.05 ng/L MDL | 5 Decades' },
      { labelAr: 'تقنية المملغمة والتنظيف', labelEn: 'Amalgamation Mode', valueAr: 'مملغمة مزدوجة بالرمل الذهبي 500 °C + مجفف Nafion مستمر', valueEn: 'Dual Gold Trap (500 °C) + Nafion' },
      { labelAr: 'البصريات الفلورية', labelEn: 'CVAFS 253.7 nm Cell', valueAr: 'خلية كوارتز محمية بالأرغون + كاشف PMT عمودي Solar-Blind', valueEn: '90° Ar-Sheathed 253.7 nm PMT' },
      { labelAr: 'الحاقن النظيف والأمان', labelEn: 'HEPA Sampler & Exhaust', valueAr: 'حاقن 120–180 أنبوباً بغطاء HEPA + مصيدة كربون مذهب للعادم', valueEn: 'HEPA 180-Pos + Gold-C Scrubber' },
    ],
  },

  generic_orbital_shaker: {
    preciseDefinitionAr:
      'الهزاز المداري المخبري (Orbital Platform Shaker) هو جهاز خلط وتهوية مستمرة يعمل بمحرك لا فرشي ثلاثي اللامركزية بسرعة 30–500 rpm لمجانسة مساحيق الأوساط المغذية (Agar & Broths) قبل التعقيم وتهوية المزارع السائلة داخل الحواضن.',
    preciseDefinitionEn:
      'A brushless triple-eccentric Orbital Platform Shaker (30–500 rpm, 19/25 mm orbit) delivering smooth vortex aeration for aerobic microbial broths and uniform dehydration-free culture media reconstitution.',
    physicochemicalPrincipleAr:
      'تولّد الحركة الدائرية المدارية موجة دورانية لطيفة في السائل تعظّم مساحة التلامس مع الأوكسجين (kLa) دون تكوين رغوة مفرطة أو ترطيب سدادات القطن المعقمة.',
    physicochemicalPrincipleEn:
      'Circular orbital displacement induces a rotating vortex wave that maximizes oxygen mass transfer (kLa) into Erlenmeyer flasks while preventing neck-plug wetting and shear damage.',
    governingStandards: ['USP <61>', 'USP <1117>', 'ISO 11133', 'WHO GLP'],
    keyApplications: [
      {
        sectorAr: 'تحضير الأوساط وإثراء الميكروبات (Media Prep & Enrichment)',
        sectorEn: 'Media Reconstitution & Broth Enrichment',
        icon: '🧪',
        titleAr: 'إذابة الأوساط الجافة وتهوية مزارع الإثراء الهوائية',
        titleEn: 'Uniform Broth Reconstitution & Aerobic Enrichment Mixing',
        descriptionAr:
          'يمنع تكتل مساحيق الآغار قبل الغليان ويوفر تهوية متساوية لمزارع الكشف عن Pseudomonas و Staphylococcus.',
        descriptionEn:
          'Prevents powder clumping prior to autoclaving and maintains homogeneous oxygen transfer for enrichment broths.',
        standardCode: 'USP <61>/<62> / ISO 11133',
      },
      {
        sectorAr: 'مختبرات الفاعلية الحيوية (Biotech & Pharma)',
        sectorEn: 'Antibiotic Bioassay & Inoculum Standardization',
        icon: '🧬',
        titleAr: 'تحضير اللقاحات البكتيرية القياسية واختبارات التحمل',
        titleEn: 'Inoculum Standardization & Antimicrobial Challenge Mixing',
        descriptionAr:
          'حفظ المعلّقات الجرثومية متجانسة الكثافة الضوئية OD600 أثناء اختبارات فعالية المواد الحافظة USP <51>.',
        descriptionEn:
          'Maintains uniform microbial suspension optical density during USP <51> antimicrobial preservative challenge testing.',
        standardCode: 'USP <51> / EP 5.1.3',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى الدوراني والدقة', labelEn: 'Speed & Accuracy', valueAr: '30 – 500 rpm (±1 rpm) بإقلاع ناعم Soft-Start', valueEn: '30 – 500 rpm (±1 rpm)' },
      { labelAr: 'قطر المدار والحمولة', labelEn: 'Orbit & Load', valueAr: 'مدار 19 أو 25 مم • حمولة مستمرة حتى 15 kg', valueEn: '19/25 mm Orbit • 15 kg Load' },
      { labelAr: 'حماية الحمل الزائد', labelEn: 'Imbalance Cutout', valueAr: 'مستشعر اختلال التوازن يوقف التشغيل عند فك المشابك', valueEn: 'Auto Imbalance Protection' },
      { labelAr: 'ملاءمة الحاضنة', labelEn: 'Chamber Rating', valueAr: 'محرك لا فرشي يعمل داخل حواضن 4–50 °C و 80% RH', valueEn: '4–50 °C / 80% RH Rated' },
    ],
  },

  generic_steam_autoclave: {
    preciseDefinitionAr:
      'منظومة الأوتوكلاف الميكروبيولوجي بالبخار المشبع تحت الضغط (121.1–134 °C) وفق نظام الفصل المزدوج الإلزامي في دساتير GMP: أوتوكلاف نظيف مخصص لتعقيم الأوساط الغذائية والزجاجيات النظيفة، وأوتوكلاف معزول مخصص لإعدام وتثبيط النفايات البيولوجية الملوثة.',
    preciseDefinitionEn:
      'Dual-segregated saturated-steam sterilization autoclaves (121.1–134 °C) per WHO/EU GMP Annex 1 & USP <1229.1>: a Clean Media Autoclave for sterile agar/glassware and a physically separate Biohazard Kill Autoclave for infectious waste.',
    physicochemicalPrincipleAr:
      'يخترق البخار المشبع الخالي من الهواء جدران الخلايا والأبواغ الميكروبية ويُطلق حرارة التكاثف الكامنة مسبباً تخثراً لا عكوساً للأنزيمات والبروتينات، وتُقاس الجرعة المميتة بعامل الفتك F0 = ∫ 10^((T−121.1)/10) dt.',
    physicochemicalPrincipleEn:
      'Air-free saturated steam releases latent heat of condensation directly onto microbial spores, irreversibly coagulating proteins. Thermal lethality is integrated continuously via F0 = ∫ 10^((T−121.1)/10) dt.',
    governingStandards: ['USP <1229.1>', 'EU GMP Annex 1', 'EN 285', 'ISO 17665'],
    keyApplications: [
      {
        sectorAr: 'غرفة التعقيم — أوتوكلاف الأوساط النظيفة (Clean Cycle)',
        sectorEn: 'Clean Media & Sterile Glassware Autoclaving',
        icon: '🧼',
        titleAr: 'تعقيم أطباق وزجاجيات الأوساط TSA/SDA دون كرملة السكريات',
        titleEn: 'Gentle Liquid Cycle (121.1 °C, F0 = 15 min) Protecting GPT Media Quality',
        descriptionAr:
          'دورة تبريد وتنفيس بطيء تحافظ على الخواص الغذائية للآغار لاجتياز اختبار تطوير النمو GPT وفق USP <61> ومنع غليان وفوران القوارير.',
        descriptionEn:
          'Controlled slow-exhaust liquid cooling prevents agar boil-over and carbohydrate charring, safeguarding Growth Promotion Test (GPT) compliance.',
        standardCode: 'USP <61> / ISO 11133',
      },
      {
        sectorAr: 'غرفة التعقيم — أوتوكلاف النفايات الحيوية (Biohazard Kill)',
        sectorEn: 'Infectious Culture Plate Decontamination & Waste Kill',
        icon: '☣️',
        titleAr: 'إعدام الأطباق المزروعة والممرضات بفلترة العادم HEPA 0.2 µm',
        titleEn: 'Pathogen Decontamination (121–134 °C, 30–60 min) with Bio-Effluent Traps',
        descriptionAr:
          'تدمير كامل للمستعمرات الممرضة وفصلها عن غرفة الأوساط مع التحقق الأسبوعي بأمبولات أبواغ Geobacillus stearothermophilus واختبار Bowie-Dick اليومي.',
        descriptionEn:
          'Validated kill cycles for used Petri plates & pathogen broths verified with Bowie-Dick air-removal packs and Geobacillus stearothermophilus BIs.',
        standardCode: 'WHO Biosafety / USP <1229.5>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الشرط الدستوري المعماري', labelEn: 'GMP Segregation Rule', valueAr: 'فصل فيزيائي تام بين أوتوكلاف الأوساط النظيفة وأوتوكلاف النفايات', valueEn: 'Strict Clean vs. Waste Separation' },
      { labelAr: 'التحقق الكيميائي والحيوي', labelEn: 'Validation Tools', valueAr: 'اختبار Bowie-Dick اليومي + شرائط كيميائية + أبواغ Geobacillus', valueEn: 'Bowie-Dick + Type 5 + Geobacillus BI' },
      { labelAr: 'مسبار الحمل السائل', labelEn: 'Load Core Probe', valueAr: 'مجس PT100 مرن داخل قارورة مرجعية وقفل أمان حراري < 80 °C', valueEn: 'Flexible PT100 + <80 °C Door Lock' },
      { labelAr: 'سلال التحميل والعادم', labelEn: 'Baskets & Exhaust', valueAr: 'سلال سلكية مثقبة 316L + فلتر عادم حيوي 0.2 µm لوحدة النفايات', valueEn: '316L Wire Baskets + 0.2 µm Vent' },
    ],
  },

  generic_dry_heat_oven: {
    preciseDefinitionAr:
      'فرن التعقيم الحراري الجاف وإزالة البايروجينات (Dry Heat Sterilization & Depyrogenation Oven) يعمل بتدوير هواء ساخن مرشح HEPA حتى 250–300 °C لتعقيم الزجاجيات والملاقط وإتلاف الذيفانات البكتيرية LPS في زجاجيات فحص LAL.',
    preciseDefinitionEn:
      'A HEPA-filtered forced-convection Dry Heat Oven (180–300 °C) engineered for glassware/instrument sterilization and >= 3-log destruction of heat-stable bacterial endotoxins (depyrogenation) at 250 °C per USP <1228.1>.',
    physicochemicalPrincipleAr:
      'على عكس البخار الرطب الذي لا يحطم السموم الداخلية (LPS)، تقوم الحرارة الجافة المؤكسِدة عند 250 °C لمدة >= 30 دقيقة بتكسير الرابطة الدهنية Lipid A للذيفان وإعدامه بمقدار >= 3 لوغاريتمات.',
    physicochemicalPrincipleEn:
      'Dry thermal oxidation at >= 250 °C for >= 30 minutes pyrolyzes Lipid A of Gram-negative lipopolysaccharide endotoxins (achieving >= 3-log EU reduction) where steam autoclaving fails.',
    governingStandards: ['USP <1228.1>', 'USP <85>', 'DIN 12880', 'EU GMP Annex 1'],
    keyApplications: [
      {
        sectorAr: 'مختبرات الذيفانات البكتيرية (LAL Endotoxin QC)',
        sectorEn: 'LAL Depyrogenated Glassware & WFI Tubes',
        icon: '🔥',
        titleAr: 'تحضير أنابيب وماصات زجاجية خالية من البايروجين (< 0.001 EU)',
        titleEn: 'Depyrogenating Dilution Tubes, Flasks & Pipettes at 250 °C',
        descriptionAr:
          'إتلاف الذيفانات الداخلية العالقة بالزجاجيات المغلفة بالألمنيوم لمنع الإيجابية الكاذبة في فحص WFI والحقن.',
        descriptionEn:
          'Eliminates trace environmental LPS from foil-wrapped borosilicate tubes prior to USP <85> LAL endotoxin assays.',
        standardCode: 'USP <1228.1> / <85>',
      },
      {
        sectorAr: 'تعقيم الزجاجيات الجافة والأدوات المعدنية',
        sectorEn: 'Moisture-Sensitive Powder & Stainless Tool Sterilization',
        icon: '🧰',
        titleAr: 'تعقيم الملاقط الفولاذية والعبوات الزجاجية عند 180 °C',
        titleEn: 'Sterilizing Forceps, Spatulas & Glass Petri Dishes at 180 °C',
        descriptionAr:
          'تعقيم جاف دون تآكل أو تكثيف رطوبة على الملاقط وأدوات صب الأوساط والأدوات المعملية.',
        descriptionEn:
          'Corrosion-free, dry sterilization of stainless forceps and borosilicate bottles ready for immediate aseptic transfer.',
        standardCode: 'EP 5.1.1 / DIN 12880',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'درجة إزالة البايروجينات', labelEn: 'Depyrogenation Cycle', valueAr: '250.0 °C لمدة 30–60 دقيقة (اختزال >= 3-Log EU)', valueEn: '250 °C / 30–60 min (>= 3-Log)' },
      { labelAr: 'الترشيح والتجانس', labelEn: 'Airflow & Uniformity', valueAr: 'فلتر HEPA عالي الحرارة ±1.5 °C توزيع قسري', valueEn: 'High-Temp HEPA ±1.5 °C' },
      { labelAr: 'مراقبة التحقق', labelEn: 'Validation', valueAr: 'مؤشر Endotoxin Challenge Indicator (ECI) ≥ 1000 EU', valueEn: 'ECI >= 1000 EU Verification' },
      { labelAr: 'حماية الأمان', labelEn: 'Thermal Safety', valueAr: 'محدد DIN Class 3.1 مستقل وإنذار فتح الباب الساخن', valueEn: 'DIN Class 3.1 Over-Temp Guard' },
    ],
  },

  generic_microbial_incubator: {
    preciseDefinitionAr:
      'منظومة حواضن التحضين الميكروبي المفصولة حرارياً وفق الدساتير الدولية: حواضن البكتيريا (30–35 °C)، حواضن الفطور والخمائر (20–25 °C)، وحواضن التبريد الدقيقة بتقنية بيلتيير المزودة بباب زجاجي داخلي ومسجلات PT100 متصلة.',
    preciseDefinitionEn:
      'Thermally segregated microbiological incubators calibrated per USP <61>/<71>: Bacterial (30–35 °C), Fungal/Yeast Cooled (20–25 °C), and Peltier Cooling chambers equipped with inner glass doors and continuous PT100 audit loggers.',
    physicochemicalPrincipleAr:
      'تنمو البكتيريا الممرضة والهوائية بمعدل أمثل عند 32.5 ± 2.5 °C على وسط TSA بينما تتثبط الفطور عند هذه الحرارة وتتطلب تبريداً مستقراً عند 22.5 ± 2.5 °C على وسط SDA لمنع انحراف العد الميكروبي.',
    physicochemicalPrincipleEn:
      'Aerobic mesophilic bacteria peak on TSA at 32.5 ± 2.5 °C whereas molds and yeasts require Peltier-cooled 22.5 ± 2.5 °C chambers on SDA/TSB to prevent thermal suppression or agar desiccation.',
    governingStandards: ['USP <61>', 'USP <71>', 'USP <1117>', 'ISO 11133'],
    keyApplications: [
      {
        sectorAr: 'العد الميكروبي الإجمالي (TAMC & TYMC)',
        sectorEn: 'Pharmaceutical & Food Enumeration (USP <61> / ISO 4833)',
        icon: '🧫',
        titleAr: 'تحضين أطباق TSA للبكتيريا و SDA للفطور والخمائر',
        titleEn: 'Parallel 32.5 °C Bacterial & 22.5 °C Fungal Incubation Cycles',
        descriptionAr:
          'تحضين مستقل لمدة 3–5 أيام للبكتيريا و 5–7 أيام للفطور لضمان دقة عدّ CFU دون تداخل حراري.',
        descriptionEn:
          'Independent 3–5 day bacterial and 5–7 day yeast/mold incubations preventing cross-regime thermal bias.',
        standardCode: 'USP <61> / EP 2.6.12',
      },
      {
        sectorAr: 'فحص العقامة والمراقبة البيئية (Sterility & EM)',
        sectorEn: '14-Day Sterility & Cleanroom Settle Plate Monitoring',
        icon: '🛡️',
        titleAr: 'تحضين عبوات Steritest والصفائح البيئية لمدة 14 يوماً',
        titleEn: '14-Day Dual-Regime Sterility Canister & EM Plate Incubation',
        descriptionAr:
          'رصد متصل بالكمبيوتر كل دقيقة مع مجسات PT100 مغمورة بالغليكول لضمان عدم انقطاع السلسلة الحرارية.',
        descriptionEn:
          'Continuous 1-minute PT100 glycol-buffered audit trail securing uninterrupted 14-day USP <71> sterility reads.',
        standardCode: 'USP <71> / EU Annex 1',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الحاضنة البكتيرية', labelEn: 'Bacterial Range', valueAr: '30.0 – 35.0 °C (ثبات ±0.3 °C على TSA / FTM)', valueEn: '32.5 ± 2.5 °C (±0.3 °C)' },
      { labelAr: 'الحاضنة الفطرية المبردة', labelEn: 'Fungal Range', valueAr: '20.0 – 25.0 °C بتبريد بيلتيير خالٍ من الاهتزاز', valueEn: '22.5 ± 2.5 °C Peltier' },
      { labelAr: 'المراقبة الحرارية', labelEn: 'PT100 Telemetry', valueAr: 'مجسات PT100 معايرة + مسجل إنذار فوري 21 CFR Part 11', valueEn: 'Calibrated PT100 + Part 11' },
      { labelAr: 'التصميم الصحي', labelEn: 'Door & Chamber', valueAr: 'باب زجاجي داخلي للرؤية دون فتح الحاضنة وزوايا مستديرة', valueEn: 'Inner Glass Viewing Door' },
    ],
  },

  generic_colony_counter: {
    preciseDefinitionAr:
      'جهاز عدّ المستعمرات الرقمي مع العدسة المكبّرة المضيئة (Digital Colony Counter) هو أداة إحصاء بصرية تستخدم إضاءة الحقل المظلم الخالية من الوهج وقلم عد إلكتروني ضغطي لتعداد وحدات تشكيل المستعمرات (CFU) بدقة ومنع التكرار.',
    preciseDefinitionEn:
      'An ergonomic Digital Colony Counter featuring glare-free Darkfield LED illumination, a Wolffhuegel grid stage, an articulated 3x–9x glass magnifier, and a pressure-sensitive ink tally pen for error-free CFU enumeration.',
    physicochemicalPrincipleAr:
      'تُسلّط إضاءة الحقل المظلم الجانبية على حواف المستعمرات الميكروبية الشفافة فتعكس الضوء بوضوح أمام خلفية داكنة، بينما يغلق القلم الضغطي دارة العدّ الرقمي بالتزامن مع وضع نقطة حبر فوق كل مستعمرة معدودة.',
    physicochemicalPrincipleEn:
      'Oblique peripheral darkfield LEDs scatter light off translucent microbial colony margins against a dark backdrop while each tactile ink mark increments the digital counter to eliminate double-counting.',
    governingStandards: ['USP <61>', 'ISO 7218', 'EP 2.6.12', 'APHA Standard Methods'],
    keyApplications: [
      {
        sectorAr: 'مختبرات المياه والأدوية (Water & MLT Counts)',
        sectorEn: 'WFI/PW R2A Membrane Filters & TSA/SDA Plate Tallying',
        icon: '🔎',
        titleAr: 'عدّ المستعمرات الدقيقة الشفافة على أغشية 0.45 µm وبتري 90 مم',
        titleEn: 'Counting Pinpoint Waterborne Colonies on 47 mm Filters & 90 mm Plates',
        descriptionAr:
          'تمييز المستعمرات النامية على وسط R2A بعد فحص المياه النقية ومياه الحقن وتطبيق قواعد المدى الدستوري (25–250 CFU).',
        descriptionEn:
          'Resolves slow-growing pinpoint water colonies on R2A membranes and enforces countable plate ranges (25–250 CFU).',
        standardCode: 'USP <61> / <1231>',
      },
      {
        sectorAr: 'مختبرات الأغذية والألبان ومستحضرات التجميل',
        sectorEn: 'Food Microbiome & Cosmetic Bioburden Counting',
        icon: '🥛',
        titleAr: 'التمييز البصري بين المستعمرات الحية وجسيمات الطعام الصلبة',
        titleEn: 'Optical Discrimination Between Viable CFU & Matrix Debris',
        descriptionAr:
          'العدسة المكبّرة 3x–9x تفصل مستعمرات الخمائر والبكتيريا المتجاورة عن بقايا الحليب والتوابل والكريمات.',
        descriptionEn:
          '3x–9x distortion-free magnification differentiates smooth colony morphology from insoluble food or cream particulates.',
        standardCode: 'ISO 7218 / ISO 21149',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الإضاءة البصرية', labelEn: 'Illumination', valueAr: 'إضاءة LED حقل مظلم + حقل ساطع قابلة للتعتيم', valueEn: 'Adjustable Darkfield / Brightfield LED' },
      { labelAr: 'التكبير البصري', labelEn: 'Magnification', valueAr: 'عدسة زجاجية 1.7x/3x أساسية + عدسة 9x دقيقة', valueEn: '3x Primary + 9x Loupe' },
      { labelAr: 'آلية العد الذكي', labelEn: 'Electronic Pen', valueAr: 'قلم لمسي يعلّم الطبق بالحبر ويُسجل +1 بصوت تأكيد', valueEn: 'Pressure Ink Pen + Audible Beep' },
      { labelAr: 'مدى العد الدستوري', labelEn: 'Plate Compatibility', valueAr: 'أطباق 50–150 مم + أغشية 47 مم + عداد 0–9999', valueEn: '50–150 mm Dishes & 47 mm Filters' },
    ],
  },

  generic_laminar_flow_cabinet: {
    preciseDefinitionAr:
      'كابينة التدفق الصفائحي المعقم والأمان الحيوي (LAF / Class II A2 Biosafety Cabinet) هي منطقة عمل معقمة بمستوى ISO Class 5 (EU GMP Grade A) ترشّح الهواء عبر فلتر HEPA H14 (كفاءة 99.995%) بسرعة صفائحية 0.45 m/s لحماية صب الأوساط، فحوصات MLT والمياه، وجناح العقامة.',
    preciseDefinitionEn:
      'An ISO Class 5 / EU GMP Grade A Laminar Airflow (LAF) or Class II Type A2 Biosafety Cabinet (BSC) equipped with 99.995% HEPA H14 filtration at 0.45 m/s (±20%) safeguarding sterile plate pouring, MLT/water testing, and Sterility Grade A workflows.',
    physicochemicalPrincipleAr:
      'يتدفق الهواء المرشّح بفلتر HEPA H14 (يحتجز >= 99.995% من الجسيمات >= 0.3 µm) في خطوط انسيابية متوازية خالية من الدوامات بسرعة 0.45 m/s؛ وتضيف كابينة BSC ستارة سحب أمامية تحمي المحلل عند التعامل مع الميكروبات الممرضة.',
    physicochemicalPrincipleEn:
      'HEPA H14 pleated glass-fiber media removes >= 99.995% of 0.3 µm airborne microbes, projecting turbulence-free 0.45 m/s laminar air; Class II BSCs add an inward front air curtain to contain bioaerosols.',
    governingStandards: ['EU GMP Annex 1 Grade A', 'ISO 14644-1 Class 5', 'NSF/ANSI 49', 'EN 12469'],
    keyApplications: [
      {
        sectorAr: 'غرفة صب الأوساط والمياه (LAF Grade A)',
        sectorEn: 'Aseptic Petri Dish Pouring & Water/MLT Membrane Transfer',
        icon: '💨',
        titleAr: 'توفير منطقة خالية تماماً من الأبواغ أثناء صب الآغار أو وضع الأغشية',
        titleEn: 'Spore-Free ISO 5 Zone for Agar Pouring & Membrane Filtration',
        descriptionAr:
          'منع التلوث الهوائي العرضي أثناء صب الأطباق أو فك أغشية 0.45 µm فوق أطباق R2A و TSA.',
        descriptionEn:
          'Prevents airborne fungal spores from settling on freshly poured agar plates or exposed 47 mm water membranes.',
        standardCode: 'ISO 14644-1 / USP <1116>',
      },
      {
        sectorAr: 'غرفة العقامة وفحوصات الممرضات (Class II BSC / Grade A)',
        sectorEn: 'USP <71> Sterility Testing & USP <62> Pathogen Bio-Containment',
        icon: '☣️',
        titleAr: 'حماية المنتج المعقم والمحلل عند التعامل مع S. aureus و P. aeruginosa',
        titleEn: 'Dual Product & Operator Protection During Steritest & Pathogen Assays',
        descriptionAr:
          'فحص مزدوج بمراقبة سرعة الهواء ومقياس الضغط Magnehelic ومصباح تعقيم UV-C المتشابك مع الباب.',
        descriptionEn:
          'Continuous downflow/inflow alarm, Magnehelic HEPA ΔP gauge, and sash-interlocked 254 nm UV-C decontamination.',
        standardCode: 'NSF/ANSI 49 / USP <71>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'كفاءة الفلتر الرئيسي', labelEn: 'HEPA Efficiency', valueAr: 'HEPA H14 (99.995% @ MPPS 0.3 µm — فحص PAO)', valueEn: 'HEPA H14 (99.995% MPPS)' },
      { labelAr: 'سرعة التدفق الصفائحي', labelEn: 'Laminar Velocity', valueAr: '0.45 m/s ± 20% (صفائحي خالٍ من الدوامات)', valueEn: '0.45 m/s ± 20% Unidirectional' },
      { labelAr: 'التصنيف النظيف', labelEn: 'Cleanroom Grade', valueAr: 'ISO Class 5 / EU GMP Grade A (< 3,520 جسيم >=0.5µm/m³)', valueEn: 'ISO 5 / EU GMP Grade A' },
      { labelAr: 'سلامة الأشعة فوق البنفسجية', labelEn: 'UV-C Interlock', valueAr: 'مصباح 253.7 nm ينطفئ تلقائياً عند فتح نافذة السحب', valueEn: 'Auto Sash-Interlocked 254 nm UV-C' },
    ],
  },

  generic_membrane_filtration_manifold: {
    preciseDefinitionAr:
      'منظومة الترشيح الغشائي الميكروبي 0.45 µm (Membrane Filtration Manifold & Vacuum Pump) هي الأداة الدستورية الأولى لفحص جودة المياه الدوائية (PW/WFI/Potable) وإجراء اختبار العد الميكروبي للمنتجات السائلة والذائبة وفق USP <1231> و USP <61>.',
    preciseDefinitionEn:
      'A 3- or 6-branch autoclavable SS316L Membrane Filtration Manifold paired with an oil-free vacuum pump and sterile 0.45 µm gridded membranes for compendial water testing (USP <1231>) and microbial enumeration (USP <61>).',
    physicochemicalPrincipleAr:
      'يمرر التفريغ اللطيف حجم العينة (100–200 mL) عبر غشاء سليلوز شبكي بمسام 0.45 µm يحجز جميع البكتيريا والفطور على سطحه، ثم تُشطف المواد الحافظة بمحلول معادل ليُوضع الغشاء على طبق آغار لتغذية المستعمرات وتكوينها.',
    physicochemicalPrincipleEn:
      'Regulated vacuum draws liquid across sterile 0.45 µm gridded mixed cellulose ester discs that retain viable cells on top while allowing residual antimicrobials to be rinsed away before plating onto nutrient agar.',
    governingStandards: ['USP <1231>', 'USP <61>', 'USP <62>', 'ISO 7704 / ISO 9308'],
    keyApplications: [
      {
        sectorAr: 'مراقبة أنظمة المياه الدوائية (Potable / PW / WFI)',
        sectorEn: 'Potable, Purified Water (PW) & WFI Bioburden Analysis',
        icon: '💧',
        titleAr: 'كشف Burkholderia cepacia و Pseudomonas aeruginosa وتقييم WFI',
        titleEn: 'R2A Bioburden & Objectionable BCC / Pseudomonas Screening',
        descriptionAr:
          'فحص مياه الشرب (القولونيات)، والمياه المنقاة PW (حد 100 CFU/mL على R2A)، ومياه الحقن WFI (حد <= 10 CFU/100 mL).',
        descriptionEn:
          'Separates potable coliform testing from PW (<=100 CFU/mL, zero B. cepacia/P. aeruginosa) and WFI (<=10 CFU/100 mL) on R2A.',
        standardCode: 'USP <1231> / EP Water Monographs',
      },
      {
        sectorAr: 'اختبارات الحدود الميكروبية للمستحضرات (MLT USP <61>/<62>)',
        sectorEn: 'Non-Sterile Liquid, Oral Syrup & Antimicrobial Filtration',
        icon: '💊',
        titleAr: 'غسل وتحييد المواد الحافظة لعدّ TAMC/TYMC وكشف الممرضات',
        titleEn: 'Inhibitor Neutralization Rinse for Oral Liquids & Preserved Creams',
        descriptionAr:
          'شطف الغشاء بـ 3 × 100 mL محلول ببتون لإزالة البارابين أو المواد الحافظة التي قد تمنع نمو الميكروبات.',
        descriptionEn:
          'Flushes parabens, benzoates, and quaternary preservatives cleanly through the 0.45 µm filter so stressed microbes recover.',
        standardCode: 'USP <61> / <62>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'مسامية الأغشية القياسية', labelEn: 'Membrane Pore', valueAr: '0.45 µm شبكي معقم قطر 47 مم (معتمد ISO 7704)', valueEn: '0.45 µm Gridded 47 mm (ISO 7704)' },
      { labelAr: 'جسم الشعبة والأقماع', labelEn: 'Manifold Hardware', valueAr: 'فولاذ SS316L قابل للتعقيم الكامل بالأوتوكلاف 121 °C', valueEn: 'Autoclavable SS316L + PTFE Valves' },
      { labelAr: 'حماية التفريغ', labelEn: 'Vacuum Protection', valueAr: 'مضخة جافة خالية من الزيت مع دورق احتجاز وفلتر 0.2 µm', valueEn: 'Oil-Free Pump + 0.2 µm Trap' },
      { labelAr: 'المدى الحساس في المياه', labelEn: 'WFI Sensitivity', valueAr: 'يرصد خلية واحدة في 100–200 mL (حد WFI <= 10 CFU/100 mL)', valueEn: 'Down to 1 CFU / 200 mL' },
    ],
  },

  generic_lal_endotoxin_reader: {
    preciseDefinitionAr:
      'جهاز فحص الذيفانات البكتيرية الداخلية الحركي (Kinetic LAL / rFC Endotoxin Reader) هو قارئ بيلتيير/حراري مضبوط بدقة 37.0 °C لتقدير سموم البكتيريا سلبية الغرام (LPS Endotoxins) في مياه الحقن WFI والمنتجات الوريدية وفق USP <85>.',
    preciseDefinitionEn:
      'An incubating 96-well 37.0 °C Kinetic Chromogenic/Turbidimetric LAL & recombinant Factor C (rFC) Reader measuring pyrogenic Gram-negative bacterial lipopolysaccharides (EU/mL) per USP <85> and EP 2.6.14.',
    physicochemicalPrincipleAr:
      'تنطلق سلسلة تخثر أنزيمية في كاشف دم سرطان حدوة الحصان (LAL) فور ملامسته للذيفان الداخلي LPS مولداً تغيراً لونياً (405 nm) أو عكارة؛ يتناسب زمن بلوغ العتبة الضوئية عكسياً ولوغاريتمياً مع تركيز الذيفان EU/mL.',
    physicochemicalPrincipleEn:
      'Endotoxin triggers a serine-protease amplification cascade in Limulus Amebocyte Lysate or recombinant Factor C, cleaving a chromogenic substrate at 405 nm whose log-onset time is inversely proportional to log(EU/mL).',
    governingStandards: ['USP <85>', 'EP 2.6.14', 'JP 4.01', 'FDA BET Guidance'],
    keyApplications: [
      {
        sectorAr: 'مراقبة مياه الحقن والديال (WFI & Dialysis Water)',
        sectorEn: 'Water for Injection (WFI <= 0.25 EU/mL) Release QC',
        icon: '💉',
        titleAr: 'التأكد من خلو ماء WFI من السموم البيروجينية المسببة للحمى والصدمة',
        titleEn: 'Quantitative Verification of WFI <= 0.25 EU/mL Pyrogen Safety',
        descriptionAr:
          'يحمي المرضى من تفاعلات الحمى الشديدة والصدمة الإنتانية التي تسببها بقايا جدار البكتيريا الميتة حتى بعد التعقيم الحراري.',
        descriptionEn:
          'Protects parenteral patients from fatal pyrogenic fever and septic shock triggered by dead Gram-negative cell-wall debris.',
        standardCode: 'USP <85> / <1231>',
      },
      {
        sectorAr: 'تحرير الأدوية الوريدية واللقاحات والأجهزة الطبية',
        sectorEn: 'Parenterals, Biologics & Implantable Medical Device Rinse QC',
        icon: '🧬',
        titleAr: 'فحص الشوكة الإيجابية PPC (50%–200%) وحساب التخفيف الأعظم MVD',
        titleEn: 'MVD Interference Dilution & Positive Product Control Validation',
        descriptionAr:
          'التحقق الآلي من غياب التثبيط أو التعزيز في عينات المضادات الحيوية والبروتينات ومحاليل الوريد.',
        descriptionEn:
          'Automatically confirms 50%–200% PPC spike recovery to prove formulation excipients do not mask endotoxins.',
        standardCode: 'USP <85> / ISO 10993',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الحد التحليلي الكمي', labelEn: 'Sensitivity Range', valueAr: '0.001 – 100 EU/mL (معيار WFI <= 0.25 EU/mL)', valueEn: '0.001 – 100 EU/mL' },
      { labelAr: 'حاضنة القياس الحركي', labelEn: 'Thermal Stability', valueAr: '37.0 ± 0.1 °C عبر كامل اللوح ذي الـ 96 بئراً', valueEn: '37.0 ± 0.1 °C 96-Well' },
      { labelAr: 'معايير القبول الدستورية', labelEn: 'USP <85> Rules', valueAr: '|r| >= 0.980 للمنحنى • استرداد شوكة PPC بين 50% و 200%', valueEn: '|r|>=0.980 & PPC 50–200%' },
      { labelAr: 'تقليل الإيجابية الكاذبة', labelEn: 'Glucan Blocking', valueAr: 'دعم كواشف rFC الخالية من تداخل بيتا-غلوكان الفطري', valueEn: 'LAL & Beta-Glucan-Free rFC' },
    ],
  },

  generic_steritest_pump: {
    preciseDefinitionAr:
      'مضخة فحص العقامة المغلقة (Steritest Closed-System Pump) هي المنظومة المرجعية لاختبارات عقامة المستحضرات الوريدية والعيون وفق USP <71> داخل كابينة Grade A ضمن جناح المنطقة البيضاء (+45 Pa) لمنع الإيجابيات الكاذبة تماماً.',
    preciseDefinitionEn:
      'A peristaltic Closed-Canister Sterility Testing Pump operated inside an ISO 5 / Grade A Laminar Flow Cabinet within the White Zone (+45 Pa Grade B) to guarantee contamination-free USP <71> membrane filtration.',
    physicochemicalPrincipleAr:
      'تضغط البكرات التمعجية أنابيب سيليكون معقمة لسحب محتوى الأمبولات وتوزيعه بالتساوي على عبوتين مغلقتين بفلتر 0.45 µm دون أي تلامس خارجي أو نقل بالملاقط، ثم تُملأ بوسطي TSB و FTM للتحضين 14 يوماً.',
    physicochemicalPrincipleEn:
      'Dual peristaltic rollers transfer sample liquids through sealed vented needles equally into twin closed 0.45 µm filter canisters, eliminating manual forceps transfer risk prior to 14-day TSB and FTM broth incubation.',
    governingStandards: ['USP <71>', 'EP 2.6.1', 'EU GMP Annex 1', 'WHO Sterility SOP'],
    keyApplications: [
      {
        sectorAr: 'جناح العقامة — المنطقة البيضاء White Zone (+45 Pa)',
        sectorEn: 'Parenteral Ampoules, Vials, Syringes & Ophthalmics',
        icon: '🩺',
        titleAr: 'فحص عقامة الدفعات الوريدية والقطرات العينية بوسطي TSB و FTM',
        titleEn: '14-Day Aerobic/Fungal (TSB) & Anaerobic (FTM) Sterility Release',
        descriptionAr:
          'ترشيح متساوٍ وشطف للمضادات الحيوية والمواد الحافظة بمحلول Fluid A/D داخل نظام مغلق محصّن من تلوث الهواء.',
        descriptionEn:
          'Equal split filtration and antibiotic rinsing via closed peristaltic manifold inside Grade A laminar flow.',
        standardCode: 'USP <71> / EP 2.6.1',
      },
      {
        sectorAr: 'اختبار التعاقب الهندسي (Black +15 -> Grey +30 -> White +45 Pa)',
        sectorEn: 'Positive-Pressure Cascade & Barrier Integrity Validation',
        icon: '🌬️',
        titleAr: 'العمل تحت أعلى ضغط موجب (+45 Pa) وأبواب أقفال هوائية متشابكة',
        titleEn: 'Operating Inside +45 Pa Positive-Cascade Shield Against Spores',
        descriptionAr:
          'التدفق الهوائي الطارد للخارج يمنع دخول أي جسيمات من غرفة التبديل الرمادية (+30) أو السوداء (+15) أو الممر (0 Pa).',
        descriptionEn:
          'Outward positive air shield ensures zero unsterile airborne spores penetrate the Grade B/A sterility testing room.',
        standardCode: 'EU GMP Annex 1 / WHO Annex 6',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'النظام البيئي المحيط', labelEn: 'Cleanroom Cascade', valueAr: 'Grade A LAF/Isolator داخل White Zone +45 Pa', valueEn: 'Grade A in +45 Pa Grade B' },
      { labelAr: 'الأوساط وفترة التحضين', labelEn: 'Broths & Duration', valueAr: 'TSB (20–25 °C) + FTM (30–35 °C) لمدة 14 يوماً مغلقة', valueEn: 'TSB + FTM / 14 Days Closed' },
      { labelAr: 'التحقق من الغشاء', labelEn: 'Canister Membrane', valueAr: 'غشاء 0.45 µm PVDF منخفض الارتباط بالمضادات الحيوية', valueEn: '0.45 µm Low-Binding PVDF' },
      { labelAr: 'معدل الإيجابية الكاذبة', labelEn: 'False-Positive Rate', valueAr: 'تخفيض حاد (< 0.1%) بإلغاء لمس الملاقط للأغشية', valueEn: '< 0.1% (Zero Forceps Transfer)' },
    ],
  },

  generic_airborne_particle_counter: {
    preciseDefinitionAr:
      'عداد الجسيمات الهوائية الليزري (Laser Airborne Particle Counter) هو منظومة المراقبة غير الحية الأساسية في الغرف النظيفة الصيدلانية (Grade A/B/C)، يعتمد على تشتت شعاع الليزر لفرز وعدّ الجسيمات الهوائية ≥0.5 µm و ≥5.0 µm في كل متر مكعب هواء وفق EU GMP Annex 1 و ISO 14644-1.',
    preciseDefinitionEn:
      'An optical laser-nephelometric cleanroom monitor engineered to classify Grade A/B/C aseptic testing zones under ISO 14644-1 and EU GMP Annex 1 by sizing and counting >=0.5 µm and >=5.0 µm airborne particulates per cubic meter.',
    physicochemicalPrincipleAr:
      'تسحب مضخة التدفق الكتلي الهواء عبر فوهة أيزوكينيتيكية إلى حجرة ضوئية يعترضها شعاع ليزر؛ تتناسب شدة الضوء المتشتت على مرآة إهليلجية مع قطر الجسيم الهوائي وفق نظرية Mie Scattering.',
    physicochemicalPrincipleEn:
      'A mass-flow regulated pump draws air isokinetically through a laser beam; scattered photons collected by an elliptical mirror scale in pulse amplitude with aerodynamic particle diameter per Mie light scattering.',
    governingStandards: ['ISO 14644-1', 'EU GMP Annex 1', 'ISO 21501-4', 'USP <1116>'],
    keyApplications: [
      {
        sectorAr: 'مراقبة جناح العقامة Grade A/B (+45 Pa)',
        sectorEn: 'Sterility Testing Cleanroom Continuous Monitoring',
        icon: '🌬️',
        titleAr: 'التصنيف المستمر لغرفة العقامة وكابينة LAF عند التشغيل والراحة',
        titleEn: 'In-Operation & At-Rest Grade A/B Qualification (0.5 & 5.0 µm)',
        descriptionAr:
          'التحقق اللحظي من بقاء الجسيمات ≥0.5 µm ضمن 3,520/m³ وانعدام ارتفاع جسيمات 5.0 µm فوق منطقة Steritest.',
        descriptionEn:
          'Real-time verification that Grade A >=0.5 µm counts stay <=3,520/m³ with zero 5.0 µm excursion alarms during sterility testing.',
        standardCode: 'EU GMP Annex 1',
      },
      {
        sectorAr: 'التحقق من سلامة فلاتر HEPA وصب الأطباق',
        sectorEn: 'HEPA Integrity & Media Pouring Room (+15 Pa) Audits',
        icon: '🧪',
        titleAr: 'اعتماد فئة ISO 5 / ISO 7 بعد استبدال الفلاتر أو التطهير',
        titleEn: 'Post-Maintenance ISO 14644-1 Re-Classification & Recovery Time',
        descriptionAr:
          'قياس زمن التعافي (Clean-up Recovery Time) في غرف صب الأطباق والتحضير العقيم.',
        descriptionEn:
          'Quantifying cleanroom particle recovery time (<15–20 min) after filter changes or VHP sanitation.',
        standardCode: 'ISO 14644-1 / -3',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'قنوات القياس الحجمي', labelEn: 'Sizing Channels', valueAr: '6 قنوات متزامنة (0.3 / 0.5 / 1.0 / 3.0 / 5.0 / 10 µm)', valueEn: '0.3 – 10.0 µm (6 Channels)' },
      { labelAr: 'معدل السحب القياسي', labelEn: 'Sample Flow Rate', valueAr: '28.3 L/min (1 CFM) أو 100 L/min أيزوكينيتيكي', valueEn: '28.3 / 100 L/min Isokinetic' },
      { labelAr: 'كفاءة العدّ عند 0.5 µm', labelEn: 'Counting Efficiency', valueAr: '100% ± 10% (وفق ISO 21501-4)', valueEn: '100% ± 10% @ 0.5 µm' },
      { labelAr: 'حجم الهواء المطلوب لـ Grade A', labelEn: 'Grade A Sample Vol.', valueAr: '1.0 m³ كاملة لكل نقطة رصد مستمرة', valueEn: '1.0 m³ Continuous' },
    ],
  },

  generic_microbial_air_sampler: {
    preciseDefinitionAr:
      'جهاز سحب العينات الهوائية الميكروبية النشط (Active Viable Air Sampler) هو المرجع الدستوري لتقدير التلوث الميكروبي الحي في الهواء (CFU/m³) عبر صدم 1,000 لتر هواء بمعدل 100 L/min على أطباق TSA/SDA داخل الغرف المصنفة Grade A/B/C.',
    preciseDefinitionEn:
      'A precision sieve-impaction bioaerosol monitor drawing 1,000 L (1 m³) of cleanroom air at 100 L/min across a 300-hole 316L head to impact viable bacteria and mold spores onto standard 90 mm agar plates.',
    physicochemicalPrincipleAr:
      'يُسرّع التوربين المغلق الهواء عبر ثقوب ميكروية بقطر موحد فتكتسب الميكروبات والغبار الحامل لها قصوراً ذاتياً يصدمها بلطف على سطح الآغار بينما ينحرف تيار الغاز للخارج (Impaction Cutoff d50 < 1.1 µm).',
    physicochemicalPrincipleEn:
      'Air accelerates through micro-drilled head jets (~20 m/s); inertial momentum carries suspended bacteria and fungal spores directly onto the agar meniscus while air streamlines deflect radially.',
    governingStandards: ['USP <1116>', 'ISO 14698-1', 'EU GMP Annex 1', 'EN 17141'],
    keyApplications: [
      {
        sectorAr: 'الرقابة الدوائية العقيمة (Annex 1 Environmental Monitoring)',
        sectorEn: 'Aseptic Suite & MLT Cleanroom Viable Air Surveillance',
        icon: '🦠',
        titleAr: 'التحقق من حدود الميكروبات الحية في White Zone و MLT',
        titleEn: 'Enforcing <1 CFU/m³ (Grade A) & <=10 CFU/m³ (Grade B) Air Limits',
        descriptionAr:
          'سحب نشط متزامن مع أطباق الترسيب أثناء فحص العقامة USP <71> ومناولة العينات في MLT (+15 Pa).',
        descriptionEn:
          'Active 1 m³ air monitoring paired with passive settle plates during USP <71> sterility and MLT assays.',
        standardCode: 'USP <1116> / Annex 1',
      },
      {
        sectorAr: 'الصناعات الغذائية ومنع التلوث الفطري الجوي',
        sectorEn: 'High-Care Food Packaging & Dairy Air Hygiene',
        icon: '🥛',
        titleAr: 'رصد أبواغ العفن والخمائر المحمولة جواً في خطوط التعبئة',
        titleEn: 'Monitoring Airborne Yeast & Mold Spores in High-Care Processing',
        descriptionAr:
          'الكشف المبكر عن أبواغ Aspergillus و Penicillium في هواء صالات التغليف والألبان.',
        descriptionEn:
          'Early detection of airborne mold spores above high-care food and dairy filling corridors.',
        standardCode: 'ISO 14698 / EN 17141',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'معدل السحب المضبوط', labelEn: 'Impaction Flow', valueAr: '100.0 L/min ± 2.5% بتحكم حراري مغلق', valueEn: '100.0 L/min ± 2.5%' },
      { labelAr: 'رأس الجمع المعقم', labelEn: 'Sampling Head', valueAr: 'فولاذ 316L بـ 300 ثقب قابل للأوتوكلاف 121 °C', valueEn: 'Autoclavable 316L (300-Hole)' },
      { labelAr: 'كفاءة الاحتجاز الفيزيائي', labelEn: 'Cutoff Diameter d50', valueAr: 'd50 < 1.1 µm مع تصحيح Feller الإحصائي', valueEn: 'd50 < 1.1 µm + Feller' },
      { labelAr: 'مؤقت التأخير والبعد', labelEn: 'Remote Delay Start', valueAr: 'تأخير 10–60 ثانية لمنع تلوث المشغل', valueEn: '10–60 s Operator Delay' },
    ],
  },

  generic_bi_auto_reader: {
    preciseDefinitionAr:
      'حاضنة وقارئ المؤشرات الحيوية السريع (Biological Indicator Auto-Reader) هو جهاز التحقق البيولوجي الحاسم في غرفة التعقيم (MB-ROOM-04)، يقرأ حيوية أبواغ Geobacillus stearothermophilus بعد دورات أوتوكلاف الأوساط النظيفة وأوتوكلاف النفايات خلال دقائق عبر الكشف الفلوري الإنزيمي.',
    preciseDefinitionEn:
      'A heated multi-well biological indicator incubator and UV-fluorescence auto-reader used in MB-ROOM-04 to validate 10^6 Geobacillus stearothermophilus spore inactivation across Clean Media and Biohazard Waste autoclaves within 20–180 minutes.',
    physicochemicalPrincipleAr:
      'إذا نجا بوغ واحد من التعقيم البخاري، يفرز إنزيم alpha-glucosidase النشط عند 57.0 °C ليشطر الركيزة غير المضيئة إلى 4-methylumbelliferone ذي فلورة زرقاء ساطعة على 365/460 nm قبل ساعات من تحول لون الوسط.',
    physicochemicalPrincipleEn:
      'Any surviving spore germinates at 57.0 °C and expresses alpha-glucosidase enzyme that cleaves MUG substrate into bright fluorescent 4-methylumbelliferone (Ex 365 nm / Em 460 nm) long before visible pH color shift.',
    governingStandards: ['USP <1229.5>', 'ISO 11138-3', 'EN 285', 'WHO GMP'],
    keyApplications: [
      {
        sectorAr: 'اعتماد أوتوكلاف الأوساط النظيفة وأوتوكلاف النفايات',
        sectorEn: 'Clean Media & Biohazard Kill Autoclave Load Release',
        icon: '🔥',
        titleAr: 'إثبات تحقيق اختزال >= 6-Log للأبواغ المقاومة للحرارة',
        titleEn: 'Confirming >= 6-Log Kill of Geobacillus stearothermophilus',
        descriptionAr:
          'قراءة سريعة وموثقة إلكترونياً لأمبولات الاختبار + أمبولة التحكم الموجبة في كل حمل تعقيم حرج.',
        descriptionEn:
          'Traceable rapid pass/fail spore readout verifying lethal steam penetration alongside daily positive controls.',
        standardCode: 'USP <1229.5> / ISO 11138',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'زمن النتيجة السريعة', labelEn: 'Readout Speed', valueAr: '20 دقيقة – 3 ساعات بالفلورة (مقابل 48–168 ساعة)', valueEn: '20 min – 3 h Fluorescence' },
      { labelAr: 'درجة حرارة التحضين', labelEn: 'Block Temperature', valueAr: '57.0 ± 1.0 °C للبخار (و 37 °C للأكسيد/الجاف)', valueEn: '57.0 °C Steam / 37.0 °C EO' },
      { labelAr: 'سعة الآبار المستقلة', labelEn: 'Well Capacity', valueAr: '10 آبار مستقلة مع تتبع رقم التشغيلة و 21 CFR Part 11', valueEn: '10 Independent Audit Wells' },
      { labelAr: 'الكائن الاختباري', labelEn: 'Challenge Spore', valueAr: 'Geobacillus stearothermophilus ATCC 7953 (>= 10^6)', valueEn: 'G. stearothermophilus >= 10^6' },
    ],
  },

  generic_media_preparator_pourer: {
    preciseDefinitionAr:
      'منظومة تحضير وصب الأطباق العقيمة الآلية (Automated Media Preparator & Petri Dish Pourer) هي محطة التوزيع المعقمة في غرفة صب الأطباق (MB-ROOM-07 +15 Pa)، تصب الأجار المبرّد إلى 45 °C بحجم متجانس وخالٍ من الفقاعات داخل مئات أطباق بتري في الساعة.',
    preciseDefinitionEn:
      'An enclosed sterile peristaltic agar dispenser and automated 90 mm Petri dish carousel operating in MB-ROOM-07 (+15 Pa) to pour bubble-free plates at 45 °C with uniform agar depth and minimal airborne exposure.',
    physicochemicalPrincipleAr:
      'تضغط مضخة تمعجية معقمة الأنابيب الدقيقة مع سحب عكسي فوري يمنع التقطير، بينما ترفع رافعة مفرغة أغطية الأطباق داخل حجرة محمية بـ UV-C لأقل من 1.5 ثانية لكل طبق.',
    physicochemicalPrincipleEn:
      'Precision peristaltic metering with anti-drip reverse retraction pairs with an automated lid lifter inside a UV-C protected turret (< 1.5 s exposure per plate) to guarantee contamination-free uniform agar beds.',
    governingStandards: ['USP <61>', 'ISO 11133', 'EU GMP', 'ISO 7218'],
    keyApplications: [
      {
        sectorAr: 'تحضير دفعات أطباق الرقابة البيئية والمياه والـ MLT',
        sectorEn: 'High-Throughput TSA, SDA, R2A & Selective Plate Production',
        icon: '🧫',
        titleAr: 'إنتاج أطباق موحدة السماكة (18 mL) جاهزة لاختبار GPT والزرع',
        titleEn: 'Pouring Bubble-Free 18 mL Agar Plates Ready for GPT & EM',
        descriptionAr:
          'منع تكثف البخار على الأغطية وتوحيد عمق الآغار لضمان دقة العد الميكروبي وهالات الانتشار.',
        descriptionEn:
          'Prevents lid condensation droplets and thickness variance across hundreds of daily QC monitoring plates.',
        standardCode: 'ISO 11133 / USP <61>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الإنتاجية القياسية', labelEn: 'Throughput', valueAr: '600 – 800 طبق/ساعة بتشغيل مستمر', valueEn: '600 – 800 Plates / Hour' },
      { labelAr: 'دقة الجرعة الحجمية', labelEn: 'Dose Accuracy', valueAr: '15.0 – 20.0 mL (± 0.5%) مع شفط عكسي', valueEn: '± 0.5% Anti-Drip Peristaltic' },
      { labelAr: 'زمن انكشاف الغطاء', labelEn: 'Lid Exposure Window', valueAr: '< 1.5 ثانية لكل طبق داخل حجرة محمية بـ UV-C', valueEn: '< 1.5 s/plate in UV-C Bay' },
      { labelAr: 'درجة صب الآغار المثلى', labelEn: 'Pouring Temp', valueAr: '45.0 – 48.0 °C لمنع التكثف وقتل المضافات', valueEn: '45.0 – 48.0 °C Controlled' },
    ],
  },

  generic_stomacher_homogenizer: {
    preciseDefinitionAr:
      'جهاز مجانسة العينات بالمجداف المعقم (Stomacher Paddle Blender) هو المعيار العالمي في مخابر الميكروبيولوجي الدوائية (USP <61> MLT) والغذائية (ISO 7218) لاستخلاص الميكروبات من المراهم والأقراص والأطعمة داخل أكياس معقمة دون تلامس ميكانيكي أو ارتفاع حراري.',
    preciseDefinitionEn:
      'A sterile-bag paddle blender homogenizer extracting viable microorganisms from solid tablets, creams, and food matrices inside disposable filter bags per ISO 7218 and USP <61> without blade friction heat or cross-contamination.',
    physicochemicalPrincipleAr:
      'تطبق مجاديف فولاذية مترددة ضغطاً وقصاً هيدروديناميكياً متناوباً عبر جدار كيس بولي إيثيلين معقم، فتُحرر الخلايا البكتيرية إلى المذيب المعادل وتمر الرشاحة عبر فلتر داخلي مسامه 250 µm مع حجز الرواسب.',
    physicochemicalPrincipleEn:
      'Twin reciprocating stainless paddles generate alternating hydrodynamic compression waves inside a sealed sterile bag, detaching embedded microbes into neutralizer broth while an internal 250 µm mesh retains matrix debris.',
    governingStandards: ['ISO 7218', 'ISO 6887', 'USP <61> / <62>', 'FDA BAM'],
    keyApplications: [
      {
        sectorAr: 'مختبرات الحدود الميكروبية الدوائية ومستحضرات التجميل',
        sectorEn: 'Pharmaceutical Ointments, Tablets & Creams MLT Prep',
        icon: '💊',
        titleAr: 'تعليق وتحييد المواد الحافظة في المراهم والأقراص (1:10)',
        titleEn: 'Homogenizing Creams & Tablets with Lecithin/Polysorbate 80',
        descriptionAr:
          'تفكيك السواغات والمراهم داخل كيس بفلتر للحصول على رشاحة صافية صالحة للترشيح الغشائي 0.45 µm أو الصب.',
        descriptionEn:
          'Breaks down creams and tablet matrices in filter bags yielding clear supernatant ready for 0.45 µm membrane filtration.',
        standardCode: 'USP <61> / <62>',
      },
      {
        sectorAr: 'سلامة الأغذية والرقابة البيطرية والأعلاف',
        sectorEn: 'Food, Dairy, Meat & Feed Microbiological Extraction',
        icon: '🥩',
        titleAr: 'تحضير التخفيف العشري الأول (25 g + 225 mL BPW) وفق ISO 7218',
        titleEn: 'Standard 25 g + 225 mL Buffered Peptone Initial Suspension',
        descriptionAr:
          'ضمان استخلاص السالمونيلا والليستيريا والقولونيات من اللحوم والأجبان دون تسخين العينة أو غسيل شفر الخلاط.',
        descriptionEn:
          'Recovers Salmonella, Listeria, and coliforms safely from solid foods without heat injury or blade sanitization delays.',
        standardCode: 'ISO 7218 / ISO 6887',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'سعة الأكياس المعقمة', labelEn: 'Bag Capacity', valueAr: '50 – 400 mL (بفلتر جانبي 250 µm أو بدون)', valueEn: '50 – 400 mL Filter Bags' },
      { labelAr: 'سرعة ضربات المجداف', labelEn: 'Paddle Speed', valueAr: '4 – 10 ضربات/ثانية قابلة للضبط حسب قساوة العينة', valueEn: '4 – 10 strokes/sec' },
      { labelAr: 'ارتفاع الحرارة', labelEn: 'Thermal Rise', valueAr: 'شبه معدوم (< 1 °C) لحماية الجراثيم الحساسة', valueEn: '< 1 °C (Zero Heat Kill)' },
      { labelAr: 'الوقاية من التلوث التبادلي', labelEn: 'Cross-Contamination', valueAr: 'صفر تلامس (أكياس معقمة وحيدة الاستخدام)', valueEn: 'Zero Contact (Single-Use)' },
    ],
  },

  generic_biological_microscope: {
    preciseDefinitionAr:
      'المجهر البيولوجي ثلاثي العينية بتقنية الحقل المضيء وتباين الطور (Phase-Contrast & Brightfield Biological Microscope) هو أداة الفحص الخلوي المرجعية في غرفة التحضين (MB-ROOM-05) لتشخيص صبغة غرام عند تكبير 1000× بالزيت المغمور ودراسة الخيوط الفطرية والأبواغ الحية بدون صبغ.',
    preciseDefinitionEn:
      'A laboratory Infinity-Corrected Brightfield and Phase-Contrast Biological Microscope (Olympus CX43 / Zeiss Primostar 3 class) featuring a 100× oil immersion objective (N.A. 1.25) and phase turret for USP <1113> Gram differentiation, spore visualization, and fungal morphology.',
    physicochemicalPrincipleAr:
      'في الحقل المضيء (1000×)، يطابق زيت الغمر (nD = 1.515) قرينة انكسار الزجاج لمنع فقدان الأشعة عالية الزاوية عند حدود 0.22 µm وفق معادلة آبي. أما في تباين الطور، فتحول حلقة المكثف ولوح الطور فروق سمك الخلية ومعامل انكسارها (تأخير λ/4) إلى تباين سطوع حاد يظهر الخلايا الشفافة الحية بوضوح.',
    physicochemicalPrincipleEn:
      'Oil immersion (nD = 1.515) bridges the slide-to-lens optical gap to unlock N.A. 1.25 diffraction resolution (~0.22 µm). In phase-contrast mode, annular condenser alignment converts invisible cellular optical-path phase shifts (λ/4) into sharp amplitude contrast without killing cells.',
    governingStandards: ['USP <1113>', 'ISO 7218', 'EP 2.6.12', 'CLSI M35'],
    keyApplications: [
      {
        sectorAr: 'فرز المستعمرات الدوائية والبيئية وفق USP <1113>',
        sectorEn: 'Primary Gram Triage for Cleanroom, Water & MLT Isolates',
        icon: '🔬',
        titleAr: 'تمييز الغرام والشكل الخلوي قبل التحميل في أجهزة التعريف الآلي',
        titleEn: 'Gram (+/-) & Morphology Triage Guiding VITEK / MALDI-TOF',
        descriptionAr:
          'تفريق المكورات موجبة الغرام (S. aureus)، والعصيات سلبية الغرام (E. coli / P. aeruginosa)، والخمائر المتبرعمة (C. albicans) خلال دقائق.',
        descriptionEn:
          'Differentiates Gram-positive cocci, Gram-negative rods, spore-forming Bacillus, and budding yeasts prior to automated biochemical ID.',
        standardCode: 'USP <1113>',
      },
      {
        sectorAr: 'تشخيص الفطريات والأبواغ والأغذية المتخمرة',
        sectorEn: 'Fungal Hyphae, Yeast & Endospore Phase Microscopy',
        icon: '🍄',
        titleAr: 'فحص الأبواغ الجرثومية والخيوط الفطرية بدون تدمير العينة',
        titleEn: 'Phase-Contrast Live Motility, Yeast Budding & Mold Conidia Checks',
        descriptionAr:
          'تحديد الفطور الخيطية (Aspergillus / Penicillium) ورصد الأبواغ الداخلية اللامعة في مزارع العصيات والكلوستريديوم.',
        descriptionEn:
          'Visualizes refractive endospores, true septate hyphae vs. pseudohyphae, and wet-mount bacterial motility across pharma and food QC.',
        standardCode: 'ISO 7218 / USP <1113>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'العدسات والتكبير الكلي', labelEn: 'Objective Turret', valueAr: '4× و 10× و 40× و 100× زيت مغمور (حتى 1000×)', valueEn: '4×, 10×, 40×, 100× Oil (1000×)' },
      { labelAr: 'حد الفصل البصري (Abbe)', labelEn: 'Diffraction Limit', valueAr: '≈ 0.22 µm (فتحة عددية N.A. 1.25 عند 550 nm)', valueEn: '0.22 µm (N.A. 1.25)' },
      { labelAr: 'القرص المكثف المزدوج', labelEn: 'Contrast Modes', valueAr: 'حقل مضيء BF + تباين طور PH1/PH2/PH3 + كاميرا LIMS', valueEn: 'Brightfield + Phase + Camera' },
      { labelAr: 'إضاءة كوهلر المستقرة', labelEn: 'Illumination', valueAr: 'LED أبيض ثابت اللون 5500 K بدون حرارة تجفف الشرائح', valueEn: '5500 K Köhler LED' },
    ],
  },

  generic_microbial_id_system: {
    preciseDefinitionAr:
      'منظومة التعريف الميكروبي الآلي ومقياس عكورة مكفرلاند (Automated Microbial ID & McFarland Densitometer) هي محطة التشخيص النوعي للمعزولات الميكروبية في غرفة MLT (MB-ROOM-09)، تدمج ضبط تركيز اللقاح عند 0.50–0.63 McFarland مع تحليل بطاقات الأيض والإنزيمات الـ 64 آلياً.',
    preciseDefinitionEn:
      'An automated phenotypic microbial identification platform (VITEK 2 Compact / MALDI-TOF class) paired with a calibrated optical 580 nm McFarland Densitometer in MB-ROOM-09 to verify cleanroom, water, and USP <62> isolate identities.',
    physicochemicalPrincipleAr:
      'يقيس مقياس مكفرلاند نفاذية وتشتت الضوء عند 580 nm لتثبيت كثافة المعلق البكتيري عند ~1.5 × 10⁸ CFU/mL. داخل الحاضنة الدوارة 35.5 °C، ترصد الثنائيات الباعثة للضوء (430/568/660 nm) تغيّر الأس الهيدروجيني، وتخمر السكريات، والتحلل الإنزيمي عبر 64 بئراً لمضاهاة بصمة النوع الإحصائية.',
    physicochemicalPrincipleEn:
      'Nephelometric 580 nm sensing locks inoculum saline suspensions at 0.50–0.63 McFarland (~1.5 × 10^8 CFU/mL). Cards are vacuum-filled and read kinetically across 64 biochemical/enzymatic wells every 15 minutes at 35.5 °C against validated probability matrices.',
    governingStandards: ['USP <1113>', 'USP <60> / <62>', 'ISO 17025', 'EU GMP Annex 1'],
    keyApplications: [
      {
        sectorAr: 'مراقبة العقامة والبيئة الصيدلانية والماء (Annex 1 & USP <60>)',
        sectorEn: 'Grade A/B Flora Tracking & Burkholderia cepacia Prevention',
        icon: '🧬',
        titleAr: 'تعريف عزلات الغرف النظيفة ومياه الحقن والممرضات المحددة',
        titleEn: 'Identifying Cleanroom Isolates, WFI Flora & B. cepacia Complex',
        descriptionAr:
          'إصدار هوية مؤكدة لأي مستعمرة تنمو في المنطقة البيضاء +45 Pa أو عينات WFI أو منتجات USP <60>/<62> لتتبع مصدر التلوث الجذري.',
        descriptionEn:
          'Provides traceable species identification for every Grade A/B excursion, WFI alert, or suspected USP <60> B. cepacia contamination.',
        standardCode: 'USP <1113> / Annex 1',
      },
      {
        sectorAr: 'سلامة الأغذية والتشخيص السريري (Food & Clinical AST/ID)',
        sectorEn: 'Salmonella/Listeria Confirmation & Clinical Pathogen Profiling',
        icon: '🩺',
        titleAr: 'التأكيد البيوكيميائي لبكتيريا Salmonella و Listeria و S. aureus',
        titleEn: 'Rapid Biochemical Confirmation & Antimicrobial Susceptibility (AST)',
        descriptionAr:
          'اختصار زمن التأكيد التقليدي من 5 أيام إلى 4–8 ساعات مع قابلية إجراء اختبارات التحسس للمضادات الحيوية MIC.',
        descriptionEn:
          'Compresses multi-tube biochemical workflows from days to 4–8 hours alongside MIC antimicrobial resistance testing.',
        standardCode: 'ISO 7218 / CLSI M100',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'تركيز اللقاح المطلوب', labelEn: 'McFarland Target', valueAr: '0.50 – 0.63 McF لبطاقات GN/GP (≈ 1.5×10⁸ CFU/mL)', valueEn: '0.50 – 0.63 McF (GN/GP)' },
      { labelAr: 'البطاقات المتخصصة', labelEn: 'Test Card Panels', valueAr: 'GN، GP، BCL (العصيات)، YST (الخمائر)، ANC (اللاهوائيات)', valueEn: 'GN, GP, BCL, YST & ANC' },
      { labelAr: 'سرعة القراءة الآلية', labelEn: 'Time to Result', valueAr: '4 – 8 ساعات (دقة تصنيف > 95% عند عينة نقية)', valueEn: '4 – 8 h Kinetic Read' },
      { labelAr: 'حفظ البيانات وتدقيقها', labelEn: 'Data Integrity', valueAr: 'سجل إلكتروني مشفر 21 CFR Part 11 للـ LIMS', valueEn: '21 CFR Part 11 LIMS Sync' },
    ],
  },

  generic_anaerobic_chamber: {
    preciseDefinitionAr:
      'حجرة ونظام التحضين اللاهوائي (Anaerobic Incubation Chamber & GasPak System) هما البنية الحاضنة المخصصة لزرع الكائنات اللاهوائية الإجبارية في غرفة التحضين (MB-ROOM-05)، وتحافظان على جو خالٍ من الأوكسجين (< 0.1% O₂) لإنماء مطثيات Clostridium ودراسات خصب FTM.',
    preciseDefinitionEn:
      'An anoxic workstation and catalyst-equipped GasPak jar assembly operating in MB-ROOM-05 below 0.1% O2 (5–10% CO2) at 35.0 °C to support USP <62> Clostridium sporogenes detection, ISO 15213 food/water Clostridia assays, and FTM fertility controls.',
    physicochemicalPrincipleAr:
      'يستبدل تدفق الغاز الممزوج (80% N₂ / 10% H₂ / 10% CO₂) الهواء الجوي، بينما يتحد الهيدروجين مع آثار الأوكسجين المتبقية على سطح حبيبات محفز البلاديوم مكوناً ماءً، فينخفض جهد الأكسدة والاختزال إلى أقل من −110 mV وتفقد شرائط ريزازورين لونها الوردي دلالة على اللاهوائية التامة.',
    physicochemicalPrincipleEn:
      'Mixed anaerobic gas purging paired with palladium-catalyzed H2 + 0.5 O2 -> H2O scavenging removes free oxygen below 0.1% (< 0.1 kPa pO2) and lowers redox potential past −110 mV, decolorizing resazurin control strips.',
    governingStandards: ['USP <62>', 'EP 2.6.13', 'USP <71>', 'ISO 15213'],
    keyApplications: [
      {
        sectorAr: 'فحوصات الدواء غير العقيم والعقامة (USP <62> / <71>)',
        sectorEn: 'USP <62> Clostridium Screening & FTM Anaerobic Fertility QC',
        icon: '🧫',
        titleAr: 'الكشف عن Clostridium perfringens/sporogenes وتأهيل وسط FTM',
        titleEn: 'Clostridium sporogenes ATCC 11437 & Fluid Thioglycollate Validation',
        descriptionAr:
          'ضمان خلو المستحضرات الدوائية والتجميلية ذات الأصل الطبيعي (التالك، البنتونيت، الأعشاب) من مطثيات Clostridium الخطرة.',
        descriptionEn:
          'Certifies pharmaceutical clays, botanicals, and excipients free from Clostridia while validating anaerobic media batches.',
        standardCode: 'USP <62> / EP 2.6.13',
      },
      {
        sectorAr: 'المياه والأغذية المعلبة والعسل (ISO 15213)',
        sectorEn: 'Sulfite-Reducing Clostridia in Water, Dairy & Canned Foods',
        icon: '🥫',
        titleAr: 'مراقبة أبواغ الكلوستريديوم المختزلة للكبريتيت المقاومة للبسترة',
        titleEn: 'Enumerating Sulfite-Reducing Clostridia & Botulinum Risk Indicators',
        descriptionAr:
          'تقييم سلامة الأغذية المفرغة من الهواء والمعلبات ومياه الشرب من التلوث البرازي التاريخي بأبواغ المطثيات.',
        descriptionEn:
          'Detects heat-resistant anaerobic sporeformers in vacuum-packed meats, cheeses, infant formula, and municipal water.',
        standardCode: 'ISO 15213 / Food QC',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'عتبة الأوكسجين المتبقي', labelEn: 'Residual Oxygen Limit', valueAr: '< 0.10% O₂ (< 0.10 kPa) طوال مدة التحضين', valueEn: '< 0.10% O₂ (Anoxic Hold)' },
      { labelAr: 'التركيب الغازي القياسي', labelEn: 'Anaerobic Gas Mix', valueAr: '80% N₂ + 10% H₂ + 10% CO₂ عبر محفز البلاديوم', valueEn: '80% N2 / 10% H2 / 10% CO2' },
      { labelAr: 'درجة التحضين والمؤشر', labelEn: 'Temp & Redox Strip', valueAr: '35.0 ± 0.5 °C + شريط Resazurin عديم اللون عند < −110 mV', valueEn: '35.0 °C + Resazurin Strip' },
      { labelAr: 'ثبات الأوعية المغلقة', labelEn: 'GasPak Jar Seal', valueAr: 'أوعية بولي كربونات مقاومة للاشتعال مع حشوة O-ring مزدوجة', valueEn: 'Sealed Dual O-Ring Jars' },
    ],
  },

  generic_antibiotic_zone_reader: {
    preciseDefinitionAr:
      'قارئ هالات تثبيط المضادات الحيوية (Antibiotic Bioassay Zone Reader) هو جهاز قياس بصري-رقمي عالي الدقة في غرفة التحضين والقياس (MB-ROOM-05)، يقرأ أقطار هالات تثبيط النمو الجرثومي حول الأسطوانات أو الأقراص بدقة ±0.01 mm لتقدير الفاعلية البيولوجية للمضادات وفق USP <81>.',
    preciseDefinitionEn:
      'A telecentric darkfield optical inhibition zone reader (ProtoCOL 3 / BIOMIC / Fisher Zone Reader class) in MB-ROOM-05 measuring cylinder-plate antibiotic halos to 0.01 mm for USP <81> and EP 2.7.2 parallel-line % potency assays.',
    physicochemicalPrincipleAr:
      'ينتشر المضاد الحيوي قطرياً داخل الآغار الملقح بالجرثوم المختبر، مكوّناً تدرج تركيز لوغاريتمياً يتوقف عنده نمو البكتيريا عند التركيز المثبط الحرج. يتناسب قطر الهالة خطياً مع لوغاريتم الجرعة (D = a + b · log10 C)، وبمقارنة استجابة الجرعة المجهولة بالمعيار المرجعي على نفس الطبق تُحسب الفاعلية البيولوجية بدقة.',
    physicochemicalPrincipleEn:
      'Radial Fickian agar diffusion establishes a critical inhibitory concentration ring whose diameter scales linearly with log10 antibiotic concentration (D = a + b·log C). Calibrated darkfield crosshairs convert halo diameters into % potency via USP <81> / EP parallel-line ANOVA.',
    governingStandards: ['USP <81>', 'EP 2.7.2', 'CLSI M02', 'WHO Antibiotic Assay'],
    keyApplications: [
      {
        sectorAr: 'تصنيع المضادات الحيوية الدوائية (USP <81> / EP 2.7.2)',
        sectorEn: 'Pharmaceutical Release Potency Bioassays',
        icon: '💊',
        titleAr: 'تعيين الفعالية البيولوجية (%) للفانكوميسين والجنتاميسين والنيستاتين والبوليميكسين',
        titleEn: 'Potency Assay of Vancomycin, Gentamicin, Polymyxin B, Neomycin & Nystatin',
        descriptionAr:
          'المتطلب الدستوري الإلزامي لتحرير المضادات الحيوية متعددة المكونات أو الببتيدية حيث يعكس قطر التثبيط النشاط الحيوي الحقيقي للدواء.',
        descriptionEn:
          'Compendial lot-release bioassay for peptide, aminoglycoside, and polyene antibiotics enforcing 90.0–115.0% biological potency.',
        standardCode: 'USP <81> / EP 2.7.2',
      },
      {
        sectorAr: 'المخابر السريرية والبيطرية (Kirby-Bauer Disk Diffusion)',
        sectorEn: 'Clinical CLSI M02 Antimicrobial Susceptibility Breakpoints',
        icon: '🩺',
        titleAr: 'قراءة مزارع التحسس الدوائي على آغار مولر هينتون وتحديد S / I / R',
        titleEn: 'Automated Kirby-Bauer Mueller-Hinton Susceptibility Breakpoint Reading',
        descriptionAr:
          'تصنيف حساسية البكتيريا السريرية تجاه أقراص المضادات القياسية دون تحيز بصري بشري في تحديد الحافة.',
        descriptionEn:
          'Eliminates manual ruler parallax bias when classifying Susceptible/Intermediate/Resistant clinical breakpoints.',
        standardCode: 'CLSI M02 / EUCAST',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'دقة قراءة القطر', labelEn: 'Diameter Resolution', valueAr: '±0.01 mm (مدى الهالات 5.0 – 50.0 mm)', valueEn: '0.01 mm (5–50 mm Halo)' },
      { labelAr: 'دعم الألواح الدستورية', labelEn: 'Plate Compatibility', valueAr: 'أطباق بتري 90 mm + ألواح المربع اللاتيني 245 mm', valueEn: '90 mm Petri & 245 mm Assay Trays' },
      { labelAr: 'التحليل الإحصائي المدمج', labelEn: 'Bioassay Math Engine', valueAr: 'تصميم 5×1 (USP) و 3×3 (EP) مع حساب ANOVA وحدود الثقة 95%', valueEn: 'USP 5×1 & EP 3×3 ANOVA' },
      { labelAr: 'الإضاءة مانعة الوهج', labelEn: 'Darkfield Stage', valueAr: 'إضاءة LED حلقية مائلة لعزل الهالات الشاحبة بدقة', valueEn: 'Oblique Glare-Free Darkfield' },
    ],
  },

  generic_atp_bioluminometer: {
    preciseDefinitionAr:
      'مقياس التلألؤ الحيوي السريع للـ ATP (ATP Hygiene Bioluminometer) هو جهاز تفتيش فوري في غرفة الغسيل والتطهير (MB-ROOM-06) يتحقق خلال 10 ثوانٍ من خلو الزجاجيات المغسولة وأسطح التجهيز ومياه الشطف النهائي من البقايا العضوية والميكروبية بوحدة RLU.',
    preciseDefinitionEn:
      'A rapid photodiode ATP hygiene monitor (Hygiena EnSURE Touch / Neogen AccuPoint class) stationed in MB-ROOM-06 next to the Glassware Washer to verify clean surfaces and final CIP rinse water cleanliness within 10 seconds via firefly luciferase RLU output.',
    physicochemicalPrincipleAr:
      'يحفّز إنزيم اللوسيفيراز الموجود في المسحة أكسدة اللوسيفرين باستخدام طاقة ATP الخلوي أو العضوي بوجود أيونات Mg²⁺، فتتحرر فوتونات ضوء أخضر-أصفر بطول موجة 560 nm. تقيس حجرة الكاشف المعزولة عدد الفوتونات بوحدة RLU (Relative Light Units) التي تتناسب طردياً مع حمل التلوث.',
    physicochemicalPrincipleEn:
      'Cationic lysis reagent in the swab tip releases intracellular microbial ATP alongside food/organic ATP, driving firefly luciferin-luciferase oxidation at 560 nm; integrated photodiode photon counting converts emission flux into Relative Light Units (RLU).',
    governingStandards: ['ISO 18593', 'HACCP / ISO 22000', 'EU GMP Annex 1 Cleaning'],
    keyApplications: [
      {
        sectorAr: 'التحقق الفوري من غسل الزجاجيات والشطف النهائي (MB-ROOM-06)',
        sectorEn: 'Post-Wash Labware & Cleanroom Bench Sanitization Audit',
        icon: '🧼',
        titleAr: 'ضبط جودة غسالة الزجاجيات وخلو أسطح التجهيز من الأفلام العضوية (<= 30 RLU)',
        titleEn: 'Confirming CIP Rinse & Benchtop Sanitization (Pass <= 30 RLU)',
        descriptionAr:
          'منع بقاء آثار ببتونات أو مغذيات على الدوارق والأسطح بعد الغسل، والتي قد تسبب نمواً عشوائياً أو تداخل في اختبارات LAL.',
        descriptionEn:
          'Immediately verifies washed flasks, stainless benches, and LAF workdecks are free of protein/media residues prior to autoclaving.',
        standardCode: 'ISO 18593 / GMP Cleaning',
      },
      {
        sectorAr: 'الرقابة الصحية في خطوط الأغذية والألبان ومستحضرات التجميل (HACCP)',
        sectorEn: 'Food Processing Sanitation Pre-Op & Allergen Line Clearance',
        icon: '🥛',
        titleAr: 'التحقق قبل التشغيل (Pre-Operational Hygiene Clearance) خلال 10 ثوانٍ',
        titleEn: '10-Second Pre-Operational HACCP Sanitation Release on Filling Lines',
        descriptionAr:
          'تجنب بدء الإنتاج على خطوط ملوثة قبل ظهور نتائج أطباق التلامس الميكروبية التي تستغرق 48 ساعة.',
        descriptionEn:
          'Prevents food/cosmetic packaging startups on poorly cleaned fillers without waiting 48 hours for microbiological swab plates.',
        standardCode: 'HACCP / ISO 22000',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'زمن القياس الفوري', labelEn: 'Readout Speed', valueAr: '10 ثوانٍ فقط مع معايرة ذاتية عند التشغيل', valueEn: '10 s Readout + Self-Check' },
      { labelAr: 'حساسية الكشف الفيمتومولية', labelEn: 'Detection Sensitivity', valueAr: 'حتى 0.5 femtomole ATP (خلفية < 2 RLU)', valueEn: '0.5 fmol ATP (< 2 RLU Blank)' },
      { labelAr: 'قنوات المسح والماء', labelEn: 'Swab Formats', valueAr: 'مسحات الأسطح 100 cm² + أقلام فحص مياه الشطف CIP', valueEn: 'Surface 100 cm² & Water Pens' },
      { labelAr: 'التوثيق الآلي للحدود', labelEn: 'Threshold Tracking', valueAr: 'حدود مبرمجة Pass (≤ 30) / Caution (31–99) / Fail (≥ 100 RLU)', valueEn: 'Pass / Caution / Fail Plans' },
    ],
  },

  generic_texture_analyzer: {
    preciseDefinitionAr:
      'محلل القوام والخواص الريولوجية الغذائية (Food & Gel Texture Profile Analyzer - TPA / Bloom Tester) هو جهاز اختبار ميكانيكي عالي الدقة متوضع في مختبر الخواص الميكانيكية (PH-ROOM-02)، يطبق ضغطة مزدوجة (Double Compression) أو اختراقاً بالمسبر لقياس الصلابة، قوة جيل الجيلاتين (Bloom g)، المضغية (Chewiness)، والتلاصق وفق ISO 11036 و AACC 74-09.',
    preciseDefinitionEn:
      'A high-resolution servo ball-screw mechanical Texture Profile Analyzer (Stable Micro Systems TA.XTplus / Brookfield CT3 class) positioned in PH-ROOM-02 for food rheology, bakery crumb firmness (AACC 74-09), GMIA gelatin Bloom strength, cheese elasticity, and meat tenderness.',
    physicochemicalPrincipleAr:
      'ينزل الذراع اللولبي بسرعة ثابتة مضبوطة (0.5 – 10 mm/s) بمسبر قياسي نحو العينة الغذائية فيسجل محوّل الإجهاد (Load Cell) منحنى القوة مقابل الزمن/المسافة بدقة 0.1 g. في اختبار TPA المزدوج تُشتق معاملات الصلابة Hardness (ذروة الدورة 1)، التماسك Cohesiveness (A2/A1)، المرونة Springiness، والمضغية Chewiness.',
    physicochemicalPrincipleEn:
      'A stepper-driven precision ball-screw drives an interchangeable probe into a food matrix at 0.01–40 mm/s while a strain-gauge load cell logs Force vs. Time/Distance at up to 2000 Hz. Double-bite TPA calculates Hardness, Cohesiveness (A2/A1), Springiness, and Chewiness mathematically.',
    governingStandards: ['ISO 11036', 'AACC 74-09', 'AOAC / GMIA Bloom', 'ISO 9665'],
    keyApplications: [
      {
        sectorAr: 'المخابز والحلويات والجيلاتين (AACC 74-09 & Bloom)',
        sectorEn: 'Bakery Crumb Firmness & GMIA Gelatin Bloom Gel Strength',
        icon: '🍞',
        titleAr: 'قياس طراوة لباب الخبز ومقاومة التشوه وقوة هلام الجيلاتين (Bloom g)',
        titleEn: 'Bread Crumb Staling Kinetics & 4 mm Gelatin Bloom Strength Assay',
        descriptionAr:
          'تقييم فعالية المحسنات والإنزيمات في تأخير بيات المخبوزات ومعايرة قوام الجيلاتين والبكتين والآغار في الحلوى والمربيات.',
        descriptionEn:
          'Quantifies bakery crumb staling across shelf life and certifies 6.67% gelatin gel Bloom firmness at 10.0 °C.',
        standardCode: 'AACC 74-09 / ISO 9665',
      },
      {
        sectorAr: 'الأجبان واللحوم والوجبات المقرمشة (TPA & Kramer Shear)',
        sectorEn: 'Dairy Curd, Warner-Bratzler Meat Tenderness & Snack Crispness',
        icon: '🧀',
        titleAr: 'اختبار المضغية والقص الميكانيكي للأجبان واللحوم والرقائق',
        titleEn: 'TPA Chewiness & Acoustic Crispness Fracturability Auditing',
        descriptionAr:
          'ترجمة الإحساس الفموي الحسي للمستهلك إلى أرقام هندسية موضوعية قابلة للمراقبة الإنتاجية.',
        descriptionEn:
          'Converts subjective sensory panel chewiness, spreadability, and snap fracturability into reproducible QC tolerances.',
        standardCode: 'ISO 11036 TPA',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'سعة خلية الحمل والدقة', labelEn: 'Load Cell Range', valueAr: 'خلايا قابلة للتبديل 5 kg إلى 50 kg (تحسس ±0.1 g)', valueEn: '5–50 kg Interchangeable (0.1 g)' },
      { labelAr: 'معدل التقاط البيانات', labelEn: 'Data Sampling Rate', valueAr: 'حتى 2,000 نقطة/ثانية لالتقاط ذروة التقرمش السريعة', valueEn: '2000 pts/sec Burst Capture' },
      { labelAr: 'مدى السرعة الميكانيكية', labelEn: 'Crosshead Speed', valueAr: '0.01 – 40.0 mm/s بدقة إزاحة 0.001 mm', valueEn: '0.01–40 mm/s (1 µm Step)' },
      { labelAr: 'حزمة المسابر الغذائية', labelEn: 'Probe Library', valueAr: 'اسطوانة بلوم 12.7 mm، مسبر ضغط 36 mm، شفرة Warner-Bratzler', valueEn: 'Bloom 12.7 mm, TPA 36 mm, WB Shear' },
    ],
  },

  generic_rancimat_stability: {
    preciseDefinitionAr:
      'محلل الثبات التأكسدي المتسارع للزيوت والدهون (Automated Rancimat Oxidative Stability Analyzer) هو جهاز تسريع الأكسدة في مختبر الثباتية (CH-ROOM-09)، يقيس زمن الحث التأكسدي Induction Period (OSI) عبر تمرير تيار هواء نقي ساخن (100–130 °C) ورصد الأحماض العضوية الطيارة بناقلية الماء المقطر وفق AOCS Cd 12b-92 و ISO 6886.',
    preciseDefinitionEn:
      'An 8-channel accelerated oil/fat Oxidative Stability Index (OSI / Rancimat) analyzer (Metrohm 892 Professional / Velp OXITEST class) in CH-ROOM-09 measuring volatile organic acid conductivity drift at 100–130 °C under constant purified airflow per AOCS Cd 12b-92 and ISO 6886.',
    physicochemicalPrincipleAr:
      'يتسارع تفاعل الأكسدة التلقائية للأحماض الدهنية غير المشبعة داخل العينة المسخّنة، ومع انتهاء فترة المقاومة تتفكك البيروكسيدات الفائقة إلى أحماض كربوكسيلية طيارة (أساسها حمض الفورميك). ينقلها الهواء إلى خلية ماء فائق النقاء فترتفع الناقلية الكهربائية فجأة؛ نقطة الانعطاف (المشتق الثاني الأقصى) تحدد زمن الحث IP بالساعات.',
    physicochemicalPrincipleEn:
      'Accelerated thermal autoxidation cleaves lipid hydroperoxides into short-chain volatile carboxylic acids (predominantly formic acid) purged into an ultra-pure water measuring vessel. The maximum second derivative (d²κ/dt²) of water conductivity defines the Induction Period (IP) in hours.',
    governingStandards: ['AOCS Cd 12b-92', 'ISO 6886', 'EN 14112 / EN 15751'],
    keyApplications: [
      {
        sectorAr: 'الزيوت النباتية والسمن والزبدة والمكسرات',
        sectorEn: 'Edible Oils, Frying Fats, Butterfat & Nut Shelf-Life Prediction',
        icon: '🫒',
        titleAr: 'تقدير العمر التخزيني والتنبؤ بالتزنخ (Q10 Shelf-Life Extrapolation)',
        titleEn: 'Antioxidant Efficacy Screening & Q10 Ambient Shelf-Life Forecasting',
        descriptionAr:
          'المقارنة الكمية لكفاءة مضادات الأكسدة (BHT، توكوفيرول، مستخلص إكليل الجبل) وحساب عامل الحماية PF = IP_treated / IP_control.',
        descriptionEn:
          'Screens tocopherol, rosemary extract, and TBHQ antioxidant Protection Factors while extrapolating IP to 20–25 °C storage.',
        standardCode: 'AOCS Cd 12b-92 / ISO 6886',
      },
      {
        sectorAr: 'مكونات الأغذية الدهنية والديزل الحيوي (EN 14112)',
        sectorEn: 'Confectionery Coatings, Infant Lipids & FAME Stability',
        icon: '🍫',
        titleAr: 'فحص دهون الشوكولاتة وبودرة الحليب والوقود الحيوي عند 110 °C',
        titleEn: 'Cocoa Butter Replacer & FAME Oxidation Induction Verification',
        descriptionAr:
          'ضمان عدم تشكل النكهات التالفة أو الألدهيدات المرفوضة قبل الشحن البحري أو التخزين الطويل.',
        descriptionEn:
          'Certifies lipid oxidative integrity prior to long-haul distribution and cold/ambient warehousing.',
        standardCode: 'ISO 6886 / EN 14112',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'قنوات القياس المستقلة', labelEn: 'Reaction Channels', valueAr: '8 قنوات مزدوجة التسخين (4 × 2 كتلة مستقلة الحرارية)', valueEn: '8 Channels (Dual Temp Blocks)' },
      { labelAr: 'نطاق الحرارة وتدفق الهواء', labelEn: 'Temp & Air Flow', valueAr: '50 – 220 °C (±0.1 °C) مع تدفق هواء منقى 10 – 20 L/h', valueEn: '50–220 °C | 10–20 L/h Air' },
      { labelAr: 'مدى الناقلية الكهربائية', labelEn: 'Conductivity Range', valueAr: '0 – 400 µS/cm باستخدام ماء فائق النقاء (< 1 µS/cm)', valueEn: '0–400 µS/cm Pt Electrodes' },
      { labelAr: 'كشف نقطة الانعطاف الآلي', labelEn: 'Endpoint Detection', valueAr: 'حساب تلقائي للمشتق الثاني ومعامل Q10 وتنبؤ العمر المخزني', valueEn: 'Auto d²κ/dt² & Q10 Model' },
    ],
  },

  generic_fiber_analyzer: {
    preciseDefinitionAr:
      'محلل الألياف الخام والغذائية الآلي (Automated Weende / Van Soest Crude & Detergent Fiber Analyzer) هو جهاز استخلاص وترشيح ساخن في مختبر الرماد والهضم (CH-ROOM-08)، يجري خطوات الغليان الحمضي والقلوي والترشيح والتجفيف داخل بوتقات زجاجية مسامية P2 لتقدير Crude Fiber و NDF و ADF و ADL وفق AOAC 978.10 و ISO 5498.',
    preciseDefinitionEn:
      'A 6-position closed hot-extraction and vacuum filtration fiber analyzer (VELP FIWE 6 / FOSS Fibertec 8000 class) in CH-ROOM-08 automating acid/alkali hydrolysis, NDF/ADF detergent digestion, and hot DI washing directly inside P2 sintered-glass crucibles per AOAC 978.10 and ISO 5498.',
    physicochemicalPrincipleAr:
      'يُغلى مسحوق العينة منزوعة الدهن على التوالي بحمض الكبريتيك المخفف (1.25%) لإذابة السكريات والبروتينات ثم بهيدروكسيد البوتاسيوم/الصوديوم (1.25%) لإذابة البكتين والليبيدات المتبقية. تُسحب المحاليل عبر بوتقة متلبدة بالتفريغ ونفخ الهواء، ثم تُجفف البوتقة وتُحرَق في فرن الرماد 550 °C لطرح المعادن وحساب الألياف الخام بدقة وزنية.',
    physicochemicalPrincipleEn:
      'Defatted food or feed solids inside fritted P2 glass crucibles undergo sequential boiling 1.25% H₂SO₄ and 1.25% NaOH/KOH digestion to solubilize digestible starch, sugar, and protein. Vacuum evacuation, hot-water rinsing, 130 °C oven drying, and 550 °C muffle ashing isolate pure crude/detergent fiber.',
    governingStandards: ['AOAC 978.10', 'ISO 5498', 'ISO 16472 (NDF)', 'ISO 13906 (ADF/ADL)'],
    keyApplications: [
      {
        sectorAr: 'الدقيق والحبوب والمخبوزات والملصق الغذائي',
        sectorEn: 'Flour Milling, Cereals, Legumes & Nutritional Labeling',
        icon: '🌾',
        titleAr: 'تقدير الألياف الخام (Crude Fiber) وتوصيف النخالة والقمح الكامل',
        titleEn: 'Weende Crude Fiber Determination in Flours, Bran & Whole Grains',
        descriptionAr:
          'تحديد درجة استخلاص الدقيق والتحقق من بطاقة القيمة الغذائية ومطابقة مواصفات الأعلاف والحبوب.',
        descriptionEn:
          'Controls cereal extraction ratios, whole-grain compliance, and plant food fiber specs with minimal manual transfer loss.',
        standardCode: 'ISO 5498 / AOAC 978.10',
      },
      {
        sectorAr: 'تحاليل فان سوست للأعلاف والألياف الهيكلية',
        sectorEn: 'Van Soest NDF / ADF / Acid Detergent Lignin Analysis',
        icon: '🌿',
        titleAr: 'تجزئة السليلوز والهيميسليلوز واللجنين (NDF / ADF / ADL)',
        titleEn: 'Fractionating NDF, ADF & Lignin for Feed Energy Evaluation',
        descriptionAr:
          'تقدير قابلية الهضم والتركيب الجداري للخضروات والمواد النباتية باستخدام بوتقات واحدة دون نقل.',
        descriptionEn:
          'Single-crucible digestion eliminates sample transfer losses across multi-step detergent fiber fractionation.',
        standardCode: 'ISO 16472 / ISO 13906',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'قدرة الدفعة المتزامنة', labelEn: 'Batch Capacity', valueAr: '6 أعمدة تسخين وبوتقات متلبدة مسامية P2 (40–100 µm)', valueEn: '6 Simultaneous P2 Crucibles' },
      { labelAr: 'الضخ الآلي للكواشف', labelEn: 'Reagent Handling', valueAr: 'ضخ ساخن آلي للأحماض والقلويات والماء المقطر بنظام مغلق', valueEn: 'Closed Hot Acid/Alkali Dosing' },
      { labelAr: 'كسر الانسداد العكسي', labelEn: 'Clog Prevention', valueAr: 'نبض هوائي مضغوط (Air Backflush) لفصل الكعكة الليفية عن القرص المسامي', valueEn: 'Pneumatic Air-Pulse Backflush' },
      { labelAr: 'التكرارية القياسية', labelEn: 'Reproducibility', valueAr: 'انحراف ±0.5% عند محتوى الألياف 5–30%', valueEn: 'RSD <= 0.5% on Standard Feed' },
    ],
  },

  generic_nir_food_analyzer: {
    preciseDefinitionAr:
      'مطياف الأشعة تحت الحمراء القريبة بتحويل فورييه للأغذية (FT-NIR Rapid Food & Grain Analyzer) هو جهاز تحليل غير متلف في قسم المطيافية (CH-ROOM-07)، يقيس البروتين والدهن والرطوبة والرماد واللاكتوز والنشا والغلوتين في العينات الصلبة والسائلة خلال 30 ثانية عبر نماذج المعايرة الكيميائية القياسية PLS وفق ISO 12099 و AOAC 2007.04.',
    preciseDefinitionEn:
      'A non-destructive Fourier-Transform Near-Infrared reflectance/transflectance food analyzer (Bruker MPA II / FOSS NIRS DS2500 class) stationed in CH-ROOM-07 quantifying protein, moisture, fat, ash, starch, and Brix in grains, dairy, meat, and oils within 30 seconds per ISO 12099 and AOAC 2007.04.',
    physicochemicalPrincipleAr:
      'تمتص روابط الهيدروجين (O–H في الماء، N–H في البروتين، C–H في الدهون والكربوهيدرات) حزم الأشعة القريبة من تحت الحمراء (12,500–4,000 cm⁻¹) عبر التوافقيات والتمددات التجميعية. يقارن تداخل مايكلسون الطيف الدوّار لنطاق واسع من العينة مع مكتبات معايرة انحدار المربعات الصغرى الجزئية (PLS) لاستخراج جميع المكونات المتعددة لحظياً دون طحن أو مذيبات.',
    physicochemicalPrincipleEn:
      'Hydrogen-containing overtone and combination vibrational bands (O–H, N–H, C–H across 12,500–4,000 cm⁻¹) are collected via gold-coated integrating-sphere diffuse reflectance across a rotating sample cup. Multivariate Partial Least Squares (PLS) models predict up to 8 nutritional parameters simultaneously without solvents.',
    governingStandards: ['ISO 12099', 'ISO 21543 (Dairy)', 'AOAC 2007.04', 'AACC 39-00'],
    keyApplications: [
      {
        sectorAr: 'الحبوب والدقيق والألبان والأجبان (ISO 12099 & 21543)',
        sectorEn: 'Wheat/Flour Silos, Dairy Powders & Cheese Multi-Component QC',
        icon: '🥛',
        titleAr: 'تقدير البروتين والرطوبة والرماد والدهن خلال 30 ثانية عند الاستلام',
        titleEn: '30-Second Intake Screening of Moisture, Fat, Protein, Lactose & Ash',
        descriptionAr:
          'فحص شحنات القمح والحبوب وبودرة الحليب واللحوم عند بوابة المصنع دون هدر العينة أو استخدام كواشف كلدال السامة.',
        descriptionEn:
          'Replaces hours of wet Kjeldahl/Soxhlet digestion for rapid silo truck segregation and inline blending standardization.',
        standardCode: 'ISO 12099 / ISO 21543',
      },
      {
        sectorAr: 'العصائر والزيوت وصلصات الطماطم (Transflectance Gold)',
        sectorEn: 'Liquid Juices, Edible Oils & Pastes via Gold Transflectance',
        icon: '🥫',
        titleAr: 'قياس البريكس والحموضة الكلية والبيروكسيد بنظام الانعكاس الذهبي النافذ',
        titleEn: 'Gold-Stamp Liquid Transflectance for Oils, Beverages & Purees',
        descriptionAr:
          'تحليل مباشر للعينات اللزجة والسوائل بوضع ختم عاكس ذهبي من الكوارتز فوق الطبق دون تخفيف.',
        descriptionEn:
          'Measures viscous sauces, milk, and edible oils directly using a calibrated 0.5 mm pathlength gold transflectance reflector.',
        standardCode: 'AOAC 2007.04',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى الطيفي ودقة الموجة', labelEn: 'Spectral Range', valueAr: '12,500 – 4,000 cm⁻¹ (800 – 2,500 nm) بدقة موجة ±0.04 cm⁻¹', valueEn: '800–2500 nm (0.04 cm⁻¹ Lock)' },
      { labelAr: 'صينية العينة الدوارة', labelEn: 'Sample Turret', valueAr: 'كأس كوارتز دوار 90 mm يمسح > 50 cm² لتلافي عدم التجانس', valueEn: '90 mm Rotating Quartz Cup' },
      { labelAr: 'زمن التحليل متعدد البارامترات', labelEn: 'Multi-Parameter Speed', valueAr: '6 – 8 مكونات غذائية متزامنة في 30 ثانية بدون استهلاك مذيبات', valueEn: '8 Analytes in 30 s (Zero Solvents)' },
      { labelAr: 'مؤشر موثوقية التنبؤ', labelEn: 'Outlier Diagnostics', valueAr: 'حساب مسافة ماهالانوبيس (Mahalanobis H < 3.0) لكشف العينات الشاذة', valueEn: 'Auto Mahalanobis GH < 3.0' },
    ],
  },

  generic_headspace_gas_analyzer: {
    preciseDefinitionAr:
      'محلل غازات الفراغ الرأسي في التغليف المعدل (MAP Packaging Headspace O₂/CO₂ Gas Analyzer) هو جهاز قياس غازي دقيق في غرفة فحص التسريب والتغليف (PH-ROOM-06)، يسحب بضعة مليلترات من غاز العبوة بإبرة فولاذية عبر حاجز مطاطي ليقيس نسبة الأوكسجين المتبقي (%) وثاني أوكسيد الكربون (%) والنيتروجين بالاستنتاج وفق ASTM F2714 و ISO 14422.',
    preciseDefinitionEn:
      'A compact benchtop Modified Atmosphere Packaging (MAP) headspace gas analyzer (MOCON Dansensor CheckMate 3 / Systech Gaspace class) in PH-ROOM-06 extracting < 3 mL headspace gas through a rubber septum needle to quantify %O₂ via zirconia/electrochemical sensor and %CO₂ via dual-beam NDIR per ASTM F2714.',
    physicochemicalPrincipleAr:
      'يسحب الصمام والمضخة الخانقة عينة ميكروية دقيقة (1.5 – 3.0 mL) عبر إبرة حادة ومرشح كاره للماء 0.45 µm نحو حساس زيركونيا السيراميكي الساخن (Zirconia Solid-Electrolyte Cell عند 650 °C) لقياس تركيز O₂ حتى 0.001%، وإلى حجرة الأشعة تحت الحمراء غير المشتتة (NDIR) المضبوطة عند 4.26 µm لقياس %CO₂ بدقة دون تأثر بالرطوبة.',
    physicochemicalPrincipleEn:
      'A micro-diaphragm pump draws 1.5–3 mL headspace gas through a hydrophobic 0.45 µm PTFE filter into a high-temperature yttria-stabilized zirconia Nernst cell for %O₂ (0.001–100%) and a 4.26 µm NDIR optical cell for %CO₂; %N₂ balance is computed simultaneously.',
    governingStandards: ['ASTM F2714', 'ISO 14422', 'DIN 55508', 'EU Reg 1935/2004'],
    keyApplications: [
      {
        sectorAr: 'تغليف اللحوم والجبن والمخبوزات والقهوة بغاز MAP',
        sectorEn: 'Modified Atmosphere Packaging (MAP) Verification for Meat, Coffee & Snacks',
        icon: '🥩',
        titleAr: 'التحقق من كبح الأوكسجين المتبقي (< 0.5% O₂) وكفاءة ضخ النيتروجين/CO₂',
        titleEn: 'Auditing Residual %O₂ (< 0.5%) & Gas Flush Purity on Packaging Lines',
        descriptionAr:
          'منع تزنخ المكسرات والبطاطس المحمصة بالنيتروجين ونمو الأعفان الهوائية في الأجبان واللحوم المبردة.',
        descriptionEn:
          'Prevents potato chip rancidity, roasted coffee staling, and aerobic mold growth by confirming packaging flush integrity.',
        standardCode: 'ASTM F2714 / ISO 14422',
      },
      {
        sectorAr: 'مضبوطية خطوط التعبئة وإزالة الأوكسجين في الفايلات الدوائية',
        sectorEn: 'Pharmaceutical Headspace Nitrogen Overlay & Vial Purge QC',
        icon: '💉',
        titleAr: 'اختبار إزاحة الأوكسجين فوق المستحضرات الحساسة للأكسدة',
        titleEn: 'Headspace Residual Oxygen Audit for Oxidation-Sensitive Injectables',
        descriptionAr:
          'تأكيد فعالية نظام تفريغ الهواء وتمرير النيتروجين فوق الفيتامينات والمحاليل القابلة للأكسدة.',
        descriptionEn:
          'Verifies nitrogen headspace blanketing over oxygen-sensitive syrups, lipids, and parenteral vials.',
        standardCode: 'USP / ASTM F2714',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'حجم العينة الأدنى المطلوب', labelEn: 'Minimum Headspace Volume', valueAr: 'فقط 1.5 – 3.0 mL مناسبة لأصغر العبوات والأكياس الضيقة', valueEn: '1.5–3.0 mL Ultra-Low Sample' },
      { labelAr: 'دقة ومدى حساس الأوكسجين', labelEn: 'O₂ Sensor Spec', valueAr: 'خلية زيركونيا 0.001% – 100% O₂ (زمن استجابة < 4 ثوانٍ)', valueEn: 'Zirconia 0.001–100% O₂ (< 4 s)' },
      { labelAr: 'حساس ثاني أوكسيد الكربون', labelEn: 'CO₂ NDIR Optical', valueAr: 'NDIR ثنائي الشعاع 0.0 – 100.0% CO₂ بدقة ±0.5% من النطاق', valueEn: 'Dual-Beam NDIR 0–100% CO₂' },
      { labelAr: 'حماية الخط الهوائي', labelEn: 'Moisture Protection', valueAr: 'مصيدة رطوبة + فلتر 0.45 µm كاره للماء لحجب السوائل عن الخلايا', valueEn: 'Hydrophobic Trap + 0.45 µm Filter' },
    ],
  },

  generic_ngs_sequencer: {
    preciseDefinitionAr:
      'جهاز التسلسل الجيني من الجيل التالي (Benchtop NGS DNA/RNA Sequencer) هو منصة تسلسل بالتخليق (Sequencing-by-Synthesis SBS) في جناح Post-PCR (−15 Pa / MD-ROOM-06)، يقرأ ملايين الخيوط المزدوجة في وقت واحد داخل شريحة التدفق الزجاجية النانوية لتشخيص الطفرات الورمية والأمراض الوراثية بدقة Phred ≥ Q30.',
    preciseDefinitionEn:
      'Integrated Benchtop Next-Generation Sequencing workstation (Illumina MiSeq / NextSeq class) in Post-PCR MD-ROOM-06 executing isothermal bridge cluster generation, cyclic reversible terminator SBS chemistry, and dual-laser CMOS fluorescence imaging at > 85% Q30 fidelity.',
    physicochemicalPrincipleAr:
      'تُهجن مكتبات الـ DNA المزدوجة المحولة مع بادئات الموائمات على سطح شريحة Flow Cell وتُضخم موضعياً عبر التضخيم الجسري لتكوين ملايين العناقيد النسيلية؛ ثم تُضاف النيوكليوتيدات الموسومة بموقف عكوس 3′-O-azidomethyl وتُلتقط صور الفلورة بالليزر الأزرق 450 nm والأخضر 532 nm قبل إزالة الواسم لبدء الدورة التالية.',
    physicochemicalPrincipleEn:
      'Adapter-ligated DNA fragments bridge-amplify isothermally into dense clonal clusters on patterned nanowell glass; cyclic incorporation of fluorescent reversible terminators followed by laser CMOS tile imaging and TCEP cleavage reads up to 2×300 bp per run.',
    governingStandards: ['ISO 15189', 'CLSI MM09', 'CAP NGS Molecular Checklist', 'ACMG/AMP Guidelines'],
    keyApplications: [
      {
        sectorAr: 'تشخيص الأورام السريري والوراثة الطبية (WES / Oncology Panels)',
        sectorEn: 'Clinical Oncology Biomarkers & Hereditary Exome Sequencing',
        icon: '🧬',
        titleAr: 'رصد طفرات BRCA1/2 و EGFR وطفرات الأمراض الوراثية النادرة',
        titleEn: 'Detecting Somatic EGFR/KRAS Variants & Germline BRCA1/2 Exomes',
        descriptionAr:
          'يوفر تغطية عميقة > 500× للوحات الأورام وتقرأ لوحات الإكسوم الكامل بوضوح فائق للنسخ النادرة.',
        descriptionEn:
          'Delivers high-depth >500x somatic tumor coverage and uniform >30x clinical germline exome calling.',
        standardCode: 'CLSI MM09 / CAP NGS',
      },
      {
        sectorAr: 'مراقبة الأوبئة الفيروسية ومأمونية اللقاحات والغذاء',
        sectorEn: 'Pathogen Whole-Genome Surveillance & Microbiome Metagenomics',
        icon: '🦠',
        titleAr: 'فك شيفرة السلالات الفيروسية المتحورة وفحص تلوث المستحضرات الحيوية',
        titleEn: 'Viral Strain Surveillance, Biopharma Adventitious Agents & Food 16S',
        descriptionAr:
          'يحدد الهوية الجينومية الكاملة للبكتيريا والفيروسات والطفرات المقاومة للمضادات دون زرع تقليدي.',
        descriptionEn:
          'Resolves antimicrobial resistance genes and adventitious viral sequences without culture bias.',
        standardCode: 'ISO 15189 / FDA NGS',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'إنتاجية البيانات وجودة القراءة', labelEn: 'Run Output & Quality', valueAr: '1.2 – 120 GB لكل شريحة مع دقة > 85% Q30', valueEn: '1.2 – 120 GB (>85% Q30)' },
      { labelAr: 'أنماط القراءة المزدوجة', labelEn: 'Paired-End Read Specs', valueAr: '2×75 bp، 2×150 bp، و 2×300 bp في دورة واحدة', valueEn: 'Up to 2×300 bp Paired-End' },
      { labelAr: 'كاميرا الليزر والتصوير', labelEn: 'Dual-Laser CMOS', valueAr: 'ليزر 450/532 nm ومجهر autofocus بتقنية CMOS ثنائية القناة', valueEn: '450/532 nm 2-Channel CMOS' },
      { labelAr: 'توافق غرفة الجزيئيات', labelEn: 'Facility Requirement', valueAr: 'يعمل حصراً في منطقة Post-PCR (−15 Pa) معزولاً بـ Airlock', valueEn: 'Post-PCR (−15 Pa Airlock Zone)' },
    ],
  },

  generic_nanodrop_fluorometer: {
    preciseDefinitionAr:
      'مقياس الطيف الميكروي والنقاوة الوراثية (Microvolume UV-Vis & Qubit dsDNA Fluorometer) هو محطة ضبط جودة الأحماض النووية في جناح Pre-PCR (+15 Pa)، يجمع بين قياس الامتصاص الطيفي لقطرة 1 ميكرولتر لحساب نقاوة A260/A280 و A260/A230 مع بئر الفلورة الانتقائي Qubit لقياس تركيز الـ dsDNA السليم بدقة قبل الـ PCR والـ NGS.',
    preciseDefinitionEn:
      'Dual-modality pre-PCR nucleic acid quality workstation (NanoDrop + Qubit class) in Pre-PCR MD-ROOM-06 combining 1 µL surface-tension UV-Vis spectrophotometry (190–850 nm) for A260/280 purity with dsDNA-selective 470 nm fluorescence quantification.',
    physicochemicalPrincipleAr:
      'في الوضع الطيفي تنحصر قطرة 1 µL بالتوتر السطحي بين سندانَي الكوارتز فيتغير المسار الضوئي آلياً (0.03–1.0 mm) لتطبيق قانون بير-لامبرت وتقدير نسبتي A260/A280 (للبروتين) و A260/A230 (لأملاح الغوانيدين والفينول)؛ وفي بئر Qubit ترتبط صبغة فلورية نوعية بـ dsDNA ثنائي الطاق حصراً عند إثارة 470 nm.',
    physicochemicalPrincipleEn:
      'Microvolume surface-tension bridging compresses a 1 µL drop across dynamically ranged 0.03–1.0 mm pathlengths scanned by Xenon/CCD 190–850 nm optics, paired with an orthogonal 470/635 nm fluorometer chamber quantifying intact dsDNA immune to free NTPs and RNA.',
    governingStandards: ['CLSI MM03', 'ISO 15189', 'MIQE Guidelines', 'USP <857> UV-Vis'],
    keyApplications: [
      {
        sectorAr: 'مخابر الوراثة وعزل الأحماض النووية (Pre-PCR QC)',
        sectorEn: 'Pre-PCR DNA/RNA Extract Purity & Concentration Verification',
        icon: '🧪',
        titleAr: 'فحص نقاوة المستخلص وكشف تلوث الفينول والبروتين قبل الـ qPCR والـ NGS',
        titleEn: 'Checking A260/280 (~1.8–2.0), A260/230 & Input Pooling Normalization',
        descriptionAr:
          'يتأكد من خلو المستخلص من مثبطات البوليميراز ويحسب حجم النقل الميكروليتري الدقيق.',
        descriptionEn:
          'Detects guanidine/ethanol/protein inhibitors early and prevents failed PCR/sequencing runs.',
        standardCode: 'CLSI MM03 / MIQE',
      },
      {
        sectorAr: 'تجهيز مكتبات التسلسل الجيني والأدوية البيولوجية',
        sectorEn: 'NGS Library Fluorometric Quantification & Plasmid Biopharma QC',
        icon: '🔬',
        titleAr: 'التكميم الانتقائي لمكتبات NGS وللبلازميدات واللقاحات الـ mRNA',
        titleEn: 'Intact dsDNA NGS Library Sizing Check & Biopharma mRNA Batch Purity',
        descriptionAr:
          'يتفادى تضخيم القراءات الكاذب الناجم عن النيوكليوتيدات الحرة عبر قياس الفلورة النوعي.',
        descriptionEn:
          'Eliminates RNA and free-primer UV overestimation via dye-specific fluorometric quantification.',
        standardCode: 'ISO 15189 / Ph. Eur.',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'حجم العينة المطلوب', labelEn: 'Micro-Sample Drop Size', valueAr: '1.0 – 2.0 µL مباشرة بدون كيوفيت أو تخفيف', valueEn: '1.0 – 2.0 µL Cuvette-Free' },
      { labelAr: 'مجال التركيز الطيفي', labelEn: 'UV-Vis Dynamic Span', valueAr: '2.0 – 27,500 ng/µL dsDNA مع تصحيح تلقائي للمسار', valueEn: '2.0 – 27,500 ng/µL dsDNA' },
      { labelAr: 'حساسية الفلورة النوعية', labelEn: 'Qubit Fluorometer LOD', valueAr: 'حتى 0.01 ng/µL dsDNA بانتقائية تامة ضد RNA', valueEn: 'Down to 0.01 ng/µL dsDNA' },
      { labelAr: 'زمن التحليل والإنذار', labelEn: 'Cycle Speed & Diagnostics', valueAr: 'أقل من 8 ثوانٍ مع تنبيه آلي للفقاعات والشوائب', valueEn: '< 8 s + Contamination Alert' },
    ],
  },

  generic_sanger_sequencer: {
    preciseDefinitionAr:
      'محلل التسلسل الجيني والشعيرات الكهربائية (Multi-Capillary Sanger Genetic Analyzer) هو جهاز الرحلان الكهربائي الشعري بـ 8 شعيرات في جناح Post-PCR (−15 Pa / MD-ROOM-06)، يمثل المعيار الذهبي لتأكيد الطفرات الوراثية الفردية وفحص البصمة الوراثية STR وتكراريات الأنسجة QF-PCR/MLPA.',
    preciseDefinitionEn:
      '8-Capillary Genetic Analyzer (Applied Biosystems 3500 class) in Post-PCR MD-ROOM-06 performing 15 kV capillary electrophoresis through POP-7 polymer and 5-dye 505 nm laser-induced fluorescence (LIF) detection for gold-standard Sanger sequencing and STR/MLPA sizing.',
    physicochemicalPrincipleAr:
      'بعد تفاعل التوقف التسلسلي بموقفات ddNTPs الفلورية، تُحقن الشدف كهربائياً (1.6 kV) داخل 8 شعيرات كوارتزية (50 cm) مملوءة بهلام البوليمر POP-7 عند 60 °C وتنفصل تحت جهد 15 kV حسب الطول بدقة قاعدة واحدة، حيث تثير حزمة الليزر 505 nm الأصباغ الخمسة لالتقاط مخطط القمم اللونية (Electropherogram).',
    physicochemicalPrincipleEn:
      'Fluorescent ddNTP-terminated fragments or STR amplicons electrokinetically inject (1.6 kV) into 50 cm POP-7 polymer capillaries at 60 °C and separate under up to 15 kV; 505 nm LIF excitation and CCD spectral deconvolution resolve consecutive single bases cleanly.',
    governingStandards: ['CLSI MM01 / MM03', 'ISO 15189', 'ISO 17025 Forensics', 'ACMG Confirmation Standard'],
    keyApplications: [
      {
        sectorAr: 'تأكيد الطفرات السريرية والوراثة العائلية (Confirmatory Sanger)',
        sectorEn: 'Clinical Variant Confirmation & Targeted Single-Gene Diagnostics',
        icon: '🩺',
        titleAr: 'التحقق من طفرات الثلاسيميا HBB والتليف الكيسي CFTR وطفرات NGS',
        titleEn: 'Orthogonal Confirmation of NGS Variants, HBB Thalassemia & CFTR',
        descriptionAr:
          'يفحص طفرات الأقارب ويميز الأليلات المتخالفة بدقة قاعدة واحدة لقراءات حتى 950 bp.',
        descriptionEn:
          'Confirms heterozygous vs homozygous base calls with >QV20 clarity up to ~950 bp.',
        standardCode: 'CLSI MM01 / ACMG',
      },
      {
        sectorAr: 'تحليل الشدف STR والصبغيات QF-PCR / MLPA والبصمة الوراثية',
        sectorEn: 'Microsatellite STR Chimerism, QF-PCR Aneuploidy & MLPA Sizing',
        icon: '🔍',
        titleAr: 'تقدير خلط النخاع العظمي بعد الزرع وتثليث الصبغيات ±0.15 bp',
        titleEn: 'Bone-Marrow Transplant Chimerism, QF-PCR Trisomy & CRISPR Indel Check',
        descriptionAr:
          'يقارن أطوال الأليلات مقابل المعيار الداخلي LIZ بدقة فراغية فائقة.',
        descriptionEn:
          'Achieves ±0.15 bp STR sizing precision against co-injected LIZ internal size ladders.',
        standardCode: 'ISO 15189 / ISO 17025',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'تنظيم الشعيرات والقراءة', labelEn: 'Capillary Array & Read', valueAr: '8 شعيرات بطول 50 cm لقراءة حتى 950 bp (QV ≥ 20)', valueEn: '8 × 50 cm Capillaries (950 bp)' },
      { labelAr: 'مادة الفصل والحرارة', labelEn: 'Polymer & Thermal Control', valueAr: 'بوليمر POP-7 مزود بـ RFID داخل فرن ثابت 60.0 °C', valueEn: 'RFID POP-7 Polymer @ 60 °C' },
      { labelAr: 'منظومة الإثارة والكشف', labelEn: 'LIF Optics & Dyes', valueAr: 'ليزر 505 nm ومطياف CCD مبرد يدعم حتى 6 أصباغ', valueEn: '505 nm Laser + 5/6-Dye CCD' },
      { labelAr: 'نظام الحقن والجهد', labelEn: 'Autosampler & HV Supply', valueAr: 'صفيحة 96 بئراً مع مزود جهد مستقر 0.1 – 15.0 kV', valueEn: '96-Well Stage @ 0.1–15 kV' },
    ],
  },

  generic_urinalysis_analyzer: {
    preciseDefinitionAr:
      'محلل البول الآلي بالتدفق الخلوي والمجهرية الرقمية (Automated Urinalysis Workstation) هو منظومة متكاملة في قسم الفحوص السريرية (MD-ROOM-04) تدمج القراءة الانعكاسية لأشرطة الكيمياء البولية (12 مؤشراً + الثقل النوعي بالانكسار) مع المجهر الرقمي عبر خلية التدفق الصفائحية لعدّ وتصوير الكريات والأسطوانات والبلورات والبكتيريا آلياً.',
    preciseDefinitionEn:
      'Walk-away clinical urinalysis analyzer (Sysmex UN / Beckman iQ200 class) uniting dual-wavelength LED strip reflectance photometry and refractive specific gravity with hydrodynamic planar flow-cell 40x digital microscopy inside MD-ROOM-04.',
    physicochemicalPrincipleAr:
      'يوزع المسبار قطرات بول معايرة على كل مربع من شريط الفحص الكيميائي لتلافي تداخل الكواشف وتُقرأ اللونية انعكاسياً بعد 60 ثانية؛ بالتوازي يُحقن 2.0 mL بول طبيعي غير مثفّل داخل سائل تغليف يبسط الرواسب في مستوٍ بؤري واحد لتصويرها بكاميرا CMOS سريعة 40x وتصنيف الخلايا رقمياً.',
    physicochemicalPrincipleEn:
      'Discrete spotting pipettes micro-aliquots onto isolated dry reagent pads read via bichromatic LED reflectance alongside optical refractive SG, while laminar sheath fluid aligns uncentrifuged cells/casts inside an optical cuvette beneath strobe-illuminated 40x brightfield/phase microscopy.',
    governingStandards: ['CLSI GP16-A3', 'ISO 15189', 'CAP Urinalysis Checklist', 'EUCAST Urine Screen'],
    keyApplications: [
      {
        sectorAr: 'تشخيص التهابات المسالك البولية وأمراض الكلى (Hospital Core Lab)',
        sectorEn: 'High-Volume UTI Screening, Nephrology Casts & Hematuria Evaluation',
        icon: '🧪',
        titleAr: 'فرز الكريات الحمراء المشوهة والأسطوانات الحبيبية والبكتيريا دون تثفيل',
        titleEn: 'Dysmorphic Glomerular RBC Flagging, Renal Casts & Bacterial Rule-Out',
        descriptionAr:
          'يتيح أرشفة صور الخلايا المجهرية الحقيقية لتفريق النزف الكبيبي عن النزف البولي السفلي.',
        descriptionEn:
          'Archives high-resolution sediment frames eliminating manual coverslip prep variability.',
        standardCode: 'CLSI GP16-A3 / ISO 15189',
      },
      {
        sectorAr: 'مختبرات السكري والأيض ومراقبة الحصيات الكلوية',
        sectorEn: 'Diabetes Ketonuria, Glycosuria & Renal Crystal Profiling',
        icon: '🔬',
        titleAr: 'التكميم الدقيق للغلوكوز والبيليروبين والأكسالات وحمض البول',
        titleEn: 'Quantitative Urine Chemistry Pads + Calcium Oxalate/Uric Acid Crystal ID',
        descriptionAr:
          'يربط قراءات النيتريت وإنزيم الكريات البيضاء مع العد المجهري الفعلي لمنع النتائج السلبية الكاذبة.',
        descriptionEn:
          'Cross-checks reagent strip esterase/nitrite directly against microscopic WBC/bacteria counts.',
        standardCode: 'CLSI GP16 / CAP',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الإنتاجية المزدوجة', labelEn: 'Dual-Module Speed', valueAr: 'حتى 240 شريط كيمياء/ساعة و 100 عينة راسب كامل/ساعة', valueEn: '240 Chem / 100 Sediment per h' },
      { labelAr: 'حجم العينة والتحضير', labelEn: 'Native Sample Volume', valueAr: '2.0 mL بول طبيعي غير مثفل بسحب وتجانس آلي', valueEn: '2.0 mL Uncentrifuged Urine' },
      { labelAr: 'الثقل النوعي والعكارة', labelEn: 'Physical Optics', valueAr: 'مقياس انكسار ضوئي لـ SG (1.000–1.050) + مستشعر لون وعكارة', valueEn: 'Refractive SG + Clarity Laser' },
      { labelAr: 'العناصر المفرزة بالصور', labelEn: 'Sediment Gallery', valueAr: '15+ عنصراً (RBC، WBC، أسطوانات، بلورات، خمائر، بكتيريا)', valueEn: '15+ Digital Formed Elements' },
    ],
  },

  generic_blood_bank_analyzer: {
    preciseDefinitionAr:
      'محلل مصرف الدم والمناعة الدموية ببطاقات الجل (Automated Blood Bank Gel-Card Analyzer) هو محطة روبوتية آلية في قسم أمراض الدم ومصرف الدم (MD-ROOM-03) تنفذ فحص الزمر الدموية الأمامي والعكسي ABO/RhD، تنميط المستضدات الفرعية، مسح الأضداد الحرجة (IAT/DAT)، والتصالب الدوائي التوافقي عبر تقنية التراص العمودي ببطاقات الديكستران جل.',
    preciseDefinitionEn:
      'Automated walk-away immunohematology workstation (Ortho Vision / Bio-Rad IH-1000 class) inside MD-ROOM-03 executing Column Agglutination Technology (CAT) dextran-gel microtube testing for ABO/RhD typing, Rh/Kell phenotyping, IgG antibody screening, and crossmatching.',
    physicochemicalPrincipleAr:
      'يحضر الروبوت معلق كريات 0.8% برؤوس وحيدة الاستخدام ويوزعه مع البلازما داخل أنابيب جل الديكستران (Sephadex)؛ بعد الحضن عند 37.0 °C (لفحص كومبس غير المباشر IAT) تدور البطاقات في مثفلة داخلية معايرة عند 85–110 ×g، فتعلق الكريات المتراصة بالأضداد أعلى الجل (4+) بينما تهبط الحرة للقاع (0) ثم تُصور بـ CCD من الوجهين.',
    physicochemicalPrincipleEn:
      'Robotic disposable-tip liquid handler mixes RBC suspensions and plasma inside dextran-acrylamide micro-columns containing antisera or AHG; following 37.0 °C incubation and calibrated two-stage centrifugation (85–110 ×g), telecentric front/back CCD imaging grades agglutination (0 to 4+ / MF).',
    governingStandards: ['AABB Standards', 'ISO 15189', 'FDA 21 CFR 606', 'ISBT 128 Traceability'],
    keyApplications: [
      {
        sectorAr: 'بنوك الدم وسلامة نقل الدم الجراحي والإسعافي',
        sectorEn: 'Hospital Transfusion Medicine & Pre-Surgical Type-and-Screen',
        icon: '🩸',
        titleAr: 'تأكيد الزمرة ABO/RhD والتصالب المباشر وتوفير وحدات دم آمنة 100%',
        titleEn: 'Positive Forward/Reverse ABO Verification & AHG Donor Crossmatching',
        descriptionAr:
          'يمنع التفاعلات الانحلالية المميتة عبر القفل الآلي عند أي تعارض بين الزمرة الأمامية والعكسية.',
        descriptionEn:
          'Automatically locks validation on any ABO forward/reverse discrepancy or hemolysis flag.',
        standardCode: 'AABB / ISBT 128',
      },
      {
        sectorAr: 'مناعة الحمل (Anti-D) ومرض انحلال الوليد وتحديد الأضداد النادرة',
        sectorEn: 'Prenatal Alloantibody Titration, DAT & Rh/Kell Phenotyping',
        icon: '🛡️',
        titleAr: 'كشف الأضداد غير المتوقعة (3-Cell Screen) وفحص كومبس المباشر لحديثي الولادة',
        titleEn: 'Alloantibody Screening (IAT), Newborn DAT & Extended Antigen Typing',
        descriptionAr:
          'يرصد الأضداد الحارة IgG بدقة سريرية فائقة مع أرشفة الصور الملونة للبطاقات مدى الحياة.',
        descriptionEn:
          'Detects clinically significant IgG alloantibodies with full front/back card photo archiving.',
        standardCode: 'AABB / ISO 15189',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'منهجية الفحص الآلية', labelEn: 'Assay Technology', valueAr: 'التراص العمودي ببطاقات الديكستران جل (CAT 6–8 أنابيب)', valueEn: 'Column Agglutination Gel Cards' },
      { labelAr: 'التحكم الحراري والتثفيل', labelEn: '37 °C & Calibrated Rotor', valueAr: 'حاضنة 37.0 ± 0.5 °C + مثفلة ثنائية السرعة 55–120 ×g', valueEn: '37.0 °C Bay + 55–120 ×g Rotor' },
      { labelAr: 'منع التلوث المتبادل', labelEn: 'Cross-Contamination Control', valueAr: 'رؤوس فلتر وحيدة الاستخدام + ثقب فردي لغطاء القصدير', valueEn: 'Single-Use Filter Tips + Piercer' },
      { labelAr: 'تقييم الصور والأمان', labelEn: 'Dual-Side CCD & Safety', valueAr: 'كاميرا CCD مزدوجة الوجه بتصنيف (0 إلى 4+ / MF / Hemolysis)', valueEn: 'Front/Back CCD 0–4+ Grading' },
    ],
  },

  generic_franz_diffusion_tester: {
    preciseDefinitionAr:
      'جهاز خلايا فرانز الآلي لتحرر المستحضرات الموضعية والنفاذية الجلدية (Automated 6-Cell Franz Diffusion IVRT/IVPT) هو محطة اختبار حركية في غرفة الانحلال الدوائي (PH-ROOM-03) تقيس معدل تحرر ونفاذية الأدوية من الكريمات والمراهم والهلامات واللصاقات عبر الجلد وفق دستور USP <1724> ودليل FDA SUPAC-SS.',
    preciseDefinitionEn:
      'Compendial 6-cell automated Vertical Diffusion Cell (Franz Cell) workstation inside PH-ROOM-03 engineered per USP <1724> and FDA SUPAC-SS for In-Vitro Release Testing (IVRT) and Permeation Testing (IVPT) of topical semisolids and transdermal patches.',
    physicochemicalPrincipleAr:
      'توضع ~300 mg من المستحضر في حجرة المانح أعلى غشاء اصطناعي أو جلدي مشبع بفتحة 1.77 cm²، وتُحفظ حجرة المستقبل المحركة مغناطيسياً عند 32.0 ± 0.5 °C لتوفير شروط الغمر الكامل (Sink Conditions)، ثم يسحب الحاقن السداسي عينات زمنية إلى قوارير HPLC مع التعويض الفوري بوسط طازج لرسم كمية التحرر التراكمية مقابل √t وفق قانون هيغوتشي.',
    physicochemicalPrincipleEn:
      'About 300 mg of infinite-dose semisolid sits in the donor ring across a 1.77 cm² membrane interface thermostatted at 32.0 ± 0.5 °C over 600 rpm stirred sink receptor media; synchronized 6-channel syringes pull timed HPLC aliquots with immediate media replacement to fit Higuchi Q vs. √t release flux.',
    governingStandards: ['USP <1724>', 'FDA SUPAC-SS Guidance', 'EMA Quality of Topical Products', 'OECD TG 428'],
    keyApplications: [
      {
        sectorAr: 'مراقبة جودة الكريمات والمراهم واللصاقات الدوائية (SUPAC-SS)',
        sectorEn: 'Topical Cream/Ointment Lot-to-Lot Equivalence & IVRT Release Kinetics',
        icon: '🧴',
        titleAr: 'إثبات التكافؤ الحيوي الموضعي (IVRT) وحساب ميل هيغوتشي ومعدل التدفق J_ss',
        titleEn: 'FDA SUPAC-SS Equivalence (75%–133% CI) & Higuchi √t Slope Validation',
        descriptionAr:
          'يتحقق من مطابقة التشغيلات الإنتاجية بعد تعديل المصادر أو المكونات لمعدل تحرر المستحضر المرجعي.',
        descriptionEn:
          'Quantifies steady-state release rate J_ss across 6 matched cells guaranteeing post-change topical bioequivalence.',
        standardCode: 'USP <1724> / SUPAC-SS',
      },
      {
        sectorAr: 'أبحاث التجميل الطبي والجلدية وامتصاص النياسيناميد والريتينول',
        sectorEn: 'Dermal Permeation (IVPT) & Transdermal Patch Optimization',
        icon: '🧪',
        titleAr: 'قياس زمن التأخير (Lag Time) ومعامل النفاذية Kp عبر الأغشية الحيوية والاصطناعية',
        titleEn: 'Transdermal Lag Time & Apparent Permeability Profiling at 32.0 °C',
        descriptionAr:
          'يحدد مدى بقاء المادة الفعالة في طبقات البشرة مقابل عبورها للدوران الجهازي.',
        descriptionEn:
          'Separates epidermal retention vs receptor penetration using automated timed replenishment.',
        standardCode: 'OECD TG 428 / USP <1724>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'مصفوفة الخلايا والتدوير', labelEn: '6-Cell Thermostatted Bank', valueAr: '6 خلايا زجاجية بقميص ماء 32.0 °C ± 0.2 °C وفتحة 1.77 cm²', valueEn: '6 Jacketed Cells (1.77 cm², 32 °C)' },
      { labelAr: 'سحب العينات التلقائي', labelEn: 'Robotic Syringe Manifold', valueAr: 'حاقن سداسي متزامن يجمع حتى 60 قارورة HPLC مع تعويض الوسط', valueEn: '6-Ch Syringe + 60 HPLC Vials' },
      { labelAr: 'التحريك ومنع التدرج', labelEn: 'Synchronized Agitation', valueAr: 'محركات مغناطيسية متزامنة 200 – 900 rpm دون احتكاك حراري', valueEn: 'Synchronized 600 rpm Stirring' },
      { labelAr: 'جودة السحب الخالية من الهواء', labelEn: 'Dead-Volume Flush', valueAr: 'طرد الحجم الميت تلقائياً لضمان خلو الغشاء من أي فقاعات عالقة', valueEn: 'Zero-Bubble Media Replenishment' },
    ],
  },

  generic_dsc_thermal_analyzer: {
    preciseDefinitionAr:
      'جهاز المسح الحراري التفاضلي (Differential Scanning Calorimeter — DSC) هو أداة توصيف حراري متقدمة في غرفة الريولوجيا والخواص الحرارية (PH-ROOM-04) تقيس تدفق الحرارة بدقة الميكروواط عبر مدى -90 °C إلى +725 °C وفق USP <891> و EP 2.2.34 و ISO 11357.',
    preciseDefinitionEn:
      'High-sensitivity heat-flux Differential Scanning Calorimeter (DSC) inside PH-ROOM-04 measuring differential microwatt heat flow between sample and inert reference aluminum pans across -90 °C to +725 °C per USP <891>, EP 2.2.34, and ASTM D3418.',
    physicochemicalPrincipleAr:
      'تُختم العينة (2–10 mg) في كبسولة ألمنيوم وتوضع على منصة مستشعر الكونستانتان داخل فرن فضي مع كبسولة فارغة مرجعية تحت تطهير N₂ جاف؛ يسجل الحساس فرق الحرارة ΔT الناتج عن الانصهار الماص للحرارة، التبلور الناشر، أو تغير السعة الحرارية عند درجة التزجج Tg، ويحوّلها فوراً إلى mW عبر ثابت الخلية المعاير بالإنديوم.',
    physicochemicalPrincipleEn:
      'A 2–10 mg crimped Tzero aluminum sample pan and matched empty reference pan sit on calibrated constantan thermoelectric platforms under 50 mL/min dry N₂ purge; endothermic melting, exothermic crystallization, and step changes in Cp at Tg generate proportional ΔT voltages converted to calibrated mW heat flow.',
    governingStandards: ['USP <891>', 'EP 2.2.34', 'ASTM D3418 / E794', 'ISO 11357'],
    keyApplications: [
      {
        sectorAr: 'المواد الفعالة الدوائية: التعدد البلوري (Polymorphism) وتوافق السواغات',
        sectorEn: 'API Polymorph Screening, Melting Purity & Excipient Compatibility',
        icon: '💎',
        titleAr: 'التمييز الدقيق بين الأشكال البلورية (Form I vs II) واكتشاف التفاعلات التحللية مبكراً',
        titleEn: 'Polymorph Identification, Van’t Hoff Purity & Solid Dispersion Tg',
        descriptionAr:
          'يميز بين الأشكال البلورية المختلفة التي تغير ذوبانية الدواء وتوافره الحيوي، ويكشف تنافر API مع السواغات دون انتظار سنوات الثبات.',
        descriptionEn:
          'Resolves closely spaced polymorph endotherms and detects API-excipient incompatibility peaks within 30 minutes.',
        standardCode: 'USP <891> / EP 2.2.34',
      },
      {
        sectorAr: 'مراقبة جودة البوليمرات ومواد التغليف الدوائي والبتروكيماويات والأغذية',
        sectorEn: 'Polymer Crystallinity (%Xc), Blister Film Identification & Fat Melting Curves',
        icon: '🔬',
        titleAr: 'حساب درجة تبلور عبوات HDPE/PP وزمن الحث التأكسدي OIT ونقطة ذوبان زبدة الكاكاو',
        titleEn: 'Polyolefin Crystallinity (%Xc), OIT Stabilization & Cocoa Butter β-Polymorph',
        descriptionAr:
          'يحدد بنسبة عالية دقة تبلور رقائق التغليف وثبات مضادات الأكسدة، إضافة لـ β-crystal في الشوكولاتة.',
        descriptionEn:
          'Quantifies % crystallinity (ΔHm/ΔHm⁰) in HDPE/PP containers, OIT oxidation stability, and edible fat solid profiles.',
        standardCode: 'ISO 11357 / ASTM D3418',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'المدى والتبريد الميكانيكي', labelEn: 'Cryo RCS Range', valueAr: '-90 °C إلى +550 °C (+725 °C) بمبرد ميكانيكي دون نيتروجين سائل', valueEn: '-90 °C to +550 °C (725 °C Max)' },
      { labelAr: 'دقة الإنثالبي والحرارة', labelEn: 'Calorimetric Precision', valueAr: 'دقة إنثالبي ±0.05%، دقة حرارة ±0.02 °C وضجيج < 0.2 µW', valueEn: '±0.05% Enthalpy | ±0.02 °C' },
      { labelAr: 'الملقم الآلي الذكي', labelEn: 'Robotic Autosampler', valueAr: 'ملقم آلي لـ 50 كبسولة ألمنيوم + 5 مراجع للتشغيل المستمر', valueEn: '50-Position Automated Carousel' },
      { labelAr: 'التحكم بالمسح المعدّل', labelEn: 'Modulated DSC (MDSC)', valueAr: 'فصل التحول الزجاجي العكوس Tg عن التفاعلات الحرارية المتداخلة', valueEn: 'MDSC Reversible Cp Separation' },
    ],
  },

  generic_dls_zeta_analyzer: {
    preciseDefinitionAr:
      'محلل تشتت الضوء الديناميكي والجهد السطحي (DLS / Zeta Potential Analyzer) في غرفة تحليل الجسيمات (PH-ROOM-05) يقيس الحجم الهيدروديناميكي النانومتري (0.3 nm – 10 µm)، مؤشر التشتت PDI، وجهد زيتا السطحي (±200 mV) وفق USP <432> و ISO 22412 و ISO 13099.',
    preciseDefinitionEn:
      'Dual-mode Dynamic Light Scattering (173° NIBS) and M3-PALS Laser Doppler Electrophoresis analyzer inside PH-ROOM-05 characterizing hydrodynamic size (0.3 nm – 10 µm), PDI, and colloidal Zeta potential (±200 mV) per USP <432>, ISO 22412, and ISO 13099.',
    physicochemicalPrincipleAr:
      'يتعرض المعلق لليزر 633 nm فتلتقط فوتونات التشتت الخلفي 173° تقلبات الشدة الناتجة عن الحركة البراونية وتحسب سرعة تلاشي دالة الارتباط لتحديد معامل الانتشار Dt ومنه القطر وفق معادلة ستوكس-أينشتاين؛ وفي وضع زيتا يطبق حقل كهربائي على أقطاب الخلية الشعرية لقياس سرعة الهجرة الكهربائية وحساب الشحنة السطحية.',
    physicochemicalPrincipleEn:
      'A 633 nm beam excites nanoparticles undergoing Brownian motion while a 173° APD correlator fits exponential autocorrelation decay to extract translational diffusivity D_t and Stokes-Einstein diameter d_H; in Zeta mode, phase-demodulated Doppler shifts under an oscillating field measure electrophoretic mobility.',
    governingStandards: ['USP <432>', 'ISO 22412 (DLS)', 'ISO 13099 (Zeta Potential)', 'ICH Q6B (Biologics)'],
    keyApplications: [
      {
        sectorAr: 'لقاحات mRNA والجسيمات الشحمية النانوية (LNP) والمستحلبات الوريدية',
        sectorEn: 'LNP / Liposome Payload Sizing & Parenteral Nano-Emulsion QC',
        icon: '🧬',
        titleAr: 'ضبط القطر المستهدف 60–100 nm ومؤشر التجانس PDI < 0.20 وثبات الشحنة السطحية',
        titleEn: 'LNP/Liposome Mean Diameter, PDI < 0.20 & Colloidal Stability |ζ| > 30 mV',
        descriptionAr:
          'يتأكد من تجانس حجم الحويصلات النانوية وعدم اندماجها أو ترسبها خلال التخزين المبرد.',
        descriptionEn:
          'Detects sub-visible vesicle coalescence and validates surface electrostatic barrier potential.',
        standardCode: 'USP <432> / ISO 22412',
      },
      {
        sectorAr: 'مراقبة المستحضرات البيولوجية والأجسام المضادة (mAb Aggregation & Thermal Ramp)',
        sectorEn: 'Monoclonal Antibody Monomer Purity & Thermal Aggregation Onset (T_agg)',
        icon: '💉',
        titleAr: 'الكشف المبكر عن تكتل البروتينات والديمرات وحرارة التمسخ دون استهلاك سوى 12 µL',
        titleEn: 'Trace 12 µL Biologic Dimer/Aggregate Detection & Peltier Thermal Stability Ramp',
        descriptionAr:
          'يكشف تشكل 0.1% تكتلات عالية الوزن الجزيئي قبل أن تتسبب في تفاعلات مناعية للمريض.',
        descriptionEn:
          'Sensitivity scales as d⁶, flagging trace protein oligomerization before visible haze appears.',
        standardCode: 'ICH Q6B / USP <432>',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'مجال الحجم والشحنة', labelEn: 'Size & Zeta Dynamic Range', valueAr: 'قطر 0.3 nm – 10 µm | جهد زيتا -200 إلى +200 mV', valueEn: '0.3 nm–10 µm | ±200 mV Zeta' },
      { labelAr: 'البصريات ومستشعر الفوتون', labelEn: '173° NIBS + APD Optics', valueAr: 'ليزر He-Ne 633 nm بزاوية ارتداد غير غازية 173° لتجنب التشتت المتعدد', valueEn: '633 nm Laser @ 173° NIBS APD' },
      { labelAr: 'حجم العينة والخلية الحرارية', labelEn: 'Micro-Cuvette & Peltier Bay', valueAr: 'حتى 12 µL فقط في كيوفيت كوارتز مع تسخين/تبريد 0.0 – 90.0 °C', valueEn: '12 µL Min Vol | 0–90 °C Peltier' },
      { labelAr: 'تجنب تلف البروتين كهربائياً', labelEn: 'M3-PALS Field Reversal', valueAr: 'عكس حقل كهربائي سريع/بطيء يمنع تحلل وتمسخ البروتينات على القطب', valueEn: 'Fast/Slow M3-PALS Protection' },
    ],
  },

  generic_filter_integrity_tester: {
    preciseDefinitionAr:
      'جهاز فحص سلامة الفلاتر المعقمة 0.22 µm (Automated Filter Integrity Tester — PUPSIT) هو وحدة ستينلس نظيفة في الغرفة البيضاء (MB-ROOM-12, +45 Pa) تتحقق بشكل غير متلف من سلامة أغشية الترشيح المعقم قبل وبعد الاستخدام وفق متطلبات الملحق الأوروبي EU GMP Annex 1 وتقرير PDA TR 26.',
    preciseDefinitionEn:
      'Cleanroom 316L automated Sterilizing Filter Integrity Tester inside MB-ROOM-12 (+45 Pa White Zone) executing automated Bubble Point, Forward Diffusion mass-flow, and hydrophobic Water Intrusion Testing (WIT) per EU GMP Annex 1 PUPSIT and PDA Technical Report 26.',
    physicochemicalPrincipleAr:
      'يُشبع غشاء الفلتر بماء الحقن WFI ثم يُضغط بغاز خالٍ من الزيوت لقياس تدفق الغاز المذاب المنتشر عبر مسام الماء (Diffusion < حد المصنع) عند 80% من نقطة الفقاعة، ثم يُرفع الضغط تدريجياً حتى يتجاوز قوة الشد السطحي لأكبر مسام الغشاء وفق قانون يونغ-لابلاس (d_p = 4·γ·cosθ / P_bp) لرصد نقطة الفقاعة.',
    physicochemicalPrincipleEn:
      'Wetting a 0.22 µm hydrophilic membrane traps liquid inside capillary pores; at 80% of rated Bubble Point a thermal mass-flow transducer measures diffusive gas flux (mL/min), and ramping further detects bulk convective air breakthrough governed by Young-Laplace pore diameter d_p = 4·γ·cosθ / P_bp.',
    governingStandards: ['EU GMP Annex 1 (PUPSIT)', 'PDA Technical Report No. 26', 'ASTM F316', '21 CFR Part 11'],
    keyApplications: [
      {
        sectorAr: 'التعقيم بالترشيح للأمبولات، قطرات العيون والمحاليل الوريدية (PUPSIT)',
        sectorEn: 'Pre-Use Post-Sterilization Integrity Testing (PUPSIT) of Sterile Parenterals',
        icon: '🛡️',
        titleAr: 'ضمان خلو الفلتر 0.22 µm من أي ثقب مجهري قبل تصفية التشغيلة الدوائية وبعدها',
        titleEn: 'Non-Destructive Pre-/Post-Filtration Bubble Point & Diffusion Release',
        descriptionAr:
          'يتحقق من استمرارية حجز بكتيريا Brevundimonas diminuta دون التضحية بعقيمة الخط أو المنتج.',
        descriptionEn:
          'Validates 10⁷ cfu/cm² bacterial retention capability pre- and post-use with tamper-proof batch ticket.',
        standardCode: 'EU GMP Annex 1 / PDA TR 26',
      },
      {
        sectorAr: 'فحص فلاتر التهوية الكارهة للماء PTFE وأكياس التصنيع الحيوي أحادية الاستخدام',
        sectorEn: 'Hydrophobic PTFE Vent Filter WIT & Single-Use Bioprocess Integrity',
        icon: '💧',
        titleAr: 'إجراء اختبار تسرب الماء WIT بدون كحول لفلاتر تنفيس خزانات WFI والمفاعلات',
        titleEn: 'Solvent-Free Water Intrusion Testing (WIT < 0.3 mL/min) for Hydrophobic Cartridges',
        descriptionAr:
          'يحمي خط التصنيع من تلوث الكحول عبر استبداله بالماء النقي تحت ضغط مقاس بدقة الميكروليتر.',
        descriptionEn:
          'Replaces IPA wetting with clean WFI pressure decay detecting pinhole defects inside hydrophobic vent pleats.',
        standardCode: 'PDA TR 26 / ASTM F316',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الاختبارات المدمجة', labelEn: '3-Mode Integrity Suite', valueAr: 'نقطة الفقاعة (BP)، الانتشار الأمامي (DF)، وتسرب الماء (WIT)', valueEn: 'Bubble Point, Diffusion & WIT' },
      { labelAr: 'نطاق الضغط ودقة التدفق', labelEn: 'Pressure & Mass-Flow', valueAr: 'ضغط 0.1 – 8.0 bar | دقة انتشار ±0.05 mL/min مع تتبع بارومتري', valueEn: '0.1–8.0 bar | ±0.05 mL/min' },
      { labelAr: 'البنية المعقمة للغرفة البيضاء', labelEn: 'VHP-Proof IP65 Housing', valueAr: 'هيكل فولاذ 316L مائل مقاوم للـ VHP والكحول بدون مراوح تبريد', valueEn: 'IP65 SS316L Fanless Cleanroom' },
      { labelAr: 'التوثيق والأتمتة', labelEn: '21 CFR Part 11 & RFID', valueAr: 'تسجيل منحنى P(t) وطباعة شهادة رقمية وقارئ فلاتر تلقائي', valueEn: '21 CFR Part 11 Audit Trail' },
    ],
  },

  generic_vhp_biodecontamination_unit: {
    preciseDefinitionAr:
      'وحدة التعقيم البيولوجي ببخار فوق أكسيد الهيدروجين (VHP Bio-Decontamination Generator) هي محطة متنقلة من الفولاذ الطبي 316L داخل المنطقة البيضاء (MB-ROOM-12, +45 Pa) تنفذ تعقيماً غازياً جافاً بدرجة 6-log لعوازل فحص العقامة وصناديق التمرير والغرف النظيفة وفق USP <1229.11> و ISO 13408-6.',
    preciseDefinitionEn:
      'Mobile Grade-A cleanroom 316L Vaporized Hydrogen Peroxide (VHP) dry-gas bio-decontamination generator inside MB-ROOM-12 (+45 Pa White Zone) executing validated 6-log sporicidal sterilization cycles inside sterility isolators, pass-through chambers, and cleanrooms per USP <1229.11> and ISO 13408-6.',
    physicochemicalPrincipleAr:
      'يمرر المنفاخ الهواء عبر عجلة تجفيف سيليكا لخفض الرطوبة تحت 20% RH، ثم يضخ محلول 35% H₂O₂ النقي على مبخر وميضي عند 125 °C لإنتاج بخار جاف متجانس دون تكثف يحافظ على تركيز 350–500 ppm لتحقيق جرعة قتل بوغية Ct ≥ 4500 ppm·min، وبعدها يوجه الغاز إلى المحول الحفزي البلاتيني لتحويل كل المتبقي إلى ماء وأكسجين (< 1.0 ppm).',
    physicochemicalPrincipleEn:
      'Internal desiccant wheel drops enclosure RH below 20% prior to peristaltic injection of 35% w/w H₂O₂ onto a 125 °C flash vaporizer; sub-dewpoint dry H₂O₂ vapor (250–600 ppm) delivers a cumulative sporicidal dose Ct ≥ 4500 ppm·min before dual Pt/MnO₂ catalytic scrubbers cleave residual vapor to H₂O and O₂ (< 1.0 ppm).',
    governingStandards: ['USP <1229.11>', 'ISO 13408-6 (Isolators)', 'EU GMP Annex 1', 'OSHA 1.0 ppm TWA'],
    keyApplications: [
      {
        sectorAr: 'تعقيم عوازل فحص العقامة Sterility Isolators في المخابر البيضاء (+45 Pa)',
        sectorEn: 'Automated Sterility Testing Isolator & RABS Bio-Decontamination Cycles',
        icon: '🧼',
        titleAr: 'القضاء على أبواغ Geobacillus stearothermophilus بمقدار 6-log دون إتلاف الأجهزة',
        titleEn: '6-Log Geobacillus Sporicidal Kill with Zero Electronic Corrosion Condensation',
        descriptionAr:
          'يتيح وضع مضخة Steritest وقوارير الحقن داخل عازل معقم تماماً مما يزيل مخاطر التلوث البشري الكاذب في USP <71>.',
        descriptionEn:
          'Establishes reproducible 10⁻⁶ SAL inside gloved isolators before USP <71> sterility filtration runs.',
        standardCode: 'USP <1229.11> / Annex 1',
      },
      {
        sectorAr: 'التطهير الحجمي للغرف النظيفة وغرف العمليات وصناديق التمرير Pass-Boxes',
        sectorEn: 'Cleanroom Suite, Airlock Pass-Box & BSL-3 Room Fumigation Replacement',
        icon: '💨',
        titleAr: 'بديل آمن وخالٍ من المتبقيات المسرطنة للفورمالين مع تفكيك حفزي تام إلى ماء وأكسجين',
        titleEn: 'Zero-Residue Green Formalin Replacement Aerating Below 1.0 ppm Safe Entry',
        descriptionAr:
          'ينهي الدورة بسرعة وبأمان بيئي تام دون ترك أي طبقة سامة على الأسطح الفولاذية أو الزجاجية.',
        descriptionEn:
          'Catalytic breakdown restores < 1.0 ppm human safety without wiping toxic aldehyde residues.',
        standardCode: 'ISO 13408-6 / OSHA',
      },
    ],
    operationalCapabilities: [
      { labelAr: 'الفعالية البيولوجية', labelEn: 'Sporicidal Efficacy', valueAr: 'خفض مؤكد ≥ 6-log لمؤشرات Geobacillus stearothermophilus 10⁶', valueEn: '≥ 6-Log Sporicidal Kill (Ct ≥ 4500)' },
      { labelAr: 'التحكم الدقيق بالبخار', labelEn: 'Flash Vaporizer & Weight Loop', valueAr: 'مبخر 125 °C + مجفف سيليكا (< 20% RH) + موازين مراقبة ضخ H₂O₂', valueEn: '125 °C Dry Vapor + Gravimetric Feed' },
      { labelAr: 'سعة التعقيم والتهوية', labelEn: 'Volume & Catalytic Scrubber', valueAr: 'يغطي عوازل وغرف حتى 300 m³ مع محفز بلاتيني يهبط إلى < 1.0 ppm', valueEn: 'Up to 300 m³ | < 1.0 ppm Aeration' },
      { labelAr: 'التوافق الهندسي', labelEn: 'GMP Cleanroom Integration', valueAr: 'وصلات Tri-Clamp 50 mm، حساس ppm فوري، وتقارير SCADA / 21 CFR Part 11', valueEn: 'SS316L Tri-Clamp & 21 CFR Part 11' },
    ],
  },
};

