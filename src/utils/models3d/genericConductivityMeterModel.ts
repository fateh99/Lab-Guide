import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import {
  createBenchMeterConsole,
  createBenchMeterMaterials,
  createElectrodeArmGroup,
  createSampleBeaker,
} from './BenchMeterBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  condm_console_base: {
    id: 'condm_console_base',
    nameAr: 'الهيكل الرئيسي وقاعدة القياس',
    nameEn: 'Console Housing & Stand Base',
    roleAr:
      'جهاز قياس توصيلية المياه الصيدلانية (USP <645>) بتصميم أبيض/فضي مع لمسة سماوية مائية، يعرض التوصيلية (µS/cm) والمقاومة النوعية (MΩ·cm) وTDS.',
    roleEn:
      'Pharmaceutical water benchtop meter (USP <645>) displaying live conductivity (µS/cm), resistivity (MΩ·cm), and TDS.',
    specsAr: 'مطابق USP <645> • عرض µS/cm و MΩ·cm • نطاق واسع',
    specsEn: 'USP <645> Compliant • µS/cm & MΩ·cm • Auto Range',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0, 0],
  },
  condm_holder_arm: {
    id: 'condm_holder_arm',
    nameAr: 'ذراع حامل الخلية وكابل التوصيل',
    nameEn: 'Cell Holder Arm & Shielded Cable',
    roleAr:
      'يثبّت خلية التوصيلية رباعية الحلقات عمودياً دون اهتزاز لتقليل أخطاء التلامس أو فقاعات الهواء.',
    roleEn:
      'Supports the 4-ring conductivity probe cleanly in low-volume vessels while keeping shielded cell leads organized.',
    specsAr: 'ذراع مصقولة • كابل معزول • حركة عمودية سلسة',
    specsEn: 'Precision Arm • Shielded Lead • Smooth Travel',
    accentHex: '#64748B',
    explodeOffset: [0.56, 0.44, 0.04],
  },
  condm_four_ring_cell: {
    id: 'condm_four_ring_cell',
    nameAr: 'خلية التوصيلية رباعية الحلقات المعدنية',
    nameEn: '4-Ring Conductivity Cell & Protective Shroud',
    roleAr:
      'تستخدم 4 حلقات معدنية من البلاتين/الفولاذ داخل غطاء واقٍ شفاف لمنع أخطاء الاستقطاب وضمان خطية القياس عبر عدة رتب عشرية.',
    roleEn:
      'Four exposed platinum/stainless ring electrodes enclosed inside a clear protective shroud eliminate polarization errors across wide ranges.',
    specsAr: '4 حلقات بلاتين/فولاذ مقاوم للصدأ • ثابت خلية K = 0.1–1.0 • غطاء شفاف',
    specsEn: '4-Ring Pt/SS Cell • K = 0.1–1.0 cm⁻¹ • Clear Shroud',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.56, 0.30],
  },
  condm_temp_sensor: {
    id: 'condm_temp_sensor',
    nameAr: 'حساس الحرارة الدقيق Pt1000',
    nameEn: 'Precision Temp Sensor (Pt1000)',
    roleAr:
      'يضبط مرجع التوصيلية عند 25 °C تلقائياً ويراقب حدود المياه النقية في مراحل USP <645> الثلاث.',
    roleEn:
      'Measures sample temperature accurately for 25 °C reference compensation across USP <645> pure-water acceptance stages.',
    specsAr: 'دقة ±0.1 °C • فولاذ مقاوم للصدأ • استجابة سريعة',
    specsEn: '±0.1 °C Accuracy • 316 SS Sheath • Fast Response',
    accentHex: '#0EA5E9',
    explodeOffset: [0.58, 0.08, 0.44],
  },
  condm_sample_vessel: {
    id: 'condm_sample_vessel',
    nameAr: 'وعاء العينة المخصص لقياس المياه النقية',
    nameEn: 'Low-Volume Sample Vessel',
    roleAr:
      'وعاء قياس بحجم مصغّر لتقليل تعرض المياه فائقة النقاء لغاز CO₂ الجوي أثناء الفحص.',
    roleEn:
      'Slim low-volume vessel minimizing atmospheric CO₂ absorption during ultrapure pharmaceutical water verification.',
    specsAr: 'تصميم منخفض الحجم • حماية ضد CO₂ • غسيل سريع',
    specsEn: 'Low-Volume Design • Less CO₂ Uptake • Pure Glass',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.06, 0.58],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.96, 1.06, 2.98],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_conductivity_meter_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createBenchMeterMaterials();

  // 1. WHITE/SILVER + AQUA PHARMA CONSOLE (FIXED)
  registerInstrumentPart(
    root,
    createBenchMeterConsole(mats, mats.body, mats.aqua, {
      title: 'USP <645> CONDUCTIVITY',
      reading: '1.12 µS/cm',
      subtitle: '18.2 MΩ·cm • TDS 0.56 ppm',
      accentHex: '#06b6d4',
    }),
    partsMeta.condm_console_base,
    handles
  );

  // 2. CELL HOLDER ARM (+X, +Y)
  registerInstrumentPart(root, createElectrodeArmGroup(mats, mats.aqua, false), partsMeta.condm_holder_arm, handles);

  // 3. 4-RING PLATINUM/STAINLESS CONDUCTIVITY CELL (+Y, +Z)
  const cellGroup = new THREE.Group();
  const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.48, 16), mats.glass);
  shroud.position.set(0.58, 0.63, 0.10);
  // 4 distinct metallic sensing rings visible cleanly through the clear shroud
  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.024, 16), mats.steel);
    ring.position.set(0.58, 0.43 + i * 0.056, 0.10);
    cellGroup.add(ring);
  }
  const cellCap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.09, 16), mats.aqua);
  cellCap.position.set(0.58, 0.90, 0.10);
  cellGroup.add(shroud, cellCap);
  registerInstrumentPart(root, cellGroup, partsMeta.condm_four_ring_cell, handles);

  // 4. PRECISION Pt1000 SENSOR (+X, +Z)
  const tempGroup = new THREE.Group();
  const tProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.44, 10), mats.steel);
  tProbe.position.set(0.68, 0.65, 0.08);
  const tCap = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.06, 10), mats.slate);
  tCap.position.set(0.68, 0.88, 0.08);
  tempGroup.add(tProbe, tCap);
  registerInstrumentPart(root, tempGroup, partsMeta.condm_temp_sensor, handles);

  // 5. LOW-VOLUME PURIFIED WATER VESSEL (+Z)
  registerInstrumentPart(root, createSampleBeaker(mats, 0x67e8f9, 0.60, 0.10, false), partsMeta.condm_sample_vessel, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
