import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Sparkles,
  X,
  CheckCircle2,
} from 'lucide-react';
import { playLabClickTone, playLabStepTone, playLabSuccessChord } from '../utils/labAudio';
import { triggerLabConfetti } from '../utils/confettiBurst';
import { useResponsiveViewport } from '../hooks/useResponsiveViewport';

export interface TourStepSpec {
  id: string;
  selector: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  requiredLevel4Tab?: 'anatomy' | 'troubleshooting';
}

interface SpotlightTourOverlayProps {
  isOpen: boolean;
  activeLevel: 0 | 1 | 2 | 3 | 4;
  language: 'ar' | 'en';
  onClose: () => void;
  onRequestLevel4Tab?: (tab: 'anatomy' | 'troubleshooting') => void;
}

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export const SpotlightTourOverlay: React.FC<SpotlightTourOverlayProps> = ({
  isOpen,
  activeLevel,
  language,
  onClose,
  onRequestLevel4Tab,
}) => {
  const isAr = language === 'ar';
  const { isMobile } = useResponsiveViewport();
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
  const [viewport, setViewport] = useState({ w: 390, h: 844 });

  // Context-aware 4-step tour for every spatial level
  const steps: TourStepSpec[] = useMemo(() => {
    if (activeLevel === 4) {
      return [
        {
          id: 'inst_tabs',
          selector: '[data-tour="inst-tabs"]',
          titleAr: 'التنقل بين التشريح والأعطال والمجسم 3D',
          titleEn: 'Instrument Deep-Dive Tabs',
          bodyAr:
            'شكراً لاستكشافك صفحة الجهاز! بدّل هنا فوراً بين التشريح الهندسي ومبدأ العمل، مصفوفة الأعطال التحليلية، أو المجسم التفاعلي ثلاثي الأبعاد.',
          bodyEn:
            'Switch seamlessly between Structural Anatomy & Materials, Analytical Troubleshooting Matrix, and the 3D Interactive Model.',
          requiredLevel4Tab: 'anatomy',
        },
        {
          id: 'inst_calculator',
          selector: '[data-tour="inst-calculator"]',
          titleAr: 'الحاسبة الدستورية ومعادلات التحقق',
          titleEn: 'Compendial Suitability Calculator',
          bodyAr:
            'اضبط المتغيرات الفيزيائية مباشرة عبر المنزلقات لاختبار معادلات USP / ISO ومراقبة حالة المطابقة (PASS / FAIL) لحظياً.',
          bodyEn:
            'Adjust physical parameters dynamically to test USP/ISO suitability equations and watch instant PASS/FAIL compliance feedback.',
          requiredLevel4Tab: 'anatomy',
        },
        {
          id: 'inst_structural_map',
          selector: '[data-tour="inst-structural-map"]',
          titleAr: 'المخطط الهيكلي التفاعلي للأجزاء',
          titleEn: 'Interactive Structural Blueprint',
          bodyAr:
            'كبّر وحرك المخطط الهندسي للجهاز، وانقر على أي مكون لاستعراض أجزائه الداخلية وسبب اختيار مواده المصنّعة.',
          bodyEn:
            'Zoom and pan across the structural schematic and tap any unit to reveal its sub-parts and engineering materials.',
          requiredLevel4Tab: 'anatomy',
        },
        {
          id: 'inst_fault_sim',
          selector: '[data-tour="inst-fault-simulator"]',
          titleAr: 'محاكي الأعطال وتأثيرها على النتائج',
          titleEn: 'Interactive Fault Simulator',
          bodyAr:
            'اختبر الأعطال المخبرية الحقيقية وشاهد تغيّر المنحنى التحليلي أو الأثر الفيزيائي مع المؤشر الذكي (Crosshair) وبروتوكول الإصلاح المعتمد.',
          bodyEn:
            'Inspect real instrument failure modes, interactive curve morphing, live crosshair readouts, and standard SOP corrective actions.',
          requiredLevel4Tab: 'troubleshooting',
        },
      ];
    }

    if (activeLevel === 3) {
      return [
        {
          id: 'room_env',
          selector: '[data-tour="room-env-criteria"]',
          titleAr: 'الظروف البيئية الدستورية للغرفة',
          titleEn: 'Room Environmental Criteria',
          bodyAr:
            'شكراً لدخولك الغرفة! تعرض هذه المؤشرات حدود الحرارة والرطوبة ومعدل تبديل الهواء المطلوبة وفق دساتير GMP و ISO 17025.',
          bodyEn:
            'Check validated temperature, relative humidity, and air-exchange rates required inside this analytical room.',
        },
        {
          id: 'room_instruments',
          selector: '[data-tour="room-instruments-list"]',
          titleAr: 'أجهزة الغرفة والتشريح الدقيق',
          titleEn: 'Room Instruments & Deep-Dive',
          bodyAr:
            'اختر أي جهاز من هذه القائمة للدخول مباشرة إلى مخططه الهيكلي، الحاسبة الدستورية، ومحاكي الأعطال الخاص به.',
          bodyEn:
            'Select any analytical instrument card to enter its structural anatomy, suitability calculator, and fault simulator.',
        },
        {
          id: 'room_back_header',
          selector: '[data-tour="header-tour-btn"]',
          titleAr: 'إعادة تشغيل الجولة في أي وقت',
          titleEn: 'Replay Tour Anytime',
          bodyAr:
            'يمكنك تشغيل الجولة التعريفية من هذا الزر في أي صفحة للانتقال السريع بين أبرز ميزات كل مستوى.',
          bodyEn:
            'Tap this button anytime in any screen to highlight the core tools available in the current view.',
        },
        {
          id: 'room_sound_btn',
          selector: '[data-tour="header-sound-btn"]',
          titleAr: 'المؤثرات الصوتية المخبرية',
          titleEn: 'Tactile Sound Controls',
          bodyAr:
            'تحكم بتشغيل أو كتم النغمات التفاعلية الدقيقة المصممة عبر Web Audio API دون التأثير على سرعة التصفح.',
          bodyEn:
            'Toggle synthesized Web Audio tactile cues on or off anytime.',
        },
      ];
    }

    if (activeLevel === 1) {
      return [
        {
          id: 'macro_header',
          selector: '[data-tour="macro-hub-header"]',
          titleAr: 'مركز القطاعات المخبرية',
          titleEn: 'Laboratory Sectors Hub',
          bodyAr:
            'أهلاً بك! من هنا تختار التخصص المخبري الكامل (الكيميائي، الفيزيائي، الميكروبيولوجي، أو التحليلي الطبي) لاستكشاف غرفه.',
          bodyEn:
            'Select a complete analytical discipline (Chemical, Physical, Microbiology, or Medical) to open its 3D architectural floor plan.',
        },
        {
          id: 'macro_sector',
          selector: '[data-tour="macro-sector-first"]',
          titleAr: 'دخول المخطط ثلاثي الأبعاد للقطاع',
          titleEn: 'Enter Sector 3D Layout',
          bodyAr:
            'اضغط على بطاقة المختبر الكيميائي لفتح المخطط المعماري للغرف الدستورية وتصفية الأجهزة ومقارنة التقنيات.',
          bodyEn:
            'Tap a sector card to inspect all ISO/USP compliant rooms, 3D floor plans, and cross-industry standards.',
        },
        {
          id: 'macro_tour_btn',
          selector: '[data-tour="header-tour-btn"]',
          titleAr: 'دليل إرشادي متجدد حسب الصفحة',
          titleEn: 'Context-Aware Onboarding',
          bodyAr:
            'يتكيّف هذا الدليل تلقائياً مع الصفحة المفتوحة؛ جرّبه داخل مخطط المخبر أو صفحة أي جهاز!',
          bodyEn:
            'This spotlight guide adapts to every page — try it inside the 3D Lab layout or any instrument page.',
        },
        {
          id: 'macro_sound_btn',
          selector: '[data-tour="header-sound-btn"]',
          titleAr: 'تجربة صوتية تفاعلية خفيفة',
          titleEn: 'Crisp Acoustic Feedback',
          bodyAr:
            'نغمات مخبرية نقية مدمجة بالكامل داخل المتصفح مع زر كتم فوري في الشريط العلوي.',
          bodyEn:
            'Zero-latency Web Audio micro-chimes with an instant mute toggle right in the header.',
        },
      ];
    }

    if (activeLevel === 2) {
      return [
        {
          id: 'lab_3d',
          selector: '[data-tour="lab-3d-btn"]',
          titleAr: 'استكشاف المختبر ثلاثي الأبعاد (3D Lab)',
          titleEn: '3D Lab Architectural Explorer',
          bodyAr:
            'شكراً لانضمامك إلى المنصة! اضغط على زر «3D Lab» لفتح المخطط الهندسي ثلاثي الأبعاد والتنقل بالتقريب المباشر (Zoom In) داخل غرف المختبر.',
          bodyEn:
            'Thank you for joining! Tap 3D Lab to launch the interactive 3D architectural floor plan and zoom smoothly into any laboratory room.',
        },
        {
          id: 'lab_compass',
          selector: '[data-tour="lab-comparison-btn"]',
          titleAr: 'بوصلة مقارنة التقنيات والصناعات',
          titleEn: 'Technique & Industry Comparison Compass',
          bodyAr:
            'استخدم «بوصلة مقارنة التقنيات» لمقارنة اشتراطات تصنيف الهواء، الضغوط، والمعايير الدستورية بين الصناعات الدوائية والغذائية والبتروكيميائية.',
          bodyEn:
            'Open the Comparison Compass to benchmark HVAC cleanliness, pressure differentials, and regulatory standards across Pharma, Food, and Petrochem.',
        },
        {
          id: 'lab_rooms',
          selector: '[data-tour="lab-room-card-first"]',
          titleAr: 'الغرف الدستورية وتشريح الأجهزة',
          titleEn: 'Compendial Rooms & Instrument Anatomy',
          bodyAr:
            'تضم كل بطاقة غرفة متطلباتها البيئية وأجهزتها المعتمدة. اضغط «دخول الغرفة» ثم اختر أي جهاز للانتقال إلى تشريحه الدقيق ومحاكاة أعطاله.',
          bodyEn:
            'Each room card displays ISO/USP criteria and assigned instruments. Tap Enter Room to open instruments and dissect their anatomy.',
        },
        {
          id: 'lab_filters',
          selector: '[data-tour="lab-filter-strip"]',
          titleAr: 'التصفية السريعة لأقسام المختبر',
          titleEn: 'Quick Room Category Filters',
          bodyAr:
            'انتقل بسرعة فائقة بين غرف الأجهزة الحساسة، تحضير العينات، الموازين الدقيقة، وغرف دراسات الثبات.',
          bodyEn:
            'Filter instantly between Instrumental Analysis, Sample Prep, Analytical Balances, and Stability Chambers.',
        },
      ];
    }

    // Level 0 (Landing View — First-Visit Welcome Tour)
    return [
      {
        id: 'landing_start',
        selector: '[data-tour="landing-3d-start"]',
        titleAr: 'مرحباً بك! ابدأ استكشاف المختبر 3D',
        titleEn: 'Welcome! Enter the 3D Lab',
        bodyAr:
          'شكراً لزيارتك المنصة التعليمية المخبرية! اضغط هنا للدخول إلى القطاعات المخبرية وغرف 3D Lab ثلاثية الأبعاد ومعاينة الأجهزة الدستورية.',
        bodyEn:
          'Thank you for visiting! Start here to enter the laboratory sectors, interactive 3D Lab floor plans, and compendial rooms.',
      },
      {
        id: 'landing_direct',
        selector: '[data-tour="landing-instruments"]',
        titleAr: 'الدخول المباشر للأجهزة والحاسبات',
        titleEn: 'Direct Instrument & Simulator Access',
        bodyAr:
          'للانتقال فوراً إلى صفحة تشريح الجهاز، الحاسبة الدستورية، ومحاكي الأعطال التفاعلي دون المرور بالقوائم الوسيطة.',
        bodyEn:
          'Jump straight into instrument structural anatomy, live compendial equations, and fault curve simulations.',
      },
      {
        id: 'landing_metrics',
        selector: '[data-tour="landing-metrics"]',
        titleAr: 'مؤشرات المطابقة الدستورية',
        titleEn: 'Compendial Compliance Metrics',
        bodyAr:
          'جميع الغرف و49 جهازاً مخبرياً موثقة وفق دساتير الأدوية العالمية USP / EP ومعايير الاعتماد ISO 17025.',
        bodyEn:
          'Every lab room and all 49 analytical instruments are aligned with USP, EP, and ISO 17025 protocols.',
      },
      ...(isMobile
        ? []
        : [
            {
              id: 'landing_sectors',
              selector: '[data-tour="landing-sectors"]',
              titleAr: 'اختر القطاع المخبري المناسب لتخصصك',
              titleEn: 'Interactive Lab Sector Cards',
              bodyAr:
                'انقر على أي بطاقة قطاع للدخول مباشرة واستعراض الغرف الدستورية وبوصلة مقارنة التقنيات.',
              bodyEn:
                'Tap any sector card to explore its compliant rooms, 3D floor plan, and technique comparison compass.',
            },
          ]),
    ];
  }, [activeLevel, isMobile]);

  // Reset to step 0 when opened or level changes
  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
    }
  }, [isOpen, activeLevel]);

  const activeStep = steps[Math.min(stepIndex, steps.length - 1)];

  const measureTarget = useCallback(() => {
    if (!isOpen || !activeStep) return;
    setViewport({ w: window.innerWidth, h: window.innerHeight });

    const el = document.querySelector(activeStep.selector) as HTMLElement | null;
    if (!el) {
      setTargetRect(null);
      return;
    }

    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) {
      setTargetRect(null);
      return;
    }

    const pad = 8;
    setTargetRect({
      top: Math.max(4, r.top - pad),
      left: Math.max(4, r.left - pad),
      width: Math.min(window.innerWidth - 8, r.width + pad * 2),
      height: r.height + pad * 2,
    });
  }, [isOpen, activeStep]);

  // Handle Level 4 automatic tab alignment, scroll into view, and measurement updates
  useEffect(() => {
    if (!isOpen || !activeStep) return;

    if (activeLevel === 4 && activeStep.requiredLevel4Tab && onRequestLevel4Tab) {
      onRequestLevel4Tab(activeStep.requiredLevel4Tab);
    }

    const scrollTimer = window.setTimeout(() => {
      const el = document.querySelector(activeStep.selector) as HTMLElement | null;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      }
      measureTarget();
    }, 90);

    const settleTimer1 = window.setTimeout(measureTarget, 260);
    const settleTimer2 = window.setTimeout(measureTarget, 520);

    window.addEventListener('resize', measureTarget);
    window.addEventListener('scroll', measureTarget, true);

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(settleTimer1);
      window.clearTimeout(settleTimer2);
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget, true);
    };
  }, [isOpen, activeStep, activeLevel, onRequestLevel4Tab, measureTarget]);

  // Keyboard Escape & Left/Right navigation
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playLabClickTone();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !activeStep) return null;

  const isLast = stepIndex === steps.length - 1;

  const handleNext = () => {
    if (isLast) {
      playLabSuccessChord();
      triggerLabConfetti();
      onClose();
    } else {
      playLabStepTone();
      setStepIndex((i) => Math.min(steps.length - 1, i + 1));
    }
  };

  const handlePrev = () => {
    playLabStepTone();
    setStepIndex((i) => Math.max(0, i - 1));
  };

  const handleSkip = () => {
    playLabClickTone();
    onClose();
  };

  // Compute responsive mobile-safe floating card placement
  const cardWidth = Math.min(360, viewport.w - 24);
  const estCardHeight = 225;
  let cardTop = Math.max(16, (viewport.h - estCardHeight) / 2);
  let cardLeft = Math.max(12, (viewport.w - cardWidth) / 2);

  if (targetRect) {
    const spaceBelow = viewport.h - (targetRect.top + targetRect.height);
    const spaceAbove = targetRect.top;

    if (spaceBelow >= estCardHeight + 18) {
      cardTop = targetRect.top + targetRect.height + 12;
    } else if (spaceAbove >= estCardHeight + 18) {
      cardTop = targetRect.top - estCardHeight - 12;
    } else {
      cardTop = Math.max(14, Math.min(viewport.h - estCardHeight - 14, viewport.h - estCardHeight - 16));
    }

    const preferredLeft = targetRect.left + targetRect.width / 2 - cardWidth / 2;
    cardLeft = Math.max(12, Math.min(viewport.w - cardWidth - 12, preferredLeft));
  }

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'جولة تعريفية تفاعلية' : 'Interactive Guided Tour'}
    >
      {/* Dimmed Backdrop with SVG Spotlight Cutout */}
      <svg
        className="fixed inset-0 w-full h-full pointer-events-auto"
        onClick={handleSkip}
      >
        <defs>
          <mask id="tour-spotlight-mask">
            <rect width="100%" height="100%" fill="white" />
            {targetRect && (
              <rect
                x={targetRect.left}
                y={targetRect.top}
                width={targetRect.width}
                height={targetRect.height}
                rx={16}
                fill="black"
              />
            )}
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="rgba(7, 11, 20, 0.74)"
          mask="url(#tour-spotlight-mask)"
        />
      </svg>

      {/* Glowing Spotlight Frame */}
      {targetRect && (
        <div
          className="fixed pointer-events-none rounded-2xl border-2 border-cyan-400 shadow-[0_0_28px_rgba(6,182,212,0.5)] transition-all duration-300"
          style={{
            top: targetRect.top,
            left: targetRect.left,
            width: targetRect.width,
            height: targetRect.height,
          }}
        />
      )}

      {/* Floating Driver.js-Style Popover Card */}
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        style={{
          top: cardTop,
          left: cardLeft,
          width: cardWidth,
        }}
        className="fixed z-50 rounded-3xl bg-white dark:bg-[#131B2E] border border-cyan-500/40 dark:border-cyan-400/40 shadow-2xl p-4 sm:p-5 space-y-3.5 transition-all duration-300"
      >
        {/* Top Row: Step Badge & Close */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25 text-[11px] font-mono font-bold tabular-nums">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>
              {isAr ? `الخطوة ${stepIndex + 1} من ${steps.length}` : `STEP ${stepIndex + 1} / ${steps.length}`}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            aria-label={isAr ? 'تخطي الجولة' : 'Skip Tour'}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Title & Description */}
        <div className="space-y-1.5">
          <h4 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
            {isAr ? activeStep.titleAr : activeStep.titleEn}
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isAr ? activeStep.bodyAr : activeStep.bodyEn}
          </p>
        </div>

        {/* Progress Dots */}
        <div className="flex items-center gap-1.5 pt-0.5">
          {steps.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                playLabStepTone();
                setStepIndex(idx);
              }}
              aria-label={`Step ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === stepIndex
                  ? 'w-6 bg-teal-500'
                  : idx < stepIndex
                  ? 'w-2.5 bg-teal-500/45'
                  : 'w-2 bg-slate-200 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Action Controls: Skip | Prev | Next / Finish */}
        <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleSkip}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition cursor-pointer"
          >
            {isAr ? 'تخطي' : 'Skip'}
          </button>

          <div className="flex items-center gap-2">
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-bold transition cursor-pointer"
              >
                {isAr ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
                <span>{isAr ? 'السابق' : 'Prev'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white text-xs font-bold shadow-md shadow-teal-600/20 transition cursor-pointer"
            >
              {isLast ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إنهاء الجولة' : 'Finish'}</span>
                </>
              ) : (
                <>
                  <span>{isAr ? 'التالي' : 'Next'}</span>
                  {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
