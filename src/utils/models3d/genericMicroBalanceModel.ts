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
  micro_main_module: {
    id: 'micro_main_module',
    nameAr: 'وحدة القياس الأساسية الثقيلة',
    nameEn: 'Main Weighing Module',
    roleAr:
      'قاعدة معزولة حرارياً وميكانيكياً تفصل الإلكترونيات والشاشة عن خلية القياس لمنع أي انجراف حراري أو اهتزاز عند مستوى الميكروغرام.',
    roleEn:
      'Thermally and mechanically isolated heavy weighing base separating electronics from the sensor chamber to prevent drift at microgram resolution.',
    specsAr: 'عزل حراري كامل • قاعدة ثقيلة ممتصة للصدمات • تصميم منفصل',
    specsEn: 'Thermal Isolation • Heavy Mass Base • Split Architecture',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  micro_weigh_cell: {
    id: 'micro_weigh_cell',
    nameAr: 'خلية الميكرو فائقة الحساسية',
    nameEn: 'Ultra-Micro Weigh Cell',
    roleAr:
      'خلية قياس كهرومغناطيسية متناهية الصغر والدقة قادرة على رصد فروق كتلة تصل إلى 0.1 µg أو 1 µg مع استجابة فائقة الثبات.',
    roleEn:
      'Ultra-high-precision monolithic electromagnetic weigh cell capable of resolving 0.1 µg / 1 µg mass increments with rapid stabilization.',
    specsAr: 'دقة 0.1 µg / 1 µg • تعويض حراري نشط • معايرة داخلية',
    specsEn: '0.1 µg / 1 µg • Active Temp Compensation • Auto-Cal',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.38, -0.08],
  },
  micro_pan_shield: {
    id: 'micro_pan_shield',
    nameAr: 'الكفة الميكروية وحامل العينة',
    nameEn: 'Micro Pan & Shield',
    roleAr:
      'كفة صغيرة جداً ومخرّمة من التيتانيوم/الفولاذ المقاوم للصدأ تقلل تأثير تيارات الهواء الساكنة وتسمح بوزن كميات ميكرولترية أو قوارب وزن صغيرة بدقة.',
    roleEn:
      'Tiny low-mass perforated stainless/titanium micro-pan minimizing aerodynamic buoyancy and thermal currents during ultra-micro weighing.',
    specsAr: 'كفة ميكروية Ø 20–30 mm • تصميم مخرّم خفيف • درع حراري سفلي',
    specsEn: 'Ø 20–30 mm Micro Pan • Perforated Mesh • Inner Thermal Ring',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.56, 0.06],
  },
  micro_dual_shield: {
    id: 'micro_dual_shield',
    nameAr: 'درع الهواء الزجاجي المزدوج الأسطواني',
    nameEn: 'Motorized Dual Draft Shield',
    roleAr:
      'درع هواء أسطواني مزدوج الجدار يعمل آلياً بمحرّك بدون لمس؛ يوفّر عزلاً مضاعفاً ضد الرطوبة وتغيّرات الضغط والتيارات الهوائية الحرجة.',
    roleEn:
      'Double-walled cylindrical motorized glass draft shield offering two-stage isolation from drafts, humidity, and operator body heat.',
    specsAr: 'جدار زجاجي مزدوج • فتح آلي بدون لمس • شكل أسطواني مميز',
    specsEn: 'Double-Wall Cylinder • Hands-Free Motorized • Thermal Buffer',
    accentHex: '#6366F1',
    explodeOffset: [0, 0.68, 0.18],
  },
  micro_detached_terminal: {
    id: 'micro_detached_terminal',
    nameAr: 'وحدة الشاشة المنفصلة والكابل',
    nameEn: 'Detached Control Terminal & Cable',
    roleAr:
      'شاشة لمس مستقلة متصلة بكابل مرن لإبعاد حرارة اليد واللمس عن غرفة الوزن الميكروي، وتعرض الكتلة بدقة 6–7 خانات عشرية.',
    roleEn:
      'Standalone control console tethered by a flexible umbilical cable, keeping operator heat and touch vibrations away from the weighing cell.',
    specsAr: 'شاشة لمس منفصلة • كابل ربط مرن • عرض 0.000001 g',
    specsEn: 'Detached Touch Terminal • Flexible Tether • 6/7-Place Readout',
    accentHex: '#0EA5E9',
    explodeOffset: [0.12, 0.06, 0.78],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.96, 1.06, 2.86],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

