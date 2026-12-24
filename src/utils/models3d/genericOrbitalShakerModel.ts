import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  os_housing_feet: {
    id: 'os_housing_feet',
    nameAr: 'الهيكل المعدني وأرجل التثبيت الماصة للاهتزاز',
    nameEn: 'Main Housing & Anti-Slip Feet',
    roleAr:
      'هيكل مكتبي منخفض ومتين من الفولاذ المطلي يرتكز على 4 أرجل مطاطية ماصة للاهتزاز لضمان ثبات الجهاز أثناء التشغيل المستمر بسرعة عالية.',
    roleEn:
      'Low-profile powder-coated steel chassis resting on four anti-slip rubber suction feet maintaining stability during continuous orbital shaking.',
    specsAr: 'هيكل أبيض/كحلي • أرجل ممتصة للاهتزاز • لمسة فيروزية',
    specsEn: 'White/Navy Chassis • Anti-Slip Feet • Low Profile',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  os_eccentric_drive: {
    id: 'os_eccentric_drive',
    nameAr: 'آلية الدفع اللامركزي والمحرك العديم الفحمات',
    nameEn: 'Orbital Eccentric Drive & Brushless Motor',
    roleAr:
      'محرك عديم الفحمات (Brushless) متصل بآلية كامة لامركزية وثقل موازنة ومحاور ارتكاز رباعية لتوليد حركة مدارية سلسة ومستمرة دون تآكل.',
    roleEn:
      'Maintenance-free brushless DC motor linked to a counterbalanced eccentric cam drive and four guide bushings producing smooth orbital motion.',
    specsAr: 'محرك Brushless • مدار متوازن • تشغيل 24/7',
    specsEn: 'Brushless Motor • Eccentric Cam • Continuous Duty',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.14, 0],
  },
  os_aluminum_platform: {
    id: 'os_aluminum_platform',
    nameAr: 'المنصة الأفقية المثقّبة من الألمنيوم',
    nameEn: 'Universal Clamping Platform',
    roleAr:
      'منصة ألمنيوم مستوية ومثقّبة بنمط قياسي يتيح تثبيت مشابك دوارق إرلنماير بمقاسات متعددة (100 إلى 1000 ملم) أو حوامل أنابيب.',
    roleEn:
      'Flat anodized aluminum universal platform with standardized mounting holes accepting interchangeable spring clamps for multiple flask volumes.',
    specsAr: 'ألمنيوم مثقّب • تثبيت عالمي • إطار حماية',
    specsEn: 'Perforated Aluminum • Universal Mounting Grid',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.20, 0.08],
  },
  os_clamps_flasks: {
    id: 'os_clamps_flasks',
    nameAr: 'المشابك النابضية الأربعة ودوارق إرلنماير والأوساط',
    nameEn: '4 Spring Flask Clamps & Erlenmeyer Flasks',
    roleAr:
      'أربعة مشابك نابضية من الفولاذ المقاوم للصدأ تحتضن 4 دوارق إرلنماير زجاجية تحوي أوساطاً غذائية ذهبية/عنبريّة بمستويات متباينة للتحضير والمجانسة والتهوية.',
    roleEn:
      'Four stainless spring clamps securing glass Erlenmeyer flasks filled with amber nutrient broth at varied volumes for aeration and dissolution.',
    specsAr: '4 مشابك نابضية • 4 دوارق إرلنماير • أوساط سائلة',
    specsEn: '4 Spring Clamps • 4 Erlenmeyer Flasks • Amber Broth',
    accentHex: '#D97706',
    explodeOffset: [0, 0.34, 0.0],
  },
  os_digital_panel: {
    id: 'os_digital_panel',
    nameAr: 'لوحة التحكم الرقمية بالسرعة والمؤقت (RPM / Timer)',
    nameEn: 'Front Digital Panel — RPM / Timer',
    roleAr:
      'واجهة أمامية مائلة تضم شاشة رقمية واضحة تعرض سرعة الدوران (150 RPM) والمؤقت الزمني (24:00) مع أزرار ضبط البدء والإيقاف.',
    roleEn:
      'Angled front control panel housing a digital LCD displaying orbital speed (150 RPM), countdown timer (24:00), and tactile control keys.',
    specsAr: '150 RPM • مؤقت 24:00 • تحكم رقمي دقيق',
    specsEn: '150 RPM • 24:00 Timer • Tactile Controls',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.02, 0.22],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.30, 2.75],
  fovDeg: 36,
  targetHeightFill: 0.63,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createShakerPanelTexture(): THREE.CanvasTexture {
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
    ctx.fillText('ORBITAL SHAKER • 20 mm ORBIT', 22, 38);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 54px ui-monospace, monospace';
    ctx.fillText('150 RPM', 22, 108);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('24:00', 322, 106);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createPlatformGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c4cdd6';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#475569';
    for (let y = 16; y < 256; y += 24) {
      for (let x = 16; x < 256; x += 24) {
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_orbital_shaker_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.42,
    metalness: 0.08,
  });
  const navyShell = new THREE.MeshStandardMaterial({
    color: '#1b2b42',
    roughness: 0.46,
    metalness: 0.24,
  });
  const tealAccent = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    roughness: 0.34,
    metalness: 0.22,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#bcc6d1',
    roughness: 0.25,
    metalness: 0.85,
  });
  const darkMetal = new THREE.MeshStandardMaterial({
    color: '#2c3a4f',
    roughness: 0.48,
    metalness: 0.6,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#141c27',
    roughness: 0.85,
    metalness: 0.04,
  });
  const glassFlaskMat = new THREE.MeshStandardMaterial({
    color: '#dff4ff',
    transparent: true,
    opacity: 0.30,
    roughness: 0.08,
    metalness: 0.06,
    depthWrite: false,
  });
  const amberBrothMat = new THREE.MeshStandardMaterial({
    color: '#e59a24',
    transparent: true,
    opacity: 0.68,
    roughness: 0.18,
    metalness: 0.0,
    depthWrite: false,
  });
  const goldBrothMat = new THREE.MeshStandardMaterial({
    color: '#f2c14e',
    transparent: true,
    opacity: 0.64,
    roughness: 0.18,
    metalness: 0.0,
    depthWrite: false,
  });

  // ── 1) Main Housing & Anti-Slip Feet (fixed) ─────────────────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'os_housing_feet';

  // Anti-slip feet grounded at y = 0
  const footGeo = new THREE.CylinderGeometry(0.036, 0.044, 0.032, 16);
  for (const [fx, fz] of [
    [-0.31, -0.24],
    [0.31, -0.24],
    [-0.31, 0.24],
    [0.31, 0.24],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.016, fz);
    baseGroup.add(foot);
  }

  // Lower navy plinth
  const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.068, 0.62), navyShell);
  lowerBody.position.set(0, 0.066, 0);
  baseGroup.add(lowerBody);

  // Upper matte white chassis block
  const upperBody = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.095, 0.56), bodyWhite);
  upperBody.position.set(0, 0.145, -0.02);
  baseGroup.add(upperBody);

  // Teal side trim strips
  const sideStripGeo = new THREE.BoxGeometry(0.014, 0.022, 0.52);
  const sL = new THREE.Mesh(sideStripGeo, tealAccent);
  sL.position.set(-0.372, 0.138, -0.02);
  const sR = new THREE.Mesh(sideStripGeo, tealAccent);
  sR.position.set(0.372, 0.138, -0.02);
  baseGroup.add(sL, sR);

  // Recessed dark top well collar
  const wellRim = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.02, 0.44), darkMetal);
  wellRim.position.set(0, 0.195, -0.02);
  baseGroup.add(wellRim);

  registerInstrumentPart(root, baseGroup, partsMeta.os_housing_feet, handles);

  // ── 2) Orbital Eccentric Drive & Brushless Motor (+Y) ────────────
  const driveGroup = new THREE.Group();
  driveGroup.name = 'os_eccentric_drive';

  const motorHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.094, 0.072, 22), navyShell);
  motorHousing.position.set(0, 0.215, -0.02);
  driveGroup.add(motorHousing);

  const eccDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.018, 22), steelMat);
  eccDisc.position.set(0.024, 0.256, -0.012);
  driveGroup.add(eccDisc);

  const counterweight = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.022, 0.055), tealAccent);
  counterweight.position.set(-0.048, 0.258, -0.042);
  driveGroup.add(counterweight);

  // 4 corner orbital guide bushings
  const postGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.068, 14);
  for (const [px, pz] of [
    [-0.22, -0.18],
    [0.22, -0.18],
    [-0.22, 0.14],
    [0.22, 0.14],
  ]) {
    const post = new THREE.Mesh(postGeo, steelMat);
    post.position.set(px, 0.228, pz);
    driveGroup.add(post);
  }

  registerInstrumentPart(root, driveGroup, partsMeta.os_eccentric_drive, handles);

  // ── 3) Universal Clamping Platform (+Y, +Z) ──────────────────────
  const platGroup = new THREE.Group();
  platGroup.name = 'os_aluminum_platform';

  const platTex = createPlatformGridTexture();
  const platTopMat = new THREE.MeshStandardMaterial({
    map: platTex,
    roughness: 0.34,
    metalness: 0.65,
  });

  const tray = new THREE.Mesh(
    new THREE.BoxGeometry(0.70, 0.024, 0.54),
    [darkMetal, darkMetal, platTopMat, darkMetal, darkMetal, darkMetal]
  );
  tray.position.set(0, 0.278, -0.02);
  platGroup.add(tray);

  // Low perimeter lip around tray
  const lipFB = new THREE.BoxGeometry(0.71, 0.018, 0.014);
  const lipLR = new THREE.BoxGeometry(0.014, 0.018, 0.54);
  const lF = new THREE.Mesh(lipFB, navyShell);
  lF.position.set(0, 0.296, 0.246);
  const lB = new THREE.Mesh(lipFB, navyShell);
  lB.position.set(0, 0.296, -0.286);
  const lL = new THREE.Mesh(lipLR, navyShell);
  lL.position.set(-0.348, 0.296, -0.02);
  const lR = new THREE.Mesh(lipLR, navyShell);
  lR.position.set(0.348, 0.296, -0.02);
  platGroup.add(lF, lB, lL, lR);

  registerInstrumentPart(root, platGroup, partsMeta.os_aluminum_platform, handles);

  // ── 4) 4 Spring Flask Clamps & Erlenmeyer Flasks (+Y) ────────────
  const flasksGroup = new THREE.Group();
  flasksGroup.name = 'os_clamps_flasks';

  // Crisp Erlenmeyer flask profile via LatheGeometry
  const flaskPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.095, 0.0),
    new THREE.Vector2(0.102, 0.018),
    new THREE.Vector2(0.036, 0.215),
    new THREE.Vector2(0.034, 0.295),
    new THREE.Vector2(0.041, 0.305),
    new THREE.Vector2(0.032, 0.305),
  ];
  const flaskGeo = new THREE.LatheGeometry(flaskPoints, 24);
  const basePlateGeo = new THREE.CylinderGeometry(0.108, 0.112, 0.012, 20);
  const coilGeo = new THREE.TorusGeometry(0.098, 0.0055, 8, 22);
  const fingerGeo = new THREE.BoxGeometry(0.012, 0.092, 0.008);
  const capGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.032, 16);

  const flaskSpecs: [number, number, number, boolean][] = [
    [-0.175, -0.145, 0.105, true],
    [0.175, -0.145, 0.075, false],
    [-0.175, 0.105, 0.088, false],
    [0.175, 0.105, 0.118, true],
  ];

  flaskSpecs.forEach(([fx, fz, liquidH, useAmber]) => {
    const unit = new THREE.Group();
    unit.position.set(fx, 0.292, fz);

    // Clamp base disc
    const baseDisc = new THREE.Mesh(basePlateGeo, steelMat);
    baseDisc.position.y = 0.006;
    unit.add(baseDisc);

    // 4 upright spring fingers + retaining coil ring
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const finger = new THREE.Mesh(fingerGeo, steelMat);
      finger.position.set(Math.cos(a) * 0.096, 0.052, Math.sin(a) * 0.096);
      finger.rotation.y = -a + Math.PI / 2;
      finger.rotation.x = 0.20;
      unit.add(finger);
    }
    const coil = new THREE.Mesh(coilGeo, steelMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.y = 0.055;
    unit.add(coil);

    // Conical amber/golden liquid fill sized to match Erlenmeyer taper
    const topR = Math.max(0.044, 0.096 - (liquidH / 0.215) * 0.06);
    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(topR, 0.093, liquidH, 20),
      useAmber ? amberBrothMat : goldBrothMat
    );
    liquid.position.y = 0.014 + liquidH / 2;
    unit.add(liquid);

    // Glass Erlenmeyer flask shell
    const flask = new THREE.Mesh(flaskGeo, glassFlaskMat);
    flask.position.y = 0.012;
    unit.add(flask);

    // Breathable screw cap (teal/navy alternating)
    const cap = new THREE.Mesh(capGeo, useAmber ? tealAccent : navyShell);
    cap.position.y = 0.312;
    unit.add(cap);

    flasksGroup.add(unit);
  });

  registerInstrumentPart(root, flasksGroup, partsMeta.os_clamps_flasks, handles);

  // ── 5) Front Digital Panel (RPM / Timer) (+Z) ────────────────────
  const panelGroup = new THREE.Group();
  panelGroup.name = 'os_digital_panel';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.096, 0.042), navyShell);
  bezel.position.set(-0.02, 0.118, 0.292);
  bezel.rotation.x = -0.45;
  panelGroup.add(bezel);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.072),
    new THREE.MeshBasicMaterial({ map: createShakerPanelTexture() })
  );
  lcd.position.set(-0.07, 0.121, 0.314);
  lcd.rotation.x = -0.45;
  panelGroup.add(lcd);

  // Tactile buttons on right edge of front panel
  const btnGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.016, 14);
  const startBtn = new THREE.Mesh(
    btnGeo,
    new THREE.MeshStandardMaterial({ color: '#10b981', roughness: 0.35 })
  );
  startBtn.rotation.x = Math.PI / 2 - 0.45;
  startBtn.position.set(0.135, 0.118, 0.31);
  panelGroup.add(startBtn);

  const stopBtn = new THREE.Mesh(
    btnGeo,
    new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.35 })
  );
  stopBtn.rotation.x = Math.PI / 2 - 0.45;
  stopBtn.position.set(0.18, 0.118, 0.31);
  panelGroup.add(stopBtn);

  registerInstrumentPart(root, panelGroup, partsMeta.os_digital_panel, handles);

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
