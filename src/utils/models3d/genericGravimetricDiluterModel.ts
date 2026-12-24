import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  gd_chassis_feet: {
    id: 'gd_chassis_feet',
    nameAr: 'الهيكل الأساسي وأرجل التسوية',
    nameEn: 'Main Chassis & Leveling Feet',
    roleAr:
      'يوفر قاعدة مكتبية متينة معزولة عن الاهتزازات تجمع الميزان الدقيق في الأسفل مع العمود الحامل لذراع التوزيع الآلية والمضخات الجانبية.',
    roleEn:
      'Provides a rigid anti-vibration benchtop frame uniting the integrated precision balance base with the overhead dosing gantry and side pump bay.',
    specsAr: 'هيكل فولاذي مقاوم للانسكاب • أرجل تسوية • عزل اهتزازات',
    specsEn: 'Spill-Resistant Frame • Leveling Feet • Anti-Vibration Base',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  gd_weigh_pan_cell: {
    id: 'gd_weigh_pan_cell',
    nameAr: 'كفة الوزن المدمجة وخلية الوزن',
    nameEn: 'Integrated Weighing Pan & Load Cell',
    roleAr:
      'تقيس الكتلة الحية للعينة أثناء إضافة المذيب أو المخفف وتوقف المضخة تلقائياً عند الوصول للكتلة المستهدفة بدقة عالية جداً.',
    roleEn:
      'Continuously tracks real-time sample and diluent mass during dispensing, cutting off pump flow instantaneously when the target weight is reached.',
    specsAr: 'كفة فولاذ مقاوم للصدأ • حساس EMFR • إغلاق آلي حسب الكتلة',
    specsEn: 'Stainless Pan • EMFR Load Cell • Gravimetric Cutoff',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.08, 0.56],
  },
  gd_dosing_arm: {
    id: 'gd_dosing_arm',
    nameAr: 'ذراع التوزيع الحاملة والفوهات',
    nameEn: 'Overhead Dosing Arm & Multi-Nozzle Head',
    roleAr:
      'ذراع آلية مرتفعة فوق الكفة تحمل فوهات توزيع متعددة من الفولاذ غير القابل للصدأ لإضافة المذيب بدقة مباشرةً داخل الكيس أو العبوة دون تلامس.',
    roleEn:
      'Motorized overhead positioning arm carrying precision stainless steel dispensing nozzles centered above the container for drip-free, non-contact dosing.',
    specsAr: 'ذراع آلية متعددة الفوهات • منع تقطير • ارتفاع قابل للضبط',
    specsEn: 'Multi-Nozzle Head • Anti-Drip Tips • Motorized Height',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.58, 0.04],
  },
  gd_peristaltic_tubing: {
    id: 'gd_peristaltic_tubing',
    nameAr: 'رؤوس المضخات التمعجية ومسارات الأنابيب',
    nameEn: 'Peristaltic Pump Heads & Silicone Tubing',
    roleAr:
      'تضخ المخففات عبر أنابيب سيليكون شفافة ومعقمة دون أن يلامس السائل أجزاء المضخة، ما يمنع التلوث المتبادل ويسهّل الاستبدال.',
    roleEn:
      'Drives sterile diluent cleanly through transparent silicone tubing without liquid-to-pump contact, preventing cross-contamination and speeding changeovers.',
    specsAr: 'مضختان تمعجيتان • أنابيب سيليكون معقمة • تحكم سرعة دقيق',
    specsEn: 'Dual Peristaltic Pumps • Silicone Tubing • Fine Speed Ramp',
    accentHex: '#F59E0B',
    explodeOffset: [-0.60, 0.36, 0.08],
  },
  gd_diluent_rack: {
    id: 'gd_diluent_rack',
    nameAr: 'حامل أكياس وعبوات المذيب الخلفية',
    nameEn: 'Diluent Bottle Rack & Bag Holder',
    roleAr:
      'ينظم قوارير المحاليل المنظمة وأكياس المخففات المعقمة في مستوى مرتفع لضمان تغذية مستمرة وثابتة نحو المضخات التمعجية.',
    roleEn:
      'Elevates sterile diluent bags and reagent bottles neatly behind the unit for consistent, bubble-free gravity priming into the peristaltic lines.',
    specsAr: 'حامل عبوات وأكياس • تغذية مزدوجة • تنظيم أنابيب نظيف',
    specsEn: 'Bottle & Bag Rack • Dual Feed Lines • Clean Routing',
    accentHex: '#14B8A6',
    explodeOffset: [0.62, 0.42, 0.02],
  },
  gd_touch_terminal: {
    id: 'gd_touch_terminal',
    nameAr: 'شاشة التحكم الأمامية المائلة',
    nameEn: 'Tilted Touchscreen Terminal',
    roleAr:
      'تعرض الكتلة المستهدفة ونسبة التخفيف المطلوبة (مثل 1:10) وحالة الضخ المباشرة مع إمكانية حفظ طرق التحضير المتكررة.',
    roleEn:
      'Displays target mass, live dilution factor (e.g., 1:10), and real-time dosing progress with programmable QC/microbiology methods.',
    specsAr: 'شاشة لمس مائلة • نسبة تخفيف 1:10 • حفظ البروتوكولات',
    specsEn: 'Tilted Touchscreen • 1:10 Dilution UI • Method Presets',
    accentHex: '#0EA5E9',
    explodeOffset: [0, -0.04, 0.68],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.96, 1.02, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createDiluterScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = 'rgba(14, 165, 233, 0.52)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(20, 22, 10, 132);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('GRAVIMETRIC DILUTER • 1:10', 44, 48);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('90.00 / 100 g', 44, 104);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(44, 126, 420, 18);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(44, 126, 378, 18);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_gravimetric_diluter`.
 * Precision balance base + overhead multi-nozzle dosing arm + dual peristaltic pumps + diluent bottle/bag rack.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_gravimetric_diluter_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.4, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.46, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.28 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.48,
    roughness: 0.1,
    depthWrite: false,
  });

  const footH = 0.05;
  const deckY = footH + 0.22;

  // 1. MAIN CHASSIS & LEVELING FEET (FIXED)
  const baseGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.062, 0.07, footH, 12);
  [
    [-0.78, -0.44],
    [0.78, -0.44],
    [-0.78, 0.44],
    [0.78, 0.44],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.22, 1.12), bodyMat);
  plinth.position.set(0, footH + 0.11, -0.02);
  const rearSpine = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.96, 0.32), navyMat);
  rearSpine.position.set(0, deckY + 0.48, -0.38);
  const sideTrimL = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.16, 1.02), tealMat);
  sideTrimL.position.set(-0.90, footH + 0.11, -0.02);
  const sideTrimR = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.16, 1.02), tealMat);
  sideTrimR.position.set(0.90, footH + 0.11, -0.02);
  baseGroup.add(plinth, rearSpine, sideTrimL, sideTrimR);
  registerInstrumentPart(root, baseGroup, partsMeta.gd_chassis_feet, handles);

  // 2. INTEGRATED WEIGHING PAN & LOAD CELL (+Z)
  const panGroup = new THREE.Group();
  const loadCell = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.14, 0.34), slateMat);
  loadCell.position.set(0, footH + 0.16, 0.08);
  const pan = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.036, 0.56), steelMat);
  pan.position.set(0, deckY + 0.048, 0.10);
  const panGuard = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.028, 0.62), navyMat);
  panGuard.position.set(0, deckY + 0.018, 0.10);
  panGroup.add(loadCell, pan, panGuard);
  registerInstrumentPart(root, panGroup, partsMeta.gd_weigh_pan_cell, handles);

  // 3. OVERHEAD DOSING ARM & MULTI-NOZZLE HEAD (+Y)
  const armGroup = new THREE.Group();
  const armBoom = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.66), bodyMat);
  armBoom.position.set(0, deckY + 0.88, -0.08);
  const nozzleBlock = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.22), navyMat);
  nozzleBlock.position.set(0, deckY + 0.78, 0.14);
  for (let i = -1; i <= 1; i++) {
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.008, 0.16, 10), steelMat);
    tip.position.set(i * 0.068, deckY + 0.66, 0.14);
    armGroup.add(tip);
  }
  armGroup.add(armBoom, nozzleBlock);
  registerInstrumentPart(root, armGroup, partsMeta.gd_dosing_arm, handles);

  // 4. PERISTALTIC PUMP HEADS & SILICONE TUBING (-X, +Y)
  const pumpGroup = new THREE.Group();
  const pumpBay = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.56), navyMat);
  pumpBay.position.set(-0.66, deckY + 0.24, -0.14);
  pumpGroup.add(pumpBay);
  [0.14, -0.14].forEach((zOff) => {
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.08, 16), steelMat);
    head.rotation.z = Math.PI / 2;
    head.position.set(-0.87, deckY + 0.28, -0.14 + zOff);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.095, 12), amberMat);
    ring.rotation.z = Math.PI / 2;
    ring.position.set(-0.87, deckY + 0.28, -0.14 + zOff);
    pumpGroup.add(head, ring);
  });
  const tubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.82, deckY + 0.42, -0.02),
    new THREE.Vector3(-0.56, deckY + 0.78, -0.04),
    new THREE.Vector3(-0.14, deckY + 0.80, 0.12),
  ]);
  pumpGroup.add(new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 14, 0.014, 8, false), glassMat));
  registerInstrumentPart(root, pumpGroup, partsMeta.gd_peristaltic_tubing, handles);

  // 5. DILUENT BOTTLE RACK & BAG HOLDER (+X, +Y)
  const rackGroup = new THREE.Group();
  const rackPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.62), slateMat);
  rackPlate.position.set(0.66, deckY + 0.022, -0.14);
  rackGroup.add(rackPlate);
  [-0.15, 0.15].forEach((zOff, i) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.34, 16), glassMat);
    b.position.set(0.66, deckY + 0.22, -0.14 + zOff);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.046, 0.05, 12), i === 0 ? tealMat : amberMat);
    cap.position.set(0.66, deckY + 0.415, -0.14 + zOff);
    rackGroup.add(b, cap);
  });
  const bagPost = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.76, 10), steelMat);
  bagPost.position.set(0.80, deckY + 0.38, -0.38);
  const bagPouch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.06), glassMat);
  bagPouch.position.set(0.68, deckY + 0.64, -0.36);
  rackGroup.add(bagPost, bagPouch);
  registerInstrumentPart(root, rackGroup, partsMeta.gd_diluent_rack, handles);

  // 6. TILTED TOUCHSCREEN TERMINAL (+Z, gentle -Y)
  const termGroup = new THREE.Group();
  const termPivot = new THREE.Group();
  termPivot.position.set(0, footH + 0.14, 0.56);
  termPivot.rotation.x = -0.38;
  const termBody = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.24, 0.16), navyMat);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.80, 0.17),
    new THREE.MeshBasicMaterial({ map: createDiluterScreenTexture() })
  );
  screen.position.set(0, 0.006, 0.084);
  termPivot.add(termBody, screen);
  termGroup.add(termPivot);
  registerInstrumentPart(root, termGroup, partsMeta.gd_touch_terminal, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
