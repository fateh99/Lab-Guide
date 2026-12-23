import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  RotateCcw,
  Layers,
  X,
  ChevronDown,
  ChevronUp,
  Info,
  Box,
  Cpu,
} from 'lucide-react';
import {
  buildProceduralPilotHplc,
  createSoftContactShadowPlane,
  loadExternalPilotGlb,
  PilotLoadedAssembly,
  PilotPartHandle,
  PilotPartMetadata,
} from '../utils/pilotHplcProceduralBuilder';

export interface Pilot3DInstrumentViewerProps {
  instrumentId: string;
  instrumentNameAr: string;
  instrumentNameEn: string;
  isArabic: boolean;
  isDarkMode: boolean;
  /** Optional external Low-Poly GLB URL (e.g. '/models/pilot-instrument.glb'). */
  modelUrl?: string;
  onEnterStructuralView?: () => void;
}

const DEFAULT_MODEL_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_PILOT_HPLC_GLB_URL
    ? String(import.meta.env.VITE_PILOT_HPLC_GLB_URL)
    : '';

const HIGHLIGHT_EMISSIVE = new THREE.Color(0x0d9488);
const HIGHLIGHT_INTENSITY = 0.48;

const HERO_CAMERA_POS = new THREE.Vector3(2.35, 1.82, 2.72);
const HERO_TARGET_POS = new THREE.Vector3(0, 1.02, 0);

function detectSoftwareRenderer(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('canvas');
    const gl = (probe.getContext('webgl2') ||
      probe.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const raw = ext
      ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '')
      : String(gl.getParameter(gl.RENDERER) || '');
    const isSoft = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(raw);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return isSoft;
  } catch {
    return false;
  }
}

function disposeObjectTree(root: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry && !geometries.has(mesh.geometry)) {
      geometries.add(mesh.geometry);
    }
    if (mesh.material) {
      const matList = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      matList.forEach((mat) => {
        if (!materials.has(mat)) {
          materials.add(mat);
          Object.values(mat).forEach((val) => {
            if (val && typeof val === 'object' && (val as THREE.Texture).isTexture) {
              textures.add(val as THREE.Texture);
            }
          });
        }
      });
    }
  });

  textures.forEach((t) => t.dispose());
  materials.forEach((m) => m.dispose());
  geometries.forEach((g) => g.dispose());
}

/**
 * Lightweight, On-Demand Three.js 3D Pilot Viewer (Scoped to `generic_hplc` ONLY).
 * - Single WebGL canvas, dynamic shadows disabled, DPR capped at 1.5
 * - Frameloop strictly on-demand (zero idle GPU/CPU drain)
 * - Programmatic 0%–100% exploded view with per-part touch/click selection
 * - Optional GLTF/GLB + Draco loader with procedural 3D HPLC fallback
 * - Strict unmount disposal (geometries, materials, textures, PMREM, controls, WebGL context)
 */
