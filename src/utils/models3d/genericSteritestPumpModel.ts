import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  stp_chassis_base: {
    id: 'stp_chassis_base',
    nameAr: 'الهيكل الأملس المقاوم لـ VHP وصينية التنقيط السفلية',
    nameEn: 'Smooth Hygienic Stainless Chassis & Base',
    roleAr:
      'هيكل مدمج أملس من الفولاذ المقاوم للصدأ بدون زوايا حادة لتسهيل التطهير بـ VHP داخل الغرف النظيفة Grade A/B والعازلات.',
    roleEn:
      'Smooth crevice-free stainless steel hygienic housing engineered for VHP decontamination inside Grade A/B laminar isolators.',
    specsAr: 'مقاوم لـ VHP • فولاذ مقاوم للصدأ مصقول • صينية تنقيط',
    specsEn: 'VHP-Resistant • Polished Stainless • Integrated Drip Base',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  stp_pump_heads: {
    id: 'stp_pump_heads',
    nameAr: 'رأسا المضخة التمعجية المزدوجان وأغطيتهما الشفافة',
    nameEn: 'Dual Peristaltic Pump Heads & Safety Guards',
    roleAr:
      'رأسا مضخة تمعجية متقابلان بغطاءين شفافين متفصلين يوزّعان العينة بالتساوي في كلا الوعاءين دون تماس مباشر بين المحرك والمنتج.',
    roleEn:
      'Twin synchronized peristaltic pump heads topped with clear hinged safety guards feeding equal sample volume to both closed canisters.',
    specsAr: 'ضخ تمعجي مزدوج • أغطية أمان شفافة • متزامن',
    specsEn: 'Dual Synchronized Heads • Clear Safety Guards',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.04, 0.22],
  },
  stp_rod_canisters: {
    id: 'stp_rod_canisters',
    nameAr: 'حامل العبوات العمودي وعبوتا Steritest المغلقتان',
    nameEn: 'Support Rod & Twin FTM/TSB Canisters',
    roleAr:
      'حامل عمودي رفيع يحمل عبوتَي Steritest أسطوانيتين مغلقتين وشفافتين (أحمر: FTM لللاهوائيات، وأزرق: TSB للهوائيات والفطريات) وفق USP <71>.',
    roleEn:
      'Slender stainless hanger rod supporting twin closed sterile Steritest canisters filled with FTM and TSB media for USP <71> sterility testing.',
    specsAr: 'عبوتان مغلقتان • وسط FTM وTSB • Grade A/B',
    specsEn: 'Twin Closed Canisters • FTM & TSB Media • USP <71>',
    accentHex: '#D97706',
    explodeOffset: [0, 0.22, 0.08],
  },
  stp_membranes_tubing: {
    id: 'stp_membranes_tubing',
    nameAr: 'أغشية الاحتجاز 0.45 µm والأنابيب المزدوجة وإبرة السحب',
    nameEn: 'Internal 0.45 µm Membranes, Twin Tubing & Sampling Needle',
    roleAr:
      'أقراص ترشيح غشائية داخلية بمسامية 0.45 µm مع خط أنابيب سيليكون مزدوج وإبرة سحب معقمة تنقل العينة من العبوة الدوائية مباشرةً.',
    roleEn:
      'Internal 0.45 µm retention membranes coupled with sterile twin transfer tubing routing sample directly from the product vial via sampling needle.',
    specsAr: 'أغشية 0.45 µm • أنبوب مزدوج • إبرة سحب معقمة',
    specsEn: '0.45 µm Membranes • Twin Transfer Line • Sampling Spike',
    accentHex: '#38BDF8',
    explodeOffset: [-0.16, 0.16, 0.02],
  },
  stp_keypad_display: {
    id: 'stp_keypad_display',
    nameAr: 'لوحة التحكم الغشائية وشاشة سرعة الضخ والضغط',
    nameEn: 'Flush Membrane Keypad & Speed Display',
    roleAr:
      'لوحة تحكم غشائية مستوية وسهلة التعقيم تعرض سرعة الضخ التمعجي وحالة الضغط مع أزرار Purge وStart وStop.',
    roleEn:
      'Flush wipe-clean membrane keypad displaying peristaltic speed (120 RPM) and flow mode with Purge, Start, and Stop soft keys.',
    specsAr: '120 RPM • سطح غشائي مستوٍ • قابل للمسح',
    specsEn: '120 RPM Display • Flush Wipe-Clean Keypad',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.0, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 1.0, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createKeypadTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071521';
    ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 132);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('STERITEST • CLOSED PUMP', 22, 38);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 50px ui-monospace, monospace';
    ctx.fillText('120 RPM', 22, 106);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('PURGE  |  RUN', 268, 98);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_steritest_pump_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared cleanroom materials
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#d1d9e1',
    roughness: 0.22,
    metalness: 0.84,
  });
  const brushedSteel = new THREE.MeshStandardMaterial({
    color: '#b4c0cc',
    roughness: 0.28,
    metalness: 0.80,
  });
  const navyAccent = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.42,
    metalness: 0.28,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.30,
    metalness: 0.22,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#17202b',
    roughness: 0.82,
    metalness: 0.05,
  });
  const clearGuardMat = new THREE.MeshStandardMaterial({
    color: '#dcf4ff',
    transparent: true,
    opacity: 0.32,
    roughness: 0.08,
    metalness: 0.06,
    depthWrite: false,
  });
  const mediaFtmMat = new THREE.MeshStandardMaterial({
    color: '#f2b84b',
    transparent: true,
    opacity: 0.64,
    roughness: 0.16,
    metalness: 0.0,
    depthWrite: false,
  });
  const mediaTsbMat = new THREE.MeshStandardMaterial({
    color: '#f7dc7a',
    transparent: true,
    opacity: 0.60,
    roughness: 0.16,
    metalness: 0.0,
    depthWrite: false,
  });
  const tubeMat = new THREE.MeshStandardMaterial({
    color: '#e0f7fa',
    transparent: true,
    opacity: 0.62,
    roughness: 0.22,
    metalness: 0.0,
    depthWrite: false,
  });
  const membraneMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    roughness: 0.6,
    metalness: 0.0,
  });

  // ── 1) Smooth Hygienic Stainless Chassis & Base (fixed) ──────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'stp_chassis_base';

  // Compact feet grounded at y = 0
  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.02, 14);
  for (const [fx, fz] of [
    [-0.22, -0.18],
    [0.22, -0.18],
    [-0.22, 0.18],
    [0.22, 0.18],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.01, fz);
    baseGroup.add(foot);
  }

  // Smooth sloped cleanroom stainless body via ExtrudeGeometry with rounded bevel
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-0.22, 0.0);
  bodyShape.lineTo(0.24, 0.0);
  bodyShape.lineTo(0.24, 0.09);
  bodyShape.lineTo(0.11, 0.205);
  bodyShape.lineTo(-0.18, 0.24);
  bodyShape.lineTo(-0.22, 0.18);
  bodyShape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 0.50,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.016,
    bevelThickness: 0.016,
  });
  bodyGeo.translate(0, 0, -0.25);
  bodyGeo.rotateY(-Math.PI / 2);

  const mainShell = new THREE.Mesh(bodyGeo, steelMat);
  mainShell.position.set(0, 0.035, 0);
  baseGroup.add(mainShell);

  // Subtle lower drip lip & teal hygienic stripe
  const dripBase = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.022, 0.48), navyAccent);
  dripBase.position.set(0, 0.028, 0.01);
  baseGroup.add(dripBase);

  const sideAccent = new THREE.Mesh(new THREE.BoxGeometry(0.548, 0.014, 0.34), tealAccent);
  sideAccent.position.set(0, 0.095, -0.02);
  baseGroup.add(sideAccent);

  // Side holster socket for sampling needle
  const holster = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.08, 14), navyAccent);
  holster.position.set(-0.285, 0.16, 0.06);
  baseGroup.add(holster);

  registerInstrumentPart(root, baseGroup, partsMeta.stp_chassis_base, handles);

  // ── 2) Dual Peristaltic Pump Heads & Safety Guards (+Z) ──────────
  const headsGroup = new THREE.Group();
  headsGroup.name = 'stp_pump_heads';

  for (const hx of [-0.115, 0.115]) {
    const headPivot = new THREE.Group();
    headPivot.position.set(hx, 0.258, 0.015);
    headPivot.rotation.x = 0.14;

    const headBase = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.084, 0.038, 24), navyAccent);
    headPivot.add(headBase);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.056, 16), brushedSteel);
    hub.position.y = 0.022;
    headPivot.add(hub);

    // 3 chrome pinch rollers
    const rollerGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.036, 12);
    for (let r = 0; r < 3; r++) {
      const a = (r * Math.PI * 2) / 3;
      const roller = new THREE.Mesh(rollerGeo, steelMat);
      roller.position.set(Math.cos(a) * 0.044, 0.032, Math.sin(a) * 0.044);
      headPivot.add(roller);
    }

    // Clear hinged safety guard
    const guard = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.078, 0.046, 24), clearGuardMat);
    guard.position.y = 0.036;
    headPivot.add(guard);

    const guardRim = new THREE.Mesh(new THREE.TorusGeometry(0.076, 0.005, 8, 24), tealAccent);
    guardRim.rotation.x = Math.PI / 2;
    guardRim.position.y = 0.058;
    headPivot.add(guardRim);

    headsGroup.add(headPivot);
  }

  registerInstrumentPart(root, headsGroup, partsMeta.stp_pump_heads, handles);

  // ── 3) Support Rod & Twin FTM/TSB Canisters (+Y, +Z) ─────────────
  const canGroup = new THREE.Group();
  canGroup.name = 'stp_rod_canisters';

  // Slender vertical stainless hanger rod
  const rodBase = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.034, 0.04, 14), navyAccent);
  rodBase.position.set(0.0, 0.285, -0.155);
  canGroup.add(rodBase);

  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.56, 12), steelMat);
  rod.position.set(0.0, 0.56, -0.155);
  canGroup.add(rod);

  // Horizontal twin-canister holder bracket
  const crossArm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.022, 0.036), navyAccent);
  crossArm.position.set(0.0, 0.625, -0.095);
  canGroup.add(crossArm);

  // Twin Steritest canisters (left: FTM red cap, right: TSB blue cap)
  const canConfigs: [number, THREE.Material, string][] = [
    [-0.105, mediaFtmMat, '#dc2626'],
    [0.105, mediaTsbMat, '#2563eb'],
  ];
  canConfigs.forEach(([cx, mediaMat, capHex]) => {
    const can = new THREE.Group();
    can.position.set(cx, 0.45, -0.055);

    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.24, 24), clearGuardMat);
    cyl.position.y = 0.12;
    can.add(cyl);

    const broth = new THREE.Mesh(new THREE.CylinderGeometry(0.061, 0.061, 0.135, 22), mediaMat);
    broth.position.y = 0.082;
    can.add(broth);

    const bottomRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.071, 0.071, 0.022, 22),
      brushedSteel
    );
    bottomRing.position.y = 0.008;
    can.add(bottomRing);

    const topCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 0.026, 22),
      new THREE.MeshStandardMaterial({ color: capHex, roughness: 0.35 })
    );
    topCap.position.y = 0.245;
    can.add(topCap);

    // Sterile vent port stub
    const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.036, 12), brushedSteel);
    vent.position.y = 0.272;
    can.add(vent);

    canGroup.add(can);
  });

  registerInstrumentPart(root, canGroup, partsMeta.stp_rod_canisters, handles);

  // ── 4) Internal 0.45 µm Membranes, Twin Tubing & Needle (-X, +Y) ─
  const tubeGroup = new THREE.Group();
  tubeGroup.name = 'stp_membranes_tubing';

  // White internal 0.45 µm retention membranes inside bottom of canisters
  const memGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.008, 22);
  for (const cx of [-0.105, 0.105]) {
    const mem = new THREE.Mesh(memGeo, membraneMat);
    mem.position.set(cx, 0.472, -0.055);
    tubeGroup.add(mem);
  }

  // Twin flexible silicone tubing from canisters through dual pump heads to side needle
  for (const side of [-1, 1]) {
    const lineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.105, 0.72, -0.055),
      new THREE.Vector3(side * 0.135, 0.62, 0.06),
      new THREE.Vector3(side * 0.115, 0.34, 0.08),
      new THREE.Vector3(side * 0.115, 0.295, -0.035),
      new THREE.Vector3(-0.22, 0.27, 0.055),
      new THREE.Vector3(-0.285, 0.25, 0.06),
    ]);
    tubeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(lineCurve, 28, 0.0065, 8, false), tubeMat));
  }

  // Sterile sampling needle/spike docked in side holster
  const needleHub = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.016, 0.068, 12), tealAccent);
  needleHub.position.set(-0.285, 0.23, 0.06);
  tubeGroup.add(needleHub);

  const needleTip = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.095, 8), steelMat);
  needleTip.position.set(-0.285, 0.305, 0.06);
  tubeGroup.add(needleTip);

  registerInstrumentPart(root, tubeGroup, partsMeta.stp_membranes_tubing, handles);

  // ── 5) Flush Membrane Keypad & Speed Display (+X, +Z) ────────────
  const keyGroup = new THREE.Group();
  keyGroup.name = 'stp_keypad_display';

  const padBezel = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.086, 0.022), navyAccent);
  padBezel.position.set(0.0, 0.165, 0.198);
  padBezel.rotation.x = -0.68;
  keyGroup.add(padBezel);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.345, 0.066),
    new THREE.MeshBasicMaterial({ map: createKeypadTexture() })
  );
  lcd.position.set(0.0, 0.172, 0.208);
  lcd.rotation.x = -0.68;
  keyGroup.add(lcd);

  registerInstrumentPart(root, keyGroup, partsMeta.stp_keypad_display, handles);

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
