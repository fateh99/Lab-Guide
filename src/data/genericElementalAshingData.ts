import { Instrument } from '../types/models';

/**
 * ============================================================================
 * ROOM 08 — ELEMENTAL, NITROGEN & ASHING INSTRUMENTS (CH-ROOM-08)
 * 1. Dumas Nitrogen / Protein Combustion Analyzer (generic_dumas_analyzer)
 * 2. Kjeldahl Block Digester & Steam Distillation System (generic_kjeldahl_system)
 * 3. High-Temperature 1000°C Programmable Muffle Furnace (generic_muffle_furnace)
 * 4. Closed-Vessel Microwave Acid Digestion System (generic_microwave_digester)
 * ============================================================================
 */

export const GENERIC_DUMAS_ANALYZER_DATA: Instrument = {
  id: 'generic_dumas_analyzer',
  nameEn: 'Dumas Nitrogen / Protein Combustion Analyzer',
  nameAr: 'جهاز تحليل النيتروجين والبروتين بالاحتراق السريع (Dumas Nitrogen Analyzer)',
  techniqueEn: 'High-Temperature Flash Combustion (950–1050 °C) & Thermal Conductivity Detection (TCD)',
  techniqueAr: 'الاحتراق الفلاشي فائق الحرارة (950–1050 °C) وكشف الناقلية الحرارية TCD',
  taglineEn: 'Rapid, Acid-Free Total Nitrogen & Crude Protein Quantification per USP <1057>, AOAC 990.03 & EP 2.5.33',
  taglineAr: 'تقدير سريع للنيتروجين الكلي والبروتين الخام دون أحماض سامة وفق USP <1057> و AOAC 990.03 و EP 2.5.33',
  descriptionEn:
    'The Automated Dumas Combustion Nitrogen/Protein Analyzer replaces wet acid digestion with rapid flash oxidation of nitrogenous samples in an oxygen-enriched quartz/alumina reactor at 950–1050 °C. All nitrogen species (organic, nitrate, and ammonium) are oxidized to NOx and N2. Combustion gases pass sequentially over heated high-purity copper wires (750–850 °C) to scrub excess O2 and reduce all NOx stoichiometrically to molecular nitrogen (N2), through selective H2O condensers/perchlorate traps and CO2 Ascarite/molecular sieve columns, before entering a stable Thermal Conductivity Detector (TCD) in a Helium or Argon carrier stream. Integrating the sharp N2 chromatogram peak against certified EDTA or aspartic acid standards yields total nitrogen (%N) and crude protein (%N × Jones Factor) in 3 to 5 minutes with zero hazardous sulfuric acid waste.',
  descriptionAr:
    'يمثل جهاز دوماس للتحليل بالاحتراق السريع البديل التحليلي الأخضر فائق السرعة لطريقة كلدال، حيث يُقدّر النيتروجين الكلي والبروتين في المواد الفعالة والأغذية والأعلاف واللقاحات خلال 3 إلى 5 دقائق فقط دون استخدام أي أحماض مركزة أو محفزات معدنية. تُوزن العينة وتُغلف في كبسولة قصدير أو فضة ناعمة وتُسقط آلياً في مفاعل احتراق كوارتزي مغذى بالأكسجين النقي عند 950–1050 °C فتتأكسد كلياً إلى N2 وأكاسيد NOx و CO2 وبخار الماء. تمر الغازات لاحقاً عبر عمود اختزال نحاسي ساخن (750–850 °C) لامتصاص فائض الأكسجين وتحويل كافة أكاسيد النيتروجين إلى غاز N2 نقي، ثم عبر مصائد كيميائية لإزالة بخار الماء وغاز CO2 بالكامل، ليصل غاز N2 النقي منفرداً إلى كاشف الناقلية الحرارية (TCD) محمولاً بغاز الهيليوم أو الآرغون مولداً قمة كروماتوغرافية حادة تُحسب مساحتها لمطابقة EDTA القياسي وفق USP <1057> و EP 2.5.33 و AOAC 990.03.',
  workflowStepsEn: [
    'Microbalance Weighing & Tin Foil Encapsulation: Sample (50–250 mg) is weighed on a 0.01 mg balance, wrapped tightly inside nitrogen-free tin or silver capsules, and purged of trapped air',
    'Rotary Autosampler Loading: Capsules are placed in the automated purgeable carousel under carrier gas lock to prevent atmospheric N2 contamination (blank < 50 ppm N)',
    'Oxygen-Enriched Flash Combustion (1020 °C): Tin foil undergoes exothermic oxidation boosting local temperature to ~1700 °C inside the quartz combustion tube filled with CuO/WO3 catalyst',
    'Copper Reduction & O2 Scrubbing (800 °C): Combustion effluent passes through reduced copper turnings converting all NO and NO2 gases cleanly to N2 while trapping unused oxygen',
    'Moisture & CO2 Selective Trapping: Water is removed via Peltier condenser + anhydrone trap, and CO2 is scrubbed by self-regenerating molecular sieves or sodium hydroxide silicate (Ascarite)',
    'TCD Signal Integration & Protein Factor Calculation: Pure N2 band elutes across matched Wheatstone bridge thermistors producing a quantitative chromatogram converted to %N and %Protein',
  ],
  workflowStepsAr: [
    'الوزن الدقيق والتغليف برقائق القصدير: تُوزن العينة (50–250 ملغ) بدقة 0.01 ملغ وتُكبس بإحكام داخل كبسولة قصدير خالية من النيتروجين مع طرد الهواء المحصور منها',
    'التحميل على القرص الدوار الآلي: تُرتب الكبسولات في القرص الدوار المعزول بغاز خامل لمنع تسلل نيتروجين الهواء الجوي وضمان شاهد (Blank) قريب من الصفر',
    'الاحتراق الفلاشي الغني بالأكسجين (1020 °C): تسقط الكبسولة في فرن الكوارتز فيتأكسد القصدير طارداً للحرارة لتصل حرارة الاحتراق اللحظية إلى ~1700 °C وتتحول المركبات إلى NOx و N2',
    'الاختزال النحاسي وإزالة الأكسجين (800 °C): تعبر الغازات عمود نحاس نقي ساخن لاختزال جميع أكاسيد NOx إلى N2 نقي واحتجاز أي أكسجين متبقٍ',
    'مصائد الرطوبة وثاني أكسيد الكربون: يُكثف بخار الماء بمبرد بيلتيير ومجفف بيركلورات المغنيسيوم، ويُمتص CO2 بمناخل جزيئية أو عمود Ascarite قبل الكاشف',
    'التكامل الكروماتوغرافي في كاشف TCD: تمر ذروة غاز N2 النقي على حساسات الناقلية الحرارية مولدةً إشارة كروماتوغرافية تُحسب مساحتها لحساب %N و %البروتين',
  ],
  components: [
    {
      id: 'dumas_autosampler_carousel',
      nameEn: 'Purgeable Rotary Autosampler Carousel & Pneumatic Drop Valve',
      nameAr: 'القرص الدوار الآلي للعينات وصمام الإسقاط الهوائي المعزول',
      subtitleEn: 'Airlock-purged 30/60-position carousel eliminating atmospheric nitrogen blank',
      subtitleAr: 'قرص أوتوماتيكي بـ 30–60 خانة معزول بغاز حامل لطرد نيتروجين الهواء قبل الإسقاط',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Precision anodized aluminum disk autosampler sealed by dual Viton O-rings and purged with carrier gas (He or Ar) or oxygen-free CO2 prior to dropping each pressed tin-foil sample capsule into the 1020 °C combustion tube.',
      descriptionAr:
        'قرص تحميل أوتوماتيكي مصنوع من الألمنيوم المؤكسد مع حلقات إحكام مزدوجة من الفايتون (Viton)، يقوم بطرد الهواء الجوي المحتوي على 78% نيتروجين من كل حجيرة قبل إسقاط كبسولة العينة إلى المفاعل الحراري لضمان دقة أجزاء بالمليون.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Zero-Airlock Capsule Drop Mechanism',
          titleAr: 'آلية الإسقاط المحكم مانعة لتسلل النيتروجين الجوي',
          contentEn:
            'Because ambient air contains 78.08% N2, even a 10 µL trapped air bubble adds >9 µg false nitrogen. The dual-chamber drop ball valve purges each capsule pocket cleanly before releasing it vertically into the hot zone.',
          contentAr:
            'نظراً لأن الهواء الجوي يحتوي على 78% نيتروجين، فإن تسرب فقاعة هواء صغيرة يضخم النتيجة خطأً؛ لذا يطهر صمام الإسقاط الكروي كل كبسولة بالغاز الحامل قبل فتح البوابة العمودية.',
        },
        {
          id: 'materials',
          titleEn: 'Engineered Materials & Sealing',
          titleAr: 'المواد الهندسية وموانع التسرب',
          contentEn:
            'Precision CNC-machined 6061 anodized aluminum tray, inert PTFE slide seal bearings, and high-thermal fluoroelastomer (FKM/Viton) dynamic O-rings.',
          contentAr:
            'ألمنيوم 6061 مؤكسد عالي الدقة، محامل انزلاق من التيفلون PTFE الخامل، وحلقات إحكام ديناميكية من الفلورإيلاستومر Viton المقاومة للحرارة.',
        },
      ],
      specifications: [
        { keyEn: 'Capacity', keyAr: 'سعة القرص الآلي', valueEn: '30 to 120 sample positions (expandable)', valueAr: '30 إلى 120 عينة قابلة للتوسيع' },
        { keyEn: 'Sample Mass Range', keyAr: 'نطاق كتلة العينة', valueEn: '10 mg to 1000 mg solids or viscous liquids', valueAr: '10 إلى 1000 ملغ للعينات الصلبة واللزجة' },
        { keyEn: 'Atmosphere Lock', keyAr: 'العزل الغازي', valueEn: 'Helium / CO2 dual-stage chamber purge', valueAr: 'طرد ثنائي المرحلة بالهيليوم أو CO2' },
      ],
    },
    {
      id: 'dumas_combustion_reactor',
      nameEn: 'High-Temperature Quartz & Alumina Flash Combustion Furnace (1050 °C)',
      nameAr: 'فرن الاحتراق الفلاشي الكوارتزي عالي الحرارة (1050 °C)',
      subtitleEn: 'Double-zone resistance furnace with CuO/WO3 oxidative packing and ash crucible',
      subtitleAr: 'فرن مقاومة ثنائي المناطق مع محفزات أكسدة CuO/WO3 وبوتقة تجميع الرماد',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Vertical tubular furnace housing a replaceable quartz/ceramic combustion reactor packed with tungsten trioxide (WO3) or copper(II) oxide (CuO) catalyst granules. Controlled O2 injection flashes tin capsules up to ~1700 °C locally, guaranteeing 100% conversion of refractory rings, alkaloids, and heterocyclic nitrogen into NOx and N2.',
      descriptionAr:
        'مفاعل أنبوبي عمودي يعمل حتى 1050 °C يحتوي على أنبوب احتراق من الكوارتز المصهور مملوء بمحفزات أكسدة (أكسيد التنغستن WO3 أو أكسيد النحاس CuO) وبوتقة داخلية قابلة للإزالة لاحتجاز الرماد، حيث يحول حقن الأكسجين النقي كامل النيتروجين العضوي وغير العضوي إلى خليط NOx و N2.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Exothermic Tin Catalysis & Complete Mineralization',
          titleAr: 'الاحتراق الطارد للحرارة مع القصدير والأكسدة التامة',
          contentEn:
            'When the tin capsule drops into the pure O2-enriched 1000 °C zone, metallic tin oxidizes instantaneously to SnO2, elevating local microenvironment heat to ~1700 °C so even stable heterocyclic rings crack quantitatively.',
          contentAr:
            'فور سقوط كبسولة القصدير في الجو المشبع بالأكسجين، يتأكسد القصدير سريعاً رافعاً الحرارة الموضعية إلى 1700 °C مما يفكك أشد الحلقات العطرية النيتروجينية ثباتاً.',
        },
        {
          id: 'materials',
          titleEn: 'High-Purity Fused Quartz & Alumina Ceramic',
          titleAr: 'كوارتز منصهر فائق النقاء وسيراميك ألومينا',
          contentEn:
            'Reactor liner: Low-hydroxyl Synthetic Fused Quartz (thermal shock endurance up to 1250 °C). Outer insulation: Microporous ceramic fiber blanket minimizing laboratory heat load.',
          contentAr:
            'أنبوب المفاعل: كوارتز منصهر يتحمل الصدمات الحرارية حتى 1250 °C؛ عزل خارجي بألياف السيراميك مسامية الصغر لحصر الحرارة داخلياً.',
        },
      ],
      specifications: [
        { keyEn: 'Operating Temperature', keyAr: 'حرارة المفاعل القياسية', valueEn: '950 °C – 1050 °C (Flash zone ~1700 °C)', valueAr: '950 – 1050 °C (نبضة الاحتراق ~1700 °C)' },
        { keyEn: 'Ash Collection', keyAr: 'استخلاص الرماد المتبقي', valueEn: 'Removable quartz/porcelain ash crucible', valueAr: 'بوتقة تجميع رماد قابلة للاستخراج السريع' },
        { keyEn: 'Catalyst Packing', keyAr: 'حشوة المحفزات', valueEn: 'Copper oxide / Tungsten trioxide / Pt-Al2O3', valueAr: 'أكسيد النحاس / ثلاثي أكسيد التنغستن / بلاتين' },
      ],
    },
    {
      id: 'dumas_reduction_scrubber',
      nameEn: 'Copper Reduction Reactor (800 °C) & Halogen / Sulfur Traps',
      nameAr: 'عمود الاختزال النحاسي الساخن (800 °C) ومصائد الهالوجينات والكبريت',
      subtitleEn: 'Stoichiometric conversion of NOx to N2 and quantitative excess O2 removal',
      subtitleAr: 'اختزال كافة أكاسيد NOx إلى نيتروجين N2 نقي وسحب فائض الأكسجين كيميائياً',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A secondary furnace zone held at 750–850 °C containing high-purity metallic copper wires/granules alongside silver wool. Metallic copper reacts irreversibly with excess combustion O2 (2Cu + O2 -> 2CuO) and reduces all nitrogen oxides completely to N2 gas (2NO + 2Cu -> N2 + 2CuO).',
      descriptionAr:
        'منطقة تسخين ثانية مستقرة عند 750–850 °C محشوة بأسلاك نحاس فائقة النقاوة وصوف فضي، تقوم بوظيفتين أساسيتين: امتصاص فائض غاز الأكسجين لمنع احتراق الكاشف أو تداخله، واختزال كافة أكاسيد النيتروجين (NO و NO2) كلياً إلى غاز النيتروجين الجزيئي N2، بينما يحجز الصوف الفضي الهالوجينات وأكاسيد الكبريت.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'OFHC Copper & Silver Wool Metallurgy',
          titleAr: 'ميتالورجيا النحاس الخالي من الأكسجين وصوف الفضة',
          contentEn:
            'Oxygen-Free High-Conductivity (OFHC) reduced copper granules + 99.9% silver wool packing inside a thick-wall fused silica column ensuring uniform gas residence time.',
          contentAr:
            'حبيبات نحاس مختزل عالي النقاوة (OFHC) مع صوف فضة 99.9% داخل عمود سيليكا منصهرة لضمان زمن مكوث كافٍ لاختزال كافة جزيئات NOx.',
        },
      ],
      specifications: [
        { keyEn: 'Reduction Temp', keyAr: 'حرارة عمود الاختزال', valueEn: '750 °C – 850 °C', valueAr: '750 °C – 850 °C' },
        { keyEn: 'Capacity / Tube', keyAr: 'عمر العمود الإنتاجي', valueEn: '150–300 analyses per copper fill (regenerable)', valueAr: '150–300 عينة لكل حشوة (قابل للتجديد)' },
        { keyEn: 'Halogen/SOx Guard', keyAr: 'حاجز الكبريت والهالوجينات', valueEn: 'Silver wool / CaO scrubber layer', valueAr: 'طبقة صوف الفضة وأكسيد الكالسيوم' },
      ],
    },
    {
      id: 'dumas_water_co2_traps',
      nameEn: 'Peltier Moisture Condenser & Dual Chemical CO2 / H2O Adsorption Columns',
      nameAr: 'مكثف الرطوبة بتبريد بيلتيير وأعمدة امتصاص بخار الماء وغاز CO2',
      subtitleEn: 'Isolates pure N2 gas prior to TCD entry using Anhydrone & Ascarite/Sieve columns',
      subtitleAr: 'عزل غاز N2 نقياً تماماً قبل الكاشف عبر تجفيف الأنهيدرون ومصائد ثاني أكسيد الكربون',
      roleType: 'optional_config',
      visualKey: 'degasser',
      descriptionEn:
        'A two-stage gas conditioning train. First, a thermo-electric Peltier chiller condenses >95% of combustion water vapor followed by chemical drying over Magnesium Perchlorate (Anhydrone) or Sicapent. Next, CO2 is removed either via self-regenerating molecular sieve traps (switchable thermal swing) or disposable Ascarite/soda-lime cartridges.',
      descriptionAr:
        'وحدة تنقية ثنائية المرحلة للغازات الخارجة من المفاعل: تبدأ بمكثف بيلتيير كهربائي يزيل معظم بخار الماء متبوعاً بعمود تجفيف كيميائي من بيركلورات المغنيسيوم (Anhydrone)، ثم يمر التيار عبر مصائد CO2 المزدوجة (مناخل جزيئية ذاتية التجديد أو أعمدة Ascarite القاعدية) لتبقى إشارة N2 وحيدة فقط.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Color-Indicating Trap Breakthrough Protection',
          titleAr: 'مراقبة استهلاك المصائد وحماية الكاشف من التداخل',
          contentEn:
            'Because a TCD responds universally to any gas whose thermal conductivity differs from Carrier Helium, trace CO2 or H2O breakthrough immediately causes baseline drift or huge ghost peaks.',
          contentAr:
            'نظراً لأن كاشف TCD يستجيب لأي غاز يختلف في ناقليته الحرارية عن الهيليوم الحامل، فإن تسرب أدنى أثر من CO2 أو بخار الماء يظهر فوراً كقمة شبحية مزدوجة أو انجراف في خط الأساس.',
        },
      ],
      specifications: [
        { keyEn: 'H2O Removal', keyAr: 'إزالة بخار الماء', valueEn: 'Peltier Condenser (4 °C) + Mg(ClO4)2', valueAr: 'مكثف بيلتيير (4 °C) + بيركلورات المغنيسيوم' },
        { keyEn: 'CO2 Removal', keyAr: 'امتصاص CO2', valueEn: 'Self-regenerating molecular sieve / Ascarite', valueAr: 'مناخل جزيئية ذاتية التجديد / Ascarite' },
        { keyEn: 'Gas Purity Output', keyAr: 'نقاوة التيار الخارج', valueEn: 'Pure N2 in He/Ar carrier (< 1 ppm H2O/CO2)', valueAr: 'نيتروجين نقي في تيار الهيليوم (< 1 ppm شوائب)' },
      ],
    },
    {
      id: 'dumas_tcd_detector',
      nameEn: 'Thermostatted Dual-Filament Thermal Conductivity Detector (TCD)',
      nameAr: 'كاشف الناقلية الحرارية المزدوج والمثبت حرارياً (TCD Detector)',
      subtitleEn: 'Matched Wheatstone-bridge rhenium-tungsten filaments quantifying N2 peaks',
      subtitleAr: 'خلية قياس جسر وتستون فائقة الاستقرار لتقدير قمة النيتروجين المنفردة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A rugged, universal, non-destructive Wheatstone bridge detector housed in a precision-thermostatted aluminum block (±0.01 °C). High-thermal-conductivity carrier gas (Helium 151 mW/m·K) cools the sensing filament continuously; when eluting N2 (26 mW/m·K) reduces heat transfer, filament temperature and electrical resistance spike sharply, generating a symmetrical chromatogram peak.',
      descriptionAr:
        'كاشف عالمي متين موضوع داخل كتلة ألمنيوم مضبوطة الحرارة بدقة ±0.01 °C يحتوي على فتيلي تنغستن-رينيوم في قنطرة وتستون. يبرد غاز الهيليوم الحامل (ذو الناقلية الحرارية العالية 151 mW/m·K) الفتيل باستمرار، وعند مرور ذروة غاز N2 (ناقلية أقل 26 mW/m·K) ترتفع حرارة الفتيل ومقاومته الكهربائية فورياً فتسجل قمة كروماتوغرافية تتناسب مساحتها خطياً مع كتلة النيتروجين.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Wheatstone Bridge & Calibration Curve Integration',
          titleAr: 'قنطرة وتستون ومنحنى المعايرة القياسي',
          contentEn:
            'Daily calibration uses certified primary standards (EDTA 9.59% N or L-Aspartic Acid 10.52% N) across multiple mass levels to compensate minor non-linearity over 0.01 mg to 200 mg absolute Nitrogen.',
          contentAr:
            'تُجرى المعايرة اليومية بمادة مرجعية معتمدة (EDTA بنسبة 9.59% N أو حمض الأسبارتيك) لضبط معامل التكامل عبر مجال خطي يمتد من 0.01 ملغ حتى 200 ملغ نيتروجين.',
        },
        {
          id: 'materials',
          titleEn: 'Detector Cavity & Filament Alloys',
          titleAr: 'مادة غرفة الكشف وسبائك الفتيل',
          contentEn:
            'Gold-plated oxygen-free brass/316L stainless cell block with corrosion-resistant tungsten-rhenium (W-Re) filaments ensuring multi-year stability.',
          contentAr:
            'كتلة خلية من الفولاذ 316L/النحاس المطلي بالذهب مع فتائل تنغستن-رينيوم W-Re مقاومة للأكسدة والتآكل الكيميائي.',
        },
      ],
      specifications: [
        { keyEn: 'Detection Limit', keyAr: 'حد الكشف الكمي', valueEn: '< 0.002 mg N (2 ppm on 1 g sample)', valueAr: 'أقل من 0.002 ملغ نيتروجين' },
        { keyEn: 'Linear Calibration Range', keyAr: 'المجال الخطي الديناميكي', valueEn: '0.002 mg – 200 mg Nitrogen (R² > 0.9999)', valueAr: '0.002 – 200 ملغ نيتروجين' },
        { keyEn: 'Analysis Time', keyAr: 'زمن التحليل للعينة', valueEn: '3.0 – 5.0 minutes per run', valueAr: '3.0 إلى 5.0 دقائق لكل عينة' },
        { keyEn: 'Standards', keyAr: 'المعايير المعتمدة', valueEn: 'USP <1057>, EP 2.5.33, AOAC 990.03, ISO 16634', valueAr: 'USP <1057>, EP 2.5.33, AOAC 990.03, ISO 16634' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_dumas_auto', x: 0.25, y: 0.24, componentId: 'dumas_autosampler_carousel', labelEn: 'Rotary Autosampler', labelAr: 'القرص الآلي للعينات', roleType: 'core' },
    { id: 'hs_dumas_furnace', x: 0.25, y: 0.56, componentId: 'dumas_combustion_reactor', labelEn: '1050°C Combustion Reactor', labelAr: 'فرن الاحتراق الفلاشي', roleType: 'core' },
    { id: 'hs_dumas_copper', x: 0.52, y: 0.44, componentId: 'dumas_reduction_scrubber', labelEn: 'Copper Reduction Tube', labelAr: 'عمود الاختزال النحاسي', roleType: 'core' },
    { id: 'hs_dumas_traps', x: 0.72, y: 0.55, componentId: 'dumas_water_co2_traps', labelEn: 'H2O & CO2 Traps', labelAr: 'مصائد الرطوبة و CO2', roleType: 'optional_config' },
    { id: 'hs_dumas_tcd', x: 0.78, y: 0.28, componentId: 'dumas_tcd_detector', labelEn: 'TCD Detector', labelAr: 'كاشف الناقلية الحرارية', roleType: 'core' },
  ],
};

