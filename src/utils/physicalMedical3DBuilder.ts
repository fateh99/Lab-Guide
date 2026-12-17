import * as THREE from 'three';

export interface ShowcaseBuildResult {
  interactiveRoots: THREE.Object3D[];
}

function makeRoundedChassisMat(color: number, roughness = 0.28, metalness = 0.12) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function makeMetalMat(color = 0xcbd5e1, roughness = 0.24, metalness = 0.88) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function makeGlassMat(color = 0xe0f2fe, opacity = 0.34) {
  return new THREE.MeshPhysicalMaterial({
    color,
    transparent: true,
    opacity,
    roughness: 0.08,
    metalness: 0.05,
    transmission: 0.45,
    clearcoat: 0.8,
  });
}

function makeScreenTexture(title: string, subtitle: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111e';
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 512, 44);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px monospace';
    ctx.fillText(title, 20, 30);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 17px monospace';
    ctx.fillText(subtitle, 20, 82);

    // Draw clean clinical waveform or bars
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = 24; x <= 488; x += 12) {
      const t = (x - 24) / 464;
      const y =
        title.includes('qPCR')
          ? 275 - 155 / (1 + Math.exp(-12 * (t - 0.56)))
          : title.includes('COAG')
          ? 275 - 140 / (1 + Math.exp(-14 * (t - 0.5)))
          : 230 - Math.sin(t * Math.PI * 3) * 32 - Math.exp(-Math.pow((t - 0.42) * 5, 2)) * 80;
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('QC STATUS: PASS / CALIBRATED', 20, 300);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function groundGroup(root: THREE.Group) {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  if (isFinite(box.min.y)) {
    root.position.y -= box.min.y;
  }
}

function addScreenPanel(
  parent: THREE.Group,
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  rx: number,
  title: string,
  subtitle: string,
  accentHex: string
) {
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.08),
    makeRoundedChassisMat(0x0f172a, 0.35, 0.3)
  );
  bezel.position.set(x, y, z);
  bezel.rotation.x = rx;
  parent.add(bezel);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: makeScreenTexture(title, subtitle, accentHex) })
  );
  screen.position.set(0, 0, 0.045);
  bezel.add(screen);
  return bezel;
}

/**
 * Builds high-detail, multi-part showcase 3D models for all 5 new Physical QC
 * and 7 new Medical & Clinical Diagnostic instruments inside Hplc3DViewer.
 */
