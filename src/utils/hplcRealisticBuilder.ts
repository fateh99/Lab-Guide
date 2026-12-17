// High-Fidelity Photorealistic Generic Modular HPLC 3D Model Assembly
import * as THREE from 'three';
import { createBrushedMetalCanvas, createScreenCanvas, createAutosamplerScreenCanvas } from '../utils/labTextures';

export interface Hplc3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string }[];
  liquidMaterials: THREE.MeshPhysicalMaterial[];
}

export function buildRealisticHplc(accentColor: string): Hplc3DAssembly {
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

  const mainScreenCanvas = createScreenCanvas('HPLC SYSTEM CONTROLLER', 'PDA DETECTOR (254 nm)', 'ONLINE');
  const mainScreenTex = new THREE.CanvasTexture(mainScreenCanvas);

  const autosamplerScreenCanvas = createAutosamplerScreenCanvas();
  const autosamplerScreenTex = new THREE.CanvasTexture(autosamplerScreenCanvas);

  // ==========================================
  // 2. MATERIALS PALETTE (LAB SPEC GRADE)
  // ==========================================
  // Premium lab appliance white powder-coated casing with subtle micro-roughness
  const casingWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xfbfcfe,
    roughness: 0.22,
    metalness: 0.08,
  });

  // Dark slate chamfered frame & recessed grooves
  const frameDarkMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.35,
    metalness: 0.25,
  });

  // Brushed 316L Stainless Steel (for pump heads, valve blocks, column body, fittings)
  const stainlessSteelMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    map: brushedTex,
    roughness: 0.28,
    metalness: 0.9,
  });

  // Polished chrome fittings & Swagelok nuts
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.1,
    metalness: 0.98,
  });

  // Optical borosilicate glass (High clarity physical glass with transmission)
  const borosilicateGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xecfeff,
    transparent: true,
    opacity: 0.4,
    transmission: 0.9,
    roughness: 0.05,
    ior: 1.5,
    thickness: 0.8,
  });

  // Amber actinic glass (for light-sensitive solvent bottle)
  const amberGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xd97706,
    transparent: true,
    opacity: 0.7,
    transmission: 0.65,
    roughness: 0.08,
    ior: 1.52,
    thickness: 1.0,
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

  const amberLiquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xb45309,
    transparent: true,
    opacity: 0.6,
    roughness: 0.04,
    ior: 1.35,
  });
  liquidMaterials.push(amberLiquidMat);

  // Semitransparent PEEK / PTFE tubing
  const ptfeTubingMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.3,
    metalness: 0.05,
    transparent: true,
    opacity: 0.85,
  });

  // PEEK high pressure tubing (classic yellowish beige PEEK)
  const peekTubingMat = new THREE.MeshStandardMaterial({
    color: 0xd4a373,
    roughness: 0.4,
    metalness: 0.1,
  });

  // Bottle screw caps (chemical resistant polypropylene)
  const blueCapMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.35,
    metalness: 0.15,
  });
  const redCapMat = new THREE.MeshStandardMaterial({
    color: 0xd946ef,
    roughness: 0.35,
    metalness: 0.15,
  });

  // Dynamic status LED materials
  const statusLedMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentColor),
    emissive: new THREE.Color(accentColor),
    emissiveIntensity: 1.8,
    roughness: 0.1,
  });
  ledMaterials.push(statusLedMat);

  const readyGreenLedMat = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    emissive: 0x22c55e,
    emissiveIntensity: 2.0,
    roughness: 0.1,
  });
  ledMaterials.push(readyGreenLedMat);

  // Digital Screen active material
  const digitalScreenMat = new THREE.MeshStandardMaterial({
    map: mainScreenTex,
    roughness: 0.15,
    metalness: 0.1,
    emissive: 0xffffff,
    emissiveMap: mainScreenTex,
    emissiveIntensity: 0.35,
  });

  const autosamplerScreenMat = new THREE.MeshStandardMaterial({
    map: autosamplerScreenTex,
    roughness: 0.15,
    metalness: 0.1,
    emissive: 0xffffff,
    emissiveMap: autosamplerScreenTex,
    emissiveIntensity: 0.35,
  });

  // ==========================================
  // 3. BASE PLINTH & VIBRATION-ISOLATED FEET
  // ==========================================
  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.14, 2.1), frameDarkMat);
  basePlinth.position.y = -1.58;
  basePlinth.castShadow = true;
  basePlinth.receiveShadow = true;
  rootGroup.add(basePlinth);

  // 4 Rubber isolation feet
  const footPositions = [
    [-0.95, -1.68, 0.85],
    [0.95, -1.68, 0.85],
    [-0.95, -1.68, -0.85],
    [0.95, -1.68, -0.85],
  ];
  footPositions.forEach(([x, y, z]) => {
    const foot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.11, 0.08, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 })
    );
    foot.position.set(x, y, z);
    foot.castShadow = true;
    rootGroup.add(foot);
  });

  // ==========================================
  // HELPER: CREATE MODULAR COMPARTMENT SHELL
  // ==========================================
  function createModuleBox(
    yPos: number,
    height: number,
    nameEn: string,
    nameAr: string,
    accentStripe: boolean = true
  ): THREE.Group {
    const moduleGroup = new THREE.Group();
    moduleGroup.position.y = yPos;

    // Main Module Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.3, height - 0.03, 2.02), casingWhiteMat);
    body.castShadow = true;
    body.receiveShadow = true;
    moduleGroup.add(body);

    // Dark inset bezel frame around door
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.14, height - 0.08, 0.04), frameDarkMat);
    bezel.position.set(0, 0, 1.02);
    moduleGroup.add(bezel);

    // Front Module Door / Panel with subtle chamfer
    const door = new THREE.Mesh(new THREE.BoxGeometry(2.08, height - 0.12, 0.06), casingWhiteMat);
    door.position.set(0, 0, 1.05);
    door.castShadow = true;
    moduleGroup.add(door);

    // Subtle horizontal parting line at top
    const partingLine = new THREE.Mesh(
      new THREE.BoxGeometry(2.32, 0.015, 2.04),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.5 })
    );
    partingLine.position.set(0, (height - 0.03) / 2, 0);
    moduleGroup.add(partingLine);

    // Recessed ergonomics door handle
    const handleRecess = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.03), frameDarkMat);
    handleRecess.position.set(0.85, 0, 1.08);
    moduleGroup.add(handleRecess);

    // Power / Ready Indicator LED
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 10), readyGreenLedMat);
    led.position.set(-0.95, (height - 0.12) / 2 - 0.06, 1.08);
    moduleGroup.add(led);

    // Accent LED light guide if desired
    if (accentStripe) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.018, 0.02), statusLedMat);
      stripe.position.set(0, -(height - 0.12) / 2 + 0.04, 1.08);
      moduleGroup.add(stripe);
    }

    interactiveMeshes.push({ mesh: moduleGroup, nameEn, nameAr });
    rootGroup.add(moduleGroup);
    return moduleGroup;
  }

  // ==========================================
  // MODULE 1: DETECTOR COMPARTMENT (BOTTOM: Y = -1.18)
  // ==========================================
  const detectorModule = createModuleBox(
    -1.18,
    0.62,
    'Detector (PDA / UV-Vis)',
    'الكاشف الضوئي (PDA / UV-Vis)',
    true
  );

  // Digital Chromatogram & Absorbance OLED Screen
  const detectorScreen = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.34, 0.02), digitalScreenMat);
  detectorScreen.position.set(0.42, 0.02, 1.085);
  detectorModule.add(detectorScreen);

  // Optical Flow Cell Inspection Window
  const opticalWindowFrame = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.38, 0.03), frameDarkMat);
  opticalWindowFrame.position.set(-0.45, 0, 1.07);
  detectorModule.add(opticalWindowFrame);

  const opticalWindowGlass = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.32, 0.02), borosilicateGlassMat);
  opticalWindowGlass.position.set(-0.45, 0, 1.09);
  detectorModule.add(opticalWindowGlass);

  // Detailed Flow Cell visible behind glass
  const flowCellBlock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.08), stainlessSteelMat);
  flowCellBlock.position.set(-0.45, 0, 1.03);
  detectorModule.add(flowCellBlock);

  // Fiber optic lens ferrule & screws on flow cell
  const lensIn = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.06, 12), chromeMat);
  lensIn.rotation.z = Math.PI / 2;
  lensIn.position.set(-0.58, 0.04, 1.04);
  detectorModule.add(lensIn);

  const lensOut = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.06, 12), chromeMat);
  lensOut.rotation.z = Math.PI / 2;
  lensOut.position.set(-0.32, 0.04, 1.04);
  detectorModule.add(lensOut);

  // Stainless steel capillary inlet & outlet to flow cell
  const flowCapIn = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 8), stainlessSteelMat);
  flowCapIn.position.set(-0.45, 0.16, 1.04);
  detectorModule.add(flowCapIn);

  // ==========================================
  // MODULE 2: COLUMN OVEN COMPARTMENT (Y = -0.52)
  // ==========================================
  const columnOvenModule = createModuleBox(
    -0.52,
    0.66,
    'Thermostatted Column Oven',
    'فرن الأعمدة التحليلية المضبوط حرارياً',
    false
  );

  // High-visibility heated chamber glass inspection door
  const ovenGlassDoor = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.44, 0.03), borosilicateGlassMat);
  ovenGlassDoor.position.set(-0.25, 0, 1.09);
  columnOvenModule.add(ovenGlassDoor);

  const ovenChamberBacking = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.42, 0.02), frameDarkMat);
  ovenChamberBacking.position.set(-0.25, 0, 1.02);
  columnOvenModule.add(ovenChamberBacking);

  // Dual Analytical Columns inside oven chamber!
  // Main Column: C18 150 x 4.6 mm stainless steel tube
  const mainColumn = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.36, 12), stainlessSteelMat);
  mainColumn.position.set(-0.4, 0, 1.05);
  mainColumn.castShadow = true;
  columnOvenModule.add(mainColumn);

  // Main Column End-fittings (hex nuts)
  const colEndTop = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 6), chromeMat);
  colEndTop.position.set(-0.4, 0.18, 1.05);
  columnOvenModule.add(colEndTop);

  const colEndBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 6), chromeMat);
  colEndBottom.position.set(-0.4, -0.18, 1.05);
  columnOvenModule.add(colEndBottom);

  // Guard Column attached above main column
  const guardColumn = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.07, 16), stainlessSteelMat);
  guardColumn.position.set(-0.4, 0.24, 1.05);
  columnOvenModule.add(guardColumn);

  // Secondary / Backup Column mounted beside it
  const secColumn = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.3, 12), stainlessSteelMat);
  secColumn.position.set(-0.15, 0, 1.05);
  columnOvenModule.add(secColumn);

  // Column Mounting Brackets (chemical rubber clips)
  const clip1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.025, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 })
  );
  clip1.position.set(-0.4, 0.08, 1.04);
  columnOvenModule.add(clip1);

  const clip2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.025, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 })
  );
  clip2.position.set(-0.4, -0.08, 1.04);
  columnOvenModule.add(clip2);

  // Column Oven Temperature & Heating Control Display
  const ovenDisplay = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.26, 0.02),
    new THREE.MeshStandardMaterial({
      color: 0x091c2b,
      roughness: 0.2,
      emissive: 0x0284c7,
      emissiveIntensity: 0.2,
    })
  );
  ovenDisplay.position.set(0.65, 0.04, 1.085);
  columnOvenModule.add(ovenDisplay);

  // ==========================================
  // MODULE 3: AUTOSAMPLER & INJECTOR (Y = 0.16)
  // ==========================================
  const autosamplerModule = createModuleBox(
    0.16,
    0.66,
    'Autosampler & Sample Injector',
    'الحاقن الآلي وعينات التحليل',
    true
  );

  // Autosampler Sample Carousel & Status Touchscreen
  const samplerScreen = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.36, 0.02), autosamplerScreenMat);
  samplerScreen.position.set(0.45, 0.04, 1.085);
  autosamplerModule.add(samplerScreen);

  // Sample Tray Viewing Window
  const trayWindow = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.44, 0.03), borosilicateGlassMat);
  trayWindow.position.set(-0.35, 0, 1.09);
  autosamplerModule.add(trayWindow);

  // Sample Carousel / Rack Platform inside
  const vialPlatform = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.05, 12), frameDarkMat);
  vialPlatform.rotation.x = 0.35; // slightly tilted for visual presentation
  vialPlatform.position.set(-0.35, -0.05, 1.02);
  autosamplerModule.add(vialPlatform);

  // 12 Miniature Sample Vials arranged in two concentric circular rings
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const vx = -0.35 + Math.cos(angle) * 0.25;
    const vz = 1.02 + Math.sin(angle) * 0.15;
    const vialMat = i % 3 === 0 ? amberGlassMat : borosilicateGlassMat;
    const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.09, 12), vialMat);
    vial.position.set(vx, 0.02, vz);
    autosamplerModule.add(vial);

    // Septum Cap (blue/red)
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 12), i % 2 === 0 ? blueCapMat : redCapMat);
    cap.position.set(vx, 0.07, vz);
    autosamplerModule.add(cap);
  }

  // Precision Robotic Injection Needle Arm
  const needleArm = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.16, 12), stainlessSteelMat);
  needleArm.position.set(-0.35, 0.14, 1.04);
  autosamplerModule.add(needleArm);

  // 6-Port High Pressure Injection Valve (Stator & Rotor Block)
  const injValve = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 12), stainlessSteelMat);
  injValve.rotation.x = Math.PI / 2;
  injValve.position.set(-0.75, 0.02, 1.08);
  autosamplerModule.add(injValve);

  // Sample Loop Tubing coil (20 µL calibrated loop)
  const loopTorus = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 8, 16), stainlessSteelMat);
  loopTorus.position.set(-0.75, 0.02, 1.12);
  autosamplerModule.add(loopTorus);

  // ==========================================
  // MODULE 4: HIGH-PRESSURE QUATERNARY PUMP & DEGASSER (Y = 0.84)
  // ==========================================
  const pumpModule = createModuleBox(
    0.84,
    0.66,
    'High-Pressure Quaternary Pump',
    'المضخة الرباعية ذات الضغط العالي ومزيل الغازات',
    true
  );

  // Dual Stainless Steel Pump Heads (Dual Piston in series/parallel)
  const pumpHead1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.38, 0.15), stainlessSteelMat);
  pumpHead1.position.set(-0.48, 0.02, 1.09);
  pumpHead1.castShadow = true;
  pumpModule.add(pumpHead1);

  const pumpHead2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.38, 0.15), stainlessSteelMat);
  pumpHead2.position.set(-0.08, 0.02, 1.09);
  pumpHead2.castShadow = true;
  pumpModule.add(pumpHead2);

  // Pump Head Retaining Hex Bolts (4 bolts per head)
  const boltOffsets = [
    [-0.1, -0.13],
    [0.1, -0.13],
    [-0.1, 0.13],
    [0.1, 0.13],
  ];
  [-0.48, -0.08].forEach((headCenterX) => {
    boltOffsets.forEach(([bx, by]) => {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.02, 6), chromeMat);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(headCenterX + bx, 0.02 + by, 1.17);
      pumpModule.add(bolt);
    });
  });

  // Inlet & Outlet Check Valves on pump heads
  [-0.48, -0.08].forEach((hx) => {
    // Outlet check valve (top)
    const outCheck = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.14, 16), chromeMat);
    outCheck.position.set(hx, 0.26, 1.09);
    pumpModule.add(outCheck);

    // Inlet check valve (bottom)
    const inCheck = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.14, 16), chromeMat);
    inCheck.position.set(hx, -0.22, 1.09);
    pumpModule.add(inCheck);
  });

  // Manual / Automated Purge Valve Knob
  const purgeKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.08, 12), frameDarkMat);
  purgeKnob.rotation.x = Math.PI / 2;
  purgeKnob.position.set(0.32, -0.05, 1.09);
  pumpModule.add(purgeKnob);

  // Pressure Transducer / Flow Indicator Panel
  const pumpMetricsPanel = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.28, 0.02),
    new THREE.MeshStandardMaterial({
      color: 0x081b2a,
      roughness: 0.2,
      emissive: 0x22c55e,
      emissiveIntensity: 0.15,
    })
  );
  pumpMetricsPanel.position.set(0.68, 0.08, 1.085);
  pumpModule.add(pumpMetricsPanel);

  // Pressure Sensor Gauge Dial
  const gaugeRing = new THREE.Mesh(new THREE.RingGeometry(0.04, 0.055, 14), chromeMat);
  gaugeRing.position.set(0.68, 0.08, 1.096);
  pumpModule.add(gaugeRing);

  // Dynamic Mixing Chamber Block (High pressure dynamic mixer)
  const mixerCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.18, 12), stainlessSteelMat);
  mixerCyl.position.set(0.32, 0.16, 1.08);
  pumpModule.add(mixerCyl);

  // ==========================================
  // MODULE 5: SOLVENT TRAY & 4 RESERVOIR BOTTLES (Y = 1.28)
  // ==========================================
  const trayGroup = new THREE.Group();
  trayGroup.position.y = 1.28;
  rootGroup.add(trayGroup);

  // Spill Protection Base Tray
  const trayBase = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.08, 1.95), frameDarkMat);
  trayBase.castShadow = true;
  trayBase.receiveShadow = true;
  trayGroup.add(trayBase);

  // Chemical resistant acrylic protective splash wall
  const splashShield = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.26, 1.93), borosilicateGlassMat);
  splashShield.position.y = 0.14;
  trayGroup.add(splashShield);

  // 4 Realistic Solvent Reservoir Bottles (GL-45 Laboratory Duran style)
  const bottleConfigs = [
    { x: -0.72, z: -0.22, name: 'A: Aqueous Buffer (H₂O)', isAmber: false, level: 0.82 },
    { x: -0.24, z: -0.22, name: 'B: Organic (Acetonitrile)', isAmber: false, level: 0.9 },
    { x: 0.24, z: -0.22, name: 'C: Methanol (MeOH)', isAmber: false, level: 0.65 },
    { x: 0.72, z: -0.22, name: 'D: Light-Sensitive Matrix / THF', isAmber: true, level: 0.75 },
  ];

  bottleConfigs.forEach((b) => {
    const bottleGroup = new THREE.Group();
    bottleGroup.position.set(b.x, 0.04, b.z);

    const glassMat = b.isAmber ? amberGlassMat : borosilicateGlassMat;
    const liquidMat = b.isAmber ? amberLiquidMat : solventLiquidMat;

    // Bottle Glass Body (Cylinder with rounded shoulder)
    const bottleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.44, 12), glassMat);
    bottleBody.position.y = 0.22;
    bottleBody.castShadow = true;
    bottleGroup.add(bottleBody);

    // Liquid column inside bottle
    const liquidHeight = 0.38 * b.level;
    const liquidMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.178, 0.178, liquidHeight, 12),
      liquidMat
    );
    liquidMesh.position.y = 0.02 + liquidHeight / 2;
    bottleGroup.add(liquidMesh);

    // Bottle Neck
    const bottleNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.08, 12), glassMat);
    bottleNeck.position.y = 0.48;
    bottleGroup.add(bottleNeck);

    // GL45 3-Port Solvent Delivery Cap
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.07, 12), b.isAmber ? redCapMat : blueCapMat);
    cap.position.y = 0.54;
    bottleGroup.add(cap);

    // Air inlet filter on cap
    const airFilter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.06, 12),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 })
    );
    airFilter.position.set(0.04, 0.6, 0.02);
    bottleGroup.add(airFilter);

    // Stainless steel suction sinker / solvent inlet filter inside bottle
    const sinker = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 16), stainlessSteelMat);
    sinker.position.set(0, 0.04, 0);
    bottleGroup.add(sinker);

    // Internal suction tube inside bottle
    const internalTube = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.52, 8), ptfeTubingMat);
    internalTube.position.set(0, 0.28, 0);
    bottleGroup.add(internalTube);

    // External Tubing arching from bottle down into degasser inlet
    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(b.x, 1.86, b.z),
      new THREE.Vector3(b.x * 0.8, 2.0, b.z + 0.3),
      new THREE.Vector3(0.6, 1.5, 0.6),
      new THREE.Vector3(0.65, 1.2, 0.8)
    );
    const tubeGeo = new THREE.TubeGeometry(curve, 12, 0.011, 6, false);
    const externalTube = new THREE.Mesh(tubeGeo, ptfeTubingMat);
    trayGroup.add(externalTube);

    trayGroup.add(bottleGroup);
  });

  interactiveMeshes.push({
    mesh: trayGroup,
    nameEn: 'Mobile Phase Reservoirs & Solvent Tray',
    nameAr: 'خزانات الطور المتحرك ورف المذيبات',
  });

  // ==========================================
  // 6. EXTERNAL SOLVENT CAPILLARY INTERCONNECTIONS
  // ==========================================
  // High pressure PEEK capillary line connecting Pump -> Injector
  const pumpToInjCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(0.32, 0.8, 1.12),
    new THREE.Vector3(0.6, 0.5, 1.18),
    new THREE.Vector3(0.2, 0.3, 1.18),
    new THREE.Vector3(-0.75, 0.18, 1.12)
  );
  const pumpToInj = new THREE.Mesh(new THREE.TubeGeometry(pumpToInjCurve, 12, 0.009, 6, false), peekTubingMat);
  rootGroup.add(pumpToInj);

  // Injector -> Column capillary line
  const injToColCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(-0.75, 0.14, 1.12),
    new THREE.Vector3(-0.8, -0.1, 1.16),
    new THREE.Vector3(-0.55, -0.22, 1.12),
    new THREE.Vector3(-0.4, -0.28, 1.08)
  );
  const injToCol = new THREE.Mesh(new THREE.TubeGeometry(injToColCurve, 12, 0.008, 6, false), stainlessSteelMat);
  rootGroup.add(injToCol);

  // Column -> Detector optical cell capillary line
  const colToDetCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(-0.4, -0.7, 1.08),
    new THREE.Vector3(-0.45, -0.9, 1.12),
    new THREE.Vector3(-0.45, -1.02, 1.1),
    new THREE.Vector3(-0.45, -1.14, 1.06)
  );
  const colToDet = new THREE.Mesh(new THREE.TubeGeometry(colToDetCurve, 12, 0.007, 6, false), peekTubingMat);
  rootGroup.add(colToDet);

  // Detector Outlet -> Waste container drainage line
  const detToWasteCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(-0.32, -1.14, 1.06),
    new THREE.Vector3(-0.1, -1.3, 1.12),
    new THREE.Vector3(0.5, -1.45, 1.1),
    new THREE.Vector3(0.9, -1.6, 1.0)
  );
  const detToWaste = new THREE.Mesh(new THREE.TubeGeometry(detToWasteCurve, 12, 0.012, 6, false), ptfeTubingMat);
  rootGroup.add(detToWaste);

  return {
    group: rootGroup,
    ledMaterials,
    interactiveMeshes,
    liquidMaterials,
  };
}
