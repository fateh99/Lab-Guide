// High-Fidelity Photorealistic Generic Modular IC (Ion Chromatography) 3D Model Assembly
import * as THREE from 'three';
import { createBrushedMetalCanvas } from '../utils/labTextures';

export interface Ic3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  liquidMaterials: THREE.MeshPhysicalMaterial[];
  cartridgeGlowMaterial?: THREE.MeshStandardMaterial;
  suppressorLedMaterial?: THREE.MeshStandardMaterial;
}

export function createIcScreenCanvas(cond: string, press: string, flow: string, koh: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Dark OLED background
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#04111d');
  grad.addColorStop(1, '#092136');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // High-tech circuit grid
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.2)';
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
  ctx.fillStyle = 'rgba(6, 182, 212, 0.35)';
  ctx.fillRect(16, 14, 480, 42);
  ctx.fillStyle = '#22d3ee';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText('IC / HPIC SYSTEM CONTROLLER', 28, 41);

  // Status Badge
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.arc(465, 35, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.fillStyle = '#a7f3d0';
  ctx.fillText('READY', 400, 39);

  // Main Readout: Suppressed Baseline Conductivity
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.fillText('CONDUCTIVITY (CELL):', 30, 95);
  ctx.font = 'bold 36px "JetBrains Mono", monospace';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`${cond} µS/cm`, 30, 138);

  // Sub Metrics
  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px "JetBrains Mono", monospace';
  ctx.fillText(`PRESSURE:  ${press} MPa`, 30, 180);
  ctx.fillText(`FLOW RATE: ${flow} mL/min`, 30, 204);
  ctx.fillText(`ELUENT:    ${koh} mM KOH`, 30, 228);

  ctx.fillText(`SUPPRESSOR: ERS ACTIVE (43 mA)`, 250, 180);
  ctx.fillText(`OVEN TEMP:  35.0 °C (±0.05)`, 250, 204);
  ctx.fillText(`RECYCLE:    CLOSED-LOOP ⟲`, 250, 228);

  return canvas;
}

