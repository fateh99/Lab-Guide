import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  cw_case_base: {
    id: 'cw_case_base',
    nameAr: 'قاعدة الحقيبة والبطانة المخملية المجوّفة',
    nameEn: 'Metrology Case Base & Velvet Insert',
    roleAr:
      'حقيبة مترولوجية محكمة الإغلاق مبطّنة بمخمل كحلي داكن مضاد للخدش والتلوث، تحمي كتل المعايرة المرجعية من الصدمات والرطوبة وبصمات الأصابع.',
    roleEn:
      'Precision metrology storage case lined with recessed dark-navy velvet foam to cushion reference weights from impact, dust, and surface scratches.',
    specsAr: 'هيكل ألمنيوم/خشب مصقول • بطانة مخملية كحلية • حماية E1/E2',
    specsEn: 'Anodized/Wood Frame • Navy Velvet Recess • E1/E2 Storage',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  cw_case_lid: {
    id: 'cw_case_lid',
    nameAr: 'غطاء الحقيبة المفصلي العلوي',
    nameEn: 'Hinged Case Lid',
    roleAr:
      'غطاء علوي مفصلي معزول يغلق بإحكام عبر مشابك معدنية للحفاظ على استقرار الكتل المرجعية ونظافتها أثناء التخزين والنقل.',
    roleEn:
      'Padded hinged top lid fitted with metal clasps to seal the calibration weights against dust, humidity, and accidental handling during transport.',
    specsAr: 'مفصلات معدنية • مشبكا إغلاق محكمان • بطانة علوية مانعة للحركة',
    specsEn: 'Metal Hinges • Dual Clasps • Foam Retention Pad',
    accentHex: '#1E293B',
    explodeOffset: [0, 0.56, -0.34],
  },
  cw_cylindrical_weights: {
    id: 'cw_cylindrical_weights',
    nameAr: 'طقم الكتل الأسطوانية الكبيرة والمتوسطة (g / kg)',
    nameEn: 'Large & Medium Cylindrical Weights (g/kg)',
    roleAr:
      'كتل معايرة أسطوانية من الفولاذ غير القابل للصدأ الأوستنيتي غير المغناطيسي بمقابض علوية مصقولة للتحقق من خطية ودقة الموازين التحليلية.',
    roleEn:
      'Non-magnetic austenitic stainless steel cylindrical calibration weights with polished lifting knobs, used to verify balance linearity and accuracy.',
    specsAr: 'فئة OIML E1/E2 • فولاذ غير مغناطيسي • كثافة 8.0 g/cm³',
    specsEn: 'OIML E1/E2 Class • Non-Magnetic SS • 8.0 g/cm³ Density',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.44, 0],
  },
  cw_mg_fractional: {
    id: 'cw_mg_fractional',
    nameAr: 'طقم الأوزان الميكروية المسطحة/السلكية وغطاؤها',
    nameEn: 'Milligram Fractional Weights & Cover',
    roleAr:
      'حجرة مستقلة بغطاء أكريليك شفاف تحفظ الأوزان الكسرية الدقيقة بالمليغرام (1 mg إلى 500 mg) على شكل صفائح أو أسلاك مثنية لسهولة التقاطها بالملقط.',
    roleEn:
      'Dedicated compartment with a clear acrylic cover storing flat sheet and bent-wire fractional milligram weights (1 mg – 500 mg) for ultra-fine verification.',
    specsAr: 'نطاق 1–500 mg • صفائح وأسلاك دقيقة • غطاء أكريليك شفاف',
    specsEn: '1–500 mg Range • Sheet & Wire Forms • Clear Acrylic Lid',
    accentHex: '#0284C7',
    explodeOffset: [0.56, 0.42, 0.08],
  },
  cw_forceps_fork: {
    id: 'cw_forceps_fork',
    nameAr: 'الملقط ذو الأطراف الكربونية وشوكة الرفع',
    nameEn: 'Carbon-Tip Forceps & Handling Fork',
    roleAr:
      'أدوات تداول مخصصة بأطراف كربونية ناعمة غير مغناطيسية لرفع الكتل دون خدش سطحها المصقول أو نقل زيوت اليد الحرارية إليها.',
    roleEn:
      'Precision non-magnetic handling tools with soft carbon-tipped jaws and a lifting fork to transfer weights without scratching or introducing thermal drift.',
    specsAr: 'أطراف كربونية ناعمة • غير مغناطيسية • شوكة للكتل الكبيرة',
    specsEn: 'Soft Carbon Tips • Non-Magnetic • Heavy-Weight Fork',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.34, 0.58],
  },
  cw_gloves_cert: {
    id: 'cw_gloves_cert',
    nameAr: 'قفازات القطن المانعة للبصمات وشهادة المعايرة',
    nameEn: 'Lint-Free Gloves & ISO 17025 Certificate',
    roleAr:
      'قفازات قطنية خالية من الوبر تمنع انتقال الرطوبة والبصمات، مع بطاقة شهادة المعايرة المعتمدة (ISO/IEC 17025) لإثبات الإسناد المترولوجي للكتل.',
    roleEn:
      'Lint-free cotton gloves preventing fingerprint oil contamination alongside the traceable ISO/IEC 17025 calibration certificate card.',
    specsAr: 'قطن خالٍ من الوبر • شهادة ISO 17025 • إسناد SI مترولوجي',
    specsEn: 'Lint-Free Cotton • ISO 17025 Plaque • SI Traceability',
    accentHex: '#14B8A6',
    explodeOffset: [-0.56, 0.38, 0.14],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.96, 1.32, 2.75],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createCertificateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, 488, 296);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 464, 272);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('ISO/IEC 17025', 142, 76);
    ctx.fillStyle = '#0d9488';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('CALIBRATION CERTIFICATE', 96, 114);
    ctx.fillStyle = '#334155';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('CLASS: OIML E1 / E2 (ASTM 1)', 64, 166);
    ctx.fillText('SET:   1 mg – 1 kg SS316', 64, 200);
    ctx.fillText('STATUS: VERIFIED • TRACEABLE', 64, 234);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(412, 230, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 14px ui-monospace, monospace';
    ctx.fillText('PASS', 394, 235);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_calibration_weights`.
 * Open precision metrology case with stepped polished stainless weights, clear acrylic mg box,
 * carbon-tip forceps + lifting fork, cotton gloves, and ISO 17025 certificate plaque.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_calibration_weights_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const caseOuterMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.36, metalness: 0.42 });
  const silverRimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.24, metalness: 0.85 });
  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x0b1630, roughness: 0.94, metalness: 0.04 });
  const weightSteelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.1, metalness: 0.96 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.32, metalness: 0.24 });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.72, metalness: 0.2 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a44a, roughness: 0.24, metalness: 0.86 });
  const acrylicMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const footH = 0.03;
  const W = 2.02;
  const D = 1.26;
  const baseH = 0.24;
  const deckY = footH + baseH; // 0.27

  // 1. METROLOGY CASE BASE & VELVET INSERT (FIXED)
  const baseGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.056, 0.062, footH, 12);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.92 });
  [
    [-0.88, -0.50],
    [0.88, -0.50],
    [-0.88, 0.50],
    [0.88, 0.50],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, footMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const shell = new THREE.Mesh(new THREE.BoxGeometry(W, baseH, D), caseOuterMat);
  shell.position.set(0, footH + baseH / 2, 0);
  const rim = new THREE.Mesh(new THREE.BoxGeometry(W + 0.025, 0.032, D + 0.025), silverRimMat);
  rim.position.set(0, deckY - 0.01, 0);
  const velvetBed = new THREE.Mesh(new THREE.BoxGeometry(W - 0.14, 0.04, D - 0.14), velvetMat);
  velvetBed.position.set(0, deckY + 0.005, 0);

  // Front chrome latch receivers
  const claspGeo = new THREE.BoxGeometry(0.14, 0.08, 0.042);
  const claspL = new THREE.Mesh(claspGeo, silverRimMat);
  claspL.position.set(-0.56, footH + baseH * 0.72, D / 2 + 0.018);
  const claspR = new THREE.Mesh(claspGeo, silverRimMat);
  claspR.position.set(0.56, footH + baseH * 0.72, D / 2 + 0.018);

  baseGroup.add(shell, rim, velvetBed, claspL, claspR);
  registerInstrumentPart(root, baseGroup, partsMeta.cw_case_base, handles);

  // 2. HINGED CASE LID (open cleanly upward & backward)
  const lidGroup = new THREE.Group();
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, deckY + 0.01, -D / 2 + 0.02);
  lidPivot.rotation.x = -1.16;

  const lidShell = new THREE.Mesh(new THREE.BoxGeometry(W, 0.12, D), caseOuterMat);
  lidShell.position.set(0, 0.06, D / 2);
  const lidFoam = new THREE.Mesh(new THREE.BoxGeometry(W - 0.14, 0.036, D - 0.14), velvetMat);
  lidFoam.position.set(0, 0.018, D / 2);
  const lidRim = new THREE.Mesh(new THREE.BoxGeometry(W + 0.022, 0.026, D + 0.022), silverRimMat);
  lidRim.position.set(0, 0.01, D / 2);
  const lidStripe = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.02, 0.08), tealMat);
  lidStripe.position.set(0, 0.008, D * 0.78);
  lidPivot.add(lidShell, lidFoam, lidRim, lidStripe);
  lidGroup.add(lidPivot);
  registerInstrumentPart(root, lidGroup, partsMeta.cw_case_lid, handles);

  // 3. LARGE & MEDIUM CYLINDRICAL OIML WEIGHTS (stepped row)
  const weightsGroup = new THREE.Group();
  const specs: Array<{ x: number; z: number; r: number; h: number }> = [
    { x: -0.66, z: -0.18, r: 0.155, h: 0.36 }, // 1 kg
    { x: -0.32, z: -0.18, r: 0.125, h: 0.29 }, // 500 g
    { x: -0.05, z: -0.18, r: 0.10, h: 0.23 },  // 200 g
    { x: 0.18, z: -0.18, r: 0.082, h: 0.19 },  // 100 g
    { x: -0.58, z: 0.14, r: 0.068, h: 0.16 },  // 50 g
    { x: -0.40, z: 0.14, r: 0.056, h: 0.135 }, // 20 g
    { x: -0.25, z: 0.14, r: 0.048, h: 0.115 }, // 10 g
    { x: -0.12, z: 0.14, r: 0.041, h: 0.095 }, // 5 g
    { x: 0.0, z: 0.14, r: 0.035, h: 0.08 },    // 2 g
    { x: 0.11, z: 0.14, r: 0.030, h: 0.068 },  // 1 g
  ];
  for (const s of specs) {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(s.r * 0.94, s.r, s.h, 20), weightSteelMat);
    body.position.set(s.x, deckY + 0.025 + s.h / 2, s.z);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(s.r * 0.36, s.r * 0.44, s.h * 0.22, 16), weightSteelMat);
    neck.position.set(s.x, deckY + 0.025 + s.h + s.h * 0.11, s.z);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(s.r * 0.56, s.r * 0.52, s.h * 0.16, 18), weightSteelMat);
    knob.position.set(s.x, deckY + 0.025 + s.h + s.h * 0.24, s.z);
    weightsGroup.add(body, neck, knob);
  }
  registerInstrumentPart(root, weightsGroup, partsMeta.cw_cylindrical_weights, handles);

  // 4. MILLIGRAM FRACTIONAL WEIGHTS & CLEAR ACRYLIC COVER (+X, +Y)
  const mgGroup = new THREE.Group();
  const mgX = 0.62;
  const mgZ = -0.14;
  const mgTray = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.055, 0.44), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 }));
  mgTray.position.set(mgX, deckY + 0.052, mgZ);
  // 6 tiny flat metallic sheet/wire mg weights
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const sz = 0.068 - (r * 3 + c) * 0.008;
      const chip = new THREE.Mesh(new THREE.BoxGeometry(sz, 0.012, sz * 0.8), brassMat);
      chip.position.set(mgX - 0.14 + c * 0.14, deckY + 0.088, mgZ - 0.08 + r * 0.16);
      mgGroup.add(chip);
    }
  }
  // Clear hinged acrylic lid over fractional weights
  const mgLid = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.048, 0.42), acrylicMat);
  mgLid.position.set(mgX, deckY + 0.115, mgZ);
  mgGroup.add(mgTray, mgLid);
  registerInstrumentPart(root, mgGroup, partsMeta.cw_mg_fractional, handles);

  // 5. CARBON-TIP FORCEPS & LIFTING FORK (+Z, +Y)
  const toolGroup = new THREE.Group();
  // Precision tweezers / forceps (two converging metallic arms + carbon tips)
  const armGeo = new THREE.BoxGeometry(0.44, 0.016, 0.022);
  const f1 = new THREE.Mesh(armGeo, weightSteelMat);
  f1.position.set(0.32, deckY + 0.045, 0.36);
  f1.rotation.y = 0.06;
  const f2 = new THREE.Mesh(armGeo, weightSteelMat);
  f2.position.set(0.32, deckY + 0.045, 0.40);
  f2.rotation.y = -0.06;
  const tipGeo = new THREE.BoxGeometry(0.085, 0.018, 0.02);
  const t1 = new THREE.Mesh(tipGeo, carbonMat);
  t1.position.set(0.55, deckY + 0.045, 0.372);
  const t2 = new THREE.Mesh(tipGeo, carbonMat);
  t2.position.set(0.55, deckY + 0.045, 0.388);
  // Lifting fork handle
  const forkHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.36, 12), tealMat);
  forkHandle.rotation.z = Math.PI / 2;
  forkHandle.position.set(-0.22, deckY + 0.052, 0.40);
  const forkHead = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.016, 0.12), weightSteelMat);
  forkHead.position.set(-0.02, deckY + 0.048, 0.40);
  toolGroup.add(f1, f2, t1, t2, forkHandle, forkHead);
  registerInstrumentPart(root, toolGroup, partsMeta.cw_forceps_fork, handles);

  // 6. LINT-FREE COTTON GLOVES & ISO 17025 CERTIFICATE PLAQUE (-X, +Y)
  const docGroup = new THREE.Group();
  const gloveMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.92, metalness: 0.02 });
  const gloveBody = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.34), gloveMat);
  gloveBody.position.set(-0.78, deckY + 0.048, 0.28);
  const gloveCuff = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.046, 0.08), gloveMat);
  gloveCuff.position.set(-0.78, deckY + 0.052, 0.42);
  const certPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.28),
    new THREE.MeshBasicMaterial({ map: createCertificateTexture() })
  );
  certPlaque.rotation.x = -Math.PI / 2;
  certPlaque.position.set(0.60, deckY + 0.032, 0.26);
  docGroup.add(gloveBody, gloveCuff, certPlaque);
  registerInstrumentPart(root, docGroup, partsMeta.cw_gloves_cert, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
