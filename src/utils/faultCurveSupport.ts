/**
 * Lightweight zero-dependency lookup for instruments that physically generate
 * continuous analytical waveforms, spectra, titration curves, dissolution profiles,
 * size distributions, kinetic/amplification traces, or cell-volume histograms.
 *
 * Kept separate from FaultCurveSimulator.tsx so parent views can check support
 * without eagerly bundling the 78KB interactive SVG simulation engine.
 */
const CURVE_ENABLED_INSTRUMENTS = new Set<string>([
  'generic_hplc',
  'generic_uhplc',
  'generic_gc',
  'generic_ic',
  'generic_uv_vis',
  'generic_ftir',
  'generic_raman',
  'generic_icp',
  'generic_aas',
  'generic_dissolution',
  'generic_particle_size',
  'generic_viscometer',
  'generic_melting_point',
  'generic_moisture_analyzer_balance',
  'generic_potentiometric_titrator',
  'generic_conductometric_titrator',
  'generic_photometric_titrator',
  'generic_karl_fischer_titrator',
  'generic_toc_analyzer',
  'generic_dumas_analyzer',
  'generic_pcr_thermal_cycler',
  'generic_qpcr_cycler',
  'generic_electrophoresis_system',
  'generic_clinical_chemistry',
  'generic_cbc_hematology',
  'generic_coagulation_analyzer',
]);

export function instrumentSupportsFaultCurve(instrumentId?: string): boolean {
  if (!instrumentId) return false;
  return CURVE_ENABLED_INSTRUMENTS.has(instrumentId);
}
