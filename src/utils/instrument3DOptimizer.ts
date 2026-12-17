import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GenericInstrument3DAssembly } from './instrument3DBuilderLoader';

export interface InstrumentOptimizeOptions {
  isConstrained: boolean; // true on mobile, low-end, or software WebGL
}

export interface InstrumentOptimizeStats {
  meshesBefore: number;
  meshesAfter: number;
  prunedMicroMeshes: number;
  mergedBatches: number;
}

/**
 * Normalizes a geometry for safe batching with mergeGeometries:
 * - Converts to non-indexed so indexed & non-indexed primitives merge seamlessly
 * - Bakes transform matrix relative to the target container
 * - Keeps only position + normal (+ uv when material uses textures)
 */
function prepareGeometryForMerge(
  source: THREE.BufferGeometry,
  relativeMatrix: THREE.Matrix4,
  needsUv: boolean
): THREE.BufferGeometry | null {
  if (!source.attributes.position || source.attributes.position.count === 0) {
    return null;
  }

  const g = source.index ? source.toNonIndexed() : source.clone();
  g.applyMatrix4(relativeMatrix);

  if (!g.attributes.normal) {
    g.computeVertexNormals();
  }

  const posCount = g.attributes.position.count;
  if (needsUv) {
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(posCount * 2), 2));
    }
  } else if (g.attributes.uv) {
    g.deleteAttribute('uv');
  }

  // Strip auxiliary attributes that frequently cause mergeGeometries attribute mismatches
  for (const attrName of Object.keys(g.attributes)) {
    if (attrName !== 'position' && attrName !== 'normal' && !(needsUv && attrName === 'uv')) {
      g.deleteAttribute(attrName);
    }
  }

  g.clearGroups();
  return g;
}

/**
 * Optimizes any procedural 3D instrument assembly for high FPS on desktop & mobile:
 * 1. Disables redundant real-time shadow flags (viewer uses crisp ground contact shadow disc).
 * 2. Downgrades expensive MeshPhysicalMaterial (transmission/clearcoat multi-pass shaders)
 *    to crisp MeshStandardMaterial (desktop) or MeshLambertMaterial (mobile/low-end),
 *    preserving all CanvasTexture displays and glass translucency.
 * 3. Prunes invisible sub-millimeter decorative micro-meshes (<1.5% of instrument diagonal).
 * 4. Merges static sibling/child meshes sharing the same material inside each module,
 *    preserving Exploded View module hierarchy, animated sub-parts, and hover inspection.
 */
