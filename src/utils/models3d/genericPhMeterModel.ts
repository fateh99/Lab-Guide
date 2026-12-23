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
  ph_console_base: {
    id: 'ph_console_base',
    nameAr: 'قاعدة الجهاز وهيكل العرض الرئيسي',
    nameEn: 'Benchtop Meter Console & Base',
    roleAr:
      'يقيس فرق الجهد (mV) الناتج عن قطب الزجاج ويحوّله إلى قيمة الأس الهيدروجيني (pH) بدقة مع تعويض حراري وتنبيه معايرة.',
    roleEn:
      'Converts high-impedance glass electrode millivolt signals into temperature-compensated pH readings with live calibration status.',
    specsAr: 'نطاق pH -2 إلى 16 • دقة ±0.002 pH • معايرة 3 نقاط',
    specsEn: '-2 to 16 pH • ±0.002 Accuracy • 3-Point Buffer Cal',
    accentHex: '#0D9488',
    explodeOffset: [0, 0, 0],
  },
  ph_electrode_arm: {
    id: 'ph_electrode_arm',
    nameAr: 'ذراع تثبيت الأقطاب المفصلي وكابل التوصيل',
    nameEn: 'Articulated Electrode Holder Arm & Cable',
    roleAr:
      'يتيح خفض ورفع القطب الزجاجي وحساس الحرارة بنعومة عمودياً داخل كأس العينة مع حماية كابل BNC المعزول.',
    roleEn:
      'Provides smooth vertical positioning of the pH electrode and ATC probe into sample beakers while supporting the shielded BNC cable.',
    specsAr: 'ذراع مفصلية ناعمة • كابل BNC معزول • حامل مزدوج',
    specsEn: 'Articulated Swing Arm • Shielded BNC • Dual Clamp',
    accentHex: '#64748B',
    explodeOffset: [0.56, 0.44, 0.04],
  },
  ph_glass_electrode: {
    id: 'ph_glass_electrode',
    nameAr: 'القطب الزجاجي المدمج لقياس pH',
    nameEn: 'Combined Glass pH Electrode with Sensing Bulb',
    roleAr:
      'يحتوي على سلك Ag/AgCl داخلي وانتفاخ زجاجي كروي حساس لأيونات الهيدروجين (H⁺) لتوليد جهد نيرنست المتناسب طردياً مع قيمة pH.',
    roleEn:
      'Features an internal Ag/AgCl reference wire and spherical H⁺-sensitive glass sensing bulb producing a Nernstian voltage response.',
    specsAr: 'انتفاخ زجاجي حساس • سلك Ag/AgCl داخلي • إلكتروليت KCl',
    specsEn: 'Glass Sensing Bulb • Ag/AgCl Wire • 3M KCl Reference',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.56, 0.30],
  },
  ph_atc_probe: {
    id: 'ph_atc_probe',
    nameAr: 'مسبار تعويض الحرارة التلقائي (ATC)',
    nameEn: 'ATC Temperature Probe',
    roleAr:
      'يقيس حرارة المحلول لحظياً ويصحّح ميل معادلة نيرنست تلقائياً لضمان قراءة pH دقيقة عند أي درجة حرارة.',
    roleEn:
      'Tracks sample temperature continuously to dynamically correct Nernst slope response across varying lab conditions.',
    specsAr: 'حساس Pt1000 / NTC • تعويض تلقائي ATC • فولاذ 316',
    specsEn: 'Pt1000/NTC Sensor • Auto Slope Comp • 316 Stainless',
    accentHex: '#14B8A6',
    explodeOffset: [0.58, 0.08, 0.44],
  },
  ph_beaker_buffers: {
    id: 'ph_beaker_buffers',
    nameAr: 'كأس العينة وقوارير المحاليل القياسية (4 / 7 / 10)',
    nameEn: 'Sample Beaker & pH Buffer Set 4/7/10',
    roleAr:
      'يضم كأس القياس وثلاث قوارير محاليل منظمة قياسية ملونة (أحمر 4.01، كهرماني 7.00، أزرق 10.01) لمعايرة القطب قبل الفحص.',
    roleEn:
      'Pairs the sample beaker with the classic color-coded calibration buffer trio (red pH 4.01, amber pH 7.00, blue pH 10.01).',
    specsAr: 'محاليل 4.01 / 7.00 / 10.01 • ترميز لوني قياسي • كأس زجاجي',
    specsEn: '4.01 / 7.00 / 10.01 Set • Color-Coded • Glass Beaker',
    accentHex: '#EF4444',
    explodeOffset: [-0.46, 0.06, 0.62],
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
  root.name = 'generic_ph_meter_procedural';
  const handles: Instrument3DPartHandle[] = [];
  const mats = createBenchMeterMaterials();

  // 1. CONSOLE & BASE (FIXED)
  registerInstrumentPart(
    root,
    createBenchMeterConsole(mats, mats.body, mats.teal, {
      title: 'pH / mV / ORP METER',
      reading: '7.00 pH',
      subtitle: '25.0 °C • SLOPE 99.2%',
      accentHex: '#14b8a6',
    }),
    partsMeta.ph_console_base,
    handles
  );

  // 2. ARTICULATED ELECTRODE ARM & CABLE (+X, +Y)
  registerInstrumentPart(root, createElectrodeArmGroup(mats, mats.teal, false), partsMeta.ph_electrode_arm, handles);

  // 3. COMBINED GLASS pH ELECTRODE (+Y, +Z) showing inner Ag/AgCl wire & spherical bulb
  const elGroup = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.48, 16), mats.glass);
  shaft.position.set(0.58, 0.64, 0.10);
  const innerWire = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.40, 8), mats.steel);
  innerWire.position.set(0.58, 0.62, 0.10);
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.032, 14, 14),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.68, roughness: 0.08 })
  );
  bulb.position.set(0.58, 0.37, 0.10);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.09, 14), mats.teal);
  cap.position.set(0.58, 0.90, 0.10);
  elGroup.add(shaft, innerWire, bulb, cap);
  registerInstrumentPart(root, elGroup, partsMeta.ph_glass_electrode, handles);

  // 4. ATC TEMPERATURE PROBE (+X, +Z)
  const atcGroup = new THREE.Group();
  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.44, 10), mats.steel);
  probe.position.set(0.68, 0.65, 0.08);
  const probeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.06, 10), mats.navy);
  probeCap.position.set(0.68, 0.88, 0.08);
  atcGroup.add(probe, probeCap);
  registerInstrumentPart(root, atcGroup, partsMeta.ph_atc_probe, handles);

  // 5. SAMPLE BEAKER & 3 COLOR-CODED pH BUFFER BOTTLES (Red 4.01, Amber 7.00, Blue 10.01) (-X, +Z)
  const bufGroup = createSampleBeaker(mats, 0xbae6fd, 0.60, 0.10, false);
  const bGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.22, 14);
  const cGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.044, 12);
  [0xef4444, 0xf59e0b, 0x0284c7].forEach((col, i) => {
    const bx = -0.58 + i * 0.22;
    const bMat = new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: 0.72, roughness: 0.18 });
    const b = new THREE.Mesh(bGeo, bMat);
    b.position.set(bx, 0.15, 0.48);
    const cap = new THREE.Mesh(cGeo, new THREE.MeshStandardMaterial({ color: col, roughness: 0.3 }));
    cap.position.set(bx, 0.28, 0.48);
    bufGroup.add(b, cap);
  });
  registerInstrumentPart(root, bufGroup, partsMeta.ph_beaker_buffers, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
