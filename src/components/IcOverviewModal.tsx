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
} from 'lucide-react';
import { CategoryTheme } from '../types/models';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode?: boolean;
  theme: CategoryTheme;
}

export const IcOverviewModal: React.FC<Props> = ({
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
        className={`relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl border overflow-hidden select-none transition-colors duration-200 ${
          isDarkMode
            ? 'bg-[#0A1424] border-cyan-800/80 text-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.8)]'
            : 'bg-white border-slate-200 text-[#18313F] shadow-[0_25px_60px_rgba(0,0,0,0.2)]'
        }`}
      >
        {/* 1. MODAL HEADER WITH BILINGUAL BRANDING */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[#E2E8F0] dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
              style={{
                backgroundColor: isDarkMode ? `${theme.primary}30` : theme.softBg,
                color: isDarkMode ? theme.accent : theme.primary,
              }}
            >
              <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30">
                  HPIC · IC
                </span>
                <span className="text-xs font-mono opacity-50 hidden sm:inline">
                  EPA 300.0 · ISO 10304 · USP &lt;1065&gt;
                </span>
              </div>
              <h2 className="text-sm sm:text-lg font-black tracking-tight break-words leading-snug mt-0.5">
                {isArabic
                  ? 'الدليل الشامل لكروماتوغرافيا الأيونات (IC / HPIC)'
                  : 'Comprehensive Guide to Ion Chromatography (IC / HPIC)'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2. TAB NAVIGATION */}
        <div className="flex items-center px-4 sm:px-6 border-b border-[#E2E8F0] dark:border-slate-800/80 bg-slate-50 dark:bg-[#07101E] shrink-0 gap-1 sm:gap-2">
          <button
            onClick={() => setActiveTab('definition')}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-xs font-bold border-b-2 transition cursor-pointer ${
              activeTab === 'definition'
                ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-white dark:bg-[#0A1424]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isArabic ? 'النظرية والآلية' : 'Theory & Principles'}</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-xs font-bold border-b-2 transition cursor-pointer ${
              activeTab === 'applications'
                ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-white dark:bg-[#0A1424]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isArabic ? 'المجالات التطبيقية' : 'Applications & Sectors'}</span>
          </button>

          <button
            onClick={() => setActiveTab('comparison')}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-xs font-bold border-b-2 transition cursor-pointer ${
              activeTab === 'comparison'
                ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-white dark:bg-[#0A1424]'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{isArabic ? 'مقارنة IC مع HPLC و GC' : 'IC vs HPLC vs GC'}</span>
          </button>
        </div>

        {/* 3. MODAL SCROLLABLE BODY */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs sm:text-sm leading-relaxed">
          {/* TAB 1: DEFINITION & THEORY */}
          {activeTab === 'definition' && (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-xl border ${
                  isDarkMode ? 'bg-[#0E1C30]/70 border-cyan-900/60' : 'bg-cyan-50/60 border-cyan-200'
                }`}
              >
                <h3 className="font-extrabold text-sm sm:text-base text-cyan-600 dark:text-cyan-400 mb-1 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  <span>
                    {isArabic
                      ? 'ما هي كروماتوغرافيا الأيونات (Ion Chromatography)؟'
                      : 'What is Ion Chromatography (IC / HPIC)?'}
                  </span>
                </h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {isArabic
                    ? 'كروماتوغرافيا الأيونات هي تقنية فصل سائلة متقدمة مخصصة حصرياً لفصل وتقدير كميات الأيونات غير العضوية (الأنيونات والكاتيونات) والأيونات العضوية القطبية في محاليل مائية. تعتمد على مسار هيدروليكي بوليميري خامل كلياً (PEEK) لحماية العينات من التلوث المعدني، مع توليد إلكتروليتي آلي للمحلول الشاردي (RFIC)، وتخميد غشائي إلكتروليتي مستمر (ERS) لتصفير ناقلية الطور المتحرك ومضاعفة إشارة العينة بنسبة تصل إلى 10 أضعاف.'
                    : 'Ion Chromatography (IC / HPIC) is a specialized form of liquid chromatography dedicated to the separation, identification, and ultratrace quantitation of ionic and polar species (inorganic anions, cations, transition metals, organic acids, and amines). Utilizing metal-free PEEK fluidics, automated electrolytic eluent generation (RFIC), and continuous electrolytic membrane suppression (ERS), IC eliminates chemical background conductivity while amplifying target ionic signals by up to 10-fold.'}
                </p>
              </div>

              {/* THREE REVOLUTIONARY PILLARS OF MODERN IC */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div
                  className={`p-3.5 rounded-xl border ${
                    isDarkMode ? 'bg-[#0F1D30] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-cyan-500 font-extrabold text-xs mb-1">
                    <Droplets className="w-4 h-4" />
                    <span>{isArabic ? '1. التوليد الإلكتروليتي (RFIC)' : '1. Reagent-Free IC (RFIC)'}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    {isArabic
                      ? 'يولد محاليل KOH أو MSA عالية النقاوة بالتحليل الكهربائي للماء النقي فقط، ملغياً تحضير الكواشف يدوياً ومحققاً خط أساس مسطح تماماً.'
                      : 'Electrolytic water splitting synthesizes ultra-pure KOH or MSA on-demand from pure water under Faraday’s law with zero manual chemical prep.'}
                  </p>
                </div>

                <div
                  className={`p-3.5 rounded-xl border ${
                    isDarkMode ? 'bg-[#0F1D30] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-amber-500 font-extrabold text-xs mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{isArabic ? '2. هيكل PEEK الخامل' : '2. Metal-Free PEEK Design'}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    {isArabic
                      ? 'خالٍ بنسبة 100% من الفولاذ أو المعادن؛ رؤوس المضخة والصمامات مصنوعة من PEEK والسيراميك والياقوت لمنع ارتشاح الشوارد المعدنية.'
                      : 'Completely metal-free wetted fluid path. High-modulus PEEK heads and sapphire/ceramic check valves prevent metal ion fouling across pH 0–14.'}
                  </p>
                </div>

                <div
                  className={`p-3.5 rounded-xl border ${
                    isDarkMode ? 'bg-[#0F1D30] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-indigo-400 font-extrabold text-xs mb-1">
                    <Zap className="w-4 h-4" />
                    <span>{isArabic ? '3. التخميد الإلكتروليتي (ERS)' : '3. Electrolytic Suppressor'}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    {isArabic
                      ? 'يحول هيدروكسيد البوتاسيوم عالي الناقلية إلى ماء متعادل H2O، ويستبدل كاتيونات العينة بـ H+ لمضاعفة إشارة الكاشف 10 مرات.'
                      : 'Neutralizes high-conductivity KOH into neutral water while exchanging sample counter-ions for high-conductance H+, boosting SNR by orders of magnitude.'}
                  </p>
                </div>
              </div>

              {/* SEPARATION CHEMISTRY */}
              <div
                className={`p-3.5 rounded-xl border ${
                  isDarkMode ? 'bg-[#0F1D30] border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <h4 className="font-extrabold text-xs text-slate-900 dark:text-slate-100 mb-2">
                  {isArabic
                    ? 'ترتيب خروج الأنيونات القياسية (Standard Anion Elution Order):'
                    : 'Standard Anion Elution Sequence (EPA 300.0 Standard Mix):'}
                </h4>
                <div className="flex items-center justify-between flex-wrap gap-1 text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-red-500/15 text-red-600 dark:text-red-400 font-bold">1. F⁻ (Fluoride)</span>
                  <span className="opacity-40">→</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold">2. Cl⁻ (Chloride)</span>
                  <span className="opacity-40">→</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">3. NO₂⁻ (Nitrite)</span>
                  <span className="opacity-40">→</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-bold">4. Br⁻ (Bromide)</span>
                  <span className="opacity-40">→</span>
                  <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold">5. NO₃⁻ (Nitrate)</span>
                  <span className="opacity-40">→</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-bold">6. PO₄³⁻ (Phosphate)</span>
                  <span className="opacity-40">→</span>
                  <span className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-600 dark:text-purple-400 font-bold">7. SO₄²⁻ (Sulfate)</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: APPLICATIONS */}
          {activeTab === 'applications' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div
                className={`p-3.5 rounded-xl border ${
                  isDarkMode ? 'bg-[#0E1B2E] border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs text-cyan-500 mb-1">
                  <Droplets className="w-4 h-4" />
                  <span>{isArabic ? 'مياه الشرب والبيئة (EPA 300.0)' : 'Drinking Water & Environment'}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {isArabic
                    ? 'فحص الأنيونات غير العضوية السامة في مياه الشرب، المياه الجوفية، ومياه الصرف الصحي (الفلوريد، النيتريت، النترات، والبرومات الناتجة عن الأوزون).'
                    : 'Compliance testing of inorganic anions and disinfection byproducts (Bromate, Chlorate) in drinking water, groundwater, and wastewater effluents.'}
                </p>
              </div>

              <div
                className={`p-3.5 rounded-xl border ${
                  isDarkMode ? 'bg-[#0E1B2E] border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs text-indigo-400 mb-1">
                  <Cpu className="w-4 h-4" />
                  <span>{isArabic ? 'أشباه الموصلات والماء فائق النقاوة' : 'Semiconductor & Ultrapure Water'}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {isArabic
                    ? 'قياس الآثار الشاردية تحت جزء في البليون (sub-ppb و ppt) في ماء غسيل الرقائق الإلكترونية والسيليكون لتجنب عيوب التصنيع الميكرونية.'
                    : 'Sub-ppb and part-per-trillion (ppt) contamination monitoring in wafer fabrication rinse waters and high-purity microelectronics chemicals.'}
                </p>
              </div>

              <div
                className={`p-3.5 rounded-xl border ${
                  isDarkMode ? 'bg-[#0E1B2E] border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs text-emerald-500 mb-1">
                  <Factory className="w-4 h-4" />
                  <span>{isArabic ? 'محطات توليد الطاقة والمفاعلات النووية' : 'Thermal & Nuclear Power Plants'}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {isArabic
                    ? 'مراقبة التآكل الشاردي في مياه تغذية الغلايات وتوربينات البخار ومبردات المفاعلات (تتبع الكلوريد والكبريتات لمنع تآكل الإجهاد).'
                    : 'Preventing catastrophic stress corrosion cracking in high-pressure steam generators and nuclear reactor coolant loops by tracking sub-ppb Cl- and SO4 2-.'}
                </p>
              </div>

              <div
                className={`p-3.5 rounded-xl border ${
                  isDarkMode ? 'bg-[#0E1B2E] border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs text-purple-400 mb-1">
                  <Pill className="w-4 h-4" />
                  <span>{isArabic ? 'الصناعات الدوائية والشوارد المقابلة' : 'Pharmaceutical Counter-Ions'}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {isArabic
                    ? 'تعيين كميات الأيونات المقابلة في الأدوية (Counter-ions مثل الأسيتات، الميسيلات، والتوسيلات) وفحص نقاوة المواد الفعالة وفق دستور الأدوية USP.'
                    : 'Quantitative determination of pharmaceutical counter-ions (Mesylate, Besylate, Acetate) and trace ionic impurities under USP <1065>.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: COMPARISON TABLE */}
          {activeTab === 'comparison' && (
            <div className="overflow-x-auto">
              <table className="w-full text-[11px] border-collapse text-left border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/80 font-bold text-slate-700 dark:text-slate-200">
                    <th className="p-2.5 border-b border-slate-200 dark:border-slate-800">{isArabic ? 'المعيار المقارن' : 'Parameter'}</th>
                    <th className="p-2.5 border-b border-slate-200 dark:border-slate-800 text-cyan-600 dark:text-cyan-400">{isArabic ? 'كروماتوغرافيا الأيونات (IC)' : 'Ion Chrom. (IC)'}</th>
                    <th className="p-2.5 border-b border-slate-200 dark:border-slate-800 text-[#176B87]">{isArabic ? 'كروماتوغرافيا السائل (HPLC)' : 'Liquid Chrom. (HPLC)'}</th>
                    <th className="p-2.5 border-b border-slate-200 dark:border-slate-800 text-amber-500">{isArabic ? 'كروماتوغرافيا الغاز (GC)' : 'Gas Chrom. (GC)'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
                  <tr>
                    <td className="p-2.5 font-bold">{isArabic ? 'طبيعة العينات' : 'Analyte Types'}</td>
                    <td className="p-2.5 text-cyan-500 font-bold">{isArabic ? 'أيونات غير عضوية وعضوية قطبية' : 'Inorganic & polar ions (F⁻, Cl⁻, Na⁺)'}</td>
                    <td className="p-2.5">{isArabic ? 'مركبات عضوية متوسطة القطبية' : 'Neutral & semi-polar organic solutes'}</td>
                    <td className="p-2.5">{isArabic ? 'مركبات متطايرة وشبه متطايرة' : 'Volatile & semi-volatile compounds'}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">{isArabic ? 'الطور المتحرك' : 'Mobile Phase'}</td>
                    <td className="p-2.5 text-cyan-500">{isArabic ? 'ماء نقي + KOH/MSA إلكتروليتي' : 'Pure Water + Electrolytic KOH / MSA'}</td>
                    <td className="p-2.5">{isArabic ? 'ماء + مذيبات عضوية (MeCN, MeOH)' : 'Water + Organic solvents (MeCN, MeOH)'}</td>
                    <td className="p-2.5">{isArabic ? 'غاز خامل (He, N2, H2)' : 'Inert Carrier Gas (He, N2, H2)'}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">{isArabic ? 'الكاشف النموذجي' : 'Standard Detector'}</td>
                    <td className="p-2.5 text-cyan-500 font-bold">{isArabic ? 'ناقلية كهربائية مخمدة (Suppressed CD)' : 'Suppressed Conductivity (CD)'}</td>
                    <td className="p-2.5">{isArabic ? 'امتصاص ضوئي UV-Vis / PDA' : 'UV-Vis Photodiode Array (PDA)'}</td>
                    <td className="p-2.5">{isArabic ? 'تأين اللهب (FID) / مطياف الكتلة MS' : 'Flame Ionization (FID) / MS'}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">{isArabic ? 'المسار الهيدروليكي' : 'Fluidics Material'}</td>
                    <td className="p-2.5 text-cyan-500 font-bold">{isArabic ? 'خالٍ من المعادن كلياً (PEEK)' : 'Strictly Metal-Free Solid PEEK'}</td>
                    <td className="p-2.5">{isArabic ? 'فولاذ 316L / تيتانيوم' : '316L Stainless Steel / Titanium'}</td>
                    <td className="p-2.5">{isArabic ? 'فولاذ وأنابيب نحاسية ونحاس أصفر' : 'Stainless Steel & Siltek Deactivated'}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">{isArabic ? 'حدود الكشف' : 'Detection Limits'}</td>
                    <td className="p-2.5 text-cyan-500 font-bold">{isArabic ? 'فائقة الصغر (sub-ppb إلى ppt)' : 'Ultratrace: sub-ppb to ppt'}</td>
                    <td className="p-2.5">{isArabic ? 'جزء بالمليون إلى ppb' : 'ppm to low ppb'}</td>
                    <td className="p-2.5">{isArabic ? 'ppb إلى ppt (مع كاشف MS)' : 'ppb to sub-ppb (with MS)'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* 4. MODAL FOOTER */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-t border-[#E2E8F0] dark:border-slate-800 bg-slate-50 dark:bg-[#07101E] shrink-0 text-xs">
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            {isArabic ? 'موسوعة الأجهزة المخبرية · الإصدار المتقدم' : 'Lab Encyclopedia · HPIC Module'}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-bold text-white shadow-xs cursor-pointer transition hover:opacity-90"
            style={{ backgroundColor: theme.primary }}
          >
            {isArabic ? 'إغلاق الدليل' : 'Close Guide'}
          </button>
        </div>
      </div>
    </div>
  );
};
