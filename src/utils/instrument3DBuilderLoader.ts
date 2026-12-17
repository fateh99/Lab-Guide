import * as THREE from 'three';
import { Instrument } from '../types/models';

export interface GenericInstrument3DAssembly {
  group: THREE.Group;
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string }[];
  ledMaterials?: THREE.MeshStandardMaterial[];
  fanGroup?: THREE.Object3D;
  flameMaterial?: { opacity: number };
  ovenGlowMaterial?: { emissiveIntensity: number };
  liquidMaterials?: { opacity: number }[];
  rotatingShafts?: THREE.Object3D[];
  animatedGroup?: THREE.Object3D;
  rotatingPart?: THREE.Object3D;
  vibratingPart?: THREE.Object3D;
}

const PHYSICAL_MEDICAL_IDS = new Set<string>([
  'generic_weight_variation_balance',
  'generic_media_degasser',
  'generic_polarimeter',
  'generic_tapped_density_sieve',
  'generic_vacuum_leak_tester',
  'generic_water_activity_meter',
  'generic_capillary_viscometer',
  'generic_osmometer',
  'generic_powder_flow_tester',
  'generic_helium_pycnometer',
  'generic_subvisible_particle_counter',
  'generic_torque_seal_tester',
  'generic_soxhlet_fat_extractor',
  'generic_turbidity_meter',
  'generic_xrf_analyzer',
  'generic_bomb_calorimeter',
  'generic_flash_point_tester',
  'generic_astm_distillation',
  'generic_pour_cloud_point',
  'generic_rvp_vapor_pressure',
  'generic_octane_cetane_analyzer',
  'generic_gc_ms',
  'generic_cod_reactor_photometer',
  'generic_bod_respirometer',
  'generic_jar_tester',
  'generic_lc_ms_ms',
  'generic_mercury_analyzer',
  'generic_texture_analyzer',
  'generic_rancimat_stability',
  'generic_fiber_analyzer',
  'generic_nir_food_analyzer',
  'generic_headspace_gas_analyzer',
  'generic_franz_diffusion_tester',
  'generic_dsc_thermal_analyzer',
  'generic_dls_zeta_analyzer',
  // Medical diagnostic
  'generic_cbc_hematology',
  'generic_coagulation_analyzer',
  'generic_clinical_chemistry',
  'generic_clia_elisa_analyzer',
  'generic_abg_ise_analyzer',
  'generic_dna_rna_extractor',
  'generic_qpcr_cycler',
  'generic_pcr_thermal_cycler',
  'generic_electrophoresis_system',
  'generic_ngs_sequencer',
  'generic_nanodrop_fluorometer',
  'generic_sanger_sequencer',
  'generic_urinalysis_analyzer',
  'generic_blood_bank_analyzer',
  // Microbiology
  'generic_orbital_shaker',
  'generic_steam_autoclave',
  'generic_dry_heat_oven',
  'generic_microbial_incubator',
  'generic_colony_counter',
  'generic_laminar_flow_cabinet',
  'generic_membrane_filtration_manifold',
  'generic_lal_endotoxin_reader',
  'generic_steritest_pump',
  'generic_airborne_particle_counter',
  'generic_microbial_air_sampler',
  'generic_bi_auto_reader',
  'generic_media_preparator_pourer',
  'generic_stomacher_homogenizer',
  'generic_biological_microscope',
  'generic_microbial_id_system',
  'generic_anaerobic_chamber',
  'generic_antibiotic_zone_reader',
  'generic_atp_bioluminometer',
  'generic_filter_integrity_tester',
  'generic_vhp_biodecontamination_unit',
]);

/**
 * Dynamically loads ONLY the single 3D geometry builder module required for the
 * active instrument, keeping the main 3D viewer bundle lightweight on desktop & mobile.
 */
