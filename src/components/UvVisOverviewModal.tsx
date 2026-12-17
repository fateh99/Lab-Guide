import React, { useState, useEffect } from 'react';
import {
  X,
  Sun,
  Layers,
  Activity,
  CheckCircle2,
  Pill,
  Salad,
  Droplets,
  HeartPulse,
  Scale,
  Sparkles,
  ShieldCheck,
  Zap,
  Eye,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { CategoryTheme } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode?: boolean;
  theme: CategoryTheme;
}

export const UvVisOverviewModal: React.FC<Props> = ({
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
              <Sun className="w-5 h-5 text-cyan-200 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-white/25 px-2 py-0.5 rounded text-white">
                  {isArabic ? 'الدليل العلمي الشامل' : 'Comprehensive Scientific Guide'}
                </span>
                <span className="text-[10px] font-bold text-cyan-200 bg-black/20 px-2 py-0.5 rounded">
                  UV-Vis Double-Beam Spectrophotometry
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white mt-1 leading-snug">
                {isArabic
                  ? 'مطيافية الأشعة فوق البنفسجية والمرئية (UV-Vis): المبدأ والتطبيقات الدستورية'
                  : 'UV-Visible Spectrophotometry (UV-Vis): Principles & Pharmacopeial Analysis'}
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

        {/* NAVIGATION TABS */}
        <div
          className={`flex border-b text-xs font-bold shrink-0 ${
            isDarkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50'
          }`}
        >
          <button
            onClick={() => setActiveTab('definition')}
            className={`flex-1 py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'definition'
                ? 'border-cyan-500 text-cyan-500 bg-cyan-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{isArabic ? 'المبدأ الفيزيائي وقانون بير-لامبرت' : 'Principles & Beer-Lambert Law'}</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`flex-1 py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'applications'
                ? 'border-cyan-500 text-cyan-500 bg-cyan-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Pill className="w-4 h-4" />
            <span>{isArabic ? 'التطبيقات الصيدلانية ومراقبة الجودة' : 'Pharmaceutical & QC Applications'}</span>
          </button>

          <button
            onClick={() => setActiveTab('comparison')}
            className={`flex-1 py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'comparison'
                ? 'border-cyan-500 text-cyan-500 bg-cyan-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>{isArabic ? 'مقارنة: حزمة أحادية vs مزدوجة vs مصفوفة DAD' : 'Single vs Double-Beam vs DAD'}</span>
          </button>
        </div>

        {/* TAB CONTENTS */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeTab === 'definition' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Definition Banner */}
              <div
                className={`p-4 rounded-xl border flex gap-3 ${
                  isDarkMode ? 'bg-cyan-950/20 border-cyan-800/40' : 'bg-cyan-50 border-cyan-200'
                }`}
              >
                <Sun className="w-6 h-6 text-cyan-500 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm leading-relaxed">
                  <h3 className="font-bold text-cyan-600 dark:text-cyan-400 mb-1">
                    {isArabic ? 'ما هي مطيافية UV-Vis؟' : 'What is UV-Vis Spectrophotometry?'}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300">
                    {isArabic
                      ? 'مطيافية الأشعة فوق البنفسجية والمرئية هي تقنية امتصاصية جزيئية تقيس كمية الضوء الممتص بواسطة الجزيئات الحاوية على روابط باي غير مشبعة (π-electrons) أو أزواج إلكترونية غير رابطة (n-electrons). عند تسليط الضوء بين 190 و 1100 نانومتر، تنتقل الإلكترونات من المدارات الجزيئية الرابطة إلى المدارات المضادة للترابط، وتتناسب شدة الامتصاص طرداً مع تركيز المادة وفق قانون بير-لامبرت.'
                      : 'UV-Visible spectrophotometry is a molecular absorption technique that measures the attenuation of light passing through a sample. Monochromatic light (190–1100 nm) induces electronic transitions (π→π* and n→π*) in chromophores, with absorbance directly proportional to analyte concentration according to the Beer-Lambert law.'}
                  </p>
                </div>
              </div>

              {/* Beer-Lambert Law Equation Card */}
              <div
                className={`p-5 rounded-xl border ${
                  isDarkMode ? 'bg-[#0B1526] border-slate-700' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3 mb-4">
                  <h4 className="font-bold text-sm text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    <span>{isArabic ? 'المعادلة الأساسية: قانون بير - لامبرت (Beer-Lambert Law)' : 'Core Law: Beer-Lambert Equation'}</span>
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-bold">
                    USP &lt;857&gt; &amp; EP 2.2.25
                  </span>
                </div>

                <div className="text-center py-3 bg-white dark:bg-black/30 rounded-xl border border-slate-200 dark:border-slate-800 mb-4">
                  <div className="text-2xl sm:text-3xl font-mono font-black text-cyan-600 dark:text-cyan-400 tracking-wider">
                    A = -log₁₀(I / I₀) = ε · b · c
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    {isArabic
                      ? 'الامتصاصية (A) = معامل الامتصاص المولي (ε) × طول المسار الضوئي بالكوفيت (b) × التركيز المولي (c)'
                      : 'Absorbance (A) = Molar Absorptivity (ε) × Path Length (b = 1.000 cm) × Molar Concentration (c)'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/50 dark:bg-white/[0.02] border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-cyan-600 dark:text-cyan-400 block mb-1">
                      {isArabic ? 'شروط الانطباق الخطي (0.2 – 1.5 Abs):' : 'Linear Dynamic Range Constraints:'}
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'ينطبق القانون بدقة عند التراكيز المخففة (< 0.01 M) حيث لا يحدث تداخل كهروستاتيكي بين الجزيئات ولا تشتت ضوئي، مع شرط أحادية اللون الصارمة للضوء الساقط.'
                        : 'Accurate in dilute solutions (< 0.01 M) where inter-ionic interactions and refractive index changes are negligible, requiring strictly monochromatic light.'}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-white/50 dark:bg-white/[0.02] border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-cyan-600 dark:text-cyan-400 block mb-1">
                      {isArabic ? 'كوفيتات الكوارتز المتطابقة:' : 'Matched Quartz Cuvettes:'}
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'تستخدم كوفيتات الكوارتز المنصهر (Fused Silica) للأشعة فوق البنفسجية (< 340 nm) لأن الزجاج العادي والبلاستيك يمتصان الأشعة فوق البنفسجية بالكامل.'
                        : 'Fused silica quartz cells are mandatory below 340 nm because standard optical glass and plastic absorb UV radiation strongly.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4 Core Instrumental Modules */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                  {isArabic ? 'المكونات البصرية الأساسية لمطياف الحزمة المزدوجة:' : 'Double-Beam Optical Architecture Modules:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Sun className="w-4 h-4 text-amber-500" />
                      <span>{isArabic ? '1. المصابيح المزدوجة (D2 & Tungsten)' : '1. Dual Light Sources (D2 & W)'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'مصباح الديوتيريوم (190-380 nm) للمجال فوق البنفسجي، ومصباح التنغستن-هالوجين (340-1100 nm) للمجال المرئي مع مرآة تبديل آلية عند 340 nm.'
                        : 'Deuterium lamp (190–380 nm) for UV and tungsten-halogen lamp (340–1100 nm) for visible range with automated flip-mirror switching at 340 nm.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Layers className="w-4 h-4 text-cyan-500" />
                      <span>{isArabic ? '2. موحد اللون Czerny-Turner' : '2. Czerny-Turner Monochromator'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'شبكة حيود هولوغرافية 1200 خط/مم مع مرايا مقعرة وشقوق ضيقة (1.0 nm) لعزل الطول الموجي المطلوب بنقاوة بصرية تفوق 99.99% وتشتت طفيلي شبه منعدم.'
                        : '1200 lines/mm holographic blazed diffraction grating isolating target wavelengths with sub-nanometer spectral bandwidth.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Activity className="w-4 h-4 text-emerald-500" />
                      <span>{isArabic ? '3. المقسم الدوار (50 Hz Chopper)' : '3. 50 Hz Rotating Optical Chopper'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'قرص دوار بقطاعات عاكسة ونافذة يقسم الحزمة الضوئية بالتناوب 50 مرة في الثانية بين كوفيت العينة وكوفيت المرجع لحذف وميض المصباح وانجراف خط الأساس آنياً.'
                        : 'Rotating mirrored sector disk alternating light between sample and blank reference cells 50 times/sec for real-time drift compensation.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Eye className="w-4 h-4 text-purple-500" />
                      <span>{isArabic ? '4. الكواشف الضوئية (Silicon Diodes/PMT)' : '4. Photometric Detectors (Diodes/PMT)'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'صمامات سيليكونية ضوئية ثنائية أو مضاعف ضوئي PMT عالي الحساسية يحول الفوتونات الساقطة إلى تيار كهربائي متناهي الصغر مع معالجة رقمية DSP.'
                        : 'Low-noise matched silicon photodiodes or photomultiplier tubes converting transmitted photons to calibrated electrical absorbance signals.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-cyan-600 dark:text-cyan-400">
                    <Pill className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'التحليل الكمي الدوائي (Assay & Content Uniformity)' : 'Pharmaceutical Assay & Uniformity'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'التحليل الكمي للمواد الفعالة (APIs) في الأقراص والكبسولات والمحاليل الوريدية وفق دساتير الأدوية USP و EP و BP، والتحقق من تجانس المحتوى الدوائي بين الجرعات الفردية.'
                      : 'Precise quantitative assays of active pharmaceutical ingredients (APIs) in solid dosage forms, injectables, and syrups meeting USP/BP monograph standards.'}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-emerald-600 dark:text-emerald-400">
                    <Activity className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'فحوصات الانحلال الدوائي (In-Vitro Dissolution)' : 'In-Vitro Dissolution Rate Testing'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'الربط المباشر أو اليدوي مع أجهزة الانحلال (USP Apparatus I & II) لقياس معدل تحرر الدواء عبر الزمن، وهو المعيار الأساسي لإثبات التكافؤ الحيوي وضمان امتصاص الدواء.'
                      : 'Quantifying dissolution release kinetics across multiple timepoints from USP dissolution baths to ensure proper bioequivalence.'}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-purple-600 dark:text-purple-400">
                    <HeartPulse className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'البيوتكنولوجي ونقاوة الأحماض النووية والبروتينات' : 'Biopharma DNA / RNA / Protein Purity'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'قياس نسبة الامتصاص A260/A280 للتحقق من خلو عينات الحمض النووي (DNA/RNA) من التلوث البروتيني، وقياس تراكيز البروتينات واللقاحات عند 280 نانومتر (طيف التريبتوفان والتيروزين).'
                      : 'Assessing DNA/RNA purity via A260/A280 ratios and total protein quantification at 280 nm in biopharmaceutical development.'}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-amber-600 dark:text-amber-400">
                    <Salad className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'الأغذية ومياه الشرب والمراقبة البيئية' : 'Food, Beverage & Environmental Water'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'فحص النترات والفوسفات والمعادن النزرة في مياه الشرب، وقياس المواد الملونة، ومضادات الأكسدة، وحساب رقم البيروكسيد في الزيوت النباتية.'
                      : 'Monitoring nitrates, nitrites, and phosphates in drinking water, as well as colorants and peroxide values in edible vegetable oils.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'comparison' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div
                className={`p-4 rounded-xl border overflow-x-auto ${
                  isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <table className="w-full text-start text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 font-mono">
                      <th className="pb-3 text-start">{isArabic ? 'الخاصية / المعيار' : 'Feature / Criterion'}</th>
                      <th className="pb-3 text-start text-slate-600 dark:text-slate-400">{isArabic ? 'أحادي الحزمة (Single-Beam)' : 'Single-Beam'}</th>
                      <th className="pb-3 text-start text-cyan-600 dark:text-cyan-400 font-bold">{isArabic ? 'مزدوج الحزمة (Double-Beam)' : 'Double-Beam (Current)'}</th>
                      <th className="pb-3 text-start text-purple-600 dark:text-purple-400">{isArabic ? 'مصفوفة الصمامات (DAD / Array)' : 'Photodiode Array (DAD)'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 leading-relaxed">
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'تصحيح وميض المصباح' : 'Lamp Drift Correction'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'يدوي (يتطلب معايرة دورية للبلانك)' : 'Manual (requires re-blanking)'}</td>
                      <td className="py-2.5 font-bold text-cyan-600 dark:text-cyan-400">{isArabic ? 'آني متزامن 50Hz عبر كوفيت المرجع' : 'Real-time 50Hz dynamic correction'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'إلكتروني برمجياً' : 'Electronic software correction'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'سرعة المسح الطيفي' : 'Spectral Scan Speed'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'متوسطة (100 - 1000 nm/min)' : 'Moderate (100–1000 nm/min)'}</td>
                      <td className="py-2.5 font-bold text-cyan-600 dark:text-cyan-400">{isArabic ? 'عالية ومثالية للمسح الدقيق' : 'Fast with high precision'}</td>
                      <td className="py-2.5 text-purple-600 dark:text-purple-400 font-bold">{isArabic ? 'فائقة السرعة (< 0.1 ثانية لكامل الطيف)' : 'Ultra-fast (< 0.1s full spectrum)'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'دقة واستقرار خط الأساس' : 'Baseline Stability'}</td>
                      <td className="py-2.5 text-slate-500">± 0.002 Abs / h</td>
                      <td className="py-2.5 font-bold text-cyan-600 dark:text-cyan-400">&lt; 0.0002 Abs / h (فائق الاستقرار)</td>
                      <td className="py-2.5 text-slate-500">± 0.001 Abs / h</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'دقة الطول الموجي' : 'Wavelength Resolution'}</td>
                      <td className="py-2.5 text-slate-500">2.0 - 5.0 nm</td>
                      <td className="py-2.5 font-bold text-cyan-600 dark:text-cyan-400">0.5 - 1.0 nm (دقة دستورية عالية)</td>
                      <td className="py-2.5 text-slate-500">1.0 - 2.0 nm (حسب حجم البيكسل)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'التكلفة والصيانة' : 'Cost & Maintenance'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'اقتصادي جداً وبسيط' : 'Low cost, simple'}</td>
                      <td className="py-2.5 font-bold text-cyan-600 dark:text-cyan-400">{isArabic ? 'متوسط / المعيار الذهبي لمختبرات الرقابة' : 'Moderate / Gold standard in QC'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'مرتفع، لا توجد أجزاء متحركة' : 'High, zero moving parts'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div
          className={`p-4 border-t flex items-center justify-between shrink-0 ${
            isDarkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>USP &lt;857&gt; &bull; EP 2.2.25 &bull; 21 CFR Part 11 Certified</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-white text-xs font-bold transition shadow-sm hover:scale-[1.02] cursor-pointer"
            style={{ backgroundColor: theme.primary }}
          >
            {isArabic ? 'إغلاق الدليل' : 'Close Guide'}
          </button>
        </div>
      </div>
    </div>
  );
};
