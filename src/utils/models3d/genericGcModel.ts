import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 7 modular sub-assemblies of `generic_gc`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  gc_chassis_cavity: {
    id: 'gc_chassis_cavity',
    nameAr: 'الهيكل الرئيسي وتجويف الفرن المعزول',
    nameEn: 'Main Chassis & Insulated Oven Cavity',
    roleAr:
      'يشكّل القاعدة المكتبية الثابتة ويحتوي على تجويف فرن معزول حرارياً مع مروحة تدوير هواء وسخان كهربائي لضمان توزيع حراري متجانس حول العمود.',
    roleEn:
      'Provides the rigid benchtop housing containing a thermally insulated oven cavity with a circulation fan and heating coil for uniform column temperature.',
    specsAr: 'عزل حراري حتى 450 °C • مروحة تدوير خلفية • لوحة إلكترونيات جانبية',
    specsEn: 'Insulated to 450 °C • Rear Circulation Fan • Electronics Bay',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  gc_oven_door: {
    id: 'gc_oven_door',
    nameAr: 'باب فرن العمود والشاشة الرقمية',
    nameEn: 'Column Oven Door & Display',
    roleAr:
      'يعزل حرارة الفرن أثناء التحليل ويوفر فتحات تبريد خلفية سريعة لإعادة التوازن، مع شاشة رقمية تعرض درجة حرارة الفرن وحالة الغاز الحامل.',
    roleEn:
      'Seals the heated oven chamber during runs, includes rapid-cooldown ventilation vents, and features a live readout for oven temperature and carrier gas status.',
    specsAr: 'عرض حي 250.0 °C • مؤشر تدفق الهيليوم • مقبض إغلاق معزول',
    specsEn: 'Live 250.0 °C Readout • Carrier Gas Status • Insulated Latch',
    accentHex: '#0D9488',
    explodeOffset: [0, 0, 0.92],
  },
  gc_capillary_column: {
    id: 'gc_capillary_column',
    nameAr: 'العمود الشعري الملفوف على حامله المعدني',
    nameEn: 'Coiled Capillary Column',
    roleAr:
      'قلب عملية الفصل في GC؛ حيث يمر الغاز الحامل مع المركبات المتطايرة داخل أنبوب السيليكا المنصهرة المغلف بطور ساكن فتُفصل حسب درجة الغليان والقطبية.',
    roleEn:
      'The core separation element: volatile analytes carried by inert gas partition along a coated fused-silica capillary tube by boiling point and polarity.',
    specsAr: 'سيليكا منصهرة • طول 30 m • قطر داخلي 0.25 mm • حامل شبكي فولاذي',
    specsEn: 'Fused Silica • 30 m × 0.25 mm ID • Stainless Wire Cage',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.22, 0.56],
  },
  gc_autosampler_tower: {
    id: 'gc_autosampler_tower',
    nameAr: 'برج الحقن التلقائي للعينات (ALS)',
    nameEn: 'Autosampler Tower / ALS',
    roleAr:
      'يسحب حجماً ميكروليترياً دقيقاً من قارورة العينة بواسطة محقنة فولاذية سريعة الحركة ويحقنه عمودياً عبر الحاجز المطاطي داخل حجرة التبخير.',
    roleEn:
      'Rapidly draws precise microliter aliquots using an automated syringe tower and injects vertically through the septum into the heated inlet.',
    specsAr: 'حقن سريع < 100 ms • إبرة 10 µL • دقة تكرار عالية',
    specsEn: 'Fast Injection < 100 ms • 10 µL Syringe • High Repeatability',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.68, 0],
  },
  gc_vial_tray: {
    id: 'gc_vial_tray',
    nameAr: 'صينية القوارير (Sample Vial Tray)',
    nameEn: 'Sample Vial Tray',
    roleAr:
      'تنظم قوارير العينات القياسية والاختبارية بأغطية حاجز مطاطي (Septum) لتسهيل التشغيل المتسلسل التلقائي دون تدخل يدوي مستمر.',
    roleEn:
      'Organizes standard and unknown sample vials fitted with crimp septum caps to support unattended automated analytical sequences.',
    specsAr: 'قوارير زجاجية 2 mL • أغطية مرمّزة لونياً • تشغيل متسلسل',
    specsEn: '2 mL Glass Vials • Color-Coded Crimp Caps • Sequence Rack',
    accentHex: '#14B8A6',
    explodeOffset: [0.16, 0.44, 0.42],
  },
  gc_inlet_epc: {
    id: 'gc_inlet_epc',
    nameAr: 'مدخل الحقن ووحدة التحكم بالغاز (EPC)',
    nameEn: 'Split/Splitless Inlet & EPC',
    roleAr:
      'يبخّر العينة السائلة فوراً عند حرارة عالية ويمزجها بالغاز الحامل مع ضبط إلكتروني دقيق للضغط ونسبة التقسيم (Split Ratio) عبر وحدة EPC.',
    roleEn:
      'Instantly vaporizes injected liquid samples into the carrier gas stream while the EPC manifold electronically regulates pressure, flow, and split ratio.',
    specsAr: 'نمط Split / Splitless • تحكم ضغط إلكتروني EPC • مرشح تبطين زجاجي',
    specsEn: 'Split / Splitless Mode • Electronic Pressure Control • Glass Liner',
    accentHex: '#0EA5E9',
    explodeOffset: [-0.62, 0.48, -0.04],
  },
  gc_detector_fid: {
    id: 'gc_detector_fid',
    nameAr: 'وحدة الكاشف (FID/TCD) وأنبوب الغاز الحامل',
    nameEn: 'FID/TCD Detector & Carrier Gas Line',
    roleAr:
      'تستقبل المركبات الخارجة من نهاية العمود الشعري وتؤيّنها (أو تقيس توصيلها الحراري) لإنتاج إشارة كهربائية دقيقة ترسم قمم الكروماتوغرام.',
    roleEn:
      'Ionizes eluting organic compounds in a hydrogen-air flame (or measures thermal conductivity in TCD) to generate crisp chromatographic peak signals.',
    specsAr: 'حساسية عالية جداً • خط غاز حامل فولاذي/نحاسي • زعانف تبريد',
    specsEn: 'High Sensitivity • Carrier Gas Line • Finned Collector Chimney',
    accentHex: '#F59E0B',
    explodeOffset: [0.64, 0.50, 0],
  },
};

