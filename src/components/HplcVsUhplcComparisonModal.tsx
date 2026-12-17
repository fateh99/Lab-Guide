import React, { useState } from 'react';
import {
  X,
  Gauge,
  Sparkles,
  ArrowRight,
  Zap,
  Clock,
  Droplets,
  Layers,
  Thermometer,
  ShieldCheck,
  CheckCircle2,
  TrendingDown,
  Calculator,
  Sliders,
  Flame,
  HelpCircle,
  FileText,
  AlertTriangle,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode?: boolean;
  onSelectInstrument?: (id: string) => void;
}

export const HplcVsUhplcComparisonModal: React.FC<Props> = ({
  isOpen,
  onClose,
  isArabic,
  isDarkMode = false,
  onSelectInstrument,
}) => {
  const [activeTab, setActiveTab] = useState<'matrix' | 'van_deemter' | 'calculator' | 'why_uhplc'>('matrix');

  // Method Transfer Calculator States
  const [hplcLength, setHplcLength] = useState<number>(150); // mm
  const [hplcId, setHplcId] = useState<number>(4.6); // mm
  const [hplcParticle, setHplcParticle] = useState<number>(5.0); // µm
  const [hplcFlow, setHplcFlow] = useState<number>(1.0); // mL/min
  const [hplcInj, setHplcInj] = useState<number>(20); // µL
  const [hplcTime, setHplcTime] = useState<number>(25); // min

  // UHPLC Target Column States
  const [uhplcLength, setUhplcLength] = useState<number>(50); // mm
  const [uhplcId, setUhplcId] = useState<number>(2.1); // mm
  const [uhplcParticle, setUhplcParticle] = useState<number>(1.7); // µm

  // Geometric Scaling Calculations according to USP <621>
  // 1. Flow Rate: F2 = F1 * (dc2/dc1)^2 * (dp1/dp2)
  const calculatedFlow = Number(
    (hplcFlow * Math.pow(uhplcId / hplcId, 2) * (hplcParticle / uhplcParticle)).toFixed(3)
  );

  // 2. Injection Volume: Vinj2 = Vinj1 * (dc2^2 * L2) / (dc1^2 * L1)
  const calculatedInj = Number(
    (hplcInj * ((Math.pow(uhplcId, 2) * uhplcLength) / (Math.pow(hplcId, 2) * hplcLength))).toFixed(1)
  );

  // 3. Run Time reduction: t2 = t1 * (L2 / L1) * (F1 / F2) * (dc2 / dc1)^2
  const calculatedTime = Number(
    (hplcTime * (uhplcLength / hplcLength) * (hplcFlow / calculatedFlow) * Math.pow(uhplcId / hplcId, 2)).toFixed(1)
  );

  // 4. Solvent Consumption per run
  const hplcSolvent = Number((hplcFlow * hplcTime).toFixed(1));
  const uhplcSolvent = Number((calculatedFlow * calculatedTime).toFixed(1));
  const solventSavings = Math.round(((hplcSolvent - uhplcSolvent) / hplcSolvent) * 100);

  // Van Deemter Simulation State
  const [simulatedVelocity, setSimulatedVelocity] = useState<number>(2.5); // mm/s

  if (!isOpen) return null;

  // Van Deemter values at current velocity: H = A + B/u + C*u
  // 5µm HPLC: A=10, B=5, C=2.5
  const h5 = 10 + 5 / simulatedVelocity + 2.5 * simulatedVelocity;
  // 3µm HPLC: A=6, B=5, C=0.9
  const h3 = 6 + 5 / simulatedVelocity + 0.9 * simulatedVelocity;
  // 1.7µm UHPLC: A=3.4, B=5, C=0.25 (Very flat C-term!)
  const h17 = 3.4 + 5 / simulatedVelocity + 0.25 * simulatedVelocity;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md overflow-hidden animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-white dark:bg-[#070D17] text-slate-900 dark:text-slate-100 rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        {/* =========================================================================
            MODAL HEADER: HPLC vs UHPLC BADGE & CLOSE BUTTON
            ========================================================================= */}
        <div className="px-5 sm:px-7 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-4 bg-slate-50/80 dark:bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center text-white shadow-md shadow-cyan-500/20">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-black tracking-wide font-sans uppercase">
                  {isArabic ? 'المقارنة الفنية الشاملة: HPLC مقابل UHPLC' : 'TECHNICAL COMPARISON: HPLC vs UHPLC'}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 font-bold border border-cyan-300 dark:border-cyan-800">
                  {isArabic ? 'دليل علمي تفاعلي' : 'EDUCATIONAL GUIDE'}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isArabic
                  ? 'لماذا تطورت الكروماتوغرافيا نحو الحبيبات الدقيقة وضغوط 1500 بار؟ وكيف تختار بين التقنيتين؟'
                  : 'Physics, Van Deemter curves, 1500-bar engineering, and method scaling principles.'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
            title={isArabic ? 'إغلاق' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* =========================================================================
            NAVIGATION TABS
            ========================================================================= */}
        <div className="flex items-center px-5 sm:px-7 border-b border-slate-200 dark:border-white/10 bg-slate-100/50 dark:bg-black/20 overflow-x-auto scrollbar-none gap-2 py-2">
          <button
            onClick={() => setActiveTab('matrix')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'matrix'
                ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isArabic ? 'مصفوفة المقارنة الفنية' : 'Comparison Matrix'}</span>
          </button>

          <button
            onClick={() => setActiveTab('van_deemter')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'van_deemter'
                ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isArabic ? 'منحنى فان ديمتر والفيزياء' : 'Van Deemter Physics'}</span>
          </button>

          <button
            onClick={() => setActiveTab('calculator')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'calculator'
                ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>{isArabic ? 'حاسبة تحويل الطرق (USP <621>)' : 'Method Transfer Calculator'}</span>
          </button>

          <button
            onClick={() => setActiveTab('why_uhplc')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'why_uhplc'
                ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{isArabic ? 'لماذا نستخدم UHPLC ومتى نبقى على HPLC؟' : 'Why Choose UHPLC?'}</span>
          </button>
        </div>

        {/* =========================================================================
            MODAL BODY CONTENT
            ========================================================================= */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* -----------------------------------------------------------------------
              TAB 1: COMPREHENSIVE 14-PARAMETER HEAD-TO-HEAD MATRIX
              ----------------------------------------------------------------------- */}
          {activeTab === 'matrix' && (
            <div className="space-y-6">
              {/* Highlight summary cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/10 via-sky-500/5 to-transparent border border-blue-400/20">
                  <div className="flex items-center justify-between text-blue-600 dark:text-blue-400 mb-1.5">
                    <span className="text-xs font-mono font-bold uppercase">{isArabic ? 'السرعة والإنتاجية' : 'ANALYSIS SPEED'}</span>
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">5x - 10x Faster</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {isArabic
                      ? 'اختزال زمن التحليل من 25-40 دقيقة في HPLC إلى 1-3 دقائق فقط في UHPLC.'
                      : 'Run times reduced from 20-40 min down to 1-3 min per injection.'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-400/20">
                  <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 mb-1.5">
                    <span className="text-xs font-mono font-bold uppercase">{isArabic ? 'توفير المذيبات والبيئة' : 'GREEN CHEMISTRY'}</span>
                    <TrendingDown className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">~90% Savings</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {isArabic
                      ? 'استهلاك 1-2 مل فقط من المذيبات العضوية لكل فحص بدلاً من 30-50 مل.'
                      : 'Solvent volume drops from 40 mL down to 2 mL per sample, cutting disposal costs.'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-transparent border border-purple-400/20">
                  <div className="flex items-center justify-between text-purple-600 dark:text-purple-400 mb-1.5">
                    <span className="text-xs font-mono font-bold uppercase">{isArabic ? 'الضغط والجسيمات' : 'HYDRAULIC POWER'}</span>
                    <Gauge className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">1500 BAR / 1.7 µm</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {isArabic
                      ? 'حبيبات تحت 2 ميكرون مع قمم حادة جداً وحساسية كشف واستبانة مضاعفة.'
                      : 'Sub-2µm stationary phases with sub-second peak width and superior peak capacity.'}
                  </p>
                </div>
              </div>

              {/* Head-to-Head Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10 shadow-xs">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 uppercase font-mono font-extrabold border-b border-slate-200 dark:border-white/10">
                    <tr>
                      <th className="py-3 px-4">{isArabic ? 'المعيار الفني / الخاصية' : 'Parameter'}</th>
                      <th className="py-3 px-4 text-sky-700 dark:text-sky-400 bg-sky-50/50 dark:bg-sky-950/20">
                        {isArabic ? 'HPLC التقليدي (المعياري)' : 'Conventional HPLC'}
                      </th>
                      <th className="py-3 px-4 text-cyan-600 dark:text-cyan-300 bg-cyan-50/50 dark:bg-cyan-950/20">
                        {isArabic ? 'UHPLC فائق الأداء (الحديث)' : 'Ultra-High Performance UHPLC'}
                      </th>
                      <th className="py-3 px-4">{isArabic ? 'الأثر العلمي والعملي' : 'Scientific Impact'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                    <tr>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Gauge className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isArabic ? 'الضغط التشغيلي الأقصى' : 'Max Operating Pressure'}</span>
                      </td>
                      <td className="py-3 px-4 font-mono bg-sky-50/30 dark:bg-sky-950/10">400 - 600 bar (5,800 - 8,700 psi)</td>
                      <td className="py-3 px-4 font-mono font-bold text-cyan-600 dark:text-cyan-300 bg-cyan-50/30 dark:bg-cyan-950/10">
                        1,200 - 1,500 bar (17,400 - 22,000 psi)
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {isArabic ? 'التغلب على المقاومة الهيدروليكية العالية لحبيبات الطور الساكن الدقيقة' : 'Overcomes immense backpressure of dense sub-2µm packed beds'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isArabic ? 'قطر حبيبات الطور الساكن (dp)' : 'Stationary Phase Particle Size'}</span>
                      </td>
                      <td className="py-3 px-4 font-mono bg-sky-50/30 dark:bg-sky-950/10">3.0 to 5.0 µm</td>
                      <td className="py-3 px-4 font-mono font-bold text-cyan-600 dark:text-cyan-300 bg-cyan-50/30 dark:bg-cyan-950/10">
                        Sub-2-micron (1.7 to 1.8 µm)
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {isArabic ? 'تقليل مسافة الانتشار الداخلي ومقاومة انتقال المادة بمقدار 9 أضعاف' : '9-fold drop in mass transfer resistance (dp^2 / Dm)'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isArabic ? 'أبعاد العمود الشائعة' : 'Typical Column Dimensions'}</span>
                      </td>
                      <td className="py-3 px-4 font-mono bg-sky-50/30 dark:bg-sky-950/10">4.6 mm ID × 150-250 mm</td>
                      <td className="py-3 px-4 font-mono font-bold text-cyan-600 dark:text-cyan-300 bg-cyan-50/30 dark:bg-cyan-950/10">
                        2.1 mm ID × 50-100 mm
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {isArabic ? 'تقليل استهلاك المذيبات وتجنب التدرجات الحرارية الشعاعية' : 'Minimizes solvent use and limits radial temperature dissipation'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Droplets className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isArabic ? 'معدل تدفق المذيب' : 'Standard Flow Rate'}</span>
                      </td>
                      <td className="py-3 px-4 font-mono bg-sky-50/30 dark:bg-sky-950/10">1.0 - 2.0 mL/min</td>
                      <td className="py-3 px-4 font-mono font-bold text-cyan-600 dark:text-cyan-300 bg-cyan-50/30 dark:bg-cyan-950/10">
                        0.2 - 0.5 mL/min
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {isArabic ? 'توفير 80-90% من تكلفة المذيبات والتخلص من النفايات الكيميائية' : 'Drastic cut in hazardous organic waste and mobile phase purchase costs'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isArabic ? 'زمن التحليل النموذجي' : 'Typical Analysis Time'}</span>
                      </td>
                      <td className="py-3 px-4 font-mono bg-sky-50/30 dark:bg-sky-950/10">15 - 45 minutes</td>
                      <td className="py-3 px-4 font-mono font-bold text-cyan-600 dark:text-cyan-300 bg-cyan-50/30 dark:bg-cyan-950/10">
                        1 - 3 minutes (Fast screening)
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {isArabic ? 'مضاعفة إنتاجية المختبر بمقدار 5 إلى 10 أضعاف يومياً' : '5x-10x throughput surge in pharmaceutical release testing'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isArabic ? 'عرض القمة الكروماتوغرافية (w)' : 'Chromatographic Peak Width'}</span>
                      </td>
                      <td className="py-3 px-4 font-mono bg-sky-50/30 dark:bg-sky-950/10">10 to 30 seconds</td>
                      <td className="py-3 px-4 font-mono font-bold text-cyan-600 dark:text-cyan-300 bg-cyan-50/30 dark:bg-cyan-950/10">
                        0.8 to 2.0 seconds (Sub-second)
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {isArabic ? 'ارتفاع القمة لنفس كمية المادة مما يضاعف حساسية الكشف (S/N)' : 'Narrower peaks mean higher peak height and lower LOD/LOQ'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isArabic ? 'الحجم الميت خارج العمود' : 'Extra-Column Dispersion'}</span>
                      </td>
                      <td className="py-3 px-4 font-mono bg-sky-50/30 dark:bg-sky-950/10">20 - 40 µL</td>
                      <td className="py-3 px-4 font-mono font-bold text-cyan-600 dark:text-cyan-300 bg-cyan-50/30 dark:bg-cyan-950/10">
                        &lt; 3 - 5 µL (Nano-bore tubing)
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {isArabic ? 'يمنع اتساع القمم الدقيقة خارج العمود ويحافظ على استبانة الفصل' : 'Preserves column efficiency without extra-column dilution'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Sliders className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isArabic ? 'خلية التدفق في الكاشف' : 'Detector Flow Cell Volume'}</span>
                      </td>
                      <td className="py-3 px-4 font-mono bg-sky-50/30 dark:bg-sky-950/10">8 - 13 µL (10 mm path)</td>
                      <td className="py-3 px-4 font-mono font-bold text-cyan-600 dark:text-cyan-300 bg-cyan-50/30 dark:bg-cyan-950/10">
                        0.5 - 1.0 µL (Light-Pipe 60 mm)
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {isArabic ? 'تقنية أنبوب الضوء تعطي حساسية أعلى بـ 5 أضعاف بحجم مجهري' : 'Total internal reflection gives 5x optical signal without band broadening'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isArabic ? 'سرعة التقاط الكاشف الضوئي' : 'Detector Acquisition Rate'}</span>
                      </td>
                      <td className="py-3 px-4 font-mono bg-sky-50/30 dark:bg-sky-950/10">10 to 20 Hz</td>
                      <td className="py-3 px-4 font-mono font-bold text-cyan-600 dark:text-cyan-300 bg-cyan-50/30 dark:bg-cyan-950/10">
                        80 to 240 Hz
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {isArabic ? 'تسجيل 20-30 نقطة على الأقل عبر القمة الضيقة لضمان دقة المساحة' : 'Captures sufficient data points across 1-second peaks for accurate integration'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isArabic ? 'ظاهرة التسخين اللزج والاحتكاك' : 'Frictional Heating Effects'}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400 bg-sky-50/30 dark:bg-sky-950/10">
                        {isArabic ? 'مهملة تماماً (&lt; 0.5°C)' : 'Negligible (< 0.5°C)'}
                      </td>
                      <td className="py-3 px-4 font-bold text-amber-600 dark:text-amber-400 bg-cyan-50/30 dark:bg-cyan-950/10">
                        {isArabic ? 'شديدة جداً (تتطلب تسخين نشط)' : 'Severe (Requires active eluent pre-heating)'}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {isArabic ? 'ضرورة وجود معالجة حرارية نشطة لمنع انشطار القمم الكروماتوغرافية' : 'Radial thermal gradients require active pre-heating to prevent peak splitting'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* -----------------------------------------------------------------------
              TAB 2: VAN DEEMTER EQUATION & CHROMATOGRAPHIC PHYSICS
              ----------------------------------------------------------------------- */}
          {activeTab === 'van_deemter' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-cyan-500" />
                  <span>{isArabic ? 'فيزياء منحنى فان ديمتر (Van Deemter Equation)' : 'The Physics of the Van Deemter Equation'}</span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isArabic
                    ? 'تعد معادلة فان ديمتر الأساس الرياضي والفيزيائي الذي يفسر ثورة الـ UHPLC. تصف المعادلة ارتفاع الصفيحة النظرية (HETP - H) الذي يعبر عن عرض القمة الكروماتوغرافية (كلما كان H أصغر، كان العمود أكفأ والقمة أضيق):'
                    : 'The Van Deemter equation mathematically governs peak broadening and proves why UHPLC revolutionized analytical separation. A smaller plate height (H) corresponds to higher theoretical plates and sharper peaks:'}
                </p>

                {/* Mathematical Formula Box */}
                <div className="my-4 p-4 rounded-xl bg-white dark:bg-black/40 border border-cyan-500/30 font-mono text-center space-y-2">
                  <div className="text-base sm:text-xl font-black text-cyan-600 dark:text-cyan-300">
                    H = A + B / u + C · u
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-white/10">
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200">A (Eddy Diffusion):</strong>{' '}
                      {isArabic ? 'تعدد المسارات (يتناسب مع قطر الحبيبة dp)' : 'Multiple flow paths ∝ dp'}
                    </div>
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200">B / u (Longitudinal):</strong>{' '}
                      {isArabic ? 'الانتشار الطولي للمادة عند السرعات البطيئة' : 'Axial molecular diffusion ∝ 1/u'}
                    </div>
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200">C · u (Mass Transfer):</strong>{' '}
                      {isArabic ? 'مقاومة انتقال المادة ∝ dp^2' : 'Resistance to mass transfer ∝ dp^2'}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800/40 text-xs text-cyan-900 dark:text-cyan-200 leading-relaxed">
                  <strong>{isArabic ? 'السر العلمي المحوري:' : 'The Core Scientific Secret:'}</strong>{' '}
                  {isArabic
                    ? 'في الـ HPLC التقليدي (5 ميكرون)، يكون الحد C كبيراً جداً لأنه يتناسب مع مربع قطر الحبيبة (5^2 = 25). لذلك عند زيادة سرعة التدفق u يتصاعد المنحنى بشكل حاد ويفقد العمود كفاءته تماماً. أما في الـ UHPLC (1.7 ميكرون)، فإن (1.7^2 = 2.89) أي أقل بـ 9 أضعاف! ولذلك يصبح المنحنى مسطحاً تماماً عند السرعات العالية، مما يتيح العمل بسرعة تدفق 5 أضعاف دون أي فقدان للاستبانة!'
                    : 'In standard HPLC (5 µm), the C-term is large (5^2 = 25). Accelerating mobile phase velocity (u) causes H to skyrocket, ruining resolution. In UHPLC (1.7 µm), dp^2 drops to 2.89 (an 8.6-fold reduction!). The C-term slope becomes virtually flat. Analysts can pump at 5x higher velocities with identical theoretical plates!'}
                </div>
              </div>

              {/* Interactive Curve Visualizer */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#0A1220] border border-slate-200 dark:border-white/10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isArabic ? 'المحاكي التفاعلي لمنحنى فان ديمتر' : 'Interactive Van Deemter Curve Visualizer'}
                    </h4>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {isArabic ? 'حرك مؤشر السرعة لرؤية كفاءة الفصل ومقارنة ارتفاع الصفيحة H' : 'Slide linear velocity to observe theoretical plate heights'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                      {isArabic ? 'السرعة الخطية (u):' : 'Linear Velocity (u):'} {simulatedVelocity.toFixed(1)} mm/s
                    </span>
                    <input
                      type="range"
                      min="0.5"
                      max="6.0"
                      step="0.1"
                      value={simulatedVelocity}
                      onChange={(e) => setSimulatedVelocity(parseFloat(e.target.value))}
                      className="w-32 accent-cyan-500 cursor-pointer"
                    />
                  </div>
                </div>

                {/* SVG Curves Graph */}
                <div className="relative w-full h-64 bg-slate-900 rounded-2xl p-4 overflow-hidden border border-slate-800">
                  <svg className="w-full h-full" viewBox="0 0 500 220">
                    {/* Grid lines */}
                    <line x1="50" y1="20" x2="50" y2="180" stroke="#334155" strokeWidth="1.5" />
                    <line x1="50" y1="180" x2="480" y2="180" stroke="#334155" strokeWidth="1.5" />

                    {/* Axis Labels */}
                    <text x="250" y="205" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">
                      {isArabic ? 'السرعة الخطية للتدفق u (mm/s) →' : 'Mobile Phase Linear Velocity u (mm/s) →'}
                    </text>
                    <text x="20" y="100" fill="#94a3b8" fontSize="10" textAnchor="middle" transform="rotate(-90 20 100)" fontFamily="monospace">
                      {isArabic ? 'ارتفاع الصفيحة H (µm) ↑' : 'Plate Height H (µm) ↑'}
                    </text>

                    {/* Curve 1: HPLC 5 µm (Steep rise) */}
                    <path
                      d="M 60 140 Q 120 70 200 95 T 470 170"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2.5"
                    />

                    {/* Curve 2: HPLC 3 µm */}
                    <path
                      d="M 60 150 Q 130 90 220 100 T 470 135"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                    />

                    {/* Curve 3: UHPLC 1.7 µm (Flat plateau) */}
                    <path
                      d="M 60 160 Q 150 120 250 122 T 470 125"
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="3.5"
                    />

                    {/* Dynamic velocity indicator line */}
                    {(() => {
                      const xPos = 50 + ((simulatedVelocity - 0.5) / 5.5) * 420;
                      return (
                        <g>
                          <line x1={xPos} y1="20" x2={xPos} y2="180" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />
                          <circle cx={xPos} cy="180" r="4" fill="#38bdf8" />
                        </g>
                      );
                    })()}
                  </svg>

                  {/* Legend Overlay */}
                  <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md p-2.5 rounded-xl border border-white/10 text-[10px] font-mono space-y-1">
                    <div className="flex items-center gap-1.5 text-red-400">
                      <span className="w-3 h-1 bg-red-500 rounded-full" />
                      <span>HPLC 5.0 µm (H = {h5.toFixed(1)} µm)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-400">
                      <span className="w-3 h-1 bg-amber-500 rounded-full" />
                      <span>HPLC 3.0 µm (H = {h3.toFixed(1)} µm)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                      <span className="w-3 h-1.5 bg-cyan-400 rounded-full" />
                      <span>UHPLC 1.7 µm (H = {h17.toFixed(1)} µm) ★</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                    <span className="text-[10px] font-mono text-red-500 font-bold block">HPLC 5.0 µm</span>
                    <span className="text-lg font-black font-mono text-red-600 dark:text-red-400">H = {h5.toFixed(1)} µm</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {simulatedVelocity > 3 ? (isArabic ? 'كفاءة منهارة بسبب مقاومة النقل' : 'Severe mass transfer penalty') : (isArabic ? 'كفاءة مقبولة عند تدفق بطيء' : 'Good only at low speed')}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <span className="text-[10px] font-mono text-amber-500 font-bold block">HPLC 3.0 µm</span>
                    <span className="text-lg font-black font-mono text-amber-600 dark:text-amber-400">H = {h3.toFixed(1)} µm</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">{isArabic ? 'حل متوسط بضغط 400 بار' : 'Intermediate speed/pressure'}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                    <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 font-bold block">UHPLC 1.7 µm</span>
                    <span className="text-lg font-black font-mono text-cyan-700 dark:text-cyan-300">H = {h17.toFixed(1)} µm</span>
                    <span className="text-[10px] text-cyan-600 dark:text-cyan-400 block mt-0.5 font-bold">
                      {isArabic ? 'أعلى كفاءة وأضيق قمة ثابتة دوماً' : 'Optimal flat curve at any velocity'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* -----------------------------------------------------------------------
              TAB 3: INTERACTIVE METHOD TRANSFER CALCULATOR (USP <621>)
              ----------------------------------------------------------------------- */}
          {activeTab === 'calculator' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1.5">
                  <Calculator className="w-5 h-5 text-cyan-500" />
                  <span>{isArabic ? 'حاسبة تحويل الطرق التحليلية (USP <621> Method Transfer Calculator)' : 'USP <621> Method Transfer Calculator'}</span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isArabic
                    ? 'عند نقل طريقة من فحص HPLC تقليدي (طول 150-250 مم وحبيبات 5 ميكرون) إلى UHPLC (50-100 مم وحبيبات 1.7 ميكرون)، يجب ضبط التدفق وحجم الحقن هندسياً للحفاظ على نفس الانتقائية وعوامل الاحتفاظ:'
                    : 'Geometrically scale flow rate, injection volume, and run times when transferring legacy HPLC pharmacopeia methods to UHPLC columns:'}
                </p>
              </div>

              {/* Calculator Inputs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Source HPLC Column Settings */}
                <div className="p-5 rounded-2xl bg-white dark:bg-[#0A1220] border border-sky-400/30 space-y-3.5 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2">
                    <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 uppercase">
                      {isArabic ? '1. مواصفات طريقة HPLC الأصلية' : '1. Original HPLC Method'}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 font-bold">
                      5 µm Standard
                    </span>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] text-slate-600 dark:text-slate-400 flex justify-between">
                      <span>{isArabic ? 'طول العمود (L1):' : 'Column Length (L1):'}</span>
                      <strong className="font-mono text-slate-900 dark:text-white">{hplcLength} mm</strong>
                    </label>
                    <input
                      type="range"
                      min="100"
                      max="250"
                      step="50"
                      value={hplcLength}
                      onChange={(e) => setHplcLength(Number(e.target.value))}
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] text-slate-600 dark:text-slate-400 flex justify-between">
                      <span>{isArabic ? 'القطر الداخلي للعمود (dc1):' : 'Column ID (dc1):'}</span>
                      <strong className="font-mono text-slate-900 dark:text-white">{hplcId} mm</strong>
                    </label>
                    <select
                      value={hplcId}
                      onChange={(e) => setHplcId(Number(e.target.value))}
                      className="w-full p-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-xs font-mono"
                    >
                      <option value={4.6}>4.6 mm (Standard HPLC)</option>
                      <option value={4.0}>4.0 mm</option>
                      <option value={3.0}>3.0 mm</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] text-slate-600 dark:text-slate-400 flex justify-between">
                      <span>{isArabic ? 'معدل التدفق (F1):' : 'Flow Rate (F1):'}</span>
                      <strong className="font-mono text-slate-900 dark:text-white">{hplcFlow.toFixed(2)} mL/min</strong>
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="2.5"
                      step="0.1"
                      value={hplcFlow}
                      onChange={(e) => setHplcFlow(Number(e.target.value))}
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] text-slate-600 dark:text-slate-400 flex justify-between">
                      <span>{isArabic ? 'حجم الحقن (Vinj1):' : 'Injection Volume (Vinj1):'}</span>
                      <strong className="font-mono text-slate-900 dark:text-white">{hplcInj} µL</strong>
                    </label>
                    <input
                      type="range"
                      min="5"
                      max="50"
                      step="5"
                      value={hplcInj}
                      onChange={(e) => setHplcInj(Number(e.target.value))}
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] text-slate-600 dark:text-slate-400 flex justify-between">
                      <span>{isArabic ? 'زمن التحليل الإجمالي (t1):' : 'Total Run Time (t1):'}</span>
                      <strong className="font-mono text-slate-900 dark:text-white">{hplcTime} min</strong>
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="60"
                      step="5"
                      value={hplcTime}
                      onChange={(e) => setHplcTime(Number(e.target.value))}
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Target Scaled UHPLC Method */}
                <div className="p-5 rounded-2xl bg-white dark:bg-[#0A1220] border border-cyan-400/40 space-y-3.5 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2">
                    <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 uppercase">
                      {isArabic ? '2. الطريقة المحسوبة على جهاز UHPLC' : '2. Scaled UHPLC Method'}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 font-bold">
                      1.7 µm Sub-2µm
                    </span>
                  </div>

                  {/* Results Display */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/5">
                      <span className="text-[10px] font-mono uppercase text-slate-500 block">
                        {isArabic ? 'التدفق المحسوب (F2):' : 'Scaled Flow (F2):'}
                      </span>
                      <span className="text-base font-black font-mono text-cyan-600 dark:text-cyan-300">
                        {calculatedFlow} mL/min
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/5">
                      <span className="text-[10px] font-mono uppercase text-slate-500 block">
                        {isArabic ? 'حجم الحقن (Vinj2):' : 'Scaled Inj Vol (Vinj2):'}
                      </span>
                      <span className="text-base font-black font-mono text-cyan-600 dark:text-cyan-300">
                        {calculatedInj} µL
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 col-span-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400 font-bold block">
                            {isArabic ? 'زمن التحليل الجديد المختزل (t2):' : 'New Shortened Run Time (t2):'}
                          </span>
                          <span className="text-2xl font-black font-mono text-emerald-700 dark:text-emerald-300">
                            {calculatedTime} min
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                            {(hplcTime / calculatedTime).toFixed(1)}x Faster
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Solvent Comparison Ticker */}
                  <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-400">{isArabic ? 'استهلاك مذيب HPLC:' : 'HPLC Solvent per run:'}</span>
                      <strong className="font-mono text-red-500">{hplcSolvent} mL</strong>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-400">{isArabic ? 'استهلاك مذيب UHPLC:' : 'UHPLC Solvent per run:'}</span>
                      <strong className="font-mono text-emerald-500">{uhplcSolvent} mL</strong>
                    </div>
                    <div className="pt-1.5 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-bold text-cyan-600 dark:text-cyan-400">
                      <span>{isArabic ? 'نسبة الوفر المالي والبيئي:' : 'Total Solvent Saved:'}</span>
                      <span>{solventSavings}% Reduction</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* -----------------------------------------------------------------------
              TAB 4: WHY USE UHPLC AND WHEN TO KEEP HPLC
              ----------------------------------------------------------------------- */}
          {activeTab === 'why_uhplc' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* 1. WHY CHOOSE UHPLC */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent border border-cyan-500/30 space-y-3.5">
                  <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
                    <CheckCircle2 className="w-5 h-5" />
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {isArabic ? 'لماذا نستخدم UHPLC كتقنية أحدث وأقوى؟' : 'Why Use UHPLC? (Key Advantages)'}
                    </h4>
                  </div>

                  <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-900 dark:text-white">{isArabic ? 'مضاعفة سرعة الفحوصات 10 أضعاف:' : '10x Faster Sample Throughput:'}</strong>{' '}
                        {isArabic
                          ? 'في مصانع الأدوية ومختبرات الفحص الروتيني، إنجاز 300 عينة يومياً بدلاً من 30 عينة يوفر آلاف ساعات العمل ويسرع الإفراج عن التشغيلات.'
                          : 'High-throughput batch release in pharma QC testing hundreds of vials per day.'}
                      </span>
                    </li>

                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-900 dark:text-white">{isArabic ? 'توفير هائل في شراء المذيبات والنفايات:' : 'Massive Solvent & Waste Savings:'}</strong>{' '}
                        {isArabic
                          ? 'استهلاك 1-2 مل لكل تحليل بدلاً من 40 مل يقلل استهلاك الأسيتونتريل والميثانول بنسبة 90%، مما يوفر عشرات آلاف الدولارات سنوياً ويدعم الكيمياء الخضراء.'
                          : 'Cuts toxic organic waste disposal fees by 90% while using a fraction of acetonitrile and methanol.'}
                      </span>
                    </li>

                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-900 dark:text-white">{isArabic ? 'حساسية كشف فائقة للمركبات النزرة:' : 'Superior Detection Sensitivity:'}</strong>{' '}
                        {isArabic
                          ? 'القمم فائقة الضيق (1-2 ثانية) تكون أكثر ارتفاعاً، مما يرفع نسبة الإشارة إلى التشويش (S/N) ويكشف الشوائب الدوائية بمستويات متناهية الصغر.'
                          : 'Narrower peaks mean higher peak heights for identical mass, lowering limits of detection (LOD/LOQ).'}
                      </span>
                    </li>

                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-900 dark:text-white">{isArabic ? 'التوافق المثالي مع مطياف الكتلة (LC-MS/MS):' : 'Optimal Coupling with Mass Spectrometry:'}</strong>{' '}
                        {isArabic
                          ? 'تدفقات 0.2-0.4 مل/دقيقة تتبخر وتتأين بكفاءة كاملة في مصدر الرذاذ الإلكتروني (ESI) دون الحاجة لتقسيم التدفق.'
                          : 'Low micro-flow rates atomize efficiently in electrospray ionization sources without splitting.'}
                      </span>
                    </li>
                  </ul>
                </div>

                {/* 2. WHEN HPLC IS STILL PREFERRED */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 via-transparent to-transparent border border-amber-500/30 space-y-3.5">
                  <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                    <AlertTriangle className="w-5 h-5" />
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {isArabic ? 'متى نفضل البقاء على HPLC التقليدي؟' : 'When is Standard HPLC Still Preferred?'}
                    </h4>
                  </div>

                  <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-900 dark:text-white">{isArabic ? 'طرق دساتير الأدوية المعتمدة (USP / EP):' : 'Official Pharmacopeial Monographs:'}</strong>{' '}
                        {isArabic
                          ? 'العديد من الأدوية تمتلك طرقاً معتمدة تاريخياً تنص حرفياً على أعمدة 5 ميكرون وأبعاد 4.6×250 مم، وتعديلها يتطلب إعادة تحقق وتصديق روتيني طويل.'
                          : 'Legacy pharmacopeial assays validated specifically for 5 µm columns under strict regulatory approval.'}
                      </span>
                    </li>

                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-900 dark:text-white">{isArabic ? 'العينات البيولوجية الخام وشديدة الاتساخ:' : 'Dirty or Particulate-Heavy Samples:'}</strong>{' '}
                        {isArabic
                          ? 'عينات التربة، النفط الخام، والمستخلصات النباتية تحتوي جزيئات تسد فلاتر UHPLC (0.2 ميكرون) بسرعة، بينما يتحملها HPLC التقليدي بفضل فلاتر الـ 2 ميكرون.'
                          : 'Crude botanicals or biological matrices can clog 0.2 µm frits rapidly if sample prep is imperfect.'}
                      </span>
                    </li>

                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-900 dark:text-white">{isArabic ? 'التكلفة التشغيلية وصيانة الضغط:' : 'Lower Capital & Maintenance Costs:'}</strong>{' '}
                        {isArabic
                          ? 'أجهزة HPLC التقليدية وموانع تسربها وصماماتها أقل تكلفة، وأبسط في الصيانة الدورية مقارنة بأنظمة 1500 بار.'
                          : 'HPLC seals, rotors, and fittings are inexpensive and simpler to troubleshoot for routine labs.'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Quick switch CTA */}
              {onSelectInstrument && (
                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-cyan-500" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {isArabic ? 'هل ترغب في استكشاف نموذج UHPLC ثلاثي الأبعاد الآن؟' : 'Explore the 3D UHPLC Showroom Model Now'}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      onSelectInstrument('generic_uhplc');
                      onClose();
                    }}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs uppercase tracking-wider transition cursor-pointer shadow-md shadow-cyan-500/20"
                  >
                    {isArabic ? 'الانتقال إلى جهاز UHPLC ثلاثي الأبعاد ↗' : 'Switch to UHPLC 3D ↗'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
