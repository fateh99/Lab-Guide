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
  bal_chassis_feet: {
    id: 'bal_chassis_feet',
    nameAr: 'قاعدة الهيكل مع أرجل التسوية',
    nameEn: 'Balance Base & Leveling Feet',
    roleAr:
      'قاعدة معدنية صلبة مصبوبة تعزل خلية الوزن عن اهتزازات المنضدة، مزودة بأرجل تسوية دقيقة لضبط أفقية الميزان قبل المعايرة.',
    roleEn:
      'Rigid die-cast base chassis isolating the weighing sensor from bench vibrations, equipped with precision adjustable leveling feet.',
    specsAr: 'هيكل معدني/أبيض • أرجل تسوية دقيقة • عزل اهتزازات',
    specsEn: 'Die-Cast Base • Adjustable Leveling Feet • Anti-Vibration',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  bal_emfr_cell: {
    id: 'bal_emfr_cell',
    nameAr: 'خلية الوزن الكهرومغناطيسية ووزن المعايرة الداخلي',
    nameEn: 'EMFR Cell & Internal Weight',
    roleAr:
      'قلب الميزان التحليلي؛ تقيس قوة الإرجاع الكهرومغناطيسي (EMFR) مع وزن معايرة داخلي آلي لضمان دقة قراءة تصل إلى 0.1 mg أو 0.01 mg.',
    roleEn:
      'Electromagnetic Force Restoration (EMFR) weigh cell paired with an automated motorized internal calibration weight for 0.1 mg / 0.01 mg accuracy.',
    specsAr: 'تقنية EMFR • معايرة داخلية آلية • دقة 0.1 / 0.01 mg',
    specsEn: 'EMFR Sensor • Internal Cal Weight • 0.1 / 0.01 mg Readability',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.36, -0.06],
  },
  bal_pan_ring: {
    id: 'bal_pan_ring',
    nameAr: 'كفة الوزن الدائرية الفولاذية وحلقة الحماية',
    nameEn: 'Weighing Pan & Draft Ring',
    roleAr:
      'كفة دائرية من الفولاذ المقاوم للصدأ تحمل العينات وتستقر فوق حلقة حماية ضد الانسكاب والتيارات الهوائية الدقيقة.',
    roleEn:
      'Precision stainless steel weighing pan mounted above a spill and draft-deflection collar to stabilize delicate mass readings.',
    specsAr: 'فولاذ مقاوم للصدأ 316 • قطر 80–90 mm • حلقة حماية سفلية',
    specsEn: '316 Stainless Pan • Ø 80–90 mm • Anti-Draft Collar',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.56, 0.04],
  },
  bal_draft_shield: {
    id: 'bal_draft_shield',
    nameAr: 'درع الهواء الزجاجي وأبوابه المنزلقة',
    nameEn: 'Glass Draft Shield Doors',
    roleAr:
      'غرفة زجاجية شفافة ثلاثية الأبواب (بابان جانبيان وباب علوي بمقابض انزلاق) تمنع تيارات الهواء من التأثير على دقة القراءة بالمليغرام.',
    roleEn:
      'Three-door transparent glass enclosure (left, right, and top sliding panels with handles) blocking subtle air currents inside the weighing chamber.',
    specsAr: '3 أبواب زجاجية منزلقة • مقابض تحكم ناعمة • رؤية كاملة',
    specsEn: '3 Sliding Glass Doors • Easy-Glide Handles • Clear Chamber',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0.68, 0.42],
  },
  bal_front_terminal: {
    id: 'bal_front_terminal',
    nameAr: 'الشاشة الرقمية ولوحة التحكم الأمامية',
    nameEn: 'Front Terminal & Display',
    roleAr:
      'شاشة أمامية مضيئة عالية التباين تعرض الكتلة بالجرام/المليغرام وحالة الاستقرار، مزودة بأزرار التصفير (Tare) وفقاعة التسوية الأفقية.',
    roleEn:
      'Backlit angled readout terminal displaying live mass, stability icon, Tare/Zero keys, and integrated front spirit bubble level.',
    specsAr: 'عرض حي 0.0001 g • فقاعة تسوية أمامية • مفاتيح Tare/Cal',
    specsEn: '0.0001 g Readout • Spirit Level • Tare & Cal Keys',
    accentHex: '#14B8A6',
    explodeOffset: [0, 0.08, 0.72],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.92, 1.04, 2.75],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

