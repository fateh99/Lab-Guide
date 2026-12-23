import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  bc_water_jacket: {
    id: 'bc_water_jacket',
    nameAr: 'الغلاف الخارجي ذو الدثار المائي الأيزوبيريبول',
    nameEn: 'Isoperibol Water-Jacket Cabinet & Controller',
    roleAr:
      'يحيط بغرفة القياس دثار مائي ثابت الحرارة معزول بالكامل يقلّل تبادل الحرارة مع المختبر لحساب القيمة الحرارية بدقة مرجعية.',
    roleEn:
      'Houses the thermally stabilized isoperibol outer water jacket surrounding the vessel bay to minimize ambient heat drift during combustion.',
    specsAr: 'دثار مائي أيزوبيريبول • استقرار ±0.001 °C • عزل حراري',
    specsEn: 'Isoperibol Water Jacket • ±0.001 °C Stability • Insulated Bay',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  bc_jacket_lid: {
    id: 'bc_jacket_lid',
    nameAr: 'الغطاء العلوي المفصلي والمحرّك وحساس الحرارة',
    nameEn: 'Jacket Lid, Bucket Stirrer & Precision Thermometer',
    roleAr:
      'يغلق دلو القياس ويضم ريشة تحريك تضمن تجانس حرارة الماء ومسبار ثيرمستور فائق الدقة يلتقط الارتفاع الحراري ΔT لحظياً.',
    roleEn:
      'Seals the calorimeter cavity while positioning the motorized bucket stirrer and high-resolution thermistor tracking real-time ΔT.',
    specsAr: 'غطاء مفصلي معزول • محرّك تجانس • حساس دقة 0.0001 °C',
    specsEn: 'Hinged Lid • Motorized Stirrer • 0.0001 °C Thermistor',
    accentHex: '#64748B',
    explodeOffset: [0, 0.56, -0.22],
  },
  bc_inner_bucket: {
    id: 'bc_inner_bucket',
    nameAr: 'الدلو الداخلي الفولاذي للماء المرجعي',
    nameEn: 'Stainless-Steel Inner Calorimeter Bucket',
    roleAr:
      'يحوي كتلة ماء معايرة بدقة (عادة 2000 g) تمتص الحرارة الناتجة عن احتراق العينة داخل وعاء القنبلة المغمور بالكامل.',
    roleEn:
      'Polished oval stainless vessel holding a precisely metered water mass that absorbs combustion heat released by the submerged bomb.',
    specsAr: 'فولاذ مصقول 316 • سعة مرجعية 2 L • انعكاس إشعاعي عالٍ',
    specsEn: 'Polished 316 Stainless • 2 L Reference Mass • Low Emissivity',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.34, 0.28],
  },
  bc_oxygen_bomb: {
    id: 'bc_oxygen_bomb',
    nameAr: 'جسم القنبلة الأوكسجينية والغطاء المسنن وصمام الغاز',
    nameEn: 'Oxygen Bomb Body, Knurled Cap & Gas Valve',
    roleAr:
      'وعاء ضغط فولاذي سميك الجدران يتحمل احتراقاً كاملاً تحت ضغط أكسجين 30 bar مع غطاء حلزوني محكم وصمام تعبئة وتنفيس.',
    roleEn:
      'Heavy-wall corrosion-resistant pressure vessel engineered for complete sample combustion at 30 bar O₂ with a knurled lock ring and valve.',
    specsAr: 'فولاذ مقاوم للضغط • تشغيل 30 bar O₂ • صمام إبرة مزدوج',
    specsEn: '30 bar O₂ Rated • Knurled Screw Cap • Needle Relief Valve',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.52, 0.52],
  },
  bc_crucible_electrodes: {
    id: 'bc_crucible_electrodes',
    nameAr: 'بوتقة العينة وأقطاب وسلك الإشعال',
    nameEn: 'Sample Crucible, Electrodes & Ignition Wire',
    roleAr:
      'تحمل البوتقة قرص العينة أسفل سلك إشعال نيكروم/قطن متصل بقطبين معزولين يطلقان شرارة الاحتراق الكهربائي داخل القنبلة.',
    roleEn:
      'Supports the pelletized sample directly below dual insulated firing electrodes linked by a fine nichrome or cotton fuse ignition wire.',
    specsAr: 'بوتقة بلاتين/فولاذ • قطبان معزولان • سلك إشعال معاير',
    specsEn: 'Alloy Crucible • Twin Insulated Electrodes • Calibrated Fuse',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.88, 0.52],
  },
  bc_o2_terminal: {
    id: 'bc_o2_terminal',
    nameAr: 'وحدة تعبئة الأكسجين وشاشة التحكم (MJ/kg)',
    nameEn: 'O₂ Filling Port & Touchscreen Terminal',
    roleAr:
      'توفر مدخل تعبئة الأكسجين المنظّم على الجانب مع شاشة لمس أمامية تعرض منحنى الارتفاع الحراري ΔT وصافي القيمة الحرارية MJ/kg.',
    roleEn:
      'Combines the regulated side oxygen-filling manifold with the angled touchscreen displaying live ΔT rise and calculated MJ/kg calorific value.',
    specsAr: 'منفذ O₂ بضغط 30 bar • شاشة ΔT / MJ/kg • حساب تلقائي',
    specsEn: '30 bar O₂ Port • ΔT & MJ/kg Display • Auto Calculation',
    accentHex: '#0284C7',
    explodeOffset: [0.52, 0.14, 0.36],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 1.24, 2.8],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createCalorimeterScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 240);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 224);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(20, 20, 10, 200);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('ISOPERIBOL CALORIMETER', 44, 48);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 54px ui-monospace, monospace';
    ctx.fillText('28.64', 44, 118);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('MJ/kg', 238, 116);

    // Classic adiabatic temperature rise step curve
    ctx.beginPath();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.moveTo(350, 150);
    ctx.lineTo(385, 148);
    ctx.lineTo(410, 82);
    ctx.lineTo(435, 62);
    ctx.lineTo(484, 62);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 22px ui-monospace, monospace';
    ctx.fillText('ΔT = +2.841 °C   O₂ 30 bar', 44, 196);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_bomb_calorimeter_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.36, metalness: 0.16 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.92 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.55 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.22, metalness: 0.85 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.36,
    roughness: 0.08,
    depthWrite: false,
  });

  // 1. ISOPERIBOL WATER-JACKET CABINET (FIXED)
  const cab = new THREE.Group();
  const footH = 0.04;
  const footGeo = new THREE.CylinderGeometry(0.058, 0.066, footH, 12);
  [
    [-0.50, -0.36],
    [0.50, -0.36],
    [-0.50, 0.36],
    [0.50, 0.36],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, rubberMat);
    f.position.set(fx, footH / 2, fz);
    cab.add(f);
  });

  const mainBox = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.72, 0.92), bodyMat);
  mainBox.position.set(-0.04, footH + 0.36, 0);
  const topDeck = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.06, 0.94), steelMat);
  topDeck.position.set(-0.04, footH + 0.73, 0);
  const accentBar = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.04, 0.96), tealMat);
  accentBar.position.set(-0.04, footH + 0.14, 0);
  const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.12, 0.92), navyMat);
  baseTrim.position.set(-0.04, footH + 0.06, 0);

  // Recessed circular well collar on top deck
  const wellCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.05, 28), navyMat);
  wellCollar.position.set(-0.14, footH + 0.77, -0.02);
  const wellDark = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 24), rubberMat);
  wellDark.position.set(-0.14, footH + 0.785, -0.02);

  cab.add(mainBox, topDeck, accentBar, baseTrim, wellCollar, wellDark);
  registerInstrumentPart(root, cab, partsMeta.bc_water_jacket, handles);

  // 2. JACKET LID, STIRRER & PRECISION THERMOMETER (+Y, -Z)
  const lidGroup = new THREE.Group();
  const lx = -0.14;
  const lz = -0.02;
  const lidDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.32, 0.07, 26), navyMat);
  lidDisc.position.set(lx, footH + 0.82, lz);
  const hingeRear = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.12), slateMat);
  hingeRear.position.set(lx, footH + 0.80, -0.34);
  const stirMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.072, 0.14, 16), slateMat);
  stirMotor.position.set(lx - 0.15, footH + 0.92, lz - 0.06);
  const stirShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 10), steelMat);
  stirShaft.position.set(lx - 0.15, footH + 0.70, lz - 0.06);
  const thermProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.26, 10), tealMat);
  thermProbe.position.set(lx + 0.15, footH + 0.72, lz - 0.04);
  const thermHead = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.06, 12), tealMat);
  thermHead.position.set(lx + 0.15, footH + 0.88, lz - 0.04);
  lidGroup.add(lidDisc, hingeRear, stirMotor, stirShaft, thermProbe, thermHead);
  registerInstrumentPart(root, lidGroup, partsMeta.bc_jacket_lid, handles);

  // 3. STAINLESS-STEEL INNER CALORIMETER BUCKET (+Y, +Z)
  const bucketGroup = new THREE.Group();
  const bucketOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.225, 0.34, 24, 1, true), steelMat);
  bucketOuter.position.set(lx, footH + 0.62, lz);
  const bucketRim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.014, 8, 26), steelMat);
  bucketRim.rotation.x = Math.PI / 2;
  bucketRim.position.set(lx, footH + 0.79, lz);
  const bucketWater = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.215, 0.26, 22), waterMat);
  bucketWater.position.set(lx, footH + 0.60, lz);
  bucketGroup.add(bucketOuter, bucketRim, bucketWater);
  registerInstrumentPart(root, bucketGroup, partsMeta.bc_inner_bucket, handles);

  // 4. OXYGEN BOMB BODY, KNURLED CAP & GAS VALVE (HERO, +Y, +Z)
  const bombGroup = new THREE.Group();
  const bombBody = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.26, 24), steelMat);
  bombBody.position.set(lx, footH + 0.62, lz);
  const bombBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.105, 0.04, 20), steelMat);
  bombBottom.position.set(lx, footH + 0.48, lz);
  const knurledCap = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.142, 0.065, 18), slateMat);
  knurledCap.position.set(lx, footH + 0.77, lz);
  const tealSeal = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.01, 8, 22), tealMat);
  tealSeal.rotation.x = Math.PI / 2;
  tealSeal.position.set(lx, footH + 0.738, lz);
  // Twin gas needle valves on top of cap
  [-0.05, 0.05].forEach((ox) => {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.06, 10), goldMat);
    stem.position.set(lx + ox, footH + 0.82, lz);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.016, 12), tealMat);
    wheel.position.set(lx + ox, footH + 0.855, lz);
    bombGroup.add(stem, wheel);
  });
  bombGroup.add(bombBody, bombBottom, knurledCap, tealSeal);
  registerInstrumentPart(root, bombGroup, partsMeta.bc_oxygen_bomb, handles);

  // 5. SAMPLE CRUCIBLE, ELECTRODES & IGNITION WIRE (+Y above bomb)
  const igGroup = new THREE.Group();
  const crucible = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.032, 0.06, 16), goldMat);
  crucible.position.set(lx, footH + 0.61, lz);
  const pellet = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 12), rubberMat);
  pellet.position.set(lx, footH + 0.642, lz);
  // Twin ignition electrodes dropping down to crucible
  [-0.048, 0.048].forEach((ox) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.16, 8), steelMat);
    rod.position.set(lx + ox, footH + 0.68, lz);
    igGroup.add(rod);
  });
  // Ignition fuse wire arc
  const wireCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(lx - 0.048, footH + 0.645, lz),
    new THREE.Vector3(lx, footH + 0.665, lz),
    new THREE.Vector3(lx + 0.048, footH + 0.645, lz),
  ]);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 10, 0.004, 6, false), amberMat);
  igGroup.add(crucible, pellet, wire);
  registerInstrumentPart(root, igGroup, partsMeta.bc_crucible_electrodes, handles);

  // 6. O₂ FILLING PORT & TOUCHSCREEN TERMINAL (+X, +Z)
  const termGroup = new THREE.Group();
  // Front angled touchscreen on right face
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.32, footH + 0.44, 0.48);
  scrPivot.rotation.x = -0.32;
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.30, 0.05), navyMat);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.40, 0.21),
    new THREE.MeshBasicMaterial({ map: createCalorimeterScreenTexture() })
  );
  scrFace.position.set(0, 0.0, 0.028);
  scrPivot.add(scrFrame, scrFace);

  // Side oxygen filling manifold + pressure gauge + braided hose loop
  const portBlock = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.22, 0.24), slateMat);
  portBlock.position.set(0.62, footH + 0.44, -0.02);
  const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.04, 18), steelMat);
  gauge.rotation.z = Math.PI / 2;
  gauge.position.set(0.68, footH + 0.50, -0.02);
  const gaugeFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.056, 16),
    new THREE.MeshBasicMaterial({ color: 0xf8fafc })
  );
  gaugeFace.rotation.y = Math.PI / 2;
  gaugeFace.position.set(0.702, footH + 0.50, -0.02);
  const o2HoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.64, footH + 0.36, 0.04),
    new THREE.Vector3(0.74, footH + 0.26, 0.14),
    new THREE.Vector3(0.66, footH + 0.16, 0.0),
  ]);
  const o2Hose = new THREE.Mesh(new THREE.TubeGeometry(o2HoseCurve, 14, 0.014, 8, false), tealMat);

  termGroup.add(scrPivot, portBlock, gauge, gaugeFace, o2Hose);
  registerInstrumentPart(root, termGroup, partsMeta.bc_o2_terminal, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
