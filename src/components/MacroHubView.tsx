import React from 'react';
import {
  FlaskConical,
  Activity,
  ShieldCheck,
  Cpu,
  ArrowRight,
  ArrowLeft,
  Building2,
  CheckCircle2,
  Sparkles,
  Layers,
  FileCheck,
} from 'lucide-react';
import { NumberTicker, SpotlightCard } from './MotionPrimitives';
import { BidiText } from './RichScientificText';
import { BackToTopButton } from './BackToTopButton';

export interface SectorItem {
  id: string;
  titleAr: string;
  titleEn: string;
  taglineAr: string;
  taglineEn: string;
  roomsCount: number;
  standards: string[];
  equipmentSample: string[];
  industries: string[];
  accentColor: string;
  icon: React.ComponentType<{ className?: string }>;
  isReady: boolean;
}

interface MacroHubViewProps {
  onSelectSector: (sectorId: string) => void;
  language: 'ar' | 'en';
}

const SECTORS_LIST: SectorItem[] = [
    {
      id: 'chemical_lab',
      titleAr: 'المختبرات الكيميائية التحليلية',
      titleEn: 'Chemical & Analytical Laboratories',
      taglineAr: 'بيئة تحليلية متقدمة لفصل وتعريف المركبات والشوائب وتحديد النقاوة الدستورية.',
      taglineEn: 'Advanced analytical environment for compound separation, trace impurity profiling, and assay.',
      roomsCount: 10,
      standards: ['USP <621>', 'European Pharmacopoeia', 'ISO/IEC 17025'],
      equipmentSample: ['HPLC', 'UHPLC', 'GC-FID', 'ICP-OES', 'Rotary Evaporator'],
      industries: ['الصناعات الدوائية', 'الأغذية والنوعية', 'البتروكيماويات', 'مراقبة المياه'],
      accentColor: '#0284C7',
      icon: FlaskConical,
      isReady: true,
    },
    {
      id: 'physical_lab',
      titleAr: 'المخبر الفيزيائي والصيدلاني (Physical & Galenic QC)',
      titleEn: 'Physical & Dosage Form QC Laboratories',
      taglineAr: 'تقييم الصلابة، الهشاشة، التفكك، الانحلال الدوائي (USP <711>)، الريولوجيا، حجم الجسيمات، وسلامة التغليف.',
      taglineEn: 'Solid dosage mechanics, USP <711> dissolution, rheology, laser particle diffraction, and blister leak integrity.',
      roomsCount: 6,
      standards: ['USP <711>', 'USP <1217>', 'USP <905>', 'USP <1207>'],
      equipmentSample: ['Dissolution + Degasser', 'Tablet Hardness', 'Polarimeter & RI', 'Tapped Density', 'Vacuum Leak'],
      industries: ['التصنيع الدوائي', 'الأشكال الصيدلانية الصلبة', 'مستحضرات التجميل'],
      accentColor: '#0D9488',
      icon: Activity,
      isReady: true,
    },
    {
      id: 'microbiology_lab',
      titleAr: 'مخبر الأحياء الدقيقة (Microbiology QC Lab)',
      titleEn: 'Microbiology & Sterility QC Laboratories',
      taglineAr: 'تدرج ضغط +15 / +30 / +45 Pa وأقفال هوائية (Black/Grey/White)، تعقيم مفصول، تحضير أوساط، فحص المياه والسموم LAL، واختبار العقامة USP <71>.',
      taglineEn: 'WHO / EU Annex 1 12-room cascade (+15/+30/+45 Pa airlocks), segregated autoclaves, water/LAL endotoxin testing, MLT, and USP <71> sterility.',
      roomsCount: 12,
      standards: ['EU GMP Annex 1', 'USP <71> & <85>', 'USP <61>/<1117>'],
      equipmentSample: ['Clean & Waste Autoclaves', 'Grade A LAF', 'Steritest Pump', 'LAL Endotoxin', 'Colony Counter'],
      industries: ['المستحضرات العقيمة واللقاحات', 'الصناعات الدوائية', 'الأغذية والمياه'],
      accentColor: '#10B981',
      icon: ShieldCheck,
      isReady: true,
    },
    {
      id: 'medical_lab',
      titleAr: 'الأجهزة الطبية والتحاليل الوراثية',
      titleEn: 'Medical Devices & Genetic Diagnostics',
      taglineAr: 'الفرز و LIS، غرفة العمليات والعناية المشددة، أمراض الدم، المخبر الهرموني، ومخابر الوراثة والبيولوجيا الجزيئية (PCR / qPCR / الفصل الكهربائي).',
      taglineEn: 'Hospital & genetics complex: LIS triage, OR & ICU, 5-part CBC, Hormone CLIA chemistry, and Genetics & Molecular Biology PCR/Electrophoresis.',
      roomsCount: 6,
      standards: ['ISO 15189', 'CLSI H20/EP05', 'MIQE / CLSI MM03'],
      equipmentSample: ['Operating Theater & ICU', '5-Part CBC & Hormone CLIA', 'DNA/RNA Extractor', 'Gradient PCR & qPCR', 'Electrophoresis'],
      industries: ['الأجهزة الطبية والمشافي', 'مخابر الوراثة والبيولوجيا الجزيئية', 'التشخيص الهرموني والسريري'],
      accentColor: '#6366F1',
      icon: Cpu,
      isReady: true,
    },
];