export const GENERIC_KJELDAHL_SYSTEM_DATA: Instrument = {
  id: 'generic_kjeldahl_system',
  nameEn: 'Kjeldahl Acid Digestion & Steam Distillation System',
  nameAr: 'منظومة كلدال للهضم الحمضي والتقطير بالبخار (Kjeldahl System)',
  techniqueEn: 'Wet Acid Mineralization (420 °C H2SO4) & Alkaline Steam Ammonia Distillation',
  techniqueAr: 'الهضم الحمضي الرطب (H2SO4 عند 420 °C) والتقطير بالبخار القلوي للأمونيا',
  taglineEn: 'Compendial Pharmacopeial Total Nitrogen Assay inside Acid-Scrubbed Fume Hood per USP <461> & Ph. Eur. 2.5.9',
  taglineAr: 'المرجع الدستوري الصيدلاني والغذائي لتعيين النيتروجين الكلي وفق USP <461> و Ph. Eur. 2.5.9',
  descriptionEn:
    'The Kjeldahl Digestion and Steam Distillation System executes the three-stage compendial reference determination of total organic and ammoniacal nitrogen prescribed by USP <461>, Ph. Eur. 2.5.9, and AOAC 984.13. First, samples are mineralized in 250 mL borosilicate tubes inside a 420 °C infrared/aluminum block digester with concentrated sulfuric acid (H2SO4), potassium sulfate (K2SO4 to elevate boiling point to 390 °C), and selenium/CuSO4 catalyst, converting amino/amide nitrogen quantitatively to ammonium sulfate ((NH4)2SO4) while an inline NaOH/activated carbon fume scrubber neutralizes corrosive SO3 acid fumes inside a ducted fume hood. Second, cooled tubes mount on the automated steam distillation tower which doses excess 32–40% NaOH to liberate volatile NH3 gas and sweeps it via superheated steam through a condenser into a boric acid or standardized HCl receiver flask for titration.',
  descriptionAr:
    'تمثل منظومة كلدال المعيار الدستوري الكيميائي الأقدم والأوسع اعتماداً في دساتير الأدوية (USP <461>، EP 2.5.9) وصناعات الألبان والحبوب لتعيين النيتروجين الكلي والبروتين. تتكون المنظومة في المختبر من وحدتين متكاملتين داخل ساحبة الأبخرة الكيميائية: (1) وحدة الهضم الحراري الكتلي (Block Digester) عند 380–420 °C التي تغلي العينة مع حمض الكبريتيك المركز H2SO4 وكبريتات البوتاسيوم K2SO4 ومحفز النحاس لتحويل جميع روابط النيتروجين العضوية إلى كبريتات الأمونيوم، مع مدخنة شفط زجاجية متصلة بوحدة معادلة غازات SO3/SO2 القلوية (Acid Scrubber)؛ (2) وحدة التقطير بالبخار الأوتوماتيكية (Steam Distillation Unit) التي تحقن هيدروكسيد الصوديوم NaOH المركز لتحرير غاز الأمونيا NH3 وتكثيفه في دورق استقبال يحتوي على حمض البوريك أو حمض HCl القياسي استعداداً للمعايرة.',
  workflowStepsEn: [
    'Weighing & Catalyst Addition: Nitrogenous sample (0.2–2.0 g) is placed in a dry 250 mL Kjeldahl tube with catalyst tablet (K2SO4/CuSO4) and 12–20 mL concentrated H2SO4',
    'Ramped Acid Digestion & Scrubber Operation (420 °C): Exhaust manifold seals onto tubes inside the fume hood; block ramps via 250 °C anti-foam dwell up to 420 °C until liquid turns clear emerald-blue',
    'Cool-Down & Water Dilution: Tubes cool below 60 °C inside the hood before careful DI water dilution to prevent violent crystallization of ammonium cake',
    'Automated Alkali Dosing & Steam Distillation: Distillation head seals the tube via Viton cone, adds 32–40% NaOH automatically turning solution alkaline black/blue, and injects steam for 3–5 min',
    'Ammonia Condensing & Absorption: NH3 steam condenses inside the glass spiral cooler and bubbles beneath 4% boric acid solution (or calibrated 0.1N H2SO4/HCl) in the receiver flask',
    'Receiver Acid-Base Titration & %N Calculation: Absorbed borate-ammonium complex is titrated against standardized 0.1N HCl alongside a reagent blank per USP <461>',
  ],
  workflowStepsAr: [
    'التحضير وإضافة المحفزات: توضع العينة الموزونة في أنبوب كلدال 250 مل مع قرص محفز (K2SO4 + CuSO4) وحمض الكبريتيك المركز (12–20 مل)',
    'الهضم المتدرج داخل ساحبة الأبخرة (420 °C): يثبت غطاء الشفط الزجاجي المتصل بغاسل الأحماض فوق الأنابيب، ثم تُسخّن تدريجياً (تثبيت ضد الفوران 250 °C ثم هضم عند 420 °C) حتى يصبح المحلول أخضر مزرقاً رائقاً',
    'التبريد والتمديد الآمن بالماء: تُبرد الأنابيب تحت 60 °C ثم يُضاف الماء المقطر ببطء لمنع تبلور الأملاح عند التقطير',
    'إضافة القلوي والتقطير بالبخار الآلي: يحكم رأس التقطير إغلاق الأنبوب ويضخ هيدروكسيد الصوديوم NaOH لتحرير غاز الأمونيا NH3 ويدفعه البخار خلال المكثف لمدة 3–5 دقائق',
    'التكثيف والامتصاص في دورق الاستقبال: يتكثف الأمونيا في المبرد الحلزوني وينغمس طرف الأنبوب تحت سطح محلول حمض البوريك 4% (أو حمض HCl المعاير)',
    'معايرة الأمونيا وحساب % النيتروجين: يُعاير المحلول المستقبل بمحلول HCl قياسي مع طرح قيمة الشاهد (Blank) وفق دستور USP <461>',
  ],
  components: [
    {
      id: 'kjeldahl_infrared_block_digester',
      nameEn: '6/12-Position Aluminum/Infrared Block Digester (450 °C Max)',
      nameAr: 'كتلة الهضم الحراري بالألمنيوم والأشعة تحت الحمراء (450 °C)',
      subtitleEn: 'Multi-ramp PID heating block for uniform 420 °C H2SO4 mineralization',
      subtitleAr: 'مجمع تسخين متعدد المراحل يوزع الحرارة بالتساوي لتفادي تكتل أو احتراق الأنابيب',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Machined anodized aluminum alloy or rapid-response infrared (IR) quartz heater block accommodating 250 mL thick-walled digestion tubes with multi-step ramp profiles (pre-heat foam plateau at 250 °C + boiling digestion at 420 °C).',
      descriptionAr:
        'كتلة تسخين صلبة من سبيكة الألمنيوم المصبوب المعالج المقاوم للأحماض أو مشعات كوارتز سريعة الاستجابة تستوعب 6 إلى 20 أنبوباً سعة 250 مل مع برنامج حراري متدرج (مرحلة تثبيت عند 250 °C لمنع الفوران تليها مرحلة الغليان الكامل عند 420 °C).',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Acid-Resistant Anodized Block & Refractory Shielding',
          titleAr: 'سبائك مقاومة لبخار الأحماض وعزل حراري',
          contentEn:
            'PTFE-impregnated hard-anodized cast aluminum block housing with Type-K thermocouple and stainless 316L drip tray to survive accidental boiling H2SO4 spills.',
          contentAr:
            'ألمنيوم مصبوب بأكسدة صلبة مشبعة بالتيفلون وحوض حماية من الفولاذ 316L ضد انسكابات حمض الكبريتيك الساخن.',
        },
      ],
      specifications: [
        { keyEn: 'Temperature Range', keyAr: 'مجال الحرارة', valueEn: 'Ambient to 450 °C (±1.5 °C uniformity)', valueAr: 'من حرارة الغرفة حتى 450 °C (ثبات ±1.5 °C)' },
        { keyEn: 'Ramp Programs', keyAr: 'برامج التسخين المتدرجة', valueEn: 'Up to 10 programmable temperature/time plateaus', valueAr: 'حتى 10 مراحل مبرمجة لمنع فوران البروتين والدهون' },
      ],
    },
    {
      id: 'kjeldahl_borosilicate_tubes',
      nameEn: '250 mL Heavy-Wall Borosilicate 3.3 Digestion Tubes & Exhaust Manifold',
      nameAr: 'أنابيب الهضم البوروسيليكات (250 مل) وغطاء الشفط الزجاجي المتشعب',
      subtitleEn: 'Thermal-shock proof flasks sealed via PTFE/Viton exhaust suction header',
      subtitleAr: 'أنابيب تتحمل صدمة التبريد مع مشعب زجاجي محكم لسحب أبخرة ثالث أكسيد الكبريت',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Precision-annealed thick-wall Borosilicate 3.3 flasks (250/300 mL) paired with a glass exhaust manifold lined with FKM seals that captures heavy white SO2/SO3 acid mist cleanly before escaping into the hood.',
      descriptionAr:
        'أنابيب زجاجية سميكة الجدار من البوروسيليكات 3.3 عالية المقاومة للصدمات الحرارية (420 °C)، يعلوها مجمع شفط زجاجي (Manifold) مزود بحلقات الفايتون لسحب سحب دخان SO2/SO3 الكثيفة قبل انتشارها.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Thermal Shock & Acid Mist Containment',
          titleAr: 'تحمّل الصدمات الحرارية وعزل أبخرة الكبريتيك',
          contentEn: '3.3 Borosilicate annealing prevents cracking under rapid thermal transitions while FKM/PTFE manifold seals maintain negative-pressure fume capture.',
          contentAr: 'زجاج البوروسيليكات 3.3 يمنع التشقق الحراري وتُحكم حلقات الفايتون سحب الأبخرة الحامضية.',
        },
      ],
      specifications: [
        { keyEn: 'Glassware Grade', keyAr: 'نوع الزجاج', valueEn: '3.3 Borosilicate Heavy Wall (NS / Rim Top)', valueAr: 'بوروسيليكات 3.3 سميك الجدران' },
        { keyEn: 'Manifold Seal', keyAr: 'موانع تسرب المشعب', valueEn: 'PTFE / Viton chemical fume cones', valueAr: 'مخاريط إحكام من Viton و PTFE المقاوم للأحماض' },
      ],
    },
    {
      id: 'kjeldahl_acid_fume_scrubber',
      nameEn: 'Two-Stage Neutralizing Acid Fume Scrubber Unit (inside Fume Hood)',
      nameAr: 'وحدة غسل ومعادلة أبخرة الأحماض ثنائية المراحل (داخل ساحبة الأبخرة)',
      subtitleEn: 'Condenses SO3 mist and neutralizes acidic vapors with 15% NaOH & carbon pack',
      subtitleAr: 'تكثيف الضباب الحمضي ومعادلته بمحلول NaOH وفلتر الكربون النشط',
      roleType: 'optional_config',
      visualKey: 'degasser',
      descriptionEn:
        'Essential environmental & operator safety unit mounted inside the acid-scrubbed chemical fume hood. Draws corrosive sulfur trioxide vapors from the manifold through an iced/cooled pre-condenser, a bubbling 15% NaOH neutralizing tank, and an activated-charcoal polish cartridge.',
      descriptionAr:
        'وحدة أمان وحماية بيئية إلزامية متصلة بمجمع الشفط، تسحب الأبخرة الحمضية عبر مكثف أولي ثم تمررها فقاعياً عبر محلول هيدروكسيد الصوديوم (15% NaOH) لمعادلة SO3/H2SO4 ثم عبر فلتر كربون منشط.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Three-Stage Acid Gas Neutralization',
          titleAr: 'المعادلة الكيميائية الثلاثية لأبخرة SO₃',
          contentEn: 'Pre-condensation removes H2O/acid mist before bubbling through 15% NaOH solution and activated charcoal polishing.',
          contentAr: 'تكثيف أولي ثم فقاعات عبر هيدروكسيد الصوديوم 15% وفلترة بالكربون النشط لحماية الساحبة والبيئة.',
        },
      ],
      specifications: [
        { keyEn: 'Neutralization Stages', keyAr: 'مراحل المعادلة', valueEn: '1) Condensation, 2) Alkaline NaOH Wash, 3) Carbon', valueAr: '1) تكثيف، 2) غسيل قلوي NaOH، 3) فحم منشط' },
        { keyEn: 'Wet Path Material', keyAr: 'مادة المسار الرطب', valueEn: 'PP, PVDF, Borosilicate 3.3 & Viton', valueAr: 'بولي بروبيلين و PVDF وبوروسيليكات 3.3' },
      ],
    },
    {
      id: 'kjeldahl_steam_distillation_unit',
      nameEn: 'Automated Steam Generator, NaOH Doser & Borosilicate Condenser',
      nameAr: 'وحدة التقطير الآلية بمولد البخار وضخ NaOH والمكثف الزجاجي',
      subtitleEn: 'Safe interlocked steam distillation chamber with anti-suckback protection',
      subtitleAr: 'مولد بخار متحكم باستطاعته مع مضخة قلوي دقيقة وحماية من الارتداد السالب',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Microprocessor-controlled distillation unit with an optical safety-door sensor, diaphragm NaOH dosing pump (32–40% alkali), selectable-power stainless steam boiler (30–100% steam output), splash trap bulb preventing alkaline carryover, and coiled cooling condenser.',
      descriptionAr:
        'برج التقطير الآلي المجهز بحساس إغلاق باب الأمان، ومضخة غشائية لحقن هيدروكسيد الصوديوم، وغلاية بخار فولاذية متغيرة القدرة (30–100%) لتحرير الأمونيا بسرعة، مع مصيدة رذاذ تمنع تطاير القلوي إلى المبرد الزجاجي الحلزوني.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Steam Distillation & Splash-Head Integrity',
          titleAr: 'الوقاية من تطاير القلوي والارتداد الماص',
          contentEn:
            'Even a 0.1 mL droplet of 40% NaOH carried mechanically over the splash trap completely ruins the titration. The Kjeldahl bulb creates centrifugal mist separation before ammonia enters the cooled condenser.',
          contentAr:
            'إذا انتقلت قطرة واحدة من محلول NaOH المركز عبر المكثف فإنها ترفع النتيجة كاذباً؛ لذا يفصل مصيد الرذاذ (Splash Head) أي قطيرات مرافقة للبخار.',
        },
      ],
      specifications: [
        { keyEn: 'Distillation Time', keyAr: 'زمن التقطير النموذجي', valueEn: '3 – 5 minutes per sample (~30 mL/min steam)', valueAr: '3 إلى 5 دقائق (~30 مل/دقيقة بخار)' },
        { keyEn: 'Recovery Efficiency', keyAr: 'كفاءة استرداد النيتروجين', valueEn: '> 99.5% on NH4Cl / Acetanilide check', valueAr: 'أكبر من 99.5% على معيار كلوريد الأمونيوم' },
        { keyEn: 'Safety Interlocks', keyAr: 'حساسات الأمان', valueEn: 'Tube presence, safety shield lock & boiler level', valueAr: 'حساس وجود الأنبوب، غلق الباب، ومستوى الغلاية' },
      ],
    },
    {
      id: 'kjeldahl_boric_receiver_titration',
      nameEn: 'Boric Acid Receiver Flask & Standardization Titration Interface',
      nameAr: 'دورق استقبال حمض البوريك ووحدة المعايرة الدستورية المكملة',
      subtitleEn: 'Submerged delivery tip trapping volatile ammonia cleanly for HCl assay',
      subtitleAr: 'أنبوب تقطير مغموس تحت حمض البوريك 4% لمنع هروب الأمونيا قبل المعايرة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Erlenmeyer receiver flask (250–500 mL) positioned on a raised platform so the condenser outlet tip dips beneath 4% boric acid solution (or standardized 0.1N H2SO4 for USP <461> back-titration). Prevents any escape of unabsorbed gaseous NH3.',
      descriptionAr:
        'دورق استقبال إرلنماير سعة 250–500 مل يثبت بحيث ينغمس طرف المكثف أسفل سطح حمض البوريك 4% (المحتوي على مشعر مختلط) أو كمية مقاسة من حمض H2SO4 القياسي وفق USP <461> لحجز كل جزيء أمونيا دون فقد غازي.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Submerged Tip & Quantitative Ammonia Capture',
          titleAr: 'الالتقاط الكمي للأمونيا تحت سطح حمض البوريك',
          contentEn: 'Submerging the condenser outlet beneath 4% boric acid prevents volatile NH3 escape prior to standardized HCl/H2SO4 acidimetry.',
          contentAr: 'غمر طرف المكثف تحت حمض البوريك يمنع تبخر NH₃ قبل المعايرة الحجمية الدقيقة.',
        },
      ],
      specifications: [
        { keyEn: 'Receiver Solution', keyAr: 'محلول الاستقبال', valueEn: '2–4% H3BO3 or Standard 0.1N H2SO4 (USP <461>)', valueAr: 'حمض البوريك 2–4% أو H2SO4 قياسي' },
        { keyEn: 'Applicable Standards', keyAr: 'المراجع الدستورية', valueEn: 'USP <461>, EP 2.5.9, AOAC 984.13, ISO 8968', valueAr: 'USP <461>, EP 2.5.9, AOAC 984.13, ISO 8968' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_kj_block', x: 0.28, y: 0.56, componentId: 'kjeldahl_infrared_block_digester', labelEn: '420°C Block Digester', labelAr: 'كتلة الهضم الحراري', roleType: 'core' },
    { id: 'hs_kj_tubes', x: 0.28, y: 0.28, componentId: 'kjeldahl_borosilicate_tubes', labelEn: '250mL Tubes & Manifold', labelAr: 'أنابيب الهضم والمشعب', roleType: 'core' },
    { id: 'hs_kj_scrub', x: 0.54, y: 0.30, componentId: 'kjeldahl_acid_fume_scrubber', labelEn: 'Acid Fume Scrubber', labelAr: 'غاسل أبخرة الأحماض', roleType: 'optional_config' },
    { id: 'hs_kj_distill', x: 0.75, y: 0.36, componentId: 'kjeldahl_steam_distillation_unit', labelEn: 'Steam Distillation Unit', labelAr: 'وحدة التقطير بالبخار', roleType: 'core' },
    { id: 'hs_kj_recv', x: 0.78, y: 0.70, componentId: 'kjeldahl_boric_receiver_titration', labelEn: 'Receiver & Titration Flask', labelAr: 'دورق الاستقبال والمعايرة', roleType: 'core' },
  ],
};