/**
 * Balanced 3/4 benchtop framing preset tuned for horizontal GC width and vertical ALS tower.
 */
export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.15, 1.05, 2.85],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createGcOvenScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(20, 184, 166, 0.4)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(20, 24, 10, canvas.height - 48);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 24px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('GC COLUMN OVEN', 46, 52);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 54px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('250.0 °C', 46, 114);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('CARRIER He: 1.2 mL/min • READY', 46, 150);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createMiniReadoutTexture(title: string, value: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 256, 96);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 8, 96);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText(title, 20, 32);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText(value, 20, 74);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function addLed(parent: THREE.Group, x: number, y: number, z: number, colorHex: string, w = 0.06) {
  const led = new THREE.Mesh(
    new THREE.BoxGeometry(w, 0.015, 0.014),
    new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.9,
      roughness: 0.3,
      metalness: 0.1,
    })
  );
  led.position.set(x, y, z);
  parent.add(led);
}

/**
 * Standalone procedural 3D model for `generic_gc` (Gas Chromatography System).
 * Low-poly (~2.5k–3.8k triangles), grounded strictly at y = 0, zero dynamic shadows.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_gc_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeChassisMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xe6ecf2,
      roughness: 0.42,
      metalness: 0.14,
    });
  const makeDarkNavyMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.5,
      metalness: 0.3,
    });
  const makeDeepSlateMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.52,
      metalness: 0.38,
    });
  const makeTrimMat = (hex: number) =>
    new THREE.MeshStandardMaterial({
      color: hex,
      roughness: 0.34,
      metalness: 0.46,
    });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xcfd8e3,
      roughness: 0.24,
      metalness: 0.88,
    });
  const makeBrassMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xd4a44a,
      roughness: 0.28,
      metalness: 0.84,
    });
  const makeRubberMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.88,
      metalness: 0.04,
    });

  // Main benchtop geometry dimensions
  const footH = 0.055;
  const bodyBottomY = footH;
  const bodyH = 0.96;
  const bodyTopY = bodyBottomY + bodyH; // 1.015
  const totalW = 1.88; // x: -0.94 to +0.94
  const totalD = 1.10; // z: -0.55 to +0.55
  const rightBayW = 0.56; // x: +0.38 to +0.94
  const cavityLeftX = -0.84;
  const cavityRightX = 0.34;
  const cavityCenterX = (cavityLeftX + cavityRightX) / 2; // -0.25
  const cavityW = cavityRightX - cavityLeftX; // 1.18
  const cavityBottomY = bodyBottomY + 0.09; // 0.145
  const cavityTopY = bodyTopY - 0.10; // 0.915
  const cavityCenterY = (cavityBottomY + cavityTopY) / 2; // 0.53
  const cavityH = cavityTopY - cavityBottomY; // 0.77
  const cavityBackZ = -0.34;

  // -------------------------------------------------------
  // 1. MAIN CHASSIS & INSULATED OVEN CAVITY (FIXED REFERENCE)
  // -------------------------------------------------------
  const chassisGroup = new THREE.Group();
  const chassisBodyMat = makeChassisMat();
  const chassisNavyMat = makeDarkNavyMat();
  const chassisSlateMat = makeDeepSlateMat();
  const foilMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.38,
    metalness: 0.72,
  });

  // 4 rubber leveling feet grounded at y = 0
  const footGeo = new THREE.CylinderGeometry(0.072, 0.08, footH, 16);
  const footPositions: [number, number][] = [
    [-0.78, -0.40],
    [0.78, -0.40],
    [-0.78, 0.40],
    [0.78, 0.40],
  ];
  const rubberMat = makeRubberMat();
  footPositions.forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(footGeo, rubberMat);
    foot.position.set(fx, footH / 2, fz);
    chassisGroup.add(foot);
  });

  // Bottom slab spanning full width
  const bottomSlab = new THREE.Mesh(
    new THREE.BoxGeometry(totalW, 0.09, totalD),
    chassisSlateMat
  );
  bottomSlab.position.set(0, bodyBottomY + 0.045, 0);
  chassisGroup.add(bottomSlab);

  // Top roof slab spanning full width
  const topSlab = new THREE.Mesh(
    new THREE.BoxGeometry(totalW, 0.10, totalD),
    chassisBodyMat
  );
  topSlab.position.set(0, bodyTopY - 0.05, 0);
  chassisGroup.add(topSlab);

  // Left outer wall framing the cavity
  const leftWallW = 0.10;
  const leftWall = new THREE.Mesh(
    new THREE.BoxGeometry(leftWallW, cavityH, totalD),
    chassisBodyMat
  );
  leftWall.position.set(-totalW / 2 + leftWallW / 2, cavityCenterY, 0);
  chassisGroup.add(leftWall);

  // Rear structural enclosure behind cavity
  const rearDepth = totalD / 2 + cavityBackZ; // 0.21
  const rearWall = new THREE.Mesh(
    new THREE.BoxGeometry(totalW - rightBayW, cavityH, rearDepth),
    chassisBodyMat
  );
  rearWall.position.set(-rightBayW / 2, cavityCenterY, -totalD / 2 + rearDepth / 2);
  chassisGroup.add(rearWall);

  // Right-side electronics tower bay (solid block)
  const rightBay = new THREE.Mesh(
    new THREE.BoxGeometry(rightBayW + 0.04, cavityH, totalD),
    chassisBodyMat
  );
  rightBay.position.set(totalW / 2 - (rightBayW + 0.04) / 2, cavityCenterY, 0);
  chassisGroup.add(rightBay);

  // Dark anodized trim & front face on the right electronics bay
  const rightFrontPanel = new THREE.Mesh(
    new THREE.BoxGeometry(rightBayW - 0.04, bodyH - 0.08, 0.032),
    chassisNavyMat
  );
  rightFrontPanel.position.set(totalW / 2 - rightBayW / 2, bodyBottomY + bodyH / 2, totalD / 2 + 0.01);
  chassisGroup.add(rightFrontPanel);

  // Teal & Amber accent strips along sides
  const sideTealTrim = new THREE.Mesh(
    new THREE.BoxGeometry(0.022, bodyH - 0.08, totalD - 0.12),
    makeTrimMat(0x0d9488)
  );
  sideTealTrim.position.set(totalW / 2 + 0.008, bodyBottomY + bodyH / 2, 0);
  const sideLeftTrim = new THREE.Mesh(
    new THREE.BoxGeometry(0.022, bodyH - 0.08, totalD - 0.12),
    makeTrimMat(0x0d9488)
  );
  sideLeftTrim.position.set(-totalW / 2 - 0.008, bodyBottomY + bodyH / 2, 0);
  chassisGroup.add(sideTealTrim, sideLeftTrim);

  // Front electronics bay subtle vents & power LED
  for (let i = 0; i < 6; i++) {
    const slot = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.018, 0.018),
      makeRubberMat()
    );
    slot.position.set(totalW / 2 - rightBayW / 2, 0.28 + i * 0.055, totalD / 2 + 0.024);
    chassisGroup.add(slot);
  }
  const gcBadge = new THREE.Mesh(
    new THREE.PlaneGeometry(0.34, 0.13),
    new THREE.MeshBasicMaterial({
      map: createMiniReadoutTexture('GC-2040 SERIES', 'EPC ACTIVE', '#14b8a6'),
    })
  );
  gcBadge.position.set(totalW / 2 - rightBayW / 2, 0.78, totalD / 2 + 0.029);
  chassisGroup.add(gcBadge);
  addLed(chassisGroup, totalW / 2 - 0.12, 0.89, totalD / 2 + 0.026, '#14b8a6', 0.08);
  addLed(chassisGroup, totalW / 2 - 0.24, 0.89, totalD / 2 + 0.026, '#f59e0b', 0.055);

  // Inner thermal foil walls lining the oven cavity
  const backFoil = new THREE.Mesh(new THREE.PlaneGeometry(cavityW, cavityH), foilMat);
  backFoil.position.set(cavityCenterX, cavityCenterY, cavityBackZ + 0.01);
  const floorFoil = new THREE.Mesh(
    new THREE.PlaneGeometry(cavityW, totalD / 2 - cavityBackZ),
    foilMat
  );
  floorFoil.rotation.x = -Math.PI / 2;
  floorFoil.position.set(cavityCenterX, cavityBottomY + 0.004, (cavityBackZ + totalD / 2) / 2);
  const ceilFoil = new THREE.Mesh(
    new THREE.PlaneGeometry(cavityW, totalD / 2 - cavityBackZ),
    foilMat
  );
  ceilFoil.rotation.x = Math.PI / 2;
  ceilFoil.position.set(cavityCenterX, cavityTopY - 0.004, (cavityBackZ + totalD / 2) / 2);
  chassisGroup.add(backFoil, floorFoil, ceilFoil);

  // Rear circular heating fan shroud + warm amber heater coil inside cavity
  const fanShroud = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.04, 24),
    makeSteelMat()
  );
  fanShroud.rotation.x = Math.PI / 2;
  fanShroud.position.set(cavityCenterX, cavityCenterY, cavityBackZ + 0.032);
  const fanHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 0.055, 16),
    chassisNavyMat
  );
  fanHub.rotation.x = Math.PI / 2;
  fanHub.position.set(cavityCenterX, cavityCenterY, cavityBackZ + 0.042);
  const heaterCoil = new THREE.Mesh(
    new THREE.TorusGeometry(0.30, 0.015, 10, 32),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      roughness: 0.35,
      metalness: 0.65,
    })
  );
  heaterCoil.position.set(cavityCenterX, cavityCenterY, cavityBackZ + 0.042);
  chassisGroup.add(fanShroud, fanHub, heaterCoil);

  // Oven fan blades (6 angled low-poly paddles)
  const bladeGeo = new THREE.BoxGeometry(0.055, 0.16, 0.012);
  const bladeMat = makeSteelMat();
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.set(
      cavityCenterX + Math.cos(angle) * 0.125,
      cavityCenterY + Math.sin(angle) * 0.125,
      cavityBackZ + 0.056
    );
    blade.rotation.z = angle + 0.45;
    chassisGroup.add(blade);
  }

  // Dark recess collar on the top roof where inlet & detector seat
  const topTrimBand = new THREE.Mesh(
    new THREE.BoxGeometry(totalW - 0.12, 0.022, 0.06),
    chassisNavyMat
  );
  topTrimBand.position.set(0, bodyTopY + 0.008, totalD / 2 - 0.04);
  chassisGroup.add(topTrimBand);

  registerInstrumentPart(root, chassisGroup, partsMeta.gc_chassis_cavity, handles);

  // -------------------------------------------------------
  // 2. COLUMN OVEN DOOR & DIGITAL DISPLAY (+Z)
  // -------------------------------------------------------
  const doorGroup = new THREE.Group();
  const doorW = cavityW + 0.06;
  const doorH = cavityH + 0.08;
  const doorD = 0.065;
  const doorZ = totalD / 2 + doorD / 2 - 0.004;

  const doorPanel = new THREE.Mesh(
    new THREE.BoxGeometry(doorW, doorH, doorD),
    makeChassisMat()
  );
  doorPanel.position.set(cavityCenterX, cavityCenterY, doorZ);
  doorGroup.add(doorPanel);

  // Dark recessed door bezel frame
  const doorBezel = new THREE.Mesh(
    new THREE.BoxGeometry(doorW - 0.08, doorH - 0.09, 0.022),
    makeDarkNavyMat()
  );
  doorBezel.position.set(cavityCenterX, cavityCenterY, doorZ + doorD / 2 + 0.004);
  doorGroup.add(doorBezel);

  // Digital temperature & carrier gas OLED display
  const ovenScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.23),
    new THREE.MeshBasicMaterial({ map: createGcOvenScreenTexture() })
  );
  ovenScreen.position.set(cavityCenterX - 0.08, cavityCenterY + 0.14, doorZ + doorD / 2 + 0.017);
  doorGroup.add(ovenScreen);

  // Status LED bars beside display
  addLed(doorGroup, cavityCenterX + 0.36, cavityCenterY + 0.20, doorZ + doorD / 2 + 0.016, '#14b8a6', 0.09);
  addLed(doorGroup, cavityCenterX + 0.36, cavityCenterY + 0.14, doorZ + doorD / 2 + 0.016, '#f59e0b', 0.09);

  // Horizontal cooling vent louvres on lower half of door
  for (let i = 0; i < 4; i++) {
    const vent = new THREE.Mesh(
      new THREE.BoxGeometry(0.82, 0.022, 0.018),
      makeRubberMat()
    );
    vent.position.set(cavityCenterX - 0.04, cavityCenterY - 0.10 - i * 0.06, doorZ + doorD / 2 + 0.014);
    doorGroup.add(vent);
  }

  // Left vertical hinge barrels
  const hingeGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.10, 12);
  const hingeMat = makeSteelMat();
  const hTop = new THREE.Mesh(hingeGeo, hingeMat);
  hTop.position.set(cavityCenterX - doorW / 2 - 0.01, cavityCenterY + 0.24, doorZ - 0.01);
  const hBot = new THREE.Mesh(hingeGeo, hingeMat);
  hBot.position.set(cavityCenterX - doorW / 2 - 0.01, cavityCenterY - 0.24, doorZ - 0.01);
  doorGroup.add(hTop, hBot);

  // Right vertical amber-accent latch handle
  const handleBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.042, 0.28, 0.055),
    makeTrimMat(0xf59e0b)
  );
  handleBar.position.set(cavityCenterX + doorW / 2 - 0.06, cavityCenterY, doorZ + doorD / 2 + 0.028);
  doorGroup.add(handleBar);

  // Teal accent line across bottom edge of door
  const doorAccent = new THREE.Mesh(
    new THREE.BoxGeometry(doorW - 0.12, 0.018, 0.016),
    makeTrimMat(0x0d9488)
  );
  doorAccent.position.set(cavityCenterX, cavityCenterY - doorH / 2 + 0.032, doorZ + doorD / 2 + 0.014);
  doorGroup.add(doorAccent);

  registerInstrumentPart(root, doorGroup, partsMeta.gc_oven_door, handles);

  // -------------------------------------------------------
  // 3. COILED CAPILLARY COLUMN (INSIDE OVEN, +Z +Y)
  // -------------------------------------------------------
  const colGroup = new THREE.Group();
  const colCenterZ = 0.08;
  const colSteel = makeSteelMat();
  const polyimideMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.28,
    metalness: 0.78,
  });

  // 3-ring stainless steel wire basket frame
  const cageRadii = [0.24, 0.275];
  cageRadii.forEach((r, idx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 8, 28), colSteel);
    ring.position.set(cavityCenterX, cavityCenterY, colCenterZ + (idx === 0 ? -0.045 : 0.045));
    colGroup.add(ring);
  });

  // 4 radial basket struts connecting front & rear cage rings
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.09, 0.095), colSteel);
    strut.position.set(
      cavityCenterX + Math.cos(ang) * 0.258,
      cavityCenterY + Math.sin(ang) * 0.258,
      colCenterZ
    );
    strut.rotation.z = ang;
    colGroup.add(strut);
  }

  // Coiled amber polyimide fused-silica capillary windings
  for (let i = 0; i < 4; i++) {
    const r = 0.215 + i * 0.014;
    const zOff = colCenterZ - 0.03 + i * 0.02;
    const winding = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0095, 8, 36), polyimideMat);
    winding.position.set(cavityCenterX, cavityCenterY, zOff);
    colGroup.add(winding);
  }

  // Hanging support bracket hooking the cage toward the oven ceiling
  const hookBar = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.14, 0.04), colSteel);
  hookBar.position.set(cavityCenterX, cavityCenterY + 0.30, colCenterZ - 0.02);
  colGroup.add(hookBar);

  // Two capillary transfer stubs rising cleanly to inlet (left) & detector (right)
  const inletCapCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(cavityCenterX - 0.20, cavityCenterY + 0.12, colCenterZ + 0.02),
    new THREE.Vector3(cavityCenterX - 0.24, cavityCenterY + 0.28, colCenterZ - 0.04),
    new THREE.Vector3(-0.46, cavityTopY - 0.01, -0.02),
  ]);
  const detCapCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(cavityCenterX + 0.20, cavityCenterY + 0.12, colCenterZ + 0.02),
    new THREE.Vector3(cavityCenterX + 0.26, cavityCenterY + 0.28, colCenterZ - 0.04),
    new THREE.Vector3(0.32, cavityTopY - 0.01, -0.04),
  ]);
  colGroup.add(
    new THREE.Mesh(new THREE.TubeGeometry(inletCapCurve, 14, 0.0065, 6, false), polyimideMat),
    new THREE.Mesh(new THREE.TubeGeometry(detCapCurve, 14, 0.0065, 6, false), polyimideMat)
  );

  // Brass Swagelok-style nut ferrules at top stubs
  const ferruleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.038, 6);
  const fIn = new THREE.Mesh(ferruleGeo, makeBrassMat());
  fIn.position.set(-0.46, cavityTopY - 0.018, -0.02);
  const fDet = new THREE.Mesh(ferruleGeo, makeBrassMat());
  fDet.position.set(0.32, cavityTopY - 0.018, -0.04);
  colGroup.add(fIn, fDet);

  registerInstrumentPart(root, colGroup, partsMeta.gc_capillary_column, handles);

  // -------------------------------------------------------
  // 4. AUTOSAMPLER TOWER / ALS (+Y)
  // -------------------------------------------------------
  const alsGroup = new THREE.Group();
  const alsX = -0.34;
  const alsZ = -0.02;
  const towerBaseY = bodyTopY + 0.17; // Sits directly above the inlet dome

  // Support collar connecting to inlet bay
  const alsCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.165, 0.075, 18),
    makeDarkNavyMat()
  );
  alsCollar.position.set(alsX, towerBaseY + 0.0375, alsZ);
  alsGroup.add(alsCollar);

  // Main cylindrical/stepped ALS tower housing
  const towerH = 0.58;
  const towerBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.135, 0.14, towerH, 20),
    makeChassisMat()
  );
  towerBody.position.set(alsX, towerBaseY + 0.075 + towerH / 2, alsZ);
  alsGroup.add(towerBody);

  // Dark navy top cap dome & teal accent ring
  const towerCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.125, 0.142, 0.095, 20),
    makeDarkNavyMat()
  );
  towerCap.position.set(alsX, towerBaseY + 0.075 + towerH + 0.045, alsZ);
  const towerRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.143, 0.143, 0.028, 20),
    makeTrimMat(0x0284c7)
  );
  towerRing.position.set(alsX, towerBaseY + 0.075 + towerH - 0.04, alsZ);
  alsGroup.add(towerCap, towerRing);

  // Front recessed vertical syringe drive window + gleaming needle/plunger arm
  const syringeSlot = new THREE.Mesh(
    new THREE.BoxGeometry(0.085, 0.36, 0.04),
    makeDarkNavyMat()
  );
  syringeSlot.position.set(alsX, towerBaseY + 0.34, alsZ + 0.125);
  const syringeBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.014, 0.22, 10),
    new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.78,
      roughness: 0.12,
    })
  );
  syringeBarrel.position.set(alsX, towerBaseY + 0.31, alsZ + 0.145);
  const plungerArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.055, 0.042, 0.045),
    makeSteelMat()
  );
  plungerArm.position.set(alsX, towerBaseY + 0.43, alsZ + 0.145);
  const needle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0045, 0.0045, 0.16, 6),
    makeSteelMat()
  );
  needle.position.set(alsX, towerBaseY + 0.15, alsZ + 0.145);
  alsGroup.add(syringeSlot, syringeBarrel, plungerArm, needle);

  // Tiny ALS readout screen
  const alsScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 0.055),
    new THREE.MeshBasicMaterial({
      map: createMiniReadoutTexture('ALS TOWER', '1.0 µL', '#38bdf8'),
    })
  );
  alsScreen.position.set(alsX, towerBaseY + 0.56, alsZ + 0.14);
  alsGroup.add(alsScreen);

  addLed(alsGroup, alsX, towerBaseY + 0.70, alsZ + 0.136, '#38bdf8', 0.055);
  registerInstrumentPart(root, alsGroup, partsMeta.gc_autosampler_tower, handles);

  // -------------------------------------------------------
  // 5. SAMPLE VIAL TRAY (+Y, +Z, slight +X)
  // -------------------------------------------------------
  const trayGroup = new THREE.Group();
  const trayX = 0.11;
  const trayZ = 0.24;
  const trayW = 0.44;
  const trayD = 0.34;
  const trayH = 0.058;

  const rackBase = new THREE.Mesh(
    new THREE.BoxGeometry(trayW, trayH, trayD),
    makeDarkNavyMat()
  );
  rackBase.position.set(trayX, bodyTopY + trayH / 2, trayZ);
  trayGroup.add(rackBase);

  const rackRim = new THREE.Mesh(
    new THREE.BoxGeometry(trayW + 0.02, 0.018, trayD + 0.02),
    makeTrimMat(0x0d9488)
  );
  rackRim.position.set(trayX, bodyTopY + 0.012, trayZ);
  trayGroup.add(rackRim);

  // 12 miniature GC vials (4 cols × 3 rows)
  const vialGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf1f5f9,
    transparent: true,
    opacity: 0.72,
    roughness: 0.12,
  });
  const vialGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.095, 10);
  const capGeo = new THREE.CylinderGeometry(0.027, 0.027, 0.022, 10);
  const capPalette = [0x0d9488, 0x0284c7, 0xf59e0b, 0x6366f1];

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const vx = trayX - 0.135 + col * 0.09;
      const vz = trayZ - 0.092 + row * 0.092;
      const vial = new THREE.Mesh(vialGeo, vialGlassMat);
      vial.position.set(vx, bodyTopY + trayH + 0.0475, vz);
      const cap = new THREE.Mesh(
        capGeo,
        new THREE.MeshStandardMaterial({
          color: capPalette[(row * 4 + col) % capPalette.length],
          roughness: 0.34,
          metalness: 0.28,
        })
      );
      cap.position.set(vx, bodyTopY + trayH + 0.102, vz);
      trayGroup.add(vial, cap);
    }
  }

  registerInstrumentPart(root, trayGroup, partsMeta.gc_vial_tray, handles);

  // -------------------------------------------------------
  // 6. SPLIT/SPLITLESS INLET & EPC MANIFOLD (-X, +Y)
  // -------------------------------------------------------
  const inletGroup = new THREE.Group();
  const inletBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.055, 0.32),
    makeDeepSlateMat()
  );
  inletBase.position.set(alsX, bodyTopY + 0.0275, alsZ);
  inletGroup.add(inletBase);

  const inletDome = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.11, 0.115, 16),
    makeSteelMat()
  );
  inletDome.position.set(alsX, bodyTopY + 0.055 + 0.0575, alsZ);
  const septumCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.058, 0.028, 12),
    makeTrimMat(0x0284c7)
  );
  septumCap.position.set(alsX, bodyTopY + 0.184, alsZ);
  inletGroup.add(inletDome, septumCap);

  // EPC (Electronic Pneumatic Control) box on top-left corner
  const epcX = -0.72;
  const epcZ = -0.14;
  const epcBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.22, 0.34),
    makeDarkNavyMat()
  );
  epcBox.position.set(epcX, bodyTopY + 0.11, epcZ);
  const epcScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.20, 0.08),
    new THREE.MeshBasicMaterial({
      map: createMiniReadoutTexture('EPC SPLIT', '14.2 psi', '#0ea5e9'),
    })
  );
  epcScreen.position.set(epcX, bodyTopY + 0.13, epcZ + 0.173);
  inletGroup.add(epcBox, epcScreen);

  // Brass gas regulators linking EPC to inlet
  const regGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.048, 8);
  regGeo.rotateZ(Math.PI / 2);
  const reg1 = new THREE.Mesh(regGeo, makeBrassMat());
  reg1.position.set(epcX + 0.155, bodyTopY + 0.09, epcZ + 0.05);
  const epcTubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(epcX + 0.16, bodyTopY + 0.09, epcZ + 0.05),
    new THREE.Vector3(-0.48, bodyTopY + 0.10, -0.06),
    new THREE.Vector3(alsX - 0.09, bodyTopY + 0.10, alsZ),
  ]);
  const epcTube = new THREE.Mesh(
    new THREE.TubeGeometry(epcTubeCurve, 10, 0.0085, 6, false),
    makeBrassMat()
  );
  inletGroup.add(reg1, epcTube);

  registerInstrumentPart(root, inletGroup, partsMeta.gc_inlet_epc, handles);

  // -------------------------------------------------------
  // 7. FID/TCD DETECTOR & CARRIER GAS LINE (+X, +Y)
  // -------------------------------------------------------
  const detGroup = new THREE.Group();
  const detX = 0.62;
  const detZ = -0.08;

  const detPlinth = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.065, 0.42),
    makeDeepSlateMat()
  );
  detPlinth.position.set(detX, bodyTopY + 0.0325, detZ);
  detGroup.add(detPlinth);

  const detBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.24, 0.34),
    makeChassisMat()
  );
  detBody.position.set(detX, bodyTopY + 0.065 + 0.12, detZ);
  const detBand = new THREE.Mesh(
    new THREE.BoxGeometry(0.352, 0.036, 0.352),
    makeTrimMat(0xf59e0b)
  );
  detBand.position.set(detX, bodyTopY + 0.21, detZ);
  detGroup.add(detBody, detBand);

  // FID vertical stainless flame chimney with cooling fins
  const chimney = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.084, 0.22, 16),
    makeSteelMat()
  );
  chimney.position.set(detX, bodyTopY + 0.305 + 0.11, detZ);
  detGroup.add(chimney);

  const finGeo = new THREE.CylinderGeometry(0.105, 0.105, 0.014, 16);
  for (let i = 0; i < 3; i++) {
    const fin = new THREE.Mesh(finGeo, makeSteelMat());
    fin.position.set(detX, bodyTopY + 0.36 + i * 0.048, detZ);
    detGroup.add(fin);
  }

  const collectorCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.064, 0.072, 0.055, 16),
    makeDarkNavyMat()
  );
  collectorCap.position.set(detX, bodyTopY + 0.54, detZ);
  detGroup.add(collectorCap);

  const detScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.085),
    new THREE.MeshBasicMaterial({
      map: createMiniReadoutTexture('FID DETECTOR', '300 °C • LIT', '#f59e0b'),
    })
  );
  detScreen.position.set(detX, bodyTopY + 0.145, detZ + 0.173);
  detGroup.add(detScreen);

  // Swept carrier gas stainless/brass feed tube descending down the right-rear edge
  const carrierCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(detX + 0.17, bodyTopY + 0.15, detZ),
    new THREE.Vector3(totalW / 2 + 0.055, bodyTopY + 0.14, detZ - 0.04),
    new THREE.Vector3(totalW / 2 + 0.065, bodyBottomY + 0.55, -0.32),
    new THREE.Vector3(totalW / 2 + 0.065, bodyBottomY + 0.22, -0.44),
  ]);
  const carrierTube = new THREE.Mesh(
    new THREE.TubeGeometry(carrierCurve, 18, 0.010, 8, false),
    makeBrassMat()
  );
  const rearBulkhead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.055, 8),
    makeSteelMat()
  );
  rearBulkhead.rotation.z = Math.PI / 2;
  rearBulkhead.position.set(totalW / 2 + 0.04, bodyBottomY + 0.22, -0.44);
  detGroup.add(carrierTube, rearBulkhead);

  registerInstrumentPart(root, detGroup, partsMeta.gc_detector_fid, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return {
    root,
    parts: handles,
    source: 'procedural',
    triangleCount,
    boundingBox,
  };
}
