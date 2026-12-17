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
} from 'lucide-react';
import { CategoryTheme } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode?: boolean;
  theme: CategoryTheme;
}

export const FtirOverviewModal: React.FC<Props> = ({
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
              <Radio className="w-5 h-5 text-purple-200 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-white/25 px-2 py-0.5 rounded text-white">
                  {isArabic ? 'الدليل العلمي الشامل' : 'Comprehensive Scientific Guide'}
                </span>
                <span className="text-[10px] font-bold text-purple-200 bg-black/20 px-2 py-0.5 rounded">
                  FTIR / ATR Spectroscopy
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white mt-1 leading-snug">
                {isArabic
                  ? 'مطياف فورييه للأشعة تحت الحمراء (FTIR): البصمة الجزيئية ومقياس مايكلسون'
                  : 'Fourier Transform Infrared (FTIR): Molecular Fingerprinting & Interferometry'}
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
                ? 'border-purple-500 text-purple-500 bg-purple-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{isArabic ? 'المبدأ الفيزيائي ومقياس مايكلسون' : 'Principles & Michelson Interferometer'}</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`flex-1 py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'applications'
                ? 'border-purple-500 text-purple-500 bg-purple-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Pill className="w-4 h-4" />
            <span>{isArabic ? 'التطبيقات الصيدلانية وبصمة المواد' : 'Pharma & Raw Material ID'}</span>
          </button>

          <button
            onClick={() => setActiveTab('comparison')}
            className={`flex-1 py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'comparison'
                ? 'border-purple-500 text-purple-500 bg-purple-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>{isArabic ? 'مقارنة: FTIR مقابل IR التشتتي القديم' : 'FTIR vs Dispersive IR'}</span>
          </button>
        </div>

        {/* TAB CONTENTS */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeTab === 'definition' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Definition Banner */}
              <div
                className={`p-4 rounded-xl border flex gap-3 ${
                  isDarkMode ? 'bg-purple-950/20 border-purple-800/40' : 'bg-purple-50 border-purple-200'
                }`}
              >
                <Radio className="w-6 h-6 text-purple-500 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm leading-relaxed">
                  <h3 className="font-bold text-purple-600 dark:text-purple-400 mb-1">
                    {isArabic ? 'ما هي مطيافية FTIR؟' : 'What is FTIR Spectrometry?'}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300">
                    {isArabic
                      ? 'مطيافية تحويل فورييه للأشعة تحت الحمراء هي تقنية اهتزازية جزيئية تقيس امتصاص الروابط الكيميائية عند ترددات الرنين الاهتزازي في المجال المتوسط (4000 إلى 400 cm⁻¹). تعتمد التقنية على مقياس تداخل مايكلسون لترميز جميع الأطوال الموجية في نمط تداخلي واحد (Interferogram) يُحول رياضياً بواسطة خوارزمية FFT السريعة إلى طيف امتصاصي يمثل بصمة جزيئية فريدة لا تتكرر لكل مركب كيميائي.'
                      : 'Fourier Transform Infrared (FTIR) spectrometry measures the vibrational absorption of molecular bonds in the mid-infrared range (4000–400 cm⁻¹). Using a Michelson interferometer, it encodes all infrared frequencies simultaneously into an interferogram, which is rapidly converted by Fast Fourier Transform (FFT) into a unique chemical fingerprint spectrum.'}
                  </p>
                </div>
              </div>

              {/* Fundamental Advantages Card */}
              <div
                className={`p-5 rounded-xl border ${
                  isDarkMode ? 'bg-[#0B1526] border-slate-700' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3 mb-4">
                  <h4 className="font-bold text-sm text-purple-600 dark:text-purple-400 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    <span>{isArabic ? 'المزايا الفيزيائية الكبرى لتحويل فورييه (FTIR Physics)' : 'Major Physical Advantages of FTIR'}</span>
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold">
                    USP &lt;854&gt; &amp; EP 2.2.24
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/50 dark:bg-white/[0.02] border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-purple-600 dark:text-purple-400 block mb-1">
                      {isArabic ? 'ميزة فيلغيت (Fellgett / Multiplex):' : 'Fellgett (Multiplex) Advantage:'}
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'رصد جميع الأطوال الموجية للأشعة تحت الحمراء في آن واحد طوال زمن الفحص، مما يرفع نسبة الإشارة إلى الضجيج (S/N) بمقدار هائل.'
                        : 'Simultaneous detection of all infrared frequencies during the entire scan, dramatically improving the signal-to-noise ratio.'}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-white/50 dark:bg-white/[0.02] border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-purple-600 dark:text-purple-400 block mb-1">
                      {isArabic ? 'ميزة جاكينو (Jacquinot / Throughput):' : 'Jacquinot (Throughput) Advantage:'}
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'انعدام الشقوق الضيقة التي تهدر الضوء في الأجهزة القديمة، مما يتيح نفاذ طاقة إشعاعية تفوق الأجهزة التشتتية بمئات المرات.'
                        : 'Elimination of optical entrance/exit slits, yielding vastly greater optical energy throughput to the detector.'}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-white/50 dark:bg-white/[0.02] border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-purple-600 dark:text-purple-400 block mb-1">
                      {isArabic ? 'ميزة كون (Connes / Precision):' : 'Connes (Wavelength Calibration):'}
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'معايرة لحظية فائقة الدقة لكل نقطة طيفية باستخدام حزمة ليزر هيليوم-نيون (632.8 nm) ذات التردد الثابت تماماً.'
                        : 'Internal He-Ne reference laser provides absolute wavelength precision (< 0.01 cm⁻¹) for every data point.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4 Core Instrumental Modules */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                  {isArabic ? 'المكونات الميكانيكية والبصرية لجهاز FTIR:' : 'Core Optical & Mechanical FTIR Modules:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Thermometer className="w-4 h-4 text-red-500" />
                      <span>{isArabic ? '1. مصدر غلوبار الخزفي (Ceramic Globar)' : '1. Ceramic Globar Mid-IR Source'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'قضيب من كربيد السيليكون يسخن كهربائياً إلى 1200°C ليبعث إشعاع جسم أسود مستقر في الأشعة تحت الحمراء المتوسطة (4000 - 400 cm⁻¹).'
                        : 'Silicon carbide heating element reaching 1200 °C, radiating stable blackbody infrared continuum.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Layers className="w-4 h-4 text-purple-500" />
                      <span>{isArabic ? '2. مقياس مايكلسون ومقسم KBr' : '2. Michelson Interferometer & KBr Splitter'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'مقسم حزمة ببلورة بروميد البوتاسيوم KBr مع مرآة ثابتة ذهبية ومرآة متحركة ماسحة بمحمل هوائي (Air-bearing) لإنتاج فرق المسار البصري.'
                        : 'Ge-coated KBr beam splitter with fixed gold mirror and frictionless air-bearing scanning mirror.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Sparkles className="w-4 h-4 text-cyan-500" />
                      <span>{isArabic ? '3. بلورة الألماس ATR (الانعكاس المخفف)' : '3. Single-Bounce Diamond ATR Crystal'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'تتيح قياس المساحيق والأقراص والسوائل مباشرة بملامسة بلورة الألماس دون الحاجة لأقراص KBr المضغوطة القديمة أو تحضير العينة.'
                        : 'Attenuated Total Reflection using an evanescent wave probing 0.5–2 µm depth into solids or liquids with zero sample preparation.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Activity className="w-4 h-4 text-emerald-500" />
                      <span>{isArabic ? '4. كاشف DLATGS الحراري السريع' : '4. Temperature-Stabilized DLATGS Detector'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'كاشف كهربائي حراري (Deuterated L-Alanine Triglycine Sulfate) مع عنصر تبريد بيلتيير يوفر حساسية عالية واستجابة خطية ممتازة.'
                        : 'Peltier-stabilized pyroelectric DLATGS sensor delivering exceptional linearity across 4000 to 400 cm⁻¹.'}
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
                  <div className="flex items-center gap-2 mb-2 text-purple-600 dark:text-purple-400">
                    <Pill className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'التحقق الدستوري من المواد الأولية (Raw Material ID)' : 'Raw Material Identity Verification'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'الاختبار الإلزامي رقم 1 في مصانع الأدوية للتحقق من هوية كل برميل مادة فعالة (API) وسواغ دوائي وارد إلى المستودعات ومطابقته آلياً مع مكتبة الدستور بمعدل مطابقة HQI > 99%.'
                      : 'Mandatory 100% container identity testing of active substances and excipients upon receipt, matching reference libraries with Hit Quality Index (HQI) > 99%.'}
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
                      {isArabic ? 'كشف الأشكال البلورية المتعددة (Polymorph Screening)' : 'Polymorphic Form Characterization'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'التمييز الدقيق بين الأشكال البلورية المختلفة لنفس المادة الدوائية (مثل تمايز شكلي الباراسيتامول أو الأتورفاستاتين) الناتجة عن اختلاف الروابط الهيدروجينية، وهو حاسم لثبات وانحلال الدواء.'
                      : 'Distinguishing polymorphic forms (Form I vs Form II) due to differences in intermolecular hydrogen bonding that dictate tablet dissolution kinetics.'}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-red-600 dark:text-red-400">
                    <ShieldCheck className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'كشف الأدوية المقلدة والمغشوشة (Counterfeit Detection)' : 'Counterfeit Drug & Adulteration Screening'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'الكشف الفوري عن الأدوية المغشوشة أو المستبدلة بمواد مالئة رخيصة عبر مقارنة البصمة الجزيئية لكامل المستحضر الصيدلاني مع المستحضر الأصيل المعتمد.'
                      : 'Rapid non-destructive detection of fraudulent or substandard pharmaceuticals by comparing formulation fingerprint spectra against authentic reference batches.'}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-emerald-600 dark:text-emerald-400">
                    <Layers className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'مواد التعبئة والتغليف البوليمرية (Packaging Polymers)' : 'Packaging & Elastomeric Closures'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'التحقق من هوية بوليمرات البليستر (PVC, PVDC, Alu-Alu)، وسدادات المطاط التخميدي (Rubber Stoppers) للأمبولات، والتأكد من خلوها من الملدنات الضارة.'
                      : 'Identification and regulatory qualification of primary packaging materials (blister foils, HDPE bottles, elastomer stoppers) complying with pharmacopeial standards.'}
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
                      <th className="pb-3 text-start">{isArabic ? 'المعيار الفني' : 'Technical Metric'}</th>
                      <th className="pb-3 text-start text-slate-600 dark:text-slate-400">{isArabic ? 'IR التشتتي القديم (Dispersive IR)' : 'Legacy Dispersive IR'}</th>
                      <th className="pb-3 text-start text-purple-600 dark:text-purple-400 font-bold">{isArabic ? 'FTIR مع بلورة ATR (الحالي)' : 'Modern FTIR-ATR (Current)'}</th>
                      <th className="pb-3 text-start text-cyan-600 dark:text-cyan-400">{isArabic ? 'مطيافية رامان (Raman)' : 'Raman Spectroscopy'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 leading-relaxed">
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'زمن القياس للمسح الكامل' : 'Scan Duration'}</td>
                      <td className="py-2.5 text-slate-500">10 – 20 دقيقة لكل عينة</td>
                      <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">1 – 3 ثوانٍ فقط (مع كشف متزامن)</td>
                      <td className="py-2.5 text-slate-500">2 – 10 ثوانٍ</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'تحضير العينة' : 'Sample Preparation'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'معقد (طحن مع KBr وكبس هيدروليكي)' : 'Laborious KBr pellet pressing'}</td>
                      <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">{isArabic ? 'مباشر 100% عبر بلورة ATR' : 'Zero prep (direct ATR contact)'}</td>
                      <td className="py-2.5 text-cyan-600 dark:text-cyan-400 font-bold">{isArabic ? 'مباشر عبر العبوات والأكياس' : 'Zero prep through packaging'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'نسبة الإشارة للضجيج (S/N)' : 'Signal-to-Noise Ratio'}</td>
                      <td className="py-2.5 text-slate-500">منخفضة (&lt; 1,000 : 1)</td>
                      <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">فائقة جداً (&gt; 55,000 : 1)</td>
                      <td className="py-2.5 text-slate-500">عالية مع حساسات CCD مبردة</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'قياس العينات المائية' : 'Aqueous Samples'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'مستحيل (تذيب الماء أقراص KBr)' : 'Impossible (water dissolves KBr)'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'محدود (امتصاص ماء قوي)' : 'Challenging (broad water bands)'}</td>
                      <td className="py-2.5 text-cyan-600 dark:text-cyan-400 font-bold">{isArabic ? 'ممتاز (تشتت الماء ضعيف جداً)' : 'Excellent (water is weak scatterer)'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'المعايرة الدستورية' : 'Regulatory Calibration'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'تتطلب غشاء بوليسترين خارجي' : 'Manual polystyrene foil'}</td>
                      <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">{isArabic ? 'معايرة ليزرية آلية He-Ne مستمرة' : 'Continuous internal He-Ne lock'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'معايرة ذروة السيليكون 520.7 cm⁻¹' : 'Silicon 520.7 cm⁻¹ verification'}</td>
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
            <span>USP &lt;854&gt; &bull; EP 2.2.24 &bull; 21 CFR Part 11 Validated</span>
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
