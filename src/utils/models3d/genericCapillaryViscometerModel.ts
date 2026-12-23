import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  capv_bath_frame: {
    id: 'capv_bath_frame',
    nameAr: 'الهيكل والإطار الحامل ووحدة الطاقة',
    nameEn: 'Bath Frame & Control Chassis',
    roleAr:
      'قاعدة فولاذية صلبة بإطار رأسي كحلي يحمي الحوض الزجاجي الحراري ويحمل لوحات الطاقة وتصريف الحمام.',
    roleEn:
      'Rigid navy and stainless steel frame supporting the glass constant-temperature bath, power electronics, and bottom drain manifold.',
    specsAr: 'هيكل فولاذي مقاوم • قواعد تسوية • عزل حراري',
    specsEn: 'Rigid Navy/Steel Frame • Leveling Feet • Insulated Base',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  capv_glass_bath: {
    id: 'capv_glass_bath',
    nameAr: 'الحوض الزجاجي الشفاف والوسط الحراري',
    nameEn: 'Transparent Constant-Temp Bath & Fluid',
    roleAr:
      'حوض بوروسيليكات مستطيل شفاف مملوء بوسط حراري (ماء منزوع الأيونات أو زيت سيليكون) يوفّر رؤية واضحة لمسار السائل في الأنابيب الشعرية.',
    roleEn:
      'Clear rectangular borosilicate bath filled with low-turbulence thermal fluid providing full visibility of the capillary timing bulbs.',
    specsAr: 'زجاج بوروسيليكات شفاف • رؤية كاملة 360° • وسط حراري مستقر',
    specsEn: 'Clear Borosilicate Tank • Thermal Fluid • High Clarity',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.22],
  },
  capv_ubbelohde_tubes: {
    id: 'capv_ubbelohde_tubes',
    nameAr: 'أنابيب أوبيلودي الشعرية الزجاجية',
    nameEn: 'Twin Ubbelohde Glass Capillary Tubes',
    roleAr:
      'عمودان زجاجيان شعريان بشكل حرف U مع انتفاخات قياس وتجميع دقيقة لقياس زمن تدفق السائل تحت تأثير الجاذبية وفق ASTM D445 / ISO 3104.',
    roleEn:
      'Twin borosilicate Ubbelohde U-tube capillary viscometers with precision measuring bulbs determining kinematic flow time under gravity.',
    specsAr: 'أنابيب U-Tube مزدوجة • انتفاخات قياس • ASTM D445',
    specsEn: 'Twin Ubbelohde U-Tubes • Measuring Bulbs • ASTM D445',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.22, 0.14],
  },
  capv_optical_sensors: {
    id: 'capv_optical_sensors',
    nameAr: 'حلقات الكشف الضوئي لسطح السائل',
    nameEn: 'Optical Meniscus Sensor Brackets',
    roleAr:
      'حلقات استشعار بصرية بالأشعة تحت الحمراء مثبّتة حول علامتي البداية والنهاية لالتقاط لحظة مرور سطح السائل (Meniscus) بدقة جزء من الألف من الثانية.',
    roleEn:
      'Dual-level optical meniscus sensor brackets wrapping upper and lower timing marks to detect fluid transit with millisecond resolution.',
    specsAr: 'كشف ضوئي IR • علامتا بدء/نهاية • دقة 0.001 s',
    specsEn: 'Optical Meniscus Sensors • Dual Timing Marks • 0.001 s',
    accentHex: '#F59E0B',
    explodeOffset: [-0.24, 0.12, 0],
  },
  capv_heater_circulator: {
    id: 'capv_heater_circulator',
    nameAr: 'وحدة التسخين والتدوير الخلفية ومسبار Pt100',
    nameEn: 'Immersion Heater/Circulator & Pt100 Probe',
    roleAr:
      'ملف تسخين غاطس ومضخة تدوير مع مسبار Pt100 لتثبيت حرارة الحوض عند 40.00 °C أو 100.00 °C بانحراف لا يتجاوز ±0.01 °C.',
    roleEn:
      'Rear immersion heater coil, impeller circulator, and reference Pt100 probe holding bath stability within ±0.01 °C at 40.00 °C.',
    specsAr: 'ثبات ±0.01 °C • تسخين وتدوير • مسبار Pt100',
    specsEn: '±0.01 °C Stability • Immersion Coil • Pt100 Reference',
    accentHex: '#EF4444',
    explodeOffset: [0, 0.20, -0.06],
  },
  capv_manifold_display: {
    id: 'capv_manifold_display',
    nameAr: 'وحدة الصمامات/المضخة للتفريغ والغسيل وشاشة التحكم',
    nameEn: 'Vacuum/Rinse Manifold & cSt Display',
    roleAr:
      'وحدة جانبية لصمامات التفريغ والغسيل والتجفيف الآلي للأنابيب الشعرية، متصلة بشاشة لمس تعرض اللزوجة الكينماتيكية (mm²/s / cSt) والحرارة 40.00 °C.',
    roleEn:
      'Side automated vacuum, solvent rinse, and drying valve manifold paired with a live touchscreen reporting mm²/s (cSt) at 40.00 °C.',
    specsAr: 'mm²/s (cSt) / 40.00 °C • غسيل وتجفيف آلي • تفريغ متحكم به',
    specsEn: 'mm²/s (cSt) • 40.00 °C • Auto Rinse/Dry Manifold',
    accentHex: '#0284C7',
    explodeOffset: [0.24, 0.04, 0.16],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.80, 0.88, 3.05],
  fovDeg: 36,
  targetHeightFill: 0.67,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.85,
};

function createCapillaryScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = '#0d9488';
    ctx.fillRect(18, 18, 476, 36);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('UBBELOHDE VISCOMETER  •  ASTM D445', 28, 42);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 56px ui-monospace, monospace';
    ctx.fillText('46.28', 30, 118);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('mm²/s (cSt)', 244, 114);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(30, 140, 452, 42);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('BATH: 40.00 °C   ±0.01', 46, 170);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText('● CH1: 142.318 s   CH2: 142.295 s', 30, 218);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_capillary_viscometer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const bodyWhite = new THREE.MeshStandardMaterial({ color: 0xe6edf4, roughness: 0.30, metalness: 0.24 });
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.34 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.38 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.90 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.22 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.26, metalness: 0.20 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.30, metalness: 0.22 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.90 });

  const bathGlassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const bathFluidMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.26,
    roughness: 0.12,
    depthWrite: false,
  });
  const tubeGlassMat = new THREE.MeshStandardMaterial({
    color: 0xf0f9ff,
    transparent: true,
    opacity: 0.56,
    roughness: 0.08,
    depthWrite: false,
  });
  const oilMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.72,
    roughness: 0.16,
    depthWrite: false,
  });

  const footH = 0.042;
  const plinthH = 0.18;
  const deckY = footH + plinthH; // 0.222
  const bathW = 0.56;
  const bathH = 0.56;
  const bathD = 0.36;
  const bathX = -0.10;

  // 1. BATH FRAME & CONTROL CHASSIS (FIXED)
  const frameGroup = new THREE.Group();
  [
    [-0.38, -0.16],
    [0.36, -0.16],
    [-0.38, 0.16],
    [0.36, 0.16],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.048, footH, 14), rubberMat);
    f.position.set(fx, footH / 2, fz);
    frameGroup.add(f);
  });

  const baseBox = new THREE.Mesh(new THREE.BoxGeometry(0.88, plinthH - 0.02, 0.44), navyMat);
  baseBox.position.set(0, footH + (plinthH - 0.02) / 2, 0);
  const deckTop = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.032, 0.46), bodyWhite);
  deckTop.position.set(0, deckY - 0.016, 0);
  const tealStrip = new THREE.Mesh(new THREE.BoxGeometry(0.906, 0.02, 0.466), tealMat);
  tealStrip.position.set(0, footH + 0.045, 0);

  // Corner vertical frame posts around glass bath
  [
    [bathX - bathW / 2, -bathD / 2],
    [bathX + bathW / 2, -bathD / 2],
    [bathX - bathW / 2, bathD / 2],
    [bathX + bathW / 2, bathD / 2],
  ].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.026, bathH + 0.02, 0.026), navyMat);
    post.position.set(px, deckY + bathH / 2, pz);
    frameGroup.add(post);
  });
  // Top bath bezel rim
  const rimF = new THREE.Mesh(new THREE.BoxGeometry(bathW + 0.03, 0.028, 0.032), navyMat);
  rimF.position.set(bathX, deckY + bathH + 0.01, bathD / 2);
  const rimB = rimF.clone();
  rimB.position.z = -bathD / 2;
  const rimL = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.028, bathD + 0.03), navyMat);
  rimL.position.set(bathX - bathW / 2, deckY + bathH + 0.01, 0);
  const rimR = rimL.clone();
  rimR.position.x = bathX + bathW / 2;

  frameGroup.add(baseBox, deckTop, tealStrip, rimF, rimB, rimL, rimR);
  registerInstrumentPart(root, frameGroup, partsMeta.capv_bath_frame, handles);

  // 2. TRANSPARENT CONSTANT-TEMP BATH & FLUID (+Z)
  const bathGroup = new THREE.Group();
  const bathTank = new THREE.Mesh(new THREE.BoxGeometry(bathW - 0.02, bathH - 0.02, bathD - 0.02), bathGlassMat);
  bathTank.position.set(bathX, deckY + bathH / 2, 0);
  const bathFluid = new THREE.Mesh(new THREE.BoxGeometry(bathW - 0.05, bathH - 0.08, bathD - 0.05), bathFluidMat);
  bathFluid.position.set(bathX, deckY + (bathH - 0.08) / 2 + 0.01, 0);

  // Upper stainless mounting cover plate over bath
  const topPlate = new THREE.Mesh(new THREE.BoxGeometry(bathW - 0.01, 0.02, bathD - 0.01), steelMat);
  topPlate.position.set(bathX, deckY + bathH + 0.022, 0);

  bathGroup.add(bathTank, bathFluid, topPlate);
  registerInstrumentPart(root, bathGroup, partsMeta.capv_glass_bath, handles);

  // 3. TWIN UBBELOHDE GLASS CAPILLARY TUBES (+Y, +Z)
  const tubesGroup = new THREE.Group();
  const tubeXs = [bathX - 0.12, bathX + 0.08];
  tubeXs.forEach((tx) => {
    // Signature 3-arm Ubbelohde U-tube silhouette with measuring bulbs
    const mainLoop = new THREE.CatmullRomCurve3([
      new THREE.Vector3(tx - 0.048, deckY + bathH + 0.12, 0.02),
      new THREE.Vector3(tx - 0.048, deckY + 0.16, 0.02),
      new THREE.Vector3(tx - 0.028, deckY + 0.08, 0.02),
      new THREE.Vector3(tx + 0.028, deckY + 0.08, 0.02),
      new THREE.Vector3(tx + 0.048, deckY + 0.16, 0.02),
      new THREE.Vector3(tx + 0.048, deckY + bathH + 0.12, 0.02),
    ]);
    const uTube = new THREE.Mesh(new THREE.TubeGeometry(mainLoop, 32, 0.011, 10, false), tubeGlassMat);

    // Center vent/capillary leg
    const ventLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, bathH + 0.04, 10), tubeGlassMat);
    ventLeg.position.set(tx, deckY + (bathH + 0.04) / 2 + 0.10, 0.02);

    // Lower reservoir bulb (amber oil inside)
    const bulbLowGlass = new THREE.Mesh(new THREE.SphereGeometry(0.036, 16, 14), tubeGlassMat);
    bulbLowGlass.scale.set(1, 1.35, 1);
    bulbLowGlass.position.set(tx - 0.048, deckY + 0.15, 0.02);
    const bulbLowOil = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 12), oilMat);
    bulbLowOil.scale.set(1, 1.15, 1);
    bulbLowOil.position.set(tx - 0.048, deckY + 0.135, 0.02);

    // Upper measuring bulb
    const bulbUpGlass = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 12), tubeGlassMat);
    bulbUpGlass.scale.set(1, 1.3, 1);
    bulbUpGlass.position.set(tx + 0.048, deckY + 0.39, 0.02);
    const bulbUpOil = new THREE.Mesh(new THREE.SphereGeometry(0.019, 12, 10), oilMat);
    bulbUpOil.scale.set(1, 1.15, 1);
    bulbUpOil.position.set(tx + 0.048, deckY + 0.38, 0.02);

    // Small timing bulb right above lower capillary
    const bulbMid = new THREE.Mesh(new THREE.SphereGeometry(0.020, 12, 10), tubeGlassMat);
    bulbMid.position.set(tx + 0.048, deckY + 0.24, 0.02);

    // Top teal silicone tubing caps/holders
    [-0.048, 0, 0.048].forEach((ox) => {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.017, 0.034, 10), tealMat);
      cap.position.set(tx + ox, deckY + bathH + 0.125, 0.02);
      tubesGroup.add(cap);
    });
    const holderBar = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.022, 0.056), slateMat);
    holderBar.position.set(tx, deckY + bathH + 0.045, 0.02);

    tubesGroup.add(uTube, ventLeg, bulbLowGlass, bulbLowOil, bulbUpGlass, bulbUpOil, bulbMid, holderBar);
  });
  registerInstrumentPart(root, tubesGroup, partsMeta.capv_ubbelohde_tubes, handles);

  // 4. OPTICAL MENISCUS SENSOR BRACKETS (-X, +Y)
  const sensorGroup = new THREE.Group();
  tubeXs.forEach((tx) => {
    [deckY + 0.31, deckY + 0.45].forEach((sy) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.030, 0.008, 8, 18), navyMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(tx + 0.048, sy, 0.02);
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 0.016), amberMat);
      led.position.set(tx + 0.048, sy, 0.054);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 0.08), slateMat);
      arm.position.set(tx + 0.048, sy, -0.025);
      sensorGroup.add(ring, led, arm);
    });
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.24, 8), steelMat);
    rail.position.set(tx + 0.048, deckY + 0.39, -0.065);
    sensorGroup.add(rail);
  });
  registerInstrumentPart(root, sensorGroup, partsMeta.capv_optical_sensors, handles);

  // 5. IMMERSION HEATER/CIRCULATOR & Pt100 PROBE (+Y)
  const heatGroup = new THREE.Group();
  const circHead = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.15), navyMat);
  circHead.position.set(bathX + 0.16, deckY + bathH + 0.095, -0.09);
  const circCap = new THREE.Mesh(new THREE.BoxGeometry(0.186, 0.020, 0.156), tealMat);
  circCap.position.set(bathX + 0.16, deckY + bathH + 0.165, -0.09);

  // Submerged immersion heater coil
  const coilPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    const a = t * Math.PI * 5;
    coilPts.push(new THREE.Vector3(bathX + 0.17 + Math.cos(a) * 0.042, deckY + 0.09 + t * 0.36, -0.09 + Math.sin(a) * 0.042));
  }
  const heaterCoil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 36, 0.007, 6, false), steelMat);

  // Reference Pt100 stainless probe
  const pt100 = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.48, 10), steelMat);
  pt100.position.set(bathX - 0.21, deckY + 0.34, -0.09);
  const ptHead = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.055, 10), cyanMat);
  ptHead.position.set(bathX - 0.21, deckY + bathH + 0.055, -0.09);

  heatGroup.add(circHead, circCap, heaterCoil, pt100, ptHead);
  registerInstrumentPart(root, heatGroup, partsMeta.capv_heater_circulator, handles);

  // 6. VACUUM/RINSE MANIFOLD & cSt DISPLAY (+X, +Z)
  const uiGroup = new THREE.Group();
  const sideTower = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.46, 0.34), bodyWhite);
  sideTower.position.set(0.32, deckY + 0.23, 0);
  const towerCap = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.032, 0.35), navyMat);
  towerCap.position.set(0.32, deckY + 0.47, 0);

  // 3 solenoid valve ports for vacuum/rinse/dry
  [0, 1, 2].forEach((i) => {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.045, 12), i === 0 ? tealMat : slateMat);
    port.position.set(0.32, deckY + 0.495, -0.09 + i * 0.09);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.14, 8), cyanMat);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0.18, deckY + 0.56, -0.04 + i * 0.05);
    uiGroup.add(port, tube);
  });

  // Angled cSt touchscreen on front face of side tower
  const scrPivot = new THREE.Group();
  scrPivot.position.set(0.32, deckY + 0.25, 0.185);
  scrPivot.rotation.x = -0.22;
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.135, 0.026), navyMat);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.194, 0.102),
    new THREE.MeshBasicMaterial({ map: createCapillaryScreenTexture() })
  );
  lcd.position.set(0, 0, 0.015);
  scrPivot.add(bezel, lcd);

  uiGroup.add(sideTower, towerCap, scrPivot);
  registerInstrumentPart(root, uiGroup, partsMeta.capv_manifold_display, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return { root, parts: handles, source: 'procedural', triangleCount, boundingBox };
}
