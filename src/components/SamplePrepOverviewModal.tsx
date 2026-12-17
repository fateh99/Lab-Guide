import React from 'react';
import { X, ShieldCheck, BookOpen, AlertTriangle, CheckCircle2, FileText, FlaskConical, Layers, Zap } from 'lucide-react';
import { CategoryTheme } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode?: boolean;
  theme: CategoryTheme;
  instrumentId?: string;
}

interface SpecItem {
  paramAr: string;
  paramEn: string;
  valAr: string;
  valEn: string;
}

interface PrepDetail {
  titleAr: string;
  titleEn: string;
  standardAr: string;
  standardEn: string;
  summaryAr: string;
  summaryEn: string;
  principlesAr: string[];
  principlesEn: string[];
  specs: SpecItem[];
  safetyAr: string[];
  safetyEn: string[];
}

const PREP_DETAILS: Record<string, PrepDetail> = {
  generic_fume_hood: {
    titleAr: 'خزانة سحب الأبخرة والغازات الكيميائية',
    titleEn: 'Chemical Laboratory Fume Hood',
    standardAr: 'معيار السلامة المخبرية EN 14175 / OSHA 1910.1450',
    standardEn: 'EN 14175 / OSHA 1910.1450 Compliance',
    summaryAr: 'منظومة حماية أولية لعزل وحبس الأبخرة السامة والغازات المتطايرة والرذاذ المتصاعد أثناء تحضير العينات والمذيبات العضوية.',
    summaryEn: 'Primary engineering containment system designed to safely evacuate toxic vapours, volatile solvent fumes, and hazardous chemical aerosols.',
    principlesAr: [
      'سرعة سحب هوائي منتظمة عند فتحة الساش (Face Velocity) تتراوح بين 0.4 إلى 0.6 م/ث.',
      'حواجز هوائية خلفية ثلاثية (Aerodynamic Baffles) لتصريف الغازات الثقيلة والخفيفة بكفاءة متوازنة.',
      'نافذة زجاجية مصفحة أمان (Laminated Safety Glass) مع محدد ارتفاع تشغيلي لا يتجاوز 40-50 سم.',
    ],
    principlesEn: [
      'Uniform face velocity maintained between 0.40 and 0.60 m/s across the variable sash opening.',
      'Triple aerodynamic rear baffles ensuring optimal removal of both heavy solvent vapours and lighter fumes.',
      'Counterbalanced laminated safety glass sash with 40-50 cm ergonomic operating lock.',
    ],
    specs: [
      { paramAr: 'سرعة السحب الاسمي', paramEn: 'Nominal Face Velocity', valAr: '0.50 m/s ± 10%', valEn: '0.50 m/s ± 10%' },
      { paramAr: 'مادة حوض وسطح العمل', paramEn: 'Worktop Material', valAr: 'راتنج إيبوكسي مصبوب مقاوم للأحماض', valEn: 'Monolithic Acid-Resistant Epoxy Resin' },
      { paramAr: 'معدل الاحتواء والتحكم', paramEn: 'Containment Index (SF6)', valAr: '< 0.01 ppm (DIN EN 14175-3)', valEn: '< 0.01 ppm (DIN EN 14175-3)' },
      { paramAr: 'أنظمة الإنذار', paramEn: 'Alarm System', valAr: 'إنذار صوتي وضوئي عند هبوط التدفق < 0.3 م/ث', valEn: 'Audible/Visual low-flow alarm (< 0.3 m/s)' },
    ],
    safetyAr: [
      'عدم استخدام الخزانة كمخزن دائم للعبوات الكيميائية لمنع اضطراب التدفق الهوائي الصفيحي.',
      'إجراء فحص الدخان الدوري (Smoke Pattern Testing) والتحقق من المعايرة كل 12 شهراً.',
    ],
    safetyEn: [
      'Never use the hood for long-term solvent storage to preserve laminar containment aerodynamics.',
      'Annual face velocity calibration and airflow visualization smoke testing per EN 14175.',
    ],
  },
  generic_rotary_evaporator: {
    titleAr: 'المبخر الدوراني المخبري',
    titleEn: 'Digital Rotary Vacuum Evaporator',
    standardAr: 'إزالة واسترجاع المذيبات وفق USP <621> / ASTM E1148',
    standardEn: 'Solvent Removal per USP <621> / ASTM E1148',
    summaryAr: 'جهاز تفريغ دوراني يستخدم لفصل واستخلاص المذيبات العضوية بلطف وبسرعة عالية تحت ضغط منخفض وحرارة معتدلة دون تفكيك العينات الحساسة.',
    summaryEn: 'Gentle and rapid evaporation apparatus operating under reduced pressure to isolate sensitive analytes without thermal degradation.',
    principlesAr: [
      'دوران دورق التبخير ينشئ غشاءً سائلاً رقيقاً على الجدار الداخلي يضاعف مساحة التبخير السطحي بأكثر من 4 أضعاف.',
      'تقليل الضغط الداخلي يخفض نقطة غليان المذيبات بنسب تتجاوز 40-60°م مما يحمي المركبات الدوائية الحساسة للحرارة.',
      'تكثيف البخار عبر مكثف لولبي مبرد بماء أو مبرد خارجي (Chiller) وجمعه في دورق استقبال محكم.',
    ],
    principlesEn: [
      'Flask rotation forms a thin, continuous liquid film multiplying the active evaporative surface area by >4x.',
      'Controlled vacuum lowers solvent boiling points significantly, preserving heat-labile pharmaceutical compounds.',
      'Highly efficient coiled glass condenser recovers condensates safely into a sealed collection flask.',
    ],
    specs: [
      { paramAr: 'نطاق سرعة الدوران', paramEn: 'Rotation Speed Range', valAr: '20 - 280 د/د (RPM) بمحرك عديم الفرش', valEn: '20 - 280 rpm with brushless drive' },
      { paramAr: 'نطاق حرارة الحمام', paramEn: 'Bath Temperature Range', valAr: 'درجة حرارة الغرفة حتى 210°م (ماء/زيت)', valEn: 'Ambient to 210°C (water/oil compatible)' },
      { paramAr: 'مساحة سطح التكثيف', paramEn: 'Condenser Surface Area', valAr: '1500 سم² زجاج بوروسيليكات 3.3', valEn: '1500 cm² Borosilicate Glass 3.3' },
      { paramAr: 'حد التفريغ الأقصى', paramEn: 'Ultimate Vacuum Limit', valAr: '< 2 mbar مع صمام تنفيس رقمي', valEn: '< 2 mbar with digital vacuum control' },
    ],
    safetyAr: [
      'استخدام زجاج مطلي ببوليمر الأمان (Safety Coated Glassware) لمنع الانفجار الداخلي تحت التفريغ.',
      'مراقبة معدل التبريد لمنع تصاعد أبخرة المذيبات المتطايرة نحو مضخة التفريغ.',
    ],
    safetyEn: [
      'Employ safety-coated borosilicate glassware to protect against potential vacuum implosions.',
      'Ensure cooling fluid circulates effectively before initiating vacuum distillation.',
    ],
  },
  generic_centrifuge: {
    titleAr: 'جهاز الطرد المركزي المبرد فائق السرعة',
    titleEn: 'Refrigerated High-Speed Centrifuge',
    standardAr: 'فصل الأطوار المعلقات وفق DIN 58970 / USP <1058>',
    standardEn: 'Phase Separation per DIN 58970 / USP <1058>',
    summaryAr: 'جهاز فصل ميكانيكي يعتمد على قوة الطرد المركزي النسبية (RCF) لترسيب المواد الصلبة وتصفية رواسب العينات وفصل الأطوار السائلة في درجات حرارة محكومة بدقة.',
    summaryEn: 'Benchtop phase separation instrument utilizing relative centrifugal field (RCF) to precipitate precipitates and clear samples at controlled temperatures.',
    principlesAr: [
      'تسريع قوى التثفيل النسبية حتى 21,000 xg لإحداث ترسيب سريع للبروتينات والشوائب الدقيقة.',
      'نظام تبريد خالي من مركبات الفريون الضارة يحافظ على العينة عند 4°م حتى أثناء أقصى سرعة دوران.',
      'حساس عدم توازن إلكتروني فوري (Imbalance Detection) يوقف المحرك تلقائياً عند أي عدم تناسق في أوزان الأنابيب.',
    ],
    principlesEn: [
      'Generates relative centrifugal force (RCF) exceeding 21,000 xg for rapid pelleting and clarifaction.',
      'Eco-friendly refrigeration maintains sample integrity at 4°C even at maximum rated speeds.',
      'Electronic dynamic imbalance detection automatically halts the rotor upon mass variance.',
    ],
    specs: [
      { paramAr: 'السرعة القصوى (RPM)', paramEn: 'Maximum Speed', valAr: '15,000 د/د (21,380 xg)', valEn: '15,000 rpm (21,380 xg)' },
      { paramAr: 'نطاق درجات الحرارة', paramEn: 'Temperature Range', valAr: '-10°م إلى +40°م (دقة ±1°م)', valEn: '-10°C to +40°C (±1°C accuracy)' },
      { paramAr: 'سعة عضو الدوران', paramEn: 'Rotor Capacity', valAr: '24 أنبوب مخروطي سعة 1.5/2.0 مل', valEn: '24 x 1.5/2.0 mL microcentrifuge tubes' },
      { paramAr: 'مستويات التسارع والفرملة', paramEn: 'Acc / Dec Profiles', valAr: '10 مستويات تسارع و 10 مستويات كبح ناعم', valEn: '10 acceleration / 10 braking profiles' },
    ],
    safetyAr: [
      'موازنة الأنابيب المتناظرة بدقة متناهية بالكتلة والكتلة الحجمية لمنع تلف عمود الدوران.',
      'استخدام أغطية العزل الحيوي (Aerosol-Tight Rotor Lids) للتعامل مع العينات السامة أو البيولوجية.',
    ],
    safetyEn: [
      'Ensure symmetrical sample tube balancing by both mass and volume before starting.',
      'Utilize certified aerosol-tight rotor covers when processing hazardous liquids.',
    ],
  },
  generic_ultrasonic_bath: {
    titleAr: 'حمام الموجات فوق الصوتية وتشتيت الغازات',
    titleEn: 'Multi-Frequency Ultrasonic Degasser Bath',
    standardAr: 'إزالة الغازات المذابة وفق USP <621> للمحاليل الكروماتوغرافية',
    standardEn: 'Degassing per USP <621> Chromatography Solvents',
    summaryAr: 'حمام تكهف مائي يعمل بالموجات فوق الصوتية لتشتيت الغازات الذائبة في الأطوار المتحركة، وتفكيك التكتلات في العينات الصلبة واستخلاص المواد الفعالة بدقة.',
    summaryEn: 'High-performance ultrasonic bath providing cavitation energy for mobile phase degassing and solid-liquid compound extraction.',
    principlesAr: [
      'توليد ملايين الفقاعات المجهرية بالتكهف الصوتي التي تنفجر موضعياً محررة طاقة تشتت الغازات وتفتت التكتلات.',
      'خاصية تفريغ الغازات المتقدمة (Pulse / Degas Mode) تجمع الفقاعات الذائبة وتطردها بسرعة.',
      'خاصية التردد الترددي (Sweep Function) تضمن توزيعاً متجانساً وموحداً للموجات داخل كامل الحوض دون نقاط ميتة.',
    ],
    principlesEn: [
      'Generates microscopic acoustic cavitation bubbles that implode violently to shear agglomerates and release dissolved gases.',
      'Specialized Pulse/Degas mode bundles microbubbles to accelerate outgassing of mobile phases.',
      'Sweep frequency modulation distributes sonic field evenly across the tank, avoiding dead zones.',
    ],
    specs: [
      { paramAr: 'التردد الصوتي الفعال', paramEn: 'Ultrasonic Frequency', valAr: '37 kHz قياسي / 80 kHz دقيق', valEn: '37 kHz standard / 80 kHz fine' },
      { paramAr: 'سعة الحوض', paramEn: 'Tank Capacity', valAr: '5.7 لتر من فولاذ مقاوم للصدأ SUS304', valEn: '5.7 Liters (SUS304 Stainless Steel)' },
      { paramAr: 'قدرة التسخين', paramEn: 'Heating Power', valAr: '400 واط (نطاق من 30°م إلى 80°م)', valEn: '400 W (30°C to 80°C adjustable)' },
      { paramAr: 'نظام المؤقت الرقمي', paramEn: 'Digital Timer', valAr: 'من 1 إلى 60 دقيقة أو تشغيل مستمر', valEn: '1 to 60 minutes or continuous mode' },
    ],
    safetyAr: [
      'عدم تشغيل الجهاز أبداً والحوض جاف بدون ماء لتجنب احتراق المحولات الكهرضغطية (Transducers).',
      'عدم وضع الأوعية مباشرة على قاع الحوض واستخدام سلة التعليق الشبكية دائماً.',
    ],
    safetyEn: [
      'Never operate the unit without adequate liquid fill level to avoid burning piezo-transducers.',
      'Always suspend sample beakers in the immersion basket; never place them directly on the tank base.',
    ],
  },
  generic_spe_manifold: {
    titleAr: 'منظومة الاستخلاص بالطور الصلب (SPE Manifold)',
    titleEn: 'Solid Phase Extraction Vacuum Manifold',
    standardAr: 'تنقية العينات الصيدلانية وفق USP <621> / EPA Method 525',
    standardEn: 'Sample Cleanup per USP <621> / EPA Method 525',
    summaryAr: 'منظومة استخلاص وفصل متقدمة لتركيز وتنقية العينات التحليلية الدوائية وإزالة التداخلات المعقدة في مصفوفة العينة قبل حقنها في HPLC أو GC.',
    summaryEn: 'High-throughput solid phase extraction system for concentrating trace analytes and removing matrix interferents prior to chromatographic assay.',
    principlesAr: [
      'امتزاز انتقائي للمركب المستهدف أو الشوائب على حشوة العمود (C18, Silica, Ion-Exchange, HLB).',
      'تطبيق تفريغ منتظم عبر الغطاء يسحب المحاليل بمعدل تدفق صفيحي منضبط (1-2 مل/دقيقة).',
      'شطف الملوثات أولاً، ثم استخلاص وإذابة المادة المراد تحليلها (Elution) بحجم مذيب ضئيل يركز العينة.',
    ],
    principlesEn: [
      'Selective retention of analyte or matrix contaminants on chemical sorbent beds (C18, HLB, Ion-Exchange).',
      'Controlled vacuum pull ensures uniform droplet elution flow rates (1-2 mL/min) across all ports.',
      'Interferents are washed to waste, followed by selective elution with minimal solvent volume for concentration.',
    ],
    specs: [
      { paramAr: 'عدد المنافذ المستقلة', paramEn: 'Active Extraction Ports', valAr: '24 منفذاً مع محابس PTFE مستقلة', valEn: '24 individual PTFE stopcock valves' },
      { paramAr: 'مادة حوض التفريغ', paramEn: 'Vacuum Basin Material', valAr: 'كتلة زجاج بوروسيليكات سميكة متينة', valEn: 'Heavy-wall borosilicate glass tank' },
      { paramAr: 'توافق حوامل التجميع', paramEn: 'Collection Racks', valAr: 'أنابيب 10, 12, 16 مم وقوارير حقن Autosampler', valEn: '10, 12, 16 mm tubes & Autosampler vials' },
      { paramAr: 'نطاق مقياس التفريغ', paramEn: 'Vacuum Gauge Range', valAr: '0 إلى -100 kPa (0 إلى -30 inHg)', valEn: '0 to -100 kPa (0 to -30 inHg)' },
    ],
    safetyAr: [
      'فحص الحوض الزجاجي بعناية للتأكد من خلوه من أي شروخ شعرية قبل تسليط ضغط التفريغ.',
      'تفريغ نفايات المذيبات بانتظام وعدم السماح بدخول السوائل إلى مسار مضخة الفاكيوم.',
    ],
    safetyEn: [
      'Inspect glass vacuum basin for hairline micro-cracks before applying negative pressure.',
      'Install an in-line solvent trap flask between the manifold and vacuum pump.',
    ],
  },
  generic_vortex_mixer: {
    titleAr: 'جهاز الخلط الدوامي عالي التردد',
    titleEn: 'Digital Touch Vortex Mixer',
    standardAr: 'إذابة وتجنيس العينات وفق USP <1251> / ASTM E1153',
    standardEn: 'Sample Homogenization per USP <1251> / ASTM E1153',
    summaryAr: 'جهاز مزج ميكانيكي سريع يعتمد على حركة دائرية لا مركزية عالية التردد لتوليد دوامة داخل أنابيب الاختبار تضمن تجنيساً فورياً للمحاليل والمساحيق.',
    summaryEn: 'High-frequency orbital vortexing device creating an intense fluid vortex in tubes for instantaneous sample dissolution and resuspension.',
    principlesAr: [
      'محرك لا مركزي عالي العزم يولد حركة مدارية بقطر 4.5 مم تحدث دوامة هيدروديناميكية قوية.',
      'إمكانية التفعيل التلقائي باللمس (Touch-Start) بمجرد الضغط الخفيف بأنبوب الاختبار على الكوب السيليكوني.',
      'قاعدة ثقيلة مصبوبة من سبيكة الزنك مع أرجل ماصة للاهتزاز تثبت الجهاز تماماً على سطح طاولة المختبر دون انزلاق.',
    ],
    principlesEn: [
      'High-torque eccentric motor drives 4.5 mm orbital motion, forming an intense vertical liquid vortex.',
      'Ergonomic Touch-Start mode activates instantly upon gentle downward tube pressure.',
      'Heavy die-cast zinc housing with suction feet absorbs vibration, preventing bench walking at 3000 RPM.',
    ],
    specs: [
      { paramAr: 'نطاق السرعة المدارية', paramEn: 'Speed Range', valAr: '0 إلى 3000 د/د (RPM) قابلة للضبط المستمر', valEn: '0 to 3000 rpm stepless variable' },
      { paramAr: 'قطر المدار الاهتزازي', paramEn: 'Orbital Diameter', valAr: '4.5 مم لخلط فعال وفوري', valEn: '4.5 mm for rapid mixing vortex' },
      { paramAr: 'أوضاع التشغيل', paramEn: 'Operating Modes', valAr: 'تلامسي بالضغط (Touch) أو مستمر (Continuous)', valEn: 'Touch mode and Continuous mode' },
      { paramAr: 'وزن الجهاز والثبات', paramEn: 'Instrument Net Weight', valAr: '3.8 كغ مع أقدام مطاطية ماصة للصدمات', valEn: '3.8 kg heavy zinc base with suction feet' },
    ],
    safetyAr: [
      'إحكام إغلاق أغطية الأنابيب وقوارير الحقن جيداً قبل الخلط لمنع تطاير رذاذ العينات والمذيبات.',
      'استخدام السرعات التدريجية مع السوائل اللزجة لمنع فوران السائل خارج الوعاء.',
    ],
    safetyEn: [
      'Ensure sample vials and microcentrifuge tubes are tightly capped prior to vortexing.',
      'Ramp speeds progressively with viscous solutions to prevent splashing.',
    ],
  },
  generic_ph_meter: {
    titleAr: 'جهاز قياس الأس الهيدروجيني والجهد الكهربائي المخبري الدقيق (pH / mV / ORP)',
    titleEn: 'Research-Grade Benchtop pH / mV / ORP Meter',
    standardAr: 'الامتثال الدستوري وفق USP <791> / Ph. Eur. 2.2.3 / ISO 10523',
    standardEn: 'USP <791> / Ph. Eur. 2.2.3 / ISO 10523 Compliance',
    summaryAr: 'مقياس جهدي فائق الممانعة (> 10¹² Ω) لقياس الأس الهيدروجيني (pH) وجهد الأكسدة والاختزال (ORP) باستخدام بصلة زجاج سيليكات الليثيوم ومرجع Ag/AgCl ثنائي الوصلة مع تعويض حراري آلي Pt1000.',
    summaryEn: 'Ultra-high-impedance (> 10¹² Ω) potentiometric analyzer for precise pH and ORP determination using a hydrated lithia-silicate membrane, double-junction Ag/AgCl reference, and Pt1000 ATC.',
    principlesAr: [
      'تبادل أيوني انتقائي لأيونات H₃O⁺ عبر الطبقة الهلامية المتميهة لبصلة الزجاج بميل نيرنست -59.16 mV/pH عند 25.0 °C.',
      'مضخم إلكترومتر فائق الممانعة (> 10¹² Ω) مع كابل محوري محمي يمنع انقسام الجهد عبر مقاومة الزجاج العالية.',
      'مرجع ثنائي الوصلة (Double-Junction Ag/AgCl) يحجز أيونات الفضة بعيداً عن محاليل Tris والبروتينات والكبريتيدات.',
    ],
    principlesEn: [
      'Selective H₃O⁺ ion exchange across a 50 nm hydrated lithia-silicate gel layer following the -59.16 mV/pH Nernst slope at 25.0 °C.',
      'Ultra-high-impedance (> 10¹² Ω) FET electrometer prevents polarizing current draw across 10–80 MΩ glass membranes.',
      'Double-junction Ag/AgCl reference architecture prevents silver-complex clogging in Tris buffers, proteins, and sulfides.',
    ],
    specs: [
      { paramAr: 'مجال ودقة تفريق pH', paramEn: 'pH Range & Resolution', valAr: '-2.000 إلى 20.000 pH (دقة 0.001 pH)', valEn: '-2.000 to 20.000 pH (0.001 pH resolution)' },
      { paramAr: 'مجال الجهد mV / ORP', paramEn: 'mV / ORP Measurement Range', valAr: '± 2000.0 mV (دقة تفريق 0.1 mV)', valEn: '± 2000.0 mV (0.1 mV resolution)' },
      { paramAr: 'ممانعة مدخل الإلكترومتر', paramEn: 'Input Electrometer Impedance', valAr: '> 10¹² أوم (1 تيرا أوم) عبر مدخل BNC ذهبي', valEn: '> 10¹² Ω via gold-plated coaxial BNC' },
      { paramAr: 'حدود المعايرة GLP', paramEn: 'GLP Calibration Limits', valAr: 'الميل 95–102% والإزاحة ± 15 mV (معايرة محيطة بـ 2–5 نقاط)', valEn: 'Slope 95–102%, Zero Offset ± 15 mV (2–5 pt bracketing)' },
    ],
    safetyAr: [
      'يُمنع تخزين القطب الزجاجي جافاً أو في الماء المقطر النقي؛ يُحفظ دائماً في محلول 3.0 M KCl الخاص.',
      'فتح ثقب تعبئة المحلول المرجعي أثناء القياس واستخدام ظروف معايرة طازجة غير منتهية لـ pH 10.01.',
    ],
    safetyEn: [
      'Never store glass pH electrodes dry or in deionized water; keep the bulb hydrated in 3.0 M KCl storage solution.',
      'Open the reference refill sleeve during measurement and discard open alkaline pH 10.01 buffers promptly.',
    ],
  },
  generic_conductivity_meter: {
    titleAr: 'جهاز قياس التوصيلية الكهربائية والمقاومة النوعية والأملاح الكلية (USP <645>)',
    titleEn: 'Pharmaceutical Water Conductivity, Resistivity & TDS Benchtop Meter',
    standardAr: 'الامتثال الدستوري وفق USP <645> المراحل 1–3 و Ph. Eur. 2.2.38 و ISO 7888',
    standardEn: 'USP <645> Stages 1–3 / Ph. Eur. 2.2.38 / ISO 7888 Compliance',
    summaryAr: 'مقياس توصيلية متناوب متغير التردد مصمم لاختبارات المياه الصيدلانية فائقة النقاوة ومياه الحقن (WFI حتى 18.2 MΩ·cm) والمحاليل الأيونية المركزة عبر خلايا التيتانيوم ثنائية الأقطاب وخلية الأقطاب الأربعة مع حساس Pt1000 Class AA.',
    summaryEn: 'Multi-frequency AC phase-sensitive conductometer engineered for Pharmaceutical Water (PW/WFI up to 18.2 MΩ·cm) and high-ionic buffers using 2-pole Titanium flow cells and 4-pole Platinum/Glassy-Carbon sensors.',
    principlesAr: [
      'تطبيق موجة جيبية متناوبة منخفضة السعة متغيرة التردد (50 Hz–50 kHz) مع معالج طور رقمي (Lock-In DSP) لإلغاء الاستقطاب والسعة.',
      'خلية تيتانيوم ثنائية الأقطاب متحدة المركز (K = 0.01–0.1 cm⁻¹) داخل حجرة تدفق مغلقة لمنع ذوبان غاز CO₂ الجوي أثناء فحص WFI.',
      'مسبار حرارة بلاتيني مدمج Pt1000 Class AA (±0.1 °C) مع تعطيل التعويض الحراري آلياً عند إجراء المرحلة الأولى من USP <645>.',
    ],
    principlesEn: [
      'Variable-frequency AC sinusoidal excitation (50 Hz–50 kHz) with quadrature Lock-In DSP eliminates Faradaic polarization and reactive capacitance.',
      'Concentric 2-pole Titanium flow cell (K = 0.01–0.1 cm⁻¹) inside a sealed chamber isolates WFI samples from atmospheric CO₂ acidification.',
      'Embedded Class AA Pt1000 RTD (±0.1 °C) supports native uncompensated USP <645> Stage 1–3 temperature-limit tables.',
    ],
    specs: [
      { paramAr: 'مجال التوصيلية الكهربائية', paramEn: 'Conductivity Measuring Range', valAr: '0.001 µS/cm إلى 1,000 mS/cm (تدرج آلي)', valEn: '0.001 µS/cm to 1,000 mS/cm auto-ranging' },
      { paramAr: 'المقاومة النوعية و TDS', paramEn: 'Resistivity & TDS Range', valAr: 'حتى 18.2 MΩ·cm (0.055 µS/cm) • TDS حتى 500 g/L', valEn: 'Up to 18.2 MΩ·cm • TDS up to 500 g/L' },
      { paramAr: 'الدقة الحرارية الدستورية', paramEn: 'Temperature Accuracy', valAr: '± 0.1 °C عبر حساس Pt1000 Class AA مدمج', valEn: '± 0.1 °C via integrated Class AA Pt1000 probe' },
      { paramAr: 'التحقق من الإلكترونيات وثابت الخلية', paramEn: 'Verification & Cell Constants', valAr: 'مقاومة مرجعية ± 0.1% ومعايرة KCl المعتمدة NIST', valEn: 'Shunt resistor check ±0.1% & NIST KCl (84/1413 µS/cm)' },
    ],
    safetyAr: [
      'إيقاف التعويض الحراري (Uncompensated / Raw Mode) إلزامياً عند تقييم المرحلة الأولى من USP <645>.',
      'التأكد من خلو فجوة خلية التيتانيوم أو الخلية الرباعية من فقاعات الهواء المجهرية ومنع تعرض مياه WFI للهواء قبل القراءة.',
    ],
    safetyEn: [
      'Always turn OFF temperature compensation (Uncompensated Raw Mode) during USP <645> Stage 1 WFI verification.',
      'Purge micro-air bubbles from the concentric cell slot and keep WFI sealed from laboratory air CO₂.',
    ],
  },
  generic_ise_meter: {
    titleAr: 'جهاز تحليل الأيونات بالأقطاب الانتقائية للأيونات (ISE Analyzer)',
    titleEn: 'Ion-Selective Electrode (ISE) & Potentiometric Ion Analyzer',
    standardAr: 'الامتثال الدستوري وفق Ph. Eur. 2.2.36 / ASTM D1179 / ISO 10359',
    standardEn: 'Ph. Eur. 2.2.36 / ASTM D1179 / ISO 10359 Compliance',
    summaryAr: 'محلل جهدي متعدد القنوات (> 10¹³ Ω) للقياس المباشر أو بطريقة الإضافة القياسية لأيونات الفلوريد والكلوريد والبوتاسيوم والكالسيوم والنترات والأمونيا عبر بلورات صلبة (LaF₃) وأغشية بوليمرية أيونوفورية وحساسات غاز ePTFE مع تحريك بارد ومحاليل TISAB.',
    summaryEn: 'Dual-channel > 10¹³ Ω potentiometric ion meter quantifying F⁻, Cl⁻, K⁺, Ca²⁺, NO₃⁻, and NH₃ via solid-state LaF₃ crystals, PVC ionophore membranes, and ePTFE gas sensors with Known Addition and Gran Plot.',
    principlesAr: [
      'استجابة انتقائية وفق معادلة نيكولسكي–أيزنمان عبر بلورة LaF₃(Eu²⁺) المفردة أو الأيونوفورات التاجية (Valinomycin) أو انتشار الغاز عبر ePTFE.',
      'تثبيت القوة الأيونية ومعامل النشاط (γ) وتحرير المعقدات المعدنية باستخدام محاليل TISAB / ISA وتحت تحريك مغناطيسي بارد ثابت السرعة.',
      'تطبيق خوارزميات المعايرة اللوغاريتمية متعددة العقود وطريقة الإضافة القياسية (Known Addition) ومنحنى غران لتفادي أثر المصفوفات المعقدة.',
    ],
    principlesEn: [
      'Nikolsky–Eisenman selective potential across Eu-doped LaF₃ single crystals, macrocyclic PVC ionophore membranes, or hydrophobic ePTFE gas barriers.',
      'Constant ionic strength (TISAB / ISA) locks activity coefficient γ, regulates pH, and decomplexes bound Al³⁺/Fe³⁺ species under non-heating stirring.',
      'Built-in Non-Linear Low-Level, Known Addition, Sample Addition, and Gran Plot modes handle complex matrices per Ph. Eur. 2.2.36.',
    ],
    specs: [
      { paramAr: 'مجال التركيز الأيوني', paramEn: 'Dynamic Concentration Range', valAr: '10⁻⁶ M إلى 1.0 M (حتى 0.02 ppm للفلوريد)', valEn: '10⁻⁶ M to 1.0 M (down to 0.02 ppm F⁻)' },
      { paramAr: 'ميل نيرنست المعياري (25 °C)', paramEn: 'Nernstian Slope Acceptance', valAr: '± 54 إلى ± 60 mV/dec (أحادي) | ± 26 إلى ± 30 (ثنائي)', valEn: '±54–60 mV/dec (z=±1) | ±26–30 mV/dec (z=±2)' },
      { paramAr: 'دقة قراءة الإلكترومتر', paramEn: 'Dual-Channel EMF Resolution', valAr: '± 2000.0 mV بدقة 0.01 mV وممانعة > 10¹³ أوم', valEn: '± 2000.0 mV at 0.01 mV resolution (> 10¹³ Ω)' },
      { paramAr: 'القطب المرجعي الملحق', paramEn: 'Reference Salt-Bridge System', valAr: 'مرجع ثنائي الوصلة قابل لتعبئة KNO₃ / NH₄NO₃ الخالي من التداخل', valEn: 'Interference-free sleeve double-junction (KNO₃ / NH₄NO₃)' },
    ],
    safetyAr: [
      'تعبئة الحجرة الخارجية للمرجع بمحلول خالٍ من الأيون المقاس (مثل KNO₃ عند تحليل الكلوريد، وليس KCl أبداً).',
      'إضافة نسبة موحدة من محلول TISAB II / ISA لكل المعايير والعينات، وتجنب المنظفات مع حساسات الغاز الكارهة للماء ePTFE.',
    ],
    safetyEn: [
      'Fill double-junction reference outer bridges with non-interfering salts (e.g., 1 M KNO₃ for Cl⁻ tests, never KCl).',
      'Always maintain identical TISAB/ISA dilution ratios across standards and samples; avoid surfactants with ePTFE gas probes.',
    ],
  },
  generic_toc_analyzer: {
    titleAr: 'جهاز تحليل الكربون العضوي الكلي (Total Organic Carbon / TOC Analyzer)',
    titleEn: 'Total Organic Carbon (TOC) Analyzer (UV-Persulfate / Membrane Conductivity)',
    standardAr: 'الامتثال الدستوري وفق USP <643> / Ph. Eur. 2.2.44 / JP 2.59',
    standardEn: 'USP <643> / Ph. Eur. 2.2.44 / JP 2.59 Compliance',
    summaryAr: 'محلل فائق الحساسية (0.03 ppb – 50 ppm) يجمع التحميض بحمض الفوسفوريك والأكسدة الضوئية الكيميائية بمصباح UV ثنائي 185/254 nm وبيركبريتات الصوديوم مع عزل غاز CO₂ عبر غشاء PTFE الكاره للماء وقياس التوصيلية التفاضلية لتحرير المياه الصيدلانية واختبارات التنظيف.',
    summaryEn: 'Ultra-sensitive 0.03 ppb–50 ppm TOC analyzer uniting phosphoric acid TIC stripping, 185/254 nm UV-persulfate oxidation, and selective PTFE membrane differential conductivity for WFI release and cGMP cleaning validation.',
    principlesAr: [
      'أكسدة ضوئية كيميائية فائقة باستخدام أشعة 185 nm (توليد جذور الهيدروكسيل •OH) و 254 nm لتنشيط بيركبريتات الصوديوم (SO₄•⁻).',
      'حاجز غشائي انتقائي من ePTFE يسمح بعبور غاز CO₂ فقط نحو حلقة القياس الداخلية، مانعاً تداخل الأحماض القوية والكلوريد والأملاح.',
      'حساب آلي لاختبار صلاحية النظام USP <643> SST بمقارنة استرجاع 1,4-بنزوكوينون مقابل السكروز ضمن حدود 85%–115%.',
    ],
    principlesEn: [
      'Dual-wavelength 185/254 nm UV quartz spiral photolysis + sodium persulfate achieves complete oxidation even of refractory aromatics.',
      'Hydrophobic 50 µm PTFE gas membrane passes neutral CO₂ selectively while blocking Cl⁻, NO₃⁻, SO₄²⁻, and strong acid interference.',
      'Automated USP <643> System Suitability math verifies 85%–115% recovery between 0.50 mg C/L Sucrose and 1,4-Benzoquinone.',
    ],
    specs: [
      { paramAr: 'مجال الكشف والقياس', paramEn: 'Detection & Linear Range', valAr: '0.03 µg/L (ppb) إلى 50,000 ppb (50 ppm)', valEn: '0.03 ppb LOD up to 50 ppm C dynamic range' },
      { paramAr: 'مفاعل الأكسدة الضوئية', paramEn: 'UV Oxidation Reactor', valAr: 'ملف كوارتز Suprasil نافذ لـ 185 nm و 254 nm', valEn: 'Suprasil synthetic fused silica coil (185/254 nm)' },
      { paramAr: 'العينات والقرص الآلي', paramEn: 'Vial Autosampler System', valAr: 'قوارير 40 مل منخفضة الكربون بأغطية PTFE مثقوبة عند السحب', valEn: '40 mL <10 ppb certified vials w/ PTFE-lined septa' },
      { paramAr: 'حد المياه الصيدلانية', paramEn: 'Pharmacopeial Limit', valAr: '≤ 500 ppb C لمياه PW و WFI بسجل 21 CFR Part 11', valEn: '≤ 500 ppb C for PW & WFI (21 CFR Part 11 trail)' },
    ],
    safetyAr: [
      'فصل الكربون غير العضوي (NPOC Acid-Sparge) في العينات عالية القلوية، وإبعاد قوارير العينات عن أبخرة المعقمات الكحولية.',
      'التحقق من صلاحية محلول بيركبريتات الصوديوم وإجراء اختبار SST الدوري بالسكروز والبنزوكوينون قبل تحرير WFI.',
    ],
    safetyEn: [
      'Engage Acid-Sparge NPOC mode for high-alkalinity waters and isolate sample vials from alcohol wipes or volatile lab VOCs.',
      'Verify fresh persulfate oxidant and complete Sucrose / 1,4-Benzoquinone SST recovery (85%–115%) before WFI batch release.',
    ],
  },
  generic_dissolved_oxygen_meter: {
    titleAr: 'جهاز قياس الأكسجين المذاب البصري والـ BOD (Optical LDO & BOD Meter)',
    titleEn: 'Optical Luminescence (LDO) & Polarographic Dissolved Oxygen / BOD Meter',
    standardAr: 'الامتثال الدستوري وفق ISO 17289 / ASTM D888 / Standard Methods 4500-O',
    standardEn: 'ISO 17289 / ASTM D888 / SM 4500-O Compliance',
    summaryAr: 'محطة قياس الأكسجين المذاب والطلب البيوكيميائي BOD₅ بتقنية إخماد الوميض الضوئي لصبغة البلاتينيوم-بورفيرين (Stern–Volmer LDO) دون استهلاك للأكسجين ودون حاجة لتحريك العينة، مع مسبار كلارك القطبي الثانوي وحساس بارومتري مدمج.',
    summaryEn: 'Dual-technology Optical LDO & Clark Polarographic meter quantifying dissolved oxygen (0–50 mg/L) and 5-day BOD₅ via blue-LED Pt-porphyrin luminescence lifetime quenching with built-in barometer and salinity compensation.',
    principlesAr: [
      'إثارة صبغة Pt-Porphyrin بضوء LED أزرق (470 nm) وقياس تأخر الطور للوميض الأحمر (650 nm) وفق معادلة ستيرن–فولمر دون استهلاك للأكسجين.',
      'تصميم مسبار مخروطي IP68 يغلق عنق قارورة BOD الزجاجية (300 مل) بإحكام للقياس الساكن التام (Zero-Flow) دون فقاعات هوائية.',
      'دمج حساس ضغط جوي بارومتري MEMS وتصحيح الملوحة لتحويل نسبة التشبع بدقة إلى التركيز الكتلي mg/L.',
    ],
    principlesEn: [
      'Modulated 470 nm blue LED excites immobilized Pt-porphyrin foil; O₂ quenching shortens 650 nm emission lifetime with zero oxygen consumption.',
      'Self-sealing tapered probe collar fits standard 24/40 300 mL glass BOD bottles for true static zero-flow BOD₀ and DO₅ determination.',
      'Solid-state MEMS barometer and salinity compensation apply Benson–Krause / Weiss solubility equations across altitude and brine.',
    ],
    specs: [
      { paramAr: 'مدى قياس الأكسجين المذاب', paramEn: 'Dissolved Oxygen Range', valAr: '0.00 – 50.00 mg/L (0.0 – 500.0% تشبع)', valEn: '0.00 – 50.00 mg/L (0.0 – 500.0% Air Sat)' },
      { paramAr: 'متطلبات التحريك والتدفق', paramEn: 'Sample Stirring Requirement', valAr: '0.00 سم/ث بصرياً (LDO) / ≥15 سم/ث لكلارك', valEn: 'Zero-flow (Optical LDO) / ≥15 cm/s (Clark cell)' },
      { paramAr: 'الدقة والبارومتر المدمج', paramEn: 'Accuracy & Barometric Comp', valAr: '± 0.1 mg/L مع بارومتر MEMS 450–1,100 hPa', valEn: '± 0.1 mg/L w/ MEMS barometer (450–1,100 hPa)' },
      { paramAr: 'حساب الطلب البيوكيميائي', paramEn: 'BOD₅ Protocol Integration', valAr: 'حاسبة BOD₅ لـ 5 أيام عند 20.0 °C مع تصحيح البذور', valEn: '5-day 20.0 °C BOD₅ dilution & seed-blank calculator' },
    ],
    safetyAr: [
      'تجنب فرك أو كشط سطح غشاء اللومينوفور الأسود وعدم تعريضه للمذيبات العضوية مثل الأسيتون.',
      'إجراء معايرة التشبع 100% داخل غمد مرطب مشبع ببخار الماء (100% RH) وليس في هواء الغرفة الجاف.',
    ],
    safetyEn: [
      'Never scrub the carbon-black optical foil cap or expose it to ketone/aromatic solvents; rinse gently with DI water.',
      'Always calibrate 100% air saturation inside a humidified water-saturated sleeve (100% RH), never dry bench air.',
    ],
  },
  generic_thermostatic_water_bath: {
    titleAr: 'الحمام المائي الحراري الدوراني للمعايرة (Thermostatic Calibration Water Bath 25.0 °C)',
    titleEn: 'Precision Circulating Thermostatic Calibration Water Bath (25.0 °C)',
    standardAr: 'الامتثال الدستوري وفق USP <791> / USP <645> / DIN 12876 Class III',
    standardEn: 'USP <791> / USP <645> / DIN 12876 Class III Compliance',
    summaryAr: 'حمام مائي دوراني مخصص لغرفة الأس الهيدروجيني والتوصيلية لضبط حرارة بفرات NIST القياسية ومحاليل KCl (1413 µS/cm) وعينات المرحلة الثانية عند 25.00 ± 0.03 °C داخل حوض فولاذي 316L بغطاء هرمي مانع للتقطير.',
    summaryEn: 'Forced-convection PID isothermal bath holding NIST pH buffers, KCl conductivity standards, and USP <645> Stage 2 water flasks at 25.00 ± 0.03 °C inside a 316L stainless tank under a drip-free gable polycarbonate lid.',
    principlesAr: [
      'مضخة تدوير هيدروليكية (12 لتر/دقيقة) تقضي على التدرج الحراري وتضمن تجانساً بمقدار ±0.02 °C حول قوارير البفرات و KCl.',
      'غطاء هرمي مائل من البولي كربونات يوجّه قطرات التكثف إلى جدران الحوض الجانبية لمنع تخفيف المعايير المفتوحة.',
      'نظام أمان مستقل مزدوج (حساس Pt100 مزدوج + عوامة انخفاض الماء + قاطع حراري ميكانيكي DIN 12876 Class III).',
    ],
    principlesEn: [
      '12 L/min forced-convection centrifugal circulator eliminates thermal stratification to ±0.02 °C across all NIST standard bottles.',
      'Hinged sloped polycarbonate gable roof channels steam condensate safely down tank walls rather than dripping into open standards.',
      'Independent DIN 12876 Class III low-liquid float and capillary over-temperature safety limiter paired with duplex Class AA Pt100 probes.',
    ],
    specs: [
      { paramAr: 'الاستقرار والتجانس الحراري', paramEn: 'Thermal Stability (25.00 °C)', valAr: '± 0.02 °C إلى ± 0.03 °C بدقة عرض 0.01 °C', valEn: '± 0.02 °C to ± 0.03 °C at 0.01 °C resolution' },
      { paramAr: 'مادة الحوض والسخان', paramEn: 'Basin & Heater Metallurgy', valAr: 'فولاذ 316L مسحوب بلا لحام وسخان Incoloy 825', valEn: 'Deep-drawn seamless AISI 316L tank & Incoloy 825 coil' },
      { paramAr: 'سعة الحوض والترتيب', paramEn: 'Bath Capacity & Tray', valAr: '12 لتر مع صينية مثقبة ومشابك لـ 6 قوارير معايرة', valEn: '12 L basin w/ 316L perforated tray & flask spring clips' },
      { paramAr: 'درجة الأمان والحماية', paramEn: 'Safety Protection Class', valAr: 'DIN 12876 Class III (FL) حماية من الغليان الجاف', valEn: 'DIN 12876 Class III (FL) dry-boil independent cutout' },
    ],
    safetyAr: [
      'التعبئة بالماء المقطر أو منزوع الأيونات من النوع الثاني فقط (ممنوع استخدام ماء الصنبور لمنع التآكل بالكلوريد والتكلس).',
      'إغلاق الغطاء الهرمي الشفاف باستمرار لتقليل التبخر ومنع انطلاق إنذار انخفاض مستوى الماء.',
    ],
    safetyEn: [
      'Fill strictly with distilled or Type II deionized water (never chloride-rich tap water) to avoid stainless steel pitting corrosion.',
      'Keep hinged polycarbonate gable cover closed during equilibration to minimize evaporation and preserve ±0.02 °C stability.',
    ],
  },
  generic_ich_climatic_chamber: {
    titleAr: 'مقصورة الثبات المناخي الدوائية (ICH Q1A Stability Chamber — الحرارة والرطوبة)',
    titleEn: 'ICH Q1A(R2) Multi-Zone Climatic Stability Chamber (25°C/60% RH | 40°C/75% RH)',
    standardAr: 'الامتثال الدستوري وفق ICH Q1A(R2) / USP <1150> / WHO TRS 1010 / 21 CFR Part 11',
    standardEn: 'ICH Q1A(R2) / USP <1150> / WHO Zone I–IVb / FDA 21 CFR Part 11 Compliance',
    summaryAr: 'مقصورة ثبات مناخية دوائية مصممة لثبات الظروف طويلة الأمد (25°C/60% RH) والمسرّعة (40°C/75% RH) ببطانة فولاذ 316L، تدوير هواء صفحي أفقي، وترطيب فوق صوتي بماء منزوع الأيونات.',
    summaryEn: 'Validated reach-in climatic chamber sustaining continuous Long-Term (25°C/60% RH) and Accelerated (40°C/75% RH) stability studies inside an electropolished 316L liner with horizontal laminar airflow and DI steam humidification.',
    principlesAr: [
      'تدفق هواء صفحي أفقي عبر ظهر مثقب من فولاذ 316L يضمن تجانس ±0.5 °C و ±2.0% RH على كافة الأرفف.',
      'توليد رطوبة بماء منزوع الأيونات (< 5 µS/cm) يمنع تراكم الأملاح أو انسداد مستشعر الرطوبة السعوي.',
      'باب زجاجي داخلي مقوّى بسخان مضاد للتكثف يتيح فحص وسحب العينات دون كسر الاتزان المناخي للغرفة.',
    ],
    principlesEn: [
      'Horizontal laminar airflow plenum across perforated 316L wire shelves maintains < ±0.5 °C / < ±2.0% RH spatial uniformity.',
      'Type II DI water (< 5 µS/cm) ultrasonic/steam generator prevents mineral scaling and white-dust contamination on blister packs.',
      'Heated tempered glass inner door minimizes excursion spikes during scheduled pull-points and meets 21 CFR Part 11 audit trail rules.',
    ],
    specs: [
      { paramAr: 'نطاق الحرارة والرطوبة', paramEn: 'Temperature & RH Control', valAr: '+10 إلى +60 °C (±0.2 °C) • 20–90% RH (±1.5%)', valEn: '+10 to +60 °C (±0.2 °C) • 20%–90% RH (±1.5%)' },
      { paramAr: 'البرامج القياسية ICH', paramEn: 'ICH Zone Profiles', valAr: '25°C/60% • 30°C/65% • 30°C/75% • 40°C/75% RH', valEn: '25°C/60% • 30°C/65% • 30°C/75% • 40°C/75% RH' },
      { paramAr: 'مادة الحجرة والعزل', paramEn: 'Chamber Liner & Insulation', valAr: 'فولاذ AISI 316L مصقول + رغوة PU بسماكة 80 مم', valEn: 'Electropolished AISI 316L + 80 mm CFC-free PU foam' },
      { paramAr: 'نظام المراقبة والتوثيق', paramEn: 'Data & SCADA Compliance', valAr: 'مسجل متعقب Pt100 + توقيع إلكتروني 21 CFR Part 11', valEn: 'Pt100 Class A + 21 CFR Part 11 audit & SMS alarms' },
    ],
    safetyAr: [
      'استخدام ماء منزوع الأيونات (< 5 µS/cm) حصراً لخزان الترطيب وتنظيف الحوض شهرياً لمنع النمو الميكروبي.',
      'عدم تكديس العينات فوق 70% من مساحة الرف وترك فجوة 5 سم عن الجدران لضمان دوران الهواء الصفحي.',
    ],
    safetyEn: [
      'Feed strictly Type II DI water (< 5 µS/cm) into the humidifier reservoir and sanitize the water sump monthly.',
      'Load shelves below 70% area coverage with ≥ 50 mm wall clearance so horizontal laminar airflow remains unobstructed.',
    ],
  },
  generic_photostability_chamber: {
    titleAr: 'مقصورة اختبار الثبات الضوئي للأدوية (ICH Q1B Photostability Chamber)',
    titleEn: 'ICH Q1B Option 2 Photostability Test Chamber (UV-A + Visible)',
    standardAr: 'الامتثال الدستوري وفق ICH Q1B Option 2 / ISO 10977 / ISO 18916',
    standardEn: 'ICH Q1B Option 2 / ISO 10977 / Quinine Actinometry Compliance',
    summaryAr: 'مقصورة ثبات ضوئي قياسية تجمع بين مصابيح الأشعة فوق البنفسجية القريبة UV-A (320–400 nm) ومصابيح الضوء الأبيض البارد D65 مع مجسي إشعاع ولوكسمتر متكاملين ومجس كينين الأكتينومتري.',
    summaryEn: 'Dual-source ICH Q1B Option 2 photostability chamber delivering ≥ 200 W·h/m² near-UV (320–400 nm) and ≥ 1.2 million lux·h cool-white visible exposure with radiometric auto-shutoff and ISO-grade quinine actinometry.',
    principlesAr: [
      'مصدرا إضاءة منفصلان ومطابقان لخيار ICH Q1B Option 2: أنابيب UV-A (320–400 nm) وأنابيب ضوء نهاري D65.',
      'مستشعران كوانتيان مدمجان (UV Radiometer + Luxmeter) يقيسان الجرعة التراكمية بدقة W·h/m² و lux·h ويوقفان التعريض آلياً.',
      'غلاف تبريد قسري (25.0 ± 1.0 °C) يفصل التفكك الضوئي عن التفكك الحراري أثناء الاختبار.',
    ],
    principlesEn: [
      'Separate Option 2 spectral banks: narrow-band UV-A fluorescent lamps (320–400 nm) and D65 cool-white visible tubes.',
      'Integrated NIST-calibrated UV-A radiometer and cosine-corrected photopic luxmeter terminate exposure upon hitting target dose.',
      'Forced-air jacket holds 25.0 ± 1.0 °C so thermal degradation cannot confound true photochemical degradation kinetics.',
    ],
    specs: [
      { paramAr: 'الجرعة القياسية المدمجة', paramEn: 'Minimum ICH Q1B Dose', valAr: '≥ 200 W·h/m² (UV-A) + ≥ 1.2M lux·h (مرئي)', valEn: '≥ 200 W·h/m² Near-UV + ≥ 1.2M lux·h Visible' },
      { paramAr: 'الطيف الضوئي UV-A', paramEn: 'Near-UV Spectral Band', valAr: '320–400 nm (قمة انبعاث 355–365 nm)', valEn: '320–400 nm (peak emission 355–365 nm)' },
      { paramAr: 'التحقق الكيميائي للجرعة', paramEn: 'Chemical Actinometry', valAr: 'محلول كينين HCl 2% في كوارتز (ΔA400 ≥ 0.50)', valEn: '2% w/v Quinine HCl in 1 cm quartz (ΔA400 ≥ 0.50)' },
      { paramAr: 'أمان وحماية المشغل', paramEn: 'UV Interlock & Shielding', valAr: 'فصل فوري للمصابيح عند فتح الباب + زجاج UV-400', valEn: 'Dual door magnetic UV interlock + amber UV-400 viewport' },
    ],
    safetyAr: [
      'عدم تجاوز قفل الأمان المغناطيسي أو النظر لمصابيح UV-A مباشرة دون نظارات EN 170 واقية.',
      'إدراج عينة تحكم مظلمة مغلفة برقائق الألومنيوم مع كل دفعة لفصل الأثر الحراري داخل المقصورة.',
    ],
    safetyEn: [
      'Never bypass the door safety interlock switch; wear UV-protective eyewear when inspecting energized UV-A banks.',
      'Always co-locate an aluminum-foil wrapped dark control sample beside exposed units to isolate thermal artifacts.',
    ],
  },
  generic_thermal_cycling_chamber: {
    titleAr: 'حجرة الصدمة الحرارية ودورات التجميد والذوبان (-20 °C إلى +60 °C)',
    titleEn: 'Freeze-Thaw & Cold-Chain Thermal Excursion Stability Chamber (−20 °C to +60 °C)',
    standardAr: 'الامتثال الدستوري وفق ICH Q1A Excursion / ICH Q5C / USP <1079> / ISTA 7D',
    standardEn: 'ICH Q1A Excursion / ICH Q5C / USP <1079> / ISTA 7D Compliance',
    summaryAr: 'حجرة اختبارات حرارية سريعة التدرج لإجراء دورات التجميد والذوبان (−20 °C ↔ +40 °C) ومحاكاة انحرافات سلسلة التبريد وحساب متوسط درجة الحرارة الحركية (MKT) للمستحضرات واللقاحات.',
    summaryEn: 'Sub-zero thermal cycling stability chamber engineered for freeze-thaw cycles (−20 °C to +40 °C), cold-chain shipping excursion studies, core product surrogate sensing, and automated MKT calculations.',
    principlesAr: [
      'نظام تبريد ثنائي المراحل بمبدل حرارة نحاسي موفر للطاقة مع تسخين مقاوم سريع (NiCr) لمعدل تغير ≥ 1.5 °C/min.',
      'مسبار Pt100 مرن مغمور في قارورة جليسرول مماثلة للمنتج لمراقبة حرارة قلب العينة الفعلي وليس الهواء فقط.',
      'حشوة باب سيليكونية ثلاثية الشفاه مسخنة عند الإطار تمنع تجمد الباب وتضمن إغلاقاً محكماً عند −20 °C.',
    ],
    principlesEn: [
      'Low-GWP refrigeration compressor paired with finned NiCr heater bank achieves ≥ 1.5 °C/min controlled ramp profiles.',
      'Flexible Class A Pt100 product surrogate probe inside glycerol reference vial tracks true core freeze-thaw completion.',
      'Triple-lip platinum-cured silicone door gasket with perimeter frame heater prevents frost-welding at −20 °C.',
    ],
    specs: [
      { paramAr: 'نطاق الحرارة التشغيلي', paramEn: 'Operating Thermal Range', valAr: '−20.0 °C إلى +60.0 °C (استقرار ±0.3 °C)', valEn: '−20.0 °C to +60.0 °C (±0.3 °C stability)' },
      { paramAr: 'معدل التسخين والتبريد', paramEn: 'Thermal Ramp Rate', valAr: 'مبرمج حتى 1.5 °C / دقيقة (دورة 24–48 ساعة)', valEn: 'Programmable up to 1.5 °C/min ramp cycles' },
      { paramAr: 'مسبار قلب المنتج والحساب', paramEn: 'Core Probe & MKT Math', valAr: 'مسبار Pt100 مغمور + حساب MKT وفق USP <1079>', valEn: 'Glycerol Pt100 core probe + USP <1079> MKT engine' },
      { paramAr: 'أرفف التحميل الثقيل', paramEn: 'Cryogenic Racking', valAr: 'أرفف فولاذ 316L مطلية بالإيبوكسي (45 كغ/رف)', valEn: 'Epoxy-coated 316L trays (45 kg load per shelf)' },
    ],
    safetyAr: [
      'ترك مسافة 15 سم خلف وأعلى الحجرة لتهوية المكثف وتجنب تحميل عبوات زجاجية ممتلئة بالكامل لمنع انكسارها بالتجمد.',
      'تفقد حشوة الباب السيليكونية ومسخّن الإطار دورياً لمنع تراكم الصقيع وتصاقط التكثف على الدوائر.',
    ],
    safetyEn: [
      'Leave ≥ 15 cm rear condenser clearance and avoid filling rigid glass containers >85% volume before −20 °C freezing.',
      'Inspect the triple-lip silicone door seal and perimeter anti-condensation heater monthly to prevent frost bridging.',
    ],
  },
  generic_dumas_analyzer: {
    titleAr: 'محلل النيتروجين والبروتين بطريقة الاحتراق الفوري (Dumas Combustion)',
    titleEn: 'Dumas Combustion Total Nitrogen & Protein Analyzer',
    standardAr: 'الامتثال الدستوري وفق USP <1057> / EP 2.5.33 / AOAC 990.03 / ISO 16634',
    standardEn: 'USP <1057> / EP 2.5.33 / AOAC 990.03 / ISO 16634 Compliance',
    summaryAr: 'محلل احتراق جاف آلي بالكامل يحول النيتروجين الكلي إلى غاز N₂ النقي خلال دقائق باستخدام الأكسجين النقي والنحاس المختزِل وكاشف الناقلية الحرارية (TCD) دون أي أحماض مركزة.',
    summaryEn: 'Fully automated dry-combustion analyzer converting total organic/inorganic nitrogen into pure N₂ gas in under 4 minutes via 1000 °C oxidation, Cu reduction, and Wheatstone TCD detection without hazardous boiling acids.',
    principlesAr: [
      'إسقاط آلي للكبسولات المعدنية المغلفة من القصدير في فرن كوارتز عند 950–1050 °C مع نبضة أكسجين نقي لتفجير حراري لحظي.',
      'مرور نواتج الاحتراق على مصائد تكثيف ومواد مجففة (Mg(ClO₄)₂) وامتصاص CO₂ (NaOH) ثم اختزال NOₓ إلى N₂ فوق نحاس ساخن (650 °C).',
      'قياس إشارة N₂ المنفصلة في خلية كاشف الناقلية الحرارية (TCD) المعايرة بمنحنيات EDTA والـ Aspartic Acid القياسية.',
    ],
    principlesEn: [
      'Tin-encapsulated samples drop automatically into a 950–1050 °C quartz reactor flushed with UHP O₂ for complete exothermic oxidation.',
      'Gas stream passes through water condensers, desiccant, CO₂ scrubbers, and a 650 °C Cu reduction tube converting all NOₓ quantitatively to N₂.',
      'Dual-channel thermal conductivity detector (TCD) integrates the isolated N₂ peak calibrated against NIST-traceable EDTA/Aspartic Acid standards.',
    ],
    specs: [
      { paramAr: 'نطاق القياس والدقة', paramEn: 'Measuring Range & %RSD', valAr: '0.002 – 200 mg N (تكرارية EDTA RSD < 0.5%)', valEn: '0.002 – 200 mg N (EDTA %RSD < 0.5%)' },
      { paramAr: 'درجة حرارة الاحتراق والاختزال', paramEn: 'Furnace Temperatures', valAr: 'احتراق 950–1050 °C / اختزال Cu عند 650 °C', valEn: 'Oxidation 950–1050 °C / Reduction 650 °C' },
      { paramAr: 'الغازات التشغيلية المطلوبة', paramEn: 'Operating Gas Supplies', valAr: 'أكسجين نقي 99.995% + هيليوم 99.999%', valEn: 'UHP O₂ (4.5+) & UHP He Carrier (5.0)' },
      { paramAr: 'المعايرة وعامل البروتين', paramEn: 'Calibration & Factors', valAr: 'منحنى EDTA قياسي + عوامل Jones 6.25 / 6.38', valEn: 'Multi-point EDTA curve + programmable Jones factors' },
    ],
    safetyAr: [
      'استخدام منظمات ضغط خاصة للأكسجين خالية تماماً من الشحوم والزيوت وتثبيت الأسطوانات بسلاسل الأمان.',
      'ترك أنابيب الكوارتز تبرد إلى < 100 °C قبل استبدال عمود النحاس أو مصيدة الرماد لمنع الحروق أو الصدمة الحرارية.',
    ],
    safetyEn: [
      'Use oil-free oxygen regulators and safety-chained cylinders for UHP O₂ and He feeds; leak-check all brass fittings after column change.',
      'Allow combustion and reduction quartz tubes to cool below 100 °C before repacking ash crucibles or copper turnings.',
    ],
  },
  generic_kjeldahl_system: {
    titleAr: 'منظومة كيلدال للهضم الحمضي والتقطير بالبخار (داخل الساحبة الكيميائية)',
    titleEn: 'Kjeldahl Acid Block Digester & Steam Distillation Unit (Fume Hood)',
    standardAr: 'الامتثال الدستوري وفق USP <461> / EP 2.5.9 / AOAC 984.13',
    standardEn: 'USP <461> / EP 2.5.9 / AOAC 984.13 Compliance',
    summaryAr: 'منظومة مرجعية لتحليل النيتروجين العضوي والأمونيومي تبدأ بالهضم بحمض الكبريتيك المغلي عند 420 °C مع سحب وتحييد أبخرة SO₃، وتنتهي بالتقطير البخاري الآلي لأمونيا NH₃ إلى حمض البوريك.',
    summaryEn: 'Classic compendial nitrogen workflow combining a 20-place 420 °C H₂SO₄ digestion block with neutralizing scrubber and automated NaOH-dosed steam distillation into boric acid indicator for subsequent titration.',
    principlesAr: [
      'هضم العينة بـ 15–20 mL من H₂SO₄ المركز وأقراص حفاز K₂SO₄/CuSO₄ عند 420 °C حتى صفاء المحلول الأخضر المائل للأزرق.',
      'شفط أبخرة الحمض والـ SO₂ عبر مجمّع زجاجي موصول بوحدة Scrubber قلوية وموضوع بالكامل داخل الساحبة الكيميائية.',
      'حقن H₂O للتخفيف وNaOH 32–40% للقلونة ثم حقن بخار ماء مضبوط لطرد غاز NH₃ نحو المكثف ودورق الاستقبال.',
    ],
    principlesEn: [
      'Organic nitrogen converts into ammonium sulfate in boiling H₂SO₄ + K₂SO₄/CuSO₄ catalyst tablets at 420 °C until clear emerald-blue endpoint.',
      'Corrosive SO₃ mist is vacuum-extracted via borosilicate manifold into a dual-stage water/NaOH neutralizing scrubber inside a ducted fume hood.',
      'Automated dilution and 32–40% NaOH addition drive steam distillation of NH₃ through a coiled condenser into standardized boric acid.',
    ],
    specs: [
      { paramAr: 'وحدة الهضم (Block Digester)', paramEn: 'Aluminum Block Digester', valAr: '20 أنبوباً بقدرة حرارية مستقرة حتى 450 °C', valEn: '20-tube digestion block (50–450 °C PID)' },
      { paramAr: 'وحدة غسيل الأبخرة (Scrubber)', paramEn: 'Acid Fume Scrubber', valAr: 'مرحلة تكثيف + تعادل قلوي NaOH 15% + كربون', valEn: 'Condenser + 15% NaOH trap + carbon filter' },
      { paramAr: 'التقطير البخاري الآلي', paramEn: 'Steam Distillation Rate', valAr: 'توليد بخار 10–100% ومعدل استرداد ≥ 99.5%', valEn: '10–100% steam generator, ≥ 99.5% N recovery' },
      { paramAr: 'مضخات الجرعات والأمان', paramEn: 'Dosing & Interlocks', valAr: 'مضخات مقاومة للقلويات + حساس أنبوب + قفل باب', valEn: 'Alkali-resistant PTFE pumps + tube & door interlocks' },
    ],
    safetyAr: [
      'تشغيل ساحبة الأبخرة بسرعة وجه ≥ 0.5 m/s ووحدة الـ Scrubber قبل بدء التسخين دائماً، وارتداء درع وجه وقفازات مقاومة للأحماض.',
      'إضافة ماء التخفيف دائماً ببطء وبعد تبريد أنابيب الهضم لتفادي الفوران الحمضي العنيف داخل الأنبوب.',
    ],
    safetyEn: [
      'Always operate inside an active fume hood (≥ 0.5 m/s) with the NaOH scrubber running; wear acid-rated gloves and full face shield.',
      'Cool digested sulfuric acid tubes below 60 °C before automated or manual water dilution to prevent violent exothermic bumping.',
    ],
  },
  generic_muffle_furnace: {
    titleAr: 'فرن الترميد الخزفي عالي الحرارة (Muffle Furnace 1200 °C)',
    titleEn: 'High-Temperature Ceramic Muffle Furnace (1200 °C)',
    standardAr: 'الامتثال الدستوري وفق USP <281> / EP 2.4.14 / USP <733> / USP <561>',
    standardEn: 'USP <281> / EP 2.4.14 / USP <733> / USP <561> Compliance',
    summaryAr: 'فرن حجري معزول بألياف الألومينا الحرارية لحرق العينات الصيدلانية والغذائية عند 600–1000 °C لتقدير الرماد الكبريتي وبقايا الحرق (ROI) والفاقد بالحرق (LOI) حتى ثبات الوزن الدستوري.',
    summaryEn: 'Alumina-fiber insulated ceramic chamber furnace engineered for controlled thermal mineralization at 600–1000 °C for USP <281> Residue on Ignition (Sulfated Ash), botanical ash, and crucible weight conditioning.',
    principlesAr: [
      'ملفات تسخين سبيكية محمية داخل ألواح سيراميك تمنع تساقط الأكاسيد المعدنية أو تلويث البوتقات المفتوحة.',
      'متحكم PID ثنائي الشاشات مع مزدوجة حرارية Type K/S يتيح برمجة تدرج حراري بطيء يمنع اشتعال الأبخرة أو تناثر العينة.',
      'قاطع أمان مدمج في مفصلة الباب يفصل تيار السخانات فور فتح الباب لحماية المشغل من الصدمة الكهربائية والإشعاع الحراري.',
    ],
    principlesEn: [
      'SiC/ceramic-sheathed Kanthal heating elements eliminate flake contamination falling into open Pt or porcelain crucibles.',
      'Dual-display multi-segment PID controller with Type K/S thermocouple regulates slow char ramps preventing spattering or flash ignition.',
      'Door-actuated safety interlock cuts heater power immediately upon opening, paired with rear exhaust flue venting to the lab exhaust.',
    ],
    specs: [
      { paramAr: 'مدى الحرارة وتجانس الغرفة', paramEn: 'Thermal Range & Uniformity', valAr: 'محيط – 1200 °C (استقرار ±1 °C، تجانس ±5 °C)', valEn: 'Ambient – 1200 °C (±1 °C stability, ±5 °C uniform)' },
      { paramAr: 'درجة اختبار USP <281>', paramEn: 'USP <281> Operating Point', valAr: '600 ± 50 °C حتى فرق وزن ≤ 0.5 mg', valEn: '600 ± 50 °C to constant mass (Δm ≤ 0.5 mg)' },
      { paramAr: 'التفحيم والمدخنة العلوية', paramEn: 'Exhaust & Hood Placement', valAr: 'مدخنة علوية معزولة لطرد أبخرة SO₃ وتفحم المادة', valEn: 'Insulated ceramic chimney exhausting SO₃ fumes' },
      { paramAr: 'العزل وأمان الحجرة', paramEn: 'Insulation & Door Switch', valAr: 'ألياف سيراميك منخفضة الكتلة الحرارية + قفل باب آمن', valEn: 'Low-mass alumina fiber + door micro-switch + OTP' },
    ],
    safetyAr: [
      'إجراء التفحيم المسبق بحمض الكبريتيك على سخان رملي داخل ساحبة الأبخرة حتى توقف الدخان الأبيض تماماً قبل نقل البوتقات إلى الفرن.',
      'استخدام ملاقط فولاذية طويلة مقاومة للحرارة وقفازات كيفلر مع نقل البوتقات الساخنة إلى مجفف زجاجي (Desiccator) لتبريدها قبل الوزن.',
    ],
    safetyEn: [
      'Complete preliminary H₂SO₄ charring on a fume-hood hotplate until white SO₃ fumes cease before placing crucibles into the furnace.',
      'Handle hot crucibles only with long stainless tongs and aluminized/Kevlar gloves; cool inside a silica-gel desiccator before weighing.',
    ],
  },
  generic_microwave_digester: {
    titleAr: 'جهاز الهضم الحمضي المغلق بالميكروويف عالي الضغط (Microwave Digester)',
    titleEn: 'Closed-Vessel High-Pressure Microwave Acid Digestion System',
    standardAr: 'الامتثال الدستوري وفق USP <233> / ICH Q3D / EP 2.4.20 / EPA 3052',
    standardEn: 'USP <233> / ICH Q3D / EP 2.4.20 / EPA 3052 Compliance',
    summaryAr: 'نظام هضم مغلق بتقنية الميكروويف يحلّل المصوفات الدوائية والحيوية والبيئية بالكامل داخل أوعية TFM-PTFE تحت ضغط وحرارة عالية لحفظ العناصر المتطايرة قبل قياس ICP-MS / ICP-OES.',
    summaryEn: 'Armored closed-vessel microwave digestion workstation dissolving pharmaceutical, food, and polymer matrices in pure HNO₃/HCl/H₂O₂ up to 260 °C & 60 bar with zero volatile loss of Hg, As, or Se.',
    principlesAr: [
      'دوار من 12–24 وعاءً من TFM-PTFE عالية النقاوة ومغلفة بدروع PEEK مقواة بالألياف لضمان السلامة عند الضغوط العالية.',
      'استشعار مزدوج عبر حساس الأشعة تحت الحمراء (IR) غير التلامسي لقاع كل وعاء ومسبار الألياف الضوئية المغمور في الوعاء المرجعي.',
      'تحكم ديناميكي في قدرة الماغنترون (1800 W) مع أقراص تنفيس ذكية (Self-sealing Vent) تتخلص من فرط الضغط دون تدمير الوعاء.',
    ],
    principlesEn: [
      '12–24 high-purity TFM-PTFE vessel liners encased in fiber-reinforced PEEK pressure sleeves withstand cyclic 60 bar digestion.',
      'Dual thermal/pressure monitoring combines contactless IR bottom-scanning across all vessels with an internal fiber-optic reference probe.',
      'Real-time 1800 W power modulation throttles exothermic spikes while self-resealing burst vents protect chamber and sample integrity.',
    ],
    specs: [
      { paramAr: 'القدرة والتجويف المقاوم', paramEn: 'Power & Armored Cavity', valAr: '1600–1800 W داخل حجرة 316L مصفحة ومطلية بـ PTFE', valEn: '1600–1800 W dual-magnetron PTFE-coated 316L chamber' },
      { paramAr: 'حدود الحرارة والضغط', paramEn: 'Temp / Pressure Envelope', valAr: 'حتى 260 °C وضغط تشغيلي 60 bar (تفجير > 100 bar)', valEn: 'Up to 260 °C & 60 bar operating (100 bar rated)' },
      { paramAr: 'أوعية الهضم والاستشعار', paramEn: 'Vessels & Dual Sensing', valAr: 'أوعية TFM-PTFE + PEEK + قراءة IR وألياف ضوئية', valEn: 'TFM-PTFE + PEEK shields + IR & fiber-optic sensors' },
      { paramAr: 'الاحتفاظ بالعناصر المتطايرة', paramEn: 'Volatile Element Recovery', valAr: 'استرداد > 95% لعناصر ICH Q3D الفئة 1 (Hg, As, Cd, Pb)', valEn: '> 95% recovery for Class 1 ICH Q3D (Hg, As, Cd, Pb)' },
    ],
    safetyAr: [
      'انتظار انخفاض حرارة الأوعية إلى < 50 °C وانعدام الضغط قبل فك الحماية، وفتح الأغطية دائماً داخل ساحبة الأبخرة الحمضية.',
      'عدم تجاوز الوزن المسموح للمادة العضوية (≤ 0.5 g) أو خلط مواد متفجرة/بيركلورات مع الأوعية القياسية.',
    ],
    safetyEn: [
      'Never open digested vessels until internal temperature cools below 50 °C and pressure reads zero; vent residual NOₓ exclusively inside a fume hood.',
      'Strictly limit organic sample mass (≤ 0.5 g dry weight) and never digest explosive nitrated compounds or dry perchlorates.',
    ],
  },
  generic_pharma_refrigerator: {
    titleAr: 'ثلاجة حفظ العينات الصيدلانية المراقبة (2–8 °C Pharma Refrigerator)',
    titleEn: 'Monitored 2–8 °C Pharmaceutical Quarantine Refrigerator',
    standardAr: 'الامتثال الدستوري وفق USP <1079> / USP <659> / WHO TRS 961 / 21 CFR Part 11',
    standardEn: 'USP <1079> / USP <659> / WHO TRS 961 / 21 CFR Part 11 Compliance',
    summaryAr: 'ثلاجة طبية صيدلانية مخصصة لحجر وحفظ العينات المستلمة والمواد الحيوية عند 2–8 °C عبر تبريد هوائي قسري ومسبار Pt100 غليسيرولي وحساب تلقائي لمتوسط الحرارة الحركية MKT.',
    summaryEn: 'Forced-air 2–8 °C pharmaceutical quarantine refrigerator preserving incoming cold-chain QC samples and heat-sensitive reagents via a glycerol-buffered Class A Pt100 probe, freeze-protection interlock, and 21 CFR Part 11 MKT logging.',
    principlesAr: [
      'تبريد قسري بمروحة داخلية يوزع الهواء البارد بتجانس ±1.0 °C على جميع الأرفف الشبكية المطلية بالإيبوكسي دون تشكل صقيع أو مناطق ميتة.',
      'مسبار Pt100 مزدوج: حساس هواء سريع لفتح الباب وحساس مغمور في غليسرول 50% يحاكي درجة حرارة قلب العينة السائلة بدقة.',
      'تخزين مستمر للبيانات الحرارية لمدة 30 يوماً فأكثر مع بطارية احتياطية 72 ساعة وإنذارات مرئية وصوتية لأي انحراف < 2 °C أو > 8 °C.',
    ],
    principlesEn: [
      'EC forced-convection blower maintains ±1.0 °C spatial uniformity across epoxy-coated wire shelves with automatic off-cycle anti-freeze guards.',
      'Dual-probe telemetry pairs an instant air sensor with a 50% glycerol surrogate vial Class A Pt100 probe tracking true liquid sample core temperature.',
      'Tamper-evident 21 CFR Part 11 MKT logger + 72-hour rechargeable alarm battery protect sample integrity during power loss or door-ajar events.',
    ],
    specs: [
      { paramAr: 'مدى التبريد والاستقرار', paramEn: 'Operating Range & Stability', valAr: '2.0 – 8.0 °C (نقطة الضبط 5.0 ± 1.0 °C)', valEn: '2.0 – 8.0 °C (Setpoint 5.0 ± 1.0 °C)' },
      { paramAr: 'مسبار قلب العينة', paramEn: 'Core Surrogate Probe', valAr: 'Class A Pt100 في غليسرول + مسجل MKT', valEn: 'Glycerol Class A Pt100 + USP <1079> MKT' },
      { paramAr: 'التخطيط الحراري IQ/OQ', paramEn: 'Chamber Thermal Mapping', valAr: '9 نقاط محملة وفارغة لمدة 24–72 ساعة', valEn: '9-point empty & loaded 24–72 h mapping' },
      { paramAr: 'إنذار الأمان والباب', paramEn: 'Alarms & Door Interlock', valAr: 'باب زجاجي مزدوج العزل + تنبيه > 60 ثانية', valEn: 'Double-pane heated glass + >60 s door alarm' },
    ],
    safetyAr: [
      'عدم تخزين المذيبات العضوية المتطايرة أو القابلة للاشتعال داخل الثلاجة غير المخصصة ضد الشرر (Spark-Free)، وإبقاؤها مخصصة للعينات المبردة والمحاليل المائية.',
      'عدم تكديس الكراتين بحيث تسد فتحات دفع الهواء أو ملصقة بالجدار الخلفي لتفادي تجمد العينات أو انقطاع التبريد.',
    ],
    safetyEn: [
      'Never store flammable low-flashpoint solvents inside standard pharma refrigerators; reserve exclusively for aqueous/biological QC quarantine.',
      'Maintain ≥ 5 cm airflow clearance from rear evaporator vents and avoid blocking forced-air return ducts with cardboard boxes.',
    ],
  },
  generic_ir_thermometer: {
    titleAr: 'مقياس الحرارة الليزري غير التلامسي (Calibrated IR Thermometer)',
    titleEn: 'Calibrated Non-Contact Infrared Cold-Chain Thermometer',
    standardAr: 'الامتثال الدستوري وفق USP <1079> / USP <659> / ASTM E2847 / WHO PQS',
    standardEn: 'USP <1079> / USP <659> / ASTM E2847 / WHO PQS Compliance',
    summaryAr: 'جهاز قياس حراري ليزري بالأشعة تحت الحمراء (8–14 µm) للفحص غير المتلف لدرجة حرارة طرود سلسلة التبريد عند الاستلام دون فتح الختم أو تلويث العينة.',
    summaryEn: 'NIST-traceable 8–14 µm non-contact infrared thermometer featuring adjustable surface emissivity (ε = 0.10–1.00), dual Class II spot-diameter laser targeting, and K-type reference jack for incoming cold-chain inspection.',
    principlesAr: [
      'تركّز عدسة الجرمانيوم الإشعاع الحراري في النطاق 8–14 µm على كاشف Thermopile لتطبيق قانون ستيفان–بولتزمان بدقة ±0.5 °C في مجال التبريد.',
      'ضبط معامل الانبعاثية ε (عادةً 0.95 للورق والبلاستيك مقابل قيم أقل للمعادن المصقولة) يصحح الخطأ الناتج عن اختلاف مادة التغليف.',
      'النسبة البصرية (D:S = 30:1 أو 50:1) مع الليزر المزدوج تحدد قطر بقعة القياس بدقة لضمان عدم قراءة الهواء المحيط بالعبوة.',
    ],
    principlesEn: [
      'Precision Germanium/ZnSe optics focus 8–14 µm radiant flux onto a compensated MEMS thermopile detector delivering ±0.5 °C cold-chain accuracy.',
      'User-selectable emissivity ε (0.95 for labels/polymers, lower for shiny glass or foil) compensates surface radiation losses prior to display.',
      'High 30:1–50:1 Distance-to-Spot optical ratio with dual coaxial laser beams outlines exact measurement target area at safe standoff distance.',
    ],
    specs: [
      { paramAr: 'المدى الحراري والدقة', paramEn: 'Thermal Span & Accuracy', valAr: '−50 إلى +500 °C (±0.5 °C عند 0–30 °C)', valEn: '−50 to +500 °C (±0.5 °C in 0–30 °C range)' },
      { paramAr: 'معامل الانبعاثية والنطاق', paramEn: 'Emissivity & Spectral Band', valAr: 'ε = 0.10 – 1.00 • طيف 8–14 µm', valEn: 'ε = 0.10 – 1.00 • 8–14 µm IR window' },
      { paramAr: 'النسبة البصرية D:S', paramEn: 'Optical Spot Resolution', valAr: '30:1 – 50:1 مع شعاع ليزري مزدوج الفئة II', valEn: '30:1 – 50:1 with Class II dual framing laser' },
      { paramAr: 'التحقق التلامسي المدمج', paramEn: 'Contact Reference Probe', valAr: 'منفذ Type-K مدمج للتحقق ومعايرة الانبعاثية', valEn: 'Built-in Type-K jack for emissivity cross-check' },
    ],
    safetyAr: [
      'عدم توجيه شعاع الليزر نحو العين أبداً أو نحو الأسطح المرآوية المصقولة التي قد تعكس الليزر أو تعطي قراءة IR خاطئة لحرارة الغرفة.',
      'ترك الجهاز يتأقلم حرارياً لمدة 20 دقيقة عند نقله بين غرف التبريد ومكتب الاستلام لتجنب انجراف حساس Thermopile.',
    ],
    safetyEn: [
      'Never point the Class II alignment lasers toward eyes or mirror-polished aluminum foils (apply matte tape ε = 0.95 for shiny surfaces).',
      'Allow 20 minutes thermal acclimation when moving the instrument from a warm receiving dock into a cold room to prevent thermopile drift.',
    ],
  },
  generic_vacuum_desiccator: {
    titleAr: 'المجفف الزجاجي بالتفريغ لحفظ المعايير المرجعية (Vacuum Desiccator)',
    titleEn: 'Borosilicate Glass Vacuum Desiccator for Reference Standards',
    standardAr: 'الامتثال الدستوري وفق USP <731> / USP <281> / USP <11> / EP 2.2.32',
    standardEn: 'USP <731> / USP <281> / USP <11> / EP 2.2.32 Compliance',
    summaryAr: 'وعاء تجفيف زجاجي سميك الجدران من البوروسيليكات يحفظ الرطوبة الداخلية أقل من 2% RH لحماية المعايير المرجعية الاسترطابية وتبريد البوتقات بعد التجفيف والترميد قبل الوزن الدقيق.',
    summaryEn: 'Heavy-wall 3.3 borosilicate vacuum desiccator equipped with a 3-way PTFE stopcock, vacuum dial gauge, and self-indicating silica gel bed keeping internal relative humidity <2% RH for USP standards and ignited crucibles.',
    principlesAr: [
      'حافة شفة مسطحة مصنفرة ومشحمة بشحم تفريغ سيليكوني تمنع نفاذ رطوبة الهواء الخارجي لأسابيع متواصلة تحت ضغط منخفض.',
      'طبقة السليكا جيل المفعّلة متغيرة اللون في القاع تمتص بخار الماء المتبقي فورياً وتحافظ على جفاف جو الحجرة أقل من 2% RH.',
      'صمام PTFE ثلاثي الإبر يسمح بإدخال الهواء ببطء فائق عند فتح الغطاء حتى لا تتطاير مساحيق المعايير أو رماد البوتقات.',
    ],
    principlesEn: [
      'Precision-ground borosilicate flange sealed with high-vacuum silicone grease blocks ambient moisture ingress for extended storage under vacuum.',
      'Self-indicating silica gel or molecular sieve bed beneath the perforated porcelain deck maintains internal equilibrium below 2% RH.',
      'Precision 3-way PTFE bleed stopcock re-admits air gradually through a controlled orifice, preventing powder blow-off inside open crucibles.',
    ],
    specs: [
      { paramAr: 'زجاج البناء ومقاومة التفريغ', paramEn: 'Vessel Material & Vacuum', valAr: 'بوروسيليكات 3.3 مقوى حتى ≤ 10 mbar', valEn: 'Heavy-wall 3.3 borosilicate rated ≤ 10 mbar' },
      { paramAr: 'الرطوبة النسبية الداخلية', paramEn: 'Internal Headspace RH', valAr: '< 2% RH مع سليكا جيل نشطة متغيرة اللون', valEn: '< 2% RH with regenerated indicator silica' },
      { paramAr: 'الصمام والقرص الداعم', paramEn: 'Stopcock & Tray Plate', valAr: 'صمام PTFE ثلاثي + قرص خزفي مثقب', valEn: '3-way PTFE stopcock + perforated porcelain' },
      { paramAr: 'معيار التبريد الدستوري', paramEn: 'Compendial Conditioning', valAr: 'تبريد متوازن لثبات الوزن Δm ≤ 0.5 mg', valEn: 'Thermal equilibration to Δm ≤ 0.5 mg mass' },
    ],
    safetyAr: [
      'إحاطة المجفف الزجاجي بشبكة واقية من الانفجار الداخلي (Implosion Shield) عند سحب التفريغ القوي وعدم تسخينه أو وضع بوتقات تفوق 250 °C إلا بعد فك التنفيس قليلاً.',
      'تجديد السليكا جيل في فرن عند 120 °C فور تحول لونها إلى حالة التشبع وعدم استخدام مساحيق مجففة قلوية متطايرة مع المواد الحمضية.',
    ],
    safetyEn: [
      'Always use a protective implosion cage when pulling deep vacuum, and wait briefly before sealing red-hot (>250 °C) crucibles so thermal expansion does not unseat the lid.',
      'Regenerate saturated silica gel at 120 °C promptly whenever color transition indicates exhaustion.',
    ],
  },
  generic_antistatic_ionizer: {
    titleAr: 'مؤيّن تفريغ الشحنات الاستاتيكية (Bipolar AC Anti-Static Ionizer)',
    titleEn: 'Bipolar High-Frequency AC Anti-Static Ionizer',
    standardAr: 'الامتثال الدستوري وفق USP <41> / USP <1251> / ANSI/ESD STM3.1',
    standardEn: 'USP <41> / USP <1251> / ANSI/ESD STM3.1 Compliance',
    summaryAr: 'وحدة تأيين كهربائي ثنائية القطب تعادل الشحنات الساكنة المتراكمة على القوارير الزجاجية وقوارب الوزن ومرشحات PTFE في أقل من 1.5 ثانية لضمان استقرار الموازين التحليلية والميكروية.',
    summaryEn: 'Compact bipolar HF-AC corona ionizer neutralizing ±5000 V static charges on glass vials, polymer weigh boats, and hydrophobic filters in ≤ 1.5 s without air drafts, safeguarding USP <41> micro-balance accuracy.',
    principlesAr: [
      'إبر تنغستن نقية تعمل بتفريغ إكليلي متردد عالي التردد (HF-AC) لتوليد أعداد متكافئة تماماً من الأيونات الموجبة (+) والسالبة (−).',
      'انعدام المروحة القوية أو استخدام تدفق أيوني هادئ يحافظ على ثبات كفة الميزان الحساس حتى دقة 0.001 mg دون إزاحة هوائية.',
      'حساس القرب بالأشعة تحت الحمراء يفعّل سحابة الأيونات تلقائياً عند تمرير القارورة أو الملقط أمام الوحدة دون تلامس.',
    ],
    principlesEn: [
      'High-purity tungsten emitter needles driven by balanced high-frequency AC produce equal densities of positive and negative air ions.',
      'Turbulence-free ion emission neutralizes electrostatic Coulomb forces down to < ±10 V offset without disturbing micro-balance pans.',
      'Hands-free IR proximity sensor triggers automatic 1.5 s ionization bursts as vials or weighing boats pass the discharge zone.',
    ],
    specs: [
      { paramAr: 'زمن تفريغ الشحنة', paramEn: 'Static Decay Performance', valAr: '±5000 V → ±50 V في ≤ 1.5 ثانية', valEn: '±5000 V → ±50 V within ≤ 1.5 s' },
      { paramAr: 'توازن الأيونات والقطبية', paramEn: 'Ion Balance Offset', valAr: 'تأيين ثنائي القطب HF-AC (< ±10 V)', valEn: 'Balanced bipolar HF-AC (< ±10 V offset)' },
      { paramAr: 'التشغيل الخالي من التيار الهوائي', paramEn: 'Turbulence Compatibility', valAr: 'آمن تماماً بجوار موازين 0.1 mg و0.001 mg', valEn: 'Zero-turbulence safe for 0.1 mg & 1 µg pans' },
      { paramAr: 'الأقطاب والصيانة', paramEn: 'Emitters & Sensing', valAr: 'إبر تنغستن قابلة للاستبدال + حساس IR', valEn: 'Replaceable tungsten needles + IR trigger' },
    ],
    safetyAr: [
      'تنظيف رؤوس إبر التنغستن دورياً بمسحة كحول إيزوبروبيلي بعد فصل التيار الكهربائي للحفاظ على توازن الأيونات ومنع إنتاج الأوزون الزائد.',
      'عدم إدخال الأدوات المعدنية أو الأصابع مباشرة على إبر التفريغ عالي الجهد أثناء عمل المؤشر النشط.',
    ],
    safetyEn: [
      'Power off before gently cleaning tungsten emitter tips with an IPA-moistened swab to prevent imbalance and residual ozone buildup.',
      'Never touch high-voltage emitter needles with fingers or conductive metal tweezers while the active ionization LED is illuminated.',
    ],
  },
  generic_thermo_hygrometer: {
    titleAr: 'مقياس الحرارة والرطوبة والضغط الجوي الرقمي المعاير (Thermo-Hygro-Barometer)',
    titleEn: 'NIST Digital Thermo-Hygrometer & Air-Buoyancy Barometer',
    standardAr: 'الامتثال الدستوري وفق USP <1251> / USP <41> / OIML R111 / EURAMET cg-18',
    standardEn: 'USP <1251> / USP <41> / OIML R111 / EURAMET cg-18 Compliance',
    summaryAr: 'محطة رصد بيئي ثلاثية القنوات معايرة لمرجعية NIST تقيس الحرارة (±0.1 °C) والرطوبة النسبية (±1.5% RH) والضغط الجوي لحساب كثافة الهواء وتطبيق تصحيح الطفو الهوائي في غرفة الموازين.',
    summaryEn: 'NIST-traceable three-channel balance-room monitor recording temperature (±0.1 °C), relative humidity (±1.5% RH), and barometric pressure (±0.5 hPa) to compute real-time CIPM air density ρ_a for USP <1251> buoyancy correction.',
    principlesAr: [
      'دمج مجس Pt100 للحرارة مع مكثف بوليمر عالي الخطية للرطوبة ومحول ضغط سيليكوني لتحديد بارامترات الجو لحظياً.',
      'حساب كثافة الهواء الحقيقية ρ_a (~1.19–1.22 mg/cm³) ومؤشر نقطة الندى Td لتطبيق معادلة تصحيح الطفو عند وزن المواد ذات الكثافة المنخفضة أو أوزان E1/E2.',
      'إنذارات فورية عند خروج الرطوبة عن النطاق المثالي (45–55% RH) للحيلولة دون توليد الكهرباء الساكنة أو امتصاص الرطوبة.',
    ],
    principlesEn: [
      'Fuses Class A Pt100 thermometry, capacitive RH polymer sensing, and MEMS barometry to continuously characterize balance-room air.',
      'Computes dew-point temperature and CIPM air density ρ_a (~1.20 mg/cm³) for OIML R111 buoyancy mass compensation.',
      'Triggers instant alerts if room RH drops below 35% (static-charge risk) or exceeds 65% (hygroscopic gain risk) per USP <1251>.',
    ],
    specs: [
      { paramAr: 'مدى ودقة الحرارة', paramEn: 'Temperature Accuracy', valAr: '0 – 50 °C (دقة ±0.1 °C متسلسلة NIST)', valEn: '0 – 50 °C (±0.1 °C NIST traceable)' },
      { paramAr: 'الرطوبة النسبية وضغط الجو', paramEn: 'RH & Barometer Precision', valAr: '±1.5% RH • 500–1100 hPa (±0.5 hPa)', valEn: '±1.5% RH • 500–1100 hPa (±0.5 hPa)' },
      { paramAr: 'حساب الطفو الهوائي', paramEn: 'Air Density Calculation', valAr: 'عرض ρ_air بالـ mg/cm³ + نقطة الندى Td', valEn: 'Real-time CIPM ρ_air & dew-point readout' },
      { paramAr: 'النطاق القياسي لغرفة الميزان', paramEn: 'Balance Room Envelope', valAr: '20 ± 2 °C • رطوبة مثالية 45–55% RH', valEn: '20 ± 2 °C • Target 45–55% RH band' },
    ],
    safetyAr: [
      'عدم تعريض حساس الرطوبة السعوي لأبخرة المذيبات العضوية أو الأحماض المتطايرة داخل ساحبات الأبخرة لتجنب تسمم الغشاء البوليمري وانجراف المعايرة.',
      'إعادة معايرة القنوات الثلاث سنوياً لدى مختبر معتمد ISO 17025 مع التحقق من عدم وضع الجهاز تحت فتحات التكييف المباشر.',
    ],
    safetyEn: [
      'Keep the capacitive RH sensor away from volatile solvent vapors or acid fumes inside fume hoods to prevent polymer membrane drift.',
      'Maintain annual ISO 17025 three-channel calibration and mount the unit away from direct HVAC vents or sun-lit windows.',
    ],
  },
  generic_gas_generator: {
    titleAr: 'مولد غاز الهيدروجين والنيتروجين والهواء الصفري (PEM H₂ / PSA N₂ / Zero-Air)',
    titleEn: 'PEM H₂ / PSA N₂ / Catalytic Zero-Air Gas Generator Stack',
    standardAr: 'الامتثال الدستوري وفق USP <467> / USP <621> / NFPA 45 / ASTM D1945',
    standardEn: 'USP <467> / USP <621> / NFPA 45 / ASTM D1945 Compliance',
    summaryAr: 'محطة توليد غازات مكدسة تغذي أجهزة GC-FID وLC-MS بالهيدروجين (99.9999%) والنيتروجين (99.999%) والهواء الصفري (< 0.1 ppm THC) عند الطلب دون أسطوانات ضغط عالٍ.',
    summaryEn: 'Stackable cylinder-free laboratory gas generator supplying 99.9999% PEM H₂ fuel, 99.999% PSA N₂ make-up/curtain gas, and <0.1 ppm THC catalytic Zero-Air on demand for ultra-quiet GC-FID & LC-MS baselines.',
    principlesAr: [
      'خلية التحليل الكهربائي بغشاء البروتون PEM تنتج H₂ فائق النقاوة من ماء منزوع الأيونات (< 1.0 µS/cm) دون استخدام قلويات كاوية.',
      'برجا امتصاص متأرجح الضغط PSA مملوءان بالمنخل الجزيئي الكربوني يفصلان الأكسجين لإنتاج تيار نيتروجين 99.999% مستمر.',
      'غرفة تحفيز حراري عند 400 °C مملوءة ببلاديوم/بلاتين تؤكسد أي أثر هيدروكربوني في الهواء المضغوط لإنتاج هواء صفري < 0.1 ppm THC.',
    ],
    principlesEn: [
      'Proton Exchange Membrane (PEM) electrolytic cell splits Type-II DI water (<1.0 µS/cm) into 99.9999% H₂ free of caustic KOH.',
      'Dual Carbon Molecular Sieve (CMS) Pressure Swing Adsorption columns reject O₂ to sustain continuous 99.999% N₂ delivery.',
      '400 °C heated Pd/Pt catalytic oxidation chamber converts ambient hydrocarbons to <0.1 ppm THC, guaranteeing drift-free GC-FID baselines.',
    ],
    specs: [
      { paramAr: 'نقاوة الهيدروجين PEM H₂', paramEn: 'PEM H₂ Purity & Dew Point', valAr: '> 99.9999% • نقطة ندى −65 °C', valEn: '> 99.9999% • −65 °C dew point' },
      { paramAr: 'نقاوة النيتروجين PSA N₂', paramEn: 'PSA N₂ Output Purity', valAr: '> 99.999% (< 5 ppm O₂) حتى 8 bar', valEn: '> 99.999% (< 5 ppm O₂) up to 8 bar' },
      { paramAr: 'نقاوة الهواء الصفري', paramEn: 'Zero-Air Hydrocarbon Limit', valAr: 'THC < 0.05 – 0.1 ppm عند 400 °C', valEn: 'THC < 0.05 – 0.1 ppm at 400 °C Pd bed' },
      { paramAr: 'أمان التسرب المخزن', paramEn: 'Leak & Hold-Up Safety', valAr: 'حجم مخزن < 50 mL + إغلاق تسرب آلي', valEn: '< 50 mL internal H₂ + auto leak shutdown' },
    ],
    safetyAr: [
      'استخدام ماء منزوع الأيونات نقي (< 1.0 µS/cm / ASTM Type II) فقط لتغذية خلية PEM وتغيير خرطوشة التلميع ومجففات الرطوبة في موعدها.',
      'تأكيد التهوية الجيدة خلف المولّد (مسافة ≥ 15 cm) وعدم سد فتحات تنفيس الأكسجين الناتج عن خلية التحليل الكهربائي.',
    ],
    safetyEn: [
      'Feed the PEM reservoir exclusively with <1.0 µS/cm ASTM Type II DI water; tap water permanently poisons the proton membrane.',
      'Maintain ≥ 15 cm rear cooling clearance and keep O₂ exhaust vent unobstructed to prevent thermal overload or catalytic overheating.',
    ],
  },
  generic_cbc_hematology: {
    titleAr: 'محلل الدم الخماسي المتكامل (5-Part Differential CBC Hematology Analyzer)',
    titleEn: 'Automated 5-Part Differential CBC Hematology Analyzer',
    standardAr: 'الامتثال الدستوري وفق ISO 15189 / CLSI H20-A2 / ICSH / FDA 510(k)',
    standardEn: 'ISO 15189 / CLSI H20-A2 / ICSH Compliance',
    summaryAr: 'محلل دم سريري أوتوماتيكي يجمع بين تقنية التدفق الخلوي بالليزر والممانعة الكهربائية (Coulter Principle) والقياس اللوني الخالي من السيانيد لتقدير تعداد الكريات البيضاء الخماسي والحمراء والصفائح.',
    summaryEn: 'Automated clinical hematology workstation fusing multi-angle diode-laser flow cytometry, hydrodynamically focused Coulter electrical impedance, and cyanide-free SLS hemoglobinometry for rapid 5-part WBC differential, RBC indices, and PLT counts.',
    principlesAr: [
      'تمر خلايا الدم عبر فتحة ياقوتية (Ruby Aperture) بتيار هيدروديناميكي مركز لإنتاج نبضات ممانعة تتناسب طردياً مع حجم الخلية (MCV / MPV).',
      'يحلل ليزر التشتت الزاوي (FSC / SSC / SFL) حجم الكريات البيضاء وتعقيد حبيباتها ومحتوى الحمض النووي لفرزها إلى 5 فئات بدقة.',
      'قياس الهيموغلوبين بكاشف خالٍ من السيانيد (Sodium Lauryl Sulfate) عند 535–555 nm بأمان بيئي تام.',
    ],
    principlesEn: [
      'Sheath-flow hydrodynamic focusing drives cells single-file through micro-ruby apertures so Coulter impedance pulses measure exact cell volume (MCV, RDW, PLT).',
      '633 nm semiconductor laser scatter (forward, side, and fluorescent RNA/DNA emission) classifies 5-part WBC differentials and immature granulocytes.',
      'Cyanide-free Sodium Lauryl Sulfate (SLS) reagent converts hemoglobin to a stable SLS-Hb complex quantified spectrophotometrically at 540 nm.',
    ],
    specs: [
      { paramAr: 'معدل الفحص والحجم', paramEn: 'Throughput & Aspiration', valAr: '80 – 100 عينة/ساعة • سحب مغلق 20 µL (CBC+DIFF)', valEn: '80–100 samples/hr • 20 µL closed-cap aspiration' },
      { paramAr: 'المعاملات السريرية', paramEn: 'Reported Parameters', valAr: '29 معاملاً + WBC 5-Diff + NRBC + Retic', valEn: '29 parameters + 5-Part Diff + scattergrams' },
      { paramAr: 'فتحة المعايرة والكشف', paramEn: 'Counting Aperture & Optics', valAr: 'فتحة ياقوت 50/75 µm + ليزر 633 nm', valEn: '50/75 µm ruby aperture + 633 nm diode laser' },
      { paramAr: 'الربط والضبط النوعي', paramEn: 'LIS & QC Integration', valAr: 'تحقق تلقائي Westgard 3-level + ثنائي الاتجاه HL7', valEn: 'Bi-directional LIS HL7 + 3-level Westgard IQC' },
    ],
    safetyAr: [
      'معاملة جميع عينات الدم الكامل والفضلات كمخلفات بيولوجية معدية BSL-2 مع استخدام القفازات والالتزام بتنظيف الإبرة وإفراغ النفايات بعد التعقيم بالهيبوكلوريت.',
      'الانتباه إلى وجود تجلطات مجهرية داخل أنبوب EDTA قبل التلقيم الآلي لتفادي انسداد فتحة الياقوت الدقيقة (Ruby Aperture Clog).',
    ],
    safetyEn: [
      'Treat all EDTA whole-blood tubes and liquid waste carboys as BSL-2 infectious biohazards; decontaminate waste lines with validated hypochlorite flush cycles.',
      'Inspect sample tubes visually for micro-clots prior to rack loading to prevent 50 µm ruby aperture blockage or false thrombocytopenia.',
    ],
  },
  generic_coagulation_analyzer: {
    titleAr: 'محلل أمراض التخثر البصري والمغناطيسي الآلي (Automated Coagulation PT / APTT)',
    titleEn: 'Automated Optical & Chromogenic Hemostasis / Coagulation Analyzer',
    standardAr: 'الامتثال الدستوري وفق ISO 15189 / CLSI H47-A2 / WHO ISI / CAP',
    standardEn: 'ISO 15189 / CLSI H47-A2 / WHO ISI Standards',
    summaryAr: 'نظام تخثر سريري متعدد القنوات عند 37.0 °C يجمع بين الكشف البصري لتكوّن شبكة الفبرين عند 671 nm والطرق اللونية لقياس PT/INR وAPTT والفيبرينوجين والـ D-Dimer بدقة عالية.',
    summaryEn: 'Walk-away clinical hemostasis analyzer incubated at 37.0 ± 0.1 °C integrating 671 nm multi-wavelength turbidimetric clot detection, chromogenic (405 nm), and immunoturbidimetric assays for PT/INR, APTT, Fibrinogen, and D-Dimer.',
    principlesAr: [
      'حضانة بلازما السترات (3.2% Sodium Citrate) عند 37.0 °C وإضافة كواشف الثرومبوبلاستين بمسابر مسخنة لإطلاق شلال التخثر.',
      'يرصد الكاشف البصري ارتفاع العكارة المفاجئ عند تشكل خيوط الفبرين بينما تحسب الخوارزمية زمن البروثرومبين وقيمة INR باستخدام معامل ISI المعتمد.',
      'معالجة تداخلات العينة HIL (تحلل الدم، اليرقان، الشحوم) عبر القراءة بأطوال موجية طويلة (>660 nm).',
    ],
    principlesEn: [
      '3.2% sodium-citrated plasma is incubated at 37.0 ± 0.1 °C before heated probes dispense thromboplastin, phospholipids, or CaCl₂ triggers.',
      '671 nm LED optical sensing tracks polymerizing fibrin turbidity inflection points, calculating PT (s), INR via reagent ISI, and Clauss fibrinogen.',
      'Automated multi-wavelength HIL pre-scan flags hemolysis, icterus, and lipemia interferences while switching to long-wavelength red optics.',
    ],
    specs: [
      { paramAr: 'الاستقرار الحراري للقياس', paramEn: 'Reaction Cuvette Temp', valAr: '37.0 ± 0.1 °C عبر كوفيتات فحص فردية', valEn: '37.0 ± 0.1 °C across individual reaction cuvettes' },
      { paramAr: 'الأطوال الموجية البصرية', paramEn: 'Optical Detection Channels', valAr: '405 nm (لوني) • 575 / 671 / 800 nm (تخثر ومناعة)', valEn: '405 nm (Chromogenic) • 671 / 800 nm (Clot/HIL)' },
      { paramAr: 'الفحوصات الأساسية', paramEn: 'Hemostasis Test Menu', valAr: 'PT/INR, APTT, TT, Fibrinogen, D-Dimer, AT-III', valEn: 'PT/INR, APTT, TT, Fibrinogen, D-Dimer, Anti-Xa' },
      { paramAr: 'الإنتاجية وحفظ الكواشف', paramEn: 'Throughput & Reagent Cooling', valAr: '120 – 180 اختبار PT/ساعة مع تبريد 15 °C', valEn: '120–180 PT/hr with 15 °C cooled reagent rotor' },
    ],
    safetyAr: [
      'فحص امتلاء أنابيب سترات الصوديوم الزرقاء عند العلامة الحجمية بالضبط (نسبة 9:1 دم:سترات) لتلافي تطاول أزمنة PT/APTT الكاذب.',
      'إعادة معايرة قيم MNPT ومعامل ISI مع كل تشغيلة كاشف ثرومبوبلاستين جديدة وفق توصيات CLSI.',
    ],
    safetyEn: [
      'Verify light-blue 3.2% citrate tubes are filled accurately to the 9:1 fill line; underfilling falsely prolongs PT and APTT results.',
      'Re-verify Mean Normal Prothrombin Time (MNPT) and lot-specific ISI whenever introducing a new thromboplastin reagent lot.',
    ],
  },
  generic_clinical_chemistry: {
    titleAr: 'محلل الكيمياء السريرية الأوتوماتيكي (Automated Clinical Chemistry Analyzer)',
    titleEn: 'High-Throughput Automated Clinical Chemistry Photometric Analyzer',
    standardAr: 'الامتثال الدستوري وفق ISO 15189 / CLSI EP05 / IFCC / FDA 510(k)',
    standardEn: 'ISO 15189 / CLSI EP05 / IFCC Reference Compliance',
    summaryAr: 'منصة كيمياء سريرية عالية الإنتاجية تعتمد الفوتومترية أحادية وثنائية الطول الموجي (340–800 nm) داخل دوار تفاعل عند 37 °C مع وحدة شوارد ISE لقياس الأنزيمات والكبد والكلى والشحوم.',
    summaryEn: 'Walk-away random-access clinical biochemistry analyzer running IFCC kinetic enzymatic reactions and endpoint photometry across 340–800 nm inside a 37.0 °C quartz-cuvette bath paired with an indirect Na⁺/K⁺/Cl⁻ ISE module.',
    principlesAr: [
      'حقن أحجام ميكروية دقيقة (2–35 µL) من المصل مع كواشف R1/R2 داخل كوفيتات كوارتز معقمة بغسالة متعددة المراحل.',
      'مطياف شبكة حيود متزامن يقيس تغير الامتصاصية ΔA/min عند 340 nm لتحولات NADH في اختبارات ALT/AST/LDH أو عند 505–660 nm.',
      'حساب تلقائي لمعدل التفاعل الأنزيمي U/L مع كشف استنزاف الركيزة (Substrate Depletion) وإعادة التخفيف الآلي.',
    ],
    principlesEn: [
      'Precision micro-syringes dispense 2–35 µL serum with R1/R2 reagents into reusable hard-quartz cuvettes washed via multi-stage deionized water stations.',
      'Concave diffraction grating captures 12 discrete wavelengths (340–800 nm) simultaneously for IFCC 340 nm NADH kinetics and endpoint bichromatic assays.',
      'Built-in substrate-depletion and antigen-excess checks trigger automatic sample post-dilution and re-run without technologist intervention.',
    ],
    specs: [
      { paramAr: 'معدل الإنتاجية', paramEn: 'Analytical Throughput', valAr: '400 – 800 اختبار/ساعة + وحدة ISE للشوارد', valEn: '400–800 tests/hr + Na⁺/K⁺/Cl⁻ ISE module' },
      { paramAr: 'المجال الطيفي وكوفيت القياس', paramEn: 'Grating Optics & Bath', valAr: '340 – 800 nm (12 موجة) • حمام جاف/سائل 37.0 °C', valEn: '340–800 nm (12 λ) • 37.0 ± 0.1 °C cuvettes' },
      { paramAr: 'أصغر حجم تفاعل', paramEn: 'Micro-Reaction Volume', valAr: '80 – 120 µL لإتاحة توفير الكواشف', valEn: '80–120 µL total reaction volume' },
      { paramAr: 'جودة المياه المغذية', paramEn: 'Water Purity Feed Spec', valAr: 'مياه CLSI Type I CLRW (< 0.1 µS/cm / ≤10 CFU/mL)', valEn: 'CLSI CLRW Type I water (<0.1 µS/cm)' },
    ],
    safetyAr: [
      'تبديل مصباح الهالوجين ومراجعة قراءة Water Blank دورياً للتأكد من خلو كوفيتات التفاعل من ترسبات البروتين أو الدهون.',
      'تشغيل وحدة تنقية المياه CLRW عند مقاومة > 10 MΩ·cm لمنع ارتفاع الشواهد وتلوث مسار الشفط.',
    ],
    safetyEn: [
      'Monitor daily cuvette water-blank absorbance trends and replace halogen lamps promptly before 340 nm energy falls below calibration thresholds.',
      'Ensure dedicated Type I CLRW water purification delivers >10 MΩ·cm resistivity to prevent reagent probe carryover and erratic enzyme blanks.',
    ],
  },
  generic_clia_elisa_analyzer: {
    titleAr: 'محلل المناعة بالتألق الكيميائي الآلي (CLIA Chemiluminescence Immunoassay)',
    titleEn: 'Automated Magnetic-Bead Chemiluminescence Immunoassay (CLIA) Analyzer',
    standardAr: 'الامتثال الدستوري وفق ISO 15189 / CLSI I/LA28 / WHO International Standards',
    standardEn: 'ISO 15189 / CLSI / WHO IS Compliance',
    summaryAr: 'محلل مناعة فائق الحساسية بتقنية الجسيمات البارامغناطيسية وموسم إستر الأكريدينيوم (Flash CLIA) لقياس الهرمونات والواسمات الورمية والقلبية والأمراض الفيروسية بدقة بيكومولارية.',
    summaryEn: 'Ultra-sensitive automated immunoassay platform using streptavidin/antibody-coated paramagnetic microparticles and Acridinium Ester flash chemiluminescence read via single-photon PMT for sub-pg/mL hormone, troponin, and infectious serology.',
    principlesAr: [
      'تُلتقط المستضدات أو الأجسام المضادة على كريات مغناطيسية مجهرية ثم تُغسل تحت حقل مغناطيسي لإزالة البروتينات غير المرتبطة بأعلى كفاءة.',
      'تُضاف محاليل الإطلاق القلوية (Pre-Trigger & Trigger H₂O₂) لإنتاج ومضة ضوئية لحظية (420–450 nm) تتناسب شدتها بالوحدات الضوئية النسبية RLU مع التركيز.',
      'منحنى معايرة رئيسي رباعي المعاملات (4PL Curve) يتيح معايرة من نقطتين بدقة سريرية عبر مجال ديناميكي واسع (5–6 مراتب).',
    ],
    principlesEn: [
      'Antigen-antibody complexes bind paramagnetic microparticles, enabling multi-cycle magnetic wash separation with minimal non-specific matrix noise.',
      'Automated Pre-Trigger (H₂O₂/HNO₃) and NaOH Trigger ignite Acridinium Ester chemiluminescence flash emission quantified via photon-counting PMT (RLU).',
      'Four-Parameter Logistic (4PL) master calibration curves span 5–6 logarithmic decades from sub-pg/mL troponin to high-titer antibodies.',
    ],
    specs: [
      { paramAr: 'الكاشف والحساسية', paramEn: 'Detection & Dynamic Span', valAr: 'عداد فوتونات مفردة PMT • 5–6 مراتب لوغاريتمية', valEn: 'Single-photon PMT • 5–6 log RLU range' },
      { paramAr: 'تقنية الفصل المناعي', paramEn: 'Immuno-Separation Tech', valAr: 'خرز بارامغناطيسي + رؤوس ماصات وحيدة الاستعمال', valEn: 'Paramagnetic beads + disposable carry-free tips' },
      { paramAr: 'زمن النتيجة الأولى', paramEn: 'Time to First STAT Result', valAr: '12 – 18 دقيقة (طوارئ القلبية hs-TnI)', valEn: '12–18 min STAT assay (hs-Troponin / β-hCG)' },
      { paramAr: 'تبريد الكواشف المدمج', paramEn: 'On-Board Reagent Carousel', valAr: 'دوار مبرد 2–8 °C يتسع لـ 25–40 علبة RFID', valEn: '2–8 °C cooled RFID packs (25–40 reagents)' },
    ],
    safetyAr: [
      'الاعتماد التام على رؤوس السحب وحيدة الاستعمال (Disposable Tips) لكل عينة لتلافي أي انتقال عكسي (Carryover) في الفحوصات المصلية للفيروسات.',
      'مراقبة صلاحية محاليل Pre-Trigger وTrigger وحمايتها من الضوء وتفريغ سلة الرؤوس الملوثة بيولوجياً عند كل تنبيه.',
    ],
    safetyEn: [
      'Always load certified conductive disposable pipette tips; zero sample-to-sample carryover is critical for viral serology and ultra-sensitive tumor markers.',
      'Protect Acridinium Trigger/Pre-Trigger reagents from direct light and empty solid biohazard tip chutes before sensor full-lock interrupts the batch.',
    ],
  },
  generic_abg_ise_analyzer: {
    titleAr: 'محلل غازات الدم الشرياني والشوارد والأيض (ABG / Electrolytes / CO-Ox POC)',
    titleEn: 'Point-of-Care Blood Gas, Electrolyte & Co-Oximetry Analyzer',
    standardAr: 'الامتثال الدستوري وفق ISO 15189 / CLSI C46-A2 / POCT / CAP',
    standardEn: 'ISO 15189 / CLSI C46-A2 / POCT Compliance',
    summaryAr: 'محلل طوارئ فوري يقيس pH وpCO₂ وpO₂ والشوارد المباشرة (Na⁺/K⁺/Ca²⁺/Cl⁻) والأيضيات (Glucose/Lactate) وأجزاء الهيموغلوبين من عينة دم هيباريني خلال 45 ثانية.',
    summaryEn: 'STAT critical-care analyzer measuring arterial blood pH, pCO₂, pO₂, direct-ISE electrolytes (Na⁺, K⁺, iCa²⁺, Cl⁻), glucose/lactate biosensors, and multi-wavelength CO-oximetry from 65 µL heparinized whole blood in 45 seconds.',
    principlesAr: [
      'قطب pH الزجاجي وقطب سيفيرينغهاوس لثاني أكسيد الكربون وقطب كلارك الأمبيرومتري للأكسجين مع خلية هيمولايزر ضوئية لقياس tHb وsO₂.',
      'تطبق خوارزمية الجهاز معادلة هندرسون–هاسلبالخ (pH = 6.10 + log([HCO₃⁻] / 0.0307·pCO₂)) فوراً لتشخيص الحماض والقلاء التنفسي والاستقلابي.',
      'قياس مباشر للشوارد (Direct ISE) في الدم الكامل دون تخفيف، مما يمنع أخطاء نقص الصوديوم الكاذب (Pseudohyponatremia).',
    ],
    principlesEn: [
      'Micro-card sensor array fuses glass pH, Severinghaus pCO₂, Clark amperometric pO₂, enzyme-membrane glucose/lactate, and direct ISE electrodes.',
      'Calculates bicarbonate [HCO₃⁻] and Base Excess in real time via Henderson-Hasselbalch (pK_a 6.10) to guide immediate ventilator and acid-base therapy.',
      'Hemolyzing acoustic chamber paired with 128-wavelength CO-oximetry quantifies total Hb, oxy-Hb, carboxy-Hb, and methemoglobin cleanly.',
    ],
    specs: [
      { paramAr: 'حجم العينة وزمن النتيجة', paramEn: 'Sample & STAT Turnaround', valAr: '65 – 95 µL دم هيباريني كامل • 45 ثانية', valEn: '65–95 µL heparinized blood • ≤ 45 s result' },
      { paramAr: 'قائمة القياسات الحرجة', paramEn: 'Critical Care Menu', valAr: 'pH, pCO₂, pO₂, Na⁺, K⁺, Ca²⁺, Cl⁻, Lac, Glu, CO-Ox', valEn: 'pH, pCO₂, pO₂, ISE, Glucose, Lactate, CO-Ox' },
      { paramAr: 'مصيدة الجلطات والمعايرة', paramEn: 'Clot Catcher & iQM', valAr: 'مرشح جلطات آلي + معايرة ذاتية كل 30 دقيقة', valEn: 'Integrated clot trap + continuous 30-min auto-QC' },
      { paramAr: 'درجة حرارة الحساسات', paramEn: 'Sensor Block Thermostat', valAr: '37.0 ± 0.05 °C مغلف حرارياً بالكامل', valEn: '37.0 ± 0.05 °C solid-state sensor block' },
    ],
    safetyAr: [
      'تفريغ أي فقاعة هواء من سرنجة الغازات وإغلاقها بسدادة خالية من الهواء فور السحب ثم قلبها بلطف قبل الحقن خلال أقل من 15 دقيقة.',
      'استخدام الهيبارين المتوازن للشوارد (Balanced Li-Heparin) فقط لأن EDTA أو السترات يرسب الكالسيوم المتأين ويفسد قراءة البوتاسيوم.',
    ],
    safetyEn: [
      'Expel air bubbles immediately from arterial syringes, cap tightly, mix gently by rolling, and analyze within 15 minutes to prevent pO₂/pCO₂ room-air shifts.',
      'Use ONLY electrolyte-balanced lithium heparin syringes; EDTA or citrate chelates ionized Ca²⁺ and drastically skews K⁺ and Na⁺ measurements.',
    ],
  },
  generic_dna_rna_extractor: {
    titleAr: 'جهاز استخلاص وتنقية الأحماض النووية الآلي بالخرز المغناطيسي (Automated DNA/RNA Extractor)',
    titleEn: 'Automated Magnetic-Bead DNA / RNA Nucleic Acid Extraction System',
    standardAr: 'الامتثال الدستوري وفق ISO 15189 / MIQE / BSL-2 / IVDR Pre-PCR Standard',
    standardEn: 'ISO 15189 / MIQE / BSL-2 / IVDR Compliance',
    summaryAr: 'منصة تحضير واستخلاص آلي للأحماض النووية بتقنية الخرز المغناطيسي المغلف بالسيليكا داخل حجرة معقمة بالأشعة UV-C وفلتر HEPA في المنطقة النظيفة Pre-PCR (+15 Pa).',
    summaryEn: 'Walk-away magnetic-rod nucleic acid purification system operating inside a UV-C & HEPA-filtered Pre-PCR (+15 Pa) enclosure, isolating high-purity viral RNA and genomic DNA via guanidinium lysis and silica-coated magnetic beads.',
    principlesAr: [
      'تحليل الخلايا والفيروسات بمحلول غوانيدينيوم وبروتيناز K، ثم ربط الأحماض النووية انتقائياً على خرز السيليكا المغناطيسي بمساعدة قضبان مغناطيسية آلية.',
      'إجراء غسيل متتابع بالإيثانول لإزالة البروتينات ومثبطات PCR، يليها التفكيك (Elution) في محلول TE الخالي من النيوكليازات عند 65–75 °C.',
      'حجرة محكمة مزودة بمصباح تعقيم UV-C (254 nm) وفلتر HEPA لضمان نقاء A260/A280 ≈ 1.8–2.0 وخلو المستخلص من التلوث المتبادل.',
    ],
    principlesEn: [
      'Automated heated lysis breaks cellular/viral envelopes in chaotropic guanidinium buffer before binding DNA/RNA selectively onto paramagnetic silica beads.',
      'Disposable plastic tip combs shield permanent magnetic rods as beads are transferred across sequential ethanol wash wells without pipetting aerosolization.',
      'Final 65–75 °C nuclease-free elution yields inhibitor-free extracts (A260/280 ≈ 1.8–2.0) protected by post-run 254 nm UV-C & HEPA sanitization.',
    ],
    specs: [
      { paramAr: 'سعة الاستخلاص والزمن', paramEn: 'Throughput & Cycle Speed', valAr: '32 – 96 عينة في 25 – 40 دقيقة', valEn: '32–96 extractions in 25–40 minutes' },
      { paramAr: 'آلية التحريك والحرارة', paramEn: 'Magnetic Drive & Lysis', valAr: '24/96 قضيب مغناطيسي • تسخين 30–100 °C', valEn: 'Magnetic rod head + heated lysis/elution (30–100 °C)' },
      { paramAr: 'التعقيم ومنع التلوث', paramEn: 'Contamination Control', valAr: 'مصباح UV-C (254 nm) + فلتر HEPA مغلق', valEn: 'Interlocked 254 nm UV-C + HEPA cabinet exhaust' },
      { paramAr: 'نقاوة واسترداد الحمض النووي', paramEn: 'Nucleic Acid Purity', valAr: 'A260/A280 = 1.80 – 2.05 • استرداد > 90%', valEn: 'A260/A280 = 1.80–2.05 • >90% yield' },
    ],
    safetyAr: [
      'التأكد من عدم مزج محاليل الغوانيدينيوم (Guanidinium Salts) المحتوية على مساحيق استخلاص مع المبيض الكلوري (Bleach) لأنها تطلق غازات سيانيد سامة.',
      'تشغيل دورة تعقيم UV-C لمدة 15–30 دقيقة بعد كل دفعة عينات وإبقاء الجهاز في منطقة Pre-PCR (+15 Pa) وعدم نقل مستلزماته إلى منطقة Post-PCR.',
    ],
    safetyEn: [
      'CRITICAL: Never pour sodium hypochlorite (bleach) directly into guanidinium-thiocyanate lysis waste—reaction generates toxic cyanogen/chlorine gases.',
      'Run the interlocked 15–30 min UV-C decontamination cycle after every batch and enforce strict unidirectional Pre-PCR (+15 Pa) room segregation.',
    ],
  },
  generic_qpcr_cycler: {
    titleAr: 'جهاز تفاعل البوليميراز المتسلسل الكمي اللحظي (Real-Time qPCR Thermal Cycler)',
    titleEn: '96-Well Multi-Channel Real-Time qPCR Thermal Cycler',
    standardAr: 'الامتثال الدستوري وفق MIQE Guidelines / ISO 15189 / ISO 20395 / -15 Pa Post-PCR',
    standardEn: 'MIQE / ISO 15189 / ISO 20395 Compliance',
    summaryAr: 'مدوّر حراري سريع بتقنية خلايا بيلتيير 6 مناطق ومسح فلوري رباعي/سداسي القنوات (FAM, HEX, ROX, Cy5) لرصد تضاعف الحمض النووي لحظياً وتحديد قيمة Ct في غرفة الضغط السالب (-15 Pa).',
    summaryEn: 'Fast Peltier 96-well real-time quantitative PCR thermal cycler featuring multi-channel LED/photodiode fluorescence scanning (FAM, HEX, ROX, Cy5) and melt-curve analysis inside the -15 Pa Post-PCR containment suite.',
    principlesAr: [
      'دورات حرارية فائقة السرعة (Denaturation 95 °C / Annealing-Extension 60 °C) باستخدام وحدات بيلتيير مزدوجة ومكبس غطاء مسخن عند 105 °C لمنع التبخر.',
      'انشطار مسبار TaqMan أو ارتباط صبغة SYBR Green أثناء التضاعف يصدر إشارة فلورية تزداد أسياً حتى تتجاوز عتبة الكشف عند دورة Ct.',
      'تُحسب كفاءة التضاعف E = (10⁻¹/slope − 1) × 100% من منحنى التخفيف القياسي (المثالي 90–110%).',
    ],
    principlesEn: [
      'Six-zone Peltier thermal block ramps at 5–6 °C/s between 95 °C denaturation and 60 °C annealing while a 105 °C heated lid prevents micro-condensation.',
      'TaqMan 5′-nuclease probe hydrolysis or dsDNA-binding fluorophores emit proportional fluorescence across 4–6 filtered optical channels at each cycle.',
      'Logarithmic Ct threshold crossing and standard-curve slope determine PCR amplification efficiency (MIQE target E = 90–110%, R² ≥ 0.990).',
    ],
    specs: [
      { paramAr: 'الكتلة الحرارية والسرعة', paramEn: 'Peltier Block & Ramp Rate', valAr: '96 بئراً (0.1/0.2 mL) • سرعة 6.0 °C/s • غطاء 105 °C', valEn: '96-well Peltier • 6.0 °C/s max ramp • 105 °C lid' },
      { paramAr: 'القنوات البصرية الفلورية', paramEn: 'Multiplex Optical Channels', valAr: '4–6 قنوات (FAM, VIC/HEX, ROX, Cy5) مع مرجع ROX', valEn: '4–6 channels (FAM, HEX, ROX, Cy5) + melt curve' },
      { paramAr: 'التجانس الحراري والدقة', paramEn: 'Thermal Accuracy & Uniformity', valAr: 'دقة ±0.2 °C وتجانس ≤ ±0.3 °C عبر الـ 96 بئراً', valEn: '±0.2 °C accuracy • ≤ ±0.3 °C block uniformity' },
      { paramAr: 'عزل الضغط المعماري', paramEn: 'Facility Room Containment', valAr: 'منطقة Post-PCR (-15 Pa) لمنع تلوث الأمبليكون', valEn: 'Isolated Post-PCR (-15 Pa) amplicon containment' },
    ],
    safetyAr: [
      'يُحظر تماماً فتح شرائط أو صفائح qPCR بعد انتهاء التفاعل داخل المختبر لتفادي انتشار مليارات نسخ الـ DNA (Amplicon Carryover) في الجو وتلويث الفحوصات المستقبلية.',
      'التحقق الدائم من وجود ضوابط موجبة وسالبة (NTC) خالية من الإشارة قبل اعتماد أي نتيجة Ct للمرضى.',
    ],
    safetyEn: [
      'NEVER unseal or open amplified qPCR plates after thermal cycling—discard sealed plates straight into Post-PCR biohazard incineration to prevent amplicon aerosols.',
      'Always validate No-Template Control (NTC = Undetermined) and Internal Positive Control (IPC) thresholds prior to clinical Ct reporting.',
    ],
  },
  generic_pcr_thermal_cycler: {
    titleAr: 'جهاز تفاعل البوليميراز المتسلسل المتدرج حرارياً (Gradient PCR Thermal Cycler)',
    titleEn: '96-Well Gradient Endpoint PCR Thermal Cycler',
    standardAr: 'الامتثال الدستوري وفق ISO 15189 / CLSI MM03 / ISO 20395',
    standardEn: 'ISO 15189 / CLSI MM03 / ISO 20395 Compliance',
    summaryAr: 'مدوّر حراري ببلوك بيلتيير 96 بئراً مزود بخاصية التدرج الحراري عبر 12 عموداً (Gradient 30–99 °C) لمضاعفة الشدف الجينية وضبط درجات التحام البادئات بدقة فائقة.',
    summaryEn: '96-well Peltier thermal cycler supporting linear 12-column annealing gradient optimization, rapid 5 °C/s thermal ramping, and motorized 105 °C heated lid sealing.',
    principlesAr: [
      'تعاقب التفريغ عند 95 °C، التحام البادئات المتدرج عبر الأعمدة (50–68 °C)، واستطالة السلسلة عند 72 °C لتضخيم الهدف الجيني أسياً (2ⁿ).',
      'يتيح التدرج الحراري اختبار 12 درجة حرارة مختلفة للالتحام (Tm) في جولة واحدة لتحديد أنسب ظروف الارتباط النوعي.',
      'يضغط الغطاء الساخن (105 °C) أشرطة وأنابيب 0.2 mL بالتساوي لمنع أي تبخر أو تكثف للمزيج التفاعلي.',
    ],
    principlesEn: [
      'Repeated 3-step cycling of denaturation (95 °C), gradient primer annealing, and Taq extension (72 °C) amplifies target DNA sequences exponentially.',
      '12-column thermal gradient tests up to 24 °C span across a single run to optimize primer specificity.',
      'Motorized 105 °C heated lid eliminates condensation and reagent concentration drift.',
    ],
    specs: [
      { paramAr: 'الكتلة الحرارية والتدرج', paramEn: 'Block & Gradient', valAr: '96 × 0.2 mL • تدرج 1–24 °C عبر 12 عموداً', valEn: '96 × 0.2 mL • 1–24 °C linear gradient' },
      { paramAr: 'سرعة التغير الحراري', paramEn: 'Ramp Rate', valAr: 'حتى 5.0 °C/sec • تجانس ±0.25 °C', valEn: 'Up to 5.0 °C/s • ±0.25 °C uniformity' },
      { paramAr: 'الغطاء الساخن', paramEn: 'Heated Lid', valAr: 'مضبوط حرارياً 30–112 °C بمكبس محكم', valEn: '30–112 °C self-adjusting pressure lid' },
      { paramAr: 'تحديد المواقع', paramEn: 'Room Placement', valAr: 'منطقة التضخيم الجزيئي المعزولة (PCR Suite)', valEn: 'Molecular Genetics Amplification Suite' },
    ],
    safetyAr: [
      'ارتداء قفازات مخصصة وتنفيذ التوزيع في كابينة ما قبل التضخيم لمنع تلوث البادئات أو نقل الأمبليكون.',
      'تنظيف البلوك الفضي بمسحات خالية من الدناز (DNase-free) بعد كل جولة.',
    ],
    safetyEn: [
      'Use dedicated PCR workstation pipettes and DNase/RNase-free barrier tips during reaction setup.',
      'Keep Post-PCR amplicon tubes strictly segregated from Pre-PCR extraction reagents.',
    ],
  },
  generic_electrophoresis_system: {
    titleAr: 'نظام الفصل والترحيل الكهربائي للأحماض النووية (DNA/RNA Gel Electrophoresis)',
    titleEn: 'Horizontal Agarose Gel Electrophoresis & Transilluminator System',
    standardAr: 'الامتثال الدستوري وفق CLSI MM03 / ISO 15189 / IEC 61010',
    standardEn: 'CLSI MM03 / ISO 15189 / IEC 61010 Compliance',
    summaryAr: 'خزان رحلان كهربائي أفقي بهلام الأغاروز ومصدر تغذية عالي الجهد (300V) وكاشف إضاءة زرقاء/UV لعرض حزم الـ DNA المفصولة وتحديد أطوالها (bp) مقارنة بسلم القياس.',
    summaryEn: 'Horizontal submerged agarose gel electrophoresis tank with platinum electrodes, programmable 300V power supply, and Blue-LED/UV imaging transilluminator.',
    principlesAr: [
      'بفضل شحنتها السالبة، تتحرك جزيئات الحمض النووي عبر مسام هلام الأغاروز نحو المصعد (+) بسرعة تتناسب عكسياً مع لوغاريتم وزنها الجزيئي (bp).',
      'تركيز الأغاروز (0.8%–2.5% w/v) ومحلول التنظيم الكهربائي (TAE / TBE) يحددان دقة الفصل بين الشدف المتقاربة.',
      'تشكل الأصباغ الآمنة (SYBR Safe / GelRed) معقدات متفلورة تبرز الحزم بوضوح تحت الضوء الأزرق 470 nm.',
    ],
    principlesEn: [
      'Polyanionic DNA migrates toward the anode through sieving agarose gel pores at velocity inversely proportional to log10(base pairs).',
      'Buffer ionic strength (1x TAE/TBE) and gel agarose percentage dictate fragment resolution across 50 bp–20 kb.',
      'Intercalating safe stains fluoresce brightly under 470 nm Blue-LED transillumination for gel documentation.',
    ],
    specs: [
      { paramAr: 'مجهز الجهد العالي', paramEn: 'Power Supply Output', valAr: '10–300 V • تيار حتى 500 mA • قدرة 150 W', valEn: '10–300 V • 500 mA • 150 W CV/CC/CP' },
      { paramAr: 'الأقطاب الكهربائية', paramEn: 'Electrodes', valAr: 'سلك بلاتين نقي 99.99% مقاوم للتآكل', valEn: '99.99% pure platinum wire anode/cathode' },
      { paramAr: 'منظومة التصوير', paramEn: 'Transilluminator', valAr: 'LED أزرق 470 nm + حماية UV آمنة', valEn: 'Dual 470 nm Blue-LED & UV optical shield' },
      { paramAr: 'أمان الغطاء', paramEn: 'HV Interlock', valAr: 'فصل فوري للتيار عند فتح الغطاء الواقي', valEn: 'Magnetic lid-interlock HV cut-off' },
    ],
    safetyAr: [
      'يُمنع تماماً تشغيل أو لمس خزان الرحلان أثناء عدم إحكام الغطاء الواقي لتفادي الصعق الكهربائي.',
      'التخلص من الهلام والمحاليل الصبغية في حاويات النفايات الجزيئية المخصصة مع ارتداء نظارات الحماية من UV.',
    ],
    safetyEn: [
      'Never bypass the safety lid magnetic interlock while 100–300 V DC is energized.',
      'Always wear UV-blocking face shields when inspecting bands on 302 nm transilluminators.',
    ],
  },
  generic_soxhlet_fat_extractor: {
    titleAr: 'جهاز سوكسليت / راندال الآلي لاستخلاص الدهون والمذيبات العضوية (6 مواقع)',
    titleEn: 'Automated 6-Position Soxhlet / Randall Solvent & Fat Extractor',
    standardAr: 'الامتثال الدستوري وفق AOAC 920.39 / ISO 11085 / EPA 3540C / ASTM D5227',
    standardEn: 'AOAC 920.39 / ISO 11085 / EPA 3540C / ASTM D5227 Compliance',
    summaryAr: 'منظومة استخلاص ساخن مغلقة الدارة تنجز مراحل الغمر بالغليان، الشطف بالتكثيف المستمر، واستعادة المذيب بنسبة تفوق 90% لتقدير الدهون الكلية في الأغذية والأعلاف والملوثات البيئية ومضافات البوليمرات.',
    summaryEn: 'Closed-loop 6-position automated hot-solvent extractor performing boiling immersion, vapor reflux rinsing, and >90% solvent distillation recovery for food/feed crude fat, soil organics, and polymer extractables.',
    principlesAr: [
      'غمر الكبسولات السليلوزية أو الزجاجية المسامية مباشرة في المذيب العضوي المغلي يضاعف سرعة الاستخلاص 5 مرات مقارنة بسوكسليت التقليدي.',
      'رفع الكبسولات لمستوى الشطف بالتكثيف لإزالة آخر أثر للدهون أو الهيدروكربونات بمذيب نقي متجدد من المكثفات المبردة.',
      'إغلاق صمامات التجميع لتقطير واسترداد > 90% من الهكسان أو الإيثر البترولي ثم حساب النسبة الوزنية بعد التجفيف عند 105 °C.',
    ],
    principlesEn: [
      'Direct boiling-solvent immersion accelerates target lipid/organic partitioning ~5x over cold siphoning.',
      'Automated lift elevates thimbles into clean condensing vapor reflux to flush remaining trace extractables.',
      'Closed recovery valve distills >90% solvent into side tank prior to oven drying and gravimetric %Fat / %Extract calculation.',
    ],
    specs: [
      { paramAr: 'السعة والتسخين الآمن', paramEn: 'Capacity & ATEX Heater', valAr: '6 مواقع مستقلة • حتى 285 °C دون لهب مكشوف', valEn: '6 Positions • Up to 285 °C ATEX Block' },
      { paramAr: 'نسبة استعادة المذيب', paramEn: 'Solvent Recovery Rate', valAr: '> 90% مع مراقبة جريان ماء المبرد الخارجي', valEn: '> 90% Closed-Loop Recovery' },
      { paramAr: 'مقاومة المواد الكيميائية', paramEn: 'Chemical Path', valAr: 'زجاج بوروسيليكات و PTFE متوافق مع الهكسان والأسيتون و DCM', valEn: 'Glass & PTFE (Hexane/Ether/DCM)' },
      { paramAr: 'زمن التشغيل الإجمالي', paramEn: 'Typical Cycle Time', valAr: '90 – 120 دقيقة بدلاً من 16 ساعة تقليدياً', valEn: '90 – 120 min total extraction' },
    ],
    safetyAr: [
      'تجفيف العينات الغذائية مسبقاً (أو خلط التربة بكبريتات الصوديوم اللامائية) وتشغيل الجهاز حصراً تحت ساحبة الأبخرة Fume Hood وبوجود ماء تبريد 10–12 °C.',
      'تبريد كؤوس الاستخلاص في المجفف الزجاجي Vacuum Desiccator لمدة 30 دقيقة قبل الوزن وتجنب مسكها باليد مباشرة.',
    ],
    safetyEn: [
      'Operate strictly inside a certified chemical fume hood with chilled 10–12 °C condenser flow active; avoid bare-hand handling of tared cups.',
      'Pre-dry wet matrices cleanly and cool finished extraction cups 30 min inside desiccator to eliminate convective buoyancy balance drift.',
    ],
  },
  generic_turbidity_meter: {
    titleAr: 'مقياس العكارة النفلومتري بزاوية 90° (NTU / FNU)',
    titleEn: 'Nephelometric 90° Scattering Turbidity Meter',
    standardAr: 'الامتثال الدستوري وفق EPA 180.1 / ISO 7027 / USP <855> / EP 2.2.1',
    standardEn: 'EPA 180.1 / ISO 7027 / USP <855> / EP 2.2.1 Compliance',
    summaryAr: 'مقياس عكارة مخبري مزدوج المصادر الضوئية (التنجستن الأبيض والأشعة تحت الحمراء 860 nm) يقيس تشتت الجسيمات العالقة بزاوية 90° بدقة 0.001 NTU لمياه الشرب، المشروبات، والمحاليل الصيدلانية.',
    summaryEn: 'Dual-source ratio nephelometer measuring 90° particulate scatter from 0.000 to 4000 NTU/FNU across EPA 180.1 white light and color-immune ISO 7027 / EP 2.2.1 860 nm infrared illumination.',
    principlesAr: [
      'يرصد كاشف الفوتوديود الموضوع على زاوية 90° شدة الضوء المشتت عبر الجسيمات الدقيقة العالقة بعيداً عن الحزمة المباشرة.',
      'تصحح خوارزمية النسبة (Ratio Mode) امتصاص لون العينة باستخدام كواشف التشتت الأمامي والضوء النافذ.',
      'يلغي مصدر 860 nm NIR تداخل الألوان الطبيعية في العصائر ومياه الصرف، بينما تضمن الحواجز المعتمة ضوءاً شارداً < 0.02 NTU.',
    ],
    principlesEn: [
      '90° primary optical sensor detects Rayleigh/Mie scatter from suspended sub-micron and micron particulates.',
      'Multi-detector Ratio mode compensates dynamically for dissolved color and optical lamp fluctuations.',
      '860 nm NIR LED complies with ISO 7027 and EP 2.2.1 free from color interference while matte optical wells suppress stray light < 0.02 NTU.',
    ],
    specs: [
      { paramAr: 'المدى والدقة', paramEn: 'Measurement Range', valAr: '0.000 – 4,000 NTU / FNU • دقة ±2% + 0.01 NTU', valEn: '0.000 – 4000 NTU/FNU (±2%)' },
      { paramAr: 'مصدرا الإضاءة', paramEn: 'Light Sources', valAr: 'تنجستن أبيض (EPA 180.1) + LED تحت الأحمر 860 nm (ISO 7027)', valEn: 'Tungsten White + 860 nm NIR LED' },
      { paramAr: 'حجم وقارورة العينة', paramEn: 'Sample Cuvette', valAr: 'قارورة 25 mm بمساحة 15–30 mL ومؤشر محاذاة ضوئي', valEn: '25 mm Indexed Borosilicate (15–30 mL)' },
      { paramAr: 'معايير التحقق المرجعية', paramEn: 'Primary Standards', valAr: 'StablCal / Formazin المختومة (0.1، 20، 200، 1000 NTU)', valEn: 'Sealed Formazin / StablCal Vials' },
    ],
    safetyAr: [
      'تغطية سطح القارورة الخارجي بمسحة خفيفة جداً من زيت السيليكون الضوئي ومطابقة مثلث المحاذاة دائماً قبل القراءة.',
      'ترك العينات الباردة أو المكربنة لتتحرر من الفقاعات الدقيقة قبل القياس لأن الفقاعات ترفع قراءة العكارة كاذباً.',
    ],
    safetyEn: [
      'Always apply a thin smooth silicone oil film to mask exterior glass micro-scratches and index the vial triangle consistently.',
      'De-gas cold or aerated water gently prior to insertion because microscopic air bubbles strongly scatter 90° light.',
    ],
  },
  generic_xrf_analyzer: {
    titleAr: 'مطياف الأشعة السينية الفلورية مشتت الطاقة (ED-XRF)',
    titleEn: 'Energy-Dispersive X-Ray Fluorescence Spectrometer (ED-XRF)',
    standardAr: 'الامتثال الدستوري وفق ASTM D4294 / ISO 13032 / EPA 6200 / USP <735>',
    standardEn: 'ASTM D4294 / ISO 13032 / EPA 6200 / USP <735> Compliance',
    summaryAr: 'محلل عنصري فوري غير متلف للوقود والتربة والأغذية والدواء من الصوديوم إلى اليورانيوم بدون هضم حمضي عبر أنبوب أشعة سينية وكاشف سيليكون انجرافي SDD مبرد بالبيلتيير.',
    summaryEn: 'Digestion-free benchtop elemental analyzer quantifying Na (11) to U (92) down to low-ppm levels via Rh/Pd micro-focus X-ray excitation and Peltier-cooled Silicon Drift Detector (SDD).',
    principlesAr: [
      'إثارة إلكترونات المدار الداخلي K/L بأشعة سينية من أنبوب 5–50 kV مما ينتج فوتونات فلورية بطاقة مميزة لكل عنصر وفق قانون موزلي.',
      'يفرز كاشف السيليكون الانجرافي SDD (< 130 eV FWHM) طاقات العناصر بدقة فائقة دون حاجة للنيتروجين السائل.',
      'إزاحة الهواء بغاز الهيليوم النقي تمنع امتصاص الأشعة اللينة لعناصر Na, Mg, Al, Si, P, S, Cl، مع تصحيح المصفوفة بنسبة كومبتون.',
    ],
    principlesEn: [
      'Primary 5–50 kV X-rays eject inner-shell electrons; K/L relaxation yields characteristic keV fluorescence per Moseley’s Law.',
      'Thermoelectrically cooled SDD (< 130 eV resolution) resolves neighboring elemental lines cleanly at high count rates.',
      'Helium purge eliminates atmospheric attenuation of soft Sulfur/Light-Z X-rays (2.31 keV S Kα) while Compton normalization handles fuel/soil matrices.',
    ],
    specs: [
      { paramAr: 'المدى العنصري', paramEn: 'Element Range', valAr: 'Na (11) حتى U (92) بدون هضم أو إتلاف العينة', valEn: 'Na (11) to U (92) Non-Destructive' },
      { paramAr: 'كاشف الطاقة والحد الأدنى', paramEn: 'SDD & Sulfur LOD', valAr: '< 130 eV @ Mn Kα • حد كشف الكبريت ~2 ppm', valEn: '< 130 eV FWHM • ~2 ppm S LOD' },
      { paramAr: 'الدوار وغاز الهيليوم', paramEn: 'Autosampler & He', valAr: 'دوار 12 موضعاً • غاز هيليوم 99.999% للعناصر الخفيفة', valEn: '12-Pos Carousel + Grade 5.0 Helium' },
      { paramAr: 'الأمان الإشعاعي', paramEn: 'Radiation Shielding', valAr: 'حجرة رصاصية بقفل مزدوج وتسريب < 1 µSv/h', valEn: 'Dual-Interlock Leaded Cabinet (< 1 µSv/h)' },
    ],
    safetyAr: [
      'شد غشاء Mylar / Polypropylene كالمرآة بدون تجاعيد ووضع ثقب تنفيس بالغطاء العلوي للكوب لمنع تسرب السائل البترولي على نافذة الحماية الداخلية.',
      'عدم فتح أو تعديل أقفال الغطاء الإشعاعية أو تشغيل الجهاز مع تلوث نافذة الأشعة الداخلية بالوقود أو الأحماض.',
    ],
    safetyEn: [
      'Mount 3.6–4.0 µm X-ray film taut without wrinkles and vent upper cup lids to stop thermal pressure bursting fuel onto the primary detector window.',
      'Never tamper with cabinet lead interlocks; inspect and replace the secondary protection window immediately after any cup spill.',
    ],
  },
  generic_bomb_calorimeter: {
    titleAr: 'المسعر الحراري الأوكسجيني أيزوبيريبول (Isoperibol Oxygen Bomb Calorimeter)',
    titleEn: 'Isoperibol Oxygen Bomb Calorimeter (HHV / Calorific Value)',
    standardAr: 'الامتثال الدستوري وفق ASTM D240 / ASTM D5865 / ISO 9831 / ISO 1716',
    standardEn: 'ASTM D240 / ASTM D5865 / ISO 9831 / ISO 1716 Compliance',
    summaryAr: 'جهاز ترموكيميائي مرجعي يحرق العينات البترولية والفحم والأغذية والأعلاف حرقاً كاملاً تحت ضغط 30 bar أكسجين لحساب القيمة الحرارية الكلية العليا HHV بدقة ±0.1% RSD.',
    summaryEn: 'Precision isoperibol combustion calorimeter burning fuels, coals, wastes, and food/feed samples completely under 3.0 MPa (30 bar) pure oxygen to determine Gross Calorific Value (HHV in MJ/kg or kcal/g).',
    principlesAr: [
      'تحت ضغط 30 بار من الأكسجين النقي تتأكسد كافة الروابط العضوية لحظياً في البوتقة وتنتقل الحرارة إلى 2000 g من الماء بدلو المسعر.',
      'يرصد مسبار حرارة بدقة 0.0001 °C التغير الحراري ΔT في الفترات السابقة والاحتراقية واللاحقة لتصحيح التبادل الحراري وفق رينو-بفاوندلر.',
      'تُطرح حرارة سلك الإشعال وتكوين أحماض الآزوت والكبريتيك للوصول للقيمة الحرارية الصافية HHV = (W·ΔT − ∑e)/m.',
    ],
    principlesEn: [
      'Pressurized 30-bar O₂ forces instantaneous complete oxidation inside a 340 mL 316Ti/Hastelloy alloy combustion bomb.',
      'Submerged inside an exact 2000.0 g water bucket watched to 0.0001 °C, Regnault-Pfaundler jacket modeling accounts for ambient heat drift.',
      'Thermochemical fuse wire plus nitric/sulfuric acid wash titrations are deducted from total heat to yield ±0.1% RSD repeatability.',
    ],
    specs: [
      { paramAr: 'قنبلة الاحتراق وضغطها', paramEn: 'Combustion Bomb', valAr: '340 mL سبيكة مقاومة • 3.0 MPa (30 bar) O₂', valEn: '340 mL Alloy Bomb • 3.0 MPa O₂' },
      { paramAr: 'دقة الميزان الحراري', paramEn: 'Precision & Repeat.', valAr: '0.0001 °C • تكرارية ≤ 0.1% RSD على حمض البنزويك', valEn: '0.0001 °C (≤ 0.1% RSD)' },
      { paramAr: 'معايرة المكافئ الحراري', paramEn: 'Calibrator Reference', valAr: 'أقراص حمض البنزويك القياسي NIST (26.454 MJ/kg)', valEn: 'NIST Benzoic Acid (26.454 MJ/kg)' },
      { paramAr: 'السوائل الطيارة والمساحيق', paramEn: 'Sample Prep', valAr: 'كبسولات جيلاتين للبنزين • مكبس أقراص للمساحيق', valEn: 'Gelatin Capsules / Pellet Press' },
    ],
    safetyAr: [
      'عدم تجاوز الطاقة الحرارية القصوى للقنبلة (~35–40 kJ / ~1.0 g عينة كحد أقصى)، وتمرير سلك الإشعال دون ملامسة معدن البوتقة إطلاقاً.',
      'فحص خلو القنبلة من السخام الأسود بعد كل عملية حرق لأن وجود السخام يعني احتراقاً ناقصاً يلغي صلاحية النتيجة فوراً.',
    ],
    safetyEn: [
      'Strictly cap charge energy below ~35–40 kJ (~0.5–1.0 g sample max) and ensure fuse wire never shorts against metal crucible walls.',
      'Always inspect opened bomb interior for black soot or unburned fragments—any residue voids the calorific determination immediately.',
    ],
  },
  generic_flash_point_tester: {
    titleAr: 'جهاز قياس نقطة الوميض بالكأس المغلق الآلي (Pensky-Martens ASTM D93)',
    titleEn: 'Automated Pensky-Martens Closed-Cup Flash Point Tester',
    standardAr: 'الامتثال الدستوري وفق ASTM D93 / ISO 2719 / EP 2.2.4 / UN GHS',
    standardEn: 'ASTM D93 / ISO 2719 / EP 2.2.4 / UN GHS Compliance',
    summaryAr: 'محلل نقطة الوميض القياسي بالكأس المغلق لوقود الديزل والطيران، زيوت التشحيم، المذيبات الصيدلانية، والزيوت المستخلصة حتى 405 °C مع خلاط ذي شفرتين ومستشعر ضغط جوي تلقائي.',
    summaryEn: 'Automated Pensky-Martens closed-cup flash point analyzer (to 405 °C) running standardized Procedure A & B heating/stirring profiles with dual electric/gas ignition, ionization flash detection, and barometric pressure compensation.',
    principlesAr: [
      'يُحفظ 75 mL من السائل داخل كأس نحاسي مغلق ببوابة منزلقة مع تقليب مستمر (90–120 أو 250 RPM) لتحقيق اتزان البخار فوق السائل.',
      'تنفتح البوابة لثانية واحدة كل 1–2 °C وتنغمس شعلة الغاز أو السلك الكهربائي المتوهج حتى التقاط وميض الاشتعال بحلقة التأين.',
      'تُصحح القراءة المشاهدة للضغط الجوي المرجعي 101.3 kPa وفق المعادلة T_c = T_o + 0.25 · (101.3 − P_kPa).',
    ],
    principlesEn: [
      'Enclosed 75 mL brass cup with constant dual-paddle stirring maintains equilibrated vapor-air mixture above the liquid.',
      'Sliding shutter dips electric coil or pilot gas flame at 1–2 °C intervals until ultra-fast ionization ring detects vapor ignition.',
      'Built-in MEMS barometer converts observed flash temperature T_o automatically to standard 101.3 kPa sea-level pressure.',
    ],
    specs: [
      { paramAr: 'المدى الحراري والطرق', paramEn: 'Range & Test Modes', valAr: 'حتى 405 °C • Proc A (5.5 °C/min) و Proc B (1.3 °C/min)', valEn: 'To 405 °C • Proc A & Proc B' },
      { paramAr: 'نظام الإشعال والكشف', paramEn: 'Ignition & Detector', valAr: 'كهربائي أو غازي + حلقة كشف التأين ودقة ±0.5 °C', valEn: 'Electric/Gas + Ionization (±0.5 °C)' },
      { paramAr: 'تصحيح الضغط الجوي', paramEn: 'Barometric Comp.', valAr: 'تلقائي مدمج إلى 101.3 kPa حسب ASTM D93', valEn: 'Integrated 101.3 kPa Correction' },
      { paramAr: 'الحماية والإخماد', paramEn: 'Safety & Fire Suppression', valAr: 'صمام إخماد بالغاز الخامل ومروحة تبريد سريع بعد الاختبار', valEn: 'Auto Inert-Gas Extinguish + Blower' },
    ],
    safetyAr: [
      'ملء الكأس تماماً حتى خط التعبئة المحفور (75 mL) وتطبيق Method B للزيوت اللزجة فقط، مع إزالة الماء المستحلب قبل التسخين لمنع فوران الرغوة.',
      'عدم ترك الجهاز أثناء قياس عينات غير معلومة قد تومض عند حرارة الغرفة دون التحقق المسبق عبر نقطة وميض أولية منخفضة.',
    ],
    safetyEn: [
      'Always fill brass cup accurately to the etched gauge mark (75 mL) and select slow Procedure B for viscous oils, residues, or paints.',
      'De-water emulsified oils prior to heating to prevent steam spattering and never expose hot brass cup immediately after fire flash.',
    ],
  },
  generic_astm_distillation: {
    titleAr: 'جهاز التقطير الجوي الآلي للمشتقات النفطية (ASTM D86 / ISO 3405)',
    titleEn: 'Automated Atmospheric Distillation Analyzer (ASTM D86 / ISO 3405)',
    standardAr: 'الامتثال الدستوري وفق ASTM D86 (Groups 0–4) / ISO 3405 / IP 123',
    standardEn: 'ASTM D86 (Groups 0–4) / ISO 3405 / IP 123 Compliance',
    summaryAr: 'نظام تقطير جوي أوتوماتيكي لقياس منحنى غليان البنزين ووقود الطائرات والديزل والمذيبات من درجة الغليان الأولية (IBP) حتى النهائية (FBP) مع متابعة بصرية لحجم المقطر وتصحيح الضغط الجوي.',
    summaryEn: 'Automated atmospheric distillation analyzer determining boiling range curves (IBP, T10, T50, T90, FBP) of gasoline, jet fuel, diesel, and petrochemical solvents with optical meniscus tracking and Sidney-Young barometric normalization.',
    principlesAr: [
      'يُسخّن 100 mL من العينة داخل دورق إنجلر (125 mL) بسخان كوارتز مبرمج يحافظ على معدل تقطير ثابت (4–5 mL/min).',
      'تُمرر الأبخرة عبر أنبوب نحاسي مبرد ببيلتيير (0–60 °C حسب المجموعة) لتجنب تبخر الخفيف أو تجمد الشموع الثقيلة.',
      'تُقاس درجة البخار بـ Pt-100 وتُصحح القراءات آلياً إلى 101.3 kPa باستخدام معادلة سيدني-يونغ مع تتبع ليزري للمخبار المدرج.',
    ],
    principlesEn: [
      '100 mL sample is distilled inside a 125 mL Engler flask by a PID quartz radiant heater sustaining 4–5 mL/min condensate recovery.',
      'Vapors condense inside an angled Peltier-cooled brass tube bath (0–60 °C) tailored to Groups 0–4 preventing vapor loss or wax plugging.',
      'Centered Pt-100 probe tracks vapor equilibrium while laser meniscus optics log volume to ±0.03 mL with Sidney-Young 101.3 kPa barometric correction.',
    ],
    specs: [
      { paramAr: 'مدى الغليان والمجموعات', paramEn: 'Boiling Range & Groups', valAr: '0 – 450 °C • المجموعات القياسية 0, 1, 2, 3, 4', valEn: '0 – 450 °C • ASTM Groups 0–4' },
      { paramAr: 'المكثف وحجرة الاستقبال', paramEn: 'Condenser & Receiver', valAr: 'بيلتيير مزدوج (0–60 °C) + مخبار 100 mL مبرد', valEn: 'Dual Peltier 0–60 °C + 100 mL Cooled Cylinder' },
      { paramAr: 'متابعة السطح والحرارة', paramEn: 'Meniscus & Temp Probe', valAr: 'ليزر IR (±0.03 mL) + مسبار Pt-100 (±0.1 °C)', valEn: 'IR Follower (±0.03 mL) + Pt-100 (±0.1 °C)' },
      { paramAr: 'الأمان وإخماد الحريق', paramEn: 'Safety & Fire Control', valAr: 'كاشف وميض/لهب بصري وصمام غاز خامل N₂ تلقائي', valEn: 'Optical Flame Sensor + Auto N₂ Extinguisher' },
    ],
    safetyAr: [
      'التأكد من جفاف العينة وخلوها من قطرات الماء المستحلَب قبل التقطير لأن الماء يسبب فوراناً مفاجئاً (Bumping) وقراءات IBP خاطئة.',
      'الالتزام بحجم فتحة السيراميك (38 mm أو 50 mm) ومسبار المجموعة المحدد بالطريقة القياسية لتجنب تحلل الوقود حرارياً (Cracking).',
    ],
    safetyEn: [
      'Ensure fuel sample is water-free before heating—water droplets cause violent bumping and false Initial Boiling Point (IBP) spikes.',
      'Always match ceramic support board hole diameter (38 mm vs 50 mm) and condenser bath temperature to the ASTM D86 Group.',
    ],
  },
  generic_octane_cetane_analyzer: {
    titleAr: 'محلل رقم الأوكتان والسيتان الطيفي (NIR Octane & Cetane ASTM D2699 / D613)',
    titleEn: 'Near-Infrared Octane & Cetane Fuel Analyzer (ASTM D2699 / D613)',
    standardAr: 'الربط القياسي وفق ASTM D2699 (RON) / D2700 (MON) / D613 (Cetane)',
    standardEn: 'ASTM D2699 (RON) / D2700 (MON) / D613 (Cetane) Correlated',
    summaryAr: 'مطياف أشعة تحت الحمراء القريبة (NIR 800–1100 nm) مزود بـ 14 مرشحاً تداخلياً ونماذج كيمومترية PLS لقياس أرقام الأوكتان (RON/MON/AKI) ورقم السيتان ومؤشر الديزل في 20 ثانية دون حرق العينة.',
    summaryEn: 'Rapid 14-filter Near-Infrared (800–1100 nm) fuel analyzer executing multivariate PLS chemometrics to quantify Gasoline Research/Motor Octane (RON/MON/AKI), Diesel Cetane Number, and alcohol oxygenate blends in under 20 seconds non-destructively.',
    principlesAr: [
      'ترتبط توافقيات الاهتزاز الجزيئي لروابط C–H (الميثيل والأيزوبارافينات والعطريات) مباشرة بخصائص مقاومة الطرق (الأوكتان) وسرعة الاشتعال (السيتان).',
      'تُقرأ العينة داخل كوفيت 75 mL محاط بحجرة مطلية بالذهب مع إغلاق ضوئي كامل لمنع تسرب الإضاءة المخبرية.',
      'تعالج المعادلات الكيمومترية الطيف المتزامن لتحديد RON و MON و AKI ومحتوى الإيثانول والـ MTBE مع كشف العينات الشاذة.',
    ],
    principlesEn: [
      'NIR absorption overtones of methyl, methylene, aromatic, and oxygenate C–H bonds correlate directly with knock resistance and auto-ignition delay.',
      '75 mL borosilicate cuvette sits inside a gold-plated, thermally monitored, light-locked optical well shielding ambient room light.',
      'Pre-validated PLS chemometric regressions output RON, MON, AKI, Cetane Number, and ethanol/MTBE concentrations in < 20 seconds.',
    ],
    specs: [
      { paramAr: 'نطاق الطيف والبصريات', paramEn: 'Spectral Array', valAr: '800 – 1,100 nm عبر 14 مرشحاً ضيق الحزمة (Solid-State)', valEn: '800–1,100 nm (14 Interference Filters)' },
      { paramAr: 'مدى الأوكتان والسيتان', paramEn: 'Octane & Cetane Span', valAr: 'RON 40–120 (±0.2) • Cetane 20–80 (±0.5)', valEn: 'RON 40–120 (±0.2) • Cetane 20–80' },
      { paramAr: 'حجم العينة والزمن', paramEn: 'Sample & Readout', valAr: '75 mL غير متلف خلال < 20 ثانية فقط', valEn: '75 mL Non-Destructive (< 20 sec)' },
      { paramAr: 'الامتثال والمعايرة', paramEn: 'Compliance & Calibration', valAr: 'مرجع CFR Engine مع معايرة دورية بـ PRF / Iso-octane', valEn: 'CFR Engine Correlated (PRF / TSF Check)' },
    ],
    safetyAr: [
      'تنظيف وتجفيف الكوفيت الزجاجي بعناية ومسحه بممسحة خالية من الوبر؛ فأي بصمات أو فقاعات هوائية تشوّه مسار الضوء في الـ NIR.',
      'إعادة معايرة الإزاحة (Bias Check) باستخدام وقود مرجعي ذي رقم أوكتان معتمد (CFR Engine Lab) عند تغيّر تركيبة خام المصفاة.',
    ],
    safetyEn: [
      'Keep outer cuvette glass spotless and allow entrained air bubbles to clear before closing the light-lock lid.',
      'Verify bias periodically against primary reference fuels (iso-octane/n-heptane) or CFR engine-certified refinery check samples.',
    ],
  },
  generic_gc_ms: {
    titleAr: 'نظام كروماتوغرافيا الغاز ومطياف الكتلة الرباعي (GC-MS EI 70eV)',
    titleEn: 'Coupled Gas Chromatography – Single Quadrupole Mass Spectrometer (GC-MS)',
    standardAr: 'الامتثال القياسي وفق ASTM D5769 / EPA 8270E / EPA 524.2 / USP <467>',
    standardEn: 'ASTM D5769 / EPA 8270E / EPA 524.2 / USP <467> Compliance',
    summaryAr: 'أقوى منظومة للفصل والتعريف المؤكد للمركبات العضوية المتطايرة وشبه المتطايرة، العطريات البترولية، المذيبات المتبقية، النيتروزامينات الدوائية، والملوثات البيئية بتقنية التأيين الإلكتروني 70 eV ومحلل الكتلة الرباعي.',
    summaryEn: 'Gold-standard hyphenated separation and definitive molecular identification platform pairing a capillary GC oven (450 °C) and heated transfer bridge with a 70 eV Electron Ionization (EI) source and hyperbolic single-quadrupole mass analyzer (m/z 1.6–1,050).',
    principlesAr: [
      'تفصل الأعمدة الشعرية داخل فرن GC المبرمج المكونات العضوية حرارياً قبل دخولها مصدر التأيين تحت تفريغ عالٍ (< 10⁻⁵ Torr).',
      'تقصف حزمة إلكترونات بجهد قياسي 70 eV الجزيئات لتوليد بصمة كسر كتلية قياسية قابلة للمطابقة الفورية مع مكتبات NIST/Wiley (> 300,000 مركب).',
      'يفرز الرباعي الأقطاب الأيونات في وضعي المسح الكامل (Full Scan) والانتقاء الأيوني الحساس (SIM) للكشف بتراكيز ppb/ppt.',
    ],
    principlesEn: [
      'Temperature-programmed capillary GC oven resolves complex volatile/semi-volatile mixtures before entering the high-vacuum MSD via a 350 °C transfer line.',
      '70 eV Electron Ionization generates reproducible, library-searchable mass fragmentation spectra matching >300,000 NIST/Wiley entries.',
      'Hyperbolic quadrupole mass filter alternates cleanly between Full Scan identification and ultra-trace Selected Ion Monitoring (SIM).',
    ],
    specs: [
      { paramAr: 'محلل الكتلة والنطاق', paramEn: 'Mass Analyzer & Span', valAr: 'رباعي الأقطاب m/z 1.6 – 1,050 • سرعة 20,000 u/s', valEn: 'Single Quad m/z 1.6–1,050 (20,000 u/s)' },
      { paramAr: 'التأيين والتفريغ الفائق', paramEn: 'Source & Vacuum', valAr: '70 eV EI خامل + مضخة توربو < 10⁻⁵ Torr', valEn: '70 eV EI Inert Source + Turbo (< 10⁻⁵ Torr)' },
      { paramAr: 'الحساسية (1 pg OFN)', paramEn: 'Sensitivity (OFN)', valAr: 'S/N > 1,500:1 • دقة المعايرة الدورية PFTBA', valEn: '1 pg OFN S/N > 1,500:1 (PFTBA Tune)' },
      { paramAr: 'الفرن والحاقن الآلي', paramEn: 'GC Oven & Inlet', valAr: 'حتى 450 °C (120 °C/min) + EPC 0.001 psi + 150 Vial', valEn: 'To 450 °C • EPC 0.001 psi • 150-Vial AS' },
    ],
    safetyAr: [
      'تبريد مصدر الأيونات وخط النقل لأقل من 100 °C وتهوية مضخة التوربو (Vent) تماماً قبل فتح حجرة التفريغ لتجنب احتراق خيوط التنجستن أو تلف المحامل.',
      'فحص تسرب الهواء (m/z 28 N₂ و m/z 32 O₂ و m/z 18 H₂O) في معايرة PFTBA بعد أي استبدال للعمود أو الحشوات لحماية المصدر من الأكسدة.',
    ],
    safetyEn: [
      'Always cool ion source and transfer line below 100 °C and fully vent the turbo pump before breaking vacuum to protect filaments and turbo bearings.',
      'Run Air/Water PFTBA tune check (verifying m/z 28/32 < 10% of m/z 69) after any septum, liner, or capillary column change.',
    ],
  },
  generic_cod_reactor_photometer: {
    titleAr: 'مفاعل الأكسجين الكيميائي الممتص 150 °C ومقياس الطيف الباركودي (COD EPA 410.4)',
    titleEn: '24-Well Dual-Zone COD Thermoreactor & EPA Barcode Photometer',
    standardAr: 'الامتثال القياسي وفق EPA 410.4 / ISO 15705 / Standard Methods 5220 D',
    standardEn: 'EPA 410.4 / ISO 15705 / SM 5220 D Closed-Reflux Colorimetry',
    summaryAr: 'منظومة هضم مغلقة مزدوجة النطاق (150 °C لمدة ساعتين) لقياس الطلب الكيميائي للأكسجين COD في مياه الصرف الصناعي ومحطات المعالجة عبر أكسدة ثنائي كرومات البوتاسيوم والقياس الطيفي المزدوج 420/620 nm.',
    summaryEn: 'Dual-zone closed-reflux COD digestion reactor (150 °C, 120 min) paired with an automatic 360° barcode rotating-vial VIS photometer quantifying low-range Cr(VI) depletion at 420 nm and high-range Cr(III) formation at 620 nm.',
    principlesAr: [
      'تُؤكسد المادة العضوية داخل أنابيب مغلقة (16 mm) بمزيج ثنائي كرومات البوتاسيوم الحامضي وكبريتات الفضة كمحفز مع كبريتات الزئبق لربط الكلوريدات عند 150 °C لساعتين.',
      'يقوم القارئ الباركودي بتدوير الأنبوب تلقائياً لالتقاط 10 قراءات واستبعاد الخدوش والفقاعات مع تحديد المدى الطيفي (420 أو 620 nm) دون إدخال يدوي.',
      'يوفر غطاء البولي كربونات المضاد للكسر حماية كاملة للمحلل مع قطع حراري أمان ثنائي القناة.',
    ],
    principlesEn: [
      'Organic load oxidizes quantitatively in sealed 16 mm vials using acidic potassium dichromate, silver sulfate catalyst, and mercuric sulfate chloride masker at 150 °C for 2 hours.',
      'Rotating cuvette turntable scans vial barcode automatically and averages 10 optical measurements across 360° while switching cleanly between 420 nm and 620 nm.',
      'Dual-zone independent aluminum blocks allow parallel 150 °C COD and 100 °C TOC/Total-N digestions behind an impact-resistant polycarbonate safety hood.',
    ],
    specs: [
      { paramAr: 'نطاق التسخين والمفاعل', paramEn: 'Reactor & Temperature', valAr: '24 بئراً (منطقتان 100–170 °C) • ثبات ±0.5 °C', valEn: '24-Well Dual-Zone (100–170 °C ±0.5 °C)' },
      { paramAr: 'الأطوال الموجية COD', paramEn: 'Photometer Channels', valAr: '420 nm (مدى منخفض 3–150) و 620 nm (20–15,000 mg/L)', valEn: '420 nm (LR 3–150) & 620 nm (HR 20–15,000 mg/L)' },
      { paramAr: 'التسامح مع الكلوريد', paramEn: 'Chloride Masking', valAr: 'حتى 2,000 mg/L Cl⁻ بمركب HgSO₄ المدمج بالكواشف', valEn: 'Up to 2,000 mg/L Cl⁻ (Pre-dosed HgSO₄)' },
      { paramAr: 'الامتثال البيئي', paramEn: 'Regulatory Standards', valAr: 'EPA 410.4 / ISO 15705 / SM 5220 D', valEn: 'EPA 410.4 / ISO 15705 / SM 5220 D' },
    ],
    safetyAr: [
      'ارتداء واقي الوجه والقفازات المقاومة للحموض دائماً عند تحضير قوارير COD الحامية لأنها تحتوي على حمض الكبريتيك المركز وأملاح الكروم والزئبق.',
      'عدم فتح قارورة الهضم مطلقاً قبل تبريدها التام إلى درجة حرارة الغرفة لتجنب انبعاث أبخرة حامضية تحت الضغط، والتخلص منها كنفايات خطرة.',
    ],
    safetyEn: [
      'Always wear acid-resistant gloves and safety goggles; sealed COD reagent tubes contain concentrated sulfuric acid, hexavalent chromium, and mercury salts.',
      'Allow digested tubes to cool completely inside a rack before inversion or disposal as hazardous heavy-metal acid waste—never uncap hot vials.',
    ],
  },
  generic_bod_respirometer: {
    titleAr: 'جهاز قياس التنفس المانومتري للأكسجين الحيوي الممتص (BOD5 20.0 °C)',
    titleEn: '6-Channel Manometric BOD5 Respirometer & 20.0 °C Incubator',
    standardAr: 'الامتثال القياسي وفق ISO 5815-1 / SM 5210 D / OECD 301F',
    standardEn: 'ISO 5815-1 / Standard Methods 5210 D / OECD 301F',
    summaryAr: 'نظام لاسلكي خالٍ من الزئبق لقياس التحلل البكتيري للأكسجين الحيوي الممتص (BOD5 عند 20.0 °C لمدة 5 أيام) عبر رصد الانخفاض المانومتري للضغط داخل زجاجات كهرمانية محكمة الإغلاق.',
    summaryEn: 'Mercury-free manometric respirometry platform tracking 5-day biochemical oxygen demand (BOD5) and OECD 301F biodegradability inside a 20.0 °C ± 0.3 °C inductive-stirred incubator using KOH CO₂ traps and wireless piezoresistive pressure heads.',
    principlesAr: [
      'تستهلك البكتيريا الهوائية الأكسجين المذاب لأكسدة المادة العضوية في العينة، وتُطلق غاز CO₂ الذي تمتصه حبيبات KOH فوراً داخل الغلاف المطاطي العلوي.',
      'ينتج عن استهلاك الأكسجين نقص في الضغط الجزئي داخل الزجاجة الكهرمانية المغلقة، تقيسه حساسات بيزو-مقاومة لاسلكية وتحوله لحظياً إلى mg/L BOD.',
      'تضمن القاعدة الحثية المغناطيسية والحاضنة الحرارية ثبات 20.0 °C وانتشار الأكسجين المستمر دون خنق حيوي.',
    ],
    principlesEn: [
      'Aerobic microbes consume dissolved oxygen while degrading organics at 20.0 °C; evolved CO₂ is scrubbed quantitatively by KOH pellets inside the neck quiver.',
      'Net headspace pressure drop (ΔP) correlates directly via Henry/ideal-gas law to cumulative mg/L BOD recorded autonomously at hourly intervals.',
      'Inductive magnetic stirrers ensure continuous oxygen mass transfer without heat generation inside the dark-shielded 20 °C incubator preventing algal photosynthesis.',
    ],
    specs: [
      { paramAr: 'مدى القياس والضغط', paramEn: 'Measurement Span', valAr: '0 – 4,000 mg/L BOD (نطاق ضغط 500–1350 hPa ±1 hPa)', valEn: '0 – 4,000 mg/L BOD (500–1,350 hPa ±1 hPa)' },
      { paramAr: 'التحكم الحراري والتقليب', paramEn: 'Thermal & Stirring', valAr: '20.0 °C ± 0.3 °C + منصة تقليب حثي 6 زجاجات كهرمانية', valEn: '20.0 °C ± 0.3 °C • 6-Pos Inductive Stirrer' },
      { paramAr: 'فترة التسجيل اللاسلكي', paramEn: 'Autonomous Logging', valAr: 'تسجيل مستمر 1–28 يوماً (BOD5 / BOD28 OECD 301F)', valEn: 'Continuous 1–28 Day Memory (RF Telemetry)' },
      { paramAr: 'معايير الفحص البيئي', paramEn: 'Test Standards', valAr: 'ISO 5815 / SM 5210 D / OECD 301F / DIN EN 1899', valEn: 'ISO 5815 / SM 5210 D / OECD 301F' },
    ],
    safetyAr: [
      'وضع حبيبات هيدروكسيد البوتاسيوم (KOH) بعناية داخل القمع المطاطي العلوي دون سقوط أي حبيبة داخل العينة لأنها ترفع pH وتقتل البكتيريا فوراً.',
      'إضافة مثبط النترتة (ATH) لعينات الصرف المعالج إذا كان المطلوب قياس CBOD5 الكربوني وتجنب تداخل أكسدة الأمونيا.',
    ],
    safetyEn: [
      'Load KOH pellets strictly into the rubber CO₂-trap quiver using clean forceps—any contact with sample water sterilizes biomass and invalidates BOD5.',
      'Dose nitrification inhibitor (ATH) according to regulatory permit requirements when measuring carbonaceous BOD (CBOD5).',
    ],
  },
  generic_jar_tester: {
    titleAr: 'جهاز فحص التخثير والترويب سداسي الأذرع (Jar Test ASTM D2035)',
    titleEn: '6-Paddle Flocculation & Coagulation Jar Tester (ASTM D2035)',
    standardAr: 'الامتثال القياسي وفق ASTM D2035 / AWWA B300 / ISO 15923',
    standardEn: 'ASTM D2035 Standard Practice for Coagulation-Flocculation',
    summaryAr: 'محطة محاكاة مخبرية قياسية لتحديد الجرعة المثلى من المخثرات (الشب، PAC، كلوريد الحديديك) والبوليمرات ومعامل التدرج السرعي (G-Value) في محطات تنقية مياه الشرب والصرف.',
    summaryEn: 'Standardized 6-beaker benchtop flocculation simulator determining optimal coagulant dosages (Alum, PACl, FeCl₃), flocculant polymers, and velocity-gradient (G-value) mixing profiles for municipal drinking water and effluent treatment plants.',
    principlesAr: [
      'تتيح 6 دوارق (1,000 mL) اختبار 6 تراكيز متدرجة من المخثر في نفس اللحظة مع تطابق كامل في طاقة القص وزمن المزج.',
      'ينفذ الجهاز برنامج خلط ثنائي المراحل: خلط سريع شديد (150–300 RPM، 60 ثانية) لتشتيت الشحنات، يتبعه ترويب بطيء (20–40 RPM، 15–20 دقيقة) لنمو الندف (Flocs).',
      'تكشف الإضاءة السفلية الموزعة والخلفية السوداء غير اللامعة تكوّن الندف الدقيقة وسرعة ترسبها قبل سحب الرائق لفحص العكارة NTU.',
    ],
    principlesEn: [
      'Six synchronized 316L stainless steel flat paddles impart identical fluid shear across 6× 1,000 mL jars simultaneously to isolate coagulant dose response.',
      'Dual-stage microprocessor runs flash mix (G > 300 s⁻¹, 250 RPM) for charge neutralization followed by gentle flocculation (G ~ 25 s⁻¹, 30 RPM) to grow settleable flocs.',
      'Glare-free LED base illuminator against a matte-black baffle allows visual pin-floc grading prior to supernatant turbidity (NTU) and UV254 profiling.',
    ],
    specs: [
      { paramAr: 'السعة والأذرع المتحركة', paramEn: 'Beakers & Paddles', valAr: '6 دوارق 1,000 mL + 6 مجاذيف 316L SS متزامنة', valEn: '6 × 1,000 mL Jars • 6 × 316L SS Paddles' },
      { paramAr: 'نطاق السرعة والبرامج', paramEn: 'RPM Span & Programs', valAr: '10 – 300 RPM (±1 RPM) • 10 برامج ثنائية المراحل', valEn: '10–300 RPM (±1 RPM) • Multi-Step Profiles' },
      { paramAr: 'الإضاءة والخلفية', paramEn: 'Floc Illumination', valAr: 'إضاءة LED باردة سفلية + لوح تباين أسود مطفأ', valEn: 'Cool-White LED Deck + Matte-Black Contrast' },
      { paramAr: 'المعايير القياسية', paramEn: 'Standards', valAr: 'ASTM D2035 / AWWA Water Plant QC', valEn: 'ASTM D2035 / AWWA Coagulation Control' },
    ],
    safetyAr: [
      'تصفير المؤقت ورفع أذرع المجداف بعناية بعد إيقاف الدوران الكامل لتجنب اصطدامها بحواف الدوارق الزجاجية.',
      'حقن الجرعات المتدرجة من المخثرات بوقت متزامن في الدوارق الستة لحظة بدء الخلط السريع لضمان موثوقية المقارنة.',
    ],
    safetyEn: [
      'Wait for paddles to reach full stop before unlocking gantry height collars to prevent shattering borosilicate sample jars.',
      'Dispense all six coagulant aliquots simultaneously at the onset of the high-speed flash mix phase to maintain ASTM D2035 comparability.',
    ],
  },
  generic_lc_ms_ms: {
    titleAr: 'منظومة كروماتوغرافيا السائل ومطياف الكتلة الثلاثي رباعي الأقطاب (LC-MS/MS QQQ)',
    titleEn: 'PFAS-Free UHPLC – Triple Quadrupole Mass Spectrometer (LC-MS/MS QQQ)',
    standardAr: 'الامتثال القياسي وفق EPA 1633 / EPA 537.1 / EU 2020/2184 / USP <1469>',
    standardEn: 'EPA 1633 / EPA 537.1 / EU Drinking Water PFAS & Pesticide Compliance',
    summaryAr: 'الذروة الحساسة لتحليل الملوثات الأبدية PFAS والمبيدات والأدوية والسموم الفطرية في المياه والغذاء والدواء بتراكيز دون جزء من التريليون (Sub-ppt ng/L) عبر تقنية الرصد الأيوني المتعدد MRM.',
    summaryEn: 'Ultra-sensitive hyphenated platform uniting a fluoropolymer-free binary UHPLC stack with a Heated-ESI orthogonal source and Q1–q2–Q3 triple-quadrupole mass analyzer achieving sub-ppt MRM quantitation per EPA 1633, EPA 537.1, and EU Directives.',
    principlesAr: [
      'تُحقن العينة عبر مسار خالٍ من التفلون (PFAS-Free PEEK) مع عمود تأخير لفصل أي أثر من خلفيات النظام عن قمم العينة الحقيقية.',
      'تُؤيَّن المركبات بالرذاذ الكهربائي المسخن (H-ESI)، ثم ينتقي Q1 الأيون الأم (Precursor)، ويكسره q2 بغاز النيتروجين إلى أيونات وليدة (Products) يرصدها Q3 بانتقائية مزدوجة MRM.',
      'تعوض المعايرة بالتخفيف النظيري (Isotope Dilution ¹³C) أثر مصفوفة المياه العكرة أو مياه الصرف بدقة كمية فائقة.',
    ],
    principlesEn: [
      'Fluoropolymer-free UHPLC fluidics and a pre-injector delay column chromatographically separate instrument background PFAS from native sample analytes.',
      'Heated Electrospray Ionization (H-ESI) transitions liquid eluent into gas-phase ions; Q1 selects precursor m/z, q2 fragments via nitrogen CID, and Q3 monitors quantifier/qualifier MRM transitions.',
      'Isotope dilution with ¹³C mass-labeled internal standards compensates for complex wastewater or sediment matrix suppression.',
    ],
    specs: [
      { paramAr: 'معمارية المطياف', paramEn: 'Mass Analyzer', valAr: 'رباعي الأقطاب الثلاثي Q1-q2-Q3 • رصد MRM فائق السرعة', valEn: 'Q1–q2–Q3 Triple Quadrupole (Fast Polarity MRM)' },
      { paramAr: 'نطاق الكتلة والحساسية', paramEn: 'Sensitivity & Span', valAr: 'm/z 5–2,000 • S/N > 750,000:1 (1 pg Reserpine / sub-ppt)', valEn: 'm/z 5–2,000 • < 0.2 ng/L PFAS IDL' },
      { paramAr: 'واجهة التأيين والمسار', paramEn: 'Ionization & UHPLC', valAr: 'H-ESI + APCI متعامد + مضخة UHPLC 1300 bar خالية من PTFE', valEn: 'Orthogonal H-ESI + PFAS-Free 1,300 bar UHPLC' },
      { paramAr: 'المعايير الرقابية', paramEn: 'Regulatory Standards', valAr: 'EPA 1633 / EPA 533 / EPA 537.1 / SANTE / ICH Q3D', valEn: 'EPA 1633 / EPA 533 / EPA 537.1 / SANTE' },
    ],
    safetyAr: [
      'تجنب استخدام أي قوارير أو أنابيب أو فلاتر تحتوي على PTFE أو التفلون عند تحضير عينات PFAS، واستبدالها بالبولي بروبيلين وغطاء البولي إيثيلين النقي.',
      'التحقق من نقاوة مصدر النيتروجين (>99.5%) وضغط غاز التصادم قبل بدء أي تسلسل MRM لمنع التغير في كفاءة التكسير الأيوني.',
    ],
    safetyEn: [
      'Never use PTFE/Teflon syringe filters, septa, or tubing during PFAS preparation—exclusively use certified virgin polypropylene vials and polyethylene septa.',
      'Verify UHP nitrogen collision gas and drying gas supply (>99.5% N₂, hydrocarbon-free) prior to MRM batch acquisition.',
    ],
  },
  generic_mercury_analyzer: {
    titleAr: 'محلل الزئبق النزر بالفلورة الذرية للبخار البارد (CVAFS EPA 1631)',
    titleEn: 'Ultra-Trace Cold-Vapor Atomic Fluorescence Mercury Analyzer (CVAFS)',
    standardAr: 'الامتثال القياسي وفق EPA Method 1631 Rev. E / EPA 245.7 / ISO 17852',
    standardEn: 'EPA Method 1631 Rev. E / EPA 245.7 / ISO 17852 (< 0.5 ng/L Hg)',
    summaryAr: 'أدق تقنية عالمية لرصد الزئبق الكلي بتراكيز أجزاء من التريليون (0.05 ng/L ppt) في مياه الشرب والبحار والأمطار عبر الاختزال البارد بـ SnCl₂، التلغيم الثنائي على الذهب (500 °C)، والفلورة عند 253.7 nm.',
    summaryEn: 'Dedicated sub-ppt (< 0.5 ng/L MDL) ultra-trace mercury analyzer pairing BrCl oxidative digestion and SnCl₂ cold-vapor generation with dual-stage 500 °C gold amalgamation traps and 90° 253.7 nm atomic fluorescence detection.',
    principlesAr: [
      'تُؤكسد مركبات الزئبق العضوية والمعدنية بالكامل بـ BrCl، ثم يُختزل Hg²⁺ إلى بخار زئبق عنصري حر Hg⁰ باستخدام كلوريد القصديروز SnCl₂ داخل فاصل غاز-سائل زجاجي.',
      'يجفف البخار عبر غشاء نافيون ويُركز على مصائد الرمل المطلي بالذهب الخالص، ثم يُحرر حرارياً عند 500 °C ليمر كسحابة نقية إلى خلية الفلورة.',
      'تُثير لمبة الزئبق الذرات عند 253.7 nm فتصدر فلورة رنانة يرصدها أنبوب PMT بزاوية 90° متجاوزاً تداخلات الهاليدات والماء.',
    ],
    principlesEn: [
      'Total mercury is oxidized via BrCl and reduced continuously to elemental vapor Hg⁰ by SnCl₂ inside a cleanroom borosilicate vortex Gas-Liquid Separator (GLS).',
      'Nafion-dried Hg⁰ vapor pre-concentrates onto dual sequential gold-coated sand amalgamation traps before rapid 500 °C thermal desorption.',
      'A 253.7 nm low-pressure Hg lamp excites free atoms inside an argon-purged quartz cell while a 90° solar-blind PMT reads ultra-clean atomic fluorescence.',
    ],
    specs: [
      { paramAr: 'حد الكشف الأدنى (MDL)', paramEn: 'Method Detection Limit', valAr: '0.05 ng/L (0.05 ppt) بتقنية Dual Gold Trap + CVAFS', valEn: '0.05 ng/L (0.05 ppt) with Dual Gold Trap' },
      { paramAr: 'الطول الموجي والبصريات', paramEn: 'Fluorescence Optics', valAr: '253.7 nm بزاوية عمودية 90° • كاشف Solar-Blind PMT', valEn: '253.7 nm Orthogonal 90° Solar-Blind PMT' },
      { paramAr: 'الاختزال والتجفيف', paramEn: 'Reduction & Drying', valAr: 'SnCl₂ 2% + فاصل GLS دوامي + مجفف نافيون بالأرغون UHP', valEn: 'SnCl₂ Cold Vapor • Vortex GLS • Nafion Dryer' },
      { paramAr: 'الامتثال البيئي العالمي', paramEn: 'Regulatory Standards', valAr: 'EPA 1631 Rev. E / EPA 245.7 / ISO 17852 / EU WFD', valEn: 'EPA 1631E / EPA 245.7 / ISO 17852' },
    ],
    safetyAr: [
      'استخدام قوارير الفلوروبوليمر أو الزجاج المنقى بالغلي الحامضي فقط (Acid-Washed Borosilicate/FEP) وتجديد فلتر الكربون المشبع بالذهب على العادم لمنع انبعاث بخار الزئبق.',
      'الالتزام التام بغاز الأرغون فائق النقاوة (UHP Argon 99.999%) كغاز حامل؛ إذ يسبب النيتروجين خمداً (Quenching) لإشارة الفلورة بنحو 80%.',
    ],
    safetyEn: [
      'Use strictly acid-cleaned FEP/borosilicate vessels for ppt blanks and replace the gold-carbon exhaust scrubber regularly to capture residual Hg⁰.',
      'Operate exclusively with UHP Argon carrier gas (never nitrogen—N₂ quenches 253.7 nm fluorescence by ~80%).',
    ],
  },
  generic_texture_analyzer: {
    titleAr: 'محلل القوام والخواص الريولوجية الغذائية (Texture Profile Analyzer — TPA / Bloom)',
    titleEn: 'Food & Gel Texture Profile Analyzer (TPA / Bloom Gel Strength)',
    standardAr: 'الامتثال القياسي وفق ISO 11036 / AACC 74-09 / GMIA Gelatin / ISO 9665',
    standardEn: 'ISO 11036 / AACC Method 74-09 / GMIA Bloom Standard',
    summaryAr: 'محطة اختبار ميكانيكي دقيقة لتحويل الصفات الحسية للقوام الغذائي (قساوة القشرة، طراوة الخبز، مضغية الجبن واللحوم، قوة هلام الجيلاتين Bloom g) إلى منحنيات قوة-زمن عالية الدقة.',
    summaryEn: 'Servo-driven ball-screw mechanical testing platform recording force-distance-time curves at up to 2,000 Hz for bakery crumb firmness, GMIA gelatin Bloom strength, meat shear, and double-bite TPA chewiness.',
    principlesAr: [
      'في اختبار TPA الثنائي يضغط المسبر العينة مرتين متتاليتين بنسبة تشوه مضبوطة (مثلاً 40%) لاستخراج الصلابة، التماسك (A2/A1)، المرونة الارتدادية، والمضغية.',
      'في اختبار البلّوم القياسي يخترق مكبس أسطواني 12.7 mm هلام جيلاتين بتركيز 6.67% مبرّد بدقة عند 10.0 °C لمسافة 4.0 mm لتسجيل القوة بالغرام.',
      'خلايا الحمل القابلة للتبديل (5–50 kg) تمنح تحسساً ميكانيكياً ±0.1 g مناسباً للرقائق المقرمشة والزبدة والأجبان.',
    ],
    principlesEn: [
      'Double-compression TPA cycles deform solid foods by 40% twice to compute Hardness, Cohesiveness (A2/A1), Springiness, and Chewiness.',
      'Standard GMIA Bloom drives a 12.7 mm cylinder plunger 4.0 mm into 6.67% gelatin conditioned strictly at 10.0 °C to certify Bloom grams.',
      'High-speed 2,000 Hz capture resolves crisp acoustic fracture peaks in biscuits, chips, and coated confections.',
    ],
    specs: [
      { paramAr: 'خلايا الحمل والدقة', paramEn: 'Load Cells', valAr: 'خلايا قابلة للتبديل 5 – 50 kg بتحسس ±0.1 g', valEn: '5–50 kg Interchangeable (±0.1 g)' },
      { paramAr: 'معدل الالتقاط', paramEn: 'Capture Speed', valAr: '2,000 نقطة/ثانية لحساب ذروات التقرمش بدقة', valEn: '2,000 pts/sec High-Speed Log' },
      { paramAr: 'سرعة الذراع العمودي', paramEn: 'Crosshead Speed', valAr: '0.01 – 40.0 mm/s بدقة إزاحة 0.001 mm', valEn: '0.01–40.0 mm/s (1 µm Step)' },
      { paramAr: 'المواصفات المرجعية', paramEn: 'Standards', valAr: 'ISO 11036 / AACC 74-09 / GMIA / ISO 9665', valEn: 'ISO 11036 / AACC 74-09 / GMIA' },
    ],
    safetyAr: [
      'ضبط حد التوقف الأقصى للقوة (Force Overload Stop) أقل من 90% من سعة خلية الحمل المركبة خاصة عند استخدام خلية 5 kg.',
      'إخراج دوارق الجيلاتين المبردة عند 10.0 °C واحدة تلو الأخرى وإتمام اختبار الاختراق خلال < 30 ثانية قبل تدفئة سطح الهلام.',
    ],
    safetyEn: [
      'Always set a firmware Overload Force Stop below 90% load-cell rating and execute Tare Probe Weight after swapping attachments.',
      'Condition Bloom jars strictly at 10.0 ± 0.1 °C and run the 4 mm penetration test within 30 s of water-bath removal.',
    ],
  },
  generic_rancimat_stability: {
    titleAr: 'محلل الثبات التأكسدي المتسارع للزيوت والدهون (8-Channel Rancimat OSI)',
    titleEn: 'Accelerated Oil & Fat Oxidative Stability Analyzer (Rancimat ISO 6886)',
    standardAr: 'الامتثال القياسي وفق AOCS Cd 12b-92 / ISO 6886 / EN 14112',
    standardEn: 'AOCS Cd 12b-92 / ISO 6886 / EN 14112',
    summaryAr: 'منظومة تسريع الأكسدة ثمانية القنوات لقياس زمن الحث التأكسدي (Induction Period) للزيوت النباتية والسمن والشوكولاتة والمكسرات وتقدير العمر التخزيني عبر نموذج Q10.',
    summaryEn: '8-channel dual-temperature accelerated oxidation stability analyzer (Metrohm Rancimat class) measuring volatile organic acid conductivity inflection in ultrapure DI water per AOCS Cd 12b-92 and ISO 6886.',
    principlesAr: [
      'تُسخن العينة الزيتية (3.0 g) عند 100–130 °C مع تمرير تيار هواء جاف منقى (10–20 L/h) لإنتاج أحماض عضوية طيارة بعد استنفاد مضادات الأكسدة.',
      'تُمتص الأبخرة الحمضية (أساسها حمض الفورميك) في وعاء ماء فائق النقاء فتسجل أقطاب البلاتين قفزة حادة في الناقلية الكهربائية µS/cm.',
      'تحدد خوارزمية المشتق الثاني (d²κ/dt²) زمن الحث IP بالساعات تلقائياً لتقييم عامل الحماية Antioxidant PF.',
    ],
    principlesEn: [
      'Heated 3.0 g oil/fat aliquots (100–130 °C) react under constant hydrocarbon-free air purge (10–20 L/h) until lipid antioxidants exhaust.',
      'Volatile oxidation carboxylic acids purge into Type I ultrapure DI water, causing a steep conductivity inflection across Pt electrodes.',
      'Maximum second derivative (d²κ/dt²) automates Induction Period (IP) assignment and Q10 ambient shelf-life extrapolation.',
    ],
    specs: [
      { paramAr: 'سعة القنوات', paramEn: 'Channels', valAr: '8 قنوات (كتلتان حراريتان مستقلتان 4 + 4)', valEn: '8 Channels (Dual Temp Blocks)' },
      { paramAr: 'نطاق الحرارة والهواء', paramEn: 'Temp & Air', valAr: '50 – 220 °C (±0.1 °C) • تدفق 10–20 L/h', valEn: '50–220 °C | 10–20 L/h Clean Air' },
      { paramAr: 'خلية الناقلية', paramEn: 'Conductivity Cell', valAr: '0 – 400 µS/cm مع ماء فائق النقاء (< 1 µS/cm)', valEn: '0–400 µS/cm Pt Electrodes' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'AOCS Cd 12b-92 / ISO 6886 / EN 14112', valEn: 'AOCS Cd 12b-92 / ISO 6886' },
    ],
    safetyAr: [
      'استخدام أنابيب تفاعل نظيفة تماماً أو أحادية الاستخدام؛ لأن آثار الدهون المؤكسدة السابقة تسبب تحفيزاً متسلسلاً وتقصيراً كاذباً لزمن الحث.',
      'تجديد تعبئة المنخل الجزيئي والكربون النشط لمصفاة الهواء، واستخدام ماء منقى Type I (< 0.5 µS/cm) في خلايا القياس.',
    ],
    safetyEn: [
      'Use disposable or solvent-baked clean reaction tubes to eliminate trace hydroperoxide seeding from prior oxidized samples.',
      'Inspect silicone cap seals against airflow leaks and verify ultrapure water measuring blanks sit below 0.5 µS/cm.',
    ],
  },
  generic_fiber_analyzer: {
    titleAr: 'محلل الألياف الخام والغذائية الآلي سداسي الأعمدة (Crude & Detergent Fiber)',
    titleEn: 'Automated Weende & Van Soest Crude Fiber Extractor (AOAC 978.10)',
    standardAr: 'الامتثال القياسي وفق AOAC 978.10 / ISO 5498 / ISO 16472 (NDF) / ISO 13906',
    standardEn: 'AOAC 978.10 / ISO 5498 / ISO 16472 / ISO 13906',
    summaryAr: 'منظومة هضم وترشيح مغلقة بـ 6 مواقع تتيح الغليان المتعاقب بالحمض والقلوي والمنظفات المخبرية داخل بوتقات P2 دون نقل العينة، لتحديد الألياف الخام و NDF و ADF و ADL بدقة وزنية.',
    summaryEn: 'Closed 6-column boiling hydrolysis and vacuum filtration extractor automating acid/alkali digestion, NDF/ADF detergent runs, and backflush washing directly inside P2 fritted crucibles per AOAC 978.10.',
    principlesAr: [
      'تُغلى العينات المطحونة منزوعة الدهن بحمض الكبريتيك 1.25% ثم هيدروكسيد البوتاسيوم/الصوديوم 1.25% لإذابة النشا والبروتين والسكريات.',
      'يسحب جهاز التفريغ الكواشف المستهلكة مع نبضات هوائية عكسية (Air Backflush) لمنع انسداد المسام الزجاجية P2.',
      'تُجفف البوتقات عند 130 °C (الوزن W1) ثم تُحرَق في فرن الرماد 550 °C (الوزن W2) لعزل نسبة الألياف العضوية بدقة تامة.',
    ],
    principlesEn: [
      'Defatted flour/grain samples undergo sequential boiling 1.25% H₂SO₄ and 1.25% alkali hydrolysis inside heated borosilicate glass columns.',
      'Manifold vacuum filtration and pneumatic compressed-air backflush prevent starchy or proteinaceous cake clogging on P2 sintered glass.',
      'Crucibles dry at 130 °C (W1) and ash in a 550 °C muffle furnace (W2) so silica and minerals are subtracted cleanly.',
    ],
    specs: [
      { paramAr: 'الدفعة والبوتقات', paramEn: 'Batch / Crucibles', valAr: '6 أعمدة تسخين متزامنة مع بوتقات مسامية P2', valEn: '6 Simultaneous P2 Crucibles' },
      { paramAr: 'ضخ الكواشف المغلق', paramEn: 'Reagent Handling', valAr: 'تسخين وضخ آلي للأحماض والقلويات والماء المقطر', valEn: 'Closed Hot Acid/Alkali Dosing' },
      { paramAr: 'التحكم بالرغوة والانسداد', paramEn: 'Clog Protection', valAr: 'نبض هوائي عكسي Air Backflush + خفض قدرة الغليان', valEn: 'Pneumatic Air-Pulse Backflush' },
      { paramAr: 'المواصفات الدستورية', paramEn: 'Standards', valAr: 'AOAC 978.10 / ISO 5498 / ISO 16472 (NDF)', valEn: 'AOAC 978.10 / ISO 5498 / NDF' },
    ],
    safetyAr: [
      'إزالة الدهون مسبقاً بالهكسان أو البتروليوم إيثر لأي عينة دهنها > 10% مع إضافة 3 قطرات 1-Octanol لتجنب فوران الرغوة الصابونية.',
      'تشغيل منظومة استخلاص الألياف مع مراعاة الحماية الكيميائية عند تعبئة أحماض H₂SO₄ الساخنة وإتمام الترميد النهائي في فرن 550 °C.',
    ],
    safetyEn: [
      'Always pre-defat samples exceeding 10% lipid content with petroleum ether and dose 2–3 drops 1-octanol antifoam prior to boiling alkali step.',
      'Verify P2 glass crucibles are calcined clean at 550 °C and cooled inside a desiccator prior to tare weighing.',
    ],
  },
  generic_nir_food_analyzer: {
    titleAr: 'مطياف الأشعة تحت الحمراء القريبة بتحويل فورييه للأغذية (FT-NIR ISO 12099)',
    titleEn: 'FT-NIR Rapid Food, Grain & Dairy Composition Spectrometer (ISO 12099)',
    standardAr: 'الامتثال القياسي وفق ISO 12099 / ISO 21543 (الألبان) / AOAC 2007.04 / AACC 39-00',
    standardEn: 'ISO 12099 / ISO 21543 / AOAC 2007.04 / AACC 39-00',
    summaryAr: 'محلل طيفي غير متلف يقيس خلال 30 ثانية بدون مذيبات محتوى البروتين والدهن والرطوبة والرماد والنشا واللاكتوز في الحبوب والألبان واللحوم والزيوت عبر معايرة PLS.',
    summaryEn: 'Non-destructive Fourier-Transform NIR analyzer (800–2,500 nm) quantifying 6–8 food parameters in 30 seconds across grains, flours, dairy powders, oils, and sauces without solvents.',
    principlesAr: [
      'تسقط الأشعة تحت الحمراء القريبة (12,500–4,000 cm⁻¹) عبر صينية الكوارتز الدوارة لتثير توافقيات الروابط (O–H ماء، N–H بروتين، C–H دهن/نشا).',
      'يرسم مقياس تداخل مايكلسون طيف الانعكاس المنتشر أو الانعكاس النافذ بالختم الذهبي مع متوسط > 50 cm² لتلافي عدم تجانس الحبة الواحدة.',
      'تحول نماذج PLS الطيف لحظياً إلى نسب مئوية مع حساب مسافة ماهالانوبيس (GH < 3.0) لكشف العينات الشاذة.',
    ],
    principlesEn: [
      'Gold-cube interferometer scans 12,500–4,000 cm⁻¹ across a rotating 90 mm quartz sample cup, capturing O-H, N-H, and C-H overtones.',
      'Covers wide > 50 cm² sample footprints for solids/grains, plus a 0.5 mm gold-stamp transflectance accessory for milk, oils, and juices.',
      'Multivariate Partial Least Squares (PLS) predicts 8 nutritional parameters in 30 s while auditing Mahalanobis H < 3.0 outlier safety.',
    ],
    specs: [
      { paramAr: 'النطاق والدقة الطيفية', paramEn: 'Spectral Specs', valAr: '12,500 – 4,000 cm⁻¹ (±0.04 cm⁻¹ ثبات موجي)', valEn: '800–2,500 nm (±0.04 cm⁻¹ Lock)' },
      { paramAr: 'صينية المسح والسوائل', paramEn: 'Sample Optics', valAr: 'كأس كوارتز دوار 90 mm + ختم ذهبي للسوائل', valEn: '90 mm Rotating Cup + Gold Stamp' },
      { paramAr: 'المخرجات وزمن القياس', paramEn: 'Throughput', valAr: '6–8 مكونات في 30 ثانية (صفر مذيبات أو هضم)', valEn: '8 Analytes / 30 s (Zero Solvents)' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'ISO 12099 / ISO 21543 / AOAC 2007.04', valEn: 'ISO 12099 / ISO 21543 / AOAC' },
    ],
    safetyAr: [
      'تنظيف نافذة الكوارتز والختم الذهبي بالإيزوبروبانول بعد العينات الدهنية، وتمرير اختبار المعايرة الداخلي بالبوليستيرين يومياً.',
      'تبريد عينات الحبوب والدقيق الساخنة إلى حرارة الغرفة (20–25 °C) قبل القياس لتلافي انزلاق ذروة الرطوبة O–H الحرارية.',
    ],
    safetyEn: [
      'Clean the sapphire optical window and quartz cups with IPA after oil-rich samples and pass the daily internal polystyrene standard check.',
      'Equilibrate warm grain or spray-dried milk samples to 20–25 °C to prevent O-H hydrogen-bond thermal shifts.',
    ],
  },
  generic_headspace_gas_analyzer: {
    titleAr: 'محلل غازات الفراغ الرأسي في التغليف المعدل (MAP Headspace O₂/CO₂ Analyzer)',
    titleEn: 'MAP Packaging Headspace O₂/CO₂ Gas Analyzer (ASTM F2714 / ISO 14422)',
    standardAr: 'الامتثال القياسي وفق ASTM F2714 / ISO 14422 / DIN 55508 / EU 1935/2004',
    standardEn: 'ASTM F2714 / ISO 14422 / DIN 55508',
    summaryAr: 'جهاز فحص سريع لغازات التعبئة داخل الأكياس والصواني الغذائية المغلفة بالغاز المعدل MAP لقياس الأوكسجين المتبقي حتى 0.001% و %CO₂ و %N₂ عبر إبرة فولاذية وحجم سحب 1.5 mL.',
    summaryEn: 'Benchtop zirconia + dual-beam NDIR MAP gas analyzer checking residual %O₂ (down to 0.001%), antimicrobial %CO₂, and protective %N₂ balance through a septum-pierced needle requiring only 1.5–3 mL headspace gas.',
    principlesAr: [
      'يُثبّت حاجز فومي مطاطي على الغلاف وتخترقه إبرة ذات ثقب جانبي لسحب 1.5–3.0 mL فقط من الغاز عبر فلتر 0.45 µm كاره للماء ومصيدة رطوبة.',
      'تقيس خلية السيراميك الزيركونيا الساخنة (650 °C) نسبة الأوكسجين الحر حتى جزء بالألف % في أقل من 4 ثوانٍ.',
      'تقيس حجرة الأشعة تحت الحمراء غير المشتتة (NDIR 4.26 µm) تركيز %CO₂ ويُستنتج الباقي كنسبة نيتروجين واقٍ (%N₂).',
    ],
    principlesEn: [
      'A micro-diaphragm pump pulls 1.5–3.0 mL gas through a non-coring side-port needle and hydrophobic 0.45 µm PTFE filter guard.',
      'A 650 °C yttria-stabilized zirconia Nernst cell resolves residual O₂ from 0.001% to 100% in under 4 seconds.',
      'Dual-beam 4.26 µm NDIR optics quantify 0–100% CO₂ without moisture cross-sensitivity while reporting N₂ balance.',
    ],
    specs: [
      { paramAr: 'أدنى حجم عينة غاز', paramEn: 'Min Gas Volume', valAr: '1.5 – 3.0 mL فقط للأكياس والعبوات الصغيرة', valEn: '1.5–3.0 mL Micro-Aspiration' },
      { paramAr: 'خلية الأوكسجين O₂', paramEn: 'O2 Zirconia Cell', valAr: 'زيركونيا 0.001% – 100% O₂ (< 4 ثوانٍ)', valEn: 'Zirconia 0.001–100% O₂ (< 4 s)' },
      { paramAr: 'حساس CO₂ البصري', paramEn: 'CO2 NDIR Cell', valAr: 'NDIR ثنائي الشعاع 0 – 100% CO₂ + %N₂', valEn: 'Dual-Beam NDIR 0–100% CO₂' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'ASTM F2714 / ISO 14422 / DIN 55508', valEn: 'ASTM F2714 / ISO 14422' },
    ],
    safetyAr: [
      'لصق الحاجز المطاطي في أعلى قمة منتفخة بالغاز بعيداً عن السوائل والصلصات، وتبديل فلتر PTFE 0.45 µm فوراً إذا تبلل.',
      'إتمام تسخين خلية الزيركونيا 10 دقائق ثم التحقق من هواء الغرفة المرجعي (20.9% O₂) قبل تحرير شحنات خطوط التعبئة.',
    ],
    safetyEn: [
      'Affix closed-cell foam septa over clean uncreased gas pockets clear of liquid brine, and swap the 0.45 µm hydrophobic PTFE filter immediately if wetted.',
      'Allow full zirconia thermal stabilization and run clean-air 20.9% O₂ verification at shift start.',
    ],
  },
  generic_ngs_sequencer: {
    titleAr: 'جهاز التسلسل الجيني من الجيل التالي (NGS Sequencing-by-Synthesis)',
    titleEn: 'Benchtop Next-Generation Sequencing System (NGS / SBS)',
    standardAr: 'الامتثال القياسي وفق ISO 15189 / CAP NGS / ACMG / CLSI MM09',
    standardEn: 'ISO 15189 / CAP NGS Checklist / CLSI MM09',
    summaryAr: 'منصة تسلسل جيني عالية الإنتاجية بالتضخيم الجسري وتقنية Sequencing-by-Synthesis داخل جناح Post-PCR (−15 Pa) لإنتاج ملايين القراءات المزدوجة بجودة Phred Q30 > 85%.',
    summaryEn: 'Benchtop patterned flow-cell NGS platform running clonal bridge amplification and reversible-terminator SBS dual-laser imaging to generate 1–120 GB paired-end FASTQ data at >85% Q30.',
    principlesAr: [
      'ترتبط شظايا المكتبة الموسومة بمضاهئات الـ Adapters على سطح شريحة التدفق النانوية وتتضاعف حرارياً لتشكيل عناقيد نسيلية متطابقة.',
      'تُضاف نيوكليوتيدات موقوفة الطرف عكسياً بواسم فلوري وتُصوّر بكاميرا CMOS مزدوجة الليزر دورة تلو الأخرى حتى 2×150 أو 2×300 قاعدة.',
      'يُحقن شاهد PhiX القياسي بنسبة 1–5% لمراقبة جودة الفرز الضوئي Phasing ومعدل الخطأ الفعلي أثناء التشغيل.',
    ],
    principlesEn: [
      'Denatured adapter-ligated DNA libraries hybridize onto patterned nanowell glass flow cells and undergo isothermal bridge amplification.',
      'Reversible 3′-blocked fluorescent terminators incorporate one nucleotide per cycle while dual-wavelength lasers scan cluster tiles.',
      'Embedded FPGA Real-Time Analysis (RTA) computes Cluster Density, %PF, PhiX error rate, and Q30 base calls into demultiplexed FASTQ.',
    ],
    specs: [
      { paramAr: 'دقة الجودة القاعدية', paramEn: 'Phred Q30 Score', valAr: '> 85% – 92% Bases ≥ Q30 (Error < 0.1%)', valEn: '> 85–92% ≥ Q30' },
      { paramAr: 'أطوال القراءة وإنتاجية الشريحة', paramEn: 'Output & Read Length', valAr: '1.2 – 120 GB (2×75 / 2×150 / 2×300 bp)', valEn: '1.2–120 GB Paired-End' },
      { paramAr: 'ضغط المختبر المطلوب', paramEn: 'Lab Zoning', valAr: 'جناح Post-PCR سالب الضغط (−15 Pa)', valEn: 'Post-PCR (−15 Pa)' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'ISO 15189 / CAP NGS / ACMG / CLSI MM09', valEn: 'ISO 15189 / CAP NGS' },
    ],
    safetyAr: [
      'معايرة المكتبة بالـ Qubit dsDNA والـ TapeStation بدقة تامة قبل التحميل لتجنب الإفراط بالعناقيد (Overclustering) أو انخفاض الكثافة.',
      'إجراء غسيل الصيانة بالهيبوكلوريت والماء فائق النقاء بعد كل دورة وفق جدول الصيانة لمنع التلوث العابر للمكتبات السريرية.',
    ],
    safetyEn: [
      'Normalize library molarity via fluorometric dsDNA quantification and sizing before denaturation to prevent overclustering.',
      'Execute post-run sodium hypochlorite / nuclease-free water maintenance washes to eliminate cross-run carryover.',
    ],
  },
  generic_nanodrop_fluorometer: {
    titleAr: 'مقياس الطيف الميكروي والنقاوة الوراثية (NanoDrop & Qubit Fluorometer)',
    titleEn: 'Microvolume UV-Vis Spectrophotometer & Qubit dsDNA Fluorometer',
    standardAr: 'الامتثال القياسي وفق ISO 15189 / MIQE / CLSI MM03 (Pre-PCR +15 Pa)',
    standardEn: 'ISO 15189 / MIQE Guidelines / CLSI MM03',
    summaryAr: 'محطة فحص نوعية وكمية للأحماض النووية قبل الـ PCR باستخدام قطرة 1–2 ميكرولتر فقط عبر التوتر السطحي لحساب A260/A280 و A260/A230 بجانب القياس الفلوري الانتقائي للـ dsDNA.',
    summaryEn: 'Pre-PCR nucleic acid QC combining 1–2 µL surface-tension UV-Vis purity assessment (A260/A280, A260/A230) with intercalating-dye Qubit fluorometry specific to intact double-stranded DNA.',
    principlesAr: [
      'تحصر العدسات المصقولة قطرة 1.5 µL بالتوتر السطحي مع تغيير المسار الضوئي آلياً (0.03–1.0 mm) لقياس تراكيز حتى 27,500 ng/µL.',
      'تقيس النسبة A260/A280 (~1.85 للـ DNA و ~2.0 للـ RNA) بقايا البروتينات بينما تكشف A260/A230 بقايا الغوانيدين والفينول.',
      'يقيس بئر الفلورة Qubit بالضوء الأزرق 470 nm الـ dsDNA المزدوج حصراً لإعداد مكتبات NGS بدقة عالية.',
    ],
    principlesEn: [
      'Hydrophobic quartz pedestals stretch a 1–2 µL droplet across 0.03–1.0 mm auto-ranging pathlengths requiring zero cuvettes.',
      'Full 190–850 nm Xenon/CCD spectral scans isolate nucleic acid absorption from 280 nm protein and 230/270 nm guanidine/phenol peaks.',
      'Blue 470 nm Qubit fluorometry binds intact dsDNA selectively without interference from free RNA or degraded oligonucleotides.',
    ],
    specs: [
      { paramAr: 'حجم العينة المطلوب', paramEn: 'Sample Volume', valAr: '1.0 – 2.0 µL مباشرة دون كيوفيت', valEn: '1.0–2.0 µL Direct Drop' },
      { paramAr: 'مدى التركيز UV-Vis', paramEn: 'UV Dynamic Span', valAr: '2.0 – 27,500 ng/µL dsDNA', valEn: '2.0–27,500 ng/µL' },
      { paramAr: 'المعايير المرجعية للنقاوة', paramEn: 'Purity Benchmarks', valAr: 'A260/A280 ≈ 1.85 | A260/A230 ≥ 2.0', valEn: 'A260/280 ~1.85 | /230 ≥2.0' },
      { paramAr: 'ضغط المختبر المطلوب', paramEn: 'Lab Zoning', valAr: 'جناح Pre-PCR النظيف (+15 Pa)', valEn: 'Pre-PCR (+15 Pa)' },
    ],
    safetyAr: [
      'تنظيف سندان الكوارتز بقطنة مبللة بماء خالٍ من النوكلياز ومسحه جيداً قبل وضع محلول التصفير Blank المطابق لمحلول الإنعاش.',
      'إعادة تنقية العينات ذات A260/A230 < 1.5 لأن بقايا الغوانيدين تثبط إنزيمات البوليميراز في تفاعلات qPCR و NGS.',
    ],
    safetyEn: [
      'Blank with the exact elution buffer used during extraction and wipe both quartz anvils clean between every droplet.',
      'Repurify samples showing A260/A230 < 1.5 to prevent guanidinium/ethanol inhibition of downstream polymerases.',
    ],
  },
  generic_sanger_sequencer: {
    titleAr: 'محلل التسلسل الجيني بالشعيرات الكهربائية (Multi-Capillary Sanger Analyzer)',
    titleEn: '8-Capillary Sanger Genetic Analyzer & Fragment Sizing System',
    standardAr: 'الامتثال القياسي وفق ISO 15189 / CLSI MM09 / SWGDAM STR',
    standardEn: 'ISO 15189 / CLSI MM09 / SWGDAM',
    summaryAr: 'المعيار المرجعي (Gold Standard) لتأكيد الطفرات الفردية المكتشفة بالـ NGS وفحص البصمة الوراثية STR واختبارات الصبغيات QF-PCR عبر 8 شعيرات سيليكا وجهد 15 kV.',
    summaryEn: '8-capillary POP-7 polymer electrophoresis genetic analyzer delivering single-base (±1 bp) resolution up to 950 bp QV20 via 505 nm 5-dye Laser-Induced Fluorescence (LIF).',
    principlesAr: [
      'تحقن المحقنة بوليمر POP-7 اللزج داخل 8 شعيرات كوارتزية مسخنة عند 60 °C لفرد التفافات الحمض النووي ومنع التجمع.',
      'تُحقن نواتج تفاعل BigDye كهربائياً وتُفصل تحت جهد 15 kV تبعاً لطول القطعة بدقة قاعدة نيتروجينية واحدة.',
      'يمسح ليزر 505 nm الأصباغ الخمسة عند نافذة الكشف لإخراج مخطط Electropherogram وتحديد الطفرات المتخالفة اللواقح.',
    ],
    principlesEn: [
      'High-pressure syringe pump purges and fills 50 cm fused-silica capillaries with fresh POP-7 polymer held inside a 60 °C oven.',
      'Electrokinetic injection at 1.6 kV loads cleaned amplicons in Hi-Di formamide, separating fragments under 8.5–15 kV voltage.',
      '505 nm diode laser excites 5 fluorescent dyes simultaneously across an optical cell projecting onto a cooled CCD matrix.',
    ],
    specs: [
      { paramAr: 'مصفوفة الشعيرات', paramEn: 'Capillary Array', valAr: '8 شعيرات سيليكا 50 cm داخل فرن 60 °C', valEn: '8 Capillaries (50 cm)' },
      { paramAr: 'طول القراءة الموثوق', paramEn: 'Read Length (QV20)', valAr: 'حتى 950 زوج قواعد بدقة ±1 bp', valEn: 'Up to 950 bp (±1 bp)' },
      { paramAr: 'الكاشف والليزر', paramEn: 'LIF Optics', valAr: 'ليزر 505 nm مع مطياف 5 أصباغ + LIZ', valEn: '505 nm Laser 5-Dye CCD' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'ISO 15189 / CLSI MM09 / SWGDAM STR', valEn: 'ISO 15189 / CLSI MM09' },
    ],
    safetyAr: [
      'تنقية نواتج BigDye جيداً من الأملاح والأصباغ الحرة قبل التعليق في فورماميد Hi-Di لأن الأملاح المنافسة تضعف الحقن الكهربائي.',
      'فحص تاريخ انتهاء بوليمر POP-7 ومستوى محلول الترحيل المنظم في الحوضين قبل إطلاق الصفائح السريرية.',
    ],
    safetyEn: [
      'Desalt BigDye sequencing products completely prior to Hi-Di formamide resuspension to prevent competitive chloride suppression.',
      'Monitor POP-7 polymer on-board stability and 1x running buffer levels before launching automated 96-well runs.',
    ],
  },
  generic_urinalysis_analyzer: {
    titleAr: 'محلل البول الآلي بالتدفق الخلوي والمجهرية الرقمية (Automated Urinalysis)',
    titleEn: 'Automated Flow-Cytometry & 40x Digital Microscopy Urinalysis Workstation',
    standardAr: 'الامتثال القياسي وفق CLSI GP16-A3 / ISO 15189 / ECLM',
    standardEn: 'CLSI GP16-A3 / ISO 15189 / ECLM Guidelines',
    summaryAr: 'محطة متكاملة تقرأ كيمياء البول (12 اختباراً + الثقل النوعي بالانكسار) بالتوازي مع تصوير مجهري رقمي عالي السرعة للراسب البولي دون طرد مركزي يدوي.',
    summaryEn: 'Walk-away clinical urinalysis platform uniting dual-wavelength dry chemistry strip photometry + refractive SG with planar sheath-flow 40x digital sediment microscopy at up to 100 samples/hour.',
    principlesAr: [
      'يمزج المسبار العينة بلطف قبل التنقيط المنفصل على مربعات الشريط الكيميائي الـ 12 لمنع تداخل الكواشف بين المربعات.',
      'يمر جزء من البول داخل خلية تدفق صفائحية محاطة بسائل التغليف لتثبيت الخلايا في مستوى بؤري واحد أمام عدسة 40x.',
      'يفرز النظام صور الكريات الحمراء المشوهة والبيضاء والأسطوانات والبلورات مع مطابقة تلقائية بين الكيمياء والراسب.',
    ],
    principlesEn: [
      'Discrete micro-drop spotting onto 12-pad reagent strips eliminates acid carryover bleed while measuring color, clarity, and refractive SG.',
      'Hydrodynamic planar sheath focusing aligns uncentrifuged urinary cells along a single 40x optical focal plane for strobe-LED CMOS capture.',
      'Cross-validation checks Leukocyte Esterase against WBC counts and chemical Blood against intact vs lysed erythrocytes.',
    ],
    specs: [
      { paramAr: 'معدل الإنتاجية', paramEn: 'Throughput', valAr: '80 – 100 فحص كامل (كيمياء + راسب)/ساعة', valEn: '80–100 Complete Tests/h' },
      { paramAr: 'تكبير عدسة المجهر', paramEn: 'Microscopy Optics', valAr: 'عدسة 40x عالية السرعة + صور مؤرشفة', valEn: '40x Strobe CMOS Archive' },
      { paramAr: 'فحوصات الشريط والـ SG', paramEn: 'Strip & Physics', valAr: '12 اختباراً كيميائياً + مقياس انكسار SG', valEn: '12-Pad LED + Prism SG' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'CLSI GP16-A3 / ISO 15189', valEn: 'CLSI GP16-A3 / ISO 15189' },
    ],
    safetyAr: [
      'حفظ خراطيش أشرطة الكيمياء الجافة مغلقة دائماً مع كيس السيليكا جل لتفادي تفاعل الرطوبة الكاذب.',
      'تحليل عينات البول خلال ساعتين من الجمع لمنع تحلل الأسطوانات وتكاثر البكتيريا المخبرية.',
    ],
    safetyEn: [
      'Keep dry-strip feeder cassettes desiccant-sealed and validate with bi-level negative/positive urine QC daily.',
      'Process native urine within 2 hours of voiding (or refrigerate) to avoid cast dissolution and bacterial overgrowth.',
    ],
  },
  generic_blood_bank_analyzer: {
    titleAr: 'محلل مصرف الدم والمناعة الدموية ببطاقات الجل (Blood Bank Gel-Card)',
    titleEn: 'Automated Blood Bank Immunohematology Gel-Card Analyzer (CAT)',
    standardAr: 'الامتثال القياسي وفق AABB Standards / ISO 15189 / FDA 21 CFR 606',
    standardEn: 'AABB Standards / ISO 15189 / CAP Transfusion',
    summaryAr: 'محطة روبوتية مؤتمتة لفحص الزمر الدموية ABO/RhD ومسح الأضداد الحرجة (IAT/DAT) والتصالب الدوائي بتقنية التراص العمودي ببطاقات الديكستران جل.',
    summaryEn: 'Walk-away robotic immunohematology system automating Column Agglutination Technology (CAT) gel-card piercing, 37.0 °C Coombs incubation, calibrated dual-speed centrifugation, and dual-side CCD grading.',
    principlesAr: [
      'يثقب الروبوت أغطية القصدير لبطاقات الجل ويوزع معلق الكريات (0.8%) وبلازما المريض برؤوس حقن وحيدة الاستخدام.',
      'تُحضن بطاقات كومبس غير المباشر IAT عند 37.0 °C لمدة 15 دقيقة ثم تُثفل بقوة معايرة (85–110 ×g).',
      'تبقى الكريات المتراصة أعلى عمود الديكستران جل (3+/4+) بينما تمر الكريات الحرة للقاع (0)، وتُصور من الوجهين للتوثيق.',
    ],
    principlesEn: [
      'XYZ pipettor with disposable conductive filter tips pierces foil seals and dispenses RBC suspensions and plasma cleanly.',
      'AHG Coombs/crossmatch cards incubate at 37.0 °C and spin in an integrated dual-stage centrifuge at calibrated 85–110 ×g RCF.',
      'Dual-side RGB telecentric cameras grade microtube columns (0 to 4+, Mixed Field) and enforce mandatory ABO forward/reverse match.',
    ],
    specs: [
      { paramAr: 'تقنية التراص المعتمدة', paramEn: 'Immunohematology Tech', valAr: 'بطاقات الديكستران جل CAT (0 إلى 4+ / MF)', valEn: 'Dextran-Gel Column (CAT)' },
      { paramAr: 'حاضنة كومبس والمثفلة', paramEn: 'Incubation & Spin', valAr: 'حاضنة 37.0 °C + مثفلة 85–110 ×g مدمجة', valEn: '37.0 °C + 85–110 ×g Rotor' },
      { paramAr: 'سعة البطاقات والإنتاجية', paramEn: 'Capacity & Speed', valAr: 'حتى 250 بطاقة | 55–80 بطاقة/ساعة', valEn: 'Up to 250 Cards | 80/h' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'AABB / ISO 15189 / 21 CFR 606', valEn: 'AABB / ISO 15189' },
    ],
    safetyAr: [
      'منع إدخال عينات متجلطة أو شديدة الانحلال الدموي والتحقق من عدم وجود فقاعات أو تشقق في عمود الجل بالبطاقة.',
      'لا يجوز إطلاق أي وحدة دم ما لم يتطابق الفحص الأمامي للكريات مع الفحص العكسي للبلازما وتُراجع البطاقات ثنائية الجانب.',
    ],
    safetyEn: [
      'Inspect gel cards before loading to discard cracked microtubes or dried gel; spin specimen EDTA tubes cleanly to eliminate micro-clots.',
      'Enforce mandatory forward-vs-reverse ABO concordance and daily Antibody Screen QC prior to blood release.',
    ],
  },
  generic_franz_diffusion_tester: {
    titleAr: 'جهاز خلايا فرانز الآلي لتحرر المستحضرات الموضعية والنفاذية (IVRT / IVPT)',
    titleEn: 'Automated 6-Cell Franz Vertical Diffusion & Semisolid Release System (USP <1724>)',
    standardAr: 'الامتثال القياسي وفق USP <1724> / FDA SUPAC-SS / OECD TG 428',
    standardEn: 'USP <1724> / FDA SUPAC-SS / OECD TG 428',
    summaryAr: 'محطة أوتوماتيكية سداسية الخلايا لاختبارات التحرر الموضعي (IVRT) والنفاذية الجلدية (IVPT) للكريمات والمراهم واللصاقات الدوائية مع سحب وحقن عينات HPLC آلي دون فقاعات.',
    summaryEn: 'Compendial 6-cell jacketed vertical diffusion workstation operating at 32.0 ± 0.5 °C (skin) or 37.0 °C (mucosal) with robotic syringe aliquot withdrawal to HPLC vials and simultaneous bubble-free media replenishment.',
    principlesAr: [
      'تثبت الخلايا الزجاجية الست مزدوجة الجدار غشاء الانتشار (0.45 µm اصطناعي أو جلدي) بمساحة 1.77 cm² بين حجرة المانح العلوية وحجرة المستقبل المحركة عند 600 rpm.',
      'يحافظ مدوّر الحرارة المغلق على درجة حرارة الغشاء عند 32.0 ± 0.2 °C لمنع تغير معامل الانتشار الدوائي.',
      'يحسب تحليل الانحدار الخطي لكمية الدواء المتحررة Q مقابل الجذر التربيعي للزمن √t معدل التدفق (Higuchi Flux) للتحقق من تكافؤ التشغيلات.',
    ],
    principlesEn: [
      'Six ground-flange borosilicate cells clamp hydrated 0.45 µm synthetic or biological membranes (1.77 cm² orifice) over magnetically stirred receptor media.',
      'Closed-loop circulating heater stabilizes membrane temperature at 32.0 ± 0.2 °C while degassed buffer prevents micro-bubble occlusion.',
      'Automated 6-channel syringe draws timed aliquots with cumulative dilution mass correction to establish Higuchi √t flux (R² ≥ 0.97).',
    ],
    specs: [
      { paramAr: 'الخلايا ومساحة الانتشار', paramEn: 'Cells & Orifice', valAr: '6 خلايا زجاجية بفتحة 1.77 cm²', valEn: '6 Jacketed Cells (1.77 cm²)' },
      { paramAr: 'استقرار الحرارة', paramEn: 'Thermal Control', valAr: '32.0 / 37.0 °C ± 0.2 °C', valEn: '32.0 / 37.0 °C ± 0.2 °C' },
      { paramAr: 'التحريك والحقن الآلي', paramEn: 'Stir & Autosampler', valAr: '600 rpm + صينية 60 قارورة HPLC', valEn: '600 rpm + 60-Vial Collector' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'USP <1724> / FDA SUPAC-SS', valEn: 'USP <1724> / SUPAC-SS' },
    ],
    safetyAr: [
      'نزع الغازات من وسط الاستقبال بالتفريغ والموجات الصوتية قبل التشغيل لأن أي فقاعة تحت الغشاء تبطل مساحة الانتشار.',
      'معايرة درجة الحرارة داخل حجرة المستقبل بمسبار مرجعي قبل تطبيق الكريم أو اللصاقة.',
    ],
    safetyEn: [
      'Thoroughly degas receptor media by vacuum sonication; trapped air bubbles underneath the membrane invalidate active diffusion area.',
      'Ensure receptor volume replacement lines are purged free of dead volume so cumulative drug mass Qt remains accurate.',
    ],
  },
  generic_dsc_thermal_analyzer: {
    titleAr: 'جهاز المسح الحراري التفاضلي (Modulated DSC Thermal Analyzer)',
    titleEn: 'Differential Scanning Calorimeter (Modulated DSC Thermal Analyzer)',
    standardAr: 'الامتثال القياسي وفق USP <891> / EP 2.2.34 / ASTM D3418 / ISO 11357',
    standardEn: 'USP <891> / EP 2.2.34 / ASTM D3418 / ISO 11357',
    summaryAr: 'مسعّر حراري تفاضلي فائق الدقة يقيس تدفق الحرارة بالميكروواط بين كبسولة العينة والمرجع لتحديد الأشكال البلورية (Polymorphs)، درجة التزجج Tg، إنثالبي الانصهار وتبلور البوليمرات.',
    summaryEn: 'Heat-flux constantan-sensor DSC with 50-pan robotic autosampler and RCS -90 °C mechanical chiller resolving API polymorphism, glass transition (Tg), melting enthalpy (ΔHm), compatibility, and polymer % crystallinity.',
    principlesAr: [
      'يقيس قرص الكونستانتان داخل الفرن الفضي فرق التدفق الحراري بدقة 0.2 µW بين كبسولة ألمنيوم تحتوي 3–8 mg عينة وكبسولة مرجعية فارغة.',
      'يفصل النمط المعدّل (Modulated DSC) السعة الحرارية العكوسة لدرجة التزجج Tg عن التحولات الحركية غير العكوسة كالتبلور أو فقدان الرطوبة.',
      'يمكّن المبرد الميكانيكي RCS (-90 °C) من دراسة الانتقالات تحت الصفر والتحكم بمعدلات التبريد للبوليمرات ومستحلبات الدهون.',
    ],
    principlesEn: [
      'Machined constantan thermoelectric heat-flux disk continuously measures differential µW thermal flow between sample and empty reference aluminum pans.',
      'Modulated temperature waveform deconvolutes reversing glass transition (Tg) from overlapping enthalpic relaxation, solvent loss, or cold crystallization.',
      'Closed-loop two-stage mechanical chiller cools to -90 °C under 50 mL/min dry N₂ purge for controlled heat-cool-heat crystallinity cycles.',
    ],
    specs: [
      { paramAr: 'المدى الحراري والتبريد', paramEn: 'Temperature Range', valAr: '-90 °C إلى +725 °C (مبرد RCS مدمج)', valEn: '-90 °C to +725 °C (RCS)' },
      { paramAr: 'الدقة والضجيج', paramEn: 'Calorimetric Prec.', valAr: '±0.02 °C حرارة | ضجيج < 0.2 µW', valEn: '±0.02 °C | < 0.2 µW Noise' },
      { paramAr: 'سعة الملقم الآلي', paramEn: 'Autosampler', valAr: '50 موضع كبسولة + 5 مراجع', valEn: '50 Sample + 5 Ref Pans' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'USP <891> / ASTM D3418 / ISO 11357', valEn: 'USP <891> / ISO 11357' },
    ],
    safetyAr: [
      'عدم تجاوز حرارة تفحم المادة الفعالة داخل كبسولة محكمة مغلقة دون ثقب التنفيس لتفادي انفجار الكبسولة وتلويث الفرن الفضي.',
      'المعايرة الدورية بمعيار الإنديوم (156.60 °C، ΔHf = 28.58 J/g) والحفاظ على تدفق النيتروجين الجاف 50 mL/min.',
    ],
    safetyEn: [
      'Verify thermal stability (decomposition temp) before sealing volatile or hydrated samples in hermetic pans; use pin-hole lids for hydrate dehydration.',
      'Maintain continuous 50 mL/min ultra-dry nitrogen cell purge and verify Indium calibration (156.60 °C) prior to batch runs.',
    ],
  },
  generic_dls_zeta_analyzer: {
    titleAr: 'محلل تشتت الضوء الديناميكي والجهد السطحي للجسيمات النانوية (DLS / Zeta)',
    titleEn: 'Dynamic Light Scattering & Zeta Potential Nanoparticle Analyzer (DLS / ELS)',
    standardAr: 'الامتثال القياسي وفق USP <432> / ISO 22412 / ISO 13099',
    standardEn: 'USP <432> / ISO 22412 / ISO 13099',
    summaryAr: 'محطة توصيف الجسيمات النانوية والمستحضرات الحيوية واللقاحات الشحمية LNP بتقنية التشتت الديناميكي العكسي 173° (0.3 nm – 10 µm) وتحليل الطور لقياس جهد زيتا (±200 mV).',
    summaryEn: 'Class-1 enclosed 633 nm / 173° Non-Invasive Backscatter (NIBS) DLS and M3-PALS Laser Doppler Electrophoresis analyzer quantifying nanoparticle Z-average size (0.3 nm – 10 µm), PDI, and Zeta potential.',
    principlesAr: [
      'تحلل تقنية التشتت الديناميكي تغيرات شدة الليزر الناتجة عن الحركة البراونية للجسيمات وتطبق معادلة ستوكس-أينشتاين لاستخراج القطر الهيدروديناميكي ومؤشر التشتت PDI.',
      'تسمح زاوية الارتداد 173° بتحليل العينات النانوية المركزة والمعكرة دون تشتت متعدد أو حاجة لتخفيف مفرط.',
      'تقيس خلية زيتا الشعرية المطوية بأقطاب الذهب انزياح دوبلر للطور لتحديد الشحنة السطحية (±200 mV) والتنبؤ بثبات المعلقات ومنع التكتل.',
    ],
    principlesEn: [
      'Multi-tau digital correlator measures Brownian intensity fluctuations of scattered 633 nm laser light to extract translational diffusion Dt and Stokes-Einstein diameter.',
      '173° Non-Invasive Backscatter (NIBS) optimizes beam penetration depth automatically, measuring dilute proteins up to concentrated emulsions.',
      'Folded capillary DTS1070 gold-electrode cell with M3-PALS fast/slow field reversal resolves Zeta potential (-200 to +200 mV) without Joule heating.',
    ],
    specs: [
      { paramAr: 'مدى حجم الجسيمات', paramEn: 'Size Span', valAr: '0.3 نانومتر – 10.0 ميكرومتر (Z-Avg & PDI)', valEn: '0.3 nm – 10.0 µm' },
      { paramAr: 'نطاق جهد زيتا', paramEn: 'Zeta Potential', valAr: '-200 إلى +200 mV (M3-PALS)', valEn: '-200 to +200 mV' },
      { paramAr: 'المدى الحراري وأقل حجم', paramEn: 'Temp & Volume', valAr: '0 – 90 °C بيلتيير | أقل حجم 12 µL', valEn: '0–90 °C | 12 µL Min' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'USP <432> / ISO 22412 / ISO 13099', valEn: 'USP <432> / ISO 22412' },
    ],
    safetyAr: [
      'ترشيح كافة محاليل التخفيف عبر فلتر 0.02–0.2 µm والتخلص التام من أي فقاعات في الخلية الشعرية لأن الغبار يشوه متوسط الشدة (Z-Avg) بشدة.',
      'ضبط معامل الانكسار واللزوجة الحقيقي للمذيب عند درجة حرارة القياس (مثلاً 25.0 °C للماء: 0.8872 cP).',
    ],
    safetyEn: [
      'Filter diluents cleanly through 0.2 µm syringe filters and inspect gold zeta cell capillaries for micro-bubbles prior to insertion.',
      'Input exact temperature-matched dispersant viscosity (η) and refractive index in software before thermal protein melting or LNP ramps.',
    ],
  },
  generic_filter_integrity_tester: {
    titleAr: 'جهاز فحص سلامة الفلاتر المعقمة 0.22 µm (نقطة الفقاعة والانتشار PUPSIT)',
    titleEn: 'Automated Sterilizing Filter Integrity Tester (Bubble Point, Diffusion & WIT)',
    standardAr: 'الامتثال القياسي وفق EU GMP Annex 1 PUPSIT / PDA TR 26 / ASTM F316',
    standardEn: 'EU GMP Annex 1 (PUPSIT) / PDA TR 26 / ASTM F316',
    summaryAr: 'محطة فحص نظيفة من الستانلس 316L لفحص سلامة فلاتر التعقيم 0.22 µm قبل وبعد التصفية (PUPSIT) عبر اختبارات نقطة الفقاعة والانتشار الأمامي واختبار تسرب الماء لفلاتر التهوية.',
    summaryEn: 'Cleanroom IP65 316L stainless integrity tester automating Bubble Point, Forward Diffusion mass-flow, Pressure Hold, and Water Intrusion Testing (WIT) on sterile 0.22 µm liquid and hydrophobic vent filters per EU GMP Annex 1.',
    principlesAr: [
      'يقيس اختبار الانتشار الأمامي كمية الغاز المذاب المار عبر المسام المبللة عند 80% من نقطة الفقاعة (مثل 2.76 bar) باستخدام حساس تدفق كتلي دقيق 0.05 mL/min.',
      'يرفع الجهاز الضغط تدريجياً حتى انكسار الشد السطحي في أكبر مسام الغشاء (Bubble Point) لتطبيق معادلة يونغ-لابلاس والتأكد من عدم وجود أي ثقب ≥ 0.22 µm.',
      'يتيح اختبار تسرب الماء WIT فحص فلاتر التهوية الكارهة للماء PTFE باستخدام ماء WFI دون تلويثها بالكحول.',
    ],
    principlesEn: [
      'Pressurizes wetted hydrophilic PES/PVDF membrane to 80% rated bubble point (~2.76 bar) to quantify diffusive gas flow (mL/min) without ambient drift errors.',
      'Steps pressure smoothly upward to detect bulk convective breakthrough (Bubble Point ≥ 3.45 bar), proving pore ceiling d_p ≤ 0.22 µm via Young-Laplace.',
      'Executes non-destructive Water Intrusion Test (WIT) on hydrophobic PTFE vent filters using clean WFI inside Grade A/B suites.',
    ],
    specs: [
      { paramAr: 'مدى الضغط ودقة الانتشار', paramEn: 'Pressure & Flow', valAr: '0.1 – 8.0 bar | دقة انتشار ±0.05 mL/min', valEn: '0.1–8.0 bar | ±0.05 mL/min' },
      { paramAr: 'الاختبارات المدعومة', paramEn: 'Test Modes', valAr: 'Bubble Point, Diffusion, Pressure Hold, WIT', valEn: 'BP, Diffusion, Hold, WIT' },
      { paramAr: 'الحماية النظيفة', paramEn: 'Cleanroom Body', valAr: 'IP65 ستينلس 316L مقاوم للمطهرات VHP', valEn: 'IP65 SS316L VHP-Proof' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'EU GMP Annex 1 (PUPSIT) / PDA TR 26', valEn: 'EU GMP Annex 1 / PDA TR 26' },
    ],
    safetyAr: [
      'إشباع مسام الفلتر بالكامل بماء الحقن WFI لمدة 10 دقائق على الأقل قبل البدء لأن المسام الجافة تعطي فشلاً كاذباً في نقطة الفقاعة.',
      'تغذية الجهاز بنيتروجين أو هواء مضغوط خالٍ تماماً من الزيوت والرذاذ وتصريف التنفيس عبر فلتر حماية 0.2 µm.',
    ],
    safetyEn: [
      'Ensure complete membrane flushing and wetting with WFI or product solvent before testing; partially dry spots yield false low bubble points.',
      'Supply strictly oil-free instrument air or nitrogen regulated 1.5 bar above maximum test pressure to protect the mass-flow sensor.',
    ],
  },
  generic_vhp_biodecontamination_unit: {
    titleAr: 'وحدة التعقيم البيولوجي ببخار فوق أكسيد الهيدروجين الجاف (VHP Isolator)',
    titleEn: 'Vaporized Hydrogen Peroxide (VHP) Bio-Decontamination Isolator Generator',
    standardAr: 'الامتثال القياسي وفق USP <1229.11> / ISO 13408-6 / EU GMP Annex 1',
    standardEn: 'USP <1229.11> / ISO 13408-6 / EU GMP Annex 1',
    summaryAr: 'مولد متنقل لبخار فوق أكسيد الهيدروجين الجاف 35% لتحقيق خفض بيولوجي 6-log لأبواغ Geobacillus stearothermophilus داخل عوازل فحص العقامة والغرفة البيضاء دون تكثف رطب.',
    summaryEn: 'Mobile 316L dry-gas 35% H₂O₂ flash-vaporization bio-decontamination cart with desiccant dehumidifier, gravimetric bottle dosing scales, Tri-Clamp isolator manifolds, and catalytic aeration converter achieving 6-log spore reduction.',
    principlesAr: [
      'تجفف الوحدة هواء العازل أو الغرفة لأقل من 20% RH أولاً لمنع وصول بخار H₂O₂ لنقطة الندى والتكثف الضار بالحساسات.',
      'يتبخر محلول 35% H₂O₂ لحظياً على سطح مبخر وميضي بحرارة 125 °C لرفع التركيز إلى 350–500 ppm وتحقيق جرعة قتل تكاملية Ct ≥ 4500 ppm·min.',
      'يدوّر النظام البخار بعد مرحلة التعقيم عبر المحول الحفاز Pt/MnO₂ لتفكيكه إلى ماء وأكسجين نقيين وهبوط التركيز تحت حد الأمان < 1.0 ppm.',
    ],
    principlesEn: [
      'Internal desiccant wheel dehumidifies enclosure air below 20% RH prior to sterilant dosing to guarantee micro-condensation-free dry H₂O₂ vapor.',
      'Peristaltic gravimetric load-cell pump meters 35% w/w H₂O₂ onto a 125 °C flash evaporator, maintaining steady ppm dwell (Ct ≥ 4500 ppm·min) for 6-log kill.',
      'Integrated catalytic Pt/MnO₂ aeration scrubber breaks down residual vapor rapidly into H₂O + O₂ until electrochemical telemetry verifies < 1.0 ppm safety.',
    ],
    specs: [
      { paramAr: 'التركيز ومعدل التبخير', paramEn: 'Injection & Conc.', valAr: '1–25 g/min (35% H₂O₂) | 200–800 ppm', valEn: '1–25 g/min | 200–800 ppm' },
      { paramAr: 'كفاءة القتل البيولوجي', paramEn: 'Bio-Efficacy', valAr: 'خفض ≥ 6-log لأبواغ الجيوباسيلوس', valEn: '≥ 6-Log Spores (Ct ≥ 4500)' },
      { paramAr: 'حد التهوية والقدرة', paramEn: 'Coverage & Safety', valAr: 'حتى 300 m³ | متبقي < 1.0 ppm OSHA', valEn: 'Up to 300 m³ | < 1.0 ppm' },
      { paramAr: 'المواصفات المعتمدة', paramEn: 'Standards', valAr: 'USP <1229.11> / ISO 13408-6 / Annex 1', valEn: 'USP <1229.11> / ISO 13408-6' },
    ],
    safetyAr: [
      'يُمنع تماماً فتح أبواب عازل العقامة أو دخول الغرفة البيضاء قبل هبوط قراءة حساس الـ H₂O₂ الكهروكيميائي إلى ما دون 1.0 ppm.',
      'حجب وتغطية أوساط الزرع المكشوفة قبل دورة التعقيم والتحقق من خلو الأبواغ في مؤشرات Geobacillus stearothermophilus 10⁶ بعد كل تشغيل.',
    ],
    safetyEn: [
      'Never break isolator seals or re-enter VHP-treated rooms until calibrated electrochemical sensors confirm airborne H₂O₂ < 1.0 ppm TWA.',
      'Use only sealed vapor-impermeable culture canisters during cycle validation and verify 6-log sterilization using Geobacillus stearothermophilus BIs.',
    ],
  },
};

