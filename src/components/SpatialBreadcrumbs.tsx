import React, { useRef, useState } from 'react';
import {
  Home,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  Globe,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  X,
  CheckCircle2,
  Lock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useHorizontalSmoothScroll } from '../hooks/useMotionPrimitives';
import { PWAInstallButton } from './PWAInstallButton';

export interface BreadcrumbStep {
  level: 0 | 1 | 2 | 3 | 4;
  labelAr: string;
  labelEn: string;
}

interface SpatialBreadcrumbsProps {
  currentLevel: 0 | 1 | 2 | 3 | 4;
  steps: BreadcrumbStep[];
  onNavigate: (level: 0 | 1 | 2 | 3 | 4) => void;
  onBack?: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  language: 'ar' | 'en';
  onToggleLanguage: () => void;
  onStartTour?: () => void;
  isSoundEnabled?: boolean;
  onToggleSound?: () => void;
}

export const SpatialBreadcrumbs: React.FC<SpatialBreadcrumbsProps> = React.memo(({
  currentLevel,
  steps,
  onNavigate,
  onBack,
  isDarkMode,
  onToggleDarkMode,
  language,
  onToggleLanguage,
  onStartTour,
  isSoundEnabled = true,
  onToggleSound,
}) => {
  const isAr = language === 'ar';
  const [showProModal, setShowProModal] = useState(false);
  const trailRef = useRef<HTMLDivElement>(null);
  useHorizontalSmoothScroll(trailRef);

  const handleBack = () => {
    if (showProModal) {
      setShowProModal(false);
      return;
    }
    if (onBack) {
      onBack();
    } else if (currentLevel > 0) {
      onNavigate((currentLevel - 1) as 0 | 1 | 2 | 3 | 4);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full px-3 sm:px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-1.5 sm:py-2.5 transition-colors duration-200 overflow-x-hidden box-border">
        <div className="glass-adaptive w-full max-w-md md:max-w-5xl lg:max-w-7xl mx-auto flex items-center justify-between gap-2 border border-slate-200/85 dark:border-teal-400/18 rounded-2xl px-3 py-1.5 sm:py-2 shadow-xs shadow-teal-950/5 dark:shadow-black/25 box-border">
          
          {/* Back button & Breadcrumb Trail */}
          <div
            ref={trailRef}
            className="flex-1 min-w-0 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5 text-xs sm:text-sm font-medium"
          >
            {currentLevel > 0 && (
              <button
                onClick={handleBack}
                aria-label={isAr ? 'رجوع خطوة للخلف' : 'Go back one step'}
                className="adaptive-hover-btn flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-semibold shrink-0 transition-colors cursor-pointer"
              >
                {isAr ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
                <span className="hidden xs:inline">{isAr ? 'رجوع' : 'Back'}</span>
              </button>
            )}

            {/* Trail */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => onNavigate(0)}
                aria-label={isAr ? 'الرئيسية' : 'Home'}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                  currentLevel === 0
                    ? 'text-teal-600 dark:text-teal-400 font-bold bg-teal-50 dark:bg-teal-500/10'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isAr ? 'الرئيسية' : 'Home'}</span>
              </button>

              {steps.map((step, idx) => {
                const isActive = step.level === currentLevel;
                const isClickable = step.level <= currentLevel;
                const Separator = isAr ? ChevronLeft : ChevronRight;

                return (
                  <React.Fragment key={step.level}>
                    <Separator className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" />
                    <button
                      onClick={() => isClickable && onNavigate(step.level)}
                      disabled={!isClickable}
                      className={`px-2 py-1 rounded-lg text-xs sm:text-xs tracking-tight transition-colors whitespace-nowrap cursor-pointer shrink-0 ${
                        isActive
                          ? 'text-teal-600 dark:text-teal-400 font-bold bg-teal-50 dark:bg-teal-500/10'
                          : isClickable
                          ? 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                          : 'text-slate-400 dark:text-slate-600 cursor-default'
                      }`}
                    >
                      {isAr ? step.labelAr : step.labelEn}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Right Controls: Install App, Guided Tour, Sound Toggle, PRO Badge, Theme Toggle, Language */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {/* In-App PWA Install Button (auto-hidden when already installed/standalone) */}
            <PWAInstallButton language={language} />

            {/* Guided Tour Button */}
            {onStartTour && (
              <button
                type="button"
                data-tour="header-tour-btn"
                onClick={onStartTour}
                className="adaptive-hover-btn flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/35 text-cyan-700 dark:text-cyan-300 text-[11px] font-bold transition cursor-pointer shrink-0"
                title={isAr ? 'جولة تعريفية تفاعلية (Tour)' : 'Interactive Guided Tour'}
              >
                <span aria-hidden="true">💡</span>
                <span className="hidden md:inline">{isAr ? 'جولة تعريفية (Tour)' : 'Tour'}</span>
                <span className="md:hidden">{isAr ? 'جولة' : 'Tour'}</span>
              </button>
            )}

            {/* Sound Toggle */}
            {onToggleSound && (
              <button
                type="button"
                data-tour="header-sound-btn"
                onClick={onToggleSound}
                className="adaptive-hover-btn p-1.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10 transition cursor-pointer"
                title={isSoundEnabled ? (isAr ? 'كتم الصوت التفاعلي' : 'Mute Sound') : (isAr ? 'تفعيل الصوت التفاعلي' : 'Enable Sound')}
                aria-label={isSoundEnabled ? 'Mute sound' : 'Enable sound'}
              >
                {isSoundEnabled ? (
                  <Volume2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
              </button>
            )}

            {/* Pro Badge */}
            <button
              onClick={() => setShowProModal(true)}
              className="adaptive-hover-btn group flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-xl bg-gradient-to-r from-amber-500/15 to-orange-500/15 hover:from-amber-500/25 hover:to-orange-500/25 border border-amber-500/35 text-amber-600 dark:text-amber-400 text-[11px] font-bold transition cursor-pointer"
              title={isAr ? 'ميزات النسخة الاحترافية PRO' : 'Pro Features'}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 group-hover:rotate-12 transition-transform" />
              <span>PRO</span>
            </button>

            {/* Language toggle */}
            <button
              onClick={onToggleLanguage}
              className="adaptive-hover-btn p-1.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10 transition cursor-pointer"
              title={isAr ? 'Switch to English' : 'التحويل للعربية'}
              aria-label="Toggle language"
            >
              <Globe className="w-4 h-4" />
            </button>

            {/* Theme toggle */}
            <button
              onClick={onToggleDarkMode}
              className="adaptive-hover-btn p-1.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10 transition cursor-pointer"
              title={isDarkMode ? (isAr ? 'الوضع النهاري المريح' : 'Light Mode') : (isAr ? 'الوضع الليلي' : 'Dark Mode')}
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Elegant Pro Modal */}
      {showProModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/75 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-white/10 rounded-3xl p-6 shadow-2xl">
            <button
              onClick={() => setShowProModal(false)}
              className="absolute top-4 left-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {isAr ? 'عضوية LabGuide Pro المتقدمة' : 'LabGuide Pro Membership'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isAr ? 'مخصصة لكوادر الرقابة النوعية وطلاب الكليات العلمية' : 'For QC/QA Professionals & Science Students'}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 my-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{isAr ? 'وضع التفكيك ثلاثي الأبعاد المتقدم (3D Exploded & Cutaway Views).' : 'Advanced 3D Exploded & Cutaway Views.'}</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{isAr ? 'مصفوفة الأعطال المخبرية المعتمدة (Troubleshooting SOPs) لأكثر من 100 عطل شائع.' : 'Verified Troubleshooting SOP Matrix for 100+ analytical issues.'}</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{isAr ? 'مقارنة مخططات المصانع العالمية المعتمدة (FDA, WHO, ISO 17025).' : 'International Factory Layout Comparisons (FDA, WHO, ISO 17025).'}</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{isAr ? 'اختبارات تقييم الجاهزية للمقابلات المهنية ومصانع الأدوية والأغذية.' : 'Professional QC interview readiness quizzes & certificates.'}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex flex-col gap-2">
              <button
                onClick={() => setShowProModal(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-sky-600/25 transition cursor-pointer"
              >
                {isAr ? 'استكشف المحتوى المفتوح مجاناً الآن' : 'Explore Free Labs First'}
              </button>
              <p className="text-[11px] text-center text-slate-400">
                {isAr ? 'الميزات الأساسية وكافة غرف المختبرات متاحة مجاناً دائماً.' : 'All basic labs & room maps are 100% free forever.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
});
