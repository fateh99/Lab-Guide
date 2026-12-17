import { lazy, type ComponentType } from 'react';
import type { IsometricBlueprintProps } from './types';

export type IsometricFamilyKey =
  | 'chromatography'
  | 'spectroscopy'
  | 'balances'
  | 'physical_testing'
  | 'titration_electro'
  | 'sample_prep'
  | 'thermal_stability'
  | 'clinical_micro';

/**
 * Strictly lazy-loaded Isometric 3D Vector SVG family chunks.
 * Only the single family needed for the currently opened instrument is fetched on demand.
 */
const LAZY_ISOMETRIC_FAMILIES: Record<
  IsometricFamilyKey,
  ComponentType<IsometricBlueprintProps>
> = {
  chromatography: lazy(() =>
    import('./IsoChromatographySvg').then((m) => ({ default: m.IsoChromatographySvg }))
  ),
  spectroscopy: lazy(() =>
    import('./IsoSpectroscopySvg').then((m) => ({ default: m.IsoSpectroscopySvg }))
  ),
  balances: lazy(() =>
    import('./IsoBalancesSvg').then((m) => ({ default: m.IsoBalancesSvg }))
  ),
  physical_testing: lazy(() =>
    import('./IsoPhysicalTestingSvg').then((m) => ({ default: m.IsoPhysicalTestingSvg }))
  ),
  titration_electro: lazy(() =>
    import('./IsoTitrationElectroSvg').then((m) => ({ default: m.IsoTitrationElectroSvg }))
  ),
  sample_prep: lazy(() =>
    import('./IsoSamplePrepSvg').then((m) => ({ default: m.IsoSamplePrepSvg }))
  ),
  thermal_stability: lazy(() =>
    import('./IsoThermalStabilitySvg').then((m) => ({ default: m.IsoThermalStabilitySvg }))
  ),
  clinical_micro: lazy(() =>
    import('./IsoClinicalMicroSvg').then((m) => ({ default: m.IsoClinicalMicroSvg }))
  ),
};

const CHROMATOGRAPHY_IDS = new Set([
  'generic_hplc',
  'generic_uhplc',
  'generic_lc_ms_ms',
  'generic_gc',
  'generic_gc_ms',
  'generic_headspace_gas_analyzer',
  'generic_ic',
]);

const SPECTROSCOPY_IDS = new Set([
  'generic_uv_vis',
  'generic_ftir',
  'generic_raman',
  'generic_icp',
  'generic_aas',
  'generic_xrf_analyzer',
  'generic_mercury_analyzer',
  'generic_nanodrop_fluorometer',
  'generic_nir_food_analyzer',
  'generic_turbidity_meter',
]);

const BALANCES_IDS = new Set([
  'generic_analytical_balance',
  'generic_micro_balance',
  'generic_precision_top_loading_balance',
  'generic_moisture_analyzer_balance',
  'generic_gravimetric_diluter',
  'generic_calibration_weights',
  'generic_weight_variation_balance',
]);

const PHYSICAL_TESTING_IDS = new Set([
  'generic_dissolution',
  'generic_franz_diffusion_tester',
  'generic_jar_tester',
  'generic_hardness',
  'generic_friability',
  'generic_disintegration',
  'generic_texture_analyzer',
  'generic_torque_seal_tester',
  'generic_viscometer',
  'generic_capillary_viscometer',
  'generic_polarimeter',
  'generic_density_refractometer',
  'generic_melting_point',
  'generic_particle_size',
  'generic_tapped_density_sieve',
  'generic_powder_flow_tester',
  'generic_helium_pycnometer',
  'generic_subvisible_particle_counter',
  'generic_dls_zeta_analyzer',
  'generic_dsc_thermal_analyzer',
  'generic_osmometer',
  'generic_water_activity_meter',
  'generic_vacuum_leak_tester',
]);

const TITRATION_ELECTRO_IDS = new Set([
  'generic_karl_fischer_titrator',
  'generic_kf_oven',
  'generic_potentiometric_titrator',
  'generic_photometric_titrator',
  'generic_conductometric_titrator',
  'generic_digital_burette',
  'generic_ph_meter',
  'generic_conductivity_meter',
  'generic_ise_meter',
  'generic_dissolved_oxygen_meter',
  'generic_toc_analyzer',
  'generic_cod_reactor_photometer',
  'generic_bod_respirometer',
]);

const SAMPLE_PREP_IDS = new Set([
  'generic_fume_hood',
  'generic_laminar_flow_cabinet',
  'generic_anaerobic_chamber',
  'generic_centrifuge',
  'generic_rotary_evaporator',
  'generic_ultrasonic_bath',
  'generic_spe_manifold',
  'generic_vortex_mixer',
  'generic_magnetic_stirrer',
  'generic_solvent_filtration',
  'generic_bottle_top_dispenser',
  'generic_ultrapure_water',
  'generic_glassware_washer',
  'generic_media_degasser',
  'generic_orbital_shaker',
  'generic_stomacher_homogenizer',
]);

const THERMAL_STABILITY_IDS = new Set([
  'generic_ich_climatic_chamber',
  'generic_photostability_chamber',
  'generic_thermal_cycling_chamber',
  'generic_pharma_refrigerator',
  'generic_microbial_incubator',
  'generic_dry_heat_oven',
  'generic_steam_autoclave',
  'generic_muffle_furnace',
  'generic_thermostatic_water_bath',
  'generic_vhp_biodecontamination_unit',
  'generic_dumas_analyzer',
  'generic_kjeldahl_system',
  'generic_microwave_digester',
  'generic_soxhlet_fat_extractor',
  'generic_fiber_analyzer',
  'generic_rancimat_stability',
]);

export function resolveIsometricFamily(instrumentId: string): IsometricFamilyKey {
  if (CHROMATOGRAPHY_IDS.has(instrumentId)) return 'chromatography';
  if (SPECTROSCOPY_IDS.has(instrumentId)) return 'spectroscopy';
  if (BALANCES_IDS.has(instrumentId)) return 'balances';
  if (PHYSICAL_TESTING_IDS.has(instrumentId)) return 'physical_testing';
  if (TITRATION_ELECTRO_IDS.has(instrumentId)) return 'titration_electro';
  if (SAMPLE_PREP_IDS.has(instrumentId)) return 'sample_prep';
  if (THERMAL_STABILITY_IDS.has(instrumentId)) return 'thermal_stability';
  return 'clinical_micro';
}

export function getLazyIsometricSvgComponent(
  instrumentId: string
): ComponentType<IsometricBlueprintProps> {
  const family = resolveIsometricFamily(instrumentId);
  return LAZY_ISOMETRIC_FAMILIES[family];
}
