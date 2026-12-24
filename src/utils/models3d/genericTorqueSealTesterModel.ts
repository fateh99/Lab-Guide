import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  tst_base_loadcell: {
    id: 'tst_base_loadcell',
    nameAr: 'القاعدة الثقيلة ومبيت خلية قياس العزم',
    nameEn: 'Main Base Frame & Torque Load Cell',
    roleAr:
      'قاعدة فحص متينة من الألمنيوم والفولاذ المطلي تضم خلية قياس العزم السفلية عالية الدقة والعمودين الرأسيين لوحدة القياس.',
    roleEn:
      'Heavy-duty aluminum and navy base frame housing the precision reaction torque load cell and dual rear vertical guide columns.',
    specsAr: 'خلية عزم دقيقة • عمودا توجيه • قواعد مانعة للانزلاق',
    specsEn: 'Torque Load Cell • Dual Columns • Rigid Test Deck',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  tst_bottle_clamp: {
    id: 'tst_bottle_clamp',
    nameAr: 'طوق التثبيت الدائري ذو الأصابع الأربعة والعبوة الدوائية',
    nameEn: '4-Peg Bottle Clamp Chuck & Test Bottle',
    roleAr:
      'منصة تثبيت دائرية بأربعة أصابع/مسامير مطاطية محززة تثبّت زجاجة الدواء بإحكام لمنع دورانها أثناء قياس عزم الفتح أو الإغلاق.',
    roleEn:
      'Circular clamping chuck equipped with four knurled rubber-tipped pegs locking the capped pharmaceutical bottle firmly against torque twist.',
    specsAr: '4 أصابع تثبيت محززة • مدى أقطار واسع • عبوة اختبارية',
    specsEn: '4-Peg Rubber Chuck • Wide Bottle Grip • ASTM D2063',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.04, 0.22],
  },
  tst_torque_head: {
    id: 'tst_torque_head',
    nameAr: 'مستشعر عزم الفتح/الإغلاق العلوي والمقبض',
    nameEn: 'Cap Torque Sensor Head',
    roleAr:
      'رأس عزم علوي مزوّد بحساس دوّار ومقبض تشغيل لقياس أقصى عزم لازم لفتح أو إحكام غطاء العبوة الدوائية بدقة عالية.',
    roleEn:
      'Overhead rotary torque sensor head with knurled collar engaging the bottle cap to record peak opening and application torque (N·m).',
    specsAr: 'قياس فتح/إغلاق • دقة ±0.5% FS • ذروة العزم Peak',
    specsEn: 'Peak Torque Head • Open/Close Mode • ±0.5% Accuracy',
    accentHex: '#38BDF8',
    explodeOffset: [-0.14, 0.20, 0],
  },
  tst_peel_seal_arm: {
    id: 'tst_peel_seal_arm',
    nameAr: 'ذراع اختبار قوة تقشير اللحام وشريحة القصدير/البلستر',
    nameEn: 'Peel/Seal Test Clamp & Foil Strip',
    roleAr:
      'ذراع شدّ جانبية مزوّدة بملقط معدني تمسك شريحة القصدير أو غطاء البلستر لقياس قوة مقاومة التقشير ومتانة اللحام الحراري بوحدة N.',
    roleEn:
      'Right-side motorized peel/seal test arm and jaw clamp pulling aluminum blister lidding foil to measure heat-seal peel force (N).',
    specsAr: 'شدّ تقشير 90°/180° • فكوك قبض مسطحة • قوة N',
    specsEn: 'Peel/Seal Force Arm • Flat Foil Clamp • Newtons (N)',
    accentHex: '#F59E0B',
    explodeOffset: [0.16, 0.16, 0],
  },
  tst_thickness_display: {
    id: 'tst_thickness_display',
    nameAr: 'ميكرومتر سماكة القصدير والشاشة الرقمية',
    nameEn: 'Foil Thickness Gauge & Digital Readout — N·m / N / µm',
    roleAr:
      'مقياس ميكرومتر رقمي فائق الدقة لفحص سماكة رقائق الألمنيوم (µm)، متصل بشاشة عرض رقمية موحدة تقرأ N·m وN وµm.',
    roleEn:
      'Precision digital foil micrometer gauge (µm) paired with the unified front readout reporting cap torque (N·m), peel force (N), and foil thickness.',
    specsAr: 'N·m / N / µm • ASTM D2063 / F88 • دقة ميكرومترية 1 µm',
    specsEn: 'N·m / N / µm Readout • Digital Foil Gauge • ASTM D2063 / F88',
    accentHex: '#0284C7',
    explodeOffset: [0.14, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.78, 0.92, 3.12],
  fovDeg: 36,
  targetHeightFill: 0.63,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.87,
};

function createTorqueScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 200;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 480, 200);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 464, 184);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 444, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('TORQUE • SEAL • FOIL   |   ASTM D2063', 26, 40);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('1.42 N·m', 24, 102);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('8.6 N', 248, 102);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(24, 124, 432, 50);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('FOIL: 25 µm', 40, 159);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● PASS', 330, 158);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_torque_seal_tester_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.28, metalness: 0.26 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.16, metalness: 0.90 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.22 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.24 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });
  const bottleGlassMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    transparent: true,
    opacity: 0.65,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.036;
  const baseH = 0.14;
  const deckY = footH + baseH; // 0.176
  const leftX = -0.20;
  const rightX = 0.26;

  // 1. MAIN BASE FRAME & TORQUE LOAD CELL (FIXED)
  const baseGroup = new THREE.Group();
  [
    [-0.44, -0.21],
    [0.44, -0.21],
    [-0.44, 0.21],
    [0.44, 0.21],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const mainBase = new THREE.Mesh(new THREE.BoxGeometry(1.02, baseH, 0.54), navyMat);
  mainBase.position.set(0, footH + baseH / 2, 0);
  const deckPlate = new THREE.Mesh(new THREE.BoxGeometry(1.00, 0.026, 0.52), silverMat);
  deckPlate.position.set(0, deckY + 0.008, 0);
  const tealStrip = new THREE.Mesh(new THREE.BoxGeometry(1.028, 0.018, 0.548), tealMat);
  tealStrip.position.set(0, footH + 0.048, 0);

  // Recessed load-cell hub under left bottle chuck
  const loadCellHub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.040, 22), slateMat);
  loadCellHub.position.set(leftX, deckY + 0.032, 0.0);

  // Rear twin vertical guide columns supporting torque head & peel station
  [-0.36, 0.02].forEach((cx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.56, 14), silverMat);
    col.position.set(cx, deckY + 0.29, -0.17);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.028, 14), navyMat);
    collar.position.set(cx, deckY + 0.03, -0.17);
    baseGroup.add(col, collar);
  });

  // Right-side peel test support post
  const peelPost = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.52, 0.068), navyMat);
  peelPost.position.set(rightX, deckY + 0.27, -0.16);

  baseGroup.add(mainBase, deckPlate, tealStrip, loadCellHub, peelPost);
  registerInstrumentPart(root, baseGroup, partsMeta.tst_base_loadcell, handles);

  // 2. 4-PEG BOTTLE CLAMP CHUCK & TEST BOTTLE (-X, +Z)
  const chuckGroup = new THREE.Group();
  const cY = deckY + 0.056;
  const chuckPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.028, 28), bodyWhite);
  chuckPlate.position.set(leftX, cY, 0.0);
  const chuckRim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.008, 8, 28), tealMat);
  chuckRim.rotation.x = Math.PI / 2;
  chuckRim.position.set(leftX, cY + 0.012, 0.0);

  // 4 knurled rubber-tipped bottle clamping pegs
  [0.6, 2.5, 3.74, 5.64].forEach((a) => {
    const px = leftX + Math.cos(a) * 0.115;
    const pz = Math.sin(a) * 0.115;
    const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.020, 0.11, 14), rubberMat);
    peg.position.set(px, cY + 0.068, pz);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.018, 14), tealMat);
    tip.position.set(px, cY + 0.125, pz);
    chuckGroup.add(peg, tip);
  });

  // Amber pharma test bottle & ribbed cap seated inside pegs
  const bottleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.084, 0.21, 22), bottleGlassMat);
  bottleBody.position.set(leftX, cY + 0.12, 0.0);
  const bottleShoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.082, 0.048, 20), bottleGlassMat);
  bottleShoulder.position.set(leftX, cY + 0.248, 0.0);
  const bottleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.052, 20), bodyWhite);
  bottleCap.position.set(leftX, cY + 0.292, 0.0);
  const capBand = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.005, 6, 20), cyanMat);
  capBand.rotation.x = Math.PI / 2;
  capBand.position.set(leftX, cY + 0.272, 0.0);

  chuckGroup.add(chuckPlate, chuckRim, bottleBody, bottleShoulder, bottleCap, capBand);
  registerInstrumentPart(root, chuckGroup, partsMeta.tst_bottle_clamp, handles);

  // 3. CAP TORQUE SENSOR HEAD (-X, +Y)
  const headGroup = new THREE.Group();
  const hY = deckY + 0.49;
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.056, 0.10), navyMat);
  bridge.position.set(-0.17, hY, -0.17);
  const headArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.072, 0.26), bodyWhite);
  headArm.position.set(leftX, hY, -0.05);
  const headCap = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.022, 0.27), tealMat);
  headCap.position.set(leftX, hY + 0.044, -0.05);
  const sensorDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.062, 0.095, 22), silverMat);
  sensorDrum.position.set(leftX, hY - 0.068, 0.0);
  const gripCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.058, 0.032, 20), slateMat);
  gripCollar.position.set(leftX, hY - 0.125, 0.0);

  headGroup.add(bridge, headArm, headCap, sensorDrum, gripCollar);
  registerInstrumentPart(root, headGroup, partsMeta.tst_torque_head, handles);

  // 4. PEEL/SEAL TEST CLAMP & FOIL STRIP (+X, +Y)
  const peelGroup = new THREE.Group();
  const pArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.058, 0.22), bodyWhite);
  pArm.position.set(rightX, deckY + 0.47, -0.05);
  const pForceBlock = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.09), amberMat);
  pForceBlock.position.set(rightX, deckY + 0.39, 0.02);
  // Flat jaw clamp gripping aluminum blister lidding foil strip
  const topJaw = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.030, 0.042), silverMat);
  topJaw.position.set(rightX, deckY + 0.325, 0.02);
  const foilStrip = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.18, 0.008), silverMat);
  foilStrip.position.set(rightX, deckY + 0.22, 0.02);
  const botJaw = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.034, 0.068), navyMat);
  botJaw.position.set(rightX, deckY + 0.12, 0.02);
  const botAnvil = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.026, 0.16), slateMat);
  botAnvil.position.set(rightX, deckY + 0.032, 0.02);

  peelGroup.add(pArm, pForceBlock, topJaw, foilStrip, botJaw, botAnvil);
  registerInstrumentPart(root, peelGroup, partsMeta.tst_peel_seal_arm, handles);

  // 5. FOIL THICKNESS GAUGE & DIGITAL READOUT — N·m / N / µm (+X, +Z)
  const uiGroup = new THREE.Group();
  // Digital foil thickness micrometer mounted beside peel station
  const microBase = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.036, 0.11), slateMat);
  microBase.position.set(0.42, deckY + 0.036, 0.06);
  const microStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 12), silverMat);
  microStem.position.set(0.42, deckY + 0.11, 0.04);
  const microDial = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.028, 20), navyMat);
  microDial.rotation.x = Math.PI / 2;
  microDial.position.set(0.42, deckY + 0.18, 0.06);
  const dialRing = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.006, 8, 20), cyanMat);
  dialRing.position.set(0.42, deckY + 0.18, 0.075);

  // Unified front digital readout screen (N·m / N / µm)
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.03, footH + 0.088, 0.282);
  scrPivot.rotation.x = -0.30;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.145, 0.028), navyMat);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.488, 0.014, 0.034), tealMat);
  trim.position.set(0, -0.072, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.43, 0.118),
    new THREE.MeshBasicMaterial({ map: createTorqueScreenTexture() })
  );
  lcd.position.set(0, 0.004, 0.016);
  scrPivot.add(bezel, trim, lcd);

  uiGroup.add(microBase, microStem, microDial, dialRing, scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.tst_thickness_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
