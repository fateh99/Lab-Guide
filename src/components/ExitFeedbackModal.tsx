import React, { useState } from 'react';
import { Star, Sparkles, Send, CheckCircle2, X, Compass, LogOut } from 'lucide-react';
import { safeLocalStorage } from '../utils/safeStorage';

interface ExitFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void; // Stay & Continue Exploring
  onConfirmExit: () => void; // Yes, Exit
  language: 'ar' | 'en';
  isDarkMode: boolean;
}

export const ExitFeedbackModal: React.FC<ExitFeedbackModalProps> = ({
  isOpen,
  onClose,
  onConfirmExit,
  language,
  isDarkMode,
}) => {
  const isAr = language === 'ar';

  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [feedbackText, setFeedbackText] = useState<string>('');
  const [isSubmittedFeedback, setIsSubmittedFeedback] = useState<boolean>(false);

  if (!isOpen) return null;

  const activeStarCount = hoverRating || rating;

  const handleRatingSelect = (selectedStar: number) => {
    setRating(selectedStar);
    setIsSubmittedFeedback(false);
    safeLocalStorage.setItem('lab_guide_user_star_rating', selectedStar.toString());
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;

    const storedData = {
      rating,
      feedback: feedbackText.trim(),
      date: new Date().toISOString(),
    };
    safeLocalStorage.setItem('lab_guide_user_feedback', JSON.stringify(storedData));
    setIsSubmittedFeedback(true);
  };

  const handleFinalExit = () => {
    // Save any pending feedback before exit
    if (rating > 0) {
      const storedData = {
        rating,
        feedback: feedbackText.trim(),
        date: new Date().toISOString(),
        exited: true,
      };
      safeLocalStorage.setItem('lab_guide_user_feedback', JSON.stringify(storedData));
    }
    onConfirmExit();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn"
      dir={isAr ? 'rtl' : 'ltr'}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="relative w-full max-w-md bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] rounded-3xl p-6 sm:p-7 shadow-2xl overflow-hidden box-border animate-scaleUp"
        style={{
          boxShadow: isDarkMode
            ? '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 30px rgba(13, 148, 136, 0.15)'
            : '0 20px 40px -15px rgba(0, 0, 0, 0.15), 0 0 25px rgba(13, 148, 136, 0.1)',
        }}
      >
        {/* Subtle top blueprint grid accent */}
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-teal-500 via-teal-400 to-amber-500" />

        {/* Close Button (X) */}
        <button
          onClick={onClose}
          aria-label={isAr ? 'إغلاق' : 'Close'}
          className="absolute top-4 left-4 rtl:left-auto rtl:right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Tag */}
        <div className="flex items-center gap-2 mb-2">
          <span className="tech-spec-tag font-mono text-[10px]">
            {isAr ? 'تقييم الجودة والتجربة | QA & User Experience' : 'QA Feedback System'}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-tight mb-1.5">
          {isAr ? 'هل أعجبتك التجربة العلمية في المنصة؟' : 'Did you enjoy your scientific experience?'}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-5">
          {isAr
            ? 'رأيك يهمنا لمواصلة تطوير دقة المحاكاة ثلاثية الأبعاد والمحتوى الدستوري للأجهزة.'
            : 'Your feedback helps us refine 3D simulations and pharmacopeial instruments.'}
        </p>

        {/* 5-STAR INTERACTIVE RATING COMPONENT */}
        <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#F4F7F9] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] mb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            {[1, 2, 3, 4, 5].map((star) => {
              const isFilled = star <= activeStarCount;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRatingSelect(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 rounded-xl transition-transform hover:scale-125 active:scale-95 cursor-pointer focus:outline-none"
                  aria-label={`${star} ${isAr ? 'نجوم' : 'stars'}`}
                >
                  <Star
                    className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                      isFilled
                        ? 'text-amber-400 fill-amber-400 drop-shadow-[0_2px_8px_rgba(251,191,36,0.5)]'
                        : 'text-slate-300 dark:text-slate-600 hover:text-amber-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Rating label under stars */}
          <div className="mt-2 text-xs font-bold text-slate-600 dark:text-slate-300 h-5 flex items-center justify-center">
            {rating === 5 && (isAr ? '⭐⭐⭐⭐⭐ ممتازة وفائقة الدقة' : '5/5 Excellent')}
            {rating === 4 && (isAr ? '⭐⭐⭐⭐ تجربة جيدة جداً ومفيدة' : '4/5 Very Good')}
            {rating === 3 && (isAr ? '⭐⭐⭐ مقبولة وبحاجة لتحسينات' : '3/5 Average - Needs Improvements')}
            {rating === 2 && (isAr ? '⭐⭐ بحاجة لتطوير إضافي' : '2/5 Needs More Development')}
            {rating === 1 && (isAr ? '⭐ غير راضٍ عن التجربة' : '1/5 Unsatisfied')}
            {rating === 0 && (
              <span className="text-slate-400 dark:text-slate-500 font-normal">
                {isAr ? 'انقر على النجوم لاختيار تقييمك' : 'Click stars to rate'}
              </span>
            )}
          </div>
        </div>

        {/* CONDITIONAL LOGIC A: 1, 2, OR 3 STARS -> TEXTAREA WITH SLIDE-DOWN ANIMATION */}
        {rating > 0 && rating <= 3 && (
          <div className="mb-5 overflow-hidden transition-all duration-300 ease-in-out animate-fadeIn">
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2">
              <span className="text-xs font-bold text-amber-800 dark:text-amber-300 block">
                {isAr
                  ? 'نأسف لذلك! ما الذي يمكننا تحسينه في المنصة أو الأجهزة؟'
                  : 'We are sorry! What can we improve on the platform or instruments?'}
              </span>

              {isSubmittedFeedback ? (
                <div className="py-2.5 px-3 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center gap-2 text-xs font-bold text-teal-700 dark:text-teal-300">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>
                    {isAr
                      ? 'تم استلام ملاحظتك بنجاح، شكراً لمساعدتنا في التطوير!'
                      : 'Feedback received successfully. Thank you for helping us improve!'}
                  </span>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-2">
                  <textarea
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    rows={3}
                    placeholder={
                      isAr
                        ? 'اكتب ملاحظاتك أو اسم الجهاز الذي تود إضافته...'
                        : 'Write your notes or an instrument you would like added...'
                    }
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-teal-500 resize-none"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={!feedbackText.trim()}
                      className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-sm shadow-teal-600/20"
                    >
                      <Send className="w-3 h-3" />
                      <span>{isAr ? 'إرسال الملاحظة' : 'Submit Feedback'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* CONDITIONAL LOGIC B: 4 OR 5 STARS -> SWEET THANK YOU BADGE */}
        {rating >= 4 && (
          <div className="mb-5 p-3 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center gap-2.5 text-xs font-bold text-teal-700 dark:text-teal-300 animate-fadeIn">
            <Sparkles className="w-5 h-5 text-teal-500 shrink-0 animate-pulse" />
            <span>
              {isAr
                ? 'شكراً لتقييمك الرائع! يسعدنا أن المنصة أفادتك ✨'
                : 'Thank you for your wonderful rating! We are thrilled the platform was helpful ✨'}
            </span>
          </div>
        )}

        {/* EXIT CONFIRMATION QUESTION */}
        <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
          <p className="text-center text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
            {isAr ? 'هل تريد الخروج من التطبيق؟' : 'Do you want to exit the application?'}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-2.5">
            {/* Primary Action: Stay & Continue Exploring (Clinical Teal) */}
            <button
              onClick={onClose}
              className="w-full sm:flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-teal-700 via-teal-600 to-teal-500 hover:from-teal-600 hover:to-teal-400 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-teal-600/25 transition-transform hover:scale-[1.01] active:scale-95 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>{isAr ? 'البقاء ومتابعة الاستكشاف' : 'Stay & Keep Exploring'}</span>
            </button>

            {/* Secondary Action: Yes, Exit */}
            <button
              onClick={handleFinalExit}
              className="w-full sm:w-auto py-2.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-[#E2E8F0] dark:border-[#1E293B] font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{isAr ? 'نعم، خروج' : 'Yes, Exit'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
