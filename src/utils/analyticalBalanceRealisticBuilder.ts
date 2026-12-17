// Photorealistic 3D Model Procedural Assembly for Electronic Analytical Balance (0.1 mg / 0.01 mg)
import * as THREE from 'three';

export interface AnalyticalBalance3DAssembly {
  group: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[];
  liquidMaterials?: THREE.MeshPhysicalMaterial[];
  terminalCanvasTex?: THREE.CanvasTexture;
  updateLiveMass?: (massGrams: number, isStable: boolean) => void;
}

// Helper to create a dynamic OLED terminal display texture for Analytical Balance
function createBalanceTerminalTexture(): { texture: THREE.CanvasTexture; canvas: HTMLCanvasElement; update: (mass: number, stable: boolean) => void } {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const renderDisplay = (mass: number, stable: boolean) => {
    ctx.setTransform(0.5, 0, 0, 0.5, 0, 0);
    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 512);
    bgGrad.addColorStop(0, '#040d1a');
    bgGrad.addColorStop(1, '#09182b');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle technical grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 1024; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y < 512; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Top status bar
    ctx.fillStyle = '#0f2942';
    ctx.fillRect(0, 0, 1024, 60);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('ANALYTICAL BALANCE • EMFC MONOBLOC', 30, 40);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px sans-serif';
    ctx.fillText('USP <41> / USP <1251> COMPLIANT', 680, 40);

    // Stability Indicator symbol (● STABLE)
    if (stable) {
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(60, 130, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 24px monospace';
      ctx.fillText('STABLE', 90, 138);
    } else {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(60, 130, 14, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 24px monospace';
      ctx.fillText('SETTLING...', 90, 138);
    }

    // isoCAL / Internal calibration status tag
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.roundRect(830, 110, 160, 40, 8);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('isoCAL AUTO', 850, 136);

    // Big Center Mass Display
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 120px monospace';
    const sign = mass >= 0 ? '+ ' : '- ';
    const massStr = Math.abs(mass).toFixed(4);
    ctx.fillText(`${sign}${massStr}`, 140, 290);

    // Unit "g"
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 70px monospace';
    ctx.fillText('g', 850, 285);

    // Capacity Bar
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(80, 360, 864, 24);
    const capacityRatio = Math.min(1.0, Math.max(0.05, Math.abs(mass) / 220));
    const barGrad = ctx.createLinearGradient(80, 0, 944, 0);
    barGrad.addColorStop(0, '#38bdf8');
    barGrad.addColorStop(0.8, '#0284c7');
    barGrad.addColorStop(1, '#f43f5e');
    ctx.fillStyle = barGrad;
    ctx.fillRect(80, 360, 864 * capacityRatio, 24);

    ctx.fillStyle = '#64748b';
    ctx.font = '16px monospace';
    ctx.fillText('0 g', 80, 410);
    ctx.fillText('MinWeigh: 82 mg (USP <41>)', 380, 410);
    ctx.fillText('Max: 220.0000 g', 780, 410);

    // Bottom soft buttons (TARE, ZERO, MENU, PRINT)
    const buttons = [
      { label: 'TARE (0.0000)', x: 60, w: 200, color: '#0369a1' },
      { label: 'ZERO', x: 290, w: 180, color: '#0f766e' },
      { label: 'CAL (isoCAL)', x: 500, w: 200, color: '#4338ca' },
      { label: 'PRINT / GLP', x: 730, w: 230, color: '#334155' },
    ];

    buttons.forEach((btn) => {
      ctx.fillStyle = btn.color;
      ctx.beginPath();
      ctx.roundRect(btn.x, 436, btn.w, 56, 10);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px monospace';
      ctx.fillText(btn.label, btn.x + 24, 472);
    });
  };

  renderDisplay(12.4582, true);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  const update = (mass: number, stable: boolean) => {
    renderDisplay(mass, stable);
    texture.needsUpdate = true;
  };

  return { texture, canvas, update };
}

// Helper for generic instrument OLED/LCD CanvasTextures
function createCustomScreenTexture(
  header: string,
  bigReadout: string,
  unit: string,
  subLeft: string,
  subRight: string,
  accentHex: string = '#38bdf8',
  drawCurve: boolean = false
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#061120';
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = '#0f2744';
  ctx.fillRect(0, 0, 512, 38);
  ctx.fillStyle = accentHex;
  ctx.font = 'bold 16px monospace';
  ctx.fillText(header, 16, 25);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 54px monospace';
  ctx.fillText(bigReadout, 24, 118);

  ctx.fillStyle = accentHex;
  ctx.font = 'bold 34px monospace';
  ctx.fillText(unit, 380, 116);

  if (drawCurve) {
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
    ctx.strokeRect(24, 134, 464, 72);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(30, 144);
    ctx.bezierCurveTo(130, 152, 220, 192, 476, 196);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(24, 148, 464, 18);
    ctx.fillStyle = accentHex;
    ctx.fillRect(24, 148, 320, 18);
  }

  ctx.fillStyle = '#94a3b8';
  ctx.font = '14px monospace';
  ctx.fillText(subLeft, 24, 232);
  ctx.fillText(subRight, 280, 232);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Procedural builder for Analytical Balance
export function buildRealisticAnalyticalBalance(accentColor: string = '#0ea5e9'): AnalyticalBalance3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  // PBR Materials
  const labBodyMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.22,
    metalness: 0.15,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.35,
    metalness: 0.45,
  });

  const polishedStainlessMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.1,
    metalness: 0.94,
  });

  const brushedMetalMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.28,
    metalness: 0.85,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.3,
    metalness: 0.88,
  });

  const glassDraftMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 0.95,
    opacity: 1.0,
    transparent: true,
    roughness: 0.03,
    ior: 1.52,
    thickness: 0.06,
  });

  const spiritLiquidMat = new THREE.MeshPhysicalMaterial({
    color: 0x10b981,
    transmission: 0.85,
    opacity: 0.9,
    transparent: true,
    roughness: 0.1,
    ior: 1.33,
  });

  const ledCyanMat = new THREE.MeshStandardMaterial({
    color: 0x06b6d4,
    emissive: 0x06b6d4,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });
  ledMaterials.push(ledCyanMat);

  const ledGreenMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 1.6,
    roughness: 0.2,
  });
  ledMaterials.push(ledGreenMat);

  // =========================================================================
  // 1. MAIN DIE-CAST ALUMINUM BASE CHASSIS
  // =========================================================================
  const baseWidth = 2.1;
  const baseDepth = 2.6;
  const baseHeight = 0.55;

  const baseGeom = new THREE.BoxGeometry(baseWidth, baseHeight, baseDepth);
  const baseMesh = new THREE.Mesh(baseGeom, labBodyMat);
  baseMesh.position.set(0, baseHeight / 2, 0.15);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // Black accent trim base rim
  const trimGeom = new THREE.BoxGeometry(baseWidth + 0.04, 0.08, baseDepth + 0.04);
  const trimMesh = new THREE.Mesh(trimGeom, darkTrimMat);
  trimMesh.position.set(0, 0.04, 0.15);
  group.add(trimMesh);

  // =========================================================================
  // 2. ERGONOMIC FRONT SLOPED TOUCH TERMINAL & OLED SCREEN
  // =========================================================================
  const terminalWidth = 1.9;
  const terminalDepth = 0.95;
  const terminalHeight = 0.16;

  const terminalBase = new THREE.Group();
  terminalBase.position.set(0, 0.38, 1.05);
  terminalBase.rotation.x = -0.32; // Comfortable viewing angle
  group.add(terminalBase);

  const termHousing = new THREE.Mesh(
    new THREE.BoxGeometry(terminalWidth, terminalHeight, terminalDepth),
    darkTrimMat
  );
  termHousing.castShadow = true;
  terminalBase.add(termHousing);

  // Live Screen
  const { texture: termTex, update: updateLiveMass } = createBalanceTerminalTexture();
  const screenMat = new THREE.MeshBasicMaterial({ map: termTex });
  const screenGeom = new THREE.PlaneGeometry(terminalWidth * 0.94, terminalDepth * 0.88);
  const screenMesh = new THREE.Mesh(screenGeom, screenMat);
  screenMesh.rotation.x = -Math.PI / 2;
  screenMesh.position.y = terminalHeight / 2 + 0.005;
  terminalBase.add(screenMesh);

  interactiveMeshes.push({
    mesh: termHousing,
    nameEn: 'Touch Terminal & Mass Display',
    nameAr: 'شاشة التحكم اللمسية ومؤشر الاستقرار',
    componentId: 'balance_terminal_display',
  });

  // =========================================================================
  // 3. ILLUMINATED OPTICAL SPIRIT LEVEL BUBBLE & 4 LEVELING FEET
  // =========================================================================
  // Leveling Bubble on front left corner
  const levelRingGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.04, 12);
  const levelRingMesh = new THREE.Mesh(levelRingGeom, brassMat);
  levelRingMesh.position.set(-0.85, baseHeight + 0.02, 0.9);
  group.add(levelRingMesh);

  const levelLiquidGeom = new THREE.CylinderGeometry(0.09, 0.09, 0.045, 12);
  const levelLiquidMesh = new THREE.Mesh(levelLiquidGeom, spiritLiquidMat);
  levelLiquidMesh.position.set(-0.85, baseHeight + 0.025, 0.9);
  group.add(levelLiquidMesh);

  // Tiny off-center bubble
  const airBubbleGeom = new THREE.SphereGeometry(0.025, 12, 10);
  const airBubbleMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.1 });
  const airBubble = new THREE.Mesh(airBubbleGeom, airBubbleMat);
  airBubble.position.set(-0.845, baseHeight + 0.045, 0.895); // perfectly centered!
  group.add(airBubble);

  interactiveMeshes.push({
    mesh: levelRingMesh,
    nameEn: 'Optical Spirit Level & Bubble',
    nameAr: 'ميزان الاستواء المائي البصري',
    componentId: 'balance_leveling_feet',
  });

  // 4 Knurled Leveling Feet
  const footPositions = [
    [-0.95, -0.9],
    [0.95, -0.9],
    [-0.95, 1.25],
    [0.95, 1.25],
  ];

  footPositions.forEach(([fx, fz]) => {
    const footGroup = new THREE.Group();
    footGroup.position.set(fx, 0, fz);

    const footDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.18, 0.06, 12),
      brushedMetalMat
    );
    footDisc.position.y = 0.03;
    footDisc.castShadow = true;
    footGroup.add(footDisc);

    const footKnurl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 0.08, 12),
      brassMat
    );
    footKnurl.position.y = 0.08;
    footGroup.add(footKnurl);

    group.add(footGroup);
  });

  // =========================================================================
  // 4. GLASS DRAFT SHIELD CHAMBER (حجرة الوزن الزجاجية)
  // =========================================================================
  const chamberWidth = 1.7;
  const chamberDepth = 1.6;
  const chamberHeight = 1.7;
  const chamberCenterY = baseHeight + chamberHeight / 2;
  const chamberCenterZ = -0.25;

  const draftChamberGroup = new THREE.Group();
  group.add(draftChamberGroup);

  // Top ceiling slab
  const ceilingGeom = new THREE.BoxGeometry(chamberWidth + 0.06, 0.08, chamberDepth + 0.06);
  const ceilingMesh = new THREE.Mesh(ceilingGeom, labBodyMat);
  ceilingMesh.position.set(0, baseHeight + chamberHeight + 0.04, chamberCenterZ);
  ceilingMesh.castShadow = true;
  draftChamberGroup.add(ceilingMesh);

  // Top glass sliding panel
  const topGlass = new THREE.Mesh(
    new THREE.BoxGeometry(chamberWidth * 0.9, 0.02, chamberDepth * 0.9),
    glassDraftMat
  );
  topGlass.position.set(0, baseHeight + chamberHeight + 0.01, chamberCenterZ);
  draftChamberGroup.add(topGlass);

  // Corner metallic structural pillars (4 corners)
  const pillarHeight = chamberHeight;
  const pillarGeom = new THREE.CylinderGeometry(0.025, 0.025, pillarHeight, 16);
  const halfW = chamberWidth / 2;
  const halfD = chamberDepth / 2;

  const pillarOffsets = [
    [-halfW, chamberCenterZ - halfD],
    [halfW, chamberCenterZ - halfD],
    [-halfW, chamberCenterZ + halfD],
    [halfW, chamberCenterZ + halfD],
  ];

  pillarOffsets.forEach(([px, pz]) => {
    const pillar = new THREE.Mesh(pillarGeom, brushedMetalMat);
    pillar.position.set(px, chamberCenterY, pz);
    pillar.castShadow = true;
    draftChamberGroup.add(pillar);
  });

  // Left glass sliding door with silver handle
  const leftGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.02, chamberHeight - 0.05, chamberDepth - 0.04),
    glassDraftMat
  );
  leftGlass.position.set(-halfW, chamberCenterY, chamberCenterZ);
  leftGlass.castShadow = true;
  draftChamberGroup.add(leftGlass);

  const leftHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 0.35, 16),
    polishedStainlessMat
  );
  leftHandle.position.set(-halfW - 0.03, chamberCenterY, chamberCenterZ + 0.4);
  draftChamberGroup.add(leftHandle);

  // Right glass sliding door with silver handle
  const rightGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.02, chamberHeight - 0.05, chamberDepth - 0.04),
    glassDraftMat
  );
  rightGlass.position.set(halfW, chamberCenterY, chamberCenterZ);
  rightGlass.castShadow = true;
  draftChamberGroup.add(rightGlass);

  const rightHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 0.35, 16),
    polishedStainlessMat
  );
  rightHandle.position.set(halfW + 0.03, chamberCenterY, chamberCenterZ + 0.4);
  draftChamberGroup.add(rightHandle);

  // Front glass door (fixed or sliding)
  const frontGlass = new THREE.Mesh(
    new THREE.BoxGeometry(chamberWidth - 0.04, chamberHeight - 0.05, 0.02),
    glassDraftMat
  );
  frontGlass.position.set(0, chamberCenterY, chamberCenterZ + halfD);
  draftChamberGroup.add(frontGlass);

  // Back rear column wall (enclosing ionizer & weighing cell electronics)
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(chamberWidth - 0.02, chamberHeight, 0.15),
    labBodyMat
  );
  backWall.position.set(0, chamberCenterY, chamberCenterZ - halfD + 0.07);
  backWall.castShadow = true;
  draftChamberGroup.add(backWall);

  interactiveMeshes.push({
    mesh: leftGlass,
    nameEn: 'Anti-Static Glass Draft Shield Chamber',
    nameAr: 'حجرة الوزن الزجاجية المضادة للشحنات',
    componentId: 'balance_draft_shield',
  });

  // =========================================================================
  // 5. STAINLESS STEEL WEIGHING PAN & DRAFT RING (كفة الوزن وحلقة الحماية)
  // =========================================================================
  const panY = baseHeight + 0.16;
  const panCenterZ = chamberCenterZ;

  // Base pan base plate (floor of weighing chamber)
  const floorPlate = new THREE.Mesh(
    new THREE.BoxGeometry(chamberWidth - 0.1, 0.02, chamberDepth - 0.1),
    labBodyMat
  );
  floorPlate.position.set(0, baseHeight + 0.01, chamberCenterZ);
  draftChamberGroup.add(floorPlate);

  // Draft protection ring (removable cylindrical baffle around pan)
  const draftRingGeom = new THREE.CylinderGeometry(0.58, 0.58, 0.08, 16, 1, true);
  const draftRingMesh = new THREE.Mesh(draftRingGeom, polishedStainlessMat);
  draftRingMesh.position.set(0, panY - 0.02, panCenterZ);
  draftRingMesh.castShadow = true;
  group.add(draftRingMesh);

  // Center vertical load spindle
  const spindle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.14, 12),
    polishedStainlessMat
  );
  spindle.position.set(0, panY - 0.05, panCenterZ);
  group.add(spindle);

  // Circular stainless steel 316L weighing pan (Ø 90 mm scale)
  const panDiscGeom = new THREE.CylinderGeometry(0.48, 0.48, 0.03, 16);
  const panMesh = new THREE.Mesh(panDiscGeom, polishedStainlessMat);
  panMesh.position.set(0, panY + 0.015, panCenterZ);
  panMesh.castShadow = true;
  group.add(panMesh);

  // Delicate center dimple marker on the pan
  const panCenterRing = new THREE.Mesh(
    new THREE.RingGeometry(0.08, 0.09, 14),
    brushedMetalMat
  );
  panCenterRing.rotation.x = -Math.PI / 2;
  panCenterRing.position.set(0, panY + 0.031, panCenterZ);
  group.add(panCenterRing);

  // Sample weighing glass vial (to make the 3D scene look alive and realistic)
  const vialGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.28, 12);
  const vialMesh = new THREE.Mesh(vialGeom, glassDraftMat);
  vialMesh.position.set(0, panY + 0.17, panCenterZ);
  vialMesh.castShadow = true;
  group.add(vialMesh);

  const powderGeom = new THREE.CylinderGeometry(0.1, 0.1, 0.06, 12);
  const powderMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
  const powderMesh = new THREE.Mesh(powderGeom, powderMat);
  powderMesh.position.set(0, panY + 0.06, panCenterZ);
  group.add(powderMesh);

  interactiveMeshes.push({
    mesh: panMesh,
    nameEn: 'Stainless Steel 316L Weighing Pan',
    nameAr: 'كفة الوزن وحلقة كسر التيارات',
    componentId: 'balance_weighing_pan',
  });

  // =========================================================================
  // 6. MONOLITHIC EMFC WEIGHING CELL & ISOCAL WEIGHTS (Inside base)
  // =========================================================================
  const emfcBlock = new THREE.Group();
  emfcBlock.position.set(0, baseHeight / 2, chamberCenterZ);
  group.add(emfcBlock);

  // Aluminum monobloc chassis
  const monoMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.32, 0.8),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.7 })
  );
  emfcBlock.add(monoMesh);

  // Copper coil representation
  const coilMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.12, 12),
    new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.3, metalness: 0.85 })
  );
  coilMesh.position.set(0, 0, -0.15);
  emfcBlock.add(coilMesh);

  // Neodymium magnet core
  const magnetMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.18, 12),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.2, metalness: 0.9 })
  );
  magnetMesh.position.set(0, 0, -0.15);
  emfcBlock.add(magnetMesh);

  // Dual motorized internal isoCAL calibration weights
  const calWeight1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.22, 12),
    brassMat
  );
  calWeight1.position.set(0.32, 0.05, 0.1);
  calWeight1.castShadow = true;
  emfcBlock.add(calWeight1);

  const calWeight2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.22, 12),
    brassMat
  );
  calWeight2.position.set(-0.32, 0.05, 0.1);
  calWeight2.castShadow = true;
  emfcBlock.add(calWeight2);

  interactiveMeshes.push({
    mesh: monoMesh,
    nameEn: 'Monolithic EMFC Weighing Cell',
    nameAr: 'خلية قياس التعويض الكهرومغناطيسي',
    componentId: 'balance_emfc_sensor',
  });

  interactiveMeshes.push({
    mesh: calWeight1,
    nameEn: 'Internal isoCAL / FACT Calibration Weights',
    nameAr: 'أوزان المعايرة الداخلية المؤتمتة',
    componentId: 'balance_isocal_weights',
  });

  // =========================================================================
  // 7. INTEGRATED ELECTROSTATIC IONIZER (مؤين تفريغ الشحنات)
  // =========================================================================
  const ionizerBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.06, 0.06),
    darkTrimMat
  );
  ionizerBar.position.set(0, chamberCenterY + 0.45, chamberCenterZ - halfD + 0.14);
  group.add(ionizerBar);

  // Tiny ionizing discharge emitter needles
  for (let i = -3; i <= 3; i++) {
    const needle = new THREE.Mesh(
      new THREE.ConeGeometry(0.008, 0.03, 12),
      ledCyanMat
    );
    needle.rotation.x = Math.PI / 2;
    needle.position.set(i * 0.1, chamberCenterY + 0.45, chamberCenterZ - halfD + 0.18);
    group.add(needle);
  }

  // Soft ion glow halo
  const ionGlow = new THREE.PointLight(0x06b6d4, 0.8, 0.8);
  ionGlow.position.set(0, chamberCenterY + 0.45, chamberCenterZ - halfD + 0.22);
  group.add(ionGlow);

  interactiveMeshes.push({
    mesh: ionizerBar,
    nameEn: 'Integrated Electrostatic Ionizer & Neutralizer',
    nameAr: 'مؤين تفريغ الشحنات الكهروستاتيكية',
    componentId: 'balance_deionizer',
  });

  // =========================================================================
  // 8. REAR DATA CONNECTIVITY & AUDIT TRAIL INTERFACE
  // =========================================================================
  const rearPlate = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.25, 0.02),
    darkTrimMat
  );
  rearPlate.position.set(0, 0.25, baseDepth / 2 + 0.15);
  group.add(rearPlate);

  // RS232 9-pin D-sub port
  const rs232 = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.07, 0.03),
    brushedMetalMat
  );
  rs232.position.set(-0.35, 0.25, baseDepth / 2 + 0.165);
  group.add(rs232);

  // Dual USB Ports
  const usb1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.04, 0.03),
    polishedStainlessMat
  );
  usb1.position.set(-0.08, 0.25, baseDepth / 2 + 0.165);
  group.add(usb1);

  // RJ45 Ethernet Port
  const rj45 = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.07, 0.03),
    new THREE.MeshStandardMaterial({ color: 0x0284c7 })
  );
  rj45.position.set(0.18, 0.25, baseDepth / 2 + 0.165);
  group.add(rj45);

  interactiveMeshes.push({
    mesh: rearPlate,
    nameEn: 'RS232 / USB / Ethernet & Audit Trail Interface',
    nameAr: 'منافذ الاتصال وسجل التدقيق الدستوري',
    componentId: 'balance_connectivity',
  });

  return {
    group,
    ledMaterials,
    interactiveMeshes,
    terminalCanvasTex: termTex,
    updateLiveMass,
  };
}

