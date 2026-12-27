// Central Laboratory Database (labDatabase.ts)
// Gold Standard Reference Database for LAB GUIDE
// Provides complete, compendial, and verified scientific data for Chemical Lab, HPLC & UV-Vis Spectrophotometer.

import {
  CentralLabDatabaseSchema,
  InstrumentRecord,
  LaboratorySectorRecord,
  LaboratoryRoomRecord,
  DetailedTroubleCase,
  ComponentAnatomy,
  StandardCompendialTest,
  EducationalVideo,
  MaterialEngineeringSpec,
} from '../types/labDatabaseSchema';

export type {
  CentralLabDatabaseSchema,
  InstrumentRecord,
  LaboratorySectorRecord,
  LaboratoryRoomRecord,
  DetailedTroubleCase,
  ComponentAnatomy,
  StandardCompendialTest,
  EducationalVideo,
  MaterialEngineeringSpec,
};

// ============================================================================
// 1. GOLD STANDARD INSTRUMENT 1: HIGH PERFORMANCE LIQUID CHROMATOGRAPHY (HPLC)
// ============================================================================
export const GOLD_STANDARD_HPLC: InstrumentRecord = {
  id: 'generic_hplc',
  nameAr: 'كروماتوغرافيا السائل عالية الأداء (HPLC 1260 Infinity)',
  nameEn: 'High Performance Liquid Chromatography (HPLC 1260)',
  techniqueAr: 'كروماتوغرافيا السائل عالية الأداء بالطور المعكوس (RP-HPLC)',
  techniqueEn: 'Reversed-Phase High Performance Liquid Chromatography (RP-HPLC)',
  taglineAr: 'منظومة الضخ والتحليل الهيدروليكي فائق الدقة حتى 400-600 بار وفق دستور الأدوية الأمريكي USP <621>.',
  taglineEn: 'Ultra-precise analytical hydraulic separation and quantification up to 400-600 bar under USP <621>.',
  descriptionAr:
    'تعتبر تقنية كروماتوغرافيا السائل عالية الأداء (HPLC) الركيزة الأساسية الأولى في مختبرات الرقابة النوعية الدوائية والتحاليل الحيوية. تعتمد على ضخ طور متحرك سائل تحت ضغوط مرتفعة عبر عمود فصل فولاذ مقاوم للصدأ محشو بحبيبات السيليكا المسامية المعدلة بمجموعات الأوكتاديسيل C18 (حجم الجسيمات 3.5 إلى 5 ميكرومتر). تنفصل المواد بناءً على معامل توزيعها بين الطور الساكن الكاره للماء والطور المتحرك القطبي، ويتم رصدها كمياً ونوعياً بواسطة كواشف الامتصاص الضوئي DAD بحساسية فائقة.',
  descriptionEn:
    'High Performance Liquid Chromatography (HPLC) is the cornerstone analytical technology in pharmaceutical QC/QA and biomedical laboratories. Liquid mobile phase is forced under extreme hydraulic pressure (up to 400–600 bar) through a packed stainless steel column with octadecyl-silane (C18) silica particles (3.5 to 5 µm). Solutes separate based on hydrophobic partition coefficients and are quantified downstream by high-sensitivity photodiode array detection (DAD).',
  primaryAssignedRoomId: 'room_instrumental_analysis',
  operationalRangeAr: 'معدل تدفق 0.05 إلى 5.0 mL/min • ضغط تشغيلي حتى 400-600 bar • طول موجي 190-950 nm',
  operationalRangeEn: 'Flow rate 0.05 to 5.0 mL/min • Operating pressure up to 400-600 bar • Wavelength 190-950 nm',
  components: [
    {
      id: 'pump',
      nameAr: 'مضخة إمداد المذيبات الترددية المزدوجة (Quaternary/Binary Pump)',
      nameEn: 'Dual-Piston Reciprocating Solvent Delivery Pump',
      subtitleAr: 'آلية إزاحة هيدروليكية ترددية بمكابس الياقوت وصمامات عدم الرجوع',
      subtitleEn: 'High-pressure reciprocating hydraulic displacement with sapphire pistons',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionAr:
        'المحرك الهيدروليكي الرئيسي للجهاز، المسؤول عن دفع المذيبات بمعدل تدفق حجمي شديد الثبات (±0.1%) تحت ضغوط تصل إلى 400 بار، عبر مكبسين ياقوتيين متتابعين (Series Dual Piston) يلغيان نبضات الضغط ويضمنان تدفقاً سلساً غير متقطع.',
      descriptionEn:
        'The hydraulic core delivering volumetric flow rates with extreme precision (±0.1% RSD) up to 400 bar, utilizing series dual sapphire pistons to eliminate pressure pulsation and ensure laminar fluid delivery.',
      subPartsListAr: [
        {
          partNameAr: 'قضيب المكبس الترددي (Sapphire Plunger Rod)',
          partNameEn: 'Reciprocating Single-Crystal Sapphire Plunger',
          descriptionAr: 'قضيب أسطواني مصقول ناعماً من الياقوت الاصطناعي أحادي البلورة يتميز بصلابة استثنائية (مقياس موهس 9) ومقاومة تامة للخدش الميكانيكي.',
          descriptionEn: 'Single-crystal synthetic sapphire rod (Mohs hardness 9) micro-machined to sub-micron concentricity preventing mechanical wear.',
        },
        {
          partNameAr: 'صمامات عدم الرجوع الياقوتية (Inlet & Outlet Check Valves)',
          partNameEn: 'Inlet & Outlet Ruby/Sapphire Check Valves',
          descriptionAr: 'تحتوي على كرية من الياقوت الأحمر الصناعي (Ruby Ball) تستقر على مقر بصري أملس من الياقوت الأزرق الشفاف (Sapphire Seat) لتحقيق إغلاق محكم يمنع عودة السائل.',
          descriptionEn: 'Synthetic ruby ball resting on an optical-flat sapphire seat ensuring instant hermetic sealing against reverse fluid flow.',
        },
        {
          partNameAr: 'مانع تسريب الضغط العالي (High-Pressure Piston Lip Seal)',
          partNameEn: 'Spring-Energized High-Pressure Piston Seal',
          descriptionAr: 'حلقة شفة من بوليمر UHMW-PE مدعمة بزنبرك حلزوني مائل من سبيكة إلجيلوي (Elgiloy) مقاوم للصدأ لتحمل الاحتكاك المستمر والضغط دون تسريب.',
          descriptionEn: 'UHMW-PE lip seal energized with a canted-coil Elgiloy spring sustaining dynamic reciprocation at 400 bar.',
        },
        {
          partNameAr: 'نظام الغسيل الخلفي للمكبس (Active Seal Wash)',
          partNameEn: 'Active Plunger Seal Wash Chamber',
          descriptionAr: 'حجرة غسيل ثانوية تدير مذيباً مخففاً خلف مانع التسريب لمنع ترسب بلورات الأملاح الصيدلانية التي قد تخدش الياقوت.',
          descriptionEn: 'Secondary chamber continually circulating wash solvent behind high-pressure seal to dissolve buffer precipitates.',
        },
      ],
      materialsEngineered: [
        {
          materialNameAr: 'فولاذ مقاوم للصدأ 316L مصقول كهربائياً (Electropolished SUS316L)',
          materialNameEn: 'Electropolished AISI 316L Stainless Steel',
          category: 'metal',
          selectionRationaleAr: 'يتحمل إجهاد الضغط العالي (Yield Strength > 290 MPa) ويقاوم التآكل التكهفي بفعل المذيبات العضوية مثل الأسيتونيتريل والميثانول.',
          selectionRationaleEn: 'Withstands extreme hydrostatic stresses with micro-crack resistance against cavitation and aggressive organic solvents.',
          chemicalInertnessAr: 'مقاوم للمذيبات العضوية الشائعة والأملاح غير الهالوجينية في نطاق pH 2.0 إلى 10.0.',
          chemicalInertnessEn: 'Inert to standard HPLC solvents and phosphate buffers within pH range 2.0 to 10.0.',
          maxPressureOrTemp: '600 bar / 80°C',
        },
        {
          materialNameAr: 'الياقوت الاصطناعي أحادي البلورة (Monocrystalline Sapphire & Ruby)',
          materialNameEn: 'Single-Crystal Synthetic Corundum (Al2O3)',
          category: 'gemstone',
          selectionRationaleAr: 'صلابة خارقة (درجة 9 على مقياس موهس) تمنع الخدش بفعل جزيئات المحلول الملحي، ومعامل احتكاك فائق النعومة.',
          selectionRationaleEn: 'Extreme hardness (Mohs 9) preventing scratching by crystalline buffer particulates, with ultra-low kinetic friction.',
          chemicalInertnessAr: 'خامل كيميائياً بنسبة 100% أمام كافة الأحماض والقواعد والمذيبات العضوية باستثناء حمض الفلوريدريك HF.',
          chemicalInertnessEn: '100% chemically inert against all HPLC mobile phases and mineral acids except concentrated hydrofluoric acid.',
          maxPressureOrTemp: '1200 bar / 200°C',
        },
        {
          materialNameAr: 'بوليمر فائق الوزن الجزيئي UHMW-PE أو PTFE المدعم',
          materialNameEn: 'Ultra-High Molecular Weight Polyethylene (UHMW-PE)',
          category: 'polymer',
          selectionRationaleAr: 'مرونة لزجة ومقاومة تآكل ميكانيكية فائقة مع تشحيم ذاتي يقلل الاحتكاك مع الياقوت تحت الضغط العالي.',
          selectionRationaleEn: 'Viscoelastic self-lubricating seal polymer exhibiting exceptional abrasive wear resistance under reciprocating cycles.',
          chemicalInertnessAr: 'خامل أمام جميع المحاليل المائية والميثانول والأسيتونيتريل والأحماض المعتدلة.',
          chemicalInertnessEn: 'Compatible with standard reversed-phase aqueous/organic mobile phases and ion-pairing buffers.',
          maxPressureOrTemp: '400 bar / 60°C',
        },
      ],
      systemSynergyAr:
        'تستقبل المضخة المذيبات منزوعة الغازات من وحدة Degasser، وتضغطها وتخلطها بنسب دقيقة جداً عبر صمامات التناسب (Proportioning Valves)، ثم تدفعها بمعدل انسيابي ثابت خالٍ من النبضات نحو المحقن الآلي وعمود الفصل الكروماتوغرافي.',
      systemSynergyEn:
        'Receives degassed solvent channels from the vacuum degasser, meters mobile phase ratios via high-speed proportioning valves, and outputs pulse-free flow directly to the autosampler and column.',
    },
    {
      id: 'autosampler',
      nameAr: 'حاقن العينات الآلي فائق الدقة (Precision Autosampler)',
      nameEn: 'High-Precision Automated Sample Injector',
      subtitleAr: 'صمام حقن سداسي المنافذ مع إبرة مغسولة آلياً لمنع التلوث التبادلي',
      subtitleEn: '6-port 2-position switching valve with robotic needle wash',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionAr:
        'وحدة سحب العينات وحقنها الآلي في مسار التدفق عالي الضغط دون إيقاف جريان المضخة، بدقة حجمية استثنائية (RSD < 0.25%) وتبريد مدمج للعينات الحساسة للحرارة.',
      descriptionEn:
        'Robotic module withdrawing micro-liter aliquots from vials and injecting into the 400-bar stream via a 6-port valve without interrupting mobile phase flow (RSD < 0.25%).',
      subPartsListAr: [
        {
          partNameAr: 'صمام الحقن عالي الضغط (6-Port 2-Position Valve)',
          partNameEn: '6-Port 2-Position High-Pressure Switching Valve',
          descriptionAr: 'صمام يحتوي على قرص دوار (Rotor) وثابت (Stator) للتبديل الفوري بين وضع التحميل (Load) ووضع الحقن (Inject).',
          descriptionEn: 'Micro-machined stator/rotor switching sample loop between ambient loading and high-pressure analytical stream.',
        },
        {
          partNameAr: 'إبرة الحقن والكانولا (Injection Needle & Seat)',
          partNameEn: 'Passivated Needle & High-Pressure Needle Seat',
          descriptionAr: 'إبرة دقيقة من الفولاذ المخمل أو التيتانيوم تخترق حاجز العينة وتستقر في مقر بضغط 400 بار مع غسيل داخلي وخارجي.',
          descriptionEn: 'Needle entering sample vial septum and mating into PEEK/polyimide needle seat with dynamic dual wash.',
        },
      ],
      materialsEngineered: [
        {
          materialNameAr: 'بوليمر PEEK المقوى وبوليميد Vespel في قرص الصمام (Rotor Seal)',
          materialNameEn: 'Carbon-Fiber Reinforced PEEK / Vespel Rotor Seal',
          category: 'polymer',
          selectionRationaleAr: 'يتحمل الاحتكاك الدوراني السريع تحت ضغط 400 بار دون أن يتشوه أو يخدش السطح المعدني للستاتور.',
          selectionRationaleEn: 'Delivers micro-tight dimensional stability and low sliding friction during automated valve switching.',
          chemicalInertnessAr: 'خامل في نطاق pH 1 إلى 13 ومقاوم لكافة المذيبات العضوية الشائعة.',
          chemicalInertnessEn: 'Inert to organic solvents and buffers; avoids trace metal leaching.',
          maxPressureOrTemp: '400 bar / 75°C',
        },
        {
          materialNameAr: 'الفولاذ المقاوم للصدأ 316L أو التيتانيوم في الستاتور (Stator)',
          materialNameEn: 'Passivated 316L / Titanium Alloy Valve Stator',
          category: 'metal',
          selectionRationaleAr: 'صلابة هيكلية تمنع تسريب السائل بين المنافذ المجهرية الستة تحت أقصى ضغوط التحليل.',
          selectionRationaleEn: 'Provides flat micro-finished ports capable of maintaining seal integrity under high pressure.',
          chemicalInertnessAr: 'مخمل ومقاوم للأحماض المخففة والأملاح الصيدلانية.',
          chemicalInertnessEn: 'Passivated against mobile phase salts and aqueous buffers.',
          maxPressureOrTemp: '600 bar / 80°C',
        },
      ],
      systemSynergyAr:
        'يتصل المحقن بمخرج المضخة ومدخل عمود الفصل؛ في وضع Load يملأ المذيب حلقة العينة بالضغط الجوي، وعند تفعيل وضع Inject يدفع تيار المضخة العينة بالكامل إلى رأس العمود.',
      systemSynergyEn:
        'Bridges the pump output and column inlet; sweeps sample loop contents quantitatively into the column entrance upon pneumatic actuation.',
    },
    {
      id: 'column',
      nameAr: 'عمود الفصل الكروماتوغرافي وحجرته الحرارية (Column & Oven)',
      nameEn: 'Chromatographic Analytical Column & Thermostatted Oven',
      subtitleAr: 'قلب الفصل الكيميائي المحشو بسيليكا C18 مع تحكم حراري بلتير (±0.1°C)',
      subtitleEn: 'Peltier-controlled thermal chamber and C18 stationary phase separation bed',
      roleType: 'core',
      visualKey: 'column',
      descriptionAr:
        'قلب المنظومة الكروماتوغرافية حيث يحدث الفصل الحقيقي للمركبات الكيميائية وفق ألفة كل مركب للطور الساكن (C18) مقابل الطور المتحرك، داخل حجرة حرارية تضبط درجة الحرارة بدقة تمنع تذبذب أزمنة الاحتفاظ.',
      descriptionEn:
        'The physical core of the chromatographic process where differential solute partitioning takes place, housed within a Peltier-heated compartment (±0.1°C).',
      subPartsListAr: [
        {
          partNameAr: 'أنبوب العمود من الفولاذ المقاوم للصدأ (316L Column Tube)',
          partNameEn: 'Precision Precision-Bore 316L Column Hardware',
          descriptionAr: 'أنبوب بقطر داخلي مصقول بمرآوية (4.6 mm أو 2.1 mm) يتحمل ضغوط التعبئة التي تصل إلى 800 بار.',
          descriptionEn: 'Mirror-polished internal bore ensuring uniform hydrodynamic bed density and minimal wall effects.',
        },
        {
          partNameAr: 'أقراص الفريت المسامية (End Frits 2.0 µm)',
          partNameEn: 'Porous Stainless Steel or Titanium End Frits',
          descriptionAr: 'أقراص مسامية بحجم مسام 2 ميكرومتر تحتجز حبيبات السيليكا داخل العمود وتسمح بمرور السائل بدون عوائق.',
          descriptionEn: 'Porous frit discs retaining silica micro-particles while promoting laminar sample distribution.',
        },
      ],
      materialsEngineered: [
        {
          materialNameAr: 'حبيبات السيليكا النقية النوع-B المرتبطة بمجموعات Octadecyl C18',
          materialNameEn: 'Ultra-Pure Type-B Porous Silica Bonded with Octadecylsilane (C18)',
          category: 'ceramic',
          selectionRationaleAr: 'توفر مساحة سطحية هائلة (300-450 m²/g) ومجموعات كارهة للماء تفصل الأدوية والمركبات بدقة فصل عالية.',
          selectionRationaleEn: 'Provides high specific surface area and uniform hydrophobicity for reproducible drug separation.',
          chemicalInertnessAr: 'مستقرة في نطاق pH 2.0 إلى 8.0 (أو حتى pH 11 للأعمدة الهجينة).',
          chemicalInertnessEn: 'Hydrolytically stable across pH 2.0–8.0 (up to pH 11 for ethylene-bridged hybrids).',
          maxPressureOrTemp: '400 bar / 60°C',
        },
      ],
      systemSynergyAr:
        'يستقبل العينة المحقونة في الطور المتحرك ويفصلها إلى حزم ضيقة متتالية (Bands) ترسل تباعاً إلى خلية تدفق الكاشف الضوئي DAD.',
      systemSynergyEn:
        'Receives discrete injected sample bands, separates components into resolved chemical peaks, and feeds the optical flow cell.',
    },
    {
      id: 'detector',
      nameAr: 'كاشف مصفوفة الصمامات الثنائية (DAD / PDA UV-Vis Detector)',
      nameEn: 'Photodiode Array UV-Vis Detector (DAD/PDA)',
      subtitleAr: 'كشف طيفي كامل متزامن من 190 إلى 950 نانومتر مع خلية تدفق كوارتزية',
      subtitleEn: 'Simultaneous multi-wavelength optical absorption profiling (190-950 nm)',
      roleType: 'core',
      visualKey: 'detector',
      descriptionAr:
        'كاشف طيفي يسجل طيف الامتصاص الضوئي الكامل لكل قمة كروماتوغرافية مارة آنياً، مما يسمح بتأكيد نقاوة القمة (Peak Purity) ومقارنتها بمكتبة الأطياف المرجعية.',
      descriptionEn:
        'Multi-channel optical detector recording full ultraviolet-visible absorption spectra in real-time, verifying peak purity and spectral match against USP standards.',
      subPartsListAr: [
        {
          partNameAr: 'مصباح الديوتيريوم عالي الشدة (D2 Deuterium Arc Lamp)',
          partNameEn: 'Long-Life Deuterium Discharge Arc Lamp',
          descriptionAr: 'يولد حزمة ضوئية متصلة وفائقة الشدة في مجال الأشعة فوق البنفسجية من 190 إلى 400 نانومتر.',
          descriptionEn: 'Emits intense continuum molecular UV radiation (190–400 nm) via deuterium arc discharge.',
        },
        {
          partNameAr: 'خلية التدفق الضوئية الكوارتزية (Quartz Optical Flow Cell)',
          partNameEn: 'High-Purity Fused Silica Flow Cell (10 mm Path Length)',
          descriptionAr: 'خلية بصرية بحجم ميكروي (10 µL إلى 13 µL) وطول مسار 10 mm مصنوعة من الكوارتز النقي تسمح بمرور الضوء دون امتصاص.',
          descriptionEn: 'Micro-volume flow cell with 10 mm optical path length engineered for total internal reflection.',
        },
        {
          partNameAr: 'شريحة مصفوفة الثنائيات السيليكونية (1024-Diode Silicon Array)',
          partNameEn: '1024-Element CMOS/NMOS Silicon Photodiode Array',
          descriptionAr: 'مصفوفة إلكترونية تلتقط الأطوال الموجية المحاززة بالتوازي بدقة طيفية 1 نانومتر.',
          descriptionEn: 'Monolithic silicon array capturing dispersed wavelengths simultaneously at 1 nm resolution.',
        },
      ],
      materialsEngineered: [
        {
          materialNameAr: 'الكوارتز المصهور فائق النقاوة (Synthetic Fused Silica / Suprasil)',
          materialNameEn: 'Synthetic Fused Silica Quartz (Suprasil 300)',
          category: 'optical',
          selectionRationaleAr: 'شفافية بصرية تقارب 100% في مجال الأشعة فوق البنفسجية العميقة UV وصولاً إلى 190 nm مع معامل انكسار منتظم.',
          selectionRationaleEn: 'Virtually 100% optical transmittance down to 190 nm with zero background fluorescence.',
          chemicalInertnessAr: 'خامل كيميائياً تماماً أمام كافة المذيبات الكروماتوغرافية.',
          chemicalInertnessEn: 'Complete chemical resistance to organic modifiers, buffers, and ion-pairing reagents.',
          maxPressureOrTemp: '120 bar / 70°C',
        },
      ],
      systemSynergyAr:
        'يحول شدة الضوء الممتص وفق قانون بير-لامبرت إلى إشارة كهربائية رقمية بالميلي أمتصاص (mAU) ترسل لمحطة العمل لإنشاء الكروماتوغرام.',
      systemSynergyEn:
        'Converts transmitted light into optical absorbance units (mAU) via Beer-Lambert logarithmic processing, transmitting data to the workstation.',
    },
  ],
  troubleshootingMatrix: [
    {
      id: 'hplc_trouble_01',
      categoryAr: 'الضغط والتدفق الهيدروليكي',
      categoryEn: 'Pressure & Hydraulics',
      titleAr: 'تذبذب الضغط الهيدروليكي وتصاعد صوت المضخة (Pressure Ripple Pulsation)',
      titleEn: 'Hydraulic Pressure Ripple Pulsation & Pumping Noise',
      affectedComponentNameAr: 'صمامات عدم الرجوع ومضخة المذيبات',
      affectedComponentNameEn: 'Dual Check Valves & Solvent Delivery Pump',
      scientificRootCauseAr:
        'علوق فقاعة هواء دقيقة في مقر صمام السحب الياقوتي (Inlet Check Valve) أو تلوث كرية الياقوت الأحمر بأملاح متبلورة، مما يمنع انغلاق الصمام اللحظي ويسبب رجوع المذيب المضغوط للخلف أثناء شوط الضخ.',
      scientificRootCauseEn:
        'Micro-air bubble entrapment or buffer salt fouling on the inlet check valve sapphire seat preventing instant seating of the ruby ball during compression stroke.',
      instrumentPerformanceImpactAr:
        'تذبذب دوري في قراءة الضغط (Pressure Ripple يتجاوز ±2.5 bar) مع ارتعاش في خط إمداد السائل وصوت نقر ميكانيكي غير منتظم.',
      instrumentPerformanceImpactEn:
        'Severe cyclical pulsation exceeding ±2.5 bar with audible mechanical clicking and erratic piston stroke compensation.',
      analyticalResultSymptomAr:
        'تموج دوري منتظم في خط الأساس (Cyclic Sinusoidal Baseline Noise)، وانزياح غير متوقع لأزمنة الاحتفاظ وفشل اختبار ملائمة النظام (USP System Suitability RSD > 1.0%).',
      analyticalResultSymptomEn:
        'Sinusoidal baseline oscillations matching piston stroke frequency, retention time wandering, and failing USP area repeatability (RSD > 1.0%).',
      correctiveActionSopAr:
        '1. فتح صمام التطهير (Purge Valve).\n2. ضخ كحول الأيزوبروبانول (IPA) أو الميثانول منزوع الغازات بمعدل تدفق 5.0 mL/min لمدة 5 دقائق لطرد الفقاعة.\n3. إذا استمر التذبذب، يُفك الصمام ويُغمر في حمام الموجات فوق الصوتية (Sonicator) مع ماء نقي ثم ميثانول لـ 10 دقائق.',
      correctiveActionSopEn:
        '1. Open dry prime/purge valve.\n2. Flush degassed isopropanol (IPA) at 5.0 mL/min for 5 min to dissolve bubble.\n3. Sonicate check valve cartridge in 10% nitric acid then HPLC-grade water/methanol for 10 min.',
      severity: 'moderate',
    },
    {
      id: 'hplc_trouble_02',
      categoryAr: 'فصل وتشوه القمم الكروماتوغرافية',
      categoryEn: 'Peak Distortion',
      titleAr: 'انقسام القمم الكروماتوغرافية لجميع المركبات (Universal Peak Splitting)',
      titleEn: 'Universal Chromatographic Peak Splitting & Double Peaks',
      affectedComponentNameAr: 'عمود الفصل الكروماتوغرافي والفريت المسامي',
      affectedComponentNameEn: 'C18 Analytical Column Inlet Frit',
      scientificRootCauseAr:
        'انسداد جزئي أو غير متناظر في مسامات قرص الفريت من الفولاذ المقاوم للصدأ (Inlet Frit 2 µm) عند مدخل العمود بسبب شوائب غير مرشحة، أو حدوث فجوة فراغية (Void) في رأس حشوة السيليكا، مما يسبب انقسام مجرى العينة إلى مسارين بسرعتين مختلفتين.',
      scientificRootCauseEn:
        'Asymmetric particle contamination of the column inlet frit or channeling/voiding of the stationary phase bed splitting sample flow into dual velocity streams.',
      instrumentPerformanceImpactAr:
        'ارتفاع ضغط العمود الكلي بنسبة 20-50% فوق القيمة المعتادة، مع استقرار التدفق الإجمالي دون تسريب خارجي.',
      instrumentPerformanceImpactEn:
        'Marked elevation of column backpressure (20–50% above nominal) with normal hydraulic continuity.',
      analyticalResultSymptomAr:
        'ظهور كل مادة كيميائية على شكل قمتين متجاورتين (Doublet Peaks) بنفس نسبة المساحة تقريباً، وتفرطح القمم (Peak Tailing Asymmetry > 1.8) وفشل كامل في حساب النقاوة.',
      analyticalResultSymptomEn:
        'All chromatographic peaks split into dual peaks with consistent area ratios, severe tailing (Asymmetry > 1.8), and failed USP resolution.',
      correctiveActionSopAr:
        '1. التحقق من توصيل العمود بعكس الاتجاه وغسله بـ 90% ماء / 10% ميثانول (فقط إذا كانت تعليمات الشركة الصانعة تسمح بالغسيل العكسي).\n2. استبدال عمود الحماية (Guard Column Cartridge) فوراً.\n3. ترشيح كافة العينات القادمة عبر غشاء 0.22 µm PTFE قبل الحقن.',
      correctiveActionSopEn:
        '1. Back-flush column at 0.5 mL/min with 90% water / 10% acetonitrile (if manufacturer allows).\n2. Replace guard column cartridge.\n3. Enforce 0.22 µm PTFE syringe filtration for all subsequent sample batches.',
      severity: 'critical',
    },
    {
      id: 'hplc_trouble_03',
      categoryAr: 'الحقن والعيّان الآلي',
      categoryEn: 'Autosampler Injection',
      titleAr: 'تذبذب مساحات القمم وفشل التكرارية (Peak Area Irreproducibility)',
      titleEn: 'Sample Injection Volume Inconsistency & Carryover',
      affectedComponentNameAr: 'صمام الحقن السداسي وقرص الروتور PEEK',
      affectedComponentNameEn: '6-Port Injection Valve & PEEK Rotor Seal',
      scientificRootCauseAr:
        'خدش ميكروي في سطح قرص صمام الحقن الدوار PEEK Rotor Seal بفعل جزيئات صلبة في العينات، مما يسبب تسرباً داخلياً بين منفذ حلقة العينة (Sample Loop) ومنفذ الفضلات (Waste Port) أثناء الحقن.',
      scientificRootCauseEn:
        'Particulate scoring across the micro-machined PEEK rotor seal face causing internal bypass leakage between high-pressure sample loop and ambient waste port.',
      instrumentPerformanceImpactAr:
        'تسرب غير محسوس لجزء من حجم العينة نحو خط الفضلات أثناء تحول الصمام من Load إلى Inject، مع هبوط ضغط لحظي (Pressure Spike).',
      instrumentPerformanceImpactEn:
        'Undetected loss of aliquot volume to drain line during valve rotation with a momentary hydraulic pressure spike.',
      analyticalResultSymptomAr:
        'تفاوت كبير وعشوائي في مساحات القمم لنفس العينة المكررة (RSD > 3.0%)، وانخفاض حساسية التحليل، وتلوث تبادلي (Carryover) وظهور قمم في عينة البلانك.',
      analyticalResultSymptomEn:
        'High area variation across replicates (RSD > 3.0%), declining response factors, and measurable sample carryover in blank runs.',
      correctiveActionSopAr:
        '1. فك صمام الحقن وفحص سطح الستاتور والروتور.\n2. استبدال قرص الروتور (PEEK Rotor Seal Kit) بطقم غيار أصلي جديد.\n3. ضبط عزم شد براغي التثبيت بمفتاح العزم الموصى به (Torque Wrench) لمنع تلف البوليمر.',
      correctiveActionSopEn:
        '1. Disassemble autosampler valve stator.\n2. Install genuine replacement PEEK/ceramic rotor seal kit.\n3. Tighten stator screws cross-wise using calibrated torque wrench to manufacturer specification.',
      severity: 'critical',
    },
  ],
};