/**
 * Standalone lazy-loaded procedural 3D model for `generic_analytical_balance`.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_analytical_balance_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createBalanceMaterials();

  const footH = 0.05;
  const baseH = 0.24;
  const W = 1.06;
  const D = 1.38;
  const deckY = footH + baseH;

  // 1. BASE CHASSIS & LEVELING FEET (FIXED)
  const baseGroup = new THREE.Group();
  addLevelingFeet(
    baseGroup,
    [
      [-0.42, -0.54],
      [0.42, -0.54],
      [-0.42, 0.54],
      [0.42, 0.54],
    ],
    footH,
    0.058,
    mats.rubber,
    mats.steel
  );
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(W, baseH, D - 0.24), mats.body);
  plinth.position.set(0, footH + baseH / 2, -0.10);
  const rearTower = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, 0.96, 0.28), mats.body);
  rearTower.position.set(0, deckY + 0.48, -D / 2 + 0.14);
  const rearAccent = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, 0.06, 0.30), mats.navy);
  rearAccent.position.set(0, deckY + 0.96, -D / 2 + 0.14);
  const sideTrimL = new THREE.Mesh(new THREE.BoxGeometry(0.022, baseH - 0.06, D - 0.32), mats.teal);
  sideTrimL.position.set(-W / 2 - 0.008, footH + baseH / 2, -0.10);
  const sideTrimR = new THREE.Mesh(new THREE.BoxGeometry(0.022, baseH - 0.06, D - 0.32), mats.teal);
  sideTrimR.position.set(W / 2 + 0.008, footH + baseH / 2, -0.10);
  baseGroup.add(plinth, rearTower, rearAccent, sideTrimL, sideTrimR);
  registerInstrumentPart(root, baseGroup, partsMeta.bal_chassis_feet, handles);

  // 2. EMFR WEIGH CELL & INTERNAL CAL WEIGHT (+Y)
  const cellGroup = createWeighCellGroup(mats, 1.0, true);
  cellGroup.position.set(0, footH + 0.18, -0.06);
  registerInstrumentPart(root, cellGroup, partsMeta.bal_emfr_cell, handles);

  // 3. WEIGHING PAN & DRAFT RING (+Y)
  const panGroup = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.055, 24), mats.navy);
  ring.position.set(0, deckY + 0.028, 0.02);
  const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.23, 0.026, 24), mats.steel);
  pan.position.set(0, deckY + 0.072, 0.02);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.06, 12), mats.steel);
  stem.position.set(0, deckY + 0.038, 0.02);
  panGroup.add(ring, pan, stem);
  registerInstrumentPart(root, panGroup, partsMeta.bal_pan_ring, handles);

  // 4. THREE-DOOR GLASS DRAFT SHIELD (+Y, +Z)
  const shieldGroup = new THREE.Group();
  const sW = 0.88;
  const sH = 0.88;
  const sD = 0.82;
  const sZ = 0.04;
  const sCenterY = deckY + sH / 2;

  const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(sW, sH, 0.02), mats.glass);
  frontGlass.position.set(0, sCenterY, sZ + sD / 2);
  const leftGlass = new THREE.Mesh(new THREE.BoxGeometry(0.02, sH, sD), mats.glass);
  leftGlass.position.set(-sW / 2, sCenterY, sZ);
  const rightGlass = new THREE.Mesh(new THREE.BoxGeometry(0.02, sH, sD), mats.glass);
  rightGlass.position.set(sW / 2, sCenterY, sZ);
  const topGlass = new THREE.Mesh(new THREE.BoxGeometry(sW, 0.02, sD), mats.glass);
  topGlass.position.set(0, deckY + sH, sZ);

  // Sleek corner frame rails & door sliding handles
  const postGeo = new THREE.BoxGeometry(0.028, sH, 0.028);
  [
    [-sW / 2, sZ + sD / 2],
    [sW / 2, sZ + sD / 2],
  ].forEach(([px, pz]) => {
    const p = new THREE.Mesh(postGeo, mats.navy);
    p.position.set(px, sCenterY, pz);
    shieldGroup.add(p);
  });
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(sW + 0.04, 0.032, 0.036), mats.navy);
  topRail.position.set(0, deckY + sH, sZ + sD / 2);
  const handleL = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.24, 0.042), mats.teal);
  handleL.position.set(-sW / 2 - 0.024, sCenterY - 0.04, sZ + 0.22);
  const handleR = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.24, 0.042), mats.teal);
  handleR.position.set(sW / 2 + 0.024, sCenterY - 0.04, sZ + 0.22);
  const handleTop = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.036), mats.teal);
  handleTop.position.set(0, deckY + sH + 0.024, sZ + 0.24);

  shieldGroup.add(frontGlass, leftGlass, rightGlass, topGlass, topRail, handleL, handleR, handleTop);
  registerInstrumentPart(root, shieldGroup, partsMeta.bal_draft_shield, handles);

  // 5. FRONT TERMINAL, DISPLAY & SPIRIT LEVEL (+Z)
  const termGroup = new THREE.Group();
  const termPivot = new THREE.Group();
  termPivot.position.set(0, footH + 0.14, D / 2 - 0.02);
  termPivot.rotation.x = -0.34;
  const termBody = new THREE.Mesh(new THREE.BoxGeometry(W - 0.08, 0.22, 0.22), mats.navy);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.76, 0.16),
    new THREE.MeshBasicMaterial({
      map: createBalanceScreenTexture({
        title: 'ANALYTICAL BALANCE • 0.1 mg',
        reading: '12.4823 g',
        subtitle: 'STABLE • INTERNAL CAL OK',
        accentHex: '#14b8a6',
      }),
    })
  );
  screen.position.set(0, 0.01, 0.113);
  termPivot.add(termBody, screen);
  termGroup.add(termPivot);
  addSpiritBubbleLevel(termGroup, -0.36, footH + 0.25, D / 2 - 0.16, mats.steel);
  registerInstrumentPart(root, termGroup, partsMeta.bal_front_terminal, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
