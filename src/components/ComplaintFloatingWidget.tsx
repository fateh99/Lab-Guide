import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  MessageSquareWarning,
  X,
  ImagePlus,
  Send,
  CheckCircle2,
  Trash2,
  Upload,
  Maximize2,
  Clock,
  AlertCircle,
  MapPin,
  FileText,
  Lock,
  ShieldCheck,
  KeyRound,
  RefreshCw,
} from 'lucide-react';
import {
  setAdminAuthenticated,
} from '../utils/adminSession';
import { secureFetch, setCachedCsrfToken } from '../utils/secureApi';
import { safeLocalStorage } from '../utils/safeStorage';

export interface ComplaintContextInfo {
  level: 0 | 1 | 2 | 3 | 4;
  labId?: string;
  labName?: string;
  roomId?: string;
  roomName?: string;
  instrumentId?: string;
  instrumentName?: string;
  is3DModalOpen?: boolean;
  language: 'ar' | 'en';
}

export interface ComplaintRecord {
  id: string;
  ticketCode: string;
  category: string;
  title: string;
  description: string;
  imageDataUrl?: string;
  imageUrl?: string;
  imageName?: string;
  context?: Partial<ComplaintContextInfo>;
  status: 'received' | 'in_review' | 'resolved';
  createdAt: string;
}

interface ComplaintFloatingWidgetProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  context: ComplaintContextInfo;
  isDarkMode: boolean;
  hideFloatingButton?: boolean;
}

const LEGACY_LOCAL_STORAGE_KEY = 'lab_guide_complaints_v1';

const COMPLAINT_CATEGORIES = [
  { id: 'ui_layout', ar: 'التصميم والواجهة', en: 'UI / Layout' },
  { id: '3d_model', ar: 'المجسم ثلاثي الأبعاد', en: '3D Model / Lab' },
  { id: 'scientific_data', ar: 'معلومة علمية / معادلة', en: 'Scientific Data' },
  { id: 'navigation_bug', ar: 'عطل في التنقل أو زر', en: 'Navigation / Bug' },
  { id: 'other', ar: 'ملاحظة عامة', en: 'Other' },
];

const STATUS_META: Record<
  ComplaintRecord['status'],
  { ar: string; en: string; badgeClass: string }
