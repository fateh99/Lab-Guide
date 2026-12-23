import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  d86_main_chassis: {
    id: 'd86_main_chassis',
    nameAr: 'الهيكل الرئيسي وحوض التكثيف المبرّد',
    nameEn: 'Main Chassis & Condenser Cooling Bath',
    roleAr:
      'يجمع حجرة التسخين المعزولة يساراً وحوض التبريد العلوي للبخار في الوسط وخزانة الاستقبال المكيّفة يميناً ضمن منصة تقطير جوي واحدة متوافقة مع ASTM D86.',
    roleEn:
      'Unifies the insulated distillation heater bay, central chilled condenser bath, and climate-controlled receiving chamber per ASTM D86 / ISO 3405.',
    specsAr: 'معيار ASTM D86 / ISO 3405 • حوض تكثيف 0–60 °C • هيكل فولاذي',
    specsEn: 'ASTM D86 / ISO 3405 • 0–60 °C Cooling Bath • Benchtop Chassis',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  d86_heater_door: {
    id: 'd86_heater_door',
    nameAr: 'باب حجرة التسخين الأمامي ونافذة الحماية الزجاجية',
    nameEn: 'Heated Chamber Door & Safety Glass',
    roleAr:
      'يعزل لهب التسخين الكهربائي والدورق الساخن عن المشغّل مع نافذة زجاجية مقاومة للحرارة تتيح متابعة بداية الغليان ومستوى الرغوة.',
    roleEn:
      'Encloses the high-temperature distillation flask behind heat-resistant safety glass allowing live observation of initial boiling and residue.',
    specsAr: 'زجاج أمان حراري • عزل إشعاعي • مقبض معزول',
    specsEn: 'Tempered Safety Glass • Radiant Shield • Insulated Handle',
    accentHex: '#F59E0B',
    explodeOffset: [-0.36, 0.04, 0.56],
  },
  d86_flask_probe: {
    id: 'd86_flask_probe',
    nameAr: 'دورق التقطير الكروي ومسبار حرارة البخار Pt100',
    nameEn: 'Distillation Flask, Collar & Vapor Temp Probe',
    roleAr:
      'يحوي عينة الوقود سعة 100 mL داخل دورق بوروسيليكات كروي، بينما يلتقط مسبار Pt100 المعلّق في العنق حرارة البخار بدقة عالية من IBP حتى FBP.',
    roleEn:
      'Holds the 100 mL fuel charge inside a borosilicate Engler flask with a neck-mounted Pt100 sensor tracking vapor temperature from IBP to FBP.',
    specsAr: 'دورق 125 mL بوروسيليكات • مسبار Pt100 سريع • سدادة سيليكون',
    specsEn: '125 mL Borosilicate Flask • Fast Pt100 Probe • Taper Collar',
    accentHex: '#D97706',
    explodeOffset: [-0.38, 0.50, 0.06],
  },
  d86_condenser_tube: {
    id: 'd86_condenser_tube',
    nameAr: 'أنبوب المكثف المعدني المائل ووحدة التبريد',
    nameEn: 'Inclined Condenser Tube & Chiller Block',
    roleAr:
      'يمرّ البخار عبر أنبوب نحاسي/فولاذي مائل مغمور في حوض مبرد لتكثيف جميع الأجزاء الخفيفة والثقيلة قبل سقوطها في مخبار الاستقبال.',
    roleEn:
      'Sloped metal condenser tube submerged within the temperature-controlled chiller block condenses vapor cuts cleanly down to the drip tip.',
    specsAr: 'أنبوب ميل قياسي • تبريد بلتيير/ضاغط • طرف تقطير مائل',
    specsEn: 'Standard-Slope Tube • Regulated Chiller • Angled Drip Tip',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.48, 0],
  },
  d86_receiver_cylinder: {
    id: 'd86_receiver_cylinder',
    nameAr: 'المخبار المدرّج 100 mL وحساس مستوى السائل البصري',
    nameEn: 'Graduated Receiving Cylinder & Meniscus Follower',
    roleAr:
      'يجمع الوقود المقطّر داخل مخبار مدرّج سعة 100 mL بينما يتحرك حساس بصري تلقائياً لملاحقة سطح السائل وحساب نسب الاسترداد (%Recovered).',
    roleEn:
      'Collects distillate inside a 100 mL graduated cylinder while a motorized optical meniscus follower logs exact volume recovery percentages.',
    specsAr: 'مخبار 100 mL • دقة قراءة ±0.05 mL • متابع بصري آلي',
    specsEn: '100 mL Cylinder • ±0.05 mL Resolution • Optical Meniscus Tracker',
    accentHex: '#38BDF8',
    explodeOffset: [0.44, 0.06, 0.48],
  },
  d86_touchscreen: {
    id: 'd86_touchscreen',
    nameAr: 'شاشة العرض الرقمية ومنحنى التقطير',
    nameEn: 'Touchscreen & Distillation Curve Controller',
    roleAr:
      'ترسم منحنى التقطير الفوري وتعرض النقاط المرجعية IBP وT50 وFBP ومعدل التقطير مع حفظ نتائج الدفعات النفطية تلقائياً.',
    roleEn:
      'Plots the real-time distillation curve highlighting IBP, T50, and FBP checkpoints alongside flow rate and automated LIMS reporting.',
    specsAr: 'عرض منحنى حي • IBP / T50 / FBP °C • ذاكرة نتائج',
    specsEn: 'Live Curve Plot • IBP / T50 / FBP °C • Auto-Report',
    accentHex: '#0284C7',
    explodeOffset: [0.36, 0.38, 0.24],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.65, 1.06, 3.1],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createDistillationScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 300);
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 284);

    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(18, 18, 476, 40);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('ASTM D86 • DISTILLATION CURVE', 32, 45);

    // Grid & S-curve
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    for (let y = 90; y <= 210; y += 40) {
      ctx.beginPath();
      ctx.moveTo(42, y);
      ctx.lineTo(310, y);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 5;
    ctx.moveTo(42, 212);
    ctx.bezierCurveTo(100, 198, 180, 152, 260, 108);
    ctx.lineTo(308, 82);
    ctx.stroke();

    // Key temperature callouts
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('IBP 42.1°C', 330, 108);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('T50 108.4°C', 330, 158);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('FBP 178.6°C', 330, 208);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 19px ui-monospace, monospace';
    ctx.fillText('REC: 98.2%   RATE: 4.5 mL/min', 38, 264);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_astm_distillation_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.36, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.24 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const fuelMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.50,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.04;

  // 1. MAIN CHASSIS & CONDENSER COOLING BATH (FIXED)
  const chassis = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.12, 0.78), navyMat);
  basePlate.position.set(0, footH + 0.06, 0);
  [
    [-0.72, -0.30],
    [0.72, -0.30],
    [-0.72, 0.30],
    [0.72, 0.30],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.06, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    chassis.add(f);
  });

  // Left rear heater cavity shell
  const leftBack = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.78, 0.12), bodyMat);
  leftBack.position.set(-0.52, footH + 0.51, -0.32);
  const leftSide = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.78, 0.72), bodyMat);
  leftSide.position.set(-0.78, footH + 0.51, -0.02);
  const heaterPad = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.08, 20), slateMat);
  heaterPad.position.set(-0.50, footH + 0.16, 0.0);
  const heaterRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 8, 20), amberMat);
  heaterRing.rotation.x = Math.PI / 2;
  heaterRing.position.set(-0.50, footH + 0.202, 0.0);

  // Center cooling bath trough / main body spine
  const centerBlock = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.92, 0.68), bodyMat);
  centerBlock.position.set(0.02, footH + 0.58, -0.04);
  const bathTop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.04, 0.70), tealMat);
  bathTop.position.set(0.02, footH + 1.05, -0.04);

  // Right receiving bay housing + top mount for screen
  const rightBack = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.72, 0.14), bodyMat);
  rightBack.position.set(0.54, footH + 0.48, -0.30);
  const rightSide = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.72), navyMat);
  rightSide.position.set(0.79, footH + 0.48, -0.02);
  const trimFront = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.036, 0.80), tealMat);
  trimFront.position.set(0, footH + 0.12, 0);

  chassis.add(basePlate, leftBack, leftSide, heaterPad, heaterRing, centerBlock, bathTop, rightBack, rightSide, trimFront);
  registerInstrumentPart(root, chassis, partsMeta.d86_main_chassis, handles);

  // 2. HEATED CHAMBER DOOR & SAFETY GLASS (-X, +Z)
  const doorGroup = new THREE.Group();
  const dFrameTop = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.06, 0.04), navyMat);
  dFrameTop.position.set(-0.50, footH + 0.86, 0.34);
  const dFrameBot = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.06, 0.04), navyMat);
  dFrameBot.position.set(-0.50, footH + 0.18, 0.34);
  const dPane = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.62, 0.024), glassMat);
  dPane.position.set(-0.50, footH + 0.52, 0.34);
  const dHandle = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.24, 0.05), amberMat);
  dHandle.position.set(-0.30, footH + 0.52, 0.38);
  doorGroup.add(dFrameTop, dFrameBot, dPane, dHandle);
  registerInstrumentPart(root, doorGroup, partsMeta.d86_heater_door, handles);

  // 3. DISTILLATION FLASK, COLLAR & Pt100 VAPOR PROBE (-X, +Y)
  const flaskGroup = new THREE.Group();
  const fx = -0.50;
  const fy = footH + 0.38;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.155, 20, 16), glassMat);
  bulb.position.set(fx, fy, 0.0);
  const fuelBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.142, 18, 12, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55),
    fuelMat
  );
  fuelBulb.position.set(fx, fy, 0.0);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.32, 14), glassMat);
  neck.position.set(fx, fy + 0.28, 0.0);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.05, 14), amberMat);
  collar.position.set(fx, fy + 0.44, 0.0);
  const probeRod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 8), steelMat);
  probeRod.position.set(fx, fy + 0.38, 0.0);
  const probeHead = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.055, 10), tealMat);
  probeHead.position.set(fx, fy + 0.56, 0.0);
  flaskGroup.add(bulb, fuelBulb, neck, collar, probeRod, probeHead);
  registerInstrumentPart(root, flaskGroup, partsMeta.d86_flask_probe, handles);

  // 4. INCLINED CONDENSER TUBE & CHILLER BLOCK (+Y)
  const condGroup = new THREE.Group();
  const chillerBlock = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.32), slateMat);
  chillerBlock.position.set(0.02, footH + 0.72, 0.0);
  const chillBand = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.04, 0.34), tealMat);
  chillBand.position.set(0.02, footH + 0.86, 0.0);

  const tubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.46, fy + 0.36, 0.0),
    new THREE.Vector3(0.02, footH + 0.72, 0.0),
    new THREE.Vector3(0.48, footH + 0.60, 0.04),
    new THREE.Vector3(0.50, footH + 0.52, 0.04),
  ]);
  const condTube = new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 22, 0.018, 10, false), steelMat);
  condGroup.add(chillerBlock, chillBand, condTube);
  registerInstrumentPart(root, condGroup, partsMeta.d86_condenser_tube, handles);

  // 5. 100 mL GRADUATED RECEIVING CYLINDER & MENISCUS FOLLOWER (+X, +Z)
  const recGroup = new THREE.Group();
  const rx = 0.50;
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.42, 20, 1, true), glassMat);
  cyl.position.set(rx, footH + 0.33, 0.04);
  const distLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.20, 18), fuelMat);
  distLiq.position.set(rx, footH + 0.22, 0.04);
  const cylBase = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.12, 0.03, 18), navyMat);
  cylBase.position.set(rx, footH + 0.135, 0.04);
  // Meniscus optical follower ring & guide rail
  const followerRing = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.012, 8, 22), tealMat);
  followerRing.rotation.x = Math.PI / 2;
  followerRing.position.set(rx, footH + 0.32, 0.04);
  const guideRail = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.46, 8), steelMat);
  guideRail.position.set(rx + 0.12, footH + 0.35, -0.02);
  recGroup.add(cyl, distLiq, cylBase, followerRing, guideRail);
  registerInstrumentPart(root, recGroup, partsMeta.d86_receiver_cylinder, handles);

  // 6. TOUCHSCREEN & DISTILLATION CURVE CONTROLLER (+X, +Y)
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.52, footH + 0.94, 0.12);
  scrPivot.rotation.x = -0.32;
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.36, 0.05), navyMat);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.49, 0.29),
    new THREE.MeshBasicMaterial({ map: createDistillationScreenTexture() })
  );
  scrFace.position.set(0, 0, 0.028);
  scrPivot.add(scrFrame, scrFace);
  registerInstrumentPart(root, scrPivot, partsMeta.d86_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