/**
 * Standalone lazy-loaded procedural 3D model for `generic_micro_balance`.
 * Distinct split architecture: heavy weighing unit + double-wall cylindrical draft shield + tethered front console.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_micro_balance_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createBalanceMaterials();

  const footH = 0.05;
  const deckY = footH + 0.24;

  // 1. HEAVY MAIN WEIGHING MODULE (FIXED)
  const mainGroup = new THREE.Group();
  addLevelingFeet(
    mainGroup,
    [
      [-0.36, -0.58],
      [0.36, -0.58],
      [-0.36, 0.08],
      [0.36, 0.08],
    ],
    footH,
    0.056,
    mats.rubber,
    mats.steel
  );
  const block = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.24, 0.90), mats.navy);
  block.position.set(0, footH + 0.12, -0.24);
  const rearCol = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.82, 0.26), mats.body);
  rearCol.position.set(0, deckY + 0.41, -0.56);
  const accentStrip = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.032, 0.92), mats.teal);
  accentStrip.position.set(0, deckY - 0.02, -0.24);
  mainGroup.add(block, rearCol, accentStrip);
  addSpiritBubbleLevel(mainGroup, -0.32, deckY + 0.01, 0.10, mats.steel);
  registerInstrumentPart(root, mainGroup, partsMeta.micro_main_module, handles);

  // 2. ULTRA-MICRO WEIGH CELL (+Y)
  const cellGroup = createWeighCellGroup(mats, 0.78, true);
  cellGroup.position.set(0, footH + 0.16, -0.28);
  registerInstrumentPart(root, cellGroup, partsMeta.micro_weigh_cell, handles);

  // 3. TINY PERFORATED MICRO PAN & INNER SHIELD (+Y)
  const panGroup = new THREE.Group();
  const outerThermal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.26, 0.05, 22),
    mats.slate
  );
  outerThermal.position.set(0, deckY + 0.025, -0.14);
  const microPan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.105, 0.02, 18),
    mats.steel
  );
  microPan.position.set(0, deckY + 0.068, -0.14);
  // Subtle recessed perforation pattern disc
  const meshCenter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.082, 0.024, 12),
    mats.navy
  );
  meshCenter.position.set(0, deckY + 0.069, -0.14);
  panGroup.add(outerThermal, microPan, meshCenter);
  registerInstrumentPart(root, panGroup, partsMeta.micro_pan_shield, handles);

  // 4. DOUBLE-WALLED CYLINDRICAL DRAFT SHIELD (+Y)
  const shieldGroup = new THREE.Group();
  const cz = -0.14;
  const shH = 0.64;
  const innerCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, shH, 24, 1, true),
    mats.glass
  );
  innerCyl.position.set(0, deckY + shH / 2, cz);
  const outerCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, shH, 26, 1, true),
    mats.glass
  );
  outerCyl.position.set(0, deckY + shH / 2, cz);
  const topCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.335, 0.335, 0.044, 26),
    mats.navy
  );
  topCap.position.set(0, deckY + shH + 0.015, cz);
  const motorRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.345, 0.345, 0.026, 26),
    mats.teal
  );
  motorRing.position.set(0, deckY + 0.03, cz);
  shieldGroup.add(innerCyl, outerCyl, topCap, motorRing);
  registerInstrumentPart(root, shieldGroup, partsMeta.micro_dual_shield, handles);

  // 5. DETACHED CONTROL TERMINAL & UMBILICAL CABLE (+Z)
  const termGroup = new THREE.Group();
  const tz = 0.56;
  const basePad = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.06, 0.42), mats.rubber);
  basePad.position.set(0, 0.03, tz);
  const consolePivot = new THREE.Group();
  consolePivot.position.set(0, 0.14, tz);
  consolePivot.rotation.x = -0.46;
  const consoleBody = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.28, 0.09), mats.body);
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.024), mats.navy);
  bezel.position.z = 0.048;
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.17),
    new THREE.MeshBasicMaterial({
      map: createBalanceScreenTexture({
        title: 'ULTRA-MICRO • 0.1 µg',
        reading: '0.004281 g',
        subtitle: 'DUAL SHIELD CLOSED • READY',
        accentHex: '#6366f1',
      }),
    })
  );
  screen.position.z = 0.063;
  consolePivot.add(consoleBody, bezel, screen);

  // Flexible umbilical tether cable connecting detached terminal to main module
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.32, 0.12, tz - 0.12),
    new THREE.Vector3(0.46, 0.08, 0.28),
    new THREE.Vector3(0.38, 0.12, 0.16),
  ]);
  const cable = new THREE.Mesh(
    new THREE.TubeGeometry(cableCurve, 12, 0.016, 8, false),
    mats.rubber
  );
  termGroup.add(basePad, consolePivot, cable);
  registerInstrumentPart(root, termGroup, partsMeta.micro_detached_terminal, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
