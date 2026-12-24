import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 6 modular sub-assemblies of `generic_icp`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  icp_chassis_exhaust: {
    id: 'icp_chassis_exhaust',
    nameAr: 'الهيكل الرئيسي ووصلة العادم',
    nameEn: 'Main Chassis & Exhaust Interface',
    roleAr:
      'يوفر هيكلاً تحليلياً متيناً يعزل الحرارة العالية للبلازما عن الإلكترونيات مع مخرج تهوية ومدخنة عادم علوية لتصريف غاز الأرغون والأبخرة الساخنة بأمان.',
    roleEn:
      'Provides a robust thermal-shielded chassis isolating electronics from intense plasma heat, topped with an exhaust chimney venting hot argon and sample fumes safely.',
    specsAr: 'عزل حراري كامل • مدخنة عادم علوية • تهوية قسرية للأرغون',
    specsEn: 'Thermal Shielding • Top Exhaust Chimney • Forced Argon Venting',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  icp_torch_door: {
    id: 'icp_torch_door',
    nameAr: 'باب غرفة الشعلة مع نافذة الحماية',
    nameEn: 'Torch Box Door & Viewing Window',
    roleAr:
      'يحمي المشغل من الأشعة فوق البنفسجية المكثفة الناتجة عن البلازما عبر زجاج مرشح داكن، مع قفل أمان يقطع الشعلة تلقائياً عند فتح الباب.',
    roleEn:
      'Shields operators from intense UV plasma glare via a tinted safety viewing window, interlocked to shut down plasma automatically if opened.',
    specsAr: 'زجاج أمان مرشح UV • قفل أمان Interlock • معاينة حية للشعلة',
    specsEn: 'UV-Filtered Safety Glass • Interlock Switch • Live Torch View',
    accentHex: '#0D9488',
    explodeOffset: [0, 0, 0.72],
  },
  icp_sample_intro: {
    id: 'icp_sample_intro',
    nameAr: 'نظام إدخال العينة (مضخة تمعجية، مرذاذ، وحجرة رش)',
    nameEn: 'Peristaltic Pump, Nebulizer & Spray Chamber',
    roleAr:
      'تسحب المضخة التمعجية العينة السائلة وتوصلها إلى المرذاذ الذي يحوّلها لرذاذ دقيق داخل حجرة الرش لانتقاء القطرات الأصغر وإيصالها نحو البلازما.',
    roleEn:
      'Draws liquid samples via the peristaltic pump into a nebulizer that generates a fine aerosol; the spray chamber filters out large droplets before plasma entry.',
    specsAr: 'مضخة تمعجية متعددة القنوات • مرذاذ عالي الكفاءة • حجرة رش سيكلونية',
    specsEn: 'Multi-Channel Peristaltic Pump • Concentric Nebulizer • Cyclonic Chamber',
    accentHex: '#0284C7',
    explodeOffset: [-0.66, 0.02, 0.56],
  },
  icp_plasma_torch: {
    id: 'icp_plasma_torch',
    nameAr: 'شعلة الكوارتز وملف الترددات الراديوية',
    nameEn: 'Quartz Plasma Torch & RF Load Coil',
    roleAr:
      'قلب نظام ICP؛ يولد ملف RF النحاسي مجالاً مغناطيسياً عالي التردد يؤيّن غاز الأرغون داخل أنبوب الكوارتز مكوناً بلازما بدرجة حرارة 6,000–10,000 كلفن.',
    roleEn:
      'The core of ICP: a copper RF load coil inductively couples high-frequency energy into argon flowing through a concentric quartz torch, sustaining a 6,000–10,000 K plasma.',
    specsAr: 'شعلة كوارتز ثلاثية القنوات • ملف نحاسي RF • حرارة حتى 10,000 K',
    specsEn: 'Triple-Concentric Quartz Torch • Copper RF Coil • ~10,000 K Plasma',
    accentHex: '#8B5CF6',
    explodeOffset: [0, 0.34, 0.56],
  },
  icp_rf_generator: {
    id: 'icp_rf_generator',
    nameAr: 'وحدة مولد الترددات الراديوية (RF)',
    nameEn: 'RF Generator',
    roleAr:
      'تولّد قدرة تردد راديوي ثابتة (عادة 1150–1500 W عند 27.12 أو 40.68 MHz) لتثبيت طاقة شعلة البلازما وتحمل العينات ذات الملوحة العالية.',
    roleEn:
      'Supplies tightly regulated high-frequency RF power (typically 1150–1500 W at 27.12/40.68 MHz) keeping the argon plasma stable across tough matrices.',
    specsAr: 'قدرة حتى 1500 W • تردد 27.12 / 40.68 MHz • ثبات تلقائي',
    specsEn: 'Up to 1500 W • 27.12 / 40.68 MHz • Solid-State Stability',
    accentHex: '#F59E0B',
    explodeOffset: [-0.66, 0.42, -0.04],
  },
  icp_spectrometer: {
    id: 'icp_spectrometer',
    nameAr: 'المطياف البصري ووحدة الكاشف',
    nameEn: 'Optical Spectrometer & Detector',
    roleAr:
      'يحلّل الضوء المنبعث من الذرات والأيونات المثارة في البلازما (في ICP-OES) أو يفصلها حسب الكتلة/الشحنة لقياس تركيزات العناصر حتى مستوى ppt.',
    roleEn:
      'Disperses characteristic elemental emission wavelengths onto a high-resolution CCD detector (ICP-OES) to quantify trace elements down to ppb/ppt levels.',
    specsAr: 'كاشف مصفوفة CCD • نطاق 165–900 nm • قياس متزامن للعناصر',
    specsEn: 'CCD Array Detector • 165–900 nm • Simultaneous Multi-Element',
    accentHex: '#14B8A6',
    explodeOffset: [0.64, 0.34, 0],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [2.15, 0.98, 2.86],
  fovDeg: 36,
  targetHeightFill: 0.68,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createIcpStatusTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(20, 22, 10, 132);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText('ICP-OES / ICP-MS', 44, 52);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 46px ui-monospace, monospace';
    ctx.fillText('1350 W RF', 44, 108);
    ctx.fillStyle = '#c4b5fd';
    ctx.font = '600 20px ui-monospace, monospace';
    ctx.fillText('Ar PLASMA: ON • 15.0 L/min', 44, 146);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_icp`.
 * Larger vertical profile with exhaust chimney, peristaltic pump, and simple emissive plasma glow (NO Bloom).
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_icp_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeBodyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.4, metalness: 0.16 });
  const makeNavyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.3 });
  const makeSlateMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.52, metalness: 0.36 });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd1dae6, roughness: 0.24, metalness: 0.88 });
  const makeCopperMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.84 });
  const makeTealMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.32, metalness: 0.24 });

  const footH = 0.055;
  const W = 1.92;
  const H = 1.24;
  const D = 1.06;
  const deckTopY = footH + H; // 1.295

  // 1. MAIN CHASSIS & EXHAUST CHIMNEY (FIXED)
  const chassisGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.072, 0.082, footH, 14);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  [
    [-0.80, -0.38],
    [0.80, -0.38],
    [-0.80, 0.38],
    [0.80, 0.38],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, footMat);
    f.position.set(fx, footH / 2, fz);
    chassisGroup.add(f);
  });

  // Main sturdy lower plinth + rear wall + top slab leaving a recessed front torch box bay
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(W, 0.14, D), makeSlateMat());
  plinth.position.set(0, footH + 0.07, 0);
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(W, H - 0.14, 0.34), makeBodyMat());
  rearWall.position.set(0, footH + 0.14 + (H - 0.14) / 2, -D / 2 + 0.17);
  const topSlab = new THREE.Mesh(new THREE.BoxGeometry(W, 0.12, D), makeBodyMat());
  topSlab.position.set(0, deckTopY - 0.06, 0);
  const centerDivider = new THREE.Mesh(
    new THREE.BoxGeometry(0.10, H - 0.26, D - 0.34),
    makeNavyMat()
  );
  centerDivider.position.set(0.08, footH + 0.14 + (H - 0.26) / 2, 0.17);

  // Dark insulated torch box cavity wall on left-center front
  const cavityBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, H - 0.26, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x090f1d, roughness: 0.85, metalness: 0.2 })
  );
  cavityBack.position.set(-0.42, footH + 0.14 + (H - 0.26) / 2, -0.16);

  // Prominent Top Exhaust Chimney rising over the torch box
  const exhaustBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.20, 0.24, 0.14, 18),
    makeNavyMat()
  );
  exhaustBase.position.set(-0.34, deckTopY + 0.07, -0.02);
  const exhaustFlue = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.17, 0.56, 18),
    makeSteelMat()
  );
  exhaustFlue.position.set(-0.34, deckTopY + 0.42, -0.02);
  const exhaustCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.055, 18),
    makeNavyMat()
  );
  exhaustCap.position.set(-0.34, deckTopY + 0.72, -0.02);

  // Teal vertical signature edge trims
  const trimGeo = new THREE.BoxGeometry(0.026, H - 0.06, D - 0.1);
  const trimL = new THREE.Mesh(trimGeo, makeTealMat());
  trimL.position.set(-W / 2 - 0.008, footH + H / 2, 0);
  const trimR = new THREE.Mesh(trimGeo, makeTealMat());
  trimR.position.set(W / 2 + 0.008, footH + H / 2, 0);

  chassisGroup.add(
    plinth,
    rearWall,
    topSlab,
    centerDivider,
    cavityBack,
    exhaustBase,
    exhaustFlue,
    exhaustCap,
    trimL,
    trimR
  );
  registerInstrumentPart(root, chassisGroup, partsMeta.icp_chassis_exhaust, handles);

  // 2. TORCH BOX DOOR & UV VIEWING WINDOW (+Z)
  const doorGroup = new THREE.Group();
  const doorW = 0.86;
  const doorH = H - 0.24;
  const doorZ = D / 2 + 0.032;
  const doorFrame = new THREE.Mesh(
    new THREE.BoxGeometry(doorW, doorH, 0.06),
    makeBodyMat()
  );
  doorFrame.position.set(-0.36, footH + 0.14 + doorH / 2, doorZ);

  // Tinted UV-filtered safety viewing window looking right onto the glowing plasma torch
  const windowPane = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.56, 0.018),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.48,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  windowPane.position.set(-0.32, footH + 0.68, doorZ + 0.032);
  const windowTrim = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.60, 0.016),
    makeNavyMat()
  );
  windowTrim.position.set(-0.32, footH + 0.68, doorZ + 0.022);

  // Door latch handle
  const latch = new THREE.Mesh(
    new THREE.BoxGeometry(0.044, 0.26, 0.055),
    makeTealMat()
  );
  latch.position.set(0.02, footH + 0.68, doorZ + 0.038);

  doorGroup.add(doorFrame, windowTrim, windowPane, latch);
  registerInstrumentPart(root, doorGroup, partsMeta.icp_torch_door, handles);

  // 3. SAMPLE INTRO: PERISTALTIC PUMP, NEBULIZER & SPRAY CHAMBER (-X, +Z)
  const introGroup = new THREE.Group();
  const pumpBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.34, 0.20),
    makeNavyMat()
  );
  pumpBase.position.set(-0.82, footH + 0.48, D / 2 + 0.10);

  // Peristaltic roller head wheel + 4 pinch rollers
  const wheel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.095, 0.068, 18),
    makeSteelMat()
  );
  wheel.rotation.x = Math.PI / 2;
  wheel.position.set(-0.82, footH + 0.48, D / 2 + 0.21);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const roller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.078, 10),
      makeTealMat()
    );
    roller.rotation.x = Math.PI / 2;
    roller.position.set(
      -0.82 + Math.cos(a) * 0.062,
      footH + 0.48 + Math.sin(a) * 0.062,
      D / 2 + 0.21
    );
    introGroup.add(roller);
  }

  // Cyclonic glass spray chamber + nebulizer tip feeding straight into torch base
  const sprayChamber = new THREE.Mesh(
    new THREE.CylinderGeometry(0.078, 0.055, 0.24, 16),
    new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.56,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  sprayChamber.position.set(-0.60, footH + 0.56, 0.22);
  const nebulizer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.022, 0.16, 10),
    makeSteelMat()
  );
  nebulizer.rotation.z = Math.PI / 2;
  nebulizer.position.set(-0.72, footH + 0.56, 0.22);

  // Sample feed tube linking peristaltic pump to nebulizer
  const feedCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.82, footH + 0.58, D / 2 + 0.20),
    new THREE.Vector3(-0.88, footH + 0.62, 0.42),
    new THREE.Vector3(-0.80, footH + 0.56, 0.22),
  ]);
  const feedTube = new THREE.Mesh(
    new THREE.TubeGeometry(feedCurve, 12, 0.009, 6, false),
    makeTealMat()
  );

  introGroup.add(pumpBase, wheel, sprayChamber, nebulizer, feedTube);
  registerInstrumentPart(root, introGroup, partsMeta.icp_sample_intro, handles);

  // 4. QUARTZ PLASMA TORCH & RF LOAD COIL (+Y, +Z)
  const torchGroup = new THREE.Group();
  const tx = -0.32;
  const ty = footH + 0.66;
  const tz = 0.08;

  // Triple-concentric quartz glass torch tube
  const quartzTorch = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.46, 16),
    new THREE.MeshStandardMaterial({
      color: 0xf0f9ff,
      transparent: true,
      opacity: 0.46,
      roughness: 0.06,
      depthWrite: false,
    })
  );
  quartzTorch.position.set(tx, ty, tz);

  // Copper RF induction load coil wrapping the torch (3 tight horizontal rings)
  const copperMat = makeCopperMat();
  for (let i = 0; i < 3; i++) {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.015, 8, 24), copperMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.set(tx, ty + 0.05 + i * 0.044, tz);
    torchGroup.add(coil);
  }

  // Subtle lightweight emissive argon plasma glow (simple MeshStandardMaterial — NO Bloom!)
  const plasmaOuter = new THREE.Mesh(
    new THREE.ConeGeometry(0.062, 0.28, 16),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x8b5cf6,
      emissiveIntensity: 1.0,
      transparent: true,
      opacity: 0.72,
      roughness: 0.15,
    })
  );
  plasmaOuter.position.set(tx, ty + 0.22, tz);

  const plasmaCore = new THREE.Mesh(
    new THREE.ConeGeometry(0.032, 0.18, 12),
    new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.0,
      roughness: 0.1,
    })
  );
  plasmaCore.position.set(tx, ty + 0.18, tz);

  torchGroup.add(quartzTorch, plasmaOuter, plasmaCore);
  registerInstrumentPart(root, torchGroup, partsMeta.icp_plasma_torch, handles);

  // 5. RF GENERATOR (-X, +Y)
  const rfGroup = new THREE.Group();
  const rfBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.48, 0.56),
    makeNavyMat()
  );
  rfBox.position.set(-0.62, footH + 0.88, -0.22);
  const rfBand = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.045, 0.58),
    makeCopperMat()
  );
  rfBand.position.set(-0.62, footH + 1.02, -0.22);
  rfGroup.add(rfBox, rfBand);
  registerInstrumentPart(root, rfGroup, partsMeta.icp_rf_generator, handles);

  // 6. OPTICAL SPECTROMETER & CCD DETECTOR (+X, +Y)
  const specGroup = new THREE.Group();
  const specBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, H - 0.24, D - 0.30),
    makeBodyMat()
  );
  specBlock.position.set(0.54, footH + 0.14 + (H - 0.24) / 2, 0.14);
  const specFace = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, H - 0.32, 0.038),
    makeNavyMat()
  );
  specFace.position.set(0.54, footH + 0.14 + (H - 0.24) / 2, D / 2 - 0.008);
  const icpScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.54, 0.19),
    new THREE.MeshBasicMaterial({ map: createIcpStatusTexture() })
  );
  icpScreen.position.set(0.54, footH + 0.88, D / 2 + 0.015);

  // Status ventilation slits on right spectrometer face
  for (let i = 0; i < 6; i++) {
    const vent = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.02, 0.018),
      makeSlateMat()
    );
    vent.position.set(0.54, footH + 0.26 + i * 0.068, D / 2 + 0.012);
    specGroup.add(vent);
  }

  // Optical purge lens collar connecting toward torch box
  const opticPort = new THREE.Mesh(
    new THREE.CylinderGeometry(0.062, 0.068, 0.10, 16),
    makeTealMat()
  );
  opticPort.rotation.z = Math.PI / 2;
  opticPort.position.set(0.14, footH + 0.72, 0.08);

  specGroup.add(specBlock, specFace, icpScreen, opticPort);
  registerInstrumentPart(root, specGroup, partsMeta.icp_spectrometer, handles);

  root.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(root);
  const triangleCount = countObjectTriangles(root);

  return {
    root,
    parts: handles,
    source: 'procedural',
    triangleCount,
    boundingBox,
  };
}
