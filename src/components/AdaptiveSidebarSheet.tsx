import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, X } from 'lucide-react';
import { useResponsiveViewport } from '../hooks/useResponsiveViewport';

export type SheetSnapState = 'closed' | 'peek' | 'expanded';

interface AdaptiveSidebarSheetProps {
  /** Whether the panel is open (controls backdrop in modal mode or expanded/peek visibility) */
  isOpen: boolean;
  /** Controlled snap state on mobile (<= 768px). If omitted, managed internally. */
  mobileSnap?: SheetSnapState;
  onMobileSnapChange?: (snap: SheetSnapState) => void;
  /** Desktop (> 768px) docked open/collapsed toggle. Defaults to isOpen. */
  desktopCollapsed?: boolean;
  onToggleDesktopCollapse?: () => void;
  onClose?: () => void;
  /** Dock side on Desktop (> 768px) */
  desktopSide?: 'start' | 'end';
  /** Render as full-viewport modal overlay (e.g., RoomDetailDrawer) vs positioned overlay inside 3D stage */
  variant?: 'stage-panel' | 'modal-drawer';
  isArabic: boolean;
  title?: string;
  subtitle?: string;
  badgeText?: string;
  accentColor?: string;
  /** Custom peek summary strip rendered when Mobile Bottom Sheet is in peek state */
  peekSummary?: React.ReactNode;
  /** Desktop panel width class */
  desktopWidthClass?: string;
  /** Additional z-index override */
  zIndexClass?: string;
  /** Whether swiping down past peek invokes onClose */
  allowDismissOnSwipe?: boolean;
  /** Label for collapsed desktop toggle pill */
  collapsedLabel?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/**
 * Unified Adaptive Sidebar (Desktop > 768px) <-> Touch Swipeable Bottom Sheet (Mobile <= 768px).
 * Single React tree that transforms cleanly based on viewport dimensions & CSS media queries:
 * - Desktop (>768px): Glassmorphic side panel (`backdrop-filter: blur`) + hover effects
 * - Mobile (<=768px): Solid-background bottom sheet (`backdrop-filter: none`) + touch swipe gestures
 */
export const AdaptiveSidebarSheet: React.FC<AdaptiveSidebarSheetProps> = ({
  isOpen,
  mobileSnap: controlledMobileSnap,
  onMobileSnapChange,
  desktopCollapsed = false,
  onToggleDesktopCollapse,
  onClose,
  desktopSide = 'start',
  variant = 'stage-panel',
  isArabic,
  title,
  subtitle,
  badgeText,
  accentColor = '#0D9488',
  peekSummary,
  desktopWidthClass = 'w-[340px] lg:w-[376px]',
  zIndexClass = 'z-30',
  allowDismissOnSwipe = true,
  collapsedLabel,
  children,
  footer,
}) => {
  const { isMobile } = useResponsiveViewport();

  const [internalSnap, setInternalSnap] = useState<SheetSnapState>('peek');
  const currentSnap = controlledMobileSnap ?? internalSnap;

  const setSnap = (next: SheetSnapState) => {
    if (onMobileSnapChange) {
      onMobileSnapChange(next);
    } else {
      setInternalSnap(next);
    }
    if (next === 'closed' && onClose) {
      onClose();
    }
  };

  // Sync internal snap when modal-drawer opens cleanly
  useEffect(() => {
    if (variant === 'modal-drawer' && isOpen) {
      setInternalSnap('expanded');
    }
  }, [isOpen, variant]);

  // Touch & pointer drag physics for Mobile Bottom Sheet (<= 768px)
  const [dragDeltaY, setDragDeltaY] = useState<number>(0);
  const [isDraggingSheet, setIsDraggingSheet] = useState<boolean>(false);
  const dragStartYRef = useRef<number>(0);
  const dragStartTimeRef = useRef<number>(0);
  const latestDeltaYRef = useRef<number>(0);
  const activePointerIdRef = useRef<number | null>(null);

  const beginSwipe = (clientY: number) => {
    dragStartYRef.current = clientY;
    dragStartTimeRef.current = performance.now();
    latestDeltaYRef.current = 0;
    setIsDraggingSheet(true);
    setDragDeltaY(0);
  };

  const moveSwipe = (clientY: number) => {
    const rawDelta = clientY - dragStartYRef.current;
    // Clamp upward drag slightly if already expanded; allow downward drag freely
    const clamped =
      currentSnap === 'expanded'
        ? Math.max(-28, rawDelta)
        : Math.min(260, Math.max(-320, rawDelta));
    latestDeltaYRef.current = clamped;
    setDragDeltaY(clamped);
  };

  const finishSwipe = () => {
    if (!isDraggingSheet) return;
    const delta = latestDeltaYRef.current;
    const elapsed = Math.max(16, performance.now() - dragStartTimeRef.current);
    const velocity = delta / elapsed; // px / ms (+ downward, - upward)

    setIsDraggingSheet(false);
    setDragDeltaY(0);

    // Threshold / Velocity based snap transitions
    if (delta < -56 || velocity < -0.42) {
      // Swiped UP -> Expand
      setSnap('expanded');
    } else if (delta > 68 || velocity > 0.45) {
      // Swiped DOWN
      if (currentSnap === 'expanded') {
        if (variant === 'modal-drawer' && allowDismissOnSwipe) {
          setSnap('closed');
        } else {
          setSnap('peek');
        }
      } else if (allowDismissOnSwipe) {
        setSnap('closed');
      } else {
        setSnap('peek');
      }
    }
    activePointerIdRef.current = null;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    beginSwipe(e.touches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingSheet || e.touches.length !== 1) return;
    moveSwipe(e.touches[0].clientY);
  };

  const handleTouchEnd = () => {
    finishSwipe();
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    // Let touch events handle finger swipes; support mouse drag in desktop devtools emulation
    if (e.pointerType === 'touch') return;
    activePointerIdRef.current = e.pointerId;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    beginSwipe(e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || !isDraggingSheet) return;
    if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;
    moveSwipe(e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    if (activePointerIdRef.current !== null) {
      (e.currentTarget as HTMLElement).releasePointerCapture?.(activePointerIdRef.current);
    }
    finishSwipe();
  };

  if (!isOpen && variant === 'modal-drawer') {
    return null;
  }

  // =========================================================================
  // MOBILE LAYOUT (<= 768px): SOLID-COLOR SWIPEABLE BOTTOM SHEET
  // =========================================================================
  if (isMobile) {
    if (!isOpen || currentSnap === 'closed') {
      if (variant === 'modal-drawer') return null;

      // Compact bottom pill handle to swipe/tap open
      return (
        <div
          className={`fixed sm:absolute bottom-2 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 ${zIndexClass} pointer-events-auto`}
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          <button
            type="button"
            onClick={() => setSnap('peek')}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={() => {
              if (latestDeltaYRef.current < -30) {
                setSnap('expanded');
              } else {
                setSnap('peek');
              }
              setIsDraggingSheet(false);
              setDragDeltaY(0);
            }}
            data-testid="mobile-bottom-sheet-reopen"
            className="min-h-[44px] px-4 py-2 rounded-2xl bg-white dark:bg-[#131B2E] border-2 border-teal-500/50 text-slate-900 dark:text-white shadow-xl flex items-center gap-2 text-xs font-bold cursor-pointer active:scale-95 transition-transform"
          >
            <ChevronUp className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>{collapsedLabel || (isArabic ? 'تفاصيل الغرفة والأجهزة' : 'Room & Instruments')}</span>
          </button>
        </div>
      );
    }

    const isExpanded = currentSnap === 'expanded';
    const sheetDragStyle: React.CSSProperties = isDraggingSheet
      ? {
          transform: `translate3d(0, ${dragDeltaY}px, 0)`,
          transition: 'none',
        }
      : {
          transform: 'translate3d(0, 0, 0)',
          transition: 'transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), max-height 0.26s cubic-bezier(0.22, 1, 0.36, 1)',
        };

    const sheetContent = (
      <div
        role="region"
        aria-label={title || (isArabic ? 'بطاقة التحكم السفلية' : 'Bottom control sheet')}
        data-testid="mobile-bottom-sheet"
        data-sheet-state={currentSnap}
        onClick={(e) => e.stopPropagation()}
        style={sheetDragStyle}
        className={`w-full flex flex-col bg-white dark:bg-[#131B2E] text-slate-900 dark:text-slate-100 border-t-2 border-x border-[#E2E8F0] dark:border-[#1E293B] rounded-t-3xl shadow-2xl overflow-hidden pointer-events-auto ${
          isExpanded ? 'max-h-[78dvh]' : 'max-h-[188px]'
        }`}
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        {/* SWIPE DRAG HANDLE ZONE (Touch Swipe Gesture Bar) */}
        <div
          data-testid="bottom-sheet-drag-handle"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          style={{ touchAction: 'none' }}
          className="shrink-0 px-4 pt-2.5 pb-2 border-b border-slate-100 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#0B1320] cursor-grab active:cursor-grabbing select-none"
        >
          {/* Visual Grab Handle */}
          <div className="w-11 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 mx-auto mb-2" />

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              {badgeText && (
                <span
                  className="px-2 py-0.5 rounded-lg font-mono text-[11px] font-black shrink-0 border"
                  style={{
                    backgroundColor: `${accentColor}15`,
                    color: accentColor,
                    borderColor: `${accentColor}40`,
                  }}
                >
                  {badgeText}
                </span>
              )}
              <div className="min-w-0 flex-1">
                {title && (
                  <h3 className="text-sm font-black text-slate-900 dark:text-white truncate leading-tight">
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSnap(isExpanded ? 'peek' : 'expanded');
                }}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-slate-700 dark:text-slate-200 flex items-center justify-center cursor-pointer active:scale-95"
                aria-label={isExpanded ? (isArabic ? 'طي البطاقة' : 'Collapse sheet') : (isArabic ? 'توسيع البطاقة' : 'Expand sheet')}
              >
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </button>

              {onClose && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClose();
                  }}
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-slate-500 dark:text-slate-300 flex items-center justify-center cursor-pointer active:scale-95"
                  aria-label={isArabic ? 'إغلاق' : 'Close'}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* BODY: Compact Peek Summary or Scrollable Expanded Content */}
        {!isExpanded && peekSummary ? (
          <div className="px-4 py-2.5 bg-white dark:bg-[#131B2E] shrink-0">
            {peekSummary}
          </div>
        ) : (
          <div
            className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-4 bg-white dark:bg-[#131B2E]"
            data-scrollable="true"
            style={{
              WebkitOverflowScrolling: 'touch',
              touchAction: 'pan-y',
            }}
          >
            {children}
          </div>
        )}

        {isExpanded && footer && (
          <div className="shrink-0 p-3.5 border-t border-slate-100 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#0B1320]">
            {footer}
          </div>
        )}
      </div>
    );

    if (variant === 'modal-drawer') {
      return (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 transition-opacity duration-200"
          onClick={onClose}
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          {sheetContent}
        </div>
      );
    }

    return (
      <div className={`fixed inset-x-0 bottom-0 ${zIndexClass} pointer-events-none`}>
        {sheetContent}
      </div>
    );
  }

  // =========================================================================
  // DESKTOP LAYOUT (> 768px): GLASSMORPHIC SIDEBAR WITH HOVER INTERACTIONS
  // =========================================================================
  if (!isOpen) return null;

  if (variant === 'stage-panel' && desktopCollapsed) {
    const ExpandChevron = desktopSide === 'start'
      ? isArabic ? ChevronLeft : ChevronRight
      : isArabic ? ChevronRight : ChevronLeft;

    return (
      <div
        className={`absolute top-4 ${desktopSide === 'start' ? 'start-4' : 'end-4'} ${zIndexClass} pointer-events-auto`}
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <button
          type="button"
          onClick={onToggleDesktopCollapse}
          data-testid="desktop-sidebar-expand"
          className="glass-adaptive adaptive-hover-btn px-3.5 py-2.5 rounded-2xl border border-[#E2E8F0] dark:border-white/15 text-slate-900 dark:text-white shadow-xl flex items-center gap-2 text-xs font-bold cursor-pointer"
        >
          <ExpandChevron className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>{collapsedLabel || title || (isArabic ? 'فتح اللوحة الجانبية' : 'Open Sidebar')}</span>
        </button>
      </div>
    );
  }

  const CollapseChevron = desktopSide === 'start'
    ? isArabic ? ChevronRight : ChevronLeft
    : isArabic ? ChevronLeft : ChevronRight;

  const desktopPanel = (
    <aside
      role="complementary"
      aria-label={title || (isArabic ? 'اللوحة الجانبية' : 'Control Sidebar')}
      data-testid="desktop-sidebar"
      onClick={(e) => e.stopPropagation()}
      className={`glass-adaptive flex flex-col border border-[#E2E8F0] dark:border-white/15 text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden pointer-events-auto ${
        variant === 'modal-drawer'
          ? 'w-full max-w-xl h-full border-s'
          : `${desktopWidthClass} max-h-[calc(100%-2rem)] rounded-2xl`
      }`}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      {/* DESKTOP SIDEBAR HEADER */}
      <div className="shrink-0 flex items-center justify-between gap-2.5 p-4 border-b border-slate-200/70 dark:border-white/10">
        <div className="flex items-center gap-2.5 min-w-0">
          {badgeText && (
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-black text-xs shrink-0 border"
              style={{
                backgroundColor: `${accentColor}15`,
                color: accentColor,
                borderColor: `${accentColor}40`,
              }}
            >
              {badgeText}
            </div>
          )}
          <div className="min-w-0">
            {title && (
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug truncate">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {onToggleDesktopCollapse && (
            <button
              type="button"
              onClick={onToggleDesktopCollapse}
              className="adaptive-hover-btn p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 cursor-pointer"
              title={isArabic ? 'طي اللوحة الجانبية' : 'Collapse sidebar'}
            >
              <CollapseChevron className="w-4 h-4" />
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="adaptive-hover-btn p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 cursor-pointer"
              title={isArabic ? 'إغلاق' : 'Close'}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* DESKTOP SIDEBAR SCROLLABLE BODY */}
      <div
        className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-4"
        data-scrollable="true"
      >
        {children}
      </div>

      {footer && (
        <div className="shrink-0 p-3.5 border-t border-slate-200/70 dark:border-white/10">
          {footer}
        </div>
      )}
    </aside>
  );

  if (variant === 'modal-drawer') {
    return (
      <div
        className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm transition-opacity duration-200"
        dir={isArabic ? 'rtl' : 'ltr'}
        onClick={onClose}
      >
        {desktopPanel}
      </div>
    );
  }

  return (
    <div
      className={`absolute top-4 bottom-4 ${
        desktopSide === 'start' ? 'start-4' : 'end-4'
      } ${zIndexClass} flex items-start pointer-events-none`}
    >
      {desktopPanel}
    </div>
  );
};
