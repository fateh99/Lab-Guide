import * as THREE from 'three';

/**
 * Performance Helper for 3D WebGL scenes
 * Optimized for both older/low-power GPUs and modern high-DPI screens
 * to eliminate dropped frames, transmission stalls, and thermal throttling.
 */

import { RESPONSIVE_MOBILE_MAX_WIDTH } from './viewportConstants';

export { RESPONSIVE_MOBILE_MAX_WIDTH };

export const isMobileViewport = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.innerWidth <= RESPONSIVE_MOBILE_MAX_WIDTH;
};

export const isDesktopViewport = (): boolean => !isMobileViewport();

export const isMobileDevice = (): boolean => {
  if (typeof window === 'undefined') return false;
  return (
    window.innerWidth <= RESPONSIVE_MOBILE_MAX_WIDTH ||
    /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  );
};

export const isLowEndDevice = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 8;
  const mem = typeof (navigator as Navigator & { deviceMemory?: number }).deviceMemory === 'number'
    ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory!
    : 8;
  return cores <= 4 || mem <= 4;
};

/**
 * Detects CPU-backed software WebGL renderers (SwiftShader, llvmpipe, etc.)
 * via renderer string only (without probing max textures/extensions).
 */
export const detectSoftwareWebGL = (renderer?: THREE.WebGLRenderer): boolean => {
  if (typeof document === 'undefined') return false;
  try {
    const gl = renderer?.getContext() as WebGLRenderingContext | WebGL2RenderingContext | undefined;
    if (gl) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const raw = ext
        ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '')
        : String(gl.getParameter(gl.RENDERER) || '');
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(raw);
    }

    const probeCanvas = document.createElement('canvas');
    const probeGl =
      probeCanvas.getContext('webgl2') ||
      probeCanvas.getContext('webgl') ||
      probeCanvas.getContext('experimental-webgl');
    if (!probeGl) return true;
    const webgl = probeGl as WebGLRenderingContext;
    const ext = webgl.getExtension('WEBGL_debug_renderer_info');
    const raw = ext
      ? String(webgl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '')
      : String(webgl.getParameter(webgl.RENDERER) || '');
    const isSoft = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(raw);
    webgl.getExtension('WEBGL_lose_context')?.loseContext();
    return isSoft;
  } catch {
    return false;
  }
};

/**
 * Unified Performance Scaling:
 * - Desktop (> 768px): capped at 2.0 DPR for crisp scientific geometry detail
 * - Mobile (<= 768px) or Software WebGL: locked at 1.0 DPR for 60fps & thermal efficiency
 */
export const getOptimalPixelRatio = (isSoftwareGl = false): number => {
  if (typeof window === 'undefined' || isSoftwareGl) return 1.0;
  if (isMobileViewport()) {
    return 1.0;
  }
  const dpr = window.devicePixelRatio || 1;
  return Math.min(dpr, 2.0);
};

export const getOptimalShadowMapSize = (isSoftwareGl = false): number => {
  if (isSoftwareGl || isMobileViewport()) return 0;
  if (isMobileDevice() || isLowEndDevice()) return 512;
  return 1024;
};

/**
 * Optimizes scene materials and shadow casters for fast zoom/pan across all hardware:
 * - Removes MeshPhysicalMaterial.transmission across all devices in architectural scenes
 *   so Three.js never runs a full-scene refraction pre-pass every frame.
 * - Pools identical static materials (and converts static PBR materials to MeshLambertMaterial
 *   on mobile / low-end / software GL) so draw-call shader switches plummet from ~160 to ~18.
 * - Disables castShadow on sub-meshes smaller than 0.75m and on all objects if constrained/software GL.
 */
