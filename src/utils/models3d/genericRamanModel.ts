import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 5 modular sub-assemblies of `generic_raman`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  raman_bench_spectrograph: {
    id: 'raman_bench_spectrograph',
    nameAr: 'قاعدة التثبيت البصرية وجسم المطياف',
    nameEn: 'Optical Bench Base & Spectrograph Body',
    roleAr:
      'تشكل قاعدة مقاومة للاهتزازات تدمج ذراع المجهر متحد البؤر (Confocal) مع خزانة المطياف الجانبية للحفاظ على ثبات المسار البصري الدقيق لأشعة الليزر والإشارة المتشتتة.',
    roleEn:
      'Forms a vibration-damped optical bench uniting the upright confocal microscope spine with the side spectrograph housing for sub-micron beam stability.',
    specsAr: 'قاعدة بصرية صلبة • ذراع Confocal عمودي • واجهة تشغيل رقمية',
    specsEn: 'Vibration-Damped Base • Confocal Spine • Integrated Readout',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  raman_laser_filters: {
    id: 'raman_laser_filters',
    nameAr: 'وحدة ليزر الإثارة ومجموعة المرشحات',
    nameEn: 'Laser Source Module & Dichroic/Notch Filters',
    roleAr:
      'تولّد حزمة ليزر أحادية الطول الموجي (532 أو 785 nm) وتمررها عبر مرآة ثنائية اللون (Dichroic) نحو العينة، بينما تحجب مرشحات Notch تشتت رايلي القوي قبل دخول المطياف.',
    roleEn:
      'Delivers monochromatic laser excitation (532/785 nm) via a dichroic beamsplitter to the sample while edge/notch filters reject intense Rayleigh scatter from entering the spectrograph.',
    specsAr: 'ليزر 532/785 nm • مرآة Dichroic • مرشح Notch / Edge',
    specsEn: '532/785 nm Diode Laser • Dichroic Cube • Rayleigh Notch Filter',
    accentHex: '#10B981',
    explodeOffset: [-0.64, 0.50, 0],
  },
  raman_objective_stage: {
    id: 'raman_objective_stage',
    nameAr: 'برج العدسات الشيئية وحامل العينات (XYZ)',
    nameEn: 'Objective Turret & XYZ Sample Stage',
    roleAr:
      'يركز برج العدسات الشيئية شعاع الليزر بدقة ميكرونية على العينة المثبتة فوق منصة XYZ المتحركة آلياً، ويجمع في الوقت نفسه فوتونات تشتت رامان الضعيفة.',
    roleEn:
      'Focuses the excitation laser down to micron-scale spots on samples mounted on the motorized XYZ stage while efficiently collecting backscattered Raman photons.',
    specsAr: '4 عدسات شيئية 10×–100× • منصة XYZ ميكروية • بؤرة ليزر دقيقة',
    specsEn: '4-Lens Turret (10×–100×) • Motorized XYZ Stage • Confocal Spot',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.34, 0.56],
  },
  raman_safety_shield: {
    id: 'raman_safety_shield',
    nameAr: 'غطاء الأمان الليزري',
    nameEn: 'Laser Safety Enclosure Shield',
    roleAr:
      'يعزل منطقة الليزر والعدسات الشيئية لحماية عيني المشغّل عبر درع شفاف مرشّح لأشعة الليزر ومزود بقفل أمان كهربائي وشارة تحذير ليزر واضحة.',
    roleEn:
      'Encloses the laser excitation zone behind an interlocked, optically filtered safety hood bearing a clear laser warning badge to protect operators.',
    specsAr: 'تصنيف أمان Class 1 • قفل Interlock • شارة تحذير ليزر',
    specsEn: 'Class 1 Interlocked Shield • Optical Filter • Hazard Badge',
    accentHex: '#F59E0B',
    explodeOffset: [0, 0.04, 0.86],
  },
  raman_grating_ccd: {
    id: 'raman_grating_ccd',
    nameAr: 'محزوز الحيود وكاشف CCD المبرّد',
    nameEn: 'Grating & CCD Detector',
    roleAr:
      'يفرّق محزوز الحيود ضوء رامان المجمّع إلى أطواله الموجية المميزة، ثم يسجلها كاشف CCD مبرّد بالبلتيير حتى -70 °C لتقليل الضوضاء الحرارية وإنتاج بصمة طيفية حادة.',
    roleEn:
      'Disperses collected Raman scatter via a precision diffraction grating onto a Peltier-cooled CCD sensor (-70 °C), minimizing thermal noise for razor-sharp molecular spectra.',
    specsAr: 'محزوز 1200/1800 خط/mm • كاشف CCD مبرّد -70 °C • دقة طيفية عالية',
    specsEn: '1200/1800 g/mm Grating • -70 °C Cooled CCD • High SNR',
    accentHex: '#6366F1',
    explodeOffset: [0.66, 0.50, 0.02],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.98, 1.02, 2.95],
  fovDeg: 36,
  targetHeightFill: 0.66,
  usableHeightMarginFactor: 0.94,
  targetWidthFill: 0.86,
};

function createRamanDisplayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 512, 176);
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.48)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 160);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(20, 22, 10, 132);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('CONFOCAL RAMAN • 532 nm', 44, 48);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('100–3500 cm⁻¹', 44, 96);
    // Sharp Raman Stokes peaks
    ctx.beginPath();
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 4;
    for (let x = 44; x <= 468; x += 4) {
      const t = (x - 44) / 424;
      const p1 = Math.exp(-Math.pow((t - 0.18) / 0.015, 2)) * 34;
      const p2 = Math.exp(-Math.pow((t - 0.48) / 0.018, 2)) * 42;
      const p3 = Math.exp(-Math.pow((t - 0.78) / 0.016, 2)) * 28;
      const y = 144 - p1 - p2 - p3;
      if (x === 44) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createLaserWarningTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, 246, 118);
    // Simple laser hazard triangle
    ctx.beginPath();
    ctx.moveTo(64, 24);
    ctx.lineTo(106, 98);
    ctx.lineTo(22, 98);
    ctx.closePath();
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(64, 72, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(62, 70, 32, 4);
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText('LASER', 120, 62);
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('532/785nm', 118, 92);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createGratingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, '#34d399');
    grad.addColorStop(0.32, '#38bdf8');
    grad.addColorStop(0.66, '#6366f1');
    grad.addColorStop(1, '#f59e0b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.32)';
    ctx.lineWidth = 2;
    for (let x = 0; x < 256; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Standalone lazy-loaded procedural 3D model for `generic_raman`.
 * Confocal microscope head paired with a side spectrograph/CCD cabinet, laser safety hood & badge.
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_raman_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeBodyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.4, metalness: 0.16 });
  const makeNavyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.46, metalness: 0.3 });
  const makeSlateMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.36 });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd4dde8, roughness: 0.2, metalness: 0.9 });
  const makeTealMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.32, metalness: 0.26 });
  const makeAmberMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.34, metalness: 0.28 });

  const footH = 0.05;
  const baseH = 0.20;
  const W = 2.04;
  const D = 1.04;
  const deckY = footH + baseH; // 0.25

  // 1. OPTICAL BENCH BASE & SPECTROGRAPH BODY (FIXED)
  const benchGroup = new THREE.Group();
  const footGeo = new THREE.CylinderGeometry(0.068, 0.078, footH, 14);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  [
    [-0.86, -0.38],
    [0.86, -0.38],
    [-0.86, 0.38],
    [0.86, 0.38],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, footMat);
    f.position.set(fx, footH / 2, fz);
    benchGroup.add(f);
  });

  // Vibration-damped base slab
  const slab = new THREE.Mesh(new THREE.BoxGeometry(W, baseH, D), makeNavyMat());
  slab.position.set(0, footH + baseH / 2, 0);

  // Upright confocal microscope spine (left-center)
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.02, 0.36), makeBodyMat());
  spine.position.set(-0.34, deckY + 0.51, -0.26);
  const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.68), makeBodyMat());
  upperArm.position.set(-0.34, deckY + 0.94, 0.04);

  // Side spectrograph cabinet housing (right)
  const specBox = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.78, 0.88), makeBodyMat());
  specBox.position.set(0.52, deckY + 0.39, -0.04);
  const specFace = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.68, 0.036), makeNavyMat());
  specFace.position.set(0.52, deckY + 0.39, 0.415);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 0.21),
    new THREE.MeshBasicMaterial({ map: createRamanDisplayTexture() })
  );
  screen.position.set(0.52, deckY + 0.54, 0.436);

  // Teal & amber signature trim strips
  const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.16, D - 0.1), makeTealMat());
  trimL.position.set(-W / 2 - 0.008, footH + baseH / 2, 0);
  const trimR = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.74, 0.84), makeTealMat());
  trimR.position.set(W / 2 - 0.06, deckY + 0.39, -0.04);

  // Optical coupling tube joining microscope arm to spectrograph entrance
  const linkTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.056, 0.34, 14),
    makeSlateMat()
  );
  linkTube.rotation.z = Math.PI / 2;
  linkTube.position.set(0.0, deckY + 0.68, -0.14);

  benchGroup.add(slab, spine, upperArm, specBox, specFace, screen, trimL, trimR, linkTube);
  registerInstrumentPart(root, benchGroup, partsMeta.raman_bench_spectrograph, handles);

  // 2. LASER SOURCE MODULE & DICHROIC/NOTCH FILTERS (-X, +Y)
  const laserGroup = new THREE.Group();
  const lx = -0.78;
  const laserBox = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.32, 0.54), makeNavyMat());
  laserBox.position.set(lx, deckY + 0.16, -0.12);
  const laserBand = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.032, 0.56), makeAmberMat());
  laserBand.position.set(lx, deckY + 0.28, -0.12);
  const laserAperture = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.034, 0.06, 14),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    })
  );
  laserAperture.rotation.z = Math.PI / 2;
  laserAperture.position.set(lx + 0.21, deckY + 0.22, -0.12);

  // Dichroic mirror cube & notch filter disk inside beam path
  const filterCube = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), makeSlateMat());
  filterCube.position.set(-0.34, deckY + 0.72, -0.12);
  const dichroic = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 0.13, 0.016),
    new THREE.MeshPhysicalMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.65,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  dichroic.position.set(-0.34, deckY + 0.72, -0.12);
  dichroic.rotation.y = Math.PI / 4;

  // Optical fiber connecting laser module to filter cube
  const fiberCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(lx + 0.22, deckY + 0.22, -0.12),
    new THREE.Vector3(-0.56, deckY + 0.42, -0.18),
    new THREE.Vector3(-0.42, deckY + 0.70, -0.12),
  ]);
  const fiberTube = new THREE.Mesh(
    new THREE.TubeGeometry(fiberCurve, 12, 0.012, 6, false),
    makeAmberMat()
  );

  laserGroup.add(laserBox, laserBand, laserAperture, filterCube, dichroic, fiberTube);
  registerInstrumentPart(root, laserGroup, partsMeta.raman_laser_filters, handles);

  // 3. OBJECTIVE TURRET & XYZ SAMPLE STAGE (+Z, +Y)
  const stageGroup = new THREE.Group();
  const sx = -0.34;
  const sz = 0.22;

  // Motorized XYZ sample stage platform & slide
  const stageBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.065, 0.42), makeSlateMat());
  stageBase.position.set(sx, deckY + 0.22, sz);
  const stageTop = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.04, 0.36), makeSteelMat());
  stageTop.position.set(sx, deckY + 0.275, sz);
  const dialX = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 12), makeTealMat());
  dialX.rotation.z = Math.PI / 2;
  dialX.position.set(sx + 0.25, deckY + 0.22, sz);
  const dialY = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 12), makeTealMat());
  dialY.rotation.x = Math.PI / 2;
  dialY.position.set(sx, deckY + 0.22, sz + 0.24);

  const sampleSlide = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.014, 0.10),
    new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.72, roughness: 0.1 })
  );
  sampleSlide.position.set(sx, deckY + 0.305, sz);
  const focalDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.022, 10, 10),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.95,
      roughness: 0.15,
    })
  );
  focalDot.position.set(sx, deckY + 0.32, sz);

  // Rotary nosepiece turret & 4 objective lenses
  const nosepiece = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.145, 0.068, 18),
    makeNavyMat()
  );
  nosepiece.position.set(sx, deckY + 0.76, sz);
  const lensColors = [0x0d9488, 0x0284c7, 0xf59e0b, 0xef4444];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const objPivot = new THREE.Group();
    objPivot.position.set(sx + Math.cos(a) * 0.072, deckY + 0.72, sz + Math.sin(a) * 0.072);
    objPivot.rotation.z = i === 1 ? 0 : Math.cos(a) * 0.28;
    objPivot.rotation.x = i === 1 ? 0 : -Math.sin(a) * 0.28;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.024, 0.16, 12), makeSteelMat());
    body.position.y = -0.075;
    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(0.034, 0.034, 0.022, 12),
      new THREE.MeshStandardMaterial({ color: lensColors[i], roughness: 0.32, metalness: 0.25 })
    );
    ring.position.y = -0.035;
    objPivot.add(body, ring);
    stageGroup.add(objPivot);
  }

  stageGroup.add(stageBase, stageTop, dialX, dialY, sampleSlide, focalDot, nosepiece);
  registerInstrumentPart(root, stageGroup, partsMeta.raman_objective_stage, handles);

  // 4. LASER SAFETY ENCLOSURE SHIELD (+Z)
  const shieldGroup = new THREE.Group();
  const shieldGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.56, 0.026),
    new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.36,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  shieldGlass.position.set(sx, deckY + 0.36, 0.49);

  const railTop = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.038, 0.044), makeNavyMat());
  railTop.position.set(sx, deckY + 0.65, 0.49);
  const railBot = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.038, 0.044), makeNavyMat());
  railBot.position.set(sx, deckY + 0.08, 0.49);
  const warnBadge = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.12),
    new THREE.MeshBasicMaterial({ map: createLaserWarningTexture() })
  );
  warnBadge.position.set(sx, deckY + 0.54, 0.515);

  shieldGroup.add(shieldGlass, railTop, railBot, warnBadge);
  registerInstrumentPart(root, shieldGroup, partsMeta.raman_safety_shield, handles);

  // 5. GRATING & COOLED CCD DETECTOR (+X, +Y)
  const ccdGroup = new THREE.Group();
  const gx = 0.52;
  const gratingPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.18, 0.026),
    new THREE.MeshStandardMaterial({
      map: createGratingTexture(),
      roughness: 0.14,
      metalness: 0.8,
    })
  );
  gratingPlate.position.set(gx - 0.14, deckY + 0.84, -0.10);
  gratingPlate.rotation.y = 0.46;

  // Deep-cooled Peltier CCD camera block with heat-sink fins
  const ccdCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.115, 0.30, 18),
    makeNavyMat()
  );
  ccdCyl.rotation.z = Math.PI / 2;
  ccdCyl.position.set(gx + 0.24, deckY + 0.84, -0.10);
  const ccdFinGeo = new THREE.CylinderGeometry(0.135, 0.135, 0.016, 18);
  ccdFinGeo.rotateZ(Math.PI / 2);
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(ccdFinGeo, makeSteelMat());
    fin.position.set(gx + 0.18 + i * 0.048, deckY + 0.84, -0.10);
    ccdGroup.add(fin);
  }
  const ccdCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.088, 0.095, 0.055, 16),
    makeTealMat()
  );
  ccdCap.rotation.z = Math.PI / 2;
  ccdCap.position.set(gx + 0.40, deckY + 0.84, -0.10);

  ccdGroup.add(gratingPlate, ccdCyl, ccdCap);
  registerInstrumentPart(root, ccdGroup, partsMeta.raman_grating_ccd, handles);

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
