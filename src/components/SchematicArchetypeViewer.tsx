import React, { useMemo, useState, useRef, useLayoutEffect, useCallback } from 'react';
import {
  Activity,
  Aperture,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Box,
  Cpu,
  Droplets,
  Eye,
  Filter,
  Flame,
  FlaskConical,
  Gauge,
  Layers,
  Monitor,
  Pipette,
  Play,
  Radio,
  RotateCw,
  Scale,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Sun,
  Thermometer,
  Waves,
  Wind,
  Zap,
  Cog,
  Compass,
} from 'lucide-react';
import type { CategoryTheme, Component, Instrument } from '../types/models';
import {
  ARCHETYPE_META,
  classifySchematicArchetype,
  type SchematicArchetype,
} from '../utils/schematicArchetype';
import { BidiText, RichScientificText } from './RichScientificText';

interface Props {
  instrument: Instrument;
  theme: CategoryTheme;
  isArabic: boolean;
  isDarkMode: boolean;
  onSelectComponent: (component: Component) => void;
  onBackTo3D: () => void;
}

interface NodeRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
  cx: number;
  cy: number;
  width: number;
  height: number;
}

interface ComputedConnector {
  id: string;
  fromIndex: number;
  toIndex: number;
  d: string;
  sameRow: boolean;
}

interface FeedbackArc {
  d: string;
  fromIndex: number;
  toIndex: number;
  labelX: number;
  labelY: number;
  labelText: string;
}

interface LayoutRow {
  rowIndex: number;
  /** True array indices in original component order */
  indices: number[];
  /** Visual order from inline-start to inline-end */
  reversed: boolean;
}

/** Picks a crisp, semantically faithful icon for each stage node. */
function pickStageIcon(comp: Component, archetype: SchematicArchetype) {
  const txt = `${comp.id} ${comp.nameEn} ${comp.subtitleEn ?? ''} ${comp.visualKey ?? ''}`.toLowerCase();

  if (/(laser|beam|optical|lens|mirror|prism|monochrom|slit|polari|refract|aperture)/.test(txt)) return Aperture;
  if (/(lamp|light|led|uv|xenon|illuminat|source|flash)/.test(txt)) return Sun;
  if (/(microscop|camera|ccd|image|visual|eye|zone|viewer|magnif)/.test(txt)) return Eye;
  if (/(detector|photodiode|pmt|photo|fluor|lumines|turbid|scatter)/.test(txt)) return Sparkles;
  if (/(heater|heating|burner|flame|furnace|combustion|oven|steriliz|steam|boiler|autoclave|diges)/.test(txt)) return Flame;
  if (/(cool|cryo|chiller|freezer|peltier|condens|refrigerat|dew|ice|cold)/.test(txt)) return Snowflake;
  if (/(temp|therm|pt100|thermocoupl|pid|sensor|probe|incubator|bath|climate|thermal)/.test(txt)) return Thermometer;
  if (/(electrode|ph|conduct|ise|potenti|ion|amper|coulom|cathode|anode|redox|volt|current|power|psu|hv)/.test(txt)) return Zap;
  if (/(pump|flow|valve|tubing|manifold|peristalt|injector|burette|dispenser|syring|nozzle)/.test(txt)) return Pipette;
  if (/(filter|membrane|hepa|sieve|cartridge|column|spe|purif|resin|trap)/.test(txt)) return Filter;
  if (/(air|fan|exhaust|hood|blower|vacuum|gas|vent|baffle|compressor|pneumat)/.test(txt)) return Wind;
  if (/(motor|drive|rotor|spindle|centrifug|shaker|vortex|stirrer|agitat|paddle|gear|wheel)/.test(txt)) return RotateCw;
  if (/(ultrason|acoustic|wave|oscillat|vibrat|pulse|freq|rf)/.test(txt)) return Waves;
  if (/(pressure|bar|gauge|manomet|load\s*cell|force|torque|hardness|compress|tension|strength)/.test(txt)) return Gauge;
  if (/(balance|weight|scale|mass|gravim)/.test(txt)) return Scale;
  if (/(safety|shield|interlock|alarm|guard|seal|gasket|door|enclosure|lid)/.test(txt)) return ShieldCheck;
  if (/(vessel|chamber|flask|beaker|tank|reservoir|cell|cuvette|well|tray|cup|jar|drum|basket)/.test(txt)) return FlaskConical;
  if (/(liquid|water|solvent|buffer|reagent|media|drain|waste|wash|rinse|steam|humid)/.test(txt)) return Droplets;
  if (/(screen|display|touch|lcd|monitor|readout|interface|console|panel)/.test(txt)) return Monitor;
  if (/(data|soft|chart|analy|spectrum|report|quant|chrom|result|calibrat)/.test(txt)) return BarChart3;
  if (/(cpu|micro|controller|pcb|board|amplif|signal|adc|electronic|circuit|plc|memory)/.test(txt)) return Cpu;
  if (/(wireless|telemetry|radio|com|network|usb|ethernet)/.test(txt)) return Radio;
  if (/(mechanical|spring|clamp|arm|shaft|stage|rack|holder|sample\s*tray|autosamp)/.test(txt)) return Cog;

  switch (archetype) {
    case 'optical': return Aperture;
    case 'thermal': return Thermometer;
    case 'electrochemical': return Activity;
    case 'mechanical': return Cog;
    case 'pipeline': return Layers;
    default: return Compass;
  }
}

