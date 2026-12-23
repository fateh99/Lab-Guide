import type * as THREE from 'three';

/**
 * Standard bilingual metadata attached to every selectable & explodable 3D sub-assembly.
 */
export interface Instrument3DPartMetadata {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  specsAr: string;
  specsEn: string;
  accentHex: string;
  /** Offset vector [x, y, z] applied at 100% exploded view. */
  explodeOffset: [number, number, number];
}

/**
 * Runtime handle for one independent sub-assembly inside a loaded 3D instrument.
 */
export interface Instrument3DPartHandle {
  id: string;
  object: THREE.Object3D;
  meta: Instrument3DPartMetadata;
  restPosition: THREE.Vector3;
  explodeVector: THREE.Vector3;
  meshes: THREE.Mesh[];
}

/**
 * Unified output returned by every procedural model builder or GLTF/GLB loader.
 */
export interface Instrument3DAssembly {
  root: THREE.Group;
  parts: Instrument3DPartHandle[];
  source: 'procedural' | 'glb';
  triangleCount: number;
  boundingBox: THREE.Box3;
}

/**
 * Optional per-instrument camera framing override for the shared auto-fit engine.
 */
export interface Instrument3DCameraPreset {
  /** Hero viewing direction vector FROM target TO camera (normalized automatically). */
  viewDirection?: [number, number, number];
  /** Vertical perspective FOV in degrees (default: 36). */
  fovDeg?: number;
  /** Desired height fill ratio relative to the full canvas (default: 0.70 -> ~60%-63% silhouette). */
  targetHeightFill?: number;
  /** Max fraction of open vertical space between top bar and bottom dock (default: 0.96). */
  usableHeightMarginFactor?: number;
  /** Max fraction of usable horizontal width on narrow portrait screens (default: 0.86). */
  targetWidthFill?: number;
}

/**
 * Standard module contract every new procedural 3D instrument file MUST export.
 * Located under `src/utils/models3d/<instrumentId>Model.ts`.
 */
export interface Instrument3DModelModule {
  build: () => Instrument3DAssembly;
  partsMeta?: Record<string, Instrument3DPartMetadata>;
  cameraPreset?: Instrument3DCameraPreset;
}

/**
 * Registry entry linking an instrument catalog ID to its lazy procedural builder
 * and optional external Low-Poly GLB/GLTF asset (with Draco support).
 */
export interface Instrument3DRegistryEntry {
  /** Dynamic import loader — never bundled into the main entry chunk. */
  loadProcedural: () => Promise<Instrument3DModelModule>;
  /** Optional external GLB/GLTF URL (falls back seamlessly to `loadProcedural` if absent/failed). */
  glbUrl?: string;
  /** Optional custom Draco decoder directory path. */
  dracoDecoderPath?: string;
  /** Optional metadata map used to enrich GLB sub-meshes by matching mesh names. */
  partsMeta?: Record<string, Instrument3DPartMetadata>;
  /** Optional camera framing override. */
  cameraPreset?: Instrument3DCameraPreset;
  /** Short badge label displayed inside the viewer header. */
  labelAr?: string;
  labelEn?: string;
}
