import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 7 modular sub-assemblies of `generic_ic`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ic_chassis: {
    id: 'ic_chassis',
    nameAr: 'الهيكل الخالي من المعادن',
    nameEn: 'Metal-Free Chassis',
    roleAr:
      'يوفر هيكلاً نظيفاً ومقاوماً للتآكل يحتضن مسار سائل مصنوع بالكامل من بوليمر PEEK الخامل لمنع تحرر الأيونات المعدنية وتلويث العينات.',
    roleEn:
      'Provides a corrosion-resistant housing supporting an entirely metal-free PEEK fluidic path that eliminates metallic ion leaching and contamination.',
    specsAr: 'مسار خالٍ من المعادن (PEEK) • مقاوم للأحماض والقواعد • قاعدة مانعة للتسرب',
    specsEn: '100% Metal-Free PEEK Path • Acid/Base Resistant • Spill Containment',
    accentHex: '#0D9488',
    explodeOffset: [0, 0, 0],
  },
  ic_eluent_generator: {
    id: 'ic_eluent_generator',
    nameAr: 'زجاجات المحلول الشاردي ومولّد الطور المتحرك',
    nameEn: 'Eluent Bottles & Eluent Generator',
    roleAr:
      'يولّد تركيزاً دقيقاً من المحلول الشاردي (مثل KOH أو MSA) إلكتروليتياً من ماء فائق النقاوة، مما يلغي أخطاء التحضير اليدوي ويعزز ثبات خط الأساس.',
    roleEn:
      'Electrolytically generates precise hydroxide or acid eluents from deionized water, eliminating manual prep variance and dramatically improving baseline stability.',
    specsAr: 'خرطوشة توليد KOH/MSA • زجاجات ماء DI • إزالة غازات مدمجة',
    specsEn: 'KOH/MSA Generator Cartridge • DI Water Feed • Integrated Degasser',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0.74, 0],
  },
  ic_peek_pump: {
    id: 'ic_peek_pump',
    nameAr: 'مضخة PEEK الإيزوقراطية',
    nameEn: 'PEEK Isocratic Pump',
    roleAr:
      'تدفع المحلول الشاردي بمعدل تدفق ثابت وخالٍ من النبضات باستخدام رؤوس ضخ وصمامات مصنوعة بالكامل من PEEK والياقوت الصناعي.',
    roleEn:
      'Delivers pulse-free constant eluent flow using inert PEEK pump heads and ceramic/sapphire check valves engineered for harsh ionic buffers.',
    specsAr: 'رؤوس ضخ PEEK • تدفق 1.00 mL/min • خاملة كيميائياً',
    specsEn: 'Dual PEEK Pump Heads • 1.00 mL/min • Chemically Inert',
    accentHex: '#1E3A5F',
    explodeOffset: [0, 0.28, 0.64],
  },
  ic_injection_autosampler: {
    id: 'ic_injection_autosampler',
    nameAr: 'صمام الحقن ووحدة سحب العينات',
    nameEn: 'Injection Valve & Autosampler',
    roleAr:
      'ينقل العينة المائية عبر صمام PEEK دوّار سداسي المنافذ وحلقة حقن معزولة إلى مجرى المحلول الشاردي دون أي تلامس مع المعادن.',
    roleEn:
      'Transfers aqueous samples through a metal-free 6-port rotary PEEK injection valve and sample loop into the eluent stream with minimal carryover.',
    specsAr: 'صمام PEEK سداسي المنافذ • حلقة حقن 25 µL • حجرة قوارير',
    specsEn: '6-Port PEEK Valve • 25 µL Sample Loop • Vial Bay',
    accentHex: '#0D9488',
    explodeOffset: [-0.66, 0.04, 0.50],
  },
  ic_column_assembly: {
    id: 'ic_column_assembly',
    nameAr: 'عمود التبادل الأيوني والعمود الحارس',
    nameEn: 'Ion-Exchange & Guard Column',
    roleAr:
      'يفصل الأنيونات أو الكاتيونات حسب ألفتها للشحنات الموجودة على الراتنج البوليمري داخل عمود PEEK، ويحميه العمود الحارس من الشوائب.',
    roleEn:
      'Separates inorganic anions or cations by electrostatic affinity to the polymeric resin while the shorter guard column traps fouling particulates.',
    specsAr: 'راتنج تبادل أيوني • جسم عمود PEEK • عمود حارس أمامي',
    specsEn: 'Ion-Exchange Resin • PEEK Column Body • Front Guard Column',
    accentHex: '#0284C7',
    explodeOffset: [0.66, 0.04, 0.48],
  },
  ic_membrane_suppressor: {
    id: 'ic_membrane_suppressor',
    nameAr: 'وحدة الكابح الأيوني الغشائي',
    nameEn: 'Membrane Suppressor',
    roleAr:
      'تخفض الموصلية الكهربائية العالية للمحلول الشاردي بشكل كبير وتحول الأيونات التحليلية لأشكال أكثر توصيلاً، مما يضاعف حساسية الكشف عشرات المرات.',
    roleEn:
      'Selectively neutralizes high background eluent conductivity via ion-exchange membranes while boosting analyte signal sensitivity dramatically.',
    specsAr: 'غشاء تبادل أيوني متعدد الطبقات • تجديد إلكتروليتي مستمر • خفض ضوضاء الخلفية',
    specsEn: 'Layered Membrane Stack • Continuous Regeneration • Low Noise',
    accentHex: '#10B981',
    explodeOffset: [0, 0.02, 0.92],
  },
  ic_conductivity_detector: {
    id: 'ic_conductivity_detector',
    nameAr: 'كاشف الموصلية الكهربائية',
    nameEn: 'Conductivity Detector Cell',
    roleAr:
      'يقيس التغيّر الدقيق في التوصيل الكهربائي للمحلول الخارج من الكابح عند مرور كل أيون مفصول لإنتاج كروماتوغرام كمّي فائق الحساسية.',
    roleEn:
      'Measures ultra-small changes in electrical conductivity of the suppressed effluent to quantify separated ions down to ppb levels.',
    specsAr: 'حساسية ppb • خلفية < 1 µS/cm • تحكم حراري مدمج بالخلية',
    specsEn: 'ppb Sensitivity • < 1 µS/cm Background • Thermostatted Cell',
    accentHex: '#14B8A6',
    explodeOffset: [0, -0.22, 0.60],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.22, 0.96, 2.82],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createIcScreen(title: string, readout: string, sub: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 152;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 512, 152);
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 136);
    ctx.fillStyle = accent;
    ctx.fillRect(20, 20, 10, 112);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText(title, 46, 50);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 44px ui-monospace, monospace';
    ctx.fillText(readout, 46, 100);
    ctx.fillStyle = accent;
    ctx.font = '600 20px ui-monospace, monospace';
    ctx.fillText(sub, 46, 132);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_ic` (Ion Chromatography).
 * Distinct light-white metal-free PEEK design with translucent emerald membrane suppressor.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_ic_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeWhiteShellMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.36, metalness: 0.08 });
  const makeNavyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.46, metalness: 0.22 });
  const makeTealMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.34, metalness: 0.16 });
  const makePeekMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xc9a87a, roughness: 0.42, metalness: 0.05 });
  const makeRubberMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.88, metalness: 0.04 });

  const W = 1.18;
  const D = 0.86;
  const footH = 0.045;

  // 1. METAL-FREE CHASSIS (FIXED CENTER)
  const chassisGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.068, 0.075, footH, 14);
  const rubber = makeRubberMat();
  [
    [-0.48, -0.32],
    [0.48, -0.32],
    [-0.48, 0.32],
    [0.48, 0.32],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, rubber);
    f.position.set(fx, footH / 2, fz);
    chassisGroup.add(f);
  });

  const basePlinth = new THREE.Mesh(
    new THREE.BoxGeometry(W + 0.06, 0.055, D + 0.06),
    makeNavyMat()
  );
  basePlinth.position.set(0, footH + 0.0275, 0);

  const rearBody = new THREE.Mesh(
    new THREE.BoxGeometry(W, 1.48, 0.28),
    makeWhiteShellMat()
  );
  rearBody.position.set(0, footH + 0.79, -D / 2 + 0.14);

  // Side clean white cheeks with bright teal strips
  const sideWingGeo = new THREE.BoxGeometry(0.042, 1.46, D - 0.04);
  const wingL = new THREE.Mesh(sideWingGeo, makeWhiteShellMat());
  wingL.position.set(-W / 2 + 0.01, footH + 0.78, 0);
  const wingR = new THREE.Mesh(sideWingGeo, makeWhiteShellMat());
  wingR.position.set(W / 2 - 0.01, footH + 0.78, 0);

  const stripGeo = new THREE.BoxGeometry(0.018, 1.38, 0.08);
  const sL = new THREE.Mesh(stripGeo, makeTealMat());
  sL.position.set(-W / 2 - 0.012, footH + 0.78, D / 2 - 0.08);
  const sR = new THREE.Mesh(stripGeo, makeTealMat());
  sR.position.set(W / 2 + 0.012, footH + 0.78, D / 2 - 0.08);

  // Signature PEEK polymer fluidic lines visible along the side recess
  const peekMat = makePeekMat();
  [-0.55, 0.55].forEach((px, idx) => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(px, 1.45, 0.06),
      new THREE.Vector3(px + (idx === 0 ? -0.02 : 0.02), 1.05, 0.18),
      new THREE.Vector3(px + (idx === 0 ? -0.02 : 0.02), 0.52, 0.18),
      new THREE.Vector3(px, 0.25, 0.06),
    ]);
    chassisGroup.add(new THREE.Mesh(new THREE.TubeGeometry(c, 16, 0.0085, 6, false), peekMat));
  });

  chassisGroup.add(basePlinth, rearBody, wingL, wingR, sL, sR);
  registerInstrumentPart(root, chassisGroup, partsMeta.ic_chassis, handles);

  // 2. ELUENT BOTTLES & ELUENT GENERATOR (+Y)
  const eluGroup = new THREE.Group();
  const topY = 1.54;
  const genTray = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.06, 0.055, D - 0.10),
    makeNavyMat()
  );
  genTray.position.set(0, topY + 0.0275, 0);
  eluGroup.add(genTray);

  // Electrolytic Eluent Generator Cartridge (signature right unit)
  const egBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.28, 0.34),
    makeWhiteShellMat()
  );
  egBox.position.set(0.34, topY + 0.195, 0.02);
  const egBand = new THREE.Mesh(
    new THREE.BoxGeometry(0.33, 0.06, 0.35),
    makeTealMat()
  );
  egBand.position.set(0.34, topY + 0.24, 0.02);
  const egCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.072, 0.065, 16),
    makeNavyMat()
  );
  egCap.position.set(0.34, topY + 0.365, 0.02);
  eluGroup.add(egBox, egBand, egCap);

  // Two eluent bottles (DI H2O + Regenerant)
  [
    { x: -0.32, color: 0x0284c7, liq: 0x38bdf8, lvl: 0.84 },
    { x: -0.02, color: 0x0d9488, liq: 0x2dd4bf, lvl: 0.62 },
  ].forEach((b) => {
    const bH = 0.33;
    const by = topY + 0.055;
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, bH, 18),
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        transparent: true,
        opacity: 0.38,
        roughness: 0.08,
        depthWrite: false,
      })
    );
    glass.position.set(b.x, by + bH / 2, -0.02);
    const liqH = bH * 0.78 * b.lvl;
    const liq = new THREE.Mesh(
      new THREE.CylinderGeometry(0.098, 0.098, liqH, 16),
      new THREE.MeshStandardMaterial({
        color: b.liq,
        transparent: true,
        opacity: 0.64,
        roughness: 0.16,
      })
    );
    liq.position.set(b.x, by + 0.012 + liqH / 2, -0.02);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.056, 0.052, 14),
      new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.32, metalness: 0.15 })
    );
    cap.position.set(b.x, by + bH + 0.032, -0.02);
    eluGroup.add(glass, liq, cap);
  });

  registerInstrumentPart(root, eluGroup, partsMeta.ic_eluent_generator, handles);

  // 3. PEEK ISOCRATIC PUMP (+Z, +Y)
  const pumpGroup = new THREE.Group();
  const pumpY = 1.32;
  const pumpBody = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.10, 0.32, D - 0.22),
    makeWhiteShellMat()
  );
  pumpBody.position.set(0, pumpY, 0.06);
  const pumpTrim = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.14, 0.03, 0.04),
    makeTealMat()
  );
  pumpTrim.position.set(0, pumpY + 0.14, D / 2 - 0.02);
  const pumpScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.14),
    new THREE.MeshBasicMaterial({
      map: createIcScreen('PEEK PUMP', '1.00 mL/m', 'KOH 30 mM • 1420 psi', '#2dd4bf'),
    })
  );
  pumpScreen.position.set(-0.22, pumpY - 0.01, D / 2 - 0.008);

  // Dual warm-tan PEEK polymer pump heads (zero exposed steel!)
  const headGeo = new THREE.CylinderGeometry(0.062, 0.062, 0.075, 16);
  headGeo.rotateX(Math.PI / 2);
  const h1 = new THREE.Mesh(headGeo, makePeekMat());
  h1.position.set(0.18, pumpY, D / 2 + 0.024);
  const h2 = new THREE.Mesh(headGeo, makePeekMat());
  h2.position.set(0.35, pumpY, D / 2 + 0.024);
  const bridge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.17, 8),
    makePeekMat()
  );
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set(0.265, pumpY + 0.072, D / 2 + 0.024);

  pumpGroup.add(pumpBody, pumpTrim, pumpScreen, h1, h2, bridge);
  registerInstrumentPart(root, pumpGroup, partsMeta.ic_peek_pump, handles);

  // 4. INJECTION VALVE & AUTOSAMPLER (-X, +Z)
  const valveGroup = new THREE.Group();
  const midY = 0.88;
  const valveBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.50, 0.48, D - 0.24),
    makeWhiteShellMat()
  );
  valveBox.position.set(-0.28, midY, 0.05);

  // Signature 6-port rotary PEEK injection dial
  const dialRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.105, 0.105, 0.048, 18),
    makeNavyMat()
  );
  dialRing.rotation.x = Math.PI / 2;
  dialRing.position.set(-0.28, midY + 0.10, D / 2 - 0.03);
  const dialCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.058, 0.058, 12),
    makePeekMat()
  );
  dialCore.rotation.x = Math.PI / 2;
  dialCore.position.set(-0.28, midY + 0.10, D / 2 - 0.02);

  // Compact vial bay underneath rotary valve
  const vialTray = new THREE.Mesh(
    new THREE.BoxGeometry(0.40, 0.16, 0.08),
    makeNavyMat()
  );
  vialTray.position.set(-0.28, midY - 0.12, D / 2 - 0.04);
  for (let i = 0; i < 4; i++) {
    const vx = -0.40 + i * 0.08;
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.05, 10),
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x0d9488 : 0x0284c7,
        roughness: 0.35,
      })
    );
    cap.position.set(vx, midY - 0.10, D / 2 + 0.01);
    valveGroup.add(cap);
  }
  valveGroup.add(valveBox, dialRing, dialCore, vialTray);
  registerInstrumentPart(root, valveGroup, partsMeta.ic_injection_autosampler, handles);

  // 5. ION-EXCHANGE & GUARD COLUMN (+X, +Z)
  const colGroup = new THREE.Group();
  const colBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.50, 0.48, D - 0.24),
    makeWhiteShellMat()
  );
  colBox.position.set(0.28, midY, 0.05);
  const colRecess = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.38, 0.05),
    makeNavyMat()
  );
  colRecess.position.set(0.28, midY, D / 2 - 0.04);

  // Guard column (short vertical PEEK cylinder) + Ion-Exchange analytical column (tall vertical cylinder)
  const guardCol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.12, 14),
    makeTealMat()
  );
  guardCol.position.set(0.19, midY - 0.02, D / 2 + 0.01);
  const ionCol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.30, 14),
    makePeekMat()
  );
  ionCol.position.set(0.34, midY, D / 2 + 0.01);
  const ionBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.034, 0.055, 14),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
  );
  ionBand.position.set(0.34, midY + 0.06, D / 2 + 0.01);

  const colPane = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.38, 0.012),
    new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  colPane.position.set(0.28, midY, D / 2 + 0.042);

  colGroup.add(colBox, colRecess, guardCol, ionCol, ionBand, colPane);
  registerInstrumentPart(root, colGroup, partsMeta.ic_column_assembly, handles);

  // 6. MEMBRANE SUPPRESSOR (+Z CENTER — PROMINENTLY HIGHLIGHTED)
  const supGroup = new THREE.Group();
  const supBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.28, 0.11),
    new THREE.MeshStandardMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.78,
      roughness: 0.18,
      metalness: 0.12,
    })
  );
  supBody.position.set(0, midY - 0.01, D / 2 + 0.025);

  // Internal layered membrane plates visible through translucent emerald housing
  for (let i = 0; i < 4; i++) {
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.016, 0.075),
      makeNavyMat()
    );
    plate.position.set(0, midY - 0.08 + i * 0.052, D / 2 + 0.025);
    supGroup.add(plate);
  }
  const supCapT = new THREE.Mesh(
    new THREE.BoxGeometry(0.23, 0.032, 0.12),
    makeNavyMat()
  );
  supCapT.position.set(0, midY + 0.14, D / 2 + 0.025);
  const supCapB = supCapT.clone();
  supCapB.position.y = midY - 0.16;
  supGroup.add(supBody, supCapT, supCapB);

  registerInstrumentPart(root, supGroup, partsMeta.ic_membrane_suppressor, handles);

  // 7. CONDUCTIVITY DETECTOR CELL (-Y, +Z)
  const detGroup = new THREE.Group();
  const detY = footH + 0.24;
  const detBody = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.10, 0.34, D - 0.22),
    makeWhiteShellMat()
  );
  detBody.position.set(0, detY, 0.06);
  const detBezel = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.14, 0.26, 0.032),
    makeNavyMat()
  );
  detBezel.position.set(0, detY, D / 2 - 0.022);
  const detScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.50, 0.15),
    new THREE.MeshBasicMaterial({
      map: createIcScreen('CONDUCTIVITY', '0.84 µS/cm', 'SUPPRESSED • READY', '#34d399'),
    })
  );
  detScreen.position.set(-0.20, detY, D / 2 - 0.003);

  // Dual conductivity electrodes badge block
  const cellBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.16, 0.034),
    makeTealMat()
  );
  cellBlock.position.set(0.30, detY, D / 2 - 0.004);
  const cellPortL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 0.032, 10),
    makePeekMat()
  );
  cellPortL.rotation.x = Math.PI / 2;
  cellPortL.position.set(0.25, detY, D / 2 + 0.015);
  const cellPortR = cellPortL.clone();
  cellPortR.position.x = 0.35;

  detGroup.add(detBody, detBezel, detScreen, cellBlock, cellPortL, cellPortR);
  registerInstrumentPart(root, detGroup, partsMeta.ic_conductivity_detector, handles);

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