export function optimizeInstrumentAssembly(
  assembly: GenericInstrument3DAssembly,
  options: InstrumentOptimizeOptions
): InstrumentOptimizeStats {
  const { isConstrained } = options;
  const root = assembly.group;
  root.updateMatrixWorld(true);

  let meshesBefore = 0;
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) meshesBefore++;
  });

  // 1. Collect animated / protected objects (never merge or prune these)
  const protectedObjs = new Set<THREE.Object3D>();
  const markProtectedTree = (obj?: THREE.Object3D) => {
    if (!obj) return;
    obj.traverse((child) => protectedObjs.add(child));
  };

  markProtectedTree(assembly.fanGroup);
  markProtectedTree(assembly.animatedGroup);
  markProtectedTree(assembly.rotatingPart);
  markProtectedTree(assembly.vibratingPart);
  assembly.rotatingShafts?.forEach((s) => markProtectedTree(s));

  const dynamicMaterials = new Set<unknown>();
  if (assembly.flameMaterial) dynamicMaterials.add(assembly.flameMaterial);
  if (assembly.ovenGlowMaterial) dynamicMaterials.add(assembly.ovenGlowMaterial);

  // Track interactive object boundaries so hover names never cross-merge
  const interactiveSet = new Set<THREE.Object3D>();
  assembly.interactiveMeshes.forEach((im) => {
    if (im.mesh) interactiveSet.add(im.mesh);
  });

  // 2. Measure overall instrument diagonal for safe micro-detail pruning
  const overallBox = new THREE.Box3().setFromObject(root);
  const overallSize = new THREE.Vector3();
  overallBox.getSize(overallSize);
  const instDiag = Math.max(overallSize.length(), 1.0);
  const microSizeThreshold = instDiag * (isConstrained ? 0.018 : 0.014);

  // 3. Material normalization & pooling (preserve textures & dynamic materials)
  const materialPool = new Map<string, THREE.Material>();
  const oldMaterialsToDispose = new Set<THREE.Material>();

  const normalizeMaterial = (mat: THREE.Material): THREE.Material => {
    if (dynamicMaterials.has(mat)) return mat;

    // Strip transmission & convert MeshPhysicalMaterial -> Standard / Lambert
    const isPhysical = mat instanceof THREE.MeshPhysicalMaterial;
    const isStandard = mat instanceof THREE.MeshStandardMaterial;

    if (isPhysical || isStandard) {
      const std = mat as THREE.MeshStandardMaterial;
      const hasMaps = Boolean(std.map || std.emissiveMap || std.normalMap || std.roughnessMap);

      // Keep textured materials (OLED displays, brushed steel) intact, just downgrade Physical -> Standard/Lambert
      if (hasMaps) {
        if (!isPhysical && !isConstrained) return std;
        const opacity = isPhysical && (mat as THREE.MeshPhysicalMaterial).transmission > 0
          ? Math.min(std.opacity > 0 ? std.opacity : 0.36, 0.48)
          : std.opacity;
        const transparent = std.transparent || (isPhysical && (mat as THREE.MeshPhysicalMaterial).transmission > 0);
        const replacement = isConstrained
          ? new THREE.MeshLambertMaterial({
              color: std.color.getHex(),
              map: std.map,
              emissive: std.emissive.getHex(),
              emissiveMap: std.emissiveMap,
              emissiveIntensity: std.emissiveIntensity,
              transparent,
              opacity,
              depthWrite: transparent ? false : std.depthWrite,
              side: std.side,
            })
          : new THREE.MeshStandardMaterial({
              color: std.color.getHex(),
              map: std.map,
              emissive: std.emissive.getHex(),
              emissiveMap: std.emissiveMap,
              emissiveIntensity: std.emissiveIntensity,
              roughness: Math.max(std.roughness, 0.12),
              metalness: Math.min(std.metalness, 0.85),
              transparent,
              opacity,
              depthWrite: transparent ? false : std.depthWrite,
              side: std.side,
            });
        oldMaterialsToDispose.add(std);
        return replacement;
      }

      const hadTransmission = isPhysical && (mat as THREE.MeshPhysicalMaterial).transmission > 0;
      const transparent = std.transparent || hadTransmission;
      const opacity = hadTransmission
        ? Math.min(std.opacity > 0 ? std.opacity : 0.36, 0.46)
        : std.opacity;
      const depthWrite = transparent ? false : std.depthWrite;
      const roughness = Math.max(std.roughness, 0.12);
      const metalness = Math.min(std.metalness, 0.88);

      const rBucket = Math.round(roughness * 8);
      const mBucket = Math.round(metalness * 8);
      const oBucket = Math.round(opacity * 16);
      const eBucket = Math.round(std.emissiveIntensity * 4);
      const key = `${isConstrained ? 'L' : 'S'}|${std.color.getHexString()}|${std.emissive.getHexString()}|${eBucket}|${transparent ? 1 : 0}|${oBucket}|${depthWrite ? 1 : 0}|${std.side}|${rBucket}|${mBucket}`;

      let pooled = materialPool.get(key);
      if (!pooled) {
        if (isConstrained) {
          pooled = new THREE.MeshLambertMaterial({
            color: std.color.getHex(),
            emissive: std.emissive.getHex(),
            emissiveIntensity: std.emissiveIntensity,
            transparent,
            opacity,
            depthWrite,
            side: std.side,
          });
        } else {
          pooled = new THREE.MeshStandardMaterial({
            color: std.color.getHex(),
            roughness,
            metalness,
            emissive: std.emissive.getHex(),
            emissiveIntensity: std.emissiveIntensity,
            transparent,
            opacity,
            depthWrite,
            side: std.side,
          });
        }
        materialPool.set(key, pooled);
      }
      if (pooled !== std) {
        oldMaterialsToDispose.add(std);
      }
      return pooled;
    }

    if (mat instanceof THREE.MeshBasicMaterial && !mat.map) {
      const oBucket = Math.round(mat.opacity * 16);
      const key = `B|${mat.color.getHexString()}|${mat.transparent ? 1 : 0}|${oBucket}|${mat.side}`;
      let pooled = materialPool.get(key);
      if (!pooled) {
        pooled = mat;
        materialPool.set(key, pooled);
      } else if (pooled !== mat) {
        oldMaterialsToDispose.add(mat);
      }
      return pooled;
    }

    return mat;
  };

  // First pass: strip shadows, normalize materials, identify microscopic decorative meshes
  const microMeshesToPrune: THREE.Mesh[] = [];
  const tempBox = new THREE.Box3();
  const tempSize = new THREE.Vector3();

  root.traverse((obj) => {
    if (!(obj as THREE.Mesh).isMesh) return;
    const mesh = obj as THREE.Mesh;
    mesh.castShadow = false;
    mesh.receiveShadow = false;

    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material = mesh.material.map(normalizeMaterial);
      } else {
        mesh.material = normalizeMaterial(mesh.material);
      }
    }

    // Check if eligible for microscopic noise pruning
    if (
      !protectedObjs.has(mesh) &&
      !interactiveSet.has(mesh) &&
      mesh.parent !== root &&
      !Array.isArray(mesh.material)
    ) {
      const mat = mesh.material as THREE.MeshStandardMaterial | THREE.MeshLambertMaterial | undefined;
      const hasTexture = Boolean(mat && ('map' in mat ? mat.map : false));
      const isGlowing = Boolean(mat && 'emissiveIntensity' in mat && (mat.emissiveIntensity || 0) > 0.15);
      if (!hasTexture && !isGlowing && mesh.geometry) {
        tempBox.setFromObject(mesh);
        tempBox.getSize(tempSize);
        const maxDim = Math.max(tempSize.x, tempSize.y, tempSize.z);
        if (maxDim > 0 && maxDim < microSizeThreshold) {
          microMeshesToPrune.push(mesh);
        }
      }
    }
  });

  let prunedMicroMeshes = 0;
  for (const m of microMeshesToPrune) {
    m.removeFromParent();
    m.geometry?.dispose();
    prunedMicroMeshes++;
  }

  // 4. Per-module static geometry merging (preserves top-level Exploded View modules & hover boundaries)
  root.updateMatrixWorld(true);
  let mergedBatches = 0;

  const mergeContainerMeshes = (container: THREE.Object3D, allowRootDirectChildrenOnly: boolean) => {
    const invContainerMatrix = new THREE.Matrix4().copy(container.matrixWorld).invert();
    const buckets = new Map<THREE.Material, THREE.Mesh[]>();

    const collect = (node: THREE.Object3D) => {
      for (const child of node.children) {
        if (protectedObjs.has(child)) continue;

        // Do not cross into a nested interactive boundary (it will be merged within itself)
        if (child !== container && interactiveSet.has(child)) continue;

        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          if (!mesh.geometry || Array.isArray(mesh.material) || !mesh.material) continue;
          if (dynamicMaterials.has(mesh.material)) continue;
          const list = buckets.get(mesh.material);
          if (list) list.push(mesh);
          else buckets.set(mesh.material, [mesh]);
        } else if (!allowRootDirectChildrenOnly && child.children.length > 0) {
          collect(child);
        }
      }
    };

    collect(container);

    const relMatrix = new THREE.Matrix4();
    buckets.forEach((meshes, material) => {
      if (meshes.length < 2) return;
      const matWithMap = material as THREE.MeshStandardMaterial;
      const needsUv = Boolean(matWithMap.map || matWithMap.emissiveMap);

      const prepared: THREE.BufferGeometry[] = [];
      const validMeshes: THREE.Mesh[] = [];

      for (const mesh of meshes) {
        relMatrix.multiplyMatrices(invContainerMatrix, mesh.matrixWorld);
        const g = prepareGeometryForMerge(mesh.geometry, relMatrix, needsUv);
        if (g) {
          prepared.push(g);
          validMeshes.push(mesh);
        }
      }

      if (prepared.length < 2) {
        prepared.forEach((g) => g.dispose());
        return;
      }

      const mergedGeom = mergeGeometries(prepared, false);
      prepared.forEach((g) => g.dispose());

      if (!mergedGeom) return;

      mergedGeom.computeBoundingBox();
      mergedGeom.computeBoundingSphere();

      const mergedMesh = new THREE.Mesh(mergedGeom, material);
      mergedMesh.castShadow = false;
      mergedMesh.receiveShadow = false;
      container.add(mergedMesh);

      for (const oldMesh of validMeshes) {
        oldMesh.removeFromParent();
        oldMesh.geometry?.dispose();
      }
      mergedBatches++;
    });

    // Clean up any now-empty non-protected, non-interactive intermediate groups
    const pruneEmptyGroups = (node: THREE.Object3D) => {
      for (let i = node.children.length - 1; i >= 0; i--) {
        const child = node.children[i];
        if ((child as THREE.Mesh).isMesh || protectedObjs.has(child) || interactiveSet.has(child)) {
          continue;
        }
        pruneEmptyGroups(child);
        if (child.children.length === 0) {
          child.removeFromParent();
        }
      }
    };
    if (!allowRootDirectChildrenOnly) {
      pruneEmptyGroups(container);
    }
  };

  // Merge inside every direct child module (the Exploded View layers)
  for (const topChild of [...root.children]) {
    if (protectedObjs.has(topChild)) continue;
    if (!(topChild as THREE.Mesh).isMesh && topChild.children.length > 0) {
      mergeContainerMeshes(topChild, false);
    }
  }

  // Also merge inside any nested interactive groups that were skipped by their parent pass
  interactiveSet.forEach((interObj) => {
    if (interObj === root || interObj.parent === root || protectedObjs.has(interObj)) return;
    if (!(interObj as THREE.Mesh).isMesh && interObj.children.length > 0) {
      mergeContainerMeshes(interObj, false);
    }
  });

  // Finally, merge loose static non-interactive meshes sitting directly on root (e.g. 4 rubber feet)
  mergeContainerMeshes(root, true);

  // Dispose replaced static materials safely (preserving any shared CanvasTexture maps)
  oldMaterialsToDispose.forEach((mat) => mat.dispose());

  // Clear per-frame LED/liquid mutation arrays so Hplc3DViewer doesn't rewrite shader uniforms every frame
  if (assembly.ledMaterials) {
    assembly.ledMaterials.length = 0;
  }
  if (assembly.liquidMaterials) {
    assembly.liquidMaterials.length = 0;
  }

  let meshesAfter = 0;
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) meshesAfter++;
  });

  return {
    meshesBefore,
    meshesAfter,
    prunedMicroMeshes,
    mergedBatches,
  };
}
