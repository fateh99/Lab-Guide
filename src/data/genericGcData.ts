import { Instrument, Component } from '../types/models';

export const GENERIC_GC_DATA: Instrument = {
  id: 'generic_gc',
  nameEn: 'Gas Chromatography System (GC)',
  nameAr: 'نظام كروماتوغرافيا الغاز (GC)',
  techniqueEn: 'Gas Chromatography (GC / GC-FID / GC-MS)',
  techniqueAr: 'كروماتوغرافيا الغاز (GC / GC-FID / GC-MS)',
  taglineEn: 'High-resolution thermal separation of volatile and semi-volatile chemical compounds.',
  taglineAr: 'فصل حراري فائق الدقة للمركبات الكيميائية المتطايرة وشبه المتطايرة عبر الغاز الحامل.',
  descriptionEn:
    'Gas Chromatography (GC) is an essential analytical separation technique where a sample vapor is carried by an inert gas (the mobile phase, typically Helium, Nitrogen, or Hydrogen) through a narrow capillary column housed within a temperature-controlled convection oven. Analytes partition differentially between the moving gas and the stationary liquid film coated on the column inner wall according to their boiling point, vapor pressure, and chemical polarity, allowing exquisite qualitative and quantitative analysis when coupled to detectors like FID or Mass Spectrometry.',
  descriptionAr:
    'كروماتوغرافيا الغاز (GC) هي تقنية تحليلية وفصلية متقدمة تُستخدم لفصل وتحديد كميات المركبات الكيميائية المتطايرة وشبه المتطايرة بدقة فائقة. يتم تبخير العينة ونقلها بواسطة غاز خامل نقي (الطور المتحرك كالغازات الهيليوم أو النيتروجين أو الهيدروجين) عبر عمود شعري فائق الدقة موجود داخل فرن حراري مبرمج. تنفصل المركبات بناءً على تطايرها، درجة غليانها، وقوة تجاذبها مع الطور الساكن المبطن لجدار العمود، ليتم كشفها بدقة عبر كواشف متخصصة مثل كاشف تأين اللهب (FID) أو مطياف الكتلة (MS).',
  workflowStepsEn: [
    'Carrier Gas Supply & Purification (He, N2, H2)',
    'Electronic Pneumatics Control (EPC/AFC Flow & Pressure)',
    'Sample Vaporization (Split / Splitless Injector & Septum Purge)',
    'Robotic Autosampler & Precision Syringe Delivery',
    'Convection Column Oven with Linear/Multi-Ramp Thermal Programming',
    'Fused Silica WCOT Capillary Column Separation',
    'Flame Ionization Detector (FID) / MS Ionization',
    'Electrometer Amplification & Signal Digitization',
    'Chromatography Data System (CDS) Peak Integration'
  ],
  workflowStepsAr: [
    'إمداد وتنقية الغاز الحامل (الهيليوم، النيتروجين، الهيدروجين وفلاتر الأكسجين والرطوبة)',
    'التحكم الإلكتروني بضغط وتدفق الغازات (وحدة EPC/AFC الدقيقة)',
    'تبخير وحقن العينة (حاقن Split/Splitless مع تطهير الحاجز Septum Purge)',
    'الحاقن الآلي البرجي والحقن الميكروي الدقيق (Autosampler)',
    'فرن العمود المبرمج حرارياً بالتدرج الدقيق (Column Convection Oven)',
    'الفصل الكروماتوغرافي عبر العمود الشعري (Capillary Column)',
    'كاشف تأين اللهب FID / تأيين مطياف الكتلة MS',
    'تضخيم الإشارة الكهروستاتيكية عبر مقياس التيار (Electrometer)',
    'محطة معالجة البيانات وتكامل القمم الكروماتوغرافية (Data Station)'
  ],
  structuralHotspots: [
    {
      id: 'spot_carrier_gas',
      componentId: 'carrier_gas',
      labelEn: 'Carrier Gas & Gas Traps',
      labelAr: 'اسطوانات الغاز الحامل وفلاتر التنقية',
      roleType: 'core',
      x: 0.15,
      y: 0.18,
    },
    {
      id: 'spot_epc_controller',
      componentId: 'epc_controller',
      labelEn: 'Electronic Pneumatics Control (EPC)',
      labelAr: 'وحدة التحكم الإلكترونية بالغاز EPC',
      roleType: 'core',
      x: 0.35,
      y: 0.18,
    },
    {
      id: 'spot_gc_autosampler',
      componentId: 'gc_autosampler',
      labelEn: 'Robotic Tower Autosampler',
      labelAr: 'الحاقن الآلي للعينات Autosampler',
      roleType: 'optional_config',
      x: 0.58,
      y: 0.12,
    },
    {
      id: 'spot_gc_injector',
      componentId: 'gc_injector',
      labelEn: 'Split/Splitless Inlet Port',
      labelAr: 'حاقن العينات التبخيري (Inlet)',
      roleType: 'core',
      x: 0.58,
      y: 0.28,
    },
    {
      id: 'spot_column_oven',
      componentId: 'column_oven',
      labelEn: 'High-Precision Column Oven',
      labelAr: 'فرن العمود المبرمج حرارياً',
      roleType: 'core',
      x: 0.38,
      y: 0.52,
    },
    {
      id: 'spot_capillary_column',
      componentId: 'capillary_column',
      labelEn: 'Fused Silica Capillary Column',
      labelAr: 'العمود الشعري الكروماتوغرافي',
      roleType: 'core',
      x: 0.50,
      y: 0.55,
    },
    {
      id: 'spot_fid_detector',
      componentId: 'fid_detector',
      labelEn: 'Flame Ionization Detector (FID)',
      labelAr: 'كاشف تأين اللهب FID',
      roleType: 'core',
      x: 0.82,
      y: 0.22,
    },
    {
      id: 'spot_tcd_ms_detector',
      componentId: 'tcd_ms_detector',
      labelEn: 'Mass Spectrometer (MS) / TCD',
      labelAr: 'كاشف مطياف الكتلة MS / كاشف TCD',
      roleType: 'optional_config',
      x: 0.82,
      y: 0.42,
    },
    {
      id: 'spot_electrometer_data',
      componentId: 'electrometer_data',
      labelEn: 'Electrometer & CDS Workstation',
      labelAr: 'مقياس التيار ومحطة معالجة البيانات',
      roleType: 'core',
      x: 0.85,
      y: 0.75,
    },
    {
      id: 'spot_gas_generators',
      componentId: 'gas_generators',
      labelEn: 'Pure Gas Generators (H2 / Air / N2)',
      labelAr: 'مولدات الغازات النقية بالمختبر',
      roleType: 'optional_config',
      x: 0.15,
      y: 0.45,
    },
  ],
  components: [
    // 1. CARRIER GAS SUPPLY & TRAPS
    {
      id: 'carrier_gas',
      nameEn: 'Carrier Gas Supply & Purification Traps',
      nameAr: 'إمداد الغاز الحامل وفلاتر التنقية الفائقة',
      subtitleEn: 'High-purity inert mobile phase cylinders & inline moisture/oxygen traps',
      subtitleAr: 'اسطوانات الغاز الخامل عالي النقاوة وفلاتر إزالة الرطوبة والأكسجين',
      roleType: 'core',
      visualKey: 'carrier_gas',
      mechanicalAnimation: true,
      descriptionEn:
        'The carrier gas serves as the inert mobile phase transporting sample vapors through the GC system. Helium (99.9999% purity), Nitrogen, or Hydrogen are used with multi-stage dual regulators and inline traps for moisture, oxygen, and hydrocarbons to prevent stationary phase oxidation and detector noise.',
      descriptionAr:
        'يمثل الغاز الحامل الطور المتحرك الخامل الذي ينقل أبخرة العينة عبر أجزاء جهاز الكروماتوغرافيا الغازية. يُستخدم الهيليوم فائق النقاوة (99.9999%) أو النيتروجين أو الهيدروجين تحت ضغط مضبوط مع فلاتر خطية لحجز الرطوبة والأكسجين والهيدروكربونات، وذلك لحماية الطور الساكن في العمود من الأكسدة ومنع الضوضاء في خط الأساس للكاشف.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Definition of GC Carrier Gas',
          titleAr: 'تعريف الغاز الحامل في كروماتوغرافيا الغاز',
          briefEn: 'The inert mobile phase propelling vaporized analytes through the capillary column without chemical reaction.',
          briefAr: 'الطور المتحرك الخامل كيميائياً الذي يدفع جزيئات العينة المتبخرة عبر العمود الشعري دون التفاعل معها.',
          explanationEn:
            'Unlike HPLC where the mobile phase actively participates in chemical solvating interactions, the carrier gas in GC is strictly an inert transport medium. Its choice directly dictates linear velocity, separation efficiency (Van Deemter curves), and analytical speed. Helium is the gold standard for versatility, Hydrogen offers the highest linear velocity and theoretical plate count at lower pressure, and Nitrogen provides high efficiency but at narrow optimal velocity ranges.',
          explanationAr:
            'على عكس كروماتوغرافيا السائل (HPLC) حيث يتفاعل المذيب كيميائياً مع العينة، فإن الغاز الحامل في GC هو وسيط نقل خامل تماماً. يؤثر نوع الغاز الحامل بشكل مباشر على كفاءة الفصل الكروماتوغرافي وفق معادلة فان ديمتر (Van Deemter)، وسرعة التحليل. الهيليوم هو المعيار الذهبي لمرونته وأمانه، بينما يتميز الهيدروجين بأعلى سرعة تدفق وكفاءة فصل مثلى، والنيتروجين يعطي كفاءة عالية ولكن في نطاق سرعات ضيق جداً.',
          bulletPointsEn: [
            'Helium: Most universally compatible with FID and GC-MS (inert, safe, broad Van Deemter minimum).',
            'Hydrogen: Renewable via laboratory generators, fastest separation runs, lowest viscosity, requires leak sensors.',
            'Nitrogen: Economical, high efficiency at low linear velocities, ideal for packed columns and makeup gas.',
            'Purity Requirements: Minimum 99.999% (Grade 5.0) or 99.9999% (Grade 6.0) with < 1 ppm O2 and H2O.'
          ],
          bulletPointsAr: [
            'الهيليوم: الأكثر استخداماً وتوافقاً مع GC-MS و FID (خامل، آمن، ومنحنى كفاءة واسع).',
            'الهيدروجين: يمكن إنتاجه محلياً بمولدات مائية، يمنح أسرع زمن تحليل، يتطلب حساسات أمان للغاز.',
            'النيتروجين: اقتصادي جداً، كفاءة عالية عند سرعات منخفضة، ممتاز كغاز تعويضي (Makeup Gas).',
            'نقاوة مطلوبة: لا تقل عن 99.999% مع نسبة أكسجين ورطوبة أقل من 1 جزء بالمليون (ppm).'
          ],
          sources: ['USP <621> Chromatography', 'ASTM D6584 Gas Chromatography Guidelines']
        },
        {
          id: 'function',
          labelEn: 'Function & Traps',
          labelAr: 'الوظيفة وفلاتر التنقية',
          iconName: 'Activity',
          titleEn: 'Pneumatic Transport & Inline Purification',
          titleAr: 'النقل الهوائي والتنقية الثلاثية المضمنة',
          briefEn: 'Delivers stable head pressure and scrubs traces of moisture, oxygen, and hydrocarbons.',
          briefAr: 'يوفر ضغط تغذية ثابتاً وينقي الغاز من شوائب الرطوبة والأكسجين والهيدروكربونات الدقيقة.',
          explanationEn:
            'Gas flows from compressed cylinders or generators through stainless steel / copper tubing equipped with a sequence of inline traps: (1) Moisture trap (molecular sieve), (2) Hydrocarbon trap (activated carbon), and (3) Oxygen trap (catalytic getter). These traps prevent stationary phase depolymerization at oven temperatures above 200°C.',
          explanationAr:
            'يمر الغاز من الاسطوانات أو المولدات عبر أنابيب نحاسية أو فولاذية غير قابلة للصدأ مزودة بثلاثة فلاتر متتالية: (1) فلتر حجز الرطوبة (المنخل الجزيئي)، (2) فلتر الهيدروكربونات (الكربون المنشط)، (3) فلتر الأكسجين عالي الكفاءة (المحفز الكيميائي). تمنع هذه الفلاتر تفكك وأكسدة الطور الساكن داخل العمود عند درجات حرارة الفرن العالية فوق 200 درجة مئوية.',
          bulletPointsEn: [
            'Moisture Trap: Removes H2O below 10 ppb to protect injector liners and column stationary phase.',
            'Oxygen Trap: Prevents irreversible phase oxidation and bleeding at high oven temperatures.',
            'Hydrocarbon Trap: Lowers baseline ghost peaks and FID background noise.',
            'Electronic Pressure Regulation: Pre-requisite for repeatable retention times (RT).'
          ],
          bulletPointsAr: [
            'فلتر الرطوبة: يخفض الماء لأقل من 10 ppb لحماية بطانة الحاقن والعمود.',
            'فلتر الأكسجين: يمنع أكسدة الطور الساكن ونزيف العمود (Column Bleed) عند الحرارة العالية.',
            'فلتر الهيدروكربونات: يمنع قمم الشبح وضوضاء خط الأساس في كاشف FID.',
            'تنظيم الضغط المستقر: شرط أساسي لثبات أزمنة الاحتفاظ (Retention Time) بين الحقنات.'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'Troubleshooting Matrix',
          labelAr: 'جدول استكشاف الأعطال الشائعة',
          iconName: 'AlertCircle',
          titleEn: 'Carrier Gas Faults & Diagnostic Solutions',
          titleAr: 'أعطال الغاز الحامل والحلول التشخيصية الميدانية',
          briefEn: 'Comprehensive guide to gas leaks, contaminated lines, and pressure drop errors.',
          briefAr: 'دليل تشخيص تسرب الغازات، تلوث الخطوط، وهبوط الضغط في النظام.',
          explanationEn:
            'A leak or low pressure in the carrier gas system can quickly destroy expensive capillary columns due to stationary phase burning when heated in the presence of air.',
          explanationAr:
            'إن حدوث أي تسرب أو هبوط في ضغط الغاز الحامل أثناء تسخين الفرن قد يؤدي لاحتراق وتلف العمود الشعري الكروماتوغرافي بالكامل وبشكل لا يمكن إصلاحه.',
          troubleshooting: [
            {
              problem: 'Carrier gas pressure shutdown or EPC safety leak shutoff',
              problemAr: 'إغلاق الأمان التلقائي لضغط الغاز الحامل (EPC Leak Shutdown)',
              possibleCauses: [
                'Loose septum nut or pierced degraded inlet septum',
                'Cracked column ferrule or loose fitting nut at inlet / detector',
                'Empty gas cylinder or closed shutoff valve'
              ],
              possibleCausesAr: [
                'حاجز الحقن (Septum) متآكل أو صامولة الحاقن غير محكمة الربط',
                'حلقة التثبيت (Ferrule) مشروخة أو صامولة العمود غير مشدودة بالكامل',
                'اسطوانة الغاز الحامل فرغت من الضغط أو الصمام الرئيسي مغلق'
              ],
              consequences: [
                'GC aborts run, oven cool-down triggered, column damage if uncooled',
                'Complete loss of analytical sample and workflow halt'
              ],
              consequencesAr: [
                'توقف التحليل وتبريد الفرن لحماية العمود، تعطل دفعة العينات بالكامل',
                'خطر أكسدة الطور الساكن إذا لم يبرد الفرن بسرعة'
              ],
              verificationSteps: [
                'Use an electronic helium leak detector (NEVER soapy water on GC fittings!)',
                'Inspect and replace inlet septum and gold seal',
                'Check cylinder secondary stage pressure (must be 60-80 psi / 4-5.5 bar)'
              ],
              verificationStepsAr: [
                'استخدم كاشف التسرب الإلكتروني للهيليوم (يمنع تماماً استخدام الماء والصابون على وصلات GC!)',
                'افحص واستبدل حاجز الحقن (Septum) والختم الذهبي (Gold Seal)',
                'تأكد من ضغط المرحلة الثانية في منظم الاسطوانة (يجب أن يكون بين 60 إلى 80 psi)'
              ]
            },
            {
              problem: 'High baseline noise, elevated FID background, or rising baseline drift',
              problemAr: 'ارتفاع ضوضاء خط الأساس وانجرافه عند رفع حرارة الفرن',
              possibleCauses: [
                'Saturated oxygen or hydrocarbon traps',
                'Impure carrier gas supply grade (< 99.999%)',
                'Oxygen entering system and degrading column phase'
              ],
              possibleCausesAr: [
                'تشبع فلاتر الغاز بالأكسجين أو الهيدروكربونات وتغير لون مؤشرها',
                'استخدام غاز ذي نقاوة تجارية متدنية بدلاً من درجة الكروماتوغرافيا (Grade 5.0+)',
                'دخول الهواء للخط مما يسبب نزيف الطور الساكن (Column Bleeding)'
              ],
              consequences: [
                'Loss of trace sensitivity, compromised limits of detection (LOD/LOQ)',
                'Early column death requiring expensive replacement'
              ],
              consequencesAr: [
                'فقدان الحساسية للتراكيز الشحيحة وتدني حدود الكشف (LOD/LOQ)',
                'تلف مبكر للعمود الشعري يتطلب استبداله'
              ],
              verificationSteps: [
                'Check color indicator on gas purifier filters',
                'Perform oven blank run to distinguish column bleed from gas contamination',
                'Replace inline traps with fresh high-capacity filters'
              ],
              verificationStepsAr: [
                'فحص مؤشر اللون على فلاتر تنقية الغازات',
                'تشغيل تجربة بيضاء (Blank Run) لتمييز تلوث الغاز عن نزيف العمود',
                'استبدال الفلاتر المشبعة بوحدات جديدة عالية السعة'
              ]
            }
          ]
        }
      ]
    },

    // 2. ELECTRONIC PNEUMATICS CONTROL (EPC / AFC)
    {
      id: 'epc_controller',
      nameEn: 'Electronic Pneumatics Control (EPC / AFC)',
      nameAr: 'وحدة التحكم الإلكترونية بضغط وتدفق الغازات (EPC/AFC)',
      subtitleEn: 'Digital micro-valve flow and pressure regulation with atmospheric compensation',
      subtitleAr: 'تنظيم رقمي فائق الدقة للتدفق والضغط مع تعويض الضغط الجوي والحرارة',
      roleType: 'core',
      visualKey: 'epc_controller',
      mechanicalAnimation: true,
      descriptionEn:
        'Electronic Pneumatics Control (EPC) employs microprocessor-controlled proportional solenoid valves and high-precision pressure sensors to dynamically regulate carrier gas pressure, split ratio, total flow, and detector auxiliary gases (H2, Air, Makeup) with automated ambient temperature and pressure compensation.',
      descriptionAr:
        'تستخدم وحدة التحكم الهوائية الإلكترونية (EPC/AFC) صمامات كهرومغناطيسية تناسبية دقيقة مع حساسات ضغط رقمية متطورة لضبط ضغط الغاز الحامل، ونسبة التقسيم (Split Ratio)، ومعدل التدفق الكلي، وغازات الكواشف المساعدة (الهيدروجين، الهواء، الغاز التعويضي) مع تعويض آلي لتغيرات الضغط الجوي وحرارة الغرفة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'Gauge',
          titleEn: 'Digital Pneumatic Regulation in GC',
          titleAr: 'التحكم الهوائي الرقمي في أجهزة GC الحديثة',
          briefEn: 'State-of-the-art digital electronic control of carrier and detector gas flows.',
          briefAr: 'المنظومة الرقمية المسؤولة عن الضبط الآلي الدقيق لتدفق وضغط الغازات في الجهاز.',
          explanationEn:
            'Prior to EPC, gas chromatography relied on mechanical needle valves and differential flow controllers susceptible to drift. Modern EPC allows programming constant pressure, constant flow, or ramped pressure gradients during run programs, locking retention times within ±0.005 minutes.',
          explanationAr:
            'قبل ابتكار وحدة EPC، كانت أجهزة كروماتوغرافيا الغاز تعتمد على صمامات إبرية يدوية معرضة للانجراف بفعل تغير درجات الحرارة. تتيح وحدة EPC الحديثة برمجة التدفق الثابت (Constant Flow) أو الضغط الثابت (Constant Pressure) أو تدرج الضغط أثناء التحليل، مما يثبت أزمنة الاحتفاظ بدقة تصل إلى ±0.005 دقيقة.',
          bulletPointsEn: [
            'Constant Flow Mode: Increases inlet pressure as oven heats up to compensate for rising gas viscosity.',
            'Constant Pressure Mode: Maintains steady inlet pressure; flow drops slightly at higher oven temperatures.',
            'Pulsed Split/Splitless Mode: Temporarily spikes inlet pressure during injection to minimize band broadening.',
            'Atmospheric Pressure Sensor: Re-zeros baseline across barometric weather fluctuations.'
          ],
          bulletPointsAr: [
            'نمط التدفق الثابت (Constant Flow): يرفع الضغط تلقائياً مع تسخين الفرن لتعويض زيادة لزوجة الغاز الحامل.',
            'نمط الضغط الثابت (Constant Pressure): يحافظ على ضغط ثابت عند مدخل العمود طوال برنامج التحليل.',
            'نمط الحقن النبضي (Pulsed Mode): يرفع الضغط لحظياً أثناء الحقن لتسريع نقل العينة ومنع انتشار الحزم.',
            'حساس الضغط الجوي: يعوض تقلبات الطقس والضغط البارومتري الخارجي لضمان تكرارية النتائج.'
          ]
        },
        {
          id: 'how_it_works',
          labelEn: 'Operating Principle',
          labelAr: 'مبدأ العمل الميكانيكي',
          iconName: 'Workflow',
          titleEn: 'Proportional Valve Feedback Loop',
          titleAr: 'حلقة التغذية الراجعة للصمامات التناسبية',
          briefEn: 'Continuous sensor readout dynamically adjusts solenoid aperture at millisecond intervals.',
          briefAr: 'قراءة مستمرة من حساسات الضغط تعدل فتحة الصمام الكهرومغناطيسي بأجزاء من الثانية.',
          explanationEn:
            'A high-frequency digital PID loop monitors the piezoresistive pressure transducer. If measured pressure deviates by even 0.01 psi from the target setpoint, pulse-width modulation (PWM) alters the current to the proportional valve coil, restoring exact flow equilibrium instantly.',
          explanationAr:
            'تقوم دائرة تحكم رقمية مغلقة (PID Loop) بمراقبة محول الضغط الكهروإجهادي. عند حدوث أي انحراف بمقدار 0.01 psi عن القيمة المبرمجة، تقوم نبضات التيار (PWM) بتعديل فتحة ملف الصمام التناسبي فوراً لإعادة توازن الضغط والتدفق بدقة متناهية.'
        }
      ]
    },

    // 3. SPLIT / SPLITLESS INJECTOR (INLET)
    {
      id: 'gc_injector',
      nameEn: 'Split / Splitless Vaporizing Inlet',
      nameAr: 'حاقن العينات التبخيري المقسم وغير المقسم (Split/Splitless Inlet)',
      subtitleEn: 'High-temperature flash vaporization chamber with septum purge & split vent',
      subtitleAr: 'حجرة تبخير وميضي سريعة مع خط تطهير الحاجز ومخرج التحكم بنسبة التقسيم',
      roleType: 'core',
      visualKey: 'gc_injector',
      mechanicalAnimation: true,
      descriptionEn:
        'The Split/Splitless injector is the most versatile GC sample inlet. It flash-vaporizes liquid micro-liter samples inside a deactivated glass liner at temperatures typically between 200°C and 320°C. In Split mode, only a fraction of the sample enters the column to avoid overload, while in Splitless mode, the split valve stays closed for 0.5–2 minutes to transfer 99%+ of trace analytes onto the column before purging the solvent.',
      descriptionAr:
        'حاقن Split/Splitless هو أكثر أنواع الحواقن استخداماً وتنوعاً في كروماتوغرافيا الغاز. يقوم بالتبخير الوميضي الفوري للعينات السائلة (بحجم 0.2 إلى 2 ميكرولتر) داخل بطانة زجاجية معطلة كيميائياً (Glass Liner) عند حرارة تتراوح بين 200 إلى 320 درجة مئوية. في نمط Split يدخل جزء محدد من العينة للعمود لتفادي التحميل الزائد، بينما في نمط Splitless يغلق صمام التقسيم لمدة دقيقة لتحويل أكثر من 99% من العينة الشحيحة للعمود قبل فتح المخرج لطرد المذيب المتبقي.',
      subComponentIds: ['gc_autosampler'],
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Flash Vaporization Sample Introduction',
          titleAr: 'إدخال العينات بالتبخير الوميضي الفوري',
          briefEn: 'Transforms liquid samples into a homogeneous vapor plug for column entry.',
          briefAr: 'تحويل العينة السائلة إلى سدادة غازية متجانسة للدخول السلس إلى العمود الشعري.',
          explanationEn:
            'Capillary GC columns have tiny internal diameters (0.10 to 0.53 mm) and thin stationary phase films that saturate easily. The Split/Splitless injector provides flexible sample introduction: high concentration samples use split ratios from 1:10 up to 1:500, whereas trace environmental and pharmaceutical samples (ppb level) utilize splitless injection.',
          explanationAr:
            'نظراً لأن الأعمدة الشعرية في GC ذات قطر داخلي دقيق جداً (0.10 إلى 0.53 مم) وتتحمل كميات شحيحة من المادة، يمنح هذا الحاقن مرونة كاملة: العينات المركزة تُحقن بنسبة تقسيم (Split Ratio) تتراوح بين 1:10 إلى 1:500، بينما تحلل العينات البيئية والدوائية شديدة الشحّة بنمط الحقن غير المقسم (Splitless).',
          bulletPointsEn: [
            'Septum Purge: A continuous gentle carrier flow (1–5 mL/min) sweeping across the silicone septum to prevent bleeding artifacts.',
            'Liner Types: Single taper, split with wool, baffled, and cyclo-liners designed for specific sample matrices.',
            'Gold Seal: Highly reflective deactivated gold-plated seal at the inlet bottom ensuring zero active metal sites.',
            'Inlet Temperature: Maintained hot enough to vaporize high-boiling compounds without thermally decomposing labile analytes.'
          ],
          bulletPointsAr: [
            'تطهير الحاجز (Septum Purge): تدفق غازي مستمر يمنع وصول أبخرة مطاط الحاجز الساخن إلى مسار العينة.',
            'أنواع البطانات (Glass Liners): بطانة الصوف الزجاجي (Wool Liner)، البطانة المخروطية (Single Taper)، والبطانة الحلزونية.',
            'الختم الذهبي (Gold Seal): ختم مطلي بالذهب المعطل في قاعدة الحاقن يمنع التصاق وتفكك المركبات الحساسة.',
            'درجة حرارة الحاقن: تُضبط أعلى من درجة غليان المركب الأثقل بـ 20-30°C لضمان التبخر الكامل دون تحلل حراري.'
          ]
        },
        {
          id: 'maintenance',
          labelEn: 'Maintenance Protocols',
          labelAr: 'إجراءات الصيانة الدورية للحاقن',
          iconName: 'Wrench',
          titleEn: 'Routine Consumable Replacement Checklist',
          titleAr: 'قائمة الصيانة الروتينية واستبدال المستهلكات',
          briefEn: 'Regular replacement of septa, liners, and O-rings is paramount for reproducible peak shapes.',
          briefAr: 'الاستبدال الدوري لحاجز الحقن والبطانة والختم ضروري لسلامة شكل القمم وتجنب الذيول.',
          explanationEn:
            'Inlet maintenance is the #1 preventive task in GC. Contaminated liners cause active site adsorption, peak tailing of polar compounds (amines, phenols), and erratic quantitative recoveries.',
          explanationAr:
            'تعتبر صيانة الحاقن المهمة الوقائية الأولى في المختبر. يؤدي تلوث البطانة الزجاجية إلى تكوّن مواقع نشطة تمتص المركبات القطبية (كالمركبات الفينولية والأمينات) مما يسبب ذيولاً شائهة للقمم وفقدان دقة الحسابات الكمية.',
          bulletPointsEn: [
            'Inlet Septum: Replace every 50–100 autosampler punctures or whenever leak is detected.',
            'Glass Liner & O-ring: Inspect weekly; replace whenever visible non-volatile residue accumulates.',
            'Gold Seal & Washer: Replace every 1–3 months or during major column changes.',
            'Column Cutting: Always trim 5–10 cm from the inlet head of the column using a ceramic scoring wafer.'
          ],
          bulletPointsAr: [
            'حاجز الحقن (Septum): يستبدل كل 50 إلى 100 وخزة إبرة أو فور ظهور أي مؤشر للتسرب.',
            'البطانة الزجاجية وحلقة الفلوروكربون (O-Ring): تُفحص أسبوعياً وتستبدل عند تراكم الشوائب غير المتطايرة.',
            'الختم الذهبي (Gold Seal): يُستبدل كل شهرين إلى ثلاثة أشهر أو عند تغيير العمود الكروماتوغرافي.',
            'قص طرف العمود: قطع 5 إلى 10 سم من بداية العمود بسكين السيراميك لإزالة الجزء المعرض للشوائب.'
          ]
        }
      ]
    },

    // 4. ROBOTIC TOWER AUTOSAMPLER
    {
      id: 'gc_autosampler',
      nameEn: 'Robotic Tower Autosampler & Micro-Syringe',
      nameAr: 'الحاقن الآلي البرجي وحامل الحقن الميكروي (Autosampler)',
      subtitleEn: 'High-speed automated injection mechanism with multi-vial sample tray and solvent washes',
      subtitleAr: 'آلية حقن سريعة مؤتمتة مع صينية عينات متعددة ودورات غسيل مسبقة ولاحقة للمذيب',
      roleType: 'optional_config',
      visualKey: 'gc_autosampler',
      mechanicalAnimation: true,
      descriptionEn:
        'The robotic tower autosampler provides ultra-fast, highly repeatable sample introduction into the GC inlet. Using precision micro-syringes (typically 5 to 10 µL capacity), it eliminates operator bias, eliminates needle discrimination with millisecond puncture speed, and automatically executes pre- and post-injection solvent wash cycles to eliminate sample carryover.',
      descriptionAr:
        'يوفر الحاقن الآلي البرجي (Tower Autosampler) دقة متناهية وسرعة فائقة في حقن العينات داخل حاقن GC. باستخدام محاقن ميكروية دقيقة (سعة 5 إلى 10 ميكرولتر)، يلغي الحاقن أخطاء المشغل البشري وظاهرة التمييز الإبري (Needle Discrimination) بفضل سرعة النفاذ الخاطفة (أقل من 100 ميلي ثانية)، مع إجراء دورات غسيل آلية بالمذيب النقي قبل الحقن وبعده لمنع التلوث التبادلي (Carryover).',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Precision Automated Liquid Sampling',
          titleAr: 'سحب وحقن السوائل الآلي عالي التكرارية',
          briefEn: 'Robotic system automating sample pickup, air-bubble purging, and fast injection.',
          briefAr: 'نظام روبوتي مؤتمت لالتقاط العينة، طرد الفقاعات، والحقن بسرعة قياسية.',
          explanationEn:
            'Manual GC injection often suffers from varying plunger speeds, causing volatile components to vaporize inside the hot needle before entering the liner (needle discrimination). The robotic autosampler plunges in under 100 milliseconds, ensuring liquid is delivered deep into the liner sweet-spot.',
          explanationAr:
            'يعاني الحقن اليدوي غالباً من تفاوت سرعة ضغط المكبس، مما يتسبب في تبخر المركبات السريعة داخل الإبرة الساخنة قبل وصولها للبطانة. بينما يدفع الحاقن الآلي العينة في أقل من 100 جزء من الألف من الثانية، مما يضمن وصول السائل لمركز التبخير المثالي بالكامل.',
          bulletPointsEn: [
            'Injection Volume: Continuously programmable from 0.1 µL up to 5.0 µL with precision < 0.3% RSD.',
            'Wash Vials: Dual pre-wash and post-wash solvent reservoirs for thorough syringe cleaning.',
            'Air Gap Feature: Pulls a small air cushion behind the liquid plug to prevent pre-evaporation.',
            'Turret Capacity: Holds up to 16 samples on tower or 150+ vials with extended robotic sample trays.'
          ],
          bulletPointsAr: [
            'حجم الحقن: قابل للبرمجة بدقة من 0.1 ميكرولتر حتى 5.0 ميكرولتر بانحراف معياري نسبي أقل من 0.3%.',
            'قوارير الغسيل (Wash Vials): قوارير مذيبات متعددة لغسيل المحقنة قبل الحقن وبعده.',
            'فجوة الهواء العازلة (Air Gap): سحب فقاعة هواء صغيرة لحماية العينة من التبخر المبكر داخل الإبرة.',
            'سعة البرج: يحمل حتى 16 عينة على البرج، أو أكثر من 150 عينة مع الصينية الروبوتية الموسعة.'
          ]
        }
      ]
    },

    // 5. HIGH-PRECISION CONVECTION COLUMN OVEN
    {
      id: 'column_oven',
      nameEn: 'High-Precision Convection Column Oven',
      nameAr: 'فرن العمود الكروماتوغرافي المبرمج حرارياً (Column Oven)',
      subtitleEn: 'Forced-air circulating thermal chamber with rapid heating and ballistic cooling flaps',
      subtitleAr: 'حجرة تسخين حراري بالحمل القسري مع سرعة تسخين فائقة ومصراع تبريد بالستي خلفي',
      roleType: 'core',
      visualKey: 'column_oven',
      mechanicalAnimation: true,
      descriptionEn:
        'The GC column oven controls the temperature of the chromatographic column with exquisite precision (±0.01°C). Equipped with powerful heating elements, an omnidirectional circulation blower fan, and automatic rear cooling flaps, it enables isothermal operation or multi-ramp temperature programming from ambient (or sub-ambient with liquid CO2/N2) up to 450°C at rates exceeding 40°C/min.',
      descriptionAr:
        'يتحكم فرن العمود في درجة حرارة العمود الكروماتوغرافي بدقة استثنائية (±0.01°C). وهو مجهز بعناصر تسخين متطورة ومروحة توزيع حراري قسري ومصراع تبريد آلي خلفي (Cooling Flaps). يتيح الفرن العمل بنمط الحرارة الثابتة (Isothermal) أو البرمجة الحرارية المتدرجة (Temperature Ramping) من درجات تحت الصفر (باستخدام CO2/N2 المسال) حتى 450°C بمعدلات تسخين تفوق 40°C/الدقيقة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'Thermometer',
          titleEn: 'Thermal Programming in Gas Chromatography',
          titleAr: 'البرمجة الحرارية في كروماتوغرافيا الغاز',
          briefEn: 'Thermostatic convection chamber enabling separation of compounds with vastly different boiling points.',
          briefAr: 'حجرة حرارية تتيح فصل مزيج المركبات المتباينة جداً في درجات غليانها في شوط تحليلي واحد.',
          explanationEn:
            'In isothermal chromatography, compounds with high boiling points take hours to elute and produce broad, flattened peaks, while low boilers elute too quickly and co-elute. Temperature programming starts cool (e.g., 40°C) to cleanly resolve light volatile components, then ramps steadily (e.g., 10°C/min up to 300°C) to accelerate heavy fractions, producing sharp, symmetrical peaks throughout.',
          explanationAr:
            'في الفصل بالحرارة الثابتة، تستغرق المركبات الثقيلة ساعات للخروج وتظهر بقمم عريضة ومسطحة يصعب قياسها، بينما تخرج المركبات الخفيفة متداخلة. تبدأ البرمجة الحرارية بحرارة منخفضة (مثل 40°C) لفصل المركبات الطيارة، ثم ترتفع بمعدل مبرمج (مثل 10°C/دقيقة حتى 300°C) لتسريع خروج المركبات الثقيلة، مما يعطي قمم حادة ومتناظرة لجميع مكونات المزيج.',
          bulletPointsEn: [
            'Temperature Range: 4°C above ambient to 450°C (down to -80°C with cryogenic cooling).',
            'Multi-Ramp Profiles: Up to 20 ramps with independent hold times for complex petrochemical matrices.',
            'Fast Cycle Time: Ballistic rear flapper vents cool oven from 400°C to 50°C in under 4 minutes.',
            'Thermal Gradient: Minimized across entire column cage to avoid local peak dispersion.'
          ],
          bulletPointsAr: [
            'المدى الحراري: من 4 درجات فوق حرارة الغرفة حتى 450°C (وإلى -80°C بالتبريد النيتروجيني).',
            'التدرج المتعدد (Multi-Ramp): حتى 20 مرحلة تسخين مع فترات ثبات مستقلة للعينات المعقدة.',
            'زمن دورة سريع: مصاريع التبريد البالستية تبرد الفرن من 400°C إلى 50°C في أقل من 4 دقائق.',
            'تجانس حراري مثالي: يمنع تباين الحرارة بين أجزاء العمود لمنع تشتت القمم الكروماتوغرافية.'
          ]
        }
      ]
    },

    // 6. FUSED SILICA CAPILLARY COLUMN
    {
      id: 'capillary_column',
      nameEn: 'Fused Silica WCOT Capillary Column',
      nameAr: 'العمود الشعري الكروماتوغرافي (Fused Silica WCOT Column)',
      subtitleEn: 'High-purity silica capillary with outer polyimide protective cladding and bonded liquid film',
      subtitleAr: 'أنبوب شعري من السيليكا المنصهرة محمي بغلاف بوليميد ومبطن بطبقة كيميائية ممتزة',
      roleType: 'core',
      visualKey: 'capillary_column',
      mechanicalAnimation: true,
      descriptionEn:
        'The capillary column is the heart of the GC separation. Made of synthetic fused silica wrapped on a metal cage and protected by an outer polyimide coating, it features an internal wall coated with a microscopically thin (0.1 to 5.0 µm) bonded stationary phase film (WCOT - Wall-Coated Open Tubular). Typical lengths span 15 to 60 meters with internal diameters from 0.10 to 0.53 mm, generating 100,000+ theoretical plates.',
      descriptionAr:
        'العمود الشعري هو قلب الفصل الكروماتوغرافي في جهاز GC. مصنوع من السيليكا المنصهرة عالية النقاوة ملفوفة حول قفص معدني ومحمية بغلاف خارجي من البوليميد المقاوم للحرارة. يُبطن جداره الداخلي بطبقة مجهرية فائقة الرقة (0.1 إلى 5.0 ميكرومتر) من الطور الساكن السائل المترابط كيميائياً (WCOT). تتراوح أطوال الأعمدة بين 15 إلى 60 متراً بقطر داخلي من 0.10 إلى 0.53 مم، وتولد ما يزيد عن 100,000 صفيحة نظرية للفصل الفائق.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Capillary Open Tubular Separation Column',
          titleAr: 'عمود الفصل الشعري الأنبوبي المفتوح',
          briefEn: 'High-efficiency chromatographic column delivering superior resolution over packed columns.',
          briefAr: 'عمود فصل كروماتوغرافي فائق الكفاءة يتفوق جذرياً على الأعمدة المحشوة التقليدية.',
          explanationEn:
            'Unlike HPLC columns which are packed beds with high flow resistance, GC capillary columns are open tubes. Carrier gas travels down the unobstructed open core with minimal pressure drop, allowing the use of extraordinary lengths (up to 100 meters) to resolve hundreds of closely related isomers and hydrocarbons.',
          explanationAr:
            'على عكس أعمدة HPLC التي تكون محشوة وتولد مقاومة عالية لتدفق السائل، تتميز أعمدة GC الشعرية بأنها مفتوحة من الداخل بدون حشوة. يتدفق الغاز الحامل في التجويف المفتوح بمقاومة منخفضة جداً، مما يسمح باستخدام أطوال هائلة (حتى 60-100 متر) قادرة على فصل مئات المركبات المتماثلة والمتطابقة في الوزن الجزيئي.',
          bulletPointsEn: [
            'Non-Polar Phases: 100% Dimethylpolysiloxane (DB-1, HP-1) for boiling-point separation (petroleum, solvents).',
            'Intermediate Polar: 5% Phenyl-methylpolysiloxane (HP-5ms, DB-5) for general GC/MS screening.',
            'Polar Phases: Polyethylene Glycol / Carbowax (DB-Wax, HP-INNOWax) for alcohols, fatty acids (FAMEs), and flavors.',
            'Chiral Phases: Cyclodextrin derivatives for optical enantiomer resolution in pharmaceuticals.'
          ],
          bulletPointsAr: [
            'الأطوار غير القطبية: 100% ثنائي ميثيل بولي سيلوكسان (DB-1/HP-1) للفصل حسب درجة الغليان (المشتقات النفطية).',
            'الأطوار متوسطة القطبية: 5% فينيل ميثيل بولي سيلوكسان (HP-5ms/DB-5) للفحص العام وتطبيقات GC-MS.',
            'الأطوار القطبية: بولي إيثيلين جلايكول Carbowax (DB-Wax) لفصل الكحوليات، استرات الأحماض الدهنية، والعطور.',
            'الأطوار الكيرالية: مشتقات السيكلودكسترين لفصل المتماكبات الفراغية الضوئية في الصناعات الدوائية.'
          ]
        },
        {
          id: 'safety',
          labelEn: 'Handling & Safety',
          labelAr: 'احتياطات التعامل والسلامة',
          iconName: 'ShieldCheck',
          titleEn: 'Fused Silica Fragility & Thermal Limits',
          titleAr: 'هشاشة السيليكا وحدود الأمان الحرارية',
          briefEn: 'Prevent scratching outer polyimide cladding and observe maximum operating temperatures.',
          briefAr: 'حماية غلاف البوليميد من الخدش والالتزام بالحد الأقصى لدرجة حرارة الطور الساكن.',
          explanationEn:
            'A scratch to the polyimide cladding causes instantaneous column snapping due to high internal silica tension. Always check column maximum isothermal and programmed temperature limits printed on the box.',
          explanationAr:
            'أي خدش لغلاف البوليميد الخارجي يتسبب في كسر العمود الشعري فوراً بسبب التوتر الداخلي العالي للسيليكا. يجب دائماً التقيد بالحد الأقصى لدرجة الحرارة (Isothermal/Programmed Max Temp) المطبوعة على العمود لمنع احتراق الطور الساكن.'
        }
      ]
    },

    // 7. FLAME IONIZATION DETECTOR (FID)
    {
      id: 'fid_detector',
      nameEn: 'Flame Ionization Detector (FID)',
      nameAr: 'كاشف تأين اللهب (FID - Flame Ionization Detector)',
      subtitleEn: 'Mass-sensitive carbon combustor with hydrogen-air micro-flame and cylindrical ion collector',
      subtitleAr: 'كاشف احتراق هيدروجيني حساس لكتلة الكربون مع لهب ميكروي ومجمع أيونات أسطواني',
      roleType: 'core',
      visualKey: 'fid_detector',
      mechanicalAnimation: true,
      descriptionEn:
        'The Flame Ionization Detector (FID) is the most widespread and robust detector in gas chromatography. As column effluent mixes with Hydrogen and Air at the jet tip, an ignited micro-flame pyrolyzes carbon-containing organic molecules into CHO+ cations. An electric polarizing voltage drives these ions toward a cylindrical collector electrode, generating a picoampere current directly proportional to carbon mass flow.',
      descriptionAr:
        'كاشف تأين اللهب (FID) هو الكاشف الأكثر انتشاراً وموثوقية في كروماتوغرافيا الغاز. عندما يخرج الغاز من العمود يمتزج مع الهيدروجين والهواء عند فوهة الكاشف، ويحترق في لهب ميكروي يؤدي لتكسير المركبات العضوية وتأيين ذرات الكربون إلى أيونات موجبة (CHO+). يوجه جهد كهربائي قطبي هذه الأيونات نحو قطب جامع أسطواني، مولداً تياراً كهربائياً دقيقاً (بالبيكو أمبير) يتناسب طرداً مع كتلة الكربون المحترقة بدقة فائقة.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'BookOpen',
          titleEn: 'Working Principle of GC-FID',
          titleAr: 'مبدأ عمل كاشف تأين اللهب الكروماتوغرافي',
          briefEn: 'Rugged universal detector responding to virtually all organic carbon compounds.',
          briefAr: 'كاشف عالمي شديد التحمل يستجيب لجميع المركبات العضوية المحتوية على الكربون تقريباً.',
          explanationEn:
            'FID exhibits an immense linear dynamic range (10^7), meaning it can accurately quantify trace components at parts-per-billion (ppb) levels in the exact same run as major percentage components. It does not respond to common inorganic gases (H2O, CO, CO2, N2, O2, noble gases), making it insensitive to moisture and carrier gas impurities.',
          explanationAr:
            'يتميز كاشف FID بمدى استجابة خطي هائل يصل إلى (10 أس 7)، مما يتيح له قياس مكونات شحيحة جداً بمستوى أجزاء بالمليار (ppb) والمكونات الرئيسية المركزة في نفس شوط الحقن. كما أنه خامل ولا يستجيب للغازات غير العضوية مثل (الماء، الأكسجين، النيتروجين، ثاني أكسيد الكربون، الغازات النبيلة)، مما يجعله محصناً ضد رطوبة العينة.',
          bulletPointsEn: [
            'Gases Required: Hydrogen (typically 30–40 mL/min), Air (300–400 mL/min), and Makeup gas (25–30 mL/min).',
            'Ignition System: Automated glow plug coil or spark igniter with flameout auto-reignite sensor.',
            'Linear Dynamic Range: 10^7, the widest of any commercial chromatographic detector.',
            'Destructive Detector: Sample is completely incinerated in the flame and vented safely.'
          ],
          bulletPointsAr: [
            'الغازات المشغلة: هيدروجين (30-40 مل/دقيقة)، هواء نقي (300-400 مل/دقيقة)، وغاز تعويضي (25-30 مل/دقيقة).',
            'نظام الإشعال: شمعة توهج أوتوماتيكية مع مجس إعادة إشعال آلي فور انطفاء اللهب.',
            'المدى الديناميكي الخطي: 10^7 وهو الأوسع بين جميع الكواشف الكروماتوغرافية التجارية.',
            'كاشف متلف للعينة (Destructive): تحترق العينة كلياً داخل اللهب وتطرد عبر مدخنة الكاشف العلوية.'
          ]
        },
        {
          id: 'common_problems',
          labelEn: 'FID Troubleshooting',
          labelAr: 'تشخيص أعطال كاشف FID',
          iconName: 'AlertCircle',
          titleEn: 'Flameout & Jet Blockage Solutions',
          titleAr: 'حلول انطفاء اللهب وانسداد فوهة الكاشف',
          briefEn: 'Diagnosing ignition failures, condensation in detector chimney, and dirty jets.',
          briefAr: 'تشخيص أسباب فشل الإشعال وتكاثف الرطوبة وتلوث فوهة الكاشف النفاثة.',
          explanationEn:
            'FID issues usually stem from incorrect fuel gas stoichiometry, water condensation inside the cold chimney, or sample soot accumulating on the jet nozzle and collector ring.',
          explanationAr:
            'تنتج معظم أعطال كاشف FID عن اختلال نسبة غازي الهيدروجين والهواء، أو تكاثف قطرات الماء داخل المدخنة الباردة، أو تراكم السخام ورواسب العينات على الفوهة النفاثة والقطب الجامع.',
          troubleshooting: [
            {
              problem: 'FID Flame will not light or immediately goes out after ignition click',
              problemAr: 'فشل إشعال لهب FID أو انطفائه فور صدور صوت الإشعال (Flameout)',
              possibleCauses: [
                'Incorrect Hydrogen:Air flow ratio (too lean or too rich)',
                'Detector temperature set too low (< 150°C) causing water condensation',
                'Blocked jet nozzle or column pushed too high into the jet'
              ],
              possibleCausesAr: [
                'نسبة خلط الهيدروجين إلى الهواء غير صحيحة (يجب أن تكون تقريباً 1:10)',
                'حرارة الكاشف مضبوطة أقل من 150°C مما يسبب تكاثف بخار الماء الناتج عن الاحتراق وإطفاء اللهب',
                'انسداد فوهة الكاشف (Jet) أو إدخال العمود مسافة زائدة داخل الفوهة'
              ],
              consequences: [
                'System pauses run queue with "Flame Ignition Failed" safety interlock',
                'Zero signal response'
              ],
              consequencesAr: [
                'توقف الجهاز عن حقن العينات مع إشعار أمان بفشل إشعال اللهب',
                'انعدام الإشارة والبيانات الكروماتوغرافية تماماً'
              ],
              verificationSteps: [
                'Confirm detector temp is at least 250°C before attempting ignition',
                'Hold a cold mirror or shiny wrench over the FID chimney to verify water condensation (proof flame is lit)',
                'Clean jet with specialized cleaning wire or ultrasonic solvent bath'
              ],
              verificationStepsAr: [
                'التأكد من رفع حرارة الكاشف إلى 250°C على الأقل لتبخير ماء الاحتراق قبل محاولة الإشعال',
                'وضع مرآة أو سطح معدني بارد فوق مدخنة الكاشف لملاحظة تكثف قطرات الماء (إثبات عمل اللهب)',
                'تنظيف الفوهة بسلك التسليك المخصص أو بحمام الموجات فوق الصوتية'
              ]
            }
          ]
        }
      ]
    },

    // 8. MASS SPECTROMETER (GC-MS) / TCD
    {
      id: 'tcd_ms_detector',
      nameEn: 'Mass Spectrometer (GC-MS) / TCD',
      nameAr: 'مطياف الكتلة (GC-MS) / كاشف الناقلية الحرارية (TCD)',
      subtitleEn: 'Hyphenated structural elucidation & universal non-destructive permanent gas analysis',
      subtitleAr: 'التحليل الهيكلي الجزيئي المتقدم والتعرف الطيفي / كاشف الغازات الدائمة غير المتلف',
      roleType: 'optional_config',
      visualKey: 'tcd_ms_detector',
      mechanicalAnimation: true,
      descriptionEn:
        'When coupled to a Single Quadrupole, Triple Quadrupole (GC-MS/MS), or High-Resolution Time-of-Flight mass spectrometer, GC provides unequivocal molecular identification through electron ionization (EI 70 eV) and NIST spectral library matching. Alternatively, the Thermal Conductivity Detector (TCD) provides universal, non-destructive detection of permanent gases (H2, O2, N2, CO, CH4).',
      descriptionAr:
        'عند ربط جهاز GC مع مطياف الكتلة (Single Quadrupole أو Triple Quadrupole GC-MS/MS)، يتحول الجهاز إلى أداة تحديد جزيئي قطعية عبر التأيين الإلكتروني (EI 70 eV) ومطابقة البصمة الطيفية مع مكتبات الأطياف العالمية (NIST/Wiley). وبدلاً من ذلك، يوفر كاشف الناقلية الحرارية (TCD) كشفاً عالمياً غير متلف للغازات الدائمة مثل الهيدروجين والأكسجين وأول أكسيد الكربون والميثان.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'Dna',
          titleEn: 'GC-MS Hyphenation & Spectral Libraries',
          titleAr: 'تقنية GC-MS ومكتبات الأطياف الجزيئية',
          briefEn: 'The definitive gold standard for forensic, environmental, and unknown compound identification.',
          briefAr: 'المعيار الذهبي القاطع في الطب الشرعي والسموم وتحديد المركبات المجهولة.',
          explanationEn:
            'In GC-MS, column effluent enters a high-vacuum chamber (10^-5 Torr) via a heated transfer line. An electron beam impacts molecules, creating reproducible fragmentation fingerprints. The quadrupole mass filter scans mass-to-charge ratios (m/z 10 to 1050), allowing spectral deconvolution and unambiguous confirmation.',
          explanationAr:
            'في جهاز GC-MS، ينتقل الغاز الخارج من العمود عبر خط نقل مسخن إلى حجرة مفرغة من الهواء بتفريغ فائق (10^-5 تور). تقصف حزمة الإلكترونات جزيئات العينة، فتتفتت إلى أيونات ذات نمط تشظٍ مميز كبصمة الإصبع، ويقوم فلتر الكتلة الرباعي بمسح نسب الكتلة إلى الشحنة (m/z) للتعرف الفوري على هوية المركب.',
          bulletPointsEn: [
            'Electron Ionization (EI): Standard 70 eV produces standardized spectra matchable against NIST libraries.',
            'Chemical Ionization (CI): Soft ionization preserving molecular ion (M+H)+ for molecular weight confirmation.',
            'SIM Mode (Selected Ion Monitoring): Ultra-high sensitivity for target trace quantitation (femtogram levels).',
            'TCD Alternative: Universal, non-destructive, measures thermal conductivity changes against reference carrier gas.'
          ],
          bulletPointsAr: [
            'التأيين الإلكتروني (EI 70 eV): يولد أطيافاً قياسية دولية متطابقة مع مكتبة NIST.',
            'التأيين الكيميائي (CI): تأيين لطيف يحافظ على الأيون الجزيئي لإثبات الوزن الجزيئي الدقيق.',
            'نمط مراقبة الأيونات المختارة (SIM): حساسية فائقة لقياس تراكيز المواد السامة والشحيحة بمستوى الفيمتوغرام.',
            'كاشف الناقلية الحرارية TCD: كاشف غير متلف يقيس التغير في التوصيل الحراري وهو الأساسي للغازات الدائمة.'
          ]
        }
      ]
    },

    // 9. ELECTROMETER & CHROMATOGRAPHY DATA SYSTEM (CDS)
    {
      id: 'electrometer_data',
      nameEn: 'Electrometer & Chromatography Workstation (CDS)',
      nameAr: 'مقياس التيار ومحطة معالجة البيانات الكروماتوغرافية (CDS)',
      subtitleEn: 'Ultra-low-noise transimpedance amplifier and 24-bit ADC digital integration workstation',
      subtitleAr: 'مضخم تيار منخفض الضوضاء ومحول رقمي 24-بت مع برمجيات التحليل والتكامل الرياضي',
      roleType: 'core',
      visualKey: 'electrometer_data',
      mechanicalAnimation: false,
      descriptionEn:
        'The electrometer board converts tiny picoampere collector currents into voltage signals with low-noise 24-bit analog-to-digital conversion (ADC). The Chromatography Data System (CDS) workstation computes peak areas, baseline drift correction, signal-to-noise ratios, calibration curves, and system suitability parameters according to international pharmacopeias.',
      descriptionAr:
        'تقوم لوحة مقياس التيار (Electrometer) بتحويل التيارات الكهربائية المجهرية (بالبيكو أمبير) القادمة من الكاشف إلى إشارات جهد رقمية عبر محول تناظري-رقمي (ADC) عالي الحساسية بدقة 24-بت. وتتولى محطة العمل الحاسوبية (CDS) معالجة الإشارة وحساب مساحات وارتفاعات القمم الكروماتوغرافية، ومنحنيات المعايرة الكمية، واختبارات كفاءة النظام المعتمدة دستورياً.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition',
          labelAr: 'التعريف العلمي',
          iconName: 'Activity',
          titleEn: 'Data Acquisition & Quantitation Software',
          titleAr: 'اكتساب البيانات وحساب التراكيز الكروماتوغرافية',
          briefEn: 'Digital processing of detector signals into calibrated quantitative analytical reports.',
          briefAr: 'المعالجة الرقمية لإشارات الكواشف وإصدار تقارير التحليل الكمي والنوعي المعتمدة.',
          explanationEn:
            'High sampling rates (up to 200 Hz) ensure sharp fast-GC peaks with widths under 1 second are accurately profiled with at least 20–30 data points across the peak profile.',
          explanationAr:
            'تتيح معدلات أخذ العينات السريعة (حتى 200 هرتز) رسم القمم الضيقة جداً في تقنيات Fast-GC بدقة متناهية مع تسجيل 20 إلى 30 نقطة قياس لكل قمة كروماتوغرافية لضمان التكامل الرياضي الصحيح.'
        }
      ]
    },

    // 10. LAB GAS GENERATORS
    {
      id: 'gas_generators',
      nameEn: 'Laboratory High-Purity Gas Generators',
      nameAr: 'مولدات الغازات المخبرية عالية النقاوة (Gas Generators)',
      subtitleEn: 'On-demand generation of zero-air, high-purity hydrogen (PEM cell), and ultra-pure nitrogen',
      subtitleAr: 'إنتاج غازات الهيدروجين والنتروجين والهواء النقي بالموقع وفق الطلب بتقنية خلايا PEM',
      roleType: 'optional_config',
      visualKey: 'carrier_gas',
      mechanicalAnimation: true,
      descriptionEn:
        'Modern laboratories increasingly replace heavy high-pressure gas cylinders with automated on-demand generators. Proton Exchange Membrane (PEM) water electrolyzers produce 99.9999% pure Hydrogen at safe pressures without storing large explosive gas volumes, while catalytic zero-air generators remove all hydrocarbons for FID air supply.',
      descriptionAr:
        'تستبدل المختبرات الحديثة اسطوانات الغازات المضغوطة بمولدات غازات ذكية تنتج الغاز في الموقع حسب الطلب. تقوم خلايا التحليل الكهربائي للماء (PEM Cell) بتوليد غاز الهيدروجين بنقاوة 99.9999% وضغط آمن دون الحاجة لتخزين كميات ضخمة من الغاز القابل للاشتعال، بينما توفر مولدات الهواء الصفري (Zero Air) هواءً خالياً تماماً من الهيدروكربونات لتشغيل كواشف FID.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition & Safety',
          labelAr: 'التعريف العلمي ومزايا الأمان',
          iconName: 'Sparkles',
          titleEn: 'Cylinder-Free Laboratory Gas Generation',
          titleAr: 'توليد الغازات الآمن بالمختبر والاستغناء عن الاسطوانات',
          briefEn: 'Safe, continuous, high-purity gas generation eliminating cylinder storage risks.',
          briefAr: 'توليد مستمر وآمن للغازات فائقة النقاء يلغي مخاطر انفجار ونقل الاسطوانات الثقيلة.',
          explanationEn:
            'Storing large hydrogen cylinders inside analytical laboratories carries severe explosion risks. A PEM generator stores less than 200 mL of hydrogen at any given instant and automatically shuts down if a leak is sensed down the GC line.',
          explanationAr:
            'يمثل تخزين اسطوانات الهيدروجين المضغوطة داخل المختبر خطراً كبيراً في حال حدوث تسرب أو حريق. يخزن مولد PEM أقل من 200 مل من الهيدروجين في أي لحظة وينطفئ آلياً خلال أجزاء من الثانية في حال استشعار أي تسرب أو هبوط في ضغط خط GC.'
        }
      ]
    }
  ]
};