export async function loadInstrument3DAssembly(
  instrument: Instrument | undefined,
  accentColor: string
): Promise<GenericInstrument3DAssembly> {
  const id = instrument?.id || 'generic_hplc';

  switch (id) {
    case 'generic_gc': {
      const m = await import('./gcRealisticBuilder');
      return m.buildRealisticGc(accentColor);
    }
    case 'generic_ic': {
      const m = await import('./icRealisticBuilder');
      return m.buildRealisticIc(accentColor);
    }
    case 'generic_icp': {
      const m = await import('./icpRealisticBuilder');
      return m.buildRealisticIcp(accentColor);
    }
    case 'generic_uhplc': {
      const m = await import('./uhplcRealisticBuilder');
      return m.buildRealisticUhplc(accentColor);
    }
    case 'generic_uv_vis': {
      const m = await import('./uvVisRealisticBuilder');
      return m.buildRealisticUvVis(accentColor);
    }
    case 'generic_ftir': {
      const m = await import('./ftirRealisticBuilder');
      return m.buildRealisticFtir(accentColor);
    }
    case 'generic_aas': {
      const m = await import('./aasRealisticBuilder');
      return m.buildRealisticAas(accentColor);
    }
    case 'generic_raman': {
      const m = await import('./ramanRealisticBuilder');
      return m.buildRealisticRaman(accentColor);
    }
    // Physical testing
    case 'generic_dissolution': {
      const m = await import('./physicalTestingRealisticBuilder');
      return m.buildRealisticDissolution(accentColor);
    }
    case 'generic_hardness': {
      const m = await import('./physicalTestingRealisticBuilder');
      return m.buildRealisticHardness(accentColor);
    }
    case 'generic_viscometer': {
      const m = await import('./physicalTestingRealisticBuilder');
      return m.buildRealisticViscometer(accentColor);
    }
    case 'generic_particle_size': {
      const m = await import('./physicalTestingRealisticBuilder');
      return m.buildRealisticParticleSize(accentColor);
    }
    case 'generic_disintegration': {
      const m = await import('./physicalTestingRealisticBuilder');
      return m.buildRealisticDisintegration(accentColor);
    }
    case 'generic_friability': {
      const m = await import('./physicalTestingRealisticBuilder');
      return m.buildRealisticFriability(accentColor);
    }
    case 'generic_density_refractometer': {
      const m = await import('./physicalTestingRealisticBuilder');
      return m.buildRealisticDensityRefractometer(accentColor);
    }
    case 'generic_melting_point': {
      const m = await import('./physicalTestingRealisticBuilder');
      return m.buildRealisticMeltingPoint(accentColor);
    }
    // Analytical balances
    case 'generic_micro_balance': {
      const m = await import('./analyticalBalanceRealisticBuilder');
      return m.buildRealisticMicroBalance(accentColor);
    }
    case 'generic_precision_top_loading_balance': {
      const m = await import('./analyticalBalanceRealisticBuilder');
      return m.buildRealisticPrecisionTopLoadingBalance(accentColor);
    }
    case 'generic_moisture_analyzer_balance': {
      const m = await import('./analyticalBalanceRealisticBuilder');
      return m.buildRealisticMoistureAnalyzer(accentColor);
    }
    case 'generic_gravimetric_diluter': {
      const m = await import('./analyticalBalanceRealisticBuilder');
      return m.buildRealisticGravimetricDiluter(accentColor);
    }
    case 'generic_calibration_weights': {
      const m = await import('./analyticalBalanceRealisticBuilder');
      return m.buildRealisticCalibrationWeightSet(accentColor);
    }
    case 'generic_analytical_balance': {
      const m = await import('./analyticalBalanceRealisticBuilder');
      return m.buildRealisticAnalyticalBalance(accentColor);
    }
    // Sample prep
    case 'generic_fume_hood': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticFumeHood(accentColor);
    }
    case 'generic_centrifuge': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticCentrifuge(accentColor);
    }
    case 'generic_rotary_evaporator': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticRotaryEvaporator(accentColor);
    }
    case 'generic_ultrasonic_bath': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticUltrasonicBath(accentColor);
    }
    case 'generic_spe_manifold': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticSpeManifold(accentColor);
    }
    case 'generic_vortex_mixer': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticVortexMixer(accentColor);
    }
    case 'generic_magnetic_stirrer': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticMagneticStirrer(accentColor);
    }
    case 'generic_solvent_filtration': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticSolventFiltration(accentColor);
    }
    case 'generic_bottle_top_dispenser': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticBottleTopDispenser(accentColor);
    }
    case 'generic_ultrapure_water': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticUltrapureWater(accentColor);
    }
    case 'generic_glassware_washer': {
      const m = await import('./samplePrepRealisticBuilder');
      return m.buildRealisticGlasswareWasher(accentColor);
    }
    // Titration
    case 'generic_karl_fischer_titrator': {
      const m = await import('./titrationRealisticBuilder');
      return m.buildRealisticKarlFischer(accentColor);
    }
    case 'generic_kf_oven': {
      const m = await import('./titrationRealisticBuilder');
      return m.buildRealisticKfOven(accentColor);
    }
    case 'generic_potentiometric_titrator': {
      const m = await import('./titrationRealisticBuilder');
      return m.buildRealisticPotentiometricTitrator(accentColor);
    }
    case 'generic_photometric_titrator': {
      const m = await import('./titrationRealisticBuilder');
      return m.buildRealisticPhotometricTitrator(accentColor);
    }
    case 'generic_conductometric_titrator': {
      const m = await import('./titrationRealisticBuilder');
      return m.buildRealisticConductometricTitrator(accentColor);
    }
    case 'generic_digital_burette': {
      const m = await import('./titrationRealisticBuilder');
      return m.buildRealisticDigitalBurette(accentColor);
    }
    // Electrochemistry / pH
    case 'generic_ph_meter': {
      const m = await import('./phConductivityRealisticBuilder');
      return m.buildRealisticPhMeter(accentColor);
    }
    case 'generic_conductivity_meter': {
      const m = await import('./phConductivityRealisticBuilder');
      return m.buildRealisticConductivityMeter(accentColor);
    }
    case 'generic_ise_meter': {
      const m = await import('./phConductivityRealisticBuilder');
      return m.buildRealisticIseMeter(accentColor);
    }
    case 'generic_toc_analyzer': {
      const m = await import('./phConductivityRealisticBuilder');
      return m.buildRealisticTocAnalyzer(accentColor);
    }
    case 'generic_dissolved_oxygen_meter': {
      const m = await import('./phConductivityRealisticBuilder');
      return m.buildRealisticDissolvedOxygenMeter(accentColor);
    }
    case 'generic_thermostatic_water_bath': {
      const m = await import('./phConductivityRealisticBuilder');
      return m.buildRealisticThermostaticWaterBath(accentColor);
    }
    // Stability chambers
    case 'generic_ich_climatic_chamber': {
      const m = await import('./stabilityRealisticBuilder');
      return m.buildRealisticIchClimaticChamber(accentColor);
    }
    case 'generic_photostability_chamber': {
      const m = await import('./stabilityRealisticBuilder');
      return m.buildRealisticPhotostabilityChamber(accentColor);
    }
    case 'generic_thermal_cycling_chamber': {
      const m = await import('./stabilityRealisticBuilder');
      return m.buildRealisticThermalCyclingChamber(accentColor);
    }
    // Elemental & ashing
    case 'generic_dumas_analyzer': {
      const m = await import('./elementalAshingRealisticBuilder');
      return m.buildRealisticDumasAnalyzer(accentColor);
    }
    case 'generic_kjeldahl_system': {
      const m = await import('./elementalAshingRealisticBuilder');
      return m.buildRealisticKjeldahlSystem(accentColor);
    }
    case 'generic_muffle_furnace': {
      const m = await import('./elementalAshingRealisticBuilder');
      return m.buildRealisticMuffleFurnace(accentColor);
    }
    case 'generic_microwave_digester': {
      const m = await import('./elementalAshingRealisticBuilder');
      return m.buildRealisticMicrowaveDigester(accentColor);
    }
    // Chemical auxiliary
    case 'generic_pharma_refrigerator': {
      const m = await import('./chemicalAuxiliaryRealisticBuilder');
      return m.buildRealisticPharmaRefrigerator(accentColor);
    }
    case 'generic_ir_thermometer': {
      const m = await import('./chemicalAuxiliaryRealisticBuilder');
      return m.buildRealisticIrThermometer(accentColor);
    }
    case 'generic_vacuum_desiccator': {
      const m = await import('./chemicalAuxiliaryRealisticBuilder');
      return m.buildRealisticVacuumDesiccator(accentColor);
    }
    case 'generic_antistatic_ionizer': {
      const m = await import('./chemicalAuxiliaryRealisticBuilder');
      return m.buildRealisticAntistaticIonizer(accentColor);
    }
    case 'generic_thermo_hygrometer': {
      const m = await import('./chemicalAuxiliaryRealisticBuilder');
      return m.buildRealisticThermoHygrometer(accentColor);
    }
    case 'generic_gas_generator': {
      const m = await import('./chemicalAuxiliaryRealisticBuilder');
      return m.buildRealisticGasGenerator(accentColor);
    }
    default: {
      if (PHYSICAL_MEDICAL_IDS.has(id)) {
        const m = await import('./physicalMedical3DBuilder');
        const tempParent = new THREE.Group();
        m.buildPhysicalMedicalInstrument3D(id, tempParent as unknown as THREE.Scene);
        const builtRoot = (tempParent.children[0] as THREE.Group) || tempParent;
        builtRoot.removeFromParent();
        return {
          group: builtRoot,
          interactiveMeshes: [
            {
              mesh: builtRoot,
              nameEn: instrument?.nameEn || 'Laboratory System',
              nameAr: instrument?.nameAr || 'نظام مخبري',
            },
          ],
          ledMaterials: [],
        };
      }
      const m = await import('./hplcRealisticBuilder');
      return m.buildRealisticHplc(accentColor);
    }
  }
}
