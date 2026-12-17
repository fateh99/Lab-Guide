import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  Unlock,
  Save,
  Plus,
  Trash2,
  Sparkles,
  RefreshCw,
  Search,
  CheckCircle2,
  AlertCircle,
  FileText,
  Sliders,
  Layers,
  Wrench,
  Download,
  Upload,
  ArrowRight,
  ArrowLeft,
  Activity,
  Cpu,
  Eye,
  KeyRound,
  ExternalLink,
  Cog,
  Zap,
} from 'lucide-react';
import {
  Instrument,
  Component,
  InformationSection,
  CategoryTheme,
  ComponentRoleType,
} from '../types/models';
import {
  instrumentRepository,
  setAdminAuthenticated,
} from '../repositories/instrumentRepository';
import { secureFetch, setCachedCsrfToken } from '../utils/secureApi';
import { detectMechanicalMovingParts } from '../utils/mechanicalLogicEngine';

interface AdminPanelProps {
  currentInstrument: Instrument;
  allInstruments: Instrument[];
  theme: CategoryTheme;
  isArabic: boolean;
  initialSelectedCompId?: string;
  onClose: () => void;
  onRefreshData: () => Promise<void>;
  onSelectInstrument: (instId: string) => void;
}

const VISUAL_KEYS: Array<Component['visualKey']> = [
  'pump_module',
  'pump_head',
  'plunger',
  'pump_seal',
  'column',
  'detector',
  'flow_cell',
  'autosampler',
  'degasser',
  'column_oven',
  'mixer',
  'mobile_phase',
  'waste_system',
  'workstation',
];

