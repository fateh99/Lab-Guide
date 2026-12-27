import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Info,
  RotateCcw,
  Sigma,
  SlidersHorizontal,
} from 'lucide-react';
import {
  EquationVariableSpec,
  FormulaNode,
  Instrument,
  InstrumentEquationSpec,
} from '../types/models';
import { evaluateEquation, getInstrumentEquations } from '../data/analyticalEquationsData';
import { playLabSuccessChord } from '../utils/labAudio';
import { triggerLabConfetti } from '../utils/confettiBurst';
import { BidiText, RichScientificText } from './RichScientificText';

interface AnalyticalEquationSuiteProps {
  instrument: Instrument;
  language: 'ar' | 'en';
  isDarkMode: boolean;
}

/**
 * KaTeX-Style Pure React Mathematical Renderer
 * Supports stacked fractions, serif italic variables with interactive click-to-inspect,
 * superscripts, subscripts, square-root radicals, and math functions.
 */
const MathNodeRenderer: React.FC<{
  nodes: FormulaNode[];
  selectedVarId: string | null;
  onSelectVar: (id: string) => void;
  knownVarIds: Set<string>;
}> = ({ nodes, selectedVarId, onSelectVar, knownVarIds }) => {
  return (
    <span className="inline-flex items-center flex-wrap gap-x-1 gap-y-1 align-middle">
      {nodes.map((node, idx) => {
        switch (node.type) {
          case 'var': {
            const isSelected = selectedVarId === node.id;
            const isInteractive = knownVarIds.has(node.id);
            return (
              <button
                key={idx}
                type="button"
                disabled={!isInteractive}
                onClick={() => isInteractive && onSelectVar(node.id)}
                className={`inline-flex items-baseline px-1.5 py-0.5 rounded-lg transition font-serif italic text-lg sm:text-xl leading-none ${
                  isInteractive ? 'cursor-pointer' : 'cursor-default'
                } ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 ring-1 ring-cyan-500/60 shadow-xs'
                    : isInteractive
                    ? 'hover:bg-teal-500/10 text-slate-900 dark:text-white underline decoration-dotted decoration-teal-500/50 underline-offset-4'
                    : 'text-slate-800 dark:text-slate-100'
                }`}
                title={isInteractive ? 'Click to inspect variable' : undefined}
              >
                <span>{node.symbol}</span>
                {node.sub && (
                  <sub className="text-[11px] sm:text-xs font-sans not-italic font-semibold ms-0.5 text-slate-600 dark:text-slate-300">
                    {node.sub}
                  </sub>
                )}
                {node.sup && (
                  <sup className="text-[11px] sm:text-xs font-sans not-italic font-semibold ms-0.5 text-slate-600 dark:text-slate-300">
                    {node.sup}
                  </sup>
                )}
              </button>
            );
          }

          case 'num':
            return (
              <span
                key={idx}
                className="font-serif text-base sm:text-lg font-medium text-slate-800 dark:text-slate-200 px-0.5"
              >
                {node.value}
              </span>
            );

          case 'op':
            return (
              <span
                key={idx}
                className="font-serif text-base sm:text-lg text-slate-500 dark:text-slate-400 px-0.5 select-none"
              >
                {node.value}
              </span>
            );

          case 'func':
            return (
              <span key={idx} className="inline-flex items-center gap-0.5">
                <span className="font-serif not-italic font-semibold text-base sm:text-lg text-teal-700 dark:text-teal-300">
                  {node.name}
                </span>
                <span className="font-serif text-lg text-slate-400">(</span>
                <MathNodeRenderer
                  nodes={node.arg}
                  selectedVarId={selectedVarId}
                  onSelectVar={onSelectVar}
                  knownVarIds={knownVarIds}
                />
                <span className="font-serif text-lg text-slate-400">)</span>
              </span>
            );

          case 'group':
            return (
              <span key={idx} className="inline-flex items-baseline">
                <span className="inline-flex items-center">
                  <span className="font-serif text-xl sm:text-2xl text-slate-400 font-light">(</span>
                  <MathNodeRenderer
                    nodes={node.arg}
                    selectedVarId={selectedVarId}
                    onSelectVar={onSelectVar}
                    knownVarIds={knownVarIds}
                  />
                  <span className="font-serif text-xl sm:text-2xl text-slate-400 font-light">)</span>
                </span>
                {node.sup && (
                  <sup className="text-xs font-serif font-bold text-cyan-600 dark:text-cyan-400 ms-0.5">
                    {node.sup}
                  </sup>
                )}
              </span>
            );

          case 'frac':
            return (
              <span
                key={idx}
                className="inline-flex flex-col items-center justify-center mx-1.5 align-middle"
              >
                <span className="px-2 pb-1 border-b border-slate-700 dark:border-slate-300 leading-tight flex items-center justify-center">
                  <MathNodeRenderer
                    nodes={node.num}
                    selectedVarId={selectedVarId}
                    onSelectVar={onSelectVar}
                    knownVarIds={knownVarIds}
                  />
                </span>
                <span className="px-2 pt-1 leading-tight flex items-center justify-center">
                  <MathNodeRenderer
                    nodes={node.den}
                    selectedVarId={selectedVarId}
                    onSelectVar={onSelectVar}
                    knownVarIds={knownVarIds}
                  />
                </span>
              </span>
            );

          case 'sqrt':
            return (
              <span key={idx} className="inline-flex items-center mx-0.5">
                <span className="font-serif text-2xl sm:text-3xl leading-none text-slate-700 dark:text-slate-200 select-none me-0.5">
                  √
                </span>
                <span className="border-t border-slate-700 dark:border-slate-300 pt-0.5 px-1 inline-flex items-center">
                  <MathNodeRenderer
                    nodes={node.arg}
                    selectedVarId={selectedVarId}
                    onSelectVar={onSelectVar}
                    knownVarIds={knownVarIds}
                  />
                </span>
              </span>
            );

          default:
            return null;
        }
      })}
    </span>
  );
};

