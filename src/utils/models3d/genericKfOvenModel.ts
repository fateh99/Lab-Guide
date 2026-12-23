import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import { createTitratorMaterials, createTitratorScreenTexture } from './TitratorBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  kfo_housing_gas: {
    id: 'kfo_housing_gas',
    nameAr: 'الهيكل الرئيسي ووحدة التحكم بالحرارة والغاز',
    nameEn: 'Main Housing & Gas Flow Controller',
    roleAr:
      'يوفر قاعدة مكتبية متينة معزولة حرارياً تضبط حرارة الفرن (حتى 300 °C) وتدفق الغاز الحامل الجاف لنقل الرطوبة نحو خلية كارل فيشر.',
    roleEn:
      'Houses the PID oven controller (up to 300 °C) and dry carrier gas regulation feeding liberated water vapor to the KF titration vessel.',
    specsAr: 'تحكم حراري حتى 300 °C • تنظيم تدفق غاز • واجهة رقمية',
    specsEn: 'PID Oven to 300 °C • Gas Flow Control • Compact Footprint',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  kfo_heating_block: {
    id: 'kfo_heating_block',
    nameAr: 'كتلة التسخين العازلة والغطاء العلوي للفرن',
    nameEn: 'Insulated Oven Heating Block & Cap',
    roleAr:
      'برج فرن أسطواني معزول يحيط بقارورة العينة لضمان تسخين متجانس يبخّر الرطوبة المحبوسة دون إتلاف المصفوفة الصلبة.',
    roleEn:
      'Thermally insulated cylindrical oven tower uniformly heating sealed vials to release bound moisture without matrix side reactions.',
    specsAr: 'كتلة ألمنيوم معزولة • غطاء عازل علوي • استقرار سريع',
    specsEn: 'Insulated Heating Well • Protective Cap • Uniform Ramp',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.56, -0.14],
  },
  kfo_vial_lift: {
    id: 'kfo_vial_lift',
    nameAr: 'قارورة العينة المختومة وآلية الرفع والإنزال',
    nameEn: 'Sealed Sample Vial & Lift Mechanism',
    roleAr:
      'قارورة زجاجية (Headspace Vial) مختومة بغطاء ألمنيوم وحاجز PTFE تنخفض آلياً داخل تجويف الفرن عند بدء التحليل.',
    roleEn:
      'Crimp-sealed glass headspace vial mounted on a precision lift bracket that lowers samples into the heated oven block.',
    specsAr: 'قارورة Headspace 6–20 mL • حاجز PTFE • رفع آلي/يدوي',
    specsEn: '6–20 mL Headspace Vial • PTFE Septum • Lift Bracket',
    accentHex: '#0EA5E9',
    explodeOffset: [0, 0.36, 0.58],
  },
  kfo_needle_transfer: {
    id: 'kfo_needle_transfer',
    nameAr: 'رأس الإبرتين الحراري وخط نقل البخار المعزول',
    nameEn: 'Dual Transfer Needle & Heated PTFE Line',
    roleAr:
      'يخترق حاجز القارورة لإدخال الغاز الجاف وسحب بخار الماء عبر خط نقل حراري مرن معزول نحو وعاء كارل فيشر دون تكثّف.',
    roleEn:
      'Twin concentric gas needles piercing the septum to sweep moisture vapor through a heated insulated PTFE transfer line without condensation.',
    specsAr: 'إبرتان مزدوجتان • خط PTFE ساخن • منع تكثف الرطوبة',
    specsEn: 'Dual Gas Needle • Heated PTFE Line • Zero Condensation',
    accentHex: '#0D9488',
    explodeOffset: [0.58, 0.42, 0.06],
  },
  kfo_desiccant_flow: {
    id: 'kfo_desiccant_flow',
    nameAr: 'عمود تجفيف الهواء بالمنخل الجزيئي ومقياس التدفق',
    nameEn: 'Desiccant Drying Column & Flowmeter',
    roleAr:
      'يزيل آثار الرطوبة من الهواء أو النيتروجين الداخل عبر حبيبات منخل جزيئي مرئية، مع مقياس تدفق أمامي لمراقبة معدل السحب (mL/min).',
    roleEn:
      'Clear front-mounted molecular sieve column drying incoming purge air/N₂ paired with a visible rotameter monitoring mL/min flow rate.',
    specsAr: 'منخل جزيئي مرئي • مقياس تدفق أمامي • عزل رطوبة كامل',
    specsEn: 'Visible Sieve Column • Front Rotameter • Dry Purge Gas',
    accentHex: '#0284C7',
    explodeOffset: [-0.56, 0.14, 0.46],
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
 * Standalone lazy-loaded procedural 3D model for `generic_kf_oven`.
 * Square benchtop oven with central cylindrical insulated heating tower, headspace vial,
 * front desiccant column + flowmeter, and side heated transfer line.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_kf_oven_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createTitratorMaterials();

  const footH = 0.05;
  const bodyH = 0.56;
  const W = 1.48;
  const D = 1.12;
  const topY = footH + bodyH; // 0.61

  // 1. MAIN HOUSING & GAS CONTROLLER (FIXED)
  const baseGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.064, 0.072, footH, 12);
  [
    [-0.60, -0.44],
    [0.60, -0.44],
    [-0.60, 0.44],
    [0.60, 0.44],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, mats.rubber);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });
  const body = new THREE.Mesh(new THREE.BoxGeometry(W, bodyH, D), mats.body);
  body.position.set(0, footH + bodyH / 2, 0);
  const frontFace = new THREE.Mesh(new THREE.BoxGeometry(W - 0.12, bodyH - 0.10, 0.036), mats.navy);
  frontFace.position.set(0, footH + bodyH / 2, D / 2 + 0.01);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 0.21),
    new THREE.MeshBasicMaterial({
      map: createTitratorScreenTexture({
        title: 'KF OVEN PROCESSOR',
        reading: '160.0 °C',
        subtitle: 'N₂ FLOW: 60 mL/min',
        accentHex: '#f59e0b',
        curveType: 'burette',
      }),
    })
  );
  screen.position.set(0.24, footH + bodyH * 0.56, D / 2 + 0.032);
  const sideGeo = new THREE.BoxGeometry(0.022, bodyH - 0.10, D - 0.10);
  const trimL = new THREE.Mesh(sideGeo, mats.amber);
  trimL.position.set(-W / 2 - 0.008, footH + bodyH / 2, 0);
  const trimR = new THREE.Mesh(sideGeo, mats.teal);
  trimR.position.set(W / 2 + 0.008, footH + bodyH / 2, 0);
  baseGroup.add(body, frontFace, screen, trimL, trimR);
  registerInstrumentPart(root, baseGroup, partsMeta.kfo_housing_gas, handles);

  // 2. INSULATED OVEN HEATING TOWER & CAP (+Y, -Z)
  const ovenGroup = new THREE.Group();
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.42, 24), mats.navy);
  tower.position.set(0.04, topY + 0.21, -0.04);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.308, 0.308, 0.04, 24), mats.amber);
  ring.position.set(0.04, topY + 0.36, -0.04);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.075, 24), mats.slate);
  cap.position.set(0.04, topY + 0.455, -0.04);
  ovenGroup.add(tower, ring, cap);
  registerInstrumentPart(root, ovenGroup, partsMeta.kfo_heating_block, handles);

  // 3. SEALED HEADSPACE VIAL & LIFT MECHANISM (+Z, +Y)
  const vialGroup = new THREE.Group();
  const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.28, 18), mats.glass);
  vial.position.set(0.04, topY + 0.26, -0.04);
  const crimp = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.076, 0.048, 16), mats.steel);
  crimp.position.set(0.04, topY + 0.42, -0.04);
  const liftArm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.05), mats.steel);
  liftArm.position.set(-0.22, topY + 0.32, -0.04);
  vialGroup.add(vial, crimp, liftArm);
  registerInstrumentPart(root, vialGroup, partsMeta.kfo_vial_lift, handles);

  // 4. DUAL TRANSFER NEEDLE & HEATED PTFE LINE (+X, +Y)
  const lineGroup = new THREE.Group();
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.12, 16), mats.teal);
  head.position.set(0.04, topY + 0.56, -0.04);
  const needle1 = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.006, 0.18, 8), mats.steel);
  needle1.position.set(0.02, topY + 0.44, -0.04);
  const needle2 = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.006, 0.18, 8), mats.steel);
  needle2.position.set(0.06, topY + 0.44, -0.04);
  const ptfeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.12, topY + 0.56, -0.04),
    new THREE.Vector3(0.56, topY + 0.62, -0.02),
    new THREE.Vector3(0.92, topY + 0.28, 0.08),
  ]);
  const heatedLine = new THREE.Mesh(
    new THREE.TubeGeometry(ptfeCurve, 16, 0.026, 10, false),
    mats.navy
  );
  const heatedBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.036, 0.12, 12),
    mats.amber
  );
  heatedBand.rotation.z = -0.65;
  heatedBand.position.set(0.68, topY + 0.52, 0.01);
  lineGroup.add(head, needle1, needle2, heatedLine, heatedBand);
  registerInstrumentPart(root, lineGroup, partsMeta.kfo_needle_transfer, handles);

  // 5. FRONT MOLECULAR SIEVE DRYING COLUMN & FLOWMETER (-X, +Z)
  const dryGroup = new THREE.Group();
  const colGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.36, 18), mats.glass);
  colGlass.position.set(-0.46, footH + 0.30, D / 2 + 0.10);
  const beads = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.056, 0.26, 14),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.78 })
  );
  beads.position.set(-0.46, footH + 0.29, D / 2 + 0.10);
  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.04, 16), mats.slate);
  capTop.position.set(-0.46, footH + 0.49, D / 2 + 0.10);
  const rotameter = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.26, 0.05), mats.body);
  rotameter.position.set(-0.26, footH + 0.30, D / 2 + 0.055);
  const floatDot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), mats.teal);
  floatDot.position.set(-0.26, footH + 0.32, D / 2 + 0.088);
  dryGroup.add(colGlass, beads, capTop, rotameter, floatDot);
  registerInstrumentPart(root, dryGroup, partsMeta.kfo_desiccant_flow, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
