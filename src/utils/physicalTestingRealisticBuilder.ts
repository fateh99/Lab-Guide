// Photorealistic 3D Model Procedural Assemblies for Physical Testing Instruments
import * as THREE from 'three';
import { createBrushedMetalCanvas } from './labTextures';

export interface PhysicalTesting3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  liquidMaterials: THREE.MeshPhysicalMaterial[];
  animatedGroup?: THREE.Group;
  rotatingShafts?: THREE.Object3D[];
}

// 1. USP DISSOLUTION TESTER (6/8-Vessel Apparatus 1 & 2)
export function buildRealisticDissolution(accentColor: string = '#0ea5e9'): PhysicalTesting3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const rotatingShafts: THREE.Object3D[] = [];

  // Materials
  const labWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.1 });
  const darkChassisMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.3 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 });
  const acrylicBathMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transmission: 0.92,
    opacity: 0.95,
    transparent: true,
    roughness: 0.05,
    ior: 1.49,
    thickness: 0.15,
  });
  const vesselGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 0.96,
    opacity: 1.0,
    transparent: true,
    roughness: 0.02,
    ior: 1.52,
    thickness: 0.08,
  });
  const mediumLiquidMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transmission: 0.85,
    opacity: 0.8,
    transparent: true,
    roughness: 0.1,
    ior: 1.33,
  });
  liquidMaterials.push(mediumLiquidMat);

  // 1. Base Bench Chassis
  const baseGeom = new THREE.BoxGeometry(2.4, 0.22, 1.5);
  const baseMesh = new THREE.Mesh(baseGeom, darkChassisMat);
  baseMesh.position.y = 0.11;
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // 2. Clear Acrylic Water Bath
  const bathGeom = new THREE.BoxGeometry(2.1, 0.95, 1.2);
  const bathMesh = new THREE.Mesh(bathGeom, acrylicBathMat);
  bathMesh.position.set(0, 0.70, 0);
  bathMesh.castShadow = true;
  group.add(bathMesh);
  interactiveMeshes.push({ mesh: bathMesh, nameEn: 'Water Bath (37 °C)', nameAr: 'الحمام المائي (37 مئوية)', componentId: 'diss_water_bath' });

  // 3. Water Bath Liquid Level
  const waterFillGeom = new THREE.BoxGeometry(2.04, 0.85, 1.14);
  const waterFillMesh = new THREE.Mesh(waterFillGeom, mediumLiquidMat);
  waterFillMesh.position.set(0, 0.67, 0);
  group.add(waterFillMesh);

  // 4. Rear Vertical Support Columns
  const colGeom = new THREE.CylinderGeometry(0.06, 0.06, 1.8, 12);
  const leftCol = new THREE.Mesh(colGeom, steelMat);
  leftCol.position.set(-0.95, 1.1, -0.6);
  const rightCol = new THREE.Mesh(colGeom, steelMat);
  rightCol.position.set(0.95, 1.1, -0.6);
  group.add(leftCol, rightCol);

  // 5. Motorized Overhead Drive Head
  const headGeom = new THREE.BoxGeometry(2.3, 0.45, 1.4);
  const headMesh = new THREE.Mesh(headGeom, labWhiteMat);
  headMesh.position.set(0, 2.05, -0.05);
  headMesh.castShadow = true;
  group.add(headMesh);
  interactiveMeshes.push({ mesh: headMesh, nameEn: 'Motor Drive Head', nameAr: 'رأس القيادة والتحريك', componentId: 'diss_drive_head' });

  // Head Accent Stripe & Screen
  const stripeGeom = new THREE.BoxGeometry(2.31, 0.04, 0.02);
  const stripeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(accentColor) });
  const stripeMesh = new THREE.Mesh(stripeGeom, stripeMat);
  stripeMesh.position.set(0, 2.18, 0.655);
  group.add(stripeMesh);

  // 6. 6 Dissolution Vessels in 2x3 Grid with Paddles
  const vesselRadius = 0.20;
  const vesselHeight = 0.75;
  const xOffsets = [-0.65, 0, 0.65];
  const zOffsets = [-0.25, 0.28];

  xOffsets.forEach((x, colIdx) => {
    zOffsets.forEach((z, rowIdx) => {
      const vGroup = new THREE.Group();
      vGroup.position.set(x, 0.72, z);

      // Glass Vessel (Cylinder + Hemisphere bottom)
      const cylGeom = new THREE.CylinderGeometry(vesselRadius, vesselRadius, vesselHeight - vesselRadius, 12, 1, true);
      const cylMesh = new THREE.Mesh(cylGeom, vesselGlassMat);
      cylMesh.position.y = vesselRadius / 2;
      vGroup.add(cylMesh);

      const hemiGeom = new THREE.SphereGeometry(vesselRadius, 12, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
      const hemiMesh = new THREE.Mesh(hemiGeom, vesselGlassMat);
      hemiMesh.position.y = - (vesselHeight / 2 - vesselRadius);
      vGroup.add(hemiMesh);

      // Liquid inside vessel
      const liqGeom = new THREE.CylinderGeometry(vesselRadius * 0.95, vesselRadius * 0.95, (vesselHeight - vesselRadius) * 0.85, 12);
      const liqMesh = new THREE.Mesh(liqGeom, mediumLiquidMat);
      liqMesh.position.y = 0;
      vGroup.add(liqMesh);

      // Flange Rim Ring on vessel
      const ringGeom = new THREE.TorusGeometry(vesselRadius * 1.05, 0.02, 8, 16);
      ringGeom.rotateX(Math.PI / 2);
      const ringMesh = new THREE.Mesh(ringGeom, vesselGlassMat);
      ringMesh.position.y = (vesselHeight - vesselRadius) / 2 + 0.01;
      vGroup.add(ringMesh);

      group.add(vGroup);
      interactiveMeshes.push({ mesh: vGroup, nameEn: `Vessel 0${colIdx * 2 + rowIdx + 1}`, nameAr: `كأس انحلال 0${colIdx * 2 + rowIdx + 1}`, componentId: 'diss_vessels' });

      // Stirring Shaft with Paddle
      const shaftGroup = new THREE.Group();
      shaftGroup.position.set(x, 1.25, z);

      const rodGeom = new THREE.CylinderGeometry(0.012, 0.012, 1.2, 16);
      const rodMesh = new THREE.Mesh(rodGeom, steelMat);
      rodMesh.position.y = 0.15;
      shaftGroup.add(rodMesh);

      // Paddle Blade at bottom
      const paddleGeom = new THREE.BoxGeometry(0.19, 0.06, 0.015);
      const paddleMesh = new THREE.Mesh(paddleGeom, steelMat);
      paddleMesh.position.y = -0.42;
      shaftGroup.add(paddleMesh);

      group.add(shaftGroup);
      rotatingShafts.push(shaftGroup);
    });
  });

  return { group, ledMaterials, interactiveMeshes, liquidMaterials, rotatingShafts };
}