export const Pilot3DInstrumentViewer: React.FC<Pilot3DInstrumentViewerProps> = ({
  instrumentId,
  instrumentNameAr,
  instrumentNameEn,
  isArabic,
  isDarkMode,
  modelUrl = DEFAULT_MODEL_URL,
  onEnterStructuralView,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const applyThemeRef = useRef<((dark: boolean) => void) | null>(null);
  const resetViewRef = useRef<(() => void) | null>(null);
  const explodeTargetRef = useRef<number>(0);
  const selectedIdRef = useRef<string | null>(null);
  const applyHighlightRef = useRef<((id: string | null) => void) | null>(null);

  const [explodePercent, setExplodePercent] = useState<number>(0);
  const [selectedPart, setSelectedPart] = useState<PilotPartMetadata | null>(null);
  const [isDockCollapsed, setIsDockCollapsed] = useState<boolean>(false);
  const [sourceKind, setSourceKind] = useState<'procedural' | 'glb' | 'loading'>('loading');
  const [partCount, setPartCount] = useState<number>(0);
  const [triCount, setTriCount] = useState<number>(0);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState<number>(0);

  // Sync explode target smoothly into the on-demand render loop
  const handleExplodeChange = useCallback((nextVal: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(nextVal)));
    explodeTargetRef.current = clamped / 100;
    setExplodePercent(clamped);
    requestRenderRef.current?.();
  }, []);

  const handleToggleExplode = useCallback(() => {
    const next = explodePercent >= 50 ? 0 : 100;
    handleExplodeChange(next);
  }, [explodePercent, handleExplodeChange]);

  const handleResetView = useCallback(() => {
    resetViewRef.current?.();
  }, []);

  const handleClearSelection = useCallback(() => {
    selectedIdRef.current = null;
    setSelectedPart(null);
    applyHighlightRef.current?.(null);
    requestRenderRef.current?.();
  }, []);

  // Update scene colors when Dark/Light mode toggles without rebuilding WebGL
  useEffect(() => {
    applyThemeRef.current?.(isDarkMode);
  }, [isDarkMode]);

  // Core Three.js lifecycle — mounted once per viewer instance
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let rafId: number | null = null;
    let softTimerId: number | null = null;
    let contextLost = false;
    const abortController = new AbortController();

    const isSoftwareGl = detectSoftwareRenderer();
    const initialW = Math.max(container.clientWidth || 320, 1);
    const initialH = Math.max(container.clientHeight || 360, 1);
    const maxDpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'default',
        preserveDrawingBuffer: false,
      });
    } catch {
      setWebglError(
        isArabic
          ? 'تعذّر تهيئة محرك WebGL على هذا الجهاز.'
          : 'Unable to initialize WebGL on this device.'
      );
      setSourceKind('procedural');
      return;
    }

    renderer.setPixelRatio(maxDpr);
    renderer.setSize(initialW, initialH, false);
    renderer.shadowMap.enabled = false;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'none';
    canvas.setAttribute('aria-label', isArabic ? instrumentNameAr : instrumentNameEn);
    container.innerHTML = '';
    container.appendChild(canvas);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, initialW / initialH, 0.1, 40);
    camera.position.copy(HERO_CAMERA_POS);

    // Subtle procedural IBL reflections (RoomEnvironment) disposed on unmount
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Lightweight non-shadow lighting rig
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x334155, 1.15);
    scene.add(hemiLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.65);
    keyLight.position.set(3.8, 5.2, 4.0);
    keyLight.castShadow = false;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x99f6e4, 0.55);
    rimLight.position.set(-3.2, 2.8, -3.5);
    rimLight.castShadow = false;
    scene.add(rimLight);

    // Ground plane elements: soft radial contact shadow + subtle precision grid
    let contactShadow = createSoftContactShadowPlane(isDarkMode);
    scene.add(contactShadow);

    const buildGrid = (dark: boolean) => {
      const grid = new THREE.GridHelper(
        6,
        12,
        dark ? 0x1e3a4a : 0x94a3b8,
        dark ? 0x132033 : 0xd5dfe8
      );
      const mats = Array.isArray(grid.material) ? grid.material : [grid.material];
      mats.forEach((m) => {
        m.transparent = true;
        m.opacity = dark ? 0.5 : 0.6;
        m.depthWrite = false;
      });
      grid.position.y = 0;
      grid.name = '__lab_grid__';
      grid.userData.ignoreRaycast = true;
      return grid;
    };
    let floorGrid = buildGrid(isDarkMode);
    scene.add(floorGrid);

    const syncThemeVisuals = (dark: boolean) => {
      if (disposed) return;
      scene.background = new THREE.Color(dark ? 0x0b1220 : 0xf1f5f9);
      hemiLight.intensity = dark ? 1.05 : 1.25;
      keyLight.intensity = dark ? 1.55 : 1.75;
      scene.environmentIntensity = dark ? 0.68 : 0.8;

      // Replace contact shadow & grid cleanly so theme matches crisply
      scene.remove(contactShadow);
      disposeObjectTree(contactShadow);
      contactShadow = createSoftContactShadowPlane(dark);
      scene.add(contactShadow);

      scene.remove(floorGrid);
      disposeObjectTree(floorGrid);
      floorGrid = buildGrid(dark);
      scene.add(floorGrid);

      scheduleRender();
    };
    scene.background = new THREE.Color(isDarkMode ? 0x0b1220 : 0xf1f5f9);

    // OrbitControls tuned for smooth touch orbit + desktop mouse
    const controls = new OrbitControls(camera, canvas);
    controls.target.copy(HERO_TARGET_POS);
    controls.enableDamping = true;
    controls.dampingFactor = 0.085;
    controls.enablePan = false;
    controls.minDistance = 1.65;
    controls.maxDistance = 5.8;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.minPolarAngle = 0.14;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_ROTATE,
    };
    controls.update();

    // State tracked inside imperative loop
    let assembly: PilotLoadedAssembly | null = null;
    let partsById = new Map<string, PilotPartHandle>();
    let interactableMeshes: THREE.Mesh[] = [];
    const originalEmissiveMap = new Map<
      THREE.Material,
      { color: number; intensity: number }
    >();
    let currentExplode = explodeTargetRef.current;
    let resetAnimating = false;
    let lastTimestamp = performance.now();
    let renderScheduled = false;

    const applyHighlight = (partId: string | null) => {
      // Restore previously highlighted emissive colors
      originalEmissiveMap.forEach((saved, mat) => {
        const std = mat as THREE.MeshStandardMaterial;
        if (std.emissive) {
          std.emissive.setHex(saved.color);
          std.emissiveIntensity = saved.intensity;
        }
      });

      if (!partId) return;
      const handle = partsById.get(partId);
      if (!handle) return;

      handle.meshes.forEach((mesh) => {
        const matList = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        matList.forEach((mat) => {
          const std = mat as THREE.MeshStandardMaterial;
          if (!std.emissive) return;
          if (!originalEmissiveMap.has(mat)) {
            originalEmissiveMap.set(mat, {
              color: std.emissive.getHex(),
              intensity: std.emissiveIntensity ?? 0,
            });
          }
          // Skip tiny emissive status LEDs (already bright)
          if (std.emissiveIntensity > 0.75) return;
          std.emissive.copy(HIGHLIGHT_EMISSIVE);
          std.emissiveIntensity = HIGHLIGHT_INTENSITY;
        });
      });
    };
    applyHighlightRef.current = applyHighlight;

    const updateExplodePositions = (factor: number) => {
      if (!assembly) return;
      assembly.parts.forEach((part) => {
        part.object.position
          .copy(part.restPosition)
          .addScaledVector(part.explodeVector, factor);
      });
    };

    const scheduleRender = () => {
      if (disposed || contextLost || renderScheduled) return;
      if (document.hidden) return;
      renderScheduled = true;

      const run = () => {
        rafId = null;
        softTimerId = null;
        renderScheduled = false;
        if (disposed || contextLost) return;

        const now = performance.now();
        const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
        lastTimestamp = now;

        let needsMore = false;

        // 1. Damped explode transition
        const targetExplode = explodeTargetRef.current;
        if (Math.abs(currentExplode - targetExplode) > 0.001) {
          currentExplode = THREE.MathUtils.damp(currentExplode, targetExplode, 9.5, dt);
          updateExplodePositions(currentExplode);
          needsMore = true;
        } else if (currentExplode !== targetExplode) {
          currentExplode = targetExplode;
          updateExplodePositions(currentExplode);
        }

        // 2. Smooth Reset View camera transition
        if (resetAnimating) {
          camera.position.lerp(HERO_CAMERA_POS, Math.min(1, dt * 8));
          controls.target.lerp(HERO_TARGET_POS, Math.min(1, dt * 8));
          if (
            camera.position.distanceTo(HERO_CAMERA_POS) < 0.012 &&
            controls.target.distanceTo(HERO_TARGET_POS) < 0.012
          ) {
            camera.position.copy(HERO_CAMERA_POS);
            controls.target.copy(HERO_TARGET_POS);
            resetAnimating = false;
          } else {
            needsMore = true;
          }
        }

        // 3. OrbitControls damping (returns true when camera still moving)
        const controlsChanged = controls.update();
        if (controlsChanged) needsMore = true;

        renderer.render(scene, camera);

        if (needsMore && !disposed) {
          if (isSoftwareGl) {
            softTimerId = window.setTimeout(scheduleRender, 16);
          } else {
            scheduleRender();
          }
        }
      };

      rafId = window.requestAnimationFrame(run);
    };

    requestRenderRef.current = scheduleRender;
    applyThemeRef.current = syncThemeVisuals;
    resetViewRef.current = () => {
      resetAnimating = true;
      scheduleRender();
    };

    // Cancel camera reset animation immediately on user interaction
    const onControlsStart = () => {
      resetAnimating = false;
    };
    const onControlsChange = () => {
      scheduleRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    // Mount assembled geometry (external GLB if provided, else instant procedural fallback)
    const attachAssembly = (loaded: PilotLoadedAssembly) => {
      if (disposed) {
        disposeObjectTree(loaded.root);
        return;
      }
      if (assembly) {
        scene.remove(assembly.root);
        disposeObjectTree(assembly.root);
      }
      assembly = loaded;
      scene.add(loaded.root);

      partsById = new Map();
      interactableMeshes = [];
      loaded.parts.forEach((p) => {
        partsById.set(p.id, p);
        p.meshes.forEach((m) => interactableMeshes.push(m));
      });

      // Center framing target nicely on the vertical midpoint
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      loaded.boundingBox.getSize(size);
      loaded.boundingBox.getCenter(center);
      HERO_TARGET_POS.set(center.x, Math.max(center.y * 0.94, 0.65), center.z);
      controls.target.copy(HERO_TARGET_POS);
      controls.update();

      updateExplodePositions(currentExplode);
      if (selectedIdRef.current) {
        applyHighlight(selectedIdRef.current);
      }

      setSourceKind(loaded.source);
      setPartCount(loaded.parts.length);
      setTriCount(loaded.triangleCount);
      scheduleRender();
    };

    if (modelUrl && modelUrl.trim().length > 0) {
      setSourceKind('loading');
      loadExternalPilotGlb(modelUrl.trim(), undefined, abortController.signal)
        .then((loaded) => {
          if (!disposed) attachAssembly(loaded);
        })
        .catch(() => {
          if (!disposed && !abortController.signal.aborted) {
            attachAssembly(buildProceduralPilotHplc());
          }
        });
    } else {
      attachAssembly(buildProceduralPilotHplc());
    }

    // Raycasting tap/click handler (distinguishes quick tap from drag orbit)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    let downTime = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
      downTime = performance.now();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (disposed || !assembly) return;
      const moveDist = Math.hypot(e.clientX - downX, e.clientY - downY);
      const elapsed = performance.now() - downTime;
      // Ignore drags / long holds used for OrbitControls rotation
      if (moveDist > 6 || elapsed > 450) return;

      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactableMeshes, false);

      let pickedId: string | null = null;
      for (const hit of hits) {
        if (hit.object.userData?.ignoreRaycast) continue;
        if (typeof hit.object.userData?.pilotPartId === 'string') {
          pickedId = hit.object.userData.pilotPartId;
          break;
        }
      }

      if (pickedId) {
        const handle = partsById.get(pickedId);
        if (handle) {
          selectedIdRef.current = pickedId;
          setSelectedPart(handle.meta);
          applyHighlight(pickedId);
          scheduleRender();
          return;
        }
      }

      // Clicking empty canvas clears selection
      if (selectedIdRef.current !== null) {
        selectedIdRef.current = null;
        setSelectedPart(null);
        applyHighlight(null);
        scheduleRender();
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
    canvas.addEventListener('pointerup', onPointerUp, { passive: true });

    // ResizeObserver for crisp responsive sizing
    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const entry of entries) {
        const w = Math.max(Math.round(entry.contentRect.width), 1);
        const h = Math.max(Math.round(entry.contentRect.height), 1);
        const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
        renderer.setPixelRatio(dpr);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        scheduleRender();
      }
    });
    resizeObserver.observe(container);

    // Visibility pause/resume safety
    const onVisibilityChange = () => {
      if (!document.hidden) scheduleRender();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // WebGL context lost / restored handling
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setWebglError(
        isArabic
          ? 'تم فقدان سياق الرسوميات WebGL مؤقتاً.'
          : 'WebGL graphics context was temporarily lost.'
      );
    };
    const onContextRestored = () => {
      contextLost = false;
      setWebglError(null);
      scheduleRender();
    };
    canvas.addEventListener('webglcontextlost', onContextLost, false);
    canvas.addEventListener('webglcontextrestored', onContextRestored, false);

    // Initial render kick
    scheduleRender();

    // STRICT UNMOUNT CLEANUP — prevents WebGL leaks across repeated open/close cycles
    return () => {
      disposed = true;
      abortController.abort();

      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (softTimerId !== null) window.clearTimeout(softTimerId);

      requestRenderRef.current = null;
      applyThemeRef.current = null;
      resetViewRef.current = null;
      applyHighlightRef.current = null;

      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();

      originalEmissiveMap.clear();
      partsById.clear();
      interactableMeshes = [];

      if (assembly) {
        scene.remove(assembly.root);
        disposeObjectTree(assembly.root);
        assembly = null;
      }

      scene.remove(contactShadow);
      disposeObjectTree(contactShadow);

      scene.remove(floorGrid);
      disposeObjectTree(floorGrid);

      if (scene.environment) {
        scene.environment.dispose();
        scene.environment = null;
      }
      envTarget.dispose();

      scene.clear();
      renderer.renderLists.dispose();
      renderer.dispose();

      try {
        const gl = renderer.getContext();
        gl?.getExtension('WEBGL_lose_context')?.loseContext();
      } catch {
        // Ignore if context already released
      }

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
    // Intentionally keyed only by retryKey/instrumentId/modelUrl so UI toggles never recreate WebGL
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instrumentId, modelUrl, retryKey]);

  const partName = selectedPart
    ? isArabic
      ? selectedPart.nameAr
      : selectedPart.nameEn
    : '';
  const partRole = selectedPart
    ? isArabic
      ? selectedPart.roleAr
      : selectedPart.roleEn
    : '';
  const partSpecs = selectedPart
    ? isArabic
      ? selectedPart.specsAr
      : selectedPart.specsEn
    : '';

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      data-pilot-viewer="true"
      data-pilot-instrument={instrumentId}
      data-pilot-source={sourceKind}
      data-pilot-parts={partCount}
      data-pilot-triangles={triCount}
      data-pilot-exploded={explodePercent}
      className="relative w-full h-full min-h-[480px] overflow-hidden select-none bg-[#F1F5F9] dark:bg-[#0B1220]"
    >
      {/* Dedicated empty mount point for the single Three.js WebGL <canvas> */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Top minimal overlay strip (solid high-contrast, zero backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute top-3 inset-x-3 flex items-start justify-between gap-2 z-10">
        <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm">
          <Box className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
          <span className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[180px] sm:max-w-xs">
            {isArabic ? 'عارض 3D تجريبي — HPLC' : '3D Pilot Viewer — HPLC'}
          </span>
          <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-md bg-teal-500/12 text-teal-700 dark:text-teal-300 border border-teal-500/25 shrink-0">
            {sourceKind === 'glb'
              ? 'GLB'
              : sourceKind === 'loading'
                ? '...'
                : isArabic
                  ? 'إجرائي 3D'
                  : 'Procedural'}
          </span>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#131B2E] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-slate-700 dark:text-slate-200 border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-bold shadow-sm transition cursor-pointer"
          title={isArabic ? 'إعادة ضبط المنظور' : 'Reset View'}
        >
          <RotateCcw className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
          <span className="hidden sm:inline">
            {isArabic ? 'إعادة ضبط المنظور' : 'Reset View'}
          </span>
        </button>
      </div>

      {/* Selected sub-assembly bilingual info card */}
      {selectedPart && (
        <div
          role="dialog"
          aria-live="polite"
          className="absolute top-14 end-3 z-20 w-[min(320px,calc(100%-1.5rem))] rounded-2xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xl p-4 space-y-2.5"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0"
                style={{ backgroundColor: selectedPart.accentHex }}
              />
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {partName}
                </h4>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block mt-0.5">
                  {isArabic ? selectedPart.nameEn : selectedPart.nameAr}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClearSelection}
              aria-label={isArabic ? 'إغلاق البطاقة' : 'Close card'}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B] transition cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {partRole}
          </p>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
            <span className="text-[10px] font-mono font-semibold text-teal-700 dark:text-teal-300 truncate">
              {partSpecs}
            </span>
            {onEnterStructuralView && (
              <button
                type="button"
                onClick={onEnterStructuralView}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-600 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Cpu className="w-3 h-3" />
                <span>{isArabic ? 'التشريح' : 'Anatomy'}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Subtle tap hint above dock only when no part selected and dock expanded */}
      {!selectedPart && !webglError && (
        <div className="pointer-events-none hidden sm:flex absolute bottom-[92px] start-3 z-10 items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-[11px] text-slate-600 dark:text-slate-300 font-medium shadow-xs">
          <Info className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
          <span>
            {isArabic
              ? 'اسحب للتدوير • انقر على أي وحدة لمعرفة وظيفتها'
              : 'Drag to orbit • Tap any module to inspect its function'}
          </span>
        </div>
      )}

      {/* Consolidated Collapsible Bottom Control Dock (solid surface, zero backdrop-filter) */}
      <div className="absolute bottom-3 inset-x-3 z-10 flex justify-center pointer-events-none">
        <div className="pointer-events-auto w-full max-w-xl rounded-2xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-lg overflow-hidden">
          <div className="px-3.5 py-2 flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center gap-2 min-w-0">
              <Layers className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                {isArabic ? 'التفكيك وإعادة التركيب' : 'Exploded View'}
              </span>
              <span className="text-xs font-mono font-bold text-teal-600 dark:text-teal-400 tabular-nums">
                {explodePercent}%
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleToggleExplode}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-teal-600 hover:bg-teal-500 text-white transition cursor-pointer"
              >
                {explodePercent >= 50
                  ? isArabic
                    ? 'تجميع'
                    : 'Assemble'
                  : isArabic
                    ? 'تفكيك'
                    : 'Explode'}
              </button>
              <button
                type="button"
                onClick={() => setIsDockCollapsed((prev) => !prev)}
                aria-label={
                  isDockCollapsed
                    ? isArabic
                      ? 'إظهار التحكم'
                      : 'Expand controls'
                    : isArabic
                      ? 'إخفاء التحكم'
                      : 'Collapse controls'
                }
                className="p-1 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B] transition cursor-pointer"
              >
                {isDockCollapsed ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {!isDockCollapsed && (
            <div className="px-3.5 py-3 flex items-center gap-3">
              <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 w-7 text-center shrink-0">
                0%
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={explodePercent}
                onChange={(e) => handleExplodeChange(Number(e.target.value))}
                aria-label={
                  isArabic ? 'شريط تفكيك المجسم ثلاثي الأبعاد' : 'Exploded view slider'
                }
                className="flex-1 h-2 rounded-lg appearance-none bg-slate-200 dark:bg-slate-700 accent-teal-600 cursor-pointer"
              />
              <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 w-9 text-center shrink-0">
                100%
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Graceful WebGL initialization / context-lost error state */}
      {webglError && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-[#F1F5F9] dark:bg-[#0B1220] p-6 text-center">
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
            {webglError}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setWebglError(null);
                setRetryKey((k) => k + 1);
              }}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition cursor-pointer"
            >
              {isArabic ? 'إعادة المحاولة' : 'Retry 3D View'}
            </button>
            {onEnterStructuralView && (
              <button
                type="button"
                onClick={onEnterStructuralView}
                className="px-4 py-2 rounded-xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-slate-700 dark:text-slate-200 text-xs font-bold transition cursor-pointer"
              >
                {isArabic ? 'العودة للمخطط الهيكلي' : 'Open Anatomy Map'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
