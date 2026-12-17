// High-Fidelity Photorealistic Raman Spectrometer (Confocal, Dispersive & TRS) 3D Model Assembly
import * as THREE from 'three';
import { createBrushedMetalCanvas } from './labTextures';

export interface Raman3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  liquidMaterials: THREE.MeshPhysicalMaterial[];
  laserBeamGroup?: THREE.Group;
  microscopeTurret?: THREE.Group;
  screenMesh?: THREE.Mesh;
}

export function createRamanScreenCanvas(
  laserLine: string = '785 nm (Stabilized)',
  power: string = '120 mW (25%)',
  peakIdent: string = 'Paracetamol Form I (858, 1610 cm⁻¹)'
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Deep tech gradient background (cyber-rose / dark slate)
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#0a0a14');
  grad.addColorStop(1, '#180f1d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Holographic fine grid
  ctx.strokeStyle = 'rgba(244, 63, 94, 0.12)';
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
  ctx.fillStyle = 'rgba(244, 63, 94, 0.22)';
  ctx.fillRect(16, 12, 480, 38);
  ctx.fillStyle = '#fb7185';
  ctx.font = 'bold 15px "JetBrains Mono", monospace';
  ctx.fillText('DISPERSIVE CONFOCAL RAMAN SPECTROMETER', 26, 37);

  // Laser Status Indicator Pill
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.arc(460, 31, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 10px monospace';
  ctx.fillText('LASER LOCK', 386, 35);

  // Primary Metrics
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px "JetBrains Mono", monospace';
  ctx.fillText(laserLine, 28, 86);
  ctx.fillStyle = '#f43f5e';
  ctx.font = '11px sans-serif';
  ctx.fillText('EXCITATION SOURCE & STABILITY', 30, 104);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText(power, 290, 86);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '11px sans-serif';
  ctx.fillText('OPTICAL POWER ATTENUATION', 292, 104);

  // Identification Bar
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(26, 116, 460, 32);
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillText(`HQI: 99.4% · ${peakIdent}`, 36, 137);

  // Realistic Raman Spectrum Curve (Sharp Stokes peaks on low background)
  ctx.strokeStyle = '#f43f5e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  const ramanPoints: [number, number][] = [
    [26, 230],
    [50, 230],
    [70, 228],
    [85, 205], // Low frequency lattice phonon
    [95, 230],
    [130, 229],
    [155, 175], // Peak 1: 858 cm-1 ring breathing
    [165, 229],
    [200, 228],
    [220, 190], // Peak 2: 1237 cm-1 C-C stretch
    [230, 229],
    [250, 182], // Peak 3: 1324 cm-1
    [260, 229],
    [310, 160], // Peak 4: 1610 cm-1 C=C aromatic
    [325, 228],
    [338, 145], // Peak 5: 1648 cm-1 C=O amide I
    [350, 229],
    [400, 230],
    [430, 215], // C-H stretch region (~2930 cm-1)
    [445, 185],
    [455, 230],
    [486, 230],
  ];

  for (let i = 0; i < ramanPoints.length; i++) {
    const [x, y] = ramanPoints[i];
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Peak Annotations
  ctx.fillStyle = '#38bdf8';
  ctx.font = '9px monospace';
  ctx.fillText('858 cm⁻¹', 138, 168);
  ctx.fillText('1610 cm⁻¹', 290, 152);
  ctx.fillText('1648 cm⁻¹', 320, 138);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return canvas;
}

export function buildRealisticRaman(accentColor: string): Raman3DAssembly {
  const group = new THREE.Group();
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const liquidMaterials: THREE.MeshPhysicalMaterial[] = [];

  // =========================================================================
  // MATERIALS PALETTE (PREMIUM RESEARCH-GRADE MICROSCOPE SPECTROMETER)
  // =========================================================================
  const brushedTexture = new THREE.CanvasTexture(createBrushedMetalCanvas());
  brushedTexture.wrapS = THREE.RepeatWrapping;
  brushedTexture.wrapT = THREE.RepeatWrapping;

  const chassisDarkMat = new THREE.MeshStandardMaterial({
    color: 0x111622,
    roughness: 0.35,
    metalness: 0.75,
  });

  const chassisPlatinumMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.28,
    metalness: 0.85,
  });

  const opticalChromeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.12,
    metalness: 0.95,
  });

  const anodizedAccentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentColor || '#f43f5e'),
    roughness: 0.25,
    metalness: 0.88,
  });

  const laserShieldGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf59e0b, // Amber laser safety acrylic
    transparent: true,
    opacity: 0.42,
    roughness: 0.1,
    metalness: 0.1,
    transmission: 0.85,
    ior: 1.49,
  });

  const stageGraniteMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.7,
    metalness: 0.2,
  });

  // 1. BASE PLINTH WITH VIBRATION DAMPENING FEET
  const basePlinthGeo = new THREE.BoxGeometry(2.4, 0.14, 1.8);
  const basePlinth = new THREE.Mesh(basePlinthGeo, chassisDarkMat);
  basePlinth.position.set(0, 0.07, 0);
  basePlinth.castShadow = true;
  basePlinth.receiveShadow = true;
  group.add(basePlinth);

  // 4 Vibration Isolation Feet
  const footGeo = new THREE.CylinderGeometry(0.09, 0.11, 0.06, 12);
  const footPositions = [
    [-1.05, 0.03, -0.75],
    [1.05, 0.03, -0.75],
    [-1.05, 0.03, 0.75],
    [1.05, 0.03, 0.75],
  ];
  footPositions.forEach(([x, y, z]) => {
    const foot = new THREE.Mesh(footGeo, opticalChromeMat);
    foot.position.set(x, y, z);
    group.add(foot);
  });

  // 2. MAIN SPECTROGRAPH HOUSING (REAR / LEFT CHASSIS)
  const spectroBodyGeo = new THREE.BoxGeometry(1.4, 1.05, 1.6);
  const spectroBody = new THREE.Mesh(spectroBodyGeo, chassisPlatinumMat);
  spectroBody.position.set(-0.45, 0.67, 0);
  spectroBody.castShadow = true;
  spectroBody.receiveShadow = true;
  group.add(spectroBody);
  interactiveMeshes.push({
    mesh: spectroBody,
    nameEn: 'Czerny-Turner Spectrograph & Grating Turret',
    nameAr: 'مرسام الطيف ومحزوزات الحيود الهولوغرافية',
    componentId: 'raman_spectrograph',
  });

  // Cooling fins for TE-cooled CCD (rear)
  const heatSinkGroup = new THREE.Group();
  heatSinkGroup.position.set(-0.45, 0.75, -0.83);
  const finGeo = new THREE.BoxGeometry(0.9, 0.65, 0.015);
  for (let i = 0; i < 9; i++) {
    const fin = new THREE.Mesh(finGeo, chassisDarkMat);
    fin.position.set(0, 0, i * 0.03 - 0.12);
    heatSinkGroup.add(fin);
  }
  group.add(heatSinkGroup);
  interactiveMeshes.push({
    mesh: heatSinkGroup,
    nameEn: 'Deep-Depletion Thermoelectrically Cooled CCD Array (-70°C)',
    nameAr: 'كاشف CCD فائق الحساسية المبرد حرارياً (-70°C)',
    componentId: 'raman_detector',
  });

  // 3. CONFOCAL MICROSCOPE TOWER & LASER LAUNCH HEAD (RIGHT SIDE)
  const towerBaseGeo = new THREE.BoxGeometry(0.85, 1.35, 1.05);
  const towerBase = new THREE.Mesh(towerBaseGeo, chassisDarkMat);
  towerBase.position.set(0.68, 0.82, -0.15);
  towerBase.castShadow = true;
  group.add(towerBase);

  // Microscope Arm Arch
  const armArchGeo = new THREE.BoxGeometry(0.75, 0.45, 0.95);
  const armArch = new THREE.Mesh(armArchGeo, chassisPlatinumMat);
  armArch.position.set(0.68, 1.48, 0.1);
  group.add(armArch);

  // Confocal Objective Revolving Turret (Nosepiece)
  const turretGroup = new THREE.Group();
  turretGroup.position.set(0.68, 1.25, 0.35);
  const turretDiscGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.1, 12);
  const turretDisc = new THREE.Mesh(turretDiscGeo, opticalChromeMat);
  turretGroup.add(turretDisc);

  // 4 Objective Lenses with magnification color identification rings
  const objLensGeo = new THREE.CylinderGeometry(0.045, 0.055, 0.22, 12);
  const objColors = [
    { ring: 0xfacc15, label: '10x' }, // Yellow 10x
    { ring: 0x38bdf8, label: '20x' }, // Blue 20x
    { ring: 0x22c55e, label: '50x' }, // Green 50x
    { ring: 0xef4444, label: '100x' }, // Red 100x High-NA Confocal
  ];
  objColors.forEach((obj, idx) => {
    const angle = (idx * Math.PI) / 2;
    const objMesh = new THREE.Mesh(objLensGeo, opticalChromeMat);
    objMesh.position.set(Math.cos(angle) * 0.14, -0.14, Math.sin(angle) * 0.14);
    objMesh.rotation.x = 0.15 * Math.sin(angle);
    objMesh.rotation.z = -0.15 * Math.cos(angle);

    // Colored identification ring
    const ringGeo = new THREE.TorusGeometry(0.056, 0.008, 8, 16);
    const ringMat = new THREE.MeshStandardMaterial({ color: obj.ring, roughness: 0.2 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = 0.03;
    objMesh.add(ringMesh);

    turretGroup.add(objMesh);
  });
  group.add(turretGroup);
  interactiveMeshes.push({
    mesh: turretGroup,
    nameEn: 'Confocal Optical Microscope Objectives',
    nameAr: 'المجهر التباؤري وبرج العدسات الشيئية عالية الدقة',
    componentId: 'raman_confocal_optics',
  });

  // 4. MOTORIZED PRECISION XYZ MAPPING STAGE & TABLET HOLDER
  const stageBaseGeo = new THREE.BoxGeometry(0.72, 0.12, 0.72);
  const stageBase = new THREE.Mesh(stageBaseGeo, stageGraniteMat);
  stageBase.position.set(0.68, 0.52, 0.35);
  group.add(stageBase);

  // Motorized X-Y Slide Plate
  const slidePlateGeo = new THREE.BoxGeometry(0.58, 0.04, 0.58);
  const slidePlate = new THREE.Mesh(slidePlateGeo, opticalChromeMat);
  slidePlate.position.set(0.68, 0.6, 0.35);
  group.add(slidePlate);

  // Sample Holder & Intact Pharmaceutical Tablet
  const tabletHolderGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.03, 12);
  const tabletHolder = new THREE.Mesh(tabletHolderGeo, chassisDarkMat);
  tabletHolder.position.set(0.68, 0.635, 0.35);
  group.add(tabletHolder);

  // Intact Tablet (White coated USP sample)
  const tabletGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.035, 12);
  const tabletMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
  const tablet = new THREE.Mesh(tabletGeo, tabletMat);
  tablet.position.set(0.68, 0.665, 0.35);
  group.add(tablet);
  interactiveMeshes.push({
    mesh: tabletHolder,
    nameEn: 'Motorized Precision XYZ Stage & Sample Holder',
    nameAr: 'منصة العينات المجهرية الآلية XYZ وحامل الأقراص',
    componentId: 'raman_sampling_stage',
  });

  // 5. GLOWING COLLIMATED LASER BEAM (INTERACTIVE ACTIVE FOCUS)
  const laserBeamGroup = new THREE.Group();
  const beamGeo = new THREE.CylinderGeometry(0.008, 0.018, 0.42, 16);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xef4444, // 785 nm visualized as deep red/ruby beam
    transparent: true,
    opacity: 0.85,
  });
  const laserBeam = new THREE.Mesh(beamGeo, beamMat);
  laserBeam.position.set(0.68, 0.95, 0.49);
  laserBeamGroup.add(laserBeam);

  // Laser focal spot on tablet surface
  const spotGeo = new THREE.CircleGeometry(0.025, 14);
  const spotMat = new THREE.MeshBasicMaterial({
    color: 0xff0044,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide,
  });
  const spotMesh = new THREE.Mesh(spotGeo, spotMat);
  spotMesh.rotation.x = -Math.PI / 2;
  spotMesh.position.set(0.68, 0.685, 0.49);
  laserBeamGroup.add(spotMesh);

  group.add(laserBeamGroup);

  // 6. PROTECTIVE LASER SAFETY ENCLOSURE DOOR (AMBER ACRYLIC SHIELD)
  const shieldGeo = new THREE.BoxGeometry(0.78, 0.9, 0.02);
  const shieldDoor = new THREE.Mesh(shieldGeo, laserShieldGlassMat);
  shieldDoor.position.set(0.68, 0.95, 0.76);
  group.add(shieldDoor);

  const shieldFrameGeo = new THREE.BoxGeometry(0.82, 0.94, 0.03);
  const shieldFrame = new THREE.Mesh(
    shieldFrameGeo,
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, wireframe: true })
  );
  shieldFrame.position.set(0.68, 0.95, 0.76);
  group.add(shieldFrame);

  // 7. HIGH-RESOLUTION DIGITAL TOUCHSCREEN WORKSTATION
  const screenCanvas = createRamanScreenCanvas();
  const screenTexture = new THREE.CanvasTexture(screenCanvas);
  screenTexture.needsUpdate = true;

  const screenBezelGeo = new THREE.BoxGeometry(0.95, 0.58, 0.04);
  const screenBezel = new THREE.Mesh(screenBezelGeo, chassisDarkMat);
  screenBezel.position.set(-0.45, 0.72, 0.82);
  screenBezel.rotation.x = -0.12;
  group.add(screenBezel);

  const screenDisplayGeo = new THREE.PlaneGeometry(0.9, 0.52);
  const screenDisplayMat = new THREE.MeshBasicMaterial({
    map: screenTexture,
  });
  const screenMesh = new THREE.Mesh(screenDisplayGeo, screenDisplayMat);
  screenMesh.position.set(-0.45, 0.72, 0.842);
  screenMesh.rotation.x = -0.12;
  group.add(screenMesh);
  interactiveMeshes.push({
    mesh: screenMesh,
    nameEn: 'Chemometrics & 21 CFR Part 11 Workstation',
    nameAr: 'شاشة المحطة الكيمومترية والمطابقة الطيفية',
    componentId: 'raman_workstation',
  });

  // 8. FRONT ILLUMINATED MULTI-LASER STATUS LED BEACONS
  const laserColors = [0x22c55e, 0xef4444, 0x38bdf8]; // 532nm (Green), 785nm (Red), 1064nm (Blue)
  const laserLabels = ['532nm', '785nm', '1064nm'];
  laserColors.forEach((col, i) => {
    const ledGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.02, 16);
    const ledMat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: i === 1 ? 0.95 : 0.25, // 785nm active
      roughness: 0.1,
    });
    ledMaterials.push(ledMat);
    const ledMesh = new THREE.Mesh(ledGeo, ledMat);
    ledMesh.rotation.x = Math.PI / 2;
    ledMesh.position.set(-0.75 + i * 0.12, 0.22, 0.81);
    group.add(ledMesh);
  });
  interactiveMeshes.push({
    mesh: basePlinth,
    nameEn: 'Multi-Wavelength Single-Frequency Laser System',
    nameAr: 'نظام الليزر أحادي التردد (532 / 785 / 1064 nm)',
    componentId: 'raman_laser_source',
  });

  // 9. FIBER OPTIC TRS & HANDHELD PROBE LAUNCH PORTS
  const probePortGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.08, 12);
  const port1 = new THREE.Mesh(probePortGeo, opticalChromeMat);
  port1.rotation.x = Math.PI / 2;
  port1.position.set(-0.15, 0.22, 0.82);
  group.add(port1);

  const port2 = new THREE.Mesh(probePortGeo, opticalChromeMat);
  port2.rotation.x = Math.PI / 2;
  port2.position.set(0.02, 0.22, 0.82);
  group.add(port2);

  return {
    group,
    ledMaterials,
    interactiveMeshes,
    liquidMaterials,
    laserBeamGroup,
    microscopeTurret: turretGroup,
    screenMesh,
  };
}
