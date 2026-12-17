import React from 'react';
import type { IsoModuleSpec } from './types';

/**
 * Pure isometric projection constants (30° engineering axonometric projection).
 * Zero SVG filters (<filter>, feGaussianBlur, drop-shadow) — depth is achieved strictly
 * via crisp 3-face shading, hairline blueprint outlines, and lightweight <linearGradient> fills.
 */
const COS30 = 0.8660254;
const SIN30 = 0.5;

export function isoProject(
  x: number,
  y: number,
  z: number,
  originX = 320,
  originY = 310
): [number, number] {
  const sx = originX + (x - y) * COS30;
  const sy = originY + (x + y) * SIN30 - z;
  return [Number(sx.toFixed(1)), Number(sy.toFixed(1))];
}

function pts(points: Array<[number, number]>): string {
  return points.map(([x, y]) => `${x},${y}`).join(' ');
}

export interface IsoPalette {
  bgPlate: string;
  gridLine: string;
  stroke: string;
  strokeSoft: string;
  activeStroke: string;
  topLight: string;
  leftMid: string;
  rightDark: string;
  metalTop: string;
  metalLeft: string;
  metalRight: string;
  darkTop: string;
  darkLeft: string;
  darkRight: string;
  glassFill: string;
  glassStroke: string;
  screenBg: string;
  accent: string;
  accentSoft: string;
  amber: string;
  textPrimary: string;
  textMuted: string;
}

export function getIsoPalette(isDarkMode: boolean): IsoPalette {
  if (isDarkMode) {
    return {
      bgPlate: '#0F172A',
      gridLine: 'rgba(148, 163, 184, 0.12)',
      stroke: '#64748B',
      strokeSoft: '#334155',
      activeStroke: '#0D9488',
      topLight: '#283548',
      leftMid: '#1E293B',
      rightDark: '#131C2E',
      metalTop: '#475569',
      metalLeft: '#334155',
      metalRight: '#1E293B',
      darkTop: '#1E293B',
      darkLeft: '#0F172A',
      darkRight: '#090F1D',
      glassFill: 'rgba(20, 184, 166, 0.16)',
      glassStroke: '#2DD4BF',
      screenBg: '#061522',
      accent: '#14B8A6',
      accentSoft: 'rgba(13, 148, 136, 0.24)',
      amber: '#F59E0B',
      textPrimary: '#E2E8F0',
      textMuted: '#94A3B8',
    };
  }
  return {
    bgPlate: '#EEF3F7',
    gridLine: 'rgba(15, 23, 42, 0.08)',
    stroke: '#334155',
    strokeSoft: '#94A3B8',
    activeStroke: '#0D9488',
    topLight: '#FFFFFF',
    leftMid: '#E2E8F0',
    rightDark: '#CBD5E1',
    metalTop: '#E2E8F0',
    metalLeft: '#CBD5E1',
    metalRight: '#94A3B8',
    darkTop: '#334155',
    darkLeft: '#1E293B',
    darkRight: '#0F172A',
    glassFill: 'rgba(13, 148, 136, 0.12)',
    glassStroke: '#0D9488',
    screenBg: '#0B1E2D',
    accent: '#0D9488',
    accentSoft: 'rgba(13, 148, 136, 0.14)',
    amber: '#D97706',
    textPrimary: '#0F172A',
    textMuted: '#475569',
  };
}

