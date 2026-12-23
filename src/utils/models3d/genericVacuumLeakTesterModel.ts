import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  vlt_console_base: {
    id: 'vlt_console_base',
    nameAr: 'وحدة التحكم الجانبية وقاعدة الحجرة',
    nameEn: 'Vacuum Control Console & Chamber Base',
    roleAr:
      'قاعدة مشتركة متماسكة تجمع منصة تثبيت حجرة التفريغ يساراً مع وحدة التحكم الجانبية وصمام تحرير الضغط يميناً.',
    roleEn:
      'Unified benchtop deck pairing the left acrylic vacuum chamber base with the right-side vacuum control console and release valve.',
    specsAr: 'وحدتان متكاملتان • صمام تحرير ضغط • قواعد مطاطية',
    specsEn: 'Dual-Unit Console • Pressure Release Valve • Base Deck',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  vlt_acrylic_chamber: {
    id: 'vlt_acrylic_chamber',
    nameAr: 'جدار وغلاف حجرة الأكريليك الشفاف والغطاء المحكم',
    nameEn: 'Transparent Acrylic Vacuum Chamber & Gasket Lid',
    roleAr:
      'حجرة تفريغ أسطوانية/مستطيلة شفافة من الأكريليك السميك بإطار كحلي وفيروزي وأقفال إحكام تتيح مراقبة الفقاعات بوضوح أثناء السحب.',
    roleEn:
      'Thick clear acrylic vacuum chamber framed in navy and teal with heavy latching clamps and gasketed lid for visual bubble detection.',
    specsAr: 'أكريليك سميك شفاف • حشية إحكام • أقفال تثبيت',
    specsEn: 'Clear Acrylic Wall • Gasketed Lid • Clamping Latches',
    accentHex: '#38BDF8',
    explodeOffset: [-0.14, 0.20, 0],
  },
  vlt_dye_tray_blisters: {
    id: 'vlt_dye_tray_blisters',
    nameAr: 'صينية غمر صبغة الميثيلين وأشرطة البلستر والقوارير',
    nameEn: 'Methylene Blue Dye Tray, Blisters & Vials',
    roleAr:
      'صينية مثقبة مغمورة في محلول صبغة الميثيلين الزرقاء الفاتحة تحتوي أشرطة بلستر دوائية وقوارير زجاجية لفحص نفاذ الصبغة وفق USP <1207>.',
    roleEn:
      'Submerged tray holding light-blue methylene blue dye solution alongside pharmaceutical blister strips and sealed glass vials.',
    specsAr: 'صبغة الميثيلين • بلستر + قوارير • USP <1207> / ASTM D3078',
    specsEn: 'Methylene Blue Bath • Blisters & Vials • USP <1207>',
    accentHex: '#0284C7',
    explodeOffset: [-0.14, 0.04, 0.22],
  },
  vlt_vacuum_pump_hose: {
    id: 'vlt_vacuum_pump_hose',
    nameAr: 'مضخة التفريغ الجافة وخرطوم الربط والصمام اللارجعي',
    nameEn: 'Dry Vacuum Pump, Hose & Check Valve',
    roleAr:
      'مضخة تفريغ خالية من الزيت متصلة بحجرة الأكريليك عبر خرطوم مرن وصمام لارجعي للحفاظ على مستوى التفريغ المطلوب (-60 kPa).',
    roleEn:
      'Oil-free dry vacuum pump connected to the acrylic chamber via reinforced silicone tubing and an inline non-return check valve.',
    specsAr: 'مضخة جافة • تفريغ -60 kPa • صمام لارجعي',
    specsEn: 'Oil-Free Vacuum Pump • Silicone Hose • Check Valve',
    accentHex: '#0D9488',
    explodeOffset: [0.16, 0.16, 0],
  },
  vlt_gauge_timer_ui: {
    id: 'vlt_gauge_timer_ui',
    nameAr: 'مقياس التفريغ الرقمي وشاشة التحكم والمؤقت',
    nameEn: 'Digital Vacuum Gauge & Timer Display',
    roleAr:
      'شاشة رقمية أمامية تعرض قيمة التفريغ (-60 kPa) وزمن التثبيت (Hold Time) مع مؤشر انتهاء الاختبار.',
    roleEn:
      'Digital control display reporting target vacuum (-60 kPa), live hold timer countdown, and vent cycle completion status.',
    specsAr: '-60 kPa / Hold Time • تحكم بزمن الانتظار • طباعة نتائج',
    specsEn: '-60 kPa Vacuum • Hold Timer • Auto Vent Cycle',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.76, 0.96, 3.12],
  fovDeg: 36,
  targetHeightFill: 0.62,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createVacuumScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 448;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 448, 240);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 432, 224);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 412, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('VACUUM LEAK  •  ASTM D3078', 28, 41);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 58px ui-monospace, monospace';
    ctx.fillText('-60 kPa', 26, 118);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(26, 138, 396, 44);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('HOLD: 02:30 / 05:00', 42, 169);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('● SEALED  •  METHYLENE BLUE', 26, 212);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_vacuum_leak_tester_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.28, metalness: 0.22 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.90 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const acrylicMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const blueDyeMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    transparent: true,
    opacity: 0.50,
    roughness: 0.12,
    depthWrite: false,
  });
  const blisterMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.28, metalness: 0.72 });
  const vialGlassMat = new THREE.MeshStandardMaterial({
    color: 0xf0f9ff,
    transparent: true,
    opacity: 0.55,
    roughness: 0.08,
    depthWrite: false,
  });

  const footH = 0.036;
  const baseH = 0.08;
  const deckY = footH + baseH; // 0.116
  const chX = -0.20;

  // 1. VACUUM CONTROL CONSOLE & CHAMBER BASE (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.46, -0.22],
    [0.46, -0.22],
    [-0.46, 0.22],
    [0.46, 0.22],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const baseDeck = new THREE.Mesh(new THREE.BoxGeometry(1.06, baseH, 0.56), navyMat);
  baseDeck.position.set(0, footH + baseH / 2, 0);
  const deckTop = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.022, 0.54), bodyWhite);
  deckTop.position.set(0, deckY + 0.008, 0);
  const tealStrip = new THREE.Mesh(new THREE.BoxGeometry(1.068, 0.018, 0.568), tealMat);
  tealStrip.position.set(0, footH + 0.038, 0);

  // Chamber sealing pedestal ring on left
  const chPad = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.028, 0.44), slateMat);
  chPad.position.set(chX, deckY + 0.024, 0);

  // Right-side control console cabinet shell
  const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.44), bodyWhite);
  consoleBox.position.set(0.32, deckY + 0.18, 0);
  const consoleCap = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.032, 0.45), navyMat);
  consoleCap.position.set(0.32, deckY + 0.36, 0);
  // Pressure release valve knob on console top
  const ventKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.04, 14), cyanMat);
  ventKnob.position.set(0.24, deckY + 0.395, 0.12);

  baseGroup.add(baseDeck, deckTop, tealStrip, chPad, consoleBox, consoleCap, ventKnob);
  registerInstrumentPart(root, baseGroup, partsMeta.vlt_console_base, handles);

  // 2. TRANSPARENT ACRYLIC VACUUM CHAMBER & GASKET LID (-X, +Y)
  const chGroup = new THREE.Group();
  const cW = 0.48;
  const cH = 0.34;
  const cD = 0.38;
  const chBaseY = deckY + 0.038;

  const acrylicBox = new THREE.Mesh(new THREE.BoxGeometry(cW, cH, cD), acrylicMat);
  acrylicBox.position.set(chX, chBaseY + cH / 2, 0);

  // Navy/teal gasket frame edges
  const botGasket = new THREE.Mesh(new THREE.BoxGeometry(cW + 0.02, 0.022, cD + 0.02), rubberMat);
  botGasket.position.set(chX, chBaseY + 0.01, 0);
  const topGasket = new THREE.Mesh(new THREE.BoxGeometry(cW + 0.026, 0.024, cD + 0.026), rubberMat);
  topGasket.position.set(chX, chBaseY + cH, 0);
  const topLid = new THREE.Mesh(new THREE.BoxGeometry(cW + 0.034, 0.028, cD + 0.034), acrylicMat);
  topLid.position.set(chX, chBaseY + cH + 0.024, 0);
  // Teal perimeter clamping strip & 4 front/back latch clamps
  const lidTrim = new THREE.Mesh(new THREE.BoxGeometry(cW + 0.042, 0.018, cD + 0.042), tealMat);
  lidTrim.position.set(chX, chBaseY + cH + 0.018, 0);
  [
    [-0.16, cD / 2 + 0.02],
    [0.16, cD / 2 + 0.02],
    [-0.16, -(cD / 2 + 0.02)],
    [0.16, -(cD / 2 + 0.02)],
  ].forEach(([lx, lz]) => {
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.072, 0.024), navyMat);
    latch.position.set(chX + lx, chBaseY + cH - 0.01, lz);
    chGroup.add(latch);
  });

  // Top stainless handle bar
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.020, 0.028), steelMat);
  handle.position.set(chX, chBaseY + cH + 0.064, 0);
  [-0.07, 0.07].forEach((hx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.03, 10), steelMat);
    post.position.set(chX + hx, chBaseY + cH + 0.046, 0);
    chGroup.add(post);
  });

  chGroup.add(acrylicBox, botGasket, topGasket, topLid, lidTrim, handle);
  registerInstrumentPart(root, chGroup, partsMeta.vlt_acrylic_chamber, handles);

  // 3. METHYLENE BLUE DYE TRAY, BLISTERS & VIALS (-X, +Z)
  const trayGroup = new THREE.Group();
  const trayY = chBaseY + 0.024;
  // Methylene blue liquid pool
  const dyePool = new THREE.Mesh(new THREE.BoxGeometry(cW - 0.06, 0.14, cD - 0.06), blueDyeMat);
  dyePool.position.set(chX, trayY + 0.07, 0);
  // Perforated stainless rack tray submerged in dye
  const trayPlate = new THREE.Mesh(new THREE.BoxGeometry(cW - 0.09, 0.016, cD - 0.09), steelMat);
  trayPlate.position.set(chX, trayY + 0.025, 0);

  // Two pharmaceutical blister strips submerged horizontally
  [-0.09, 0.09].forEach((bz) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.014, 0.085), blisterMat);
    strip.position.set(chX - 0.05, trayY + 0.055, bz);
    for (let c = -1; c <= 1; c++) {
      const pocket = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.022, 12), vialGlassMat);
      pocket.position.set(chX - 0.05 + c * 0.05, trayY + 0.066, bz);
      trayGroup.add(pocket);
    }
    trayGroup.add(strip);
  });

  // 3 small glass pharma vials standing on right side of tray
  [-0.07, 0.0, 0.07].forEach((vz) => {
    const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.095, 14), vialGlassMat);
    vial.position.set(chX + 0.11, trayY + 0.082, vz);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.020, 12), tealMat);
    cap.position.set(chX + 0.11, trayY + 0.138, vz);
    trayGroup.add(vial, cap);
  });

  trayGroup.add(dyePool, trayPlate);
  registerInstrumentPart(root, trayGroup, partsMeta.vlt_dye_tray_blisters, handles);

  // 4. DRY VACUUM PUMP, HOSE & CHECK VALVE (+X, +Y)
  const pumpGroup = new THREE.Group();
  const pumpBody = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.18, 0.28), slateMat);
  pumpBody.position.set(0.32, deckY + 0.16, -0.04);
  const pumpDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.18, 16), navyMat);
  pumpDrum.rotation.x = Math.PI / 2;
  pumpDrum.position.set(0.32, deckY + 0.16, -0.04);

  // Check valve block & curved silicone hose bridging chamber lid to console
  const checkValve = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.056, 12), steelMat);
  checkValve.rotation.z = Math.PI / 2;
  checkValve.position.set(0.11, chBaseY + cH - 0.06, -0.08);

  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(chX + cW / 2, chBaseY + cH - 0.06, -0.08),
    new THREE.Vector3(0.14, chBaseY + cH - 0.04, -0.08),
    new THREE.Vector3(0.22, deckY + 0.34, -0.08),
    new THREE.Vector3(0.28, deckY + 0.25, -0.06),
  ]);
  const hose = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 22, 0.012, 8, false), cyanMat);

  pumpGroup.add(pumpBody, pumpDrum, checkValve, hose);
  registerInstrumentPart(root, pumpGroup, partsMeta.vlt_vacuum_pump_hose, handles);

  // 5. DIGITAL VACUUM GAUGE & TIMER DISPLAY (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.32, deckY + 0.21, 0.232);
  scrPivot.rotation.x = -0.22;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.17, 0.026), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.288, 0.014, 0.032), cyanMat);
  trim.position.set(0, -0.085, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.246, 0.132),
    new THREE.MeshBasicMaterial({ map: createVacuumScreenTexture() })
  );
  lcd.position.set(0, 0.004, 0.015);
  scrPivot.add(bezel, trim, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.vlt_gauge_timer_ui, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