// 2. TABLET HARDNESS & MULTI-PARAMETER TESTER
export function buildRealisticHardness(accentColor: string = '#0ea5e9'): PhysicalTesting3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const labWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3, metalness: 0.1 });
  const darkChassisMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.2 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.2, metalness: 0.9 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, transparent: true, roughness: 0.05, thickness: 0.05 });

  // Main Benchtop Enclosure
  const bodyGeom = new THREE.BoxGeometry(1.8, 0.55, 1.4);
  const bodyMesh = new THREE.Mesh(bodyGeom, labWhiteMat);
  bodyMesh.position.y = 0.275;
  bodyMesh.castShadow = true;
  group.add(bodyMesh);

  // Angled Front Touchscreen Panel
  const screenHousingGeom = new THREE.BoxGeometry(0.8, 0.5, 0.06);
  screenHousingGeom.rotateX(-Math.PI / 6);
  const screenHousing = new THREE.Mesh(screenHousingGeom, darkChassisMat);
  screenHousing.position.set(0.4, 0.65, 0.45);
  group.add(screenHousing);

  const screenDispGeom = new THREE.PlaneGeometry(0.72, 0.42);
  const screenDispMat = new THREE.MeshBasicMaterial({ color: 0x0284c7 });
  const screenDisp = new THREE.Mesh(screenDispGeom, screenDispMat);
  screenDisp.position.set(0.4, 0.65, 0.485);
  screenDisp.rotateX(-Math.PI / 6);
  group.add(screenDisp);

  // Tablet Testing Station Well (Recessed Stainless Tray)
  const trayGeom = new THREE.BoxGeometry(0.75, 0.08, 0.65);
  const trayMesh = new THREE.Mesh(trayGeom, steelMat);
  trayMesh.position.set(-0.45, 0.55, 0.15);
  group.add(trayMesh);

  // Fixed Anvil Jaw
  const fixedJawGeom = new THREE.BoxGeometry(0.08, 0.18, 0.3);
  const fixedJaw = new THREE.Mesh(fixedJawGeom, steelMat);
  fixedJaw.position.set(-0.68, 0.68, 0.15);
  group.add(fixedJaw);
  interactiveMeshes.push({ mesh: fixedJaw, nameEn: 'Load Cell Anvil', nameAr: 'سندان خلية قياس القوة', componentId: 'hard_load_cell' });

  // Motorized Movable Jaw
  const moveJawGeom = new THREE.BoxGeometry(0.08, 0.18, 0.3);
  const moveJaw = new THREE.Mesh(moveJawGeom, steelMat);
  moveJaw.position.set(-0.25, 0.68, 0.15);
  group.add(moveJaw);
  interactiveMeshes.push({ mesh: moveJaw, nameEn: 'Motorized Compression Jaw', nameAr: 'الفك الضاغط الحركي', componentId: 'hard_motor_jaw' });

  // Optical Caliper / Thickness Sensor Tower
  const towerGeom = new THREE.BoxGeometry(0.18, 0.35, 0.18);
  const towerMesh = new THREE.Mesh(towerGeom, darkChassisMat);
  towerMesh.position.set(-0.45, 0.72, -0.3);
  group.add(towerMesh);
  interactiveMeshes.push({ mesh: towerMesh, nameEn: 'Thickness Micrometer', nameAr: 'مقياس السماكة الرقمي', componentId: 'hard_micrometer' });

  // Transparent Safety Dust Cover Shield
  const shieldGeom = new THREE.BoxGeometry(0.85, 0.45, 0.75);
  const shieldMesh = new THREE.Mesh(shieldGeom, glassMat);
  shieldMesh.position.set(-0.45, 0.80, 0.15);
  group.add(shieldMesh);

  return { group, ledMaterials, interactiveMeshes, liquidMaterials };
}

