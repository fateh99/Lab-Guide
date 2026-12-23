import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  rvp_main_enclosure: {
    id: 'rvp_main_enclosure',
    nameAr: 'الهيكل الرئيسي وزجاجة التصريف الجانبية',
    nameEn: 'Main Enclosure & Side Waste Bottle',
    roleAr:
      'يضم إلكترونيات التنظيم الحراري والقاعدة المدمجة مع زجاجة تصريف جانبية شفافة لتجميع عينات الوقود المستهلكة بأمان بعد كل دورة قياس.',
    roleEn:
      'Houses temperature-regulation electronics on a compact sloped chassis paired with a transparent side waste bottle collecting spent fuel.',
    specsAr: 'ASTM D5191 / D6378 • سعة زجاجة 250 mL • قاعدة مضادة للاهتزاز',
    specsEn: 'ASTM D5191 / D6378 • 250 mL Waste Bottle • Compact Benchtop',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  rvp_front_inlet: {
    id: 'rvp_front_inlet',
    nameAr: 'غطاء الواجهة الأمامية ومنفذ إدخال العينة السريع',
    nameEn: 'Access Cover & Quick-Connect Inlet Valve',
    roleAr:
      'يوفر منفذاً معدنياً سريع التوصيل لحقن العينة مباشرة من المحقنة أو الوعاء المبرّد دون فقدان المركبات الهيدروكربونية المتطايرة.',
    roleEn:
      'Provides a leak-tight stainless quick-connect sample inlet allowing direct injection of chilled fuel without losing volatile vapors.',
    specsAr: 'صمام حقن سريع • عزل مانع للتبخر • فولاذ 316',
    specsEn: 'Quick-Connect Coupler • Zero-Loss Inlet • 316 Stainless',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.06, 0.56],
  },
  rvp_chamber_piston: {
    id: 'rvp_chamber_piston',
    nameAr: 'حجرة القياس الحرارية ومكبس التوسيع',
    nameEn: 'Thermostated Measuring Chamber & Expansion Piston',
    roleAr:
      'تضبط حرارة العينة بدقة عند 37.8 °C وتوسّع حجم البخار بمكبس آلي وفق نسبة بخار إلى سائل 4:1 لقياس ضغط البخار الكلي (TVP / DVPE).',
    roleEn:
      'Thermostats the sample at 37.8 °C while an integrated piston creates the exact 4:1 vapor-to-liquid expansion ratio per ASTM D5191.',
    specsAr: 'نسبة V/L = 4:1 • حرارة 37.8 °C ±0.05 • مكبس توسعة آلي',
    specsEn: '4:1 V/L Expansion • 37.8 °C ±0.05 • Motorized Piston',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.44, 0.30],
  },
  rvp_pressure_sensor: {
    id: 'rvp_pressure_sensor',
    nameAr: 'حساس الضغط عالي الدقة وحساس الحرارة Pt100',
    nameEn: 'Precision Pressure Transducer & Pt100 Sensor',
    roleAr:
      'يقيس الضغط المطلق المتولّد داخل حجرة التوسيع بدقة عالية مع مسبار حرارة Pt100 متزامن لحساب قيمة RVP / DVPE القياسية.',
    roleEn:
      'Measures absolute chamber vapor pressure alongside a synchronized Pt100 RTD to compute exact DVPE / RVP equivalence.',
    specsAr: 'نطاق 0–1000 kPa • دقة ±0.1 kPa • تعويض Pt100',
    specsEn: '0–1000 kPa Range • ±0.1 kPa Accuracy • Synced Pt100',
    accentHex: '#F59E0B',
    explodeOffset: [0.48, 0.38, 0.14],
  },
  rvp_vacuum_manifold: {
    id: 'rvp_vacuum_manifold',
    nameAr: 'مضخة التفريغ المصغرة وموزّع الصمامات',
    nameEn: 'Micro Vacuum Pump & Solenoid Valve Manifold',
    roleAr:
      'تفرّغ حجرة القياس تماماً من بقايا الهواء والعينة السابقة وتتحكم في مسارات الغسيل والتجفيف والتصريف عبر صمامات كهرومغناطيسية.',
    roleEn:
      'Evacuates chamber air before injection and routes automated rinse, purge, and drain cycles through a compact solenoid manifold.',
    specsAr: 'تفريغ < 0.1 kPa • موزّع صمامات متعدد • دورة غسيل آلية',
    specsEn: '< 0.1 kPa Vacuum • Solenoid Manifold • Auto Purge',
    accentHex: '#64748B',
    explodeOffset: [-0.48, 0.34, 0.12],
  },
  rvp_touchscreen: {
    id: 'rvp_touchscreen',
    nameAr: 'الشاشة الأمامية الرقمية (kPa / psi)',
    nameEn: 'Touchscreen Terminal (kPa / psi @ 37.8 °C)',
    roleAr:
      'تعرض ضغط البخار الجاف المكافئ بوحدتي kPa وpsi عند 37.8 °C مع حالة التوازن الحراري وسجل العينات الفوري.',
    roleEn:
      'Displays live DVPE / RVP vapor pressure in both kPa and psi at 37.8 °C alongside equilibration status and test memory.',
    specsAr: 'قراءة kPa / psi • حرارة 37.8 °C • سجل فحوصات',
    specsEn: 'Dual kPa / psi • 37.8 °C Lock • Instant Audit Log',
    accentHex: '#0284C7',
    explodeOffset: [0.22, 0.18, 0.48],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 1.12, 2.85],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createRvpScreenTexture(): THREE.CanvasTexture {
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
    ctx.fillRect(18, 18, 12, 204);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('MINI-RVP • ASTM D5191', 44, 48);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 58px ui-monospace, monospace';
    ctx.fillText('68.4 kPa', 44, 122);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('9.92 psi', 44, 174);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('37.8 °C', 348, 118);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('V/L 4:1  •  DVPE LOCKED  •  VAC OK', 44, 214);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_rvp_vapor_pressure_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xeef2f6, roughness: 0.34, metalness: 0.14 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.24 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.32 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.36,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const wasteLiqMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.44,
    roughness: 0.12,
    depthWrite: false,
  });

  const footH = 0.04;

  // 1. MAIN ENCLOSURE & SIDE WASTE BOTTLE (FIXED)
  const enc = new THREE.Group();
  [
    [-0.46, -0.34],
    [0.46, -0.34],
    [-0.46, 0.34],
    [0.46, 0.34],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.06, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    enc.add(f);
  });

  const baseDeck = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.14, 0.88), navyMat);
  baseDeck.position.set(0.04, footH + 0.07, 0);
  const rearShell = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.72, 0.56), bodyMat);
  rearShell.position.set(-0.06, footH + 0.50, -0.14);
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.036, 0.58), tealMat);
  topTrim.position.set(-0.06, footH + 0.87, -0.14);

  // Side waste bottle resting on right cradle
  const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.42), slateMat);
  cradle.position.set(0.56, footH + 0.14, 0.02);
  const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.36, 18), glassMat);
  bottle.position.set(0.56, footH + 0.35, 0.02);
  const wasteLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.14, 16), wasteLiqMat);
  wasteLiq.position.set(0.56, footH + 0.24, 0.02);
  const bottleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 14), tealMat);
  bottleCap.position.set(0.56, footH + 0.55, 0.02);

  enc.add(baseDeck, rearShell, topTrim, cradle, bottle, wasteLiq, bottleCap);
  registerInstrumentPart(root, enc, partsMeta.rvp_main_enclosure, handles);

  // 2. ACCESS COVER & QUICK-CONNECT INLET VALVE (+Z)
  const inletGroup = new THREE.Group();
  const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.34, 0.06), slateMat);
  frontPanel.position.set(-0.06, footH + 0.29, 0.36);
  const couplerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.072, 0.08, 16), steelMat);
  couplerBase.rotation.x = Math.PI / 2;
  couplerBase.position.set(-0.22, footH + 0.30, 0.41);
  const couplerRing = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.012, 8, 18), tealMat);
  couplerRing.position.set(-0.22, footH + 0.30, 0.44);
  const inletTip = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.09, 12), steelMat);
  inletTip.rotation.x = Math.PI / 2;
  inletTip.position.set(-0.22, footH + 0.30, 0.48);
  inletGroup.add(frontPanel, couplerBase, couplerRing, inletTip);
  registerInstrumentPart(root, inletGroup, partsMeta.rvp_front_inlet, handles);

  // 3. THERMOSTATED MEASURING CHAMBER & EXPANSION PISTON (+Y, +Z)
  const chGroup = new THREE.Group();
  const chamber = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.30, 20), steelMat);
  chamber.position.set(-0.04, footH + 0.46, 0.02);
  const jacketBand = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.12, 20), tealMat);
  jacketBand.position.set(-0.04, footH + 0.46, 0.02);
  const pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.24, 14), steelMat);
  pistonRod.position.set(-0.04, footH + 0.68, 0.02);
  const pistonCap = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.05, 16), navyMat);
  pistonCap.position.set(-0.04, footH + 0.80, 0.02);
  chGroup.add(chamber, jacketBand, pistonRod, pistonCap);
  registerInstrumentPart(root, chGroup, partsMeta.rvp_chamber_piston, handles);

  // 4. PRECISION PRESSURE TRANSDUCER & Pt100 SENSOR (+X, +Y)
  const senGroup = new THREE.Group();
  const transCan = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.078, 0.18, 16), steelMat);
  transCan.position.set(0.24, footH + 0.56, 0.0);
  const transCap = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.05, 14), amberMat);
  transCap.position.set(0.24, footH + 0.67, 0.0);
  const rtdProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 8), tealMat);
  rtdProbe.position.set(0.16, footH + 0.52, 0.10);
  senGroup.add(transCan, transCap, rtdProbe);
  registerInstrumentPart(root, senGroup, partsMeta.rvp_pressure_sensor, handles);

  // 5. MICRO VACUUM PUMP & SOLENOID VALVE MANIFOLD (-X, +Y)
  const vacGroup = new THREE.Group();
  const pumpMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.20, 16), navyMat);
  pumpMotor.rotation.z = Math.PI / 2;
  pumpMotor.position.set(-0.34, footH + 0.44, 0.0);
  const manifold = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.18), slateMat);
  manifold.position.set(-0.34, footH + 0.60, 0.0);
  [-0.05, 0.05].forEach((ox) => {
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.08, 10), tealMat);
    coil.position.set(-0.34 + ox, footH + 0.69, 0.0);
    vacGroup.add(coil);
  });
  vacGroup.add(pumpMotor, manifold);
  registerInstrumentPart(root, vacGroup, partsMeta.rvp_vacuum_manifold, handles);

  // 6. SLOPED TOUCHSCREEN TERMINAL (+X, +Z)
  const scrPivot = new THREE.Group();
  scrPivot.position.set(-0.06, footH + 0.64, 0.28);
  scrPivot.rotation.x = -0.44;
  const scrFrame = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.42, 0.05), navyMat);
  const scrFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.72, 0.34),
    new THREE.MeshBasicMaterial({ map: createRvpScreenTexture() })
  );
  scrFace.position.set(0, 0, 0.028);
  scrPivot.add(scrFrame, scrFace);
  registerInstrumentPart(root, scrPivot, partsMeta.rvp_touchscreen, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
