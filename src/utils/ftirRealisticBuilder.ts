// High-Fidelity Photorealistic FTIR (Fourier Transform Infrared) Spectrometer 3D Model Assembly
import * as THREE from 'three';
import { createBrushedMetalCanvas } from './labTextures';

export interface Ftir3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  liquidMaterials: THREE.MeshPhysicalMaterial[];
  laserBeamMaterial?: THREE.MeshStandardMaterial;
  clampArmGroup?: THREE.Group;
}

export function createFtirScreenCanvas(
  resolution: string = '4.0 cm⁻¹',
  scans: string = '32 Scans',
  peakIdent: string = 'C=O Carbonyl (1715 cm⁻¹)'
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Dark violet-slate technical gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#0a0918');
  grad.addColorStop(1, '#1a1438');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Digital grid
  ctx.strokeStyle = 'rgba(168, 85, 247, 0.15)';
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
  ctx.fillStyle = 'rgba(168, 85, 247, 0.25)';
  ctx.fillRect(16, 12, 480, 38);
  ctx.fillStyle = '#c084fc';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillText('FOURIER TRANSFORM INFRARED (FTIR-ATR)', 26, 37);

  // Laser lock status
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(460, 31, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f87171';
  ctx.font = 'bold 10px monospace';
  ctx.fillText('He-Ne LOCK', 400, 35);

  // Spectral Details
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px "JetBrains Mono", monospace';
  ctx.fillText('4000 - 400 cm⁻¹', 30, 88);
  ctx.fillStyle = '#a855f7';
  ctx.font = '12px sans-serif';
  ctx.fillText('MID-INFRARED SPECTRUM', 32, 106);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText(resolution, 280, 86);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px sans-serif';
  ctx.fillText('SPECTRAL RESOLUTION', 282, 104);

  // Peak Identification Box
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(30, 118, 452, 34);
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.fillText(`IDENTIFIED: ${peakIdent}`, 40, 140);

  // Classic FTIR Spectrum Curve (Transmittance % with deep functional peaks)
  ctx.strokeStyle = '#e879f9';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  const ftirPoints = [
    [32, 175],
    [65, 175],
    [85, 215], // O-H broad stretch
    [105, 210],
    [125, 175],
    [155, 176],
    [185, 174],
    [205, 195], // C-H stretch (2950 cm-1)
    [215, 205],
    [225, 175],
    [265, 175],
    [290, 235], // Strong C=O Carbonyl stretch (1715 cm-1)
    [310, 175],
    [340, 178],
    [360, 210], // C-O stretch
    [380, 176],
    [410, 205], // Fingerprint region
    [430, 190],
    [460, 220],
    [480, 180]
  ];
  ftirPoints.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();

  // Highlight Carbonyl Peak
  ctx.fillStyle = '#f43f5e';
  ctx.beginPath();
  ctx.arc(290, 235, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fda4af';
  ctx.font = '10px monospace';
  ctx.fillText('1715 cm⁻¹', 270, 250);

  // Footer status
  ctx.fillStyle = '#94a3b8';
  ctx.font = '10px monospace';
  ctx.fillText(`ATR: DIAMOND | DETECTOR: DLATGS | S/N: 55,000:1 | ${scans}`, 30, 250);

  return canvas;
}

export function buildRealisticFtir(accentColorHex: string = '#8b5cf6'): Ftir3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];

  const metalCanvas = createBrushedMetalCanvas();
  const metalTexture = new THREE.CanvasTexture(metalCanvas);
  metalTexture.wrapS = THREE.RepeatWrapping;
  metalTexture.wrapT = THREE.RepeatWrapping;
  metalTexture.repeat.set(2, 2);

  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x1e1b4b,
    roughness: 0.35,
    metalness: 0.25,
  });

  const topCoverMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.25,
    metalness: 0.35,
  });

  const brushedMetalMat = new THREE.MeshStandardMaterial({
    color: 0xd8b4fe,
    map: metalTexture,
    roughness: 0.25,
    metalness: 0.88,
  });

  const diamondMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.9,
    roughness: 0.02,
    transmission: 0.92,
    ior: 2.42, // True diamond optical index
    thickness: 0.4,
  });

  const laserRedMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 2.2,
    transparent: true,
    opacity: 0.8,
  });

  const ledPurple = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0xa855f7,
    emissiveIntensity: 1.8,
  });
  ledMaterials.push(ledPurple);

  const ledGreen = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 1.6,
  });
  ledMaterials.push(ledGreen);

  // 1. MAIN FTIR CONSOLE CHASSIS
  const width = 2.2;
  const height = 0.9;
  const depth = 1.7;

  const mainBody = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    chassisMat
  );
  mainBody.position.set(0, 0, 0);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  group.add(mainBody);
  interactiveMeshes.push({
    mesh: mainBody,
    nameEn: 'FTIR Spectrometer Sealed Enclosure',
    nameAr: 'هيكل جهاز مطياف الأشعة تحت الحمراء المحكم',
  });

  // Top Aerodynamic Inset Trim
  const topCover = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.08, 0.08, depth - 0.08),
    topCoverMat
  );
  topCover.position.set(0, height / 2 + 0.04, 0);
  group.add(topCover);

  // 2. DIAMOND ATR SAMPLING MODULE (Front Left Prominent Feature)
  const atrWell = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.35, 0.75),
    new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.4, metalness: 0.5 })
  );
  atrWell.position.set(-0.55, 0.25, 0.45);
  group.add(atrWell);
  interactiveMeshes.push({
    mesh: atrWell,
    nameEn: 'Attenuated Total Reflectance (ATR) Stage',
    nameAr: 'وحدة الانعكاس الكلي المخفف (ATR)',
    componentId: 'ftir_atr_stage',
  });

  // Circular Diamond Crystal Mount Disc
  const crystalPlate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.2, 0.04, 12),
    brushedMetalMat
  );
  crystalPlate.position.set(-0.55, 0.44, 0.45);
  group.add(crystalPlate);

  // Centered Monolithic Diamond Crystal
  const diamondCrystal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.05, 0.03, 16),
    diamondMat
  );
  diamondCrystal.position.set(-0.55, 0.465, 0.45);
  group.add(diamondCrystal);
  interactiveMeshes.push({
    mesh: diamondCrystal,
    nameEn: 'Monolithic Diamond ATR Crystal (1 µm dp)',
    nameAr: 'بلورة الألماس المتجانسة للقياس المباشر',
    componentId: 'ftir_atr_stage',
  });

  // ATR High-Pressure Clamp Arm Assembly
  const clampArmGroup = new THREE.Group();
  clampArmGroup.position.set(-0.55, 0.45, 0.25);
  group.add(clampArmGroup);

  // Vertical pivot pillar
  const pivotPillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.06, 0.45, 12),
    brushedMetalMat
  );
  pivotPillar.position.set(0, 0.22, 0);
  clampArmGroup.add(pivotPillar);

  // Overhanging Pressure Arm
  const armBoom = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.08, 0.35),
    brushedMetalMat
  );
  armBoom.position.set(0, 0.42, 0.12);
  clampArmGroup.add(armBoom);

  // Slip-Clutch Pressure Knob on Top
  const pressureKnob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, 0.08, 12),
    new THREE.MeshStandardMaterial({ color: 0x3b0764, roughness: 0.3 })
  );
  pressureKnob.position.set(0, 0.5, 0.22);
  clampArmGroup.add(pressureKnob);

  // Pressure Tip Foot resting slightly above the crystal
  const pressureTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.02, 0.12, 16),
    brushedMetalMat
  );
  pressureTip.position.set(0, 0.34, 0.22);
  clampArmGroup.add(pressureTip);

  // 3. INTERNAL MICHELSON INTERFEROMETER INSPECTION WINDOW
  const windowFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.45, 0.04),
    topCoverMat
  );
  windowFrame.position.set(-0.55, 0.1, -0.6);
  group.add(windowFrame);

  const windowGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(0.55, 0.35),
    new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
      roughness: 0.1,
      transmission: 0.9,
    })
  );
  windowGlass.position.set(-0.55, 0.1, -0.62);
  group.add(windowGlass);

  // He-Ne Reference Laser Beam Indicator (Red luminous line)
  const laserBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.5, 8),
    laserRedMat
  );
  laserBeam.rotation.x = Math.PI / 2;
  laserBeam.position.set(-0.55, 0.1, -0.65);
  group.add(laserBeam);
  interactiveMeshes.push({
    mesh: windowFrame,
    nameEn: 'Michelson Interferometer Compartment',
    nameAr: 'مقياس التداخل مايكلسون',
    componentId: 'ftir_interferometer',
  });

  // 4. FRONT TOUCHSCREEN INTERFACE WITH FTIR SPECTRUM
  const screenCanvas = createFtirScreenCanvas();
  const screenTexture = new THREE.CanvasTexture(screenCanvas);
  screenTexture.generateMipmaps = true;

  const screenBezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.6, 0.06),
    topCoverMat
  );
  screenBezel.position.set(0.55, 0.25, 0.4);
  screenBezel.rotation.x = -0.32;
  group.add(screenBezel);

  const screenDisplay = new THREE.Mesh(
    new THREE.PlaneGeometry(0.88, 0.52),
    new THREE.MeshStandardMaterial({
      map: screenTexture,
      roughness: 0.15,
      metalness: 0.1,
    })
  );
  screenDisplay.position.set(0.55, 0.255, 0.435);
  screenDisplay.rotation.x = -0.32;
  group.add(screenDisplay);
  interactiveMeshes.push({
    mesh: screenDisplay,
    nameEn: 'FFT Data Station & Library Matcher',
    nameAr: 'محطة فورييه ومطابقة المكتبة الطيفية',
    componentId: 'ftir_workstation',
  });

  // Power & Purge Status LEDs
  const purgeLed = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 10), ledPurple);
  purgeLed.position.set(0.3, 0.05, 0.86);
  group.add(purgeLed);

  const laserStatusLed = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 10), laserRedMat);
  laserStatusLed.position.set(0.4, 0.05, 0.86);
  group.add(laserStatusLed);

  const systemStatusLed = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 10), ledGreen);
  systemStatusLed.position.set(0.5, 0.05, 0.86);
  group.add(systemStatusLed);

  // Desiccant Inspection Indicator (Humidity blue/pink indicator window)
  const desiccantWindow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.02, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2 })
  );
  desiccantWindow.rotation.x = Math.PI / 2;
  desiccantWindow.position.set(0.85, 0.05, 0.86);
  group.add(desiccantWindow);

  return {
    group,
    ledMaterials,
    interactiveMeshes,
    liquidMaterials,
    laserBeamMaterial: laserRedMat,
    clampArmGroup,
  };
}
