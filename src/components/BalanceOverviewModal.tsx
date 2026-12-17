import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Layers,
  Activity,
  ShieldCheck,
  Zap,
  Award,
  Sparkles,
  Info,
  Scale,
  Sliders,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { CategoryTheme, Instrument } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode: boolean;
  theme: CategoryTheme;
  instrument?: Instrument;
}

export const BalanceOverviewModal: React.FC<Props> = ({
  isOpen,
  onClose,
  isArabic,
  isDarkMode,
  theme,
  instrument,
}) => {
  const [activeTab, setActiveTab] = useState<'principles' | 'components' | 'usp41' | 'specs'>('principles');

  if (!isOpen) return null;

  const isCustomBalance = instrument && instrument.id !== 'generic_analytical_balance';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div
        className={`relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl shadow-2xl overflow-hidden border ${
          isDarkMode
            ? 'bg-[#0A1220] border-sky-500/30 text-slate-100 shadow-sky-950/50'
            : 'bg-white border-sky-200 text-slate-800 shadow-xl'
        }`}
      >
        {/* MODAL HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-500">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-black uppercase tracking-wider text-sky-600 dark:text-cyan-400 bg-sky-100 dark:bg-sky-950/80 px-2 py-0.5 rounded-md border border-sky-300 dark:border-sky-800/40">
                  {isArabic ? 'تصنيف الموازين الدستورية' : 'LABORATORY BALANCES'}
                </span>
                <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-300 dark:border-emerald-800/40">
                  USP &lt;41&gt; / &lt;1251&gt;
                </span>
              </div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                {isCustomBalance
                  ? (isArabic ? instrument.nameAr : instrument.nameEn)
                  : (isArabic
                      ? 'الميزان التحليلي الإلكتروني فائق الدقة (0.1 mg / 220 g)'
                      : 'Electronic Analytical Balance (0.1 mg / 220 g)')}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TABS NAVIGATION */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-slate-200 dark:border-white/10 bg-slate-100/50 dark:bg-slate-900/30 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('principles')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border-b-2 ${
              activeTab === 'principles'
                ? 'border-sky-500 text-sky-600 dark:text-cyan-300 bg-white dark:bg-[#0A1220]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              <span>{isArabic ? 'مبدأ التعويض الكهرومغناطيسي' : 'EMFC Principle'}</span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('usp41')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border-b-2 ${
              activeTab === 'usp41'
                ? 'border-sky-500 text-sky-600 dark:text-cyan-300 bg-white dark:bg-[#0A1220]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isArabic ? 'معايير دستور الأدوية USP <41>' : 'USP <41> Compliance'}</span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('specs')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border-b-2 ${
              activeTab === 'specs'
                ? 'border-sky-500 text-sky-600 dark:text-cyan-300 bg-white dark:bg-[#0A1220]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" />
              <span>{isArabic ? 'المواصفات الفنية المعتمدة' : 'Technical Specifications'}</span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('components')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border-b-2 ${
              activeTab === 'components'
                ? 'border-sky-500 text-sky-600 dark:text-cyan-300 bg-white dark:bg-[#0A1220]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>
                {isCustomBalance
                  ? (isArabic ? `المكونات الـ ${instrument.components.length} الرئيسية` : `${instrument.components.length} Core Sub-Components`)
                  : (isArabic ? 'المكونات الـ 8 الرئيسية' : '8 Core Sub-Components')}
              </span>
            </span>
          </button>
        </div>

        {/* MODAL BODY CONTENT */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'principles' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Formula Card */}
              <div className="bg-gradient-to-r from-sky-500/10 via-blue-500/5 to-transparent border border-sky-400/30 rounded-2xl p-5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 block mb-1">
                  {isArabic ? 'معادلة قوة لورنتز الكهرومغناطيسية' : 'Lorentz Electromagnetic Force Law'}
                </span>
                <div className="font-mono text-2xl font-black text-slate-900 dark:text-white py-2">
                  F = B · I · L = m · g
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isArabic
                    ? 'حيث F قوة التعويض الناتجة بنيوتن، B كثافة التدفق للمغناطيس الدائم، I شدة التيار المار بالملف، L طول السلك الفعال، m كتلة العينة بالكيلوغرام، و g تسارع الجاذبية الأرضية المحلي.'
                    : 'Where F is the counteracting Lorentz force (N), B is the magnetic flux density of the permanent neodymium magnet, I is the compensation electric current, L is the active coil wire length, m is the sample mass, and g is the local gravitational acceleration.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-2xl p-4">
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-sky-500" />
                    <span>{isArabic ? 'حلقة التغذية العكسية المغلقة (Closed-Loop)' : 'Closed-Loop Optical Position Nulling'}</span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isArabic
                      ? 'عند وضع كتلة على الكفة، ينحرف ذراع الرافعة بمقدار بضعة نانومترات. يرصد حساس ضوئي فوتودايودي هذا الانحراف، فيقوم معالج PID بضخ تيار كهربائي دقيق في الملف المتحرك لإنتاج قوة معاكسة تعيد الذراع فوراً إلى وضع الاتزان الصفري خلال أجزاء من الثانية.'
                      : 'When mass is placed on the pan, the lever arm deflects by a few nanometers. A high-resolution optoelectronic sensor detects this shift, and a digital PID controller increases coil current, restoring the lever to its neutral null position in milliseconds.'}
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-2xl p-4">
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>{isArabic ? 'سبيكة الألمنيوم الأحادية (MonoBloc)' : 'Monolithic Single-Billet Architecture'}</span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isArabic
                      ? 'بدلاً من استخدام العشرات من البراغي والمفاصل المعدنية المعرضة للارتخاء والتأكل بمرور السنوات، يتم نحت خلية القياس بالكامل بواسطة التفريغ الكهربائي (EDM) من كتلة ألمنيوم طيراني واحدة، مما يمنحها استقراراً لا يضاهى ومقاومة للصدمات.'
                      : 'Rather than using dozens of individual links and screws susceptible to thermal fatigue and drift, the entire monolithic flexure cell is wire-EDM cut from a single aircraft aluminum alloy billet, providing unbeatable long-term repeatability.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'usp41' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800/40 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-extrabold text-sm mb-2">
                  <Award className="w-5 h-5" />
                  <span>{isArabic ? 'دستور الأدوية الأمريكي USP <41> والحد الأدنى لوزن العينة' : 'USP Chapter <41> Balances & Minimum Weight'}</span>
                </div>
                <div className="font-mono text-xl font-bold text-slate-900 dark:text-white py-1">
                  m<sub>min</sub> = 2 · s / 0.10% = 2000 · s
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                  {isArabic
                    ? 'يشترط دستور الأدوية ألا يتجاوز الانحراف المعياري النسبي للتكرارية (2s / m) نسبة 0.10%. إذا كان الانحراف المعياري للميزان s = 0.041 mg، فإن أقل وزن مسموح به دستورياً هو 82 mg. يمنع وزن كميات أقل من هذا الحد في التحليل الدوائي المعتمد.'
                    : 'USP <41> mandates that repeatability error (2s / m) must not exceed 0.10%. If standard deviation s = 0.041 mg, the smallest permissible sample mass is m_min = 82 mg. Any weighing below this value violates pharmacopeial compliance.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02]">
                  <span className="text-[10px] font-mono font-bold text-slate-400 block mb-1">REPEATABILITY (تكرارية)</span>
                  <div className="text-lg font-black text-slate-900 dark:text-white">s ≤ 0.05 mg</div>
                  <p className="text-[11px] text-slate-500 mt-1">10 weighings of a test mass per USP &lt;41&gt;.</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02]">
                  <span className="text-[10px] font-mono font-bold text-slate-400 block mb-1">ACCURACY (دقة القياس)</span>
                  <div className="text-lg font-black text-slate-900 dark:text-white">±0.05% error</div>
                  <p className="text-[11px] text-slate-500 mt-1">Between 5% and 100% of max capacity.</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02]">
                  <span className="text-[10px] font-mono font-bold text-slate-400 block mb-1">AUDIT TRAIL (تتبع السجلات)</span>
                  <div className="text-lg font-black text-slate-900 dark:text-white">21 CFR Part 11</div>
                  <p className="text-[11px] text-slate-500 mt-1">Secure electronic signatures and logs.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 dark:bg-white/5 font-mono text-[11px] text-slate-500 border-b border-slate-200 dark:border-white/10">
                    <tr>
                      <th className="p-3">{isArabic ? 'المعيار الفني' : 'Parameter'}</th>
                      <th className="p-3">{isArabic ? 'القيمة المعيارية' : 'Specification'}</th>
                      <th className="p-3">{isArabic ? 'المرجع والاعتماد' : 'Standard / Test'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-slate-700 dark:text-slate-300">
                    <tr>
                      <td className="p-3 font-bold">{isArabic ? 'الحساسية (Readability d)' : 'Readability (d)'}</td>
                      <td className="p-3 font-mono font-bold text-sky-600 dark:text-cyan-400">0.1 mg (0.0001 g)</td>
                      <td className="p-3">OIML Class I / USP &lt;41&gt;</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{isArabic ? 'السعة القصوى (Maximum Capacity)' : 'Maximum Capacity'}</td>
                      <td className="p-3 font-mono font-bold">220 g</td>
                      <td className="p-3">Full range tare</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{isArabic ? 'التكرارية (Repeatability at 200 g)' : 'Repeatability (at 200 g)'}</td>
                      <td className="p-3 font-mono">± 0.05 mg</td>
                      <td className="p-3">Standard deviation (10 rep)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{isArabic ? 'الخطية (Linearity Deviation)' : 'Linearity Deviation'}</td>
                      <td className="p-3 font-mono">± 0.1 mg</td>
                      <td className="p-3">Across entire range</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{isArabic ? 'زمن الاستقرار (Stabilization Time)' : 'Typical Response Time'}</td>
                      <td className="p-3 font-mono">1.5 s</td>
                      <td className="p-3">Digital IIR filter optimized</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{isArabic ? 'المعايرة الذاتية (Auto-Adjustment)' : 'Internal Auto-Calibration'}</td>
                      <td className="p-3 font-mono text-emerald-600 dark:text-emerald-400">isoCAL / FACT</td>
                      <td className="p-3">ΔT = 1.5 K or 4 hours elapsed</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{isArabic ? 'قطر كفة الوزن (Weighing Pan Size)' : 'Weighing Pan Diameter'}</td>
                      <td className="p-3 font-mono">Ø 90 mm</td>
                      <td className="p-3">Stainless steel 316L electropolished</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">{isArabic ? 'تفريغ الشحنات (Anti-Static)' : 'Electrostatic Deionizer'}</td>
                      <td className="p-3 font-mono">Integrated bipolar ionizer</td>
                      <td className="p-3">Discharge time &lt; 2 s at 10 kV</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'components' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 animate-in fade-in duration-150">
              {(isCustomBalance
                ? instrument.components.map((comp, idx) => ({
                    id: String(idx + 1),
                    nameEn: comp.nameEn,
                    nameAr: comp.nameAr,
                    descEn: comp.subtitleEn || comp.descriptionEn,
                    descAr: comp.subtitleAr || comp.descriptionAr,
                  }))
                : [
                {
                  id: '1',
                  nameEn: 'Anti-Static Glass Draft Shield',
                  nameAr: 'حجرة الوزن الزجاجية المضادة للشحنات',
                  descEn: 'Frameless ITO-coated glass sliding doors eliminating air turbulence and static forces.',
                  descAr: 'أبواب زجاجية انزلاقية مطلية بمادة موصلة تمنع دوامات الهواء وتعزل الشحنات الساكنة.',
                },
                {
                  id: '2',
                  nameEn: 'Stainless Steel 316L Pan & Draft Ring',
                  nameAr: 'كفة الوزن وحلقة كسر التيارات الصاعدة',
                  descEn: 'Ø 90 mm non-magnetic pan with peripheral draft diffuser for corner-load stability.',
                  descAr: 'كفة فولاذية غير قابلة للتمغنط محاطة بحلقة لكسر التيارات الهوائية لضمان استقرار التحميل اللامركزي.',
                },
                {
                  id: '3',
                  nameEn: 'Monolithic EMFC Weighing Transducer',
                  nameAr: 'خلية قياس التعويض الكهرومغناطيسي الأحادية',
                  descEn: 'Single-billet aluminum flexure block generating nano-precise Lorentz counterforce.',
                  descAr: 'كتلة ألمنيوم طيراني أحادية تولد قوة لورنتز الكهرومغناطيسية المضادة لوزن العينة بدقة متناهية.',
                },
                {
                  id: '4',
                  nameEn: 'Touch Terminal & Stability Display',
                  nameAr: 'شاشة التحكم اللمسية ومؤشر الاستقرار',
                  descEn: 'Live mass display, tare/zero touch keys, stability ring indicator, and capacity tracker.',
                  descAr: 'شاشة ملونة تعرض الوزن الفوري ومؤشر استقرار القراءة وشريط السعة وتنبيه أقل وزن.',
                },
                {
                  id: '5',
                  nameEn: 'Motorized Internal isoCAL Weights',
                  nameAr: 'أوزان المعايرة الداخلية المؤتمتة',
                  descEn: 'Class E2 reference masses deployed automatically by servo motor upon thermal shift.',
                  descAr: 'كتل عيارية من رتبة E2 تنزل آلياً بمحرك سيرفو لمعايرة الميزان ذاتياً عند تغير الحرارة.',
                },
                {
                  id: '6',
                  nameEn: 'Optical Spirit Level & Leveling Feet',
                  nameAr: 'ميزان الماء البصري وأقدام الضبط الأفقية',
                  descEn: 'Backlit illuminated level bubble with precision knurled brass feet to eliminate tilt cosine error.',
                  descAr: 'فقاعة ميزان استواء مائي مضيئة مع أقدام نحاسية مسننة لتسوية أفقية تامة تمنع أخطاء الميل.',
                },
                {
                  id: '7',
                  nameEn: 'Integrated Electrostatic Ionizer',
                  nameAr: 'مؤين تفريغ الشحنات الكهروستاتيكية',
                  descEn: 'Point discharge emitter neutralizing charged powders and plastic weighing boats in seconds.',
                  descAr: 'مولد أيونات ثنائي القطبية يزيل الشحنات الساكنة العالقة بالمساحيق والعبوات فوراً.',
                },
                {
                  id: '8',
                  nameEn: 'Connectivity & 21 CFR Part 11 Audit Trail',
                  nameAr: 'منافذ الاتصال وسجل التدقيق الدستوري',
                  descEn: 'RS232, USB, Ethernet interfaces with tamper-proof electronic records and GLP/GMP printout.',
                  descAr: 'منافذ لنقل البيانات وإخراج تقارير المعايرة والوزن المعتمدة مع توثيق اسم المحلل والتاريخ.',
                },
              ]).map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-2 font-bold text-xs text-sky-600 dark:text-cyan-400 mb-1">
                    <span className="w-5 h-5 rounded-full bg-sky-500/10 flex items-center justify-center text-[10px] font-mono">
                      {c.id}
                    </span>
                    <span>{isArabic ? c.nameAr : c.nameEn}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isArabic ? c.descAr : c.descEn}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-slate-900/50 text-xs">
          <span className="text-slate-500">
            {isArabic ? 'المعيار: OIML R76 / USP <41> / USP <1251>' : 'Standard: OIML R76 / USP <41> / USP <1251>'}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold transition cursor-pointer"
          >
            {isArabic ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
