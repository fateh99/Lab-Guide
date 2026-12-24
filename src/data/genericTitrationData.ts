import { Instrument } from '../types/models';

/**
 * ============================================================================
 * 1. KARL FISCHER MOISTURE TITRATOR (VOLUMETRIC & COULOMETRIC)
 * ============================================================================
 * Standard Pharmacopeial Reference:
 * - USP <921> Water Determination (Method Ia Direct Titration, Method Ib Back Titration, Method Ic Coulometric)
 * - Ph. Eur. 2.5.12 (Water: Semi-micro determination) & Ph. Eur. 2.5.32 (Water: Micro determination)
 * - ASTM E203 (Standard Test Method for Water Using Volumetric Karl Fischer Titration)
 * - ISO 760 (Determination of water - Karl Fischer method)
 */
export const GENERIC_KARL_FISCHER_DATA: Instrument = {
  id: 'generic_karl_fischer_titrator',
  nameEn: 'Volumetric & Coulometric Karl Fischer Titrator (KF Moisture Analyzer)',
  nameAr: 'جهاز معايرة كارل فيشر لتحديد الرطوبة والماء (Karl Fischer Titrator)',
  techniqueEn: 'Biamperometric / Bivoltmetric Endpoint Karl Fischer Chemical Water Determination',
  techniqueAr: 'المعايرة الكهروكيميائية بالاستقطاب الثنائي لتفاعل كارل فيشر (الحجمي والكولومتري)',
  taglineEn: 'Pharmacopeial Moisture Determination from 1 ppm to 100% Water per USP <921> & Ph. Eur. 2.5.12 / 2.5.32',
  taglineAr: 'تحديد الرطوبة والماء الدستوري من 1 ppm إلى 100% ماء وفق دستور الأدوية USP <921> والأوروبي EP 2.5.12 / 2.5.32',
  descriptionEn:
    'The Karl Fischer Titrator is the definitive compendial benchmark for selective and stoichiometric determination of water content in active pharmaceutical ingredients (APIs), excipients, lyophilized vials, organic solvents, and chemical raw materials. The chemical reaction involves stoichiometric oxidation of sulfur dioxide by iodine in the presence of an alcohol (usually methanol or ethanol) and an organic amine base (such as imidazole, replacing hazardous pyridine): ROH + SO2 + RN -> [RNH]SO3R, followed by [RNH]SO3R + H2O + I2 + 2RN -> [RNH]SO4R + 2[RNH]I. In Volumetric KF (for 0.1% to 100% water), iodine is delivered precisely by a motor-driven piston burette; in Coulometric KF (for trace water 1 ppm to 5%), iodine is generated electrochemically in situ at a high-purity platinum anode with 100% current efficiency according to Faraday’s Law (10.72 C per mg H2O). A double platinum pin indicating electrode senses the sudden depolarizing current at the titration endpoint.',
  descriptionAr:
    'يعد جهاز معايرة كارل فيشر المعيار الدستوري الذهبي الأول عالمياً للتقدير الكمي الانتقائي الصارم للرطوبة والمحتوى المائي في المواد الفعالة الدوائية (APIs)، السواغات، الفيالات المجففة بالتجميد، المذيبات العضوية، والمشتقات البترولية وفق USP <921> و EP 2.5.12 / 2.5.32. يعتمد التفاعل على أكسدة كيميائية متكافئة لثاني أكسيد الكبريت باليود بوجود كحول قاعدي وعازل عضوي (إيميدازول بديل البيريدين السام): حيث يستهلك كل 1 مول من الماء 1 مولاً من اليود تماماً. يتيح الجهاز نمطين متكاملين: النمط الحجمي (Volumetric KF) لتقدير نسب الماء المعتدلة والعالية (من 0.1% حتى 100%) عبر سحاحة ميكانيكية دقيقة، والنمط الكولومتري (Coulometric KF) لتقدير الآثار المائية فائقة الصغر (من 1 ppm إلى 5% أو من 10 ميكروغرام ماء) عبر التوليد الكهروكيميائي اللحظي لليود عند مصعد البلاتين وفق قانون فاراداي (10.72 كولوم/ملغ ماء)، وترصد نقطة النهاية بأقطاب بلاتينية مستقطبة ثنائياً دون أي تدخل بشري.',
  workflowStepsEn: [
    'System Pre-Titration & Conditioning: Titration cell is dynamically dehydrated until background moisture drift stabilizes below 10–20 µg/min',
    'Titer Standardization (Volumetric KF): Titrant factor (mg H2O / mL) is calibrated in triplicate using certified sodium tartrate dihydrate (15.66% H2O) or pure water standards',
    'Sample Weighing & Introduction: Accurate sample aliquot (mass weighed by difference on a 5-digit analytical balance) is injected through the PTFE-faced silicone septum port',
    'Homogeneous Dissolution: Magnetic stirrer rapidly homogenizes the analyte in dry methanol or specialized solvent blends (e.g. formamide for sugars, chloroform for fats)',
    'Automated Biamperometric Titration: Microprocessor doses titrant or initiates coulometric pulse generation while recording the double platinum electrode polarization potential',
    'Equivalence Point Calculation & Reporting: Drift-compensated water percentage (% w/w, ppm, or mg) is automatically calculated, audit-logged, and exported under 21 CFR Part 11',
  ],
  workflowStepsAr: [
    'تجهيز وتكييف خلية المعايرة: يتم تجفيف وتطهير الخلية كيميائياً بالمعايرة التمهيدية التلقائية حتى يستقر الانجراف الخلفي للرطوبة (Drift) تحت 10-20 ميكروغرام/دقيقة',
    'معايرة وتثبيت عيارية الكاشف (في النمط الحجمي): حساب معامل اليود (Titer mg H2O/mL) بدقة عبر 3 تكرارات باستخدام طرطرات الصوديوم ثنائية الهيدرات القياسية (15.66% ماء) أو الماء عالي النقاوة',
    'وزن وحقن العينة: وزن العينة بدقة متناهية بمبدأ الفرق على ميزان تحليلي 5 خانات عشرية، وإدخالها فوراً عبر حاجز السيليكون/التيفلون المطاطي دون فتح الخلية',
    'التحريك والإذابة المتجانسة: تدوير المحرك المغناطيسي لإذابة العينة بالكامل في الميثانول الجاف أو مخاليط المذيبات الخاصة (الفورماميد للسكريات، الكلوروفورم للزيوت والشموع)',
    'المعايرة الكهروكيميائية الآلية: ضخ الكاشف بحسابات ديناميكية دقيقة أو توليد اليود كولومترياً بالنبضات النانوية، مع مراقبة استقطاب أقطاب البلاتين المزدوجة حتى زوال الجهد',
    'حساب النتيجة والتوثيق الدستوري: حساب نسبة الماء الصافية مع خصم الانجراف تلقائياً (% أو ppm أو mg)، وتخزين منحنى المعايرة في سجل التدقيق الإلكتروني المطابق لـ 21 CFR Part 11',
  ],
  components: [
    {
      id: 'kf_titration_vessel',
      nameEn: 'Hermetically Sealed Borosilicate Titration Cell with Septum Port',
      nameAr: 'خلية المعايرة الزجاجية محكمة الإغلاق مع منفذ الحاجز المطاطي (Septum)',
      subtitleEn: 'Ground glass conical vessel engineered for zero ambient humidity ingress',
      subtitleAr: 'وعاء زجاجي مخروطي بوصلات مصقولة قياسية لمنع تسرب رطوبة الهواء نهائياً',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'A specialized 50 to 150 mL reaction vessel crafted from heavy-duty Borosilicate 3.3 glass, featuring multiple standard ground taper joints (NS 14/23 and NS 19/26) for the indicating electrode, generator electrode/burette tip, drying tube, and sample septum. It isolates the anhydrous titration medium from ambient moisture.',
      descriptionAr:
        'حجرة التفاعل الأساسية بسعة 50 إلى 150 مل مصنوعة من زجاج البوروسيليكات 3.3 المقسى كيميائياً، ومزودة بوصلات زجاجية مصقولة معيارية (NS 14/23 و NS 19/26) تثبت فيها قطب القياس، وسحاحة الإضافة، وأنبوب التجفيف، ومنفذ حقن العينات عبر حاجز سيليكون/تيفلون مطاطي لمنع تسلل أي رطوبة جوية نهائياً.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Titration Vessel Architecture & Atmospheric Isolation',
          titleAr: 'الهندسة الإنشائية لخلية المعايرة والعزل الرطوبي التام',
          contentEn:
            'Atmospheric air in standard laboratories contains 8,000 to 15,000 ppm of water vapor. The KF titration cell is engineered with ground glass joints sleeved with virgin PTFE (polytetrafluoroethylene) collars, eliminating hydrocarbon vacuum greases which absorb iodine and contaminate volumetric titers.',
          contentAr:
            'يحتوي هواء المختبرات العادي على ما بين 8,000 إلى 15,000 ppm من بخار الماء. صممت الخلية بوصلات زجاجية مصقولة محكمة بأطواق من التيفلون النقي (PTFE Sleeves) دون استخدام أي شحوم هيدروكربونية لأن الشحوم تمتص اليود وتفسد عيارية الكاشف الدستورية.',
        },
        {
          id: 'materials',
          titleEn: 'Engineered Materials & Chemical Resistance',
          titleAr: 'المواد الهندسية المصنعة وسر اختيارها العلمي',
          contentEn:
            'Cell body: Type I Class A Borosilicate 3.3 Glass (zero alkali leaching, highly resistant to thermal shock and aggressive organic solvent mixtures). Septum: Double-faced medical-grade Silicone laminated with 0.1 mm Virgin PTFE on the wetted side, sustaining up to 100 needle punctures without losing hermetic elasticity.',
          contentAr:
            'جسم الخلية: زجاج بوروسيليكات 3.3 فئة A (مقاوم تام للحرارة ولتآكل المذيبات العضوية والأحماض، وخالٍ من شوائب القلويات المتبادلة). الحاجز المطاطي (Septum): سيليكون طبي عالي المرونة مبطن بطبقة تيفلون نقي (PTFE) بسماكة 0.1 مم من الجهة الملامسة للأبخرة لمنع تآكله وضمان الإحكام التام حتى بعد 100 وخزة إبرة.',
        },
      ],
      specifications: [
        { keyEn: 'Material', keyAr: 'المادة الهندسية', valueEn: 'Borosilicate Glass 3.3 + Virgin PTFE', valueAr: 'زجاج بوروسيليكات 3.3 + تيفلون PTFE' },
        { keyEn: 'Joint Standards', keyAr: 'المقاسات المعيارية', valueEn: 'NS 14/23 & NS 19/26 standard taper', valueAr: 'وصلات زجاجية مصقولة NS 14/23 و NS 19/26' },
        { keyEn: 'Working Volume', keyAr: 'حجم التشغيل الفعلي', valueEn: '30 mL to 150 mL', valueAr: '30 مل إلى 150 مل' },
        { keyEn: 'Operating Pressure', keyAr: 'الضغط التشغيلي', valueEn: 'Atmospheric hermetic sealing (ΔP < 5 mbar)', valueAr: 'إحكام هوائي عند الضغط الجوي (ΔP < 5 mbar)' },
      ],
    },
    {
      id: 'kf_double_platinum_electrode',
      nameEn: 'Double Platinum Pin Indicating Electrode (Bivoltmetric / Biamperometric)',
      nameAr: 'إلكترود البلاتين المزدوج لتحديد نقطة النهاية (Double Platinum Pin)',
      subtitleEn: 'Twin platinum wires measuring electrochemical polarization & depolarization',
      subtitleAr: 'سلكان متوازيان من البلاتين النقي يرصدان زوال الاستقطاب اللحظي عند نقطة النهاية',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The twin platinum pin electrode serves as the sensory core of the titrator. By applying a constant alternating polarization current (e.g. Ipol = 10 to 50 µA), the electrode continuously measures the AC voltage drop across the solution. As long as water is present, excess sulfur dioxide and iodide keep the electrode polarized (high potential); the instant the last trace of water reacts, free elemental iodine (I2) depolarizes the electrode, causing an immediate potential collapse to near zero millivolts.',
      descriptionAr:
        'المستشعر الكهروكيميائي الحساس لنقطة النهاية. يطبق الجهاز تيار استقطاب متناوب أو مستمر فائق الصغر (Ipol = 10 إلى 50 ميكروأمبير) بين سلكي البلاتين المتوازيين ويقيس فرق الجهد الكهربائي الناتج عبر المحلول. طالما يوجد ماء في العينة، يبقى القطب مستقطباً بفعل وفرة أيونات اليوديد وثاني أكسيد الكبريت (جهد مرتفع)، وبمجرد استهلاك آخر جزيء ماء وظهور أول قطرة فائضة من اليود الحر (I2)، يزول الاستقطاب اللحظي فورياً ويهبط الجهد إلى ما يقارب الصفر، معلناً نهاية المعايرة بدقة أجزاء الثانية.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Electrochemical Depolarization Kinetics',
          titleAr: 'آلية وحركية زوال الاستقطاب الكهروكيميائي',
          contentEn:
            'In the presence of both I2 and I- at the stoichiometric endpoint, a reversible redox couple (I3- + 2e- <=> 3I-) is established at the platinum surfaces. Electrons transfer effortlessly between the cathode and anode pins, dropping solution impedance and electrical potential sharply (typically from 500 mV down to < 50 mV).',
          contentAr:
            'عند نقطة النهاية التكافئية وبوجود كل من اليود الحر (I2) وأيونات اليوديد (I-)، يتشكل زوج أكسدة-إرجاع عكوس شديد الحساسية (I3- + 2e- <=> 3I-) على سطح البلاتين، مما يسهل انتقال الإلكترونات فوراً ويهبط بمقاومة المحلول وفرق الجهد الكهربائي هبوطاً حاداً (من 500 mV إلى أقل من 50 mV).',
        },
        {
          id: 'materials',
          titleEn: 'Platinum Metallurgy & Lead-Free Sealing Glass',
          titleAr: 'ميتالورجيا البلاتين النقي وزجاج الصهر الخالي من الرصاص',
          contentEn:
            'Pins: 99.99% Ultra-pure Platinum (Pt) wire (diameter 1.0 mm, length 5.0 mm), perfectly annealed to resist chemical etching by hydroiodic acid and amine salts. Electrode stem: Specially matched chemical-resistant glass with matched coefficient of thermal expansion (CTE = 9.0 x 10^-6 /K) ensuring zero micro-fracturing at the glass-metal junction.',
          contentAr:
            'السلكان الحساسان: بلاتين نقي بنسبة 99.99% (قطر 1.0 مم وطول 5.0 مم) معالج حرارياً لمقاومة الهجوم الكيميائي لحمض الهيدرويوديك وأملاح الإيميدازول دون أي تآكل. جسم الحساس: زجاج كيميائي خاص يطابق معامل التمدد الحراري للبلاتين لمنع حدوث أي شروخ مجهرية حول نقطة صهر وتثبيت المعدن تضمن الإحكام التام.',
        },
      ],
      specifications: [
        { keyEn: 'Electrode Metallurgy', keyAr: 'معدن أقطاب القياس', valueEn: 'Pure Platinum (Pt 99.99%)', valueAr: 'بلاتين فائق النقاوة 99.99%' },
        { keyEn: 'Polarization Current (Ipol)', keyAr: 'تيار الاستقطاب المطبق', valueEn: '10 µA – 50 µA adjustable', valueAr: '10 إلى 50 ميكروأمبير قابل للضبط' },
        { keyEn: 'Endpoint Criteria', keyAr: 'معيار نقطة النهاية', valueEn: 'ΔU < 50 mV sustained for 15–30 seconds', valueAr: 'انخفاض الجهد تحت 50 mV لمدة 15-30 ثانية' },
        { keyEn: 'Pin Geometry', keyAr: 'أبعاد سنون البلاتين', valueEn: 'Twin parallel pins, 1.0 mm dia, 5 mm length', valueAr: 'سلكان متوازيان بقطر 1 مم وطول 5 مم' },
      ],
    },
    {
      id: 'kf_generating_electrode',
      nameEn: 'Coulometric Generator Electrode with Fritted Diaphragm (or Diaphragmless)',
      nameAr: 'إلكترود التوليد الكولومتري مع غشاء التلبيد الخزفي المسامي (Generator Electrode)',
      subtitleEn: 'Platinum mesh anode generating stoichiometric iodine via Faraday’s Law',
      subtitleAr: 'شبكة بلاتينية تولد اليود كيميائياً بدقة فاراداي التامة (10.72 كولوم/ملغ ماء)',
      roleType: 'core',
      visualKey: 'electrometer_data',
      descriptionEn:
        'The electrolytic core of Coulometric Karl Fischer titrators. It features a cylindrical platinum mesh anode where iodide ions are oxidized into molecular iodine (2I- -> I2 + 2e-) at 100% current efficiency. In diaphragm versions, a fine porous ceramic glass frit separates the cathode compartment from the main anolyte to prevent cathodic reduction of freshly generated iodine back into iodide.',
      descriptionAr:
        'القلب الكهروكيميائي المولد لليود في أجهزة كارل فيشر الكولومترية المخصصة للمحتويات المائية الدقيقة (ppm). يتكون من مصعد شبكي بلاتيني اسطواني واسع المساحة يؤكسد أيونات اليوديد في المحلول إلى يود حر (2I- -> I2 + 2e-) بكفاءة تيار 100% وفق قانون فاراداي. في النماذج المزودة بغشاء، يفصل قرص زجاجي مسامي (Frit) حجرة المهبط عن المصعد لمنع اختزال اليود المتولد وعودته إلى يوديد عند المهبط.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Faraday’s Law of Electrolysis & Quantitative Generation',
          titleAr: 'قانون فاراداي للتحليل الكهربائي والحساب الكمي المباشر',
          contentEn:
            'According to Faraday’s equation: m = (Q * M) / (z * F), where Q = integral of current over time (I * t), M = 18.015 g/mol (H2O), z = 2 electrons, and F = 96,485 C/mol. This directly yields 10.718 Coulomb per 1.0 milligram of titrated water, making coulometry an absolute primary measurement requiring no chemical titer calibration.',
          contentAr:
            'وفق معادلة فاراداي: m = (Q * M) / (z * F)، حيث Q هي كمية الشحنة الكهربائية المتدفقة (التيار × الزمن)، و M الكتلة المولية للماء (18.015 غ/مول)، و z عدد الإلكترونات (2)، وثابت فاراداي F (96,485 كولوم/مول). ينتج عن ذلك أن كل 10.718 كولوم تؤكسد ما يعادل 1.0 ملغ ماء بالضبط، مما يجعل المعايرة الكولومترية طريقة مطلقة أولية لا تحتاج لمعايرة كاشف سائل مسبقة.',
        },
        {
          id: 'materials',
          titleEn: 'Platinum Gauze & Porous Borosilicate Diaphragm',
          titleAr: 'شاش البلاتين المسامي وقرص التلبيد الزجاجي الدقيق',
          contentEn:
            'Anode & Cathode: High-surface-area 99.9% Platinum woven wire gauze (52 mesh) maximizing current density up to 400 mA without local solution overheating. Diaphragm: Porous sintered Borosilicate Glass frit (ISO porosity class G4, nominal pore diameter 10–16 µm) providing optimal electrical ionic conduction while creating a hydraulic barrier against bulk convective flow.',
          contentAr:
            'المصعد والمهبط: شاش محبوك من أسلاك البلاتين النقي 99.9% (قياس 52 مش) لتوفير أكبر مساحة تلامس سطحي وتمرير تيارات تصل حتى 400 ميلي أمبير دون تسخين موضعي للمذيب. الغشاء الفاصل: قرص زجاجي مسامي ملبد من البوروسيليكات (فئة المسامية G4، بقطر مسام 10-16 ميكرون) يسمح بانتقال الشحنات الأيونية مع منع التدفق الميكانيكي الحر للمحلول.',
        },
      ],
      specifications: [
        { keyEn: 'Current Range', keyAr: 'مجال تيار التوليد', valueEn: 'Automated pulse-width modulation up to 400 mA', valueAr: 'تعديل عرض النبضة آلياً حتى 400 ميلي أمبير' },
        { keyEn: 'Faraday Factor', keyAr: 'معامل فاراداي المتكافئ', valueEn: '10.72 C/mg H2O (absolute)', valueAr: '10.72 كولوم لكل 1 ملغ ماء (مطلق)' },
        { keyEn: 'Mesh Material', keyAr: 'مادة الشاش الكهربائي', valueEn: '99.9% Pure Platinum (Pt gauze)', valueAr: 'بلاتين نقي 99.9% محبوك' },
        { keyEn: 'Diaphragm Porosity', keyAr: 'مسامية القرص العازل', valueEn: 'ISO G4 Borosilicate Frit (10–16 µm)', valueAr: 'زجاج بوروسيليكات مسامي G4 (10-16 ميكرون)' },
      ],
    },
    {
      id: 'kf_precision_piston_burette',
      nameEn: 'Motor-Driven Precision Piston Burette with Intelligent Exchange Unit',
      nameAr: 'سحاحة المكوك الميكانيكية الذكية ذات الإزاحة الحجمية الدقيقة',
      subtitleEn: 'High-resolution stepper drive dispensing down to 0.1 µL per micro-step',
      subtitleAr: 'محرك خطوي فائق الدقة يضخ الكاشف بحجم يصل إلى 0.1 ميكرولتر لكل نبضة',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'The volumetric delivery engine for Volumetric KF systems. It utilizes a precision precision-bore Borosilicate Glass cylinder and an inert PTFE piston driven by a micro-stepper motor with 20,000 to 40,000 steps of mechanical resolution. It incorporates an RFID memory chip that stores the titrant chemical name, calibrated titer value, expiration date, and volume history to prevent human error under GLP.',
      descriptionAr:
        'المحرك الحجمي المسؤول عن ضخ كاشف كارل فيشر بدقة فائقة في النمط الحجمي. يتكون من أسطوانة زجاجية مصقولة بدقة متناهية من البوروسيليكات ومكبس من التيفلون النقي (PTFE) يقوده محرك خطوي كهربائي بدقة تصل إلى 20,000 إلى 40,000 خطوة لكل إزاحة سحاحة كاملة (أقل من 0.25 ميكرولتر لكل نبضة). تحتوي وحدة التبديل على شريحة ذكية (RFID) تسجل اسم الكاشف، عياريته المحسوبة، وتاريخ انتهاء صلاحيته لمنع أي خطأ بشري وفق معايير GLP.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Dynamic Dosing Algorithm & Micro-Dispensing',
          titleAr: 'خوارزمية الجرعات الحجمية الديناميكية والضخ الميكروي',
          contentEn:
            'At the start of titration, the motor delivers large continuous volume bursts. As the electrode senses that the water is being depleted and potential drops, the dosing algorithm dynamically shrinks dispensing increments down to sub-microliter drops, preventing over-titration and guaranteeing sharp endpoint convergence.',
          contentAr:
            'في بداية المعايرة وعندما يكون المحتوى المائي كبيراً، يضخ المحرك دفعات حجمية متواصلة وسريعة. ومع تناقص الماء واقتراب نقطة النهاية، تبطئ الخوارزمية معدل الصرف وتنتقل إلى نبضات متقطعة دقيقة جداً (أقل من الميكرولتر)، مما يمنع تجاوز نقطة النهاية (Over-titration) ويضمن تحديد نقطة التكافؤ بدقة متناهية.',
        },
        {
          id: 'materials',
          titleEn: 'Fluoropolymer Piston & Ceramic Disc Switching Valve',
          titleAr: 'مكبس الفلوروبوليمر وصمام التبديل ذو الأقراص الخزفية',
          contentEn:
            'Piston: Carbon-reinforced virgin PTFE with an energizing spring ensuring zero titrant bypass at 3 bar back-pressure. Switching valve: High-purity Alumina Ceramic (Al2O3 99.7%) flat disc valve rotating against a virgin PTFE seat, completely impervious to pyridine, iodine, and organic solvent swelling.',
          contentAr:
            'المكبس: تيفلون نقي (PTFE) مدعم بحلقات إحكام مرنة تمنع تسرب المذيبات حتى تحت ضغط 3 بار. صمام التبديل الحجمي: أقراص مصقولة ليزرياً من سيراميك أكسيد الألمنيوم (Al2O3 99.7%) شديد الصلابة تحتك مع قاعدة من التيفلون PTFE، مما يوفر مقاومة تامة لليود والمذيبات العضوية دون أي تآكل أو انتفاخ على مدار آلاف المعايرات.',
        },
      ],
      specifications: [
        { keyEn: 'Burette Volumes', keyAr: 'سعات السحاحات المتاحة', valueEn: '5 mL, 10 mL, 20 mL, 50 mL interchangeable', valueAr: '5 مل، 10 مل، 20 مل، 50 مل قابلة للتبديل' },
        { keyEn: 'Dosing Resolution', keyAr: 'دقة وتفريق الجرعة', valueEn: '1/20,000 to 1/40,000 of cylinder volume (0.25 µL)', valueAr: '1/20,000 إلى 1/40,000 من سعة الأسطوانة (0.25 ميكرولتر)' },
        { keyEn: 'Dispensing Accuracy', keyAr: 'صحة التوزيع الحجمي', valueEn: '± 0.2% systematic, < 0.07% random error (ISO 8655-3)', valueAr: '± 0.2% خطأ منهجي، وأقل من 0.07% خطأ عشوائي' },
        { keyEn: 'Data Memory', keyAr: 'الذاكرة الذكية المدمجة', valueEn: 'Integrated RFID tag for titrant tracking', valueAr: 'شريحة RFID لتخزين العيارية وتاريخ الصلاحية آلياً' },
      ],
    },
    {
      id: 'kf_desiccant_drying_tube',
      nameEn: 'Molecular Sieve & Silica Gel Atmospheric Desiccant Trap',
      nameAr: 'أنبوب التجفيف الهوائي بحبيبات المنخل الجزيئي (Molecular Sieve 0.3 nm)',
      subtitleEn: 'Moisture barrier trapping ambient humidity during solvent aspiration and air equalizing',
      subtitleAr: 'حاجز كيميائي يمتص الرطوبة الجوية أثناء موازنة الضغط وسحب السوائل',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A transparent cylindrical drying tube packed with Type 3A Zeolite Molecular Sieve (pore diameter 3 Å) and cobalt-free indicator silica gel. Mounted directly atop the titration vessel and reagent bottles, it purifies any incoming air during solvent pumping, ensuring zero ambient water vapor enters the cell.',
      descriptionAr:
        'أنبوب تجفيف شفاف أسطواني محشو بحبيبات المنخل الجزيئي الزيوليتي فئة 3A (بقطر مسام 3 أنغستروم) مع حبيبات السيليكا جل ذات المؤشر اللوني الخالي من الكوبالت. يثبت فوق الخلية وزجاجات الكواشف لتنقية الهواء الداخل أثناء سحب المذيبات وموازنة الضغط ومنع دخول أي رطوبة جوية نهائياً.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Selective Water Adsorption in 3 Å Zeolite Cages',
          titleAr: 'الامتزاز الانتقائي للماء في أقفاص الزيوليت (3 Å)',
          contentEn:
            'Water molecules have a kinetic diameter of approximately 2.65 Å, fitting snugly inside the 3 Å aluminosilicate crystal pores of the 3A zeolite, where they are strongly adsorbed by electrostatic dipole interactions. Larger organic molecules (methanol, ethanol) are sterically excluded, preventing desiccant fouling.',
          contentAr:
            'يبلغ القطر الحركي لجزيء الماء حوالي 2.65 أنغستروم، مما يمكنه من الدخول بسهولة داخل مسام بلورات الزيوليت 3A (3 أنغستروم) ليتم احتجازه بروابط قطبية قوية، بينما تعجز الجزيئات الأكبر مثل الميثانول وثاني أكسيد الكبريت عن اختراق المسام، مما يضمن أقصى قدرة تجفيف انتقائية للهواء.',
        },
        {
          id: 'materials',
          titleEn: 'Synthetic Zeolite 3A & Heavy-Wall Polycarbonate',
          titleAr: 'الزيوليت الصناعي وبوليمر البولي كربونات المقاوم',
          contentEn:
            'Desiccant: Synthetic Type 3A Sodium/Potassium Aluminosilicate zeolite beads calcined at 450 °C to residual moisture < 0.5%. Tube housing: Optical-grade transparent Polycarbonate with PTFE end-fittings and hydrophobic ePTFE dust-retaining frits preventing desiccant powder migration into the titration cell.',
          contentAr:
            'مادة التجفيف: حبيبات زيوليت سيليكات الألمنيوم والبوتاسيوم الاصطناعية 3A المعالجة حرارياً عند 450 مئوية بمحتوى رطوبة متبقية أقل من 0.5%. أنبوب الاحتواء: بولي كربونات شفاف عالي المتانة ومقاوم للصدمات مع وصلات تيفلون PTFE ومرشحات نسيجية مسامية تمنع تساقط غبار المجفف داخل الخلية.',
        },
      ],
      specifications: [
        { keyEn: 'Zeolite Pore Diameter', keyAr: 'قطر مسام الزيوليت', valueEn: '3 Ångström (0.3 nm) Type 3A', valueAr: '3 أنغستروم (0.3 نانومتر) نمط 3A' },
        { keyEn: 'Adsorption Capacity', keyAr: 'سعة امتصاص الماء', valueEn: '> 20% by weight at 50% RH', valueAr: 'أكثر من 20% من وزن الحبيبات عند رطوبة 50%' },
        { keyEn: 'Regeneration Profile', keyAr: 'إعادة التنشيط الحراري', valueEn: 'Bake at 250–300 °C for 4 hours', valueAr: 'التجفيف بالفرن عند 250-300 مئوية لمدة 4 ساعات' },
        { keyEn: 'Exhaust Filter', keyAr: 'فلتر حجز الجسيمات', valueEn: 'Porous ePTFE membrane (5 µm pore rating)', valueAr: 'غشاء تيفلون دقيق 5 ميكرون لمنع تسرب الغبار' },
      ],
    },
    {
      id: 'kf_magnetic_stirrer',
      nameEn: 'Integrated High-Torque Magnetic Stirrer with Vortex Control',
      nameAr: 'محرك التحريك المغناطيسي المدمج مع التحكم في الدوامة المتجانسة',
      subtitleEn: 'Brushless DC motor driving PTFE stir bar without thermal heat dissipation',
      subtitleAr: 'محرك كهربائي عالي العزم يدير قضيب التحريك دون إصدار أي حرارة تشوش المعايرة',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'A compact, high-torque brushless magnetic stirrer located directly beneath the titration vessel stand. It spins a PTFE-coated magnetic stir bar at precisely controlled speeds (100 to 1,500 RPM), creating a steady, uniform vortex that rapidly homogenizes added sample aliquots and dispersed titrant without splashing or entraining air bubbles near the platinum pins.',
      descriptionAr:
        'محرك تحريك مغناطيسي عالي العزم مثبت مباشرة أسفل قاعدة الخلية الزجاجية. يدير قضيب تحريك مغناطيسي مغلف بالتيفلون بسرعة مضبوطة رقمياً (من 100 إلى 1500 دورة/دقيقة)، لإنشاء دوامة هادئة ومتجانسة تعمل على إذابة وتوزيع العينة وكاشف اليود فورياً دون إحداث تطاير أو تكوين فقاعات هواء حول أقطاب البلاتين، ودون توليد أي حرارة قد ترفع حرارة المحلول وتزيد من تبخر الميثانول.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Vortex Dynamics & Reaction Optimization',
          titleAr: 'ديناميكا الدوامة وسرعة اكتمال التفاعل الكيميائي',
          contentEn:
            'Proper stirring ensures the instantaneous mixing of the delivered I2 titrant with the dissolved water molecules. Insufficient stirring causes local iodine accumulation and premature false endpoint detection; excessive stirring sucks ambient air bubbles into the vortex, causing false high readings and noisy potential.',
          contentAr:
            'التحريك المثالي يضمن التماس اللحظي بين قطرات اليود المنبعثة وجزيئات الماء المذابة. يؤدي التحريك البطيء إلى تراكم موضعي لليود وظهور نقطة نهاية كاذبة ومبكرة؛ بينما يؤدي التحريك العنيف إلى ابتلاع فقاعات هواء داخل الدوامة وتغطية أقطاب البلاتين مما يولد ضجيجاً كهربائياً وقراءات مشوهة.',
        },
        {
          id: 'materials',
          titleEn: 'PTFE Encapsulated Neodymium Magnet & Brushless Drive',
          titleAr: 'مغناطيس النيوديميوم المغلف بالتيفلون والمحرك الحثي الصامت',
          contentEn:
            'Stir bar: Ultra-strong Rare-Earth Neodymium-Iron-Boron (NdFeB) core hermetically encapsulated in injection-molded seamless Virgin PTFE (pivot ring geometry minimizing friction). Motor: Brushless DC servo drive isolated with thermal insulation foam preventing heat transfer into the titration cell.',
          contentAr:
            'قضيب التحريك: قلب مغناطيسي فائق القوة من النيوديميوم (NdFeB) مغلف بقالب غير ملحوم من التيفلون النقي PTFE مع حلقة ارتكاز تقلل الاحتكاك مع قاع الخلية. المحرك: محرك كهربائي عديم المسفرات (Brushless) معزول حرارياً لمنع انتقال حرارة الملفات الكهربائية إلى وعاء المعايرة وحماية النتائج.',
        },
      ],
      specifications: [
        { keyEn: 'Speed Range', keyAr: 'نطاق سرعة الدوران', valueEn: '100 to 1,500 RPM digital control', valueAr: '100 إلى 1500 دورة/دقيقة مع تحكم رقمي' },
        { keyEn: 'Stir Bar Metallurgy', keyAr: 'مادة قضيب التحريك', valueEn: 'NdFeB Rare-Earth magnet + Virgin PTFE', valueAr: 'مغناطيس نيوديميوم + غلاف تيفلون PTFE نقي' },
        { keyEn: 'Thermal Dissipation', keyAr: 'الانبعاث الحراري', valueEn: '< 0.2 °C temperature rise over 1 hour', valueAr: 'أقل من 0.2 مئوية ارتفاع في الحرارة خلال ساعة' },
        { keyEn: 'Chassis Shielding', keyAr: 'حماية الهيكل الخارجي', valueEn: 'Solvent-proof PBT polymer resistant to methanol/chloroform', valueAr: 'بوليمر PBT مقاوم لانسكاب الميثانول والكلوروفورم' },
      ],
    },
    {
      id: 'kf_solvent_handling_pump',
      nameEn: 'Automated Solvent Inflow & Waste Suction Reagent Handling System',
      nameAr: 'منظومة الضخ والتفريغ الآلي الآمن لمذيبات وكواشف كارل فيشر',
      subtitleEn: 'Hermetic diaphragm pump system emptying and refilling titration cell without opening ports',
      subtitleAr: 'مضخة غشائية مفرغة تشحن وتفرغ محتويات الخلية كيميائياً دون فتح أي منفذ',
      roleType: 'optional_config',
      visualKey: 'waste_system',
      descriptionEn:
        'A closed-loop fluid handling module utilizing an automated air/vacuum diaphragm pump. It allows the analytical chemist to drain spent titration solution directly into a dedicated solvent waste container and aspirate fresh dry solvent into the cell with a single button touch on the screen, completely preventing occupational exposure to toxic sulfur dioxide, imidazole, and methanol vapors.',
      descriptionAr:
        'منظومة سحب وضخ مغلقة بالكامل تعمل بمضخة غشائية هوائية مفرغة للضغط. تمكن الكيميائي المحلل من سحب وتفريغ نفايات المحلول المستهلك مباشرة إلى برميل النفايات الكيميائية العضوية وضخ مذيب ميثانول نقي وجاف جديد بضغطة زر واحدة على الشاشة دون الحاجة لفك الخلية أو فتح أي سدادة، مما يمنع نهائياً استنشاق أبخرة ثاني أكسيد الكبريت السامة أو الميثانول والإيميدازول التزاماً باشتراطات السلامة المهنية والمخبرية (OSHA & GLP).',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Occupational Health & Zero-Exposure Solvent Exchange',
          titleAr: 'السلامة المهنية وتبديل المذيبات بدون أي تعرض كيميائي',
          contentEn:
            'Traditional KF titration required manual pipetting and pouring of toxic reagents containing sulfur dioxide, methanol, and halogenated compounds. The automated handling system maintains a continuous negative pressure loop, drawing vapors through an activated carbon exhaust trap.',
          contentAr:
            'كانت المعايرات التقليدية تتطلب تفريغ الخلية يدوياً وسكب المذيبات مما يعرض المحلل لأبخرة خطرة مهيجة للرئتين والعيون. تضمن المنظومة الآلية حلقة ضغط سلبي محكمة تمرر الأبخرة عبر مصيدة كربون نشط ومجفف زيوليتي لضمان هواء مخبري نقي بنسبة 100%.',
        },
        {
          id: 'materials',
          titleEn: 'Perfluoroelastomers & High-Density Polyethylene Waste Bottle',
          titleAr: 'الفلوروبوليمرات المرنة وعبوات البولي إيثيلين عالي الكثافة (HDPE)',
          contentEn:
            'Diaphragm: Dual-layer PTFE / Perfluoroelastomer (FFKM) chemical seal impervious to chlorinated solvents and amines. Fluid tubing: Semi-rigid FEP / PTFE lines (3 mm ID). Waste bottle: Chemical-grade thick-wall HDPE bottle equipped with an electronic capacitive liquid level overflow sensor and activated carbon filter.',
          contentAr:
            'الغشاء الداخلي: تيفلون مزدوج PTFE مع مانع تسريب فلوروإيلاستومر (FFKM) يتحمل كل المذيبات العضوية والكلوروفورم دون تصلب أو تشقق. خراطيم النقل: أنابيب FEP/PTFE عالية النقاوة. وعاء النفايات: بولي إيثيلين عالي الكثافة (HDPE) سميك الجدار مزود بمستشعر سعة رقمي يطلق إنذاراً صوتياً ومرئياً عند امتلاء الوعاء لمنع أي فيضان.',
        },
      ],
      specifications: [
        { keyEn: 'Pumping Rate', keyAr: 'معدل الضخ والتفريغ', valueEn: '400 mL/min rapid aspiration', valueAr: '400 مل/دقيقة سحب وضخ سريع' },
        { keyEn: 'Tubing Material', keyAr: 'مادة خراطيم التوصيل', valueEn: 'Virgin FEP & PTFE (fluoropolymers)', valueAr: 'تيفلون FEP و PTFE نقي' },
        { keyEn: 'Waste Sensor', keyAr: 'مستشعر امتلاء النفايات', valueEn: 'Capacitive non-contact liquid level detector', valueAr: 'مستشعر سعوي لا تلامسي لمنع فيضان النفايات' },
        { keyEn: 'Vapor Trap', keyAr: 'فلتر حجز الأبخرة', valueEn: 'Dual-stage Activated Charcoal + Molecular Sieve', valueAr: 'فحم نشط مزدوج + منخل جزيئي لامتصاص SO2' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_kf_cell', x: 0.50, y: 0.52, componentId: 'kf_titration_vessel', labelEn: 'Titration Vessel', labelAr: 'خلية المعايرة', roleType: 'core' },
    { id: 'hs_kf_electrode', x: 0.44, y: 0.42, componentId: 'kf_double_platinum_electrode', labelEn: 'Indicating Pt Electrode', labelAr: 'قطب البلاتين المزدوج', roleType: 'core' },
    { id: 'hs_kf_generator', x: 0.56, y: 0.42, componentId: 'kf_generating_electrode', labelEn: 'Coulometric Generator', labelAr: 'إلكترود التوليد الكولومتري', roleType: 'core' },
    { id: 'hs_kf_burette', x: 0.72, y: 0.30, componentId: 'kf_precision_piston_burette', labelEn: 'Dosing Burette', labelAr: 'سحاحة الجرعات الحجمية', roleType: 'core' },
    { id: 'hs_kf_desiccant', x: 0.50, y: 0.22, componentId: 'kf_desiccant_drying_tube', labelEn: 'Desiccant Trap', labelAr: 'أنبوب التجفيف الهوائي', roleType: 'core' },
    { id: 'hs_kf_stirrer', x: 0.50, y: 0.72, componentId: 'kf_magnetic_stirrer', labelEn: 'Magnetic Stirrer', labelAr: 'المحرك المغناطيسي', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Abnormally High & Unstable Background Drift (> 25 µg/min or > 50 µL/min)',
      faultNameAr: 'ارتفاع مفرط وغير مستقر في الانجراف الخلفي للرطوبة (Drift يتجاوز 25 µg/min)',
      rootCauseEn: 'Moisture ingress through exhausted molecular sieve desiccant, pierced septum silicone degradation, or persistent water droplets clinging to the dry glass wall above the liquid level.',
      rootCauseAr: 'تشبع ونفاد المنخل الجزيئي في أنبوب التجفيف، أو اهتراء حاجز السيليكون المطاطي بعد وخزات متكررة، أو وجود قطرات ماء عالقة على الجدار الزجاجي للخلية فوق منسوب السائل.',
      analyticalImpactEn: 'Drastic overestimation of water content in trace-level samples; delayed start or complete failure to reach the initial readiness criteria (Conditioning OK).',
      analyticalImpactAr: 'حساب زائف ومضخم بنسب ماء مرتفعة جداً في العينات الحساسة (خاصة تحت 1%)، وفشل الجهاز في إنهاء دورة التكييف التمهيدي لبدء الفحص.',
      correctiveActionEn: 'Replace the molecular sieve with freshly regenerated 3A zeolite beads (baked at 300 °C), install a new PTFE-faced septum, swirl the cell gently to wash the upper glass walls with dry anolyte, and re-condition.',
      correctiveActionAr: 'استبدال حبيبات المنخل الجزيئي فوراً بحبيبات منشطة جافة، واستبدال حاجز الحقن (Septum)، وتحريك الخلية برفق لغسل جدران الزجاج العلوية بالمحلول الجاف، وإعادة التكييف التلقائي.',
    },
    {
      faultNameEn: 'Over-Titration Runaway: Titrant Continuously Dosed Without Reaching Endpoint',
      faultNameAr: 'تجاوز نقطة النهاية المستمر وضخ الكاشف دون توقف (Over-Titration)',
      rootCauseEn: 'Passivated double platinum electrode coated with oily sample film or insoluble precipitates, disconnected BNC cable, or severely exhausted sulfur dioxide / amine buffer in the working medium.',
      rootCauseAr: 'تخمل أقطاب البلاتين لتغطيتها بغشاء زيتي من العينة أو رواسب غير ذائبة، أو انقطاع كابل التوصيل BNC، أو استهلاك ونفاد ثاني أكسيد الكبريت والدارئ في مذيب الخلية.',
      analyticalImpactEn: 'Total loss of volumetric titrant reagent, cell overflow, complete loss of sample quantification, and erroneous 0% or off-scale calculations.',
      analyticalImpactAr: 'هدر كميات كبيرة من كاشف اليود الثمين، خطر فيضان الخلية، وفشل كامل في حساب نتيجة العينة الدوائية مع ظهور قراءات خارج النطاق.',
      correctiveActionEn: 'Stop titration; clean the twin platinum pins with concentrated nitric acid (or wipe with a methanol-soaked lint-free cloth), check BNC electrical continuity, replace the spent working solvent with fresh anolyte, and restart.',
      correctiveActionAr: 'إيقاف المعايرة فوراً، تنظيف سنون البلاتين بحمض الآزوت المركز أو مسحها بلطف بقطعة قطن مبللة بالميثانول لإزالة الطبقة العازلة، فحص كابل التوصيل، وتفريغ المذيب المستهلك واستبداله بآخر جديد.',
    },
    {
      faultNameEn: 'Parasitic Acetal / Ketal Side Reactions in Ketone and Aldehyde Samples',
      faultNameAr: 'تفاعلات جانبية متواصلة وإنتاج ماء زائف في عينات الكيتونات والألدهيدات (Acetal/Ketal)',
      rootCauseEn: 'Using standard methanol-based Karl Fischer reagents for samples containing carbonyl groups (ketones/aldehydes), which react with methanol to form ketals/acetals and liberate continuous water: R2C=O + 2CH3OH -> R2C(OCH3)2 + H2O.',
      rootCauseAr: 'استخدام كواشف كارل فيشر التقليدية الحاوية على الميثانول مع عينات تحوي مجموعات كربونيلية (ألدهيدات أو كيتونات مثل الأسيتون)، حيث يتفاعل الميثانول مع الكيتون مشكلاً الكيتال ومحرراً جزيئات ماء مستمرة تمنع توقف المعايرة.',
      analyticalImpactEn: 'Continuous fictional endpoint drift, endless titrant consumption, and wildly elevated water results (e.g. 5% measured instead of true 0.05%).',
      analyticalImpactAr: 'استمرار الجهاز في ضخ اليود دون توقف، وانجراف كاذب لا نهائي، ونتائج رطوبة مضخمة بشكل وهمي هائل (مثل قياس 5% ماء بينما النسبة الحقيقية 0.05%).',
      correctiveActionEn: 'Use dedicated methanol-free Karl Fischer reagents (formulated with 2-chloroethanol or 1-methoxy-2-propanol) specially designed for aldehydes and ketones (e.g. CombiTitrant Keto / Solvent K).',
      correctiveActionAr: 'استخدام كواشف كارل فيشر المخصصة للكيتونات والألدهيدات الخالية تماماً من الميثانول (تعتمد على كحول 2-كلوروإيثانول أو إيثرات الغليكول)، وضبط سرعة المعايرة للحد من أي تفاعلات إضافية.',
    },
    {
      faultNameEn: 'Coulometric Generator Error: Voltage Overload / High Internal Cell Resistance',
      faultNameAr: 'عطل إلكترود التوليد الكولومتري: إجهاد كهربائي وارتفاع المقاومة الداخلية للخلية',
      rootCauseEn: 'Fouling and blockage of the porous ceramic glass diaphragm by insoluble sample residues, grease, or salt crystallization, preventing ionic charge migration between anolyte and catholyte.',
      rootCauseAr: 'انسداد مسام قرص التلبيد الخزفي (Frit) لإلكترود التوليد برواسب صلبة أو بلورات أملاح أو مواد شحمية، مما يعيق انتقال الشحنات الأيونية بين حجرتي المصعد والمهبط.',
      analyticalImpactEn: 'The instrument aborts with a "Generator Electrode Overload" error code; iodine generation ceases, halting all micro-moisture determinations.',
      analyticalImpactAr: 'توقف الجهاز عن العمل وظهور رسالة خطأ (Generator Voltage Too High)، وانقطاع توليد اليود تماماً مما يعطل الفحوصات الكولومترية الحساسة.',
      correctiveActionEn: 'Remove generator electrode, immerse the frit in warm concentrated nitric acid for 2 hours (or ultrasonic bath in chromic mixture), rinse thoroughly with dry methanol, dry in an oven at 60 °C, and refill with fresh catholyte.',
      correctiveActionAr: 'فك إلكترود التوليد، غمر قرص التلبيد المسامي في حمض الآزوت المركز الساخن أو وضعه في حمام موجات فوق صوتية مع مذيب مناسب لإذابة الرواسب، غسله جيداً بميثانول جاف، تجفيفه بالفرن، وتعبئته بمحلول كاثوليت جديد.',
    },
    {
      faultNameEn: 'Incomplete Water Extraction from Insoluble Solid APIs & Excipients',
      faultNameAr: 'استخلاص رطوبة ناقص وغير كامل من المواد الخام الدوائية الصلبة غير الذائبة',
      rootCauseEn: 'Solid tablet powders or crystalline APIs (such as starch, cellulose, or penicillin salts) do not dissolve in methanol, trapping occluded crystallization water inside the crystal lattice.',
      rootCauseAr: 'عدم ذوبان مسحوق المادة الفعالة أو السواغات (مثل النشاء، السيلولوز، أو بعض أملاح المضادات الحيوية) في الميثانول، مما يحبس ماء التبلور داخل الشبكة البلورية بعيداً عن الكاشف.',
      analyticalImpactEn: 'Severe compendial out-of-specification (OOS) false low results (e.g. measuring 0.5% surface moisture instead of true 4.8% bound hydrate water), leading to unstable formulation batches.',
      analyticalImpactAr: 'نتائج رطوبة منخفضة كاذبة ترصد رطوبة السطح فقط (مثل قياس 0.5% بدلاً من 4.8% ماء تبلور حقيقي)، مما يؤدي لرفض التشغيلات لاحقاً بسبب عدم استقرار المستحضر.',
      correctiveActionEn: 'Add co-solvents (formamide for polar sugars, chloroform/hexanol for lipids), use an integrated high-shear homogenizer probe, or couple the titrator to a Karl Fischer Drying Oven (heating sample to 105–200 °C and transferring moisture via dry nitrogen carrier gas per USP <921>).',
      correctiveActionAr: 'إضافة مذيب مساعد (فيلر) مثل الفورماميد للسكريات، أو استخدام مجنس ميكانيكي عالي القص داخل الخلية، أو ربط الجهاز بفرن كارل فيشر الحراري (KF Oven) لتبخير ماء التبلور عند 105-200 مئوية ونقله بغاز النيتروجين الجاف إلى الخلية وفق USP <921>.',
    },
  ],
};

