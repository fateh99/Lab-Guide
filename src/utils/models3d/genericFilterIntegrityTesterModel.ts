import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  fit_housing_handle: {
    id: 'fit_housing_handle',
    nameAr: 'الهيكل الرئيسي المحكم ومقبض الحمل',
    nameEn: 'Cleanroom Tester Housing & Carry Handle',
    roleAr:
      'هيكل نقال محكم ومصمم للغرف النظيفة مزوّد بمقبض حمل علوي مريح وإطار أبيض/كحلي مقاوم لمواد التعقيم.',
    roleEn:
      'Sealed cleanroom-compatible housing featuring a sturdy top carry handle engineered for portable PUPSIT and Annex 1 filter testing.',
    specsAr: 'هيكل أبيض/كحلي • مقبض حمل • مناسب لـ PUPSIT',
    specsEn: 'White/Navy Sealed Chassis • Top Handle • Annex 1',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  fit_pneumatic_manifold: {
    id: 'fit_pneumatic_manifold',
    nameAr: 'وحدة الصمامات الدقيقة وحساس الضغط عالي الدقة',
    nameEn: 'Internal Pneumatic Valve Manifold & Pressure Transducer',
    roleAr:
      'كتلة هوائية دقيقة داخل الجهاز تضم صمامات ملف لولبي وحساس ضغط عالي الدقة لتنفيذ اختبارات Bubble Point والانتشار وتغلغل الماء (WIT).',
    roleEn:
      'Precision internal aluminum valve manifold and high-accuracy pressure transducer governing Bubble Point, Diffusion, and WIT test cycles.',
    specsAr: 'صمامات دقيقة • حساس ضغط رقمي • استقرار ±1 mbar',
    specsEn: 'Solenoid Valve Block • Precision Pressure Transducer',
    accentHex: '#0D9488',
    explodeOffset: [-0.16, 0.16, 0.0],
  },
  fit_touchscreen_printer: {
    id: 'fit_touchscreen_printer',
    nameAr: 'شاشة اللمس ومنحنى الضغط والطابعة الحرارية المدمجة',
    nameEn: 'Touchscreen — BP / Diffusion / WIT & Built-In Printer',
    roleAr:
      'شاشة لمس أمامية مائلة تعرض نتيجة Bubble Point: 3.4 bar / PASS ومنحنى استقرار الضغط، مرفقة بطابعة حرارية مدمجة لإخراج السجل فوراً.',
    roleEn:
      'Angled front touchscreen displaying Bubble Point (3.4 bar / PASS) and pressure decay curve, above a built-in thermal record printer.',
    specsAr: '3.4 bar / PASS • طابعة حرارية • منحنى الضغط',
    specsEn: '3.4 bar / PASS • Live Decay Curve • Thermal Printer',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.0, 0.24],
  },
  fit_test_hose: {
    id: 'fit_test_hose',
    nameAr: 'خرطوم الاختبار والوصلات السريعة للهواء المضغوط',
    nameEn: 'Pneumatic Test Hose & Quick-Disconnect Ports',
    roleAr:
      'منافذ وصل سريعة من الفولاذ المقاوم للصدأ تربط وحدة التحكم بخرطوم اختبار هوائي مرن يصل مباشرة إلى مبيت الفلتر العمودي.',
    roleEn:
      'Chrome quick-disconnect pneumatic ports routing regulated test air through a flexible hose directly into the adjacent filter housing.',
    specsAr: 'وصلات سريعة • خرطوم مرن • هواء مضغوط نظيف',
    specsEn: 'Quick-Disconnect Fittings • Flexible Test Hose',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.20, 0.02],
  },
  fit_filter_housing: {
    id: 'fit_filter_housing',
    nameAr: 'مبيت الفلتر العمودي من الفولاذ المقاوم للصدأ',
    nameEn: 'Stainless Steel Filter Housing Dome',
    roleAr:
      'وعاء فلتر صحي من الفولاذ المقاوم للصدأ 316L مزوّد بقاعدة تثبيت وطوق Tri-Clamp وصمام تنفيس علوي لإحكام ضغط اختبار السلامة.',
    roleEn:
      'Vertical 316L sanitary stainless filter housing secured on a flanged base with tri-clamp collar and top vent port during pressure hold tests.',
    specsAr: 'فولاذ مقاوم للصدأ 316L • طوق Tri-Clamp • صمام تنفيس',
    specsEn: '316L Stainless Dome • Tri-Clamp Collar • Vent Valve',
    accentHex: '#64748B',
    explodeOffset: [0.16, 0.20, 0.0],
  },
  fit_pleated_cartridge: {
    id: 'fit_pleated_cartridge',
    nameAr: 'شمعة الفلتر المعقم المطوية 0.22 µm وحلقات O-Ring',
    nameEn: 'Pleated 0.22 µm Sterilizing Cartridge & O-Rings',
    roleAr:
      'شمعة ترشيح معقم بمسامية 0.22 µm ذات طيّات متراصة لزيادة المساحة السطحية مع حلقات إحكام مزدوجة (O-Rings) تمنع أي تسرّب جانبي.',
    roleEn:
      'Pleated 0.22 µm sterilizing-grade membrane cartridge engineered for high throughput with dual silicone O-ring adapter seals.',
    specsAr: 'مسامية 0.22 µm • طيّات عالية المساحة • حلقات O-Ring',
    specsEn: '0.22 µm Sterilizing • Pleated Media • Double O-Ring',
    accentHex: '#0284C7',
    explodeOffset: [0.18, 0.06, 0.24],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.65, 1.0, 3.25],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createFitScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 304);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('FILTER INTEGRITY • PUPSIT', 26, 46);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('Bubble Point: 3.4 bar', 26, 98);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('● PASS  (BP / DIFF / WIT)', 26, 142);

    // Simple decay test curve box
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 168, 456, 118);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(42, 268);
    ctx.lineTo(130, 198);
    ctx.lineTo(395, 194);
    ctx.lineTo(465, 250);
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('P(bar) vs Time (s) • Stable Hold', 40, 274);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_filter_integrity_tester_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const bodySilver = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.32,
    metalness: 0.55,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.46,
    metalness: 0.25,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.32,
    metalness: 0.22,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c6d0da',
    roughness: 0.22,
    metalness: 0.86,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#161e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const cartridgeWhite = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    roughness: 0.58,
    metalness: 0.0,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: '#ca8a04',
    roughness: 0.34,
    metalness: 0.72,
  });
  const domeGlassMat = new THREE.MeshStandardMaterial({
    color: '#cfe8f5',
    transparent: true,
    opacity: 0.34,
    roughness: 0.14,
    metalness: 0.35,
    depthWrite: false,
  });

  // ── 1) Cleanroom Tester Housing & Carry Handle (fixed) ───────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'fit_housing_handle';

  // Feet grounded at y = 0
  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.022, 14);
  for (const [fx, fz] of [
    [-0.41, -0.18],
    [0.01, -0.18],
    [-0.41, 0.18],
    [0.01, 0.18],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  // Tester main chassis positioned left-center (x = -0.20)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.068, 0.44), navyShell);
  plinth.position.set(-0.20, 0.055, -0.01);
  baseGroup.add(plinth);

  const upperBody = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.38, 0.40), bodyWhite);
  upperBody.position.set(-0.20, 0.278, -0.02);
  baseGroup.add(upperBody);

  // Teal side accent bars
  const sideBarGeo = new THREE.BoxGeometry(0.014, 0.34, 0.026);
  const sL = new THREE.Mesh(sideBarGeo, tealAccent);
  sL.position.set(-0.452, 0.278, 0.10);
  const sR = new THREE.Mesh(sideBarGeo, tealAccent);
  sR.position.set(0.052, 0.278, 0.10);
  baseGroup.add(sL, sR);

  // Arched carry handle atop housing
  const hPostGeo = new THREE.BoxGeometry(0.032, 0.065, 0.042);
  const hL = new THREE.Mesh(hPostGeo, navyShell);
  hL.position.set(-0.34, 0.498, -0.04);
  const hR = new THREE.Mesh(hPostGeo, navyShell);
  hR.position.set(-0.06, 0.498, -0.04);
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.312, 0.028, 0.044), steelMat);
  hBar.position.set(-0.20, 0.54, -0.04);
  baseGroup.add(hL, hR, hBar);

  // Side mounting pedestal plate for adjacent filter housing
  const filterPedestal = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.045, 0.36), bodySilver);
  filterPedestal.position.set(0.31, 0.0225, 0.0);
  baseGroup.add(filterPedestal);

  registerInstrumentPart(root, baseGroup, partsMeta.fit_housing_handle, handles);

  // ── 2) Internal Pneumatic Valve Manifold & Transducer (-X, +Y) ───
  const pneumGroup = new THREE.Group();
  pneumGroup.name = 'fit_pneumatic_manifold';

  const block = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.085, 0.14), bodySilver);
  block.position.set(-0.22, 0.275, -0.04);
  pneumGroup.add(block);

  // 4 miniature solenoid valve coils
  const coilGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.062, 14);
  for (let i = 0; i < 4; i++) {
    const coil = new THREE.Mesh(coilGeo, navyShell);
    coil.position.set(-0.30 + i * 0.052, 0.345, -0.04);
    pneumGroup.add(coil);
  }

  // Brass/stainless precision pressure transducer capsule
  const transducer = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.072, 16), brassMat);
  transducer.position.set(-0.10, 0.31, -0.08);
  pneumGroup.add(transducer);

  registerInstrumentPart(root, pneumGroup, partsMeta.fit_pneumatic_manifold, handles);

  // ── 3) Touchscreen (BP/Diff/WIT) & Built-In Thermal Printer (+Z) ─
  const uiGroup = new THREE.Group();
  uiGroup.name = 'fit_touchscreen_printer';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.265, 0.036), navyShell);
  bezel.position.set(-0.20, 0.32, 0.185);
  bezel.rotation.x = -0.14;
  uiGroup.add(bezel);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.365, 0.225),
    new THREE.MeshBasicMaterial({ map: createFitScreenTexture() })
  );
  screen.position.set(-0.20, 0.322, 0.205);
  screen.rotation.x = -0.14;
  uiGroup.add(screen);

  // Integrated thermal printer slot with protruding paper receipt strip
  const printerSlot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.052, 0.028), navyShell);
  printerSlot.position.set(-0.20, 0.125, 0.19);
  uiGroup.add(printerSlot);

  const paperStrip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.055, 0.004), cartridgeWhite);
  paperStrip.position.set(-0.20, 0.112, 0.215);
  paperStrip.rotation.x = 0.42;
  uiGroup.add(paperStrip);

  registerInstrumentPart(root, uiGroup, partsMeta.fit_touchscreen_printer, handles);

  // ── 4) Pneumatic Test Hose & Quick-Disconnect Ports (+Y) ─────────
  const hoseGroup = new THREE.Group();
  hoseGroup.name = 'fit_test_hose';

  // Quick-disconnect ports on top-right shoulder of tester
  const portGeo = new THREE.CylinderGeometry(0.018, 0.022, 0.048, 14);
  for (const pz of [-0.08, 0.02]) {
    const port = new THREE.Mesh(portGeo, steelMat);
    port.position.set(0.02, 0.485, pz);
    hoseGroup.add(port);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.016, 14), tealAccent);
    collar.position.set(0.02, 0.502, pz);
    hoseGroup.add(collar);
  }

  // Sweeping pneumatic test hose into top inlet of stainless filter housing
  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.02, 0.515, 0.02),
    new THREE.Vector3(0.08, 0.64, 0.04),
    new THREE.Vector3(0.22, 0.69, 0.02),
    new THREE.Vector3(0.31, 0.64, 0.0),
  ]);
  hoseGroup.add(new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 26, 0.011, 10, false), tealAccent));

  registerInstrumentPart(root, hoseGroup, partsMeta.fit_test_hose, handles);

  // ── 5) Stainless Steel Filter Housing Dome (+X, +Y) ──────────────
  const housingGroup = new THREE.Group();
  housingGroup.name = 'fit_filter_housing';

  // Bottom sanitary flange seated on pedestal (y = 0.045)
  const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.125, 0.048, 24), steelMat);
  flange.position.set(0.31, 0.068, 0.0);
  housingGroup.add(flange);

  // Tri-clamp collar ring
  const triClamp = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.012, 10, 26), navyShell);
  triClamp.rotation.x = Math.PI / 2;
  triClamp.position.set(0.31, 0.10, 0.0);
  housingGroup.add(triClamp);

  // Translucent-sheen stainless inspection dome so internal pleated cartridge shows clearly
  const domeCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.42, 24), domeGlassMat);
  domeCyl.position.set(0.31, 0.315, 0.0);
  housingGroup.add(domeCyl);

  // Top domed metallic cap & vent valve
  const topCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.098, 24, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
    steelMat
  );
  topCap.scale.set(1, 0.65, 1);
  topCap.position.set(0.31, 0.525, 0.0);
  housingGroup.add(topCap);

  const ventStem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.055, 14), steelMat);
  ventStem.position.set(0.31, 0.615, 0.0);
  housingGroup.add(ventStem);

  // Vertical reinforcing ribs on housing sides
  const ribGeo = new THREE.BoxGeometry(0.012, 0.42, 0.012);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const rib = new THREE.Mesh(ribGeo, steelMat);
    rib.position.set(0.31 + Math.cos(a) * 0.101, 0.315, Math.sin(a) * 0.101);
    housingGroup.add(rib);
  }

  registerInstrumentPart(root, housingGroup, partsMeta.fit_filter_housing, handles);

  // ── 6) Pleated 0.22 µm Sterilizing Cartridge & O-Rings (+X, +Z) ──
  const cartGroup = new THREE.Group();
  cartGroup.name = 'fit_pleated_cartridge';

  // Core tube
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.34, 20), cartridgeWhite);
  core.position.set(0.31, 0.295, 0.0);
  cartGroup.add(core);

  // Radial pleated fins conveying classic 0.22 µm pleated filter silhouette
  const pleatGeo = new THREE.BoxGeometry(0.01, 0.33, 0.028);
  for (let p = 0; p < 16; p++) {
    const a = (p * Math.PI * 2) / 16;
    const pleat = new THREE.Mesh(pleatGeo, cartridgeWhite);
    pleat.position.set(0.31 + Math.cos(a) * 0.062, 0.295, Math.sin(a) * 0.062);
    pleat.rotation.y = -a + Math.PI / 2;
    cartGroup.add(pleat);
  }

  // Top & bottom stainless end caps
  const capGeo = new THREE.CylinderGeometry(0.072, 0.072, 0.024, 22);
  const botCap = new THREE.Mesh(capGeo, steelMat);
  botCap.position.set(0.31, 0.118, 0.0);
  const topEndCap = new THREE.Mesh(capGeo, steelMat);
  topEndCap.position.set(0.31, 0.472, 0.0);
  cartGroup.add(botCap, topEndCap);

  // Double dark silicone O-ring seals on lower adapter stem
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.052, 18), steelMat);
  stem.position.set(0.31, 0.088, 0.0);
  cartGroup.add(stem);

  const oRingGeo = new THREE.TorusGeometry(0.039, 0.0055, 8, 22);
  for (const oy of [0.078, 0.098]) {
    const oRing = new THREE.Mesh(oRingGeo, rubberBlack);
    oRing.rotation.x = Math.PI / 2;
    oRing.position.set(0.31, oy, 0.0);
    cartGroup.add(oRing);
  }

  registerInstrumentPart(root, cartGroup, partsMeta.fit_pleated_cartridge, handles);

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
