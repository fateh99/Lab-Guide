import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ran_main_chassis: {
    id: 'ran_main_chassis',
    nameAr: 'الهيكل الرئيسي وقاعدة مضخة الهواء والفلتر',
    nameEn: 'Main Chassis, Air Pump & Air Filter',
    roleAr:
      'يضخ تيار هواء نظيف ومنقّى عبر فلتر جزيئات وفحم نشط بمعدل تدفق ثابت إلى أنابيب التفاعل الساخنة لتسريع الأكسدة وفق ISO 6886.',
    roleEn:
      'Supplies regulated, filtered ambient air through an integrated pump and scrubber cartridge to accelerate lipid oxidation per ISO 6886.',
    specsAr: 'AOCS Cd 12b-92 / ISO 6886 • تدفق 10–20 L/h • 4 قنوات',
    specsEn: 'AOCS Cd 12b-92 / ISO 6886 • 10–20 L/h Air • 4 Stations',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  ran_heating_block: {
    id: 'ran_heating_block',
    nameAr: 'كتلة التسخين الألمنيومية المعزولة',
    nameEn: 'Heated Reaction Block',
    roleAr:
      'تُحافظ على درجة حرارة مرتفعة وثابتة (عادة 100–130 °C) حول أنابيب عينات الزيت لتحفيز التفاعل التأكسدي بسرعة قابلة للقياس.',
    roleEn:
      'Insulated aluminum thermoblock holding four sample vessels uniformly between 100 and 130 °C to induce controlled accelerated oxidation.',
    specsAr: 'نطاق 50–220 °C • استقرار ±0.1 °C • عزل حراري سميك',
    specsEn: '50–220 °C Range • ±0.1 °C Stability • Insulated Block',
    accentHex: '#F97316',
    explodeOffset: [-0.32, 0.30, -0.06],
  },
  ran_reaction_vessels: {
    id: 'ran_reaction_vessels',
    nameAr: 'أنابيب التفاعل الزجاجية وعينات الزيت',
    nameEn: 'Reaction Vessels & Oil Samples',
    roleAr:
      'تحتوي على عينات الزيوت والدهون الذهبية ويمرّ خلالها تيار الهواء لتتولّد أحماض عضوية متطايرة (كحمض الفورميك) عند انتهاء فترة الثبات.',
    roleEn:
      'Borosilicate reaction tubes containing golden oil/fat samples sparged continuously with air to release volatile oxidation acids.',
    specsAr: '4 أنابيب بوروسيليكات • أغطية تمرير PTFE • عينة 3 g زيت',
    specsEn: '4 Glass Vessels • PTFE Air Caps • 3 g Lipid Sample',
    accentHex: '#F59E0B',
    explodeOffset: [-0.30, 0.14, 0.38],
  },
  ran_transfer_tubing: {
    id: 'ran_transfer_tubing',
    nameAr: 'جسور وأنابيب نقل الغازات المتطايرة',
    nameEn: 'Silicone / PTFE Transfer Tubing',
    roleAr:
      'تنقل الأبخرة والأحماض المتطايرة المتصاعدة من أنابيب التفاعل الساخنة مباشرة نحو خلايا الماء فائق النقاء في الصف الأمامي.',
    roleEn:
      'Bridges each heated reaction tube cap directly to its paired conductivity measuring vessel with inert, kink-free tubing.',
    specsAr: '4 جسور PTFE/سيليكون • مقاومة للحرارة والأحماض',
    specsEn: '4 Inert Bridges • Acid- & Heat-Resistant Tubing',
    accentHex: '#64748B',
    explodeOffset: [0, 0.52, 0.0],
  },
  ran_measuring_cells: {
    id: 'ran_measuring_cells',
    nameAr: 'خلايا القياس بالماء المقطر وأقطاب الموصلية',
    nameEn: 'Conductivity Measuring Cells & Electrodes',
    roleAr:
      'تمتص الأحماض المتطايرة داخل ماء فائق النقاء فتسجل الأقطاب السوداء الغاطسة قفزة حادة في الموصلية (µS/cm) تحدّد زمن الحث (IT).',
    roleEn:
      'Trap volatile organic acids in ultrapure water while immersed black electrodes monitor the sharp conductivity rise marking Induction Time.',
    specsAr: '4 خلايا زجاجية • أقطاب موصلية ثابتة • كشف نقطة الانعطاف',
    specsEn: '4 Measuring Cells • Fixed Conductance Probes • Auto IT',
    accentHex: '#0D9488',
    explodeOffset: [0.34, 0.14, 0.42],
  },
  ran_display_panel: {
    id: 'ran_display_panel',
    nameAr: 'شاشة العرض ومنحنى نقطة التحول (µS/cm vs Time)',
    nameEn: 'Display & Induction Time Curve Panel',
    roleAr:
      'ترسم منحنى تغيّر الموصلية مع الزمن وتحسب تلقائياً زمن الحث (Induction Time) للتنبؤ بالعمر التخزيني للزيوت والوقود الحيوي.',
    roleEn:
      'Plots conductivity (µS/cm) against time and computes the exact inflection-point Induction Time predicting shelf life and biodiesel stability.',
    specsAr: 'عرض منحنى 4 قنوات • حساب IT تلقائي • تصدير تقارير',
    specsEn: '4-Channel Curve • Auto Inflection Point • IT 8.42 h',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.04, 0.54],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.18, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createRancimatScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 176);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(18, 18, 12, 156);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 19px ui-monospace, monospace';
    ctx.fillText('RANCIMAT • ISO 6886', 44, 44);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 50px ui-monospace, monospace';
    ctx.fillText('IT 8.42 h', 44, 108);

    // Classic exponential conductivity jump curve
    ctx.beginPath();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 5;
    ctx.moveTo(318, 146);
    ctx.lineTo(392, 144);
    ctx.quadraticCurveTo(426, 142, 446, 86);
    ctx.lineTo(476, 42);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('120 °C  •  20 L/h AIR  •  µS/cm', 44, 158);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_rancimat_stability_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.36, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.22 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const oilMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.60,
    roughness: 0.12,
    depthWrite: false,
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.44,
    roughness: 0.1,
    depthWrite: false,
  });

  const colXs = [-0.36, -0.12, 0.12, 0.36];
  const footH = 0.04;

  // 1. MAIN CHASSIS, AIR PUMP & FILTER (FIXED)
  const chassis = new THREE.Group();
  [
    [-0.56, -0.38],
    [0.56, -0.38],
    [-0.56, 0.38],
    [0.56, 0.38],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.06, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassis.add(f);
  });

  const baseBox = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.30, 0.94), bodyMat);
  baseBox.position.set(0, footH + 0.15, 0);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.09, 0.96), navyMat);
  plinth.position.set(0, footH + 0.045, 0);
  const tealTrim = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.032, 0.97), tealMat);
  tealTrim.position.set(0, footH + 0.30, 0);
  // Side air scrubber filter cylinder
  const airFilter = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.24, 14), steelMat);
  airFilter.position.set(-0.62, footH + 0.22, -0.22);
  chassis.add(baseBox, plinth, tealTrim, airFilter);
  registerInstrumentPart(root, chassis, partsMeta.ran_main_chassis, handles);

  // 2. HEATED REACTION BLOCK (-X, +Y)
  const blockGroup = new THREE.Group();
  const heatBlock = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.24, 0.32), slateMat);
  heatBlock.position.set(0, footH + 0.42, -0.22);
  const warnBand = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.028, 0.34), amberMat);
  warnBand.position.set(0, footH + 0.54, -0.22);
  blockGroup.add(heatBlock, warnBand);
  registerInstrumentPart(root, blockGroup, partsMeta.ran_heating_block, handles);

  // 3. 4 GLASS REACTION VESSELS & GOLDEN OIL (-X, +Z)
  const rxGroup = new THREE.Group();
  const rxGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.42, 14, 1, true);
  const oilGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.16, 12);
  const capGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.055, 14);
  colXs.forEach((cx) => {
    const tube = new THREE.Mesh(rxGeo, glassMat);
    tube.position.set(cx, footH + 0.68, -0.22);
    const oil = new THREE.Mesh(oilGeo, oilMat);
    oil.position.set(cx, footH + 0.56, -0.22);
    const cap = new THREE.Mesh(capGeo, navyMat);
    cap.position.set(cx, footH + 0.90, -0.22);
    rxGroup.add(tube, oil, cap);
  });
  registerInstrumentPart(root, rxGroup, partsMeta.ran_reaction_vessels, handles);

  // 4. SILICONE / PTFE TRANSFER TUBING BRIDGES (+Y)
  const tubeGroup = new THREE.Group();
  colXs.forEach((cx) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cx, footH + 0.92, -0.22),
      new THREE.Vector3(cx, footH + 1.00, -0.02),
      new THREE.Vector3(cx, footH + 0.78, 0.16),
    ]);
    const bridge = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.01, 6, false), tealMat);
    tubeGroup.add(bridge);
  });
  registerInstrumentPart(root, tubeGroup, partsMeta.ran_transfer_tubing, handles);

  // 5. 4 CONDUCTIVITY MEASURING CELLS & BLACK ELECTRODES (+X, +Z)
  const cellGroup = new THREE.Group();
  const cGeo = new THREE.CylinderGeometry(0.068, 0.066, 0.30, 14, 1, true);
  const wGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.18, 12);
  const eGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.24, 10);
  const cCapGeo = new THREE.CylinderGeometry(0.072, 0.072, 0.04, 14);
  colXs.forEach((cx) => {
    const cell = new THREE.Mesh(cGeo, glassMat);
    cell.position.set(cx, footH + 0.48, 0.16);
    const water = new THREE.Mesh(wGeo, waterMat);
    water.position.set(cx, footH + 0.42, 0.16);
    const cCap = new THREE.Mesh(cCapGeo, tealMat);
    cCap.position.set(cx, footH + 0.64, 0.16);
    const elec = new THREE.Mesh(eGeo, rubberMat);
    elec.position.set(cx, footH + 0.58, 0.16);
    cellGroup.add(cell, water, cCap, elec);
  });
  registerInstrumentPart(root, cellGroup, partsMeta.ran_measuring_cells, handles);

  // 6. FRONT DISPLAY & INDUCTION TIME CURVE PANEL (+Z)
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.20, 0.48);
  scrPivot.rotation.x = -0.30;
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.26, 0.048), navyMat);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.76, 0.21),
    new THREE.MeshBasicMaterial({ map: createRancimatScreenTexture() })
  );
  scrFace.position.set(0, 0, 0.026);
  scrPivot.add(scrFrame, scrFace);
  registerInstrumentPart(root, scrPivot, partsMeta.ran_display_panel, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
