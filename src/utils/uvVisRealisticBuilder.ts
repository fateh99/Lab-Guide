// High-Fidelity Photorealistic Double-Beam UV-Vis Spectrophotometer 3D Model Assembly
import * as THREE from 'three';
import { createBrushedMetalCanvas } from './labTextures';

export interface UvVis3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  liquidMaterials: THREE.MeshPhysicalMaterial[];
  beamGlowMaterial?: THREE.MeshStandardMaterial;
}

export function createUvVisScreenCanvas(
  wavelength: string = '520.0 nm',
  absorbance: string = '0.428 Abs',
  transmittance: string = '37.3 %T'
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Background deep tech blue
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#030d1a');
  grad.addColorStop(1, '#0a1d37');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Digital grid
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.15)';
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
  ctx.fillStyle = 'rgba(6, 182, 212, 0.25)';
  ctx.fillRect(16, 12, 480, 38);
  ctx.fillStyle = '#22d3ee';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillText('UV-VIS DOUBLE BEAM SPECTROPHOTOMETER', 26, 37);

  // Status indicator
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.arc(470, 31, 6, 0, Math.PI * 2);
  ctx.fill();

  // Primary Metrics
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 32px "JetBrains Mono", monospace';
  ctx.fillText(absorbance, 30, 95);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '13px sans-serif';
  ctx.fillText('ABSORBANCE (A = ε·b·c)', 32, 115);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 22px "JetBrains Mono", monospace';
  ctx.fillText(wavelength, 270, 92);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '13px sans-serif';
  ctx.fillText('ANALYTICAL WAVELENGTH', 272, 115);

  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.fillText(transmittance, 270, 150);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px sans-serif';
  ctx.fillText('TRANSMITTANCE (%T)', 272, 170);

  // Mini UV-Vis Spectral Curve
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  const spectrumPoints = [
    [32, 230],
    [50, 228],
    [75, 225],
    [100, 215],
    [125, 185],
    [140, 160],
    [155, 145], // Peak
    [170, 165],
    [185, 205],
    [210, 225],
    [235, 230]
  ];
  spectrumPoints.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();

  // Peak marker
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(155, 145, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '10px monospace';
  ctx.fillText('λmax 520nm', 140, 135);

  // Footer status
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillRect(16, 215, 480, 28);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 11px monospace';
  ctx.fillText('LAMPS: D2 ON | W ON  |  BANDWIDTH: 1.0 nm  |  PATH: 10 mm QUARTZ', 26, 233);

  return canvas;
}

