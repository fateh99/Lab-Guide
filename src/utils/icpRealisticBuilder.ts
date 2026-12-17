// High-Fidelity Photorealistic Generic Modular ICP-OES / ICP-MS 3D Model Assembly
import * as THREE from 'three';
import { createBrushedMetalCanvas } from '../utils/labTextures';

export interface Icp3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  liquidMaterials: THREE.MeshPhysicalMaterial[];
  plasmaGlowMaterial?: THREE.MeshStandardMaterial;
  msVacuumLedMaterial?: THREE.MeshStandardMaterial;
}

export function createIcpScreenCanvas(
  rfPower: string,
  argonFlow: string,
  sprayTemp: string,
  msVacuum: string
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Deep tech background
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#040b17');
  grad.addColorStop(1, '#0c1b33');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Digital grid
  ctx.strokeStyle = 'rgba(14, 165, 233, 0.2)';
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
  ctx.fillStyle = 'rgba(14, 165, 233, 0.3)';
  ctx.fillRect(16, 14, 480, 42);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 17px "JetBrains Mono", monospace';
  ctx.fillText('ICP-OES / MS WORKSTATION', 28, 41);

  // Plasma status indicator
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(460, 35, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = 'bold 11px "JetBrains Mono", monospace';
  ctx.fillStyle = '#fef3c7';
  ctx.fillText('PLASMA ON', 380, 39);

  // Main Readout: RF Power
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px "JetBrains Mono", monospace';
  ctx.fillText(`${rfPower} W`, 30, 105);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px "JetBrains Mono", monospace';
  ctx.fillText('RF GENERATOR (27.12 MHz) · REFLECTED < 2 W', 30, 126);

  // Metric Cards
  // 1. Argon Coolant Flow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
  ctx.fillRect(30, 145, 135, 80);
  ctx.strokeStyle = '#0284c7';
  ctx.strokeRect(30, 145, 135, 80);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillText('COOLANT ARGON', 40, 165);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText(argonFlow, 40, 195);
  ctx.fillStyle = '#64748b';
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillText('L/min (MFC)', 40, 212);

  // 2. Spray Chamber Temp
  ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
  ctx.fillRect(180, 145, 140, 80);
  ctx.strokeStyle = '#10b981';
  ctx.strokeRect(180, 145, 140, 80);
  ctx.fillStyle = '#34d399';
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillText('SPRAY CHAMBER', 190, 165);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText(sprayTemp, 190, 195);
  ctx.fillStyle = '#64748b';
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillText('Peltier Chilled', 190, 212);

  // 3. MS Vacuum / Turbo
  ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
  ctx.fillRect(335, 145, 145, 80);
  ctx.strokeStyle = '#a855f7';
  ctx.strokeRect(335, 145, 145, 80);
  ctx.fillStyle = '#c084fc';
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillText('MS TURBO VACUUM', 345, 165);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px "JetBrains Mono", monospace';
  ctx.fillText(msVacuum, 345, 195);
  ctx.fillStyle = '#64748b';
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillText('mbar (KED He active)', 345, 212);

  return canvas;
}

export function buildRealisticIcp(accentColorHex: string = '#0284c7'): Icp3DAssembly {
  const group = new THREE.Group();
  group.name = 'Realistic_ICP_OES_MS_Assembly';

  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];

  // -------------------------------------------------------------
  // TEXTURES & SHARED MATERIALS
  // -------------------------------------------------------------
  const brushedMetalCanvas = createBrushedMetalCanvas();
  const brushedMetalTexture = new THREE.CanvasTexture(brushedMetalCanvas);
  brushedMetalTexture.wrapS = THREE.RepeatWrapping;
  brushedMetalTexture.wrapT = THREE.RepeatWrapping;
  brushedMetalTexture.repeat.set(2, 2);

  const labChassisWhite = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.35,
    metalness: 0.1,
  });

  const darkFacetedPoly = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.45,
    metalness: 0.2,
  });

  const brushedMetalMat = new THREE.MeshStandardMaterial({
    map: brushedMetalTexture,
    roughness: 0.28,
    metalness: 0.82,
    color: 0xdde5ed,
  });

  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.3,
    metalness: 0.85,
  });

  const glassPhysical = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.35,
    roughness: 0.08,
    metalness: 0.05,
    transmission: 0.85,
    ior: 1.48,
  });

  const uvDarkGlass = new THREE.MeshPhysicalMaterial({
    color: 0x1e1b4b,
    transparent: true,
    opacity: 0.75,
    roughness: 0.15,
    metalness: 0.3,
    transmission: 0.4,
    ior: 1.52,
  });

  // Emissive materials
  const plasmaGlowMaterial = new THREE.MeshStandardMaterial({
    color: 0xffa62b,
    emissive: 0xff4500,
    emissiveIntensity: 2.8,
    roughness: 0.1,
    transparent: true,
    opacity: 0.95,
  });

  const msVacuumLedMaterial = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x9333ea,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });
  ledMaterials.push(msVacuumLedMaterial);

  // -------------------------------------------------------------
  // 1. MAIN INSTRUMENT CHASSIS (ICP-OES CORE)
  // -------------------------------------------------------------
  // Dimensions: Width: 2.4m, Height: 1.6m, Depth: 1.4m
  const chassisGeom = new THREE.BoxGeometry(2.3, 1.4, 1.3);
  const chassisMesh = new THREE.Mesh(chassisGeom, labChassisWhite);
  chassisMesh.position.set(-0.35, 0.7, 0);
  chassisMesh.castShadow = true;
  chassisMesh.receiveShadow = true;
  group.add(chassisMesh);

  // Chassis bottom dark plinth
  const plinthGeom = new THREE.BoxGeometry(2.34, 0.1, 1.34);
  const plinthMesh = new THREE.Mesh(plinthGeom, darkFacetedPoly);
  plinthMesh.position.set(-0.35, 0.05, 0);
  group.add(plinthMesh);

  // Chassis Top Trim (Accent colored)
  const topTrimGeom = new THREE.BoxGeometry(2.32, 0.06, 1.32);
  const topTrimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentColorHex),
    roughness: 0.3,
    metalness: 0.3,
  });
  const topTrimMesh = new THREE.Mesh(topTrimGeom, topTrimMat);
  topTrimMesh.position.set(-0.35, 1.42, 0);
  group.add(topTrimMesh);

  // -------------------------------------------------------------
  // 2. EXHAUST VENTILATION CHIMNEY & DUCT (TOP)
  // -------------------------------------------------------------
  const chimneyGeom = new THREE.CylinderGeometry(0.18, 0.2, 0.5, 12);
  const chimneyMesh = new THREE.Mesh(chimneyGeom, brushedMetalMat);
  chimneyMesh.position.set(-0.1, 1.7, 0.1);
  group.add(chimneyMesh);

  const ductRingGeom = new THREE.TorusGeometry(0.2, 0.03, 8, 16);
  const ductRingMesh = new THREE.Mesh(ductRingGeom, darkFacetedPoly);
  ductRingMesh.rotation.x = Math.PI / 2;
  ductRingMesh.position.set(-0.1, 1.85, 0.1);
  group.add(ductRingMesh);

  // -------------------------------------------------------------
  // 3. PLASMA TORCH COMPARTMENT (FRONT CENTER)
  // -------------------------------------------------------------
  // Torch Housing Door with UV window
  const torchDoorGeom = new THREE.BoxGeometry(0.7, 0.75, 0.08);
  const torchDoorMesh = new THREE.Mesh(torchDoorGeom, darkFacetedPoly);
  torchDoorMesh.position.set(-0.1, 0.85, 0.68);
  group.add(torchDoorMesh);

  // UV Viewing Window Frame
  const windowFrameGeom = new THREE.BoxGeometry(0.44, 0.48, 0.04);
  const windowFrameMesh = new THREE.Mesh(windowFrameGeom, brushedMetalMat);
  windowFrameMesh.position.set(-0.1, 0.85, 0.72);
  group.add(windowFrameMesh);

  // Dark UV Shielding Glass Window
  const uvWindowGeom = new THREE.PlaneGeometry(0.38, 0.42);
  const uvWindowMesh = new THREE.Mesh(uvWindowGeom, uvDarkGlass);
  uvWindowMesh.position.set(-0.1, 0.85, 0.745);
  group.add(uvWindowMesh);

  // Inside Torch Compartment: Quartz Torch & RF Load Coil
  const quartzTorchGeom = new THREE.CylinderGeometry(0.06, 0.06, 0.32, 12);
  const quartzTorchMesh = new THREE.Mesh(quartzTorchGeom, glassPhysical);
  quartzTorchMesh.position.set(-0.1, 0.82, 0.5);
  group.add(quartzTorchMesh);

  // RF Load Coil (Copper spiral wrapping around the torch)
  const coilGroup = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const loopGeom = new THREE.TorusGeometry(0.08, 0.012, 8, 16);
    const loopMesh = new THREE.Mesh(loopGeom, copperMat);
    loopMesh.rotation.x = Math.PI / 2;
    loopMesh.position.set(-0.1, 0.76 + i * 0.06, 0.5);
    coilGroup.add(loopMesh);
  }
  group.add(coilGroup);

  // Glowing 10,000 K Plasma Fireball Mesh
  const plasmaCoreGeom = new THREE.SphereGeometry(0.055, 12, 10);
  plasmaCoreGeom.scale(1, 1.6, 1);
  const plasmaMesh = new THREE.Mesh(plasmaCoreGeom, plasmaGlowMaterial);
  plasmaMesh.position.set(-0.1, 0.84, 0.5);
  group.add(plasmaMesh);

  // Point light inside torch illuminating the window and scene
  const plasmaLight = new THREE.PointLight(0xffa62b, 2.5, 3.5);
  plasmaLight.position.set(-0.1, 0.85, 0.55);
  group.add(plasmaLight);

  interactiveMeshes.push({
    mesh: torchDoorMesh,
    nameEn: 'Demountable Quartz Torch & Argon Plasma',
    nameAr: 'شعلة الكوارتز وبلازما الآرغون فائقة الحرارة (10,000 K)',
    componentId: 'icp_torch_plasma',
  });

  // -------------------------------------------------------------
  // 4. SAMPLE INTRODUCTION DECK (LEFT FRONT)
  // -------------------------------------------------------------
  // Peristaltic Pump module recessed block
  const periPumpHousingGeom = new THREE.BoxGeometry(0.55, 0.45, 0.15);
  const periPumpHousing = new THREE.Mesh(periPumpHousingGeom, brushedMetalMat);
  periPumpHousing.position.set(-1.0, 0.75, 0.68);
  group.add(periPumpHousing);

  // Rotating Peristaltic Pump Head
  const pumpHeadGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.06, 12);
  const pumpHeadMesh = new THREE.Mesh(pumpHeadGeom, darkFacetedPoly);
  pumpHeadMesh.rotation.x = Math.PI / 2;
  pumpHeadMesh.position.set(-1.0, 0.75, 0.76);
  group.add(pumpHeadMesh);

  // Pump Rollers
  for (let r = 0; r < 6; r++) {
    const angle = (r / 6) * Math.PI * 2;
    const rollerGeom = new THREE.CylinderGeometry(0.018, 0.018, 0.05, 16);
    const rollerMesh = new THREE.Mesh(rollerGeom, brushedMetalMat);
    rollerMesh.rotation.x = Math.PI / 2;
    rollerMesh.position.set(
      -1.0 + Math.cos(angle) * 0.08,
      0.75 + Math.sin(angle) * 0.08,
      0.78
    );
    group.add(rollerMesh);
  }

  // Cyclonic Spray Chamber (Peltier Cooled Glass Chamber)
  const sprayChamberGeom = new THREE.CylinderGeometry(0.07, 0.04, 0.28, 12);
  const sprayChamberMesh = new THREE.Mesh(sprayChamberGeom, glassPhysical);
  sprayChamberMesh.rotation.z = -Math.PI / 6;
  sprayChamberMesh.position.set(-0.55, 0.78, 0.65);
  group.add(sprayChamberMesh);

  interactiveMeshes.push({
    mesh: periPumpHousing,
    nameEn: 'Sample Introduction System & Spray Chamber',
    nameAr: 'نظام إدخال العينة والمضخة التمعجية وحجرة الرذاذ',
    componentId: 'icp_sample_intro',
  });

  // -------------------------------------------------------------
  // 5. HIGH-TECH FRONT OLED TOUCHSCREEN
  // -------------------------------------------------------------
  const screenBezelGeom = new THREE.BoxGeometry(0.72, 0.44, 0.04);
  const screenBezel = new THREE.Mesh(screenBezelGeom, darkFacetedPoly);
  screenBezel.position.set(-0.75, 1.2, 0.68);
  screenBezel.rotation.x = -0.06;
  group.add(screenBezel);

  // Canvas texture
  const screenCanvas = createIcpScreenCanvas('1350', '15.0', '2.0 °C', '1.4×10⁻⁶');
  const screenTexture = new THREE.CanvasTexture(screenCanvas);
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTexture });
  const screenDisplayGeom = new THREE.PlaneGeometry(0.66, 0.38);
  const screenDisplay = new THREE.Mesh(screenDisplayGeom, screenMat);
  screenDisplay.position.set(-0.75, 1.2, 0.702);
  screenDisplay.rotation.x = -0.06;
  group.add(screenDisplay);

  // -------------------------------------------------------------
  // 6. MS HYPHENATION ADD-ON MODULE (DOCKED ON RIGHT SIDE)
  // -------------------------------------------------------------
  // The MS Add-on unit is an aerospace-grade vacuum bay docked on the right
  const msBayGeom = new THREE.BoxGeometry(0.95, 1.35, 1.15);
  const msBayMesh = new THREE.Mesh(msBayGeom, brushedMetalMat);
  msBayMesh.position.set(1.28, 0.68, 0);
  msBayMesh.castShadow = true;
  group.add(msBayMesh);

  // MS Add-on Top Plinth & Trim
  const msTopTrimGeom = new THREE.BoxGeometry(0.97, 0.05, 1.17);
  const msTopTrimMat = new THREE.MeshStandardMaterial({
    color: 0x9333ea,
    roughness: 0.25,
    metalness: 0.5,
  });
  const msTopTrim = new THREE.Mesh(msTopTrimGeom, msTopTrimMat);
  msTopTrim.position.set(1.28, 1.38, 0);
  group.add(msTopTrim);

  // Turbomolecular High-Vacuum Pump Cylinder on Top
  const turboPumpGeom = new THREE.CylinderGeometry(0.18, 0.18, 0.35, 12);
  const turboPumpMesh = new THREE.Mesh(turboPumpGeom, darkFacetedPoly);
  turboPumpMesh.position.set(1.35, 1.58, 0.1);
  group.add(turboPumpMesh);

  const turboFinsGeom = new THREE.TorusGeometry(0.19, 0.015, 8, 16);
  for (let f = 0; f < 3; f++) {
    const fin = new THREE.Mesh(turboFinsGeom, brushedMetalMat);
    fin.rotation.x = Math.PI / 2;
    fin.position.set(1.35, 1.48 + f * 0.08, 0.1);
    group.add(fin);
  }

  // Interface Cone Transfer Flange (Bridges ICP plasma directly into MS chamber)
  const coneFlangeGeom = new THREE.CylinderGeometry(0.14, 0.14, 0.18, 12);
  const coneFlangeMesh = new THREE.Mesh(coneFlangeGeom, brushedMetalMat);
  coneFlangeMesh.rotation.z = Math.PI / 2;
  coneFlangeMesh.position.set(0.78, 0.85, 0.45);
  group.add(coneFlangeMesh);

  // Nickel/Platinum Sampler Cone graphic ring
  const samplerConeGeom = new THREE.ConeGeometry(0.08, 0.08, 32);
  const samplerConeMesh = new THREE.Mesh(samplerConeGeom, brushedMetalMat);
  samplerConeMesh.rotation.z = -Math.PI / 2;
  samplerConeMesh.position.set(0.72, 0.85, 0.45);
  group.add(samplerConeMesh);

  // MS Add-on Status Light Strip (Glowing Purple indicating High Vacuum & CRC)
  const msLedStripGeom = new THREE.BoxGeometry(0.8, 0.02, 0.02);
  const msLedStrip = new THREE.Mesh(msLedStripGeom, msVacuumLedMaterial);
  msLedStrip.position.set(1.28, 1.25, 0.585);
  group.add(msLedStrip);

  // Engraved MS Badge Plate
  const badgePlateGeom = new THREE.BoxGeometry(0.7, 0.2, 0.02);
  const badgePlate = new THREE.Mesh(badgePlateGeom, darkFacetedPoly);
  badgePlate.position.set(1.28, 1.05, 0.585);
  group.add(badgePlate);

  interactiveMeshes.push({
    mesh: msBayMesh,
    nameEn: '[MS Add-on] Vacuum Interface, CRC & Quadrupole Analyzer',
    nameAr: '[إضافة مطياف الكتلة] واجهة التخلية وخلية CRC ومرشح الكتلة رباعي الأقطاب',
    componentId: 'icp_ms_interface_cones',
  });

  // -------------------------------------------------------------
  // 7. FRONT ACCESS PANELS & LED STATUS CLUSTER
  // -------------------------------------------------------------
  // Power & Safety LEDs
  const ledClusterGroup = new THREE.Group();
  const ledColors = [0x10b981, 0x0284c7, 0xf59e0b, 0xa855f7];
  for (let k = 0; k < 4; k++) {
    const ledGeom = new THREE.CylinderGeometry(0.012, 0.012, 0.01, 16);
    const ledMat = new THREE.MeshStandardMaterial({
      color: ledColors[k],
      emissive: ledColors[k],
      emissiveIntensity: 1.8,
    });
    ledMaterials.push(ledMat);
    const led = new THREE.Mesh(ledGeom, ledMat);
    led.rotation.x = Math.PI / 2;
    led.position.set(-1.25 + k * 0.04, 1.35, 0.66);
    ledClusterGroup.add(led);
  }
  group.add(ledClusterGroup);

  return {
    group,
    ledMaterials,
    interactiveMeshes,
    liquidMaterials,
    plasmaGlowMaterial,
    msVacuumLedMaterial,
  };
}