// 3. ROTATIONAL VISCOMETER & RHEOMETER
export function buildRealisticViscometer(accentColor: string = '#0ea5e9'): PhysicalTesting3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const rotatingShafts: THREE.Object3D[] = [];

  const darkCastMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.3 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.9 });
  const headEnclosureMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.2 });
  const fluidMat = new THREE.MeshPhysicalMaterial({ color: 0x059669, transmission: 0.75, transparent: true, roughness: 0.15 });
  liquidMaterials.push(fluidMat);

  // 1. Cast-Iron Stand Base (Y-Shape or Heavy Rectangular)
  const standBaseGeom = new THREE.BoxGeometry(1.2, 0.12, 1.1);
  const standBase = new THREE.Mesh(standBaseGeom, darkCastMat);
  standBase.position.y = 0.06;
  group.add(standBase);

  // 2. Vertical Stainless Steel Stand Rod
  const rodGeom = new THREE.CylinderGeometry(0.04, 0.04, 2.2, 12);
  const rod = new THREE.Mesh(rodGeom, steelMat);
  rod.position.set(0, 1.15, -0.35);
  group.add(rod);

  // 3. Height Adjustment Clamp & Gear Knob
  const clampGeom = new THREE.BoxGeometry(0.2, 0.25, 0.25);
  const clampMesh = new THREE.Mesh(clampGeom, darkCastMat);
  clampMesh.position.set(0, 1.4, -0.35);
  group.add(clampMesh);

  // 4. Viscometer Drive Head Housing
  const headGeom = new THREE.BoxGeometry(0.65, 0.85, 0.75);
  const headMesh = new THREE.Mesh(headGeom, headEnclosureMat);
  headMesh.position.set(0, 1.65, 0.05);
  headMesh.castShadow = true;
  group.add(headMesh);
  interactiveMeshes.push({ mesh: headMesh, nameEn: 'Torque Sensor Head', nameAr: 'رأس قياس عزم اللزوجة', componentId: 'visc_torque_spring' });

  // Digital Color Display
  const dispGeom = new THREE.PlaneGeometry(0.45, 0.35);
  const dispMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const dispMesh = new THREE.Mesh(dispGeom, dispMat);
  dispMesh.position.set(0, 1.75, 0.43);
  group.add(dispMesh);

  // 5. Lower Spindle Coupling & Rotating Spindle
  const spindleGroup = new THREE.Group();
  spindleGroup.position.set(0, 1.15, 0.1);

  const spindleRodGeom = new THREE.CylinderGeometry(0.01, 0.01, 0.65, 16);
  const spindleRod = new THREE.Mesh(spindleRodGeom, steelMat);
  spindleRod.position.y = -0.15;
  spindleGroup.add(spindleRod);

  // Spindle Cylindrical Disk
  const diskGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.04, 12);
  const diskMesh = new THREE.Mesh(diskGeom, steelMat);
  diskMesh.position.y = -0.45;
  spindleGroup.add(diskMesh);

  group.add(spindleGroup);
  rotatingShafts.push(spindleGroup);
  interactiveMeshes.push({ mesh: spindleGroup, nameEn: 'Calibrated Spindle', nameAr: 'المغزل المعاير', componentId: 'visc_spindle_set' });

  // 6. Thermostatted Sample Beaker & Jacket
  const cupGeom = new THREE.CylinderGeometry(0.22, 0.22, 0.55, 12);
  const cupMesh = new THREE.Mesh(cupGeom, steelMat);
  cupMesh.position.set(0, 0.50, 0.1);
  group.add(cupMesh);
  interactiveMeshes.push({ mesh: cupMesh, nameEn: 'Thermal Jacket Beaker', nameAr: 'كأس العينة مع الغلاف الحراري', componentId: 'visc_temp_jacket' });

  return { group, ledMaterials, interactiveMeshes, liquidMaterials, rotatingShafts };
}

