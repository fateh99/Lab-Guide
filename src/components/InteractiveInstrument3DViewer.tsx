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
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../types/instrument3DModel';
import {
  createSoftContactShadowPlane,
  loadInstrumentGlb,
} from '../utils/instrument3DGlbLoader';
import { getInstrument3DRegistryEntry } from '../utils/instrument3DRegistry';
import {
  computeAutoFitCameraFrame,
  computeExplodedBox,
  computeRecommendedZoomLimits,
  DEFAULT_HERO_VIEW_DIRECTION,
  ExplodablePartBounds,
} from '../utils/cameraAutoFit';

export interface InteractiveInstrument3DViewerProps {
  instrumentId: string;
  instrumentNameAr: string;
  instrumentNameEn: string;
  isArabic: boolean;
  isDarkMode: boolean;
  onEnterStructuralView?: () => void;
}

const HIGHLIGHT_EMISSIVE = new THREE.Color(0x0d9488);
const HIGHLIGHT_INTENSITY = 0.48;

const DEFAULT_CAMERA_FOV_DEG = 36;
const TOP_BAR_INSET_PX = 62;
const BOTTOM_DOCK_EXPANDED_INSET_PX = 116;
const BOTTOM_DOCK_COLLAPSED_INSET_PX = 68;
const SIDE_MARGIN_INSET_PX = 20;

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
 * Shared, Reusable, On-Demand Three.js 3D Viewer for all registered Lab Guide instruments.
 * - Single WebGL canvas, dynamic shadows disabled, DPR capped at 1.5 (1.0 on software GL)
 * - Demand rendering only (zero idle RAF loop)
 * - Dynamic Box3/FOV/aspect Auto-Fit Framing & UI-inset centering
 * - Safe dynamic OrbitControls min/max zoom limits + Reset View + 0%–100% Exploded View
 * - Loads models strictly from `INSTRUMENT_3D_REGISTRY` (GLB/Draco with lazy procedural fallback)
 * - Strict unmount cleanup (`dispose` geometries/materials/textures/PMREM + `WEBGL_lose_context`)
 */
