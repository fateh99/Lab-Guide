// Photorealistic Procedural 3D Assemblies for Elemental, Nitrogen & Ashing Suite (CH-ROOM-08):
// 1. Dumas Nitrogen / Protein Combustion Analyzer (CH-ELM-01) - generic_dumas_analyzer
// 2. Kjeldahl Acid Digestion & Steam Distillation System (CH-ELM-02) - generic_kjeldahl_system
// 3. High-Temperature 1000°C Programmable Muffle Furnace (CH-ELM-03) - generic_muffle_furnace
// 4. Closed-Vessel Microwave Acid Digestion System (CH-ELM-04) - generic_microwave_digester
import * as THREE from 'three';

export interface ElementalAshing3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  rotatingPart?: THREE.Object3D;
}

function createElementalScreenTexture(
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

    ctx.strokeStyle = 'rgba(249, 115, 22, 0.08)';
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
    const keys = ['RUN', 'RAMP', 'CALIB', 'TCD/PID', 'VENT'];
    keys.forEach((k, idx) => {
      const kx = 14 + idx * 98;
      ctx.fillStyle = idx === 1 ? accentHex : '#1e293b';
      ctx.fillRect(kx, 286, 90, 38);
      ctx.fillStyle = idx === 1 ? '#040b18' : '#e2e8f0';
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
// 1. DUMAS NITROGEN / PROTEIN COMBUSTION ANALYZER (CH-ELM-01)
// -----------------------------------------------------------------------------
export function buildRealisticDumasAnalyzer(accentColor: string): ElementalAshing3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.18 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.18, metalness: 0.88 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.25, metalness: 0.3 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.22, metalness: 0.85 });
  const quartzMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.45,
    roughness: 0.08,
    depthWrite: false,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 1.45,
    roughness: 0.25,
  });
  ledMaterials.push(glowMat);

  // A. Main Base & TCD Console Chassis (dumas_tcd_detector)
  const tcdGroup = new THREE.Group();
  group.add(tcdGroup);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.14, 1.38), darkSlateMat);
  plinth.position.set(0, 0.07, 0);
  plinth.castShadow = true;
  tcdGroup.add(plinth);

  const mainChassis = new THREE.Mesh(new THREE.BoxGeometry(2.10, 0.82, 1.32), bodyMat);
  mainChassis.position.set(0, 0.55, 0);
  mainChassis.castShadow = true;
  tcdGroup.add(mainChassis);

  const topDeck = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.08, 1.35), darkSlateMat);
  topDeck.position.set(0, 0.99, 0);
  tcdGroup.add(topDeck);

  // TCD Insulated Block on Right Front + Live OLED Screen
  const tcdBlock = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.34), steelMat);
  tcdBlock.position.set(0.68, 0.42, 0.52);
  tcdGroup.add(tcdBlock);

  const screenBezel = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.48, 0.06), darkSlateMat);
  screenBezel.position.set(0.54, 0.72, 0.67);
  screenBezel.rotation.x = -0.14;
  tcdGroup.add(screenBezel);

  const screenTex = createElementalScreenTexture(
    'DUMAS N2 COMBUSTION',
    '14.28%',
    'Total N',
    'Protein: 89.25% (N×6.25)',
    'Furnace: 1020°C | He: 120 mL/m',
    'TCD READY',
    accentColor || '#0284c7'
  );
  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.42),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  screenMesh.position.set(0.54, 0.72, 0.703);
  screenMesh.rotation.x = -0.14;
  tcdGroup.add(screenMesh);

  interactiveMeshes.push({
    mesh: tcdGroup,
    componentId: 'dumas_tcd_detector',
    nameEn: 'Thermostatted Dual-Filament TCD Detector & Console',
    nameAr: 'كاشف الناقلية الحرارية TCD واللوحة الرقمية',
  });

  // B. High-Temperature Quartz Flash Combustion Reactor Tower (dumas_combustion_reactor)
  const reactorGroup = new THREE.Group();
  group.add(reactorGroup);

  const furnaceJacket = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.88, 12), cyanMat);
  furnaceJacket.position.set(-0.66, 1.45, -0.05);
  furnaceJacket.castShadow = true;
  reactorGroup.add(furnaceJacket);

  const quartzTube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.02, 12), quartzMat);
  quartzTube.position.set(-0.66, 1.48, -0.05);
  reactorGroup.add(quartzTube);

  const combustionGlowCore = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.42, 16), glowMat);
  combustionGlowCore.position.set(-0.66, 1.42, -0.05);
  reactorGroup.add(combustionGlowCore);

  const flangeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.07, 12), steelMat);
  flangeTop.position.set(-0.66, 1.92, -0.05);
  reactorGroup.add(flangeTop);

  interactiveMeshes.push({
    mesh: reactorGroup,
    componentId: 'dumas_combustion_reactor',
    nameEn: '1050 °C Quartz Flash Combustion Furnace',
    nameAr: 'فرن الاحتراق الفلاشي الكوارتزي (1050 °C)',
  });

  // C. Purgeable 30-Position Rotary Autosampler Carousel (dumas_autosampler_carousel)
  const autoGroup = new THREE.Group();
  autoGroup.position.set(-0.66, 2.08, -0.05);
  group.add(autoGroup);

  const carouselBase = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.08, 12), darkSlateMat);
  autoGroup.add(carouselBase);

  const rotatingDisc = new THREE.Group();
  rotatingDisc.position.y = 0.07;
  autoGroup.add(rotatingDisc);

  const rotorPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 12), steelMat);
  rotatingDisc.add(rotorPlate);

  // 16 visible pressed tin capsules arranged radially
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const r = 0.32;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.06, 10), steelMat);
    cap.position.set(Math.cos(angle) * r, 0.05, Math.sin(angle) * r);
    rotatingDisc.add(cap);
  }

  const clearLid = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.14, 12), quartzMat);
  clearLid.position.y = 0.08;
  autoGroup.add(clearLid);

  interactiveMeshes.push({
    mesh: autoGroup,
    componentId: 'dumas_autosampler_carousel',
    nameEn: 'Purgeable Rotary Autosampler Carousel',
    nameAr: 'القرص الدوار الآلي للعينات المعزول بالهيليوم',
  });

  // D. Copper Reduction Column (800 °C) (dumas_reduction_scrubber)
  const redGroup = new THREE.Group();
  group.add(redGroup);

  const redTower = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.22, 0.72, 12), darkSlateMat);
  redTower.position.set(-0.02, 1.38, -0.08);
  redTower.castShadow = true;
  redGroup.add(redTower);

  const copperFill = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.78, 16), copperMat);
  copperFill.position.set(-0.02, 1.40, -0.08);
  redGroup.add(copperFill);

  const bridgePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.68, 10), steelMat);
  bridgePipe.rotation.z = Math.PI / 2;
  bridgePipe.position.set(-0.34, 1.82, -0.06);
  redGroup.add(bridgePipe);

  interactiveMeshes.push({
    mesh: redGroup,
    componentId: 'dumas_reduction_scrubber',
    nameEn: '800 °C Copper Reduction Reactor & Scrubber',
    nameAr: 'عمود الاختزال النحاسي الساخن ومصائد الكبريت',
  });

  // E. Peltier Condenser & Dual H2O / CO2 Chemical Trap Columns (dumas_water_co2_traps)
  const trapGroup = new THREE.Group();
  group.add(trapGroup);

  const trapRack = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.10, 0.42), darkSlateMat);
  trapRack.position.set(0.62, 1.07, -0.06);
  trapGroup.add(trapRack);

  const anhydroneMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.45 });
  const ascariteMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.55 });

  [
    { tx: 0.44, mat: anhydroneMat },
    { tx: 0.74, mat: ascariteMat },
  ].forEach((t) => {
    const colGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.52, 16), quartzMat);
    colGlass.position.set(t.tx, 1.38, -0.06);
    trapGroup.add(colGlass);

    const packing = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.44, 14), t.mat);
    packing.position.set(t.tx, 1.38, -0.06);
    trapGroup.add(packing);

    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 16), cyanMat);
    capTop.position.set(t.tx, 1.66, -0.06);
    trapGroup.add(capTop);
  });

  interactiveMeshes.push({
    mesh: trapGroup,
    componentId: 'dumas_water_co2_traps',
    nameEn: 'Peltier Condenser & H2O / CO2 Chemical Traps',
    nameAr: 'مكثف الرطوبة وأعمدة امتصاص بخار الماء و CO2',
  });

  return { group, ledMaterials, interactiveMeshes, rotatingPart: rotatingDisc };
}

