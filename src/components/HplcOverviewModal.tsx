import React, { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  FlaskConical,
  Pill,
  HeartPulse,
  Salad,
  Scale,
  TreePine,
  Dna,
  CheckCircle2,
  Layers,
  Activity,
  Sparkles,
  Info,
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

export const HplcOverviewModal: React.FC<Props> = ({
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
              <FlaskConical className="w-5 h-5 text-cyan-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-white/25 px-2 py-0.5 rounded text-white">
                  {isArabic ? 'الدليل العلمي الشامل' : 'Comprehensive Scientific Guide'}
                </span>
                <span className="text-[10px] font-bold text-cyan-200 bg-black/20 px-2 py-0.5 rounded">
                  HPLC Instrumentation
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white mt-1 leading-snug">
                {isArabic
                  ? 'كروماتوغرافيا السائل عالية الأداء (HPLC): التعريف والتطبيقات'
                  : 'High-Performance Liquid Chromatography (HPLC): Definition & Applications'}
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

        {/* TABS NAVIGATION */}
        <div
          className={`flex items-center border-b px-4 sm:px-6 shrink-0 gap-2 sm:gap-4 overflow-x-auto ${
            isDarkMode ? 'bg-[#0D1929] border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <button
            onClick={() => setActiveTab('definition')}
            className={`py-3 px-3 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
              activeTab === 'definition'
                ? 'border-[#28B8D4] text-[#123B5D] dark:text-cyan-300'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{isArabic ? '1. التعريف العلمي ومبدأ العمل' : '1. Scientific Definition & Principles'}</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`py-3 px-3 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
              activeTab === 'applications'
                ? 'border-[#28B8D4] text-[#123B5D] dark:text-cyan-300'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <Zap className="w-4 h-4 text-amber-500" />
            <span>{isArabic ? '2. التطبيقات العملية والصناعية' : '2. Real-World Applications'}</span>
          </button>

          <button
            onClick={() => setActiveTab('comparison')}
            className={`py-3 px-3 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
              activeTab === 'comparison'
                ? 'border-[#28B8D4] text-[#123B5D] dark:text-cyan-300'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{isArabic ? '3. الميزات ومقارنة التقنيات' : '3. Advantages & Comparison'}</span>
          </button>
        </div>

        {/* MODAL BODY */}
        <div
          className={`flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 text-xs sm:text-sm leading-relaxed ${
            isDarkMode ? 'bg-[#0A1422] text-slate-200' : 'bg-white text-slate-800'
          }`}
          data-scrollable="true"
        >
          {/* TAB 1: DEFINITION & WORKING PRINCIPLE */}
          {activeTab === 'definition' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Highlight summary card */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border leading-relaxed ${
                  isDarkMode
                    ? 'bg-[#101F33] border-cyan-500/40 text-slate-100'
                    : 'bg-cyan-50/70 border-cyan-200 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-300 font-black text-xs sm:text-sm uppercase tracking-wider mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>{isArabic ? 'التعريف الجوهري لجهاز HPLC' : 'Core Definition of HPLC'}</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed font-medium">
                  {isArabic
                    ? 'كروماتوغرافيا السائل عالية الأداء (High-Performance Liquid Chromatography - HPLC) هي تقنية تحليلية فيزيائية-كيميائية دقيقة للغاية تُستخدم لفصل المركبات الكيميائية والبيولوجية المتواجدة في المخاليط المعقدة، والتعرف النوعي عليها (Identification)، وقياس تراكيزها الكمية (Quantification) بدقة تصل إلى أجزاء من المليار (ppb).'
                    : 'High-Performance Liquid Chromatography (HPLC) is an analytical chemistry technique used to separate, identify, and quantify each component in a mixture. It relies on pumps to pass a pressurized liquid solvent containing the sample mixture through a column filled with a solid adsorbent material.'}
                </p>
              </div>

              {/* Working Principle */}
              <div className="space-y-3">
                <h3
                  className={`font-black uppercase tracking-wider text-xs sm:text-sm flex items-center gap-2 ${
                    isDarkMode ? 'text-cyan-400' : 'text-[#123B5D]'
                  }`}
                >
                  <Activity className="w-4 h-4" />
                  <span>{isArabic ? 'مبدأ العمل الفيزيوكيميائي (Physicochemical Principle)' : 'Operational Separation Mechanism'}</span>
                </h3>

                <p className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>
                  {isArabic
                    ? 'يرتكز الفصل في HPLC على ظاهرة التوزيع التفاضلي (Differential Partitioning) للجزيئات بين طورين متعاكسين في الخواص الفيزيائية والكيميائية:'
                    : 'Separation relies on differential chemical distribution of analyte molecules between two opposing phases:'}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div
                    className={`p-3.5 rounded-xl border ${
                      isDarkMode ? 'bg-[#111F30] border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-black text-xs sm:text-sm text-sky-600 dark:text-sky-400 mb-1.5">
                      <span className="w-2 h-2 rounded-full bg-sky-500" />
                      <span>{isArabic ? 'الطور المتحرك (Mobile Phase)' : 'Mobile Phase'}</span>
                    </div>
                    <p className={`text-xs ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      {isArabic
                        ? 'مذيب سائل فائق النقاوة (ماء نقي Milli-Q، أسيتونيتريل، ميثانول، أو دارئات منظمة) يُدفع تحت ضغط هيدروليكي فائق (حتى 400 بار في HPLC و 1000+ بار في UHPLC) لنقل العينة عبر النظام بدون انقطاع وبسرعة تدفق ثابتة.'
                        : 'Ultrapure liquid solvents (water, acetonitrile, methanol, buffers) pumped under high hydraulic pressure (up to 400 bar) carrying the analyte plug smoothly through the analytical system.'}
                    </p>
                  </div>

                  <div
                    className={`p-3.5 rounded-xl border ${
                      isDarkMode ? 'bg-[#111F30] border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-black text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 mb-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>{isArabic ? 'الطور الساكن (Stationary Phase)' : 'Stationary Phase'}</span>
                    </div>
                    <p className={`text-xs ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      {isArabic
                        ? 'مادة صلبة ممتزة عالية الكفاءة محشوة داخل العمود الكروماتوغرافي (عادة جسيمات سيليكا دقيقة 1.8 إلى 5 ميكرون مرتبطة بروابط وظيفية مثل C18 أو C8). تتفاعل المركبات معها بقوى تجاذب كارهة أو محبة للماء.'
                        : 'Microscopic porous silica particles (1.8 to 5 µm) modified with bonded chemical functional groups (e.g., octadecylsilane C18) tightly packed inside a stainless-steel column.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* How separation occurs in the column */}
              <div
                className={`p-4 rounded-xl border space-y-2 ${
                  isDarkMode ? 'bg-[#0E1A29] border-slate-800' : 'bg-[#F8FBFC] border-slate-200'
                }`}
              >
                <h4 className="font-bold text-xs sm:text-sm text-[#123B5D] dark:text-cyan-300">
                  {isArabic ? 'كيف يحدث الفصل وخروج القمم الكروماتوغرافية؟' : 'Chromatographic Elution Process'}
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                  <li>
                    {isArabic
                      ? 'المركبات التي تمتلك أُلفة كيميائية ضعيفة مع الطور الساكن تخرج أولاً بزمن استبقاء قصير (Short Retention Time).'
                      : 'Compounds with low affinity for the stationary phase travel fast and elute early with short retention times.'}
                  </li>
                  <li>
                    {isArabic
                      ? 'المركبات التي تتفاعل بقوة مع الطور الساكن تحتجز لفترة أطول وتخرج لاحقاً (Long Retention Time).'
                      : 'Compounds strongly retained by the stationary phase elute later, generating distinct, separated chromatographic peaks.'}
                  </li>
                  <li>
                    {isArabic
                      ? 'يقوم الكاشف (UV/Vis, PDA, MS, FLD) بتسجيل خروج كل مركب، ويرسم جهاز الكمبيوتر المخطط الكروماتوغرافي (Chromatogram) حيث يمثل موضع القمة هوية المركب ومساحة القمة تمثل تركيزه الدقيق.'
                      : 'Detectors monitor the column effluent and generate the chromatogram, where peak retention time identifies the analyte and peak area quantifies its concentration.'}
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: APPLICATIONS */}
          {activeTab === 'applications' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                {isArabic
                  ? 'يعتبر جهاز HPLC العمود الفقري للتحاليل الكيميائية في المختبرات والمصانع حول العالم. فيما يلي أبرز مجالات التطبيق الحيوية:'
                  : 'HPLC is the gold-standard analytical instrument across international industries. Key applications include:'}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {/* 1. Pharmaceutical */}
                <div
                  className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
                    isDarkMode ? 'bg-[#111F30] border-slate-700/80' : 'bg-white border-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                        <Pill className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-black text-xs sm:text-sm text-slate-900 dark:text-emerald-400">
                          {isArabic ? '1. الصناعات الدوائية والصيدلانية' : '1. Pharmaceutical Industry'}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono">Assay & QC Release</span>
                      </div>
                    </div>
                    <ul className="text-xs space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                      <li>{isArabic ? 'تحليل نقاوة المواد الفعالة (APIs) وتعيين عيار الدواء (Assay).' : 'Purity testing of Active Pharmaceutical Ingredients (APIs).'}</li>
                      <li>{isArabic ? 'فحص الشوائب ونواتج التفكك (Impurity Profiling & Related Substances).' : 'Detecting degradation products and toxic impurities.'}</li>
                      <li>{isArabic ? 'اختبارات الثباتية والصلاحية (Stability Testing) وفق دساتير USP و Ph. Eur.' : 'Accelerated and real-time shelf-life stability assays.'}</li>
                      <li>{isArabic ? 'اختبارات الانحلال المقارن للأقراص والكبسولات (Dissolution Testing).' : 'Tablet and capsule dissolution testing.'}</li>
                    </ul>
                  </div>
                </div>

                {/* 2. Clinical & Biomedical */}
                <div
                  className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
                    isDarkMode ? 'bg-[#111F30] border-slate-700/80' : 'bg-white border-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-rose-500/15 text-rose-500 flex items-center justify-center shrink-0">
                        <HeartPulse className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-black text-xs sm:text-sm text-slate-900 dark:text-rose-400">
                          {isArabic ? '2. الطب المخبري والتشخيص السريري' : '2. Clinical & Biomedical Diagnostics'}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono">Therapeutic Drug Monitoring</span>
                      </div>
                    </div>
                    <ul className="text-xs space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                      <li>{isArabic ? 'المراقبة العلاجية للأدوية في مصل الدم (TDM) مثل مثبطات المناعة والصرع.' : 'Therapeutic Drug Monitoring (immunosuppressants, antiepileptics).'}</li>
                      <li>{isArabic ? 'قياس مستويات الفيتامينات، الهرمونات، والستيرويدات في بلازما الدم.' : 'Endogenous steroids, catecholamines, and Vitamin D quantification.'}</li>
                      <li>{isArabic ? 'تشخيص الاضطرابات الوراثية وتحديد خضاب الدم السكري (HbA1c).' : 'Diagnosis of inborn metabolic errors and hemoglobinopathies.'}</li>
                    </ul>
                  </div>
                </div>

                {/* 3. Food Safety */}
                <div
                  className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
                    isDarkMode ? 'bg-[#111F30] border-slate-700/80' : 'bg-white border-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
                        <Salad className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-black text-xs sm:text-sm text-slate-900 dark:text-amber-400">
                          {isArabic ? '3. سلامة الأغذية والمنتجات الزراعية' : '3. Food Safety & Agriculture'}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono">Contaminants & Nutrients</span>
                      </div>
                    </div>
                    <ul className="text-xs space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                      <li>{isArabic ? 'الكشف عن متبقيات المبيدات الحشرية والمضادات الحيوية في الحليب واللحوم.' : 'Screening veterinary antibiotic residues and pesticides.'}</li>
                      <li>{isArabic ? 'تعيين السموم الفطرية المسرطنة (Aflatoxins & Mycotoxins) في الحبوب.' : 'Carcinogenic aflatoxin and ochratoxin detection in crops.'}</li>
                      <li>{isArabic ? 'تحليل المواد الحافظة، الألوان الصناعية، السكريات، والمحليات الاصطناعية.' : 'Measuring preservatives, artificial sweeteners, and food colorants.'}</li>
                    </ul>
                  </div>
                </div>

                {/* 4. Forensic & Toxicology */}
                <div
                  className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
                    isDarkMode ? 'bg-[#111F30] border-slate-700/80' : 'bg-white border-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/15 text-purple-500 flex items-center justify-center shrink-0">
                        <Scale className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-black text-xs sm:text-sm text-slate-900 dark:text-purple-400">
                          {isArabic ? '4. التحاليل الجنائية والسموم الشرعية' : '4. Forensic Toxicology & Crime Labs'}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono">Forensic Drug Profiling</span>
                      </div>
                    </div>
                    <ul className="text-xs space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                      <li>{isArabic ? 'الكشف عن المخدرات، المنشطات، والمؤثرات العقلية في عينات البول والدم.' : 'Identification of illicit narcotics, designer drugs, and poisons.'}</li>
                      <li>{isArabic ? 'فحص بقايا المتفجرات والمواد الحارقة في مسارح الجرائم.' : 'Explosive residue analysis and arson accelerant detection.'}</li>
                      <li>{isArabic ? 'تحليل الأحبار والصبغات الجنائية لكشف تزوير الوثائق والمستندات.' : 'Dye and ink comparison in questioned document verification.'}</li>
                    </ul>
                  </div>
                </div>

                {/* 5. Environmental */}
                <div
                  className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
                    isDarkMode ? 'bg-[#111F30] border-slate-700/80' : 'bg-white border-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-teal-500/15 text-teal-500 flex items-center justify-center shrink-0">
                        <TreePine className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-black text-xs sm:text-sm text-slate-900 dark:text-teal-400">
                          {isArabic ? '5. الرقابة البيئية ومصادر المياه' : '5. Environmental Protection'}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono">POPs & Trace Pollutants</span>
                      </div>
                    </div>
                    <ul className="text-xs space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                      <li>{isArabic ? 'مراقبة الملوثات العضوية الثابتة (POPs) في مياه الشرب والأنهار.' : 'Persistent organic pollutants (POPs) monitoring in aquifers.'}</li>
                      <li>{isArabic ? 'قياس الهيدروكربونات العطرية متعددة الحلقات (PAHs) في التربة والهواء.' : 'Polycyclic aromatic hydrocarbons (PAHs) determination.'}</li>
                      <li>{isArabic ? 'رصد متبقيات الأدوية والمطهرات الصناعية في مياه الصرف الصحي.' : 'Tracing emerging pharmaceutical micropollutants in wastewater.'}</li>
                    </ul>
                  </div>
                </div>

                {/* 6. Biotechnology */}
                <div
                  className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
                    isDarkMode ? 'bg-[#111F30] border-slate-700/80' : 'bg-white border-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/15 text-cyan-500 flex items-center justify-center shrink-0">
                        <Dna className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-black text-xs sm:text-sm text-slate-900 dark:text-cyan-400">
                          {isArabic ? '6. التقانة الحيوية والبروتيوميات' : '6. Biotechnology & Biotherapeutics'}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono">Proteins & mAbs</span>
                      </div>
                    </div>
                    <ul className="text-xs space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                      <li>{isArabic ? 'تنقية وتوصيف الببتيدات والبروتينات المؤتلفة والأحماض النووية.' : 'Purification and mapping of recombinant peptides and oligonucleotides.'}</li>
                      <li>{isArabic ? 'توصيف الأجسام المضادة أحادية النسيلة (Monoclonal Antibodies - mAbs).' : 'Aggregation and charge-variant profiling of therapeutic antibodies.'}</li>
                      <li>{isArabic ? 'تحليل اللقاحات الحيوية ومنتجات الهندسة الوراثية.' : 'Vaccine antigen purity and bioprocess yield validation.'}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ADVANTAGES & COMPARISON */}
          {activeTab === 'comparison' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div
                className={`p-4 rounded-xl border ${
                  isDarkMode ? 'bg-[#111F30] border-slate-700' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <h4 className="font-bold text-xs sm:text-sm text-cyan-600 dark:text-cyan-300 mb-2">
                  {isArabic ? 'لماذا نستخدم HPLC بدلاً من كروماتوغرافيا الغاز (GC)؟' : 'Why Choose HPLC over Gas Chromatography (GC)?'}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div
                    className={`p-3 rounded-lg border ${
                      isDarkMode ? 'bg-[#0E1A29] border-emerald-900/50' : 'bg-white border-emerald-200'
                    }`}
                  >
                    <span className="font-bold text-emerald-500 block mb-1">
                      {isArabic ? 'مزايا HPLC الحاسمة:' : 'HPLC Key Strengths:'}
                    </span>
                    <ul className="space-y-1 list-disc list-inside text-slate-600 dark:text-slate-300">
                      <li>{isArabic ? 'يفصل المركبات غير المتطايرة (Non-volatile) بدون الحاجة لاشتقاق كيميائي.' : 'Separates non-volatile compounds without derivatization.'}</li>
                      <li>{isArabic ? 'مثالي للمركبات الحساسة حرارياً (Thermally labile) التي تتفكك في GC.' : 'Operates at ambient temperatures for thermally labile analytes.'}</li>
                      <li>{isArabic ? 'يتعامل مع الجزيئات الضخمة كالبروتينات، الببتيدات، والبوليمرات.' : 'Handles high-molecular-weight biomacromolecules.'}</li>
                    </ul>
                  </div>

                  <div
                    className={`p-3 rounded-lg border ${
                      isDarkMode ? 'bg-[#0E1A29] border-amber-900/50' : 'bg-white border-amber-200'
                    }`}
                  >
                    <span className="font-bold text-amber-500 block mb-1">
                      {isArabic ? 'الفرق بين HPLC و UHPLC الحديث:' : 'HPLC vs. Ultra-High Performance UHPLC:'}
                    </span>
                    <ul className="space-y-1 list-disc list-inside text-slate-600 dark:text-slate-300">
                      <li>{isArabic ? 'HPLC: ضغط حتى 400 بار، جسيمات حشو 3–5 ميكرون، زمن تحليل 15–30 دقيقة.' : 'HPLC: Pressures up to 400 bar, 3–5 µm particles, 15–30 min run times.'}</li>
                      <li>{isArabic ? 'UHPLC: ضغط فائق حتى 1200 بار، جسيمات دون 2 ميكرون، زمن تحليل 2–5 دقائق.' : 'UHPLC: Pressures up to 1200+ bar, sub-2 µm particles, ultra-fast 2–5 min runs.'}</li>
                      <li>{isArabic ? 'استهلاك أقل للمذيبات بنسبة 80% في UHPLC مع دقة فصل مضاعفة.' : '80% solvent consumption reduction in UHPLC with higher peak capacity.'}</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Compliance & Regulatory Standards */}
              <div
                className={`p-3.5 rounded-xl border flex items-center gap-3 ${
                  isDarkMode ? 'bg-[#0B1523] border-cyan-800/60 text-slate-200' : 'bg-cyan-50 border-cyan-200 text-slate-800'
                }`}
              >
                <ShieldCheck className="w-6 h-6 text-cyan-500 shrink-0" />
                <div className="text-xs">
                  <span className="font-bold block">
                    {isArabic ? 'المعايير التنظيمية والامتثال العالمي (Regulatory Compliance):' : 'Regulatory Compliance Standards:'}
                  </span>
                  <span>
                    {isArabic
                      ? 'تعتمد جميع تحاليل HPLC الصيدلانية على متطلبات دساتير الأدوية (USP <621>, Ph. Eur 2.2.46) وإرشادات ICH Q2(R1) للتحقق من الصلاحية، وقواعد نزاهة البيانات الرقمية FDA 21 CFR Part 11.'
                      : 'All regulated HPLC methods comply with pharmacopeial standards (USP <621>, Ph. Eur), ICH validation guidelines, and FDA 21 CFR Part 11 electronic records integrity.'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div
          className={`p-3.5 sm:p-4 border-t flex items-center justify-between shrink-0 ${
            isDarkMode ? 'bg-[#09111D] border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
            {isArabic ? 'دليل HPLC التعليمي · معتمد وفق دساتير الأدوية الدولية' : 'HPLC Educational Guide · Pharmacopeial Standards'}
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 text-white font-black text-xs rounded-xl transition shadow-xs cursor-pointer hover:opacity-90 active:scale-95 ml-auto"
            style={{ backgroundColor: theme.primary }}
          >
            {isArabic ? 'إغلاق نافذة الدليل' : 'Close Guide'}
          </button>
        </div>
      </div>
    </div>
  );
};
