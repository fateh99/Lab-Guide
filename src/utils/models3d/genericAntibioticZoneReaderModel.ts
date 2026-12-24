import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  azr_base_column: {
    id: 'azr_base_column',
    nameAr: 'القاعدة الرئيسية وعمود الدعم ووحدة الإلكترونيات',
    nameEn: 'Main Base, Vertical Column & Electronics',
    roleAr:
      'قاعدة مكتبية صلبة وعمود رأسي متين يضم وحدة الإلكترونيات والتحكم البصري لضمان ثبات المسافة البؤرية أثناء قياس هالات التثبيط (USP <81> / EP 2.7.2).',
    roleEn:
      'Rigid desktop base, vertical support column, and electronics bay keeping fixed optical working distance during antibiotic bioassay readings.',
    specsAr: 'هيكل أبيض/كحلي • عمود ثابت • لمسة فيروزية',
    specsEn: 'White/Navy Stand • Fixed Optical Column • USP <81>',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  azr_backlight_stage: {
    id: 'azr_backlight_stage',
    nameAr: 'منصة الإضاءة الخلفية الحلقية',
    nameEn: 'Illuminated Backlight/Darkfield Stage',
    roleAr:
      'منصة قراءة دائرية مضاءة خلفياً بحقل ضوئي ناعم متجانس يُبرز حدود هالات تثبيط المضادات الحيوية بدقة دون انعكاسات مزعجة.',
    roleEn:
      'Circular backlit/darkfield illumination stage generating uniform glare-free lighting revealing crisp inhibition halo boundaries.',
    specsAr: 'إضاءة LED حلقية • تباين عالٍ • توزيع متجانس',
    specsEn: 'Soft Backlight LED • Uniform Field • High Contrast',
    accentHex: '#06B6D4',
    explodeOffset: [0, 0.0, 0.18],
  },
  azr_bioassay_plate: {
    id: 'azr_bioassay_plate',
    nameAr: 'طبق الاختبار الآغاري والأسطوانات الست وهالات التثبيط',
    nameEn: 'Bioassay Agar Plate, 6 Stainless Cylinders & Inhibition Halos',
    roleAr:
      'طبق بتري آغار شفاف يحوي 6 أسطوانات فولاذ مقاوم للصدأ (Penicylinders) تحيط بكل منها هالة تثبيط دائرية واضحة متباينة القطر حسب تركيز المضاد الحيوي.',
    roleEn:
      'Clear bioassay agar plate carrying six stainless steel penicylinders each ringed by a clear circular inhibition halo matching dosage potency.',
    specsAr: '6 أسطوانات قياسية • هالات تثبيط واضحة • آغار',
    specsEn: '6 Penicylinders • Clear Halo Rings • Agar Medium',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.16, 0.16],
  },
  azr_camera_hood: {
    id: 'azr_camera_hood',
    nameAr: 'وحدة غطاء الكاميرا الرأسية والعدسة الضوئية وحلقة LED',
    nameEn: 'Overhead Camera Hood, HD Lens & Ring Light',
    roleAr:
      'رأس تصوير عمودي يحمل كاميرا عالية الدقة وعدسة بصرية موجّهة للأسفل تحيط بها حلقة إضاءة LED لحجب الضوء المحيط وقياس الأقطار تلقائياً.',
    roleEn:
      'Overhead imaging hood housing the downward-facing HD camera lens and LED ring light shielding ambient glare during automated zone detection.',
    specsAr: 'عدسة HD • غطاء عازل للضوء • حلقة LED',
    specsEn: 'HD Optical Lens • Ambient Light Hood • Ring LED',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.22, 0.0],
  },
  azr_calib_target: {
    id: 'azr_calib_target',
    nameAr: 'لوحة المعايرة القياسية بالخطوط المرجعية',
    nameEn: 'Calibration Reference Target Plate',
    roleAr:
      'لوحة معايرة قياسية مسطّرة بدوائر وخطوط مرجعية بالمليمتر تُستخدم للتحقق من دقة التحويل البكسل/مليمتر قبل بدء قراءة الأطباق.',
    roleEn:
      'Precision millimeter reference target plate featuring concentric calibration rings used to verify pixel-to-mm accuracy before assays.',
    specsAr: 'دوائر معايرة mm • تحقق بصري يومي',
    specsEn: 'Millimeter Target Grid • Daily Optical Verification',
    accentHex: '#64748B',
    explodeOffset: [-0.18, 0.04, 0.18],
  },
  azr_display_screen: {
    id: 'azr_display_screen',
    nameAr: 'شاشة العرض الرقمية ومنحنى الجرعة والاستجابة',
    nameEn: 'Touchscreen Display — mm / % Potency',
    roleAr:
      'شاشة لمس رقمية تعرض أقطار الهالات الست (mm) ومنحنى الجرعة والاستجابة والنسبة المئوية للفعالية (% Potency) وفق دستور الأدوية.',
    roleEn:
      'Integrated touchscreen showing measured zone diameters (mm), log-dose response line, and calculated assay potency (% Potency).',
    specsAr: '24.8 / 21.3 mm • 101.4% Potency • منحنى الجرعة',
    specsEn: 'Zone Diameters (mm) • 101.4% Potency • Bioassay Curve',
    accentHex: '#0284C7',
    explodeOffset: [0.18, 0.04, 0.18],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.85, 1.15, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.84,
};

function createZoneDisplayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 300);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 284);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('ZONE READER • USP <81>', 24, 42);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('24.8 mm  |  21.3 mm', 24, 96);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.fillText('POTENCY: 101.4%', 24, 144);

    // Dose-response curve frame
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 168, 460, 102);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(46, 252);
    ctx.lineTo(255, 212);
    ctx.lineTo(464, 182);
    ctx.stroke();

    ctx.fillStyle = '#fde047';
    for (const [dx, dy] of [
      [85, 245],
      [185, 224],
      [315, 204],
      [420, 188],
    ]) {
      ctx.beginPath();
      ctx.arc(dx, dy, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createCalibrationTargetTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.strokeRect(6, 6, 244, 244);

    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 3;
    for (const r of [28, 56, 84, 110]) {
      ctx.beginPath();
      ctx.arc(128, 128, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(128, 14);
    ctx.lineTo(128, 242);
    ctx.moveTo(14, 128);
    ctx.lineTo(242, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_antibiotic_zone_reader_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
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
    color: '#c8d2dc',
    roughness: 0.22,
    metalness: 0.88,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const backlightGlow = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    emissive: '#7dd3fc',
    emissiveIntensity: 0.52,
    roughness: 0.2,
    metalness: 0.0,
  });
  const clearGlass = new THREE.MeshStandardMaterial({
    color: '#ddf4ff',
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    metalness: 0.06,
    depthWrite: false,
  });
  const agarMat = new THREE.MeshStandardMaterial({
    color: '#f2d98d',
    transparent: true,
    opacity: 0.58,
    roughness: 0.26,
    metalness: 0.0,
    depthWrite: false,
  });
  const haloMat = new THREE.MeshStandardMaterial({
    color: '#cffafe',
    transparent: true,
    opacity: 0.72,
    roughness: 0.2,
    metalness: 0.0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // ── 1) Main Base, Vertical Column & Electronics (fixed) ──────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'azr_base_column';

  // Feet grounded at y = 0
  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.022, 14);
  for (const [fx, fz] of [
    [-0.25, -0.22],
    [0.25, -0.22],
    [-0.25, 0.22],
    [0.25, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  // Lower navy plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.068, 0.56), navyShell);
  plinth.position.set(0, 0.056, 0);
  baseGroup.add(plinth);

  // White desktop reading base
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.046, 0.52), bodyWhite);
  deck.position.set(0, 0.112, 0);
  baseGroup.add(deck);

  // Teal side accent bars
  const sideBarGeo = new THREE.BoxGeometry(0.014, 0.018, 0.44);
  const sL = new THREE.Mesh(sideBarGeo, tealAccent);
  sL.position.set(-0.305, 0.112, 0);
  const sR = new THREE.Mesh(sideBarGeo, tealAccent);
  sR.position.set(0.305, 0.112, 0);
  baseGroup.add(sL, sR);

  // Rear vertical electronics column spine
  const column = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.64, 0.16), bodyWhite);
  column.position.set(0, 0.445, -0.19);
  baseGroup.add(column);

  const colSpine = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.62, 0.025), navyShell);
  colSpine.position.set(0, 0.445, -0.275);
  baseGroup.add(colSpine);

  const colStripe = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.58, 0.016), tealAccent);
  colStripe.position.set(0, 0.445, -0.105);
  baseGroup.add(colStripe);

  registerInstrumentPart(root, baseGroup, partsMeta.azr_base_column, handles);

  // ── 2) Illuminated Backlight/Darkfield Stage (+Z) ────────────────
  const stageGroup = new THREE.Group();
  stageGroup.name = 'azr_backlight_stage';

  const stageRing = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.218, 0.028, 32), navyShell);
  stageRing.position.set(0, 0.148, 0.055);
  stageGroup.add(stageRing);

  const glowDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.184, 0.184, 0.016, 32), backlightGlow);
  glowDisc.position.set(0, 0.158, 0.055);
  stageGroup.add(glowDisc);

  const alignTrim = new THREE.Mesh(new THREE.TorusGeometry(0.188, 0.0055, 8, 36), steelMat);
  alignTrim.rotation.x = Math.PI / 2;
  alignTrim.position.set(0, 0.166, 0.055);
  stageGroup.add(alignTrim);

  registerInstrumentPart(root, stageGroup, partsMeta.azr_backlight_stage, handles);

  // ── 3) Bioassay Agar Plate, 6 Cylinders & Halos (+Y, +Z) ─────────
  const plateGroup = new THREE.Group();
  plateGroup.name = 'azr_bioassay_plate';

  // Transparent Petri dish + golden agar slab
  const dishBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.164, 0.164, 0.008, 32), clearGlass);
  dishBottom.position.set(0, 0.172, 0.055);
  plateGroup.add(dishBottom);

  const dishWall = new THREE.Mesh(
    new THREE.CylinderGeometry(0.166, 0.164, 0.036, 32, 1, true),
    clearGlass
  );
  dishWall.position.set(0, 0.19, 0.055);
  plateGroup.add(dishWall);

  const agar = new THREE.Mesh(new THREE.CylinderGeometry(0.158, 0.158, 0.014, 30), agarMat);
  agar.position.set(0, 0.184, 0.055);
  plateGroup.add(agar);

  // 6 stainless penicylinders + flat annular inhibition halos of varied sizes
  const cylGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.026, 14);
  const haloRadii = [0.038, 0.030, 0.044, 0.034, 0.041, 0.029];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const cx = Math.cos(a) * 0.098;
    const cz = 0.055 + Math.sin(a) * 0.098;

    const halo = new THREE.Mesh(new THREE.RingGeometry(0.012, haloRadii[i], 20), haloMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(cx, 0.1925, cz);
    plateGroup.add(halo);

    const cyl = new THREE.Mesh(cylGeo, steelMat);
    cyl.position.set(cx, 0.203, cz);
    plateGroup.add(cyl);
  }

  registerInstrumentPart(root, plateGroup, partsMeta.azr_bioassay_plate, handles);

  // ── 4) Overhead Camera Hood, HD Lens & Ring Light (+Y) ───────────
  const camGroup = new THREE.Group();
  camGroup.name = 'azr_camera_hood';

  // Cantilever arm extending forward from column top
  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.072, 0.34), bodyWhite);
  boom.position.set(0, 0.725, -0.04);
  camGroup.add(boom);

  const boomCap = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.016, 0.35), tealAccent);
  boomCap.position.set(0, 0.764, -0.04);
  camGroup.add(boomCap);

  // Camera body housing & tapered optical hood
  const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.095, 0.155), navyShell);
  camBody.position.set(0, 0.655, 0.055);
  camGroup.add(camBody);

  const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.052, 0.068, 22), steelMat);
  lensBarrel.position.set(0, 0.585, 0.055);
  camGroup.add(lensBarrel);

  const ringLight = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.012, 10, 28), backlightGlow);
  ringLight.rotation.x = Math.PI / 2;
  ringLight.position.set(0, 0.548, 0.055);
  camGroup.add(ringLight);

  const hoodSkirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.115, 0.048, 24, 1, true),
    navyShell
  );
  hoodSkirt.position.set(0, 0.562, 0.055);
  camGroup.add(hoodSkirt);

  registerInstrumentPart(root, camGroup, partsMeta.azr_camera_hood, handles);

  // ── 5) Calibration Reference Target Plate (-X, +Z) ───────────────
  const targetGroup = new THREE.Group();
  targetGroup.name = 'azr_calib_target';

  const targetPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 0.012, 0.13),
    [
      navyShell,
      navyShell,
      new THREE.MeshBasicMaterial({ map: createCalibrationTargetTexture() }),
      navyShell,
      navyShell,
      navyShell,
    ]
  );
  targetPlate.position.set(-0.225, 0.144, -0.155);
  targetGroup.add(targetPlate);

  registerInstrumentPart(root, targetGroup, partsMeta.azr_calib_target, handles);

  // ── 6) Touchscreen Display (mm / % Potency) (+X, +Z) ─────────────
  const dispGroup = new THREE.Group();
  dispGroup.name = 'azr_display_screen';

  const dispArm = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.16, 12), steelMat);
  dispArm.position.set(0.24, 0.20, -0.08);
  dispGroup.add(dispArm);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.175, 0.028), navyShell);
  bezel.position.set(0.24, 0.305, -0.05);
  bezel.rotation.y = -0.35;
  bezel.rotation.x = -0.22;
  dispGroup.add(bezel);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.252, 0.148),
    new THREE.MeshBasicMaterial({ map: createZoneDisplayTexture() })
  );
  lcd.position.set(0.234, 0.308, -0.032);
  lcd.rotation.y = -0.35;
  lcd.rotation.x = -0.22;
  dispGroup.add(lcd);

  registerInstrumentPart(root, dispGroup, partsMeta.azr_display_screen, handles);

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
