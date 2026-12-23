import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import type {
  Instrument3DAssembly,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../types/instrument3DModel';

export const DEFAULT_DRACO_DECODER_PATH =
  'https://www.gstatic.com/draco/versioned/decoders/1.5.7/';

/**
 * Counts rendered triangles in any Three.js object hierarchy.
 */
export function countObjectTriangles(root: THREE.Object3D): number {
  let tris = 0;
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    const geom = mesh.geometry;
    if (geom.index) {
      tris += geom.index.count / 3;
    } else {
      const pos = geom.getAttribute('position');
      if (pos) tris += pos.count / 3;
    }
  });
  return Math.round(tris);
}

/**
 * Registers one independent named sub-assembly into a modular instrument root.
 * Disables dynamic shadows on every child mesh and tags `userData.partId` for raycasting.
 */
export function registerInstrumentPart(
  root: THREE.Group,
  group: THREE.Group,
  meta: Instrument3DPartMetadata,
  handles: Instrument3DPartHandle[]
) {
  group.name = meta.id;
  group.userData.pilotPartId = meta.id;
  const meshes: THREE.Mesh[] = [];
  group.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.userData.pilotPartId = meta.id;
      meshes.push(mesh);
    }
  });
  root.add(group);
  handles.push({
    id: meta.id,
    object: group,
    meta,
    restPosition: group.position.clone(),
    explodeVector: new THREE.Vector3(...meta.explodeOffset),
    meshes,
  });
}

/**
 * Creates a soft baked radial contact shadow plane at y = 0.002
 * (zero dynamic shadow maps — ultra-fast on mobile WebGL).
 */
export function createSoftContactShadowPlane(isDarkMode: boolean): THREE.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
    const alphaCore = isDarkMode ? 0.58 : 0.28;
    const alphaMid = isDarkMode ? 0.26 : 0.12;
    grad.addColorStop(0, `rgba(2, 6, 23, ${alphaCore})`);
    grad.addColorStop(0.55, `rgba(2, 6, 23, ${alphaMid})`);
    grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(2.65, 2.25);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  });
  const plane = new THREE.Mesh(geo, mat);
  plane.position.set(0, 0.002, 0);
  plane.name = '__contact_shadow__';
  plane.userData.ignoreRaycast = true;
  return plane;
}

function matchGlbNameToMeta(
  rawName: string,
  index: number,
  offset: [number, number, number],
  partsMeta?: Record<string, Instrument3DPartMetadata>
): Instrument3DPartMetadata {
  const lower = rawName.toLowerCase();

  if (partsMeta) {
    // Exact key match first
    if (partsMeta[rawName]) {
      return { ...partsMeta[rawName], id: rawName, explodeOffset: offset };
    }
    // Partial keyword match against provided metadata keys/names
    for (const [key, entry] of Object.entries(partsMeta)) {
      const normalizedKey = key.toLowerCase();
      if (lower.includes(normalizedKey) || normalizedKey.includes(lower)) {
        return { ...entry, id: rawName, explodeOffset: offset };
      }
      const tokens = normalizedKey.split('_').filter((t) => t.length >= 3);
      if (tokens.some((tok) => lower.includes(tok))) {
        return { ...entry, id: rawName, explodeOffset: offset };
      }
    }
  }

  const cleanLabel = rawName.replace(/[_-]+/g, ' ').trim() || `Sub-Assembly ${index + 1}`;
  return {
    id: rawName || `part_${index}`,
    nameAr: `الوحدة الفرعية: ${cleanLabel}`,
    nameEn: cleanLabel,
    roleAr:
      'جزء فرعي مستقل من المجسم ثلاثي الأبعاد المستورد (GLB). يمكنك فحصه وتفكيكه عبر الشريط أدناه.',
    roleEn:
      'Independent sub-assembly from the imported GLB model. Inspect and explode it using the slider below.',
    specsAr: 'مجسم GLB خارجي منخفض المضلعات',
    specsEn: 'External Low-Poly GLB Sub-Mesh',
    accentHex: '#0D9488',
    explodeOffset: offset,
  };
}

