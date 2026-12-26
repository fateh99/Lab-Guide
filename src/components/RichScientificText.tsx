import React from 'react';

export interface RichScientificTextProps {
  /** Raw scientific prose (plain text or lightweight **bold** markers). Rendered safely as JSX. */
  text: string;
  /** Arabic/RTL mode adjusts line rhythm safely without italicization. */
  isAr?: boolean;
  /** When true, highlights a concise opening label followed by ":" at the start of the text. */
  highlightLeadIn?: boolean;
  /** Limits soft inline standard badges per block so paragraphs stay visually calm. */
  maxStandardBadges?: number;
  /** Limits numeric+unit highlights per block to preserve ~10-15% emphasis density. */
  maxNumericHighlights?: number;
  /** Additional classes for the wrapper element when `as` is used. */
  className?: string;
}

/**
 * Regex alternation priority:
 * 1) Markdown bold: **...**
 * 2) Compendial / regulatory standards (USP <621>, EP 2.2.46, ISO/IEC 17025, ASTM E275, CLSI C62-A, ICH Q2(R1), FDA 21 CFR, DIN 12878, AOAC 999.07, EPA Method 8330)
 * 3) pH values (pH 7.0, pH 0–14)
 * 4) Numeric values paired with scientific units or explicit ± tolerances
 */
const SCIENTIFIC_TOKEN_PATTERN =
  /(\*\*[^*\n]{1,120}\*\*)|(\b(?:USP\s*<\d+[A-Za-z0-9.-]*>|EP\s+\d+(?:\.\d+){1,3}|ISO(?:\/IEC)?\s+\d+(?:-\d+)?|ASTM\s+[A-Z]?\d+(?:-\d+)?|CLSI\s+[A-Z0-9-]+|ICH\s+Q\d+[A-Z]?(?:\/[A-Z])?(?:\(R\d+\))?|FDA\s+21\s+CFR(?:\s+Part\s+\d+)?|DIN\s+\d+(?:-\d+)?|AOAC\s+\d+(?:\.\d+)?|EPA\s+(?:Method\s+)?\d+(?:\.\d+)?)\b)|(\bpH\s*\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\b)|((?<![A-Za-z0-9_])(?:[±≤≥<>~+\-]?\s*\d{1,4}(?:[.,]\d+)?(?:\s*[–-]\s*[+\-]?\d{1,4}(?:[.,]\d+)?)?\s*(?:°C|MΩ·cm|µS\/cm|mL\/min|µL\/min|L\/min|µg\/mL|ng\/mL|mg\/L|EU\/mL|pg\s*C\/s(?:ec)?|kPa|MPa|mbar|Pa|bar|psi|rpm|kHz|Hz|kDa|Da|ppb|ppm|nm|µm|mm|cm|mL|µL|kV|mA|%|(?:\b[mLVW]\b))|±\s*\d{1,4}(?:[.,]\d+)?)(?![A-Za-z0-9_]))/g;

const STANDARD_BADGE_CLASS =
  'inline-flex items-center px-1.5 py-[1px] mx-0.5 rounded-md bg-teal-500/10 dark:bg-teal-400/12 border border-teal-500/25 dark:border-teal-400/25 text-teal-800 dark:text-teal-200 font-semibold font-mono text-[0.84em] leading-snug align-baseline whitespace-nowrap [unicode-bidi:isolate]';

const NUMERIC_UNIT_CLASS =
  'font-semibold tabular-nums text-[#0F2B46] dark:text-teal-200 whitespace-nowrap [unicode-bidi:isolate]';

const LEAD_BOLD_CLASS =
  'font-semibold text-slate-900 dark:text-slate-50';

function splitLeadInLabel(input: string): { lead: string | null; rest: string } {
  const match = input.match(/^([^:\n]{2,64}):(\s+[\s\S]+)$/);
  if (!match) return { lead: null, rest: input };

  const candidate = match[1].trim();
  // Avoid matching equations like "A = ε · b · c" or ratios/URLs or overly long phrases
  if (candidate.includes('=') || candidate.includes('http') || candidate.split(/\s+/).length > 8) {
    return { lead: null, rest: input };
  }
  return { lead: `${candidate}:`, rest: match[2] };
}

