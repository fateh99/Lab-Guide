import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Send,
  HelpCircle,
  BookOpen,
  Activity,
  AlertTriangle,
  ShieldCheck,
  Cpu,
  Copy,
  Check,
  RefreshCw,
} from 'lucide-react';
import { secureFetch } from '../utils/secureApi';
import { safeCopyToClipboard } from '../utils/safeStorage';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  instrumentName: string;
  instrumentId?: string;
  isArabic: boolean;
  accentColor?: string;
}

interface SpecialistResponse {
  answer: string;
  suggestedTopics?: string[];
  keyEquationOrStandard?: string;
}

export const AiLabSpecialistModal: React.FC<Props> = ({
  isOpen,
  onClose,
  instrumentName,
  isArabic,
  accentColor = '#06b6d4',
}) => {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [response, setResponse] = useState<SpecialistResponse | null>(null);

  if (!isOpen) return null;

  const quickPromptsAr = [
    {
      title: 'المعادلات والأساس الفيزيائي',
      query: `ما هي المعادلات الرياضية والمبادئ الفيزيائية الأساسية التي تحكم عمل جهاز ${instrumentName}؟`,
      icon: Activity,
    },
    {
      title: 'تشخيص الأعطال الشائعة',
      query: `ما هي أبرز المشكلات والأعطال التشغيلية في جهاز ${instrumentName} وكيفية حلها خطوة بخطوة؟`,
      icon: AlertTriangle,
    },
    {
      title: 'مطابقة دساتير الأدوية USP/EP',
      query: `ما هي الفصول والمتطلبات الدستورية (USP / EP / ISO) المطبقة لتأهيل ومعايرة جهاز ${instrumentName}؟`,
      icon: ShieldCheck,
    },
    {
      title: 'الصيانة الوقائية وخطوات SOP',
      query: `ما هو جدول الصيانة الوقائية والقطع الاستهلاكية الواجب تغييرها دورياً في جهاز ${instrumentName}؟`,
      icon: BookOpen,
    },
  ];

  const quickPromptsEn = [
    {
      title: 'Formulas & Physical Principles',
      query: `What are the governing equations and fundamental physics of the ${instrumentName}?`,
      icon: Activity,
    },
    {
      title: 'Diagnostic Troubleshooting',
      query: `What are the most frequent operational errors for ${instrumentName} and how to fix them systematically?`,
      icon: AlertTriangle,
    },
    {
      title: 'Pharmacopeia USP / EP Standards',
      query: `What are the key pharmacopeial chapters (USP / EP / ISO) for qualification of ${instrumentName}?`,
      icon: ShieldCheck,
    },
    {
      title: 'Preventative Maintenance & SOP',
      query: `What routine preventive maintenance and consumable parts must be serviced on ${instrumentName}?`,
      icon: BookOpen,
    },
  ];

  const quickPrompts = isArabic ? quickPromptsAr : quickPromptsEn;

  const handleSend = async (userPrompt?: string) => {
    const textToSend = userPrompt || question;
    if (!textToSend.trim() || loading) return;

    setLoading(true);
    setResponse(null);

    try {
      const res = await secureFetch('/api/ai/lab-specialist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: textToSend,
          instrumentName,
          language: isArabic ? 'ar' : 'en',
        }),
      });

      if (res.status === 429) {
        setResponse({
          answer: isArabic
            ? 'تم تجاوز الحد المسموح لطلبات المساعد الذكي مؤقتاً. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.'
            : 'Rate limit reached temporarily. Please wait a moment and try again.',
          suggestedTopics: [],
          keyEquationOrStandard: 'HTTP 429 — Rate Limit',
        });
        return;
      }

      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      setResponse(data);
      if (!userPrompt) setQuestion('');
    } catch {
      setResponse({
        answer: isArabic
          ? `جهاز ${instrumentName} من الركائز الأساسية في الفحوصات الدستورية. تأكد من ثبات درجات الحرارة ومعدلات التدفق وتطبيق إجراءات التشغيل القياسية (SOP) للوصول لأفضل نتائج فصل وتحليل.`
          : `The ${instrumentName} is essential for analytical qualification. Always verify thermal equilibrium, flow calibration, and SOP standards for reliable compliance.`,
        suggestedTopics: isArabic
          ? ['معايرة الحساسات وأجهزة الكشف', 'طرق التحضير القياسية للعينات', 'اختبار ملاءمة النظام (SST)']
          : ['Detector & Sensor Calibration', 'Standard Sample Prep', 'System Suitability Testing (SST)'],
        keyEquationOrStandard: 'USP / EP / ASTM Compliance',
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (!response?.answer) return;
    const ok = await safeCopyToClipboard(
      `${response.keyEquationOrStandard ? `[${response.keyEquationOrStandard}]\n\n` : ''}${response.answer}`
    );
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-sm animate-fadeIn"
      dir={isArabic ? 'rtl' : 'ltr'}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-slate-900/95 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg"
              style={{
                backgroundColor: accentColor,
                boxShadow: `0 0 16px ${accentColor}44`,
              }}
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">
                  {isArabic ? 'المستشار المخبري الذكي' : 'AI Lab Specialist'}
                </h3>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-400 border border-cyan-800/60 flex items-center gap-1">
                  <Cpu className="w-3 h-3" />
                  Gemini Argon Engine
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isArabic
                  ? `تحليل تعليمي واستشارات تشغيلية تخصصية: ${instrumentName}`
                  : `Educational diagnostics and specialist guidance: ${instrumentName}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm">
          {/* Quick Prompts */}
          <div>
            <div className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
              {isArabic ? 'محاور بحث سريعة حول الجهاز:' : 'Suggested quick inquiries:'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {quickPrompts.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSend(item.query)}
                    disabled={loading}
                    className="flex items-center gap-2.5 p-2.5 text-right rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-cyan-500/50 text-slate-300 hover:text-white transition disabled:opacity-50 text-xs font-medium"
                  >
                    <Icon className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="break-words leading-tight text-start">{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Response Container */}
          {loading && (
            <div className="p-6 rounded-xl bg-slate-800/40 border border-slate-700/60 flex flex-col items-center justify-center gap-3 text-center">
              <RefreshCw className="w-7 h-7 text-cyan-400 animate-spin" />
              <div className="text-xs text-slate-300 font-medium">
                {isArabic
                  ? `جاري استحضار التحليل العلمي بواسطة Gemini Argon لجهاز ${instrumentName}...`
                  : `Generating laboratory analysis via Gemini Argon for ${instrumentName}...`}
              </div>
            </div>
          )}

          {response && !loading && (
            <div className="p-4 rounded-xl bg-slate-800/70 border border-slate-700/80 space-y-3">
              {/* Formula or Standard Pill */}
              {response.keyEquationOrStandard && (
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                  <span className="font-semibold">{response.keyEquationOrStandard}</span>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-300 px-2 py-0.5 rounded hover:bg-slate-800 transition"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? (isArabic ? 'تم النسخ' : 'Copied') : isArabic ? 'نسخ' : 'Copy'}</span>
                  </button>
                </div>
              )}

              {/* Answer content */}
              <div className="text-slate-200 leading-relaxed whitespace-pre-line text-xs sm:text-sm font-normal">
                {response.answer}
              </div>

              {/* Suggested Follow-up Topics */}
              {response.suggestedTopics && response.suggestedTopics.length > 0 && (
                <div className="pt-3 border-t border-slate-700/60">
                  <div className="text-[11px] font-semibold text-slate-400 mb-2">
                    {isArabic ? 'مواضيع ذات صلة مقترحة للمتابعة:' : 'Related follow-up inquiries:'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {response.suggestedTopics.map((topic, tidx) => (
                      <button
                        key={tidx}
                        onClick={() => handleSend(topic)}
                        className="px-2.5 py-1 text-[11px] rounded-lg bg-slate-900/90 hover:bg-cyan-950/70 border border-slate-700 hover:border-cyan-500/50 text-cyan-400 transition"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-slate-800 bg-slate-950/60">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={
                isArabic
                  ? `اطرح أي سؤال علمي أو تشخيصي حول ${instrumentName}...`
                  : `Ask any scientific or diagnostic question about ${instrumentName}...`
              }
              className="flex-1 bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!question.trim() || loading}
              className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs sm:text-sm flex items-center gap-1.5 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-600/20"
            >
              <span>{isArabic ? 'إرسال' : 'Send'}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
