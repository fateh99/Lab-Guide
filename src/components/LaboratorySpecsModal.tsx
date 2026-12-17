import React, { useState } from 'react';
import {
  X,
  Building2,
  FileText,
  ShieldAlert,
  Wind,
  Droplets,
  Zap,
  Thermometer,
  Layers,
  Award,
  CheckCircle2,
  ExternalLink,
  Info,
} from 'lucide-react';
import { Laboratory } from '../types/laboratoryModels';

interface Props {
  laboratory: Laboratory;
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  isDarkMode: boolean;
}

export const LaboratorySpecsModal: React.FC<Props> = ({
  laboratory,
  isOpen,
  onClose,
  isArabic,
  isDarkMode,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'infrastructure' | 'safety' | 'standards'>('overview');

  if (!isOpen) return null;

  const { specifications } = laboratory;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md animate-fade-in"
      dir={isArabic ? 'rtl' : 'ltr'}
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden border ${
          isDarkMode
            ? 'bg-[#0B1320] border-slate-700/80 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070C16]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-500">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold">
                  {isArabic ? `مواصفات ${laboratory.nameAr}` : `${laboratory.nameEn} Specifications`}
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-semibold border border-cyan-500/20">
                  {laboratory.badgeAr}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                {laboratory.nameEn} · ISO/IEC 17025 & Pharmacopeial Standard Guidelines
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition"
            title={isArabic ? 'إغلاق' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex items-center gap-1 px-5 pt-3 border-b border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-[#09101C] overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-t-lg transition border-b-2 whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-white dark:bg-[#0B1320]'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Info className="w-4 h-4" />
            <span>{isArabic ? 'التعريف والأهداف والوظائف' : 'Overview & Functions'}</span>
          </button>

          <button
            onClick={() => setActiveTab('infrastructure')}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-t-lg transition border-b-2 whitespace-nowrap ${
              activeTab === 'infrastructure'
                ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-white dark:bg-[#0B1320]'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Wind className="w-4 h-4" />
            <span>{isArabic ? 'المتطلبات الإنشائية والبيئية' : 'Infrastructure & Environment'}</span>
          </button>

          <button
            onClick={() => setActiveTab('safety')}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-t-lg transition border-b-2 whitespace-nowrap ${
              activeTab === 'safety'
                ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-white dark:bg-[#0B1320]'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>{isArabic ? 'معايير السلامة والاحتواء' : 'Safety & Containment'}</span>
          </button>

          <button
            onClick={() => setActiveTab('standards')}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-t-lg transition border-b-2 whitespace-nowrap ${
              activeTab === 'standards'
                ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-white dark:bg-[#0B1320]'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>{isArabic ? 'المراجع والمعايير الدستورية' : 'Compendial Standards (USP/EP)'}</span>
          </button>
        </div>

        {/* MODAL BODY */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* DEFINITION & PURPOSE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
                  <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-xs uppercase mb-2">
                    <FileText className="w-4 h-4" />
                    <span>{isArabic ? 'التعريف العلمي للمختبر' : 'Scientific Definition'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {isArabic ? specifications.definitionAr : specifications.definitionEn}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase mb-2">
                    <Award className="w-4 h-4" />
                    <span>{isArabic ? 'الغرض والأهداف التشغيلية' : 'Primary Purpose'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {isArabic ? specifications.purposeAr : specifications.purposeEn}
                  </p>
                </div>
              </div>

              {/* PRIMARY FUNCTIONS */}
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-500" />
                  <span>{isArabic ? 'الوظائف والمهام الرئيسية للمختبر' : 'Key Laboratory Functions'}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(isArabic ? specifications.primaryFunctionsAr : specifications.primaryFunctionsEn).map(
                    (item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/30 border border-slate-200/80 dark:border-slate-700/40 text-xs sm:text-sm"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">{item}</span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* SAMPLE TYPES & KEY TESTS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    {isArabic ? 'نوعية العينات المفحوصة' : 'Sample Types Analyzed'}
                  </h3>
                  <ul className="space-y-2">
                    {(isArabic ? specifications.sampleTypesAr : specifications.sampleTypesEn).map((sample, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 p-2 rounded-lg bg-slate-100/60 dark:bg-slate-800/20"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span>{sample}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    {isArabic ? 'أهم الاختبارات المعتمدة' : 'Major Compendial Tests'}
                  </h3>
                  <ul className="space-y-2">
                    {(isArabic ? specifications.keyTestsAr : specifications.keyTestsEn).map((test, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 p-2 rounded-lg bg-slate-100/60 dark:bg-slate-800/20"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INFRASTRUCTURE */}
          {activeTab === 'infrastructure' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase">
                  <Wind className="w-4 h-4" />
                  <span>{isArabic ? 'نظام التكييف والتهوية (HVAC & Air Exchange)' : 'HVAC & Air Management'}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {specifications.infrastructureAr.hvac}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase">
                  <Thermometer className="w-4 h-4" />
                  <span>{isArabic ? 'درجات الحرارة والرطوبة النسبية' : 'Temperature & Relative Humidity'}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {specifications.infrastructureAr.temperatureAndHumidity}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold text-xs uppercase">
                  <Zap className="w-4 h-4" />
                  <span>{isArabic ? 'الغازات الخاملة وسحب الأبخرة' : 'Inert Gases & Exhaust Snorkels'}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {specifications.infrastructureAr.inertGasesAndVenting}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase">
                    <Layers className="w-4 h-4" />
                    <span>{isArabic ? 'الأرضيات وأسطح العمل' : 'Flooring & Benches'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {specifications.infrastructureAr.flooringAndSurfaces}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase">
                    <Droplets className="w-4 h-4" />
                    <span>{isArabic ? 'التغذية الكهربائية وشبكة المياه' : 'Electrical & Pure Water'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {specifications.infrastructureAr.electricalAndWater}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SAFETY */}
          {activeTab === 'safety' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-800 dark:text-rose-300 text-xs sm:text-sm leading-relaxed">
                {isArabic
                  ? 'يخضع المختبر لمعايير السلامة المهنية العالمية (OSHA / NFPA / ANSI) لحماية العاملين والأجهزة من الحرائق والانبعاثات الكيميائية الضارة.'
                  : 'The facility adheres to global occupational safety standards (OSHA/NFPA/ANSI) for personnel protection and automated fire suppression.'}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specifications.infrastructureAr.safetyFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 flex items-start gap-3"
                  >
                    <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: STANDARDS */}
          {activeTab === 'standards' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isArabic
                  ? 'قائمة الفصول المرجعية العامة لدستور الأدوية الأمريكي (USP) والأوروبي (EP) ومعايير الأيزو المعتمدة في هذا المختبر:'
                  : 'Compendial and international regulatory chapters governing this facility:'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specifications.standardsAndPharmacopeias.map((std, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-cyan-600 dark:text-cyan-400">
                          {std.code}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                          {std.organization}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 font-medium mt-1">
                        {std.title}
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070C16] flex items-center justify-between text-xs text-slate-500">
          <span>LAB GUIDE · Comprehensive Facility Standard 2026</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition"
          >
            {isArabic ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
