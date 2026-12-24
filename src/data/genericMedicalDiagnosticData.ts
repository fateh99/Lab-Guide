import { Instrument } from '../types/models';

/**
 * ============================================================================
 * MEDICAL & CLINICAL DIAGNOSTIC INSTRUMENTS (MD-ROOM-02 .. MD-ROOM-05)
 * 1. Automated 5-Part Diff CBC Hematology Analyzer (generic_cbc_hematology)
 * 2. Automated Coagulation Analyzer PT/aPTT/INR (generic_coagulation_analyzer)
 * 3. Automated Photometric Clinical Chemistry Analyzer (generic_clinical_chemistry)
 * 4. CLIA / ELISA Chemiluminescence Immunoassay Analyzer (generic_clia_elisa_analyzer)
 * 5. Arterial Blood Gas & Electrolyte ISE Analyzer (generic_abg_ise_analyzer)
 * 6. Automated Magnetic-Bead DNA/RNA Extraction System (generic_dna_rna_extractor)
 * 7. Real-Time Quantitative PCR (qPCR) Thermal Cycler (generic_qpcr_cycler)
 * ============================================================================
 */

export const GENERIC_CBC_HEMATOLOGY_DATA: Instrument = {
  id: 'generic_cbc_hematology',
  nameEn: 'Automated 5-Part Diff CBC Hematology Analyzer',
  nameAr: 'محلل أمراض الدم الآلي الخماسي (5-Part Diff CBC Hematology Analyzer)',
  techniqueEn: 'Coulter Electrical Impedance, Cyanide-Free SLS Hemoglobin & Laser Flow Cytometry',
  techniqueAr: 'المعاوقة الكهربائية (كولتر) وقياس الهيموغلوبين الطيفي والتدفق الخلوي الليزري خماسي التفريق',
  taglineEn: 'Complete Blood Count (RBC, WBC 5-Diff, PLT, Hb, MCV) at 80–100 Samples/Hour per CLSI H20-A2 & ICSH',
  taglineAr: 'تعداد الدم الكامل وتفريق كريات الدم البيضاء إلى 5 مجموعات بسرعة 80–100 عينة/ساعة وفق معايير CLSI و ICSH',
  descriptionEn:
    'The Automated 5-Part Differential Complete Blood Count (CBC) Hematology Analyzer integrates hydrodynamic-focused Coulter electrical impedance sensing for RBC and Platelet sizing/counting, cyanide-free Sodium Lauryl Sulfate (SLS) spectrophotometry at 555 nm for Hemoglobin, and semiconductor laser flow cytometry (Forward Scatter for cell size, Side Scatter for nuclear lobularity/granularity, and fluorescence/RF conductivity) to classify Neutrophils, Lymphocytes, Monocytes, Eosinophils, and Basophils. Dual-level automated sample mixing, cap-piercing closed-tube aspiration, and histogram/scattergram flagging detect blasts, immature granulocytes, and platelet clumps in <45 seconds per EDTA blood tube.',
  descriptionAr:
    'جهاز تحليل الدم الشامل وتفريق الكريات البيضاء الخماسي (5-Part Diff CBC) الذي يدمج ثلاث تقنيات فيزيائية متكاملة في منصة واحدة عالية السرعة: (1) تقنية المعاوقة الكهربائية لكولتر (Coulter Impedance) الموجهة هيدروديناميكياً لعد كريات الدم الحمراء والصفائح ورسم منحنيات حجمها؛ (2) القياس الطيفي الخالي من السيانيد (SLS-Hemoglobin) عند 555 نانومتر لقياس الهيموغلوبين بدقة؛ (3) التدفق الخلوي بالليزر (Laser Flow Cytometry) الذي يحلل التشتت الأمامي والجانبي للضوء لتفريق الكريات البيضاء الخمس (العدلات، اللمفاويات، الوحيدات، الحمضات، القعدات) ورصد الخلايا غير الناضجة والصفائح المتكتلة في أقل من 45 ثانية لكل أنبوب EDTA.',
  workflowStepsEn: [
    'Closed-Tube Rack Mixing & Barcode Scan: Load K₂EDTA lavender-top blood tubes into autoloader rack; gentle 360° rocker inversion homogenizes settled erythrocytes without hemolysis',
    'Cap-Piercing Aspiration & Ceramic Shear Splitting: Titanium needle punctures rubber stopper, aspirating ~20 µL whole blood and dividing precise sub-aliquots via ceramic rotary valve',
    'RBC/PLT Hydrodynamic Impedance Counting: Isotonic diluent streams single-file blood cells through a 50–80 µm ruby aperture; voltage pulses yield count and MCV/MPV histograms',
    'SLS Hemoglobin & WBC Laser Flow Cytometry: Lyse reagent clears RBC stroma and preserves WBCs; 633 nm semiconductor laser resolves 5 WBC subpopulations on 3D DIFF scattergrams',
    'ICSH QC & LIS Delta Check Validation: Review Westgard 3-level control rules and verify histogram/scattergram flags prior to automated LIS patient reporting',
  ],
  workflowStepsAr: [
    'المزج اللطيف ومسح الباركود: تحميل أنابيب الدم K₂EDTA البنفسجية في الحامل الآلي حيث تُقلب بلطف لضمان تجانس الكريات دون انحلال دموي',
    'الثقب الآلي وتقسيم العينة بصمام السيراميك: تخترق إبرة التيتانيوم الغطاء المطاطي وتسحب 20 ميكرولتر وتقسمها بدقة فائقة عبر صمام سيراميكي إلى قنوات الفحص',
    'عد الكريات الحمراء والصفائح بالمعاوقة: تمر الخلايا فرادى عبر فتحة ياقوتية دقيقة (50–80 ميكرون) فيحدث كل عبور نبضة كهربائية يتناسب ارتفاعها مع حجم الخلية',
    'القياس الطيفي للهيموغلوبين والتدفق الخلوي الليزري: يقيس كاشف 555 nm الهيموغلوبين بطريقة SLS، فيما تصنف حزمة الليزر الكريات البيضاء الخمس وتظهرها في مخطط تشتت ثلاثي الأبعاد',
    'ضبط الجودة وتدقيق الإنذارات (Flags): مطابقة محاليل الضبط الثلاثية (Low/Normal/High) وفحص تنبيهات الخلايا الشاذة قبل الترحيل التلقائي لنظام المختبر LIS',
  ],
  components: [
    {
      id: 'cbc_cap_piercing_sampler',
      nameEn: 'Closed-Tube Cap-Piercing Autosampler & Ceramic Shear Valve',
      nameAr: 'وحدة سحب العينات المغلقة (Cap-Piercing) وصمام التقسيم السيراميكي',
      subtitleEn: 'Biosafe automatic EDTA tube mixing, barcode reading & zero-aerosol sampling',
      subtitleAr: 'سحب آمن من الأنابيب المغلقة عبر إبرة تيتانيوم وصمام سيراميكي دقيق لمنع الرذاذ الحيوي',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Automated 50-tube rack loader featuring motorized inversion mixer, laser barcode scanner, hardened hollow titanium septum-piercing needle with external wash collar, and mirror-lapped alumina ceramic shear valve allocating exact µL aliquots.',
      descriptionAr:
        'مُحمّل آلي لـ 50 أنبوباً مع خلاط تقليب لطيف وقارئ باركود وإبرة تيتانيوم مقواة تثقب الأغطية المطاطية مع غسيل خارجي ذاتي وصمام سيراميكي فائق الإحكام لتوزيع الحجوم الميكروليترية.',
      informationSections: [
        {
          id: 'biosafety',
          titleEn: 'Aerosol Containment & Zero Carryover',
          titleAr: 'الاحتواء الحيوي ومنع التلوث المتبادل',
          contentEn:
            'Internal/external needle rinsing with isotonic rinse + hypochlorite wash ensures <0.5% specimen-to-specimen carryover even after extreme leukocytosis (>200×10⁹/L).',
          contentAr:
            'غسيل داخلي وخارجي للإبرة بعد كل سحب يمنع انتقال الخلايا بين العينات (< 0.5%) حتى بعد عينات ابيضاض الدم الشديد.',
        },
      ],
      specifications: [
        { keyEn: 'Sample Volume', keyAr: 'حجم الدم المسحوب', valueEn: '18 – 25 µL whole blood (Closed/Open mode)', valueAr: '18 – 25 ميكرولتر دم كامل' },
        { keyEn: 'Throughput', keyAr: 'سرعة الإنجاز', valueEn: '80 – 100 CBC+Diff samples/hour', valueAr: '80 إلى 100 عينة/ساعة' },
      ],
    },
    {
      id: 'cbc_ruby_impedance_bath',
      nameEn: 'Hydrodynamic-Focused Ruby Aperture Impedance Transducer',
      nameAr: 'غرفة المعاوقة الكهربائية ذات الفتحة الياقوتية والتوجيه الهيدروديناميكي',
      subtitleEn: 'Sheath-flow single-file cell passage eliminating coincidence & edge pulses',
      subtitleAr: 'ممر هيدروديناميكي يمرر الخلايا خليةً خلية عبر فتحة ياقوتية (50 µm) لتحديد الحجم والعدد',
      roleType: 'core',
      visualKey: 'cell',
      descriptionEn:
        'Synthetic sapphire/ruby micro-aperture (50 µm PLT / 70 µm RBC) surrounded by coaxial sheath-fluid jet centering erythrocytes through the electric sensing zone, generating clean bell-shaped impedance pulses proportional to cell volume.',
      descriptionAr:
        'فتحة ياقوتية صناعية مجهرية (50 ميكرون للصفائح، 70 ميكرون للكريات الحمراء) محاطة بتيار سائل مغلف يجبر كل خلية على المرور من مركز المجال الكهربائي لتوليد نبضات دقيقة الحجم.',
      informationSections: [
        {
          id: 'principle',
          titleEn: 'Coulter Pulse Height Physics',
          titleAr: 'فيزياء نبضة كولتر الكهربائية',
          contentEn:
            'Blood cells are non-conductive insulators displacing conductive saline; ΔV = I · ΔR is directly proportional to displaced cell volume (fL), computing MCV, RDW, and MPV simultaneously.',
          contentAr:
            'بما أن الخلية عازلة كهربائياً مقارنة بالمحلول الملحي، فإن كل عبور يرفع المقاومة بمقدار يتناسب طردياً مع حجم الخلية بالفيمتولتر (fL).',
        },
      ],
      specifications: [
        { keyEn: 'Aperture Diameter', keyAr: 'قطر الفتحة الياقوتية', valueEn: '50 µm (PLT/RBC) & 100 µm (WBC)', valueAr: '50 ميكرون و 100 ميكرون' },
      ],
    },
    {
      id: 'cbc_laser_flow_cell',
      nameEn: 'Quartz Flow Cytometry Sheath Cell & 633 nm Laser Bench',
      nameAr: 'خلية التدفق الخلوي الكوارتزية ووحدة الليزر (633 nm Laser Flow Cytometry)',
      subtitleEn: 'Multi-angle optical scatter (FSC/SSC/FL) resolving 5 WBC populations',
      subtitleAr: 'تحليل التشتت الأمامي والجانبي بالليزر لفصل وتصنيف كريات الدم البيضاء الخمس بدقة',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Precision optical quartz cuvette focuses a laminar core of stained/lysed leukocytes across a 633 nm semiconductor diode laser; photodiodes record Forward Scatter (cell size), Side Scatter (nuclear complexity/granules), and fluorescence signals.',
      descriptionAr:
        'خلية كوارتز بصرية توجه تيار الكريات البيضاء المعالجة وسط شعاع ليزر أحمر (633 nm)؛ تقيس الكواشف التشتت الأمامي (حجم الخلية) والتشتت الجانبي (تعقيد النواة والحبيبات السيتوبلازمية) لرسم المخطط التفريقي الخماسي.',
      informationSections: [
        {
          id: 'diff',
          titleEn: '5-Part Leukocyte Separation Map',
          titleAr: 'فصل المجموعات البيضاء الخمس',
          contentEn:
            'Lymphocytes show low FSC/low SSC; Monocytes high FSC/medium SSC; Neutrophils medium-high SSC; Eosinophils extreme polarized SSC due to eosinophilic granules.',
          contentAr:
            'تتميز اللمفاويات بانخفاض التشتتين، والوحيدات بكبر حجمها، والعدلات بحبيباتها الكثيفة، بينما تتفرد الحمضات بتشتت جانبي مستقطب حاد.',
        },
      ],
      specifications: [
        { keyEn: 'Laser Wavelength', keyAr: 'طول موجة الليزر', valueEn: '633 nm / 488 nm solid-state diode', valueAr: '633 نانومتر (أو 488 nm) صلب' },
      ],
    },
    {
      id: 'cbc_sls_hb_photometer',
      nameEn: 'Cyanide-Free SLS-Hemoglobin LED Photometer (555 nm)',
      nameAr: 'مقياس الهيموغلوبين الطيفي الخالي من السيانيد (555 nm SLS-Hb Photometer)',
      subtitleEn: 'Eco-safe SLS-hemoglobin complex absorbance measuring total Hb per Beer-Lambert law',
      subtitleAr: 'قياس امتصاص معقد SLS-هيموغلوبين الآمن بيئياً عند 555 نانومتر',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Replaces toxic potassium cyanide methods with biodegradable Sodium Lauryl Sulfate (SLS) reagent that rapidly lyses RBCs and oxidizes hemoglobin iron into stable SLS-hemoglobin quantified inside an optical bath at 555 nm (compared with 540 nm in classic HiCN methods).',
      descriptionAr:
        'يستبدل طريقة سيانيد البوتاسيوم السامة بكاشف SLS الآمن الذي يحلل الكريات الحمراء ويحول الهيموغلوبين خلال ثوانٍ إلى معقد مستقر يقاس امتصاصه الضوئي عند 555 نانومتر (مقارنةً بـ 540 نانومتر في طريقة HiCN الكلاسيكية).',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Green Clinical Laboratory Chemistry',
          titleAr: 'السلامة البيئية والمخبرية',
          contentEn:
            'Eliminating cyanide waste lowers biohazard treatment burden while avoiding interference from high leukocyte counts (>100×10⁹/L) or lipemia.',
          contentAr:
            'إلغاء السيانيد يزيل خطورة المخلفات السامة مع الحفاظ على سرعة التفاعل وعدم تأثره بارتفاع الكريات البيضاء.',
        },
      ],
      specifications: [
        { keyEn: 'Hb Linearity', keyAr: 'خطية قياس الهيموغلوبين', valueEn: '0.1 – 25.0 g/dL (CV < 1.0%)', valueAr: '0.1 – 25.0 غ/ديسيلتر' },
      ],
    },
    {
      id: 'cbc_pneumatic_fluidics_ui',
      nameEn: 'Vacuum-Pressure Pneumatic Manifold & Diagnostic Scattergram UI',
      nameAr: 'وحدة الضخ النيوماتيكية وواجهة عرض مخططات التشتت والإنذارات',
      subtitleEn: 'Regulated syringe/diaphragm fluidics with ICSH Westgard QC dashboard',
      subtitleAr: 'نظام مضخات هوائية ومحقن قياس دقيق مع شاشة تحليل المنحنيات وضبط الجودة',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Precision stepper-driven glass syringes and regulated air-vacuum pumps maintain exact flow velocities, paired with touchscreen software plotting live RBC/PLT histograms, 5-diff WBC scattergrams, and automatic morphology flags.',
      descriptionAr:
        'محاقن زجاجية دقيقة ومضخات ضغط وتفريغ منتظمة تحافظ على تدفق الصفائح الموائعي، مقترنة بشاشة ذكية تعرض مدرجات التوزيع الحجمي للخلايا وتنبيهات علم أمراض الدم.',
      informationSections: [
        {
          id: 'flags',
          titleEn: 'Clinical Morphology Flagging',
          titleAr: 'إنذارات الاضطرابات الخلوية',
          contentEn:
            'Automatically flags suspected Blasts, Left Shift, Atypical Lymphocytes, Nucleated RBCs (NRBC), or Platelet Clumps for manual peripheral blood smear review.',
          contentAr:
            'ينبه المحلل آلياً لوجود أرومات دموية أو انزياح لليسار أو تكتل صفائح لتوجيه الفني إلى فحص اللطاخة المجهرية.',
        },
      ],
      specifications: [
        { keyEn: 'Parameters Reported', keyAr: 'المعايير المقاسة', valueEn: '28+ CBC, 5-Diff & Research Parameters', valueAr: 'أكثر من 28 معياراً دموياً' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_cbc_sampler', x: 0.22, y: 0.50, componentId: 'cbc_cap_piercing_sampler', labelEn: 'Cap-Piercing Loader', labelAr: 'ساحب الأنابيب المغلق', roleType: 'core' },
    { id: 'hs_cbc_imp', x: 0.46, y: 0.62, componentId: 'cbc_ruby_impedance_bath', labelEn: 'Ruby Impedance Bath', labelAr: 'حجرة المعاوقة الياقوتية', roleType: 'core' },
    { id: 'hs_cbc_flow', x: 0.56, y: 0.34, componentId: 'cbc_laser_flow_cell', labelEn: '633 nm Flow Cell', labelAr: 'خلية التدفق الليزري', roleType: 'core' },
    { id: 'hs_cbc_hb', x: 0.72, y: 0.55, componentId: 'cbc_sls_hb_photometer', labelEn: '555 nm SLS-Hb Cell', labelAr: 'مقياس الهيموغلوبين', roleType: 'core' },
    { id: 'hs_cbc_ui', x: 0.80, y: 0.28, componentId: 'cbc_pneumatic_fluidics_ui', labelEn: 'Scattergram & Fluidics', labelAr: 'وحدة التحكم والمخططات', roleType: 'core' },
  ],
};

export const GENERIC_COAGULATION_ANALYZER_DATA: Instrument = {
  id: 'generic_coagulation_analyzer',
  nameEn: 'Automated Optical & Mechanical Coagulation Analyzer (PT/aPTT/INR/D-Dimer)',
  nameAr: 'محلل تخثر الدم الآلي (Automated Coagulation Analyzer - PT / aPTT / INR / D-Dimer)',
  techniqueEn: 'Multi-Wavelength Optical Turbidimetry (660 nm) & Electromechanical Viscosity Clot Detection',
  techniqueAr: 'القياس الضوئي العكري لتكوين الجلطة (660 nm) والكشف اللزوجي الكهروميكانيكي المقاوم لعكارة البلازما',
  taglineEn: 'Pre-Warmed 37.0 °C Plasma Clotting Time, Chromogenic Antithrombin & Immunoturbidimetric D-Dimer per CLSI H47-A2',
  taglineAr: 'قياس أزمنة التخثر (PT, INR, aPTT, Fibrinogen) والـ D-Dimer عند 37.0 °C بمقاومة اليرقان والانحلال وفق CLSI H47-A2',
  descriptionEn:
    'Random-access clinical hemostasis analyzer performing screening coagulation assays (Prothrombin Time PT/INR, Activated Partial Thromboplastin Time aPTT, Thrombin Time TT, Clauss Fibrinogen) alongside chromogenic (405 nm) and latex immunoturbidimetric assays (D-Dimer, vWF). Citrated plasma (3.2% sodium citrate) and liquid thromboplastin/CaCl₂ reagents are pre-incubated strictly to 37.0 ± 0.1 °C inside thermostatted cuvette tracks. High-intensity 660 nm red LED beams track the sigmoidal increase in optical density as soluble fibrinogen polymerizes into an insoluble fibrin meshwork—avoiding bilirubin, hemoglobin, and lipid spectral overlap—while optional steel-ball electromechanical viscosity sensors lock exact clot endpoints even in grossly lipemic plasma.',
  descriptionAr:
    'محلل تخثر وإرقاء دموي آلي بالكامل يُجري فحوصات التخثر الروتينية (زمن البروثرومبين PT/INR، الزمن الجزئي للثرمبوبلاستين المنشط aPTT، الفيبرينوجين بطرق Clauss) والفحوصات اللونية واللاتكس-مناعية مثل D-Dimer. يعتمد الجهاز على حضن البلازما المعالجة بسيترات الصوديوم 3.2% مع الكواشف بدقة حرارية صارمة عند 37.0 ± 0.1 °C؛ حيث ترصد حزمة LED حمراء بطول موجة 660 نانومتر المنحنى السيني (Sigmoidal Curve) لتغير النفاذية الضوئية لحظة تحول الفيبرينوجين الذائب إلى شبكة فايبرين صلبة، مما يتجنب تداخل البيليروبين والهيموغلوبين والدهون في العينة.',
  workflowStepsEn: [
    '3.2% Citrated Plasma Centrifugation: Spin blue-top tubes 15 min at 1500×g to obtain platelet-poor plasma (<10,000 PLT/µL) and verify exact 9:1 blood-to-citrate fill mark',
    '37.0 °C Pre-Warming & Cooled Reagent Carousel: Pipette 50–100 µL plasma into optical reaction cuvette; hold at 37.0 ± 0.1 °C for 60–180 s while reagents rest cooled at 8–15 °C',
    'High-Velocity Trigger Dispensing: Heated reagent probe injects pre-warmed thromboplastin or CaCl₂ trigger forcefully to mix instantly without mechanical stirrer contamination',
    'Real-Time Optical 660 nm Clot Curve Acquisition: Record turbidity OD every 0.1 s; algorithm locates 50% amplitude or maximum d²OD/dt² acceleration point as exact clotting time (s)',
    'INR & Factor % Calculation: Convert PT seconds into ISI-corrected International Normalized Ratio INR = (PT_patient / MNPT)^ISI and apply Westgard QC verification',
  ],
  workflowStepsAr: [
    'فصل البلازما الفقيرة بالصفائح: تثفيل أنابيب السيترات الزرقاء (3.2%) عند 1500g لمدة 15 دقيقة مع التأكد من اكتمال علامة السحب 9:1',
    'الحضن الدقيق عند 37.0 °C وتبريد الكواشف: سحب 50–100 ميكرولتر بلازما داخل كيوفيت التفاعل وحضنها عند 37.0 ± 0.1 °C بينما تبقى الكواشف مبردة عند 8–15 °C',
    'حقن المحفز المسخّن بسرعة عالية: يحقن المسبار الحراري كاشف الثرمبوبلاستين أو كلوريد الكالسيوم بدفق محسوب ليحقق خلطاً فورياً دون خلاط ملوث',
    'رسم منحنى التخثر الضوئي عند 660 nm: تسجيل العكارة كل 0.1 ثانية وتحديد نقطة انقلاب المشتق الثاني للمنحنى السيني كزمن للتخثر بالثانية',
    'حساب النسبة المعيارية INR والتدقيق: تحويل PT عبر المعامل الدولي ISI ورفع النتائج المعتمدة بعد مرور عينات الضبط الجودي إلى نظام LIS',
  ],
  components: [
    {
      id: 'coag_preheated_probe',
      nameEn: 'Thermostatted Reagent Pipetting Arm (37 °C Pre-Heat)',
      nameAr: 'ذراع السحب والحقن المزوّد بمسخن فوري للكواشف (37 °C Pre-Heated Probe)',
      subtitleEn: 'Liquid-level sensing stainless probe pre-warming trigger reagents in-tip',
      subtitleAr: 'إبرة سحب متطورة تتحسس مستوى السائل وتسخن الكاشف البارد إلى 37 °C لحظة الحقن',
      roleType: 'core',
      visualKey: 'injector',
      descriptionEn:
        'Capacitance liquid-level sensing PTFE-coated probe fitted with an inline 37.0 °C ceramic heating coil warms refrigerated thromboplastin/CaCl₂ instantaneously during dispensing so reaction cuvettes never suffer thermal shock.',
      descriptionAr:
        'مسبار سحب مطلي بالتيفلون مزود بحساس مستوى السائل السعوي وملف تسخين سيراميكي يرفع حرارة الكاشف المبرد فوراً إلى 37.0 °C لحظة ضخه في الكيوفيت لمنع الصدمة الحرارية للإنزيمات.',
      informationSections: [
        {
          id: 'kinetics',
          titleEn: 'Enzymatic Cascade Temperature Sensitivity',
          titleAr: 'حساسية شلال التخثر للحرارة',
          contentEn:
            'Factor IIa/Xa serine proteases lose ~5% activity per 1 °C drop; in-probe pre-heating preserves ±0.1 °C reaction stability.',
          contentAr:
            'تتأثر إنزيمات شلال التخثر بانخفاض الحرارة بشدة (تباطؤ ~5% لكل درجة مئوية)، لذا يعد التسخين الفوري في الإبرة أساسياً لدقة PT/aPTT.',
        },
      ],
      specifications: [
        { keyEn: 'Dispense Precision', keyAr: 'دقة السحب والضخ', valueEn: 'CV < 1.0% (50–200 µL)', valueAr: 'معامل تغير < 1.0% (50–200 ميكرولتر)' },
      ],
    },
    {
      id: 'coag_cooled_reagent_tray',
      nameEn: 'Peltier-Cooled Reagent Rotor & Magnetic Stirring Positions',
      nameAr: 'صينية الكواشف المبردة (8–15 °C) مع مواقع تقليب مغناطيسية',
      subtitleEn: 'Prevents particulate kaolin/silica aPTT activator settling and reagent decay',
      subtitleAr: 'تحافظ على ثباتية الكواشف البيولوجية مع خلاط مغناطيسي مستمر للمنشطات غير الذائبة',
      roleType: 'core',
      visualKey: 'cooler',
      descriptionEn:
        'Insulated Peltier-cooled carousel maintains open-vial thromboplastin and thrombin reagents at 8–15 °C for up to 7 days stability while magnetic stirrers keep micronized silica/ellagic acid aPTT activators uniformly suspended.',
      descriptionAr:
        'قرص كواشف معزول مبرد بتقنية بيلتيير يحافظ على حيوية الثرمبوبلاستين والثرومبين عند 8–15 °C لأيام، مع محركات تقليب مغناطيسية لمعلق السيليكا في كاشف aPTT.',
      informationSections: [
        {
          id: 'stability',
          titleEn: 'Reagent Suspension Uniformity',
          titleAr: 'منع ترسب منشطات التخثر',
          contentEn:
            'If particulate kaolin or rabbit brain thromboplastin settles, initial tests receive dilute activator yielding falsely prolonged clotting times.',
          contentAr:
            'ترسب جزيئات الثرمبوبلاستين يسبب تطاولاً كاذباً في زمن التخثر، وهو ما يمنعه التقليب المغناطيسي اللطيف.',
        },
      ],
      specifications: [
        { keyEn: 'Cooling Zone', keyAr: 'حرارة حفظ الكواشف', valueEn: '8 – 15 °C continuous Peltier', valueAr: '8 إلى 15 °C مستمر' },
      ],
    },
    {
      id: 'coag_37c_incubation_track',
      nameEn: '37.0 °C Solid-State Aluminum Incubation & Reaction Block',
      nameAr: 'حاضنة التفاعل الحرارية الصلبة الدقيقة (37.0 ± 0.1 °C Incubation Block)',
      subtitleEn: 'Multi-channel heated optical block ensuring physiologic coagulation kinetics',
      subtitleAr: 'قالب ألمنيوم مؤكسد دقيق الحرارة يحفظ استقرار التفاعل الإنزيمي عبر جميع القنوات',
      roleType: 'core',
      visualKey: 'heater',
      descriptionEn:
        'Black anodized aluminum reaction carousel holds disposable optical-grade polystyrene cuvettes at exact physiologic temperature (37.0 ± 0.1 °C) monitored by calibrated PT1000 feedback loops.',
      descriptionAr:
        'كتلة ألمنيوم مؤكسد باللون الأسود لمنع انعكاس الضوء الشارد، تحفظ كيوفيتات التفاعل عند 37.0 ± 0.1 °C باستمرار عبر حساسات PT1000.',
      informationSections: [
        {
          id: 'compliance',
          titleEn: 'CLSI Thermal Standard',
          titleAr: 'المعيار الحراري لتخثر الدم',
          contentEn:
            'CLSI H47-A2 requires reaction wells remain continuously inside 36.5–37.5 °C before and throughout clot formation.',
          contentAr:
            'يشترط معيار CLSI بقاء حرارة التفاعل ضمن 36.5–37.5 °C قبل إضافة الكاشف وطوال فترة الرصد.',
        },
      ],
      specifications: [
        { keyEn: 'Incubation Temp', keyAr: 'حرارة الحضن', valueEn: '37.0 ± 0.1 °C (PT1000 locked)', valueAr: '37.0 ± 0.1 °C' },
      ],
    },
    {
      id: 'coag_660nm_optical_detector',
      nameEn: '660 nm / 405 nm Dual-Wavelength Optical Clot & Chromogenic Detector',
      nameAr: 'الكاشف البصري ثنائي الطول الموجي (660 nm للتخثر / 405 nm للوني)',
      subtitleEn: 'HIL-resistant red LED fibrin turbidity + UV-Vis chromogenic pNA reading',
      subtitleAr: 'يرصد تكوّن الفايبرين عند 660 nm لتجنب البيليروبين والهيموغلوبين مع قناة لونية 405 nm',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'High-luminosity 660 nm red LED paired with silicon photodiode resolves fibrin polymer light scattering cleanly above yellow bilirubin (450 nm) and red oxyhemoglobin (540 nm) interference, while 405 nm channels quantify chromogenic AT-III and anti-Xa.',
      descriptionAr:
        'مصفوفة كواشف ضوئية تستخدم الطول الموجي الأحمر 660 nm الذي يتجاوز الامتصاص المتداخل للبيليروبين (اليرقان) والهيموغلوبين (الانحلال)، إلى جانب قناة 405 nm للفحوصات الكروموجينية الدقيقة.',
      informationSections: [
        {
          id: 'hil',
          titleEn: 'Pre-Analytical HIL Interference Check',
          titleAr: 'الكشف المسبق عن العكارة والانحلال (HIL)',
          contentEn:
            'Multi-wavelength pre-scan automatically flags Hemolysis (H), Icterus (I), and Lipemia (L) or switches low-fibrinogen clots to second-derivative kinetic detection.',
          contentAr:
            'فحص ضوئي مسبق ينبه لوجود انحلال دموي أو يرقان أو دهون عالية في البلازما قبل بدء القياس.',
        },
      ],
      specifications: [
        { keyEn: 'Optical Channels', keyAr: 'الأطوال الموجية', valueEn: '660 nm (Clot), 405 nm (Chromo), 570/800 nm (HIL)', valueAr: '660 nm و 405 nm و 570/800 nm' },
      ],
    },
    {
      id: 'coag_inr_waveform_ui',
      nameEn: 'Reaction Curve Waveform Engine & Auto-INR Calculator',
      nameAr: 'محرك تحليل منحنيات التخثر وحساب INR والضبط السريري',
      subtitleEn: 'Live sigmoidal clot reaction display detecting abnormal weak fibrin slopes',
      subtitleAr: 'عرض حي لمنحنيات التخثر لتأكيد جودة الجلطة وحساب نسبة INR تلقائياً',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Embedded diagnostic workstation records complete reaction curves (OD vs. time), verifies baseline stability, detects early clot spikes or low-ΔOD weak clots (Factor XIII / hypofibrinogenemia), and computes patient INR cleanly.',
      descriptionAr:
        'وحدة برمجية تحلل كامل المنحنى السيني للتخثر، وتتأكد من ثبات خط الأساس وسعة تغير العكارة (ΔOD) لكشف الجلطات الضعيفة أو نقص الفيبرينوجين وحساب الـ INR آلياً.',
      informationSections: [
        {
          id: 'math',
          titleEn: 'ISI & MNPT Standardization',
          titleAr: 'معايرة مؤشر الحساسية الدولي ISI',
          contentEn:
            'Lot-specific International Sensitivity Index (ISI ~1.0) normalizes local thromboplastin reagents against WHO reference preparations for safe warfarin dosing.',
          contentAr:
            'يدمج النظام معامل ISI لكل تشغيلة كاشف ومتوسط زمن البلازما الطبيعية MNPT لضمان توحيد جرعات مميعات الدم عالمياً.',
        },
      ],
      specifications: [
        { keyEn: 'Reproducibility', keyAr: 'تكرارية القياس', valueEn: 'CV ≤ 1.5% (PT) / ≤ 2.0% (aPTT)', valueAr: 'معامل تغير ≤ 1.5% لـ PT' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_coag_probe', x: 0.34, y: 0.34, componentId: 'coag_preheated_probe', labelEn: '37°C Pre-Heat Probe', labelAr: 'إبرة السحب الحرارية', roleType: 'core' },
    { id: 'hs_coag_reag', x: 0.24, y: 0.65, componentId: 'coag_cooled_reagent_tray', labelEn: 'Cooled Reagent Rotor', labelAr: 'قرص الكواشف المبرد', roleType: 'core' },
    { id: 'hs_coag_block', x: 0.54, y: 0.56, componentId: 'coag_37c_incubation_track', labelEn: '37.0°C Cuvette Track', labelAr: 'حاضنة التفاعل 37°C', roleType: 'core' },
    { id: 'hs_coag_det', x: 0.72, y: 0.56, componentId: 'coag_660nm_optical_detector', labelEn: '660/405 nm Optics', labelAr: 'الكاشف البصري 660 nm', roleType: 'core' },
    { id: 'hs_coag_ui', x: 0.80, y: 0.30, componentId: 'coag_inr_waveform_ui', labelEn: 'Clot Curve & INR UI', labelAr: 'محلل المنحنيات و INR', roleType: 'core' },
  ],
};

export const GENERIC_CLINICAL_CHEMISTRY_DATA: Instrument = {
  id: 'generic_clinical_chemistry',
  nameEn: 'High-Throughput Automated Clinical Chemistry Analyzer',
  nameAr: 'محلل الكيمياء السريرية الآلي عالي الإنتاجية (Photometric Clinical Chemistry Analyzer)',
  techniqueEn: 'Multi-Wavelength Kinetic/Endpoint Photometry (340–800 nm) & Indirect ISE Electrolytes',
  techniqueAr: 'القياس الطيفي الإنزيمي والحركي متعدد الأطوال الموجية (340–800 nm) وأقطاب الشوارد الانتقائية ISE',
  taglineEn: '400–800 Photometric Tests/Hour for Liver/Renal Enzymes, Lipid Panels, Glucose, HbA1c & Serum Electrolytes (with CLSI C56 HIL Serum Indices)',
  taglineAr: '400 إلى 800 اختبار كيميائي/ساعة (أنزيمات الكبد، وظائف الكلية، السكر، الشحوم والشوارد) وفق قانون بير-لامبرت ومؤشرات التداخل المصلي CLSI C56 (HIL)',
  descriptionEn:
    'Discrete random-access automated biochemistry workhorse powering routine serum/plasma, urine, and CSF diagnostic panels (ALT, AST, ALP, Creatinine, Urea, Glucose, Cholesterol, Triglycerides, Albumin, Uric Acid). Separate R1 and R2 reagent dispensers pipette precise micro-volumes (1.5–35 µL sample; 100–250 µL reagent) into reusable UV-transparent quartz/PMMA reaction cuvettes bathed in a 37.0 °C thermal incubator. A holographic concave diffraction grating paired with a 12-wavelength photodiode array (340–800 nm) captures real-time enzymatic absorbance kinetics (NADH oxidation at 340 nm) and endpoint chromophores simultaneously, followed by a 7-stage heated cuvette wash tower and automated water-blank verification.',
  descriptionAr:
    'الركيزة الأساسية لمخبر الكيمياء الحيوية السريرية، يعمل بنظام الوصول العشوائي السريع لإجراء كافة الفحوصات المصلية والبولية (إنزيمات الكبد ALT/AST، الكرياتينين واليوريا، الغلوكوز، الشحوم الكلية، البروتينات والألبومين). تقوم أذرع سحب دقيقة بسحب 1.5 إلى 35 ميكرولتر من المصل وحقن الكواشف (R1/R2) داخل كيوفيتات شفافة للأشعة فوق البنفسجية محضونة عند 37.0 °C، ثم يقرأ مطياف شبكي متزامن بـ 12 طولاً موجياً (340–800 نانومتر) سرعة التفاعل الإنزيمي (ΔA/min) أو نقطة النهاية اللونية وفق قانون بير-لامبرت، مع محطة غسيل وتجفيف متعددة المراحل للكيوفيتات.',
  workflowStepsEn: [
    'Serum Separation & Barcode Rack Loading: Centrifuge SST gel tubes (1500–2000×g) to prevent fibrin micro-clots; load sample racks alongside STAT urgent lane',
    'Dual-Reagent Micro-Pipetting (R1 + Sample + R2): Liquid-level / clot-detecting probes dispense R1 buffer, patient serum, and R2 starter into 37.0 °C reaction rotor',
    'Ultrasonic / Piezo Paddle Mixing: Non-contact or Teflon-coated rotary paddles homogenize reaction mixtures inside optical cuvettes with minimal carryover',
    'Multi-Wavelength Grating Photometry (340–800 nm): Bichromatic readings (primary + reference λ) track kinetic ΔAbs/min slopes or endpoint equilibrium every 9 seconds',
    '7-Stage Cuvette Wash & Cell Blank Check: Warm alkaline/acid detergent wash nozzles scrub, rinse with Type I DI water, vacuum dry, and audit optical water-blank before reuse',
  ],
  workflowStepsAr: [
    'تحضير المصل والتحقق من خلو الفايبرين: تثفيل أنابيب الجل (SST) جيداً لتفادي سحب خثرات الفايبرين وتحميلها في مسار العينات أو مسار الطوارئ STAT',
    'السحب المجهري للكواشف المزدوجة (R1 + مصل + R2): توزيع الكاشف الأول ثم العينة (1.5–35 ميكرولتر) فالكاشف المحفز داخل كيوفيتات الحضن عند 37.0 °C',
    'الخلط التجانسي الخالي من التلوث: خلط متجانس بمضارب تيفلون مغسولة أو موجات فوق صوتية دقيقة لضمان استقرار الخط الأساسي للتفاعل',
    'القراءة الطيفية ثنائية الطول الموجي (340–800 nm): رصد التغير في الامتصاصية كل 9 ثوانٍ لحساب نشاط الإنزيم (ΔA/min) مع طول موجة مرجعي يلغي الخدوش والفقاعات',
    'محطة الغسيل السباعية وفحص الشاهد البصري: غسل الكيوفيتات بمنظفات قلوية وحمضية وماء منزوع الأيونات مع تجفيف بالشفط وفحص صفاء كل كيوفيت إلكترونياً',
  ],
  components: [
    {
      id: 'chem_sample_reagent_arms',
      nameEn: 'Clot-Detecting Sample Probe & Dual R1/R2 Reagent Arms',
      nameAr: 'ذراع سحب العينات الكاشف للجلطات وأذرع الكواشف المزدوجة (R1 / R2)',
      subtitleEn: 'Pressure-transducer clot detection + crash recovery & micro-volume syringe pump',
      subtitleAr: 'حساس ضغط يرصد خثرات الفايبرين والفقاعات مع مضخات حقن دقيقة حتى 1.5 ميكرولتر',
      roleType: 'core',
      visualKey: 'injector',
      descriptionEn:
        'High-precision ceramic-piston syringe pumps drive polished stainless probes fitted with capacitive liquid-level detection, horizontal/vertical crash protection, and pressure-waveform clot sensing.',
      descriptionAr:
        'مضخات حقن سيراميكية فائقة الدقة تقود مسابير فولاذية مصقولة مزودة باستشعار سعوي لسطح المصل وحساس ضغط يكشف الخثرات والفقاعات وحماية آلية ضد التصادم.',
      informationSections: [
        {
          id: 'accuracy',
          titleEn: 'Micro-Volume Pipetting Integrity',
          titleAr: 'دقة السحب الميكروليتري',
          contentEn:
            'Because typical creatinine/enzyme reactions consume only 2.0–5.0 µL serum, ultrasonic/water rinse inside & out guarantees < 0.1% carryover.',
          contentAr:
            'تتطلب الاختبارات الحديثة 2–5 ميكرولتر فقط من المصل؛ لذا يضمن الغسيل المائي المضغوط للسطحين الداخلي والخارجي انعدام التلوث المتبادل.',
        },
      ],
      specifications: [
        { keyEn: 'Sample Pipette Range', keyAr: 'مدى سحب المصل', valueEn: '1.5 – 35 µL (0.1 µL steps)', valueAr: '1.5 – 35 ميكرولتر (خطوة 0.1)' },
      ],
    },
    {
      id: 'chem_cooled_reagent_disk',
      nameEn: '24-Hour Refrigerated Dual Reagent Carousels (2–8 °C)',
      nameAr: 'أقراص الكواشف المبردة على مدار الساعة (2–8 °C)',
      subtitleEn: '60–90 barcode-tracked reagent slots protecting labile NADH/enzyme substrates',
      subtitleAr: 'حفظ 60–90 علبة كاشف بالباركود مع تبريد مستمر يحفظ فعالية الإنزيمات والـ NADH',
      roleType: 'core',
      visualKey: 'cooler',
      descriptionEn:
        'Independent Peltier/compressor chilled reagent compartments hold R1/R2 cassettes at 2–8 °C continuously even while main analyzer hydraulics enter standby mode, maximizing on-board stability.',
      descriptionAr:
        'أقراص تبريد مستقلة تحفظ كواشف R1 و R2 عند 2–8 °C طوال اليوم وحتى في وضع التوقف الليلي لتقليل هدر الكواشف الإنزيمية الحساسة.',
      informationSections: [
        {
          id: 'inventory',
          titleEn: 'RFID/Barcode Dead-Volume Tracking',
          titleAr: 'متابعة مخزون الكواشف بالباركود',
          contentEn:
            'Real-time liquid-level calculation alerts operator to remaining test counts and expiration timestamps automatically.',
          contentAr:
            'يحسب الجهاز عدد الفحوصات المتبقية وتاريخ الصلاحية فورياً عبر المسح التلقائي ومستوى السائل.',
        },
      ],
      specifications: [
        { keyEn: 'On-Board Capacity', keyAr: 'سعة الكواشف', valueEn: '80+ cooled reagent positions (2–8 °C)', valueAr: 'أكثر من 80 موقع كاشف مبرد' },
      ],
    },
    {
      id: 'chem_reaction_rotor_washer',
      nameEn: '37.0 °C Reaction Cuvette Carousel & 7-Stage Wash Tower',
      nameAr: 'قرص كيوفيتات التفاعل (37.0 °C) وبرج الغسيل السباعي الآلي',
      subtitleEn: '90–120 UV-grade hard-glass/PMMA cuvettes scrubbed and water-blanked automatically',
      subtitleAr: 'قرص يحتوي 90–120 خلية قراءة نافذة للـ UV مع غسيل بالمنظفات والماء المنزوع الأيونات وتجفيف بالشفط',
      roleType: 'core',
      visualKey: 'vessel',
      descriptionEn:
        'Thermostatted reaction ring (37.0 ± 0.1 °C) indexes cuvettes step-by-step past reagent injectors, mixers, optical beam, and the multi-needle detergent/DI-water wash station with live optical cell-blank verification.',
      descriptionAr:
        'قرص تفاعل مضبوط عند 37.0 ± 0.1 °C ينقل الخلايا بتتابع منتظم أمام محطات الحقن والخلط والقياس الطيفي ثم برج الغسيل السباعي الذي يفحص نقاء كل خلية بالماء قبل إعادة استخدامها.',
      informationSections: [
        {
          id: 'qc',
          titleEn: 'Optical Cell Blank Guardrail',
          titleAr: 'فحص الشاهد الضوئي للخلايا',
          contentEn:
            'Scratched or protein-fouled cuvettes (> 0.05 Abs blank drift) are flagged and automatically skipped until cuvette replacement.',
          contentAr:
            'يرصد الفحص المائي أي خدوش أو ترسبات بروتينية في الكيوفيتات ويتجاوز الخلية المعطوبة لحماية دقة التحليل.',
        },
      ],
      specifications: [
        { keyEn: 'Min Reaction Volume', keyAr: 'الحد الأدنى لحجم التفاعل', valueEn: '100 – 150 µL micro-volume optics', valueAr: '100 – 150 ميكرولتر' },
      ],
    },
    {
      id: 'chem_grating_photometer',
      nameEn: 'Holographic Concave Grating & 12-λ Photodiode Array (340–800 nm)',
      nameAr: 'مطياف المحزز المقعر ومصفوفة الكواشف الضوئية (340–800 nm)',
      subtitleEn: 'Simultaneous bichromatic absorbance from UV 340 nm (NADH) to NIR 800 nm',
      subtitleAr: 'قراءة طيفية متزامنة بـ 12 طولاً موجياً لإلغاء العكارة وحساب المعدل الإنزيمي ΔA/min',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Water-cooled/long-life tungsten-halogen lamp passes through spinning optical cuvettes onto a fixed holographic grating dispersing 340, 380, 405, 450, 505, 546, 570, 600, 660, 700, 750, and 800 nm directly onto a static silicon photodiode array.',
      descriptionAr:
        'يمرر مصباح الهالوجين حزمة ضوئية متصلة عبر الخلايا الدوارة نحو محزز مقعر ثابت يشتت 12 طولاً موجياً من الأشعة فوق البنفسجية 340 nm (لقياس NADH) حتى 800 nm على مصفوفة كواشف سيليكونية فائقة الثبات دون أجزاء متحركة.',
      informationSections: [
        {
          id: 'bichromatic',
          titleEn: 'Bichromatic Stray-Light Rejection',
          titleAr: 'ميزة القياس ثنائي الطول الموجي',
          contentEn:
            'Subtracting secondary reference absorbance (e.g., A_505 − A_660) cancels serum lipemia, turbidity, and minor lamp flicker instantaneously.',
          contentAr:
            'طرح الامتصاص عند طول موجي مرجعي ثانوي يلغي تأثير عكارة المصل الدهنية وتذبذب المصباح لحظياً.',
        },
      ],
      specifications: [
        { keyEn: 'Photometric Linearity', keyAr: 'الخطية الضوئية', valueEn: '0.0000 – 3.5000 Abs (±0.001)', valueAr: '0.0000 – 3.5000 وحدة امتصاص' },
      ],
    },
    {
      id: 'chem_ise_westgard_ui',
      nameEn: 'Optional Indirect ISE Module (Na⁺/K⁺/Cl⁻) & Westgard QC Engine',
      nameAr: 'وحدة الشوارد غير المباشرة (ISE) ومحرك قواعد ويستغارد لضبط الجودة',
      subtitleEn: '3-electrode ion-selective block + automated reaction curve substrate depletion audit',
      subtitleAr: 'قياس الصوديوم والبوتاسيوم والكلور بالتخفيف المعياري مع تدقيق استنفاد الركيزة الإنزيمية',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Integrated polymer/glass membrane ISE module measures serum Na⁺, K⁺, and Cl⁻ on a 1:30 buffered dilution while host software monitors enzymatic substrate depletion and Westgard 1₂ₛ/1₃ₛ/2₂ₛ quality rules.',
      descriptionAr:
        'وحدة أقطاب انتقائية للأيونات تقيس Na⁺ و K⁺ و Cl⁻ في المصل المخفف، مقترنة بنظام حاسوبي يراقب استنفاد الركيزة في العينات عالية الإنزيمات (Prozone/Depletion Check) وقواعد Westgard.',
      informationSections: [
        {
          id: 'depletion',
          titleEn: 'Substrate Depletion Auto-Rerun',
          titleAr: 'إعادة التخفيف الآلي للعينات المرتفعة',
          contentEn:
            'In severe hepatitis (ALT > 2,000 U/L), NADH exhausts before the measurement window; live curve checks automatically trigger a 1:5 or 1:10 saline rerun.',
          contentAr:
            'في التهاب الكبد الحاد تُستهلك الركيزة خلال الثواني الأولى؛ فيكتشف البرنامج انحناء المنحنى ويعيد تخفيف العينة آلياً.',
        },
      ],
      specifications: [
        { keyEn: 'Combined Throughput', keyAr: 'الطاقة الاستيعابية', valueEn: '400 Photometric + 240 ISE tests/hour', valueAr: 'حتى 640 اختبار/ساعة' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_chem_arms', x: 0.35, y: 0.32, componentId: 'chem_sample_reagent_arms', labelEn: 'R1/R2 & Clot Probe', labelAr: 'أذرع السحب وكشف الخثرات', roleType: 'core' },
    { id: 'hs_chem_reag', x: 0.22, y: 0.62, componentId: 'chem_cooled_reagent_disk', labelEn: '2–8°C Reagent Disk', labelAr: 'قرص الكواشف المبرد', roleType: 'core' },
    { id: 'hs_chem_rotor', x: 0.56, y: 0.55, componentId: 'chem_reaction_rotor_washer', labelEn: '37°C Cuvette & Wash', labelAr: 'قرص التفاعل والغسيل', roleType: 'core' },
    { id: 'hs_chem_opt', x: 0.72, y: 0.42, componentId: 'chem_grating_photometer', labelEn: '340–800 nm Grating', labelAr: 'المطياف 12 طولاً موجياً', roleType: 'core' },
    { id: 'hs_chem_ise', x: 0.80, y: 0.72, componentId: 'chem_ise_westgard_ui', labelEn: 'ISE & Westgard UI', labelAr: 'وحدة ISE وضبط الجودة', roleType: 'optional_config' },
  ],
};

export const GENERIC_CLIA_ELISA_ANALYZER_DATA: Instrument = {
  id: 'generic_clia_elisa_analyzer',
  nameEn: 'CLIA / ELISA Chemiluminescence Immunoassay Analyzer',
  nameAr: 'محلل المقايسة المناعية الكيميائية الضوئية والإليزا (CLIA / ELISA Immunoassay Analyzer)',
  techniqueEn: 'Paramagnetic Microparticle Chemiluminescence (CLIA) & 450 nm Enzyme-Linked Immunosorbent Assay',
  techniqueAr: 'التألق الكيميائي بالجسيمات المغناطيسية النانوية (CLIA) والقياس اللوني المناعي (ELISA)',
  taglineEn: 'Picogram-to-Femtogram Sensitivity for Hormones (TSH, Free T4), Tumor Markers, Troponin-I & Viral Serology per CLSI I/LA28',
  taglineAr: 'حساسية فائقة (pg/mL – fg/mL) للهرمونات (TSH/FT4)، واسمات الأورام، التروبونين والفيروسات المناعية وفق معايير CLSI',
  descriptionEn:
    'Fully automated random-access Chemiluminescence Immunoassay (CLIA) and automated ELISA platform designed for ultra-trace quantification of endocrine hormones, cardiac biomarkers (hs-Troponin I, BNP), infectious serology (HBsAg, Anti-HCV, HIV Combo), and therapeutic drug monitoring. Patient serum reacts inside disposable reaction vessels with antibody-coated paramagnetic microbeads and acridinium-ester or alkaline-phosphatase conjugates. High-gradient neodymium magnets trap beads solidly against the tube wall during multi-cycle PBS-Tween magnetic washing to strip all unbound serum interferents—delivering >6 orders of linear dynamic range via a dark-chamber photon-counting Photomultiplier Tube (PMT) upon flash chemiluminescent trigger injection.',
  descriptionAr:
    'منصة تحليل مناعي آلية تعتمد على التألق الكيميائي المرتبط بالجسيمات البارامغناطيسية (CLIA) إلى جانب تقنية الإليزا الآلية (ELISA) لقياس التراكيز النزرة جداً بالبيكوغرام والفيمتوغرام للهرمونات الغدية، دلالات القلب الإسعافية (التروبونين)، واسمات الأورام، والمناعة الفيروسية. ترتبط أضداد/مستضدات المصل بجسيمات ميكروية مغناطيسية وبواسم متألق (Acridinium Ester أو إنزيم ALP)، ثم تثبت مغناطيسات نيوديميوم فائقة القوة الجسيمات على جدار الأنبوب لإجراء غسيل متكرر يطرد كافة البروتينات غير المرتبطة، وأخيراً يُحقن المحفز الضوئي داخل حجرة مظلمة معزولة ليعد مضاعف الفوتونات (PMT) ومضات الضوء الصادرة (RLU) عبر مدى خطي يتجاوز 6 رتب عشرية.',
  workflowStepsEn: [
    'Disposable Tip Sample Aspiration: Pick fresh conductive/filtered disposable tip per patient sample to guarantee absolute zero carryover across infectious & hormone assays',
    'Paramagnetic Bead & Conjugate Incubation (37 °C): Dispense antibody-coated magnetic microparticles and chemiluminescent conjugate; incubate 9–18 min with eccentric vortexing',
    'High-Gradient Neodymium Magnetic Wash: Permanent magnets pull microbead-antigen-antibody complexes against vessel wall while 3–4 aspiration/dispense buffer cycles remove unbound matrix',
    'Dark-Chamber Trigger Injection & PMT Counting: Shuttle vessel into light-tight chamber; inject acidic H₂O₂/NaOH trigger or CSPD substrate and count Relative Light Units (RLU) for 2–5 s',
    '4-Parameter Logistic (4PL) Master Curve Fit: Convert measured RLU through lot-specific 4PL calibration curve anchored by 2-point recalibrators and report quantitative IU/mL or ng/mL',
  ],
  workflowStepsAr: [
    'السحب برؤوس ماصات وحيدة الاستخدام: التقاط رأس ماصة جديدة لكل مريض لمنع أي تلوث فيروسي أو هرموني عابر بين العينات نهائياً',
    'الحضن المغناطيسي والربط المناعي (37 °C): مزج المصل مع الميكروبيز المغناطيسية المطلية بالأضداد والمرافق المتألق وحضنها 9–18 دقيقة مع رَجّ دوراني مستمر',
    'الغسيل المغناطيسي متعدد المراحل: تثبيت الحبيبات المغناطيسية على جدار الأنبوب بمغناطيسات نيوديميوم أثناء شفط وغسل البروتينات غير المرتبطة بمحلول الغسيل',
    'التحفيز الضوئي في الحجرة المعتمة (Dark Chamber): نقل الأنبوب لحجرة مظلمة تماماً وحقن محفز التألق الكيميائي لعد الفوتونات (RLU) بمضاعف الفوتونات PMT',
    'منحنى المعايرة اللوجستي الرباعي (4PL): تحويل الـ RLU باستخدام المنحنى الرئيسي للعلبة والمعاير الثنائي لإصدار النتيجة الكمية بعد التحقق من ضوابط الجودة',
  ],
  components: [
    {
      id: 'clia_disposable_tip_pipettor',
      nameEn: 'Disposable Filter-Tip Pipettor & Anti-Carryover Loader',
      nameAr: 'رأس السحب أحادي الاستخدام (Disposable Tips) مانع التلوث المتبادل',
      subtitleEn: 'Conductive Level-Sensing Polypropylene Tips (< 0.1 ppm carryover)',
      subtitleAr: 'رؤوس ماصات موصلة وحيدة الاستخدام تحمي فحوصات الـ β-hCG والفيروسات من أي انتقال أثري',
      roleType: 'core',
      visualKey: 'injector',
      descriptionEn:
        'Air-displacement micro-pipettor automatically loads and ejects individual conductive polypropylene tips for every patient serum aspiration, eliminating infectious serology false-positives and massive hormone carryover.',
      descriptionAr:
        'ماصة آلية تلتقط وتتخلص من رأس ماصة جديد لكل مريض لمنع انتقال الأثر في الفحوصات الفائقة الحساسية (حيث تختلف تراكيز هرمون hCG بملايين المرات بين المريضات).',
      informationSections: [
        {
          id: 'carryover',
          titleEn: 'Why Permanent Needles Fail Ultra-Sensitive CLIA',
          titleAr: 'لماذا تفشل الإبر الثابتة في المناعة الحساسة',
          contentEn:
            'A patient with 500,000 mIU/mL hCG followed by a 0.5 mIU/mL patient needs <10⁻⁶ carryover—only disposable filter tips guarantee sterile zero carryover.',
          contentAr:
            'وجود عينة بتركيز مليون ضعف للهرمون يعرض العينة التالية لخطأ إيجابي كاذب إلا باستخدام رؤوس ماصات وحيدة الاستخدام.',
        },
      ],
      specifications: [
        { keyEn: 'Carryover Limit', keyAr: 'حد التلوث العابر', valueEn: '< 0.1 ppm (Disposable tip per sample)', valueAr: 'أقل من 0.1 جزء بالمليون (صفر عملياً)' },
      ],
    },
    {
      id: 'clia_magnetic_wash_station',
      nameEn: '4-Stage Neodymium Magnetic Separation & B/F Wash Carousel',
      nameAr: 'محطة الفصل المغناطيسي الرباعية بالنيوديميوم والغسيل المناعي (B/F Separation)',
      subtitleEn: 'Precision magnetic bead capture stripping 99.999% unbound interferents',
      subtitleAr: 'مغناطيسات نيوديميوم عالية التدرج تحجز المعقد المناعي أثناء 4 دورات غسيل وشفط',
      roleType: 'core',
      visualKey: 'valve',
      descriptionEn:
        'High-flux NdFeB magnetic arrays pull superparamagnetic iron-oxide beads cleanly onto the cuvette sidewall while dual aspirate/dispense probes flush unbound conjugate and serum matrix, followed by vortex resuspension.',
      descriptionAr:
        'صفائف مغناطيس النيوديميوم تجذب الحبيبات المغناطيسية المرتبطة نحو جدار الكيوفيت أثناء شفط وغسل السائل غير المرتبط بدقة تفصل 99.999% من الشوائب ثم إعادة تعليقها بدوامة رَجّ لطيفة.',
      informationSections: [
        {
          id: 'principle',
          titleEn: 'Bound vs Free (B/F) Separation Purity',
          titleAr: 'نقاء الفصل بين المرتبط والحر',
          contentEn:
            'Even 0.01% residual free chemiluminescent conjugate elevates blank RLU background ten-fold, ruining functional sensitivity at low picogram levels.',
          contentAr:
            'بقاء 0.01% فقط من المرافق الحر يضاعف خلفية الضوء الصفرية 10 مرات ويدمر الحساسية عند حدود البيكوغرام.',
        },
      ],
      specifications: [
        { keyEn: 'Residual Unbound', keyAr: 'كفاءة الغسيل المناعي', valueEn: '> 99.999% unbound conjugate removal (4 cycles)', valueAr: 'إزالة > 99.999% من الحر (4 دورات)' },
      ],
    },
    {
      id: 'clia_pmt_dark_chamber',
      nameEn: 'Light-Tight Dark Chamber & Single-Photon Counting PMT',
      nameAr: 'الحجرة المظلمة ومضاعف الفوتونات أحادي العد (PMT Photon Counter)',
      subtitleEn: '6-decade dynamic range (10² – 10⁸ RLU) with acridinium/ALP substrate injectors',
      subtitleAr: 'كاشف ضوئي فائق الحساسية يعد الفوتونات الفردية في عزلة ضوئية تامة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'CNC-baffled light-tight blackened optical chamber shields a low-dark-count Hamamatsu Photomultiplier Tube (PMT) counting individual 425–470 nm photons emitted instantaneously upon H₂O₂/NaOH chemiluminescent trigger injection.',
      descriptionAr:
        'حجرة معدنية سوداء محكمة التعتيم تحجب أي ضوء خارجي وتضم صمام مضاعف فوتونات (PMT) فائق الحساسية يعد الومضات الضوئية (RLU) المنبعثة لحظة حقن المحفز الكيميائي على مدى خطي هائل.',
      informationSections: [
        {
          id: 'sensitivity',
          titleEn: 'Flash vs Glow Chemiluminescence',
          titleAr: 'التألق الومضي السريع والمستقر',
          contentEn:
            'Direct acridinium esters flash in 1–2 s requiring in-chamber injection directly in front of the PMT photocathode; enzymatic ALP/AMPPD glows steadily over minutes.',
          contentAr:
            'تتألق إسترات الأكريدينيوم ومضياً خلال ثانيتين أمام الكاشف مباشرة، بينما يدوم تألق إنزيم ALP/CSPD لعدة دقائق بثبات عالٍ.',
        },
      ],
      specifications: [
        { keyEn: 'Linear Dynamic Range', keyAr: 'المدى الخطي للعد الضوئي', valueEn: '> 6 Orders of Magnitude (fg/mL – µg/mL)', valueAr: 'أكثر من 6 رتب عشرية' },
      ],
    },
    {
      id: 'clia_reagent_incubator_bay',
      nameEn: '37 °C Reaction Incubator & Chilled Microbead Pack Carousel',
      nameAr: 'حاضنة التفاعل المناعي (37 °C) وقرص الجسيمات المغناطيسية المبرد',
      subtitleEn: 'Intermittent mechanical agitation preventing magnetic particle sedimentation',
      subtitleAr: 'تبريد مستمر للعبوات المناعية مع تحريك آلي دوري يمنع ترسب الحبيبات المغناطيسية',
      roleType: 'core',
      visualKey: 'cooler',
      descriptionEn:
        'Dual-zone system keeps 25–40 multi-test RFID reagent packs refrigerated at 4–8 °C with periodic motorized rocking to suspend paramagnetic particles, feeding disposable reaction vessels into a 37.0 °C kinetic incubator.',
      descriptionAr:
        'نظام ثنائي المناطق الحرارية: منطقة تبريد (4–8 °C) تحفظ عبوات الكواشف والخرز المغناطيسي مع هز دوري لمنع ترسبها، وحاضنة تفاعل عند 37.0 °C لتسريع ارتباط الأجسام المضادة.',
      informationSections: [
        {
          id: 'rfid',
          titleEn: 'Master Curve Embedded Calibration',
          titleAr: 'بطاقات المنحنى الرئيسي المدمجة',
          contentEn:
            'Factory 10-point 4PL master calibration curves encoded in RFID pack tags cut laboratory calibration costs down to quick 2-point lot adjustments.',
          contentAr:
            'تُخزن منحنيات المعايرة المصنعية ذات 10 نقاط على شريحة RFID لكل علبة مما يختصر المعايرة المخبرية لنقطتين فقط.',
        },
      ],
      specifications: [
        { keyEn: 'Pack Storage Temp', keyAr: 'حرارة حفظ العبوات', valueEn: '4 – 8 °C with auto bead resuspension', valueAr: '4 – 8 °C مع تحريك آلي للخرز' },
      ],
    },
    {
      id: 'clia_elisa_4pl_console',
      nameEn: '450 nm ELISA Microplate Backup Reader & 4PL Software Suite',
      nameAr: 'قناة قراءة أطباق الإليزا (450 nm ELISA) وبرمجية المنحنى اللوجستي 4PL',
      subtitleEn: 'Supports classic 96-well ELISA serology kits & automated auto-dilution',
      subtitleAr: 'تدعم قراءة أطباق الإليزا القياسية 96 حفرة وحساب التراكيز بالانحدار اللوجستي الرباعي',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Workstation integrates ELISA 450/630 nm plate absorbance compatibility alongside the primary CLIA engine, applying 4-Parameter Logistic (4PL) regression and automatic high-dose hook-effect sample dilution checks.',
      descriptionAr:
        'وحدة حوسبة متكاملة تدعم أيضاً قراءة أطباق الإليزا عند 450/630 nm وتطبيق معادلات الانحدار اللوجستي الرباعي (4PL) مع كشف تأثير الخطاف (Hook Effect) للتراكيز الشديدة الارتفاع.',
      informationSections: [
        {
          id: 'hook',
          titleEn: 'High-Dose Hook Effect Safeguard',
          titleAr: 'الحماية من تأثير الخطاف المناعي',
          contentEn:
            'Two-step wash assay architecture prevents excess serum antigen from saturating both capture & tracer antibodies simultaneously—vital for AFP, Tg, and hCG.',
          contentAr:
            'اعتماد بروتوكول الخطوتين مع الغسيل الوسيط يمنع انخفاض الإشارة الكاذب في التراكيز السرطانية أو الحملية الهائلة.',
        },
      ],
      specifications: [
        { keyEn: 'Throughput', keyAr: 'معدل الإنتاجية', valueEn: '120 – 200 CLIA tests/hour', valueAr: '120 إلى 200 اختبار مناعي/ساعة' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_clia_tip', x: 0.25, y: 0.34, componentId: 'clia_disposable_tip_pipettor', labelEn: 'Disposable Tip Arm', labelAr: 'ماصة الرؤوس الوحيدة', roleType: 'core' },
    { id: 'hs_clia_wash', x: 0.50, y: 0.55, componentId: 'clia_magnetic_wash_station', labelEn: 'NdFeB Magnetic Wash', labelAr: 'الغسيل المغناطيسي', roleType: 'core' },
    { id: 'hs_clia_pmt', x: 0.72, y: 0.42, componentId: 'clia_pmt_dark_chamber', labelEn: 'Dark Chamber PMT', labelAr: 'الحجرة المظلمة PMT', roleType: 'core' },
    { id: 'hs_clia_inc', x: 0.28, y: 0.68, componentId: 'clia_reagent_incubator_bay', labelEn: '37°C / Bead Rotor', labelAr: 'الحاضنة وقرص الخرز', roleType: 'core' },
    { id: 'hs_clia_ui', x: 0.78, y: 0.72, componentId: 'clia_elisa_4pl_console', labelEn: '4PL & ELISA Suite', labelAr: 'منظومة 4PL والإليزا', roleType: 'optional_config' },
  ],
};

export const GENERIC_ABG_ISE_ANALYZER_DATA: Instrument = {
  id: 'generic_abg_ise_analyzer',
  nameEn: 'Arterial Blood Gas, Oximetry & Electrolyte ISE Analyzer (ABG / ISE)',
  nameAr: 'محلل غازات الدم الشرياني والأكسدة والشوارد الانتقائية (ABG & Electrolyte ISE Analyzer)',
  techniqueEn: 'Potentiometric Glass/Polymer ISE, Severinghaus pCO₂, Clark Amperometric pO₂ & CO-Oximetry',
  techniqueAr: 'أقطاب الشوارد الانتقائية (Na⁺/K⁺/Cl⁻/Ca²⁺)، قطب سيفرينغهاوس pCO₂، قطب كلارك الأمبيرومتري pO₂ والأكسيمتري الطيفي',
  taglineEn: '60-Second Critical-Care Blood pH, pCO₂, pO₂, Na⁺, K⁺, Cl⁻, iCa²⁺, Lactate & Hematocrit Profile per CLSI C46-A2',
  taglineAr: 'تقييم إسعافي خلال 60 ثانية لتوازن الحمض-القاعدة (pH, pCO₂, HCO₃⁻)، الأكسجة (pO₂)، والشوارد واللاكتات وفق معيار CLSI C46-A2',
  descriptionEn:
    'Point-of-Care and STAT Clinical Diagnostic Blood Gas & Electrolyte Analyzer measuring critical cardiopulmonary and acid-base biomarkers from 65–150 µL heparinized arterial whole blood in under 60 seconds. Inside a 37.0 °C microfluidic sensor cassette, dedicated electroanalytical transducers operate simultaneously: a pH-sensitive glass capillary electrode; a Severinghaus membrane electrode measuring pCO₂; a Clark amperometric platinum cathode reducing dissolved O₂ for pO₂; polymeric Ion-Selective Electrodes (valinomycin for K⁺, crown-ether/glass for Na⁺, ion-exchanger for Cl⁻ & ionized Ca²⁺) governed by the Nikolsky-Eisenman / Nernst equation; enzymatic amperometric biosensors for Glucose/Lactate; and an optical hemolyzing CO-oximeter quantifying total Hb, O₂Hb, MetHb, and COHb.',
  descriptionAr:
    'جهاز تشخيص سريري إسعافي (STAT & POC) يحلل غازات الدم الشرياني وتوازن الحمض-القاعدة والشوارد واللاكتات من 65–150 ميكرولتر دم هيباريني كامل خلال أقل من 60 ثانية. تضم الكاسيت الميكروفلويدية المسخّنة عند 37.0 °C مصفوفة حساسات كهروكيميائية وبصرية متكاملة: قطب زجاجي للـ pH؛ قطب سيفرينغهاوس (Severinghaus) للـ pCO₂؛ قطب كلارك الأمبيرومتري لاختزال الأكسجين (pO₂)؛ أقطاب انتقائية للأيونات (ISE) بأغشية بوليمرية خاصة (فالينومايسين للبوتاسيوم K⁺، وإيثرات تاجية للصوديوم Na⁺، والكلور Cl⁻، والكالسيوم المتأين Ca²⁺) الخاضعة لمعادلة نيرنست؛ بالإضافة لحساسات إنزيمية للغلوكوز واللاكتات ومقياس CO-Oximetry الطيفي.',
  workflowStepsEn: [
    'Anaerobic Heparinized Syringe Prep: Expel air bubbles immediately after arterial puncture, cap tightly, and roll/invert syringe between palms for 15 s to prevent micro-clotting',
    'Barcode Scan & Heated Aspiration Port: Insert syringe Luer or capillary tube into self-cleaning sample port; peristaltic pump draws 85 µL whole blood past clot-catcher screen',
    '37.0 °C Sensor Cassette Equilibrium: Blood fills micro-channels over potentiometric ISE, Severinghaus pCO₂, Clark pO₂, and enzymatic biosensor array for 35 s stabilization',
    'Concurrent CO-Oximetry Hemolysis: Separate ~15 µL aliquot undergoes ultrasonic hemolysis and multi-wavelength diode-array spectrophotometry (475–680 nm) for sO₂, COHb, MetHb',
    'Auto 1-Point/2-Point Flush & Henderson-Hasselbalch Output: Purge cassette with calibrant wash; calculate HCO₃⁻, Base Excess (BE), and Anion Gap cleanly per CLSI C46-A2',
  ],
  workflowStepsAr: [
    'تجهيز المحقنة الهيبارينية دون هواء: طرد أي فقاعات هوائية فوراً بعد السحب الشرياني وإغلاق المحقنة وتقليبها بلطف لمنع التجلط المجهري أو تغير الغازات',
    'المسح وسحب العينة عند المنفذ المحكم: توصيل المحقنة بمنفذ الشفط الذاتي الذي يسحب 85 ميكرولتر عبر مصفاة تحجز الخثرات الدقيقة',
    'القياس المتزامن في شريحة الحساسات (37.0 °C): يغمر الدم مسار أقطاب الـ pH والـ pCO₂ والـ pO₂ وأقطاب الشوارد الانتقائية ISE وحساسات اللاكتات لمدة 35 ثانية',
    'قياس الأكسجة الطيفية (CO-Oximetry): تحليل عينة جانبية منحلّة بالأمواج فوق الصوتية لحساب إشباع الأكسجين الحقيقي وأول أكسيد الكربون والميتهيموغلوبين',
    'الغسل التلقائي والمعايرة وإصدار التقرير: شطف الكاسيت بمحاليل المعايرة وحساب البيكربونات HCO₃⁻ وفائض القاعدة (BE) وفجوة الصواعد آلياً',
  ],
  components: [
    {
      id: 'abg_ise_ionophore_array',
      nameEn: 'Ion-Selective Electrode (ISE) Array (Na⁺, K⁺, Cl⁻, iCa²⁺, pH)',
      nameAr: 'مصفوفة أقطاب الشوارد الانتقائية (ISE: Na⁺, K⁺, Cl⁻, Ca²⁺, pH)',
      subtitleEn: 'Thick-film valinomycin/ionophore membranes obeying Nernst-Nikolsky potentials',
      subtitleAr: 'أغشية بوليمرية وزجاجية انتقائية للأيونات تقيس الجهد النيرنستي بدقة الميلي فولت',
      roleType: 'core',
      visualKey: 'sensor',
      descriptionEn:
        'Planar microfluidic sensor card housing selective ionophore PVC membranes (Valinomycin for K⁺, bis-12-crown-4 for Na⁺, ETH-1001 for ionized Ca²⁺, quaternary ammonium for Cl⁻, and pH glass/ionophore) referenced against a stable Ag/AgCl bridge.',
      descriptionAr:
        'بطاقة حساسات دقيقة تحتوي على أغشية حاملة للأيونات (Ionophores) مثل الفالينومايسين للبوتاسيوم، وإيثر تاجي للصوديوم، وحامل انتقائي للكالسيوم المتأين والكلور، تُقاس فروق جهدها مقابل قطب مرجعي Ag/AgCl وفق معادلة نيرنست.',
      informationSections: [
        {
          id: 'selectivity',
          titleEn: 'Direct Whole-Blood vs Indirect ISE Advantage',
          titleAr: 'ميزة القياس المباشر بالدم الكامل',
          contentEn:
            'Direct undiluted ISE measures active plasma water ion activity unaffected by hyperlipidemia or hyperproteinemia (eliminating pseudohyponatremia seen on indirect chemistry analyzers).',
          contentAr:
            'يقيس القطب المباشر فعالية الأيون في الطور المائي مباشرة دون تخفيف، مما يمنع خطأ انخفاض الصوديوم الكاذب في حالات ارتفاع الدهون أو البروتين الشديد.',
        },
      ],
      specifications: [
        { keyEn: 'Nernstian Slope', keyAr: 'ميل استجابة نيرنست', valueEn: '58–61 mV/decade (Monovalent at 37 °C)', valueAr: '58–61 ميلي فولت لكل رتبة (عند 37 °C)' },
      ],
    },
    {
      id: 'abg_severinghaus_pco2',
      nameEn: 'Severinghaus pCO₂ Potentiometric Gas-Sensing Electrode',
      nameAr: 'قطب سيفرينغهاوس لقياس ضغط ثاني أكسيد الكربون (Severinghaus pCO₂)',
      subtitleEn: 'CO₂-permeable silicone membrane over trapped NaHCO₃ pH internal buffer',
      subtitleAr: 'غشاء سيليكون نافذ لغاز CO₂ يغير pH محلول بيكربونات داخلي لقياس التوتر الغازي بدقة',
      roleType: 'core',
      visualKey: 'cell',
      descriptionEn:
        'Silicone-rubber gas-permeable membrane lets dissolved arterial CO₂ diffuse cleanly into a thin captive NaHCO₃/NaCl film surrounding an inner glass pH sensor, shifting inner H⁺ activity proportionally to log(pCO₂).',
      descriptionAr:
        'يسمح غشاء سيليكون رقيق بانتشار غاز CO₂ المذاب من الدم إلى طبقة داخلية رقيقة من بيكربونات الصوديوم فيكوّن حمض الكربونيك ويغيّر قراءة قطب pH الداخلي لوغاريتمياً مع ضغط pCO₂.',
      informationSections: [
        {
          id: 'chemistry',
          titleEn: 'Gas-to-pH Equilibrium Chemistry',
          titleAr: 'التوازن الكيميائي لـ CO₂',
          contentEn:
            'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ allows direct potentiometric readout across 5–250 mmHg without membrane protein fouling.',
          contentAr:
            'يعزل الغشاء السيليكوني البروتينات والكريات تماماً، فلا يمر سوى الغاز المتطاير ليعطي استجابة مستقرة من 5 إلى 250 mmHg.',
        },
      ],
      specifications: [
        { keyEn: 'pCO₂ Measuring Range', keyAr: 'نطاق قياس pCO₂', valueEn: '5.0 – 250.0 mmHg (±1.5 mmHg)', valueAr: '5.0 – 250.0 ملم زئبقي' },
      ],
    },
    {
      id: 'abg_clark_po2_amperometric',
      nameEn: 'Clark Amperometric Platinum Cathode pO₂ Sensor',
      nameAr: 'قطب كلارك الأمبيرومتري لقياس ضغط الأكسجين الشرياني (Clark pO₂ Electrode)',
      subtitleEn: 'Polarized −680 mV platinum electrode reducing O₂ across polypropylene film',
      subtitleAr: 'مهبط بلاتيني مستقطب يختزل الأكسجين المنحل منتجاً تياراً كهربائياً يتناسب خطياً مع pO₂',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A fine platinum wire cathode polarized at −0.68 V vs Ag/AgCl anode sits behind an O₂-permeable polypropylene membrane; diffused oxygen undergoes electrochemical reduction generating picoamp/nanoamp current strictly linear with arterial pO₂.',
      descriptionAr:
        'قطب بلاتيني دقيق مستقطب بجهد −680 mV خلف غشاء بولي بروبيلين نافذ للأكسجين؛ يولد اختزال O₂ إلى ماء تياراً كهربائياً خطياً يتناسب طردياً مع الضغط الجزئي للأكسجين في الدم.',
      informationSections: [
        {
          id: 'warning',
          titleEn: 'Air Bubble Contamination Hazard',
          titleAr: 'تأثير فقاعات الهواء على pO₂',
          contentEn:
            'Room air pO₂ (~155 mmHg) vastly exceeds venous (~40 mmHg) or hypoxemic arterial blood (~60 mmHg)—a single unexpelled micro-bubble rapidly pulls patient pO₂ falsely toward 100+ mmHg.',
          contentAr:
            'ضغط الأكسجين في الهواء (~155 mmHg) أعلى بكثير من الدم الشرياني الناقص الأكسجة، لذا فإن أي فقاعة هواء متبقية بالمحقنة ترفع النتيجة كاذباً وتضلل التشخيص.',
        },
      ],
      specifications: [
        { keyEn: 'pO₂ Measuring Range', keyAr: 'نطاق قياس pO₂', valueEn: '0 – 800 mmHg (Resolution 0.1 mmHg)', valueAr: '0 – 800 ملم زئبقي' },
      ],
    },
    {
      id: 'abg_cooximeter_optics',
      nameEn: 'Ultrasonic Hemolyzer & Multi-Wavelength CO-Oximeter (sO₂ / COHb)',
      nameAr: 'مقياس الأكسيمتري الطيفي والمحلل الصوتي للكريات (CO-Oximetry Module)',
      subtitleEn: 'Resolves Oxy-Hb, Deoxy-Hb, Carboxy-Hb & Met-Hb spectroscopically',
      subtitleAr: 'يميز طيفياً بين الهيموغلوبين المؤكسج وأول أكسيد الكربون والميتهيموغلوبين بدقة',
      roleType: 'optional_config',
      visualKey: 'optics',
      descriptionEn:
        'Ultrasonic transducer ruptures RBC membranes cleanly inside a 100 µm optical path cuvette; polychromatic absorbance across 128 photodiode channels separates O₂Hb, HHb, COHb, and MetHb via linear matrix deconvolution.',
      descriptionAr:
        'محول أمواج فوق صوتية يحلل جدران الكريات الحمراء لتقليل تشتت الضوء داخل مسار بصري بسمك 100 ميكرون، فيفك المطياف أطياف الأوكسي هيموغلوبين وكاربوكسي هيموغلوبين والميتهيموغلوبين مباشرة.',
      informationSections: [
        {
          id: 'clinical',
          titleEn: 'Measured sO₂ vs Calculated Pulse Ox',
          titleAr: 'أهمية القياس الطيفي المباشر مقابل الحساب',
          contentEn:
            'In carbon monoxide poisoning or methemoglobinemia, standard calculation equations fail dangerously; CO-oximetry directly flags lethal COHb% and MetHb%.',
          contentAr:
            'في التسمم بأول أكسيد الكربون تفشل أجهزة الإصبع والمعادلات الحسابية، بينما يكشف الـ CO-Oximeter نسبة COHb القاتلة فوراً.',
        },
      ],
      specifications: [
        { keyEn: 'Spectral Bands', keyAr: 'النطاق الطيفي', valueEn: '475 – 680 nm (128-channel diode array)', valueAr: '475 – 680 نانومتر' },
      ],
    },
    {
      id: 'abg_calibrant_cartridge_ui',
      nameEn: 'Automated Calibrant/QC Cartridge & Acid-Base Nomogram UI',
      nameAr: 'خرطوشة المعايرة التلقائية وواجهة تحليل التوازن الحمضي-القاعدي',
      subtitleEn: 'Self-contained tonometered buffer packs with auto 1/2-point QC checks',
      subtitleAr: 'خراطيش مغلقة تحوي غازات معايرة ومحاليل ضبط داخلي مع حساب الفجوة الأيونية والبيكربونات',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Single multi-pack sealed cartridge supplies tonometered gas-equilibrated aqueous standards, reference electrolyte bridge, flush solution, and internal liquid waste bladder alongside automated QC charting.',
      descriptionAr:
        'خرطوشة ذكية مغلقة تجمع محاليل المعايرة المعبأة بغازات CO₂/O₂ قياسية ومحلول الغسيل وكيس الفضلات الحيوية في حزمة واحدة، مع حساب فوري لحموضة الدم وفائض القاعدة.',
      informationSections: [
        {
          id: 'qc',
          titleEn: 'Automated Liquid/Gas Quality Control (iQM)',
          titleAr: 'الضبط الجودي الذاتي المستمر',
          contentEn:
            'Performs 1-point drift checks every 30 min and multi-level internal QC verification automatically while locking out any channel showing micro-clot or drift.',
          contentAr:
            'إجراء فحوصات انجراف آلية كل 30 دقيقة وتعطيل أي قناة يكتشف بها خثرة دقيقة أو تلف غشاء لحين المعالجة.',
        },
      ],
      specifications: [
        { keyEn: 'Turnaround Time', keyAr: 'زمن ظهور النتيجة', valueEn: '45 – 60 seconds per patient sample', valueAr: '45 – 60 ثانية للعينة' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_abg_ise', x: 0.30, y: 0.56, componentId: 'abg_ise_ionophore_array', labelEn: 'ISE Na⁺/K⁺/Cl⁻/Ca²⁺', labelAr: 'أقطاب الشوارد ISE', roleType: 'core' },
    { id: 'hs_abg_pco2', x: 0.44, y: 0.38, componentId: 'abg_severinghaus_pco2', labelEn: 'Severinghaus pCO₂', labelAr: 'قطب سيفرينغهاوس pCO₂', roleType: 'core' },
    { id: 'hs_abg_po2', x: 0.58, y: 0.38, componentId: 'abg_clark_po2_amperometric', labelEn: 'Clark pO₂ Cathode', labelAr: 'قطب كلارك pO₂', roleType: 'core' },
    { id: 'hs_abg_coox', x: 0.72, y: 0.56, componentId: 'abg_cooximeter_optics', labelEn: 'CO-Oximeter Array', labelAr: 'مقياس الأكسيمتري الطيفي', roleType: 'optional_config' },
    { id: 'hs_abg_pack', x: 0.50, y: 0.78, componentId: 'abg_calibrant_cartridge_ui', labelEn: 'Calibrant Pack & UI', labelAr: 'خرطوشة المعايرة واللوحة', roleType: 'core' },
  ],
};

export const GENERIC_DNA_RNA_EXTRACTOR_DATA: Instrument = {
  id: 'generic_dna_rna_extractor',
  nameEn: 'Automated Magnetic-Bead DNA/RNA Nucleic Acid Extraction System',
  nameAr: 'جهاز الاستخلاص الآلي للحمض النووي (Magnetic-Bead DNA/RNA Extractor)',
  techniqueEn: 'Silica-Coated Superparamagnetic Bead Solid-Phase Nucleic Acid Purification',
  techniqueAr: 'التنقية والترسيب الانتقائي للأحماض النووية بالحبيبات البارامغناطيسية المغطاة بالسيليكا',
  taglineEn: 'Cross-Contamination-Free Pre-PCR Viral/Genomic RNA & DNA Isolation (24–96 Samples) with UV-C Sterilization per ISO 15189',
  taglineAr: 'استخلاص وعزل فائق النقاء للـ DNA والـ RNA الفيروسي والبشري مع تعقيم UV-C وحماية تامة من التلوث في جناح Pre-PCR',
  descriptionEn:
    'Enclosed benchtop nucleic acid purification workstation placed inside the Pre-PCR Extraction Zone under strict unidirectional workflow rules. Using chaotropic guanidinium thiocyanate lysis + silica-coated superparamagnetic nanoparticles, motorized magnetic rod sleeves bind, lift, and transfer purified genomic DNA or viral RNA cleanly through ethanol wash wells before thermally eluting nucleic acids at 65–80 °C in nuclease-free water—completely avoiding aerosol generation from manual spin-column centrifugation. Integrated HEPA H14 air handling and internal 254 nm UV-C germicidal decontamination eradicate stray amplicon carry-over between batches.',
  descriptionAr:
    'محطة استخلاص آلية مغلقة لعزل وتنقية الأحماض النووية (DNA / RNA) موضوعة في منطقة الاستخلاص (Pre-PCR Extraction Zone) ضمن مسار تدفق أحادي الاتجاه صارم. تعتمد المنظومة على تحلل الخلايا والفيروسات بمحاليل الفوضى الكيميائية (Chaotropic Salts) ثم ربط الأحماض النووية انتقائياً بحبيبات بارامغناطيسية مغطاة بالسيليكا؛ حيث تنقل أكمام وقضبان مغناطيسية آلية الحبيبات عبر آبار الغسيل الإيثانولية المتتالية ثم تفك الارتباط بالتسخين عند 65–80 °C في ماء خالٍ من إنزيمات النيوكلياز، مع تعقيم ذاتي بمصباح UV-C (254 nm) وفلترة HEPA H14 لمنع أي تلوث جزيئي بين العينات.',
  workflowStepsEn: [
    'Lysis & Proteinase-K Digestion (56–65 °C): Load clinical swabs/plasma into deep-well reagent plate pre-filled with guanidinium lysis buffer + Proteinase K inside BSC',
    'Chaotropic Silica-Bead Binding: Magnetic rods covered in disposable polypropylene tip-combs agitate silica magnetic beads to capture negatively charged phosphate DNA/RNA backbones',
    'Dual Alcohol/Salt Washing: Motorized magnetic rods retract inside comb sleeves to lift beads cleanly into sequential guanidine-alcohol and 80% ethanol wash wells removing PCR inhibitors',
    'Air-Dry & Heated Nuclease-Free Elution (70 °C): Brief heated evaporation removes trace ethanol inhibitors, followed by low-salt Tris/DEPC-water elution releasing pure nucleic acid',
    'Post-Run 254 nm UV-C Decontamination: Seal extracted eluate plate for downstream Amplification zone transfer and run 15-min UV-C chamber cycle',
  ],
  workflowStepsAr: [
    'التحلل الكيميائي وهضم البروتينات (56–65 °C): تحميل المسحات السريرية أو البلازما في صفيحة الـ 96 بئراً المحتوية على محلول التحلل الغوانيديني وإنزيم البروتيناز K',
    'الربط المغناطيسي بالسيليكا: تحريك الحبيبات المغناطيسية بأمشاط البولي بروبيلين الأحادية لتغليف وربط الهيكل الفوسفاتي للأحماض النووية بدقة',
    'دورات الغسيل الإيثانولية المزدوجة: تنزل القضبان المغناطيسية داخل الأكمام لالتقاط الحبيبات ونقلها عبر آبار الغسيل لطرد الهيموغلوبين والبروتينات المثبطة للـ PCR',
    'التجفيف الهوائي والفصل الحراري (Elution عند 70 °C): تبخير آثار الإيثانول ثم تحرير الـ DNA/RNA النقي في محلول منخفض الأملاح خالٍ من إنزيمات RNase',
    'التعقيم النهائي بالأشعة فوق البنفسجية UV-C: نقل الصفيحة المستخلصة عبر نافذة التمرير إلى غرفة التكبير PCR وتشغيل دورة تعقيم 254 nm لمدة 15 دقيقة',
  ],
  components: [
    {
      id: 'ext_magnetic_rod_head',
      nameEn: '96-Channel Motorized Neodymium Rod & Tip-Comb Assembly',
      nameAr: 'رأس القضبان المغناطيسية النيوديميومية والأمشاط الواقية أحادية الاستخدام',
      subtitleEn: 'Contactless magnetic capture & vertical orbital mixing without liquid pipetting aerosols',
      subtitleAr: 'تحريك ورج مغناطيسي ينقل الأحماض النووية دون سحب هوائي للمحاليل مما يلغي الرذاذ المعدي',
      roleType: 'core',
      visualKey: 'motor',
      descriptionEn:
        'Dual-axis stepper actuator drives 24–96 rare-earth NdFeB magnetic rods sliding vertically inside disposable polypropylene tip-comb sheaths, achieving >98% bead recovery with zero tip liquid carry-over.',
      descriptionAr:
        'مجموعة قضبان مغناطيسية من النيوديميوم تتحرك عمودياً داخل أمشاط بلاستيكية معقمة وحيدة الاستخدام؛ تلتقط الحبيبات في أقل من 30 ثانية وتخلطها باهتزاز متناوب دون ضخ أو نفث للسوائل.',
      informationSections: [
        {
          id: 'principle',
          titleEn: 'Magnet-First Transfer Advantage',
          titleAr: 'ميزة نقل الحبيبات بدل نقل السوائل',
          contentEn:
            'Moving nucleic-acid-bound beads into fresh wash wells instead of pipetting supernatants avoids aerosol micro-droplets and leaves >99% cell debris behind.',
          contentAr:
            'نقل الحبيبات المرتبطة بالـ DNA عبر الآبار النظيفة بدلاً من شفط الطافيات يمنع تكوّن الهباء المعدي وتلوث العينات المجاورة.',
        },
      ],
      specifications: [
        { keyEn: 'Sample Throughput', keyAr: 'طاقة المعالجة', valueEn: '1 – 96 samples in 20–35 minutes', valueAr: '1 إلى 96 عينة خلال 20–35 دقيقة' },
      ],
    },
    {
      id: 'ext_heated_lysis_block',
      nameEn: 'Multi-Zone Heated Lysis & Elution Plate Block (37–105 °C)',
      nameAr: 'منصة التسخين متعددة المناطق للتحلل والفصل الحراري (Lysis & Elution Block)',
      subtitleEn: 'Peltier/resistive deep-well cradle driving Proteinase K & high-yield elution',
      subtitleAr: 'قوالب تسخين سريعة الاستجابة لآبار التحلل (56 °C) والفصل النهائي (70–80 °C)',
      roleType: 'core',
      visualKey: 'heater',
      descriptionEn:
        'Precision-machined deep-well aluminum heating cradles maintain rapid Proteinase K lysis at 56–65 °C, dry residual ethanol wash at 55 °C, and maximize clean nucleic acid desorption at 70–85 °C.',
      descriptionAr:
        'منصات ألمنيوم مضبوطة الحرارة تسخّن صفيحة التحلل لتفعيل إنزيم Proteinase K وتسرّع تبخير الكحول المثبط للإنزيمات قبل تسخين بئر الاستخلاص النهائي إلى 75 °C.',
      informationSections: [
        {
          id: 'purity',
          titleEn: 'A₂₆₀/A₂₈₀ & A₂₆₀/A₂₃₀ Purity Benchmarks',
          titleAr: 'معايير نقاء الحمض النووي المستخلص',
          contentEn:
            'Controlled thermal evaporation strips trace ethanol and guanidine (which inhibit Taq polymerase and distort A₂₆₀/A₂₃₀ < 1.8).',
          contentAr:
            'التحكم الحراري في تبخير الإيثانول وأملاح الغوانيدين يضمن نسبة نقاء A260/A280 ≈ 1.8–2.0 خالية من مثبطات الـ PCR.',
        },
      ],
      specifications: [
        { keyEn: 'Thermal Envelope', keyAr: 'نطاق التسخين', valueEn: 'Ambient + 5 °C to 105 °C (±0.5 °C)', valueAr: 'حتى 105 °C (ثبات ±0.5 °C)' },
      ],
    },
    {
      id: 'ext_deep_well_cartridge',
      nameEn: 'Pre-Filled 96 Deep-Well Reagent Plate & Silica Microbeads',
      nameAr: 'صفائح الـ 96 بئراً المعبأة مسبقاً وحبيبات السيليكا النانوية',
      subtitleEn: 'Sealed barcoded extraction strips preventing pipetting formulation errors',
      subtitleAr: 'شرائط كواشف معقمة خالية من DNase/RNase تحتوي محاليل التحلل والغسيل والاستخلاص',
      roleType: 'core',
      visualKey: 'vessel',
      descriptionEn:
        'RNase/DNase-free virgin polypropylene deep-well cartridges sealed with pierceable aluminum foil containing chaotropic lysis salts, paramagnetic silica-oxide nanoparticles, dual alcohol washes, and nuclease-free elution buffer.',
      descriptionAr:
        'صفائح بولي بروبيلين فائقة النقاء مختومة برقائق ألمنيوم قابلة للثقب تحتوي مسبقاً على أملاح التحلل وحبيبات السيليكا المغناطيسية ومحاليل الغسيل والاستخلاص.',
      informationSections: [
        {
          id: 'chemistry',
          titleEn: 'Silica Salt-Bridge Binding Chemistry',
          titleAr: 'كيمياء الجسر الملحي لالتصاق السيليكا',
          contentEn:
            'At high chaotropic salt concentration & low pH, hydrated water shells collapse so negatively charged DNA phosphate groups bridge tightly to silanol groups.',
          contentAr:
            'في وجود الأملاح الفوضوية والـ pH الحمضي تتشكل جسور أيونية تربط شريط الفوسفات السالب بالسيليكا، وتنفك فوراً عند إضافه الماء النقي.',
        },
      ],
      specifications: [
        { keyEn: 'Elution Volume', keyAr: 'حجم الاستخلاص النهائي', valueEn: '50 – 150 µL purified DNA/RNA', valueAr: '50 – 150 ميكرولتر نقي' },
      ],
    },
    {
      id: 'ext_uvc_hepa_enclosure',
      nameEn: '254 nm UV-C Germicidal Lamp, HEPA Filter & Door Interlock',
      nameAr: 'مصباح التعقيم UV-C (254 nm)، فلتر HEPA H14 وقفل الأمان الميكانيكي',
      subtitleEn: 'Cross-links residual airborne/surface nucleic acids preventing false PCR positives',
      subtitleAr: 'يدمر أي بقايا شظايا DNA أو أيروسول فيروسي بالـ UV-C وفلترة H14 بين الدفعات',
      roleType: 'core',
      visualKey: 'chamber',
      descriptionEn:
        'Interlocked tinted acrylic safety sash automatically shields personnel while a recessed 254 nm UV-C tube forms pyrimidine dimers on residual surface nucleic acids and negative-pressure HEPA exhaust protects lab air.',
      descriptionAr:
        'غطاء أمامي مزود بقفل أمان يطفئ مصباح UV-C تلقائياً عند الفتح، فيما تشع الأشعة بطول 254 نانومتر لتكسير وتثبيط أي سلاسل DNA متبقية مع طرد هواء مفلتر بـ HEPA H14.',
      informationSections: [
        {
          id: 'biosafety',
          titleEn: 'PCR Contamination Prevention',
          titleAr: 'منع التلوث الكاذب في جناح الجزيئيات',
          contentEn:
            '254 nm UV-C induces thymine-dimer crosslinks preventing stray template DNA from acting as PCR primers/templates on subsequent clinical runs.',
          contentAr:
            'تكوّن الأشعة 254 nm روابط متصالبة بين قواعد الثايمين تمنع تضاعف أي DNA شارِد في الفحص التالي.',
        },
      ],
      specifications: [
        { keyEn: 'UV & Air Filtration', keyAr: 'التعقيم والتهوية', valueEn: '254 nm UV-C + HEPA H14 (99.995%)', valueAr: 'UV-C 254 nm + فلتر HEPA H14' },
      ],
    },
    {
      id: 'ext_protocol_touchscreen',
      nameEn: 'Touchscreen Protocol Engine & Barcode Lot Traceability',
      nameAr: 'لوحة البرمجة التفاعلية ونظام تتبع التشغيلات والباركود',
      subtitleEn: 'Stores validated viral RNA, blood gDNA, FFPE & plasmid bead protocols',
      subtitleAr: 'برامج استخلاص معايرة لعزل RNA الفيروسات و DNA الدم الكامل والأنسجة',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Intuitive touchscreen HMI steps operators through reagent lot scanning, bead-mixing speed selection, heating dwell timing, and LIMS export linking extracted eluate IDs to downstream qPCR amplification plates.',
      descriptionAr:
        'شاشة تحكم تفاعلية توجه الفني لخطوات المسح بالباركود واختيار بروتوكول المزج والتسخين وترسل سجل الاستخلاص تلقائياً لربط العينات بصفيحة جهاز qPCR.',
      informationSections: [
        {
          id: 'workflow',
          titleEn: 'Unidirectional Pre-PCR Audit Link',
          titleAr: 'الربط الأحادي بين الاستخلاص والتضخيم',
          contentEn:
            'Digital plate maps automatically cross-check extraction plate coordinates against post-PCR thermal cycler layout eliminating transcription mistakes.',
          contentAr:
            'نقل خريطة الصفيحة (Plate Map) رقمياً يمنع أخطاء ترحيل أرقام المرضى بين غرفة الاستخلاص وغرفة الـ PCR.',
        },
      ],
      specifications: [
        { keyEn: 'Protocol Memory', keyAr: 'ذاكرة البرامج', valueEn: '100+ locked clinical extraction methods', valueAr: 'أكثر من 100 بروتوكول موثق' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_ext_head', x: 0.48, y: 0.30, componentId: 'ext_magnetic_rod_head', labelEn: '96-Mag Rod Head', labelAr: 'رأس القضبان المغناطيسية', roleType: 'core' },
    { id: 'hs_ext_heat', x: 0.35, y: 0.62, componentId: 'ext_heated_lysis_block', labelEn: 'Heated Lysis/Elution', labelAr: 'كتلة التسخين والفصل', roleType: 'core' },
    { id: 'hs_ext_plate', x: 0.62, y: 0.62, componentId: 'ext_deep_well_cartridge', labelEn: '96 Deep-Well Plate', labelAr: 'صفيحة الحبيبات المغناطيسية', roleType: 'core' },
    { id: 'hs_ext_uv', x: 0.20, y: 0.45, componentId: 'ext_uvc_hepa_enclosure', labelEn: 'UV-C & HEPA Shield', labelAr: 'حجرة UV-C و HEPA', roleType: 'core' },
    { id: 'hs_ext_ui', x: 0.78, y: 0.42, componentId: 'ext_protocol_touchscreen', labelEn: 'Protocol & LIMS UI', labelAr: 'لوحة البرامج والتتبع', roleType: 'optional_config' },
  ],
};

export const GENERIC_QPCR_CYCLER_DATA: Instrument = {
  id: 'generic_qpcr_cycler',
  nameEn: 'Real-Time Quantitative PCR Thermal Cycler (qPCR System)',
  nameAr: 'جهاز تفاعل البوليميراز المتسلسل الكمي في الزمن الحقيقي (Real-Time qPCR Thermal Cycler)',
  techniqueEn: 'Peltier Exponential Thermal Cycling & Multi-Channel TaqMan/SYBR Fluorescence Detection',
  techniqueAr: 'التدوير الحراري بتقنية بيلتيير وكشف التألق الفلوري متعدد القنوات (TaqMan / SYBR Green) في الزمن الحقيقي',
  taglineEn: '6-Channel Multiplex Amplification, Threshold Cycle (Ct) Quantification & High-Resolution Melt Curve (HRM) per MIQE & CLSI MM03',
  taglineAr: 'تضخيم كمي فائق السرعة بـ 6 قنوات فلورية لتحديد دورة العتبة (Ct) ومنحنى الذوبان بدقة وفق معايير MIQE و CLSI MM03',
  descriptionEn:
    'Gold-standard molecular diagnostic workstation housed exclusively inside the isolated Post-PCR / Amplification Room behind positive-to-negative pressure airlock doors to eliminate amplicon carryover. A 96-well anodized silver/aluminum thermal block powered by multi-zone Peltier elements cycles rapidly (5–6 °C/s ramp) between Denaturation (95 °C), Annealing (55–65 °C), and Extension (72 °C) under a 105 °C heated compression lid preventing condensation. After each PCR cycle, high-power LED/halogen excitation optics scan through 5–6 multiplexed fluorophore filters (FAM, VIC/HEX, ROX, Cy5, Quasar) onto a cooled CMOS/photodiode detector—plotting real-time logarithmic amplification curves to compute Cycle Threshold (Ct / Cq) proportional to initial viral load or gene copy number, plus High-Resolution Melting (HRM) specificity checks.',
  descriptionAr:
    'جهاز التشخيص الجزيئي المرجعي الموجود حصراً في غرفة التكبير وعزل نواتج الـ PCR (Amplification Zone) خلف غرفة العازل الهوائي (Airlock) لمنع تسرب نواتج التضخيم المليارية إلى غرف التحضير. يضم الجهاز كتلة حرارية من الفضة/الألمنيوم بسعة 96 بئراً تقودها عناصر بيلتيير عالية القدرة لتنفيذ دورات الحرارة السريعة بين تفكك الشريطين (Denaturation 95 °C) والترابط (Annealing 60 °C) والاستطالة (Extension 72 °C) تحت غطاء مسخن عند 105 °C يمنع التبخر. ومع نهاية كل دورة، تسلط وحدة بصرية متعددة القنوات حزماً مثيرة لقياس وميض الصبغات الفلورية (FAM, HEX/VIC, ROX, Cy5) ورسم المنحنى الكمي لحساب دورة العتبة (Ct) المرتبطة عكساً بالتركيز الجيني الفعلي بالإضافة لتحليل منحنى الذوبان (Melt Curve).',
  workflowStepsEn: [
    'Amplicon-Safe Sealed Plate Loading: Receive optically clear adhesive-sealed 96-well PCR plate via unidirectional pass-through airlock; spin briefly to seat droplets at well bottoms',
    '105 °C Heated Lid Closure & Thermal Ramp Check: Latch compression lid to 105 °C preventing lid-condensation volume loss during 95 °C boiling cycles',
    '40–45 Thermal Cycling Program Execution: Run enzyme hot-start activation (95 °C, 2–10 min) followed by 40–45 cycles of 95 °C denaturation (10–15 s) and 60 °C annealing/extension (30–60 s)',
    'Real-Time Multiplex Fluorescence Acquisition: Read FAM (Target 1), HEX/VIC (Internal Control), and Cy5 (Target 2) signals at every 60 °C step across all 96 wells simultaneously',
    'Ct Quantification & Melt Curve Inspection: Set logarithmic baseline and threshold line; inspect sigmoidal curve shape (Ct < 35 positive, IC valid) and keep plate SEALED on disposal',
  ],
  workflowStepsAr: [
    'استلام الصفيحة المغلقة بإحكام تام: استقبال صفيحة الـ 96 بئراً المختومة بغشاء بصري شفاف عبر شباك التمرير الأحادي وتثفيلها لإنزال القطرات لقاع الآبار',
    'إحكام الغطاء المسخّن (105 °C): إغلاق الغطاء الحراري لمنع تبخر وتكثف المحلول أثناء وصول الصفيحة إلى 95 °C',
    'تشغيل برنامج الـ 40–45 دورة حرارية: تنشيط إنزيم البوليميراز الساخن (95 °C) متبوعاً بـ 40–45 دورة من التفكك (95 °C) والارتباط/البناء (60 °C)',
    'القراءة الفلورية متعددة القنوات (Multiplex): التقاط التألق الضوئي من الصبغات (FAM للهدف، HEX/VIC للضابط الداخلي، Cy5 لهدف إضافي) في نهاية كل دورة حرارية',
    'حساب دورة العتبة Ct والتخلص الآمن: فحص شكل المنحنى السيني وتحديد دورة العتبة Ct وتوافق الضابط الداخلي ثم إتلاف الصفيحة وهي مغلقة تماماً دون فتحها أبداً',
  ],
  components: [
    {
      id: 'qpcr_peltier_silver_block',
      nameEn: '6-Zone Peltier Silver/Aluminum 96-Well Thermal Block',
      nameAr: 'الكتلة الحرارية السداسية بيلتيير من الفضة والألمنيوم (96-Well Thermal Block)',
      subtitleEn: '±0.15 °C well-to-well thermal uniformity with 5.5 °C/s rapid ramping',
      subtitleAr: 'تجانس حراري ±0.15 °C بين الآبار الـ 96 وسرعة صعود وهبوط تصل إلى 5.5 °C/ثانية',
      roleType: 'core',
      visualKey: 'heater',
      descriptionEn:
        'High-thermal-conductivity gold-plated silver/anodized aluminum 96-well block driven by six independent closed-loop Peltier thermoelectric modules for uniform annealing temperatures and thermal-gradient assay optimization.',
      descriptionAr:
        'كتلة تفاعل سريعة التوصيل الحراري مطلية بالذهب أو مؤكسدة بسعة 96 بئراً، تقودها 6 عناصر بيلتيير مستقلة تضمن تجانساً حرارياً صارماً (±0.15 °C) وإمكانية التدرج الحراري لتحسين التفاعلات.',
      informationSections: [
        {
          id: 'uniformity',
          titleEn: 'Why ±0.2 °C Well Uniformity Controls PCR Specificity',
          titleAr: 'تأثير التجانس الحراري على نوعية التضخيم',
          contentEn:
            'Even a 1.5 °C cold spot on corner wells alters primer annealing kinetics, shifting Ct by >0.8 cycles or splitting High-Resolution Melt (HRM) single-nucleotide polymorphism peaks.',
          contentAr:
            'انخفاض حرارة الزوايا بمقدار درجة ونصف يؤخر الترابط ويُزحزح قيمة Ct، بينما يضمن التجانس العالي دقة التمييز بين الطفرات في منحنى الذوبان HRM.',
        },
      ],
      specifications: [
        { keyEn: 'Ramp Rate / Uniformity', keyAr: 'معدل التسخين والتجانس', valueEn: '5.5 °C/s max ramp | ±0.15 °C at 60 °C', valueAr: '5.5 °C/ثانية | تجانس ±0.15 °C' },
      ],
    },
    {
      id: 'qpcr_heated_compression_lid',
      nameEn: 'Automated 105 °C Heated Anti-Evaporation Compression Lid',
      nameAr: 'الغطاء الضاغط المسخّن تلقائياً عند 105 °C لمنع التبخر',
      subtitleEn: 'Motorized constant-force pressure plate sealing thin-wall PCR film',
      subtitleAr: 'يضغط بإحكام على الغشاء البصري عند 105 °C لضمان بقاء حجم التفاعل 20 µL دون تبخر',
      roleType: 'core',
      visualKey: 'chamber',
      descriptionEn:
        'Motorized heated top platen (configurable 95–110 °C) applies calibrated downward clamping force onto optical PCR adhesive film so reaction vapor never condenses on the underside of the transparent window.',
      descriptionAr:
        'صفيحة تسخين علوية محركة كهربائياً تضغط بقوة موزونة على غشاء الآبار الشفاف عند 105 °C لتمنع تكوّن ضباب التكثف الذي يحجب مسار الليزر أو يركز الأملاح داخل البئر.',
      informationSections: [
        {
          id: 'optical_clarity',
          titleEn: 'Condensation-Free Top-Read Optics',
          titleAr: 'الحفاظ على صفاء القراءة العلوية',
          contentEn:
            'Without a 105 °C lid, condensed micro-droplets scatter excitation light randomly across optical channels, introducing severe fluorescence noise.',
          contentAr:
            'تمنع حرارة الغطاء تكوّن قطرات التكثف تحت اللصاقة الشفافة، مما يحافظ على صفاء القراءة الضوئية للآبار الـ 96.',
        },
      ],
      specifications: [
        { keyEn: 'Lid Setpoint / Force', keyAr: 'حرارة الغطاء والضغط', valueEn: '105 °C nominal (Motorized constant torque)', valueAr: '105 °C آلي الإغلاق' },
      ],
    },
    {
      id: 'qpcr_multiplex_excitation',
      nameEn: '6-Channel LED Excitation Shuttle & Fresnel Fiber Optics',
      nameAr: 'وحدة الإثارة الضوئية سداسية القنوات والألياف البصرية المتزامنة',
      subtitleEn: 'Dedicated high-power blue/green/amber/red LEDs for FAM, HEX, ROX, Cy5',
      subtitleAr: 'مصابيح LED ومراشح ضيقة النطاق لإثارة 6 صبغات فلورية في نفس الأنبوب (Multiplexing)',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Dedicated narrow-band LEDs (470, 520, 560, 630, 670 nm) coupled via optical Fresnel lens or 96-strand quartz fiber bundle uniformly excite every reaction well from straight overhead with zero edge parallax error.',
      descriptionAr:
        'مصابيح إثارة متخصصة بأطوال موجية محددة (من الأزرق 470 nm إلى الأحمر 670 nm) مع عدسة فرينل أو حزمة ألياف كوارتزية تضيء الآبار الـ 96 عمودياً دون تشوه زاوية الحواف.',
      informationSections: [
        {
          id: 'multiplex',
          titleEn: 'Multiplex Internal Control Architecture',
          titleAr: 'التشخيص المتعدد في تفاعل واحد',
          contentEn:
            'Multi-channel optics detect Pathogen Target (FAM), Endogenous Housekeeper RNase P (VIC/HEX), and Passive Reference (ROX) simultaneously in one well.',
          contentAr:
            'تتيح القنوات المتعددة فحص الفيروس أو المورثة في قناة FAM وضبط نجاح الاستخلاص الداخلي في قناة HEX داخل نفس البئر.',
        },
      ],
      specifications: [
        { keyEn: 'Excitation Channels', keyAr: 'قنوات الإثارة الفلورية', valueEn: '5–6 Channels (FAM, VIC/HEX, TAMRA, ROX, Cy5)', valueAr: '5–6 قنوات فلورية متزامنة' },
      ],
    },
    {
      id: 'qpcr_cooled_cmos_detector',
      nameEn: 'Cooled Scientific CMOS / Photodiode Emission Array',
      nameAr: 'كاشف CMOS / الفوتودايود المبرد عالي الحساسية لالتقاط الوميض',
      subtitleEn: 'High quantum efficiency emission imaging with dynamic range > 10⁹ copies',
      subtitleAr: 'يرصد الوميض الفلوري المنخفض جداً عند بداية التضخيم الأسي مع ثبات طوال 45 دورة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Thermoelectrically cooled scientific CMOS camera or 6-channel photodiode scanner integrates filtered emission wavelengths across all 96 wells cleanly at the end of every annealing/extension cycle.',
      descriptionAr:
        'كاميرا علمية مبردة أو ماسح فوتودايود عالي الكفاءة الكمية يلتقط انبعاثات التألق من الآبار الـ 96 في نهاية كل دورة لحساب الزيادة الأسية بدقة.',
      informationSections: [
        {
          id: 'sensitivity',
          titleEn: 'Single-Copy Analytical Limit of Detection',
          titleAr: 'حساسية الكشف الجزيئي الفردي',
          contentEn:
            'Detects < 1–5 viral genome copies per 20 µL reaction reliably across 9 orders of dynamic range without optical saturation.',
          contentAr:
            'قدرة كشف تصل إلى 1–5 نسخ جينية فقط في التفاعل مع الحفاظ على الخطية حتى مليار نسخة.',
        },
      ],
      specifications: [
        { keyEn: 'Dynamic Range', keyAr: 'المدى الديناميكي', valueEn: '10⁹ – 10¹⁰ copies (9–10 logs)', valueAr: 'مدى خطي 9–10 رتب عشرية' },
      ],
    },
    {
      id: 'qpcr_ct_melt_software',
      nameEn: 'Amplification Ct Engine & High-Resolution Melt Curve (HRM) Suite',
      nameAr: 'محرك تحليل دورات العتبة (Ct / Cq) ومنحنى الذوبان عالي الدقة (HRM)',
      subtitleEn: 'Automated baseline subtraction, ΔΔCt relative quantification & Tm specificity check',
      subtitleAr: 'حساب Ct تلقائياً وبرامج التقدير الكمي النسبي والمطلق وكشف نواتج التضخيم غير النوعية',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Bioinformatics analysis module computes amplification efficiency E = 10^(−1/slope) − 1, logarithmic Ct thresholds, ΔΔCt gene expression ratios, and derivative −dF/dT melting peaks validating amplicon Tm specificity.',
      descriptionAr:
        'برمجية تحليل متقدمة ترسم المنحنى اللوغاريتمي للتضخيم وتحسب قيمة دورة العتبة Ct وكفاءة التفاعل وحساب ΔΔCt، بالإضافة إلى رسم المشتق السلبي −dF/dT لتأكيد حرارة انصهار الشريط النوعي Tm وكشف ثنائيات البادئات (Primer Dimers).',
      informationSections: [
        {
          id: 'miqe',
          titleEn: 'MIQE & CLSI MM03 Quality Metrics',
          titleAr: 'ضوابط جودة التضخيم القياسية',
          contentEn:
            'Valid qPCR calibration standard curves require slope between −3.1 and −3.6 (Efficiency 90–110%, R² ≥ 0.99) and clean Negative Template Control (NTC = Undetermined).',
          contentAr:
            'تشترط المعايير أن يكون ميل المنحنى القياسي بين −3.1 و −3.6 (كفاءة 90–110%) وأن يبقى الشاهد السلبي NTC خالياً تماماً من أي إشارة.',
        },
      ],
      specifications: [
        { keyEn: 'Melt Resolution', keyAr: 'دقة منحنى الذوبان', valueEn: '0.1 °C/step HRM capability (50–95 °C)', valueAr: 'دقة 0.1 °C لمسح منحنى الذوبان' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_qpcr_block', x: 0.45, y: 0.56, componentId: 'qpcr_peltier_silver_block', labelEn: '96-Well Peltier Block', labelAr: 'الكتلة الحرارية 96 بئراً', roleType: 'core' },
    { id: 'hs_qpcr_lid', x: 0.45, y: 0.25, componentId: 'qpcr_heated_compression_lid', labelEn: '105°C Heated Lid', labelAr: 'الغطاء المسخن 105°C', roleType: 'core' },
    { id: 'hs_qpcr_ex', x: 0.68, y: 0.36, componentId: 'qpcr_multiplex_excitation', labelEn: '6-Ch LED Excitation', labelAr: 'الإثارة سداسية القنوات', roleType: 'core' },
    { id: 'hs_qpcr_det', x: 0.22, y: 0.40, componentId: 'qpcr_cooled_cmos_detector', labelEn: 'Cooled CMOS Camera', labelAr: 'كاشف CMOS المبرد', roleType: 'core' },
    { id: 'hs_qpcr_ui', x: 0.78, y: 0.68, componentId: 'qpcr_ct_melt_software', labelEn: 'Ct & Melt Engine', labelAr: 'محلل Ct ومنحنى الذوبان', roleType: 'core' },
  ],
};

export const GENERIC_PCR_THERMAL_CYCLER_DATA: Instrument = {
  id: 'generic_pcr_thermal_cycler',
  nameEn: 'Conventional & Gradient PCR Thermal Cycler (96-Well)',
  nameAr: 'جهاز تفاعل البوليميراز المتسلسل التقليدي والتدرجي (Gradient PCR Thermal Cycler)',
  techniqueEn: 'End-Point DNA Amplification & Multi-Zone Thermal Gradient Peltier Cycling',
  techniqueAr: 'تضخيم الحمض النووي النهائي والتدرج الحراري متعدد المناطق بتقنية بيلتيير (End-Point & Gradient PCR)',
  taglineEn: '3-Step Denaturation (95 °C) / Gradient Annealing (50–68 °C) / Extension (72 °C) with 105 °C Heated Lid per ISO 15189 & CLSI MM03',
  taglineAr: 'تضخيم الحمض النووي عبر دورات المسخ الحراري والارتباط المتدرج (50–68 °C) والاستطالة عند 72 °C بغطاء مانع للتبخر 105 °C',
  descriptionEn:
    'The Conventional End-Point & Thermal Gradient PCR Cycler executes rapid 30–35 exponential cycles of double-stranded DNA denaturation (~95 °C), sequence-specific primer annealing across a 12-column horizontal thermal gradient (span up to 24 °C for single-run Tm optimization), and thermostable Taq polymerase strand extension (72 °C). Six independent solid-state Peltier heat-pump modules coupled to a gold-anodized 96-well block deliver ±0.2 °C uniformity and 5.0 °C/s ramp rates beneath a motorized 105 °C heated anti-condensation lid, producing high-yield amplicons ready for downstream Gel Electrophoresis or Sanger sequencing inside the -15 Pa Post-PCR zone.',
  descriptionAr:
    'جهاز التدوير الحراري التقليدي والمتدرج (Gradient PCR Thermal Cycler) المسؤول عن مضاعفة المقاطع الجينية المستهدفة عبر 30 إلى 35 دورة حرارية دقيقة: فصل سلسلتي الـ DNA عند 95 °C، ثم ارتباط البوادئ عبر تدرج حراري أفقي ذكي على 12 عموداً (لتحسين حرارة الارتباط Tm في تجربة واحدة)، ثم الاستطالة بإنزيم Taq Polymerase عند 72 °C. يضم الجهاز كتلة معدنية بسعة 96 بئراً تقودها 6 خلايا بيلتيير صلبة بسرعة 5 °C/ثانية وتجانس ±0.2 °C مع غطاء ضاغط مسخّن عند 105 °C لمنع تبخر العينات قبل نقل النواتج إلى الفصل الكهربائي.',
  workflowStepsEn: [
    'Mastermix Assembly in Pre-PCR (+15 Pa): Prepare 25–50 µL reactions (Taq polymerase, dNTPs, Mg²⁺ buffer, forward/reverse primers, and DNA template) on 4 °C cold block',
    'Vapor-Tight Sealing & Plate Spin-Down: Cap 0.2 mL PCR strip tubes or seal 96-well skirted plate, centrifuge briefly to collect droplets at bottom well tip',
    'Program 3-Step & Gradient Profile: Set Initial Denaturation (95 °C, 3 min), 35 cycles [95 °C / 52–64 °C Gradient / 72 °C], Final Extension (72 °C, 7 min), and 4 °C Hold',
    'Transfer to Post-PCR (-15 Pa) & Run Thermal Cycling: Pass sealed plates through interlocking Airlock into Post-PCR thermal cycler; verify ±0.2 °C block ramp lock',
    'Downstream Amplicon Verification: Transfer amplified PCR product directly to Agarose Gel or Capillary Electrophoresis without unsealing inside Pre-PCR clean room',
  ],
  workflowStepsAr: [
    'تحضير مزيج التفاعل في غرفة Pre-PCR (+15 Pa): خلط إنزيم Taq و dNTPs والبادئات وعينة الـ DNA على لوح مبرد 4 °C لمنع الارتباط العشوائي',
    'الإحكام والتثفيل السريع: إغلاق أشرطة الأنابيب 0.2 mL بإحكام أو كبس اللصاقة الحرارية وتثفيلها لجمع القطيرات في قاع البئر',
    'برمجة الدورة الحرارية والتدرج (Gradient): ضبط المسخ الأولي (95 °C) ثم 35 دورة (تفريغ 95 °C / تدرج ارتباط 52–64 °C / استطالة 72 °C) ثم حفظ عند 4 °C',
    'النقل إلى Post-PCR (−15 Pa) والتشغيل: تمرير الصفيحة المختومة عبر القفل الهوائي Airlock إلى الجهاز ومراقبة سرعة الصعود الحراري وضغط الغطاء 105 °C',
    'التحقق اللاحق بالفصل الكهربائي: نقل نواتج التضخيم مباشرة إلى جهاز الفصل الكهربائي بالهلام أو الشعري دون إرجاعها لغرفة التحضير',
  ],
  components: [
    {
      id: 'pcr_gradient_peltier_block',
      nameEn: '12-Zone Thermal Gradient Peltier 96-Well Block',
      nameAr: 'كتلة بيلتيير الحرارية ذات التدرج الـ 12 منطقة (96-Well Gradient Block)',
      subtitleEn: 'Simultaneous 1–24 °C column-to-column annealing optimization across 96 wells',
      subtitleAr: 'تتيح اختبار 12 درجة حرارة ارتباط مختلفة (50–68 °C) في تشغيل واحد لتحديد Tm المثلى',
      roleType: 'core',
      visualKey: 'heater',
      descriptionEn:
        'Precision-machined silver/aluminum 96-well heat block driven by six independent Peltier thermoelectric couples and PT1000 feedback sensors, supporting both uniform isothermal runs (±0.2 °C) and steep horizontal thermal gradients for primer annealing optimization.',
      descriptionAr:
        'كتلة حرارية دقيقة التوصيل بسعة 96 بئراً تقودها ست خلايا بيلتيير مستقلة وحساسات PT1000؛ تدعم التشغيل الموحّد بتجانس ±0.2 °C أو تطبيق تدرج حراري أفقي متدرج على الأعمدة الـ 12 لتحسين ارتباط البوادئ في تجربة واحدة.',
      informationSections: [
        {
          id: 'gradient_physics',
          titleEn: 'Primer Specificity & Annealing Gradient',
          titleAr: 'ضبط حرارة الارتباط ومنع الشرائط غير النوعية',
          contentEn:
            'Too low an annealing temperature produces non-specific smear bands; running a 52–64 °C gradient pinpoints the exact clean single-band cutoff.',
          contentAr:
            'انخفاض حرارة الارتباط يولد حزماً غير نوعية في الهلام، بينما يحدد التدرج الحراري الدرجة المثلى لحزمة نقية واحدة.',
        },
      ],
      specifications: [
        { keyEn: 'Gradient Span / Ramp', keyAr: 'نطاق التدرج والسرعة', valueEn: '30 – 99 °C (1–24 °C span) | 5.0 °C/s ramp', valueAr: 'تدرج حتى 24 °C | سرعة 5.0 °C/ثانية' },
      ],
    },
    {
      id: 'pcr_heated_lid_platen',
      nameEn: '105 °C Constant-Pressure Heated Anti-Evaporation Lid',
      nameAr: 'الغطاء الساخن الضاغط عند 105 °C لمنع تكثف وتبخر العينات',
      subtitleEn: 'Spring-loaded floating platen matching 0.2 mL strip and skirted plate heights',
      subtitleAr: 'صفيحة ضغط عائمة تتكيف مع ارتفاع الأنابيب وتحفظ تركيز الأملاح خلال 35 دورة غليان',
      roleType: 'core',
      visualKey: 'chamber',
      descriptionEn:
        'Self-adjusting cam-lock heated lid maintains a uniform 105 °C ceiling directly against tube caps and sealing films, eliminating water-vapor loss from 20–25 µL PCR volumes during repeated 95 °C denaturation holds.',
      descriptionAr:
        'غطاء علوي بقفل ميكانيكي ذاتي المعايرة يثبت حرارته عند 105 °C فوق أغطية الأنابيب، مما يمنع تكثف البخار أو تركز الأملاح في حجوم التفاعل الصغيرة (20 ميكرولتر) أثناء الغليان المتكرر.',
      informationSections: [
        {
          id: 'oil_free',
          titleEn: 'Mineral-Oil-Free Vapor Containment',
          titleAr: 'تغليف حراري خالٍ من الزيوت',
          contentEn:
            'Maintaining the cap > 10 °C hotter than block denaturation (95 °C) guarantees 0% net headspace condensation without mineral oil overlays.',
          contentAr:
            'إبقاء الغطاء عند 105 °C (أعلى من ذروة التفريغ 95 °C) يلغي الحاجة للزيت المعدني ويمنع جفاف التفاعل.',
        },
      ],
      specifications: [
        { keyEn: 'Lid Temp Range', keyAr: 'حرارة الغطاء', valueEn: '30 – 110 °C (105 °C standard)', valueAr: '105 °C قياسي (30–110 °C)' },
      ],
    },
    {
      id: 'pcr_airflow_heatsink',
      nameEn: 'Front-to-Back Forced Convection Heat Sink & Fin Blower',
      nameAr: 'مبدد الحرارة النحاسي ومروحة التبريد السريع (Front-to-Back Heatsink)',
      subtitleEn: 'Rapid 4.5 °C/s cooling transitions from 95 °C down to 55 °C annealing',
      subtitleAr: 'يسحب الحرارة فوراً من خلايا بيلتيير لتحقيق هبوط سريع وحماية إنزيم Taq من التلف',
      roleType: 'core',
      visualKey: 'cooler',
      descriptionEn:
        'High-density copper heat-pipe radiator array and dual variable-speed centrifugal blowers exhaust excess Peltier waste heat cleanly to the rear duct, enabling crisp 4.5 °C/s cooling down to 4 °C overnight hold.',
      descriptionAr:
        'شبكة زعانف نحاسية عالية الكفاءة مع مراوح طرد مركزي تفرّغ حرارة خلايا بيلتيير سريعاً نحو الخلف لتحقيق هبوط حراري فوري من 95 °C إلى 55 °C ثم حفظ العينات عند 4 °C بأمان.',
      informationSections: [
        {
          id: 'dust_maintenance',
          titleEn: 'Unobstructed Intake Airflow',
          titleAr: 'أهمية نظافة فلاتر التبريد الأمامية',
          contentEn:
            'Clogged front air grilles double cooling ramp duration and trigger Peltier over-temperature protection shutdowns mid-run.',
          contentAr:
            'انسداد فتحات الهواء الأمامية بالغبار يبطئ الهبوط الحراري ويؤدي لتوقف الحماية الحرارية في منتصف الدورة.',
        },
      ],
      specifications: [
        { keyEn: 'Cooling Ramp / Hold', keyAr: 'معدل التبريد والحفظ', valueEn: '4.5 °C/s max cooling | 4 °C ∞ hold', valueAr: '4.5 °C/ثانية | حفظ 4 °C' },
      ],
    },
    {
      id: 'pcr_microcontroller_ui',
      nameEn: 'Touchscreen Thermal Profile Editor & Touchdown PCR Controller',
      nameAr: 'وحدة التحكم المبرمجة وشاشة تعديل الدورات الحرارية (Touchdown & Gradient UI)',
      subtitleEn: 'Live well-temperature simulation, power-loss auto-resume & USB/LIS audit export',
      subtitleAr: 'تعرض المنحنى الحراري الحي وتحفظ التشغيل عند انقطاع الكهرباء مع تصدير تقارير الجودة',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Embedded PID thermal controller displays live block vs. calculated sample tube temperature curves, stores >1,000 validated clinical PCR protocols (Touchdown, Nested, Multiplex), and auto-resumes to 4 °C hold after power restoration.',
      descriptionAr:
        'معالج تحكم PID مدمج يرسم منحنى الحرارة الحقيقي للأنبوب وليس للبلوك فقط، ويخزن مئات برامج الـ PCR المعتمدة مع استئناف آمن عند انقطاع التيار وحفظ سجلات التشغيلة.',
      informationSections: [
        {
          id: 'simulated_tube',
          titleEn: 'Calculated In-Tube Thermal Control',
          titleAr: 'التحكم الحراري المحسوب داخل السائل',
          contentEn:
            'Overshoot compensation boosts block ramp briefly so 20 µL aqueous reaction inside polypropylene reaches target temperature without lag.',
          contentAr:
            'تعويض السماكة البلاستيكية يضمن بلوغ السائل الفعلي داخل الأنبوب درجة الارتباط بدقة دون تأخير زمني.',
        },
      ],
      specifications: [
        { keyEn: 'Program Capacity', keyAr: 'سعة البرامج المخزنة', valueEn: '1,000+ protocols (Touchdown / Gradient)', valueAr: 'أكثر من 1000 بروتوكول مبرمج' },
      ],
    },
    {
      id: 'pcr_amplicon_barrier_housing',
      nameEn: 'Sealed Post-PCR Enclosure & Unidirectional -15 Pa Footprint',
      nameAr: 'الهيكل المعزول لمنطقة ما بعد التضخيم (−15 Pa Post-PCR Containment)',
      subtitleEn: 'Chemical-resistant housing withstanding 10% sodium hypochlorite DNA-wipe decontamination',
      subtitleAr: 'هيكل مقاوم للتعقيم بالكلور وأشعة UV-C لحماية المختبر من تلوث نواتج التضخيم',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'Non-porous chemically resistant chassis engineered specifically for negative-pressure Post-PCR suites (-15 Pa) so amplicon-laden aerosols never migrate backward toward extraction or reagent preparation zones.',
      descriptionAr:
        'هيكل غير مسامي مصمم لتحمل المسح الدوري بهيبوكلوريت الصوديوم ومزيلات الـ DNA داخل قاعات الضغط السالب −15 Pa لضمان احتواء كامل لنواتج التضخيم ومنع الإيجابيات الكاذبة.',
      informationSections: [
        {
          id: 'airlock_isolation',
          titleEn: 'Airlock Pass-Through Segregation',
          titleAr: 'الفصل الصارم عن غرفة الاستخلاص',
          contentEn:
            'Never relocate a cycler that has processed amplified DNA back into the Pre-PCR extraction room without deep hypochlorite/DNase decontamination.',
          contentAr:
            'يمنع منعاً باتاً نقل أي جهاز أو ماصة من منطقة ما بعد التضخيم إلى منطقة التحضير والاستخلاص.',
        },
      ],
      specifications: [
        { keyEn: 'Suite Pressure Zone', keyAr: 'منطقة الضغط الهندسي', valueEn: 'Post-PCR Suite (-15 Pa airlock isolated)', valueAr: 'غرفة Post-PCR (-15 Pa)' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_pcr_block', x: 0.48, y: 0.56, componentId: 'pcr_gradient_peltier_block', labelEn: '96-Well Gradient Block', labelAr: 'الكتلة التدرجية 96 بئراً', roleType: 'core' },
    { id: 'hs_pcr_lid', x: 0.48, y: 0.25, componentId: 'pcr_heated_lid_platen', labelEn: '105°C Heated Lid', labelAr: 'الغطاء الساخن 105°C', roleType: 'core' },
    { id: 'hs_pcr_cool', x: 0.24, y: 0.68, componentId: 'pcr_airflow_heatsink', labelEn: 'Copper Heat Sink', labelAr: 'مبدد التبريد السريع', roleType: 'core' },
    { id: 'hs_pcr_ui', x: 0.72, y: 0.64, componentId: 'pcr_microcontroller_ui', labelEn: 'Touchdown Profile UI', labelAr: 'واجهة البرمجة والتحكم', roleType: 'core' },
    { id: 'hs_pcr_zone', x: 0.24, y: 0.36, componentId: 'pcr_amplicon_barrier_housing', labelEn: '-15 Pa Containment', labelAr: 'احتواء ما بعد التضخيم', roleType: 'core' },
  ],
};

export const GENERIC_ELECTROPHORESIS_SYSTEM_DATA: Instrument = {
  id: 'generic_electrophoresis_system',
  nameEn: 'Nucleic Acid Gel & Capillary Electrophoresis System (DNA/RNA Fragment Analyzer)',
  nameAr: 'نظام الفصل الكهربائي للأحماض النووية (Agarose Gel & Capillary DNA/RNA Electrophoresis)',
  techniqueEn: 'High-Voltage Agarose Sieving & Automated Capillary Fragment Separation',
  techniqueAr: 'الفصل الكهربائي الجزيئي عبر هلام الآغاروز أو الشعيرات الدقيقة لقياس أطوال قطع الـ DNA/RNA (bp)',
  taglineEn: '100–10,000 bp Amplicon Sizing, Restriction Digest & RNA Integrity Verification with HV Interlock & Safe LED/UV Imaging',
  taglineAr: 'فصل وتقدير أحجام شرائط الـ DNA والـ PCR بدقة الزوج القاعدي (bp) مع مصدر جهد محمي وكاشف تصوير ومضي آمن',
  descriptionEn:
    'Integrated Molecular Biology Electrophoresis System combining a horizontal submarine agarose gel chamber (for 0.8–3.0% TAE/TBE gels with 100 bp / 1 kb molecular weight ladders) and a programmable 300 V / 400 mA safety-interlocked DC power supply, alongside microfluidic capillary sizing readout. Negatively charged phosphate backbones of DNA/RNA migrate uniformly from the black cathode (−) toward the red anode (+) at rates inversely proportional to log₁₀(base pairs), revealing discrete PCR amplicon bands, primer dimers, or genomic degradation smears under 470 nm Safe Blue-LED / 302 nm UV transillumination.',
  descriptionAr:
    'نظام الفصل الكهربائي الجزيئي المخصص لتحليل وتحديد أطوال قطع الـ DNA و RNA ونواتج تفاعل PCR بالزوج القاعدي (Base Pairs). يعتمد المبدأ الفيزيائي على هجرة جزيئات الحمض النووي سالبة الشحنة (بفضل مجموعات الفوسفات) داخل حقل كهربائي مستمر (50–300 فولت) من القطب السالب الأسود (الكاثود) نحو القطب الموجب الأحمر (الأنود) عبر مسام هلام الآغاروز أو البوليمر الشعري؛ فتتقدم القطع الأصغر حجماً بسرعة أكبر وتُفصل على شكل حزم واضحة تقارن بسلم الأوزان الجزيئية القياسي (DNA Ladder) تحت إضاءة LED الزرقاء الآمنة أو UV.',
  workflowStepsEn: [
    'Gel Casting (1.0–2.0% Agarose in 1× TAE/TBE): Dissolve agarose in running buffer, cool to ~55 °C, add safe nucleic acid dye (SYBR Safe), and cast with sample comb',
    'Buffer Immersion & DNA Ladder Loading: Submerge solidified gel inside electrophoresis tank beneath 3–5 mm 1× TAE buffer; pipette 5 µL DNA Ladder + dye-mixed PCR samples',
    'Interlocked HV Power Supply Run (100–120 V): Lock magnetic safety lid (breaks circuit if lifted); verify cathodic (black) to anodic (red) migration polarity and steady mA current',
    'Dye Front Tracking & Termination: Halt voltage once bromophenol blue / xylene cyanol tracking dyes migrate 70–80% across gel length to preserve small bands',
    'Blue-LED / UV Gel Documentation & Sizing: Capture band image inside darkhood imager; verify single crisp target band vs. expected bp size and confirm clean NTC lane',
  ],
  workflowStepsAr: [
    'صب هلام الآغاروز (1.0–2.0%): إذابة مسحوق الآغاروز في محلول TAE/TBE 1× ثم إضافة الصبغة الفلورية الآمنة وصبه في القالب مع مشط الآبار',
    'الغمر بالبفر وتحميل العينات والسلم القياسي: غمر الهلام تحت 3–5 مم من البفر ثم حقن سلم الأوزان الجزيئية (DNA Ladder) وعينات الـ PCR المخلوطة بصبغة التحميل',
    'إغلاق الغطاء المحمي وتشغيل الجهد المستمر (100–120 V): تفعيل القفل الأوتوماتيكي للغطاء والتأكد من اتجاه الهجرة من الأسود (−) إلى الأحمر (+) وثبات التيار',
    'مراقبة جبهة الصبغة وإيقاف الفصل: إيقاف التيار عند وصول صبغة التتبع إلى 75% من طول الهلام لمنع خروج القطع الصغيرة',
    'التصوير الطيفي وتحديد الطول الجزيئي (bp): تصوير الحزم بإضاءة LED الزرقاء الآمنة ومطابقة طول الحزمة مع السلم القياسي وخلو الشاهد السلبي NTC',
  ],
  components: [
    {
      id: 'elec_hv_power_supply',
      nameEn: 'Programmable 300 V / 400 mA Safety-Interlocked DC Power Supply',
      nameAr: 'مصدر الجهد الكهربائي المستمر المبرمج (300V / 400mA HV Power Supply)',
      subtitleEn: 'Constant-Voltage / Constant-Current / Constant-Power modes with arc & open-circuit detection',
      subtitleAr: 'يثبت الفولتية أو شدة التيار لمنع سخونة الهلام مع فصل أوتوماتيكي عند فتح الغطاء أو انقطاع الدارة',
      roleType: 'core',
      visualKey: 'controller',
      descriptionEn:
        'Switch-mode regulated laboratory DC power supply delivering 10–300 V and up to 400 mA across four parallel banana-jack outputs, automatically detecting buffer depletion, thermal current runaway, or lid removal.',
      descriptionAr:
        'مصدر طاقة مخبري رقمي منظم يولّد جهداً ثابتاً (10–300 فولت) وتياراً حتى 400 ميلي أمبير مع أربعة مخارج متوازية، ومزود بحماية فورية تفصل الجهد خلال أجزاء من الثانية عند فقدان التماس أو ارتفاع مقاومة البفر.',
      informationSections: [
        {
          id: 'joule_heating',
          titleEn: 'Controlling Joule Heating (P = I²R)',
          titleAr: 'تفادي انصهار الهلام بالحرارة الجولية',
          contentEn:
            'Running > 10 V/cm in high-salt buffer causes thermal band smiling and agarose melting; Constant-Voltage 5–8 V/cm keeps bands razor sharp.',
          contentAr:
            'رفع الجهد أو استخدام بفر خاطئ عالي الملوحة يرفع التيار ويسبب تقوّس الحزم (Smiling Effect) أو انصهار الهلام.',
        },
      ],
      specifications: [
        { keyEn: 'Output Rating', keyAr: 'نطاق الجهد والتيار', valueEn: '10 – 300 V DC | 4 – 400 mA | 75 W', valueAr: '10–300 فولت | 4–400 ميلي أمبير' },
      ],
    },
    {
      id: 'elec_submerged_tank_electrodes',
      nameEn: 'UV-Transparent Acrylic Tank & Platinum Wire Electrodes (− / +)',
      nameAr: 'حوض الفصل الأكريليكي وأقطاب البلاتين النقية (Cathode − / Anode +)',
      subtitleEn: 'Corrosion-proof 99.99% platinum electrodes generating uniform electrostatic field',
      subtitleAr: 'حوض مقاوم للكسر وأسلاك بلاتين مضادة للتأكسد لتوليد مجال كهربائي منتظم خالٍ من فقاعات التشوه',
      roleType: 'core',
      visualKey: 'chamber',
      descriptionEn:
        'Molded leak-proof UV-transparent acrylic tank housing replaceable platinum cathode (black, sample origin) and anode (red, migration end) electrode cassettes, ensuring flat parallel equipotential lines across every gel lane.',
      descriptionAr:
        'حوض أكريليك شفاف نافذ للـ UV خالٍ من الوصلات اللاصقة المسرّبة، مجهز بأقطاب بلاتين نقية 99.99% قابلة للاستبدال (كاثود أسود عند الآبار وأنود أحمر في الجهة المقابلة) تضمن خطاً كهربائياً مستقيماً.',
      informationSections: [
        {
          id: 'polarity',
          titleEn: 'Phosphate Backbone Polarity Rule ("Run to Red")',
          titleAr: 'قاعدة القطبية: الـ DNA يهرب نحو الأحمر (+)',
          contentEn:
            'DNA carries net negative charge at neutral pH; wells must always sit adjacent to the BLACK (−) cathode so fragments migrate toward the RED (+) anode.',
          contentAr:
            'لأن الحمض النووي سالب الشحنة دائماً، يجب وضع آبار التحميل جهة القطب الأسود (−) كي يهاجر الـ DNA نحو القطب الأحمر (+).',
        },
      ],
      specifications: [
        { keyEn: 'Buffer / Electrodes', keyAr: 'البفر والأقطاب', valueEn: '300–500 mL 1× TAE/TBE | 99.99% Pt', valueAr: '300–500 mL بفر | بلاتين 99.99%' },
      ],
    },
    {
      id: 'elec_agarose_gel_cassette',
      nameEn: 'Multi-Comb UV-Transparent Agarose Gel Tray & Capillary Array',
      nameAr: 'صينية هلام الآغاروز والأمشاط المتعددة (Gel Casting Tray & Combs)',
      subtitleEn: 'Molecular-sieve pore matrix resolving 50 bp to 20,000 bp fragments cleanly',
      subtitleAr: 'مصفوفة غربال جزيئي تفصل القطع من 50 إلى 20,000 زوج قاعدي بمقارنة السلم القياسي DNA Ladder',
      roleType: 'core',
      visualKey: 'vessel',
      descriptionEn:
        'Precision UV-transparent casting tray with silicone end-dams and dual-thickness 8/16/24-well combs creating reproducible sample wells inside 0.8% (large genomic DNA) to 2.5% (100 bp PCR amplicons) agarose matrices.',
      descriptionAr:
        'صينية صب نافذة للأشعة فوق البنفسجية مع حواجز سيليكون وأمشاط تشكيل الآبار لتحضير هلام بتراكيز دقيقة (0.8% للـ DNA الجينومي الكبير و 2.0% لنواتج PCR الصغيرة) لضمان فصل حزم متباعدة وواضحة.',
      informationSections: [
        {
          id: 'agarose_pct',
          titleEn: 'Matching Agarose % to Fragment Size',
          titleAr: 'اختيار تركيز الآغاروز حسب حجم القطعة',
          contentEn:
            '1.0% gels resolve 500–10,000 bp; 2.0% gels tighten pore diameter to separate crisp 80–500 bp PCR diagnostic amplicons.',
          contentAr:
            'تركيز 1% مثالي لقطع 500–10000 bp، بينما يرفع 2% دقة فصل نواتج الـ PCR الصغيرة (100–500 bp).',
        },
      ],
      specifications: [
        { keyEn: 'Sizing Range', keyAr: 'مدى فصل الأطوال', valueEn: '50 bp – 20,000 bp (0.8–2.5% Gel)', valueAr: '50 إلى 20,000 زوج قاعدي (bp)' },
      ],
    },
    {
      id: 'elec_interlock_safety_lid',
      nameEn: 'Magnetic HV-Break Safety Lid & Condensation-Free Viewing Dome',
      nameAr: 'غطاء الأمان المغناطيسي القاطع للجهد العالي (HV Interlock Safety Lid)',
      subtitleEn: 'Mechanically isolates banana plugs on lift to guarantee zero electric shock hazard',
      subtitleAr: 'يفصل الدارة الكهربائية تلقائياً لحظة رفعه لمنع الصعق بالجهد العالي داخل البفر الموصل',
      roleType: 'core',
      visualKey: 'safety',
      descriptionEn:
        'Vented transparent safety cover featuring recessed shrouded HV connectors that disengage both anode and cathode leads automatically the instant the lid is lifted from the buffer tank.',
      descriptionAr:
        'غطاء حماية شفاف مهوّى مزود بموصلات معزولة تغلق الدارة الكهربائية حصراً عند استقراره الكامل على الحوض، وتمنع أي تماس عرضي مع محلول البفر الموصل أثناء التشغيل.',
      informationSections: [
        {
          id: 'hv_safety',
          titleEn: 'Wet-Bench Electrical Hazard Shield',
          titleAr: 'حماية المختبر الرطب من الجهد العالي',
          contentEn:
            'Never bypass lid interlocks with external jumper leads; conductive buffer spills on wet benches carry serious shock risk above 50 V DC.',
          contentAr:
            'يمنع تجاوز قفل الغطاء أو لمس الحوض بيد مبللة لأن محلول TAE/TBE موصل جيد للكهرباء.',
        },
      ],
      specifications: [
        { keyEn: 'Safety Interlock', keyAr: 'قفل الأمان', valueEn: 'IEC 61010 Dual-Pole Lid-Off Cutout', valueAr: 'فصل ثنائي القطب عند فتح الغطاء' },
      ],
    },
    {
      id: 'elec_blue_led_imager',
      nameEn: '470 nm Safe Blue-LED / UV Gel Transilluminator & Band Sizing Imager',
      nameAr: 'وحدة التصوير والترحيل الطيفي بإضاءة LED الزرقاء الآمنة / UV (Gel Doc Imager)',
      subtitleEn: 'Non-mutagenic 470 nm excitation eliminating DNA nicking & UV eye hazards',
      subtitleAr: 'تقيس شدة وسطوع الحزم وتطابق أطوالها مع الـ DNA Ladder دون إتلاف الحمض النووي',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Darkroom gel documentation hood pairing non-damaging 470 nm blue LED transillumination (and dual 302 nm UV option) with an amber emission filter and CMOS camera to document crisp bp ladder calibrations.',
      descriptionAr:
        'وحدة توثيق وتصوير الهلام مزودة بإضاءة LED زرقاء آمنة (470 nm) لا تكسر سلاسل الـ DNA، ومرشح كهرماني وكاميرا رقمية لالتقاط صور عالية التباين وحساب الوزن الجزيئي لكل حزمة آلياً.',
      informationSections: [
        {
          id: 'safe_dyes',
          titleEn: 'Replacing Mutagenic Ethidium Bromide',
          titleAr: 'بدائل بروميد الإيثيديوم الآمنة',
          contentEn:
            'Blue-LED excitation paired with SYBR Safe/GelRed avoids UV skin/eye burns and hazardous carcinogenic EtBr solid waste.',
          contentAr:
            'الاعتماد على إضاءة 470 nm مع صبغات SYBR Safe يلغي مخاطر الأشعة فوق البنفسجية وبروميد الإيثيديوم المسرطن.',
        },
      ],
      specifications: [
        { keyEn: 'Excitation / Filter', keyAr: 'مصدر الإثارة والمرشح', valueEn: '470 nm Safe Blue-LED / 530 nm Amber CMOS', valueAr: 'LED أزرق آمن 470 nm | كاميرا CMOS' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_elec_psu', x: 0.78, y: 0.42, componentId: 'elec_hv_power_supply', labelEn: '300V Power Supply', labelAr: 'مصدر الجهد 300V', roleType: 'core' },
    { id: 'hs_elec_tank', x: 0.34, y: 0.56, componentId: 'elec_submerged_tank_electrodes', labelEn: 'Tank & Pt Electrodes', labelAr: 'الحوض وأقطاب البلاتين', roleType: 'core' },
    { id: 'hs_elec_gel', x: 0.34, y: 0.48, componentId: 'elec_agarose_gel_cassette', labelEn: 'Agarose Gel & Comb', labelAr: 'هلام الآغاروز والسلم', roleType: 'core' },
    { id: 'hs_elec_lid', x: 0.34, y: 0.30, componentId: 'elec_interlock_safety_lid', labelEn: 'HV Interlock Lid', labelAr: 'غطاء الأمان القاطع', roleType: 'core' },
    { id: 'hs_elec_img', x: 0.62, y: 0.68, componentId: 'elec_blue_led_imager', labelEn: '470nm Gel Imager', labelAr: 'كاشف التصوير 470nm', roleType: 'core' },
  ],
};

export const MEDICAL_DIAGNOSTIC_INSTRUMENTS: Instrument[] = [
  GENERIC_CBC_HEMATOLOGY_DATA,
  GENERIC_COAGULATION_ANALYZER_DATA,
  GENERIC_CLINICAL_CHEMISTRY_DATA,
  GENERIC_CLIA_ELISA_ANALYZER_DATA,
  GENERIC_ABG_ISE_ANALYZER_DATA,
  GENERIC_DNA_RNA_EXTRACTOR_DATA,
  GENERIC_PCR_THERMAL_CYCLER_DATA,
  GENERIC_QPCR_CYCLER_DATA,
  GENERIC_ELECTROPHORESIS_SYSTEM_DATA,
];
