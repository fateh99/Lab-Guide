import React, { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  Zap,
  Droplets,
  Gauge,
  Thermometer,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Layers,
  Activity,
  ArrowRight,
  FlaskConical,
  Flame,
  Scale,
  Factory,
  Cpu,
  Pill,
  Salad,
  Eye,
  Wind,
} from 'lucide-react';
import { CategoryTheme } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode?: boolean;
  theme: CategoryTheme;
}

export const IcpOverviewModal: React.FC<Props> = ({
  isOpen,
  onClose,
  isArabic,
  isDarkMode = false,
  theme,
}) => {
  const [activeTab, setActiveTab] = useState<'definition' | 'comparison' | 'applications' | 'troubleshooting'>('definition');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md overflow-hidden animate-in fade-in duration-200"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div
        className={`relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-3xl shadow-2xl border overflow-hidden ${
          isDarkMode
            ? 'bg-[#0b1322] border-slate-700/80 text-slate-100'
            : 'bg-white border-slate-200 text-slate-800'
        }`}
      >
        {/* MODAL HEADER */}
        <div
          className="relative px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between"
          style={{
            background: isDarkMode
              ? 'linear-gradient(135deg, rgba(2, 132, 199, 0.25) 0%, rgba(147, 51, 234, 0.25) 100%)'
              : 'linear-gradient(135deg, rgba(2, 132, 199, 0.12) 0%, rgba(147, 51, 234, 0.12) 100%)',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-cyan-600 to-purple-600 text-white shadow-md">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-cyan-100 dark:bg-cyan-900/60 text-cyan-800 dark:text-cyan-300">
                  {isArabic ? 'تقنية التحليل الطيفي الذري' : 'ATOMIC & ISOTOPIC SPECTROMETRY'}
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-300">
                  {isArabic ? 'وحدة MS الإضافية متوفرة' : 'MS HYPHENATION READY'}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
                {isArabic
                  ? 'الدليل العلمي الشامل: مطياف البلازما ICP-OES وإضافة الكتلة ICP-MS'
                  : 'Scientific Comprehensive Guide: ICP-OES with ICP-MS Hyphenation'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TAB NAVIGATION */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('definition')}
            className={`flex items-center gap-1.5 px-4 py-2.5 border-b-2 transition-all cursor-pointer ${
              activeTab === 'definition'
                ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{isArabic ? 'التعريف وفيزياء البلازما' : 'Plasma Physics & Principles'}</span>
          </button>

          <button
            onClick={() => setActiveTab('comparison')}
            className={`flex items-center gap-1.5 px-4 py-2.5 border-b-2 transition-all cursor-pointer ${
              activeTab === 'comparison'
                ? 'border-purple-500 text-purple-600 dark:text-purple-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>{isArabic ? 'مقارنة ICP-OES مع إضافة ICP-MS' : 'ICP-OES vs ICP-MS Comparison'}</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`flex items-center gap-1.5 px-4 py-2.5 border-b-2 transition-all cursor-pointer ${
              activeTab === 'applications'
                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Factory className="w-4 h-4" />
            <span>{isArabic ? 'التطبيقات الصناعية والدوائية' : 'Industrial & Pharma Applications'}</span>
          </button>

          <button
            onClick={() => setActiveTab('troubleshooting')}
            className={`flex items-center gap-1.5 px-4 py-2.5 border-b-2 transition-all cursor-pointer ${
              activeTab === 'troubleshooting'
                ? 'border-amber-500 text-amber-600 dark:text-amber-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isArabic ? 'التشخيص وحل المشاكل وتأمين الشعلة' : 'Diagnostics & Interlocks'}</span>
          </button>
        </div>

        {/* MODAL CONTENT BODY */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6 text-sm">
          {/* TAB 1: DEFINITION & PLASMA PHYSICS */}
          {activeTab === 'definition' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Intro banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-900/20 via-blue-900/20 to-purple-900/20 border border-cyan-800/40 text-slate-200 space-y-2">
                <h3 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-400" />
                  <span>
                    {isArabic
                      ? 'ما هي البلازما المقترنة بالحث (ICP) ولماذا هي المعيار الذهبي؟'
                      : 'What is Inductively Coupled Plasma (ICP) & Why Is It the Gold Standard?'}
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {isArabic
                    ? 'البلازما هي الحالة الرابعة للمادة، وتتألف من غاز مؤين جزئياً يحوي أيونات موجبة وإلكترونات حرة. في جهاز ICP، يُستخدم تيار راديوي متناوب (27.12 أو 40.68 ميغاهرتز) يمر عبر ملف نحاسي ليولد مجالاً كهرومغناطيسياً فائق الشدة يؤين غاز الآرغون ويولد شعلة بدرجة حرارة تتراوح بين 6,000 و 10,000 كلفن (أعلى من حرارة سطح الشمس!). تؤدي هذه الحرارة الهائلة إلى التبخير والذرّة والتأين شبه الكامل لأي عنصر يدخل الشعلة، مما يقضي على معظم الروابط الكيميائية ويزيل التداخلات الكيميائية الشائعة في اللهب التقليدي.'
                    : 'Plasma is the fourth state of matter, comprising partially ionized argon gas with free electrons and positive ions. Sustained by an alternating radiofrequency magnetic field (27.12 or 40.68 MHz) through a water-cooled load coil, the ICP torch reaches core temperatures of 6,000 to 10,000 K (hotter than the surface of the Sun). This thermal energy instantly desolvates, atomizes, and ionizes incoming samples, dissociating refractory chemical bonds and eliminating matrix interferences that plague standard flame AAS.'}
                </p>
              </div>

              {/* Anatomy & Thermal Zones Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase">
                    <Activity className="w-4 h-4" />
                    <span>{isArabic ? '1. منطقة التسخين الأولي (PHZ)' : '1. Preheating Zone (PHZ)'}</span>
                  </div>
                  <h4 className="font-bold text-sm">~1,500 – 3,000 K</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'تقع في قاعدة الشعلة مباشرة فوق أنبوب الحقن؛ حيث يتبخر رذاذ المذيب في ميكروثوانٍ معدودة تاركاً دقائق صلبة مجهرية من الأملاح والعناصر.'
                      : 'Located immediately above the injector tip; solvent droplets evaporate in microseconds, desolvating liquid aerosols into dry salt micro-particulates.'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-orange-500 font-bold text-xs uppercase">
                    <Flame className="w-4 h-4" />
                    <span>{isArabic ? '2. منطقة الإشعاع الأولي (IRZ)' : '2. Initial Radiation Zone'}</span>
                  </div>
                  <h4 className="font-bold text-sm">~6,000 K</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'تتفكك الدقائق الصلبة وتتكسر جميع الروابط الكيميائية لتتحول إلى ذرات حرة في حالتها الأرضية وتبدأ في إطلاق إشعاعات الامتصاص والتفكك.'
                      : 'Dry particles dissociate into free ground-state atoms as intense collisions rupture all refractory molecular bonds.'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-500 font-bold text-xs uppercase">
                    <Sparkles className="w-4 h-4" />
                    <span>{isArabic ? '3. المنطقة التحليلية الأساسية (NAZ)' : '3. Normal Analytical Zone'}</span>
                  </div>
                  <h4 className="font-bold text-sm">~7,500 – 8,500 K</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'المنطقة المثالية للقياس (12-18 مم فوق الملف)؛ حيث تقفز الإلكترونات إلى مدارات مثارة وتصدر فوتونات OES، أو تفقد إلكتروناً لتشكل أيونات موجبة M+ تُسحب إلى MS.'
                      : 'The optimal sampling zone (12–18 mm above coil); electrons undergo atomic excitation for OES emission photons, and ionization into M+ cations for MS extraction.'}
                  </p>
                </div>
              </div>

              {/* Dual-View Optics Explanation */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-bold text-sm text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  <span>
                    {isArabic
                      ? 'تكنولوجيا الرؤية البصرية المزدوجة (Dual-View: Axial vs Radial)'
                      : 'Dual-View Optical Technology (Axial vs Radial Viewing)'}
                  </span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-800/30 space-y-1">
                    <span className="font-bold text-cyan-400">{isArabic ? 'الرؤية المحورية (Axial View):' : 'Axial View (Look Down Torch):'}</span>
                    <p className="text-slate-300 leading-relaxed">
                      {isArabic
                        ? 'توجه البصريات بطول القناة المركزية للشعلة، لتجمع الضوء على امتداد مسار 15 مم، مما يرفع الحساسية بمقدار 5 إلى 10 أضعاف ويوفر حدود كشف تحت مستوى ppb للعناصر النزرة السامة (الرصاص، الكادميوم، الزرنيخ).'
                        : 'Views down the central axis of the plasma, increasing optical path length and photon capture by 5–10x, providing sub-ppb detection limits for toxic trace metals.'}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1">
                    <span className="font-bold text-slate-300">{isArabic ? 'الرؤية القطرية (Radial View):' : 'Radial View (Look Across Torch):'}</span>
                    <p className="text-slate-300 leading-relaxed">
                      {isArabic
                        ? 'توجه البصريات عمودياً من الجانب، فترصد مقطعاً ضيقاً ذو إشعاع خلفية منخفض، مما يحمي الكاشف من الإشباع ويوسع المجال الديناميكي الخطي حتى نسب مئوية عالية (كالصوديوم والبوتاسيوم والحديد).'
                        : 'Views across the plasma cross-section, reducing matrix background and avoiding detector saturation, enabling linear calibration up to high percentage concentrations.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ICP-OES VS ICP-MS COMPARISON */}
          {activeTab === 'comparison' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-800/40 text-slate-200 space-y-2">
                <h3 className="text-base font-bold text-purple-400 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-purple-400" />
                  <span>
                    {isArabic
                      ? 'المقارنة المتعمقة بين جهاز ICP-OES وإضافة مطياف الكتلة ICP-MS'
                      : 'In-Depth Comparison: ICP-OES vs ICP-MS Hyphenation'}
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {isArabic
                    ? 'يتكامل جهاز ICP-OES مع إضافة ICP-MS ليقدما حلاً مخبرياً متكاملاً لا يُضاهى: حيث يتفوق ICP-OES في قياس العينات المعقدة ذات الأملاح العالية والتركيزات المرتفعة، بينما تنفرد إضافة ICP-MS بالحساسية القصوى للكشف عن الشوائب النزرة جداً (sub-ppt) وفصل النظائر الذرية.'
                    : 'The combination of ICP-OES and the ICP-MS add-on module creates an unmatched analytical powerhouse: ICP-OES excels at robust, high-matrix and high-concentration assays, while ICP-MS delivers extraordinary sub-ppt sensitivity and isotopic fingerprinting.'}
                </p>
              </div>

              {/* Head-to-Head Comparison Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-xs text-left rtl:text-right">
                  <thead className="bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider">
                    <tr>
                      <th className="p-3.5">{isArabic ? 'المعيار التحليلي' : 'Analytical Parameter'}</th>
                      <th className="p-3.5 text-cyan-600 dark:text-cyan-400">ICP-OES (Optical Emission)</th>
                      <th className="p-3.5 text-purple-600 dark:text-purple-400">ICP-MS (Mass Spectrometry Add-on)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                      <td className="p-3 font-semibold">{isArabic ? 'حدود الكشف النموذجية (LOD)' : 'Detection Limits (LOD)'}</td>
                      <td className="p-3 font-mono text-cyan-600 dark:text-cyan-400">0.1 – 10 ppb (µg/L)</td>
                      <td className="p-3 font-mono text-purple-600 dark:text-purple-400 font-bold">&lt; 0.1 – 10 ppt (ng/L) · 1000x More Sensitive</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                      <td className="p-3 font-semibold">{isArabic ? 'تحمل الأملاح الكلية (Total Dissolved Solids)' : 'Matrix / TDS Tolerance'}</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">{isArabic ? 'مرتفع جداً: حتى 25% – 30% TDS' : 'Very High: Up to 25% – 30% TDS'}</td>
                      <td className="p-3 text-amber-600 dark:text-amber-400">{isArabic ? 'حساس للملوحة: يفضل < 0.2% TDS' : 'Sensitive to Salt: Best at < 0.2% TDS (cone clogging)'}</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                      <td className="p-3 font-semibold">{isArabic ? 'المجال الديناميكي الخطي' : 'Linear Dynamic Range'}</td>
                      <td className="p-3">5 – 6 {isArabic ? 'مراتب أسية (ppb حتى %)' : 'orders of magnitude'}</td>
                      <td className="p-3 font-bold text-purple-600 dark:text-purple-400">9 – 10 {isArabic ? 'مراتب أسية (Pulse + Analog)' : 'orders of magnitude'}</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                      <td className="p-3 font-semibold">{isArabic ? 'تحليل النظائر المستقرة والمشعة' : 'Isotopic Ratio Analysis'}</td>
                      <td className="p-3 text-slate-400">{isArabic ? 'غير متوفر (يرصد الخطوط الذرية فقط)' : 'Not Possible (measures atomic photons only)'}</td>
                      <td className="p-3 text-purple-600 dark:text-purple-400 font-bold">{isArabic ? 'متوفر بدقة فائقة (206Pb/207Pb, 235U/238U)' : 'Fully Capable (Lead, Uranium, Boron isotopes)'}</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                      <td className="p-3 font-semibold">{isArabic ? 'طبيعة التداخلات الشائعة' : 'Common Interferences'}</td>
                      <td className="p-3">{isArabic ? 'تداخلات طيفية بصرية (تداخل أطوال الموجات)' : 'Spectral line overlaps (resolved by Echelle/IEC)'}</td>
                      <td className="p-3">{isArabic ? 'تداخلات كتلية متعددة الذرات (ArO+, ArCl+, ArAr+)' : 'Polyatomic isobars (resolved by He KED Collision Cell)'}</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                      <td className="p-3 font-semibold">{isArabic ? 'تكلفة التشغيل والاستهلاك' : 'Operational Cost & Consumables'}</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400">{isArabic ? 'اقتصادية (غاز آرغون وشعلة فقط)' : 'Economical (Argon gas + quartz torches)'}</td>
                      <td className="p-3 text-slate-300">{isArabic ? 'متوسطة إلى مرتفعة (مخاريط بلاتين ومضخات تخلية)' : 'Higher (Ni/Pt cones, roughing pumps, He gas)'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* CRC Collision Cell Callout */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                  <Zap className="w-4 h-4" />
                  <span>{isArabic ? 'كيف تتغلب إضافة MS على تداخلات البلازما؟ (Helium KED Cell)' : 'How the MS Add-on Conquers Plasma Interferences (Helium KED)'}</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isArabic
                    ? 'في مطيافية الكتلة، يشكل غاز الآرغون والأكسجين أيون 40Ar16O+ بكتلة 56 amu المتطابق تماماً مع نظير الحديد 56Fe+، وأيون 40Ar35Cl+ بكتلة 75 amu المتطابق مع الزرنيخ 75As+. تقوم خلية التصادم (CRC) بحقن غاز الهيليوم الخامل؛ وبما أن الأيونات متعددة الذرات أكبر حجماً، فإنها تصطدم أكثر بذرات الهيليوم وتفقد طاقتها الحركية بسرعة، فيقوم حاجز جهد كهربائي خلف الخلية برفضها، مفسحاً المجال لأيونات الحديد والزرنيخ الحقيقية بالمرور بنقاوة مطلقة.'
                    : 'Argon recombines with solvent oxygen to form 40Ar16O+ at mass 56, mimicking 56Fe+, and with chlorine to form 40Ar35Cl+ at mass 75, mimicking 75As+. The Octapole Collision/Reaction Cell (CRC) introduces inert Helium; because polyatomic interferences have larger collision cross-sections, they collide repeatedly and shed kinetic energy. A reverse voltage offset at the exit repels the slow polyatomics while letting fast analyte ions transit to the quadrupole.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: APPLICATIONS */}
          {activeTab === 'applications' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Environmental */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-500 font-bold text-xs">
                    <Droplets className="w-4 h-4" />
                    <span>{isArabic ? 'تحاليل المياه والبيئة (EPA 200.7 & 200.8)' : 'Environmental & Water Testing (EPA 200.7 / 200.8)'}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'الرصد المتزامن لجميع العناصر السامة والمعادن الثقيلة (الرصاص Pb، الزرنيخ As، الكادميوم Cd، الزئبق Hg، الكروم Cr) في مياه الشرب ومياه الصرف الصناعي والتربة وفق أشد المعايير البيئية العالمية.'
                      : 'Simultaneous quantification of toxic heavy metals (Pb, As, Cd, Hg, Cr, Ni, Cu, Zn) in drinking water, municipal wastewater, and soils in full compliance with US EPA 200.7 (OES) and EPA 200.8 (MS).'}
                  </p>
                </div>

                {/* 2. Pharma ICH Q3D */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-purple-500 font-bold text-xs">
                    <Pill className="w-4 h-4" />
                    <span>{isArabic ? 'الشوائب العنصرية في الأدوية (ICH Q3D & USP <232>/<233>)' : 'Pharma Elemental Impurities (ICH Q3D & USP <232>)'}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'قياس الشوائب العنصرية من الفئة 1 (Pb, Cd, As, Hg) والفئة 2A (V, Co, Ni) في المواد الفعالة الدوائية (APIs) والمستحضرات النهائية، حيث توفر إضافة MS حدود كشف دون ppb المطلوبة بالدستور الدوائي.'
                      : 'Testing Class 1 (Pb, Cd, As, Hg) and Class 2A (V, Co, Ni) elemental impurities in active pharmaceutical ingredients (APIs) and injectables down to strict Permitted Daily Exposure (PDE) limits.'}
                  </p>
                </div>

                {/* 3. Petrochemical */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-500 font-bold text-xs">
                    <Flame className="w-4 h-4" />
                    <span>{isArabic ? 'البتروكيماويات وزيوت التزليق (ASTM D5185)' : 'Petrochemical & Wear Metals in Oils (ASTM D5185)'}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'التحليل المباشر لمعادن احتكاك المحركات (الحديد، النحاس، الكروم، الرصاص) ومضافات الزيوت (الكالسيوم، الزنك، الفوسفور) في المذيبات العضوية (الكيروسين والأورغانيك) بسرعة تتجاوز عينة كل 30 ثانية.'
                      : 'Rapid direct determination of engine wear metals (Fe, Cu, Cr, Al, Pb) and detergent additives (Ca, Mg, Zn, P) in used lubricating oils diluted in kerosene within 30 seconds per sample.'}
                  </p>
                </div>

                {/* 4. Food Safety */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs">
                    <Salad className="w-4 h-4" />
                    <span>{isArabic ? 'سلامة الأغذية والمنتجات الزراعية' : 'Food Safety, Baby Food & Agriculture'}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'فحص أغذية الأطفال والحبوب والأسماك للكشف عن الزرنيخ غير العضوي وميثيل الزئبق والشوائب السامة، بالإضافة إلى قياس العناصر المغذية الكبرى والصغرى (الحديد والكالسيوم والمغنيسيوم).'
                      : 'Screening baby formulas, rice products, seafood, and dietary supplements for toxic arsenic, cadmium, and methylmercury traces alongside nutritional mineral fortification assays.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TROUBLESHOOTING & SAFETY */}
          {activeTab === 'troubleshooting' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-950/20 text-xs space-y-1.5">
                  <h4 className="font-bold text-red-400 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    <span>{isArabic ? '1. فشل إشعال البلازما (Plasma Ignition Failure)' : '1. Plasma Ignition Failure'}</span>
                  </h4>
                  <p className="text-slate-300 leading-relaxed">
                    {isArabic
                      ? 'الأسباب: انخفاض نقاوة غاز الآرغون، رطوبة داخل حجرة الشعلة، تسرب هواء من مصيدة تصريف حجرة الرذاذ، أو عطل في شرارة تسلا الأولية. الحل: طرد الغاز لمدة 15 دقيقة، التأكد من ملء مصيدة التصريف بالماء، والتحقق من تدفق غاز التبريد والمساعد.'
                      : 'Causes: Impure argon, moisture in the torch, dry drain U-tube allowing air intake, or faulty Tesla spark seed. Fix: Purge argon lines for 15 mins, prime the liquid waste drain trap, and verify 15 L/min coolant flow.'}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-amber-500/30 bg-amber-950/20 text-xs space-y-1.5">
                  <h4 className="font-bold text-amber-400 flex items-center gap-2">
                    <Thermometer className="w-4 h-4" />
                    <span>{isArabic ? '2. ارتفاع الطاقة المنعكسة لـ RF (High Reflected Power > 10 W)' : '2. High Reflected RF Power (> 10 W)'}</span>
                  </h4>
                  <p className="text-slate-300 leading-relaxed">
                    {isArabic
                      ? 'الأسباب: عدم استقرار معاوقة البلازما نتيجة إدخال مفاجئ لمذيبات عضوية، أو تآكل وتكلس أنبوب الحاقن. الحل: تفعيل شبكة المواءمة التلقائية، تقليل معدل ضخ العينة، واستخدام حاقن بقطر 1.0 مم للمذيبات العضوية مع إضافة غاز الأكسجين المساعد لمنع ترسب السخام.'
                      : 'Causes: Impedance mismatch due to sudden organic solvent loading, or carbon buildup on the injector. Fix: Re-tune auto-matching network, decrease peristaltic pump speed, and add 20–50 mL/min auxiliary oxygen to burn organic carbon.'}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-purple-500/30 bg-purple-950/20 text-xs space-y-1.5">
                  <h4 className="font-bold text-purple-400 flex items-center gap-2">
                    <Gauge className="w-4 h-4" />
                    <span>{isArabic ? '3. انسداد مخاريط واجهة MS (Interface Cone Clogging)' : '3. MS Interface Cone Orifice Clogging'}</span>
                  </h4>
                  <p className="text-slate-300 leading-relaxed">
                    {isArabic
                      ? 'الأسباب: إدخال عينات تحتوي على أملاح كلية ذائبة تفوق 0.2% TDS في نمط MS. الحل: إيقاف الشعلة، فك مخروط السحب والقشط، ونقعهما في حمض نيتريك مخفف 2% بالموجات فوق الصوتية، وتخفيف العينات مسبقاً بنسبة 1:10 أو استخدام نظام تخفيف الهباء الجوي (Aerosol Dilution).'
                      : 'Causes: Running sample matrices with >0.2% TDS directly into MS cones. Fix: Extinguish plasma, sonic clean Sampler/Skimmer cones in 2% HNO3 with Citranox, and apply in-line argon aerosol dilution.'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 flex items-center justify-between text-xs">
          <span className="text-slate-500">
            {isArabic
              ? 'موسوعة أجهزة التحليل المخبري الدقيقة · دليل ICP-OES / ICP-MS المتكامل'
              : 'Precision Analytical Instrumentation Guide · ICP-OES & ICP-MS Hyphenation'}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-semibold shadow-md transition-all cursor-pointer"
          >
            {isArabic ? 'إغلاق الدليل' : 'Close Guide'}
          </button>
        </div>
      </div>
    </div>
  );
};