// -----------------------------------------------------------------------------
// 2. KJELDAHL ACID DIGESTION & STEAM DISTILLATION SYSTEM (CH-ELM-02)
// -----------------------------------------------------------------------------
export function buildRealisticKjeldahlSystem(accentColor: string): ElementalAshing3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.16 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.4 });
  const steel316Mat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.18, metalness: 0.88 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.28, metalness: 0.25 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.48,
    roughness: 0.06,
    depthWrite: false,
  });
  const digestGreenMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.2, transparent: true, opacity: 0.82 });
  const boricPinkMat = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.22, transparent: true, opacity: 0.78 });
  const heatGlow = new THREE.MeshStandardMaterial({
    color: 0xfb923c,
    emissive: 0xea580c,
    emissiveIntensity: 1.3,
  });
  ledMaterials.push(heatGlow);

  // A. Left Side: 6-Position Aluminum/IR Block Digester (kjeldahl_infrared_block_digester)
  const blockGroup = new THREE.Group();
  group.add(blockGroup);

  const digesterChassis = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.34, 0.92), darkSlateMat);
  digesterChassis.position.set(-0.78, 0.17, 0);
  digesterChassis.castShadow = true;
  blockGroup.add(digesterChassis);

  const heaterBlock = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.26, 0.76), steel316Mat);
  heaterBlock.position.set(-0.78, 0.46, 0);
  blockGroup.add(heaterBlock);

  const blockGlowTrim = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.04, 0.78), heatGlow);
  blockGlowTrim.position.set(-0.78, 0.59, 0);
  blockGroup.add(blockGlowTrim);

  interactiveMeshes.push({
    mesh: blockGroup,
    componentId: 'kjeldahl_infrared_block_digester',
    nameEn: '6-Position Block Digester (420 °C)',
    nameAr: 'كتلة الهضم الحراري سداسية الخانات (420 °C)',
  });

  // B. 250 mL Borosilicate Digestion Flasks & Glass Exhaust Manifold (kjeldahl_borosilicate_tubes)
  const tubesGroup = new THREE.Group();
  group.add(tubesGroup);

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const tx = -1.06 + col * 0.28;
      const tz = -0.18 + row * 0.36;
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.72, 16), glassMat);
      tube.position.set(tx, 0.92, tz);
      tubesGroup.add(tube);

      const digestLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.18, 14), digestGreenMat);
      digestLiq.position.set(tx, 0.68, tz);
      tubesGroup.add(digestLiq);

      const vitonCone = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.06, 14), darkSlateMat);
      vitonCone.position.set(tx, 1.29, tz);
      tubesGroup.add(vitonCone);
    }
  }

  const exhaustManifold = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.10, 0.56), glassMat);
  exhaustManifold.position.set(-0.78, 1.36, 0);
  tubesGroup.add(exhaustManifold);

  interactiveMeshes.push({
    mesh: tubesGroup,
    componentId: 'kjeldahl_borosilicate_tubes',
    nameEn: '250 mL Borosilicate Digestion Tubes & Suction Manifold',
    nameAr: 'أنابيب الهضم البوروسيليكات وغطاء الشفط الزجاجي',
  });

  // C. Center: Two-Stage Neutralizing Acid Fume Scrubber (kjeldahl_acid_fume_scrubber)
  const scrubGroup = new THREE.Group();
  group.add(scrubGroup);

  const scrubBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.76, 0.72), darkSlateMat);
  scrubBase.position.set(-0.02, 0.38, -0.04);
  scrubBase.castShadow = true;
  scrubGroup.add(scrubBase);

  const naohTank = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.44, 12), glassMat);
  naohTank.position.set(-0.02, 0.98, 0.04);
  scrubGroup.add(naohTank);

  const naohFluid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.13, 0.28, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 })
  );
  naohFluid.position.set(-0.02, 0.90, 0.04);
  scrubGroup.add(naohFluid);

  const connectTube = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.58, 10), orangeMat);
  connectTube.rotation.z = Math.PI / 2;
  connectTube.position.set(-0.36, 1.28, 0);
  scrubGroup.add(connectTube);

  interactiveMeshes.push({
    mesh: scrubGroup,
    componentId: 'kjeldahl_acid_fume_scrubber',
    nameEn: 'Two-Stage Acid Fume Scrubber (NaOH & Carbon)',
    nameAr: 'وحدة معادلة أبخرة الأحماض (NaOH والكربون)',
  });

  // D. Right Side: Automated Steam Distillation Unit (kjeldahl_steam_distillation_unit)
  const distGroup = new THREE.Group();
  group.add(distGroup);

  const distChassis = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.38, 0.88), bodyMat);
  distChassis.position.set(0.76, 0.69, -0.04);
  distChassis.castShadow = true;
  distGroup.add(distChassis);

  const headerCap = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.22, 0.90), darkSlateMat);
  headerCap.position.set(0.76, 1.46, -0.04);
  distGroup.add(headerCap);

  const screenTex = createElementalScreenTexture(
    'KJELDAHL DISTILLER',
    '4m 15s',
    'STEAM 85%',
    'NaOH Dose: 60 mL | H2O: 50 mL',
    'USP <461> Recovery: 99.7%',
    'SAFE LOCK',
    accentColor || '#f97316'
  );
  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.28),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  screenMesh.position.set(0.76, 1.46, 0.415);
  distGroup.add(screenMesh);

  // Distillation Tube + Splash Head + Coiled Glass Condenser
  const safetyDoor = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.72, 0.03), glassMat);
  safetyDoor.position.set(0.60, 0.72, 0.41);
  distGroup.add(safetyDoor);

  const activeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.56, 16), glassMat);
  activeTube.position.set(0.58, 0.66, 0.24);
  distGroup.add(activeTube);

  const splashHead = new THREE.Mesh(new THREE.SphereGeometry(0.10, 12, 10), glassMat);
  splashHead.position.set(0.58, 1.12, 0.24);
  distGroup.add(splashHead);

  const condenserJacket = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.52, 16), glassMat);
  condenserJacket.position.set(0.94, 0.96, 0.24);
  distGroup.add(condenserJacket);

  interactiveMeshes.push({
    mesh: distGroup,
    componentId: 'kjeldahl_steam_distillation_unit',
    nameEn: 'Automated Steam Distillation Unit & Condenser',
    nameAr: 'وحدة التقطير بالبخار الآلية والمكثف الزجاجي',
  });

  // E. Boric Acid Erlenmeyer Receiver Flask (kjeldahl_boric_receiver_titration)
  const recvGroup = new THREE.Group();
  group.add(recvGroup);

  const recvTray = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.32), steel316Mat);
  recvTray.position.set(0.94, 0.22, 0.24);
  recvGroup.add(recvTray);

  const erlenmeyer = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.14, 0.28, 12), glassMat);
  erlenmeyer.position.set(0.94, 0.39, 0.24);
  recvGroup.add(erlenmeyer);

  const boricAcidFill = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.12, 12), boricPinkMat);
  boricAcidFill.position.set(0.94, 0.31, 0.24);
  recvGroup.add(boricAcidFill);

  interactiveMeshes.push({
    mesh: recvGroup,
    componentId: 'kjeldahl_boric_receiver_titration',
    nameEn: 'Boric Acid 4% Receiver & Titration Flask',
    nameAr: 'دورق استقبال حمض البوريك 4% والمعايرة',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 3. HIGH-TEMPERATURE 1000°C PROGRAMMABLE MUFFLE FURNACE (CH-ELM-03)
// -----------------------------------------------------------------------------
export function buildRealisticMuffleFurnace(accentColor: string): ElementalAshing3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const shellMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.26, metalness: 0.32 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.45 });
  const ceramicWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.72, metalness: 0.02 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.2, metalness: 0.85 });
  const platinumMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.12, metalness: 0.96 });
  const muffleGlow = new THREE.MeshStandardMaterial({
    color: 0xfb923c,
    emissive: 0xf97316,
    emissiveIntensity: 1.8,
    roughness: 0.3,
  });
  ledMaterials.push(muffleGlow);

  // A. Outer Double-Wall Shell + Insulated Ceramic Fiber Muffle Chamber (muffle_ceramic_chamber)
  const chamberGroup = new THREE.Group();
  group.add(chamberGroup);

  // Lower electronics plinth
  const baseConsole = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.34, 1.38), darkSlateMat);
  baseConsole.position.set(0, 0.17, 0);
  baseConsole.castShadow = true;
  chamberGroup.add(baseConsole);

  // Outer refractory cabinet walls around open front muffle cavity
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.50, 1.06, 0.24), shellMat);
  backWall.position.set(0, 0.87, -0.56);
  backWall.castShadow = true;
  chamberGroup.add(backWall);

  [-0.62, 0.62].forEach((wx) => {
    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.06, 1.12), shellMat);
    sideWall.position.set(wx, 0.87, 0.0);
    sideWall.castShadow = true;
    chamberGroup.add(sideWall);
  });

  const roofCap = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.22, 1.34), shellMat);
  roofCap.position.set(0, 1.48, 0.0);
  chamberGroup.add(roofCap);

  const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(1.00, 0.12, 1.02), ceramicWhiteMat);
  floorSlab.position.set(0, 0.42, 0.02);
  chamberGroup.add(floorSlab);

  // Counterbalanced upward-swinging parallelogram door resting slightly raised so interior cavity is visible
  const doorSlab = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.72, 0.14), darkSlateMat);
  doorSlab.position.set(0, 1.42, 0.74);
  doorSlab.rotation.x = -0.35;
  chamberGroup.add(doorSlab);

  [-0.64, 0.64].forEach((ax) => {
    const hingeArm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.65, 0.06), steelMat);
    hingeArm.position.set(ax, 1.18, 0.62);
    hingeArm.rotation.x = -0.4;
    chamberGroup.add(hingeArm);
  });

  interactiveMeshes.push({
    mesh: chamberGroup,
    componentId: 'muffle_ceramic_chamber',
    nameEn: 'Alumina Fiber Muffle Chamber & Counterbalanced Door',
    nameAr: 'غرفة الترميد السيراميكية وباب الأمان العكسي',
  });

  // B. Embedded Kanthal FeCrAl Ceramic-Sheathed Heating Coils (muffle_heating_elements)
  const heatersGroup = new THREE.Group();
  group.add(heatersGroup);

  [-0.44, 0.44].forEach((hx) => {
    const sidePanel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.68, 0.92), muffleGlow);
    sidePanel.position.set(hx, 0.84, 0.02);
    heatersGroup.add(sidePanel);
  });

  const backGlow = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.68, 0.05), muffleGlow);
  backGlow.position.set(0, 0.84, -0.40);
  heatersGroup.add(backGlow);

  const topGlow = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.05, 0.88), muffleGlow);
  topGlow.position.set(0, 1.24, 0.02);
  heatersGroup.add(topGlow);

  interactiveMeshes.push({
    mesh: heatersGroup,
    componentId: 'muffle_heating_elements',
    nameEn: 'Embedded Kanthal FeCrAl Ceramic Heating Coils',
    nameAr: 'ملفات التسخين المقاومة المغلفة بالسيراميك',
  });

  // C. Type-K/S Thermocouple & Front PID Digital Controller (muffle_thermocouple_pid)
  const pidGroup = new THREE.Group();
  group.add(pidGroup);

  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.36, 12), steelMat);
  probe.position.set(0, 1.20, -0.18);
  pidGroup.add(probe);

  const pidTex = createElementalScreenTexture(
    'MUFFLE PID 1000°C',
    '600.0°C',
    'SP: 600°C',
    'Method: USP <281> Sulfated Ash',
    'Hold: 00:45:00 | Safety: OK',
    'ASHING ON',
    accentColor || '#f97316'
  );
  const pidScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.24),
    new THREE.MeshBasicMaterial({ map: pidTex })
  );
  pidScreen.position.set(-0.24, 0.17, 0.695);
  pidGroup.add(pidScreen);

  const safetyDial = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 })
  );
  safetyDial.rotation.x = Math.PI / 2;
  safetyDial.position.set(0.42, 0.17, 0.695);
  pidGroup.add(safetyDial);

  interactiveMeshes.push({
    mesh: pidGroup,
    componentId: 'muffle_thermocouple_pid',
    nameEn: 'Type-K/S Thermocouple & Multi-Ramp PID Controller',
    nameAr: 'المزدوجة الحرارية ووحدة التحكم PID',
  });

  // D. Refractory Top Exhaust Flue Chimney (muffle_exhaust_chimney)
  const flueGroup = new THREE.Group();
  group.add(flueGroup);

  const chimneyStack = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.64, 12), steelMat);
  chimneyStack.position.set(0, 1.90, -0.22);
  chimneyStack.castShadow = true;
  flueGroup.add(chimneyStack);

  const flueCap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.12, 18), darkSlateMat);
  flueCap.position.set(0, 2.28, -0.22);
  flueGroup.add(flueCap);

  interactiveMeshes.push({
    mesh: flueGroup,
    componentId: 'muffle_exhaust_chimney',
    nameEn: 'Refractory Top Flue & Acid Fume Chimney',
    nameAr: 'المدخنة الحرارية العلوية لسحب أبخرة الاحتراق',
  });

  // E. Platinum & Porcelain Ashing Crucibles + Adjacent Glass Desiccator (muffle_crucibles_desiccator)
  const cruciblesGroup = new THREE.Group();
  group.add(cruciblesGroup);

  // 4 Crucibles glowing inside hearth
  [-0.22, 0.18].forEach((cx) => {
    [-0.12, 0.24].forEach((cz, idx) => {
      const crucible = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.058, 0.11, 12),
        idx === 0 ? platinumMat : ceramicWhiteMat
      );
      crucible.position.set(cx, 0.54, cz);
      cruciblesGroup.add(crucible);
    });
  });

  // Vacuum Glass Desiccator sitting beside the furnace at x = 1.18
  const desBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.24, 0.30, 12),
    new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42, depthWrite: false })
  );
  desBody.position.set(1.16, 0.16, 0.18);
  cruciblesGroup.add(desBody);

  const desLid = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.45, depthWrite: false })
  );
  desLid.position.set(1.16, 0.31, 0.18);
  cruciblesGroup.add(desLid);

  const silicaBlue = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.06, 12),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5 })
  );
  silicaBlue.position.set(1.16, 0.06, 0.18);
  cruciblesGroup.add(silicaBlue);

  interactiveMeshes.push({
    mesh: cruciblesGroup,
    componentId: 'muffle_crucibles_desiccator',
    nameEn: 'Platinum / Porcelain Crucibles & Cooling Desiccator',
    nameAr: 'بوتقات البلاتين والخزف ومحطة المجفف الزجاجي',
  });

  return { group, ledMaterials, interactiveMeshes };
}