export const InteractiveInstrument3DViewer: React.FC<InteractiveInstrument3DViewerProps> = ({
  instrumentId,
  instrumentNameAr,
  instrumentNameEn,
  isArabic,
  isDarkMode,
  onEnterStructuralView,
}) => {
  const registryEntry = getInstrument3DRegistryEntry(instrumentId);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const applyThemeRef = useRef<((dark: boolean) => void) | null>(null);
  const resetViewRef = useRef<(() => void) | null>(null);
  const explodeTargetRef = useRef<number>(0);
  const onExplodeChangedRef = useRef<((factor: number) => void) | null>(null);
  const dockCollapsedRef = useRef<boolean>(false);
  const selectedIdRef = useRef<string | null>(null);
  const applyHighlightRef = useRef<((id: string | null) => void) | null>(null);

  const [explodePercent, setExplodePercent] = useState<number>(0);
  const [selectedPart, setSelectedPart] = useState<Instrument3DPartMetadata | null>(null);
  const [isDockCollapsed, setIsDockCollapsed] = useState<boolean>(false);
  const [sourceKind, setSourceKind] = useState<'procedural' | 'glb' | 'loading'>('loading');
  const [partCount, setPartCount] = useState<number>(0);
  const [triCount, setTriCount] = useState<number>(0);
  const [viewerError, setViewerError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState<number>(0);

  useEffect(() => {
    dockCollapsedRef.current = isDockCollapsed;
  }, [isDockCollapsed]);

  const handleExplodeChange = useCallback((nextVal: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(nextVal)));
    const factor = clamped / 100;
    explodeTargetRef.current = factor;
    setExplodePercent(clamped);
    onExplodeChangedRef.current?.(factor);
    requestRenderRef.current?.();
  }, []);

  const handleToggleExplode = useCallback(() => {
    handleExplodeChange(explodePercent >= 50 ? 0 : 100);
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

  useEffect(() => {
    applyThemeRef.current?.(isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const entry = getInstrument3DRegistryEntry(instrumentId);
    if (!entry) {
      setViewerError(
        isArabic
          ? 'لا يوجد مجسم ثلاثي الأبعاد مسجّل لهذا الجهاز بعد.'
          : 'No interactive 3D model is registered for this instrument yet.'
      );
      setSourceKind('procedural');
      return;
    }

    // Reset per-instrument UI state cleanly when switching instruments
    explodeTargetRef.current = 0;
    selectedIdRef.current = null;
    setExplodePercent(0);
    setSelectedPart(null);
    setViewerError(null);
    setSourceKind('loading');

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
      setViewerError(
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

    // Camera preset resolved dynamically from registry or lazy model module
    let activePreset: Instrument3DCameraPreset = entry.cameraPreset ?? {};
    const getHeroDirection = () =>
      activePreset.viewDirection
        ? new THREE.Vector3(...activePreset.viewDirection).normalize()
        : DEFAULT_HERO_VIEW_DIRECTION;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      activePreset.fovDeg ?? DEFAULT_CAMERA_FOV_DEG,
      initialW / initialH,
      0.1,
      60
    );
    camera.position.copy(getHeroDirection()).multiplyScalar(7.0);

    // Subtle procedural IBL reflections (RoomEnvironment) disposed strictly on unmount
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

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(0, 1.0, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.085;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 16.5;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.minPolarAngle = 0.14;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_ROTATE,
    };
    controls.update();

    let assembly: Instrument3DAssembly | null = null;
    let partsById = new Map<string, Instrument3DPartHandle>();
    let partBounds: ExplodablePartBounds[] = [];
    const assembledBox = new THREE.Box3();
    const tempExplodeBox = new THREE.Box3();
    const tempViewDir = new THREE.Vector3();
    const tempParentScale = new THREE.Vector3();
    let interactableMeshes: THREE.Mesh[] = [];
    const originalEmissiveMap = new Map<
      THREE.Material,
      { color: number; intensity: number }
    >();
    let currentExplode = 0;
    let cameraAnimating = false;
    let userHasManuallyMovedCamera = false;
    const cameraGoalPos = new THREE.Vector3();
    const cameraGoalTarget = new THREE.Vector3();
    let lastTimestamp = performance.now();
    let renderScheduled = false;

    const getViewportSize = () => ({
      width: Math.max(container.clientWidth || initialW, 1),
      height: Math.max(container.clientHeight || initialH, 1),
    });

    const getOverlayInsets = () => ({
      topPx: TOP_BAR_INSET_PX,
      bottomPx: dockCollapsedRef.current
        ? BOTTOM_DOCK_COLLAPSED_INSET_PX
        : BOTTOM_DOCK_EXPANDED_INSET_PX,
      sidePx: SIDE_MARGIN_INSET_PX,
    });

    const computeFrameFor = (explodeFactor: number, viewDir?: THREE.Vector3) => {
      const { width, height } = getViewportSize();
      const box = computeExplodedBox(partBounds, explodeFactor, tempExplodeBox);
      return computeAutoFitCameraFrame(box, {
        fovDeg: camera.fov,
        aspect: width / height,
        viewportHeightPx: height,
        viewportWidthPx: width,
        insets: getOverlayInsets(),
        viewDirection: viewDir ?? getHeroDirection(),
        targetHeightFill: activePreset.targetHeightFill ?? 0.70,
        usableHeightMarginFactor: activePreset.usableHeightMarginFactor ?? 0.96,
        targetWidthFill: activePreset.targetWidthFill ?? 0.86,
      });
    };

    const syncZoomLimits = () => {
      if (partBounds.length === 0) return;
      const explodedHeroFrame = computeFrameFor(1, getHeroDirection());
      const limits = computeRecommendedZoomLimits(assembledBox, explodedHeroFrame.distance);
      controls.minDistance = limits.minDistance;
      controls.maxDistance = limits.maxDistance;
      camera.far = Math.max(60, limits.maxDistance * 3.5);
      camera.updateProjectionMatrix();

      container.parentElement?.setAttribute('data-3d-min-dist', String(limits.minDistance));
      container.parentElement?.setAttribute('data-3d-max-dist', String(limits.maxDistance));
    };

    const publishCameraMetrics = (distance: number, target: THREE.Vector3) => {
      const host = container.parentElement;
      if (!host) return;
      host.setAttribute('data-3d-distance', distance.toFixed(2));
      host.setAttribute('data-3d-target-y', target.y.toFixed(2));
    };

    const applyHighlight = (partId: string | null) => {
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

        // 2. Smooth Reset View / Explode auto-fit camera transition
        if (cameraAnimating) {
          const alpha = 1 - Math.exp(-8 * dt);
          camera.position.lerp(cameraGoalPos, alpha);
          controls.target.lerp(cameraGoalTarget, alpha);
          if (
            camera.position.distanceTo(cameraGoalPos) < 0.015 &&
            controls.target.distanceTo(cameraGoalTarget) < 0.015
          ) {
            camera.position.copy(cameraGoalPos);
            controls.target.copy(cameraGoalTarget);
            cameraAnimating = false;
          } else {
            needsMore = true;
          }
        }

        // 3. OrbitControls damping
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
      if (partBounds.length === 0) return;
      syncZoomLimits();
      const frame = computeFrameFor(explodeTargetRef.current, getHeroDirection());
      cameraGoalPos.copy(frame.position);
      cameraGoalTarget.copy(frame.target);
      cameraAnimating = true;
      userHasManuallyMovedCamera = false;
      publishCameraMetrics(frame.distance, frame.target);
      scheduleRender();
    };
    onExplodeChangedRef.current = (factor: number) => {
      if (partBounds.length === 0) return;
      tempViewDir.subVectors(camera.position, controls.target);
      if (tempViewDir.lengthSq() < 1e-4) {
        tempViewDir.copy(getHeroDirection());
      } else {
        tempViewDir.normalize();
      }
      const frame = computeFrameFor(factor, tempViewDir);
      cameraGoalPos.copy(frame.position);
      cameraGoalTarget.copy(frame.target);
      cameraAnimating = true;
      publishCameraMetrics(frame.distance, frame.target);
    };

    const onControlsStart = () => {
      cameraAnimating = false;
      userHasManuallyMovedCamera = true;
    };
    const onControlsChange = () => {
      scheduleRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    const attachAssembly = (loaded: Instrument3DAssembly, modulePreset?: Instrument3DCameraPreset) => {
      if (disposed) {
        disposeObjectTree(loaded.root);
        return;
      }
      if (assembly) {
        scene.remove(assembly.root);
        disposeObjectTree(assembly.root);
      }

      if (modulePreset || entry.cameraPreset) {
        activePreset = { ...modulePreset, ...entry.cameraPreset };
        if (activePreset.fovDeg) {
          camera.fov = activePreset.fovDeg;
          camera.updateProjectionMatrix();
        }
      }

      assembly = loaded;
      scene.add(loaded.root);

      partsById = new Map();
      interactableMeshes = [];
      partBounds = [];

      loaded.parts.forEach((p) => {
        p.object.position.copy(p.restPosition);
      });
      loaded.root.updateMatrixWorld(true);

      loaded.parts.forEach((p) => {
        partsById.set(p.id, p);
        p.meshes.forEach((m) => interactableMeshes.push(m));

        const restBox = new THREE.Box3().setFromObject(p.object);
        const worldExplodeOffset = p.explodeVector.clone();
        if (p.object.parent) {
          tempParentScale.setFromMatrixScale(p.object.parent.matrixWorld);
          worldExplodeOffset.multiply(tempParentScale);
        }
        partBounds.push({ restBox, worldExplodeOffset });
      });

      computeExplodedBox(partBounds, 0, assembledBox);
      syncZoomLimits();

      const initialFrame = computeFrameFor(currentExplode, getHeroDirection());
      camera.position.copy(initialFrame.position);
      controls.target.copy(initialFrame.target);
      cameraGoalPos.copy(initialFrame.position);
      cameraGoalTarget.copy(initialFrame.target);
      controls.update();
      publishCameraMetrics(initialFrame.distance, initialFrame.target);

      updateExplodePositions(currentExplode);
      if (selectedIdRef.current) {
        applyHighlight(selectedIdRef.current);
      }

      setSourceKind(loaded.source);
      setPartCount(loaded.parts.length);
      setTriCount(loaded.triangleCount);
      scheduleRender();
    };

    // Load registered model dynamically (optional GLB first, then lazy procedural fallback)
    const loadRegisteredModel = async () => {
      try {
        if (entry.glbUrl && entry.glbUrl.trim().length > 0) {
          try {
            const glbAssembly = await loadInstrumentGlb(entry.glbUrl.trim(), {
              dracoDecoderPath: entry.dracoDecoderPath,
              partsMeta: entry.partsMeta,
              signal: abortController.signal,
            });
            if (!disposed) {
              attachAssembly(glbAssembly, entry.cameraPreset);
              return;
            }
          } catch {
            if (abortController.signal.aborted || disposed) return;
            // Seamlessly fall back to procedural model if GLB is unavailable
          }
        }

        const mod = await entry.loadProcedural();
        if (disposed || abortController.signal.aborted) return;
        const proceduralAssembly = mod.build();
        attachAssembly(proceduralAssembly, mod.cameraPreset);
      } catch {
        if (!disposed && !abortController.signal.aborted) {
          setViewerError(
            isArabic
              ? 'تعذّر تحميل ملف المجسم ثلاثي الأبعاد.'
              : 'Failed to load the 3D instrument model.'
          );
          setSourceKind('procedural');
        }
      }
    };

    void loadRegisteredModel();

    // Tap/click raycasting (distinguishes quick tap from orbit drag)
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

      if (selectedIdRef.current !== null) {
        selectedIdRef.current = null;
        setSelectedPart(null);
        applyHighlight(null);
        scheduleRender();
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
    canvas.addEventListener('pointerup', onPointerUp, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const resizeEntry of entries) {
        const w = Math.max(Math.round(resizeEntry.contentRect.width), 1);
        const h = Math.max(Math.round(resizeEntry.contentRect.height), 1);
        const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
        renderer.setPixelRatio(dpr);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();

        if (partBounds.length > 0) {
          syncZoomLimits();
          if (!userHasManuallyMovedCamera && !cameraAnimating) {
            const fit = computeFrameFor(explodeTargetRef.current, getHeroDirection());
            camera.position.copy(fit.position);
            controls.target.copy(fit.target);
            cameraGoalPos.copy(fit.position);
            cameraGoalTarget.copy(fit.target);
            controls.update();
            publishCameraMetrics(fit.distance, fit.target);
          } else {
            const curDist = camera.position.distanceTo(controls.target);
            if (curDist < controls.minDistance || curDist > controls.maxDistance) {
              const clamped = THREE.MathUtils.clamp(
                curDist,
                controls.minDistance,
                controls.maxDistance
              );
              tempViewDir.subVectors(camera.position, controls.target).normalize();
              camera.position.copy(controls.target).addScaledVector(tempViewDir, clamped);
              controls.update();
            }
          }
        }
        scheduleRender();
      }
    });
    resizeObserver.observe(container);

    const onVisibilityChange = () => {
      if (!document.hidden) scheduleRender();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setViewerError(
        isArabic
          ? 'تم فقدان سياق الرسوميات WebGL مؤقتاً.'
          : 'WebGL graphics context was temporarily lost.'
      );
    };
    const onContextRestored = () => {
      contextLost = false;
      setViewerError(null);
      scheduleRender();
    };
    canvas.addEventListener('webglcontextlost', onContextLost, false);
    canvas.addEventListener('webglcontextrestored', onContextRestored, false);

    scheduleRender();

    // STRICT UNMOUNT CLEANUP — zero WebGL or memory leaks across repeated open/close cycles
    return () => {
      disposed = true;
      abortController.abort();

      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (softTimerId !== null) window.clearTimeout(softTimerId);

      requestRenderRef.current = null;
      applyThemeRef.current = null;
      resetViewRef.current = null;
      onExplodeChangedRef.current = null;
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
    // Intentionally keyed only by instrumentId & retryKey so UI toggles never recreate WebGL
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instrumentId, retryKey]);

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
      data-3d-viewer="true"
      data-3d-instrument={instrumentId}
      data-3d-source={sourceKind}
      data-3d-parts={partCount}
      data-3d-triangles={triCount}
      data-3d-exploded={explodePercent}
      className="flex flex-col w-full h-full min-h-[520px] overflow-hidden select-none bg-[#F1F5F9] dark:bg-[#0B1220]"
    >
      {/* 1. COMPACT TOP HEADER BAR (No redundant long instrument title) */}
      <div className="shrink-0 px-3 py-2 flex items-center justify-between gap-2 bg-white dark:bg-[#131B2E] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="inline-flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#0E1729] border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-extrabold text-slate-900 dark:text-white shrink-0">
            <Box className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
            <span>{isArabic ? '3D تفاعلي' : 'Interactive 3D'}</span>
          </span>
          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-teal-500/12 text-teal-700 dark:text-teal-300 border border-teal-500/25 shrink-0 whitespace-nowrap">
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
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0E1729] hover:bg-slate-100 dark:hover:bg-[#1E293B] text-slate-700 dark:text-slate-200 border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-bold shadow-xs transition cursor-pointer shrink-0"
          title={isArabic ? 'إعادة ضبط المنظور' : 'Reset View'}
        >
          <RotateCcw className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
          <span className="text-[11px] sm:text-xs whitespace-nowrap">
            {isArabic ? 'إعادة الضبط' : 'Reset'}
          </span>
        </button>
      </div>

      {/* 2. EXPLODED VIEW CONTROL BAR (Above canvas, visible immediately on open) */}
      <div className="shrink-0 px-3 pt-2.5 pb-2 bg-[#F1F5F9] dark:bg-[#0B1220]">
        <div className="rounded-2xl bg-white dark:bg-[#111C2D] border border-teal-500/30 dark:border-teal-400/25 shadow-xs overflow-hidden">
          <div
            className={`px-3 sm:px-4 py-2 flex items-center justify-between gap-2 ${
              !isDockCollapsed ? 'border-b border-teal-500/15 dark:border-teal-400/15' : ''
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Layers className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate">
                {isArabic ? 'التفكيك وإعادة التركيب' : 'Exploded View'}
              </span>
              <span className="px-1.5 py-0.5 rounded-md bg-teal-500/12 text-[11px] font-mono font-black text-teal-700 dark:text-teal-300 tabular-nums shrink-0 whitespace-nowrap">
                {explodePercent}%
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleToggleExplode}
                className="px-3 py-1 rounded-lg text-[11px] font-extrabold bg-teal-600 hover:bg-teal-500 text-white shadow-xs transition cursor-pointer whitespace-nowrap"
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
                      ? 'إظهار شريط التفكيك'
                      : 'Expand explode slider'
                    : isArabic
                      ? 'طي شريط التفكيك'
                      : 'Collapse explode slider'
                }
                className="p-1 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B] transition cursor-pointer"
              >
                {isDockCollapsed ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronUp className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {!isDockCollapsed && (
            <div className="px-3.5 sm:px-4 py-2.5 flex items-center gap-2.5 sm:gap-3 bg-teal-50/45 dark:bg-[#0E1826]/80">
              <span
                dir="ltr"
                className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300 tabular-nums shrink-0 whitespace-nowrap select-none"
              >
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
                className="flex-1 min-w-0 h-2 rounded-lg appearance-none bg-slate-200 dark:bg-slate-700 accent-teal-600 cursor-pointer"
              />
              <span
                dir="ltr"
                className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300 tabular-nums shrink-0 whitespace-nowrap select-none"
              >
                100%
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 3. CLEAN UNOBSTRUCTED THREE.JS CANVAS STAGE */}
      <div className="relative flex-1 min-h-[340px] w-full overflow-hidden">
        {/* Dedicated empty mount point for the single Three.js WebGL <canvas> */}
        <div ref={mountRef} className="w-full h-full" />

        {/* Selected sub-assembly bilingual info card */}
        {selectedPart && (
          <div
            role="dialog"
            aria-live="polite"
            className="absolute top-3 end-3 z-20 w-[min(320px,calc(100%-1.5rem))] rounded-2xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-xl p-4 space-y-2.5"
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

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
              <bdi
                dir="ltr"
                className="text-[10px] font-mono font-semibold text-teal-700 dark:text-teal-300 leading-snug break-words min-w-0 tabular-nums [unicode-bidi:isolate]"
              >
                {partSpecs}
              </bdi>
              {onEnterStructuralView && (
                <button
                  type="button"
                  onClick={onEnterStructuralView}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-600 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 ms-auto cursor-pointer"
                >
                  <Cpu className="w-3 h-3" />
                  <span>{isArabic ? 'التشريح' : 'Anatomy'}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Subtle tap hint on larger screens */}
        {!selectedPart && !viewerError && (
          <div className="pointer-events-none hidden sm:flex absolute bottom-3 start-3 z-10 items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] text-[11px] text-slate-600 dark:text-slate-300 font-medium shadow-xs">
            <Info className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
            <span>
              {isArabic
                ? 'اسحب للتدوير • انقر على أي وحدة لمعرفة وظيفتها'
                : 'Drag to orbit • Tap any module to inspect its function'}
            </span>
          </div>
        )}

        {/* Graceful loading indicator while lazy model chunk imports */}
        {sourceKind === 'loading' && !viewerError && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <div className="px-4 py-2.5 rounded-2xl bg-white dark:bg-[#131B2E] border border-[#E2E8F0] dark:border-[#1E293B] shadow-md flex items-center gap-2.5">
              <div className="w-4 h-4 rounded-full border-2 border-teal-500 border-t-transparent animate-spin" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {isArabic ? 'جاري تحميل المجسم 3D...' : 'Loading 3D model...'}
              </span>
            </div>
          </div>
        )}

        {/* Graceful WebGL / load error fallback */}
        {viewerError && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-[#F1F5F9] dark:bg-[#0B1220] p-6 text-center">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {viewerError}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setViewerError(null);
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
    </div>
  );
};
