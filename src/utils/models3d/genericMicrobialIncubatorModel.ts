import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  inc_cabinet_chamber: {
    id: 'inc_cabinet_chamber',
    nameAr: 'الهيكل المعزول وحجرة التحضين الداخلية',
    nameEn: 'Insulated Cabinet & Stainless Chamber',
    roleAr:
      'حاضنة ميكروبية رأسية بجدران معزولة وغرفة داخلية من الفولاذ المقاوم للصدأ تمنع التذبذب الحراري بين نطاقَي البكتيريا والفطريات.',
    roleEn:
      'Upright insulated incubator housing a welded stainless steel chamber designed for stable bacterial (30–35 °C) and fungal (20–25 °C) incubation.',
    specsAr: 'هيكل أبيض/كحلي • حجرة من الفولاذ المقاوم للصدأ • لمسة تبريد فيروزية',
    specsEn: 'Insulated Shell • Stainless Interior • Dual-Range',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  inc_dual_doors: {
    id: 'inc_dual_doors',
    nameAr: 'الباب الخارجي والباب الزجاجي الداخلي للمراقبة',
    nameEn: 'Outer Insulated Door & Inner Glass Door',
    roleAr:
      'نظام بابين متكامل: باب خارجي معزول محكم وباب داخلي زجاجي شفاف يتيح فحص أطباق بتري دون فقدان الحرارة أو الرطوبة.',
    roleEn:
      'Dual-door seal: insulated outer cabinet door opening onto a transparent inner glass viewing door protecting chamber temperature during checks.',
    specsAr: 'باب خارجي معزول • باب داخلي زجاجي • حشية محكمة',
    specsEn: 'Outer Insulated Door • Inner Glass Viewing Door',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.24],
  },
  inc_shelves_dishes: {
    id: 'inc_shelves_dishes',
    nameAr: 'الرفوف الشبكية وأطباق بتري المقلوبة',
    nameEn: 'Perforated Shelves & Inverted Petri Dishes',
    roleAr:
      'ثلاثة رفوف معدنية مثقبة محمّلة بأطباق بتري مقلوبة (مرمزة لونياً: أزرق للبكتيريا وأخضر/عنبري للفطريات) لمنع تقطر البخار على المستعمرات.',
    roleEn:
      'Three perforated stainless shelves stocked with inverted color-coded Petri dishes (bacterial and fungal media) minimizing condensation drip.',
    specsAr: '3 رفوف مثقبة • أطباق بتري مقلوبة • ترميز لوني',
    specsEn: '3 Perforated Shelves • Inverted Dishes • Color-Coded',
    accentHex: '#0D9488',
    explodeOffset: [-0.20, 0.02, 0.20],
  },
  inc_cooling_fan: {
    id: 'inc_cooling_fan',
    nameAr: 'وحدة التبريد/التسخين ومروحة التوزيع الهوائي',
    nameEn: 'Peltier/Compressor Cooling Unit, Heater & Fan',
    roleAr:
      'وحدة تحكم حراري مزدوجة (تبريد وتدفئة) مع مروحة توزيع هواء لطيف تحافظ على تجانس الحرارة في كامل الحجرة المبردة.',
    roleEn:
      'Integrated Peltier/compressor cooling and heating assembly paired with a low-vibration circulation fan maintaining uniform chamber temperature.',
    specsAr: 'تبريد + تسخين • توزيع هوائي متجانس • انحراف ±0.2 °C',
    specsEn: 'Cooling + Heating Unit • Gentle Circulation Fan',
    accentHex: '#06B6D4',
    explodeOffset: [0.20, 0.12, -0.02],
  },
  inc_pid_controller: {
    id: 'inc_pid_controller',
    nameAr: 'لوحة التحكم الرقمية ومسبار الحرارة Pt100',
    nameEn: 'Digital PID Controller & Temp Sensor — 30–35 °C / 20–25 °C',
    roleAr:
      'لوحة تحكم علوية مع مسبار Pt100 تعرض درجة الحرارة الفعلية (32.5 °C / 22.5 °C) وحالة التبريد ومؤقت التحضين.',
    roleEn:
      'Top digital PID controller and Pt100 probe displaying active bacterial/fungal setpoint (32.5 °C / 22.5 °C) and cooling indicator.',
    specsAr: '32.5 °C / 22.5 °C • وضع Cooling • مسبار Pt100',
    specsEn: '32.5 °C / 22.5 °C • Cooling Mode • Pt100 Probe',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.18, 0.08],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.88, 3.12],
  fovDeg: 36,
  targetHeightFill: 0.67,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createIncubatorScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 132);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('32.5°C', 24, 68);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('/ 22.5°C', 202, 66);

    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('● COOLING ACTIVE  •  TSB / SDA', 24, 114);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_microbial_incubator_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xecf1f7, roughness: 0.28, metalness: 0.22 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.40 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.18, metalness: 0.88 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const coolBlueMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.26, metalness: 0.22 });
  const greenDishMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.38, metalness: 0.08 });
  const amberDishMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.38, metalness: 0.08 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const footH = 0.036;
  const cabW = 0.62;
  const cabH = 0.72;
  const cabD = 0.50;
  const bodyBaseY = footH + 0.04;

  // 1. INSULATED CABINET & STAINLESS CHAMBER (FIXED)
  const cabGroup = new THREE.Group();
  [
    [-0.25, -0.19],
    [0.25, -0.19],
    [-0.25, 0.19],
    [0.25, 0.19],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.042, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    cabGroup.add(f);
  });

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.048, cabD), navyMat);
  plinth.position.set(0, footH + 0.024, 0);
  // Open front insulated cavity
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(cabW, cabH, 0.06), bodyWhite);
  backWall.position.set(0, bodyBaseY + cabH / 2, -cabD / 2 + 0.03);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.055, cabH, cabD), bodyWhite);
  leftWall.position.set(-cabW / 2 + 0.028, bodyBaseY + cabH / 2, 0);
  const rightWall = leftWall.clone();
  rightWall.position.x = cabW / 2 - 0.028;
  const topWall = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.055, cabD), bodyWhite);
  topWall.position.set(0, bodyBaseY + cabH - 0.028, 0);

  // Stainless inner liner floor & side guides
  const innerFloor = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.11, 0.028, cabD - 0.08), steelMat);
  innerFloor.position.set(0, bodyBaseY + 0.02, 0.01);
  // Cool teal/blue perimeter accent strip
  const coolTrim = new THREE.Mesh(new THREE.BoxGeometry(cabW + 0.012, 0.022, cabD + 0.012), coolBlueMat);
  coolTrim.position.set(0, bodyBaseY + 0.015, 0);

  cabGroup.add(plinth, backWall, leftWall, rightWall, topWall, innerFloor, coolTrim);
  registerInstrumentPart(root, cabGroup, partsMeta.inc_cabinet_chamber, handles);

  // 2. OUTER INSULATED DOOR & INNER GLASS DOOR (+Z)
  const doorGroup = new THREE.Group();
  // Inner transparent glass viewing door
  const innerGlass = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.12, cabH - 0.12, 0.016), glassMat);
  innerGlass.position.set(0, bodyBaseY + cabH / 2, cabD / 2 - 0.012);
  const innerFrame = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.10, 0.022, 0.024), tealMat);
  innerFrame.position.set(0, bodyBaseY + cabH - 0.06, cabD / 2 - 0.012);
  // Outer insulated door shifted slightly forward when assembled
  const outerDoor = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.03, cabH - 0.05, 0.044), bodyWhite);
  outerDoor.position.set(0, bodyBaseY + cabH / 2, cabD / 2 + 0.034);
  const winCut = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.048), glassMat);
  winCut.position.set(0, bodyBaseY + cabH / 2 + 0.02, cabD / 2 + 0.036);
  const winRim = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.45, 0.016), navyMat);
  winRim.position.set(0, bodyBaseY + cabH / 2 + 0.02, cabD / 2 + 0.056);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.22, 0.032), tealMat);
  handle.position.set(cabW / 2 - 0.068, bodyBaseY + cabH / 2, cabD / 2 + 0.068);

  doorGroup.add(innerGlass, innerFrame, outerDoor, winCut, winRim, handle);
  registerInstrumentPart(root, doorGroup, partsMeta.inc_dual_doors, handles);

  // 3. PERFORATED SHELVES & INVERTED PETRI DISHES (-X, +Z)
  const shelfGroup = new THREE.Group();
  const shelfYs = [bodyBaseY + 0.18, bodyBaseY + 0.36, bodyBaseY + 0.54];
  const dishColors = [coolBlueMat, greenDishMat, amberDishMat];
  shelfYs.forEach((sy, si) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.16, 0.014, cabD - 0.14), steelMat);
    shelf.position.set(0, sy, 0.01);
    shelfGroup.add(shelf);
    [-0.13, 0.0, 0.13].forEach((dx) => {
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.020, 16), dishColors[si]);
      dish.position.set(dx, sy + 0.018, 0.02);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.008, 16), glassMat);
      lid.position.set(dx, sy + 0.010, 0.02);
      shelfGroup.add(dish, lid);
    });
  });
  registerInstrumentPart(root, shelfGroup, partsMeta.inc_shelves_dishes, handles);

  // 4. PELTIER/COMPRESSOR COOLING UNIT, HEATER & FAN (+X, +Y)
  const coolGroup = new THREE.Group();
  const fanPlate = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.18, cabH - 0.18, 0.022), slateMat);
  fanPlate.position.set(0, bodyBaseY + cabH / 2, -cabD / 2 + 0.085);
  const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.024, 18), coolBlueMat);
  fanHub.rotation.x = Math.PI / 2;
  fanHub.position.set(0, bodyBaseY + cabH / 2, -cabD / 2 + 0.105);
  const compUnit = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.14), navyMat);
  compUnit.position.set(0.16, bodyBaseY + 0.18, -cabD / 2 - 0.04);
  coolGroup.add(fanPlate, fanHub, compUnit);
  registerInstrumentPart(root, coolGroup, partsMeta.inc_cooling_fan, handles);

  // 5. DIGITAL PID CONTROLLER & TEMP SENSOR (+Y)
  const uiGroup = new THREE.Group();
  const topBox = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.14, cabD), navyMat);
  topBox.position.set(0, bodyBaseY + cabH + 0.07, 0);
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(cabW + 0.01, 0.018, cabD + 0.01), tealMat);
  topCap.position.set(0, bodyBaseY + cabH + 0.14, 0);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.11),
    new THREE.MeshBasicMaterial({ map: createIncubatorScreenTexture() })
  );
  lcd.position.set(0, bodyBaseY + cabH + 0.072, cabD / 2 + 0.006);
  // Pt100 sensor rod protruding inside top ceiling
  const pt100 = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.12, 8), steelMat);
  pt100.position.set(-0.18, bodyBaseY + cabH - 0.07, -0.06);

  uiGroup.add(topBox, topCap, lcd, pt100);
  registerInstrumentPart(root, uiGroup, partsMeta.inc_pid_controller, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
