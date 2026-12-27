import React from 'react';
import {
  X,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Thermometer,
  Wind,
  Layers,
  AlertTriangle,
  Info,
  CheckCircle,
  HelpCircle,
  Box,
  Award,
  FileCheck,
  Play,
} from 'lucide-react';
import { LaboratoryRoom } from '../types/laboratoryModels';
import { Instrument } from '../types/models';
import { COMPENDIAL_TESTS_DATA } from '../data/laboratoriesData';
import { AdaptiveSidebarSheet } from './AdaptiveSidebarSheet';
import { isPlayableInLabCraft } from '../config/labcraftLink';
import { BidiText } from './RichScientificText';

interface Props {
  room: LaboratoryRoom | null;
  isOpen: boolean;
  onClose: () => void;
  allInstruments: Instrument[];
  onSelectInstrument: (instrumentId: string) => void;
  isArabic: boolean;
  isDarkMode: boolean;
}

export const RoomDetailDrawer: React.FC<Props> = ({
  room,
  isOpen,
  onClose,
  allInstruments,
  onSelectInstrument,
  isArabic,
}) => {
  if (!isOpen || !room) return null;

  // Find assigned instruments
  const assignedInstruments = room.assignedInstrumentIds
    .map((id) => allInstruments.find((inst) => inst.id === id))
    .filter(Boolean) as Instrument[];

  // Find compendial tests for this room
  const roomCompendialTests = COMPENDIAL_TESTS_DATA.filter((t) => t.roomId === room.id);

  return (
    <AdaptiveSidebarSheet
      isOpen={isOpen}
      onClose={onClose}
      variant="modal-drawer"
      desktopSide="end"
      isArabic={isArabic}
      badgeText={room.code.split('-')[2] || '01'}
      accentColor={room.roomPosition3D.accentColor || '#0D9488'}
      title={isArabic ? room.nameAr : room.nameEn}
      subtitle={`${room.nameEn} · ${room.code}`}
      footer={
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 font-mono text-[11px]">{room.code} · LAB GUIDE</span>
          <button
            type="button"
            onClick={onClose}
            className="adaptive-hover-btn px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold transition cursor-pointer"
          >
            {isArabic ? 'إغلاق النافذة' : 'Close Drawer'}
          </button>
        </div>
      }
    >
      <div className="space-y-6 pb-8">
          {/* 1. ROOM FUNCTION */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-xs uppercase mb-1.5">
              <Info className="w-4 h-4" />
              <span>{isArabic ? 'الوظيفة العلمية للغرفة' : 'Scientific Function'}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {isArabic ? room.functionAr : room.functionEn}
            </p>
          </div>

          {/* 2. ENVIRONMENTAL CRITERIA & SAFETY */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/30 border border-slate-200/80 dark:border-slate-700/50">
              <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-mono mb-1">
                <Thermometer className="w-3.5 h-3.5 text-amber-500" />
                <span>{isArabic ? 'الحرارة والرطوبة' : 'Temp & Humidity'}</span>
              </div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                <BidiText text={room.environmentalCriteriaAr.temperature} />
              </div>
              <div className="text-[11px] text-slate-500 tabular-nums">
                <BidiText text={room.environmentalCriteriaAr.humidity} />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/30 border border-slate-200/80 dark:border-slate-700/50">
              <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-mono mb-1">
                <Wind className="w-3.5 h-3.5 text-sky-500" />
                <span>{isArabic ? 'تبادل الهواء' : 'Air Exchange'}</span>
              </div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                <BidiText text={room.environmentalCriteriaAr.airExchangeRate} />
              </div>
              <div className="text-[11px] text-slate-500 break-words">
                <BidiText text={room.environmentalCriteriaAr.cleanlinessClass || (isArabic ? 'تهوية مضبوطة' : 'Controlled')} />
              </div>
            </div>
          </div>

          {/* 3. ASSIGNED 3D INSTRUMENTS (THE EQUIPMENT CARDS) */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <Box className="w-4 h-4 text-cyan-500" />
                <span>
                  {isArabic
                    ? `الأجهزة التفاعلية ثلاثية الأبعاد (${assignedInstruments.length})`
                    : `Interactive 3D Instruments (${assignedInstruments.length})`}
                </span>
              </h3>
              {assignedInstruments.length > 0 && (
                <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-mono font-semibold">
                  {isArabic ? 'انقر لاستكشاف الجهاز 3D' : 'Click to explore in 3D'}
                </span>
              )}
            </div>

            {assignedInstruments.length > 0 ? (
              <div className="space-y-3">
                {assignedInstruments.map((inst) => {
                  return (
                    <div
                      key={inst.id}
                      onClick={() => {
                        onSelectInstrument(inst.id);
                        onClose();
                      }}
                      className="adaptive-hover-card group p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-400 bg-slate-50/70 dark:bg-slate-800/40 hover:bg-cyan-500/5 transition cursor-pointer flex items-center justify-between gap-3 shadow-xs"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-11 h-11 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500 shrink-0 group-hover:scale-105 transition-transform">
                          <Layers className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                              {isArabic ? inst.nameAr : inst.nameEn}
                            </h4>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 break-words leading-snug mt-0.5">
                            {inst.nameEn}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className="text-[10px] font-mono px-2 py-0.2 rounded-md bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-bold border border-cyan-500/20">
                              {isArabic ? (inst.techniqueAr || 'تحليلي') : (inst.techniqueEn || 'Analytical')}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {inst.components?.length || 0} {isArabic ? 'مكونات' : 'parts'}
                            </span>
                            {isPlayableInLabCraft(inst.id) && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/25">
                                <Play className="w-2.5 h-2.5 fill-current shrink-0" />
                                <span>{isArabic ? 'محاكاة LabCraft' : 'LabCraft Sim'}</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="p-2 rounded-lg bg-slate-200/60 dark:bg-slate-700/60 text-slate-500 group-hover:text-cyan-500 group-hover:bg-cyan-500/15 transition shrink-0">
                        {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-slate-500 text-xs">
                {isArabic
                  ? 'هذه الغرفة تضم أدوات ومعدات دعم تحضيرية عامة (انظر القائمة التجهيزية أدناه).'
                  : 'This room houses general preparatory and auxiliary lab instruments.'}
              </div>
            )}
          </div>

          {/* 4. COMPENDIAL TESTS (USP / EP / ICH CHAPTERS) */}
          {roomCompendialTests.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-500" />
                  <span>
                    {isArabic
                      ? `الاختبارات الدستورية المعتمدة (${roomCompendialTests.length})`
                      : `Compendial Tests (${roomCompendialTests.length})`}
                  </span>
                </h3>
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  USP / EP / ICH
                </span>
              </div>

              <div className="space-y-2.5">
                {roomCompendialTests.map((test) => (
                  <div
                    key={test.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {isArabic ? test.nameAr : test.nameEn}
                      </span>
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                        {test.chapterCode}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px] sm:text-xs">
                      {isArabic ? test.descriptionAr : test.descriptionEn}
                    </p>
                    <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 font-mono">
                      <span>{isArabic ? `العينات: ${test.sampleTypeAr}` : `Samples: ${test.sampleTypeEn}`}</span>
                      {test.instrumentId && (
                        <button
                          onClick={() => {
                            onSelectInstrument(test.instrumentId!);
                            onClose();
                          }}
                          className="adaptive-hover-btn text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-1 font-bold cursor-pointer"
                        >
                          <span>{isArabic ? 'فتح جهاز الفحص' : 'Open Instrument'}</span>
                          {isArabic ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. KEY LABORATORY EQUIPMENTS LIST */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2.5">
              {isArabic ? 'التجهيزات والمعدات الرئيسية داخل الغرفة' : 'Installed Room Equipment'}
            </h3>
            <ul className="space-y-1.5">
              {(isArabic ? room.keyEquipmentsListAr : room.keyEquipmentsListEn).map((eq, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/30 border border-slate-200/60 dark:border-slate-700/40"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span className="tabular-nums"><BidiText text={eq} /></span>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. INDUSTRY DISCREPANCIES (الفروقات بين الصناعات) */}
          {room.industryDiscrepancies && room.industryDiscrepancies.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                <span>{isArabic ? 'الفروقات والتطبيقات بين مختلف الصناعات' : 'Industry-Specific Discrepancies'}</span>
              </div>

              <div className="space-y-2.5">
                {room.industryDiscrepancies.map((disc, idx) => {
                  const statusColors = {
                    mandatory: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
                    modified: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
                    absent: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
                    optional: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
                  };

                  const statusLabels = {
                    mandatory: isArabic ? 'إلزامية دستورياً' : 'Mandatory',
                    modified: isArabic ? 'معدلة حسب الصناعة' : 'Modified',
                    absent: isArabic ? 'غير موجودة / مستثناة' : 'Absent',
                    optional: isArabic ? 'اختيارية' : 'Optional',
                  };

                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {isArabic ? disc.industryNameAr : disc.industryNameEn}
                        </span>
                        <span
                          className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            statusColors[disc.status]
                          }`}
                        >
                          {statusLabels[disc.status]}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px] sm:text-xs">
                        {isArabic ? disc.explanationAr : disc.explanationEn}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
    </AdaptiveSidebarSheet>
  );
};
