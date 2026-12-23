import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  map_main_body: {
    id: 'map_main_body',
    nameAr: 'الهيكل الرئيسي ومقبض الحمل',
    nameEn: 'Main Analyzer Body & Handle',
    roleAr:
      'غلاف مكتبي محمول ومدوّر الحواف يحمي الحساسات الغازية الحساسة ويتيح نقله بسهولة بين خطوط التعبئة الغذائية ومختبرات ضبط الجودة.',
    roleEn:
      'Compact rounded-edge portable enclosure protecting internal gas sensors for effortless transfer between MAP packaging lines and QC benches.',
    specsAr: 'معيار ASTM F2714 • تغليف معدّل جوياً • هيكل خفيف متين',
    specsEn: 'ASTM F2714 • MAP Headspace QA • Portable Body',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  map_touchscreen: {
    id: 'map_touchscreen',
    nameAr: 'شاشة اللمس الرقمية لقراءات O₂ / CO₂ / N₂',
    nameEn: 'Touchscreen Display Panel',
    roleAr:
      'تعرض فوراً نسب الأكسجين وثاني أكسيد الكربون والنيتروجين المتوازن داخل العبوة مع مؤشرات نجاح/فشل مطابقة الحدود المبرمجة.',
    roleEn:
      'Displays instant %O₂, %CO₂, and balanced %N₂ percentages alongside clear pass/fail limit indicators for production-line operators.',
    specsAr: 'عرض O₂% / CO₂% / N₂% • شاشة لمس ملونة • إنذار حدود',
    specsEn: 'O₂ / CO₂ / N₂ Readout • Color Touch UI • Pass/Fail',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.04, 0.54],
  },
  map_pump_filter: {
    id: 'map_pump_filter',
    nameAr: 'مضخة السحب المصغرة ومرشح الجسيمات والرطوبة',
    nameEn: 'Micro Sampling Pump & Hydrophobic Filter',
    roleAr:
      'تسحب حجماً ضئيلاً من غاز العبوة وتصفّيه عبر مرشح كاره للماء لحماية خلايا القياس الداخلية من الرطوبة وفتات الأطعمة.',
    roleEn:
      'Draws a minimal headspace gas volume through a hydrophobic particle filter shielding internal sensors from moisture and crumbs.',
    specsAr: 'مضخة غشائية دقيقة • مرشح 0.45 µm كاره للماء • سحب < 6 mL',
    specsEn: 'Micro Diaphragm Pump • Hydrophobic Filter • < 6 mL Draw',
    accentHex: '#38BDF8',
    explodeOffset: [-0.48, 0.34, 0.08],
  },
  map_o2_sensor: {
    id: 'map_o2_sensor',
    nameAr: 'حجرة حساس الأكسجين (زركونيا / كهروكيميائي)',
    nameEn: 'Zirconia / Electrochemical O₂ Sensor',
    roleAr:
      'تقيس بدقة تراكيز الأكسجين المتبقي حتى مستويات أجزاء من المليون أو النسب المنخفضة لإطالة العمر الافتراضي للأغذية الحساسة للأكسدة.',
    roleEn:
      'Quantifies residual oxygen concentration accurately down to trace levels ensuring effective oxidation control inside sealed packages.',
    specsAr: 'نطاق 0.001–100% O₂ • استجابة سريعة < 4 ثوانٍ',
    specsEn: '0.001–100% O₂ • Rapid < 4 s Response',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.50, 0.0],
  },
  map_co2_bench: {
    id: 'map_co2_bench',
    nameAr: 'حساس الأشعة تحت الحمراء لثاني أكسيد الكربون (NDIR)',
    nameEn: 'NDIR CO₂ Optical Bench',
    roleAr:
      'يقيس تركيز غاز CO₂ بامتصاص الأشعة تحت الحمراء غير المشتّتة عند طول موجي انتقائي 4.26 µm لتثبيت نشاط الميكروبات داخل العبوة.',
    roleEn:
      'Non-dispersive infrared optical cell measuring selective CO₂ absorption at 4.26 µm without cross-sensitivity or frequent drift.',
    specsAr: 'مقعد بصري NDIR 4.26 µm • ثبات طويل الأمد • 0–100% CO₂',
    specsEn: 'NDIR 4.26 µm Cell • Drift-Free • 0–100% CO₂',
    accentHex: '#14B8A6',
    explodeOffset: [0.44, 0.36, 0.06],
  },
  map_needle_pack: {
    id: 'map_needle_pack',
    nameAr: 'خرطوم السحب وإبرة الفحص وعبوة MAP التجريبية',
    nameEn: 'Sampling Needle, Tubing & Mock MAP Pack',
    roleAr:
      'تخترق الإبرة المحمية الحاجز اللاصق المرن (Septum) على سطح العبوة الغذائية لسحب الغاز دون إحداث تسرب هواء خارجي.',
    roleEn:
      'Needle probe pierces the adhesive foam septum patch on the sealed food tray to draw headspace gas without ambient air leakage.',
    specsAr: 'إبرة فولاذية بواقي • ملصق Septum • عبوة اختبار مرجعية',
    specsEn: 'Guarded Needle • Foam Septum Pad • Mock MAP Tray',
    accentHex: '#0284C7',
    explodeOffset: [0.46, 0.08, 0.42],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.9, 1.12, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createMapScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 240);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(18, 18, 12, 220);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('MAP GAS ANALYZER • PASS', 44, 48);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 48px ui-monospace, monospace';
    ctx.fillText('O₂   0.42%', 44, 114);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('CO₂ 34.80%', 44, 174);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('N₂ BAL: 64.78%   •  ASTM F2714', 44, 224);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_headspace_gas_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xeef2f6, roughness: 0.34, metalness: 0.12 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.24 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const packMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.54, roughness: 0.16 });

  const footH = 0.04;

  // 1. MAIN ANALYZER BODY & CARRY HANDLE (FIXED)
  const body = new THREE.Group();
  [
    [-0.50, -0.32],
    [0.24, -0.32],
    [-0.50, 0.32],
    [0.24, 0.32],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.058, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    body.add(f);
  });

  const bx = -0.14;
  const mainBox = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.56, 0.72), bodyMat);
  mainBox.position.set(bx, footH + 0.28, -0.02);
  // Rounded navy shoulder & teal rim
  const topCurve = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.96, 18), navyMat);
  topCurve.rotation.z = Math.PI / 2;
  topCurve.position.set(bx, footH + 0.52, -0.16);
  const accentBand = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.036, 0.74), tealMat);
  accentBand.position.set(bx, footH + 0.12, -0.02);
  // Carrying handle on rear top
  const hLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.06), slateMat);
  hLeft.position.set(bx - 0.24, footH + 0.68, -0.22);
  const hRight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.06), slateMat);
  hRight.position.set(bx + 0.24, footH + 0.68, -0.22);
  const hBar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.54, 12), navyMat);
  hBar.rotation.z = Math.PI / 2;
  hBar.position.set(bx, footH + 0.75, -0.22);
  body.add(mainBox, topCurve, accentBand, hLeft, hRight, hBar);
  registerInstrumentPart(root, body, partsMeta.map_main_body, handles);

  // 2. FRONT TOUCHSCREEN PANEL (+Z)
  const scrPivot = new THREE.Group();
  scrPivot.position.set(bx, footH + 0.34, 0.36);
  scrPivot.rotation.x = -0.32;
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.38, 0.05), navyMat);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.30),
    new THREE.MeshBasicMaterial({ map: createMapScreenTexture() })
  );
  scrFace.position.set(0, 0, 0.028);
  scrPivot.add(scrFrame, scrFace);
  registerInstrumentPart(root, scrPivot, partsMeta.map_touchscreen, handles);

  // 3. MICRO SAMPLING PUMP & HYDROPHOBIC FILTER (-X, +Y)
  const pumpGroup = new THREE.Group();
  const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.18, 16), slateMat);
  pump.rotation.z = Math.PI / 2;
  pump.position.set(bx - 0.28, footH + 0.34, -0.02);
  const filter = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.055, 14), bodyMat);
  filter.rotation.z = Math.PI / 2;
  filter.position.set(bx - 0.28, footH + 0.46, 0.06);
  const fBand = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.018, 14), tealMat);
  fBand.rotation.z = Math.PI / 2;
  fBand.position.set(bx - 0.28, footH + 0.46, 0.06);
  pumpGroup.add(pump, filter, fBand);
  registerInstrumentPart(root, pumpGroup, partsMeta.map_pump_filter, handles);

  // 4. ZIRCONIA / ELECTROCHEMICAL O₂ SENSOR (+Y)
  const o2Group = new THREE.Group();
  const o2Can = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.18, 18), amberMat);
  o2Can.position.set(bx, footH + 0.42, -0.02);
  const o2Cap = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.05, 16), steelMat);
  o2Cap.position.set(bx, footH + 0.53, -0.02);
  o2Group.add(o2Can, o2Cap);
  registerInstrumentPart(root, o2Group, partsMeta.map_o2_sensor, handles);

  // 5. NDIR CO₂ OPTICAL BENCH (+X, +Y)
  const co2Group = new THREE.Group();
  const cellTube = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.28, 16), steelMat);
  cellTube.rotation.x = Math.PI / 2;
  cellTube.position.set(bx + 0.26, footH + 0.36, -0.02);
  const srcEnd = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.06), tealMat);
  srcEnd.position.set(bx + 0.26, footH + 0.36, -0.17);
  const detEnd = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.06), navyMat);
  detEnd.position.set(bx + 0.26, footH + 0.36, 0.13);
  co2Group.add(cellTube, srcEnd, detEnd);
  registerInstrumentPart(root, co2Group, partsMeta.map_co2_bench, handles);

  // 6. SAMPLING NEEDLE, TUBING & MOCK MAP FOOD PACK (+X, +Z)
  const packGroup = new THREE.Group();
  const tray = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.36), packMat);
  tray.position.set(0.58, footH + 0.04, 0.10);
  const trayRim = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.022, 0.38), tealMat);
  trayRim.position.set(0.58, footH + 0.125, 0.10);
  // White circular foam septum sticker on top film
  const septum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.012, 16),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 })
  );
  septum.position.set(0.58, footH + 0.142, 0.10);
  // Sampling needle probe & ergonomic handle poised right above septum
  const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.004, 0.14, 8), steelMat);
  needle.position.set(0.58, footH + 0.21, 0.10);
  const probeGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.02, 0.18, 12), tealMat);
  probeGrip.position.set(0.58, footH + 0.34, 0.10);
  // Curved sampling line linking analyzer right port to needle probe
  const lineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.34, footH + 0.34, 0.0),
    new THREE.Vector3(0.48, footH + 0.46, 0.04),
    new THREE.Vector3(0.58, footH + 0.44, 0.10),
  ]);
  const tubing = new THREE.Mesh(new THREE.TubeGeometry(lineCurve, 14, 0.009, 8, false), rubberMat);
  packGroup.add(tray, trayRim, septum, needle, probeGrip, tubing);
  registerInstrumentPart(root, packGroup, partsMeta.map_needle_pack, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