// 4. LASER DIFFRACTION PARTICLE SIZE ANALYZER
export function buildRealisticParticleSize(accentColor: string = '#0ea5e9'): PhysicalTesting3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.15 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.4 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transmission: 0.85, transparent: true, roughness: 0.05 });
  const laserGlowMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

  // Main Chassis Housing
  const mainBox = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.9, 1.2), bodyMat);
  mainBox.position.y = 0.45;
  mainBox.castShadow = true;
  group.add(mainBox);

  // Optical Laser Path Bench (Elevated dark center block)
  const benchGeom = new THREE.BoxGeometry(1.6, 0.25, 0.4);
  const benchMesh = new THREE.Mesh(benchGeom, darkMat);
  benchMesh.position.set(-0.2, 0.95, 0);
  group.add(benchMesh);
  interactiveMeshes.push({ mesh: benchMesh, nameEn: 'Dual-Laser Optical Bench', nameAr: 'المسار البصري لليزر المزدوج', componentId: 'part_dual_lasers' });

  // Laser Beam Simulation Line
  const beamGeom = new THREE.CylinderGeometry(0.008, 0.008, 1.4, 16);
  beamGeom.rotateZ(Math.PI / 2);
  const beamMesh = new THREE.Mesh(beamGeom, laserGlowMat);
  beamMesh.position.set(-0.2, 0.98, 0);
  group.add(beamMesh);

  // Quartz Optical Flow Cell
  const cellGeom = new THREE.BoxGeometry(0.12, 0.28, 0.18);
  const cellMesh = new THREE.Mesh(cellGeom, glassMat);
  cellMesh.position.set(-0.1, 0.98, 0);
  group.add(cellMesh);
  interactiveMeshes.push({ mesh: cellMesh, nameEn: 'Quartz Flow Cell', nameAr: 'خلية القياس الكوارتزية', componentId: 'part_focal_detector' });

  // Wet Dispersion Tank & Pump (Right compartment)
  const wetDispGeom = new THREE.CylinderGeometry(0.25, 0.25, 0.45, 12);
  const wetDispMesh = new THREE.Mesh(wetDispGeom, darkMat);
  wetDispMesh.position.set(0.85, 0.95, 0);
  group.add(wetDispMesh);
  interactiveMeshes.push({ mesh: wetDispMesh, nameEn: 'Ultrasonic Dispersion Bath', nameAr: 'وحدة التشتيت فوق الصوتية', componentId: 'part_dispersion_unit' });

  return { group, ledMaterials, interactiveMeshes, liquidMaterials };
}