export interface LoadInstrumentGlbOptions {
  dracoDecoderPath?: string;
  partsMeta?: Record<string, Instrument3DPartMetadata>;
  signal?: AbortSignal;
  targetMaxDimension?: number;
}

/**
 * Shared GLTF/GLB + Draco loader for all instruments in Lab Guide.
 * - Normalizes scale and grounds min.y cleanly to y = 0
 * - Derives programmatic outward/vertical explode offsets for every named sub-mesh
 * - Always disposes DRACOLoader immediately on resolve, error, or abort
 */
export function loadInstrumentGlb(
  url: string,
  options: LoadInstrumentGlbOptions = {}
): Promise<Instrument3DAssembly> {
  const {
    dracoDecoderPath = DEFAULT_DRACO_DECODER_PATH,
    partsMeta,
    signal,
    targetMaxDimension = 2.15,
  } = options;

  return new Promise((resolve, reject) => {
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(dracoDecoderPath);

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    const cleanupLoader = () => {
      dracoLoader.dispose();
    };

    if (signal?.aborted) {
      cleanupLoader();
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    const onAbort = () => {
      cleanupLoader();
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });

    loader.load(
      url,
      (gltf) => {
        signal?.removeEventListener('abort', onAbort);
        cleanupLoader();

        const root = gltf.scene;
        root.name = 'instrument_3d_glb';

        // Normalize scale & ground min.y at y = 0
        root.updateMatrixWorld(true);
        const rawBox = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        rawBox.getSize(size);
        rawBox.getCenter(center);
        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const scale = targetMaxDimension / maxDim;

        root.scale.setScalar(scale);
        root.position.set(-center.x * scale, -rawBox.min.y * scale, -center.z * scale);
        root.updateMatrixWorld(true);

        const normBox = new THREE.Box3().setFromObject(root);
        const normCenter = new THREE.Vector3();
        normBox.getCenter(normCenter);

        const candidates: THREE.Object3D[] =
          root.children.length > 1
            ? root.children
            : root.children.length === 1 && root.children[0].children.length > 1
              ? root.children[0].children
              : [];

        const partsToUse: THREE.Object3D[] = [];
        if (candidates.length > 0) {
          candidates.forEach((c) => partsToUse.push(c));
        } else {
          root.traverse((obj) => {
            if ((obj as THREE.Mesh).isMesh) partsToUse.push(obj);
          });
        }

        const handles: Instrument3DPartHandle[] = [];
        partsToUse.forEach((obj, idx) => {
          const partBox = new THREE.Box3().setFromObject(obj);
          const partCenter = new THREE.Vector3();
          partBox.getCenter(partCenter);
          const dir = partCenter.sub(normCenter);
          if (dir.lengthSq() < 1e-5) {
            dir.set((idx % 2 === 0 ? -1 : 1) * 0.4, 0.35 + idx * 0.12, 0);
          } else {
            dir.normalize().multiplyScalar(0.75);
            dir.y = Math.max(-0.35, dir.y * 1.15);
          }
          // Convert world offset back into root's local scaled frame so position math stays exact
          const localOffset: [number, number, number] = [
            dir.x / scale,
            dir.y / scale,
            dir.z / scale,
          ];
          const meta = matchGlbNameToMeta(
            obj.name || `part_${idx + 1}`,
            idx,
            localOffset,
            partsMeta
          );
          obj.userData.pilotPartId = meta.id;
          const meshes: THREE.Mesh[] = [];
          obj.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              const m = child as THREE.Mesh;
              m.castShadow = false;
              m.receiveShadow = false;
              m.userData.pilotPartId = meta.id;
              meshes.push(m);
            }
          });
          handles.push({
            id: meta.id,
            object: obj,
            meta,
            restPosition: obj.position.clone(),
            explodeVector: new THREE.Vector3(...localOffset),
            meshes,
          });
        });

        resolve({
          root,
          parts: handles,
          source: 'glb',
          triangleCount: countObjectTriangles(root),
          boundingBox: normBox,
        });
      },
      undefined,
      (error) => {
        signal?.removeEventListener('abort', onAbort);
        cleanupLoader();
        reject(error);
      }
    );
  });
}