export const MacroHubView: React.FC<MacroHubViewProps> = React.memo(({
  onSelectSector,
  language,
}) => {
  const isAr = language === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="w-full max-w-md md:max-w-5xl lg:max-w-7xl mx-auto px-4 py-6 pb-24 transition-colors duration-200 box-border overflow-x-hidden">
      
      {/* Header */}
      <div data-tour="macro-hub-header" className="mb-6 sm:mb-8 text-center sm:text-start">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="tech-spec-tag">
            <Layers className="w-3.5 h-3.5 inline mr-1" />
            {isAr ? 'المستوى 1: مركز القطاعات المخبرية' : 'Level 1: Laboratory Sectors Hub'}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          {isAr ? 'اختر تخصص المختبر للاستكشاف ثلاثي الأبعاد' : 'Select Laboratory Sector for 3D Exploration'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
          {isAr
            ? 'كل قطاع يحتوي على مخطط معماري ثلاثي الأبعاد مقسم لغرف تشغيلية ومطابق لمعايير التصنيع الجيد (GMP) ودساتير الأدوية الدولية.'
            : 'Each sector features an architecturally validated 3D floor plan partitioned into compliant rooms following international pharmacopeias.'}
        </p>
      </div>

      {/* Grid of Bento-Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {SECTORS_LIST.map((sector, idx) => {
          const Icon = sector.icon;

          return (
            <SpotlightCard
              key={sector.id}
              data-tour={idx === 0 ? 'macro-sector-first' : undefined}
              staggerIndex={idx}
              spotlightColor={`${sector.accentColor}20`}
              spotlightBorderColor={`${sector.accentColor}66`}
              onClick={() => onSelectSector(sector.id)}
              className="adaptive-hover-card group relative bg-white/85 dark:bg-[#0E1729]/85 border border-slate-200/85 dark:border-teal-400/15 hover:border-teal-500/50 dark:hover:border-teal-400/45 rounded-3xl p-5 sm:p-6 shadow-xs hover:shadow-lg shadow-slate-900/5 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              {/* Subtle accent corner glow (zero GPU blur cost) */}
              <div
                className="absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-20 transition-opacity group-hover:opacity-35 pointer-events-none"
                style={{
                  background: `radial-gradient(circle, ${sector.accentColor} 0%, transparent 70%)`,
                }}
              />

              <div>
                {/* Top row */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${sector.accentColor}15`, color: sector.accentColor }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="shiny-spec-badge flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-bold text-slate-600 dark:text-slate-300">
                    <Building2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    <NumberTicker value={sector.roomsCount} durationMs={650} />
                    <span>{isAr ? 'غرف معمارية' : 'Rooms'}</span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  <BidiText text={isAr ? sector.titleAr : sector.titleEn} />
                </h2>
                <bdi dir="ltr" className="block text-xs font-mono text-slate-400 dark:text-slate-500 mb-2 [unicode-bidi:isolate] text-start">
                  {isAr ? sector.titleEn : sector.titleAr}
                </bdi>

                <p className={`text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                  <BidiText text={isAr ? sector.taglineAr : sector.taglineEn} />
                </p>

                {/* Equipment Highlights Tags */}
                <div className="space-y-2 mb-4">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    {isAr ? 'أبرز الأجهزة المتوفرة:' : 'Featured Equipment:'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {sector.equipmentSample.map((eq, i) => (
                      <bdi
                        key={i}
                        dir="ltr"
                        className="tech-spec-tag font-mono text-[10px] [unicode-bidi:isolate]"
                      >
                        {eq}
                      </bdi>
                    ))}
                  </div>
                </div>

                {/* Standards pill list */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B] text-[11px]">
                  <FileCheck className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                  {sector.standards.map((std, i) => (
                    <React.Fragment key={std}>
                      {i > 0 && <span className="text-slate-400">•</span>}
                      <bdi dir="ltr" className="font-mono text-slate-600 dark:text-slate-400 text-[11px] [unicode-bidi:isolate]">
                        {std}
                      </bdi>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Bottom Action Button */}
              <div className="mt-6 pt-3 flex items-center justify-between text-xs font-extrabold text-teal-600 dark:text-teal-400 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                <span>{isAr ? 'دخول المخطط ثلاثي الأبعاد 3D' : 'Enter 3D Spatial Floor Plan'}</span>
                <Arrow className="w-4 h-4" />
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      <BackToTopButton isAr={isAr} />
    </div>
  );
});