/** Builds clean orthogonal rounded-corner connector paths between adjacent node boxes. */
function buildConnectorPath(
  from: NodeRect,
  to: NodeRect,
  isSameRow: boolean,
  isRtl: boolean,
  isRowReversed: boolean,
  outerLeftX: number,
  outerRightX: number
): string {
  const pad = 2;
  if (isSameRow) {
    // Move horizontally toward target node side
    const movingRight = to.cx >= from.cx;
    const x1 = movingRight ? from.right + pad : from.left - pad;
    const x2 = movingRight ? to.left - pad : to.right + pad;
    const y1 = from.cy;
    const y2 = to.cy;

    if (Math.abs(y2 - y1) < 3) {
      return `M ${x1} ${y1} L ${x2} ${y2}`;
    }
    const midX = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
  }

  // Serpentine U-turn between rows along the outer edge of the row
  const exitRight = isRtl ? isRowReversed : !isRowReversed;
  const x1 = exitRight ? from.right + pad : from.left - pad;
  const x2 = exitRight ? to.right + pad : to.left - pad;
  const y1 = from.cy;
  const y2 = to.cy;
  const turnX = exitRight ? Math.max(outerRightX, Math.max(x1, x2) + 18) : Math.min(outerLeftX, Math.min(x1, x2) - 18);
  const r = Math.min(12, Math.abs(y2 - y1) / 3);

  return [
    `M ${x1} ${y1}`,
    `L ${turnX + (exitRight ? -r : r)} ${y1}`,
    `Q ${turnX} ${y1} ${turnX} ${y1 + r}`,
    `L ${turnX} ${y2 - r}`,
    `Q ${turnX} ${y2} ${turnX + (exitRight ? -r : r)} ${y2}`,
    `L ${x2} ${y2}`,
  ].join(' ');
}

function getColumnCount(width: number, totalNodes: number): number {
  if (width < 580) return 2;
  if (width < 880) return Math.min(3, Math.max(2, totalNodes));
  if (totalNodes <= 4) return totalNodes;
  if (totalNodes <= 6) return 3;
  return 4;
}