export function buildRealisticIc(accentColor: string): Ic3DAssembly {
  const rootGroup = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];

  // ==========================================
  // 1. PROCEDURAL TEXTURES & MATERIALS
  // ==========================================
  const brushedCanvas = createBrushedMetalCanvas();
  const brushedTex = new THREE.CanvasTexture(brushedCanvas);
  brushedTex.wrapS = THREE.RepeatWrapping;
  brushedTex.wrapT = THREE.RepeatWrapping;
  brushedTex.repeat.set(2, 2);

  const icScreenCanvas = createIcScreenCanvas('0.682', '15.4', '1.00', '24.5');
  const icScreenTex = new THREE.CanvasTexture(icScreenCanvas);

  // Chassis Main Material: Clean High-Gloss Laboratory Polymer (Off-White/Pure Pearl)
  const chassisMaterial = new THREE.MeshStandardMaterial({
    color: 0xedf2f7,
    roughness: 0.28,
    metalness: 0.12,
  });

  // Dark Technical Casing Material
  const darkPlasticMat = new THREE.MeshStandardMaterial({
    color: 0x111c2e,
    roughness: 0.5,
    metalness: 0.1,
  });

  // PEEK Material (Characteristic warm tan/amber polymer for non-metallic parts)
  const peekMaterial = new THREE.MeshStandardMaterial({
    color: 0xd9b36c,
    roughness: 0.35,
    metalness: 0.05,
  });

  // Accent Material (Cyan / Electric Blue)
  const parsedAccent = new THREE.Color(accentColor || '#06B6D4');
  const accentMaterial = new THREE.MeshStandardMaterial({
    color: parsedAccent,
    roughness: 0.3,
    metalness: 0.2,
  });

  // Green / Cyan Status LED
  const greenLedMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });
  ledMaterials.push(greenLedMat);

  const cyanLedMat = new THREE.MeshStandardMaterial({
    color: 0x06b6d4,
    emissive: 0x06b6d4,
    emissiveIntensity: 2.0,
    roughness: 0.2,
  });
  ledMaterials.push(cyanLedMat);

  // Translucent Bottle Material
  const bottleGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 0.88,
    opacity: 1,
    transparent: true,
    roughness: 0.15,
    ior: 1.48,
    thickness: 0.3,
  });

  // Pure Deionized Water Liquid
  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    transmission: 0.95,
    transparent: true,
    opacity: 0.85,
    roughness: 0.05,
    ior: 1.333,
  });
  liquidMaterials.push(liquidMat);

  // ==========================================
  // 2. MAIN IC TOWER ENCLOSURE (Dionex / Metrohm Form Factor)
  // Dimensions: Width ~ 2.4, Height ~ 2.8, Depth ~ 2.2
  // ==========================================
  const mainTowerGroup = new THREE.Group();

  // Base Pedestal
  const basePedestal = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 0.14, 2.3),
    darkPlasticMat
  );
  basePedestal.position.set(0, -1.35, 0);
  basePedestal.receiveShadow = true;
  basePedestal.castShadow = true;
  mainTowerGroup.add(basePedestal);

  // Rubber leveling feet
  const footPositions = [
    [-1.1, -1.45, 1.0],
    [1.1, -1.45, 1.0],
    [-1.1, -1.45, -1.0],
    [1.1, -1.45, -1.0],
  ];
  footPositions.forEach(([fx, fy, fz]) => {
    const foot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.1, 0.07, 16),
      darkPlasticMat
    );
    foot.position.set(fx, fy, fz);
    mainTowerGroup.add(foot);
  });

  // Main Instrument Cabinet Body
  const mainChassis = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 2.5, 2.1),
    chassisMaterial
  );
  mainChassis.position.set(0, 0, 0);
  mainChassis.castShadow = true;
  mainChassis.receiveShadow = true;
  mainTowerGroup.add(mainChassis);

  // Top Accent Crown Strip
  const crownStrip = new THREE.Mesh(
    new THREE.BoxGeometry(2.42, 0.08, 2.12),
    accentMaterial
  );
  crownStrip.position.set(0, 1.25, 0);
  mainTowerGroup.add(crownStrip);

  // Front Beveled Faceplates (Modular Door Panels)
  // Left Door (RFIC Eluent Generator & PEEK Pump)
  const leftDoor = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 2.35, 0.08),
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.25,
      metalness: 0.08,
    })
  );
  leftDoor.position.set(-0.58, 0, 1.06);
  leftDoor.castShadow = true;
  mainTowerGroup.add(leftDoor);

  interactiveMeshes.push({
    mesh: leftDoor,
    nameEn: 'RFIC Generator & PEEK Pump Enclosure',
    nameAr: 'حجرة وحدة التوليد RFIC ومضخة PEEK',
    componentId: 'eluent_generator',
  });

  // Right Door (Column Oven Compartment & Suppressor / CD Cell)
  const rightDoor = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 2.35, 0.08),
    new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.25,
      metalness: 0.08,
    })
  );
  rightDoor.position.set(0.58, 0, 1.06);
  rightDoor.castShadow = true;
  mainTowerGroup.add(rightDoor);

  interactiveMeshes.push({
    mesh: rightDoor,
    nameEn: 'Thermostatted Column Oven & Detector Compartment',
    nameAr: 'حجرة فرن الأعمدة وكاشف الناقلية والمخمّد',
    componentId: 'ic_column',
  });

  // Left Door Decorative Vertical Recessed Groove
  const grooveMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8 });
  const groove = new THREE.Mesh(new THREE.BoxGeometry(0.02, 2.2, 0.02), grooveMat);
  groove.position.set(0, 0, 1.11);
  mainTowerGroup.add(groove);

  // ==========================================
  // 3. FRONT DIGITAL TOUCHSCREEN INTERFACE
  // ==========================================
  const screenFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 0.65, 0.04),
    darkPlasticMat
  );
  screenFrame.position.set(0.58, 0.65, 1.12);
  mainTowerGroup.add(screenFrame);

  const screenDisplay = new THREE.Mesh(
    new THREE.PlaneGeometry(0.94, 0.58),
    new THREE.MeshBasicMaterial({ map: icScreenTex })
  );
  screenDisplay.position.set(0.58, 0.65, 1.145);
  mainTowerGroup.add(screenDisplay);

  interactiveMeshes.push({
    mesh: screenFrame,
    nameEn: 'Digital Touchscreen & CDS Controller',
    nameAr: 'شاشة التحكم الرقمية ومحطة معالجة البيانات',
    componentId: 'ic_workstation',
  });

  // LED Status Bar on Upper Left
  const ledBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.04, 0.02),
    cyanLedMat
  );
  ledBar.position.set(-0.58, 1.08, 1.11);
  mainTowerGroup.add(ledBar);

  // Power Button
  const powerBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.02, 16),
    greenLedMat
  );
  powerBtn.rotation.x = Math.PI / 2;
  powerBtn.position.set(-0.95, 1.08, 1.11);
  mainTowerGroup.add(powerBtn);

  // ==========================================
  // 4. RFIC ELUENT GENERATOR CARTRIDGE COMPARTMENT (LOWER LEFT)
  // Transparent acrylic inspection window with glowing electrolytic cartridge
  // ==========================================
  const rficWindowFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.8, 0.04),
    darkPlasticMat
  );
  rficWindowFrame.position.set(-0.58, 0.35, 1.11);
  mainTowerGroup.add(rficWindowFrame);

  const rficAcrylic = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.72, 0.02),
    new THREE.MeshPhysicalMaterial({
      color: 0x06b6d4,
      transmission: 0.7,
      transparent: true,
      roughness: 0.1,
      opacity: 0.4,
    })
  );
  rficAcrylic.position.set(-0.58, 0.35, 1.12);
  mainTowerGroup.add(rficAcrylic);

  // Electrolytic Cartridge Cylinder inside window
  const cartridgeMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    roughness: 0.3,
    metalness: 0.2,
    emissive: 0x10b981,
    emissiveIntensity: 0.4,
  });
  const rficCartridge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.55, 12),
    cartridgeMat
  );
  rficCartridge.position.set(-0.58, 0.35, 1.02);
  mainTowerGroup.add(rficCartridge);

  // PEEK fluid fittings on cartridge
  const fittingTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.08, 16),
    peekMaterial
  );
  fittingTop.position.set(-0.58, 0.65, 1.02);
  mainTowerGroup.add(fittingTop);

  // ==========================================
  // 5. PEEK DUAL PISTON PUMP (LOWER LEFT SECTION)
  // Real PEEK tan dual pump heads visible
  // ==========================================
  const pumpModuleBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.65, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
  );
  pumpModuleBox.position.set(-0.58, -0.6, 1.1);
  mainTowerGroup.add(pumpModuleBox);

  // Two PEEK Pump Heads
  const headA = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.12, 12),
    peekMaterial
  );
  headA.rotation.x = Math.PI / 2;
  headA.position.set(-0.75, -0.6, 1.18);
  headA.castShadow = true;
  mainTowerGroup.add(headA);

  const headB = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.12, 12),
    peekMaterial
  );
  headB.rotation.x = Math.PI / 2;
  headB.position.set(-0.41, -0.6, 1.18);
  headB.castShadow = true;
  mainTowerGroup.add(headB);

  // Sapphire Check Valve Nuts (Red Ruby & Blue Sapphire accents)
  const valveA = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.08, 16),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.2 })
  );
  valveA.position.set(-0.75, -0.48, 1.18);
  mainTowerGroup.add(valveA);

  const valveB = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.08, 16),
    new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.2 })
  );
  valveB.position.set(-0.41, -0.48, 1.18);
  mainTowerGroup.add(valveB);

  interactiveMeshes.push({
    mesh: pumpModuleBox,
    nameEn: 'Metal-Free PEEK High-Pressure Pump',
    nameAr: 'مضخة PEEK الخالية من المعادن',
    componentId: 'peek_pump',
  });

  // ==========================================
  // 6. TOP ELUENT BOTTLE TRAY & POLYPROPYLENE BOTTLES
  // Tray with 2 large 2-Liter bottles with N2 blanket lines
  // ==========================================
  const trayBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.12, 1.8),
    darkPlasticMat
  );
  trayBase.position.set(0, 1.35, 0);
  trayBase.castShadow = true;
  mainTowerGroup.add(trayBase);

  // Bottle 1: ASTM 18.2 MOhm Deionized Water Bottle
  const bottle1Group = new THREE.Group();
  bottle1Group.position.set(-0.55, 1.41, 0);

  const bottle1Glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.38, 0.95, 12),
    bottleGlassMat
  );
  bottle1Glass.position.y = 0.48;
  bottle1Glass.castShadow = true;
  bottle1Group.add(bottle1Glass);

  const liquid1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.36, 0.75, 12),
    liquidMat
  );
  liquid1.position.y = 0.4;
  bottle1Group.add(liquid1);

  // Cap with PEEK & Nitrogen ports
  const cap1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
  );
  cap1.position.y = 1.0;
  bottle1Group.add(cap1);

  mainTowerGroup.add(bottle1Group);

  interactiveMeshes.push({
    mesh: bottle1Glass,
    nameEn: 'Eluent Reservoir Bottle (18.2 MΩ·cm H2O)',
    nameAr: 'خزان ماء منزوع الأيونات النقي مع ضغط النيتروجين',
    componentId: 'ic_eluent_reservoir',
  });

  // Bottle 2: Regenerant / Secondary Eluent Bottle
  const bottle2Group = new THREE.Group();
  bottle2Group.position.set(0.55, 1.41, 0);

  const bottle2Glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.38, 0.95, 12),
    bottleGlassMat
  );
  bottle2Glass.position.y = 0.48;
  bottle2Glass.castShadow = true;
  bottle2Group.add(bottle2Glass);

  const liquid2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.36, 0.75, 12),
    liquidMat
  );
  liquid2.position.y = 0.4;
  bottle2Group.add(liquid2);

  const cap2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3 })
  );
  cap2.position.y = 1.0;
  bottle2Group.add(cap2);

  mainTowerGroup.add(bottle2Group);

  // PEEK Fluid Tubing from Bottle down into Instrument Top Entry
  const tubingCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.55, 2.45, 0),
    new THREE.Vector3(-0.65, 2.2, 0.4),
    new THREE.Vector3(-0.58, 1.4, 0.9),
  ]);
  const tubingGeo = new THREE.TubeGeometry(tubingCurve, 12, 0.015, 6, false);
  const tubingMesh = new THREE.Mesh(tubingGeo, peekMaterial);
  mainTowerGroup.add(tubingMesh);

  // Nitrogen gas line
  const n2Curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.55, 2.45, 0),
    new THREE.Vector3(-0.9, 2.3, -0.3),
    new THREE.Vector3(-1.1, 1.4, -0.7),
  ]);
  const n2Geo = new THREE.TubeGeometry(n2Curve, 12, 0.015, 6, false);
  const n2Mesh = new THREE.Mesh(n2Geo, new THREE.MeshStandardMaterial({ color: 0x64748b }));
  mainTowerGroup.add(n2Mesh);

  // ==========================================
  // 7. INERT AUTOSAMPLER CAROUSEL MODULE (LOWER RIGHT)
  // Window showing sample vial carousel with glowing sample tubes
  // ==========================================
  const autosamplerWindow = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.75, 0.04),
    darkPlasticMat
  );
  autosamplerWindow.position.set(0.58, -0.45, 1.11);
  mainTowerGroup.add(autosamplerWindow);

  // Carousel Disc inside
  const carouselDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.05, 12),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3 })
  );
  carouselDisc.position.set(0.58, -0.5, 1.0);
  mainTowerGroup.add(carouselDisc);

  // Mini Polypropylene Vials around carousel disc
  const numVials = 8;
  for (let i = 0; i < numVials; i++) {
    const angle = (i / numVials) * Math.PI * 2;
    const vx = 0.58 + Math.cos(angle) * 0.22;
    const vz = 1.0 + Math.sin(angle) * 0.22;
    const vial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.14, 12),
      bottleGlassMat
    );
    vial.position.set(vx, -0.4, vz);
    mainTowerGroup.add(vial);
  }

  interactiveMeshes.push({
    mesh: autosamplerWindow,
    nameEn: 'Inert PEEK Autosampler & 6-Port Valve',
    nameAr: 'حاقن العينات الآلي وصمام PEEK',
    componentId: 'ic_autosampler',
  });

  // ==========================================
  // 8. SIDE PANELS WITH COOLING LOUVERS & PEEK INTERFACE PORTS
  // ==========================================
  // Left side vents
  const ventMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
  for (let y = -0.5; y <= 0.5; y += 0.15) {
    const ventSlot = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.05, 0.9),
      ventMat
    );
    ventSlot.position.set(-1.21, y, 0);
    mainTowerGroup.add(ventSlot);
  }

  // Right side vents
  for (let y = -0.5; y <= 0.5; y += 0.15) {
    const ventSlot = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.05, 0.9),
      ventMat
    );
    ventSlot.position.set(1.21, y, 0);
    mainTowerGroup.add(ventSlot);
  }

  rootGroup.add(mainTowerGroup);

  return {
    group: rootGroup,
    ledMaterials,
    interactiveMeshes,
    liquidMaterials,
    cartridgeGlowMaterial: cartridgeMat,
  };
}
