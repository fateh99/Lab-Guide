import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  cchem_cabinet_base: {
    id: 'cchem_cabinet_base',
    nameAr: 'الهيكل الثقيل الرئيسي ومحطة التصريف والمضخات',
    nameEn: 'Main Analyzer Cabinet & Hydraulic Base',
    roleAr:
      'محطة كيمياء سريرية رئيسية عريضة تضم الهيكل الثقيل ومضخات المياه منزوعة الأيونات وتصريف النفايات والإلكترونيات الأساسية.',
    roleEn:
      'High-throughput clinical chemistry workstation cabinet integrating DI-water hydraulics, waste drainage, and core analyzer electronics.',
    specsAr: 'هيكل أبيض/كحلي • شريط LED فيروزي • إنتاجية عالية',
    specsEn: 'White/Navy Chassis • Soft Teal LED • Hydraulic Base',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  cchem_safety_cover: {
    id: 'cchem_safety_cover',
    nameAr: 'الغطاء العلوي الواقي الشفاف الداكن',
    nameEn: 'Smoked Transparent Safety Cover',
    roleAr:
      'غطاء أكريليك علوي مفصلي داكن شبه شفاف يحمي دوّارات التفاعل والماصات الروبوتية من الغبار والتبخر وتدخل المستخدم أثناء الفحص.',
    roleEn:
      'Hinged smoked translucent acrylic cover protecting rotors and moving robotic probes from dust, evaporation, and operator contact.',
    specsAr: 'أكريليك داكن شفاف • مفصلي خلفي • قفل أمان',
    specsEn: 'Smoked Acrylic Hood • Rear Hinges • Interlocked',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.22, -0.08],
  },
  cchem_concentric_carousels: {
    id: 'cchem_concentric_carousels',
    nameAr: 'دوّار العينات وحلقة الكواشف المبرّدة',
    nameEn: 'Sample & Cooled Reagent Concentric Carousels',
    roleAr:
      'حلقتان متحدتا المركز: الحلقة الخارجية لأنابيب المصل والداخلية المبرّدة (2–8 °C) لعبوات الكواشف بأغطية مرمّزة لونياً.',
    roleEn:
      'Concentric rotary trays pairing the outer serum sample ring with the inner 2–8 °C cooled reagent wedge carousel.',
    specsAr: 'حلقات متحدة المركز • تبريد 2–8 °C • أغطية ملونة',
    specsEn: 'Concentric Trays • Cooled Reagents • Serum Ring',
    accentHex: '#0284C7',
    explodeOffset: [-0.14, 0.04, 0.18],
  },
  cchem_reaction_rotor: {
    id: 'cchem_reaction_rotor',
    nameAr: 'دوّار كوفيتات التفاعل وحاضنة الـ 37 °C',
    nameEn: 'Reaction Cuvette Rotor & 37 °C Incubator Ring',
    roleAr:
      'دوّار تفاعل دائري مركزي يحمل صفاً متواصلاً من الكوفيتات البصرية الشفافة داخل حاضنة هوائية أو مائية منظمة عند 37.0 °C.',
    roleEn:
      'Central rotating cuvette wheel surrounded by a precision 37.0 °C incubator ring holding optical reaction cells.',
    specsAr: 'كوفيتات بصرية • حاضنة 37.0 °C • دوران مستمر',
    specsEn: 'Optical Cuvette Ring • 37.0 °C Incubation Bath',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.04, 0.20],
  },
  cchem_dual_arms_mixer: {
    id: 'cchem_dual_arms_mixer',
    nameAr: 'أذرع الماصات المزدوجة ومجداف الخلط',
    nameEn: 'Dual Reagent/Sample Arms & Mixer Gantry',
    roleAr:
      'ذراعان روبوتيتان دقيقتان لسحب وتوزيع العينات والكواشف بالميكروليتر، ترافقهما ذراع خلط اهتزازية لضمان تجانس التفاعل.',
    roleEn:
      'Twin precision sample/reagent pipetting arms paired with a motorized vortex mixer paddle homogenizing each reaction cuvette.',
    specsAr: 'ذراعان للسحب • مجداف خلط • استشعار مستوى السائل',
    specsEn: 'Dual Pipetting Arms • Motorized Mixer Paddle',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.26, 0.0],
  },
  cchem_photometer_wheel: {
    id: 'cchem_photometer_wheel',
    nameAr: 'المطياف الضوئي متعدد الأطوال الموجية وعجلة المرشحات',
    nameEn: 'Multi-Wavelength Photometer & Filter Wheel',
    roleAr:
      'مطياف داخلي يضم مصباح هالوجين وعجلة مرشحات ضوئية (340–800 nm) لقياس الامتصاص الضوئي للتفاعلات الحركية والطرفية.',
    roleEn:
      'Internal bichromatic photometer with halogen lamp and 340–800 nm interference filter wheel tracking endpoint and kinetic absorbance.',
    specsAr: 'نطاق 340–800 nm • عجلة مرشحات • قياس ثنائي الموجة',
    specsEn: '340–800 nm • Filter Wheel • Bichromatic Optics',
    accentHex: '#A855F7',
    explodeOffset: [0.14, 0.18, -0.02],
  },
  cchem_wash_screen: {
    id: 'cchem_wash_screen',
    nameAr: 'مشعّب غسيل الكوفيتات وشاشة التحكم الجانبية',
    nameEn: 'Cuvette Wash Manifold & Side Touchscreen',
    roleAr:
      'مشعّب غسيل وتجفيف متعدد الإبر يعيد تهيئة الكوفيتات تلقائياً مع شاشة لمس جانبية تعرض نتائج الفحوص السريرية (GLU / CREA / ALT / AST).',
    roleEn:
      'Multi-probe cuvette washing/drying station paired with the articulated side touchscreen showing chemistry panel results.',
    specsAr: 'غسيل آلي متعدد المراحل • شاشة لمس جانبية',
    specsEn: 'Auto Cuvette Wash Station • Articulated Touchscreen',
    accentHex: '#22C55E',
    explodeOffset: [0.14, 0.04, 0.20],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.55, 1.25, 3.25],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.88,
};

function createChemScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 300);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 284);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('CLINICAL CHEM • 37.0 °C', 24, 42);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText('GLU   96  mg/dL', 24, 96);
    ctx.fillText('CREA  0.9 mg/dL', 24, 144);
    ctx.fillText('ALT   24  U/L', 24, 192);
    ctx.fillText('AST   21  U/L', 24, 240);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('340–800 nm', 330, 96);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('● QC PASS', 330, 144);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('400 T/hr', 330, 192);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_clinical_chemistry_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const bodyGrey = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.38,
    metalness: 0.35,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.46,
    metalness: 0.25,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.3,
    metalness: 0.22,
  });
  const tealLed = new THREE.MeshStandardMaterial({
    color: '#5eead4',
    emissive: '#06b6d4',
    emissiveIntensity: 0.55,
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
  const hoodAcrylic = new THREE.MeshStandardMaterial({
    color: '#0f2942',
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    metalness: 0.12,
    depthWrite: false,
  });
  const cuvetteGlass = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    metalness: 0.05,
    depthWrite: false,
  });

  // ── 1) Main Analyzer Cabinet & Hydraulic Base (fixed) ────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'cchem_cabinet_base';

  const footGeo = new THREE.CylinderGeometry(0.034, 0.038, 0.022, 14);
  for (const [fx, fz] of [
    [-0.43, -0.22],
    [0.43, -0.22],
    [-0.43, 0.22],
    [0.43, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  // Heavy lower navy hydraulic cabinet (width = 0.98 for balanced portrait framing)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.14, 0.56), navyShell);
  plinth.position.set(0, 0.092, 0);
  baseGroup.add(plinth);

  const deckBody = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.085, 0.54), bodyWhite);
  deckBody.position.set(0, 0.20, 0);
  baseGroup.add(deckBody);

  // Soft LED status stripe along front bevel
  const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.012, 0.012), tealLed);
  ledStrip.position.set(0, 0.165, 0.278);
  baseGroup.add(ledStrip);

  // Rear structural electronics wall
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.26, 0.11), bodyGrey);
  rearWall.position.set(0, 0.36, -0.215);
  baseGroup.add(rearWall);

  registerInstrumentPart(root, baseGroup, partsMeta.cchem_cabinet_base, handles);

  // ── 2) Smoked Transparent Safety Cover (+Y, -Z) ──────────────────
  const hoodGroup = new THREE.Group();
  hoodGroup.name = 'cchem_safety_cover';

  const topGlass = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.016, 0.42), hoodAcrylic);
  topGlass.position.set(0, 0.48, 0.03);
  const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.23, 0.016), hoodAcrylic);
  frontGlass.position.set(0, 0.365, 0.24);
  const sideGeo = new THREE.BoxGeometry(0.016, 0.23, 0.42);
  const sL = new THREE.Mesh(sideGeo, hoodAcrylic);
  sL.position.set(-0.455, 0.365, 0.03);
  const sR = new THREE.Mesh(sideGeo, hoodAcrylic);
  sR.position.set(0.455, 0.365, 0.03);
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.018, 0.024), tealAccent);
  handleBar.position.set(0, 0.26, 0.258);
  hoodGroup.add(topGlass, frontGlass, sL, sR, handleBar);

  registerInstrumentPart(root, hoodGroup, partsMeta.cchem_safety_cover, handles);

  // ── 3) Sample & Cooled Reagent Concentric Carousels (-X, +Z) ─────
  const carGroup = new THREE.Group();
  carGroup.name = 'cchem_concentric_carousels';

  const outerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.19, 0.048, 28), navyShell);
  outerBase.position.set(-0.24, 0.265, 0.02);
  const innerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.056, 24), bodyGrey);
  innerRing.position.set(-0.24, 0.275, 0.02);
  carGroup.add(outerBase, innerRing);

  // Outer sample tubes
  const capPalette = ['#0ea5e9', '#eab308', '#14b8a6', '#f43f5e'];
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI * 2) / 10;
    const tx = -0.24 + Math.cos(a) * 0.155;
    const tz = 0.02 + Math.sin(a) * 0.155;
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.075, 10), cuvetteGlass);
    tube.position.set(tx, 0.315, tz);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.013, 0.013, 0.016, 10),
      new THREE.MeshStandardMaterial({ color: capPalette[i % capPalette.length], roughness: 0.36 })
    );
    cap.position.set(tx, 0.356, tz);
    carGroup.add(tube, cap);
  }
  // Inner reagent wedge caps
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6 + 0.25;
    const rx = -0.24 + Math.cos(a) * 0.08;
    const rz = 0.02 + Math.sin(a) * 0.08;
    const bottle = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.068, 0.048), bodyWhite);
    bottle.position.set(rx, 0.325, rz);
    bottle.rotation.y = -a;
    const rCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.016, 10),
      new THREE.MeshStandardMaterial({ color: capPalette[(i + 1) % 4], roughness: 0.36 })
    );
    rCap.position.set(rx, 0.364, rz);
    carGroup.add(bottle, rCap);
  }

  registerInstrumentPart(root, carGroup, partsMeta.cchem_concentric_carousels, handles);

  // ── 4) Reaction Cuvette Rotor & 37 °C Incubator Ring (+Z) ────────
  const reactGroup = new THREE.Group();
  reactGroup.name = 'cchem_reaction_rotor';

  const incRing = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.022, 10, 28), steelMat);
  incRing.rotation.x = Math.PI / 2;
  incRing.position.set(0.14, 0.26, 0.02);
  const rotorHub = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.13, 0.036, 24), navyShell);
  rotorHub.position.set(0.14, 0.258, 0.02);
  reactGroup.add(incRing, rotorHub);

  // 16 mini optical reaction cuvettes arranged around rotor perimeter
  const cuvGeo = new THREE.BoxGeometry(0.018, 0.046, 0.018);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16;
    const cuv = new THREE.Mesh(cuvGeo, cuvetteGlass);
    cuv.position.set(0.14 + Math.cos(a) * 0.118, 0.295, 0.02 + Math.sin(a) * 0.118);
    cuv.rotation.y = -a;
    reactGroup.add(cuv);
  }

  registerInstrumentPart(root, reactGroup, partsMeta.cchem_reaction_rotor, handles);

  // ── 5) Dual Reagent/Sample Arms & Mixer Gantry (+Y) ──────────────
  const armsGroup = new THREE.Group();
  armsGroup.name = 'cchem_dual_arms_mixer';

  const armConfigs = [
    { x: -0.05, z: -0.10, rotY: -0.55, color: tealAccent }, // Sample arm
    { x: -0.05, z: 0.14, rotY: 0.55, color: steelMat }, // Reagent arm
    { x: 0.27, z: -0.11, rotY: -0.85, color: navyShell }, // Mixer arm
  ];
  armConfigs.forEach((cfg) => {
    const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.16, 14), navyShell);
    pivot.position.set(cfg.x, 0.325, cfg.z);
    armsGroup.add(pivot);

    const boom = new THREE.Group();
    boom.position.set(cfg.x, 0.405, cfg.z);
    boom.rotation.y = cfg.rotY;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.024, 0.032), bodyWhite);
    bar.position.x = 0.075;
    const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.004, 0.095, 8), cfg.color);
    needle.position.set(0.155, -0.05, 0);
    boom.add(bar, needle);
    armsGroup.add(boom);
  });

  registerInstrumentPart(root, armsGroup, partsMeta.cchem_dual_arms_mixer, handles);

  // ── 6) Multi-Wavelength Photometer & Filter Wheel (+X, +Y) ───────
  const photoGroup = new THREE.Group();
  photoGroup.name = 'cchem_photometer_wheel';

  const optBox = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.095, 0.14), navyShell);
  optBox.position.set(0.36, 0.295, -0.06);
  photoGroup.add(optBox);

  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.054, 0.018, 20), steelMat);
  wheel.rotation.x = Math.PI / 2;
  wheel.position.set(0.36, 0.305, 0.018);
  photoGroup.add(wheel);

  const filterColors = ['#a855f7', '#3b82f6', '#06b6d4', '#10b981', '#eab308', '#ef4444'];
  filterColors.forEach((hex, i) => {
    const a = (i * Math.PI * 2) / 6;
    const f = new THREE.Mesh(
      new THREE.CylinderGeometry(0.011, 0.011, 0.022, 10),
      new THREE.MeshStandardMaterial({ color: hex, roughness: 0.22 })
    );
    f.rotation.x = Math.PI / 2;
    f.position.set(0.36 + Math.cos(a) * 0.032, 0.305 + Math.sin(a) * 0.032, 0.018);
    photoGroup.add(f);
  });

  registerInstrumentPart(root, photoGroup, partsMeta.cchem_photometer_wheel, handles);

  // ── 7) Cuvette Wash Manifold & Side Touchscreen (+X, +Z) ─────────
  const washGroup = new THREE.Group();
  washGroup.name = 'cchem_wash_screen';

  // Cuvette multi-needle wash manifold block
  const washBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.05), tealAccent);
  washBar.position.set(0.14, 0.365, -0.105);
  washGroup.add(washBar);
  for (let i = 0; i < 4; i++) {
    const n = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.065, 8), steelMat);
    n.position.set(0.095 + i * 0.03, 0.325, -0.105);
    washGroup.add(n);
  }

  // Side-mounted articulated touchscreen
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.14, 12), steelMat);
  arm.position.set(0.37, 0.30, 0.20);
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.026), navyShell);
  bezel.position.set(0.37, 0.40, 0.24);
  bezel.rotation.y = -0.25;
  bezel.rotation.x = -0.18;
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.25, 0.15),
    new THREE.MeshBasicMaterial({ map: createChemScreenTexture() })
  );
  lcd.position.set(0.365, 0.402, 0.255);
  lcd.rotation.y = -0.25;
  lcd.rotation.x = -0.18;
  washGroup.add(arm, bezel, lcd);

  registerInstrumentPart(root, washGroup, partsMeta.cchem_wash_screen, handles);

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
