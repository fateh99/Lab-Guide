import React, { useState, useEffect } from 'react';
import {
  X,
  Radio,
  Layers,
  Activity,
  CheckCircle2,
  Pill,
  ShieldCheck,
  Scale,
  Sparkles,
  Zap,
  BookOpen,
  Eye,
  Thermometer,
  Boxes,
} from 'lucide-react';
import { CategoryTheme } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode?: boolean;
  theme: CategoryTheme;
}

export const RamanOverviewModal: React.FC<Props> = ({
  isOpen,
  onClose,
  isArabic,
  isDarkMode = false,
  theme,
}) => {
  const [activeTab, setActiveTab] = useState<'definition' | 'modalities' | 'applications' | 'comparison'>('definition');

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
              <Radio className="w-5 h-5 text-rose-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-white/25 px-2 py-0.5 rounded text-white">
                  {isArabic ? 'الدليل العلمي الشامل' : 'Comprehensive Scientific Guide'}
                </span>
                <span className="text-[10px] font-bold text-rose-200 bg-black/20 px-2 py-0.5 rounded">
                  Laser Raman Spectroscopy &amp; RMID
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white mt-1 leading-snug">
                {isArabic
                  ? 'مطيافية رامان الليزرية: التشتت غير المرن والبصمة الجزيئية المباشرة'
                  : 'Laser Raman Spectroscopy: Inelastic Scattering & Molecular Fingerprinting'}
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
          className={`flex border-b text-xs font-bold shrink-0 overflow-x-auto ${
            isDarkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50'
          }`}
        >
          <button
            onClick={() => setActiveTab('definition')}
            className={`py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer shrink-0 ${
              activeTab === 'definition'
                ? 'border-rose-500 text-rose-500 bg-rose-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{isArabic ? 'المبدأ الفيزيائي وإزاحة ستوكس' : 'Principles & Stokes Shift'}</span>
          </button>

          <button
            onClick={() => setActiveTab('modalities')}
            className={`py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer shrink-0 ${
              activeTab === 'modalities'
                ? 'border-rose-500 text-rose-500 bg-rose-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Boxes className="w-4 h-4" />
            <span>{isArabic ? 'جميع أنواع أجهزة رامان (7 أنواع)' : '7 Raman Modalities'}</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer shrink-0 ${
              activeTab === 'applications'
                ? 'border-rose-500 text-rose-500 bg-rose-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Pill className="w-4 h-4" />
            <span>{isArabic ? 'التطبيقات الصيدلانية ومستودعات RMID' : 'Pharma & Warehouse RMID'}</span>
          </button>

          <button
            onClick={() => setActiveTab('comparison')}
            className={`py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer shrink-0 ${
              activeTab === 'comparison'
                ? 'border-rose-500 text-rose-500 bg-rose-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>{isArabic ? 'مقارنة: رامان مقابل FTIR' : 'Raman vs FTIR'}</span>
          </button>
        </div>

        {/* TAB CONTENTS */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeTab === 'definition' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Definition Banner */}
              <div
                className={`p-4 rounded-xl border flex gap-3 ${
                  isDarkMode ? 'bg-rose-950/20 border-rose-800/40' : 'bg-rose-50 border-rose-200'
                }`}
              >
                <Radio className="w-6 h-6 text-rose-500 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm leading-relaxed">
                  <h3 className="font-bold text-rose-600 dark:text-rose-400 mb-1">
                    {isArabic ? 'ما هي مطيافية رامان الليزرية؟' : 'What is Laser Raman Spectroscopy?'}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300">
                    {isArabic
                      ? 'مطيافية رامان هي تقنية طيفية اهتزازية تعتمد على التشتت غير المرن (Inelastic Scattering) لفوتونات ضوء ليزري أحادي اللون. عند اصطدام فوتون الليزر بالسحابة الإلكترونية للجزيء، يخضع فوتون واحد من كل 10 ملايين فوتون لتغير في الطاقة ناتج عن استثارة اهتزازات جزيئية، وينبعث بتردد منزاح (إزاحة ستوكس Stokes Shift). هذا الانزياح يمنح بصمة كيميائية فائقة الدقة لا تتأثر بوجود الماء وتمكن من الفحص المباشر عبر الزجاج والبلاستيك دون أي تحضير للعينة.'
                      : 'Raman spectroscopy relies on the inelastic scattering of monochromatic laser photons by molecular bonds. Approximately 1 in 10⁷ incident photons exchanges vibrational energy with the molecule, scattering at a shifted frequency (Stokes shift). This provides an intrinsic chemical fingerprint with zero sample preparation, impervious to water interference, and capable of measuring directly through transparent packaging.'}
                  </p>
                </div>
              </div>

              {/* Physical Laws & Equation Card */}
              <div
                className={`p-5 rounded-xl border ${
                  isDarkMode ? 'bg-[#0B1526] border-slate-700' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3 mb-4">
                  <h4 className="font-bold text-sm text-rose-600 dark:text-rose-400 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    <span>{isArabic ? 'المعادلة الأساسية: إزاحة رامان وقابلية الاستقطاب' : 'Raman Shift & Polarizability Selection Rule'}</span>
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold">
                    USP &lt;858&gt; &amp; EP 2.2.48
                  </span>
                </div>

                <div className="text-center py-3 bg-white dark:bg-black/30 rounded-xl border border-slate-200 dark:border-slate-800 mb-4">
                  <div className="text-2xl sm:text-3xl font-mono font-black text-rose-600 dark:text-rose-400 tracking-wider">
                    Δν (cm⁻¹) = (1/λ₀ - 1/λ_Raman) · 10⁷
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    {isArabic
                      ? 'شرط الحدوث الفيزيائي لرامان: تغير في قابلية استقطاب السحابة الإلكترونية أثناء الاهتزاز (∂α / ∂q ≠ 0)'
                      : 'Raman Selection Rule: Vibration must induce a change in molecular polarizability (∂α / ∂q ≠ 0)'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/50 dark:bg-white/[0.02] border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-rose-600 dark:text-rose-400 block mb-1">
                      {isArabic ? 'قانون الشدة 1/λ⁴ واختيار الليزر:' : '1/λ⁴ Scattering Cross-Section Law:'}
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'تتناسب شدة رامان طرداً مع 1/λ⁴. ليزر 532 nm ينتج إشارة أقوى بـ 4.8 مرات من 785 nm، ولكن ليزر 785 nm هو المعيار الدوائي لتجنب الفلورة الذاتية للمواد الفعالة.'
                        : 'Scattering intensity scales with 1/λ⁴. 532 nm gives 4.8x stronger signal than 785 nm, but 785 nm NIR is preferred in pharma QC to suppress auto-fluorescence.'}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-white/50 dark:bg-white/[0.02] border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-rose-600 dark:text-rose-400 block mb-1">
                      {isArabic ? 'حجب ريليه فائق الانحدار (OD > 8):' : 'Ultra-Steep Rayleigh Notch Filter (OD > 8):'}
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'تشتت ريليه المرن أقوى بملايين المرات من رامان؛ لذلك تستخدم مرشحات بصرية عازلة تحجب ضوء الليزر بنسبة 99.999999% للسماح فقط لإشارات رامان بالوصول للكاشف.'
                        : 'Rayleigh scattering is 10⁷ times stronger; specialized optical notch filters block the laser wavelength by >8 optical density orders to reveal faint Raman peaks.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'modalities' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-2">
                {isArabic ? 'موديلات وأنواع أجهزة مطيافية رامان في مراقبة الجودة الدوائية:' : '7 Raman Modalities & Configurations in Pharmaceutical QC:'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl border border-rose-500/30 bg-rose-500/5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-rose-600 dark:text-rose-400">1. Confocal Raman Microscopy</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-500 font-bold">3D Mapping</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                    {isArabic
                      ? 'مجهر تباؤري بدقة أفقية دون 0.5 ميكرون لرسم خرائط توزع المادة الفعالة، وسماكة تغليف الحبوب، وتمييز الأشكال البلورية (Polymorphs).'
                      : 'Sub-micron 3D chemical mapping for API distribution, coating uniformity, and polymorph phase transitions.'}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">2. Handheld &amp; Portable RMID</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-600 font-bold">USP &lt;858&gt;</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                    {isArabic
                      ? 'أجهزة محمولة تعمل بالبطارية لفحص 100% من براميل المواد الأولية في مستودعات الأدوية عبر الأكياس دون فتحها أو تلويثها.'
                      : 'Battery-powered portable analyzers for 100% warehouse raw material container identification through packaging.'}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">3. Transmission Raman (TRS)</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-bold">Content Uniformity</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                    {isArabic
                      ? 'سبر الحجم الكلي الداخلي للأقراص السليمة لفحص تجانس المحتوى الدوائي (Content Uniformity) في ثوانٍ معدودة كبديل لـ HPLC.'
                      : 'Volumetric bulk sampling through whole intact tablets for ultra-fast non-destructive content uniformity testing.'}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">4. Surface-Enhanced Raman (SERS)</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-600 font-bold">Trace &amp; Picogram</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                    {isArabic
                      ? 'تضخيم إشارة رامان حتى 10¹⁴ مرة بواسطة جسيمات الذهب/الفضة النانوية لكشف الشوائب الجينية المسرطنة (النيتروزامينات).'
                      : 'Plasmonic enhancement multiplying Raman cross-sections up to 10¹⁴ for picogram detection of genotoxic nitrosamines.'}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">5. Spatially Offset Raman (SORS)</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 font-bold">Opaque Barriers</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                    {isArabic
                      ? 'جمع الإشارات بإزاحة مكانية لعزل طيف المحتوى الداخلي عبر الزجاجات المعتمة، وزجاجات العنبر الداكن، والأكياس الورقية.'
                      : 'Spatially offset photon collection isolating deep chemicals through opaque HDPE bottles and dark amber glass.'}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">6. FT-Raman (1064 nm)</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 font-bold">Zero Fluorescence</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                    {isArabic
                      ? 'إثارة بليزر 1064 نانومتر مع مقياس تداخل مايكلسون للقضاء التام على الفلورة في تحليل العينات البيولوجية والخلاصات الطبيعية.'
                      : 'Nd:YAG 1064 nm excitation coupled with Michelson interferometer eliminating fluorescence in colored natural products.'}
                  </p>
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
                  <div className="flex items-center gap-2 mb-2 text-rose-600 dark:text-rose-400">
                    <Pill className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'التحقق 100% من هوية المواد في المستودعات (RMID)' : '100% Raw Material ID in Warehouses'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'المعيار الذهبي الدستوري (USP <858> و EP 2.2.48): فحص كل برميل مادة خام وارد للمصنع عبر كيس البولي إيثيلين الداخلي دون فتح البرميل، مما يمنع أخطاء استبدال المواد والتلوث المتبادل.'
                      : 'Point-and-shoot non-invasive verification of incoming raw material containers through protective polyethylene liners, eliminating cross-contamination risk.'}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-cyan-600 dark:text-cyan-400">
                    <Sparkles className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'كشف وتمايز الأشكال البلورية (Polymorph Characterization)' : 'API Polymorphic Fingerprinting'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'حساسية استثنائية لاهتزازات الشبكة البلورية منخفضة التردد (Lattice Modes 50–200 cm⁻¹)، مما يكشف بدقة عن تحول الشكل البلوري الفعال إلى شكل خامل أثناء عمليات الطحن والضغط.'
                      : 'Exceptional sensitivity to low-frequency lattice phonons (50–200 cm⁻¹), detecting polymorphic shifts during tablet compression and stability storage.'}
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
                      {isArabic ? 'تجانس الأقراص السليمة (TRS Content Uniformity)' : 'Intact Tablet Content Uniformity'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'مطيافية رامان بالنفاذ الكلي تتيح قياس تركيز المادة الفعالة داخل 30 قرصاً كاملاً في أقل من 5 دقائق دون إذابة أو استهلاك مذيبات عضوية، معتمدة بالكامل في خطوط التصنيع المستمر.'
                      : 'Transmission Raman (TRS) inspects 30 whole tablets in under 5 minutes without sample destruction or HPLC solvents for continuous manufacturing release.'}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-purple-600 dark:text-purple-400">
                    <ShieldCheck className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'كشف الشوائب الجينية النزرة (SERS Trace Impurities)' : 'SERS Genotoxic Trace Screening'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'كشف شوائب النيتروزامينات المسرطنة (Nitrosamines) بتراكيز النانوغرام والبيكوغرام، واختبارات التحقق من تنظيف خطوط الإنتاج (Cleaning Validation) على أسطح الستانلس ستيل.'
                      : 'Picogram-level detection of carcinogenic nitrosamines and swabs in pharmaceutical equipment cleaning validation.'}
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
                      <th className="pb-3 text-start">{isArabic ? 'الخاصية التحليلية' : 'Feature / Property'}</th>
                      <th className="pb-3 text-start text-rose-600 dark:text-rose-400 font-bold">{isArabic ? 'مطيافية رامان (Raman)' : 'Raman Spectroscopy'}</th>
                      <th className="pb-3 text-start text-purple-600 dark:text-purple-400 font-bold">{isArabic ? 'مطيافية FTIR' : 'FTIR Spectroscopy'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 leading-relaxed">
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'الشرط الفيزيائي لظهور الذروة' : 'Selection Rule'}</td>
                      <td className="py-2.5 font-bold text-rose-600 dark:text-rose-400">{isArabic ? 'تغير في قابلية الاستقطاب (∂α/∂q ≠ 0)' : 'Change in polarizability'}</td>
                      <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">{isArabic ? 'تغير في عزم ثنائي القطب (∂μ/∂q ≠ 0)' : 'Change in dipole moment'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'الروابط التي تظهر بقوة' : 'Strongly Observed Bonds'}</td>
                      <td className="py-2.5 text-slate-700 dark:text-slate-300 font-mono">{isArabic ? 'الروابط المتناظرة وغير القطبية (C=C, C≡C, S-S, الحلقات العطرية)' : 'Non-polar bonds (C=C, C≡C, S-S, Aromatics)'}</td>
                      <td className="py-2.5 text-slate-700 dark:text-slate-300 font-mono">{isArabic ? 'الروابط القطبية الشديدة (C=O, O-H, N-H, C-F)' : 'Polar bonds (C=O, O-H, N-H, C-F)'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'فحص المحاليل والعينات المائية' : 'Aqueous Sample Compatibility'}</td>
                      <td className="py-2.5 font-bold text-rose-600 dark:text-rose-400">{isArabic ? 'مثالي جداً (تشتت الماء ضعيف ولا يعيق الرؤية)' : 'Superb (water is very weak scatterer)'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'صعب (حزم امتصاص الماء العريضة تحجب الذرى)' : 'Challenging (broad water absorption)'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'القياس عبر العبوات والأكياس' : 'Measurement Through Packaging'}</td>
                      <td className="py-2.5 font-bold text-rose-600 dark:text-rose-400">{isArabic ? 'نعم (مباشر عبر أكياس البلاستيك وقوارير الزجاج)' : 'Yes (through glass & plastic bags)'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'لا (يتطلب ملامسة مباشرة لبلورة ATR)' : 'No (requires intimate ATR contact)'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'التداخلات الشائعة' : 'Common Interferences'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'الفلورة التلقائية (تحل بليزر 785/1064 nm)' : 'Fluorescence (countered via 785/1064 nm)'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'بخار الماء والرطوبة وثاني أكسيد الكربون CO2' : 'Water vapor and atmospheric CO2'}</td>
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
            <span>USP &lt;858&gt; &bull; EP 2.2.48 &bull; 21 CFR Part 11 Certified</span>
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