/** Shared lightweight SVG <defs> with simple linear gradients (ZERO filters/blurs) */
export const IsoBlueprintDefs: React.FC<{ isDarkMode: boolean; prefix?: string }> = ({
  isDarkMode,
  prefix = 'iso',
}) => (
  <defs>
    <linearGradient id={`${prefix}-body-top`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor={isDarkMode ? '#334155' : '#FFFFFF'} />
      <stop offset="100%" stopColor={isDarkMode ? '#243044' : '#F1F5F9'} />
    </linearGradient>
    <linearGradient id={`${prefix}-body-left`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor={isDarkMode ? '#1E293B' : '#E6EEF4'} />
      <stop offset="100%" stopColor={isDarkMode ? '#162032' : '#D5E0EA'} />
    </linearGradient>
    <linearGradient id={`${prefix}-body-right`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor={isDarkMode ? '#151E30' : '#CBD5E1'} />
      <stop offset="100%" stopColor={isDarkMode ? '#0F172A' : '#B4C3D4'} />
    </linearGradient>
    <linearGradient id={`${prefix}-accent-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#14B8A6" />
      <stop offset="100%" stopColor="#0D9488" />
    </linearGradient>
    <linearGradient id={`${prefix}-glass-grad`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor={isDarkMode ? '#2DD4BF' : '#14B8A6'} stopOpacity="0.26" />
      <stop offset="100%" stopColor={isDarkMode ? '#0D9488' : '#0F766E'} stopOpacity="0.08" />
    </linearGradient>
    <linearGradient id={`${prefix}-metal-cyl`} x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor={isDarkMode ? '#334155' : '#94A3B8'} />
      <stop offset="42%" stopColor={isDarkMode ? '#64748B' : '#F1F5F9'} />
      <stop offset="100%" stopColor={isDarkMode ? '#1E293B' : '#64748B'} />
    </linearGradient>
  </defs>
);

/** Isometric floor reference baseplate + clean blueprint axis marks */
export const IsoFloorPlate: React.FC<{
  isDarkMode: boolean;
  isExploded: boolean;
  originX?: number;
  originY?: number;
  size?: number;
}> = ({ isDarkMode, isExploded, originX = 320, originY = 345, size = 185 }) => {
  const pal = getIsoPalette(isDarkMode);
  const p1 = isoProject(-size, -size, 0, originX, originY);
  const p2 = isoProject(size, -size, 0, originX, originY);
  const p3 = isoProject(size, size, 0, originX, originY);
  const p4 = isoProject(-size, size, 0, originX, originY);

  const axisA1 = isoProject(-size - 16, 0, 0, originX, originY);
  const axisA2 = isoProject(size + 16, 0, 0, originX, originY);
  const axisB1 = isoProject(0, -size - 16, 0, originX, originY);
  const axisB2 = isoProject(0, size + 16, 0, originX, originY);

  return (
    <g aria-hidden="true">
      <polygon
        points={pts([p1, p2, p3, p4])}
        fill={pal.bgPlate}
        fillOpacity={isDarkMode ? 0.55 : 0.72}
        stroke={pal.strokeSoft}
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <line x1={axisA1[0]} y1={axisA1[1]} x2={axisA2[0]} y2={axisA2[1]} stroke={pal.gridLine} strokeWidth="1" />
      <line x1={axisB1[0]} y1={axisB1[1]} x2={axisB2[0]} y2={axisB2[1]} stroke={pal.gridLine} strokeWidth="1" />
      {isExploded && (
        <line
          x1={originX}
          y1={originY - 260}
          x2={originX}
          y2={originY + 10}
          stroke="#0D9488"
          strokeWidth="1"
          strokeDasharray="3 5"
          opacity="0.45"
        />
      )}
    </g>
  );
};

interface IsoBoxProps {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  topFill: string;
  leftFill: string;
  rightFill: string;
  stroke: string;
  strokeWidth?: number;
  originX?: number;
  originY?: number;
  opacity?: number;
}

/** Crisp 3-face isometric prism (only 3 SVG polygons) */
export const IsoBox: React.FC<IsoBoxProps> = ({
  x,
  y,
  z,
  w,
  d,
  h,
  topFill,
  leftFill,
  rightFill,
  stroke,
  strokeWidth = 1.25,
  originX = 320,
  originY = 345,
  opacity = 1,
}) => {
  const p = (px: number, py: number, pz: number) => isoProject(px, py, pz, originX, originY);

  // Top face (z + h)
  const top = [p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)];
  // Front-left face (y + d)
  const left = [p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)];
  // Front-right face (x + w)
  const right = [p(x + w, y, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x + w, y, z + h)];

  return (
    <g opacity={opacity}>
      <polygon points={pts(left)} fill={leftFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={pts(right)} fill={rightFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={pts(top)} fill={topFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </g>
  );
};

interface IsoCylinderProps {
  cx: number;
  cy: number;
  z: number;
  r: number;
  h: number;
  bodyFill: string;
  topFill: string;
  stroke: string;
  strokeWidth?: number;
  originX?: number;
  originY?: number;
  opacity?: number;
}

/** Clean vertical isometric cylinder (2 paths + 1 ellipse — minimal DOM nodes) */
export const IsoCylinder: React.FC<IsoCylinderProps> = ({
  cx,
  cy,
  z,
  r,
  h,
  bodyFill,
  topFill,
  stroke,
  strokeWidth = 1.2,
  originX = 320,
  originY = 345,
  opacity = 1,
}) => {
  const [bx, by] = isoProject(cx, cy, z, originX, originY);
  const [tx, ty] = isoProject(cx, cy, z + h, originX, originY);
  const rx = Number((r * 1.22).toFixed(1));
  const ry = Number((r * 0.7).toFixed(1));

  const bodyPath = `M ${tx - rx} ${ty} L ${bx - rx} ${by} A ${rx} ${ry} 0 0 0 ${bx + rx} ${by} L ${tx + rx} ${ty} Z`;

  return (
    <g opacity={opacity}>
      <path d={bodyPath} fill={bodyFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <ellipse cx={tx} cy={ty} rx={rx} ry={ry} fill={topFill} stroke={stroke} strokeWidth={strokeWidth} />
    </g>
  );
};

interface IsoFrontPanelProps {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  fill: string;
  stroke: string;
  strokeWidth?: number;
  originX?: number;
  originY?: number;
}

/** Flat panel lying flush on the front-left isometric plane (y constant) */
export const IsoFrontPanel: React.FC<IsoFrontPanelProps> = ({
  x,
  y,
  z,
  w,
  h,
  fill,
  stroke,
  strokeWidth = 1,
  originX = 320,
  originY = 345,
}) => {
  const p = (px: number, py: number, pz: number) => isoProject(px, py, pz, originX, originY);
  return (
    <polygon
      points={pts([p(x, y, z), p(x + w, y, z), p(x + w, y, z + h), p(x, y, z + h)])}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  );
};

/** Flat panel lying flush on the front-right isometric plane (x constant) */
export const IsoRightPanel: React.FC<{
  x: number;
  y: number;
  z: number;
  d: number;
  h: number;
  fill: string;
  stroke: string;
  strokeWidth?: number;
  originX?: number;
  originY?: number;
}> = ({ x, y, z, d, h, fill, stroke, strokeWidth = 1, originX = 320, originY = 345 }) => {
  const p = (px: number, py: number, pz: number) => isoProject(px, py, pz, originX, originY);
  return (
    <polygon
      points={pts([p(x, y, z), p(x, y + d, z), p(x, y + d, z + h), p(x, y, z + h)])}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  );
};

interface IsoModuleGroupProps {
  module: IsoModuleSpec;
  isExploded: boolean;
  isSelected: boolean;
  isDarkMode: boolean;
  onSelect: (module: IsoModuleSpec) => void;
  labelAnchor?: [number, number];
  children: React.ReactNode;
}

/**
 * Interactive semantic <g> wrapper for each major instrument sub-assembly.
 * - Uses pure CSS GPU `transform: translate3d(...)` with `0.5s cubic-bezier` transition for Exploded View.
 * - Highlights border strokes in Cyan (#0D9488) when clicked/selected (zero SVG filters).
 */
export const IsoModuleGroup: React.FC<IsoModuleGroupProps> = ({
  module,
  isExploded,
  isSelected,
  isDarkMode,
  onSelect,
  labelAnchor,
  children,
}) => {
  const [dx, dy] = isExploded ? module.explodeOffset : [0, 0];

  return (
    <g
      data-module-id={module.id}
      role="button"
      tabIndex={0}
      aria-label={`${module.nameEn} - ${module.nameAr}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(module);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          onSelect(module);
        }
      }}
      className={`iso-module-group cursor-pointer outline-none ${isSelected ? 'iso-module-selected' : ''}`}
      style={{
        transform: `translate3d(${dx}px, ${dy}px, 0px)`,
        transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'transform',
      }}
    >
      {children}

      {/* Clean technical index tag when exploded or selected (zero pill bubbles, crisp engineering callout) */}
      {(isExploded || isSelected) && labelAnchor && (
        <g pointerEvents="none">
          <circle
            cx={labelAnchor[0]}
            cy={labelAnchor[1]}
            r={isSelected ? 4.5 : 3.2}
            fill={isSelected ? '#0D9488' : isDarkMode ? '#14B8A6' : '#0F172A'}
          />
          <line
            x1={labelAnchor[0]}
            y1={labelAnchor[1]}
            x2={labelAnchor[0] + (labelAnchor[0] >= 320 ? 22 : -22)}
            y2={labelAnchor[1] - 12}
            stroke={isSelected ? '#0D9488' : isDarkMode ? '#64748B' : '#475569'}
            strokeWidth={isSelected ? 1.5 : 1}
          />
          <text
            x={labelAnchor[0] + (labelAnchor[0] >= 320 ? 26 : -26)}
            y={labelAnchor[1] - 9}
            textAnchor={labelAnchor[0] >= 320 ? 'start' : 'end'}
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fill={isSelected ? '#0D9488' : isDarkMode ? '#CBD5E1' : '#0F172A'}
          >
            {module.code}
          </text>
        </g>
      )}
    </g>
  );
};