export function buildPhysicalMedicalInstrument3D(
  instrumentId: string,
  scene: THREE.Scene
): ShowcaseBuildResult | null {
  const supported = new Set([
    'generic_weight_variation_balance',
    'generic_media_degasser',
    'generic_polarimeter',
    'generic_tapped_density_sieve',
    'generic_vacuum_leak_tester',
    'generic_cbc_hematology',
    'generic_coagulation_analyzer',
    'generic_clinical_chemistry',
    'generic_clia_elisa_analyzer',
    'generic_abg_ise_analyzer',
    'generic_dna_rna_extractor',
    'generic_pcr_thermal_cycler',
    'generic_qpcr_cycler',
    'generic_electrophoresis_system',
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
    'generic_ngs_sequencer',
    'generic_nanodrop_fluorometer',
    'generic_sanger_sequencer',
    'generic_urinalysis_analyzer',
    'generic_blood_bank_analyzer',
    'generic_franz_diffusion_tester',
    'generic_dsc_thermal_analyzer',
    'generic_dls_zeta_analyzer',
    'generic_filter_integrity_tester',
    'generic_vhp_biodecontamination_unit',
  ]);
  if (!supported.has(instrumentId)) return null;

  const root = new THREE.Group();
  root.name = `showcase_${instrumentId}`;

  const bodyWhite = makeRoundedChassisMat(0xf1f5f9, 0.3, 0.08);
  const bodySlate = makeRoundedChassisMat(0x1e293b, 0.36, 0.25);
  const steelMat = makeMetalMat(0xdbeafe, 0.22, 0.88);
  const darkMetal = makeMetalMat(0x334155, 0.4, 0.72);
  const accentTeal = makeRoundedChassisMat(0x0284c7, 0.26, 0.2);
  const accentEmerald = makeRoundedChassisMat(0x059669, 0.28, 0.18);
  const glassMat = makeGlassMat(0xe0f2fe, 0.32);

  switch (instrumentId) {
    case 'generic_weight_variation_balance': {
      // Heavy marble slab + analytical IPC balance + glass draft shield + 20-tablet chute
      const marble = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 0.36, 3.2),
        makeRoundedChassisMat(0x0f172a, 0.16, 0.12)
      );
      marble.position.y = 0.18;
      root.add(marble);

      const base = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.42, 2.5), bodyWhite);
      base.position.set(-0.15, 0.57, 0);
      root.add(base);

      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.55, 1.9), bodySlate);
      frame.position.set(-0.15, 1.55, -0.2);
      root.add(frame);

      const glassBox = new THREE.Mesh(new THREE.BoxGeometry(1.92, 1.44, 1.82), glassMat);
      glassBox.position.set(-0.15, 1.55, -0.15);
      root.add(glassBox);

      const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 12), steelMat);
      pan.position.set(-0.15, 0.92, -0.15);
      root.add(pan);

      // Tablet on pan
      const tablet = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 12), bodyWhite);
      tablet.position.set(-0.15, 0.98, -0.15);
      root.add(tablet);

      // 20-Tablet Feeder Chute on right
      const chute = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 1.4), steelMat);
      chute.position.set(1.25, 1.08, 0.1);
      chute.rotation.x = 0.28;
      chute.rotation.z = 0.25;
      root.add(chute);

      addScreenPanel(root, 1.4, 0.58, -0.15, 0.95, 1.32, -0.45, 'USP <905> IPC', 'AV = 2.4 | RSD 0.42%', '#06b6d4');
      break;
    }

    case 'generic_media_degasser': {
      // Stainless 316L cabinet + top sight reservoir + vacuum pump + heated dispense arm
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.1, 2.2), steelMat);
      chassis.position.set(-0.3, 1.05, 0);
      root.add(chassis);

      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 1.5, 12), makeMetalMat(0xe2e8f0, 0.18, 0.9));
      tank.position.set(-0.3, 2.75, -0.1);
      root.add(tank);

      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.12, 12), bodySlate);
      lid.position.set(-0.3, 3.54, -0.1);
      root.add(lid);

      const sightGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.16, 12), glassMat);
      sightGlass.position.set(-0.3, 3.58, 0.15);
      root.add(sightGlass);

      // Dissolution vessel beside it receiving degassed buffer
      const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 1.35, 12), glassMat);
      beaker.position.set(1.75, 0.68, 0.25);
      root.add(beaker);

      const media = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.92, 12), makeGlassMat(0x38bdf8, 0.45));
      media.position.set(1.75, 0.48, 0.25);
      root.add(media);

      // Dispensing wand curving into beaker
      const tubeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.4, 2.45, -0.1),
        new THREE.Vector3(1.2, 2.65, 0.15),
        new THREE.Vector3(1.65, 1.85, 0.25),
        new THREE.Vector3(1.65, 1.25, 0.25),
      ]);
      const wand = new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 12, 0.055, 6, false), accentTeal);
      root.add(wand);

      addScreenPanel(root, 1.3, 0.72, -0.3, 1.38, 1.13, 0, 'DEGASSER DO', '37.0°C | 2.8 ppm DO', '#38bdf8');
      break;
    }

    case 'generic_polarimeter': {
      // Sleek optical bench housing with open sample trough & glowing 589 nm optical beam
      const base = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.58, 2.0), bodyWhite);
      base.position.y = 0.29;
      root.add(base);

      const sourceBox = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.25, 1.75), bodySlate);
      sourceBox.position.set(-1.45, 1.18, -0.08);
      root.add(sourceBox);

      const detectorBox = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.25, 1.75), bodySlate);
      detectorBox.position.set(1.45, 1.18, -0.08);
      root.add(detectorBox);

      // Peltier trough bridge
      const trough = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.56, 1.2), darkMetal);
      trough.position.set(0, 0.85, -0.05);
      root.add(trough);

      // 100 mm Borosilicate sample tube
      const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.7, 12), glassMat);
      cell.rotation.z = Math.PI / 2;
      cell.position.set(0, 1.16, -0.05);
      root.add(cell);

      // Amber Na-D 589 nm polarized beam passing through cell
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 2.2, 16),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b })
      );
      beam.rotation.z = Math.PI / 2;
      beam.position.set(0, 1.16, -0.05);
      root.add(beam);

      addScreenPanel(root, 1.1, 0.65, 1.45, 1.25, 0.82, -0.15, 'USP <781> POL', '[α]D +52.7° | 20.0°C', '#f59e0b');
      break;
    }

    case 'generic_tapped_density_sieve': {
      // Dual station on bench: Left = Tapped Density cylinder on cam pedestal; Right = Sieve Shaker stack
      const platform = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.3, 2.4), bodySlate);
      platform.position.y = 0.15;
      root.add(platform);

      // Left: Tapped Density Drive + 250 mL cylinder
      const tapBox = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.78, 1.6), bodyWhite);
      tapBox.position.set(-1.15, 0.69, 0);
      root.add(tapBox);

      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.18, 12), darkMetal);
      pedestal.position.set(-1.15, 1.17, 0);
      root.add(pedestal);

      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.75, 12), glassMat);
      cyl.position.set(-1.15, 2.13, 0);
      root.add(cyl);

      const powder = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.85, 12), makeRoundedChassisMat(0xfde68a, 0.85, 0));
      powder.position.set(-1.15, 1.68, 0);
      root.add(powder);

      // Right: 3D Electromagnetic Sieve Shaker Stack (5 stacked stainless sieves + tie rods)
      const sieveDrive = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.96, 0.72, 12), accentTeal);
      sieveDrive.position.set(1.1, 0.66, 0);
      root.add(sieveDrive);

      for (let i = 0; i < 5; i++) {
        const sieve = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.34, 12), steelMat);
        sieve.position.set(1.1, 1.22 + i * 0.36, 0);
        root.add(sieve);
      }

      // Tie rods
      [-0.84, 0.84].forEach((ox) => {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.05, 12), darkMetal);
        rod.position.set(1.1 + ox, 2.0, 0);
        root.add(rod);
      });

      addScreenPanel(root, 1.15, 0.52, -1.15, 0.72, 0.83, -0.3, 'USP <616> TAP', 'HR 1.14 | Carr 12%', '#38bdf8');
      break;
    }

    case 'generic_vacuum_leak_tester': {
      // Digital vacuum controller box + thick cast acrylic bell jar with blue methylene dye & blister card
      const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.35, 2.0), bodyWhite);
      consoleBox.position.set(1.05, 0.675, 0);
      root.add(consoleBox);

      const jarBase = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.22, 0.24, 12), bodySlate);
      jarBase.position.set(-1.05, 0.12, 0);
      root.add(jarBase);

      const bellJar = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.06, 1.85, 12), glassMat);
      bellJar.position.set(-1.05, 1.15, 0);
      root.add(bellJar);

      const blueDye = new THREE.Mesh(
        new THREE.CylinderGeometry(1.0, 1.0, 1.15, 12),
        makeGlassMat(0x0284c7, 0.56)
      );
      blueDye.position.set(-1.05, 0.80, 0);
      root.add(blueDye);

      // Blister strip submerged inside dye
      const blister = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.08, 0.65), steelMat);
      blister.position.set(-1.05, 0.68, 0);
      blister.rotation.z = 0.08;
      root.add(blister);

      const topLid = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.16, 12), bodySlate);
      topLid.position.set(-1.05, 2.15, 0);
      root.add(topLid);

      // Vacuum analog dial gauge on lid
      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 12), steelMat);
      dial.rotation.x = Math.PI / 2;
      dial.position.set(-1.05, 2.42, 0.2);
      root.add(dial);

      addScreenPanel(root, 1.55, 0.85, 1.05, 0.72, 1.04, -0.1, 'ASTM D3078 VAC', '-650 mbar | 120s HOLD', '#0ea5e9');
      break;
    }

    case 'generic_cbc_hematology': {
      // Dual-bay clinical hematology analyzer + 50-tube EDTA autoloader rack + flow laser window
      const body = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.25, 2.2), bodyWhite);
      body.position.set(0.25, 1.125, -0.1);
      root.add(body);

      const accentBand = new THREE.Mesh(new THREE.BoxGeometry(3.44, 0.28, 2.24), accentTeal);
      accentBand.position.set(0.25, 2.15, -0.1);
      root.add(accentBand);

      // Autoloader front sampler tray + lavender-top EDTA tubes
      const rackTray = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.26, 0.9), bodySlate);
      rackTray.position.set(-0.35, 0.13, 1.25);
      root.add(rackTray);

      for (let i = 0; i < 6; i++) {
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.56, 16), glassMat);
        tube.position.set(-1.05 + i * 0.28, 0.50, 1.25);
        root.add(tube);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.11, 16), makeRoundedChassisMat(0x7c3aed, 0.3, 0.1));
        cap.position.set(-1.05 + i * 0.28, 0.81, 1.25);
        root.add(cap);
      }

      // Laser cytometry inspection bay on right
      const cytBay = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.15, 0.12), glassMat);
      cytBay.position.set(1.25, 1.18, 1.02);
      root.add(cytBay);

      addScreenPanel(root, 1.45, 0.95, -0.25, 1.32, 1.05, -0.05, 'CBC 5-PART DIFF', 'WBC 6.8 | Hb 14.2', '#38bdf8');
      break;
    }

    case 'generic_coagulation_analyzer': {
      // Benchtop optical coagulation analyzer with reagent carousel & pre-heated probe arm
      const base = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.35, 2.3), bodyWhite);
      base.position.set(0, 0.675, 0);
      root.add(base);

      // Reagent rotor (cooled cover)
      const reagRing = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.78, 0.35, 12), accentTeal);
      reagRing.position.set(-0.85, 1.48, 0.1);
      root.add(reagRing);

      // Cuvette incubator track
      const track = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.25, 12), bodySlate);
      track.position.set(0.75, 1.45, 0.15);
      root.add(track);

      // Pipetting gantry arm
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.05, 12), darkMetal);
      tower.position.set(-0.05, 1.85, -0.45);
      root.add(tower);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 0.18), steelMat);
      arm.position.set(0.35, 2.32, 0.05);
      root.add(arm);

      addScreenPanel(root, 1.35, 0.8, 0, 0.75, 1.18, -0.2, 'COAG PT/INR', 'PT 11.8s | INR 1.02', '#f43f5e');
      break;
    }

    case 'generic_clinical_chemistry': {
      // Full-floor high-throughput chemistry analyzer: dual carousels + 3 gantry arms + ISE tower
      const cabinet = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.65, 2.4), bodyWhite);
      cabinet.position.set(0, 0.825, 0);
      root.add(cabinet);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(4.44, 0.18, 2.44), accentTeal);
      trim.position.set(0, 1.58, 0);
      root.add(trim);

      // Reagent disk + Reaction cuvette rotor + Sample disk
      const diskColors = [0x0284c7, 0x0f172a, 0x059669];
      [-1.35, 0.05, 1.35].forEach((dx, idx) => {
        const ring = new THREE.Mesh(
          new THREE.CylinderGeometry(idx === 1 ? 0.72 : 0.6, idx === 1 ? 0.72 : 0.6, 0.16, 12),
          makeRoundedChassisMat(diskColors[idx], 0.25, 0.35)
        );
        ring.position.set(dx, 1.72, 0.05);
        root.add(ring);
      });

      // Probe columns
      [-0.7, 0.72].forEach((px) => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.95, 12), darkMetal);
        col.position.set(px, 2.1, -0.55);
        root.add(col);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.11, 0.16), steelMat);
        arm.position.set(px + 0.15, 2.52, -0.15);
        root.add(arm);
      });

      // Attached monitor arm
      addScreenPanel(root, 1.65, 1.0, 1.85, 2.55, 0.45, 0, 'BIOCHEM 600 T/H', 'ALT 24 | CREA 0.88', '#10b981');
      break;
    }

    case 'generic_clia_elisa_analyzer': {
      // Enclosed dark-chamber CLIA workstation with magnetic wash carousel & panoramic smoked lid
      const body = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.55, 2.4), bodyWhite);
      body.position.set(0, 0.775, 0);
      root.add(body);

      const hood = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.85, 2.15), makeGlassMat(0x0ea5e9, 0.24));
      hood.position.set(0, 1.98, 0);
      root.add(hood);

      const darkChamber = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.65, 12), bodySlate);
      darkChamber.position.set(1.15, 1.88, -0.2);
      root.add(darkChamber);

      const washRing = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.22, 12), makeRoundedChassisMat(0x6366f1, 0.25, 0.3));
      washRing.position.set(-0.2, 1.66, 0.15);
      root.add(washRing);

      // Tip rack on left
      const tipRack = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, 0.68), accentEmerald);
      tipRack.position.set(-1.3, 1.66, 0.25);
      root.add(tipRack);

      addScreenPanel(root, 1.55, 0.95, 0, 0.88, 1.24, -0.15, 'CLIA PMT IMMUNO', 'TSH 1.85 | TnI <3 pg', '#8b5cf6');
      break;
    }

    case 'generic_abg_ise_analyzer': {
      // Compact STAT clinical ABG + CO-oximeter with side reagent pack & front syringe aspirator
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.95, 2.0), bodyWhite);
      chassis.position.set(0, 0.975, 0);
      root.add(chassis);

      const frontSlope = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 0.5), bodySlate);
      frontSlope.position.set(0, 1.48, 0.82);
      frontSlope.rotation.x = -0.35;
      root.add(frontSlope);

      // Heparinized arterial blood syringe plugged into inlet port
      const port = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.24, 12), steelMat);
      port.rotation.x = Math.PI / 2;
      port.position.set(-0.85, 0.68, 1.1);
      root.add(port);

      const syringe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.72, 12), makeGlassMat(0xfef2f2, 0.5));
      syringe.rotation.x = Math.PI / 2;
      syringe.position.set(-0.85, 0.68, 1.52);
      root.add(syringe);

      const bloodCore = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.42, 16), makeRoundedChassisMat(0xb91c1c, 0.4, 0.05));
      bloodCore.rotation.x = Math.PI / 2;
      bloodCore.position.set(-0.85, 0.68, 1.42);
      root.add(bloodCore);

      // Side snap-in calibrant pack
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1.35, 1.5), accentTeal);
      pack.position.set(1.45, 0.85, 0.05);
      root.add(pack);

      addScreenPanel(root, 1.85, 0.9, 0, 1.52, 1.08, -0.35, 'ABG STAT pH/ISE', 'pH 7.40 | pO2 96 mmHg', '#06b6d4');
      break;
    }

    case 'generic_dna_rna_extractor': {
      // Enclosed extraction cabinet with glowing 254 nm UV-C interior + 96-rod magnetic head
      const body = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.3, 2.3), bodyWhite);
      body.position.set(0, 1.15, 0);
      root.add(body);

      const chamber = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.35, 1.75), makeGlassMat(0x818cf8, 0.28));
      chamber.position.set(0, 1.35, 0.25);
      root.add(chamber);

      // UV-C glow bar at top
      const uvcTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 2.2, 16),
        new THREE.MeshBasicMaterial({ color: 0xa855f7 })
      );
      uvcTube.rotation.z = Math.PI / 2;
      uvcTube.position.set(0, 1.92, 0.15);
      root.add(uvcTube);

      // 96-Well Deep Plate + Magnetic Rod Gantry
      const deepPlate = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.28, 1.0), makeRoundedChassisMat(0xe2e8f0, 0.35, 0.1));
      deepPlate.position.set(0, 0.82, 0.15);
      root.add(deepPlate);

      const magHead = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.22, 0.95), accentTeal);
      magHead.position.set(0, 1.48, 0.15);
      root.add(magHead);

      addScreenPanel(root, 1.2, 0.65, 0, 0.36, 1.18, -0.15, 'MAG-BEAD DNA/RNA', 'UV-C READY | 32 WELLS', '#a855f7');
      break;
    }

    case 'generic_qpcr_cycler': {
      // Precision Real-Time qPCR Thermal Cycler with 105°C heated lid + 96-well optical plate + Ct amplification plot
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.45, 2.6), bodyWhite);
      base.position.set(0, 0.725, 0);
      root.add(base);

      const frontGrill = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.36, 0.1), bodySlate);
      frontGrill.position.set(0, 0.34, 1.31);
      root.add(frontGrill);

      // Silver 96-well Peltier Block + PCR Plate
      const block = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.22, 1.25), steelMat);
      block.position.set(0, 1.54, -0.1);
      root.add(block);

      const pcrPlate = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.12, 0.96), makeGlassMat(0x38bdf8, 0.55));
      pcrPlate.position.set(0, 1.71, -0.1);
      root.add(pcrPlate);

      // Hinged 105°C optical compression lid raised slightly at 35° to showcase wells + LED head
      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 1.65, -0.95);
      lidPivot.rotation.x = -0.45;
      const lidShell = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.55, 1.95), bodySlate);
      lidShell.position.set(0, 0.28, 0.95);
      lidPivot.add(lidShell);
      const heatedPlate = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 1.15), makeMetalMat(0xf59e0b, 0.22, 0.85));
      heatedPlate.position.set(0, -0.02, 0.95);
      lidPivot.add(heatedPlate);
      root.add(lidPivot);

      // Attached large bioinformatics monitor on right side
      addScreenPanel(root, 1.85, 1.15, 1.95, 1.75, 0.2, 0, 'qPCR REAL-TIME', 'Ct 21.4 | FAM/HEX PASS', '#10b981');
      break;
    }

    case 'generic_pcr_thermal_cycler': {
      // Conventional & Gradient 96-Well PCR Thermal Cycler
      const pcrBody = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.15, 2.35), bodyWhite);
      pcrBody.position.set(0, 0.575, 0);
      root.add(pcrBody);

      // Front cooling intake grill
      const intakeGrill = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.30, 0.08), bodySlate);
      intakeGrill.position.set(0, 0.28, 1.19);
      root.add(intakeGrill);

      // 12-Zone Gradient Peltier Thermal Block (Cyan -> Rose horizontal heat gradient)
      const gradBlock = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.18, 1.12), steelMat);
      gradBlock.position.set(0, 1.24, -0.15);
      root.add(gradBlock);
      [0x38bdf8, 0x2dd4bf, 0xf59e0b, 0xf43f5e].forEach((zoneCol, zi) => {
        const zoneStrip = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.06, 0.96),
          new THREE.MeshStandardMaterial({ color: zoneCol, emissive: zoneCol, emissiveIntensity: 0.45, roughness: 0.25 })
        );
        zoneStrip.position.set(-0.57 + zi * 0.38, 1.36, -0.15);
        root.add(zoneStrip);
      });

      // Hinged 105°C Heated Compression Lid raised open at 30°
      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 1.34, -0.82);
      lidPivot.rotation.x = -0.52;
      const lidHousing = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.36, 1.65), bodySlate);
      lidHousing.position.set(0, 0.18, 0.72);
      lidPivot.add(lidHousing);
      const camHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.1, 14), accentTeal);
      camHandle.rotation.z = Math.PI / 2;
      camHandle.position.set(0, 0.22, 1.56);
      lidPivot.add(camHandle);
      root.add(lidPivot);

      addScreenPanel(root, 1.35, 0.65, 0, 0.78, 1.18, -0.45, 'GRADIENT PCR', '95°C -> 52-64°C -> 72°C', '#6366f1');
      break;
    }

    case 'generic_electrophoresis_system': {
      // Horizontal Agarose Gel Tank + HV Programmable Power Supply + Glowing DNA Bands
      // Left: UV-Transparent Gel Tank
      const tankBase = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.22, 1.8), bodyWhite);
      tankBase.position.set(-0.85, 0.11, 0);
      root.add(tankBase);

      const bufferTank = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.62, 1.65), makeGlassMat(0xbae6fd, 0.32));
      bufferTank.position.set(-0.85, 0.52, 0);
      root.add(bufferTank);

      // Agarose gel slab inside tank with glowing CYAN/VIOLET DNA ladder & amplicon bands
      const gelTray = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.12, 1.2), makeGlassMat(0x38bdf8, 0.5));
      gelTray.position.set(-0.85, 0.42, 0);
      root.add(gelTray);

      [0.45, 0.22, -0.05, -0.35].forEach((bz, bi) => {
        const bandMat = new THREE.MeshBasicMaterial({ color: bi % 2 === 0 ? 0x22d3ee : 0xa855f7 });
        for (let lane = 0; lane < 4; lane++) {
          if ((bi + lane) % 2 === 0 || lane === 0) {
            const band = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 0.055), bandMat);
            band.position.set(-1.32 + lane * 0.31, 0.50, bz);
            root.add(band);
          }
        }
      });

      // Cathode (Black -) and Anode (Red +) Terminal Shrouds
      const cathodePlug = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.28, 14),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 })
      );
      cathodePlug.position.set(-1.65, 0.92, -0.58);
      root.add(cathodePlug);
      const anodePlug = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.28, 14),
        new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
      );
      anodePlug.position.set(-1.65, 0.92, 0.58);
      root.add(anodePlug);

      // Magnetic HV Safety Lid on top
      const safetyLid = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.14, 1.72), makeGlassMat(0x818cf8, 0.28));
      safetyLid.position.set(-0.85, 0.89, 0);
      root.add(safetyLid);

      // Right: 300V / 400mA Programmable Power Supply Unit
      const psuBody = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.28, 1.65), bodySlate);
      psuBody.position.set(1.55, 0.64, 0);
      root.add(psuBody);
      addScreenPanel(root, 1.15, 0.65, 1.55, 0.92, 0.85, -0.2, 'HV POWER 300V', '120V | 48mA | 32m', '#38bdf8');
      break;
    }

    case 'generic_water_activity_meter': {
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.25, 2.3), bodyWhite);
      chassis.position.set(0, 0.625, -0.1);
      root.add(chassis);
      const topSlope = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.22, 1.4), bodySlate);
      topSlope.position.set(0, 1.28, -0.5);
      root.add(topSlope);

      // Pulled-out circular sample drawer + stainless cup + chilled mirror sensor above
      const drawer = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.28, 1.35), bodySlate);
      drawer.position.set(-0.35, 0.36, 1.05);
      root.add(drawer);
      const sampleCup = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.36, 0.18, 12), steelMat);
      sampleCup.position.set(-0.35, 0.56, 1.18);
      root.add(sampleCup);
      const powderBed = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.08, 12), makeRoundedChassisMat(0xfde68a, 0.6, 0.05));
      powderBed.position.set(-0.35, 0.63, 1.18);
      root.add(powderBed);

      // Salt slurry verification vials beside unit
      [0x38bdf8, 0x10b981, 0xf59e0b].forEach((col, i) => {
        const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.52, 12), makeGlassMat(col, 0.45));
        vial.position.set(1.85, 0.26, -0.45 + i * 0.48);
        root.add(vial);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 12), bodySlate);
        cap.position.set(1.85, 0.56, -0.45 + i * 0.48);
        root.add(cap);
      });

      addScreenPanel(root, 1.55, 0.72, 0.45, 1.42, 0.35, -0.35, 'WATER ACTIVITY aw', '0.421 aw | 25.00 C', '#0ea5e9');
      break;
    }

    case 'generic_capillary_viscometer': {
      // Rear controller tower + illuminated glass +/-0.01C bath + dual Ubbelohde 3-arm capillary tubes
      const rearTower = new THREE.Mesh(new THREE.BoxGeometry(3.5, 2.35, 1.05), bodyWhite);
      rearTower.position.set(0, 1.175, -0.85);
      root.add(rearTower);

      const bathTank = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.1, 1.45), glassMat);
      bathTank.position.set(-0.4, 1.05, 0.42);
      root.add(bathTank);
      const siliconeFluid = new THREE.Mesh(
        new THREE.BoxGeometry(2.26, 1.82, 1.32),
        new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.1, transmission: 0.85, transparent: true, opacity: 0.32 })
      );
      siliconeFluid.position.set(-0.4, 0.98, 0.42);
      root.add(siliconeFluid);

      [-0.88, 0.08].forEach((cx) => {
        const mainTube = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.85, 16), steelMat);
        mainTube.position.set(cx, 1.18, 0.42);
        root.add(mainTube);
        const sideTube = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.65, 14), steelMat);
        sideTube.position.set(cx + 0.18, 1.12, 0.42);
        root.add(sideTube);
        const topBulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), glassMat);
        topBulb.position.set(cx, 1.45, 0.42);
        root.add(topBulb);
        [1.18, 1.66].forEach((gy) => {
          const gate = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.03, 8, 16), accentTeal);
          gate.rotation.x = Math.PI / 2;
          gate.position.set(cx, gy, 0.42);
          root.add(gate);
        });
      });

      // Right solvent wash reservoirs
      [0x38bdf8, 0xf59e0b].forEach((col, i) => {
        const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.95, 12), makeGlassMat(col, 0.55));
        bottle.position.set(1.42, 0.475, 0.15 + i * 0.65);
        root.add(bottle);
      });

      addScreenPanel(root, 1.35, 0.78, 0.65, 1.9, -0.31, 0, 'UBBELOHDE ASTM D445', '34.88 cSt | 40.00 C', '#06b6d4');
      break;
    }

    case 'generic_osmometer': {
      // Sloped white/navy freezing-point cryoscope + left supercooling well + golden nucleation probe head
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.35, 2.2), bodyWhite);
      body.position.set(0.15, 0.675, 0);
      root.add(body);
      const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.45, 1.35), bodySlate);
      upperDeck.position.set(0.15, 1.52, -0.35);
      root.add(upperDeck);

      // Left Peltier supercooling stage + probe head arm
      const wellHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.95, 12), darkMetal);
      wellHousing.position.set(-1.35, 0.85, 0.35);
      root.add(wellHousing);
      const microTube = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.42, 16), glassMat);
      microTube.position.set(-1.35, 1.38, 0.35);
      root.add(microTube);
      const probeHead = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.32, 0.72), bodySlate);
      probeHead.position.set(-1.12, 2.05, 0.35);
      root.add(probeHead);
      const stirWire = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.62, 10), makeMetalMat(0xfbbf24, 0.2, 0.92));
      stirWire.position.set(-1.35, 1.65, 0.35);
      root.add(stirWire);

      addScreenPanel(root, 1.45, 0.78, 0.45, 1.56, 0.35, -0.25, 'MICRO-OSMOMETER', '290 mOsm/kg | ISO', '#38bdf8');
      break;
    }

    case 'generic_powder_flow_tester': {
      // Heavy anti-vibration load-cell base + tall stainless support column + 316L conical funnel + powder cone + laser gauge
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.45, 2.5), bodySlate);
      base.position.set(0, 0.225, 0);
      root.add(base);
      const scalePan = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.1, 12), steelMat);
      scalePan.position.set(-0.2, 0.5, 0.15);
      root.add(scalePan);
      const powderCone = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.48, 28), makeRoundedChassisMat(0xf8fafc, 0.75, 0.04));
      powderCone.position.set(-0.2, 0.79, 0.15);
      root.add(powderCone);

      // Stand column + funnel ring clamp + conical 316L funnel
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.8, 16), steelMat);
      pillar.position.set(-1.05, 1.62, -0.55);
      root.add(pillar);
      const clampArm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.1, 0.14), darkMetal);
      clampArm.position.set(-0.55, 2.15, -0.2);
      clampArm.rotation.y = -0.55;
      root.add(clampArm);
      const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.14, 0.95, 12), steelMat);
      funnel.position.set(-0.2, 2.15, 0.15);
      root.add(funnel);

      // Laser height gauge arm on right
      const laserArm = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.08), accentTeal);
      laserArm.position.set(0.45, 1.38, 0.15);
      root.add(laserArm);

      addScreenPanel(root, 1.15, 0.68, 0.82, 0.88, 1.1, -0.35, 'USP <1174> FLOW', '29.4 deg | 14.2 g/s', '#f59e0b');
      break;
    }

    case 'generic_helium_pycnometer': {
      // Machined dual-chamber isothermal block + stainless bayonet cell cap + pressure gauge + OLED readout
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.45, 2.3), bodyWhite);
      chassis.position.set(0, 0.725, 0);
      root.add(chassis);
      const blockPlate = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.2, 1.65), steelMat);
      blockPlate.position.set(-0.35, 1.52, -0.15);
      root.add(blockPlate);

      // Sample chamber cup + bayonet knurled cap + reference chamber cap
      const sampleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.35, 12), darkMetal);
      sampleCap.position.set(-0.75, 1.78, 0.1);
      root.add(sampleCap);
      const barHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.95, 12), steelMat);
      barHandle.rotation.z = Math.PI / 2;
      barHandle.position.set(-0.75, 1.98, 0.1);
      root.add(barHandle);

      const expCap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.28, 12), steelMat);
      expCap.position.set(0.1, 1.74, -0.2);
      root.add(expCap);

      // Top He regulator gauge
      const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 12), accentEmerald);
      gauge.rotation.x = Math.PI / 2;
      gauge.position.set(1.05, 1.75, -0.4);
      root.add(gauge);

      addScreenPanel(root, 1.35, 0.75, 0.78, 1.05, 1.18, -0.25, 'He PYCNOMETER', 'rho 1.482 g/cm3', '#06b6d4');
      break;
    }

    case 'generic_subvisible_particle_counter': {
      // Laser light-obscuration liquid counter with left sample stirrer + glass vial + central syringe drive + HIAC readout
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.95, 1.85, 2.05), bodyWhite);
      chassis.position.set(0.35, 0.925, -0.1);
      root.add(chassis);

      // Left sampling stage + magnetic stirrer + glass parenteral vial
      const stirBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.3, 1.2), bodySlate);
      stirBase.position.set(-1.55, 0.15, 0.25);
      root.add(stirBase);
      const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.78, 12), glassMat);
      vial.position.set(-1.55, 0.7, 0.25);
      root.add(vial);
      const probeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.35, 12), steelMat);
      probeTube.position.set(-1.55, 1.35, 0.25);
      root.add(probeTube);

      // Central illuminated cyan laser sensor + vertical stepper syringe pump
      const laserSensor = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.72, 0.32), accentTeal);
      laserSensor.position.set(-0.35, 1.1, 0.95);
      root.add(laserSensor);
      const syringe = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.95, 12), glassMat);
      syringe.position.set(0.5, 1.1, 0.98);
      root.add(syringe);

      addScreenPanel(root, 1.45, 0.85, 1.15, 1.35, 0.95, 0, 'HIAC USP <788>', '>=10um: 142 | PASS', '#0ea5e9');
      break;
    }

    case 'generic_torque_seal_tester': {
      // Left digital 4-peg bottle torque station + right ASTM F88 vertical heat-seal peel stand
      const torqueBase = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.45, 1.9), bodySlate);
      torqueBase.position.set(-1.2, 0.225, 0.1);
      root.add(torqueBase);
      const chuckPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.14, 12), steelMat);
      chuckPlate.position.set(-1.2, 0.52, 0.05);
      root.add(chuckPlate);
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.9, 12), makeGlassMat(0xd97706, 0.35));
      bottle.position.set(-1.2, 1.04, 0.05);
      root.add(bottle);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.2, 12), bodyWhite);
      cap.position.set(-1.2, 1.56, 0.05);
      root.add(cap);

      // Right ASTM F88 peel strength tensile tester column
      const peelBase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.38, 1.8), bodyWhite);
      peelBase.position.set(1.2, 0.19, 0.1);
      root.add(peelBase);
      const peelCol = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.35, 0.38), bodySlate);
      peelCol.position.set(1.55, 1.45, -0.35);
      root.add(peelCol);
      const peelHead = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.3, 0.55), accentEmerald);
      peelHead.position.set(1.2, 1.85, 0.15);
      root.add(peelHead);
      const foilStrip = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.95, 0.03), steelMat);
      foilStrip.position.set(1.2, 1.15, 0.22);
      root.add(foilStrip);

      addScreenPanel(root, 1.25, 0.52, -1.2, 0.42, 1.08, -0.45, 'TORQUE + ASTM F88', '1.42 N.m | 2.6 N/mm', '#06b6d4');
      break;
    }

    case 'generic_soxhlet_fat_extractor': {
      // 6-position heated ceramic hotplate rack + aluminum fat cups + glass reflux columns + coiled condensers
      const rackBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.72, 1.75), bodySlate);
      rackBase.position.set(0, 0.36, 0);
      root.add(rackBase);
      const frameBack = new THREE.Mesh(new THREE.BoxGeometry(3.7, 2.45, 0.25), darkMetal);
      frameBack.position.set(0, 1.58, -0.72);
      root.add(frameBack);

      for (let i = 0; i < 6; i++) {
        const px = -1.45 + i * 0.58;
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.18, 0.42, 12), steelMat);
        cup.position.set(px, 0.93, 0.15);
        root.add(cup);
        const thimbleTube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.82, 12), glassMat);
        thimbleTube.position.set(px, 1.55, 0.15);
        root.add(thimbleTube);
        const condenser = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.95, 12), makeGlassMat(0x38bdf8, 0.55));
        condenser.position.set(px, 2.45, 0.15);
        root.add(condenser);
      }

      addScreenPanel(root, 1.25, 0.52, -1.05, 0.36, 0.9, -0.15, 'SOXHLET 6-POS', '18.4% FAT | 94% REC', '#f59e0b');
      break;
    }

    case 'generic_turbidity_meter': {
      // Sculpted dark/white nephelometer with open circular optical well showing glass vial + Formazin standards rack
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.95, 2.4), bodyWhite);
      body.position.set(-0.2, 0.475, 0);
      root.add(body);
      const topShell = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.35, 1.45), bodySlate);
      topShell.position.set(-0.2, 1.12, -0.42);
      root.add(topShell);

      // Front circular sample well + glowing 25mm glass vial
      const wellRing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.38, 12), darkMetal);
      wellRing.position.set(-0.85, 1.05, 0.58);
      root.add(wellRing);
      const sampleVial = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.72, 12), glassMat);
      sampleVial.position.set(-0.85, 1.32, 0.58);
      root.add(sampleVial);

      // Right 4-vial StablCal / Formazin reference set
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.2, 2.1), bodySlate);
      rack.position.set(1.75, 0.1, 0);
      root.add(rack);
      [0.1, 0.25, 0.5, 0.85].forEach((op, idx) => {
        const v = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.65, 16), makeGlassMat(0xfef3c7, 1 - op * 0.6));
        v.position.set(1.75, 0.52, -0.72 + idx * 0.48);
        root.add(v);
      });

      addScreenPanel(root, 1.38, 0.72, 0.38, 1.18, 0.48, -0.35, 'TURBIDITY 90 DEG', '0.24 NTU | EPA 180.1', '#0ea5e9');
      break;
    }

    case 'generic_xrf_analyzer': {
      // Armored white/purple ED-XRF spectrometer + lifted leaded safety lid + 12-cup autosampler + X-ray warning beacon
      const base = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.45, 2.7), bodyWhite);
      base.position.set(0, 0.725, 0);
      root.add(base);
      const purpleTrim = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.28, 2.72), makeRoundedChassisMat(0x6d28d9, 0.3, 0.2));
      purpleTrim.position.set(0, 1.35, 0);
      root.add(purpleTrim);

      // Open tray showing 12-position circular autosampler
      const carousel = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.14, 12), darkMetal);
      carousel.position.set(0, 1.52, 0.12);
      root.add(carousel);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.18, 14), makeGlassMat(0xfbbf24, 0.45));
        cup.position.set(Math.cos(a) * 0.62, 1.64, 0.12 + Math.sin(a) * 0.62);
        root.add(cup);
      }

      // Raised leaded safety hood
      const hoodPivot = new THREE.Group();
      hoodPivot.position.set(0, 1.52, -1.1);
      hoodPivot.rotation.x = -0.35;
      const hood = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.48, 2.1), bodySlate);
      hood.position.set(0, 0.24, 1.05);
      hoodPivot.add(hood);
      root.add(hoodPivot);

      // Yellow X-ray status beacon
      const beacon = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.24, 16),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.7 })
      );
      beacon.position.set(-1.3, 1.62, -0.9);
      root.add(beacon);

      addScreenPanel(root, 1.48, 0.72, 0, 0.75, 1.38, -0.18, 'ED-XRF SDD 50 kV', 'SULFUR 8.2 ppm | ASTM', '#8b5cf6');
      break;
    }

    case 'generic_bomb_calorimeter': {
      // Heavy blue/slate isoperibol bucket cabinet + stainless 30-bar bomb + external O2 cylinder + screen
      const cabinet = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.65, 2.3), bodyWhite);
      cabinet.position.set(-0.2, 0.825, 0);
      root.add(cabinet);
      const jacketWall = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.78, 1.35, 12), accentTeal);
      jacketWall.position.set(-0.75, 1.35, 0);
      root.add(jacketWall);
      const bombVessel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.92, 12), steelMat);
      bombVessel.position.set(0.45, 2.08, 0.25);
      root.add(bombVessel);
      const bombHead = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.38, 0.22, 12), darkMetal);
      bombHead.position.set(0.45, 2.58, 0.25);
      root.add(bombHead);

      // Green Oxygen 30-bar supply cylinder on right
      const o2Tank = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.1, 12), accentEmerald);
      o2Tank.position.set(1.95, 1.05, -0.2);
      root.add(o2Tank);
      const regGauge = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 16), steelMat);
      regGauge.rotation.x = Math.PI / 2;
      regGauge.position.set(1.95, 2.25, -0.1);
      root.add(regGauge);

      addScreenPanel(root, 1.38, 0.72, 0.45, 1.1, 1.18, -0.2, 'BOMB CALORIMETER', '44.12 MJ/kg | ASTM D240', '#f97316');
      break;
    }

    case 'generic_flash_point_tester': {
      // Compact Pensky-Martens ASTM D93 closed-cup flash tester + brass cup + overhead stirrer/igniter arm
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.15, 2.4), bodySlate);
      base.position.set(0, 0.575, 0);
      root.add(base);
      const heaterCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.72, 0.68, 12), darkMetal);
      heaterCollar.position.set(0, 1.48, -0.1);
      root.add(heaterCollar);
      const brassCup = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.44, 0.52, 12), makeMetalMat(0xf59e0b, 0.25, 0.88));
      brassCup.position.set(0, 1.65, -0.1);
      root.add(brassCup);

      // Overhead motorized stirrer + pivoting dip igniter tower
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.45, 0.45), bodyWhite);
      tower.position.set(-0.78, 1.85, -0.55);
      root.add(tower);
      const stirMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.45, 12), steelMat);
      stirMotor.position.set(0, 2.45, -0.1);
      root.add(stirMotor);
      const igniterArm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 0.14), makeMetalMat(0xef4444, 0.3, 0.7));
      igniterArm.position.set(-0.28, 2.18, -0.1);
      root.add(igniterArm);

      addScreenPanel(root, 1.48, 0.65, 0, 0.55, 1.24, -0.22, 'PENSKY-MARTENS D93', 'FLASH 64.5 C | CORR', '#ea580c');
      break;
    }

    case 'generic_orbital_shaker': {
      // Heavy powder-coated shaker base + spring-clamp orbital platform + 4 Erlenmeyer broth flasks
      const base = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.68, 2.5), bodyWhite);
      base.position.set(0, 0.34, 0);
      root.add(base);

      const frontSlope = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.42, 0.42), bodySlate);
      frontSlope.position.set(0, 0.34, 1.22);
      frontSlope.rotation.x = -0.35;
      root.add(frontSlope);

      const platform = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.14, 2.2), steelMat);
      platform.position.set(0, 0.84, -0.08);
      root.add(platform);

      const rubberMat = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.04, 2.02), darkMetal);
      rubberMat.position.set(0, 0.93, -0.08);
      root.add(rubberMat);

      const brothMat = makeGlassMat(0xf59e0b, 0.58);
      const positions = [
        [-0.72, -0.55],
        [0.72, -0.55],
        [-0.72, 0.42],
        [0.72, 0.42],
      ];
      positions.forEach(([fx, fz]) => {
        const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.42, 0.72, 12), glassMat);
        cone.position.set(fx, 1.32, fz);
        root.add(cone);
        const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 0.28, 12), brothMat);
        liquid.position.set(fx, 1.1, fz);
        root.add(liquid);
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.28, 12), glassMat);
        neck.position.set(fx, 1.82, fz);
        root.add(neck);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.14, 12), accentTeal);
        cap.position.set(fx, 1.98, fz);
        root.add(cap);
      });

      addScreenPanel(root, 1.48, 0.42, 0, 0.44, 1.34, -0.35, 'ORBITAL SHAKER', '220 RPM | 32.5 C', '#10b981');
      break;
    }

    case 'generic_steam_autoclave': {
      // Stainless autoclave cabinet + cylindrical 316L pressure chamber + handwheel locking door + top pressure gauge
      const outer = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.25, 2.5), steelMat);
      outer.position.set(0, 1.625, 0);
      root.add(outer);

      const sideStripe = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.48, 2.54), accentTeal);
      sideStripe.position.set(0, 2.95, 0);
      root.add(sideStripe);

      const chamberCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 0.26, 12), darkMetal);
      chamberCollar.rotation.x = Math.PI / 2;
      chamberCollar.position.set(0, 1.65, 1.24);
      root.add(chamberCollar);

      const chamberDoor = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.14, 12), steelMat);
      chamberDoor.rotation.x = Math.PI / 2;
      chamberDoor.position.set(0, 1.65, 1.38);
      root.add(chamberDoor);

      // Handwheel spider lock
      const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 8, 16), darkMetal);
      wheelRing.position.set(0, 1.65, 1.54);
      root.add(wheelRing);
      const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.16, 16), accentTeal);
      wheelHub.rotation.x = Math.PI / 2;
      wheelHub.position.set(0, 1.65, 1.5);
      root.add(wheelHub);

      // Analog chamber & jacket gauges
      [-0.75, 0.75].forEach((gx) => {
        const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 12), bodyWhite);
        gauge.rotation.x = Math.PI / 2;
        gauge.position.set(gx, 2.95, 1.29);
        root.add(gauge);
      });

      // Top steam exhaust pipe & silencer
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.55, 16), darkMetal);
      pipe.position.set(0.85, 3.52, -0.6);
      root.add(pipe);

      addScreenPanel(root, 1.1, 0.52, 0, 2.95, 1.3, 0, 'AUTOCLAVE F0', '121.0 C | 15.2 PSI', '#f97316');
      break;
    }

    case 'generic_dry_heat_oven': {
      // Double-walled thermal oven + windowed door with glowing 250C depyrogenation vials on stainless shelves
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.9, 3.1, 2.3), bodyWhite);
      chassis.position.set(0, 1.55, 0);
      root.add(chassis);

      const topConsole = new THREE.Mesh(new THREE.BoxGeometry(2.92, 0.52, 2.34), bodySlate);
      topConsole.position.set(0, 2.86, 0.02);
      root.add(topConsole);

      const door = new THREE.Mesh(new THREE.BoxGeometry(2.58, 2.28, 0.16), steelMat);
      door.position.set(0, 1.38, 1.16);
      root.add(door);

      const windowPane = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.45, 0.08), makeGlassMat(0xfb923c, 0.36));
      windowPane.position.set(0, 1.4, 1.22);
      root.add(windowPane);

      // Three shelves + depyrogenation ampoules visible behind glass
      [0.92, 1.4, 1.88].forEach((sy) => {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.04, 0.4), steelMat);
        shelf.position.set(0, sy, 1.05);
        root.add(shelf);
        for (let vx = -0.5; vx <= 0.5; vx += 0.25) {
          const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 12), glassMat);
          vial.position.set(vx, sy + 0.14, 1.08);
          root.add(vial);
        }
      });

      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.65, 0.12), darkMetal);
      handle.position.set(1.08, 1.38, 1.28);
      root.add(handle);

      const exhaustFlap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.34, 12), darkMetal);
      exhaustFlap.position.set(-0.85, 3.28, -0.5);
      root.add(exhaustFlap);

      addScreenPanel(root, 1.38, 0.42, 0, 2.86, 1.21, 0, 'DRY HEAT 250 C', '3-LOG ENDOTOXIN KILL', '#f59e0b');
      break;
    }

    case 'generic_microbial_incubator': {
      // Tall dual-zone insulated microbiological incubator with glass inner door & stacked agar plates
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.75, 3.55, 2.35), bodyWhite);
      body.position.set(0, 1.775, 0);
      root.add(body);

      const crown = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.54, 2.4), bodySlate);
      crown.position.set(0, 3.3, 0.02);
      root.add(crown);

      const innerGlass = new THREE.Mesh(new THREE.BoxGeometry(2.25, 2.65, 0.08), glassMat);
      innerGlass.position.set(0, 1.62, 1.15);
      root.add(innerGlass);

      // Three shelf stacks of Petri dishes (TSA & SDA agar)
      [0.75, 1.55, 2.35].forEach((sy, sIdx) => {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.05, 1.4), steelMat);
        shelf.position.set(0, sy, 0.3);
        root.add(shelf);
        for (let px = -0.65; px <= 0.65; px += 0.65) {
          for (let stack = 0; stack < 3; stack++) {
            const dish = new THREE.Mesh(
              new THREE.CylinderGeometry(0.24, 0.24, 0.07, 12),
              sIdx === 0 ? makeGlassMat(0xfde68a, 0.55) : makeGlassMat(0xfca5a5, 0.5)
            );
            dish.position.set(px, sy + 0.06 + stack * 0.08, 0.72);
            root.add(dish);
          }
        }
      });

      // Swung-open insulated outer door on left
      const outerDoor = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.8, 2.28), bodyWhite);
      outerDoor.position.set(-1.58, 1.62, 1.72);
      outerDoor.rotation.y = 0.35;
      root.add(outerDoor);

      addScreenPanel(root, 1.45, 0.44, 0, 3.3, 1.24, 0, 'INCUBATOR USP <61>', 'TSA 32.5C | SDA 22.5C', '#14b8a6');
      break;
    }

    case 'generic_colony_counter': {
      // Slanted darkfield LED illumination base + Petri plate + gooseneck magnifying lens + handheld clicker
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.52, 2.5), bodyWhite);
      base.position.set(0, 0.26, 0);
      root.add(base);

      const stage = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.22, 2.0), bodySlate);
      stage.position.set(0, 0.62, -0.08);
      stage.rotation.x = 0.16;
      root.add(stage);

      const ledRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.68, 0.06, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.75 })
      );
      ledRing.rotation.x = Math.PI / 2 + 0.16;
      ledRing.position.set(0, 0.76, -0.05);
      root.add(ledRing);

      const petri = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.12, 12), makeGlassMat(0xfef3c7, 0.55));
      petri.rotation.x = 0.16;
      petri.position.set(0, 0.78, -0.05);
      root.add(petri);

      // Articulated arm & magnifying lens
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.95, 16), steelMat);
      post.position.set(-0.92, 1.45, -0.78);
      root.add(post);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.12), steelMat);
      arm.position.set(-0.42, 2.38, -0.45);
      arm.rotation.y = -0.55;
      root.add(arm);
      const lensRim = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.06, 8, 16), darkMetal);
      lensRim.rotation.x = Math.PI / 2 + 0.16;
      lensRim.position.set(0, 2.28, -0.05);
      root.add(lensRim);
      const lensGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.04, 12), glassMat);
      lensGlass.rotation.x = 0.16;
      lensGlass.position.set(0, 2.28, -0.05);
      root.add(lensGlass);

      // Counting marker pen beside unit
      const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.9, 14), accentEmerald);
      pen.rotation.z = Math.PI / 2;
      pen.rotation.y = 0.35;
      pen.position.set(1.55, 0.12, 0.55);
      root.add(pen);

      addScreenPanel(root, 1.42, 0.42, 0, 0.32, 1.28, -0.42, 'COLONY COUNTER', 'COUNT: 142 CFU | PASS', '#84cc16');
      break;
    }

    case 'generic_laminar_flow_cabinet': {
      // Grade A / ISO 5 Biosafety & Laminar Airflow Cabinet on tubular base stand
      const standLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 1.95), darkMetal);
      standLeft.position.set(-1.8, 0.575, 0);
      root.add(standLeft);
      const standRight = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 1.95), darkMetal);
      standRight.position.set(1.8, 0.575, 0);
      root.add(standRight);
      const crossBar = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.12, 0.14), darkMetal);
      crossBar.position.set(0, 0.28, -0.82);
      root.add(crossBar);

      // Main cabinet shell
      const workDeck = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.24, 2.15), steelMat);
      workDeck.position.set(0, 1.26, 0);
      root.add(workDeck);

      const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.9, 2.2, 0.28), bodyWhite);
      backWall.position.set(0, 2.38, -0.94);
      root.add(backWall);

      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.2, 2.12), bodyWhite);
      leftWall.position.set(-1.87, 2.38, 0);
      root.add(leftWall);
      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.2, 2.12), bodyWhite);
      rightWall.position.set(1.87, 2.38, 0);
      root.add(rightWall);

      // Top HEPA H14 filter plenum
      const plenum = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.62, 2.16), bodyWhite);
      plenum.position.set(0, 3.65, 0);
      root.add(plenum);
      const accentHeader = new THREE.Mesh(new THREE.BoxGeometry(3.94, 0.44, 0.18), accentEmerald);
      accentHeader.position.set(0, 3.68, 1.04);
      root.add(accentHeader);

      // HEPA diffuser grid & glowing sterile daylight workzone
      const hepaGrid = new THREE.Mesh(
        new THREE.BoxGeometry(3.45, 0.08, 1.65),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, emissive: 0x38bdf8, emissiveIntensity: 0.25 })
      );
      hepaGrid.position.set(0, 3.3, -0.05);
      root.add(hepaGrid);

      // Tempered glass sliding sash
      const sash = new THREE.Mesh(new THREE.BoxGeometry(3.55, 1.38, 0.06), glassMat);
      sash.position.set(0, 2.6, 0.96);
      sash.rotation.x = -0.08;
      root.add(sash);

      // Armrest bar & agar plates inside Grade A zone
      const armrest = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.08, 0.22), accentEmerald);
      armrest.position.set(0, 1.4, 1.02);
      root.add(armrest);
      for (let px = -0.8; px <= 0.8; px += 0.8) {
        const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 12), makeGlassMat(0xfef08a, 0.55));
        plate.position.set(px, 1.42, 0.15);
        root.add(plate);
      }

      addScreenPanel(root, 1.55, 0.42, 0, 3.68, 1.15, 0, 'ISO 5 / GRADE A', '0.45 m/s | +18 Pa HEPA', '#10b981');
      break;
    }

    case 'generic_membrane_filtration_manifold': {
      // 316L 3-Branch vacuum manifold + 3 transparent filtration funnels + vacuum flask + pump
      const manifoldBar = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.28, 0.65), steelMat);
      manifoldBar.position.set(-0.5, 0.34, 0);
      root.add(manifoldBar);

      const feet = [-2.0, 1.0];
      feet.forEach((fx) => {
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.85), darkMetal);
        foot.position.set(fx, 0.1, 0);
        root.add(foot);
      });

      [-1.55, -0.5, 0.55].forEach((bx) => {
        const frittedBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.22, 12), steelMat);
        frittedBase.position.set(bx, 0.58, 0);
        root.add(frittedBase);

        const membrane = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.03, 12), bodyWhite);
        membrane.position.set(bx, 0.71, 0);
        root.add(membrane);

        const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.27, 0.88, 12), glassMat);
        funnel.position.set(bx, 1.18, 0);
        root.add(funnel);

        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.08, 12), accentTeal);
        lid.position.set(bx, 1.66, 0);
        root.add(lid);

        const valve = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.28), darkMetal);
        valve.position.set(bx, 0.34, 0.42);
        root.add(valve);
      });

      // Trap flask + vacuum pump on right
      const trapFlask = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.48, 1.1, 12), glassMat);
      trapFlask.position.set(1.85, 0.55, -0.15);
      root.add(trapFlask);

      const vacPump = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.78, 1.05), bodySlate);
      vacPump.position.set(1.85, 0.39, 0.95);
      root.add(vacPump);

      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(1.2, 0.34, 0),
            new THREE.Vector3(1.65, 0.75, -0.1),
            new THREE.Vector3(1.85, 1.12, -0.15),
          ]),
          12,
          0.04,
          6,
          false
        ),
        accentTeal
      );
      root.add(tube);

      addScreenPanel(root, 1.0, 0.42, 1.85, 0.46, 1.5, 0, 'FILTRATION 0.45 um', '-450 mbar | USP <61>', '#06b6d4');
      break;
    }

    case 'generic_lal_endotoxin_reader': {
      // Compact heated 96-well kinetic LAL microplate reader with extended tray & optical read head
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.48, 2.55), bodyWhite);
      body.position.set(0, 0.74, -0.12);
      root.add(body);

      const opticDome = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.45, 1.55), bodySlate);
      opticDome.position.set(0, 1.68, -0.35);
      root.add(opticDome);

      const indigoBand = new THREE.Mesh(new THREE.BoxGeometry(2.84, 0.22, 2.58), makeRoundedChassisMat(0x4f46e5, 0.28, 0.2));
      indigoBand.position.set(0, 1.18, -0.12);
      root.add(indigoBand);

      // Extended 96-well microplate tray
      const tray = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.1, 0.98), steelMat);
      tray.position.set(0, 0.56, 1.45);
      root.add(tray);

      const plate = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.14, 0.84), glassMat);
      plate.position.set(0, 0.68, 1.45);
      root.add(plate);

      // Yellow chromogenic reaction wells inside plate
      for (let r = -3; r <= 3; r++) {
        for (let c = -2; c <= 2; c++) {
          const well = new THREE.Mesh(
            new THREE.CylinderGeometry(0.055, 0.055, 0.12, 10),
            makeGlassMat(r < 0 ? 0xfacc15 : 0xe0f2fe, 0.65)
          );
          well.position.set(r * 0.16, 0.7, 1.45 + c * 0.16);
          root.add(well);
        }
      }

      addScreenPanel(root, 1.58, 0.65, 0, 1.85, 0.85, -0.35, 'LAL KINETIC USP <85>', '0.005 EU/mL | SPIKE 98%', '#6366f1');
      break;
    }

    case 'generic_steritest_pump': {
      // Compact 316L stainless isolator-ready peristaltic sterility pump + dual Steritest canisters
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.05, 2.1), steelMat);
      plinth.position.set(-0.2, 0.525, 0);
      root.add(plinth);

      const slantedDeck = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.24, 1.85), bodySlate);
      slantedDeck.position.set(-0.2, 1.14, 0.05);
      slantedDeck.rotation.x = 0.14;
      root.add(slantedDeck);

      // Split peristaltic pump head
      const pumpHead = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.34, 12), steelMat);
      pumpHead.position.set(-0.2, 1.42, 0.12);
      root.add(pumpHead);
      const rotorHub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.4, 12), accentEmerald);
      rotorHub.position.set(-0.2, 1.44, 0.12);
      root.add(rotorHub);

      // Dual Steritest closed canisters beside pump (FTM & TSB)
      const canisterMatFTM = makeGlassMat(0xfef08a, 0.5);
      const canisterMatTSB = makeGlassMat(0xfde68a, 0.5);
      [
        { x: 1.55, z: -0.35, mat: canisterMatFTM },
        { x: 1.55, z: 0.45, mat: canisterMatTSB },
      ].forEach((c) => {
        const can = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.15, 12), glassMat);
        can.position.set(c.x, 0.65, c.z);
        root.add(can);
        const media = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.72, 12), c.mat);
        media.position.set(c.x, 0.44, c.z);
        root.add(media);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 12), accentEmerald);
        cap.position.set(c.x, 1.24, c.z);
        root.add(cap);
      });

      // Twin silicone transfer lines from pump head to canisters
      [-0.35, 0.45].forEach((tz) => {
        const line = new THREE.Mesh(
          new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3([
              new THREE.Vector3(-0.2, 1.44, 0.12),
              new THREE.Vector3(0.7, 1.65, tz),
              new THREE.Vector3(1.55, 1.32, tz),
            ]),
            12,
            0.035,
            6,
            false
          ),
          glassMat
        );
        root.add(line);
      });

      addScreenPanel(root, 1.48, 0.44, -0.2, 0.58, 1.09, -0.22, 'STERITEST USP <71>', '50 RPM | CLOSED LOOP', '#10b981');
      break;
    }

    case 'generic_airborne_particle_counter': {
      // Stainless 316L cleanroom airborne laser particle counter + isokinetic trumpet probe + touchscreen
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.45, 1.7), steelMat);
      body.position.set(0, 0.725, 0);
      root.add(body);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.22, 1.76), accentTeal);
      trim.position.set(0, 1.38, 0);
      root.add(trim);

      // Isokinetic trumpet probe on top mast
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.95, 16), steelMat);
      mast.position.set(-0.65, 1.95, -0.2);
      root.add(mast);
      const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.09, 0.34, 12), steelMat);
      funnel.position.set(-0.65, 2.58, -0.2);
      root.add(funnel);
      const laserGlow = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.05, 12),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      laserGlow.position.set(-0.65, 2.75, -0.2);
      root.add(laserGlow);

      // Zero-count filter port on side
      const port = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 16), darkMetal);
      port.rotation.z = Math.PI / 2;
      port.position.set(1.2, 0.85, 0);
      root.add(port);

      addScreenPanel(root, 1.55, 0.72, 0.25, 0.88, 0.86, 0, 'PARTICLE ISO 14644', '0.5um: 18 | 5um: 0 /m3', '#38bdf8');
      break;
    }

    case 'generic_microbial_air_sampler': {
      // Portable anodized/316L viable microbial air sampler + perforated 300-hole head + 90mm TSA plate
      const chassis = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.95, 1.35, 12), steelMat);
      chassis.position.set(0, 0.675, 0);
      root.add(chassis);

      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.16, 12), accentEmerald);
      collar.position.set(0, 1.38, 0);
      root.add(collar);

      // TSA agar dish visible inside rim
      const agar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.68, 0.14, 12),
        makeGlassMat(0xfde68a, 0.45)
      );
      agar.position.set(0, 1.52, 0);
      root.add(agar);

      // 300-hole perforated 316L impaction head above agar
      const sieveHead = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.82, 0.24, 12), steelMat);
      sieveHead.position.set(0, 1.76, 0);
      root.add(sieveHead);

      const sieveRing = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.025, 8, 16), darkMetal);
      sieveRing.rotation.x = Math.PI / 2;
      sieveRing.position.set(0, 1.89, 0);
      root.add(sieveRing);

      // Handle on side
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.92, 0.28), darkMetal);
      handle.position.set(-1.02, 0.72, 0);
      root.add(handle);

      addScreenPanel(root, 1.1, 0.45, 0, 0.78, 0.86, 0, 'AIR SAMPLER USP<1116>', '100 L/min | 1000 L', '#10b981');
      break;
    }

    case 'generic_bi_auto_reader': {
      // Multi-well rapid biological indicator incubator & fluorescence reader (10 BI vials + LCD)
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.75, 2.0), bodyWhite);
      base.position.set(0, 0.375, 0);
      root.add(base);

      const thermalDeck = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.28, 1.45), bodySlate);
      thermalDeck.position.set(0, 0.89, -0.15);
      root.add(thermalDeck);

      const statusBar = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.12, 2.02), makeRoundedChassisMat(0xf97316, 0.26, 0.2));
      statusBar.position.set(0, 0.72, 0);
      root.add(statusBar);

      // 8 BI ampoules in two rows with green PASS / yellow positive-control caps
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
          const isCtrl = r === 1 && c === 3;
          const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.42, 14), glassMat);
          vial.position.set(-0.75 + c * 0.5, 1.15, -0.42 + r * 0.48);
          root.add(vial);
          const cap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.125, 0.125, 0.11, 14),
            new THREE.MeshStandardMaterial({ color: isCtrl ? 0xfacc15 : 0x10b981, roughness: 0.3 })
          );
          cap.position.set(-0.75 + c * 0.5, 1.38, -0.42 + r * 0.48);
          root.add(cap);
        }
      }

      addScreenPanel(root, 1.7, 0.46, 0, 0.52, 0.96, -0.25, 'BI READER 57.0°C', 'TEST: NEG | CTRL: +', '#f97316');
      break;
    }

    case 'generic_media_preparator_pourer': {
      // Automated Petri dish stacker-pourer carousel + peristaltic pump + molten agar supply flask
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.82, 2.4), bodyWhite);
      plinth.position.set(0, 0.41, 0);
      root.add(plinth);

      // Petri dish carousel tower on left
      const carouselBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.98, 0.22, 12), steelMat);
      carouselBase.position.set(-0.65, 0.93, 0);
      root.add(carouselBase);

      [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((ang) => {
        const px = -0.65 + Math.cos(ang) * 0.55;
        const pz = Math.sin(ang) * 0.55;
        for (let s = 0; s < 5; s++) {
          const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.11, 12), glassMat);
          dish.position.set(px, 1.1 + s * 0.13, pz);
          root.add(dish);
        }
      });

      // UV-shielded acrylic pouring dome
      const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 1.05, 12), makeGlassMat(0xc4b5fd, 0.22));
      dome.position.set(-0.65, 1.56, 0);
      root.add(dome);

      // Peristaltic dispense head + 45 C agar media bottle on right
      const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.35, 12), accentEmerald);
      pump.rotation.x = Math.PI / 2;
      pump.position.set(0.85, 1.12, 0.35);
      root.add(pump);

      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.05, 12), makeGlassMat(0xfef08a, 0.42));
      bottle.position.set(1.15, 1.35, -0.45);
      root.add(bottle);

      addScreenPanel(root, 1.5, 0.52, 0.85, 0.58, 1.18, 0, 'MEDIA POURER 45°C', '18.0 mL/PLATE | 720/h', '#10b981');
      break;
    }

    case 'generic_stomacher_homogenizer': {
      // Stainless 316L Stomacher paddle blender with transparent front window & sterile filter bag
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.9, 1.9), steelMat);
      body.position.set(0, 0.95, 0);
      root.add(body);

      const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.26, 1.94), accentEmerald);
      bezel.position.set(0, 1.82, 0);
      root.add(bezel);

      // Front hinged clamping door with glass inspection window
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.15, 0.14), bodySlate);
      door.position.set(0, 0.86, 0.98);
      root.add(door);

      const win = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.72, 0.08), glassMat);
      win.position.set(0, 0.86, 1.04);
      root.add(win);

      // Visible sterile filter bag & twin paddles inside
      const bag = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.95, 0.14), makeGlassMat(0xfef08a, 0.48));
      bag.position.set(0, 1.02, 0.86);
      root.add(bag);

      [-0.28, 0.28].forEach((px) => {
        const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.65, 0.18), darkMetal);
        paddle.position.set(px, 0.85, 0.74);
        root.add(paddle);
      });

      addScreenPanel(root, 1.5, 0.42, 0, 1.62, 0.96, 0, 'STOMACHER ISO 7218', '250 RPM | 60s CYCLE', '#10b981');
      break;
    }

    case 'generic_biological_microscope': {
      // Weighted optical horseshoe base + C-arm + XY mechanical stage + 4-objective turret + binocular head + digital camera
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.34, 2.15), bodyWhite);
      base.position.set(0, 0.17, 0.05);
      root.add(base);

      const frontRim = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.08, 2.18), accentTeal);
      frontRim.position.set(0, 0.04, 0.05);
      root.add(frontRim);

      // Köhler LED field lens in base
      const kohlerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.08, 12), darkMetal);
      kohlerRing.position.set(0, 0.36, 0.42);
      root.add(kohlerRing);

      const ledDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.03, 12),
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
      );
      ledDisc.position.set(0, 0.40, 0.42);
      root.add(ledDisc);

      // Coaxial coarse/fine focus knobs on base sides
      const focusAxis = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.76, 12), darkMetal);
      focusAxis.rotation.z = Math.PI / 2;
      focusAxis.position.set(0, 0.48, -0.35);
      root.add(focusAxis);

      // Upright C-arm stand + upper cantilever
      const spine = new THREE.Mesh(new THREE.BoxGeometry(0.56, 2.15, 0.62), bodyWhite);
      spine.position.set(0, 1.35, -0.58);
      root.add(spine);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.42, 1.15), bodyWhite);
      arm.position.set(0, 2.28, -0.15);
      root.add(arm);

      // Abbe N.A. 1.25 Phase-Contrast Condenser beneath stage
      const condenser = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.24, 12), darkMetal);
      condenser.position.set(0, 0.96, 0.42);
      root.add(condenser);

      // Black anodized XY mechanical stage + glass slide + Gram smear
      const stage = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.10, 1.15), bodySlate);
      stage.position.set(0, 1.18, 0.38);
      root.add(stage);

      const slide = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.025, 0.28), glassMat);
      slide.position.set(0, 1.245, 0.42);
      root.add(slide);

      const smear = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.012, 16),
        makeRoundedChassisMat(0xa855f7, 0.2, 0.1)
      );
      smear.position.set(0, 1.26, 0.42);
      root.add(smear);

      // 4-objective revolving nosepiece (4x, 10x, 40x, 100x Oil)
      const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.12, 12), darkMetal);
      turret.position.set(0, 1.88, 0.32);
      root.add(turret);

      const objOffsets = [
        { x: 0, z: 0.42, rx: 0, rz: 0, col: 0xf8fafc, h: 0.42 }, // 100x Oil pointing down
        { x: -0.22, z: 0.26, rx: -0.35, rz: 0.35, col: 0x2563eb, h: 0.36 }, // 40x
        { x: 0.22, z: 0.26, rx: -0.35, rz: -0.35, col: 0xeab308, h: 0.30 }, // 10x
        { x: 0, z: 0.12, rx: -0.45, rz: 0, col: 0xef4444, h: 0.25 }, // 4x
      ];
      objOffsets.forEach((o) => {
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.05, o.h, 16), steelMat);
        barrel.position.set(o.x, 1.66, o.z);
        barrel.rotation.x = o.rx;
        barrel.rotation.z = o.rz;
        root.add(barrel);

        const ring = new THREE.Mesh(
          new THREE.CylinderGeometry(0.068, 0.068, 0.04, 16),
          makeRoundedChassisMat(o.col, 0.3, 0.1)
        );
        ring.position.set(o.x, 1.74, o.z);
        ring.rotation.x = o.rx;
        ring.rotation.z = o.rz;
        root.add(ring);
      });

      // Trinocular 30° head + dual 10x eyepieces + top CMOS camera
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.40, 0.72), bodyWhite);
      head.position.set(0, 2.52, 0.18);
      root.add(head);

      [-0.17, 0.17].forEach((ex) => {
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.56, 12), bodySlate);
        tube.position.set(ex, 2.74, 0.62);
        tube.rotation.x = 0.85;
        root.add(tube);
      });

      const cMount = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.34, 12), darkMetal);
      cMount.position.set(0, 2.86, 0.08);
      root.add(cMount);

      const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.34), accentTeal);
      camBody.position.set(0, 3.08, 0.08);
      root.add(camBody);
      break;
    }

    case 'generic_microbial_id_system': {
      // Automated VITEK 2 Microbial ID Benchtop Incubator-Reader + Right Optical McFarland Densitometer
      const idBody = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.85, 1.95), bodyWhite);
      idBody.position.set(-0.75, 0.925, -0.05);
      root.add(idBody);

      const idTopCap = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.18, 1.98), accentTeal);
      idTopCap.position.set(-0.75, 1.78, -0.05);
      root.add(idTopCap);

      // Hinged dark translucent carousel inspection window on top
      const topWindow = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.10, 1.08), glassMat);
      topWindow.position.set(-0.75, 1.89, -0.10);
      root.add(topWindow);

      // Front recessed vacuum card-loading bay
      const bay = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.64, 0.18), bodySlate);
      bay.position.set(-0.75, 0.58, 0.92);
      root.add(bay);

      // 64-well transparent biochemical card + 0.45% saline tube inside bay
      const card = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.44, 0.05), glassMat);
      card.position.set(-0.55, 0.60, 1.03);
      root.add(card);

      const salineTube = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.52, 14), glassMat);
      salineTube.position.set(-1.12, 0.64, 1.04);
      root.add(salineTube);

      // Status LED bar
      const ledBar = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.06, 0.04),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      ledBar.position.set(-0.75, 1.62, 0.94);
      root.add(ledBar);

      // Optical McFarland Densitometer (DensiCHEK) on right bench
      const densiBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.54, 1.28), bodySlate);
      densiBase.position.set(1.18, 0.27, 0.25);
      root.add(densiBase);

      const densiCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.16, 12), steelMat);
      densiCollar.position.set(1.18, 0.60, 0.12);
      root.add(densiCollar);

      // Milky 0.55 McF suspension tube inserted in well
      const mcfTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.09, 0.72, 16),
        makeGlassMat(0xf8fafc, 0.72)
      );
      mcfTube.position.set(1.18, 0.96, 0.12);
      root.add(mcfTube);

      addScreenPanel(root, 1.35, 0.52, -0.75, 1.24, 0.96, 0, 'VITEK ID USP <1113>', '0.55 McF | 99% CONF', '#6366f1');
      break;
    }

    case 'generic_anaerobic_chamber': {
      // Clear Polycarbonate Anaerobic Glove-Box Workstation + Airlock Sleeve + GasPak Jar
      const base = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.42, 1.98), bodySlate);
      base.position.set(-0.1, 0.21, 0);
      root.add(base);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(3.18, 0.10, 2.02), accentEmerald);
      trim.position.set(-0.1, 0.42, 0);
      root.add(trim);

      // Polycarbonate anoxic chamber
      const hood = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.56, 1.66), glassMat);
      hood.position.set(-0.35, 1.25, 0);
      root.add(hood);

      // Corner structural pillars
      [-1.55, 0.85].forEach((px) => {
        [-0.80, 0.80].forEach((pz) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.56, 0.08), darkMetal);
          post.position.set(px, 1.25, pz);
          root.add(post);
        });
      });

      // Internal Petri stacks + colorless resazurin redox indicator strip
      [-0.85, -0.25].forEach((sx) => {
        const petriStack = new THREE.Mesh(
          new THREE.CylinderGeometry(0.24, 0.24, 0.48, 12),
          makeGlassMat(0xfef08a, 0.65)
        );
        petriStack.position.set(sx, 0.72, -0.15);
        root.add(petriStack);
      });

      const resazurinStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.10, 0.42, 0.03),
        makeRoundedChassisMat(0xf8fafc, 0.4, 0.05)
      );
      resazurinStrip.position.set(0.32, 0.72, -0.25);
      root.add(resazurinStrip);

      // Twin front neoprene glove ports
      [-0.82, 0.12].forEach((gx) => {
        const portRing = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.045, 8, 16), darkMetal);
        portRing.position.set(gx, 1.05, 0.84);
        root.add(portRing);

        const sleeve = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.24, 0.42, 16),
          makeRoundedChassisMat(0x475569, 0.7, 0.05)
        );
        sleeve.rotation.x = Math.PI / 2;
        sleeve.position.set(gx, 1.05, 0.66);
        root.add(sleeve);
      });

      // Lateral cylindrical vacuum airlock pass-box
      const airlock = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.72, 12), steelMat);
      airlock.rotation.z = Math.PI / 2;
      airlock.position.set(1.24, 1.05, -0.15);
      root.add(airlock);

      const hatch = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 12), darkMetal);
      hatch.rotation.z = Math.PI / 2;
      hatch.position.set(1.62, 1.05, -0.15);
      root.add(hatch);

      // Companion GasPak polycarbonate anaerobic jar alongside chamber
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.88, 12), glassMat);
      jar.position.set(1.38, 0.86, 0.62);
      root.add(jar);

      const jarLid = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.10, 12), accentTeal);
      jarLid.position.set(1.38, 1.32, 0.62);
      root.add(jarLid);

      addScreenPanel(root, 1.15, 0.44, -0.35, 1.88, 0.86, 0, 'ANAEROBIC <0.1% O2', '35.0°C | CO2 10% | PASS', '#0d9488');
      break;
    }

    case 'generic_antibiotic_zone_reader': {
      // Telecentric Darkfield Inhibition Zone Reader + 245 mm Bioassay Plate + Penicillin Cylinders
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.58, 2.25), bodyWhite);
      base.position.set(0, 0.29, 0);
      root.add(base);

      const darkPlaten = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.06, 1.85), bodySlate);
      darkPlaten.position.set(0, 0.61, 0.12);
      root.add(darkPlaten);

      // Seeded 245 mm bioassay square agar plate
      const assayPlate = new THREE.Mesh(
        new THREE.BoxGeometry(1.52, 0.10, 1.52),
        makeGlassMat(0xfef08a, 0.52)
      );
      assayPlate.position.set(0, 0.68, 0.12);
      root.add(assayPlate);

      // Four crisp circular inhibition halos & 316L stainless Penicillin assay cylinders
      [
        { x: -0.40, z: -0.26, r: 0.24 },
        { x: 0.40, z: -0.26, r: 0.21 },
        { x: -0.40, z: 0.50, r: 0.22 },
        { x: 0.40, z: 0.50, r: 0.26 },
      ].forEach((h) => {
        const haloRing = new THREE.Mesh(
          new THREE.RingGeometry(h.r - 0.03, h.r, 14),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
        );
        haloRing.rotation.x = -Math.PI / 2;
        haloRing.position.set(h.x, 0.74, h.z);
        root.add(haloRing);

        const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 16), steelMat);
        cylinder.position.set(h.x, 0.79, h.z);
        root.add(cylinder);
      });

      // Rear telecentric camera support column & overhead vision ring light
      const column = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.58, 0.42), bodySlate);
      column.position.set(0, 1.38, -0.84);
      root.add(column);

      const headArm = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.24, 1.15), bodyWhite);
      headArm.position.set(0, 2.12, -0.34);
      root.add(headArm);

      const camHead = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.52, 0.28, 12), bodySlate);
      camHead.position.set(0, 1.98, 0.12);
      root.add(camHead);

      const ringLed = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.04, 8, 16),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      ringLed.rotation.x = Math.PI / 2;
      ringLed.position.set(0, 1.83, 0.12);
      root.add(ringLed);

      addScreenPanel(root, 1.35, 0.52, 0, 1.48, -0.58, 0, 'USP <81> BIOASSAY', 'ZONE 18.6 mm | 102.4%', '#0284c7');
      break;
    }

    case 'generic_atp_bioluminometer': {
      // Benchtop charging dock cradling handheld ATP Bioluminometer + Snap-Valve Luciferase Swab rack
      const dock = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.48, 1.50), bodyWhite);
      dock.position.set(-0.38, 0.24, 0);
      root.add(dock);

      const dockTrim = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.09, 1.53), accentEmerald);
      dockTrim.position.set(-0.38, 0.48, 0);
      root.add(dockTrim);

      // Handheld unit tilted in cradle
      const handheldGroup = new THREE.Group();
      handheldGroup.position.set(-0.38, 1.16, 0.04);
      handheldGroup.rotation.x = -0.22;

      const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.66, 0.42), bodySlate);
      handheldGroup.add(body);

      const gripRim = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.10, 0.34), accentEmerald);
      gripRim.position.set(0, -0.15, 0);
      handheldGroup.add(gripRim);

      const chamberCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.20, 12), steelMat);
      chamberCap.position.set(0, 0.90, 0);
      handheldGroup.add(chamberCap);

      addScreenPanel(handheldGroup, 0.62, 0.42, 0, 0.32, 0.22, 0, 'ATP SWAB ISO 18593', '16 RLU | PASS (<30)', '#10b981');
      root.add(handheldGroup);

      // Adjacent Snap-Valve ATP Swab Pen Rack
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.24, 0.88), bodyWhite);
      rack.position.set(1.06, 0.12, 0.14);
      root.add(rack);

      [0.86, 1.26].forEach((sx, idx) => {
        const swabTube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.96, 16), glassMat);
        swabTube.position.set(sx, 0.72, 0.14);
        root.add(swabTube);

        const snapBulb = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.11, 0.22, 16),
          idx === 0 ? accentEmerald : accentTeal
        );
        snapBulb.position.set(sx, 1.28, 0.14);
        root.add(snapBulb);

        const swabLiquid = new THREE.Mesh(
          new THREE.CylinderGeometry(0.065, 0.065, 0.28, 12),
          new THREE.MeshBasicMaterial({ color: idx === 0 ? 0x34d399 : 0x38bdf8 })
        );
        swabLiquid.position.set(sx, 0.38, 0.14);
        root.add(swabLiquid);
      });
      break;
    }

    case 'generic_astm_distillation': {
      // Automated Atmospheric Distillation Analyzer (ASTM D86 / ISO 3405)
      const mainPlinth = new THREE.Mesh(new THREE.BoxGeometry(3.75, 0.34, 2.25), bodySlate);
      mainPlinth.position.set(0, 0.17, 0);
      root.add(mainPlinth);

      // Left Heater & Flask Compartment + Protective Quartz Glass Door
      const heaterHousing = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.85, 1.85), bodyWhite);
      heaterHousing.position.set(-1.12, 1.26, -0.06);
      root.add(heaterHousing);

      const shieldDoor = new THREE.Mesh(new THREE.BoxGeometry(1.10, 1.38, 0.06), glassMat);
      shieldDoor.position.set(-1.12, 1.28, 0.89);
      root.add(shieldDoor);

      // Glowing Quartz Radiant Heater Ring & Ceramic Flask Platform
      const ceramicPlate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.50, 0.14, 12),
        makeRoundedChassisMat(0xd6d3d1, 0.55, 0.05)
      );
      ceramicPlate.position.set(-1.12, 0.62, 0.10);
      root.add(ceramicPlate);

      const heaterCoil = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.045, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 1.5, roughness: 0.3 })
      );
      heaterCoil.rotation.x = Math.PI / 2;
      heaterCoil.position.set(-1.12, 0.70, 0.10);
      root.add(heaterCoil);

      // 125 mL Borosilicate Engler Flask Bulb + Amber Fuel Charge + Tall Neck + Vapor Arm
      const flaskBulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), glassMat);
      flaskBulb.position.set(-1.12, 1.04, 0.10);
      root.add(flaskBulb);

      const flaskFuel = new THREE.Mesh(
        new THREE.SphereGeometry(0.27, 12, 10, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.18, metalness: 0.08 })
      );
      flaskFuel.position.set(-1.12, 1.03, 0.10);
      root.add(flaskFuel);

      const flaskNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.72, 12), glassMat);
      flaskNeck.position.set(-1.12, 1.62, 0.10);
      root.add(flaskNeck);

      const pt100Cap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.14, 16), accentTeal);
      pt100Cap.position.set(-1.12, 2.02, 0.10);
      root.add(pt100Cap);

      // Center Brushed-Metal Peltier Condenser Bath (angled downward 15 deg from flask to receiver)
      const condenserBath = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.72, 1.32), steelMat);
      condenserBath.position.set(0.08, 1.56, -0.10);
      root.add(condenserBath);

      const brassCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.04, 1.78, 0.10),
        new THREE.Vector3(-0.42, 1.72, 0.06),
        new THREE.Vector3(0.45, 1.48, 0.04),
        new THREE.Vector3(1.18, 1.34, 0.08),
      ]);
      const brassTube = new THREE.Mesh(
        new THREE.TubeGeometry(brassCurve, 12, 0.045, 6, false),
        makeMetalMat(0xd97706, 0.22, 0.88)
      );
      root.add(brassTube);

      // Right Cooled Receiver Compartment (0-60 C) + 100 mL Graduated Cylinder + Laser Meniscus Follower
      const receiverHousing = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.85, 1.85), bodyWhite);
      receiverHousing.position.set(1.22, 1.26, -0.06);
      root.add(receiverHousing);

      const recDoor = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.38, 0.06), glassMat);
      recDoor.position.set(1.22, 1.28, 0.89);
      root.add(recDoor);

      const cylBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.07, 12), bodySlate);
      cylBase.position.set(1.18, 0.40, 0.10);
      root.add(cylBase);

      const gradCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.92, 12), glassMat);
      gradCylinder.position.set(1.18, 0.88, 0.10);
      root.add(gradCylinder);

      const distillate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 0.56, 12),
        new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.12 })
      );
      distillate.position.set(1.18, 0.70, 0.10);
      root.add(distillate);

      const followerRail = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.15, 12), darkMetal);
      followerRail.position.set(1.48, 0.96, 0.10);
      root.add(followerRail);

      const opticalCarriage = new THREE.Mesh(
        new THREE.TorusGeometry(0.17, 0.032, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.65 })
      );
      opticalCarriage.rotation.x = Math.PI / 2;
      opticalCarriage.position.set(1.18, 0.98, 0.10);
      root.add(opticalCarriage);

      // N2 Fire Extinguish Bottle & Nozzle
      const n2Nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.22, 12), makeMetalMat(0xef4444, 0.25, 0.7));
      n2Nozzle.position.set(-0.62, 2.22, -0.35);
      root.add(n2Nozzle);

      addScreenPanel(root, 0.96, 0.56, 0.08, 0.90, 0.84, -0.24, 'ASTM D86 DIST', 'IBP 38C | FBP 356C | 98.5%', '#f97316');
      break;
    }

    case 'generic_pour_cloud_point': {
      // Automated Pour Point, Cloud Point & CFPP Cryogenic Analyzer (ASTM D97 / D2500 / D6371)
      const baseUnit = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.92, 2.35), bodyWhite);
      baseUnit.position.set(0, 0.46, 0);
      root.add(baseUnit);

      const deckTop = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.10, 2.25), bodySlate);
      deckTop.position.set(0, 0.96, 0);
      root.add(deckTop);

      // Rear Anodized Aluminum Cryo Heat-Sink Cooling Fins
      for (let i = -5; i <= 5; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.78, 0.34), darkMetal);
        fin.position.set(i * 0.24, 0.52, -1.24);
        root.add(fin);
      }

      // Left Cooling Well: Cloud Point & Pour Point Tilt Head (-70 C Jacket)
      const leftJacket = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.42, 12), steelMat);
      leftJacket.position.set(-0.78, 1.18, -0.18);
      root.add(leftJacket);

      const frostCollarL = new THREE.Mesh(
        new THREE.TorusGeometry(0.44, 0.055, 8, 16),
        makeGlassMat(0xbae6fd, 0.65)
      );
      frostCollarL.rotation.x = Math.PI / 2;
      frostCollarL.position.set(-0.78, 1.38, -0.18);
      root.add(frostCollarL);

      const pourJar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.66, 12), glassMat);
      pourJar.position.set(-0.78, 1.48, -0.18);
      pourJar.rotation.z = -0.35; // 45-degree automated tilt test posture
      root.add(pourJar);

      const fiberHeadL = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.26, 12), accentTeal);
      fiberHeadL.position.set(-0.78, 1.88, -0.18);
      root.add(fiberHeadL);

      const tiltTower = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.98, 0.28), darkMetal);
      tiltTower.position.set(-1.32, 1.48, -0.18);
      root.add(tiltTower);

      // Right Cooling Well: CFPP 45-um Brass Mesh Pipette & Vacuum Head
      const rightJacket = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.42, 12), steelMat);
      rightJacket.position.set(0.78, 1.18, -0.18);
      root.add(rightJacket);

      const cfppJar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.66, 12), glassMat);
      cfppJar.position.set(0.78, 1.48, -0.18);
      root.add(cfppJar);

      const dieselFill = new THREE.Mesh(
        new THREE.CylinderGeometry(0.19, 0.19, 0.34, 12),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.15 })
      );
      dieselFill.position.set(0.78, 1.33, -0.18);
      root.add(dieselFill);

      const cfppPipette = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.72, 16), steelMat);
      cfppPipette.position.set(0.78, 1.66, -0.18);
      root.add(cfppPipette);

      const filterMeshCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.10, 0.10, 16),
        makeMetalMat(0xd97706, 0.3, 0.85)
      );
      filterMeshCap.position.set(0.78, 1.24, -0.18);
      root.add(filterMeshCap);

      const vacHeadR = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.44), accentEmerald);
      vacHeadR.position.set(0.78, 2.02, -0.18);
      root.add(vacHeadR);

      // Front Tilted Control Display
      addScreenPanel(root, 1.38, 0.62, 0, 1.22, 0.92, -0.58, 'POUR / CLOUD / CFPP', 'CLOUD -6C | CFPP -18C', '#0ea5e9');
      break;
    }

    case 'generic_rvp_vapor_pressure': {
      // Mini-Method Reid Vapor Pressure Analyzer (ASTM D5191 / D6378)
      const mainChassis = new THREE.Mesh(new THREE.BoxGeometry(2.85, 1.15, 2.25), bodyWhite);
      mainChassis.position.set(0, 0.575, 0);
      root.add(mainChassis);

      const tealSkirt = new THREE.Mesh(new THREE.BoxGeometry(2.90, 0.16, 2.30), accentTeal);
      tealSkirt.position.set(0, 0.08, 0);
      root.add(tealSkirt);

      // Top-Left 37.8 C Peltier Triple-Expansion Measuring Piston Chamber
      const chamberJacket = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.50, 0.92, 12), steelMat);
      chamberJacket.position.set(-0.74, 1.60, -0.22);
      root.add(chamberJacket);

      for (let i = 0; i < 4; i++) {
        const coolRing = new THREE.Mesh(new THREE.TorusGeometry(0.51, 0.032, 8, 16), darkMetal);
        coolRing.rotation.x = Math.PI / 2;
        coolRing.position.set(-0.74, 1.26 + i * 0.20, -0.22);
        root.add(coolRing);
      }

      const glassPort = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.42, 12), glassMat);
      glassPort.position.set(-0.74, 1.62, 0.20);
      root.add(glassPort);

      // Silicon Absolute Pressure Transducer Top Dome
      const sensorDome = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.32, 12), bodySlate);
      sensorDome.position.set(-0.74, 2.20, -0.22);
      root.add(sensorDome);

      const ledRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.26, 0.025, 8, 16),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      ledRing.rotation.x = Math.PI / 2;
      ledRing.position.set(-0.74, 2.35, -0.22);
      root.add(ledRing);

      // Front-Right Chilled 4 mL Septum Vial Carousel & Capillary Needle Arm
      const vialDeck = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.20, 12), bodySlate);
      vialDeck.position.set(0.66, 1.24, 0.16);
      root.add(vialDeck);

      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const vx = 0.66 + Math.cos(ang) * 0.44;
        const vz = 0.16 + Math.sin(ang) * 0.44;
        const vialGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.34, 14), glassMat);
        vialGlass.position.set(vx, 1.48, vz);
        root.add(vialGlass);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.07, 14), accentTeal);
        cap.position.set(vx, 1.66, vz);
        root.add(cap);
      }

      const armPost = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.96, 14), steelMat);
      armPost.position.set(0.18, 1.62, -0.44);
      root.add(armPost);

      const suctionArm = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.11, 0.14), bodySlate);
      suctionArm.position.set(0.44, 2.02, -0.14);
      suctionArm.rotation.y = -0.55;
      root.add(suctionArm);

      const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.48, 10), steelMat);
      needle.position.set(0.66, 1.76, 0.16);
      root.add(needle);

      // PTFE / Kalrez Purge Manifold
      const purgeBlock = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.26, 0.46), darkMetal);
      purgeBlock.position.set(0.66, 1.28, -0.68);
      root.add(purgeBlock);

      addScreenPanel(root, 1.26, 0.56, -0.52, 1.38, 1.05, -0.42, 'MINI-RVP D5191', 'DVPE 58.4 kPa @37.8C', '#0284c7');
      break;
    }

    case 'generic_octane_cetane_analyzer': {
      // Portable / Benchtop NIR Octane & Cetane Number Fuel Analyzer (ASTM D2699 / D2700 / D613)
      const amberHousing = makeRoundedChassisMat(0xd97706, 0.28, 0.25);

      const mainCase = new THREE.Mesh(new THREE.BoxGeometry(3.10, 0.88, 2.35), bodySlate);
      mainCase.position.set(0, 0.44, 0);
      root.add(mainCase);

      const topDeck = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.14, 2.22), steelMat);
      topDeck.position.set(0, 0.92, 0);
      root.add(topDeck);

      // Machined Aluminum Cooling Fins on Side Flanks
      for (let i = -3; i <= 3; i++) {
        const sideFinL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.16), steelMat);
        sideFinL.position.set(-1.58, 0.46, i * 0.28);
        root.add(sideFinL);
        const sideFinR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.16), steelMat);
        sideFinR.position.set(1.58, 0.46, i * 0.28);
        root.add(sideFinR);
      }

      // Gold-Plated Recessed 75 mL Optical NIR Sample Well + 14-LED Interferometer Ring
      const goldWellOuter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.62, 0.66, 0.28, 12),
        makeMetalMat(0xf59e0b, 0.18, 0.90)
      );
      goldWellOuter.position.set(-0.56, 1.12, -0.18);
      root.add(goldWellOuter);

      const ledHalo = new THREE.Mesh(
        new THREE.TorusGeometry(0.50, 0.04, 8, 16),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
      );
      ledHalo.rotation.x = Math.PI / 2;
      ledHalo.position.set(-0.56, 1.26, -0.18);
      root.add(ledHalo);

      const fuelCup = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.40, 0.48, 12), glassMat);
      fuelCup.position.set(-0.56, 1.38, -0.18);
      root.add(fuelCup);

      const gasolineFluid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.39, 0.37, 0.32, 12),
        new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.14 })
      );
      gasolineFluid.position.set(-0.56, 1.30, -0.18);
      root.add(gasolineFluid);

      // Open Hinged Light-Lock Lid Over Optical Sample Well
      const hingeGroup = new THREE.Group();
      hingeGroup.position.set(-0.56, 1.28, -0.84);
      hingeGroup.rotation.x = -0.92;
      const lidDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.60, 0.14, 12), amberHousing);
      lidDisc.position.set(0, 0.08, 0.66);
      hingeGroup.add(lidDisc);
      const lidLatch = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.10, 0.18), bodySlate);
      lidLatch.position.set(0, 0.08, 1.26);
      hingeGroup.add(lidLatch);
      root.add(hingeGroup);

      // Right Console: Angled Display & Fuel-Proof Membrane Keypad
      addScreenPanel(root, 1.18, 0.72, 0.78, 1.38, -0.32, -0.38, 'NIR OCTANE/CETANE', 'RON 95.4 | MON 85.2 | CN 53', '#f59e0b');

      const keypad = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.08, 0.62), darkMetal);
      keypad.position.set(0.78, 1.02, 0.56);
      root.add(keypad);

      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
          const btn = new THREE.Mesh(
            new THREE.BoxGeometry(0.18, 0.04, 0.16),
            r === 0 && c === 3 ? accentEmerald : amberHousing
          );
          btn.position.set(0.42 + c * 0.24, 1.07, 0.44 + r * 0.24);
          root.add(btn);
        }
      }
      break;
    }

    case 'generic_gc_ms': {
      // Coupled Gas Chromatography - Single Quadrupole Mass Spectrometer (GC-MS EI 70eV)
      // Optical Bench Base Plate
      const opticalTray = new THREE.Mesh(new THREE.BoxGeometry(4.45, 0.20, 2.35), bodySlate);
      opticalTray.position.set(0, 0.10, 0);
      root.add(opticalTray);

      // Left Unit: Capillary GC Oven Tower + Split/Splitless Inlet + 150-Vial Autosampler
      const gcOven = new THREE.Mesh(new THREE.BoxGeometry(1.62, 1.72, 1.78), bodyWhite);
      gcOven.position.set(-1.26, 1.06, -0.10);
      root.add(gcOven);

      const gcDoorAccent = new THREE.Mesh(new THREE.BoxGeometry(1.54, 1.08, 0.08), accentTeal);
      gcDoorAccent.position.set(-1.26, 0.94, 0.80);
      root.add(gcDoorAccent);

      const sslInlet = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.28, 16), steelMat);
      sslInlet.position.set(-1.42, 2.04, 0.10);
      root.add(sslInlet);

      const asTower = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.92, 0.42), bodySlate);
      asTower.position.set(-0.78, 2.36, -0.35);
      root.add(asTower);

      const asArm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 0.28), bodyWhite);
      asArm.position.set(-1.12, 2.74, 0.05);
      root.add(asArm);

      const asSyringe = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.02, 0.42, 12), glassMat);
      asSyringe.position.set(-1.42, 2.42, 0.10);
      root.add(asSyringe);

      const vialTray = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.10, 0.62), darkMetal);
      vialTray.position.set(-1.68, 1.97, 0.22);
      root.add(vialTray);

      // Center Heated Insulated Transfer-Line Bridge (350 C)
      const transferBridge = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.88, 12), steelMat);
      transferBridge.rotation.z = Math.PI / 2;
      transferBridge.position.set(-0.18, 1.48, -0.10);
      root.add(transferBridge);

      const heaterSleeve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.20, 0.20, 0.46, 12),
        makeRoundedChassisMat(0xf59e0b, 0.35, 0.35)
      );
      heaterSleeve.rotation.z = Math.PI / 2;
      heaterSleeve.position.set(-0.18, 1.48, -0.10);
      root.add(heaterSleeve);

      // Right Unit: Single Quadrupole MSD High-Vacuum Analyzer + Turbo Pump
      const msdHousing = new THREE.Mesh(new THREE.BoxGeometry(1.62, 1.38, 1.72), bodyWhite);
      msdHousing.position.set(1.08, 0.89, -0.10);
      root.add(msdHousing);

      // Machined Aluminum Vacuum Manifold Barrel protruding through top/front
      const vacBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 1.38, 12), steelMat);
      vacBarrel.rotation.z = Math.PI / 2;
      vacBarrel.position.set(1.06, 1.48, -0.10);
      root.add(vacBarrel);

      // Circular Sight Glass on Front Endcap showing glowing Quadrupole Rods
      const sightRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 8, 16), darkMetal);
      sightRing.position.set(1.06, 1.48, 0.78);
      root.add(sightRing);

      const sightGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 12), glassMat);
      sightGlass.rotation.x = Math.PI / 2;
      sightGlass.position.set(1.06, 1.48, 0.77);
      root.add(sightGlass);

      // 4 Hyperbolic Quadrupole Rods visible behind window
      [
        [-0.08, 0.08],
        [0.08, 0.08],
        [-0.08, -0.08],
        [0.08, -0.08],
      ].forEach(([rx, ry]) => {
        const rod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.025, 0.025, 0.65, 10),
          new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0x0ea5e9, emissiveIntensity: 0.45, metalness: 0.9, roughness: 0.15 })
        );
        rod.rotation.x = Math.PI / 2;
        rod.position.set(1.06 + rx, 1.48 + ry, 0.44);
        root.add(rod);
      });

      // Side Ribbed Turbomolecular High-Vacuum Pump
      const turboBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.76, 12), darkMetal);
      turboBody.position.set(1.94, 0.72, -0.25);
      root.add(turboBody);

      for (let i = 0; i < 4; i++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 8, 16), steelMat);
        rib.rotation.x = Math.PI / 2;
        rib.position.set(1.94, 0.48 + i * 0.14, -0.25);
        root.add(rib);
      }

      // Front MSD OLED Diagnostic Panel
      addScreenPanel(root, 0.98, 0.48, 1.08, 0.68, 0.79, 0, 'GC-MS EI 70 eV', 'm/z 10-1050 | TURBO 100%', '#0284c7');
      break;
    }

    case 'generic_cod_reactor_photometer': {
      // Coupled 24-Well Dual-Zone 150C COD Thermoreactor & EPA Barcode Photometer
      const baseDeck = new THREE.Mesh(new THREE.BoxGeometry(4.65, 0.20, 2.25), bodySlate);
      baseDeck.position.set(0, 0.10, 0);
      root.add(baseDeck);

      const reactorOrange = makeRoundedChassisMat(0xf97316, 0.30, 0.22);
      const dichromateAmber = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.28, roughness: 0.18 });
      const reactedGreen = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.28, roughness: 0.18 });

      // Left Unit: 24-Well Dual-Zone COD Heating Reactor (150 C)
      const reactorHull = new THREE.Mesh(new THREE.BoxGeometry(1.98, 1.08, 1.78), bodyWhite);
      reactorHull.position.set(-1.12, 0.74, -0.05);
      root.add(reactorHull);

      const reactorBand = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.14, 1.82), reactorOrange);
      reactorBand.position.set(-1.12, 1.24, -0.05);
      root.add(reactorBand);

      // Machined Aluminum Dual-Zone Heating Block
      const aluBlock = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.18, 1.32), steelMat);
      aluBlock.position.set(-1.12, 1.38, -0.08);
      root.add(aluBlock);

      // 12 Visible 16mm Borosilicate COD Digestion Vials in 4x3 Matrix
      for (let col = 0; col < 4; col++) {
        for (let row = 0; row < 3; row++) {
          const vx = -1.60 + col * 0.32;
          const vz = -0.46 + row * 0.36;
          const wellRing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 16), darkMetal);
          wellRing.position.set(vx, 1.48, vz);
          root.add(wellRing);

          const vialTube = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.44, 16), glassMat);
          vialTube.position.set(vx, 1.70, vz);
          root.add(vialTube);

          const liquid = new THREE.Mesh(
            new THREE.CylinderGeometry(0.068, 0.068, 0.26, 14),
            col < 2 ? dichromateAmber : reactedGreen
          );
          liquid.position.set(vx, 1.62, vz);
          root.add(liquid);

          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 14), bodySlate);
          cap.position.set(vx, 1.94, vz);
          root.add(cap);
        }
      }

      // Hinged Transparent Polycarbonate Safety Blast Shield (Tilted Open)
      const shieldHinge = new THREE.Group();
      shieldHinge.position.set(-1.12, 1.32, -0.78);
      shieldHinge.rotation.x = -0.42;
      const blastShield = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.72, 1.42), glassMat);
      blastShield.position.set(0, 0.44, 0.72);
      shieldHinge.add(blastShield);
      const shieldHandle = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.08), reactorOrange);
      shieldHandle.position.set(0, 0.14, 1.44);
      shieldHinge.add(shieldHandle);
      root.add(shieldHinge);

      addScreenPanel(root, 1.35, 0.46, -1.12, 0.72, 0.85, -0.22, 'COD REACTOR 150°C', 'ZONE A 150°C | 118 MIN', '#f97316');

      // Right Unit: Barcode Optical Photometer (420 nm / 620 nm)
      const photoBody = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.06, 1.76), bodyWhite);
      photoBody.position.set(1.18, 0.73, 0.02);
      root.add(photoBody);

      const photoTopSlope = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.24, 1.56), accentTeal);
      photoTopSlope.position.set(1.18, 1.36, -0.06);
      root.add(photoTopSlope);

      // Rotating Barcode Cuvette Well & Active Vial
      const wellHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.32, 12), darkMetal);
      wellHousing.position.set(1.18, 1.62, -0.34);
      root.add(wellHousing);

      const activeVial = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.54, 16), glassMat);
      activeVial.position.set(1.18, 1.84, -0.34);
      root.add(activeVial);

      const scanBeam = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.022, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.9 })
      );
      scanBeam.rotation.x = Math.PI / 2;
      scanBeam.position.set(1.18, 1.72, -0.34);
      root.add(scanBeam);

      addScreenPanel(root, 1.38, 0.68, 1.18, 1.50, 0.48, -0.62, 'COD PHOTOMETER EPA', '842 mg/L | 620 nm AUTO', '#0284c7');
      break;
    }

    case 'generic_bod_respirometer': {
      // BOD5 Manometric Respirometer & Thermostatted 20.0C Incubator System
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.55, 0.20, 2.30), bodySlate);
      plinth.position.set(0, 0.10, 0);
      root.add(plinth);

      // Thermostatted 20.0 C Cabinet Shell
      const cabinetBack = new THREE.Mesh(new THREE.BoxGeometry(2.92, 2.28, 0.24), bodyWhite);
      cabinetBack.position.set(-0.52, 1.34, -0.82);
      root.add(cabinetBack);

      const cabinetLeft = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.28, 1.68), bodyWhite);
      cabinetLeft.position.set(-1.89, 1.34, -0.10);
      root.add(cabinetLeft);

      const cabinetRight = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.28, 1.68), bodyWhite);
      cabinetRight.position.set(0.85, 1.34, -0.10);
      root.add(cabinetRight);

      const cabinetTop = new THREE.Mesh(new THREE.BoxGeometry(2.92, 0.20, 1.72), bodyWhite);
      cabinetTop.position.set(-0.52, 2.38, -0.10);
      root.add(cabinetTop);

      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(2.94, 0.10, 1.76), accentEmerald);
      topTrim.position.set(-0.52, 2.48, -0.10);
      root.add(topTrim);

      // Front Double-Pane Insulated Glass Door (Transparent)
      const frontGlass = new THREE.Mesh(
        new THREE.BoxGeometry(2.56, 2.02, 0.06),
        new THREE.MeshPhysicalMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.24, roughness: 0.08, depthWrite: false })
      );
      frontGlass.position.set(-0.52, 1.30, 0.72);
      root.add(frontGlass);

      // Inductive Multi-Position Magnetic Stirrer Tray Inside
      const stirDeck = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.14, 1.32), darkMetal);
      stirDeck.position.set(-0.52, 0.42, -0.08);
      root.add(stirDeck);

      const amberGlass = new THREE.MeshPhysicalMaterial({
        color: 0x92400e,
        transparent: true,
        opacity: 0.76,
        roughness: 0.14,
        depthWrite: false,
      });

      // 6 Amber 500 mL BOD Bottles + Piezoresistive Sensor Caps (3x2 Matrix)
      for (let col = 0; col < 3; col++) {
        for (let row = 0; row < 2; row++) {
          const bx = -1.24 + col * 0.72;
          const bz = -0.40 + row * 0.62;
          const stirPad = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 12), steelMat);
          stirPad.position.set(bx, 0.51, bz);
          root.add(stirPad);

          const bodBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.76, 12), amberGlass);
          bodBottle.position.set(bx, 0.91, bz);
          root.add(bodBottle);

          const bottleNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.16, 16), amberGlass);
          bottleNeck.position.set(bx, 1.36, bz);
          root.add(bottleNeck);

          const kohQuiver = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.18, 12), bodyWhite);
          kohQuiver.position.set(bx, 1.30, bz);
          root.add(kohQuiver);

          // Wireless Manometric Piezoresistive Sensor Head
          const sensorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.22, 12), bodySlate);
          sensorCap.position.set(bx, 1.54, bz);
          root.add(sensorCap);

          const sensorTop = new THREE.Mesh(
            new THREE.CylinderGeometry(0.13, 0.13, 0.03, 16),
            new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.55 })
          );
          sensorTop.position.set(bx, 1.66, bz);
          root.add(sensorTop);
        }
      }

      // External Wireless RF Telemetry Tablet Console on Right Pillar
      const sideTower = new THREE.Mesh(new THREE.BoxGeometry(1.12, 1.18, 1.25), bodyWhite);
      sideTower.position.set(1.56, 0.79, -0.05);
      root.add(sideTower);

      addScreenPanel(root, 1.02, 0.72, 1.56, 1.72, 0.18, -0.38, 'BOD5 20.0°C SYSTEM', '318 mg/L | ΔP -42 hPa', '#10b981');
      break;
    }

    case 'generic_jar_tester': {
      // 6-Position Synchronized Flocculation Jar Tester (ASTM D2035)
      const baseUnit = new THREE.Mesh(new THREE.BoxGeometry(4.85, 0.28, 1.78), bodySlate);
      baseUnit.position.set(0, 0.14, 0);
      root.add(baseUnit);

      // Glare-Free Cool-White Floc-Contrast LED Illuminator Strip
      const ledDiffuser = new THREE.Mesh(
        new THREE.BoxGeometry(4.05, 0.05, 0.64),
        new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0xbae6fd, emissiveIntensity: 0.85, roughness: 0.15 })
      );
      ledDiffuser.position.set(0.24, 0.29, 0.16);
      root.add(ledDiffuser);

      // Matte-Black High-Contrast Rear Floc Observation Board
      const contrastWall = new THREE.Mesh(
        new THREE.BoxGeometry(4.05, 1.38, 0.08),
        makeRoundedChassisMat(0x090d16, 0.88, 0.05)
      );
      contrastWall.position.set(0.24, 0.98, -0.58);
      root.add(contrastWall);

      // Stainless Twin Gantry Side Pillars & Top Synchronized Stepper Drive Bridge
      [-1.92, 2.26].forEach((gx) => {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.10, 2.25, 12), steelMat);
        pillar.position.set(gx, 1.38, -0.20);
        root.add(pillar);
      });

      const gantryBridge = new THREE.Mesh(new THREE.BoxGeometry(4.52, 0.34, 0.56), bodyWhite);
      gantryBridge.position.set(0.18, 2.48, 0.02);
      root.add(gantryBridge);

      const bridgeAccent = new THREE.Mesh(new THREE.BoxGeometry(4.54, 0.08, 0.58), accentTeal);
      bridgeAccent.position.set(0.18, 2.66, 0.02);
      root.add(bridgeAccent);

      // 6 x 1,000 mL Borosilicate Jars with Progressive Floc Clarity + 316L SS Paddles
      const jarWaterColors = [0x92400e, 0xb45309, 0x0284c7, 0x0ea5e9, 0x38bdf8, 0x7dd3fc];
      for (let i = 0; i < 6; i++) {
        const jx = -1.48 + i * 0.68;
        const jz = 0.16;

        // 1L Glass Jar Body
        const jarGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.98, 12), glassMat);
        jarGlass.position.set(jx, 0.82, jz);
        root.add(jarGlass);

        // Turbid vs Clarified Water Column
        const waterMat = new THREE.MeshPhysicalMaterial({
          color: jarWaterColors[i],
          transparent: true,
          opacity: i < 2 ? 0.82 : 0.42,
          roughness: 0.15,
          depthWrite: false,
        });
        const waterCol = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.78, 12), waterMat);
        waterCol.position.set(jx, 0.74, jz);
        root.add(waterCol);

        // Stainless Paddle Shaft & Flat Rectangular Impeller
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.82, 10), steelMat);
        shaft.position.set(jx, 1.48, jz);
        root.add(shaft);

        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.02), steelMat);
        blade.rotation.y = i * 0.45;
        blade.position.set(jx, 0.58, jz);
        root.add(blade);

        const motorCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.14, 14), darkMetal);
        motorCollar.position.set(jx, 2.26, jz);
        root.add(motorCollar);
      }

      // Left Programmable RPM & G-Value Digital Controller Console
      const ctrlBox = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.62, 0.95), bodyWhite);
      ctrlBox.position.set(-2.02, 0.58, 0.35);
      root.add(ctrlBox);
      addScreenPanel(root, 0.72, 0.44, -2.02, 0.94, 0.58, -0.58, 'JAR TEST ASTM D2035', '250→30 RPM | 1.8 NTU', '#0284c7');
      break;
    }

    case 'generic_lc_ms_ms': {
      // PFAS-Free UHPLC Coupled to Triple Quadrupole Mass Spectrometer (LC-MS/MS QQQ)
      const antiVibDeck = new THREE.Mesh(new THREE.BoxGeometry(4.85, 0.22, 2.35), bodySlate);
      antiVibDeck.position.set(0, 0.11, 0);
      root.add(antiVibDeck);

      // Left Stack: PFAS-Free Binary UHPLC Tower (Pump, Cooled Autosampler, Column Oven, Solvent Tray)
      const pumpMod = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.52, 1.56), bodyWhite);
      pumpMod.position.set(-1.55, 0.48, -0.05);
      root.add(pumpMod);

      const samplerMod = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.58, 1.56), bodyWhite);
      samplerMod.position.set(-1.55, 1.06, -0.05);
      root.add(samplerMod);

      const samplerWindow = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.42, 0.06), glassMat);
      samplerWindow.position.set(-1.55, 1.06, 0.75);
      root.add(samplerWindow);

      const ovenMod = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.48, 1.56), bodyWhite);
      ovenMod.position.set(-1.55, 1.62, -0.05);
      root.add(ovenMod);

      const uhplcTrim = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.08, 1.60), accentTeal);
      uhplcTrim.position.set(-1.55, 1.90, -0.05);
      root.add(uhplcTrim);

      // 4 x 1L Mobile-Phase Solvent Bottles on Top Organizer Tray
      [0x38bdf8, 0x10b981, 0xf59e0b, 0x6366f1].forEach((bCol, idx) => {
        const btl = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.44, 14),
          new THREE.MeshPhysicalMaterial({ color: bCol, transparent: true, opacity: 0.72, depthWrite: false })
        );
        btl.position.set(-2.04 + idx * 0.32, 2.16, -0.15);
        root.add(btl);
      });

      // Center Bridge: Heated Electrospray Ionization (H-ESI) Probe Housing
      const esiCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.88, 12), steelMat);
      esiCylinder.rotation.z = Math.PI / 2;
      esiCylinder.position.set(-0.38, 1.34, 0.25);
      root.add(esiCylinder);

      const esiPlasma = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.035, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.9 })
      );
      esiPlasma.rotation.y = Math.PI / 2;
      esiPlasma.position.set(0.06, 1.34, 0.25);
      root.add(esiPlasma);

      // Right Unit: Triple Quadrupole Mass Spectrometer Vacuum Analyzer (Q1-q2-Q3)
      const qqqBody = new THREE.Mesh(new THREE.BoxGeometry(2.12, 1.68, 1.74), bodyWhite);
      qqqBody.position.set(1.18, 1.06, -0.05);
      root.add(qqqBody);

      const qqqDarkLouvers = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.25, 1.78), darkMetal);
      qqqDarkLouvers.position.set(1.88, 1.06, -0.05);
      root.add(qqqDarkLouvers);

      // Panoramic Vacuum Inspection Window showing 3 Sequential Hyperbolic Quadrupole Assemblies (Q1, q2, Q3)
      const qqqViewBezel = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.56, 0.08), darkMetal);
      qqqViewBezel.position.set(1.02, 1.38, 0.83);
      root.add(qqqViewBezel);

      const qqqViewGlass = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.46, 0.04), glassMat);
      qqqViewGlass.position.set(1.02, 1.38, 0.86);
      root.add(qqqViewGlass);

      // Three Quadrupole Modules (Q1, q2 Collision Cell, Q3)
      [
        { x: 0.58, col: 0xfde047, em: 0xf59e0b },
        { x: 1.02, col: 0x38bdf8, em: 0x0ea5e9 },
        { x: 1.46, col: 0xfde047, em: 0xf59e0b },
      ].forEach(({ x, col, em }) => {
        const rodMat = new THREE.MeshStandardMaterial({ color: col, emissive: em, emissiveIntensity: 0.5, metalness: 0.9, roughness: 0.15 });
        [-0.06, 0.06].forEach((ry) => {
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.34, 10), rodMat);
          rod.rotation.z = Math.PI / 2;
          rod.position.set(x, 1.38 + ry, 0.72);
          root.add(rod);
        });
      });

      addScreenPanel(root, 1.26, 0.54, 1.02, 0.68, 0.84, 0, 'LC-MS/MS QQQ MRM', 'PFAS 0.2 ng/L | EPA 1633', '#0284c7');
      break;
    }

    case 'generic_mercury_analyzer': {
      // Cold-Vapor Atomic Fluorescence Ultra-Trace Mercury Analyzer (CVAFS EPA 1631)
      const cvBase = new THREE.Mesh(new THREE.BoxGeometry(4.75, 0.20, 2.15), bodySlate);
      cvBase.position.set(0, 0.10, 0);
      root.add(cvBase);

      // Left Zone: Peristaltic Pump + Amber SnCl2 Reagent Bottle + Clean Autosampler Rack
      const pumpHousing = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.54, 0.82), bodyWhite);
      pumpHousing.position.set(-1.72, 0.47, 0.28);
      root.add(pumpHousing);

      const pumpRotor = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 16), steelMat);
      pumpRotor.rotation.x = Math.PI / 2;
      pumpRotor.position.set(-1.72, 0.52, 0.72);
      root.add(pumpRotor);

      const snclBottle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.58, 12),
        new THREE.MeshPhysicalMaterial({ color: 0x92400e, transparent: true, opacity: 0.78, depthWrite: false })
      );
      snclBottle.position.set(-1.82, 0.49, -0.46);
      root.add(snclBottle);

      const sampleTray = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.92), darkMetal);
      sampleTray.position.set(-1.02, 0.28, 0.35);
      root.add(sampleTray);
      for (let t = 0; t < 4; t++) {
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.32, 10), glassMat);
        tube.position.set(-1.24 + t * 0.14, 0.48, 0.35);
        root.add(tube);
      }

      // Center-Left: Borosilicate Vortex Gas-Liquid Separator (GLS) & Nafion Dryer Coil
      const glsStand = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.32, 0.65), bodyWhite);
      glsStand.position.set(-0.34, 0.36, -0.10);
      root.add(glsStand);

      const glsChamber = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.76, 12), glassMat);
      glsChamber.position.set(-0.34, 0.96, -0.10);
      root.add(glsChamber);

      const glsBubble = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.12, 0.38, 16),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.45, transparent: true, opacity: 0.6 })
      );
      glsBubble.position.set(-0.34, 0.78, -0.10);
      root.add(glsBubble);

      // Center-Right: Dual-Stage Gold Amalgamation Trap Furnace (500 C)
      const trapHousing = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.12, 1.25), bodyWhite);
      trapHousing.position.set(0.45, 0.76, -0.05);
      root.add(trapHousing);

      [-0.18, 0.18].forEach((tx) => {
        const quartzTrap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.66, 14), glassMat);
        quartzTrap.position.set(0.45 + tx, 1.38, 0.05);
        root.add(quartzTrap);

        const goldSand = new THREE.Mesh(
          new THREE.CylinderGeometry(0.042, 0.042, 0.22, 12),
          new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.9, roughness: 0.2 })
        );
        goldSand.position.set(0.45 + tx, 1.38, 0.05);
        root.add(goldSand);

        const heaterCoil = new THREE.Mesh(
          new THREE.TorusGeometry(0.085, 0.018, 8, 16),
          new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.8 })
        );
        heaterCoil.rotation.x = Math.PI / 2;
        heaterCoil.position.set(0.45 + tx, 1.38, 0.05);
        root.add(heaterCoil);
      });

      // Right Module: 253.7 nm CVAFS Orthogonal Optical Fluorescence Chamber & Hg Lamp + Scrubber
      const cvafsBlock = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.24, 1.48), bodySlate);
      cvafsBlock.position.set(1.56, 0.82, -0.05);
      root.add(cvafsBlock);

      const hgLampTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.62, 16),
        new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 0.9 })
      );
      hgLampTube.rotation.z = Math.PI / 2;
      hgLampTube.position.set(1.22, 1.34, -0.05);
      root.add(hgLampTube);

      const pmtCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.48, 12), steelMat);
      pmtCyl.position.set(1.66, 1.54, -0.05);
      root.add(pmtCyl);

      // Gold-Carbon Mercury Exhaust Scrubber Canister
      const scrubber = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.68, 12), makeRoundedChassisMat(0xf59e0b, 0.35, 0.35));
      scrubber.position.set(2.12, 0.54, -0.62);
      root.add(scrubber);

      addScreenPanel(root, 1.15, 0.54, 1.56, 0.68, 0.72, 0, 'CVAFS HG EPA 1631', '0.18 ng/L | DUAL-AU TRAP', '#06b6d4');
      break;
    }

    case 'generic_texture_analyzer': {
      // Food & Gel Texture Profile Analyzer (TPA / Bloom Gel Strength — ISO 11036 / AACC 74-09)
      const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.24, 2.35), bodySlate);
      basePlinth.position.set(0, 0.12, 0);
      root.add(basePlinth);

      // Slotted Aluminum Calibration Anvil Stage + Food Sample Specimen (Bread / Cheese / Gel Cube)
      const stageBed = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.14, 1.65), steelMat);
      stageBed.position.set(-0.22, 0.31, 0.15);
      root.add(stageBed);

      for (let s = -2; s <= 2; s++) {
        const slotGroove = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.02, 0.04), darkMetal);
        slotGroove.position.set(-0.22, 0.385, 0.15 + s * 0.24);
        root.add(slotGroove);
      }

      const petriPlatform = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.05, 12), darkMetal);
      petriPlatform.position.set(-0.22, 0.405, 0.18);
      root.add(petriPlatform);

      // Golden Baked Crumb / Gelatin Block under Compression Plunger
      const foodCube = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.34, 0.42),
        makeRoundedChassisMat(0xfbbf24, 0.72, 0.02)
      );
      foodCube.position.set(-0.22, 0.60, 0.18);
      root.add(foodCube);

      // Tall Rigid Rear Vertical Ball-Screw Column + Teal Side Striping
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.84, 3.05, 0.74), bodyWhite);
      tower.position.set(-0.22, 1.76, -0.78);
      root.add(tower);

      const towerTrack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.72, 0.06), darkMetal);
      towerTrack.position.set(-0.22, 1.78, -0.40);
      root.add(towerTrack);

      const ballScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.65, 14), steelMat);
      ballScrew.position.set(-0.22, 1.78, -0.35);
      root.add(ballScrew);

      const towerCap = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.18, 0.80), accentTeal);
      towerCap.position.set(-0.22, 3.30, -0.78);
      root.add(towerCap);

      // Moving Crosshead Cantilever Arm + Strain-Gauge Load Cell + P/36 Cylindrical Compression Probe
      const crossheadArm = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.32, 0.96), bodyWhite);
      crossheadArm.position.set(-0.22, 1.56, -0.15);
      root.add(crossheadArm);

      const loadCellHousing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.32), steelMat);
      loadCellHousing.position.set(-0.22, 1.26, 0.18);
      root.add(loadCellHousing);

      const probeShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.30, 14), steelMat);
      probeShaft.position.set(-0.22, 0.99, 0.18);
      root.add(probeShaft);

      const compressionDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.10, 12), steelMat);
      compressionDisc.position.set(-0.22, 0.82, 0.18);
      root.add(compressionDisc);

      // Right Console Pod + Angled TPA Force-Time Touchscreen + Emergency Stop Button
      const consolePod = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 1.15), bodyWhite);
      consolePod.position.set(1.06, 0.60, 0.18);
      root.add(consolePod);

      const eStopBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.05, 16), makeRoundedChassisMat(0xfacc15, 0.4, 0.1));
      eStopBase.position.set(1.24, 0.98, 0.56);
      root.add(eStopBase);
      const eStopBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.06, 16), makeRoundedChassisMat(0xdc2626, 0.3, 0.1));
      eStopBtn.position.set(1.24, 1.03, 0.56);
      root.add(eStopBtn);

      addScreenPanel(root, 0.88, 0.54, 1.06, 1.24, 0.12, -0.34, 'TPA TEXTURE PRO', 'HARD 14.5N | CHEW 8.4N', '#0ea5e9');
      break;
    }

    case 'generic_rancimat_stability': {
      // 8-Channel Oxidative Stability Index Analyzer (Rancimat — AOCS Cd 12b-92 / ISO 6886)
      const rBase = new THREE.Mesh(new THREE.BoxGeometry(4.45, 0.36, 2.35), bodySlate);
      rBase.position.set(0, 0.18, 0);
      root.add(rBase);

      const mainDeck = new THREE.Mesh(new THREE.BoxGeometry(4.28, 0.64, 2.15), bodyWhite);
      mainDeck.position.set(0, 0.68, -0.05);
      root.add(mainDeck);

      // Front Dual 4-Channel Heated Aluminum Blocks (8 Wells Total) with Borosilicate Reaction Tubes
      [-1.08, 1.08].forEach((bx) => {
        const blockBezel = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.24, 0.72), darkMetal);
        blockBezel.position.set(bx, 1.06, 0.52);
        root.add(blockBezel);

        for (let i = 0; i < 4; i++) {
          const rx = bx - 0.69 + i * 0.46;
          // Glass Reaction Vessel
          const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.82, 16), glassMat);
          tube.position.set(rx, 1.48, 0.52);
          root.add(tube);

          // Golden Edible Oil Sample Layer at Bottom
          const oilCore = new THREE.Mesh(
            new THREE.CylinderGeometry(0.092, 0.092, 0.24, 14),
            makeRoundedChassisMat(0xf59e0b, 0.15, 0.05)
          );
          oilCore.position.set(rx, 1.21, 0.52);
          root.add(oilCore);

          // Black Silicone Reaction Head Cap
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.11, 16), darkMetal);
          cap.position.set(rx, 1.91, 0.52);
          root.add(cap);

          // Rear Ultrapure DI Water Conductivity Measuring Vessel
          const condVessel = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.64, 16), glassMat);
          condVessel.position.set(rx, 1.32, -0.34);
          root.add(condVessel);

          const diWater = new THREE.Mesh(
            new THREE.CylinderGeometry(0.115, 0.115, 0.44, 14),
            new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.45, roughness: 0.05 })
          );
          diWater.position.set(rx, 1.24, -0.34);
          root.add(diWater);

          // Pt Conductivity Electrode Cap
          const ptHead = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.09, 14), accentTeal);
          ptHead.position.set(rx, 1.66, -0.34);
          root.add(ptHead);

          // PTFE Air Transfer Bridge Connecting Reaction Tube to Measuring Cell
          const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, 0.88), makeRoundedChassisMat(0xe2e8f0, 0.4, 0.05));
          bridge.position.set(rx, 1.84, 0.09);
          root.add(bridge);
        }
      });

      // Center Control Pillar + Air Pump Module + Conductivity Trend Touchscreen
      const airTower = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.65, 1.72), accentEmerald);
      airTower.position.set(0, 1.28, -0.05);
      root.add(airTower);

      addScreenPanel(root, 1.36, 0.56, 0, 0.66, 1.08, -0.15, 'RANCIMAT 8-CH OSI', '110 C | IP = 11.2h | PASS', '#10b981');
      break;
    }

    case 'generic_fiber_analyzer': {
      // Automated 6-Position Weende / Van Soest Crude Fiber Extractor (AOAC 978.10 / ISO 5498)
      const fBase = new THREE.Mesh(new THREE.BoxGeometry(4.55, 0.24, 2.25), bodySlate);
      fBase.position.set(0, 0.12, 0);
      root.add(fBase);

      // Slotted Stainless Steel Crucible Drip Tray
      const dripTray = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.14, 0.86), steelMat);
      dripTray.position.set(0, 0.31, 0.54);
      root.add(dripTray);

      // Vertical Rear Extraction Spine + Upper Reflux Manifold
      const rearSpine = new THREE.Mesh(new THREE.BoxGeometry(4.15, 2.15, 0.96), bodyWhite);
      rearSpine.position.set(0, 1.32, -0.42);
      root.add(rearSpine);

      const upperHood = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.34, 1.35), bodySlate);
      upperHood.position.set(0, 2.52, -0.12);
      root.add(upperHood);

      const lowerHotplate = new THREE.Mesh(new THREE.BoxGeometry(3.80, 0.18, 0.72), darkMetal);
      lowerHotplate.position.set(0, 0.64, 0.34);
      root.add(lowerHotplate);

      // 6 Extraction Columns with Borosilicate Cylinders + P2 Fritted Crucible Rings + IR Heater Discs
      for (let i = 0; i < 6; i++) {
        const cx = -1.50 + i * 0.60;
        const heaterDisc = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.18, 0.05, 16),
          new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.45 })
        );
        heaterDisc.position.set(cx, 0.75, 0.36);
        root.add(heaterDisc);

        const p2Crucible = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.28, 16), makeRoundedChassisMat(0xf8fafc, 0.55, 0.05));
        p2Crucible.position.set(cx, 0.94, 0.36);
        root.add(p2Crucible);

        const glassCol = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.15, 12), glassMat);
        glassCol.position.set(cx, 1.66, 0.36);
        root.add(glassCol);

        const boilingBroth = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.56, 16),
          new THREE.MeshPhysicalMaterial({ color: i % 2 === 0 ? 0xf59e0b : 0x38bdf8, transparent: true, opacity: 0.45 })
        );
        boilingBroth.position.set(cx, 1.42, 0.36);
        root.add(boilingBroth);

        const clampCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.10, 16), accentTeal);
        clampCollar.position.set(cx, 2.28, 0.36);
        root.add(clampCollar);
      }

      // 3 Top Reagent Carboys (1.25% H2SO4, 1.25% NaOH, Hot DI Rinse)
      [
        { x: -1.1, c: 0xef4444 },
        { x: 0.0, c: 0x3b82f6 },
        { x: 1.1, c: 0x10b981 },
      ].forEach((b) => {
        const tank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.28, 0.58, 16),
          new THREE.MeshPhysicalMaterial({ color: b.c, transparent: true, opacity: 0.58, roughness: 0.1 })
        );
        tank.position.set(b.x, 2.98, -0.35);
        root.add(tank);
      });

      // Right Locking Lever Arm + Front Control Screen
      const leverBar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.15, 12), steelMat);
      leverBar.position.set(2.16, 1.65, 0.24);
      root.add(leverBar);

      addScreenPanel(root, 1.18, 0.46, 0, 0.48, 1.02, -0.38, 'CRUDE FIBER WEENDE', 'BOIL 30m | AOAC 978.10', '#f59e0b');
      break;
    }

    case 'generic_nir_food_analyzer': {
      // FT-NIR Rapid Food, Grain & Dairy Composition Spectrometer (ISO 12099 / AOAC 2007.04)
      const nirBase = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.26, 2.75), bodySlate);
      nirBase.position.set(0, 0.13, 0);
      root.add(nirBase);

      // Left Benchtop Spectrometer Body (Chamfered White + Deep Teal Side Trim)
      const optikDeck = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.24, 2.35), bodyWhite);
      optikDeck.position.set(-0.55, 0.88, -0.05);
      root.add(optikDeck);

      const goldBadgeStrip = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.14, 0.08), makeMetalMat(0xfbbf24, 0.25, 0.85));
      goldBadgeStrip.position.set(-0.55, 1.18, 1.14);
      root.add(goldBadgeStrip);

      // Top Motorized Rotating Quartz Sample Dish Loaded with Wheat Grain / Flour
      const stageDeck = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.78, 0.10, 12), darkMetal);
      stageDeck.position.set(-0.55, 1.55, 0.15);
      root.add(stageDeck);

      const quartzCupRim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.045, 8, 16), steelMat);
      quartzCupRim.rotation.x = Math.PI / 2;
      quartzCupRim.position.set(-0.55, 1.68, 0.15);
      root.add(quartzCupRim);

      const grainFill = new THREE.Mesh(
        new THREE.CylinderGeometry(0.51, 0.51, 0.16, 12),
        makeRoundedChassisMat(0xd97706, 0.85, 0.02)
      );
      grainFill.position.set(-0.55, 1.64, 0.15);
      root.add(grainFill);

      // Gold-Coated Liquid Transflectance Stamp Accessory Resting on Front Stage Pad
      const transStamp = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 12), makeMetalMat(0xf59e0b, 0.18, 0.92));
      transStamp.position.set(-1.32, 1.57, -0.78);
      root.add(transStamp);

      // Rear Internal Interferometer Laser Optics Dome Indicator
      const opticsVent = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.22, 0.65), bodySlate);
      opticsVent.position.set(-0.55, 1.61, -0.78);
      root.add(opticsVent);

      // Right Mounted Large Industrial PLS Prediction Touchscreen Terminal
      const armPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 1.25, 16), steelMat);
      armPost.position.set(1.18, 0.88, -0.35);
      root.add(armPost);

      addScreenPanel(root, 1.32, 0.88, 1.18, 1.48, 0.22, -0.22, 'FT-NIR PLS FOOD QC', 'PROT 12.1% | MOIST 13.5%', '#38bdf8');
      break;
    }

    case 'generic_headspace_gas_analyzer': {
      // MAP Packaging Headspace O2 / CO2 Analyzer (ASTM F2714 / ISO 14422)
      const mapPad = new THREE.Mesh(new THREE.BoxGeometry(4.05, 0.16, 2.35), makeRoundedChassisMat(0xe2e8f0, 0.45, 0.08));
      mapPad.position.set(0, 0.08, 0);
      root.add(mapPad);

      // Left Compact Brushed Stainless & Navy Analyzer Unit (Zirconia + NDIR)
      const analyzerBody = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.12, 1.55), bodySlate);
      analyzerBody.position.set(-0.88, 0.72, -0.10);
      root.add(analyzerBody);

      const frontSlant = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.88, 0.22), bodyWhite);
      frontSlant.position.set(-0.88, 0.76, 0.66);
      frontSlant.rotation.x = -0.32;
      root.add(frontSlant);

      addScreenPanel(root, 1.42, 0.56, -0.88, 0.88, 0.78, -0.32, 'MAP HEADSPACE O2/CO2', 'O2 0.35% | CO2 28.0% | PASS', '#10b981');

      // Right Side Mounted 0.45 um Hydrophobic Syringe Filter & Moisture Trap Vial
      const trapBracket = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.52, 0.34), steelMat);
      trapBracket.position.set(0.18, 0.78, 0.15);
      root.add(trapBracket);

      const moistureVial = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.42, 14), glassMat);
      moistureVial.position.set(0.28, 0.74, 0.15);
      root.add(moistureVial);

      const ptfeDiscFilter = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.07, 16), accentTeal);
      ptfeDiscFilter.rotation.z = Math.PI / 2;
      ptfeDiscFilter.position.set(0.45, 0.94, 0.15);
      root.add(ptfeDiscFilter);

      // Right Zone: Puffed Nitrogen-Flushed MAP Food Tray / Snack Pouch with Adhesive Septum & Sampling Needle
      const foodTray = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.44, 1.24), makeRoundedChassisMat(0xf8fafc, 0.4, 0.05));
      foodTray.position.set(1.12, 0.38, 0.15);
      root.add(foodTray);

      const puffedFilm = new THREE.Mesh(
        new THREE.BoxGeometry(1.42, 0.14, 1.18),
        new THREE.MeshPhysicalMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.62, roughness: 0.15 })
      );
      puffedFilm.position.set(1.12, 0.67, 0.15);
      root.add(puffedFilm);

      // Adhesive Closed-Cell Foam Septum Patch on Top Film
      const septumPad = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 16), makeRoundedChassisMat(0xfbbf24, 0.6, 0.05));
      septumPad.position.set(1.12, 0.75, 0.15);
      root.add(septumPad);

      // Stainless Side-Port Sampling Needle & Luer Handle Piercing Septum
      const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.012, 0.38, 10), steelMat);
      needle.position.set(1.12, 0.92, 0.15);
      root.add(needle);

      const needleGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.05, 0.28, 12), accentTeal);
      needleGrip.position.set(1.12, 1.18, 0.15);
      root.add(needleGrip);

      // Flexible Gas Sample Tubing Bridge Between PTFE Filter and Needle Handle
      const sampleTube = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.032, 0.032),
        new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 })
      );
      sampleTube.position.set(0.78, 1.14, 0.15);
      sampleTube.rotation.z = 0.26;
      root.add(sampleTube);
      break;
    }

    case 'generic_ngs_sequencer': {
      // Benchtop Next-Generation Sequencer (NGS / SBS Clonal Bridge Amplification)
      const ngsBase = new THREE.Mesh(new THREE.BoxGeometry(3.95, 0.24, 2.75), bodySlate);
      ngsBase.position.set(0, 0.12, 0);
      root.add(ngsBase);

      const ngsBody = new THREE.Mesh(new THREE.BoxGeometry(3.82, 1.85, 2.55), bodyWhite);
      ngsBody.position.set(0, 1.16, -0.05);
      root.add(ngsBody);

      // Top-Left Patterned Nanowell Flow Cell Stage + Dual-Laser Scanning Hood
      const stageDeck = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.18, 1.45), bodySlate);
      stageDeck.position.set(-0.85, 2.16, 0.05);
      root.add(stageDeck);

      const flowCellGlass = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.42), makeGlassMat(0x38bdf8, 0.55));
      flowCellGlass.position.set(-0.85, 2.28, 0.15);
      root.add(flowCellGlass);

      // Glowing 450nm Blue + 532nm Green SBS Excitation Scan Beams
      [
        { z: 0.08, c: 0x3b82f6 },
        { z: 0.22, c: 0x10b981 },
      ].forEach((beam) => {
        const laneGlow = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 0.025, 0.06),
          new THREE.MeshBasicMaterial({ color: beam.c })
        );
        laneGlow.position.set(-0.85, 2.315, beam.z);
        root.add(laneGlow);
      });

      const opticsArch = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.34, 0.62), makeRoundedChassisMat(0x6366f1, 0.25, 0.35));
      opticsArch.position.set(-0.85, 2.42, -0.38);
      root.add(opticsArch);

      // Lower Front Smoked-Glass SBS Cooled Reagent Cartridge Bay
      const bayRecess = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.92, 0.45), bodySlate);
      bayRecess.position.set(-0.85, 0.88, 1.08);
      root.add(bayRecess);

      const cartTray = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.38, 0.65), makeRoundedChassisMat(0xe2e8f0, 0.32, 0.1));
      cartTray.position.set(-0.85, 0.68, 1.18);
      root.add(cartTray);

      [0x38bdf8, 0x8b5cf6, 0x10b981, 0xf59e0b, 0xec4899].forEach((wc, wi) => {
        const rWell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.085, 0.085, 0.24, 14),
          makeRoundedChassisMat(wc, 0.3, 0.1)
        );
        rWell.position.set(-1.38 + wi * 0.26, 0.92, 1.24);
        root.add(rWell);
      });

      const bayGlass = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.96, 0.08), makeGlassMat(0x0ea5e9, 0.28));
      bayGlass.position.set(-0.85, 0.90, 1.36);
      root.add(bayGlass);

      // Right Mounted Integrated Real-Time Analysis (RTA) Touchscreen
      addScreenPanel(root, 1.52, 1.05, 0.98, 1.48, 1.26, -0.18, 'NGS SBS SEQUENCER', 'Q30: 91.4% | %PF 88.2%', '#8b5cf6');
      break;
    }

    case 'generic_nanodrop_fluorometer': {
      // Microvolume UV-Vis Pedestal + Integrated Qubit dsDNA Fluorometer
      const nanoBase = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.20, 2.35), bodySlate);
      nanoBase.position.set(0, 0.10, 0);
      root.add(nanoBase);

      const mainChassis = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.92, 2.15), bodyWhite);
      mainChassis.position.set(0, 0.66, -0.04);
      root.add(mainChassis);

      // Left Zone: Microvolume Surface-Tension Stainless Anvil Pedestal + Raised Fiber Arm
      const anvilPad = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.14, 12), steelMat);
      anvilPad.position.set(-0.92, 1.18, 0.18);
      root.add(anvilPad);

      const microDrop = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 12, 10),
        new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85, roughness: 0.05 })
      );
      microDrop.scale.set(1, 0.65, 1);
      microDrop.position.set(-0.92, 1.28, 0.18);
      root.add(microDrop);

      const armHinge = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.28, 0.42), bodySlate);
      armHinge.position.set(-0.92, 1.24, -0.68);
      root.add(armHinge);

      const stepperArm = new THREE.Group();
      stepperArm.position.set(-0.92, 1.32, -0.58);
      stepperArm.rotation.x = -0.26;
      const armBeam = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 1.12), steelMat);
      armBeam.position.set(0, 0.08, 0.52);
      stepperArm.add(armBeam);
      const upperQuartz = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 12), makeMetalMat(0x0ea5e9, 0.2, 0.85));
      upperQuartz.position.set(0, -0.02, 0.78);
      stepperArm.add(upperQuartz);
      root.add(stepperArm);

      // Right Zone: Integrated Qubit Fluorometer Assay Chamber with Glowing Blue 470nm LED Ring
      const qubitDeck = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.50, 0.16, 12), bodySlate);
      qubitDeck.position.set(0.95, 1.18, 0.18);
      root.add(qubitDeck);

      const ledRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.035, 8, 16),
        new THREE.MeshBasicMaterial({ color: 0x2563eb })
      );
      ledRing.rotation.x = Math.PI / 2;
      ledRing.position.set(0.95, 1.27, 0.18);
      root.add(ledRing);

      const pcrTube = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.06, 0.34, 16), makeGlassMat(0x10b981, 0.65));
      pcrTube.position.set(0.95, 1.35, 0.18);
      root.add(pcrTube);

      // Front Tilted Dual-Modality Purity Curve Display
      addScreenPanel(root, 1.85, 0.72, 0.02, 0.82, 1.12, -0.45, 'NANODROP + QUBIT', 'A260/280 1.88 | 145 ng/uL', '#06b6d4');
      break;
    }

    case 'generic_sanger_sequencer': {
      // 8-Capillary Sanger Genetic Analyzer (Applied Biosystems 3500 class)
      const sangBase = new THREE.Mesh(new THREE.BoxGeometry(3.95, 0.22, 2.55), bodySlate);
      sangBase.position.set(0, 0.11, 0);
      root.add(sangBase);

      const sangCabinet = new THREE.Mesh(new THREE.BoxGeometry(3.82, 2.38, 2.35), bodyWhite);
      sangCabinet.position.set(0, 1.40, -0.05);
      root.add(sangCabinet);

      // Top Dark Indigo Accent Crown & 505nm LIF Laser Optics Badge
      const crownTrim = new THREE.Mesh(new THREE.BoxGeometry(3.86, 0.28, 2.40), makeRoundedChassisMat(0x312e81, 0.28, 0.28));
      crownTrim.position.set(0, 2.68, -0.05);
      root.add(crownTrim);

      // Front Interlocked Smoked-Glass Access Doors
      const frontChamber = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.75, 0.12), makeGlassMat(0x6366f1, 0.24));
      frontChamber.position.set(-0.48, 1.32, 1.15);
      root.add(frontChamber);

      // Internal 60°C Capillary Oven Block & Glowing 8-Capillary Fused-Silica Array Ribbon
      const ovenBox = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.88, 0.52), steelMat);
      ovenBox.position.set(-0.72, 1.75, 0.65);
      root.add(ovenBox);

      for (let ci = 0; ci < 4; ci++) {
        const capFiber = new THREE.Mesh(
          new THREE.CylinderGeometry(0.018, 0.018, 1.15, 8),
          new THREE.MeshBasicMaterial({ color: ci % 2 === 0 ? 0x38bdf8 : 0xa855f7 })
        );
        capFiber.position.set(-0.88 + ci * 0.11, 1.35, 0.85);
        root.add(capFiber);
      }

      // Left POP-7 Polymer Syringe Pump & Gel Pouch
      const popPouch = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, 0.34), makeGlassMat(0x38bdf8, 0.55));
      popPouch.position.set(-1.38, 1.18, 0.75);
      root.add(popPouch);

      // Bottom 96-Well XYZ Electrokinetic Autosampler Plate Deck
      const xyzStage = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.22, 0.85), bodySlate);
      xyzStage.position.set(-0.35, 0.62, 0.78);
      root.add(xyzStage);

      const plate96 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.10, 0.62), accentTeal);
      plate96.position.set(-0.35, 0.78, 0.78);
      root.add(plate96);

      // Right Integrated Electropherogram Touchscreen UI
      addScreenPanel(root, 1.25, 0.96, 1.28, 1.48, 1.16, -0.05, 'SANGER 8-CAP LIF', 'QV20: 890 bp | 15.0 kV', '#6366f1');
      break;
    }

    case 'generic_urinalysis_analyzer': {
      // Integrated Automated Urinalysis (12-Pad Strip Photometry + 40x Flow-Cytometry Sediment Microscope)
      const uriPad = new THREE.Mesh(new THREE.BoxGeometry(4.25, 0.18, 2.55), bodySlate);
      uriPad.position.set(0, 0.09, 0);
      root.add(uriPad);

      // Left Unit: Chemical Strip Reflectance Photometer + Desiccant Strip Feeder
      const chemModule = new THREE.Mesh(new THREE.BoxGeometry(1.92, 1.48, 2.15), bodyWhite);
      chemModule.position.set(-1.05, 0.92, -0.05);
      root.add(chemModule);

      const stripHopper = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.55, 12), accentTeal);
      stripHopper.position.set(-1.45, 1.92, -0.35);
      root.add(stripHopper);

      const testStrip = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.04, 0.22), makeRoundedChassisMat(0xf8fafc, 0.4, 0.05));
      testStrip.position.set(-0.95, 1.68, 0.35);
      root.add(testStrip);
      [0xf59e0b, 0x10b981, 0x3b82f6, 0xec4899].forEach((pc, pi) => {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.16), makeRoundedChassisMat(pc, 0.4, 0.05));
        pad.position.set(-1.26 + pi * 0.20, 1.69, 0.35);
        root.add(pad);
      });

      // Right Unit: Planar Flow-Cytometry 40x Digital Sediment Microscope Tower
      const sedModule = new THREE.Mesh(new THREE.BoxGeometry(1.92, 1.78, 2.15), bodyWhite);
      sedModule.position.set(1.02, 1.07, -0.05);
      root.add(sedModule);

      const flowCellWindow = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.85, 0.12), makeGlassMat(0x0ea5e9, 0.26));
      flowCellWindow.position.set(1.02, 1.32, 1.05);
      root.add(flowCellWindow);

      const objective40x = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.10, 0.46, 12), steelMat);
      objective40x.position.set(0.85, 1.52, 0.52);
      root.add(objective40x);

      const quartzFlowCell = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.28), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      quartzFlowCell.position.set(0.85, 1.18, 0.52);
      root.add(quartzFlowCell);

      // Front 60-Tube STAT Autoloader Track with Yellow-Capped Native Urine Tubes
      const rackTrack = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.24, 0.65), bodySlate);
      rackTrack.position.set(0, 0.28, 1.18);
      root.add(rackTrack);

      for (let ti = 0; ti < 6; ti++) {
        const uTube = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.38, 12), makeGlassMat(0xfef08a, 0.68));
        uTube.position.set(-1.35 + ti * 0.28, 0.56, 1.18);
        root.add(uTube);
        const yCap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.08, 12), makeRoundedChassisMat(0xf59e0b, 0.3, 0.1));
        yCap.position.set(-1.35 + ti * 0.28, 0.78, 1.18);
        root.add(yCap);
      }

      addScreenPanel(root, 1.48, 0.88, 1.02, 2.38, 0.12, -0.1, 'URINALYSIS 40x', 'SG 1.018 | WBC 2 | RBC 1', '#0ea5e9');
      break;
    }

    case 'generic_blood_bank_analyzer': {
      // Automated Blood Bank Immunohematology Gel-Card Analyzer (CAT ABO/RhD & Crossmatch)
      const bbBase = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.22, 2.75), bodySlate);
      bbBase.position.set(0, 0.11, 0);
      root.add(bbBase);

      const bbChassis = new THREE.Mesh(new THREE.BoxGeometry(4.20, 1.05, 2.55), bodyWhite);
      bbChassis.position.set(0, 0.74, -0.05);
      root.add(bbChassis);

      // Crimson Blood Bank Trim Stripe
      const crimsonBar = new THREE.Mesh(new THREE.BoxGeometry(4.24, 0.14, 0.08), makeRoundedChassisMat(0xe11d48, 0.3, 0.2));
      crimsonBar.position.set(0, 1.14, 1.24);
      root.add(crimsonBar);

      // Panoramic Clear Acrylic Safety Hood (XYZ Robotic Pipettor + Gel Centrifuge Enclosed)
      const safetyHood = new THREE.Mesh(new THREE.BoxGeometry(4.10, 1.18, 2.35), makeGlassMat(0xfda4af, 0.22));
      safetyHood.position.set(0, 1.85, -0.05);
      root.add(safetyHood);

      // Internal XYZ Robotic Pipetting & Foil-Piercer Gantry
      const gantryBeam = new THREE.Mesh(new THREE.BoxGeometry(3.75, 0.14, 0.18), steelMat);
      gantryBeam.position.set(0, 2.26, 0.12);
      root.add(gantryBeam);

      const pipetteHead = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.48, 0.26), bodySlate);
      pipetteHead.position.set(-0.45, 1.98, 0.12);
      root.add(pipetteHead);

      // Left Zone: Red-Capped EDTA Donor/Patient Blood Tubes & Dextran Gel Cards
      for (let bi = 0; bi < 4; bi++) {
        const bloodTube = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.42, 12), makeRoundedChassisMat(0xb91c1c, 0.35, 0.08));
        bloodTube.position.set(-1.58 + bi * 0.22, 1.48, 0.48);
        root.add(bloodTube);
      }
      [0, 1, 2].forEach((gi) => {
        const gelCard = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.38, 0.07), makeGlassMat(0xfecdd3, 0.62));
        gelCard.position.set(-1.18, 1.46, -0.45 + gi * 0.24);
        root.add(gelCard);
      });

      // Right Zone: 37.0°C Card Incubator + Integrated Two-Stage Gel Card Centrifuge Bowl
      const gelRotorBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.70, 0.28, 12), steelMat);
      gelRotorBowl.position.set(0.85, 1.40, 0.05);
      root.add(gelRotorBowl);

      const incubatorBay = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.26, 0.65), makeRoundedChassisMat(0xf43f5e, 0.3, 0.2));
      incubatorBay.position.set(-0.15, 1.40, -0.55);
      root.add(incubatorBay);

      // Right Articulated Crossmatch Workstation Screen
      addScreenPanel(root, 1.48, 0.92, 1.55, 2.22, 1.25, -0.08, 'BLOOD BANK CAT', 'ABO: O RhD+ | CROSSMATCH OK', '#f43f5e');
      break;
    }

    case 'generic_franz_diffusion_tester': {
      // 6-Cell Automated Franz Vertical Diffusion & Semisolid Release Workstation (USP <1724>)
      const fBase = new THREE.Mesh(new THREE.BoxGeometry(4.45, 0.24, 2.75), bodySlate);
      fBase.position.set(0, 0.12, 0);
      root.add(fBase);

      // Left Zone: Heated Jacketed Circulation Bath & Magnetic Stirrer Console
      const circTank = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 1.35), bodyWhite);
      circTank.position.set(-1.55, 0.72, -0.45);
      root.add(circTank);

      const bathControl = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.36, 0.22), accentTeal);
      bathControl.position.set(-1.55, 1.28, -0.45);
      root.add(bathControl);

      // Center Bank: Magnetic Stir Console + 6 Vertical Glass Jacketed Franz Cells
      const stirDeck = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.34, 1.18), bodyWhite);
      stirDeck.position.set(-0.25, 0.41, 0.48);
      root.add(stirDeck);

      for (let i = 0; i < 6; i++) {
        const cx = -1.12 + i * 0.35;
        // Magnetic stir pad
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 16), darkMetal);
        pad.position.set(cx, 0.60, 0.48);
        root.add(pad);

        // Water-jacketed receptor chamber
        const outerJacket = new THREE.Mesh(
          new THREE.CylinderGeometry(0.105, 0.105, 0.44, 16),
          makeGlassMat(0xbae6fd, 0.36)
        );
        outerJacket.position.set(cx, 0.86, 0.48);
        root.add(outerJacket);

        // Amber/teal receptor fluid column (depthWrite false to prevent inner transparency sort artifacts)
        const fluidMat = new THREE.MeshPhysicalMaterial({
          color: 0x0ea5e9,
          transparent: true,
          opacity: 0.42,
          roughness: 0.1,
          depthWrite: false,
        });
        const fluidCore = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.38, 14), fluidMat);
        fluidCore.position.set(cx, 0.85, 0.48);
        root.add(fluidCore);

        // Angled side sampling arm
        const sideArm = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.26, 10), glassMat);
        sideArm.rotation.z = -0.55;
        sideArm.position.set(cx + 0.11, 0.78, 0.62);
        root.add(sideArm);

        // Stainless pinch clamp collar at membrane interface
        const clamp = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.06, 16), steelMat);
        clamp.position.set(cx, 1.11, 0.48);
        root.add(clamp);

        // Upper donor cream/ointment chamber + PTFE occlusion cap
        const donor = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 14), glassMat);
        donor.position.set(cx, 1.23, 0.48);
        root.add(donor);

        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.086, 0.04, 14), bodySlate);
        cap.position.set(cx, 1.33, 0.48);
        root.add(cap);
      }

      // Rear-Right: 6-Channel Robotic Syringe Pump & 60-Vial HPLC Collector Tray
      const pumpTower = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.24, 0.96), bodyWhite);
      pumpTower.position.set(1.18, 0.86, -0.58);
      root.add(pumpTower);

      for (let s = 0; s < 6; s++) {
        const syr = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.46, 12), glassMat);
        syr.position.set(0.66 + s * 0.20, 1.28, -0.06);
        root.add(syr);
      }

      const collectorTray = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.22, 0.95), bodySlate);
      collectorTray.position.set(1.45, 0.35, 0.62);
      root.add(collectorTray);

      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.16, 10), makeGlassMat(0xfef08a, 0.68));
          vial.position.set(1.05 + c * 0.25, 0.54, 0.34 + r * 0.25);
          root.add(vial);
        }
      }

      addScreenPanel(root, 1.26, 0.78, 1.18, 1.98, -0.45, -0.06, 'FRANZ IVRT <1724>', '32.0°C | 600 RPM | Jss 45.7', '#0284c7');
      break;
    }

    case 'generic_dsc_thermal_analyzer': {
      // Heat-Flux Differential Scanning Calorimeter + 50-Pan Robotic Carousel + RCS -90°C Intercooler
      const dscPlinth = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.22, 2.75), bodySlate);
      dscPlinth.position.set(0, 0.11, 0);
      root.add(dscPlinth);

      // Left Main Calorimeter Console
      const dscConsole = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.08, 2.25), bodyWhite);
      dscConsole.position.set(-0.78, 0.76, -0.05);
      root.add(dscConsole);

      // Emerald Thermal Stripe Trim
      const trimStrip = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.10, 2.28), accentEmerald);
      trimStrip.position.set(-0.78, 1.20, -0.05);
      root.add(trimStrip);

      // Silver Micro-Furnace Turret Dome (Sample & Reference Constantan Sensor Block)
      const furnaceCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.28, 12), steelMat);
      furnaceCollar.position.set(-1.12, 1.44, 0.28);
      root.add(furnaceCollar);

      const furnaceLid = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.18, 12), darkMetal);
      furnaceLid.position.set(-1.12, 1.66, 0.28);
      root.add(furnaceLid);

      // Dual Miniature Tzero Aluminum Pans Visible on Stage Rim
      [-1.18, -0.98].forEach((px) => {
        const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 16), steelMat);
        pan.position.set(px, 1.33, 0.78);
        root.add(pan);
      });

      // 50-Position Robotic Aluminum Pan Autosampler Carousel & Arm
      const carouselPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.65, 0.14, 12), darkMetal);
      carouselPlate.position.set(-0.35, 1.36, -0.45);
      root.add(carouselPlate);

      for (let a = 0; a < 10; a++) {
        const ang = (a / 10) * Math.PI * 2;
        const microPan = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.06, 12), steelMat);
        microPan.position.set(-0.35 + Math.cos(ang) * 0.44, 1.46, -0.45 + Math.sin(ang) * 0.44);
        root.add(microPan);
      }

      const robotPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.62, 12), steelMat);
      robotPillar.position.set(-0.62, 1.62, -0.08);
      root.add(robotPillar);

      const robotArm = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.10, 0.14), bodySlate);
      robotArm.rotation.y = 0.65;
      robotArm.position.set(-0.82, 1.88, 0.12);
      root.add(robotArm);

      // Right Module: RCS -90°C Cascade Cryo Intercooler Chiller with Finned Radiator & Insulated Hose
      const rcsUnit = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.35, 2.05), bodySlate);
      rcsUnit.position.set(1.25, 0.89, -0.05);
      root.add(rcsUnit);

      for (let f = 0; f < 6; f++) {
        const louver = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.78, 1.45), darkMetal);
        louver.position.set(1.96, 0.90, -0.05);
        louver.position.y = 0.56 + f * 0.14;
        root.add(louver);
      }

      const cryoConduit = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 1.35, 14), darkMetal);
      cryoConduit.rotation.z = Math.PI / 2;
      cryoConduit.position.set(0.32, 1.05, 0.28);
      root.add(cryoConduit);

      addScreenPanel(root, 1.32, 0.80, -0.78, 1.02, 1.12, -0.18, 'DSC <891> / ISO 11357', 'Tm 156.6°C | ΔHm 165.4 J/g | N2', '#10b981');
      break;
    }

    case 'generic_dls_zeta_analyzer': {
      // Dynamic Light Scattering (173° NIBS) & Zeta Potential Nanoparticle Analyzer (USP <432>)
      const dlsPlinth = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.20, 2.65), bodySlate);
      dlsPlinth.position.set(0, 0.10, 0);
      root.add(dlsPlinth);

      // Sleek Dark-Navy & Ceramic-White Spectrometer Chassis
      const dlsBody = new THREE.Mesh(new THREE.BoxGeometry(3.65, 1.18, 2.15), bodyWhite);
      dlsBody.position.set(0, 0.79, -0.05);
      root.add(dlsBody);

      const navyRoof = new THREE.Mesh(new THREE.BoxGeometry(3.70, 0.22, 2.20), makeRoundedChassisMat(0x0f172a, 0.25, 0.28));
      navyRoof.position.set(0, 1.44, -0.05);
      root.add(navyRoof);

      // Cutaway Front Optical Bay Showing 633 nm Laser & 173° NIBS APD Beam Line
      const opticWindow = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.78, 0.08), makeGlassMat(0xbae6fd, 0.24));
      opticWindow.position.set(0, 0.92, 1.06);
      root.add(opticWindow);

      // He-Ne 633 nm Red Laser Tube (Left)
      const laserBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.88, 12), darkMetal);
      laserBarrel.rotation.z = Math.PI / 2;
      laserBarrel.position.set(-0.92, 0.92, 0.55);
      root.add(laserBarrel);

      // Visible Red 633 nm Laser Beam Traversing Through Peltier Cuvette Cell
      const laserBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.022, 1.85, 10),
        new THREE.MeshBasicMaterial({ color: 0xef4444 })
      );
      laserBeam.rotation.z = Math.PI / 2;
      laserBeam.position.set(0.05, 0.92, 0.55);
      root.add(laserBeam);

      // Center Peltier Thermal Block + Gold-Electrode Folded Capillary Zeta Cell
      const peltierBay = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.62, 0.62), steelMat);
      peltierBay.position.set(0.28, 0.88, 0.55);
      root.add(peltierBay);

      const cuvetteCell = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.54, 0.22), glassMat);
      cuvetteCell.position.set(0.28, 1.12, 0.55);
      root.add(cuvetteCell);

      const goldMat = makeMetalMat(0xf59e0b, 0.18, 0.92);
      [-0.08, 0.08].forEach((gx) => {
        const capElectrode = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.16, 12), goldMat);
        capElectrode.position.set(0.28 + gx, 1.44, 0.55);
        root.add(capElectrode);
      });

      // Right Side: 173° Backscatter APD Photon Detector & Digital Correlator Module
      const apdHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 0.52, 12), accentTeal);
      apdHousing.rotation.z = Math.PI / 2;
      apdHousing.position.set(1.18, 0.92, 0.55);
      root.add(apdHousing);

      addScreenPanel(root, 1.42, 0.78, -0.78, 1.98, 0.42, -0.14, 'DLS / ZETA <432>', 'Z-Avg 80.1nm | PDI 0.07 | -36mV', '#38bdf8');
      break;
    }

    case 'generic_filter_integrity_tester': {
      // Cleanroom 316L PUPSIT Sterilizing Filter Integrity Tester + 0.22 µm Filter Rig
      const fitBase = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.20, 2.55), bodySlate);
      fitBase.position.set(0, 0.10, 0);
      root.add(fitBase);

      // Left Unit: Sloped IP65 Fanless SS316L Cleanroom Console
      const ssMat = makeMetalMat(0xe2e8f0, 0.18, 0.88);
      const ssConsole = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.18, 1.55), ssMat);
      ssConsole.position.set(-0.78, 0.79, -0.10);
      root.add(ssConsole);

      // Side Compressed Air/N2 Regulator Gauge & Coalescing Inlet Filter
      const regCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.26, 16), darkMetal);
      regCollar.rotation.z = Math.PI / 2;
      regCollar.position.set(-1.86, 0.72, -0.10);
      root.add(regCollar);

      const gaugeFace = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 12), bodyWhite);
      gaugeFace.rotation.x = Math.PI / 2;
      gaugeFace.position.set(-1.86, 1.06, 0.05);
      root.add(gaugeFace);

      // Pneumatic Quick-Connect Tubing Leading to 0.22 µm Sterilizing Filter Rig
      const feedLine = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.48, 12), accentTeal);
      feedLine.rotation.z = Math.PI / 2;
      feedLine.position.set(0.45, 1.08, 0.08);
      root.add(feedLine);

      // Right Zone: Sanitary 316L Tri-Clamp Upright Stand + Clear 0.22 µm Cartridge Housing
      const rigBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 1.15), ssMat);
      rigBase.position.set(1.18, 0.27, 0.12);
      root.add(rigBase);

      const rigPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.58, 14), ssMat);
      rigPole.position.set(1.48, 1.08, -0.18);
      root.add(rigPole);

      // Clear Housing Cylinder Holding White Pleated 0.22 µm PES Filter Cartridge Inside
      const pleatCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.20, 0.20, 0.88, 12),
        makeRoundedChassisMat(0xf8fafc, 0.45, 0.04)
      );
      pleatCore.position.set(1.12, 0.98, 0.14);
      root.add(pleatCore);

      const clearBowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.96, 12),
        new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.34, roughness: 0.08, depthWrite: false })
      );
      clearBowl.position.set(1.12, 0.98, 0.14);
      root.add(clearBowl);

      const triClampTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.10, 12), ssMat);
      triClampTop.position.set(1.12, 1.50, 0.14);
      root.add(triClampTop);

      addScreenPanel(root, 1.52, 0.84, -0.78, 1.42, 0.72, -0.45, 'PUPSIT ANNEX 1', 'BP 3.65 bar | DIFF 1.2 mL/min PASS', '#10b981');
      break;
    }

    case 'generic_vhp_biodecontamination_unit': {
      // Mobile 316L Vaporized Hydrogen Peroxide (VHP) Bio-Decontamination Isolator Generator
      const vhpMat = makeMetalMat(0xe2e8f0, 0.2, 0.86);
      // Cleanroom Non-Shedding Caster Wheels (4 corners)
      [
        [-0.95, -0.68],
        [0.95, -0.68],
        [-0.95, 0.68],
        [0.95, 0.68],
      ].forEach(([wx, wz]) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 16), darkMetal);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wx, 0.14, wz);
        root.add(wheel);
      });

      // Lower Mobile Cabinet & 35% H2O2 Reservoir Drawer
      const cartBody = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.85, 1.65), vhpMat);
      cartBody.position.set(0, 1.22, 0);
      root.add(cartBody);

      // Translucent Smoked Front Bay Revealing Twin 5L 35% H2O2 Canisters
      const bottleWindow = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.78, 0.08), makeGlassMat(0xbae6fd, 0.28));
      bottleWindow.position.set(-0.25, 0.82, 0.84);
      root.add(bottleWindow);

      [-0.55, 0.02].forEach((bx) => {
        const canister = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.22, 0.64, 16),
          makeRoundedChassisMat(0xfef08a, 0.35, 0.06)
        );
        canister.position.set(bx, 0.80, 0.56);
        root.add(canister);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12), accentTeal);
        cap.position.set(bx, 1.15, 0.56);
        root.add(cap);
      });

      // Side 125°C Finned Flash Vaporizer & Catalytic Scrubber Tower
      const vaporModule = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.25, 1.05), darkMetal);
      vaporModule.position.set(1.22, 1.32, 0);
      root.add(vaporModule);

      // Top 50 mm Tri-Clamp Isolator Supply & Return Manifolds + Flexible Duct Nozzle
      [-0.45, 0.45].forEach((tx, idx) => {
        const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.42, 12), vhpMat);
        flange.position.set(tx, 2.34, -0.15);
        root.add(flange);

        const nozzle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.65, 16),
          idx === 0 ? accentTeal : accentEmerald
        );
        nozzle.rotation.z = idx === 0 ? -0.45 : 0.45;
        nozzle.position.set(tx + (idx === 0 ? -0.18 : 0.18), 2.68, -0.15);
        root.add(nozzle);
      });

      // Tri-Color Cycle Status Light Tower Beacon (Green Aeration / Teal Dwell)
      const beaconPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.48, 12), darkMetal);
      beaconPole.position.set(-0.92, 2.38, 0.48);
      root.add(beaconPole);
      const beaconGlow = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 0.22, 14),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      beaconGlow.position.set(-0.92, 2.66, 0.48);
      root.add(beaconGlow);

      // Push Handle Bar on Left Side
      const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.25, 12), darkMetal);
      handleBar.rotation.x = Math.PI / 2;
      handleBar.position.set(-1.38, 1.65, 0);
      root.add(handleBar);

      addScreenPanel(root, 1.22, 0.72, 0.12, 1.68, 0.85, -0.16, 'VHP <1229.11>', '420 ppm H2O2 | Ct 7560 | 6-LOG', '#10b981');
      break;
    }
  }

  groundGroup(root);
  scene.add(root);
  return { interactiveRoots: [root] };
}