/**
 * ============================================================================
 * 2. AUTOMATED POTENTIOMETRIC TITRATOR
 * ============================================================================
 * Standard Pharmacopeial Reference:
 * - USP <541> Titrimetry (Direct, Residual/Back, Complexometric, Non-aqueous, and Redox Titrations)
 * - Ph. Eur. 2.2.20 (Potentiometric Titration)
 * - ASTM D664 (Standard Test Method for Acid Number by Potentiometric Titration)
 * - ASTM D2896 (Standard Test Method for Base Number by Potentiometric Perchloric Acid Titration)
 * - ISO 8655-3 (Piston Burettes for Potentiometric Titrators)
 */
export const GENERIC_POTENTIOMETRIC_TITRATOR_DATA: Instrument = {
  id: 'generic_potentiometric_titrator',
  nameEn: 'Automated Multi-Parameter Potentiometric Titrator',
  nameAr: 'جهاز المعايرة الجهدية الآلية متعدد المعاملات (Potentiometric Titrator)',
  techniqueEn: 'Dynamic & Monotonic Potentiometric Endpoint / Equivalence Point Titration',
  techniqueAr: 'المعايرة الجهدية الديناميكية والرتابية لنقاط النهاية والتكافؤ (Potentiometry)',
  taglineEn: 'Multi-Electrode Compendial Assay (Acid-Base, Non-Aqueous, Redox, Precipitation & Complexometric) per USP <541> & EP 2.2.20',
  taglineAr: 'معايرات دستورية متعددة الأقطاب (حمض-أساس، أوساط لا مائية، أكسدة وإرجاع، ترسيب، ومعقدات) وفق USP <541> و EP 2.2.20',
  descriptionEn:
    'The Automated Potentiometric Titrator is an indispensable analytical instrument across pharmaceutical quality control, chemical manufacturing, and petrochemical laboratories. Governed by the Nernst equation (E = E0 - (RT/nF) ln Q), it measures the electrochemical galvanic cell potential between an indicator electrode and a reference electrode at virtually zero current. As titrant is dosed into the stirred sample solution, the measured electromotive force (EMF in millivolts or pH units) changes sigmoidally. Advanced microprocessor algorithms compute the exact mathematical equivalence point (EP) using the maximum of the first derivative (dE/dV) and the zero-crossing of the second derivative (d²E/dV² = 0). The instrument supports diverse analytical modes: aqueous acid-base titrations, non-aqueous assays of weak bases in glacial acetic acid with 0.1 N perchloric acid (USP <541>), argentometric halide titrations with silver billet electrodes, redox assays (cerimetry, iodometry, permanganometry) with platinum ring electrodes, and complexometric EDTA determinations for metallic excipients.',
  descriptionAr:
    'جهاز المعايرة الجهدية الآلي هو الركيزة التحليلية الكيميائية الأولى في مختبرات الرقابة النوعية الدوائية والصناعات الكيميائية والبتروكيماوية لمعايرة وتعيين نقاوة المواد الفعالة بدقة متناهية. يستند الجهاز إلى معادلة نيرنست الكهروكيميائية الشهيرة (E = E0 - (RT/nF) ln Q)، حيث يقيس القوة الدافعة الكهربائية (فرق الجهد بالميلليفولت mV أو pH) بين قطب القياس المشعر والقطب المرجعي عند تيار كهربائي صفري تقريباً. ومع إضافة الكاشف الحجمي المعاير، يرسم الجهاز منحنى معايرة سيني النمط (Sigmoid Curve)، وتحسب الخوارزميات الرقمية المتقدمة نقطة التكافؤ الرياضية الدقيقة عبر حساب القمة العظمى للمشتق الأول (dE/dV) ونقطة الصفر للمشتق الثاني (d²E/dV² = 0) دون الاعتماد على المشاهدة البصرية لتغير لون المشعرات. يدعم الجهاز كافة التطبيقات الدستورية المعتمدة وفق USP <541> و EP 2.2.20: معايرات حمض-أساس المائية، المعايرات في الأوساط اللا مائية للأسس الدوائية الضعيفة في حمض الخل الجليدي باستخدام حمض البيركلوريك 0.1 N، معايرات الترسيب الفضية للهالوجينات (Argentometry)، معايرات الأكسدة والإرجاع بالبلاتين (اليود، السيريوم)، ومعايرات المعقدات بمحلول EDTA لشوارد الكالسيوم والمغنيزيوم والزنك.',
  workflowStepsEn: [
    'Electrode Inspection & Multi-Point Calibration: Glass pH electrode calibrated across NIST/USP buffers (pH 4.01, 7.00, 9.21), validating slope (> 97.0%) and offset',
    'Burette Priming & Degassing: Stepper-motor piston burette performs automatic flush cycle, purging micro-bubbles through anti-diffusion discharge tip',
    'Sample Dissolution & Analytical Method Selection: Analyte is quantitatively weighed and dissolved in designated solvent; method parameters (DET, MET, SET) are loaded',
    'Dynamic Titrant Dispensing: Intelligent algorithm doses titrant—rapidly in flat regions, and in micro-increments (e.g. 5–10 µL) near the steep inflection zone',
    'Mathematical Equivalence Point Evaluation: Digital signal processor filters noise, calculates 1st and 2nd derivatives, and pinpoints exact inflection volume (Veq)',
    'Compendial Assay Purity Calculation: Software calculates API assay percentage (% w/w, mg/tablet) using validated molar ratios, generating 21 CFR Part 11 compliant audit trail',
  ],
  workflowStepsAr: [
    'فحص ومعايرة الأقطاب الكهربائية: معايرة إلكترود الزجاج بنقاط دارئة معتمدة (pH 4.01، 7.00، 9.21) والتحقق من الميلان الدستوري (Slope > 97%) والجهد الصفري',
    'تحضير وتفريغ السحاحة الحجمية: تشغيل دورة الغسيل والتفريغ التلقائي للسحاحة الحجمية لطرد أي فقاعات هواء مجهرية عبر فوهة التوزيع المانعة للانتشار العكسي',
    'إذابة العينة واختيار الطريقة الدستورية: وزن العينة بدقة وإذابتها في المذيب المعتمد (ماء أو حمض خل جليدي)، واختيار نمط المعايرة (DET ديناميكي، MET رتابي، أو SET لنقطة محددة)',
    'الصرف الحجمي الديناميكي الذكي: تضخ السحاحة الكاشف بجرعات سريعة في المناطق المسطحة، ثم تنتقل لجرعات ميكروية متناهية الصغر (5 إلى 10 ميكرولتر) عند الاقتراب من نقطة الانعطاف',
    'المعالجة الرياضية لنقطة التكافؤ: يقوم المعالج الرقمي بفلترة الضجيج الكهروكيميائي وحساب المشتقين الأول والثاني لتحديد حجم التكافؤ الصافي (Veq) بدقة أجزاء الميكرولتر',
    'حساب نسبة النقاوة والتوثيق الدستوري: حساب نقاوة المادة الفعالة (% w/w أو ملغ/قرص) وفق المعاملات الدستورية وتصدير تقرير إلكتروني مشفر مطابق لمعايير 21 CFR Part 11',
  ],
  components: [
    {
      id: 'pot_stepper_motor_burette',
      nameEn: 'High-Resolution Stepper Motor Dosing Burette (20,000 / 40,000 steps)',
      nameAr: 'سحاحة الجرعات الحجمية الدقيقة بمحرك خطوي عالي الدقة',
      subtitleEn: 'Positive displacement glass cylinder driven by precision lead-screw with sub-microliter resolution',
      subtitleAr: 'أسطوانة زجاجية بإزاحة موجبة يقودها لولب ميكانيكي دقيق بتفريق يقل عن ميكرولتر',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'The high-precision volumetric titrant delivery module. It features a calibrated precision-bore Borosilicate Glass cylinder and a virgin PTFE piston moved by an optical-encoder stepper motor through a precision ground lead-screw. Delivering up to 40,000 discrete micro-steps per full stroke, it dispenses titrant with an accuracy better than ± 0.2% and reproducibility better than 0.05%, compliant with ISO 8655-3.',
      descriptionAr:
        'وحدة الصرف الحجمي فائق الدقة لكاشف المعايرة. تتكون من أسطوانة زجاجية معايرة بدقة مجهرية من البوروسيليكات ومكبس من التيفلون النقي (PTFE) يقوده لولب ميكانيكي مسنن متصل بمحرك خطوي كهربائي عالي التفريق (40,000 خطوة لكل شوط كامل). يتيح هذا النظام ضخ دفعات متناهية الصغر (أقل من 0.25 ميكرولتر) بدقة تتجاوز ± 0.2% وتكرارية أفضل من 0.05% متوافقة مع متطلبات ISO 8655-3 و USP <31>.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Linear Displacement & Anti-Backlash Mechanics',
          titleAr: 'الميكانيكا الحركية الخطية وإلغاء خلوص الارتداد (Anti-Backlash)',
          contentEn:
            'A preloaded recirculating ball nut eliminates mechanical play and hysteresis when switching between aspiration and dispensing. The digital stepper controller synchronizes acceleration and deceleration profiles to deliver smooth, droplet-free continuous streams or discrete micro-aliquots without pressure spikes.',
          contentAr:
            'تعمل صامولة كروية مسبقة الإجهاد على إلغاء أي خلوص ميكانيكي (Hysteresis) عند التبديل بين سحب الكاشف وضخه. يبرمج المعالج الرقمي منحنيات التسارع والتباطؤ للمحرك لتأمين تدفق متصل هادئ أو قطرات متناهية الصغر دون أي نبضات ضغط مفاجئة قد تشوه قراءة القطب.',
        },
        {
          id: 'materials',
          titleEn: 'Corrosion-Proof Fluidic Materials',
          titleAr: 'المواد الهندسية الملامسة للمحاليل المقاومة للتآكل',
          contentEn:
            'Cylinder: Hydrolytic Class 1 Borosilicate 3.3 Glass. Piston seal: Carbon-graphite filled PTFE sustaining concentrated acids (HClO4, HNO3, HCl) and strong alkalis (NaOH, KOH). Rotary valve: Inert PEEK (polyetheretherketone) casing with an Al2O3 technical ceramic sliding rotor disc impervious to organic solvents.',
          contentAr:
            'الأسطوانة: زجاج بوروسيليكات 3.3 من الفئة الأولى المقاومة للحلمهة. شفة المكبس: تيفلون PTFE معالج بذرات الكربون لتحمل احتكاك ملايين الأشواط ومقاومة أقسى الأحماض (حمض البيركلوريك 70%، وحمض الآزوت) والقواعد القوية (هيدروكسيد الصوديوم 1 N). صمام التبديل الدوار: غلاف خارجي من بوليمر PEEK المقوى مع قرص انزلاقي داخلي من سيراميك أكسيد الألمنيوم عالي النقاوة Al2O3 لمقاومة التآكل العضوي التام.',
        },
      ],
      specifications: [
        { keyEn: 'Available Sizes', keyAr: 'أحجام السحاحات المتوفرة', valueEn: '10 mL, 20 mL, 50 mL interchangeable units', valueAr: '10 مل، 20 مل، 50 مل وحدات تبديل سريعة' },
        { keyEn: 'Step Resolution', keyAr: 'تفريق الخطوات الحجمية', valueEn: '40,000 steps per full stroke (0.25 µL/step for 10 mL)', valueAr: '40,000 خطوة لكل سحاحة (0.25 ميكرولتر/خطوة لسحاحة 10 مل)' },
        { keyEn: 'Systematic Accuracy', keyAr: 'الصحة المنهجية للصرف', valueEn: 'Better than ± 0.15% of nominal volume', valueAr: 'أفضل من ± 0.15% من الحجم الاسمي' },
        { keyEn: 'Chemical Compatibility', keyAr: 'التوافقية الكيميائية', valueEn: 'Aqueous, Non-Aqueous (HClO4, Acetic Acid), Solvents', valueAr: 'المحاليل المائية واللا مائية (حمض البيركلوريك، حمض الخل)' },
      ],
    },
    {
      id: 'pot_combined_glass_ph_electrode',
      nameEn: 'Universal Combined pH / Reference Glass Electrode with Ground Diaphragm',
      nameAr: 'إلكترود الزجاج / المرجع المشترك لقياس pH مع وصلة تلبيد زجاجية مسامية',
      subtitleEn: 'High-alkali low-sodium-error glass membrane paired with Ag/AgCl reference',
      subtitleAr: 'غشاء زجاجي منخفض الخطأ القلوي مدمج مع مرجع فضة/كلوريد الفضة Ag/AgCl',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The primary electrochemical sensor for aqueous acid-base titrations. It integrates a pH-responsive special lithium glass bulb and an Ag/AgCl reference element inside a single robust glass stem. It features a ground-glass sleeve or porous ceramic junction ensuring steady electrolyte outflow (3M KCl) with minimal liquid junction potential across the entire 0 to 14 pH scale.',
      descriptionAr:
        'المستشعر الكهروكيميائي المعياري الأساسي لمعايرات حمض-أساس في الأوساط المائية. يجمع داخل أنبوب زجاجي واحد بين بصلة زجاجية كيميائية حساسة لأيونات الهيدروجين (غشاء زجاج الليثيوم المعالج لمنع خطأ الصوديوم القلوي) ونظام مرجعي من الفضة/كلوريد الفضة (Ag/AgCl). يتميز بوصلة تلبيد زجاجية مسامية تضمن تدفقاً منتظماً وبطيئاً لمحلول الإلكتروليت المرجعي (3M KCl) مع تقليل فرق جهد الوصلة السائلة (Junction Potential) إلى أدنى حد ممكن عبر مجال pH من 0 إلى 14.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Phase Boundary Potential & Nernstian Response',
          titleAr: 'جهد الحد الطوري والاستجابة النيرنستية التامة',
          contentEn:
            'When the hydrated gel layer of the glass membrane contacts hydrogen ions, an ion-exchange equilibrium generates an electrical potential difference proportional to pH: E = E0 - (2.303 RT/F) * pH. At 25.0 °C, the ideal theoretical Nernst slope is 59.16 mV per pH unit.',
          contentAr:
            'عند تلامس طبقة الجل المائي لبصلة الزجاج مع شوارد الهيدروجين في المحلول، ينشأ توازن تبادل أيوني يولد فرق جهد كهربائي يتناسب طردياً مع قيمة الباهاء (pH) وفق معادلة نيرنست: E = E0 - (2.303 RT/F) * pH. يبلغ الميلان النظري المثالي عند درجة حرارة 25 مئوية 59.16 ميليفولت لكل وحدة pH واحدة.',
        },
        {
          id: 'materials',
          titleEn: 'Lithium Silicate Glass & Porous Ceramic Junction',
          titleAr: 'زجاج سيليكات الليثيوم والوصلة الخزفية المسامية',
          contentEn:
            'Membrane: Special multi-component lithium-silicate glass with heavy metal oxides preventing sodium ion interference at pH > 11. Diaphragm: Chemically inert porous zirconium oxide ceramic pin or ground-glass sleeve providing uniform capillary electrolyte leak rate (~15 µL/hour).',
          contentAr:
            'الغشاء الزجاجي: زجاج سيليكات الليثيوم المتطور المضاف إليه أكاسيد معدنية نادرة تمنع تداخل شوائب شوارد الصوديوم عند قيم pH المرتفعة (أعلى من 11). الوصلة المرجعية: دبوس خزفي مسامي من أكسيد الزركونيوم الخامل كيميائياً يؤمن معدل تسريب شعري بطيء ومستقر لمحلول كلوريد البوتاسيوم (~15 ميكرولتر/ساعة) يمنع انسداد القطب.',
        },
      ],
      specifications: [
        { keyEn: 'Measurement Range', keyAr: 'مجال القياس الفعلي', valueEn: 'pH 0.00 to 14.00 (-2000 mV to +2000 mV)', valueAr: '0.00 إلى 14.00 pH (-2000 mV إلى +2000 mV)' },
        { keyEn: 'Nernstian Slope', keyAr: 'الميلان النيرنستي المقبول', valueEn: '> 97.0% to 101.5% (57.4 to 60.0 mV/pH at 25 °C)', valueAr: '> 97.0% إلى 101.5% (57.4 إلى 60.0 mV/pH)' },
        { keyEn: 'Reference System', keyAr: 'النظام المرجعي الداخلي', valueEn: 'Ag/AgCl cartridge with 3 mol/L KCl electrolyte', valueAr: 'فضة/كلوريد الفضة Ag/AgCl مع محلول 3M KCl' },
        { keyEn: 'Temperature Sensor', keyAr: 'حساس الحرارة المدمج', valueEn: 'Integrated Pt1000 RTD temperature probe (± 0.1 °C)', valueAr: 'مسبار بلاتيني Pt1000 مدمج لتعويض الحرارة آلياً' },
      ],
    },
    {
      id: 'pot_nonaqueous_electrode',
      nameEn: 'Specialized Non-Aqueous Combined Glass Electrode (Movable Ground Sleeve)',
      nameAr: 'إلكترود الزجاج المخصص للأوساط اللا مائية والمذيبات العضوية',
      subtitleEn: 'Electrolyte bridge filled with 1M LiCl in ethanol or glacial acetic acid',
      subtitleAr: 'جسر إلكتروليتي مملوء بـ 1M LiCl في الإيثانول أو حمض الخل الجليدي',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A high-performance electrode specifically engineered for compendial non-aqueous titrations per USP <541> (e.g. assay of basic pharmaceutical APIs with 0.1 N perchloric acid in glacial acetic acid). It features a movable ground-glass sleeve junction and an electrolyte chamber filled with lithium chloride in ethanol (1M LiCl) or tetraethylammonium bromide, preventing potassium chloride precipitation that instantly clogs aqueous electrodes in organic media.',
      descriptionAr:
        'إلكترود عالي التخصص مصمم خصيصاً للمعايرات الدستورية في الأوساط اللا مائية والمذيبات العضوية وفق USP <541> و EP 2.2.20 (مثل تعيين عيارية ونقاوة المواد الفعالة الدوائية ذات الطبيعة الأساسية الضعيفة في حمض الخل الجليدي باستخدام حمض البيركلوريك 0.1 N). يتميز بوصلة كمية زجاجية مصقولة قابلة للحركة (Ground Sleeve) وحجرة مرجعية مملوءة بإلكتروليت غير مائي من كلوريد الليثيوم في الإيثانول (1M LiCl) أو بروميد رباعي إيثيل الأمونيوم، مما يمنع نهائياً ترسب بلورات كلوريد البوتاسيوم التي تسد الأقطاب المائية التقليدية فور ملامستها للمذيب العضوي.',
      informationSections: [
        {
          id: 'importance',
          titleEn: 'Why Non-Aqueous Titrations Require Specialized Electrodes',
          titleAr: 'الأسباب العلمية لضرورة استخدام إلكترود خاص بالأوساط اللا مائية',
          contentEn:
            'Organic solvents (acetic acid, acetonitrile, methanol) have very low dielectric constants and dissolve conventional aqueous KCl poorly. When aqueous electrodes enter organic solvent, KCl salt precipitates violently inside the porous ceramic frit, causing infinite electrical resistance, severe potential drifting, and erratic equivalence points.',
          contentAr:
            'تتميز المذيبات العضوية (حمض الخل، الأسيتونيتريل، الكحول) بثابت عزل كهربائي منخفض جداً ولا تذيب أملاح KCl المائية. عند غمر إلكترود مائي عادي في مذيب عضوي، تترسب بلورات الملح فوراً وتسد مسام الوصلة الخزفية، مما يؤدي إلى مقاومة كهربائية لانهائية، وانجراف صاخب في قراءة الجهد، واستحالة رصد نقطة التكافؤ.',
        },
        {
          id: 'materials',
          titleEn: 'Flexible Ground Sleeve & Solvent-Resistant Glass',
          titleAr: 'الكم الزجاجي المصقول المرن والزجاج المقاوم للمذيبات',
          contentEn:
            'Body: Chemically toughened glass unaffected by prolonged soaking in glacial acetic acid or acetic anhydride. Sleeve junction: Precision ground-glass taper sleeve that can be flushed and cleaned by pressing the electrode cap, ensuring fresh electrolyte flow even in viscous, polymer-rich, or dirty petrochemical samples.',
          contentAr:
            'جسم القطب: زجاج مقسى كيميائياً يتحمل النقع الطويل في حمض الخل الجليدي وبلاماء حمض الخل دون أي تصدع. الوصلة الكمية: كم زجاجي مخروطي مصقول بدقة يمكن ضغطه لتنظيف وتجديد الإلكتروليت وطرد أي شوائب أو ترسبات علقت به أثناء فحص العينات الدوائية اللزجة أو البتروكيماوية.',
        },
      ],
      specifications: [
        { keyEn: 'Reference Electrolyte', keyAr: 'الإلكتروليت المرجعي', valueEn: '1 mol/L LiCl in pure Ethanol (or 3M TEABr)', valueAr: '1 مول/لتر كلوريد الليثيوم LiCl في الإيثانول النقي' },
        { keyEn: 'Junction Mechanism', keyAr: 'آلية عمل الوصلة', valueEn: 'Movable ground-glass sleeve with flushing action', valueAr: 'كم زجاجي مصقول متحرك قابل للغسيل والتدفق السريع' },
        { keyEn: 'Target Assays', keyAr: 'أبرز التطبيقات الدستورية', valueEn: 'USP <541> Basic APIs, TAN/TBN in oils (ASTM D2896)', valueAr: 'معايرة الأسس الدوائية في حمض الخل، ورقم القلوية TBN' },
        { keyEn: 'Signal Stability', keyAr: 'استقرار الإشارة الكهروكيميائية', valueEn: '< 0.5 mV drift per minute in pure glacial acetic acid', valueAr: 'انجراف أقل من 0.5 ميليفولت/دقيقة في حمض الخل النقي' },
      ],
    },
    {
      id: 'pot_silver_redox_electrode',
      nameEn: 'Combined Silver Ring & Platinum Redox Sensing Electrodes',
      nameAr: 'أقطاب الفضة الحلقية والبلاتين المشتركة للمعايرات الترسيبية والأكسدة والإرجاع',
      subtitleEn: 'Metallic ring indicators for argentometric precipitation and redox titrations',
      subtitleAr: 'حلقات معدنية من الفضة النقية والبلاتين لمعايرات الترسيب الفضي والأكسدة والإرجاع',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Specialized metallic ring indicator electrodes designed for non-acid-base titrimetric applications. The Silver Ring electrode (with a KNO3 salt bridge) performs precipitation titrations of halides (chloride, bromide, iodide in drug salts per USP) with AgNO3 titrant. The Platinum Ring electrode serves in redox titrations (iodometry, cerimetry, permanganometry, and diazotization titrations of sulfonamides per USP <541>).',
      descriptionAr:
        'أقطاب حلقية معدنية تخصصية مخصصة لمعايرات الترسيب والأكسدة والإرجاع. يتكون قطب الفضة الحلقي (مع جسر ملحي من نترات البوتاسيوم KNO3 لمنع تسرب شوارد الكلوريد المرجعية) من حلقة فضة نقية لمعايرة الهالوجينات (الكلوريد والبروميد واليوديد في المواد الخام الدوائية وفق دساتير الأدوية) باستخدام نترات الفضة AgNO3. بينما يتكون قطب البلاتين الحلقي من حلقة بلاتين نقي لقياس جهود الأكسدة والإرجاع لمعايرات اليود والسيريوم والديازتة الدستورية للسلفوناميدات وفق USP <541>.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Argentometric Solubility Product & Redox Electron Exchange',
          titleAr: 'جداء الانحلالية الفضي وتبادل الإلكترونات في تفاعلات الأكسدة والإرجاع',
          contentEn:
            'In precipitation titrations, Ag+ ions react with halides to precipitate AgX (e.g. Ksp AgCl = 1.8 x 10^-10). At the equivalence point, free Ag+ concentration surges, shifting electrode potential sharply according to E = E0 + (RT/F) ln [Ag+]. In redox titrations, the inert platinum ring equilibrates with the redox couple ratio ([Ox]/[Red]).',
          contentAr:
            'في معايرات الترسيب، تتفاعل شوارد الفضة Ag+ مع الهالوجينات مشكلة راسب هاليد الفضة شحيح الذوبان (AgCl جداء ذوبانه 1.8 × 10^-10). وعند نقطة التكافؤ يرتفع تركيز الفضة الحرة هبوطاً حاداً مما يقفز بجهد القطب بمئات الميلليفولتات وفق معادلة نيرنست. وفي معايرات الأكسدة والإرجاع، تقيس حلقة البلاتين الخاملة نسبة المؤكسد إلى المرجع لحظياً.',
        },
        {
          id: 'materials',
          titleEn: 'High-Purity Precious Metals & Nitrate Salt Bridge',
          titleAr: 'المعادن الثمينة فائقة النقاوة والجسر الملحي بالنترات',
          contentEn:
            'Silver Ring: 99.99% refined silver fused onto a chemical glass stem, polished to optical brilliance. Platinum Ring: 99.95% pure platinum. Reference junction: Double-junction design with outer chamber filled with 1M KNO3 or saturated K2SO4 to prevent chloride leakage into the sample solution.',
          contentAr:
            'حلقة الفضة: فضة نقية بنسبة 99.99% مصهورة بإحكام على ساق زجاجي ومصقولة ليزرياً لمنع تشكل مسام دقيقة. حلقة البلاتين: بلاتين نقي بنسبة 99.95%. الوصلة المرجعية: نظام حجرة مزدوجة (Double Junction) تملأ غرفتها الخارجية بنترات البوتاسيوم (1M KNO3) لمنع تسرب أي شوارد كلوريد مرجعية إلى كأس العينة وإفساد قياس الهالوجينات.',
        },
      ],
      specifications: [
        { keyEn: 'Silver Ring Purity', keyAr: 'نقاوة حلقة الفضة', valueEn: 'Ag 99.99% refined metallic ring', valueAr: 'فضة نقية بنسبة 99.99%' },
        { keyEn: 'Platinum Ring Purity', keyAr: 'نقاوة حلقة البلاتين', valueEn: 'Pt 99.95% pure ring', valueAr: 'بلاتين نقي بنسبة 99.95%' },
        { keyEn: 'Salt Bridge Electrolyte', keyAr: 'محلول الجسر الملحي', valueEn: '1 mol/L KNO3 (chloride-free outer chamber)', valueAr: '1 مول/لتر نترات البوتاسيوم KNO3 خالٍ من الكلور' },
        { keyEn: 'Primary Compendial Assays', keyAr: 'أبرز الاستخدامات الدستورية', valueEn: 'Halide precipitation, Diazotization (Sulfas), Iodometry', valueAr: 'ترسيب الهالوجينات، ديازتة أدوية السلفا، ومعايرات اليود' },
      ],
    },
    {
      id: 'pot_analog_digital_measuring_amplifier',
      nameEn: 'Ultra-High Impedance Analog-to-Digital Signal Processing Converter',
      nameAr: 'مضخم الإشارة الكهروكيميائية فائق المقاومية الدخلية (High Input Impedance ADC)',
      subtitleEn: 'Low-noise electrometer circuit with > 10^12 Ohm input impedance ensuring zero current draw',
      subtitleAr: 'دائرة إلكترومترية فائقة المقاومية (> 10^12 أوم) تضمن قياس الجهد دون سحب أي تيار',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The electronic signal acquisition engine of the titrator. Glass electrodes possess internal electrical resistances exceeding 100 Megaohms (10^8 Ohm). To measure electrochemical cell potentials without causing an IR drop or polarizing the delicate glass membrane, this electrometer amplifier features an astronomical input impedance (> 10^14 Ohm) with 24-bit delta-sigma conversion, resolving potentials down to 0.01 mV.',
      descriptionAr:
        'العقل الإلكتروني المسؤول عن التقاط الإشارات الكهروكيميائية الحساسة وتحويلها رقمياً. نظراً لأن الأقطاب الزجاجية تمتلك مقاومة كهربائية داخلية ضخمة تتجاوز 100 ميغاأوم (10^8 أوم)، فإن أي سحب تيار طفيف عبر جهاز القياس سيتسبب في هبوط جهد كاذب (IR drop) واستقطاب الغشاء الزجاجي. تم تزويد هذا المضخم بدائرة إلكترومترية بمقاومة دخل فلكية تتجاوز 10^14 أوم مع محول تشابهي-رقمي 24 بت (Delta-Sigma ADC)، يلتقط تغيرات الجهد بدقة 0.01 ميليفولت دون أي تشويش.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Digital Filtering & Real-Time Derivative Analysis',
          titleAr: 'الفلترة الرقمية المتقدمة وحساب المشتقات الآنية',
          contentEn:
            'Raw potential readings undergo digital active 50/60 Hz mains notch filtering and Kalman smoothing. The microprocessor continuously plots the titration curve (mV vs V), automatically calculating dE/dV and d²E/dV² in real time to locate the inflection point with mathematical precision.',
          contentAr:
            'تخضع قراءات فرق الجهد الخام لمرشحات رقمية فعالة تلغي تشويش تردد شبكة الكهرباء (50/60 هرتز) وتطبق خوارزميات التنعيم (Kalman Filters). يرسم المعالج منحنى المعايرة اللحظي ويحسب المشتقين الأول والثاني آنياً لاقتناص نقطة الانعطاف الرياضية بدقة متناهية.',
        },
        {
          id: 'materials',
          titleEn: 'Electromagnetic Shielding & Gold-Plated BNC Terminals',
          titleAr: 'العزل الكهرومغناطيسي ومنافذ BNC المطلية بالذهب الخالص',
          contentEn:
            'Chassis: Extruded aluminum Faraday cage protecting sensitive analog circuits from radiofrequency interference (RFI) generated by laboratory stirrers and ovens. Connectors: Low-noise triaxial and BNC connectors with 24-karat gold plating ensuring zero contact oxidation and sub-femtoampere leakage currents.',
          contentAr:
            'الهيكل الداخلي: قفص فاراداي من الألمنيوم المسحوب يحمي الدوائر التناظرية الحساسة من أي تداخلات كهرومغناطيسية ناتجة عن محركات المختبر أو أجهزة الطرد المركزي. المنافذ: وصلات BNC ومنافذ محورية مطلية بالذهب النقي عيار 24 قيراطاً تضمن انعدام أي أكسدة سطحية وتمنع تسرب تيارات تتجاوز الفيمتوأمبير.',
        },
      ],
      specifications: [
        { keyEn: 'Input Impedance', keyAr: 'المقاومة الكهربائية للدخل', valueEn: '> 1 x 10^14 Ohm (zero current draw)', valueAr: '> 1 × 10^14 أوم (انعدام سحب أي تيار)' },
        { keyEn: 'Potential Resolution', keyAr: 'دقة تفريق الجهد', valueEn: '0.01 mV (0.001 pH units)', valueAr: '0.01 ميليفولت (0.001 وحدة pH)' },
        { keyEn: 'ADC Architecture', keyAr: 'بنية المحول الرقمي', valueEn: '24-bit low-noise Delta-Sigma converter', valueAr: 'محول Delta-Sigma 24-bit منخفض الضجيج' },
        { keyEn: 'Noise Rejection', keyAr: 'عزل الضجيج الكهربائي', valueEn: '> 120 dB at 50/60 Hz mains frequency', valueAr: 'أكثر من 120 ديسيبل عند تردد شبكة الكهرباء' },
      ],
    },
    {
      id: 'pot_titration_stand_propeller_stirrer',
      nameEn: 'Motorized Robotic Titration Stand with Overhead Propeller Stirrer',
      nameAr: 'حامل المعايرة الآلي مع محرك التحريك العلوي بمروحة البولي بروبيلين',
      subtitleEn: 'Vibration-isolated motorized lift arm holding electrodes, dosing tips, and overhead stirrer',
      subtitleAr: 'ذراع آلي معزول الاهتزاز يحمل الأقطاب وفوهات الحقن ومحرك التحريك المروحي',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'The automated mechanical workstation holding the reaction vessel, dosing tips, and electrochemical sensors. It features a motorized lift arm that automatically lowers electrodes and dispensing tips into the beaker at the start of analysis and lifts them into an automated rinse station upon completion. The overhead propeller stirrer provides shear-free, quiet mixing without generating electromagnetic noise that could interfere with sensitive mV readings.',
      descriptionAr:
        'محطة العمل الميكانيكية التفاعلية التي تحتضن كأس التفاعل، وفوهات صرف الكواشف، والمستشعرات الكهروكيميائية. تتميز بذراع آلي متحرك يرفع ويخفض الأقطاب وفوهات الحقن أوتوماتيكياً في بداية الفحص ونهايته لنقلها إلى محطة الغسيل التلقائية. يوفر محرك التحريك العلوي المزود بمروحة بولي بروبيلين تحريكاً سلساً متجانساً لكافة أنواع المحاليل المائية واللزجة دون إصدار أي ضجيج مغناطيسي يشوش قراءات الأقطاب الحساسة.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Overhead Stirring vs Magnetic Stirrers in Sensitive Potentiometry',
          titleAr: 'مقارنة التحريك المروحي العلوي بالمحركات المغناطيسية السفلية',
          contentEn:
            'Magnetic stirrers can induce fluctuating magnetic fields that generate stray currents in high-impedance glass electrodes. Overhead propeller stirrers operate above the solution with a non-conductive plastic shaft, delivering superior homogeneous mixing in viscous and non-aqueous media without inducing baseline mV noise.',
          contentAr:
            'يمكن للمحركات المغناطيسية السفلية أن تولد حقولاً مغناطيسية متذبذبة تشوش على الأقطاب الزجاجية ذات المقاومة العالية مسببة قفزات عشوائية في قراءة الميلليفولت. بالمقابل، يعمل المحرك المروحي العلوي بمحور بلاستيكي غير ناقل، مما يوفر تحريكاً متجانساً ممتازاً في الأوساط اللا مائية واللزجة دون أي تشويش مغناطيسي.',
        },
        {
          id: 'materials',
          titleEn: 'Polypropylene Propeller & Chemically Coated Stand Pillar',
          titleAr: 'مروحة البولي بروبيلين الخاملة وعمود الحامل المعالج كيميائياً',
          contentEn:
            'Propeller: Molded chemical-grade Polypropylene (PP) or PVDF impervious to strong acids, bases, and organic solvents. Stand: Cast aluminum base coated with electrostatically applied epoxy-polyester powder, and a stainless steel 316 lift pillar resistant to accidental laboratory spills.',
          contentAr:
            'مروحة التحريك: بولي بروبيلين مقولب (PP) أو بولي فينيليدين فلوريد (PVDF) خامل كيميائياً ضد الأحماض والقواعد والمذيبات. هيكل الحامل: قاعدة من الألمنيوم المصبوب المطلية بمسحوق الإيبوكسي المقاوم للأحماض، مع عمود حركة من الفولاذ المقاوم للصدأ 316 المقاوم لرذاذ المواد الكيميائية المخبرية.',
        },
      ],
      specifications: [
        { keyEn: 'Stirring Speed', keyAr: 'سرعة التحريك المروحي', valueEn: '100 to 2,000 RPM digitally regulated', valueAr: '100 إلى 2000 دورة/دقيقة مضبوطة رقمياً' },
        { keyEn: 'Lift Mechanism', keyAr: 'آلية حركة الذراع', valueEn: 'Motorized vertical lift (travel distance 150 mm)', valueAr: 'ذراع حركي رأسي آلي (مسافة الحركة 150 مم)' },
        { keyEn: 'Rinse Integration', keyAr: 'محطة الشطف التلقائي', valueEn: 'Dedicated multi-channel spray rinse nozzle', valueAr: 'فوهات غسيل وشطف مدمجة متعددة القنوات' },
        { keyEn: 'Shaft Material', keyAr: 'مادة محور المروحة', valueEn: 'Chemically inert Polypropylene / PVDF', valueAr: 'بولي بروبيلين خامل كيميائياً / PVDF' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_pot_burette', x: 0.72, y: 0.32, componentId: 'pot_stepper_motor_burette', labelEn: 'Precision Burette', labelAr: 'السحاحة الحجمية الدقيقة', roleType: 'core' },
    { id: 'hs_pot_glass_electrode', x: 0.44, y: 0.48, componentId: 'pot_combined_glass_ph_electrode', labelEn: 'Combined pH Glass Electrode', labelAr: 'إلكترود pH الزجاجي المشترك', roleType: 'core' },
    { id: 'hs_pot_nonaqueous', x: 0.52, y: 0.48, componentId: 'pot_nonaqueous_electrode', labelEn: 'Non-Aqueous Electrode', labelAr: 'إلكترود الأوساط اللا مائية', roleType: 'core' },
    { id: 'hs_pot_silver_redox', x: 0.58, y: 0.48, componentId: 'pot_silver_redox_electrode', labelEn: 'Silver/Redox Electrode', labelAr: 'إلكترود الفضة والأكسدة/الإرجاع', roleType: 'core' },
    { id: 'hs_pot_amplifier', x: 0.72, y: 0.65, componentId: 'pot_analog_digital_measuring_amplifier', labelEn: 'Measuring Amplifier ADC', labelAr: 'مضخم الإشارة الكهروكيميائية', roleType: 'core' },
    { id: 'hs_pot_stand', x: 0.48, y: 0.68, componentId: 'pot_titration_stand_propeller_stirrer', labelEn: 'Robotic Stand & Stirrer', labelAr: 'الحامل الآلي ومحرك التحريك', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Flat Derivative Curve / Failure to Detect Inflection Point in Non-Aqueous Assays',
      faultNameAr: 'تسطح منحنى المشتق الأول وغياب نقطة الانعطاف في المعايرات اللا مائية',
      rootCauseEn: 'Using a conventional aqueous KCl electrode in glacial acetic acid, resulting in potassium chloride precipitation that completely clogs the reference diaphragm and introduces massive junction resistance.',
      rootCauseAr: 'استخدام إلكترود زجاجي مائي تقليدي يحوي محلول KCl في حمض الخل الجليدي، مما يسبب ترسب بلورات الملح وانسداد الوصلة الخزفية المرجعية وارتفاع مقاومة الخلية إلى ما لا نهاية.',
      analyticalImpactEn: 'Total software failure to calculate equivalence point (EP); manual evaluation impossible; complete abort of pharmacopeial active raw material release assay.',
      analyticalImpactAr: 'فشل البرنامج في تحديد نقطة التكافؤ وظهور رسالة (No Equivalence Point Found)، واستحالة تقييم نقاوة المادة الفعالة ومطابقتها الدستورية.',
      correctiveActionEn: 'Switch immediately to a specialized non-aqueous electrode filled with 1M LiCl in ethanol; loosen and flush the ground-glass sleeve, and re-equilibrate in pure glacial acetic acid for 15 minutes before retitrating.',
      correctiveActionAr: 'استبدال القطب فوراً بقطب مخصص للأوساط اللا مائية محشو بـ 1M LiCl في الإيثانول، تنظيف الكم الزجاجي المصقول، ونقع القطب في حمض الخل الجليدي النقي لمدة 15 دقيقة للتنشيط قبل إعادة الفحص.',
    },
    {
      faultNameEn: 'Erratic mV Signal Jumps & Wild Potential Fluctuations During Stirring',
      faultNameAr: 'قفزات عشوائية وتذبذب حاد في إشارة الميلليفولت (mV) أثناء التحريك',
      rootCauseEn: 'Electrostatic charge buildup, ungrounded magnetic stirrer motor inducing electromagnetic interference into high-impedance amplifier, or air bubbles trapped beneath the glass bulb membrane.',
      rootCauseAr: 'تراكم شحنات كهروستاتيكية على الكأس الزجاجي، أو تسرب تشويش كهرومغناطيسي من محرك التحريك المغناطيسي غير المؤرض، أو احتباس فقاعة هواء داخل بصلة الزجاج تحت غشاء القياس.',
      analyticalImpactEn: 'Fragmented titration curve with false multiple inflection peaks, corrupting the first derivative calculation and yielding inaccurate titer volumes.',
      analyticalImpactAr: 'ظهور قمم مشوهة ومتعددة في منحنى المشتق الأول dE/dV، مما يؤدي لحساب حجم تكافؤ خاطئ وتفاوت كبير في نتائج التكراريات (RSD > 2.0%).',
      correctiveActionEn: 'Check lab ground wire connection, flick the electrode downwards like a clinical thermometer to dislodge internal air bubbles, switch from a magnetic stirrer to an overhead propeller stirrer, and verify shielding continuity.',
      correctiveActionAr: 'فحص التأريض الكهربائي للمختبر، رج الإلكترود للأسفل مثل ميزان الحرارة لطرد أي فقاعة هواء من بصلة الزجاج، التبديل إلى محرك تحريك مروحي علوي معزول، والتأكد من إحكام كابل BNC.',
    },
    {
      faultNameEn: 'Silver Ring Electrode Passivation During Halide Precipitation Titrations',
      faultNameAr: 'تخمل حلقة الفضة بطبقة داكنة في معايرات الترسيب الفضي (Argentometry)',
      rootCauseEn: 'Accumulation of an adhered silver halide / sulfide precipitate film on the metallic silver ring surface, attenuating electron exchange kinetics with free Ag+ ions.',
      rootCauseAr: 'تراكم طبقة معتمة من رواسب هاليدات الفضة أو كبريتيد الفضة على سطح الحلقة المعدنية، مما يمنع التبادل الإلكتروني السريع مع شوارد الفضة في المحلول.',
      analyticalImpactEn: 'Sluggish potential response around the equivalence point, leading to rounded sigmoidal curves, delayed inflection detection, and false high chloride/bromide assay values.',
      analyticalImpactAr: 'بطء شديد في استجابة فرق الجهد عند نقطة التكافؤ، وظهور منحنى دائري ممسوح بدلاً من قفزة حادة، مما يسبب تأخر رصد نقطة النهاية وتضخيم نسبة الشوائب الهالوجينية.',
      correctiveActionEn: 'Gently polish the silver ring with fine aluminum oxide abrasive paste (0.3 µm alumina), wipe with a wet tissue, immerse in 1:1 dilute nitric acid for 30 seconds, rinse thoroughly with deionized water, and recondition.',
      correctiveActionAr: 'صقل حلقة الفضة برفق بمعجون تلميع أكسيد الألمنيوم الناعم (0.3 ميكرون) لإزالة الطبقة المعتمة، غمرها في حمض الآزوت المخفف 1:1 لمدة 30 ثانية، وشطفها بالماء منزوع الأيونات لإعادة لمعانها وبريقها الفضي.',
    },
    {
      faultNameEn: 'Micro-Air Bubbles Trapped Inside Piston Burette Cylinder or Tubing',
      faultNameAr: 'احتباس فقاعات هواء مجهرية داخل أسطوانة السحاحة أو خراطيم التوزيع',
      rootCauseEn: 'Loose aspiration fitting, degraded PTFE piston lip seal, or failure to perform the automated priming cycle after refilling the titrant reservoir bottle.',
      rootCauseAr: 'عدم إحكام ربط صامولة أنبوب السحب، أو اهتراء شفة مكبس التيفلون، أو إهمال تشغيل دورة التفريغ التلقائية بعد تعبئة زجاجة الكاشف.',
      analyticalImpactEn: 'Severe volumetric delivery error; compressibility of air bubbles absorbs displacement volume, resulting in under-dosing and falsely elevated API assay percentages.',
      analyticalImpactAr: 'خطأ حجمي منهجي خطير؛ انضغاطية فقاعات الهواء تبتلع جزءاً من حجم الشوط الميكانيكي، مما يؤدي لنقص كمية الكاشف المنصرفة وحساب نقاوة مادة فعالة مضخمة وغير صحيحة.',
      correctiveActionEn: 'Tighten all flangeless tube fittings, initiate the automated burette priming/rinse function (purging at least two full cylinder volumes into waste), and replace the PTFE piston seal if bubbles persist around the plunger edge.',
      correctiveActionAr: 'شد صواميل التوصيل بإحكام، تفعيل برنامج التفريغ التلقائي (Priming) لصرف حجمين كاملين من السحاحة لطرد الهواء، واستبدال مكبس التيفلون إذا استمر تسلل الهواء من حواف المكبس.',
    },
    {
      faultNameEn: 'Electrode Slope Failure (< 95.0% or > 102.0%) During Calibration',
      faultNameAr: 'فشل ميلان الإلكترود الدستوري (< 95% أو > 102%) أثناء المعايرة بدارئات pH',
      rootCauseEn: 'Dehydration or contamination of the glass bulb gel layer, exhausted/contaminated calibration buffer solutions, or blocked ceramic junction with dried KCl salt crusts.',
      rootCauseAr: 'جفاف أو تلوث طبقة جل بصلة الزجاج، أو استخدام محاليل دارئة منتهية الصلاحية ملوثة بثاني أكسيد الكربون الجوي، أو انسداد الوصلة الخزفية ببلورات ملح جافة.',
      analyticalImpactEn: 'Strict GLP calibration lockout; the instrument rejects calibration and blocks testing; inaccurate pH measurement directly alters dissociation curves in acid-base assays.',
      analyticalImpactAr: 'إقفال تشغيلي آلي وفق معايير GLP يمنع بدء أي تحليل، وقراءات pH مشوهة تغير حسابات ثابت التفكك ونقاوة المحاليل الدستورية.',
      correctiveActionEn: 'Clean the electrode in 0.1M HCl or enzymatic cleaning solution, soak overnight in 3M KCl electrolyte to regenerate the hydrated silica gel layer, use fresh unopened NIST standard buffers, and recalibrate.',
      correctiveActionAr: 'تنظيف بصلة الإلكترود بمحلول حمض كلور الماء 0.1M أو محلول تنظيف إنزيمي لإزالة البروتينات، نقع القطب طوال الليل في محلول 3M KCl لإعادة بناء طبقة الهلام المائي، واستخدام دارئات قياسية طازجة وإعادة المعايرة.',
    },
  ],
};

