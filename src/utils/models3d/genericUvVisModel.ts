import * as THREE from 'three';
import type {
  Instrument3DAssembly,
  Instrument3DCameraPreset,
  Instrument3DPartHandle,
  Instrument3DPartMetadata,
} from '../../types/instrument3DModel';
import { countObjectTriangles, registerInstrumentPart } from '../instrument3DGlbLoader';

/**
 * Standard bilingual metadata for the 6 modular sub-assemblies of `generic_uv_vis`.
 */
export const partsMeta: Record<string, Instrument3DPartMetadata> = {
  uv_optical_base: {
    id: 'uv_optical_base',
    nameAr: 'القاعدة البصرية وهيكل الموحد اللوني',
    nameEn: 'Optical Base & Monochromator Housing',
    roleAr:
      'يشكل قاعدة بصرية صلبة ومعزولة عن الضوء الخارجي تضم حجرة الموحد اللوني ومقصورة العينات الداكنة لضمان دقة مسار الحزمتين الضوئيتين.',
    roleEn:
      'Forms a light-tight, vibration-resistant optical bench housing the monochromator cavity and matte-black sample well to keep both light beams perfectly aligned.',
    specsAr: 'حجرة بصرية مانعة للضوء • هيكل معدني مطفي • مسار مزدوج الشعاع',
    specsEn: 'Light-Tight Cavity • Rigid Optical Bench • Dual-Beam Geometry',
    accentHex: '#64748B',
    explodeOffset: [0, 0, 0],
  },
  uv_sample_lid: {
    id: 'uv_sample_lid',
    nameAr: 'غطاء مقصورة العينات المفصلي',
    nameEn: 'Sample Compartment Lid',
    roleAr:
      'يغلق مقصورة العينات بإحكام أثناء القياس لمنع دخول أي إضاءة محيطية قد تشوّه قيمة الامتصاص الضوئي المقاسة.',
    roleEn:
      'Seals the sample compartment during scans to block stray ambient room light that would otherwise distort absorbance measurements.',
    specsAr: 'غلق محكم ضد الضوء • فتح مفصلي سلس • مقبض أمامي عريض',
    specsEn: 'Light-Seal Gasket • Smooth Hinged Opening • Ergonomic Grip',
    accentHex: '#1E293B',
    explodeOffset: [0, 0.52, 0.42],
  },
  uv_cuvette_holder: {
    id: 'uv_cuvette_holder',
    nameAr: 'حامل الكوفيتات المزدوج الشعاع',
    nameEn: 'Double-Beam Cuvette Holder',
    roleAr:
      'يثبّت كوفيت العينة وكوفيت المرجع الشفافين من الكوارتز بمسار ضوئي قياسي (1 cm) لإجراء تصحيح لحظي لشدة المصدر وتغيرات المذيب.',
    roleEn:
      'Holds matched quartz sample and reference cuvettes at a fixed 1 cm path length for simultaneous real-time baseline and source drift compensation.',
    specsAr: 'كوفيت كوارتز شفاف × 2 • مسار ضوئي 10 mm • عينة + مرجع',
    specsEn: 'Dual Quartz Cuvettes • 10 mm Path Length • Sample + Reference',
    accentHex: '#0D9488',
    explodeOffset: [0, 0.08, 0.68],
  },
  uv_light_sources: {
    id: 'uv_light_sources',
    nameAr: 'وحدة مصادر الضوء (D2 & Tungsten)',
    nameEn: 'Deuterium & Tungsten-Halogen Lamps',
    roleAr:
      'توفر الإشعاع الضوئي عبر كامل الطيف التحليلي: مصباح الديوتيريوم (D2) لمنطقة الأشعة فوق البنفسجية، ومصباح التنغستن-هالوجين للمنطقة المرئية.',
    roleEn:
      'Supplies continuous full-range illumination: a deuterium arc lamp (D2) for UV wavelengths (190–350 nm) paired with a tungsten-halogen lamp for Vis (350–1100 nm).',
    specsAr: 'D2 (190–350 nm) • تنغستن (350–1100 nm) • زعانف تبديد حراري',
    specsEn: 'D2 (190–350 nm) • Tungsten (350–1100 nm) • Thermal Heat Sink',
    accentHex: '#F59E0B',
    explodeOffset: [-0.64, 0.46, 0],
  },
  uv_grating_slits: {
    id: 'uv_grating_slits',
    nameAr: 'محزوز الحيود والشقوق البصرية',
    nameEn: 'Diffraction Grating & Slits Assembly',
    roleAr:
      'تحلّل الضوء الأبيض إلى أطواله الموجية المفردة وتنتقي شريطاً طيفياً دقيقاً عبر شقوق الدخول والخروج لتوجيهه نحو الكوفيتات.',
    roleEn:
      'Disperses polychromatic lamp light into narrow monochromatic wavelengths through precision entrance/exit slits before routing beams to the cuvettes.',
    specsAr: 'محزوز عاكس عالي الدقة • عرض نطاق طيفي 1 nm • مرايا تركيز',
    specsEn: 'Blazed Diffraction Grating • 1 nm Bandpass • Precision Slits',
    accentHex: '#6366F1',
    explodeOffset: [0, 0.56, -0.34],
  },
  uv_detector_display: {
    id: 'uv_detector_display',
    nameAr: 'وحدة الكاشف والشاشة الرقمية',
    nameEn: 'Detector & Display Unit',
    roleAr:
      'تحوّل الضوء النافذ من العينة والمرجع إلى إشارة كهربائية عبر ثنائي ضوئي سيليكوني وتحسب الامتصاص وفق قانون بير-لامبرت مع عرضه على الشاشة المائلة.',
    roleEn:
      'Converts transmitted sample/reference beams into absorbance values via a silicon photodiode detector and plots real-time spectra on the tilted display.',
    specsAr: 'كاشف Photodiode • عرض طيفي فوري • تطبيق قانون Beer-Lambert',
    specsEn: 'Silicon Photodiode • Live Spectrum UI • Beer-Lambert Readout',
    accentHex: '#0EA5E9',
    explodeOffset: [0.58, 0.08, 0.56],
  },
};

