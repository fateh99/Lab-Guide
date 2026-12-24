import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Layers,
  Activity,
  ShieldCheck,
  Zap,
  Flame,
  Award,
  Sparkles,
  Info,
  Scale,
  Gauge,
  Thermometer,
  Eye,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { CategoryTheme } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode: boolean;
  theme: CategoryTheme;
  instrumentId?: string;
}

export const PhysicalTestingOverviewModal: React.FC<Props> = ({
  isOpen,
  onClose,
  isArabic,
  isDarkMode,
  theme,
  instrumentId,
}) => {
  const [activeTab, setActiveTab] = useState<'principles' | 'components' | 'applications' | 'compliance'>('principles');

  if (!isOpen) return null;

  // Tailored scientific data for each physical testing instrument
  const getInstrumentData = () => {
    switch (instrumentId) {
      case 'generic_hardness':
        return {
          titleEn: 'Tablet Hardness & Multi-Parameter Testing (USP <1217>)',
          titleAr: 'اختبار صلابة وتماسك وأبعاد الأقراص الدوائية (USP <1217>)',
          subtitleEn: 'Diametral Compression Breaking Force & Tensile Strength Engineering',
          subtitleAr: 'هندسة قياس قوة التهشيم بالضغط القطري وإجهاد الشد الداخلي',
          equationTitleEn: 'Fell-Newton Tensile Strength Formula (MPa)',
          equationTitleAr: 'معادلة فيل-نيوتن لإجهاد الشد وقوة الترابط (MPa)',
          equationFormula: 'σ = 2F / (π · D · T)',
          equationDescEn:
            'Where σ is tensile strength (MPa), F is breaking force (N), D is tablet diameter (mm), and T is thickness (mm). Normalizes breaking force against tablet dimensions.',
          equationDescAr:
            'حيث σ إجهاد الشد بالميغاباسكال، F قوة الكسر بنيوتن، D قطر القرص، و T سماكة القرص. تعزل المعادلة تأثير حجم القرص لقياس تماسك التركيبة بموضوعية.',
          tabs: {
            principleEn:
              'A tablet is placed between two platen jaws. The motorized jaw advances at certified constant speed (1–3 mm/s), compressing the tablet across its diameter. High-precision strain gauge load cells register the sudden force drop at catastrophic fracture, reporting the exact breaking force.',
            principleAr:
              'يوضع القرص بين فكين متوازيين، حيث يتقدم الفك الحركي بسرعة خطية ثابتة ومضبوطة (1 إلى 3 مم/ثانية) ضاغطاً القرص قطرياً. تسجل خلية الحمل ذروة المقاومة الميكانيكية اللحظية التي تسبق الانهيار والكسر التام.',
            componentsEn: [
              { name: 'Precision Load Cell (0.1–500 N)', desc: 'High-linearity force sensor calibrated with certified traceable weights.' },
              { name: 'Motorized Compression Jaw', desc: 'Linear lead screw providing ripple-free constant speed/force advance.' },
              { name: 'Optical Caliper & Thickness Gauge', desc: 'Measures tablet thickness and diameter before breaking.' },
              { name: 'Rotary Carousel Feeder', desc: 'Automated 20-tablet testing with debris vacuum cleaner.' },
            ],
            componentsAr: [
              { name: 'خلية قياس القوة (0.1–500 نيوتن)', desc: 'حساس كهروميكانيكي عالي الخطية معاير بأوزان معتمدة عالمياً.' },
              { name: 'الفك الحركي الضاغط', desc: 'محرك خطوي يقدم الفك بسرعة ثابتة لمنع أي صدمات حركية خادعة.' },
              { name: 'مقياس السماكة والقطر البصري', desc: 'يقيس الأبعاد الهندسية للقرص بدقة ميكرونية قبل بدء الكسر.' },
              { name: 'قرص التغذية الآلي ومكنسة الفتات', desc: 'فحص آلي لـ 20 قرصاً متتالياً مع إزالة شظايا التهشيم فورياً.' },
            ],
          },
        };

      case 'generic_viscometer':
        return {
          titleEn: 'Rotational Viscometry & Rheology (ASTM D2196 / USP <912>)',
          titleAr: 'قياس اللزوجة الدورانية والديناميكا الانسيابية (USP <912>)',
          subtitleEn: 'Dynamic Viscosity, Shear Stress & Non-Newtonian Flow Characterization',
          subtitleAr: 'اللزوجة الديناميكية وإجهاد القص وتوصيف الانسياب اللانيوتوني',
          equationTitleEn: 'Newton’s Law of Viscosity & Rotational Torque',
          equationTitleAr: 'قانون نيوتن للزوجة ومعادلة عزم الفتل الدوراني',
          equationFormula: 'τ = η · γ̇   ⟹   η = (Torque · K) / RPM',
          equationDescEn:
            'Where τ is shear stress (Pa), η is dynamic viscosity (mPa·s / cP), γ̇ is shear rate (1/s), and K is the certified spindle geometry factor.',
          equationDescAr:
            'حيث τ إجهاد القص، η اللزوجة الديناميكية (mPa·s / cP)، γ̇ معدل القص، و K معامل شكل المغزل المعاير.',
          tabs: {
            principleEn:
              'A certified spindle rotates inside the fluid at defined angular velocity. The liquid viscous drag deflects a precision beryllium-copper spring. An optical encoder measures spring deflection (%) and computes dynamic viscosity across Newtonian and shear-thinning liquids.',
            principleAr:
              'يدور مغزل معاير داخل السائل بسرعة زاوية محددة. تولد مقاومة السائل عزم فتل يحرف نابض بريليوم-نحاس دقيق. يقيس المرمز البصري زاوية الانحراف ويحولها مباشرة للزوجة الديناميكية بميلي باسكال.ثانية.',
            componentsEn: [
              { name: 'Beryllium-Copper Spring Sensor', desc: 'Measures fluid drag torque with 0.1% full-scale resolution.' },
              { name: 'LV & RV Precision Spindle Set', desc: 'Polished 316L stainless steel cylinders and disks for varied viscosity ranges.' },
              { name: 'Peltier Thermostatted Jacket', desc: 'Controls fluid temperature within ± 0.05 °C from 0 °C to 100 °C.' },
              { name: 'Optical Digital Encoder', desc: 'Continuous rotational angle sensor eliminating analog potentiometer drift.' },
            ],
            componentsAr: [
              { name: 'حساس نابض البريليوم-نحاس', desc: 'يقيس عزم مقاومة السائل بدقة تفوق 0.1% من كامل النطاق.' },
              { name: 'مجموعة المغازل القياسية (LV / RV)', desc: 'أسطوانات وأقراص معتمدة من ستانلس ستيل مصقول لنطاقات لزوجة مختلفة.' },
              { name: 'غلاف بيلتيير الحراري المنظم', desc: 'يثبت حرارة السائل بهامش ± 0.05 مئوية لضمان عدم تغير اللزوجة.' },
              { name: 'المرمز الكهروبصري الرقمي', desc: 'يرصد زاوية الانحراف بدقة رقمية متناهية دون أي تآكل ميكانيكي.' },
            ],
          },
        };

      case 'generic_particle_size':
        return {
          titleEn: 'Laser Diffraction Particle Size Analysis (ISO 13320 / USP <429>)',
          titleAr: 'قياس حجم وتوزع الجسيمات بالحيود الليزري (ISO 13320 / USP <429>)',
          subtitleEn: 'Full Mie Theory Scattering for Dry Powders & Wet Suspensions',
          subtitleAr: 'تشتت الضوء بنظرية ميي الكاملة للمساحيق الجافة والمعلقات السائلة',
          equationTitleEn: 'Mie Light Scattering & Volumetric Size Distribution',
          equationTitleAr: 'معادلة ميي للتشتت الكهرومغناطيسي وحساب التوزع الحجمي',
          equationFormula: 'I(θ) = (λ² / 8π²r²) · [i₁(θ) + i₂(θ)]',
          equationDescEn:
            'Where I(θ) is scattered intensity at angle θ, λ is laser wavelength, and i₁, i₂ are Mie intensity functions based on refractive index.',
          equationDescAr:
            'حيث I(θ) شدة الضوء المشتت عند زاوية θ، λ طول موجة الليزر، و i1, i2 توابع ميي الرياضية المعتمدة على قرينة الانكسار.',
          tabs: {
            principleEn:
              'Particles passing through a focused laser beam scatter light at angles inversely proportional to their size (large particles scatter intensely at narrow angles; small particles scatter weakly at wide angles). A logarithmic silicon ring array records angular flux, inverted into volumetric distribution curves via Mie theory.',
            principleAr:
              'عند مرور الجسيمات أمام حزمة الليزر، تشتت الضوء بزوايا تتناسب عكساً مع أقطارها (الجسيمات الكبيرة تشتت بزوايا ضيقة شديدة، والصغيرة بزوايا واسعة خافتة). تسجل مصفوفة الكواشف اللوغاريتمية الحلقية شدة الضوء ليتم حل معادلات ميي وعرض قيم Dv10, Dv50, Dv90.',
            componentsEn: [
              { name: 'Dual Laser Sources (Red 632.8 nm & Blue 405 nm)', desc: 'Provides wide dynamic range from 10 nm to 3,500 µm.' },
              { name: 'Logarithmic Ring Photodetector Array', desc: 'Up to 120 detector elements capturing forward, side, and backscatter.' },
              { name: 'Ultrasonic Wet Dispersion Bath', desc: 'Continuous circulating pump with variable sonication to break agglomerates.' },
              { name: 'Automated Dry Venturi Feeder', desc: 'Compressed air dispersion for fragile or moisture-sensitive powders.' },
            ],
            componentsAr: [
              { name: 'مصدر ليزري مزدوج (أحمر 632.8 nm وأزرق 405 nm)', desc: 'يغطي مجال قياس هائل من 10 نانومتر حتى 3500 ميكرون.' },
              { name: 'مصفوفة الكواشف السيليكونية اللوغاريتمية', desc: 'حتى 120 قطاعاً حلقياً تلتقط التشتت الأمامي والجانبي والخلفي.' },
              { name: 'وحدة التشتيت الرطب بالموجات فوق الصوتية', desc: 'مضخة تدوير مع مسبار صوتي لتفكيك التكتلات دون كسر البلورات.' },
              { name: 'حاقن فينتوري الجاف بضغط الهواء', desc: 'تشتيت هوائي للمساحيق الحساسة للرطوبة كمسحوق البخاخات التنفسية.' },
            ],
          },
        };

      case 'generic_disintegration':
        return {
          titleEn: 'Tablet & Capsule Disintegration (USP <701> / EP 2.9.1)',
          titleAr: 'اختبار زمن التفكك الدوائي للأقراص والكبسولات (USP <701> / EP 2.9.1)',
          subtitleEn: 'Electromechanical Reciprocating Stroke & Physiological Breakdown Dynamics',
          subtitleAr: 'ديناميكا التفكك الفيزيولوجي والحركة الترددية الكهروميكانيكية',
          equationTitleEn: 'Disintegration Rate Index & Stroke Dynamics',
          equationTitleAr: 'مؤشر معدل التفكك الحركي وديناميكية السكتة الترددية',
          equationFormula: 'DI = (f · A) / (t_end · η_med)   |   f = 29-32 cpm, A = 55±2 mm',
          equationDescEn:
            'Where f is stroke frequency (29–32 cycles/min), A is stroke amplitude (55 ± 2 mm), t_end is disintegration endpoint (min), and η_med is medium dynamic viscosity. Evaluates dosage form disintegration without firm palpable core.',
          equationDescAr:
            'حيث f تردد السكتة الترددية (29 إلى 32 دورة/دقيقة)، A مسافة الحركة (55 ± 2 مم)، t_end زمن التفكك النهائي بالدقائق، و η_med لزوجة وسط الفحص. يشترط الدستور تفكك كافة الأقراص تماماً دون بقاء أي كتلة صلبة.',
          tabs: {
            principleEn:
              'Dosage units are placed in 6 cylindrical glass tubes with a 10-mesh stainless steel screen at the base. The motorized arm raises and lowers the basket through a 55 ± 2 mm vertical stroke at 29–32 cycles per minute in simulated gastric fluid (0.1 N HCl) or intestinal buffer at 37 ± 0.5 °C. The test measures the exact time until all particles pass through the mesh or soften completely.',
            principleAr:
              'توضع الأقراص أو الكبسولات داخل 6 أنابيب زجاجية مثبتة فوق منخل شبكي من الستانلس ستيل (10-mesh). يتحرك الذراع الميكانيكي صعوداً وهبوطاً بمسافة 55 ± 2 مم وبمعدل 29 إلى 32 سكتة/دقيقة داخل وسط فحص منظم عند 37 ± 0.5 مئوية (حمض كلور الماء أو سائل الأمعاء الصناعي) حتى تتفكك العينة وتمر من فتحات المنخل.',
            componentsEn: [
              { name: 'Precision Cam-Drive Motor (29–32 cpm)', desc: 'Smooth sinusoidal mechanical lift arm operating strictly within pharmacopeial frequency tolerances.' },
              { name: '6-Tube Borosilicate Glass Basket Assembly', desc: 'Certified transparent tubes with quick-release stainless steel clips.' },
              { name: '10-Mesh Stainless Steel Sieve Plate', desc: 'Calibrated wire mesh with 1.8 to 2.2 mm square apertures complying with USP standards.' },
              { name: 'Thermostatted 1000 mL Beaker Water Bath', desc: 'Circulating immersion system maintaining 37.0 ± 0.5 °C with zero vibration.' },
            ],
            componentsAr: [
              { name: 'محرك السكتة الترددية المبرمج (29-32 دورة/دقيقة)', desc: 'ذراع حركة جيبية ميكانيكية دقيقة تلتزم بالحدود الدستورية الصارمة للتردد والمسافة.' },
              { name: 'سلة الأنابيب الزجاجية السداسية (بوروسيليكات)', desc: '6 أنابيب شفافة عالية المقاومة الكيميائية مع مثبتات سريعة التحرير.' },
              { name: 'صفيحة المنخل الشبكي (10-Mesh)', desc: 'شبكة من الستانلس ستيل 316 بفتحات 1.8 إلى 2.2 مم مطابقة لدساتير الأدوية العالمية.' },
              { name: 'الحمام المائي الحراري المنظم (37.0 ± 0.5 مئوية)', desc: 'نظام تسخين وتدوير متطور يثبت الحرارة الفيزيولوجية دون نقل اهتزازات للسلة.' },
            ],
          },
        };

      case 'generic_friability':
        return {
          titleEn: 'Tablet Friability & Abrasion Testing (USP <1216> / EP 2.9.7)',
          titleAr: 'اختبار هشاشة وتفتت الأقراص الدوائية (USP <1216> / EP 2.9.7)',
          subtitleEn: 'Rotational Impact Resistance & Surface Mechanical Attrition',
          subtitleAr: 'مقاومة الصدمات الميكانيكية الدورانية والتآكل السطحي للأقراص',
          equationTitleEn: 'Percentage Friability Weight Loss Formula',
          equationTitleAr: 'معادلة النسبة المئوية لفقدان الوزن بالهشاشة',
          equationFormula: '% Friability Loss = [(W₁ - W₂) / W₁] · 100%   (Limit: ≤ 1.0%)',
          equationDescEn:
            'Where W₁ is the initial dust-free tablet batch weight and W₂ is the final weight after 100 drum rotations. Pharmacopeial release standard mandates weight loss not exceeding 1.0% without capped, cleaved, or broken tablets.',
          equationDescAr:
            'حيث W1 الوزن الابتدائي للأقراص منزوعة الغبار، و W2 الوزن النهائي بعد 100 دورة أسطوانية. يشترط دستور الأدوية ألا تتجاوز نسبة الفاقد 1.0% مع خلو الأقراص من أي كسر أو تشقق أو انفصال للتاج.',
          tabs: {
            principleEn:
              'A pre-weighed batch of 10 or 20 de-dusted tablets is placed into a transparent Roche drum featuring an internal curved baffle. As the drum rotates at 25 ± 1 RPM, the baffle carries the tablets upward, dropping them from a calibrated height of 156 mm onto the drum wall. After 100 revolutions, tablets are removed, de-dusted, and weighed on an analytical balance to determine percentage weight loss.',
            principleAr:
              'توزن عينة من 10 أو 20 قرصاً بعد نفض الغبار وتوضع داخل أسطوانة روش (Roche) الشفافة المزودة بحاجز مقوس منحني. عند دوران الأسطوانة بسرعة 25 ± 1 دورة/دقيقة، يرفع الحاجز الأقراص ويسقطها من ارتفاع 156 مم على الجدار السفلي. بعد 100 دورة، يعاد وزن الأقراص لحساب نسبة التفتت الناتجة عن الصدمات الميكانيكية.',
            componentsEn: [
              { name: 'Roche Transparent Plexiglass Drum', desc: 'Internal curved baffle producing calibrated 156 mm free-fall impacts.' },
              { name: 'Brushless Synchronous Drive (25 ± 1 RPM)', desc: 'Electronic soft-start and deceleration motor with auto-stop revolution counter.' },
              { name: '10° Tilting Stand Mechanism', desc: 'Adjustable angle platform for oversized or irregular tablets preventing edge rolling.' },
              { name: 'Anti-Static De-Dusting Tray & Brush', desc: 'Cleans fine abrasion powder prior to high-precision analytical weighing.' },
            ],
            componentsAr: [
              { name: 'أسطوانة روش (Roche) الشفافة المعتمدة', desc: 'أسطوانة بقطر 287 مم مع حاجز منحني داخلي يسقط الأقراص من ارتفاع 156 مم بالضبط.' },
              { name: 'محرك القيادة المتزامن فائق الدقة (25 دورة/دقيقة)', desc: 'محرك رقمي بإقلاع وتوقف تدريجي مع عداد دورات إلكتروني دقيق عند 100 دورة.' },
              { name: 'قاعدة الإمالة بزاوية 10 درجات', desc: 'تعديل زاوية الأسطوانة للأقراص الكبيرة لمنع تدحرجها وضمان السقوط الحر الدستوري.' },
              { name: 'صينية إزالة الغبار والفرشاة المضادة للشحنات', desc: 'تنظيف مسحوق التآكل الناعم قبل الوزن على الميزان التحليلي بدقة 0.1 مجم.' },
            ],
          },
        };

      case 'generic_density_refractometer':
        return {
          titleEn: 'Digital Density Meter & Refractometer (USP <841> / USP <831>)',
          titleAr: 'مقياس الكثافة النوعية ومعامل الانكسار الرقمي (USP <841> / USP <831>)',
          subtitleEn: 'Oscillating U-Tube Resonant Frequency & Total Internal Reflection Index',
          subtitleAr: 'تردد الرنين التذبذبي لأنبوب U والانعكاس الكلي الحرج',
          equationTitleEn: 'Harmonic Density & Critical Refractive Angle Equations',
          equationTitleAr: 'معادلة التردد التوافقي للكثافة وقانون الانعكاس الحرج',
          equationFormula: 'ρ = A · T² - B   |   n = 1 / sin(θc)   |   Brix = f(n)',
          equationDescEn:
            'Where ρ is fluid density, T is the oscillation harmonic period of the U-tube, A & B are instrument cell constants, n is refractive index, and θc is the critical reflection angle measured at the sapphire prism interface.',
          equationDescAr:
            'حيث ρ كثافة السائل الحقيقية، T دور الاهتزاز لأنبوب U الزجاجي، A و B ثوابت معايرة الخلية بالماء والهواء، n معامل الانكسار، و θc زاوية الانعكاس الكلي الحرج على بلورة الياقوت.',
          tabs: {
            principleEn:
              'Density is measured by electromagnetically exciting a hollow borosilicate glass U-tube filled with sample; the resonant frequency shifts inversely with mass, yielding true density to 0.00005 g/cm³. Concurrently, the integrated optical refractometer directs LED light through an artificial sapphire prism, detecting the shadow line boundary of total internal reflection to compute refractive index (nD) and Brix.',
            principleAr:
              'تقاس الكثافة عبر إثارة أنبوب زجاجي مجوف على شكل حرف U كهرومغناطيسياً؛ يتغير تردد الرنين التوافقي تبعاً لكتلة السائل بدقة 0.00005 جم/سم³. وبالتزامن، يرسل مقياس الانكسار المدمج ضوء LED عبر منشور من الياقوت الاصطناعي، ليرصد خط الظل لزاوية الانعكاس الكلي الحرج ويحدد معامل الانكسار ونسبة السكر (Brix).',
            componentsEn: [
              { name: 'Electromagnetically Excited Glass U-Tube', desc: 'Hollow sensor with optical frequency pick-up measuring resonant harmonic period.' },
              { name: 'Artificial Sapphire Prism & Photodiode Array', desc: 'Scratch-proof optical interface detecting the critical reflection shadow line.' },
              { name: 'Solid-State Peltier Dual Thermostats (15–60 °C)', desc: 'Controls sample temperature to within ± 0.02 °C with dual PT100 sensors.' },
              { name: 'Viscosity & Bubble Auto-Correction Algorithm', desc: 'Detects microscopic air bubbles and compensates for viscous damping drag.' },
            ],
            componentsAr: [
              { name: 'أنبوب U التذبذبي الكهرومغناطيسي', desc: 'أنبوب بوروسيليكات مجوف مع لاقط بصري يقيس دور التردد التوافقي بدقة فائقة.' },
              { name: 'منشور الياقوت ومصفوفة الكواشف البصرية', desc: 'سطح بصري صلب مقاوم للخدش يلتقط زاوية الانعكاس الداخلي الحرج لحظياً.' },
              { name: 'نظام بيلتيير المزدوج للضبط الحراري (15 إلى 60 مئوية)', desc: 'تثبيت حراري فائق الاستقرار بدقة ± 0.02 مئوية مع حساسات بلاتينية PT100.' },
              { name: 'خوارزمية تصحيح اللزوجة وكشف الفقاعات', desc: 'رصد فوري لأي فقاعة هواء مجهرية وتعويض أوتوماتيكي لمقاومة السوائل اللزجة.' },
            ],
          },
        };

      case 'generic_melting_point':
        return {
          titleEn: 'Automatic Melting Point & Range Apparatus (USP <741> / EP 2.2.14)',
          titleAr: 'جهاز قياس نقطة الانصهار ونطاق الذوبان الآلي (USP <741> / EP 2.2.14)',
          subtitleEn: 'Digital Video Optical Detection of Solid-to-Liquid Phase Transitions',
          subtitleAr: 'الرصد البصري بالفيديو لتحولات الطور الصلب-السائل والكشف عن النقاء',
          equationTitleEn: 'Clausius-Clapeyron Phase Transition & Freezing Point Depression',
          equationTitleAr: 'علاقة كلاوزيوس-كلابيرون للتحول الطوري وانخفاض درجة الانصهار',
          equationFormula: 'ΔT_m = K_f · m   |   ln(P₂ / P₁) = (ΔH_fus / R) · (1/T₁ - 1/T₂)',
          equationDescEn:
            'Where ΔT_m is melting point depression, K_f is cryoscopic constant, m is impurity molality, and ΔH_fus is enthalpy of fusion. Sharp melting points confirm crystalline purity, while broadened ranges indicate synthesis impurities.',
          equationDescAr:
            'حيث ΔT_m انخفاض درجة الانصهار، K_f ثابت نقطة الانصهار، m تركيز الشوائب، و ΔH_fus أنثالبيا الانصهار. تشير نقطة الانصهار الحادة إلى النقاوة الكيميائية للبلورات، بينما يدل اتساع النطاق على وجود شوائب تخليقية.',
          tabs: {
            principleEn:
              'Crystalline powder packed into 3 capillary tubes is positioned inside an electrically heated, temperature-linearized metal oven. A high-resolution CMOS camera illuminates and continuously films the capillaries. Real-time image processing detects transmitted and reflected light intensity changes, recording the collapse point, meniscus point, and clear liquefaction point with zero human operator bias.',
            principleAr:
              'تعبأ المادة البلورية المطحونة داخل 3 أنابيب شعرية زجاجية توضع داخل فرن تسخين معدني متجانس حرارياً. تسلط كاميرا CMOS رقمية عالية الدقة ضوءاً مستمراً وترصد تغيرات شدة الضوء النافذ والمنعكس مع ارتفاع الحرارة بمعدل مبرمج (0.1–20 مئوية/دقيقة)، مسجلة نقطة الانهيار، ونقطة السطح الهلالي، ونقطة التحول لسائل رائق دون أي تحيز بشري.',
            componentsEn: [
              { name: 'Precision Linear Heating Block (Ambient to 400 °C)', desc: 'Low-thermal-inertia aluminum block providing programmable 0.1 to 20 °C/min heating ramps.' },
              { name: 'High-Definition CMOS Optical Camera with 10x Zoom', desc: 'Real-time video recording and image processing of phase transitions.' },
              { name: 'Triplet Capillary Tube Stage', desc: 'Simultaneous measurement of 3 capillary samples with uniform thermal distribution.' },
              { name: 'Calibrated PT1000 Platinum Resistance Sensor', desc: 'Traceable temperature measurement with certified USP melting point reference standards.' },
            ],
            componentsAr: [
              { name: 'فرن التسخين الحراري الخطي (حتى 400 مئوية)', desc: 'كتلة ألمنيوم منخفضة العطالة الحرارية توفر تدرجاً حرارياً من 0.1 حتى 20 مئوية/دقيقة.' },
              { name: 'كاميرا CMOS البصرية الرقمية مع تقريب 10x', desc: 'تسجيل فيديو حي ومعالجة صور ترصد تحول المادة من صلبة معتمة إلى سائلة رائقة.' },
              { name: 'حامل الأنابيب الشعرية الثلاثي المتزامن', desc: 'فحص متزامن لـ 3 عينات في نفس الدورة لضمان تماثل الظروف الإحصائية.' },
              { name: 'حساس بلاتيني معاير PT1000 بدقة ± 0.2 مئوية', desc: 'قياس حراري معتمد مطابق لمواد المعايرة القياسية لدساتير الأدوية العالمية.' },
            ],
          },
        };

      case 'generic_weight_variation_balance':
        return {
          titleEn: 'Tablet Weight Variation & Uniformity Balance (USP <905> / EP 2.9.5)',
          titleAr: 'ميزان تجانس الوزن والجرعات للأقراص والكبسولات (USP <905> / EP 2.9.5)',
          subtitleEn: 'Individual Unit Mass Acceptance Value (AV) & Draft-Shielded EMFC Weighing',
          subtitleAr: 'حساب قيمة القبول الإحصائية AV وتجانس وحدات الجرعات الدوائية بدقة 0.1 مجم',
          equationTitleEn: 'USP <905> Uniformity of Dosage Units Acceptance Value',
          equationTitleAr: 'معادلة قيمة القبول الدستورية لتجانس الجرعات USP <905>',
          equationFormula: 'AV = |M - X̄| + k · s   (Limit L1 ≤ 15.0 for k = 2.4 at n = 10)',
          equationDescEn:
            'Where M is the reference target percentage (98.5%–101.5%), X̄ is the mean % label claim from individual tablet weights, k is the acceptability constant (2.4 for n=10; 2.0 for n=30), and s is the sample standard deviation.',
          equationDescAr:
            'حيث M القيمة المرجعية المستهدفة، X̄ متوسط نسبة العيار المستند للأوزان الفردية، k ثابت القبول (2.4 لعشرة أقراص و2.0 لـ30 قرصاً)، و s الانحراف المعياري؛ يشترط ألا تتجاوز AV الحد 15.0.',
          tabs: {
            principleEn:
              'Twenty individual tablets or capsules are weighed sequentially inside a motorized draft-shielded 0.1 mg electromagnetic force restoration balance. Integrated SQC firmware computes mean weight, %RSD, individual ±5%/±7.5%/±10% USP tolerances, and USP <905> Acceptance Value (AV) with automatic barcode batch archiving.',
            principleAr:
              'توزن 20 وحدة دوائية (أقراص أو كبسولات) تباعاً داخل حجرة زجاجية مزودة بدرع هوائي وخلية وزن EMFC بدقة 0.1 ملغ. يحسب البرنامج الإحصائي المدمج المتوسط، الانحراف النسبي %RSD، وقيمة القبول الدستورية AV مع التحقق التلقائي من حدود التفاوت الدوائية.',
            componentsEn: [
              { name: '0.1 mg Monolithic EMFC Cell & Draft Shield', desc: 'Eliminates air-current jitter and delivers < 1.5 s stabilization per tablet.' },
              { name: 'Bipolar Static Ionizer & Coated Weigh Pan', desc: 'Neutralizes electrostatic buildup on gelatin capsules and film-coated tablets.' },
              { name: 'Integrated SQC Acceptance Value Engine', desc: 'Built-in USP <905> / EP 2.9.5 & statistical tableting press feedback.' },
              { name: '21 CFR Part 11 Barcode & Print Terminal', desc: 'Tamper-evident electronic lot sign-off and direct LIMS export.' },
            ],
            componentsAr: [
              { name: 'خلية EMFC بدقة 0.1 مجم وحجرة مانعة للتيار', desc: 'حماية كاملة من تيارات الغرفة مع استقرار للقراءة خلال أقل من 1.5 ثانية للقرص.' },
              { name: 'مؤيّن تفريغ الشحنات وكفة وزن خاملة', desc: 'إلغاء الشحنات الكهروستاتيكية على الكبسولات الجيلاتينية والمساحيق.' },
              { name: 'معالج SQC المدمج لحساب قيمة AV', desc: 'تقييم فوري لحدود L1/L2 الدستورية وربط مباشر مع مكابس الأقراص.' },
              { name: 'توثيق باركود ونزاهة بيانات Part 11', desc: 'أرشفة الأوزان الفردية وتصدير فوري غير قابل للتعديل لنظام LIMS.' },
            ],
          },
        };

      case 'generic_media_degasser':
        return {
          titleEn: 'Dissolution Media Heater, Vacuum Degasser & Dispenser (USP <1092>)',
          titleAr: 'وحدة تسخين ونزع غازات أوساط الانحلال الدوائي (USP <1092>)',
          subtitleEn: 'Pre-Heated Gravimetric Buffer Dispensing & Dissolved Gas Elimination',
          subtitleAr: 'تحضير وتسخين وتفريغ الهواء المذاب من أوساط الفحص لتفادي التصاق الفقاعات',
          equationTitleEn: 'Henry’s Law Residual Dissolved Oxygen Control',
          equationTitleAr: 'قانون هنري للسيطرة على الغازات المذابة في أوساط الانحلال',
          equationFormula: 'C_O2 = k_H(T) · P_O2   |   Target Residual DO ≤ 4.0 mg/L @ 37 °C',
          equationDescEn:
            'Lowering headspace pressure under heated vacuum (40–45 °C, <100 mbar) strips dissolved O₂ and N₂ below saturation prior to 37 °C vessel dispensing, preventing micro-bubble adhesion on tablet surfaces.',
          equationDescAr:
            'يؤدي خفض الضغط فوق الوسط المسخن (40–45 °C) بالتفريغ إلى طرد الأكسجين والنيتروجين الذائب دون حد الإشباع لمنع تكون فقاعات هواء تغلف القرص وتبطئ انحلاله.',
          tabs: {
            principleEn:
              'Deionized water or buffered dissolution media (900 mL per vessel) passes through a pre-heated vacuum degassing chamber under simultaneous vortex agitation and ≤ 100 mbar vacuum. Once dissolved gas drops below USP <1092> validation limits, a calibrated gravimetric/volumetric dosing nozzle fills all dissolution vessels rapidly within ±1% accuracy at 37 °C.',
            principleAr:
              'يُضخ وسط الانحلال عبر خزان تسخين وتفريغ متزامن بالتحريك الدوامي تحت تفريغ ≤ 100 ميلي بار لطرد الغازات المذابة في دقائق. بعدها تصرف الفوهة المعايرة حجماً دقيقاً (900 مل ±1%) مباشرة إلى كؤوس جهاز الانحلال عند حرارة 37 °C.',
            componentsEn: [
              { name: 'Heated Vacuum Degassing Vessel (10–20 L)', desc: 'Dual 2 kW inline heater with PTFE-lined vacuum cavitation swirl chamber.' },
              { name: 'Oil-Free Diaphragm Vacuum Pump (<80 mbar)', desc: 'Chemical-resistant membrane pump stripping dissolved O₂/N₂ without backstream.' },
              { name: 'Calibrated Volumetric / Load-Cell Dispenser', desc: 'Rapid nozzle fills 500/900/1000 mL aliquots within ±0.5% precision.' },
              { name: 'Inline Dissolved Oxygen & Pt100 Guard', desc: 'Verifies target DO reduction (<4 mg/L) and exact dispensing temperature.' },
            ],
            componentsAr: [
              { name: 'وعاء التسخين والتفريغ (10–20 لتر)', desc: 'سخان تدويري سريع مع حجرة تحريك لتسريع نزع الغازات المذابة بالكامل.' },
              { name: 'مضخة تفريغ غشائية خالية من الزيت', desc: 'سحب كيميائي آمن دون تلوث بالزيوت يخفض الضغط حتى < 80 mbar.' },
              { name: 'فوهة الصرف المعايرة وزناً أو حجماً', desc: 'تعبئة دقيقة لأوعية الانحلال (500–1000 مل) بهامش خطأ أقل من ±0.5%.' },
              { name: 'حساس الأكسجين المذاب ومسبار الحرارة Pt100', desc: 'تأكيد انخفاض الغاز المذاب وتوحيد حرارة الوسط قبل بدء الاختبار.' },
            ],
          },
        };

      case 'generic_polarimeter':
        return {
          titleEn: 'Automatic Digital Polarimeter & Chiral Purity Analyzer (USP <781>)',
          titleAr: 'مقياس الاستقطاب الضوئي الرقمي والنقاوة الكيرالية (USP <781> / EP 2.2.7)',
          subtitleEn: 'Faraday Modulator Optical Rotation [α]²⁰_D & Enantiomeric Excess',
          subtitleAr: 'قياس زاوية التدوير البصري النوعي [α] والنقاوة المتماكبة للمركبات الفعالة',
          equationTitleEn: 'Biot’s Law Specific Optical Rotation Equation',
          equationTitleAr: 'معادلة بيو للدوران البصري النوعي وتحديد التراكيز الكيرالية',
          equationFormula: '[α]^T_λ = (100 · α_obs) / (l · c)   |   T = 20.0 °C, λ = 589.3 nm',
          equationDescEn:
            'Where α_obs is measured rotation in degrees (°), l is glass sample tube optical path length (dm, standard 1.000 or 2.000 dm), and c is concentration in g/100 mL at sodium D-line (589.3 nm).',
          equationDescAr:
            'حيث α_obs زاوية التدوير المقاسة بالدرجات، l طول مسار الأنبوب البصري بالديسيمتر (1 أو 2 dm)، و c التركيز بـ g/100 mL عند خط الصوديوم D (589.3 nm) وحرارة 20.0 °C.',
          tabs: {
            principleEn:
              'Unpolarized LED light filtered to 589.3 nm passes through a Glan-Thompson calcite polarizer, enters a Peltier-thermostatted borosilicate polarimeter tube (20.00 °C), and passes through a magneto-optical Faraday coil and analyzer prism. A null-balance servo measures chiral optical rotation down to ±0.001° to verify stereochemical purity.',
            principleAr:
              'يمر ضوء LED بترشيح ضيق عند 589.3 nm عبر مستقطب غلان-تومبسون ثم خلال أنبوب العينة المبرد بخلايا بيلتيير (20.00 °C). تقيس خلية فاراداي الكهرومغناطيسية زاوية الانحراف البصري بدقة ±0.001° لتأكيد النقاوة الفراغية والمتماكبات الدوائية.',
            componentsEn: [
              { name: '589.3 nm Interference-Filtered LED Source', desc: 'Long-life 100,000 h monochromatic Na D-line emitter with ±0.2 nm bandwidth.' },
              { name: 'Peltier-Tempered Optical Sample Cell (100/200 mm)', desc: 'Active thermal jacket holding sample temperature at 20.00 ± 0.05 °C.' },
              { name: 'Glan-Thompson Polarizer & Faraday Modulator', desc: 'Solid-state magneto-optical modulation with zero mechanical gear wear.' },
              { name: 'RFID Quartz Control Plate Verification', desc: 'NIST-traceable quartz standard plate calibration across ±89.9° arc.' },
            ],
            componentsAr: [
              { name: 'مصدر LED أحادي الطول الموجي (589.3 nm)', desc: 'إضاءة طويلة العمر 100,000 ساعة مطابقة تماماً لطيف مصباح الصوديوم القياسي.' },
              { name: 'غرفة أنبوب العينة المبردة ببيلتيير (20.00 °C)', desc: 'تثبيت حراري فوري يضمن استقرار القياس بدقة ±0.05 °C وفق USP <781>.' },
              { name: 'منشور غلان-تومبسون ومعدّل فاراداي البصري', desc: 'تحليل إلكترومغناطيسي للزاوية دون تروس ميكانيكية ودقة تصل لـ 0.001°.' },
              { name: 'صفائح معايرة الكوارتز القياسية (RFID)', desc: 'شرائح كوارتز موثقة للتحقق اليومي من خطية ودقة الجهاز المرجعية.' },
            ],
          },
        };

      case 'generic_tapped_density_sieve':
        return {
          titleEn: 'Tapped Density Meter & Electromagnetic Sieve Shaker (USP <616> / <786>)',
          titleAr: 'جهاز الكثافة المطروقة ومناخل التحليل الاهتزازي (USP <616> / <786>)',
          subtitleEn: 'Powder Flowability, Carr Compressibility Index & Mesh Particle Cut',
          subtitleAr: 'تقييم انسيابية المساحيق (مؤشر كار ومعامل هاوسنر) وتصنيف الأقطار بالمناخل',
          equationTitleEn: 'Carr’s Compressibility Index & Hausner Ratio Equations',
          equationTitleAr: 'معادلتا مؤشر كار للانضغاطية ونسبة هاوسنر لانسياب المساحيق',
          equationFormula: 'CI (%) = [(ρ_tap - ρ_bulk) / ρ_tap] · 100   |   HR = ρ_tap / ρ_bulk',
          equationDescEn:
            'Where ρ_bulk = m/V₀ is poured bulk density and ρ_tap = m/V_f is equilibrium tapped density after Method 1/2 mechanical drops. CI ≤ 15% and HR ≤ 1.18 denote excellent free-flowing granulation.',
          equationDescAr:
            'حيث ρ_bulk الكثافة الظاهرية قبل الطرق، و ρ_tap الكثافة بعد استقرار الحجم تحت الطرق الميكانيكي (USP <616>)؛ تدل القيمة CI ≤ 15% على انسيابية ممتازة للمسحوق.',
          tabs: {
            principleEn:
              'A known powder mass is poured gently into a 100 or 250 mL graduated glass cylinder for bulk volume V₀, then mechanically lifted and dropped (300/250 drops per min at 14 mm or 3 mm stroke) inside an acoustic enclosure until V₅₀₀ and V₁₂₅₀ stabilize within 2 mL. The paired electromagnetic 3D sieve shaker classifies dry granules across certified ASTM E11 wire-mesh tiers.',
            principleAr:
              'يُصب وزن محدد من المسحوق في مخبار زجاجي مدرج لقياس الحجم الظاهري V₀، ثم يتعرض لطرق ميكانيكي متكرر (14 مم أو 3 مم سقوط حر) حتى ثبات الحجم النهائي V₁₂₅₀. وبالمثل، تفصل المناخل الكهرومغناطيسية ثلاثية الأبعاد الحبيبات حسب مقاسات ASTM E11 القياسية.',
            componentsEn: [
              { name: 'Dual-Method Cam Tap Drive (3 mm & 14 mm)', desc: 'Supports both USP <616> Method 1 (300 taps/min) and Method 2 (250 taps/min).' },
              { name: 'Acoustic Noise-Reduction Hood (<65 dB)', desc: 'Dampens tapping impact noise while allowing live visual meniscus reading.' },
              { name: '3D Electromagnetic Sieve Vibrator Stack', desc: 'Vertical + orbital throwing motion prevents mesh blinding across 20 µm–25 mm.' },
              { name: 'Certified ASTM E11 / ISO 3310 Stainless Sieves', desc: 'Laser-verified 316L woven wire cloth with individual certificate.' },
            ],
            componentsAr: [
              { name: 'آلية الطرق الميكانيكية المزدوجة (3 مم و 14 مم)', desc: 'تدعم طريقتي دستور الأدوية USP <616> الأولى والثانية مع عداد إلكتروني دقيق.' },
              { name: 'غطاء عازل للصوت والغبار (< 65 dB)', desc: 'يخفض الضجيج أثناء التشغيل مع نافذة شفافة لقراءة التدرج الحجمي بوضوح.' },
              { name: 'هزاز المناخل الكهرومغناطيسي ثلاثي الأبعاد', desc: 'حركة رأسية ودائرية تمنع انسداد ثقوب المنخل وتفرز الحبيبات بكفاءة.' },
              { name: 'أطقم مناخل ستانلس ستيل قياسية ASTM E11', desc: 'شبكات معايرة بالليزر من 20 ميكرون إلى عدة مليمترات مرفقة بشهادة مصادقة.' },
            ],
          },
        };

      case 'generic_vacuum_leak_tester':
        return {
          titleEn: 'Blister & Vial Vacuum Leak Integrity Tester (USP <1207> / ASTM D3078)',
          titleAr: 'جهاز فحص تسرب وتماسك العبوات بالتفريغ وصبغة الميثيلين (USP <1207>)',
          subtitleEn: 'Vacuum Bubble Emission, Blue Dye Penetration & ASTM D3078 CCI',
          subtitleAr: 'كشف الثقوب المجهرية في أشرطة البليستر والقوارير الدوائية تحت التفريغ المضبوط',
          equationTitleEn: 'Hagen-Poiseuille Micro-Defect Gas/Liquid Leak Rate',
          equationTitleAr: 'علاقة بوازي للتدفق عبر الثقوب المجهرية تحت فرق الضغط بالتفريغ',
          equationFormula: 'Q_leak = [π · r⁴ · (P_atm² - P_vac²)] / (16 · η · L · P_atm)',
          equationDescEn:
            'Where r is pinhole radius, L is blister foil/film wall thickness, and ΔP = (P_atm - P_vac) drives air bubbles outward or draws 0.05% methylene blue dye inward into defective cavities upon vacuum release.',
          equationDescAr:
            'حيث r نصف قطر الثقب المجهري، L سماكة جدار التغليف، وفرق الضغط الناتج عن سحب التفريغ (-30 إلى -90 kPa) يجبر الهواء على الخروج كفقاعات أو يسحب الصبغة الزرقاء عند إعادة الضغط الجوي.',
          tabs: {
            principleEn:
              'Blister strips, sachets, or sealed vials are submerged inside a thick transparent polycarbonate vacuum desiccator jar filled with water or 0.05% methylene blue solution. An oil-free vacuum pump evacuates the headspace to a programmed vacuum (-30 to -85 kPa) held via precision digital timer. Bubble streams during hold or dye ingress after slow venting pinpoint micro-channel packaging failures.',
            principleAr:
              'تُغمر أشرطة البليستر أو القوارير داخل حجرة بولي كربونات سميكة مملوءة بالماء أو بمحلول أزرق الميثيلين، ثم يُسحب الهواء بمضخة تفريغ رقمية حتى (-50 kPa أو حسب الطريقة) مع تثبيت زمني مؤتمت. يشير خروج سلسلة فقاعات مستمرة أو تغلغل الصبغة بعد التنفيس إلى خلل في الإغلاق الحراري.',
            componentsEn: [
              { name: 'Thick Cast Acrylic / Polycarbonate Vacuum Jar', desc: 'Implosion-safe transparent chamber permitting 360° visual bubble tracking.' },
              { name: 'Oil-Free Diaphragm Vacuum Pump (-90 kPa)', desc: 'Digital PID transducer maintains target vacuum stability within ±1 kPa.' },
              { name: 'Perforated Submerged Hold-Down Plate', desc: 'Keeps buoyant blister packs fully beneath dye or distilled water surface.' },
              { name: 'Micro-Metered Controlled Air Bleed Valve', desc: 'Ensures uniform post-test re-pressurization for reproducible dye penetration.' },
            ],
            componentsAr: [
              { name: 'حجرة تفريغ بولي كربونات فائقة السماكة', desc: 'جدران شفافة مقاومة للانفجار تتيح رؤية الفقاعات من جميع الزوايا بوضوح.' },
              { name: 'مضخة تفريغ رقمية بمتحكم ضغط PID', desc: 'تثبيت دقيق لقيمة التفريغ المستهدفة (-30 إلى -85 kPa) مع مؤقت آلي.' },
              { name: 'قرص غمر مثقب مانع للطفو', desc: 'يبقي الأشرطة الدوائية والأكياس مغمورة كلياً تحت سطح محلول الاختبار.' },
              { name: 'صمام تنفيس هوائي تدريجي معاير', desc: 'إعادة الضغط الجوي بمعدل منتظم لدفع الصبغة الزرقاء نحو أي ثقب مجهري.' },
            ],
          },
        };

      case 'generic_water_activity_meter':
        return {
          titleEn: 'Chilled-Mirror Dew-Point Water Activity (USP <1112> / ISO 18787)',
          titleAr: 'النشاط المائي بالمرآة المبردة ونقطة الندى (USP <1112>)',
          subtitleEn: 'First-Principles Vapor Equilibrium & Microbial Stability Thresholding',
          subtitleAr: 'التوازن الترموديناميكي لضغط البخار وضبط مخاطر النمو الميكروبي',
          equationTitleEn: 'Thermodynamic Water Activity Ratio (aw)',
          equationTitleAr: 'معادلة النشاط المائي الحراري عند الاتزان',
          equationFormula: 'aw = p / p₀ = psat(Td) / psat(Ts)',
          equationDescEn:
            'Where Td is the optical chilled-mirror dew-point temperature, Ts is IR-measured sample temperature, and psat is saturation vapor pressure.',
          equationDescAr:
            'حيث Td درجة نقطة الندى المقاسة على المرآة المبردة، Ts حرارة سطح العينة بالأشعة تحت الحمراء، و psat ضغط الإشباع عند كل درجة.',
          tabs: {
            principleEn:
              'A hermetically sealed chamber locks the dry or semi-moist sample until headspace water vapor equilibrates. A Peltier thermoelectric element cools a reflective mirror until microscopic dew forms at Td while a synchronous IR thermometer records sample temperature Ts, computing aw directly without capacitance sensor drift.',
            principleAr:
              'تُحفظ العينة في درج محكم حتى اتزان بخار الحيز العلوي، فتبرّد خلية بيلتيير مرآة ذهبية حتى يرصد الكاشف الضوئي بدء التكثف (Td) بالتزامن مع قياس حرارة العينة بالليزر IR لحساب aw الأولي بدقة ±0.003.',
            componentsEn: [
              { name: 'Peltier Chilled Mirror & Optical Photodiode', desc: 'First-principles condensation detection immune to capacitance hysteresis.' },
              { name: 'Non-Contact IR Sample Thermometer', desc: 'Simultaneously tracks sample surface Ts to ±0.01 °C accuracy.' },
              { name: 'Hermetic O-Ring Drawer & Circulation Fan', desc: 'Minimizes headspace dead-volume for < 5-minute vapor equilibration.' },
              { name: 'NIST Saturated Salt Slurry Verifiers', desc: 'Multi-point verification using 0.250 LiCl and 0.753 NaCl slurries.' },
            ],
            componentsAr: [
              { name: 'مرآة بيلتيير المبردة والكاشف الضوئي', desc: 'استشعار بصري أولي لنقطة الندى دون انحراف كالحساسات السعوية.' },
              { name: 'مسبار الحرارة غير التلامسي IR', desc: 'يرصد حرارة سطح العينة الفعلية Ts بدقة ±0.01 °C بالتزامن التام.' },
              { name: 'درج الإغلاق المحكم ومروحة التوازن', desc: 'حجم ميت ضئيل يختصر زمن استقرار القراءة لأقل من 5 دقائق.' },
              { name: 'معايير الأملاح المشبعة NIST', desc: 'أملاح LiCl (0.250) و NaCl (0.753) للتحقق اليومي قبل التشغيل.' },
            ],
          },
        };

      case 'generic_capillary_viscometer':
        return {
          titleEn: 'Automated Ubbelohde Kinematic Capillary Viscometry (USP <911> / ASTM D445)',
          titleAr: 'قياس اللزوجة الكينماتيكية الشعرية الآلي (USP <911> / ASTM D445)',
          subtitleEn: 'Poiseuille Efflux Timing in ±0.01 °C Suspended-Level Baths',
          subtitleAr: 'توقيت الجريان الشعري وفق بوازوي في حمام دقيق الحرارة ±0.01 °C',
          equationTitleEn: 'Poiseuille Kinematic Efflux Law',
          equationTitleAr: 'معادلة اللزوجة الكينماتيكية الشعرية',
          equationFormula: 'ν = C · t   (mm²/s or cSt)   |   η = ν · ρ',
          equationDescEn:
            'Where ν is kinematic viscosity (mm²/s), C is the certified Ubbelohde capillary constant (mm²/s²), and t is optical efflux time (> 200 s).',
          equationDescAr:
            'حيث ν اللزوجة الكينماتيكية بـ mm²/s، و C ثابت المعايرة الهندسي لأنبوب أوبيلودي، و t زمن عبور السائل (> 200 ثانية).',
          tabs: {
            principleEn:
              'A calibrated borosilicate Ubbelohde tube eliminates hydrostatic fill errors via a suspended-level ventilation arm. Submerged inside a ±0.01 °C glass bath, near-IR meniscus gates time gravity efflux across upper and lower marks to 0.001 s repeatability, followed by dual-solvent wash and warm-air dry.',
            principleAr:
              'يُلغي الأنبوب ثلاثي الأذرع (Ubbelohde) أثر حجم التعبئة، وتقيس بوابات الأشعة تحت الحمراء NIR زمن هبوط السطح الهلالي تحت الجاذبية بدقة 0.001 ثانية داخل حمام حراري ±0.01 °C مع غسيل وتجفيف آلي.',
            componentsEn: [
              { name: 'Calibrated Ubbelohde Borosilicate Tubes', desc: 'Suspended-level capillary bores spanning 0.3 to 30,000 mm²/s.' },
              { name: 'Dual Near-IR Optical Meniscus Gates', desc: 'Detects transparent polymer solutions and dark heavy fuels identically.' },
              { name: 'High-Stability ±0.01 °C Thermostat Bath', desc: 'Maintains exact 25 °C, 40 °C, and 100 °C ASTM D445 uniformities.' },
              { name: 'Automated Dual-Solvent Wash Manifold', desc: 'Sequential solvent rinsing and filtered air purge between samples.' },
            ],
            componentsAr: [
              { name: 'أنابيب أوبيلودي الشعرية المعايرة', desc: 'تغطي مدى 0.3 – 30,000 mm²/s مع عزل أثر اختلاف مستوى التعبئة.' },
              { name: 'بوابات استشعار الهلالي NIR', desc: 'تلتقط عبور السوائل الشفافة والزيوت المحروقة الداكنة بدقة 0.001 ث.' },
              { name: 'حمام حراري ±0.01 °C', desc: 'ثبات حراري فائق لقياسات 25 °C و 40 °C و 100 °C وفق ASTM D445.' },
              { name: 'نظام الغسيل والتجفيف الآلي', desc: 'شطف متدرج بمذيبين وتجفيف هوائي كامل لمنع الحمل التتابعي.' },
            ],
          },
        };

      case 'generic_osmometer':
        return {
          titleEn: 'Freezing-Point Depression Micro-Osmometry (USP <785> / EP 2.2.35)',
          titleAr: 'قياس الأسمولية بخفض نقطة التجمد (USP <785> / EP 2.2.35)',
          subtitleEn: 'Colligative Cryoscopy & Parenteral Isotonicity Control',
          subtitleAr: 'الخواص الجمعية والتبريد الفائق لضبط توتر الحقن والمصول السريرية',
          equationTitleEn: 'Raoult Cryoscopic Osmolality Formula',
          equationTitleAr: 'معادلة خفض نقطة التجمد للأسمولية الكلية',
          equationFormula: 'Osm (mOsm/kg) = (ΔTf / 1.858) × 1000',
          equationDescEn:
            'Where ΔTf (°C) is aqueous freezing-point depression and Kf = 1.858 °C·kg/mol is the molar cryoscopic constant of pure water.',
          equationDescAr:
            'حيث ΔTf مقدار انخفاض نقطة تجمد العينة عن الصفر المئوي و 1.858 الثابت الكريوسكوبي المولالي للماء.',
          tabs: {
            principleEn:
              'A 20–50 µL sample is supercooled smoothly to −7.0 °C inside a Peltier block without freezing. A rapid solenoid stir pulse triggers uniform ice crystallization; latent heat of fusion holds temperature on the equilibrium plateau read to ±0.001 °C by a glass-bead thermistor.',
            principleAr:
              'تُبرّد عينة 20–50 ميكرولتر فائقاً حتى −7.0 °C ثم تطلق إبرة التحريك نبضة تبلور لحظية فترتفع الحرارة نحو هضبة اتزان التجمد التي يقرؤها الثيرميستور بدقة ±0.001 °C.',
            componentsEn: [
              { name: 'Dual-Stage Peltier Supercooling Well', desc: 'Chills micro-aliquots cleanly to −7.0 °C with solid-state stability.' },
              { name: 'High-Frequency Solenoid Nucleation Wire', desc: 'Breaks supercooling reliably into instantaneous crystal equilibrium.' },
              { name: 'NIST-Calibrated Micro-Thermistor (±0.001 °C)', desc: 'Resolves ±1 mOsm/kg freezing shifts across 0–4000 mOsm/kg.' },
              { name: 'Sealed NaCl Reference Ampoules', desc: 'Single-use 100 / 290 / 850 mOsm/kg standards preventing drift.' },
            ],
            componentsAr: [
              { name: 'حجرة التبريد الفائق بالبيلتيير', desc: 'تبريد مستقر نحو −7.0 °C لحجوم مجهرية (20–50 µL).' },
              { name: 'إبرة التحريك والتبلور اللحظي', desc: 'نبضة ميكانيكية موحدة لبدء التبلور وتثبيت هضبة الانصهار.' },
              { name: 'حساس ثيرميستور زجاجي ±0.001 °C', desc: 'دقة كشف تصل إلى 1 mOsm/kg حتى مدى 4000 mOsm/kg.' },
              { name: 'أمبولات معايرة NaCl محكمة الغلق', desc: 'معايير 100 و 290 و 850 mOsm/kg لضبط التوتر الفيزيولوجي.' },
            ],
          },
        };

      case 'generic_powder_flow_tester':
        return {
          titleEn: 'Powder Flowability & Angle of Repose Testing (USP <1174> / EP 2.9.36)',
          titleAr: 'فحص انسيابية المساحيق وزاوية الراحة (USP <1174> / ISO 4324)',
          subtitleEn: 'Calibrated Orifice Mass Flow (g/s) & Non-Contact Laser Cone Angle',
          subtitleAr: 'معدل السيلان الوزني عبر الفوهات وقياس ارتفاع مخروط المسحوق بالليزر',
          equationTitleEn: 'Static Angle of Repose Trigonometric Law',
          equationTitleAr: 'معادلة زاوية الراحة الهندسية للمساحيق',
          equationFormula: 'α = arctan(2 · h / D)   [Pass Good Flow ≤ 35°]',
          equationDescEn:
            'Where h is undisturbed powder cone apex height (mm) measured via laser cursor over a standard circular test disc diameter D (100 mm).',
          equationDescAr:
            'حيث h ارتفاع قمة مخروط المسحوق المقاس بالليزر فوق قاعدة دائرية قياسية قطرها D = 100 mm (الانسياب الجيد α ≤ 35°).',
          tabs: {
            principleEn:
              'Blended granules discharge through electropolished 10, 15, or 25 mm orifices onto an integrated 0.01 g balance logging continuous g/s discharge curves. Simultaneously, undisturbed heap height over a 100 mm platform yields Angle of Repose α predicting tablet die-fill uniformity.',
            principleAr:
              'ينساب المسحوق من قمع فولاذي مصقول عبر فوهات معايرة (10، 15، 25 مم) نحو ميزان رقمي يرصد التدفق اللحظي (g/s)، كما يحدد مقياس الليزر ارتفاع المخروط فوق القاعدة القياسية لحساب زاوية الراحة.',
            componentsEn: [
              { name: '316L Electropolished Funnels (10/15/25 mm)', desc: 'Interchangeable nozzles exposing cohesive bridging thresholds.' },
              { name: 'Laser Angle-of-Repose Height Gauge', desc: 'Reads undisturbed cone apex cleanly over 100 mm circular base.' },
              { name: '0.01 g High-Rate Mass Flow Load Cell', desc: 'Logs real-time g/s curves differentiating smooth vs pulsatile flow.' },
              { name: 'ESD Chassis Grounding Kit', desc: 'Bleeds off triboelectric charge preventing static wall cling.' },
            ],
            componentsAr: [
              { name: 'أقماع 316L وفوهات 10/15/25 مم', desc: 'تحدد الفوهة الحرجة للتقوّس والانسداد داخل مكابس الأقراص.' },
              { name: 'ذراع قياس زاوية الراحة بالليزر', desc: 'قراءة لا تلامسية لارتفاع القمة فوق القاعدة 100 mm.' },
              { name: 'خلية وزن التدفق السريعة (0.01 g)', desc: 'تسجيل منحنى التراكم g/s لكشف التقطع أثناء الانسياب.' },
              { name: 'منظومة التأريض الكهربائي ESD', desc: 'تفريغ الشحنات الساكنة المسببة لتباطؤ المساحيق الجافة.' },
            ],
          },
        };

      case 'generic_helium_pycnometer':
        return {
          titleEn: 'Gas Displacement Helium True Density Pycnometer (USP <699> / ASTM B923)',
          titleAr: 'بيكنوميتر إزاحة غاز الهيليوم للكثافة الحقيقية (USP <699> / ISO 12154)',
          subtitleEn: 'Boyle-Mariotte Skeletal Density & Open-Pore Gas Penetration',
          subtitleAr: 'قانون بويل-ماريوت لتحديد الحجم الهيكلي الصافي والمسامية المفتوحة',
          equationTitleEn: 'Boyle-Mariotte Gas Expansion Skeletal Equation',
          equationTitleAr: 'معادلة تمدد الغاز والحجم الحقيقي للهيكل الصلب',
          equationFormula: 'Vs = Vc − Vr·(P₁/P₂ − 1)   ⟹   ρtrue = m / Vs',
          equationDescEn:
            'Where Vc and Vr are calibrated chamber and expansion volumes, P₁/P₂ are equilibrated Helium pressures at 25 °C, and m is net sample mass.',
          equationDescAr:
            'حيث Vc و Vr حجما حجرة العينة والتمدد المعايران، P₁ و P₂ ضغطا الهيليوم بعد الاتزان عند 25 °C، و m كتلة العينة الجافة.',
          tabs: {
            principleEn:
              'Ultra-pure Grade 5.0 Helium permeates open pores down to sub-nanometer scale without adsorption. Charging the sealed sample chamber to P₁ (~19.5 psig) and expanding into the calibrated reference cell (P₂) at isothermal 25 °C measures true skeletal volume to ±0.03% accuracy.',
            principleAr:
              'يتغلغل غاز الهيليوم الخامل فائق النقاوة في أدق المسامات المفتوحة عند ضغط أولي P₁ (~19.5 psig)، وبفتح الصمام لحجرة التمدد المرجعية يقرأ P₂ لحساب الحجم الصافي بدقة ±0.03%.',
            componentsEn: [
              { name: 'Calibrated Sample & Reference Cells (1–100 cm³)', desc: 'Machined stainless cups matched to NIST tungsten-carbide spheres.' },
              { name: '0.0001 psi Temperature-Compensated Transducer', desc: 'Enforces dP/dt equilibrium gate before recording Boyle expansion.' },
              { name: 'Grade 5.0 Helium Solenoid Manifold', desc: 'Executes 5–10 automated air-purge flushes before measurement.' },
              { name: 'Peltier Isothermal Housing Block', desc: 'Stabilizes Vc and Vr identically at 25.0 °C eliminating thermal bias.' },
            ],
            componentsAr: [
              { name: 'حجرات قياس وتمدد معايرة (1–100 cm³)', desc: 'كؤوس فولاذية معايرة بكرات الفولاذ المرجعية المعتمدة.' },
              { name: 'محول ضغط بدقة 0.0001 psi', desc: 'يتحقق من استقرار تغير الضغط الزمني قبل تسجيل الاتزان.' },
              { name: 'مشعب صمامات كسح الهيليوم 99.999%', desc: 'تبديل آلي للهواء والرطوبة بغاز الهيليوم قبل بدء الدورات.' },
              { name: 'كتلة التثبيت الحراري بالبيلتيير', desc: 'تضمن ثبات حرارة الغرفتين عند 25.0 °C لتطبيق قانون بويل بدقة.' },
            ],
          },
        };

      case 'generic_subvisible_particle_counter':
        return {
          titleEn: 'Light Obscuration Sub-Visible Particle Counter (USP <788> / ISO 4406)',
          titleAr: 'عدّاد الجسيمات دون المرئية بحجب الضوء (USP <788> / EP 2.9.19)',
          subtitleEn: 'Parenteral Particulate Size Binning (1.3–400 µm) & Hydraulic Oil Cleanliness',
          subtitleAr: 'تصنيف جسيمات الحقن الوريدية (≥10 و ≥25 µm) ورموز نقاوة الزيوت ISO 4406',
          equationTitleEn: 'USP <788> Small-Volume Parenteral Count per Container',
          equationTitleAr: 'حساب الجسيمات بالعبوة الدوائية وفق USP <788>',
          equationFormula: 'Ncontainer = Cmean (particles/mL) × Vcontainer (mL)',
          equationDescEn:
            'USP <788> Test 1.B requires Ncontainer ≤ 6000 (≥ 10 µm) and ≤ 600 (≥ 25 µm) for SVP vials ≤ 100 mL (LVP ≤ 25/mL and ≤ 3/mL).',
          equationDescAr:
            'يشترط دستور الأدوية للعبوات الحقنية ≤ 100 mL بقاء العد الكلي N ≤ 6000 (≥ 10 µm) و ≤ 600 (≥ 25 µm) للعبوة.',
          tabs: {
            principleEn:
              'A precision stepper syringe pulls degassed liquid smoothly at laminar flow through a miniature sapphire view window crossed by a laser diode. Each suspended particle casts an optical shadow onto a photodiode whose pulse amplitude corresponds directly to equivalent circular diameter across ≥ 8 calibrated bins.',
            principleAr:
              'تسحب مضخة محقنة تدرجية العينة المنزوعة الغازات عبر خلية ياقوت يقطعها ليزر، فيعطي كل جسيم عابر نبضة تظليل كهربائية تحدد قطره المكافئ ضمن 8–32 قناة مقاس (من ≥ 2 حتى ≥ 25 µm).',
            componentsEn: [
              { name: 'Light Obscuration Laser Sensor (1.3–400 µm)', desc: 'Resolves single particles cleanly below 18,000 counts/mL coincidence.' },
              { name: 'Stepper Syringe Aspiration Pump (±1.0%)', desc: 'Guarantees exact sample volume and constant transit velocity.' },
              { name: 'Low-Shear Non-Aerating Stir Platform', desc: 'Keeps dense particles suspended without generating false air bubbles.' },
              { name: 'NIST PSL Spheres & USP Count Standards', desc: 'Calibrates bin voltage thresholds per ISO 21501-3 annually.' },
            ],
            componentsAr: [
              { name: 'كاشف حجب الضوء الليزري (1.3–400 µm)', desc: 'فرز رقمي فوري للقنوات دون أخطاء التداخل حتى 18,000 جسيم/مل.' },
              { name: 'مضخة الحقن التدرجية عالية الدقة', desc: 'تضمن سحباً ثابت السرعة ودقة حجمية ±1.0% خلال 4 دورات متتالية.' },
              { name: 'منصة التحريك اللطيف ومنع التهوية', desc: 'تحافظ على تجانس المعلق دون إدخال فقاعات هوائية مضللة.' },
              { name: 'معايير اللاتكس PSL القياسية', desc: 'كرات NIST 10/15/25 µm للتحقق الدوري وفق ISO 21501-3.' },
            ],
          },
        };

      case 'generic_torque_seal_tester':
        return {
          titleEn: 'Cap Torque, ASTM F88 Heat-Seal Peel & Foil Thickness QC (USP <671>)',
          titleAr: 'اختبار عزم الغلق وقشر اللحام الحراري وسماكة الرقائق (USP <671>)',
          subtitleEn: 'Bidirectional Closure Torque, 90°/180° Peel Force & 1 µm Laminate Micrometry',
          subtitleAr: 'عزم الأغطية ثنائي الاتجاه، مقاومة قشر الأكياس والبليستر، وميكرومتر القصدير',
          equationTitleEn: 'ASTM F88 Standardized Heat-Seal Peel Strength',
          equationTitleAr: 'معادلة متانة تقشير اللحام الحراري للأشرطة والأكياس',
          equationFormula: 'Speel (N/15 mm) = Fpeak (N) × [ 15 / width (mm) ]',
          equationDescEn:
            'Normalizes measured peak/average peel force F across test strip width (15 mm standard) for repeatable Alu-PVC blister and sterile pouch QC.',
          equationDescAr:
            'تُحوّل قوة السحب المقاسة F إلى القوة المعيارية لكل 15 مم عرض للتحقق من لحام أشرطة الدواء والأكياس المعقمة.',
          tabs: {
            principleEn:
              'Four rubberized chuck pegs lock bottles squarely over a 1000 Hz bidirectional torque cell capturing Application, Release, and Child-Resistant bridge torque. Beside it, an ASTM F88 linear tensile arm peels 15 mm heat-seal strips at 200–300 mm/min alongside a 1 µm ball-anvil foil micrometer.',
            principleAr:
              'يثبت رأس رباعي العبوة لقياس عزم الفتح والإغلاق بدقة 1000 Hz، وتتكامل معه ذراع شدّ وفق ASTM F88 لسحب شرائط عرضها 15 mm وميكرومتر بسنّ كروي لفحص سماكة الألمنيوم وPVC.',
            componentsEn: [
              { name: '4-Peg Adjustable Chuck & Bidirectional Torque Cell', desc: '0.05–10.00 N·m capacity capturing 1000 Hz tamper-band peaks.' },
              { name: 'ASTM F88 90°/180° Peel Tension Module', desc: '0–500 N crosshead pulling 15 mm cut foil/pouch seal strips.' },
              { name: 'Ball-Anvil Digital Foil Micrometer (0.001 mm)', desc: 'Checks 20 µm Aluminum lidding & 250 µm PVC barrier film gauges.' },
              { name: 'Digital Peak Console & Batch Stats', desc: 'Logs Min/Max/SD pass-fail flags with USB audit data export.' },
            ],
            componentsAr: [
              { name: 'ماسك التثبيت الرباعي ومستشعر العزم', desc: 'مدى 0.05–10.00 N·m بدقة ±0.5% FS وكشف كسر طوق الأمان.' },
              { name: 'وحدة شد وقشر اللحام ASTM F88', desc: 'خلية 0–500 N بسرعة 200–300 mm/min لشرائط اللحام الحراري.' },
              { name: 'ميكرومتر سماكة الرقائق بدقة 1 µm', desc: 'التحقق من سماكة الألمنيوم 20 µm وPVC 250 µm قبل التشكيل.' },
              { name: 'شاشة تحليل الذروة 1000 Hz', desc: 'توثيق الحدود الإحصائية Min/Max والانحراف المعياري.' },
            ],
          },
        };

      case 'generic_pour_cloud_point':
        return {
          titleEn: 'Automated Pour Point, Cloud Point & CFPP Cryo Analyzer (ASTM D97 / D2500 / D6371)',
          titleAr: 'جهاز نقطة الانسكاب والتغيم والانسداد البارد للوقود (ASTM D97 / D2500 / D6371)',
          subtitleEn: 'Waterless Peltier Cryo Cooling (−85 °C), Optical Wax Haze & 45 µm Cold Filter Plugging',
          subtitleAr: 'التبريد الجاف بالبيلتيير (−85 °C)، البصريات المحورية للشمع، واختبار فلتر الديزل 45 µm',
          equationTitleEn: 'Diesel Winter Cold-Flow Operability Margin',
          equationTitleAr: 'معادلة هامش التشغيل البارد لوقود الديزل في الأجواء الشتوية',
          equationFormula: 'CFPP (°C) ≤ Tambient,min   &   ΔTmargin = Cloud Point − CFPP',
          equationDescEn:
            'Tracks the critical gap between initial paraffin wax crystallization (Cloud Point) and fuel-filter blockage (CFPP) governed by cold-flow improver additives.',
          equationDescAr:
            'تقيس الفارق التشغيلي بين بداية ظهور بلورات الشمع (Cloud Point) وانسداد مصفاة 45 ميكرون (CFPP) بعد إضافة محسّنات التدفق البارد.',
          tabs: {
            principleEn:
              'Twin waterless Peltier cooling jackets execute strict ASTM linear/stepwise cooling profiles down to −85 °C. On the left well, coaxial fiber-optic scatter optics detect initial paraffin haze (Cloud Point) and a 45° automated tilt arm detects the lowest fluid-flow temperature (Pour Point). On the right well, a 2 kPa vacuum pipette draws chilled fuel through a 45 µm brass wire mesh until crystal blockage exceeds 60 seconds (CFPP).',
            principleAr:
              'حوضا تبريد جافان بالبيلتيير يطبقان تدرج التبريد القياسي حتى −85 °C دون ثلج جاف؛ حيث تكشف الألياف البصرية بداية تبلور الشمع (التغيم) وتتحقق ذراع الإمالة 45° من توقف الجريان (الانسكاب)، بينما تسحب ماصة شبكية 45 µm العينة بضغط 2 kPa لتحديد نقطة انسداد الفلتر البارد CFPP.',
            componentsEn: [
              { name: 'Dual Waterless Peltier Cryo Wells (To −85 °C)', desc: 'Solid-state jackets eliminating external methanol/chiller plumbing.' },
              { name: 'Coaxial Optical Fiber Cloud Scatter Sensor', desc: 'Resolves first micro-wax crystal scattering even in dark fuels.' },
              { name: 'Automated 45° Tilt & Optical Meniscus Pour Head', desc: 'Performs standardized 1 °C / 3 °C tilt checks cleanly without vibration.' },
              { name: '45 µm Brass Wire Mesh Vacuum Pipette (CFPP)', desc: 'Applies exact 200 mmH₂O (2 kPa) vacuum per ASTM D6371 / EN 116.' },
            ],
            componentsAr: [
              { name: 'حوضا تبريد جاف بالبيلتيير حتى −85 °C', desc: 'تبريد كهربائي صلب خالٍ من الثلج الجاف والميثانول الخارجي.' },
              { name: 'حساس ألياف بصرية لنقطة التغيم (ASTM D2500)', desc: 'يلتقط أول تبلور شمعي دقيق في الديزل ووقود الطائرات.' },
              { name: 'رأس الإمالة الآلية 45° لنقطة الانسكاب (ASTM D97)', desc: 'يتحقق بصرياً من ثبات سطح السائل كل 1 أو 3 درجات مئوية.' },
              { name: 'ماصة مصفاة 45 µm بضغط 2 kPa (CFPP)', desc: 'تقيس زمن سحب 20 مل لتحديد انسداد فلاتر المحركات شتاءً.' },
            ],
          },
        };

      case 'generic_rvp_vapor_pressure':
        return {
          titleEn: 'Mini-Method Reid Vapor Pressure (DVPE) Analyzer (ASTM D5191 / D6378)',
          titleAr: 'محلل ضغط البخار الجاف للوقود والنفط الخام (Mini-RVP ASTM D5191)',
          subtitleEn: '4:1 Triple-Expansion Piston Chamber at 37.8 °C (100 °F) with Zero Vapor Loss',
          subtitleAr: 'حجرة التمدد الثلاثي 4:1 عند 37.8 °C وحقن مباشر من قوارير السيبتا المبردة',
          equationTitleEn: 'ASTM D5191 Dry Vapor Pressure Equivalent (DVPE)',
          equationTitleAr: 'معادلة ضغط البخار الجاف المكافئ ASTM D5191',
          equationFormula: 'DVPE (kPa) = 0.965 · Ptot − 3.78   (at V/L = 4:1, T = 37.8 °C)',
          equationDescEn:
            'Converts measured absolute total pressure Ptot (fuel vapor + dissolved air partial pressure at 37.8 °C and 4:1 expansion ratio) to standardized Reid Dry Vapor Pressure Equivalent.',
          equationDescAr:
            'تحوّل الضغط الكلي المطلق المقاس Ptot داخل الحجرة عند 37.8 °C ونسبة تمدد 4:1 إلى مكافئ ضغط بخار ريد الجاف المعتمد EPA/ASTM.',
          tabs: {
            principleEn:
              'A precision motorized piston aspirates 1.0 mL of chilled fuel directly from a sealed 0–1 °C septum vial into an evacuated chamber at 37.8 ± 0.02 °C, expanding the cavity precisely to a 4:1 vapor-to-liquid ratio. A silicon MEMS absolute pressure transducer measures equilibrium total pressure Ptot within 5 minutes, eliminating bulky water baths and volatile pouring errors.',
            principleAr:
              'تسحب إبرة آلية 1.0 مل من قارورة مبردة مغلقة (0–1 °C) إلى داخل حجرة مفرغة عند 37.8 ± 0.02 °C وتتمدد بمكبس لنسبة 4:1 بالضبط. يقرأ محول الضغط المطلق الضغط الكلي Ptot ويحسب DVPE خلال 5 دقائق دون حمام مائي أو فقدان للأبخرة الخفيفة.',
            componentsEn: [
              { name: 'Peltier-Regulated 37.8 °C Triple-Expansion Piston', desc: 'Executes exact 4:1 V/L expansion (plus multi-point ASTM D6378 V/L curves).' },
              { name: 'High-Resolution MEMS Absolute Transducer (0–1000 kPa)', desc: 'Zero-dead-volume diaphragm delivering ±0.1 kPa repeatability.' },
              { name: 'Chilled Septum-Piercing Aspiration Carousel', desc: 'Prevents butane/pentane boil-off prior to chamber injection.' },
              { name: 'Kalrez Perfluoroelastomer Seals & N₂ Purge Block', desc: 'Resists E85 ethanol blends, MTBE, and crude oil hydrocarbons.' },
            ],
            componentsAr: [
              { name: 'مكبس التمدد الثلاثي المبرد/المدفأ عند 37.8 °C', desc: 'يحقق نسبة بخار إلى سائل 4:1 بدقة حجمية عالية (ASTM D5191/D6378).' },
              { name: 'محول الضغط المطلق عالي الاستبانة (0–1000 kPa)', desc: 'يقرأ الضغط الكلي بدقة ±0.1 kPa وتكرارية ممتازة.' },
              { name: 'صينية القوارير المبردة وإبرة الثقب المباشر', desc: 'تمنع تطاير البيوتان والبنتان أثناء تحضير وحقن العينات.' },
              { name: 'حشوات كالريز المقاومة ونظام التنظيف بالنيتروجين', desc: 'تتحمل الإيثانول E85 والنفط الخام وتزيل آثار العينة السابقة آلياً.' },
            ],
          },
        };

      case 'generic_dissolution':
      default: // Dissolution
        return {
          titleEn: 'USP Dissolution Testing - Apparatus 1 & 2 (USP <711> / EP 2.9.3)',
          titleAr: 'جهاز فحص الانحلال والذوبان الدوائي (USP <711> / EP 2.9.3)',
          subtitleEn: 'In-Vitro Drug Release Kinetics & Bioequivalence Evaluation',
          subtitleAr: 'حركية تحرر المادة الفعالة ومطابقة التكافؤ الحيوي في المختبر',
          equationTitleEn: 'Noyes-Whitney Dissolution Rate Equation',
          equationTitleAr: 'معادلة نويز-ويتني الرياضية لمعدل الانحلال الدوائي',
          equationFormula: 'dC/dt = (D · A / h) · (Cs - C)',
          equationDescEn:
            'Where dC/dt is dissolution rate, D is diffusion coefficient, A is surface area, h is stagnant boundary diffusion layer thickness, Cs is saturation solubility, and C is concentration at time t.',
          equationDescAr:
            'حيث dC/dt معدل الانحلال، D معامل الانتشار، A مساحة سطح القرص، h سماكة طبقة الانتشار الراكدة، Cs الإذابة الإشباعية، و C التركيز اللحظي.',
          tabs: {
            principleEn:
              'Solid dosage tablets or capsules are placed in 900 mL of physiologically buffered medium maintained at 37 ± 0.5 °C. Stirring paddles (50 RPM) or rotating wire baskets (100 RPM) create controlled hydrodynamic shear. Aliquots are sampled at defined intervals to plot the cumulative percentage of dissolved drug over time.',
            principleAr:
              'توضع الأقراص الدوائية داخل 900 مل من وسط الانحلال المنظم فيزيولوجياً عند 37 ± 0.5 مئوية. تدور المجاديف أو السلال بسرعة مضبوطة بدقة لتوليد سيلان هيدروديناميكي منتظم، ويتم سحب عينات عند أزمنة محددة لرسم منحنى النسبة المئوية لتحرر الدواء.',
            componentsEn: [
              { name: 'Acrylic Constant-Temp Water Bath (37.0 ± 0.5 °C)', desc: 'Circulating heater ensuring zero thermal gradient across all vessels.' },
              { name: 'Hemispherical 1000 mL Borosilicate Vessels', desc: 'Certified round-bottom geometry eliminating dead zones.' },
              { name: 'Apparatus 1 (Baskets) & Apparatus 2 (Paddles)', desc: 'Interchangeable 316 stainless steel shafts with < 1.0 mm wobble tolerance.' },
              { name: 'Automated Cannula Sampling Manifold', desc: 'Microprocessor arm drawing filtered samples and replacing fresh media.' },
            ],
            componentsAr: [
              { name: 'الحمام المائي الأكريليكي المنظم (37.0 ± 0.5 مئوية)', desc: 'مضخة وسخان خارجي معزول يضمن توحيد الحرارة دون أي اهتزاز.' },
              { name: 'كؤوس الانحلال الزجاجية نصف الكروية (1000 مل)', desc: 'قاع نصف كروي دقيق يلغي أي مناطق ركود للمادة الفعالة.' },
              { name: 'أدوات التحريك: سلال USP 1 ومجاديف USP 2', desc: 'محاور ستانلس ستيل معالجة بانحراف دوراني (Wobble) أقل من 1 مم.' },
              { name: 'منظومة السحب الآلي وفلاتر الكانيولا', desc: 'ذراع آلي يسحب حجماً دقيقاً مع الفلترة الفورية وتعويض الوسط تلقائياً.' },
            ],
          },
        };
    }
  };

  const data = getInstrumentData();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      dir={isArabic ? 'rtl' : 'ltr'}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-[#080E1C] rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER BAR */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md"
              style={{
                backgroundColor: `${theme.accent}20`,
                border: `1px solid ${theme.accent}50`,
                color: theme.accent,
              }}
            >
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
                {isArabic ? 'المواصفات الفيزيائية والميكانيكية' : 'PHYSICAL TESTING SPECIFICATIONS'}
              </span>
              <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white leading-tight">
                {isArabic ? data.titleAr : data.titleEn}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
            title={isArabic ? 'إغلاق' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TABS NAVIGATION */}
        <div className="flex items-center gap-1 sm:gap-2 px-4 sm:px-6 pt-3 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#080E1C] overflow-x-auto scrollbar-none">
          {[
            { id: 'principles', labelEn: 'Scientific Principles', labelAr: 'النظرية والمعادلات', icon: BookOpen },
            { id: 'components', labelEn: 'Core Modules', labelAr: 'المكونات الميكانيكية', icon: Layers },
            { id: 'applications', labelEn: 'Industrial QA/QC', labelAr: 'التطبيقات والصناعات', icon: Award },
            { id: 'compliance', labelEn: 'Pharmacopeia & Standards', labelAr: 'الدساتير والامتثال', icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-t-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-sky-500 text-sky-600 dark:text-cyan-400 bg-sky-50/50 dark:bg-white/5 font-black'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{isArabic ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* MODAL BODY CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeTab === 'principles' && (
            <div className="space-y-5">
              {/* Equation Box */}
              <div className="bg-gradient-to-r from-sky-500/10 via-blue-500/10 to-indigo-500/10 border border-sky-400/30 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-sky-500" />
                  <span className="text-xs font-mono font-extrabold uppercase text-sky-700 dark:text-cyan-300">
                    {isArabic ? data.equationTitleAr : data.equationTitleEn}
                  </span>
                </div>
                <div className="text-lg sm:text-2xl font-black font-mono text-slate-900 dark:text-white text-center py-3 bg-white/70 dark:bg-black/40 rounded-xl border border-sky-200 dark:border-white/10 shadow-inner">
                  {data.equationFormula}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  {isArabic ? data.equationDescAr : data.equationDescEn}
                </p>
              </div>

              {/* Theory text */}
              <div className="bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 p-5 rounded-2xl space-y-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Info className="w-4 h-4 text-sky-500" />
                  <span>{isArabic ? 'آلية العمل والمبدأ الفيزيائي' : 'Physical Mechanism & Theory'}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isArabic ? data.tabs.principleAr : data.tabs.principleEn}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'components' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(isArabic ? data.tabs.componentsAr : data.tabs.componentsEn).map((comp, i) => (
                <div
                  key={i}
                  className="bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-4 rounded-xl space-y-2 hover:border-sky-400 transition shadow-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-600 dark:text-cyan-400 font-mono text-xs font-black flex items-center justify-center">
                      {i + 1}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{comp.name}</h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{comp.desc}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'applications' && (() => {
            const getAppCards = () => {
              if (
                instrumentId === 'generic_dissolution' ||
                instrumentId === 'generic_hardness' ||
                instrumentId === 'generic_friability' ||
                instrumentId === 'generic_disintegration' ||
                instrumentId === 'generic_media_degasser'
              ) {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'إطلاق التشغيلات الدوائية والرقابة أثناء التصنيع (cGMP IPC)',
                    titleEn: 'Pharmaceutical Batch Release & In-Process Control (cGMP)',
                    descAr:
                      'اختبارات المطابقة الدستورية الإلزامية للأقراص والكبسولات قبل التعبئة والإطلاق التجاري وفق USP / EP.',
                    descEn:
                      'Mandatory compendial testing of uncoated, film-coated tablets and capsules prior to commercial release under USP / EP.',
                  },
                  {
                    color: 'text-sky-500',
                    titleAr: 'تطوير التركيبات والتكافؤ الحيوي والثباتية (R&D & ICH)',
                    titleEn: 'Formulation R&D, Bioequivalence (IVIVC) & Stability',
                    descAr:
                      'تقييم تأثير السواغات وقوة الكبس والتغليف المعوي على التحرر الدوائي ومتابعة الثباتية وفق ICH Q1A.',
                    descEn:
                      'Evaluating excipient compression behavior, generic bioequivalence f2 similarity, and ICH shelf-life robustness.',
                  },
                ];
              }
              if (instrumentId === 'generic_viscometer') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'الصناعات الدوائية والتجميلية',
                    titleEn: 'Pharmaceutical & Cosmetic Rheology',
                    descAr: 'قياس لزوجة الشرابات والمعلقات والكريمات والمراهم والهلامات العينية وفق USP <912>.',
                    descEn: 'Profiling viscosity and yield stress of syrups, suspensions, topical creams, and ophthalmic gels per USP <912>.',
                  },
                  {
                    color: 'text-amber-500',
                    titleAr: 'الزيوت البترولية والكيماويات والأغذية',
                    titleEn: 'Petrochemical Oils, Polymers & Food',
                    descAr: 'منحنيات الانسياب لزيوت التشحيم والطلاء والبوليمرات والعسل والصلصات الغذائية.',
                    descEn: 'Shear-rate rheology of lubricating oils, polymer melts, coatings, honey, and food sauces.',
                  },
                ];
              }
              if (instrumentId === 'generic_density_refractometer') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'الصناعات الدوائية والأغذية والمشروبات',
                    titleEn: 'Pharmaceuticals, Food & Beverage (°Brix)',
                    descAr: 'قياس الكثافة النوعية للسوائل الدوائية (USP <841>) وقرينة الانكسار ومحتوى السكر °Brix ونقاوة الزيوت العطرية.',
                    descEn: 'Measuring USP <841> specific gravity, refractive index (<831>), juice/syrup °Brix, and essential oil purity.',
                  },
                  {
                    color: 'text-amber-500',
                    titleAr: 'الوقود والبتروكيماويات والمذيبات',
                    titleEn: 'Petroleum Fuels & Industrial Solvents',
                    descAr: 'تعيين الكثافة المعيارية API Gravity والوزن النوعي للوقود والمشتقات البترولية وفق ASTM D4052.',
                    descEn: 'Determining ASTM D4052 density and API gravity of fuels, lubricants, and petrochemical feedstocks.',
                  },
                ];
              }
              if (instrumentId === 'generic_polarimeter') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'النقاوة الكيرالية والمضادات الحيوية الدوائية',
                    titleEn: 'Pharmaceutical Chiral Purity & Assay (USP <781>)',
                    descAr: 'قياس الدوران النوعي للمركبات الفعالة بصرياً مثل السيفالوسبورينات والفيتامينات والستيرويدات.',
                    descEn: 'Specific optical rotation verification for chiral APIs, antibiotics, vitamins, amino acids, and steroids.',
                  },
                  {
                    color: 'text-blue-500',
                    titleAr: 'صناعة السكر والأغذية والنكهات',
                    titleEn: 'Sugar Refineries & Food Flavors (°Z / ICUMSA)',
                    descAr: 'تقدير السكروز والغلوكوز والفركتوز بمقياس السكر العالمي °Z وكشف نقاوة الزيوت العطرية.',
                    descEn: 'ICUMSA °Z sucrose polarization in sugar refining and stereochemical authentication of flavor oils.',
                  },
                ];
              }
              if (instrumentId === 'generic_melting_point') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'التحقق من هوية ونقاوة المواد الأولية الدوائية',
                    titleEn: 'Pharmaceutical API Identity & Polymorph Screening (USP <741>)',
                    descAr: 'فحص مجال الانصهار للكشف عن الشوائب أو تعدد الأشكال البلورية في المواد الفعالة والسواغات.',
                    descEn: 'Rapid melting range identity confirmation and polymorphic purity assessment for APIs and excipients.',
                  },
                  {
                    color: 'text-amber-500',
                    titleAr: 'الكيماويات العضوية والشموع والبوليمرات',
                    titleEn: 'Petrochemical Waxes, Polymers & Fine Chemicals',
                    descAr: 'نقطة انصهار البوليمرات ومضافات اللدائن والشموع البترولية والمركبات التخليقية.',
                    descEn: 'Determining melting ranges of synthetic intermediates, polymers, and paraffin waxes.',
                  },
                ];
              }
              if (instrumentId === 'generic_particle_size' || instrumentId === 'generic_tapped_density_sieve') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'الصناعات الدوائية: البخاخات والمساحيق والانسيابية',
                    titleEn: 'Pharmaceutical Inhalers, Suspensions & Powder Compression',
                    descAr: 'ضبط توزع الدقائق في مساحيق الاستنشاق والمعلقات وحساب مؤشر كار ونسبة هاوزنر لانتظام كبس الأقراص.',
                    descEn: 'Controlling DPI aerosol D90, parenteral suspensions, and Carr/Hausner tablet-press flowability.',
                  },
                  {
                    color: 'text-amber-500',
                    titleAr: 'الأغذية والكيماويات البترولية والبيئة',
                    titleEn: 'Food Powders, Catalysts & Environmental Sediments',
                    descAr: 'تدرج حبيبات الدقيق والكاكاو، مساحيق الحفازات والأسمنت، ورصد توزع الرواسب البيئية (ISO 13320).',
                    descEn: 'Granulation QC for flour/cocoa, petrochemical catalysts, pigments, and environmental soil/sediment grading.',
                  },
                ];
              }
              if (instrumentId === 'generic_vacuum_leak_tester') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'التغليف الدوائي: أشرطة البليستر والقوارير والأمبولات',
                    titleEn: 'Pharmaceutical Blister, Pouch & Vial Integrity (USP <1207>)',
                    descAr: 'كشف الثقوب المجهرية وفشل اللحام الحراري عبر التفريغ واختبار صبغة الميثيلين الزرقاء.',
                    descEn: 'Detecting micro-pinholes and heat-seal defects in Alu-PVC blisters, foil strips, and vials.',
                  },
                  {
                    color: 'text-blue-500',
                    titleAr: 'الأكياس والمعلبات الغذائية المعدلة جويّاً (MAP)',
                    titleEn: 'Food Flexible Pouches & MAP Packaging (ASTM D3078)',
                    descAr: 'التحقق من إحكام الإغلاق للعبوات الغذائية والأكياس المفرغة لمنع تسرب الأكسجين والرطوبة.',
                    descEn: 'Bubble emission leak testing for snack pouches, thermoformed trays, and vacuum-packed foods.',
                  },
                ];
              }
              if (instrumentId === 'generic_water_activity_meter') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'الأدوية الجافة والكبسولات والوقاية الميكروبية (USP <1112>)',
                    titleEn: 'Dry Pharmaceutical Stability & Capsule Integrity (USP <1112>)',
                    descAr: 'ضمان بقاء النشاط المائي < 0.60 aw لمنع نمو الفطور والبكتيريا ومراقبة هشاشة أغلفة الجيلاتين.',
                    descEn: 'Justifying reduced microbial testing below aw 0.60 and optimizing gelatin capsule shell moisture.',
                  },
                  {
                    color: 'text-amber-500',
                    titleAr: 'الأغذية المجففة والتوابل ومستحضرات التجميل (ISO 18787)',
                    titleEn: 'Dry Foods, Confectionery & Cosmetic Preservation',
                    descAr: 'منع تكتل الحليب المجفف وتزنخ الدهون وهجرة الرطوبة في الكيك والحبوب والمراهم.',
                    descEn: 'Preventing powder caking, crispness loss, lipid oxidation, and spoilage per ISO 18787 / AOAC 978.18.',
                  },
                ];
              }
              if (instrumentId === 'generic_capillary_viscometer') {
                return [
                  {
                    color: 'text-amber-500',
                    titleAr: 'الزيوت البترولية والوقود وزيوت التشحيم (ASTM D445)',
                    titleEn: 'Petrochemical Lubricating Oils, Diesel & Jet Fuel (ASTM D445)',
                    descAr: 'تعيين اللزوجة الكينماتيكية المرجعية عند 40 °C و 100 °C ومؤشر اللزوجة VI لتصنيف SAE.',
                    descEn: 'Reference kinematic viscosity (cSt) at 40 °C / 100 °C for SAE grading and engine oil degradation check.',
                  },
                  {
                    color: 'text-emerald-500',
                    titleAr: 'البوليمرات الدوائية والسواغات المخففة (USP <911>)',
                    titleEn: 'Dilute Polymer K-Value & Intrinsic Viscosity (USP <911>)',
                    descAr: 'توصيف الوزن الجزيئي وقيمة K للبوفيدون PVP ومشتقات السليلوز HPMC والديكستران.',
                    descEn: 'Compendial molecular weight / K-value determination of PVP, HPMC, CMC, and parenteral dextrans.',
                  },
                ];
              }
              if (instrumentId === 'generic_osmometer') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'المحاليل الوريدية والقطرات العينية الدوائية (USP <785>)',
                    titleEn: 'Parenteral & Ophthalmic Isotonicity Control (USP <785>)',
                    descAr: 'التحقق من تساوي التوتر الفيزيولوجي (270–310 mOsm/kg) لمنع انحلال الدم وتهيج العين.',
                    descEn: 'Verifying isotonicity of IV fluids, eye drops, and ultrafiltered biologics on 20 µL aliquots.',
                  },
                  {
                    color: 'text-rose-500',
                    titleAr: 'المختبرات السريرية والمشروبات الرياضية (USP <785>)',
                    titleEn: 'Clinical Serum/Urine Osmolality & Beverage QC',
                    descAr: 'تقييم الفجوة الأسموزية في المصل لكشف الكحوليات السامة ومراقبة مشروبات الإماهة.',
                    descEn: 'Detecting toxic alcohols via clinical serum osmolal gap and profiling isotonic sports drinks.',
                  },
                ];
              }
              if (instrumentId === 'generic_powder_flow_tester') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'تصنيع الأقراص والكبسولات والانسيابية (USP <1174>)',
                    titleEn: 'Pharmaceutical Blending, Tablet Press & Capsule Filling',
                    descAr: 'قياس معدل السيلان عبر الفوهات وزاوية الراحة ≤ 35° لضمان تجانس وزن المضغوطات.',
                    descEn: 'Quantifying hopper discharge rate and Angle of Repose (≤ 35°) to prevent tablet weight scatter.',
                  },
                  {
                    color: 'text-amber-500',
                    titleAr: 'المساحيق الغذائية والكيماويات والحفازات (ISO 4324)',
                    titleEn: 'Dairy/Food Powders, Detergents & Resin Pellets',
                    descAr: 'اختبار سلاسة تدفق مسحوق الحليب والبهارات والحبيبات البوليمرية في خطوط التعبئة.',
                    descEn: 'Ensuring reliable auger-filler flow of dry food powders, pigments, and catalyst granules.',
                  },
                ];
              }
              if (instrumentId === 'generic_helium_pycnometer') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'الكثافة الحقيقية للأدوية ومسامية الأقراص (USP <699>)',
                    titleEn: 'Pharmaceutical True Density & Tablet Porosity (USP <699>)',
                    descAr: 'تحديد الكثافة الهيكلية الصافية لمتابعة تعدد الأشكال البلورية والجزء الصلب للأقراص.',
                    descEn: 'Measuring true skeletal density to compute compaction solid fraction and monitor polymorphism.',
                  },
                  {
                    color: 'text-amber-500',
                    titleAr: 'البتروكيماويات، الحفازات، البطاريات والرغوات (ASTM B923)',
                    titleEn: 'Refining Catalysts, Carbon Blacks, Foams & Electrodes',
                    descAr: 'فحص غير متلف للزيوليت، مساحيق المعادن، مواد البطاريات، ومحتوى الخلايا المغلقة.',
                    descEn: 'Non-destructive skeletal density of catalysts, metal powders (ASTM B923), and closed-cell foams.',
                  },
                ];
              }
              if (instrumentId === 'generic_subvisible_particle_counter') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'الحقن الوريدية والبيولوجيا والقطرات العينية (USP <788> / <789>)',
                    titleEn: 'Parenteral & Ophthalmic Particulate Release (USP <788>)',
                    descAr: 'التحقق الإلزامي من حدود الجسيمات غير المرئية ≥ 10 µm و ≥ 25 µm قبل إطلاق الحقن.',
                    descEn: 'Compendial release of injectable SVP/LVP vials and biologics ensuring ≤ 6000 / ≤ 600 limits.',
                  },
                  {
                    color: 'text-blue-500',
                    titleAr: 'الزيوت الهيدروليكية والتوربينات والمياه النقية (ISO 4406)',
                    titleEn: 'Hydraulic Oil ISO 4406 Cleanliness & Ultrapure Water',
                    descAr: 'إصدار رموز التلوث الثلاثية (4/6/14 µm) لزيوت المصافي والتوربينات وماء الحقن WFI.',
                    descEn: 'Grading turbine/hydraulic oil cleanliness codes (ISO 4406) and purified water filtration quality.',
                  },
                ];
              }
              if (instrumentId === 'generic_torque_seal_tester') {
                return [
                  {
                    color: 'text-emerald-500',
                    titleAr: 'أغطية الأمان والأقراص الحساسة للرطوبة (USP <671> / D2063)',
                    titleEn: 'Bottle Closure Torque & Child-Resistant Caps (USP <671>)',
                    descAr: 'مراقبة عزم الإحكام والفتح وكسر طوق الضمان لمنع ارتخاء الأغطية أو تسرب الرطوبة.',
                    descEn: 'Verifying application/removal torque and tamper-evident band break on pharma & chemical bottles.',
                  },
                  {
                    color: 'text-blue-500',
                    titleAr: 'لحام البليستر والأكياس الغذائية وسماكة القصدير (ASTM F88)',
                    titleEn: 'ASTM F88 Heat-Seal Peel Strength & Foil Thickness QC',
                    descAr: 'قياس قوة قشر شرائط 15 mm ومطابقة سماكة رقائق الألمنيوم وPVC في خطوط التغليف.',
                    descEn: 'Quantifying heat-seal strength (N/15mm) for Alu-PVC blisters, retort food pouches, and medical packs.',
                  },
                ];
              }
              if (instrumentId === 'generic_pour_cloud_point') {
                return [
                  {
                    color: 'text-sky-500',
                    titleAr: 'اعتماد الديزل الشتوي ووقود الطائرات (ASTM D2500 / D6371)',
                    titleEn: 'Winter Diesel Cold Flow, CFPP & Jet Fuel Wax QC',
                    descAr: 'التحقق من عدم انسداد فلاتر الشاحنات والآليات عند درجات الحرارة المنخفضة وتحسين جرعات المضافات.',
                    descEn: 'Ensuring diesel operability via CFPP (< −15 °C), Cloud Point, and Pour Point release testing.',
                  },
                  {
                    color: 'text-amber-500',
                    titleAr: 'زيوت التشحيم الأساسية والوقود الحيوي والديزل البحري (ASTM D97)',
                    titleEn: 'Lubricants, Hydraulic Oils & Biodiesel B20/B100 Cold-Flow',
                    descAr: 'ضمان سيولة زيوت المحركات والهيدروليك والـ FAME عند التخزين البارد دون تجمد الشمع.',
                    descEn: 'Validating pumpability and cold-start fluidity of base oils, lubricants, and biodiesel blends.',
                  },
                ];
              }
              if (instrumentId === 'generic_rvp_vapor_pressure') {
                return [
                  {
                    color: 'text-sky-500',
                    titleAr: 'ضبط تطاير البنزين الصيفي والشتوي ومزج الإيثانول (ASTM D5191)',
                    titleEn: 'Gasoline Seasonal Volatility & E10/E85 Blending Control',
                    descAr: 'مراقبة حدود ضغط البخار DVPE (كبح تبخر الـ VOC صيفاً وضمان التشغيل البارد شتاءً في المصافي).',
                    descEn: 'Balancing summer EPA VOC vapor limits against winter cold-start volatility for reformulated gasoline.',
                  },
                  {
                    color: 'text-amber-500',
                    titleAr: 'نقل النفط الخام والمكثفات عبر الأنابيب والناقلات (ASTM D6377)',
                    titleEn: 'Crude Oil, Condensate & Tanker Loading Safety QC',
                    descAr: 'منع مخاطر الضغط الزائد والتفجير الغازي في خزانات التخزين والناقلات البحرية وخطوط النقل.',
                    descEn: 'Verifying safe True Vapor Pressure and VPCR₄ thresholds prior to railcar, pipeline, and marine loading.',
                  },
                ];
              }
              // Default / Weight Variation Balance
              return [
                {
                  color: 'text-emerald-500',
                  titleAr: 'تجانس وزن المضغوطات والكبسولات (USP <905>)',
                  titleEn: 'Solid Dosage Mass Uniformity & IPC (USP <905>)',
                  descAr: 'التحقق الإحصائي الآلي من تجانس وزن 20 قرصاً أو كبسولة على خطوط الكبس والتغليف الدوائي.',
                  descEn: 'Automated 20-unit tablet/capsule mass variation and Acceptance Value control at press turrets.',
                },
                {
                  color: 'text-blue-500',
                  titleAr: 'ضبط صافي أوزان العبوات الغذائية والمكملات',
                  titleEn: 'Nutraceutical & Packaged Food Net-Weight QC',
                  descAr: 'مراقبة التفاوت المسموح للأظرف الفوارة وأقراص المكملات والعبوات الغذائية الخفيفة.',
                  descEn: 'Statistical net-weight checkweighing for sachets, effervescent tablets, and supplement capsules.',
                },
              ];
            };

            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {getAppCards().map((card, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-4 rounded-xl space-y-2"
                  >
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Award className={`w-4 h-4 ${card.color}`} />
                      <span>{isArabic ? card.titleAr : card.titleEn}</span>
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {isArabic ? card.descAr : card.descEn}
                    </p>
                  </div>
                ))}
              </div>
            );
          })()}

          {activeTab === 'compliance' && (
            <div className="bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 p-5 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>{isArabic ? 'الامتثال للمعايير الدستورية والدولية' : 'Pharmacopeial & International Compliance'}</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-center">
                <div className="bg-white dark:bg-white/5 p-3 rounded-xl border border-slate-200 dark:border-white/10 font-bold text-slate-800 dark:text-slate-200">
                  USP / NF
                </div>
                <div className="bg-white dark:bg-white/5 p-3 rounded-xl border border-slate-200 dark:border-white/10 font-bold text-slate-800 dark:text-slate-200">
                  EP (Ph. Eur.)
                </div>
                <div className="bg-white dark:bg-white/5 p-3 rounded-xl border border-slate-200 dark:border-white/10 font-bold text-slate-800 dark:text-slate-200">
                  FDA 21 CFR Part 11
                </div>
                <div className="bg-white dark:bg-white/5 p-3 rounded-xl border border-slate-200 dark:border-white/10 font-bold text-slate-800 dark:text-slate-200">
                  ISO 17025 / ASTM
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