// 5. PHARMACEUTICAL DISINTEGRATION TESTER
export function buildRealisticDisintegration(accentColor: string = '#0ea5e9'): PhysicalTesting3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const labWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.1 });
  const darkChassisMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.2 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 });
  const acrylicBathMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transmission: 0.9, opacity: 0.9, transparent: true, roughness: 0.05 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.95, transparent: true, roughness: 0.02 });

  // Base Housing
  const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.2, 1.2), darkChassisMat);
  baseMesh.position.y = 0.1;
  group.add(baseMesh);

  // Water Bath with 2 Large 1000 mL Beakers
  const bathMesh = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.65, 0.9), acrylicBathMat);
  bathMesh.position.set(0, 0.525, 0.05);
  group.add(bathMesh);

  // 2 Beakers
  [-0.38, 0.38].forEach((x, i) => {
    const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.6, 12), glassMat);
    beaker.position.set(x, 0.53, 0.05);
    group.add(beaker);
  });

  // Overhead Reciprocating Arm
  const armGeom = new THREE.BoxGeometry(1.6, 0.15, 0.35);
  const armMesh = new THREE.Mesh(armGeom, labWhiteMat);
  armMesh.position.set(0, 1.45, 0.05);
  group.add(armMesh);
  interactiveMeshes.push({ mesh: armMesh, nameEn: 'Reciprocating Drive Arm', nameAr: 'ذراع الحركة الترددية', componentId: 'disint_reciprocating_motor' });

  // 2 Basket Assemblies (6 Tubes each)
  [-0.38, 0.38].forEach((bx, i) => {
    const bGroup = new THREE.Group();
    bGroup.position.set(bx, 0.95, 0.05);

    // 6 Glass Tubes
    for (let t = 0; t < 6; t++) {
      const angle = (t / 6) * Math.PI * 2;
      const tx = Math.cos(angle) * 0.12;
      const tz = Math.sin(angle) * 0.12;
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.32, 16), glassMat);
      tube.position.set(tx, 0, tz);
      bGroup.add(tube);
    }
    // Bottom Mesh Plate
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.015, 12), steelMat);
    plate.position.y = -0.16;
    bGroup.add(plate);

    group.add(bGroup);
    interactiveMeshes.push({ mesh: bGroup, nameEn: `Basket Assembly 0${i + 1}`, nameAr: `سلة التفكك 0${i + 1}`, componentId: 'disint_basket_rack' });
  });

  return { group, ledMaterials, interactiveMeshes, liquidMaterials };
}

// 6. TABLET FRIABILITY TESTER
export function buildRealisticFriability(accentColor: string = '#0ea5e9'): PhysicalTesting3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const rotatingShafts: THREE.Object3D[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3, metalness: 0.1 });
  const drumMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.92, transparent: true, roughness: 0.04, opacity: 0.9 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.9 });

  // Base Housing
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.65, 1.1), bodyMat);
  body.position.y = 0.325;
  group.add(body);

  // Dual Rotating Roche Drums on Front Face
  [-0.42, 0.42].forEach((dx, i) => {
    const drumGroup = new THREE.Group();
    drumGroup.position.set(dx, 0.65, 0.58);

    // Circular Drum Outer Cylinder
    const drumCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.12, 12), drumMat);
    drumCyl.rotateX(Math.PI / 2);
    drumGroup.add(drumCyl);

    // Internal Curved Scoop / Baffle
    const scoopGeom = new THREE.BoxGeometry(0.24, 0.08, 0.02);
    scoopGeom.rotateZ(Math.PI / 4);
    const scoop = new THREE.Mesh(scoopGeom, drumMat);
    drumGroup.add(scoop);

    // Center Hub
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 12), steelMat);
    hub.rotateX(Math.PI / 2);
    drumGroup.add(hub);

    group.add(drumGroup);
    rotatingShafts.push(drumGroup);
    interactiveMeshes.push({ mesh: drumGroup, nameEn: `Roche Drum 0${i + 1}`, nameAr: `أسطوانة روش 0${i + 1}`, componentId: 'friab_roche_drum' });
  });

  return { group, ledMaterials, interactiveMeshes, liquidMaterials, rotatingShafts };
}

