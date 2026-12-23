import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  wb_outer_tank: {
    id: 'wb_outer_tank',
    nameAr: 'الحوض الخارجي المعزول ومصرف المياه',
    nameEn: 'Insulated Outer Tank & Drain Valve',
    roleAr:
      'خزان مستطيل معزول حرارياً مملوء بالماء المائل للزرقة الهادئة يضمن ثبات درجة الحرارة مع صمام تصريف جانبي للتنظيف واستبدال الماء.',
    roleEn:
      'Thermally insulated rectangular bath holding calm chilled/heated water for calibration immersion, fitted with a side drain valve.',
    specsAr: 'حوض معزول • ماء معايرة هادئ • صمام تصريف جانبي',
    specsEn: 'Insulated Bath Tank • Calm Water Medium • Side Drain',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  wb_gabled_lid: {
    id: 'wb_gabled_lid',
    nameAr: 'الغطاء العلوي ذو الحلقات المتدرجة',
    nameEn: 'Gabled Lid / Concentric Ring Cover',
    roleAr:
      'غطاء جملوني يوجّه البخار المتكثف نحو الجدران الجانبية بدلاً من سقوطه داخل القوارير، مع حلقات متحدة المركز لمواءمة أحجام الدوارق المختلفة.',
    roleEn:
      'Gabled cover redirecting condensate down the tank walls away from samples, equipped with removable concentric rings for flasks.',
    specsAr: 'تصميم جملوني • حلقات متحدة المركز • تقليل التبخر',
    specsEn: 'Gabled Design • Concentric Rings • Low Evaporation',
    accentHex: '#64748B',
    explodeOffset: [-0.42, 0.46, 0.06],
  },
  wb_circulator_head: {
    id: 'wb_circulator_head',
    nameAr: 'برج وحدة التحكم والتدوير العلوي (25.0 °C)',
    nameEn: 'Circulator Control Head & LCD (25.0 °C)',
    roleAr:
      'وحدة التحكم الرأسية باللونين الكحلي والفيروزي تدير خوارزمية PID وتعرض قراءة المعايرة الدقيقة (25.00 °C) وحالة المضخة.',
    roleEn:
      'Vertical navy-and-teal immersion circulator head running PID regulation and displaying calibrated bath temperature (25.00 °C).',
    specsAr: '25.00 °C • ثبات ±0.02 °C • شاشة تحكم PID واضحة',
    specsEn: '25.00 °C • ±0.02 °C Stability • PID Circulator UI',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.46, -0.06],
  },
  wb_pump_heater_coil: {
    id: 'wb_pump_heater_coil',
    nameAr: 'مضخة الدوران، ملف التسخين، ومسبار Pt100',
    nameEn: 'Circulation Pump, Heater Coil & Precision Sensor',
    roleAr:
      'مجموعة الأجزاء المغمورة: مضخة تدوير تمنع التدرج الحراري، ملف تسخين أنبوبي، ومستشعر Pt100 عالي الدقة لضمان تجانس كامل للحمام.',
    roleEn:
      'Submerged assembly combining a circulation impeller pump, tubular immersion heater coil, and precision Pt100 RTD probe for uniformity.',
    specsAr: 'تدوير قسري • ملف تسخين حلزوني • مستشعر Pt100 مرجعي',
    specsEn: 'Forced Circulation • Heater Coil • Pt100 RTD Probe',
    accentHex: '#F59E0B',
    explodeOffset: [0.36, 0.34, 0.24],
  },
  wb_calibration_rack: {
    id: 'wb_calibration_rack',
    nameAr: 'منصة/حامل قوارير المعايرة داخل الحوض',
    nameEn: 'Submerged Calibration Rack & Sample Flasks',
    roleAr:
      'حامل من الفولاذ غير القابل للصدأ يغمر قوارير المعايرة وأدوات الزجاج عند مستوى متساوٍ يتيح جريان الماء حولها دون ملامسة القاع.',
    roleEn:
      'Stainless submerged rack holding calibration flasks evenly above the tank bottom so tempered water circulates freely around every vessel.',
    specsAr: 'فولاذ 316 • 3 قوارير معايرة • توزيع حراري محيطي',
    specsEn: '316 Stainless Rack • 3 Flasks • All-Around Flow',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.24, 0.36],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.12, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createCirculatorLcdTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 448;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 448, 192);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 432, 176);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(20, 22, 12, 148);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('THERMOSTATIC CIRCULATOR', 48, 48);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 64px ui-monospace, monospace';
    ctx.fillText('25.00', 48, 122);
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('°C', 298, 114);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('SET: 25.00°C   •   PUMP ON', 48, 162);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_thermostatic_water_bath_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xe6eef6, roughness: 0.34, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.32 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.8 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.36,
    roughness: 0.1,
    depthWrite: false,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.44,
    roughness: 0.08,
    depthWrite: false,
  });
  const lidGlassMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    transparent: true,
    opacity: 0.48,
    roughness: 0.14,
    depthWrite: false,
  });

  const footH = 0.036;
  const tankW = 1.24;
  const tankD = 0.78;
  const tankH = 0.42;
  const centerZ = 0.02;

  // 1. INSULATED OUTER TANK & DRAIN VALVE (FIXED)
  const tankGroup = new THREE.Group();
  [
    [-0.50, -0.30],
    [0.50, -0.30],
    [-0.50, 0.34],
    [0.50, 0.34],
  ].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.058, footH, 12), rubberMat);
    foot.position.set(fx, footH / 2, fz);
    tankGroup.add(foot);
  });

  const baseSkirt = new THREE.Mesh(new THREE.BoxGeometry(tankW, 0.07, tankD), navyMat);
  baseSkirt.position.set(0, footH + 0.035, centerZ);

  const wallT = 0.055;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(tankW, 0.04, tankD), steelMat);
  floor.position.set(0, footH + 0.09, centerZ);

  const wFront = new THREE.Mesh(new THREE.BoxGeometry(tankW, tankH - 0.09, wallT), glassMat);
  wFront.position.set(0, footH + 0.07 + (tankH - 0.09) / 2, centerZ + tankD / 2 - wallT / 2);
  const wBack = new THREE.Mesh(new THREE.BoxGeometry(tankW, tankH - 0.09, wallT), bodyWhite);
  wBack.position.set(0, footH + 0.07 + (tankH - 0.09) / 2, centerZ - tankD / 2 + wallT / 2);
  const wLeft = new THREE.Mesh(new THREE.BoxGeometry(wallT, tankH - 0.09, tankD - wallT * 2), bodyWhite);
  wLeft.position.set(-tankW / 2 + wallT / 2, footH + 0.07 + (tankH - 0.09) / 2, centerZ);
  const wRight = new THREE.Mesh(new THREE.BoxGeometry(wallT, tankH - 0.09, tankD - wallT * 2), bodyWhite);
  wRight.position.set(tankW / 2 - wallT / 2, footH + 0.07 + (tankH - 0.09) / 2, centerZ);

  // Upper teal perimeter rim
  const rimY = footH + tankH - 0.008;
  const rimF = new THREE.Mesh(new THREE.BoxGeometry(tankW + 0.03, 0.026, 0.068), tealMat);
  rimF.position.set(0, rimY, centerZ + tankD / 2 - 0.025);
  const rimB = rimF.clone();
  rimB.position.z = centerZ - tankD / 2 + 0.025;
  const rimL = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.026, tankD - 0.04), tealMat);
  rimL.position.set(-tankW / 2 + 0.025, rimY, centerZ);
  const rimR = rimL.clone();
  rimR.position.x = tankW / 2 - 0.025;

  // Calm translucent pale-blue water
  const water = new THREE.Mesh(new THREE.BoxGeometry(tankW - 0.115, 0.25, tankD - 0.115), waterMat);
  water.position.set(0, footH + 0.235, centerZ);

  // Side drain valve (+X)
  const drainStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.085, 12), copperMat);
  drainStem.rotation.z = Math.PI / 2;
  drainStem.position.set(tankW / 2 + 0.04, footH + 0.14, centerZ + 0.12);
  const drainKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.026, 12), tealMat);
  drainKnob.position.set(tankW / 2 + 0.082, footH + 0.175, centerZ + 0.12);

  tankGroup.add(baseSkirt, floor, wFront, wBack, wLeft, wRight, rimF, rimB, rimL, rimR, water, drainStem, drainKnob);
  registerInstrumentPart(root, tankGroup, partsMeta.wb_outer_tank, handles);

  // 2. GABLED LID / CONCENTRIC RING COVER (-X, +Y)
  const lidGroup = new THREE.Group();
  const lidY = footH + tankH + 0.015;
  const frontDeck = new THREE.Mesh(new THREE.BoxGeometry(tankW - 0.08, 0.024, 0.50), lidGlassMat);
  frontDeck.position.set(0, lidY + 0.03, centerZ + 0.10);

  // Subtle gabled roof slope ridges
  const gableL = new THREE.Mesh(new THREE.BoxGeometry(tankW - 0.08, 0.018, 0.27), steelMat);
  gableL.position.set(0, lidY + 0.068, centerZ + 0.22);
  gableL.rotation.x = 0.24;
  const gableR = new THREE.Mesh(new THREE.BoxGeometry(tankW - 0.08, 0.018, 0.27), steelMat);
  gableR.position.set(0, lidY + 0.068, centerZ - 0.02);
  gableR.rotation.x = -0.24;

  // 2 Concentric ring port sets on top of lid
  [-0.28, 0.20].forEach((rx) => {
    const rOuter = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.014, 8, 22), navyMat);
    rOuter.rotation.x = Math.PI / 2;
    rOuter.position.set(rx, lidY + 0.092, centerZ + 0.10);
    const rInner = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.012, 8, 18), cyanMat);
    rInner.rotation.x = Math.PI / 2;
    rInner.position.set(rx, lidY + 0.095, centerZ + 0.10);
    lidGroup.add(rOuter, rInner);
  });

  const lidHandle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.028, 0.036), tealMat);
  lidHandle.position.set(0, lidY + 0.065, centerZ + 0.34);

  lidGroup.add(frontDeck, gableL, gableR, lidHandle);
  registerInstrumentPart(root, lidGroup, partsMeta.wb_gabled_lid, handles);

  // 3. CIRCULATOR CONTROL HEAD & LCD (25.00 °C) (+Y)
  const headGroup = new THREE.Group();
  const hX = 0;
  const hZ = centerZ - tankD / 2 + 0.06;

  const headMount = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.22), slateMat);
  headMount.position.set(hX, footH + tankH + 0.025, hZ);
  const headBody = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.44, 0.26), navyMat);
  headBody.position.set(hX, footH + tankH + 0.265, hZ - 0.02);
  const headCap = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.044, 0.28), tealMat);
  headCap.position.set(hX, footH + tankH + 0.49, hZ - 0.02);

  // Sloped LCD faceplate
  const scrPivot = new THREE.Group();
  scrPivot.position.set(hX, footH + tankH + 0.30, hZ + 0.12);
  scrPivot.rotation.x = -0.18;
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.145),
    new THREE.MeshBasicMaterial({ map: createCirculatorLcdTexture() })
  );
  scrPivot.add(lcd);

  // Tactile buttons below LCD
  [-0.09, 0, 0.09].forEach((bx, i) => {
    const btn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.018, 12),
      i === 1 ? tealMat : slateMat
    );
    btn.rotation.x = Math.PI / 2;
    btn.position.set(bx, footH + tankH + 0.145, hZ + 0.12);
    headGroup.add(btn);
  });

  headGroup.add(headMount, headBody, headCap, scrPivot);
  registerInstrumentPart(root, headGroup, partsMeta.wb_circulator_head, handles);

  // 4. CIRCULATION PUMP, HEATER COIL & PT100 SENSOR (+X, +Y forward)
  const subGroup = new THREE.Group();
  const sZ = hZ + 0.04;

  const pumpShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.29, 12), steelMat);
  pumpShaft.position.set(0, footH + 0.265, sZ);
  const pumpShroud = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.064, 0.095, 16), slateMat);
  pumpShroud.position.set(0, footH + 0.165, sZ);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.11, 10), cyanMat);
  nozzle.rotation.x = Math.PI / 2;
  nozzle.position.set(0, footH + 0.165, sZ + 0.08);

  // Coiled immersion tubular heater surrounding shaft
  const coilCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.12, footH + 0.36, sZ),
    new THREE.Vector3(-0.15, footH + 0.19, sZ + 0.06),
    new THREE.Vector3(0, footH + 0.135, sZ + 0.11),
    new THREE.Vector3(0.15, footH + 0.19, sZ + 0.06),
    new THREE.Vector3(0.12, footH + 0.36, sZ),
  ]);
  const heaterCoil = new THREE.Mesh(new THREE.TubeGeometry(coilCurve, 22, 0.015, 8, false), copperMat);

  // Precision Pt100 RTD probe
  const pt100 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.28, 10), steelMat);
  pt100.position.set(0.20, footH + 0.25, sZ + 0.03);
  const ptTip = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.03, 10), tealMat);
  ptTip.position.set(0.20, footH + 0.115, sZ + 0.03);

  subGroup.add(pumpShaft, pumpShroud, nozzle, heaterCoil, pt100, ptTip);
  registerInstrumentPart(root, subGroup, partsMeta.wb_pump_heater_coil, handles);

  // 5. SUBMERGED CALIBRATION RACK & SAMPLE FLASKS (+Z, +Y)
  const rackGroup = new THREE.Group();
  const rkZ = centerZ + 0.11;
  const rkBaseY = footH + 0.135;

  const trayBottom = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.018, 0.32), steelMat);
  trayBottom.position.set(0, rkBaseY, rkZ);
  [-0.41, 0.41].forEach((sx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.16, 0.32), steelMat);
    leg.position.set(sx, rkBaseY + 0.08, rkZ);
    rackGroup.add(leg);
  });
  const topGuide = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.016, 0.16), steelMat);
  topGuide.position.set(0, rkBaseY + 0.155, rkZ);
  rackGroup.add(trayBottom, topGuide);

  // 3 calibration flasks resting on rack
  [-0.26, 0, 0.26].forEach((fx, i) => {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.19, 16), glassMat);
    body.position.set(fx, rkBaseY + 0.105, rkZ);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.036, 0.08, 12), glassMat);
    neck.position.set(fx, rkBaseY + 0.235, rkZ);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.028, 12),
      i === 1 ? copperMat : tealMat
    );
    cap.position.set(fx, rkBaseY + 0.28, rkZ);
    rackGroup.add(body, neck, cap);
  });
  registerInstrumentPart(root, rackGroup, partsMeta.wb_calibration_rack, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
