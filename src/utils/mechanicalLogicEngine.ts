import { Component } from '../types/models';
import { MechanicalPrincipleProfile } from '../components/Mechanical2D5Layer';

/**
 * Intelligent Mechanical Principle Logic Engine:
 * Analyzes any HPLC component (standard or admin-created) and determines
 * whether it possesses physical mechanical moving parts (pistons, valves,
 * rotors, needles, impellers, oscillating diaphragms).
 *
 * Automatically generates a high-fidelity 2.5D kinetic motion specification
 * to drive CSS isometric animation layers.
 */
export function detectMechanicalMovingParts(component: Component): MechanicalPrincipleProfile {
  // 0. ADMIN / FIRESTORE OVERRIDE CHECK:
  // Can be toggled off by the admin in component settings via the 'Mechanical Animation' checkbox.
  // If mechanicalAnimation is explicitly false OR disableMechanicalAnimation is true, animation is disabled.
  const isAnimationDisabled =
    component.mechanicalAnimation === false || component.disableMechanicalAnimation === true;

  if (isAnimationDisabled) {
    return {
      hasMovingParts: false,
      mechanismType: 'none',
      titleEn: `${component.nameEn} (Mechanical Animation Disabled)`,
      titleAr: `${component.nameAr} (تم تعطيل محاكاة الحركة الميكانيكية)`,
      subTitleEn: 'Mechanical 2.5D visual animation layer has been disabled in Component Settings',
      subTitleAr: 'تم إيقاف تشغيل طبقة الحركة الميكانيكية 2.5D في إعدادات المكون',
      motionDescriptionEn:
        'The administrator has deactivated the kinetic 2.5D mechanical motion animation layer for this component (mechanicalAnimation: false in Firestore data).',
      motionDescriptionAr:
        'قام مسؤول النظام بتعطيل طبقة الحركة الميكانيكية 2.5D لهذا المكون (mechanicalAnimation: false). يمكن تفعيلها عبر خانة الاختيار في لوحة الإدارة.',
      cycleDurationSec: 0,
      parts: [],
      specifications: [
        { labelEn: 'Firestore Property', labelAr: 'خاصية قاعدة البيانات', value: 'mechanicalAnimation: false' },
        { labelEn: 'Admin Setting', labelAr: 'إعداد الإدارة', value: '2.5D Animation Disabled' },
        { labelEn: 'Display Mode', labelAr: 'وضع العرض', value: 'Standard View Active' },
      ],
    };
  }

  const compKey = (component.visualKey || component.id || '').toLowerCase();
  const textCorpus = `
    ${component.nameEn || ''}
    ${component.nameAr || ''}
    ${component.subtitleEn || ''}
    ${component.subtitleAr || ''}
    ${component.descriptionEn || ''}
    ${component.descriptionAr || ''}
  `.toLowerCase();

  // 1. DUAL RECIPROCATING HPLC PUMP MODULE
  if (compKey === 'pump' || compKey === 'pump_module' || textCorpus.includes('reciprocating pump') || textCorpus.includes('dual piston') || textCorpus.includes('مضخة مكبس')) {
    return {
      hasMovingParts: true,
      mechanismType: 'reciprocating_piston',
      titleEn: 'Dual Reciprocating Pistons & Check Valves Engine',
      titleAr: 'محرك المكبسين التردديين وصمامات عدم الرجوع 2.5D',
      subTitleEn: '180° Anti-phase stroke delivering continuous pulse-free hydraulic pressure up to 40 MPa',
      subTitleAr: 'شوط ترددي متعاكس 180° لتوليد ضغط هيدروليكي مستمر وخالٍ من النبضات حتى 40 ميغاباسكال',
      motionDescriptionEn:
        'Dual sapphire pistons cycle in continuous 180° anti-phase oscillation driven by eccentric cams. While Head A executes a forward compression/discharge stroke (closing inlet valve, opening outlet valve), Head B retracts in an intake stroke (opening inlet valve, closing outlet valve) to eliminate baseline pump pulsation.',
      motionDescriptionAr:
        'يعمل مكبسان مصنوعان من الياقوت الأحادي البلورة بحركة ترددية متناوبة بزاوية 180°. أثناء تقدم المكبس الأول في شوط الضغط وطرد السائل بضغط يصل إلى 400 بار، يتراجع المكبس الثاني في شوط السحب لامتصاص المذيب من الخزان، مما يضمن تدفقاً متواصلاً وثابتاً تماماً.',
      cycleDurationSec: 2.0,
      parts: [
        {
          nameEn: 'Sapphire Plunger Rods',
          nameAr: 'قضبان مكابس الياقوت النقي',
          motionEn: 'Linear axial reciprocation (12.5 mm displacement)',
          motionAr: 'حركة خطية محورية ترددية (إزاحة 12.5 مم)',
          materialEn: 'Monocrystalline α-Al2O3 (Mohs 9)',
          materialAr: 'ياقوت أكسيد الألومنيوم الأحادي',
        },
        {
          nameEn: 'Inlet Ruby Ball Check Valves',
          nameAr: 'صمامات السحب بكرات الياقوت الأحمر',
          motionEn: 'Vertical flotation on intake; sapphire seat sealing on compression',
          motionAr: 'طفو عمودي أثناء السحب، وإغلاق محكم على مقعد الياقوت أثناء الضغط',
          materialEn: 'Synthetic Ruby Ball + Sapphire Seat',
          materialAr: 'كرة ياقوت أحمر صناعي ومقعد ياقوت أزرق',
        },
        {
          nameEn: 'Outlet Ceramic Check Valves',
          nameAr: 'صمامات الطرد السيراميكية العالية الضغط',
          motionEn: 'Seals against reverse flow during aspiration; lifts under hydraulic thrust',
          motionAr: 'تمنع التدفق العكسي أثناء السحب وتفتح تحت الضغط الهيدروليكي',
          materialEn: 'Zirconia / Sapphire Composite',
          materialAr: 'سيراميك الزركونيا والياقوت',
        },
      ],
      specifications: [
        { labelEn: 'Displacement Stroke', labelAr: 'شوط الإزاحة', value: '12.5 mm' },
        { labelEn: 'Reciprocation Freq', labelAr: 'تردد التردد الميكانيكي', value: '48 cycles/min' },
        { labelEn: 'Chamber Pressure', labelAr: 'الضغط الهيدروليكي', value: '220 bar (22 MPa)' },
        { labelEn: 'Flow Ripple', labelAr: 'تموج التدفق', value: '< 0.5% RSD' },
      ],
    };
  }

  // 2. PUMP HEAD CUTAWAY
  if (compKey === 'pump_head' || textCorpus.includes('pump head') || textCorpus.includes('رأس المضخة')) {
    return {
      hasMovingParts: true,
      mechanismType: 'pump_head_plunger',
      titleEn: 'Reciprocating Cylinder & Dynamic Seal Cutaway',
      titleAr: 'مقطع عرضي لأسطوانة الضغط العالي ومكبس الياقوت',
      subTitleEn: 'Micro-displacement cavity with UHMW-PE energized dynamic spring seal',
      subTitleAr: 'حجرة إزاحة ميكرونية محكمة بحشية بوليميرية ديناميكية زنبركية',
      motionDescriptionEn:
        'The cylindrical cavity operates under extreme hydraulic force. As the sapphire rod withdraws, chamber pressure drops below atmospheric, floating the inlet ball valve. On forward thrust, pressure surges up to 400 bar, seating the inlet ball and forcing the outlet valve open.',
      motionDescriptionAr:
        'تعمل حجرة الأسطوانة تحت قوى هيدروليكية هائلة. عند تراجع قضيب الياقوت، ينخفض الضغط داخل الحجرة مما يؤدي لرفع كرة صمام السحب ودخول المذيب. وعند تقدم المكبس يرتفع الضغط الداخلي حتى 400 بار ليقفل صمام السحب ويفتح صمام الطرد بدقة متناهية.',
      cycleDurationSec: 2.2,
      parts: [
        {
          nameEn: 'Cylinder Body',
          nameAr: 'جسم الأسطوانة الرئيسي',
          motionEn: 'Stationary high-pressure vessel',
          motionAr: 'وعاء ضغط عالٍ ثابت',
          materialEn: '316L Stainless Steel / Titanium',
          materialAr: 'فولاذ 316L مقاوم للمذيبات',
        },
        {
          nameEn: 'High Pressure Seal',
          nameAr: 'حشية الإحكام عالية الضغط',
          motionEn: 'Radial dynamic compression against reciprocating rod',
          motionAr: 'ضغط شعاعي ديناميكي حول قضيب المكبس المتحرك',
          materialEn: 'UHMW-PE with Hastelloy C C-ring',
          materialAr: 'بوليمير UHMW-PE مع زنبرك هاستيلوي',
        },
      ],
      specifications: [
        { labelEn: 'Cavity Volume', labelAr: 'حجم الحجرة', value: '25 µL' },
        { labelEn: 'Bore Diameter', labelAr: 'قطر الأسطوانة', value: '1.5 mm' },
        { labelEn: 'Hydrostatic Rating', labelAr: 'التحمل الهيدروستاتيكي', value: '400 bar' },
        { labelEn: 'Leakage Rate', labelAr: 'معدل التسرب', value: '0.00 µL/min (Hermetic)' },
      ],
    };
  }

  // 3. SAPPHIRE PLUNGER ROD
  if (compKey === 'plunger' || textCorpus.includes('plunger') || textCorpus.includes('بسطون') || textCorpus.includes('مكبس')) {
    return {
      hasMovingParts: true,
      mechanismType: 'sapphire_plunger',
      titleEn: 'Single-Crystal Sapphire Plunger Kinetic Drive',
      titleAr: 'قضيب مكبس الياقوت الأحادي البلورة والمحرك الخطي',
      subTitleEn: 'Ultra-hard Mohs 9 monocrystalline rod executing linear micron strokes',
      subTitleAr: 'قضيب فائق الصلابة (موهس 9) ينفذ أشواطاً خطية ميكرونية بدقة متناهية',
      motionDescriptionEn:
        'A single-crystal sapphire rod with nanometer mirror surface finish is translated axially by a micro-stepping linear motor. Its extreme hardness resists abrasive wear from high-pressure mobile phase salts and buffers.',
      motionDescriptionAr:
        'يتحرك قضيب الياقوت المصقول بدرجة مرآة نانوية حركة خطية ترددية بواسطة محرك خطي دقيق. تمنع صلابته الاستثنائية التآكل أو الخدش بفعل الأملاح والمذيبات المضغوطة، محافظاً على عمر الحشيات ودقة التدفق.',
      cycleDurationSec: 2.0,
      parts: [
        {
          nameEn: 'Sapphire Crystal Rod',
          nameAr: 'قضيب بلورة الياقوت',
          motionEn: 'Reciprocating linear stroke (axial direction)',
          motionAr: 'شوط خطي ترددي (محوري)',
          materialEn: 'Single crystal corundum (Al2O3)',
          materialAr: 'ياقوت كوراندوم أحادي البلورة',
        },
        {
          nameEn: 'Actuator Coupling',
          nameAr: 'قارنة المحرك الميكانيكي',
          motionEn: 'Flexible concentric alignment',
          motionAr: 'محاذاة مرنة متحدة المركز',
          materialEn: 'Hardened Tool Steel',
          materialAr: 'فولاذ مقسى للعدد الدقيقة',
        },
      ],
      specifications: [
        { labelEn: 'Hardness', labelAr: 'الصلابة الميكانيكية', value: 'Mohs 9' },
        { labelEn: 'Surface Finish', labelAr: 'خشونة السطح', value: 'Ra < 0.02 µm' },
        { labelEn: 'Linearity Precision', labelAr: 'دقة المحاذاة', value: '± 0.05 µm' },
        { labelEn: 'Compressive Strength', labelAr: 'مقاومة الانضغاط', value: '2,000 MPa' },
      ],
    };
  }

  // 4. AUTOSAMPLER (6-PORT ROTARY INJECTION VALVE & NEEDLE ACTUATOR)
  if (compKey === 'autosampler' || textCorpus.includes('autosampler') || textCorpus.includes('injection valve') || textCorpus.includes('حاقن') || textCorpus.includes('صمام الحقن')) {
    return {
      hasMovingParts: true,
      mechanismType: 'rotary_valve',
      titleEn: '6-Port Rotary Stator/Rotor Valve & Plunging Needle',
      titleAr: 'صمام الحقن الدوار سداسي المنافذ وإبرة أخذ العينات الروبوتية',
      subTitleEn: 'High-pressure 60° rotor indexing between LOAD and INJECT positions',
      subTitleAr: 'تبديل زاوي سريع 60° بين وضعية ملء الحلقة ووضعية الحقن في مجرى التحليل',
      motionDescriptionEn:
        'The autosampler features two synchronized mechanical mechanisms: 1) A robotic needle actuator that translates down into the septum vial to draw the micro-volume sample into the loop; and 2) A high-pressure rotary ceramic valve that snaps 60° in under 50 ms to connect the sample loop in-line with the 400 bar pump stream.',
      motionDescriptionAr:
        'يجمع الحاقن الآلي بين آليتين ميكانيكيتين متزامنتين: 1) إبرة روبوتية تنزل عمودياً لتخترق غشاء قنينة العينة وتسحب حجماً ميكرونياً محدداً؛ 2) صمام دوار سيراميكي سداسي المنافذ يدور بزاوية 60° خلال أقل من 50 مللي ثانية لتحويل حلقة العينة مباشرة إلى مسار التدفق عالي الضغط.',
      cycleDurationSec: 3.0,
      parts: [
        {
          nameEn: 'Ceramic Rotor Disc',
          nameAr: 'قرص الدوار السيراميكي',
          motionEn: 'Bi-directional 60° indexing rotation (< 50 ms switch)',
          motionAr: 'دوران زاوي 60° ثنائي الاتجاه بأقل من 50 مللي ثانية',
          materialEn: 'Vespel / High-Density Ceramic',
          materialAr: 'سيراميك صناعي عالي الكثافة وفسبل',
        },
        {
          nameEn: 'Robotic Needle Actuator',
          nameAr: 'ذراع الإبرة الروبوتية',
          motionEn: 'XYZ vertical plunge and septum piercing',
          motionAr: 'حركة عمودية XYZ لاختراق الحاجز المطاطي',
          materialEn: 'Passivated 316 Stainless Steel',
          materialAr: 'فولاذ 316 مقاوم للصدأ ومخمل كيميائياً',
        },
        {
          nameEn: 'Metering Syringe Drive',
          nameAr: 'محرك محقنة المعايرة الدقيقة',
          motionEn: 'Micro-stepping lead screw displacement',
          motionAr: 'إزاحة لولبية دقيقة بمحرك خطوي',
          materialEn: 'Borosilicate Glass + PTFE Plunger',
          materialAr: 'زجاج بوروسيليكات وبسطون تيفلون',
        },
      ],
      specifications: [
        { labelEn: 'Indexing Angle', labelAr: 'زاوية التبديل', value: '60° Rotary' },
        { labelEn: 'Switching Speed', labelAr: 'سرعة التبديل', value: '< 50 ms' },
        { labelEn: 'Injection Precision', labelAr: 'دقة الحقن', value: '< 0.3% RSD' },
        { labelEn: 'Pressure Rating', labelAr: 'تحمل ضغط الصمام', value: '400 bar' },
      ],
    };
  }

  // 5. VACUUM DEGASSER (DIAPHRAGM PUMP)
  if (compKey === 'degasser' || textCorpus.includes('degasser') || textCorpus.includes('vacuum') || textCorpus.includes('طارد الغازات') || textCorpus.includes('تفريغ')) {
    return {
      hasMovingParts: true,
      mechanismType: 'oscillating_diaphragm',
      titleEn: 'Vacuum Diaphragm Oscillating Pulse Engine',
      titleAr: 'محرك مضخة التفريغ الغشائية المتذبذبة 2.5D',
      subTitleEn: 'Continuous membrane oscillation maintaining 10 kPa evacuation chamber',
      subTitleAr: 'تذبذب غشائي متواصل يولد ضغطاً سالباً قدره 10 كيلوباسكال لسحب الغازات',
      motionDescriptionEn:
        'An elastomeric diaphragm flexes rapidly via an eccentric motor crank, creating a persistent negative pressure vacuum envelope (~10 kPa). Dissolved gases (O2, N2) inside mobile phase permeate through the micro-porous amorphous Teflon AF tubing walls and are evacuated.',
      motionDescriptionAr:
        'يتذبذب غشاء مطاطي مرن بتردد سريع مدفوعاً بذراع لا تمركزي، مولداً ضغطاً سالباً مستمراً (~10 كيلوباسكال) داخل الحجرة المحكمة. تنفذ جزيئات الغازات الذائبة (الأكسجين والنيتروجين) عبر مسام أنابيب التفلون وتُسحب خارج النظام لمنع فقاعات الهواء.',
      cycleDurationSec: 1.8,
      parts: [
        {
          nameEn: 'Elastomer Diaphragm',
          nameAr: 'الغشاء المطاطي المرن',
          motionEn: 'Oscillating flexion & expansion',
          motionAr: 'تمدد وانثناء تذبذبي سريع',
          materialEn: 'EPDM / Viton Fluoropolymer',
          materialAr: 'مطاط EPDM المقاوم كيميائياً',
        },
        {
          nameEn: 'Membrane Coils',
          nameAr: 'ملفات أنابيب التفلون النفاذة',
          motionEn: 'Passive gas permeation boundary',
          motionAr: 'سطح انتشار غازي نفاذ',
          materialEn: 'Amorphous Fluoropolymer (Teflon AF)',
          materialAr: 'تفلون فلوروبوليمير غير بلوري',
        },
      ],
      specifications: [
        { labelEn: 'Operating Vacuum', labelAr: 'مستوى الضغط السالب', value: '10 kPa (75 Torr)' },
        { labelEn: 'Diaphragm Freq', labelAr: 'تردد تذبذب الغشاء', value: '1,200 pulses/min' },
        { labelEn: 'Degassing Efficiency', labelAr: 'كفاءة طرد الأكسجين', value: '> 92% removal' },
        { labelEn: 'Internal Volume', labelAr: 'الحجم الداخلي للأنابيب', value: '480 µL / channel' },
      ],
    };
  }

  // 6. COLUMN OVEN (FORCED AIR CONVECTION BLOWER FAN)
  if (compKey === 'column_oven' || textCorpus.includes('column oven') || textCorpus.includes('thermostat') || textCorpus.includes('فرن') || textCorpus.includes('مقصورة العمود')) {
    return {
      hasMovingParts: true,
      mechanismType: 'convection_fan',
      titleEn: 'Forced-Air Convection Impeller & Peltier Engine',
      titleAr: 'مروحة الحمل الحراري القسري وعنصر بلتيير 2.5D',
      subTitleEn: 'Aerodynamic centrifugal fan circulating turbulent thermal air at 2,800 RPM',
      subTitleAr: 'مروحة طرد مركزي تدوّر الهواء الساخن بسرعة 2800 دورة/دقيقة لثبات حراري فائق',
      motionDescriptionEn:
        'A balanced multi-blade centrifugal blower impeller spins continuously inside the thermostatted compartment. It forces heated/cooled air across Peltier heat exchangers and envelops the chromatography column in a high-velocity isothermal blanket to eliminate radial thermal gradients.',
      motionDescriptionAr:
        'تدور مروحة طرد مركزي متوازنة متعددة الشفرات باستمرار داخل مقصورة العمود المعزولة حرارياً. تدفع المروحة تياراً هوائياً عالي السرعة عبر مبادلات بلتيير الحرارية ليحيط بالعمود بالكامل، مانعاً أي تدرج حراري قد يشوه شكل القمم الكروماتوغرافية.',
      cycleDurationSec: 1.2,
      parts: [
        {
          nameEn: 'Centrifugal Impeller',
          nameAr: 'شفرات مروحة الطرد المركزي',
          motionEn: 'High-speed continuous rotation (2,800 RPM)',
          motionAr: 'دوران مستمر عالي السرعة (2800 دورة بالدقيقة)',
          materialEn: 'Balanced Aluminum Alloy',
          materialAr: 'سبائك ألمنيوم متوازنة ديناميكياً',
        },
        {
          nameEn: 'Peltier Heat Exchanger',
          nameAr: 'مبادل بلتيير الحراري الكهربائي',
          motionEn: 'Thermoelectric solid-state heat pump',
          motionAr: 'مضخة حرارية كهروحرارية صلبة',
          materialEn: 'Bismuth Telluride (Bi2Te3)',
          materialAr: 'تيلوريد البزموت الكهروحراري',
        },
      ],
      specifications: [
        { labelEn: 'Fan Speed', labelAr: 'سرعة دوران المروحة', value: '2,800 RPM' },
        { labelEn: 'Thermal Stability', labelAr: 'الاستقرار الحراري', value: '± 0.05°C' },
        { labelEn: 'Temperature Range', labelAr: 'نطاق درجات الحرارة', value: '4°C to 85°C' },
        { labelEn: 'Airflow Rate', labelAr: 'معدل تدفق الهواء', value: '18 CFM' },
      ],
    };
  }

  // 7. GRADIENT MIXER
  if (compKey === 'mixer' || textCorpus.includes('mixer') || textCorpus.includes('خلاط')) {
    return {
      hasMovingParts: true,
      mechanismType: 'vortex_mixer',
      titleEn: 'Fluidic Micro-Vortex Agitation & Baffle Chamber',
      titleAr: 'غرفة الخلط الديناميكي وتشتيت الدوامات الميكرونية 2.5D',
      subTitleEn: 'Kinetic fluid shear creating homogeneous binary/quaternary mobile phase blends',
      subTitleAr: 'قص هيدروليكي حركي لخلط المذيبات المتدرجة بتجانس مطلق دون تشويش خط الأساس',
      motionDescriptionEn:
        'High-pressure solvent streams intersect inside a micro-machined helical baffle chamber. Kinetic fluid vortices agitate the boundary layers, blending aqueous and organic solvents thoroughly before reaching the column inlet.',
      motionDescriptionAr:
        'تلتقي مسارات المذيبات المختلفة داخل غرفة حلزونية ميكرونية. تولد الدوامات الهيدروليكية قوى قص حركية تمزج الطور المائي والعضوي بتجانس تام لمنع التموج في خط الأساس وتفاوت أوقات الاحتجاز.',
      cycleDurationSec: 1.5,
      parts: [
        {
          nameEn: 'Helical Static/Kinetic Baffles',
          nameAr: 'حواجز التشتيت الحلزونية',
          motionEn: 'Fluid split and recombine vortex shear',
          motionAr: 'انقسام وتلاقي السائل عبر دوامات حركية',
          materialEn: 'Titanium / PEEK Core',
          materialAr: 'تيتانيوم وبوليمير PEEK',
        },
      ],
      specifications: [
        { labelEn: 'Internal Volume', labelAr: 'حجم الغرفة الداخلي', value: '35 µL' },
        { labelEn: 'Mixing Homogeneity', labelAr: 'تجانس الخليط', value: '> 99.8%' },
        { labelEn: 'Baseline Noise Impact', labelAr: 'تأثير الضجيج', value: '< 0.01 mAU' },
        { labelEn: 'Maximum Pressure', labelAr: 'أقصى ضغط تشغيلي', value: '400 bar' },
      ],
    };
  }

  // 8. COMPONENTS DETECTED WITH MOVING PARTS VIA GENERAL KEYWORDS (For dynamic/admin components)
  const hasMovingKeywords =
    textCorpus.includes('motor') ||
    textCorpus.includes('piston') ||
    textCorpus.includes('valve') ||
    textCorpus.includes('actuator') ||
    textCorpus.includes('rotating') ||
    textCorpus.includes('fan') ||
    textCorpus.includes('needle') ||
    textCorpus.includes('محرك') ||
    textCorpus.includes('صمام') ||
    textCorpus.includes('مكبس') ||
    textCorpus.includes('إبرة');

  if (hasMovingKeywords) {
    return {
      hasMovingParts: true,
      mechanismType: 'reciprocating_piston',
      titleEn: `${component.nameEn} Mechanical Actuation Engine`,
      titleAr: `محرك الحركة الميكانيكية: ${component.nameAr}`,
      subTitleEn: 'Dynamic physical motion detected via mechanical logic engine',
      subTitleAr: 'تم اكتشاف أجزاء ميكانيكية متحركة نشطة بواسطة محرك المنطق',
      motionDescriptionEn:
        'This component contains active mechanical actuators, valves, or pistons that undergo continuous cyclic kinetic displacement during chromatography operation.',
      motionDescriptionAr:
        'يحتوي هذا المكون على مشغلات ميكانيكية، صمامات، أو مكابس تخضع لإزاحة حركية دورية مستمرة أثناء التشغيل الكروماتوغرافي.',
      cycleDurationSec: 2.0,
      parts: [
        {
          nameEn: 'Kinetic Actuator Assembly',
          nameAr: 'وحدة المشغل الحركي',
          motionEn: 'Cyclic displacement and fluidic control',
          motionAr: 'إزاحة دورية وتحكم هيدروليكي',
          materialEn: 'Precision Engineered Alloy',
          materialAr: 'سبائك هندسية عالية الدقة',
        },
      ],
      specifications: [
        { labelEn: 'Motion Type', labelAr: 'نوع الحركة', value: 'Cyclic Reciprocating / Rotary' },
        { labelEn: 'Kinetic Status', labelAr: 'الحالة الحركية', value: 'Active Physical Displacement' },
      ],
    };
  }

  // 9. SOLID-STATE / NON-MECHANICAL COMPONENTS (Column, Workstation, Mobile Phase, Waste System, etc.)
  let nonMechanicalDescEn = 'This component operates via chemical partitioning, optical detection, or software algorithms without physical moving parts.';
  let nonMechanicalDescAr = 'يعمل هذا المكون عبر آليات الفصل الكيميائي، أو الكشف البصري، أو المعالجة البرمجية دون وجود أجزاء ميكانيكية متحركة.';

  if (compKey === 'column') {
    nonMechanicalDescEn = 'The analytical column relies on thermodynamic chemical partitioning between packed microscopic C18 silica particles and the liquid mobile phase. There are zero mechanical moving parts.';
    nonMechanicalDescAr = 'يعتمد العمود التحليلي على التوزيع الكيميائي الثرموديناميكي بين حبيبات السيليكا المجهرية C18 المعبأة والطور المتحرك، ولا يحتوي على أي أجزاء ميكانيكية متحركة.';
  } else if (compKey === 'workstation') {
    nonMechanicalDescEn = 'The Chromatography Data System (CDS) is a pure electronic digital workstation running data acquisition, baseline integration algorithms, and compliance audits.';
    nonMechanicalDescAr = 'محطة بيانات الكروماتوغرافيا (CDS) هي نظام رقمي إلكتروني حاسوبي يعالج الإشارات الكهربائية وتكامل القمم دون أي مكونات ميكانيكية متحركة.';
  } else if (compKey === 'mobile_phase') {
    nonMechanicalDescEn = 'The mobile phase reservoir is a static borosilicate glass containment vessel providing solvent suction via passive hydraulic draw.';
    nonMechanicalDescAr = 'خزان الطور المتحرك عبارة عن قارورة زجاجية ساكنة من البوروسيليكات لتخزين المذيب وتزويده بالجاذبية والسحب الهيدروليكي دون حركة ميكانيكية.';
  } else if (compKey === 'waste_system') {
    nonMechanicalDescEn = 'The solvent waste system is a static grounded safety containment carboy with charcoal vapor traps and level telemetry.';
    nonMechanicalDescAr = 'نظام تصريف المذيبات هو حاوية أمان ساكنة مؤرضة كهربائياً مزودة بمصائد كربونية ومستشعرات مستوى دون أجزاء ميكانيكية.';
  }

  return {
    hasMovingParts: false,
    mechanismType: 'none',
    titleEn: `${component.nameEn} (Solid-State / Static Module)`,
    titleAr: `${component.nameAr} (بنية كيميائية / رقمية ساكنة)`,
    subTitleEn: 'No physical mechanical moving parts required for operation',
    subTitleAr: 'لا يتطلب عمل المكون أي أجزاء ميكانيكية متحركة',
    motionDescriptionEn: nonMechanicalDescEn,
    motionDescriptionAr: nonMechanicalDescAr,
    cycleDurationSec: 0,
    parts: [],
    specifications: [
      { labelEn: 'Architecture', labelAr: 'طبيعة البنية', value: 'Static Solid-State' },
      { labelEn: 'Wear Factor', labelAr: 'معامل الإجهاد الميكانيكي', value: 'Zero Mechanical Wear' },
    ],
  };
}
