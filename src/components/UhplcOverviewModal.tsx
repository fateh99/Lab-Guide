import React, { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  FlaskConical,
  Gauge,
  Sparkles,
  Zap,
  Layers,
  Thermometer,
  ShieldCheck,
  CheckCircle2,
  Droplets,
  Clock,
  TrendingDown,
  Dna,
  Pill,
} from 'lucide-react';
import { CategoryTheme } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode?: boolean;
  theme: CategoryTheme;
  onOpenComparison?: () => void;
}

export const UhplcOverviewModal: React.FC<Props> = ({
  isOpen,
  onClose,
  isArabic,
  isDarkMode = false,
  theme,
  onOpenComparison,
}) => {
  const [activeTab, setActiveTab] = useState<'specs' | 'innovations' | 'applications'>('specs');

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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        dir={isArabic ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#070D17] text-slate-900 dark:text-slate-100 rounded-3xl shadow-2xl border border-slate-200 dark:border-white/10 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 select-none"
      >
        {/* HEADER */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-4 bg-slate-50 dark:bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center text-white shadow-md shadow-cyan-500/20">
              <Gauge className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-black tracking-wide font-sans uppercase">
                  {isArabic ? 'المواصفات التقنية لمنظومة UHPLC (1500 بار)' : 'UHPLC 1500-BAR TECHNICAL SPECIFICATIONS'}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 font-bold border border-cyan-300 dark:border-cyan-800">
                  SUB-2-MICRON
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isArabic
                  ? 'كروماتوغرافيا السائل فائقة الأداء والضغط العالي بمواصفات معتمدة'
                  : 'Ultra-High Performance Liquid Chromatography Instrument Profile'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TABS */}
        <div className="flex items-center px-6 border-b border-slate-200 dark:border-white/10 bg-slate-100/50 dark:bg-black/20 gap-2 py-2">
          <button
            onClick={() => setActiveTab('specs')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'specs'
                ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>{isArabic ? 'جدول المواصفات القياسية' : 'Instrument Specifications'}</span>
          </button>

          <button
            onClick={() => setActiveTab('innovations')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'innovations'
                ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isArabic ? 'الابتكارات الهندسية الأربعة' : 'Key Engineering Pillars'}</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'applications'
                ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            <span>{isArabic ? 'المجالات والتطبيقات' : 'Applications'}</span>
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'specs' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                  <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 font-bold block uppercase">
                    {isArabic ? 'أقصى ضغط تشغيلي' : 'MAX OPERATING PRESSURE'}
                  </span>
                  <span className="text-xl font-black font-mono text-slate-900 dark:text-white mt-1 block">
                    1,500 BAR
                  </span>
                  <span className="text-[10px] text-slate-500 block">22,000 psi Hydraulic</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                  <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 font-bold block uppercase">
                    {isArabic ? 'حجم الجسيمات' : 'PARTICLE SIZE'}
                  </span>
                  <span className="text-xl font-black font-mono text-slate-900 dark:text-white mt-1 block">
                    1.7 - 1.8 µm
                  </span>
                  <span className="text-[10px] text-slate-500 block">Sub-2-micron Core-Shell</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                  <span className="text-[10px] font-mono text-purple-600 dark:text-purple-400 font-bold block uppercase">
                    {isArabic ? 'سرعة أخذ العينات للكاشف' : 'SAMPLING FREQUENCY'}
                  </span>
                  <span className="text-xl font-black font-mono text-slate-900 dark:text-white mt-1 block">
                    240 Hz
                  </span>
                  <span className="text-[10px] text-slate-500 block">Sub-second peak width</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold block uppercase">
                    {isArabic ? 'الحجم الميت للنظام' : 'EXTRA-COLUMN VOLUME'}
                  </span>
                  <span className="text-xl font-black font-mono text-slate-900 dark:text-white mt-1 block">
                    &lt; 3.0 µL
                  </span>
                  <span className="text-[10px] text-slate-500 block">75 µm Viper Capillaries</span>
                </div>
              </div>

              {/* Detailed specs list */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-white/5">
                  <span className="text-slate-600 dark:text-slate-400">{isArabic ? 'نوع نظام الضخ:' : 'Pump Architecture:'}</span>
                  <strong className="font-mono text-slate-900 dark:text-white">Dual Binary High-Pressure Plunger</strong>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-white/5">
                  <span className="text-slate-600 dark:text-slate-400">{isArabic ? 'مجال معدل التدفق:' : 'Flow Rate Range:'}</span>
                  <strong className="font-mono text-slate-900 dark:text-white">0.001 to 2.000 mL/min (±0.05% RSD)</strong>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-white/5">
                  <span className="text-slate-600 dark:text-slate-400">{isArabic ? 'حجم خلاط المذيب:' : 'Micro-Mixer Dwell Volume:'}</span>
                  <strong className="font-mono text-slate-900 dark:text-white">35 µL to 100 µL interchangeable</strong>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-white/5">
                  <span className="text-slate-600 dark:text-slate-400">{isArabic ? 'نظام الحاقن الآلي:' : 'Autosampler Injection System:'}</span>
                  <strong className="font-mono text-slate-900 dark:text-white">Flow-Through Needle (FTN) 1500 bar</strong>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-white/5">
                  <span className="text-slate-600 dark:text-slate-400">{isArabic ? 'زمن دورة الحقن:' : 'Injection Cycle Time:'}</span>
                  <strong className="font-mono text-slate-900 dark:text-white">&lt; 15 seconds with active wash</strong>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-white/5">
                  <span className="text-slate-600 dark:text-slate-400">{isArabic ? 'حجرة العمود والتسخين:' : 'Column Oven & Thermal Pre-Heat:'}</span>
                  <strong className="font-mono text-slate-900 dark:text-white">Peltier 4°C to 100°C with Active Pre-Heater</strong>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-600 dark:text-slate-400">{isArabic ? 'خلية التدفق في الكاشف:' : 'Optical Flow Cell:'}</span>
                  <strong className="font-mono text-slate-900 dark:text-white">Light-Pipe Total Internal Reflection (60 mm, 1 µL)</strong>
                </div>
              </div>

              {onOpenComparison && (
                <div className="pt-2">
                  <button
                    onClick={() => {
                      onClose();
                      onOpenComparison();
                    }}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-xs uppercase tracking-wider transition hover:from-cyan-400 hover:to-blue-500 shadow-md shadow-cyan-500/20 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Zap className="w-4 h-4 text-slate-950" />
                    <span>{isArabic ? 'فتح المقارنة الشاملة وحاسبة التحويل (HPLC vs UHPLC) ↗' : 'Open HPLC vs UHPLC Comparison & Calculator ↗'}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'innovations' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
                <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 font-bold uppercase">الابتكار الأول</span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">حبيبات الطور الساكن تحت 2 ميكرون</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  تسطيح منحنى فان ديمتر بفضل خفض مقاومة انتقال المادة بنسبة 9 أضعاف، مما يتيح سرعات تدفق خيالية دون اتساع القمم.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
                <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 font-bold uppercase">الابتكار الثاني</span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">المضخة الثنائية بضغط 1500 بار</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  كباسات سيراميكية مطلية بالكربون الشبيه بالألماس (DLC) ومستشعرات ضغط دقيقة تعوض انضغاطية المذيبات رقمياً.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
                <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 font-bold uppercase">الابتكار الثالث</span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">التسخين النشط لمقاومة الاحتكاك اللزج</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  تسخين مسبق للمذيب قبل دخول رأس العمود لمطابقة درجات الحرارة بدقة وإلغاء التدرجات الحرارية الشعاعية الناتجة عن الاحتكاك.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
                <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 font-bold uppercase">الابتكار الرابع</span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">كاشف DAD بأنبوب الضوء (Light-Pipe)</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  خلية انعكاس داخلي كلي بطول مسار 60 مم وحجم مجهري 1 ميكرولتر فقط مع سرعة قراءة 240 هرتز لتكامل القمم اللحظية.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 space-y-2">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <Pill className="w-4 h-4" />
                  <h4 className="text-sm font-bold">الصناعات الدوائية وإطلاق التشغيلات</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  فحص الشوائب العضوية (Related Substances) ومواد التحلل خلال 3 دقائق بدلاً من 45 دقيقة مع كشف مستويات شوائب &lt; 0.01%.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 space-y-2">
                <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                  <Dna className="w-4 h-4" />
                  <h4 className="text-sm font-bold">البروتيومكس والأجسام المضادة الموجهة (mAbs)</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  فصل الببتيدات وهضم البروتينات المعقدة في زمن قياسي مع دمج مباشر بمطيافية الكتلة عالية الدقة Q-TOF.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <h4 className="text-sm font-bold">الأمن الغذائي والسموم الفطرية</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  الكشف السريع عن سموم الأفلاتوكسين ومتبقيات المبيدات ومضادات الحيوية في عينات الحليب والأغذية خلال دقائق.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                  <Clock className="w-4 h-4" />
                  <h4 className="text-sm font-bold">التحاليل الإكلينيكية والسموم السريرية</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  مراقبة الأدوية العلاجية (TDM) وفحص كبت المناعة والمنشطات في بلازما الدم بأقل استهلاك ممكن لحجم العينة.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
