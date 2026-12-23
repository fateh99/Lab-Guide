import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  di_drive_frame: {
    id: 'di_drive_frame',
    nameAr: 'القاعدة الخلفية وعمود الرفع الآلي',
    nameEn: 'Main Drive Frame & Lifting Column',
    roleAr:
      'هيكل داعم متين يضم المحرك الخطي/الترددي الذي يحرك السلتين صعوداً وهبوطاً بمعدل 29–32 دورة/دقيقة على مسافة 53–57 mm وفق USP <701>.',
    roleEn:
      'Rigid base and rear vertical lifting column oscillating both basket-rack assemblies smoothly at 29–32 cycles/min over a 53–57 mm stroke.',
    specsAr: '29–32 دورة/دقيقة • شوط 55 mm • رفع تلقائي نهاية الفحص',
    specsEn: '29–32 cpm • 55 mm Stroke • Auto Lift-Out',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  di_water_bath: {
    id: 'di_water_bath',
    nameAr: 'حوض التسخين المائي الشفاف وحلقة التدوير',
    nameEn: 'Transparent Heated Water Bath & Immersion Heater',
    roleAr:
      'حوض أمامي شفاف يحيط بكؤوس الاختبار ويحافظ على ثبات الحرارة عند 37.0 ± 0.5 °C عبر سخان مغمور ومضخة تدوير مدمجة.',
    roleEn:
      'Clear front thermostatic water bath surrounding test beakers and holding 37.0 ± 0.5 °C via an immersion heater and circulation ring.',
    specsAr: 'حوض شفاف 37.0 °C • تسخين مغمور • رؤية واضحة',
    specsEn: 'Clear 37.0 °C Bath • Immersion Heater • Full View',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.36],
  },
  di_test_beakers: {
    id: 'di_test_beakers',
    nameAr: 'كؤوس الاختبار الزجاجية 1000 mL والماء الدافئ',
    nameEn: '2 Glass 1000 mL Beakers & Test Medium',
    roleAr:
      'كأسان قياسيان سعة 1000 mL مملوءان بالوسط المائي أو المحلول المنظّم الدافئ (37 °C) لاستقبال سلتي التفكك الدوائي.',
    roleEn:
      'Twin low-form 1000 mL borosilicate beakers filled with warmed water or simulated gastric fluid maintained strictly at 37 °C.',
    specsAr: 'سعة 1000 mL × 2 • وسط 37.0 °C • زجاج بوروسيليكات',
    specsEn: '2× 1000 mL Beakers • 37.0 °C Medium • Borosilicate',
    accentHex: '#06B6D4',
    explodeOffset: [-0.36, 0.04, 0.34],
  },
  di_basket_racks: {
    id: 'di_basket_racks',
    nameAr: 'سلتا التفكك السداسيتان مع الأقراص والشبكة السفلية',
    nameEn: '2 Six-Tube Basket-Rack Assemblies & Disks',
    roleAr:
      'كل سلة تضم 6 أنابيب زجاجية عمودية مثبتة بين قرصين مع شبكة سلكية فولاذية سفلية (10-mesh) وأقراص مقعرة لمراقبة التفكك التام.',
    roleEn:
      'Dual USP <701> basket racks, each housing six glass tubes capped at the bottom with 10-mesh stainless wire cloth and guided disks.',
    specsAr: 'سلتان × 6 أنابيب • شبكة 10-mesh • أقراص موجهة',
    specsEn: '2× 6-Tube Racks • 10-Mesh Screen • Guided Disks',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.38, 0.24],
  },
  di_lift_arms: {
    id: 'di_lift_arms',
    nameAr: 'أذرع التعليق الميكانيكية ومستشعر الحرارة Pt100',
    nameEn: 'Oscillating Lift Arms & Temp Sensor',
    roleAr:
      'أذرع فولاذية متوازنة تربط السلتين بمحور الرفع الخلفي وتحمل مسبار Pt100 المغمور لمراقبة حرارة الوسط بدقة.',
    roleEn:
      'Counterbalanced stainless hanger arms coupling both baskets to the vertical drive shaft while carrying the immersion Pt100 probe.',
    specsAr: 'تعليق متوازن • مسبار Pt100 • فك وتثبيت سريع',
    specsEn: 'Balanced Hanger Arms • Pt100 Probe • Quick Latch',
    accentHex: '#64748B',
    explodeOffset: [0, 0.38, -0.06],
  },
  di_touch_controller: {
    id: 'di_touch_controller',
    nameAr: 'وحدة التحكم الرقمية ومؤقتات المحطتين (37.0 °C)',
    nameEn: 'Touchscreen Controller — 37.0 °C / Timers',
    roleAr:
      'شاشة لمس أمامية تضبط وتعرض حرارة الحمام (37.0 °C) ومؤقتين مستقلين لكل سلة تفكك مع تنبيه صوتي عند انتهاء الاختبار.',
    roleEn:
      'Angled digital console managing bath temperature (37.0 °C) alongside independent elapsed timers for Station A and Station B.',
    specsAr: '37.0 °C • مؤقتان مستقلان • USP <701>',
    specsEn: '37.0 °C • Dual Timers • USP <701>',
    accentHex: '#0284C7',
    explodeOffset: [0.34, 0.06, 0.36],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.96, 3.0],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createDisintegrationScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(18, 18, 10, 140);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('DISINTEGRATION  •  USP <701>', 42, 42);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('37.0°C', 42, 106);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('A: 12:45', 290, 82);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('B: 15:00', 290, 120);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('● 30 CPM   •   BATH READY', 42, 148);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_disintegration_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.34, metalness: 0.12 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.3 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.36 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.9 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.24 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.22 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.8 });
  const tabletMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.48, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  const bathGlass = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.34,
    roughness: 0.1,
    depthWrite: false,
  });
  const tubeGlass = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.52,
    roughness: 0.08,
    depthWrite: false,
  });

  const footH = 0.036;

  // 1. MAIN DRIVE FRAME & LIFTING COLUMN (FIXED)
  const frameGroup = new THREE.Group();
  [
    [-0.50, -0.34],
    [0.50, -0.34],
    [-0.50, 0.34],
    [0.50, 0.34],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    frameGroup.add(f);
  });

  const baseBox = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.22, 0.82), bodyWhite);
  baseBox.position.set(0, footH + 0.11, 0);
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.075, 0.84), navyMat);
  skirt.position.set(0, footH + 0.0375, 0);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.024, 0.84), tealMat);
  trim.position.set(0, footH + 0.215, 0);

  // Rear vertical lift column tower + twin chrome guide rods
  const colHousing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.90, 0.22), navyMat);
  colHousing.position.set(0, footH + 0.67, -0.28);
  [-0.14, 0.14].forEach((gx) => {
    const guide = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.88, 12), steelMat);
    guide.position.set(gx, footH + 0.67, -0.15);
    frameGroup.add(guide);
  });
  frameGroup.add(baseBox, skirt, trim, colHousing);
  registerInstrumentPart(root, frameGroup, partsMeta.di_drive_frame, handles);

  // 2. TRANSPARENT HEATED WATER BATH & IMMERSION HEATER (+Z)
  const bathGroup = new THREE.Group();
  const bathW = 1.02;
  const bathD = 0.46;
  const bathH = 0.34;
  const bathY = footH + 0.23;
  const bathZ = 0.12;

  const bF = new THREE.Mesh(new THREE.BoxGeometry(bathW, bathH, 0.018), bathGlass);
  bF.position.set(0, bathY + bathH / 2, bathZ + bathD / 2);
  const bB = bF.clone();
  bB.position.z = bathZ - bathD / 2;
  const bL = new THREE.Mesh(new THREE.BoxGeometry(0.018, bathH, bathD), bathGlass);
  bL.position.set(-bathW / 2, bathY + bathH / 2, bathZ);
  const bR = bL.clone();
  bR.position.x = bathW / 2;

  const bRim = new THREE.Mesh(new THREE.BoxGeometry(bathW + 0.03, 0.022, 0.028), tealMat);
  bRim.position.set(0, bathY + bathH, bathZ + bathD / 2);
  const bathWater = new THREE.Mesh(new THREE.BoxGeometry(bathW - 0.05, 0.24, bathD - 0.05), waterMat);
  bathWater.position.set(0, bathY + 0.13, bathZ);
  const heaterRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.012, 8, 22), copperMat);
  heaterRing.rotation.x = Math.PI / 2;
  heaterRing.position.set(0, bathY + 0.04, bathZ);

  bathGroup.add(bF, bB, bL, bR, bRim, bathWater, heaterRing);
  registerInstrumentPart(root, bathGroup, partsMeta.di_water_bath, handles);

  // 3. 2 GLASS 1000 mL BEAKERS & TEST MEDIUM (-X, +Z)
  const bkrGroup = new THREE.Group();
  [-0.27, 0.27].forEach((bx) => {
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.15, 0.34, 22, 1, true), tubeGlass);
    wall.position.set(bx, bathY + 0.18, bathZ);
    const med = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.142, 0.23, 20), waterMat);
    med.position.set(bx, bathY + 0.125, bathZ);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.009, 6, 22), steelMat);
    lip.rotation.x = Math.PI / 2;
    lip.position.set(bx, bathY + 0.35, bathZ);
    bkrGroup.add(wall, med, lip);
  });
  registerInstrumentPart(root, bkrGroup, partsMeta.di_test_beakers, handles);

  // 4. 2 SIX-TUBE BASKET-RACK ASSEMBLIES & DISKS (+Y, +Z)
  const rackGroup = new THREE.Group();
  const rkY = bathY + 0.32;
  [-0.27, 0.27].forEach((bx) => {
    const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.02, 20), navyMat);
    topDisc.position.set(bx, rkY + 0.15, bathZ);
    const botDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.022, 20), tealMat);
    botDisc.position.set(bx, rkY - 0.11, bathZ);
    const centerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 10), steelMat);
    centerRod.position.set(bx, rkY + 0.05, bathZ);
    rackGroup.add(topDisc, botDisc, centerRod);

    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      const tx = bx + Math.cos(a) * 0.072;
      const tz = bathZ + Math.sin(a) * 0.072;
      const gTube = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.24, 12), tubeGlass);
      gTube.position.set(tx, rkY + 0.02, tz);
      const tab = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.012, 10), tabletMat);
      tab.position.set(tx, rkY - 0.085, tz);
      rackGroup.add(gTube, tab);
    }
  });
  registerInstrumentPart(root, rackGroup, partsMeta.di_basket_racks, handles);

  // 5. OSCILLATING LIFT ARMS & PT100 SENSOR (+Y)
  const armGroup = new THREE.Group();
  const armY = footH + 0.90;
  const crossHead = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.065, 0.10), slateMat);
  crossHead.position.set(0, armY, -0.15);
  [-0.27, 0.27].forEach((ax) => {
    const hanger = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.036, 0.30), steelMat);
    hanger.position.set(ax, armY - 0.01, 0.0);
    const dropPin = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.22, 10), steelMat);
    dropPin.position.set(ax, armY - 0.12, bathZ);
    armGroup.add(hanger, dropPin);
  });
  const pt100 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.42, 10), cyanMat);
  pt100.position.set(0, armY - 0.30, bathZ - 0.10);
  armGroup.add(crossHead, pt100);
  registerInstrumentPart(root, armGroup, partsMeta.di_lift_arms, handles);

  // 6. TOUCHSCREEN CONTROLLER — 37.0 °C / TIMERS (+X, +Z)
  const uiGroup = new THREE.Group();
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0, footH + 0.125, 0.42);
  scrPivot.rotation.x = -0.32;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.19, 0.042), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.155),
    new THREE.MeshBasicMaterial({ map: createDisintegrationScreenTexture() })
  );
  lcd.position.set(0, 0, 0.023);
  scrPivot.add(bezel, lcd);
  uiGroup.add(scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.di_touch_controller, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
