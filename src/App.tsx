import React, { useState, useEffect, useRef, useMemo, useCallback, Suspense, lazy } from 'react';
import { Instrument, CategoryTheme } from './types/models';
import { LaboratoryRoom, Laboratory } from './types/laboratoryModels';

// Critical-path shell components only (Level 0 renders immediately with zero heavy data)
import { SpatialBreadcrumbs, BreadcrumbStep } from './components/SpatialBreadcrumbs';
import { LandingView } from './components/LandingView';
import { ViewSkeleton } from './components/SuspenseFallback';
import { OfflineIndicator } from './components/OfflineIndicator';
import { TourInviteToast } from './components/TourInviteToast';
import { useLenisSmoothScroll } from './hooks/useMotionPrimitives';
import {
  isLabAudioEnabled,
  playLabClickTone,
  playLabStepTone,
  setLabAudioEnabled,
} from './utils/labAudio';
import { safeLocalStorage, safeScheduleIdle, isIOSWebKit } from './utils/safeStorage';
import type { IndustryFilterId } from './utils/industryRoomAdaptation';

// Lazy-loaded spatial views & modals (zero startup parse/download cost on Level 0)
const MacroHubView = lazy(() =>
  import('./components/MacroHubView').then((m) => ({ default: m.MacroHubView }))
);
const Lab3DLayoutView = lazy(() =>
  import('./components/Lab3DLayoutView').then((m) => ({ default: m.Lab3DLayoutView }))
);
const RoomView = lazy(() =>
  import('./components/RoomView').then((m) => ({ default: m.RoomView }))
);
const InstrumentDeepDiveView = lazy(() =>
  import('./components/InstrumentDeepDiveView').then((m) => ({
    default: m.InstrumentDeepDiveView,
  }))
);
const ExitFeedbackModal = lazy(() =>
  import('./components/ExitFeedbackModal').then((m) => ({ default: m.ExitFeedbackModal }))
);
const SpotlightTourOverlay = lazy(() =>
  import('./components/SpotlightTourOverlay').then((m) => ({ default: m.SpotlightTourOverlay }))
);
const ComplaintFloatingWidget = lazy(() =>
  import('./components/ComplaintFloatingWidget').then((m) => ({
    default: m.ComplaintFloatingWidget,
  }))
);

// Strict Single-View Isolated Levels:
// 0: Landing View (Cinematic Welcome & Value Proposition)
// 1: Macro Hub (Lab Sector & Industry Category Selection)
// 2: 3D Lab Layout (Isometric Floor Plan & Industry Regulations)
// 3: Room View (Instruments, Compendial Assays & Video Demos)
// 4: Instrument Anatomy (Deep Dive, Materials & Diagnostic Matrix)
export type ActiveSpatialLevel = 0 | 1 | 2 | 3 | 4;

export interface NavigationStep {
  level: ActiveSpatialLevel;
  labId: string;
  roomId?: string;
  instrumentId?: string;
  is3DModalOpen?: boolean;
  showIndustryComparison?: boolean;
  initial3DRoomId?: string;
  openedFrom3DModel?: boolean;
}

const DEFAULT_LAB_ID = 'chemical_lab';
const DEFAULT_NAVIGATION_STEP: NavigationStep = { level: 0, labId: DEFAULT_LAB_ID };
const MAX_CACHED_FULL_INSTRUMENTS = isIOSWebKit() ? 6 : 12;
const TOUR_INVITE_STORAGE_KEY = 'labguide_tour_invite_v1';

const FALLBACK_THEME: CategoryTheme = {
  id: 'pharmaceutical',
  nameEn: 'Pharmaceutical Analysis',
  nameAr: 'التحاليل الصيدلانية (Pharmaceutical)',
  primary: '#355C9A',
  accent: '#617BC4',
  softBg: '#EEF2FB',
  glow: 'rgba(97, 123, 196, 0.4)',
};

function safeGetLocalStorage(key: string): string | null {
  return safeLocalStorage.getItem(key);
}

function safeSetLocalStorage(key: string, value: string): void {
  safeLocalStorage.setItem(key, value);
}

function safeGetCurrentRelativeUrl(): string {
  try {
    if (typeof window !== 'undefined' && window.location) {
      return `${window.location.pathname || '/'}${window.location.search || ''}${window.location.hash || ''}`;
    }
  } catch {
    // Ignore restricted location access
  }
  return '/';
}

function safeGetDeviceQueryParam(): string | null {
  try {
    if (typeof window !== 'undefined' && window.location) {
      const value = new URLSearchParams(window.location.search).get('device')?.trim();
      return value ? value : null;
    }
  } catch {
    // Ignore restricted location access
  }
  return null;
}

function shouldSuppressTourInviteFromUrl(): boolean {
  try {
    if (typeof window !== 'undefined' && window.location) {
      const params = new URLSearchParams(window.location.search);
      if (params.get('embed') === '1') return true;
      const device = params.get('device')?.trim();
      if (device) return true;
    }
  } catch {
    // Ignore restricted location access
  }
  return false;
}

function safeReadTourInviteFlag(): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(TOUR_INVITE_STORAGE_KEY);
    }
  } catch {
    // Ignore restricted storage in private browsing / sandboxed iframes
  }
  return null;
}

function safeWriteTourInviteFlag(value: string): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(TOUR_INVITE_STORAGE_KEY, value);
    }
  } catch {
    // Ignore restricted storage in private browsing / sandboxed iframes
  }
}

function safeSyncDeviceQueryParam(deviceId?: string | null): void {
  try {
    if (
      typeof window === 'undefined' ||
      !window.location ||
      !window.history ||
      typeof window.history.replaceState !== 'function'
    ) {
      return;
    }
    const url = new URL(window.location.href);
    const current = url.searchParams.get('device');
    const next = deviceId ? deviceId.trim() : null;
    if ((current || null) === (next || null)) return;
    if (next) {
      url.searchParams.set('device', next);
    } else {
      url.searchParams.delete('device');
    }
    window.history.replaceState(
      window.history.state,
      '',
      `${url.pathname || '/'}${url.search}${url.hash || ''}`
    );
  } catch {
    // Ignore restricted history/URL access in sandboxed iframes
  }
}

function detectInitialDarkMode(): boolean {
  try {
    const saved = safeGetLocalStorage('lab_guide_theme_mode');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
  } catch {
    // Ignore matchMedia or browser sandbox errors
  }
  return true; // Default to dark clinical mode
}

function detectInitialSoundEnabled(): boolean {
  try {
    return isLabAudioEnabled();
  } catch {
    return false;
  }
}

function scheduleIdleTask(cb: () => void, delayMs = 100): () => void {
  return safeScheduleIdle(cb, delayMs);
}

interface LoadedDatasets {
  laboratories: Laboratory[];
  instruments: Instrument[];
  defaultTheme: CategoryTheme;
  unsubscribe?: () => void;
}

