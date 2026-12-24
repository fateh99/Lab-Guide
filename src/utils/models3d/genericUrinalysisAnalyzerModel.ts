import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  ua_unified_base: {
    id: 'ua_unified_base',
    nameAr: 'القاعدة الموحدة ومسار ناقل الرفوف',
    nameEn: 'Unified Workstation Base & Rack Conveyor Track',
    roleAr:
      'قاعدة سريرية مزدوجة توحّد محلل كيمياء أشرطة البول والمجهرية الرقمية (يساراً) مع وحدة التدفق الخلوي الليزرية (يميناً) عبر ناقل رفوف مشترك.',
    roleEn:
      'Unified dual-unit benchtop joining the strip-chemistry/microscopy analyzer (left) with the flow-cytometry unit (right) along a shared track.',
    specsAr: 'قاعدة مزدوجة • ناقل رفوف مشترك • لمسة فيروزية',
    specsEn: 'Unified Dual Base • Shared Conveyor Track',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  ua_rack_feeder: {
    id: 'ua_rack_feeder',
    nameAr: 'مُلقّم رفوف أنابيب البول ومسبار السحب',
    nameEn: 'Sample Rack Feeder & Aspiration Probe',
    roleAr:
      'مسار تلقيم أمامي يحمل رفاً من أنابيب عينات البول ذات الأغطية الصفراء ومسبار سحب عمودي دقيق لنقل العينة إلى وحدة الأشرطة والخلية.',
    roleEn:
      'Front rack feeder advancing yellow-capped urine sample tubes beneath a vertical stainless aspiration probe.',
    specsAr: 'رف أنابيب بول صفراء • مسبار سحب آلي',
    specsEn: 'Urine Sample Rack • Automated Aspiration Probe',
    accentHex: '#EAB308',
    explodeOffset: [-0.14, 0.04, 0.20],
  },
  ua_strip_colorimeter: {
    id: 'ua_strip_colorimeter',
    nameAr: 'ناقل الأشرطة الكيميائية ووحدة القراءة اللونية',
    nameEn: 'Test Strip Feeder & Colorimetric Optical Head',
    roleAr:
      'وحدة تغذية أشرطة الكواشف (10 معايير: pH/PRO/GLU/NIT/LEU) مع رأس قراءة لوني بصري يقيس انعكاس كل وسادة كيميائية.',
    roleEn:
      'Automated dipstick strip feeder and reflectance optical read head quantifying multi-pad urinalysis chemistry (pH/PRO/GLU/NIT/LEU).',
    specsAr: 'قراءة لونية انعكاسية • علبة أشرطة كيميائية',
    specsEn: 'Test Strip Feeder • Reflectance Colorimetry',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.18, -0.02],
  },
  ua_microscopy_camera: {
    id: 'ua_microscopy_camera',
    nameAr: 'كاميرا المجهرية الرقمية ومكثف التصوير',
    nameEn: 'Digital Microscopy Flow Imaging Camera & Condenser',
    roleAr:
      'عدسة مجهرية رقمية ومكثف إضاءة يلتقطان صوراً عالية الدقة للرسوبيات والكريات والأسطوانات (RBC / WBC / Casts) عبر خلية التصوير المسطّحة.',
    roleEn:
      'Planar flow-imaging digital camera and LED condenser classifying urine sediment particles (RBC, WBC, epithelial cells, casts).',
    specsAr: 'تصوير مجهري رقمي • تصنيف RBC / WBC / Cast',
    specsEn: 'Flow Imaging Camera • Digital Sediment Classification',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.24, 0.0],
  },
  ua_flow_cytometry: {
    id: 'ua_flow_cytometry',
    nameAr: 'خلية التدفق الليزرية ومجمع التشتت البصري',
    nameEn: 'Laser Flow-Cytometry Cuvette & Scatter Optics',
    roleAr:
      'خلية تدفق ليزرية بتوهج أزرق-أخضر خفيف ومجمع تشتت/فلورة ضوئي لعدّ الجسيمات الميكروبية والكريات بسرعة ودقة فائقة.',
    roleEn:
      'Semiconductor blue-green laser flow-cytometry cuvette paired with forward/side scatter and fluorescence optics for rapid sediment counts.',
    specsAr: 'ليزر أزرق-أخضر • تشتت ضوئي وفلورة',
    specsEn: 'Blue-Green Laser • Flow-Cytometry Scatter Optics',
    accentHex: '#06B6D4',
    explodeOffset: [0.14, 0.18, -0.02],
  },
  ua_sheath_waste: {
    id: 'ua_sheath_waste',
    nameAr: 'عبوات محلول الغمد والصبغة وخزان التصريف',
    nameEn: 'Sheath/Stain Reagent Bottles & Waste Container',
    roleAr:
      'عبوات مرمّزة لونياً لمحلول الغمد (Sheath) والصبغة الفلورية (Stain) مع خزان النفايات السائلة موصولة بالمنظومة بأنابيب دقيقة.',
    roleEn:
      'Color-coded sheath fluid, fluorescent stain pack, and waste vessel supplying continuous laminar flow operation.',
    specsAr: 'Sheath • Stain • Waste • أنابيب توصيل',
    specsEn: 'Sheath / Stain Bottles & Waste Container',
    accentHex: '#0284C7',
    explodeOffset: [0.16, 0.04, 0.18],
  },
  ua_front_screen: {
    id: 'ua_front_screen',
    nameAr: 'الشاشة اللمسية الأمامية المائلة',
    nameEn: 'Front Touchscreen Console',
    roleAr:
      'شاشة لمس مائلة تعرض معاً نتائج الكيمياء (pH / PRO / GLU / NIT / LEU) وتعداد المجهرية والتدفق الخلوي (RBC / WBC / Cast).',
    roleEn:
      'Front touchscreen consolidating dipstick chemistry (pH/PRO/GLU/NIT/LEU) and sediment counts (RBC/WBC/Cast) on one screen.',
    specsAr: 'نتائج الأشرطة + التدفق الخلوي • واجهة موحدة',
    specsEn: 'Unified Strip & Sediment Readout Screen',
    accentHex: '#22C55E',
    explodeOffset: [0, 0.02, 0.24],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.55, 1.15, 3.25],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createUaScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 240);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 224);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('URINALYSIS • CHEM + FLOW', 24, 40);

    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('pH 6.0  PRO -  GLU -', 24, 94);
    ctx.fillText('NIT -   LEU +  BLD -', 24, 134);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('RBC: 2/µL  WBC: 8/µL', 24, 184);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('CAST: 0/LPF  •  READY', 24, 222);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_urinalysis_analyzer_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const bodyGrey = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.36,
    metalness: 0.38,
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
  const urineYellow = new THREE.MeshStandardMaterial({
    color: '#eab308',
    transparent: true,
    opacity: 0.68,
    roughness: 0.2,
    depthWrite: false,
  });
  const capYellow = new THREE.MeshStandardMaterial({
    color: '#eab308',
    roughness: 0.35,
  });
  const laserBlueGreen = new THREE.MeshStandardMaterial({
    color: '#2dd4bf',
    emissive: '#06b6d4',
    emissiveIntensity: 0.65,
    roughness: 0.2,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.24,
    metalness: 0.85,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const clearPlastic = new THREE.MeshStandardMaterial({
    color: '#dff4ff',
    transparent: true,
    opacity: 0.34,
    roughness: 0.1,
    metalness: 0.05,
    depthWrite: false,
  });

  // ── 1) Unified Workstation Base & Conveyor Track (fixed) ─────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'ua_unified_base';

  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.02, 14);
  for (const [fx, fz] of [
    [-0.44, -0.22],
    [0.44, -0.22],
    [-0.44, 0.22],
    [0.44, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.01, fz);
    baseGroup.add(foot);
  }

  // Unified dual-unit plinth (width = 1.00)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.00, 0.078, 0.56), navyShell);
  plinth.position.set(0, 0.059, 0);
  baseGroup.add(plinth);

  // Conveyor track across front deck
  const conveyor = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.022, 0.13), steelMat);
  conveyor.position.set(0, 0.108, 0.18);
  baseGroup.add(conveyor);

  // Left: Strip Chemistry & Digital Microscopy module
  const leftUnit = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.36), bodyWhite);
  leftUnit.position.set(-0.26, 0.285, -0.07);
  baseGroup.add(leftUnit);

  // Right: Flow Cytometry module
  const rightUnit = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.42, 0.36), bodyWhite);
  rightUnit.position.set(0.24, 0.305, -0.07);
  baseGroup.add(rightUnit);

  const unitTrim = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.018, 0.024), tealAccent);
  unitTrim.position.set(0, 0.48, -0.07);
  baseGroup.add(unitTrim);

  registerInstrumentPart(root, baseGroup, partsMeta.ua_unified_base, handles);

  // ── 2) Sample Rack Feeder & Aspiration Probe (-X, +Z) ────────────
  const rackGroup = new THREE.Group();
  rackGroup.name = 'ua_rack_feeder';

  const rack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.075), navyShell);
  rack.position.set(-0.24, 0.135, 0.18);
  rackGroup.add(rack);

  for (let i = 0; i < 4; i++) {
    const tx = -0.32 + i * 0.052;
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.115, 10), clearPlastic);
    t.position.set(tx, 0.195, 0.18);
    const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.068, 10), urineYellow);
    fill.position.set(tx, 0.175, 0.18);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.018, 10), capYellow);
    cap.position.set(tx, 0.256, 0.18);
    rackGroup.add(t, fill, cap);
  }

  // Vertical stainless aspiration probe suspended above sample rack
  const probeArm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.026, 0.14), steelMat);
  probeArm.position.set(-0.21, 0.34, 0.13);
  const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.004, 0.10, 8), steelMat);
  probe.position.set(-0.21, 0.285, 0.18);
  rackGroup.add(probeArm, probe);

  registerInstrumentPart(root, rackGroup, partsMeta.ua_rack_feeder, handles);

  // ── 3) Test Strip Feeder & Colorimetric Optical Head (-X, +Y) ────
  const stripGroup = new THREE.Group();
  stripGroup.name = 'ua_strip_colorimeter';

  // Dipstick canister mounted on top-left deck
  const canister = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.135, 16), navyShell);
  canister.position.set(-0.37, 0.54, -0.08);
  const canCap = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.02, 16), capYellow);
  canCap.position.set(-0.37, 0.614, -0.08);
  stripGroup.add(canister, canCap);

  // Colorimetric read head + multi-pad test strip
  const readHead = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.068, 0.12), navyShell);
  readHead.position.set(-0.24, 0.425, 0.04);
  stripGroup.add(readHead);

  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.006, 0.026), bodyWhite);
  strip.position.set(-0.24, 0.37, 0.04);
  stripGroup.add(strip);
  const pads = ['#eab308', '#14b8a6', '#f43f5e', '#a855f7', '#38bdf8'];
  pads.forEach((hex, idx) => {
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(0.018, 0.009, 0.022),
      new THREE.MeshStandardMaterial({ color: hex, roughness: 0.45 })
    );
    pad.position.set(-0.30 + idx * 0.03, 0.373, 0.04);
    stripGroup.add(pad);
  });

  registerInstrumentPart(root, stripGroup, partsMeta.ua_strip_colorimeter, handles);

  // ── 4) Digital Microscopy Flow Imaging Camera (+Y) ───────────────
  const camGroup = new THREE.Group();
  camGroup.name = 'ua_microscopy_camera';

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.044, 0.16, 18), navyShell);
  barrel.position.set(-0.04, 0.48, -0.06);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.032, 16), steelMat);
  lens.position.set(-0.04, 0.39, -0.06);
  const flowCell = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.016, 0.055), clearPlastic);
  flowCell.position.set(-0.04, 0.355, -0.06);
  camGroup.add(barrel, lens, flowCell);

  registerInstrumentPart(root, camGroup, partsMeta.ua_microscopy_camera, handles);

  // ── 5) Laser Flow-Cytometry Cuvette & Scatter Optics (+X, +Y) ────
  const flowGroup = new THREE.Group();
  flowGroup.name = 'ua_flow_cytometry';

  // Translucent front inspection door on right module
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.016), clearPlastic);
  door.position.set(0.24, 0.32, 0.118);
  flowGroup.add(door);

  const flowBench = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.028, 0.16), navyShell);
  flowBench.position.set(0.24, 0.26, -0.04);
  const cuvette = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.09, 0.044), clearPlastic);
  cuvette.position.set(0.24, 0.32, -0.04);
  const laserPt = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 10), laserBlueGreen);
  laserPt.position.set(0.24, 0.32, -0.04);
  const scatter = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.065, 0.06), tealAccent);
  scatter.position.set(0.32, 0.32, -0.04);
  flowGroup.add(flowBench, cuvette, laserPt, scatter);

  registerInstrumentPart(root, flowGroup, partsMeta.ua_flow_cytometry, handles);

  // ── 6) Sheath/Stain Reagent Bottles & Waste (+X, +Z) ─────────────
  const btlGroup = new THREE.Group();
  btlGroup.name = 'ua_sheath_waste';

  const specs: [number, number, number, string][] = [
    [0.24, -0.17, 0.18, '#0ea5e9'], // Sheath
    [0.34, -0.17, 0.14, '#a855f7'], // Stain
    [0.44, -0.17, 0.20, '#64748b'], // Waste
  ];
  specs.forEach(([bx, bz, bh, hex]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.085, bh, 0.085), bodyGrey);
    b.position.set(bx, bh / 2 + 0.098, bz);
    const c = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.02, 0.024, 12),
      new THREE.MeshStandardMaterial({ color: hex, roughness: 0.35 })
    );
    c.position.set(bx, bh + 0.11, bz);
    btlGroup.add(b, c);
  });

  registerInstrumentPart(root, btlGroup, partsMeta.ua_sheath_waste, handles);

  // ── 7) Front Touchscreen Console (+Z) ────────────────────────────
  const uiGroup = new THREE.Group();
  uiGroup.name = 'ua_front_screen';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.028), navyShell);
  bezel.position.set(0.04, 0.22, 0.265);
  bezel.rotation.x = -0.35;
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.29, 0.115),
    new THREE.MeshBasicMaterial({ map: createUaScreenTexture() })
  );
  lcd.position.set(0.04, 0.224, 0.282);
  lcd.rotation.x = -0.35;
  uiGroup.add(bezel, lcd);

  registerInstrumentPart(root, uiGroup, partsMeta.ua_front_screen, handles);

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
