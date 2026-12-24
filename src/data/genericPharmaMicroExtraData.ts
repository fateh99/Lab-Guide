import { Instrument } from '../types/models';

/**
 * ============================================================================
 * EXTENDED PHARMACEUTICAL, ADVANCED PHYSICAL QC & MICROBIOLOGY SUITE
 * 1. Automated 6-Cell Franz Vertical Diffusion Tester (generic_franz_diffusion_tester)
 * 2. Differential Scanning Calorimeter (generic_dsc_thermal_analyzer)
 * 3. Dynamic Light Scattering & Zeta Potential Analyzer (generic_dls_zeta_analyzer)
 * 4. Automated Filter Integrity Tester / PUPSIT (generic_filter_integrity_tester)
 * 5. Vaporized Hydrogen Peroxide (VHP) Bio-Decontamination Unit (generic_vhp_biodecontamination_unit)
 * ============================================================================
 */

export const GENERIC_FRANZ_DIFFUSION_TESTER_DATA: Instrument = {
  id: 'generic_franz_diffusion_tester',
  nameEn: 'Automated 6-Cell Franz Vertical Diffusion & Semisolid Release System (IVRT / IVPT)',
  nameAr: 'جهاز خلايا فرانز الآلي لتحرر المستحضرات الموضعية والنفاذية الجلدية (Franz Diffusion IVRT/IVPT)',
  techniqueEn: 'Thermostatted Vertical Membrane Permeation & Automated Aliquot Sampling (USP <1724>)',
  techniqueAr: 'الانتشار الغشائي العمودي المضبوط حرارياً وأخذ العينات الآلي (USP <1724>)',
  taglineEn: 'Semisolid Creams, Gels, Ointments & Transdermal Patch Release Kinetics at 32.0 ± 0.5 °C (FDA SUPAC-SS)',
  taglineAr: 'تقييم حركية تحرر المراهم والكريمات واللصاقات الجلدية عبر الأغشية الحيوية بدقة 32.0 ± 0.5 °C',
  descriptionEn:
    'Compendial 6-cell automated Vertical Diffusion Cell (Franz Cell) workstation engineered per USP <1724> and FDA SUPAC-SS for In-Vitro Release Testing (IVRT) and In-Vitro Permeation Testing (IVPT) of topical creams, ointments, transdermal patches, and ophthalmic gels. Six borosilicate water-jacketed diffusion cells lock synthetic or biological membranes between upper dosage donor chambers and lower stirred receptor media heated via a circulating thermostatic bath (32.0 °C skin / 37.0 °C mucosal), while a 6-channel robotic syringe pump draws timed aliquots into HPLC vials with automatic fresh buffer replacement.',
  descriptionAr:
    'محطة مخبرية أوتوماتيكية سداسية الخلايا لاختبارات التحرر الدوائي في الزجاج (IVRT) والنفاذية عبر الأغشية (IVPT) للمستحضرات نصف الصلبة كالكريمات والمراهم والهلامات واللصاقات عبر الجلد وفق USP <1724> ودليل FDA SUPAC-SS. تتكون من ست خلايا زجاجية مزدوجة الجدار (Franz Jacketed Cells) تثبت فيها الأغشية بين حجرة المانح العلوية وحجرة المستقبل المحركة مغناطيسياً عند 32.0 ± 0.5 °C، مع حاقن سداسي القنوات يسحب العينات آلياً إلى قوارير HPLC ويعوّض الوسط الطازج لحظياً دون فقاعات هواء.',
  workflowStepsEn: [
    'Receptor Media Degassing & Bath Stabilization: Equilibrate degassed hydro-alcoholic or PBS receptor medium in the circulating water bath to 32.0 ± 0.5 °C (skin surface) or 37.0 ± 0.5 °C',
    'Membrane Pre-Soaking & Bubble-Free Clamping: Hydrate synthetic 0.45 µm PTFE/nylon or excised membrane, mount flat onto the receptor orifice, and clamp the donor ring tightly',
    'Infinite-Dose Semisolid Application: Apply ~300 mg topical formulation evenly inside the donor wafer cavity, record exact differential weight, and occlude with a PTFE/Parafilm cap',
    'Synchronized Magnetic Stirring & Robotic Sampling: Stir receptor chambers at 600 rpm; automated syringe manifold pulls timed 0.5–1.0 mL aliquots (e.g., 0.5, 1, 2, 4, 6 h) into sealed HPLC vials and replenishes fresh media',
    'Higuchi √t Regression & SUPAC-SS Statistics: Quantify aliquots via HPLC-UV/PDA, plot cumulative amount released (Q, µg/cm²) vs. √t, and verify Lot-to-Lot slope equivalence (75%–133% confidence interval)',
  ],
  workflowStepsAr: [
    'نزع غازات وسط الاستقبال وتثبيت حرارة الحمام: تجهيز المحلول المنظم المنزوع الغازات وتدويره حول قمصان الخلايا حتى تستقر الحرارة عند 32.0 ± 0.5 °C لسطح الجلد',
    'ترطيب الغشاء وتثبيته دون أي فقاعة هواء: غمر الغشاء الاصطناعي (0.45 µm) في الوسط ثم فرده فوق فوهة المستقبل وربط مشبك التثبيت المعدني بإحكام',
    'تطبيق الجرعة الموضعية الموزونة بدقة: وضع ~300 mg من الكريم أو المرهم داخل حلقة المانح دون فراغات هوائية وتغطيته لمنع تبخر السواغات المتطايرة',
    'التحريك المغناطيسي وسحب العينات الآلي: تشغيل القضبان المغناطيسية بسرعة 600 rpm وبرمجة الحاقن لسحب عينات زمنية إلى قوارير الـ HPLC مع التعويض التلقائي الفوري',
    'تحليل منحنى هيغوتشي (√t) ومقارنة SUPAC-SS: قياس التركيز على HPLC وحساب معدل التدفق الثابت (µg/cm²/h) وميل التحرر للتحقق من التكافؤ التشغيلي',
  ],
  components: [
    {
      id: 'franz_jacketed_cell_bank',
      nameEn: '6-Position Jacketed Borosilicate Franz Cell Bank & Magnetic Stirrer',
      nameAr: 'صف خلايا فرانز الزجاجية الست المبردة/المسخنة مع قاعدة التحريك المغناطيسي',
      subtitleEn: 'Precision 1.77 cm² orifice cells with stainless pinch clamps & PTFE stir bars',
      subtitleAr: 'خلايا زجاجية بفتحة قياسية 1.77 cm² ومشابك فولاذية وبراغيث تحريك بسرعة موحدة',
      roleType: 'core',
      visualKey: 'cell',
      descriptionEn:
        'Six precision-ground borosilicate vertical diffusion cells (12–15 mL receptor volume, 15 mm / 1.77 cm² diffusion area) mounted in an anodized warming block with synchronized 6-zone brushless magnetic stir drives.',
      descriptionAr:
        'ست خلايا زجاجية مزدوجة القميص بفتحة انتشار معايرة (قطر 15 mm / مساحة 1.77 cm²) ومشبك فولاذي محكم، مثبتة فوق قاعدة تحريك مغناطيسية متزامنة السرعة لجميع الخلايا.',
      informationSections: [
        {
          id: 'bubble_purge',
          titleEn: 'Angled Side-Arm Bubble Elimination',
          titleAr: 'طرد الفقاعات تحت الغشاء عبر الذراع المائل',
          contentEn:
            'Any micro-bubble trapped beneath the membrane blocks active drug diffusion area; the sloped sampling arm and degassed media purge pockets completely.',
          contentAr:
            'تحجب أي فقاعة هواء عالقة أسفل الغشاء جزءاً من مساحة الانتشار وتشوّه النتائج؛ يتيح الذراع الجانبي المائل طرد الفقاعات بسهولة تامة.',
        },
      ],
      specifications: [
        { keyEn: 'Membrane Orifice Area', keyAr: 'مساحة غشاء الانتشار', valueEn: '1.77 cm² (15 mm) ± 1% tolerance', valueAr: '1.77 سم² (قطر 15 مم)' },
      ],
    },
    {
      id: 'franz_circulating_heater_block',
      nameEn: 'Closed-Loop Thermostatic Water Circulator & Heated Manifold',
      nameAr: 'منظم التدوير الحراري المغلق (32.0 / 37.0 °C) ومجمع قمصان التدفئة',
      subtitleEn: 'PID heater-circulator maintaining ±0.2 °C membrane interface stability',
      subtitleAr: 'موزع مياه حراري مغلق يغذي قمصان الخلايا الست بدرجة حرارة ثابتة ±0.2 °C',
      roleType: 'core',
      visualKey: 'heater',
      descriptionEn:
        'Integrated stainless-steel circulating reservoir and insulated distribution manifold supply uniform temperature-regulated fluid sequentially across all six outer cell jackets.',
      descriptionAr:
        'حوض تسخين وتدوير مغلق مزود بمجمع توزيع معزول يضخ الماء المسخن إلى جميع قمصان الخلايا بشكل متساوٍ لمنع تدرج الحرارة بين الخلية الأولى والسادسة.',
      informationSections: [
        {
          id: 'skin_temp',
          titleEn: '32 °C vs 37 °C Clinical Relevance',
          titleAr: 'لماذا 32 °C للجلد و 37 °C للأغشية المخاطية؟',
          contentEn:
            'Human stratum corneum temperature averages 32.0 °C, whereas receptor fluid must be verified via calibrated probe prior to dosing.',
          contentAr:
            'متوسط حرارة سطح الجلد البشري الحي هو 32.0 °C، ويجب التحقق منها بمسبار معاير داخل حجرة المستقبل قبل تطبيق المرهم.',
        },
      ],
      specifications: [
        { keyEn: 'Thermal Stability', keyAr: 'ثبات الحرارة', valueEn: '25.0 – 45.0 °C (±0.2 °C uniformity)', valueAr: '25 – 45 °C بدقة ±0.2 °C' },
      ],
    },
    {
      id: 'franz_autosampler_syringe_pump',
      nameEn: '6-Channel Syringe Autosampler & Media Replenishment Station',
      nameAr: 'وحدة الحقن السداسية الآلية وساحب العينات إلى قوارير HPLC',
      subtitleEn: 'Simultaneous 6-cell aliquot withdrawal and bubble-free fresh buffer refill',
      subtitleAr: 'محقن آلي سداسي القنوات لسحب العينات في التوقيت ذاته وتعويض الوسط الطازج',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Precision stepper-driven 6-syringe manifold paired with PEEK rotary valves aspirates dead-volume flush, dispenses exact sample volumes into capped 2 mL autosampler vials, and returns degassed media.',
      descriptionAr:
        'محقن سحب سداسي متزامن مع صمامات PEEK يسحب الحجم الميت أولاً، ثم ينقل العينة الممثلة بدقة إلى حامل قوارير HPLC ويعيد حقن وسط طازج منزوع الغازات.',
      informationSections: [
        {
          id: 'aliquot_corr',
          titleEn: 'Cumulative Concentration Dilution Correction',
          titleAr: 'تصحيح التخفيف المتراكم في حساب الجرعة المتحررة',
          contentEn:
            'Because each sampled volume is replaced with fresh blank receptor medium, algorithms accumulate previously withdrawn drug mass in total release Qt.',
          contentAr:
            'بما أن كل سحب يُعوّض بوسط خالٍ من الدواء، تضاف كتلة الدواء المسحوبة في النقاط السابقة إلى الكتلة التراكمية المتحررة Qt.',
        },
      ],
      specifications: [
        { keyEn: 'Sampling Precision', keyAr: 'دقة حجم السحب', valueEn: '0.2 – 2.0 mL (< 0.5% RSD across 6 channels)', valueAr: '0.2 – 2.0 مل (< 0.5% RSD)' },
      ],
    },
    {
      id: 'franz_touch_controller_rack',
      nameEn: 'IVRT Protocol Touch Controller & 6×10 Vial Collector Tray',
      nameAr: 'شاشة برمجة بروتوكول التحرر وصينية تجميع العينات (60 قارورة)',
      subtitleEn: '21 CFR Part 11 audit-trailed timepoints, RPM logs & Higuchi slope reporter',
      subtitleAr: 'لوحة تحكم بلمس لإدارة الأزمنة والسرعة وتصدير بيانات SUPAC-SS',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Color capacitive controller stores validated IVRT/IVPT schedules up to 12 timepoints across 6 rows of 2 mL septum vials, logging stir speed and receptor temperature per draw.',
      descriptionAr:
        'شاشة رقمية تتيح برمجة حتى 12 نقطة زمنية (60 قارورة)، مع توثيق درجة الحرارة وسرعة التحريك في كل لحظة سحب وتصدير التقارير وفق GMP.',
      informationSections: [
        {
          id: 'higuchi_fit',
          titleEn: 'Higuchi √t Linearity Gate',
          titleAr: 'شرط الخطية وفق نموذج هيغوتشي',
          contentEn:
            'USP <1724> stipulates cumulative release per cm² vs square root of time (√t) must achieve R² ≥ 0.97 across steady-state sampling points.',
          contentAr:
            'يشترط دستور USP <1724> أن يحقق الرسم البياني للتحرر مقابل الجذر التربيعي للزمن معامل ارتباط R² ≥ 0.97.',
        },
      ],
      specifications: [
        { keyEn: 'Vial Capacity', keyAr: 'سعة القوارير', valueEn: '60 × 2 mL Crimp/Screw HPLC Vials', valueAr: '60 قارورة HPLC بسعة 2 مل' },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hotspot_franz_cells',
      x: 0.36,
      y: 0.38,
      componentId: 'franz_jacketed_cell_bank',
      roleType: 'core',
      labelEn: '6 Jacketed Franz Diffusion Cells',
      labelAr: 'صف خلايا فرانز الزجاجية الست',
    },
    {
      id: 'hotspot_franz_circulator',
      x: 0.18,
      y: 0.56,
      componentId: 'franz_circulating_heater_block',
      roleType: 'core',
      labelEn: '32.0 °C Thermostatic Circulator',
      labelAr: 'حمام التدوير الحراري 32.0 °C',
    },
    {
      id: 'hotspot_franz_autosampler',
      x: 0.68,
      y: 0.42,
      componentId: 'franz_autosampler_syringe_pump',
      roleType: 'core',
      labelEn: '6-Channel Robotic Syringe Pump',
      labelAr: 'وحدة الحقن السداسية وسحب العينات',
    },
    {
      id: 'hotspot_franz_controller',
      x: 0.72,
      y: 0.70,
      componentId: 'franz_touch_controller_rack',
      roleType: 'optional_config',
      labelEn: 'IVRT Controller & Vial Collector',
      labelAr: 'شاشة البرمجة وحامل القوارير (60)',
    },
  ],
};

export const GENERIC_DSC_THERMAL_ANALYZER_DATA: Instrument = {
  id: 'generic_dsc_thermal_analyzer',
  nameEn: 'Differential Scanning Calorimeter (Modulated DSC Thermal Analyzer)',
  nameAr: 'جهاز المسح الحراري التفاضلي (DSC Thermal Analyzer — USP <891> / ISO 11357)',
  techniqueEn: 'Heat-Flux Differential Scanning Calorimetry & Polymorph/Crystallinity Profiling',
  techniqueAr: 'المسعّر الماسح التفاضلي لتدفق الحرارة ودراسة التعدد الشكلي البلوري والتزجج (Tg / Tm)',
  taglineEn: 'API Polymorphism, Glass Transition (Tg), Melting Enthalpy (ΔHm), Purity & Polymer Crystallinity (-90 to 725 °C)',
  taglineAr: 'تعيين درجة التزجج Tg ونقطة الانصهار والتبلور % واختبار التوافق الدوائي (API-Excipient) بدقة الميكروواط',
  descriptionEn:
    'Research- and QC-grade heat-flux Differential Scanning Calorimeter (DSC) compliant with USP <891>, EP 2.2.34, ASTM D3418, and ISO 11357. A machined constantan thermoelectric disk inside a silver furnace cell continuously measures differential heat flow (mW / W/g) between a sealed aluminum sample pan (2–10 mg) and an inert empty reference pan across ultra-linear or modulated heating/cooling ramps (-90 °C to +725 °C). Indispensable in pharmaceuticals for polymorph screening, glass transition (Tg) of amorphous solid dispersions, API-excipient thermal compatibility, and polymer HDPE/PP crystallinity (%Xc).',
  descriptionAr:
    'جهاز المسح الحراري التفاضلي لتدفق الحرارة (Heat-Flux DSC) المطابق لدستور USP <891> و EP 2.2.34 ومواصفة ASTM D3418 / ISO 11357. يقيس الجهاز فرق التدفق الحراري (بالميلي واط) بدقة ميكرو-واطية بين كبسولة ألمنيوم محكمة تحتوي العينة (2–10 mg) وكبسولة مرجعية فارغة فوق قرص كونستانتان داخل فرن فضي مبرمج من -90 °C حتى +725 °C، مما يتيح تحديد الأشكال البلورية المتعددة (Polymorphs)، درجة التزجج Tg، نقاوة المادة الفعالة، وتبلور البوليمرات والعبوات.',
  workflowStepsEn: [
    'Indium/Zinc Cell Constant & Temperature Calibration: Run high-purity Indium reference pan (Tm = 156.60 °C, ΔHf = 28.58 J/g) to verify baseline flatness, onset accuracy, and cell enthalpy constant',
    'Hermetic Pan Crimping & Micro-Weighing: Weigh 3.0–8.0 mg API, excipient, or polymer pellet to ±0.01 mg into a Tzero aluminum pan and crimp lid using precision press (pinhole lid if volatiles vent)',
    'Autosampler Tray Loading & Dry N₂ Purge: Place sample and empty matched reference pans onto the robotic carousel tray; establish 50 mL/min ultra-pure dry Nitrogen cell purge',
    'Heat-Cool-Heat Thermal Ramp Program: Execute controlled ramp (typically 10 °C/min; or Modulated DSC ±0.5 °C/60 s) while recording endothermic melting and exothermic crystallization peaks',
    'Enthalpy Integration & Crystallinity Evaluation: Integrate peak area ΔHm (J/g) between extrapolated baseline tangents to extract Onset Tm, Glass Transition Tg midpoint, or % Crystallinity (Xc)',
  ],
  workflowStepsAr: [
    'المعايرة بمعدن الإنديوم القياسي: فحص خلية الفرن بكبسولة Indium نقي (156.60 °C، إنثالبي 28.58 J/g) لضبط ثابت التدفق الحراري ودقة الحرارة',
    'وزن العينة وكبس كبسولة الألمنيوم (Pan Crimping): وزن 3.0–8.0 mg بدقة ميكروغرامية داخل كبسولة ألمنيوم وإغلاقها بمكبس العيار المعياري',
    'التحميل في الملقم الآلي وتمرير النيتروجين الجاف: وضع الكبسولة في صينية الروبوت وضبط غاز التطهير الجاف N₂ بمعدل 50 mL/min لمنع الأكسدة والتكثف',
    'تشغيل برنامج التسخين والتبريد المبرمج: مسح حراري بمعدل 10 °C/min (أو النمط المعدّل MDSC) وتسجيل قمم الامتصاص والانبعاث الحراري بالميلي واط',
    'تكامل المساحة وحساب Tg ودرجة التبلور (%Xc): حساب إنثالبي الانصهار ΔHm وتعيين بداية الانصهار ونسبة التبلور أو التوافق الكيميائي للسواغات',
  ],
  components: [
    {
      id: 'dsc_silver_thermoelectric_cell',
      nameEn: 'Silver Micro-Furnace & Constantan Thermoelectric Heat-Flux Disk',
      nameAr: 'الفرن الفضي المعزول وقرص القياس الحراري التفاضلي (Constantan Sensor)',
      subtitleEn: 'Dual sample/reference thermocouple platforms with sub-0.2 µW baseline noise',
      subtitleAr: 'حجرة قياس فضية ثنائية المنصات تقيس فرق التدفق الحراري بدقة 0.2 ميكروواط',
      roleType: 'core',
      visualKey: 'heater',
      descriptionEn:
        'Low-mass pure silver block encloses raised Sample (S) and Reference (R) platforms welded directly onto an area-calibrated Constantan-Chromel thermocouple disk inside a motorized nitrogen-purged lid dome.',
      descriptionAr:
        'كتلة تسخين من الفضة عالية التوصيل تضم منصتين مرتفعتين للعينة والمرجع مثبتتين على قرص مزدوج حراري فائق الاستجابة تحت غطاء آلي محكم معزول بغاز النيتروجين.',
      informationSections: [
        {
          id: 'tzero_tech',
          titleEn: 'Sensor Capacitance & Resistance Compensation',
          titleAr: 'تعويض السعة الحرارية للحصول على قمم حادة',
          contentEn:
            'Dynamic Tzero baseline calibration eliminates pan mass mismatch, resolving tightly adjacent polymorphic transitions less than 2 °C apart.',
          contentAr:
            'يعوض الحساس ديناميكياً فوارق السعة الحرارية بين الكبسولتين، مما يفصل القمم البلورية المتقاربة بفارق أقل من درجتين مئويتين.',
        },
      ],
      specifications: [
        { keyEn: 'Calorimetric Sensitivity / Precision', keyAr: 'الدقة والحساسية الحرارية', valueEn: '±0.05% Enthalpy | ±0.02 °C Temp Precision', valueAr: '±0.05% إنثالبي | ±0.02 °C حرارة' },
      ],
    },
    {
      id: 'dsc_robotic_pan_autosampler',
      nameEn: '50-Position Robotic Aluminum Pan Carousel & Pneumatic Gripper',
      nameAr: 'الملقم الآلي الدوار لكبسولات الألمنيوم (50 موضعاً) وذراع الالتقاط',
      subtitleEn: 'Automated unattended Day/Night queuing of Tzero sample & reference pans',
      subtitleAr: 'ذراع روبوتية تنقل الكبسولات بدقة ميكرومترية إلى منصتي الفرن ذهاباً وإياباً',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Precision stepper-driven X-Z-theta robotic arm lifts crimped 40 µL aluminum crucibles from a 50-position indexed tray and centers them gently onto the delicate furnace thermocouple pedestals.',
      descriptionAr:
        'ملقم دوار يتسع لـ 50 كبسولة عينة ومرجع، مزود بذراع خطاف دقيقة تفتح غطاء الفرن الفضي آلياً وتضع الكبسولة تماماً في مركز منصة الحساس دون خدشها.',
      informationSections: [
        {
          id: 'pan_crimping',
          titleEn: 'Thermal Contact & Flat Bottoms',
          titleAr: 'أهمية استواء قاع الكبسولة',
          contentEn:
            'Non-flat or deformed pan bottoms introduce thermal contact resistance that broadens melting peaks and shifts onset temperatures upward.',
          contentAr:
            'يسبب انبعاج قاع كبسولة الألمنيوم مقاومة للانتقال الحراري تؤدي لتوسيع القمة وإزاحة نقطة الانصهار الظاهرية نحو درجات أعلى.',
        },
      ],
      specifications: [
        { keyEn: 'Tray Capacity', keyAr: 'سعة الملقم', valueEn: '50 Sample + 5 Reference Positions', valueAr: '50 موضع عينة + 5 مراجع' },
      ],
    },
    {
      id: 'dsc_intercooler_chiller_module',
      nameEn: 'Closed-Loop Mechanical Refrigerated Cooling System (RCS -90 °C)',
      nameAr: 'وحدة التبريد الميكانيكي المدمجة (-90 °C RCS Intercooler)',
      subtitleEn: 'Two-stage cascade cryochiller enabling sub-ambient Tg & rapid cool-down',
      subtitleAr: 'ضواغط تبريد ثنائية المرحلة تتيح القياس تحت الصفر وتبريد الفرن بسرعة',
      roleType: 'core',
      visualKey: 'cooler',
      descriptionEn:
        'Cryogenic two-stage mechanical refrigeration heat-exchanger couples around the silver furnace flange via flexible insulated gas-tight transfer line, enabling controlled cooling down to -90 °C without liquid nitrogen.',
      descriptionAr:
        'مبرد ميكانيكي مدمج ثنائي المرحلة متصل بغطاء الفرن عبر خط معزول، يتيح قياس التحول الزجاجي للبوليمرات والدهون دون الحاجة لتعبئة النيتروجين السائل.',
      informationSections: [
        {
          id: 'cooling_rate',
          titleEn: 'Controlled Cooling Crystallization',
          titleAr: 'أهمية التبريد المتحكم به في البوليمرات',
          contentEn:
            'Erase thermal history on Heat 1, cool at fixed -10 °C/min to observe crystallization exotherm Tc, then measure intrinsic crystallinity on Heat 2.',
          contentAr:
            'يزيل التسخين الأول التاريخ الحراري، ويقيس التبريد الثابت حرارة التبلور Tc قبل قياس البنية الأصلية في التسخين الثاني.',
        },
      ],
      specifications: [
        { keyEn: 'Operating Temperature Range', keyAr: 'المدى الحراري', valueEn: '-90 °C to +550 °C (725 °C ambient head)', valueAr: 'من -90 °C إلى +550 °C' },
      ],
    },
    {
      id: 'dsc_controller_thermogram_ui',
      nameEn: 'Thermogram Status Console & Mass-Flow N₂ Purge Manifold',
      nameAr: 'وحدة عرض المخطط الحراري ومنظم غاز التطهير (MFC Nitrogen Purge)',
      subtitleEn: 'Live heat-flow thermogram preview, MFC purge lock & enthalpy calculation',
      subtitleAr: 'شاشة عرض فورية لمنحنى التدفق الحراري مع ضوابط تدفق النيتروجين 50 mL/min',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Front capacitive OLED panel visualizes live heat flow vs temperature curves alongside dual-channel digital mass flow controllers locking inert N₂/He purge rates.',
      descriptionAr:
        'شاشة تفاعلية تعرض منحنى التغير الحراري لحظياً وتتحكم بـ MFC لضبط تدفق غاز التطهير وحماية الحساس عند درجات الحرارة المرتفعة.',
      informationSections: [
        {
          id: 'm_dsc',
          titleEn: 'Modulated DSC Separation',
          titleAr: 'فصل الإشارات العكوسة وغير العكوسة',
          contentEn:
            'Superimposing a sinusoidal temperature wave separates reversible heat capacity (Tg) from non-reversible kinetic events like curing or cold crystallization.',
          contentAr:
            'يفصل التسخين المعدّل التغيرات العكوسة كـ Tg عن التفاعلات غير العكوسة مثل التبخر أو التحلل الكيميائي المتزامن.',
        },
      ],
      specifications: [
        { keyEn: 'Dynamic Baseline Range', keyAr: 'نطاق التدفق الحراري', valueEn: '±500 mW dynamic heat flow readout', valueAr: '±500 ميلي واط ديناميكياً' },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hotspot_dsc_furnace',
      x: 0.36,
      y: 0.44,
      componentId: 'dsc_silver_thermoelectric_cell',
      roleType: 'core',
      labelEn: 'Silver Heat-Flux Furnace Cell',
      labelAr: 'الفرن الفضي وحساس التدفق الحراري',
    },
    {
      id: 'hotspot_dsc_autosampler',
      x: 0.34,
      y: 0.24,
      componentId: 'dsc_robotic_pan_autosampler',
      roleType: 'core',
      labelEn: '50-Pan Robotic Autosampler',
      labelAr: 'الملقم الآلي لكبسولات الألمنيوم',
    },
    {
      id: 'hotspot_dsc_chiller',
      x: 0.76,
      y: 0.56,
      componentId: 'dsc_intercooler_chiller_module',
      roleType: 'core',
      labelEn: 'RCS -90 °C Cryo Intercooler',
      labelAr: 'مبرد RCS الميكانيكي (-90 °C)',
    },
    {
      id: 'hotspot_dsc_ui',
      x: 0.46,
      y: 0.72,
      componentId: 'dsc_controller_thermogram_ui',
      roleType: 'optional_config',
      labelEn: 'Thermogram Console & N₂ MFC',
      labelAr: 'شاشة المنحنى الحراري ومنظم النيتروجين',
    },
  ],
};

export const GENERIC_DLS_ZETA_ANALYZER_DATA: Instrument = {
  id: 'generic_dls_zeta_analyzer',
  nameEn: 'Dynamic Light Scattering & Zeta Potential Nanoparticle Analyzer (DLS / ELS)',
  nameAr: 'محلل تشتت الضوء الديناميكي والجهد السطحي للجسيمات النانوية (DLS / Zeta Potential)',
  techniqueEn: 'Non-Invasive Backscatter DLS (173°) & Laser Doppler Electrophoresis (USP <430> / <432> / ISO 22412)',
  techniqueAr: 'التشتت الضوئي الديناميكي العكسي (173°) والرحلان الكهربائي الليزري للجسيمات النانوية (0.3 nm – 10 µm)',
  taglineEn: 'Lipid Nanoparticles (LNP/mRNA), Biologic Monoclonal Antibody Aggregation, Polydispersity (PDI) & Colloidal Zeta Potential',
  taglineAr: 'توصيف الحجم النانومتري للجسيمات الشحمية LNP وتكتل الأجسام المضادة والجهد الكهربائي السطحي (±200 mV)',
  descriptionEn:
    'Dual-mode sub-micron nanoparticle and macromolecule characterization benchtop analyzer (Malvern Zetasizer Ultra class) aligned with USP <430> / ISO 22412 (DLS) and USP <432> / ISO 13099 (Zeta Potential). Combines a temperature-controlled (0–90 °C) cell chamber, stabilized 633 nm / 532 nm solid-state laser, Multi-Angle / 173° Non-Invasive Backscatter (NIBS) avalanche photodiode (APD) detector, and Phase Analysis Light Scattering (M3-PALS) folded capillary electrophoresis module to determine hydrodynamic Z-average diameter (0.3 nm – 10 µm), Polydispersity Index (PDI), and colloidal stability Zeta potential.',
  descriptionAr:
    'جهاز فائق الحساسية لتوصيف الجسيمات النانوية والغرويات والجزيئات الحيوية وفق USP <430> و ISO 22412 (لتشتت الضوء الديناميكي DLS) و USP <432> و ISO 13099 (لجهد زيتا). يجمع بين تقنية تشتت الضوء الديناميكي (DLS) بالارتداد الخلفي 173° لقياس القطر الهيدروديناميكي من 0.3 نانومتر حتى 10 ميكرومتر ومؤشر التشتت PDI، وتقنية تحليل الطور بالليزر M3-PALS لقياس الجهد السطحي (Zeta Potential) داخل خلية شعرية مطوية بأقطاب ذهبية لتقييم ثبات اللقاحات الشحمية LNP، المستحلبات الوريدية، والمستحضرات الحيوية.',
  workflowStepsEn: [
    'Diluent Filtration & Bubble-Free Cuvette Loading: Filter dispersion buffer (10 mM NaCl or PBS) through 0.02–0.2 µm syringe filter; load sample cleanly into low-volume quartz cuvette or gold-electrode folded capillary zeta cell',
    'Temperature Equilibration (25.0 °C ± 0.1 °C): Insert cell into Peltier thermal chamber; equilibrate 60–120 s because solvent viscosity (η) depends strongly on temperature in Stokes-Einstein equation',
    'Automated Laser Attenuation & Cell Position Focus: Instrument optimizes ND laser attenuator and translates NIBS optics inside cuvette wall to avoid multiple scattering in concentrated colloids',
    'DLS Correlogram & NIBS Photon Counting: APD detector records Brownian intensity fluctuations (µs–ms) to compute autocorrelation decay rate (Γ = D_t q²) and Z-Average / PDI',
    'M3-PALS Zeta Potential Electrophoresis (Optional): Apply alternating electric field across cell electrodes; measure electrophoretic mobility via Doppler frequency shift to determine surface charge mV',
  ],
  workflowStepsAr: [
    'ترشيح المذيب وتعبئة الكوفيت الخالية من الفقاعات: ترشيح المحلول الحامل بفلتر 0.2 µm لتفادي أي غبار كبير يشوّه التشتت، وتعبئة خلية الكوارتز أو الخلية الشعرية الذهبية بدقة',
    'الاستقرار الحراري الدقيق (25.0 °C): وضع الخلية في حجرة بيلتيير والانتظار 60–120 ثانية لأن لزوجة الوسط η حساسة جداً للحرارة في معادلة ستوكس-أينشتاين',
    'التوهين الليزري وتحديد موضع البؤرة التلقائي: يضبط الجهاز شدة الليزر (Attenuator) ويقرب نقطة القياس من الجدار عند التراكيز العالية لمنع التشتت المتعدد',
    'قياس منحنى الارتباط الذاتي (DLS Correlogram): يرصد كاشف APD ذبذبات الضوء الناتجة عن الحركة البراونية لحساب معامل الانتشار والقطر المتوسط (Z-Average) ومؤشر التجانس PDI',
    'الرحلان الليزري لقياس جهد زيتا (M3-PALS): تطبيق حقل كهربائي متناوب عبر أقطاب الذهب لحساب سرعة هجرة الجسيمات والجهد الكهربائي السطحي بالميلي فولت',
  ],
  components: [
    {
      id: 'dls_laser_nibs_optics',
      nameEn: '633 nm He-Ne Laser, Dual-Attenuator & 173° NIBS APD Optical Deck',
      nameAr: 'ليزر 633 nm وموّهِن الشدة التلقائي وكاشف الفوتونات المبعثرة (173° NIBS APD)',
      subtitleEn: 'Non-invasive backscattering at 173° + 90°/13° multi-angle correlator optics',
      subtitleAr: 'منظومة بصرية معزولة تقيس التشتت الخلفي 173° لتغطية التراكيز المخففة والمركزة',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'Thermally stabilized 633 nm / 4 mW laser illuminates the cell through an 11-step neutral-density attenuator wheel while an ultra-fast Avalanche Photodiode (APD) feeds a 4,000-channel digital correlator.',
      descriptionAr:
        'مصدر ليزر مستقر الطول الموجي (633 nm) مع عجلة توهين من 11 درجة، وكاشف فائق السرعة للفوتونات المفردة (APD) متصل بمحلل ارتباط رقمي فوري.',
      informationSections: [
        {
          id: 'nibs_benefit',
          titleEn: 'Why 173° Backscatter?',
          titleAr: 'ميزة زاوية التشتت الخلفي 173°',
          contentEn:
            'Measuring scattered light back at 173° near the cuvette front wall shortens beam path through turbid samples, minimizing multiple scattering and dust interference.',
          contentAr:
            'يقصّر القياس الارتدادي قرب جدار الكوفيت المسار الضوئي داخل المحاليل العكرة، مما يمنع تعدد التشتت ويقلل أثر شوائب الغبار الكبيرة.',
        },
      ],
      specifications: [
        { keyEn: 'Particle Size Range', keyAr: 'نطاق قياس الحجم', valueEn: '0.3 nm – 10.0 µm hydrodynamic diameter', valueAr: '0.3 نانومتر – 10.0 ميكرومتر' },
      ],
    },
    {
      id: 'dls_peltier_cuvette_zeta_cell',
      nameEn: '0–90 °C Peltier Cell Bay & Gold-Electrode Folded Capillary Zeta Cell',
      nameAr: 'حجرة الخلية الحرارية (Peltier 0–90 °C) وخلية زيتا الشعرية بأقطاب الذهب',
      subtitleEn: 'High-conductivity thermal melting (Tm/T_agg) & electrophoretic mobility contacts',
      subtitleAr: 'حاضنة بيلتيير دقيقة لتحديد حرارة تكتل البروتين مع أقطاب نحاسية/ذهبية لجهد زيتا',
      roleType: 'core',
      visualKey: 'cell',
      descriptionEn:
        'Spring-loaded gold contact pins energize disposable polycarbonate folded capillary DTS1070 zeta cells inside a hermetically purged 0–90 °C Peltier thermal block for size and protein thermal aggregation ramps.',
      descriptionAr:
        'حجرة خلية محكمة بتبريد وتسخين بيلتيير (0–90 °C) تحتوي تماسات ذهبية لتغذية خلية زيتا الشعرية بالحقل الكهربائي أو تثبيت كوفيت الكوارتز الميكروية (12 µL).',
      informationSections: [
        {
          id: 'zeta_stability',
          titleEn: 'Colloidal Stability Threshold (±30 mV)',
          titleAr: 'دلالة جهد زيتا ±30 mV على الثبات الغروي',
          contentEn:
            'Dispersions with |ζ| > 30 mV generate sufficient electrostatic repulsion to prevent flocculation and Ostwald ripening during shelf life.',
          contentAr:
            'تتمتع المعلقات واللقاحات ذات جهد زيتا المطلق الأكبر من ±30 mV بتنافر كهروستاتيكي كافٍ يمنع تكتل وترسب الجسيمات بمرور الزمن.',
        },
      ],
      specifications: [
        { keyEn: 'Zeta Potential / Thermal Ramp', keyAr: 'نطاق زيتا والحرارة', valueEn: '-200 to +200 mV | 0.0 – 90.0 °C ± 0.1 °C', valueAr: '±200 mV | حرارة 0 – 90 °C ± 0.1 °C' },
      ],
    },
    {
      id: 'dls_digital_correlator_pals',
      nameEn: 'Multi-Tau Digital Correlator & M3-PALS Phase Demodulator Board',
      nameAr: 'معالج الارتباط الضوئي الرقمي ومحلل الطور بالليزر (M3-PALS DSP)',
      subtitleEn: '25 ns sampling resolving multimodal protein dimers & sub-micron peaks',
      subtitleAr: 'بطاقة معالجة رقمية تفصل منحنيات التلاشي الأسي لحساب Z-Avg و PDI والشحنة',
      roleType: 'core',
      visualKey: 'processor',
      descriptionEn:
        'Real-time hardware multi-tau digital correlator computes intensity autocorrelation g²(τ) across decades from 25 ns to seconds, running Non-Negative Least Squares (NNLS) inversion and fast/slow field reversal PALS.',
      descriptionAr:
        'وحدة معالجة سريعة تحسب دالة الارتباط الذاتي g²(τ) بفاصل زمني يصل إلى 25 نانو ثانية وتطبق خوارزميات التوزيع المتعددة وتحليل الطور (M3-PALS) لمنع استقطاب الأقطاب.',
      informationSections: [
        {
          id: 'pdi_meaning',
          titleEn: 'Interpreting Polydispersity Index (PDI)',
          titleAr: 'تفسير مؤشر تعدد التشتت (PDI)',
          contentEn:
            'PDI < 0.05 indicates monodisperse standards, 0.05–0.20 reflects narrow pharmaceutical LNP/liposome batches, and > 0.70 signals broad aggregation.',
          contentAr:
            'يشير PDI < 0.05 إلى تجانس شبه أحادي، و0.05–0.20 مثالي للجسيمات الشحمية LNP، بينما يدل > 0.70 على تشتت واسع أو تكتل.',
        },
      ],
      specifications: [
        { keyEn: 'Minimum Sample Volume', keyAr: 'أقل حجم عينة', valueEn: '12 µL (Low-Volume Quartz) / 750 µL (Zeta)', valueAr: '12 ميكرولتر (حجم) / 750 ميكرولتر (زيتا)' },
      ],
    },
    {
      id: 'dls_front_status_display',
      nameEn: 'Front Optical Alignment Display & Cuvette Lid Interlock',
      nameAr: 'شاشة عرض توزيع الحجم وقفل الأمان الليزري لغطاء الخلية',
      subtitleEn: 'Class 1 Laser Eye-Safe Interlock with live Z-Avg, PDI & Count Rate readout',
      subtitleAr: 'مؤشر ذكي لشدة العد الفوتوني (kcps) وقفل يمنع فتح الغطاء أثناء تشغيل الليزر',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Anodized dark-navy fascia houses a crisp status touchscreen displaying live kcps photon count rate, Z-average nm, PDI, Zeta mV, and laser-safe Class 1 magnetic door interlock.',
      descriptionAr:
        'واجهة أمامية بشاشة عرض للقيم الفورية (Z-Average، PDI، شدة التشتت بالكيلو فوتون/ثا) مع قفل كهرومغناطيسي يطفئ الليزر فور رفع غطاء الحجرة.',
      informationSections: [
        {
          id: 'kcps_qc',
          titleEn: 'Derived Count Rate Diagnostic',
          titleAr: 'تشخيص جودة العينة من معدل العد (kcps)',
          contentEn:
            'Monitoring derived kcps ensures scattered photon intensity stays within linear APD range (100–500 kcps) without detector saturation.',
          contentAr:
            'ضبط معدل العد الضوئي ضمن النطاق الخطي (100–500 kcps) يضمن عدم تشبع الحساس الضوئي وتكرارية عالية للنتائج.',
        },
      ],
      specifications: [
        { keyEn: 'Laser Safety Compliance', keyAr: 'سلامة الليزر', valueEn: 'Class 1 Enclosed IEC 60825-1 Interlock', valueAr: 'فئة 1 آمنة بقفل غطاء تلقائي' },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hotspot_dls_optics',
      x: 0.32,
      y: 0.46,
      componentId: 'dls_laser_nibs_optics',
      roleType: 'core',
      labelEn: '633 nm Laser & 173° NIBS APD',
      labelAr: 'ليزر 633 nm وكاشف التشتت الخلفي 173°',
    },
    {
      id: 'hotspot_dls_cell',
      x: 0.58,
      y: 0.38,
      componentId: 'dls_peltier_cuvette_zeta_cell',
      roleType: 'core',
      labelEn: 'Peltier Bay & Gold Zeta Cell',
      labelAr: 'حجرة بيلتيير وخلية زيتا الذهبية',
    },
    {
      id: 'hotspot_dls_correlator',
      x: 0.72,
      y: 0.58,
      componentId: 'dls_digital_correlator_pals',
      roleType: 'core',
      labelEn: 'Digital Correlator & M3-PALS',
      labelAr: 'معالج الارتباط الرقمي و M3-PALS',
    },
    {
      id: 'hotspot_dls_ui',
      x: 0.48,
      y: 0.72,
      componentId: 'dls_front_status_display',
      roleType: 'optional_config',
      labelEn: 'Size / Zeta Distribution Console',
      labelAr: 'شاشة عرض الحجم والتوزيع ومعدل العد',
    },
  ],
};

export const GENERIC_FILTER_INTEGRITY_TESTER_DATA: Instrument = {
  id: 'generic_filter_integrity_tester',
  nameEn: 'Automated Sterilizing Filter Integrity Tester (Bubble Point, Diffusion & WIT — EU GMP Annex 1 PUPSIT)',
  nameAr: 'جهاز فحص سلامة الفلاتر المعقمة 0.22 µm (نقطة الفقاعة والانتشار — Filter Integrity / PUPSIT)',
  techniqueEn: 'Precision Mass-Flow Pressure Hold, Bubble Point & Water Intrusion Testing (PDA TR 26)',
  techniqueAr: 'اختبار نقطة الفقاعة والانتشار الأمامي واختبار تسرب الماء للفلاتر الغشائية وفق EU GMP Annex 1',
  taglineEn: '0.22 µm / 0.1 µm PES & PVDF Sterilizing Filter Pre-/Post-Use Verification, PUPSIT & Single-Use Biobag Integrity',
  taglineAr: 'التحقق من سلامة فلاتر التعقيم قبل وبعد الاستخدام (PUPSIT) لضمان خلو الحقن والأوساط من أي ثقب مجهري',
  descriptionEn:
    'Aseptic cleanroom stainless-steel Filter Integrity Tester (Sartocheck / Palltronic class) built specifically for Grade A/B/C sterile pharmaceutical filtration lines per EU GMP Annex 1 (PUPSIT — Pre-Use Post-Sterilization Integrity Testing), PDA Technical Report No. 26, and ASTM F316. Using calibrated laminar mass-flow and differential pressure transducers, the console pressurizes a wetted 0.22 µm sterilizing membrane or hydrophobic PTFE vent cartridge with oil-free N₂/air to verify Forward Diffusion (mL/min), automated Bubble Point pressure (bar/psi via Young-Laplace pore equation), and Water Intrusion Testing (WIT).',
  descriptionAr:
    'جهاز مخبري ومعقّم من الفولاذ المقاوم للصدأ 316L لفحص سلامة فلاتر التعقيم الغشائية (0.22 µm / 0.1 µm) في الغرفة البيضاء (White Zone +45 Pa) وفق متطلبات ملحق التصنيع الجيد الأوروبي EU GMP Annex 1 (اختبار ما قبل الاستخدام وبعد التعقيم PUPSIT) وتقرير PDA TR 26. يضغط الجهاز الفلتر المبلل بالماء أو المحلول بغاز نيتروجين/هواء خالٍ من الزيوت لقياس تدفق الانتشار الأمامي (Forward Diffusion) وتحديد نقطة الفقاعة الحرجة (Bubble Point) وحجم الثقب الأقصى وفق معادلة يونغ-لابلاس، إضافة إلى اختبار تسرب الماء (WIT) لفلاتر التهوية الكارهة للماء.',
  workflowStepsEn: [
    'Sterile Filter Wetting & Flush Cycle: Saturate hydrophilic PES/PVDF membrane pores completely with WFI or product buffer for 10 min at recommended flush pressure to eliminate dry spots',
    'Cleanroom Pneumatic Connection: Attach sterile PTFE test tubing with 0.2 µm barrier filter from tester outlet port directly to upstream stainless/polycarbonate filter housing',
    'Upstream Volume Stabilization: Console automatically determines upstream housing headspace volume and equilibrates adiabatic compression temperature drift',
    'Forward Diffusion & Pressure Decay Measurement: Pressurize to 80% of rated Bubble Point (e.g., 2.76 bar); thermal mass-flow sensor measures gas diffusing across liquid-filled pores in mL/min',
    'Automated Bubble Point Detection & 21 CFR Part 11 Release: Step pressure upward smoothly until bulk convective air breaks through the largest pore (e.g., ≥ 3.45 bar / 50 psi for 0.22 µm); print audit-trailed Pass/Fail certificate',
  ],
  workflowStepsAr: [
    'ترطيب وغسل الفلتر بالكامل (WFI Flush): تمرير ماء الحقن WFI عبر غشاء الفلتر 0.22 µm لمدة 10 دقائق لطرد أي جيب هوائي جاف وإشباع المسام تماماً بالماء',
    'توصيل خط الضغط المعقم بالفلتر: ربط خرطوم التوصيل السريع المزود بفلتر حماية إلى المدخل العلوي لبيت الفلتر أو خرطوشة التهوية داخل المنطقة البيضاء',
    'معايرة الحجم العلوي والاستقرار الحراري: يحسب الجهاز آلياً الحجم العلوي لبيت الفلتر وينتظر استقرار الحرارة الناتجة عن انضغاط الغاز',
    'قياس الانتشار الأمامي وثبات الضغط (Diffusion Test): رفع الضغط إلى 80% من نقطة الفقاعة (مثل 2.76 bar) وقياس تدفق الغاز المذاب المنتشر عبر طبقة الماء بالميلي لتر/دقيقة',
    'رصد نقطة الفقاعة (Bubble Point) وإصدار شهادة PUPSIT: زيادة الضغط تدريجياً حتى انكسار الشد السطحي لأكبر مسام الغشاء (≥ 3.45 bar لـ 0.22 µm) وإصدار تقرير 21 CFR Part 11 غير قابل للتعديل',
  ],
  components: [
    {
      id: 'fit_pneumatic_manifold_transducers',
      nameEn: '316L Pneumatic Proportional Manifold & Piezo Pressure Transducers',
      nameAr: 'المجمع الهوائي الستينلس 316L وحساسات الضغط التفاضلي وتدفق الكتلة',
      subtitleEn: 'NIST-traceable 0–8 bar proportional valves & 0.05 mL/min diffusion mass-flow meter',
      subtitleAr: 'صمامات تناسبية فائقة الدقة مع مقياس تدفق كتلي يرصد تسرّباً قدره 0.05 mL/min',
      roleType: 'core',
      visualKey: 'manifold',
      descriptionEn:
        'Cleanroom-sealed internal stainless pneumatic block combines electronically regulated inlet valves, dual redundant piezo pressure transducers (±0.1% FS), and a thermal mass-flow sensor immune to ambient barometric drift.',
      descriptionAr:
        'كتلة صمامات هوائية داخلية من الفولاذ 316L تضم منظم ضغط تناسبياً إلكترونياً وحساسَي ضغط بيزو متطابقين مع مقياس تدفق كتلي حساس للغاية لا يتأثر بتبدل الضغط الجوي.',
      informationSections: [
        {
          id: 'pupsit_rule',
          titleEn: 'EU GMP Annex 1 PUPSIT Mandate',
          titleAr: 'إلزامية PUPSIT في الملحق الأوروبي Annex 1',
          contentEn:
            'Pre-Use Post-Sterilization Integrity Testing catches subtle autoclaving/SIP membrane cracks before batch filtration, preventing silent sterility failure.',
          contentAr:
            'يكشف اختبار PUPSIT قبل التصفية وبعد تعقيم الفلتر أي تشقق دقيق أحدثه الأوتوكلاف في الغشاء، مما يحمي التشغيلة الدوائية كاملةً من فقدان العقامة.',
        },
      ],
      specifications: [
        { keyEn: 'Test Pressure & Flow Precision', keyAr: 'نطاق الضغط ودقة التدفق', valueEn: '0.1 – 8.0 bar | ±0.05 mL/min diffusion resolution', valueAr: '0.1 – 8.0 بار | دقة تدفق ±0.05 مل/دقيقة' },
      ],
    },
    {
      id: 'fit_filter_housing_test_rig',
      nameEn: '0.22 µm PES/PVDF Sterilizing Filter Housing & Sanitary Tri-Clamp Stand',
      nameAr: 'حامل اختبار الفلاتر الصحي Tri-Clamp مع بيت الفلتر المعقم (0.22 µm Cartridge)',
      subtitleEn: 'Quick-connect Stäubli N₂ port feeding stainless/polycarbonate 47 mm–30" capsules',
      subtitleAr: 'منصة تثبيت صحية للخرطوشة الفلترية مع وصلات Stäubli سريعة ومخرج مرئي للفقاعات',
      roleType: 'core',
      visualKey: 'filter_housing',
      descriptionEn:
        'Adjacent sanitary 316L upright ring stand holds transparent 0.22 µm pleat-membrane capsule / disc filter housings connected to the tester via autoclavable quick-lock pneumatic fittings.',
      descriptionAr:
        'حامل فولاذي مجاور للجهاز يثبت بيت الفلتر المعقم الشفاف أو الفولاذي (قطر 47 mm أو خرطوشة مطوية) المتصل بوصلة سريعة الإغلاق ومخرج تصريف مائي شفاف.',
      informationSections: [
        {
          id: 'hydrophobic_wit',
          titleEn: 'Water Intrusion Test (WIT) for Vent Filters',
          titleAr: 'اختبار تسرب الماء لفلاتر التهوية الكارهة للماء',
          contentEn:
            'For hydrophobic PTFE tank vent filters, the housing is flooded with pure WFI instead of alcohol-wetting; integrity passes if water intrusion stays < 0.3 mL/min.',
          contentAr:
            'لإلغاء استخدام الكحول في فحص فلاتر التهوية الكارهة للماء PTFE، يُغمر الفلتر بالماء النقي WFI تحت ضغط ويُقاس التسرب المجهري (< 0.3 mL/min).',
        },
      ],
      specifications: [
        { keyEn: 'Supported Filter Formats', keyAr: 'أنواع الفلاتر المدعومة', valueEn: '47 mm Disc, 10–30" Cartridges, Capsule & Tangential Flow', valueAr: 'أقراص 47 مم، خراطيش 10–30 بوصة، وكبسولات' },
      ],
    },
    {
      id: 'fit_external_pressure_inlet',
      nameEn: 'Cleanroom Compressed Air/N₂ Dryer Inlet & Vent Muffler Assembly',
      nameAr: 'مدخل تغذية الغاز النظيف (Air/N₂) وكاتم التصريف ذو الفلتر الحاجز',
      subtitleEn: '0.01 µm oil-vapor coalescer & ISO Class 5 HEPA-filtered exhaust port',
      subtitleAr: 'وحدة تنقية الغاز الداخل وكاتم تنفيس بفلتر معقم يحمي نقاء الغرفة البيضاء',
      roleType: 'core',
      visualKey: 'regulator',
      descriptionEn:
        'Side-mounted sanitary quick-coupler accepts regulated cleanroom nitrogen or instrument air up to 9 bar through an internal coalescing safeguard, venting depressurization cleanly via an exhaust silencer.',
      descriptionAr:
        'مدخل جانبي مزود بمنظم وفلتر فصل زيتي لحماية حساسات الجهاز مع كاتم تنفيس مزود بفلتر لمنع تشتيت الرذاذ عند تفريغ الضغط داخل المنطقة البيضاء.',
      informationSections: [
        {
          id: 'gas_purity',
          titleEn: 'Oil-Free Gas & Temperature Stability',
          titleAr: 'أهمية نقاوة الغاز واستقرار حرارته',
          contentEn:
            'Oil aerosols permanently blind membrane pores and ruin downstream Bubble Point tests; compressed N₂ should be regulated 1–2 bar above maximum test pressure.',
          contentAr:
            'تلوث الهواء المضغوط بأبخرة الزيت يسد مسام الغشاء ويعطي نتائج كاذبة؛ يجب تغذية الجهاز بغاز نظيف مستقر الحرارة أعلى بـ 1.5 بار من ضغط الاختبار.',
        },
      ],
      specifications: [
        { keyEn: 'Supply Gas Requirement', keyAr: 'مواصفة الغاز المغذي', valueEn: 'Oil-free Compressed Air or N₂ (1.0 – 9.0 bar)', valueAr: 'هواء خالٍ من الزيت أو نيتروجين (1–9 بار)' },
      ],
    },
    {
      id: 'fit_cleanroom_touch_hmi',
      nameEn: 'VHP-Wipeable IP65 Glass Touchscreen HMI & Thermal Batch Printer',
      nameAr: 'شاشة اللمس الزجاجية المقاومة للمطهرات IP65 والطابعة الحرارية النظيفة',
      subtitleEn: 'Flush cleanroom glass fascia withstanding H₂O₂/IPA sanitization & RFID filter scan',
      subtitleAr: 'واجهة زجاجية ملساء قابلة للتطهير بـ VHP/IPA توثق منحنى الضغط ونقطة الفقاعة',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Sloped IP65 cleanroom bezel seals an antiglare gloved-operation capacitive display and integrated dustless thermal printer with full audit trail, barcode scanner link, and live P(t) curve.',
      descriptionAr:
        'واجهة أمامية مائلة بدرجة حماية IP65 ملساء دون حواف بارزة لسهولة التعقيم، تدعم اللمس مع القفازات المزدوجة وتطبع بطاقة نجاح الفلتر (Pass / Fail) فوراً.',
      informationSections: [
        {
          id: 'young_laplace',
          titleEn: 'Young-Laplace Pore Diameter Relation',
          titleAr: 'حساب قطر المسام بمعادلة يونغ-لابلاس',
          contentEn:
            'Bubble Point pressure (P_bp) is inversely proportional to maximum pore diameter (d_p = 4·γ·cosθ / P_bp), directly verifying 0.22 µm microbial retention.',
          contentAr:
            'تتناسب نقطة الفقاعة عكسياً مع أكبر قطر مسام في الفلتر، مما يثبت فيزيائياً قدرة الغشاء 0.22 µm على حجز بكتيريا Brevundimonas diminuta.',
        },
      ],
      specifications: [
        { keyEn: 'Cleanroom Ingress Rating', keyAr: 'حماية الغرف النظيفة', valueEn: 'IP65 VHP/IPA-Resistant Stainless & Glass', valueAr: 'IP65 ستينلس 316L وزجاج مقاوم لـ VHP' },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hotspot_fit_manifold',
      x: 0.38,
      y: 0.48,
      componentId: 'fit_pneumatic_manifold_transducers',
      roleType: 'core',
      labelEn: '316L Proportional Valve & Mass-Flow',
      labelAr: 'المجمع الهوائي 316L وحساسات التدفق',
    },
    {
      id: 'hotspot_fit_filter',
      x: 0.74,
      y: 0.44,
      componentId: 'fit_filter_housing_test_rig',
      roleType: 'core',
      labelEn: '0.22 µm Sterilizing Filter Rig',
      labelAr: 'حامل اختبار الفلتر المعقم 0.22 µm',
    },
    {
      id: 'hotspot_fit_inlet',
      x: 0.20,
      y: 0.56,
      componentId: 'fit_external_pressure_inlet',
      roleType: 'core',
      labelEn: 'N₂ / Air Regulator & HEPA Vent',
      labelAr: 'منظم غاز N₂ وكاتم التنفيس المعقم',
    },
    {
      id: 'hotspot_fit_hmi',
      x: 0.44,
      y: 0.34,
      componentId: 'fit_cleanroom_touch_hmi',
      roleType: 'optional_config',
      labelEn: 'IP65 VHP-Proof Touchscreen HMI',
      labelAr: 'الشاشة المقاومة للمطهرات وطابعة التقارير',
    },
  ],
};

export const GENERIC_VHP_BIODECONTAMINATION_UNIT_DATA: Instrument = {
  id: 'generic_vhp_biodecontamination_unit',
  nameEn: 'Vaporized Hydrogen Peroxide (VHP) Bio-Decontamination Isolator Generator',
  nameAr: 'وحدة التعقيم البيولوجي ببخار فوق أكسيد الهيدروجين (VHP Bio-Decontamination Unit)',
  techniqueEn: 'Flash-Vaporized Dry 35% H₂O₂ Sterilization Cycle (USP <1229.11> / ISO 13408-6 / Annex 1)',
  techniqueAr: 'التبخير الوميضي لبخار فوق أكسيد الهيدروجين الجاف 35% (قتل أبواغ 6-log — USP <1229.11>)',
  taglineEn: 'Sterility Testing Isolators, Pass-Boxes & Grade A/B Cleanroom 6-Log Geobacillus stearothermophilus Kill',
  taglineAr: 'تعقيم عوازل فحص العقامة وغرف تمرير العينات والغرف النظيفة بتحقيق خفض 6-log للأبواغ دون تكثف',
  descriptionEn:
    'Mobile 316L stainless-steel Vaporized Hydrogen Peroxide (VHP) dry-gas bio-decontamination generator engineered per USP <1229.11>, ISO 13408-6, and EU GMP Annex 1 for sterility testing isolators, RABS enclosures, pass-through chambers, and Grade B cleanrooms. Internal desiccant dehumidifiers dry the enclosure air below 20% RH before peristaltic dosing of 35% w/w electronic-grade H₂O₂ onto a 125 °C flash evaporator; sub-condensation dry H₂O₂ vapor (250–600 ppm) achieves validated 6-log sporicidal kill (Ct ≥ 4500 ppm·min) against Geobacillus stearothermophilus biological indicators before catalytic Pt/MnO₂ aeration converts residual H₂O₂ completely into harmless H₂O and O₂ (< 1.0 ppm OSHA PEL).',
  descriptionAr:
    'وحدة متنقلة من الفولاذ الطبي 316L لتوليد بخار فوق أكسيد الهيدروجين الجاف (VHP Dry Gas) مخصصة لتعقيم عوازل فحص العقامة (Sterility Isolators) وصناديق التمرير والغرفة البيضاء (White Zone +45 Pa) وفق دستور USP <1229.11> و ISO 13408-6. تجفف الوحدة هواء الحيز المغلق أولاً لأقل من 20% RH ثم تضخ محلول H₂O₂ النقي 35% إلى مبخر وميضي ساخن عند 125 °C لتوليد بخار جاف دون تكثف يحقق قتلاً بوغياً بنسبة 6-log (مؤشرات Geobacillus stearothermophilus) ثم يحطمه المحول الحفاز تلقائياً إلى ماء وأكسجين نقيين (< 1.0 ppm).',
  workflowStepsEn: [
    'Dehumidification Phase (RH < 20%): Circulate isolator/cleanroom air through internal desiccant wheel and HEPA H14 return to strip humidity and prevent H₂O₂ dew-point condensation',
    'Conditioning Phase (Fast Ramp): Inject 35% H₂O₂ onto the 125 °C PTFE-coated flash vaporizer at high feed rate (e.g., 12–18 g/min) until enclosure sensor hits target 350–500 ppm',
    'Bio-Decontamination Dwell (6-Log Sporicidal Kill): Hold steady vapor concentration via closed-loop electrochemical/NIR ppm control for validated dwell time guaranteeing Ct ≥ 4500 ppm·min',
    'Catalytic Aeration & Breakdown (< 1.0 ppm): Route loop through precious-metal catalytic converter converting H₂O₂ vapor cleanly into water vapor and O₂ (< 1 ppm OSHA safe re-entry)',
    'Biological Indicator (BI) & Audit Verification: Retrieve incubated Geobacillus stearothermophilus 10⁶ spore strips confirming zero growth and archive electronic cycle Ct batch signature',
  ],
  workflowStepsAr: [
    'مرحلة إزالة الرطوبة المسبقة (Dehumidification < 20% RH): تدوير هواء العازل أو الغرفة عبر مجفف سيليكا لإسقاط الرطوبة ومنع تكثف البخار الضار بالإلكترونيات',
    'مرحلة التهيئة السريعة (Conditioning): ضخ محلول 35% H₂O₂ بمضخة تمعجية فوق المبخر الوميضي (125 °C) لرفع التركيز البخاري بسرعة إلى 350–500 ppm',
    'مرحلة التعقيم والثبات البيولوجي (Decontamination Dwell): الحفاظ الآلي المغلق على التركيز البخاري طوال زمن التعريض لتحقيق جرعة قتل 6-log (Ct ≥ 4500 ppm·min)',
    'التهوية الحفزية وتفكيك البخار (Aeration < 1 ppm): تمرير البخار عبر المحفز الحفزي لتحويل كامل فوق الأكسيد إلى بخار ماء وأكسجين آمن للبشر والعينات',
    'تحقيق المؤشرات البيولوجية (BI Verification): حضن شرائح أبواغ Geobacillus stearothermophilus (10⁶) وتوثيق انعدام النمو وإغلاق سجل الدورة الرقمي',
  ],
  components: [
    {
      id: 'vhp_flash_vaporizer_blower',
      nameEn: '125 °C PTFE Flash Vaporizer, Desiccant Dryer & High-Flow Blower',
      nameAr: 'المبخر الوميضي (125 °C) ومجفف الرطوبة الدوار ومنفاخ التدوير',
      subtitleEn: 'Closed-loop thermal evaporator producing micro-condensation-free dry H₂O₂ gas',
      subtitleAr: 'قلب توليد البخار الجاف الذي يحول السائل 35% فوراً إلى غاز معقم متجانس',
      roleType: 'core',
      visualKey: 'heater',
      descriptionEn:
        'Precision PID-controlled anodized aluminum/PTFE flash evaporator block vaporizes metered 35% hydrogen peroxide droplets instantaneously into dry HEPA-filtered carrier airflow while an internal desiccant wheel maintains sub-20% inlet humidity.',
      descriptionAr:
        'مبخر معدني سريع الاستجابة مضبوط حرارياً عند 125 °C يتبخر عليه محلول 35% H₂O₂ لحظياً داخل تيار هواء مجفف مسبقاً ومرشح بفلتر HEPA H14 لضمان عدم تكون قطرات تكثف.',
      informationSections: [
        {
          id: 'dry_vhp',
          titleEn: 'Micro-Condensation vs Dry Vapor Control',
          titleAr: 'خطر التكثف الموضعي وتآكل الحساسات',
          contentEn:
            'If air is not dehumidified prior to injection, H₂O₂ condenses selectively at higher ~70% liquid strength, risking elastomer damage and prolonged aeration.',
          contentAr:
            'في حال عدم تجفيف الهواء مسبقاً، يتكثف بخار الماء وفوق الأكسيد بتركيز سائل مرتفع يضر بالعوازل الإلكترونية ويطيل زمن التهوية لساعات.',
        },
      ],
      specifications: [
        { keyEn: 'Injection Rate & Target Conc.', keyAr: 'معدل الضخ والتركيز', valueEn: '1 – 25 g/min 35% H₂O₂ | 200 – 800 ppm vapor', valueAr: '1–25 جم/دقيقة (35%) | 200–800 ppm' },
      ],
    },
    {
      id: 'vhp_dual_peroxide_reservoir',
      nameEn: 'Dual RFID-Interlocked 35% H₂O₂ Bottle Bay & Peristaltic Gravimetric Pump',
      nameAr: 'حجرة عبوات فوق أكسيد الهيدروجين 35% مع القفل الذكي ومضخة القياس الوزنية',
      subtitleEn: 'Electronic-grade 5 L canisters with leak-proof quick-disconnect & load-cell verification',
      subtitleAr: 'حجرة جانبية تحوي عبوتي 35% H₂O₂ ومضخة تمعجية مراقبة بخلية وزن مستمرة',
      roleType: 'core',
      visualKey: 'reservoir',
      descriptionEn:
        'Ventilated front drawer holds dual 5 L RFID-validated stabilized 35% w/w H₂O₂ bottles mounted on real-time strain-gauge weight scales ensuring exact grams injected per minute.',
      descriptionAr:
        'درج معزول يضم عبوتي محلول 35% H₂O₂ مزودتين ببطاقة RFID للتحقق من تاريخ الصلاحية وخلية وزن إلكترونية تراقب الكتلة المحقونة لحظة بلحظة.',
      informationSections: [
        {
          id: 'gravimetric_feedback',
          titleEn: 'Gravimetric Injection Mass Verification',
          titleAr: 'التحقق الوزني من كمية المعقم المحقونة',
          contentEn:
            'Real-time bottle scale telemetry catches peristaltic tubing wear or vapor lock immediately before an under-dosed cycle fails BI verification.',
          contentAr:
            'يكشف ميزان العبوة الفوري أي تآكل في خرطوم المضخة التمعجية أو فقاعة هواء، مانعاً إتمام دورة تعقيم ناقصة التركيز.',
        },
      ],
      specifications: [
        { keyEn: 'Sterilant Specification', keyAr: 'مواصفة السائل المعقم', valueEn: '35% w/w Ultra-Pure USP Stabilized H₂O₂ (5 L × 2)', valueAr: 'فوق أكسيد 35% وزناً فائق النقاوة (5 لتر×2)' },
      ],
    },
    {
      id: 'vhp_corrugated_nozzle_catalyst',
      nameEn: 'Stainless Corrugated Isolator Supply Hose, Distribution Nozzle & Pt/MnO₂ Catalyst',
      nameAr: 'خرطوم الإمداد الفولاذي وفوهة التوزيع ووحدة التحفيز لتحطيم البخار (Catalytic Scrubber)',
      subtitleEn: '316L Tri-Clamp isolator couplers & 300 m³/h catalytic aeration neutralizer',
      subtitleAr: 'أنابيب فولاذية مرنة تصل البخار للعازل ووحدة محفز بلاتين لتحويل المتبقي إلى ماء وأكسجين',
      roleType: 'core',
      visualKey: 'catalyst',
      descriptionEn:
        'Top-mounted sanitary 50 mm Tri-Clamp corrugated stainless supply/return manifolds connect seamlessly to sterility isolators, coupled with an integrated precious-metal catalytic scrubber for rapid aeration below 1.0 ppm.',
      descriptionAr:
        'مداخل ومخارج علوية قياس 50 mm بوصلات Tri-Clamp وخراطيم ستينلس مرنة توصل البخار مباشرة لعوازل فحص العقامة أو الغرفة البيضاء مع محفز مدمج يسرّع الهبوط الآمن.',
      informationSections: [
        {
          id: 'osha_aeration',
          titleEn: 'Safe < 1.0 ppm Re-Entry Verification',
          titleAr: 'حد الأمان المسموح (< 1.0 ppm) بعد التهوية',
          contentEn:
            'Both NIOSH and EU GMP require continuous electrochemical or Dräger verification confirming airborne H₂O₂ drops below 1.0 ppm TWA before opening isolators or transferring sterility canisters.',
          contentAr:
            'يشترط التأكد بحساس كهروكيميائي معاير من هبوط تركيز بخار H₂O₂ إلى ما دون 1.0 ppm قبل فتح العازل أو لمس عينات فحص العقامة كي لا تتلف العينات بالبقايا.',
        },
      ],
      specifications: [
        { keyEn: 'Enclosure Coverage & Residual', keyAr: 'سعة التعقيم والأمان النهائي', valueEn: 'Up to 300 m³ cleanroom/isolator | < 1.0 ppm aeration', valueAr: 'حتى 300 م³ | بقايا بعد التهوية < 1.0 ppm' },
      ],
    },
    {
      id: 'vhp_scada_telemetry_hmi',
      nameEn: 'Cleanroom SS316L Cart Chassis, Electrochemical ppm Probe & SCADA HMI',
      nameAr: 'الهيكل المتحرك 316L وشاشة SCADA لمتابعة تركيز ppm وحساب جرعة Ct',
      subtitleEn: 'Lockable cleanroom casters, dual NIR/EC ppm loop & 21 CFR Part 11 batch records',
      subtitleAr: 'هيكل متحرك بعجلات قافلة وشاشة SCADA تتابع الرطوبة والحرارة وقيمة Ct لحظياً',
      roleType: 'optional_config',
      visualKey: 'controller',
      descriptionEn:
        'Autoclavable non-shedding polyurethane cleanroom casters, stainless push-bar, glowing tri-color LED cycle beacon, and watertight touchscreen plotting real-time ppm, %RH, temperature, and integrated Ct (ppm·min).',
      descriptionAr:
        'هيكل متنقل من الفولاذ المقاوم للصدأ 316L مع عمود إشارة ضوئي ثلاثي الألوان وشاشة SCADA تعرض لحظياً التركيز ppm والرطوبة % وجرعة القتل التراكمية Ct.',
      informationSections: [
        {
          id: 'ct_dosage',
          titleEn: 'Integrated Ct Dose Concept',
          titleAr: 'مفهوم الجرعة التكاملية Ct (ppm·min)',
          contentEn:
            'Achieving 6-log spore kill depends on both vapor concentration (C) and dwell duration (t); verified pharma cycles exceed 4,500–6,000 ppm·min.',
          contentAr:
            'يتطلب القضاء على الأبواغ بمقدار 6-log تحقيق حاصل ضرب التركيز بالزمن Ct لا يقل عن 4500 ppm·min داخل الحيز المعقم.',
        },
      ],
      specifications: [
        { keyEn: 'Cycle Validation Target', keyAr: 'معيار كفاءة التعقيم', valueEn: '≥ 6-Log Geobacillus stearothermophilus Reduction', valueAr: 'خفض ≥ 6-log لأبواغ الجيوباسيلوس' },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hotspot_vhp_vaporizer',
      x: 0.48,
      y: 0.44,
      componentId: 'vhp_flash_vaporizer_blower',
      roleType: 'core',
      labelEn: '125 °C Flash Vaporizer & Dryer',
      labelAr: 'المبخر الوميضي (125 °C) والمجفف',
    },
    {
      id: 'hotspot_vhp_bottles',
      x: 0.50,
      y: 0.68,
      componentId: 'vhp_dual_peroxide_reservoir',
      roleType: 'core',
      labelEn: 'Dual 35% H₂O₂ Bottle Bay',
      labelAr: 'درج عبوات H₂O₂ 35% مع الميزان',
    },
    {
      id: 'hotspot_vhp_nozzle',
      x: 0.68,
      y: 0.24,
      componentId: 'vhp_corrugated_nozzle_catalyst',
      roleType: 'core',
      labelEn: 'SS316L Nozzle & Pt/MnO₂ Catalyst',
      labelAr: 'خرطوم الإمداد الفولاذي والمحول الحفزي',
    },
    {
      id: 'hotspot_vhp_hmi',
      x: 0.34,
      y: 0.28,
      componentId: 'vhp_scada_telemetry_hmi',
      roleType: 'optional_config',
      labelEn: 'SCADA HMI & Cycle Status Beacon',
      labelAr: 'شاشة SCADA وعمود إشارة الحالة',
    },
  ],
};

export const PHARMA_MICRO_EXTRA_INSTRUMENTS: Instrument[] = [
  GENERIC_FRANZ_DIFFUSION_TESTER_DATA,
  GENERIC_DSC_THERMAL_ANALYZER_DATA,
  GENERIC_DLS_ZETA_ANALYZER_DATA,
  GENERIC_FILTER_INTEGRITY_TESTER_DATA,
  GENERIC_VHP_BIODECONTAMINATION_UNIT_DATA,
];