export const AdminPanel: React.FC<AdminPanelProps> = ({
  currentInstrument,
  allInstruments,
  theme,
  isArabic,
  initialSelectedCompId,
  onClose,
  onRefreshData,
  onSelectInstrument,
}) => {
  // Authentication State (always verified with server HttpOnly cookie session)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  useEffect(() => {
    let mounted = true;
    fetch('/api/admin/session', { credentials: 'same-origin' })
      .then((r) => (r.ok ? r.json() : { authenticated: false }))
      .then((data) => {
        if (!mounted) return;
        const ok = Boolean(data?.authenticated);
        setIsAuthenticated(ok);
        setAdminAuthenticated(ok);
      })
      .catch(() => {
        if (mounted) {
          setIsAuthenticated(false);
          setAdminAuthenticated(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Active Tab
  const [activeTab, setActiveTab] = useState<
    'instrument' | 'components' | 'ai_creator' | 'quick_texts' | 'backup'
  >('components');

  // Selected Component for Editing (prefer initialSelectedCompId if provided)
  const initialComp = (initialSelectedCompId
    ? currentInstrument.components.find((c) => c.id === initialSelectedCompId)
    : null) || currentInstrument.components[0];

  const [selectedCompId, setSelectedCompId] = useState<string>(
    initialComp?.id || currentInstrument.components[0]?.id || ''
  );
  const [editingComponent, setEditingComponent] = useState<Component | null>(
    initialComp ? JSON.parse(JSON.stringify(initialComp)) : null
  );

  // Selected Instrument for Editing
  const [editingInstrument, setEditingInstrument] = useState<Instrument>(
    JSON.parse(JSON.stringify(currentInstrument))
  );

  // AI Generation State
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [aiScope, setAiScope] = useState<'component' | 'instrument'>('component');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string>('');
  const [aiPreviewData, setAiPreviewData] = useState<any>(null);

  // Quick Text Search State
  const [textSearchQuery, setTextSearchQuery] = useState<string>('');

  // Feedback Notifications
  const [toastMessage, setToastMessage] = useState<{
    text: string;
    type: 'success' | 'error';
  } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Sync state when component selection changes
  const handleSelectComponentToEdit = (compId: string) => {
    setSelectedCompId(compId);
    const comp = currentInstrument.components.find((c) => c.id === compId);
    if (comp) {
      setEditingComponent(JSON.parse(JSON.stringify(comp)));
    }
  };

  // Login Handler (strict server-side verification — zero client fallback passwords)
  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = passwordInput.trim();
    if (!trimmed) return;
    try {
      const res = await secureFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: trimmed }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        if (typeof data.csrfToken === 'string') {
          setCachedCsrfToken(data.csrfToken);
        }
        setAdminAuthenticated(true);
        setIsAuthenticated(true);
        setPasswordInput('');
        setAuthError('');
        showToast(isArabic ? 'تم تسجيل دخول الأدمن بنجاح' : 'Admin authenticated successfully');
        return;
      }
      if (res.status === 503) {
        setAuthError(
          isArabic
            ? 'تسجيل دخول الأدمن معطل لعدم ضبط متغير البيئة ADMIN_PASSWORD_HASH أو ADMIN_PASSWORD على الخادم.'
            : 'Admin login is disabled because ADMIN_PASSWORD_HASH or ADMIN_PASSWORD is not configured on the server.'
        );
        return;
      }
      if (res.status === 429) {
        setAuthError(
          isArabic
            ? 'تم تجاوز الحد المسموح لمحاولات الدخول. يرجى الانتظار 15 دقيقة والمحاولة لاحقاً.'
            : 'Too many failed login attempts. Please wait 15 minutes and try again.'
        );
        return;
      }
      setAuthError(isArabic ? 'كلمة المرور غير صحيحة.' : 'Incorrect password.');
    } catch {
      setAuthError(
        isArabic
          ? 'تعذر الاتصال بالخادم للتحقق من الجلسة.'
          : 'Unable to reach server for authentication.'
      );
    }
  };

  const handleLogout = async () => {
    try {
      const res = await secureFetch('/api/admin/logout', { method: 'POST' });
      const data = await res.json().catch(() => null);
      if (typeof data?.csrfToken === 'string') {
        setCachedCsrfToken(data.csrfToken);
      }
    } catch {
      // Clear client state even if network fails
    }
    setAdminAuthenticated(false);
    setIsAuthenticated(false);
    setPasswordInput('');
    showToast(isArabic ? 'تم تسجيل الخروج وإلغاء الجلسة' : 'Admin session revoked & locked');
  };

  // ==========================================
  // SAVE INSTRUMENT
  // ==========================================
  const handleSaveInstrument = async () => {
    try {
      await instrumentRepository.saveInstrument(editingInstrument);
      await onRefreshData();
      showToast(
        isArabic ? 'تم حفظ بيانات الجهاز وتحديثها بنجاح' : 'Instrument saved successfully'
      );
    } catch (err: any) {
      showToast(err?.message || 'Failed to save instrument', 'error');
    }
  };

  // ==========================================
  // SAVE COMPONENT
  // ==========================================
  const handleSaveComponent = async () => {
    if (!editingComponent) return;
    try {
      await instrumentRepository.saveComponent(currentInstrument.id, editingComponent);
      await onRefreshData();
      showToast(
        isArabic ? 'تم حفظ وتحديث المكون بنجاح' : 'Component updated successfully'
      );
    } catch (err: any) {
      showToast(err?.message || 'Failed to save component', 'error');
    }
  };

  // ==========================================
  // DELETE COMPONENT
  // ==========================================
  const handleDeleteComponent = async (compId: string) => {
    const confirmMsg = isArabic
      ? 'هل أنت متأكد من حذف هذا المكون من الجهاز؟'
      : 'Are you sure you want to delete this component?';
    if (!window.confirm(confirmMsg)) return;

    try {
      await instrumentRepository.deleteComponent(currentInstrument.id, compId);
      await onRefreshData();
      const remaining = currentInstrument.components.filter((c) => c.id !== compId);
      if (remaining.length > 0) {
        setSelectedCompId(remaining[0].id);
        setEditingComponent(JSON.parse(JSON.stringify(remaining[0])));
      } else {
        setEditingComponent(null);
      }
      showToast(isArabic ? 'تم حذف المكون بنجاح' : 'Component deleted');
    } catch (err: any) {
      showToast(err?.message || 'Failed to delete component', 'error');
    }
  };

  // ==========================================
  // AI GENERATION HANDLER
  // ==========================================
  const handleGenerateWithAI = async () => {
    if (!aiPrompt.trim()) {
      setAiError(isArabic ? 'يرجى كتابة ما تود توليده أو إضافته' : 'Please specify what you want to generate');
      return;
    }

    setIsAiLoading(true);
    setAiError('');
    setAiPreviewData(null);

    try {
      const endpoint =
        aiScope === 'component'
          ? '/api/ai/generate-component'
          : '/api/ai/generate-instrument';

      const response = await secureFetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: aiPrompt,
          instrumentName: currentInstrument.nameEn,
          language: isArabic ? 'ar' : 'en',
        }),
      });

      if (response.status === 401) {
        setAdminAuthenticated(false);
        setIsAuthenticated(false);
        throw new Error(
          isArabic
            ? 'انتهت جلسة الأدمن، يرجى تسجيل الدخول مجدداً.'
            : 'Admin session expired. Please sign in again.'
        );
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server responded with ${response.status}`);
      }

      const data = await response.json();
      setAiPreviewData(data);
      showToast(
        isArabic
          ? 'تم توليد البيانات العلمية بنجاح بواسطة الذكاء الاصطناعي!'
          : 'Scientific data generated successfully with AI!'
      );
    } catch (err: any) {
      console.error('AI generation error:', err);
      setAiError(
        err?.message ||
          (isArabic
            ? 'تعذر الاتصال بخدمة الذكاء الاصطناعي، يرجى التحقق من الخادم'
            : 'Failed to generate with AI. Check server connection.')
      );
    } finally {
      setIsAiLoading(false);
    }
  };

  // Apply AI Generated Data
  const handleApplyAiData = async () => {
    if (!aiPreviewData) return;

    try {
      if (aiScope === 'component') {
        const newComp: Component = {
          ...aiPreviewData,
          id: aiPreviewData.id || `comp_${Date.now()}`,
          roleType: aiPreviewData.roleType || 'core',
          visualKey: aiPreviewData.visualKey || 'detector',
        };
        await instrumentRepository.addComponent(currentInstrument.id, newComp);
        await onRefreshData();
        setSelectedCompId(newComp.id);
        setEditingComponent(newComp);
        setActiveTab('components');
        setAiPreviewData(null);
        setAiPrompt('');
        showToast(
          isArabic
            ? `تمت إضافة المكون "${newComp.nameAr}" إلى الجهاز بنجاح!`
            : `Component "${newComp.nameEn}" added to instrument!`
        );
      } else {
        const newInst: Instrument = {
          ...aiPreviewData,
          id: aiPreviewData.id || `inst_${Date.now()}`,
        };
        await instrumentRepository.saveInstrument(newInst);
        await onRefreshData();
        onSelectInstrument(newInst.id);
        setEditingInstrument(newInst);
        setActiveTab('instrument');
        setAiPreviewData(null);
        setAiPrompt('');
        showToast(
          isArabic
            ? `تم حفظ الجهاز الجديد "${newInst.nameAr}" بنجاح!`
            : `New instrument "${newInst.nameEn}" saved!`
        );
      }
    } catch (err: any) {
      showToast(err?.message || 'Failed to save generated data', 'error');
    }
  };

  // ==========================================
  // RESET TO DEFAULTS
  // ==========================================
  const handleResetToDefaults = async () => {
    const confirmMsg = isArabic
      ? 'تحذير: هل أنت متأكد من استعادة بيانات الموقع الأصلية؟ ستفقد أي تعديلات قمت بها.'
      : 'Warning: Reset all data to factory defaults? Any custom modifications will be lost.';
    if (!window.confirm(confirmMsg)) return;

    try {
      await instrumentRepository.resetToDefaults();
      await onRefreshData();
      showToast(
        isArabic ? 'تمت استعادة البيانات الافتراضية بنجاح' : 'Reset to default data completed'
      );
    } catch (err: any) {
      showToast(err?.message || 'Reset failed', 'error');
    }
  };

  // Export JSON
  const handleExportJSON = () => {
    const dataStr = instrumentRepository.exportData();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `qc_lab_guide_backup_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(isArabic ? 'تم تصدير ملف النسخة الاحتياطية' : 'Backup JSON exported');
  };

  // Import JSON (validated extension + max size 10 MB)
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.json')) {
      showToast(
        isArabic ? 'يرجى اختيار ملف بامتداد .json فقط' : 'Only .json files are allowed',
        'error'
      );
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast(
        isArabic ? 'حجم الملف يتجاوز الحد المسموح (10 ميجابايت)' : 'File exceeds 10 MB limit',
        'error'
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const text = event.target?.result as string;
        const ok = await instrumentRepository.importData(text);
        if (ok) {
          await onRefreshData();
          showToast(isArabic ? 'تم استيراد البيانات بنجاح!' : 'Data imported successfully!');
        } else {
          showToast(isArabic ? 'ملف البيانات غير صالح' : 'Invalid JSON file format', 'error');
        }
      } catch (err: any) {
        showToast(err?.message || 'Import error', 'error');
      }
    };
    reader.readAsText(file);
  };

  // ==========================================
  // AUTHENTICATION GATE
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div
        className="fixed inset-0 z-50 bg-[#0F172A]/80 backdrop-blur-md flex items-center justify-center p-4"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="bg-white dark:bg-[#0F172A] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="bg-gradient-to-r from-[#1E293B] to-[#0F172A] p-6 text-white text-center relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-sm px-2 py-1 rounded-lg border border-slate-700 hover:border-slate-500 transition"
            >
              ✕
            </button>
            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] flex items-center justify-center shadow-lg shadow-sky-500/30 text-white">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-extrabold tracking-tight">
              {isArabic ? 'لوحة تحكم وإدارة الموقع' : 'Admin Management Gateway'}
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              {isArabic
                ? 'خاصة بالأدمن فقط للتحكم بالأجهزة والمكونات والنصوص والمساعد الذكي'
                : 'Restricted to Admin for full control over instruments, components & texts'}
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-[#0284C7]" />
                <span>{isArabic ? 'كلمة مرور الأدمن' : 'Admin Password'}</span>
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder={isArabic ? '••••••••' : '••••••••'}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:bg-white dark:focus:bg-slate-900 transition"
                autoFocus
              />
              {authError && (
                <p className="text-xs font-medium text-rose-600 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{authError}</span>
                </p>
              )}
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 bg-gradient-to-r from-[#0284C7] to-[#0369A1] hover:from-[#0369A1] hover:to-[#075985] text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Unlock className="w-4 h-4" />
                <span>{isArabic ? 'تسجيل الدخول كأدمن' : 'Enter Admin Panel'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-4 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl transition cursor-pointer"
              >
                {isArabic ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================
  // MAIN ADMIN DASHBOARD
  // ==========================================
  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B132B]/75 backdrop-blur-md flex flex-col justify-end sm:justify-center items-center sm:p-4 overflow-hidden"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={`fixed top-4 left-1/2 -translate-x-1/2 z-60 px-4 py-2.5 rounded-xl shadow-xl border flex items-center gap-2.5 text-xs font-bold transition animate-in slide-in-from-top-4 ${
            toastMessage.type === 'success'
              ? 'bg-emerald-950 border-emerald-500 text-emerald-200'
              : 'bg-rose-950 border-rose-500 text-rose-200'
          }`}
        >
          {toastMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          )}
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Main Admin Window */}
      <div className="bg-white dark:bg-[#0B1320] w-full sm:max-w-6xl h-[95vh] sm:h-[90vh] rounded-t-2xl sm:rounded-2xl shadow-2xl border border-slate-300 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Top Admin Header Bar */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] px-4 sm:px-6 py-3.5 text-white flex items-center justify-between gap-3 border-b border-slate-700 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] flex items-center justify-center text-white shadow-md font-black text-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-extrabold tracking-tight">
                  {isArabic ? 'لوحة تحكم الأدمن الشاملة' : 'Admin Master Management'}
                </h2>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono px-2 py-0.5 rounded-full font-bold">
                  {isArabic ? 'جلسة نشطة' : 'ADMIN ACTIVE'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                {isArabic
                  ? 'تحكم كامل بالأجهزة، المكونات، دوائر المعلومات، الإضافة بالذكاء الاصطناعي، وتعديل كافة النصوص'
                  : 'Manage instruments, components, hotspots, AI generation & text content'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Lock / Logout */}
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-bold border border-slate-600 transition flex items-center gap-1.5 cursor-pointer"
              title={isArabic ? 'قفل لوحة الإدارة' : 'Lock Admin Panel'}
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">{isArabic ? 'قفل' : 'Lock'}</span>
            </button>

            {/* Close Modal */}
            <button
              onClick={onClose}
              className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-bold shadow-sm transition flex items-center gap-1.5 cursor-pointer"
            >
              <span>{isArabic ? 'إغلاق وعودة للموقع' : 'Close & View App'}</span>
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="bg-slate-100 dark:bg-[#0D1929] px-4 sm:px-6 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0">
          <button
            onClick={() => setActiveTab('components')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition cursor-pointer ${
              activeTab === 'components'
                ? 'bg-white dark:bg-[#1E293B] text-sky-800 dark:text-sky-300 shadow-xs border border-slate-300 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>{isArabic ? 'تعديل المكونات والقطع' : 'Components & Modules'}</span>
            <span className="bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-[10px] px-1.5 py-0.2 rounded-full font-mono">
              {currentInstrument.components.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('ai_creator')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition cursor-pointer ${
              activeTab === 'ai_creator'
                ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-xs'
                : 'text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            <span>{isArabic ? '✨ استديو الإضافة الذكي (AI Studio)' : '✨ AI Creation Studio'}</span>
          </button>

          <button
            onClick={() => setActiveTab('instrument')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition cursor-pointer ${
              activeTab === 'instrument'
                ? 'bg-white text-sky-800 shadow-xs border border-slate-300'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Cpu className="w-4 h-4 text-slate-600" />
            <span>{isArabic ? 'بيانات الجهاز التحليلي' : 'Instrument Details'}</span>
          </button>

          <button
            onClick={() => setActiveTab('quick_texts')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition cursor-pointer ${
              activeTab === 'quick_texts'
                ? 'bg-white text-sky-800 shadow-xs border border-slate-300'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <FileText className="w-4 h-4 text-slate-600" />
            <span>{isArabic ? 'محرر النصوص الشامل' : 'Global Text Search & Edit'}</span>
          </button>

          <button
            onClick={() => setActiveTab('backup')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition cursor-pointer ${
              activeTab === 'backup'
                ? 'bg-white text-sky-800 shadow-xs border border-slate-300'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Download className="w-4 h-4 text-slate-600" />
            <span>{isArabic ? 'النسخ الاحتياطي والاستعادة' : 'Backup & Reset'}</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#F8FAFC]">
          {/* ========================================================= */}
          {/* TAB 1: COMPONENTS & MODULES EDITOR                        */}
          {/* ========================================================= */}
          {activeTab === 'components' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Components List Sidebar */}
              <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-3 shadow-xs flex flex-col h-[650px]">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 gap-2">
                  <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-sky-600" />
                    <span>{isArabic ? 'قائمة المكونات الحالية' : 'Instrument Components'}</span>
                  </h3>
                  <button
                    onClick={() => setActiveTab('ai_creator')}
                    className="text-[11px] font-bold text-sky-600 hover:text-sky-700 bg-sky-50 px-2 py-1 rounded-md border border-sky-200 flex items-center gap-1 transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isArabic ? 'إضافة جديد' : 'Add New'}</span>
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-slate-100 mt-2 space-y-1">
                  {currentInstrument.components.map((comp) => {
                    const isSelected = comp.id === selectedCompId;
                    return (
                      <div
                        key={comp.id}
                        onClick={() => handleSelectComponentToEdit(comp.id)}
                        className={`p-2.5 rounded-lg text-xs cursor-pointer transition flex items-center justify-between gap-2 ${
                          isSelected
                            ? 'bg-sky-50 border border-sky-300 text-sky-900 font-bold'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="truncate">
                          <div className="font-bold truncate">
                            {isArabic ? comp.nameAr : comp.nameEn}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono truncate">
                            {comp.visualKey} · {comp.roleType}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteComponent(comp.id);
                            }}
                            className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition"
                            title={isArabic ? 'حذف هذا المكون' : 'Delete Component'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Component Detailed Editor */}
              <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col">
                {editingComponent ? (
                  <div className="space-y-5">
                    {/* Header Action Bar */}
                    <div className="flex flex-wrap items-center justify-between pb-3 border-b border-slate-200 gap-3">
                      <div>
                        <span className="text-[10px] font-mono text-sky-700 font-bold bg-sky-100 px-2 py-0.5 rounded">
                          ID: {editingComponent.id}
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-1">
                          {isArabic ? editingComponent.nameAr : editingComponent.nameEn}
                        </h3>
                      </div>

                      <button
                        onClick={handleSaveComponent}
                        className="py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <Save className="w-4 h-4" />
                        <span>{isArabic ? 'حفظ التعديلات على المكون' : 'Save Component Changes'}</span>
                      </button>
                    </div>

                    {/* Basic Meta Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isArabic ? 'الاسم بالإنجليزية (Name En)' : 'English Name'}
                        </label>
                        <input
                          type="text"
                          value={editingComponent.nameEn}
                          onChange={(e) =>
                            setEditingComponent({ ...editingComponent, nameEn: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isArabic ? 'الاسم بالعربية (Name Ar)' : 'Arabic Name'}
                        </label>
                        <input
                          type="text"
                          value={editingComponent.nameAr}
                          onChange={(e) =>
                            setEditingComponent({ ...editingComponent, nameAr: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isArabic ? 'العنوان الفرعي بالإنجليزية' : 'Subtitle En'}
                        </label>
                        <input
                          type="text"
                          value={editingComponent.subtitleEn}
                          onChange={(e) =>
                            setEditingComponent({
                              ...editingComponent,
                              subtitleEn: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isArabic ? 'العنوان الفرعي بالعربية' : 'Subtitle Ar'}
                        </label>
                        <input
                          type="text"
                          value={editingComponent.subtitleAr}
                          onChange={(e) =>
                            setEditingComponent({
                              ...editingComponent,
                              subtitleAr: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isArabic ? 'المجسم والشكل الثلاثي (Visual Key)' : 'Visual 3D/2D Key'}
                        </label>
                        <select
                          value={editingComponent.visualKey}
                          onChange={(e) =>
                            setEditingComponent({
                              ...editingComponent,
                              visualKey: e.target.value as any,
                            })
                          }
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-medium cursor-pointer"
                        >
                          {VISUAL_KEYS.map((k) => (
                            <option key={k} value={k}>
                              {k}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isArabic ? 'نوع الدور (Role Type)' : 'Role Type'}
                        </label>
                        <select
                          value={editingComponent.roleType}
                          onChange={(e) =>
                            setEditingComponent({
                              ...editingComponent,
                              roleType: e.target.value as ComponentRoleType,
                            })
                          }
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-medium cursor-pointer"
                        >
                          <option value="core">Core Component (مكون أساسي إلزامي)</option>
                          <option value="optional_config">Optional Config (تكوين اختياري)</option>
                        </select>
                      </div>
                    </div>

                    {/* ADMIN SETTING: MECHANICAL ANIMATION CHECKBOX & FIRESTORE PROPERTY */}
                    {(() => {
                      // Probe intrinsic moving parts without admin suppression
                      const probeProfile = detectMechanicalMovingParts({
                        ...editingComponent,
                        disableMechanicalAnimation: false,
                        mechanicalAnimation: true,
                      });
                      const isPhysicallyMoving = probeProfile.hasMovingParts;

                      // Evaluate current checked state for 'Mechanical Animation'
                      // If mechanicalAnimation is explicitly true -> checked
                      // If mechanicalAnimation is explicitly false or disableMechanicalAnimation is true -> unchecked
                      // If neither is explicitly set -> defaults to whether logic engine detected moving parts
                      const isChecked =
                        editingComponent.mechanicalAnimation !== undefined
                          ? editingComponent.mechanicalAnimation === true && !editingComponent.disableMechanicalAnimation
                          : !editingComponent.disableMechanicalAnimation && isPhysicallyMoving;

                      return (
                        <div className="p-4 rounded-xl border border-sky-200 bg-linear-to-r from-sky-50/70 via-slate-50 to-sky-50/50 shadow-xs">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                                  isChecked
                                    ? 'bg-sky-600 border-sky-400 text-white shadow-sm'
                                    : 'bg-slate-200 border-slate-300 text-slate-500'
                                }`}
                              >
                                {isChecked ? (
                                  <Zap className="w-5 h-5 animate-pulse text-amber-300" />
                                ) : (
                                  <Cog className="w-5 h-5" />
                                )}
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center gap-2.5 flex-wrap">
                                  {/* EXPLICIT CHECKBOX FOR MECHANICAL ANIMATION */}
                                  <label
                                    htmlFor="mechanical-animation-checkbox"
                                    className="flex items-center gap-2 cursor-pointer select-none group"
                                  >
                                    <input
                                      id="mechanical-animation-checkbox"
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={(e) => {
                                        const newChecked = e.target.checked;
                                        setEditingComponent({
                                          ...editingComponent,
                                          mechanicalAnimation: newChecked,
                                          disableMechanicalAnimation: !newChecked,
                                        });
                                      }}
                                      className="w-4 h-4 rounded text-sky-600 border-slate-300 focus:ring-sky-500 cursor-pointer accent-sky-600 transition"
                                    />
                                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-sky-700 transition">
                                      {isArabic ? 'الحركة الميكانيكية (Mechanical Animation)' : 'Mechanical Animation'}
                                    </span>
                                  </label>

                                  {/* FIRESTORE PROPERTY BADGE */}
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-300">
                                    Firestore: <strong className={isChecked ? 'text-emerald-700' : 'text-slate-500'}>mechanicalAnimation={String(isChecked)}</strong>
                                  </span>

                                  {isChecked ? (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono flex items-center gap-1">
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                                      {isArabic ? 'طبقة 2.5D مفعلة' : '2.5D Layer Active'}
                                    </span>
                                  ) : (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-300 font-mono">
                                      {isArabic ? 'محاكاة معطلة' : 'Layer Deactivated'}
                                    </span>
                                  )}
                                </div>

                                <p className="text-[11px] text-slate-600 leading-relaxed">
                                  {isArabic
                                    ? 'يتم حفظ هذه الخاصية مباشرة في بنية مستند المكون ببيانات Firestore (mechanicalAnimation). يقرأ محرك الواجهة هذه القيمة ليحدد تلقائياً ما إذا كان سيحقن ويعرض طبقة المحاكاة الحركية 2.5D (المكابس والصمامات).'
                                    : 'Saved directly to the component in the Firestore data structure (mechanicalAnimation). The UI engine reads this property to determine whether to render the 2.5D CSS animation layer.'}
                                </p>
                              </div>
                            </div>

                            {/* QUICK BUTTON TOGGLE AS AN ALTERNATIVE CLICK */}
                            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0 self-end sm:self-center">
                              <button
                                type="button"
                                onClick={() => {
                                  const newChecked = !isChecked;
                                  setEditingComponent({
                                    ...editingComponent,
                                    mechanicalAnimation: newChecked,
                                    disableMechanicalAnimation: !newChecked,
                                  });
                                }}
                                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1.5 border cursor-pointer ${
                                  isChecked
                                    ? 'bg-sky-600 text-white border-sky-500 hover:bg-sky-700'
                                    : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
                                }`}
                              >
                                {isChecked ? <Zap className="w-3.5 h-3.5" /> : <Cog className="w-3.5 h-3.5" />}
                                <span>{isChecked ? (isArabic ? 'مفعل' : 'Enabled') : (isArabic ? 'معطل' : 'Disabled')}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Descriptions */}
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isArabic ? 'الوصف العلمي العام بالإنجليزية' : 'General Description (En)'}
                        </label>
                        <textarea
                          rows={3}
                          value={editingComponent.descriptionEn}
                          onChange={(e) =>
                            setEditingComponent({
                              ...editingComponent,
                              descriptionEn: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-sans leading-relaxed"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isArabic ? 'الوصف العلمي العام بالعربية' : 'General Description (Ar)'}
                        </label>
                        <textarea
                          rows={3}
                          value={editingComponent.descriptionAr}
                          onChange={(e) =>
                            setEditingComponent({
                              ...editingComponent,
                              descriptionAr: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-sans leading-relaxed"
                        />
                      </div>
                    </div>

                    {/* Information Sections Editor */}
                    <div className="pt-3 border-t border-slate-200">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                          <Sliders className="w-4 h-4 text-sky-600" />
                          <span>
                            {isArabic
                              ? 'دوائر وأقسام المعلومات التفاعلية (Information Sections)'
                              : 'Information Sections'}
                          </span>
                        </h4>
                        <span className="text-[11px] text-slate-500 font-mono">
                          {editingComponent.informationSections.length} Sections
                        </span>
                      </div>

                      <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                        {editingComponent.informationSections.map((sec, idx) => (
                          <div
                            key={sec.id || idx}
                            className="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-2.5"
                          >
                            <div className="flex items-center justify-between pb-1 border-b border-slate-200 text-xs font-bold text-slate-800">
                              <span className="font-mono text-sky-700">{sec.id}</span>
                              <span>{isArabic ? sec.labelAr : sec.labelEn}</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[10px] font-bold text-slate-600 mb-0.5">
                                  Title (Ar)
                                </label>
                                <input
                                  type="text"
                                  value={sec.titleAr || ''}
                                  onChange={(e) => {
                                    const updated = [...editingComponent.informationSections];
                                    updated[idx].titleAr = e.target.value;
                                    setEditingComponent({
                                      ...editingComponent,
                                      informationSections: updated,
                                    });
                                  }}
                                  className="w-full px-2 py-1 text-xs bg-white border border-slate-300 rounded text-slate-900"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-slate-600 mb-0.5">
                                  Title (En)
                                </label>
                                <input
                                  type="text"
                                  value={sec.titleEn || ''}
                                  onChange={(e) => {
                                    const updated = [...editingComponent.informationSections];
                                    updated[idx].titleEn = e.target.value;
                                    setEditingComponent({
                                      ...editingComponent,
                                      informationSections: updated,
                                    });
                                  }}
                                  className="w-full px-2 py-1 text-xs bg-white border border-slate-300 rounded text-slate-900"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] font-bold text-slate-600 mb-0.5">
                                Brief (Ar)
                              </label>
                              <input
                                type="text"
                                value={sec.briefAr || ''}
                                onChange={(e) => {
                                  const updated = [...editingComponent.informationSections];
                                  updated[idx].briefAr = e.target.value;
                                  setEditingComponent({
                                    ...editingComponent,
                                    informationSections: updated,
                                  });
                                }}
                                className="w-full px-2 py-1 text-xs bg-white border border-slate-300 rounded text-slate-900"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] font-bold text-slate-600 mb-0.5">
                                Full Explanation (Ar)
                              </label>
                              <textarea
                                rows={2}
                                value={sec.explanationAr || ''}
                                onChange={(e) => {
                                  const updated = [...editingComponent.informationSections];
                                  updated[idx].explanationAr = e.target.value;
                                  setEditingComponent({
                                    ...editingComponent,
                                    informationSections: updated,
                                  });
                                }}
                                className="w-full px-2 py-1 text-xs bg-white border border-slate-300 rounded text-slate-900"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400 text-xs">
                    {isArabic ? 'اختر مكوناً من القائمة الجانبية لتعديله' : 'Select a component from the list'}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 2: AI CREATION & ADD NEW STUDIO                       */}
          {/* ========================================================= */}
          {activeTab === 'ai_creator' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-gradient-to-r from-sky-900 via-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <Sparkles className="w-48 h-48 text-sky-400" />
                </div>
                <div className="relative z-10 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-bold mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Gemini 3.8 Flash Scientific Assistant</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                    {isArabic
                      ? 'إضافة أجهزة ومكونات جديدة بالذكاء الاصطناعي'
                      : 'AI-Powered Instrument & Component Creator'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    {isArabic
                      ? 'حدد ما تريد إضافته (مثلاً كاشف FLD، مقياس طيف، أو صمام تحكم جديد)، وسيقوم الذكاء الاصطناعي بتوليد المحتوى العلمي الكامل بدقة عالية باللغتين العربية والإنجليزية.'
                      : 'Specify what you want to add. Gemini will construct comprehensive, bilingual scientific data with sections, troubleshooting guides, and specifications.'}
                  </p>
                </div>
              </div>

              {/* Scope Selection */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-slate-700">
                    {isArabic ? 'نوع الإضافة:' : 'Creation Target:'}
                  </span>
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                    <input
                      type="radio"
                      name="aiScope"
                      checked={aiScope === 'component'}
                      onChange={() => setAiScope('component')}
                      className="text-sky-600 focus:ring-sky-500"
                    />
                    <span>{isArabic ? 'مكون / قطعة جديدة للجهاز الحالي' : 'New Component for current instrument'}</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                    <input
                      type="radio"
                      name="aiScope"
                      checked={aiScope === 'instrument'}
                      onChange={() => setAiScope('instrument')}
                      className="text-sky-600 focus:ring-sky-500"
                    />
                    <span>{isArabic ? 'جهاز تحليلي جديد بالكامل (New Instrument)' : 'Entire New Instrument'}</span>
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {aiScope === 'component'
                      ? isArabic
                        ? 'ما هو المكون أو القطعة التي تريد إضافتها؟'
                        : 'What component or module do you want to add?'
                      : isArabic
                      ? 'ما هو الجهاز المخبري الذي تريد إضافته؟'
                      : 'What laboratory instrument do you want to add?'}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      placeholder={
                        aiScope === 'component'
                          ? isArabic
                            ? 'مثال: كاشف ومضان Fluorescence Detector (FLD) أو صمام تبديل الأعمدة Column Switching Valve'
                            : 'e.g. Fluorescence Detector (FLD) or Autosampler Needle Wash Station'
                          : isArabic
                          ? 'مثال: جهاز كروماتوغرافيا الغاز GC-MS أو مطياف الأشعة المرئية UV-Vis'
                          : 'e.g. Gas Chromatography-Mass Spectrometry (GC-MS) or UV-Vis Spectrophotometer'
                      }
                      className="flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-sky-500 transition font-medium"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleGenerateWithAI();
                      }}
                    />
                    <button
                      onClick={handleGenerateWithAI}
                      disabled={isAiLoading || !aiPrompt.trim()}
                      className="px-5 py-3 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 disabled:opacity-50 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition flex items-center gap-2 shrink-0 cursor-pointer"
                    >
                      {isAiLoading ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>{isArabic ? 'جارِ التوليد بالذكاء الاصطناعي...' : 'Generating with AI...'}</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-amber-300" />
                          <span>{isArabic ? '✨ توليد البيانات العلمية' : '✨ Generate with AI'}</span>
                        </>
                      )}
                    </button>
                  </div>
                  {aiError && (
                    <p className="text-xs font-medium text-rose-600 mt-2 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{aiError}</span>
                    </p>
                  )}
                </div>

                {/* Quick Suggestion Chips */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-slate-500 font-bold">
                    {isArabic ? 'اقتراحات سريعة:' : 'Quick ideas:'}
                  </span>
                  {[
                    isArabic
                      ? 'كاشف الفلورة Fluorescence Detector (FLD)'
                      : 'Fluorescence Detector (FLD)',
                    isArabic
                      ? 'كاشف تشتت الضوء ELSD'
                      : 'Evaporative Light Scattering Detector (ELSD)',
                    isArabic
                      ? 'كاشف معامل الانكسار RID'
                      : 'Refractive Index Detector (RID)',
                    isArabic
                      ? 'جامع الكسور الآلي Fraction Collector'
                      : 'Fraction Collector Module',
                    isArabic
                      ? 'صمام تحويل وتبديل الأعمدة Column Switching Valve'
                      : 'Column Switching Valve',
                  ].map((chip) => (
                    <button
                      key={chip}
                      onClick={() => setAiPrompt(chip)}
                      className="text-[11px] font-medium bg-slate-100 hover:bg-sky-50 hover:text-sky-700 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200 transition"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Generated Preview & Confirmation */}
              {aiPreviewData && (
                <div className="bg-white rounded-xl border-2 border-sky-400 p-5 shadow-lg space-y-4 animate-in fade-in zoom-in-98 duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <h4 className="text-sm font-extrabold text-slate-900">
                        {isArabic ? 'معاينة البيانات العلمية المولدة بنجاح' : 'Generated Data Preview'}
                      </h4>
                    </div>
                    <button
                      onClick={handleApplyAiData}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isArabic ? 'حفظ وإضافة إلى الموقع فوراً' : 'Save & Insert into App'}</span>
                    </button>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <span className="font-bold text-slate-500 block">Name (Ar):</span>
                        <span className="font-extrabold text-slate-900 text-sm">{aiPreviewData.nameAr}</span>
                      </div>
                      <div>
                        <span className="font-bold text-slate-500 block">Name (En):</span>
                        <span className="font-extrabold text-slate-900 text-sm">{aiPreviewData.nameEn}</span>
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-slate-500 block">Description (Ar):</span>
                      <p className="text-slate-800 leading-relaxed mt-0.5">{aiPreviewData.descriptionAr}</p>
                    </div>

                    {aiPreviewData.informationSections && (
                      <div>
                        <span className="font-bold text-slate-500 block mb-1">
                          Generated Sections ({aiPreviewData.informationSections.length}):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {aiPreviewData.informationSections.map((s: any, idx: number) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 bg-white border border-slate-300 rounded text-[11px] font-bold text-slate-700"
                            >
                              {s.labelAr || s.labelEn}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 3: INSTRUMENT METADATA EDITOR                         */}
          {/* ========================================================= */}
          {activeTab === 'instrument' && (
            <div className="max-w-4xl mx-auto bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                    INSTRUMENT ID: {editingInstrument.id}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 mt-1">
                    {isArabic ? editingInstrument.nameAr : editingInstrument.nameEn}
                  </h3>
                </div>
                <button
                  onClick={handleSaveInstrument}
                  className="py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{isArabic ? 'حفظ بيانات الجهاز' : 'Save Instrument'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isArabic ? 'اسم الجهاز بالإنجليزية' : 'Instrument Name (En)'}
                  </label>
                  <input
                    type="text"
                    value={editingInstrument.nameEn}
                    onChange={(e) =>
                      setEditingInstrument({ ...editingInstrument, nameEn: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isArabic ? 'اسم الجهاز بالعربية' : 'Instrument Name (Ar)'}
                  </label>
                  <input
                    type="text"
                    value={editingInstrument.nameAr}
                    onChange={(e) =>
                      setEditingInstrument({ ...editingInstrument, nameAr: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isArabic ? 'التقنية التحليلية بالإنجليزية' : 'Analytical Technique (En)'}
                  </label>
                  <input
                    type="text"
                    value={editingInstrument.techniqueEn}
                    onChange={(e) =>
                      setEditingInstrument({ ...editingInstrument, techniqueEn: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isArabic ? 'التقنية التحليلية بالعربية' : 'Analytical Technique (Ar)'}
                  </label>
                  <input
                    type="text"
                    value={editingInstrument.techniqueAr}
                    onChange={(e) =>
                      setEditingInstrument({ ...editingInstrument, techniqueAr: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isArabic ? 'الوصف العلمي الشامل للجهاز بالعربية' : 'Comprehensive Description (Ar)'}
                </label>
                <textarea
                  rows={4}
                  value={editingInstrument.descriptionAr}
                  onChange={(e) =>
                    setEditingInstrument({ ...editingInstrument, descriptionAr: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 leading-relaxed font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isArabic ? 'الوصف العلمي الشامل للجهاز بالإنجليزية' : 'Comprehensive Description (En)'}
                </label>
                <textarea
                  rows={4}
                  value={editingInstrument.descriptionEn}
                  onChange={(e) =>
                    setEditingInstrument({ ...editingInstrument, descriptionEn: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-1 focus:ring-sky-500 leading-relaxed font-sans"
                />
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 4: GLOBAL SEARCH & QUICK TEXT EDITOR                  */}
          {/* ========================================================= */}
          {activeTab === 'quick_texts' && (
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Search className="w-4 h-4 text-sky-600" />
                  <span>
                    {isArabic
                      ? 'البحث السريع عن أي نص أو مصطلح لتعديله في الموقع'
                      : 'Search any text, term or explanation to edit'}
                  </span>
                </label>
                <input
                  type="text"
                  value={textSearchQuery}
                  onChange={(e) => setTextSearchQuery(e.target.value)}
                  placeholder={
                    isArabic
                      ? 'اكتب للبحث في كافة النصوص (مثال: مضخة، ضغط، HPLC، plunger، صيانة...)'
                      : 'Type to search all titles, descriptions and definitions...'
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-sky-500 font-medium"
                />
              </div>

              {/* Search Results / Components Text List */}
              <div className="space-y-3">
                {currentInstrument.components
                  .filter((c) => {
                    if (!textSearchQuery.trim()) return true;
                    const q = textSearchQuery.toLowerCase();
                    return (
                      c.nameAr.toLowerCase().includes(q) ||
                      c.nameEn.toLowerCase().includes(q) ||
                      c.descriptionAr.toLowerCase().includes(q) ||
                      c.descriptionEn.toLowerCase().includes(q) ||
                      c.informationSections.some(
                        (s) =>
                          s.titleAr?.toLowerCase().includes(q) ||
                          s.explanationAr?.toLowerCase().includes(q)
                      )
                    );
                  })
                  .map((comp) => (
                    <div
                      key={comp.id}
                      className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3"
                    >
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                        <div>
                          <span className="font-extrabold text-xs text-slate-900">
                            {isArabic ? comp.nameAr : comp.nameEn}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono ml-2">
                            ({comp.nameEn})
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedCompId(comp.id);
                            setEditingComponent(JSON.parse(JSON.stringify(comp)));
                            setActiveTab('components');
                          }}
                          className="text-[11px] font-bold text-sky-600 hover:text-sky-700 bg-sky-50 px-2 py-1 rounded border border-sky-200"
                        >
                          {isArabic ? 'فتح في محرر المكونات' : 'Open in Editor'}
                        </button>
                      </div>

                      <div className="text-xs text-slate-700 line-clamp-2 leading-relaxed">
                        {isArabic ? comp.descriptionAr : comp.descriptionEn}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 5: BACKUP, RESTORE & RESET                            */}
          {/* ========================================================= */}
          {activeTab === 'backup' && (
            <div className="max-w-2xl mx-auto bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  {isArabic ? 'النسخ الاحتياطي وحفظ البيانات' : 'Data Backup & Export'}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {isArabic
                    ? 'يمكنك تنزيل كامل محتوى وقاعدة بيانات الموقع في ملف JSON للرجوع إليها أو نقلها لأجهزة أخرى.'
                    : 'Download all encyclopedia content, customized instruments, and components as a JSON file.'}
                </p>
                <div className="mt-3">
                  <button
                    onClick={handleExportJSON}
                    className="py-2.5 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isArabic ? 'تصدير وتحميل ملف JSON للنسخة الاحتياطية' : 'Export & Download JSON'}</span>
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {isArabic ? 'استيراد نسخة احتياطية' : 'Restore from Backup'}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {isArabic
                    ? 'اختر ملف JSON محفوظ سابقاً لاستعادة جميع الأجهزة والمكونات والتعديلات.'
                    : 'Upload a previously saved JSON file to restore all instruments and components.'}
                </p>
                <div className="mt-3">
                  <label className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl shadow-sm transition inline-flex items-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>{isArabic ? 'اختيار ملف JSON للاستيراد' : 'Select JSON to Import'}</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportJSON}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <h3 className="text-sm font-extrabold text-rose-700">
                  {isArabic ? 'استعادة ضبط المصنع الأصلي' : 'Factory Reset'}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {isArabic
                    ? 'إعادة تعيين كافة الأجهزة والمكونات والنصوص إلى البيانات العلمية الافتراضية الأصلية للموقع.'
                    : 'Reset all instruments, components and texts back to factory defaults.'}
                </p>
                <div className="mt-3">
                  <button
                    onClick={handleResetToDefaults}
                    className="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>{isArabic ? 'استعادة البيانات الافتراضية الأصلية' : 'Reset to Default Data'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