// =============================================================================
// 2. REALISTIC 3D ULTRA-MICRO & MICRO BALANCE (0.1 µg / 1 µg)
// =============================================================================
export function buildRealisticMicroBalance(accentColor: string): AnalyticalBalance3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const mainHousingMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.2 });
  const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.4 });
  const titaniumMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.15, metalness: 0.95 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.35,
    transmission: 0.88,
    roughness: 0.05,
    ior: 1.52,
  });
  const innerGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.45,
    transmission: 0.92,
    roughness: 0.03,
    ior: 1.54,
  });

  // 1. Lower Heavy Die-Cast Base Chassis & Leveling Feet
  const baseChassis = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.44, 2.15), mainHousingMat);
  baseChassis.position.set(0, 0.25, -0.15);
  baseChassis.castShadow = true;
  group.add(baseChassis);
  interactiveMeshes.push({ mesh: baseChassis, nameEn: 'Heavy Die-Cast Micro-Balance Base', nameAr: 'الهيكل السفلي المصبوب العازل للاهتزاز', componentId: 'mb_emfc_nanobloc' });

  const baseRim = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.06, 2.19), darkTrimMat);
  baseRim.position.set(0, 0.06, -0.15);
  group.add(baseRim);

  [[-0.85, -1.05], [0.85, -1.05], [-0.85, 0.75], [0.85, 0.75]].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.06, 12), titaniumMat);
    foot.position.set(fx, 0.03, fz);
    group.add(foot);
  });

  // 2. Outer Motorized Conductive Draft Shield with Corner Rails
  const outerShield = new THREE.Mesh(new THREE.BoxGeometry(1.58, 1.32, 1.48), glassMat);
  outerShield.position.set(0, 1.13, -0.15);
  outerShield.castShadow = true;
  group.add(outerShield);
  interactiveMeshes.push({ mesh: outerShield, nameEn: 'Outer Motorized Glass Draft Shield', nameAr: 'الحجرة الهوائية الزجاجية الخارجية المؤتمتة', componentId: 'mb_dual_draft_shield' });

  [[-0.78, -0.88], [0.78, -0.88], [-0.78, 0.58], [0.78, 0.58]].forEach(([px, pz]) => {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.32, 14), titaniumMat);
    rail.position.set(px, 1.13, pz);
    group.add(rail);
  });

  // Outer Shield Top Cover
  const outerTop = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.08, 1.54), darkTrimMat);
  outerTop.position.set(0, 1.83, -0.15);
  group.add(outerTop);

  // 3. Inner Miniature Cylindrical Convection Barrier Chamber
  const innerShield = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.76, 12, 1, true), innerGlassMat);
  innerShield.position.set(0, 0.85, -0.15);
  group.add(innerShield);
  const innerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.04, 12), darkTrimMat);
  innerCap.position.set(0, 1.24, -0.15);
  group.add(innerCap);
  interactiveMeshes.push({ mesh: innerShield, nameEn: 'Inner Miniature Convection Barrier Chamber', nameAr: 'الحجرة الداخلية المصغرة العازلة للحرارة الإشعاعية', componentId: 'mb_dual_draft_shield' });

  // 4. Titanium Micro-Mesh Weighing Pan (Ø 16 mm equivalent) + Draft Ring
  const panStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.28, 16), titaniumMat);
  panStem.position.set(0, 0.61, -0.15);
  group.add(panStem);

  const microPan = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.03, 12), titaniumMat);
  microPan.position.set(0, 0.76, -0.15);
  group.add(microPan);
  interactiveMeshes.push({ mesh: microPan, nameEn: 'Titanium Grade 5 Micro-Mesh Weighing Pan', nameAr: 'كفة التيتانيوم الميكروية المخرمة لتقليل مقاومة الهواء', componentId: 'mb_titanium_pan' });

  // 5. Piezo-Ionizer Static Neutralizer Emitter Needle
  const ionizerHousing = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.16), darkTrimMat);
  ionizerHousing.position.set(-0.56, 1.52, -0.62);
  group.add(ionizerHousing);

  const ionizerPin = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.1, 12), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 2.0 }));
  ionizerPin.rotation.x = Math.PI / 2;
  ionizerPin.position.set(-0.56, 1.50, -0.50);
  group.add(ionizerPin);
  interactiveMeshes.push({ mesh: ionizerHousing, nameEn: 'High-Frequency Bipolar Piezo-Ionizer Emitter', nameAr: 'مؤين تفريغ الشحنات الكهروستاتيكية عالي التردد', componentId: 'mb_piezo_ionizer' });

  // 6. Decoupled Color Touchscreen Terminal (Front, vibration-isolated + cable)
  const termGroup = new THREE.Group();
  termGroup.position.set(0, 0.19, 1.48);
  termGroup.rotation.x = -0.35;
  group.add(termGroup);

  const termBase = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.14, 0.92), darkTrimMat);
  termBase.castShadow = true;
  termGroup.add(termBase);

  const microTex = createCustomScreenTexture(
    'ULTRA-MICRO • 0.1 µg',
    '+ 2.4518',
    'mg',
    'MinWeigh: 0.21 mg',
    'USP <41> ACTIVE',
    '#06b6d4'
  );
  const termScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.54, 0.78), new THREE.MeshBasicMaterial({ map: microTex }));
  termScreen.rotation.x = -Math.PI / 2;
  termScreen.position.y = 0.075;
  termGroup.add(termScreen);

  // Shielded isolation cable connecting decoupled console to base chassis
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.45, 0.12, 1.04),
    new THREE.Vector3(0.55, 0.08, 0.92),
    new THREE.Vector3(0.45, 0.16, 0.76),
  ]);
  const cableMesh = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 12, 0.025, 6, false), darkTrimMat);
  group.add(cableMesh);

  interactiveMeshes.push({ mesh: termBase, nameEn: 'Decoupled Capacitive Touchscreen Console (USP <41>)', nameAr: 'وحدة التحكم اللمسية المنفصلة مع نظام MinWeigh الدستوري', componentId: 'mb_touch_terminal' });

  return { group, ledMaterials, interactiveMeshes };
}