export const GENERIC_MUFFLE_FURNACE_DATA: Instrument = {
  id: 'generic_muffle_furnace',
  nameEn: 'High-Temperature Ceramic Muffle Furnace (1000–1200 °C)',
  nameAr: 'فرن الترميد والحرق الكهربائي عالي الحرارة (Muffle Furnace 1000–1200 °C)',
  techniqueEn: 'Controlled Gravimetric Ashing, Calcination & Sulfated Ignition (USP <281>)',
  techniqueAr: 'الترميد الوزني المتحكم به، التكليس، والمتبقي عند الاشتعال الكبريتي USP <281>',
  taglineEn: 'Compendial Residue on Ignition / Sulfated Ash & Total Ash Determination up to 1100 °C per USP <281> & EP 2.4.14',
  taglineAr: 'تعيين المتبقي عند الاشتعال والرماد الكبريتي والرماد الكلي حتى 1100 °C وفق USP <281> و EP 2.4.14',
  descriptionEn:
    'The High-Temperature Chamber Muffle Furnace is the compulsory gravimetric workhorse for Residue on Ignition / Sulfated Ash (USP <281>, EP 2.4.14), Loss on Ignition (USP <733>), and Total / Acid-Insoluble Ash determinations in pharmaceuticals, excipients, foods, and polymers. Samples weighed inside pre-ignited platinum, quartz, or glazed porcelain crucibles are moistened with concentrated sulfuric acid (when testing Sulfated Ash), gently charred over a hotplate until white fumes cease, and transferred to the vacuum-formed high-purity alumina ceramic muffle chamber. Programmed PID ramping maintains 600 ± 50 °C (for USP <281>) or up to 1000–1100 °C (for ceramic calcination & refractory total ash) with natural chimney airflow oxidizing residual carbon completely until constant gravimetric mass (Δm ≤ 0.5 mg) is reached after cooling in a silica-gel desiccator.',
  descriptionAr:
    'فرن الترميد الكهربائي ذو الغرفة السيراميكية (Muffle Furnace) هو الجهاز المرجعي الإلزامي لإجراء فحوصات المتبقي عند الاشتعال والرماد الكبريتي (Residue on Ignition / Sulfated Ash وفق USP <281> و EP 2.4.14) والفقد بالاشتعال (USP <733>) والرماد الكلي في الصناعات الدوائية والغذائية. تُوزن العينة بدقة داخل بوتقة بلاتين أو كوارتز أو خزف مُعايرة ومُثبتة الوزن مسبقاً، وتُفحم تدريجياً مع بضع قطرات من حمض الكبريتيك ثم تدخل حجرة الاحتراق العازلة المبنية من ألياف الألومينا النقية حيث يرفع التحكم الرقمي PID درجة الحرارة إلى 600 ± 50 °C (أو حتى 1000–1100 °C للتكليس) مع مدخنة تهوية طبيعية لأكسدة كافة بقايا الكربون تماماً، فتتبقى الشوائب المعدنية غير العضوية فقط لوزنها بعد التبريد في المجفف (Desiccator) حتى ثبات الوزن (فرق ≤ 0.5 ملغ).',
  workflowStepsEn: [
    'Crucible Conditioning to Constant Mass: Clean platinum, quartz, or porcelain crucible is ignited at 600 ± 50 °C for 30 min, cooled in a P2O5/silica-gel desiccator for 45 min, and tared on an analytical balance until ΔW ≤ 0.5 mg',
    'Sample Weighing & Acid Charring (if Sulfated Ash): 1–2 g of API or excipient is weighed into the tared crucible, moistened with 1 mL H2SO4, and gently fumed dry in a fume hood',
    'Programmed Ramp Ignition inside Muffle Chamber: Crucibles are placed inside the ceramic hearth using long stainless tongs; furnace ramps cleanly to 600 ± 50 °C (USP <281>) or 550/900 °C per monograph',
    'Oxidative Carbon Burn-Off: Natural chimney draft supplies stoichiometric oxygen over the glowing crucibles until all black carbon particles oxidize cleanly to white/grey inorganic ash',
    'Desiccator Equilibration: Using insulated gloves and tongs, crucibles transfer immediately at < 200 °C to a sealed desiccator to equilibrate to room temperature without absorbing atmospheric moisture',
    'Gravimetric Repeat-Ignition Check & %ROI Assay: Final mass is weighed; repeat 30-min ignition cycles run until consecutive weighings agree within 0.5 mg before computing % Residue on Ignition',
  ],
  workflowStepsAr: [
    'تهيئة وتثبيت وزن البوتقة الفارغة: تُسخّن بوتقة البلاتين أو الكوارتز أو الخزف النظيفة عند 600 ± 50 °C لمدة 30 دقيقة، وتُبرد في المجفف ثم تُوزن وتُكرر الدورة حتى يصبح فرق الكتلة ≤ 0.5 ملغ',
    'وزن العينة والتفحيم الحمضي المسبق: تُوزن 1–2 غ من العينة داخل البوتقة، وتُبلل بحمض الكبريتيك المركز (لاختبار الرماد الكبريتي) وتُبخر بهدوء تحت ساحبة الأبخرة حتى يتوقف الدخان الأبيض',
    'الترميد المبرمج في حجرة الفرن: توضع البوتقات في قلب الحجرة السيراميكية بملاقط طويلة وتُبرمج دالة PID للصعود التدريجي نحو 600 ± 50 °C (أو حتى 1000 °C للمواد الغذائية/السيراميك)',
    'أكسدة الكربون بالكامل: يدخل الهواء عبر المدخنة العلوية لأكسدة آخر ذرة كربون سوداء حتى يتحول المتبقي إلى رماد معدني أبيض أو رمادي متجانس',
    'التبريد المحكم داخل المجفف (Desiccator): تُنقل البوتقات الساخنة بملاقط معدنية وقفازات حرارية إلى مجفف زجاجي مفرغ من الرطوبة لتصل لحرارة الغرفة دون امتصاص أي ماء من الجو',
    'التحقق من ثبات الوزن وحساب %ROI: تُوزن البوتقة بميزان تحليلي وتُعاد دورة الحرق 30 دقيقة للتحقق من ثبات الوزن (ΔW ≤ 0.5 ملغ) وحساب النسبة المئوية للرماد وفق USP <281>',
  ],
  components: [
    {
      id: 'muffle_ceramic_chamber',
      nameEn: 'Vacuum-Formed High-Purity Alumina Fiber Muffle Chamber & Counterbalanced Door',
      nameAr: 'حجرة الترميد السيراميكية المصنوعة من ألياف الألومينا وباب الأمان العكسي',
      subtitleEn: 'Low-thermal-mass monolithic refractory cavity minimizing outer shell heat',
      subtitleAr: 'عازل سيراميكي أحادي الكتلة يحتفظ بـ 1000 °C داخلياً ويبقي السطح الخارجي آمناً',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Precision vacuum-formed ceramic fiber chamber with thick monolithic alumina hearth floor tiles and an upward-parallelogram door mechanism that swings hot inner refractory surface away from the operator.',
      descriptionAr:
        'غرفة احتراق مصنوعة من ألياف الألومينا عالية النقاوة مع لوح أرضية سيراميكي مقاوم للتآكل الحمضي، وباب مفصلي متوازي الأضلاع يرتفع للأعلى بحيث يظل وجه الباب الحار متجهاً بعيداً عن يد ووجه المحلل عند الفتح.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Alumina Fiber Thermal Insulation & Stainless Double-Wall Shell',
          titleAr: 'عزل ألياف الألومينا والغلاف المعدني ثنائي الجدار',
          contentEn:
            'Chamber inner walls: High-purity >95% Alumina-Silica ceramic fiber (density 0.35 g/cm³) allowing rapid heat-up without thermal cracking. Outer chassis: Dual-wall air-gap brushed AISI 304 stainless steel housing.',
          contentAr:
            'الجدران الداخلية: ألياف سيراميك ألومينا عالية النقاء (>95%) خفيفة الكتلة الحرارية تتيح تسخيناً سريعاً دون تشقق؛ الهيكل الخارجي: غلاف فولاذي 304 ثنائي الجدار مبرد بتدفق الهواء.',
        },
      ],
      specifications: [
        { keyEn: 'Maximum Temperature', keyAr: 'درجة الحرارة القصوى', valueEn: '1100 °C or 1200 °C continuous (600 °C USP <281>)', valueAr: '1100 – 1200 °C مستمرة (600 °C لفحص USP <281>)' },
        { keyEn: 'Thermal Uniformity', keyAr: 'التجانس الحراري داخل الحجرة', valueEn: '± 5.0 °C across usable hearth volume', valueAr: '± 5.0 °C عبر مساحة البوتقات الصالحة' },
        { keyEn: 'Door Safety Switch', keyAr: 'مفتاح أمان الباب', valueEn: 'Automatic heater relay cutoff upon door opening', valueAr: 'فصل كهربائي فوري للسخانات لحظة فتح الباب' },
      ],
    },
    {
      id: 'muffle_heating_elements',
      nameEn: 'Embedded Kanthal FeCrAl Resistance Wire / Ceramic-Sheathed Heating Coils',
      nameAr: 'ملفات التسخين المقاومة (Kanthal A1 FeCrAl) المغلفة بالسيراميك',
      subtitleEn: 'Four-sided radiant heating shielded from corrosive H2SO4 acid vapors',
      subtitleAr: 'عناصر تسخين رباعية الجوانب محمية بقوالب خزفية ضد تآكل أبخرة الكبريتيك',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'High-resistivity iron-chromium-aluminum (Kanthal A1 / APM) spiral heating wires embedded inside sealed ceramic muffle plates or quartz sheath tubes. Embedding protects wires from sulfuric acid vapor corrosion encountered during USP <281> Sulfated Ash runs.',
      descriptionAr:
        'أسلاك مقاومة كهربائية من سبيكة الحديد والكروم والألمنيوم (Kanthal A1) مطمورة داخل ألواح سيراميك أو أنابيب كوارتز واقية؛ يمنع هذا العزل وصول أبخرة حمض الكبريتيك التآكلية إلى أسلاك التسخين أثناء اختبارات الرماد الكبريتي.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Kanthal A1 Passivation & Acid Protection',
          titleAr: 'سبيكة كانثال المحمية ضد أبخرة الكبريتيك',
          contentEn: 'Ceramic-sheathed FeCrAl spiral coils prevent oxide flaking into open crucibles and survive H2SO4 vapor during USP <281> charring.',
          contentAr: 'العزل الخزفي يمنع تساقط القشور داخل البوتقات ويحمي الملفات من أبخرة حمض الكبريتيك.',
        },
      ],
      specifications: [
        { keyEn: 'Alloy Composition', keyAr: 'سبيكة السخانات', valueEn: 'Kanthal A1 / APM (FeCrAl oxide passivation film)', valueAr: 'سبيكة Kanthal A1 ذات طبقة الأكسيد الحامية' },
        { keyEn: 'Power Rating', keyAr: 'القدرة الكهربائية', valueEn: '2.5 – 4.5 kW rapid heating to 1000 °C in 35 min', valueAr: '2.5 – 4.5 كيلوواط (بلوغ 1000 °C خلال 35 دقيقة)' },
      ],
    },
    {
      id: 'muffle_thermocouple_pid',
      nameEn: 'Type-K / Type-S Platinum Thermocouple & Multi-Segment PID Controller',
      nameAr: 'المزدوجة الحرارية (Type-K / S) ووحدة التحكم الرقمية PID',
      subtitleEn: 'Programmable ramp-soak microprocessor with independent over-temperature safety limiter',
      subtitleAr: 'معالج دقيق للتحكم بالصعود التدريجي مع قاطع أمان ميكانيكي ضد فرط الحرارة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Sheathed Type-K (NiCr-Ni) or Platinum-Rhodium Type-S sensor positioned cleanly above the crucible zone, coupled to an autoadaptive PID controller with multi-segment ramp/dwell programs and an independent Class 2 over-temperature cutout limiter.',
      descriptionAr:
        'مزدوجة حرارية مدرعة من النوع Type-K أو البلاتيني Type-S موضوعة بدقة أعلى منطقة البوتقات، موصولة بمتحكم PID متعدد الخطوات (لتجنب تطاير العينة بالتسخين المفاجئ) مع حساس حماية ثانٍ مستقل يقطع الطاقة عند تجاوز الحرارة القصوى.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Multi-Segment Ramp & Over-Temperature Safety',
          titleAr: 'التدرج الحراري المبرمج والحماية من فرط الحرارة',
          contentEn: 'Stepwise ramps prevent sample spattering while independent Class 2 OTP electronics ensure thermal runaway shutdown.',
          contentAr: 'تدرج بطيء يمنع تطاير العينة مع قاطع حماية ثانٍ مستقل عند تجاوز الحد الحراري.',
        },
      ],
      specifications: [
        { keyEn: 'Sensor Type', keyAr: 'نوع الحساس', valueEn: 'Inconel-sheathed Type-K (or Ceramic Type-S Pt-Rh)', valueAr: 'Type-K غلاف إنكونيل أو Type-S بلاتين-روديوم' },
        { keyEn: 'Control Accuracy', keyAr: 'دقة التثبيت', valueEn: '± 1 °C PID setpoint resolution', valueAr: 'دقة ضبط ± 1 °C على الشاشة الرقمية' },
      ],
    },
    {
      id: 'muffle_exhaust_chimney',
      nameEn: 'Refractory Top Flue Chimney & Active Fume Exhaust Duct',
      nameAr: 'المدخنة الحرارية العلوية ونظام سحب غازات الاحتراق والأبخرة',
      subtitleEn: 'Natural or fan-assisted draft supplying O2 while venting corrosive combustion gases',
      subtitleAr: 'تيار سحب عمودي يمد الحجرة بالأكسجين اللازم للأكسدة ويطرد غازات الكبريت',
      roleType: 'optional_config',
      visualKey: 'degasser',
      descriptionEn:
        'Insulated ceramic/stainless top flue mounted through the furnace crown, engineered to draw fresh air gently through the bottom intake vent across the crucibles for complete carbon oxidation while exhausting SO3, CO2, and pyrolysis fumes into laboratory ductwork.',
      descriptionAr:
        'مدخنة من الخزف والفولاذ المقاوم للحرارة تعلو سقف الفرن لتأمين دخول تيار هوائي لطيف من الأسفل يغذي البوتقات بالأكسجين لأكسدة الفحم بالكامل، مع طرد أبخرة الاحتراق والرماد مباشرة نحو مدخنة السحب المخبرية.',
      informationSections: [
        {
          id: 'function',
          titleEn: 'Aerobic Draft & Combustion Fume Extraction',
          titleAr: 'تهوية الحجرة وطرد غازات الاحتراق',
          contentEn: 'Thermal convection draws O2 through lower intake vents to burn off black char and exhausts SO3/CO2 safely overhead.',
          contentAr: 'يمد الحجرة بالأكسجين لإتمام أكسدة الكربون ويطرد غازات الكبريت عبر المدخنة العلوية.',
        },
      ],
      specifications: [
        { keyEn: 'Airflow Architecture', keyAr: 'مسار التهوية', valueEn: 'Lower ambient intake -> Top ceramic flue stack', valueAr: 'سحب هواء سفلي طبيعي -> طرد علوي بالمدخنة' },
        { keyEn: 'Flue Diameter', keyAr: 'قطر أنبوب المدخنة', valueEn: '60 mm ceramic-lined exhaust neck', valueAr: 'عنق طرد مبطن بالسيراميك بقطر 60 مم' },
      ],
    },
    {
      id: 'muffle_crucibles_desiccator',
      nameEn: 'Platinum / Quartz / Porcelain Crucibles, Long Tongs & Desiccator Station',
      nameAr: 'بوتقات البلاتين والكوارتز والخزف، الملاقط الطويلة، ومحطة المجفف الزجاجي',
      subtitleEn: 'Non-hygroscopic gravimetric vessels cooled to constant weight per USP <281>',
      subtitleAr: 'أوعية ترميد خاملة تُبرد في جو جاف تماماً لضمان ثبات الوزن الدستوري ΔW ≤ 0.5 mg',
      roleType: 'optional_config',
      visualKey: 'flow_cell',
      descriptionEn:
        'Crucibles matched chemically to sample matrix (99.95% Platinum/Pt-5%Au for sulfated ash/HF resistance, high-purity fused silica for acid resistance, or glazed alumina/porcelain for routine organic ashing), paired with 450 mm 316L tongs and vacuum desiccator.',
      descriptionAr:
        'بوتقات مخصصة وفق طبيعة العينة: بلاتين نقي للرماد الكبريتي الصيدلاني (مقاوم تام للحمض والحرارة وذو كتلة ثابتة)، أو كوارتز منصهر، أو خزف بورسلين مزجج، وتُنقل بملاقط فولاذ مقاوم للصدأ بطول 450 مم إلى المجفف الزجاجي المشبع بهلام السيليكا الجاف.',
      informationSections: [
        {
          id: 'maintenance',
          titleEn: 'Desiccator Cooling & Constant Mass Criterion',
          titleAr: 'التبريد الجاف ومعيار ثبات الوزن Δm ≤ 0.5 mg',
          contentEn: 'Hot crucibles must cool inside a sealed silica-gel/P2O5 desiccator to prevent hygroscopic moisture gain before analytical balance weighing.',
          contentAr: 'التبريد داخل المجفف الزجاجي يمنع امتصاص الرطوبة الجوية قبل الوزن الميكروني الدقيق.',
        },
      ],
      specifications: [
        { keyEn: 'Constant Mass Rule', keyAr: 'قاعدة ثبات الوزن USP <281>', valueEn: 'Consecutive weighings within ≤ 0.5 mg (0.0005 g)', valueAr: 'الفرق بين وزنتين متتاليتين بعد التبريد ≤ 0.5 ملغ' },
        { keyEn: 'Crucible Materials', keyAr: 'مادة البوتقات', valueEn: 'Platinum (Pt 99.95%), Fused Quartz, Glazed Porcelain', valueAr: 'بلاتين نقي، كوارتز منصهر، أو خزف مزجج' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_muf_chamber', x: 0.35, y: 0.45, componentId: 'muffle_ceramic_chamber', labelEn: 'Alumina Muffle Chamber', labelAr: 'الحجرة السيراميكية', roleType: 'core' },
    { id: 'hs_muf_heaters', x: 0.35, y: 0.25, componentId: 'muffle_heating_elements', labelEn: 'Kanthal Heating Coils', labelAr: 'ملفات التسخين المحمية', roleType: 'core' },
    { id: 'hs_muf_pid', x: 0.72, y: 0.70, componentId: 'muffle_thermocouple_pid', labelEn: 'Thermocouple & PID', labelAr: 'الحساس ووحدة PID', roleType: 'core' },
    { id: 'hs_muf_chimney', x: 0.50, y: 0.14, componentId: 'muffle_exhaust_chimney', labelEn: 'Exhaust Flue Chimney', labelAr: 'مدخنة سحب الأبخرة', roleType: 'optional_config' },
    { id: 'hs_muf_crucible', x: 0.74, y: 0.36, componentId: 'muffle_crucibles_desiccator', labelEn: 'Crucibles & Desiccator', labelAr: 'البوتقات والمجفف', roleType: 'optional_config' },
  ],
};

export const GENERIC_MICROWAVE_DIGESTER_DATA: Instrument = {
  id: 'generic_microwave_digester',
  nameEn: 'Closed-Vessel High-Pressure Microwave Acid Digestion System',
  nameAr: 'جهاز الهضم الحمضي بالميكروويف تحت الضغط المغلق (Microwave Digestion System)',
  techniqueEn: 'Closed-Vessel High-Pressure Microwave Mineralization (240 °C / 80 bar)',
  techniqueAr: 'التمعدن الحمضي بالميكروويف داخل أوعية مغلقة عالية الضغط (240 °C / 80 bar)',
  taglineEn: 'Mandatory Elemental Impurities Sample Preparation for Volatile As, Hg, Pb & Cd per USP <233>, ICH Q3D & EPA 3052',
  taglineAr: 'التحضير القياسي المغلق لفحص الشوائب العنصرية والمعادن المتطايرة لـ ICP-MS و AAS وفق USP <233> و EPA 3052',
  descriptionEn:
    'The Closed-Vessel Microwave Acid Digestion System is the mandatory sample-mineralization platform prescribed by USP <233> (Elemental Impurities Procedures), ICH Q3D, and EPA 3052 prior to ICP-MS, ICP-OES, or AAS analysis. Unlike open-beaker hotplate digestions which lose volatile heavy metals (Mercury, Arsenic, Selenium, Antimony) to the atmosphere and expose samples to ambient dust contamination, microwave radiation couples directly with polar acid ions (HNO3, HCl, H2O2, HF) inside sealed inert PTFE-TFM vessels reinforced by ceramic/PEEK high-strength jackets. Temperatures rapidly reach 200–240 °C under autogenous pressures of 40–80 bar, breaking down even insoluble polymer matrices, active pharmaceutical ingredients, and silicates in 20 minutes into crystal-clear aqueous solutions with 100% elemental spike recovery.',
  descriptionAr:
    'يُعد جهاز الهضم الحمضي بالميكروويف داخل أوعية الضغط المغلقة التقنية التحضيرية الإلزامية المعتمدة دستورياً في فصول USP <233> و EP 2.4.20 و EPA 3052 قبل حقن العينات في أجهزة ICP-MS أو AAS. على عكس الهضم المفتوح على السخان الذي يفقد العناصر المتطايرة السامة (كالزئبق Hg والزرنيخ As والسيلينيوم Se) في الهواء ويعرض العينة للتلوث المعدني الجوي، تُسلّط موجات الميكروويف (2.45 GHz) مباشرة داخل تجويف فولاذي مدرع على أوعية تيفلون TFM عالية النقاوة محمية بأكمام PEEK/سيراميك، فتتفاعل مع أيونات الأحماض القطبية (HNO3 + H2O2 + HCl/HF) لترتفع الحرارة خلال دقائق إلى 200–240 °C تحت ضغط ذاتي يبلغ 40–80 bar، مما يهضم أقسى المركبات العضوية والدوائية والبوليمرات بالكامل خلال 20 دقيقة محولاً إياها إلى محلول مائي رائق باسترداد عنصري يقارب 100%.',
  workflowStepsEn: [
    'Trace-Metal Clean Weighing & Acid Addition: 0.25–0.50 g of sample is weighed directly into acid-cleaned PTFE-TFM liners and spiked with sub-boiled trace-grade HNO3 (5–8 mL) + H2O2 (1–2 mL)',
    'Pre-Reaction Degassing & Vessel Torque Sealing: After initial effervescence subsides (10 min), burst-disc vent seals and ceramic/PEEK outer jackets are torqued cleanly onto the carousel',
    'Rotary Carousel Loading & Sensor Engagement: Sealed rotor drops into the 316L armored cavity; fiber-optic internal probe or dual IR/pressure sensors lock onto reference vessels',
    'Microwave Ramp & Mineralization Hold (200–220 °C): Dual magnetrons pulse dynamically via PID feedback so vessel contents ramp cleanly in 15 min and hold at 200 °C / 40 bar for 15–20 min',
    'Active Forced-Air Cooldown (< 50 °C): High-CFM blower cools sealed vessels inside the safety cavity below acid boiling point before door interlock releases',
    'Controlled Venting & Quantitative Transfer to ICP-MS Volumetric Flask: Residual NOx gas vents gently inside a fume hood before diluting crystal-clear digestate with 18.2 MΩ·cm ultrapure water',
  ],
  workflowStepsAr: [
    'الوزن النظيف وإضافة الأحماض فائقة النقاء: تُوزن 0.25–0.50 غ من العينة داخل أوعية التفلون المنقاة وتُضاف أحماض فائقة النقاء (HNO3 + H2O2)',
    'ترك التفاعل الأولي وإحكام الغلق بعزم محدد: يُترك الفوران الأولي لدقائق ثم تُغلق الأوعية بأقراص انفجار الأمان وأكمام التسليح من السيراميك/PEEK',
    'التحميل في التجويف المدرع وتثبيت الحساسات: يُوضع القرص الدوار داخل غرفة الفولاذ 316L المدرعة ويُربط مسبار الألياف الضوئية أو مستشعرات الحرارة IR والضغط',
    'التسخين المبرمج والهضم تحت الضغط (200–220 °C): تضخ المغنطرونات طاقة ميكروويف مضبوطة ترفع الحرارة إلى 200 °C (ضغط 40–60 bar) لمدة 15–20 دقيقة حتى التفكك التام',
    'التبريد القسري المؤمّن (< 50 °C): تضخ مراوح السحب تيار هواء بارد لتخفيض الحرارة والضغط قبل أن يفك القفل الأوتوماتيكي للباب',
    'التنفيس الآمن والتمديد للـ ICP-MS: تُفتح الصمامات داخل ساحبة الأبخرة لطرد أبخرة أكاسيد النيتروجين، ثم يُمدد المحلول الرائق بماء Type 1 فائق النقاء',
  ],
  components: [
    {
      id: 'mw_magnetron_waveguide',
      nameEn: 'Dual-Magnetron 2.45 GHz Generator & Stainless Armored 316L Cavity',
      nameAr: 'مولدات الميكروويف المزدوجة (2.45 GHz) والتجويف الفولاذي المدرع 316L',
      subtitleEn: 'Homogeneous waveguide stirrer mode inside acid-resistant PTFE-lined steel chamber',
      subtitleAr: 'توزيع متجانس لطاقة الميكروويف داخل حجرة فولاذ 316L مبطنة بطلاء فلوروبوليمر',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Heavy-gauge AISI 316L stainless steel reaction cavity coated internally with multi-layer PFA/PTFE fluoropolymer to resist stray acid mists, fed by dual synchronized 900 W magnetrons through rotating mode stirrers.',
      descriptionAr:
        'غرفة تفاعل مصفحة من الفولاذ 316L الثقيل ومطلية داخلياً بعدة طبقات من التيفلون PFA المقاوم لأشد الأحماض، تتغذى بمولدي ميكروويف (2 × 900 واط عند تردد 2.45 GHz) مع موزعات موجية تمنع النقاط الساخنة والباردة.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: '2.45 GHz Mode-Stirred Microwave Field',
          titleAr: 'تجانس مجال الميكروويف وحماية التجويف ببطانة PFA',
          contentEn: 'Dual synchronized magnetrons couple energy uniformly into every digestion vessel while multilayer fluoropolymer coating protects 316L walls.',
          contentAr: 'توزيع متجانس لطاقة الماغنترون المزدوج مع طلاء PFA يحمي جدران 316L من أبخرة الأحماض.',
        },
      ],
      specifications: [
        { keyEn: 'Microwave Power', keyAr: 'استطاعة الميكروويف', valueEn: '1800 W continuous PID-modulated (2.45 GHz)', valueAr: '1800 واط متغيرة مستمرة (2.45 GHz)' },
        { keyEn: 'Cavity Armor', keyAr: 'تصفيح الحجرة', valueEn: '316L SS + multi-layer PFA fluoropolymer liner', valueAr: 'فولاذ 316L مدرع + بطانة PFA مانعة للتآكل' },
      ],
    },
    {
      id: 'mw_tfm_rotor_carousel',
      nameEn: 'High-Purity PTFE-TFM Reaction Vessels & PEEK/Ceramic Reinforcement Rotor',
      nameAr: 'أوعية التفاعل النقية من PTFE-TFM وأكمام التسليح من PEEK والسيراميك',
      subtitleEn: '12–24 position rotating carousel enduring 240 °C & 80 bar with zero metal leaching',
      subtitleAr: 'قرص دوار لـ 12–24 وعاءً يتحمل حتى 240 °C و 80 bar بدون تسريب أي شوائب معدنية',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'Wetted sample liners precision-molded from ultra-pure modified polytetrafluoroethylene (PTFE-TFM, zero trace-metal contamination down to ppt levels), slipped inside high-tensile woven glass-fiber / PEEK or ceramic armor sleeves mounted on a continuous turntable.',
      descriptionAr:
        'أوعية داخلية مصبوبة من بوليمر PTFE-TFM فائق النقاوة (خالٍ تماماً من شوائب المعادن عند مستويات ppt)، محاطة بأكمام تسليح ميكانيكية عالية التحمل من PEEK أو الألياف الزجاجية/السيراميك فوق قرص دوار متواصل الحركة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Why PTFE-TFM & PEEK/Ceramic Armor?',
          titleAr: 'سر اختيار بوليمر PTFE-TFM وأكمام PEEK',
          contentEn:
            'Standard PTFE creeps and deforms above 200 °C under acid vapor pressure; modified TFM resists creep and trace gas permeation while transparent to microwaves, and PEEK sleeves bear the 40–100 bar mechanical hoop stress.',
          contentAr:
            'يقاوم PTFE-TFM الزحف الحراري والنفاذية عند 220–240 °C مع سماحه بمرور أمواج الميكروويف بحرية، بينما تتحمل أكمام PEEK/السيراميك إجهاد الضغط الداخلي حتى 80–100 bar.',
        },
      ],
      specifications: [
        { keyEn: 'Max Operating Pressure', keyAr: 'الضغط التشغيلي للأوعية', valueEn: '40 – 80 bar continuous (up to 100 bar burst protection)', valueAr: '40 – 80 bar مستمر (أمان حتى 100 bar)' },
        { keyEn: 'Wetted Liner Purity', keyAr: 'نقاوة البطانة الداخلية', valueEn: 'Virgin PTFE-TFM (< 0.1 ppb trace metal leach)', valueAr: 'PTFE-TFM بكر (أقل من 0.1 ppb تسرب معدني)' },
      ],
    },
    {
      id: 'mw_burst_disc_vent_cap',
      nameEn: 'Resealable Spring/Torque Vent Cap & Calibrated Rupture Safety Discs',
      nameAr: 'صمام التنفيس التلقائي المرتد وأقراص الأمان المعايرة للضغط الزائد',
      subtitleEn: 'Prevents catastrophic over-pressurization during runaway exothermic reactions',
      subtitleAr: 'حماية فورية للوعاء عبر التنفيس المتحكم به عند التفاعلات الطاردة للحرارة',
      roleType: 'optional_config',
      visualKey: 'pump_head',
      descriptionEn:
        'Engineered two-layer safety closure on every digestion vessel: a self-resealing spring pressure-relief valve that momentarily releases excess gas above threshold without losing liquid sample, backed by a sacrificial calibrated rupture disc.',
      descriptionAr:
        'غطاء أمان ثنائي الحماية فوق كل وعاء: آلية تنفيس ذاتية الإغلاق تنفّس ذروة الضغط اللحظية دون ضياع السائل أو تطاير العناصر، مدعومة بقرص أمان معاير (Rupture Disc) ينفتح قبل حدوث أي تلف للوعاء.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Self-Resealing Vent & Calibrated Burst Protection',
          titleAr: 'حماية التنفيس التدريجي وأقراص التفجير المعايرة',
          contentEn: 'Momentarily vents excess CO2/NOx pressure spikes while retaining liquid digestate and volatile analytes inside the vessel.',
          contentAr: 'تنفيس فوري لذروة الضغط الغازي يحافظ على بقاء المحلول والعناصر المتطايرة داخل الوعاء.',
        },
      ],
      specifications: [
        { keyEn: 'Vent Mechanism', keyAr: 'آلية التنفيس', valueEn: 'Self-resealing relief + sacrificial PTFE rupture membrane', valueAr: 'تنفيس ذاتي الإغلاق + غشاء أمان تفجيري' },
      ],
    },
    {
      id: 'mw_ir_optical_sensor',
      nameEn: 'Non-Contact Bottom IR Temperature Array & Fiber-Optic Core Sensor',
      nameAr: 'مصفوفة حساسات الحرارة بالليزر تحت الأحمر (IR) ومسبار الألياف الضوئية',
      subtitleEn: 'Tracks internal solution temperature of EVERY vessel simultaneously in real time',
      subtitleAr: 'مراقبة حرارة المحلول الحقيقية داخل كل وعاء على حدة لمنع فرط التفاعل',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Dual-tier monitoring: a sub-second non-contact infrared sensor reads the base temperature of all 12–24 vessels continuously on every rotation, while an internal sapphire-tipped fiber-optic thermometer tracks exact internal acid kinetics inside the reference control vessel.',
      descriptionAr:
        'نظام رصد مزدوج: حساس أشعة تحت حمراء سفلي يقرأ حرارة قاع كل وعاء من الأوعية الدوارة في كل ثانية لمنع ارتفاع حرارة عينة منفردة دون البقية، بالتزامن مع مسبار ألياف ضوئية يغوص مباشرة في قلب العينة المرجعية.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Contactless IR Array & Fiber-Optic Core Feedback',
          titleAr: 'التحكم اللحظي بدرجة حرارة كل وعاء بالليزر والألياف',
          contentEn: '10 Hz real-time feedback prevents exothermic pressure overshoot and guarantees reproducible USP <233> mineralization.',
          contentAr: 'رصد لحظي 10 Hz يضبط استطاعة الماغنترون بدقة لمنع فرط التفاعل الطارد للحرارة.',
        },
      ],
      specifications: [
        { keyEn: 'Temperature Monitoring', keyAr: 'مراقبة الحرارة', valueEn: 'Every-vessel IR + internal Fiber-Optic/P sensor (0–300 °C)', valueAr: 'IR لكل وعاء + مسبار ألياف ضوئية داخلي (0–300 °C)' },
        { keyEn: 'Response Rate', keyAr: 'سرعة الاستجابة', valueEn: '10 Hz real-time PID power modulation', valueAr: 'تعديل لحظي للطاقة بتردد 10 مرات/ثانية' },
      ],
    },
    {
      id: 'mw_exhaust_safety_interlock',
      nameEn: 'Spring-Loaded Safety Door Interlock & High-CFM Acid Exhaust Manifold',
      nameAr: 'باب الأمان المحمّل بنوابض الضغط ومنظومة السحب العالي للأبخرة',
      subtitleEn: 'Impact-absorbing interlock cuts magnetrons immediately if door opens or gas vents',
      subtitleAr: 'قفل أمان يمتص طاقة الاندفاع ويفصل الميكروويف فوراً مع سحب قسري مستمر',
      roleType: 'optional_config',
      visualKey: 'degasser',
      descriptionEn:
        'Reinforced double-skinned safety door fitted with calibrated compression springs (venting excess pressure harmlessly backwards while staying latched) and dual magnetic microwave-leakage interlocks coupled to a 250 m³/h acid-resistant blower.',
      descriptionAr:
        'باب فولاذي مقوى بنوابض ضغط هندسية وقفلين إلكترونيين مستقلين يفصلان طاقة الميكروويف عند 0.1 مم من الفتح، متصل بمروحة طرد عالية السحب (250 m³/h) متصلة بشبكة السحب المخبرية.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Armored Cavity Door & Active Exhaust Blower',
          titleAr: 'التحصين الميكانيكي للباب وسحب أبخرة الأحماض',
          contentEn: 'Dual microwave leakage interlocks and 250 m³/h cooling blower cool vessels below 50 °C prior to unlock.',
          contentAr: 'قفل أمان مزدوج ومروحة تبريد فائقة السرعة تخفض الحرارة تحت 50 °C قبل فتح الباب.',
        },
      ],
      specifications: [
        { keyEn: 'Leakage Limit', keyAr: 'حد تسرب الميكروويف', valueEn: '< 0.1 mW/cm² (50x stricter than safety standard)', valueAr: '< 0.1 mW/cm² (أقل بـ 50 مرة من حد السلامة)' },
        { keyEn: 'Standards', keyAr: 'المراجع الدستورية', valueEn: 'USP <232>/<233>, ICH Q3D, EP 2.4.20, EPA 3051/3052', valueAr: 'USP <232>/<233>, ICH Q3D, EP 2.4.20, EPA 3052' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_mw_cavity', x: 0.25, y: 0.35, componentId: 'mw_magnetron_waveguide', labelEn: '316L Magnetron Cavity', labelAr: 'المغنطرون والتجويف المدرع', roleType: 'core' },
    { id: 'hs_mw_rotor', x: 0.50, y: 0.52, componentId: 'mw_tfm_rotor_carousel', labelEn: 'PTFE-TFM Vessel Rotor', labelAr: 'قرص الأوعية وأكمام PEEK', roleType: 'core' },
    { id: 'hs_mw_vent', x: 0.50, y: 0.24, componentId: 'mw_burst_disc_vent_cap', labelEn: 'Vent Cap & Burst Disc', labelAr: 'صمام التنفيس وقرص الأمان', roleType: 'optional_config' },
    { id: 'hs_mw_ir', x: 0.76, y: 0.58, componentId: 'mw_ir_optical_sensor', labelEn: 'IR & Fiber-Optic Sensors', labelAr: 'حساسات IR والألياف الضوئية', roleType: 'core' },
    { id: 'hs_mw_door', x: 0.25, y: 0.72, componentId: 'mw_exhaust_safety_interlock', labelEn: 'Safety Door & Exhaust', labelAr: 'باب الأمان والسحب القسري', roleType: 'optional_config' },
  ],
};