export const cameraPreset: Instrument3DCameraPreset = {
  viewDirection: [1.95, 1.32, 2.75],
  fovDeg: 36,
  targetHeightFill: 0.64,
  usableHeightMarginFactor: 0.92,
  targetWidthFill: 0.86,
};

function createUvVisSpectrumTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 224;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07111d';
    ctx.fillRect(0, 0, 512, 224);

    ctx.strokeStyle = 'rgba(20, 184, 166, 0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 208);

    // Header bar
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('UV-VIS DOUBLE BEAM', 26, 40);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 34px ui-monospace, monospace';
    ctx.fillText('λ 280 nm  |  A = 0.642', 26, 84);

    // Subtle spectral grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1.5;
    for (let y = 112; y <= 192; y += 26) {
      ctx.beginPath();
      ctx.moveTo(26, y);
      ctx.lineTo(486, y);
      ctx.stroke();
    }

    // Absorbance peak curve
    ctx.beginPath();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 5;
    for (let x = 26; x <= 486; x += 4) {
      const t = (x - 26) / 460;
      const peak1 = Math.exp(-Math.pow((t - 0.34) / 0.08, 2)) * 68;
      const peak2 = Math.exp(-Math.pow((t - 0.68) / 0.11, 2)) * 42;
      const y = 192 - peak1 - peak2;
      if (x === 26) ctx.moveTo(x, y);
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

function createGratingRainbowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 256, 128);
    grad.addColorStop(0.0, '#6366f1');
    grad.addColorStop(0.22, '#0ea5e9');
    grad.addColorStop(0.45, '#14b8a6');
    grad.addColorStop(0.68, '#facc15');
    grad.addColorStop(0.85, '#f97316');
    grad.addColorStop(1.0, '#ef4444');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);

    // Fine vertical ruled grating lines
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    for (let x = 8; x < 256; x += 8) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 128);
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
 * Standalone lazy-loaded procedural 3D model for `generic_uv_vis`.
 * Wide low-profile horizontal optical benchtop spectrophotometer (distinct from towers).
 */