// =============================================================================
// 3. REALISTIC 3D PRECISION TOP-LOADING BALANCE (6.2 kg / 1 mg)
// =============================================================================
export function buildRealisticPrecisionTopLoadingBalance(accentColor: string): AnalyticalBalance3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const chassisMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28, metalness: 0.2 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.45 });
  const pan316Mat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.94 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.85 });

  // 1. Heavy IP54 Washdown Die-Cast Aluminum Base Chassis + Leveling Feet
  const mainBase = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.62, 2.75), chassisMat);
  mainBase.position.set(0, 0.35, 0.1);
  mainBase.castShadow = true;
  group.add(mainBase);
  interactiveMeshes.push({ mesh: mainBase, nameEn: 'IP54 Washdown Sealed Aluminum Enclosure', nameAr: 'الهيكل الخارجي المصبوب المقاوم للغبار ورذاذ السوائل IP54', componentId: 'pb_ip54_housing' });

  const sealTrim = new THREE.Mesh(new THREE.BoxGeometry(2.39, 0.07, 2.79), trimMat);
  sealTrim.position.set(0, 0.64, 0.1);
  group.add(sealTrim);

  [[-1.0, -1.1], [1.0, -1.1], [-1.0, 1.3], [1.0, 1.3]].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.06, 12), brassMat);
    foot.position.set(fx, 0.03, fz);
    group.add(foot);
  });

  // 2. Large Heavy-Gauge Rectangular Stainless Steel 316L Pan (170 × 205 mm equivalent)
  const panSupport = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.18, 12), trimMat);
  panSupport.position.set(0, 0.75, -0.18);
  group.add(panSupport);

  const rectPan = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.07, 1.72), pan316Mat);
  rectPan.position.set(0, 0.86, -0.18);
  rectPan.castShadow = true;
  group.add(rectPan);
  interactiveMeshes.push({ mesh: rectPan, nameEn: 'AISI 316L Rectangular High-Capacity Pan (170×205 mm)', nameAr: 'كفة الوزن المستطيلة الفسيحة من الفولاذ المقاوم للأحماض 316L', componentId: 'pb_large_pan' });

  // Raised corner drip-guard frame around pan perimeter
  const rimFrame = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.025, 1.76), trimMat);
  rimFrame.position.set(0, 0.825, -0.18);
  group.add(rimFrame);

  // Sample 1L glass reagent bottle on the pan
  const beakerGlassMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42, transmission: 0.85, roughness: 0.08, ior: 1.48 });
  const mediaBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.65, 12), beakerGlassMat);
  mediaBottle.position.set(0, 1.22, -0.18);
  group.add(mediaBottle);
  const bottleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 12), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 }));
  bottleCap.position.set(0, 1.58, -0.18);
  group.add(bottleCap);

  // 3. Ergonomic Sloped Front Control Panel with SmartTrac Dosing Bar
  const panelGroup = new THREE.Group();
  panelGroup.position.set(0, 0.44, 1.18);
  panelGroup.rotation.x = -0.34;
  group.add(panelGroup);

  const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.16, 0.92), trimMat);
  frontPanel.castShadow = true;
  panelGroup.add(frontPanel);

  const pbTex = createCustomScreenTexture(
    'TOP-LOADING • IP54',
    '+ 1250.48',
    'g',
    'MAX: 6200 g (d=1 mg)',
    'RECIPE: BUFFER pH 6.8',
    '#10b981'
  );
  const dispScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 0.78), new THREE.MeshBasicMaterial({ map: pbTex }));
  dispScreen.rotation.x = -Math.PI / 2;
  dispScreen.position.y = 0.085;
  panelGroup.add(dispScreen);
  interactiveMeshes.push({ mesh: frontPanel, nameEn: 'Graphic Terminal with Formulation & SmartTrac Bar', nameAr: 'شاشة تحضير الوصفات الدستورية وشريط الجرعات الذكي', componentId: 'pb_terminal_display' });

  // 4. Overload-Protected Monolithic Transducer indicator core
  interactiveMeshes.push({ mesh: panSupport, nameEn: 'Heavy Monolithic EMFC Transducer with 100 kg Stop', nameAr: 'خلية القياس الأحادية المحمية بمصد صدمات 100 كغ', componentId: 'pb_emfc_heavy_cell' });

  return { group, ledMaterials, interactiveMeshes };
}

