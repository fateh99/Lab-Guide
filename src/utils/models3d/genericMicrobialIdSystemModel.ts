import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  mid_unified_base: {
    id: 'mid_unified_base',
    nameAr: 'قاعدة المنظومة المشتركة وهيكل وحدة التعريف',
    nameEn: 'Unified Base & Main ID Analyzer Cabinet',
    roleAr:
      'قاعدة ثنائية موحّدة تجمع محلّل التعريف الميكروبي الآلي (VITEK-style) على اليسار مع محطة قياس عكورة مكفرلاند على اليمين.',
    roleEn:
      'Unified dual-station base pairing the automated ID/AST card analyzer cabinet (left) with the compact McFarland densitometer bay (right).',
    specsAr: 'قاعدة مزدوجة • إطار أبيض/كحلي • لمسة فيروزية',
    specsEn: 'Unified Dual Base • White/Navy Cabinet • Compact',
    accentHex: '#1E293B',
    explodeOffset: [0, 0, 0],
  },
  mid_door_carousel: {
    id: 'mid_door_carousel',
    nameAr: 'الباب الشفاف الأمامي ودوّار البطاقات الداخلي',
    nameEn: 'Translucent Loading Door & Internal Card Carousel',
    roleAr:
      'نافذة تحميل أمامية شبه شفافة تكشف الدوّار الداخلي الحامل لبطاقات التعريف وحساسية المضادات الحيوية أثناء الفحص والتحضين.',
    roleEn:
      'Translucent loading access door revealing the rotating internal stainless carousel holding stacked reagent ID/AST test cards.',
    specsAr: 'نافذة شبه شفافة • دوّار بطاقات داخلي',
    specsEn: 'Translucent Loading Door • Rotating Card Carousel',
    accentHex: '#38BDF8',
    explodeOffset: [0, 0.02, 0.22],
  },
  mid_card_cassette: {
    id: 'mid_card_cassette',
    nameAr: 'كاسيت بطاقات التعريف البكتيري وبطاقات الميكروآبار',
    nameEn: 'ID/AST Card Cassette & Reagent Cards',
    roleAr:
      'حامل بطاقات محمول (Cassette) يضم بطاقات اختبار ميكروآبار تحتوي ركائز كيموحيوية جافة لتحديد الهوية البكتيرية واختبار الحساسية (AST).',
    roleEn:
      'Removable transfer cassette organizing flat multi-well reagent cards loaded with biochemical substrates for automated ID and AST profiling.',
    specsAr: 'كاسيت 4 بطاقات • مصفوفة ميكروآبار دقيقة',
    specsEn: 'Removable Cassette • Multi-Well ID/AST Cards',
    accentHex: '#0D9488',
    explodeOffset: [-0.14, 0.16, 0.04],
  },
  mid_incubator_optics: {
    id: 'mid_incubator_optics',
    nameAr: 'حجرة التحضين 35.5 °C ورأس القراءة البصرية متعدد الأطوال',
    nameEn: '35.5 °C Incubator & Optical Read Head',
    roleAr:
      'حجرة تحضين منظمة عند 35.5 °C مدمجة مع رأس قراءة بصري يتابع تغيّر اللون والعكورة داخل كل ميكروبئر بشكل دوري آلي.',
    roleEn:
      'Thermally regulated 35.5 °C incubation core paired with a multi-wavelength optical transmittance head tracking colorimetric/turbidimetric reactions.',
    specsAr: 'حرارة 35.5 °C • قراءة بصرية متعددة الأطوال',
    specsEn: '35.5 °C Incubator • Multi-Wavelength Read Head',
    accentHex: '#0284C7',
    explodeOffset: [0, 0.20, -0.02],
  },
  mid_mcfarland_unit: {
    id: 'mid_mcfarland_unit',
    nameAr: 'وحدة مقياس عكورة مكفرلاند وأنبوب المعلّق البكتيري',
    nameEn: 'McFarland Densitometer & Suspension Tube — 0.50 McF',
    roleAr:
      'مقياس عكورة مدمج يحمل أنبوب معلّق بكتيري زجاجي مع شاشة صغيرة تعرض 0.50 McF لضبط كثافة اللقاح القياسية قبل تعبئة البطاقات، مع رف أنابيب مرافق.',
    roleEn:
      'Integrated McFarland densitometer measuring bacterial inoculum turbidity (0.50 McF) with an illuminated sample well and adjacent 3-tube rack.',
    specsAr: 'قراءة 0.50 McF • أنبوب معلّق + رف أنابيب',
    specsEn: '0.50 McF Readout • Suspension Tube & Mini Rack',
    accentHex: '#06B6D4',
    explodeOffset: [0.12, 0.02, 0.18],
  },
  mid_status_screen: {
    id: 'mid_status_screen',
    nameAr: 'لوحة الحالة والشاشة الرقمية',
    nameEn: 'Status Panel & Touchscreen',
    roleAr:
      'شاشة لمس رقمية علوية تعرض حالة التحضين (35.5 °C) والتعرّف المقترح (99% E. coli) وتقدم قراءة البطاقات.',
    roleEn:
      'Upper touchscreen status panel showing active incubation temperature (35.5 °C), species match probability, and batch card completion.',
    specsAr: '35.5 °C • نتيجة التعريف • حالة الدوّار',
    specsEn: '35.5 °C Status • ID Match Result • Batch Ready',
    accentHex: '#22C55E',
    explodeOffset: [0.06, 0.16, 0.04],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.65, 1.0, 3.25],
  fovDeg: 36,
  targetHeightFill: 0.65,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.87,
};

function createIdCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 192, 128);
    ctx.fillStyle = '#0d9488';
    ctx.fillRect(0, 0, 192, 22);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 8; c++) {
        ctx.fillStyle = (r + c) % 3 === 0 ? '#bae6fd' : '#e2e8f0';
        ctx.fillRect(14 + c * 21, 32 + r * 17, 14, 11);
        ctx.strokeRect(14 + c * 21, 32 + r * 17, 14, 11);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMcFarlandTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 244, 116);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('McFARLAND', 20, 38);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 48px ui-monospace, monospace';
    ctx.fillText('0.50 McF', 18, 96);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createStatusScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071522';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 496, 176);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('AUTOMATED ID / AST  •  35.5 °C', 24, 42);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 38px ui-monospace, monospace';
    ctx.fillText('ID: 99% E. coli', 24, 102);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText('● AST COMPLETE  •  CARDS: 12/12', 24, 152);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_microbial_id_system_procedural';
  const handles: Instrument3DPartHandle[] = [];

  // Shared materials
  const bodyWhite = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    roughness: 0.4,
    metalness: 0.08,
  });
  const bodySilver = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.34,
    metalness: 0.5,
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
    color: '#c2ccd6',
    roughness: 0.24,
    metalness: 0.85,
  });
  const rubberBlack = new THREE.MeshStandardMaterial({
    color: '#151e29',
    roughness: 0.85,
    metalness: 0.05,
  });
  const doorTintMat = new THREE.MeshStandardMaterial({
    color: '#7dd3fc',
    transparent: true,
    opacity: 0.32,
    roughness: 0.1,
    metalness: 0.1,
    depthWrite: false,
  });
  const tubeGlassMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    metalness: 0.05,
    depthWrite: false,
  });
  const suspensionMat = new THREE.MeshStandardMaterial({
    color: '#f1f5f9',
    transparent: true,
    opacity: 0.72,
    roughness: 0.45,
    metalness: 0.0,
    depthWrite: false,
  });

  // ── 1) Unified Base & Main ID Analyzer Cabinet (fixed) ───────────
  const baseGroup = new THREE.Group();
  baseGroup.name = 'mid_unified_base';

  // Feet grounded at y = 0
  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.022, 14);
  for (const [fx, fz] of [
    [-0.44, -0.22],
    [0.44, -0.22],
    [-0.44, 0.22],
    [0.44, 0.22],
    [0, -0.22],
    [0, 0.22],
  ]) {
    const foot = new THREE.Mesh(footGeo, rubberBlack);
    foot.position.set(fx, 0.011, fz);
    baseGroup.add(foot);
  }

  // Unified dual-station plinth (total width = 1.02)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.068, 0.54), navyShell);
  plinth.position.set(0, 0.056, 0);
  baseGroup.add(plinth);

  const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(1.026, 0.014, 0.546), tealAccent);
  plinthTrim.position.set(0, 0.092, 0);
  baseGroup.add(plinthTrim);

  // Left: Main VITEK-style ID analyzer cabinet (hollow front bay for carousel + door)
  const cabRear = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.54, 0.24), bodyWhite);
  cabRear.position.set(-0.20, 0.37, -0.13);
  baseGroup.add(cabRear);

  const cabLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.54, 0.24), bodyWhite);
  cabLeft.position.set(-0.45, 0.37, 0.11);
  const cabRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.54, 0.24), bodyWhite);
  cabRight.position.set(0.05, 0.37, 0.11);
  const cabTop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.48), bodyWhite);
  cabTop.position.set(-0.20, 0.62, -0.01);
  baseGroup.add(cabLeft, cabRight, cabTop);

  // Recessed bay floor
  const bayFloor = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.022, 0.24), navyShell);
  bayFloor.position.set(-0.20, 0.112, 0.09);
  baseGroup.add(bayFloor);

  // Teal vertical accent on left front edge
  const vStripe = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.56, 0.022), tealAccent);
  vStripe.position.set(-0.478, 0.38, 0.22);
  baseGroup.add(vStripe);

  registerInstrumentPart(root, baseGroup, partsMeta.mid_unified_base, handles);

  // ── 2) Translucent Loading Door & Internal Card Carousel (+Z) ────
  const doorCarGroup = new THREE.Group();
  doorCarGroup.name = 'mid_door_carousel';

  // Internal stainless rotating card carousel drum
  const carousel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.32, 24), steelMat);
  carousel.position.set(-0.20, 0.30, 0.075);
  doorCarGroup.add(carousel);

  const carouselRing = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.01, 8, 24), tealAccent);
  carouselRing.rotation.x = Math.PI / 2;
  carouselRing.position.set(-0.20, 0.45, 0.075);
  doorCarGroup.add(carouselRing);

  // Semi-transparent blue-tinted loading window door with slim navy frame
  const doorPane = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.40, 0.016), doorTintMat);
  doorPane.position.set(-0.20, 0.34, 0.232);
  doorCarGroup.add(doorPane);

  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.028, 0.026), navyShell);
  frameTop.position.set(-0.20, 0.54, 0.232);
  const frameBot = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.028, 0.026), navyShell);
  frameBot.position.set(-0.20, 0.135, 0.232);
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.12, 0.026), tealAccent);
  handleBar.position.set(-0.015, 0.34, 0.252);
  doorCarGroup.add(frameTop, frameBot, handleBar);

  registerInstrumentPart(root, doorCarGroup, partsMeta.mid_door_carousel, handles);

  // ── 3) ID/AST Card Cassette & Reagent Cards (-X, +Y) ─────────────
  const cassGroup = new THREE.Group();
  cassGroup.name = 'mid_card_cassette';

  const trayBase = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.026, 0.19), navyShell);
  trayBase.position.set(-0.31, 0.165, 0.09);
  cassGroup.add(trayBase);

  const cardTex = createIdCardTexture();
  const cardSideMat = new THREE.MeshBasicMaterial({ map: cardTex });
  for (let i = 0; i < 4; i++) {
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, 0.16, 0.13),
      [cardSideMat, cardSideMat, bodyWhite, bodyWhite, bodyWhite, bodyWhite]
    );
    card.position.set(-0.355 + i * 0.03, 0.26, 0.09);
    cassGroup.add(card);
  }

  registerInstrumentPart(root, cassGroup, partsMeta.mid_card_cassette, handles);

  // ── 4) 35.5 °C Incubator & Optical Read Head (+Y) ────────────────
  const incGroup = new THREE.Group();
  incGroup.name = 'mid_incubator_optics';

  const incBlock = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.14), bodySilver);
  incBlock.position.set(-0.20, 0.50, -0.06);
  incGroup.add(incBlock);

  const optArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.08), tealAccent);
  optArm.position.set(-0.08, 0.44, 0.02);
  incGroup.add(optArm);

  const optLens = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.035, 16), navyShell);
  optLens.rotation.z = Math.PI / 2;
  optLens.position.set(-0.145, 0.44, 0.02);
  incGroup.add(optLens);

  registerInstrumentPart(root, incGroup, partsMeta.mid_incubator_optics, handles);

  // ── 5) McFarland Densitometer & Suspension Tube (+X, +Z) ─────────
  const mcfGroup = new THREE.Group();
  mcfGroup.name = 'mid_mcfarland_unit';

  const mcfBody = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.18, 0.34), bodyWhite);
  mcfBody.position.set(0.30, 0.19, 0.02);
  mcfGroup.add(mcfBody);

  const mcfTop = new THREE.Mesh(new THREE.BoxGeometry(0.295, 0.022, 0.345), navyShell);
  mcfTop.position.set(0.30, 0.282, 0.02);
  mcfGroup.add(mcfTop);

  // Optical reading well + glass suspension tube
  const wellCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.036, 18), tealAccent);
  wellCollar.position.set(0.24, 0.305, -0.04);
  mcfGroup.add(wellCollar);

  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.22, 16), tubeGlassMat);
  tube.position.set(0.24, 0.415, -0.04);
  mcfGroup.add(tube);

  const susp = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.135, 16), suspensionMat);
  susp.position.set(0.24, 0.375, -0.04);
  mcfGroup.add(susp);

  const tubeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.029, 0.029, 0.032, 16), navyShell);
  tubeCap.position.set(0.24, 0.535, -0.04);
  mcfGroup.add(tubeCap);

  // Small McFarland readout LCD (0.50 McF)
  const mcfScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.20, 0.095),
    new THREE.MeshBasicMaterial({ map: createMcFarlandTexture() })
  );
  mcfScreen.position.set(0.30, 0.19, 0.194);
  mcfGroup.add(mcfScreen);

  // Mini 3-tube rack beside densitometer well
  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.024, 0.20), steelMat);
  rackBase.position.set(0.38, 0.302, -0.02);
  mcfGroup.add(rackBase);
  for (let t = 0; t < 3; t++) {
    const tz = -0.08 + t * 0.06;
    const miniTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 0.13, 12),
      tubeGlassMat
    );
    miniTube.position.set(0.38, 0.375, tz);
    const miniCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.02, 12),
      tealAccent
    );
    miniCap.position.set(0.38, 0.448, tz);
    mcfGroup.add(miniTube, miniCap);
  }

  registerInstrumentPart(root, mcfGroup, partsMeta.mid_mcfarland_unit, handles);

  // ── 6) Status Panel & Touchscreen (+X, +Y) ───────────────────────
  const uiGroup = new THREE.Group();
  uiGroup.name = 'mid_status_screen';

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.145, 0.036), navyShell);
  bezel.position.set(-0.20, 0.635, 0.232);
  bezel.rotation.x = -0.18;
  uiGroup.add(bezel);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.385, 0.118),
    new THREE.MeshBasicMaterial({ map: createStatusScreenTexture() })
  );
  lcd.position.set(-0.20, 0.636, 0.252);
  lcd.rotation.x = -0.18;
  uiGroup.add(lcd);

  registerInstrumentPart(root, uiGroup, partsMeta.mid_status_screen, handles);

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
