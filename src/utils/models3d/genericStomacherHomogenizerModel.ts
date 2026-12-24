import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  st_enclosure_bay: {
    id: 'st_enclosure_bay',
    nameAr: 'الهيكل الرئيسي وحجرة المجانسة الداخلية',
    nameEn: 'Main Enclosure & Inner Paddle Bay',
    roleAr:
      'هيكل مكتبي مدمج من الفولاذ المطلي يضم حجرة مجانسة داخلية محمية من الرش مع أرجل مطاطية مانعة للانزلاق أثناء عمل المجاديف الترددية.',
    roleEn:
      'Compact powder-coated laboratory enclosure containing a spill-protected stainless paddle bay seated on anti-vibration rubber feet.',
    specsAr: 'هيكل أبيض/فضي • حجرة داخلية محكمة • لمسة فيروزية',
    specsEn: 'White/Silver Enclosure • Spill-Safe Bay • Compact',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  st_clamping_door: {
    id: 'st_clamping_door',
    nameAr: 'الباب الأمامي المفصلي ومقبض القفل الميكانيكي',
    nameEn: 'Hinged Clamping Door & Latch Handle',
    roleAr:
      'باب أمامي سميك ومفصلي يثبّت كيس Stomacher بإحكام أثناء العصر، مزوّد بنافذة معاينة داكنة ومقبض قفل ميكانيكي سريع.',
    roleEn:
      'Heavy insulated hinged door with smoked inspection window and mechanical cam latch clamping the sterile sample bag flush against the paddles.',
    specsAr: 'قفل ميكانيكي سريع • نافذة فحص • عزل صوتي',
    specsEn: 'Cam Latch Door • Viewing Window • Acoustic Damping',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0, 0.28],
  },
  st_bag_homogenate: {
    id: 'st_bag_homogenate',
    nameAr: 'كيس العينة المعقم Stomacher ومعلق العينة',
    nameEn: 'Sterile Stomacher Bag & Liquid Homogenate',
    roleAr:
      'كيس بلاستيكي شفاف معقم مزوّد بحاجز ترشيح جانبي ومعلّق بشريط تثبيت علوي، يحوي معلق العينة الغذائي/الدوائي المخصّص للمجانسة دون تماس مباشر.',
    roleEn:
      'Clear sterile filter bag clipped beneath the upper clamping bar containing the suspended sample homogenate without instrument contact.',
    specsAr: 'كيس معقم 400 mL • حاجز ترشيح • منع التلوث المتبادل',
    specsEn: 'Sterile 400 mL Bag • Filter Mesh • Zero Cross-Contamination',
    accentHex: '#D97706',
    explodeOffset: [-0.16, 0.04, 0.20],
  },
  st_dual_paddles: {
    id: 'st_dual_paddles',
    nameAr: 'المجدافان المعدنيان المتناوبان وعمود الكامة',
    nameEn: 'Dual Reciprocating Stainless Paddles & Drive Shafts',
    roleAr:
      'مجدافان من الفولاذ المقاوم للصدأ يتحركان بحركة ترددية متناوبة عبر عمود كامة داخلي لتفتيت ومجانسة العينة داخل الكيس المعقم بلطف وكفاءة.',
    roleEn:
      'Twin stainless steel reciprocating paddles driven by cam shafts delivering gentle rhythmic peristaltic blending against the sterile bag.',
    specsAr: 'مجدافان من الفولاذ المقاوم للصدأ • حركة ترددية متناوبة • عمود كامة',
    specsEn: 'Twin Stainless Paddles • Reciprocating Cam Drive',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.14, 0.18],
  },
  st_digital_panel: {
    id: 'st_digital_panel',
    nameAr: 'لوحة التحكم الرقمية ومؤقت السرعة (Normal / 60 s)',
    nameEn: 'Digital Speed/Timer Panel — Normal / 60 s',
    roleAr:
      'لوحة تحكم رقمية علوية تعرض سرعة المجانسة (Normal) والمؤقت الزمني (60 s) مع أزرار اختيار السرعة والتشغيل/الإيقاف الفوري.',
    roleEn:
      'Upper front digital interface displaying blend speed (Normal) and countdown timer (60 s) with soft-touch start, stop, and speed keys.',
    specsAr: 'سرعة Normal • مؤقت 60 s • إيقاف طوارئ',
    specsEn: 'Normal Speed • 60 s Timer • Soft-Touch Keys',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.04, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 0.95, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.82,
};

function createStomacherLcdTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071420';
    ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 132);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('STOMACHER • ISO 7218 / USP <61>', 22, 38);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 54px ui-monospace, monospace';
    ctx.fillText('60 s', 24, 108);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 42px ui-monospace, monospace';
    ctx.fillText('NORMAL', 218, 106);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_stomacher_homogenizer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.1,
  });
  const bodySilver = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.34,
    metalness: 0.52,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.46,
    metalness: 0.25,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.32,
    metalness: 0.24,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.24,
    metalness: 0.86,
  });
  const bayDark = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    roughness: 0.55,
    metalness: 0.5,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#141c27',
    roughness: 0.85,
    metalness: 0.05,
  });
  const doorWindowMat = new THREE.MeshStandardMaterial({
    color: '#1e3a5f',
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    metalness: 0.15,
    depthWrite: false,
  });
  const bagPlasticMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.34,
    roughness: 0.16,
    metalness: 0.02,
    depthWrite: false,
  });
  const suspensionMat = new THREE.MeshStandardMaterial({
    color: '#e5b869',
    transparent: true,
    opacity: 0.68,
    roughness: 0.38,
    metalness: 0.0,
    depthWrite: false,
  });

  // ── 1) Main Enclosure & Inner Paddle Bay (fixed) ─────────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'st_enclosure_bay';

  // Anti-vibration feet grounded at y = 0
  const footGeo = new THREE.CylinderGeometry(0.036, 0.042, 0.026, 14);
  for (const [fx, fz] of [
    [-0.21, -0.22],
    [0.21, -0.22],
    [-0.21, 0.20],
    [0.21, 0.20],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.013, fz);
    baseGroup.add(foot);
  }

  // Lower navy plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.068, 0.56), navyShell);
  plinth.position.set(0, 0.06, -0.01);
  baseGroup.add(plinth);

  // Rear motor body (behind the recessed paddle bay)
  const rearHousing = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.58, 0.39), bodyWhite);
  rearHousing.position.set(0, 0.384, -0.095);
  baseGroup.add(rearHousing);

  // Top overhang canopy above door/bay
  const topCanopy = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.145, 0.56), bodyWhite);
  topCanopy.position.set(0, 0.60, -0.01);
  baseGroup.add(topCanopy);

  // Side cheeks framing the front paddle bay
  const cheekGeo = new THREE.BoxGeometry(0.068, 0.435, 0.175);
  const cheekL = new THREE.Mesh(cheekGeo, bodySilver);
  cheekL.position.set(-0.241, 0.312, 0.182);
  const cheekR = new THREE.Mesh(cheekGeo, bodySilver);
  cheekR.position.set(0.241, 0.312, 0.182);
  baseGroup.add(cheekL, cheekR);

  // Teal side accent stripes
  const stripeGeo = new THREE.BoxGeometry(0.012, 0.48, 0.024);
  const stL = new THREE.Mesh(stripeGeo, tealAccent);
  stL.position.set(-0.278, 0.37, 0.06);
  const stR = new THREE.Mesh(stripeGeo, tealAccent);
  stR.position.set(0.278, 0.37, 0.06);
  baseGroup.add(stL, stR);

  // Dark inner stainless back wall of paddle bay
  const bayBack = new THREE.Mesh(new THREE.BoxGeometry(0.415, 0.42, 0.022), bayDark);
  bayBack.position.set(0, 0.312, 0.105);
  baseGroup.add(bayBack);

  // Bottom drip tray rim inside bay
  const dripTray = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.024, 0.16), steelMat);
  dripTray.position.set(0, 0.106, 0.185);
  baseGroup.add(dripTray);

  // Upper bag clamping bar at bay ceiling
  const clampBar = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.024, 0.028), navyShell);
  clampBar.position.set(0, 0.502, 0.215);
  baseGroup.add(clampBar);

  // Rear cooling vent louvers
  for (let i = 0; i < 4; i++) {
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.014, 0.014), bayDark);
    slot.position.set(0, 0.22 + i * 0.06, -0.292);
    baseGroup.add(slot);
  }

  registerInstrumentPart(root, baseGroup, partsMeta.st_enclosure_bay, handles);

  // ── 2) Hinged Clamping Door & Latch Handle (+Z) ──────────────────
  const doorGroup = new THREE.Group();
  doorGroup.name = 'st_clamping_door';

  // Door outer frame split around smoked viewing window so interior reads clearly
  const doorNavy = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.095, 0.044), navyShell);
  doorNavy.position.set(0, 0.465, 0.285);
  const doorBot = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.115, 0.044), navyShell);
  doorBot.position.set(0, 0.155, 0.285);
  const doorLeft = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.215, 0.044), navyShell);
  doorLeft.position.set(-0.201, 0.315, 0.285);
  const doorRight = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.215, 0.044), navyShell);
  doorRight.position.set(0.201, 0.315, 0.285);
  doorGroup.add(doorNavy, doorBot, doorLeft, doorRight);

  // Smoked transparent viewing window
  const windowPane = new THREE.Mesh(new THREE.BoxGeometry(0.316, 0.212, 0.012), doorWindowMat);
  windowPane.position.set(0, 0.315, 0.285);
  doorGroup.add(windowPane);

  // Teal accent bar along top of door
  const doorAccent = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.014, 0.012), tealAccent);
  doorAccent.position.set(0, 0.498, 0.31);
  doorGroup.add(doorAccent);

  // Vertical chrome latch lever handle
  const latchBase = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.068, 0.028), steelMat);
  latchBase.position.set(0, 0.155, 0.316);
  doorGroup.add(latchBase);

  const latchLever = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.175, 14), steelMat);
  latchLever.position.set(0, 0.24, 0.332);
  latchLever.rotation.x = 0.08;
  doorGroup.add(latchLever);

  const latchKnob = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.028, 0.026), rubberBlack);
  latchKnob.position.set(0, 0.326, 0.338);
  doorGroup.add(latchKnob);

  // Lower hinge knuckles
  const hingeGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.06, 12);
  for (const hx of [-0.16, 0.16]) {
    const hinge = new THREE.Mesh(hingeGeo, steelMat);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(hx, 0.098, 0.285);
    doorGroup.add(hinge);
  }

  registerInstrumentPart(root, doorGroup, partsMeta.st_clamping_door, handles);

  // ── 3) Sterile Stomacher Bag & Liquid Homogenate (-X, +Z) ────────
  const bagGroup = new THREE.Group();
  bagGroup.name = 'st_bag_homogenate';

  // Upper clipped bag cuff
  const bagClip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.022, 0.024), tealAccent);
  bagClip.position.set(0, 0.478, 0.212);
  bagGroup.add(bagClip);

  // Clear sterile rectangular filter bag
  const bagShell = new THREE.Mesh(new THREE.BoxGeometry(0.268, 0.34, 0.044), bagPlasticMat);
  bagShell.position.set(0, 0.305, 0.212);
  bagGroup.add(bagShell);

  // Subtle internal filter mesh divider strip
  const filterStrip = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.325, 0.048), bodyWhite);
  filterStrip.position.set(0.055, 0.305, 0.212);
  bagGroup.add(filterStrip);

  // Liquid sample homogenate filling lower half of bag
  const homogenate = new THREE.Mesh(new THREE.BoxGeometry(0.254, 0.155, 0.036), suspensionMat);
  homogenate.position.set(0, 0.215, 0.212);
  bagGroup.add(homogenate);

  registerInstrumentPart(root, bagGroup, partsMeta.st_bag_homogenate, handles);

  // ── 4) Dual Reciprocating Stainless Paddles & Drive Shafts (+Y, +Z) ─
  const paddlesGroup = new THREE.Group();
  paddlesGroup.name = 'st_dual_paddles';

  // Cam drive cross-bar behind paddles
  const camHousing = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.068, 0.042), navyShell);
  camHousing.position.set(0, 0.38, 0.125);
  paddlesGroup.add(camHousing);

  // Twin opposing paddles tilted slightly asynchronously to convey alternating strokes
  const paddleSpecs = [
    { x: -0.095, zOff: 0.018, tilt: -0.14 },
    { x: 0.095, zOff: -0.008, tilt: 0.08 },
  ];
  paddleSpecs.forEach((p) => {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.075, 14), steelMat);
    shaft.rotation.x = Math.PI / 2;
    shaft.position.set(p.x, 0.365, 0.135 + p.zOff * 0.5);
    paddlesGroup.add(shaft);

    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.235, 0.022), steelMat);
    blade.position.set(p.x, 0.278, 0.165 + p.zOff);
    blade.rotation.x = p.tilt;
    paddlesGroup.add(blade);

    const padCap = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.032, 0.028), tealAccent);
    padCap.position.set(p.x, 0.368, 0.165 + p.zOff);
    paddlesGroup.add(padCap);
  });

  registerInstrumentPart(root, paddlesGroup, partsMeta.st_dual_paddles, handles);

  // ── 5) Digital Speed/Timer Panel (Normal / 60 s) (+X, +Z) ────────
  const panelGroup = new THREE.Group();
  panelGroup.name = 'st_digital_panel';

  const consoleBezel = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.106, 0.038), navyShell);
  consoleBezel.position.set(0, 0.60, 0.276);
  consoleBezel.rotation.x = -0.18;
  panelGroup.add(consoleBezel);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.082),
    new THREE.MeshBasicMaterial({ map: createStomacherLcdTexture() })
  );
  lcd.position.set(-0.06, 0.601, 0.296);
  lcd.rotation.x = -0.18;
  panelGroup.add(lcd);

  // Speed/Start/Stop tactile buttons on right side
  const btnGeo = new THREE.CylinderGeometry(0.017, 0.019, 0.016, 14);
  const btnData: [number, string][] = [
    [0.13, '#38bdf8'],
    [0.178, '#10b981'],
    [0.224, '#ef4444'],
  ];
  for (const [bx, color] of btnData) {
    const btn = new THREE.Mesh(
      btnGeo,
      new THREE.MeshStandardMaterial({ color, roughness: 0.35 })
    );
    btn.rotation.x = Math.PI / 2 - 0.18;
    btn.position.set(bx, 0.598, 0.295);
    panelGroup.add(btn);
  }

  registerInstrumentPart(root, panelGroup, partsMeta.st_digital_panel, handles);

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
