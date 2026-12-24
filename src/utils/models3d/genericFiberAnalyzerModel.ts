import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  fib_main_frame: {
    id: 'fib_main_frame',
    nameAr: 'الهيكل العمودي الرئيسي ولوحة التحكم',
    nameEn: 'Main Vertical Frame & Boil Timer Console',
    roleAr:
      'يدعم ست قنوات هضم وترشيح متوازية ضمن برج كيميائي مقاوم للأحماض والقلويات الساخنة مع مؤقت غليان رقمي وتحكم حراري جانبي.',
    roleEn:
      'Acid/alkali-resistant 6-position vertical chemistry tower housing the digital boiling timer, power controls, and splash protection.',
    specsAr: 'Weende / Van Soest • AOAC 978.10 • 6 مواقع متوازية',
    specsEn: 'Weende / Van Soest • AOAC 978.10 • 6 Parallel Channels',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  fib_reagent_rack: {
    id: 'fib_reagent_rack',
    nameAr: 'رف زجاجات الكواشف الحمضية والقلوية العلوي',
    nameEn: 'Top Reagent Bottles & Distribution Rail',
    roleAr:
      'يوزّع حمض الكبريتيك المخفف (1.25% H₂SO₄) وهيدروكسيد الصوديوم (1.25% NaOH) والماء الساخن بالجاذبية أو الضغط نحو أعمدة الهضم الستة.',
    roleEn:
      'Feeds preheated dilute acid (H₂SO₄), alkali (NaOH), and wash water from overhead reagent bottles evenly to all six columns.',
    specsAr: 'زجاجتا حمض/قلوي • أنابيب توزيع PTFE • صمامات تعبئة',
    specsEn: 'Acid & Alkali Bottles • PTFE Feed Rail • Dosing Valves',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.44, -0.02],
  },
  fib_boiling_columns: {
    id: 'fib_boiling_columns',
    nameAr: 'أعمدة الغليان الزجاجية الستة وسخاناتها السيراميكية',
    nameEn: '6 Glass Boiling Columns & Heaters',
    roleAr:
      'تتم فيها مراحل الغليان الحمضي ثم القلوي لهضم البروتينات والسكريات والدهون وبقاء مكونات الألياف غير الذائبة فقط.',
    roleEn:
      'Borosilicate digestion jackets wrapped around ceramic heaters drive uniform acid and alkali hydrolysis across six simultaneous samples.',
    specsAr: '6 أعمدة بوروسيليكات • سخانات سيراميك سريعة • غليان منتظم',
    specsEn: '6 Glass Columns • Ceramic Infrared Heaters • Reflux Control',
    accentHex: '#38BDF8',
    explodeOffset: [-0.36, 0.22, 0.14],
  },
  fib_crucibles_rack: {
    id: 'fib_crucibles_rack',
    nameAr: 'البواتق الزجاجية المسامية الست وحلقات الإحكام',
    nameEn: '6 Sintered Glass Crucibles & Seals',
    roleAr:
      'تحتجز الألياف الخام أو المتعادلة (ADF/NDF) على أقراصها الزجاجية المسامية مع إمكانية نقلها مباشرة للغسيل والتجفيف والترميد.',
    roleEn:
      'Six fritted sintered-glass crucibles retain insoluble fiber fractions for direct vacuum washing, oven drying, and furnace ashing.',
    specsAr: '6 بواتق مسامية P2 • حلقات إحكام Viton • تحمل حراري',
    specsEn: '6 × P2 Fritted Crucibles • Viton Seals • Ashing Ready',
    accentHex: '#E2E8F0',
    explodeOffset: [0, 0.06, 0.36],
  },
  fib_safety_shield: {
    id: 'fib_safety_shield',
    nameAr: 'درع الحماية الأمامي الشفاف',
    nameEn: 'Front Transparent Safety Shield',
    roleAr:
      'يفصل المشغّل عن الكواشف الكيميائية المغلية والضغط الداخلي مع بقاء مستوى الغليان والرغوة مرئياً بوضوح عبر الواجهة.',
    roleEn:
      'Full-width clear splash barrier shields operators from boiling acid/alkali reagents while keeping all six columns fully visible.',
    specsAr: 'درع بولي كربونات سميك • إزالة سريعة للتنظيف',
    specsEn: 'Polycarbonate Splash Guard • Quick-Lift Access',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.08, 0.68],
  },
  fib_vacuum_manifold: {
    id: 'fib_vacuum_manifold',
    nameAr: 'مشعب التفريغ وصمامات التصريف السفلية',
    nameEn: 'Vacuum & Drainage Suction Manifold',
    roleAr:
      'يسحب المحاليل المستهلكة ومياه الشطف عبر البواتق المسامية بسرعة وتجانس مع إمكانية النفخ العكسي لإزالة انسداد الألياف.',
    roleEn:
      'Draws spent hydrolysis solutions and wash water smoothly through the sintered crucibles with reverse-air blowback to clear fibers.',
    specsAr: '6 صمامات مستقلة • سحب تفريغ متوازن • نفخ عكسي',
    specsEn: '6 Independent Valves • Balanced Suction • Air Blowback',
    accentHex: '#14B8A6',
    explodeOffset: [0.34, 0.04, 0.42],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.65, 0.96, 3.1],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createFiberScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 256, 240);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 4;
    ctx.strokeRect(5, 5, 246, 230);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(12, 12, 232, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('FIBER • AOAC 978.10', 22, 35);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('100 °C', 22, 108);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('30:00', 22, 162);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 15px ui-monospace, monospace';
    ctx.fillText('ACID BOIL • 6-POS', 22, 210);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_fiber_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.36, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.22 });
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72, metalness: 0.04 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const colXs = [-0.58, -0.39, -0.20, -0.01, 0.18, 0.37];
  const footH = 0.04;

  // 1. MAIN VERTICAL FRAME & BOIL TIMER CONSOLE (FIXED)
  const frame = new THREE.Group();
  [
    [-0.68, -0.22],
    [0.68, -0.22],
    [-0.68, 0.22],
    [0.68, 0.22],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.054, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    frame.add(f);
  });

  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.12, 0.56), navyMat);
  basePlinth.position.set(0.02, footH + 0.06, 0);
  const backTower = new THREE.Mesh(new THREE.BoxGeometry(1.20, 1.04, 0.14), bodyMat);
  backTower.position.set(-0.10, footH + 0.64, -0.20);
  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.04, 0.32), slateMat);
  leftPillar.position.set(-0.70, footH + 0.64, -0.10);

  // Right-side boil timer console
  const ctrlBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.04, 0.44), navyMat);
  ctrlBox.position.set(0.64, footH + 0.64, -0.04);
  const ctrlTrim = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.036, 0.46), tealMat);
  ctrlTrim.position.set(0.64, footH + 1.16, -0.04);
  const scr = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.22),
    new THREE.MeshBasicMaterial({ map: createFiberScreenTexture() })
  );
  scr.position.set(0.64, footH + 0.80, 0.183);

  frame.add(basePlinth, backTower, leftPillar, ctrlBox, ctrlTrim, scr);
  registerInstrumentPart(root, frame, partsMeta.fib_main_frame, handles);

  // 2. TOP REAGENT BOTTLES & DISTRIBUTION RAIL (+Y)
  const reagentGroup = new THREE.Group();
  const topShelf = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.05, 0.38), slateMat);
  topShelf.position.set(-0.10, footH + 1.16, -0.08);
  // Acid bottle (amber) & Alkali bottle (blue/teal)
  const acidBottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.26, 16),
    new THREE.MeshStandardMaterial({ color: 0xb45309, transparent: true, opacity: 0.72, roughness: 0.18 })
  );
  acidBottle.position.set(-0.34, footH + 1.32, -0.10);
  const acidCap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.048, 12), amberMat);
  acidCap.position.set(-0.34, footH + 1.46, -0.10);

  const alkBottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.26, 16),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.56, roughness: 0.16 })
  );
  alkBottle.position.set(0.14, footH + 1.32, -0.10);
  const alkCap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.048, 12), tealMat);
  alkCap.position.set(0.14, footH + 1.46, -0.10);

  const distRail = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.12, 10), steelMat);
  distRail.rotation.z = Math.PI / 2;
  distRail.position.set(-0.10, footH + 1.11, 0.06);
  reagentGroup.add(topShelf, acidBottle, acidCap, alkBottle, alkCap, distRail);
  registerInstrumentPart(root, reagentGroup, partsMeta.fib_reagent_rack, handles);

  // 3. 6 GLASS BOILING COLUMNS & CERAMIC HEATERS (-X, +Y)
  const colGroup = new THREE.Group();
  const tubeGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.42, 14, 1, true);
  const ringGeo = new THREE.CylinderGeometry(0.062, 0.062, 0.075, 14);
  colXs.forEach((cx) => {
    const col = new THREE.Mesh(tubeGeo, glassMat);
    col.position.set(cx, footH + 0.84, 0.06);
    const heater = new THREE.Mesh(ringGeo, amberMat);
    heater.position.set(cx, footH + 0.72, 0.06);
    colGroup.add(col, heater);
  });
  registerInstrumentPart(root, colGroup, partsMeta.fib_boiling_columns, handles);

  // 4. 6 SINTERED GLASS CRUCIBLES & SEALS (+Z mid distance)
  const crucGroup = new THREE.Group();
  const rackBar = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.04, 0.16), slateMat);
  rackBar.position.set(-0.10, footH + 0.54, 0.06);
  const cupGeo = new THREE.CylinderGeometry(0.05, 0.036, 0.12, 14);
  const sealGeo = new THREE.TorusGeometry(0.048, 0.009, 6, 16);
  colXs.forEach((cx) => {
    const cup = new THREE.Mesh(cupGeo, ceramicMat);
    cup.position.set(cx, footH + 0.56, 0.06);
    const seal = new THREE.Mesh(sealGeo, navyMat);
    seal.rotation.x = Math.PI / 2;
    seal.position.set(cx, footH + 0.62, 0.06);
    crucGroup.add(cup, seal);
  });
  crucGroup.add(rackBar);
  registerInstrumentPart(root, crucGroup, partsMeta.fib_crucibles_rack, handles);

  // 5. FRONT TRANSPARENT SAFETY SHIELD (+Z far distance — zero overlap with crucibles!)
  const shieldGroup = new THREE.Group();
  const pane = new THREE.Mesh(
    new THREE.BoxGeometry(1.22, 0.74, 0.024),
    new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  pane.position.set(-0.10, footH + 0.68, 0.24);
  const topLip = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.03, 0.034), tealMat);
  topLip.position.set(-0.10, footH + 1.05, 0.24);
  const botLip = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.03, 0.034), navyMat);
  botLip.position.set(-0.10, footH + 0.31, 0.24);
  shieldGroup.add(pane, topLip, botLip);
  registerInstrumentPart(root, shieldGroup, partsMeta.fib_safety_shield, handles);

  // 6. VACUUM & DRAINAGE SUCTION MANIFOLD (+X, +Z)
  const vacGroup = new THREE.Group();
  const manifold = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.09, 0.16), slateMat);
  manifold.position.set(-0.10, footH + 0.28, 0.06);
  const knobGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.04, 12);
  colXs.forEach((cx) => {
    const knob = new THREE.Mesh(knobGeo, tealMat);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(cx, footH + 0.28, 0.16);
    vacGroup.add(knob);
  });
  const drainPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.18, 10), steelMat);
  drainPipe.rotation.z = Math.PI / 2;
  drainPipe.position.set(0.50, footH + 0.28, 0.06);
  vacGroup.add(manifold, drainPipe);
  registerInstrumentPart(root, vacGroup, partsMeta.fib_vacuum_manifold, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