// =============================================================================
// 4. REALISTIC 3D HALOGEN MOISTURE ANALYZER (LOD BALANCE)
// =============================================================================
export function buildRealisticMoistureAnalyzer(accentColor: string): AnalyticalBalance3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const baseMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.2 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.5 });
  const goldReflectorMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.12, metalness: 0.95 });
  const alumPanMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.88 });
  const glassWindowMat = new THREE.MeshPhysicalMaterial({ color: 0xfff7ed, transparent: true, opacity: 0.38, transmission: 0.82, roughness: 0.08 });

  // 1. Lower Precision EMFC Balance Unit Base
  const lowerBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.64, 2.55), baseMat);
  lowerBase.position.set(0, 0.32, 0.1);
  lowerBase.castShadow = true;
  group.add(lowerBase);
  interactiveMeshes.push({ mesh: lowerBase, nameEn: 'Precision 0.1 mg EMFC Moisture Transducer Base', nameAr: 'قاعدة خلية الميزان التحليلي 0.1 مغ المعزولة حرارياً', componentId: 'ma_weighing_cell' });

  // 2. Sample Chamber Deck, Draft Ring & Disposable Aluminum Pan (Ø 90 mm)
  const deckRing = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.06, 12), darkMetalMat);
  deckRing.position.set(0, 0.67, -0.25);
  group.add(deckRing);

  const panHolder = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.50, 0.03, 12), alumPanMat);
  panHolder.position.set(0, 0.71, -0.25);
  group.add(panHolder);
  interactiveMeshes.push({ mesh: panHolder, nameEn: 'Sample Pan Supporter & Disposable Aluminum Pan (Ø 90 mm)', nameAr: 'حامل الأطباق العاكس وطبق الألمنيوم الاستهلاكي', componentId: 'ma_sample_pan_assembly' });

  // 3. Hinged Clamshell Halogen Heating Hood (tilted slightly open ~24° at rear hinge for authentic interior inspection)
  const rearHinge = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 1.35, 16), darkMetalMat);
  rearHinge.rotation.z = Math.PI / 2;
  rearHinge.position.set(0, 0.70, -1.05);
  group.add(rearHinge);

  const hoodPivot = new THREE.Group();
  hoodPivot.position.set(0, 0.70, -1.05);
  hoodPivot.rotation.x = -0.38; // Clamshell tilted slightly open so user can inspect the gold reflector & circular halogen lamp!
  group.add(hoodPivot);

  const heatingHood = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.36, 1.65), baseMat);
  heatingHood.position.set(0, 0.22, 0.80);
  heatingHood.castShadow = true;
  hoodPivot.add(heatingHood);

  const hoodTopWindow = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.04, 12), glassWindowMat);
  hoodTopWindow.position.set(0, 0.41, 0.80);
  hoodPivot.add(hoodTopWindow);

  // Gold Parabolic Reflector Dish inside hood underside
  const goldReflector = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.74, 0.08, 12), goldReflectorMat);
  goldReflector.position.set(0, 0.04, 0.80);
  hoodPivot.add(goldReflector);

  // Circular 400 W Quartz Halogen Lamp Ring (Glowing radiant emitter)
  const halogenLamp = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.045, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 2.2, roughness: 0.1 })
  );
  halogenLamp.rotation.x = Math.PI / 2;
  halogenLamp.position.set(0, 0.0, 0.80);
  hoodPivot.add(halogenLamp);
  interactiveMeshes.push({ mesh: heatingHood, nameEn: 'Motorized Halogen Chamber Hood with Safety Interlock', nameAr: 'غطاء حجرة التسخين الهالوجيني المؤتمت بمحرك كهربائي', componentId: 'ma_motorized_hood' });
  interactiveMeshes.push({ mesh: halogenLamp, nameEn: 'Circular 400-Watt Fast Quartz Halogen Radiator', nameAr: 'مصباح الهالوجين الدائري 400 واط بالأشعة تحت الحمراء', componentId: 'ma_halogen_lamp' });

  // 4. Pt1000 Temperature Monitoring Sensor Probe inside chamber
  const ptSensor = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.44, 12), alumPanMat);
  ptSensor.rotation.z = Math.PI / 2;
  ptSensor.position.set(-0.56, 0.78, -0.25);
  group.add(ptSensor);
  interactiveMeshes.push({ mesh: ptSensor, nameEn: 'Precision Platinum RTD Pt1000 Temperature Sensor', nameAr: 'حساس درجة الحرارة البلاتيني عالي الدقة Pt1000', componentId: 'ma_pt1000_sensor' });

  // 5. Front Color Touchscreen Display with Real-Time Drying Curve
  const touchGroup = new THREE.Group();
  touchGroup.position.set(0, 0.45, 1.06);
  touchGroup.rotation.x = -0.32;
  group.add(touchGroup);

  const touchPanel = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.16, 0.88), darkMetalMat);
  touchPanel.castShadow = true;
  touchGroup.add(touchPanel);

  const maTex = createCustomScreenTexture(
    'HALOGEN LOD • USP <731>',
    '2.34 %',
    'MC',
    'TEMP: 105.0 °C (Pt1000)',
    'DRYING CURVE ACTIVE',
    '#f59e0b',
    true
  );
  const touchScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 0.74), new THREE.MeshBasicMaterial({ map: maTex }));
  touchScreen.rotation.x = -Math.PI / 2;
  touchScreen.position.y = 0.085;
  touchGroup.add(touchScreen);
  interactiveMeshes.push({ mesh: touchPanel, nameEn: '7-Inch Touchscreen with Real-Time Drying Curve Graphing', nameAr: 'شاشة التحكم اللمسية الملونة مع الرسم البياني لمنحنى التجفيف', componentId: 'ma_touch_display' });

  return { group, ledMaterials, interactiveMeshes };
}

