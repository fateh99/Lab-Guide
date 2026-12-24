import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';
import {
  buildCoolingLouvers,
  buildPeltierArrayGroup,
  create96WellBlockTexture,
} from './ThermalCyclerBaseHelper';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  qpcr_tower_base: {
    id: 'qpcr_tower_base',
    nameAr: 'الهيكل الرئيسي ونظام التهوية الحراري السفلي',
    nameEn: 'Main Tower Housing & Cooling Base',
    roleAr:
      'برج مكعّب حديث بلون كحلي داكن وأبيض مطفي مع شريط إضاءة فيروزي-بنفسجي ناعم ونظام تهوية سفلي عالي الكفاءة لتحقيق استقرار قراءة الفلورة.',
    roleEn:
      'Sleek dark-navy and matte-white cube housing featuring soft teal-violet trim and high-airflow cooling base engineered for optical qPCR stability.',
    specsAr: 'كحلي/أبيض مطفي • إضاءة فيروزية-بنفسجية • تهوية سفلية',
    specsEn: 'Navy/White Cube • Soft Teal-Violet Trim • Cooling Base',
    accentHex: '#6366F1',
    explodeOffset: [0, 0, 0],
  },
  qpcr_heated_lid: {
    id: 'qpcr_heated_lid',
    nameAr: 'الدرج/الغطاء العلوي الحراري ومقبض الإغلاق',
    nameEn: 'Automated Heated Optical Lid & Seal Plate',
    roleAr:
      'غطاء علوي حراري آلي يحكم إغلاق الفيلم البصري اللاصق فوق الصفيحة ويحجب الضوء الخارجي تماماً أثناء قياس التألق الفلوري.',
    roleEn:
      'Automated heated optical sealing lid applying even pressure across the adhesive film while isolating excitation/emission light paths.',
    specsAr: 'إغلاق حراري آلي • عزل تام للضوء المحيط',
    specsEn: 'Automated Heated Optical Lid • Light-Tight Seal',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.22, -0.06],
  },
  qpcr_optical_plate: {
    id: 'qpcr_optical_plate',
    nameAr: 'صفيحة qPCR البصرية ذات الـ 96 بئراً والفيلم اللاصق الشفاف',
    nameEn: 'Optical 96-Well qPCR Plate & Adhesive Film',
    roleAr:
      'صفيحة 96 بئراً بيضاء/شفافة عالية النفاذية مغلفة بفيلم بصري لاصق شفاف لنقل إشارة الفلورة (FAM/HEX/ROX/Cy5) دون تشتيت.',
    roleEn:
      'Optically clear 96-well qPCR plate sealed with high-transmittance adhesive film passing multiplex fluorescence signals cleanly.',
    specsAr: '96 بئراً بصرية • فيلم لاصق شفاف • FAM/HEX/ROX/Cy5',
    specsEn: 'Optical 96-Well Plate • Clear Sealing Film',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.04, 0.22],
  },
  qpcr_thermal_block: {
    id: 'qpcr_thermal_block',
    nameAr: 'الكتلة الحرارية وعناصر Peltier سريعة الاستجابة',
    nameEn: 'High-Ramp-Rate Thermal Block & Peltier Array',
    roleAr:
      'كتلة حرارية دقيقة مدعومة بمصفوفة بلتيير عالية سرعة التبديل لتحقيق دورات تضخيم متجانسة عبر جميع الآبار الـ 96.',
    roleEn:
      'High-ramp-rate silver/aluminum 96-well thermal block powered by a solid-state Peltier array delivering ±0.1 °C uniformity.',
    specsAr: 'استجابة حرارية سريعة • مصفوفة Peltier',
    specsEn: 'High-Ramp Block • Solid-State Peltier Array',
    accentHex: '#06B6D4',
    explodeOffset: [-0.14, 0.14, 0.0],
  },
  qpcr_optical_scanner: {
    id: 'qpcr_optical_scanner',
    nameAr: 'العربة البصرية الماسحة ومصابيح LED وعجلة المرشحات وكاشف CCD/PD',
    nameEn: 'Optical Scanning Head, Filter Wheel & Detector',
    roleAr:
      'رأس بصري ماسح علوي يحوي مصابيح LED متعددة القنوات (FAM / HEX / ROX / Cy5) وعجلة مرشحات وكاشف CCD/PD لرصد التضخيم في الزمن الحقيقي.',
    roleEn:
      'Motorized multi-channel optical shuttle housing excitation LEDs (FAM/HEX/ROX/Cy5), emission filter wheel, and sensitive CCD/PD detector.',
    specsAr: '4 قنوات فلورة • عربة ماسحة • كاشف CCD/PD',
    specsEn: 'Multi-Channel Scanning Head • Filter Wheel • CCD',
    accentHex: '#8B5CF6',
    explodeOffset: [0, 0.26, 0.12],
  },
  qpcr_front_screen: {
    id: 'qpcr_front_screen',
    nameAr: 'شاشة العرض التفاعلية لمنحنيات Ct',
    nameEn: 'Front Touchscreen — Amplification Plot',
    roleAr:
      'شاشة لمس أمامية مائلة تعرض منحنيات التكبير الأسّي في الزمن الحقيقي (Amplification Curves) وقيم عتبة الدورة (Ct).',
    roleEn:
      'Sloped front touchscreen charting live exponential amplification curves, threshold line, and quantified Ct values.',
    specsAr: 'Ct: 21.4 • منحنيات FAM/HEX/ROX/Cy5',
    specsEn: 'Live Amplification Curves • Ct Readout',
    accentHex: '#22C55E',
    explodeOffset: [0.12, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 1.05, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createQpcrScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071324';
    ctx.fillRect(0, 0, 512, 240);
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 224);

    ctx.fillStyle = '#a5b4fc';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('REAL-TIME qPCR • Ct 21.4', 22, 38);

    // Plot area
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 52, 464, 148);

    // Threshold horizontal line
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(24, 142);
    ctx.lineTo(488, 142);
    ctx.stroke();

    // 4 sigmoid amplification curves (FAM, HEX, ROX, Cy5)
    const curves: [number, string][] = [
      [110, '#22c55e'],
      [155, '#38bdf8'],
      [205, '#f59e0b'],
      [255, '#c084fc'],
    ];
    curves.forEach(([startX, col]) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(30, 186);
      ctx.lineTo(startX, 185);
      ctx.bezierCurveTo(startX + 45, 184, startX + 75, 76, startX + 130, 72);
      ctx.lineTo(480, 70);
      ctx.stroke();
    });

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('FAM • HEX • ROX • Cy5   |   CYCLE 28/40', 24, 224);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_qpcr_cycler_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const navyDark = new THREE.MeshStandardMaterial({
    color: '#111c2d',
    roughness: 0.44,
    metalness: 0.3,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.32,
    metalness: 0.24,
  });
  const violetGlow = new THREE.MeshStandardMaterial({
    color: '#a5f3fc',
    emissive: '#6366f1',
    emissiveIntensity: 0.55,
    roughness: 0.2,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c6d0da',
    roughness: 0.22,
    metalness: 0.86,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    roughness: 0.85,
    metalness: 0.05,
  });
  const opticalFilmMat = new THREE.MeshStandardMaterial({
    color: '#d8f3ff',
    transparent: true,
    opacity: 0.34,
    roughness: 0.06,
    metalness: 0.1,
    depthWrite: false,
  });

  // ── 1) Main Tower Housing & Cooling Base (fixed) ─────────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'qpcr_tower_base';

  const footGeo = new THREE.CylinderGeometry(0.034, 0.038, 0.022, 14);
  for (const [fx, fz] of [
    [-0.30, -0.22],
    [0.30, -0.22],
    [-0.30, 0.22],
    [0.30, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  // Sleek tall dark-navy/white cube body
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.11, 0.56), navyDark);
  plinth.position.set(0, 0.075, 0);
  const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.44, 0.22), bodyWhite);
  rearBody.position.set(0, 0.35, -0.17);
  const cheekGeo = new THREE.BoxGeometry(0.09, 0.44, 0.34);
  const chL = new THREE.Mesh(cheekGeo, bodyWhite);
  chL.position.set(-0.305, 0.35, 0.09);
  const chR = new THREE.Mesh(cheekGeo, bodyWhite);
  chR.position.set(0.305, 0.35, 0.09);
  const topRoof = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.08, 0.54), navyDark);
  topRoof.position.set(0, 0.60, -0.01);
  // Subtle teal-violet LED status strip
  const glowStrip = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.014, 0.016), violetGlow);
  glowStrip.position.set(0, 0.562, 0.265);
  baseGroup.add(plinth, rearBody, chL, chR, topRoof, glowStrip);

  // Shared cooling louvers on rear side cheeks
  baseGroup.add(
    buildCoolingLouvers({
      x: -0.352,
      yStart: 0.18,
      z: -0.08,
      width: 0.26,
      count: 5,
      spacingY: 0.028,
      rotateY: Math.PI / 2,
    }),
    buildCoolingLouvers({
      x: 0.352,
      yStart: 0.18,
      z: -0.08,
      width: 0.26,
      count: 5,
      spacingY: 0.028,
      rotateY: Math.PI / 2,
    })
  );

  registerInstrumentPart(root, baseGroup, partsMeta.qpcr_tower_base, handles);

  // ── 2) Automated Heated Optical Lid (+Y, -Z) ─────────────────────
  const lidGroup = new THREE.Group();
  lidGroup.name = 'qpcr_heated_lid';

  const sealPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.048, 0.30), navyDark);
  sealPlate.position.set(0, 0.435, 0.05);
  const sealTrim = new THREE.Mesh(new THREE.BoxGeometry(0.466, 0.012, 0.306), tealAccent);
  sealTrim.position.set(0, 0.412, 0.05);
  const lidHandle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.024, 0.036), steelMat);
  lidHandle.position.set(0, 0.435, 0.215);
  lidGroup.add(sealPlate, sealTrim, lidHandle);

  registerInstrumentPart(root, lidGroup, partsMeta.qpcr_heated_lid, handles);

  // ── 3) Optical 96-Well qPCR Plate & Adhesive Film (+Z) ───────────
  const plateGroup = new THREE.Group();
  plateGroup.name = 'qpcr_optical_plate';

  const optTex = create96WellBlockTexture({ opticalClear: true });
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.028, 0.25),
    [
      bodyWhite,
      bodyWhite,
      new THREE.MeshBasicMaterial({ map: optTex }),
      bodyWhite,
      bodyWhite,
      bodyWhite,
    ]
  );
  plate.position.set(0, 0.305, 0.08);
  const film = new THREE.Mesh(new THREE.BoxGeometry(0.384, 0.006, 0.254), opticalFilmMat);
  film.position.set(0, 0.322, 0.08);
  plateGroup.add(plate, film);

  registerInstrumentPart(root, plateGroup, partsMeta.qpcr_optical_plate, handles);

  // ── 4) High-Ramp-Rate Thermal Block & Peltier Array (-X, +Y) ─────
  const blockGroup = new THREE.Group();
  blockGroup.name = 'qpcr_thermal_block';

  const silverBlock = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.038, 0.28), steelMat);
  silverBlock.position.set(0, 0.268, 0.04);
  blockGroup.add(silverBlock);
  blockGroup.add(
    buildPeltierArrayGroup({
      width: 0.39,
      depth: 0.26,
      y: 0.238,
      zOffset: 0.04,
      leadHex: '#6366f1',
    })
  );

  registerInstrumentPart(root, blockGroup, partsMeta.qpcr_thermal_block, handles);

  // ── 5) Optical Scanning Head, Filter Wheel & CCD (+Y, +Z) ────────
  const optGroup = new THREE.Group();
  optGroup.name = 'qpcr_optical_scanner';

  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.028, 0.042), steelMat);
  rail.position.set(0, 0.515, 0.02);
  const scanHead = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.068, 0.14), navyDark);
  scanHead.position.set(0, 0.505, 0.05);
  optGroup.add(rail, scanHead);

  // 4-channel excitation LEDs (FAM, HEX, ROX, Cy5)
  const chColors = ['#22c55e', '#38bdf8', '#f59e0b', '#c084fc'];
  chColors.forEach((hex, idx) => {
    const led = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.024, 12),
      new THREE.MeshStandardMaterial({ color: hex, roughness: 0.22 })
    );
    led.position.set(-0.072 + idx * 0.048, 0.468, 0.05);
    optGroup.add(led);
  });

  // Emission filter wheel & CCD/PD detector cylinder atop carriage
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.016, 20), tealAccent);
  wheel.position.set(0.0, 0.55, 0.05);
  const ccd = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.048, 16), steelMat);
  ccd.position.set(0.0, 0.578, 0.05);
  optGroup.add(wheel, ccd);

  registerInstrumentPart(root, optGroup, partsMeta.qpcr_optical_scanner, handles);

  // ── 6) Front Touchscreen — Amplification Plot (+X, +Z) ───────────
  const uiGroup = new THREE.Group();
  uiGroup.name = 'qpcr_front_screen';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.165, 0.032), navyDark);
  bezel.position.set(0, 0.145, 0.278);
  bezel.rotation.x = -0.45;
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.388, 0.138),
    new THREE.MeshBasicMaterial({ map: createQpcrScreenTexture() })
  );
  lcd.position.set(0, 0.15, 0.296);
  lcd.rotation.x = -0.45;
  uiGroup.add(bezel, lcd);

  registerInstrumentPart(root, uiGroup, partsMeta.qpcr_front_screen, handles);

  // Strict grounding check
  root.updateMatrixWorld(true);
  const preBox = new THREE.Box3().setFromObject(root);
  if (Math.abs(preBox.min.y) > 0.0005) {
    root.position.y -= preBox.min.y;
    root.updateMatrixWorld(true);
  }
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