function renderTokenizedSegments(
  input: string,
  keyPrefix: string,
  maxStandardBadges: number,
  maxNumericHighlights: number
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const regex = new RegExp(SCIENTIFIC_TOKEN_PATTERN.source, 'g');
  let lastIndex = 0;
  let stdCount = 0;
  let numCount = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    const start = match.index;
    const raw = match[0];

    if (start > lastIndex) {
      nodes.push(input.slice(lastIndex, start));
    }

    const boldGroup = match[1];
    const standardGroup = match[2];
    const phGroup = match[3];
    const numericGroup = match[4];

    if (boldGroup) {
      const inner = boldGroup.slice(2, -2);
      nodes.push(
        <strong key={`${keyPrefix}-b-${start}`} className={LEAD_BOLD_CLASS}>
          {renderTokenizedSegments(inner, `${keyPrefix}-bi-${start}`, maxStandardBadges, maxNumericHighlights)}
        </strong>
      );
    } else if (standardGroup) {
      if (stdCount < maxStandardBadges) {
        stdCount += 1;
        nodes.push(
          <span
            key={`${keyPrefix}-std-${start}`}
            dir="ltr"
            className={STANDARD_BADGE_CLASS}
          >
            {standardGroup}
          </span>
        );
      } else {
        nodes.push(
          <span
            key={`${keyPrefix}-std-p-${start}`}
            dir="ltr"
            className="font-mono font-medium text-teal-800 dark:text-teal-300 whitespace-nowrap [unicode-bidi:isolate]"
          >
            {standardGroup}
          </span>
        );
      }
    } else if (phGroup || numericGroup) {
      const value = phGroup || numericGroup;
      if (numCount < maxNumericHighlights) {
        numCount += 1;
        nodes.push(
          <span
            key={`${keyPrefix}-num-${start}`}
            dir="ltr"
            className={NUMERIC_UNIT_CLASS}
          >
            {value.trim()}
          </span>
        );
        // Preserve leading whitespace captured by regex if present
        if (value.startsWith(' ')) {
          const leadSpaces = value.match(/^\s+/)?.[0] ?? '';
          nodes.splice(nodes.length - 1, 0, leadSpaces);
        }
        if (value.endsWith(' ')) {
          const trailSpaces = value.match(/\s+$/)?.[0] ?? '';
          nodes.push(trailSpaces);
        }
      } else {
        nodes.push(
          <span
            key={`${keyPrefix}-num-p-${start}`}
            dir="ltr"
            className="tabular-nums [unicode-bidi:isolate]"
          >
            {value}
          </span>
        );
      }
    } else {
      nodes.push(raw);
    }

    lastIndex = start + raw.length;
  }

  if (lastIndex < input.length) {
    nodes.push(input.slice(lastIndex));
  }

  return nodes;
}

/**
 * Safely renders scientific prose with restrained visual hierarchy:
 * - Soft bidi-isolated inline badges for compendial/ISO/ASTM/CLSI/ICH/FDA references
 * - Quiet navy/teal tabular numerals for values paired with scientific units
 * - Crisp bold styling for **markdown bold** phrases and optional list lead-in labels
 * No dangerouslySetInnerHTML, no italics, no colored underlines.
 */
export const RichScientificText: React.FC<RichScientificTextProps> = React.memo(({
  text,
  isAr = false,
  highlightLeadIn = false,
  maxStandardBadges = 4,
  maxNumericHighlights = 5,
  className = '',
}) => {
  if (!text) return null;

  const { lead, rest } = highlightLeadIn ? splitLeadInLabel(text) : { lead: null, rest: text };
  const renderedContent = renderTokenizedSegments(
    rest,
    'sci',
    maxStandardBadges,
    maxNumericHighlights
  );

  const bodyClass = `${isAr ? 'leading-7' : 'leading-relaxed'} ${className}`.trim();

  if (bodyClass) {
    return (
      <span className={bodyClass}>
        {lead && <strong className={LEAD_BOLD_CLASS}>{lead}</strong>}
        {renderedContent}
      </span>
    );
  }

  return (
    <>
      {lead && <strong className={LEAD_BOLD_CLASS}>{lead}</strong>}
      {renderedContent}
    </>
  );
});

RichScientificText.displayName = 'RichScientificText';