// =============================================================================
// 5. REALISTIC 3D AUTOMATED GRAVIMETRIC DILUTER & DISPENSER
// =============================================================================
export function buildRealisticGravimetricDiluter(accentColor: string = '#0ea5e9'): AnalyticalBalance3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.24, metalness: 0.18 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.45 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.92 });
  const peekMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.15 });
  const ptfeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45, metalness: 0.05 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.36, transmission: 0.88, roughness: 0.05, ior: 1.5 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.25, metalness: 0.3 });

  // 1. Main 0.01 mg EMFC Balance Base
  const baseBox = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.56, 2.5), bodyMat);
  baseBox.position.set(-0.45, 0.28, 0.05);
  baseBox.castShadow = true;
  group.add(baseBox);
  interactiveMeshes.push({ mesh: baseBox, nameEn: '0.01 mg Monolithic EMFC Weighing Cell & Draft Ring', nameAr: 'خلية الوزن الكهرومغناطيسية الأحادية 0.01 مغ', componentId: 'gd_emfc_weighing_core' });

  // 2. Glass Dosing Chamber & Bipolar Ionizer Ring
  const chamberBox = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.65, 1.65), glassMat);
  chamberBox.position.set(-0.45, 1.38, -0.15);
  group.add(chamberBox);

  [[-1.32, -0.97], [0.42, -0.97], [-1.32, 0.67], [0.42, 0.67]].forEach(([px, pz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.65, 14), steelMat);
    col.position.set(px, 1.38, pz);
    group.add(col);
  });

  const ionRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.035, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x06b6d4, emissiveIntensity: 1.2, roughness: 0.3 })
  );
  ionRing.rotation.x = Math.PI / 2;
  ionRing.position.set(-0.45, 1.12, -0.15);
  group.add(ionRing);
  interactiveMeshes.push({ mesh: ionRing, nameEn: 'Circular Bipolar Deionizer Ring & Draft Dome', nameAr: 'حلقة التأيين الثنائية وحجرة الحماية', componentId: 'gd_ionizer_ring' });

  // 3. Weighing Pan + Centered PEEK Vial Adapter + 20 mL Vial
  const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.04, 12), steelMat);
  pan.position.set(-0.45, 0.62, -0.15);
  group.add(pan);

  const adapter = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.16, 12), peekMat);
  adapter.position.set(-0.45, 0.72, -0.15);
  group.add(adapter);
  interactiveMeshes.push({ mesh: adapter, nameEn: 'Universal Centered Vial/Flask Holder', nameAr: 'حامل الفيالات والعبوات الممركز', componentId: 'gd_vial_adapter_turntable' });

  const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.42, 12), glassMat);
  vial.position.set(-0.45, 0.96, -0.15);
  group.add(vial);

  // 4. Overhead Motorized RFID Powder Dosing Turret & Cartridge
  const turretRoof = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.22, 1.76), bodyMat);
  turretRoof.position.set(-0.45, 2.31, -0.15);
  turretRoof.castShadow = true;
  group.add(turretRoof);

  const powderHead = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.20, 0.72, 12), peekMat);
  powderHead.position.set(-0.45, 2.65, -0.15);
  group.add(powderHead);

  const cartridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.12, 12), accentMat);
  cartridgeCap.position.set(-0.45, 2.98, -0.15);
  group.add(cartridgeCap);

  const dosingNozzle = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.34, 20), steelMat);
  dosingNozzle.rotation.x = Math.PI;
  dosingNozzle.position.set(-0.45, 1.98, -0.15);
  group.add(dosingNozzle);
  interactiveMeshes.push({ mesh: powderHead, nameEn: 'Motorized RFID Powder Dosing Head & Micro-Auger', nameAr: 'رأس تلقيم المساحيق الآلي بشريحة RFID', componentId: 'gd_powder_dosing_head' });

  // 5. Side Liquid Dispensing Pump Tower + Solvent Bottle + PTFE Line
  const pumpTower = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.35, 1.15), bodyMat);
  pumpTower.position.set(1.25, 0.675, -0.15);
  pumpTower.castShadow = true;
  group.add(pumpTower);

  const pumpBezel = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.55, 0.08), darkMat);
  pumpBezel.position.set(1.25, 0.92, 0.43);
  group.add(pumpBezel);

  // Adjacent HPLC Solvent Bottle (1L Amber/Clear Glass with GL45 Cap)
  const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.92, 12), glassMat);
  bottle.position.set(1.25, 1.81, -0.25);
  group.add(bottle);
  const solventLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.32, 0.55, 12), new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, roughness: 0.1 }));
  solventLiquid.position.set(1.25, 1.63, -0.25);
  group.add(solventLiquid);
  const gl45Cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 12), accentMat);
  gl45Cap.position.set(1.25, 2.33, -0.25);
  group.add(gl45Cap);

  // PTFE tubing curve from pump tower into chamber nozzle
  const tubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.25, 1.35, 0.25),
    new THREE.Vector3(0.95, 1.85, 0.25),
    new THREE.Vector3(0.25, 1.95, 0.10),
    new THREE.Vector3(-0.38, 1.48, -0.12),
  ]);
  const ptfeTube = new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 12, 0.022, 6, false), ptfeMat);
  group.add(ptfeTube);
  interactiveMeshes.push({ mesh: pumpTower, nameEn: 'High-Precision Liquid Dispensing Pump & PTFE Path', nameAr: 'مضخة صرف المذيبات الدقيقة ومسار PTFE', componentId: 'gd_solvent_pump_module' });

  // 6. Front Sloped Formulation Touchscreen Terminal
  const termGroup = new THREE.Group();
  termGroup.position.set(-0.45, 0.40, 1.10);
  termGroup.rotation.x = -0.34;
  group.add(termGroup);

  const termBox = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.15, 0.88), darkMat);
  termBox.castShadow = true;
  termGroup.add(termBox);

  const gdTex = createCustomScreenTexture(
    'GRAVIMETRIC DILUTER • USP <1251>',
    '1.0000',
    'mg/mL',
    'SOLID: 10.02 mg | ACN: 9.98 g',
    'RFID MATCH • LABEL PRINTED',
    '#38bdf8'
  );
  const gdScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.70, 0.74), new THREE.MeshBasicMaterial({ map: gdTex }));
  gdScreen.rotation.x = -Math.PI / 2;
  gdScreen.position.y = 0.08;
  termGroup.add(gdScreen);
  interactiveMeshes.push({ mesh: termBox, nameEn: 'Gravimetric Formulation Terminal & Barcode Engine', nameAr: 'وحدة التحكم بحساب التركيز ومحرك الباركود', componentId: 'gd_concentration_controller' });

  return { group, ledMaterials, interactiveMeshes };
}

