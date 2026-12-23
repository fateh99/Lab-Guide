import * as THREE from 'three';

export interface CameraViewportInsets {
  /** Reserved height in CSS px for top floating bar/header. */
  topPx: number;
  /** Reserved height in CSS px for bottom control dock/slider. */
  bottomPx: number;
  /** Reserved horizontal breathing margin in CSS px on each side. */
  sidePx?: number;
}

export interface AutoFitCameraOptions {
  fovDeg: number;
  aspect: number;
  viewportHeightPx: number;
  viewportWidthPx?: number;
  insets: CameraViewportInsets;
  /** Normalized vector pointing from target toward camera. */
  viewDirection?: THREE.Vector3;
  /** Target fraction of the full viewport height (default ~0.62 = 62%). */
  targetHeightFill?: number;
  /** Max fraction of the open vertical gap between top & bottom UI overlays. */
  usableHeightMarginFactor?: number;
  /** Max fraction of the usable horizontal width. */
  targetWidthFill?: number;
}

export interface AutoFitCameraFrame {
  position: THREE.Vector3;
  target: THREE.Vector3;
  distance: number;
  /** Effective fraction of total viewport height occupied by the model (0..1). */
  effectiveHeightFill: number;
}

export interface ZoomLimits {
  minDistance: number;
  maxDistance: number;
}

export interface ExplodablePartBounds {
  restBox: THREE.Box3;
  /** World-space offset vector applied at 100% explode (factor = 1). */
  worldExplodeOffset: THREE.Vector3;
}

/**
 * Default flattering 3/4 hero viewing direction (preserved from the original HPLC pilot view).
 * Points FROM target TO camera.
 */
export const DEFAULT_HERO_VIEW_DIRECTION = new THREE.Vector3(2.35, 0.92, 2.72).normalize();

const _worldUp = new THREE.Vector3(0, 1, 0);
const _dir = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3();
const _center = new THREE.Vector3();
const _corner = new THREE.Vector3();
const _shifted = new THREE.Box3();
const _offset = new THREE.Vector3();
const _size = new THREE.Vector3();
const _sphere = new THREE.Sphere();

/**
 * Computes the combined world-space Box3 of an assembly at any explode factor (0..1)
 * using precomputed resting part boxes (zero traversal, safe in hot render/slider paths).
 */
export function computeExplodedBox(
  partBounds: ExplodablePartBounds[],
  explodeFactor: number,
  outBox: THREE.Box3 = new THREE.Box3()
): THREE.Box3 {
  outBox.makeEmpty();
  if (partBounds.length === 0) {
    outBox.set(new THREE.Vector3(-0.6, 0, -0.5), new THREE.Vector3(0.6, 2.2, 0.5));
    return outBox;
  }

  for (let i = 0; i < partBounds.length; i++) {
    const entry = partBounds[i];
    _shifted.copy(entry.restBox);
    _offset.copy(entry.worldExplodeOffset).multiplyScalar(explodeFactor);
    _shifted.translate(_offset);
    outBox.union(_shifted);
  }
  return outBox;
}

/**
 * Exact 8-corner perspective auto-fit framing helper.
 * Reusable across all Lab Guide instruments and arbitrary Box3 sizes:
 * - Fits the model comfortably at ~60%–65% of the visible height (and within portrait width)
 * - Shifts `target` so the model sits centered strictly in the clear space between top bar & bottom dock
 */
export function computeAutoFitCameraFrame(
  box: THREE.Box3,
  options: AutoFitCameraOptions
): AutoFitCameraFrame {
  const {
    fovDeg,
    aspect,
    viewportHeightPx,
    viewportWidthPx,
    insets,
    viewDirection = DEFAULT_HERO_VIEW_DIRECTION,
    targetHeightFill = 0.70,
    usableHeightMarginFactor = 0.96,
    targetWidthFill = 0.86,
  } = options;

  const safeH = Math.max(viewportHeightPx, 1);
  const safeAspect = Math.max(aspect, 0.35);

  const topFrac = THREE.MathUtils.clamp(insets.topPx / safeH, 0.04, 0.24);
  const bottomFrac = THREE.MathUtils.clamp(insets.bottomPx / safeH, 0.06, 0.32);
  const usableHeightFrac = Math.max(1 - topFrac - bottomFrac, 0.36);

  // Keep the model within ~60%–65% of total viewport height while preserving breathing room inside the UI gap
  const effectiveHeightFill = Math.min(
    targetHeightFill,
    usableHeightFrac * usableHeightMarginFactor
  );

  let effectiveWidthFill = targetWidthFill;
  if (viewportWidthPx && viewportWidthPx > 0 && insets.sidePx) {
    const sideFrac = THREE.MathUtils.clamp((insets.sidePx * 2) / viewportWidthPx, 0, 0.28);
    effectiveWidthFill = Math.min(targetWidthFill, 1 - sideFrac);
  }

  _dir.copy(viewDirection).normalize();
  if (Math.abs(_dir.dot(_worldUp)) > 0.98) {
    _right.set(1, 0, 0);
  } else {
    _right.crossVectors(_worldUp, _dir).normalize();
  }
  _up.crossVectors(_dir, _right).normalize();

  box.getCenter(_center);

  const vTan = Math.tan(THREE.MathUtils.degToRad(fovDeg * 0.5));
  const hTan = vTan * safeAspect;

  let reqDistH = 0;
  let reqDistW = 0;

  const xs = [box.min.x, box.max.x];
  const ys = [box.min.y, box.max.y];
  const zs = [box.min.z, box.max.z];

  for (let xi = 0; xi < 2; xi++) {
    for (let yi = 0; yi < 2; yi++) {
      for (let zi = 0; zi < 2; zi++) {
        _corner.set(xs[xi] - _center.x, ys[yi] - _center.y, zs[zi] - _center.z);
        const px = _corner.dot(_right);
        const py = _corner.dot(_up);
        const pz = _corner.dot(_dir);

        reqDistH = Math.max(reqDistH, pz + Math.abs(py) / (effectiveHeightFill * vTan));
        reqDistW = Math.max(reqDistW, pz + Math.abs(px) / (effectiveWidthFill * hTan));
      }
    }
  }

  const distance = Math.max(reqDistH, reqDistW, 0.5);

  // Shift look-at target slightly downward when bottom dock is taller than top bar,
  // pushing the instrument center cleanly into the open space between both overlays.
  const openCenterNdc = bottomFrac - topFrac;
  const targetShiftAlongUp = -openCenterNdc * distance * vTan;
  const target = _center.clone().addScaledVector(_up, targetShiftAlongUp);

  const position = target.clone().addScaledVector(_dir, distance);

  return {
    position,
    target,
    distance,
    effectiveHeightFill,
  };
}

/**
 * Computes safe OrbitControls min/max zoom distances from the assembled and 100%-exploded bounds.
 * - minDistance prevents mobile pinch-zoom from clipping inside instrument modules
 * - maxDistance leaves ample headroom even when exploded to 100% on narrow portrait screens
 */
export function computeRecommendedZoomLimits(
  assembledBox: THREE.Box3,
  explodedFitDistance: number
): ZoomLimits {
  assembledBox.getSize(_size);
  assembledBox.getBoundingSphere(_sphere);

  const maxDim = Math.max(_size.x, _size.y, _size.z, 0.5);
  const minDistance = Math.max(maxDim * 1.45, _sphere.radius * 2.35, 2.8);
  const maxDistance = Math.max(explodedFitDistance * 1.45, minDistance * 3.5);

  return {
    minDistance: Number(minDistance.toFixed(2)),
    maxDistance: Number(maxDistance.toFixed(2)),
  };
}