export const SamplePrepOverviewModal: React.FC<Props> = ({
  isOpen,
  onClose,
  isArabic,
  isDarkMode = true,
  theme,
  instrumentId = 'generic_fume_hood',
}) => {
  if (!isOpen) return null;

  const data = PREP_DETAILS[instrumentId] || PREP_DETAILS['generic_fume_hood'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fade-in"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl bg-white dark:bg-[#0B1320] border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden text-slate-900 dark:text-white">
        {/* HEADER */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/5">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md"
              style={{ backgroundColor: theme.accent }}
            >
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black leading-tight">
                {isArabic ? data.titleAr : data.titleEn}
              </h2>
              <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400 font-semibold">
                {isArabic ? data.standardAr : data.standardEn}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 text-slate-600 dark:text-slate-300 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* CONTENT BODY */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs sm:text-sm">
          {/* SUMMARY BANNER */}
          <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-900 dark:text-cyan-200 leading-relaxed">
            {isArabic ? data.summaryAr : data.summaryEn}
          </div>

          {/* SCIENTIFIC PRINCIPLES */}
          <div>
            <h3 className="font-bold flex items-center gap-2 text-slate-900 dark:text-white mb-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>{isArabic ? 'المبادئ التشغيلية والفيزيائية' : 'Operational Principles & Mechanisms'}</span>
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {(isArabic ? data.principlesAr : data.principlesEn).map((principle, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{principle}</span>
                </div>
              ))}
            </div>
          </div>

          {/* COMPENDIAL TECHNICAL SPECIFICATIONS TABLE */}
          <div>
            <h3 className="font-bold flex items-center gap-2 text-slate-900 dark:text-white mb-2">
              <FileText className="w-4 h-4 text-cyan-500" />
              <span>{isArabic ? 'المواصفات الفنية المعتمدة' : 'Standard Specifications'}</span>
            </h3>
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
              <table className="w-full text-start text-xs">
                <thead className="bg-slate-100 dark:bg-white/5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                  <tr>
                    <th className="p-2.5 text-start font-bold">{isArabic ? 'المعيار / الخاصية' : 'Parameter'}</th>
                    <th className="p-2.5 text-start font-bold">{isArabic ? 'القيمة / المعيار المرجعي' : 'Standard Value'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                  {data.specs.map((spec, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                      <td className="p-2.5 font-medium text-slate-700 dark:text-slate-300">
                        {isArabic ? spec.paramAr : spec.paramEn}
                      </td>
                      <td className="p-2.5 font-mono font-bold text-cyan-700 dark:text-cyan-300">
                        {isArabic ? spec.valAr : spec.valEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SAFETY & GLP GUIDELINES */}
          <div>
            <h3 className="font-bold flex items-center gap-2 text-slate-900 dark:text-white mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>{isArabic ? 'إرشادات السلامة والممارسات المخبرية الجيدة (GLP)' : 'Safety & Good Laboratory Practice (GLP)'}</span>
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {(isArabic ? data.safetyAr : data.safetyEn).map((safety, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 flex items-start gap-2.5"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{safety}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-4 border-t border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-400">
            USP / EP / EN 14175 / GLP Compliance Module
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition cursor-pointer"
          >
            {isArabic ? 'إغلاق المواصفات' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