// =============================================================================
// 6. REALISTIC 3D OIML E1/E2 CALIBRATION WEIGHT SET & METROLOGY KIT
// =============================================================================
export function buildRealisticCalibrationWeightSet(accentColor: string = '#0ea5e9'): AnalyticalBalance3DAssembly {
  const group = new THREE.Group();
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const interactiveMeshes: { mesh: THREE.Object3D; nameEn: string; nameAr: string; componentId?: string }[] = [];

  const alumCaseMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.28, metalness: 0.82 });
  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92, metalness: 0.02 });
  const e1SteelMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.06, metalness: 0.97 });
  const brassGoldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.16, metalness: 0.92 });
  const ptfeTipMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4, metalness: 0.05 });
  const glassSlideMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.45, transmission: 0.85, roughness: 0.06 });

  // 1. Metrology Storage Case Lower Box & Cushion Insert
  const lowerBox = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.46, 1.9), alumCaseMat);
  lowerBox.position.set(0, 0.23, 0.1);
  lowerBox.castShadow = true;
  lowerBox.receiveShadow = true;
  group.add(lowerBox);

  const velvetTray = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.08, 1.74), velvetMat);
  velvetTray.position.set(0, 0.44, 0.1);
  group.add(velvetTray);
  interactiveMeshes.push({ mesh: lowerBox, nameEn: 'Cleanroom Velvet-Lined Metrological Case', nameAr: 'الحقيبة الميتورولوجية المحكمة والمبطنة', componentId: 'cw_metrology_case' });

  // Hinged Upper Lid tilted open at 102° + ISO 17025 Certificate plaque inside lid
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.46, -0.84);
  lidPivot.rotation.x = -1.78; // Opened slightly past vertical
  group.add(lidPivot);

  const upperLid = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 1.9), alumCaseMat);
  upperLid.position.set(0, 0.07, 0.95);
  upperLid.castShadow = true;
  lidPivot.add(upperLid);

  const certTex = createCustomScreenTexture(
    'ISO/IEC 17025 CALIBRATION CERT',
    'OIML E1/E2',
    'k=2',
    'Density: 8000 ± 15 kg/m³',
    'PTB/NIST TRACEABLE • PASS',
    '#10b981'
  );
  const certPlaque = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.45), new THREE.MeshBasicMaterial({ map: certTex }));
  certPlaque.rotation.x = Math.PI / 2;
  certPlaque.position.set(0, -0.01, 0.95);
  lidPivot.add(certPlaque);
  interactiveMeshes.push({ mesh: certPlaque, nameEn: 'ISO/IEC 17025 Calibration Certificate & Dossier', nameAr: 'شهادة المعايرة المعتمدة ISO/IEC 17025', componentId: 'cw_iso17025_certificate' });

  // 2. Graduated Row of Mirror-Polished OIML E1/E2 Cylindrical Knob Weights (200g down to 1g)
  const weightSpecs = [
    { x: -1.02, z: -0.25, r: 0.22, h: 0.56 }, // 200 g
    { x: -0.52, z: -0.25, r: 0.18, h: 0.46 }, // 100 g
    { x: -0.10, z: -0.25, r: 0.14, h: 0.38 }, // 50 g
    { x: 0.24, z: -0.25, r: 0.11, h: 0.31 },  // 20 g
    { x: 0.52, z: -0.25, r: 0.11, h: 0.31 },  // 20 g*
    { x: 0.78, z: -0.25, r: 0.09, h: 0.26 },  // 10 g
    { x: 1.00, z: -0.25, r: 0.075, h: 0.21 }, // 5 g
    { x: 1.17, z: -0.25, r: 0.06, h: 0.17 },  // 2 g
  ];

  weightSpecs.forEach((w, idx) => {
    const wGroup = new THREE.Group();
    wGroup.position.set(w.x, 0.48, w.z);

    // Cylindrical body
    const body = new THREE.Mesh(new THREE.CylinderGeometry(w.r, w.r, w.h, 12), e1SteelMat);
    body.position.y = w.h / 2;
    body.castShadow = true;
    wGroup.add(body);

    // Tapered neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(w.r * 0.45, w.r * 0.65, w.h * 0.18, 12), e1SteelMat);
    neck.position.y = w.h + w.h * 0.09;
    wGroup.add(neck);

    // Grippable lifting knob head
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(w.r * 0.68, w.r * 0.62, w.h * 0.16, 12), e1SteelMat);
    knob.position.y = w.h + w.h * 0.24;
    knob.castShadow = true;
    wGroup.add(knob);

    group.add(wGroup);
    if (idx <= 2) {
      interactiveMeshes.push({ mesh: body, nameEn: 'OIML E1/E2 Monolithic Cylindrical Knob Weights (1 g–200 g)', nameAr: 'الكتل الأسطوانية العيارية المصمتة (1 غ–200 غ)', componentId: 'cw_e1_knob_weights' });
    }
  });

  // 3. Fractional Milligram Sub-Tray with Polygonal/Wire Weights & Glass Cover (1 mg – 500 mg)
  const mgTray = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.52), velvetMat);
  mgTray.position.set(0.65, 0.48, 0.48);
  group.add(mgTray);

  [-0.4, -0.2, 0.0, 0.2, 0.4].forEach((ox, i) => {
    const mgPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.065 - i * 0.008, 0.065 - i * 0.008, 0.015, i % 2 === 0 ? 5 : 4), brassGoldMat);
    mgPlate.position.set(0.65 + ox, 0.52, 0.48);
    group.add(mgPlate);
  });

  const mgGlassSlide = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.02, 0.48), glassSlideMat);
  mgGlassSlide.position.set(0.65, 0.55, 0.48);
  group.add(mgGlassSlide);
  interactiveMeshes.push({ mesh: mgGlassSlide, nameEn: 'Milligram Fractional Wire & Leaf Weights (1 mg–500 mg)', nameAr: 'الكتل الكسرية الملليغرامية (1–500 مغ)', componentId: 'cw_fractional_wire_weights' });

  // 4. Non-Magnetic Carbon/PTFE-Tipped Metrology Forceps
  const forcepsGroup = new THREE.Group();
  forcepsGroup.position.set(-0.68, 0.51, 0.52);
  const arm1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.025, 0.03), e1SteelMat);
  arm1.rotation.y = 0.06;
  arm1.position.z = 0.02;
  const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.025, 0.03), e1SteelMat);
  arm2.rotation.y = -0.06;
  arm2.position.z = -0.02;
  const ptfeTip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 0.08), ptfeTipMat);
  ptfeTip.position.x = 0.44;
  forcepsGroup.add(arm1, arm2, ptfeTip);
  group.add(forcepsGroup);
  interactiveMeshes.push({ mesh: ptfeTip, nameEn: 'Non-Magnetic Carbon / PTFE-Tipped Forceps', nameAr: 'الملاقط الميتورولوجية برؤوس PTFE وقفازات قطنية', componentId: 'cw_nonmagnetic_forceps' });

  // 5. Companion Digital Environmental & Air Buoyancy Monitor Module (Right of case)
  const envUnit = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.24, 1.05), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.4 }));
  envUnit.position.set(1.92, 0.12, 0.22);
  envUnit.castShadow = true;
  group.add(envUnit);

  const envTex = createCustomScreenTexture(
    'AIR BUOYANCY MONITOR',
    '1.200 kg/m³',
    '',
    'T:20.0°C  RH:45.0%',
    'P: 1013.2 hPa (CIPM)',
    '#38bdf8'
  );
  const envScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.85), new THREE.MeshBasicMaterial({ map: envTex }));
  envScreen.rotation.x = -Math.PI / 2;
  envScreen.position.set(1.92, 0.245, 0.22);
  group.add(envScreen);
  interactiveMeshes.push({ mesh: envUnit, nameEn: 'Environmental Climate & Air Buoyancy Monitor', nameAr: 'وحدة رصد الظروف الجوية وتصحيح الطفو الهوائي', componentId: 'cw_environmental_buoyancy_monitor' });

  return { group, ledMaterials, interactiveMeshes };
}