> = {
  received: {
    ar: 'تم الاستلام',
    en: 'Received',
    badgeClass:
      'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30',
  },
  in_review: {
    ar: 'قيد المراجعة',
    en: 'In Review',
    badgeClass:
      'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30',
  },
  resolved: {
    ar: 'تمت المعالجة',
    en: 'Resolved',
    badgeClass:
      'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  },
};

async function compressImageFile(
  file: File
): Promise<{ dataUrl: string; sizeLabel: string }> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('NOT_IMAGE'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('READ_FAILED'));
    reader.onload = () => {
      const originalDataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => reject(new Error('IMAGE_DECODE_FAILED'));
      img.onload = () => {
        const maxDim = 1400;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({
            dataUrl: originalDataUrl,
            sizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
          });
          return;
        }

        // Fill white background cleanly in case source PNG has transparency converted to JPEG
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const compressedUrl = canvas.toDataURL('image/jpeg', 0.84);
        const approxBytes = Math.round((compressedUrl.length * 3) / 4);
        const sizeLabel =
          approxBytes >= 1024 * 1024
            ? `${(approxBytes / (1024 * 1024)).toFixed(2)} MB`
            : `${Math.max(1, Math.round(approxBytes / 1024))} KB`;

        resolve({ dataUrl: compressedUrl, sizeLabel });
      };
      img.src = originalDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export const ComplaintFloatingWidget: React.FC<ComplaintFloatingWidgetProps> = ({
  isOpen,
  onOpen,
  onClose,
  context,
  isDarkMode,
  hideFloatingButton = false,
}) => {
  const isAr = context.language === 'ar';
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Admin state — Complaints History is strictly verified via HttpOnly cookie on the server
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [showAdminLoginGate, setShowAdminLoginGate] = useState<boolean>(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState<string>('');
  const [adminAuthError, setAdminAuthError] = useState<string>('');
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<'new' | 'history'>('new');
  const [statusFilter, setStatusFilter] = useState<
    'all' | ComplaintRecord['status']
  >('all');
  const [category, setCategory] = useState<string>('ui_layout');
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [includeContext, setIncludeContext] = useState<boolean>(true);

  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const [imageName, setImageName] = useState<string>('');
  const [imageSizeLabel, setImageSizeLabel] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isProcessingImage, setIsProcessingImage] = useState<boolean>(false);
  const [imageError, setImageError] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [submittedRecord, setSubmittedRecord] = useState<ComplaintRecord | null>(null);
  const [complaintsHistory, setComplaintsHistory] = useState<ComplaintRecord[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(false);
  const [lightboxImageUrl, setLightboxImageUrl] = useState<string | null>(null);

  // Purge any legacy client-side complaint cache so regular users can never inspect logs
  useEffect(() => {
    safeLocalStorage.removeItem(LEGACY_LOCAL_STORAGE_KEY);
  }, []);

  const clearAdminSession = useCallback(async () => {
    try {
      const res = await secureFetch('/api/admin/logout', { method: 'POST' });
      const data = await res.json().catch(() => null);
      if (typeof data?.csrfToken === 'string') {
        setCachedCsrfToken(data.csrfToken);
      }
    } catch {
      // Clear local state regardless
    }
    setAdminAuthenticated(false);
    setIsAdmin(false);
    setActiveTab('new');
    setComplaintsHistory([]);
  }, []);

  const fetchAdminComplaints = useCallback(async () => {
    setIsLoadingHistory(true);
    try {
      const res = await fetch('/api/complaints', {
        credentials: 'same-origin',
      });
      if (res.status === 401) {
        setAdminAuthenticated(false);
        setIsAdmin(false);
        setActiveTab('new');
        setComplaintsHistory([]);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.complaints)) {
          setComplaintsHistory(data.complaints);
        }
      }
    } catch {
      // Keep current list on transient error
    } finally {
      setIsLoadingHistory(false);
    }
  }, []);

  // Verify admin session & fetch complaints ONLY if authenticated via HttpOnly session cookie
  useEffect(() => {
    let mounted = true;

    fetch('/api/admin/session', {
      credentials: 'same-origin',
    })
      .then((res) => (res.ok ? res.json() : { authenticated: false }))
      .then((data) => {
        if (!mounted) return;
        if (data?.authenticated) {
          setAdminAuthenticated(true);
          setIsAdmin(true);
          fetchAdminComplaints();
        } else {
          setAdminAuthenticated(false);
          setIsAdmin(false);
          setActiveTab('new');
          setComplaintsHistory([]);
        }
      })
      .catch(() => {
        // Ignore transient offline errors
      });

    return () => {
      mounted = false;
    };
  }, [isOpen, fetchAdminComplaints]);

  const handleCloseModal = useCallback(() => {
    setShowAdminLoginGate(false);
    setAdminPasswordInput('');
    setAdminAuthError('');
    onClose();
  }, [onClose]);

  const handleFileSelectedRef = useRef<
    (file: File | null | undefined) => Promise<void>
  >(async () => {});

  // Support Ctrl+V image paste directly when complaint modal is open on New tab
  useEffect(() => {
    if (!isOpen || showAdminLoginGate || activeTab !== 'new') return;
    const handlePaste = async (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) {
            e.preventDefault();
            await handleFileSelectedRef.current(file);
            break;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [isOpen, showAdminLoginGate, activeTab]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen && !lightboxImageUrl) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImageUrl) {
          setLightboxImageUrl(null);
        } else if (showAdminLoginGate) {
          setShowAdminLoginGate(false);
          setAdminPasswordInput('');
          setAdminAuthError('');
        } else if (isOpen) {
          handleCloseModal();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, lightboxImageUrl, showAdminLoginGate, handleCloseModal]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = adminPasswordInput.trim();
    if (!trimmed || isLoggingIn) return;

    setAdminAuthError('');
    setIsLoggingIn(true);

    try {
      const res = await secureFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: trimmed }),
      });

      if (res.status === 503) {
        setAdminAuthError(
          isAr
            ? 'دخول المدير معطل لعدم إعداد متغير كلمة المرور على الخادم.'
            : 'Admin login disabled: server credentials not configured.'
        );
        return;
      }

      if (res.status === 429) {
        setAdminAuthError(
          isAr
            ? 'تم تجاوز حد المحاولات المسموح. يرجى الانتظار 15 دقيقة.'
            : 'Too many login attempts. Please wait 15 minutes.'
        );
        return;
      }

      if (!res.ok) {
        setAdminAuthError(
          isAr ? 'كلمة مرور المدير غير صحيحة.' : 'Incorrect admin password.'
        );
        return;
      }

      const data = await res.json();
      if (data?.ok) {
        if (typeof data.csrfToken === 'string') {
          setCachedCsrfToken(data.csrfToken);
        }
        setAdminAuthenticated(true);
        setIsAdmin(true);
        setAdminPasswordInput('');
        setAdminAuthError('');
        setShowAdminLoginGate(false);
        setActiveTab('history');
        await fetchAdminComplaints();
      } else {
        setAdminAuthError(
          isAr ? 'تعذر بدء جلسة المدير.' : 'Failed to create admin session.'
        );
      }
    } catch {
      setAdminAuthError(
        isAr
          ? 'تعذر الاتصال بالخادم للتحقق من كلمة المرور.'
          : 'Could not reach server for authentication.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleFileSelected = async (file: File | null | undefined) => {
    if (!file) return;
    setImageError('');
    setIsProcessingImage(true);
    try {
      const { dataUrl, sizeLabel } = await compressImageFile(file);
      setImageDataUrl(dataUrl);
      setImageName(file.name || 'screenshot.jpg');
      setImageSizeLabel(sizeLabel);
    } catch (err: any) {
      if (err?.message === 'NOT_IMAGE') {
        setImageError(
          isAr
            ? 'يرجى اختيار ملف صورة صالح (PNG, JPG, WebP).'
            : 'Please select a valid image file (PNG, JPG, WebP).'
        );
      } else {
        setImageError(
          isAr
            ? 'تعذّرت قراءة الصورة المحددة. يرجى المحاولة بصورة أخرى.'
            : 'Could not read the selected image. Please try another file.'
        );
      }
    } finally {
      setIsProcessingImage(false);
    }
  };
  handleFileSelectedRef.current = handleFileSelected;

  const handleClearImage = () => {
    setImageDataUrl('');
    setImageName('');
    setImageSizeLabel('');
    setImageError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const resetFormForAnother = () => {
    setTitle('');
    setDescription('');
    handleClearImage();
    setSubmitError('');
    setSubmittedRecord(null);
  };

  const buildContextSummaryText = () => {
    const parts: string[] = [];
    if (context.labName) parts.push(context.labName);
    if (context.is3DModalOpen) {
      parts.push(isAr ? 'العارض ثلاثي الأبعاد 3D' : '3D Lab Viewer');
    }
    if (context.level >= 3 && context.roomName) parts.push(context.roomName);
    if (context.level === 4 && context.instrumentName) parts.push(context.instrumentName);
    if (parts.length === 0) {
      parts.push(isAr ? 'الشاشة الرئيسية' : 'Home Screen');
    }
    return parts.join(' · ');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || isSubmitting) return;

    setSubmitError('');
    setIsSubmitting(true);

    const payload = {
      category,
      title: title.trim(),
      description: description.trim(),
      imageDataUrl: imageDataUrl || undefined,
      imageName: imageName || undefined,
      context: includeContext ? context : { language: context.language },
    };

    try {
      const response = await secureFetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(
          errData?.error ||
            (isAr ? 'تعذر حفظ الشكوى على الخادم.' : 'Failed to save complaint on server.')
        );
      }

      const data = await response.json();
      const saved: ComplaintRecord = {
        ...data.complaint,
        imageDataUrl: data.complaint?.imageDataUrl || imageDataUrl || undefined,
      };

      if (isAdmin) {
        await fetchAdminComplaints();
      }
      setSubmittedRecord(saved);
    } catch (err: any) {
      setSubmitError(
        err?.message ||
          (isAr ? 'حدث خطأ أثناء إرسال الشكوى.' : 'Failed to submit complaint.')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStatus = async (
    id: string,
    nextStatus: ComplaintRecord['status']
  ) => {
    if (!isAdmin) return;

    setComplaintsHistory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );

    try {
      const res = await secureFetch(`/api/complaints/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.status === 401) {
        clearAdminSession();
      }
    } catch {
      // ignore transient error
    }
  };

  const handleDeleteComplaint = async (id: string) => {
    if (!isAdmin) return;

    setComplaintsHistory((prev) => prev.filter((item) => item.id !== id));
    try {
      const res = await secureFetch(`/api/complaints/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (res.status === 401) {
        clearAdminSession();
      }
    } catch {
      // ignore transient error
    }
  };

  const getCategoryLabel = (catId: string) => {
    const found = COMPLAINT_CATEGORIES.find((c) => c.id === catId);
    return found ? (isAr ? found.ar : found.en) : catId;
  };

  const filteredHistory =
    statusFilter === 'all'
      ? complaintsHistory
      : complaintsHistory.filter((item) => item.status === statusFilter);

  return (
    <>
      {/* 1. FLOATING COMPLAINT CIRCLE BUTTON */}
      {!hideFloatingButton && !isOpen && (
        <button
          type="button"
          onClick={() => {
            setSubmittedRecord(null);
            setShowAdminLoginGate(false);
            if (!isAdmin) {
              setActiveTab('new');
            }
            onOpen();
          }}
          aria-label={
            isAr
              ? 'تقديم شكوى أو إبلاغ عن مشكلة مع صورة'
              : 'Report an issue or send complaint'
          }
          title={
            isAr
              ? 'شكوى أو ملاحظة مع إرفاق صورة'
              : 'Report issue / attach screenshot'
          }
          className={`adaptive-hover-btn group fixed ${
            context.is3DModalOpen
              ? 'bottom-[max(14px,env(safe-area-inset-bottom))] end-3 min-[769px]:bottom-20 min-[769px]:start-5 min-[769px]:end-auto'
              : 'bottom-[max(14px,env(safe-area-inset-bottom))] end-3 min-[769px]:bottom-6 min-[769px]:end-6'
          } z-[55] w-11 h-11 sm:w-12 sm:h-12 min-[769px]:w-14 min-[769px]:h-14 rounded-full bg-amber-600/95 hover:bg-amber-500 dark:bg-amber-500/95 dark:hover:bg-amber-400 text-white dark:text-slate-950 border-2 border-white dark:border-[#090D16] shadow-lg flex items-center justify-center transition-transform duration-150 min-[769px]:hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 cursor-pointer`}
        >
          <MessageSquareWarning className="w-5 h-5 min-[769px]:w-6 min-[769px]:h-6 shrink-0" />

          {/* Count badge is strictly visible to authenticated Admin only */}
          {isAdmin && complaintsHistory.length > 0 && (
            <span className="absolute -top-1 -start-1 min-w-[20px] h-[20px] px-1 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-mono tabular-nums text-[10px] font-bold flex items-center justify-center border border-white dark:border-slate-900 shadow-sm">
              {complaintsHistory.length}
            </span>
          )}

          {/* Desktop Hover Tooltip */}
          <span className="pointer-events-none hidden sm:block absolute end-full me-3 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 shadow-lg border border-slate-700/60">
            {isAr ? 'إرسال شكوى مع صورة' : 'Report Issue'}
          </span>
        </button>
      )}

      {/* 2. COMPLAINT MODAL WITH SCREENSHOT UPLOAD */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-sm animate-fadeIn"
          dir={isAr ? 'rtl' : 'ltr'}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleCloseModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'نموذج الشكاوى والملاحظات' : 'Complaints & Issue Report'}
            className={`relative w-full sm:max-w-lg max-h-[92dvh] flex flex-col bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden box-border ${
              isDarkMode ? 'text-slate-100' : 'text-slate-900'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2.5 px-5 py-4 border-b border-[#E2E8F0] dark:border-[#1E293B] shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <MessageSquareWarning className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white truncate">
                      {isAr
                        ? 'رفع شكوى أو إبلاغ عن مشكلة'
                        : 'Submit Complaint / Issue Report'}
                    </h2>
                    {isAdmin && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-500/15 border border-teal-500/30 text-[10px] font-bold text-teal-700 dark:text-teal-300 shrink-0">
                        <ShieldCheck className="w-3 h-3" />
                        <span>{isAr ? 'المدير' : 'Admin'}</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {isAr
                      ? 'أرفق صورة توضيحية للمشكلة لمراجعتها ومعالجتها بدقة'
                      : 'Attach a screenshot to help clarify and resolve the issue'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {isAdmin ? (
                  <button
                    type="button"
                    onClick={clearAdminSession}
                    title={isAr ? 'قفل سجل المدير' : 'Lock Admin Log'}
                    aria-label={isAr ? 'قفل سجل المدير' : 'Lock Admin Log'}
                    className="h-9 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5 text-amber-500" />
                    <span className="hidden sm:inline">
                      {isAr ? 'قفل' : 'Lock'}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setShowAdminLoginGate((prev) => !prev);
                      setAdminAuthError('');
                    }}
                    title={
                      isAr
                        ? 'دخول المدير لعرض سجل الشكاوى'
                        : 'Admin Sign In to View Complaints Log'
                    }
                    aria-label={
                      isAr
                        ? 'دخول المدير لعرض سجل الشكاوى'
                        : 'Admin Sign In to View Complaints Log'
                    }
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition cursor-pointer ${
                      showAdminLoginGate
                        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/40'
                        : 'bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Segmented Switcher ONLY visible to authenticated Admin */}
            {isAdmin && !showAdminLoginGate && (
              <div className="px-5 pt-3 shrink-0">
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F4F7F9] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('new')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                      activeTab === 'new'
                        ? 'bg-white dark:bg-[#131B2E] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isAr ? 'تقديم شكوى جديدة' : 'New Report'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('history');
                      fetchAdminComplaints();
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center justify-center gap-1.5 ${
                      activeTab === 'history'
                        ? 'bg-white dark:bg-[#131B2E] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>{isAr ? 'سجل الشكاوى' : 'Complaints Log'}</span>
                    <span className="font-mono tabular-nums text-[11px] text-amber-600 dark:text-amber-400">
                      ({complaintsHistory.length})
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {showAdminLoginGate && !isAdmin ? (
                /* Inline Admin Gate to unlock Complaints Log */
                <form onSubmit={handleAdminLogin} className="py-2 space-y-4">
                  <div className="p-4 rounded-xl bg-[#F4F7F9] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {isAr
                            ? 'دخول المدير — سجل الشكاوى'
                            : 'Admin Access — Complaints Log'}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {isAr
                            ? 'سجل الشكاوى مخصص للمدير فقط. أدخل كلمة المرور للمتابعة.'
                            : 'The complaints log is restricted to Admin only.'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="complaint-admin-password"
                        className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200"
                      >
                        <KeyRound className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        <span>{isAr ? 'كلمة مرور المدير' : 'Admin Password'}</span>
                      </label>
                      <input
                        id="complaint-admin-password"
                        type="password"
                        value={adminPasswordInput}
                        onChange={(e) => setAdminPasswordInput(e.target.value)}
                        placeholder="••••••••"
                        autoFocus
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:border-teal-500"
                      />
                    </div>

                    {adminAuthError && (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{adminAuthError}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setShowAdminLoginGate(false);
                          setAdminPasswordInput('');
                          setAdminAuthError('');
                        }}
                        className="px-4 py-2 rounded-xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
                      >
                        {isAr ? 'رجوع' : 'Back'}
                      </button>
                      <button
                        type="submit"
                        disabled={!adminPasswordInput.trim() || isLoggingIn}
                        className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>
                          {isLoggingIn
                            ? isAr
                              ? 'جاري التحقق...'
                              : 'Verifying...'
                            : isAr
                            ? 'فتح سجل الشكاوى'
                            : 'Unlock Log'}
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              ) : !isAdmin || activeTab === 'new' ? (
                submittedRecord ? (
                  /* Success Screen */
                  <div className="py-4 space-y-4">
                    <div className="p-4 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                      <div className="space-y-1 min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {isAr
                            ? 'تم استلام شكواك بنجاح'
                            : 'Complaint Received Successfully'}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {isAr
                            ? 'تم إرسال تفاصيل المشكلة والصورة المرفقة لإدارة النظام لمراجعتها ومعالجتها.'
                            : 'Your issue description and attached image have been sent to the manager for review.'}
                        </p>
                        <div className="pt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span>{isAr ? 'رقم المتابعة:' : 'Ticket:'}</span>
                          <code className="font-mono tabular-nums font-bold text-teal-700 dark:text-teal-300">
                            {submittedRecord.ticketCode}
                          </code>
                        </div>
                      </div>
                    </div>

                    {submittedRecord.imageDataUrl && (
                      <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] overflow-hidden bg-[#F4F7F9] dark:bg-[#090D16] p-2">
                        <img
                          src={submittedRecord.imageDataUrl}
                          alt={submittedRecord.imageName || 'Attached screenshot'}
                          className="w-full max-h-48 object-contain rounded-lg"
                        />
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={resetFormForAnother}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs transition cursor-pointer"
                      >
                        {isAr ? 'تقديم شكوى أخرى' : 'Submit Another Report'}
                      </button>

                      {isAdmin ? (
                        <button
                          type="button"
                          onClick={() => setActiveTab('history')}
                          className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 font-bold text-xs transition cursor-pointer"
                        >
                          {isAr ? 'عرض سجل الشكاوى' : 'View Complaints Log'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleCloseModal}
                          className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 font-bold text-xs transition cursor-pointer"
                        >
                          {isAr ? 'إغلاق' : 'Close'}
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Complaint Form */
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Auto-captured spatial context */}
                    <div className="p-3 rounded-xl bg-[#F4F7F9] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                          <MapPin className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span>
                            {isAr ? 'موقع الصفحة الحالي:' : 'Current Page Context:'}
                          </span>
                        </div>
                        <label className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={includeContext}
                            onChange={(e) => setIncludeContext(e.target.checked)}
                            className="accent-teal-600 rounded"
                          />
                          <span>{isAr ? 'إرفاق تلقائي' : 'Auto-attach'}</span>
                        </label>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {buildContextSummaryText()}
                      </p>
                    </div>

                    {/* Category Selector */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                        {isAr ? 'تصنيف الشكوى' : 'Issue Category'}
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {COMPLAINT_CATEGORIES.map((cat) => {
                          const isSelected = category === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => setCategory(cat.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                                isSelected
                                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-700 dark:text-amber-300'
                                  : 'bg-white dark:bg-[#090D16] border-[#E2E8F0] dark:border-[#1E293B] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                              }`}
                            >
                              {isAr ? cat.ar : cat.en}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Short Title (Optional) */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="complaint-title-input"
                        className="block text-xs font-bold text-slate-700 dark:text-slate-200"
                      >
                        {isAr
                          ? 'عنوان مختصر (اختياري)'
                          : 'Short Subject (Optional)'}
                      </label>
                      <input
                        id="complaint-title-input"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        maxLength={140}
                        placeholder={
                          isAr
                            ? 'مثال: تداخل نص في الواجهة أو خطأ في توضع جهاز...'
                            : 'e.g., Text overlap on mobile or 3D placement issue...'
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#F4F7F9] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    {/* Description (Required) */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="complaint-desc-input"
                        className="block text-xs font-bold text-slate-700 dark:text-slate-200"
                      >
                        {isAr ? 'وصف المشكلة بالتفصيل *' : 'Problem Description *'}
                      </label>
                      <textarea
                        id="complaint-desc-input"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                        maxLength={4000}
                        required
                        placeholder={
                          isAr
                            ? 'اشرح المشكلة أو التعديل المطلوب بوضوح...'
                            : 'Describe the issue or expected behavior clearly...'
                        }
                        className="w-full p-3 rounded-xl bg-[#F4F7F9] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500 resize-y"
                      />
                    </div>

                    {/* Image Attachment Dropzone / Picker */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                          {isAr
                            ? 'إرفاق صورة توضيحية (لقطة شاشة أو صورة)'
                            : 'Attach Screenshot / Image'}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {isAr
                            ? 'اختياري · يدعم اللصق Ctrl+V'
                            : 'Optional · Paste supported'}
                        </span>
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileSelected(e.target.files?.[0])}
                        className="hidden"
                      />

                      {!imageDataUrl ? (
                        <div
                          onClick={() => fileInputRef.current?.click()}
                          onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                          }}
                          onDragLeave={() => setIsDragging(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setIsDragging(false);
                            handleFileSelected(e.dataTransfer.files?.[0]);
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              fileInputRef.current?.click();
                            }
                          }}
                          className={`p-4 rounded-xl border-2 border-dashed transition cursor-pointer flex flex-col items-center justify-center gap-2 text-center ${
                            isDragging
                              ? 'border-amber-500 bg-amber-500/10'
                              : 'border-slate-300 dark:border-slate-700 bg-[#F4F7F9] dark:bg-[#090D16] hover:border-amber-500/60'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                            {isProcessingImage ? (
                              <div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <ImagePlus className="w-5 h-5" />
                            )}
                          </div>
                          <div className="space-y-0.5">
                            <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                              {isProcessingImage
                                ? isAr
                                  ? 'جاري معالجة الصورة وضغطها...'
                                  : 'Processing image...'
                                : isAr
                                ? 'انقر لاختيار صورة أو اسحبها وأفلتها هنا'
                                : 'Click to choose an image or drag & drop here'}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {isAr
                                ? 'PNG, JPG, WebP — يتم ضغط الصور الكبيرة تلقائياً'
                                : 'PNG, JPG, WebP — large screenshots are compressed automatically'}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F4F7F9] dark:bg-[#090D16] p-2.5 space-y-2">
                          <div className="relative rounded-lg overflow-hidden bg-black/5 dark:bg-black/40">
                            <img
                              src={imageDataUrl}
                              alt={imageName || 'Complaint preview'}
                              onClick={() => setLightboxImageUrl(imageDataUrl)}
                              className="w-full max-h-52 object-contain cursor-zoom-in"
                            />
                            <button
                              type="button"
                              onClick={() => setLightboxImageUrl(imageDataUrl)}
                              aria-label={isAr ? 'تكبير الصورة' : 'Zoom image'}
                              className="absolute bottom-2 end-2 p-1.5 rounded-lg bg-slate-900/75 hover:bg-slate-900 text-white transition cursor-pointer"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-2 text-xs px-1">
                            <div className="min-w-0 flex items-center gap-2 text-slate-600 dark:text-slate-300">
                              <span className="truncate font-medium">{imageName}</span>
                              {imageSizeLabel && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono tabular-nums text-[11px] text-slate-400 shrink-0">
                                    {imageSizeLabel}
                                  </span>
                                </>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 flex items-center gap-1 transition cursor-pointer"
                              >
                                <Upload className="w-3 h-3" />
                                <span>{isAr ? 'تغيير' : 'Replace'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={handleClearImage}
                                aria-label={isAr ? 'حذف الصورة' : 'Remove image'}
                                className="px-2 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>{isAr ? 'إزالة' : 'Remove'}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {imageError && (
                        <div className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{imageError}</span>
                        </div>
                      )}
                    </div>

                    {submitError && (
                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-2 text-xs text-rose-600 dark:text-rose-400 font-semibold">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* Submit Footer */}
                    <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                      <button
                        type="button"
                        onClick={handleCloseModal}
                        className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 text-xs font-bold transition cursor-pointer"
                      >
                        {isAr ? 'إلغاء' : 'Cancel'}
                      </button>
                      <button
                        type="submit"
                        disabled={!description.trim() || isSubmitting || isProcessingImage}
                        className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 dark:bg-amber-500 dark:hover:bg-amber-400 disabled:opacity-50 text-white dark:text-slate-950 font-bold text-xs flex items-center gap-2 shadow-sm transition cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>
                          {isSubmitting
                            ? isAr
                              ? 'جاري الإرسال...'
                              : 'Sending...'
                            : isAr
                            ? 'إرسال الشكوى'
                            : 'Submit Report'}
                        </span>
                      </button>
                    </div>
                  </form>
                )
              ) : (
                /* Tab 2 (ADMIN ONLY): Submitted Complaints History */
                <div className="space-y-3">
                  {/* Admin Filter & Refresh Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(
                        [
                          { id: 'all', ar: 'الكل', en: 'All' },
                          { id: 'received', ar: 'تم الاستلام', en: 'Received' },
                          { id: 'in_review', ar: 'قيد المراجعة', en: 'In Review' },
                          { id: 'resolved', ar: 'تمت المعالجة', en: 'Resolved' },
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setStatusFilter(f.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer border ${
                            statusFilter === f.id
                              ? 'bg-teal-600 border-teal-600 text-white'
                              : 'bg-[#F4F7F9] dark:bg-[#090D16] border-[#E2E8F0] dark:border-[#1E293B] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          {isAr ? f.ar : f.en}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => fetchAdminComplaints()}
                      disabled={isLoadingHistory}
                      aria-label={isAr ? 'تحديث السجل' : 'Refresh log'}
                      className="p-1.5 rounded-lg bg-[#F4F7F9] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] text-slate-500 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${isLoadingHistory ? 'animate-spin' : ''}`}
                      />
                    </button>
                  </div>

                  {filteredHistory.length === 0 ? (
                    <div className="py-10 text-center space-y-2">
                      <FileText className="w-8 h-8 text-slate-400 mx-auto" />
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                        {isAr
                          ? 'لا توجد شكاوى مطابقة حالياً'
                          : 'No matching reports'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {isAr
                          ? 'أي شكوى أو لقطة شاشة يرسلها المستخدمون ستظهر هنا للمدير.'
                          : 'Submitted user reports and screenshots appear here for Admin review.'}
                      </p>
                    </div>
                  ) : (
                    filteredHistory.map((item) => {
                      const statusMeta = STATUS_META[item.status] || STATUS_META.received;
                      return (
                        <div
                          key={item.id}
                          className="p-3.5 rounded-xl bg-[#F4F7F9] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                                <code className="font-mono tabular-nums font-bold text-amber-600 dark:text-amber-400">
                                  {item.ticketCode}
                                </code>
                                <span aria-hidden="true">·</span>
                                <span>{getCategoryLabel(item.category)}</span>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                                  <Clock className="w-3 h-3" />
                                  {new Date(item.createdAt).toLocaleDateString(
                                    isAr ? 'ar-SA' : 'en-US',
                                    {
                                      month: 'short',
                                      day: 'numeric',
                                      hour: '2-digit',
                                      minute: '2-digit',
                                    }
                                  )}
                                </span>
                              </div>
                              {item.title && (
                                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                                  {item.title}
                                </h4>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <select
                                value={item.status}
                                onChange={(e) =>
                                  handleUpdateStatus(
                                    item.id,
                                    e.target.value as ComplaintRecord['status']
                                  )
                                }
                                aria-label={isAr ? 'حالة الشكوى' : 'Complaint status'}
                                className={`px-2 py-1 rounded-lg text-[11px] font-bold border cursor-pointer focus:outline-none ${statusMeta.badgeClass}`}
                              >
                                <option value="received">
                                  {isAr ? 'تم الاستلام' : 'Received'}
                                </option>
                                <option value="in_review">
                                  {isAr ? 'قيد المراجعة' : 'In Review'}
                                </option>
                                <option value="resolved">
                                  {isAr ? 'تمت المعالجة' : 'Resolved'}
                                </option>
                              </select>

                              <button
                                type="button"
                                onClick={() => handleDeleteComplaint(item.id)}
                                aria-label={isAr ? 'حذف من السجل' : 'Delete report'}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                            {item.description}
                          </p>

                          {(item.context?.labName ||
                            item.context?.roomName ||
                            item.context?.instrumentName) && (
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {[
                                item.context.labName,
                                item.context.roomName,
                                item.context.instrumentName,
                              ]
                                .filter(Boolean)
                                .join(' · ')}
                            </p>
                          )}

                          {(item.imageUrl || item.imageDataUrl) && (
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxImageUrl(item.imageUrl || item.imageDataUrl || null)
                              }
                              className="group relative block w-full rounded-lg overflow-hidden border border-[#E2E8F0] dark:border-[#1E293B] bg-black/5 dark:bg-black/30 cursor-zoom-in"
                            >
                              <img
                                src={item.imageUrl || item.imageDataUrl}
                                alt={item.imageName || 'Complaint attachment'}
                                className="w-full max-h-40 object-contain"
                              />
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. FULL-SCREEN IMAGE LIGHTBOX PREVIEW */}
      {lightboxImageUrl && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setLightboxImageUrl(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImageUrl(null)}
            aria-label={isAr ? 'إغلاق المعاينة' : 'Close preview'}
            className="absolute top-4 end-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImageUrl}
            alt={isAr ? 'معاينة الصورة المرفقة' : 'Attached image preview'}
            className="max-w-full max-h-[88dvh] rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};
