import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  atp_reader_body: {
    id: 'atp_reader_body',
    nameAr: 'جسم الجهاز المحمول والإطار الواقي',
    nameEn: 'Ergonomic Reader Body & Protective Grip',
    roleAr:
      'جهاز يدوي عصري مريح القبضة بلمسة مطاطية فيروزية واقية من الصدمات، مهيأ لفحوصات النظافة الميدانية للأسطح ومياه الشطف.',
    roleEn:
      'Modern ergonomic handheld luminometer body wrapped in a shock-absorbing teal rubber bumper for rapid cleanroom and line hygiene checks.',
    specsAr: 'جهاز محمول • إطار مطاطي واقٍ • قراءة خلال 15 ثانية',
    specsEn: 'Handheld Ergonomic Body • Teal Grip Bumper • Fast Check',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  atp_flip_cap: {
    id: 'atp_flip_cap',
    nameAr: 'غطاء حجرة القراءة العلوي المفصلي',
    nameEn: 'Hinged Swab Chamber Flip Cap',
    roleAr:
      'غطاء علوي مفصلي محكم يعزل حجرة المسحة الضوئية عن الإضاءة الخارجية لمنع أي تداخل ضوئي خلال عدّ الفوتونات.',
    roleEn:
      'Hinged top light-blocking flip cap snapping shut over the swab port to prevent stray ambient photons from skewing RLU counts.',
    specsAr: 'إغلاق مانع للضوء • مفصلة مرنة • فتح بإبهام اليد',
    specsEn: 'Light-Tight Flip Cap • Rear Hinge • One-Handed',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.20, 0.08],
  },
  atp_swab_pen: {
    id: 'atp_swab_pen',
    nameAr: 'أنبوب المسحة التفاعلية وصمام الكسر والكاشف',
    nameEn: 'ATP Reagent Swab Pen, Snap-Valve & Liquid Bulb',
    roleAr:
      'قلم مسحة ATP شفاف يحتوي صمام كسر علوي وكاشف لوسيفيرين/لوسيفراز سائل أزرق فاتح وساقاً تنتهي برأس قطني لأخذ مسحة السطح.',
    roleEn:
      'All-in-one transparent ATP reagent swab pen featuring a snap-valve liquid bulb (blue luciferin/luciferase), slender shaft, and cotton bud tip.',
    specsAr: 'مسحة كاشف متكاملة • صمام كسر Snap-Valve • رأس قطني',
    specsEn: 'Snap-Valve Swab Pen • Reagent Bulb • Cotton Tip',
    accentHex: '#38BDF8',
    explodeOffset: [0.18, 0.10, 0.06],
  },
  atp_optical_pmt: {
    id: 'atp_optical_pmt',
    nameAr: 'حجرة الإعتام وكاشف الضوء فائق الحساسية',
    nameEn: 'Dark Optical Chamber & Photodiode/PMT Sensor',
    roleAr:
      'تجويف معتم داخلي يستقبل أنبوب المسحة ليحوّل الوميض الضوئي الضعيف الصادر عن تفاعل ATP إلى قيمة رقمية بوحدة RLU.',
    roleEn:
      'Shielded dark optical tube housing a high-sensitivity photodiode/PMT sensor translating bioluminescent flash intensity into Relative Light Units (RLU).',
    specsAr: 'حساس PMT/Photodiode • عزل ضوئي • دقة فائقة RLU',
    specsEn: 'Dark Chamber • PMT/Photodiode • High Sensitivity',
    accentHex: '#6366F1',
    explodeOffset: [-0.18, 0.10, -0.02],
  },
  atp_lcd_keypad: {
    id: 'atp_lcd_keypad',
    nameAr: 'الشاشة الرقمية ولوحة الأزرار',
    nameEn: 'Backlit LCD — RLU / PASS-FAIL & Keypad',
    roleAr:
      'شاشة خلفية الإضاءة واضحة تعرض النتيجة المباشرة (12 RLU — PASS) مع أزرار تنقّل مدمجة لإدارة نقاط الفحص والمطابقة.',
    roleEn:
      'Crisp backlit display presenting live RLU reading (12 RLU — PASS) paired with tactile navigation keys for sampling-plan verification.',
    specsAr: '12 RLU — PASS • أزرار مدمجة • تخزين نقاط الفحص',
    specsEn: '12 RLU — PASS • Tactile Keypad • Plan Tracking',
    accentHex: '#10B981',
    explodeOffset: [0, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.86, 3.04],
  fovDeg: 36,
  targetHeightFill: 0.67,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createAtpScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 384, 320);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 368, 304);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 348, 38);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('ATP BIOLUMINOMETER', 74, 44);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 96px ui-monospace, monospace';
    ctx.fillText('12', 120, 152);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('RLU', 158, 192);

    ctx.fillStyle = '#10b981';
    ctx.fillRect(48, 214, 288, 56);
    ctx.fillStyle = '#052e16';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('✔ PASS', 112, 254);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('LIMIT: <30 RLU  •  ZONE A', 60, 296);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_atp_bioluminometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.30 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.50, metalness: 0.25 });
  const bodySlate = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.44, metalness: 0.34 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.38, metalness: 0.14 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const cottonMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.90, metalness: 0.0 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.20, metalness: 0.88 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });

  const tubeGlassMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.44,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const reagentMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.68,
    roughness: 0.12,
    depthWrite: false,
  });

  // Compact docked charging cradle so the handheld reader stands solidly grounded at minY = 0.000
  const cradleH = 0.085;
  const rX = -0.10;

  // 1. ERGONOMIC READER BODY & PROTECTIVE GRIP (FIXED)
  const bodyGroup = new THREE.Group();
  const basePad = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.032, 0.34), rubberMat);
  basePad.position.set(rX, 0.016, 0);
  const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.068, 0.24), bodySlate);
  cradle.position.set(rX, 0.056, 0);

  // Upright vertical handheld reader shell
  const readerCore = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.62, 0.16), navyMat);
  readerCore.position.set(rX, cradleH + 0.31, 0);
  // Protective teal side bumper rails
  [-0.155, 0.155].forEach((ox) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.60, 0.175), tealMat);
    rail.position.set(rX + ox, cradleH + 0.31, 0);
    bodyGroup.add(rail);
  });
  const topShoulder = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.045, 0.178), tealMat);
  topShoulder.position.set(rX, cradleH + 0.62, 0);

  // Swab port collar on top
  const portCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.050, 0.032, 18), steelMat);
  portCollar.position.set(rX, cradleH + 0.655, 0);

  bodyGroup.add(basePad, cradle, readerCore, topShoulder, portCollar);
  registerInstrumentPart(root, bodyGroup, partsMeta.atp_reader_body, handles);

  // 2. HINGED SWAB CHAMBER FLIP CAP (+Y, +Z)
  const capGroup = new THREE.Group();
  const hingePivot = new THREE.Group();
  hingePivot.position.set(rX, cradleH + 0.668, -0.048);
  hingePivot.rotation.x = -0.85; // flipped open cleanly backward
  const capDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.026, 18), darkSlateMat);
  capDisc.position.set(0, 0.013, 0.048);
  const capLip = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.016, 0.024), cyanMat);
  capLip.position.set(0, 0.020, 0.095);
  hingePivot.add(capDisc, capLip);
  capGroup.add(hingePivot);
  registerInstrumentPart(root, capGroup, partsMeta.atp_flip_cap, handles);

  // 3. ATP REAGENT SWAB PEN, SNAP-VALVE & LIQUID BULB (+X, +Y)
  const swabGroup = new THREE.Group();
  const swX = 0.22;
  const swY = cradleH + 0.42;
  // Clear outer sample sleeve tube
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.026, 0.34, 16), tubeGlassMat);
  sleeve.position.set(swX, swY - 0.04, 0.04);
  // Blue liquid reagent bulb at bottom of sleeve
  const reagentFill = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.022, 0.11, 14), reagentMat);
  reagentFill.position.set(swX, swY - 0.145, 0.04);
  // Slender swab shaft & white cotton bud tip inside
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.26, 8), cottonMat);
  shaft.position.set(swX, swY - 0.02, 0.04);
  const cottonTip = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), cottonMat);
  cottonTip.scale.set(0.85, 1.45, 0.85);
  cottonTip.position.set(swX, swY - 0.15, 0.04);
  // Signature Snap-Valve squeeze bulb head at top of pen
  const snapCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.030, 0.044, 16), tealMat);
  snapCollar.position.set(swX, swY + 0.145, 0.04);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 12), reagentMat);
  bulb.scale.set(0.95, 1.35, 0.95);
  bulb.position.set(swX, swY + 0.205, 0.04);
  // Small resting clip stand connecting swab to right of dock
  const swabClip = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.056, 14), bodySlate);
  swabClip.position.set(swX, 0.028, 0.04);

  swabGroup.add(sleeve, reagentFill, shaft, cottonTip, snapCollar, bulb, swabClip);
  registerInstrumentPart(root, swabGroup, partsMeta.atp_swab_pen, handles);

  // 4. DARK OPTICAL CHAMBER & PHOTODIODE/PMT SENSOR (-X, +Y)
  const pmtGroup = new THREE.Group();
  const darkTube = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.34, 18), darkSlateMat);
  darkTube.position.set(rX, cradleH + 0.44, 0);
  const pmtBlock = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.10), slateMatFrom(bodySlate));
  pmtBlock.position.set(rX - 0.08, cradleH + 0.40, 0);
  const sensorRing = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.008, 8, 18), cyanMat);
  sensorRing.rotation.x = Math.PI / 2;
  sensorRing.position.set(rX, cradleH + 0.28, 0);
  pmtGroup.add(darkTube, pmtBlock, sensorRing);
  registerInstrumentPart(root, pmtGroup, partsMeta.atp_optical_pmt, handles);

  // 5. BACKLIT LCD — RLU / PASS-FAIL & KEYPAD (+Z)
  const uiGroup = new THREE.Group();
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.24, 0.022), darkSlateMat);
  bezel.position.set(rX, cradleH + 0.43, 0.084);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.19),
    new THREE.MeshBasicMaterial({ map: createAtpScreenTexture() })
  );
  lcd.position.set(rX, cradleH + 0.435, 0.097);

  // Tactile navigation keypad buttons below LCD
  const okBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.018, 16), tealMat);
  okBtn.rotation.x = Math.PI / 2;
  okBtn.position.set(rX, cradleH + 0.20, 0.086);
  [-0.075, 0.075].forEach((bx) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.034, 0.016), bodySlate);
    b.position.set(rX + bx, cradleH + 0.20, 0.085);
    uiGroup.add(b);
  });
  const pwrBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.016, 12), cyanMat);
  pwrBtn.rotation.x = Math.PI / 2;
  pwrBtn.position.set(rX, cradleH + 0.12, 0.085);

  uiGroup.add(bezel, lcd, okBtn, pwrBtn);
  registerInstrumentPart(root, uiGroup, partsMeta.atp_lcd_keypad, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}

function slateMatFrom(mat: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  return mat;
}