/**
 * ============================================================================
 * 3. DIGITAL MOTORIZED BURETTE & TITRATION STATION
 * ============================================================================
 * Standard Pharmacopeial Reference:
 * - ISO 8655-3 (Piston Burettes: Design, Metrological Requirements & Testing)
 * - USP <31> Volumetric Apparatus (Specifications, Tolerances, and Calibration)
 * - DIN EN ISO 385 (Laboratory Glassware - Burettes)
 * - Ph. Eur. 2.1.4 (Characteristics of Volumetric Pipettes, Burettes and Flasks)
 */
export const GENERIC_DIGITAL_BURETTE_DATA: Instrument = {
  id: 'generic_digital_burette',
  nameEn: 'Digital Motorized Burette & Electronic Titration Station',
  nameAr: 'السحاحة الرقمية الميكانيكية ووحدة التوزيع الحجمي الدقيقة (Digital Burette)',
  techniqueEn: 'Motor-Driven Positive Displacement Volumetric Titrimetry & Dispensing',
  techniqueAr: 'المعايرة الحجمية الدقيقة بالإزاحة الموجبة بمحرك كهربائي رقمي',
  taglineEn: 'ISO 8655-3 & USP <31> Precision Dispensing down to 0.001 mL with Drop-by-Drop Micro-Titration Control',
  taglineAr: 'توزيع حجمي دقيق وفق ISO 8655-3 و USP <31> بدقة تصل إلى 0.001 مل مع تحكم دقيق بالتنقيط الجزئي',
  descriptionEn:
    'The Digital Motorized Burette is a robust, ergonomic volumetric apparatus designed for routine standardizations, manual and semi-automated titrations, and high-accuracy reagent dispensing. Mounted directly onto chemical reagent bottles via standard GL 45 screw threads, it eliminates the parallax errors, meniscus reading ambiguities, and dangerous manual glass fillings inherent to traditional Schellbach glass burettes. Powered by an internal micro-stepper motor and continuous dual-piston mechanism, it dispenses titrant with precision down to 0.001 mL (1 microliter) resolution. It features a patented zero-loss recirculation valve (priming valve) that returns titrant to the bottle during air-purging, avoiding valuable reagent waste. Fully compliant with ISO 8655-3 and USP <31>, it provides bi-directional RS232 / USB connectivity to transmit volumetric titration results directly to electronic balances or LIMS without transcription errors.',
  descriptionAr:
    'السحاحة الرقمية الميكانيكية هي محطة التوزيع والمعايرة الحجمية الدستورية التي لا غنى عنها في تحضير وتعيين عيارية المحاليل المعيارية الأولية والثانوية (مثل هيدروكسيد الصوديوم، حمض كلور الماء، والـ EDTA) وإجراء المعايرات الحجمية الكلاسيكية الدقيقة. تثبت السحاحة مباشرة فوق زجاجات الكواشف الكيميائية عبر قلاووظ قياسي GL 45، مما يلغي نهائياً أخطاء اختلاف زاوية الرؤية (Parallax error) والغموض في قراءة تقعر السائل بالعين المجردة، ومخاطر سكب وسحب الكواشف بالزجاجات التقليدية. تعمل السحاحة بمحرك نبضات رقمي فائق النعومة يتيح الصرف المستمر السريع أو التنقيط الميكروي قطرة بقطرة (بحجم يصل إلى 0.001 مل أو 1 ميكرولتر). وتتميز بصمام تدوير أمان ذكي يعيد السائل إلى الزجاجة أثناء طرد فقاعات الهواء دون هدر أي قطرة من الكاشف المعاير، مع توافق كامل مع معايير ISO 8655-3 و USP <31>، وإمكانية الربط المباشر مع الميزان الحاسوبي أو نظام LIMS لنقل الحجوم المصروفة بدقة تامة.',
  workflowStepsEn: [
    'Direct Bottle Mounting & Seal Verification: Burette is securely threaded onto reagent reservoir (GL 45/32 adapter) with inert FEP telescopic intake tube seated',
    'Zero-Loss Priming & Air Purge: Safety recirculation valve is turned to "Recirculate", pumping several strokes to purge trapped air bubbles back into the bottle',
    'Volumetric Taring / Display Reset: LCD display is tared to 0.000 mL with automatic temperature compensation active',
    'Rapid Pre-Dispensing: Operator rotates ergonomic handwheel or presses electric continuous dosing key to rapidly deliver ~80% of estimated titrant volume',
    'Drop-by-Drop Endpoint Micro-Titration: Fine-metering control delivers calibrated micro-droplets (10 µL each) until chemical indicator sharply shifts color',
    'Automated Result Logging & Nozzle Sealing: Dispensed volume is digitally recorded/exported to LIMS, and the anti-drip sealing cap is closed to prevent evaporation',
  ],
  workflowStepsAr: [
    'التثبيت المباشر وفحص الإحكام: تثبيت السحاحة بإحكام على عنق زجاجة الكاشف عبر وصلة GL 45 مع ضبط طول أنبوب السحب التلسكوبي لملامسة قاع الزجاجة',
    'التفريغ وطرد الهواء بدون هدر: تدوير صمام الأمان إلى وضعية إعادة التدوير (Recirculate) وضخ عدة أشواط لطرد أي فقاعات هواء محتبسة وإعادتها للزجاجة دون خسارة الكاشف',
    'تصفير الشاشة الرقمية: الضغط على زر التصفير (Clear/Zero) لضبط القراءة عند 0.000 مل مع تفعيل نظام تعويض التمدد الحراري للمحلول',
    'الصرف السريع الأولي: تدوير العجلات اليدوية أو الضغط على زر الصرف الكهربائي المستمر لإضافة حوالي 80% من حجم الكاشف المتوقع بسرعة وسلاسة',
    'التنقيط الميكروي الدقيق لنقطة النهاية: الانتقال إلى نمط النبضات الدقيقة لصرف قطرات ميكروية متناهية الصغر (10 ميكرولتر لكل نبضة) حتى ينقلب لون المشعر الكيميائي بدقة قطرة واحدة',
    'توثيق الحجم وإغلاق الفوهة: تصدير الحجم المصروف إلكترونياً إلى نظام LIMS أو سجل التشغيلة، وإغلاق غطاء الفوهة المانع للتنقيط لمنع تبخر أو تبلور الكاشف',
  ],
  components: [
    {
      id: 'db_dispensing_cylinder',
      nameEn: 'Precision-Calibrated Borosilicate Glass Piston Cylinder',
      nameAr: 'أسطوانة المكبس الزجاجية المعايرة من زجاج البوروسيليكات 3.3',
      subtitleEn: 'Calibrated precision-bore glass tube with external shatterproof safety plastic sleeve',
      subtitleAr: 'أنبوب زجاجي معاير مجهرياً ومغلف بطبقة بلاستيكية خارجية مقاومة للكسر والتطاير',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'The volumetric measuring chamber of the digital burette. Manufactured from heavy-wall, precision-bore Borosilicate 3.3 glass calibrated according to DIN EN ISO 385 Class A tolerances. The exterior is coated with a transparent shatterproof polymer sleeve that contains glass shards and hazardous titrant in case of accidental impact.',
      descriptionAr:
        'حجرة القياس الحجمي الأساسية في السحاحة الرقمية. مصنوعة من زجاج البوروسيليكات 3.3 عالي المتانة المعاير مجهرياً لمطابقة معايير الفئة الأولى Class A وفق DIN EN ISO 385 و USP <31>. تم تغليف السطح الخارجي للأسطوانة بطبقة بوليمرية شفافة مانعة للتطاير (Shatterproof) لحبس شظايا الزجاج والكواشف الكيميائية الخطرة بالداخل في حال حدوث أي صدمة ميكانيكية عارضة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Precision-Bore Geometry & Thermal Expansion Stability',
          titleAr: 'الهندسة الميكروية للأسطوانة وثبات التمدد الحراري',
          contentEn:
            'The inner diameter of the glass cylinder is honed to an ultra-precise tolerance (± 1 µm) along its entire length. Borosilicate glass features a very low coefficient of thermal expansion (3.3 x 10^-6 /K), maintaining volumetric calibration across 15 °C to 40 °C ambient room temperature swings.',
          contentAr:
            'تم صقل وتلميع القطر الداخلي للأسطوانة الزجاجية بتسامح مجهري فائق الدقة (± 1 ميكرون) على كامل طول شوط المكبس. يتميز زجاج البوروسيليكات بمعامل تمدد حراري متدنٍ جداً (3.3 × 10^-6 / كلفن)، مما يحافظ على صحة ومعايرة الحجم المقاس حتى مع تغير حرارة المختبر بين 15 و 40 مئوية.',
        },
        {
          id: 'materials',
          titleEn: 'Glass Metallurgy & Shatter-Proof Plastic Coating',
          titleAr: 'جودة الزجاج الدستوري وغلاف الأمان الشفاف المقوى',
          contentEn:
            'Cylinder: Hydrolytic Class 1 Borosilicate 3.3 Glass with exceptional resistance to strong acids and alkalis. Safety sleeve: High-clarity thermoplastic polymer sleeve completely enclosing the cylinder and preventing UV photodegradation of light-sensitive titrants (such as silver nitrate or iodine).',
          contentAr:
            'الأسطوانة: زجاج بوروسيليكات 3.3 من الصنف المائي الأول عالي المقاومة للأحماض والقواعد المركزة. غلاف الأمان: بوليمر لدن شفاف يحيط بالأسطوانة بالكامل ويمنع تسرب السوائل والشظايا، كما يوفر حماية من الأشعة فوق البنفسجية لحماية الكواشف الحساسة للضوء (مثل نترات الفضة ومحاليل اليود).',
        },
      ],
      specifications: [
        { keyEn: 'Nominal Capacities', keyAr: 'السعات الحجمية المتوفرة', valueEn: '10 mL, 25 mL, 50 mL models', valueAr: 'طرازات بسعات 10 مل، 25 مل، 50 مل' },
        { keyEn: 'Class Compliance', keyAr: 'المطابقة الدستورية للزجاج', valueEn: 'DIN EN ISO 385 Class A & USP <31>', valueAr: 'الفئة A وفق ISO 385 ودستور USP <31>' },
        { keyEn: 'Thermal Coefficient', keyAr: 'معامل التمدد الحراري', valueEn: '3.3 x 10^-6 K^-1 (low expansion)', valueAr: '3.3 × 10^-6 / كلفن (ثبات حراري فائق)' },
        { keyEn: 'Safety Feature', keyAr: 'ميزة الأمان والسلامة', valueEn: 'External transparent anti-splinter jacket', valueAr: 'غلاف أمان خارجي شفاف مانع لتطاير الشظايا' },
      ],
    },
    {
      id: 'db_ptfe_piston',
      nameEn: 'Positive-Displacement Pure PTFE Piston with Fluoropolymer Lip Seal',
      nameAr: 'مكبس الإزاحة الموجبة من التيفلون النقي (PTFE) مع شفة إحكام مرنة',
      subtitleEn: 'Zero-adhesion wiper piston ensuring complete droplet-free displacement',
      subtitleAr: 'مكبس تيفلون عديم الالتصاق يمسح جدار الأسطوانة بدقة ويمنع بقاء أي قطرات عالقة',
      roleType: 'core',
      visualKey: 'plunger',
      descriptionEn:
        'The positive-displacement moving core. Fabricated from pure Virgin PTFE (polytetrafluoroethylene), it features an engineered wiping lip seal that firmly contacts the polished glass cylinder wall. As the piston descends, it mechanically wipes the cylinder clean without leaving droplet films, ensuring that 100% of the displaced liquid volume is delivered through the nozzle.',
      descriptionAr:
        'قلب الإزاحة الموجبة الحركي للسحاحة. مصنع من مادة التيفلون النقي (Virgin PTFE) ومزود بشفة مسح مرنة محكمة التماس مع الجدار الداخلي للأسطوانة الزجاجية. أثناء هبوط المكبس، يقوم بمسح الزجاج مسحاً كاملاً دون ترك أي قطرات أو غشاء سائل خلفه، مما يضمن خروج 100% من حجم السائل المزاح عبر فوهة التوزيع دون أي هدر أو خطأ حجمي.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Positive Displacement Metrology & Viscous Handling',
          titleAr: 'مبدأ الإزاحة الموجبة والتعامل مع المحاليل اللزجة',
          contentEn:
            'Unlike air-displacement pipettes which suffer volumetric loss when handling dense or viscous liquids, positive displacement mechanically displaces the liquid volume directly, providing identical dispensing accuracy whether titrating water, concentrated sodium hydroxide (50%), or viscous alcoholic solutions.',
          contentAr:
            'على خلاف الماصات التي تعتمد على وسادة هوائية قابلة للانضغاط وتفقد دقتها مع السوائل اللزجة أو الكثيفة، يعمل مبدأ الإزاحة الموجبة على دفع السائل مباشرة بالمكبس الميكانيكي، مما يوفر دقة حجمية متطابقة سواء كان الكاشف ماءً، أو محلول هيدروكسيد الصوديوم المركز، أو محاليل كحولية لزجة.',
        },
        {
          id: 'materials',
          titleEn: 'Virgin PTFE & Fluorinated Polymer Engineering',
          titleAr: 'التيفلون البكر والهندسة البوليمرية لشفة الإحكام',
          contentEn:
            'Piston body: 100% Virgin PTFE, non-porous and chemically inert across the entire pH 0–14 spectrum. The wiping lip incorporates a memory profile that maintains elastic sealing tension against the glass cylinder over tens of thousands of cycles without mechanical friction jamming.',
          contentAr:
            'جسم المكبس: تيفلون نقي 100% (Virgin PTFE) غير مسامي وخامل كيميائياً ضد جميع الكواشف عبر مجال pH من 0 إلى 14. تتميز شفة المسح بذاكرة مرونة هندسية تحافظ على ضغط الإحكام المتجانس ضد جدار الزجاج على مدار عشرات الآلاف من الأشواط دون حدوث استعصاء أو تآكل ميكانيكي.',
        },
      ],
      specifications: [
        { keyEn: 'Material', keyAr: 'المادة الهندسية', valueEn: 'Virgin PTFE (Polytetrafluoroethylene)', valueAr: 'تيفلون نقي 100% (Virgin PTFE)' },
        { keyEn: 'Chemical Resistance', keyAr: 'المقاومة الكيميائية', valueEn: 'Universal (pH 0–14, strong acids/bases/solvents)', valueAr: 'شاملة (pH 0 إلى 14، أحماض وقواعد ومذيبات)' },
        { keyEn: 'Friction Coefficient', keyAr: 'معامل الاحتكاك السطحي', valueEn: 'µ < 0.04 (ultra-low mechanical drag)', valueAr: 'أقل من 0.04 (انزلاق ميكانيكي فائق النعومة)' },
        { keyEn: 'Operating Lifetime', keyAr: 'العمر التشغيلي للمكبس', valueEn: '> 50,000 full strokes before seal inspection', valueAr: 'أكثر من 50,000 شوط كامل قبل الحاجة للفحص' },
      ],
    },
    {
      id: 'db_recirculation_valve',
      nameEn: 'Zero-Loss Safety Recirculation / Priming Valve System',
      nameAr: 'صمام التدوير الآمن وتفريغ الهواء بدون هدر الكاشف (Recirculation Valve)',
      subtitleEn: 'Internal bypass valve directing primed titrant back into the reagent bottle',
      subtitleAr: 'صمام تحويل داخلي يعيد الكاشف إلى الزجاجة أثناء طرد الهواء لتوفير الكواشف',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'A patented fluid-routing valve mechanism located at the base of the cylinder. When switched to "Recirculate", pumping the burette expels trapped air bubbles and liquid back into the reagent reservoir through an internal bypass channel, purging the system completely without losing a single drop of standardized titrant. When switched to "Titrate", liquid flows exclusively to the dispensing tip.',
      descriptionAr:
        'صمام تحويل هيدروليكي مبتكر مدمج في قاعدة الأسطوانة. عند تدوير مفتاح الصمام إلى وضعية "إعادة التدوير" (Recirculate)، يقوم ضخ السحاحة بطرد أي فقاعات هواء محتبسة مع السائل وإعادتها مباشرة إلى زجاجة الكاشف عبر قناة داخلية، مما يطرد الهواء بالكامل دون خسارة قطرة واحدة من المحلول المعياري الثمين. وعند إعادة الصمام لوضعية "المعايرة" (Titrate)، يتدفق السائل بدقة وحصرية نحو فوهة التوزيع الخارجية.',
      informationSections: [
        {
          id: 'importance',
          titleEn: 'Economic & Safety Benefits of Zero-Waste Priming',
          titleAr: 'الفوائد الاقتصادية والبيئية لتفريغ الهواء دون هدر',
          contentEn:
            'Traditional burette priming wastes 20 to 50 mL of costly standardized volumetric reagents (e.g., Karl Fischer titrant, 0.1 N AgNO3) into waste beakers during daily morning air purging. The recirculation valve eliminates reagent waste and reduces hazardous chemical disposal costs by 95%.',
          contentAr:
            'كان تفريغ الهواء في السحاحات التقليدية يتسبب في هدر 20 إلى 50 مل من المحاليل المعيارية باهظة الثمن (مثل نترات الفضة أو اليود) في كؤوس النفايات عند كل تشغيل صباحي. يقضي صمام التدوير على هذا الهدر نهائياً ويخفض تكاليف التخلص من النفايات الكيميائية الخطرة بنسبة 95%.',
        },
        {
          id: 'materials',
          titleEn: 'Technical Ceramic Ball & Pure Sapphire Valve Seat',
          titleAr: 'كرية السيراميك الفني ومقر الصمام من الياقوت الأزرق النقي',
          contentEn:
            'Valve ball: Precision-ground Alumina Ceramic (Al2O3 99.7%) or synthetic Ruby ball. Valve seat: Optical-grade synthetic Sapphire ring with zero leak rate under reverse pressure. Valve block: Glass-filled Fluoropolymer (ETFE / PTFE) resistant to aggressive oxidizing reagents.',
          contentAr:
            'كرية الصمام: سيراميك أكسيد الألمنيوم (Al2O3 99.7%) أو ياقوت أحمر صناعي مصقول بدقة كروية متناهية. مقر الصمام: حلقة من الياقوت الأزرق الشفاف المصقول ليزرياً تمنع أي تسريب عكسي للسائل. كتلة الصمام: بوليمر فلوري مقوى (ETFE/PTFE) مقاوم للأكسدة والأحماض والقواعد القوية.',
        },
      ],
      specifications: [
        { keyEn: 'Valve Ball Material', keyAr: 'مادة كرية الصمام', valueEn: 'Synthetic Ruby / Ceramic (Al2O3)', valueAr: 'ياقوت أحمر صناعي / سيراميك Al2O3' },
        { keyEn: 'Valve Seat Material', keyAr: 'مقر إغلاق الصمام', valueEn: 'Optical Synthetic Sapphire (zero leak)', valueAr: 'ياقوت أزرق صناعي مصقول ليزرياً' },
        { keyEn: 'Reagent Savings', keyAr: 'نسبة توفير الكواشف', valueEn: '100% zero-waste priming back to bottle', valueAr: '100% انعدام الهدر وإعادة السائل للزجاجة' },
        { keyEn: 'Operating Modes', keyAr: 'أوضاع التشغيل', valueEn: 'Dual-position: Titrate / Recirculate', valueAr: 'وضعان: معايرة (Titrate) / تدوير (Recirculate)' },
      ],
    },
    {
      id: 'db_stepper_handwheel',
      nameEn: 'Ergonomic Dual Handwheels / Motorized Micro-Step Pulse Drive',
      nameAr: 'عجلات التدوير الميكانيكية المزدوجة ومحرك النبضات الميكروي فائق النعومة',
      subtitleEn: 'Smooth continuous dispensing with sensitive tactile feedback for drop-by-drop control',
      subtitleAr: 'صرف حجمي مستمر ناعم مع حساسية لمسية فائقة للتحكم بالتنقيط قطرة بقطرة',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The manual/motorized control interface of the digital burette. Features dual textured handwheels geared to a high-resolution pulse encoder. One rotation delivers rapid continuous fluid displacement (up to 2.5 mL per turn), while gentle micro-turns allow the analyst to split individual droplets down to 10 µL, achieving perfect visual or indicator endpoint agreement without overshooting.',
      descriptionAr:
        'واجهة التحكم الحركية المزدوجة في السحاحة الرقمية. تتكون من عجلتي تدوير جانبيتين مريحتين متصلتين بمسنن نبضي عالي الحساسية. تتيح الدورة السريعة صرف الكاشف بتدفق مستمر (حتى 2.5 مل لكل دورة) للاقتراب من نقطة التكافؤ بسرعة، بينما تتيح الحركات اللمسية الخفيفة تقسيم القطرات وصرف نبضات ميكروية بحجم 10 ميكرولتر للقطرة الواحدة، مما يضمن اقتناص نقطة انقلاب المشعر الدستوري بدقة قطرة واحدة دون أي تجاوز.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Gear Ratio & Tactile Drop-Splitting Mechanics',
          titleAr: 'نسبة التسنن الميكانيكي وآلية تجزئة القطرات باللمس',
          contentEn:
            'The gear reduction mechanism divides motor rotation into discrete micro-steps. When the analyst turns the handwheel slowly near the titration endpoint, the discharge tip expels a partial micro-drop hanging at the tip; touching the drop to the vessel inner wall delivers precisely 0.01 mL or 0.005 mL.',
          contentAr:
            'تقوم آلية تخفيض التسنن بتقسيم الحركة إلى درجات ناعمة جداً. عند تدوير العجلة ببطء عند الاقتراب من نهاية المعايرة، تخرج قطرة ميكروية معلقة على حافة الفوهة، وبملامسة جدار الكأس الداخلي تفرغ قطرة دقيقة بحجم 0.01 مل أو 0.005 مل بدقة استثنائية.',
        },
        {
          id: 'materials',
          titleEn: 'Chemical-Resistant Polycarbonate / ABS Housing',
          titleAr: 'الهيكل البوليمري المقاوم للمواد الكيميائية والأبخرة',
          contentEn:
            'Housing: Impact-resistant, solvent-stable blend of Polycarbonate and PBT polymer protecting internal electronic circuitry against accidental chemical splashes and laboratory fume degradation.',
          contentAr:
            'هيكل الجهاز: مزيج عالي المتانة من البولي كربونات وبوليمر PBT المقاوم للصدمات ورذاذ المذيبات العضوية والأحماض، مما يحمي اللوحة الإلكترونية وحساسات الحركة من التآكل بأبخرة المختبر.',
        },
      ],
      specifications: [
        { keyEn: 'Dispensing Modes', keyAr: 'أنماط الصرف المتاحة', valueEn: 'Rapid continuous + Dropwise micro-titration', valueAr: 'صرف مستمر سريع + تنقيط ميكروي فائق الدقة' },
        { keyEn: 'Minimum Drop Size', keyAr: 'أصغر حجم قطرة مجزأة', valueEn: 'Down to 10 µL (0.01 mL)', valueAr: 'حتى 10 ميكرولتر (0.01 مل)' },
        { keyEn: 'Display Resolution', keyAr: 'دقة قراءة الشاشة', valueEn: '0.001 mL (1 µL digital resolution)', valueAr: '0.001 مل (دقة رقمية 1 ميكرولتر)' },
        { keyEn: 'Encoder Type', keyAr: 'نوع حساس الحركة', valueEn: 'Non-contact optical rotary encoder', valueAr: 'مستشعر حركة دوراني بصري لا تلامسي' },
      ],
    },
    {
      id: 'db_discharge_tube_titration_tip',
      nameEn: 'Fine-Tip Telescopic Discharge Tube with Anti-Drip Safety Cap',
      nameAr: 'أنبوب التوزيع الميكروي المتداخل مع فوهة التنقيط الدقيقة وغطاء الأمان',
      subtitleEn: 'Adjustable delivery arm with hydrophobic PTFE capillary tip preventing droplet creep',
      subtitleAr: 'ذراع توزيع قابل للتوجيه مع فوهة تيفلون كارهة للماء تمنع زحف القطرات للخارج',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'The precision fluid delivery nozzle. Constructed from flexible, chemically inert fluorinated polymers (FEP/PTFE), it features an adjustable delivery arm that can be oriented directly into narrow volumetric flasks or titration beakers. The capillary dispensing tip is hydrodynamically shaped and hydrophobic, preventing droplet creeping and ensuring crisp, clean detachment of micro-droplets.',
      descriptionAr:
        'فوهة الصرف والتوزيع النهائي للسحاحة. مصنعة من أنابيب الفلوروبوليمر المرنة والخاملة كيميائياً (FEP/PTFE)، وتتميز بذراع توزيع قابل للتوجيه والتعديل رأسياً وأفقياً ليناسب الكؤوس والدوارق الحجمية الضيقة. تتميز فوهة التنقيط الميكروية بتصميم هيدروديناميكي كاره للماء (Hydrophobic) يمنع زحف السائل أو التصاق القطرات بالجدار الخارجي ويضمن انفصالاً فورياً للقطرات الدقيقة.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Anti-Diffusion Design & Droplet Surface Tension',
          titleAr: 'التصميم المانع للانتشار العكسي والتوتر السطحي للقطرات',
          contentEn:
            'A miniature integrated spring-loaded valve inside the discharge tip prevents reverse diffusion of sample solution into the burette when the tip is submerged. The sharp hydrophobic PTFE orifice minimizes surface wetting, reducing residual droplet volume to < 2 µL.',
          contentAr:
            'يحتوي رأس فوهة الصرف على صمام دقيق يمنع الانتشار العكسي لمحلول العينة إلى داخل السحاحة عند غمر الفوهة في سائل الكأس. وتضمن حافة التيفلون الحادة تقليل التبلل السطحي وخفض حجم القطرة المتبقية إلى أقل من 2 ميكرولتر.',
        },
        {
          id: 'materials',
          titleEn: 'FEP Delivery Tubing & Platinum-Iridium Spring',
          titleAr: 'خراطيم FEP المقواة وزنبرك البلاتين-إيريديوم',
          contentEn:
            'Delivery tube: Virgin FEP (Fluorinated Ethylene Propylene) with thick-wall kink resistance. Internal check valve: Platinum-Iridium alloy spring and ruby ball impervious to strong oxidizers (KMnO4, Iodine, Cerium).',
          contentAr:
            'أنبوب التوزيع: بوليمر FEP النقي المقاوم للالتواء والانثناء والحرارة. الصمام الداخلي المانع للتنقيط: زنبرك من سبيكة البلاتين والإيريديوم الثمينة وكرية ياقوت لمقاومة أشد الكواشف المؤكسدة (برمنغنات البوتاسيوم، اليود، والسيريوم) دون أي تآكل.',
        },
      ],
      specifications: [
        { keyEn: 'Tubing Material', keyAr: 'مادة أنبوب التوزيع', valueEn: 'Virgin FEP & PTFE fluoropolymers', valueAr: 'فلوروبوليمرات FEP و PTFE نقية' },
        { keyEn: 'Anti-Drip Mechanism', keyAr: 'آلية منع التنقيط', valueEn: 'Integrated spring-loaded check valve + screw cap', valueAr: 'صمام زنبركي مانع للانتشار + غطاء إحكام لولبي' },
        { keyEn: 'Tip Orientation', keyAr: 'حرية التوجيه المكاني', valueEn: '360° horizontal rotation, adjustable height', valueAr: 'دوران أفقي 360 درجة مع تعديل الارتفاع' },
        { keyEn: 'Residual Volume', keyAr: 'الحجم المتبقي الميت', valueEn: '< 2 µL clinging droplet volume', valueAr: 'أقل من 2 ميكرولتر قطرات عالقة' },
      ],
    },
    {
      id: 'db_telescopic_filling_tube',
      nameEn: 'Telescopic FEP Reagent Suction Tube with Anti-Clog Filter Mesh',
      nameAr: 'أنبوب السحب التلسكوبي من FEP القابل لضبط الارتفاع مع فلتر الحماية',
      subtitleEn: 'Sliding intake tube fitting reagent bottles from 250 mL up to 2,500 mL',
      subtitleAr: 'أنبوب سحب منزلق يناسب زجاجات الكواشف من سعة 250 مل حتى 2500 مل',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'The reagent intake conduit extending from the burette base into the chemical reservoir bottle. Constructed from thick-wall virgin FEP, its telescoping sliding design allows seamless length adjustment (125 mm to 360 mm) to fit any standard chemical bottle without cutting tubing. It features a bottom angle cut and a sintered micro-porous PTFE intake screen that blocks crystallized salt precipitates from entering the burette cylinder.',
      descriptionAr:
        'أنبوب سحب الكاشف الممتد من قاعدة السحاحة إلى قاع زجاجة الكاشف الكيميائي. مصنع من مادة FEP النقية سميكة الجدار بتصميم تلسكوبي منزلق يتيح ضبط طوله بسلاسة (من 125 مم إلى 360 مم) ليناسب مختلف أحجام زجاجات الكواشف القياسية (من 250 مل حتى 2500 مل) دون الحاجة لقص الأنابيب. يتميز بقص مائل عند القاع وشبكة فلترة مسامية من التيفلون الملبد تمنع دخول أي بلورات أو شوائب صلبة قد تخدش أسطوانة السحاحة أو تتلف المكبس.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Fluorinated Ethylene Propylene (FEP) Mechanical Properties',
          titleAr: 'الخصائص الميكانيكية والكيميائية لأنبوب FEP التلسكوبي',
          contentEn:
            'Virgin FEP combines the chemical inertness of PTFE with complete optical clarity and semi-rigid structural integrity, allowing the tube to remain perfectly straight inside the bottle without curling or curling away from the bottom corner.',
          contentAr:
            'يجمع بوليمر FEP النقي بين الخمول الكيميائي الشامل لمركبات التيفلون والشفافية البصرية العالية مع صلابة هيكلية ممتازة، مما يضمن بقاء أنبوب السحب مستقيماً داخل الزجاجة ويمنع انثنائه أو ابتعاده عن قاع الزجاجة حتى آخر قطرة من الكاشف.',
        },
      ],
      specifications: [
        { keyEn: 'Length Adjustment', keyAr: 'مدى تعديل الطول', valueEn: '125 mm to 360 mm telescopic range', valueAr: '125 مم إلى 360 مم مدى تلسكوبي منزلق' },
        { keyEn: 'Bottle Size Fit', keyAr: 'سعات الزجاجات المتوافقة', valueEn: '250 mL to 2,500 mL standard GL 45 reagent bottles', valueAr: 'زجاجات الكواشف القياسية GL 45 من 250 مل حتى 2.5 لتر' },
        { keyEn: 'Material', keyAr: 'المادة الهندسية', valueEn: 'Virgin thick-wall FEP (Fluorinated Ethylene Propylene)', valueAr: 'بوليمر FEP نقي عالي المتانة' },
        { keyEn: 'Inlet Screen', keyAr: 'فلتر السحب السفلي', valueEn: 'Porous PTFE sediment pre-filter', valueAr: 'مرشح تيفلون مسامي لحجز البلورات والشوائب' },
      ],
    },
    {
      id: 'db_digital_interface',
      nameEn: 'Microprocessor Control Unit with RS232/USB LIMS Data Interface',
      nameAr: 'وحدة المعالجة الرقمية مع واجهة الربط الحاسوبي ونظام إدارة المختبر (LIMS)',
      subtitleEn: 'Direct digital transmission of dispensed volume eliminating transcription errors',
      subtitleAr: 'نقل رقمي فوري للحجم المصروف إلى سجل التشغيلة أو LIMS لمنع أخطاء النقل اليدوي',
      roleType: 'optional_config',
      visualKey: 'workstation',
      descriptionEn:
        'The electronic brain of the digital titration station. It features a sealed IP65 membrane keypad and a large high-contrast backlit LCD screen displaying dispensed volumes down to 0.001 mL. Equipped with bi-directional RS232 and USB ports, it automatically transmits the final titrated volume directly to an analytical balance, PC, or LIMS system, fully satisfying ALCOA+ data integrity rules under 21 CFR Part 11.',
      descriptionAr:
        'الوحدة الإلكترونية الرقمية الذكية للسحاحة. تتميز بشاشة كريستال سائل (LCD) عريضة عالية التباين ومضاءة خلفياً تعرض الحجوم المصروفة بدقة 0.001 مل مع لوحة مفاتيح غشائية محكمة بمعيار عزل IP65 مقاوم لانسكاب الكيماويات. مزودة بمنافذ اتصال تسلسلية RS232 و USB تنقل الحجم النهائي للمعايرة فورياً إلى الميزان التحليلي، الحاسوب، أو نظام LIMS دون أي تدوين يدوي، مما يحقق متطلبات نزاهة البيانات الدوائية (ALCOA+) وفق معايير 21 CFR Part 11.',
      informationSections: [
        {
          id: 'importance',
          titleEn: 'Data Integrity & Elimination of Manual Transcription Error',
          titleAr: 'نزاهة البيانات الدوائية وإلغاء أخطاء التدوين اليدوي',
          contentEn:
            'Under FDA 21 CFR Part 11 and EU GMP Annex 11, manual transcription of titration volumes from burette scales onto paper worksheets represents a major source of warning letters. Direct digital capture logs the exact dispensed volume with a timestamp and device serial number.',
          contentAr:
            'يصنف التدوين اليدوي لحجوم المعايرة من على السحاحات الزجاجية على الدفاتر الورقية كأحد أكبر مصادر الأخطاء وملاحظات التفتيش الدوائي (FDA 483s). تضمن وحدة الربط الرقمية توثيق الحجم المصروف آلياً مع التوقيت الزمني والرقم التسلسلي للجهاز دون أي مجال للتعديل أو الخطأ البشري.',
        },
      ],
      specifications: [
        { keyEn: 'Display Format', keyAr: 'تنسيق عرض الحجم', valueEn: '0.000 to 999.999 mL digital LCD', valueAr: 'شاشة LCD رقمية من 0.000 حتى 999.999 مل' },
        { keyEn: 'Data Ports', keyAr: 'منافذ الاتصال الرقمية', valueEn: 'Bi-directional RS232C & USB interface', valueAr: 'منافذ RS232C و USB ثنائية الاتجاه' },
        { keyEn: 'Environmental Protection', keyAr: 'معيار الحماية البيئية', valueEn: 'IP65 splash-proof membrane keypad', valueAr: 'معيار IP65 المقاوم للرذاذ والانسكابات الكيميائية' },
        { keyEn: 'Power Supply', keyAr: 'مصدر الطاقة والتشغيل', valueEn: 'Long-life internal battery (approx. 500 hours) or AC adapter', valueAr: 'بطارية مدمجة تدوم 500 ساعة أو محول تيار كهربائي' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_db_cylinder', x: 0.50, y: 0.40, componentId: 'db_dispensing_cylinder', labelEn: 'Glass Cylinder', labelAr: 'أسطوانة السحاحة الزجاجية', roleType: 'core' },
    { id: 'hs_db_piston', x: 0.50, y: 0.28, componentId: 'db_ptfe_piston', labelEn: 'PTFE Piston', labelAr: 'مكبس التيفلون', roleType: 'core' },
    { id: 'hs_db_valve', x: 0.50, y: 0.58, componentId: 'db_recirculation_valve', labelEn: 'Recirculation Valve', labelAr: 'صمام التدوير الآمن', roleType: 'core' },
    { id: 'hs_db_handwheel', x: 0.65, y: 0.35, componentId: 'db_stepper_handwheel', labelEn: 'Handwheels / Motor Drive', labelAr: 'عجلات التحكم الحركي', roleType: 'core' },
    { id: 'hs_db_tip', x: 0.75, y: 0.58, componentId: 'db_discharge_tube_titration_tip', labelEn: 'Discharge Tip', labelAr: 'فوهة التوزيع والتنقيط', roleType: 'core' },
    { id: 'hs_db_tube', x: 0.50, y: 0.82, componentId: 'db_telescopic_filling_tube', labelEn: 'Suction Intake Tube', labelAr: 'أنبوب السحب التلسكوبي', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Persistent Air Bubbles Trapped Beneath Piston During Reagent Aspiration',
      faultNameAr: 'احتباس مستمر لفقاعات الهواء داخل حجرة المكبس أثناء عملية السحب',
      rootCauseEn: 'Loose bottle adapter screw thread, cracked suction tubing fitting, aspirating too rapidly with viscous titrant (NaOH 50%), or degraded PTFE piston lip seal.',
      rootCauseAr: 'عدم إحكام ربط وصلة التثبيت فوق زجاجة الكاشف، أو وجود شرخ دقيق في أنبوب السحب التلسكوبي، أو سحب السوائل اللزجة بسرعة مفرطة، أو اهتراء شفة مكبس التيفلون.',
      analyticalImpactEn: 'Under-dispensing of titrant; the compressible air bubble absorbs displacement stroke volume, causing false overestimation of sample active ingredient assay.',
      analyticalImpactAr: 'نقص خطير في الحجم المصروف الفعلي؛ انضغاط الهواء يبتلع جزءاً من حجم الشوط الميكانيكي، مما يؤدي لحساب نقاوة مادة فعالة مضخمة وغير صحيحة.',
      correctiveActionEn: 'Switch the recirculation valve to "Recirculate", pump 5 to 10 rapid strokes to flush air bubbles through the bypass back to the bottle, tighten the GL 45 bottle adapter, and slow down the aspiration speed.',
      correctiveActionAr: 'تدوير صمام الأمان إلى وضعية إعادة التدوير (Recirculate)، ضخ 5 إلى 10 أشواط سريعة لطرد الهواء إلى الزجاجة، شد وصلة GL 45 بإحكام، وتقليل سرعة السحب عند التعامل مع السوائل اللزجة.',
    },
    {
      faultNameEn: 'Titrant Droplet Clinging to Dispensing Nozzle without Clean Detachment',
      faultNameAr: 'تعلق قطرة الكاشف على حافة فوهة التوزيع دون انفصالها في كأس المعايرة',
      rootCauseEn: 'Contamination or mechanical scratching of the hydrophobic PTFE discharge tip, or accumulation of dried crystalline salt deposits on the outer capillary rim.',
      rootCauseAr: 'تلوث أو خدش الحافة الكارهة للماء لفوهة التوزيع (PTFE)، أو تراكم بلورات ملحية جافة حول الفوهة تجذب السوائل بالخاصة الشعرية.',
      analyticalImpactEn: 'Titration volume truncation error (up to 0.02 mL missing from reaction beaker), delaying the visual or electronic endpoint and causing assay variability.',
      analyticalImpactAr: 'خطأ حجمي يصل إلى 0.02 مل (حجم القطرة المعلقة التي لم تسقط في المحلول)، مما يؤخر انقلاب المشعر الكيميائي ويزيد من تشتت النتائج المخبرية.',
      correctiveActionEn: 'Clean the discharge tip with a warm deionized water wipe, immerse briefly in ethanol to dissolve organic deposits, and touch the hanging droplet against the inner vessel wall as instructed by pharmacopeial titration guidelines.',
      correctiveActionAr: 'مسح فوهة التوزيع بقطعة شاش مبللة بماء منزوع الأيونات دافئ، تنظيفها بالإيثانول لإزالة أي ملوثات، وملامسة القطرة المعلقة لجدار كأس المعايرة الداخلي وفق الأصول الدستورية المعتمدة.',
    },
    {
      faultNameEn: 'Piston Stiffening or Mechanical Jamming Due to Salt Crystallization (e.g. NaOH/AgNO3)',
      faultNameAr: 'تصلب واستعصاء حركة المكبس نتيجة ترسب بلورات الأملاح الصيدلانية (مثل NaOH أو AgNO3)',
      rootCauseEn: 'Leaving alkaline or heavy-metal titrants inside the burette cylinder over weekends without rinsing, causing solvent evaporation and formation of abrasive micro-crystals between PTFE piston and glass wall.',
      rootCauseAr: 'ترك كواشف قلوية قوية (مثل هيدروكسيد الصوديوم) أو نترات الفضة راكدة داخل أسطوانة السحاحة لفترات طويلة دون غسيل، مما يؤدي لتبخر طفيف وتبلور أملاح صلبة تخدش الزجاج وتعطل حركة المكبس.',
      analyticalImpactEn: 'Motor stall error, stripped drive gears, permanent scratching of the precision-bore Borosilicate cylinder, and ruined volumetric accuracy.',
      analyticalImpactAr: 'توقف المحرك الكهربائي، تلف مسننات الحركة الداخلية، حدوث خدوش دائمة في جدار الأسطوانة الزجاجية، وتلف دقة المعايرة بالكامل.',
      correctiveActionEn: 'Never force the handwheel! Flush the cylinder with warm deionized water (40–50 °C) through the recirculation channel to dissolve crystals, dismantle and lubricate piston with inert fluoropolymer grease if recommended, and establish daily shutdown flush SOPs.',
      correctiveActionAr: 'ممنوع منعاً باتاً تدوير العجلات بالقوة! يجب غسل الأسطوانة بماء دافئ (40-50 مئوية) عبر صمام التدوير لإذابة البلورات الملحية، فك المكبس وتنظيفه بحذر، وتطبيق إجراء تشغيلي قياسي (SOP) لغسل السحاحة بالماء المقطر نهاية كل أسبوع.',
    },
    {
      faultNameEn: 'Systematic Volume Dispense Bias Exceeding ISO 8655-3 Tolerances',
      faultNameAr: 'انحراف حجم الصرف الفعلي عن معايير الدقة الدستورية (خطأ حجمي منهجي > ± 0.2%)',
      rootCauseEn: 'Temperature drift between titrant calibration temperature and testing environment (ΔT > 5 °C), or internal digital encoder calibration drift.',
      rootCauseAr: 'فروقات حرارية كبيرة بين حرارة المحلول أثناء المعايرة وحرارة المختبر الحالية (ΔT > 5 مئوية)، أو انحراف في المعايرة الرقمية لحساس الحركة.',
      analyticalImpactEn: 'Consistent compendial out-of-specification (OOS) results for all raw materials tested on that burette station, risking regulatory product recall.',
      analyticalImpactAr: 'ظهور نتائج غير مطابقة للمواصفات (OOS) بشكل منهجي لكافة المواد الخام التي فُحصت على هذه السحاحة، مما يعرض التشغيلات للرفض الرقابي.',
      correctiveActionEn: 'Perform gravimetric calibration according to ISO 8655-6 (weighing 10 replicate dispenses of degassed deionized water on a calibrated 5-place balance), apply Z-factor temperature correction, and adjust internal digital calibration factor.',
      correctiveActionAr: 'إجراء معايرة وزنية دقيقة وفق ISO 8655-6 (وزن 10 تكرارات للماء منزوع الأيونات على ميزان تحليلي 5 خانات عشرية)، وتطبيق معامل التصحيح الحراري Z، وإدخال معامل المعايرة الرقمي الجديد في ذاكرة السحاحة.',
    },
    {
      faultNameEn: 'Reagent Seepage or Dripping from the Valve Block or Swivel Discharge Arm',
      faultNameAr: 'تسريب الكاشف الكيميائي من كتلة الصمامات أو عنق أنبوب التوزيع الدوار',
      rootCauseEn: 'Degraded or misaligned PTFE sealing ring inside the discharge swivel fitting, or loose GL 45 bottle adapter thread under internal liquid back-pressure.',
      rootCauseAr: 'تآكل أو انزياح حلقة الإحكام التيفلونية (PTFE) داخل المفصل الدوار لأنبوب الصرف، أو عدم إحكام ربط صامولة التثبيت فوق زجاجة الكاشف.',
      analyticalImpactEn: 'Direct chemical safety hazard to operators, potential corrosive damage to external balance housings, and volume delivery loss during titration runs.',
      analyticalImpactAr: 'خطر كيميائي مباشر على سلامة فني المختبر، تآكل دهان الحوامل والموازين، وفقدان غير محسوب لحجم الكاشف أثناء المعايرة مما يفسد النتائج.',
      correctiveActionEn: 'Depressurize and empty the burette using the recirculation valve, dismantle the discharge arm, replace the worn PTFE washer seal, re-tighten the swivel lock nut, and perform a pressure hold test.',
      correctiveActionAr: 'تفريغ وتصريف ضغط السحاحة عبر صمام التدوير، فك ذراع التوزيع واستبدال حلقة الإحكام التيفلونية المتآكلة، إعادة ربط صامولة التثبيت بإحكام، وإجراء فحص ضغط للتأكد التام من خلو الوصلة من أي تسريب.',
    },
  ],
};

/**
 * ============================================================================
 * 4. AUTOMATED CONDUCTOMETRIC TITRATOR
 * ============================================================================
 * Standard Pharmacopeial Reference:
 * - USP <645> Water Conductivity (Stage 1, 2, 3 Metrology)
 * - Ph. Eur. 2.2.38 (Conductivity)
 * - ASTM D1125 (Standard Test Methods for Electrical Conductivity and Resistivity of Water)
 * - DIN 38404-8 (Determination of electrical conductivity)
 */
export const GENERIC_CONDUCTOMETRIC_TITRATOR_DATA: Instrument = {
  id: 'generic_conductometric_titrator',
  nameEn: 'Automated Multi-Frequency Conductometric Titrator',
  nameAr: 'جهاز المعايرة بالناقلية الكهربائية الآلي (Conductometric Titrator)',
  techniqueEn: 'Electrolytic Solution Conductance & Conductometric Equivalence Point Analysis',
  techniqueAr: 'قياس التوصيلية والناقلية الكهربائية لمحاليل الشوارد ونقاط التكافؤ',
  taglineEn: 'Compendial Conductivity Assays & Turbid/Colored Solution Titrations per USP <645> & Ph. Eur. 2.2.38',
  taglineAr: 'معايرات الناقلية الكهربائية الدستورية للمحاليل المعتمة والملونة وفق USP <645> و EP 2.2.38',
  descriptionEn:
    'The Automated Conductometric Titrator determines the equivalence point of electrolyte solutions by continuously measuring electrical conductance (κ in µS/cm or mS/cm) as titrant is added. Based on Kohlrausch’s law of independent ionic migration and Ohm’s law, it plots the distinct intersection of two linear regression branches (V-shaped or inverted V-shaped curves) reflecting the replacement of high-mobility ions (such as H+ at 350 S·cm²/mol or OH- at 198 S·cm²/mol) with lower-mobility counter-ions. Conductometric titration excels where potentiometric glass electrodes or color indicators fail: highly colored, turbid, or colloidal solutions, micro-emulsions, weak acid/weak base mixtures (e.g. boric acid, phenols, amino acids), and precipitation titrations (e.g. sulfate with barium chloride). It features a 4-pole platinized platinum cell with variable AC excitation frequency (100 Hz to 100 kHz) to eliminate Faradaic polarization error, paired with digital automatic temperature compensation (PT1000 RTD at 25.0 °C).',
  descriptionAr:
    'جهاز المعايرة بالناقلية الكهربائية الآلي هو الأداة التحليلية الدستورية لحساب نقاط التكافؤ عبر القياس المستمر للتوصيلية الكهربائية النوعية للمحلول (κ بوحدة ميكروسيمنز/سم أو ميليسيمنز/سم) أثناء إضافة الكاشف. يستند الجهاز إلى قانون كولراوش لحركة الأيونات المستقلة وقانون أوم، حيث يرسم منحنى بياني منكسر (على شكل حرف V أو V مقلوبة) ناتج عن استبدال أيونات عالية الحركية الكهربائية (مثل شوارد الهيدروجين H+ بحركية 350 أو الهيدروكسيل OH- بحركية 198) بأيونات أخرى أبطأ حركية. تبرز القوة الفائقة للمعايرة بالناقلية في الحالات التي تفشل فيها أقطاب الزجاج أو المشعرات اللونية تماماً: المحاليل شديدة العكارة أو القاتمة والملونة، المستحلبات الدوائية، الأحماض الضعيفة جداً والأسس الضعيفة (حمض البوريك، الفينولات، والأحماض الأمينية)، ومعايرات الترسيب مثل ترسيب الكبريتات بكلوريد الباريوم. يتميز الجهاز بخلية توصيل رباعية الأقطاب من البلاتين الملبد بنظام نبضات متناوبة التردد (من 100 هرتز إلى 100 كيلوهرتز) لمنع أي استقطاب كهربائي فاراداي، مع تعويض حراري رقمي دقيق بحساس PT1000 عند 25.0 مئوية.',
  workflowStepsEn: [
    'Cell Constant Determination: 4-pole conductivity cell calibrated with certified 0.01D / 0.1D KCl NIST standards to verify exact cell constant (K = 1.00 ± 0.02 cm⁻¹)',
    'Temperature Normalization: Fast-response PT1000 probe equilibrates sample, applying linear (2.0%/°C) or non-linear compendial USP <645> temperature correction',
    'Sample Homogenization: Diluted analyte is agitated via silent overhead propeller stirrer, avoiding micro-bubble cavitation across platinum electrodes',
    'Linear Incremental Dosing: Motorized piston burette adds equidistant titrant volumes (e.g. 0.1 mL), allowing complete ionic relaxation before conductivity acquisition',
    'Dual Linear Branch Regression: Microprocessor plots Conductance vs Volume, fitting two least-squares regression lines before and after the inflection',
    'Equivalence Point Intersection Calculation: Software pinpoints exact mathematical intersection coordinate (Veq), eliminating subjective visual bias under GLP',
  ],
  workflowStepsAr: [
    'تعيين ثابت خلية الناقلية: معايرة الخلية رباعية الأقطاب بمحاليل قياسية معتمدة من كلوريد البوتاسيوم KCl (0.01D / 0.1D) لتثبيت ثابت الخلية بدقة (K = 1.00 ± 0.02 cm⁻¹)',
    'الموازنة والتعويض الحراري: يقيس مسبار PT1000 السريع حرارة العينة ويطبق خوارزمية التعويض الحراري الدستورية لـ 25.0 مئوية وفق متطلبات USP <645>',
    'التحريك المتجانس الهادئ: تشغيل محرك التحريك المروحي العلوي لخلط المحلول بسلاسة دون توليد فقاعات هواء مجهرية قد تحتبس بين ألواح البلاتين وتشوه التوصيلية',
    'الصرف الحجمي الخطي المنتظم: تضخ السحاحة الحجمية دفعات متساوية من الكاشف (مثلاً 0.1 مل لكل نقطة) مع إعطاء فترة استقرار للأيونات قبل تسجيل القراءة',
    'الانحدار الخطي للفرعين: يرسم المعالج منحنى التوصيلية مقابل الحجم ويجري مطابقة رياضية بمربعات دنيا لفرعي المنحنى قبل نقطة التكافؤ وبعدها',
    'حساب نقطة تقاطع التكافؤ الدقيقة: يحدد البرنامج نقطة التقاطع الرياضية الدقيقة للخطين المستقيمين (Veq) ويصدر شهادة التحليل الدستورية المطابقة لمعايير GLP',
  ],
  components: [
    {
      id: 'cond_4pole_measuring_cell',
      nameEn: '4-Pole Platinized Platinum Conductivity Measuring Cell (K = 1.0 cm⁻¹)',
      nameAr: 'خلية قياس الناقلية رباعية الأقطاب من البلاتين الملبد (K = 1.0 cm⁻¹)',
      subtitleEn: 'Platinized black platinum poles eliminating cable resistance and Faradaic polarization',
      subtitleAr: 'أربعة أقطاب بلاتينية مسودة تلغي مقاومة الكابلات والاستقطاب الكهربائي التماسي',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The sensory engine of conductometric analysis. Featuring 4 platinized platinum rings fused into a chemical-resistant glass or epoxy body. Two outer poles apply an alternating AC current, while two inner poles measure potential drop without drawing current. Platinization creates an immense microscopic surface area, suppressing capacitance artifacts across a wide dynamic range (0.05 µS/cm to 500 mS/cm).',
      descriptionAr:
        'المستشعر الكهروكيميائي الأساسي لقياس التوصيلية. يتكون من 4 حلقات بلاتينية نقية مغطاة بطبقة بلاتين أسود مسامي (Platinized Black) مصهورة داخل ساق زجاجي مقاوم للأحماض. يمرر القطبان الخارجيان تياراً متناوباً، بينما يقيس القطبان الداخليان فرق الجهد دون سحب أي تيار، مما يلغي مقاومة الأسلاك والاستقطاب الكهربائي التماسي ويمنح دقة فائقة عبر مجال واسع من 0.05 ميكروسيمنز/سم حتى 500 ميليسيمنز/سم.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: '4-Pole Principle vs Conventional 2-Pole Sensors',
          titleAr: 'مقارنة مبدأ الأقطاب الأربعة بالأقطاب الثنائية التقليدية',
          contentEn:
            'Conventional 2-pole cells suffer severe polarization errors at high conductivities due to the electrochemical double-layer capacitance. The 4-pole configuration separates current injection from voltage sensing, maintaining linear response even in highly concentrated electrolyte solutions or precipitation slurries.',
          contentAr:
            'تعاني الخلايا الثنائية التقليدية من أخطاء استقطاب جسيمة عند التوصيليات المرتفعة نتيجة تكون طبقة مزدوجة كابحة للشحنات. بالمقابل، تفصل الخلية رباعية الأقطاب مسار حقن التيار عن مسار قياس الجهد، مما يضمن استجابة خطية تامة وموثوقة حتى في المحاليل شديدة التركيز ومحاليل الرواسب العالقة.',
        },
        {
          id: 'materials',
          titleEn: 'Platinized Platinum & Borosilicate Glass Stem',
          titleAr: 'البلاتين الملبد عالي المساحة السطحية وزجاج البوروسيليكات',
          contentEn:
            'Electrodes: 99.99% pure Platinum electro-deposited with spongy platinum black, multiplying effective surface area by 1,000x. Body: Class 1 Borosilicate 3.3 glass tube resistant to strong acids, organic solvents, and ultrasonic cleaning.',
          contentAr:
            'الأقطاب: بلاتين نقي 99.99% مرسب عليه كهربائياً طبقة إسفنجية من أسود البلاتين تضاعف مساحة التلامس السطحي الفعالة بمقدار 1000 ضعف لتقليل ممانعة النقل. جسم الحساس: زجاج بوروسيليكات 3.3 خامل كيميائياً يتحمل التنظيف بالموجات فوق الصوتية والأحماض دون تآكل.',
        },
      ],
      specifications: [
        { keyEn: 'Cell Constant', keyAr: 'ثابت الخلية الاسمي', valueEn: 'K = 1.00 cm⁻¹ (± 1.5% calibrated)', valueAr: 'K = 1.00 سم⁻¹ (معاير بنسبة ± 1.5%)' },
        { keyEn: 'Measuring Range', keyAr: 'نطاق القياس الفعلي', valueEn: '0.05 µS/cm to 500 mS/cm', valueAr: '0.05 ميكروسيمنز/سم إلى 500 ميليسيمنز/سم' },
        { keyEn: 'Electrode Topology', keyAr: 'بنية الأقطاب', valueEn: '4-Pole Platinized Platinum Rings', valueAr: '4 حلقات بلاتين ملبد مسود' },
        { keyEn: 'Temperature Sensor', keyAr: 'حساس الحرارة المدمج', valueEn: 'Class A Pt1000 RTD sensor (± 0.1 °C)', valueAr: 'مسبار بلاتيني Pt1000 فئة A بدقة ± 0.1 مئوية' },
      ],
    },
    {
      id: 'cond_frequency_generator_dsp',
      nameEn: 'Multi-Frequency AC Sine Generator & Digital Signal Processor (DSP)',
      nameAr: 'مولد الترددات المتناوبة الجيبية ومعالج الإشارات الرقمي (DSP)',
      subtitleEn: 'Adaptive 100 Hz to 100 kHz sine wave exciter optimizing impedance response',
      subtitleAr: 'مولد موجات جيبية متكيفة من 100 Hz إلى 100 kHz لمنع الاستقطاب الأيوني',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The electronic signal generation and processing core. It applies ultra-pure sinusoidal AC excitation to the outer cell electrodes, automatically selecting optimal frequencies (100 Hz for low-conductivity pure water, 1 kHz for mid-range assays, 100 kHz for high-salinity titrations) to prevent electrode polarization and water electrolysis.',
      descriptionAr:
        'القلب الإلكتروني المولد والمحلل لإشارات الناقلية. يولد موجات كهربائية جيبية متناوبة عالية النقاوة وينتقي التردد الأمثل تلقائياً (100 هرتز للمياه منخفضة الناقلية، 1 كيلوهرتز للمعايرات المعتدلة، و 100 كيلوهرتز للمحاليل عالية الملوحة) لمنع حدوث أي تحلل كهربائي للماء أو استقطاب للأيونات حول الأقطاب.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Adaptive Frequency Switching & Phase-Lock Detection',
          titleAr: 'التبديل التلقائي للتردد وكشف الطور المتزامن',
          contentEn:
            'A phase-locked loop (PLL) synchronous demodulator isolates the purely resistive in-phase ionic conduction component from reactive capacitive cable noise, outputting pure electrolytic solution conductance without baseline phase shift.',
          contentAr:
            'يقوم كاشف الطور المتزامن (PLL) بفصل مركبة التوصيل الأيوني الأومية الحقيقية عن الضجيج السعوي الناتج عن الكابلات والأسلاك، مما ينتج قياساً نقياً لناقلية المحلول خالية من أي تشويه طوري.',
        },
      ],
      specifications: [
        { keyEn: 'Frequency Range', keyAr: 'مجال الترددات المتناوبة', valueEn: '100 Hz, 1 kHz, 10 kHz, 100 kHz adaptive', valueAr: '100 هرتز، 1 kHz، 10 kHz، 100 kHz تلقائي' },
        { keyEn: 'Excitation Voltage', keyAr: 'جهد الإثارة الكهربائي', valueEn: '< 200 mV RMS (prevents electrolysis)', valueAr: 'أقل من 200 mV فعال (لمنع التحلل الكهربائي)' },
        { keyEn: 'Accuracy', keyAr: 'دقة القياس الإلكتروني', valueEn: '± 0.5% of reading', valueAr: '± 0.5% من القيمة المقروءة' },
        { keyEn: 'DSP Filtering', keyAr: 'الفلترة الرقمية', valueEn: '24-bit resolution, 50/60 Hz notch filtering', valueAr: 'تفريق 24 بت مع فلترة تردد شبكة الكهرباء' },
      ],
    },
    {
      id: 'cond_piston_burette_manifold',
      nameEn: 'Precision Stepper Motor Piston Burette (40,000 Step Drive)',
      nameAr: 'سحاحة الإزاحة الحجمية الميكانيكية بمحرك خطوي عالي الدقة',
      subtitleEn: 'High-accuracy dosing manifold with anti-diffusion capillary dispensing nozzle',
      subtitleAr: 'وحدة جرعات حجمية دقيقة بفوهة تنقيط شعرية مانعة للانتشار العكسي',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'The volumetric delivery engine providing precise, equidistant micro-aliquots of titrant (e.g. 0.05 N NaOH, 0.1 N BaCl2, 0.05 N HCl). Built with a precision-ground Borosilicate 3.3 glass cylinder and pure PTFE piston seal, delivering resolution down to 0.25 µL per step compliant with ISO 8655-3.',
      descriptionAr:
        'المحرك الحجمي المسؤول عن صرف دفعات متطابقة ومنتظمة من كاشف المعايرة (مثل هيدروكسيد الصوديوم، كلوريد الباريوم، أو حمض كلور الماء). مصنوع من أسطوانة زجاجية مصقولة ومكبس من التيفلون النقي PTFE يقوده محرك خطوي كهربائي بدقة تصل إلى 0.25 ميكرولتر لكل نبضة وفق ISO 8655-3.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Equidistant Titration vs Dynamic Dosing in Conductometry',
          titleAr: 'الصرف متساوي الحجوم مقابل الصرف الديناميكي في معايرات الناقلية',
          contentEn:
            'Conductometric endpoints require linear regression fitting of data points well before and after the equivalence point. Therefore, equidistant volume dosing (e.g., exactly 0.100 mL per step) is mathematically mandatory to ensure equal statistical weighting during regression intersection analysis.',
          contentAr:
            'تتطلب معايرات الناقلية مطابقة خطية لفرعي المنحنى قبل نقطة التكافؤ وبعدها. لذلك، يعد الصرف الحجمي متساوي الفترات (مثل 0.100 مل بالضبط لكل خطوة) إلزامياً رياضياً لضمان وزن إحصائي عادل لنقاط القياس وتحديد نقطة التقاطع بدقة متناهية.',
        },
      ],
      specifications: [
        { keyEn: 'Burette Volume', keyAr: 'سعة السحاحة الحجمية', valueEn: '10 mL / 20 mL precision cylinder', valueAr: '10 مل / 20 مل أسطوانة معايرة' },
        { keyEn: 'Dispense Accuracy', keyAr: 'صحة الصرف الحجمي', valueEn: '± 0.15% of nominal capacity', valueAr: '± 0.15% من الحجم الاسمي' },
        { keyEn: 'Wetted Materials', keyAr: 'المواد الملامسة للسوائل', valueEn: 'Borosilicate 3.3, Virgin PTFE, Ceramics', valueAr: 'بوروسيليكات 3.3، تيفلون نقي، سيراميك Al2O3' },
        { keyEn: 'Anti-Diffusion Tip', keyAr: 'فوهة منع الانتشار', valueEn: 'PTFE capillary with spring check valve', valueAr: 'فوهة تيفلون شعرية بصمام زنبركي مانع للانتشار' },
      ],
    },
    {
      id: 'cond_beaker_stand',
      nameEn: 'Faraday-Shielded Temperature-Jacketed Titration Vessel & Stand',
      nameAr: 'وعاء المعايرة الزجاجي المعزول حرارياً مع حامل الحماية الكهرومغناطيسية',
      subtitleEn: 'Jacketed double-wall glass beaker thermostatted to 25.0 ± 0.1 °C',
      subtitleAr: 'كأس زجاجي مزدوج الجدار مع تدوير مائي للتثبيت الحراري عند 25.0 مئوية',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'A specialized double-walled borosilicate glass titration vessel connected to an external circulating water bath to maintain exact 25.0 °C temperature throughout the exothermic reaction. The motorized sensor stand grounds the beaker assembly, providing electromagnetic shielding against static fields.',
      descriptionAr:
        'وعاء معايرة زجاجي مزدوج الجدار مصنوع من البوروسيليكات يتصل بحمام مائي لتدوير سائل التثبيت الحراري بدقة 25.0 ± 0.1 مئوية لمنع تغير التوصيلية بالحرارة الناتجة عن تفاعلات التعديل الناشرة للحرارة. يحيط بالحامل درع تأريض يمنع تأثير أي شحنات كهروستاتيكية عشوائية على قراءات التوصيلية الحساسة.',
      informationSections: [
        {
          id: 'importance',
          titleEn: 'Thermal Sensitivity of Electrolytic Conductance (2% per °C)',
          titleAr: 'الحساسية الحرارية العالية للناقلية الكهربائية (2% لكل درجة مئوية)',
          contentEn:
            'Ionic mobility increases by approximately 1.8% to 2.2% per degree Celsius rise due to decreased solvent viscosity. Strict physical thermostattation at 25.0 °C prevents thermal distortion of the conductometric slopes.',
          contentAr:
            'ترتفع حركية الأيونات في المحلول بمعدل يقارب 2% لكل ارتفاع قدره درجة مئوية واحدة نتيجة انخفاض لزوجة الماء. يضمن التثبيت الحراري عند 25.0 مئوية الحفاظ على استقامة فروع منحنى المعايرة ودقة نقطة التكافؤ.',
        },
      ],
      specifications: [
        { keyEn: 'Vessel Volume', keyAr: 'سعة وعاء المعايرة', valueEn: '100 mL / 150 mL jacketed glass', valueAr: '100 مل / 150 مل زجاج مزدوج الجدار' },
        { keyEn: 'Thermal Stability', keyAr: 'الاستقرار الحراري', valueEn: '25.0 ± 0.05 °C with water bath circulation', valueAr: '25.0 ± 0.05 مئوية بالتدوير المائي' },
        { keyEn: 'Material', keyAr: 'المادة الهندسية', valueEn: 'Borosilicate Glass 3.3', valueAr: 'زجاج بوروسيليكات 3.3 المقاوم' },
        { keyEn: 'Shielding', keyAr: 'العزل الكهرومغناطيسي', valueEn: 'Grounded Faraday cage chassis', valueAr: 'هيكل تأريض معدني متصل بالأرضي' },
      ],
    },
    {
      id: 'cond_overhead_stirrer',
      nameEn: 'Quiet Overhead Propeller Stirrer with Zero-Cavitation Control',
      nameAr: 'محرك التحريك المروحي العلوي الهادئ المانع للتكهف الهوائي',
      subtitleEn: 'Overhead drive maintaining vortex without generating micro-bubbles near platinum poles',
      subtitleAr: 'محرك علوي يضمن المزج المتجانس السريع دون ابتلاع فقاعات هواء بين الأقطاب',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'A brushless DC overhead mechanical stirrer fitted with an inert PVDF propeller. Unlike magnetic stirrers that generate localized heat and throw micro-bubbles into the bottom of the beaker, the overhead design ensures smooth, silent homogenization without disturbing the electrical field around the conductivity cell.',
      descriptionAr:
        'محرك تحريك علوي هادئ عديم المسفرات مزود بمروحة من بوليمر PVDF الخامل كيميائياً. على عكس المحركات المغناطيسية السفلية التي قد تولد حرارة موضعية وتدفع فقاعات الهواء نحو قاع الخلية، يوفر المحرك العلوي مزجاً متجانساً هادئاً يمنع احتباس فقاعات الهواء بين حلقات البلاتين الحساسة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'PVDF Propeller & Chemical Compatibility',
          titleAr: 'مروحة PVDF والتوافقية الكيميائية الشاملة',
          contentEn:
            'Molded Polyvinylidene Fluoride (PVDF) provides superior chemical inertness against concentrated acids, strong alkalis, and organic titrants without risk of surface leaching or static charge accumulation.',
          contentAr:
            'يوفر بوليمر PVDF المقولب مقاومة كيميائية استثنائية ضد الأحماض المركزة والقلويات القوية دون أي خطر لتحرر ملوثات أو تراكم شحنات ساكنة تؤثر على دقة التوصيلية.',
        },
      ],
      specifications: [
        { keyEn: 'Speed Range', keyAr: 'مجال سرعة الدوران', valueEn: '50 to 1,200 RPM digitally controlled', valueAr: '50 إلى 1200 دورة/دقيقة مع تحكم رقمي' },
        { keyEn: 'Shaft Material', keyAr: 'مادة محور التحريك', valueEn: 'Chemically resistant PVDF / SUS316L', valueAr: 'بوليمر PVDF خامل كيميائياً / فولاذ مقاوم للصدأ 316L' },
        { keyEn: 'Acoustic Noise', keyAr: 'الضجيج الصوتي', valueEn: '< 40 dB whisper-quiet operation', valueAr: 'أقل من 40 ديسيبل (تشغيل فائق الهدوء)' },
        { keyEn: 'Thermal Transfer', keyAr: 'الانتقال الحراري', valueEn: 'Zero heat dissipation into sample', valueAr: 'انعدام تام لانتقال الحرارة إلى العينة' },
      ],
    },
    {
      id: 'cond_data_software',
      nameEn: 'Linear Regression Intersection Algorithm & GLP Firmware',
      nameAr: 'خوارزمية تقاطع الانحدار الخطي والبرمجيات الدستورية المعتمدة (GLP)',
      subtitleEn: 'Digital 21 CFR Part 11 compliant software calculating dual-line inflection coordinates',
      subtitleAr: 'برمجيات رقمية مطابقة لـ 21 CFR Part 11 تحسب إحداثيات نقطة التكافؤ آلياً',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The analytical software engine that records corrected conductivity (taking into account dilution factors: κ_corr = κ * (V0 + V) / V0), filters noise, fits independent linear regressions before and after the minimum, and computes the exact equivalence volume with statistical confidence intervals.',
      descriptionAr:
        'العقل البرمجي والرياضي للجهاز. يقوم بتسجيل قراءات الناقلية المصححة ضد التمدد الحجمي (κ_corr = κ * (V0 + V) / V0)، وفلترة الضجيج، وإجراء انحدار خطي مستقل لفرعي المنحنى لحساب حجم التكافؤ بدقة متناهية مع إصدار تقارير مشفرة مطابقة لمعايير 21 CFR Part 11.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Dilution Correction Factor in Conductometric Analysis',
          titleAr: 'معامل تصحيح التمدد الحجمي في معايرات الناقلية',
          contentEn:
            'As titrant is added, the total volume in the beaker increases, causing a dilution effect that artificially curves the straight lines. The software automatically multiplies measured conductance by (V0 + V)/V0, restoring pristine linear slopes.',
          contentAr:
            'مع استمرار إضافة الكاشف، يزداد الحجم الكلي داخل الكأس مما يسبب تخفيفاً أيونياً يحني خطوط المنحنى المستقيمة. تقوم البرمجيات تلقائياً بضرب التوصيلية بمعامل التصحيح (V0 + V)/V0 لاستعادة استقامة الخطين وضمان صحة نقطة التقاطع.',
        },
      ],
      specifications: [
        { keyEn: 'Regression Mode', keyAr: 'نمط الانحدار الخطي', valueEn: 'Dual-branch least-squares linear intersection', valueAr: 'انحدار خطي ثنائي بمربعات دنيا لنقطة التقاطع' },
        { keyEn: 'Dilution Compensation', keyAr: 'تعويض التمدد الحجمي', valueEn: 'Automatic real-time κ_corr calculation', valueAr: 'حساب لحظي آلي للتوصيلية المصححة' },
        { keyEn: 'Data Compliance', keyAr: 'المطابقة الرقابية', valueEn: 'FDA 21 CFR Part 11 & EU Annex 11 audit trail', valueAr: 'سجل تدقيق إلكتروني مطابق لمعايير FDA 21 CFR Part 11' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_cond_cell', x: 0.44, y: 0.46, componentId: 'cond_4pole_measuring_cell', labelEn: '4-Pole Conductivity Cell', labelAr: 'خلية قياس الناقلية رباعية الأقطاب', roleType: 'core' },
    { id: 'hs_cond_dsp', x: 0.72, y: 0.62, componentId: 'cond_frequency_generator_dsp', labelEn: 'Multi-Frequency Generator', labelAr: 'مولد الترددات المتناوبة', roleType: 'core' },
    { id: 'hs_cond_burette', x: 0.72, y: 0.32, componentId: 'cond_piston_burette_manifold', labelEn: 'Dosing Burette', labelAr: 'سحاحة الإزاحة الحجمية', roleType: 'core' },
    { id: 'hs_cond_beaker', x: 0.48, y: 0.55, componentId: 'cond_beaker_stand', labelEn: 'Jacketed Titration Vessel', labelAr: 'وعاء المعايرة مزدوج الجدار', roleType: 'core' },
    { id: 'hs_cond_stirrer', x: 0.48, y: 0.28, componentId: 'cond_overhead_stirrer', labelEn: 'Overhead Propeller Stirrer', labelAr: 'محرك التحريك المروحي العلوي', roleType: 'core' },
    { id: 'hs_cond_software', x: 0.72, y: 0.80, componentId: 'cond_data_software', labelEn: 'Regression Firmware', labelAr: 'برمجيات الانحدار الخطي', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Curved Non-Linear Slopes Preventing Clear Intersection Calculation',
      faultNameAr: 'انحناء فروع المنحنى وفشل حساب نقطة تقاطع الانحدار الخطي',
      rootCauseEn: 'Failure to apply the volumetric dilution correction factor (κ_corr), or significant temperature rise during exothermic neutralization.',
      rootCauseAr: 'إهمال تفعيل معامل تصحيح التمدد الحجمي، أو حدوث ارتفاع حراري أثناء تفاعل التعديل بسبب غياب التثبيت الحراري للكأس.',
      analyticalImpactEn: 'Distorted curve geometry; regression lines fail to intersect cleanly, leading to subjective endpoint selection and high assay variance (RSD > 3%).',
      analyticalImpactAr: 'تشوه هندسي في المنحنى، وفشل تقاطع الخطين المستقيمين، مما يؤدي لحساب حجم تكافؤ غير دقيق وتشتت كبير في نتائج التكراريات.',
      correctiveActionEn: 'Activate automated dilution correction [κ * (V0 + V) / V0] in the software, connect the jacketed beaker to a circulating 25.0 °C water bath, and use more concentrated titrant (at least 10x more concentrated than analyte).',
      correctiveActionAr: 'تفعيل خوارزمية تصحيح التخفيف التلقائية في البرنامج، ربط الكأس المزدوج بحمام مائي مضبوط عند 25.0 مئوية، واستخدام كاشف بتركيز أعلى بمقدار 10 إلى 20 ضعفاً من تركيز العينة لتقليل التمدد.',
    },
    {
      faultNameEn: 'Erratic Conductivity Readings & High Signal Noise (> 2% Fluctuations)',
      faultNameAr: 'تذبذب عشوائي في قراءات التوصيلية وضجيج كهربائي حاد (> 2%)',
      rootCauseEn: 'Micro-bubbles of air trapped between platinized platinum rings caused by vigorous stirring, or oil/grease coating the platinum black surface.',
      rootCauseAr: 'احتباس فقاعات هواء مجهرية بين حلقات البلاتين نتيجة التحريك العنيف، أو تلوث سطح أسود البلاتين بغشاء زيتي عازل من العينة.',
      analyticalImpactEn: 'Noisy step-changes in conductance; severe scattering of linear data points preventing accurate mathematical regression.',
      analyticalImpactAr: 'تشتت عشوائي لنقاط المنحنى البياني، مما يخفض معامل التحديد الإحصائي (R² < 0.98) ويجعل حساب نقطة التكافؤ مستحيلاً.',
      correctiveActionEn: 'Reduce propeller stirring speed, reposition the cell at a 15-degree tilt to release trapped air bubbles, and clean the platinum poles by dipping in 1:1 ethanol/ether followed by 2M nitric acid rinse.',
      correctiveActionAr: 'خفض سرعة التحريك المروحي، إمالة الخلية بزاوية 15 درجة لطرد الفقاعات المحتبسة، وتنظيف أقطاب البلاتين بغمرها في خليط إيثانول/إيثر لإزالة الدهون ثم شطفها بحمض الآزوت المخفف والماء المقطر.',
    },
    {
      faultNameEn: 'Cell Constant Deviation (> 5%) During Potassium Chloride Calibration',
      faultNameAr: 'انحراف ثابت الخلية الاسمي (> 5%) أثناء المعايرة بمحاليل KCl القياسية',
      rootCauseEn: 'Flaking, mechanical abrasion, or chemical stripping of the platinized platinum black coating from the measuring poles.',
      rootCauseAr: 'تقشر أو حك ميكانيكي لطبقة أسود البلاتين المسامية عن حلقات البلاتين نتيجة استخدام فرشاة خشنة أو محاليل قاسية.',
      analyticalImpactEn: 'Compendial out-of-spec (OOS) calibration error under USP <645>; titrator locks out and invalidates water conductivity testing.',
      analyticalImpactAr: 'رسالة خطأ دستورية لعدم مطابقة ثابت الخلية لمعايير USP <645>، وإقفال آلي للجهاز يمنع إجراء الفحوصات.',
      correctiveActionEn: 'Re-platinize the electrode in a 3% chloroplatinic acid solution with 0.025% lead acetate by applying reversing DC current (30 mA for 3 minutes), rinse thoroughly, and recalibrate with fresh 0.01D KCl standard.',
      correctiveActionAr: 'إعادة بلتنة وتسويد الأقطاب كهربائياً في محلول حمض كلوروبلاتينيك 3% مع أسيتات الرصاص بتطبيق تيار مستمر متعاكس (30 ميلي أمبير لمدة 3 دقائق)، ثم غسلها جيداً وإعادة المعايرة بمحلول KCl طازج.',
    },
    {
      faultNameEn: 'Blunted Rounded Intersection Point in Weak Acid / Weak Base Titrations',
      faultNameAr: 'استدارة وانطماس نقطة التقاطع في معايرات الأحماض والأسس الضعيفة جداً',
      rootCauseEn: 'Extensive hydrolytic dissociation equilibrium around the equivalence point (e.g., titrating boric acid with sodium hydroxide without complexing polyols).',
      rootCauseAr: 'حدوث تفكك وحلمهة واسعة حول نقطة التكافؤ (مثل معايرة حمض البوريك الضعيف جداً دون إضافة بوليول معقد مثل المانيتول أو الغليسيرول).',
      analyticalImpactEn: 'Absence of sharp V-intersection; curvature extends over 1–2 mL, making graphical determination highly uncertain and operator-dependent.',
      analyticalImpactAr: 'غياب زاوية الانكسار الحادة واتساع منطقة الانحناء لمسافة 1-2 مل، مما يفقد المعايرة دقتها التحليلية ويزيد من الخطأ البشري.',
      correctiveActionEn: 'Add auxiliary complexing agents (e.g., 5 to 10 g of neutral D-Mannitol per USP for boric acid assay) to form a strong chelate acid with a sharp dissociation step, and extrapolate the linear data points far from the rounded center.',
      correctiveActionAr: 'إضافة عوامل معقدة مساعدة (مثل إضافة 5-10 غرام من المانيتول المحايد D-Mannitol وفق دستور الأدوية لتحويل حمض البوريك إلى معقد حامضي قوي)، واستقراء النقاط البعيدة عن منطقة الانحناء رياضياً.',
    },
    {
      faultNameEn: 'Electrode Polarization Failure at High Conductivity (> 50 mS/cm)',
      faultNameAr: 'انهيار الاستجابة وظهور استقطاب كهربائي عند التوصيليات العالية (> 50 mS/cm)',
      rootCauseEn: 'Using a fixed low AC excitation frequency (e.g., 100 Hz), which fails to overcome capacitive reactance in high-salinity titration media.',
      rootCauseAr: 'العمل بتردد إثارة متناوب منخفض وثابت (100 هرتز)، مما يعجز عن التغلب على الممانعة السعوية في المحاليل عالية الملوحة.',
      analyticalImpactEn: 'Underestimated conductivity values at high titrant additions, flattening the second linear branch and producing false late endpoints.',
      analyticalImpactAr: 'قراءات توصيلية منخفضة كاذبة مع تقدم المعايرة، مما يسطح الفرع الثاني للمنحنى ويزحف بنقطة التكافؤ نحو قيم خاطئة مرتفعة.',
      correctiveActionEn: 'Switch the excitation frequency generator to 10 kHz or 100 kHz (or enable Auto-Frequency DSP mode in instrument settings), ensuring pure ohmic conductance measurement.',
      correctiveActionAr: 'رفع تردد الإثارة المتناوب يدوياً إلى 10 أو 100 كيلوهرتز أو تفعيل نمط التردد التكيفي التلقائي (Auto-Frequency DSP) من شاشة الجهاز لضمان قياس أومي نقي.',
    },
  ],
};

