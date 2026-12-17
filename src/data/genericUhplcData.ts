import { Instrument, Component } from '../types/models';

export const GENERIC_UHPLC_DATA: Instrument = {
  id: 'generic_uhplc',
  nameEn: 'UHPLC System (Ultra-High Performance)',
  nameAr: 'نظام كروماتوغرافيا السائل فائقة الأداء UHPLC',
  techniqueEn: 'Ultra-High Performance Liquid Chromatography (UHPLC / UPLC)',
  techniqueAr: 'كروماتوغرافيا السائل فائقة الأداء والضغط العالي (UHPLC / UPLC)',
  taglineEn: 'Sub-2-micron particle chromatography at up to 1500 bar.',
  taglineAr: 'فصل كروماتوغرافي فائق السرعة بجسيمات تحت 2 ميكرون وضغوط تصل إلى 1500 بار.',
  descriptionEn:
    'Ultra-High Performance Liquid Chromatography (UHPLC) is the advanced technological evolution of conventional HPLC. By utilizing sub-2-micron (< 2 µm) stationary phase particles, UHPLC dramatically flattens the Van Deemter resistance-to-mass-transfer curve, allowing mobile phase linear velocities 5 to 10 times higher without sacrificing chromatographic resolution. Operating at pressures up to 1,200 - 1,500 bar (17,400 - 22,000 psi) with ultra-low dispersion nano-bore fluidics (< 3-5 µL extra-column volume), UHPLC shortens run times from 30 minutes to under 2 minutes, reduces solvent consumption by up to 90%, and provides sub-second peak widths with unprecedented sensitivity.',
  descriptionAr:
    'كروماتوغرافيا السائل فائقة الأداء (UHPLC) هي التطور التكنولوجي والثوري لتقنية HPLC التقليدية. من خلال استخدام حبيبات طور ساكن دقيقة للغاية تحت 2 ميكرون (Sub-2-micron عادة 1.7 - 1.8 µm)، تؤدي تقنية UHPLC إلى تسطيح منحنى فان ديمتر (Van Deemter) لمقاومة انتقال المادة، مما يتيح مضاعفة سرعة التدفق الخطي 5 إلى 10 مرات دون أي فقدان لكفاءة الفصل الكروماتوغرافي أو عدد الصفائح النظرية. يعمل الجهاز بضغوط فائقة تصل إلى 1200 - 1500 بار (أكثر من 21,700 رطل/بوصة مربعة)، ومسارات هيدروليكية ذات حجم تشتت خارجي فائق الصغر (< 3-5 ميكرولتر)، مما يختزل زمن التحليل من نصف ساعة إلى دقيقتين فقط، ويقلل استهلاك المذيبات العضوية بنسبة 90%، مع توليد قمم كروماتوغرافية حادة جداً وحساسية كشف استثنائية.',
  workflowStepsEn: [
    'Degassed Micro-Eluent Reservoirs',
    'Ultra-Low Dispersion Vacuum Degasser (Teflon AF)',
    'Dual Binary High-Pressure Pump (1500 bar, Ceramic Plungers)',
    'High-Pressure Dynamic Micro-Mixer (35-100 µL)',
    'Flow-Through Needle (FTN) High-Pressure Autosampler',
    'Thermostatted Column Oven with Active Eluent Pre-Heating',
    'Sub-2-Micron Capillary Column (1.7 µm C18, 2.1 mm ID)',
    'Total Internal Reflection Light-Pipe DAD Detector (240 Hz)',
    'Smart CDS Data Processing & Automated Method Transfer'
  ],
  workflowStepsAr: [
    'خزانات الطور المتحرك فائقة النقاوة (UHPLC Grade)',
    'وحدة إزالة الغازات الميكروية ذات التشتت المنخفض (Teflon AF)',
    'مضخة ثنائية للضغط الفائق (1500 بار بكباسات سيراميك)',
    'الخلاط الهيدروليكي فائق الدقة (Dynamic Micro-Mixer)',
    'حاقن العينات الآلي بنظام الإبرة المستمرة (FTN Autosampler)',
    'حجرة الأعمدة الحرارية المزودة بنظام التسخين النشط للمذيب',
    'عمود الفصل فائق الكفاءة بحبيبات تحت 2 ميكرون (1.7 µm)',
    'كاشف مصفوفة الصمامات الضوئية ذو أنبوب الضوء (Light-Pipe 240 Hz)',
    'محطة معالجة البيانات الكروماتوغرافية والتحويل الآلي للطرق'
  ],
  structuralHotspots: [
    {
      id: 'spot_uhplc_eluent',
      componentId: 'uhplc_mobile_phase',
      labelEn: 'UHPLC Solvent Reservoir',
      labelAr: 'خزانات المذيبات فائقة النقاوة',
      roleType: 'core',
      x: 0.123,
      y: 0.215,
    },
    {
      id: 'spot_uhplc_degasser',
      componentId: 'uhplc_degasser',
      labelEn: 'Teflon AF Micro-Degasser',
      labelAr: 'وحدة إزالة الغازات الميكروية',
      roleType: 'core',
      x: 0.123,
      y: 0.438,
    },
    {
      id: 'spot_uhplc_pump',
      componentId: 'uhplc_pump',
      labelEn: '1500-Bar Dual Binary Pump',
      labelAr: 'مضخة الضغط الفائق (1500 بار)',
      roleType: 'core',
      x: 0.323,
      y: 0.410,
    },
    {
      id: 'spot_uhplc_mixer',
      componentId: 'uhplc_micro_mixer',
      labelEn: 'High-Pressure Micro-Mixer',
      labelAr: 'الخلاط الميكروي عالي الضغط',
      roleType: 'core',
      x: 0.475,
      y: 0.410,
    },
    {
      id: 'spot_uhplc_autosampler',
      componentId: 'uhplc_autosampler',
      labelEn: 'FTN High-Pressure Autosampler',
      labelAr: 'حاقن العينات عالي الضغط FTN',
      roleType: 'core',
      x: 0.614,
      y: 0.528,
    },
    {
      id: 'spot_uhplc_fittings',
      componentId: 'uhplc_capillaries',
      labelEn: 'Zero-Dead-Volume Viper Fittings',
      labelAr: 'أنابيب وتوصيلات التشتت الصفري Viper',
      roleType: 'core',
      x: 0.702,
      y: 0.347,
    },
    {
      id: 'spot_uhplc_oven',
      componentId: 'uhplc_column_oven',
      labelEn: 'Active Pre-Heating Column Oven',
      labelAr: 'حجرة العمود ذات التسخين النشط',
      roleType: 'core',
      x: 0.823,
      y: 0.278,
    },
    {
      id: 'spot_uhplc_column',
      componentId: 'uhplc_column',
      labelEn: 'Sub-2-Micron Column (1.7 µm)',
      labelAr: 'عمود الفصل الكروماتوغرافي (1.7 ميكرون)',
      roleType: 'core',
      x: 0.823,
      y: 0.363,
    },
    {
      id: 'spot_uhplc_detector',
      componentId: 'uhplc_detector',
      labelEn: 'Light-Pipe DAD Detector (240 Hz)',
      labelAr: 'كاشف DAD فائق السرعة ذو أنبوب الضوء',
      roleType: 'core',
      x: 0.823,
      y: 0.653,
    },
    {
      id: 'spot_uhplc_workstation',
      componentId: 'uhplc_workstation',
      labelEn: 'Smart CDS & Method Transfer Engine',
      labelAr: 'محطة البيانات ومحرك تحويل الطرق الآلي',
      roleType: 'core',
      x: 0.818,
      y: 0.885,
    },
  ],
  components: [
    {
      id: 'uhplc_pump',
      nameEn: '1500-Bar Dual Binary High-Pressure Pump',
      nameAr: 'مضخة الضغط الفائق الثنائية (1500 بار / 22,000 psi)',
      subtitleEn: 'Independent High-Torque Drives with Active Compressibility',
      subtitleAr: 'محركات دفع مستقلة مع تعويض نشط لانضغاطية المذيبات',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'The UHPLC pump is a masterpiece of precision engineering designed to deliver pulsation-free solvent delivery at operational pressures up to 1,500 bar (22,000 psi). Unlike conventional HPLC quaternary pumps that mix solvents at low pressure using proportional valves, UHPLC systems employ high-pressure binary mixing where two independent dual-plunger pumps feed solvent A and solvent B into a high-pressure dynamic micro-mixer. Equipped with sapphire or ceramic plungers, diamond-coated DLC seals, and active digital pressure transducers with sub-millisecond feedback loops, this pump ensures flow rate accuracy of ±0.05% even at micro-flow rates of 0.05 - 2.0 mL/min.',
      descriptionAr:
        'تعد مضخة الـ UHPLC قمة الهندسة الدقيقة المصممة لضخ المذيبات بانسيابية مطلقة وبدون أي نبضات هيدروليكية عند ضغوط تشغيلية تصل إلى 1500 بار (أكثر من 22,000 رطل/بوصة مربعة). على خلاف مضخات HPLC التقليدية الرباعية التي تخلط المذيبات عند الضغط المنخفض، تعتمد منظومات UHPLC على الخلط الثنائي عالي الضغط (Binary High-Pressure Mixing)، حيث تقوم مضختان مستقلتان مزودتان بكباسات سيراميكية فائقة الصلابة بطرد المذيبين A و B مباشرة إلى خلاط ميكروي عالي الضغط. وتضمن المستشعرات الرقمية المدمجة تعويض انضغاطية المذيبات بصورة آنية مما يحقق دقة تدفق تصل إلى ±0.05% حتى عند معدلات تدفق ميكروية متناهية الصغر.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Definition & Pressure Physics',
          labelAr: 'التعريف وفيزياء الضغط العالي',
          iconName: 'Gauge',
          titleEn: '1500-Bar Binary Fluid Delivery Engine',
          titleAr: 'محرك ضخ المذيبات فائق الضغط حتى 1500 بار',
          briefEn: 'High-pressure binary delivery engine engineered for sub-2µm columns.',
          briefAr: 'وحدة الضخ الأساسية المصممة للتغلب على المقاومة الهيدروليكية لحبيبات الطور الساكن فائقة الصغر.',
          explanationEn:
            'According to the Darcy-Kozeny-Carman relationship, the hydraulic pressure drop across a packed chromatographic column is inversely proportional to the square of the particle diameter: ΔP ∝ 1/(dp^2). Reducing particle size from standard 5 µm to 1.7 µm causes a nearly 9-fold increase in column backpressure for the same column length and linear flow velocity. The UHPLC pump generates up to 1,500 bar to easily overcome this flow resistance, driving solvents through tightly packed capillary beds without cavitation, seal degradation, or flow stalling.',
          explanationAr:
            'وفقاً لمعادلة دارسي-كوزيني-كارمان الهيدروليكية، يتناسب انخفاض الضغط (ΔP) عبر العمود الكروماتوغرافي عكساً مع مربع قطر الحبيبة: ΔP ∝ 1/(dp^2). وبناءً عليه، فإن تقليص حجم الحبيبات من 5 ميكرون (في الـ HPLC) إلى 1.7 ميكرون (في الـ UHPLC) ينتج عنه زيادة تقارب 9 أضعاف في الضغط الراجع (Backpressure) عند نفس طول العمود وسرعة التدفق. تم تصميم مضخة UHPLC لإنتاج ضغوط تصل إلى 1500 بار للتغلب على هذه المقاومة الشديدة وسحب المذيب عبر الحشوة دون أي توقف أو تلف.',
          bulletPointsEn: [
            'Maximum operating pressure: 1,200 to 1,500 bar (17,400 to 22,000 psi).',
            'Flow rate range: 0.001 to 2.000 mL/min with 0.05% RSD precision.',
            'Dual independent high-pressure binary pump heads (zero gradient delay volume).',
            'Diamond-Like Carbon (DLC) coated plungers & high-density polymer seals.'
          ],
          bulletPointsAr: [
            'ضغط تشغيلي أقصى: 1200 إلى 1500 بار (أكثر من 22,000 رطل/بوصة مربعة).',
            'مجال معدل التدفق: 0.001 إلى 2.000 مل/دقيقة بدقة استثنائية RSD < 0.05%.',
            'نظام خلط ثنائي عالي الضغط يقلل زمن تأخر التدرج (Gradient Delay Volume).',
            'كباسات مغطاة بالكربون الشبيه بالألماس (DLC) وموانع تسرب بوليمرية فائقة المقاومة.'
          ]
        },
        {
          id: 'how_it_works',
          labelEn: 'Mechanism & Compressibility',
          labelAr: 'آلية العمل والتعويض النشط للانضغاطية',
          iconName: 'Activity',
          titleEn: 'Active Compressibility Compensation & Floating Pistons',
          titleAr: 'التعويض الرقمي لانضغاطية السوائل والمكابس العائمة',
          briefEn: 'Digital algorithms compensate for solvent compression at 1200+ bar.',
          briefAr: 'خوارزميات رقمية تعوض تقلص حجم المذيبات نتيجة الضغوط الهائلة لضمان ثبات التدفق.',
          explanationEn:
            'At pressures exceeding 1,000 bar, organic solvents (such as acetonitrile and methanol) compress by up to 10-15% of their initial volume. If uncompensated, this causes severe gradient distortion, retention time shifting, and flow pulsing. UHPLC pumps feature high-frequency digital pressure sensors that measure actual chamber pressure during each piston stroke, dynamically modulating the secondary motor speed to compensate for volume contraction in real time.',
          explanationAr:
            'عند ضغوط تتجاوز 1000 بار، تنضغط المذيبات العضوية مثل الأسيتونتريل والميثانول ويفقد حجمها ما بين 10% إلى 15% من قيمته الأصلية. وإذا لم يتم تعويض هذا النقص برمجياً، فإنه يؤدي إلى اضطراب تدرج المذيب، واهتزاز أزمنة الاحتفاظ، ونبضات في خط الأساس. تحتوي مضخات UHPLC على حساسات ضغط دقيقة تراقب الضغط داخل حجرة الكباس آلاف المرات في الثانية لضبط سرعة المحرك وتعويض انضغاط السائل فورياً.',
          bulletPointsEn: [
            'Real-time solvent compressibility compensation lookup library.',
            'Micro-volume active inlet and outlet check valves rated to 1500 bar.',
            'Secondary piston stroke pre-compression phase before opening into system.'
          ],
          bulletPointsAr: [
            'مكتبة رقمية مدمجة لخواص انضغاطية جميع المذيبات العضوية الشائعة.',
            'صمامات عدم رجوع ميكروية (Check Valves) من الياقوت والزركونيا تتحمل 1500 بار.',
            'مرحلة ضغط أولي للكباس الثانوي قبل فتح الصمام لمنع حدوث أي هبوط لحظي بالضغط.'
          ]
        }
      ]
    },
    {
      id: 'uhplc_column',
      nameEn: 'Sub-2-Micron Capillary Column (1.7 - 1.8 µm)',
      nameAr: 'عمود الفصل الكروماتوغرافي بحبيبات تحت 2 ميكرون (1.7 µm)',
      subtitleEn: 'High-Efficiency Superficially Porous & Core-Shell Chemistry',
      subtitleAr: 'تقنية الحبيبات المصمتة والمسامية الفائقة لإنتاج قمم حادة جداً',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'The sub-2-micron column is the heart and defining soul of the UHPLC revolution. By reducing particle diameter (dp) to 1.7 - 1.8 µm (compared to 5 µm in conventional HPLC), the Van Deemter C-term (mass transfer resistance) drops by nearly 9-fold, flattening the HETP curve at high linear velocities. This enables chromatographers to run at flow rates 3x to 5x higher without losing theoretical plates (N > 250,000 plates/meter). Column dimensions are typically 2.1 mm internal diameter and 50 to 100 mm in length, delivering complete baseline separations in 60 to 120 seconds.',
      descriptionAr:
        'يمثل عمود الفصل بحبيبات تحت 2 ميكرون القلب النابض والجوهر العلمي لثورة الـ UHPLC. بتقليص قطر الحبيبات إلى 1.7 - 1.8 ميكرون (مقارنة بـ 5 ميكرون في HPLC التقليدي)، ينخفض الحد C في معادلة فان ديمتر (مقاومة انتقال المادة) بمقدار 9 أضعاف تقريباً، مما يجعل منحنى الكفاءة مسطحاً تماماً عند السرعات العالية. يتيح ذلك للباحث مضاعفة سرعة التدفق 3 إلى 5 مرات دون فقدان كفاءة الفصل أو عدد الصفائح النظرية (تتجاوز 250,000 صفيحة/متر). وتأتي الأعمدة بقطر داخلي ميكروي 2.1 مم وأطوال 50 إلى 100 مم لتحقيق فصل كامل للمركبات في زمن قياسي بين 60 إلى 120 ثانية.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Van Deemter Physics',
          labelAr: 'معادلة فان ديمتر وتسطيح المنحنى',
          iconName: 'Sparkles',
          titleEn: 'Van Deemter Equation and Mass Transfer Resistance',
          titleAr: 'معادلة فان ديمتر (Van Deemter) وسرعة انتقال الكتلة',
          briefEn: 'Why sub-2µm particles allow 5x speed without losing resolution.',
          briefAr: 'التفسير الفيزيائي لقدرة الحبيبات الدقيقة على العمل بسرعات فائقة دون فقدان الكفاءة.',
          explanationEn:
            'The Van Deemter equation describes chromatographic band broadening: H = A + B/u + C*u. The C-term represents resistance to mass transfer inside the stationary phase pores, which is proportional to dp^2/Dm. With 5 µm HPLC particles, increasing mobile phase velocity (u) causes the C*u term to surge upward, making H large and destroying column resolution. With 1.7 µm UHPLC particles, the C-term is so small that the curve remains virtually flat at high velocities. Analysts can increase linear speed 5x, shrinking run times with identical or superior peak resolution.',
          explanationAr:
            'تصف معادلة فان ديمتر ظاهرة اتساع القمم الكروماتوغرافية: H = A + B/u + C*u، حيث يمثل الحد C مقاومة انتقال المادة داخل مسامات الحبيبات ويتناسب طردياً مع مربع قطر الحبيبة (dp^2). في الـ HPLC التقليدي (5 ميكرون)، يؤدي تسريع التدفق (u) إلى تصاعد الحد C*u بشكل حاد مما يقلل كفاءة الفصل ويدمر استبانة القمم. أما في الـ UHPLC (1.7 ميكرون)، فإن الحد C صغير جداً مما يجعل المنحنى شبه أفقي، وبالتالي يمكن تسريع الجريان 5 أضعاف دون أي تدهور في الاستبانة، مما يختزل زمن التحليل إلى جزء بسيط.',
          bulletPointsEn: [
            'Plate height (H) remains minimal even at high mobile phase linear velocities.',
            'Theoretical plate counts exceeding 250,000 to 300,000 plates/meter.',
            'High peak capacity (Pc > 200-400 in gradient mode) for complex samples.',
            'Sub-second peak widths (0.5 to 1.5 seconds at half-height).'
          ],
          bulletPointsAr: [
            'ارتفاع الصفيحة النظرية (H) يظل في أدنى مستوياته حتى مع السرعات العالية جداً.',
            'عدد الصفائح النظرية يتجاوز 250,000 إلى 300,000 صفيحة لكل متر.',
            'سعة قمم فائقة (Peak Capacity > 300) لفصل المزيجات الحيوية شديدة التعقيد.',
            'عرض القمة في منتصف الارتفاع لا يتجاوز 0.5 إلى 1.5 ثانية فقط.'
          ]
        },
        {
          id: 'materials',
          labelEn: 'Viscous Frictional Heating',
          labelAr: 'ظاهرة التسخين الاحتكاكي اللزج (Joule-Thomson)',
          iconName: 'Flame',
          titleEn: 'Viscous Dissipation & Radial Thermal Gradients',
          titleAr: 'التشتت اللزج والتدرج الحراري الشعاعي داخل العمود',
          briefEn: 'Frictional heat generated by pushing solvent through 1.7µm beds at 1200 bar.',
          briefAr: 'الحرارة الناتجة عن احتكاك جزيئات المذيب أثناء اندفاعها عبر الحشوة الضيقة عند 1200 بار.',
          explanationEn:
            'At pressures of 1,000 to 1,500 bar, pushing viscous solvents through a 1.7 µm packed bed generates significant frictional heat (viscous dissipation). Because column walls dissipate heat to the oven faster than the core, a radial temperature gradient develops across the column: the center is warmer than the wall. Since warmer mobile phase has lower viscosity and flows faster, a parabolic velocity profile forms, causing peak distortion and split peaks. UHPLC columns use narrower internal diameters (2.1 mm instead of 4.6 mm) to minimize radial temperature gradients.',
          explanationAr:
            'عند ضخ السوائل بضغط 1200 إلى 1500 بار عبر حبيبات 1.7 ميكرون، ينشأ احتكاك لزج هائل يولد حرارة داخل العمود. ونظراً لأن جدران العمود تفقد الحرارة أسرع من المركز، يتشكل تدرج حراري شعاعي (المركز أكثر سخونة من الأطراف). ولأن السائل الساخن تقل لزوجته ويجري أسرع، يندفع المركز بسرعة أكبر مما يؤدي لتشوه القمم الكروماتوغرافية وانشطارها. ولذلك تعتمد أعمدة UHPLC على أقطار داخلية ضيقة (2.1 مم بدلاً من 4.6 مم) لتسريع التبادل الحراري ومنع هذه الظاهرة.',
          bulletPointsEn: [
            'Narrow 2.1 mm column ID minimizes radial thermal differences.',
            'Requires active mobile phase pre-heating in the column oven compartment.',
            'Still-air column compartment mode reduces radial heat dissipation gradients.'
          ],
          bulletPointsAr: [
            'القطر الداخلي 2.1 مم يقلل التدرج الحراري الشعاعي مقارنة بأعمدة 4.6 مم.',
            'يتطلب نظام تسخين نشط للمذيب قبل دخوله رأس العمود لمطابقة درجات الحرارة.',
            'استخدام نمط الهواء الساكن (Still-Air) داخل الحجرة الحرارية لتقليل الفقد الحراري المفاجئ.'
          ]
        }
      ]
    },
    {
      id: 'uhplc_column_oven',
      nameEn: 'Thermostatted Column Compartment with Active Pre-Heating',
      nameAr: 'حجرة الأعمدة الحرارية المزودة بالتسخين النشط للمذيب',
      subtitleEn: 'Peltier Dual-Zone Thermal Control & Counter-Friction Technology',
      subtitleAr: 'تحكم حراري مزدوج بالبلتير لمقاومة التسخين الاحتكاكي',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'The UHPLC column compartment is engineered specifically to counteract the severe thermal effects of high-pressure friction. Featuring Peltier solid-state heating and cooling from 4°C to 100°C with ±0.05°C precision, it incorporates an active mobile phase pre-heater that raises the incoming eluent temperature to the exact column setpoint before entering the frit. Additionally, it offers selectable Still-Air and Forced-Air circulation modes to eliminate radial temperature gradients, preserving sharp symmetrical peaks even at maximum backpressures.',
      descriptionAr:
        'صُممت حجرة أعمدة UHPLC خصيصاً للتعامل مع التأثيرات الحرارية الناتجة عن احتكاك السوائل عند الضغوط الفائقة. تعتمد على شرائح بلتير (Peltier) للتسخين والتبريد من 4 إلى 100 مئوية بدقة ±0.05 مئوية، ومزودة بوحدة تسخين نشط دقيقة (Active Pre-Heater) تسخن المذيب أثناء تدفقه قبل وصوله إلى رأس العمود بدقة متناهية. كما تتيح التبديل بين نمط الهواء الساكن (Still-Air) ونمط الهواء المدفوع (Forced-Air) لمنع التدرج الحراري والحفاظ على استقامة وتناظر القمم.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Active Eluent Pre-Heating',
          labelAr: 'التسخين الأولي النشط للطور المتحرك',
          iconName: 'Thermometer',
          titleEn: 'Thermal Conditioning Technology',
          titleAr: 'تقنية المعالجة الحرارية المسبقة للمذيب',
          briefEn: 'Heats incoming solvent to exact column temperature in milliseconds.',
          briefAr: 'تسخين المذيب القادم في أجزاء من الثانية ليتطابق مع حرارة العمود الداخلية.',
          explanationEn:
            'When cold mobile phase from the autosampler enters a column heated to 60°C, the temperature mismatch creates thermal shock and severe peak distortion. In UHPLC, an ultra-low dispersion capillary pre-heater (internal volume < 1 µL) transfers heat instantly into the flowing stream without adding extra-column band broadening.',
          explanationAr:
            'عندما يدخل المذيب البارد القادم من الحاقن إلى عمود مسخن لدرجة 60 مئوية، يؤدي الفرق الحراري إلى صدمة حرارية وتشوه عنيف في شكل القمم. في الـ UHPLC، يتم استخدام أنبوب تسخين مسبق دقيق جداً بحجم يقل عن 1 ميكرولتر لنقل الحرارة آنياً دون التسبب في أي اتساع للقمم خارج العمود.',
          bulletPointsEn: [
            'Volume-optimized micro capillary pre-heaters (< 1 µL delay volume).',
            'Independent Peltier dual-zone heating and cooling (4°C to 100°C).',
            'RFID tag automatic column identification and history logging.'
          ],
          bulletPointsAr: [
            'أنابيب تسخين ميكروية بحجم ميت أقل من 1 ميكرولتر.',
            'تبريد وتسخين مزدوج بنظام بلتير من 4 إلى 100 درجة مئوية.',
            'حساسات RFID للتعرف التلقائي على العمود وتسجيل سجل الاستخدام والضغوط.'
          ]
        }
      ]
    },
    {
      id: 'uhplc_autosampler',
      nameEn: 'Flow-Through Needle (FTN) High-Pressure Autosampler',
      nameAr: 'حاقن العينات الآلي بنظام الإبرة المستمرة (FTN Autosampler)',
      subtitleEn: '1500-Bar Rotary Shear Valve with Sub-Microliter Injections',
      subtitleAr: 'صمام قص سيراميكي يتحمل 1500 بار مع حقن ميكروي فائق الدقة',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'In UHPLC, traditional pull-loop injection valves introduce intolerable extra-column dead volume (10-30 µL), completely destroying the sharp peaks produced by sub-2µm columns. The UHPLC autosampler solves this via Flow-Through Needle (FTN) technology: the injection needle itself remains an integral part of the high-pressure fluidic path during analysis. Equipped with a ceramic rotary shear valve rated to 1,500 bar and multi-solvent active needle washing, it delivers injection volumes from 0.1 µL to 20 µL with zero sample loss, injection cycle times under 15 seconds, and sample carryover below 0.001%.',
      descriptionAr:
        'في منظومات UHPLC، تتسبب صمامات الحقن التقليدية ذات الحلقة في إدخال حجوم ميتة هائلة (10 إلى 30 ميكرولتر) تتلف القمم الحادة الناتجة عن حبيبات الـ 1.7 ميكرون. يحل حاقن UHPLC هذه المعضلة عبر تقنية الإبرة المستمرة (Flow-Through Needle - FTN)، حيث تظل إبرة الحقن جزءاً دائماً من المسار الهيدروليكي عالي الضغط أثناء التحليل. ومع صمام دوار سيراميكي فائق الدقة يتحمل 1500 بار ونظام غسيل نشط متعدد المذيبات، يحقق الحاقن دقة حقن من 0.1 إلى 20 ميكرولتر بزمن دورة حقن لا يتجاوز 15 ثانية، ونسبة تلوث متبقٍ (Carryover) شبه معدومة أقل من 0.001%.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'FTN Fluidic Architecture',
          labelAr: 'المعمارية الهيدروليكية لتقنية FTN',
          iconName: 'Droplets',
          titleEn: 'Elimination of Dead Volume & Carryover',
          titleAr: 'إلغاء الحجم الميت والتلوث المتبقي بين العينات',
          briefEn: 'The needle stays in the flow path to sweep 100% of the sample into the column.',
          briefAr: 'تبقى إبرة الحقن داخل مسار التدفق لتجريف العينة بنسبة 100% دون أي فواقد.',
          explanationEn:
            'By incorporating the needle directly into the high-pressure mobile phase stream, mobile phase constantly sweeps through the entire sample path, eliminating dead pockets. High-speed dual robotic arms achieve 15-second injection cycles to keep pace with ultra-fast 1-minute chromatographic runs.',
          explanationAr:
            'من خلال دمج إبرة الحقن في المسار عالي الضغط، يقوم المذيب بكسح مجرى العينة بالكامل بشكل مستمر، مما يقضي على الجيوب الهيدروليكية الميتة. وتتيح الأذرع الروبوتية المزدوجة إتمام دورة الحقن في 15 ثانية فقط لتواكب التحاليل فائقة السرعة التي لا تتجاوز دقيقة أو دقيقتين.',
          bulletPointsEn: [
            'Operating pressure up to 1500 bar across ceramic stator and rotor faces.',
            'Injection precision RSD < 0.25% across 0.5 to 10 µL volumes.',
            'Active internal and external needle wash with up to 3 washing solvents.',
            'Sample capacity up to 768 vials or multiple 384-well microtiter plates.'
          ],
          bulletPointsAr: [
            'ضغط تشغيلي يصل إلى 1500 بار عبر أسطح سيراميكية فائقة الصقل.',
            'دقة حقن RSD < 0.25% لأحجام تتراوح بين 0.5 إلى 10 ميكرولتر.',
            'غسيل نشط داخلي وخارجي للإبرة باستخدام حتى 3 مذيبات غسيل مختلفة.',
            'سعة عينات ضخمة تصل إلى 768 فيال أو عدة ألواح 384-well microplates.'
          ]
        }
      ]
    },
    {
      id: 'uhplc_detector',
      nameEn: 'Light-Pipe Diode Array Detector (DAD) with 240 Hz Sampling',
      nameAr: 'كاشف مصفوفة الصمامات الضوئية ذو أنبوب الضوء (Light-Pipe DAD 240 Hz)',
      subtitleEn: 'Total Internal Reflection Optical Capillary with Ultra-Fast Acquisition',
      subtitleAr: 'خلية انعكاس كلي داخلي بحجم نانوي ومعدل قراءة يصل إلى 240 هرتز',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Detecting peaks in UHPLC presents two monumental optical challenges: chromatographic peaks are only 1 to 2 seconds wide (requiring acquisition rates of 80 to 240 Hz to capture at least 20-30 data points per peak), and flow cell volume must be reduced to < 1.0 - 2.0 µL to prevent extra-column dispersion. Conventional short-path cells lose sensitivity, but UHPLC Light-Pipe technology utilizes total internal reflection (like an optical fiber) with Teflon AF cladding, achieving a full 60 mm optical path length inside a microscopic 1.0 µL volume. This delivers 5x higher optical sensitivity without peak broadening.',
      descriptionAr:
        'يمثل الكشف الضوئي في تقنية UHPLC تحديين بصريين هائلين: الأول هو أن القمم الكروماتوغرافية ضيقة جداً (عرضها بين 1 إلى 2 ثانية فقط)، مما يتطلب سرعة التقاط ضوئي خارقة تتراوح بين 80 إلى 240 هرتز (240 نقطة في الثانية) لتسجيل 20 إلى 30 نقطة على الأقل عبر القمة لضمان دقة التكامل والمساحة. والتحدي الثاني هو ضرورة تقليص حجم خلية التدفق إلى أقل من 1.0 إلى 2.0 ميكرولتر لمنع تشتت القمم. ولتجنب فقدان الحساسية مع صغر الحجم، ابتكرت تقنية أنبوب الضوء (Light-Pipe Flow Cell) التي تعتمد على الانعكاس الداخلي الكلي مثل الألياف البصرية، مما يوفر مساراً ضوئياً طويلاً بطول 60 مم داخل حجم مجهري لا يتجاوز 1 ميكرولتر، موفرة حساسية تفوق 5 أضعاف دون أي اتساع للقمم.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Light-Pipe Optical Physics',
          labelAr: 'فيزياء أنبوب الضوء والانعكاس الكلي',
          iconName: 'Sparkles',
          titleEn: 'Total Internal Reflection (TIR) Waveguide Cell',
          titleAr: 'خلية الدليل الموجي بالانعكاس الداخلي الكلي (TIR)',
          briefEn: '60 mm optical path length inside a microscopic 1.0 µL capillary volume.',
          briefAr: 'مسار ضوئي بطول 60 مم داخل حجم مجهري لا يتعدى 1.0 ميكرولتر لزيادة الحساسية 5 أضعاف.',
          explanationEn:
            'By coating the silica capillary interior with amorphous fluoropolymer (Teflon AF) having a refractive index (n = 1.29) lower than water (n = 1.33), 100% of light undergoes total internal reflection down the liquid core without escaping. Beer-Lambert Law (A = ε·b·c) states absorbance is directly proportional to path length (b). The 60 mm path gives 6x higher absorbance than standard 10 mm HPLC cells, while the sub-microliter volume prevents extra-column dispersion.',
          explanationAr:
            'من خلال تبطين الأنبوب الشعري بمادة تفلون AF ذات معامل انكسار (1.29) أقل من الماء (1.33)، ينعكس 100% من الضوء كلياً داخل عمود السائل مثل كابل الألياف الضوئية دون أي تسرب. ووفقاً لقانون بير-لامبرت (A = ε·b·c)، فإن الامتصاص يتناسب طردياً مع طول المسار الضوئي (b). وبذلك يحقق مسار 60 مم امتصاصية أعلى بـ 6 أضعاف من خلية HPLC التقليدية (10 مم)، مع المحافظة على حجم نانوي يمنع تشتت القمم.',
          bulletPointsEn: [
            'Ultra-high sampling rate up to 240 Hz for sub-second peak integration.',
            'Light-pipe flow cell: 60 mm optical path length, 1.0 µL internal volume.',
            '1024-element photodiode array with dual deuterium & tungsten lamp source.',
            'Noise levels < ±3 µAU at 254 nm with zero baseline drift.'
          ],
          bulletPointsAr: [
            'معدل قراءة فائق السرعة يصل إلى 240 هرتز لتكامل دقيق للقمم اللحظية.',
            'خلية أنبوب الضوء: مسار ضوئي 60 مم مع حجم داخلي مجهري 1.0 ميكرولتر.',
            'مصفوفة ديودات بصرية بدقة 1024 عنصراً ومصادر إضاءة ديوتيريوم وتنغستن.',
            'مستوى تشويش منخفض جداً أقل من ±3 ميكرو وحدة امتصاصية دون أي انجراف.'
          ]
        }
      ]
    },
    {
      id: 'uhplc_capillaries',
      nameEn: 'Ultra-Low Dispersion Capillaries & Zero-Dead-Volume Fittings',
      nameAr: 'أنابيب وتوصيلات التشتت الصفري فائقة الدقة (Viper / MP35N)',
      subtitleEn: '75-100 µm ID Titanium / MP35N Capillaries with Finger-Tight ZDV Seals',
      subtitleAr: 'شعيرات معدنية بقطر 75 ميكرون وتوصيلات يدوية محكمة تتحمل 1500 بار',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'In conventional HPLC, connecting capillaries have internal diameters of 0.12 - 0.17 mm (120-170 µm) and introduce 20 - 40 µL of extra-column volume. In UHPLC, this level of dispersion would expand 1-second peaks into broad bands, completely erasing the benefits of sub-2µm columns. UHPLC systems mandate ultra-narrow capillary tubing (0.075 - 0.10 mm / 75-100 µm ID) manufactured from biocompatible MP35N alloy or titanium, connected with Zero-Dead-Volume (ZDV) fingertight fittings (such as Viper technology) that guarantee perfect tip-to-seat alignment without tools up to 1,500 bar.',
      descriptionAr:
        'في منظومات HPLC التقليدية، يتراوح القطر الداخلي لأنابيب التوصيل بين 0.12 إلى 0.17 مم، مما يولد حجماً ميتاً خارج العمود يصل إلى 20 - 40 ميكرولتر. وفي الـ UHPLC، كفيل هذا الحجم الميت بتحويل القمم الحادة ذات الثانية الواحدة إلى قمم عريضة متداخلة، مما يقضي على جدوى الحبيبات الدقيقة بالكامل. لذلك تفرض تقنية UHPLC استخدام شعيرات معدنية متناهية الضيق بقطر 75 إلى 100 ميكرون مصنوعة من سبائك MP35N فائقة المتانة أو التيتانيوم، مزودة بتوصيلات شد يدوي خالية من أي حجم ميت (Zero-Dead-Volume Viper Fittings) تحكم الإغلاق تماماً حتى 1500 بار دون الحاجة لأي مفاتيح ربط.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Extra-Column Band Broadening Physics',
          labelAr: 'فيزياء تشتت القمم خارج العمود الكروماتوغرافي',
          iconName: 'Activity',
          titleEn: 'Taylor-Aris Dispersion & Variance Additivity',
          titleAr: 'تشتت تايلور-أريس وجمع التباينات الكروماتوغرافية',
          briefEn: 'Total system variance equals column variance plus external variance.',
          briefAr: 'التباين الإجمالي لعرض القمة يساوي تباين العمود مضافاً إليه تباين الأنابيب والتوصيلات.',
          explanationEn:
            'Total peak variance is additive: σ^2_total = σ^2_column + σ^2_extracolumn. Because sub-2µm columns generate tiny peak variances (σ_column < 1-2 µL), any external dead volume in tubing, fittings, or flow cells will dominate peak width: σ_capillary ∝ r^4 * L / Dm. Decreasing capillary radius (r) from 120 µm to 75 µm reduces Taylor-Aris dispersion by nearly 6.5-fold, preserving the native resolution of the column.',
          explanationAr:
            'التباين الإجمالي لعرض القمة الكروماتوغرافية هو مجموع تراكمي: σ^2_total = σ^2_column + σ^2_extracolumn. ونظراً لأن أعمدة 1.7 ميكرون تولد قمم ذات تباين ضئيل جداً، فإن أي حجم ميت في التوصيلات سيهيمن على القمة ويشوهها: ويتناسب تشتت تايلور في الأنابيب طردياً مع القوة الرابعة لنصف القطر (r^4). وبناءً عليه، فإن تقليص القطر الداخلي من 120 إلى 75 ميكرون يقلل التشتت بأكثر من 6.5 أضعاف مما يحافظ على حدة القمم الأصلية.',
          bulletPointsEn: [
            'Total extra-column dispersion volume (Vext) < 3.0 µL (vs 20-40 µL in HPLC).',
            'Fingertight Viper connections eliminate operator ferrule tightening errors.',
            'Corrosion-resistant MP35N alloy withstands extreme pressures and pH 1-14.'
          ],
          bulletPointsAr: [
            'الحجم الميت الإجمالي للنظام بالكامل أقل من 3.0 ميكرولتر (مقارنة بـ 40 في HPLC).',
            'توصيلات Viper اليدوية تمنع أخطاء التركيب وتلف حلقات التثبيت.',
            'سبائك MP35N غير القابلة للصدأ تقاوم الضغوط القصوى والأس الهيدروجيني من 1 إلى 14.'
          ]
        }
      ]
    },
    {
      id: 'uhplc_mobile_phase',
      nameEn: 'Degassed Micro-Eluent Reservoirs & Filter Assemblies',
      nameAr: 'خزانات المذيبات فائقة النقاوة ومنظومة الفلترة الدقيقة',
      subtitleEn: 'UHPLC / LC-MS Grade Solvents with Sub-0.2 µm Titanium Filter Frits',
      subtitleAr: 'مذيبات نقية بمواصفات مطيافية الكتلة مع فلاتر تيتانيوم 0.2 ميكرون',
      roleType: 'core',
      visualKey: 'mobile_phase',
      descriptionEn:
        'Because UHPLC column frits have pore sizes of only 0.2 - 0.5 µm (to retain 1.7 µm particles), the slightest particulate contamination or solvent precipitation will instantly clog the column and spike pressure beyond 1500 bar. UHPLC mandates the exclusive use of LC-MS / UHPLC-grade solvents, vacuum filtration through 0.1 - 0.2 µm nylon or PTFE membrane filters, and titanium inlet sinkers with dual-stage degassing.',
      descriptionAr:
        'نظراً لأن فلاتر أعمدة UHPLC (Frits) تمتلك مسامات بالغة الصغر بين 0.2 إلى 0.5 ميكرون فقط (لحجز حبيبات الـ 1.7 ميكرون داخل العمود)، فإن أدنى شوائب دقيقة أو ترسبات ملحية في المذيب ستؤدي إلى انسداد فوري لرأس العمود وارتفاع كارثي في الضغط فوق 1500 بار. تفرض تقنية UHPLC استخدام مذيبات فائقة النقاوة بمستوى LC-MS / UHPLC Grade حصراً، وفلترة مسبقة عبر أغشية 0.1 - 0.2 ميكرون، وفلاتر غاطسة من التيتانيوم النقي.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Solvent Purity Requirements',
          labelAr: 'متطلبات نقاوة المذيبات والوقاية من الانسداد',
          iconName: 'Droplets',
          titleEn: 'Particulate Contamination & Column Frits',
          titleAr: 'تلوث الجسيمات وحماية فلاتر أعمدة الـ 1.7 ميكرون',
          briefEn: 'Why standard HPLC solvents cause immediate pressure clogging in UHPLC.',
          briefAr: 'لماذا تتسبب مذيبات HPLC العادية في انسداد فوري لأجهزة UHPLC.',
          explanationEn:
            'Particulates invisible to the naked eye that easily pass through 2 µm HPLC frits will accumulate on 0.2 µm UHPLC frits, leading to rapid overpressure shutdowns. Amber bottles with inert PTFE cap liners prevent biological bacterial growth in aqueous mobile phases.',
          explanationAr:
            'الشوائب الدقيقة غير المرئية بالعين المجردة التي تعبر بسهولة عبر فلاتر HPLC (2 ميكرون) تتراكم بسرعة على فلاتر UHPLC (0.2 ميكرون) مسببة ارتفاعاً سريعاً للضغط. وتُستخدم عبوات معتمة بأغطية خاملة لمنع نمو البكتيريا والفطريات في الأطوار المائية.',
          bulletPointsEn: [
            'Sub-0.2 µm pre-filtration required for all buffers and mobile phase components.',
            'LC-MS / UHPLC grade certified solvents with zero non-volatile residue.',
            'Titanium bottom sinker filters with integrated check-valve siphon prevention.'
          ],
          bulletPointsAr: [
            'فلترة مسبقة بمسامات 0.2 ميكرون لجميع المحاليل المنظمة والمذيبات.',
            'شهادة جودة LC-MS / UHPLC تضمن خلو المذيب من أي رواسب غير متطايرة.',
            'فلاتر غاطسة من التيتانيوم تمنع تسرب الجسيمات وتحمي صمامات المضخة.'
          ]
        }
      ]
    },
    {
      id: 'uhplc_degasser',
      nameEn: 'Teflon AF Micro-Volume Vacuum Degasser',
      nameAr: 'وحدة إزالة الغازات الميكروية ذات التشتت المنخفض (Teflon AF)',
      subtitleEn: 'High Gas-Permeable Fluoropolymer Membrane with < 500 µL Internal Volume',
      subtitleAr: 'غشاء بوليمري عالي النفاذية للغازات بحجم تأخير مجهري أقل من 500 ميكرولتر',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'Standard HPLC degassers contain large internal tubing volumes (10 - 15 mL per channel), requiring long solvent purging times when switching methods. In UHPLC, where total runs take only 2 minutes and flow rates are 0.2 mL/min, a 15 mL degasser would require hours to purge. UHPLC utilizes Teflon AF (amorphous fluoropolymer) membranes with 50x higher gas permeability than conventional PTFE, reducing the internal volume to under 400 - 500 µL while removing over 99.5% of dissolved oxygen and nitrogen.',
      descriptionAr:
        'تحتوي وحدات إزالة الغازات في HPLC التقليدي على حجوم داخلية كبيرة (10 إلى 15 مل للقناة الواحدة)، مما يستغرق أوقاتاً طويلة لغسيل المذيب واستبداله. وفي تقنية UHPLC حيث يستغرق التحليل دقيقتين فقط ومعدل التدفق 0.2 مل/دقيقة، فإن تفريغ 15 مل يتطلب ساعات طويلة! لذلك تعتمد UHPLC على أغشية تفلون AF (Teflon AF) غير المتبلورة ذات النفاذية للغازات الأعلى بـ 50 ضعفاً من التفلون العادي، مما سمح بتقليص الحجم الداخلي إلى أقل من 400 - 500 ميكرولتر مع إزالة أكثر من 99.5% من الأكسجين والنيتروجين الذائبين.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Teflon AF Membrane Technology',
          labelAr: 'تقنية أغشية تفلون AF فائقة النفاذية',
          iconName: 'Activity',
          titleEn: 'Dissolved Gas Removal & Rapid Purging',
          titleAr: 'إزالة الغازات الذائبة وسرعة تبديل المذيبات',
          briefEn: 'Reduces purge time from 40 minutes to under 3 minutes.',
          briefAr: 'تقليص زمن غسيل وتبديل المذيبات من 40 دقيقة إلى أقل من 3 دقائق.',
          explanationEn:
            'Dissolved air forms micro-bubbles under pump cavitation and pressure changes, causing baseline noise, optical spike artifacts in the DAD flow cell, and refractive index variations. Teflon AF vacuum chambers maintain 99.8% degassing efficiency at minimal volume.',
          explanationAr:
            'يشكل الهواء الذائب فقاعات مجهرية عند تغير الضغط تؤدي لتشويش خط الأساس وظهور قمم زائفة في كاشف DAD. تحافظ غرف تفريغ تفلون AF على كفاءة إزالة غازات تفوق 99.8% مع الحفاظ على أقل حجم هيدروليكي ممكن.',
          bulletPointsEn: [
            'Internal channel volume < 450 µL per channel for rapid solvent exchange.',
            'Gas permeability 50-fold higher than standard PTFE membranes.',
            'Continuous vacuum monitoring with closed-loop variable-speed pump.'
          ],
          bulletPointsAr: [
            'حجم القناة الواحدة أقل من 450 ميكرولتر لتبديل المذيبات في ثوانٍ معدودة.',
            'نفاذية للغازات أعلى بـ 50 ضعفاً مقارنة بأغشية PTFE التقليدية.',
            'مضخة تفريغ ذكية متغيرة السرعة تراقب مستوى الضغط السلبي باستمرار.'
          ]
        }
      ]
    },
    {
      id: 'uhplc_micro_mixer',
      nameEn: 'High-Pressure Micro-Mixer & Active Fluidic Homogenizer',
      nameAr: 'الخلاط الميكروي عالي الضغط ومنظومة التجنيس الهيدروليكي',
      subtitleEn: '35 - 100 µL Multi-Layer Diffusion Cavity for Sub-Second Gradients',
      subtitleAr: 'حجرة انتشار متعددة الطبقات بحجم 35 إلى 100 ميكرولتر لتدرجات فائقة السرعة',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'In high-pressure binary mixing, solvents A and B collide under extreme pressures up to 1,500 bar. Because mobile phases like water and acetonitrile have distinct viscosities, refractive indices, and surface tensions, mixing must be complete before reaching the injector to prevent baseline refractive index waves and gradient rippling. The UHPLC micro-mixer utilizes microfluidic split-and-recombine channels or magnetic spin cavities with volumes of only 35 to 100 µL, delivering homogeneous mixing with near-zero gradient delay volume.',
      descriptionAr:
        'في أنظمة الخلط الثنائي عالي الضغط، يلتقي المذيبان A و B تحت ضغط هائل يصل إلى 1500 بار. ونظراً لأن الماء والأسيتونتريل يختلفان في اللزوجة ومعامل الانكسار والتوتر السطحي، فإن الخلط غير الكامل يولد تموجات في خط الأساس وتشوهات في تدرج المذيب. يحتوي خلاط UHPLC الميكروي على قنوات دقيقة تعتمد على تقنية التقسيم وإعادة الدمج (Split-and-Recombine) أو خلايا خلط مغناطيسية بحجوم متناهية الصغر من 35 إلى 100 ميكرولتر فقط، مما يحقق تجانساً تاماً للمذيب مع زمن تأخير تدرج (Gradient Delay) شبه معدوم.',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Microfluidic Split-and-Recombine',
          labelAr: 'تقنية تقسيم وإعادة دمج التدفق الميكروي',
          iconName: 'Layers',
          titleEn: 'Gradient Delay Volume vs Baseline Ripple',
          titleAr: 'حجم تأخر التدرج وتوازن تجانس المذيبات',
          briefEn: 'Enables steep 1-minute solvent gradients with zero optical refractive noise.',
          briefAr: 'يتيح تطبيق تدرجات حادة وسريعة خلال دقيقة واحدة دون أي تشويش في كاشف الـ DAD.',
          explanationEn:
            'A large mixer provides smooth baselines but delays gradient arrival at the column by several minutes. A tiny mixer delivers immediate gradients but can cause baseline ripples. The UHPLC micro-mixer strikes the mathematically perfect balance, allowing ultra-fast 1-to-2 minute gradients without baseline noise.',
          explanationAr:
            'الخلاط الكبير يضمن خط أساس هادئ لكنه يؤخر وصول التدرج للعمود لعدة دقائق، بينما الخلاط الصغير جداً قد يسبب تموجات. يحقق خلاط UHPLC التوازن الرياضي الأمثل مما يسمح بإجراء تحاليل التدرج في دقيقة واحدة مع خط أساس في غاية الاستقرار.',
          bulletPointsEn: [
            'Interchangeable mixer volumes: 35 µL (ultra-fast screening) to 100 µL (TFA buffers).',
            'Titanium and ceramic micro-etched diffusion plates.',
            'Gradient delay volume (dwell volume) < 120 µL total system.'
          ],
          bulletPointsAr: [
            'حجوم خلط قابلة للتبديل: 35 ميكرولتر للفصل فائق السرعة و 100 ميكرولتر لمحاليل TFA.',
            'صفائح انتشار ميكروية محفورة بالليزر من التيتانيوم والسيراميك.',
            'زمن تأخر التدرج (Dwell Volume) للنظام بالكامل أقل من 120 ميكرولتر.'
          ]
        }
      ]
    },
    {
      id: 'uhplc_workstation',
      nameEn: 'Smart Chromatography Data System (CDS) & Method Transfer Engine',
      nameAr: 'محطة معالجة البيانات الكروماتوغرافية ومحرك تحويل الطرق الآلي',
      subtitleEn: 'HPLC to UHPLC Geometric Scaling & 240 Hz High-Speed Peak Deconvolution',
      subtitleAr: 'التحويل الهندسي الآلي لطرق HPLC إلى UHPLC وفك تشابك القمم فائق السرعة',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'The UHPLC workstation handles the massive data rates generated by 240 Hz optical detectors and incorporates an intelligent Method Transfer Calculator. When migrating an established 45-minute pharmacopeial HPLC method (5 µm column) to a 3-minute UHPLC method (1.7 µm column), the workstation automatically calculates the geometrically scaled flow rate, injection volume, gradient time profile, and anticipated backpressure according to European, US, and Japanese Pharmacopeia (USP <621>) guidelines.',
      descriptionAr:
        'تتعامل محطة بيانات UHPLC مع التدفق الهائل للبيانات الناتجة عن الكواشف السريعة (240 قراءة/ثانية)، وتتضمن محركاً ذكياً لتحويل وتطوير الطرق التحليلية (Method Transfer Engine). عند نقل طريقة دوائية معتمدة من دستور الأدوية مدتها 45 دقيقة على HPLC (حبيبات 5 ميكرون) إلى طريقة UHPLC سريعة مدتها 3 دقائق (حبيبات 1.7 ميكرون)، يقوم النظام تلقائياً بحساب التدفق المكافئ، وحجم الحقن المصغر، وأزمنة التدرج، والضغط المتوقع بدقة متناهية وفقاً لإرشادات دساتير الأدوية العالمية (USP <621> و EP).',
      informationSections: [
        {
          id: 'definition',
          labelEn: 'Method Transfer Mathematics',
          labelAr: 'المعادلات الرياضية لنقل الطرق التحليلية',
          iconName: 'BookOpen',
          titleEn: 'USP <621> Geometric Scaling Calculations',
          titleAr: 'معادلات التحويل الهندسي المعتمدة في دستور الأدوية (USP <621>)',
          briefEn: 'Scales flow rate, injection volume, and gradient duration accurately.',
          briefAr: 'المعادلات الدقيقة لحساب التدفق وحجم العينة وأزمنة التدرج عند الانتقال إلى UHPLC.',
          explanationEn:
            'When transferring methods from HPLC (column 1) to UHPLC (column 2):\n1) Flow Rate Scaling: F2 = F1 * (dc2/dc1)^2 * (dp1/dp2)\n2) Injection Volume Scaling: Vinj2 = Vinj1 * (dc2^2 * L2) / (dc1^2 * L1)\n3) Gradient Time Step: tG2 = tG1 * (L2/L1) * (F1/F2) * (dc2/dc1)^2\nThis ensures identical chromatographic selectivity (α) and retention factors (k) while shrinking run time by 80-90%.',
          explanationAr:
            'عند نقل طريقة تحليل من جهاز HPLC (عمود 1) إلى جهاز UHPLC (عمود 2) تُطبق القوانين التالية:\n1) تحويل معدل التدفق: F2 = F1 × (dc2/dc1)^2 × (dp1/dp2)\n2) تحويل حجم الحقن: Vinj2 = Vinj1 × (dc2^2 × L2) / (dc1^2 × L1)\n3) تحويل زمن خطوات التدرج: tG2 = tG1 × (L2/L1) × (F1/F2) × (dc2/dc1)^2\nتضمن هذه الحسابات الحفاظ على نفس ترتيب خروج المركبات وعوامل الاحتفاظ (k) والانتقائية (α) تماماً مع اختصار 80% إلى 90% من زمن الفحص واستهلاك المذيبات.',
          bulletPointsEn: [
            'Automated compliance with USP <621> allowable column and flow adjustments.',
            'Simultaneous high-frequency 240 Hz digital data acquisition.',
            'Predictive pressure calculator alerts user if method exceeds 1200 bar.'
          ],
          bulletPointsAr: [
            'توافق كامل مع تعديلات الأعمدة والتدفق المسموح بها في دستور الأدوية الأمريكي USP <621>.',
            'تسجيل لحظي عالي التردد حتى 240 هرتز لمنع تشوه القمم الحادة.',
            'حاسبة ذكية للضغط تتنبأ بأقصى ضغط متوقع وتنبه المستخدم قبل بدء التحليل.'
          ]
        }
      ]
    }
  ]
};
