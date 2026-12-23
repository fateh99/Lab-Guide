import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  us_outer_housing: {
    id: 'us_outer_housing',
    nameAr: 'الهيكل الخارجي وصمام التصريف الجانبي',
    nameEn: 'Outer Housing & Side Drain Valve',
    roleAr:
      'هيكل خارجي متين من الفولاذ المصقول مقاوم لرذاذ السوائل والاهتزازات الصوتية مع صمام تصريف جانبي كروي لتفريغ ماء الحمام بأمان وسرعة.',
    roleEn:
      'Splash-proof brushed stainless enclosure damping acoustic vibration, equipped with a side ball-valve drain for fast, safe tank emptying.',
    specsAr: 'فولاذ مقاوم للرذاذ • صمام تصريف جانبي • مقابض حمل',
    specsEn: 'Brushed Stainless Shell • Side Ball Drain • Carry Handles',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  us_acoustic_lid: {
    id: 'us_acoustic_lid',
    nameAr: 'غطاء تقليل الضوضاء والمقبض العلوي',
    nameEn: 'Noise-Reduction Lid & Handle',
    roleAr:
      'يخفض مستوى ضجيج التكهّف الفوق صوتي ويمنع تبخّر المذيبات والحرارة مع إعادة تكثيف البخار داخل الحوض لتقليل الفاقد.',
    roleEn:
      'Acoustic stainless cover reducing cavitation noise, minimizing heat loss and solvent evaporation while returning condensate to the bath.',
    specsAr: 'عزل صوتي • جوان مانع للتبخّر • مقبض بارد الملمس',
    specsEn: 'Noise-Damping Lid • Vapor Seal Rim • Cool-Touch Handle',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.54, -0.22],
  },
  us_mesh_basket: {
    id: 'us_mesh_basket',
    nameAr: 'سلة الشبكة السلكية ودوارق العينات',
    nameEn: 'Wire Mesh Basket & Sample Flasks',
    roleAr:
      'تحافظ السلة على تعليق القوارير فوق قاع الحوض لتفادي تلف المحولات الكهرضغطية وتضمن توزيعاً متجانساً لطاقة الموجات فوق الصوتية.',
    roleEn:
      'Suspended stainless wire basket keeping glassware off the vibrating tank floor for even ultrasonic energy transfer and transducer safety.',
    specsAr: 'سلة معلّقة خفيفة • دوارق بوروسيليكات • إسناد جانبي',
    specsEn: 'Suspended Wire Frame • Borosilicate Flasks • Rest Handles',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.42, 0.28],
  },
  us_inner_tank: {
    id: 'us_inner_tank',
    nameAr: 'الحوض الداخلي المصقول ووسط الاقتران المائي',
    nameEn: 'Stainless Tank & Coupling Liquid',
    roleAr:
      'حوض ملحوم من الفولاذ المقاوم للتآكل مملوء بسائل اقتران مائي ينقل موجات التكهف الميكروسكوبية إلى العينات الزجاجية للتفكيك ونزع الغازات.',
    roleEn:
      'Corrosion-resistant deep-drawn stainless basin filled with aqueous coupling liquid transmitting cavitation bubbles into sample glassware.',
    specsAr: 'فولاذ 304 غير ملحوم • علامة مستوى السائل • نقل صوتي متجانس',
    specsEn: 'Deep-Drawn 304 Tank • Fill-Line Mark • Coupling Medium',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.24, 0],
  },
  us_piezo_heaters: {
    id: 'us_piezo_heaters',
    nameAr: 'المحولات الكهرضغطية وشريحة التسخين',
    nameEn: 'Piezoelectric Transducers & Heater Strip',
    roleAr:
      'تحوّل الإشارة الكهربائية عالية التردد إلى اهتزازات ميكانيكية (37 / 80 kHz) أسفل الحوض مع شريحة تسخين حراري للتحكم حتى 80 °C.',
    roleEn:
      'Bottom-bonded piezoelectric sandwich transducers converting high-frequency pulses into 37/80 kHz cavitation alongside a planar heater pad.',
    specsAr: '4 محولات PZT • تردد مزدوج 37/80 kHz • تسخين حتى 80 °C',
    specsEn: '4× PZT Transducers • Dual 37/80 kHz • Thermal Pad ≤ 80 °C',
    accentHex: '#F59E0B',
    explodeOffset: [-0.36, 0.14, 0.22],
  },
  us_control_panel: {
    id: 'us_control_panel',
    nameAr: 'لوحة التحكم الرقمية (التردد / Sweep / Degas)',
    nameEn: 'Digital Control Panel (kHz / Sweep / Degas)',
    roleAr:
      'واجهة أمامية مائلة مقاومة للانسكاب تعرض التردد الفعلي والحرارة والمؤقت وتتيح أوضاع Sweep للتوزيع المتجانس وDegas لنزع الهواء المذاب.',
    roleEn:
      'Splash-sealed angled console showing live kHz, temperature, and timer with dedicated Sweep field-homogenization and Degas modes.',
    specsAr: '37 kHz / 40 °C / 15:00 • وضع Sweep و Degas • لوحة غشائية',
    specsEn: '37 kHz / 40 °C / 15:00 • Sweep & Degas • Sealed Keypad',
    accentHex: '#0284C7',
    explodeOffset: [0.34, 0.08, 0.42],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.82, 1.16, 2.9],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createUltrasonicScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071420';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 10, 140);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('ULTRASONIC BATH • DIGITAL', 42, 42);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('37 kHz', 42, 104);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('40°C', 260, 96);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('15:00', 382, 96);

    ctx.fillStyle = '#0f3940';
    ctx.fillRect(42, 122, 118, 30);
    ctx.fillRect(174, 122, 118, 30);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText('● SWEEP', 56, 143);
    ctx.fillText('● DEGAS', 188, 143);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 15px ui-monospace, monospace';
    ctx.fillText('HEATER: ON   •   TIMER', 310, 143);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_ultrasonic_bath_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdce5ee, roughness: 0.24, metalness: 0.82 });
  const tankMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.18, metalness: 0.9 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.28 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.36 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.24 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.78 });
  const heaterMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.52, metalness: 0.18 });
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.36, metalness: 0.08 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const liquidMat = new THREE.MeshStandardMaterial({
    color: 0x67e8f9,
    transparent: true,
    opacity: 0.38,
    roughness: 0.12,
    depthWrite: false,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.48,
    roughness: 0.08,
    depthWrite: false,
  });
  const sampleAmberMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.56,
    roughness: 0.14,
    depthWrite: false,
  });
  const sampleTealMat = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    transparent: true,
    opacity: 0.56,
    roughness: 0.14,
    depthWrite: false,
  });

  const footH = 0.036;
  const outerW = 1.30;
  const outerD = 0.84;
  const outerH = 0.52;
  const centerZ = -0.02;

  // 1. OUTER HOUSING & SIDE DRAIN VALVE (FIXED)
  const housing = new THREE.Group();
  [
    [-0.54, -0.34],
    [0.54, -0.34],
    [-0.54, 0.30],
    [0.54, 0.30],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.062, footH, 12), rubberMat);
    f.position.set(fx, footH / 2, fz);
    housing.add(f);
  });

  const baseSkirt = new THREE.Mesh(new THREE.BoxGeometry(outerW, 0.075, outerD), navyMat);
  baseSkirt.position.set(0, footH + 0.0375, centerZ);

  // Outer shell built from 4 walls + floor so tank cavity reads authentically
  const wallT = 0.06;
  const shellBottom = new THREE.Mesh(new THREE.BoxGeometry(outerW, 0.04, outerD), steelMat);
  shellBottom.position.set(0, footH + 0.095, centerZ);

  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(outerW, outerH - 0.1, wallT), steelMat);
  frontWall.position.set(0, footH + 0.075 + (outerH - 0.1) / 2, centerZ + outerD / 2 - wallT / 2);
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(outerW, outerH - 0.1, wallT), steelMat);
  backWall.position.set(0, footH + 0.075 + (outerH - 0.1) / 2, centerZ - outerD / 2 + wallT / 2);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, outerH - 0.1, outerD - wallT * 2), steelMat);
  leftWall.position.set(-outerW / 2 + wallT / 2, footH + 0.075 + (outerH - 0.1) / 2, centerZ);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, outerH - 0.1, outerD - wallT * 2), steelMat);
  rightWall.position.set(outerW / 2 - wallT / 2, footH + 0.075 + (outerH - 0.1) / 2, centerZ);

  // Teal upper trim collar
  const collarY = footH + outerH - 0.015;
  const collarF = new THREE.Mesh(new THREE.BoxGeometry(outerW + 0.02, 0.026, 0.07), tealMat);
  collarF.position.set(0, collarY, centerZ + outerD / 2 - 0.025);
  const collarB = new THREE.Mesh(new THREE.BoxGeometry(outerW + 0.02, 0.026, 0.07), tealMat);
  collarB.position.set(0, collarY, centerZ - outerD / 2 + 0.025);
  const collarL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.026, outerD - 0.04), tealMat);
  collarL.position.set(-outerW / 2 + 0.025, collarY, centerZ);
  const collarR = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.026, outerD - 0.04), tealMat);
  collarR.position.set(outerW / 2 - 0.025, collarY, centerZ);

  // Side recessed carry handles
  [-1, 1].forEach((side) => {
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, 0.28), slateMat);
    hBar.position.set(side * (outerW / 2 + 0.028), footH + 0.40, centerZ);
    const hPost1 = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, 0.036), navyMat);
    hPost1.position.set(side * (outerW / 2 + 0.014), footH + 0.40, centerZ - 0.12);
    const hPost2 = hPost1.clone();
    hPost2.position.z = centerZ + 0.12;
    housing.add(hBar, hPost1, hPost2);
  });

  // Side drain valve (+X right flank)
  const drainStem = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.09, 12), brassMat);
  drainStem.rotation.z = Math.PI / 2;
  drainStem.position.set(outerW / 2 + 0.042, footH + 0.16, centerZ + 0.14);
  const valveBody = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.06, 12), brassMat);
  valveBody.position.set(outerW / 2 + 0.088, footH + 0.16, centerZ + 0.14);
  const valveBarb = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.021, 0.065, 10), steelMat);
  valveBarb.rotation.z = Math.PI / 2;
  valveBarb.position.set(outerW / 2 + 0.132, footH + 0.16, centerZ + 0.14);
  const valveLever = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.016, 0.105), tealMat);
  valveLever.position.set(outerW / 2 + 0.088, footH + 0.20, centerZ + 0.175);

  housing.add(
    baseSkirt,
    shellBottom,
    frontWall,
    backWall,
    leftWall,
    rightWall,
    collarF,
    collarB,
    collarL,
    collarR,
    drainStem,
    valveBody,
    valveBarb,
    valveLever
  );
  registerInstrumentPart(root, housing, partsMeta.us_outer_housing, handles);

  // 2. NOISE-REDUCTION LID & HANDLE (+Y, -Z)
  const lidGroup = new THREE.Group();
  const lidY = footH + outerH + 0.02;
  const lidPlate = new THREE.Mesh(new THREE.BoxGeometry(outerW + 0.03, 0.036, outerD + 0.03), steelMat);
  lidPlate.position.set(0, lidY + 0.018, centerZ);
  const lidGasket = new THREE.Mesh(new THREE.BoxGeometry(outerW - 0.08, 0.02, outerD - 0.08), rubberMat);
  lidGasket.position.set(0, lidY - 0.008, centerZ);
  const lidStrip = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.008, 0.05), tealMat);
  lidStrip.position.set(0, lidY + 0.039, centerZ + 0.24);

  const handleL = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.072, 0.042), navyMat);
  handleL.position.set(-0.18, lidY + 0.068, centerZ);
  const handleR = handleL.clone();
  handleR.position.x = 0.18;
  const handleGrip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.028, 0.048), tealMat);
  handleGrip.position.set(0, lidY + 0.104, centerZ);

  lidGroup.add(lidPlate, lidGasket, lidStrip, handleL, handleR, handleGrip);
  registerInstrumentPart(root, lidGroup, partsMeta.us_acoustic_lid, handles);

  // 3. WIRE MESH BASKET & SAMPLE FLASKS (+Y, +Z) — lightweight low-poly bars
  const basketGroup = new THREE.Group();
  const bkW = 1.02;
  const bkD = 0.56;
  const bkH = 0.21;
  const bkBottomY = footH + 0.27;
  const rBar = 0.009;
  const railGeoX = new THREE.BoxGeometry(bkW, rBar * 2, rBar * 2);
  const railGeoZ = new THREE.BoxGeometry(rBar * 2, rBar * 2, bkD);
  const postGeo = new THREE.BoxGeometry(rBar * 2, bkH, rBar * 2);

  // Bottom and top perimeter rails
  [bkBottomY, bkBottomY + bkH].forEach((ry) => {
    const rF = new THREE.Mesh(railGeoX, tankMat);
    rF.position.set(0, ry, centerZ + bkD / 2);
    const rB = rF.clone();
    rB.position.z = centerZ - bkD / 2;
    const rL = new THREE.Mesh(railGeoZ, tankMat);
    rL.position.set(-bkW / 2, ry, centerZ);
    const rR = rL.clone();
    rR.position.x = bkW / 2;
    basketGroup.add(rF, rB, rL, rR);
  });

  // 4 corner posts
  [
    [-bkW / 2, -bkD / 2],
    [bkW / 2, -bkD / 2],
    [-bkW / 2, bkD / 2],
    [bkW / 2, bkD / 2],
  ].forEach(([px, pz]) => {
    const p = new THREE.Mesh(postGeo, tankMat);
    p.position.set(px, bkBottomY + bkH / 2, centerZ + pz);
    basketGroup.add(p);
  });

  // Sparse bottom crossbars (low-poly mesh effect)
  const crossGeoZ = new THREE.BoxGeometry(rBar * 1.4, rBar * 1.2, bkD);
  [-0.34, -0.17, 0, 0.17, 0.34].forEach((cx) => {
    const bar = new THREE.Mesh(crossGeoZ, tankMat);
    bar.position.set(cx, bkBottomY, centerZ);
    basketGroup.add(bar);
  });
  const crossGeoX = new THREE.BoxGeometry(bkW, rBar * 1.2, rBar * 1.4);
  [-0.14, 0, 0.14].forEach((cz) => {
    const bar = new THREE.Mesh(crossGeoX, tankMat);
    bar.position.set(0, bkBottomY, centerZ + cz);
    basketGroup.add(bar);
  });

  // Basket resting handles
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.016, 0.24), cyanMat);
    ear.position.set(side * (bkW / 2 + 0.045), bkBottomY + bkH + 0.008, centerZ);
    basketGroup.add(ear);
  });

  // 3 Sample flasks seated cleanly inside basket
  const flaskSpecs: Array<{ x: number; z: number; liq: THREE.Material; cap: THREE.Material; beaker?: boolean }> = [
    { x: -0.26, z: centerZ + 0.02, liq: sampleAmberMat, cap: tealMat },
    { x: 0.04, z: centerZ - 0.04, liq: sampleTealMat, cap: cyanMat },
    { x: 0.30, z: centerZ + 0.04, liq: liquidMat, cap: brassMat, beaker: true },
  ];
  flaskSpecs.forEach((f) => {
    if (f.beaker) {
      const bkr = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.084, 0.19, 16), glassMat);
      bkr.position.set(f.x, bkBottomY + 0.10, f.z);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.074, 0.105, 16), f.liq);
      liq.position.set(f.x, bkBottomY + 0.06, f.z);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.009, 6, 16), tankMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(f.x, bkBottomY + 0.195, f.z);
      basketGroup.add(bkr, liq, rim);
    } else {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.092, 0.16, 16), glassMat);
      body.position.set(f.x, bkBottomY + 0.085, f.z);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.036, 0.07, 12), glassMat);
      neck.position.set(f.x, bkBottomY + 0.20, f.z);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.028, 12), f.cap);
      cap.position.set(f.x, bkBottomY + 0.242, f.z);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.082, 0.078, 14), f.liq);
      liq.position.set(f.x, bkBottomY + 0.045, f.z);
      basketGroup.add(body, neck, cap, liq);
    }
  });
  registerInstrumentPart(root, basketGroup, partsMeta.us_mesh_basket, handles);

  // 4. STAINLESS INNER TANK & COUPLING LIQUID (+Y)
  const tankGroup = new THREE.Group();
  const tkW = 1.14;
  const tkD = 0.68;
  const tkH = 0.29;
  const tkBaseY = footH + 0.21;
  const tkT = 0.02;

  const tkFloor = new THREE.Mesh(new THREE.BoxGeometry(tkW, tkT, tkD), tankMat);
  tkFloor.position.set(0, tkBaseY, centerZ);
  const tkF = new THREE.Mesh(new THREE.BoxGeometry(tkW, tkH, tkT), tankMat);
  tkF.position.set(0, tkBaseY + tkH / 2, centerZ + tkD / 2 - tkT / 2);
  const tkB = tkF.clone();
  tkB.position.z = centerZ - tkD / 2 + tkT / 2;
  const tkL = new THREE.Mesh(new THREE.BoxGeometry(tkT, tkH, tkD - tkT * 2), tankMat);
  tkL.position.set(-tkW / 2 + tkT / 2, tkBaseY + tkH / 2, centerZ);
  const tkR = tkL.clone();
  tkR.position.x = tkW / 2 - tkT / 2;

  const couplingLiquid = new THREE.Mesh(new THREE.BoxGeometry(tkW - 0.05, 0.21, tkD - 0.05), liquidMat);
  couplingLiquid.position.set(0, tkBaseY + 0.115, centerZ);

  const fillLine = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.012, 0.008), cyanMat);
  fillLine.position.set(-0.28, tkBaseY + 0.215, centerZ - tkD / 2 + 0.022);

  tankGroup.add(tkFloor, tkF, tkB, tkL, tkR, couplingLiquid, fillLine);
  registerInstrumentPart(root, tankGroup, partsMeta.us_inner_tank, handles);

  // 5. PIEZOELECTRIC TRANSDUCERS & HEATER STRIP (-X, +Z)
  const piezoGroup = new THREE.Group();
  const pzBaseY = footH + 0.135;
  const heaterPad = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.022, 0.50), heaterMat);
  heaterPad.position.set(0, pzBaseY + 0.05, centerZ);
  piezoGroup.add(heaterPad);

  [
    [-0.28, -0.14],
    [0.28, -0.14],
    [-0.28, 0.14],
    [0.28, 0.14],
  ].forEach(([px, pz]) => {
    const piezoTop = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.026, 16), brassMat);
    piezoTop.position.set(px, pzBaseY + 0.026, centerZ + pz);
    const piezoCeramic = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.024, 16), ceramicMat);
    piezoCeramic.position.set(px, pzBaseY + 0.002, centerZ + pz);
    const piezoMass = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.076, 0.036, 16), slateMat);
    piezoMass.position.set(px, pzBaseY - 0.026, centerZ + pz);
    piezoGroup.add(piezoTop, piezoCeramic, piezoMass);
  });

  const busBar = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.014, 0.032), cyanMat);
  busBar.position.set(0, pzBaseY + 0.01, centerZ);
  piezoGroup.add(busBar);
  registerInstrumentPart(root, piezoGroup, partsMeta.us_piezo_heaters, handles);

  // 6. DIGITAL CONTROL PANEL (+X, +Z)
  const panelGroup = new THREE.Group();
  const panelPivot = new THREE.Group();
  panelPivot.position.set(0, footH + 0.25, centerZ + outerD / 2 + 0.032);
  panelPivot.rotation.x = -0.30;

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.28, 0.048), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.64, 0.21),
    new THREE.MeshBasicMaterial({ map: createUltrasonicScreenTexture() })
  );
  lcd.position.set(-0.15, 0, 0.026);

  const btnColors = [tealMat, cyanMat, brassMat, slateMat];
  btnColors.forEach((mat, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const btn = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.072, 0.022), mat);
    btn.position.set(0.28 + col * 0.135, 0.048 - row * 0.096, 0.026);
    panelPivot.add(btn);
  });

  panelPivot.add(bezel, lcd);
  panelGroup.add(panelPivot);
  registerInstrumentPart(root, panelGroup, partsMeta.us_control_panel, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
