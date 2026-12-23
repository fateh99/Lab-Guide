import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 6 modular sub-assemblies of `generic_uhplc`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  uhplc_frame: {
    id: 'uhplc_frame',
    nameAr: 'الهيكل والإطار الرئيسي',
    nameEn: 'Main Frame & Rigid Capillary Manifold',
    roleAr:
      'يوفر هيكلاً رأسياً مدمجاً وصلباً يتحمل الضغوط الفائقة ويحتضن مسارات الأنابيب الشعرية المعدنية الدقيقة (Stainless Steel) لتقليل الحجم الميت للنظام.',
    roleEn:
      'Provides a compact rigid vertical frame engineered for ultra-high pressures, routing low-dispersion stainless steel capillary manifolds between modules.',
    specsAr: 'هيكل فولاذي مدمج • أنابيب شعرية من الفولاذ المقاوم للصدأ • حجم ميت منخفض',
    specsEn: 'Rigid Compact Chassis • Stainless Capillaries • Ultra-Low Delay Volume',
    accentHex: '#2563EB',
    explodeOffset: [0, 0, 0],
  },
  uhplc_solvent_degasser: {
    id: 'uhplc_solvent_degasser',
    nameAr: 'صينية المذيبات ومزيل الغازات',
    nameEn: 'Solvent Tray & Degasser',
    roleAr:
      'تضم قوارير الطور المتحرك عالية النقاوة فوق وحدة نزع غازات مدمجة عالية الكفاءة لإزالة الهواء المذاب قبل دخوله إلى المضخة الثنائية.',
    roleEn:
      'Houses high-purity mobile phase reservoirs directly above an inline vacuum degasser removing dissolved gases prior to binary high-pressure mixing.',
    specsAr: '3 قوارير بوروسيليكات • تفريغ غازات فوري • خطوط سحب محمية',
    specsEn: '3 Borosilicate Bottles • Inline Vacuum Degassing • Guarded Inlets',
    accentHex: '#14B8A6',
    explodeOffset: [0, 0.72, 0],
  },
  uhplc_binary_pump: {
    id: 'uhplc_binary_pump',
    nameAr: 'المضخة الثنائية عالية الضغط',
    nameEn: 'High-Pressure Binary Pump',
    roleAr:
      'تضخ وتخلط المذيبين بدقة فائقة عند ضغوط تشغيل تصل إلى 1200–1500 bar لدفع الطور المتحرك عبر أعمدة الجسيمات الدقيقة تحت 2 ميكرون.',
    roleEn:
      'Delivers ultra-stable binary gradient mixing at up to 1200–1500 bar to drive mobile phase smoothly through sub-2 µm packed analytical columns.',
    specsAr: 'ضغط حتى 1200+ bar • رأسا ضخ متعاكسان • حساس ضغط رقمي',
    specsEn: 'Up to 1200+ bar • Dual Piston Heads • High-Pressure Transducer',
    accentHex: '#2563EB',
    explodeOffset: [0, 0.08, 0.68],
  },
  uhplc_autosampler: {
    id: 'uhplc_autosampler',
    nameAr: 'حاقن العينات المبرّد',
    nameEn: 'Cooled Autosampler',
    roleAr:
      'يحفظ العينات الحساسة للحرارة داخل حجرة مبردة محكمة الإغلاق ويحقن حجماً ميكروليترياً فائق الدقة عبر صمام حقن عالي الضغط.',
    roleEn:
      'Preserves thermolabile samples inside a sealed refrigerated chamber and executes ultra-low-carryover microliter injections at UHPLC pressures.',
    specsAr: 'تبريد 4–40 °C • إبرة عالية الضغط • حجرة قوارير معزولة',
    specsEn: '4–40 °C Cooling • High-Pressure Needle • Sealed Vial Bay',
    accentHex: '#0EA5E9',
    explodeOffset: [-0.64, 0, 0.52],
  },
  uhplc_column_thermostat: {
    id: 'uhplc_column_thermostat',
    nameAr: 'فرن العمود (Sub-2 µm)',
    nameEn: 'Column Thermostat & Sub-2 µm Column',
    roleAr:
      'يثبّت درجة حرارة العمود التحليلي المحشو بجسيمات أقل من 2 ميكرون لتقليل اللزوجة وتحقيق فصل فائق السرعة والكفاءة.',
    roleEn:
      'Precisely stabilizes the temperature of sub-2 µm particle columns to lower backpressure variance and achieve ultra-fast high-resolution separation.',
    specsAr: 'عمود Sub-2 µm • تسخين وتبريد مزدوج • ملف تسخين مسبق دقيق',
    specsEn: 'Sub-2 µm Column • Dual Peltier Control • Micro Pre-Heater',
    accentHex: '#14B8A6',
    explodeOffset: [0.66, 0, 0.50],
  },
  uhplc_detector_pda: {
    id: 'uhplc_detector_pda',
    nameAr: 'كاشف PDA/UV وخلية التدفق',
    nameEn: 'PDA/UV Detector & Flow Cell',
    roleAr:
      'يلتقط أطياف امتصاص المركبات بسرعة أخذ عينات عالية جداً داخل خلية تدفق متناهية الصغر لمنع اتساع القمم الكروماتوغرافية الحادة.',
    roleEn:
      'Captures rapid full-spectrum photodiode array absorbance inside a low-volume micro flow-cell engineered to preserve sharp UHPLC peaks.',
    specsAr: 'أخذ عينات حتى 240 Hz • خلية تدفق دقيقة • نطاق 190–700 nm',
    specsEn: 'Up to 240 Hz Sampling • Micro Flow Cell • 190–700 nm',
    accentHex: '#2563EB',
    explodeOffset: [0, -0.22, 0.62],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.25, 0.94, 2.75],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createUhplcScreen(title: string, readout: string, sub: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#050b14';
    ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 144);
    ctx.fillStyle = accent;
    ctx.fillRect(20, 22, 10, 116);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText(title, 46, 52);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 48px ui-monospace, monospace';
    ctx.fillText(readout, 46, 106);
    ctx.fillStyle = accent;
    ctx.font = '600 21px ui-monospace, monospace';
    ctx.fillText(sub, 46, 140);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function addLedStrip(parent: THREE.Group, x: number, y: number, z: number, colorHex: string, w = 0.08) {
  const led = new THREE.Mesh(
    new THREE.BoxGeometry(w, 0.014, 0.014),
    new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.9,
      roughness: 0.25,
      metalness: 0.15,
    })
  );
  led.position.set(x, y, z);
  parent.add(led);
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_uhplc`.
 * Sleek dark-navy & royal-blue compact tower with stainless capillary lines and 1200 bar readout.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_uhplc_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeDarkBodyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.34 });
  const makeSlatePanelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x2b394f, roughness: 0.4, metalness: 0.38 });
  const makeTrimMat = (hex: number) =>
    new THREE.MeshStandardMaterial({ color: hex, roughness: 0.28, metalness: 0.56 });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xdbe4ef, roughness: 0.2, metalness: 0.92 });
  const makeBrassMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd4a44a, roughness: 0.26, metalness: 0.85 });
  const makeRubberMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0b1120, roughness: 0.9, metalness: 0.05 });

  const W = 1.08;
  const D = 0.84;

  // Vertical layout stack grounded at y = 0
  const footH = 0.045;
  const detY = footH + 0.16; // height 0.30 -> top 0.36
  const colY = 0.38 + 0.16; // height 0.30 -> top 0.69
  const samY = 0.71 + 0.19; // height 0.36 -> top 1.08
  const pumpY = 1.10 + 0.17; // height 0.32 -> top 1.43
  const degY = 1.45 + 0.095; // height 0.17 -> top 1.63
  const trayY = 1.64;

  // 1. MAIN FRAME & RIGID CAPILLARY MANIFOLD (FIXED CENTER)
  const frameGroup = new THREE.Group();
  const rubber = makeRubberMat();
  const footGeo = new THREE.CylinderGeometry(0.062, 0.07, footH, 14);
  [
    [-0.44, -0.32],
    [0.44, -0.32],
    [-0.44, 0.32],
    [0.44, 0.32],
  ].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(footGeo, rubber);
    foot.position.set(fx, footH / 2, fz);
    frameGroup.add(foot);
  });

  // Compact dark plinth + sharp rear structural spine
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(W + 0.05, 0.04, D + 0.05),
    makeSlatePanelMat()
  );
  plinth.position.set(0, footH + 0.015, 0);
  const spine = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.02, 1.56, 0.24),
    makeDarkBodyMat()
  );
  spine.position.set(0, footH + 0.80, -D / 2 + 0.12);
  frameGroup.add(plinth, spine);

  // Two vertical royal-blue & teal anodized corner pilasters
  const pilasterGeo = new THREE.BoxGeometry(0.048, 1.56, 0.14);
  const pLeft = new THREE.Mesh(pilasterGeo, makeTrimMat(0x2563eb));
  pLeft.position.set(-W / 2 - 0.008, footH + 0.80, -0.02);
  const pRight = new THREE.Mesh(pilasterGeo, makeTrimMat(0x14b8a6));
  pRight.position.set(W / 2 + 0.008, footH + 0.80, -0.02);
  frameGroup.add(pLeft, pRight);

  // Rigid thin stainless steel capillary manifold rails down both sides
  const steelMat = makeSteelMat();
  [-0.515, 0.515].forEach((sx, idx) => {
    const capCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, 1.48, 0.08),
      new THREE.Vector3(sx + (idx === 0 ? -0.025 : 0.025), 1.12, 0.16),
      new THREE.Vector3(sx + (idx === 0 ? -0.025 : 0.025), 0.62, 0.16),
      new THREE.Vector3(sx, 0.22, 0.08),
    ]);
    const capTube = new THREE.Mesh(
      new THREE.TubeGeometry(capCurve, 18, 0.0065, 6, false),
      steelMat
    );
    frameGroup.add(capTube);
  });

  registerInstrumentPart(root, frameGroup, partsMeta.uhplc_frame, handles);

  // 2. SOLVENT TRAY & DEGASSER (+Y)
  const solGroup = new THREE.Group();
  const degBody = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.02, 0.17, D - 0.08),
    makeDarkBodyMat()
  );
  degBody.position.set(0, degY, 0.02);
  const degFront = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.08, 0.11, 0.028),
    makeSlatePanelMat()
  );
  degFront.position.set(0, degY, D / 2 - 0.01);
  solGroup.add(degBody, degFront);
  addLedStrip(solGroup, 0.36, degY, D / 2 + 0.008, '#14b8a6', 0.12);

  // Sleek spill tray + 3 mobile-phase bottles
  const tray = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.04, 0.055, D - 0.14),
    makeSlatePanelMat()
  );
  tray.position.set(0, trayY + 0.0275, -0.02);
  solGroup.add(tray);

  const bottleSpecs = [
    { x: -0.28, color: 0x2563eb, liq: 0x3b82f6, lvl: 0.78 },
    { x: 0.0, color: 0x14b8a6, liq: 0x2dd4bf, lvl: 0.65 },
    { x: 0.28, color: 0x0ea5e9, liq: 0x38bdf8, lvl: 0.52 },
  ];
  bottleSpecs.forEach((b) => {
    const bH = 0.32;
    const base = trayY + 0.055;
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, bH, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xe2e8f0,
        transparent: true,
        opacity: 0.34,
        roughness: 0.08,
        depthWrite: false,
      })
    );
    glass.position.set(b.x, base + bH / 2, -0.03);
    const liqH = bH * 0.76 * b.lvl;
    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.084, 0.084, liqH, 14),
      new THREE.MeshStandardMaterial({
        color: b.liq,
        transparent: true,
        opacity: 0.66,
        roughness: 0.18,
      })
    );
    liquid.position.set(b.x, base + 0.012 + liqH / 2, -0.03);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.056, 0.055, 14),
      makeTrimMat(b.color)
    );
    cap.position.set(b.x, base + bH + 0.035, -0.03);

    // Thin stainless capillary suction line
    const lineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(b.x, base + bH + 0.06, -0.03),
      new THREE.Vector3(b.x, base + bH + 0.13, 0.10),
      new THREE.Vector3(b.x, degY + 0.02, D / 2 - 0.02),
    ]);
    const line = new THREE.Mesh(
      new THREE.TubeGeometry(lineCurve, 10, 0.0055, 6, false),
      makeSteelMat()
    );
    solGroup.add(glass, liquid, cap, line);
  });

  registerInstrumentPart(root, solGroup, partsMeta.uhplc_solvent_degasser, handles);

  // 3. HIGH-PRESSURE BINARY PUMP (+Z)
  const pumpGroup = new THREE.Group();
  const pumpBody = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.02, 0.32, D - 0.18),
    makeDarkBodyMat()
  );
  pumpBody.position.set(0, pumpY, 0.06);
  const pumpFace = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.06, 0.27, 0.036),
    makeSlatePanelMat()
  );
  pumpFace.position.set(0, pumpY, D / 2 - 0.015);
  pumpGroup.add(pumpBody, pumpFace);

  // Crisp 1200 bar OLED display
  const pumpScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.155),
    new THREE.MeshBasicMaterial({
      map: createUhplcScreen('BINARY PUMP', '1200 bar', '0.60 mL/min • A:55 B:45', '#3b82f6'),
    })
  );
  pumpScreen.position.set(-0.22, pumpY, D / 2 + 0.006);
  pumpGroup.add(pumpScreen);

  // Dual stainless high-pressure heads + titanium check valves + steel bridge
  const hpHeadGeo = new THREE.CylinderGeometry(0.062, 0.062, 0.082, 16);
  hpHeadGeo.rotateX(Math.PI / 2);
  const hpL = new THREE.Mesh(hpHeadGeo, makeSteelMat());
  hpL.position.set(0.18, pumpY + 0.02, D / 2 + 0.036);
  const hpR = new THREE.Mesh(hpHeadGeo, makeSteelMat());
  hpR.position.set(0.35, pumpY + 0.02, D / 2 + 0.036);

  const checkGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.06, 8);
  const cL = new THREE.Mesh(checkGeo, makeBrassMat());
  cL.position.set(0.18, pumpY + 0.095, D / 2 + 0.036);
  const cR = new THREE.Mesh(checkGeo, makeBrassMat());
  cR.position.set(0.35, pumpY + 0.095, D / 2 + 0.036);

  const pressureBridge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.007, 0.007, 0.18, 8),
    makeSteelMat()
  );
  pressureBridge.rotation.z = Math.PI / 2;
  pressureBridge.position.set(0.265, pumpY + 0.10, D / 2 + 0.036);

  // Round pressure gauge bezel accent
  const gaugeRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.044, 0.024, 16),
    makeTrimMat(0x2563eb)
  );
  gaugeRing.rotation.x = Math.PI / 2;
  gaugeRing.position.set(0.265, pumpY - 0.075, D / 2 + 0.016);

  pumpGroup.add(hpL, hpR, cL, cR, pressureBridge, gaugeRing);
  addLedStrip(pumpGroup, 0.42, pumpY + 0.105, D / 2 + 0.006, '#38bdf8', 0.06);
  registerInstrumentPart(root, pumpGroup, partsMeta.uhplc_binary_pump, handles);

  // 4. COOLED AUTOSAMPLER (-X, +Z)
  const samGroup = new THREE.Group();
  const samBody = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.02, 0.36, D - 0.18),
    makeDarkBodyMat()
  );
  samBody.position.set(0, samY, 0.06);
  const samFace = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.06, 0.31, 0.036),
    makeSlatePanelMat()
  );
  samFace.position.set(0, samY, D / 2 - 0.015);
  samGroup.add(samBody, samFace);

  // Refrigerated sealed vial cavity glowing subtle icy blue
  const coldBay = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.22, 0.055),
    new THREE.MeshStandardMaterial({ color: 0x0c1a2e, roughness: 0.72, metalness: 0.2 })
  );
  coldBay.position.set(-0.15, samY - 0.015, D / 2 + 0.004);
  const vialGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.075, 10);
  const vGlass = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.78,
    roughness: 0.1,
  });
  for (let i = 0; i < 7; i++) {
    const vx = -0.37 + i * 0.072;
    const v = new THREE.Mesh(vialGeo, vGlass);
    v.position.set(vx, samY - 0.065, D / 2 + 0.025);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.021, 0.021, 0.018, 10),
      makeTrimMat(i % 2 === 0 ? 0x2563eb : 0x14b8a6)
    );
    cap.position.set(vx, samY - 0.022, D / 2 + 0.025);
    samGroup.add(v, cap);
  }
  const coldDoor = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.22, 0.012),
    new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  coldDoor.position.set(-0.15, samY - 0.015, D / 2 + 0.052);
  const samScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.28, 0.12),
    new THREE.MeshBasicMaterial({
      map: createUhplcScreen('COOLED ALS', '4.0 °C', 'SEALED • VIAL 1', '#38bdf8'),
    })
  );
  samScreen.position.set(0.32, samY + 0.02, D / 2 + 0.006);
  samGroup.add(coldBay, coldDoor, samScreen);
  addLedStrip(samGroup, 0.36, samY + 0.125, D / 2 + 0.006, '#38bdf8', 0.10);
  registerInstrumentPart(root, samGroup, partsMeta.uhplc_autosampler, handles);

  // 5. COLUMN THERMOSTAT & SUB-2 µm COLUMN (+X, +Z)
  const colGroup = new THREE.Group();
  const colBody = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.02, 0.30, D - 0.18),
    makeDarkBodyMat()
  );
  colBody.position.set(0, colY, 0.06);
  const colFace = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.06, 0.25, 0.036),
    makeSlatePanelMat()
  );
  colFace.position.set(0, colY, D / 2 - 0.015);
  colGroup.add(colBody, colFace);

  const colCavity = new THREE.Mesh(
    new THREE.BoxGeometry(0.60, 0.17, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x09111f, roughness: 0.85, metalness: 0.12 })
  );
  colCavity.position.set(0.14, colY, D / 2 + 0.004);

  // Sleek Sub-2 µm stainless UHPLC column with royal-blue collars
  const subCol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 0.42, 16),
    makeSteelMat()
  );
  subCol.rotation.z = Math.PI / 2;
  subCol.position.set(0.14, colY + 0.012, D / 2 + 0.028);
  const collarL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.029, 0.029, 0.038, 6),
    makeTrimMat(0x2563eb)
  );
  collarL.rotation.z = Math.PI / 2;
  collarL.position.set(-0.07, colY + 0.012, D / 2 + 0.028);
  const collarR = collarL.clone();
  collarR.position.x = 0.35;

  const colWindow = new THREE.Mesh(
    new THREE.BoxGeometry(0.60, 0.17, 0.012),
    new THREE.MeshPhysicalMaterial({
      color: 0x14b8a6,
      transparent: true,
      opacity: 0.20,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  colWindow.position.set(0.14, colY, D / 2 + 0.048);

  const colScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.30, 0.12),
    new THREE.MeshBasicMaterial({
      map: createUhplcScreen('THERMOSTAT', '45.0 °C', 'SUB-2 µm • LOCK', '#2dd4bf'),
    })
  );
  colScreen.position.set(-0.33, colY, D / 2 + 0.006);

  colGroup.add(colCavity, subCol, collarL, collarR, colWindow, colScreen);
  addLedStrip(colGroup, 0.41, colY + 0.095, D / 2 + 0.006, '#14b8a6', 0.08);
  registerInstrumentPart(root, colGroup, partsMeta.uhplc_column_thermostat, handles);

  // 6. PDA/UV DETECTOR & FLOW CELL (-Y, +Z)
  const detGroup = new THREE.Group();
  const detBody = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.02, 0.30, D - 0.18),
    makeDarkBodyMat()
  );
  detBody.position.set(0, detY, 0.06);
  const detFace = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.06, 0.25, 0.036),
    makeSlatePanelMat()
  );
  detFace.position.set(0, detY, D / 2 - 0.015);
  detGroup.add(detBody, detFace);

  const detScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.145),
    new THREE.MeshBasicMaterial({
      map: createUhplcScreen('PDA DETECTOR', '240 Hz', 'λ 254 nm • 0.085 AU', '#2dd4bf'),
    })
  );
  detScreen.position.set(-0.22, detY, D / 2 + 0.006);

  const cellHousing = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.16, 0.032),
    makeDarkBodyMat()
  );
  cellHousing.position.set(0.28, detY, D / 2 + 0.008);
  const cellOptic = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.044, 0.026, 18),
    new THREE.MeshPhysicalMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.72,
      roughness: 0.08,
    })
  );
  cellOptic.rotation.x = Math.PI / 2;
  cellOptic.position.set(0.28, detY, D / 2 + 0.02);

  detGroup.add(detScreen, cellHousing, cellOptic);
  addLedStrip(detGroup, 0.41, detY + 0.095, D / 2 + 0.006, '#2563eb', 0.08);
  registerInstrumentPart(root, detGroup, partsMeta.uhplc_detector_pda, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return {
    root,
    parts: handles,
    source: 'procedural',
    triangleCount,
    boundingBox,
  };
}