export const SchematicArchetypeViewer: React.FC<Props> = ({
  instrument,
  isArabic,
  isDarkMode,
  onSelectComponent,
  onBackTo3D,
}) => {
  const archetype = useMemo(() => classifySchematicArchetype(instrument), [instrument]);
  const meta = ARCHETYPE_META[archetype];
  const components = instrument.components ?? [];

  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [containerWidth, setContainerWidth] = useState<number>(640);
  const [svgSize, setSvgSize] = useState<{ w: number; h: number }>({ w: 640, h: 320 });
  const [connectors, setConnectors] = useState<ComputedConnector[]>([]);
  const [feedbackArc, setFeedbackArc] = useState<FeedbackArc | null>(null);
  const [secondaryPaths, setSecondaryPaths] = useState<string[]>([]);

  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Keep selected index valid if instrument changes
  const safeSelectedIndex = components.length === 0 ? -1 : Math.min(selectedIndex, components.length - 1);
  const selectedComp = safeSelectedIndex >= 0 ? components[safeSelectedIndex] : null;

  const cols = useMemo(() => getColumnCount(containerWidth, components.length), [containerWidth, components.length]);

  const rows = useMemo<LayoutRow[]>(() => {
    const out: LayoutRow[] = [];
    for (let i = 0; i < components.length; i += cols) {
      const indices: number[] = [];
      for (let j = i; j < Math.min(i + cols, components.length); j++) {
        indices.push(j);
      }
      const rowIndex = Math.floor(i / cols);
      out.push({
        rowIndex,
        indices,
        reversed: rowIndex % 2 === 1,
      });
    }
    return out;
  }, [components.length, cols]);

  // Map component index -> row metadata
  const indexToRow = useMemo(() => {
    const map = new Map<number, LayoutRow>();
    for (const r of rows) {
      for (const idx of r.indices) map.set(idx, r);
    }
    return map;
  }, [rows]);

  const recomputeGeometry = useCallback(() => {
    const stageEl = stageRef.current;
    if (!stageEl || components.length === 0) {
      setConnectors([]);
      setFeedbackArc(null);
      setSecondaryPaths([]);
      return;
    }

    const stageRect = stageEl.getBoundingClientRect();
    const w = Math.max(240, Math.round(stageEl.scrollWidth));
    const h = Math.max(200, Math.round(stageEl.scrollHeight));
    setContainerWidth(Math.round(stageRect.width));
    setSvgSize({ w, h });

    const rects: Array<NodeRect | null> = components.map((_, idx) => {
      const el = nodeRefs.current[idx];
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        left: r.left - stageRect.left,
        right: r.right - stageRect.left,
        top: r.top - stageRect.top,
        bottom: r.bottom - stageRect.top,
        cx: r.left - stageRect.left + r.width / 2,
        cy: r.top - stageRect.top + r.height / 2,
        width: r.width,
        height: r.height,
      };
    });

    const outerLeftX = 12;
    const outerRightX = w - 12;
    const nextConnectors: ComputedConnector[] = [];

    for (let i = 0; i < components.length - 1; i++) {
      const from = rects[i];
      const to = rects[i + 1];
      if (!from || !to) continue;
      const fromRow = indexToRow.get(i);
      const toRow = indexToRow.get(i + 1);
      const sameRow = fromRow?.rowIndex === toRow?.rowIndex;
      const d = buildConnectorPath(
        from,
        to,
        sameRow,
        isArabic,
        Boolean(fromRow?.reversed),
        outerLeftX,
        outerRightX
      );
      nextConnectors.push({
        id: `conn-${i}-${i + 1}`,
        fromIndex: i,
        toIndex: i + 1,
        d,
        sameRow,
      });
    }
    setConnectors(nextConnectors);

    // Optional secondary/parallel channel (e.g. optical reference beam or pipeline data channel)
    const extraPaths: string[] = [];
    if (archetype === 'pipeline' && components.length >= 3) {
      const last = rects[components.length - 1];
      const prev = rects[components.length - 2];
      const prev2 = rects[Math.max(0, components.length - 3)];
      if (last && prev && prev2) {
        const yOff = 10;
        const fromRow = indexToRow.get(components.length - 3);
        const toRow = indexToRow.get(components.length - 1);
        if (fromRow?.rowIndex === toRow?.rowIndex) {
          extraPaths.push(
            `M ${prev2.cx} ${prev2.bottom + 2} Q ${(prev2.cx + last.cx) / 2} ${Math.max(prev2.bottom, last.bottom) + 18 + yOff}, ${last.cx} ${last.bottom + 2}`
          );
        } else {
          extraPaths.push(
            `M ${prev.cx} ${prev.bottom + 2} Q ${(prev.cx + last.cx) / 2} ${Math.max(prev.bottom, last.bottom) + 16}, ${last.cx} ${last.bottom + 2}`
          );
        }
      }
    }
    setSecondaryPaths(extraPaths);

    // Dashed return/feedback arc for thermal (PID), optical reference, electrochemical compensation, fluidic recirculation, or pipeline QC
    if (meta.hasFeedbackLoop && components.length >= 3) {
      const fromIdx = components.length - 1;
      const toIdx = archetype === 'thermal' ? Math.min(1, components.length - 2) : 0;
      const from = rects[fromIdx];
      const to = rects[toIdx];
      if (from && to) {
        const arcBottomY = Math.min(h - 14, Math.max(from.bottom, to.bottom) + 28);
        const midX = (from.cx + to.cx) / 2;
        const d = `M ${from.cx} ${from.bottom + 2} C ${from.cx} ${arcBottomY}, ${to.cx} ${arcBottomY}, ${to.cx} ${to.bottom + 2}`;
        let labelText = '';
        if (archetype === 'thermal') labelText = 'PID';
        else if (archetype === 'electrochemical') labelText = isArabic ? 'معايرة' : 'CAL';
        else if (archetype === 'optical') labelText = isArabic ? 'مرجع' : 'REF';
        else if (archetype === 'fluidic') labelText = isArabic ? 'تدوير' : 'LOOP';
        else if (archetype === 'pipeline') labelText = isArabic ? 'تحقق' : 'QC';

        setFeedbackArc({
          d,
          fromIndex: fromIdx,
          toIndex: toIdx,
          labelX: midX,
          labelY: arcBottomY - 6,
          labelText,
        });
      } else {
        setFeedbackArc(null);
      }
    } else {
      setFeedbackArc(null);
    }
  }, [archetype, components, indexToRow, isArabic, meta.hasFeedbackLoop]);

  useLayoutEffect(() => {
    recomputeGeometry();
    const stageEl = stageRef.current;
    if (!stageEl || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(() => {
      recomputeGeometry();
    });
    ro.observe(stageEl);

    const rafId = window.requestAnimationFrame(recomputeGeometry);
    return () => {
      ro.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [recomputeGeometry]);

  const primaryStroke = isDarkMode ? meta.primaryStrokeDark : meta.primaryStrokeLight;
  const secondaryStroke = isDarkMode ? meta.secondaryStrokeDark : meta.secondaryStrokeLight;
  const markerIdPrimary = `arch-arrow-p-${instrument.id}`;
  const markerIdSecondary = `arch-arrow-s-${instrument.id}`;

  const selectedSpecs = useMemo(() => {
    if (!selectedComp) return [];
    if (selectedComp.specifications && selectedComp.specifications.length > 0) {
      return selectedComp.specifications.slice(0, 2).map((s) => ({
        key: isArabic ? s.keyAr : s.keyEn,
        value: isArabic ? s.valueAr : s.valueEn,
      }));
    }
    if (selectedComp.technicalSpecs) {
      return Object.entries(selectedComp.technicalSpecs)
        .slice(0, 2)
        .map(([k, v]) => ({ key: k, value: String(v) }));
    }
    return [];
  }, [selectedComp, isArabic]);

  if (components.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F4F7F9] dark:bg-[#090D16]">
        <Box className="w-10 h-10 text-teal-500/60 mb-3" />
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {isArabic ? 'لا توجد مراحل هيكلية مسجّلة لهذا الجهاز حالياً.' : 'No schematic stages are registered for this instrument yet.'}
        </p>
        <button
          type="button"
          onClick={onBackTo3D}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 transition-colors cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          {isArabic ? 'العودة إلى المجسم 3D' : 'Back to 3D Model'}
        </button>
      </div>
    );
  }

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className="w-full h-full flex flex-col bg-[#F8FAFC] dark:bg-[#090D16] overflow-hidden select-none"
    >
      {/* Top Compact Archetype Header & Legend */}
      <div className="shrink-0 px-3.5 sm:px-5 py-2.5 border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-[#0F172A]/95 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${meta.dotColor}`} />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${meta.badgeLight} ${meta.badgeDark}`}>
                  {isArabic ? meta.titleAr : meta.titleEn}
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <bdi dir="ltr">{components.length}</bdi>{' '}
                  {isArabic ? 'مراحل' : 'stages'}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackTo3D}
            className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors cursor-pointer"
          >
            <Box className="w-3.5 h-3.5" />
            <span>{isArabic ? 'عرض 3D' : '3D View'}</span>
          </button>
        </div>

        {/* Compact Legend + Start/End Orientation Row */}
        <div className="flex items-center justify-between gap-x-4 gap-y-1 flex-wrap text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5">
              <svg width="22" height="8" className="shrink-0 overflow-visible" aria-hidden="true">
                <line
                  x1="0"
                  y1="4"
                  x2="20"
                  y2="4"
                  stroke={primaryStroke}
                  strokeWidth="2.2"
                  strokeDasharray={meta.primaryDashed ? '5 3' : undefined}
                />
              </svg>
              <span>{isArabic ? meta.primaryPathLabelAr : meta.primaryPathLabelEn}</span>
            </span>

            {(meta.hasFeedbackLoop || archetype === 'pipeline') && (
              <span className="inline-flex items-center gap-1.5">
                <svg width="22" height="8" className="shrink-0 overflow-visible" aria-hidden="true">
                  <line
                    x1="0"
                    y1="4"
                    x2="20"
                    y2="4"
                    stroke={secondaryStroke}
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                </svg>
                <span>{isArabic ? meta.secondaryPathLabelAr : meta.secondaryPathLabelEn}</span>
              </span>
            )}
          </div>

          <div className="inline-flex items-center gap-1.5 font-medium text-slate-500 dark:text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>{isArabic ? meta.startLabelAr : meta.startLabelEn}</span>
            {isArabic ? (
              <ArrowLeft className="w-3 h-3 text-slate-400" />
            ) : (
              <ArrowRight className="w-3 h-3 text-slate-400" />
            )}
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
            <span>{isArabic ? meta.endLabelAr : meta.endLabelEn}</span>
          </div>
        </div>
      </div>

      {/* Main Scrollable Hybrid 2-Layer Schematic Canvas */}
      <div
        data-scrollable="true"
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden bg-blueprint-dots relative px-3 sm:px-5 py-4"
      >
        <div
          ref={stageRef}
          className="relative w-full max-w-5xl mx-auto px-5 sm:px-8 pt-6 pb-12"
        >
          {/* Layer 1: Crisp Vector Engineering Paths (<svg>) */}
          <svg
            width={svgSize.w}
            height={svgSize.h}
            viewBox={`0 0 ${svgSize.w} ${svgSize.h}`}
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <marker
                id={markerIdPrimary}
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="4"
                orient="auto"
              >
                <path d="M 0 1 L 7 4 L 0 7 z" fill={primaryStroke} />
              </marker>
              <marker
                id={markerIdSecondary}
                markerWidth="7"
                markerHeight="7"
                refX="5.5"
                refY="3.5"
                orient="auto"
              >
                <path d="M 0 1 L 6 3.5 L 0 6 z" fill={secondaryStroke} />
              </marker>
            </defs>

            {/* Primary node-to-node serpentine connectors */}
            {connectors.map((c) => {
              const isRelated =
                safeSelectedIndex === -1 ||
                c.fromIndex === safeSelectedIndex ||
                c.toIndex === safeSelectedIndex;
              const isHighlighted =
                c.fromIndex === safeSelectedIndex || c.toIndex === safeSelectedIndex;
              const baseOpacity = isRelated ? (isHighlighted ? 0.96 : 0.42) : 0.16;

              return (
                <g key={c.id} className="transition-opacity duration-200" opacity={baseOpacity}>
                  {/* Optical glow or fluidic outer tubing sheath */}
                  {(archetype === 'optical' || archetype === 'fluidic' || archetype === 'pipeline') && (
                    <path
                      d={c.d}
                      fill="none"
                      stroke={primaryStroke}
                      strokeWidth={archetype === 'fluidic' ? (isHighlighted ? 7.5 : 6) : isHighlighted ? 6 : 4.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity={archetype === 'optical' ? 0.16 : 0.14}
                    />
                  )}

                  {/* Solid base guide track */}
                  <path
                    d={c.d}
                    fill="none"
                    stroke={primaryStroke}
                    strokeWidth={isHighlighted ? 2.6 : 1.9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={meta.primaryDashed ? '7 5' : undefined}
                    markerEnd={`url(#${markerIdPrimary})`}
                  />

                  {/* Subtle animated flow overlay (respects prefers-reduced-motion & mobile via .svg-flow-animate) */}
                  {isHighlighted && (
                    <path
                      d={c.d}
                      fill="none"
                      stroke={isDarkMode ? '#FFFFFF' : '#FFFFFF'}
                      strokeWidth={meta.primaryDashed ? 1.3 : 1.8}
                      strokeLinecap="round"
                      strokeDasharray={meta.primaryDashed ? '4 12' : '5 14'}
                      opacity={isDarkMode ? 0.65 : 0.8}
                      className="svg-flow-animate"
                    />
                  )}
                </g>
              );
            })}

            {/* Secondary parallel signal channel (pipeline dual track) */}
            {secondaryPaths.map((d, idx) => (
              <path
                key={`sec-${idx}`}
                d={d}
                fill="none"
                stroke={secondaryStroke}
                strokeWidth="1.6"
                strokeDasharray="5 4"
                strokeLinecap="round"
                opacity={0.55}
                markerEnd={`url(#${markerIdSecondary})`}
              />
            ))}

            {/* Feedback / PID / Recirculation / Reference return arc */}
            {feedbackArc && (
              <g
                opacity={
                  safeSelectedIndex === feedbackArc.fromIndex ||
                  safeSelectedIndex === feedbackArc.toIndex
                    ? 0.92
                    : 0.42
                }
                className="transition-opacity duration-200"
              >
                <path
                  d={feedbackArc.d}
                  fill="none"
                  stroke={secondaryStroke}
                  strokeWidth="1.9"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                  markerEnd={`url(#${markerIdSecondary})`}
                  className={
                    safeSelectedIndex === feedbackArc.fromIndex ||
                    safeSelectedIndex === feedbackArc.toIndex
                      ? 'svg-flow-animate'
                      : undefined
                  }
                />
              </g>
            )}
          </svg>

          {/* Crisp HTML Feedback Label (never raw Arabic inside SVG <text>) */}
          {feedbackArc && feedbackArc.labelText && (
            <div
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-full text-[9.5px] font-bold tracking-wide border shadow-sm bg-white/95 dark:bg-[#0F172A]/95 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
              style={{ left: `${feedbackArc.labelX}px`, top: `${feedbackArc.labelY}px` }}
            >
              <bdi dir="ltr">{feedbackArc.labelText}</bdi>
            </div>
          )}

          {/* Layer 2: Crisp Interactive HTML Stage Nodes in Serpentine Rows */}
          <div className="relative z-10 flex flex-col gap-7 sm:gap-9">
            {rows.map((row) => (
              <div
                key={`row-${row.rowIndex}`}
                className={`grid gap-3.5 sm:gap-5 ${
                  cols === 2
                    ? 'grid-cols-2'
                    : cols === 3
                    ? 'grid-cols-3'
                    : 'grid-cols-4'
                }`}
              >
                {(row.reversed ? [...row.indices].reverse() : row.indices).map((compIdx) => {
                  const comp = components[compIdx];
                  const Icon = pickStageIcon(comp, archetype);
                  const isSelected = compIdx === safeSelectedIndex;
                  const isAdjacent =
                    compIdx === safeSelectedIndex - 1 || compIdx === safeSelectedIndex + 1;
                  const isFirst = compIdx === 0;
                  const isLast = compIdx === components.length - 1;
                  const stageNum = String(compIdx + 1).padStart(2, '0');
                  const title = isArabic ? comp.nameAr : comp.nameEn;

                  return (
                    <div key={comp.id} className="relative flex">
                      {/* Start / End inline micro-badge anchored directly to first & last node */}
                      {isFirst && (
                        <span className="absolute -top-5 start-1 inline-flex items-center gap-1 text-[9.5px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-1.5 py-[1px] rounded-full whitespace-nowrap">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {isArabic ? meta.startLabelAr : meta.startLabelEn}
                        </span>
                      )}
                      {isLast && (
                        <span className="absolute -top-5 end-1 inline-flex items-center gap-1 text-[9.5px] font-bold text-teal-700 dark:text-teal-300 bg-teal-500/10 border border-teal-500/25 px-1.5 py-[1px] rounded-full whitespace-nowrap">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                          {isArabic ? meta.endLabelAr : meta.endLabelEn}
                        </span>
                      )}

                      <button
                        ref={(el) => {
                          nodeRefs.current[compIdx] = el;
                        }}
                        type="button"
                        onClick={() => setSelectedIndex(compIdx)}
                        aria-pressed={isSelected}
                        className={`group w-full min-h-[78px] sm:min-h-[84px] rounded-2xl border p-2.5 sm:p-3 text-start flex flex-col justify-between gap-1.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                          isSelected
                            ? `bg-white dark:bg-[#131B2E] ${meta.activeBorder} ring-2 ${meta.activeRing} shadow-md`
                            : isAdjacent
                            ? 'bg-white/95 dark:bg-[#111827]/95 border-slate-300 dark:border-slate-600 shadow-sm hover:border-teal-400'
                            : 'bg-white/85 dark:bg-[#0F172A]/85 border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-white dark:hover:bg-[#131B2E] opacity-90'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5 w-full">
                          <span
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? meta.activeIconBg
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-teal-500/10 group-hover:text-teal-700 dark:group-hover:text-teal-300'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>

                          <div className="flex items-center gap-1">
                            {comp.roleType === 'optional_config' && (
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-amber-400"
                                title={isArabic ? 'وحدة اختيارية' : 'Optional module'}
                              />
                            )}
                            <span
                              className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md tabular-nums ${
                                isSelected
                                  ? meta.activeIconBg
                                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              <bdi dir="ltr">{stageNum}</bdi>
                            </span>
                          </div>
                        </div>

                        <span className="text-[11.5px] sm:text-xs font-bold leading-snug text-slate-800 dark:text-slate-100 line-clamp-2">
                          <BidiText text={title} />
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Single Compact Detail Strip Below the Schematic */}
      {selectedComp && (
        <div className="shrink-0 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] px-3.5 sm:px-5 py-3 shadow-[0_-6px_20px_-10px_rgba(15,23,42,0.12)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 max-w-5xl mx-auto">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold tabular-nums ${meta.activeIconBg}`}>
                  <bdi dir="ltr">{String(safeSelectedIndex + 1).padStart(2, '0')} / {String(components.length).padStart(2, '0')}</bdi>
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                  <BidiText text={isArabic ? selectedComp.nameAr : selectedComp.nameEn} />
                </h4>
                {selectedComp.roleType === 'optional_config' && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                    {isArabic ? 'اختياري' : 'Optional'}
                  </span>
                )}
              </div>

              <p className="text-[11.5px] sm:text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                <RichScientificText
                  text={
                    isArabic
                      ? selectedComp.subtitleAr || selectedComp.descriptionAr
                      : selectedComp.subtitleEn || selectedComp.descriptionEn
                  }
                  isAr={isArabic}
                  maxStandardBadges={1}
                  maxNumericHighlights={2}
                />
              </p>

              {selectedSpecs.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap pt-0.5">
                  {selectedSpecs.map((spec, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80"
                    >
                      <span className="text-slate-400 dark:text-slate-500">{spec.key}:</span>
                      <span className="font-semibold font-mono tabular-nums">
                        <bdi dir="ltr">{spec.value}</bdi>
                      </span>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelectComponent(selectedComp)}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
            >
              <span>{isArabic ? 'تشريح المكوّن الكامل' : 'Full Component Anatomy'}</span>
              {isArabic ? (
                <ArrowLeft className="w-3.5 h-3.5" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
