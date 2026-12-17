import React, { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  Flame,
  Wind,
  Gauge,
  Thermometer,
  ShieldAlert,
  Fuel,
  Wine,
  Sparkles,
  TreePine,
  Pill,
  Scale,
  CheckCircle2,
  Layers,
  Activity,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { CategoryTheme } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode?: boolean;
  theme: CategoryTheme;
}

export const GcOverviewModal: React.FC<Props> = ({
  isOpen,
  onClose,
  isArabic,
  isDarkMode = false,
  theme,
}) => {
  const [activeTab, setActiveTab] = useState<'definition' | 'applications' | 'comparison'>('definition');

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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        dir={isArabic ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl border-2 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 select-none ${
          isDarkMode
            ? 'bg-[#0A1422] text-slate-100 border-slate-700'
            : 'bg-white text-slate-900 border-[#CBD5E1]'
        }`}
        style={{ borderColor: theme.primary }}
      >
        {/* HEADER */}
        <div
          className="p-4 sm:p-6 text-white flex items-center justify-between shadow-xs shrink-0"
          style={{ backgroundColor: theme.primary }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white shrink-0 shadow-xs">
              <Flame className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-white/25 px-2 py-0.5 rounded text-white">
                  {isArabic ? 'الدليل العلمي الشامل' : 'Comprehensive Scientific Guide'}
                </span>
                <span className="text-[10px] font-bold text-amber-300 bg-black/20 px-2 py-0.5 rounded">
                  GC / GC-MS Instrumentation
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white mt-1 leading-snug">
                {isArabic
                  ? 'كروماتوغرافيا الغاز (GC): التعريف والمبدأ والتطبيقات الميدانية'
                  : 'Gas Chromatography (GC): Scientific Principle & Applications'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TABS SELECTOR */}
        <div
          className={`flex items-center border-b px-4 sm:px-6 shrink-0 gap-2 overflow-x-auto ${
            isDarkMode ? 'border-slate-800 bg-[#0E1A2D]' : 'border-slate-200 bg-slate-50'
          }`}
        >
          <button
            onClick={() => setActiveTab('definition')}
            className={`py-3 px-3 sm:px-4 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
              activeTab === 'definition'
                ? 'border-current text-[#28B8D4]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
            style={{ color: activeTab === 'definition' ? theme.primary : undefined }}
          >
            <BookOpen className="w-4 h-4" />
            <span>{isArabic ? 'التعريف ومبدأ الفصل الغازي' : 'Definition & Separation Principle'}</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`py-3 px-3 sm:px-4 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
              activeTab === 'applications'
                ? 'border-current text-[#28B8D4]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
            style={{ color: activeTab === 'applications' ? theme.primary : undefined }}
          >
            <Fuel className="w-4 h-4" />
            <span>{isArabic ? 'التطبيقات الصناعية والمخبرية' : 'Industrial & Clinical Applications'}</span>
          </button>

          <button
            onClick={() => setActiveTab('comparison')}
            className={`py-3 px-3 sm:px-4 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
              activeTab === 'comparison'
                ? 'border-current text-[#28B8D4]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
            style={{ color: activeTab === 'comparison' ? theme.primary : undefined }}
          >
            <Layers className="w-4 h-4" />
            <span>{isArabic ? 'مقارنة شاملة (GC مقابل HPLC)' : 'Comparison: GC vs. HPLC'}</span>
          </button>
        </div>

        {/* MODAL BODY */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 text-sm leading-relaxed space-y-6">
          {/* TAB 1: DEFINITION & SEPARATION PRINCIPLE */}
          {activeTab === 'definition' && (
            <div className="space-y-6">
              {/* PRIMARY SCIENTIFIC DEFINITION BOX */}
              <div
                className={`p-4 sm:p-5 rounded-xl border ${
                  isDarkMode
                    ? 'bg-gradient-to-br from-cyan-950/30 to-indigo-950/20 border-cyan-800/40 text-slate-200'
                    : 'bg-gradient-to-br from-cyan-50/70 to-blue-50/50 border-cyan-200 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Wind className="w-5 h-5 text-[#28B8D4]" />
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {isArabic
                      ? 'ما هي كروماتوغرافيا الغاز (Gas Chromatography - GC)؟'
                      : 'What is Gas Chromatography (GC)?'}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed">
                  {isArabic
                    ? 'كروماتوغرافيا الغاز (GC) هي تقنية تحليلية وفيزيائية-كيميائية رفيعة المستوى تُستخدم لفصل وتحديد كميات المركبات الكيميائية المتطايرة (Volatile) وشبه المتطايرة (Semi-Volatile) القابلة للتبخير دون أن تتفكك حرارياً. تعتمد التقنية على طورين أساسيين: طور متحرك غازي خامل (Carrier Gas) مثل الهيليوم أو النيتروجين أو الهيدروجين، وطور ساكن سائل أو بوليمري مرتبط كيميائياً على الجدار الداخلي لعمود شعري فائق الدقة (Capillary Column).'
                    : 'Gas Chromatography (GC) is a premier physical-chemical analytical technique utilized to separate, identify, and quantify volatile and semi-volatile compounds that can vaporize without thermal decomposition. It relies on an inert gaseous mobile phase (carrier gas: He, N2, or H2) and a microscopically thin stationary liquid film chemically bonded inside a capillary column.'}
                </p>
              </div>

              {/* HOW SEPARATION OCCURS */}
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#28B8D4]" />
                  {isArabic ? 'كيف يحدث الفصل داخل العمود الشعري؟' : 'Separation Thermodynamics & Flow'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div
                    className={`p-3.5 rounded-xl border ${
                      isDarkMode ? 'bg-[#122033] border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="font-bold text-amber-500 mb-1 flex items-center gap-1.5">
                      <Thermometer className="w-4 h-4" />
                      <span>{isArabic ? '1. ضغط البخار ودرجة الغليان' : '1. Vapor Pressure & Boiling Point'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">
                      {isArabic
                        ? 'المركبات ذات درجات الغليان المنخفضة وضغط البخار العالي تقضي وقتاً أطول في الطور الغازي المتحرك، وبالتالي تخرج من العمود أسرع من المركبات الثقيلة.'
                        : 'Analytes with higher vapor pressures and lower boiling points partition preferentially into the gas phase, eluting earlier than heavy compounds.'}
                    </p>
                  </div>

                  <div
                    className={`p-3.5 rounded-xl border ${
                      isDarkMode ? 'bg-[#122033] border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="font-bold text-cyan-500 mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      <span>{isArabic ? '2. التجاذب القطبي مع الطور الساكن' : '2. Polarity & Partition Coefficient'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">
                      {isArabic
                        ? 'تتفاعل المركبات مع الطور الساكن (مثل البولي سيلوكسان أو البولي إيثيلين جلايكول) بقوى فاندرفال والروابط القطبية، مما يؤخر المركبات المتجاذبة مع الطور الساكن.'
                        : 'Chemical affinity (dispersive, dipole, and hydrogen bonding) with the stationary phase governs differential retention times.'}
                    </p>
                  </div>

                  <div
                    className={`p-3.5 rounded-xl border ${
                      isDarkMode ? 'bg-[#122033] border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="font-bold text-emerald-500 mb-1 flex items-center gap-1.5">
                      <Gauge className="w-4 h-4" />
                      <span>{isArabic ? '3. البرمجة الحرارية للفرن' : '3. Oven Temperature Programming'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">
                      {isArabic
                        ? 'يبدأ التحليل بحرارة منخفضة لفصل المركبات السريعة، ثم يرتفع الفرن بمعدل مبرمج (10-30°C/دقيقة) لإخراج المركبات الثقيلة بقمم حادة ومتناظرة.'
                        : 'Temperature ramping accelerates strongly retained analytes, compressing run times and sharpening peak resolution.'}
                    </p>
                  </div>

                  <div
                    className={`p-3.5 rounded-xl border ${
                      isDarkMode ? 'bg-[#122033] border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="font-bold text-indigo-400 mb-1 flex items-center gap-1.5">
                      <Flame className="w-4 h-4" />
                      <span>{isArabic ? '4. الكشف والتكامل الرقمي (FID / MS)' : '4. Detection & Quantitation'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">
                      {isArabic
                        ? 'يكتشف كاشف تأين اللهب (FID) احتراق الكربون، أو يحدد مطياف الكتلة (MS) البصمة الطيفية للمركب (m/z) مع مطابقة فورية بمكتبات NIST.'
                        : 'FID combusts carbons generating picoampere signals (10^7 linearity), while Mass Spec provides unambiguous identification.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* CORE ADVANTAGES */}
              <div
                className={`p-4 rounded-xl border ${
                  isDarkMode ? 'bg-[#0E1A2D] border-slate-700' : 'bg-white border-slate-200'
                }`}
              >
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  {isArabic ? 'مزايا تقنية كروماتوغرافيا الغاز' : 'Key Advantages of Gas Chromatography'}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {[
                    isArabic ? 'كفاءة فصل استثنائية (أكثر من 100,000 صفيحة نظرية للعمود)' : 'Unrivaled separation efficiency (> 100,000 theoretical plates)',
                    isArabic ? 'حساسية هائلة للتراكيز النانوية (ppb وحتى femtogram في GC-MS)' : 'Trace sensitivity down to parts-per-billion and femtogram levels',
                    isArabic ? 'مدى خطي ديناميكي هائل لكاشف FID يصل إلى 10^7' : 'Extremely wide linear dynamic range (10^7) with FID',
                    isArabic ? 'أزمنة تحليل سريعة تتراوح بين بضع دقائق إلى نصف ساعة' : 'Fast analysis runtimes (typically 5 to 30 minutes)',
                    isArabic ? 'توافق مثالي مع مطياف الكتلة ومكتبات الأطياف العالمية (NIST)' : 'Seamless coupling to Mass Spectrometry (GC-MS / NIST libraries)',
                    isArabic ? 'استهلاك منخفض جداً للمذيبات مقارنة بتقنية HPLC' : 'Green chemistry with minimal solvent consumption compared to HPLC',
                  ].map((adv, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: APPLICATIONS */}
          {activeTab === 'applications' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isArabic
                  ? 'تعد كروماتوغرافيا الغاز الركيزة التحليلية الأولى في الصناعات البترولية، السموم الجنائية، والرقابة الدوائية والغذائية:'
                  : 'Gas Chromatography is the indispensable analytical backbone across petrochemical, forensic, food, and pharmaceutical industries:'}
              </p>

              {/* APP 1: PETROCHEMICALS & NATURAL GAS */}
              <div
                className={`p-4 rounded-xl border transition ${
                  isDarkMode ? 'bg-[#111E30] border-slate-700 hover:border-amber-500/50' : 'bg-white border-slate-200 hover:border-amber-400'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
                    <Fuel className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      {isArabic ? '1. الصناعات النفطية والبتروكيماويات والغاز الطبيعي' : '1. Petrochemical, Refinery & Natural Gas'}
                    </h4>
                    <span className="text-[10px] text-amber-500 font-mono">ASTM D2887 · GPA 2261 · Simulated Distillation</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isArabic
                    ? 'تحليل الغاز الطبيعي والغاز البترولي المسال (LPG)، تحديد نسب الهيدروكربونات الخفيفة والثقيلة (C1 إلى C40+)، اختبار التقطير المحاكي (Simulated Distillation) للنفط الخام، وفحص شوائب البنزين والتولوين والأوليفينات في وقود الطائرات والسيارات.'
                    : 'Analysis of natural gas and LPG, detailed hydrocarbon typing (C1 through C40+), simulated distillation (SimDist) of crude oil, and testing benzene/aromatic impurities in motor and aviation gasoline.'}
                </p>
              </div>

              {/* APP 2: FORENSIC TOXICOLOGY & BLOOD ALCOHOL */}
              <div
                className={`p-4 rounded-xl border transition ${
                  isDarkMode ? 'bg-[#111E30] border-slate-700 hover:border-rose-500/50' : 'bg-white border-slate-200 hover:border-rose-400'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/15 text-rose-500 flex items-center justify-center shrink-0">
                    <Wine className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      {isArabic ? '2. الطب الشرعي والسموم وفحص الكحول والمخدرات' : '2. Forensic Toxicology, Blood Alcohol & Doping'}
                    </h4>
                    <span className="text-[10px] text-rose-500 font-mono">Headspace GC-FID · WADA Anti-Doping · Forensic GC-MS</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isArabic
                    ? 'التعيين القضائي الدقيق لتركيز الكحول في الدم (Blood Alcohol Concentration BAC) باستخدام تقنية فضاء الرأس (Headspace GC-FID)، كشف المنشطات الرياضية، والتعرف القطعي على السموم الجنائية والمخدرات المتطايرة ونواتج تفكك المتفجرات وحرائق العمد.'
                    : 'Definitive forensic determination of Blood Alcohol Concentration (BAC) via automated Headspace GC-FID, Olympic WADA anti-doping screening, volatile poison identification, and arson accelerant detection.'}
                </p>
              </div>

              {/* APP 3: PHARMACEUTICAL RESIDUAL SOLVENTS */}
              <div
                className={`p-4 rounded-xl border transition ${
                  isDarkMode ? 'bg-[#111E30] border-slate-700 hover:border-cyan-500/50' : 'bg-white border-slate-200 hover:border-cyan-400'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                    <Pill className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      {isArabic ? '3. الرقابة الدوائية: المذيبات العضوية المتبقية' : '3. Pharmaceutical Residual Solvents (USP <467> / ICH Q3C)'}
                    </h4>
                    <span className="text-[10px] text-cyan-400 font-mono">ICH Q3C Class 1, 2 & 3 Solvents · Static Headspace</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isArabic
                    ? 'اختبار إلزامي دستورياً (USP <467>) لضمان خلو الأدوية والمواد الفعالة (APIs) من متبقيات المذيبات السامة المسرطنة من الصنف 1 (مثل البنزين ورابع كلوريد الكربون) والصنف 2 (كالأسيتونتريل والميثانول والكلوروفورم) عبر تقنية Headspace GC.'
                    : 'Mandatory pharmacopeial testing (USP <467>) measuring toxic manufacturing residual solvents in active pharmaceutical ingredients (APIs): Class 1 carcinogens (Benzene, CCl4), Class 2 (Methanol, Acetonitrile), and Class 3 solvents.'}
                </p>
              </div>

              {/* APP 4: FOOD, FLAVORS & ESSENTIAL OILS */}
              <div
                className={`p-4 rounded-xl border transition ${
                  isDarkMode ? 'bg-[#111E30] border-slate-700 hover:border-emerald-500/50' : 'bg-white border-slate-200 hover:border-emerald-400'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      {isArabic ? '4. سلامة الأغذية والنكهات والعطور والزيوت العطرية' : '4. Food Flavor, Fragrances & Essential Oils Profiling'}
                    </h4>
                    <span className="text-[10px] text-emerald-500 font-mono">FAME Analysis (Fatty Acids) · Terpenes · GC-O Olfactometry</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isArabic
                    ? 'توصيف البصمة الكيميائية للزيوت العطرية والنكهات، تحليل الأحماض الدهنية كاسترات ميثيلية (FAME)، فحص غش زيت الزيتون، كشف متبقيات المبيدات الحشرية الفوسفورية والكلورية، واختبار الروائح العطرية عبر كروماتوغرافيا الشم (GC-Olfactometry).'
                    : 'Chemical profiling of essential oils and terpenes, fatty acid methyl ester (FAME) nutritional analysis, detection of olive oil adulteration, organochlorine pesticide residue monitoring, and sensory GC-Olfactometry.'}
                </p>
              </div>

              {/* APP 5: ENVIRONMENTAL MONITORING */}
              <div
                className={`p-4 rounded-xl border transition ${
                  isDarkMode ? 'bg-[#111E30] border-slate-700 hover:border-teal-500/50' : 'bg-white border-slate-200 hover:border-teal-400'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/15 text-teal-400 flex items-center justify-center shrink-0">
                    <TreePine className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      {isArabic ? '5. المراقبة البيئية وجودة الهواء والملوثات' : '5. Environmental VOCs & Air Pollution Surveillance'}
                    </h4>
                    <span className="text-[10px] text-teal-400 font-mono">EPA Method 8260 / TO-15 · BTEX Monitoring · Greenhouse Gases</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isArabic
                    ? 'رصد المركبات العضوية المتطايرة في الهواء المحيط ومداخن المصانع (مزيج BTEX: بنزين، تولوين، إيثيل بنزين، زيلين)، قياس غازات الاحتباس الحراري (الميثان وأكسيد النيتروز)، وفحص عينات المياه الجوفية والتربة الملوثة بالهيدروكربونات.'
                    : 'Surveillance of airborne volatile organic compounds (BTEX in urban smog), stack emission compliance, greenhouse gas quantitation (CH4, N2O), and monitoring pesticide runoffs in soil and drinking water.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: COMPARISON GC VS HPLC */}
          {activeTab === 'comparison' && (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-xl border ${
                  isDarkMode ? 'bg-[#122033] border-slate-700' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[#28B8D4]" />
                  {isArabic ? 'متى نختار كروماتوغرافيا الغاز GC ومتى نختار HPLC؟' : 'When to choose GC vs. HPLC?'}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isArabic
                    ? 'القاعدة الذهبية في الكيمياء التحليلية: إذا كان المركب متطايراً ومستقراً حرارياً ووزنه الجزيئي أقل من 800-1000 Da، فإن GC هو الخيار الأسرع والأعلى كفاءة بفارق شاسع. أما إذا كان المركب كبيراً (بروتين، حمض نووي، بوليمر)، أو شديد القطبية، أو يتفكك بالحرارة، فإن HPLC هو الحل الوحيد.'
                    : 'The fundamental chromatographic rule: If your analyte is volatile, thermally stable, and below 800–1000 Da, GC offers vastly superior separation speed and theoretical plate resolution. If the analyte is large (proteins, biologics, polymers), ionic, non-volatile, or thermally labile, HPLC/UHPLC is required.'}
                </p>
              </div>

              {/* SIDE-BY-SIDE MATRIX TABLE */}
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-[#152336] text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                      <th className="p-3">{isArabic ? 'المعيار التحليلي' : 'Analytical Parameter'}</th>
                      <th className="p-3 text-cyan-600 dark:text-cyan-400">GC (كروماتوغرافيا الغاز)</th>
                      <th className="p-3 text-indigo-600 dark:text-indigo-400">HPLC (كروماتوغرافيا السائل)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                    <tr>
                      <td className="p-3 font-semibold">{isArabic ? 'الطور المتحرك (Mobile Phase)' : 'Mobile Phase'}</td>
                      <td className="p-3">{isArabic ? 'غاز خامل (هيليوم، هيدروجين، نيتروجين)' : 'Inert gas (Helium, Hydrogen, Nitrogen)'}</td>
                      <td className="p-3">{isArabic ? 'سوائل ومذيبات عضوية (ماء، ميثانول، أسيتونتريل)' : 'Liquid solvents (Water, Acetonitrile, MeOH)'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">{isArabic ? 'الوزن الجزيئي للعينة' : 'Molecular Weight Limits'}</td>
                      <td className="p-3">{isArabic ? 'منخفض عادة < 800 - 1000 Da' : 'Low (< 800 - 1000 Da)'}</td>
                      <td className="p-3">{isArabic ? 'غير محدود (من جزيئات صغيرة حتى بروتينات وأجسام مضادة)' : 'Unlimited (Small molecules to huge mAbs & DNA)'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">{isArabic ? 'شرط التطاير والحرارة' : 'Volatility & Thermal Stability'}</td>
                      <td className="p-3 text-amber-600 dark:text-amber-400 font-bold">
                        {isArabic ? 'إلزامي: يجب أن تتبخر العينة دون تفكك' : 'Mandatory: Must vaporize without thermal degradation'}
                      </td>
                      <td className="p-3">{isArabic ? 'غير مطلوب: يمكن تحليل المركبات الحساسة للحرارة' : 'Not required: Handles heat-sensitive biomolecules'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">{isArabic ? 'كفاءة العمود (عدد الصفائح الناتجة)' : 'Column Separation Efficiency'}</td>
                      <td className="p-3 font-bold text-emerald-600 dark:text-emerald-400">
                        {isArabic ? 'فائقة جداً: 50,000 إلى 200,000+ صفيحة (أعمدة 30-60 متر)' : 'Massive: 50,000 to 200,000+ plates (30-60m capillary)'}
                      </td>
                      <td className="p-3">{isArabic ? 'جيدة: 5,000 إلى 25,000 صفيحة (أعمدة 5-25 سم)' : 'Moderate: 5,000 to 25,000 plates (5-25cm columns)'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">{isArabic ? 'الكواشف الشائعة' : 'Primary Detectors'}</td>
                      <td className="p-3">{isArabic ? 'FID, GC-MS, TCD, ECD' : 'FID, GC-MS, TCD, ECD'}</td>
                      <td className="p-3">{isArabic ? 'UV-Vis, PDA, FLD, RI, LC-MS' : 'UV-Vis, PDA, FLD, RI, LC-MS'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">{isArabic ? 'الحاجة للاشتقاق الكيميائي (Derivatization)' : 'Derivatization Need'}</td>
                      <td className="p-3">
                        {isArabic
                          ? 'شائع للمركبات القطبية (سيللة الأحماض والسكريات)'
                          : 'Common for polar non-volatiles (Silylation, Alkylation)'}
                      </td>
                      <td className="p-3">{isArabic ? 'نادر (تُحقن العينات السائلة مباشرة)' : 'Rare (samples injected directly in solution)'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div
          className={`p-3 sm:p-4 border-t flex items-center justify-between shrink-0 text-xs ${
            isDarkMode ? 'border-slate-800 bg-[#0A1422]' : 'border-slate-200 bg-slate-50'
          }`}
        >
          <div className="flex items-center gap-2 text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>{isArabic ? 'معتمد وفق المواصفات القياسية ASTM & USP' : 'Compliant with ASTM & USP Chromatography Guidelines'}</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-white font-bold transition shadow-xs cursor-pointer"
            style={{ backgroundColor: theme.primary }}
          >
            {isArabic ? 'إغلاق الدليل' : 'Close Guide'}
          </button>
        </div>
      </div>
    </div>
  );
};
