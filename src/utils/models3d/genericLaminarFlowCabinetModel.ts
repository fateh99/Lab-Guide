import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  laf_shell_stand: {
    id: 'laf_shell_stand',
    nameAr: 'الهيكل الخارجي وإطار الحامل السفلي وحجرة الفولاذ المقاوم للصدأ',
    nameEn: 'Cabinet Shell, Support Stand & Stainless Interior',
    roleAr:
      'محطة أمان حيوي Class II A2 قائمة على حامل معدني متين بإطار كحلي ولمسة فيروزية وحجرة عمل داخلية من الفولاذ غير القابل للصدأ.',
    roleEn:
      'Iconic Class II A2 biosafety cabinet resting on a compact tubular support stand, framing a welded 304 stainless steel interior work zone.',
    specsAr: 'كابينة Class II A2 • حجرة فولاذ 304 • حامل متين',
    specsEn: 'Class II A2 Shell • 304 Stainless Bay • Support Stand',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  laf_glass_sash: {
    id: 'laf_glass_sash',
    nameAr: 'اللوح الزجاجي المنزلق الأمامي المائل',
    nameEn: 'Counterbalanced Sliding Glass Sash',
    roleAr:
      'واجهة زجاجية مائلة مقوّاة منزلقة عمودياً لضبط فتحة العمل الآمنة وتأمين حاجز هوائي يحمي المشغّل والعينة والبيئة معاً.',
    roleEn:
      'Sloped tempered safety-glass sliding sash balanced at the certified working opening height to protect operator, product, and room.',
    specsAr: 'زجاج مقوّى منزلق • إنذار ارتفاع الفتحة • رؤية كاملة',
    specsEn: 'Counterbalanced Sash • Safety Tempered Glass • Sloped',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.24],
  },
  laf_work_deck: {
    id: 'laf_work_deck',
    nameAr: 'سطح العمل المثقّب وأطباق بتري وحامل الماصات',
    nameEn: 'Perforated Work Deck, Petri Dishes & Pipette Rack',
    roleAr:
      'صينية عمل من الفولاذ المقاوم للصدأ بشبكة سحب هواء أمامية وخلفية تحمل أطباق بتري للزرع الميكروبي وحامل ماصات مخبرية معقمة.',
    roleEn:
      'Removable perforated stainless work tray with front/rear return grilles holding agar Petri dishes and a compact pipette stand.',
    specsAr: 'شبكة هواء أمامية/خلفية • أطباق بتري • حامل ماصات',
    specsEn: 'Perforated Tray • Petri Dishes • Pipette Stand',
    accentHex: '#0D9488',
    explodeOffset: [-0.18, 0.02, 0.20],
  },
  laf_hepa_filters: {
    id: 'laf_hepa_filters',
    nameAr: 'مرشح HEPA H14 الرئيسي للتدفق السفلي ومرشح العادم',
    nameEn: 'Supply & Exhaust HEPA H14 Filters',
    roleAr:
      'مرشحا HEPA H14 بكفاءة احتجاز 99.995% لتوفير تدفق هواء صفائحي رأسي نقي فوق منطقة العمل وترشيح كامل للهواء العائد والمطروح.',
    roleEn:
      'Dual pleated HEPA H14 filters (99.995% efficiency at MPPS) generating clean laminar downflow and scrubbed sterile room exhaust.',
    specsAr: 'كفاءة 99.995% MPPS • HEPA H14 • تغذية + عادم',
    specsEn: '99.995% HEPA H14 • Downflow + Exhaust Filters',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.18, -0.02],
  },
  laf_lights_uv: {
    id: 'laf_lights_uv',
    nameAr: 'وحدة الإضاءة LED ومصباح التعقيم بالأشعة فوق البنفسجية',
    nameEn: 'LED Work Light & UV-C Germicidal Tube',
    roleAr:
      'شريط إضاءة LED أبيض ناعم يوفّر وضوحاً عالياً على سطح العمل، إلى جانب أنبوب تعقيم UV-C (254 nm) لتقليل الحمل الميكروبي بين الجلسات.',
    roleEn:
      'Soft overhead white LED work luminaire paired with an interlocked 254 nm UV-C germicidal lamp for surface sanitization between runs.',
    specsAr: 'إضاءة LED ناعمة • لمبة UV-C 254 nm • قفل أمان',
    specsEn: 'Soft LED Bar • 254 nm UV-C Tube • Interlocked',
    accentHex: '#6366F1',
    explodeOffset: [0.18, 0.12, 0.04],
  },
  laf_control_plenum: {
    id: 'laf_control_plenum',
    nameAr: 'لوحة التحكم العلوية ومروحة الدفع',
    nameEn: 'Control Panel & Blower Plenum — 0.45 / 0.36 m/s',
    roleAr:
      'وحدة التحكم الرقمية ومروحة الدفع العلوية لكابينة BSC Class II A2 التي تراقب سرعة السحب الأمامي (0.45 m/s Inflow؛ الحد الأدنى ≥ 0.40 m/s في EN 12469 و ≥ 0.50 m/s في NSF/ANSI 49) والتدفق السفلي (0.36 m/s Downflow)، علماً أن سرعة التدفق الصفائحي في كابينة LAF هي 0.45 m/s (±20%).',
    roleEn:
      'Upper angled control fascia and EC blower plenum for BSC Class II A2 displaying inflow (0.45 m/s; min ≥ 0.40 m/s under EN 12469 / ≥ 0.50 m/s under NSF/ANSI 49) and downflow (0.36 m/s) velocities (whereas LAF unidirectional flow is 0.45 m/s ±20%).',
    specsAr: 'Inflow 0.45 m/s • Downflow 0.36 m/s • EN 12469',
    specsEn: 'Inflow 0.45 m/s • Downflow 0.36 m/s • EN 12469 / EC Blower',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.14, 0.20],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.78, 0.88, 3.16],
  fovDeg: 36,
  targetHeightFill: 0.67,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createLafScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 132);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('0.45 m/s IN', 24, 62);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('0.36 m/s DN', 268, 62);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● HEPA H14 OK  •  BSC CLASS II A2', 24, 110);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_laminar_flow_cabinet_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xecf1f7, roughness: 0.28, metalness: 0.22 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.20, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const hepaMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.72, metalness: 0.04 });
  const agarMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.42, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  // Soft LED work light & faint UV-C blue tube (NO Bloom)
  const ledWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xe0f2fe,
    emissiveIntensity: 0.70,
    roughness: 0.2,
  });
  const uvBlueMat = new THREE.MeshStandardMaterial({
    color: 0x818cf8,
    emissive: 0x4f46e5,
    emissiveIntensity: 0.72,
    roughness: 0.2,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.30,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const footH = 0.028;
  const standH = 0.22; // kept compact for balanced mobile framing
  const cabBaseY = footH + standH; // 0.248
  const cabW = 0.94;
  const workH = 0.44;
  const cabD = 0.48;

  // 1. CABINET SHELL, SUPPORT STAND & STAINLESS INTERIOR (FIXED)
  const shellGroup = new THREE.Group();
  [
    [-0.41, -0.19],
    [0.41, -0.19],
    [-0.41, 0.19],
    [0.41, 0.19],
  ].forEach(([lx, lz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, footH, 12), rubberMat);
    foot.position.set(lx, footH / 2, lz);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.042, standH, 0.042), navyMat);
    leg.position.set(lx, footH + standH / 2, lz);
    shellGroup.add(foot, leg);
  });
  // Lower tubular crossbars
  const barL = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, 0.38), slateMat);
  barL.position.set(-0.41, footH + 0.07, 0);
  const barR = barL.clone();
  barR.position.x = 0.41;
  const barBack = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.032, 0.032), slateMat);
  barBack.position.set(0, footH + 0.07, -0.19);

  // Lower deck pan supporting stainless work chamber
  const deckBase = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.068, cabD), navyMat);
  deckBase.position.set(0, cabBaseY + 0.034, 0);
  const tealBaseTrim = new THREE.Mesh(new THREE.BoxGeometry(cabW + 0.01, 0.018, cabD + 0.01), tealMat);
  tealBaseTrim.position.set(0, cabBaseY + 0.066, 0);

  // Side walls & back wall framing open work bay
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(cabW, workH, 0.055), bodyWhite);
  backWall.position.set(0, cabBaseY + 0.068 + workH / 2, -cabD / 2 + 0.028);
  const backLiner = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.12, workH - 0.04, 0.02), steelMat);
  backLiner.position.set(0, cabBaseY + 0.068 + workH / 2, -cabD / 2 + 0.065);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.055, workH, cabD), bodyWhite);
  sideL.position.set(-cabW / 2 + 0.028, cabBaseY + 0.068 + workH / 2, 0);
  const sideR = sideL.clone();
  sideR.position.x = cabW / 2 - 0.028;

  // Rear grille louver strip
  for (let i = 0; i < 3; i++) {
    const g = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.18, 0.012, 0.01), navyMat);
    g.position.set(0, cabBaseY + 0.12 + i * 0.024, -cabD / 2 + 0.078);
    shellGroup.add(g);
  }

  // Ceiling slab under upper blower hood
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.032, cabD), steelMat);
  ceil.position.set(0, cabBaseY + 0.068 + workH, 0);

  shellGroup.add(barL, barR, barBack, deckBase, tealBaseTrim, backWall, backLiner, sideL, sideR, ceil);
  registerInstrumentPart(root, shellGroup, partsMeta.laf_shell_stand, handles);

  // 2. COUNTERBALANCED SLIDING GLASS SASH (+Z)
  const sashGroup = new THREE.Group();
  const sashPivot = new THREE.Group();
  sashPivot.position.set(0, cabBaseY + 0.34, cabD / 2 - 0.02);
  sashPivot.rotation.x = 0.08;
  const sashGlass = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.13, 0.28, 0.016), glassMat);
  const sashFrameB = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.11, 0.024, 0.026), tealMat);
  sashFrameB.position.set(0, -0.14, 0);
  const sashHandle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.018, 0.034), steelMat);
  sashHandle.position.set(0, -0.14, 0.024);
  sashPivot.add(sashGlass, sashFrameB, sashHandle);
  sashGroup.add(sashPivot);
  registerInstrumentPart(root, sashGroup, partsMeta.laf_glass_sash, handles);

  // 3. PERFORATED WORK DECK, PETRI DISHES & PIPETTE RACK (-X, +Z)
  const workGroup = new THREE.Group();
  const wY = cabBaseY + 0.082;
  const tray = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.14, 0.018, cabD - 0.12), steelMat);
  tray.position.set(0, wY, 0.02);
  // 3 agar Petri dishes
  [-0.18, -0.05, 0.08].forEach((px, i) => {
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.018, 18), glassMat);
    dish.position.set(px, wY + 0.018, 0.04 + (i % 2) * 0.04);
    const agar = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.008, 16), agarMat);
    agar.position.set(px, wY + 0.014, 0.04 + (i % 2) * 0.04);
    workGroup.add(dish, agar);
  });
  // Compact pipette rack stand
  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.016, 0.09), navyMat);
  rackBase.position.set(0.24, wY + 0.018, 0.02);
  const rackPost = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.16, 0.016), steelMat);
  rackPost.position.set(0.24, wY + 0.098, -0.01);
  const rackArm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.014, 0.048), tealMat);
  rackArm.position.set(0.24, wY + 0.175, 0.01);
  const pipette = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.004, 0.16, 8), bodyWhite);
  pipette.position.set(0.24, wY + 0.105, 0.02);

  workGroup.add(tray, rackBase, rackPost, rackArm, pipette);
  registerInstrumentPart(root, workGroup, partsMeta.laf_work_deck, handles);

  // 4. SUPPLY & EXHAUST HEPA H14 FILTERS (+Y)
  const hepaGroup = new THREE.Group();
  const hoodBaseY = cabBaseY + 0.068 + workH + 0.016;
  const supplyHepa = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.18, 0.075, cabD - 0.14), hepaMat);
  supplyHepa.position.set(0, hoodBaseY + 0.042, 0);
  const supplyFrame = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.16, 0.020, cabD - 0.12), steelMat);
  supplyFrame.position.set(0, hoodBaseY + 0.008, 0);
  // Smaller exhaust HEPA H14 filter cartridge on top right
  const exhaustHepa = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.24), hepaMat);
  exhaustHepa.position.set(0.20, hoodBaseY + 0.155, -0.04);
  const exhaustTrim = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.016, 0.25), tealMat);
  exhaustTrim.position.set(0.20, hoodBaseY + 0.195, -0.04);

  hepaGroup.add(supplyHepa, supplyFrame, exhaustHepa, exhaustTrim);
  registerInstrumentPart(root, hepaGroup, partsMeta.laf_hepa_filters, handles);

  // 5. LED WORK LIGHT & UV-C GERMICIDAL TUBE (+X, +Y)
  const lightGroup = new THREE.Group();
  const ceilY = cabBaseY + 0.068 + workH - 0.026;
  const ledBar = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.24, 0.018, 0.056), ledWhiteMat);
  ledBar.position.set(0, ceilY, 0.10);
  const uvTube = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, cabW - 0.30, 12), uvBlueMat);
  uvTube.rotation.z = Math.PI / 2;
  uvTube.position.set(0, ceilY - 0.01, -0.10);
  lightGroup.add(ledBar, uvTube);
  registerInstrumentPart(root, lightGroup, partsMeta.laf_lights_uv, handles);

  // 6. CONTROL PANEL & BLOWER PLENUM — 0.45 / 0.36 m/s (+Y, +Z)
  const uiGroup = new THREE.Group();
  const plenum = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.16, cabD), bodyWhite);
  plenum.position.set(0, hoodBaseY + 0.13, 0);
  const plenumCap = new THREE.Mesh(new THREE.BoxGeometry(cabW + 0.014, 0.028, cabD + 0.014), navyMat);
  plenumCap.position.set(0, hoodBaseY + 0.215, 0);

  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, hoodBaseY + 0.125, cabD / 2 + 0.012);
  scrPivot.rotation.x = -0.18;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.024), navyMat);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.41, 0.095), new THREE.MeshBasicMaterial({ map: createLafScreenTexture() }));
  lcd.position.set(0, 0, 0.014);
  scrPivot.add(bezel, lcd);

  uiGroup.add(plenum, plenumCap, scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.laf_control_plenum, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
