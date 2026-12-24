import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import {
  addLevelingFeet,
  addSpiritBubbleLevel,
  createBalanceMaterials,
  createBalanceScreenTexture,
  createWeighCellGroup,
} from './BalanceBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  prec_flat_chassis: {
    id: 'prec_flat_chassis',
    nameAr: 'الهيكل المعدني المسطح وأرجل التسوية',
    nameEn: 'Flat Metal Housing & Leveling Feet',
    roleAr:
      'تصميم منخفض الارتفاع وشديد التحمل للأوزان الكبيرة والمحاليل المنظمة، مع أرجل تسوية متينة وحماية ضد انسكاب السوائل.',
    roleEn:
      'Low-profile heavy-duty die-cast housing designed for high-capacity reagents and buffers, featuring spill resistance and sturdy leveling feet.',
    specsAr: 'تصميم مفتوح بدون درع طويل • مقاومة انسكاب • أرجل معدنية',
    specsEn: 'Open Top-Loading • Spill Resistant • Heavy-Duty Feet',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  prec_load_cell: {
    id: 'prec_load_cell',
    nameAr: 'حساس الوزن عالي التحمل',
    nameEn: 'High-Capacity Load Cell',
    roleAr:
      'يتحمّل أحمالاً حتى 6,200 جم بدقة 1 mg / 10 mg مع حماية مدمجة ضد التحميل الزائد أثناء تحضير المحاليل والعبوات الثقيلة.',
    roleEn:
      'Overload-protected precision weigh sensor rated up to 6,200 g with crisp 1 mg / 10 mg repeatability for heavy flasks and buffers.',
    specsAr: 'سعة حتى 6,200 g • حماية ضد الحمل الزائد • استقرار سريع',
    specsEn: 'Up to 6,200 g Capacity • Overload Stop • Fast Settling',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.34, -0.06],
  },
  prec_square_pan: {
    id: 'prec_square_pan',
    nameAr: 'كفة الوزن العريضة المربعة وحاملها',
    nameEn: 'Large Square Pan & Sub-Pan',
    roleAr:
      'سطح وزن واسع مربع الشكل من الفولاذ المقاوم للصدأ يناسب الدوارق الكبيرة والأوعية العريضة مع حامل سفلي متين.',
    roleEn:
      'Wide square stainless steel top-loading pan engineered to accommodate large volumetric flasks, beakers, and bulk containers.',
    specsAr: 'كفة مربعة 180×180 mm • فولاذ مقاوم للصدأ • سهل التنظيف',
    specsEn: '180×180 mm Square Pan • Stainless Steel • Easy Clean',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.54, 0.04],
  },
  prec_guard_ring: {
    id: 'prec_guard_ring',
    nameAr: 'إطار الحماية الجانبي المنخفض',
    nameEn: 'Low Side Draft Guard Frame',
    roleAr:
      'إطار محيطي منخفض يحيط بحواف الكفة المربعة لحمايتها من الصدمات الجانبية وتيارات الهواء الخفيفة دون تقييد الوصول المفتوح من الأعلى.',
    roleEn:
      'Low perimeter bumper/breeze frame around the square pan reducing lateral gusts and accidental edge impacts while preserving open access.',
    specsAr: 'حماية جانبية منخفضة • وصول مفتوح 360° • قابل للفك للغسيل',
    specsEn: 'Low Perimeter Guard • Open 360° Access • Washable',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.36, 0.32],
  },
  prec_front_display: {
    id: 'prec_front_display',
    nameAr: 'الشاشة الأمامية وفقاعة التسوية',
    nameEn: 'Front Display & Bubble Level',
    roleAr:
      'شاشة أمامية واضحة ومضيئة تعرض الأوزان الكبيرة بالجرام مع فقاعة تسوية ومفاتيح سريعة للعدّ والتصفير والنسب المئوية.',
    roleEn:
      'High-contrast backlit front readout with integrated bubble level and dedicated Tare, Zero, and percentage weighing controls.',
    specsAr: 'قراءة 2450.00 g • فقاعة تسوية مدمجة • إضاءة خلفية',
    specsEn: '2450.00 g Readout • Bubble Level • Backlit LCD',
    accentHex: '#14B8A6',
    explodeOffset: [0, 0.08, 0.66],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.98, 1.18, 2.75],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

