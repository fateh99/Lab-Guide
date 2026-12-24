import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  sg_tower_base: {
    id: 'sg_tower_base',
    nameAr: 'الهيكل الرئيسي للمحلل وقاعدة الجهد العالي',
    nameEn: 'Main Analyzer Tower & HV Power Base',
    roleAr:
      'برج التحليل الجيني الكامل المزوّد بوحدة الجهد العالي المعزولة ونظام التبريد والتأريض لضمان استقرار الهجرة الشعرية.',
    roleEn:
      'Tall benchtop genetic analyzer tower housing isolated high-voltage power electronics, cooling vents, and rigid optical chassis.',
    specsAr: 'هيكل أبيض/كحلي • عزل HV • لمسة فيروزية',
    specsEn: 'White/Navy Tower • HV Isolation • Rigid Optical Frame',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  sg_front_doors: {
    id: 'sg_front_doors',
    nameAr: 'بابا الخدمة الأماميان ونافذة قفل الليزر',
    nameEn: 'Front Service Doors & Laser Interlock Window',
    roleAr:
      'بابان مفصليان علوي وسفلي؛ يضم العلوي نافذة أمان داكنة محمية بقفل ليزر لمعاينة مصفوفة الشعيرات ويغطي السفلي حجرة الصفيحة والبوليمر.',
    roleEn:
      'Dual hinged front access doors: upper laser-interlocked inspection window revealing capillaries, lower bay door shielding reagents and plate deck.',
    specsAr: 'قفل أمان ليزر • باب علوي وباب سفلي',
    specsEn: 'Laser Interlock Doors • Upper & Lower Service Access',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.24],
  },
  sg_capillary_array: {
    id: 'sg_capillary_array',
    nameAr: 'مصفوفة الشعيرات الدقيقة وفرن التحكّم الحراري',
    nameEn: 'Multi-Capillary Array & Capillary Oven',
    roleAr:
      'مصفوفة من 8 شعيرات كوارتزية مرمّزة لونياً داخل فرن حراري مستقر (60 °C) لفصل شظايا الـ DNA بدقة قاعدة نيتروجينية واحدة.',
    roleEn:
      '8-capillary color-coded fused-silica array maintained inside a thermostatted oven (60 °C) resolving single-base DNA fragment differences.',
    specsAr: '8 شعيرات كوارتزية • فرن حراري 60 °C',
    specsEn: '8-Capillary Array • Thermostatted 60 °C Oven',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.16, 0.1],
  },
  sg_polymer_pump: {
    id: 'sg_polymer_pump',
    nameAr: 'مضخة البوليمر وكيس POP وخزانات المحلول المنظّم',
    nameEn: 'Polymer Delivery Pump, POP Pouch & Buffer Reservoirs',
    roleAr:
      'منظومة ضخ البوليمر الهلامي (POP-7) داخل الشعيرات بعد كل دورة مع خزاني محلول المهبط والمصعد المرمّزين.',
    roleEn:
      'Precision polymer delivery syringe pump paired with a sealed POP-7 polymer pouch and dual cathode/anode running buffer reservoirs.',
    specsAr: 'مضخة POP-7 • خزانا محلول منظّم',
    specsEn: 'POP-7 Polymer Pouch • Pump & Buffer Reservoirs',
    accentHex: '#0D9488',
    explodeOffset: [-0.15, 0.0, 0.14],
  },
  sg_plate_deck: {
    id: 'sg_plate_deck',
    nameAr: 'منصة الساحب الآلي وصفيحة التفاعل 96 بئراً',
    nameEn: 'Autosampler Plate Deck & 96-Well Reaction Plate',
    roleAr:
      'منصة حركة آلية ثنائية المحور تحمل صفيحة تفاعل 96 بئراً مغطاة بحاجز مطاطي للحقن الكهروحركي الدقيق داخل الشعيرات.',
    roleEn:
      'Motorized XY autosampler deck carrying a septum-sealed 96-well sequencing reaction plate positioned beneath the capillary tips.',
    specsAr: 'ساحب آلي • صفيحة 96 بئراً بحاجز',
    specsEn: 'XY Autosampler Deck • 96-Well Septum Plate',
    accentHex: '#0284C7',
    explodeOffset: [-0.12, 0.08, 0.18],
  },
  sg_laser_ccd: {
    id: 'sg_laser_ccd',
    nameAr: 'مصدر إثارة الليزر وكاميرا CCD الطيفية',
    nameEn: 'Laser Excitation Source & Spectral CCD Camera',
    roleAr:
      'وحدة الليزر الزرقاء لإثارة الصبغات الفلورية المرتبطة بـ ddNTPs مع كاميرا CCD طيفية عالية الحساسية لالتقاط قمم A/T/G/C.',
    roleEn:
      'Solid-state laser excitation module illuminating fluorescently tagged ddNTP fragments coupled to a multi-dye spectral CCD camera.',
    specsAr: 'إثارة ليزر LIF • كاميرا CCD طيفية 5 ألوان',
    specsEn: 'LIF Laser Source • 5-Dye Spectral CCD Camera',
    accentHex: '#8B5CF6',
    explodeOffset: [0.16, 0.1, 0.04],
  },
  sg_touchscreen: {
    id: 'sg_touchscreen',
    nameAr: 'شاشة الحالة الأمامية ومخطط التسلسل (A/T/G/C)',
    nameEn: 'Front Status Touchscreen (A/T/G/C Chromatogram)',
    roleAr:
      'شاشة لمس ملونة تعرض منحنى الكروماتوغرام الرباعي اللون للقواعد (A أخضر / T أحمر / G أسود / C أزرق) وحالة التشغيل المباشرة.',
    roleEn:
      'High-contrast front touchscreen plotting the live four-color A/T/G/C Sanger electropherogram trace and instrument run status.',
    specsAr: 'مخطط A/T/G/C مباشر • مراقبة الشعيرات',
    specsEn: 'Live A/T/G/C Trace • Run Control Touchscreen',
    accentHex: '#10B981',
    explodeOffset: [0.14, 0.04, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.05, 3.0],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createChromatogramScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111f';
    ctx.fillRect(0, 0, 256, 176);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, 248, 168);

    ctx.fillStyle = '#0f2537';
    ctx.fillRect(8, 8, 240, 26);
    ctx.fillStyle = '#5eead4';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('SANGER CE  •  8 CAP  •  RUN', 14, 25);

    // Base call sequence bar
    const bases = ['A', 'T', 'G', 'C', 'A', 'G', 'T', 'C', 'G', 'A', 'T', 'G'];
    const baseColors: Record<string, string> = {
      A: '#22c55e',
      T: '#ef4444',
      G: '#cbd5e1',
      C: '#38bdf8',
    };
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(14, 42, 228, 20);
    bases.forEach((b, i) => {
      ctx.fillStyle = baseColors[b];
      ctx.font = 'bold 12px monospace';
      ctx.fillText(b, 20 + i * 18.5, 56);
    });

    // Grid lines
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let y = 78; y <= 148; y += 23) {
      ctx.beginPath();
      ctx.moveTo(14, y);
      ctx.lineTo(242, y);
      ctx.stroke();
    }

    // 4-color Sanger peaks
    const heights = [58, 44, 62, 50, 48, 66, 40, 56, 60, 46, 52, 64];
    bases.forEach((b, i) => {
      const cx = 24 + i * 18.5;
      const h = heights[i];
      ctx.strokeStyle = baseColors[b];
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 10, 148);
      ctx.bezierCurveTo(cx - 5, 148, cx - 4, 148 - h, cx, 148 - h);
      ctx.bezierCurveTo(cx + 4, 148 - h, cx + 5, 148, cx + 10, 148);
      ctx.stroke();
    });

    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px monospace';
    ctx.fillText('POP-7 • 60°C • 15.0 kV • 824 bp', 16, 165);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWellPlateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 0, 192, 128);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.strokeRect(3, 3, 186, 122);
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 10; c++) {
        ctx.fillStyle = (r + c) % 4 === 0 ? '#0ea5e9' : (r + c) % 3 === 0 ? '#14b8a6' : '#334155';
        ctx.beginPath();
        ctx.arc(16 + c * 17.5, 15 + r * 19.5, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_sanger_sequencer';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials (NO transmission, NO Bloom)
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.34, metalness: 0.06 });
  const lightGreyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.42, metalness: 0.1 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.22 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.28 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.2 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.24, metalness: 0.85 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.28, metalness: 0.65 });
  const polymerMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    roughness: 0.24,
    metalness: 0.04,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
  });
  const doorGlassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.16,
    metalness: 0.08,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const laserGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.72,
    roughness: 0.25,
    metalness: 0.0,
  });
  const tealLedMat = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x0d9488,
    emissiveIntensity: 0.55,
    roughness: 0.25,
    metalness: 0.0,
  });

  // ── 1) Main Analyzer Tower & HV Power Base (Fixed) ───────────────
  const towerGroup = new THREE.Group();
  towerGroup.name = 'sg_tower_base';

  // Feet
  const footGeo = new THREE.CylinderGeometry(0.025, 0.028, 0.018, 12);
  for (const fx of [-0.24, 0.24]) {
    for (const fz of [-0.18, 0.18]) {
      const foot = new THREE.Mesh(footGeo, navyMat);
      foot.position.set(fx, 0.009, fz);
      towerGroup.add(foot);
    }
  }

  // Heavy lower base pedestal
  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.08, 0.46), navyMat);
  basePlinth.position.set(0, 0.058, 0);
  towerGroup.add(basePlinth);

  // Rear structural shell
  const backShell = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.66, 0.16), whiteMat);
  backShell.position.set(0, 0.428, -0.15);
  towerGroup.add(backShell);

  // Left & Right side walls forming open front bay cavity
  const sideGeo = new THREE.BoxGeometry(0.042, 0.66, 0.46);
  const leftWall = new THREE.Mesh(sideGeo, whiteMat);
  leftWall.position.set(-0.269, 0.428, 0);
  const rightWall = new THREE.Mesh(sideGeo, whiteMat);
  rightWall.position.set(0.269, 0.428, 0);
  towerGroup.add(leftWall, rightWall);

  // Navy side trim stripes
  const trimGeo = new THREE.BoxGeometry(0.048, 0.66, 0.032);
  const trimL = new THREE.Mesh(trimGeo, navyMat);
  trimL.position.set(-0.269, 0.428, 0.214);
  const trimR = new THREE.Mesh(trimGeo, navyMat);
  trimR.position.set(0.269, 0.428, 0.214);
  towerGroup.add(trimL, trimR);

  // Internal mid-bay shelf separating lower reagent/deck bay and upper capillary oven bay
  const midShelf = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.024, 0.34), lightGreyMat);
  midShelf.position.set(0, 0.405, 0.01);
  towerGroup.add(midShelf);

  // Roof cap + teal indicator bar
  const roof = new THREE.Mesh(new THREE.BoxGeometry(0.59, 0.042, 0.47), whiteMat);
  roof.position.set(0, 0.77, 0);
  const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(0.594, 0.016, 0.474), navyMat);
  roofTrim.position.set(0, 0.752, 0);
  const statusBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.01, 0.012), tealLedMat);
  statusBar.position.set(-0.08, 0.752, 0.238);
  towerGroup.add(roof, roofTrim, statusBar);

  // Side cooling louvers
  for (let v = 0; v < 6; v++) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.012, 0.16), slateMat);
    vent.position.set(-0.292, 0.22 + v * 0.035, -0.1);
    towerGroup.add(vent);
  }

  registerInstrumentPart(root, towerGroup, partsMeta.sg_tower_base, handles);

  // ── 2) Front Service Doors & Laser Interlock Window (+Z) ─────────
  const doorsGroup = new THREE.Group();
  doorsGroup.name = 'sg_front_doors';

  // Upper door frame with tinted laser-interlock glass window
  const uTop = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.036, 0.022), whiteMat);
  uTop.position.set(0, 0.718, 0.224);
  const uBot = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.03, 0.022), whiteMat);
  uBot.position.set(0, 0.432, 0.224);
  const uLeft = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.256, 0.022), whiteMat);
  uLeft.position.set(-0.236, 0.575, 0.224);
  const uRight = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.256, 0.022), navyMat);
  uRight.position.set(0.155, 0.575, 0.224);
  const laserWindow = new THREE.Mesh(new THREE.BoxGeometry(0.264, 0.256, 0.012), doorGlassMat);
  laserWindow.position.set(-0.08, 0.575, 0.222);
  doorsGroup.add(uTop, uBot, uLeft, uRight, laserWindow);

  // Lower door panel with recessed translucent viewing slit & teal handle bar
  const lowerDoor = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.285, 0.022), lightGreyMat);
  lowerDoor.position.set(0, 0.25, 0.224);
  const lowerGlass = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.012), doorGlassMat);
  lowerGlass.position.set(-0.08, 0.265, 0.232);
  const doorHandle = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.11, 0.022), tealMat);
  doorHandle.position.set(0.21, 0.26, 0.242);
  doorsGroup.add(lowerDoor, lowerGlass, doorHandle);

  registerInstrumentPart(root, doorsGroup, partsMeta.sg_front_doors, handles);

  // ── 3) Multi-Capillary Array & Capillary Oven (+Y, +Z) ───────────
  const capGroup = new THREE.Group();
  capGroup.name = 'sg_capillary_array';

  const ovenBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.11), slateMat);
  ovenBox.position.set(-0.08, 0.565, -0.015);
  const ovenDoor = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.018), tealMat);
  ovenDoor.position.set(-0.08, 0.565, 0.045);
  capGroup.add(ovenBox, ovenDoor);

  // Optical detection header window
  const detectHead = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.056, 0.052), darkMetalMat);
  detectHead.position.set(0.06, 0.655, 0.01);
  capGroup.add(detectHead);

  // Injection block descending from oven
  const injectBlock = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.028, 0.044), metalMat);
  injectBlock.position.set(-0.05, 0.44, 0.05);
  capGroup.add(injectBlock);

  // 8 color-coded fused-silica capillaries curving from oven to detection cell & injector
  const capColors = [0xef4444, 0x3b82f6, 0x22c55e, 0xf59e0b, 0x8b5cf6, 0x06b6d4, 0xec4899, 0xf8fafc];
  capColors.forEach((col, i) => {
    const spread = -0.036 + i * 0.0103;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.05 + spread, 0.44, 0.05),
      new THREE.Vector3(-0.08 + spread * 1.4, 0.56, 0.065),
      new THREE.Vector3(-0.05 + spread, 0.675, 0.04),
      new THREE.Vector3(0.06, 0.655 + spread * 0.25, 0.01),
    ]);
    const capTube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 18, 0.0028, 6, false),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.3, metalness: 0.1 })
    );
    capGroup.add(capTube);
  });

  registerInstrumentPart(root, capGroup, partsMeta.sg_capillary_array, handles);

  // ── 4) Polymer Delivery Pump, POP Pouch & Buffer Reservoirs (-X, +Z) ─
  const polyGroup = new THREE.Group();
  polyGroup.name = 'sg_polymer_pump';

  // Syringe pump block on mid-left lower bay
  const pumpBlock = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.125, 0.105), darkMetalMat);
  pumpBlock.position.set(-0.175, 0.225, -0.01);
  const syringeBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.095, 14), polymerMat);
  syringeBarrel.position.set(-0.175, 0.29, 0.04);
  const syringeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 14), tealMat);
  syringeCap.position.set(-0.175, 0.34, 0.04);
  polyGroup.add(pumpBlock, syringeBarrel, syringeCap);

  // POP-7 Polymer Pouch
  const popPouch = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.095, 0.042), polymerMat);
  popPouch.position.set(-0.19, 0.148, 0.08);
  const popLabel = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.042, 0.044), whiteMat);
  popLabel.position.set(-0.19, 0.148, 0.08);
  polyGroup.add(popPouch, popLabel);

  // Dual running buffer reservoirs (cathode/anode)
  for (let r = 0; r < 2; r++) {
    const res = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.088, 0.062), polymerMat);
    res.position.set(-0.105 + r * 0.072, 0.142, 0.095);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.018, 12),
      r === 0 ? tealMat : navyMat
    );
    cap.position.set(-0.105 + r * 0.072, 0.195, 0.095);
    polyGroup.add(res, cap);
  }

  registerInstrumentPart(root, polyGroup, partsMeta.sg_polymer_pump, handles);

  // ── 5) Autosampler Plate Deck & 96-Well Reaction Plate (-X, +Y) ──
  const deckGroup = new THREE.Group();
  deckGroup.name = 'sg_plate_deck';

  // Linear guide rail + carriage
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.018, 0.024), metalMat);
  rail.position.set(0.05, 0.255, -0.02);
  const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.022, 0.16), darkMetalMat);
  carriage.position.set(0.06, 0.278, 0.04);
  deckGroup.add(rail, carriage);

  // 96-Well Reaction Plate with septum mat texture
  const plateBody = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.024, 0.125), whiteMat);
  plateBody.position.set(0.06, 0.302, 0.04);
  const plateTop = new THREE.Mesh(
    new THREE.PlaneGeometry(0.175, 0.115),
    new THREE.MeshBasicMaterial({ map: createWellPlateTexture() })
  );
  plateTop.rotation.x = -Math.PI / 2;
  plateTop.position.set(0.06, 0.315, 0.04);
  deckGroup.add(plateBody, plateTop);

  registerInstrumentPart(root, deckGroup, partsMeta.sg_plate_deck, handles);

  // ── 6) Laser Excitation Source & Spectral CCD Camera (+X, +Y) ────
  const laserGroup = new THREE.Group();
  laserGroup.name = 'sg_laser_ccd';

  // Laser source housing
  const laserBody = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.088, 0.12), darkMetalMat);
  laserBody.position.set(0.155, 0.655, -0.015);
  const laserBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.052, 14), metalMat);
  laserBarrel.rotation.z = Math.PI / 2;
  laserBarrel.position.set(0.095, 0.655, 0.01);
  const laserBeamHint = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.045, 8), laserGlowMat);
  laserBeamHint.rotation.z = Math.PI / 2;
  laserBeamHint.position.set(0.075, 0.655, 0.01);
  laserGroup.add(laserBody, laserBarrel, laserBeamHint);

  // Spectral CCD camera module mounted below/right of laser
  const ccdBox = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.092, 0.115), slateMat);
  ccdBox.position.set(0.155, 0.515, -0.015);
  const ccdLens = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.042, 16), navyMat);
  ccdLens.rotation.x = Math.PI / 2;
  ccdLens.position.set(0.155, 0.515, 0.052);
  const ccdFinGeo = new THREE.BoxGeometry(0.006, 0.072, 0.085);
  for (let f = 0; f < 4; f++) {
    const fin = new THREE.Mesh(ccdFinGeo, metalMat);
    fin.position.set(0.115 + f * 0.026, 0.568, -0.015);
    laserGroup.add(fin);
  }
  laserGroup.add(ccdBox, ccdLens);

  registerInstrumentPart(root, laserGroup, partsMeta.sg_laser_ccd, handles);

  // ── 7) Front Status Touchscreen (A/T/G/C Chromatogram) (+X, +Z) ──
  const screenGroup = new THREE.Group();
  screenGroup.name = 'sg_touchscreen';

  const screenBezel = new THREE.Mesh(new THREE.BoxGeometry(0.195, 0.145, 0.024), navyMat);
  screenBezel.position.set(0.155, 0.585, 0.244);
  const lcdPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.175, 0.122),
    new THREE.MeshBasicMaterial({ map: createChromatogramScreenTexture() })
  );
  lcdPlane.position.set(0.155, 0.585, 0.2575);
  screenGroup.add(screenBezel, lcdPlane);

  // Subtle status LED under touchscreen
  const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.008, 0.008), tealLedMat);
  ledStrip.position.set(0.155, 0.495, 0.24);
  screenGroup.add(ledStrip);

  registerInstrumentPart(root, screenGroup, partsMeta.sg_touchscreen, handles);

  // Strict grounding check
  root.updateMatrixWorld(true);
  const preBox = new THREE.Box3().setFromObject(root);
  if (Math.abs(preBox.min.y) > 0.0005) {
    root.position.y -= preBox.min.y;
    root.updateMatrixWorld(true);
  }
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