/**
 * ============================================================================
 * 5. KARL FISCHER THERMAL EVAPORATION OVEN SAMPLE PROCESSOR
 * ============================================================================
 * Standard Pharmacopeial Reference:
 * - USP <921> Water Determination Method I (Thermal Extraction & Gas Carrier Method)
 * - Ph. Eur. 2.5.12 (Semi-micro determination of water - Oven Method)
 * - ISO 760 (Determination of water - Karl Fischer method)
 * - ASTM D6304 (Standard Test Method for Water in Petroleum Products by Karl Fischer Oven)
 */
export const GENERIC_KF_OVEN_DATA: Instrument = {
  id: 'generic_kf_oven',
  nameEn: 'Karl Fischer Thermal Evaporation Oven Sample Processor',
  nameAr: 'فرن تبخير عينات كارل فيشر الحراري (Karl Fischer Oven Processor)',
  techniqueEn: 'Thermal Moisture Extraction & Inert Gas Carrier Transfer per USP <921>',
  techniqueAr: 'الاستخلاص والتبخير الحراري الدستوري للرطوبة ونقلها بالغاز الخامل وفق USP <921>',
  taglineEn: 'Automated 50 °C to 300 °C Bound-Water Extraction for Insoluble Solids, Lyophilized APIs & Oils',
  taglineAr: 'استخلاص حراري لماء التبلور من 50 إلى 300 مئوية للمواد الخام الصلبة والمجففة بالتجميد والزيوت',
  descriptionEn:
    'The Karl Fischer Thermal Evaporation Oven Sample Processor is the compendial solution mandated by USP <921> and Ph. Eur. 2.5.12 for matrixes that cannot be injected directly into the Karl Fischer titration cell. Samples such as insoluble active pharmaceutical ingredients (APIs), lyophilized peptide powders, plastics, polymeric excipients, viscous lubricants, and substances that undergo parasitic side reactions with Karl Fischer reagents (e.g. aldehydes, ketones, oxidizing agents) are hermetically sealed into dedicated glass headspace vials. The robotic processor heats each vial in a precision ceramic heating block (50 °C to 300 °C), releasing adsorbed and crystalline hydrate moisture into an ultra-pure, dried nitrogen or air carrier gas stream. A heated transfer line delivers the evaporated water vapor quantitatively into the Karl Fischer titration cell (volumetric or coulometric) for stoichiometry determination, preventing cell contamination and eliminating toxic waste.',
  descriptionAr:
    'فرن تبخير عينات كارل فيشر الحراري هو المنظومة الدستورية المعتمدة وفق USP <921> و EP 2.5.12 لفحص العينات التي يستحيل حقنها مباشرة داخل خلية المعايرة السائلة. تشمل هذه العينات: المواد الفعالة الدوائية الصلبة غير القابلة للذوبان في الميثانول، مساحيق الببتيدات المجففة بالتجميد، السواغات البوليمرية، اللدائن البلاستيكية، الشحوم والزيوت اللزجة، والمواد التي تسبب تفاعلات جانبية طفيلية تفسد الكواشف (مثل الألدهيدات والكيتونات والمواد المؤكسدة). يتم وزن العينة وإغلاقها بإحكام في فيالات زجاجية خاصة بغطاء ألمنيوم وحاجز PTFE/سيليكون، ثم ينقلها الذراع الآلي إلى حجرة تسخين خزفية عالية الدقة (من 50 إلى 300 مئوية) لتبخير ماء السطح وماء التبلور المحبوس ونقله بتيار مستمر من غاز النيتروجين فائق النقاوة والمجفف عبر خط نقل مسخن يمنع التكثف، ليصب مباشرة في خلية كارل فيشر (الحجمية أو الكولومترية) لحساب كمية الماء بدقة دون تلويث المذيب أو فتح الخلية.',
  workflowStepsEn: [
    'Hermetic Vial Crimp Sealing: Solid or liquid sample is weighed into dry glass vial and sealed with PTFE/silicone septum and aluminum crimp cap',
    'Carrier Gas Purification: High-purity Nitrogen (> 99.999%) passes through a dual-tube molecular sieve drying column to achieve residual moisture < 1 ppm',
    'Flow Rate & Thermal Equilibration: Digital Mass Flow Controller regulates gas flow (e.g. 50 mL/min) while the oven heats to validated extraction temperature (e.g. 150.0 °C)',
    'Robotic Vial Loading & Needle Piercing: Automated arm transfers vial into oven block; dual-lumen heated needle pierces septum, initiating gas flow through the sample headspace',
    'Heated Transfer Line Conveyance: Dry carrier gas sweeps vaporized moisture through an inert Silcosteel transfer line maintained at 120 °C to prevent condensation',
    'Titration & Blank Subtraction: Volumetric or coulometric KF cell titrates incoming moisture until background drift baseline is restored; software subtracts empty vial blank',
  ],
  workflowStepsAr: [
    'وزن وإحكام إغلاق الفيالات: وزن العينة الصلبة أو الزيتية داخل فيال زجاجي جاف وكبسه بإحكام بغطاء ألمنيوم وحاجز تيفلون/سيليكون لمنع تسرب الرطوبة الجوية',
    'تنقية وتجفيف الغاز الحامل: تمرير غاز النيتروجين عالي النقاوة (99.999%) عبر أسطوانات تجفيف بالمنخل الجزيئي لخفض رطوبة الغاز إلى أقل من 1 ppm',
    'ضبط معدل التدفق والحرارة: منظم التدفق الكتلي الرقمي (MFC) يضبط تدفق الغاز بدقة (50 مل/دقيقة) أثناء تسخين الفرن إلى حرارة الاستخلاص المعتمدة (مثلاً 150 مئوية)',
    'التحميل الآلي ووخز الإبرة المزدوجة: ينقل الذراع الآلي الفيال إلى قلب الفرن، وتخترق إبرة مزدوجة القنوات مسخنة الحاجز المطاطي ليمر الغاز الجاف فوق العينة ويبخر الماء',
    'النقل الحراري المانع للتكثف: يجرف الغاز الحامل بخار الماء عبر خط نقل معدني معالج معزول ومسخن عند 120 مئوية لضمان عدم تكثف أي قطرة ماء في الطريق إلى الخلية',
    'المعايرة وخصم الشاهد: تستقبل خلية كارل فيشر البخار وتعايره فورياً حتى عودة الانجراف لخط الأساس الطبيعي، ويقوم البرنامج بخصم رطوبة الفيال الشاهد الفارغ تلقائياً',
  ],
  components: [
    {
      id: 'kfo_ceramic_heating_block',
      nameEn: 'Precision Ceramic Resistance Heating Oven Block (50 °C to 300 °C)',
      nameAr: 'حجرة التسخين الخزفية المعزولة عالية الدقة (50 إلى 300 مئوية)',
      subtitleEn: 'Circumferential resistance heater ensuring uniform 360° vial temperature distribution',
      subtitleAr: 'سخان خزفي أسطواني يضمن توزيعاً حرارياً متجانساً بزاوية 360 درجة حول الفيال',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'The thermal extraction furnace of the oven processor. Engineered from a high thermal-mass aluminum/bronze alloy surrounded by ceramic fiber insulation. Driven by dual PID microprocessor controllers and a calibrated PT1000 RTD sensor, it delivers temperature stability within ± 0.5 °C from 50 °C up to 300 °C without cold spots.',
      descriptionAr:
        'حجرة الفرن الحرارية المسؤولة عن تبخير ماء العينات. مصنعة من سبيكة معدنية عالية السعة الحرارية محاطة بطبقات عزل حراري من ألياف السيراميك. يقودها معالج رقمي مزدوج (Dual PID) ومسبار بلاتيني PT1000 معاير، مما يضمن ثباتاً حرارياً فائق الدقة بهامش ± 0.5 مئوية عبر مجال من 50 إلى 300 مئوية دون أي تدرج أو بؤر باردة قد تؤخر تبخر الماء.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Thermal Gradient Uniformity & Hydrate Release',
          titleAr: 'التجانس الحراري وتحرير ماء التبلور المحبوس',
          contentEn:
            'Different forms of water release at specific thermal thresholds: surface adsorbed moisture evaporates at 60–105 °C, while crystalline lattice hydrate water (e.g. ampicillin trihydrate, magnesium stearate) requires 130–180 °C. The precise oven control allows stepped temperature profiles (temperature ramping) to differentiate free vs bound water.',
          contentAr:
            'تتحرر أشكال الماء عند عتبات حرارية مميزة: تتبخر رطوبة السطح الفيزيائية بين 60 و 105 مئوية، بينما يحتاج ماء التبلور الكيميائي المرتبط في الشبكة البلورية (مثل أمبيسيلين ثلاثي الهيدرات وستيرات المغنيزيوم) إلى حرارة بين 130 و 180 مئوية. يتيح الفرن الدقيق برمجة تدرج حراري لفصل رطوبة السطح عن ماء التبلور.',
        },
        {
          id: 'materials',
          titleEn: 'Aerospace Ceramic Insulation & Anodized Heat Sink',
          titleAr: 'العزل الخزفي الفضائي والمبدد الحراري المؤكسد',
          contentEn:
            'Furnace core: High-purity Alumina-Silica ceramic refractory sleeve with embedded Kanthal heating wire. Exterior housing: Anodized aluminum isolated from the chassis, maintaining touch temperature below 40 °C even when operating at 300 °C.',
          contentAr:
            'قلب الفرن: بطانة خزفية حرارية من سيليكات الألمنيوم مدمج بها أسلاك تسخين كانثال (Kanthal) طويلة العمر. الغلاف الخارجي: ألمنيوم مؤكسد معزول حرارياً يحافظ على برودة الهيكل الخارجي (أقل من 40 مئوية باللمس) حتى عند تشغيل الفرن عند أقصى طاقة 300 مئوية.',
        },
      ],
      specifications: [
        { keyEn: 'Temperature Range', keyAr: 'مجال درجات الحرارة', valueEn: '50 °C to 300 °C (digital display)', valueAr: '50 إلى 300 مئوية مع شاشة رقمية' },
        { keyEn: 'Temperature Accuracy', keyAr: 'دقة وتجانس الحرارة', valueEn: '± 0.5 °C at 150 °C steady-state', valueAr: '± 0.5 مئوية عند ثبات 150 مئوية' },
        { keyEn: 'Heating Ramp Rate', keyAr: 'معدل سرعة التسخين', valueEn: 'Up to 30 °C/min fast ramp', valueAr: 'حتى 30 مئوية/دقيقة تسخين سريع' },
        { keyEn: 'Cooling Time', keyAr: 'زمن التبريد التوربيني', valueEn: 'Integrated fan: 300 °C to 50 °C in < 15 min', valueAr: 'تبريد مروحي سريع من 300 إلى 50 مئوية في أقل من 15 دقيقة' },
      ],
    },
    {
      id: 'kfo_double_needle_manifold',
      nameEn: 'Heated Dual-Lumen Stainless Steel Piercing Needle Manifold',
      nameAr: 'منظومة الإبرة المزدوجة المسخنة لوخز وتدفق الغاز (Dual-Lumen Needle)',
      subtitleEn: 'Concentric inlet/exhaust cannula preventing cold condensation zones',
      subtitleAr: 'إبرة متحدة المركز لقناة دخول الغاز الجاف وخروج بخار الماء المحمل',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'The pneumatic sampling interface. Features a concentric dual-lumen needle made from electropolished 316L stainless steel with a heated jacket (120 °C). The longer central tube delivers dry carrier gas directly to the bottom of the vial, sweeping moisture upward through the outer annular lumen directly into the transfer line with zero dead volume.',
      descriptionAr:
        'واجهة نقل البخار الهوائية الدقيقة. تتكون من إبرة مزدوجة القنوات متحدة المركز مصنعة من الفولاذ المقاوم للصدأ 316L المصقول كهربائياً ومحاطة بغلاف تسخين مدمج (120 مئوية). توصل القناة المركزية الطويلة غاز النيتروجين الجاف مباشرة إلى قاع الفيال، ليجرف بخار الماء المتصاعد عبر القناة الخارجية المحيطة نحو خط النقل دون أي مساحة ميتة ودون أي تكثف.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Dual-Lumen Fluidics & Condensation Prevention',
          titleAr: 'هيدروديناميكية القناة المزدوجة ومنع التكثف البارد',
          contentEn:
            'If the piercing needle is unheated, evaporated moisture immediately condenses into microscopic liquid droplets on the cold metallic surface, causing severe analytical loss and tailing titration curves. The integrated needle heater maintains 120 °C along the entire cannula length.',
          contentAr:
            'إذا كانت إبرة الوخز غير مسخنة، يتكثف بخار الماء الساخن فوراً إلى قطرات مائية دقيقة على السطح المعدني البارد، مما يسبب فقداناً كبيراً في النتيجة وتذيلاً طويلاً في منحنى المعايرة. يحافظ سخان الإبرة على حرارة 120 مئوية على كامل طول الإبرة لمنع أي تكثف نهائياً.',
        },
        {
          id: 'materials',
          titleEn: 'Passivated 316L Stainless Steel & SilcoNert Treatment',
          titleAr: 'فولاذ مقاوم للصدأ 316L المعالج بتقنية SilcoNert الخاملة',
          contentEn:
            'Needle: Medical-grade AISI 316L stainless steel passivated with an amorphous silicon (SilcoNert) nano-coating, preventing chemical adsorption of polar water molecules and resisting corrosive sample decomposition gases (such as HCl or SO2).',
          contentAr:
            'الإبرة: فولاذ مقاوم للصدأ طبي AISI 316L معالج بطبقة نانوية من السيليكون غير المتبلور (SilcoNert) التي تمنع امتصاص جزيئات الماء القطبية على المعدن وتوفر مقاومة مطلقة للأبخرة والغازات التفككية الناتجة عن تسخين العينات (مثل حمض كلور الماء).',
        },
      ],
      specifications: [
        { keyEn: 'Cannula Configuration', keyAr: 'بنية الإبرة', valueEn: 'Concentric Dual-Lumen (coaxial)', valueAr: 'قناة مزدوجة متحدة المركز (Coaxial)' },
        { keyEn: 'Needle Temperature', keyAr: 'حرارة تسخين الإبرة', valueEn: 'Regulated at 120 °C to 140 °C', valueAr: 'مضبوطة عند 120 إلى 140 مئوية' },
        { keyEn: 'Material', keyAr: 'المادة الهندسية', valueEn: 'Electropolished 316L SS + SilcoNert coating', valueAr: 'فولاذ مقاوم للصدأ 316L مصقول + طلاء SilcoNert' },
        { keyEn: 'Pneumatic Actuation', keyAr: 'آلية الحركة', valueEn: 'Precision motorized stepper vertical drive', valueAr: 'محرك خطوي ميكانيكي دقيق للحركة الرأسية' },
      ],
    },
    {
      id: 'kfo_carrier_gas_mfc',
      nameEn: 'Digital Mass Flow Controller & Dual-Stage Gas Purifier',
      nameAr: 'منظم التدفق الكتلي الرقمي (MFC) ووحدة تنقية وتجفيف الغاز الحامل',
      subtitleEn: 'Digital gas regulation (10 to 200 mL/min) with sub-ppm molecular sieve drying column',
      subtitleAr: 'تحكم رقمي بالتدفق (10 إلى 200 مل/دقيقة) مع أعمدة تجفيف بالمنخل الجزيئي',
      roleType: 'core',
      visualKey: 'carrier_gas',
      descriptionEn:
        'The gas delivery and purification engine. It couples a closed digital Thermal Mass Flow Controller (MFC) that regulates carrier gas flow (typically 40 to 80 mL/min) independent of ambient temperature or bottle pressure fluctuations. Upstream, a high-capacity dual-tube Zeolite 3A / 4A molecular sieve drying column scrubs incoming gas down to < 1 µg H2O/L (< 1 ppm moisture).',
      descriptionAr:
        'منظومة تنقية وضبط تدفق الغاز الحامل. تجمع بين منظم تدفق كتلي حراري رقمي (MFC) يضبط تدفق الغاز بدقة متناهية (40 إلى 80 مل/دقيقة) بمعزل عن تغيرات الضغط أو حرارة الغرفة، وأسطوانتي تجفيف عملاقتين بحبيبات المنخل الجزيئي الزيوليتي (Zeolite 3A/4A) تنقي الغاز الداخل وتخفض رطوبته إلى ما دون 1 ميكروغرام ماء/لتر (أقل من 1 ppm).',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Thermal Mass Flow Metrology & Flow Optimization',
          titleAr: 'مترولوجيا التدفق الكتلي الحراري والسرعة المثلى للنقل',
          contentEn:
            'Carrier flow rate is critical: too slow (< 20 mL/min) causes moisture diffusion delay and broadened peak shapes; too fast (> 150 mL/min) causes solvent evaporation and splashing in the titration cell. The digital MFC maintains calibrated 50.0 ± 0.5 mL/min delivery.',
          contentAr:
            'معدل تدفق الغاز عامل حاسم: التدفق البطيء جداً (< 20 مل/دقيقة) يؤدي لتأخر وصول الرطوبة وتسطح قمة المعايرة، بينما التدفق السريع جداً (> 150 مل/دقيقة) يسبب تطاير الميثانول داخل خلية المعايرة. يحافظ المنظم الكتلي على تدفق مثالي وثابت عند 50.0 ± 0.5 مل/دقيقة.',
        },
      ],
      specifications: [
        { keyEn: 'Flow Rate Range', keyAr: 'مجال تدفق الغاز', valueEn: '10 to 250 mL/min digital regulation', valueAr: '10 إلى 250 مل/دقيقة مع تحكم رقمي' },
        { keyEn: 'Flow Accuracy', keyAr: 'صحة تدفق الغاز', valueEn: '± 1% of setpoint', valueAr: '± 1% من القيمة المضبوطة' },
        { keyEn: 'Carrier Compatibility', keyAr: 'الغازات المتوافقة', valueEn: 'High-purity Nitrogen (N2), Dry Air, Argon', valueAr: 'نيتروجين نقي (N2)، هواء جاف، أو آرغون' },
        { keyEn: 'Output Moisture Level', keyAr: 'مستوى رطوبة الغاز الخارج', valueEn: '< 1 ppm H2O (< 1 µg/L background drift)', valueAr: 'أقل من 1 ppm ماء (انجراف خلفي أقل من 1 ميكروغرام/لتر)' },
      ],
    },
    {
      id: 'kfo_heated_transfer_line',
      nameEn: 'Flexible Heated Vapor Transfer Line with Silcosteel Inner Conduit',
      nameAr: 'خط النقل الحراري المرن المسخن مع أنبوب داخلي معالج بالسيليكون (Silcosteel)',
      subtitleEn: 'Zero-cold-spot flexible conduit maintained at 120 °C connecting oven to KF cell',
      subtitleAr: 'أنبوب مرن مسخن ومعزول عند 120 مئوية خالي من البؤر الباردة يصل الفرن بخلية المعايرة',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'The pneumatic transfer bridge delivering vaporized moisture from the oven manifold directly into the titration cell. Constructed from a deactivated, ultra-flexible Silcosteel (sulfinert-treated stainless steel) capillary wrapped with high-density heating elements and thermal insulation. Maintained at 120 °C, it ensures 100% moisture recovery without water droplet clinging.',
      descriptionAr:
        'جسر النقل الهوائي الذي ينقل بخار الماء المتصاعد من الفرن مباشرة إلى خلية المعايرة. مصنوع من أنبوب شعري مرن من الفولاذ المقاوم للصدأ المعالج حرارياً بتقنية السيلكون الخامل (Silcosteel) محاط بملفات تسخين كهربائية دقيقة وعوازل حرارية تحافظ على حرارته عند 120 مئوية على مدار الساعة، مما يضمن استعادة كمية للرطوبة بنسبة 100% دون أي تكثف أو التصاق للجزيئات.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Silcosteel Deactivation & Adsorption Immunity',
          titleAr: 'المعالجة بالسيليكون الخامل ومقاومة الامتصاص السطحي',
          contentEn:
            'Standard stainless steel tubing exhibits metallic active hydroxyl sites that temporarily adsorb moisture molecules, leading to peak tailing. The chemical vapor deposition (CVD) Silcosteel layer creates an amorphous glass-like barrier that provides zero water adsorption.',
          contentAr:
            'تمتلك أنابيب الفولاذ العادية مواقع هيدروكسيل سطحية نشطة تمتص جزيئات الماء مؤقتاً مما يسبب تذيلاً في قمة المعايرة. توفر طبقة السيليكون الخاملة (Silcosteel) المطبقة بالترسيب الكيميائي البخاري حاجزاً زجاجياً أملس يمنع أي امتصاص سطحي لبخار الماء نهائياً.',
        },
      ],
      specifications: [
        { keyEn: 'Operating Temperature', keyAr: 'حرارة تشغيل خط النقل', valueEn: 'Independently regulated at 110 °C to 140 °C', valueAr: 'مضبوطة بشكل مستقل عند 110 إلى 140 مئوية' },
        { keyEn: 'Internal Diameter', keyAr: 'القطر الداخلي للأنبوب', valueEn: '1.0 mm ID (sub-microliter transit dead volume)', valueAr: '1.0 مم (أدنى حجم ميت لنقل البخار)' },
        { keyEn: 'Length', keyAr: 'طول خط النقل', valueEn: '80 cm flexible silicone-jacketed line', valueAr: '80 سم أنبوب مرن مغلف بالسيليكون العازل' },
        { keyEn: 'Recovery Rate', keyAr: 'نسبة استعادة الرطوبة', valueEn: '99.5% to 100.5% quantitative recovery', valueAr: '99.5% إلى 100.5% استعادة كمية تامة' },
      ],
    },
    {
      id: 'kfo_robotic_autosampler_carousel',
      nameEn: 'Robotic 36-Position Autosampler Carousel & Cold Gripper Mechanism',
      nameAr: 'قرص تدوير العينات الآلي بـ 36 موضعاً مع ملقط النقل الميكانيكي البارد',
      subtitleEn: 'High-throughput automated batch sample feeder with optical barcode vial reader',
      subtitleAr: 'وحدة تغذية آلية تفحص حتى 36 عينة على التوالي مع قارئ باركود رقمي للفيالات',
      roleType: 'optional_config',
      visualKey: 'autosampler',
      descriptionEn:
        'The high-throughput automation module. Features a motorized rotating carousel holding up to 36 standard 10 mL or 20 mL crimp headspace vials. A pneumatic robotic gripper arm picks vials from the ambient carousel, places them into the heating chamber, and returns them to a dedicated cold rack upon extraction completion, enabling unmonitored overnight batch runs.',
      descriptionAr:
        'وحدة الأتمتة والتشغيل عالي الإنتاجية. تتكون من قرص دائري آلي يستوعب حتى 36 فيالاً زجاجياً قياسياً بسعة 10 أو 20 مل. يقوم ذراع ميكانيكي ملقطي بالتقاط الفيال ونقله إلى داخل الفرن لبدء التبخير، ثم إعادته إلى رف التبريد بعد انتهاء الفحص ونقل الفيال التالي تلقائياً، مما يتيح تشغيل دفعات كاملة على مدار الليل دون أي مراقبة يدوية.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Cold Gripper Architecture & Operator Thermal Safety',
          titleAr: 'هندسة الملقط البارد وحماية المشغل من الحروق الحرارية',
          contentEn:
            'Vials emerge from the furnace at up to 300 °C. The robotic gripper incorporates heat-insulating PEEK claws and an optical infrared sensor that monitors vial surface temperature, preventing technician burns and eliminating laboratory safety incidents.',
          contentAr:
            'تخرج الفيالات من الفرن بحرارة تصل إلى 300 مئوية. يحتوي الملقط الآلي على مخالب عازلة من بوليمر PEEK وحساس حراري بالأشعة تحت الحمراء يراقب برودة الفيال، مما يمنع تعرض فني المختبر لأي حروق ويحقق أقصى معايير السلامة المهنية.',
        },
      ],
      specifications: [
        { keyEn: 'Carousel Capacity', keyAr: 'سعة القرص الآلي', valueEn: '36 standard headspace vials (10 mL / 20 mL)', valueAr: '36 فيالاً معيارياً بسعة 10 مل أو 20 مل' },
        { keyEn: 'Gripper Type', keyAr: 'نوع الملقط الآلي', valueEn: 'Pneumatic / Stepper motor with PEEK thermal claws', valueAr: 'ملقط بمحرك خطوي ومخالب عازلة من PEEK' },
        { keyEn: 'Cycle Time', keyAr: 'زمن نقل الفيال', valueEn: '< 15 seconds vial transfer time', valueAr: 'أقل من 15 ثانية لنقل وتبديل الفيال' },
        { keyEn: 'Barcode Integration', keyAr: 'نظام قراءة الباركود', valueEn: 'Optional integrated 2D DataMatrix scanner', valueAr: 'قارئ باركود رقمي 2D اختياري لربط العينات' },
      ],
    },
    {
      id: 'kfo_firmware_blank_compensation',
      nameEn: 'Thermal Desorption Software with Dynamic Vial Blank Subtraction',
      nameAr: 'برمجيات التفريغ الحراري مع الطرح الآلي لشاهد الفيال الفارغ (Blank Subtraction)',
      subtitleEn: 'Digital algorithm calculating net water mass with drift compensation and curve replay',
      subtitleAr: 'خوارزمية رقمية تطرح رطوبة هواء الفيال آلياً وتعوض الانجراف مع إعادة رسم المنحنى',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The firmware analysis controller. Even dry sealed vials contain a minute quantity of atmospheric water vapor inside their 10 mL headspace (~20–40 µg H2O). The software automatically runs empty vial blanks, establishing a baseline blank value, which is subtracted from sample titration curves to yield true, net compendial water content under 21 CFR Part 11.',
      descriptionAr:
        'الوحدة البرمجية للتحكم بالفرن والتحليل الحسابي. حتى الفيالات الجافة والمغلقة بإحكام تحتوي بداخلها على كمية ضئيلة من رطوبة الهواء المحتبسة (~20 إلى 40 ميكروغرام ماء). يقوم البرنامج بإجراء فحص آلي لفيال شاهد فارغ لتحديد قيمة الشاهد الدقيقة، ثم يطرحها تلقائياً من نتيجة فحص العينة ليعطي المحتوى المائي الصافي الحقيقي المطابق لمعايير دساتير الأدوية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Vial Headspace Blank Physics & Correction',
          titleAr: 'فيزياء شاهد رطوبة الفيال الفارغ وطريقة التعويض الدستوري',
          contentEn:
            'At 50% relative humidity and 22 °C, 10 mL of air contains approximately 9.7 µg of water vapor. By crimping identical empty vials alongside the sample batch and titrating them under identical thermal ramps, systematic ambient air bias is eliminated completely.',
          contentAr:
            'عند رطوبة نسبية 50% وحرارة 22 مئوية، يحتوي كل 10 مل من الهواء على نحو 9.7 ميكروغرام من بخار الماء. بكبس فيالات شاهدة فارغة متطابقة وتحليلها تحت نفس ظروف التسخين، يضمن البرنامج إلغاء خطأ الرطوبة الجوية تماماً من حسابات العينات الدوائية.',
        },
      ],
      specifications: [
        { keyEn: 'Calculation Modes', keyAr: 'أنماط الحساب الرياضي', valueEn: '% w/w, ppm, µg water, net hydrate stoichiometry', valueAr: 'نسبة مئوية، ppm، ميكروغرام ماء، وتكافؤ التبلور' },
        { keyEn: 'Blank Handling', keyAr: 'معالجة قيمة الشاهد', valueEn: 'Automated statistical multi-blank averaging', valueAr: 'متوسط إحصائي آلي لتكرارات الشاهد الفارغ' },
        { keyEn: 'Audit Trail', keyAr: 'سجل التدقيق الإلكتروني', valueEn: 'Full 21 CFR Part 11 electronic signature & logging', valueAr: 'توقيع وتوثيق إلكتروني كامل مطابق لـ 21 CFR Part 11' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_kfo_furnace', x: 0.45, y: 0.44, componentId: 'kfo_ceramic_heating_block', labelEn: 'Heating Block', labelAr: 'حجرة التسخين الخزفية', roleType: 'core' },
    { id: 'hs_kfo_needle', x: 0.45, y: 0.28, componentId: 'kfo_double_needle_manifold', labelEn: 'Dual-Lumen Needle', labelAr: 'الإبرة المزدوجة المسخنة', roleType: 'core' },
    { id: 'hs_kfo_mfc', x: 0.25, y: 0.55, componentId: 'kfo_carrier_gas_mfc', labelEn: 'Gas Flow Controller (MFC)', labelAr: 'منظم تدفق الغاز الكتلي', roleType: 'core' },
    { id: 'hs_kfo_line', x: 0.65, y: 0.35, componentId: 'kfo_heated_transfer_line', labelEn: 'Heated Transfer Line', labelAr: 'خط النقل الحراري المسخن', roleType: 'core' },
    { id: 'hs_kfo_carousel', x: 0.75, y: 0.58, componentId: 'kfo_robotic_autosampler_carousel', labelEn: 'Robotic Carousel', labelAr: 'قرص العينات الآلي', roleType: 'optional_config' },
    { id: 'hs_kfo_firmware', x: 0.45, y: 0.75, componentId: 'kfo_firmware_blank_compensation', labelEn: 'Control Software', labelAr: 'برمجيات التحكم والحساب', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Incomplete Moisture Recovery / Broad Tailing Titration Peak',
      faultNameAr: 'استعادة غير كاملة للرطوبة وتذيل عريض طويل في قمة المعايرة',
      rootCauseEn: 'Heated transfer line temperature set too low (< 100 °C) or cold spots along the needle fitting, causing water vapor re-condensation inside the conduit.',
      rootCauseAr: 'انخفاض حرارة خط النقل الحراري (< 100 مئوية) أو وجود بؤرة باردة عند مخرج إبرة الوخز، مما يسبب إعادة تكثف بخار الماء إلى قطرات سائلة داخل الأنبوب.',
      analyticalImpactEn: 'Drastic underestimation of water content; prolonged titration times (> 20 minutes per sample); delayed baseline return and poor recovery (< 85%).',
      analyticalImpactAr: 'نقص كبير في نتيجة الرطوبة المحسوبة، امتداد زمن فحص العينة لأكثر من 20 دقيقة، وتراجع نسبة الاستعادة لأقل من 85%.',
      correctiveActionEn: 'Increase heated transfer line temperature to 120–130 °C, check heating element continuity, verify carrier gas flow rate at 50 mL/min, and perform a water standard recovery check with pure sodium tartrate dihydrate.',
      correctiveActionAr: 'رفع حرارة خط النقل إلى 120-130 مئوية، فحص سلامة التوصيلات الحرارية لملفات التسخين، ضبط تدفق الغاز عند 50 مل/دقيقة، والتحقق من الاستعادة بمعايرة معيار طرطرات الصوديوم ثنائية الهيدرات.',
    },
    {
      faultNameEn: 'Carrier Gas Baseline Drift Unstable / Fails to Stabilize (< 15 µg/min)',
      faultNameAr: 'عدم استقرار الانجراف الخلفي للغاز الحامل وفشل ثباته تحت 15 µg/min',
      rootCauseEn: 'Exhausted molecular sieve drying column on the carrier gas inlet, leaky gas tube fittings, or contaminated carrier gas cylinder (low grade N2).',
      rootCauseAr: 'تشبع ونفاد المنخل الجزيئي في أسطوانات تجفيف الغاز الحامل، أو وجود تسريب في وصلات خط الغاز، أو استخدام أسطوانة نيتروجين تجارية غير نقية.',
      analyticalImpactEn: 'Titrator fails the pre-titration readiness check; background moisture constantly enters the cell, blinding trace water quantification (ppm level).',
      analyticalImpactAr: 'فشل الجهاز في إنهاء دورة الاستعداد التمهيدي، وتدفق مستمر للرطوبة إلى الخلية مما يعمي الكاشف عن قياس الآثار المائية الدقيقة.',
      correctiveActionEn: 'Replace the molecular sieve with fresh zeolite beads regenerated at 300 °C, leak-check gas fittings with electronic helium/N2 sniffer, and ensure carrier gas grade is 5.0 (99.999% pure N2).',
      correctiveActionAr: 'استبدال حبيبات المنخل الجزيئي بحبيبات منشطة طازجة مجففة بالفرن، فحص تسريب الغاز بكاشف التسريب، والتأكد من نقاوة أسطوانة النيتروجين بدرجة 5.0 (99.999% نقاوة).',
    },
    {
      faultNameEn: 'Vial Septum Leaking or Overpressurization Blowout in Oven',
      faultNameAr: 'تسريب أو انفجار حاجز الفيال المطاطي داخل حجرة الفرن أثناء التسخين',
      rootCauseEn: 'Exceeding the sample solvent boiling point, crimping with improper crimper pressure, or using non-headspace standard thin septa that rupture under thermal pressure.',
      rootCauseAr: 'تسخين الفيال فوق درجة غليان مذيب العينة، أو عدم ضبط قوة أداة الكبس مما يترك الغطاء مرتخياً، أو استخدام حواجز مطاطية عادية غير مخصصة لتحمل الضغط الحراري.',
      analyticalImpactEn: 'Total loss of vaporized moisture into the laboratory atmosphere; ruined sample analysis; false zero water result; risk of sample decomposition.',
      analyticalImpactAr: 'تسرب بخار الماء بالكامل إلى هواء المختبر، وفقدان العينة، وظهور نتيجة صفرية كاذبة، وخطر انتشار أبخرة العينة داخل حجرة الفرن.',
      correctiveActionEn: 'Use certified 3 mm thick PTFE/Silicone high-pressure headspace septa, calibrate the crimping tool height, ensure sample dry solids do not contain volatile organic solvents, and never exceed 250 °C for volatile matrixes.',
      correctiveActionAr: 'استخدام حواجز تيفلون/سيليكون أصلية معتمدة مخصصة للفيالات الحرارية بسماكة 3 مم، معايرة قوة آلة كبس الأغطية، والتأكد من ملاءمة حرارة الفرن لدرجة تطاير مصفوفة العينة.',
    },
    {
      faultNameEn: 'Thermal Sample Decomposition / Pyrolysis Generating False Water & Tar',
      faultNameAr: 'تفكك وحرق العينة حرارياً (Pyrolysis) وتوليد ماء تفككي زائف ورواسب قطران',
      rootCauseEn: 'Oven temperature set above the thermal decomposition threshold of organic API or sugars (e.g. heating glucose above 130 °C causes caramelization releasing structural water).',
      rootCauseAr: 'ضبط حرارة الفرن فوق درجة التفكك الحراري للمادة الفعالة أو السكريات (مثل تسخين الغلوكوز فوق 130 مئوية مما يسبب كربنتها وتفككها منتجة ماء كيميائياً زائداً).',
      analyticalImpactEn: 'Endless titration with continuous water generation; discoloration of needle and transfer line with sticky brown pyrolysis tar deposits.',
      analyticalImpactAr: 'استمرار المعايرة دون توقف نتيجة تولد ماء وهمي من تفكك المادة العضوية، وتلوث الإبرة وخط النقل برواسب قطران كربوني لزج بني اللون.',
      correctiveActionEn: 'Perform Thermogravimetric Analysis (TGA) or a stepped temperature scan (e.g. 80 °C to 200 °C at 2 °C/min) to determine the exact decomposition onset, set oven temperature 20 °C below decomposition, and clean the transfer line with acetone.',
      correctiveActionAr: 'إجراء مسح حراري متدرج أو فحص بالتحليل الحراري الوزني TGA لمعرفة درجة بدء تفكك المادة، وضبط حرارة الفرن عند 20 مئوية تحت درجة التفكك، وتنظيف خط النقل بالإسيتون.',
    },
    {
      faultNameEn: 'Bore Blockage in Dual-Lumen Piercing Needle from Septum Coring',
      faultNameAr: 'انسداد مجرى إبرة الوخز المزدوجة بقطعة من السيليكون المقتطع (Coring)',
      rootCauseEn: 'Using blunt or deformed piercing needles that cut out a cylindrical plug from the silicone septum during penetration instead of cleanly puncturing.',
      rootCauseAr: 'استخدام إبرة وخز غير حادة أو ذات رأس مشوه تقوم بقطع ونزع قطعة دائرية من السيليكون عند اختراق الحاجز واحتجازها داخل مجرى الإبرة.',
      analyticalImpactEn: 'Gas flow stops completely; MFC indicates high-pressure limit alarm; zero moisture reaches the titration cell.',
      analyticalImpactAr: 'توقف تدفق الغاز الحامل بالكامل، انطلاق إنذار الضغط المرتفع في منظم التدفق MFC، وعدم وصول أي بخار إلى خلية المعايرة.',
      correctiveActionEn: 'Clear the needle bore using a fine stainless steel stylet wire, replace dull needles with sharp non-coring beveled cannula tips, and use pre-slit or soft center septa.',
      correctiveActionAr: 'تسليك مجرى الإبرة بسلك تنظيف معدني رفيع (Stylet)، استبدال الإبر التالفة بإبر حادة غير مقتطعة (Non-coring Tips)، واستخدام حواجز سيليكونية مسبقة الشق أو ذات مركز مرن.',
    },
  ],
};

