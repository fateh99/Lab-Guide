import type { Instrument3DRegistryEntry } from '../types/instrument3DModel';

const PILOT_HPLC_GLB_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_PILOT_HPLC_GLB_URL
    ? String(import.meta.env.VITE_PILOT_HPLC_GLB_URL).trim()
    : '';

const GENERIC_AAS_ENTRY: Instrument3DRegistryEntry = {
  loadProcedural: () => import('./models3d/genericAasModel'),
  labelAr: 'AAS',
  labelEn: 'AAS',
};

/**
 * Dynamic Lazy Model Registry.
 * - Zero eager Three.js imports: every procedural model is loaded strictly via `() => import(...)`.
 * - Ready to add more instruments one by one without changing the shared viewer or entry bundle.
 * - Optional `glbUrl` activates GLTF/GLB + Draco loading with seamless procedural fallback.
 */
export const INSTRUMENT_3D_REGISTRY: Readonly<Record<string, Instrument3DRegistryEntry>> = {
  generic_hplc: {
    loadProcedural: () => import('./models3d/genericHplcModel'),
    glbUrl: PILOT_HPLC_GLB_URL || undefined,
    labelAr: 'HPLC',
    labelEn: 'HPLC',
  },
  generic_gc: {
    loadProcedural: () => import('./models3d/genericGcModel'),
    labelAr: 'GC',
    labelEn: 'GC',
  },
  generic_uhplc: {
    loadProcedural: () => import('./models3d/genericUhplcModel'),
    labelAr: 'UHPLC',
    labelEn: 'UHPLC',
  },
  generic_ic: {
    loadProcedural: () => import('./models3d/genericIcModel'),
    labelAr: 'IC',
    labelEn: 'IC',
  },
  generic_uv_vis: {
    loadProcedural: () => import('./models3d/genericUvVisModel'),
    labelAr: 'UV-Vis',
    labelEn: 'UV-Vis',
  },
  generic_ftir: {
    loadProcedural: () => import('./models3d/genericFtirModel'),
    labelAr: 'FTIR',
    labelEn: 'FTIR',
  },
  generic_icp: {
    loadProcedural: () => import('./models3d/genericIcpModel'),
    labelAr: 'ICP',
    labelEn: 'ICP',
  },
  Generic_aas: GENERIC_AAS_ENTRY,
  generic_aas: GENERIC_AAS_ENTRY,
  generic_gc_ms: {
    loadProcedural: () => import('./models3d/genericGcMsModel'),
    labelAr: 'GC-MS',
    labelEn: 'GC-MS',
  },
  generic_lc_ms_ms: {
    loadProcedural: () => import('./models3d/genericLcMsMsModel'),
    labelAr: 'LC-MS/MS',
    labelEn: 'LC-MS/MS',
  },
  generic_raman: {
    loadProcedural: () => import('./models3d/genericRamanModel'),
    labelAr: 'Raman',
    labelEn: 'Raman',
  },
  generic_xrf_analyzer: {
    loadProcedural: () => import('./models3d/genericXrfAnalyzerModel'),
    labelAr: 'ED-XRF',
    labelEn: 'ED-XRF',
  },
  generic_mercury_analyzer: {
    loadProcedural: () => import('./models3d/genericMercuryAnalyzerModel'),
    labelAr: 'CVAFS Hg',
    labelEn: 'CVAFS Hg',
  },
  generic_analytical_balance: {
    loadProcedural: () => import('./models3d/genericAnalyticalBalanceModel'),
    labelAr: 'Analytical Balance',
    labelEn: 'Analytical Balance',
  },
  generic_micro_balance: {
    loadProcedural: () => import('./models3d/genericMicroBalanceModel'),
    labelAr: 'Micro Balance',
    labelEn: 'Micro Balance',
  },
  generic_precision_top_loading_balance: {
    loadProcedural: () => import('./models3d/genericPrecisionBalanceModel'),
    labelAr: 'Precision Balance',
    labelEn: 'Precision Balance',
  },
  generic_moisture_analyzer_balance: {
    loadProcedural: () => import('./models3d/genericMoistureAnalyzerModel'),
    labelAr: 'Moisture Analyzer',
    labelEn: 'Moisture Analyzer',
  },
};

/**
 * Checks in O(1) whether an instrument currently has an interactive Three.js 3D model registered.
 * Safe to call from catalog lists and detail views with zero Three.js bundle cost.
 */
export function hasInteractive3DModel(instrumentId: string): boolean {
  return Object.prototype.hasOwnProperty.call(INSTRUMENT_3D_REGISTRY, instrumentId);
}

/**
 * Returns the lazy registry entry for an instrument, or `null` if it uses the 2D blueprint fallback.
 */
export function getInstrument3DRegistryEntry(
  instrumentId: string
): Instrument3DRegistryEntry | null {
  if (!hasInteractive3DModel(instrumentId)) return null;
  return INSTRUMENT_3D_REGISTRY[instrumentId];
}