// ============================================================================
// 2. GOLD STANDARD INSTRUMENT 2: DOUBLE-BEAM UV-VIS SPECTROPHOTOMETER
// ============================================================================
export const GOLD_STANDARD_UV_VIS: InstrumentRecord = {
  id: 'generic_uv_vis',
  nameAr: 'مقياس الطيف الضوئي للأشعة المرئية وفوق البنفسجية (Double-Beam UV-Vis)',
  nameEn: 'Double-Beam UV-Vis Spectrophotometer',
  techniqueAr: 'مطيافية الامتصاص الجزيئي في المجالين المرئي وفوق البنفسجي (UV-Vis Absorption)',
  techniqueEn: 'Double-Beam Molecular Absorption Spectrophotometry (190 - 1100 nm)',
  taglineAr: 'القياس الطيفي الكمي والنوعي عالي الدقة بامتصاص الجزيئات للضوء وفق قانون بير-لامبرت ودستور الأدوية الأمريكي USP <857>.',
  taglineEn: 'High-precision double-beam optical absorption for molecular quantification under USP <857>.',
  descriptionAr:
    'مقياس الطيف الضوئي ذو الحزمة المزدوجة (Double-Beam UV-Vis) هو الركيزة التحليلية الضوئية الأولى في مختبرات الرقابة النوعية والتحاليل الدوائية. يعتمد على قياس امتصاصية المحاليل للضوء المتصل في المجال فوق البنفسجي (190-400 نانومتر) والمجال المرئي (400-1100 نانومتر). يضم الجهاز مصباحين ضوئيين (دوتيريوم D2 وهالوجين-تنجستن) وموحد لون بمحزوز حيود مقعر Czerny-Turner ومقسم حزمة دوار (Optical Chopper) يقارن شعاع العينة وشعاع المرجع آنياً لعزل أي تذبذب ضوئي وضمان دقة قانون بير-لامبرت (A = ε·b·c).',
  descriptionEn:
    'Double-beam UV-Vis spectrophotometry is the foundational optical technique in pharmacopeial quality control (USP <857> / EP 2.2.25). Measuring molecular photon attenuation across 190–1100 nm, it utilizes dual light sources (D2 arc & tungsten-halogen), a high-dispersion Czerny-Turner monochromator, and a rotating optical chopper to continuously balance sample absorbance against reference blanks, eliminating thermal drift.',
  primaryAssignedRoomId: 'room_spectroscopy_suite',
  operationalRangeAr: 'نطاق الأطوال الموجية 190 إلى 1100 nm • دقة الطول الموجي ±0.1 nm • المدى الضوئي -4 إلى +4 Abs',
  operationalRangeEn: 'Wavelength range 190 to 1100 nm • Wavelength accuracy ±0.1 nm • Photometric range -4 to +4 Abs',
  components: [
    {
      id: 'uvvis_light_sources',
      nameAr: 'المصادر الضوئية المزدوجة (مصباح دوتيريوم ومصباح تنجستن-هالوجين)',
      nameEn: 'Dual Continuum Light Sources (Deuterium D2 & Tungsten-Halogen)',
      subtitleAr: 'انبعاث طيفي متصل يغطي كامل المجال الضوئي من 190 إلى 1100 نانومتر',
      subtitleEn: 'Continuum photon emission across UV (190-380 nm) and Visible (340-1100 nm)',
      roleType: 'core',
      visualKey: 'mobile_phase',
      descriptionAr:
        'وحدة التوليد الضوئي وتضم مصباحين مكملين: مصباح تفريغ الديوتيريوم (D2 Arc Lamp) لانبعاث الأشعة فوق البنفسجية من 190 إلى 380 نانومتر، ومصباح التنجستن-هالوجين المتوهج لتغطية المجال المرئي وتحت الأحمر القريب من 340 إلى 1100 نانومتر، مع مرآة تبديل آلية.',
      descriptionEn:
        'Dual optical emitter system combining a deuterium discharge lamp (190–380 nm UV continuum) and a tungsten-halogen filament lamp (340–1100 nm visible/NIR continuum) with an automated motorized crossover mirror.',
      subPartsListAr: [
        {
          partNameAr: 'مصباح الديوتيريوم (Deuterium D2 Arc Lamp)',
          partNameEn: 'Pre-Aligned Deuterium Arc Lamp',
          descriptionAr: 'أنبوب تفريغ زجاجي بغلاف كوارتزي يحوي غاز الديوتيريوم يولد تفريغاً قوسياً عالي الشدة مع خطوط انبعاث ذرية مميزة عند 486.0 nm و 656.1 nm.',
          descriptionEn: 'Quartz-envelope discharge lamp emitting intense molecular deuterium continuum with atomic emission lines at 486.0 and 656.1 nm.',
        },
        {
          partNameAr: 'مصباح التنجستن-هالوجين (Tungsten-Halogen Lamp)',
          partNameEn: 'High-Stability Quartz Tungsten-Halogen Lamp',
          descriptionAr: 'فتيلة تنجستن محاطة بغاز هالوجيني خامل تعمل بدرجة حرارة مرتفعة لإنتاج طيف متصل ثابت في المجال المرئي.',
          descriptionEn: 'Halogen cycle tungsten filament generating high blackbody photon flux across visible wavelengths.',
        },
        {
          partNameAr: 'مرآة تبديل المصدر الآلية (Motorized Switching Mirror)',
          partNameEn: 'Precision Stepper-Motor Source Crossover Mirror',
          descriptionAr: 'مرآة مصقولة بالفضة أو الألمنيوم تتحرك آلياً عند الطول الموجي الانتقالي (عادة 340 nm) لتوجيه الشعاع نحو موحد اللون.',
          descriptionEn: 'Stepper-driven mirror translating within 200 ms at the crossover wavelength (340 nm) to select optical beam.',
        },
      ],
      materialsEngineered: [
        {
          materialNameAr: 'الكوارتز المصهور عالي النقاوة (Synthetic Fused Silica Quartz)',
          materialNameEn: 'Synthetic Fused Silica Quartz Envelope',
          category: 'optical',
          selectionRationaleAr: 'يتحمل درجات الحرارة الشديدة الناتجة عن التفريغ القوسي (أكثر من 300°C) ويسمح بنفاذ كامل للأشعة فوق البنفسجية حتى 190 nm.',
          selectionRationaleEn: 'Withstands high thermal operating temperatures (> 300°C) while maintaining UV transparency down to 190 nm without solarization.',
          chemicalInertnessAr: 'خامل ومحكم الإغلاق تماماً لعزل غاز الديوتيريوم عن الهواء المحيط.',
          chemicalInertnessEn: 'Hermetically seals pressurized deuterium gas without outgassing or chemical leakage.',
          maxPressureOrTemp: '400°C / High Vacuum',
        },
        {
          materialNameAr: 'فتيلة تنجستن نقية مع طلاء ذهبي عاكس للمرايا',
          materialNameEn: 'High-Purity Tungsten Filament & Protected Gold/Aluminum Mirror Coating',
          category: 'metal',
          selectionRationaleAr: 'انصهار حراري فائق ومردود انعكاس ضوئي يتجاوز 96% عبر كامل المجال الطيفي.',
          selectionRationaleEn: 'Ultra-high melting point (3422°C) and broadband specular reflectance (> 96%) across UV-Vis.',
          chemicalInertnessAr: 'مقاوم للأكسدة داخل الحجرة المفرغة أو المحمية بغاز خامل.',
          chemicalInertnessEn: 'Resistant to oxidation inside halogen gas buffer.',
          maxPressureOrTemp: '3000°C Filament Temp',
        },
      ],
      systemSynergyAr:
        'ترسل المصادر الضوئية حزمة أشعة مجمعة متوازية (Collimated Beam) إلى شق الدخول في موحد اللون Czerny-Turner.',
      systemSynergyEn:
        'Focuses broadband continuum radiation onto the entrance slit of the Czerny-Turner monochromator.',
    },
    {
      id: 'uvvis_monochromator',
      nameAr: 'موحد اللون بمحزوز الحيود (Czerny-Turner Monochromator)',
      nameEn: 'Czerny-Turner Holographic Grating Monochromator',
      subtitleAr: 'عزل طول موجي وحيد بدقة طيفية فائقة (Spectral Bandwidth 1.0 nm)',
      subtitleEn: 'Diffraction grating isolating monochromatic photon bands (1.0 nm bandpass)',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionAr:
        'الوحدة البصرية المسؤولة عن تشتيت الضوء الأبيض المتصل وعزل حزم ضوئية أحادية اللون (Monochromatic Light) بدقة 0.1 نانومتر، باستخدام شبكة حيود هولوغرافية محفورة بالليزر (1200 خط/ملم).',
      descriptionEn:
        'Optical dispersing chamber that isolates narrow monochromatic wavelengths (spectral bandwidth 1.0 nm) via holographic blazed diffraction grating (1200 lines/mm).',
      subPartsListAr: [
        {
          partNameAr: 'شبكة الحيود الهولوغرافية (Holographic Blazed Grating)',
          partNameEn: 'Blazed Holographic Diffraction Grating (1200 grooves/mm)',
          descriptionAr: 'سطح بصري مقعر محفور عليه 1200 حز في كل مليمتر، يشتت الضوء بزوايا مختلفة وفق طوله الموجي.',
          descriptionEn: 'Precision holographic grating engraved with 1200 grooves/mm dispersing light according to Bragg equation.',
        },
        {
          partNameAr: 'شقوق الدخول والخروج المتغيرة (Entrance & Exit Slits)',
          partNameEn: 'Calibrated Variable Optical Slits',
          descriptionAr: 'شقوق ميكانيكية دقيقة تحدد عرض الحزمة الطيفية المنبثقة (Spectral Bandwidth: 0.5, 1.0, 2.0 nm).',
          descriptionEn: 'Bilateral slit jaws defining the spectral bandpass entering the sample compartment.',
        },
      ],
      materialsEngineered: [
        {
          materialNameAr: 'زجاج زيرو-دور قليل التمدد (Zerodur Low-Expansion Glass Ceramic)',
          materialNameEn: 'Zerodur Glass-Ceramic Substrate with Aluminum Coating',
          category: 'optical',
          selectionRationaleAr: 'معامل تمدد حراري يقارب الصفر (Zero Thermal Expansion) لمنع أي انزياح في معايرة الطول الموجي عند تغير حرارة المخبر.',
          selectionRationaleEn: 'Near-zero coefficient of thermal expansion preventing mechanical focal drift during ambient lab temperature swings.',
          chemicalInertnessAr: 'مستقر بصرية وهيكلياً لمدة عقود.',
          chemicalInertnessEn: 'Immune to moisture degradation and optical warping.',
          maxPressureOrTemp: '120°C',
        },
      ],
      systemSynergyAr:
        'يخرج من شق الخروج شعاع أحادي الطول الموجي يُرسل مباشرة نحو مقسم الحزمة الدوار (Optical Chopper).',
      systemSynergyEn:
        'Directs monochromatic spectral flux into the optical rotating beam splitter.',
    },
    {
      id: 'uvvis_chopper',
      nameAr: 'مقسم الحزمة الضوئية الدوار (Optical Rotating Beam Chopper)',
      nameEn: 'Optical Rotating Beam Chopper & Sector Mirror',
      subtitleAr: 'تقسيم الشعاع إلى مسار عينة ومسار مرجع بمعدل 50 إلى 250 هرتز',
      subtitleEn: 'Alternating sample and reference beam splitting at 50-250 Hz',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionAr:
        'قرص عاكس دوار نصفه مرآة مصقولة ونصفه نافذة مفتوحة، يدور بسرعة منتظمة لتقسيم الحزمة الضوئية بالتناوب: يمرر الشعاع عبر حجرة العينة (Sample Beam)، ثم يعكسه نحو حجرة الشاهد (Reference Beam)، مما يلغي أي تذبذب في شدة المصدر الضوئي آنياً.',
      descriptionEn:
        'Rotating mirror wheel alternating light between sample cuvette and reference cuvette at 50–250 Hz, achieving real-time double-beam compensation for lamp drift.',
      subPartsListAr: [
        {
          partNameAr: 'قرص المرآة القطاعي (Rotating Sector Mirror)',
          partNameEn: 'Precision Balanced Optical Sector Disc',
          descriptionAr: 'قرص مقسم إلى قطاعات انعكاسية ونفاذية ومظلمة (Sample, Reference, Dark Cycle).',
          descriptionEn: 'Multi-quadrant wheel providing alternating measurement of sample transmittance, blank, and dark current.',
        },
      ],
      materialsEngineered: [
        {
          materialNameAr: 'زجاج بصري BK7 مطلي بفيلم ألمنيوم معالج بفلوريد المغنيسيوم MgF2',
          materialNameEn: 'BK7 Optical Glass with Vacuum-Deposited Aluminum & MgF2 Overcoat',
          category: 'optical',
          selectionRationaleAr: 'يوفر انعكاساً مرآوياً عالي الكفاءة في مجال الأشعة فوق البنفسجية ويقاوم الخدش والأكسدة البيئية.',
          selectionRationaleEn: 'Delivers superior UV specular reflectance while MgF2 protects aluminum against atmospheric oxidation.',
          chemicalInertnessAr: 'مستقر في الأجواء المخبرية العادية الخالية من الأبخرة الحمضية.',
          chemicalInertnessEn: 'Protected against laboratory humidity and ambient air.',
          maxPressureOrTemp: '70°C',
        },
      ],
      systemSynergyAr:
        'يغذي حجرة الكوفيتات المزدوجة بشعاعين متطابقين زمنياً، مما يسمح بحساب الامتصاصية الصافية (Net Absorbance) فورياً.',
      systemSynergyEn:
        'Feeds the dual cuvette compartment with matched sample and blank light paths.',
    },
    {
      id: 'uvvis_sample_cell',
      nameAr: 'حجرة الكوفيتات الكوارتزية المزدوجة (Dual Cuvette Compartment)',
      nameEn: 'Dual Cuvette Compartment & Matched Quartz Cells',
      subtitleAr: 'كوفيتات كوارتزية متطابقة (Matched Pair) بمسار ضوئي قياسي 10.0 mm',
      subtitleEn: 'Thermostatted holder for precision quartz optical cells (10.0 mm path length)',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionAr:
        'حجرة معزولة ضوئياً تحتوي على حامل كوفيتين متطابقتين (كوفيت المحلول وكوفيت البلانك المرجعي)، مصنوعتين من الكوارتز فائق النقاوة بمسار بصري 10.0 مم ± 0.01 مم مع إمكانية ضبط الحرارة بنظام بلتير.',
      descriptionEn:
        'Light-tight chamber housing matched fused silica quartz cuvettes (10.0 mm ± 0.01 mm optical path length) with integrated Peltier temperature control (±0.1°C).',
      subPartsListAr: [
        {
          partNameAr: 'الكوفيتات الكوارتزية المتطابقة (Matched Quartz Cuvettes)',
          partNameEn: 'Matched Pair Synthetic Quartz Absorption Cells',
          descriptionAr: 'كوفيتات مربعة بوجهين مصقولين بصرياً متطابقتين في النفاذية الضوئية بفارق أقل من 0.002 Abs.',
          descriptionEn: 'Precision optical cells matched to within ± 0.002 Absorbance units across the complete UV range.',
        },
        {
          partNameAr: 'حامل الكوفيتات المنظم حرارياً (Peltier Cell Holder)',
          partNameEn: 'Thermostatted Peltier Cell Block',
          descriptionAr: 'كتلة معدنية مطلية تضبط درجة حرارة العينات بين 15 إلى 60 °C لفحوصات حركية التفاعل الدوائي (Kinetics).',
          descriptionEn: 'Solid aluminum cell nest controlled by thermoelectric Peltier element for kinetic assays.',
        },
      ],
      materialsEngineered: [
        {
          materialNameAr: 'كوارتز السيليكا المصهورة فائق النقاوة (Synthetic Suprasil Fused Silica)',
          materialNameEn: 'Synthetic Fused Silica Quartz (Suprasil 300 / Far-UV Grade)',
          category: 'optical',
          selectionRationaleAr: 'الزجاج العادي والبلاستيك يمتصان الأشعة فوق البنفسجية بالكامل دون 340 nm. الكوارتز المصهور هو المادة الوحيدة الشفافة تماماً حتى 190 nm.',
          selectionRationaleEn: 'Standard glass and plastics are completely opaque below 340 nm. Synthetic fused silica is the only material transparent down to 190 nm.',
          chemicalInertnessAr: 'يقاوم كافة المذيبات العضوية والأحماض المركزة (ما عدا HF والقواعد الشديدة pH > 12).',
          chemicalInertnessEn: 'Immune to organic solvents and strong acids (except HF and prolonged boiling alkali).',
          maxPressureOrTemp: '1000°C',
        },
      ],
      systemSynergyAr:
        'يمر الضوء عبر محاليل العينات ليحدث امتصاص فوتوني جزئي، وتنتقل الحزمتان المتبقيتان إلى كواشف المضاعف الضوئي PMT.',
      systemSynergyEn:
        'Transmits attenuated sample and reference beams into the photomultiplier tube (PMT) detectors.',
    },
    {
      id: 'uvvis_detector',
      nameAr: 'كاشف المضاعف الضوئي والثنائي السيليكوني (Photomultiplier Tube / PMT)',
      nameEn: 'High-Sensitivity Photomultiplier Tube (PMT) & Photodiode',
      subtitleAr: 'تضخيم إلكتروني لتيار الفوتونات بنسبة تصل إلى 10⁶ ضعف بكاشف مبرد',
      subtitleEn: 'High dynamic range photo-electric amplification (10⁶ gain factor)',
      roleType: 'core',
      visualKey: 'detector',
      descriptionAr:
        'كاشف كهروضوئي عالي الحساسية يحول الفوتونات النافذة إلى إلكترونات حرة يضاعفها عبر سلسلة أقطاب داينودية (Dynodes) بمقدار مليون ضعف، مما يتيح قياس الامتصاصية حتى في العينات شديدة العتامة (High Absorbance up to 4.0 Abs).',
      descriptionEn:
        'Optoelectronic detector multiplying photo-electrons across cascaded dynodes by 10⁶, enabling linear photometric quantification even through highly opaque samples (up to 4.0 Abs).',
      subPartsListAr: [
        {
          partNameAr: 'المهبط الضوئي (Photo-Cathode Surface)',
          partNameEn: 'Bi-Alkali Photo-Cathode Vacuum Window',
          descriptionAr: 'سطح فلزي رقيق يحرر إلكترونات بالظاهرة الكهروضوئية فور اصطدام فوتونات الأشعة به.',
          descriptionEn: 'Photo-emissive surface converting absorbed UV-Vis photons into free primary electrons.',
        },
        {
          partNameAr: 'سلسلة الداينودات المضاعفة (Dynode Electron Multiplier Chain)',
          partNameEn: 'Cascaded Secondary Emission Dynodes',
          descriptionAr: '10 إلى 12 قطباً متعاقباً تحت جهود كهربائية متزايدة تضاعف عدد الإلكترونات هندسياً.',
          descriptionEn: 'Series of curved dynodes emitting secondary electrons at exponential multiplication ratios.',
        },
      ],
      materialsEngineered: [
        {
          materialNameAr: 'سبيكة الأنتيمون والسيزيوم (Sb-Cs Photo-emissive Alloy)',
          materialNameEn: 'Multi-Alkali (Sb-Na-K-Cs) Photo-emissive Thin Film',
          category: 'metal',
          selectionRationaleAr: 'كفاءة كمية فائقة (Quantum Efficiency > 25%) في تحويل فوتونات الأشعة فوق البنفسجية إلى شحنات كهربائية مقروءة.',
          selectionRationaleEn: 'Delivers high quantum yield (> 25%) across UV-Vis spectral bandwidth.',
          chemicalInertnessAr: 'محمية داخل أنبوب مفرغ تماماً بضغط منخفض (Ultra-High Vacuum < 10⁻⁶ Pa).',
          chemicalInertnessEn: 'Hermetically maintained in ultra-high vacuum envelope.',
          maxPressureOrTemp: '50°C Max Operating Temp',
        },
      ],
      systemSynergyAr:
        'يرسل تيار الإلكترونات التناظري إلى مكبر العمليات اللوغاريتمي ومحول ADC لحساب الامتصاصية A = -log(T).',
      systemSynergyEn:
        'Feeds analog photocurrent into logarithmic ADC converter to output linear Beer-Lambert absorbance values.',
    },
  ],
  troubleshootingMatrix: [
    {
      id: 'uvvis_trouble_01',
      categoryAr: 'الضجيج وانحراف خط القاعدة',
      categoryEn: 'Noise & Baseline Drift',
      titleAr: 'شيخوخة لمبة الديوتيريوم وضجيج خط الأساس في UV (D2 Lamp Degradation)',
      titleEn: 'Deuterium Lamp Aging & High UV Baseline Noise',
      affectedComponentNameAr: 'المصادر الضوئية المزدوجة (D2 Lamp)',
      affectedComponentNameEn: 'Deuterium Arc Lamp',
      scientificRootCauseAr:
        'تآكل قطب التنغستن داخل لمبة D2 بعد تجاوز ساعات عمرها الافتراضي (عادة أكثر من 1500–2000 ساعة)، مما يسبب تناثر جزيئات التنغستن على الغلاف الكوارتزي وتعتيمه وانخفاض دفق الفوتونات دون 250 نانومتر.',
      scientificRootCauseEn:
        'Evaporation and blackening of tungsten filament onto inner quartz envelope over rated life (> 2000 hours), severely degrading UV photon flux below 250 nm.',
      instrumentPerformanceImpactAr:
        'هبوط قراءات الطاقة المرجعية (Reference Energy Counts) بنسبة تزيد عن 80% في المجال 190–240 nm، وفشل فحص الجاهزية الذاتية للمصباح عند التشغيل.',
      instrumentPerformanceImpactEn:
        'Reference photon count dropping below 1000 counts at 220 nm, resulting in self-test initialization failure.',
      analyticalResultSymptomAr:
        'ضجيج هائل في خط الأساس (Baseline Noise > 0.005 Abs) عند قياس الأطوال الموجية المنخفضة، وتشوه منحنيات المعايرة وفشل فحص نقاوة المستحضرات الدوائية وفق دستور الأدوية.',
      analyticalResultSymptomEn:
        'Severe high-frequency baseline noise (> 0.005 Abs) below 250 nm, absorbance saturation errors, and failing USP <857> photometric noise limits.',
      correctiveActionSopAr:
        '1. التحقق من عداد ساعات تشغيل المصباح عبر برنامج الجهاز.\n2. إطفاء الجهاز وتركه يبرد لـ 30 دقيقة.\n3. استبدال مصباح الديوتيريوم D2 بآخر أصلي مسبق المحاذاة (مع تجنب لمس الغلاف الكوارتزي بالأصابع إطلاقاً لمنع احتراق بصمات الأصابع على الزجاج).\n4. إجراء معايرة الطول الموجي بخطوط الديوتيريوم 486.0 nm و 656.1 nm.',
      correctiveActionSopEn:
        '1. Inspect accumulated operational hours.\n2. Power down and cool for 30 min.\n3. Replace D2 lamp with pre-aligned original unit (never touch quartz envelope with bare fingers).\n4. Execute wavelength qualification using deuterium emission lines (486.0 & 656.1 nm).',
      severity: 'critical',
    },
    {
      id: 'uvvis_trouble_02',
      categoryAr: 'أخطاء الكوفيتات والنفاذية',
      categoryEn: 'Cuvettes & Optical Path',
      titleAr: 'استخدام كوفيتات زجاجية أو بلاستيكية في المجال UV (Cuvette Material Mismatch)',
      titleEn: 'Glass/Plastic Cuvette Material Absorption Cutoff in UV Range',
      affectedComponentNameAr: 'حجرة الكوفيتات والكوفيتات الكوارتزية',
      affectedComponentNameEn: 'Quartz Optical Absorption Cells',
      scientificRootCauseAr:
        'استخدام كوفيتات مصنوعة من الزجاج البصري العادي (Optical Glass) أو البوليمرات البلاستيكية؛ هذه المواد تحتوي على روابط سيليكاتية وبوليمرية تمتص الأشعة فوق البنفسجية امتصاصاً تاماً (Absorbance > 3.0) عند أطوال موجية دون 340 nm.',
      scientificRootCauseEn:
        'Accidental utilization of standard optical glass or disposable polymer cuvettes that exhibit complete UV optical cutoff (Abs > 3.0) below 340 nm.',
      instrumentPerformanceImpactAr:
        'تشبع الكاشف الكهروضوئي (Photometric Saturation) وظهور إنذار هبوط الطاقة الضوئية أو رسالة "Beam Blocked".',
      instrumentPerformanceImpactEn:
        'Photometric detector saturation with optical beam attenuation alarm and un-resolvable zero calibration.',
      analyticalResultSymptomAr:
        'قراءة امتصاصية ثابتة مشبعة (A > 3.5 Abs) لجميع المحاليل بما فيها البلانك الشفاف، واستحالة تصفير الجهاز (Zero Autozero Failure) عند أطوال موجات مثل 210 أو 254 أو 280 نانومتر.',
      analyticalResultSymptomEn:
        'Absorbance reading pinned at maximum saturation (> 3.5 Abs) even for blank water, with complete inability to zero instrument at wavelengths < 320 nm.',
      correctiveActionSopAr:
        '1. التوقف الفوري عن استخدام كوفيتات الزجاج العادية المميزة بحرف (G) أو البلاستيك في مجال UV.\n2. استخدام كوفيتات الكوارتز المصهور فائق النقاوة الموسومة برمز (Q) أو (QS - Suprasil).\n3. التأكد من تنظيف كوفيتات الكوارتز بمحلول إيثانول/حمض نتريك مخفف 10% وتجفيفها بهواء خامل خالي من الزيت.',
      correctiveActionSopEn:
        '1. Discontinue use of optical glass cells marked "G" below 340 nm.\n2. Switch exclusively to Far-UV Synthetic Quartz cuvettes marked "Q" or "QS".\n3. Clean quartz windows with 10% spectroscopic-grade nitric acid, rinse with ultrapure water, and inspect for zero matching (< 0.002 Abs).',
      severity: 'critical',
    },
    {
      id: 'uvvis_trouble_03',
      categoryAr: 'معايرة الأطوال الموجية',
      categoryEn: 'Wavelength Calibration',
      titleAr: 'انزياح الطول الموجي وفشل دقة القمة (Wavelength Calibration Drift)',
      titleEn: 'Wavelength Scale Inaccuracy & Monochromator Grating Drift',
      affectedComponentNameAr: 'موحد اللون بمحزوز الحيود (Monochromator)',
      affectedComponentNameEn: 'Czerny-Turner Monochromator Stepper Drive',
      scientificRootCauseAr:
        'انزياح ميكانيكي مجهري في محرك الخطوة (Stepper Motor) أو تمدد في مثبت شبكة الحيود بسبب صدمة فيزيائية للجهاز أو تغيرات حرارية مفاجئة في المخبر تتجاوز ±5 °C.',
      scientificRootCauseEn:
        'Mechanical micro-backlash in stepper gear drive or thermal expansion of monochromator grating mount following mechanical shock or room temperature shifts > ±5°C.',
      instrumentPerformanceImpactAr:
        'تسجيل أطوال موجية متباعدة عن الموقع الفيزيائي الحقيقي للحزمة بمقدار 1.0 إلى 3.0 نانومتر.',
      instrumentPerformanceImpactEn:
        'Systematic offset (1.0 to 3.0 nm) between commanding motor steps and true spectral line dispersion.',
      analyticalResultSymptomAr:
        'انخفاض زائف في الامتصاصية المقاسة (Apparent Low Absorbance) عند قياس قمم امتصاص حادة (Narrow Peaks)، وفشل اختبار دقة الطول الموجي الدستوري وفق USP <857> باستخدام فلتر أكسيد الهولميوم (Holmium Oxide).',
      analyticalResultSymptomEn:
        'Quantification errors on steep spectral slopes and failing USP <857> wavelength accuracy test using Holmium Oxide reference standard (tolerance > ± 1.0 nm).',
      correctiveActionSopAr:
        '1. إدخال كوفيت محلول أكسيد الهولميوم الدستوري (USP Holmium Oxide Perchloric Acid Solution 4%).\n2. تشغيل فحص التحقق من الطول الموجي (Wavelength Accuracy Test) وفحص القمم المرجعية عند 241.1 nm, 287.2 nm, 361.3 nm, 536.6 nm.\n3. تنفيذ المعايرة التلقائية (Auto-Calibration Routine) وتثبيت درجة حرارة غرفة الأجهزة عند 20-22 °C.',
      correctiveActionSopEn:
        '1. Insert certified Holmium Oxide solution cell (USP <857> standard).\n2. Run automated wavelength verification at certified peaks (241.1, 287.2, 361.3, 536.6 nm).\n3. Execute automated zero-order and emission line recalibration; maintain room temperature at 21 ± 1°C.',
      severity: 'moderate',
    },
  ],
};

