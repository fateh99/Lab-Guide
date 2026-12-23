import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 6 modular sub-assemblies of `generic_ftir`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ftir_optical_bench: {
    id: 'ftir_optical_bench',
    nameAr: 'الهيكل البصري المعزول ومؤشر المجفف',
    nameEn: 'Sealed Optical Bench & Desiccant Housing',
    roleAr:
      'يعزل المكونات البصرية الحساسة (خاصة مقسم الشعاع KBr) عن الرطوبة وغاز ثاني أكسيد الكربون، مع نافذة مجفف (Desiccant) مرئية توضح حالة العزل.',
    roleEn:
      'Hermetically seals moisture-sensitive optics (such as KBr beamsplitters) from humidity and CO2, featuring a visual desiccant indicator window.',
    specsAr: 'معزول الرطوبة • مؤشر Desiccant مرئي • قاعدة صلبة ممتصة للاهتزاز',
    specsEn: 'Desiccated Optics • Visual Indicator • Vibration-Damped Bench',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  ftir_atr_stage: {
    id: 'ftir_atr_stage',
    nameAr: 'منصة ATR وذراع الكبس',
    nameEn: 'ATR Crystal Stage & Pressure Clamp Arm',
    roleAr:
      'تسمح بتحليل العينات الصلبة والسائلة مباشرةً دون تحضير معقد عبر ضغط العينة على بلورة ماسية أو ZnSe لحدوث الانعكاس الكلي المضعّف.',
    roleEn:
      'Enables direct analysis of solids and liquids without pellet prep by pressing samples firmly onto a diamond or ZnSe crystal for attenuated total reflection.',
    specsAr: 'بلورة ماسية/ZnSe • ذراع كبس دوّارة • قياس سريع بدون تحضير',
    specsEn: 'Diamond/ZnSe Crystal • Swivel Clamp Arm • Zero Sample Prep',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.56, 0.42],
  },
  ftir_ir_source: {
    id: 'ftir_ir_source',
    nameAr: 'مصدر الأشعة تحت الحمراء (Globar)',
    nameEn: 'IR Source / Globar',
    roleAr:
      'يبعث حزمة مستمرة وعريضة النطاق من الأشعة تحت الحمراء المتوسطة (Mid-IR) عند تسخين عنصر كربيد السيليكون لتغذية مقياس التداخل.',
    roleEn:
      'Emits stable broadband mid-infrared radiation from a heated silicon-carbide ceramic Globar element into the interferometer entrance.',
    specsAr: 'نطاق 4000–400 cm⁻¹ • عنصر SiC Globar • عاكس بارابولي',
    specsEn: '4000–400 cm⁻¹ • SiC Globar Element • Parabolic Mirror',
    accentHex: '#F59E0B',
    explodeOffset: [-0.62, 0.44, 0],
  },
  ftir_interferometer: {
    id: 'ftir_interferometer',
    nameAr: 'مقياس التداخل مايكلسون',
    nameEn: 'Michelson Interferometer (Beamsplitter & Mirrors)',
    roleAr:
      'قلب جهاز FTIR؛ يقسم الحزمة الضوئية إلى مسارين (مرآة ثابتة ومرآة متحركة) ثم يعيد جمعهما لإنتاج مخطط التداخل (Interferogram) المحوّل لاحقاً لطيف عبر FFT.',
    roleEn:
      'The heart of FTIR: splits IR light via a KBr beamsplitter between a fixed and moving mirror, recombining them into an interferogram transformed by FFT.',
    specsAr: 'مقسم شعاع KBr • مرآة متحركة دقيقة • ليزر مرجعي He-Ne',
    specsEn: 'KBr Beamsplitter • Moving Scan Mirror • He-Ne Laser Ref',
    accentHex: '#6366F1',
    explodeOffset: [0, 0.68, -0.06],
  },
  ftir_sample_cover: {
    id: 'ftir_sample_cover',
    nameAr: 'غطاء مقصورة العينات الأمامي',
    nameEn: 'Sample Compartment Cover',
    roleAr:
      'يحمي منطقة العينة أو منصة ATR من الغبار والتيارات الهوائية ويقلل تغيّرات بخار الماء وCO2 أثناء تسجيل طيف الخلفية والعينة.',
    roleEn:
      'Shields the sample bay and ATR stage from dust, drafts, and rapid ambient H2O/CO2 fluctuations during background and sample scans.',
    specsAr: 'غطاء منزلق أمامي • إحكام ضد الغبار • فتح سريع للاستبدال',
    specsEn: 'Front Access Cover • Dust Seal • Quick Accessory Swap',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0.68],
  },
  ftir_detector_panel: {
    id: 'ftir_detector_panel',
    nameAr: 'كاشف الأشعة تحت الحمراء وشاشة الحالة',
    nameEn: 'IR Detector & Status Panel',
    roleAr:
      'يستقبل الأشعة تحت الحمراء الخارجة من العينة باستخدام كاشف DTGS (أو MCT المبرّد) ويحوّل شدتها إلى إشارة رقمية متبوعة بشاشة حالة النظام.',
    roleEn:
      'Captures transmitted or attenuated IR energy via a DTGS (or cooled MCT) detector, converting interferograms to electrical signals alongside system status.',
    specsAr: 'كاشف DTGS حراري • دقة طيفية 0.5 cm⁻¹ • مؤشر رطوبة OK',
    specsEn: 'DTGS Detector • 0.5 cm⁻¹ Resolution • Status OLED Panel',
    accentHex: '#0EA5E9',
    explodeOffset: [0.60, 0.04, 0.46],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.05, 1.24, 2.75],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createFtirStatusTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(20, 22, 10, 132);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('FTIR SPECTROMETER • ATR', 44, 48);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('4000–400 cm⁻¹', 44, 96);

    // Mini IR transmittance trace
    ctx.beginPath();
    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 4;
    for (let x = 44; x <= 468; x += 6) {
      const t = (x - 44) / 424;
      const dip1 = Math.exp(-Math.pow((t - 0.25) / 0.04, 2)) * 28;
      const dip2 = Math.exp(-Math.pow((t - 0.62) / 0.05, 2)) * 34;
      const y = 118 + dip1 + dip2;
      if (x === 44) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('OPTICS SEALED • HUMIDITY OK', 44, 158);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_ftir`.
 * Compact beveled-front desiccated spectrometer with iconic central ATR stage & clamp arm.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_ftir_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeBodyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xe8edf3, roughness: 0.38, metalness: 0.14 });
  const makeNavyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.28 });
  const makeSlateMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.34 });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.22, metalness: 0.88 });
  const makeTealMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.34, metalness: 0.2 });

  const footH = 0.04;
  const baseH = 0.26;
  const W = 1.72;
  const D = 1.18;

  // 1. SEALED OPTICAL BENCH & DESICCANT HOUSING (FIXED)
  const benchGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.064, 0.072, footH, 14);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  [
    [-0.72, -0.44],
    [0.72, -0.44],
    [-0.64, 0.44],
    [0.64, 0.44],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, footMat);
    f.position.set(fx, footH / 2, fz);
    benchGroup.add(f);
  });

  // Main rear-heavy tapered horizontal base
  const rearBase = new THREE.Mesh(new THREE.BoxGeometry(W, baseH, 0.72), makeBodyMat());
  rearBase.position.set(0, footH + baseH / 2, -0.22);
  // Slightly narrower tapered front nose giving FTIR its iconic compact footprint
  const frontNose = new THREE.Mesh(new THREE.BoxGeometry(W - 0.24, baseH - 0.04, 0.48), makeBodyMat());
  frontNose.position.set(0, footH + (baseH - 0.04) / 2, 0.34);

  // Rear sealed dark-navy optical dome cover
  const rearShell = new THREE.Mesh(new THREE.BoxGeometry(W - 0.08, 0.32, 0.62), makeNavyMat());
  rearShell.position.set(0, footH + baseH + 0.14, -0.26);

  // Prominent Desiccant Indicator Cartridge Window on the front-left shoulder (dry blue beads)
  const desiccantFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.12, 0.05),
    makeSlateMat()
  );
  desiccantFrame.position.set(-0.56, footH + baseH - 0.02, 0.56);
  const desiccantGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.075, 0.056),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.22,
    })
  );
  desiccantGlass.position.set(-0.56, footH + baseH - 0.02, 0.562);

  // Teal sealing trim ring circling the main bench seam
  const sealStrip = new THREE.Mesh(
    new THREE.BoxGeometry(W + 0.015, 0.022, 0.68),
    makeTealMat()
  );
  sealStrip.position.set(0, footH + baseH + 0.005, -0.22);

  benchGroup.add(rearBase, frontNose, rearShell, desiccantFrame, desiccantGlass, sealStrip);
  registerInstrumentPart(root, benchGroup, partsMeta.ftir_optical_bench, handles);

  // 2. ATR CRYSTAL STAGE & SWIVEL PRESSURE CLAMP ARM (+Y, +Z)
  const atrGroup = new THREE.Group();
  const stageY = footH + baseH - 0.04;
  const stagePlate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.24, 0.065, 22),
    makeSteelMat()
  );
  stagePlate.position.set(0, stageY + 0.0325, 0.24);

  // Diamond / ZnSe ATR Crystal jewel centered flush in the steel plate
  const crystal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.046, 0.022, 8),
    new THREE.MeshPhysicalMaterial({
      color: 0x5eead4,
      emissive: 0x0d9488,
      emissiveIntensity: 0.28,
      roughness: 0.06,
      metalness: 0.15,
    })
  );
  crystal.position.set(0, stageY + 0.072, 0.24);

  // Vertical support column rising from rear of ATR plate
  const towerPost = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.048, 0.42, 14),
    makeNavyMat()
  );
  towerPost.position.set(0, stageY + 0.27, 0.05);

  // Swivel horizontal clamp arm overhanging the crystal
  const clampArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.078, 0.058, 0.26),
    makeSteelMat()
  );
  clampArm.position.set(0, stageY + 0.44, 0.16);

  // Knurled pressure knob & vertical tip anvil pressing down onto the diamond
  const knobTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.058, 0.068, 16),
    makeTealMat()
  );
  knobTop.position.set(0, stageY + 0.51, 0.24);
  const anvilShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.014, 0.22, 10),
    makeSteelMat()
  );
  anvilShaft.position.set(0, stageY + 0.31, 0.24);

  atrGroup.add(stagePlate, crystal, towerPost, clampArm, knobTop, anvilShaft);
  registerInstrumentPart(root, atrGroup, partsMeta.ftir_atr_stage, handles);

  // 3. IR SOURCE / GLOBAR (-X, +Y)
  const srcGroup = new THREE.Group();
  const srcBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.20, 0.32), makeSlateMat());
  srcBox.position.set(-0.56, footH + baseH + 0.20, -0.22);
  // Glowing ceramic Globar rod element
  const globar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.036, 0.14, 14),
    new THREE.MeshStandardMaterial({
      color: 0xfb923c,
      emissive: 0xea580c,
      emissiveIntensity: 0.9,
      roughness: 0.28,
    })
  );
  globar.position.set(-0.56, footH + baseH + 0.34, -0.22);
  srcGroup.add(srcBox, globar);
  registerInstrumentPart(root, srcGroup, partsMeta.ftir_ir_source, handles);

  // 4. MICHELSON INTERFEROMETER (+Y CENTER)
  const intGroup = new THREE.Group();
  const intDeck = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.05, 0.42), makeSteelMat());
  intDeck.position.set(0, footH + baseH + 0.20, -0.26);

  // 45-degree semi-transparent KBr beamsplitter plate
  const splitter = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.18, 0.018),
    new THREE.MeshPhysicalMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.62,
      roughness: 0.08,
      metalness: 0.2,
      depthWrite: false,
    })
  );
  splitter.position.set(0, footH + baseH + 0.31, -0.26);
  splitter.rotation.y = Math.PI / 4;

  // Fixed mirror (rear) & Moving scan mirror (right)
  const mirrorMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.12,
    metalness: 0.95,
  });
  const fixedMirror = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.028), mirrorMat);
  fixedMirror.position.set(0, footH + baseH + 0.31, -0.42);
  const movingMirror = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.14, 0.18), mirrorMat);
  movingMirror.position.set(0.20, footH + baseH + 0.31, -0.26);

  // Small red He-Ne laser reference tube accent
  const laserDot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.14, 10),
    new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xdc2626,
      emissiveIntensity: 0.7,
      roughness: 0.3,
    })
  );
  laserDot.rotation.z = Math.PI / 2;
  laserDot.position.set(-0.18, footH + baseH + 0.26, -0.40);

  intGroup.add(intDeck, splitter, fixedMirror, movingMirror, laserDot);
  registerInstrumentPart(root, intGroup, partsMeta.ftir_interferometer, handles);

  // 5. FRONT SAMPLE COMPARTMENT COVER (+Z)
  const covGroup = new THREE.Group();
  const frontShield = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.14, 0.045),
    makeNavyMat()
  );
  frontShield.position.set(0, footH + baseH + 0.04, 0.56);
  const visorGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.085, 0.018),
    new THREE.MeshPhysicalMaterial({
      color: 0x14b8a6,
      transparent: true,
      opacity: 0.26,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  visorGlass.position.set(0, footH + baseH + 0.045, 0.585);
  covGroup.add(frontShield, visorGlass);
  registerInstrumentPart(root, covGroup, partsMeta.ftir_sample_cover, handles);

  // 6. IR DETECTOR & STATUS PANEL (+X, +Z)
  const detGroup = new THREE.Group();
  const detHousing = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.22, 0.36),
    makeBodyMat()
  );
  detHousing.position.set(0.56, footH + baseH + 0.18, -0.14);
  const dtgsCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.072, 0.14, 16),
    makeTealMat()
  );
  dtgsCyl.rotation.z = Math.PI / 2;
  dtgsCyl.position.set(0.76, footH + baseH + 0.18, -0.14);

  // Tilted status OLED panel on front-right shoulder
  const statusPivot = new THREE.Group();
  statusPivot.position.set(0.54, footH + baseH + 0.06, 0.42);
  statusPivot.rotation.x = -0.45;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.19, 0.036), makeNavyMat());
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.38, 0.145),
    new THREE.MeshBasicMaterial({ map: createFtirStatusTexture() })
  );
  screen.position.set(0, 0, 0.02);
  statusPivot.add(bezel, screen);

  detGroup.add(detHousing, dtgsCyl, statusPivot);
  registerInstrumentPart(root, detGroup, partsMeta.ftir_detector_panel, handles);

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
