import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  cc_base_darkfield: {
    id: 'cc_base_darkfield',
    nameAr: 'القاعدة المائلة ووحدة إضاءة الحقل المظلم',
    nameEn: 'Angled Base & Darkfield Illumination Housing',
    roleAr:
      'قاعدة مكتبية منخفضة ومائلة بتصميم مريح للمراقبة تضم تجويف إضاءة الحقل المظلم (Darkfield) المحيطية لتحسين تباين المستعمرات البكتيرية.',
    roleEn:
      'Low angled ergonomic desktop housing containing the perimeter darkfield LED chamber that maximizes visual contrast of agar colonies.',
    specsAr: 'هيكل أبيض/كحلي • حلقة إضاءة محيطية • أرجل مطاطية',
    specsEn: 'White/Navy Shell • Perimeter Darkfield LED • Non-Slip Feet',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  cc_grid_plate: {
    id: 'cc_grid_plate',
    nameAr: 'لوحة الشبكة المضيئة (Wolffhuegel)',
    nameEn: 'Illuminated Grid Plate (Wolffhuegel)',
    roleAr:
      'قرص زجاجي دائري مقسّم بشبكة Wolffhuegel القياسية مع حلقة تثبيت سفلية لتقسيم الطبق وعدّ القطاعات بدقة عالية دون إجهاد بصري.',
    roleEn:
      'Circular darkfield glass plate etched with a Wolffhuegel counting grid and seating bezel enabling accurate sector-by-sector enumeration.',
    specsAr: 'شبكة قياسية Wolffhuegel • قطر 110 ملم • تباين عالٍ',
    specsEn: 'Standard Wolffhuegel Grid • Ø 110 mm • High-Contrast Darkfield',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.14, 0.02],
  },
  cc_petri_colonies: {
    id: 'cc_petri_colonies',
    nameAr: 'طبق بتري والمستعمرات البكتيرية',
    nameEn: 'Petri Dish with Bacterial Colonies',
    roleAr:
      'طبق بتري شفاف يحتوي وسط آغار مغذي وعليه مستعمرات بكتيرية دائرية واضحة (CFU) مهيّأة للفحص والعدّ المباشر أو بالتكبير.',
    roleEn:
      'Clear 90 mm agar Petri dish displaying distinct circular bacterial colonies (CFU) positioned over the darkfield reading stage.',
    specsAr: 'طبق 90 ملم • وسط آغار • مستعمرات دائرية واضحة',
    specsEn: '90 mm Dish • Agar Medium • Distinct CFU Colonies',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.24, 0.18],
  },
  cc_magnifier_arm: {
    id: 'cc_magnifier_arm',
    nameAr: 'ذراع التكبير المرن وعدسة الفحص',
    nameEn: 'Gooseneck Arm & Magnifying Glass Lens',
    roleAr:
      'ذراع مرن قابل للتوجيه يحمل عدسة تكبير دائرية بإطار معدني تساعد على تمييز المستعمرات الدقيقة والمتلاصقة أثناء العدّ.',
    roleEn:
      'Flexible articulated gooseneck arm suspending a circular glass magnifying lens for resolving pinpoint and closely spaced colonies.',
    specsAr: 'تكبير 1.5–2× • ذراع مرن • عدسة بصرية دائرية',
    specsEn: '1.5–2× Magnification • Flexible Gooseneck • Optical Lens',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.28, -0.02],
  },
  cc_pen_display: {
    id: 'cc_pen_display',
    nameAr: 'قلم التأشير والعدّاد الرقمي (CFU)',
    nameEn: 'Marking Counting Pen & Digital Counter Display (CFU)',
    roleAr:
      'قلم ضغط/تأشير حساس للّمس متصل إلكترونياً بالعدّاد الرقمي الأمامي الذي يعرض العدد التراكمي (142 CFU) مع أزرار التصفير والصوت.',
    roleEn:
      'Pressure-sensitive marking/counting pen docked beside the front LCD panel displaying the cumulative colony count (142 CFU) and controls.',
    specsAr: 'قراءة 142 CFU • قلم تأشير لمسي • أزرار Reset/Tone',
    specsEn: '142 CFU LCD • Touch-Counting Pen • Reset & Audio Controls',
    accentHex: '#0284C7',
    explodeOffset: [0.18, 0.04, 0.18],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.35, 2.75],
  fovDeg: 35,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.82,
};

function createWolffhuegelGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#091521';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle darkfield perimeter glow ring
    const cx = 256;
    const cy = 256;
    const grad = ctx.createRadialGradient(cx, cy, 120, cx, cy, 248);
    grad.addColorStop(0, '#0b1c2c');
    grad.addColorStop(0.75, '#0c273b');
    grad.addColorStop(1, '#155e75');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 250, 0, Math.PI * 2);
    ctx.fill();

    // Minor grid lines (Wolffhuegel subdivision)
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)';
    ctx.lineWidth = 1.5;
    const step = 32;
    for (let p = 32; p < 512; p += step) {
      ctx.beginPath();
      ctx.moveTo(p, 16);
      ctx.lineTo(p, 496);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(16, p);
      ctx.lineTo(496, p);
      ctx.stroke();
    }

    // Major crosshairs and outer grid ring
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, 16);
    ctx.lineTo(cx, 496);
    ctx.moveTo(16, cy);
    ctx.lineTo(496, cy);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 224, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 160, 0, Math.PI * 2);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createColonyLcdTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071520';
    ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 144);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('COLONY COUNT • DARKFIELD', 26, 44);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 68px ui-monospace, monospace';
    ctx.fillText('142', 28, 122);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 38px ui-monospace, monospace';
    ctx.fillText('CFU', 190, 120);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('BEEP: ON', 355, 86);
    ctx.fillText('DF: HIGH', 355, 118);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_colony_counter_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => g;
  const trackMat = <T extends THREE.Material>(m: T): T => m;
  const trackTex = <T extends THREE.Texture>(t: T): T => t;

  // Shared materials
  const bodyWhite = trackMat(
    new THREE.MeshStandardMaterial({ color: '#eef2f6', roughness: 0.42, metalness: 0.08 })
  );
  const navyShell = trackMat(
    new THREE.MeshStandardMaterial({ color: '#1b2b42', roughness: 0.46, metalness: 0.22 })
  );
  const tealAccent = trackMat(
    new THREE.MeshStandardMaterial({ color: '#0d9488', roughness: 0.34, metalness: 0.25 })
  );
  const metalBrushed = trackMat(
    new THREE.MeshStandardMaterial({ color: '#b9c4d0', roughness: 0.28, metalness: 0.82 })
  );
  const darkMetal = trackMat(
    new THREE.MeshStandardMaterial({ color: '#273549', roughness: 0.48, metalness: 0.55 })
  );
  const rubberBlack = trackMat(
    new THREE.MeshStandardMaterial({ color: '#161f2c', roughness: 0.85, metalness: 0.05 })
  );
  const ledRingMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#a5f3fc',
      emissive: '#06b6d4',
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.0,
    })
  );
  const clearGlass = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#d8f3ff',
      transparent: true,
      opacity: 0.28,
      roughness: 0.08,
      metalness: 0.05,
      depthWrite: false,
    })
  );
  const lensGlass = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#e0f2fe',
      transparent: true,
      opacity: 0.34,
      roughness: 0.06,
      metalness: 0.08,
      depthWrite: false,
    })
  );
  const agarMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#f0df9e',
      transparent: true,
      opacity: 0.62,
      roughness: 0.22,
      metalness: 0.0,
      depthWrite: false,
    })
  );

  // Subtle tilt angle for the reading deck
  const deckTilt = 0.21; // ~12 degrees toward front (+Z)

  // ── 1) Angled Base & Darkfield Illumination Housing ──────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'cc_base_darkfield';

  // Rubber feet grounded at y = 0
  const footGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.04, 0.022, 16));
  const footOffsets: [number, number][] = [
    [-0.31, -0.24],
    [0.31, -0.24],
    [-0.31, 0.25],
    [0.31, 0.25],
  ];
  for (const [fx, fz] of footOffsets) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  // Lower flat chassis plinth
  const plinth = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 0.075, 0.62)), navyShell);
  plinth.position.set(0, 0.059, 0.0);
  baseGroup.add(plinth);

  // Wedge/angled upper body
  const wedgeShape = new THREE.Shape();
  wedgeShape.moveTo(-0.31, 0);
  wedgeShape.lineTo(0.31, 0);
  wedgeShape.lineTo(0.31, 0.095);
  wedgeShape.lineTo(-0.31, 0.235);
  wedgeShape.closePath();
  const wedgeGeo = trackGeo(
    new THREE.ExtrudeGeometry(wedgeShape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.012,
      bevelThickness: 0.012,
    })
  );
  wedgeGeo.translate(0, 0, -0.36);
  // Rotate so x -> +Z (front is low), extrusion depth along X
  wedgeGeo.rotateY(-Math.PI / 2);
  const wedgeBody = new THREE.Mesh(wedgeGeo, bodyWhite);
  wedgeBody.position.set(0, 0.095, 0);
  baseGroup.add(wedgeBody);

  // Teal side trim strips
  const stripGeo = trackGeo(new THREE.BoxGeometry(0.014, 0.022, 0.56));
  const leftStrip = new THREE.Mesh(stripGeo, tealAccent);
  leftStrip.position.set(-0.372, 0.145, 0.0);
  leftStrip.rotation.x = deckTilt;
  baseGroup.add(leftStrip);
  const rightStrip = new THREE.Mesh(stripGeo, tealAccent);
  rightStrip.position.set(0.372, 0.145, 0.0);
  rightStrip.rotation.x = deckTilt;
  baseGroup.add(rightStrip);

  // Darkfield stage rim & glowing perimeter LED ring (seated on the sloped top)
  const stageAnchor = new THREE.Group();
  stageAnchor.position.set(-0.04, 0.258, -0.025);
  stageAnchor.rotation.x = deckTilt;

  const rimOuter = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.228, 0.242, 0.026, 36)),
    navyShell
  );
  rimOuter.position.y = 0.013;
  stageAnchor.add(rimOuter);

  const darkWell = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.205, 0.205, 0.022, 36)),
    rubberBlack
  );
  darkWell.position.y = 0.015;
  stageAnchor.add(darkWell);

  const ledRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.208, 0.0085, 12, 48)),
    ledRingMat
  );
  ledRing.rotation.x = Math.PI / 2;
  ledRing.position.y = 0.027;
  stageAnchor.add(ledRing);

  // Rear gooseneck socket turret
  const socketCollar = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.036, 0.046, 0.055, 20)),
    navyShell
  );
  socketCollar.position.set(-0.26, 0.315, -0.225);
  baseGroup.add(socketCollar);

  const socketNut = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.026, 0.026, 0.028, 6)),
    metalBrushed
  );
  socketNut.position.set(-0.26, 0.348, -0.225);
  baseGroup.add(socketNut);

  baseGroup.add(stageAnchor);
  registerInstrumentPart(root, baseGroup, partsMeta.cc_base_darkfield, handles);

  // ── 2) Illuminated Grid Plate (Wolffhuegel) ──────────────────────
  const gridGroup = new THREE.Group();
  gridGroup.name = 'cc_grid_plate';
  const gridMount = new THREE.Group();
  gridMount.position.set(-0.04, 0.258, -0.025);
  gridMount.rotation.x = deckTilt;

  const gridTex = trackTex(createWolffhuegelGridTexture());
  const gridTopMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: gridTex,
      emissive: '#0ea5e9',
      emissiveMap: gridTex,
      emissiveIntensity: 0.28,
      roughness: 0.16,
      metalness: 0.05,
    })
  );

  const gridDisc = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.20, 0.20, 0.012, 40)),
    [darkMetal, gridTopMat, darkMetal]
  );
  gridDisc.position.y = 0.031;
  gridMount.add(gridDisc);

  // Thin stainless retention bezel + 2 dish centering clips
  const bezel = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.202, 0.006, 10, 44)),
    metalBrushed
  );
  bezel.rotation.x = Math.PI / 2;
  bezel.position.y = 0.038;
  gridMount.add(bezel);

  for (const ang of [-Math.PI * 0.72, -Math.PI * 0.28]) {
    const clip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.032, 0.018, 0.014)), metalBrushed);
    clip.position.set(Math.cos(ang) * 0.194, 0.045, Math.sin(ang) * 0.194);
    clip.rotation.y = -ang + Math.PI / 2;
    gridMount.add(clip);
  }

  gridGroup.add(gridMount);
  registerInstrumentPart(root, gridGroup, partsMeta.cc_grid_plate, handles);

  // ── 3) Petri Dish with Bacterial Colonies ────────────────────────
  const petriGroup = new THREE.Group();
  petriGroup.name = 'cc_petri_colonies';
  const petriMount = new THREE.Group();
  petriMount.position.set(-0.04, 0.258, -0.025);
  petriMount.rotation.x = deckTilt;

  // Dish base wall (hollow visual with ring + thin bottom)
  const dishBottom = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.165, 0.165, 0.006, 36)),
    clearGlass
  );
  dishBottom.position.y = 0.042;
  petriMount.add(dishBottom);

  const dishWall = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.168, 0.166, 0.034, 36, 1, true)),
    clearGlass
  );
  dishWall.position.y = 0.059;
  petriMount.add(dishWall);

  // Agar medium disk
  const agarDisc = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.161, 0.161, 0.012, 36)),
    agarMat
  );
  agarDisc.position.y = 0.051;
  petriMount.add(agarDisc);

  // Clear upper rim edge
  const dishRim = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.168, 0.004, 10, 40)),
    clearGlass
  );
  dishRim.rotation.x = Math.PI / 2;
  dishRim.position.y = 0.076;
  petriMount.add(dishRim);

  // Distinct bacterial colonies (cream & pale amber CFU dots)
  const colonyCream = trackMat(
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.45, metalness: 0.0 })
  );
  const colonyAmber = trackMat(
    new THREE.MeshStandardMaterial({ color: '#fde68a', roughness: 0.45, metalness: 0.0 })
  );
  const colonyGeo = trackGeo(new THREE.CylinderGeometry(0.007, 0.0085, 0.005, 10));
  const colonyCoords: [number, number, number, boolean][] = [
    [-0.08, -0.05, 1.0, true],
    [-0.03, -0.09, 0.85, false],
    [0.04, -0.07, 1.2, true],
    [0.09, -0.02, 0.9, true],
    [-0.11, 0.02, 0.8, false],
    [-0.04, 0.01, 1.15, true],
    [0.02, -0.01, 0.95, false],
    [0.06, 0.05, 1.1, true],
    [-0.07, 0.08, 0.95, true],
    [0.0, 0.09, 0.8, false],
    [-0.01, 0.04, 0.75, true],
    [0.11, 0.03, 0.7, false],
    [-0.05, -0.03, 0.7, false],
    [0.06, -0.09, 0.8, true],
    [-0.10, -0.02, 1.05, true],
    [0.03, 0.03, 0.85, false],
  ];
  for (const [cx, cz, s, isCream] of colonyCoords) {
    const col = new THREE.Mesh(colonyGeo, isCream ? colonyCream : colonyAmber);
    col.position.set(cx, 0.0595, cz);
    col.scale.set(s, 1, s);
    petriMount.add(col);
  }

  petriGroup.add(petriMount);
  registerInstrumentPart(root, petriGroup, partsMeta.cc_petri_colonies, handles);

  // ── 4) Gooseneck Arm & Magnifying Glass Lens ─────────────────────
  const magGroup = new THREE.Group();
  magGroup.name = 'cc_magnifier_arm';

  const neckCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.26, 0.355, -0.225),
    new THREE.Vector3(-0.30, 0.56, -0.23),
    new THREE.Vector3(-0.22, 0.71, -0.14),
    new THREE.Vector3(-0.11, 0.695, -0.035),
  ]);
  const neckMesh = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(neckCurve, 28, 0.015, 12, false)),
    metalBrushed
  );
  magGroup.add(neckMesh);

  // Articulation clamp
  const clamp = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.055, 0.032, 0.036)),
    navyShell
  );
  clamp.position.set(-0.125, 0.692, -0.032);
  clamp.rotation.z = -0.16;
  magGroup.add(clamp);

  // Circular magnifying head hovering above the Petri dish
  const lensHead = new THREE.Group();
  lensHead.position.set(-0.025, 0.665, -0.005);
  lensHead.rotation.x = 0.24;

  const lensRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.145, 0.013, 14, 42)),
    navyShell
  );
  lensRing.rotation.x = Math.PI / 2;
  lensHead.add(lensRing);

  const lensTrim = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.156, 0.004, 10, 42)),
    tealAccent
  );
  lensTrim.rotation.x = Math.PI / 2;
  lensHead.add(lensTrim);

  // Simple transparent curved lens (no transmission)
  const lensDisc = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.138, 0.138, 0.012, 36)),
    lensGlass
  );
  lensHead.add(lensDisc);

  magGroup.add(lensHead);
  registerInstrumentPart(root, magGroup, partsMeta.cc_magnifier_arm, handles);

  // ── 5) Marking Counting Pen & Digital Counter Display (CFU) ──────
  const penDisplayGroup = new THREE.Group();
  penDisplayGroup.name = 'cc_pen_display';

  // Front angled display housing on +Z face
  const lcdBezel = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.32, 0.095, 0.042)),
    navyShell
  );
  lcdBezel.position.set(-0.08, 0.125, 0.312);
  lcdBezel.rotation.x = -0.34;
  penDisplayGroup.add(lcdBezel);

  const lcdTex = trackTex(createColonyLcdTexture());
  const lcdMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: lcdTex,
      emissive: '#0891b2',
      emissiveMap: lcdTex,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.05,
    })
  );
  const lcdScreen = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.28, 0.072)), lcdMat);
  lcdScreen.position.set(-0.08, 0.126, 0.335);
  lcdScreen.rotation.x = -0.34;
  penDisplayGroup.add(lcdScreen);

  // Reset / Tone tactile buttons beside display
  const btnGeo = trackGeo(new THREE.CylinderGeometry(0.017, 0.019, 0.016, 16));
  const btnColors = ['#0d9488', '#38bdf8', '#f59e0b'];
  btnColors.forEach((hex, idx) => {
    const bMat = trackMat(
      new THREE.MeshStandardMaterial({ color: hex, roughness: 0.35, metalness: 0.15 })
    );
    const btn = new THREE.Mesh(btnGeo, bMat);
    btn.position.set(0.12 + idx * 0.048, 0.122, 0.322);
    btn.rotation.x = Math.PI / 2 - 0.34;
    penDisplayGroup.add(btn);
  });

  // Side pen dock holder on +X edge
  const dock = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.026, 0.032, 0.095, 16)),
    navyShell
  );
  dock.position.set(0.31, 0.22, 0.13);
  dock.rotation.x = 0.22;
  dock.rotation.z = -0.08;
  penDisplayGroup.add(dock);

  // Marking / counting pen resting inside dock
  const penBody = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.013, 0.012, 0.23, 14)),
    tealAccent
  );
  penBody.position.set(0.32, 0.305, 0.148);
  penBody.rotation.x = 0.22;
  penBody.rotation.z = -0.08;
  penDisplayGroup.add(penBody);

  const penGrip = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.015, 0.014, 0.065, 14)),
    rubberBlack
  );
  penGrip.position.set(0.315, 0.255, 0.138);
  penGrip.rotation.x = 0.22;
  penGrip.rotation.z = -0.08;
  penDisplayGroup.add(penGrip);

  const penCap = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.008, 0.013, 0.032, 14)),
    metalBrushed
  );
  penCap.position.set(0.329, 0.422, 0.172);
  penCap.rotation.x = 0.22;
  penCap.rotation.z = -0.08;
  penDisplayGroup.add(penCap);

  // Coiled/curved pen signal cable entering side chassis
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.305, 0.178, 0.12),
    new THREE.Vector3(0.355, 0.14, 0.04),
    new THREE.Vector3(0.34, 0.14, -0.08),
  ]);
  const penCable = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(cableCurve, 18, 0.0055, 8, false)),
    rubberBlack
  );
  penDisplayGroup.add(penCable);
  registerInstrumentPart(root, penDisplayGroup, partsMeta.cc_pen_display, handles);

  // Ensure strict grounding at minY = 0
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
