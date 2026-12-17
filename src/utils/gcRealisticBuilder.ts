// High-Fidelity Photorealistic Generic Modular GC (Gas Chromatography) 3D Model Assembly
import * as THREE from 'three';
import { createBrushedMetalCanvas, createScreenCanvas } from '../utils/labTextures';

export interface Gc3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  ovenGlowMaterial?: THREE.MeshStandardMaterial;
  flameMaterial?: THREE.MeshBasicMaterial;
  fanGroup?: THREE.Group;
}

export function createGcScreenCanvas(temp: string, flow: string, status: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Dark OLED background
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#04111d');
  grad.addColorStop(1, '#081e2e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // High-tech blueprint grid
  ctx.strokeStyle = 'rgba(23, 107, 135, 0.2)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Header Banner
  ctx.fillStyle = 'rgba(23, 107, 135, 0.5)';
  ctx.fillRect(16, 14, 480, 42);
  ctx.fillStyle = '#67e8f9';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText('GC-FID/MS SYSTEM CONTROLLER', 28, 41);

  // Live Status Badge
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.arc(465, 35, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.fillStyle = '#a7f3d0';
  ctx.fillText(status, 395, 39);

  // Main Metrics Display
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px "JetBrains Mono", monospace';
  ctx.fillText(temp, 28, 105);
  ctx.font = '14px sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('OVEN CONVECTION TEMP (RAMP 15°C/min)', 28, 130);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 24px "JetBrains Mono", monospace';
  ctx.fillText(flow, 28, 175);
  ctx.font = '13px sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('CARRIER He: EPC 24.5 psi · SPLIT 1:50', 28, 198);

  // Active FID Flame indicator
  ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
  ctx.fillRect(28, 214, 456, 28);
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillText('🔥 FID FLAME: LIT (300°C) · SIGNAL: 18.2 pA', 40, 233);

  return canvas;
}

export function buildRealisticGc(accentColor: string): Gc3DAssembly {
  const rootGroup = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  // Procedural Textures
  const brushedCanvas = createBrushedMetalCanvas();
  const brushedTex = new THREE.CanvasTexture(brushedCanvas);
  brushedTex.wrapS = THREE.RepeatWrapping;
  brushedTex.wrapT = THREE.RepeatWrapping;
  brushedTex.repeat.set(2, 2);

  const screenCanvas = createGcScreenCanvas('250.0 °C', 'FLOW: 1.20 mL/min', 'READY');
  const screenTex = new THREE.CanvasTexture(screenCanvas);

  // Premium Materials
  const casingWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.24,
    metalness: 0.06,
  });

  const frameDarkMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.35,
    metalness: 0.22,
  });

  const stainlessSteelMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    map: brushedTex,
    roughness: 0.25,
    metalness: 0.88,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.12,
    metalness: 0.95,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.35,
    metalness: 0.85,
  });

  const goldCapillaryMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.28,
    metalness: 0.82,
  });

  const darkGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    transparent: true,
    opacity: 0.72,
    roughness: 0.1,
    metalness: 0.1,
    transmission: 0.65,
    ior: 1.5,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentColor),
    roughness: 0.3,
    metalness: 0.4,
  });

  const ovenGlowMaterial = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xf97316,
    emissiveIntensity: 0.6,
    roughness: 0.4,
  });

  const flameMaterial = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.85,
  });

  // ========================================================
  // 1. MAIN CHASSIS (WIDE LAB BENCHTOP GC CABINET)
  // Dimensions: width 2.8, height 1.8, depth 2.2
  // ========================================================
  const chassisGeo = new THREE.BoxGeometry(2.8, 1.6, 2.0);
  const chassis = new THREE.Mesh(chassisGeo, casingWhiteMat);
  chassis.position.set(0, 0, 0);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  rootGroup.add(chassis);

  // Base platform / bottom bevel
  const basePlinthGeo = new THREE.BoxGeometry(2.86, 0.08, 2.06);
  const basePlinth = new THREE.Mesh(basePlinthGeo, frameDarkMat);
  basePlinth.position.set(0, -0.84, 0);
  rootGroup.add(basePlinth);

  // Rubber feet
  const footGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.06, 16);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  [
    [-1.25, -0.91, 0.85],
    [1.25, -0.91, 0.85],
    [-1.25, -0.91, -0.85],
    [1.25, -0.91, -0.85],
  ].forEach(([x, y, z]) => {
    const foot = new THREE.Mesh(footGeo, footMat);
    foot.position.set(x, y, z);
    rootGroup.add(foot);
  });

  // Accent horizontal divider strip along front
  const stripGeo = new THREE.BoxGeometry(2.82, 0.03, 0.02);
  const strip = new THREE.Mesh(stripGeo, accentMat);
  strip.position.set(0, 0.79, 1.01);
  rootGroup.add(strip);

  // ========================================================
  // 2. CONVECTION COLUMN OVEN (LEFT & CENTER SECTION)
  // Oven Door with thermal handle and circular window showing inner column
  // ========================================================
  const ovenDoorWidth = 1.65;
  const ovenDoorHeight = 1.35;
  const ovenDoorX = -0.45;
  const ovenDoorY = -0.05;

  const ovenDoorGeo = new THREE.BoxGeometry(ovenDoorWidth, ovenDoorHeight, 0.08);
  const ovenDoor = new THREE.Mesh(ovenDoorGeo, frameDarkMat);
  ovenDoor.position.set(ovenDoorX, ovenDoorY, 1.04);
  rootGroup.add(ovenDoor);

  // Heavy-duty thermal latch handle
  const handleGeo = new THREE.BoxGeometry(0.35, 0.04, 0.06);
  const handle = new THREE.Mesh(handleGeo, chromeMat);
  handle.position.set(ovenDoorX + 0.65, ovenDoorY, 1.1);
  rootGroup.add(handle);

  // Oven Cutaway / Circular Viewing Port
  const windowFrameGeo = new THREE.RingGeometry(0.32, 0.36, 14);
  const windowFrame = new THREE.Mesh(windowFrameGeo, chromeMat);
  windowFrame.position.set(ovenDoorX - 0.1, ovenDoorY + 0.05, 1.085);
  rootGroup.add(windowFrame);

  const windowGlassGeo = new THREE.CircleGeometry(0.32, 14);
  const windowGlass = new THREE.Mesh(windowGlassGeo, darkGlassMat);
  windowGlass.position.set(ovenDoorX - 0.1, ovenDoorY + 0.05, 1.083);
  rootGroup.add(windowGlass);

  // Oven Interior Chamber (Cylinder with heating elements and coiled column)
  const ovenChamberGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.5, 12);
  const ovenChamberMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.3,
    metalness: 0.8,
    side: THREE.BackSide,
  });
  const ovenChamber = new THREE.Mesh(ovenChamberGeo, ovenChamberMat);
  ovenChamber.rotation.x = Math.PI / 2;
  ovenChamber.position.set(ovenDoorX - 0.1, ovenDoorY + 0.05, 0.7);
  rootGroup.add(ovenChamber);

  // Spiral Heating Element Coils inside oven
  const coilGeo = new THREE.TorusGeometry(0.42, 0.012, 8, 16);
  const coil1 = new THREE.Mesh(coilGeo, ovenGlowMaterial);
  coil1.position.set(ovenDoorX - 0.1, ovenDoorY + 0.05, 0.6);
  rootGroup.add(coil1);

  const coil2 = new THREE.Mesh(coilGeo, ovenGlowMaterial);
  coil2.position.set(ovenDoorX - 0.1, ovenDoorY + 0.05, 0.78);
  rootGroup.add(coil2);

  // Capillary Column Wire Basket / Hanger Cage
  const cageRingGeo = new THREE.TorusGeometry(0.32, 0.008, 8, 16);
  const cageRing1 = new THREE.Mesh(cageRingGeo, stainlessSteelMat);
  cageRing1.position.set(ovenDoorX - 0.1, ovenDoorY + 0.05, 0.72);
  rootGroup.add(cageRing1);

  // The iconic Coiled Fused Silica Capillary Column (Multi-turn golden wire loop)
  const columnGroup = new THREE.Group();
  for (let c = 0; c < 5; c++) {
    const colTurnGeo = new THREE.TorusGeometry(0.3 + c * 0.008, 0.006, 8, 16);
    const colTurn = new THREE.Mesh(colTurnGeo, goldCapillaryMat);
    colTurn.position.z = 0.7 + c * 0.015;
    columnGroup.add(colTurn);
  }
  columnGroup.position.set(ovenDoorX - 0.1, ovenDoorY + 0.05, 0);
  rootGroup.add(columnGroup);

  // Convection fan inside oven (center hub and blades)
  const fanGroup = new THREE.Group();
  const fanHubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.04, 16);
  const fanHub = new THREE.Mesh(fanHubGeo, stainlessSteelMat);
  fanHub.rotation.x = Math.PI / 2;
  fanGroup.add(fanHub);

  for (let b = 0; b < 6; b++) {
    const bladeGeo = new THREE.BoxGeometry(0.18, 0.04, 0.005);
    const blade = new THREE.Mesh(bladeGeo, stainlessSteelMat);
    blade.rotation.z = (b * Math.PI) / 3;
    blade.position.set(Math.cos(blade.rotation.z) * 0.14, Math.sin(blade.rotation.z) * 0.14, 0);
    fanGroup.add(blade);
  }
  fanGroup.position.set(ovenDoorX - 0.1, ovenDoorY + 0.05, 0.52);
  rootGroup.add(fanGroup);

  // Register interactive meshes for oven and column
  interactiveMeshes.push({
    mesh: ovenDoor,
    nameEn: 'Convection Column Oven',
    nameAr: 'فرن العمود المبرمج حرارياً',
    componentId: 'column_oven',
  });
  interactiveMeshes.push({
    mesh: columnGroup,
    nameEn: 'Fused Silica Capillary Column',
    nameAr: 'العمود الشعري الكروماتوغرافي',
    componentId: 'capillary_column',
  });

  // ========================================================
  // 3. FRONT CONTROL PANEL & DIGITAL OLED DISPLAY (RIGHT SIDE)
  // ========================================================
  const panelX = 0.85;
  const panelY = 0.1;

  // Digital Color Display Bezel & Screen
  const screenBezelGeo = new THREE.BoxGeometry(0.85, 0.65, 0.04);
  const screenBezel = new THREE.Mesh(screenBezelGeo, frameDarkMat);
  screenBezel.position.set(panelX, panelY + 0.25, 1.02);
  rootGroup.add(screenBezel);

  const screenGeo = new THREE.PlaneGeometry(0.78, 0.52);
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.set(panelX, panelY + 0.25, 1.045);
  rootGroup.add(screen);

  interactiveMeshes.push({
    mesh: screen,
    nameEn: 'Electronic Pneumatics & Oven Controller (EPC Display)',
    nameAr: 'شاشة التحكم الإلكتروني بضغط وحرارة الجهاز',
    componentId: 'epc_controller',
  });

  // Tactile Keypad below screen
  const keypadGeo = new THREE.BoxGeometry(0.85, 0.35, 0.02);
  const keypad = new THREE.Mesh(keypadGeo, stainlessSteelMat);
  keypad.position.set(panelX, panelY - 0.32, 1.02);
  rootGroup.add(keypad);

  // Mini buttons on keypad
  const btnGeo = new THREE.BoxGeometry(0.08, 0.05, 0.02);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 5; c++) {
      const btn = new THREE.Mesh(btnGeo, frameDarkMat);
      btn.position.set(panelX - 0.28 + c * 0.14, panelY - 0.26 - r * 0.09, 1.035);
      rootGroup.add(btn);
    }
  }

  // Status LEDs (Ready, Run, Flame, Oven)
  const ledGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.015, 16);
  const ledColors = [
    { color: 0x10b981, emissive: 0x10b981 }, // Green (Ready)
    { color: 0x0ea5e9, emissive: 0x0ea5e9 }, // Sky (Run)
    { color: 0xf59e0b, emissive: 0xf59e0b }, // Amber (Flame)
    { color: 0xef4444, emissive: 0xef4444 }, // Red (Heating)
  ];
  ledColors.forEach((cfg, idx) => {
    const ledMat = new THREE.MeshStandardMaterial({
      color: cfg.color,
      emissive: cfg.emissive,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    ledMaterials.push(ledMat);
    const led = new THREE.Mesh(ledGeo, ledMat);
    led.rotation.x = Math.PI / 2;
    led.position.set(panelX - 0.25 + idx * 0.16, panelY - 0.52, 1.02);
    rootGroup.add(led);
  });

  // ========================================================
  // 4. TOP DECK: INLETS, DETECTORS & ROBOTIC AUTOSAMPLER
  // ========================================================
  const topCoverGeo = new THREE.BoxGeometry(2.84, 0.06, 2.04);
  const topCover = new THREE.Mesh(topCoverGeo, frameDarkMat);
  topCover.position.set(0, 0.82, 0);
  rootGroup.add(topCover);

  // --- A. Split/Splitless Injector Port Tower (Inlet) ---
  const inletX = -0.35;
  const inletZ = -0.25;

  const inletBaseGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.18, 12);
  const inletBase = new THREE.Mesh(inletBaseGeo, stainlessSteelMat);
  inletBase.position.set(inletX, 0.92, inletZ);
  rootGroup.add(inletBase);

  // Knurled Septum Nut on top of inlet
  const septumNutGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12);
  const septumNut = new THREE.Mesh(septumNutGeo, chromeMat);
  septumNut.position.set(inletX, 1.04, inletZ);
  rootGroup.add(septumNut);

  // Split Vent and Septum Purge Tubing lines
  const purgePipeGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.25, 8);
  const purgePipe = new THREE.Mesh(purgePipeGeo, brassMat);
  purgePipe.rotation.z = Math.PI / 3;
  purgePipe.position.set(inletX - 0.12, 0.96, inletZ);
  rootGroup.add(purgePipe);

  interactiveMeshes.push({
    mesh: inletBase,
    nameEn: 'Split / Splitless Vaporizing Inlet Port',
    nameAr: 'حاقن العينات التبخيري المقسم وغير المقسم',
    componentId: 'gc_injector',
  });

  // --- B. Robotic Tower Autosampler (Mounted above inlet) ---
  const autosamplerGroup = new THREE.Group();
  autosamplerGroup.position.set(inletX, 1.08, inletZ);

  // Vertical tower pillar
  const towerGeo = new THREE.BoxGeometry(0.18, 0.75, 0.16);
  const tower = new THREE.Mesh(towerGeo, casingWhiteMat);
  tower.position.set(0, 0.38, 0.05);
  autosamplerGroup.add(tower);

  // Autosampler accent stripe
  const autoStripGeo = new THREE.BoxGeometry(0.185, 0.04, 0.165);
  const autoStrip = new THREE.Mesh(autoStripGeo, accentMat);
  autoStrip.position.set(0, 0.7, 0.05);
  autosamplerGroup.add(autoStrip);

  // Rotating Sample Turret Carousel
  const turretGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.05, 12);
  const turret = new THREE.Mesh(turretGeo, frameDarkMat);
  turret.position.set(0, 0.1, -0.05);
  autosamplerGroup.add(turret);

  // Tiny sample vials in turret
  const vialGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.08, 12);
  const vialMat = new THREE.MeshPhysicalMaterial({
    color: 0xd97706, // Amber glass
    roughness: 0.15,
    transmission: 0.8,
    transparent: true,
  });
  const capMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 });

  for (let v = 0; v < 8; v++) {
    const angle = (v * Math.PI * 2) / 8;
    const vx = Math.cos(angle) * 0.16;
    const vz = Math.sin(angle) * 0.16 - 0.05;
    const vial = new THREE.Mesh(vialGeo, vialMat);
    vial.position.set(vx, 0.16, vz);
    autosamplerGroup.add(vial);

    const capGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.02, 12);
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.set(vx, 0.21, vz);
    autosamplerGroup.add(cap);
  }

  // Micro-Syringe needle bracket & vertical plunger drive
  const syringeSlideGeo = new THREE.BoxGeometry(0.08, 0.35, 0.06);
  const syringeSlide = new THREE.Mesh(syringeSlideGeo, stainlessSteelMat);
  syringeSlide.position.set(0, 0.32, -0.05);
  autosamplerGroup.add(syringeSlide);

  const needleGeo = new THREE.CylinderGeometry(0.003, 0.003, 0.22, 8);
  const needle = new THREE.Mesh(needleGeo, chromeMat);
  needle.position.set(0, 0.05, -0.05);
  autosamplerGroup.add(needle);

  rootGroup.add(autosamplerGroup);

  interactiveMeshes.push({
    mesh: autosamplerGroup,
    nameEn: 'Robotic Tower Autosampler & Micro-Syringe',
    nameAr: 'الحاقن الآلي البرجي والمحقنة الميكروية',
    componentId: 'gc_autosampler',
  });

  // --- C. Flame Ionization Detector (FID) Chimney Tower ---
  const fidX = 0.55;
  const fidZ = -0.25;

  const fidBaseGeo = new THREE.CylinderGeometry(0.18, 0.19, 0.2, 12);
  const fidBase = new THREE.Mesh(fidBaseGeo, stainlessSteelMat);
  fidBase.position.set(fidX, 0.92, fidZ);
  rootGroup.add(fidBase);

  // Thermal Cooling Fins on FID body
  for (let f = 0; f < 4; f++) {
    const finGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.015, 12);
    const fin = new THREE.Mesh(finGeo, stainlessSteelMat);
    fin.position.set(fidX, 0.88 + f * 0.04, fidZ);
    rootGroup.add(fin);
  }

  // FID Collector Chimney & Exhaust Vent Cap
  const chimneyGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.22, 12);
  const chimney = new THREE.Mesh(chimneyGeo, frameDarkMat);
  chimney.position.set(fidX, 1.1, fidZ);
  rootGroup.add(chimney);

  const fidCapGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.04, 12);
  const fidCap = new THREE.Mesh(fidCapGeo, chromeMat);
  fidCap.position.set(fidX, 1.23, fidZ);
  rootGroup.add(fidCap);

  // Micro Hydrogen-Air Flame inside FID (subtle visual glow)
  const flameGeo = new THREE.ConeGeometry(0.025, 0.08, 12);
  const flame = new THREE.Mesh(flameGeo, flameMaterial);
  flame.position.set(fidX, 1.05, fidZ);
  rootGroup.add(flame);

  // Gas supply lines (H2 and Air Swagelok connectors) into FID
  const fidGasLine1 = new THREE.Mesh(purgePipeGeo, brassMat);
  fidGasLine1.rotation.z = -Math.PI / 3;
  fidGasLine1.position.set(fidX + 0.16, 0.94, fidZ);
  rootGroup.add(fidGasLine1);

  interactiveMeshes.push({
    mesh: fidBase,
    nameEn: 'Flame Ionization Detector (FID Chimney)',
    nameAr: 'كاشف تأين اللهب FID ومجمع الأيونات',
    componentId: 'fid_detector',
  });

  // --- D. Secondary Detector Port (MS Transfer Line / TCD) ---
  const msX = 0.95;
  const msZ = -0.25;

  const msFlangeGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.12, 12);
  const msFlange = new THREE.Mesh(msFlangeGeo, stainlessSteelMat);
  msFlange.position.set(msX, 0.88, msZ);
  rootGroup.add(msFlange);

  // Heated Transfer Line to Mass Spectrometer
  const transferLineGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.45, 16);
  const transferLine = new THREE.Mesh(transferLineGeo, chromeMat);
  transferLine.rotation.z = Math.PI / 2;
  transferLine.position.set(msX + 0.25, 0.92, msZ);
  rootGroup.add(transferLine);

  interactiveMeshes.push({
    mesh: msFlange,
    nameEn: 'GC-MS Heated Transfer Line & Interface',
    nameAr: 'خط النقل الحراري لمطياف الكتلة GC-MS',
    componentId: 'tcd_ms_detector',
  });

  // ========================================================
  // 5. CARRIER GAS BULKHEAD & EXTERNAL SUPPLY CYLINDERS
  // Mounted at Left Side / Rear
  // ========================================================
  const gasSideX = -1.42;

  // Gas bulkhead plate on side panel
  const bulkheadGeo = new THREE.BoxGeometry(0.04, 0.6, 0.4);
  const bulkhead = new THREE.Mesh(bulkheadGeo, stainlessSteelMat);
  bulkhead.position.set(gasSideX, 0.2, -0.4);
  rootGroup.add(bulkhead);

  // Swagelok Gas fittings and miniature pressure dials
  for (let g = 0; g < 3; g++) {
    const fittingGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.08, 12);
    const fitting = new THREE.Mesh(fittingGeo, brassMat);
    fitting.rotation.z = Math.PI / 2;
    fitting.position.set(gasSideX - 0.04, 0.35 - g * 0.15, -0.4);
    rootGroup.add(fitting);

    // Mini pressure gauge dial
    const gaugeGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.02, 16);
    const gauge = new THREE.Mesh(gaugeGeo, chromeMat);
    gauge.rotation.z = Math.PI / 2;
    gauge.position.set(gasSideX - 0.08, 0.35 - g * 0.15, -0.4);
    rootGroup.add(gauge);
  }

  // High-pressure Helium Gas Cylinder Standing Beside GC
  const cylinderGroup = new THREE.Group();
  cylinderGroup.position.set(-1.85, -0.05, 0.2);

  const cylBodyGeo = new THREE.CylinderGeometry(0.22, 0.22, 1.5, 12);
  const cylMat = new THREE.MeshStandardMaterial({
    color: 0x78716c, // Industrial gray
    roughness: 0.35,
    metalness: 0.6,
  });
  const cylBody = new THREE.Mesh(cylBodyGeo, cylMat);
  cylinderGroup.add(cylBody);

  // Cylinder Neck & Cap
  const cylNeckGeo = new THREE.SphereGeometry(0.22, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2);
  const cylNeck = new THREE.Mesh(cylNeckGeo, cylMat);
  cylNeck.position.y = 0.75;
  cylinderGroup.add(cylNeck);

  // Brass Dual-Stage Pressure Regulator on Cylinder
  const regBodyGeo = new THREE.BoxGeometry(0.12, 0.12, 0.12);
  const regBody = new THREE.Mesh(regBodyGeo, brassMat);
  regBody.position.set(0, 1.0, 0);
  cylinderGroup.add(regBody);

  const dial1Geo = new THREE.CylinderGeometry(0.06, 0.06, 0.03, 16);
  const dial1 = new THREE.Mesh(dial1Geo, chromeMat);
  dial1.rotation.x = Math.PI / 2;
  dial1.position.set(0.08, 1.08, 0);
  cylinderGroup.add(dial1);

  const dial2Geo = new THREE.CylinderGeometry(0.06, 0.06, 0.03, 16);
  const dial2 = new THREE.Mesh(dial2Geo, chromeMat);
  dial2.rotation.x = Math.PI / 2;
  dial2.position.set(-0.08, 1.08, 0);
  cylinderGroup.add(dial2);

  rootGroup.add(cylinderGroup);

  interactiveMeshes.push({
    mesh: cylinderGroup,
    nameEn: 'Carrier Gas Cylinder & Dual-Stage Regulator',
    nameAr: 'اسطوانة الغاز الحامل ومنظم الضغط ثنائي المراحل',
    componentId: 'carrier_gas',
  });

  return {
    group: rootGroup,
    ledMaterials,
    interactiveMeshes,
    ovenGlowMaterial,
    flameMaterial,
    fanGroup,
  };
}
