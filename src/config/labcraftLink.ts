/**
 * Centralized LabCraft interactive simulation deep-link configuration.
 * Replace LABCRAFT_BASE_URL with your live deployed LabCraft URL.
 */
export const LABCRAFT_BASE_URL = 'https://YOUR_LABCRAFT_URL_HERE';

/**
 * Exact instrument IDs currently playable as interactive simulations in LabCraft.
 */
export const PLAYABLE_IN_LABCRAFT: readonly string[] = [
  'generic_hplc',
  'generic_magnetic_stirrer',
  'generic_biological_microscope',
  'generic_pcr_thermal_cycler',
  'generic_electrophoresis_system',
  'generic_dissolution',
];

const PLAYABLE_SET = new Set<string>(PLAYABLE_IN_LABCRAFT);

/**
 * Returns true if the given QC Lab Guide instrument ID has an active LabCraft simulation.
 */
export function isPlayableInLabCraft(instrumentId?: string | null): boolean {
  if (!instrumentId) return false;
  return PLAYABLE_SET.has(instrumentId);
}

/**
 * Builds the deep-link URL to launch the matching instrument directly inside LabCraft.
 */
export function getLabCraftSimulationUrl(instrumentId: string): string {
  const baseUrl = LABCRAFT_BASE_URL.replace(/\/+$/, '');
  return `${baseUrl}/?instrument=${encodeURIComponent(instrumentId)}`;
}