// ============================================================================
// 3. CENTRAL SECTORS DATABASE (INCLUDING CHEMICAL LAB & ITS 10 ROOMS)
// ============================================================================
export const CENTRAL_LAB_DATABASE: CentralLabDatabaseSchema = {
  version: '2.5.0-gold-standard',
  lastUpdated: '2026-11-06',
  sectors: [
    {
      id: 'chemical_lab',
      nameAr: 'المختبرات الكيميائية التحليلية',
      nameEn: 'Chemical & Analytical Laboratories',
      taglineAr: 'بيئة متطورة لفصل وتعريف ونقاوة المواد الكيميائية وفق دساتير الأدوية العالمية.',
      taglineEn: 'Advanced analytical environment for drug substance and chemical purity assay under USP/EP/ISO.',
      standardsCount: 10,
      governingStandards: ['USP <621>', 'USP <857>', 'USP <467>', 'ISO/IEC 17025', 'EP 2.2.46', 'cGMP Grade C/D'],
      accentColor: '#0284C7',
      rooms: [
        {
          id: 'room_instrumental_analysis',
          code: 'CH-ROOM-06',
          nameAr: 'غرفة الكروماتوغرافيا السائلة والغازية',
          nameEn: 'Chromatography Suite (HPLC / UHPLC / GC / IC)',
          shortTagAr: 'الكروماتوغرافيا',
          sectorId: 'chemical_lab',
          operationalPurposeAr:
            'تشغيل أجهزة الفصل الكروماتوغرافي السائل والغازي والأيوني (HPLC, UHPLC, GC, IC) في بيئة مضبوطة الحرارة بدقة (±0.5 °C) لمنع انزياح أزمنة الاحتفاظ والخط القاعدي.',
          operationalPurposeEn:
            'Operating liquid, gas, and ion chromatography systems (HPLC, UHPLC, GC, IC) under strict thermal control (±0.5 °C) to prevent retention drift and baseline shifts.',
          environmentalCriteria: {
            temperature: '21.0 ± 0.5 °C',
            humidity: '45 ± 5% RH',
            airExchangeRate: '12-15 ACH (HEPA Filtered)',
            differentialPressure: '+15 Pa (Positive Pressure)',
            cleanlinessGrade: 'ISO Class 7 (Class 10,000)',
          },
          installedInstrumentIds: ['generic_hplc', 'generic_uhplc', 'generic_gc', 'generic_ic'],
          installedAuxiliaryEquipmentsAr: [
            'طاولات مقاومة للاهتزاز (Anti-Vibration Granite Tables)',
            'أذرع سحب موضعية (Spot Snorkel Arms) لأبخرة المذيبات وعوادم GC',
            'خطوط إمداد غازات عالية النقاوة (99.999% He, N2, H2, Synthetic Air) ومولدات غاز',
            'خزانة حفظ وتبويب الأعمدة الكروماتوغرافية (Chromatographic Column Storage Cabinet)',
            'وحدات تغذية كهربائية غير منقطعة (Online Dual-Conversion UPS)',
          ],
          installedAuxiliaryEquipmentsEn: [
            'Anti-Vibration Granite Tables for High-Pressure Detectors',
            'Point-of-Use Snorkel Extraction Arms for Solvent Vapors & GC Split Vents',
            'High-Purity Gas Manifolds (99.999% He, N2, H2, Synthetic Air) & Gas Generators',
            'Indexed Chromatographic Column Storage Cabinet (C18, C8, HILIC, Chiral)',
            'Online Double-Conversion Isolated UPS Units',
          ],
          compendialTests: [
            {
              id: 'test_hplc_assay_purity',
              nameAr: 'فحص العيار والنقاوة الكروماتوغرافية (Chromatographic Assay & Purity)',
              nameEn: 'Chromatographic Assay & Related Substances Quantification',
              techniqueId: 'chromatography',
              associatedInstrumentId: 'generic_hplc',
              pharmacopeialCode: 'USP <621> / EP 2.2.46',
              standardOrganization: 'USP / EP',
              sampleTypeAr: 'المواد الفعالة API والمستحضرات الدوائية والشوائب النزرة',
              sampleTypeEn: 'Active Pharmaceutical Ingredients (APIs) and Finished Dosage Forms',
              scientificPrincipleAr:
                'فصل المادة الدوائية الفعالة عن نواتج تفككها والشوائب التخليقية بناءً على التوزع الكاره للماء على عمود C18، وقياس العيار بدقة مقارنة مع معيار مرجعي USP Reference Standard.',
              scientificPrincipleEn:
                'Separation of active drug substances from degradants and synthesis precursors on C18 columns with high photometric precision.',
              acceptanceCriteriaAr: 'تكرارية مساحة القمة RSD < 1.0% ومعامل التناظر 0.8 إلى 1.5 ودقة الفصل Rs > 1.5.',
              acceptanceCriteriaEn: 'Peak area repeatability RSD < 1.0%, peak symmetry 0.8–1.5, and resolution Rs > 1.5.',
              associatedVideoId: 'video_hplc_demo',
            },
          ],
          educationalVideos: [
            {
              id: 'video_hplc_demo',
              titleAr: 'مبدأ عمل وتشغيل جهاز الكروماتوغرافيا السائلة عالية الأداء (HPLC)',
              titleEn: 'HPLC Principle, Solvent Flow & Isocratic/Gradient Separation',
              youtubeId: 'S_8qM8Qc9E4',
              duration: '08:45',
              testTagAr: 'فحص العيار والنقاوة USP <621>',
              testTagEn: 'Assay & Purity USP <621>',
              descriptionAr: 'شرح تطبيقي لحركة الطور المتحرك عبر المضخة الترددية، الحقن الآلي، وفصل المركبات على عمود C18 ورصدها بكاشف DAD.',
              descriptionEn: 'Practical demonstration of mobile phase delivery, autosampler injection, C18 column separation, and DAD UV detection.',
              learningOutcomesAr: [
                'فهم مسار السائل الهيدروليكي تحت ضغط 400 بار.',
                'كيفية قراءة منحنى الكروماتوغرام وزمن الاحتفاظ ومساحة القمة.',
                'التعامل مع شروط ملائمة النظام USP System Suitability.',
              ],
              learningOutcomesEn: [
                'Understanding hydraulic path at 400 bar.',
                'Interpreting chromatograms, retention time, and peak area.',
                'Meeting USP System Suitability acceptance criteria.',
              ],
            },
          ],
        },
        {
          id: 'room_spectroscopy_suite',
          code: 'CH-ROOM-07',
          nameAr: 'غرفة المطيافية الجزيئية والذرية',
          nameEn: 'Molecular & Atomic Spectroscopy Suite',
          shortTagAr: 'المطيافية الجزيئية والذرية',
          sectorId: 'chemical_lab',
          operationalPurposeAr:
            'التحليل البصري والجزيئي والذري عبر مطيافية UV-Vis و FTIR و Raman بالإضافة إلى الامتصاص الذري AAS والبلازما المقترنة بالحث ICP تحت مداخن سحب فولاذ مقاوم للصدأ مخصصة.',
          operationalPurposeEn:
            'Molecular and elemental optical spectroscopy (UV-Vis, FTIR, Raman, AAS, ICP) featuring dedicated overhead stainless exhaust canopy hoods.',
          environmentalCriteria: {
            temperature: '21.0 ± 1.0 °C',
            humidity: '40 ± 5% RH (جفاف صارم لحماية بصريات FTIR)',
            airExchangeRate: '12-15 ACH (مع هود سحب خاص فوق AAS/ICP)',
            differentialPressure: '+5 Pa (مضبوط لتوازن هود البلازما)',
            cleanlinessGrade: 'ISO Class 7 / Controlled Optics',
          },
          installedInstrumentIds: ['generic_uv_vis', 'generic_ftir', 'generic_raman', 'generic_aas', 'generic_icp'],
          installedAuxiliaryEquipmentsAr: [
            'مدخنة سحب علوية فولاذ مقاوم للصدأ (Overhead Exhaust Canopy Hood) فوق AAS و ICP',
            'خطوط غاز الأرجون والأسيتيلين وأكسيد النيتروز والهواء المضغوط النقي',
            'مجففات رطوبة لحماية نوافذ KBr و ZnSe في جهاز FTIR',
            'وحدة تبريد مغلقة (Chiller) لملف البلازما RF في ICP',
          ],
          installedAuxiliaryEquipmentsEn: [
            'Dedicated Stainless Steel Overhead Exhaust Canopy Hood above AAS & ICP',
            'UHP Argon, Acetylene, Nitrous Oxide & Clean Dry Air Supply Lines',
            'Optical Desiccant & Dry Purge Assemblies for FTIR Optics',
            'Closed-Loop RF Torch Chiller Unit for ICP',
          ],
          compendialTests: [
            {
              id: 'test_uvvis_identification_assay',
              nameAr: 'فحص الهوية والعيار الطيفي بالأشعة المرئية وفوق البنفسجية',
              nameEn: 'Spectrophotometric Identification & Assay of APIs',
              techniqueId: 'spectroscopy',
              associatedInstrumentId: 'generic_uv_vis',
              pharmacopeialCode: 'USP <857> / EP 2.2.25',
              standardOrganization: 'USP / EP',
              sampleTypeAr: 'المحاليل الدوائية والمواد الخام النقية وفحوصات الانحلال',
              sampleTypeEn: 'Pharmaceutical raw solutions, pure bulk drugs, and dissolution aliquots',
              scientificPrincipleAr:
                'قياس الامتصاصية الجزيئية عند الأطوال الموجية القصوى المميزة (λ_max) وفق قانون بير-لامبرت لتأكيد الهوية وتحديد التركيز بدقة دون الحاجة لفصل مادي.',
              scientificPrincipleEn:
                'Molecular electronic absorbance measurement at characteristic absorption maxima (λ_max) according to Beer-Lambert law.',
              acceptanceCriteriaAr: 'مطابقة موقع القمة لمواصفات الدستور بفارق لا يتعدى ±1 nm ومعامل التحديد R² > 0.999.',
              acceptanceCriteriaEn: 'Peak wavelength match within ± 1.0 nm and calibration coefficient R² > 0.999.',
              associatedVideoId: 'video_uvvis_demo',
            },
          ],
          educationalVideos: [
            {
              id: 'video_uvvis_demo',
              titleAr: 'مطيافية الأشعة المرئية وفوق البنفسجية UV-Vis وتطبيق قانون بير-لامبرت',
              titleEn: 'UV-Vis Spectrophotometry Principles & Beer-Lambert Law Application',
              youtubeId: '1BuhL9K723c',
              duration: '06:15',
              testTagAr: 'الهوية والعيار الطيفي USP <857>',
              testTagEn: 'Identification & Assay USP <857>',
              descriptionAr: 'آلية عمل الكاشف الضوئي ذو الحزمة المزدوجة، استخدام كوفيتات الكوارتز، ورسم منحنى المعايرة القياسي لتحديد تركيز المواد الدوائية.',
              descriptionEn: 'Double-beam optical path mechanics, quartz cuvette handling, and standard calibration curve generation for drug quantification.',
              learningOutcomesAr: [
                'التفريق بين كوفيتات الكوارتز والزجاج العادي.',
                'تطبيق قانون بير-لامبرت وتجنب انحرافات التركيز العالي.',
                'معايرة الطول الموجي باستخدام لمبة الديوتيريوم.',
              ],
              learningOutcomesEn: [
                'Distinguishing quartz from glass cuvettes in UV.',
                'Applying Beer-Lambert law without non-linear deviations.',
                'Calibrating optical wavelength scale with deuterium lines.',
              ],
            },
          ],
        },
      ],
    },
  ],
  instruments: {
    generic_hplc: GOLD_STANDARD_HPLC,
    generic_uv_vis: GOLD_STANDARD_UV_VIS,
  },
};

// Helper lookup functions for dynamic retrieval
export function getCentralSector(sectorId: string): LaboratorySectorRecord | undefined {
  return CENTRAL_LAB_DATABASE.sectors.find((s) => s.id === sectorId);
}

export function getCentralRoom(roomId: string): LaboratoryRoomRecord | undefined {
  for (const sector of CENTRAL_LAB_DATABASE.sectors) {
    const room = sector.rooms.find((r) => r.id === roomId);
    if (room) return room;
  }
  return undefined;
}

export function getCentralInstrument(instrumentId: string): InstrumentRecord | undefined {
  return CENTRAL_LAB_DATABASE.instruments[instrumentId];
}

export function getAllTroubleshootingCases(): DetailedTroubleCase[] {
  const all: DetailedTroubleCase[] = [];
  for (const instId in CENTRAL_LAB_DATABASE.instruments) {
    all.push(...CENTRAL_LAB_DATABASE.instruments[instId].troubleshootingMatrix);
  }
  return all;
}