// -----------------------------------------------------------------------------
// 4. CLOSED-VESSEL MICROWAVE ACID DIGESTION SYSTEM (CH-ELM-04)
// -----------------------------------------------------------------------------
export function buildRealisticMicrowaveDigester(accentColor: string): ElementalAshing3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.18 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.42 });
  const steel316Mat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.16, metalness: 0.88 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.26, metalness: 0.35 });
  const tfmWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.38, metalness: 0.02 });
  const peekTanMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.38, metalness: 0.12 });
  const viewGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.32,
    roughness: 0.08,
    depthWrite: false,
  });
  const ledCyan = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 1.5,
  });
  ledMaterials.push(ledCyan);

  // A. Dual-Magnetron 316L Armored Cavity (mw_magnetron_waveguide)
  const cavityGroup = new THREE.Group();
  group.add(cavityGroup);

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.38, 1.36), bodyMat);
  chassis.position.set(0, 0.69, 0);
  chassis.castShadow = true;
  cavityGroup.add(chassis);

  const innerCavity = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.86, 12), steel316Mat);
  innerCavity.position.set(-0.22, 0.68, 0.14);
  cavityGroup.add(innerCavity);

  const cavityLedRing = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.02, 8, 16), ledCyan);
  cavityLedRing.rotation.x = Math.PI / 2;
  cavityLedRing.position.set(-0.22, 1.10, 0.14);
  cavityGroup.add(cavityLedRing);

  interactiveMeshes.push({
    mesh: cavityGroup,
    componentId: 'mw_magnetron_waveguide',
    nameEn: 'Dual-Magnetron 2.45 GHz Armored 316L Cavity',
    nameAr: 'مولدات الميكروويف والتجويف الفولاذي المدرع 316L',
  });

  // B. 12-Position Rotating PTFE-TFM & PEEK Vessel Rotor (mw_tfm_rotor_carousel)
  const rotorGroup = new THREE.Group();
  rotorGroup.position.set(-0.22, 0.42, 0.14);
  group.add(rotorGroup);

  const turntable = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.07, 12), darkSlateMat);
  rotorGroup.add(turntable);

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const vr = 0.34;
    const vx = Math.cos(angle) * vr;
    const vz = Math.sin(angle) * vr;

    const peekArmor = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.38, 14), peekTanMat);
    peekArmor.position.set(vx, 0.24, vz);
    rotorGroup.add(peekArmor);

    const tfmLiner = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.44, 14), tfmWhiteMat);
    tfmLiner.position.set(vx, 0.25, vz);
    rotorGroup.add(tfmLiner);
  }

  interactiveMeshes.push({
    mesh: rotorGroup,
    componentId: 'mw_tfm_rotor_carousel',
    nameEn: 'PTFE-TFM Reaction Vessels & PEEK Rotor Carousel',
    nameAr: 'قرص أوعية التفاعل PTFE-TFM وأكمام PEEK',
  });

  // C. Resealable Vent Caps & Burst Discs (mw_burst_disc_vent_cap)
  const capsGroup = new THREE.Group();
  capsGroup.position.set(-0.22, 0.89, 0.14);
  group.add(capsGroup);

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const vr = 0.34;
    const capNut = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.074, 0.08, 6), darkSlateMat);
    capNut.position.set(Math.cos(angle) * vr, 0, Math.sin(angle) * vr);
    capsGroup.add(capNut);

    const burstGold = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 12), amberMat);
    burstGold.position.set(Math.cos(angle) * vr, 0.05, Math.sin(angle) * vr);
    capsGroup.add(burstGold);
  }

  interactiveMeshes.push({
    mesh: capsGroup,
    componentId: 'mw_burst_disc_vent_cap',
    nameEn: 'Resealable Vent Caps & Rupture Safety Discs',
    nameAr: 'صمامات التنفيس الذاتية وأقراص الأمان',
  });

  // D. IR & Fiber-Optic Core Sensor + Right Side Touchscreen (mw_ir_optical_sensor)
  const sensorGroup = new THREE.Group();
  group.add(sensorGroup);

  const fiberArm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.10), steel316Mat);
  fiberArm.position.set(-0.04, 1.16, 0.14);
  sensorGroup.add(fiberArm);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.72, 0.06), darkSlateMat);
  bezel.position.set(0.58, 0.84, 0.68);
  sensorGroup.add(bezel);

  const mwTex = createElementalScreenTexture(
    'MICROWAVE USP <233>',
    '210.0°C',
    '46.2 bar',
    'Ramp: 15 min | Hold: 20 min',
    'All 12 TFM Vessels Uniform',
    'PRESSURE OK',
    accentColor || '#0ea5e9'
  );
  const mwScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.48, 0.64),
    new THREE.MeshBasicMaterial({ map: mwTex })
  );
  mwScreen.position.set(0.58, 0.84, 0.714);
  sensorGroup.add(mwScreen);

  interactiveMeshes.push({
    mesh: sensorGroup,
    componentId: 'mw_ir_optical_sensor',
    nameEn: 'Every-Vessel IR Array & Fiber-Optic Pressure Sensor',
    nameAr: 'حساسات الحرارة بالأشعة تحت الحمراء والألياف الضوئية',
  });

  // E. Armored Safety Door Interlock & Top Exhaust Manifold (mw_exhaust_safety_interlock)
  const doorGroup = new THREE.Group();
  group.add(doorGroup);

  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.06, 0.08), darkSlateMat);
  doorFrame.position.set(-0.22, 0.68, 0.69);
  doorGroup.add(doorFrame);

  const doorWindow = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.76, 0.04), viewGlassMat);
  doorWindow.position.set(-0.22, 0.68, 0.71);
  doorGroup.add(doorWindow);

  const exhaustCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.28, 16), steel316Mat);
  exhaustCollar.position.set(-0.22, 1.52, -0.34);
  doorGroup.add(exhaustCollar);

  interactiveMeshes.push({
    mesh: doorGroup,
    componentId: 'mw_exhaust_safety_interlock',
    nameEn: 'Spring-Loaded Safety Door & High-CFM Exhaust',
    nameAr: 'باب الأمان المحمّل بنوابض الضغط ومنظومة السحب',
  });

  return { group, ledMaterials, interactiveMeshes, rotatingPart: rotorGroup };
}