/**
 * Standalone lazy-loaded procedural 3D model for `generic_precision_top_loading_balance`.
 * Low-profile, open-top wide square stainless pan (no tall glass shield).
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_precision_top_loading_balance_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createBalanceMaterials();

  const footH = 0.05;
  const bodyH = 0.24;
  const W = 1.24;
  const D = 1.32;
  const deckY = footH + bodyH;

  // 1. LOW FLAT METAL HOUSING (FIXED)
  const chassisGroup = new THREE.Group();
  addLevelingFeet(
    chassisGroup,
    [
      [-0.50, -0.52],
      [0.50, -0.52],
      [-0.50, 0.52],
      [0.50, 0.52],
    ],
    footH,
    0.062,
    mats.rubber,
    mats.steel
  );
  const baseBody = new THREE.Mesh(new THREE.BoxGeometry(W, bodyH, D - 0.16), mats.body);
  baseBody.position.set(0, footH + bodyH / 2, -0.06);
  const topBezel = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, 0.036, D - 0.22), mats.navy);
  topBezel.position.set(0, deckY + 0.01, -0.06);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.024, bodyH - 0.08, D - 0.24), mats.teal);
  sideL.position.set(-W / 2 - 0.008, footH + bodyH / 2, -0.06);
  const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.024, bodyH - 0.08, D - 0.24), mats.teal);
  sideR.position.set(W / 2 + 0.008, footH + bodyH / 2, -0.06);
  chassisGroup.add(baseBody, topBezel, sideL, sideR);
  registerInstrumentPart(root, chassisGroup, partsMeta.prec_flat_chassis, handles);

  // 2. HIGH-CAPACITY LOAD CELL (+Y)
  const cellGroup = createWeighCellGroup(mats, 1.08, false);
  cellGroup.position.set(0, footH + 0.16, -0.06);
  registerInstrumentPart(root, cellGroup, partsMeta.prec_load_cell, handles);

  // 3. WIDE SQUARE STAINLESS PAN & SUB-PAN (+Y)
  const panGroup = new THREE.Group();
  const subPan = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.045, 0.72), mats.slate);
  subPan.position.set(0, deckY + 0.048, -0.06);
  const squarePan = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.036, 0.88), mats.steel);
  squarePan.position.set(0, deckY + 0.09, -0.06);
  panGroup.add(subPan, squarePan);
  registerInstrumentPart(root, panGroup, partsMeta.prec_square_pan, handles);

  // 4. LOW SIDE DRAFT GUARD FRAME (+Y, +Z)
  const guardGroup = new THREE.Group();
  const gH = 0.095;
  const gY = deckY + 0.075;
  const backRim = new THREE.Mesh(new THREE.BoxGeometry(1.06, gH, 0.036), mats.navy);
  backRim.position.set(0, gY, -0.54);
  const leftRim = new THREE.Mesh(new THREE.BoxGeometry(0.036, gH, 0.94), mats.navy);
  leftRim.position.set(-0.52, gY, -0.06);
  const rightRim = new THREE.Mesh(new THREE.BoxGeometry(0.036, gH, 0.94), mats.navy);
  rightRim.position.set(0.52, gY, -0.06);
  guardGroup.add(backRim, leftRim, rightRim);
  registerInstrumentPart(root, guardGroup, partsMeta.prec_guard_ring, handles);

  // 5. FRONT DISPLAY & BUBBLE LEVEL (+Z)
  const dispGroup = new THREE.Group();
  const dispPivot = new THREE.Group();
  dispPivot.position.set(0, footH + 0.13, D / 2 - 0.04);
  dispPivot.rotation.x = -0.36;
  const dispBody = new THREE.Mesh(new THREE.BoxGeometry(W - 0.10, 0.22, 0.22), mats.navy);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.84, 0.16),
    new THREE.MeshBasicMaterial({
      map: createBalanceScreenTexture({
        title: 'PRECISION TOP-LOADING • 10 mg',
        reading: '2450.00 g',
        subtitle: 'MAX 6200 g • TARE READY',
        accentHex: '#0284c7',
      }),
    })
  );
  screen.position.set(0, 0.01, 0.113);
  dispPivot.add(dispBody, screen);
  dispGroup.add(dispPivot);
  addSpiritBubbleLevel(dispGroup, -0.44, deckY + 0.03, 0.42, mats.steel);
  registerInstrumentPart(root, dispGroup, partsMeta.prec_front_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
