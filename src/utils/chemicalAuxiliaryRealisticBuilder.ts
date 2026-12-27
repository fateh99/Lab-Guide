// Photorealistic Procedural 3D Assemblies for Complementary Chemical Lab Devices:
// 1. Monitored 2–8 °C Pharmaceutical Quarantine Refrigerator (CH-RCV-01) - generic_pharma_refrigerator
// 2. Calibrated Non-Contact Infrared Cold-Chain Thermometer (CH-RCV-02) - generic_ir_thermometer
// 3. Borosilicate Glass Vacuum Desiccator (CH-DOC-01) - generic_vacuum_desiccator
// 4. Bipolar High-Frequency Anti-Static Ionizer (CH-BAL-07) - generic_antistatic_ionizer
// 5. NIST Digital Thermo-Hygrometer & Barometer (CH-BAL-08) - generic_thermo_hygrometer
// 6. PEM H₂ / PSA N₂ / Catalytic Zero-Air Gas Generator Stack (CH-CHR-05) - generic_gas_generator
import * as THREE from 'three';

export interface ChemicalAuxiliary3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
}

function createAuxiliaryScreenTexture(
  title: string,
  primaryVal: string,
  primaryUnit: string,
  secondaryLine1: string,
  secondaryLine2: string,
  statusBadge: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 340);
    grad.addColorStop(0, '#070b14');
    grad.addColorStop(1, '#111827');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 340);

    ctx.strokeStyle = 'rgba(20, 184, 166, 0.08)';
    ctx.lineWidth = 1;
    for (let y = 48; y < 340; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 46);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 44, 512, 3);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(title, 16, 30);

    ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
    ctx.fillRect(346, 10, 150, 26);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(346, 10, 150, 26);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 14px monospace';
    ctx.fillText(statusBadge, 356, 28);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 58px monospace';
    ctx.fillText(primaryVal, 22, 128);

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 26px monospace';
    ctx.fillText(primaryUnit, 290, 126);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.beginPath();
    ctx.moveTo(20, 160);
    ctx.lineTo(492, 160);
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 19px monospace';
    ctx.fillText(secondaryLine1, 22, 198);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px monospace';
    ctx.fillText(secondaryLine2, 22, 234);

    ctx.fillStyle = '#0b1120';
    ctx.fillRect(0, 272, 512, 68);
    const keys = ['LOG', 'MIN/MAX', 'MKT', 'ALARM', 'CAL'];
    keys.forEach((k, idx) => {
      const kx = 14 + idx * 98;
      ctx.fillStyle = idx === 0 ? accentHex : '#1e293b';
      ctx.fillRect(kx, 286, 90, 38);
      ctx.fillStyle = idx === 0 ? '#040b18' : '#e2e8f0';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(k, kx + 10, 310);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// -----------------------------------------------------------------------------
// 1. MONITORED 2–8 °C PHARMACEUTICAL QUARANTINE REFRIGERATOR (CH-RCV-01)
// -----------------------------------------------------------------------------
export function buildRealisticPharmaRefrigerator(accentColor: string): ChemicalAuxiliary3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.16 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.18, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x14b8a6, roughness: 0.28, metalness: 0.22 });
  const amberLiquidMat = new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.78, roughness: 0.15 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.06,
    metalness: 0.05,
    transmission: 0.65,
    ior: 1.5,
    depthWrite: false,
  });

  // Base Compressor Deck & Louvered Plenum
  const compressorDeck = new THREE.Group();
  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.36, 0.96), darkMat);
  basePlinth.position.set(0, 0.18, 0);
  compressorDeck.add(basePlinth);
  for (let i = -3; i <= 3; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, 0.03), steelMat);
    fin.position.set(i * 0.14, 0.18, 0.48);
    compressorDeck.add(fin);
  }
  const interiorBox = new THREE.Mesh(new THREE.BoxGeometry(1.14, 1.55, 0.88), bodyMat);
  interiorBox.position.set(0, 1.13, -0.02);
  compressorDeck.add(interiorBox);
  group.add(compressorDeck);
  interactiveMeshes.push({
    mesh: compressorDeck,
    nameEn: 'Inverter Compressor & Forced-Air Cooling Plenum',
    nameAr: 'الضاغط متغير السرعة ومنظومة التبريد القسري',
    componentId: 'fridge_compressor_evaporator',
  });

  // Top Header PID Controller & 21 CFR Part 11 Telemetry Screen
  const controllerGroup = new THREE.Group();
  const topHeader = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.28, 0.96), darkMat);
  topHeader.position.set(0, 2.04, 0);
  controllerGroup.add(topHeader);
  const topStrip = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.05, 0.97), tealMat);
  topStrip.position.set(0, 2.18, 0);
  controllerGroup.add(topStrip);

  const screenTex = createAuxiliaryScreenTexture(
    'PHARMA COLD 2-8C',
    '4.8',
    '°C',
    'GLYCOL: 4.9C  AIR: 4.7C',
    'PART 11 LOG: OK  BAT: 72h',
    'IN-RANGE',
    accentColor || '#14B8A6'
  );
  const hmiScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.20), new THREE.MeshBasicMaterial({ map: screenTex }));
  hmiScreen.position.set(0, 2.04, 0.486);
  controllerGroup.add(hmiScreen);

  const statusLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.024, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 1.6 })
  );
  statusLed.position.set(0.42, 2.04, 0.485);
  ledMaterials.push(statusLed.material);
  controllerGroup.add(statusLed);
  group.add(controllerGroup);
  interactiveMeshes.push({
    mesh: controllerGroup,
    nameEn: '21 CFR Part 11 PID Controller & 72h Backup',
    nameAr: 'متحكم PID ومسجل 21 CFR Part 11 والبطارية',
    componentId: 'fridge_pid_alarm_controller',
  });

  // Stainless Perforated Shelves + Sample Vials inside Cavity
  const shelvesGroup = new THREE.Group();
  [0.65, 1.00, 1.35, 1.68].forEach((sy, idx) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.025, 0.72), steelMat);
    shelf.position.set(0, sy, 0.06);
    shelvesGroup.add(shelf);
    // Quarantine sample trays & amber vials
    for (let vx = -0.34; vx <= 0.34; vx += 0.17) {
      const vial = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.11, 12),
        idx % 2 === 0 ? amberLiquidMat : new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.25 })
      );
      vial.position.set(vx, sy + 0.07, 0.16);
      shelvesGroup.add(vial);
    }
  });
  group.add(shelvesGroup);
  interactiveMeshes.push({
    mesh: shelvesGroup,
    nameEn: '304L Perforated Quarantine Shelves & Sample Trays',
    nameAr: 'الأرفف المثقبة 304L وأدراج عزل عينات التحفظ (Quarantine)',
    componentId: 'fridge_stainless_wire_shelves',
  });

  // Glycol Ballast Bottle + Dual PT100 Probe Assembly
  const glycolGroup = new THREE.Group();
  const glycolBottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.16, 16),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 })
  );
  glycolBottle.position.set(-0.34, 1.44, 0.24);
  glycolGroup.add(glycolBottle);
  const ptProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 10), steelMat);
  ptProbe.position.set(-0.34, 1.54, 0.24);
  glycolGroup.add(ptProbe);
  group.add(glycolGroup);
  interactiveMeshes.push({
    mesh: glycolGroup,
    nameEn: 'Dual PT100 Sensors & Glycerol Ballast Bottle',
    nameAr: 'مسبارا PT100 وقارورة الجلايكول المرجعية',
    componentId: 'fridge_glycol_pt100_probes',
  });

  // Triple-Glazed Glass Door Frame + Handle
  const doorGroup = new THREE.Group();
  const doorPane = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.44, 0.04), glassMat);
  doorPane.position.set(0, 1.13, 0.46);
  doorGroup.add(doorPane);
  const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.50, 0.05), darkMat);
  frameLeft.position.set(-0.55, 1.13, 0.46);
  doorGroup.add(frameLeft);
  const frameRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.50, 0.05), darkMat);
  frameRight.position.set(0.55, 1.13, 0.46);
  doorGroup.add(frameRight);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.48, 0.07), steelMat);
  handle.position.set(-0.48, 1.15, 0.52);
  doorGroup.add(handle);
  group.add(doorGroup);
  interactiveMeshes.push({
    mesh: doorGroup,
    nameEn: 'Heated Triple-Glazed Glass Door & Security Lock',
    nameAr: 'الباب الزجاجي الثلاثي المانع للتكثف والقفل',
    componentId: 'fridge_triple_glass_door',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 2. CALIBRATED NON-CONTACT INFRARED COLD-CHAIN THERMOMETER (CH-RCV-02)
// -----------------------------------------------------------------------------
export function buildRealisticIrThermometer(accentColor: string): ChemicalAuxiliary3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const shellMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.18 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.15 });
  const yellowGripMat = new THREE.MeshStandardMaterial({ color: 0x14b8a6, roughness: 0.38, metalness: 0.2 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.18, metalness: 0.9 });
  const germaniumMat = new THREE.MeshPhysicalMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.08 });

  // Ergonomic Grip + K-Type Reference Port & Calibration Dock Base
  const baseGripGroup = new THREE.Group();
  const cradleDock = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.10, 0.88), gripMat);
  cradleDock.position.set(0, 0.05, 0);
  baseGripGroup.add(cradleDock);

  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.82, 0.28), yellowGripMat);
  grip.position.set(0, 0.48, 0.06);
  grip.rotation.x = 0.22;
  baseGripGroup.add(grip);

  const triggerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.20, 0.14), gripMat);
  triggerBtn.position.set(0, 0.72, -0.09);
  baseGripGroup.add(triggerBtn);

  const kPort = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.06, 0.08), new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.3 }));
  kPort.position.set(0.13, 0.42, 0.08);
  baseGripGroup.add(kPort);
  group.add(baseGripGroup);
  interactiveMeshes.push({
    mesh: baseGripGroup,
    nameEn: 'Type-K Contact Port & Anti-Slip Ergonomic Handle',
    nameAr: 'مقبس مسبار التلامس Type-K والمقبض المريح',
    componentId: 'ir_k_type_probe_port',
  });

  // Main Barrel Housing + Thermopile Core
  const thermopileGroup = new THREE.Group();
  const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.82), shellMat);
  barrel.position.set(0, 1.02, -0.10);
  thermopileGroup.add(barrel);
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.74), gripMat);
  topTrim.position.set(0, 1.21, -0.10);
  thermopileGroup.add(topTrim);
  group.add(thermopileGroup);
  interactiveMeshes.push({
    mesh: thermopileGroup,
    nameEn: 'Bi-Sb Thermopile Detector & Ambient NTC Sensor',
    nameAr: 'كاشف الثيرموبيل الدقيق وحساس الحرارة المرجعية',
    componentId: 'ir_thermopile_detector',
  });

  // Front Germanium / Fresnel Optics Nose Cone
  const opticsGroup = new THREE.Group();
  const lensBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.12, 12), metalMat);
  lensBezel.rotation.x = Math.PI / 2;
  lensBezel.position.set(0, 1.02, -0.54);
  opticsGroup.add(lensBezel);
  const geLens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 12), germaniumMat);
  geLens.rotation.x = Math.PI / 2;
  geLens.position.set(0, 1.02, -0.59);
  opticsGroup.add(geLens);
  group.add(opticsGroup);
  interactiveMeshes.push({
    mesh: opticsGroup,
    nameEn: 'Germanium / Fresnel IR Bandpass Optics (12:1 D:S)',
    nameAr: 'عدسة الجرمانيوم / فرينل المجمّعة (12:1)',
    componentId: 'ir_germanium_optics',
  });

  // Coaxial Dual Laser Sighting Emitter + Beam Guide
  const laserGroup = new THREE.Group();
  const laserHousing = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.10), gripMat);
  laserHousing.position.set(0, 1.18, -0.50);
  laserGroup.add(laserHousing);
  const laserBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.42, 10),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 2.0 })
  );
  laserBeam.rotation.x = Math.PI / 2;
  laserBeam.position.set(0, 1.18, -0.76);
  ledMaterials.push(laserBeam.material);
  laserGroup.add(laserBeam);
  group.add(laserGroup);
  interactiveMeshes.push({
    mesh: laserGroup,
    nameEn: 'Dual Class-II Red Laser Boundary Sighting Optics',
    nameAr: 'التصويب الليزري المزدوج لتحديد بقعة القياس',
    componentId: 'ir_dual_laser_sighting',
  });

  // Rear Tilted Backlit Emissivity & Cold-Chain Alarm LCD
  const displayGroup = new THREE.Group();
  const rearBezel = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.28, 0.06), gripMat);
  rearBezel.position.set(0, 1.03, 0.32);
  rearBezel.rotation.x = -0.18;
  displayGroup.add(rearBezel);

  const irTex = createAuxiliaryScreenTexture(
    'IR COLD-CHAIN 12:1',
    '4.2',
    '°C',
    'EMISSIVITY: ε = 0.95',
    'MIN: 3.8C  MAX: 4.9C',
    '2-8C PASS',
    accentColor || '#14B8A6'
  );
  const irScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.21), new THREE.MeshBasicMaterial({ map: irTex }));
  irScreen.position.set(0, 1.03, 0.354);
  irScreen.rotation.x = -0.18;
  displayGroup.add(irScreen);
  group.add(displayGroup);
  interactiveMeshes.push({
    mesh: displayGroup,
    nameEn: 'Emissivity DSP & Backlit Excursion Alarm LCD',
    nameAr: 'شاشة ضبط الانبعاثية ε والإنذار الملون',
    componentId: 'ir_emissivity_mcu',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 3. BOROSILICATE GLASS VACUUM DESICCATOR (CH-DOC-01)
// -----------------------------------------------------------------------------
export function buildRealisticVacuumDesiccator(accentColor: string): ChemicalAuxiliary3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const boroMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.44,
    roughness: 0.06,
    metalness: 0.05,
    transmission: 0.72,
    ior: 1.47,
    depthWrite: false,
  });
  const frostedFlangeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf1f5f9,
    transparent: true,
    opacity: 0.85,
    roughness: 0.65,
  });
  const porcelainMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15, metalness: 0.04 });
  const silicaBlueMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35, metalness: 0.08 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.05 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.18, metalness: 0.9 });

  // Lower Desiccant Reservoir + Blue Indicating Silica Gel Granules
  const silicaGroup = new THREE.Group();
  const silicaBed = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.14, 12), silicaBlueMat);
  silicaBed.position.set(0, 0.11, 0);
  silicaGroup.add(silicaBed);
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    const rad = 0.22 + (i % 2) * 0.10;
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 8, 8),
      new THREE.MeshStandardMaterial({ color: i % 3 === 0 ? 0x3b82f6 : 0x1d4ed8, roughness: 0.3 })
    );
    bead.position.set(Math.cos(ang) * rad, 0.19, Math.sin(ang) * rad);
    silicaGroup.add(bead);
  }
  group.add(silicaGroup);
  interactiveMeshes.push({
    mesh: silicaGroup,
    nameEn: 'Self-Indicating Silica Gel / Molecular Sieve Bed',
    nameAr: 'طبقة السليكا جيل المؤشرة للرطوبة والمناخل الجزيئية',
    componentId: 'desc_indicating_desiccant',
  });

  // Perforated Glazed Porcelain Plate + Sample Crucibles & Reference Vial
  const porcelainGroup = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.035, 12), porcelainMat);
  plate.position.set(0, 0.44, 0);
  porcelainGroup.add(plate);
  [
    [-0.22, -0.14],
    [0.20, -0.12],
    [0.0, 0.22],
  ].forEach(([cx, cz]) => {
    const crucible = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.055, 0.11, 16), porcelainMat);
    crucible.position.set(cx, 0.51, cz);
    porcelainGroup.add(crucible);
  });
  group.add(porcelainGroup);
  interactiveMeshes.push({
    mesh: porcelainGroup,
    nameEn: 'Perforated Porcelain Support Plate & Crucibles',
    nameAr: 'الصفيحة الخزفية المثقبة والبوتقات المرجعية',
    componentId: 'desc_porcelain_plate',
  });

  // Precision Ground Flat Glass Flange Ring
  const flangeGroup = new THREE.Group();
  const lowerFlange = new THREE.Mesh(new THREE.TorusGeometry(0.60, 0.055, 8, 16), frostedFlangeMat);
  lowerFlange.rotation.x = Math.PI / 2;
  lowerFlange.position.set(0, 0.62, 0);
  flangeGroup.add(lowerFlange);
  const sealRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.60, 0.016, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.4 })
  );
  sealRing.rotation.x = Math.PI / 2;
  sealRing.position.set(0, 0.64, 0);
  flangeGroup.add(sealRing);
  group.add(flangeGroup);
  interactiveMeshes.push({
    mesh: flangeGroup,
    nameEn: 'Diamond-Lapped Flat Flange & Vacuum Silicone Seal',
    nameAr: 'الشفة الزجاجية المطحونة وحاشية الإحكام السيليكونية',
    componentId: 'desc_ground_flange_seal',
  });

  // Heavy-Wall Borosilicate 3.3 Bell Dome + Lower Vessel Wall
  const boroGroup = new THREE.Group();
  const lowerBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.40, 0.60, 12, 1, true), boroMat);
  lowerBowl.position.set(0, 0.32, 0);
  boroGroup.add(lowerBowl);
  const footRing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.06, 12), boroMat);
  footRing.position.set(0, 0.03, 0);
  boroGroup.add(footRing);
  const upperDome = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), boroMat);
  upperDome.position.set(0, 0.64, 0);
  boroGroup.add(upperDome);
  group.add(boroGroup);
  interactiveMeshes.push({
    mesh: boroGroup,
    nameEn: 'Annealed Borosilicate 3.3 Vacuum Chamber & Bell Dome',
    nameAr: 'القبة والقاعدة سميكة الجدران من البورسليكات 3.3',
    componentId: 'desc_borosilicate_dome',
  });

  // Top PTFE Vacuum Stopcock + Analog Bourdon Vacuum Gauge
  const stopcockGroup = new THREE.Group();
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.14, 12), boroMat);
  neck.position.set(0, 1.26, 0);
  stopcockGroup.add(neck);
  const ptfeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 12), ptfeMat);
  ptfeBody.position.set(0, 1.38, 0);
  stopcockGroup.add(ptfeBody);
  const teeHandle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.045), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.25 }));
  teeHandle.position.set(0, 1.48, 0);
  stopcockGroup.add(teeHandle);
  const sideBarb = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.18, 12), steelMat);
  sideBarb.rotation.z = Math.PI / 2;
  sideBarb.position.set(0.15, 1.38, 0);
  stopcockGroup.add(sideBarb);
  const vacGauge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 12), steelMat);
  vacGauge.rotation.x = Math.PI / 2;
  vacGauge.position.set(-0.14, 1.38, 0.08);
  stopcockGroup.add(vacGauge);
  const gaugeFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.09, 14),
    new THREE.MeshBasicMaterial({ color: 0x0f172a })
  );
  gaugeFace.position.set(-0.14, 1.38, 0.107);
  stopcockGroup.add(gaugeFace);
  const gaugeRing = new THREE.Mesh(
    new THREE.RingGeometry(0.06, 0.082, 14),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(accentColor || '#6366F1') })
  );
  gaugeRing.position.set(-0.14, 1.38, 0.109);
  stopcockGroup.add(gaugeRing);
  group.add(stopcockGroup);
  interactiveMeshes.push({
    mesh: stopcockGroup,
    nameEn: 'PTFE Vacuum Control Stopcock & Bourdon Gauge',
    nameAr: 'صمام التفريغ من التيفلون PTFE ومؤشر الضغط السالب',
    componentId: 'desc_ptfe_stopcock_gauge',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 4. BIPOLAR HIGH-FREQUENCY ANTI-STATIC IONIZER (CH-BAL-07)
// -----------------------------------------------------------------------------
export function buildRealisticAntistaticIonizer(accentColor: string): ChemicalAuxiliary3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const aluMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.28, metalness: 0.65 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.35 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.24, metalness: 0.25 });
  const tungstenMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.15, metalness: 0.95 });

  // Grounded ESD Aluminum Pedestal & Swivel Arm
  const chassisGroup = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.09, 0.72), darkMat);
  basePlate.position.set(0, 0.045, 0);
  chassisGroup.add(basePlate);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.56, 16), aluMat);
  stem.position.set(0, 0.37, -0.14);
  chassisGroup.add(stem);
  group.add(chassisGroup);
  interactiveMeshes.push({
    mesh: chassisGroup,
    nameEn: 'ESD-Grounded Aluminum Base & Articulated Stand',
    nameAr: 'القاعدة المؤرضة المبددة للشحنات وذراع التوجيه',
    componentId: 'ion_grounded_chassis',
  });

  // Balanced High-Frequency AC Power Module (±7 kV)
  const hvGroup = new THREE.Group();
  const psuHousing = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.26, 0.42), aluMat);
  psuHousing.position.set(0, 0.21, 0.08);
  hvGroup.add(psuHousing);
  const psuAccent = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.05, 0.44), cyanMat);
  psuAccent.position.set(0, 0.33, 0.08);
  hvGroup.add(psuAccent);
  group.add(hvGroup);
  interactiveMeshes.push({
    mesh: hvGroup,
    nameEn: 'Balanced High-Frequency Bipolar HV Module (±7 kV)',
    nameAr: 'وحدة التغذية عالية الجهد والتردد ثنائية القطب',
    componentId: 'ion_high_freq_ac_psu',
  });

  // Closed-Loop Ion Balance Feedback Status Bar
  const balanceGroup = new THREE.Group();
  const balBar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.10, 0.06), darkMat);
  balBar.position.set(0, 0.21, 0.30);
  balanceGroup.add(balBar);
  const okLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.025, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 1.7 })
  );
  okLed.position.set(-0.12, 0.21, 0.335);
  ledMaterials.push(okLed.material);
  balanceGroup.add(okLed);
  const hvLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.025, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x06b6d4, emissiveIntensity: 1.7 })
  );
  hvLed.position.set(0.12, 0.21, 0.335);
  ledMaterials.push(hvLed.material);
  balanceGroup.add(hvLed);
  group.add(balanceGroup);
  interactiveMeshes.push({
    mesh: balanceGroup,
    nameEn: 'Closed-Loop Ion Balance Monitor (±5 V Control)',
    nameAr: 'دارة مراقبة توازن الأيونات المغلقة (±5 V)',
    componentId: 'ion_balance_feedback_loop',
  });

  // Tilted Zero-Draft Diffusion Head & IR Optical Sensor
  const headGroup = new THREE.Group();
  const emitterHead = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.34, 0.24), darkMat);
  emitterHead.position.set(0, 0.78, 0.06);
  emitterHead.rotation.x = -0.22;
  headGroup.add(emitterHead);
  const irEye = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.03, 14),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: new THREE.Color(accentColor || '#06B6D4'), emissiveIntensity: 1.4 })
  );
  irEye.rotation.x = Math.PI / 2 - 0.22;
  irEye.position.set(0, 0.68, 0.19);
  headGroup.add(irEye);
  group.add(headGroup);
  interactiveMeshes.push({
    mesh: headGroup,
    nameEn: 'Zero-Draft Diffusion Nozzle & IR Trigger Sensor',
    nameAr: 'فوهة الانتشار الهادئة وحساس التقريب الضوئي IR',
    componentId: 'ion_laminar_nozzle_hood',
  });

  // 4 Recessed Tungsten Corona Discharge Needles + Glow Halos
  const needlesGroup = new THREE.Group();
  [-0.18, -0.06, 0.06, 0.18].forEach((nx) => {
    const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.06, 14), aluMat);
    shroud.rotation.x = Math.PI / 2 - 0.22;
    shroud.position.set(nx, 0.81, 0.17);
    needlesGroup.add(shroud);

    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.065, 10), tungstenMat);
    tip.rotation.x = Math.PI / 2 - 0.22;
    tip.position.set(nx, 0.80, 0.20);
    needlesGroup.add(tip);

    const corona = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.9, transparent: true, opacity: 0.75 })
    );
    corona.position.set(nx, 0.80, 0.225);
    ledMaterials.push(corona.material);
    needlesGroup.add(corona);
  });
  group.add(needlesGroup);
  interactiveMeshes.push({
    mesh: needlesGroup,
    nameEn: 'Pure Tungsten Bipolar Corona Emitter Needles',
    nameAr: 'إبر التفريغ الإكليلي من التنغستن النقي',
    componentId: 'ion_tungsten_emitters',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 5. NIST DIGITAL THERMO-HYGROMETER & BAROMETER (CH-BAL-08)
// -----------------------------------------------------------------------------
export function buildRealisticThermoHygrometer(accentColor: string): ChemicalAuxiliary3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.18 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.32 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.18, metalness: 0.88 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.25, metalness: 0.22 });

  // Main Display Console + Kickstand
  const displayGroup = new THREE.Group();
  const standBase = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.08, 0.66), darkMat);
  standBase.position.set(0, 0.04, 0);
  displayGroup.add(standBase);

  const housing = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.74, 0.16), bodyMat);
  housing.position.set(0, 0.45, 0);
  housing.rotation.x = -0.14;
  displayGroup.add(housing);

  const hygroTex = createAuxiliaryScreenTexture(
    'NIST METEO / BUOYANCY',
    '21.02',
    '°C',
    'RH: 49.4%   P: 1013.2 hPa',
    'RHO_AIR: 1.194 mg/cm3',
    'USP<41> OK',
    accentColor || '#06B6D4'
  );
  const lcdPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.56), new THREE.MeshBasicMaterial({ map: hygroTex }));
  lcdPlane.position.set(0, 0.45, 0.084);
  lcdPlane.rotation.x = -0.14;
  displayGroup.add(lcdPlane);

  const statusDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.022, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 1.5 })
  );
  statusDot.position.set(0.42, 0.76, 0.05);
  ledMaterials.push(statusDot.material);
  displayGroup.add(statusDot);
  group.add(displayGroup);
  interactiveMeshes.push({
    mesh: displayGroup,
    nameEn: 'Tri-Channel LCD Display & Out-of-Spec Strobe',
    nameAr: 'الشاشة ثلاثية القنوات ومنظومة التنبيه',
    componentId: 'hygro_buoyancy_display',
  });

  // External PT100 Platinum Temperature Probe Stem (Left Tower)
  const ptGroup = new THREE.Group();
  const ptSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.10, 14), darkMat);
  ptSocket.position.set(-0.34, 0.86, -0.02);
  ptGroup.add(ptSocket);
  const ptStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.28, 14), steelMat);
  ptStem.position.set(-0.34, 1.04, -0.02);
  ptGroup.add(ptStem);
  group.add(ptGroup);
  interactiveMeshes.push({
    mesh: ptGroup,
    nameEn: 'Class AA PT100 Platinum Temperature Probe',
    nameAr: 'مسبار الحرارة البلاتيني فئة AA من نوع PT100',
    componentId: 'hygro_pt100_rtd_sensor',
  });

  // Sintered Thin-Film Capacitive RH Cell (Right Tower)
  const rhGroup = new THREE.Group();
  const rhBase = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 14), cyanMat);
  rhBase.position.set(0.34, 0.85, -0.02);
  rhGroup.add(rhBase);
  const rhFilter = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 16), steelMat);
  rhFilter.position.set(0.34, 0.96, -0.02);
  rhGroup.add(rhFilter);
  group.add(rhGroup);
  interactiveMeshes.push({
    mesh: rhGroup,
    nameEn: 'Thin-Film Capacitive Relative Humidity Transducer',
    nameAr: 'حساس الرطوبة النسبية السعوي ذو الغشاء البوليمري',
    componentId: 'hygro_capacitive_rh_cell',
  });

  // Piezoresistive MEMS Barometric Pressure Intake Port (Center Top)
  const baroGroup = new THREE.Group();
  const baroCap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 16), darkMat);
  baroCap.position.set(0, 0.85, -0.02);
  baroGroup.add(baroCap);
  const baroPort = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 8, 18), cyanMat);
  baroPort.rotation.x = Math.PI / 2;
  baroPort.position.set(0, 0.89, -0.02);
  baroGroup.add(baroPort);
  group.add(baroGroup);
  interactiveMeshes.push({
    mesh: baroGroup,
    nameEn: 'MEMS Barometric Pressure Transducer (hPa)',
    nameAr: 'حساس الضغط الجوي البارومتري MEMS hPa',
    componentId: 'hygro_mems_barometer',
  });

  // Side 21 CFR Part 11 USB/Ethernet Logger & Air-Density Module
  const loggerGroup = new THREE.Group();
  const loggerPod = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.22), darkMat);
  loggerPod.position.set(0.58, 0.25, -0.04);
  loggerGroup.add(loggerPod);
  const portSlot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.10, 0.06), cyanMat);
  portSlot.position.set(0.66, 0.28, -0.04);
  loggerGroup.add(portSlot);
  group.add(loggerGroup);
  interactiveMeshes.push({
    mesh: loggerGroup,
    nameEn: '21 CFR Part 11 Data Logger & Air-Density Link',
    nameAr: 'مسجل البيانات ومخرج كثافة الهواء لبرنامج الموازين',
    componentId: 'hygro_air_density_logger',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 6. PEM H₂ / PSA N₂ / CATALYTIC ZERO-AIR GAS GENERATOR STACK (CH-CHR-05)
// -----------------------------------------------------------------------------
export function buildRealisticGasGenerator(accentColor: string): ChemicalAuxiliary3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.2 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32, metalness: 0.38 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3, metalness: 0.45 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.18, metalness: 0.9 });
  const blueWaterMat = new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.72, roughness: 0.1 });

  // Bottom Tier: PSA Dual-Tower Carbon Molecular Sieve N₂ Module
  const psaGroup = new THREE.Group();
  const psaBox = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.44, 0.86), slateMat);
  psaBox.position.set(0, 0.22, 0);
  psaGroup.add(psaBox);
  [-0.36, 0.36].forEach((tx) => {
    const sieveCol = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.36, 16), steelMat);
    sieveCol.position.set(tx, 0.22, 0.40);
    psaGroup.add(sieveCol);
  });
  group.add(psaGroup);
  interactiveMeshes.push({
    mesh: psaGroup,
    nameEn: 'Dual-Tower PSA Nitrogen Generator (99.9995%)',
    nameAr: 'مولد النيتروجين ثنائي الأعمدة بتقنية PSA',
    componentId: 'gasgen_psa_n2_sieves',
  });

  // Middle Tier: Heated Pt/Pd Catalytic Zero-Air Module
  const zeroAirGroup = new THREE.Group();
  const zeroBox = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.38, 0.82), whiteMat);
  zeroBox.position.set(0, 0.65, 0);
  zeroAirGroup.add(zeroBox);
  const catBand = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.05, 0.84),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.4 })
  );
  catBand.position.set(0, 0.82, 0);
  zeroAirGroup.add(catBand);
  group.add(zeroAirGroup);
  interactiveMeshes.push({
    mesh: zeroAirGroup,
    nameEn: 'Heated Pt/Pd Catalytic Zero-Air Oxidation Module',
    nameAr: 'المفاعل الحفازي للهواء الصفري Zero-Air (< 0.05 ppm)',
    componentId: 'gasgen_zero_air_catalyst',
  });

  // Top Tier: PEM Electrolytic H₂ Module + Deionized Water Reservoir Window
  const pemGroup = new THREE.Group();
  const pemBox = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.44, 0.80), whiteMat);
  pemBox.position.set(0, 1.09, 0);
  pemGroup.add(pemBox);
  const waterSight = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.30, 0.05), blueWaterMat);
  waterSight.position.set(-0.36, 1.09, 0.40);
  pemGroup.add(waterSight);
  group.add(pemGroup);
  interactiveMeshes.push({
    mesh: pemGroup,
    nameEn: 'PEM Electrolytic H₂ Cell & DI Water Tank',
    nameAr: 'خلية التحليل الكهربائي PEM لإنتاج الهيدروجين وخزان الماء',
    componentId: 'gasgen_pem_h2_cell',
  });

  // Side Nafion / Self-Regenerating Desiccant Dryer & Coalescing Filter Canisters
  const dryerGroup = new THREE.Group();
  [-0.64, -0.64].forEach((dx, di) => {
    const canister = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.44, 16), di === 0 ? steelMat : darkMat);
    canister.position.set(dx, 0.46 + di * 0.50, 0.10);
    dryerGroup.add(canister);
  });
  group.add(dryerGroup);
  interactiveMeshes.push({
    mesh: dryerGroup,
    nameEn: 'Nafion / PSA Moisture Dryers & 0.01 µm Traps',
    nameAr: 'مجففات الغاز ومصائد الرطوبة والزيت 0.01 µm',
    componentId: 'gasgen_moisture_desiccant',
  });

  // Front HMI Touch Controller & 316L Outlet Regulator Manifold
  const manifoldGroup = new THREE.Group();
  const hmiTex = createAuxiliaryScreenTexture(
    'GC GAS STACK UHP',
    '99.99999',
    '%H2',
    'H2:4.0bar  N2:5.5bar  ZA:4.5',
    'DEW:-76C   LEAK-GUARD: ON',
    'ONLINE',
    accentColor || '#0284C7'
  );
  const hmiFace = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.24), new THREE.MeshBasicMaterial({ map: hmiTex }));
  hmiFace.position.set(0.18, 1.09, 0.405);
  manifoldGroup.add(hmiFace);

  [0x0ea5e9, 0x10b981, 0xf59e0b].forEach((col, idx) => {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.08, 12), steelMat);
    port.rotation.z = Math.PI / 2;
    port.position.set(0.58, 0.35 + idx * 0.34, 0.14);
    manifoldGroup.add(port);
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 10, 10),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.6 })
    );
    led.position.set(0.46, 0.65, 0.415);
    if (idx === 1) led.position.y = 1.09;
    if (idx === 2) led.position.y = 0.22;
    ledMaterials.push(led.material);
    manifoldGroup.add(led);
  });
  group.add(manifoldGroup);
  interactiveMeshes.push({
    mesh: manifoldGroup,
    nameEn: 'Auto Leak-Shutoff 316L Manifold & Touch HMI',
    nameAr: 'موزع 316L المانع للتسرب وشاشة التحكم',
    componentId: 'gasgen_pressure_safety_manifold',
  });

  return { group, ledMaterials, interactiveMeshes };
}