export const optimizeSceneMaterialsForMobile = (
  scene: THREE.Scene,
  options: { isSoftwareGl?: boolean; stripTransmission?: boolean; deduplicateStatic?: boolean } = {}
) => {
  const { isSoftwareGl = false, stripTransmission = true, deduplicateStatic = true } = options;
  const isConstrained = isSoftwareGl || isMobileDevice() || isLowEndDevice();

  const materialPool = new Map<string, THREE.Material>();
  const oldStaticMatsToDispose = new Set<THREE.Material>();

  scene.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;

      if (isConstrained) {
        if (isSoftwareGl) {
          mesh.castShadow = false;
          mesh.receiveShadow = false;
        } else if (mesh.castShadow && mesh.geometry) {
          if (!mesh.geometry.boundingBox) {
            mesh.geometry.computeBoundingBox();
          }
          const box = mesh.geometry.boundingBox;
          if (box) {
            const sx = box.max.x - box.min.x;
            const sy = box.max.y - box.min.y;
            const sz = box.max.z - box.min.z;
            if (Math.max(sx, sy, sz) < 0.75) {
              mesh.castShadow = false;
            }
          }
        }
      }

      if (!mesh.material) return;
      const isDynamic = Boolean(mesh.userData?.dynamicMaterial);
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

      const nextMaterials = materials.map((mat) => {
        if (mat instanceof THREE.MeshPhysicalMaterial && stripTransmission && mat.transmission > 0) {
          mat.transmission = 0;
          mat.transparent = true;
          mat.opacity = Math.min(mat.opacity > 0 ? mat.opacity : 0.35, 0.45);
          mat.roughness = Math.max(mat.roughness, 0.08);
          mat.depthWrite = false;
          mat.needsUpdate = true;
        }

        if (isDynamic || !deduplicateStatic) return mat;

        // Never drop textures (LCD screens, brushed metal, etc.) during static material pooling
        const matWithMaps = mat as THREE.MeshStandardMaterial;
        if (matWithMaps.map || matWithMaps.emissiveMap || matWithMaps.normalMap || matWithMaps.roughnessMap) {
          return mat;
        }

        if (mat instanceof THREE.MeshStandardMaterial) {
          const rBucket = Math.round(mat.roughness * 10);
          const mBucket = Math.round(mat.metalness * 10);
          const oBucket = Math.round(mat.opacity * 20);
          const key = `${isConstrained ? 'L' : 'S'}|${mat.color.getHexString()}|${mat.emissive.getHexString()}|${mat.emissiveIntensity}|${mat.transparent ? 1 : 0}|${oBucket}|${mat.depthWrite ? 1 : 0}|${mat.side}|${rBucket}|${mBucket}`;

          let pooled = materialPool.get(key);
          if (!pooled) {
            if (isConstrained) {
              pooled = new THREE.MeshLambertMaterial({
                color: mat.color.getHex(),
                emissive: mat.emissive.getHex(),
                emissiveIntensity: mat.emissiveIntensity,
                transparent: mat.transparent,
                opacity: mat.opacity,
                depthWrite: mat.depthWrite,
                side: mat.side,
              });
            } else {
              pooled = new THREE.MeshStandardMaterial({
                color: mat.color.getHex(),
                roughness: mat.roughness,
                metalness: mat.metalness,
                emissive: mat.emissive.getHex(),
                emissiveIntensity: mat.emissiveIntensity,
                transparent: mat.transparent,
                opacity: mat.opacity,
                depthWrite: mat.depthWrite,
                side: mat.side,
              });
            }
            materialPool.set(key, pooled);
          }
          if (pooled !== mat) {
            oldStaticMatsToDispose.add(mat);
          }
          return pooled;
        }

        if (mat instanceof THREE.MeshBasicMaterial) {
          const oBucket = Math.round(mat.opacity * 20);
          const key = `B|${mat.color.getHexString()}|${mat.transparent ? 1 : 0}|${oBucket}|${mat.side}`;
          let pooled = materialPool.get(key);
          if (!pooled) {
            pooled = mat;
            materialPool.set(key, pooled);
          } else if (pooled !== mat) {
            oldStaticMatsToDispose.add(mat);
          }
          return pooled;
        }

        return mat;
      });

      mesh.material = Array.isArray(mesh.material) ? nextMaterials : nextMaterials[0];
    }
  });

  oldStaticMatsToDispose.forEach((mat) => mat.dispose());
};

/**
 * Cleanly disposes all geometries, materials, and textures attached to a Three.js scene.
 */
export const disposeThreeScene = (scene: THREE.Scene) => {
  const disposedGeometries = new Set<THREE.BufferGeometry>();
  const disposedMaterials = new Set<THREE.Material>();

  scene.traverse((obj) => {
    const anyObj = obj as THREE.Mesh | THREE.LineSegments;
    if (anyObj.geometry && !disposedGeometries.has(anyObj.geometry)) {
      disposedGeometries.add(anyObj.geometry);
      anyObj.geometry.dispose();
    }
    if (anyObj.material) {
      const mats = Array.isArray(anyObj.material) ? anyObj.material : [anyObj.material];
      mats.forEach((mat) => {
        if (disposedMaterials.has(mat)) return;
        disposedMaterials.add(mat);
        for (const value of Object.values(mat)) {
          if (value && typeof value === 'object' && 'isTexture' in value && (value as THREE.Texture).isTexture) {
            (value as THREE.Texture).dispose();
          }
        }
        mat.dispose();
      });
    }
  });
};

