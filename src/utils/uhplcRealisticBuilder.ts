// High-Fidelity Photorealistic 1500-Bar UHPLC 3D Model Assembly
import * as THREE from 'three';
import { createBrushedMetalCanvas, createScreenCanvas, createAutosamplerScreenCanvas } from '../utils/labTextures';

export interface Uhplc3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string }[];
  liquidMaterials: THREE.MeshPhysicalMaterial[];
  pressureMaterial?: THREE.MeshStandardMaterial;
  heatingCoilMaterial?: THREE.MeshStandardMaterial;
}

export function buildRealisticUhplc(accentColor: string): Uhplc3DAssembly {
  const rootGroup = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string }[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];

  // ==========================================
  // 1. PROCEDURAL TEXTURES
  // ==========================================
  const brushedCanvas = createBrushedMetalCanvas();
  const brushedTex = new THREE.CanvasTexture(brushedCanvas);
  brushedTex.wrapS = THREE.RepeatWrapping;
  brushedTex.wrapT = THREE.RepeatWrapping;
  brushedTex.repeat.set(2, 2);

  // Digital OLED display showing 1250 bar pressure and UHPLC metrics
  const mainScreenCanvas = createScreenCanvas('UHPLC 1500-BAR CONTROLLER', 'P: 1245 BAR | FLOW: 0.350 mL/min', 'HIGH PRESSURE RUN');
  const mainScreenTex = new THREE.CanvasTexture(mainScreenCanvas);

  const autosamplerScreenCanvas = createAutosamplerScreenCanvas();
  const autosamplerScreenTex = new THREE.CanvasTexture(autosamplerScreenCanvas);

  // ==========================================
  // 2. MATERIALS PALETTE (FLAGSHIP UHPLC GRADE)
  // ==========================================
  // Deep obsidian graphite / anthracite casing (distinguishes modern UHPLC from standard HPLC)
  const casingDarkMat = new THREE.MeshStandardMaterial({
    color: 0x181e29,
    roughness: 0.28,
    metalness: 0.35,
  });

  // Pure titanium silver brushed panels
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0xd0d8e2,
    map: brushedTex,
    roughness: 0.25,
    metalness: 0.88,
  });

  // Polished aerospace chrome & gold Swagelok Viper fittings
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.08,
    metalness: 0.98,
  });

  const goldFittingMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.15,
    metalness: 0.9,
  });

  // High-Pressure Sapphire Plungers & Glass
  const opticalGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.35,
    transmission: 0.92,
    roughness: 0.03,
    ior: 1.52,
    thickness: 0.9,
  });

  // Column Oven active pre-heating coil material (glows warm orange)
  const heatingCoilMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 0.9,
    roughness: 0.3,
    metalness: 0.5,
  });

  // Light-Pipe Waveguide flow cell glow (cyan)
  const lightPipeMat = new THREE.MeshStandardMaterial({
    color: 0x06b6d4,
    emissive: 0x0891b2,
    emissiveIntensity: 1.4,
    roughness: 0.1,
  });

  // Solvent Liquid inside bottles (mobile phase water/acetonitrile)
  const solventLiquidMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.45,
    roughness: 0.02,
    ior: 1.33,
  });
  liquidMaterials.push(solventLiquidMat);

  const amberGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xd97706,
    transparent: true,
    opacity: 0.68,
    transmission: 0.7,
    roughness: 0.08,
    ior: 1.52,
    thickness: 1.0,
  });

  // LED Status Material (Cyan / Neon Blue for UHPLC)
  const ledCyanMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 1.8,
    roughness: 0.1,
  });
  ledMaterials.push(ledCyanMat);

  const ledAmberMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 1.2,
    roughness: 0.1,
  });
  ledMaterials.push(ledAmberMat);

  // Digital Screen Material
  const screenMat = new THREE.MeshBasicMaterial({ map: mainScreenTex });
  const asScreenMat = new THREE.MeshBasicMaterial({ map: autosamplerScreenTex });

  // High-Pressure Warning Badge material
  const warningBadgeMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    emissive: 0x991b1b,
    emissiveIntensity: 0.6,
    roughness: 0.2,
  });

  // ==========================================
  // 3. MAIN SYSTEM STACK ARCHITECTURE
  // ==========================================
  const stackGroup = new THREE.Group();
  rootGroup.add(stackGroup);

  const moduleWidth = 2.4;
  const moduleDepth = 1.9;
  const moduleHeight = 0.72;
  const gapY = 0.04;

  // Helper: Create single chassis module
  const createModuleChassis = (yPos: number, labelEn: string, labelAr: string, showTitaniumDoor = true) => {
    const mod = new THREE.Group();
    mod.position.y = yPos;

    // Outer dark chassis body
    const bodyGeo = new THREE.BoxGeometry(moduleWidth, moduleHeight, moduleDepth);
    const bodyMesh = new THREE.Mesh(bodyGeo, casingDarkMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    mod.add(bodyMesh);

    // Front recessed bevel
    const bevelGeo = new THREE.BoxGeometry(moduleWidth - 0.08, moduleHeight - 0.08, 0.08);
    const bevelMesh = new THREE.Mesh(bevelGeo, titaniumMat);
    bevelMesh.position.z = moduleDepth / 2 + 0.02;
    mod.add(bevelMesh);

    if (showTitaniumDoor) {
      // Sleek front metallic door panel
      const doorGeo = new THREE.BoxGeometry(moduleWidth - 0.2, moduleHeight - 0.16, 0.04);
      const doorMesh = new THREE.Mesh(doorGeo, titaniumMat);
      doorMesh.position.set(0, 0, moduleDepth / 2 + 0.06);
      mod.add(doorMesh);

      // Handle slit
      const handleGeo = new THREE.BoxGeometry(0.35, 0.03, 0.02);
      const handleMesh = new THREE.Mesh(handleGeo, chromeMat);
      handleMesh.position.set(moduleWidth / 2 - 0.35, 0, moduleDepth / 2 + 0.08);
      mod.add(handleMesh);
    }

    // Horizontal status light pipe (LED bar across top edge)
    const ledBarGeo = new THREE.BoxGeometry(moduleWidth - 0.4, 0.02, 0.02);
    const ledBarMesh = new THREE.Mesh(ledBarGeo, ledCyanMat);
    ledBarMesh.position.set(0, moduleHeight / 2 - 0.05, moduleDepth / 2 + 0.08);
    mod.add(ledBarMesh);

    interactiveMeshes.push({ mesh: mod, nameEn: labelEn, nameAr: labelAr });
    return mod;
  };

  // ----------------------------------------------------
  // MODULE 1 (BOTTOM): 1500-BAR DUAL BINARY HIGH-PRESSURE PUMP
  // ----------------------------------------------------
  const yPump = -1.1;
  const pumpModule = createModuleChassis(yPump, '1500-Bar Binary High-Pressure Pump', 'مضخة الضغط الفائق الثنائية (1500 بار)', false);
  stackGroup.add(pumpModule);

  // Digital pressure readout screen on Pump Module
  const pumpScreenGeo = new THREE.PlaneGeometry(0.85, 0.42);
  const pumpScreenMesh = new THREE.Mesh(pumpScreenGeo, screenMat);
  pumpScreenMesh.position.set(-0.55, 0, moduleDepth / 2 + 0.07);
  pumpModule.add(pumpScreenMesh);

  // High-Pressure Dual Titanium Pump Head Assembly
  const pumpHeadGroup = new THREE.Group();
  pumpHeadGroup.position.set(0.48, -0.02, moduleDepth / 2 + 0.08);

  // 2 Dual Reciprocating High-Pressure Heads (Pump A and Pump B)
  for (let i = 0; i < 2; i++) {
    const headX = (i - 0.5) * 0.48;
    // Heavy reinforced titanium block
    const headBlockGeo = new THREE.BoxGeometry(0.38, 0.44, 0.22);
    const headBlock = new THREE.Mesh(headBlockGeo, titaniumMat);
    headBlock.position.set(headX, 0, 0);
    pumpHeadGroup.add(headBlock);

    // Sapphire/ceramic plunger cylinder covers
    const cylinderGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.16, 16);
    const cyl1 = new THREE.Mesh(cylinderGeo, chromeMat);
    cyl1.rotation.x = Math.PI / 2;
    cyl1.position.set(headX - 0.09, 0.08, 0.14);
    pumpHeadGroup.add(cyl1);

    const cyl2 = new THREE.Mesh(cylinderGeo, chromeMat);
    cyl2.rotation.x = Math.PI / 2;
    cyl2.position.set(headX + 0.09, 0.08, 0.14);
    pumpHeadGroup.add(cyl2);

    // Swagelok Gold Viper high-pressure inlet/outlet nuts
    const nutGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.08, 6);
    const nutTop = new THREE.Mesh(nutGeo, goldFittingMat);
    nutTop.position.set(headX, 0.24, 0.06);
    pumpHeadGroup.add(nutTop);

    const nutBottom = new THREE.Mesh(nutGeo, goldFittingMat);
    nutBottom.position.set(headX, -0.24, 0.06);
    pumpHeadGroup.add(nutBottom);
  }

  // 1500 BAR High-Pressure Badge on pump face
  const pBadgeGeo = new THREE.BoxGeometry(0.32, 0.08, 0.02);
  const pBadge = new THREE.Mesh(pBadgeGeo, warningBadgeMat);
  pBadge.position.set(0.48, -0.26, moduleDepth / 2 + 0.09);
  pumpModule.add(pBadge);
  pumpModule.add(pumpHeadGroup);

  // ----------------------------------------------------
  // MODULE 2: FTN HIGH-PRESSURE AUTOSAMPLER (FLOW-THROUGH NEEDLE)
  // ----------------------------------------------------
  const yAutosampler = yPump + moduleHeight + gapY;
  const asModule = createModuleChassis(yAutosampler, 'FTN High-Pressure Autosampler', 'حاقن العينات عالي الضغط FTN', false);
  stackGroup.add(asModule);

  // Autosampler touch screen
  const asScreenGeo = new THREE.PlaneGeometry(0.75, 0.4);
  const asScreen = new THREE.Mesh(asScreenGeo, asScreenMat);
  asScreen.position.set(-0.6, 0.02, moduleDepth / 2 + 0.07);
  asModule.add(asScreen);

  // Transparent viewing window into sample compartment
  const asWindowGeo = new THREE.BoxGeometry(1.0, 0.48, 0.03);
  const asWindow = new THREE.Mesh(asWindowGeo, opticalGlassMat);
  asWindow.position.set(0.42, 0, moduleDepth / 2 + 0.07);
  asModule.add(asWindow);

  // Mini sample vial tray visible inside window
  const trayGroup = new THREE.Group();
  trayGroup.position.set(0.42, -0.15, moduleDepth / 2 - 0.15);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 5; c++) {
      const vialGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.12, 12);
      const vialMat = (r + c) % 2 === 0 ? opticalGlassMat : amberGlassMat;
      const vial = new THREE.Mesh(vialGeo, vialMat);
      vial.position.set((c - 2) * 0.14, 0.06, (r - 0.5) * 0.14);
      trayGroup.add(vial);
    }
  }
  asModule.add(trayGroup);

  // ----------------------------------------------------
  // MODULE 3: THERMOSTATTED COLUMN OVEN WITH ACTIVE PRE-HEATER
  // ----------------------------------------------------
  const yOven = yAutosampler + moduleHeight + gapY;
  const ovenModule = createModuleChassis(yOven, 'Thermostatted Column Oven with Active Pre-Heater', 'حجرة الأعمدة ذات التسخين المسبق النشط', false);
  stackGroup.add(ovenModule);

  // Glass door displaying illuminated 1.7 µm sub-2µm column & pre-heater
  const ovenWindowGeo = new THREE.BoxGeometry(1.95, 0.52, 0.03);
  const ovenWindow = new THREE.Mesh(ovenWindowGeo, opticalGlassMat);
  ovenWindow.position.set(0, 0, moduleDepth / 2 + 0.07);
  ovenModule.add(ovenWindow);

  // Interior Column Bay
  const bayGroup = new THREE.Group();
  bayGroup.position.set(0, 0, moduleDepth / 2 - 0.2);
  ovenModule.add(bayGroup);

  // The 1.7 µm Sub-2-Micron Capillary Column (Slender metallic column)
  const colGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.25, 12);
  const colMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b, // Distinctive ruby / metallic red of ultra-high pressure columns
    metalness: 0.85,
    roughness: 0.2,
  });
  const columnMesh = new THREE.Mesh(colGeo, colMat);
  columnMesh.rotation.z = Math.PI / 2;
  columnMesh.position.set(0.08, -0.04, 0);
  bayGroup.add(columnMesh);

  // End fittings of column (Gold / titanium Swagelok nuts)
  const endFittingGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.1, 12);
  const endLeft = new THREE.Mesh(endFittingGeo, goldFittingMat);
  endLeft.rotation.z = Math.PI / 2;
  endLeft.position.set(-0.62, -0.04, 0);
  bayGroup.add(endLeft);

  const endRight = new THREE.Mesh(endFittingGeo, goldFittingMat);
  endRight.rotation.z = Math.PI / 2;
  endRight.position.set(0.78, -0.04, 0);
  bayGroup.add(endRight);

  // Active Pre-Heater Coil (glowing coil before column inlet)
  const coilCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.85, -0.15, 0),
    new THREE.Vector3(-0.80, -0.05, 0.05),
    new THREE.Vector3(-0.75, -0.12, -0.04),
    new THREE.Vector3(-0.70, -0.02, 0.04),
    new THREE.Vector3(-0.65, -0.04, 0),
  ]);
  const coilGeo = new THREE.TubeGeometry(coilCurve, 12, 0.018, 6, false);
  const coilMesh = new THREE.Mesh(coilGeo, heatingCoilMat);
  bayGroup.add(coilMesh);

  // Peltier Thermal Block backdrop
  const peltierBackdropGeo = new THREE.BoxGeometry(1.8, 0.38, 0.05);
  const peltierBackdrop = new THREE.Mesh(peltierBackdropGeo, titaniumMat);
  peltierBackdrop.position.set(0, 0, -0.1);
  bayGroup.add(peltierBackdrop);

  // ----------------------------------------------------
  // MODULE 4: LIGHT-PIPE DIODE ARRAY DETECTOR (DAD 240 Hz)
  // ----------------------------------------------------
  const yDetector = yOven + moduleHeight + gapY;
  const detectorModule = createModuleChassis(yDetector, 'Light-Pipe DAD Detector (240 Hz)', 'كاشف DAD فائق السرعة ذو أنبوب الضوء', true);
  stackGroup.add(detectorModule);

  // Glowing Light-Pipe Flow Cell Indicator on front
  const lightPipeHousingGeo = new THREE.BoxGeometry(0.48, 0.22, 0.06);
  const lightPipeHousing = new THREE.Mesh(lightPipeHousingGeo, titaniumMat);
  lightPipeHousing.position.set(-0.65, -0.05, moduleDepth / 2 + 0.09);
  detectorModule.add(lightPipeHousing);

  const lightPipeBeamGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.36, 16);
  const lightPipeBeam = new THREE.Mesh(lightPipeBeamGeo, lightPipeMat);
  lightPipeBeam.rotation.z = Math.PI / 2;
  lightPipeBeam.position.set(-0.65, -0.05, moduleDepth / 2 + 0.13);
  detectorModule.add(lightPipeBeam);

  // 240 Hz High-Speed Optical Badge
  const hzBadgeGeo = new THREE.BoxGeometry(0.35, 0.07, 0.02);
  const hzBadge = new THREE.Mesh(hzBadgeGeo, chromeMat);
  hzBadge.position.set(-0.65, 0.12, moduleDepth / 2 + 0.09);
  detectorModule.add(hzBadge);

  // ----------------------------------------------------
  // MODULE 5 (TOP): SOLVENT ORGANIZER & ULTRA-PURE RESERVOIRS
  // ----------------------------------------------------
  const yTray = yDetector + moduleHeight / 2 + 0.12;
  const trayBaseGeo = new THREE.BoxGeometry(moduleWidth + 0.1, 0.2, moduleDepth + 0.1);
  const trayBase = new THREE.Mesh(trayBaseGeo, casingDarkMat);
  trayBase.position.y = yTray;
  stackGroup.add(trayBase);

  // 4 UHPLC/LC-MS Solvent Reservoirs (2 Clear, 2 Amber)
  const bottlePositions = [
    { x: -0.65, z: -0.4, mat: opticalGlassMat, liq: solventLiquidMat },
    { x: 0.65, z: -0.4, mat: opticalGlassMat, liq: solventLiquidMat },
    { x: -0.65, z: 0.4, mat: amberGlassMat, liq: solventLiquidMat },
    { x: 0.65, z: 0.4, mat: opticalGlassMat, liq: solventLiquidMat },
  ];

  bottlePositions.forEach((pos) => {
    const bottleGroup = new THREE.Group();
    bottleGroup.position.set(pos.x, yTray + 0.1, pos.z);

    // Glass jar
    const jarGeo = new THREE.CylinderGeometry(0.24, 0.25, 0.72, 12);
    const jar = new THREE.Mesh(jarGeo, pos.mat);
    jar.position.y = 0.36;
    bottleGroup.add(jar);

    // Liquid inside
    const liqGeo = new THREE.CylinderGeometry(0.22, 0.23, 0.52, 12);
    const liq = new THREE.Mesh(liqGeo, pos.liq);
    liq.position.y = 0.28;
    bottleGroup.add(liq);

    // Cap with solvent inlet line
    const capGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.1, 16);
    const cap = new THREE.Mesh(capGeo, titaniumMat);
    cap.position.y = 0.75;
    bottleGroup.add(cap);

    // PTFE capillary feed tube
    const tubeGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.8, 8);
    const tube = new THREE.Mesh(tubeGeo, chromeMat);
    tube.position.y = 0.75;
    tube.rotation.z = 0.2;
    bottleGroup.add(tube);

    stackGroup.add(bottleGroup);
  });

  // ----------------------------------------------------
  // INTER-MODULE HIGH-PRESSURE VIPER CAPILLARIES
  // ----------------------------------------------------
  const capillaryMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.9,
    roughness: 0.1,
  });

  // Front hydraulic capillary running between Pump, Autosampler, and Column
  const capillaryCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.48, yPump + 0.25, moduleDepth / 2 + 0.12),
    new THREE.Vector3(0.75, yPump + 0.55, moduleDepth / 2 + 0.14),
    new THREE.Vector3(0.48, yAutosampler - 0.1, moduleDepth / 2 + 0.12),
    new THREE.Vector3(0.48, yAutosampler + 0.2, moduleDepth / 2 + 0.12),
    new THREE.Vector3(-0.4, yOven - 0.1, moduleDepth / 2 + 0.14),
    new THREE.Vector3(-0.6, yOven + 0.05, moduleDepth / 2 + 0.12),
  ]);
  const capTubeGeo = new THREE.TubeGeometry(capillaryCurve, 12, 0.014, 6, false);
  const capTubeMesh = new THREE.Mesh(capTubeGeo, capillaryMat);
  stackGroup.add(capTubeMesh);

  return {
    group: rootGroup,
    ledMaterials,
    interactiveMeshes,
    liquidMaterials,
    heatingCoilMaterial: heatingCoilMat,
  };
}
