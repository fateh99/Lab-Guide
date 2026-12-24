import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 5 modular sub-assemblies of `generic_mercury_analyzer`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  hg_chassis_controller: {
    id: 'hg_chassis_controller',
    nameAr: 'الهيكل الرئيسي ووحدة التحكم',
    nameEn: 'Main Chassis & Controller',
    roleAr:
      'يدعم مسار التحليل الكامل للزئبق بالبخار البارد (CVAFS) ويدير تدفق غاز الأرغون الحامل، التسخين الحراري لمصيدة الذهب، ومعالجة إشارة الفلورة الذرية.',
    roleEn:
      'Supports the full Cold-Vapor Atomic Fluorescence (CVAFS) workflow, regulating argon carrier flow, gold-trap thermal desorption cycles, and detector signal acquisition.',
    specsAr: 'واجهة رقمية ppt • تنظيم غاز الأرغون • تحكم آلي بالدورات',
    specsEn: 'Sub-ppt Readout • Argon Flow Control • Automated Cycles',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  hg_autosampler_pump: {
    id: 'hg_autosampler_pump',
    nameAr: 'رف العينات والمضخة التمعجية',
    nameEn: 'Autosampler Rack & Peristaltic Pump',
    roleAr:
      'يسحب المحاليل المهضومة من أنابيب العينات تلقائياً ويمزجها بعامل الاختزال (SnCl₂) عبر المضخة التمعجية لتحويل أيونات الزئبق إلى بخار الزئبق العنصري (Hg⁰).',
    roleEn:
      'Automatically aspirates digested aqueous samples and blends them with reducing agent (SnCl₂) via the peristaltic pump to convert ionic Hg²⁺ into elemental Hg⁰ vapor.',
    specsAr: 'رف 12 أنبوب عينة • مضخة تمعجية دقيقة • ذراع سحب آلي',
    specsEn: '12-Tube Sample Rack • Peristaltic Pump • Automated Probe',
    accentHex: '#0284C7',
    explodeOffset: [-0.62, 0.12, 0.56],
  },
  hg_gls_trap: {
    id: 'hg_gls_trap',
    nameAr: 'فاصل الغاز والسائل ومجفف الرطوبة',
    nameEn: 'Gas-Liquid Separator & Moisture Trap',
    roleAr:
      'يفصل بخار الزئبق المتطاير (Hg⁰) عن الطور السائل بواسطة تيار غاز الأرغون، ثم يزيل بخار الماء عبر مجفف نافيون لمنع تداخل الرطوبة مع مصيدة الذهب والخلية الضوئية.',
    roleEn:
      'Strips volatile elemental Hg⁰ vapor from the liquid stream using argon gas, then removes water vapor via a membrane moisture dryer to protect the gold trap and optical cell.',
    specsAr: 'فاصل زجاجي GLS • تجفيف Nafion • تصريف مستمر للسائل',
    specsEn: 'Borosilicate GLS • Nafion Moisture Trap • Continuous Drain',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.42, 0.54],
  },
  hg_gold_trap: {
    id: 'hg_gold_trap',
    nameAr: 'مصيدة الملغم الذهبي وسخان التفريغ الحراري',
    nameEn: 'Gold Amalgamation Trap & Heating Coil',
    roleAr:
      'تركّز ذرات الزئبق على حبيبات الرمل المغلفة بالذهب مكونةً ملغماً مؤقتاً، ثم يُسخّن الملف الحراري لتفريغها فجأة كنبضة حادة عالية التركيز نحو كاشف الفلورة.',
    roleEn:
      'Pre-concentrates trace Hg⁰ vapor onto gold-coated silica sand as an amalgam; rapid coil heating then thermally desorbs a sharp mercury plug into the fluorescence cell.',
    specsAr: 'مصيدة كوارتز + ذهب • تسخين تفريغ ~600 °C • تضاعف الحساسية',
    specsEn: 'Gold-Sand Quartz Trap • ~600 °C Desorb Coil • Ultra-Trace Gain',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.64, 0.04],
  },
  hg_optical_cell_pmt: {
    id: 'hg_optical_cell_pmt',
    nameAr: 'خلية الفلورة الكوارتزية ومصباح الزئبق وكاشف PMT',
    nameEn: 'Optical Cell, UV Lamp & PMT',
    roleAr:
      'يثير مصباح الزئبق منخفض الضغط (253.7 nm) ذرات Hg⁰ داخل خلية الكوارتز، ويلتقط كاشف PMT المتعامد ضوء الفلورة الذرية المميز بحساسية تصل إلى أجزاء من التريليون (ppt).',
    roleEn:
      'A 253.7 nm low-pressure Hg UV lamp excites Hg⁰ atoms inside the quartz fluorescence cell; an orthogonal PMT detects emitted atomic fluorescence down to sub-ppt levels.',
    specsAr: 'طول موجي 253.7 nm • خلية كوارتز • كاشف PMT فائق الحساسية',
    specsEn: '253.7 nm Hg Lamp • Quartz Optical Cell • Orthogonal PMT',
    accentHex: '#8B5CF6',
    explodeOffset: [0.66, 0.44, 0.06],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.0, 1.06, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createHgDisplayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.5)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(20, 22, 10, 132);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('CVAFS MERCURY • EPA 1631', 44, 48);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('0.12 ppt Hg', 44, 106);
    ctx.fillStyle = '#c4b5fd';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('λ 253.7 nm • Ar PURGE READY', 44, 148);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_mercury_analyzer`.
 * Clean orderly CVAFS workflow: front-left autosampler rack -> GLS & moisture dryer ->
 * glowing gold amalgamation trap -> quartz optical fluorescence cell with UV lamp & PMT.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_mercury_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeBodyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.4, metalness: 0.14 });
  const makeNavyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.46, metalness: 0.3 });
  const makeSlateMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.36 });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.9 });
  const makeGoldMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.24, metalness: 0.88 });
  const makeTealMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.32, metalness: 0.24 });

  const footH = 0.045;
  const baseH = 0.26;
  const W = 2.10;
  const D = 1.06;
  const deckY = footH + baseH; // 0.305

  // 1. MAIN CHASSIS & CONTROLLER (FIXED)
  const baseGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.064, 0.072, footH, 12);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  [
    [-0.90, -0.38],
    [0.90, -0.38],
    [-0.90, 0.38],
    [0.90, 0.38],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, footMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  const mainBase = new THREE.Mesh(new THREE.BoxGeometry(W, baseH, D), makeBodyMat());
  mainBase.position.set(0, footH + baseH / 2, 0);
  const rearPanel = new THREE.Mesh(new THREE.BoxGeometry(W, 0.54, 0.26), makeNavyMat());
  rearPanel.position.set(0, deckY + 0.27, -D / 2 + 0.13);

  const frontFascia = new THREE.Mesh(new THREE.BoxGeometry(W - 0.14, baseH - 0.08, 0.032), makeNavyMat());
  frontFascia.position.set(0, footH + baseH / 2, D / 2 + 0.01);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.18),
    new THREE.MeshBasicMaterial({ map: createHgDisplayTexture() })
  );
  screen.position.set(0.58, footH + baseH / 2, D / 2 + 0.029);

  // Subtle side trims
  const trimGeo = new THREE.BoxGeometry(0.022, baseH - 0.06, D - 0.10);
  const trimL = new THREE.Mesh(trimGeo, makeTealMat());
  trimL.position.set(-W / 2 - 0.008, footH + baseH / 2, 0);
  const trimR = new THREE.Mesh(trimGeo, makeTealMat());
  trimR.position.set(W / 2 + 0.008, footH + baseH / 2, 0);

  baseGroup.add(mainBase, rearPanel, frontFascia, screen, trimL, trimR);
  registerInstrumentPart(root, baseGroup, partsMeta.hg_chassis_controller, handles);

  // 2. AUTOSAMPLER RACK & PERISTALTIC PUMP (-X, +Z)
  const asGroup = new THREE.Group();
  const rackX = -0.66;
  const rackZ = 0.14;
  const rackTray = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.06, 0.56), makeNavyMat());
  rackTray.position.set(rackX, deckY + 0.03, rackZ);
  asGroup.add(rackTray);

  // 12 borosilicate digestion tubes (3 cols × 4 rows)
  const tubeGeo = new THREE.CylinderGeometry(0.028, 0.026, 0.24, 10);
  const capGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.028, 10);
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.68,
    roughness: 0.1,
    depthWrite: false,
  });
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const tx = rackX - 0.13 + c * 0.13;
      const tz = rackZ - 0.165 + r * 0.11;
      const t = new THREE.Mesh(tubeGeo, glassMat);
      t.position.set(tx, deckY + 0.18, tz);
      const cap = new THREE.Mesh(capGeo, (r + c) % 2 === 0 ? makeTealMat() : makeSlateMat());
      cap.position.set(tx, deckY + 0.305, tz);
      asGroup.add(t, cap);
    }
  }

  // Rising gantry probe arm & peristaltic pump wheel
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.50, 12), makeSteelMat());
  post.position.set(rackX - 0.22, deckY + 0.28, rackZ - 0.22);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.034, 0.04), makeSteelMat());
  arm.position.set(rackX - 0.08, deckY + 0.52, rackZ - 0.10);
  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.006, 0.24, 8), makeTealMat());
  probe.position.set(rackX + 0.02, deckY + 0.40, rackZ - 0.10);

  const pumpBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.18), makeSlateMat());
  pumpBox.position.set(rackX + 0.34, deckY + 0.11, rackZ + 0.14);
  const rollerWheel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.05, 16),
    makeSteelMat()
  );
  rollerWheel.rotation.x = Math.PI / 2;
  rollerWheel.position.set(rackX + 0.34, deckY + 0.12, rackZ + 0.24);

  asGroup.add(post, arm, probe, pumpBox, rollerWheel);
  registerInstrumentPart(root, asGroup, partsMeta.hg_autosampler_pump, handles);

  // 3. GAS-LIQUID SEPARATOR (GLS) & MOISTURE TRAP (+Z, +Y)
  const glsGroup = new THREE.Group();
  const gx = -0.14;
  const gz = 0.04;

  // Clear vertical borosilicate GLS cylinder + liquid meniscus tint
  const glsCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.088, 0.072, 0.42, 18),
    new THREE.MeshStandardMaterial({
      color: 0xf0f9ff,
      transparent: true,
      opacity: 0.52,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  glsCyl.position.set(gx, deckY + 0.24, gz);
  const liquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.076, 0.066, 0.16, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, roughness: 0.12 })
  );
  liquid.position.set(gx, deckY + 0.12, gz);
  const glsCap = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.092, 0.048, 18), makeTealMat());
  glsCap.position.set(gx, deckY + 0.46, gz);

  // Parallel Nafion moisture dryer cartridge
  const dryer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.042, 0.36, 14),
    makeBodyMat()
  );
  dryer.position.set(gx + 0.16, deckY + 0.24, gz);

  // Translucent vapor transfer tubing linking GLS top -> dryer -> gold trap
  const bridgeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(gx, deckY + 0.48, gz),
    new THREE.Vector3(gx + 0.08, deckY + 0.56, gz),
    new THREE.Vector3(gx + 0.16, deckY + 0.44, gz),
  ]);
  const bridgeTube = new THREE.Mesh(
    new THREE.TubeGeometry(bridgeCurve, 10, 0.011, 6, false),
    makeTealMat()
  );

  glsGroup.add(glsCyl, liquid, glsCap, dryer, bridgeTube);
  registerInstrumentPart(root, glsGroup, partsMeta.hg_gls_trap, handles);

  // 4. GOLD AMALGAMATION TRAP & HEATING COIL (+Y)
  const trapGroup = new THREE.Group();
  const tx = 0.24;
  const tz = -0.02;

  const trapMount = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.24), makeSlateMat());
  trapMount.position.set(tx, deckY + 0.20, tz);

  // Quartz sand-packed gold amalgamation tube
  const quartzTrap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.044, 0.30, 14),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.72, roughness: 0.1 })
  );
  quartzTrap.position.set(tx, deckY + 0.40, tz);
  const goldSand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.16, 12),
    makeGoldMat()
  );
  goldSand.position.set(tx, deckY + 0.40, tz);

  // Glowing amber thermal desorption heater coil (subtle emissive, NO Bloom)
  const coilMat = new THREE.MeshStandardMaterial({
    color: 0xfb923c,
    emissive: 0xea580c,
    emissiveIntensity: 0.75,
    roughness: 0.25,
  });
  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.01, 8, 20), coilMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(tx, deckY + 0.33 + i * 0.046, tz);
    trapGroup.add(ring);
  }

  trapGroup.add(trapMount, quartzTrap, goldSand);
  registerInstrumentPart(root, trapGroup, partsMeta.hg_gold_trap, handles);

  // 5. OPTICAL FLUORESCENCE CELL, UV LAMP & PMT (+X, +Y)
  const optGroup = new THREE.Group();
  const ox = 0.68;
  const oz = -0.02;

  const optBench = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.42, 0.48), makeNavyMat());
  optBench.position.set(ox, deckY + 0.21, oz);

  // Quartz fluorescence cell cutaway at center top of optical block
  const qCell = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.14, 0.14),
    new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.56,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  qCell.position.set(ox, deckY + 0.48, oz);

  // Low-pressure Hg 253.7 nm UV excitation lamp glowing soft violet-cyan (NO Bloom)
  const uvLamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.036, 0.18, 14),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.9,
      roughness: 0.18,
    })
  );
  uvLamp.rotation.z = Math.PI / 2;
  uvLamp.position.set(ox - 0.18, deckY + 0.48, oz);

  // Orthogonal PMT detector cylinder behind right side
  const pmtCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.072, 0.22, 16),
    makeSteelMat()
  );
  pmtCyl.rotation.z = Math.PI / 2;
  pmtCyl.position.set(ox + 0.20, deckY + 0.48, oz);
  const pmtCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.076, 0.076, 0.032, 16),
    makeTealMat()
  );
  pmtCollar.rotation.z = Math.PI / 2;
  pmtCollar.position.set(ox + 0.10, deckY + 0.48, oz);

  optGroup.add(optBench, qCell, uvLamp, pmtCyl, pmtCollar);
  registerInstrumentPart(root, optGroup, partsMeta.hg_optical_cell_pmt, handles);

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