export const AnalyticalEquationSuite: React.FC<AnalyticalEquationSuiteProps> = ({
  instrument,
  language,
}) => {
  const isAr = language === 'ar';
  const equations = useMemo(() => getInstrumentEquations(instrument), [instrument]);
  const [selectedEqIdx, setSelectedEqIdx] = useState<number>(0);

  const activeEq: InstrumentEquationSpec = equations[selectedEqIdx] || equations[0];
  const [selectedVarId, setSelectedVarId] = useState<string | null>(null);
  const [sliderValues, setSliderValues] = useState<Record<string, number>>({});

  // Reset selected formula index when instrument changes
  useEffect(() => {
    setSelectedEqIdx(0);
  }, [instrument.id]);

  // Initialize variable defaults & default selected variable whenever active equation changes
  useEffect(() => {
    if (!activeEq) return;
    const defaults: Record<string, number> = {};
    for (const v of activeEq.variables) {
      if (v.defaultValue !== undefined) {
        defaults[v.id] = v.defaultValue;
      }
    }
    setSliderValues(defaults);
    setSelectedVarId(activeEq.variables[0]?.id ?? null);
  }, [activeEq]);

  const knownVarIds = useMemo(
    () => new Set(activeEq.variables.map((v) => v.id)),
    [activeEq]
  );

  const activeVar: EquationVariableSpec | undefined = useMemo(
    () => activeEq.variables.find((v) => v.id === selectedVarId) || activeEq.variables[0],
    [activeEq, selectedVarId]
  );

  const controllableVars = useMemo(
    () => activeEq.variables.filter((v) => v.isControllable),
    [activeEq]
  );

  const calculatedValue = useMemo(
    () => evaluateEquation(activeEq.calculator.formulaKey, sliderValues),
    [activeEq.calculator.formulaKey, sliderValues]
  );

  const isPass = useMemo(() => {
    const rule = activeEq.calculator.passRule;
    if (rule.type === 'gte' && rule.min !== undefined) {
      return calculatedValue >= rule.min;
    }
    if (rule.type === 'lte' && rule.max !== undefined) {
      return calculatedValue <= rule.max;
    }
    if (rule.type === 'range' && rule.min !== undefined && rule.max !== undefined) {
      return calculatedValue >= rule.min && calculatedValue <= rule.max;
    }
    return true;
  }, [activeEq.calculator.passRule, calculatedValue]);

  const gaugePercent = useMemo(() => {
    const { gaugeMin, gaugeMax } = activeEq.calculator;
    const span = Math.max(1e-6, gaugeMax - gaugeMin);
    return Math.max(0, Math.min(100, ((calculatedValue - gaugeMin) / span) * 100));
  }, [activeEq.calculator, calculatedValue]);

  const resetDefaults = () => {
    const defaults: Record<string, number> = {};
    for (const v of activeEq.variables) {
      if (v.defaultValue !== undefined) defaults[v.id] = v.defaultValue;
    }
    setSliderValues(defaults);
  };

  // Reward user with subtle Web Audio chime + Canvas Confetti when adjusting sliders fixes FAIL -> PASS
  const userAdjustedRef = React.useRef(false);
  const prevPassRef = React.useRef<boolean>(isPass);
  useEffect(() => {
    userAdjustedRef.current = false;
    prevPassRef.current = isPass;
  }, [instrument.id, selectedEqIdx]);

  useEffect(() => {
    if (userAdjustedRef.current && !prevPassRef.current && isPass) {
      playLabSuccessChord();
      triggerLabConfetti();
    }
    prevPassRef.current = isPass;
  }, [isPass]);

  return (
    <section className="w-full rounded-3xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-md overflow-hidden">
      {/* 1. Section Header */}
      <div className="p-5 sm:p-6 border-b border-[#E2E8F0] dark:border-[#1E293B] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50/70 dark:bg-white/[0.02]">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 flex items-center justify-center shrink-0">
              <Sigma className="w-4 h-4" />
            </span>
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              <BidiText
                text={
                  isAr
                    ? '📐 القوانين والمعادلات التحليلية (Core Equations)'
                    : '📐 Analytical & Compendial Equations (Core Formulas)'
                }
              />
            </h2>
          </div>
          <p className={`text-xs text-slate-700 dark:text-slate-300 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
            <RichScientificText
              text={isAr ? activeEq.summaryAr : activeEq.summaryEn}
              isAr={isAr}
              maxStandardBadges={2}
              maxNumericHighlights={3}
            />
          </p>
        </div>

        <bdi dir="ltr" className="tech-spec-tag font-mono self-start sm:self-center shrink-0 [unicode-bidi:isolate]">
          {activeEq.compendialRef}
        </bdi>
      </div>

      {/* Optional Multi-Equation Switcher (e.g., HPLC: Rs / N / Tf, UV-Vis: Beer-Lambert / %T) */}
      {equations.length > 1 && (
        <div className="px-5 sm:px-6 pt-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {equations.map((eq, idx) => {
            const isActive = idx === selectedEqIdx;
            return (
              <button
                key={eq.id}
                type="button"
                onClick={() => setSelectedEqIdx(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                  isActive
                    ? 'bg-cyan-600 text-white border-cyan-600 shadow-xs'
                    : 'bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-[#E2E8F0] dark:border-[#1E293B] hover:border-cyan-500/40'
                }`}
              >
                {isAr ? eq.titleAr.split('(')[0].trim() : eq.titleEn.split('(')[0].trim()}
              </button>
            );
          })}
        </div>
      )}

      {/* 2. Split Analytical Grid: Left/Top Formula + Legend | Right/Bottom Live Calculator */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        
        {/* LEFT COLUMN (7/12): KaTeX-Style Formula Card + Interactive Variable Legend */}
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
              <BidiText text={isAr ? activeEq.titleAr : activeEq.titleEn} />
            </h3>
            <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 shrink-0">
              {isAr ? 'انقر أي رمز لشرحه' : 'Tap symbol to inspect'}
            </span>
          </div>

          {/* Academic Equation Display Box (always LTR mathematical notation) */}
          <div
            className="w-full p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-center overflow-x-auto"
            dir="ltr"
          >
            <div className="inline-flex items-center flex-wrap justify-center gap-x-2 gap-y-2 py-1">
              <MathNodeRenderer
                nodes={activeEq.lhs}
                selectedVarId={selectedVarId}
                onSelectVar={setSelectedVarId}
                knownVarIds={knownVarIds}
              />
              <span className="font-serif text-xl text-slate-500 dark:text-slate-400 mx-1">=</span>
              <MathNodeRenderer
                nodes={activeEq.rhs}
                selectedVarId={selectedVarId}
                onSelectVar={setSelectedVarId}
                knownVarIds={knownVarIds}
              />
            </div>
          </div>

          {/* Interactive Variable Legend Chips */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {activeEq.variables.map((variable) => {
                const isSelected = activeVar?.id === variable.id;
                return (
                  <button
                    key={variable.id}
                    type="button"
                    onClick={() => setSelectedVarId(variable.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-900 dark:text-cyan-100 font-bold'
                        : 'bg-slate-50 dark:bg-white/5 border-[#E2E8F0] dark:border-[#1E293B] text-slate-700 dark:text-slate-300 hover:border-cyan-500/30'
                    }`}
                  >
                    <span className="font-serif italic font-bold text-sm" dir="ltr">
                      {variable.symbol}
                      {variable.sub && <sub className="text-[10px] font-sans not-italic">{variable.sub}</sub>}
                    </span>
                    <span className="text-[11px] truncate max-w-[160px]">
                      {isAr ? variable.nameAr : variable.nameEn}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Expanded Variable Scientific Breakdown */}
            {activeVar && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 font-serif italic font-bold text-base"
                      dir="ltr"
                    >
                      {activeVar.symbol}
                      {activeVar.sub && <sub className="text-[10px] font-sans not-italic">{activeVar.sub}</sub>}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      <BidiText text={isAr ? activeVar.nameAr : activeVar.nameEn} />
                    </span>
                  </div>
                  <bdi dir="ltr" className="text-[11px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] text-slate-500 dark:text-slate-400 [unicode-bidi:isolate]">
                    {isAr ? `الوحدة: ${activeVar.unit}` : `Unit: ${activeVar.unit}`}
                  </bdi>
                </div>

                <p className={`text-xs text-slate-700 dark:text-slate-300 ${isAr ? 'leading-7' : 'leading-relaxed'}`}>
                  <RichScientificText
                    text={isAr ? activeVar.scientificMeaningAr : activeVar.scientificMeaningEn}
                    isAr={isAr}
                    maxStandardBadges={2}
                    maxNumericHighlights={3}
                  />
                </p>

                <div className="flex items-start gap-1.5 pt-1.5 border-t border-[#E2E8F0] dark:border-[#1E293B] text-[11px] text-teal-700 dark:text-teal-300">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold">
                      {isAr ? 'التأثير على النتيجة: ' : 'Analytical Impact: '}
                    </strong>
                    <RichScientificText
                      text={isAr ? activeVar.impactOnResultAr : activeVar.impactOnResultEn}
                      isAr={isAr}
                      maxStandardBadges={1}
                      maxNumericHighlights={3}
                    />
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN (5/12): Mini System Suitability / Calibration Calculator */}
        <div
          data-tour="inst-calculator"
          className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  <BidiText text={isAr ? 'حاسبة التحقق الفوري (System Suitability)' : 'Live Suitability Calculator'} />
                </h3>
              </div>
              <button
                type="button"
                onClick={resetDefaults}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-white/5 border border-[#E2E8F0] dark:border-[#1E293B] text-slate-600 dark:text-slate-300 hover:border-teal-500/40 transition cursor-pointer"
                title={isAr ? 'استعادة القيم الدستورية' : 'Reset to Nominal'}
              >
                <RotateCcw className="w-3 h-3" />
                <span>{isAr ? 'ضبط مرجعي' : 'Reset'}</span>
              </button>
            </div>

            {/* Real-time Metric Readout Card */}
            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
                <BidiText text={isAr ? activeEq.calculator.resultLabelAr : activeEq.calculator.resultLabelEn} />
              </span>
              <div className="flex items-baseline gap-2" dir="ltr">
                <span
                  className={`text-2xl sm:text-3xl font-bold font-mono tabular-nums ${
                    isPass
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {calculatedValue.toFixed(activeEq.calculator.decimals)}
                </span>
                <span className="text-xs font-mono text-slate-400 uppercase">
                  {activeEq.calculator.resultUnit}
                </span>
              </div>

              {/* Threshold Gauge Bar */}
              <div className="space-y-1 pt-1">
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      isPass ? 'bg-emerald-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${gaugePercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400" dir="ltr">
                  <span>{activeEq.calculator.gaugeMin}</span>
                  <span>{activeEq.calculator.passRule.standardRef}</span>
                  <span>{activeEq.calculator.gaugeMax}</span>
                </div>
              </div>
            </div>

            {/* Interactive Parameter Sliders */}
            <div className="space-y-3">
              {controllableVars.map((v) => {
                const val = sliderValues[v.id] ?? v.defaultValue ?? 0;
                const decimals =
                  v.step && v.step < 0.001
                    ? 6
                    : v.step && v.step < 0.01
                    ? 3
                    : v.step && v.step < 1
                    ? 2
                    : 0;
                return (
                  <div key={v.id} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200 truncate">
                        <SlidersHorizontal className="w-3 h-3 text-cyan-500 shrink-0" />
                        <span className="font-serif italic" dir="ltr">
                          {v.symbol}
                          {v.sub && <sub className="text-[10px] font-sans not-italic">{v.sub}</sub>}
                        </span>
                        <span className="truncate">{isAr ? v.nameAr : v.nameEn}</span>
                      </span>
                      <span
                        className="font-mono tabular-nums font-bold text-slate-900 dark:text-white shrink-0"
                        dir="ltr"
                      >
                        {val.toFixed(decimals)}{' '}
                        <span className="text-[10px] text-slate-400 font-normal">{v.unit}</span>
                      </span>
                    </div>
                    <input
                      type="range"
                      min={v.min}
                      max={v.max}
                      step={v.step}
                      value={val}
                      onChange={(e) => {
                        userAdjustedRef.current = true;
                        const num = parseFloat(e.target.value);
                        setSliderValues((prev) => ({ ...prev, [v.id]: num }));
                        setSelectedVarId(v.id);
                      }}
                      className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-600"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Explicit Pass / Fail Banner (Icon + Text, never hue alone) */}
          <div
            className={`p-3 rounded-xl border flex items-start gap-2.5 text-xs ${
              isPass
                ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-500/10 border-rose-500/35 text-rose-800 dark:text-rose-200'
            }`}
          >
            {isPass ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            )}
            <span className="font-semibold leading-relaxed">
              <BidiText
                text={
                  isPass
                    ? isAr
                      ? activeEq.calculator.passRule.passTextAr
                      : activeEq.calculator.passRule.passTextEn
                    : isAr
                    ? activeEq.calculator.passRule.failTextAr
                    : activeEq.calculator.passRule.failTextEn
                }
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