// 7. DIGITAL DENSITY METER & REFRACTOMETER
export function buildRealisticDensityRefractometer(accentColor: string = '#0ea5e9'): PhysicalTesting3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const labWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2, metalness: 0.1 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.3 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transmission: 0.9, transparent: true, roughness: 0.05 });
  const prismMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.1, metalness: 0.8 });

  // Main Compact Console Housing
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.75, 1.2), labWhiteMat);
  body.position.y = 0.375;
  group.add(body);

  // U-Tube Observation Chamber Window (Left)
  const windowGeom = new THREE.BoxGeometry(0.45, 0.35, 0.05);
  const windowMesh = new THREE.Mesh(windowGeom, glassMat);
  windowMesh.position.set(-0.45, 0.55, 0.61);
  group.add(windowMesh);
  interactiveMeshes.push({ mesh: windowMesh, nameEn: 'Oscillating U-Tube Cell', nameAr: 'خلية الأنبوب التذبذبي U', componentId: 'dens_u_tube' });

  // Sapphire Refractometer Well (Top Center)
  const wellGeom = new THREE.CylinderGeometry(0.14, 0.14, 0.08, 12);
  const wellMesh = new THREE.Mesh(wellGeom, prismMat);
  wellMesh.position.set(0, 0.76, 0.15);
  group.add(wellMesh);
  interactiveMeshes.push({ mesh: wellMesh, nameEn: 'Sapphire Prism Well', nameAr: 'حجرة منشور الياقوت للانكسار', componentId: 'dens_refract_prism' });

  // 7-inch Color Display
  const dispGeom = new THREE.PlaneGeometry(0.55, 0.38);
  const disp = new THREE.Mesh(dispGeom, new THREE.MeshBasicMaterial({ color: 0x0f172a }));
  disp.position.set(0.42, 0.55, 0.61);
  group.add(disp);

  return { group, ledMaterials, interactiveMeshes, liquidMaterials };
}

// 8. AUTOMATIC MELTING POINT APPARATUS
export function buildRealisticMeltingPoint(accentColor: string = '#0ea5e9'): PhysicalTesting3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3, metalness: 0.1 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.4 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.95, transparent: true, roughness: 0.05 });

  // Chassis
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.65, 1.1), bodyMat);
  body.position.y = 0.325;
  group.add(body);

  // Capillary Furnace Block Slot (Top)
  const furnaceSlot = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.25, 0.2), darkMat);
  furnaceSlot.position.set(0, 0.65, -0.15);
  group.add(furnaceSlot);
  interactiveMeshes.push({ mesh: furnaceSlot, nameEn: 'Furnace Block', nameAr: 'كتلة التسخين الحراري', componentId: 'melt_heating_block' });

  // 3 Glass Capillary Tubes
  [-0.04, 0, 0.04].forEach((cx) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.22, 16), glassMat);
    cap.position.set(cx, 0.78, -0.15);
    group.add(cap);
  });

  // Video Inspection Magnification Window (Front)
  const lensWindow = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 12), glassMat);
  lensWindow.rotateX(Math.PI / 2);
  lensWindow.position.set(0, 0.52, 0.56);
  group.add(lensWindow);
  interactiveMeshes.push({ mesh: lensWindow, nameEn: 'CMOS Optical Camera', nameAr: 'كاميرا المراقبة البصرية CMOS', componentId: 'melt_video_engine' });

  return { group, ledMaterials, interactiveMeshes, liquidMaterials };
}