export default function App() {
  const [activeLevel, setActiveLevel] = useState<ActiveSpatialLevel>(0);
  const [laboratories, setLaboratories] = useState<Laboratory[]>([]);
  const [allInstruments, setAllInstruments] = useState<Instrument[]>([]);
  const [currentInstrument, setCurrentInstrument] = useState<Instrument | null>(null);
  const [defaultTheme, setDefaultTheme] = useState<CategoryTheme>(FALLBACK_THEME);
  const [currentLabId, setCurrentLabId] = useState<string>(DEFAULT_LAB_ID);
  const [selectedRoom, setSelectedRoom] = useState<LaboratoryRoom | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryFilterId>('all');
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');

  // Modal & deferred widget states connected to navigation
  const [is3DModalOpen, setIs3DModalOpen] = useState<boolean>(false);
  const [initial3DRoomId, setInitial3DRoomId] = useState<string | null>(null);
  const [openedFrom3DModel, setOpenedFrom3DModel] = useState<boolean>(false);
  const [showIndustryComparison, setShowIndustryComparison] = useState<boolean>(false);
  const [showExitModal, setShowExitModal] = useState<boolean>(false);
  const [isComplaintOpen, setIsComplaintOpen] = useState<boolean>(false);
  const [isComplaintReady, setIsComplaintReady] = useState<boolean>(false);
  const [isTourOpen, setIsTourOpen] = useState<boolean>(false);
  const [showTourInvite, setShowTourInvite] = useState<boolean>(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState<boolean>(detectInitialSoundEnabled);
  const [level4TourTabRequest, setLevel4TourTabRequest] = useState<{
    tab: 'anatomy' | 'troubleshooting';
    nonce: number;
  } | null>(null);

  const isTourOpenRef = useRef<boolean>(false);
  const isComplaintOpenRef = useRef<boolean>(false);
  const hasAutoLaunchedTourRef = useRef<boolean>(false);
  const isMountedRef = useRef<boolean>(false);
  const hasInitializedHistoryRef = useRef<boolean>(false);
  const dataLoadPromiseRef = useRef<Promise<LoadedDatasets> | null>(null);
  const repoUnsubscribeRef = useRef<(() => void) | null>(null);
  const fullInstrumentCacheRef = useRef<Map<string, Instrument>>(new Map());
  const requestedInstrumentIdRef = useRef<string | undefined>(undefined);
  const pendingRoomIdRef = useRef<string | undefined>(undefined);
  const pendingInstrumentIdRef = useRef<string | undefined>(undefined);
  const mainScrollRef = useRef<HTMLElement>(null);

  useLenisSmoothScroll(mainScrollRef, {
    enabled: !is3DModalOpen && !showExitModal && !isTourOpen && !isComplaintOpen,
  });

  // Ensure new level opens at top of viewport cleanly
  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, [activeLevel]);

  // 1. Navigation Stack Ref - Single authoritative source of truth for navigation hierarchy
  const navigationStackRef = useRef<NavigationStep[]>([{ ...DEFAULT_NAVIGATION_STEP }]);

  const getSafeNavigationStack = useCallback((): NavigationStep[] => {
    if (!Array.isArray(navigationStackRef.current) || navigationStackRef.current.length === 0) {
      navigationStackRef.current = [{ ...DEFAULT_NAVIGATION_STEP }];
    }
    return navigationStackRef.current;
  }, []);

  // 2. High-precision timestamp of last back press for zero-latency double-back detection
  const lastBackPressTimeRef = useRef<number>(0);

  // 3. Mirror refs so event listeners registered on mount NEVER need to be re-bound
  const activeLevelRef = useRef<ActiveSpatialLevel>(0);
  const currentLabIdRef = useRef<string>(DEFAULT_LAB_ID);
  const selectedRoomRef = useRef<LaboratoryRoom | null>(null);
  const currentInstrumentRef = useRef<Instrument | null>(null);
  const is3DModalOpenRef = useRef<boolean>(false);
  const initial3DRoomIdRef = useRef<string | null>(null);
  const active3DRoomIdRef = useRef<string | null>(null);
  const openedFrom3DModelRef = useRef<boolean>(false);
  const showIndustryComparisonRef = useRef<boolean>(false);
  const showExitModalRef = useRef<boolean>(false);
  const allInstrumentsRef = useRef<Instrument[]>([]);
  const laboratoriesRef = useRef<Laboratory[]>([]);

  // Adaptive Clinical Clean Theme: Light (#F4F7F9) / Dark (#090D16)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(detectInitialDarkMode);

  // Sync document language and text direction safely
  useEffect(() => {
    try {
      if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = language;
      }
    } catch {
      // Ignore DOM access errors
    }
  }, [language]);

  // Sync Adaptive Clinical Clean theme class, attribute, and native PWA/APK status-bar color safely
  useEffect(() => {
    try {
      if (typeof document !== 'undefined' && document.documentElement) {
        const root = document.documentElement;
        if (isDarkMode) {
          root.classList.add('dark');
          root.setAttribute('data-theme', 'dark');
          safeSetLocalStorage('lab_guide_theme_mode', 'dark');
        } else {
          root.classList.remove('dark');
          root.setAttribute('data-theme', 'light');
          safeSetLocalStorage('lab_guide_theme_mode', 'light');
        }
        const themeColorMeta = document.querySelector('meta[name="theme-color"]');
        if (themeColorMeta) {
          themeColorMeta.setAttribute('content', isDarkMode ? '#090D16' : '#F4F7F9');
        }
      }
    } catch {
      // Ignore DOM/storage sync errors
    }
  }, [isDarkMode]);

  // Load ONLY the single requested instrument's full component/anatomy module on demand (bounded LRU cache)
  const ensureFullInstrumentLoaded = useCallback(async (instId: string): Promise<Instrument | null> => {
    requestedInstrumentIdRef.current = instId;
    const cache = fullInstrumentCacheRef.current;
    const cached = cache.get(instId);
    if (cached && cached.components.length > 0) {
      // Refresh LRU recency
      cache.delete(instId);
      cache.set(instId, cached);
      currentInstrumentRef.current = cached;
      setCurrentInstrument(cached);
      return cached;
    }

    try {
      const repoMod = await import('./repositories/instrumentRepository');
      const fullInst = await repoMod.instrumentRepository.getInstrumentById(instId);
      if (fullInst) {
        if (cache.has(fullInst.id)) {
          cache.delete(fullInst.id);
        }
        cache.set(fullInst.id, fullInst);
        // Evict least-recently-used instrument to keep mobile/APK memory flat
        while (cache.size > MAX_CACHED_FULL_INSTRUMENTS) {
          const oldestKey = cache.keys().next().value;
          if (oldestKey !== undefined) {
            cache.delete(oldestKey);
          } else {
            break;
          }
        }
        // Only apply if user hasn't switched away to another instrument while loading
        if (requestedInstrumentIdRef.current === instId) {
          currentInstrumentRef.current = fullInst;
          setCurrentInstrument(fullInst);
        }
        return fullInst;
      }
    } catch {
      // Ignore transient module load failure
    }
    return null;
  }, []);

  // Lazily load lightweight lab directory & instrument catalog strictly when entering Level 2+
  const ensureLabDataLoaded = useCallback((): Promise<LoadedDatasets> => {
    if (dataLoadPromiseRef.current) {
      return dataLoadPromiseRef.current;
    }

    const promise = (async (): Promise<LoadedDatasets> => {
      const [labsMod, repoMod, themesMod] = await Promise.all([
        import('./data/laboratoriesData'),
        import('./repositories/instrumentRepository'),
        import('./data/categoryThemes'),
      ]);

      const labs = labsMod.LABORATORIES_DATA;
      const theme = themesMod.CATEGORY_THEMES[0] || FALLBACK_THEME;
      const repo = repoMod.instrumentRepository;

      const applyCatalog = (rawList: Instrument[] | null | undefined) => {
        const list = Array.isArray(rawList) && rawList.length > 0 ? rawList : [];
        if (list.length === 0) return;

        allInstrumentsRef.current = list;
        setAllInstruments(list);
      };

      laboratoriesRef.current = labs;
      setLaboratories(labs);
      setDefaultTheme(theme);

      if (pendingRoomIdRef.current) {
        const foundRoom =
          labs.flatMap((l) => l.rooms).find((r) => r.id === pendingRoomIdRef.current) || null;
        pendingRoomIdRef.current = undefined;
        selectedRoomRef.current = foundRoom;
        setSelectedRoom(foundRoom);
      }

      const catalogList = await repo.getInstrumentCatalog();
      applyCatalog(catalogList);

      const wantedInstId = pendingInstrumentIdRef.current;
      if (wantedInstId) {
        pendingInstrumentIdRef.current = undefined;
        ensureFullInstrumentLoaded(wantedInstId).catch(() => {});
      }

      if (!repoUnsubscribeRef.current) {
        try {
          repoUnsubscribeRef.current = repo.subscribe(() => {
            fullInstrumentCacheRef.current.clear();
            repo
              .getInstrumentCatalog()
              .then(applyCatalog)
              .catch(() => {});
            const activeId = currentInstrumentRef.current?.id;
            if (activeId && activeLevelRef.current === 4) {
              ensureFullInstrumentLoaded(activeId).catch(() => {});
            }
          });
        } catch {
          // Ignore subscription error
        }
      }

      return {
        laboratories: labs,
        instruments: allInstrumentsRef.current,
        defaultTheme: theme,
      };
    })().catch((err) => {
      dataLoadPromiseRef.current = null;
      throw err;
    });

    dataLoadPromiseRef.current = promise;
    return promise;
  }, [ensureFullInstrumentLoaded]);

  // Cleanup repository subscription on unmount
  useEffect(() => {
    return () => {
      try {
        repoUnsubscribeRef.current?.();
      } catch {
        // Ignore unsubscribe error
      }
      repoUnsubscribeRef.current = null;
    };
  }, []);

  // Defer non-critical complaint floating button until idle (never downloads lab data on Level 0)
  useEffect(() => {
    let cancelled = false;
    const cancelIdle = scheduleIdleTask(() => {
      if (cancelled) return;
      setIsComplaintReady(true);
    }, 1400);

    return () => {
      cancelled = true;
      cancelIdle();
    };
  }, []);

  // First-visit non-intrusive tour invite toast (LandingView only, 1.2s delay, respects ?device / ?embed=1)
  useEffect(() => {
    if (hasAutoLaunchedTourRef.current) return;
    hasAutoLaunchedTourRef.current = true;

    if (shouldSuppressTourInviteFromUrl()) return;
    if (safeReadTourInviteFlag()) return;

    const timerId = window.setTimeout(() => {
      if (
        activeLevelRef.current === 0 &&
        !isTourOpenRef.current &&
        !shouldSuppressTourInviteFromUrl() &&
        !safeReadTourInviteFlag()
      ) {
        setShowTourInvite(true);
      }
    }, 1200);

    return () => {
      window.clearTimeout(timerId);
    };
  }, []);

  // Trigger lightweight lab catalog load strictly when user navigates to Level 2, 3, or 4
  useEffect(() => {
    if (activeLevel >= 2 && (laboratoriesRef.current.length === 0 || allInstrumentsRef.current.length === 0)) {
      ensureLabDataLoaded().catch(() => {});
    }
  }, [activeLevel, ensureLabDataLoaded]);

  const handleDismissTourInvite = useCallback(() => {
    safeWriteTourInviteFlag('dismissed');
    setShowTourInvite(false);
  }, []);

  const handleOpenTour = useCallback(() => {
    playLabStepTone();
    safeWriteTourInviteFlag('started');
    setShowTourInvite(false);
    isTourOpenRef.current = true;
    setIsTourOpen(true);
    safeSetLocalStorage('lab_guide_tour_seen_v1', 'true');
  }, []);

  const handleCloseTour = useCallback(() => {
    safeWriteTourInviteFlag('completed');
    setShowTourInvite(false);
    isTourOpenRef.current = false;
    setIsTourOpen(false);
    safeSetLocalStorage('lab_guide_tour_seen_v1', 'true');
  }, []);

  const handleToggleSound = useCallback(() => {
    setIsSoundEnabled((prev) => {
      const next = !prev;
      setLabAudioEnabled(next);
      if (next) {
        playLabClickTone();
      }
      return next;
    });
  }, []);

  // Helper to toggle exit modal state & mirror ref
  const updateShowExitModal = useCallback((show: boolean) => {
    showExitModalRef.current = show;
    setShowExitModal(show);
  }, []);

  const updateIsComplaintOpen = useCallback((open: boolean) => {
    isComplaintOpenRef.current = open;
    setIsComplaintOpen(open);
  }, []);

  const safePushHistoryState = useCallback((stateObj: Record<string, unknown>) => {
    if (!isMountedRef.current) return;
    try {
      if (
        typeof window !== 'undefined' &&
        window.history &&
        typeof window.history.pushState === 'function'
      ) {
        window.history.pushState(stateObj, '', safeGetCurrentRelativeUrl());
      }
    } catch {
      // Ignore in strict sandbox or restricted iframe history
    }
  }, []);

  const safeReplaceHistoryState = useCallback((stateObj: Record<string, unknown>) => {
    if (!isMountedRef.current) return;
    try {
      if (
        typeof window !== 'undefined' &&
        window.history &&
        typeof window.history.replaceState === 'function'
      ) {
        window.history.replaceState(stateObj, '', safeGetCurrentRelativeUrl());
      }
    } catch {
      // Ignore in strict sandbox or restricted iframe history
    }
  }, []);

  // Instantaneous state applicator (zero latency, no timeouts)
  const applyNavigationStep = useCallback((step?: NavigationStep | null) => {
    const safeStep: NavigationStep =
      step && typeof step === 'object' ? step : { ...DEFAULT_NAVIGATION_STEP };

    const safeLevel: ActiveSpatialLevel =
      safeStep.level === 0 ||
      safeStep.level === 1 ||
      safeStep.level === 2 ||
      safeStep.level === 3 ||
      safeStep.level === 4
        ? safeStep.level
        : 0;

    activeLevelRef.current = safeLevel;
    setActiveLevel(safeLevel);

    const requestedLabId = safeStep.labId || DEFAULT_LAB_ID;
    const normalizedLabId =
      requestedLabId === 'medical_analytical' ? 'medical_lab' : requestedLabId;
    const labs = laboratoriesRef.current;
    const validLabExists = labs.length === 0 || labs.some((l) => l.id === normalizedLabId);
    const finalLabId = validLabExists ? normalizedLabId : DEFAULT_LAB_ID;
    currentLabIdRef.current = finalLabId;
    setCurrentLabId(finalLabId);

    if (safeStep.roomId) {
      if (labs.length > 0) {
        const foundRoom = labs.flatMap((l) => l.rooms).find((r) => r.id === safeStep.roomId);
        selectedRoomRef.current = foundRoom || null;
        setSelectedRoom(foundRoom || null);
      } else {
        pendingRoomIdRef.current = safeStep.roomId;
      }
    } else {
      pendingRoomIdRef.current = undefined;
      selectedRoomRef.current = null;
      setSelectedRoom(null);
    }

    if (safeStep.instrumentId) {
      const cachedFull = fullInstrumentCacheRef.current.get(safeStep.instrumentId);
      if (cachedFull && cachedFull.components.length > 0) {
        requestedInstrumentIdRef.current = cachedFull.id;
        currentInstrumentRef.current = cachedFull;
        setCurrentInstrument(cachedFull);
      } else {
        // Clear stale previous instrument while single-module chunk loads on demand
        if (currentInstrumentRef.current?.id !== safeStep.instrumentId) {
          currentInstrumentRef.current = null;
          setCurrentInstrument(null);
        }
        pendingInstrumentIdRef.current = safeStep.instrumentId;
        ensureFullInstrumentLoaded(safeStep.instrumentId).catch(() => {});
      }
    }

    is3DModalOpenRef.current = Boolean(safeStep.is3DModalOpen);
    setIs3DModalOpen(Boolean(safeStep.is3DModalOpen));

    const nextInitial3DRoom = safeStep.is3DModalOpen ? safeStep.initial3DRoomId || null : null;
    initial3DRoomIdRef.current = nextInitial3DRoom;
    setInitial3DRoomId(nextInitial3DRoom);
    if (safeStep.is3DModalOpen && nextInitial3DRoom) {
      active3DRoomIdRef.current = nextInitial3DRoom;
    } else if (!safeStep.is3DModalOpen) {
      active3DRoomIdRef.current = null;
    }

    openedFrom3DModelRef.current = Boolean(safeStep.openedFrom3DModel);
    setOpenedFrom3DModel(Boolean(safeStep.openedFrom3DModel));

    showIndustryComparisonRef.current = Boolean(safeStep.showIndustryComparison);
    setShowIndustryComparison(Boolean(safeStep.showIndustryComparison));

    // Keep ?device=<id> deep link synchronized silently without reloading or breaking Back
    safeSyncDeviceQueryParam(safeLevel === 4 && safeStep.instrumentId ? safeStep.instrumentId : null);
  }, [ensureFullInstrumentLoaded]);

  // Push new step to navigation stack and browser history
  const pushStep = useCallback(
    (step: NavigationStep) => {
      const stack = getSafeNavigationStack();
      stack.push(step);
      safePushHistoryState({ guard: true });
      applyNavigationStep(step);
    },
    [applyNavigationStep, getSafeNavigationStack, safePushHistoryState]
  );

  // 1. POPSTATE LISTENER & HISTORY GUARD: Strictly deferred until components & DOM are fully mounted
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let cancelled = false;
    let rafId: number | null = null;
    let timeoutId: number | null = null;

    const handlePopState = () => {
      if (!isMountedRef.current) return;

      if (isTourOpenRef.current) {
        handleCloseTour();
        safePushHistoryState({ guard: true });
        return;
      }

      if (isComplaintOpenRef.current) {
        updateIsComplaintOpen(false);
        safePushHistoryState({ guard: true });
        return;
      }

      if (showExitModalRef.current) {
        updateShowExitModal(false);
        safePushHistoryState({ guard: true });
        return;
      }

      const now = Date.now();
      const timeDiff = now - lastBackPressTimeRef.current;
      lastBackPressTimeRef.current = now;

      const stack = getSafeNavigationStack();
      const currentTop = stack[stack.length - 1] || DEFAULT_NAVIGATION_STEP;
      const isAtRoot =
        stack.length <= 1 ||
        (currentTop &&
          currentTop.level === 0 &&
          !currentTop.is3DModalOpen &&
          !currentTop.showIndustryComparison);

      if (timeDiff < 1200) {
        safePushHistoryState({ guard: true });
        updateShowExitModal(true);
        return;
      }

      if (isAtRoot) {
        safePushHistoryState({ guard: true });
        updateShowExitModal(true);
        return;
      }

      stack.pop();
      const prevStep =
        stack.length > 0
          ? stack[stack.length - 1]
          : { ...DEFAULT_NAVIGATION_STEP, labId: currentLabIdRef.current || DEFAULT_LAB_ID };
      if (stack.length === 0) {
        navigationStackRef.current = [prevStep];
      }
      applyNavigationStep(prevStep);
    };

    const initializeAfterMount = () => {
      if (cancelled) return;
      isMountedRef.current = true;

      if (!hasInitializedHistoryRef.current) {
        hasInitializedHistoryRef.current = true;
        safeReplaceHistoryState({ guard: 'root' });
        safePushHistoryState({ guard: 'active' });
      }

      window.addEventListener('popstate', handlePopState);
    };

    if (typeof window.requestAnimationFrame === 'function') {
      rafId = window.requestAnimationFrame(initializeAfterMount);
    } else {
      timeoutId = window.setTimeout(initializeAfterMount, 0);
    }

    return () => {
      cancelled = true;
      isMountedRef.current = false;
      if (rafId !== null && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(rafId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      window.removeEventListener('popstate', handlePopState);
    };
  }, [
    applyNavigationStep,
    getSafeNavigationStack,
    handleCloseTour,
    safePushHistoryState,
    safeReplaceHistoryState,
    updateIsComplaintOpen,
    updateShowExitModal,
  ]);

  // Unified In-App Back button handler (Zero-latency synchronous stack pop; never stalls on iframe history)
  const handleUnifiedBack = useCallback(() => {
    if (isTourOpenRef.current) {
      handleCloseTour();
      return;
    }
    if (isComplaintOpenRef.current) {
      updateIsComplaintOpen(false);
      return;
    }
    if (showExitModalRef.current) {
      updateShowExitModal(false);
      return;
    }

    const stack = getSafeNavigationStack();
    const currentTop = stack[stack.length - 1] || DEFAULT_NAVIGATION_STEP;
    const isAtRoot =
      stack.length <= 1 ||
      (currentTop &&
        currentTop.level === 0 &&
        !currentTop.is3DModalOpen &&
        !currentTop.showIndustryComparison);

    if (isAtRoot) {
      safePushHistoryState({ guard: true });
      updateShowExitModal(true);
      return;
    }

    lastBackPressTimeRef.current = 0;
    stack.pop();
    const prevStep =
      stack.length > 0
        ? stack[stack.length - 1]
        : { ...DEFAULT_NAVIGATION_STEP, labId: currentLabIdRef.current || DEFAULT_LAB_ID };
    if (stack.length === 0) {
      navigationStackRef.current = [prevStep];
    }
    applyNavigationStep(prevStep);
  }, [
    applyNavigationStep,
    getSafeNavigationStack,
    handleCloseTour,
    safePushHistoryState,
    updateIsComplaintOpen,
    updateShowExitModal,
  ]);

  // Dedicated deterministic handler for "Back to Room" (الرجوع إلى الغرفة) from Level 4
  const handleBackToRoom = useCallback(() => {
    updateShowExitModal(false);
    is3DModalOpenRef.current = false;
    setIs3DModalOpen(false);
    showIndustryComparisonRef.current = false;
    setShowIndustryComparison(false);

    const labs = laboratoriesRef.current;
    const instId = currentInstrumentRef.current?.id;
    const activeLab = labs.find((l) => l.id === currentLabIdRef.current) || labs[0];
    if (!activeLab) {
      handleUnifiedBack();
      return;
    }

    let resolvedLabId = activeLab.id;
    let resolvedRoom: LaboratoryRoom | undefined =
      selectedRoomRef.current &&
      (!instId || selectedRoomRef.current.assignedInstrumentIds.includes(instId))
        ? selectedRoomRef.current
        : undefined;

    if (!resolvedRoom && instId) {
      const inCurrentLab = activeLab.rooms.find((r) => r.assignedInstrumentIds.includes(instId));
      if (inCurrentLab) {
        resolvedRoom = inCurrentLab;
        resolvedLabId = activeLab.id;
      } else {
        for (const lab of labs) {
          const match = lab.rooms.find((r) => r.assignedInstrumentIds.includes(instId));
          if (match) {
            resolvedRoom = match;
            resolvedLabId = lab.id;
            break;
          }
        }
      }
    }

    if (!resolvedRoom) {
      resolvedRoom = selectedRoomRef.current || activeLab.rooms[0];
    }

    const roomStep: NavigationStep = {
      level: 3,
      labId: resolvedLabId,
      roomId: resolvedRoom?.id,
    };

    const stack = getSafeNavigationStack();
    const existingRoomIdx = stack.findIndex(
      (s) =>
        s.level === 3 &&
        s.labId === resolvedLabId &&
        s.roomId === resolvedRoom?.id &&
        !s.is3DModalOpen &&
        !s.showIndustryComparison
    );

    if (existingRoomIdx !== -1) {
      navigationStackRef.current = stack.slice(0, existingRoomIdx + 1);
    } else {
      navigationStackRef.current = [
        { level: 0, labId: resolvedLabId },
        { level: 1, labId: resolvedLabId },
        { level: 2, labId: resolvedLabId },
        roomStep,
      ];
      safePushHistoryState({ guard: true });
    }

    lastBackPressTimeRef.current = 0;
    applyNavigationStep(roomStep);
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, [
    applyNavigationStep,
    getSafeNavigationStack,
    handleUnifiedBack,
    safePushHistoryState,
    updateShowExitModal,
  ]);

  // Dedicated deterministic handler for returning straight to the 3D Room Model ("رجوع لنموذج الغرفة 3D")
  const handleBackTo3DRoom = useCallback(() => {
    updateShowExitModal(false);
    showIndustryComparisonRef.current = false;
    setShowIndustryComparison(false);

    const labs = laboratoriesRef.current;
    const instId = currentInstrumentRef.current?.id;
    const activeLab = labs.find((l) => l.id === currentLabIdRef.current) || labs[0];
    if (!activeLab) {
      handleUnifiedBack();
      return;
    }

    let resolvedLabId = activeLab.id;
    let resolvedRoom: LaboratoryRoom | undefined =
      selectedRoomRef.current &&
      (!instId || selectedRoomRef.current.assignedInstrumentIds.includes(instId))
        ? selectedRoomRef.current
        : undefined;

    if (!resolvedRoom && instId) {
      const inCurrentLab = activeLab.rooms.find((r) => r.assignedInstrumentIds.includes(instId));
      if (inCurrentLab) {
        resolvedRoom = inCurrentLab;
        resolvedLabId = activeLab.id;
      } else {
        for (const lab of labs) {
          const match = lab.rooms.find((r) => r.assignedInstrumentIds.includes(instId));
          if (match) {
            resolvedRoom = match;
            resolvedLabId = lab.id;
            break;
          }
        }
      }
    }

    if (!resolvedRoom) {
      resolvedRoom = selectedRoomRef.current || activeLab.rooms[0];
    }

    const lab3DRoomStep: NavigationStep = {
      level: 2,
      labId: resolvedLabId,
      roomId: resolvedRoom?.id,
      is3DModalOpen: true,
      initial3DRoomId: resolvedRoom?.id,
    };

    const stack = getSafeNavigationStack();
    const existing3DIdx = stack.findIndex(
      (s) => s.level === 2 && s.labId === resolvedLabId && Boolean(s.is3DModalOpen)
    );

    if (existing3DIdx !== -1) {
      const sliced = stack.slice(0, existing3DIdx + 1);
      sliced[sliced.length - 1] = lab3DRoomStep;
      navigationStackRef.current = sliced;
    } else {
      navigationStackRef.current = [
        { level: 0, labId: resolvedLabId },
        { level: 1, labId: resolvedLabId },
        { level: 2, labId: resolvedLabId },
        lab3DRoomStep,
      ];
      safePushHistoryState({ guard: true });
    }

    lastBackPressTimeRef.current = 0;
    applyNavigationStep(lab3DRoomStep);
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, [
    applyNavigationStep,
    getSafeNavigationStack,
    handleUnifiedBack,
    safePushHistoryState,
    updateShowExitModal,
  ]);

  const handleToggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const handleToggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  // Current Laboratory Object (undefined only during the brief moment datasets are loading)
  const currentLaboratory: Laboratory | undefined = useMemo(
    () => laboratories.find((l) => l.id === currentLabId) || laboratories[0],
    [laboratories, currentLabId]
  );

  // Navigation handlers across the 5 spatial levels with pushStep
  const handleStartSimulation = useCallback(() => {
    pushStep({
      level: 1,
      labId: currentLabIdRef.current,
    });
  }, [pushStep]);

  const handleExploreInstrumentsDirectly = useCallback(() => {
    ensureLabDataLoaded().catch(() => {});
    const targetInstId = allInstrumentsRef.current[0]?.id || 'generic_hplc';
    ensureFullInstrumentLoaded(targetInstId).catch(() => {});
    pushStep({
      level: 4,
      labId: currentLabIdRef.current,
      instrumentId: targetInstId,
    });
  }, [ensureFullInstrumentLoaded, ensureLabDataLoaded, pushStep]);

  const handleSelectLaboratory = useCallback(
    (labId: string) => {
      ensureLabDataLoaded().catch(() => {});
      const normalizedLabId = labId === 'medical_analytical' ? 'medical_lab' : labId;
      pushStep({
        level: 2,
        labId: normalizedLabId,
        roomId: undefined,
      });
    },
    [ensureLabDataLoaded, pushStep]
  );

  const handleEnterRoom = useCallback(
    (room: LaboratoryRoom) => {
      pushStep({
        level: 3,
        labId: currentLabIdRef.current,
        roomId: room.id,
      });
    },
    [pushStep]
  );

  const resolveRoomForInstrument = useCallback(
    (
      instId: string,
      preferredLabId: string,
      preferredRoomId?: string | null
    ): { labId: string; roomId?: string } => {
      const labs = laboratoriesRef.current;
      const activeLab = labs.find((l) => l.id === preferredLabId) || labs[0];
      if (!activeLab) {
        return { labId: preferredLabId || DEFAULT_LAB_ID, roomId: preferredRoomId || undefined };
      }
      if (preferredRoomId) {
        const explicitRoom = activeLab.rooms.find(
          (r) => r.id === preferredRoomId && r.assignedInstrumentIds.includes(instId)
        );
        if (explicitRoom) return { labId: activeLab.id, roomId: explicitRoom.id };
      }
      const inActiveLab = activeLab.rooms.find((r) => r.assignedInstrumentIds.includes(instId));
      if (inActiveLab) return { labId: activeLab.id, roomId: inActiveLab.id };
      for (const lab of labs) {
        const match = lab.rooms.find((r) => r.assignedInstrumentIds.includes(instId));
        if (match) return { labId: lab.id, roomId: match.id };
      }
      return { labId: activeLab.id, roomId: preferredRoomId || undefined };
    },
    []
  );

  const handleSelectInstrument = useCallback(
    (instId: string) => {
      ensureLabDataLoaded().catch(() => {});
      const keepOpenedFrom3D = activeLevelRef.current === 4 && openedFrom3DModelRef.current;
      const resolved = resolveRoomForInstrument(
        instId,
        currentLabIdRef.current,
        selectedRoomRef.current?.id
      );
      pushStep({
        level: 4,
        labId: resolved.labId,
        roomId: resolved.roomId || selectedRoomRef.current?.id,
        instrumentId: instId,
        openedFrom3DModel: keepOpenedFrom3D,
      });
    },
    [ensureLabDataLoaded, pushStep, resolveRoomForInstrument]
  );

  // Deep Link bootstrap: read ?device=<id> once on mount and open directly if valid in catalog
  useEffect(() => {
    const deepLinkDeviceId = safeGetDeviceQueryParam();
    if (!deepLinkDeviceId) return;

    let cancelled = false;
    hasAutoLaunchedTourRef.current = true;

    ensureLabDataLoaded()
      .then((loaded) => {
        if (cancelled) return;
        const catalog = loaded.instruments.length > 0 ? loaded.instruments : allInstrumentsRef.current;
        const matched = catalog.find((inst) => inst.id === deepLinkDeviceId);
        if (!matched) {
          safeSyncDeviceQueryParam(null);
          return;
        }
        const resolved = resolveRoomForInstrument(matched.id, DEFAULT_LAB_ID);
        const targetStep: NavigationStep = {
          level: 4,
          labId: resolved.labId,
          roomId: resolved.roomId,
          instrumentId: matched.id,
        };
        const stack: NavigationStep[] = [
          { level: 0, labId: resolved.labId },
          { level: 1, labId: resolved.labId },
          { level: 2, labId: resolved.labId },
        ];
        if (resolved.roomId) {
          stack.push({ level: 3, labId: resolved.labId, roomId: resolved.roomId });
        }
        stack.push(targetStep);
        navigationStackRef.current = stack;
        applyNavigationStep(targetStep);
      })
      .catch(() => {
        // Ignore deep-link lookup failure cleanly without crashing Level 0
      });

    return () => {
      cancelled = true;
    };
  }, [applyNavigationStep, ensureLabDataLoaded, resolveRoomForInstrument]);

  const handleSelectInstrumentFrom3D = useCallback(
    (instId: string, roomId?: string) => {
      const resolved = resolveRoomForInstrument(
        instId,
        currentLabIdRef.current,
        roomId || active3DRoomIdRef.current || selectedRoomRef.current?.id
      );

      const stack = getSafeNavigationStack();
      const topStep = stack[stack.length - 1];
      if (topStep && topStep.level === 2 && topStep.is3DModalOpen) {
        stack[stack.length - 1] = {
          ...topStep,
          labId: resolved.labId,
          roomId: resolved.roomId,
          initial3DRoomId: resolved.roomId,
        };
      }

      pushStep({
        level: 4,
        labId: resolved.labId,
        roomId: resolved.roomId,
        instrumentId: instId,
        openedFrom3DModel: true,
      });
    },
    [getSafeNavigationStack, pushStep, resolveRoomForInstrument]
  );

  const handleNavigateSpatialLevel = useCallback(
    (lvl: ActiveSpatialLevel) => {
      if (lvl === activeLevelRef.current) return;

      if (lvl >= 2) {
        ensureLabDataLoaded().catch(() => {});
      }

      is3DModalOpenRef.current = false;
      setIs3DModalOpen(false);
      initial3DRoomIdRef.current = null;
      setInitial3DRoomId(null);
      active3DRoomIdRef.current = null;
      showIndustryComparisonRef.current = false;
      setShowIndustryComparison(false);

      const stack = getSafeNavigationStack();
      const existingIndex = stack.findIndex(
        (s) => s.level === lvl && !s.is3DModalOpen && !s.showIndustryComparison
      );

      if (existingIndex !== -1) {
        navigationStackRef.current = stack.slice(0, existingIndex + 1);
        const targetStep = navigationStackRef.current[navigationStackRef.current.length - 1];
        applyNavigationStep(targetStep);
      } else {
        let roomId = undefined;
        if (lvl === 3) {
          const activeLab =
            laboratoriesRef.current.find((l) => l.id === currentLabIdRef.current) ||
            laboratoriesRef.current[0];
          const room = selectedRoomRef.current || activeLab?.rooms[0];
          roomId = room?.id;
        }
        pushStep({
          level: lvl,
          labId: currentLabIdRef.current,
          roomId,
          instrumentId: lvl === 4 ? currentInstrumentRef.current?.id : undefined,
        });
      }
    },
    [applyNavigationStep, ensureLabDataLoaded, getSafeNavigationStack, pushStep]
  );

  // Modal triggers with pushStep / handleUnifiedBack
  const handleToggle3DModal = useCallback(
    (open: boolean) => {
      const stack = getSafeNavigationStack();
      if (open) {
        if (is3DModalOpenRef.current) return;
        initial3DRoomIdRef.current = null;
        setInitial3DRoomId(null);
        active3DRoomIdRef.current = null;
        const currentStep = stack[stack.length - 1] || {
          level: activeLevelRef.current,
          labId: currentLabIdRef.current,
        };
        pushStep({
          ...currentStep,
          is3DModalOpen: true,
          initial3DRoomId: undefined,
        });
      } else {
        if (!is3DModalOpenRef.current) return;
        is3DModalOpenRef.current = false;
        setIs3DModalOpen(false);
        initial3DRoomIdRef.current = null;
        setInitial3DRoomId(null);
        active3DRoomIdRef.current = null;
        const currentTop = stack[stack.length - 1];
        if (currentTop?.is3DModalOpen) {
          handleUnifiedBack();
        }
      }
    },
    [getSafeNavigationStack, handleUnifiedBack, pushStep]
  );

  const handleToggleIndustryComparison = useCallback(
    (open: boolean) => {
      const stack = getSafeNavigationStack();
      if (open) {
        if (showIndustryComparisonRef.current) return;
        const currentStep = stack[stack.length - 1] || {
          level: activeLevelRef.current,
          labId: currentLabIdRef.current,
        };
        pushStep({
          ...currentStep,
          showIndustryComparison: true,
        });
      } else {
        if (!showIndustryComparisonRef.current) return;
        showIndustryComparisonRef.current = false;
        setShowIndustryComparison(false);
        const currentTop = stack[stack.length - 1];
        if (currentTop?.showIndustryComparison) {
          handleUnifiedBack();
        }
      }
    },
    [getSafeNavigationStack, handleUnifiedBack, pushStep]
  );

  const handle3DRoomChange = useCallback((room: LaboratoryRoom | null) => {
    active3DRoomIdRef.current = room?.id || null;
    if (room) {
      selectedRoomRef.current = room;
      setSelectedRoom(room);
    }
  }, []);

  // Exit Modal Actions
  const handleCloseExitModal = useCallback(() => {
    updateShowExitModal(false);
  }, [updateShowExitModal]);

  const handleConfirmExit = useCallback(() => {
    updateShowExitModal(false);
    navigationStackRef.current = [{ ...DEFAULT_NAVIGATION_STEP }];
    applyNavigationStep({ ...DEFAULT_NAVIGATION_STEP });
  }, [applyNavigationStep, updateShowExitModal]);

  const handleRequestLevel4Tab = useCallback((tab: 'anatomy' | 'troubleshooting') => {
    setLevel4TourTabRequest((prev) => ({ tab, nonce: (prev?.nonce || 0) + 1 }));
  }, []);

  const handleOpenComplaint = useCallback(() => updateIsComplaintOpen(true), [updateIsComplaintOpen]);
  const handleCloseComplaint = useCallback(
    () => updateIsComplaintOpen(false),
    [updateIsComplaintOpen]
  );

  // Memoized Dynamic Breadcrumb Trail (Levels 1 -> 4)
  const breadcrumbSteps: BreadcrumbStep[] = useMemo(() => {
    const steps: BreadcrumbStep[] = [];
    if (activeLevel >= 1) {
      steps.push({
        level: 1,
        labelAr: 'القطاعات المخبرية',
        labelEn: 'Lab Sectors',
      });
    }
    if (activeLevel >= 2 && currentLaboratory) {
      steps.push({
        level: 2,
        labelAr: currentLaboratory.nameAr,
        labelEn: currentLaboratory.nameEn,
      });
    }
    if (activeLevel >= 3 && selectedRoom) {
      steps.push({
        level: 3,
        labelAr: selectedRoom.nameAr,
        labelEn: selectedRoom.nameEn,
      });
    }
    if (activeLevel === 4 && currentInstrument) {
      steps.push({
        level: 4,
        labelAr: currentInstrument.nameAr,
        labelEn: currentInstrument.nameEn,
      });
    }
    return steps;
  }, [activeLevel, currentLaboratory, selectedRoom, currentInstrument]);

  // Memoized active instrument room for Level 4
  const activeInstrumentRoom: LaboratoryRoom | undefined = useMemo(() => {
    if (activeLevel !== 4 || !currentInstrument) return undefined;
    if (selectedRoom && selectedRoom.assignedInstrumentIds.includes(currentInstrument.id)) {
      return selectedRoom;
    }
    return (
      currentLaboratory?.rooms.find((r) =>
        r.assignedInstrumentIds.includes(currentInstrument.id)
      ) ||
      laboratories
        .flatMap((l) => l.rooms)
        .find((r) => r.assignedInstrumentIds.includes(currentInstrument.id)) ||
      selectedRoom ||
      undefined
    );
  }, [activeLevel, currentInstrument, selectedRoom, currentLaboratory, laboratories]);

  // Memoized complaint context
  const complaintContext = useMemo(
    () => ({
      level: activeLevel,
      labId: currentLaboratory?.id || currentLabId,
      labName: currentLaboratory
        ? language === 'ar'
          ? currentLaboratory.nameAr
          : currentLaboratory.nameEn
        : undefined,
      roomId: selectedRoom?.id,
      roomName: selectedRoom
        ? language === 'ar'
          ? selectedRoom.nameAr
          : selectedRoom.nameEn
        : undefined,
      instrumentId: currentInstrument?.id,
      instrumentName: currentInstrument
        ? language === 'ar'
          ? currentInstrument.nameAr
          : currentInstrument.nameEn
        : undefined,
      is3DModalOpen,
      language,
    }),
    [
      activeLevel,
      currentLaboratory,
      currentLabId,
      language,
      selectedRoom,
      currentInstrument,
      is3DModalOpen,
    ]
  );

  return (
    <div
      className={`fixed inset-0 w-full max-w-full h-[100dvh] min-h-[100dvh] flex flex-col ${
        isDarkMode
          ? 'bg-[#090D16] text-slate-100'
          : 'bg-gradient-to-b from-white to-[#f2f8f9] text-[#0f172a]'
      } overflow-x-hidden overflow-y-hidden transition-colors duration-200 select-none box-border`}
    >
      {/* 1. UNIVERSAL SPATIAL BREADCRUMBS BAR (Instant mount — zero data dependency) */}
      <SpatialBreadcrumbs
        currentLevel={activeLevel}
        steps={breadcrumbSteps}
        onNavigate={handleNavigateSpatialLevel}
        onBack={handleUnifiedBack}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        language={language}
        onToggleLanguage={handleToggleLanguage}
        onStartTour={handleOpenTour}
        isSoundEnabled={isSoundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* 2. STRICTLY ISOLATED SINGLE-VIEW VIEWPORT (Exactly ONE active level rendered) */}
      <main
        ref={mainScrollRef}
        className={`flex-1 relative z-10 w-full max-w-full min-h-0 bg-transparent ${
          isDarkMode ? 'text-slate-100' : 'text-slate-900'
        } overflow-y-auto overflow-x-hidden box-border`}
        style={{
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-y',
        }}
      >
        {/* LEVEL 0: LANDING VIEW (Instant First Paint — zero heavy imports or data blocking) */}
        {activeLevel === 0 && (
          <LandingView
            onStartSimulation={handleStartSimulation}
            language={language}
          />
        )}

        {/* LEVEL 1: MACRO HUB (Lazy-loaded, zero instrument dataset dependency) */}
        {activeLevel === 1 && (
          <Suspense
            fallback={
              <ViewSkeleton
                label={language === 'ar' ? 'جاري تحميل القطاعات المخبرية...' : 'LOADING LAB SECTORS...'}
              />
            }
          >
            <MacroHubView onSelectSector={handleSelectLaboratory} language={language} />
          </Suspense>
        )}

        {/* LEVEL 2: 3D LAB LAYOUT (Lazy-loaded view + lazy-loaded 3D modal & comparison compass) */}
        {activeLevel === 2 &&
          (currentLaboratory ? (
            <Suspense
              fallback={
                <ViewSkeleton
                  label={language === 'ar' ? 'جاري تجهيز المخطط المخبري...' : 'LOADING LAB FLOOR PLAN...'}
                />
              }
            >
              <Lab3DLayoutView
                key={currentLaboratory.id}
                laboratory={currentLaboratory}
                allInstruments={allInstruments}
                selectedRoom={selectedRoom}
                onSelectRoom={setSelectedRoom}
                onEnterRoom={handleEnterRoom}
                language={language}
                isDarkMode={isDarkMode}
                onSelectInstrument={handleSelectInstrumentFrom3D}
                onEnterInstrumentPage={handleSelectInstrument}
                onEnterInstrumentFrom3D={handleSelectInstrumentFrom3D}
                currentInstrumentId={currentInstrument?.id}
                selectedTechniqueId={null}
                is3DModalOpen={is3DModalOpen}
                onToggle3DModal={handleToggle3DModal}
                initial3DRoomId={initial3DRoomId}
                on3DRoomChange={handle3DRoomChange}
                showIndustryComparison={showIndustryComparison}
                onToggleIndustryComparison={handleToggleIndustryComparison}
                selectedIndustry={selectedIndustry}
                onChangeIndustry={setSelectedIndustry}
              />
            </Suspense>
          ) : (
            <ViewSkeleton
              label={language === 'ar' ? 'جاري تحميل بيانات المختبر...' : 'LOADING LABORATORY DATA...'}
            />
          ))}

        {/* LEVEL 3: ROOM VIEW (Lazy-loaded) */}
        {activeLevel === 3 &&
          (currentLaboratory ? (
            <Suspense
              fallback={
                <ViewSkeleton
                  label={language === 'ar' ? 'جاري تحميل الغرفة المخبرية...' : 'LOADING LAB ROOM...'}
                />
              }
            >
              <RoomView
                room={selectedRoom || currentLaboratory.rooms[0]}
                allInstruments={allInstruments}
                onSelectInstrument={handleSelectInstrument}
                onBackToLabLayout={handleUnifiedBack}
                language={language}
                isDarkMode={isDarkMode}
                selectedIndustry={selectedIndustry}
              />
            </Suspense>
          ) : (
            <ViewSkeleton
              label={language === 'ar' ? 'جاري تحميل بيانات الغرفة...' : 'LOADING ROOM DATA...'}
            />
          ))}

        {/* LEVEL 4: INSTRUMENT ANATOMY & DEEP DIVE (Lazy-loaded) */}
        {activeLevel === 4 &&
          (currentInstrument ? (
            <Suspense
              fallback={
                <ViewSkeleton
                  label={language === 'ar' ? 'جاري تحميل تشريح الجهاز...' : 'LOADING INSTRUMENT ANATOMY...'}
                />
              }
            >
              <InstrumentDeepDiveView
                instrument={currentInstrument}
                allInstruments={allInstruments}
                currentRoom={activeInstrumentRoom}
                onSelectInstrument={handleSelectInstrument}
                onBackToRoom={handleBackToRoom}
                onBackTo3DRoom={handleBackTo3DRoom}
                openedFrom3DModel={openedFrom3DModel}
                language={language}
                isDarkMode={isDarkMode}
                theme={defaultTheme}
                externalTabRequest={level4TourTabRequest}
              />
            </Suspense>
          ) : (
            <ViewSkeleton
              label={language === 'ar' ? 'جاري تحميل بيانات الجهاز...' : 'LOADING INSTRUMENT DATA...'}
            />
          ))}
      </main>

      {/* 3. CONDITIONAL EXIT & SMART RATING MODAL (Mounted & loaded ONLY when open) */}
      {showExitModal && (
        <Suspense fallback={null}>
          <ExitFeedbackModal
            isOpen={showExitModal}
            onClose={handleCloseExitModal}
            onConfirmExit={handleConfirmExit}
            language={language}
            isDarkMode={isDarkMode}
          />
        </Suspense>
      )}

      {/* 4. INTERACTIVE SPOTLIGHT ONBOARDING TOUR (Mounted & loaded ONLY when active) */}
      {isTourOpen && (
        <Suspense fallback={null}>
          <SpotlightTourOverlay
            isOpen={isTourOpen}
            activeLevel={activeLevel}
            language={language}
            onClose={handleCloseTour}
            onRequestLevel4Tab={handleRequestLevel4Tab}
          />
        </Suspense>
      )}

      {/* 5. FLOATING COMPLAINT CIRCLE & SCREENSHOT REPORTER (Deferred mount after idle) */}
      {(isComplaintReady || isComplaintOpen) && (
        <Suspense fallback={null}>
          <ComplaintFloatingWidget
            isOpen={isComplaintOpen}
            onOpen={handleOpenComplaint}
            onClose={handleCloseComplaint}
            isDarkMode={isDarkMode}
            hideFloatingButton={isTourOpen || showExitModal}
            context={complaintContext}
          />
        </Suspense>
      )}
      {/* 5.5 NON-INTRUSIVE FIRST-VISIT TOUR INVITE TOAST (LandingView only, clears floating button) */}
      {activeLevel === 0 && showTourInvite && !isTourOpen && !showExitModal && !isComplaintOpen && (
        <TourInviteToast
          language={language}
          onStartTour={handleOpenTour}
          onDismiss={handleDismissTourInvite}
        />
      )}

      {/* 6. NON-INTRUSIVE OFFLINE STATUS BANNER (Renders nothing while online) */}
      <OfflineIndicator language={language} />
    </div>
  );
}
