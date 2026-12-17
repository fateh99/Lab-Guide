import React, { useState, useEffect } from 'react';
import {
  X,
  Flame,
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
  Droplets,
} from 'lucide-react';
import { CategoryTheme } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode?: boolean;
  theme: CategoryTheme;
}

export const AasOverviewModal: React.FC<Props> = ({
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
                  AAS Flame &amp; Graphite Furnace
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white mt-1 leading-snug">
                {isArabic
                  ? 'مطيافية الامتصاص الذري (AAS): التحليل العنصري وتتبع المعادن الثقيلة'
                  : 'Atomic Absorption Spectroscopy (AAS): Trace Elemental & Heavy Metals Analysis'}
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
                ? 'border-amber-500 text-amber-500 bg-amber-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{isArabic ? 'المبدأ الفيزيائي والتذرية' : 'Physical Principles & Atomization'}</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`flex-1 py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'applications'
                ? 'border-amber-500 text-amber-500 bg-amber-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Pill className="w-4 h-4" />
            <span>{isArabic ? 'المعادن الثقيلة والشوائب الدستورية' : 'Heavy Metals & USP <232>/<233>'}</span>
          </button>

          <button
            onClick={() => setActiveTab('comparison')}
            className={`flex-1 py-3 px-4 border-b-2 transition flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'comparison'
                ? 'border-amber-500 text-amber-500 bg-amber-500/10'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>{isArabic ? 'مقارنة: الشعلة (Flame) vs الفرن (ETAAS) vs ICP' : 'Flame vs Graphite vs ICP'}</span>
          </button>
        </div>

        {/* TAB CONTENTS */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeTab === 'definition' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Definition Banner */}
              <div
                className={`p-4 rounded-xl border flex gap-3 ${
                  isDarkMode ? 'bg-amber-950/20 border-amber-800/40' : 'bg-amber-50 border-amber-200'
                }`}
              >
                <Flame className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm leading-relaxed">
                  <h3 className="font-bold text-amber-600 dark:text-amber-400 mb-1">
                    {isArabic ? 'ما هي مطيافية الامتصاص الذري (AAS)؟' : 'What is Atomic Absorption Spectroscopy?'}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300">
                    {isArabic
                      ? 'مطيافية الامتصاص الذري هي تقنية تحليلية عنصريّة تقيس امتصاص الذرات الحرة في الحالة القاعية (Ground-State Atoms) للضوء عند أطوال موجية محددة للغاية ومميزة لكل عنصر كيميائي (خطوط الرنين الرنينية). عند مرور ضوء من مصباح مهبط مجوف (HCL) مصنوع من العنصر المراد تحليله عبر سحابة ذرية ساخنة (شعلة هواء-أسيتيلين 2400 K أو فرن غرافيتي 3000°C)، تمتص ذرات العنصر فوتونات الطاقة بدقة متناهية تتناسب مع تركيزها وفق قانون بير-لامبرت.'
                      : 'Atomic Absorption Spectroscopy (AAS) is an elemental analytical technique that quantifies elements by measuring the absorption of characteristic resonance radiation by free ground-state atoms. Light from a Hollow Cathode Lamp (HCL) passes through an atomized vapor (flame at 2400 K or electrothermal graphite tube at 3000 °C), where ground-state atoms selectively absorb photons in direct proportion to elemental concentration.'}
                  </p>
                </div>
              </div>

              {/* Fundamental Physical Process Card */}
              <div
                className={`p-5 rounded-xl border ${
                  isDarkMode ? 'bg-[#0B1526] border-slate-700' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3 mb-4">
                  <h4 className="font-bold text-sm text-amber-600 dark:text-amber-400 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    <span>{isArabic ? 'المبدأ الفيزيائي: الذرات الحرة في الحالة القاعية' : 'Ground-State Atom Transitions'}</span>
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold">
                    USP &lt;232&gt; / &lt;233&gt; Compliant
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/50 dark:bg-white/[0.02] border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-amber-600 dark:text-amber-400 block mb-1">
                      {isArabic ? 'توزيع بولتزمان (Boltzmann Distribution):' : 'Boltzmann Population Ratio:'}
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'في درجات حرارة اللهب (2400 K)، تبقى أكثر من 99% من ذرات المعادن في الحالة القاعية (N₀)، مما يجعل قياس الامتصاص الذري أكثر حساسية واستقراراً بكثير من قياس الانبعاث الضوئي الذري البسيط.'
                        : 'At flame temperatures (~2400 K), >99.9% of atoms remain in the ground state (N₀), rendering atomic absorption fundamentally more sensitive and robust than simple flame emission.'}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-white/50 dark:bg-white/[0.02] border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-amber-600 dark:text-amber-400 block mb-1">
                      {isArabic ? 'تصحيح زيمان المغناطيسي (Zeeman Correction):' : 'Transverse Zeeman Background Correction:'}
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'تطبيق حقل مغناطيسي نابض (0.8 Tesla) يشطر مستويات طاقة الذرة لإلغاء الامتصاص غير الذري الناتج عن الدخان والجزيئات المعقدة في عينات الأدوية العضوية.'
                        : 'Modulating an 0.8-Tesla magnetic field splits electronic energy levels (Zeeman splitting) to cancel broadband molecular smoke absorption without spectral drift.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4 Core Instrumental Modules */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                  {isArabic ? 'الموديولات الهندسية الأربعة لنظام AAS:' : 'Core Instrumental Architecture Modules:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span>{isArabic ? '1. برج مصابيح المهبط المجوف (8-HCL Turret)' : '1. 8-Lamp Coded HCL Turret'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'برج آلي يحمل 8 مصابيح مهبط مجوف مخصصة لعناصر محددة (مثل Pb, Cd, As, Hg, Fe, Cu, Zn) مع تسخين مسبق تلقائي وتبديل آلي بمرآة مسار.'
                        : 'Automated 8-position carousel with coded hollow cathode lamps providing ultra-sharp atomic emission lines with pre-heating.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Flame className="w-4 h-4 text-red-500" />
                      <span>{isArabic ? '2. شعلة هواء-أسيتيلين وغرفة الترذيذ' : '2. Air-Acetylene Flame & Nebulizer'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'مرذاذ بلاتينيوم مع غرفة خلط إعصارية وموقد تيتانيوم بطول 100 مم ينتج شعلة مسطحة مستقرة عند 2400 K لتذرية المحاليل المائية بسرعة فائقة.'
                        : 'Titanium 100-mm burner head paired with inert spray chamber generating a 2400 K laminar flame for high-throughput ppm testing.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Thermometer className="w-4 h-4 text-purple-500" />
                      <span>{isArabic ? '3. الفرن الغرافيتي الكهروحراري (ETAAS)' : '3. Electrothermal Graphite Tube (ETAAS)'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'أنبوب غرافيت مدمج مع تسخين مبرمج يصل إلى 3000°C في جو خامل من الآرغون، يرفع الحساسية لدرجة كشف أجزاء من البليون (ppb/ppt).'
                        : 'Transversely heated pyrolytic graphite tube ramped to 3000 °C under argon purge for ultra-trace ppb/picogram detection.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02]">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                      <Activity className="w-4 h-4 text-emerald-500" />
                      <span>{isArabic ? '4. موحد اللون Czerny-Turner وكاشف PMT' : '4. Czerny-Turner Grating & PMT'}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      {isArabic
                        ? 'شبكة حيود 1800 خط/مم لعزل خط الرنين الذري بدقة 0.2 nm مع مضاعف ضوئي PMT واسع المجال الديناميكي لكشف أدق إشارات الامتصاص.'
                        : 'High-dispersion 1800 lines/mm holographic grating isolating atomic resonance lines coupled to high-quantum-efficiency PMT.'}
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
                  <div className="flex items-center gap-2 mb-2 text-red-600 dark:text-red-400">
                    <Pill className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'المعادن الثقيلة السامة (USP <232>/<233> Big Four)' : 'Toxic Heavy Metals (Big Four)'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'التحليل الإلزامي للمعادن السامة الأربعة (الرصاص Pb، الكادميوم Cd، الزرنيخ As، والزئبق Hg) في المواد الفعالة والمستحضرات الدوائية بحدود كشف دون جزء من المليون (sub-ppm).'
                      : 'Mandatory testing for Class 1 toxic elemental impurities (Pb, Cd, As, Hg) in APIs and finished pharmaceutical products complying with ICH Q3D limits.'}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-amber-600 dark:text-amber-400">
                    <Scale className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'المعادن الغذائية والمكملات الدوائية (Minerals in Vitamins)' : 'Mineral Assays in Multivitamins'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'التحليل الكمي للحديد (Fe)، الزنك (Zn)، الكالسيوم (Ca)، المغنيسيوم (Mg)، والنحاس (Cu) في حبوب الفيتامينات والمقويات الغذائية بسرعة واقتصادية تامة عبر الشعلة.'
                      : 'High-throughput flame assay of nutritional minerals (Fe, Zn, Ca, Mg, Cu) in tablets and nutritional syrups with linear calibration.'}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-cyan-600 dark:text-cyan-400">
                    <Droplets className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'مياه الحقن الدوائية (Water for Injection - WFI)' : 'Water for Injection (WFI) & Dialysis'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'الفحص الدستوري لمياه الحقن ومحاليل غسيل الكلى للتحقق من انعدام الألمنيوم (Al) والسيليكون والنحاس والحديد بتراكيز دون أجزاء من البليون (ppb) عبر الفرن الغرافيتي.'
                      : 'Ensuring absolute purity in water for injection (WFI) and peritoneal dialysis solutions, detecting trace aluminum and copper down to ppb.'}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-[#0B1526] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-purple-600 dark:text-purple-400">
                    <Layers className="w-5 h-5" />
                    <h4 className="font-bold text-sm">
                      {isArabic ? 'متبقيات الحفازات الكيميائية (Catalyst Residues)' : 'Process Catalyst Residues (Pd, Pt, Rh)'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isArabic
                      ? 'التحقق من التخلص التام من متبقيات حفازات البلاديوم (Pd) والبلاتين (Pt) والروديوم (Rh) المستخدمة في خطوات التخليق العضوي للمواد الدوائية الفعالة.'
                      : 'Monitoring clearance of precious metal catalysts (Pd, Pt, Rh) utilized during organic chemical synthesis of active ingredients.'}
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
                      <th className="pb-3 text-start">{isArabic ? 'المعيار التحليلي' : 'Analytical Metric'}</th>
                      <th className="pb-3 text-start text-amber-600 dark:text-amber-400 font-bold">{isArabic ? 'AAS الشعلة (Flame AAS)' : 'Flame AAS'}</th>
                      <th className="pb-3 text-start text-purple-600 dark:text-purple-400 font-bold">{isArabic ? 'AAS الفرن (Graphite ETAAS)' : 'Graphite Furnace ETAAS'}</th>
                      <th className="pb-3 text-start text-cyan-600 dark:text-cyan-400">{isArabic ? 'بلازما الحث (ICP-OES)' : 'ICP-OES Plasma'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 leading-relaxed">
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'حدود الكشف (Sensitivity / LOD)' : 'Detection Limit (LOD)'}</td>
                      <td className="py-2.5 text-slate-500">ppm (أجزاء بالمليون: 0.01 – 1 mg/L)</td>
                      <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">ppb / sub-ppb (أجزاء بالبليون: 0.01 µg/L)</td>
                      <td className="py-2.5 text-cyan-600 dark:text-cyan-400 font-bold">sub-ppb إلى ppm لجميع العناصر</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'سرعة فحص العناصر' : 'Element Multiplicity'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'عنصر واحد في كل شوط قياس' : 'Single element per lamp'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'عنصر واحد (دقيقة إلى دقيقتين للحقنة)' : 'Single element (1-2 min / injection)'}</td>
                      <td className="py-2.5 text-cyan-600 dark:text-cyan-400 font-bold">{isArabic ? 'متعدد متزامن (حتى 73 عنصراً بدقيقة)' : 'Simultaneous (up to 73 elements/min)'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'حجم العينة المطلوب' : 'Sample Volume Required'}</td>
                      <td className="py-2.5 text-slate-500">2 – 5 mL (شفط مستمر)</td>
                      <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">10 – 50 µL فقط (حقن ميكروي)</td>
                      <td className="py-2.5 text-slate-500">1 – 3 mL</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'تكاليف التشغيل والغازات' : 'Running Cost & Gases'}</td>
                      <td className="py-2.5 font-bold text-amber-600 dark:text-amber-400">{isArabic ? 'اقتصادي جداً (هواء وأسيتيلين)' : 'Low cost (Air / Acetylene)'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'متوسط (غاز آرغون وأنابيب غرافيت)' : 'Moderate (Argon + graphite tubes)'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'مرتفع (استهلاك آرغون 15-18 L/min)' : 'High (Argon 15–18 L/min)'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold">{isArabic ? 'الاستخدام الدستوري المفضل' : 'Best Pharmacopeial Use'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'معادن الفيتامينات والتراكيز العالية' : 'Mineral nutrients (Fe, Zn, Ca, Mg)'}</td>
                      <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">{isArabic ? 'المعادن الثقيلة السامة (Pb, Cd, As)' : 'Toxic Heavy Metals (Pb, Cd, As, Hg)'}</td>
                      <td className="py-2.5 text-slate-500">{isArabic ? 'المسح العنصري الشامل للشوائب' : 'Broad elemental screening'}</td>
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
            <span>USP &lt;232&gt; &bull; USP &lt;233&gt; &bull; EP 2.4.20 Compliant</span>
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
