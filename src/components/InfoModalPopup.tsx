import React, { useEffect } from 'react';
import { X, AlertCircle, ShieldAlert, BookOpen, Layers, Check } from 'lucide-react';
import { InformationSection, CategoryTheme } from '../types/models';

interface Props {
  section: InformationSection | null;
  theme: CategoryTheme;
  isArabic: boolean;
  isDarkMode?: boolean;
  onClose: () => void;
}

export const InfoModalPopup: React.FC<Props> = ({
  section,
  theme,
  isArabic,
  isDarkMode = false,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!section) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        dir={isArabic ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl max-h-[85vh] rounded-2xl shadow-2xl border-2 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 select-none ${
          isDarkMode
            ? 'bg-[#0D1929] text-slate-100 border-slate-700'
            : 'bg-white text-slate-900 border-[#CBD5E1]'
        }`}
        style={{ borderColor: theme.primary }}
      >
        {/* MODAL HEADER */}
        <div
          className="p-4 sm:p-5 text-white flex items-center justify-between shadow-xs shrink-0"
          style={{ backgroundColor: theme.primary }}
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-white/25 px-2 py-0.5 rounded">
                {isArabic ? section.labelAr : section.labelEn}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-black text-white mt-1 leading-snug">
              {isArabic ? section.titleAr : section.titleEn}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
            aria-label="Close popup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* MODAL BODY */}
        <div
          className={`flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-5 text-xs leading-relaxed ${
            isDarkMode ? 'bg-[#0D1929] text-slate-200' : 'bg-white text-[#18313F]'
          }`}
          data-scrollable="true"
        >
          {/* Brief Summary Box */}
          <div
            className={`p-3.5 sm:p-4 rounded-xl border leading-relaxed font-semibold ${
              isDarkMode
                ? 'bg-[#101D2E] text-slate-100 border-[#28B8D4]/40'
                : 'text-slate-800'
            }`}
            style={{
              backgroundColor: isDarkMode ? 'rgba(16, 29, 46, 0.95)' : theme.softBg,
              borderColor: isDarkMode ? 'rgba(40, 184, 212, 0.5)' : theme.accent,
              color: isDarkMode ? '#F8FAFC' : '#18313F',
            }}
          >
            {isArabic ? section.briefAr : section.briefEn}
          </div>

          {/* In-Depth Explanation */}
          <div className="space-y-1.5 sm:space-y-2">
            <h4
              className={`font-black uppercase tracking-wider text-[11px] sm:text-xs ${
                isDarkMode ? 'text-cyan-400' : 'text-[#123B5D]'
              }`}
            >
              {isArabic ? 'الشرح العلمي والتشغيلي التفصيلي' : 'Detailed Scientific Explanation'}
            </h4>
            <p
              className={`leading-relaxed text-xs whitespace-pre-line ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              {isArabic ? section.explanationAr : section.explanationEn}
            </p>
          </div>

          {/* Key Bullet Points (If available) */}
          {((isArabic ? section.bulletPointsAr : section.bulletPointsEn) || []).length > 0 && (
            <div className="space-y-2">
              <h4
                className={`font-black uppercase tracking-wider text-[11px] sm:text-xs ${
                  isDarkMode ? 'text-cyan-400' : 'text-[#123B5D]'
                }`}
              >
                {isArabic ? 'النقاط والخصائص الهندسية الأساسية' : 'Key Engineering Takeaways'}
              </h4>
              <div className="space-y-2">
                {(isArabic ? section.bulletPointsAr : section.bulletPointsEn)?.map((bullet, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 sm:p-3 border rounded-xl flex items-start gap-2.5 transition-colors ${
                      isDarkMode
                        ? 'bg-[#132337] border-slate-700/80 text-slate-200'
                        : 'bg-[#F8FBFC] border-[#CBD5E1] text-slate-700'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full text-white flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5 shadow-2xs"
                      style={{ backgroundColor: theme.primary }}
                    >
                      ✓
                    </span>
                    <span className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Troubleshooting Table (If available) */}
          {section.troubleshooting && section.troubleshooting.length > 0 && (
            <div className="space-y-3">
              <h4
                className={`font-black uppercase tracking-wider text-[11px] sm:text-xs flex items-center gap-1.5 ${
                  isDarkMode ? 'text-rose-400' : 'text-rose-900'
                }`}
              >
                <AlertCircle className={`w-4 h-4 ${isDarkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                {isArabic ? 'جدول استكشاف الأعطال والأسباب المحتملة' : 'Failure Symptom Investigation Matrix'}
              </h4>
              <div className="space-y-3">
                {section.troubleshooting.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 sm:p-4 rounded-xl space-y-2.5 border transition-colors ${
                      isDarkMode
                        ? 'bg-rose-950/25 border-rose-900/60 text-slate-200'
                        : 'bg-rose-50/70 border-rose-200 text-slate-800'
                    }`}
                  >
                    {/* Problem Title */}
                    <div
                      className={`font-black text-xs sm:text-sm ${
                        isDarkMode ? 'text-rose-300' : 'text-rose-950'
                      }`}
                    >
                      {isArabic && item.problemAr ? item.problemAr : item.problem}
                    </div>

                    {/* Causes */}
                    <div>
                      <span
                        className={`font-bold text-[11px] block mb-1 ${
                          isDarkMode ? 'text-slate-200' : 'text-slate-900'
                        }`}
                      >
                        {isArabic ? 'الأسباب المحتملة:' : 'Possible Causes:'}
                      </span>
                      <ul
                        className={`list-disc list-inside space-y-0.5 text-[11px] sm:text-xs pl-1 ${
                          isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {(isArabic && item.possibleCausesAr ? item.possibleCausesAr : item.possibleCauses).map(
                          (c, i) => (
                            <li key={i}>{c}</li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Consequences */}
                    <div>
                      <span
                        className={`font-bold text-[11px] block mb-1 ${
                          isDarkMode ? 'text-slate-200' : 'text-slate-900'
                        }`}
                      >
                        {isArabic ? 'التداعيات على التحليل:' : 'Potential Consequences:'}
                      </span>
                      <ul
                        className={`list-disc list-inside space-y-0.5 text-[11px] sm:text-xs pl-1 ${
                          isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {(isArabic && item.consequencesAr ? item.consequencesAr : item.consequences).map(
                          (c, i) => (
                            <li key={i}>{c}</li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Verification & Action Steps */}
                    <div
                      className={`p-2.5 sm:p-3 rounded-lg border ${
                        isDarkMode
                          ? 'bg-[#0B1523] border-cyan-900/60 text-slate-200'
                          : 'bg-white border-rose-100 text-slate-800'
                      }`}
                    >
                      <span
                        className={`font-black text-[11px] block mb-1 ${
                          isDarkMode ? 'text-cyan-400' : 'text-[#176B87]'
                        }`}
                      >
                        {isArabic ? 'خطوات التحقق والفحص المخبري:' : 'Verification Steps:'}
                      </span>
                      <ul
                        className={`list-disc list-inside space-y-0.5 text-[11px] sm:text-xs pl-1 ${
                          isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {(isArabic && item.verificationStepsAr
                          ? item.verificationStepsAr
                          : item.verificationSteps
                        ).map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reference Sources */}
          {section.sources && section.sources.length > 0 && (
            <div
              className={`pt-2 border-t text-[11px] ${
                isDarkMode
                  ? 'border-slate-800 text-slate-400'
                  : 'border-[#CBD5E1] text-slate-600'
              }`}
            >
              <span
                className={`font-bold ${
                  isDarkMode ? 'text-cyan-400' : 'text-[#123B5D]'
                }`}
              >
                {isArabic ? 'المصادر والتوثيق العلمي:' : 'Scientific References:'}
              </span>{' '}
              {section.sources.join(' · ')}
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div
          className={`p-3.5 sm:p-4 border-t flex justify-end shrink-0 ${
            isDarkMode
              ? 'bg-[#09111D] border-slate-800'
              : 'bg-[#F8FBFC] border-[#CBD5E1]'
          }`}
        >
          <button
            onClick={onClose}
            className="px-5 py-2 text-white font-black text-xs rounded-xl transition shadow-xs cursor-pointer hover:opacity-90 active:scale-95"
            style={{ backgroundColor: theme.primary }}
          >
            {isArabic ? 'إغلاق نافذة المعلومات' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