export function buildRealisticUvVis(accentColorHex: string = '#0284c7'): UvVis3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];

  // Reusable Materials
  const metalCanvas = createBrushedMetalCanvas();
  const metalTexture = new THREE.CanvasTexture(metalCanvas);
  metalTexture.wrapS = THREE.RepeatWrapping;
  metalTexture.wrapT = THREE.RepeatWrapping;
  metalTexture.repeat.set(2, 2);

  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.28,
    metalness: 0.15,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.35,
    metalness: 0.4,
  });

  const brushedMetalMat = new THREE.MeshStandardMaterial({
    color: 0xd1d5db,
    map: metalTexture,
    roughness: 0.3,
    metalness: 0.85,
  });

  const quartzGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.35,
    roughness: 0.05,
    transmission: 0.95,
    ior: 1.46,
    thickness: 0.2,
  });

  const sampleLiquidMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(accentColorHex),
    transparent: true,
    opacity: 0.82,
    roughness: 0.1,
    transmission: 0.6,
    ior: 1.33,
  });
  liquidMaterials.push(sampleLiquidMat);

  const blankLiquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.45,
    roughness: 0.05,
    transmission: 0.9,
    ior: 1.33,
  });
  liquidMaterials.push(blankLiquidMat);

  const beamGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 1.8,
    transparent: true,
    opacity: 0.65,
  });

  const ledGreen = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 1.6,
  });
  ledMaterials.push(ledGreen);

  const ledCyan = new THREE.MeshStandardMaterial({
    color: 0x06b6d4,
    emissive: 0x06b6d4,
    emissiveIntensity: 1.5,
  });
  ledMaterials.push(ledCyan);

  // 1. MAIN CHASSIS BODY (Sleek aerodynamic benchtop footprint)
  const chassisWidth = 2.4;
  const chassisHeight = 0.85;
  const chassisDepth = 1.6;

  const baseGeo = new THREE.BoxGeometry(chassisWidth, chassisHeight, chassisDepth);
  const mainBody = new THREE.Mesh(baseGeo, chassisMat);
  mainBody.position.set(0, 0, 0);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  group.add(mainBody);
  interactiveMeshes.push({
    mesh: mainBody,
    nameEn: 'Spectrophotometer Chassis',
    nameAr: 'هيكل مقياس الطيف الضوئي',
  });

  // Base platform plinth with anti-vibration rubber feet
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(chassisWidth + 0.08, 0.08, chassisDepth + 0.08),
    darkTrimMat
  );
  plinth.position.set(0, -chassisHeight / 2 - 0.04, 0);
  group.add(plinth);

  // 4 Vibration Feet
  [
    [-1.1, -0.7, 1.1],
    [1.1, -0.7, 1.1],
    [-1.1, -0.7, -1.1],
    [1.1, -0.7, -1.1],
  ].forEach(([fx, fy, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.06, 16), darkTrimMat);
    foot.position.set(fx, fy + 0.22, fz * 0.65);
    group.add(foot);
  });

  // 2. DUAL LIGHT SOURCE COMPARTMENT (Left Section with cooling louvers)
  const sourceHousing = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.6, 0.9),
    darkTrimMat
  );
  sourceHousing.position.set(-0.75, 0.1, -0.2);
  group.add(sourceHousing);
  interactiveMeshes.push({
    mesh: sourceHousing,
    nameEn: 'Dual Source Housing (D2 & Tungsten)',
    nameAr: 'حجرة المصادر الضوئية المزدوجة',
    componentId: 'uvvis_light_sources',
  });

  // Ventilation Louvers
  for (let i = 0; i < 5; i++) {
    const louver = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.02, 0.03),
      brushedMetalMat
    );
    louver.position.set(-0.75, 0.25 - i * 0.08, -0.66);
    group.add(louver);
  }

  // Source Lamp Status LEDs
  const d2Led = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 10), ledCyan);
  d2Led.position.set(-0.9, 0.38, 0.26);
  group.add(d2Led);

  const wLed = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 10), ledGreen);
  wLed.position.set(-0.75, 0.38, 0.26);
  group.add(wLed);

  // 3. SAMPLE COMPARTMENT WITH OPENABLE LID (Center-Right front)
  const sampleBay = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.5, 0.65),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
  );
  sampleBay.position.set(0.15, 0.05, 0.35);
  group.add(sampleBay);
  interactiveMeshes.push({
    mesh: sampleBay,
    nameEn: 'Dual Cuvette Sample Chamber',
    nameAr: 'حجرة الكوفيتات المزدوجة',
    componentId: 'uvvis_sample_cell',
  });

  // Sample Compartment Hinged Lid (Slightly tilted up to reveal interior)
  const lid = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, 0.08, 0.68),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3, metalness: 0.2 })
  );
  lid.position.set(0.15, 0.35, 0.35);
  lid.rotation.x = -0.22; // Partially open
  group.add(lid);

  // Lid Ergonomic Handle
  const handle = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 0.03, 0.06),
    brushedMetalMat
  );
  handle.position.set(0.15, 0.42, 0.62);
  group.add(handle);

  // Dual Cell Holder Stage inside the compartment
  const cuvetteHolder = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.22, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.5, metalness: 0.7 })
  );
  cuvetteHolder.position.set(0.15, 0.12, 0.35);
  group.add(cuvetteHolder);

  // Sample Cuvette (Colored test solution)
  const sampleCuvetteOuter = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.36, 0.14),
    quartzGlassMat
  );
  sampleCuvetteOuter.position.set(0.05, 0.25, 0.35);
  group.add(sampleCuvetteOuter);

  const sampleLiquid = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.3, 0.11),
    sampleLiquidMat
  );
  sampleLiquid.position.set(0.05, 0.23, 0.35);
  group.add(sampleLiquid);
  interactiveMeshes.push({
    mesh: sampleCuvetteOuter,
    nameEn: 'Sample Cuvette (Analyte)',
    nameAr: 'كوفيت العينة التحليلية',
    componentId: 'uvvis_sample_cell',
  });

  // Reference Blank Cuvette (Clear solvent)
  const blankCuvetteOuter = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.36, 0.14),
    quartzGlassMat
  );
  blankCuvetteOuter.position.set(0.25, 0.25, 0.35);
  group.add(blankCuvetteOuter);

  const blankLiquid = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.3, 0.11),
    blankLiquidMat
  );
  blankLiquid.position.set(0.25, 0.23, 0.35);
  group.add(blankLiquid);
  interactiveMeshes.push({
    mesh: blankCuvetteOuter,
    nameEn: 'Reference Blank Cuvette (I0)',
    nameAr: 'كوفيت الشاهد المرجعي',
    componentId: 'uvvis_sample_cell',
  });

  // Optical Beam Indicator Lines
  const beamSample = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 0.7, 8),
    beamGlowMat
  );
  beamSample.rotation.z = Math.PI / 2;
  beamSample.position.set(0.05, 0.22, 0.35);
  group.add(beamSample);

  const beamBlank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.7, 8),
    beamGlowMat
  );
  beamBlank.rotation.z = Math.PI / 2;
  beamBlank.position.set(0.25, 0.22, 0.35);
  group.add(beamBlank);

  // 4. FRONT TOUCHSCREEN WORKSTATION DISPLAY
  const screenCanvas = createUvVisScreenCanvas();
  const screenTexture = new THREE.CanvasTexture(screenCanvas);
  screenTexture.generateMipmaps = true;

  const screenBezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.55, 0.06),
    darkTrimMat
  );
  screenBezel.position.set(0.72, 0.28, 0.35);
  screenBezel.rotation.x = -0.35; // Ergonomic upward tilt
  group.add(screenBezel);

  const screenDisplay = new THREE.Mesh(
    new THREE.PlaneGeometry(0.82, 0.47),
    new THREE.MeshStandardMaterial({
      map: screenTexture,
      roughness: 0.15,
      metalness: 0.1,
    })
  );
  screenDisplay.position.set(0.72, 0.285, 0.385);
  screenDisplay.rotation.x = -0.35;
  group.add(screenDisplay);
  interactiveMeshes.push({
    mesh: screenDisplay,
    nameEn: 'Touchscreen Spectral Interface',
    nameAr: 'شاشة اللمس ومعالجة الأطياف',
    componentId: 'uvvis_workstation',
  });

  // Soft power & zero baseline buttons
  const zeroBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 16), brushedMetalMat);
  zeroBtn.rotation.x = Math.PI / 2;
  zeroBtn.position.set(0.72, 0.02, 0.81);
  group.add(zeroBtn);

  const powerBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 16), ledGreen);
  powerBtn.rotation.x = Math.PI / 2;
  powerBtn.position.set(0.95, 0.02, 0.81);
  group.add(powerBtn);

  // Rear I/O & Exhaust Ports
  const rearPort = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.04), darkTrimMat);
  rearPort.position.set(0, 0, -chassisDepth / 2 - 0.01);
  group.add(rearPort);

  return {
    group,
    ledMaterials,
    interactiveMeshes,
    liquidMaterials,
    beamGlowMaterial: beamGlowMat,
  };
}
