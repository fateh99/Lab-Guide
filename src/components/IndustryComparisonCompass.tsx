import React from 'react';
import { Sliders } from 'lucide-react';
import { IndustryFilterId } from '../utils/industryRoomAdaptation';

export type IndustryType = 'pharma' | 'food' | 'petro' | 'environmental';

interface IndustryComparisonCompassProps {
  isAr: boolean;
  activeIndustry: IndustryType;
  onSelectIndustryTab: (type: IndustryType, filterId: IndustryFilterId) => void;
}

const INDUSTRY_DATA: Record<
  IndustryType,
  {
    titleAr: string;
    titleEn: string;
    standard: string;
    hvacClass: string;
    airPressure: string;
    safetyLevel: string;
    keyFocusAr: string;
    keyFocusEn: string;
  }
> = {
  pharma: {
    titleAr: 'الصناعات الدوائية (Pharma QC/QA)',
    titleEn: 'Pharmaceutical Quality Control',
    standard: 'USP / European Pharmacopoeia / cGMP Grade C/D',
    hvacClass: 'ISO Class 7 / HEPA H14 Filtration',
    airPressure: '+15 Pa Positive Pressure (منع دخول الملوثات الخارجية)',
    safetyLevel: 'FDA 21 CFR Part 11 Electronic Records & Signatures',
    keyFocusAr:
      'فصل وتحديد الشوائب الجينية النزرة (Genotoxic Impurities) وعيار المادة الفعالة بدقة RSD < 1.0%.',
    keyFocusEn:
      'Trace genotoxic impurity quantification and API potency with strict precision RSD < 1.0%.',
  },
  food: {
    titleAr: 'الصناعات الغذائية (Food QA)',
    titleEn: 'Food Quality & Safety Assurance',
    standard: 'ISO 22000 / HACCP / Codex Alimentarius',
    hvacClass: 'Standard Clean Food-Grade HVAC',
    airPressure: 'Neutral to slightly positive',
    safetyLevel: 'Allergen segregation & trace pesticide screen',
    keyFocusAr:
      'الكشف عن متبقيات المبيدات، السموم الفطرية (Mycotoxins)، والملوثات المعدنية الثقيلة.',
    keyFocusEn:
      'Pesticide residue screen, mycotoxin testing, and toxic heavy metals detection.',
  },
  petro: {
    titleAr: 'البترول والبتروكيماويات (Petrochem)',
    titleEn: 'Petrochemical & Fuels Analysis',
    standard: 'ASTM International / ISO 17025',
    hvacClass: 'High-Volume Dedicated Exhaust (10-12 ACH)',
    airPressure: 'Negative Pressure in fume generation zones',
    safetyLevel: 'ATEX Zone 1 / Explosion-Proof Electricals',
    keyFocusAr:
      'تقطير المشتقات النفطية، الكبريت الكلي، واللزوجة الحركية تحت درجات حرارة وضغوط قاسية.',
    keyFocusEn:
      'Petroleum distillation, total sulfur analysis, and kinematic viscosity under extreme conditions.',
  },
  environmental: {
    titleAr: 'البيئة والمياه (Environmental)',
    titleEn: 'Environmental & Water Quality',
    standard: 'EPA Methods / Standard Methods for Water',
    hvacClass: 'Trace Metal Cleanroom (Class 100/ISO 5)',
    airPressure: 'Positive filtered clean airflow',
    safetyLevel: 'Sub-ppb acid matrix digestion',
    keyFocusAr:
      'فحص مياه الشرب، الملوثات العضوية الثابتة (POPs)، ونزاهة تصريف المنشآت الصناعية.',
    keyFocusEn:
      'Drinking water testing, persistent organic pollutants (POPs), and industrial effluent compliance.',
  },
};

const INDUSTRY_LABELS: Record<IndustryType, { ar: string; en: string }> = {
  pharma: { ar: 'الأدوية (Pharma)', en: 'Pharma QC' },
  food: { ar: 'الأغذية (Food QA)', en: 'Food QA' },
  petro: { ar: 'البترول (Petrochem)', en: 'Petrochemical' },
  environmental: { ar: 'البيئة (Environmental)', en: 'Environmental' },
};

const INDUSTRY_KEYS: readonly IndustryType[] = ['pharma', 'food', 'petro', 'environmental'];

export const IndustryComparisonCompass: React.FC<IndustryComparisonCompassProps> = React.memo(
  ({ isAr, activeIndustry, onSelectIndustryTab }) => {
    const activeData = INDUSTRY_DATA[activeIndustry];

    return (
      <section className="w-full p-5 rounded-3xl bg-white dark:bg-[#131B2E] border border-teal-500/30 shadow-md space-y-4 animate-fadeIn box-border">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-teal-500" />
            <h2 className="text-base font-black text-slate-900 dark:text-white">
              {isAr
                ? 'مقارنة المعايير الهندسية والرقابية بين الصناعات'
                : 'Cross-Industry Engineering & Regulatory Matrix'}
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {isAr ? 'USP / ISO 22000 / ASTM / EPA' : 'Global Pharmacopoeias'}
          </span>
        </div>

        {/* Segmented Industry Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-100 dark:bg-white/5 p-1.5 rounded-2xl">
          {INDUSTRY_KEYS.map((type) => {
            const isActive = activeIndustry === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() =>
                  onSelectIndustryTab(type, type === 'petro' ? 'petrochemical' : type)
                }
                className={`py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-[#0F172A] text-sky-600 dark:text-sky-400 shadow-sm border border-slate-200/50 dark:border-white/10'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isAr ? INDUSTRY_LABELS[type].ar : INDUSTRY_LABELS[type].en}
              </button>
            );
          })}
        </div>

        {/* Active Industry Specs Grid */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 space-y-3 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/50 dark:border-white/10 pb-2">
            <span className="font-black text-sm text-slate-900 dark:text-white">
              {isAr ? activeData.titleAr : activeData.titleEn}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 font-mono text-xs font-bold border border-amber-500/20 self-start sm:self-auto">
              {activeData.standard}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-xl bg-white dark:bg-[#0F172A]/80 border border-slate-200/50 dark:border-white/5">
              <span className="text-slate-400 block mb-0.5">
                {isAr ? 'نظام تنقية الهواء HVAC:' : 'HVAC Filtration:'}
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {activeData.hvacClass}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-white dark:bg-[#0F172A]/80 border border-slate-200/50 dark:border-white/5">
              <span className="text-slate-400 block mb-0.5">
                {isAr ? 'تدرج الضغط الهوائي:' : 'Air Pressure Gradient:'}
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {activeData.airPressure}
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-teal-500/5 dark:bg-teal-500/10 border border-teal-500/20">
            <span className="text-teal-700 dark:text-teal-300 font-bold block mb-0.5">
              {isAr ? 'الهدف التحليلي الأساسي:' : 'Analytical Focus:'}
            </span>
            <span className="text-slate-700 dark:text-slate-300">
              {isAr ? activeData.keyFocusAr : activeData.keyFocusEn}
            </span>
          </div>
        </div>
      </section>
    );
  }
);
