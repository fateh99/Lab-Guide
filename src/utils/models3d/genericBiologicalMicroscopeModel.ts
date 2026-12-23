import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  mic_base_arm: {
    id: 'mic_base_arm',
    nameAr: 'القاعدة الثقيلة ومصدر الإضاءة Koehler LED والذراع C',
    nameEn: 'Weighted Base, Koehler LED Illuminator & C-Arm',
    roleAr:
      'قاعدة معدنية ثقيلة مستقرة تضم عدسة إضاءة Koehler السفلية بمصباح LED وقرص ضبط الشدة مع ذراع مقوّس متين يحمل المسرح والأنبوب البصري.',
    roleEn:
      'Heavy low-profile base housing the bottom Koehler LED field lens and dimmer dial, supporting the rigid curved C-arm stand.',
    specsAr: 'قاعدة أبيض/كحلي • إضاءة Koehler LED • ذراع C متين',
    specsEn: 'White/Navy Stand • Koehler LED • Rigid C-Arm',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  mic_binocular_head: {
    id: 'mic_binocular_head',
    nameAr: 'الرأس الثنائي المائل وعدستا العين 10×',
    nameEn: 'Binocular Head & Paired 10× Eyepieces',
    roleAr:
      'رأس مشاهدة ثنائي مائل بزاوية مريحة (30°) يضم زوجاً من العدسات العينية 10× واسعة المجال مع ضبط المسافة بين الحدقتين.',
    roleEn:
      'Ergonomic 30° inclined binocular viewing head equipped with paired 10× wide-field eyepieces and interpupillary adjustment.',
    specsAr: 'رأس ثنائي مائل 30° • عدستا 10× WF • ضبط حدقي',
    specsEn: '30° Binocular Head • Paired 10× WF Eyepieces',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.24, 0.04],
  },
  mic_nosepiece_objectives: {
    id: 'mic_nosepiece_objectives',
    nameAr: 'القرص الدوار والعدسات الشيئية (4× / 10× / 40× / 100× Oil)',
    nameEn: 'Revolving Nosepiece & 4×/10×/40×/100× Oil Objectives',
    roleAr:
      'قرص دوّار رباعي الفتحات يحمل 4 عدسات شيئية مرمّزة لونياً وفق المعايير القياسية: 4× أحمر، 10× أصفر، 40× أزرق، و100× زيت الغمر أبيض.',
    roleEn:
      'Quadruple revolving nosepiece carrying four ISO color-coded objectives: 4× (red), 10× (yellow), 40× (blue), and 100× Oil immersion (white).',
    specsAr: '4× أحمر • 10× أصفر • 40× أزرق • 100× زيت أبيض',
    specsEn: '4× Red • 10× Yellow • 40× Blue • 100× Oil White',
    accentHex: '#2563EB',
    explodeOffset: [0, 0.14, 0.18],
  },
  mic_xy_stage_slide: {
    id: 'mic_xy_stage_slide',
    nameAr: 'المسرح الميكانيكي XY والشريحة الزجاجية المحضّرة',
    nameEn: 'Mechanical XY Stage & Prepared Slide',
    roleAr:
      'مسرح ميكانيكي أسود مزوّد بمشبك تثبيت محكم ومحاور تحريك X/Y دقيقة لتحريك الشريحة الزجاجية الملوّنة فوق فتحة الإضاءة المركزية.',
    roleEn:
      'Anodized black mechanical XY stage featuring a spring slide clip and coaxial controls holding the prepared glass specimen slide.',
    specsAr: 'حركة XY دقيقة • مشبك شريحة • شريحة زجاجية مصبوغة',
    specsEn: 'Mechanical XY Control • Slide Clip • Prepared Glass Slide',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.02, 0.22],
  },
  mic_phase_condenser: {
    id: 'mic_phase_condenser',
    nameAr: 'مكثف تباين الطور الدوّار والحجاب القزحي',
    nameEn: 'Phase-Contrast Turret Condenser & Iris Diaphragm',
    roleAr:
      'مكثف Abbe دوّار لتباين الطور أسفل المسرح يضم حلقات الطور والحجاب القزحي لضبط زاوية التباين ووضوح الخلايا والبكتيريا الحية.',
    roleEn:
      'Substage Abbe phase-contrast turret condenser with adjustable iris diaphragm concentrating light for crisp microbial contrast.',
    specsAr: 'مكثف Abbe PH • حجاب قزحي • تعديل ارتفاع دقيق',
    specsEn: 'Abbe Phase Turret • Iris Diaphragm • Contrast Control',
    accentHex: '#06B6D4',
    explodeOffset: [-0.18, -0.02, 0.16],
  },
  mic_focus_oil: {
    id: 'mic_focus_oil',
    nameAr: 'مقابض الضبط الخشن/الدقيق وزجاجة زيت الغمر',
    nameEn: 'Coaxial Focus Knobs & Immersion Oil Bottle',
    roleAr:
      'مقابض ضبط بؤري متحدة المحور (خشن ودقيق) على جانبي الذراع، وبجوار القاعدة عبوة زيت الغمر البصري المخصّصة لعدسة 100×.',
    roleEn:
      'Coaxial coarse and fine focus knobs flanking the lower stand, accompanied by a compact optical immersion oil bottle for 100× viewing.',
    specsAr: 'ضبط خشن + دقيق • زيت غمر بصري 100× • n=1.515',
    specsEn: 'Coaxial Coarse/Fine • Immersion Oil (n=1.515)',
    accentHex: '#F59E0B',
    explodeOffset: [0.20, 0.02, 0.14],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.10, 1.15, 2.75],
  fovDeg: 36,
  targetHeightFill: 0.69,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.82,
};

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_biological_microscope_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => g;
  const trackMat = <T extends THREE.Material>(m: T): T => m;

  // Materials
  const bodyWhite = trackMat(
    new THREE.MeshStandardMaterial({ color: '#eef2f6', roughness: 0.4, metalness: 0.1 })
  );
  const navyMetal = trackMat(
    new THREE.MeshStandardMaterial({ color: '#1b2b42', roughness: 0.42, metalness: 0.28 })
  );
  const tealAccent = trackMat(
    new THREE.MeshStandardMaterial({ color: '#0d9488', roughness: 0.32, metalness: 0.25 })
  );
  const stageBlack = trackMat(
    new THREE.MeshStandardMaterial({ color: '#18202c', roughness: 0.48, metalness: 0.45 })
  );
  const chrome = trackMat(
    new THREE.MeshStandardMaterial({ color: '#cdd6e0', roughness: 0.22, metalness: 0.86 })
  );
  const rubberBlack = trackMat(
    new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.82, metalness: 0.06 })
  );
  const koehlerGlow = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#e0f2fe',
      emissive: '#bae6fd',
      emissiveIntensity: 0.72,
      roughness: 0.18,
      metalness: 0.0,
    })
  );
  const glassSlideMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#d8f3ff',
      transparent: true,
      opacity: 0.38,
      roughness: 0.08,
      metalness: 0.05,
      depthWrite: false,
    })
  );
  const specimenMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#9333ea',
      transparent: true,
      opacity: 0.65,
      roughness: 0.3,
      metalness: 0.0,
      depthWrite: false,
    })
  );
  const oilBottleGlass = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#f59e0b',
      transparent: true,
      opacity: 0.68,
      roughness: 0.18,
      metalness: 0.05,
      depthWrite: false,
    })
  );

  // ── 1) Weighted Base, Koehler LED Illuminator & C-Arm ────────────
  const baseArmGroup = new THREE.Group();
  baseArmGroup.name = 'mic_base_arm';

  // Rubber feet touching y = 0
  const footGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.035, 0.018, 14));
  const footPts: [number, number][] = [
    [-0.17, -0.22],
    [0.17, -0.22],
    [-0.17, 0.22],
    [0.17, 0.22],
  ];
  for (const [fx, fz] of footPts) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.009, fz);
    baseArmGroup.add(foot);
  }

  // Heavy lower navy plinth
  const plinth = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.41, 0.052, 0.54)),
    navyMetal
  );
  plinth.position.set(0, 0.044, 0);
  baseArmGroup.add(plinth);

  // Sculpted white upper deck housing
  const upperDeck = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.365, 0.054, 0.485)),
    bodyWhite
  );
  upperDeck.position.set(0, 0.095, -0.008);
  baseArmGroup.add(upperDeck);

  // Front teal accent bar
  const frontAccent = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.31, 0.016, 0.018)),
    tealAccent
  );
  frontAccent.position.set(0, 0.095, 0.238);
  baseArmGroup.add(frontAccent);

  // Koehler LED illuminator window (aligned on optical axis z = +0.085)
  const illumBezel = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.072, 0.082, 0.024, 28)),
    navyMetal
  );
  illumBezel.position.set(0, 0.132, 0.085);
  baseArmGroup.add(illumBezel);

  const illumLens = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.058, 0.058, 0.012, 28)),
    koehlerGlow
  );
  illumLens.position.set(0, 0.142, 0.085);
  baseArmGroup.add(illumLens);

  // Dimmer intensity dial on left side of base
  const dimmerDial = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.026, 0.028, 0.024, 18)),
    rubberBlack
  );
  dimmerDial.rotation.z = Math.PI / 2;
  dimmerDial.position.set(-0.20, 0.094, 0.11);
  baseArmGroup.add(dimmerDial);

  const dimmerCap = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.006, 16)),
    tealAccent
  );
  dimmerCap.rotation.z = Math.PI / 2;
  dimmerCap.position.set(-0.214, 0.094, 0.11);
  baseArmGroup.add(dimmerCap);

  // Curved C-Arm profile extruded symmetrically along X
  const armShape = new THREE.Shape();
  armShape.moveTo(-0.22, 0.11);
  armShape.lineTo(-0.07, 0.11);
  armShape.lineTo(-0.07, 0.28);
  armShape.quadraticCurveTo(-0.07, 0.56, -0.02, 0.62);
  armShape.lineTo(0.11, 0.62);
  armShape.lineTo(0.11, 0.72);
  armShape.lineTo(-0.06, 0.72);
  armShape.quadraticCurveTo(-0.22, 0.68, -0.22, 0.42);
  armShape.closePath();

  const armGeo = trackGeo(
    new THREE.ExtrudeGeometry(armShape, {
      depth: 0.135,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.012,
      bevelThickness: 0.012,
    })
  );
  armGeo.translate(0, 0, -0.0675);
  // Rotate so shape's X lies along +Z (rear = -Z, forward head arm = +Z)
  armGeo.rotateY(-Math.PI / 2);

  const cArm = new THREE.Mesh(armGeo, bodyWhite);
  baseArmGroup.add(cArm);

  // Navy spine accent along back of C-arm
  const spinePlate = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.088, 0.34, 0.022)),
    navyMetal
  );
  spinePlate.position.set(0, 0.36, -0.226);
  baseArmGroup.add(spinePlate);

  // Teal curved accent stripe near arm shoulder
  const shoulderBar = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.165, 0.024, 0.095)),
    tealAccent
  );
  shoulderBar.position.set(0, 0.675, 0.01);
  baseArmGroup.add(shoulderBar);

  // Vertical dovetail stage carrier block attached to front of arm
  const carrier = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.092, 0.24, 0.055)),
    navyMetal
  );
  carrier.position.set(0, 0.33, -0.052);
  baseArmGroup.add(carrier);
  registerInstrumentPart(root, baseArmGroup, partsMeta.mic_base_arm, handles);

  // ── 2) Binocular Head & Paired 10× Eyepieces ─────────────────────
  const headGroup = new THREE.Group();
  headGroup.name = 'mic_binocular_head';

  // Head mounting collar
  const headCollar = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.068, 0.072, 0.042, 24)),
    navyMetal
  );
  headCollar.position.set(0, 0.742, 0.068);
  headGroup.add(headCollar);

  // Prism housing angled gently forward
  const prismBody = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.19, 0.105, 0.17)),
    bodyWhite
  );
  prismBody.position.set(0, 0.798, 0.092);
  prismBody.rotation.x = 0.24;
  headGroup.add(prismBody);

  // Interpupillary turret plate
  const eyePlate = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.185, 0.068, 0.062)),
    navyMetal
  );
  eyePlate.position.set(0, 0.835, 0.158);
  eyePlate.rotation.x = -0.52;
  headGroup.add(eyePlate);

  // Paired 10× eyepiece tubes angled up at 30° from horizontal (rotation.x = Math.PI/2 - 0.52)
  const eyeTubeGeo = trackGeo(new THREE.CylinderGeometry(0.025, 0.028, 0.145, 20));
  const eyeRingGeo = trackGeo(new THREE.CylinderGeometry(0.029, 0.029, 0.022, 20));
  const eyeCupGeo = trackGeo(new THREE.TorusGeometry(0.025, 0.0055, 10, 22));
  for (const ex of [-0.056, 0.056]) {
    const eyeAssembly = new THREE.Group();
    eyeAssembly.position.set(ex, 0.85, 0.175);
    eyeAssembly.rotation.x = 1.05; // tilts outward toward +Z and upward toward +Y

    const tube = new THREE.Mesh(eyeTubeGeo, chrome);
    tube.position.y = 0.068;
    eyeAssembly.add(tube);

    const ring = new THREE.Mesh(eyeRingGeo, tealAccent);
    ring.position.y = 0.115;
    eyeAssembly.add(ring);

    const cup = new THREE.Mesh(eyeCupGeo, rubberBlack);
    cup.rotation.x = Math.PI / 2;
    cup.position.y = 0.142;
    eyeAssembly.add(cup);

    headGroup.add(eyeAssembly);
  }

  registerInstrumentPart(root, headGroup, partsMeta.mic_binocular_head, handles);

  // ── 3) Revolving Nosepiece & 4 Color-Coded Objectives ────────────
  const objGroup = new THREE.Group();
  objGroup.name = 'mic_nosepiece_objectives';

  const turretPivot = new THREE.Group();
  turretPivot.position.set(0, 0.612, 0.085);

  // Revolving turret disk
  const noseUpper = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.064, 0.072, 0.026, 28)),
    navyMetal
  );
  turretPivot.add(noseUpper);

  const noseGrip = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.076, 0.076, 0.016, 28)),
    rubberBlack
  );
  noseGrip.position.y = -0.016;
  turretPivot.add(noseGrip);

  // 4 ISO color-coded objectives: 4× red, 10× yellow, 40× blue, 100× Oil white
  const objectives = [
    { angle: 0, len: 0.072, rTop: 0.017, rBot: 0.011, bandColor: '#dc2626', tilt: 0.0 }, // 4× red (active)
    { angle: Math.PI / 2, len: 0.086, rTop: 0.018, rBot: 0.011, bandColor: '#eab308', tilt: 0.28 }, // 10× yellow
    { angle: Math.PI, len: 0.104, rTop: 0.018, rBot: 0.010, bandColor: '#2563eb', tilt: 0.28 }, // 40× blue
    { angle: (3 * Math.PI) / 2, len: 0.114, rTop: 0.018, rBot: 0.010, bandColor: '#f8fafc', tilt: 0.28 }, // 100× oil white
  ];

  objectives.forEach((o, i) => {
    const barrelWrap = new THREE.Group();
    if (i === 0) {
      // Straight down along optical axis
      barrelWrap.position.set(0, -0.022, 0.018);
      barrelWrap.rotation.x = 0;
    } else {
      const ang = o.angle - 0.15;
      barrelWrap.position.set(Math.sin(ang) * 0.044, -0.02, Math.cos(ang) * 0.044);
      barrelWrap.rotation.y = ang;
      barrelWrap.rotation.x = o.tilt;
    }

    const body = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(o.rTop, o.rBot, o.len, 18)),
      chrome
    );
    body.position.y = -o.len / 2;
    barrelWrap.add(body);

    const bandMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: o.bandColor,
        roughness: 0.35,
        metalness: 0.12,
      })
    );
    const band = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(o.rTop + 0.001, o.rTop + 0.001, 0.015, 18)),
      bandMat
    );
    band.position.y = -o.len * 0.62;
    barrelWrap.add(band);

    const tip = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(o.rBot, o.rBot * 0.72, 0.016, 16)),
      navyMetal
    );
    tip.position.y = -o.len - 0.006;
    barrelWrap.add(tip);

    turretPivot.add(barrelWrap);
  });

  objGroup.add(turretPivot);
  registerInstrumentPart(root, objGroup, partsMeta.mic_nosepiece_objectives, handles);

  // ── 4) Mechanical XY Stage & Prepared Slide ──────────────────────
  const stageGroup = new THREE.Group();
  stageGroup.name = 'mic_xy_stage_slide';

  // Build stage around central optical aperture (z = +0.085, y = 0.405)
  const stagePlate = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.285, 0.02, 0.255)),
    stageBlack
  );
  stagePlate.position.set(0, 0.405, 0.085);
  stageGroup.add(stagePlate);

  // Subtle teal aperture ring on top surface
  const stageRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.036, 0.004, 8, 28)),
    tealAccent
  );
  stageRing.rotation.x = Math.PI / 2;
  stageRing.position.set(0, 0.416, 0.085);
  stageGroup.add(stageRing);

  // Glass prepared slide + purple stained specimen smear
  const slide = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.165, 0.006, 0.056)),
    glassSlideMat
  );
  slide.position.set(0, 0.422, 0.085);
  stageGroup.add(slide);

  const smear = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.003, 18)),
    specimenMat
  );
  smear.position.set(0, 0.4255, 0.085);
  stageGroup.add(smear);

  // Slide holder clip (metal bar + spring arm)
  const clipRail = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.195, 0.012, 0.018)),
    chrome
  );
  clipRail.position.set(-0.01, 0.427, 0.052);
  stageGroup.add(clipRail);

  const clipFinger = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.016, 0.011, 0.058)),
    chrome
  );
  clipFinger.position.set(-0.088, 0.427, 0.082);
  stageGroup.add(clipFinger);

  // Coaxial XY stage adjustment stem hanging beneath right side
  const xyStem = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.011, 0.011, 0.125, 14)),
    chrome
  );
  xyStem.position.set(0.128, 0.335, 0.055);
  stageGroup.add(xyStem);

  const xyUpperKnob = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.028, 16)),
    rubberBlack
  );
  xyUpperKnob.position.set(0.128, 0.305, 0.055);
  stageGroup.add(xyUpperKnob);

  const xyLowerKnob = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.032, 16)),
    rubberBlack
  );
  xyLowerKnob.position.set(0.128, 0.272, 0.055);
  stageGroup.add(xyLowerKnob);
  registerInstrumentPart(root, stageGroup, partsMeta.mic_xy_stage_slide, handles);

  // ── 5) Phase-Contrast Turret Condenser & Iris Diaphragm ──────────
  const condGroup = new THREE.Group();
  condGroup.name = 'mic_phase_condenser';

  // Mounting fork from stage carrier
  const condArm = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.072, 0.022, 0.145)),
    navyMetal
  );
  condArm.position.set(0, 0.312, 0.01);
  condGroup.add(condArm);

  // Abbe turret housing directly below stage aperture
  const condDrum = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.058, 0.058, 0.088, 28)),
    navyMetal
  );
  condDrum.position.set(0, 0.312, 0.085);
  condGroup.add(condDrum);

  // Knurled phase turret ring
  const turretRing = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.068, 0.068, 0.024, 24)),
    tealAccent
  );
  turretRing.position.set(0, 0.306, 0.085);
  condGroup.add(turretRing);

  // Iris diaphragm lever sticking slightly to -X/+Z
  const irisLever = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.005, 0.005, 0.062, 10)),
    chrome
  );
  irisLever.rotation.z = Math.PI / 2;
  irisLever.rotation.y = 0.45;
  irisLever.position.set(-0.078, 0.285, 0.105);
  condGroup.add(irisLever);

  // Top condenser lens glowing softly
  const condTopLens = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 22)),
    koehlerGlow
  );
  condTopLens.position.set(0, 0.36, 0.085);
  condGroup.add(condTopLens);

  // Small condenser height adjustment knob on left
  const condKnob = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.026, 16)),
    rubberBlack
  );
  condKnob.rotation.z = Math.PI / 2;
  condKnob.position.set(-0.095, 0.312, -0.025);
  condGroup.add(condKnob);
  registerInstrumentPart(root, condGroup, partsMeta.mic_phase_condenser, handles);

  // ── 6) Coaxial Focus Knobs & Immersion Oil Bottle ────────────────
  const focusOilGroup = new THREE.Group();
  focusOilGroup.name = 'mic_focus_oil';

  // Through-axle spanning lower C-arm
  const focusAxle = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.26, 14)),
    chrome
  );
  focusAxle.rotation.z = Math.PI / 2;
  focusAxle.position.set(0, 0.22, -0.145);
  focusOilGroup.add(focusAxle);

  // Coarse & fine coaxial knobs on both left & right sides
  for (const side of [-1, 1]) {
    const coarse = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.046, 0.046, 0.028, 22)),
      rubberBlack
    );
    coarse.rotation.z = Math.PI / 2;
    coarse.position.set(side * 0.118, 0.22, -0.145);
    focusOilGroup.add(coarse);

    const fine = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.026, 20)),
      navyMetal
    );
    fine.rotation.z = Math.PI / 2;
    fine.position.set(side * 0.145, 0.22, -0.145);
    focusOilGroup.add(fine);

    const fineCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.008, 16)),
      tealAccent
    );
    fineCap.rotation.z = Math.PI / 2;
    fineCap.position.set(side * 0.16, 0.22, -0.145);
    focusOilGroup.add(fineCap);
  }

  // Immersion oil bottle beside right front corner (grounded at y = 0)
  const oilBottleGroup = new THREE.Group();
  oilBottleGroup.position.set(0.285, 0, 0.15);

  const bottleBody = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.042, 0.044, 0.088, 20)),
    oilBottleGlass
  );
  bottleBody.position.y = 0.044;
  oilBottleGroup.add(bottleBody);

  const bottleLabel = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.0442, 0.0442, 0.036, 20)),
    bodyWhite
  );
  bottleLabel.position.y = 0.046;
  oilBottleGroup.add(bottleLabel);

  const bottleShoulder = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.018, 0.042, 0.024, 20)),
    oilBottleGlass
  );
  bottleShoulder.position.y = 0.10;
  oilBottleGroup.add(bottleShoulder);

  const bottleCap = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.036, 16)),
    navyMetal
  );
  bottleCap.position.y = 0.128;
  oilBottleGroup.add(bottleCap);

  focusOilGroup.add(oilBottleGroup);
  registerInstrumentPart(root, focusOilGroup, partsMeta.mic_focus_oil, handles);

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