/**
 * ============================================================================
 * 6. AUTOMATED PHOTOMETRIC TITRATION STATION & COLORIMETRIC SENSOR
 * ============================================================================
 * Standard Pharmacopeial Reference:
 * - USP <541> Titrimetry (Photometric End-point Detection)
 * - Ph. Eur. 2.2.20 (Potentiometric & Photometric Titration)
 * - DIN 38405 (Photometric Determination of Anions & Metals)
 * - ASTM D974 (Acid and Base Number by Color-Indicator Titration)
 */
export const GENERIC_PHOTOMETRIC_TITRATOR_DATA: Instrument = {
  id: 'generic_photometric_titrator',
  nameEn: 'Automated Photometric Titration Station & Colorimetric Sensor (DP5 Phototrode)',
  nameAr: 'محطة المعايرة اللونية البصرية الآلية والحاقن الآلي (Photometric Titrator)',
  techniqueEn: 'Multi-Wavelength Fiber-Optic Absorbance & Turbidimetric Titrimetry',
  techniqueAr: 'المعايرة البصرية الطيفية للألياف الضوئية وقياس العكارة ونقاط الانقلاب اللوني',
  taglineEn: 'Automated Complexometric, Turbidimetric & Precipitation Assays per USP <541> & EP 2.2.20',
  taglineAr: 'معايرات المعقدات والعكارة والترسيب الآلية بالألياف البصرية وفق USP <541> و EP 2.2.20',
  descriptionEn:
    'The Automated Photometric Titration Station replaces subjective visual human color endpoint detection with high-precision fiber-optic spectrophotometry. Operating under USP <541> and Ph. Eur. 2.2.20, it features an immersible fiber-optic sensor probe (such as the DP5 Phototrode) that transmits calibrated monochromatic light (520 nm, 555 nm, 590 nm, 620 nm, or 660 nm) through the stirred reaction solution. As titrant is added, the sensor monitors real-time changes in optical transmittance (%T) or absorbance (A). It is the compendial standard for automated complexometric EDTA titrations of pharmaceutical metal ions (Calcium, Magnesium, Bismuth, Zinc, Aluminum in antacids and dietary supplements), turbidimetric precipitation titrations of anionic surfactants, chondroitin sulfate assays, and non-aqueous color indicator titrations. Paired with a 24-position robotic autosampler carousel and automatic dynamic dip-rinse stations, it delivers uncompromised throughput, objective repeatability, and 21 CFR Part 11 electronic data integrity.',
  descriptionAr:
    'محطة المعايرة اللونية البصرية الآلية هي البديل الدستوري الرقمي المعتمد الذي يقضي تماماً على أخطاء الملاحظة البصرية البشرية لدرجات الألوان في المعايرات الكلاسيكية. تعمل المنظومة وفق ملحق الكشف الضوئي لنقطة النهاية في USP <541> و EP 2.2.20، وتعتمد على مسبار ألياف ضوئية غاطس عالي الحساسية (مثل مسبار DP5 Phototrode) يرسل حزمة ضوئية أحادية اللون بأطوال موجية محددة بدقة (520، 555، 590، 620، أو 660 نانومتر) عبر محلول التفاعل. ومع تدفق قطرات الكاشف، يرصد المسبار التغير اللحظي في النفاذية الضوئية (%T) والامتصاصية (Absorbance). تعد هذه المنظومة المعيار الذهبي المعتمد لمعايرات المعقدات الدوائية بالـ EDTA (لشوارد الكالسيوم، المغنيزيوم، البزموت، والزنك في أدوية الحموضة والمكملات)، ومعايرات العكارة والترسيب لكبريتات الكوندرويتين، والمشتقات السطحية. تزود المحطة بقرص تدوير عينات آلي بـ 24 موضعاً ومحطات غسيل نفاثة تمنع التلوث التبادلي وتحقق نزاهة البيانات الدوائية وفق 21 CFR Part 11.',
  workflowStepsEn: [
    'Phototrode Wavelength Selection & Optical Zeroing: Analytical wavelength (e.g. 520 nm for eriochrome black T, 620 nm for murexide) is set; optical transmittance is zeroed to 100% in blank solvent',
    'Robotic Sample Carousel Positioning: Motorized turntable indexes the designated sample beaker beneath the robotic lift arm',
    'Simultaneous Sensor & Burette Tip Immersion: Motorized arm lowers the phototrode, overhead propeller stirrer, and anti-diffusion dosing tip to precise depth',
    'Spectrophotometric Titration Execution: Piston burette dispenses titrant while the photodiode captures transmission drops, plotting Absorbance vs Volume',
    'Break-Point / Inflection Point Detection: Software calculates the intersection of two linear absorbance branches or the maximum of the derivative d(Abs)/dV',
    'Automated Multi-Stage Dip Rinse: Sensor arm lifts and enters two successive solvent/water wash beakers with high-velocity jet sprays before proceeding to the next sample',
  ],
  workflowStepsAr: [
    'اختيار الطول الموجي وتصفير المسبار البصري: اختيار الطول الموجي الدستوري (مثلاً 520 نانومتر لمشعر الإريوكروم الأسود T، أو 620 نانومتر للميوريكسيد) وضبط النفاذية عند 100% في المذيب الخالي',
    'المحاذاة الآلية لقرص العينات: يدير القرص الآلي الكأس المطلوب إلى أسفل ذراع القياس الروبوتي مباشرة',
    'الإنزال الآلي المتزامن للمستشعرات: ينزل الذراع الآلي مسبار الألياف الضوئية ومحرك التحريك المروحي وفوهة السحاحة إلى عمق محدد بدقة داخل كأس التفاعل',
    'إجراء المعايرة الطيفية الرقمية: تضخ السحاحة الكاشف بينما ترصد مصفوفة الفوتوديود الهبوط في النفاذية الضوئية، وترسم منحنى الامتصاصية مقابل الحجم لحظياً',
    'اقتناص نقطة الانكسار والتكافؤ اللوني: يحسب البرنامج نقطة تقاطع الخطين المستقيمين للامتصاصية أو قمة المشتق الأول بدقة متناهية دون أي تدخل بشري',
    'دورة الغسيل والتطهير التلقائي المزدوجة: يرتفع الذراع وينتقل أوتوماتيكياً إلى كأسي غسيل مزودين بنفاثات مائية لغسل المسبار وتجفيفه قبل الانتقال للعينة التالية',
  ],
  components: [
    {
      id: 'photo_immersible_phototrode',
      nameEn: 'Immersible Fiber-Optic Phototrode Sensor (Quartz Mirror & Sapphire Window)',
      nameAr: 'مسبار الألياف الضوئية الغاطس المعاير (نافذة الياقوت ومرآة الكوارتز)',
      subtitleEn: 'Inert submersible optical probe with 5 mm / 10 mm optical path length',
      subtitleAr: 'مسبار غاطس خامل كيميائياً بمسار ضوئي عياري 5 مم أو 10 مم لمقاومة الأحماض',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The optical eye of the titrator. Encased in a chemical-resistant glass or titanium sheath, it guides monochromatic light from an internal source through optical fiber bundles down to a submerged measuring gap (5 or 10 mm path length). A precision platinum-coated quartz mirror reflects the beam back through the solution into a receiving optical fiber, measuring instantaneous light absorption without electrical liquid contact.',
      descriptionAr:
        'العين البصرية لمطيافية المعايرة. يتكون من ساق زجاجي كيميائي أو تيتانيومي خامل يحتوي على حزمتين من الألياف الضوئية عالية النقاوة. ترسل الحزمة الأولى الضوء أحادي اللون إلى فجوة القياس الغاطسة في المحلول (بطول مسار 5 أو 10 مم)، حيث تعكسه مرآة كوارتز مطلية بالبلاتين ليمر ثانية عبر السائل نحو ألياف الاستقبال، مما يقيس التغير في الامتصاصية الضوئية دون أي تلامس كهربائي مع السائل.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Optical Absorbance & Beer-Lambert Titration Curves',
          titleAr: 'الامتصاصية الضوئية ومنحنيات قانون بير-لامبرت للمعايرة',
          contentEn:
            'According to the Beer-Lambert law: A = ε * b * c. During complexometric titration, as uncomplexed indicator is converted into the metal-indicator chelate, absorbance at the analytical wavelength changes linearly with concentration, producing sharp linear slope breaks at the exact stoichiometric equivalence point.',
          contentAr:
            'وفق قانون بير-لامبرت: A = ε * b * c. أثناء معايرة المعقدات، يتحول المشعر اللوني الحر إلى معقد مخلبي مع المعدن، فتتغير الامتصاصية الضوئية خطياً مع تركيز المشعر، مما ينتج كسرين مستقيمين يلتقيان في زاوية حادة تمثل نقطة التكافؤ التام دون أي التباس بصري.',
        },
        {
          id: 'materials',
          titleEn: 'Synthetic Sapphire Windows & Platinum Mirror',
          titleAr: 'نوافذ الياقوت الأزرق الصناعي ومرآة البلاتين الكوارتزية',
          contentEn:
            'Optical windows: Scratch-resistant synthetic sapphire with transmission from 400 nm to 1,000 nm. Mirror: Pure quartz disc coated with passivated platinum. Sheath: Polyetheretherketone (PEEK) or Class 1 Borosilicate glass impervious to glacial acetic acid and strong alkalis.',
          contentAr:
            'النوافذ البصرية: ياقوت أزرق صناعي فائق الصلابة ومقاوم للخدش والأحماض. المرآة العاكسة: قرص كوارتز نقي مطلي بالبلاتين الخامل ليزرياً. الغلاف الخارجي: بوليمر PEEK الهندسي أو زجاج البوروسيليكات عالي المتانة لمقاومة المذيبات العضوية والأحماض المركزة دون أي عتامة.',
        },
      ],
      specifications: [
        { keyEn: 'Optical Path Length', keyAr: 'طول المسار الضوئي', valueEn: '5 mm or 10 mm selectable measuring gap', valueAr: '5 مم أو 10 مم فجوة قياس قابلة للتبديل' },
        { keyEn: 'Wavelength Range', keyAr: 'مجال الأطوال الموجية', valueEn: '400 nm to 900 nm visible/NIR range', valueAr: '400 إلى 900 نانومتر (المجال المرئي وتحت الأحمر القريب)' },
        { keyEn: 'Photometric Noise', keyAr: 'الضجيج الضوئي', valueEn: '< 0.0005 AU at 100% transmission', valueAr: 'أقل من 0.0005 AU عند نفاذية 100%' },
        { keyEn: 'Chemical Resistance', keyAr: 'المقاومة الكيميائية', valueEn: 'Universal (acids, alkalis, non-aqueous solvents)', valueAr: 'شاملة (أحماض، قلويات، ومذيبات عضوية)' },
      ],
    },
    {
      id: 'photo_led_engine',
      nameEn: 'Multi-Wavelength Solid-State Monochromatic LED Light Engine',
      nameAr: 'وحدة الإضاءة الرقمية متعددة الأطوال الموجية (Solid-State LED Engine)',
      subtitleEn: 'Calibrated narrow-band LEDs (520, 555, 590, 620, 660 nm) with optical stabilizer',
      subtitleAr: 'صمامات ثنائية باعثة للضوء محددة الأطوال الموجية مع نظام تثبيت بصري تلقائي',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The optical emitter module integrated within the phototrode head. Houses solid-state light-emitting diodes (LEDs) calibrated to 5 distinct analytical wavelengths (520 nm for Green, 555 nm, 590 nm for Amber, 620 nm for Red, and 660 nm for Deep Red). An internal reference photodiode continuously monitors and compensates for LED intensity drift, maintaining 100.0% photometric stability.',
      descriptionAr:
        'محرك الانبعاث الضوئي الرقمي المدمج في رأس المسبار. يحتوي على صمامات ليد أحادية اللون فائقة النقاوة تغطي 5 أطوال موجية تحليلية معتمدة (520 نانومتر للأخضر، 555 نانومتر، 590 نانومتر للبرتقالي، 620 نانومتر للأحمر، و 660 نانومتر للأحمر الداكن). مزود بفوتوديود مرجعي داخلي يراقب شدة الضوء ويعوض أي انحراف تلقائياً ليضمن ثبات النفاذية عند 100.0%.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Wavelength Selection for Pharmacopeial Indicators',
          titleAr: 'تطابق الأطوال الموجية مع المشعرات الدستورية المعتمدة',
          contentEn:
            'Each pharmacopeial indicator has an isosbestic or absorption maximum: Eriochrome Black T shifts sharply at 520 nm; Murexide absorbs at 620 nm; Phenolphthalein shifts at 555 nm; Turbidimetric barium sulfate precipitation is monitored at 660 nm.',
          contentAr:
            'يمتلك كل مشعر دستوري قمة امتصاصية طيفية مميزة: يتحول مشعر الإريوكروم T بوضوح عند 520 نانومتر، ويمتص الميوريكسيد عند 620 نانومتر، بينما يتحول الفينول فثالين عند 555 نانومتر، وترصد عكارة كبريتات الباريوم بدقة عند 660 نانومتر.',
        },
      ],
      specifications: [
        { keyEn: 'Wavelength Bands', keyAr: 'الأطوال الموجية المعتمدة', valueEn: '520 nm, 555 nm, 590 nm, 620 nm, 660 nm', valueAr: '520 nm, 555 nm, 590 nm, 620 nm, 660 nm' },
        { keyEn: 'Bandwidth (FWHM)', keyAr: 'عرض الحزمة الطيفية', valueEn: '< 15 nm full width at half maximum', valueAr: 'أقل من 15 نانومتر (حزمة ضيقة نقية)' },
        { keyEn: 'Optical Drift', keyAr: 'الانجراف الضوئي', valueEn: '< 0.001 AU per hour after warm-up', valueAr: 'أقل من 0.001 AU خلال ساعة تشغيل' },
        { keyEn: 'Lifespan', keyAr: 'العمر الافتراضي لمصدر الضوء', valueEn: '> 100,000 operational hours (solid-state)', valueAr: 'أكثر من 100,000 ساعة عمل دون الحاجة لتبديل' },
      ],
    },
    {
      id: 'photo_autosampler_carousel',
      nameEn: 'Automated 24-Position Robotic Sample Turntable Carousel',
      nameAr: 'قرص تدوير العينات الآلي الروبوتي بـ 24 موضعاً مع محطات الشطف',
      subtitleEn: 'High-throughput motorized turntable accommodating 100 mL and 250 mL beakers',
      subtitleAr: 'قرص آلي متين يحمل حتى 24 كأساً مع محطات شطف مستقلة لمنع التلوث التبادلي',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'The high-throughput mechanical automation platform. Holds up to 24 titration beakers with automated indexing. Features a dual-action motorized robotic arm that lowers the phototrode, overhead propeller stirrer, and dosing tip into the center of the beaker, initiating automatic titration, and transfers the sensors to wash stations between runs.',
      descriptionAr:
        'المنصة الآلية للتحليل الدفعي عالي الكفاءة. تستوعب حتى 24 كأس معايرة بسعة 100 أو 250 مل مع محاذاة رقمية دقيقة. يقودها ذراع ميكانيكي روبوتي مزدوج الحركة ينزل مسبار الألياف الضوئية ومحرك التحريك وفوهة السحاحة إلى مركز الكأس لبدء الفحص آلياً، ثم ينقلها لمحطات الشطف بين العينات.',
      informationSections: [
        {
          id: 'safety',
          titleEn: 'Cross-Contamination Elimination & Dynamic Rinse',
          titleAr: 'القضاء على التلوث التبادلي والشطف النفاث التلقائي',
          contentEn:
            'Residual metal ions or colored indicator clinging to the probe can cause catastrophic false titers on subsequent samples. The automated carousel indexes through two dedicated rinse beakers where high-pressure peristaltic sprays wash the optical gap clean.',
          contentAr:
            'قد يتسبب بقاء أي شوارد معدنية أو قطرات مشعر لوني على المسبار في إفساد نتائج العينة التالية. يوفر القرص الآلي محطتي شطف مبرمجتين ترشان الماء المقطر والمذيب بضغط عالٍ لتنظيف فجوة المرآة بالكامل وضمان تلوث تبادلي صفري (< 0.001%).',
        },
      ],
      specifications: [
        { keyEn: 'Capacity', keyAr: 'السعة التحليلية للقرص', valueEn: '24 sample beakers (100 mL / 250 mL)', valueAr: '24 كأس معايرة (100 مل / 250 مل)' },
        { keyEn: 'Indexing Time', keyAr: 'زمن الانتقال بين العينات', valueEn: '< 8 seconds position switch', valueAr: 'أقل من 8 ثوانٍ للانتقال بين المواضع' },
        { keyEn: 'Rinse Channels', keyAr: 'قنوات الشطف التلقائي', valueEn: '2 independent spray rinse stations', valueAr: 'محطتا شطف نفاثتان مستقلتان' },
        { keyEn: 'Turntable Material', keyAr: 'مادة القرص الدوار', valueEn: 'Chemical-resistant Polyoxymethylene (POM)', valueAr: 'بوليمر بولي أوكسي ميثيلين (POM) المقاوم للكيماويات' },
      ],
    },
    {
      id: 'photo_dosing_burette',
      nameEn: 'Precision Stepper Motor Dosing Burette (40,000 Step Drive)',
      nameAr: 'سحاحة الصرف الحجمي الآلية بمحرك خطوي دقيق (40,000 خطوة)',
      subtitleEn: 'Sub-microliter positive displacement delivery with anti-diffusion capillary nozzle',
      subtitleAr: 'صرف حجمي دقيق بأقل من ميكرولتر مع فوهة شعرية مانعة للانتشار في المحلول',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'The volumetric titrant dispenser. Features a calibrated precision-bore Borosilicate Glass 3.3 cylinder and virgin PTFE piston driven by an optical-encoder stepper motor. Dispenses titrant in discrete, highly reproducible micro-droplets down to 0.25 µL per step, fully compliant with ISO 8655-3.',
      descriptionAr:
        'وحدة ضخ كاشف المعايرة. تتكون من أسطوانة زجاجية مصقولة بدقة من البوروسيليكات ومكبس من التيفلون النقي PTFE يقوده محرك خطوي مسنن بدقة 40,000 خطوة لكل شوط كامل. يضخ الكاشف بنبضات ميكروية تصل إلى 0.25 ميكرولتر لكل نبضة وفق متطلبات ISO 8655-3 و USP <31>.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Fluoropolymer Piston & Ceramic Disc Valve',
          titleAr: 'مكبس الفلوروبوليمر وصمامات السيراميك الخاملة',
          contentEn:
            'Cylinder: Class 1 Borosilicate 3.3 glass. Piston: Chemically inert PTFE with memory sealing lip. Switching valve: Al2O3 ceramic disc valve resistant to EDTA, strong acids, and standard titrant salts.',
          contentAr:
            'الأسطوانة: زجاج بوروسيليكات 3.3 من الفئة الأولى. المكبس: تيفلون نقي خامل كيميائياً. صمام التبديل: أقراص سيراميك أكسيد الألمنيوم المقاوم لمحاليل EDTA والأحماض المركزة ومحاليل المعايرة القلوية.',
        },
      ],
      specifications: [
        { keyEn: 'Burette Volumes', keyAr: 'سعات السحاحات المتوفرة', valueEn: '10 mL, 20 mL interchangeable units', valueAr: '10 مل، 20 مل وحدات سريعة التبديل' },
        { keyEn: 'Step Resolution', keyAr: 'دقة تفريق الخطوات', valueEn: '40,000 steps per full stroke (0.25 µL/step)', valueAr: '40,000 خطوة لكل شوط (0.25 ميكرولتر/خطوة)' },
        { keyEn: 'Accuracy', keyAr: 'صحة التوزيع الحجمي', valueEn: 'Better than ± 0.15% of nominal capacity', valueAr: 'أفضل من ± 0.15% من السعة الاسمية' },
      ],
    },
    {
      id: 'photo_overhead_propeller_stirrer',
      nameEn: 'High-Efficiency Overhead Propeller Stirrer with Anti-Vortex Baffle',
      nameAr: 'محرك التحريك المروحي العلوي مع حاجز منع الدوامة والتشتت الضوئي',
      subtitleEn: 'Non-magnetic overhead drive ensuring bubble-free optical measurement path',
      subtitleAr: 'محرك علوي غير مغناطيسي يضمن خلو مسار القياس البصري من فقاعات الهواء',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'The agitation mechanism mounted parallel to the phototrode. Spins a chemical-resistant PVDF propeller at digitally controlled speeds (100 to 1,500 RPM). It rapidly mixes added titrant and sample without pulling ambient air bubbles into the optical measuring gap, which would otherwise trigger false optical absorbance spikes.',
      descriptionAr:
        'محرك التحريك الميكانيكي المثبت بموازاة مسبار الألياف الضوئية. يدير مروحة من بوليمر PVDF بسرعات مضبوطة رقمياً (من 100 إلى 1500 دورة/دقيقة)، لخلط الكاشف مع العينة فورياً دون ابتلاع فقاعات هواء داخل فجوة القياس البصرية، مما يمنع حدوث قفزات عشوائية كاذبة في قراءة الامتصاصية.',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Optical Bubble Immunity & Hydrodynamic Placement',
          titleAr: 'تجنب الفقاعات الهوائية والمحاذاة الهيدروديناميكية للمسبار',
          contentEn:
            'Air bubbles entering the 5 mm optical path act as refractive prisms, scattering the light beam and creating severe artificial absorbance noise. Positioning the propeller slightly above the phototrode window directs fluid flow across the gap while expelling micro-bubbles outward.',
          contentAr:
            'تعمل فقاعات الهواء التي تخترق المسار الضوئي كمناشير كاسرة تشتت الحزمة الضوئية وتسبب ضجيجاً هائلاً في الامتصاصية. يوجه التصميم الهندسي تدفق السائل بسلاسة عبر فجوة القياس مع طرد أي فقاعات هواء نحو السطح بعيداً عن مسار الضوء.',
        },
      ],
      specifications: [
        { keyEn: 'Speed Range', keyAr: 'مجال سرعة الدوران', valueEn: '100 to 1,500 RPM digitally regulated', valueAr: '100 إلى 1500 دورة/دقيقة مع تحكم رقمي' },
        { keyEn: 'Propeller Material', keyAr: 'مادة مروحة التحريك', valueEn: 'Chemically inert PVDF polymer', valueAr: 'بوليمر PVDF خامل كيميائياً' },
        { keyEn: 'Fluidic Clearance', keyAr: 'الخلوص الهيدروديناميكي', valueEn: 'Optimized flow vector across optical gap', valueAr: 'مسار تدفق هيدروديناميكي موجه يمنع الركود' },
      ],
    },
    {
      id: 'photo_data_firmware',
      nameEn: 'Photometric Break-Point Evaluation Software & LIMS Integration',
      nameAr: 'برمجيات تقييم نقطة الانكسار الضوئي والربط الشبكي المخبري (LIMS)',
      subtitleEn: 'Digital 21 CFR Part 11 compliant firmware with segmented linear regression',
      subtitleAr: 'برمجيات رقمية تحسب نقطة الانكسار الطيفي وتوثق النتائج وفق 21 CFR Part 11',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The digital analytical processing engine. Automatically plots real-time titration curves (Absorbance or %Transmission vs Titrant Volume), performs derivative analysis (d(Abs)/dV), fits multi-segment linear regressions to locate the exact color break-point, and exports cryptographically secured reports to the laboratory LIMS under 21 CFR Part 11.',
      descriptionAr:
        'العقل البرمجي الرقمي للمنظومة. يرسم منحنى المعايرة اللحظي (الامتصاصية أو النفاذية % مقابل الحجم المصروف)، ويجري تحليلاً رياضياً بالمشتق الأول (d(Abs)/dV) أو بمطابقة خطين مستقيمين لتحديد نقطة الانكسار اللوني الدستورية بدقة متناهية، مع تصدير تقارير مشفرة متوافقة مع متطلبات 21 CFR Part 11 لنظام إدارة المختبر LIMS.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Break-Point vs S-Shaped Curve Evaluation in Photometry',
          titleAr: 'مقارنة نقطة الانكسار الحادة بمنحنيات المعايرة السينية',
          contentEn:
            'While acid-base potentiometric titrations yield sigmoidal S-curves, photometric complexometric titrations produce segmented linear break-points (L-shaped, V-shaped, or step curves). The software automatically detects the method type and applies the appropriate compendial fitting model.',
          contentAr:
            'في حين تعطي معايرات حمض-أساس الجهدية منحنيات سينية النمط، تنتج المعايرات اللونية الطيفية للمخلبيات خطوطاً منكسرة على شكل حرف L أو خطوة حادة. يتعرف البرنامج تلقائياً على نوع المعايرة ويطبق النموذج الرياضي الدستوري المناسب لاقتناص نقطة التكافؤ.',
        },
      ],
      specifications: [
        { keyEn: 'Curve Fitting', keyAr: 'النماذج الرياضية المطبقة', valueEn: 'Segmented linear break-point & 1st derivative', valueAr: 'نقطة انكسار خطية مجزأة وحساب المشتق الأول' },
        { keyEn: 'Data Integrity', keyAr: 'نزاهة البيانات الدوائية', valueEn: 'FDA 21 CFR Part 11 & ALCOA+ compliance', valueAr: 'مطابقة تامة لمعايير FDA 21 CFR Part 11 و ALCOA+' },
        { keyEn: 'Interface Ports', keyAr: 'منافذ الاتصال والتصدير', valueEn: 'Ethernet, USB, RS232, direct LIMS export', valueAr: 'إيثرنت شبكي، USB، ومنافذ تصدير مباشرة لـ LIMS' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_photo_probe', x: 0.44, y: 0.48, componentId: 'photo_immersible_phototrode', labelEn: 'Fiber-Optic Phototrode', labelAr: 'مسبار الألياف الضوئية الغاطس', roleType: 'core' },
    { id: 'hs_photo_led', x: 0.44, y: 0.25, componentId: 'photo_led_engine', labelEn: 'LED Light Engine', labelAr: 'وحدة الإضاءة الرقمية', roleType: 'core' },
    { id: 'hs_photo_carousel', x: 0.72, y: 0.58, componentId: 'photo_autosampler_carousel', labelEn: 'Autosampler Carousel', labelAr: 'قرص العينات الآلي', roleType: 'core' },
    { id: 'hs_photo_burette', x: 0.72, y: 0.30, componentId: 'photo_dosing_burette', labelEn: 'Precision Burette', labelAr: 'سحاحة الصرف الحجمي', roleType: 'core' },
    { id: 'hs_photo_stirrer', x: 0.50, y: 0.35, componentId: 'photo_overhead_propeller_stirrer', labelEn: 'Overhead Stirrer', labelAr: 'محرك التحريك المروحي', roleType: 'core' },
    { id: 'hs_photo_data', x: 0.72, y: 0.82, componentId: 'photo_data_firmware', labelEn: 'Break-Point Firmware', labelAr: 'برمجيات نقطة الانكسار', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Continuous Optical Drift / Absorbance Baseline Instability',
      faultNameAr: 'انجراف ضوئي مستمر وعدم استقرار خط أساس الامتصاصية',
      rootCauseEn: 'Microscopic air bubbles adhering to the quartz mirror or sapphire window inside the phototrode gap, or dirty optical windows coated with lipid/protein film.',
      rootCauseAr: 'التصاق فقاعات هواء مجهرية بمرآة الكوارتز أو نافذة الياقوت داخل فجوة القياس، أو تلوث الأسطح البصرية بغشاء بروتيني أو زيتي من العينات السابقة.',
      analyticalImpactEn: 'Drifting absorbance curves mimic fake color changes, triggering premature or wildly scattered equivalence point calculations.',
      analyticalImpactAr: 'محاكاة كاذبة لتغير اللون، مما يتسبب في إطلاق نقطة تكافؤ مبكرة وتشتت كبير في نتائج التكراريات الدوائية.',
      correctiveActionEn: 'Clean the phototrode gap by immersing in 0.1M HCl or ethanol, wipe gently with optical lens tissue, and orient the sensor gap parallel to the stirring vortex to purge micro-bubbles continuously.',
      correctiveActionAr: 'تنظيف فجوة المسبار بنقعها في حمض كلور الماء 0.1M أو الإيثانول، مسح النوافذ بورق تنظيف العدسات البصرية برفق، ومحاذاة فجوة المسبار باتجاه تيار التحريك لطرد أي فقاعات هواء.',
    },
    {
      faultNameEn: 'Blunted Rounded Color Break-Point with Weak Absorbance Transition',
      faultNameAr: 'انكسار لوني باهت ومستدير وتغير طفيف جداً في قراءة الامتصاصية',
      rootCauseEn: 'Selecting an improper analytical wavelength for the indicator dye, or buffer pH deviation causing incomplete indicator ionization.',
      rootCauseAr: 'اختيار طول موجي غير مطابق لطيف امتصاص المشعر المستخدم، أو انحراف pH المحلول الدارئ مما يمنع التأين اللوني الكامل للمشعر.',
      analyticalImpactEn: 'Flat or gentle slope change; break-point intersection algorithm cannot locate the inflection coordinate; test aborts under GLP.',
      analyticalImpactAr: 'تسطح التغير في الامتصاصية وعجز خوارزمية البرنامج عن تحديد نقطة تقاطع الخطين، مما يعطل الفحص الدستوري.',
      correctiveActionEn: 'Verify indicator absorbance maximum (e.g., switch LED from 520 nm to 620 nm for murexide in calcium assay), and check buffer pH with a calibrated pH electrode before titration.',
      correctiveActionAr: 'مراجعة قمة امتصاص المشعر الطيفية (مثلاً التبديل من 520 إلى 620 نانومتر عند استخدام الميوريكسيد لعيارية الكالسيوم)، وفحص pH المحلول الدارئ والتأكد من ضبطه بدقة.',
    },
    {
      faultNameEn: 'Cross-Contamination Residue Between Successive Autosampler Vials',
      faultNameAr: 'تلوث تبادلي وتداخل لوني بين الكؤوس المتتالية في القرص الآلي',
      rootCauseEn: 'Exhausted wash solvent in the automated rinse stations, or insufficient dip-rinse duration (< 10 seconds) allowing droplets of previous sample to carry over.',
      rootCauseAr: 'تلوث مياه محطات الشطف التلقائية، أو قصر مدة الغسيل المبرمجة (< 10 ثوانٍ) مما يسمح بنقل قطرات من العينة السابقة إلى العينة التالية.',
      analyticalImpactEn: 'Progressive baseline elevation across the 24-sample batch; false positive titer values for blank and dilute samples.',
      analyticalImpactAr: 'ارتفاع تدريجي متصاعد في خط الأساس عبر عينات التشغيلة، ونتائج خاطئة مضخمة للعينات المخففة والشواهد.',
      correctiveActionEn: 'Program a two-stage dynamic spray rinse cycle (solvent spray followed by deionized water dip with stirring for 20 seconds), and empty/refill rinse stations with fresh solvent daily.',
      correctiveActionAr: 'برمجة دورة غسيل نفاثة ثنائية المرحلة (شطف بمذيب ثم غمر في ماء مقطر مع تشغيل محرك التحريك لمدة 20 ثانية)، وتجديد مياه محطات الغسيل يومياً.',
    },
    {
      faultNameEn: 'Photodiode Detector Saturation / Out-of-Range Transmission Warning',
      faultNameAr: 'تشبع كاشف الفوتوديود الضوئي وظهور تحذير خروج النفاذية عن النطاق المقبول',
      rootCauseEn: 'Sample is excessively concentrated or opaque, causing initial transmittance to plunge below 5% (%T < 5%) before titration even begins.',
      rootCauseAr: 'تركيز العينة مرتفع جداً أو المحلول معتم وشديد القتامة، مما يهبط بالنفاذية الضوئية إلى ما دون 5% قبل بدء المعايرة.',
      analyticalImpactEn: 'Total loss of photometric linearity; signal-to-noise ratio collapses; software halts with "Photometer Signal Saturated" error code.',
      analyticalImpactAr: 'فقدان تام للاستجابة الخطية لقانون بير-لامبرت، وانهيار نسبة الإشارة إلى الضجيج وتوقف الفحص برسالة خطأ.',
      correctiveActionEn: 'Switch from a 10 mm optical path phototrode tip to a 5 mm or 1 mm micro-gap adapter, dilute the sample with certified blank solvent, and zero the optical baseline at the start.',
      correctiveActionAr: 'التبديل من فجوة مسار 10 مم إلى فجوة ميكروية 5 مم أو 1 مم لتقليل المسار الضوئي، تخفيف العينة بالمذيب الدستوري، وإعادة تصفير النفاذية عند 100%.',
    },
    {
      faultNameEn: 'Precipitation Cake Accumulation Inside Optical Gap During Turbidimetry',
      faultNameAr: 'تراكم وتصلب الرواسب الصلبة داخل فجوة القياس البصرية في معايرات الترسيب والعكارة',
      rootCauseEn: 'In precipitation titrations (e.g. sulfate with BaCl2 or surfactant titration with Hyamine), fine crystalline precipitate adheres to the mirror and window faces.',
      rootCauseAr: 'في معايرات الترسيب والعكارة (مثل ترسيب الكبريتات بكلوريد الباريوم)، تلتصق بلورات الراسب الدقيقة بنافذة الياقوت وسطح المرآة وتعتم المسار.',
      analyticalImpactEn: 'Irreversible absorbance plateau; failure of the curve to reflect ongoing precipitation; ruined stoichiometric equivalence point.',
      analyticalImpactAr: 'ثبات كاذب في قراءة الامتصاصية وعدم استجابتها لتقدم الترسيب، مما يفقد نقطة التكافؤ دقتها ويؤدي لرفض النتيجة.',
      correctiveActionEn: 'Incorporate an ultrasonic cleaning immersion step in 0.05M EDTA / dilute acid between samples, and add a drop of non-ionic surfactant (Triton X-100) to keep precipitates suspended in colloidal state.',
      correctiveActionAr: 'إدراج خطوة تنظيف بالموجات فوق الصوتية في محلول EDTA 0.05M لإذابة الرواسب، وإضافة قطرة من مادة خافضة للتوتر السطحي غير أيونية (Triton X-100) لإبقاء الراسب معلقاً دون التصاقه بالزجاج.',
    },
  ],
};

