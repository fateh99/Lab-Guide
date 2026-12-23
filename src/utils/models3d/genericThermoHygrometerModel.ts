import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  th_enclosure_stand: {
    id: 'th_enclosure_stand',
    nameAr: 'الهيكل الرئيسي والمسند الخلفي القابل للطي',
    nameEn: 'Slim Enclosure & Rear Folding Stand',
    roleAr:
      'يوفر غلافاً مكتبياً رفيعاً وأنيقاً مائلاً بزاوية قراءة مريحة مع مسند خلفي قابل للطي وحماية للحساسات الداخلية من الصدمات والغبار.',
    roleEn:
      'Provides a slim angled desktop housing with a fold-out rear kickstand for optimal viewing angle and environmental protection.',
    specsAr: 'تصميم رفيع مائل • مسند طاولة قابل للطي • إطار ABS/ألمنيوم',
    specsEn: 'Slim Angled Profile • Fold-Out Stand • ABS / Brushed Trim',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  th_sensor_cage: {
    id: 'th_sensor_cage',
    nameAr: 'قفص التهوية وحساس الحرارة والرطوبة والضغط',
    nameEn: 'Ventilated Sensor Cage & T/RH/Barometric Chip',
    roleAr:
      'يعرض رقاقة الاستشعار الرقمية لتيار هواء المختبر الحر عبر فتحات تهوية محمية لتقديم استجابة سريعة دون تراكم حرارة الهيكل.',
    roleEn:
      'Exposes the digital T/RH/barometric sensor die to ambient laboratory air through a louvered vent cage for fast drift-free response.',
    specsAr: 'حساس T/RH/hPa مدمج • فتحات تهوية شبكية • استجابة < 8 ثوانٍ',
    specsEn: 'Integrated T/RH/hPa Die • Louvered Cage • < 8 s Response',
    accentHex: '#0D9488',
    explodeOffset: [0.02, 0.46, 0.16],
  },
  th_triple_lcd: {
    id: 'th_triple_lcd',
    nameAr: 'وحدة الشاشة الثلاثية عالية التباين',
    nameEn: 'Triple LCD Display Module',
    roleAr:
      'تعرض في آنٍ واحد ثلاثة سطور رقمية واضحة لدرجة الحرارة (°C) والرطوبة النسبية (%RH) والضغط الجوي (hPa) لسهولة التوثيق المخبرية.',
    roleEn:
      'Simultaneously renders three high-contrast readout rows for Temperature (°C), Relative Humidity (%RH), and Barometric Pressure (hPa).',
    specsAr: 'شاشة ثلاثية الأسطر • عرض °C / %RH / hPa • تباين واسع',
    specsEn: 'Triple-Row LCD • Simultaneous °C / %RH / hPa • Wide Angle',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.04, 0.46],
  },
  th_keypad_nist: {
    id: 'th_keypad_nist',
    nameAr: 'لوحة الأزرار وشارة المعايرة المعتمدة (NIST)',
    nameEn: 'Control Keypad & NIST Calibration Plaque',
    roleAr:
      'تتيح استعراض القيم العظمى والصغرى (MIN/MAX) وضبط الإنذار مع لوحة مرجعية تثبت إمكانية التتبع لشهادة معايرة NIST.',
    roleEn:
      'Provides MIN/MAX recall, unit toggle, and alarm silence controls paired with the serialized NIST-traceable calibration plaque.',
    specsAr: 'ذاكرة MIN/MAX • تتبع معايرة NIST • إنذار حدود',
    specsEn: 'MIN/MAX Recall • NIST-Traceable Plaque • Threshold Alarm',
    accentHex: '#F59E0B',
    explodeOffset: [-0.46, -0.02, 0.34],
  },
  th_battery_wallplate: {
    id: 'th_battery_wallplate',
    nameAr: 'غطاء البطارية وقاعدة التثبيت الجداري',
    nameEn: 'Battery Compartment Cover & Wall Mount Plate',
    roleAr:
      'يحمي حجرة بطاريات AAA منخفضة الاستهلاك ويتضمن فتحات تثبيت جدارية قياسية لتركيب الجهاز على جدران غرف التخزين والمخابر.',
    roleEn:
      'Seals the low-power AAA battery bay and integrates keyhole wall-mount slots for cleanroom and cold-room monitoring installations.',
    specsAr: 'بطاريتان AAA • عمر تشغيل > 12 شهراً • تثبيت جداري',
    specsEn: 'Dual AAA Bay • > 12-Month Runtime • Keyhole Wall Mount',
    accentHex: '#64748B',
    explodeOffset: [0.54, 0.24, -0.18],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 0.92, 3.0],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createTripleLcdTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // High-contrast crisp silver-green classic lab LCD panel
    ctx.fillStyle = '#d7e6e1';
    ctx.fillRect(0, 0, 512, 384);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 368);

    // Header strip
    ctx.fillStyle = '#0d9488';
    ctx.fillRect(16, 16, 480, 42);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 21px ui-monospace, monospace';
    ctx.fillText('NIST TRACEABLE • ENV MONITOR', 32, 44);

    // Divider lines
    ctx.strokeStyle = '#8fa8a1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(28, 168);
    ctx.lineTo(484, 168);
    ctx.moveTo(28, 274);
    ctx.lineTo(484, 274);
    ctx.stroke();

    // Row 1: Temperature
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('TEMP', 34, 96);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 74px ui-monospace, monospace';
    ctx.fillText('22.4', 150, 146);
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('°C', 410, 142);

    // Row 2: Humidity
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('HUMIDITY', 34, 204);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 70px ui-monospace, monospace';
    ctx.fillText('46.8', 150, 254);
    ctx.font = 'bold 32px ui-monospace, monospace';
    ctx.fillText('%RH', 396, 250);

    // Row 3: Barometric pressure
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('PRESSURE', 34, 308);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 60px ui-monospace, monospace';
    ctx.fillText('1013.2', 140, 356);
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('hPa', 410, 352);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createNistPlaqueTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 88);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('CAL: NIST-ISO', 20, 40);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('DUE: 12 / 2027', 20, 72);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_thermo_hygrometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.34, metalness: 0.12 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.28, metalness: 0.72 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.28 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.34 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.22 });
  const pcbMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.48, metalness: 0.18 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.78 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });

  // Common tilt frame: pivot right along front-bottom edge so feet stay flush at y = 0.000
  const tilt = -0.26;
  const bodyCenter = new THREE.Group();
  bodyCenter.position.set(0, 0.025, 0.08);
  bodyCenter.rotation.x = tilt;

  // 1. SLIM ENCLOSURE & REAR FOLDING STAND (FIXED)
  const encGroup = new THREE.Group();
  const standTilt = new THREE.Group();
  standTilt.position.set(0, 0.025, 0.08);
  standTilt.rotation.x = tilt;

  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.18, 0.14), bodyMat);
  mainBody.position.set(0, 0.59, 0);
  const navyBezel = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.22, 0.09), navyMat);
  navyBezel.position.set(0, 0.59, -0.02);
  const silverSideL = new THREE.Mesh(new THREE.BoxGeometry(0.032, 1.18, 0.15), silverMat);
  silverSideL.position.set(-0.47, 0.59, 0);
  const silverSideR = new THREE.Mesh(new THREE.BoxGeometry(0.032, 1.18, 0.15), silverMat);
  silverSideR.position.set(0.47, 0.59, 0);
  const topTealLip = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.034, 0.155), tealMat);
  topTealLip.position.set(0, 1.19, 0);

  standTilt.add(mainBody, navyBezel, silverSideL, silverSideR, topTealLip);

  // Front rubber base lip resting flat at y = 0..0.03
  const frontLip = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.03, 0.12), rubberMat);
  frontLip.position.set(0, 0.015, 0.10);

  // Rear folding kickstand angled down to floor foot at y = 0..0.028
  const legBar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.035), slateMat);
  legBar.position.set(0, 0.30, -0.22);
  legBar.rotation.x = 0.34;
  const legFoot = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.028, 0.08), rubberMat);
  legFoot.position.set(0, 0.014, -0.32);

  encGroup.add(standTilt, frontLip, legBar, legFoot);
  registerInstrumentPart(root, encGroup, partsMeta.th_enclosure_stand, handles);

  // 2. VENTILATED SENSOR CAGE & T/RH/BAROMETRIC CHIP (+Y, +Z)
  const sensorGroup = new THREE.Group();
  const sPivot = new THREE.Group();
  sPivot.position.copy(bodyCenter.position);
  sPivot.rotation.copy(bodyCenter.rotation);

  const cageFrame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.15), slateMat);
  cageFrame.position.set(0, 1.28, -0.01);
  // Horizontal louver vent bars across sensor cage
  [-0.04, 0.0, 0.04].forEach((ly) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.016, 0.162), tealMat);
    bar.position.set(0, 1.28 + ly, -0.01);
    sPivot.add(bar);
  });
  // Internal T/RH/Barometric PCB + gold-capped sensor chip visible on explosion
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.10, 0.024), pcbMat);
  pcb.position.set(0, 1.25, 0.035);
  const chip = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.068, 0.022), goldMat);
  chip.position.set(0, 1.25, 0.055);
  sPivot.add(cageFrame, pcb, chip);
  sensorGroup.add(sPivot);
  registerInstrumentPart(root, sensorGroup, partsMeta.th_sensor_cage, handles);

  // 3. TRIPLE LCD DISPLAY MODULE (+Z)
  const lcdGroup = new THREE.Group();
  const lPivot = new THREE.Group();
  lPivot.position.copy(bodyCenter.position);
  lPivot.rotation.copy(bodyCenter.rotation);

  const lcdBezel = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.66, 0.036), navyMat);
  lcdBezel.position.set(0, 0.78, 0.072);
  const lcdScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.72, 0.56),
    new THREE.MeshBasicMaterial({ map: createTripleLcdTexture() })
  );
  lcdScreen.position.set(0, 0.78, 0.092);
  lPivot.add(lcdBezel, lcdScreen);
  lcdGroup.add(lPivot);
  registerInstrumentPart(root, lcdGroup, partsMeta.th_triple_lcd, handles);

  // 4. CONTROL KEYPAD & NIST CALIBRATION PLAQUE (-X, +Z)
  const keyGroup = new THREE.Group();
  const kPivot = new THREE.Group();
  kPivot.position.copy(bodyCenter.position);
  kPivot.rotation.copy(bodyCenter.rotation);

  const keyPlate = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.34, 0.03), slateMat);
  keyPlate.position.set(0, 0.24, 0.072);
  const keyColors = [0x0d9488, 0x0284c7, 0x475569];
  keyColors.forEach((col, i) => {
    const btn = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.09, 0.032),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.36 })
    );
    btn.position.set(-0.22 + i * 0.22, 0.31, 0.088);
    kPivot.add(btn);
  });
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.14),
    new THREE.MeshBasicMaterial({ map: createNistPlaqueTexture() })
  );
  plaque.position.set(0, 0.16, 0.089);
  kPivot.add(keyPlate, plaque);
  keyGroup.add(kPivot);
  registerInstrumentPart(root, keyGroup, partsMeta.th_keypad_nist, handles);

  // 5. BATTERY COMPARTMENT COVER & WALL MOUNT PLATE (+X, +Y, -Z)
  const rearGroup = new THREE.Group();
  const rPivot = new THREE.Group();
  rPivot.position.copy(bodyCenter.position);
  rPivot.rotation.copy(bodyCenter.rotation);

  const rearPlate = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.68, 0.04), slateMat);
  rearPlate.position.set(0, 0.62, -0.085);
  // Dual AAA battery cells hinted along inner face
  [-0.08, 0.08].forEach((bx) => {
    const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.26, 12), silverMat);
    cell.position.set(bx, 0.52, -0.068);
    rPivot.add(cell);
  });
  // Wall mount keyhole boss
  const mountBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.025, 16), tealMat);
  mountBoss.rotation.x = Math.PI / 2;
  mountBoss.position.set(0, 0.84, -0.112);
  rPivot.add(rearPlate, mountBoss);
  rearGroup.add(rPivot);
  registerInstrumentPart(root, rearGroup, partsMeta.th_battery_wallplate, handles);

  // Normalize exact vertical grounding so lowest point is flush at y = 0.000
  root.updateMatrixWorld(true);
  const preBox = new THREE.Box3().setFromObject(root);
  if (Math.abs(preBox.min.y) > 0.0001) {
    root.children.forEach((child) => {
      child.position.y -= preBox.min.y;
    });
    // Also refresh restPosition stored in handles
    handles.forEach((h) => h.restPosition.copy(h.object.position));
  }

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
