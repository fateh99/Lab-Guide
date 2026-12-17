import { Instrument } from '../types/models';

export const GENERIC_AAS_DATA: Instrument = {
  id: 'generic_aas',
  nameEn: 'AAS (Atomic Absorption Spectrometer)',
  nameAr: 'جهاز الامتصاص الذري (AAS - Atomic Absorption Spectrometer)',
  techniqueEn: 'Flame & Graphite Furnace Atomic Absorption Spectroscopy (Flame & ETAAS)',
  techniqueAr: 'مطيافية الامتصاص الذري بالشعلة والفرن الغرافيتي للتحليل العنصري',
  taglineEn: 'Trace elemental quantification down to ppb / ppm levels using ground-state atomic absorption.',
  taglineAr: 'تقدير كمي فائق الدقة للعناصر والمعادن الثقيلة عند مستويات جزء بالمليون والمليار.',
  descriptionEn:
    'Atomic Absorption Spectroscopy (AAS) is the gold-standard analytical technique for quantitative elemental determination in environmental waters, pharmaceuticals, food safety, and metallurgical samples. Based on the principle that free ground-state atoms absorb optical radiation at narrow, element-specific resonance wavelengths, the system measures the attenuation of light emitted by a Hollow Cathode Lamp (HCL) as it passes through an atomized sample cloud. AAS features dual atomization modes: Air-Acetylene / Nitrous Oxide-Acetylene Flame atomization for ppm-level routine metals, and electrothermal Graphite Furnace (ETAAS) with Zeeman background correction for ultra-trace ppb analysis.',
  descriptionAr:
    'مطيافية الامتصاص الذري (AAS) هي التقنية المرجعية العالمية لتحديد تراكيز العناصر والمعادن الثقيلة (كالرصاص والزرنيخ والزئبق والكادميوم والنحاس والحديد) في المياه، والأدوية، والأغذية، والعينات الصناعية. تعتمد على مبدأ أن الذرات الحرة في الحالة المستقرة (Ground State) تمتص إشعاعاً ضوئياً عند أطوال موجية رنينية محددة بدقة خاصة بكل عنصر. يقيس الجهاز انخفاض شدة الضوء المنبعث من مصباح المهبط المجوف (HCL) عند مروره بسحابة الذرات الناتجة عن تذرية العينة. يدمج الجهاز نظامي تذرية متكاملين: التذرية بالشعلة الغازية (هواء-أسيتيلين وأكسيد النيتروز) للتراكيز بمستوى جزء بالمليون (ppm)، والفرن الغرافيتي الكهروحراري (ETAAS) المزود بتصحيح خلفية زيمان لتحليل الآثار فائقة الصغر بمستوى جزء بالمليار (ppb).',
  workflowStepsEn: [
    'Element-Specific Hollow Cathode Lamp (HCL Carousel Turret)',
    'Pneumatic Nebulizer & Platinum-Rhodium Spray Chamber',
    'Laminar Titanium Flame Burner Head (Air-Acetylene / N2O)',
    'Electrothermal Pyrolytic Graphite Tube Furnace (ETAAS Option)',
    'Zeeman / Deuterium Arc Background Correction System',
    'High-Resolution Czerny-Turner Monochromator',
    'High-Gain Photomultiplier Tube (PMT) & Calibration Engine'
  ],
  workflowStepsAr: [
    'برج مصابيح المهبط المجوف متعددة العناصر (HCL Lamp Turret)',
    'مرذاذ العينة الهوائي وحجرة الرذاذ ذات الكريات الزجاجية',
    'رأس الحارق الطبقي المصنوع من التيتانيوم (شعلة هواء-أسيتيلين / N2O)',
    'الفرن الكهروحراري وأنبوب الغرافيت البيروليتي (ETAAS للآثار الدقيقة)',
    'نظام تصحيح الخلفية الطيفية بتقنية زيمان ومصباح الدوتيريوم',
    'موحد اللون عالي الفصل (Czerny-Turner Monochromator)',
    'كاشف المضاعف الضوئي (PMT) ومحطة معالجة منحنيات المعايرة'
  ],
  structuralHotspots: [
    {
      id: 'spot_aas_lamps',
      componentId: 'aas_hcl_turret',
      labelEn: 'Hollow Cathode Lamp Turret (HCL)',
      labelAr: 'برج مصابيح المهبط المجوف (HCL Turret)',
      roleType: 'core',
      x: 0.15,
      y: 0.35,
    },
    {
      id: 'spot_aas_burner',
      componentId: 'aas_flame_atomizer',
      labelEn: 'Titanium Burner & Nebulizer',
      labelAr: 'حارق التيتانيوم ومرذاذ الشعلة',
      roleType: 'core',
      x: 0.40,
      y: 0.45,
    },
    {
      id: 'spot_aas_furnace',
      componentId: 'aas_graphite_furnace',
      labelEn: 'Graphite Furnace Unit (ETAAS)',
      labelAr: 'الفرن الغرافيتي الكهروحراري',
      roleType: 'core',
      x: 0.58,
      y: 0.30,
    },
    {
      id: 'spot_aas_background',
      componentId: 'aas_background_correction',
      labelEn: 'Zeeman / D2 Background Corrector',
      labelAr: 'نظام تصحيح الخلفية (زيمان / دوتيريوم)',
      roleType: 'core',
      x: 0.50,
      y: 0.60,
    },
    {
      id: 'spot_aas_monochromator',
      componentId: 'aas_monochromator',
      labelEn: 'High-Resolution Monochromator',
      labelAr: 'موحد اللون وشبكة الحيود الضوئية',
      roleType: 'core',
      x: 0.75,
      y: 0.38,
    },
    {
      id: 'spot_aas_workstation',
      componentId: 'aas_workstation',
      labelEn: 'Calibration Engine & Workstation',
      labelAr: 'محطة المعايرة وحسابات الامتصاص الذري',
      roleType: 'core',
      x: 0.85,
      y: 0.75,
    },
  ],
  components: [
    {
      id: 'aas_hcl_turret',
      nameEn: 'Hollow Cathode Lamp Carousel (HCL Turret)',
      nameAr: 'برج مصابيح المهبط المجوف الدوار (HCL Carousel Turret)',
      subtitleEn: 'Motorized 6-to-8 position turret with element-specific narrow resonance emission',
      subtitleAr: 'برج آلي متعدد المواضع يوفر خطوط طيفية ذرية ضيقة خاصة بكل عنصر',
      roleType: 'core',
      visualKey: 'mobile_phase',
      descriptionEn:
        'Because atomic absorption lines are extremely narrow (~0.002 nm), standard continuum sources cannot provide sufficient spectral intensity within the absorption bandwidth. AAS overcomes this using Hollow Cathode Lamps (HCL). An HCL contains a cathode crafted from the target element (e.g., Lead, Copper, Cadmium) inside a low-pressure noble gas fill (Neon or Argon). An electrical discharge sputters and excites cathode metal atoms, which de-excite by emitting the precise atomic resonance lines of that element. The motorized carousel allows automated sequential multi-element analysis without manual lamp realignment.',
      descriptionAr:
        'نظراً لأن خطوط الامتصاص الذري بالغة الضيق (حوالي 0.002 نانومتر)، فإن المصادر الضوئية المتصلة العادية لا تستطيع توفير طاقة كافية ضمن هذا العرض الضيق. يعتمد جهاز AAS على مصابيح المهبط المجوف (Hollow Cathode Lamps - HCL). يحتوي المصباح على مهبط أسطواني مصنوع من المعدن النقي المراد تحليله (كالرصاص أو النحاس أو الكادميوم) ومحاط بغاز خامل (نيون أو آرغون) تحت ضغط منخفض. يؤدي التفريغ الكهربائي إلى تطاير ذرات المعدن وإثارتها، فتشع خطوط الانبعاث الذري الخاصة بالعنصر حصراً. ويتيح البرج الدوار الآلي تبديل المصابيح أوتوماتيكياً لتحليل عدة عناصر متتالية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'HCL Atomic Physics',
          labelAr: 'فيزياء مصباح المهبط المجوف',
          iconName: 'Sun',
          titleEn: 'Sputtering, Resonance Emission & Boosted Super Lamps',
          titleAr: 'ظاهرة التطاير الكاثودي وخطوط الانبعاث الرنينية',
          briefEn: 'Emits sharp atomic spectral lines (< 0.002 nm) matching atomic absorption.',
          briefAr: 'انبعاث خطوط طيفية ذرية حادة تتطابق بدقة مطلقة مع امتصاص ذرات العينة.',
          explanationEn:
            'Positive noble gas ions (Ne+) bombard the hollow cathode, ejecting metal atoms via sputtering. Inelastic collisions excite these vaporized metal atoms to higher electronic states. As they drop to the ground state, they release photons identical to the atomic resonance wavelengths of the sample atoms. Boosted Super Lamps use secondary discharge for higher intensity on volatile elements (As, Se, Pb).',
          explanationAr:
            'تصطدم أيونات الغاز الخامل الموجبة بمهبط المعدن لتقتلع ذراته بعملية تسمى التطاير الكاثودي (Sputtering). وتصطدم هذه الذرات الغازية بالإلكترونات لتثار طاقياً، وحين عودتها لحالتها المستقرة تطلق فوتونات رنينية تتطابق فيزياء ترددها مع خطوط امتصاص ذرات العينة في الشعلة. وتستخدم مصابيح السوبر المعززة تفريغاً ثانوياً لرفع شدة الإشارة للعناصر الطيارة كالزرنيخ والسيلينيوم.',
          bulletPointsEn: [
            'Automated 6-to-8 lamp revolving turret with quick-warmup pre-heating.',
            'Narrow spectral linewidth: < 0.002 nm avoiding spectral overlap.',
            'Coded lamps with automatic element recognition and recommended currents.',
            'High-intensity Boosted Discharge for ultra-trace detection (As, Sb, Se, Pb).'
          ],
          bulletPointsAr: [
            'برج دوار آلي يتسع لـ 6 إلى 8 مصابيح مع تسخين مسبق سريع للمصباح التالي.',
            'عرض خط طيفي بالغ الضيق أقل من 0.002 نانومتر لمنع أي تداخل طيفي.',
            'مصابيح مبرمجة ذكياً يتعرف الجهاز عليها تلقائياً ويضبط تيار التشغيل الموصى به.',
            'تقنية المصابيح المعززة لزيادة الإشارة وخفض حدود الكشف للعناصر الدقيقة.'
          ]
        }
      ]
    },
    {
      id: 'aas_flame_atomizer',
      nameEn: 'Laminar Titanium Burner & Nebulizer Chamber',
      nameAr: 'حارق التيتانيوم الطبقي وغرفة المرذاذ (Flame Atomizer)',
      subtitleEn: 'Air-Acetylene (2300°C) and Nitrous Oxide-Acetylene (2900°C) high-temperature flame',
      subtitleAr: 'شعلة هواء-أسيتيلين (2300 مئوية) وأكسيد النيتروز (2900 مئوية) لتحويل المحلول إلى ذرات حرة',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'The flame atomization system converts liquid sample solutions into a cloud of ground-state free neutral atoms. The liquid is drawn up by a corrosion-proof platinum-rhodium capillary into a pneumatic nebulizer, forming an ultra-fine aerosol mist. Large droplets (> 5–10 µm) hit an impact bead and drain to waste, while the fine mist mixes thoroughly with oxidant and fuel gases in an inert fluoropolymer spray chamber before reaching a 5 cm or 10 cm solid titanium burner head. An Air-Acetylene flame (2300°C) handles routine metals, while a Nitrous Oxide-Acetylene flame (2900°C) atomizes refractory oxide-forming elements (Al, Ti, Si, V).',
      descriptionAr:
        'يقوم نظام التذرية بالشعلة بتحويل المحلول السائل إلى سحابة من الذرات المتعادلة الحرة في الحالة المستقرة. يتم سحب المحلول بواسطة أنبوب شعري مقاوم للتآكل من البلاتين والروديوم إلى مرذاذ هوائي يفتت السائل إلى رذاذ فائق النعومة. تصطدم القطرات الكبيرة بكرية زجاجية عازلة لتصرف كفضلات، بينما يمر الرذاذ الميكروي الدقيق إلى حجرة خلط غازية مقاومة كيميائياً ليمتزج مع غاز الوقود والأكسيد قبل الوصول لحارق التيتانيوم الصلب ذو الشق الطولي (5 أو 10 سم). وتصل حرارة شعلة الهواء-أسيتيلين إلى 2300 مئوية، بينما تستخدم شعلة أكسيد النيتروز-أسيتيلين عند 2900 مئوية للعناصر المقاومة للحرارة (كالسيليكون والألمنيوم والتيتانيوم).',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Flame Atomization Physics',
          labelAr: 'فيزياء التذرية بالشعلة',
          iconName: 'Flame',
          titleEn: 'Desolvation, Vaporization, Volatilization & Dissociation',
          titleAr: 'مراحل التذرية: تبخير المذيب، صهر الجسيمات وتفكيك الروابط',
          briefEn: 'Thermal desolvation in < 1 millisecond leaves free ground-state atoms.',
          briefAr: 'تفكك حراري في أجزاء من الألف من الثانية يولد ذرات حرة جاهزة للامتصاص.',
          explanationEn:
            'Inside the flame, the sample undergoes sequential physical-chemical processes: desolvation (liquid solvent evaporates, leaving solid micro-salt aerosol), volatilization (salts melt and vaporize into gas molecules), and dissociation (thermal energy breaks molecular bonds into free atoms M^0). Only free ground-state atoms can absorb resonance light.',
          explanationAr:
            'تمر العينة داخل الشعلة بسلسلة سريعة من التحولات الفيزيائية والكيميائية: إزالة المذيب (تبخر الماء تاركاً جزيئات الملح الصلبة)، التطاير (انصهار الأملاح وتبخرها كغاز)، والتفكك الحراري (تكسر الروابط الكيميائية وتحرر الذرات الغازية المستقرة M^0). والذرات الحرة فقط هي القادرة على امتصاص حزمة الضوء المنبعثة من مصباح المهبط.',
          bulletPointsEn: [
            'Air-Acetylene Flame: 2300°C, 10 cm slot burner for ~30 elements (Cu, Fe, Zn, Pb, etc.).',
            'Nitrous Oxide-Acetylene: 2900°C, 5 cm slot burner for refractory elements (Al, Si, V).',
            'Solid Grade-2 Titanium burner head: Resists corrosion, clogging, and thermal warping.',
            'Comprehensive safety interlocks: Gas leak sensors, flashback arrestor, and optical flame monitoring.'
          ],
          bulletPointsAr: [
            'شعلة هواء-أسيتيلين: 2300 مئوية، حارق 10 سم لأكثر من 30 عنصراً كالنحاس والحديد والزنك والرصاص.',
            'شعلة أكسيد النيتروز: 2900 مئوية، حارق 5 سم للعناصر المقاومة كالألمنيوم والسيليكون.',
            'رأس حارق من التيتانيوم الخالص مقاوم للتآكل والانسداد الميكانيكي والحراري.',
            'أنظمة حماية وأمان ذكية: حساسات تسريب غاز، موانع ارتداد اللهب، وحساس بصري لمراقبة الاشتعال.'
          ]
        }
      ]
    },
    {
      id: 'aas_graphite_furnace',
      nameEn: 'Electrothermal Graphite Furnace (ETAAS)',
      nameAr: 'الفرن الكهروحراري وأنبوب الغرافيت (Graphite Furnace ETAAS)',
      subtitleEn: 'Resistively heated pyrolytic graphite tube reaching 3000°C for ppb trace analysis',
      subtitleAr: 'أنبوب غرافيت بيروليتي يُسخن كهربائياً إلى 3000 مئوية لتحليل الآثار بتركيز جزء بالمليار',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'When detection limits require parts-per-billion (ppb, µg/L) sensitivity or when sample volumes are limited to microliters (e.g., blood, biological fluids, high-purity chemicals), electrothermal graphite furnace atomization (ETAAS) is utilized. A micro-volume of liquid sample (10–50 µL) is injected via an automated autosampler onto an integrated L’vov platform inside a pyrolytic graphite tube. The tube is resistively heated in distinct programmable thermal stages: Drying (100–120°C), Pyrolysis/Ashing (400–1200°C) to vaporize matrix components, Atomization (1800–2800°C in < 1 second) under Argon inert gas, and Tube Clean-out (2700°C).',
      descriptionAr:
        'عندما تتطلب التحاليل كشف الآثار متناهية الصغر بمستوى جزء بالمليار (ppb أو ميكروغرام/ليتر) أو عندما تكون كمية العينة محدودة جداً ببضع ميكروليترات (مثل عينات الدم، والسوائل الحيوية، والمواد الصيدلانية فائقة النقاوة)، يتم استخدام الفرن الكهروحراري (Graphite Furnace ETAAS). يتم حقن قطرة ميكروية (10 إلى 50 ميكرولتر) بواسطة حاقن آلي دقيق على منصة لفوف (L\'vov Platform) داخل أنبوب غرافيت بيروليتي. يُسخن الأنبوب كهربائياً عبر مراحل مبرمجة زمنياً: التجفيف (110 مئوية)، الحرق والتفحم (400-1200 مئوية) لإزالة المادة الحاملة المعقدة دون فقدان العنصر، ثم التذرية السريعة (1800-2800 مئوية في أقل من ثانية) في جو من غاز الآرغون الخامل، وأخيراً التنظيف الحراري.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'ETAAS Thermal Programming',
          labelAr: 'برمجة المراحل الحرارية للفرن الغرافيتي',
          iconName: 'Activity',
          titleEn: 'Drying, Pyrolysis, Atomization & L\'vov Platform Physics',
          titleAr: 'مراحل التجفيف، التفحم، والتذرية متساوية الحرارة على منصة لفوف',
          briefEn: '1000-fold higher sensitivity than flame (detection limits down to 0.01 ppb).',
          briefAr: 'حساسية أعلى بألف ضعف مقارنة بالشعلة (حدود كشف تصل إلى 0.01 جزء بالمليار).',
          explanationEn:
            'The L’vov platform delays sample vaporization until the tube walls and surrounding argon gas reach a stable high temperature, creating an isothermal environment that prevents chemical vapor-phase recombination and vapor condensation.',
          explanationAr:
            'تؤخر منصة لفوف تبخر العينة حتى يسخن جدار الأنبوب وغاز الآرغون الداخلي بالكامل، مما يخلق بيئة حرارية متساوية (Isothermal Environment) تمنع إعادة اتحاد الذرات غازياً وتضمن ذروة امتصاصية حادة ومتجانسة.',
          bulletPointsEn: [
            'L’vov Platform: Eliminates vapor-phase interference in complex matrices.',
            'Chemical Modifiers: Mg(NO3)2, Pd, and NH4H2PO4 stabilize volatile analytes (As, Cd, Pb).',
            'Sample volume: 10 to 50 µL directly analyzed without dilution.',
            'Detection limits: Down to 0.01–0.1 µg/L (parts-per-billion).'
          ],
          bulletPointsAr: [
            'منصة لفوف: تعزل العينة عن جدار الأنبوب وتمنع تداخلات الأوساط المعقدة.',
            'المعدلات الكيميائية (Modifiers): نترات المغنيسيوم والبلاديوم لتثبيت العناصر الطيارة حرارياً.',
            'حجم العينة المطلوب: 10 إلى 50 ميكرولتر فقط تُحقن مباشرة دون تخفيف.',
            'حدود الكشف (LOD): تصل إلى 0.01 ميكروغرام/ليتر (أجزاء بالمليار).'
          ]
        }
      ]
    },
    {
      id: 'aas_background_correction',
      nameEn: 'Zeeman & Deuterium Arc Background Correction',
      nameAr: 'نظام تصحيح الخلفية الطيفية (تأثير زيمان ومصباح الدوتيريوم)',
      subtitleEn: 'Modulated magnetic field splitting and continuum pulsed arc correction',
      subtitleAr: 'تقسيم الخطوط الطيفية بالمجال المغناطيسي (Zeeman) وطرح الدخان والامتصاص الجزيئي غير النوعي',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'In atomic absorption, light attenuation can be caused not only by target atoms (atomic absorption) but also by smoke, molecular smoke bands, and light scattering from sample matrix salts (non-specific background absorption). To prevent false-positive concentration spikes, AAS employs two advanced background correction technologies: Continuum Deuterium (D2) arc background correction, which rapidly pulses D2 continuum light against HCL light, and transverse AC/DC Zeeman Background Correction, which applies an oscillating magnetic field across the graphite tube to split atomic energy levels (Zeeman effect) without affecting molecular background, achieving absolute spectral baseline accuracy.',
      descriptionAr:
        'في قياس الامتصاص الذري، قد يحدث تضاؤل في حزمة الضوء ليس بفعل ذرات العنصر فقط (امتصاص ذري حقيقي)، بل بسبب الدخان والأبخرة الجزيئية وتشتت الضوء على أملاح العينة (امتصاص خلفية غير نوعي). ولمنع أي نتائج إيجابية كاذبة، يدمج الجهاز تقنيتي تصحيح خلفية متطورتين: تقنية مصباح الدوتيريوم المستمر (D2 Arc) التي تطرح الامتصاص العريض، وتقنية تأثير زيمان المغناطيسي (Zeeman Effect) التي تطبق مجالاً مغناطيسياً متناوباً على أنبوب الغرافيت لتقسيم مستويات الطاقة الذرية مغناطيسياً وعزل الامتصاص الذري عن امتصاص الوسط بدقة متناهية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Zeeman Effect Physics',
          labelAr: 'فيزياء تأثير زيمان وتصحيح الخلفية',
          iconName: 'Shield',
          titleEn: 'Magnetic Splitting of Atomic Levels & Polarization Analysis',
          titleAr: 'الانشطار المغناطيسي لمستويات الطاقة الذرية واستقطاب الضوء',
          briefEn: 'Corrects non-specific background absorbance up to 2.0 Abs accurately.',
          briefAr: 'تصحيح امتصاصية الخلفية غير النوعية حتى 2.0 Abs بدقة كيميائية مطلقة.',
          explanationEn:
            'A magnetic field splits atomic orbitals into polarized π and σ components. Light polarized parallel to the magnetic field is absorbed by both atoms and background, while light polarized perpendicular is only absorbed by the background. Subtracting the two signals yields the pure, interference-free atomic absorption.',
          explanationAr:
            'يقوم المجال المغناطيسي بشطر المدارات الذرية إلى مركبات π موازية و σ متعامدة مستقطبة ضوئياً. يمتص الوسط والعنصر معاً مركبة الاستقطاب الموازية، بينما يمتص الوسط وحده مركبة الاستقطاب المتعامدة. بطرح الإشارتين إلكترونياً، نحصل على الامتصاص الذري النقي للعنصر دون أي تداخل من الدخان أو الأملاح.',
          bulletPointsEn: [
            'Zeeman Correction: Corrects structured backgrounds up to 2.0 Abs in graphite furnace.',
            'Deuterium (D2) Correction: Rapid 200 Hz optical chopping for flame AAS.',
            'Overcomes severe biological and soil matrix interferences.',
            'Ensures baseline stability and prevents false analyte detections.'
          ],
          bulletPointsAr: [
            'تصحيح زيمان: قدرة فائقة على إلغاء خلفية الدخان الكثيف حتى امتصاصية 2.0 Abs في الفرن.',
            'تصحيح الدوتيريوم: تقطيع ضوئي سريع بتردد 200 هرتز لشعلة اللهب.',
            'تغلب تام على تداخلات الأوساط المعقدة في عينات التربة والمياه المالحة والدم.',
            'استقرار تام لخط الأساس ومنع القراءات الإيجابية الزائفة.'
          ]
        }
      ]
    },
    {
      id: 'aas_monochromator',
      nameEn: 'High-Resolution Czerny-Turner Monochromator',
      nameAr: 'موحد اللون وشبكة الحيود عالية الفصل (Czerny-Turner)',
      subtitleEn: '1800 lines/mm holographic grating isolating atomic resonance lines down to 0.1 nm',
      subtitleAr: 'شبكة حيود هولوغرافية بكثافة 1800 خط/ملم لعزل الخطوط الرنينية وفصل خطوط الغاز الخامل',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'The monochromator in AAS isolates the single target atomic absorption resonance line emitted by the HCL from other non-absorbing lines emitted by the cathode or noble filler gas. Featuring an 1800 lines/mm holographic grating, it provides exceptional reciprocal linear dispersion and automated slit widths from 0.1 to 2.0 nm. The isolated light falls onto a high-gain side-on Photomultiplier Tube (PMT) that converts atomic transmitted photons into calibrated micro-amperes.',
      descriptionAr:
        'يقوم موحد اللون في جهاز AAS بعزل خط الرنين الذري المستهدف المنبعث من مصباح المهبط عن باقي خطوط الانبعاث غير الممتصة التابعة للغاز الخامل أو المعدن. يحتوي على محزوز حيود هولوغرافي بكثافة 1800 خط/ملم، مما يوفر تشتيتاً خطياً فائق الدقة وشقوق مرور ضوئية آلية تتراوح بين 0.1 و 2.0 نانومتر. يمر الخط المفصول إلى أنبوب المضاعف الضوئي (PMT) لتحويل الفوتونات النافذة إلى إشارة كهربائية مكبرة وخالية من التشويش.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Optical Isolation',
          labelAr: 'العزل البصري للخطوط الذرية',
          iconName: 'Layers',
          titleEn: 'Spectral Dispersion, Slit Selection & PMT Quantum Detection',
          titleAr: 'التشتيت الطيفي، اختيار عرض الشق والكشف بالمضاعف الضوئي',
          briefEn: 'Isolates the target analytical resonance line from nearby filler gas emission.',
          briefAr: 'عزل الخط الرنيني التحليلي عن خطوط انبعاث غاز النيون المجاورة.',
          explanationEn:
            'For elements with dense emission spectra like Iron (Fe at 248.3 nm vs 248.8 nm) or Nickel (Ni at 232.0 nm vs 231.1 nm), narrow slits (0.2 nm) prevent non-absorbing adjacent lines from entering the detector, maintaining high calibration curve sensitivity.',
          explanationAr:
            'بالنسبة للعناصر التي تمتلك أطياف انبعاث مزدحمة مثل الحديد (خط 248.3 نانومتر مقابل 248.8 نانومتر) أو النيكل (232.0 نانومتر مقابل 231.1 نانومتر)، يمنع الشق الضيق (0.2 نانومتر) دخول الخطوط غير الممتصة للكاشف مما يحافظ على حساسية واستقامة منحنى المعايرة.',
          bulletPointsEn: [
            '1800 lines/mm blazed holographic diffraction grating.',
            'Motorized computer-controlled slit selection: 0.1, 0.2, 0.5, 1.0, and 2.0 nm.',
            'Wide spectral range: 185 nm to 900 nm.',
            'Photomultiplier Tube with wide spectral sensitivity (UV to NIR).'
          ],
          bulletPointsAr: [
            'محزوز حيود هولوغرافي بـ 1800 خط/ملم لانعكاس طاقي مرتفع.',
            'تحكم حاسوبي آلي بعرض شق المرور: 0.1، 0.2، 0.5، 1.0 و 2.0 نانومتر.',
            'مدى طيفي واسع من 185 نانومتر (للزرنيخ) إلى 900 نانومتر (للسيزيوم).',
            'أنبوب مضاعف ضوئي عالي الكسب يغطي كافة المجالات من فوق البنفسجية إلى تحت الحمراء.'
          ]
        }
      ]
    },
    {
      id: 'aas_workstation',
      nameEn: 'Calibration Engine & Atomic Absorption Workstation',
      nameAr: 'محطة المعايرة وحسابات الامتصاص الذري (AAS Workstation)',
      subtitleEn: 'Standard Addition, linear & non-linear calibration curve algorithms, and QC monitoring',
      subtitleAr: 'حسابات الإضافة القياسية، منحنيات المعايرة، ومراقبة الجودة الصيدلانية والبيئية',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The AAS analytical workstation handles data acquisition, burner flame optimization, graphite furnace heating ramps, and quantitative concentration calculations. It features linear and non-linear polynomial calibration fitting, automated standard addition method (SAM) to eliminate complex matrix effects, quality control (QC) check standards, and automated calculation of Method Detection Limits (MDL) and Limits of Quantitation (LOQ) compliant with EPA, ISO, and pharmacopeial heavy metal testing.',
      descriptionAr:
        'تتولى محطة التحليل والبرمجيات إدارة عمليات قياس الامتصاص الذري بالكامل: التحكم الآلي بتدفق الغازات واشتعال الشعلة، برمجة درجات حرارة الفرن الغرافيتي، وحساب التراكيز الكمية بدقة. تدعم المحطة رسم منحنيات المعايرة الخطية وغير الخطية، وطريقة الإضافة القياسية (Standard Addition Method) للتغلب على تأثيرات القوام المعقد في عينات الأغذية والتربة، مع مراقبة معايير ضبط الجودة (QC Check) وحساب حدود الكشف (LOD) والتقدير الكمي (LOQ) وفق معايير EPA ودساتير الأدوية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Quantitative Principles',
          labelAr: 'الأسس الحسابية للمعايرة والامتصاص',
          iconName: 'BookOpen',
          titleEn: 'Standard Addition Method & Calibration Curve Algorithms',
          titleAr: 'طريقة الإضافة القياسية وخوارزميات المعايرة الكمية',
          briefEn: 'Standard addition mathematically cancels physical and chemical matrix suppression.',
          briefAr: 'طريقة الإضافة القياسية تلغي تماماً أي كبت كيميائي أو فيزيائي تسببه مكونات العينة.',
          explanationEn:
            'When sample viscosity, surface tension, or chemical refractory formation suppresses flame aspiration, the Standard Addition Method spikes known increasing amounts of analyte into aliquots of the sample, generating a parallel calibration line where the x-intercept directly reveals the true initial concentration.',
          explanationAr:
            'عندما تسبب لزوجة العينة أو توترها السطحي أو تشكل أملاح حرارية كبتاً لمعدل سحب المرذاذ، تقوم طريقة الإضافة القياسية (SAM) بإضافة كميات قياسية متزايدة بدقة إلى عينات متطابقة من المحلول، فيرسم البرنامج خط معايرة يتقاطع مع محور التراكيز السالب ليكشف التركيز الحقيقي الدقيق للعينة دون أي تأثير للوسط.',
          bulletPointsEn: [
            'Linear, Quadratic, and Rational non-linear calibration algorithms.',
            'Automated Standard Addition Method (SAM) for complex matrices.',
            'Quality Control (QC) automation: Blank checks, spike recovery, and drift monitors.',
            'Pharmacopeial compliance: USP <232>/<233> (Elemental Impurities), EP 2.2.23, and EPA Methods.'
          ],
          bulletPointsAr: [
            'خوارزميات معايرة خطية وتربيعية ونسبية دقيقة.',
            'نظام الإضافة القياسية الآلي للعينات البيولوجية والبيئية الصعبة.',
            'مراقبة آلية لمعايير الجودة (QC): فحص الشاهد، استرجاع الإضافة، وانجراف الحساسية.',
            'مطابقة كاملة لمعايير الشوائب المعدنية في دساتير الأدوية (USP <232>/<233> و EP 2.2.23).'
          ]
        }
      ]
    }
  ]
};
