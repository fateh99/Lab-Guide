import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  bod_stirrer_base: {
    id: 'bod_stirrer_base',
    nameAr: 'صينية التحريك المغناطيسي السداسية ووحدة الطاقة',
    nameEn: '6-Position Inductive Stirrer Base',
    roleAr:
      'تحرّك العينات الست بالتزامن وبثبات عبر ملفات كهرومغناطيسية دون أجزاء متحركة خارجية لتسهيل تبادل الأكسجين طوال فترة الحضانة البالغة 5 أيام.',
    roleEn:
      'Drives all six magnetic stir bars simultaneously via wear-free inductive coils to maintain continuous oxygen transfer across 5-day tests.',
    specsAr: '6 محطات (2×3) • تحريك حثي صامت • استقرار عند 20 °C',
    specsEn: '6-Station (2×3) • Wear-Free Inductive Drive • 20 °C Ready',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  bod_incubator_door: {
    id: 'bod_incubator_door',
    nameAr: 'الباب الشفاف وإطار الحاضنة الحرارية 20 °C',
    nameEn: '20 °C Incubated Enclosure Door & Frame',
    roleAr:
      'يحافظ على بيئة مظلمة ومستقرة حرارياً عند 20 °C ±1 °C لمنع نمو الطحالب والتغيرات الحرارية التي قد تشوّه نتيجة BOD₅.',
    roleEn:
      'Maintains a controlled 20 °C ±1 °C incubator enclosure shielding bottles from ambient drafts while enabling quick visual inspection.',
    specsAr: 'تحكم حراري 20.0 °C ±1 °C • نافذة فحص شفافة',
    specsEn: '20.0 °C ±1 °C Enclosure • Inspection Glass Door',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.04, 0.56],
  },
  bod_amber_bottles: {
    id: 'bod_amber_bottles',
    nameAr: 'قوارير الزجاج الكهرماني الست مع قضبان التحريك',
    nameEn: '6 Amber Glass BOD Bottles & Stir Bars',
    roleAr:
      'تمنع القوارير الكهرمانية الداكنة عملية البناء الضوئي داخل العينة وتحتوي على قضبان تحريك PTFE لتجانس النشاط الحيوي للميكروبات.',
    roleEn:
      'Dark amber borosilicate bottles block light to suppress photosynthetic oxygen production while PTFE bars keep biomass suspended.',
    specsAr: '6 قوارير كهرمانية 510 mL • قضبان PTFE مغلفة',
    specsEn: '6 × 510 mL Amber Bottles • PTFE-Coated Stir Bars',
    accentHex: '#B45309',
    explodeOffset: [-0.34, 0.08, 0.34],
  },
  bod_alkali_quivers: {
    id: 'bod_alkali_quivers',
    nameAr: 'سلال امتصاص CO₂ المطاطية عند أعناق القوارير',
    nameEn: 'Rubber Quivers / Alkali CO₂ Seals',
    roleAr:
      'تحوي حبيبات هيدروكسيد البوتاسيوم أو الصوديوم لامتصاص غاز CO₂ المنبعث من التنفس الميكروبي فيصبح هبوط الضغط معبّراً بدقة عن استهلاك O₂.',
    roleEn:
      'Hold KOH/NaOH pellets in the bottle neck to scrub respired CO₂ so the measured headspace pressure drop equals true O₂ consumption.',
    specsAr: '6 سلال إحكام مطاطية • امتصاص CO₂ بقاعدة KOH/NaOH',
    specsEn: '6 Sealing Quivers • KOH/NaOH CO₂ Scrubber Cups',
    accentHex: '#475569',
    explodeOffset: [0, 0.42, 0.06],
  },
  bod_sensor_heads: {
    id: 'bod_sensor_heads',
    nameAr: 'رؤوس الاستشعار المانومترية الرقمية الستة',
    nameEn: '6 Digital Manometric Sensor Heads',
    roleAr:
      'تسجل هبوط الضغط داخل كل قارورة باستمرار على مدار 5 أيام وتحوّله مباشرة إلى قراءة BOD₅ بوحدة mg/L على شاشة كل رأس.',
    roleEn:
      'Log continuous differential pressure drop electronically across 5 days and calculate direct BOD₅ values in mg/L per individual station.',
    specsAr: 'نطاق 0–4000 mg/L • ذاكرة 5–28 يوماً • شاشة مستقلة',
    specsEn: '0–4000 mg/L BOD • 5–28 Day Logger • Individual LCD',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.72, 0.06],
  },
  bod_thermostat_reader: {
    id: 'bod_thermostat_reader',
    nameAr: 'وحدة ضبط الحرارة 20 °C وقارئ البيانات اللاسلكي',
    nameEn: 'Thermostat & Wireless Data Reader',
    roleAr:
      'تراقب درجة حرارة الحاضنة وتستقبل قراءات الرؤوس الستة لاسلكياً عبر الأشعة تحت الحمراء أو البلوتوث دون فتح الباب الحراري.',
    roleEn:
      'Monitors the 20 °C chamber setpoint and retrieves stored curves wirelessly from all six sensor heads without opening the enclosure.',
    specsAr: 'قراءة لاسلكية للرؤوس الستة • ضبط 20.0 °C • تصدير CSV',
    specsEn: 'Wireless IR/BLE Reader • 20.0 °C Thermostat • CSV Export',
    accentHex: '#0284C7',
    explodeOffset: [0.42, 0.08, 0.36],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.15, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createBodReaderTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 256, 320);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 244, 308);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(14, 14, 228, 38);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('BOD₅ • 6-HEAD', 30, 40);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('20.0°C', 28, 112);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('184 mg/L', 28, 170);

    // 6-channel bars
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = '#14b8a6';
      const h = 28 + ((i * 17) % 44);
      ctx.fillRect(24 + i * 35, 266 - h, 24, h);
    }

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 15px ui-monospace, monospace';
    ctx.fillText('DAY 5/5 • RF SYNC', 28, 294);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_bod_respirometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.36, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberBottleMat = new THREE.MeshStandardMaterial({
    color: 0x78350f,
    transparent: true,
    opacity: 0.78,
    roughness: 0.18,
  });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const doorGlassMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.22,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const stirBarMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });

  const colXs = [-0.46, -0.10, 0.26];
  const rowZs = [-0.18, 0.18];
  const footH = 0.04;

  // 1. 6-POSITION INDUCTIVE STIRRER BASE (FIXED)
  const base = new THREE.Group();
  [
    [-0.58, -0.34],
    [0.58, -0.34],
    [-0.58, 0.34],
    [0.58, 0.34],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.06, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    base.add(f);
  });

  const tray = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.14, 0.86), navyMat);
  tray.position.set(-0.02, footH + 0.07, 0);
  const trayTrim = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.028, 0.88), tealMat);
  trayTrim.position.set(-0.02, footH + 0.14, 0);

  // Subtle incubator back/top shell framing the 6 bottles
  const backFrame = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.92, 0.08), bodyMat);
  backFrame.position.set(-0.02, footH + 0.60, -0.39);
  const topFrame = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.08, 0.86), bodyMat);
  topFrame.position.set(-0.02, footH + 1.04, 0);

  // Inductive stir pads on tray top
  colXs.forEach((bx) => {
    rowZs.forEach((bz) => {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.12, 0.018, 16), slateMat);
      pad.position.set(bx - 0.08, footH + 0.155, bz);
      base.add(pad);
    });
  });

  base.add(tray, trayTrim, backFrame, topFrame);
  registerInstrumentPart(root, base, partsMeta.bod_stirrer_base, handles);

  // 2. 20 °C INCUBATOR TRANSPARENT DOOR & FRAME (+Z)
  const doorGroup = new THREE.Group();
  const glassPane = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.84, 0.024), doorGlassMat);
  glassPane.position.set(-0.02, footH + 0.58, 0.41);
  const topEdge = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.04, 0.04), tealMat);
  topEdge.position.set(-0.02, footH + 1.0, 0.41);
  const botEdge = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.04, 0.04), navyMat);
  botEdge.position.set(-0.02, footH + 0.16, 0.41);
  const dHandle = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.28, 0.05), slateMat);
  dHandle.position.set(0.54, footH + 0.58, 0.44);
  doorGroup.add(glassPane, topEdge, botEdge, dHandle);
  registerInstrumentPart(root, doorGroup, partsMeta.bod_incubator_door, handles);

  // 3. 6 AMBER GLASS BOD BOTTLES & PTFE STIR BARS (-X, +Z)
  const bottlesGroup = new THREE.Group();
  const bodyGeo = new THREE.CylinderGeometry(0.112, 0.112, 0.36, 16);
  const neckGeo = new THREE.CylinderGeometry(0.046, 0.072, 0.10, 14);
  const barGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.09, 8);
  colXs.forEach((bx) => {
    rowZs.forEach((bz) => {
      const mx = bx - 0.08;
      const b = new THREE.Mesh(bodyGeo, amberBottleMat);
      b.position.set(mx, footH + 0.34, bz);
      const n = new THREE.Mesh(neckGeo, amberBottleMat);
      n.position.set(mx, footH + 0.56, bz);
      const bar = new THREE.Mesh(barGeo, stirBarMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(mx, footH + 0.18, bz);
      bottlesGroup.add(b, n, bar);
    });
  });
  registerInstrumentPart(root, bottlesGroup, partsMeta.bod_amber_bottles, handles);

  // 4. 6 RUBBER QUIVERS / CO₂ ALKALI SEALS (+Y)
  const quivGroup = new THREE.Group();
  const qGeo = new THREE.CylinderGeometry(0.048, 0.038, 0.09, 12);
  colXs.forEach((bx) => {
    rowZs.forEach((bz) => {
      const q = new THREE.Mesh(qGeo, rubberMat);
      q.position.set(bx - 0.08, footH + 0.62, bz);
      quivGroup.add(q);
    });
  });
  registerInstrumentPart(root, quivGroup, partsMeta.bod_alkali_quivers, handles);

  // 5. 6 DIGITAL MANOMETRIC SENSOR HEADS (+Y)
  const headsGroup = new THREE.Group();
  const hGeo = new THREE.CylinderGeometry(0.068, 0.056, 0.13, 14);
  const hCapGeo = new THREE.CylinderGeometry(0.072, 0.072, 0.034, 14);
  const lcdGeo = new THREE.PlaneGeometry(0.074, 0.036);
  const lcdMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  colXs.forEach((bx) => {
    rowZs.forEach((bz) => {
      const mx = bx - 0.08;
      const head = new THREE.Mesh(hGeo, tealMat);
      head.position.set(mx, footH + 0.72, bz);
      const cap = new THREE.Mesh(hCapGeo, navyMat);
      cap.position.set(mx, footH + 0.79, bz);
      const tiny = new THREE.Mesh(lcdGeo, lcdMat);
      tiny.position.set(mx, footH + 0.73, bz + 0.066);
      headsGroup.add(head, cap, tiny);
    });
  });
  registerInstrumentPart(root, headsGroup, partsMeta.bod_sensor_heads, handles);

  // 6. THERMOSTAT & WIRELESS DATA READER (+X, +Z)
  const readerGroup = new THREE.Group();
  const rBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.80, 0.34), navyMat);
  rBox.position.set(0.52, footH + 0.56, -0.02);
  const rScr = new THREE.Mesh(
    new THREE.PlaneGeometry(0.23, 0.29),
    new THREE.MeshBasicMaterial({ map: createBodReaderTexture() })
  );
  rScr.position.set(0.52, footH + 0.68, 0.153);
  const rStrip = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.03, 0.35), tealMat);
  rStrip.position.set(0.52, footH + 0.96, -0.02);
  readerGroup.add(rBox, rScr, rStrip);
  registerInstrumentPart(root, readerGroup, partsMeta.bod_thermostat_reader, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