export function build(): Instrument3DAssembly {
  const root = new THREE.Group();
  root.name = 'generic_uv_vis_procedural';
  const handles: Instrument3DPartHandle[] = [];

  const makeMetalMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.36, metalness: 0.24 });
  const makeNavyMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.44, metalness: 0.28 });
  const makeMatteBlackMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0b1120, roughness: 0.9, metalness: 0.08 });
  const makeSteelMat = () =>
    new THREE.MeshStandardMaterial({ color: 0xd1dae6, roughness: 0.22, metalness: 0.88 });
  const makeTealMat = () =>
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.32, metalness: 0.2 });

  const footH = 0.04;
  const W = 2.02;
  const D = 1.18;
  const baseH = 0.28;

  // 1. OPTICAL BASE & MONOCHROMATOR HOUSING (FIXED)
  const baseGroup = new THREE.Group();
  const rubberMat = makeMatteBlackMat();
  const footGeo = new THREE.CylinderGeometry(0.068, 0.078, footH, 14);
  [
    [-0.86, -0.44],
    [0.86, -0.44],
    [-0.86, 0.44],
    [0.86, 0.44],
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, rubberMat);
    f.position.set(fx, footH / 2, fz);
    baseGroup.add(f);
  });

  // Wide low horizontal optical deck
  const lowerDeck = new THREE.Mesh(
    new THREE.BoxGeometry(W, baseH, D),
    makeMetalMat()
  );
  lowerDeck.position.set(0, footH + baseH / 2, 0);

  // Rear elevated monochromator hood enclosure (navy sculpted profile)
  const rearHood = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.06, 0.34, 0.56),
    makeNavyMat()
  );
  rearHood.position.set(0, footH + baseH + 0.16, -0.28);

  // Side matte-white structural cheek fairing around sample bay
  const leftCheek = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.22, 0.58),
    makeMetalMat()
  );
  leftCheek.position.set(-0.70, footH + baseH + 0.11, 0.26);

  // Dark matte-black recessed sample compartment well (front-center)
  const sampleWell = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.12, 0.54),
    makeMatteBlackMat()
  );
  sampleWell.position.set(-0.02, footH + baseH + 0.02, 0.26);

  // Teal front branding accent stripe
  const tealStrip = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.08, 0.024, 0.02),
    makeTealMat()
  );
  tealStrip.position.set(0, footH + 0.08, D / 2 + 0.008);

  // Subtle side cooling vents on left lamp flank
  for (let i = 0; i < 4; i++) {
    const vent = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.022, 0.32),
      makeMatteBlackMat()
    );
    vent.position.set(-W / 2 - 0.004, footH + 0.14 + i * 0.045, -0.22);
    baseGroup.add(vent);
  }

  baseGroup.add(lowerDeck, rearHood, leftCheek, sampleWell, tealStrip);
  registerInstrumentPart(root, baseGroup, partsMeta.uv_optical_base, handles);

  // 2. SAMPLE COMPARTMENT LID (+Y, +Z)
  const lidGroup = new THREE.Group();
  const lidMain = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.065, 0.62),
    makeNavyMat()
  );
  lidMain.position.set(-0.02, footH + baseH + 0.23, 0.26);
  const lidBevel = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.032, 0.50),
    makeMetalMat()
  );
  lidBevel.position.set(-0.02, footH + baseH + 0.27, 0.25);
  const lidGrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.028, 0.055),
    makeTealMat()
  );
  lidGrip.position.set(-0.02, footH + baseH + 0.23, 0.57);
  lidGroup.add(lidMain, lidBevel, lidGrip);
  registerInstrumentPart(root, lidGroup, partsMeta.uv_sample_lid, handles);

  // 3. DOUBLE-BEAM CUVETTE HOLDER (+Z)
  const cuvGroup = new THREE.Group();
  const holderBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.065, 0.36),
    makeMatteBlackMat()
  );
  holderBase.position.set(-0.02, footH + baseH + 0.05, 0.26);

  // Sample & Reference Cuvette pedestals
  const pedGeo = new THREE.BoxGeometry(0.11, 0.095, 0.11);
  const pedS = new THREE.Mesh(pedGeo, makeNavyMat());
  pedS.position.set(-0.15, footH + baseH + 0.115, 0.26);
  const pedR = new THREE.Mesh(pedGeo, makeNavyMat());
  pedR.position.set(0.11, footH + baseH + 0.115, 0.26);

  // Two transparent quartz cuvettes (10 mm path length)
  const quartzMat = new THREE.MeshPhysicalMaterial({
    color: 0xf0f9ff,
    transparent: true,
    opacity: 0.44,
    roughness: 0.06,
    metalness: 0.05,
    depthWrite: false,
  });
  const cuvGeo = new THREE.BoxGeometry(0.082, 0.165, 0.082);
  const cuvSample = new THREE.Mesh(cuvGeo, quartzMat);
  cuvSample.position.set(-0.15, footH + baseH + 0.20, 0.26);
  const cuvRef = new THREE.Mesh(cuvGeo, quartzMat);
  cuvRef.position.set(0.11, footH + baseH + 0.20, 0.26);

  // Soft teal analytical sample solution inside sample cuvette
  const sampleLiq = new THREE.Mesh(
    new THREE.BoxGeometry(0.068, 0.11, 0.068),
    new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      transparent: true,
      opacity: 0.72,
      roughness: 0.15,
    })
  );
  sampleLiq.position.set(-0.15, footH + baseH + 0.176, 0.26);

  // Clear reference solvent blank inside reference cuvette
  const refLiq = new THREE.Mesh(
    new THREE.BoxGeometry(0.068, 0.11, 0.068),
    new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.45,
      roughness: 0.12,
    })
  );
  refLiq.position.set(0.11, footH + baseH + 0.176, 0.26);

  // Subtle glowing dual-beam optical path indicator lines
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.65,
  });
  const beamS = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.008, 0.34), beamMat);
  beamS.position.set(-0.15, footH + baseH + 0.18, 0.26);
  const beamR = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.008, 0.34), beamMat);
  beamR.position.set(0.11, footH + baseH + 0.18, 0.26);

  cuvGroup.add(holderBase, pedS, pedR, cuvSample, cuvRef, sampleLiq, refLiq, beamS, beamR);
  registerInstrumentPart(root, cuvGroup, partsMeta.uv_cuvette_holder, handles);

  // 4. DEUTERIUM & TUNGSTEN-HALOGEN LAMPS (-X, +Y)
  const lampGroup = new THREE.Group();
  const lampBay = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.20, 0.36),
    makeSteelMat()
  );
  lampBay.position.set(-0.62, footH + baseH + 0.22, -0.22);

  // Deuterium UV arc lamp (cool blue-violet glow)
  const d2Lamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.048, 0.13, 14),
    new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      emissive: 0x6366f1,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    })
  );
  d2Lamp.position.set(-0.72, footH + baseH + 0.36, -0.22);

  // Tungsten-Halogen Vis lamp (warm amber glow)
  const wLamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.044, 0.12, 14),
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    })
  );
  wLamp.position.set(-0.52, footH + baseH + 0.355, -0.22);

  lampGroup.add(lampBay, d2Lamp, wLamp);
  registerInstrumentPart(root, lampGroup, partsMeta.uv_light_sources, handles);

  // 5. DIFFRACTION GRATING & SLITS ASSEMBLY (+Y slightly rear)
  const gratGroup = new THREE.Group();
  const monoPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.045, 0.38),
    makeSteelMat()
  );
  monoPlate.position.set(0.02, footH + baseH + 0.22, -0.28);

  // Iridescent diffraction grating mounted on precision rotary turret
  const turret = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.075, 0.06, 16),
    makeNavyMat()
  );
  turret.position.set(0.02, footH + baseH + 0.27, -0.32);
  const gratingPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.20, 0.14, 0.022),
    new THREE.MeshBasicMaterial({ map: createGratingRainbowTexture() })
  );
  gratingPlate.position.set(0.02, footH + baseH + 0.35, -0.32);
  gratingPlate.rotation.y = 0.22;

  // Entrance & Exit Slit Plates
  const slitGeo = new THREE.BoxGeometry(0.024, 0.13, 0.12);
  const slitIn = new THREE.Mesh(slitGeo, makeNavyMat());
  slitIn.position.set(-0.20, footH + baseH + 0.31, -0.24);
  const slitOut = new THREE.Mesh(slitGeo, makeNavyMat());
  slitOut.position.set(0.24, footH + baseH + 0.31, -0.24);

  gratGroup.add(monoPlate, turret, gratingPlate, slitIn, slitOut);
  registerInstrumentPart(root, gratGroup, partsMeta.uv_grating_slits, handles);

  // 6. DETECTOR & TILTED DIGITAL DISPLAY UNIT (+X, +Z)
  const detGroup = new THREE.Group();
  const rightWing = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.22, 0.56),
    makeMetalMat()
  );
  rightWing.position.set(0.68, footH + baseH + 0.11, 0.26);

  // Angled OLED spectrum console tilted naturally toward the operator
  const screenPivot = new THREE.Group();
  screenPivot.position.set(0.68, footH + baseH + 0.22, 0.34);
  screenPivot.rotation.x = -0.52;

  const consoleBezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.50, 0.26, 0.04),
    makeNavyMat()
  );
  const spectrumScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.45, 0.20),
    new THREE.MeshBasicMaterial({ map: createUvVisSpectrumTexture() })
  );
  spectrumScreen.position.set(0, 0, 0.022);
  screenPivot.add(consoleBezel, spectrumScreen);

  // Silicon photodiode detector cylinder tucked cleanly on the right-rear edge
  const pdHousing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.072, 0.14, 16),
    makeTealMat()
  );
  pdHousing.rotation.x = Math.PI / 2;
  pdHousing.position.set(0.68, footH + baseH + 0.13, -0.02);

  detGroup.add(rightWing, screenPivot, pdHousing);
  registerInstrumentPart(root, detGroup, partsMeta.uv_detector_display, handles);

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
